#!/usr/bin/env python3
"""join_new.py <PAPER> <answers dir, one folder per job> <NEW work folder>: check the NEW jobs (every row once) and, with --write, put the result in git:
answers.csv + bank.csv get more times / cycles and an `extra` column; new questions go to bank.csv with the next qids (their answers come from make_answers.py ... new)."""
import csv, io, re, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P = sys.argv[1]; A, W = Path(sys.argv[2]), Path(sys.argv[3]); D = ROOT / f'research/jaiib/{P.lower()}/recalls'
rd = lambda p: list(csv.DictReader(p.open())); old = {b['qid']: b for b in rd(D / 'answers.csv')}; J, N = [], []
for d in sorted(A.glob(f'{P}_*'), key=lambda d: int(d.name.split('_')[-1])):
    k = d.name.split('_')[-1]; t = '\n'.join(f.read_text() for f in sorted(d.iterdir()))
    if not re.search(r'(?m)^\s*```', t): t = re.sub(r'\\([^\w\s])', r'\1', t)
    t = t.replace('\\_', '_').replace('\\|', '|'); j, n = [], []
    for m in re.finditer(r'(?m)^\s*(qid,rows,cycles,extra|new,question,numbers,form,syllabus_id,cycles,answers_seen,rows)\s*$', t):
        body = re.split(r'(?m)^\s*(?:```|qid,rows,cycles|new,question)', t[m.end():].lstrip('\n'))[0]
        x = list(csv.DictReader(io.StringIO(m[1] + '\n' + '\n'.join(l.strip() for l in body.splitlines() if l.strip()))))
        (j if m[1][0] == 'q' else n).extend(x)
    want = [r['row'] for r in rd(W / f'rows_{k}.csv')]; got = [v for r in j + n for v in re.findall(r'V\d+', r['rows'] or '')]; c = collections.Counter(got)
    print(f'## {k}: want {len(want)} got {len(got)} lost {sorted(set(want) - set(got))[:9]} twice {[v for v in c if c[v] > 1][:9]} foreign {sorted(set(got) - set(want))[:5]} | joined lines {len(j)} new {len(n)} no such qid {[r["qid"] for r in j if r["qid"] not in old][:5]} | {dict(collections.Counter(r["form"] for r in n))}')
    J += j; N += n
print('all: rows on old questions', sum(len(r['rows'].split()) for r in J), 'new questions', len(N), 'other', sum(r['syllabus_id'].strip() in ('OTHER', 'UNREADABLE') for r in N))
if '--write' in sys.argv:
    add = collections.defaultdict(lambda: [0, set(), []])
    for r in J: a = add[r['qid']]; a[0] += len(r['rows'].split()); a[1] |= {c.strip() for c in r['cycles'].split('|') if c.strip()}; a[2] += [r['extra'].strip()] if (r['extra'] or '').strip() else []
    def save(p, R, h):
        with p.open('w', newline='') as f: w = csv.DictWriter(f, h, extrasaction='ignore'); w.writeheader(); w.writerows(R)
    for name in ('answers.csv', 'bank.csv'):
        R = rd(D / name); h = list(R[0]) + ([] if 'extra' in R[0] else ['extra'])
        for r in R:
            r.setdefault('extra', '')
            if r['qid'] in add: a = add[r['qid']]; r['times'] = int(r['times']) + a[0]; r['cycles'] = ' | '.join(sorted({c.strip() for c in r['cycles'].split('|') if c.strip()} | a[1])); r['extra'] = '; '.join(x for x in (r['extra'], *a[2]) if x)
        if name == 'bank.csv':
            last = max(int(r['qid'].split('-')[1]) for r in R); oth = rd(D / 'bank_other.csv')
            for r in N:
                r = {**r, 'times': len(r['rows'].split()), 'extra': ''}
                if r['syllabus_id'].strip() in ('OTHER', 'UNREADABLE'): oth.append(r); continue
                last += 1; R.append({**r, 'qid': f'{P}-{last:04}'})
            save(D / 'bank_other.csv', oth, 'syllabus_id,form,question,numbers,cycles,times,answers_seen'.split(','))
        save(D / name, R, h); print(name, len(R))
