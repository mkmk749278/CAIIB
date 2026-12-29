#!/data/data/com.termux/files/usr/bin/bash
# Studio worker v3: the owner's phone runs jobs from Drive Studio-Queue/pending/ for every project (v2: 2026-12-04; v3: 2026-12-22, docs/PLAYBOOK.md §8).
# Two lanes run side by side: "quick" (messages, workflow starts, ping) and "heavy" (one download at a time; caption lists give way to everything else).
# A job is claimed by moving it pending/ -> running/, then done/ or failed/. Projects and their Drive places: ~/.studio_worker/routes.tsv (private, from Drive).
# Install or update: tools/phone/install_worker.sh. Commands: studio start | status (plain words) | log (technical) | retry | stop | restart
# Any project's session can see the phone without asking the owner: Drive Studio-Queue/worker/status.txt, new every 2 minutes (old time = phone offline
# or stopped), and can free a stuck download lane with a job {"action":"restart_heavy"}, or renew this worker from main with {"action":"update_worker"} (2026-12-24).
set -uo pipefail

GH_OWNER="mkmk749278"
QUEUE="creator,root_folder_id=${STUDIO_QUEUE_ID:-1ZCYM-FJBtC7UBVg46yzmpuk6kK8EdLPt}:"
WORK="$HOME/.studio_worker"
DAEMON_LOG="$WORK/daemon.log"
ROUTES="$WORK/routes.tsv"
QUICK_SEC=${QUICK_SEC:-20}; HEAVY_SEC=${HEAVY_SEC:-60}; DOWN_SEC=${DOWN_SEC:-300}
NOTIFY_COOLDOWN=${NOTIFY_COOLDOWN:-300}
RETRY_STEP=${RETRY_STEP:-15}
HEAVY_QUIET=${HEAVY_QUIET:-1200}; HEAVY_JOB_MAX=${HEAVY_JOB_MAX:-14400}
RCLONE_FLAGS=(--retries 10 --low-level-retries 20 --retries-sleep 10s --contimeout 30s)
mkdir -p "$WORK/inbox" "$WORK/logs"
LANE=main; LOST=""

say() { echo "[$(date '+%Y-%m-%d %H:%M:%S')] [$LANE] $*"; }

notify_phone() {
  local title="$1"
  local content="$2"
  local nid="${3:-studio-worker}"
  if command -v termux-notification >/dev/null 2>&1; then
    timeout 5 termux-notification --id "$nid" --title "$title" --content "$content" --priority default >/dev/null 2>&1 || true
  fi
}

wait_for_net() {
  local down_since=0
  while ! curl -sI --max-time 5 https://www.google.com/generate_204 >/dev/null 2>&1; do
    if [ "$down_since" -eq 0 ]; then
      down_since=$(date +%s)
      echo "[$(date '+%Y-%m-%d %H:%M:%S')] [$LANE] [NET] Offline — waiting for Wi-Fi/5G..."
    fi
    sleep 15
  done
  if [ "$down_since" -gt 0 ]; then
    local elapsed=$(( $(date +%s) - down_since ))
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] [$LANE] [NET] Back online after ${elapsed}s."
  fi
}

run_with_retry() {
  local max_attempts=5
  local attempt=1
  while [ "$attempt" -le "$max_attempts" ]; do
    wait_for_net
    echo "[$(date '+%H:%M:%S')] [RUN] Attempt $attempt/$max_attempts..."
    if "$@"; then
      return 0
    fi
    echo "[$(date '+%H:%M:%S')] [WARN] Attempt $attempt failed (network/upload hiccup)."
    if tail -n 12 "${LOG_FILE:-/dev/null}" 2>/dev/null | grep -q "Too Many Requests"; then echo "YouTube is busy; asking again now makes it worse."; return 1; fi
    if tail -n 12 "${LOG_FILE:-/dev/null}" 2>/dev/null | grep -q "NO SIGN-IN INSIDE A JOB\|Google Drive did not answer"; then echo "A Google Drive problem, not the network; no quick retry."; return 1; fi
    if [ "$attempt" -lt "$max_attempts" ]; then
      local wait_s=$((attempt * RETRY_STEP))
      echo "[$(date '+%H:%M:%S')] [WAIT] Retrying in ${wait_s}s..."
      sleep "$wait_s"
    fi
    attempt=$((attempt + 1))
  done
  return 1
}

fetch_repo_script() {
  local repo="$1"
  local path="$2"
  local out="$3"
  if gh auth status >/dev/null 2>&1; then
    gh api "repos/${GH_OWNER}/${repo}/contents/${path}" --jq '.content' | tr -d '\n' | base64 -d > "$out"
  else
    curl -fsSL "https://raw.githubusercontent.com/${GH_OWNER}/${repo}/main/${path}" -o "$out"
  fi
}

# route <repo> <column>: 2 results folder, 3 fetch_media target prefix, 4 voice folder, 5 the project's fetch script. "-" = not offered. {} = the job's slug.
route() { awk -F'\t' -v r="$1" -v c="$2" -v s="$SLUG" '$1==r {v=$c; gsub(/[{][}]/, s, v); if (v!="-") print v; exit}' "$ROUTES"; }
known_repo() { awk -F'\t' -v r="$1" '$1==r {f=1} END {exit !f}' "$ROUTES"; }

