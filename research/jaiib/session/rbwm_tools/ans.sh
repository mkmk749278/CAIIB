# ans.sh : scores and edits of every RBWM answer not yet marked seen
T=research/jaiib/tasks
for d in $(ls -d .cache/jaiib/listen_in/RBWM_*); do x=$(basename $d); [ -e .cache/jaiib/seen_$x ] && continue; y=${x#RBWM_}; c=${y%%_*}; echo "######## $x $(grep -oE '(Clarity|Flow[a-z ]*|Exam[a-z ]*|[A-Za-z ]*watching)\**:?\**:? *[0-9.]+ ?/ ?10' $d/from_github.md | grep -oE '[0-9.]+ ?/' | tr -d '\n')"
python3 $T/take_fixes.py RBWM $c $d/from_github.md | grep -vE "^$|^ *WHY"; done
