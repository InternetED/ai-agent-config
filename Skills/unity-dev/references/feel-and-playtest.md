# Feel, prototypes, playtests

Three branches; read the one in play. All three end the same way: a person plays, and you turn what they *did* into a decision or an issue.

## Game feel (juice)

Feedback sells an action through several small, brief, exaggerated responses fired together on one event. It sits on top of a working mechanic and never changes the simulation.

- **Hook discrete events** (`Hit`, `Landed`, `PickedUp`, `Died`) — add a C# event if the mechanic has none — and route them through one `Feedback(tier, position)` entry so the whole game stays proportional.
- **Tiers.** Small (footstep, coin): a sound, maybe a tiny shake, no hit-stop. Medium (hit, landing): shake, ~0.05 s hit-stop, a few particles, a flash. Large (crit, death, boss hit): strong shake, 0.10–0.15 s hit-stop, a burst, zoom or number pop. Hit-stop and shake are the strongest and most abused; keep them for impacts.
- **Shake the camera**, never the body: drive Cinemachine noise amplitude from `trauma²` decaying over time, or an impulse source/listener for one-off hits. Moving the body desyncs collision and aim.
- **Hit-stop in real time.** Scale `Time.timeScale` and restore after `WaitForSecondsRealtime` — `WaitForSeconds` never finishes near 0. When hits overlap, only the newest stop restores time (keep an id). Shake decay and UI tweens use `Time.unscaledDeltaTime`. `timeScale` does not slow audio, so keep freezes short; buffer input through them.
- **Return to rest exactly.** Every effect ends at its rest value; kill the previous tween on a property before retriggering.
- **Ease what moves.** Overshoot for pops, ease-out for settling, ease-in only for anticipation.
- **Accessibility settings:** shake strength 0–100 %, reduce flashing (bright flashes at most three per second), reduce camera motion.
- **Verify:** fire the event twice 30 ms apart in a PlayMode test and assert `timeScale` returns to 1 and trauma reaches 0; then ask the player whether the hit reads and whether anything feels nauseating.

## Mechanic prototype

Use with `prototype` when the design question is "is this verb fun?". The output is a **verdict** — keep, kill, or retune — not code.

- **Brief first**, confirmed with the user: one question, the core verb, a keep-if signal, a kill-if signal, a timebox. Two questions means two prototypes.
- **Contain it** in `Assets/_Prototypes/<idea>/` with its own `.asmdef` that the game assemblies do not reference, or on a throwaway branch.
- **Greybox everything but the verb**; expose tunables as named constants at the top and draw a debug HUD of the values being judged.
- **An uncoached player decides.** Keep when they perform the verb on purpose within about 30 s and replay unprompted. Kill when it only feels good after explanation, or art is being added to hide a flat verb. Retune when one value is clearly off.
- **Keep means rewrite** in the real project; prototype code and its assumptions do not get promoted.

## Playtest notes → issues

- **Session header:** build or commit, platform, input device, first-time or returning player, what the session targeted.
- **Separate observation from interpretation.** Record what the player did and where ("stood at the gap for 40 s, never tried dash") apart from what they said and from your reading of it.
- **One issue per friction point:** where (scene, timestamp), what was observed, how many players hit it, severity (blocks progress / confuses / annoys / polish), and a repro or capture when it is a bug.
- **Close the loop on the next build:** re-run the same task with a fresh player and record whether the friction is gone.
