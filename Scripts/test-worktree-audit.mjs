#!/usr/bin/env node

// The audit decides which worktrees look safe to delete, so test it on real ones.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const script = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "Skills", "poteto-mode", "scripts", "worktree-audit.sh");
const root = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "ai-agent-config-worktree-audit-")));
const home = path.join(root, "home");
const shims = path.join(root, "shims");
const repository = path.join(root, "main repo");
const gitConfig = path.join(root, "gitconfig");
// Hidden untracked files must still hold a worktree.
fs.writeFileSync(gitConfig, "[user]\n\tname = Test\n\temail = tests@example.invalid\n[status]\n\tshowUntrackedFiles = no\n");
const environment = { ...process.env, HOME: home, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: gitConfig, GIT_CONFIG_COUNT: "0" };
delete environment.CLAUDE_CONFIG_DIR;
delete environment.CODEX_HOME;

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", env: environment, ...options });
  assert.equal(result.status, 0, `${command} ${args.join(" ")} failed:\n${result.error ?? ""}\n${result.stdout}\n${result.stderr}`);
  return result;
}
const git = (...args) => run("git", ["-C", repository, ...args]).stdout;

// On Windows a bare "bash" can be WSL, so use the one that ships with Git.
const bash = process.platform === "win32"
  ? path.resolve(run("git", ["--exec-path"]).stdout.trim(), "..", "..", "..", "bin", "bash.exe")
  : "bash";

function audit() {
  const command = `PATH="$(cd "$1" && pwd):$PATH"; export PATH; exec bash "$2" -b main`;
  const result = run(bash, ["-c", command, "audit", shims.replaceAll("\\", "/"), script.replaceAll("\\", "/")], { cwd: repository });
  const rows = new Map(result.stdout.trim().split(/\r?\n/).slice(2).map((line) => {
    const cells = line.split("\t");
    return [path.posix.basename(cells[8]), { dirty: cells[3], pr: cells[5], bucket: cells[7] }];
  }));
  return { rows, stderr: result.stderr };
}

try {
  fs.mkdirSync(shims, { recursive: true });
  fs.mkdirSync(home);
  const pullRequests = ["open-pr\\t#1/open", "closed-pr\\t#2/closed", "merged-pr\\t#3/merged"].join("\\n");
  fs.writeFileSync(path.join(shims, "gh"), `#!/bin/sh\nprintf '${pullRequests}\\n'\n`, { mode: 0o755 });
  fs.writeFileSync(path.join(shims, "origin"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });

  run("git", ["init", "--quiet", "--initial-branch", "main", repository]);
  fs.writeFileSync(path.join(repository, "file.txt"), "one\n");
  git("add", ".");
  git("commit", "--quiet", "-m", "fixture");
  const worktree = (name) => path.join(root, name);
  for (const name of ["clean", "new-file", "edited", "in-use", "in-use-2", "open-pr", "closed-pr", "merged-pr", "locked", "locked-edited"]) {
    git("worktree", "add", "--quiet", "-b", name, worktree(name));
  }
  git("worktree", "add", "--quiet", "-b", "spaced", worktree("with space"));
  fs.writeFileSync(path.join(worktree("new-file"), "NewFeature.cs"), "class NewFeature {}\n");
  fs.writeFileSync(path.join(worktree("edited"), "file.txt"), "two\n");
  fs.writeFileSync(path.join(worktree("locked-edited"), "file.txt"), "two\n");
  git("worktree", "lock", worktree("locked"));
  git("worktree", "lock", "--reason", "on a USB drive", worktree("locked-edited"));
  for (const name of ["closed-pr", "merged-pr"]) {
    run("git", ["-C", worktree(name), "commit", "--quiet", "--allow-empty", "-m", "work"]);
  }

  const withoutSessions = audit();
  assert.match(withoutSessions.stderr, /nothing is marked safe/);
  assert.equal([...withoutSessions.rows.values()].some((row) => row.bucket === "safe"), false);

  const sessions = path.join(home, ".codex", "sessions", "2026", "01", "01");
  fs.mkdirSync(sessions, { recursive: true });
  fs.writeFileSync(path.join(sessions, "rollout-1.jsonl"), `${JSON.stringify({ type: "session_meta", payload: { cwd: worktree("in-use") } })}\n`);
  const { rows } = audit();
  const buckets = Object.fromEntries([...rows].map(([name, row]) => [name, row.bucket]));
  assert.deepEqual(buckets, {
    "clean": "safe",
    "new-file": "hold-untracked",
    "edited": "hold-wip",
    "in-use": "verify-recent-chat",
    "in-use-2": "safe",
    "open-pr": "hold-open-pr",
    "closed-pr": "review",
    "merged-pr": "safe",
    "with space": "safe",
    "locked": "hold-locked",
    "locked-edited": "hold-wip",
  });
  assert.equal(rows.get("new-file").dirty, "untracked:1");

  const claude = path.join(home, ".claude", "projects", "x");
  fs.mkdirSync(claude, { recursive: true });
  fs.writeFileSync(path.join(claude, "session.jsonl"), `${JSON.stringify({ cwd: worktree("with space") })}\n`);
  assert.equal(audit().rows.get("with space").bucket, "verify-recent-chat");

  // A path in a command can be followed by anything, and Codex nests JSON in JSON.
  // One worktree per spelling, so that a single audit checks them all.
  const spellings = [" && ls", "; ls", ")", "`", "\\n", "\n", "", ".", ",", "，"].map((next) => (target) => JSON.stringify({ cmd: `cd ${target}${next}` }));
  spellings.push((target) => JSON.stringify({ arguments: JSON.stringify({ workdir: target }) }), (target) => `cd ${target}`);
  if (process.platform === "win32") {
    const posix = (target) => target.replaceAll("\\", "/");
    spellings.push((target) => `cd ${posix(target)} && ls`, (target) => `cd /${target[0].toLowerCase()}${posix(target).slice(2)} && ls`);
  }
  const lines = spellings.map((spell, index) => {
    git("worktree", "add", "--quiet", "-b", `spelling-${index}`, worktree(`spelling-${index}`));
    return spell(worktree(`spelling-${index}`));
  });
  fs.writeFileSync(path.join(sessions, "rollout-1.jsonl"), `${[...lines, `cd ${worktree("in-use-2")} && ls`].join("\n")}\n`);
  const spelled = audit().rows;
  for (const [index, line] of lines.entries()) assert.equal(spelled.get(`spelling-${index}`).bucket, "verify-recent-chat", line);
  assert.equal(spelled.get("in-use-2").bucket, "verify-recent-chat");
  assert.equal(spelled.get("in-use").bucket, "safe", "a longer name must not match");
  console.log("Worktree audit tests passed.");
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
