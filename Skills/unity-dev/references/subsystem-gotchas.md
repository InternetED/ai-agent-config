# Unity subsystem gotchas

> Adapted from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache-2.0). Changed by AI Agent Config: condensed, rewritten, and extended for Unity.

Symptom → cause → fix, one subsystem per heading. Read only the heading the change touches. Version-specific lines name their version; check the project's Editor version before applying them.

## Lifecycle, coroutines, async

- **Cross-object wiring is flaky.** All `Awake` calls finish before any `Start`, but order among `Awake`s (or among `Start`s) is undefined. Cache own components in `Awake`, wire to other objects in `Start`.
- **Handlers run twice / leak.** Subscribe in `OnEnable`, unsubscribe in `OnDisable` — symmetric, every time. Static events and `ScriptableObject` channels outlive scenes and hold dead listeners.
- **A component added at runtime does nothing.** `Reset()` runs only when a component is added in Edit mode, so package components that set their defaults there start zeroed: a `CinemachineImpulseListener` added in Play mode has Gain and Channel Mask 0 (3.1.8). Put such components in a prefab or scene, or set every field.
- **Coroutine stopped unexpectedly.** `SetActive(false)` kills a GameObject's coroutines; `enabled = false` on the component does not. Keep the `Coroutine` handle and stop it in `OnDisable`; restart in `OnEnable`.
- **`async` keeps running after the object is destroyed.** Pass `destroyCancellationToken`; await each `Awaitable` only once (they are pooled).
- **Physics jitters.** Read input in `Update`, apply forces and `MovePosition` in `FixedUpdate`; cameras follow in `LateUpdate`.

## Physics (3D)

