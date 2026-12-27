# snd.sh PAPER N class:round ... : sends the next round for many classes, four at a time
P=$1; N=$2; shift 2; export P N
printf '%s\n' "$@" | xargs -P4 -I{} bash -c 'c={}; echo "$c $(timeout 60 bash .cache/put.sh ${c%:*} ${c#*:} | grep -E "FAUL|^[0-9]+ \[" | cut -c1-200)"'
