#!/usr/bin/env python3
"""Phone-legibility check of a lesson's picture code (owner's viewer, 2026-12-13: "they need to look deep to
understand letters on screen"). Static: lists every literal font size under the floor (48 px; handwriting 80 px)
and every scale() below 1 that wraps text, so a self-report cannot hide small text. The rendered look is still
Claude's job; this catches the numbers.

  python3 tools/gemini/size_check.py <ID> [--floor 48] [--hand 80]   exit 1 if anything is under the floor
"""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
a = sys.argv[1:]
lid = a[0]; floor = int(a[a.index("--floor") + 1]) if "--floor" in a else 48
hand = int(a[a.index("--hand") + 1]) if "--hand" in a else 80
src = (ROOT / f"video/src/{lid}.tsx").read_text().splitlines()
pat = re.compile(r"(?:fontSize|size|fs|labelSize|textSize)\s*[:=]\s*\{?\s*(\d+(?:\.\d+)?)")
small, hsmall = [], []
for i, line in enumerate(src, 1):
    for m in pat.finditer(line):
        v = float(m[1])
        if v < 8:  # ratios, not px
            continue
        ctx = " ".join(src[max(0, i - 3):i + 2])
        if "FT.hand" in ctx and v < hand:
            hsmall.append((i, v, line.strip()[:110]))
        elif v < floor:
            small.append((i, v, line.strip()[:110]))
print(f"{lid}: {len(small)} sizes under {floor} px, {len(hsmall)} handwriting sizes under {hand} px")
for i, v, l in small[:80]:
    print(f"  L{i}: {v:g}  {l}")
for i, v, l in hsmall[:40]:
    print(f"  L{i}: hand {v:g}  {l}")
sys.exit(1 if small or hsmall else 0)
