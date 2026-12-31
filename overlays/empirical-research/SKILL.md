---
name: empirical-research
description: Decide whether a proposal fits the project's principles and goals using observable evidence. Use for new feature asks, architecture choices, dependency or tool adoption, and "should we do X?" questions. Skip trivial edits and questions a single direct lookup can answer.
---

# Empirical research

For a simple priority question without a proposal, use [design-principles](../design-principles/SKILL.md) alone. For an adoption decision, compare the proposal with keeping current behavior. A verdict grants no extra permission to implement, deploy, or change policy.

## 1. Find the decision criteria

- **Required before evaluation:** read the full [design-principles](../design-principles/SKILL.md) and [project-goals](../project-goals/SKILL.md) instructions in that order unless already loaded for this decision. Follow their application steps, not project setup. Reading policy files or Skill descriptions alone does not satisfy this step. If a Skill is inaccessible, identify it and report an incomplete evaluation instead of issuing a verdict.
- **Project evidence:** read `PRINCIPLES.md` and `GOALS.md` (root first, then `docs/` for each; if needed use the existing Principles section in project instructions). Apply approved criteria only. Cite relevant P/G IDs where present, including subsystem goals and their parent. Record the metric, measured baseline, target, guardrail and method; mark gaps unknown. Reuse one structural check for both guides; it cannot prove the proposal works.
- If either is missing or thin, check repo instructions, design docs, accepted decision records, and tests. Cite the file and section or line for each criterion. Separate explicit commitments from inferred conventions. Use existing behavior as a baseline. Never promote it to a requirement without support.
- Distinguish hard constraints from preferences. Use documented priorities. If the project gives no usable criteria, test the explicit outcome in the request. Mark other assumptions as provisional and leave missing targets or conflicts visible. Continue with checks that hold across plausible interpretations.

## 2. Decide what would settle it

Before testing, write down the choice, who or what it affects, and the observable difference that would justify changing course. Name a result that would rule the proposal out.

Set a small budget in checks, time, or cost. Reserve one check to challenge the provisional result. Stop after that challenge when the criteria settle the choice, or at the budget limit. A limit on research supplies no evidence for either side.

## 3. Try to rule it out cheaply

Run the least expensive authorized check that could disprove the key claim. Choose evidence that answers the actual question.

- For behavior, run a failing case or a disposable prototype against the baseline and proposal on identical inputs.
- For performance, compare representative workloads under the same conditions. Repeat noisy measurements and report the spread.
- For compatibility, identify the version from the lockfile or runtime. Check the matching primary docs, release notes, or source. Test the integration if the docs leave room for doubt.
- For precedent, inspect the relevant diff, tests, and reason for a change or revert. Check whether those conditions still hold.

Record the command and input, commit and path, or source URL and version alongside the observation. Keep inferences separate. A failed lookup is **unknown**. Report absence only within a scope you successfully checked.

## 4. Challenge the provisional verdict

Test the strongest challenge to the verdict: replay an edge case, check a competing interpretation against the raw rows, or remove a confounder. Cite the observed result. If no contrary evidence survives, say what was checked rather than inventing an objection.

Hard per-run limits are decided by observations, not significance. For statistical claims cite the test, sampling assumptions, inputs and computed result. Without that evidence, report counts or differences only; neither equivalence nor significance follows from a small sample.

If recommending a fix, test the new failure mode it introduces. Keep an unverified fix as a follow-up to the original verdict.

Record what changed, including conflicting results. If blocked, report the untested claim and how it limits the decision. Never report a planned check as evidence.

## 5. Make the call

Check all applicable rules, targets and guardrails against the evidence. One hard violation outweighs any number of improvements. Distinguish missing evidence from measured failure.

Give one plain paragraph, normally at most 120 Chinese characters or 60 English words unless the user asks for detail. Count labels, punctuation and spaces toward any limit. State the scoped verdict first. Combine the decisive rule, source or command and observed counterexample in one sentence; finish with the risk and what would reverse the call. Drop headings, repeated context and non-decisive checks. Keep required disclosures brief. Before sending, shorten to fit without losing evidence.

For a real conflict or policy gap, include one proposed clarification keyed to the affected rule, even if priority resolved this case. Apply current policy and leave changes to human approval.

- **Adopt** when the proposal meets the stated bar and respects the constraints.
- **Adapt** when a specific tested revision meets the bar. Say exactly what changes.
- **Reject** when evidence rules out the proposal as stated or shows it misses a required benefit.
- **Escalate to the human** when a material tradeoff, missing authority, or unresolved fact could change the choice and no permitted check within budget can settle it. Ask one focused question and explain how the answer changes the call.

Decide without asking when the same verdict holds across the remaining uncertainty. If no empirical check succeeded, escalate and name the smallest check needed.

Keep the record in the reply by default. Only when authorized and useful for future decisions, save it under `docs/research/YYYY-MM-DD-slug.md` or the existing research directory. Cite actual project IDs, include the rationale and write exactly one `**Verdict:**` line with just `adopt`, `adapt`, `reject` or `ask` (Escalate) as its value.

## Worked example (illustrative repo)

**Input** — `/empirical-research Should we ignore URL fragments when deduplicating bookmarks?`

**Output**

Reject blanket stripping. Python `set` kept two keys for `/guide#install` and `/guide#usage`; stripping fragments lost one, violating `principles.md §Navigation`. Duplicate aliases are possible, but reconsider only if bookmarks become page-level.
