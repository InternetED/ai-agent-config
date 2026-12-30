#!/usr/bin/env node

// Regression tests for the counterexamples found by Documentation~/tla.
// A preload hook interrupts or interferes with the real scripts at one step.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// The hook compares paths with the ones the installer resolved, and the macOS temporary folder is a link.
const temporaryRoot = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "ai-agent-config-recovery-")));
const hookPath = path.join(temporaryRoot, "hook.cjs");
fs.writeFileSync(hookPath, `
const fs = require("node:fs");
const path = require("node:path");
const { HOOK, HOOK_HOME } = process.env;
const { cpSync, renameSync, rmSync, writeFileSync } = fs;
const claudePath = path.join(HOOK_HOME, ".claude.json");
let done = false;
const once = (action) => { if (!done) { done = true; action(); } };
const saveSetting = () => {
  const config = JSON.parse(fs.readFileSync(claudePath, "utf8"));
  writeFileSync(claudePath, JSON.stringify({ ...config, userSetting: "new" }));
};
if (HOOK === "crash-copy") fs.cpSync = (from, to, options) => {
  writeFileSync(path.join(to, "SKILL.md"), "half");
  process.exit(99);
};
if (HOOK === "crash-prune") fs.rmSync = (target, options) => {
  if (target.includes("rtk")) process.exit(99);
  return rmSync(target, options);
};
if (HOOK === "crash-before-final-state") fs.renameSync = (from, to) => {
  if (to.endsWith("state.json") && fs.existsSync(claudePath)) process.exit(99);
  return renameSync(from, to);
};
if (HOOK === "save-during-copy") fs.cpSync = (...args) => { once(saveSetting); return cpSync(...args); };
if (HOOK === "save-during-write") fs.writeFileSync = (file, ...args) => {
  if (String(file).startsWith(claudePath) && file !== claudePath) once(saveSetting);
  return writeFileSync(file, ...args);
};
if (HOOK === "file-busy") fs.renameSync = (from, to) => {
  if (to === claudePath && !done) { done = true; throw Object.assign(new Error("busy"), { code: "EPERM" }); }
  return renameSync(from, to);
};
if (HOOK === "promote-fails" || HOOK === "promote-and-rollback-fail") fs.renameSync = (from, to) => {
  const promotes = path.basename(to) === "Skills" && !to.includes(".backup");
  if (promotes && (HOOK === "promote-and-rollback-fail" || !done)) { done = true; throw new Error("simulated rename failure"); }
  return renameSync(from, to);
};
`);

function createFixture(name) {
  const root = path.join(temporaryRoot, name);
  const packageRoot = path.join(root, "package");
  const home = path.join(root, "home");
  fs.mkdirSync(home, { recursive: true });
  for (const entry of ["Scripts", "Config", "package.json"]) {
    fs.cpSync(path.join(sourceRoot, entry), path.join(packageRoot, entry), { recursive: true });
  }
  for (const skill of ["grilling", "rtk"]) {
    fs.cpSync(path.join(sourceRoot, "Skills", skill), path.join(packageRoot, "Skills", skill), { recursive: true });
  }
  const manifest = path.join(packageRoot, "Config", "mcp.servers.json");
  const claude = path.join(home, ".claude.json");
  const run = (script, args, hook) => spawnSync(process.execPath, [...(hook ? ["--require", hookPath] : []), path.join(packageRoot, "Scripts", script), ...args], {
    cwd: packageRoot, encoding: "utf8", env: { ...process.env, HOOK: hook ?? "", HOOK_HOME: home },
  });
  return {
    packageRoot,
    home,
    run,
    install: (args = ["--prune"], hook) => run("sync.mjs", ["install", "--scope", "user", "--home", home, ...args], hook),
    setServers: (servers) => fs.writeFileSync(manifest, JSON.stringify({ schemaVersion: 1, servers })),
    readClaude: () => JSON.parse(fs.readFileSync(claude, "utf8")),
    writeClaude: (value) => fs.writeFileSync(claude, JSON.stringify(value)),
    readState: () => JSON.parse(fs.readFileSync(path.join(home, ".ai-agent-config", "state.json"), "utf8")),
    writeState: (value) => fs.writeFileSync(path.join(home, ".ai-agent-config", "state.json"), JSON.stringify(value)),
    skill: (skill, client = ".claude") => path.join(home, client, "skills", skill),
  };
}

