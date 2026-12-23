#!/usr/bin/env python3
"""collect.py <PAPER> <PAPERS|PAGES|…> [folder with the input files]: pull EVERY part of a Gemini answer (handoff.py keeps only the last),
join the csv rows, check them, write .cache/jaiib/<PAPER>_<KIND>.csv. Raw rows stay out of git (public repo); the joined file goes to Drive."""
import csv, io, re, subprocess, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; D = str(ROOT / 'tools/drive/drive.sh')
COL = 'cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence'.split(',')
paper, kind = sys.argv[1:3]; box = ROOT / f'.cache/jaiib/{paper}_{kind}'; box.mkdir(parents=True, exist_ok=True)
subprocess.run([D, 'rclone', 'copy', f'gd:_gemini/handoff/JAIIB_{paper}_{kind}', str(box), '--drive-export-formats', 'md,txt', '--include', 'from_gemini*'], check=True)
syl = set(re.findall(r'^- ([A-D]\d+\.\d+) ', (ROOT / f'research/jaiib/{paper.lower()}/syllabus_official.md').read_text(), re.M))
rows, bad = [], []
for f in sorted(box.glob('from_gemini*')):
    t = f.read_text(encoding='utf-8-sig', errors='replace').replace('\r', ''); n = 0
    t = re.sub(r'\\([-\\`*_{}\[\]()#+.!|>~=<:$&@%/])', r'\1', t)  # Google Docs export escapes; two spaces end each line
    t = re.sub(r'(?m) +$', '', t)
    for block in re.split(r'(?m)^(?=cycle,exam_date)', t)[1:]:
        block = re.split(r'(?m)^```', block)[0]
        for r in csv.reader(io.StringIO('\n'.join(l for l in block.split('\n')[1:] if l.strip()))):
            if len(r) == len(COL): rows.append(dict(zip(COL, r), part=f.name)); n += 1
            else: bad.append((f.name, len(r), ','.join(r)[:110]))
    print(f'{n:5} rows  {f.name}')
print('total', len(rows), 'broken lines', len(bad), *bad[:5], sep='\n  ')
print('unknown ids', collections.Counter(r['syllabus_id'] for r in rows if r['syllabus_id'] not in syl).most_common(8))
print('cycles', sorted(collections.Counter(r['cycle'] for r in rows).items()))
print('no answer', sum(r['claimed_answer'].strip().lower() in ('', 'not given') for r in rows), 'exact repeats', len(rows) - len({(r['source_url'], r['question'], r['numbers_given']) for r in rows}))
c = collections.Counter(r['source_url'].strip() for r in rows)
if len(sys.argv) > 3:
    for f in sorted(Path(sys.argv[3]).glob('*.txt')):
        t = f.read_text(errors='replace'); u = t.split('\n')[0].strip()
        q = len(re.findall(r'(?m)^\s*(?:Q\.? ?\d+|\d{1,3}\s*[.)])', t))
        print(f'{c.pop(u, 0):5} rows, about {q:4} numbered lines  {f.name[:95]}')
    # invented rows: most of the row's words are not on its page
    src = {(x := f.read_text(errors='replace')).split('\n')[0].strip(): x.lower() for f in Path(sys.argv[3]).glob('*.txt')}
    skip = set('question recalled topic under which what that with from does following about numerical recall case study shift'.split()); odd = []
    for r in rows:
        w = [x for x in re.findall(r'[a-z0-9]{4,}', (r['question'] + ' ' + r['numbers_given']).lower()) if x not in skip]
        s = src.get(r['source_url'].strip())
        if s and w and sum(x in s for x in w) / len(w) < .6: odd.append((r['question'][:100], r['source_url'][-40:]))
    print('rows whose words are mostly not on their page:', len(odd), *odd[:12], sep='\n  ')
if c: print('rows from links not in the input:', dict(c))
out = ROOT / f'.cache/jaiib/{paper}_{kind}.csv'
w = csv.DictWriter(out.open('w', newline=''), COL + ['part']); w.writeheader(); w.writerows(rows)
subprocess.run([D, 'rclone', 'copyto', str(out), f'gd:JAIIB/{paper}/research/{out.name}'], check=True)
