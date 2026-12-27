# ans.sh PAPER "classes": those without an answered or open past-question job
for c in $2; do f=0; for x in .cache/jaiib/cover/JAIIB_${1}_COVER_*.md; do n=$(basename $x); { [ -s .cache/cov_in/${n#JAIIB_} ] || [ $n = JAIIB_${1}_COVER_Z$c.md ]; } && grep -qw $c $x && f=1; done; [ $f = 0 ] && echo -n "$c "; done
