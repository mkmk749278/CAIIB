#!/data/data/com.termux/files/usr/bin/bash
# Install or update the studio worker on the owner's phone (tools/phone/studio_worker.sh). One line, given by Claude with a fixed commit:
#   curl -sL https://raw.githubusercontent.com/mkmk749278/CAIIB/<commit>/tools/phone/install_worker.sh | bash -s -- <commit>
# Every place that held the old worker (command, widgets, Termux:Boot, Tasker) gets the new one; the old ones are kept in ~/.studio_worker/backup/.
# The old worker and its current download are stopped; that job is still in the queue, so the new worker does it again.
set -uo pipefail
REV="${1:-main}"; WORK="$HOME/.studio_worker"; NEW="$WORK/new_worker.sh"; BK="$WORK/backup/$(date +%Y%m%d_%H%M%S)"
Q="creator,root_folder_id=${STUDIO_QUEUE_ID:-1ZCYM-FJBtC7UBVg46yzmpuk6kK8EdLPt}:"
mkdir -p "$WORK" "$BK"
command -v jq >/dev/null && command -v flock >/dev/null && command -v setsid >/dev/null || pkg install -y jq util-linux </dev/null
curl -fsSL "${WORKER_URL:-https://raw.githubusercontent.com/mkmk749278/CAIIB/$REV/tools/phone/studio_worker.sh}" -o "$NEW" && bash -n "$NEW" && grep -q "Studio worker v3" "$NEW" \
  || { echo "Could not get the new worker. Nothing was changed. Send Claude a screenshot." >&2; exit 2; }
rclone copyto "${Q}worker/routes.tsv" "$WORK/routes.tsv" --retries 3 </dev/null && [ -s "$WORK/routes.tsv" ] \
  || { echo "Google Drive did not answer. Nothing was changed. Send Claude a screenshot." >&2; exit 3; }
# every real file that is a studio worker (links lead to these)
mapfile -t OLD < <(grep -lsE "studio_worker/daemon|WORK=\"\\\$HOME/\.studio_worker\"" "$HOME"/bin/* "$HOME"/*.sh "$HOME"/.termux/tasker/* "$HOME"/.termux/boot/* "$HOME"/.shortcuts/* "$HOME"/.shortcuts/tasks/* "${PREFIX:-/usr}"/bin/studio* 2>/dev/null \
  | while read -r f; do readlink -f "$f"; done | sort -u)
[ "${#OLD[@]}" -gt 0 ] || { mkdir -p "$HOME/bin"; OLD=("$HOME/bin/studio"); echo "No old worker found; installing as ~/bin/studio."; }
# stop: v3 by its own command, v2 by its process number, children first to last
kids() { local c; for c in $(pgrep -P "$1" 2>/dev/null); do kids "$c"; echo "$c"; done; }
if [ -f "$WORK/quick.lock" ]; then for f in "${OLD[@]}"; do grep -q "Studio worker v3" "$f" 2>/dev/null && { bash "$f" stop; break; }; done; fi
if [ -s "$WORK/daemon.pid" ]; then
  P=$(cat "$WORK/daemon.pid")
  if tr '\0' ' ' < "/proc/$P/cmdline" 2>/dev/null | grep -q "_loop"; then K=$(kids "$P"); kill "$P" $K 2>/dev/null; sleep 2; kill -9 "$P" $K 2>/dev/null; echo "Old worker stopped."; fi
  : > "$WORK/daemon.pid"
fi
for f in "${OLD[@]}"; do
  [ -f "$f" ] && cp -p "$f" "$BK/$(echo "$f" | tr / _)"
  cp "$NEW" "$f" && chmod +x "$f" && echo "Updated: ${f/#$HOME/~}"
done
bash "${OLD[0]}" start
echo; sleep "${SETTLE:-15}"; bash "${OLD[0]}" status
echo; echo "All done. Send Claude a screenshot of this."
