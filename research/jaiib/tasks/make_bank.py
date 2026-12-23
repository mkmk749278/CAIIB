#!/usr/bin/env python3
"""make_bank.py <PAPER> <out dir>: cut a paper's raw rows (.cache/jaiib, from collect.py) into jobs of about 350 rows, whole units together, rows without an id last;
push them to Drive JAIIB/<PAPER>/_bank and write the BANK requests."""
import csv, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; paper = sys.argv[1]; out = Path(sys.argv[2]); T = (Path(__file__).parent / 'BANK_r1_template.md').read_text()
syl = (ROOT / f'research/jaiib/{paper.lower()}/syllabus_official.md').read_text(); ids = re.findall(r'(?m)^- ([A-D]\d+\.\d+) ', syl)
R = [r for f in sorted(C.glob(f'{paper}_*.csv')) if f.stem.split('_')[1] in ('PAPERS', 'PAGES', 'LATE', 'CAPTIONS') for r in csv.DictReader(f.open())]
unit = lambda r: r['syllabus_id'].split('.')[0] if r['syllabus_id'] in ids else 'NONE'
order = list(dict.fromkeys(i.split('.')[0] for i in ids)) + ['NONE']
R.sort(key=lambda r: (order.index(unit(r)), r['syllabus_id'], re.sub('[^a-z0-9]+', ' ', r['question'].lower())))
jobs = []; size = 0
for u in order:
    q = [r for r in R if unit(r) == u]
    if not q: continue
    if not jobs or u == 'NONE' or size + len(q) > 400: jobs.append([]); size = 0
    jobs[-1].append((u, q)); size += len(q)
box = out / f'{paper.lower()}_bank'; box.mkdir(parents=True, exist_ok=True); i = 0
name = {'PPB': 'PPB', 'RBWM': 'Retail Banking & Wealth Management', 'AFM': 'Accounting & Financial Management for Bankers', 'IEIFS': 'Indian Economy & Indian Financial System'}[paper]
for k, us in enumerate(jobs, 1):
    n = sum(len(q) for _, q in us); u = 'rows without an id' if us[0][0] == 'NONE' else f'{us[0][0]} to {us[-1][0]}'
    with (box / f'raw_{k}.csv').open('w', newline='') as f:
        w = csv.writer(f); w.writerow('row,cycle,date,shift,question,numbers,claimed_answer,syllabus_id'.split(','))
        for _, q in us:
            for r in q: i += 1; w.writerow([i, r['cycle'], r['exam_date'], r['shift'], r['question'], r['numbers_given'], r['claimed_answer'], r['syllabus_id']])
    t = T.replace('_PPB_', f'_{paper}_').replace('/PPB/', f'/{paper}/').replace('no PPB sub-topic', f'no sub-topic of {name}').replace(' (accounts, economics, retail marketing)', '')
    for a, b in {'{K}': str(k), '{U}': u, '{N}': str(n), '{S}': str(len(ids))}.items(): t = t.replace(a, b)
    (out / f'BANK_{paper}_{k}.md').write_text(t); print(k, u, n)
(box / 'syllabus_official.md').write_text(syl)
subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{paper}/_bank'], check=True)