# Gemini writes the wake-ups by hand, and 35 of the first 50 failed jobs were good news thrown away for a spelling slip ("app_review", "type" for
# "action", "mkmk749278/CAIIB"). So a job is tidied first (2026-12-24). The checks after it stay as strict as before: a job that names no project is still
# refused, never guessed (one project's text must not land in another), and a download keeps its slug as written, because that names a folder.
tidy_job() {
  jq --arg file "$(basename "$1")" '
    def first_text(ks): . as $o | [ks[] | $o[.] | select(type=="string" and . != "")][0];
    def known: ["ping","restart_heavy","update_worker","fetch_media","fetch_captions","fetch_transcript","fetch_clip","upload_vo","notify_claude","gh_workflow","gemini_alert"];
    (([.action, .type, .job_type, .job] | map(select(type=="string" and (. as $x | known | index($x))))[0])
      // (if .action == "comment" then "notify_claude" else null end)
      // (if .action == null then (known | map(select(. as $k | $file | endswith("_" + $k + ".json"))) | .[0]) else null end)
      // .action // "") as $a
    | .action = $a
    | .repo = ((first_text(["repo","project"]) // "") | sub("^.*/"; ""))
    | if $a == "notify_claude" then
        .slug = ((first_text(["slug","name","job"]) // ($file | sub("^[0-9]{8}_[0-9]{4}_"; "") | sub("(_notify_claude)?\\.json$"; ""))) | ascii_downcase | gsub("[^a-z0-9]+"; "-") | gsub("^-|-$"; ""))
        | .issue = ((.issue // "") | tostring | gsub("[^0-9]"; ""))
        | .task_type = (first_text(["task_type","task"]) // "review")
        | .verdict = (first_text(["verdict","status"]) // "DONE")
        | .doc_url = (first_text(["doc_url","from_gemini_url","from_gemini_doc","report_url","handoff_doc"]) // (if (.doc_id|type)=="string" then "https://docs.google.com/document/d/" + .doc_id else "" end))
        | .summary = (first_text(["summary","notes","note","message","body"]) // "")
      else . end' "$1" > "$1.new" 2>/dev/null && [ -s "$1.new" ] && mv "$1.new" "$1" || rm -f "$1.new"
}

lane_of() { case "$1" in fetch_*|upload_vo) echo heavy;; *) echo quick;; esac; }

# Each lane reads its own copy of the Drive settings, so two rclones never write one file at the same moment (a lost sign-in on 2026-12-22 stopped every project).
use_conf() {
  local main; main=$(unset RCLONE_CONFIG; rclone config file </dev/null | tail -1)
  local mine="$WORK/rclone_$LANE.conf"
  if [ ! -f "$mine" ] || [ "$main" -nt "$mine" ]; then (umask 077; cp "$main" "$mine"); one_signin "$mine"; fi
  export RCLONE_CONFIG="$mine"
}

# One Google sign-in for every project (2026-12-26). Two projects' scripts kept sign-ins of their own ("moe", "bob"); one expired unseen, and finished
# downloads could not go up while "creator" worked all along. In this lane's copy every other Drive remote gets creator's sign-in and keeps its folder,
# so an old script works too. The phone's own rclone settings are never touched.
one_signin() {
  python3 - "$1" <<'PY' || say "could not share the Drive sign-in with the other remotes"
import configparser, os, sys
p = sys.argv[1]; c = configparser.RawConfigParser(delimiters=("=",)); c.optionxform = str; c.read(p, encoding="utf-8")
if c.has_section("creator") and "refresh_token" in c.get("creator", "token", fallback=""):
    for r in c.sections():
        if r == "creator" or c.get(r, "type", fallback="") != "drive": continue
        for k in ("client_id", "client_secret", "token"):
            v = c.get("creator", k, fallback="")
            if v: c.set(r, k, v)
            else: c.remove_option(r, k)
    with open(os.open(p + ".new", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as h: c.write(h)
    os.replace(p + ".new", p)
PY
}

# A project's script runs with nobody at the screen: a sign-in page there froze the download lane twice (24 and 25 Dec 2026). So inside a job "rclone"
# refuses to open one, and the script's input is empty.
project_script() {
  local real; real=$(command -v rclone); mkdir -p "$WORK/bin"
  cat > "$WORK/bin/rclone.$LANE" <<EOF
#!$(command -v bash)
case "\${1:-} \${2:-}" in "config reconnect"|"config create"|"config update"|"authorize "*) echo "NO SIGN-IN INSIDE A JOB: use the remote creator." >&2; exit 3;; esac
exec "$real" "\$@"
EOF
  chmod +x "$WORK/bin/rclone.$LANE" && mv "$WORK/bin/rclone.$LANE" "$WORK/bin/rclone"
  logged env PATH="$WORK/bin:$PATH" STUDIO_WORKER=1 "$@" </dev/null
}

# Projects and folders come fresh from Drive every 10 minutes: a new project needs no line from the owner. A broken file never replaces a good one.
sync_routes() {
  local now; now=$(date +%s); [ $((now - ${ROUTES_LAST:-0})) -ge "${ROUTES_SEC:-600}" ] || return 0
  ROUTES_LAST=$now
  timeout 60 rclone copyto "${QUEUE}worker/routes.tsv" "$ROUTES.new" --retries 1 </dev/null 2>/dev/null || return 0
  if awk -F'\t' '/^#/ || /^[[:space:]]*$/ {next} NF<2 {bad=1} {n++} END {exit !(n && !bad)}' "$ROUTES.new"; then
    cmp -s "$ROUTES.new" "$ROUTES" && rm -f "$ROUTES.new" || { mv "$ROUTES.new" "$ROUTES"; say "Project list renewed from Drive."; }
  else rm -f "$ROUTES.new"; say "The project list in Drive is broken; keeping the old one."; fi
}

drive_ok() { timeout 120 rclone lsf "${QUEUE}pending" --max-depth 1 --retries 1 --contimeout 20s </dev/null >/dev/null 2>"$WORK/drive_err_$LANE"; }

# Drive is tested before every round. When it refuses, the phone says so once and the lane waits; it never goes on as if the queue were empty.
check_drive() {
  use_conf; wait_for_net
  if drive_ok; then
    if [ -f "$WORK/drive_down" ] && [ "$LANE" = quick ]; then rm -f "$WORK/drive_down"; say "Drive is back."; notify_phone "Studio: Drive is back" "Jobs are running again." studio-drive; fi
    return 0
  fi
  wait_for_net
  # An unfinished sign-in wipes the login from this lane's copy of the settings while the main one is fine: take the main one again (2026-12-24).
  local main; main=$(unset RCLONE_CONFIG; timeout 20 rclone config file </dev/null | tail -1)
  if [ -s "$main" ] && ! cmp -s "$main" "$RCLONE_CONFIG"; then
    (umask 077; cp "$main" "$RCLONE_CONFIG"); one_signin "$RCLONE_CONFIG"; if drive_ok; then say "Drive login of this lane repaired from the main one."; return 0; fi
  fi
  say "Drive does not answer this lane; next try in $((DOWN_SEC / 60)) minutes. $(tail -c 160 "$WORK/drive_err_$LANE" | tr '\n' ' ')"
  if [ "$LANE" = quick ] && [ ! -f "$WORK/drive_down" ]; then
    # one failure can be the network: test again before calling the owner
    sleep "$RETRY_STEP"; drive_ok && return 0
    touch "$WORK/drive_down"; say "Drive refuses: $(tail -c 200 "$WORK/drive_err_quick")"
    notify_phone "Studio STOPPED: Google Drive sign-in" "Jobs of every project are waiting. Tell Claude: Drive sign-in lost." studio-drive
  fi
  return 1
}


reject() { echo "REJECTED: $*" | tee -a "$LOG_FILE"; STATUS=failed; }
field() { jq -r "$1" "$LOCAL_JOB"; }
logged() { "$@" 2>&1 | tee -a "$LOG_FILE"; return "${PIPESTATUS[0]}"; }
safe_urls() {  # fills SAFE_URLS or rejects the job
  local u; SAFE_URLS=()
  while IFS= read -r u; do
    if [[ "$u" =~ ^https://[^[:space:]\;|\&\$\`]+$ ]]; then SAFE_URLS+=("$u"); else reject "URL $u"; return 1; fi
  done < <(field '.urls[]?')
  [ "${#SAFE_URLS[@]}" -gt 0 ] || { reject "no URLs"; return 1; }
}

run_action() {  # the job itself; sets STATUS: done, failed, or again (goes back to pending/)
  STATUS=done
  if [[ "$ACTION" != ping && "$ACTION" != restart_heavy && "$ACTION" != update_worker ]]; then
    known_repo "$REPO" || { reject "unknown repo '$REPO'"; return; }
    [[ "$ACTION" == gh_workflow || "$ACTION" == gemini_alert || "$SLUG" =~ ^[a-z0-9-]+$ ]] || { reject "invalid slug '$SLUG'"; return; }
  fi
  case "$ACTION" in
    ping)
      {
        echo "STATUS=ONLINE"; echo "VERSION=v3.3"
        echo "REMOTES=$(rclone listremotes </dev/null | tr '\n' ' ')"
        echo "YT_DLP=$(yt-dlp --version 2>/dev/null || echo missing)"
        echo "GH_AUTH=$(gh auth status >/dev/null 2>&1 && echo OK || echo NOT_LOGGED_IN)"
        echo "TERMUX_API=$(command -v termux-notification >/dev/null 2>&1 && echo OK || echo MISSING)"
        df -h "$HOME" | tail -n 1
      } | tee -a "$LOG_FILE" ;;

    gemini_alert)  # the pool: a Gemini is silent, often because its screen waits for the owner's "Allow". Only numbers and a known project from the job.
      local g mins; g=$(field '.gemini // ""'); mins=$(field '.minutes // 0')
      [[ "$g" =~ ^[1-9]$ && "$mins" =~ ^[0-9]{1,4}$ ]] || { reject "gemini alert"; return; }
      # the phone's own page shows only who still owes an answer (28 Dec 2026: "Gemini 2 is waiting" stood there although it had just answered)
      if [ "$mins" = 0 ]; then rm -f "$WORK/gem_$g"; else echo $(( $(date +%s) - mins * 60 )) > "$WORK/gem_$g"; fi
      if [ "$mins" = 0 ]; then timeout 5 termux-notification-remove "gemini-$g" >/dev/null 2>&1; echo "Gemini $g answered." | tee -a "$LOG_FILE"
      else echo "Gemini $g silent for $mins minutes." | tee -a "$LOG_FILE"
        timeout 5 termux-notification --id "gemini-$g" --title "Gemini $g is waiting" --content "$REPO: no answer for $mins minutes. Open Gemini $g and check if it asks for Allow." \
          --priority high --action "am start -a android.intent.action.VIEW -d https://gemini.google.com/app" >/dev/null 2>&1; fi; true ;;

    restart_heavy)  # a session frees a stuck download lane; its job goes back to the queue
      revive_heavy now 2>&1 | tee -a "$LOG_FILE" ;;

    update_worker)  # this worker, new from CAIIB main (only main: no other place can be named); starts when this job is filed, in its own process group
      fetch_repo_script CAIIB tools/phone/install_worker.sh "$WORK/install.sh" && bash -n "$WORK/install.sh" && grep -q "Install or update the studio worker" "$WORK/install.sh" \
        || { reject "installer not readable"; return; }
      (sleep "${UPDATE_WAIT:-30}"; exec setsid bash "$WORK/install.sh" main) </dev/null > "$WORK/update.log" 2>&1 9>&- &
      disown; echo "Update starts in ${UPDATE_WAIT:-30} seconds." | tee -a "$LOG_FILE" ;;

    fetch_media)
      local script target tmp; script=$(route "$REPO" 5); target=$(route "$REPO" 3); tmp="$WORK/fetch_${REPO}.sh"
      [ -n "$script" ] && [ -n "$target" ] || { reject "fetch_media not offered for $REPO"; return; }
      safe_urls || return
      do_fetch() { fetch_repo_script "$REPO" "$script" "$tmp" && project_script bash "$tmp" "$target" "${SAFE_URLS[@]}"; }
      run_with_retry do_fetch || STATUS=failed ;;

    fetch_captions)  # a list file in the project's repo, a slice at a time: {"list": "research/x/videos.tsv", "dest": "<Drive folder>"}
      local script list dest tmp rc; script=$(route "$REPO" 6); list=$(field '.list // ""'); dest=$(field '.dest // ""'); tmp="$WORK/caps_${REPO}.sh"
      [ -n "$script" ] || { reject "fetch_captions not offered for $REPO"; return; }
      [[ "$list" =~ ^[A-Za-z0-9._/-]+$ && "$dest" =~ ^[A-Za-z0-9._/-]+$ && "$list$dest" != *..* ]] || { reject "list or dest"; return; }
      fetch_repo_script "$REPO" "$script" "$tmp" && project_script MAX="${CAPTIONS_SLICE:-10}" bash "$tmp" "$dest" "@$list"; rc=$?
      case $rc in 0) ;; 75) STATUS=again;; *) STATUS=failed;; esac ;;

    fetch_transcript)
      local dir dest; dir=$(mktemp -d "$WORK/tmp_subs.XXXXXX") || { STATUS=failed; return; }; dest="$(route "$REPO" 2)/transcripts/"
      safe_urls || return
      do_subs() {
        logged yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs "en-orig,en,hi-orig" --sleep-subtitles 5 --convert-subs srt --no-playlist --no-progress \
          -o "$dir/%(id)s_%(title).60B.%(ext)s" "${SAFE_URLS[@]}" || return 1
        logged rclone copy "$dir" "$dest" "${RCLONE_FLAGS[@]}" --include "*.srt" --include "*.vtt"
      }
      run_with_retry do_subs || STATUS=failed
      rm -r "${dir:?}" ;;

    fetch_clip)
      local url name s dir dest secs=(); url=$(field '.url // ""'); name=$(field '.name // "clip"'); dest="$(route "$REPO" 2)/clips/"
      [[ "$url" =~ ^https://[^[:space:]\;|\&\$\`]+$ ]] || { reject "URL $url"; return; }
      [[ "$name" =~ ^[A-Za-z0-9._-]+$ ]] || { reject "name $name"; return; }
      while IFS= read -r s; do
        [[ "$s" =~ ^[0-9:]+-[0-9:]+$ ]] || { reject "section $s"; return; }
        secs+=(--download-sections "*$s")
      done < <(field '.sections[]?')
      [ "${#secs[@]}" -gt 0 ] || { reject "sections array is empty"; return; }
      dir=$(mktemp -d "$WORK/tmp_clips.XXXXXX") || { STATUS=failed; return; }
      do_clip() {
        logged yt-dlp --no-playlist --no-progress -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080][ext=mp4]/b" --merge-output-format mp4 --force-keyframes-at-cuts \
          "${secs[@]}" -o "$dir/${name}_%(section_start)s-%(section_end)s.%(ext)s" "$url" || return 1
        logged rclone copy "$dir" "$dest" "${RCLONE_FLAGS[@]}"
      }
      run_with_retry do_clip || STATUS=failed
      rm -r "${dir:?}" ;;

    upload_vo)
      local dest; dest=$(route "$REPO" 4); [ -n "$dest" ] || { reject "upload_vo not offered for $REPO"; return; }
      do_vo() { logged rclone copy "${DOWNLOADS:-/sdcard/Download}" "$dest" "${RCLONE_FLAGS[@]}" --include "${SLUG}*vo*.mp3" --include "${SLUG}*take*.mp3"; }
      run_with_retry do_vo || STATUS=failed ;;

    notify_claude)
      local issue task verdict doc summary body title; issue=$(field '.issue // ""'); task=$(field '.task_type // "review"'); verdict=$(field '.verdict // "DONE"')
      doc=$(field '.doc_url // ""'); summary=$(field '.summary // ""'); title="[STUDIO-BRIDGE] ${SLUG}"
      body=$(printf "@claude [GEMINI-RESULT] %s %s %s\n\n- **Verdict:** %s\n- **Drive Reply:** %s\n- **Summary:** %s\n\nPull \`from_gemini\` from Drive and proceed to the next step (stop at Owner Gates as usual)." \
        "$REPO" "$SLUG" "$task" "$verdict" "$doc" "$summary")
      do_notify() {
        [ -n "$issue" ] || issue=$(gh issue list -R "$GH_OWNER/$REPO" --search "in:title \"$title\"" --state open --json number --jq '.[0].number // ""')
        if [ -z "$issue" ]; then
          issue=$(gh issue create -R "$GH_OWNER/$REPO" --title "$title" --body "Automated studio handoff bridge for \`$SLUG\`.") || return 1
          issue="${issue##*/}"
        fi
        logged gh issue comment "$issue" -R "$GH_OWNER/$REPO" --body "$body"
      }
      if run_with_retry do_notify; then date +%s > "$WORK/last_notify_$REPO"; else STATUS=failed; fi ;;

    gh_workflow)  # started here, then watched beside the lane, so a long render never holds up a message
      local wf ref watch k v args=() run; wf=$(field '.workflow // ""'); ref=$(field '.ref // "main"'); watch=$(field 'if has("watch") then (.watch|tostring) else "true" end')
      [[ "$wf" =~ ^[A-Za-z0-9._-]+\.(yml|yaml)$ ]] || { reject "workflow '$wf'"; return; }
      [[ "$ref" =~ ^[A-Za-z0-9._/-]+$ ]] || { reject "ref '$ref'"; return; }
      while IFS='=' read -r k v; do [ -n "$k" ] && args+=(-f "$k=$v"); done < <(field '(.inputs // {}) | to_entries[] | "\(.key)=\(.value)"')
      do_wf() { logged gh workflow run "$wf" -R "$GH_OWNER/$REPO" --ref "$ref" "${args[@]}"; }
      run_with_retry do_wf || { STATUS=failed; return; }
      [ "$watch" = true ] || return
      sleep "${WF_WAIT:-8}"
      run=$(gh run list -R "$GH_OWNER/$REPO" --workflow "$wf" --limit 1 --json databaseId --jq '.[0].databaseId // ""')
      [ -n "$run" ] || return
      echo "Watching GitHub Actions run #$run" | tee -a "$LOG_FILE"
      if ! gh run watch "$run" -R "$GH_OWNER/$REPO" --exit-status >> "$LOG_FILE" 2>&1; then
        { echo "--- Failed run, last lines ---"; gh run view "$run" -R "$GH_OWNER/$REPO" --log-failed 2>&1 | tail -n 80; } >> "$LOG_FILE"
        STATUS=failed
      fi ;;

    *) reject "action '$ACTION' not in allowlist" ;;
  esac
}

