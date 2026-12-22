# 2D platformer controller

A Dynamic `Rigidbody2D` character for side-view games. Ground check, slopes, one-way platforms, moving platforms, and wall friction are one problem: fixing one alone has repeatedly broken another. Start from this script, or compare an existing controller with it as a whole. The script and setup were run together, exactly as printed, in a 6000.3.30f1 test project.

## Setup

- **Player:** `CapsuleCollider2D`, Freeze Rotation Z, Continuous collision, Interpolate, and a `PhysicsMaterial2D` with friction 0 (default friction hangs it on walls). A box also works on flat tiles, but now and then stops dead at the foot of a slope or hops off a steep crest.
- **Ground:** the `ground` mask holds every layer to stand on and not the player's own. Merge tilemaps in a composite ([Tilemaps](2d-world.md#tilemaps)).
- **One-way platform:** `PlatformEffector2D` plus Used By Effector on the collider; it is off by default. Set Surface Arc to 170: at 180 the sides can block like a wall. On a merged tilemap, turn Used By Effector on for the `CompositeCollider2D` (on the `TilemapCollider2D` alone it does nothing) and set Geometry Type to Polygons. With the default Outlines, a jump that falls just short lands *inside* the platform, on its bottom edge.
- **Moving platform:** Kinematic, driven by `linearVelocity` in a `FixedUpdate` that runs before the player's (`[DefaultExecutionOrder(-10)]`). Under `MovePosition` it reports velocity 0 and slides away beneath the player.

## Script

```csharp
using System.Collections.Generic;
using UnityEngine;

public class PlatformerBody : MonoBehaviour
{
    public LayerMask ground;
    public float speed = 5, jumpSpeed = 11, gravity = 3;
    public float coyote = 0.1f, buffer = 0.1f; // seconds a jump may come late or early
    [HideInInspector] public float move; // -1..1, set from Update
    public bool Grounded { get; private set; }

    const float Lift = 0.05f;
    readonly ContactPoint2D[] contacts = new ContactPoint2D[8];
    readonly List<RaycastHit2D> hits = new();
    Rigidbody2D rb;
    ContactFilter2D filter;
    Vector2 surface; // velocity of the ground last stood on
    float pressed = -1, grace, stun;
    bool launched;

    void Awake() { rb = GetComponent<Rigidbody2D>(); }

    void OnDisable()
    {
        if (Grounded) rb.linearVelocity = Vector2.zero;
        rb.gravityScale = gravity;
        Grounded = false; pressed = -1; grace = stun = 0;
    }

    public void Jump() => pressed = buffer; // call on every press, grounded or not

    // The only way off the ground: jump, bounce pad, knockback, drop-through.
    // noControl: seconds the velocity is left alone, for knockback.
    public void Launch(Vector2 velocity, float noControl = 0)
    {
        launched = true; Grounded = false; stun = noControl;
        rb.gravityScale = gravity; rb.linearVelocity = velocity;
    }

    void FixedUpdate()
    {
        filter.SetLayerMask(ground);
        float dt = Time.fixedDeltaTime, gap = 0;
        bool was = Grounded, wantsJump = pressed > -dt / 2;
        bool late = grace > dt / 2 && !launched; // launched: no second jump in the air
        Vector2 v = rb.linearVelocity, normal = Vector2.up;
        Grounded = false;
        pressed -= dt;
        if (stun > dt / 2) { stun -= dt; return; }

        for (int i = rb.GetContacts(filter, contacts) - 1; i >= 0; i--)
        {
            var c = contacts[i];
            if (!c.enabled || c.normal.y <= 0.5f) continue; // one-way pass-through, walls
            if (Physics2D.GetIgnoreCollision(c.collider, c.otherCollider)) continue; // dropping through
            var at = VelocityAt(c.rigidbody == rb ? c.otherRigidbody : c.rigidbody, c.point);
            if (launched && Vector2.Dot(v - at, c.normal) > 0.5f) continue; // still leaving
            if (Grounded && c.normal.x * move >= normal.x * move) continue; // keep the uphill one
            Grounded = true; normal = c.normal; surface = at;
        }
        if (was && !Grounded && !launched) // walked over a crest: stay on the ground just below
        {
            float reach = 3 * speed * dt + Lift;
            int n = rb.Cast(rb.position + Vector2.up * Lift, rb.rotation, Vector2.down, filter, hits, reach);
            for (int i = 0; i < n && !Grounded; i++)
            {
                if (hits[i].distance <= 0 || hits[i].normal.y <= 0.5f) continue;
                Grounded = true; normal = hits[i].normal; gap = hits[i].distance - Lift;
                surface = VelocityAt(hits[i].rigidbody, hits[i].point);
            }
        }

        grace = Grounded ? coyote : grace - dt;
        if (wantsJump && (Grounded || late))
        {
            pressed = -1;
            Launch(surface + new Vector2(move * speed, jumpSpeed));
            return;
        }
        if (Grounded)
        {
            launched = false;
            v = surface + new Vector2(normal.y, -normal.x) * (move * speed) + Vector2.down * (gap / dt);
        }
        else
        {
            v.x = move * speed;
            if (was && !launched) v.y = 0; // walked off an edge
        }
        rb.gravityScale = Grounded ? 0 : gravity;
        rb.linearVelocity = v;
    }

    static Vector2 VelocityAt(Rigidbody2D body, Vector2 point) => body ? body.GetPointVelocity(point) : Vector2.zero;
}
```

