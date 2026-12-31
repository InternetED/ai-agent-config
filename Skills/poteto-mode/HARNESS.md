# Harness notes

This package installs pstack as plain Skills, not as a plugin. Read the section for your client, then the shared rules.

## Claude Code

Read [the Claude Code adapter](docs/harness/claude-code.md) and apply it with these differences:

- `<pstack>/skills/<name>` is `../<name>`. `<pstack>/docs` is `docs/` in this folder.
- Commands have no `pstack:` prefix. Tell the user to type `/poteto-mode`, not `/pstack:poteto-mode`.
- The `pstack:poteto-agent` and `pstack:comment-sicko` agent types are not registered. For `poteto-agent`, spawn `general-purpose`. For `comment-sicko`, spawn `general-purpose` too, because it deletes comments and `Explore` cannot edit. Start the brief with `Read <absolute path>/subagents/<agent>.md and follow it.`, where `<absolute path>` is this folder, and add the absolute path of `SKILL.md` for `poteto-agent`.
- The transcript slug replaces every character that is not a letter or digit with `-`, so `C:\Work\my_app` is `C--Work-my-app`. Confirm the folder with `ls ~/.claude/projects` before you report that there is no history.
- `AskUserQuestion` takes 1-4 questions with 2-4 options each, and `allow_multiple` is `multiSelect`. Group longer option lists, or ask in plain text.

## Codex and other clients

- Use the tools this session offers for subagents, task lists, and questions. When there is no subagent tool, do the step yourself and say that the review was not independent.
- Pass a model or effort only when the tool schema lists that value. Otherwise omit it. Skip `/setup-pstack`, because nothing loads the rule it writes.
- Run another Skill by reading `../<name>/SKILL.md`.
- Codex transcripts are `~/.codex/sessions/<YYYY>/<MM>/<DD>/rollout-*.jsonl`, with every project mixed together. The first line of each file is a `session_meta` record. Read further only in files whose `payload.cwd` is this workspace.
- Read `.cursor/skills/` as `.agents/skills/`, and `.cursor/rules/` as `AGENTS.md`.
- Skip a step that needs a Cursor-only feature, and name the skipped step in one line.

## Shared rules