# A download that failed without being rejected comes back by itself, 20, 60 and 180 minutes later; after that it is really failed (2026-12-24).
come_back() {
  local n waits=(${BACK_MIN:-20 60 180}); [[ $STATUS == failed && $ACTION == fetch_* ]] || return 0
  grep -q "^REJECTED" "$LOG_FILE" && return 0
  # Drive itself is away: the job waits for it and loses none of its tries
  if ! drive_ok; then echo "Google Drive is away; this job waits for it." | tee -a "$LOG_FILE"; STATUS=again; return 0; fi
  mkdir -p "$WORK/later"; n=$(sed -n 1p "$WORK/later/$JOB" 2>/dev/null || echo 0); n=${n:-0}
  if [ "$n" -ge "${#waits[@]}" ]; then rm -f "$WORK/later/$JOB"; return 0; fi
  printf '%s\n%s\n' $((n + 1)) $(( $(date +%s) + waits[n] * 60 )) > "$WORK/later/$JOB"
  echo "Trying this job again in ${waits[n]} minutes (time $((n + 1)) of ${#waits[@]})." | tee -a "$LOG_FILE"; STATUS=again
}
waiting() { [ -f "$WORK/later/$1" ] && [ "$(date +%s)" -lt "$(sed -n 2p "$WORK/later/$1")" ]; }

