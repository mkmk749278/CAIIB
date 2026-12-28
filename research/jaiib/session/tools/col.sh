cd /home/user/CAIIB
tools/drive/drive.sh rclone lsf -R --files-only --max-depth 2 gd:_gemini/handoff --include "JAIIB_{IEIFS,AFM,CURRENT}*/**" > .cache/ls.txt; grep -v from_ .cache/ls.txt | cut -d/ -f1 | sort -u > .cache/a; grep from_ .cache/ls.txt | cut -d/ -f1 | sort -u > .cache/b; comm -23 .cache/a .cache/b > .cache/open.txt
echo open $(wc -l < .cache/open.txt); grep -v LISTEN .cache/open.txt | tr '\n' ' '; echo; ls .cache/lis | sed 's/__.*//' | sort -u > .cache/have2; N=$(grep -E '(IEIFS|AFM)_LISTEN' .cache/b | sort | comm -23 - .cache/have2); echo new $N
[ -n "$N" ] && bash .cache/get.sh .cache/lis $N; for x in $N; do y=${x#JAIIB_}; echo -n "${y%%_*} "; P=${y%%_*} python3 .cache/rep.py 10 ${x#JAIIB_*_LISTEN_} 2>/dev/null| sed -n 2,3p | tr '\n' ' '; echo; done; python3 tools/gemini/pool_state.py | tail -6
# 27 Dec 2026: past-question answers from Drive (jobs JAIIB_<PAPER>_COVER_Z<class>)
C=$(grep from_ .cache/ls.txt | grep -oE '^JAIIB_(IEIFS|AFM)_COVER_Z\w+' | sort -u | while read n; do [ -s .cache/cov_in/${n#JAIIB_}.md ] || echo $n; done)
[ -n "$C" ] && { rm -rf .cache/cvt; bash .cache/get.sh .cache/cvt $C; for n in $C; do cat .cache/cvt/${n}__* | sed -E 's/ *`?((IEIFS|AFM)-[0-9]{4})([`* ]*\\?\|)/\n\1\3/g' > .cache/cov_in/${n#JAIIB_}.md && echo "cover in $n"; done; }

# 28 Dec 2026: year-end sweeps that went through Drive
for x in $(cat .cache/freeze_drive.txt 2>/dev/null); do [ -s .cache/freeze/FREEZE_$x.md ] && continue; rm -rf .cache/fzt; bash .cache/get.sh .cache/fzt JAIIB_FREEZE_$x; ls .cache/fzt/* >/dev/null 2>&1 && cat .cache/fzt/* > .cache/freeze/FREEZE_$x.md && echo "freeze $x in"; done
