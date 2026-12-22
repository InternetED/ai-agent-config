# Skill Audit — 2026-12-22 — Unity 2D

- **Scope:** `unity-dev` seen from an agent doing real Unity 2D tasks, plus the neighbouring Skills it meets (`prototype`, `ask-matt`).
- **Method:** repeated rounds. Walk concrete scenarios through the Skill text, reproduce doubtful claims in a throwaway project (Unity 6000.3.30f1, URP 17.3, Input System 1.20.1, Cinemachine 3.1.8), check the rest against the 6000.3 manual, fix, validate, start again from scratch.
- **Stop rule:** two consecutive audits that change nothing an agent would do.

## What building small games showed

Reading the text found fewer problems than following it. Later rounds built a game from scripts and played it with simulated input.

| Build | Result |
| --- | --- |
| Side-view platformer (tilemap, jump, coin, damage zone, HUD, save) | The player fell through the floor twice, with no error: a composite collider saved empty, then a zero-size box collider. Both are now covered. |
| Top-down scene (flipbook Animator, Y-sort, Cinemachine confiner, UI Toolkit HUD, uGUI pause button, global light) | Worked first time; no change. |
| Portrait puzzle (touch tap and drag on sprites, atlas, particles, additive scene, Android build) | Played correctly first time. The APK held only 32-bit code, but that came from how the test project was made; see Correction. |
| Arena shooter (pooled bullets with trails, hit-stop, shake, white flash) | Bullets, pooling and flash worked. Camera shake was silent: components added at runtime skip `Reset`, and hit-stop slowed the impulse. Both are now covered. |
| Farm grid (dig and restore tiles, tile save, day and night light) | Worked first time; no change. |
| Platformer in a built Windows player (moving and one-way platforms, knockback, additive room) | Worked first time; no change. |
| Inventory and dialogue (drag and drop while paused, CJK fallback font, typewriter text, item IDs in the save, EditMode test) | Worked first time; no change. |

The last two rows were the two consecutive clean rounds before the review below. They exercised the 2D, UI, input, save, and test guidance. The profiling, playtest, and device-QA references were read, not exercised.

## Correction after independent review

- **Wrong claim:** "a 6000.3 project defaults to Mono and ARMv7". The first test project was made by unpacking the 2D template archive by hand. That archive still stores Mono and ARMv7; creating a project through Unity rewrites them to IL2CPP and ARM64. `unity projects create` on 6000.3.30f1 confirmed it.
- **Missed requirement:** Google Play takes new apps only as an App Bundle, and `buildAppBundle` starts off.
- **Recheck:** the probe tests were run again in a project made with `unity projects create`. The 2D, rendering, input, and serialization claims held. Four lines changed: importing the TextMeshPro resources in batch mode with `-quit` silently does nothing; `InputSystem.actions` only *can* be null after a fixture test; tile seams catch a box mainly when it lands while moving; and serialized fields do bind in UI Toolkit without `[CreateProperty]`.
- **Also fixed:** the pooling line had lost its velocity reset, which 3D bodies need, the tilemap line read as advice against *Chunk*, and the release reference did not point to the store and signing traps.
- **Rule for next time:** test defaults only in a project created by the Hub or `unity projects create`, and run a probe alone before believing a negative result; scenes left by earlier tests changed three outcomes here.

## Decisions

- 2D world topics live in one reference, `2d-world.md`, read by heading. UI stays in `ui.md`; the 3D-only physics section points across instead of repeating.
- `✔` marks a line reproduced in the test project. Keep it honest: remove the mark when a line changes meaning, and re-run after an Editor upgrade.
- `ask-matt` gained one pointer to `unity-dev`, because it otherwise sends a game idea to web-style prototypes.

## Revisit when

- The projects move past Unity 6.3: re-check the ✔ lines and the version-specific renames first.
- An iOS build, a Web build on a real host, or a physical phone run is available. None was tested here; those lines rest on the manual.