const docs = { transport: "stdio", command: "docs-v1" };
const ok = (result) => assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
const interrupted = (result) => assert.equal(result.status, 99, `hook did not fire: ${result.stdout}\n${result.stderr}`);

try {
  {
    const f = createFixture("crash-copy");
    interrupted(f.install(["--prune"], "crash-copy"));
    ok(f.install());
    assert.equal(
      fs.readFileSync(path.join(f.skill("grilling", ".agents"), "SKILL.md"), "utf8"),
      fs.readFileSync(path.join(f.packageRoot, "Skills", "grilling", "SKILL.md"), "utf8"),
      "a retry must complete a half-copied Skill",
    );
  }
  {
    const f = createFixture("crash-prune");
    ok(f.install());
    fs.rmSync(path.join(f.packageRoot, "Skills", "rtk"), { recursive: true });
    interrupted(f.install(["--prune"], "crash-prune"));
    ok(f.install());
    for (const client of [".agents", ".claude"]) assert.equal(fs.existsSync(f.skill("rtk", client)), false, "a retry must finish pruning");
  }
  {
    const f = createFixture("crash-state");
    f.setServers({ docs });
    interrupted(f.install(["--prune"], "crash-before-final-state"));
    assert.equal(f.readClaude().mcpServers.docs.command, "docs-v1");
    // The catalog may change before the retry.
    f.setServers({ docs: { ...docs, command: "docs-v2" } });
    ok(f.install());
    assert.equal(f.readClaude().mcpServers.docs.command, "docs-v2");
  }
  {
    const f = createFixture("without-prune");
    f.setServers({ docs });
    ok(f.install());
    fs.rmSync(path.join(f.packageRoot, "Skills", "rtk"), { recursive: true });
    f.setServers({});
    ok(f.install([]));
    assert.equal(fs.existsSync(f.skill("rtk")), true);
    f.setServers({ docs: { ...docs, command: "docs-v2" } });
    ok(f.install([]));
    f.setServers({});
    ok(f.install());
    assert.equal(fs.existsSync(f.skill("rtk")), false, "a later --prune must remove a Skill dropped earlier");
    assert.equal(f.readClaude().mcpServers.docs, undefined, "a later --prune must remove an MCP server dropped earlier");
    assert.deepEqual(f.readState().skillNames, ["grilling"]);
  }
  for (const hook of ["save-during-copy", "save-during-write", "file-busy"]) {
    const f = createFixture(hook);
    f.setServers({ docs });
    f.writeClaude({ userSetting: "old" });
    ok(f.install(["--prune"], hook));
    assert.equal(f.readClaude().userSetting, hook === "file-busy" ? "old" : "new", `${hook}: a concurrent save must survive`);
    assert.equal(f.readClaude().mcpServers.docs.command, "docs-v1");
    assert.deepEqual(fs.readdirSync(f.home).filter((name) => name.endsWith(".tmp")), []);
  }
  {
    const f = createFixture("user-entry");
    f.setServers({ docs });
    ok(f.install());
    f.writeClaude({ mcpServers: { docs: { command: "mine" } } });
    const rejected = f.install();
    assert.equal(rejected.status, 1);
    assert.match(rejected.stderr, /docs already exists/);
    f.setServers({});
    ok(f.install());
    assert.equal(f.readClaude().mcpServers.docs.command, "mine", "pruning must not remove the user's own entry");
  }
  {
    const f = createFixture("legacy-state");
    f.setServers({ docs });
    ok(f.install());
    const { mcpFingerprints, ...legacyState } = f.readState();
    assert.ok(mcpFingerprints.docs);
    f.writeState(legacyState);
    f.setServers({ docs: { ...docs, command: "docs-v2" } });
    ok(f.install());
    assert.equal(f.readClaude().mcpServers.docs.command, "docs-v2", "state from 0.13.0 must still upgrade");
  }
  {
    const f = createFixture("linked-skill");
    const linked = path.join(f.home, "linked");
    fs.mkdirSync(linked);
    fs.writeFileSync(path.join(linked, "mine.txt"), "keep");
    fs.mkdirSync(path.dirname(f.skill("rtk")), { recursive: true });
    fs.symlinkSync(linked, f.skill("rtk"), "junction");
    assert.equal(f.install().status, 1);
    ok(f.install(["--force"]));
    assert.deepEqual(fs.readdirSync(linked), ["mine.txt"], "replacing a link must not touch its target");
  }
  {
    const f = createFixture("force-keeps-user-skills");
    const mine = [[".agents", "agents"], [".claude", "claude"]].flatMap(([client, backup]) => ["grilling", "rtk"].map((skill) => ({ target: f.skill(skill, client), backup, skill })));
    for (const { target, backup, skill } of mine) {
      fs.mkdirSync(target, { recursive: true });
      fs.writeFileSync(path.join(target, "SKILL.md"), `my ${backup} ${skill}`);
    }
    const rejected = f.install();
    assert.equal(rejected.status, 1);
    for (const { target } of mine) assert.ok(rejected.stderr.includes(target), `the error must list ${target}`);
    ok(f.install(["--force"]));
    const backups = path.join(f.home, ".ai-agent-config", "backups");
    const [stamp, ...others] = fs.readdirSync(backups);
    assert.deepEqual(others, []);
    for (const { target, backup, skill } of mine) {
      assert.equal(fs.readFileSync(path.join(backups, stamp, "skills", backup, skill, "SKILL.md"), "utf8"), `my ${backup} ${skill}`);
      assert.equal(fs.readFileSync(path.join(target, "SKILL.md"), "utf8"), fs.readFileSync(path.join(f.packageRoot, "Skills", skill, "SKILL.md"), "utf8"));
    }
    ok(f.install(["--force"]));
    assert.deepEqual(fs.readdirSync(backups), [stamp], "Skills that this package installed are not backed up again");
  }
  {
    const f = createFixture("uninstall");
    const cli = (args, environment = {}) => spawnSync(process.execPath, [path.join(f.packageRoot, "Scripts", "cli.mjs"), "--scope", "user", ...args], {
      cwd: f.packageRoot, encoding: "utf8", env: { ...process.env, HOME: f.home, USERPROFILE: f.home, CLAUDE_CONFIG_DIR: "", CODEX_HOME: "", ...environment },
    });
    const config = path.join(f.home, ".codex", "config.toml");
    const mine = path.join(f.skill("my-skill"), "SKILL.md");
    fs.mkdirSync(path.dirname(config), { recursive: true });
    fs.writeFileSync(config, 'model = "keep-me"\n');
    fs.mkdirSync(path.dirname(mine), { recursive: true });
    fs.writeFileSync(mine, "mine");
    f.writeClaude({ theme: "dark", mcpServers: { mine: { command: "mine" } } });
    f.setServers({ docs, edited: docs });
    const nothing = cli(["--uninstall"]);
    assert.equal(nothing.status, 1);
    assert.match(nothing.stderr, /Nothing to uninstall/);
    ok(cli([]));
    const claude = f.readClaude();
    claude.mcpServers.edited.command = "my-edit";
    f.writeClaude(claude);
    ok(cli(["--uninstall", "--dry-run"]));
    assert.equal(fs.existsSync(f.skill("rtk")), true, "a preview must not remove anything");
    const removed = cli(["--uninstall"]);
    ok(removed);
    assert.match(removed.stdout, /Kept MCP server edited/);
    assert.deepEqual(fs.readdirSync(path.dirname(f.skill("rtk"))), ["my-skill"]);
    assert.deepEqual(fs.readdirSync(path.dirname(f.skill("rtk", ".agents"))), []);
    assert.equal(fs.readFileSync(config, "utf8"), 'model = "keep-me"\n');
    assert.deepEqual(f.readClaude(), { theme: "dark", mcpServers: { mine: { command: "mine" }, edited: { type: "stdio", command: "my-edit" } } });
    assert.equal(cli(["--uninstall"]).status, 1, "a second uninstall has nothing to do");

    // The clients read these folders instead when the variables are set.
    const [claudeDir, codexDir] = ["claude dir", "codex dir"].map((name) => path.join(f.home, name));
    const environment = { CLAUDE_CONFIG_DIR: claudeDir, CODEX_HOME: codexDir };
    f.setServers({ docs });
    ok(cli([], environment));
    assert.equal(fs.existsSync(f.skill("rtk")), false);
    assert.equal(fs.existsSync(path.join(claudeDir, "skills", "rtk", "SKILL.md")), true);
    assert.equal(JSON.parse(fs.readFileSync(path.join(claudeDir, ".claude.json"), "utf8")).mcpServers.docs.command, "docs-v1");
    assert.match(fs.readFileSync(path.join(codexDir, "config.toml"), "utf8"), /mcp_servers\."docs"/);
    ok(cli(["--uninstall"]));
    assert.deepEqual(fs.readdirSync(path.join(claudeDir, "skills")), [], "uninstall must find the folders that were used");
    assert.doesNotMatch(fs.readFileSync(path.join(codexDir, "config.toml"), "utf8"), /mcp_servers/);
  }
  {
    // Codex writes new tables before the end marker, which is the file's last comment.
    const f = createFixture("codex-tables-in-block");
    const config = path.join(f.home, ".codex", "config.toml");
    const read = () => fs.readFileSync(config, "utf8");
    f.setServers({ docs: { ...docs, env: { MODE: "a" } }, old: docs });
    ok(f.install());
    const added = [
      '[mcp_servers.mine]\ncommand = "mine"\nargs = [\n  "[mcp_servers.docs]",\n]',
      '[mcp_servers.mine.env]\nTOKEN = """\n[mcp_servers."docs"]\n"""',
      '# my project\n[projects."/work"]\ntrust_level = "trusted"',
    ];
    const tool = '[mcp_servers."docs".tools.search]\napproval_mode = "approve"';
    const end = "# <<< com.interneted.ai-agent-config:mcp";
    fs.writeFileSync(config, read().replace(end, `\n${[...added, tool, tool.replace("docs", "old")].join("\n\n")}\n${end}`));
    f.setServers({ docs: { ...docs, command: "docs-v2", env: { MODE: "b" } } });
    ok(f.install());
    const next = read();
    const blockStart = next.indexOf("# >>> com.interneted.ai-agent-config:mcp");
    for (const table of added) assert.ok(next.slice(0, blockStart).includes(table), `lost or left in the block: ${table}`);
    assert.ok(next.slice(blockStart).includes(tool), "a setting for our server must stay with it");
    assert.doesNotMatch(next, /docs-v1|MODE = "a"|"old"/);
    assert.equal(next.match(/^\[mcp_servers\."docs"\]$/gm).length, 2, "one table, and one line of the user's string");
    ok(f.install());
    assert.equal(read(), next, "a repeated installation must not change the file");
  }
  for (const hook of ["promote-fails", "promote-and-rollback-fail"]) {
    const f = createFixture(hook);
    for (const entry of ["Licenses", "overlays", "Skills", "upstreams.lock.json"]) {
      fs.cpSync(path.join(sourceRoot, entry), path.join(f.packageRoot, entry), { recursive: true });
    }
    const result = f.run("sync-upstreams.mjs", ["--overlays-only"], hook);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /simulated rename failure/);
    const stages = fs.readdirSync(f.packageRoot).filter((name) => name.startsWith(".sync-upstreams-stage-"));
    if (hook === "promote-fails") {
      assert.equal(fs.existsSync(path.join(f.packageRoot, "Skills", "rtk", "SKILL.md")), true);
      assert.deepEqual(stages, []);
    } else {
      assert.match(result.stderr, /Rollback is incomplete/);
      assert.equal(stages.length, 1, "the only backup must be kept");
      assert.equal(fs.existsSync(path.join(f.packageRoot, stages[0], ".backup", "Skills", "rtk", "SKILL.md")), true);
    }
  }
  console.log("Recovery tests passed: interrupted installs, concurrent saves, ownership, and incomplete rollback.");
} finally {
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
}
