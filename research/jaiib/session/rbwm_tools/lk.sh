# lk.sh CLASS n roundA roundB [more round names]: locks an RBWM class from its two listens
sc(){ sed 's/\*//g' .cache/jaiib/listen_in/RBWM_$1/from_github.md | grep -iE "clarity|flow|exam|watching" | sed -nE "s#^[^0-9]*([0-9.]+) ?/ ?10.*#\1/10#p" | head -4 | sed 's# */.*##' | paste -sd'~' | sed 's#~# / #g'; }
[ -n "$SHARED" ] && NOTE=" of its syllabus points (shared points read in the sister classes too)"
f=course/jaiib/rbwm/${1:0:1}/$1/script_class.md; w=$(grep -m1 "^- Story" .cache/jaiib/rbwm/$1.txt | sed -E 's/^- Story: //; s/Bhadra Bank, Davanagere: //'); r=$(echo "$3 $4" | sed 's/[ab]\b//g' | tr ' ' '\n' | sort -u | tr '\n' ' ')
python3 research/jaiib/tasks/lock.py RBWM $1 c1.2 "$2 of $2 past questions${NOTE}" "$(sc $1_$3) and $(sc $1_$4)" "$w" $r | tail -1; grep -m1 Status $f | cut -c1-190
