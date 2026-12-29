---
name: unity-dev
description: Unity game work from new project to shipped player — C# scripts, scenes, prefabs, 2D sprites/tilemaps/physics, UI, assets, profiling, game feel, level and core-loop playtests, on-device QA, release candidates. Use when a repo has Assets/ and ProjectSettings/, or when starting a Unity game; Not for Unity CLI or MCP command syntax (use --help or the official unity-pipeline skill).
---

# Unity Dev

The C# is rarely the hard part. The Editor sits between a file and its effect: serialized data keyed by GUIDs and field names, a compile step, and behavior that only exists in Play mode. A change is done when it **lands**: it compiles, every reference survives, and it was observed running.

## Use when / Not for

- **Use when:** starting a Unity project, writing or fixing gameplay scripts, moving or renaming assets, editing scenes and prefabs, proving a Unity change works, chasing frame-time or "only in the build" problems, tuning how an action feels, prototyping a mechanic, playtesting a level or core loop, or qualifying a player build on target hardware.
- **Not for:** command flags of the `unity` CLI or the Unity pipeline MCP (`unity command --query <word>`, `<command> --help`, or the official `unity-pipeline` skill own those); generic C# design (`architect`); bug hunts with no known cause (the Bug fix playbook in `poteto-mode`, then come back here for the Unity loop).

## Before editing

1. Read `ProjectSettings/ProjectVersion.txt`, `Packages/manifest.json`, and the `*.asmdef` that will own a new script. Stay on that Editor version: opening the project in a newer one upgrades it. Check any API you are unsure of in that version's docs — Unity 6 renamed and obsoleted many (`linearVelocity`, `FindAnyObjectByType`, `PhysicsMaterial`).
2. Find the driver: a connected Editor (`unity status`, or the pipeline MCP's editor status) gives the live loop below; without one, use batch mode. The Editor's project path must be the checkout you are editing: from a git worktree, an Editor open on the main copy compiles and tests the wrong files. A new worktree has no `Library/`, so its first run imports everything. Installing the CLI or the `com.unity.pipeline` package changes the user's machine or project — ask first.

## Serialized data

These fail silently, so treat them as invariants:

- An asset moves **with its `.meta`** (or through the Editor / an asset-move command). A regenerated `.meta` is a new GUID, and every reference to the old one becomes "Missing script". Brand-new files need no `.meta`; Unity writes one on import.
- A `MonoBehaviour` or `ScriptableObject` class lives in a file of the same name.
- Renaming a serialized field takes `[FormerlySerializedAs("old")]`, or every scene, prefab, and asset loses the value. On an auto-property the attribute is `[field: SerializeField]` (plain `[SerializeField]` stops 6.3 compiling), and renaming it takes `[field: FormerlySerializedAs("<Old>k__BackingField")]`.
- Structural scene and prefab edits go through Editor operations so fileIDs and prefab overrides stay consistent; hand-edit the YAML only for a plain value, and only while no Editor has that file open: the Editor keeps its own copy and its next save overwrites yours.
- Edits made from an Editor script must be saved explicitly: `EditorUtility.SetDirty(asset)` then `AssetDatabase.SaveAssets()` (without `SetDirty`, a changed ScriptableObject field never reaches the file), and `EditorSceneManager.SaveScene` for a scene. Confirm with `git diff`.
- After a merge or rebase touches Unity YAML, reimport and read the Console before trusting it. UnityYAMLMerge covers only `.unity`, `.prefab`, and `.meta` by default; `.asset`, `.controller`, and `.mat` fall through to a text merge that can leave duplicate or broken entries.
- `UnityEngine.Object` has a fake null: `?.`, `??`, and `is null` see a destroyed object as alive. Test with `if (obj)` or `obj == null`.

## Close the loop

Climb only as far as the claim needs, and report which rungs ran and which could not. For a release claim, continue past the Editor with the [release candidate checks](references/release-and-device-qa.md):

1. **Compile** — `unity recompile` (add `--strict` to fail on warnings), or in batch mode grep the log for `error CS\d{4}`. An Editor that started with compile errors boots into Safe Mode and takes no commands: fix the files first.
2. **Console** — read errors and exceptions after compiling and again after Play. A clean compile over a red Console is not done.
3. **Tests** — EditMode for logic and data, PlayMode for anything that needs frames. With the project closed: `unity test <path> --mode EditMode` (or `PlayMode`); with an Editor open, run them through it. Setup traps are under [Writing tests](references/subsystem-gotchas.md#writing-tests). Report the NUnit counts (`total`, `passed`, `failed`) and failure messages; tell "tests failed" apart from "the run never finished" (compile error, licence, crash, timeout) and fix the latter before reading results.
4. **Observe** — enter Play mode, drive input with simulated keys or pointer, capture the Game view, and read state back with a script eval. If time stands still, the Editor has lost focus: turn on Run In Background. Use eval to *read*; keep project edits in files so they show in version control.
5. **Ask a human** for feel, timing, and visuals — with something countable: "jump five times; how many landing animations played?" beats "does it look right?".

Batch mode cannot open a project that an Editor already has open. `-runTests` exits by itself; do not pair it with `-quit`. In batch mode `WaitForEndOfFrame` never resumes, so a test that yields it hangs; captures also need a graphics device, so leave out `-nographics`.

Before finishing, remove debug probes, throwaway scenes, and captures written into `Assets/`.

## References

- [`references/subsystem-gotchas.md`](references/subsystem-gotchas.md) — lifecycle and async, 3D physics, Input System, writing tests, Animator, audio, ScriptableObjects, Addressables and builds, save data. Read when touching one of these, or when something "never fires" or breaks "only in the build".
- [`references/2d-world.md`](references/2d-world.md) — starting a 2D project, sprite import and atlases, sorting and Y-sort, tilemaps, 2D physics and character movement, camera and pixel art, sprite shaders and effects, 2D lights, sprite animation. Read before building any of these in a 2D game, or when sprites are blurry, black, magenta, split, mis-ordered, or a body sticks, falls, or passes through.
- [`references/flipbook-import.md`](references/flipbook-import.md) — a tested Editor script that turns a sprite sheet PNG plus Aseprite-style JSON into sliced sprites and animation clips, and how to bring in generated character art. Read when frame-by-frame animation arrives as a sheet, or when the user wants new 2D character animation made.
- [`references/platformer-controller.md`](references/platformer-controller.md) — a tested side-view character script with its ground, slope, one-way, and moving-platform setup. Read before writing or fixing a 2D platformer character.
- [`references/ui.md`](references/ui.md) — mixing uGUI and UI Toolkit, taps going to the wrong layer, fonts and locales, phone layout and safe area, hiding screens. Read when building or changing a screen or HUD, or when UI is mis-sized, mis-layered, missing glyphs, or costly while idle.
- [`references/performance.md`](references/performance.md) — the measure-first frame-time loop and the Unity profiler path. Read for low FPS, stutter, GC spikes, hitches, memory growth, or any request to optimize.
- [`references/feel-and-playtest.md`](references/feel-and-playtest.md) — game feel, mechanic prototypes, greybox level and core-loop validation, and playtest triage. Read when an action feels flat, a mechanic needs proving, players lose their way or stop before the next cycle, or play observations arrive.
- [`references/release-and-device-qa.md`](references/release-and-device-qa.md) — candidate identity, real-device install and upgrade, interruption recovery, and release gates. Read for device QA, release candidates, and shipping updates.
