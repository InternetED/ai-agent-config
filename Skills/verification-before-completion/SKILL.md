---
name: verification-before-completion
description: Verify before claiming complete, fixed, or passing — and before commit/PR. Use when about to assert success; require a fresh verification command and its output. Not for exploratory runs that make no success claim.
---

# Verification Before Completion

**Evidence before claims.** Before you say work is complete, fixed or passing, run the command that proves it and report its result. A result stays fresh until something it covers changes; rerun it then, not before every message.

## When not

- Mid-exploration or drafting with no success/completion claim → skip.
- User explicitly asks for a hypothesis or plan only → no verification gate.
- Still apply before any wording that implies the work is done, fixed, or green.

## Gate Function

Before claiming status:

1. **IDENTIFY** — What command proves this claim?
2. **RUN** — Execute that command, unless it already ran after the last change it covers.
3. **READ** — Full output, exit code, failure counts.
4. **VERIFY** — Does the output actually confirm the claim?
   - No → report actual status with evidence.
   - Yes → state the claim **with** that evidence.
5. **ONLY THEN** — Make the claim.

Prefer **targeted** checks that prove the claim (path/`-t` filters). Use the full suite only when the claim is about the whole suite, or before commit/PR when the project expects it.

## Common Failures

| Claim | Requires | Not sufficient |
|-------|----------|----------------|
| Tests pass | Test command output, 0 failures | Prior run, "should pass" |
| Linter clean | Linter output, 0 errors | Partial path, extrapolation |
| Build succeeds | Build exit 0 | Linter green alone |
| Bug fixed | Repro / symptom check passes | Code changed, assumed fixed |
| Regression test works | Red → green cycle observed | Test passes once |
| Agent finished | Diff / artifacts inspected | Agent said "success" |
| Requirements met | Checklist vs evidence | "Tests pass" alone |

## When To Apply

Before a success or completion claim, a commit or PR, marking a ticket done, or accepting a subagent's result as finished.
