#!/usr/bin/env python3
"""make_proof.py <out dir> [papers, PPB,RBWM...] [regex on fid for the CURRENT rows] [first job no, 1] [rows per job, 90]: two kinds of proof jobs over all four papers. PROOF = our unconfirmed fact rows; CURRENT = our RBI rows with a figure: is it still today's rule?"""
import csv, re, sys, math
from pathlib import Path
R = Path(__file__).resolve().parents[1]; out = Path(sys.argv[1]); box = out / 'proof'; box.mkdir(parents=True, exist_ok=True)
arg = sys.argv[2:] + [None] * 4; papers = (arg[0] or 'PPB,RBWM,AFM,IEIFS').split(','); only = arg[1] or '.'; first = int(arg[2] or 1); per = int(arg[3] or 90)
A = {'PROOF': [], 'CURRENT': []}; H = 'paper,fid,syllabus_id,document,section,point,quote,trap'.split(',')
for p in papers:
    for r in csv.DictReader((R / p.lower() / 'facts/facts_all.csv').open()):
        k = 'PROOF' if r['check'] == 'web' else 'CURRENT' if r['check'] not in ('concept', 'no quote') and re.search(r'\d', r['point']) and re.search(r'^\d{4,5}_|rbi', r['document'], re.I) and re.match(only, r['fid']) else ''
        if k: A[k].append([p] + [r[h] for h in H[1:]])
A['PROOF'].sort(key=lambda r: (r[3][:40], r[0])); A['CURRENT'].sort(key=lambda r: (r[3][:40], r[4]))  # same document together: open it once
TXT = {
'PROOF': '''# JAIIB_PROOF_{j} r1: prove {n} of our fact rows in an official text

We could not open the page behind these rows, or the quote was not found on it. Prove or correct each one.

## Input (Drive, read only)
- `CAIIB/JAIIB/_proof/PROOF_{j}.csv`: `paper,fid,syllabus_id,document,section,point,quote,trap` (first row {a}, last row {b}: check that you see both).
- Official texts we already hold as plain text: `CAIIB/BRBL/_law/`, `CAIIB/JAIIB/_law/`, `CAIIB/JAIIB/PPB/_downloads/rbi_text/`, `CAIIB/JAIIB/PPB/_downloads/web_text/`, `CAIIB/ABM/_downloads/rbi_text/` (line 1 or 2 names the source).

## For every row
1. Open the official text that decides the point. If the page named does not open, find the same rule in **another official place** (rbi.org.in, pib.gov.in, indiacode.nic.in, egazette.gov.in, sebi.gov.in, the scheme's own site). A coaching site or newspaper is no proof.
2. **Is it today's rule?** Look at the newest Direction or notification up to **31 December 2026** and its amendment notes. An exact quote from a replaced rule is wrong.
3. `verdict`: PROVED / CORRECTED (the text says something else: right point) / CHANGED (a newer rule: today's point, old figure at the end as "Old: ...") / NOTFOUND (no official text says it: we drop it).
4. `quote`: 5 to 15 words copied exactly in one unbroken piece from the page you opened. We check it by machine. **Never from memory**, never a summary. No page opened = NOTFOUND and an empty quote.
5. `source`: the full address of the page (or the file name in Drive).
''',
'CURRENT': '''# JAIIB_CURRENT_{j} r1: is each figure still RBI's rule on 31 December 2026?

Our quotes match their pages, but a page can be old: RBI replaced many rules in 2025 and 2026. Two such rows already slipped through in another course (gold auction floor, loan spread). Check {n} rows.

## Input (Drive, read only)
- `CAIIB/JAIIB/_proof/CURRENT_{j}.csv`: `paper,fid,syllabus_id,document,section,point,quote,trap` (first row {a}, last row {b}: check that you see both).
- RBI texts we hold: `CAIIB/JAIIB/PPB/_downloads/rbi_text/`, `CAIIB/ABM/_downloads/rbi_text/`.

## For every row
1. Find the newest RBI text on the subject up to **31 December 2026** (rbi.org.in: Master Directions list, Notifications of 2026, amendment directions). Note when it was last changed.
2. `verdict`: SAME (still the rule; give the newest text in `source` and leave section, point and quote empty) / CHANGED (figure or condition changed: today's point, with "Old: ..." at the end) / REPLACED (the document was withdrawn but the rule lives on in a new one: new document and the same or new point) / WITHDRAWN (rule ended: say when, and what holds now).
3. For CHANGED, REPLACED and WITHDRAWN: `section`, the full `point` in plain words, and `quote` = 5 to 15 words copied exactly in one unbroken piece from the newest text. We check it by machine. **Never from memory.**
4. Issued but not yet in force on 31 December 2026: SAME, and in `section` write "COMING: date and new figure".
'''}
END = '''
## Output (one file; if it is long, split it in part1, part2 with whole rows; every fid once)
One ```csv block: `paper,fid,verdict,section,point,quote,source` (quote every field with a comma in it).
Then at most ten lines: the changes a student is most likely to get wrong.
'''
for k, X in A.items():
    n = max(1, math.ceil(len(X) / per)) if X else 0
    for j in range(n):
        x = X[j * len(X) // n:(j + 1) * len(X) // n]
        with (box / f'{k}_{first + j}.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(H); w.writerows(x)
        (out / f'{k}_{first + j}.md').write_text(TXT[k].format(j=first + j, n=len(x), a=f'{x[0][0]} {x[0][1]}', b=f'{x[-1][0]} {x[-1][1]}') + END)
        print(k, first + j, len(x), (box / f'{k}_{first + j}.csv').stat().st_size)
