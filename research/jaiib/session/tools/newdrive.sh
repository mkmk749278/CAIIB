# finished Drive answers of jobs that stand in the open lists and are not here yet
grep -hoE '(RBWM_)?[A-DR][0-9R]+[a-d]?_r[0-9]+[ab]' $(find research/jaiib -name 'GEMINI[12].md') | sort -u > .cache/jaiib/openjobs.txt
tools/drive/drive.sh rclone lsf -R --files-only gd:_gemini/handoff --include '/JAIIB_*_LISTEN_*/from_gemini*' 2>/dev/null | cut -d/ -f1 | sort -u > .cache/jaiib/df.txt
for s in $(cat .cache/jaiib/df.txt); do x=$(echo $s | sed 's/JAIIB_PPB_LISTEN_//; s/JAIIB_RBWM_LISTEN_/RBWM_/'); b=${x%_T[0-9]}; grep -qx $b .cache/jaiib/openjobs.txt && [ ! -s .cache/jaiib/listen_in/$b/from_github.md ] && echo $x; done | xargs -r -P 5 -n 1 bash .cache/jaiib/fromdrive.sh
