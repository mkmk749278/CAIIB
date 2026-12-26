cd /home/user/CAIIB
for c in $(cat .cache/jaiib/ch.lst); do
 grep -P "^JAIIB_PPB_LISTEN_${c}_r" .cache/jaiib/queue.tsv | while IFS=$'\t' read x f o st; do
  r=${x##*_}; ls $o/* >/dev/null 2>&1 && continue
  if [ "$st" = wait ]; then T=$(python3 -c "import csv;print({r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/ppb/course_plan.csv'))}['$c'])"); python3 research/jaiib/tasks/listen.py PPB $c ${r%[ab]} "$T" 2 >/dev/null; echo "$x renewed"
  else bash research/jaiib/tasks/refresh_open.sh $c $r </dev/null 2>&1 | tail -1; fi
 done
done
