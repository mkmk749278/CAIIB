#!/usr/bin/env python3
"""pause_check.py <script_class.md ...>: every line with a pause must ask something aloud (a question mark, or Name / Say / Tell / Give / Try). Found by the listeners of A14b and A15b, 25 Dec 2026: the card asked, the voice did not. Exit 1 if a line fails."""
import re, sys
bad = 0
for f in sys.argv[1:]:
    L = [l for l in open(f).read().split('\n') if l.strip()]
    for a, b in zip(L, L[1:]):
        m = re.match(r'(N\d+\w*) · (.*)', a)
        if m and re.search(r'H: \d+ s', b) and '?' not in m[2] and not re.search(r'\b(Name|Say|Tell|Give|try to say)\b', m[2]): bad += 1; print(f.split('/')[-2], m[1], m[2][-120:])
sys.exit(bad > 0)
