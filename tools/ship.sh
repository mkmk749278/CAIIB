# ship.sh "<title>" ID... : commit bundles, PR, merge, dispatch masters
T="$1"; shift; cd /home/user/CAIIB; for i in "$@"; do rm -rf video/stage/$i/fonts; done
git fetch -q origin main; git add $(for i in "$@"; do echo video/stage/$i; done) video/stage/_shared tools course docs research app .github CLAUDE.md 2>/dev/null
# earlier commits of this branch stay: commit, take main in, and only then one commit on top of main (1 Jan 2027: a stash dropped them)
git add -u   # every changed file, wherever it lies (1 Jan 2027: a changed class outside the list was thrown away)
if git status --porcelain | grep -q "^??"; then echo "NEW FILES not added, add or remove them first:"; git status --porcelain | grep "^??"; exit 1; fi
git commit -qm wip; if ! git merge -q --no-edit origin/main; then echo "CONFLICT: mend it, then again"; git merge --abort; exit 1; fi
W=$(git rev-parse HEAD); git checkout -qB claude/serene-darwin-7qkjmy origin/main; git read-tree -u --reset $W
git commit -qm "$T

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017FkceVxErZxRaRGnJzZb4k"; git push -q --force-with-lease -u origin claude/serene-darwin-7qkjmy 2>&1 | grep -v remote
N=$(gh api repos/mkmk749278/caiib/pulls -f title="$T" -f head=claude/serene-darwin-7qkjmy -f base=main -f body="$T

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_017FkceVxErZxRaRGnJzZb4k" --jq .number); sleep 3
case "$N" in ''|*[!0-9]*) echo "NO PR WAS MADE: run ship.sh again, send no render yet"; exit 1;; esac  # GitHub answered nothing on 2 Jan 2027 and two masters went out without their class
gh api -X PUT repos/mkmk749278/caiib/pulls/$N/merge -f merge_method=squash --jq .merged; echo PR $N; git status --short | head
git fetch -q origin main; if git diff --quiet HEAD origin/main && [ -z "$(git status --porcelain)" ]; then git checkout -qB claude/serene-darwin-7qkjmy origin/main; git push -q --force-with-lease origin claude/serene-darwin-7qkjmy 2>/dev/null; echo even with main; else echo "NOT even with main: look"; fi  # the squash on main is this same work: the next round starts from it
