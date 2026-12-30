# Third-party notices

This package bundles selected work from the following open-source projects.
`upstreams.lock.json` is the authoritative per-Skill source/path/revision registry;
this file records attribution, licensing, and local adaptation rather than duplicate pins.

## cursor/plugins — pstack

- Source: https://github.com/cursor/plugins/tree/main/pstack
- Pinned commit: `upstreams.lock.json` → `sources.pstack.commit`
- Included: the generated `harness/pstack/claude-code` tree, except names in `excludedSkills`, the guide images, and the `statechart` test fixtures
- Local adaptation: shared docs and agents relocated into `Skills/poteto-mode`, links rewritten, Codex invocation policies added by `Scripts/pstack.mjs`; client and package rules in `overlays/poteto-mode/HARNESS.md`
- License: MIT; see `Licenses/pstack-LICENSE`

## mattpocock/skills

- Source: https://github.com/mattpocock/skills
- Pinned commit: `upstreams.lock.json` → `sources.mattpocock-skills.commit`
- Included: `code-review`, `grilling`, `writing-for-agents`
- License: MIT; see `Licenses/mattpocock-skills-LICENSE`

## everyinc/compound-engineering-plugin

- Source: https://github.com/everyinc/compound-engineering-plugin
- Derivation commit: `upstreams.lock.json` → `localSkills.ce-commit.derivedFrom.commit`
- Adapted: `ce-commit`, retired upstream on 2026-12-29 and now maintained in this package
- Derived work: `ed-brainstorm` was inspired by `ce-brainstorm`, then rewritten for this package's Matt Pocock handoff and scope.
- License: MIT; see `Licenses/compound-engineering-LICENSE`

## vercel-labs/skills

- Source: https://github.com/vercel-labs/skills
- Pinned commit: `upstreams.lock.json` → `sources.vercel-skills.commit`
- Included: `skills/find-skills/SKILL.md`
- Local adaptation: routing description via `overlays/find-skills/frontmatter.yaml`; example install counts, the category table, search tips, and the needs-gathering step removed from the body
- License: MIT; see `Licenses/vercel-skills-LICENSE`

## vercel-labs/agent-browser

- Source: https://github.com/vercel-labs/agent-browser
- Pinned commit: `upstreams.lock.json` → `sources.agent-browser.commit`
- Included: `skills/agent-browser/SKILL.md`
- Local adaptation: routing description via `overlays/agent-browser/frontmatter.yaml`; the "Why agent-browser" section removed from the body
- License: Apache-2.0; see `Licenses/agent-browser-LICENSE`

## anthropics/skills

- Source: https://github.com/anthropics/skills
- Pinned commit: `upstreams.lock.json` → `sources.anthropic-skills.commit`
- Included: complete `skills/frontend-design` directory
- Local adaptation: frontend routing via `overlays/frontend-design/SKILL.md`; the modified Skill carries a local-change notice.
- License: Apache-2.0; retain the original `LICENSE.txt` in each included Skill directory
- Excluded: proprietary document-format Skills; no document-format code/assets or upstream bundled media/font dependencies are redistributed

## Ideas adapted into `unity-dev`

`Skills/unity-dev` is locally written. It synthesizes guidance from the projects
below; no upstream files, code samples, or scripts are redistributed. Reference
revisions live in `upstreams.lock.json` → `localSkills.unity-dev.references`.

- gamedev-skills/awesome-gamedev-agent-skills — Unity, game-feel, performance,
  save-system, and prototype Skills; Apache-2.0
  (https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/LICENSE).
  Changes: condensed into gotcha lists and a verification ladder, re-targeted to
  the Unity CLI and pipeline MCP, non-Unity engines removed.
- CoplayDev/unity-mcp — `unity-mcp-skill` compile-then-console and screenshot
  verification practice; MIT.
- Donchitos/Claude-Code-Game-Studios — `playtest-report` structure; MIT.
- scenario-labs/skills — `scenario-unity-2d`, `scenario-unity-ui`, and `scenario-unity-mobile`
  findings on UI scaling, layering, fonts, atlases, and safe areas; MIT. Changes: condensed
  into symptom-to-fix gotchas; its toolkit, platformer, and pixel-art guidance are not used.

## Optional external plugin: 0x0funky/agent-sprite-forge

- Source: https://github.com/0x0funky/agent-sprite-forge
- License: MIT; upstream https://github.com/0x0funky/agent-sprite-forge/blob/main/LICENSE
- Installed separately by the user. No upstream files are bundled; the importer in `Skills/unity-dev/references/flipbook-import.md` is locally written and was checked against output of v1.1.2.

## Optional external tool: NVIDIA/skillspector

- Source: https://github.com/NVIDIA/skillspector
- Dependency pin: `requirements-skillspector.txt` (separate from the per-Skill registry)
- License: Apache-2.0; upstream https://github.com/NVIDIA/skillspector/blob/main/LICENSE
- Installed only by the opt-in `npm run skillspector:install` command into the ignored project-local `.venv-skillspector/`; upstream code and its dependencies are not bundled in this package.

Local workflow instructions and OpenUPM packaging are maintained separately in this repository.
