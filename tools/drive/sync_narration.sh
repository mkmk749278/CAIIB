#!/usr/bin/env bash
# Copy every lesson's narration (voice*.md and voice_page*.html, the spoken text built from its script) to Drive
# BFM/<video id>/voice_text/. Owner, 2026-12-06: "move only narration … also keep copy in repo too", so git keeps
# them as well; Drive is the second copy. Run after any voice page is rebuilt:  tools/drive/sync_narration.sh [ID…]
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
cd "$ROOT/course/bfm"
# folder → video id where they differ (CLAUDE.md "Layout")
vid() { case $1 in A/A1) echo A01;; A/A9_incoterms) echo A07;; 00_start) echo 00;; *) basename "$1";; esac; }
want=" $* "
for d in $(find . -name 'voice*.md' -o -name 'voice_page*.html' | xargs -n1 dirname | sed 's|^\./||' | sort -u); do
  id=$(vid "$d")
  [[ $# -eq 0 || $want == *" $id "* ]] || continue
  tmp=$(mktemp -d)
  cp "$d"/voice*.md "$d"/voice_page*.html "$tmp"/ 2>/dev/null || true
  echo "$id ← $d ($(ls "$tmp" | wc -l) files)"
  "$ROOT/tools/drive/drive.sh" sync "BFM/$id/voice_text" "$tmp" >/dev/null
  rm -rf "$tmp"
done
