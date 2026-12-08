#!/usr/bin/env python3
"""Repair a Gemini script whose final Docs save merged two rounds (2026-12-08, C08 g2: 245 spoken lines, 72 back-to-back
copies plus 30 old-round lines beside their rewrites; Gemini's own last round, C08_spoken_r<N>, had the clean 143).
Keeps only the spoken lines that are in the last spoken_r<N> file (a tag-only difference allowed), in order, drops the
old-round copies, renumbers N001…, keeps every cue line. Edits .cache/gemini_in/<ID>/<ID>_script_class.txt in place.

  python3 tools/gemini/dedupe_draft.py C08        # then: narration_check.py C08 --version g2
"""
import difflib, glob, re, sys

lid = sys.argv[1]
d = f".cache/gemini_in/{lid}"
rounds = sorted(glob.glob(f"{d}/{lid}_spoken_r*.txt"), key=lambda p: int(re.search(r"_r(\d+)", p).group(1)))
if not rounds:
    sys.exit(f"no {lid}_spoken_r*.txt in {d}")
strip = lambda t: re.sub(r"\[[a-z ]+\]\s*", "", t).strip()
ref = [re.sub(r"^N\d+\s*·\s*", "", l.strip()) for l in open(rounds[-1], encoding="utf-8-sig") if l.strip()]
ref = [strip(x) for x in ref]
refset = set(ref)
rx = re.compile(r"^(\s*)(N\d{3}[a-z]?)(\s*·\s*)(.*)$")
p = f"{d}/{lid}_script_class.txt"
lines = open(p, encoding="utf-8-sig").read().split("\n")
out, n, prev, used = [], 0, None, set()
for l in lines:
    m = rx.match(l)
    if m:
        t = strip(m.group(4))
        hit = t if t in refset else max(refset, key=lambda x: difflib.SequenceMatcher(None, x, t).ratio())
        ok = hit == t or difflib.SequenceMatcher(None, hit, t).ratio() >= 0.95
        if not ok or hit in used:  # old-round line, or a second copy of a line already kept
            continue
        used.add(hit)
        n += 1
        l = f"{m.group(1)}N{n:03d}{m.group(3)}{m.group(4)}"
    out.append(l)
open(p, "w", encoding="utf-8").write("\n".join(out))
body = [x for x in ref if not re.match(r"^(Warm-up|Chapter \d|Exam cards|Close|Round \d)", x)]
missing = [x for x in body if x not in used]
print(f"{lid}: kept {n} spoken lines (reference {rounds[-1].rsplit('/', 1)[-1]}: {len(body)}); missing {len(missing)}")
for x in missing[:10]:
    print("  missing:", x[:100])
