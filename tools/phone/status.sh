#!/usr/bin/env bash
# What is the owner's phone doing? Prints Studio-Queue/worker/status.txt, which the phone worker renews every 2 minutes. Never ask the owner for a
# screenshot first. A time older than about 10 minutes = the phone is offline or the worker stopped (then ask the owner to open Termux).
#   tools/phone/status.sh            show it          tools/phone/status.sh restart    free a stuck download lane (its job is done again)
#   tools/phone/status.sh update     put the worker from main on the phone (5 minutes after a merge)
set -euo pipefail
export GDRIVE_CAIIB_FOLDER_ID=root; D="$(cd "$(dirname "$0")/../.." && pwd)/tools/drive/drive.sh"
a="${1:-}"; [[ $a == restart ]] && a=restart_heavy; [[ $a == update ]] && a=update_worker
if [[ $a == captions ]]; then  # status.sh captions <slug> <list in the repo, on main> <Drive folder in CAIIB>; gd: is My Drive here, in drive.sh alone it is CAIIB/ (1 Jan 2027: three jobs lay in CAIIB/Studio-Queue)
  t=$(mktemp -d); f="$(TZ=IST-5:30 date +%Y%m%d_%H%M)_captions_$2.json"; printf '{"action":"fetch_captions","repo":"CAIIB","slug":"%s","list":"%s","dest":"%s"}\n' "$2" "$3" "$4" > "$t/$f"
  "$D" rclone copyto "$t/$f" "gd:Studio-Queue/pending/$f" && echo "asked: $f"; rm -r "${t:?}"; exit
fi
if [[ $a == *_* ]]; then
  t=$(mktemp -d); f="$(TZ=IST-5:30 date +%Y%m%d_%H%M)_$a.json"; echo "{\"action\":\"$a\"}" > "$t/$f"
  "$D" rclone copyto "$t/$f" "gd:Studio-Queue/pending/$f" && echo "asked: $f"; rm -r "${t:?}"; exit
fi
echo "Now: $(TZ=IST-5:30 date '+%d %b %Y %I:%M:%S %p') IST"
t=$("$D" rclone cat gd:Studio-Queue/worker/status.txt 2>/dev/null) || { echo "No status file yet: the phone still has the old worker."; exit 1; }
at=$(sed -nE '1s/^Phone status, (.*) IST\..*/\1/p' <<<"$t"); age=$(( ($(date +%s) - $(TZ=IST-5:30 date -d "$at" +%s)) / 60 ))
[[ $age -le 10 ]] || echo "PHONE OFFLINE OR WORKER STOPPED: nothing heard for $age minutes. Ask the owner to open Termux and type: studio start"
echo "$t"
