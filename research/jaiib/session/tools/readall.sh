# readall.sh: after col.sh: lin, state, all new unlocked listens into fx.out
bash .cache/lin.sh >/dev/null 2>&1; bash .cache/st.sh > .cache/st.out 2>&1
N=$(sed -n 's/^new //p' .cache/col.out); echo "$N" | wc -w
for p in IEIFS AFM; do L=$(echo $N | tr ' ' '\n' | grep _${p}_ | sed 's/.*LISTEN_//'); d=$(echo $p | tr A-Z a-z); for x in $L; do c=${x%%_*}; grep -q LOCKED course/jaiib/$d/${c:0:1}/$c/script_class.md && { echo "$x LOCKED"; continue; }; P=$p bash .cache/fx.sh $p $x; done; done > .cache/fx.out 2>&1
grep -E "LOCKED|^## " .cache/fx.out | cut -c1-90; wc -c .cache/fx.out; grep "^cover in" .cache/col.out
python3 .cache/multi.py AFM; python3 .cache/multi.py IEIFS
