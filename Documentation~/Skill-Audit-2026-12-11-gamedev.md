# Skill Audit — 2026-12-11 — game-development list

- **Input:** a list of 338 game-development Skills from 15 source projects (snapshot 2026-12-05), removed from this repository in 0.17.0.
- **Outcome:** one new local Skill, `unity-dev` (51 Skills total). Nothing imported as an upstream source.
- **Rule applied:** a Skill earns its always-loaded description only by carrying what a capable general agent gets wrong by default (`writing-for-agents`: hunt no-ops; `Maintaining.md`: prefer improve over invent, no mega-router).

## What was taken, and where it went

| Source | Ideas kept | Landed in |
| --- | --- | --- |
| awesome-gamedev-agent-skills `unity-csharp-scripting` + `agent-checks` | Version-first reading, `.meta`/GUID and `FormerlySerializedAs` invariants, fake null, compile → tests → live state → countable human check | `unity-dev/SKILL.md` |
| awesome-gamedev-agent-skills `unity-physics`, `unity-input-system`, `unity-animation`, `unity-scriptableobjects`, `unity-build-pipeline`, `unity-build-size`, `save-systems` | Silent-failure gotchas only (symptom → cause → fix) | `references/subsystem-gotchas.md` |
| awesome-gamedev-agent-skills `performance-optimization` | Budget → uncap → release-like capture → CPU/GPU split → one fix → re-measure → report | `references/performance.md`, mapped to the pipeline diagnostics commands |
| awesome-gamedev-agent-skills `game-feel`, `prototype-fast` | Real-time hit-stop, camera-only shake, return-to-rest, accessibility; brief + keep/kill/retune by an uncoached player | `references/feel-and-playtest.md` (complements `prototype`) |
| CoplayDev/unity-mcp `unity-mcp-skill` | Wait for compile, then read the Console; verify visually with captures | Ladder rungs 1, 2 and 4 |
| Claude-Code-Game-Studios `playtest-report` | Session header, observation vs interpretation, one issue per friction point | `references/feel-and-playtest.md` |

## What was left out, and why

| Group | Count | Reason |
| --- | ---: | --- |
| Claude-Code-Game-Studios studio workflow | 78 | Depends on that project's hooks, director-gate files and doc tree; the portable parts (review, ADRs, tickets, retro, tech debt) already exist here as `code-review`, `domain-modeling`, `to-tickets`, `retro`, `engineering:tech-debt`. |
| Other engines (Godot, Unreal, Roblox, Bevy, Defold, LÖVE, Pygame, Phaser, Three.js, PixiJS, Ebitengine) | ~80 | Not the user's engine. Install individually with `find-skills` if a project needs one. |
| Genre and discipline playbooks (RPG, roguelike, card, dialogue, level design, procedural gen…) | ~25 | General design knowledge the model already has; no silent-failure content. |
| Blender style/modeling | 94 | Art direction prompts; outside a Unity code workflow. |
| Asset/music generation, modding, Playwright maintenance | ~35 | Need external services or maintain other tools; `agent-browser` covers browser QA. |
| Unity MCP operation guides (CoplayDev, `mcp-source`) | 2 | Written for a different MCP server; the Unity CLI ships its own `unity-pipeline` Skill for command syntax. |

## Revisit when

- A real Unity failure recurs that `unity-dev` did not prevent: add the rule to the matching reference (correction-driven growth), not a new Skill.
- A project moves to another engine: pull that engine's Skill with `find-skills` rather than adding it here by default.
