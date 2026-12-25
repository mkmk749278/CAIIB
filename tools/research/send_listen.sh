#!/usr/bin/env bash
# Send scripts to a fresh listener in the shared Gemini pool: send_listen.sh <PR> abfm C09 r3 [brbl C01 r2 …]   (starts the pool once at the end)
cd "$(dirname "$0")/../.." || exit 1; PR=$1; shift
while [ $# -ge 3 ]; do
  s=$1 i=$2 r=$3; shift 3; f=course/$s/${i:0:1}/$i/script_class.md
  python3 tools/gemini/script_check.py "$f" > .cache/sc.txt || { echo "$s $i NOT SENT"; grep -A5 '^FAIL' .cache/sc.txt; continue; }
  t=$(sed -nE '1,6{s/^# (Title: |[A-Z][0-9]+[a-z]? · )"?([^"·]*)"?.*/\2/p}' "$f" | head -1 | sed 's/ *$//')
  python3 tools/research/abm_listen_task.py $i $r "$t" $s > /dev/null || { echo "$s $i no task"; continue; }
  U=${s^^}; python3 - "$PR" "${U}_LISTEN_$i" "$r" "research/$s/tasks/task_${U}_LISTEN_${i}_$r.md" <<'P' && echo "$s $i $r sent: $t"
import sys; sys.path.insert(0, 'tools/gemini'); import handoff
pr, name, r, f = sys.argv[1:]; handoff.refresh_quietly = lambda: None; handoff.task(name, r, pr, f)
P
done | grep -vE '^(===|Subject|Repo:|Task:|Handoff|Pushed|$)'
python3 tools/gemini/pool.py --start | tail -2