For `Rigidbody2D` and 2D colliders read [2D physics and movement](2d-world.md#2d-physics-and-movement); the rules differ.

- **No `OnCollisionEnter` on a `CharacterController`.** `Move` reports through `OnControllerColliderHit`; adding a Rigidbody does not change that.
- **Triggers never fire.** One of the two colliders needs a Rigidbody; a kinematic one is enough. *Collision* messages are stricter: kinematic against kinematic or static reports none under the default Contact Pairs Mode.
- **Ground or line-of-sight ray stops early.** Queries hit triggers by default; pass `QueryTriggerInteraction.Ignore`.
- **Teleport skips collision.** Writing `transform.position` on a dynamic body bypasses the solver; same-frame queries see the old pose until `Physics.SyncTransforms()`.
- **Fast objects tunnel.** Raise Collision Detection from `Discrete` (`Continuous Speculative` is cheapest broad cover), or cast along the path for bullets.
- **Concave `MeshCollider` on a moving body** is not allowed; use Convex or compound primitives with one rigidbody on the root.
- **Unity 6 renames (3D and 2D bodies):** `velocity` → `linearVelocity`, `drag` → `linearDamping`, `angularDrag` → `angularDamping` (warnings); 3D `PhysicMaterial` → `PhysicsMaterial` (error).

## Input System

- **No input at all.** Active Input Handling excludes the new system, or the action map was never enabled — only project-wide actions and `PlayerInput`'s default map start enabled.
- **Gameplay fires under a menu.** Project-wide actions enable every map at startup; disable the ones the current state does not own.
- **Presses missed or doubled.** Buttons are edges: use `performed` or `WasPressedThisFrame()`, read in `Update` and stored for `FixedUpdate`; reading them there loses most presses at high frame rates. (Reverse this only if Update Mode is *Process Events in Fixed Update*.)
- **`InvalidOperationException` about `UnityEngine.Input`.** Legacy `Input.Get*` code under new-only handling; port it, or set handling to Both while migrating.

## Writing tests

- **The test assembly cannot see game code.** An asmdef cannot reference the predefined `Assembly-CSharp`. Put the code under test in its own `.asmdef` first; in an existing project that is a structural change, so agree on it.
- **Simulated input is not seen.** Derive from `InputTestFixture` (reference `Unity.InputSystem.TestFramework`, list `com.unity.inputsystem` under `testables` in the manifest), add a device, `Press(...)`, then `yield return null` before asserting. Override `Setup`/`TearDown` instead of adding `[SetUp]`, and do not name a test `Press`, `Click`, or another fixture method. On 1.20.1 `InputSystem.actions` can be null in a test that runs after a fixture test, so hand actions to the code under test. `testables` also adds the package's own tests to the counts.
- **2D physics tests are slow or flaky.** Set `Physics2D.simulationMode` to `Script` and step `Physics2D.Simulate(0.02f)`, restoring the mode afterwards. It works in EditMode too, but calls neither `FixedUpdate` nor collision callbacks there.

## Animator

- **Trigger fires late or sticks.** A trigger stays set until a transition consumes it; `ResetTrigger` when the moment passes, or use a `Bool` for sustained states.
- **Misspelled parameter does nothing**, silently. Cache `Animator.StringToHash` ids and check them against the controller.
- **Transition lags.** `Has Exit Time` waits for the clip; turn it off for condition-driven transitions.
- **Character slides or will not move.** Root motion and scripted movement are both driving it; pick one.
- **`CrossFade` too slow.** Its duration is normalized; `CrossFadeInFixedTime` takes seconds.
- **Pooled character restarts its animation.** Deactivation resets the Animator; set `keepAnimatorStateOnDisable` or reset parameters on reuse.

## Audio

- **The volume slider does nothing until the very end.** Mixer volume is in decibels: `Mathf.Log10(Mathf.Max(v, 0.0001f)) * 20`.
- **Saved volume is ignored at startup.** Call `AudioMixer.SetFloat` from `Start` or later; `Awake` and `OnEnable` are too early. It returns false when the parameter is not exposed.
- **Music costs tens of MB.** Decompress On Load expands Vorbis about tenfold. Use Streaming for music, and Decompress On Load with ADPCM or PCM for short, frequent effects.
- **Silent on the web until the first click.** Browsers block autoplay; start music from the first input.

## ScriptableObjects

- **Values changed after leaving Play mode.** Edits to an SO asset in Play mode persist in the Editor. Keep runtime state in `[NonSerialized]` fields and reset it.
- **The `OnEnable` reset stopped working.** With domain reload disabled (Enter Play Mode Options), loaded SOs are not recreated; reset from `[RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]` too. The same applies to every `static` field.
- **Shared state surprise.** Two enemies referencing one SO share its values; per-instance state belongs on the MonoBehaviour.
- **Missing in the build, fine in the Editor.** Nothing in the build references the asset, so it was stripped; reference it, or load it through Addressables.
- **`CreateInstance` leaks** until `Destroy`ed.

## Addressables and builds

- **Memory climbs across scene loads.** Every `LoadAssetAsync` needs a matching `Release`, every `InstantiateAsync` a `ReleaseInstance`; a memory snapshot shows the leaked bundles.
- **Stale or missing Addressables content.** Build content explicitly in CI; "Build Addressables on Player Build" left on global settings depends on each machine's Preferences. A leftover `Assets/StreamingAssets/aa` is stale and still ships.
- **Scene loads in the Editor, missing in the build.** It is not in the Build Profile's own Scene List (a profile with a list ignores the global one).
- **`MissingMethodException` / `TypeLoadException` only in IL2CPP builds.** Managed stripping removed reflection-only code; add a `link.xml` preserve or lower stripping.
- **Platform code did not compile in.** A scripted build for a non-active target keeps the active platform's defines; switch platform first or launch batch mode with `-buildTarget`.
- **An Android release build fails at signing.** Unity never stores keystore passwords, so each Editor or batch run needs them again. Have the build script read them from environment variables into `PlayerSettings.Android.keystorePass` and `keyaliasPass`. Do not switch the custom keystore off to get past it: a debug-signed build cannot be published.
- **An Android build succeeds but Google Play rejects it.** New apps must be uploaded as an Android App Bundle, and Unity builds an APK until `EditorUserBuildSettings.buildAppBundle` is true (off in a new 6000.3 project); give the output an `.aab` name. 64-bit code is also required: read the project's scripting backend and target architectures, since an older or copied project can still hold Mono and ARMv7, and set IL2CPP with ARM64 if so. Confirm that the bundle contains `base/lib/arm64-v8a`.
- **Web build stalls while loading, or logs "Incorrect header check".** The host sends compressed files without the matching `Content-Encoding`. Configure the host, or enable Decompression Fallback. Chrome and Firefox accept Brotli, the format a new 6000.3 2D project uses, only over HTTPS; choose gzip for a plain HTTP host. Development builds are never compressed, so test a release build on the real host.
- **Build "succeeded" with errors.** Check `BuildReport.summary.result`, not the return of `BuildPlayer`.

## Save data

- **Version every save from day one** and migrate step by step; the first patch otherwise turns old saves into guesswork.
- **Persist plain data**, not engine objects, instance IDs, or hierarchy paths — a rename breaks every old save.
- **Write atomically**: temp file, then replace, keeping a `.bak`; an in-place write corrupts on crash.
- **Use `Application.persistentDataPath`**; the install folder can be read-only and is replaced by updates. On desktop the path contains Company and Product Name, so renaming either orphans every save.
- **Play Mode damaged a real save.** The Windows Editor and the Windows player share that path. Point tests and automated Play runs at a separate file, and never clear the folder.
- **Phone players lose progress.** The OS can end a suspended app without calling `OnApplicationQuit`, and the Web never calls it. Save at checkpoints and in `OnApplicationPause(true)` / `OnApplicationFocus(false)`.
- **Web saves vanish on reload.** Files reach IndexedDB only after a sync: set `autoSyncPersistentDataPath: true` in the web template's config, or call `JS_FileSystem_Sync()` after writing.
- **Serialize locale-invariant** (JSON or `CultureInfo.InvariantCulture`); hand-built text writes comma decimals in some locales.
- **A client save is player-controlled**; it is never the authority for online or economy state.
