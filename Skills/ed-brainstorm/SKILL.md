---
name: ed-brainstorm
description: Clarify an ambiguous software idea into agreed product and technical decisions before implementation. Use only when the user explicitly invokes this skill or directly asks to brainstorm an idea.
disable-model-invocation: true
---

# Ed Brainstorm

Turn a vague or consequential idea into a decision-complete brief that can be handed to `poteto-mode`. Do not implement, create tickets, or commit changes.

## Use when / Not for

- **Use when:** the user explicitly invokes this skill or asks to brainstorm an ambiguous product/technical idea into agreed decisions.
- **Not for:** implementing code (`poteto-mode`), or stress-testing a plan that already exists (`grilling`).

## Method

1. Inspect the repository, relevant documentation, issue tracker context, domain glossary, and nearby implementation before asking questions that the available context can answer.
2. State the current understanding in one short paragraph. Separate known facts from assumptions.
3. Identify the smallest set of decisions that materially changes the solution. Usually these are user and problem, scope, behavior, constraints, architecture boundaries, migration or compatibility, and success criteria.
4. Resolve one decision at a time. Offer two or three concrete options when choices are unclear, recommend one, and explain its main trade-off. Do not ask a batch of generic questions.
5. Challenge attractive but unnecessary scope. Name important failure modes, edge cases, and irreversible choices.
6. Stop interviewing when remaining uncertainty can safely be handled during implementation.

For a small, bounded change, keep the result brief. For a large or risky change, explore alternatives more deeply, but stay focused on decisions rather than producing a long design document prematurely.

## Completion brief

Present a concise synthesis with these headings:

- Goal and user problem
- In scope
- Out of scope
- Expected behavior and success criteria
- Decisions and rationale
- Constraints and risks
- Remaining open questions

**Human gate:** ask the user to confirm or correct the synthesis. Do not silently treat unresolved choices as settled.

## Handoff

- For a confirmed brief, recommend `poteto-mode` (Multi-phase plan for work spanning several PRs). For a consequential decision, hand off the candidate, status quo, relevant principle and goal citations, guardrails and cheapest disconfirming check to its [empirical-research](../empirical-research/SKILL.md) step. Mark unknowns and unrun checks explicitly. Brief approval settles intent, not evidence or implementation authority.
- If assumptions or constraints still need pressure-testing, recommend `grilling` first.
