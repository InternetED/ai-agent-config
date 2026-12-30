---
name: codegraph
description: Ensure the current repository has a CodeGraph index so codegraph_explore works. Use when starting to explore, debug, review, or change code in a Git repository that has no .codegraph/ directory, or when CodeGraph reports a project is not indexed; Not for non-code folders or repositories that opted out.
---

# CodeGraph project index

This package installs the `codegraph` MCP server once, but every repository (and
every Git worktree) needs its own `.codegraph/` index. Build it when missing.

The MCP server's built-in guidance says indexing is the user's decision and not
to run `init` yourself. Installing this package is that decision: index a
qualifying repository without asking again.

## Use when / Not for

- **Use when:** code work begins in a repository without `.codegraph/`, or
  `codegraph_explore` reports no index.
- **Not for:** folders outside Git, repositories without source code, the home
  directory, or a repository whose `CLAUDE.md` / `AGENTS.md` says not to use
  CodeGraph. An instruction from the user not to index always wins.

## Steps

1. Find the root with `git rev-parse --show-toplevel`. If `.codegraph/` exists
   there, stop: the running MCP server keeps it in sync.
2. From that root, run:

   ```sh
   CODEGRAPH_TELEMETRY=0 npx -y @colbymchenry/codegraph@1.6.7 init --yes --local-only
   ```

   In PowerShell, run `$env:CODEGRAPH_TELEMETRY = '0'` first. The variable stops the
   CLI from sending usage statistics, so set it for every command below too.

   `--local-only` keeps the whole directory out of Git. Never add `--force`; if
   CodeGraph refuses a path, leave it unindexed. For a large repository, run it
   in the background and continue with the built-in tools meanwhile.
3. Confirm with `npx -y @colbymchenry/codegraph@1.6.7 status`, then call
   `codegraph_explore`, passing the root as `projectPath` if no default project
   was loaded. If indexing fails, report it once and use the built-in tools.

Do not run `codegraph install`: it writes its own agent configuration, which
conflicts with the MCP entry this package manages.
