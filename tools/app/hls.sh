#!/usr/bin/env bash
# Cuts a finished class video into small pieces for our own streaming: 1080p, 720p and 480p, so a weak connection still plays.
#   tools/app/hls.sh <master.mp4> <out folder>
set -euo pipefail
I=$1; O=$2; mkdir -p "$O"/{v1080,v720,v480}
ffmpeg -v error -y -i "$I" -filter_complex "[0:v]fps=30,split=3[a][b][c];[a]scale=-2:1080[x];[b]scale=-2:720[y];[c]scale=-2:480[z]" -map "[x]" -map "[y]" -map "[z]" -map 0:a -map 0:a -map 0:a \
  -c:v libx264 -preset "${PRESET:-slow}" -tune animation -pix_fmt yuv420p -crf 22 -maxrate:v:0 3000k -bufsize:v:0 6000k -maxrate:v:1 1500k -bufsize:v:1 3000k -maxrate:v:2 700k -bufsize:v:2 1400k \
  -g 180 -keyint_min 180 -sc_threshold 0 -c:a aac -b:a 96k -ac 1 -f hls -hls_time 6 -hls_playlist_type vod -hls_segment_type fmp4 -hls_flags independent_segments \
  -hls_fmp4_init_filename "init.mp4" -hls_segment_filename "$O/v%v/s_%04d.m4s" -master_pl_name master.m3u8 -var_stream_map "v:0,a:0,name:1080 v:1,a:1,name:720 v:2,a:2,name:480" "$O/v%v/list.m3u8"
du -sh "$O"
