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
const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "ai-agent-config-recovery-"));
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
  if (target.includes("wizard")) process.exit(99);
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
  for (const skill of ["grilling", "wizard"]) {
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
    fs.rmSync(path.join(f.packageRoot, "Skills", "wizard"), { recursive: true });
    interrupted(f.install(["--prune"], "crash-prune"));
    ok(f.install());
    for (const client of [".agents", ".claude"]) assert.equal(fs.existsSync(f.skill("wizard", client)), false, "a retry must finish pruning");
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
    fs.rmSync(path.join(f.packageRoot, "Skills", "wizard"), { recursive: true });
    f.setServers({});
    ok(f.install([]));
    assert.equal(fs.existsSync(f.skill("wizard")), true);
    f.setServers({ docs: { ...docs, command: "docs-v2" } });
    ok(f.install([]));
    f.setServers({});
    ok(f.install());
    assert.equal(fs.existsSync(f.skill("wizard")), false, "a later --prune must remove a Skill dropped earlier");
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
    fs.mkdirSync(path.dirname(f.skill("wizard")), { recursive: true });
    fs.symlinkSync(linked, f.skill("wizard"), "junction");
    assert.equal(f.install().status, 1);
    ok(f.install(["--force"]));
    assert.deepEqual(fs.readdirSync(linked), ["mine.txt"], "replacing a link must not touch its target");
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
      assert.equal(fs.existsSync(path.join(f.packageRoot, "Skills", "wizard", "SKILL.md")), true);
      assert.deepEqual(stages, []);
    } else {
      assert.match(result.stderr, /Rollback is incomplete/);
      assert.equal(stages.length, 1, "the only backup must be kept");
      assert.equal(fs.existsSync(path.join(f.packageRoot, stages[0], ".backup", "Skills", "wizard", "SKILL.md")), true);
    }
  }
  console.log("Recovery tests passed: interrupted installs, concurrent saves, ownership, and incomplete rollback.");
} finally {
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
}