finish() {  # log up, job out of running/
  if [ "$ACTION" = fetch_captions ]; then  # total and what is left after this slice
    awk -v now="$(date +%s)" '/^List: [1-9]/ {t=$2; l=$4} /^[0-9]+ of [0-9]+ fetched/ {g=$3} END {if (t) {l-=g; print t, (l<0?0:l), now}}' "$LOG_FILE" > "$WORK/caps.new" 2>/dev/null
    [ -s "$WORK/caps.new" ] && mv "$WORK/caps.new" "$WORK/caps.txt" || rm -f "$WORK/caps.new"
  fi
  come_back
  [ "$STATUS" = done ] && rm -f "$WORK/later/$JOB"
  if [ "$STATUS" = failed ]; then
    echo "$(TZ=IST-5:30 date '+%d %b %I:%M %p') IST  $JOB: $(grep -E 'REJECTED|ERROR|rror:|HTTP [45]' "$LOG_FILE" | tail -1 | cut -c1-170)" >> "$WORK/failures.txt"
    tail -n 30 "$WORK/failures.txt" > "$WORK/failures.new" && mv "$WORK/failures.new" "$WORK/failures.txt"
  fi
  wait_for_net
  timeout 600 rclone copyto "$LOG_FILE" "${QUEUE}logs/${JOB%.json}.log" "${RCLONE_FLAGS[@]}" </dev/null 2>/dev/null
  local to=$STATUS; [ "$STATUS" = again ] && to=pending
  timeout 600 rclone moveto "${QUEUE}running/$JOB" "${QUEUE}$to/$JOB" "${RCLONE_FLAGS[@]}" </dev/null 2>/dev/null || { say "could not move $JOB to $to/"; LOST=1; }
  say "Finished $JOB -> $STATUS"
  [ "$ACTION" = gemini_alert ] || case $STATUS in
    done) notify_phone "Studio OK: $ACTION" "${REPO:+$REPO }${SLUG:-$JOB} finished cleanly." "studio-$JOB" ;;
    failed) notify_phone "Studio FAILED: $ACTION" "${REPO:+$REPO }${SLUG:-$JOB}: tap Termux or check Drive logs." "studio-$JOB" ;;
  esac
}

