#!/data/data/com.termux/files/usr/bin/bash
# Repair the phone's Google Drive sign-in (2026-12-22: remote "creator" had an empty token, so the studio worker and the caption script both stopped,
# and Google refused new sign-ins through rclone's shared key). Run on the owner's phone:
#   curl -sL https://raw.githubusercontent.com/mkmk749278/CAIIB/main/tools/drive/termux_fix_drive.sh | bash
# 1. Finds another saved sign-in on this phone (moe, bob, …) that opens BOTH the CAIIB folder and Studio-Queue/pending, and copies it into "creator".
# 2. None works: signs in again, through our own Google key when the phone has one (another remote, or Downloads/client_secret_*.json).
# 3. Saves a copy of the worker script to Drive Studio-Queue/worker/ (it lived only on this phone).
# rclone.conf is backed up first and put back if the repair fails. Never prints a key or token.
set -uo pipefail
CAIIB=1Yw1b2rwppOtup_eCRE5fLP0zLM9qAIXe; PENDING=15qwYCCI9-9CNI10wuUjstH13jgi_VvvA
opens() { rclone lsf "$1,root_folder_id=$CAIIB:" --max-depth 1 --contimeout 20s --retries 1 </dev/null >/dev/null 2>&1 \
          && rclone lsf "$1,root_folder_id=$PENDING:" --max-depth 1 --contimeout 20s --retries 1 </dev/null >/dev/null 2>&1; }
CONF=$(rclone config file </dev/null | tail -1); [[ -f "$CONF" ]] || { echo "No rclone settings on this phone. Send Claude a screenshot." >&2; exit 2; }
pkill -f "rclone (config|authorize)" 2>/dev/null && sleep 1
if opens creator; then echo "Google Drive already works on this phone."
else
  BAK="$CONF.before_fix_$(date +%s)"; cp -p "$CONF" "$BAK"
  # copy <from> <what>: "all" = sign-in and key, "key" = only our own Google key. An empty <from> reads the key file in Downloads.
  put() { python3 - "$CONF" "$1" "$2" <<'PY'
import configparser, glob, json, os, sys
conf, src, what = sys.argv[1:]
c = configparser.RawConfigParser(delimiters=("=",)); c.optionxform = str; c.read(conf, encoding="utf-8")
if not c.has_section("creator"): c.add_section("creator"); c.set("creator", "type", "drive"); c.set("creator", "scope", "drive")
if src: s = {k: c.get(src, k, fallback="") for k in ("client_id", "client_secret", "token")}
else:
    f = sorted((p for d in ("/storage/emulated/0/Download", os.path.expanduser("~/storage/downloads")) for p in glob.glob(d + "/client_secret_*.json")), key=os.path.getmtime)
    d = json.load(open(f[-1])).get("installed", {}) if f else {}
    s = {"client_id": d.get("client_id", ""), "client_secret": d.get("client_secret", "")}
if what == "key" and not (s["client_id"] and s["client_secret"]): sys.exit(1)
for k in ("client_id", "client_secret") + (("token",) if what == "all" else ()):
    if s[k]: c.set("creator", k, s[k])
    else: c.remove_option("creator", k)  # a sign-in only works with the key it was made with
if what == "key": c.remove_option("creator", "token")
tmp = conf + ".tmp"
with open(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as h: c.write(h)
os.replace(tmp, conf)
PY
  }
  others=$(rclone listremotes --type drive </dev/null 2>/dev/null | tr -d : | grep -vx creator)
  done=""
  for r in $others; do
    echo "Trying the saved sign-in '$r'…"
    if opens "$r"; then put "$r" all && opens creator && { done=1; echo "Repaired from '$r'."; break; }; cp -p "$BAK" "$CONF"; fi
  done
  if [[ -z "$done" ]]; then
    key=""
    for r in $others ""; do put "$r" key 2>/dev/null && { key=1; break; }; done
    [[ -n "$key" ]] && echo "Signing in through our own Google key." || echo "No key of our own on this phone; using rclone's shared one."
    echo "A browser opens: choose the account that owns the CAIIB folder. If Google says it has not verified the app: Advanced, then Go to … , then Allow."
    rclone config reconnect creator: --auto-confirm </dev/null 2>&1 | grep --line-buffered -E "127.0.0.1|rror"
    opens creator || { cp -p "$BAK" "$CONF"; echo "Still not working; your old settings are back. Send Claude a screenshot." >&2; exit 3; }
    echo "Signed in."
  fi
fi
echo "Google Drive works. Jobs waiting for the studio worker: $(rclone lsf "creator,root_folder_id=$PENDING:" --files-only </dev/null | wc -l)"
# the queue folder's parent holds pending/, done/, failed/, logs/
if W=$(find "$HOME" -maxdepth 5 -name "studio_worker*.sh" -not -path "*/.git/*" 2>/dev/null | head -3) && [[ -n "$W" ]]; then
  while read -r f; do
    if grep -qE "GOCSPX|ya29\.|gh[pousr]_[A-Za-z0-9]{20}|1//0|PRIVATE KEY" "$f"; then echo "Not copied (it seems to hold a key): $f"; continue; fi
    rclone copyto "$f" "creator,root_folder_id=root:Studio-Queue/worker/$(basename "$f")" </dev/null && echo "Copy saved in Drive: Studio-Queue/worker/$(basename "$f")"
  done <<<"$W"
else echo "No studio_worker script found on this phone."; fi
pgrep -f "studio_worker" >/dev/null && echo "The studio worker is running; it picks the jobs up by itself." || echo "The studio worker is NOT running: tap its Restart widget on the home screen."
echo "All done. Send Claude a screenshot of this."
