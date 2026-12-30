import fs from "node:fs";
import path from "node:path";

const { posix } = path;
const TREE = "harness/pstack/claude-code";
const SOURCE = "https://github.com/cursor/plugins";
const LINK = /\]\(([^)\s]+)\)/g;
// The line that pstack's own generator puts in every Skill that uses Cursor names.
const ADAPTER_LINE = /^In Claude Code, read \[the Claude Code adapter\]\([^)]*\) once per session before you follow this skill\. It maps the Cursor names in pstack skills to Claude Code\.$/m;
const HARNESS_FILE = "HARNESS.md";
// Small fixes to imported code: [file in the pstack tree, upstream text, local text].
// An import fails when upstream changes a patched passage, so no fix is lost silently.
export const PATCHES = [
  // GitHub reports UNKNOWN until it has computed mergeability, so READY must wait for it.
  ["skills/poteto-mode/scripts/watch-pr/policy.ts", `  const pending = nonEmpty(
    checks.checks.filter(
      (check): check is T.PendingCheck => check.kind === "pending"
    )
  );
`, `  const pendingChecks = checks.checks.filter(
    (check): check is T.PendingCheck => check.kind === "pending"
  );
  if (facts.mergeable === "UNKNOWN")
    pendingChecks.push({
      kind: "pending",
      name: "GitHub mergeability",
      reportedState: "PENDING",
      description: "GitHub has not computed mergeability yet",
      link: "",
      workflow: "",
    });
  const pending = nonEmpty(pendingChecks);
`],
  ["skills/poteto-mode/scripts/watch-pr/render.ts", `    return "⚠️ changes requested";
`, `    return "⚠️ changes requested";
  if (row.facts.mergeable === "UNKNOWN") return "⏳ computing";
`],
  // This package never acts outside the working copy unless the user asked for it.
  ["skills/poteto-mode/SKILL.md", `**Just do it.** Use any MCP tool. Reversible work and external actions (team chat, ticket updates, kicking off evals) proceed without asking.
`, `**Just do it.** Use any MCP tool. Reversible work in the working copy proceeds without asking.

**Only when the operator asked for it in this task:** pushing, opening or merging a PR, messaging anyone outside the session, updating tickets, and evals or other jobs that cost money.
`],
  ["skills/poteto-mode/worker.md", `- Open every PR ready for review, never as a draft.
`, `- Push, open or merge a PR, message anyone outside the run, update a ticket, or start a job that costs money only when your kickoff says the operator asked for it. Open a requested PR as a draft unless the kickoff asks for a ready one.
`],
];

function fail(message) {
  throw new Error(`pstack import: ${message}`);
}

function walk(root, relative = "") {
  return fs.readdirSync(path.join(root, relative), { withFileTypes: true }).flatMap((entry) => {
    const child = posix.join(relative, entry.name);
    return entry.isDirectory() ? walk(root, child) : [child];
  });
}

// The installer copies Skill directories only. Files that pstack keeps beside
// skills/ therefore travel inside poteto-mode. null means "not bundled".
function destinationOf(file, excluded) {
  const [top, skill] = file.split("/");
  if (top === "skills") {
    if (excluded.has(skill) || file.startsWith("skills/statechart/scripts/test/")) return null;
    return file.slice("skills/".length);
  }
  if (file.startsWith("docs/guide/images/")) return null;
  if (top === "docs" || file === "README.md") return `poteto-mode/${file}`;
  if (top === "agents") return `poteto-mode/subagents/${file.slice("agents/".length)}`;
  return null;
}

/** Return `text` of the imported `file` with its PATCHES applied. */
export function patchPstackText(file, text) {
  for (const [name, upstream, local] of PATCHES) {
    if (name !== file) continue;
    if (text.split(upstream).length !== 2) fail(`${file} no longer has the text that PATCHES in Scripts/pstack.mjs replaces`);
    text = text.replace(upstream, () => local);
  }
  return text;
}

/**
 * Convert the Claude Code tree in a cursor/plugins checkout into plain Skill
 * directories under `output`. Returns the imported Skill names, sorted.
 */
export function convertPstack(checkout, output, { excludedSkills = [] } = {}) {
  const tree = path.join(checkout, ...TREE.split("/"));
  if (!fs.existsSync(path.join(tree, "skills", "poteto-mode", "SKILL.md"))) fail(`${TREE} has no poteto-mode Skill`);
  const excluded = new Set(excludedSkills);
  const files = walk(tree);
  const known = new Set(files);

  const relink = (file, destination, text) => text.replace(LINK, (link, href) => {
    const target = href.replace(/[#?].*$/, "");
    if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) return link;
    const resolved = posix.join(posix.dirname(file), target);
    const suffix = href.slice(target.length);
    if (known.has(resolved)) {
      const moved = destinationOf(resolved, excluded);
      if (moved) return `](${posix.relative(posix.dirname(destination), moved)}${suffix})`;
      // main, not the pin: otherwise every upstream commit would look like a Skill change.
      return `](${SOURCE}/blob/main/${TREE}/${resolved}${suffix})`;
    }
    const directory = resolved.replace(/\/$/, "");
    if (!files.some((name) => name.startsWith(`${directory}/`))) return link;
    return `](${SOURCE}/tree/main/${TREE}/${directory}${suffix})`;
  });

  for (const [file] of PATCHES) {
    if (!known.has(file)) fail(`${file} is gone; update PATCHES in Scripts/pstack.mjs`);
  }

  let adapted = 0;
  for (const file of files) {
    const destination = destinationOf(file, excluded);
    if (!destination) continue;
    const target = path.join(output, ...destination.split("/"));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(tree, file), target);
    if (PATCHES.some(([name]) => name === file)) {
      fs.writeFileSync(target, patchPstackText(file, fs.readFileSync(target, "utf8")), "utf8");
    }
    if (!file.endsWith(".md")) continue;
    let text = fs.readFileSync(target, "utf8");
    if (ADAPTER_LINE.test(text)) {
      adapted += 1;
      const harness = posix.relative(posix.dirname(destination), `poteto-mode/${HARNESS_FILE}`);
      text = text.replace(ADAPTER_LINE, `Read [the harness notes](${harness}) once per session before you follow this skill. They map the Cursor names in pstack skills to your client.`);
    }
    fs.writeFileSync(target, relink(file, destination, text), "utf8");
  }
  if (adapted === 0) fail("no Skill has the expected adapter line; update ADAPTER_LINE in Scripts/pstack.mjs");

  const names = fs.readdirSync(output).sort();
  for (const name of names) {
    const skillFile = path.join(output, name, "SKILL.md");
    if (!fs.existsSync(skillFile)) fail(`${name} has no SKILL.md`);
    // Codex ignores disable-model-invocation and reads this policy instead.
    const frontmatter = fs.readFileSync(skillFile, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    const metadata = path.join(output, name, "agents", "openai.yaml");
    if (/^disable-model-invocation:\s*true\s*$/m.test(frontmatter) && !fs.existsSync(metadata)) {
      fs.mkdirSync(path.dirname(metadata), { recursive: true });
      fs.writeFileSync(metadata, "policy:\n  allow_implicit_invocation: false\n", "utf8");
    }
  }
  return names;
}
