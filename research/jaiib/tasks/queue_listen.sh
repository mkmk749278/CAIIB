# [P=RBWM] queue_listen.sh CLASS ROUND [COUNT]
P=${P:-PPB}; p=${P,,}; k0=; [ $P = PPB ] || k0=${P}_
c=$1;r=$2;n=${3:-2};T=$(python3 -c "import csv;print({r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/$p/course_plan.csv'))}['$c'])")
exec 9>.cache/jaiib/lock; flock 9
python3 tools/gemini/script_check.py course/jaiib/$p/${c:0:1}/$c/script_class.md | grep -q ^PASS || { echo FAULTS; exit 1; }
python3 research/jaiib/tasks/pause_check.py course/jaiib/$p/${c:0:1}/$c/script_class.md || { echo "FAULTS: pause without a spoken question"; exit 1; }
python3 research/jaiib/tasks/listen.py $P $c $r "$T" $n
for k in $(echo a b | cut -d' ' -f1-$n); do x=JAIIB_${P}_LISTEN_${c}_$r$k; grep -q "^$x" .cache/jaiib/queue.tsv || sed -i "1i $x\t.cache/jaiib/listen/$x.md\t.cache/jaiib/listen_in/$k0${c}_$r$k\twait" .cache/jaiib/queue.tsv; done
