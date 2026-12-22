# UI gotchas

Symptom → cause → fix, one topic per heading. Read only the heading the change touches. Checked against Unity 6.3 (URP 17.3, uGUI 2.0); verify API names in the project's own version first. Figures marked † come from a third party's Editor runs: use them to choose what to measure, and quote only numbers from this project.

## Choosing or mixing uGUI and UI Toolkit

- **Which system for a new screen?** Follow the neighbouring screens. Switch only for a hard need: uGUI for Animation Clips, Timeline, or Scene-view authoring; UI Toolkit for data binding, USS transitions, or right-to-left text. Split by screen rather than inside one.
- **A popup draws under the HUD, or taps reach the wrong layer.** `Canvas.sortingOrder` and `PanelSettings.sortingOrder` rank against each other, and a tie falls to hierarchy or load order. Give every layer of both systems a distinct value from one table. Several `UIDocument`s sharing a `PanelSettings` are one panel, ordered among themselves by `UIDocument.sortingOrder`.
- **UI ignores input once both systems are present.** The scene needs exactly one `EventSystem`, with the module that matches Active Input Handling (`InputSystemUIInputModule` for the Input System). Additively loaded UI scenes often bring a second one. (UI Toolkit alone needs none.)
- **The HUD swallows taps meant for the world.** Every full-screen or layout container catches the pointer, even when invisible. UI Toolkit: `picking-mode="Ignore"` on each such element, including the template *instance* that wraps it. uGUI: Raycast Target off on everything but controls.
- **A tap on a button also acts in the world.** Poll the action in `Update` and skip it when `EventSystem.current.IsPointerOverGameObject()`; with an EventSystem in the scene this covers both UI systems. If the camera has a `Physics2DRaycaster`, it is also true over every collider in that raycaster's Event Mask, walls included; limit the mask to [tappable sprites](2d-world.md#2d-physics-and-movement) ✔. Inside an input callback it reports last frame's state.
- **A UI Toolkit label stays empty although the data is set.** Public and `[SerializeField]` fields bind as they are, but a C# property needs `[CreateProperty]`.
- **Keyboard or gamepad focus is stuck after a popup.** Focus crosses through the EventSystem: `SetSelectedGameObject` into uGUI, `element.Focus()` back into UI Toolkit.
- **The two systems differ in size with identical settings.** `Match` blends logarithmically in `CanvasScaler` and linearly in `PanelSettings`. At a fractional Match they diverge whenever the screen's aspect ratio differs from the reference; compare captures at each target aspect, then tune each system separately.
- **UI is tiny in portrait.** A landscape reference with Match 0 scales a 1080 × 1920 phone to 0.56. Use a reference in the game's main orientation; a single layout serving both orientations starts from Match 0.5.

## Fonts and localization

- **TextMeshPro text created by a script is invisible in a new project.** Its font is null until TMP Essential Resources are imported ✔ (6000.3.30f1). Call `TMP_PackageResourceImporter.ImportResources(true, false, false)`, wait for `AssetDatabase.importPackageCompleted`, and create the text after that. In batch mode leave out `-quit` and exit from that callback; with `-quit` the Editor closes with code 0 and imports nothing ✔.
- **Boxes or missing CJK glyphs in one system only.** TextMeshPro fallbacks do not reach UI Toolkit. Set TMP's in the font asset or TMP Settings, and UI Toolkit's in its own font asset or the Text Settings asset assigned on `PanelSettings`. Check every locale's strings in both systems.
- **A glyph check reports false misses.** Dynamic font assets add characters on demand: call `TMP_FontAsset.HasCharacters` with `searchFallbacks` and `tryAddCharacter` true. That call can write to the font asset; keep the change out of the commit.
- **Text filled from code keeps the old language.** Drop-downs, formatted strings, and cached labels must refill on the locale-changed event; subscribe and unsubscribe symmetrically.
- **Translated text clips.** Let containers size to content, and test the longest locale.

## Phone screens

- **Controls sit under the notch or home bar.** Keep backgrounds full-bleed and put controls in a safe-area container; reapply when the safe area, resolution, or orientation changes. Reuse the project's existing safe-area helper.
- **Safe area is upside down in UI Toolkit.** `Screen.safeArea` is in pixels from the bottom-left; panels start at the top-left. The top inset is `Screen.height - safeArea.yMax`, the bottom inset is `safeArea.yMin`; convert pixels to panel units before applying them.
- **Buttons are hard to hit.** Size touch targets physically: about 7 mm or more, `mm / 25.4 * Screen.dpi` pixels. `Screen.dpi` can be 0 or wrong, so confirm on a device.
- **An element drifts on tall or wide screens.** Anchor it to its own edge or corner, not the centre.
- **Proof.** Capture the Game view at a tall phone, a short phone, and a tablet, in every orientation Player Settings allows. A camera rendered to a texture misses Overlay canvases. Notch and touch behaviour still need a device.

## Hiding screens and idle cost

- **Opening a uGUI screen hitches.** `SetActive` rebuilds its meshes. Toggle `Canvas.enabled` for screens that open often, and set `CanvasGroup.interactable` with it so hidden buttons leave navigation. Scripts on the screen keep running; pause them yourself.
- **A hidden UI Toolkit screen still costs time.** Choose by how long it stays hidden:

| Method | While hidden | Use for |
|---|---|---|
| `opacity: 0`, off-screen | full render cost; `opacity: 0` still takes taps ✔ | blinking, short fades |
| `display: none` | no rendering; bindings still update | tabs, short absences |
| `RemoveFromHierarchy()` | nothing; costliest to show again, and bindings catch up on re-insert | screens closed for minutes |

- **One changing label rebuilds the whole uGUI Canvas.** Move per-frame content to a sub-canvas. Remove `GraphicRaycaster` from display-only canvases and Raycast Target from labels.
- **UI Toolkit batches climb.** A batch holds up to 8 textures†; small images share the dynamic atlas, large ones do not. Rounded `overflow: hidden` masks break batches, so pre-cut static frames.
- **UI Toolkit animation stutters.** Animate `translate`, `scale`, and `rotate` instead of size or position, and avoid toggling a class on a large container every frame.
- **Memory stays high for closed screens.** A USS holds hard references to every texture and font it names; split sheets by screen.
- **Proof.** An idle screen allocates 0 B per frame and does not rebuild. Measure through [`performance.md`](performance.md).
