# Feel, prototypes, playtests

> Adapted from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache-2.0). Changed by AI Agent Config: condensed, rewritten, and extended for Unity.

Pick the section that matches the question: how an action feels, whether a verb is worth keeping, or whether players can get through a level and repeat the core loop. Turn what they *did* into a decision or an issue.

## Game feel (juice)

Feedback sells an action through several small, brief, exaggerated responses fired together on one event. It sits on top of a working mechanic and never changes the simulation.

- **Fix control before adding juice.** "Floaty", "unresponsive", or "it ate my jump" is a simulation problem: tune acceleration, jump height, and fall gravity, then add coyote time, a jump buffer (try about 0.1 s each), and a shorter jump on early release. Feedback cannot hide it.
- **Hook discrete events** (`Hit`, `Landed`, `PickedUp`, `Died`) — add a C# event if the mechanic has none — and route them through one `Feedback(tier, position)` entry so the whole game stays proportional.
- **Tiers.** Small (footstep, coin): a sound, maybe a tiny shake, no hit-stop. Medium (hit, landing): shake, ~0.05 s hit-stop, a few particles, a flash. Large (crit, death, boss hit): strong shake, 0.10–0.15 s hit-stop, a burst, zoom or number pop. Hit-stop and shake are the strongest and most abused; keep them for impacts.
- **Shake the camera**, never the body: drive Cinemachine noise amplitude from `trauma²` decaying over time, or an impulse source/listener for one-off hits. Moving the body desyncs collision and aim.
- **Hit-stop in real time.** Scale `Time.timeScale` and restore after `WaitForSecondsRealtime` — `WaitForSeconds` never finishes near 0. When hits overlap, only the newest stop restores time (keep an id). Run it on an object that outlives the hit, since disabling a pooled enemy kills its coroutine and leaves time slow, and restore to 0 if the game was paused meanwhile (both reproduced). Shake decay and UI tweens use `Time.unscaledDeltaTime`. `timeScale` does not slow audio, so keep freezes short; buffer input through them. Cinemachine impulses also run on scaled time, so a shake fired with a hit-stop nearly vanishes; set `CinemachineImpulseManager.Instance.IgnoreTimeScale = true` (reproduced on 3.1.8).
- **White hit-flash on a sprite.** `SpriteRenderer.color` multiplies, so setting it to white changes nothing. Swap to a solid-colour material or drive a flash amount in a [sprite shader](2d-world.md#materials-shaders-and-effects).
- **Return to rest exactly.** Every effect ends at its rest value; kill the previous tween on a property before retriggering.
- **Ease what moves.** Overshoot for pops, ease-out for settling, ease-in only for anticipation.
- **Accessibility settings:** shake strength 0–100 %, reduce flashing (bright flashes at most three per second), reduce camera motion.
- **Verify:** fire the event twice 30 ms apart in a PlayMode test and assert `timeScale` returns to 1 and trauma reaches 0; then ask the player whether the hit reads and whether anything feels nauseating.

## Mechanic prototype

Use with the Prototype playbook in `poteto-mode` when the design question is "is this verb fun?"; this section replaces its HTML and web-route formats. The output is a **verdict** — keep, kill, or retune — not code.

- **Brief first**, confirmed with the user: one question, the core verb, a keep-if signal, a kill-if signal, a timebox. Two questions means two prototypes.
- **Contain it** in `Assets/_Prototypes/<idea>/` with its own `.asmdef` that the game assemblies do not reference, or on a throwaway branch.
- **Greybox everything but the verb**; expose tunables as named constants at the top and draw a debug HUD of the values being judged.
- **An uncoached player decides.** Keep when they perform the verb on purpose within about 30 s and replay unprompted. Kill when it only feels good after explanation, or art is being added to hide a flat verb. Retune when one value is clearly off.
- **Keep means rewrite** in the real project; prototype code and its assumptions do not get promoted.

## Level and core-loop validation

Use a greybox to answer **where the player stops making progress, and why**. A reachable exit and a working reward trigger prove the wiring, not that a player understands what to do.

1. **Pick one risk and define the decision before building.** Write the target player and starting state, the suspected friction, and an observable pass signal. Map the beats: read the goal → choose and act → see the outcome → use the reward or information in the next decision. Name the next cycle's first meaningful action; reaching the exit or opening the reward screen is not enough. Set a timebox and what counts as help.
2. **Build the smallest playable slice.** Keep the intended scale, movement, camera, route choices, and player-facing cues. Include a wrong turn or failure, the intended recovery, and enough of the next cycle to tell whether the outcome mattered. Replace final art, not the information it would carry: use provisional landmarks, silhouettes, or UI. Fix the starting save, loadout and seed where relevant. Keep debug routes and overlays out of the player's view.
3. **Smoke-test the game, then watch a player.** In Play Mode, drive the intended path and verify the wrong route, fail → retry, and next-cycle state. Then give a representative player the build and only the context the game itself would give them. No route hints or live corrections. Record their first purposeful action, wrong turns, retries, and the first action of the next cycle. Mark any run that needed coaching as assisted. If no player naturally hits the failure path, start a separate test at a known failure state and observe whether they can re-enter play and tell what progress was kept. Report that run separately.
4. **Change one cause and retest.** Find the first failed beat, not the loudest complaint. A player who never looks toward the exit needs a different fix from one who sees it but cannot make the jump. Change the relevant cue, layout, challenge, recovery or payoff; keep the other test conditions fixed. Use a fresh player when testing discovery so memory does not mask the problem. Compare completion without help, the failed beat and whether the next cycle starts. Report raw counts with observations; a small playtest locates friction, not a population-wide success rate.

**Example:** In an extraction greybox, the player chooses a route, collects salvage, returns to base and spends it on a tool for the next run. Success is returning without a route hint, choosing a tool and taking a meaningful first action on the next run. A player who returns but never leaves base completed the level, not the loop.

Report the original risk as **pass**, **revise and retest**, **inconclusive**, or **not tested with players**. Cite the observation and timestamp behind each tested verdict. An agent can prove the reachable paths and state transitions; it cannot substitute for a player's first encounter.

## Playtest notes → issues

- **Session header:** build or commit, platform, input device, first-time or returning player, what the session targeted.
- **Separate observation from interpretation.** Record what the player did and where ("stood at the gap for 40 s, never tried dash") apart from what they said and from your reading of it.
- **One issue per friction point:** where (scene, timestamp), what was observed, how many players hit it, severity (blocks progress / confuses / annoys / polish), and a repro or capture when it is a bug.
- **Close the loop on the next build:** re-run the same task with a fresh player and record whether the friction is gone.
