#!/usr/bin/env python3
"""listen.py <PAPER> <class> <rnd> "Title" [count, 2]: blind listening requests (spoken words only) for course/jaiib/<paper>/<module>/<class>/script_class.md -> .cache/jaiib/listen/JAIIB_<PAPER>_LISTEN_<class>_<rnd>a.md, ...b.md"""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P, les, rnd, title = sys.argv[1:5]; n = int(sys.argv[5]) if len(sys.argv) > 5 else 2
paper = {'PPB': 'Principles and Practices of Banking', 'RBWM': 'Retail Banking and Wealth Management', 'AFM': 'Accounting and Financial Management for Bankers', 'IEIFS': 'Indian Economy and Indian Financial System'}[P]
L = [l for l in (ROOT / f'course/jaiib/{P.lower()}/{les[0]}/{les}/script_class.md').read_text().split('\n---\n', 1)[1].split('\n') if l.strip()]; out = []
for i, l in enumerate(L):
    m = re.match(r'N\d+\w* · (.*)', l)
    if m: h = re.search(r'H: (\d+) s', L[i + 1]) if i + 1 < len(L) else None; out.append(m[1] + (f' (pause {h[1]} seconds)' if h else ''))
t = (ROOT / 'research/abm/tasks/task_ABM_LISTEN_B02_r1.md').read_text(); t = t[:t.index('B02 narration, exactly')]
t = t.replace('CAIIB exam', 'JAIIB exam').replace('I sit it in May/June 2027', 'I sit it in May 2027').replace('Advanced Bank Management', paper)
t = re.sub(r'I work in a branch and have never read a book on management or psychology\.', 'I joined a bank a few months ago. I studied science, not commerce, and I have never read a book on banking.', t)
t = t.replace('No fix for the sake of fixing.', 'Always give the five weakest lines, also when the scores are high: a report without any OLD / NEW edit is not counted.'); assert 'five weakest lines' in t
for k in 'abcd'[:n]:
    name = f'JAIIB_{P}_LISTEN_{les}_{rnd}{k}'; x = re.sub(r'(?m)^# .*$', f'# Blind listening: JAIIB lesson "{title}"', t, count=1).replace('ABM_LISTEN_B02_r1', name).replace('B02', les)
    f = ROOT / f'.cache/jaiib/listen/{name}.md'; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(x + f'{les} narration, exactly as spoken (pauses marked in brackets; the voice does not say them):\n\n' + '\n\n'.join(out) + '\n'); print(name, len(' '.join(out).split()), 'words')
