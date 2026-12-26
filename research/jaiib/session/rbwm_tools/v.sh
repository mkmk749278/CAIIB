# v.sh CLASS : words || card, compact
sed -n '10,$p' .cache/jaiib/rbwm/$1.txt | grep -v '^$' | sed -E 's/ \|\| [0-9]+$/ ⏸/; s/ \|\| / ▪ /' | cut -c1-420
