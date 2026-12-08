#!/usr/bin/env python3
"""Split spoken lines over 25 words at the sentence break nearest the middle, then renumber N001… (cue lines stay
after the last part). Lines with no usable break are listed for a hand split. (2026-12-08, used on C08 g3 and 00 y2.)

  python3 tools/voice/split_long.py <script_class.md> [--max 25]
"""
import re
import sys

path = sys.argv[1]
mx = int(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else 25
rx = re.compile(r"^(N\d{3}[a-z]?) · (.*)$")
words = lambda t: len(re.sub(r"\[[^\]]*\]", "", t).split())
out, manual = [], []
for line in open(path, encoding="utf-8").read().split("\n"):
    m = rx.match(line)
    if m and words(m.group(2)) > mx:
        t = m.group(2)
        cuts = [c.end() for c in re.finditer(r"(?<=[.?;:])\s+(?=[A-Z\[])", t)]
        ok = [c for c in cuts if words(t[:c]) <= mx and words(t[c:]) <= mx]
        if ok:
            c = min(ok, key=lambda c: abs(len(t) / 2 - c))
            out += [f"{m.group(1)} · {t[:c].strip()}", "", f"{m.group(1)} · {t[c:].strip()}"]
            continue
        manual.append(f"{m.group(1)} ({words(t)} words): {t}")
    out.append(line)
n = 0
for i, line in enumerate(out):
    m = rx.match(line)
    if m:
        n += 1
        out[i] = f"N{n:03d} · {m.group(2)}"
open(path, "w", encoding="utf-8").write("\n".join(out))
print(f"{n} spoken lines")
for x in manual:
    print("split by hand:", x)
