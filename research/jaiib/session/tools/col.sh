cd /home/user/CAIIB
tools/drive/drive.sh rclone lsf -R --files-only --max-depth 2 gd:_gemini/handoff --include "JAIIB_{IEIFS,AFM,CURRENT}*/**" > .cache/ls.txt; grep -v from_ .cache/ls.txt | cut -d/ -f1 | sort -u > .cache/a; grep from_ .cache/ls.txt | cut -d/ -f1 | sort -u > .cache/b; comm -23 .cache/a .cache/b > .cache/open.txt
echo open $(wc -l < .cache/open.txt); grep -v LISTEN .cache/open.txt | tr '\n' ' '; echo; ls .cache/lis | sed 's/__.*//' | sort -u > .cache/have2; N=$(grep IEIFS_LISTEN .cache/b | sort | comm -23 - .cache/have2); echo new $N
[ -n "$N" ] && bash .cache/get.sh .cache/lis $N; for x in $N; do python3 .cache/rep.py 10 ${x#JAIIB_IEIFS_LISTEN_} 2>/dev/null| sed -n 2,3p | tr '\n' ' '; echo; done; python3 tools/gemini/pool_state.py | tail -6