one_job() {
  touch "$WORK/beat_$LANE"
  if [ "$LANE" = heavy ]; then touch "$WORK/beat_heavy"; echo "$ACTION" > "$WORK/busy_heavy"; echo "$LOG_FILE" > "$WORK/busy_log"; fi
  run_action; finish
  if [ "$LANE" = heavy ]; then rm -f "$WORK/busy_heavy"; touch "$WORK/beat_heavy"; fi
}

round() {  # one look at the queue: this lane's jobs, oldest first, caption lists last
  local f last now in mine=() late=(); in=$(mktemp -d "$WORK/inbox/$LANE.XXXXXX") || return 1
  timeout 300 rclone copy "${QUEUE}pending" "$in" --include "*.json" --max-depth 1 --retries 2 </dev/null 2>/dev/null
  for f in "$in"/*.json; do
    [ -f "$f" ] || continue
    tidy_job "$f"; waiting "$(basename "$f")" && continue
    ACTION=$(jq -r '.action // ""' "$f" 2>/dev/null); [ "$(lane_of "$ACTION")" = "$LANE" ] || continue
    if [ "$ACTION" = fetch_captions ]; then late+=("$f"); else mine+=("$f"); fi
  done
  for f in "${mine[@]}" "${late[@]}"; do
    LOCAL_JOB="$f"; JOB=$(basename "$f"); LOG_FILE="$WORK/logs/${JOB%.json}.log"
    ACTION=$(field '.action // ""'); REPO=$(field '.repo // ""'); SLUG=$(field '.slug // ""')
    if [ "$ACTION" = notify_claude ] && [[ "$REPO" =~ ^[A-Za-z0-9._-]+$ ]]; then
      # two wake-ups for one project stay NOTIFY_COOLDOWN apart; the second one waits its turn (v2 marked it done without sending it)
      now=$(date +%s); last=$(cat "$WORK/last_notify_$REPO" 2>/dev/null || echo 0)
      (( now - last < NOTIFY_COOLDOWN )) && continue
    fi
    timeout 300 rclone moveto "${QUEUE}pending/$JOB" "${QUEUE}running/$JOB" --retries 3 </dev/null 2>/dev/null || { say "could not claim $JOB"; continue; }
    : > "$LOG_FILE"; say "Starting $JOB" | tee -a "$LOG_FILE"
    if [ "$ACTION" = gh_workflow ]; then
      # its own copy of the job file and shell: the lane goes on
      cp "$LOCAL_JOB" "$WORK/inbox/$JOB"; ( LOCAL_JOB="$WORK/inbox/$JOB"; one_job ) &
    else one_job; fi
    # after a caption slice, look at the queue again: a film job may have arrived
    [ "$ACTION" = fetch_captions ] && break
  done
  rm -r "${in:?}"
}

# Jobs left in running/ by a stop or a dead phone go back to the queue. A workflow start is never repeated: it may have run (a second render).
recover() {
  local d f j a to; d=$(mktemp -d "$WORK/inbox/recover.XXXXXX") || return 1
  timeout 300 rclone copy "${QUEUE}running" "$d" --include "*.json" --retries 2 </dev/null 2>/dev/null
  for f in "$d"/*.json; do
    [ -f "$f" ] || continue
    j=$(basename "$f"); a=$(jq -r '.action // ""' "$f"); [ "$(lane_of "$a")" = "$LANE" ] || continue
    to=pending; [ "$a" = gh_workflow ] && to=failed
    rclone moveto "${QUEUE}running/$j" "${QUEUE}$to/$j" --retries 3 </dev/null 2>/dev/null && say "Left over from the last run: $j -> $to/"
  done
  rm -r "${d:?}"
}

# The film projects only leave a request in Drive; the shared Gemini pool (GitHub gemini-pool, CAIIB tools/gemini/pool.py) sleeps when
# nothing is open. So every 5 minutes: a request file that was not there before starts it (2026-12-22).
wake_pool() {
  local now r list; now=$(date +%s)
  [ $((now - ${POOL_LAST:-0})) -ge "${POOL_SEC:-300}" ] || return 0
  POOL_LAST=$now
  list=$(for r in Creator/English Margin-of-Error Lumin-Studio/episodes The-Mechanical-Paradox; do
    rclone lsf -R --files-only --format tp --max-age 1d --include '/*/handoff/to_gemini*.md' "creator,root_folder_id=root:$r" </dev/null 2>/dev/null | sed "s|^|$r;|"
  done | sort)
  [ -n "$list" ] && [ "$list" != "$(cat "$WORK/pool_seen" 2>/dev/null)" ] || return 0
  if [ -z "$(gh run list -R "$GH_OWNER/CAIIB" --workflow gemini-pool.yml --limit 5 --json status --jq '.[]|select(.status!="completed")|.status' 2>/dev/null)" ]; then
    gh workflow run gemini-pool.yml -R "$GH_OWNER/CAIIB" --ref main >/dev/null 2>&1 || { say "could not start the Gemini pool; trying again in 5 minutes"; return 0; }
    say "New request for Gemini: pool started"
  fi
  echo "$list" > "$WORK/pool_seen"
}

