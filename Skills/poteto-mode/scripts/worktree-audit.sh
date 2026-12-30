#!/usr/bin/env bash
# Read-only worktree prune audit. Classifies every git worktree by size, merge
# state, uncommitted work, remote/PR state, and the most recent chat that
# operated in it. Emits a table sorted by size with a suggested bucket. Never
# deletes anything; deletion stays a human-gated step in the playbook.
#
# Usage: worktree-audit.sh [-b|--base <ref>] [repo-path]
#   repo-path defaults to the current repo.
#   -b sets the ref the MERGED column checks against (e.g. origin/integration).
#   Without it the base is origin/HEAD, then origin/main, then origin/master.
#   origin/HEAD is the remote's default branch, not necessarily the branch PRs
#   merge into; pass -b when they differ.
#
# Buckets: hold-wip (tracked edits), hold-untracked (new files git does not
# have), hold-open-pr, hold-locked (git worktree lock), verify-recent-chat, safe,
# review. LAST_CHAT covers the last 5 days of Claude Code, Codex, and Cursor
# sessions on this machine. When no session folder exists, nothing is marked safe.
set -u

base=""
while [ $# -gt 0 ]; do
	case "$1" in
	-b|--base) [ $# -ge 2 ] || { echo "error: $1 needs a ref" >&2; exit 2; }; base="$2"; shift 2 ;;
	-h|--help) sed -n '2,/^set -u/p' "$0" | sed '$d; s/^# \{0,1\}//'; exit 0 ;;
	-*) echo "error: unknown option: $1" >&2; exit 2 ;;
	*) break ;;
	esac
done

repo="${1:-$(git rev-parse --show-toplevel 2>/dev/null)}"
[ -z "$repo" ] && { echo "not in a git repo; pass a repo path" >&2; exit 1; }
cd "$repo" || exit 1
git rev-parse --git-dir >/dev/null 2>&1 || { echo "error: not a git repo: $repo" >&2; exit 1; }

# Main worktree is the first entry; everything else is a candidate.
main_wt=$(git worktree list --porcelain | sed -n 's/^worktree //p' | head -1)

if [ -z "$base" ]; then
	for cand in "$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null)" origin/main origin/master; do
		[ -n "$cand" ] && git rev-parse --verify --quiet "$cand^{commit}" >/dev/null && { base="$cand"; break; }
	done
	[ -z "$base" ] && { echo "error: no base ref (origin/HEAD, origin/main, origin/master all missing); pass -b <ref>" >&2; exit 1; }
	echo "warn: no -b given; MERGED checks against $base" >&2
fi

