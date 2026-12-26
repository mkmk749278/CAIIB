#!/usr/bin/env bash
# gh_pull.sh : copies new answers from the branches gemini/listen-1..5 into .cache/jaiib/listen_in/<job>/ and marks the jobs as answered
A=research/jaiib/tasks/github_test/answers
for L in $(git ls-remote --heads origin 'gemini/listen-*' | grep -oE '([1-5]|drive)$'); do git fetch -q origin gemini/listen-$L:refs/remotes/origin/gemini/listen-$L -f 2>/dev/null || continue; B=origin/gemini/listen-$L
for f in $(git ls-tree --name-only $B $A/ | grep '\.md$'); do x=$(basename $f .md); [[ $x =~ ^((RBWM|AFM|IEIFS)_)?[A-D][0-9R]+[a-d]?_r[0-9]+[a-d]$ ]] || { echo "odd name: $x"; continue; }
[ -e .cache/jaiib/listen_in/$x/from_github.md ] && continue; git show $B:$f | head -3 | grep -qE "Gemini ${L/drive/[1-5]}" || { echo "$x: no Gemini $L in the first lines"; }
q=JAIIB_PPB_LISTEN_$x; case $x in RBWM_*|AFM_*|IEIFS_*) q=JAIIB_${x%%_*}_LISTEN_${x#*_};; esac; mkdir -p .cache/jaiib/listen_in/$x; git show $B:$f > .cache/jaiib/listen_in/$x/from_github.md
( flock 9; sed -i -E "/^$q\t/s/(github|wait|open)\$/in/" .cache/jaiib/queue.tsv ) 9>.cache/jaiib/lock; echo "$(TZ=Asia/Kolkata date +%H:%M) IN   GITHUB $x" | tee -a .cache/jaiib/loop.log; done; done
