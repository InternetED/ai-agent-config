# Skill Audit — 2026-12-28 — agent-sprite-forge

- **Scope:** whether to add [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) v1.1.2 (`6b4e565`, MIT) to this pack.
- **Decision:** do not import it. Document it as an optional plugin and add the missing Unity step to `unity-dev`.

## Why not import

- Five Skills that call each other's scripts, so they cannot be picked one by one. A trial import grew the package from 328 kB to 2.8 MB, and from 242 to 481 files.
- Six releases between 2026-12-24 and 2026-12-28; a manual pin would be stale at once, and the plugin has its own update path.
- Every consumer of this pack would carry five more Skill descriptions, game project or not.

## What was tried

- **Its tests:** the sprite, clip, and export groups on Windows 11 with Python 3.12: 324 passed, 29 skipped, none failed. Video steps need ffmpeg and were not tried.
- **One character** through Codex CLI, four images: design, 80-row pixel sprite, six key poses, clean sheet. Result: an 8-frame attack and a 2-frame idle that a tool made without an image. Hands, legs, and weapon held together. Flaws: a few stray orange pixels on the head outline, and the last recovery frame is 5 px shorter than the standing one.
- **Unity:** it writes no Unity importer. The script in `flipbook-import.md` was run in a throwaway 6000.3.30f1 project: 9 of 9 checks passed, covering slices, pivot, pixels against the source frames, start and end of every attack frame, looping, the `hit` event, reimport identity, and refusal of unsupported sheets.

## Not proven

One character and one move, one run. HD art, walk and run loops, maps, other Unity versions, and a player build were not tried.