# The base drives the merge check. The fetch is best-effort (stale is fine for
# a first pass) and runs before the check, since -b may name a branch not
# fetched yet. The explicit refspec creates it even in a single-branch clone.
case "$base" in
origin/*) git fetch origin "+refs/heads/${base#origin/}:refs/remotes/$base" --quiet 2>/dev/null \
	|| echo "warn: could not fetch $base; merged column may be stale" >&2 ;;
esac
git rev-parse --verify --quiet "$base^{commit}" >/dev/null 2>&1 || { echo "error: base ref not found: $base" >&2; exit 1; }

# GNU coreutils (Linux, Homebrew gnubin) reads `stat -f` as file system status
# and `date -r` as a file, so pick the stat and date flags once.
if stat -c %Y / >/dev/null 2>&1; then
	stat_fmt=(-c '%Y %n'); fmt_day() { date -d "@$1" '+%Y-%m-%d'; }
else
	stat_fmt=(-f '%m %N'); fmt_day() { date -r "$1" '+%Y-%m-%d'; }
fi

tmp=$(mktemp -d) || exit 1
trap 'rm -rf "$tmp"' EXIT

# PR state by branch, fetched once as "branch<TAB>#number/state" lines with a
# lowercase state. Origin when its CLI can read this repo's PRs, otherwise gh.
# gh filters with its own --jq, so jq itself is needed only for Origin.
prs="$tmp/prs"; : > "$prs"
if command -v origin >/dev/null 2>&1 && command -v jq >/dev/null 2>&1 \
	&& raw=$(origin pr list --author "@me" --state all --limit 1000 \
		--json number,status,headRef 2>/dev/null); then
	printf '%s' "$raw" | jq -r '.[] | "\(.headRef)\t#\(.number)/\(.status | ascii_downcase)"' > "$prs"
elif ! gh pr list --author "@me" --state all --limit 1000 --json number,state,headRefName \
	--jq '.[] | "\(.headRefName)\t#\(.number)/\(.state | ascii_downcase)"' > "$prs" 2>/dev/null; then
	echo "warn: could not read PRs; the PR column is empty and open PRs are not held" >&2
fi

# Sessions of every client that could be working in a worktree. Only file names
# and dates are used. Older sessions cannot change a bucket, so skip them.
roots=()
for dir in "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects" "${CODEX_HOME:-$HOME/.codex}/sessions" "$HOME/.cursor/projects"; do
	[ -d "$dir" ] && roots+=("$dir")
done
chats="$tmp/chats"; : > "$chats"
if [ ${#roots[@]} -gt 0 ]; then
	find "${roots[@]}" -type f \( -name '*.jsonl' -o -path '*/agent-transcripts/*' \) -mtime -5 -print0 > "$chats" 2>/dev/null
else
	echo "warn: no Claude Code, Codex, or Cursor session folder found; nothing is marked safe" >&2
fi

# Print one extended regular expression for every way a transcript can spell a
# worktree path: C:/x, C:\x, C:\\x and deeper JSON escaping, and /c/x (Git Bash).
# Anything but a name character may follow, so glint-482 matches in `cd glint-482;`
# but not in glint-482-r37.
path_pattern() {
	local text="$1" prefix=""
	case "$text" in [A-Za-z]:/*)
		prefix="[$(printf '%s' "${text%%:*}" | tr 'A-Z' 'a-z')$(printf '%s' "${text%%:*}" | tr 'a-z' 'A-Z')]:?"
		text="${text#?:}" ;;
	esac
	text=$(printf '%s' "$text" | sed 's/[][\\.*^$+?(){}|]/\\&/g')
	[ -n "$prefix" ] && text=$(printf '%s' "$text" | sed 's#/#[\\\\/]+#g')
	printf '%s([^A-Za-z0-9_-]|$)\n' "$prefix$text"
}
now=$(date +%s)

echo "# base: $base"
printf "SIZE\tAGE\tMERGED\tDIRTY\tREMOTE\tPR\tLAST_CHAT\tBUCKET\tWORKTREE\n"

# One "locked<TAB>path" or "-<TAB>path" line per worktree.
git worktree list --porcelain | awk '
	/^worktree / { if (path != "") print state "\t" path; path = substr($0, 10); state = "-" }
	/^locked( |$)/ { state = "locked" }
	END { if (path != "") print state "\t" path }
' | while IFS=$'\t' read -r state wt; do
	[ "$wt" = "$main_wt" ] && continue

	size=$(du -sh "$wt" 2>/dev/null | awk '{print $1}')
	head=$(git -C "$wt" rev-parse HEAD 2>/dev/null)
	head_ts=$(git -C "$wt" log -1 --format='%ct' HEAD 2>/dev/null || echo 0)
	age=$([ "$head_ts" -gt 0 ] 2>/dev/null && echo "$(( (now - head_ts) / 86400 ))d" || echo "?")

	# Squash-merged branches are not ancestors of the base, so PR state is the
	# real signal; merge-base only catches fast-forward/rebase merges.
	git merge-base --is-ancestor "$head" "$base" 2>/dev/null && merged=YES || merged=no

	# Untracked files can be new source that exists nowhere else, so both hold.
	if ! porcelain=$(git -C "$wt" status --porcelain --untracked-files=all 2>/dev/null); then dirty=unknown
	elif [ -z "$porcelain" ]; then dirty=clean
	elif printf '%s\n' "$porcelain" | grep -qv '^??'; then
		dirty="wip:$(printf '%s\n' "$porcelain" | grep -cv '^??')"
	else dirty="untracked:$(printf '%s\n' "$porcelain" | grep -c '^??')"; fi

	branch=$(git -C "$wt" symbolic-ref --quiet --short HEAD 2>/dev/null || echo "")
	if [ -z "$branch" ]; then remote=detached
	elif git -C "$wt" show-ref --verify --quiet "refs/remotes/origin/$branch"; then
		[ "$(git -C "$wt" rev-parse "origin/$branch" 2>/dev/null)" = "$head" ] \
			&& remote=pushed \
			|| remote="ahead$(git -C "$wt" rev-list --count "origin/$branch..HEAD" 2>/dev/null)"
	else remote=no-remote; fi

	pr=$([ -n "$branch" ] && awk -F '\t' -v b="$branch" '$1 == b {print $2; exit}' "$prs")
	[ -z "$pr" ] && pr="-"

	# Most recent chat whose transcript names a path in this worktree.
	last="-"; last_ts=0; scan=ok
	if [ -s "$chats" ]; then
		path_pattern "$wt" > "$tmp/patterns"
		# xargs exits 124 or higher when grep crashed, so the scan proves nothing.
		LC_ALL=C xargs -0 grep -lE -f "$tmp/patterns" < "$chats" > "$tmp/hits" 2>/dev/null
		[ $? -ge 124 ] && scan=failed
		f=$([ -s "$tmp/hits" ] && tr '\n' '\0' < "$tmp/hits" | xargs -0 stat "${stat_fmt[@]}" 2>/dev/null | sort -rn | head -1)
		if [ -n "$f" ]; then last_ts=$(echo "$f" | awk '{print $1}')
			last=$(fmt_day "$last_ts" 2>/dev/null); fi
	fi
	recent=$([ "$last_ts" -gt 0 ] 2>/dev/null && [ $(( (now - last_ts) / 86400 )) -le 4 ] && echo yes || echo no)

	case "$dirty" in wip:*) bucket=hold-wip ;; untracked:*) bucket=hold-untracked ;; unknown) bucket=review ;; *)
		case "$pr" in */open|*/draft) bucket=hold-open-pr ;; *)
			if [ "$recent" = yes ]; then bucket=verify-recent-chat
			elif [ ${#roots[@]} -eq 0 ] || [ "$scan" = failed ]; then bucket=review
			else case "$merged $pr" in YES*|*/merged) bucket=safe ;; *) bucket=review ;; esac; fi ;;
		esac ;;
	esac
	# Someone locked it on purpose, and `git worktree remove --force` still refuses.
	if [ "$state" = locked ]; then case "$bucket" in hold-*) ;; *) bucket=hold-locked ;; esac; fi

	printf "%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n" \
		"$size" "$age" "$merged" "$dirty" "$remote" "$pr" "$last" "$bucket" "$wt"
done | sort -t$'\t' -k1,1 -rh
