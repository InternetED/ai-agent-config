---
name: ce-commit
description: Create a git commit with a clear, value-communicating message. Use when the user asks to commit/save staged or unstaged changes; Not for push or opening a PR.
---

# Git Commit

Create well-crafted local commit(s) from the current working tree. **No push and no PR**: stop after local commit(s) unless the user separately asks to push or open a PR.

## Use when / Not for

- **Use when:** the user asks to commit or save current staged/unstaged work with a repo-appropriate message.
- **Not for:** push, force-push, opening or merging a PR, or rewriting published history.

**Done when:** each logical change is committed with an explicit file list and a message that states the outcome, and `git status` is clean of those changes. **Stop when:** the tree is clean (nothing to commit).

**Human gate:** do not push. When the change set spans unrelated concerns, commit each one separately and list the split in the report.

## Context

Gather context with these read-only commands, each as its **own** shell tool call (program + args only) so you can read each exit code; send the calls together. Do not chain with `&&` or `||`: Windows PowerShell 5.1 rejects them. A non-zero exit is a normal state to interpret, not a failure to suppress.

| Command | Purpose | Non-zero / empty means |
| --- | --- | --- |
| `git status` | Working-tree state, and whether a merge is in progress | Not a git repo — stop |
| `git diff HEAD` | Uncommitted changes | Unborn repo / no commits yet |
| `git branch --show-current` | Current branch | Empty = detached HEAD |
| `git log --oneline -10` | Recent message style | Unborn repo — no history |
| `git rev-parse --abbrev-ref origin/HEAD` | Remote default branch | No `origin/HEAD` / bare `HEAD` — try `gh repo view --json defaultBranchRef --jq '.defaultBranchRef.name'`, else `main` |

Treat this as a snapshot. Re-read branch and staged set immediately before committing if anything may have changed.

**Default branch name:** strip a leading `origin/` from `origin/HEAD` (so `origin/trunk` → `trunk`). Use that bare name for all “on the default branch?” checks — never compare against `origin/<name>`.

## Workflow

0. **Gather** — run every Context command above (own shell call each), then continue.

1. **Nothing to commit** — if `git status` shows no staged, modified, or untracked files, report that and stop. Do not use `git diff HEAD` alone as cleanliness (it misses untracked files).

2. **Branch first** — skip this step while a merge is in progress: `git checkout -b` discards the merge state, and the result is no longer a merge commit. Otherwise, if detached HEAD, or on the default branch (`main` / `master` / the bare default name above), create a feature branch from the change content (`git checkout -b <name>`), then re-read `git branch --show-current`. Do not ask — commit-only still must not leave work only on a detached HEAD or the default branch. If the derived name exists, pick a non-conflicting suffix.

3. **Convention** — match project commit conventions already in context; else match the recent log pattern; else conventional commits (`type(scope): description`). When using conventional commits and `fix`/`feat` both fit, default to `fix:` (remedying broken or missing behavior); reserve `feat:` for new capabilities. User override wins.

4. **Logical commits** — if changed files clearly split into distinct concerns, make one commit per concern (file level only, no `git add -p`). If ambiguous, one commit.

5. **Message** — subject is imperative and names the outcome (what is now possible or fixed), not the file list. Body only when motivation or trade-offs are not obvious from the subject.

   - Bad: `Update checkout.rb` / `Add tests and fix stuff`
   - Good: `Fix double-submit on checkout`
   - Good: `Add per-subscription mute`

6. **Stage and commit** — stage **named files only** (never `git add -A` or `git add .`). Honor `exclude:<paths>` when the invocation carries it: those files stay uncommitted no matter what else changed; say in the report that they were left out. First handle the two cases under **Commit the index as it is** below. Otherwise stage and commit as two calls per commit group, the full message — subject line, blank line, optional body — on stdin:

```bash
git add file1 file2 file3
```

Give `git add` only paths with unstaged or untracked changes. It fails with `pathspec did not match` on a deletion or the old name of a rename that is already staged. Keep those paths in the `git commit` list.

```bash
git commit -F - -- file1 file2 file3 <<'CE_COMMIT_MESSAGE_END'
type(scope): subject line

Optional body.
CE_COMMIT_MESSAGE_END
```

The quoted delimiter keeps the message literal, `$` and backticks included.

Under PowerShell:

```powershell
$OutputEncoding = [Console]::InputEncoding = [Text.UTF8Encoding]::new()
@'
<message>
'@ | git commit -F - -- file1 file2 file3
```

The trailing path list on `git commit` is load-bearing: a bare `git commit` takes the whole index, so anything already staged before this run (a caller's `exclude:` paths, or work the user staged and did not name) would ride into the commit. Naming the paths commits exactly the group and leaves other index entries alone.

   **Commit the index as it is** — a path list commits the whole working-tree file, so two cases need `git commit -F -` with no path list:

   - **Partly staged file** (`MM` or `AM` in `git status --short`). The user chose those hunks. Unless they asked to commit everything, do not `git add` that file. The index must hold exactly this group: `git add` its other files, take other fully staged files out with `git restore --staged -- <file>`, compare `git diff --cached --stat` with the group, commit, then `git add` them again. If another partly staged file is outside the group, stop and ask, because its hunks cannot be restored that way. Report the hunks left unstaged. Do the same when the user asked for staged changes only.
   - **Merge in progress.** Git refuses a path list during a merge. Stage the resolved files by name, check that no conflict remains, and make one commit without splitting it.

7. **Confirm** — `git status`; report hash(es) and subject(s). Verification = those hashes exist and `git status` is clean of the committed paths, apart from hunks left unstaged on purpose.
