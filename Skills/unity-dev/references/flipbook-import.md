# Flipbook sheet import

Turns an Aseprite-style sheet (one PNG plus one JSON) into sliced sprites and `AnimationClip`s. Run as printed on Unity 6000.3.30f1 with the 2D template: slices, pivot, pixels, frame times, looping, events, and a second import were checked, with playback through an Animator in Play mode.

A `.aseprite` file needs none of this: the 2D template's Aseprite Importer package reads it directly. Use this for tools that write only PNG and JSON.

## Making the art

This Skill does not draw. If the user has the optional [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) plugin, its `generate2dsprite` Skill makes sprites and moves; do not install it unasked. It spends the user's image quota, or money when a provider API key is configured, so agree on a number of images first.

- **Export:** `export_engine.py --target aseprite-json`. Its `engine-export.json` is not the file to import; take the pair in `aseprite/`.
- **One export per character.** Put idle, attack, and the rest on one canvas with one anchor, or the character jumps when the state changes. Compare the standing frame of each clip pixel by pixel.
- **Look at every frame enlarged:** count hands and legs, compare the weapon's length, watch the planted foot. The tools' checks do not judge these.

## Import

1. Save the script as `FlipbookSheetImporter.cs` in an `Editor/` folder. An `.asmdef` that owns the folder must reference `Unity.2D.Sprite.Editor`.
2. Put the PNG and JSON side by side under `Assets/`. The PNG keeps the file name in the JSON's `meta.image`.
3. Select the JSON and run **Assets > Import Flipbook Sheet**, or call `FlipbookSheetImporter.Import(path, pixelsPerUnit, pixelArt)`. The menu uses 32 PPU and pixel-art settings; pass the project's own PPU.
4. Add the clips to an Animator Controller. The `SpriteRenderer` sits on the same object as the `Animator`.
5. Tag events call `OnFlipbookEvent(string name)` on a component beside the `Animator`; without a receiver they are dropped silently. Use them for hit timing.

Importing again after the art changes updates the same sprites and clips, so references survive while tag names and frame positions stay. Edits made by hand to a generated clip are overwritten.

The script refuses hash-style JSON, trimmed or rotated frames, and reverse or ping-pong tags.

## Script

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.U2D.Sprites;
using UnityEngine;

// Aseprite-style JSON (array of frames, frameTags, optional "anchor" slice) + PNG -> sliced sprites and AnimationClips.
// Select the .json in the Project window. Running it again updates the same sprites and clips in place.
public static class FlipbookSheetImporter
{
    const string Menu = "Assets/Import Flipbook Sheet";

    [MenuItem(Menu, true)]
    static bool CanImport() => AssetDatabase.GetAssetPath(Selection.activeObject).EndsWith(".json");

    [MenuItem(Menu)]
    static void ImportSelected() => Import(AssetDatabase.GetAssetPath(Selection.activeObject), 32, true);

    public static List<AnimationClip> Import(string jsonPath, float pixelsPerUnit, bool pixelArt)
    {
        var sheet = JsonUtility.FromJson<Sheet>(File.ReadAllText(jsonPath));
        if (sheet.frames == null || sheet.frames.Length == 0) throw new Exception("Export the JSON as Array, not Hash.");
        if (sheet.meta.frameTags == null || sheet.meta.frameTags.Length == 0) throw new Exception("The sheet has no tags.");
        if (sheet.frames.Any(f => f.trimmed || f.rotated)) throw new Exception("Export without trimming or rotation.");
        if (sheet.meta.frameTags.Any(t => t.direction != "forward")) throw new Exception("Only forward tags are supported.");
        var folder = Path.GetDirectoryName(jsonPath).Replace('\\', '/');
        var pngPath = folder + "/" + sheet.meta.image;
        var baseName = Path.GetFileNameWithoutExtension(jsonPath);

        var importer = (TextureImporter)AssetImporter.GetAtPath(pngPath);
        importer.textureType = TextureImporterType.Sprite;
        importer.spriteImportMode = SpriteImportMode.Multiple;
        importer.spritePixelsPerUnit = pixelsPerUnit;
        importer.mipmapEnabled = false;
        importer.maxTextureSize = 8192; // a smaller limit silently shrinks the sheet
        importer.filterMode = pixelArt ? FilterMode.Point : FilterMode.Bilinear;
        if (pixelArt) importer.textureCompression = TextureImporterCompression.Uncompressed;

        var factory = new SpriteDataProviderFactories();
        factory.Init();
        var data = factory.GetSpriteEditorDataProviderFromObject(importer);
        data.InitSpriteEditorDataProvider();
        var oldIds = new Dictionary<string, GUID>();
        foreach (var old in data.GetSpriteRects()) oldIds[old.name] = old.spriteID;

        var pivot = Pivot(sheet);
        var names = new string[sheet.frames.Length];
        var rects = new List<SpriteRect>();
        foreach (var tag in sheet.meta.frameTags)
            for (var i = tag.from; i <= tag.to; i++)
            {
                names[i] = $"{baseName}_{tag.name}_{i - tag.from:00}";
                var f = sheet.frames[i].frame;
                rects.Add(new SpriteRect
                {
                    name = names[i],
                    spriteID = oldIds.TryGetValue(names[i], out var id) ? id : GUID.Generate(),
                    rect = new Rect(f.x, sheet.meta.size.h - f.y - f.h, f.w, f.h), // JSON counts from the top
                    alignment = SpriteAlignment.Custom,
                    pivot = pivot
                });
            }
        data.SetSpriteRects(rects.ToArray());
        data.GetDataProvider<ISpriteNameFileIdDataProvider>()
            .SetNameFileIdPairs(rects.Select(r => new SpriteNameFileIdPair(r.name, r.spriteID)));
        data.Apply();
        importer.SaveAndReimport();

        var sprites = AssetDatabase.LoadAllAssetsAtPath(pngPath).OfType<Sprite>().ToDictionary(s => s.name);
        var clips = new List<AnimationClip>();
        foreach (var tag in sheet.meta.frameTags)
            clips.Add(WriteClip($"{folder}/{baseName}_{tag.name}.anim", sheet, tag, names, sprites));
        AssetDatabase.SaveAssets();
        return clips;
    }

