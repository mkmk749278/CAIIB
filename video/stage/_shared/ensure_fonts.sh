#!/usr/bin/env bash
# Ensure SIL OFL Caveat.ttf and DMSans.ttf exist in <bundle>/fonts/ for deterministic rendering.
set -euo pipefail
BUNDLE="${1:?Usage: ensure_fonts.sh <bundle_dir>}"
mkdir -p "$BUNDLE/fonts"

if [[ ! -s "$BUNDLE/fonts/Caveat.ttf" ]]; then
  curl -sSL -o "$BUNDLE/fonts/Caveat.ttf" \
    "https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/Caveat%5Bwght%5D.ttf"
fi
if [[ ! -s "$BUNDLE/fonts/DMSans.ttf" ]]; then
  curl -sSL -o "$BUNDLE/fonts/DMSans.ttf" \
    "https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/DMSans%5Bwght%5D.ttf"
fi
ls -lh "$BUNDLE/fonts/"
