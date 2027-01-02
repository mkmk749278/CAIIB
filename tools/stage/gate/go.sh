# go.sh A20 1426 "title": ship and start the master
git add video/stage/ABM_$1; timeout 250 bash tools/ship.sh "$3" | tail -1 | tee .cache/ship_last; grep -q "even with main" .cache/ship_last || exit 1
gh api -X POST repos/mkmk749278/caiib/actions/workflows/stage-render.yml/dispatches -f ref=main -f inputs[id]=ABM_$1 -f inputs[fps]=60 -f inputs[scale]=1.5 -f inputs[pr]=$2; tools/drive/drive.sh push _gemini/stage_reports/ABM_$1 .cache/DONE.md >/dev/null; echo master started
