# renew.sh : rewrites the text of every open RBWM listening job from the present script, then rebuilds both lists (finished jobs drop out). Args: classes to put first in round r2
T=research/jaiib/tasks; D=$T/github_test
for g in 1 2; do grep '^   `' $D/GEMINI$g.md | grep -oE '((RBWM|AFM)_)?[A-DR][0-9R]+[a-d]?_r[0-9]+[a-d]' | while read x; do [ -e .cache/jaiib/listen_in/$x/from_github.md ] || echo $x; done > .cache/jaiib/L$g; done
cat .cache/jaiib/L1 .cache/jaiib/L2 | grep RBWM | sed -E 's/RBWM_//; s/[ab]$//' | sort -u | while IFS=_ read c r; do python3 $T/listen.py RBWM $c $r "$(python3 -c "import csv;print({r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/rbwm/course_plan.csv'))}['$c'])")" 2 >/dev/null; done
for g in 1 2; do bash $T/gh_give.sh $g $(cat .cache/jaiib/L$g); done
