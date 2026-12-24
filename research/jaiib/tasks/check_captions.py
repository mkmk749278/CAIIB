#!/usr/bin/env python3
"""check_captions.py <PAPER> <answers dir> <work dir> [batch...]: read Gemini's caption rows, check them against our caption texts and write .cache/jaiib/<PAPER>_CAPTIONS.csv.
Per batch: rows, files without rows, time marks that do not exist in the video, ids outside the syllabus, how far into each long file the rows go."""
import csv, io, re, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P, A, W = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]) / sys.argv[1]
ids = set(re.findall(r'(?m)^- ([A-D]\d+\.\d+) ', (ROOT / f'research/jaiib/{P.lower()}/syllabus_official.md').read_text()))
H = 'cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence'.split(',')
sec = lambda t: sum(int(x) * 60 ** i for i, x in enumerate(reversed(re.sub(r'[\[\]\s]', '', t).split(':'))))
allrows = []
for d in sorted(A.glob(f'{P}_*'), key=lambda d: int(re.search(r'_(\d+)$', d.name)[1])):
    k = d.name.split('_')[-1]
    if sys.argv[4:] and k not in sys.argv[4:]: continue
    clean = lambda x: x if re.search(r'(?m)^\s*```', x) else re.sub(r'\\([^\w\s])', r'\1', x)  # each file by itself: Docs escapes some answers, not others
    t = '\n'.join(clean(f.read_text()) for f in sorted(d.iterdir())).replace('watch?v=', '')
    t = t.replace('\\_', '_'); rows = []
    for part in re.split(r'cycle,exam_date,shift[^\n]*\n', t)[1:]:
        body = '\n'.join(l.strip() for l in re.split(r'(?m)^\s*```', part)[0].splitlines() if l.strip())
        rows += [r for r in csv.reader(io.StringIO(body))]
    bad = [r for r in rows if len(r) != 11]; rows = [dict(zip(H, r)) for r in rows if len(r) == 11]
    F = {}
    for f in (W / f'txt_{k}' / '.full').glob('*.txt'): F[f.stem] = {sec(m) for m in re.findall(r'(?m)^\[(\d+:\d\d)\]', f.read_text())}
    sent = {l.split('\t')[0][:11] for l in (W / f'txt_{k}/_index.txt').read_text().splitlines()}
    n = collections.Counter(); off = []; odd = collections.Counter()
    for r in rows:
        v = r['source_url'].strip().split('/')[-1][:11]; n[v] += 1
        try: s = sec(r['timestamp'])
        except ValueError: off.append((v, r['timestamp'])); continue
        if v not in F or not any(abs(s - m) <= 40 for m in F[v]): off.append((v, r['timestamp']))
        elif s not in F[v]: odd['between marks'] += 1
        if r['syllabus_id'].strip() not in ids: odd['no id'] += 1
        odd[r['confidence'].split()[0].strip(',;') if r['confidence'].split() else '?'] += 1
    print(f'## {k}: rows {len(rows)} broken {len(bad)} | wrong marks {len(off)} {off[:4]} | {dict(odd)}')
    for v in sorted(sent):
        s = [sec(r['timestamp']) for r in rows if v in r['source_url'] and re.match(r'[\[\d]', r['timestamp'].strip())]
        print(f'   {v} rows {n[v]:3d}  first {min(s, default=0)//60}m last {max(s, default=0)//60}m of {max(F[v], default=0)//60}m')
    allrows += rows
if not sys.argv[4:]:
    # videos that cover all four papers: folders ALL_<n>, ids written "<PAPER>:B6.6"; the caption text is any batch of ours that holds the video
    marks = {}
    for f in W.parent.glob('*/txt_*/.full/*.txt'): marks.setdefault(f.stem, {sec(m) for m in re.findall(r'(?m)^\[(\d+:\d\d)\]', f.read_text())})
    got = []; broken = off = noid = 0
    for f in sorted(A.glob('ALL_*/*')):
        t = f.read_text(); t = (t if re.search(r'(?m)^\s*```', t) else re.sub(r'\\([^\w\s])', r'\1', t)).replace('\\_', '_')
        for part in re.split(r'cycle,exam_date,shift[^\n]*\n', t)[1:]:
            for r in csv.reader(io.StringIO('\n'.join(l.strip() for l in re.split(r'(?m)^\s*```', part)[0].splitlines() if l.strip()))):
                if len(r) != 11: broken += 1; continue
                r = dict(zip(H, r)); q, _, i = r['syllabus_id'].strip().partition(':')
                if q != P: continue
                r['syllabus_id'] = i; got.append(r); noid += i not in ids
                try: off += not any(abs(sec(r['timestamp']) - m) <= 40 for m in marks.get(r['source_url'].strip().split('/')[-1][:11], ()))
                except ValueError: off += 1
    print(f'## ALL: {P} rows {len(got)} broken (all papers) {broken} wrong marks {off} ids outside the syllabus {noid}'); allrows += got
    with (ROOT / f'.cache/jaiib/{P}_CAPTIONS.csv').open('w', newline='') as f: w = csv.DictWriter(f, H); w.writeheader(); w.writerows(allrows)
    print('all', len(allrows))
