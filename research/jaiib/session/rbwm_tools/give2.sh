# give2.sh CLASS... : fresh round r2 of reworded RBWM classes, put right after the PPB jobs of both lists; drops finished jobs
T=research/jaiib/tasks; D=$T/github_test
for c in "$@"; do P=RBWM bash $T/queue_listen.sh $c r2 2 | grep -v words; done
for g in 1a 2b; do G=${g%?}; k=${g#?}; L=$(grep '^   `' $D/GEMINI$G.md | grep -oE '((RBWM|AFM)_)?[A-DR][0-9R]+[a-d]?_r[0-9]+[a-d]' | while read x; do [ -e .cache/jaiib/listen_in/$x/from_github.md ] || echo $x; done)
bash $T/gh_give.sh $G $( { echo "$L" | grep -v RBWM; for c in "$@"; do echo RBWM_${c}_r2$k; done; echo "$L" | grep RBWM; } | awk 'NF&&!s[$0]++'); done
