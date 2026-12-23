#!/usr/bin/env python3
"""make_bank.py <out dir>: cut PPB's raw rows (.cache/jaiib, from collect.py) into files by unit, push them to Drive JAIIB/PPB/_bank, write the BANK requests."""
import csv, subprocess, sys, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; out = Path(sys.argv[1]); D = str(ROOT / 'tools/drive/drive.sh')
G = {'1': 'A1-A4', '2': 'A5-A11', '3': 'A12-A21', '4': 'B1-B9', '5': 'B10-B20', '6': 'C1-C2', '7': 'C3-D5', '8': 'rows without an id'}
def group(u):
    if u == 'NONE': return '8'
    m, n = u[0], int(u[1:])
    if m == 'A': return '1' if n < 5 else '2' if n < 12 else '3'
    if m == 'B': return '4' if n < 10 else '5'
    return '6' if m == 'C' and n < 3 else '7'
R = [r for k in ('PAPERS', 'PAGES', 'LATE') for r in csv.DictReader(open(C / f'PPB_{k}.csv'))]
R.sort(key=lambda r: (r['syllabus_id'], re.sub('[^a-z0-9]+', ' ', r['question'].lower())))
H = 'row,cycle,date,shift,question,numbers,claimed_answer,syllabus_id'.split(','); T = (Path(__file__).parent / 'BANK_r1_template.md').read_text()
box = out / 'ppb_bank'; box.mkdir(parents=True, exist_ok=True); W = {k: [] for k in G}
for i, r in enumerate(R, 1):
    W[group(r['syllabus_id'].split('.')[0])].append([i, r['cycle'], r['exam_date'], r['shift'], r['question'], r['numbers_given'], r['claimed_answer'], r['syllabus_id']])
for k, rows in W.items():
    with (box / f'raw_{k}.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(H); w.writerows(rows)
    (out / f'BANK_{k}.md').write_text(T.replace('{K}', k).replace('{U}', G[k]).replace('{N}', str(len(rows))).replace('{S}', '417')); print(k, G[k], len(rows))
(box / 'syllabus_official.md').write_text((ROOT / 'research/jaiib/ppb/syllabus_official.md').read_text())
subprocess.run([D, 'rclone', 'copy', str(box), 'gd:JAIIB/PPB/_bank'], check=True)
