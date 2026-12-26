# pr.sh "title" "body" : commit, push, PR, merge own PR when clean
[ -e research/jaiib/session/save.sh ] && bash research/jaiib/session/save.sh
cp .cache/jaiib/queue.tsv research/jaiib/tasks/queue/queue.tsv; git add -A course/jaiib research/jaiib; git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017FkceYHQaJXpoPYQhLvRuJ"; git fetch -q origin main && git merge -q --no-edit origin/main; git push -q -u origin HEAD
n=$(gh api repos/mkmk749278/caiib/pulls -f title="$1" -f head=claude/friendly-mendel-fgitr6 -f base=main -f body="$2

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_017FkceYHQaJXpoPYQhLvRuJ" --jq .number); for i in 1 2 3 4 5 6; do s=$(gh api repos/mkmk749278/caiib/pulls/$n --jq .mergeable_state); [ $s = clean ] && break; sleep 5; done; echo $n $s
[ $s = clean ] && gh api -X PUT repos/mkmk749278/caiib/pulls/$n/merge -f merge_method=squash --jq .merged; git fetch -q origin main; git merge -q --no-edit origin/main; git push -q -u origin HEAD