## What must stay together

- **Grounded comes from contacts, not a cast.** A cast still reports a one-way platform the player is passing through; a contact there has `enabled` false. The one cast in the script only follows ground the player has just walked off.
- **Do not reject ground because the player moves up.** Walking uphill does that on every step. Speed *along the contact normal* matters, and only after a launch.
- **Gravity is 0 whenever grounded**, so slopes do not creep. The script must then supply all motion: along the slope, plus the platform's full velocity, vertical part included. A wrong Grounded therefore hangs the player in mid-air for good.
- **Every way off the ground goes through `Launch`.** Velocity set directly on a grounded player is overwritten on the next step. For knockback, pass its duration: `Launch(velocity, 0.3f)`. Do not skip or disable the script instead, or an early jump press waits and fires when control returns.
- **Drop through a one-way platform:** `Physics2D.IgnoreCollision(player, platform)`, then `Launch(Vector2.down)`. On a merged tilemap `platform` is the `CompositeCollider2D`; `GetComponent<Collider2D>()` can return the `TilemapCollider2D`, which does nothing. Restore the pair once 0.1 s has passed **and** `player.Distance(platform).isOverlapped` is false; sooner, the player pops back on top.
- **Coyote time and jump buffering are built in.** Call `Jump()` on each press and add no timers or `Grounded` check around it. A late jump gets the same lift from a rising platform as one made on it. A press during a pause fires on resume, so disable the gameplay action map while paused.
- **To hold the player still** (dialogue, cutscene), set `move` to 0 and leave the script on. Disabling it stops the body and gives gravity back, so on a slope it then slides down.

## Limits

- Ground steeper than 60° (`normal.y` 0.5) does not count: no jump there, yet holding toward it still climbs. Block it with level design or an extra check.
- Running uphill eats jump height: what counts is `jumpSpeed - speed * tan(slope)`. At speed 10 and jump 11 on 45° nothing visible is left. Raise the jump or lower the slope along with the speed.
- Stepping off a drop lower than about three steps of walking distance (0.3 units at the defaults) snaps down instead of falling.
- A tilting platform carries the player with a small drift at up to 30°/s; faster spin was not tested. In the air, a sideways platform's speed is dropped.
- Not covered: Kinematic or `Slide` controllers, wall jumps, ladders, crushing between a platform and a wall, `SurfaceEffector2D`, and gravity that is not straight down.
