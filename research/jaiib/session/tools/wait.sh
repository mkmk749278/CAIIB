# end when N new answers arrived, or after 58 min
n0=$(grep -c " IN " .cache/jaiib/loop.log); for i in $(seq 115); do bash research/jaiib/tasks/gh_pull.sh >/dev/null 2>&1; n=$(grep -c " IN " .cache/jaiib/loop.log); [ $((n-n0)) -ge ${1:-10} ] && break; sleep 60; done; echo "$((n-n0)) new"
