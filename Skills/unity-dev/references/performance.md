# Performance: measure, then fix one thing

> Adapted from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache-2.0). Changed by AI Agent Config: condensed, rewritten, and extended for Unity.

The loop is **budget → measure → find the one bottleneck → fix it → re-measure → report numbers.** Nothing changes until a capture says where the frame goes.

## Loop

1. **Turn the complaint into a number.** 60 FPS = 16.67 ms, 30 = 33.3 ms, 120 = 8.33 ms. Pick a repeatable worst case: a saved scene, a fixed seed, recorded input.
2. **Uncap before measuring.** VSync and frame caps hide headroom. Desktop: `QualitySettings.vSyncCount = 0`, `Application.targetFrameRate = -1`. Read milliseconds, not FPS. Android and iOS run at 30 FPS when `targetFrameRate` is `-1`; set it deliberately before calling 30 a problem.
3. **Profile a release-like target.** A Development build with the Profiler attached, on the target device. Editor timings and Deep Profile distort results; quote neither as a result.
4. **Split CPU from GPU.** Main thread, render thread, GPU: the one nearest the frame time is the bottleneck, and fixing the other changes nothing.
5. **Fix the single biggest cost**, preferring doing less work (cache, cull, LOD, time-slice, run less often) over polishing a hot line.
6. **Re-measure the same scene on the same machine**, three runs; keep or revert on the numbers.
7. **Hold the line** with per-subsystem ms budgets and asset budgets, and a frame-time check in CI where possible.

## Capturing through the Editor

With a connected Editor, the pipeline's diagnostics commands cover the Profiler without the window: list targets → connect to the Development Player → record (poll status until completed) → open a session on the capture → summary (frames over budget, hiccups, GC) → break a frame or marker down. Memory growth: take a memory snapshot at two points and compare. Opening a capture session replaces what the Profiler window holds; confirm with the user if they have an unsaved recording. Exact names and flags: `unity command --query profiler`.

## Recurring Unity fixes

- **GC spikes (periodic hitches).** Steady-state target is 0 B GC allocated per frame: physics queries that fill a preallocated buffer (3D: the `NonAlloc` methods; 2D: the overloads taking a `ContactFilter2D` and an array or list, because `Physics2D.*NonAlloc` is obsolete), cached `WaitForSeconds`, cached component and `Find*` results, no LINQ or string building in `Update`.
- **Instantiate/Destroy churn.** Pool and prewarm at load; reset velocity, timers, Animator parameters, tweens, and event subscriptions on release (deactivating clears a `Rigidbody2D`'s velocity, but a 3D `Rigidbody` keeps `linearVelocity` and `angularVelocity`), and call `TrailRenderer.Clear()` after repositioning or the trail streaks across the screen (set the Transform too: `Rigidbody2D.position` alone moves it only at the next physics step, after the clear).
- **Draw calls.** Atlas and share materials. Under URP/HDRP the SRP Batcher takes precedence over GPU instancing for compatible shaders — confirm in the Frame Debugger; for many identical meshes consider the GPU Resident Drawer. Bake static lighting; cut overlapping transparent layers (overdraw).
- **2D scene is GPU-bound on phones.** Usually overdraw: sprites are transparent, so every stacked layer is shaded. Use Tight sprite meshes rather than Full Rect for large art with empty margins, merge static background layers, disable full-screen fades and overlays once they are invisible, and shrink additive particles. Then check [2D lights](2d-world.md#2d-lights). Keep large ground tilemaps on *Chunk*, and use *Individual* only where tiles must [sort against characters](2d-world.md#sorting); measure on the device before and after changing a mode.
- **First-use hitch** when an effect or enemy first appears: shader/PSO compilation. Warm variants at load (shader variant collections; on Unity 6, PSO tracing and warming).
- **Mobile thermal throttling.** Fine for two minutes, then drops: compare frame time at the start and end of a 15-minute device session; cap the frame rate and keep 20–30 % headroom.
- **Optimize what survived.** Profile a mechanic after it is kept, not while it is still a prototype.

## Report

Scene, device, build type; average and p95/p99 frame time before and after; the bottleneck and the fix; and what was measured only in the Editor or still needs the user's device.
