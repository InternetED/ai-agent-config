# 2D world gotchas

Symptom → cause → fix, one topic per heading. Read only the headings the change touches. Checked on Unity 6.3 with URP 17.3 and its 2D Renderer; lines marked ✔ were reproduced in a 6000.3.30f1 test project. On another version or on the Built-in pipeline, verify before relying on them.

## Starting a 2D project

- **Create it as 2D.** `unity projects create <name> --template 2d --no-cloud`: the CLI default is the 3D template, and a signed-in run otherwise links a new Unity Cloud project. Settle orientation, target platforms, and art style (pixel art or smooth) with the user first, because PPU, camera size, and UI reference resolution follow from them.
- **The first commit is gigabytes.** The template writes no `.gitignore` ✔. Before committing, ignore `Library/`, `Temp/`, `Logs/`, `UserSettings/`, `obj/`, build output, `*.csproj`, and `*.sln`; keep every `.meta`.
- **State survives between Play sessions.** The 6.3 2D template ships with domain reload off ✔; write resets for statics from the first script ([subsystem gotchas](subsystem-gotchas.md#scriptableobjects)).
- **No art yet.** Greybox with the 2D Sprite package's placeholders, 1 unit wide, e.g. `Packages/com.unity.2d.sprite/Editor/ObjectMenuCreation/DefaultAssets/Textures/v2/Square.png` ✔.

## Sprite import

- **One picture became several sprites, or lost its margins.** In a 2D project a new PNG imports as Sprite Mode *Multiple*, auto-sliced and trimmed around each opaque island; `LoadAssetAtPath<Sprite>` returns just one of them ✔. Set *Single* for a standalone image, or slice explicitly. In 3D mode it does not import as a sprite at all.
- **Art is the wrong size next to other art.** Pick one Pixels Per Unit for the project; fix size there, not with Transform scale, which also scales children and colliders.
- **Feet float, or the character misses the wall.** The pivot sits on transparent padding. Put it at the contact point (usually the feet), identically in every frame, and check opaque pixels in a capture rather than the sprite's rect.
- **A `.psd` arrives as one flat image.** PSD Importer takes `.psb` by default; for layers and rigs from a `.psd`, switch that file's Importer to PSDImporter.
- **Slicing from a script does nothing.** `TextureImporter.spritesheet` no longer works. Use `SpriteDataProviderFactories` → `ISpriteEditorDataProvider.SetSpriteRects`, register each name and ID through `ISpriteNameFileIdDataProvider`, `Apply()`, then reimport. When re-slicing, load the existing rects and keep each slice's name and `spriteID`: changing both breaks every animation, tile, and prefab that uses the slice ✔.

## Sprite atlases

- **"The atlas did nothing."** Under URP the SRP Batcher already keeps sprite SetPass calls low, so batch counts may not move. Judge an atlas by textures in use and texture memory. uGUI, and sprites on shaders the SRP Batcher cannot handle, do gain batches.
- **Memory went up.** Referencing one sprite loads its whole page. Group by what is on screen or loaded together (per screen, per mini-game), not by art folder. With Addressables, check that an atlas and its source sprites do not land in several bundles.
- **Rotated or bleeding UI icons.** Turn off Allow Rotation and Tight Packing on UI atlases.
- **Blurry or oversized pages.** Leave sources uncompressed and compress once, on the atlas, per platform. The atlas has its own Filter Mode: set Point there too for pixel art. Turn Read/Write off on packed sources.
- **Finding problems (6.3).** Window > Analysis > Sprite Atlas Analyzer (2D Tooling package) lists extra pages, wasted space, and compressed sources. It cannot judge grouping.

## Sorting

Order is decided by Sorting Layer, then Order in Layer, then render queue, then distance along the sort axis. If all of these tie, the order is not guaranteed.

- **Y-sort setting is ignored.** Under the 2D Renderer only the **Renderer 2D asset** counts: Transparency Sort Mode = Custom Axis, Axis (0, 1, 0). The same settings in Project Settings > Graphics or on `Camera` have no effect ✔ (Built-in pipeline: the Graphics settings do apply).
- **Characters swap depth at the waist.** Sprites sort by their centre; set Sprite Sort Point to Pivot, with the pivot at the feet. Things that must interleave share one Sorting Layer and Order.
- **Two multi-part characters interleave limbs.** Put a `SortingGroup` on each root; the group then sorts by the root's position.
- **An object jumps to the back at one end of the map.** `sortingOrder` is 16-bit: 40000 becomes −25536 ✔. Keep `y * scale` formulas inside ±32767, or use the custom axis instead of code.
- **Player cannot walk behind a tile.** Tilemap Renderer *Chunk* (default) and *SRP Batch* both draw as a block; only *Individual* sorts tile by tile against sprites ✔. Use Individual on the tall-props map and leave the ground on Chunk.
- **Particles or a mesh ignore sprite order.** Set the Sorting Layer and Order on that renderer too.

## Tilemaps

- **The level falls when Play starts.** Adding a `CompositeCollider2D` adds a **Dynamic** `Rigidbody2D` ✔. Set it to Static.
- **The composite merged nothing.** Set the `TilemapCollider2D`'s Composite Operation to Merge; the default is None ✔. (Before 2023.1: *Used By Composite*.)
- **Everything falls through a level a script built.** A composite saves its merged paths and does not rebuild them on load, so painting and saving in one Editor call stores an empty floor ✔. Call `ProcessTilemapChanges()` on the `TilemapCollider2D` before `SaveScene`, and check that the composite's `pathCount` is above 0.
- **A box-shaped character sticks on flat ground.** It catches on the seams between separate tile colliders, walking or landing, depending on its size, speed, and friction; one clean run does not rule it out ✔. Merging the tiles in a composite removed every snag in a test; a capsule alone only reduced them ✔.
- **`OverlapPoint` inside solid ground returns nothing.** Composite geometry defaults to Outlines, which is hollow; choose Polygons when "inside" matters ✔.
- **Thin lines flicker between tiles.** Texture sampling picks up neighbouring pixels or the background. Pack the tiles in a sprite atlas with padding, use Point filtering for pixel art, and keep the camera on whole pixels (below).
- **A tile set from code does not collide yet.** Shapes update in `LateUpdate`. Call `ProcessTilemapChanges()` on the `TilemapCollider2D` before querying in the same frame ✔.
- **Painting from code.** Load Tile or Rule Tile *assets* and call `SetTile`/`SetTiles`; a `Tile` made with `CreateInstance` and not saved as an asset gets embedded in that one scene ✔, so later edits to the real tile never reach it.
- **Solid tiles where decoration should be.** Set the tile asset's Collider Type to None, or keep decoration on its own map without a collider.

## 2D physics and movement

- **Choose the body by who decides the motion.** Dynamic: set `linearVelocity`, and the solver stops it at walls. Kinematic: `MovePosition` passes straight through static walls ✔, so use `Rigidbody2D.Slide` or cast first. Never move either through `Transform`.
- **`Slide` eats the jump.** Its default `surfaceAnchor` (0, −1) pulls the body back to ground: a jump reached 1.01 units instead of 2.24 ✔. Set it to zero while rising. `Slide` also applies its own `gravity`, so do not add gravity twice.
- **An object built from code collides with nothing.** `BoxCollider2D` sizes itself from the `SpriteRenderer` when added; with no sprite assigned yet it is 0.0001 wide, in the Editor and at runtime ✔. Assign the sprite first, or set `size` yourself.
- **Knockback does nothing.** The controller overwrites the horizontal velocity on its next step, so the impulse is lost ✔. Suspend its horizontal control for the knockback time.
- **The player slides off a moving platform.** A controller that sets its own horizontal velocity cancels the platform's carry, and parenting the player does not help ✔. Drive the kinematic platform with `linearVelocity` and add that to the player's velocity while grounded on it, vertical part included if the player's gravity is off (next line) ✔. Under `MovePosition` the platform reports velocity 0 ✔.
- **The character hangs on walls while moving into them.** That is default friction holding it up; a `PhysicsMaterial2D` with friction 0 on its collider lets it fall ✔. It then also creeps down slopes while idle; set `gravityScale` to 0 while it stands grounded without input ✔.
- **`isGrounded` is true in mid-air, or always true.** A ray that starts inside the player's own collider hits it at distance 0 ✔. Use a ground layer mask, or `Rigidbody2D.Cast` / `Collider2D.Cast`, which skip the caller. Both still report a one-way platform while the player rises through it: also require that the player is not moving up relative to the surface's body ✔. A `ContactFilter2D` ignores triggers unless `useTriggers` is set, whereas layer-mask overloads follow *Queries Hit Triggers* (on by default).
- **`OnCollisionEnter2D` never fires.** Kinematic against kinematic or static reports no collision until `useFullKinematicContacts` is on. Triggers do fire for those pairs ✔; they only need a `Rigidbody2D` on one side.
- **A damage or heal zone stops working on someone who stands still.** `OnTriggerStay2D` ends when the body falls asleep, after about half a second ✔. Track who is inside with Enter and Exit and tick on your own timer, or set that body's Sleeping Mode to Never Sleep. Exit also arrives when the other object is disabled or destroyed ✔, and, for a zone painted as a composite tilemap with Outlines geometry, while the player is still inside; use Polygons there ✔.
- **Fast shots miss.** Set Collision Detection to Continuous for solid targets. It does nothing for **trigger** hitboxes ✔: cast from the previous to the current position each step.
- **A one-way platform blocks from below.** `PlatformEffector2D` works only when the collider's Used By Effector is on; it is off by default ✔. On tiles merged in a composite, turn it on for the `CompositeCollider2D`; on the `TilemapCollider2D` alone it does not work ✔.
- **Motion stutters though the frame rate is fine.** Interpolate is off by default. Turn it on for the player and whatever the camera follows; writing `transform.position` breaks it.
- **A query right after a teleport sees the old place.** Set `Rigidbody2D.position` (queries see it at once ✔), or call `Physics2D.SyncTransforms()` after a Transform write.
- **Tapping a sprite does nothing.** `OnMouseDown` never runs under Input System-only handling. Implement `IPointerClickHandler` on an object with a 2D collider, and add a `Physics2DRaycaster` to the camera plus an `EventSystem` ✔; UI on top then blocks the tap by itself. Put tappable sprites on their own layer and set the raycaster's Event Mask to it. With the default mask, every 2D collider counts as "pointer over UI" for `IsPointerOverGameObject()`, so world taps on walls are skipped, and a large trigger such as the camera bounds can swallow the sprite's own taps ✔.
- **NavMesh bakes nothing.** It collects 3D colliders and meshes, not `Collider2D` or sprites ✔. Use the project's 2D navigation package if it has one, otherwise A* over the tilemap grid.
- **The hitbox does not follow the animation.** A `PolygonCollider2D` keeps its shape when the sprite changes ✔, and `flipX` mirrors only the picture. Keep simple body colliders, and switch dedicated hitbox objects from animation events or code.

## Camera and pixel art

- **Pixel art is blurry or shimmers.** All together: one PPU, Filter Mode Point, Compression None, pivots on whole pixels, and URP's own **Pixel Perfect Camera** with the same Assets PPU. Do not install `com.unity.2d.pixel-perfect` in a URP project; that package is for the Built-in pipeline.
- **Camera size fights itself.** Pixel Perfect Camera and Cinemachine both set the orthographic size: add the Cinemachine Pixel Perfect extension to every `CinemachineCamera`. Blends are not pixel-perfect while they run.
- **A parallax layer or camera-following object trails by a frame.** `CinemachineBrain` moves the camera in `LateUpdate` at execution order 100, after ordinary scripts. Give the follower `[DefaultExecutionOrder(200)]` ✔.
- **A wide or tall screen shows past the level edge, or crops play.** Orthographic size fixes the *height*. Decide which width must stay visible, derive size from the aspect ratio (with Cinemachine, set `Lens.OrthographicSize` on the `CinemachineCamera`; the Brain overwrites the `Camera` ✔), and capture each target aspect.
- **Confiner 2D ignores a change.** It caches: call `InvalidateLensCache()` after a zoom and `InvalidateBoundingShapeCache()` after editing the shape. For a composite bounding shape use Is Trigger, a Static body, and Polygons geometry.
- **Example code does not compile.** Cinemachine 3 renamed the namespace to `Unity.Cinemachine` and `CinemachineVirtualCamera` to `CinemachineCamera`; check the installed major version.

## Materials, shaders, and effects

- **A particle, line, or trail built from code is magenta.** `AddComponent` leaves its material empty ✔ (a `SpriteRenderer` gets Sprite-Lit-Default). Assign one that uses `Universal Render Pipeline/2D/Sprite-Unlit-Default` or a URP particle shader.
- **A custom sprite shader ignores `flipX` and `SpriteRenderer.color`.** Once its properties sit in the `UnityPerMaterial` CBUFFER, Unity stops baking both into the vertices ✔. Start from a Sprite Unlit or Sprite Lit Shader Graph, or copy the vertex function of URP's `Shaders/2D/Sprite-Unlit-Default.shader` (`UnityFlipSprite`, `unity_SpriteColor`). A pass tagged only `UniversalForwardOnly` does not show under the 2D Renderer ✔; tag it `Universal2D`.
- **Bloom, vignette, or colour grading does nothing.** The 2D template's camera has Post Processing off ✔. Turn it on in the camera as well as adding a Volume.

## 2D lights

- **Everything went black after adding a light.** With no 2D light at all, lit sprites draw at full brightness; once one exists, anything it does not reach is black ✔. Add a Global Light 2D for ambient.
- **One layer is black, perhaps only in some scenes.** Lights store a list of target Sorting Layers. A layer added later joins only the lights loaded in the Editor at that moment; lights in closed scenes keep the old list ✔. After adding a Sorting Layer, open each lit scene and light prefab and add it.
- **"More than one global light on layer …".** Only one Global Light 2D counts per Sorting Layer and blend style, and extra ones add nothing ✔. With additively loaded scenes, keep it in one scene that stays loaded.
- **A sprite ignores lights.** Its material is not Sprite-Lit; Built-in sprite materials do not react.
- **Lighting is slow.** Every distinct set of lights per Sorting Layer, and every blend style, costs another light texture. Align Target Sorting Layers (Window > 2D > Light Batching Debugger), keep to one or two blend styles, and lower Render Scale on the Renderer 2D asset.

## Sprite animation

- **Building a flipbook clip from a script.** `AnimationUtility.SetObjectReferenceCurve` with `EditorCurveBinding.PPtrCurve(path, typeof(SpriteRenderer), "m_Sprite")`, where `path` is relative to the Animator. The clip does not loop until `SetAnimationClipSettings` sets `loopTime` ✔.
- **A colour, sprite, or position set from code is overwritten.** The Animator writes every property that any clip in the controller animates, even while that clip is not playing and with Write Defaults off ✔. Change it in `LateUpdate`, or animate a child and move the root.
- **A skinned sprite collapses after a swap (2D Animation).** Auto Rebind matches bones by name and hierarchy, so keep both identical across skins.
