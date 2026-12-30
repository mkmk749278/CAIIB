# ship.sh "<title>" ID... : commit bundles, PR, merge, dispatch masters
T="$1"; shift; cd /home/user/CAIIB; for i in "$@"; do rm -rf video/stage/$i/fonts; done
git fetch -q origin main; git add $(for i in "$@"; do echo video/stage/$i; done) video/stage/_shared tools course docs research app .github CLAUDE.md 2>/dev/null
git stash -q; git checkout -qB claude/serene-darwin-7qkjmy origin/main; git stash pop -q; git add $(for i in "$@"; do echo video/stage/$i; done) video/stage/_shared tools course docs research app .github CLAUDE.md
git commit -qm "$T

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017FkceVxErZxRaRGnJzZb4k"; git push -q --force-with-lease -u origin claude/serene-darwin-7qkjmy 2>&1 | grep -v remote
N=$(gh api repos/mkmk749278/caiib/pulls -f title="$T" -f head=claude/serene-darwin-7qkjmy -f base=main -f body="$T

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_017FkceVxErZxRaRGnJzZb4k" --jq .number); sleep 3
gh api -X PUT repos/mkmk749278/caiib/pulls/$N/merge -f merge_method=squash --jq .merged; echo PR $N; git status --short | head
