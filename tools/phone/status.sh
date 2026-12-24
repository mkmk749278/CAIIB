#!/usr/bin/env bash
# What is the owner's phone doing? Prints Studio-Queue/worker/status.txt, which the phone worker renews every 2 minutes. Never ask the owner for a
# screenshot first. A time older than about 10 minutes = the phone is offline or the worker stopped (then ask the owner to open Termux).
#   tools/phone/status.sh            show it          tools/phone/status.sh restart    free a stuck download lane (its job is done again)
set -euo pipefail
export GDRIVE_CAIIB_FOLDER_ID=root; D="$(cd "$(dirname "$0")/../.." && pwd)/tools/drive/drive.sh"
if [[ "${1:-}" == restart ]]; then
  t=$(mktemp -d); f="$(TZ=IST-5:30 date +%Y%m%d_%H%M)_restart_heavy.json"; echo '{"action":"restart_heavy"}' > "$t/$f"
  "$D" rclone copyto "$t/$f" "gd:Studio-Queue/pending/$f" && echo "asked: $f"; rm -r "${t:?}"; exit
fi
echo "Now: $(TZ=IST-5:30 date '+%d %b %Y %I:%M:%S %p') IST"
"$D" rclone cat gd:Studio-Queue/worker/status.txt 2>/dev/null || echo "No status file yet: the phone still has the old worker."
