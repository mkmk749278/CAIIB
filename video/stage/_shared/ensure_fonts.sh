#!/usr/bin/env bash
# Ensure SIL OFL Caveat.ttf and DMSans.ttf exist in <bundle>/fonts/ for deterministic rendering.
# Pinned to a fixed google/fonts commit and verified by SHA-256.
set -euo pipefail
BUNDLE="${1:?Usage: ensure_fonts.sh <bundle_dir>}"
mkdir -p "$BUNDLE/fonts"
# our own copy first (SIL OFL, licence files beside them): the download site answered 503 and stopped AR r1 and AR r3 (25 Dec 2026)
OWN="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/fonts"
for f in Caveat.ttf DMSans.ttf; do [[ -s "$BUNDLE/fonts/$f" || ! -s "$OWN/$f" ]] || cp "$OWN/$f" "$BUNDLE/fonts/$f"; done

COMMIT="ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9"
CAVEAT_URL="https://raw.githubusercontent.com/google/fonts/${COMMIT}/ofl/caveat/Caveat%5Bwght%5D.ttf"
CAVEAT_SHA256="0bdb6b660482d31531b3945849fba5916b3ef8695da7024a9e6b9ee3c4157988"

DMSANS_URL="https://raw.githubusercontent.com/google/fonts/${COMMIT}/ofl/dmsans/DMSans%5Bopsz%2Cwght%5D.ttf"
DMSANS_SHA256="8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d"

fetch_and_verify() {
  local dest="$1"
  local url="$2"
  local expected="$3"
  if [[ ! -s "$dest" ]]; then
    curl -fsSL --retry 5 --retry-all-errors -o "$dest" "$url"
  fi
  local actual
  actual="$(sha256sum "$dest" | awk '{print $1}')"
  if [[ "$actual" != "$expected" ]]; then
    echo "ERROR: SHA-256 mismatch for $dest" >&2
    echo "  expected: $expected" >&2
    echo "  actual:   $actual" >&2
    rm -f "$dest"
    exit 1
  fi
}

fetch_and_verify "$BUNDLE/fonts/Caveat.ttf" "$CAVEAT_URL" "$CAVEAT_SHA256"
fetch_and_verify "$BUNDLE/fonts/DMSans.ttf" "$DMSANS_URL" "$DMSANS_SHA256"
ls -lh "$BUNDLE/fonts/"
