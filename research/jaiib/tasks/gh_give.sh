#!/usr/bin/env bash
# gh_give.sh CLASS_ROUND ... : hands waiting listening jobs to Gemini through GitHub (file in github_test/, queue state "github"); then commit and merge to main
D=research/jaiib/tasks/github_test
for x in "$@"; do f=.cache/jaiib/listen/JAIIB_PPB_LISTEN_$x.md; [ -f $f ] || { echo "no request $x"; continue; }
sed -E "s#^Save \`from_gemini_.*#Save your answer as \`$D/answers/$x.md\` on the branch \`gemini/listen-1\`.#" $f > $D/$x.md
( flock 9; sed -i -E "/LISTEN_$x\t/s/wait\$/github/" .cache/jaiib/queue.tsv ) 9>.cache/jaiib/lock; grep -P "LISTEN_$x\t" .cache/jaiib/queue.tsv | cut -f1,4; done