# A recording in Drive CAIIB/Priyanka or Kishore starts the voice job on GitHub (tools/voice/auto.py): sort, clean, start the video. What it wants
# to tell a person (a part to read again, a video started) stands in worker/voice_note.txt and is shown here once (29 Dec 2026).
wake_voices() {
  local now p list note; now=$(date +%s)
  [ $((now - ${VOICE_LAST:-0})) -ge "${VOICE_SEC:-300}" ] || return 0
  VOICE_LAST=$now
  list=$(for p in Priyanka Kishore; do rclone lsf --files-only --format tsp --min-age 90s "creator,root_folder_id=1Yw1b2rwppOtup_eCRE5fLP0zLM9qAIXe:$p" </dev/null 2>/dev/null; done | sort)
  if [ -n "$(comm -13 <(sort "$WORK/voices_seen" 2>/dev/null) <(echo "$list" | sort))" ] && [ -n "$list" ]; then  # only a file that was not there before; tidying up starts nothing
    if gh workflow run voice-auto.yml -R "$GH_OWNER/CAIIB" --ref main >/dev/null 2>&1; then echo "$list" > "$WORK/voices_seen"; say "New recording: voice job started on GitHub"
    else say "could not start the voice job; trying again in 5 minutes"; fi
  fi
  note=$(rclone cat "${QUEUE}worker/voice_note.txt" </dev/null 2>/dev/null)
  if [ -n "$note" ] && [ "$note" != "$(cat "$WORK/voice_note" 2>/dev/null)" ]; then echo "$note" > "$WORK/voice_note"; notify_phone "Recordings" "$note" voices; fi
}

# The quick lane looks after the heavy one. On 2026-12-22 it froze between two jobs, still "running", and downloads waited 16 hours.
# The heavy lane touches beat_heavy every round and keeps busy_heavy while a job runs. Dead, or no beat for 20 minutes (4 hours inside a job): start it again.
# 9>&- : the new lane must not inherit this lane's lock.
revive_heavy() {
  local limit=$HEAVY_QUIET age why=stopped; [ "${1:-}" = now ] && limit=0
  if alive heavy; then
    [ -f "$WORK/busy_heavy" ] && [ "$limit" -gt 0 ] && limit=$HEAVY_JOB_MAX
    age=$(( $(date +%s) - $(stat -c %Y "$WORK/beat_heavy" 2>/dev/null || date +%s) ))
    # a caption list writes a line at least every 20 minutes; silent for 45 = stuck (2026-12-24: it waited on a sign-in page)
    if [ "$limit" -gt 0 ] && [ "$(cat "$WORK/busy_heavy" 2>/dev/null)" = fetch_captions ]; then
      limit=${CAPS_QUIET:-2700}; age=$(( $(date +%s) - $(stat -c %Y "$(cat "$WORK/busy_log")" 2>/dev/null || date +%s) ))
    fi
    [ "$age" -lt "$limit" ] && return 0
    why="frozen for $((age / 60)) minutes"; [ "$limit" -eq 0 ] && why="stopped by a restart_heavy job"
    kill -TERM -- "-$(cat "$WORK/heavy.pid")" 2>/dev/null; sleep 3; kill -KILL -- "-$(cat "$WORK/heavy.pid")" 2>/dev/null; sleep 1
  fi
  say "Lane heavy was $why; starting it again"
  touch "$WORK/beat_heavy"
  setsid nohup bash "$0" _loop heavy </dev/null >> "$DAEMON_LOG" 2>&1 9>&- &
}

# The heavy lane looks after the quick one too: on 28 Dec 2026 the quick lane was killed at 4:42 PM and messages, alerts and the status stood still for
# two hours while downloads went on. Runs beside the heavy lane, so a long download does not hold it up. Frozen = no beat for an hour.
watch_quick() {
  while sleep "${WATCH_SEC:-120}"; do
    if alive quick; then
      [ $(( $(date +%s) - $(stat -c %Y "$WORK/beat_quick" 2>/dev/null || date +%s) )) -lt "${QUICK_QUIET:-3600}" ] && continue
      wait_for_net; [ $(( $(date +%s) - $(stat -c %Y "$WORK/beat_quick" 2>/dev/null || date +%s) )) -lt "${QUICK_QUIET:-3600}" ] && continue
      [ -s "$WORK/quick.pid" ] && { kill -TERM -- "-$(cat "$WORK/quick.pid")" 2>/dev/null; sleep 3; kill -KILL -- "-$(cat "$WORK/quick.pid")" 2>/dev/null; sleep 1; }
    fi
    say "Lane quick had stopped; starting it again"; touch "$WORK/beat_quick"
    setsid nohup bash "$0" _loop quick </dev/null >> "$DAEMON_LOG" 2>&1 &
  done
}

