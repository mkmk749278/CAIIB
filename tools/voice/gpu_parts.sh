#!/usr/bin/env bash
# gpu_parts.sh "ABM_A14:1 ABM_A14:2": cleans these parts on Modal side by side, from ONE GitHub machine (2 Jan 2027: a machine for each part had waited behind the videos two or three times).
# A part that fails is given to a GitHub machine by a new voice-enhance run. Needs MODAL_TOKEN_*, ACCOUNT, GDRIVE_RCLONE_TOKEN, GH_TOKEN, GITHUB_REPOSITORY.
set -uo pipefail
D=tools/drive/drive.sh
dur() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
one() {
  local t=$1 s id n w; s=${t%%_*}; id=${t#*_}; n=${id#*:}; id=${id%:*}; [[ $t == *_*:* ]] || { s=BFM; id=${t%:*}; n=${t#*:}; }; w=work/$s-$id-$n; mkdir -p "$w"
  if $D ls "$s/$id/voice_enhanced" 2>/dev/null | grep -q " part_$n\.wav"; then echo "$t is clean already"; return 0; fi
  GDRIVE_INCLUDE="part_$n.mp3" $D pull "$s/$id/voice" "$w" >/dev/null && ffmpeg -v error -y -i "$w/part_$n.mp3" -c:a pcm_s16le "$w/in.wav" || return 1
  modal run tools/modal/voice.py --src "$w/in.wav" --dst "$w/part_$n.wav" --args "${RE_ARGS:-}" > "$w/log" 2>&1; local rc=$?
  local usd; usd=$(sed -n 's/^USD //p' "$w/log"); [ -n "$usd" ] && python3 tools/modal/book.py add "$s-$id-$n" "$usd"
  [ $rc = 0 ] && [ -s "$w/part_$n.wav" ] || { tail -5 "$w/log"; return 1; }
  local v; v=$(ffmpeg -hide_banner -i "$w/part_$n.wav" -af volumedetect -f null - 2>&1 | sed -n 's/.*mean_volume: \(.*\) dB/\1/p')
  python3 -c "import sys;a,b,v=map(float,sys.argv[1:]);sys.exit(abs(a-b)>0.5 or v<-45)" "$(dur "$w/in.wav")" "$(dur "$w/part_$n.wav")" "$v" || { echo "$t: wrong length or silent"; return 1; }
  $D push "$s/$id/voice_enhanced" "$w/part_$n.wav" >/dev/null && echo "$t cleaned on ${ACCOUNT:-modal}: $(grep GPU "$w/log"), USD $usd"
}
python3 -c "import sys; sys.exit(float('$(python3 tools/modal/book.py left)') < 0.5)" && OK=1 || { OK=0; echo "the month's free credit is used"; }
bad=0; pids=(); parts=($1)
if [ $OK = 1 ]; then for t in "${parts[@]}"; do one "$t" & pids+=($!); done; fi
for i in "${!parts[@]}"; do
  if [ $OK = 0 ] || ! wait "${pids[$i]}"; then
    bad=1; echo "${parts[$i]}: to a GitHub machine"; gh api -X POST "repos/$GITHUB_REPOSITORY/actions/workflows/voice-enhance.yml/dispatches" -f ref=main -f "inputs[takes]=${parts[$i]}" -f 'inputs[place]=github'
  fi
done
exit $bad
