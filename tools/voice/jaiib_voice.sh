#!/usr/bin/env bash
# jaiib_voice.sh <paper folder: ppb|rbwm|ieifs|afm>: build voice_class.md and voice_page_class.html for every LOCKED class, then lint them (28 Dec 2026)
cd "$(dirname "$0")/../.." || exit 1
grep -lE '^- Status: .{0,12}LOCKED' course/jaiib/$1/[ABCD]/*/script_class.md | xargs -P 8 -I{} bash -c 'd=$(dirname {}); python3 tools/video/voice_blocks.py {} $d/voice_class.md $d/voice_page_class.html >/dev/null || echo "FAILED {}"'
echo "$(ls course/jaiib/$1/*/*/voice_class.md | wc -l) voice files, $(cat course/jaiib/$1/*/*/voice_class.md | grep -c '^## part_') parts"
