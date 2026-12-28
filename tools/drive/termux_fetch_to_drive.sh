#!/data/data/com.termux/files/usr/bin/bash
# Run on the owner's phone (Termux): fetch YouTube CAPTIONS (text only, no video) and put them straight into Drive
# CAIIB/<folder>/, where a cloud session pulls them with tools/drive/drive.sh. Why the phone: YouTube refuses the
# cloud container ("Sign in to confirm you're not a bot", 2026-11-20); the phone's own connection works.
# What captions are for (PLAYBOOK §4b): a checklist of which syllabus sub-points public classes cover and how deep.
# Never a source of facts, and nothing from them is copied into our lessons.
#
# One command in Termux (the session that needs the captions writes the full line for the owner):
#   curl -sL https://raw.githubusercontent.com/mkmk749278/CAIIB/main/tools/drive/termux_fetch_to_drive.sh | bash -s -- \
#     BFM/_downloads/class_captions https://youtu.be/ID1 https://youtu.be/ID2
#
# A long list: give @<file in the repo> instead of URLs (first column = video id, # = comment). It skips captions that are
# already in Drive and uploads after every video, so if the phone stops, the same line carries on where it left off:
#   curl -sL .../termux_fetch_to_drive.sh | bash -s -- ABM/_downloads/captions @research/abm/recalls/videos.tsv
#
# Drive access: reuses the rclone remote "creator" that the Creator repo's Termux script set up on the phone, pointed
# at the CAIIB folder instead (same Google account). First run on a phone without it: a browser opens; sign in with the
# account that owns the CAIIB folder and tap Allow.
set -uo pipefail
DEST="${1:?usage: termux_fetch_to_drive.sh <folder under CAIIB> URL [URL ...]}"; shift
[[ $# -ge 1 ]] || { echo "give at least one URL" >&2; exit 2; }
CAIIB_FOLDER_ID=1Yw1b2rwppOtup_eCRE5fLP0zLM9qAIXe   # Drive folder CAIIB/ (same id as tools/drive/drive.sh)
# One folder per Drive folder. It was only the last part of the name ("captions"), so every subject shared it, and each subject's Drive folder
# got all the others' files too (2026-12-24: 460 ABM, ABFM and BRBL videos in JAIIB PPB).
OUT="$HOME/caiib_fetch/${DEST//\//_}"; OLD="$HOME/caiib_fetch/$(basename "$DEST")"
mkdir -p "$OUT" && cd "$OUT" || exit 1
[[ -f nocap.txt || ! -f "$OLD/nocap.txt" ]] || cp "$OLD/nocap.txt" nocap.txt

command -v rclone >/dev/null && command -v node >/dev/null && command -v python3 >/dev/null \
  || pkg install -y python nodejs rclone
# Always the newest yt-dlp: an old one is a common cause of YouTube errors.
python3 -m pip install -q -U yt-dlp 2>/dev/null || python3 -m pip install -q yt-dlp

# Read the whole answer first: "rclone listremotes | grep -q" with pipefail says "no" as soon as a second remote stands behind
# "creator" (grep stops early, rclone dies of a broken pipe), and the job then hung on a sign-in page (2026-12-24).
remotes=$(rclone listremotes </dev/null 2>/dev/null)
if [[ -z "${NODRIVE:-}" && $'\n'"$remotes"$'\n' != *$'\ncreator:\n'* ]]; then
  # The worker (MAX set) runs without anyone at the screen: never wait for a sign-in there.
  [[ -z "${MAX:-}" ]] || { echo "No Google Drive sign-in on this phone. Tell Claude." >&2; exit 3; }
  echo "One-time Google Drive sign-in: a browser opens; choose the account that owns the CAIIB folder and tap Allow."
  rclone config create creator drive scope=drive || { echo "rclone sign-in failed" >&2; exit 3; }
fi
REMOTE="creator,root_folder_id=$CAIIB_FOLDER_ID:"
# The saved sign-in can be lost ("empty token found", 2026-12-22: captions were fetched but never reached Drive, and the script blamed YouTube).
# So test Drive before fetching anything, sign in again when it fails, and never go on without it. </dev/null: stdin is this script itself.
# NODRIVE=1 ("| NODRIVE=1 bash -s -- …"): no sign-in at all; captions stay on the phone and the same line without it uploads them later
# (2026-12-22: Google blocked new rclone sign-ins, "rate_limit_exceeded").
NODRIVE="${NODRIVE:-}"
drive_ok() { rclone lsd "$REMOTE" --max-depth 1 </dev/null >/dev/null 2>&1; }
if [[ -n "$NODRIVE" ]]; then echo "Saving on this phone only, no Drive sign-in."
elif ! drive_ok; then
  [[ -z "${MAX:-}" ]] || { sleep 60; drive_ok || { echo "Google Drive does not answer; the worker comes back for this job." >&2; exit 75; }; }
  drive_ok || {
  echo "Google Drive sign-in is needed again: a browser opens; choose the account that owns the CAIIB folder and tap Allow."
  rclone config reconnect creator: --auto-confirm </dev/null; }
  drive_ok || { echo "Google Drive still refuses. Nothing was fetched. Send Claude a screenshot of this." >&2; exit 3; }
fi
[[ -n "$NODRIVE" ]] || echo "Google Drive is connected."
# captions already on the phone from a run that lost Drive go up first
if [[ -z "$NODRIVE" ]] && compgen -G "./*.vtt" >/dev/null; then echo "Saving the captions already on this phone…"; rclone copy --include "*.vtt" . "${REMOTE}$DEST" </dev/null || exit 3; fi

# A search term (ytsearchN:words) or a playlist URL is expanded into its videos first, so each video is fetched (and retried) on its own with a pause
# between, instead of one burst (2026-11-21: a whole playlist in one go got 429 at once).
urls=(); LIST=""
for u in "$@"; do
  if [[ "$u" == @* ]]; then
    LIST=1; inDrive=" $({ ls -1 2>/dev/null; [[ -n "$NODRIVE" ]] || rclone lsf "${REMOTE}$DEST" </dev/null 2>/dev/null; } | sed -n 's/^\(.\{11\}\)\..*vtt$/\1/p' | sort -u | tr '\n' ' ')$(cat nocap.txt 2>/dev/null | tr '\n' ' ')"
    # The network drops for a moment now and then. On 28 Dec 2026 one such moment gave "List: 0 videos" and a wait of 20 minutes: so ask up to five
    # times, then use the list of the last run, and never call an unread list an empty one.
    lf="list_$(printf %s "$u" | md5sum | cut -c1-10).tsv"
    for w in 10 20 40 60 0; do
      curl -fsSL --max-time 60 "https://raw.githubusercontent.com/mkmk749278/CAIIB/main/${u#@}" -o "$lf.new" 2>/dev/null && [[ -s "$lf.new" ]] && { mv "$lf.new" "$lf"; break; }
      [[ $w -gt 0 ]] && sleep "$w"
    done
    [[ -s "$lf" ]] || { echo "No internet just now, so the list could not be read. The same job comes back by itself." >&2; exit 75; }
    mapfile -t ids < <(grep -v '^#' "$lf" | cut -f1)
    # A line "ytsearch12:words" in a list: the phone searches (YouTube refuses many searches from the cloud, 2026-12-28), once, and keeps the answer.
    # Only videos of 5 to 120 minutes, none that reads out a paper's questions. The titles found go to Drive too (found_*.tsv).
    want=(); news=0; SEARCHLEFT=""
    for id in "${ids[@]}"; do
      [[ "$id" == ytsearch* ]] || { want+=("$id"); continue; }
      f="found_$(printf %s "$id" | md5sum | cut -c1-10).tsv"
      if [[ ! -s "$f" ]]; then
        [[ -z "${MAX:-}" || $news -lt 6 ]] || { SEARCHLEFT=1; continue; }   # the worker's slice: six searches, then captions; it comes back
        news=$((news + 1))
        yt-dlp --js-runtimes node --flat-playlist --no-warnings -q --print "%(id)s	%(duration)s	%(view_count)s	%(channel)s	%(title)s" "$id" </dev/null > "$f.new" 2>/dev/null
        [[ -s "$f.new" ]] && mv "$f.new" "$f" || { rm -f "$f.new"; echo "   no answer to the search '${id#*:}', next time again"; SEARCHLEFT=1; sleep 20; continue; }
        [[ -n "$NODRIVE" ]] || rclone copyto "$f" "${REMOTE}$DEST/$f" </dev/null 2>/dev/null
        sleep 10
      fi
      while IFS= read -r x; do [[ " ${want[*]-} " == *" $x "* ]] || want+=("$x"); done < <(awk -F'\t' '$2>=300 && $2<=7200 && tolower($5) !~ /memory.?based|paper solution|question paper|actual paper|answer key|paper review|admit card|vacanc/ {print $1}' "$f")
    done
    ids=(${want[@]+"${want[@]}"})
    for id in "${ids[@]}"; do [[ -z "$id" || "$inDrive" == *" $id "* ]] || urls+=("https://youtu.be/$id"); done
    echo "List: ${#ids[@]} videos, ${#urls[@]} still to fetch"
    [[ ${#ids[@]} -gt 0 && ${#urls[@]} -eq 0 && -z "${SEARCHLEFT:-}" ]] && { [[ -z "$NODRIVE" ]] || { echo "All captions are on this phone. Tell Claude."; exit 0; }; echo "All done already. Tell Claude: the captions are in Drive, CAIIB/$DEST."; exit 0; }
  elif [[ "$u" == ytsearch* ]]; then
    # A search ("ytsearch30:CAIIB BFM memory based questions"): its videos, newest first, without repeats.
    mapfile -t ids < <(yt-dlp --js-runtimes node --flat-playlist --no-warnings -q --print "%(id)s" "$u")
    echo "Search '${u#*:}': ${#ids[@]} videos"
    for id in "${ids[@]}"; do [[ " ${urls[*]-} " == *"youtu.be/$id "* ]] || urls+=("https://youtu.be/$id"); done
  elif [[ "$u" == *list=* ]]; then
    mapfile -t ids < <(yt-dlp --js-runtimes node --flat-playlist --no-warnings -q --print "%(id)s" "$u")
    echo "Playlist: ${#ids[@]} videos"
    for id in "${ids[@]}"; do urls+=("https://youtu.be/$id"); done
  else urls+=("$u"); fi
done
# MAX=10 (the studio worker's fetch_captions job): only that many this time; exit 75 = more left, the worker comes back for them.
MORE=""; if [[ -n "$LIST" && -n "${MAX:-}" && ${#urls[@]} -gt $MAX ]]; then urls=("${urls[@]:0:MAX}"); MORE=1; fi
[[ -z "${SEARCHLEFT:-}" || -z "${MAX:-}" ]] || MORE=1
set -- "${urls[@]}"
[[ $# -ge 1 ]] || { echo "no videos found" >&2; exit 2; }

# YouTube answers "429 Too Many Requests" when captions are asked for quickly (2026-11-20: 9 of 15 failed), so wait
# between videos and retry a failure once after two minutes. Only the ORIGINAL-language track ("<lang>-orig": English
# for English classes, Hindi for Hindi ones), never YouTube's machine translation into English: the translated track
# is what YouTube throttles hardest (2026-11-21), and we translate Hindi ourselves in the session.
# In list mode a video counts only when a caption file arrived, and each one goes to Drive at once.
command -v termux-wake-lock >/dev/null && termux-wake-lock
# YouTube auto-dubs some videos into ~20 languages and each dub has its own "-orig" track (2026-12-22: 21 files and two
# minutes per video), so ask for Hindi and English only, and for the rest only when a video has neither.
subs() { yt-dlp --js-runtimes node --skip-download --write-auto-subs --write-subs --sub-langs "$2" --sub-format vtt \
            --no-warnings -q --sleep-requests 2 --sleep-subtitles 5 -o "%(id)s.%(ext)s" "$1" </dev/null; }
raw() {
  local id="${1##*/}"; id="${id#watch?v=}"; id="${id%%[&?]*}"
  subs "$1" "hi-orig,en-orig" || return 1
  compgen -G "./$id*.vtt" >/dev/null || subs "$1" ".*-orig"
}
nocap=()
fetch() {
  raw "$1" || return 1
  [[ -n "$LIST" ]] || return 0
  local id="${1##*/}"
  if compgen -G "./$id*.vtt" >/dev/null; then
    [[ -z "$NODRIVE" ]] || { echo "   saved on this phone"; return 0; }
    rclone copy --include "$id*.vtt" . "${REMOTE}$DEST" </dev/null && return 0
    # The phone loses its network for a minute now and then (2026-12-23: a whole job failed on one DNS error), so wait up
    # to about 20 minutes for Drive to come back before giving up.
    local w
    for w in 30 60 120 240 300 450; do
      drive_ok && break
      echo "   no connection to Google Drive, trying again in $w seconds"; sleep "$w"
    done
    drive_ok || { echo "Google Drive stopped working. The captions so far are safe on this phone. Run the same line again." >&2; exit 3; }
    rclone copy --include "$id*.vtt" . "${REMOTE}$DEST" </dev/null && return 0
    return 1
  else nocap+=("$id"); [[ -z "${MAX:-}" ]] || echo "$id" >> nocap.txt; echo "   no captions on this video"; fi
}
bad=0
ok=0; n=0; failed=()
for url in "$@"; do
  n=$((n + 1)); echo "== $n $url"
  if fetch "$url"; then ok=$((ok + 1)); bad=0; else failed+=("$url"); bad=$((bad + 1)); echo "   busy, will retry" >&2; fi
  # Five refusals in a row = YouTube is throttling this connection: rest ten minutes instead of making it worse.
  if [[ $bad -ge 5 ]]; then echo "YouTube is busy; resting 10 minutes…"; sleep 600; bad=0; fi
  sleep 25
done
if [[ ${#failed[@]} -gt 0 ]]; then
  echo "Waiting 2 minutes, then retrying ${#failed[@]} video(s)…"; sleep 120
  still=()
  for url in "${failed[@]}"; do
    echo "== retry $url"
    if fetch "$url"; then ok=$((ok + 1)); else still+=("$url"); fi
    sleep 45
  done
  [[ ${#still[@]} -gt 0 ]] && echo "Still failed (send these to Claude, or run again later or on Wi-Fi): ${still[*]}" >&2
fi
[[ -n "$LIST" ]] || yt-dlp --js-runtimes node --skip-download --no-warnings -q --print "%(id)s,%(channel)s,%(duration)s,%(title)s" "$@" \
  > captions_index.csv 2>/dev/null || true
[[ ${#nocap[@]} -gt 0 ]] && echo "No captions: ${nocap[*]}"
[[ -z "$NODRIVE" ]] || { echo "$ok of $n fetched and saved on this phone. Tell Claude."; exit 0; }
echo "$ok of $n fetched. Uploading to Drive: CAIIB/$DEST/"
rclone copy --include "*.vtt" --include "captions_index.csv" . "${REMOTE}$DEST" && {
  echo "Done. Tell Claude: captions are in Drive, CAIIB/$DEST ($ok videos)."
  rclone ls "${REMOTE}$DEST" | tail -5
  # nothing at all arrived: stop as failed instead of coming back for ever
  if [[ -n "$MORE" ]]; then [[ $ok -gt 0 ]] && exit 75; exit 1; fi
}
