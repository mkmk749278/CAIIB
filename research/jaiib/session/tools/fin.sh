# fin.sh "PR title extra": counts, HANDOFF line, GitHub list, PR
I=$(grep -rlE "^- Status: .{0,12}LOCKED" course/jaiib/ieifs --include=script_class.md | wc -l); A=$(grep -rlE "^- Status: .{0,12}LOCKED" course/jaiib/afm --include=script_class.md | wc -l); T=$(TZ=Asia/Kolkata date +%-I:%M)
sed -i -E "s/28 Dec, [0-9:]+ [AP]M IST: IE & IFS [0-9]+ of 104 locked, AFM [0-9]+ of 105/28 Dec, $T $(TZ=Asia/Kolkata date +%p) IST: IE \& IFS $I of 104 locked, AFM $A of 105/" research/jaiib/session/HANDOFF.md
J=$(for f in .cache/jaiib/cover/JAIIB_*_COVER_Z*.md; do n=$(basename $f .md); n=${n#JAIIB_}; [ -s .cache/cov_in/$n.md ] || echo $n; done); python3 .cache/lanes.py go $J 2>&1 | cut -c1-60 | tail -2
bash .cache/jaiib/pr.sh "JAIIB: IE & IFS $I of 104, AFM $A of 105 locked" "$1" | tail -1; echo $I $A; git status --short | head -3
