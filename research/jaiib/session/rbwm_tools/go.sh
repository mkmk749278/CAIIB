# go.sh : pull, PPB scores, lists
PPB1=${PPB1:-B04c_r5a,B01c_r6a,C09b_r6a,D04b_r5a}; PPB2=${PPB2:-B04c_r5b,B01c_r6b,C09b_r6b,D04b_r5b}
bash research/jaiib/tasks/gh_pull.sh | grep IN
for x in $(echo $PPB1,$PPB2 | tr , ' '); do f=.cache/jaiib/listen_in/$x/from_github.md; [ -e $f ] && echo "$x $(grep -oE '[0-9.]+ ?/ ?10' $f | head -4 | paste -sd' ')"; done
python3 .cache/jaiib/rbwm/lists.py ppb1=$PPB1 ppb2=$PPB2 | tail -3
