# st.sh : one line for every class that is not locked: scores passed per round, and how many different Geminis
bash /home/user/CAIIB/.cache/lin.sh >/dev/null 2>&1
cd /home/user/CAIIB; tools/drive/drive.sh rclone copy gd:_gemini/pool/state.json .cache/jaiib/pool; export NOPULL=1
for P in IEIFS AFM; do for f in course/jaiib/${P,,}/*/*/script_class.md; do grep -qE "^- Status: .{0,12}LOCKED" $f && continue; c=$(basename $(dirname $f)); echo "$P $(python3 research/jaiib/tasks/listeners.py $P $c | tail -1 | sed "s/'//g;s/| rounds/|/;s/different Geminis/n/")"; done; done
