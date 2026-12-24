#!/usr/bin/env python3
"""close_bank2.py <PAPER> [--write]: second answers round into git, after check_answers.py was clean for these jobs (it reads .cache/jaiib/<PAPER>_ANSWERS.csv / _NEWFACTS.csv).
New questions are added to answers.csv (same_as joined to the line they repeat); an old line gets the fuller answer when Gemini did not say "same". New facts are appended. Can run after each part: lines already in are skipped."""
import csv, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; P = sys.argv[1]; D = ROOT / f'research/jaiib/{P.lower()}'; rd = lambda p: list(csv.DictReader(p.open()))
O = rd(D / 'recalls/answers.csv'); H = list(O[0]); O = {r['qid']: r for r in O}; B = {r['qid']: r for r in rd(D / 'recalls/bank.csv')}; A = rd(C / f'{P}_ANSWERS.csv'); inn = {x for r in O.values() for x in [r['qid'], *r['also'].split()]}
home = {x: q for q, r in O.items() for x in [q, *r['also'].split()]}; n = collections.Counter(); wrong = []; late = []
for a in A:
    q, ans = a['qid'].strip(), a['answer'].strip()
    if q in O and ans.lower().strip('".') == 'same': n['extra: same'] += 1; continue
    if q in O and a['state'].strip() in ('WRONG', 'PARTLY', 'GAP', 'CHANGED', 'COVERED') and O[q].get('extra') and O[q]['answer'] != ans:
        if a['state'].strip() == 'WRONG': wrong.append((q, O[q]['answer'][:200], ans[:200], a['site_answer'][:120]))
        O[q].update(answer=ans, fids=a['fids']); n['extra: ' + a['state'].strip()] += 1; continue
    if q in inn: n['already in'] += 1; continue
    late.append(a)
new = {a['qid'].strip(): a for a in late}
def root(q, seen=()):
    s = new[q]['same_as'].strip() if q in new else ''
    if s in seen: return min(q, *seen[seen.index(s):])  # two lines that point at each other
    return home.get(q, q) if not s or s == q or (s not in new and s not in home) else root(s, (*seen, q))
for q, a in new.items():
    if root(q) == q: O[q] = {h: '' for h in H} | {h: B[q].get(h, '') for h in H if h in B[q]} | {h: a[h] for h in ('state', 'answer', 'fids', 'site_answer')} | {'also': ''}; n['new: ' + a['state']] += 1
for q in new:
    r = root(q)
    if r != q: t = O[r]; t['times'] = int(t['times']) + int(B[q]['times']); t['cycles'] = ' | '.join(sorted({c.strip() for c in (t['cycles'] + '|' + B[q]['cycles']).split('|') if c.strip()})); t['also'] = (t['also'] + ' ' + q).strip(); n['joined to a line that asks the same'] += 1
F = rd(D / 'facts/facts_all.csv'); have = {r['fid'] for r in F}; N = [r for r in rd(C / f'{P}_NEWFACTS.csv') if r['fid'] not in have]
for r in N: r['check'] = 'web' if r['check'] == 'missing' else r['check']
allf = have | {r['fid'] for r in N}; weak = {r['fid'] for r in F + N if r['check'] == 'web'}
used = {q: set(r['fids'].replace(',', ' ').replace(';', ' ').split()) for q, r in O.items()}
print(dict(n)); print('questions', len(O), 'new facts', len(N), dict(collections.Counter(r['check'] for r in N)), '| on unconfirmed facts only', sum(bool(u) and u <= weak for u in used.values()), '| bank lines without an answer yet', sum(q not in {x for r in O.values() for x in [r['qid'], *r['also'].split()]} for q in B))
for w in wrong: print('OUR ANSWER WAS WRONG?', *w, sep='\n   ')
if '--write' in sys.argv:
    for p, h, R in ((D / 'recalls/answers.csv', H, O.values()), (D / 'facts/facts_all.csv', list(F[0]), F + [{'today': '', **r} for r in N])):
        with p.open('w', newline='') as f: w = csv.DictWriter(f, h, extrasaction='ignore'); w.writeheader(); w.writerows(R)
