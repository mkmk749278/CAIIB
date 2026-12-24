#!/usr/bin/env python3
"""refresh_checks.py <PAPER> <folder of rule texts>: look again for the unconfirmed quotes of facts_all.csv after more texts were fetched; only web -> ok, never back."""
import csv, re, sys, collections, pickle
from pathlib import Path
P = Path(__file__).resolve().parents[1] / sys.argv[1].lower() / 'facts/facts_all.csv'
norm = lambda s: ' '.join(re.sub(r'[^a-z0-9%₹.]+', ' ', re.sub(r'\[?\d*\[|\]', ' ', s.lower())).replace('. ', ' ').split()).strip('. ')
C = Path(sys.argv[2]) / f'.norm_{sys.argv[1]}.pkl'; old = pickle.loads(C.read_bytes()) if C.exists() else {}  # our own cache: cleaned texts by file and time
T = {(str(f), f.stat().st_mtime): None for f in Path(sys.argv[2]).rglob('*.txt')}
for k in T: T[k] = old.get(k) or norm(Path(k[0]).read_text(errors='replace'))
C.write_bytes(pickle.dumps(T)); T = '\n'.join(T.values()); F = list(csv.DictReader(P.open()))
for r in F:
    q = norm(r['quote'])
    if r['check'] == 'web' and len(q.split()) > 4 and q in T: r['check'] = 'ok'
w = csv.DictWriter(P.open('w', newline=''), list(F[0])); w.writeheader(); w.writerows(F); c = collections.Counter(r['check'] for r in F); print(c)
weak = {r['fid'] for r in F if r['check'] == 'web'}
A = P.parents[1] / 'recalls/answers.csv'
if A.exists(): print('answers only on unconfirmed facts', sum(bool(r['fids'].strip()) and set(r['fids'].replace(',', ' ').split()) <= weak for r in csv.DictReader(A.open())))
