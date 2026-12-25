#!/usr/bin/env bash
# refresh_open.sh <class> <round+letter> ...: puts the present script text into a listen request that is already open in Drive (pool footer kept). Skips one that is answered.
c=$1; shift; T=$(python3 -c "import csv;print({r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/ppb/course_plan.csv'))}['$c'])")
for r in "$@"; do x=JAIIB_PPB_LISTEN_${c}_$r; W=.cache/jaiib/upd/r_$x; rm -rf $W; mkdir -p $W
timeout 60 tools/drive/drive.sh rclone copy gd:_gemini/handoff/$x $W; ls $W | grep -q '^from' && { echo "$x answered"; continue; }
python3 research/jaiib/tasks/listen.py PPB $c ${r%[abcd]} "$T" 2 > /dev/null
python3 - $x $W/to_gemini.md <<'P' && timeout 60 tools/drive/drive.sh rclone copyto $W/to_gemini.md gd:_gemini/handoff/$x/to_gemini.md && echo "$x refreshed"
import sys
from pathlib import Path
f=Path(sys.argv[2]); o=f.read_text().replace('\r',''); m='narration, exactly as spoken'; a,b=o.split(m,1); k='\n## When you are done'; assert k in b
e=Path(f'.cache/jaiib/listen/{sys.argv[1]}.md').read_text().split(m,1)[1].rstrip('\n'); f.write_text(a+m+e+'\n'+b[b.index(k):])
P
done
