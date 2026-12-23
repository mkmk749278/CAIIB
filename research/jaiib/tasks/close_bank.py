#!/usr/bin/env python3
"""close_bank.py <PAPER>: put the checked answers into git: recalls/answers.csv (same_as joined, times added up) and facts/facts_all.csv with the new facts (N ids)."""
import csv, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; paper = sys.argv[1]; P = ROOT / f'research/jaiib/{paper.lower()}'
rd = lambda p: list(csv.DictReader(p.open()))
def wr(p, h, R):
    with p.open('w', newline='') as f: w = csv.DictWriter(f, h, extrasaction='ignore'); w.writeheader(); w.writerows(R)
Q = {r['qid']: r for r in rd(P / 'recalls/bank.csv')}; A = {r['qid']: r for r in rd(C / f'{paper}_ANSWERS.csv')}
def root(q, seen=()):
    s = A[q]['same_as'].strip() if q in A else ''
    return q if s not in Q or s == q or s in seen else root(s, (*seen, q))
grp = collections.defaultdict(list)
for q in Q: grp[root(q)].append(q)
out = []
for q, m in grp.items():
    cyc = sorted({c.strip() for x in m for c in Q[x]['cycles'].split('|') if c.strip()})
    out.append({**Q[q], **A[q], 'cycles': ' | '.join(cyc), 'times': sum(int(Q[x]['times']) for x in m), 'also': ' '.join(x for x in m if x != q)})
wr(P / 'recalls/answers.csv', 'qid,syllabus_id,form,question,numbers,cycles,times,state,answer,fids,site_answer,also'.split(','), out)
F = [r for r in rd(P / 'facts/facts_all.csv') if not r['fid'].startswith('N')]; N = rd(C / f'{paper}_NEWFACTS.csv')
for r in N: r['check'] = 'web' if r['check'] == 'missing' else r['check']
wr(P / 'facts/facts_all.csv', 'fid,syllabus_id,document,section,point,quote,kind,trap,check'.split(','), F + N)
print('questions', len(Q), 'after joining', len(out), collections.Counter(r['state'] for r in out), 'facts', len(F) + len(N), collections.Counter(r['check'] for r in F + N))
weak = {r['fid'] for r in F + N if r['check'] == 'web'}
print('answers that rest only on unconfirmed facts', sum(set(r['fids'].replace(',', ' ').split()) <= weak for r in out))
