#!/usr/bin/env python3
"""refresh_checks.py <PAPER> <folder of rule texts>: look again for the unconfirmed quotes of facts_all.csv after more texts were fetched; only web -> ok, never back."""
import csv, re, sys, collections
from pathlib import Path
P = Path(__file__).resolve().parents[1] / sys.argv[1].lower() / 'facts/facts_all.csv'
norm = lambda s: ' '.join(re.sub(r'[^a-z0-9%₹.]+', ' ', re.sub(r'\[?\d*\[|\]', ' ', s.lower())).replace('. ', ' ').split()).strip('. ')
T = [norm(f.read_text(errors='replace')) for f in Path(sys.argv[2]).rglob('*.txt')]; F = list(csv.DictReader(P.open()))
for r in F:
    q = norm(r['quote'])
    if r['check'] == 'web' and len(q.split()) > 4 and any(q in t for t in T): r['check'] = 'ok'
w = csv.DictWriter(P.open('w', newline=''), list(F[0])); w.writeheader(); w.writerows(F); c = collections.Counter(r['check'] for r in F); print(c)
weak = {r['fid'] for r in F if r['check'] == 'web'}
print('answers only on unconfirmed facts', sum(bool(r['fids'].strip()) and set(r['fids'].replace(',', ' ').split()) <= weak for r in csv.DictReader((P.parents[1] / 'recalls/answers.csv').open())))