# Plain words for the owner (28 Dec 2026: "improve studio to know info clean"). The technical log is behind "studio log".
ist() { TZ=IST-5:30 date "$@"; }
nice() {  # a job's file name in plain words
  local n=${1%.json} a s
  n=$(sed -E 's/^[0-9]{8}_[0-9]{4,6}_//' <<<"$n")
  for a in notify_claude gemini_alert fetch_captions fetch_media fetch_transcript fetch_clip upload_vo gh_workflow restart_heavy update_worker ping; do
    [[ $n == *"$a" ]] || continue
    s=${n%"$a"}; s=${s%_}; s=${s//[-_]/ }
    case $a in
      notify_claude) echo "Message to Claude: $s";; gemini_alert) echo "Reminder: Gemini ${s#g} is waiting";; fetch_captions) echo "Captions: $s";;
      fetch_media) echo "Video download: $s";; fetch_transcript) echo "Transcript: $s";; fetch_clip) echo "Clip: $s";; upload_vo) echo "Voice upload: $s";;
      gh_workflow) echo "Start on GitHub: $s";; restart_heavy) echo "Restart of the downloads";; update_worker) echo "Studio update";; ping) echo "Test";;
    esac; return
  done
  echo "${n//[-_]/ }"
}
caps_line() {  # how far the caption list is: total and left are kept in caps.txt (they outlive a slice), this slice's own count comes from its log
  local total left when got=0
  [ -s "$WORK/caps.txt" ] && read -r total left when < "$WORK/caps.txt"
  if [ "$(cat "$WORK/busy_heavy" 2>/dev/null)" = fetch_captions ] && alive heavy; then
    local l; l=$(grep -h '^List: [1-9]' "$(cat "$WORK/busy_log")" 2>/dev/null | tail -1)
    if [ -n "$l" ]; then total=$(cut -d' ' -f2 <<<"$l"); left=$(cut -d' ' -f4 <<<"$l"); got=$(grep -c '^== [0-9]' "$(cat "$WORK/busy_log")"); [ "$got" -gt 0 ] && got=$((got - 1)); fi
  fi
  [ -n "${total:-}" ] || return 0
  left=$((left - got)); [ "$left" -ge 0 ] || left=0
  echo "$((total - left)) of $total videos done, $left to go"
}
report() {
  local l j n run wait again ok=1 caps drive=0; caps=$(caps_line)
  run=$(timeout 60 rclone lsf "${QUEUE}running" --files-only </dev/null 2>/dev/null) || drive=1
  wait=$(timeout 60 rclone lsf "${QUEUE}pending" --files-only </dev/null 2>/dev/null) || drive=1
  echo "STUDIO   $(ist '+%d %b, %I:%M %p')"; echo
  alive quick || ok=0; alive heavy || ok=0
  if [ $ok = 0 ]; then echo "NOT RUNNING. Type: studio restart"
  elif [ -f "$WORK/drive_down" ]; then echo "GOOGLE DRIVE SIGN-IN LOST. Tell Claude."
  elif [ $drive = 1 ]; then echo "Running, but Google Drive did not answer just now. It tries again by itself."
  else echo "All good. Everything is running."; fi
  echo "  Messages    $(alive quick && echo ON || echo STOPPED)"
  echo "  Downloads   $(alive heavy && echo ON || echo STOPPED)"
  echo; echo "NOW"
  n=0; while IFS= read -r j; do [ -n "$j" ] || continue; n=1; echo "  $(nice "$j")"; [[ $j == *fetch_captions.json && -n $caps ]] && echo "    $caps"; done <<<"$run"
  [ $n = 1 ] || { [ $drive = 1 ] && echo "  Not known, no answer from Drive" || echo "  Nothing"; }
  echo; echo "WAITING"
  n=0; while IFS= read -r j; do
    [ -n "$j" ] || continue; n=$((n + 1)); [ $n -le 8 ] || continue; again=""
    waiting "$j" && again=" (again at $(ist -d "@$(sed -n 2p "$WORK/later/$j")" '+%I:%M %p'))"
    echo "  $(nice "$j")$again"; [[ $j == *fetch_captions.json && -n $caps ]] && echo "    $caps"
  done <<<"$wait"
  [ $n -gt 8 ] && echo "  and $((n - 8)) more"
  [ $n -gt 0 ] || { [ $drive = 1 ] && echo "  Not known, no answer from Drive" || echo "  Nothing"; }
  n=0; for l in "$WORK"/gem_[1-9]; do
    [ -f "$l" ] && j=$(( ($(date +%s) - $(cat "$l")) / 60 )) && [ $j -lt 240 ] || continue
    [ $n = 1 ] || { echo; echo "GEMINI TO LOOK AT"; n=1; }; echo "  Gemini ${l##*_}: no answer for $j minutes. Does it ask for Allow?"; done
  echo; echo "LAST FINISHED"
  tail -n 400 "$DAEMON_LOG" 2>/dev/null | grep -v _gemini_alert | sed -nE 's/^\[([0-9-]+ [0-9:]+)\] \[[a-z]+\] Finished ([^ ]+) -> (done|failed)$/\1|\2|\3/p' | tail -n 5 | while IFS='|' read -r l j n; do
    echo "  $(date -d "$l" '+%I:%M %p' 2>/dev/null)  $(nice "$j")$([ "$n" = failed ] && echo '  FAILED')"; done
  if [ -s "$WORK/failures.txt" ]; then
    j=$(grep "^$(ist '+%d %b')" "$WORK/failures.txt" | tail -n 3); [ -z "$j" ] || { echo; echo "FAILED TODAY (Claude can see these)"; sed -E 's/^[0-9]+ [A-Za-z]+ ([0-9:]+ [AP]M) IST  ([^ ]+\.json): .*/\1 \2/' <<<"$j" | while read -r l n j; do echo "  $l $n  $(nice "$j")"; done; }
  fi
}

