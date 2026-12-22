# Release candidate and device QA

A release candidate passes on the **installed player**, not in Play Mode. Use the checks below for the platforms and features this release actually supports.

## Freeze the candidate and test matrix

1. Build with the project's release profile (platform, architecture, scripting backend, stripping, signing and content configuration). Check the store format, architecture, signing, and web-hosting traps under [Addressables and builds](subsystem-gotchas.md#addressables-and-builds) first. Record the commit, Unity version, app version/build number, distribution channel, and artifact or store build ID. Keep the matching crash symbols where the release team can retrieve them.
2. Install through the intended delivery path or its private test channel. If a store repackages or signs the upload, test the version it delivers; a sideloaded build does not prove store delivery or upgrades. A Development build is for diagnosis, not release evidence. Keep the tested artifact for promotion; retest affected checks if the build, delivered content, or distribution configuration changes.
3. For each shipping platform, pick a representative physical target and a minimum-supported one if different. Add device/OS/input combinations where the change introduces a distinct risk. List unavailable targets as **not run**; emulators and Editor runs are useful for triage but do not count as physical-device passes. Use disposable profiles, test accounts and test saves for destructive or interrupted paths.

## Run the applicable cases

| Case | Exercise on the installed candidate | Pass when |
| --- | --- | --- |
| Fresh install | Start without app data on a test profile; launch, play one core loop, save and relaunch. Test first launch offline separately when offline play is supported. | Required content loads, the core loop completes without a crash or blocker, and progress reopens. The game honors its offline policy instead of hanging. |
| In-place upgrade | Install a supported shipped version through its delivery path, create a representative save, change a setting, then update **without uninstalling or clearing data**. Test each distinct supported save migration path from a representative shipped build. | Existing progress and settings survive; continue playing, save again and relaunch. If cloud saves are supported, confirm reconnect does not overwrite newer progress. |
| Suspend and resume | Background or suspend during active play and during loading; also let the OS terminate the backgrounded process, then relaunch. For risky save changes, interrupt a save using a disposable fixture and relaunch. | Warm resume restores the intended input, audio and game state; cold launch restores the last valid checkpoint without corrupting progress or duplicating rewards. |
| Network loss | For networked features, disconnect during the affected operation, then reconnect. Use a sandbox for account, entitlement or purchase checks. | The game recovers or gives an actionable error; retrying does not lose progress or duplicate the operation. |
| Input and screen | If supported, disconnect/reconnect a controller in gameplay and in a menu; verify the active player, focus and prompts. On touch devices, try supported orientations and safe-area extremes on hardware. | Controls work again without a restart; input returns to the correct player or menu and required controls remain reachable. |

For platform risks, check mobile permissions and first-launch content on a real device, desktop delivery on a machine without Unity or dev prerequisites, and sleep/wake on supported handhelds. For a performance gate, run the repeatable scene on the release candidate and compare against the project's target budgets; use the [profiling loop](performance.md) on a separate diagnostic build to explain misses, then verify the fix on the new candidate.

## Record evidence and decide whether to ship

- Record **case · artifact/build ID · device and OS · starting state · expected vs observed · pass/fail/not run · evidence**. For a failure, add repro steps and a redacted log, crash ID or capture. For a missing device or private test-channel access, give the human a short sequence with the exact build and expected result; leave it **not run** until they report evidence.
- Block on failed or unrun required checks, including install/boot, progress preservation, the core loop or mandatory platform requirements. Report coverage gaps and known issues separately from passes. Confirm store requirements for the actual target channel; a working local build is not evidence of store approval.
- Before rollout, identify who can pause it, what signals trigger a pause (for example launch crashes or save failures), and the recovery route. Keep the last known-good artifact, but check save and backend compatibility before reverting; if the previous build cannot read upgraded saves, plan a forward fix rather than assuming binary rollback is safe.
- Hand the candidate, results, blockers and recovery plan to the release owner for approval. Do not submit to a store or change a live rollout without explicit authorization. After an authorized rollout, verify the delivered version and smoke-test the install path; monitor the agreed signals before expanding it.
