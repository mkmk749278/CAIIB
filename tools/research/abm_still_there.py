#!/usr/bin/env python3
"""ABM: do the words that proved each past question (FIN / LEFT answers, 23 Dec 2026) still stand after later polishing?
  abm_still_there.py [base commit]   every quote that stood in the voice at the base commit is looked up in today's voice:
  same words, or a reworded line (75 % of its words in one line or two neighbours, same class). Prints the ones that are gone, with today's nearest line.
qcheck.py has no ABM questions (it reads the ABFM / BRBL plans), so "0 open" there says nothing about ABM."""
import collections, glob, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
base = sys.argv[1] if len(sys.argv) > 1 else 'a'
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', s.lower().replace('^', '')).strip()
lines = lambda t: [(i, norm(x)) for i, x in re.findall(r'(?m)^([NRM]\d+\w*) · (.*)$', t)]
def old(p): return subprocess.run(['git', 'show', f'{base}:{p}'], capture_output=True, text=True).stdout
P = sorted(glob.glob('course/abm/*/*/script_class.md'))
def load(p): return p.split('/')[3], lines(old(p)), lines(open(p).read())
STOP = set('a an the of to in is and or for it that this as by on at be are with not'.split())
def near(q, L):
    w = [x for x in q.split() if x not in STOP] or q.split(); best = (0, '', '')
    for (i, a), (_, b) in zip(L, L[1:] + [('', '')]):
        s = set(f'{a} {b}'.split()); r = sum(x in s for x in w) / len(w)
        if r > best[0]: best = (r, i, a)
    return best
def test(j):
    q, cl, L = j; return q, cl, near(q, L)
if __name__ == '__main__':
    with ProcessPoolExecutor() as ex:
        D = {c: (o, n) for c, o, n in ex.map(load, P)}
        OLD = {c: ' '.join(x for _, x in o) for c, (o, _) in D.items()}; NEW = {c: ' '.join(x for _, x in n) for c, (_, n) in D.items()}; ALL = ' '.join(NEW.values())
        Q = set(); cnt = collections.Counter()
        for f in glob.glob('research/abm/inbox/gemini_ABM_*'):
            if not re.search(r'_(FIN[A-D]|LEFT|[A-D]CHECK)', f): continue
            for q in re.findall(r'["“]([^"”\n]{20,})["”]', open(f, encoding='utf-8', errors='replace').read()):
                for b in re.split(r'\.\.\.|…', q):
                    if len(norm(b).split()) > 3: Q.add(norm(b))
        todo = []
        for q in Q:
            c = [x for x in OLD if q in OLD[x]]
            if not c: cnt['not in the base text'] += 1
            elif q in ALL: cnt['same words'] += 1
            else: todo.append((q, c, [l for x in c for l in D[x][1]]))
        gone = []
        for q, c, (r, i, a) in ex.map(test, todo, chunksize=20):
            if r >= .75: cnt['reworded'] += 1
            else: cnt['GONE?'] += 1; gone.append((c, r, q, i, a))
    print(dict(cnt))
    for c, r, q, i, a in sorted(gone): print(f'{"/".join(c)} {r:.2f} | {q[:330]}\n      now {i}: {a[:330]}')