# The phone's own status, for the sessions that cannot see it. Sign-in links, tokens and mail addresses never leave the phone.
clean() { sed -E 's#https?://127\.0\.0\.1[^ ]*#(sign-in link)#g; s#([?&](state|code|key|token|sig)=)[^ &"]+#\1***#g; s#(ya29\.|gh[pousr]_|github_pat_|GOCSPX-|AIza|1//)[A-Za-z0-9_.-]+#***#g; s#[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z.]+#(mail)#g'; }
post_status() {
  local now f j; now=$(date +%s)
  [ $((now - ${STATUS_LAST:-0})) -ge "${STATUS_SEC:-120}" ] || return 0
  STATUS_LAST=$now; f="$WORK/status.txt"
  {
    echo "Phone status, $(TZ=IST-5:30 date '+%d %b %Y %I:%M:%S %p') IST. Written every 2 minutes; if this time is old, the phone is offline or the worker stopped."
    report; echo; echo "--- Technical ---"
    for l in quick heavy; do alive $l && echo "Lane $l: RUNNING" || echo "Lane $l: STOPPED"; done
    if [ -f "$WORK/busy_heavy" ]; then j=$(cat "$WORK/busy_log" 2>/dev/null); echo "Download lane: in a job, last line $(( (now - $(stat -c %Y "$j" 2>/dev/null || echo "$now")) / 60 )) min ago: $(grep -h '^List: ' "$j" 2>/dev/null | tail -1), $(grep -hc '^== [0-9]' "$j" 2>/dev/null) asked in this round"; fi
    if command -v termux-battery-status >/dev/null; then echo "Battery: $(timeout 5 termux-battery-status 2>/dev/null | jq -r '"\(.percentage)% \(.status)"' 2>/dev/null)"; fi
    echo "Worker v3.3. Google sign-in: one for all projects (creator), $([ -f "$WORK/drive_down" ] && echo LOST || echo working). Never ask the owner for another remote (moe, bob)."
    echo "Free space: $(df -h "$HOME" | awk 'END {print $4}')"
    echo "Now: $(timeout 60 rclone lsf "${QUEUE}running" --files-only </dev/null 2>/dev/null | tr '\n' ' ')"
    echo "Waiting: $(timeout 60 rclone lsf "${QUEUE}pending" --files-only </dev/null 2>/dev/null | tr '\n' ' ')"
    j=$(for x in "$WORK"/later/*; do [ -f "$x" ] && echo "$(basename "$x") at $(TZ=IST-5:30 date -d "@$(sed -n 2p "$x")" '+%I:%M %p') IST"; done | tr '\n' ' '); [ -n "$j" ] && echo "Coming back: $j"
    [ -s "$WORK/failures.txt" ] && { echo "--- Last failures ---"; tail -n 6 "$WORK/failures.txt"; }
    echo "--- Worker log ---"; tail -n 25 "$DAEMON_LOG" 2>/dev/null
    j=$(ls -t "$WORK/logs"/*.log 2>/dev/null | head -1); [ -n "$j" ] && { echo "--- Newest job log: $(basename "$j") ---"; tail -n 25 "$j"; }
  } 2>/dev/null | clean > "$f.new" && mv "$f.new" "$f"
  timeout 90 rclone copyto "$f" "${QUEUE}worker/status.txt" --retries 1 --contimeout 20s </dev/null 2>/dev/null || true
}

# running = its lock is held (a saved process number can belong to something else after the phone restarts)
alive() { [ -e "$WORK/$1.lock" ] && ! flock -n "$WORK/$1.lock" true; }

case "${1:-start}" in
  start)
    [ -s "$ROUTES" ] || { echo "routes.tsv is missing: run the installer line again."; exit 1; }
    command -v termux-wake-lock >/dev/null && termux-wake-lock 2>/dev/null
    for l in quick heavy; do
      if alive $l; then echo "Lane $l is already running."; else setsid nohup bash "$0" _loop $l </dev/null >> "$DAEMON_LOG" 2>&1 & fi
    done
    sleep 2
    for l in quick heavy; do alive $l && echo "Lane $l: RUNNING" || echo "Lane $l: NOT RUNNING"; done
    gh auth status >/dev/null 2>&1 && echo "GitHub: CONNECTED" || echo "GitHub: NOT LOGGED IN (run: gh auth login)" ;;
  _loop)
    LANE="${2:?lane}"
    exec 9>"$WORK/$LANE.lock"; flock -n 9 || { say "already running; this copy stops"; exit 0; }
    echo "$$" > "$WORK/$LANE.pid"
    touch "$WORK/beat_$LANE"
    [ "$LANE" = heavy ] && { rm -f "$WORK/busy_heavy"; watch_quick </dev/null 9>&- & }
    if [ "$LANE" = quick ] && [ "$(stat -c %s "$DAEMON_LOG" 2>/dev/null || echo 0)" -gt 2000000 ]; then t=$(tail -n 2000 "$DAEMON_LOG"); echo "$t" > "$DAEMON_LOG"; fi
    say "Worker v3 online (PID $$)"
    until check_drive; do sleep "$DOWN_SEC"; done
    recover
    [ "$LANE" = quick ] && every=$QUICK_SEC || every=$HEAVY_SEC
    while true; do
      touch "$WORK/beat_$LANE"
      # a job stranded in running/ while Drive was away goes back to the queue (heavy lane only: the quick lane may have workflows in work beside it)
      if check_drive; then [ "$LANE" = heavy ] && [ -n "$LOST" ] && { LOST=""; recover; }; [ "$LANE" = quick ] && sync_routes; round; [ "$LANE" = quick ] && { revive_heavy; wake_pool; wake_voices; post_status; }; sleep "$every"; else LOST=1; sleep "$DOWN_SEC"; fi
    done ;;
  status) report; echo; echo "More detail: studio log" ;;
  log)
    for l in quick heavy; do alive $l && echo "Lane $l: RUNNING" || echo "Lane $l: STOPPED"; done
    [ -f "$WORK/drive_down" ] && echo "GOOGLE DRIVE SIGN-IN LOST: tell Claude" || echo "Google Drive: OK at the last check"
    echo "Now: $(rclone lsf "${QUEUE}running" --files-only </dev/null 2>/dev/null | tr '\n' ' ')"
    echo "Waiting: $(rclone lsf "${QUEUE}pending" --files-only </dev/null 2>/dev/null | wc -l)"
    echo "--- Recent log ---"; tail -n "${2:-30}" "$DAEMON_LOG" 2>/dev/null ;;
  retry)
    n=0
    while IFS= read -r j; do rclone moveto "${QUEUE}failed/$j" "${QUEUE}pending/$j" "${RCLONE_FLAGS[@]}" </dev/null && { echo "Re-queued: $j"; n=$((n+1)); }; done \
      < <(rclone lsf "${QUEUE}failed" --files-only --include "*.json" "${RCLONE_FLAGS[@]}" </dev/null 2>/dev/null)
    [ "$n" -gt 0 ] && notify_phone "Studio Retry" "Re-queued $n failed job(s)." studio-retry || echo "No failed jobs to retry." ;;
  stop)
    for l in quick heavy; do
      # each lane leads its own process group, so its downloads stop with it
      if alive $l; then kill -TERM -- "-$(cat "$WORK/$l.pid")" 2>/dev/null; echo "Lane $l stopped."; else echo "Lane $l is not running."; fi
      : > "$WORK/$l.pid"
    done
    command -v termux-wake-unlock >/dev/null && termux-wake-unlock 2>/dev/null; true ;;
  restart) bash "$0" stop; sleep 2; bash "$0" start ;;
  *) echo "Usage: studio [start|status|log|retry|stop|restart]" ;;
esac