    static AnimationClip WriteClip(string path, Sheet sheet, Tag tag, string[] names, Dictionary<string, Sprite> sprites)
    {
        var clip = AssetDatabase.LoadAssetAtPath<AnimationClip>(path);
        if (!clip) AssetDatabase.CreateAsset(clip = new AnimationClip(), path);
        clip.frameRate = 60;

        var keys = new List<ObjectReferenceKeyframe>();
        var starts = new Dictionary<int, float>();
        var ms = 0;
        for (var i = tag.from; i <= tag.to; i++)
        {
            starts[i] = ms / 1000f;
            keys.Add(new ObjectReferenceKeyframe { time = ms / 1000f, value = sprites[names[i]] });
            ms += sheet.frames[i].duration;
        }
        // A sprite key lasts one sample (1 / frameRate), so repeat the last sprite one sample before the end.
        var tail = ms / 1000f - 1 / clip.frameRate;
        if (tail > keys[^1].time + 0.0005f) keys.Add(new ObjectReferenceKeyframe { time = tail, value = keys[^1].value });
        AnimationUtility.SetObjectReferenceCurve(clip,
            EditorCurveBinding.PPtrCurve("", typeof(SpriteRenderer), "m_Sprite"), keys.ToArray());

        var settings = AnimationUtility.GetAnimationClipSettings(clip);
        settings.loopTime = tag.repeat != "1";
        AnimationUtility.SetAnimationClipSettings(clip, settings);

        // Events arrive as OnFlipbookEvent(string) on a component beside the Animator.
        var events = string.IsNullOrEmpty(tag.data) ? null : JsonUtility.FromJson<TagData>(tag.data).events;
        AnimationUtility.SetAnimationEvents(clip, (events ?? Array.Empty<Event>()).Select(e => new AnimationEvent
        {
            time = starts[e.frame], functionName = "OnFlipbookEvent", stringParameter = e.name,
            messageOptions = SendMessageOptions.DontRequireReceiver
        }).ToArray());
        EditorUtility.SetDirty(clip);
        return clip;
    }

    static Vector2 Pivot(Sheet sheet)
    {
        var anchor = sheet.meta.slices?.FirstOrDefault(s => s.name == "anchor");
        if (anchor == null || anchor.keys.Length == 0) return new Vector2(0.5f, 0);
        var size = sheet.frames[0].frame;
        var key = anchor.keys[0];
        // Aseprite stores the pivot relative to the slice, not the frame.
        return new Vector2((float)(key.bounds.x + key.pivot.x) / size.w, 1 - (float)(key.bounds.y + key.pivot.y) / size.h);
    }

    [Serializable] class Sheet { public Frame[] frames; public Meta meta; }
    [Serializable] class Frame { public Box frame; public int duration; public bool trimmed, rotated; }
    [Serializable] class Box { public int x, y, w, h; }
    [Serializable] class Meta { public string image; public Box size; public Tag[] frameTags; public Slice[] slices; }
    [Serializable] class Tag { public string name, direction, repeat, data; public int from, to; }
    [Serializable] class TagData { public Event[] events; }
    [Serializable] class Event { public string name; public int frame; }
    [Serializable] class Slice { public string name; public Key[] keys; }
    [Serializable] class Key { public Box bounds, pivot; }
}
```
