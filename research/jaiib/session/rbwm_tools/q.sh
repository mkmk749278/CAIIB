# q.sh PLAN [len] : past questions of a plan
grep -E '^-?[A-Z0-9]*-?[0-9]{4} ' .cache/jaiib/rbwm/$1_pack.txt | grep -vE '^[FN][0-9]' | cut -c1-${2:-300}
