# restore.sh : run once from the repo root in a new session. Older answers and question packs come from Drive (one text file), tools and sources from git.
set -e; S=research/jaiib/session; mkdir -p .cache/jaiib/rbwm
tools/drive/drive.sh rclone copyto gd:JAIIB/_session/jaiib_work.json .cache/jaiib/work.json
python3 -c "
import json,pathlib
for p,t in json.load(open('.cache/jaiib/work.json')).items():
    f=pathlib.Path('.cache/jaiib')/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(t)"
cp $S/tools/* $S/ppb_src/* $S/ppb_ready.txt .cache/jaiib/; cp $S/rbwm_tools/* $S/rbwm_src/* .cache/jaiib/rbwm/; cp research/jaiib/tasks/queue/queue.tsv .cache/jaiib/queue.tsv
(cd .cache/jaiib && xargs touch < ../../$S/seen.txt)
bash research/jaiib/tasks/gh_pull.sh | tail -3 || true
echo "restored: $(ls .cache/jaiib/rbwm/*.txt | wc -l) RBWM files, $(ls -d .cache/jaiib/listen_in/*/ | wc -l) answers"
