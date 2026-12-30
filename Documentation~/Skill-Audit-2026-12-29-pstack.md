# Skill Audit — 2026-12-29 — pstack as the main workflow

- **Scope:** import [pstack](https://github.com/cursor/plugins/tree/main/pstack) 0.15.51 (`572c116`, MIT) and remove the Skills it covers. Requested by Ed.
- **Result:** 45 Skills become 72: 13 kept and 59 from pstack, of which 24 are one-rule `principle-*` Skills. Only 8 have a description that a model sees in every session.

## Removed because pstack covers them

| Removed | pstack replacement | What is lost |
| --- | --- | --- |
| `ask-matt` | `poteto-mode`, `poteto-help` | The map of the Matt Pocock flow. `README.md` keeps a short one |
| `diagnosing-bugs` | Bug fix, Perf issue, Runtime forensics, Trace forensics playbooks | Automatic start; the human-in-the-loop script |
| `implement` | Feature and Refactoring playbooks | Automatic start |
| `implement-spec` | Autopilot-stack, Autopilot-full | One integration branch per spec. pstack makes one PR per change |
| `prototype` | Prototype playbook | Automatic start; the separate logic and UI guides |
| `tdd` | `tdd` | Automatic start; test-first features. The pstack version covers bug fixes |
| `verification-before-completion` | `principle-prove-it-works` | Automatic start outside `poteto-mode` |
| `pr` | Opening a PR playbook, `technical-writing` | The one-way or two-way door line |
| `retro` | `reflect`, `correct` | Nothing notable |
| `wait-what` | `bro` | Use of `GLOSSARY.md` terms |
| `teach` | `teach` | Multi-session courses with lessons and learning records. The pstack version explains one topic in chat |
| `ea` | `poteto-mode` subagents, `show-me-your-work`, `recall` | The dated wiki |

## Removed to cut load

Visible descriptions cost context in every session. Claude Code's `skillUsage` record on Ed's machine showed no use of any Skill below. It does not cover Codex.

| Removed | Use instead |
| --- | --- |
| `to-spec`, `to-tickets`, `triage`, `wayfinder`, `setup-matt-pocock-skills` | `ed-brainstorm`, then the Multi-phase plan playbook. No issue-tracker publishing |
| `grill-me`, `grill-with-docs`, `domain-modeling` | `grilling`. No glossary or ADR trail |
| `codebase-design`, `improve-codebase-architecture` | `architect`, the Refactoring playbook. No HTML architecture survey |
| `handoff`, `claude-handoff` | The Pause safely and Session pickup playbooks |
| `research` | The Investigation playbook, or ask directly |
| `show-me` | `teach`, `ketchup` |
| `to-questionnaire`, `wizard`, `git-guardrails-claude-code`, `loop-me`, `software-factory`, `perfect-docs` | Nothing. Restore from Git when needed |

## Kept

- Can start on their own: `agent-browser`, `ce-commit`, `code-review`, `codegraph`, `frontend-design`, `grilling`, `unity-dev`, `writing-for-agents`.
- Explicit only: `ed-brainstorm`, `find-skills`, `manage-ai-agent-config`, `rtk`, `security-review`, and all of pstack.

## Not imported

- `make-bot-ui`: builds pages for Cursor's Grok Bot webhooks.
- `automations/benny`: Cursor Automations, not a Skill.

## Not proven

The import, links, metadata, and installation are tested. No playbook was run end to end in Claude Code or Codex.
