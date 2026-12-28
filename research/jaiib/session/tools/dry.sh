# dry.sh PAPER classes: machine checks only, four at a time
export P=$1; shift; printf '%s\n' "$@" | xargs -P6 -I{} bash -c 'r=$(bash .cache/put.sh {} x dry 2>&1); case "$r" in *FAIL*|*FAULT*) echo "{} $(echo "$r"|grep -A3 FAIL|cut -c1-250)";; *PASS*) echo "{} ok";; *) echo "{} $r"|cut -c1-300;; esac'
