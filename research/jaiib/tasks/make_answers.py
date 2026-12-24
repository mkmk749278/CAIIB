#!/usr/bin/env python3
"""make_answers.py <PAPER> <out dir> [jobs]: number the clean question list and the fact rows (written to git), cut the list into jobs, push to Drive JAIIB/<PAPER>/_answers."""
import csv, glob, math, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; paper = sys.argv[1]; low = paper.lower(); out = Path(sys.argv[2]); jobs = int(sys.argv[3]) if len(sys.argv) > 3 else 7
key = lambda s: (s[0], *map(int, s[1:].split('.'))) if re.match(r'[A-D]\d+\.\d+$', s) else ('Z', 0, 0)
B = sorted(csv.DictReader((C / f'{paper}_BANK.csv').open()), key=lambda b: (key(b['syllabus_id'].strip()), b['form'] == 'topic', b['question'].lower()))
QH = 'qid,syllabus_id,form,question,numbers,cycles,times,answers_seen'.split(','); Q = []; other = []
for b in B:
    r = [b['syllabus_id'].strip(), b['form'].strip(), b['question'].strip(), b['numbers'], b['cycles'], len(b['rows'].split()), '' if b['answers_seen'].strip().lower() == 'not given' else b['answers_seen']]
    (Q if key(r[0])[0] != 'Z' else other).append(r)
Q = [[f'{paper}-{i:04}'] + r for i, r in enumerate(Q, 1)]
def save(p, h, rows):
    p.parent.mkdir(parents=True, exist_ok=True)
    with p.open('w', newline='') as f: w = csv.writer(f); w.writerow(h); w.writerows(rows)
save(ROOT / f'research/jaiib/{low}/recalls/bank.csv', QH, Q); save(ROOT / f'research/jaiib/{low}/recalls/bank_other.csv', QH[1:], other)
FH = 'fid,syllabus_id,document,section,point,quote,kind,trap,check'.split(','); F = []
for f in sorted(glob.glob(str(C / f'{paper}_SOURCES_*.csv'))):
    k = Path(f).stem.split('_')[-1]
    for i, r in enumerate(csv.DictReader(open(f)), 1):
        if r['check'] != 'missing': F.append([f'F{k}-{i}'] + [r[h] for h in FH[1:8]] + ['ok' if r['check'].startswith('other') else r['check']])
save(ROOT / f'research/jaiib/{low}/facts/facts_all.csv', FH, F)
box = out / f'{low}_answers'; box.mkdir(parents=True, exist_ok=True); save(box / 'facts_all.csv', FH, F); T = (Path(__file__).parent / 'ANSWERS_r1_template.md').read_text(); n = math.ceil(len(Q) / jobs)
for j in range(jobs):
    q = Q[j * n:(j + 1) * n]; save(box / f'questions_{j + 1}.csv', QH, q)
    t = T.replace('_PPB_', f'_{paper}_').replace('/PPB/_answers', f'/{paper}/_answers')
    for a, b in {'{K}': str(j + 1), '{A}': q[0][0], '{B}': q[-1][0], '{N}': str(len(q))}.items(): t = t.replace(a, b)
    (out / f'ANSWERS_{paper}_{j + 1}.md').write_text(t); print(j + 1, q[0][:2], q[-1][:2], len(q))
subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{paper}/_answers'], check=True); print('questions', len(Q), 'other', len(other), 'facts', len(F))

# Gemini reads files under about 90 KB whole: the fact sheet also goes in parts of whole rows, named in the request.
parts, cur, size = [], [], 0
for r in F:
    k = sum(len(str(x).encode()) + 3 for x in r)
    if size + k > 85000: parts.append(cur); cur, size = [], 0
    cur.append(r); size += k
parts.append(cur); names = []
for i, c in enumerate(parts, 1): save(box / f'facts_part{i}.csv', FH, c); names.append(f'  - `facts_part{i}.csv`: rows {c[0][0]} ({c[0][1]}) to {c[-1][0]} ({c[-1][1]})')
for f in out.glob(f'ANSWERS_{paper}_*.md'):
    t = f.read_text(); a = '\n- Official texts:'
    f.write_text(t.replace(a, '\n- The same fact sheet cut into parts that open whole (read these, check that you see the first and the last row of each):\n' + '\n'.join(names) + a, 1))
print(len(parts), 'fact parts')
