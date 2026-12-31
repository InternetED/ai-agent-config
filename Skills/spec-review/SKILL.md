---
name: spec-review
description: Check a branch, pull request, or uncommitted diff against the repository's written standards and the spec or request behind it. Use when the user asks whether a change follows the project's rules or delivers what was asked; Not for finding bugs.
---

# Spec Review

Review the changes since a fixed point, including uncommitted and untracked work, along two independent axes:

- **Standards:** conformity with documented repository guidance plus a Fowler smell baseline.
- **Spec:** fidelity to the originating issue, specification, or request.

Run the axes as parallel sub-agents so their contexts and rankings remain independent. For a tiny diff—one or two files or only a handful of hunks—review both axes in this session instead.

## Use when / Not for

- **Use when:** reviewing a branch, PR, WIP diff, or changes since a commit, branch, or tag.
- **Not for:** finding bugs—use the client's own code review, or `interrogate` for run-proven defects; unsettled pre-implementation design—use `ed-brainstorm`; a security-only pass—use `security-pass`; only a commit message—use `ce-commit`.

The Standards axis uses the smell baseline in [smells.md](smells.md). Give the Standards sub-agent the file's absolute path and tell it to read the whole file first. Paste the baseline into the prompt only when the sub-agent cannot read files.

## Process

1. **Pin the fixed point.** Use exactly what the user supplied. If absent, use the default branch (`origin/HEAD`, else `main` or `master`), or `HEAD` when the default branch is checked out, and name the choice in the report. Resolve it with `git rev-parse`, capture `git diff --merge-base <fixed-point>` plus the untracked files (`git ls-files --others --exclude-standard`), list commits with `git log <fixed-point>..HEAD --oneline`, and stop on an invalid ref or when both the diff and the untracked list are empty.
2. **Find the spec.** Check issues that the commit messages reference, a user-supplied path, then matching files under `docs/`, `specs/`, or `.scratch/`. If none exists, use what the user asked for in this conversation, quoted as the spec. Skip the Spec axis and report "no spec" only if neither exists and step 3 finds no applicable approved goal.
3. **Find standards.** Collect repository standards such as `CODING_STANDARDS.md` and `CONTRIBUTING.md`. Repository rules override smell heuristics; skip anything tooling enforces.
   - Include applicable approved project rules from `PRINCIPLES.md` and outcomes from `GOALS.md` (root first, then `docs/` per file; also check the project's documented Principles section if no principles file exists). Use the agreed criteria, flag changes to them, and keep proposed amendments separate.
   - Give Standards the principle sources and ask which tradeoffs the diff violates. Give Spec the relevant project and subsystem goals, accepted proposal or tested revision, and available measurements. Check targets and guardrails against before/after evidence from the named method. Cite IDs where present. Distinguish unverified outcomes from measured failures; a research verdict alone proves neither. Apply the same checks inline for tiny diffs. An applicable approved goal can supply a spec when no other request survives.
4. **Review both axes.** Unless the tiny-diff exception applies, spawn both sub-agents in parallel:
   - The **Standards prompt** includes both diff commands, commit list, standards-source paths, and the absolute path of [smells.md](smells.md). Ask for file/hunk findings, cited rules, named smells with quoted hunks, and a distinction between hard repository-rule violations and heuristic smells.
   - The **Spec prompt** includes both diff commands, commit list, and spec path or contents. Ask for missing or partial requirements, unrequested behavior, and incorrectly implemented requirements, quoting the spec for each.
5. **Aggregate without reranking.** Present the reports under `## Standards` and `## Spec`, verbatim or lightly cleaned. End with finding counts and the worst issue within each axis; never choose one winner across axes.

## Why two axes

Correct style can implement the wrong thing; correct scope can violate repository conventions. Separate reports prevent one dimension from masking the other.

## Verification

Before finishing:

- The fixed point resolved and the reviewed changes (diff plus untracked files) were non-empty.
- Both axes are reported, or Spec explicitly says no specification was available.
- Parallel sub-agents were used unless the tiny-diff exception was documented.
- The Standards reviewer had the repository guidance and read `smells.md`.
- Findings remain separated by axis with counts and a worst finding per axis.
