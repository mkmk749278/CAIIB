#!/usr/bin/env python3
"""apply_proof.py <answer.md> <folder of rule texts>: take Gemini's proof rows (paper,fid,verdict,section,point,quote,source), check each quote by machine
in the whole Income-tax Act 2025 and in every fetched page, and update facts_all.csv. A quote that is not found keeps check = web."""
import csv, re, sys, io, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]; md = Path(sys.argv[1]).read_text()
norm = lambda s: ' '.join(re.sub(r'[^a-z0-9%]+', ' ', s.lower().replace(',', '')).split())
ACT = norm(next(Path(sys.argv[2]).rglob('income_tax_act_2025_full.txt')).read_text()); PAGES = [norm(p.read_text(errors='replace')) for p in Path(sys.argv[2]).rglob('*.txt')]
if not re.search(r'(?m)^\s*```', md): md = re.sub(r'\\([^\w\s])', r'\1', md).replace('\\_', '_')  # the Docs export escaped everything
md = md.replace('\\_', '_') if '\\_' in md else md
i = md.index('paper,fid,verdict'); body = '\n'.join(l.strip() for l in re.split(r'(?m)^\s*```\s*$', md[i:])[0].splitlines() if l.strip()); P = [r for r in csv.DictReader(io.StringIO(body)) if (r['fid'] or '').strip() and re.fullmatch('[A-Z]+', r['paper'] or '')]; P = [r for r in P if r['verdict']]
print('rows', len(P), 'broken', sum(None in r or r['source'] is None for r in P))
c = collections.Counter(); lost = []
for paper in {r['paper'] for r in P}:
    f = ROOT / paper.lower() / 'facts/facts_all.csv'; F = list(csv.DictReader(f.open())); by = {r['fid']: r for r in F}
    for r in (x for x in P if x['paper'] == paper):
        o = by.get(r['fid'])
        if not o: c['no such fid'] += 1; continue
        o['today'] = r['verdict'].strip() + (' ' + r['section'].strip() if r['section'].strip().startswith('COMING') else '')
        if r['verdict'].strip() == 'SAME': c['SAME'] += 1; continue
        if r['verdict'].strip() == 'NOTFOUND': c['NOTFOUND'] += 1; o['check'] = 'drop'; continue  # no official text says it: never taught
        q = norm(r['quote']); inact = len(q.split()) > 3 and q in ACT; page = len(q.split()) > 3 and any(q in t for t in PAGES)
        k = 'ok' if inact or page else 'web'; c[r['verdict'], k] += 1
        if k == 'web': lost.append((paper, r['fid'], r['verdict'], r['quote'][:70], r['source'][:60]))
        if not r['quote'].strip(): o['point'] = r['point']; continue  # a rule or form only: our old source stays
        o.update(document='income_tax_act_2025_full.txt' if inact else r['source'], section=r['section'], point=r['point'], quote=r['quote'], check=k)
    if '--dry' in sys.argv: continue
    w = csv.DictWriter(f.open('w', newline=''), list(F[0]) + ([] if 'today' in F[0] else ['today'])); w.writeheader(); w.writerows(F)
print(dict(c)); [print(*x) for x in lost]
