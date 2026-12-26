cd /home/user/CAIIB
while true; do ( flock 9; timeout 110 python3 research/jaiib/tasks/round.py .cache/jaiib/queue.tsv 0 ) 9>.cache/jaiib/lock 2>&1 | grep -v "^{" | while read l; do echo "$(TZ=Asia/Kolkata date +%H:%M) $l"; done >> .cache/jaiib/loop.log; sleep 150; done
