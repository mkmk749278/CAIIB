#!/usr/bin/env python3
"""check_sources.py <PAPER> <SET> <folder of rule texts> [round] [-v]: pull every part of JAIIB_<PAPER>_SOURCES_<SET>, look for each quote word for word in the texts.
Writes .cache/jaiib/<PAPER>_SOURCES_<SET>.csv with a `check` column: ok / other:<file> / missing / web (text not in our folder) / concept."""
import csv, io, re, subprocess, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; D = str(ROOT / 'tools/drive/drive.sh')
H = 'syllabus_id,document,section,point,quote,kind,trap'.split(',')
a = [x for x in sys.argv[1:] if x != '-v']; paper, k, folder = a[:3]; rnd = '_' + a[3] if len(a) > 3 else ''
box = ROOT / f'.cache/jaiib/{paper}_SOURCES_{k}'; box.mkdir(parents=True, exist_ok=True)
subprocess.run([D, 'rclone', 'copy', f'gd:_gemini/handoff/JAIIB_{paper}_SOURCES_{k}', str(box), '--drive-export-formats', 'md,txt', '--include', 'from_gemini*'], check=True)
norm = lambda s: ' '.join(re.sub(r'[^a-z0-9%₹.]+', ' ', re.sub(r'\[?\d*\[|\]', ' ', s.lower())).replace('. ', ' ').split()).strip('. ')
T = {f.name: norm(f.read_text(errors='replace')) for f in Path(folder).rglob('*.txt')}
ID = {m[1]: n for n in T if (m := re.match(r'(1\d{4})_', n))}
syl = re.findall(r'^- ([A-D]\d+\.\d+) ', (ROOT / f'research/jaiib/{paper.lower()}/syllabus_official.md').read_text(), re.M)
rows, bad = [], []
files = sorted(box.glob(f'from_gemini*{rnd}*'))
if any('part1' in f.name for f in files): files = [f for f in files if 'part' in f.name]  # a first save that part1 repeats
for f in files:
    t = f.read_text(encoding='utf-8-sig', errors='replace').replace('\r', '')
    t = re.sub(r'(?m) +$', '', re.sub(r'\\([-\\`*_{}\[\]()#+.!|>~=<:$&@%/"])', r'\1', t)); n = 0
    for block in re.split(r'(?m)^(?=syllabus_id,document)', t)[1:]:
        for r in csv.reader(io.StringIO('\n'.join(l for l in re.split(r'(?m)^```', block)[0].split('\n')[1:] if l.strip()))):
            if len(r) == len(H): rows.append(dict(zip(H, r))); n += 1
            else: bad.append((f.name[-12:], len(r), ','.join(r)[:120]))
    print(f'{n:5} rows  {f.name}')
for r in rows:
    q = norm(r['quote']); d = r['document'].strip(); m = re.search(r'\b1\d{4}\b', d)
    name = next((n for n in T if n[:-4] in d), None) or (m and ID.get(m[0]))
    if not q: r['check'] = 'concept' if r['kind'].strip() == 'concept' or r['document'].strip().lower() in ('none', '') else 'no quote'
    elif name and q in T[name]: r['check'] = 'ok'
    elif o := [n for n in T if len(q.split()) > 4 and q in T[n]]: r['check'] = 'other:' + o[0]
    else: r['check'] = 'missing' if name else 'web'
c = collections.Counter(r['check'].split(':')[0] for r in rows); u = {r['syllabus_id'].split('.')[0] for r in rows}
print('rows', len(rows), dict(c), 'broken', len(bad), bad[:3]); n = collections.Counter(r['syllabus_id'] for r in rows)
print('unknown ids', [x for x in n if x not in syl], '| sub-topics without a row', [s for s in syl if s.split('.')[0] in u and not n[s]], '| with 1-2', [s for s in syl if 0 < n[s] < 3])
print('web', collections.Counter(r['document'][:70] for r in rows if r['check'] == 'web').most_common(14))
num = lambda s: set(re.findall(r'\d+(?:\.\d+)?', s.replace(',', '')))
print('figure in point, not in quote', sum(bool(num(r['point']) - num(r['quote'])) for r in rows))
if '-v' in sys.argv:
    for r in rows:
        if r['check'] in ('missing', 'no quote'): print(' ', r['syllabus_id'], r['document'][:30], r['section'][:20], '|', r['quote'][:120])
out = ROOT / f'.cache/jaiib/{paper}_SOURCES_{k}.csv'
w = csv.DictWriter(out.open('w', newline=''), H + ['check']); w.writeheader(); w.writerows(rows)
