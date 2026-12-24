#!/bin/bash
# own_pass.sh <PAPER> <class> <edits.txt> <queue.tsv>: my own live rewrite of a draft (edit_lines.py keeps the line ids), checks, the class's LIVEN request withdrawn from Drive, two blind listens queued.
set -e; cd "$(dirname "$0")/../../.."; P=$1; c=$2; f=course/jaiib/${P,,}/${c:0:1}/$c/script_class.md
python3 research/jaiib/tasks/edit_lines.py $P $c "$3"; sed -i -E '0,/^- Status:.*/s//- Status: **c2, live rewrite by Claude on a Gemini draft**/' $f
python3 tools/gemini/script_check.py $f | tail -4; python3 tools/voice/template_lines.py $f | tail -3
python3 research/jaiib/tasks/lock_check.py $P $c .cache/jaiib/scripts_in/${c}_r1 --short | tail -1
T=$(python3 -c "import csv;print({r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/${P,,}/course_plan.csv'))}['$c'])")
python3 research/jaiib/tasks/listen.py $P $c r1 "$T"
sed -i "/^JAIIB_${P}_LIVEN_$c\t/d" "$4"; timeout 40 tools/drive/drive.sh rclone deletefile "gd:_gemini/handoff/JAIIB_${P}_LIVEN_$c/to_gemini.md" 2>/dev/null && echo "LIVEN withdrawn" || true
python3 tools/gemini/script_check.py $f | grep -q "^PASS" || { echo "NOT QUEUED: fix the faults first"; exit 1; }
for k in a b; do n=JAIIB_${P}_LISTEN_${c}_r1$k; grep -q "^$n" "$4" || sed -i "1i $n\t.cache/jaiib/listen/$n.md\t.cache/jaiib/listen_in/${c}_r1$k\twait" "$4"; done
