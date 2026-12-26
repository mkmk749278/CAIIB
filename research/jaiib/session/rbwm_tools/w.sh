# w.sh CLASS : spoken words only, joined
for c in "$@"; do echo "=== $c"; sed -n '11,$p' .cache/jaiib/rbwm/$c.txt | grep -v '^$' | sed -E 's/ \|\| [0-9]+$/ ⏸/; s/ \|\| .*⏸$/ ⏸/; s/ \|\| .*//' | tr '\n' ' ' | sed 's/## /\n## /g'; echo; done
