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
| Portrait puzzle (touch tap and drag on sprites, atlas, particles, additive scene, Android build) | Played correctly first time. The APK built without errors but held only 32-bit code, which Google Play does not accept. Now covered. |
| Arena shooter (pooled bullets with trails, hit-stop, shake, white flash) | Bullets, pooling and flash worked. Camera shake was silent: components added at runtime skip `Reset`, and hit-stop slowed the impulse. Both are now covered. |
| Farm grid (dig and restore tiles, tile save, day and night light) | Worked first time; no change. |
| Platformer in a built Windows player (moving and one-way platforms, knockback, additive room) | Worked first time; no change. |
| Inventory and dialogue (drag and drop while paused, CJK fallback font, typewriter text, item IDs in the save, EditMode test) | Worked first time; no change. |

The last two rows are the two consecutive clean rounds. They exercised the 2D, UI, input, save, and test guidance. The profiling, playtest, and device-QA references were read, not exercised.

## Decisions

- 2D world topics live in one reference, `2d-world.md`, read by heading. UI stays in `ui.md`; the 3D-only physics section points across instead of repeating.
- `✔` marks a line reproduced in the test project. Keep it honest: remove the mark when a line changes meaning, and re-run after an Editor upgrade.
- `ask-matt` gained one pointer to `unity-dev`, because it otherwise sends a game idea to web-style prototypes.

## Revisit when

- The projects move past Unity 6.3: re-check the ✔ lines and the version-specific renames first.
- An iOS build, a Web build on a real host, or a physical phone run is available. None was tested here; those lines rest on the manual.
