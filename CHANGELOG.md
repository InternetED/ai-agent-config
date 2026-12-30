# Changelog

## [Unreleased]

## [0.17.0] - 2026-12-30

- **Breaking:** rename `code-review` to `spec-review`, because Claude Code has a built-in `/code-review` that finds bugs. This one checks a change against the project's rules and its spec. It now compares with the default branch when you name no base, and accepts the request in the conversation as the spec.
- Add `--uninstall`, which removes the Skills and MCP entries this package installed and keeps yours.
- User scope follows `CLAUDE_CONFIG_DIR` and `CODEX_HOME`. Before, the installation reported success, but the clients did not see the files.
- `--dry-run` ends with "Would install". A project's `.ai-agent-config/` folder ignores itself in Git and no longer records an absolute path. On macOS and Linux, installed scripts are executable.
- pstack: the rule against unasked pushes, PRs, messages, ticket updates, and paid jobs is now in `poteto-mode` and in the brief that every subagent reads, not only in the harness notes. The notes also cover `watch-pr` without Bun or without CI, and stop `correct` from committing unasked.
- `ce-commit` checks the staged files against the group before it commits a partly staged one.
- Turn off CodeGraph telemetry for its CLI commands, and describe the hooks that RTK 1.x adds to a project.
- README: an English quick start, uninstall steps, what changes on disk, how Codex shows Skills, and what a major version will protect. Add `SECURITY.md`.
- Run the tests on Windows and macOS and on Node 18 to 24.
- Remove the 338-item list of game-development Skills. It was a reference catalog that no Skill used; the audit of 2026-12-11 keeps what was learned from it.

## [0.16.0] - 2026-12-30

- Keep MCP servers that Codex added to `config.toml`. Codex writes them inside this package's managed block, and the next installation deleted them.
- `--force` moves your own Skills with the same names to `.ai-agent-config/backups/` instead of deleting them, and the collision error lists every one, not only the first.
- Fix installation on Windows with Node 22 when the path has non-ASCII characters. It crashed, or reported success after copying only some of the files.
- Add `--allow-git=root` to the install commands, because npm 12 refuses packages from Git without it.
- Fix the Unity menu, which never appeared: the Editor script had no `.meta` files and did not compile.
- Worktree cleanup recognizes a worktree in recent sessions whatever character follows its path, and holds locked worktrees. Both cases could be marked `safe`.
- Add the upstream NOTICE and change notices for the Apache-2.0 material in `unity-dev` and `agent-browser`.

## [0.15.0] - 2026-12-30

- Worktree cleanup no longer treats new, untracked files as disposable. The audit holds them, reads Claude Code and Codex sessions as well as Cursor's, handles paths with spaces, works without `jq`, and no longer counts a PR closed without merging as safe.
- `ce-commit` keeps hunks that the user left unstaged out of the commit, and handles merges and already staged renames and deletions.
- `watch-pr` waits while GitHub is still computing mergeability instead of reporting READY.
- Rename `security-review` to `security-pass`, because Claude Code has a built-in `/security-review`. It now covers committed, staged, and untracked changes.
- Harness notes: say how draft PRs are watched and merged, where Claude Code on Windows and Codex keep transcripts, how many options a question can have, and which links `poteto-help` gives. Comment Sicko can now edit.
- Correct the RTK removal steps, the `find-skills` confirmation rule, and the `unity-dev` importer's pivot for an Aseprite slice that does not cover the whole frame.

## [0.14.1] - 2026-12-30

- Tighten the pstack harness notes: small work is done directly instead of delegated, ticket updates and paid jobs need a request like pushes and PRs do, PRs open as drafts, and every agent kickoff states these limits. `poteto-help` now gives this package's update command and names the bundled Skills outside pstack.
- `ce-commit` makes one commit per concern without stopping to ask, and no longer mentions plan unit IDs. `code-review` gives its sub-agent the path of the smell baseline instead of pasting it. `writing-for-agents` states correctly that one Skill can run a user-invoked Skill by path.
- Maintain `ce-commit` in this repository, because its upstream retired it and `npm run upstreams` failed as a result. The `--compound-ref` option is gone.
- List in the README which Skills `/poteto-mode` runs by itself.

## [0.14.0] - 2026-12-30

