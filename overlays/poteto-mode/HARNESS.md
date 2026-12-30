# Harness notes

This package installs pstack as plain Skills, not as a plugin. Read the section for your client, then the shared rules.

## Claude Code

Read [the Claude Code adapter](docs/harness/claude-code.md) and apply it with these differences:

- `<pstack>/skills/<name>` is `../<name>`. `<pstack>/docs` is `docs/` in this folder.
- Commands have no `pstack:` prefix. Tell the user to type `/poteto-mode`, not `/pstack:poteto-mode`.
- The `pstack:poteto-agent` and `pstack:comment-sicko` agent types are not registered. For `poteto-agent`, spawn `general-purpose`. For `comment-sicko`, spawn `Explore`. Start the brief with `Read <absolute path>/subagents/<agent>.md and follow it.`, where `<absolute path>` is this folder, and add the absolute path of `SKILL.md` for `poteto-agent`.

## Codex and other clients

- Use the tools this session offers for subagents, task lists, and questions. When there is no subagent tool, do the step yourself and say that the review was not independent.
- Pass a model or effort only when the tool schema lists that value. Otherwise omit it. Skip `/setup-pstack`, because nothing loads the rule it writes.
- Run another Skill by reading `../<name>/SKILL.md`.
- Read `.cursor/skills/` as `.agents/skills/`, and `.cursor/rules/` as `AGENTS.md`.
- Skip a step that needs a Cursor-only feature, and name the skipped step in one line.

## Shared rules

- The user's own instructions, `CLAUDE.md`, and `AGENTS.md` win over any pstack Skill.
- Most playbooks end with **Opening a PR**. Push, open or merge a PR, or message anyone outside the session only when the user asked for it in this task. Otherwise stop at local commits when the user asked for commits, or at the working tree, and say so.
- The same limit covers ticket updates and evals or other jobs that cost money, although **Autonomy** in `poteto-mode` lets them proceed without asking.
- When the user asks for a PR, open it as a draft unless they ask for a ready one. This replaces the ready-for-review rule in `worker.md` and **Opening a PR**.
- `worker.md` does not carry the three rules above, so state them in every agent kickoff: no push, PR, merge, outside message, ticket update, or paid job unless the user asked for it in this task, and PRs open as drafts.
- Where a playbook or Skill says to delegate, do work that takes only a handful of tool calls yourself. Delegate work that is large enough to repay a new agent's reading, splits into independent pieces, or needs a reviewer who did not write it. The same test decides whether **arena** runs in the Feature playbook.
- Skills that this package installed contain `.ai-agent-config-owner.json`, and the next installation overwrites them. When `reflect`, `correct`, or `automate-me` would edit one, propose the change for the package repository instead.

- `setup-pstack` is explicit-only here, unlike upstream. The user must type it.
- For `poteto-help`: pstack is already installed. Update it with `npx --yes github:InternetED/ai-agent-config`, not `/add-plugin` or `/plugin install`. Custom Modes are Cursor-only, so tell the user to start each new task with `/poteto-mode`. This package also bundles Skills that the help table omits: `ed-brainstorm` (settle a vague idea), `grilling` (question a plan), `code-review` (standards and spec), `security-review`, and `find-skills`.

## Names that pstack does not bundle

| pstack says | Use |
| --- | --- |
| `/create-skill` | `writing-for-agents` |
| `control-ui` | `agent-browser`, or the project's own verification skill |
| `control-cli` | Run the CLI directly and keep its output |
| `/deslop` | `unslop` for prose. For code, reread the diff against **principle-laziness-protocol** |
| Any surface inside a Unity project | `unity-dev` |
