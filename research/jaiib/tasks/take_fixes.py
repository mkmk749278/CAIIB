#!/usr/bin/env python3
"""take_fixes.py <PAPER> <class> <listener answer.md> [...] [--apply 1,3,7]: the OLD / NEW line fixes of the blind listeners, numbered over all files. Without --apply: prints each with the line it hits. With it: puts those numbers into script_class.md (text only; look after the cue card yourself)."""
import re, sys
from pathlib import Path
a = sys.argv[1:]; pick = [int(x) for x in a[a.index('--apply') + 1].split(',')] if '--apply' in a else None; a = a[:a.index('--apply')] if pick else a
P, c = a[:2]; f = Path(__file__).resolve().parents[3] / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md'; t = f.read_text(); n = 0
q = '["“”`]*'; clean = lambda s: re.sub(r'\s*\(pause \d+ seconds?\)', '', s.strip().strip('"“”`* \n-')).strip()
for x in a[2:]:
    s = re.sub(r'\\([^\w\s])', r'\1', Path(x).read_text()); s = s[s.find('Part 2'):]; s = s[:s.find('Part 3')] if 'Part 3' in s else s
    for m in re.finditer(r'(?s)\bOLD\b\**:?\**:?\s*(.*?)\s*\**\bNEW\b\**:?\**:?\s*(.*?)\s*[-*\s]*\**\b(?:WHY|Why)\b\**:?\**:?\s*(.*?)(?=\n\s*\n|\n\s*\d+\.|\Z)', s):
        n += 1; o, w = clean(m[1]), clean(m[2]); hits = [l for l in t.split('\n') if o in l and re.match(r'N\d+\w* · ', l)]
        if pick is None: print(f'\n[{n}] {hits[0].split(" · ")[0] if len(hits) == 1 else f"NO MATCH {len(hits)}"}\n  OLD {o}\n  NEW {w}\n  WHY {m[3][:160]}')
        elif n in pick:
            if len(hits) == 1: t = t.replace(o, w); print(n, 'ok')
            else: print(n, 'NOT APPLIED', len(hits), o[:80])
if pick: f.write_text(t)