- Make [pstack](https://github.com/cursor/plugins/tree/main/pstack) the main engineering workflow: import 59 of its 60 Skills for Claude Code and Codex, refreshed by `npm run upstreams`. Start with `/poteto-mode`. They run only when you name them. `HARNESS.md` keeps this pack's rule that nothing is pushed, opened as a PR, or merged unless you ask.
- **Breaking:** remove 32 Skills that pstack covers or that went unused, including the whole Matt Pocock spec, ticket, and triage flow. `tdd` and `teach` now load the pstack versions. 13 other Skills remain, and only 8 Skills in the pack can start on their own, down from 38. See `Documentation~/Skill-Audit-2026-12-29-pstack.md`.
- Refresh only the listed Matt Pocock Skills in `npm run upstreams`; new upstream Skills are no longer added automatically.
- Remove dated prompt text: `writing-for-agents` now fixes a weak instruction with a checkable criterion instead of a louder word, `ce-commit` and `manage-ai-agent-config` no longer mention Skills that do not exist, and `manage-ai-agent-config` opens a Draft PR only when asked.
- Add a `flipbook-import.md` reference to `unity-dev`: an Editor script that turns a sprite sheet PNG plus Aseprite-style JSON into sliced sprites and animation clips with per-frame timing, looping, pivot, and events. Checked on Unity 6000.3.30f1 with a generated character. Document agent-sprite-forge as an optional external plugin for making the art; none of its files are bundled.
- Drop the generic first step from `find-skills` and the feature list from `agent-browser`.
- Keep LF line endings when importing upstream Skills. With `core.autocrlf` on, shell scripts became CRLF files that bash could not run.
- Rewrite the README around a quick start, prompts to copy, and a list of all 72 Skills.

## [0.13.1] - 2026-12-24

- Make installation resumable. An interrupted run no longer leaves Skills or MCP entries that the next run rejects as unmanaged: state is recorded before the first change, and a Skill's owner marker is written before its content.
- Stop overwriting settings that Claude Code or Codex saves during an installation. Configuration files are re-read just before writing and replaced by rename.
- Recognize managed MCP entries by content. An entry edited after installation now stops the run instead of being replaced. Entries removed from the catalog stay on record without `--prune`, so a later `--prune` can still remove them.
- Keep the staging directory and print the backup locations when an upstream promotion cannot be fully rolled back; previously the only copy was deleted.
- Queue every validation run instead of replacing the pending one, so quick successive pushes cannot skip a release.
- Add TLA+ models of these state machines under `Documentation~/tla/`.

## [0.13.0] - 2026-12-24

- Audit Skill prompts for Claude Opus 5.6. `verification-before-completion` states its rule once and accepts a result until something it covers changes. `grilling` and `implement-spec` delegate sizeable work instead of every lookup and clean merge. `tdd` uses the named seams, or states its own and carries on, and asks first only when a public interface would change. `to-spec` asks for full coverage instead of length. Correct the PowerShell guidance and the split-commit gate in `ce-commit`, a route to a missing `grill` Skill in `to-tickets`, and undefined terms in `pr`. Shorten the `agent-browser` trigger description and yield to Orca's embedded browser inside Orca; drop dated install counts and generic tips from `find-skills`.

## [0.12.0] - 2026-12-22

- Extend `unity-dev` with on-device release QA: verify fresh installs, upgrades that preserve player progress, and recovery from interruptions on the actual release candidate. Report untested device coverage and require approval before rollout.
- Extend `unity-dev` playtesting with greybox level and core-loop validation. Observe whether uncoached players find the goal, recover from failure, and start the next cycle; revise the first point where progress stops and retest with fresh players.
- Add a `2d-world.md` reference to `unity-dev` covering project setup, sprite import and atlases, sorting, tilemaps, 2D physics and movement, pixel-art cameras, 2D lights, and sprite animation. Claims were checked against the Unity 6.3 docs, and the marked ones reproduced in a test project. `2d-and-ui.md` becomes `ui.md`, and its atlas section moves to the new file.
- Correct the `unity-dev` trigger guidance: kinematic bodies do fire triggers against kinematic and static colliders; only collision messages are withheld. Add audio, web-save, shared Editor/player save path, HUD tap-through, YAML-merge, and auto-property serialization gotchas, and let the Skill trigger when a new Unity game is started.
- Extend `unity-dev` from further audit rounds, including small 2D games built and played by script. Cover collider and tilemap setups that let everything fall through a level, sprite shaders that drop flip and colour, materials missing on script-built effects, camera shake lost under hit-stop, moving platforms, knockback, sleeping triggers, input-driven tests, tapping sprites, script edits that never reach disk, worktree Editors, mobile save timing, Android signing, App Bundle output and architecture checks, and Web hosting. Replace the obsolete `Physics2D` `NonAlloc` advice. Fix pairs of advice that failed when followed together, such as sprite taps with the pointer-over-UI check. Replace the separate ground-check, slope, one-way, and moving-platform lines with one tested character script in `platformer-controller.md`.
- Point `ask-matt` to `unity-dev` for work inside a Unity game.

## [0.11.0] - 2026-12-22

- Add a `2d-and-ui.md` reference to the local `unity-dev` Skill: mixing uGUI and UI Toolkit, fonts and locales, sprite atlases, phone layout and safe areas, and the cost of hidden screens. Ideas are synthesized from scenario-labs/skills (MIT); no upstream files or scripts are imported.
- Remove seven Skills with no recorded use: `migrate-to-shoehorn`, `setup-ts-deep-modules`, `scaffold-exercises`, `setup-pre-commit`, `writing-fragments`, `writing-shape`, and `writing-beats`. Add `excludedSkills` to the Matt Pocock source in `upstreams.lock.json` so upstream refreshes do not re-import them. The library now contains 45 Skills; installed client copies change only on the next install.

## [0.10.0] - 2026-12-22

- Refresh the manual `find-skills` and `agent-browser` imports on 2026-12-22. `find-skills` now requires explicit user confirmation before installing and treats search results as untrusted; `agent-browser` now treats page output as untrusted data. The local `find-skills` routing description is unchanged.
- Refresh the automatic upstream sources on 2026-12-22. Follow the upstream rename of `chief-of-staff` to `ea`, and keep `setup-pre-commit` as a local Skill after its upstream removal. Reconcile the upstream body changes into the localized overlays (including code review of uncommitted work, tdd mock drift, dated handoffs, and wayfinder completion rules) while keeping the local commit and draft-PR gates. The library still contains 52 Skills; installed client copies remain unchanged.
- Add the pinned CodeGraph 1.6.7 MCP server (telemetry off) as the first shared MCP definition, and a local `codegraph` Skill that has agents build a missing per-repository index. Installation stops on an existing unmanaged `codegraph` MCP entry. The library now contains 52 Skills; installed client copies remain unchanged.
- Add the local `unity-dev` Skill after reviewing a 338-item game-development Skill list: one model-invoked Skill for landing Unity changes (serialized-data invariants and a compile → Console → tests → Play → human verification ladder), with on-demand references for subsystem gotchas, frame-time profiling, and feel/prototype/playtest work. Ideas are synthesized from awesome-gamedev-agent-skills, unity-mcp, and Claude-Code-Game-Studios; no upstream files are imported. The library now contains 51 Skills; installed client copies remain unchanged.
- Refresh all six registered upstream pins on 2026-12-01. Import `perfect-docs`; absorb the `chief-of-staff` delegate-and-remember rewrite, domain-modeling ADR/glossary guidance, the GitHub wayfinder frontier query, and the `agent-browser` stub update. Reconcile `ce-commit` (message on stdin), `to-tickets` (optional parent title), and `chief-of-staff` routing overlays; keep the local no-auto-commit policy in `implement` over upstream's commit-before-review. The library now contains 50 Skills; installed client copies remain unchanged.
- Refresh the Compound Engineering upstream pin on 2026-11-19; Matt Pocock remains at its existing revision. No effective Skill or license content changes after overlays; preserve all 49 Skills and leave manual imports and installed client copies unchanged.
- Refresh automatic upstream sources on 2026-11-17. Clarify software-factory tasks versus CI workflow/job names, and require explore tasks to verify ticket claims, leave findings, and never push. Preserve all 49 Skills, local overlays, manual imports, and installed client copies.
- Document a Traditional Chinese scenario-based guide for all 49 Skills, including invocation examples, architecture-survey versus module-design boundaries, explicitly invoked Skills, and the current limits of `ask-matt` routing.
- Refresh the automatic Matt Pocock and Compound Engineering upstream pins, preserve local Skills and overlays, and import the explicitly invoked `software-factory` Skill with a thin routing-description overlay. The library now contains 49 Skills; manual imports and installed client copies remain unchanged.

## [0.9.0] - 2026-10-19

- Refresh all six registered upstream pins, import the explicitly invoked `chief-of-staff` Skill with a durable routing-description overlay, and absorb issue-tracker guidance and wizard environment-handling improvements from Matt Pocock. Preserve existing local adaptations and licenses; the library now contains 48 Skills. No installed client files or external runtimes are updated.
- Add optional project-local NVIDIA SkillSpector installation with a pinned upstream dependency, isolated Python environment, static scan commands, and documented recursive coverage limits; leave global configuration and Skills/MCP installation unchanged.
- Remove `mcp-builder`, its bundled evaluation scripts/references, durable overlays, provenance and project installation records, and dedicated tests; retain SkillSpector and reduce the library to 47 Skills.

## [0.8.0] - 2026-10-05

- Refresh the automatic Matt Pocock imports from upstream main, retaining durable overlays, standalone/manual provenance, and locally maintained Skills; compound-engineering remains at its existing upstream revision.
- Record provenance for all 48 Skills in the upstream lock: repository, exact import paths/pins, local origins, and explicit update policies. Enforce complete unique ownership, preserve standalone/local records during refresh, update moved upstream paths, and use one revision source of truth in third-party notices. Include RTK upstream/documentation links and its verified CLI version in the bundled Skill.
- Add opt-in RTK initialization via `--rtk claude|codex|both`, preserving explicit user/project scope, checking the separately installed binary before package writes, and delegating configuration to native RTK. Bundle setup/removal guidance without enabling RTK by default; ignore local RTK command-history databases and SQLite sidecars.
- Add HumanLayer’s `show-me` visual-explanation Skill with pinned MIT provenance, explicit-invocation metadata for Claude Code and Codex, portable HTML opening, and bundled license.
- Automate stable GitHub tags and Releases after successful main validation; skip published versions, preserve existing tags, and use version-specific changelog notes with job-scoped permissions.

## [0.7.0] - 2026-10-02

- Add selected Anthropic `frontend-design` and `mcp-builder` Skills with complete supporting resources, pinned provenance, and Apache-2.0 licenses; preserve scoped frontend routing in a durable overlay and exclude `skill-creator` after confirming a review-page script-injection risk.
- Add Vercel’s `agent-browser` Skill with pinned source attribution and Apache-2.0 license; document its separately installed CLI/browser runtime.
- Add Vercel’s `find-skills` discovery workflow, scoped routing metadata, pinned source attribution, and MIT license; preserve project-level Skills CLI installation metadata.
- Reject unmanaged MCP name collisions and non-boolean `enabled` values; preflight configuration and all Skill destinations before installation writes.
- Protect all durable local Skills from upstream imports and require explicit scope for upstream apply/install.
- Validate staged upstream updates and optional install destinations before promoting Skills, licenses, and lock pins.
- Fix overlay dry-run replacement/merge parity, validate all overlay plans before writes, and reject full-file overlays without effective name metadata in skill health.
- Add isolated installation and upstream regression coverage, using local Git fixtures without network access.

- Reconcile mattpocock/skills v1.3: import `pr` with a thin authority overlay, remove `resolving-merge-conflicts`, and pin upstream provenance to `d81f3a1`.
- Rename domain glossary files from CONTEXT to GLOSSARY across imported skills, durable overlays, and supporting references.
- Selectively absorb `implement-spec` integration-branch orchestration and `ask-matt` routing for `implement-spec`, `pr`, and `retro` while retaining Draft, verification, local-skill, and human gates.
- Preserve intentional Ed differences: `ce-commit` wording, overlay-preview noise, local-only skills, and the deletion of `ed-workflow`.

## [0.6.0] - 2026-09-24

- Align skill guidance with authority boundaries, including Use when / Not for, verification, and human gates
- Remove ed-workflow; reduce the skill count from 43 to 42
- Add progressive disclosure with thin SKILL.md routers and sibling reference files for larger skills
- Add local overlays with frontmatter merging, file replacement, and disable-model-invocation pass-through
- Promote durable edits to upstream-synced skills into overlays
- Add a quiet skill-health gate, prune criteria, and maintainer event checklists for npm and documentation
- README documents 42 skills; pin example points at v0.6.0

## [0.5.0] - 2026-09-18

- New skills: verification-before-completion, security-review
- Harden implement-spec (retry, per-ticket test gate, merger conflict handling)
- TDD/implement: prefer targeted tests
- Tighten code-review / diagnosing-bugs / to-spec / to-tickets guidance
- Improve grill-me / grilling from Matt Pocock feedback
- README documents 43 skills

## [0.4.0] - 2026-09-03

- Add a cross-platform interactive installer that runs directly from the public GitHub repository.
- Let users choose user-level or project-level Skills and MCP configuration.
- Require an explicit scope for non-interactive installation.
- Stop automatically modifying user configuration when Unity imports the OpenUPM package.
- Keep OpenUPM as an optional Unity-specific installation entry point.

## [0.3.0] - 2026-09-03

- Automatically synchronize Skills and MCP configuration when Unity loads a newly installed or upgraded OpenUPM package version.
- Keep manual Unity menu commands only as validation and repair actions.
- Verify the automatic-install entry point in integration tests.

## [0.2.0] - 2026-09-03

- Import 40 engineering workflow skills from the former `ed-engineering` plugin.
- Preserve pinned upstream source commits and third-party license notices.
- Add a cross-platform updater that previews or applies current upstream Skills.
- Keep the OpenUPM package as the sole distribution and synchronization format.

## [0.1.0] - 2026-09-03

- Add shared Agent Skills installation for Claude Code and Codex.
- Add vendor-neutral MCP manifest generation and safe user-config merging.
- Add Unity Editor commands for validation and installation.
- Add cross-platform validation and integration tests.