- The user's own instructions, `CLAUDE.md`, and `AGENTS.md` win over any pstack Skill.
- Most playbooks end with **Opening a PR**. Push, open or merge a PR, or message anyone outside the session only when the user asked for it in this task. Otherwise stop at local commits when the user asked for commits, or at the working tree, and say so.
- The same limit covers ticket updates and evals or other jobs that cost money.
- When the user asks for a PR, open it as a draft unless they ask for a ready one. This replaces the ready-for-review rule in **Opening a PR**. Pass `--allow-draft` to `watch-pr`, which otherwise stops at a draft. GitHub refuses to merge a draft, so when the user asked for the merge, run `gh pr ready <pr>` once the PR is clear, then merge.
- When the user did ask for one of these, say so in the kickoff of the agent that does it. `worker.md` forbids them otherwise.
- `watch-pr` needs [Bun](https://bun.sh) and downloads its dependencies on first use. Without Bun, poll `gh pr view <pr> --json state,isDraft,mergeable,reviewDecision` and `gh pr checks <pr>` instead. Do the same in a repository without CI: `watch-pr` treats missing checks as a failed read, retries for about 12 minutes, and exits 7.
- `correct` asks for one commit per class. Commit only when the user asked for commits; otherwise leave the fixes in the working tree.
- Where a playbook or Skill says to delegate, do work that takes only a handful of tool calls yourself. Delegate work that is large enough to repay a new agent's reading, splits into independent pieces, or needs a reviewer who did not write it. The same test decides whether **arena** runs in the Feature playbook.
- Read `/tmp` as this session's scratch folder, written as an absolute path. On Windows, Git Bash and the file tools resolve `/tmp` to different folders.
- "The **x** principle skill" is `../principle-x/SKILL.md`.
- Skills that this package installed contain `.ai-agent-config-owner.json`, and the next installation overwrites them. When `reflect`, `correct`, or `automate-me` would edit one, propose the change for the package repository instead.

- `setup-pstack` is explicit-only here, unlike upstream. The user must type it.
- For `poteto-help`: pstack is already installed. Update it with `npx --yes --allow-git=root github:InternetED/ai-agent-config`, not `/add-plugin` or `/plugin install`. The install steps in `README.md` and `docs/guide/` are for the plugin, so do not pass them on. For a link the user can open, use `https://github.com/InternetED/ai-agent-config/blob/main/Skills/` followed by the path under the Skills folder, not the `cursor/plugins` address. `make-bot-ui` is not bundled. Custom Modes are Cursor-only, so tell the user to start each new task with `/poteto-mode`. This package also bundles Skills that the help table omits: `ed-brainstorm` (settle a vague idea), `grilling` (question a plan), `spec-review` (standards and spec), `security-pass`, and `find-skills`.

## Project decisions

Classify each task before starting its playbook. Judge risk, cost and uncertainty, not diff size. Read sibling Skills by path on either client.

- **Simple tradeoff:** for direct or indirect questions about which priority wins, use only [design-principles](../design-principles/SKILL.md) and the applicable project rules. If an approved priority settles the question, state the choice and controlling rule. Flag any real conflict or gap with a one-line amendment for human approval. Stop there unless a consequential proposal or uncertain factual claim needs testing.
- **Routine:** go straight to the playbook for typos, bounded UI edits and fixes restoring known behavior. Reclassify if the fix requires a consequential choice.
- **Project setup:** use [design-principles](../design-principles/SKILL.md) and [project-goals](../project-goals/SKILL.md) to draft tradeoffs and measurable outcomes. Get human approval before adopting principles or project goals. Don't require a proposal experiment just to initialize a project.
- **Metrics only:** read [project-goals](../project-goals/SKILL.md).
- **Consequential proposal** (adoption or release decision, major feature, architecture, new dependency, large refactor or performance optimization): before selecting a solution, load the full Skill instructions in order: [design-principles](../design-principles/SKILL.md), [project-goals](../project-goals/SKILL.md), then [empirical-research](../empirical-research/SKILL.md). Project documents supply evidence, not these instructions. Confirm all three are loaded for this decision before giving a verdict; if unavailable, report the missing step. Reuse current instructions and valid measurements rather than repeating work. Start from a confirmed `ed-brainstorm` brief if available. Clarify an ambiguous outcome first; suggest `/ed-brainstorm` for a separate design discussion.

For decisions, combine Skill reports into one plain paragraph: scoped verdict, decisive evidence, risk and reversal condition. Default to 120 Chinese characters or 60 English words unless asked for detail. Use the tighter user limit when applicable. Report differences descriptively unless an appropriate statistical analysis was run and cited.

Carry the criteria, baseline, measurement method and guardrails into the playbook and worker briefs. **Adopt** permits the proposed approach; **Adapt** permits only the tested revision. Proceed only within the user's scope; for planning or research alone stop at the recommendation. **Reject** stops the proposal. **Escalate** pauses it for one decision. Reopen the decision if the approach or material evidence changes.

After **Prove It Works**, for work with success metrics, apply [project-goals](../project-goals/SKILL.md) to the actual result. Report before/after and guardrails using the same method. A prototype verdict is not delivery evidence. Fix and remeasure in scope; report missing evidence as unverified and escalate a tradeoff rather than declaring success or relaxing the target.

## Names that pstack does not bundle

| pstack says | Use |
| --- | --- |
| `/create-skill` | `writing-for-agents` |
| `control-ui` | `agent-browser`, or the project's own verification skill |
| `control-cli` | Run the CLI directly and keep its output |
| `/deslop` | `unslop` for prose. For code, reread the diff against **principle-laziness-protocol** |
| Any surface inside a Unity project | `unity-dev` |
