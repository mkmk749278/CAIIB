#!/usr/bin/env python3
"""One bank of distinct recalled questions, and one table of all facts, for a subject: python3 -I tools/research/bank.py abfm|brbl
Reads research/<s>/recalls/recalls_*.csv and the fact tables in research/<s>/inbox; writes recalls/bank.csv (qid, how many sources and exams) and facts_all.csv (fid)."""
import csv, glob, os, io, re, sys, collections
S = sys.argv[1]; R = f'research/{S}/'
ids = dict(re.findall(r'(?m)^- ([A-F]\d+\.\d+)\s+(.*)', open(R + 'syllabus_official.md', encoding='utf-8').read()))
key = lambda i: (i[0], *map(int, i[1:].split('.')))
STOP = set('the a an of in is are was to for and or which what following on by with as from that it its be find calculate given question questions asked about under based case study numerical concept related regarding not between'.split())
def words(q): return frozenset(re.sub(r'(ies|es|s|ing|ed)$', '', w) if len(w) > 4 else w for w in re.findall(r'[a-z0-9.]+', q.lower()) if w.strip('.') and w not in STOP)
def same(a, b):
    if not a or not b: return a == b
    na, nb = ({w for w in x if w[0].isdigit()} for x in (a, b)); k = len(a & b)
    if na and nb and na != nb and len(na & nb) < 3: return False
    return k / len(a | b) >= .6 or (len(na & nb) >= 3 and k / min(len(a), len(b)) >= .6)
def load(f): return list(csv.DictReader(open(f, encoding='utf-8')))
MON = dict(zip('jan feb mar apr may jun jul aug sep oct nov dec'.split(), range(1, 13)))
def cyc(c):   # 'Dec 2025' and '2025-12' are one cycle
    m = re.fullmatch(r'([A-Za-z]{3})[a-z]* (20\d\d)', c.strip()); return f'{m[2]}-{MON[m[1].lower()]:02d}' if m and m[1].lower() in MON else c.strip()
# The web recalls are grouped first, then the captions: a question keeps its number (qid) for ever, because the proof answers use it.
web = R + 'recalls/recalls_web.csv'; more = [f for f in sorted(glob.glob(R + 'recalls/recalls_*.csv')) if f != web]
G = collections.defaultdict(list); out = []; rows = []
num = lambda w: sum(x[0].isdigit() for x in w) >= 2
def add(rs, batch):
    for r in rs:
        r['cycle'] = cyc(r['cycle']); r['batch'] = batch; w = words(r['question'] + ' ' + r['numbers_given']); rows.append(r)
        for g in G[r['syllabus_id']]:
            # a caption row that brings figures is a new question if the older ones had none
            if any(same(w, x) for x in g['w']) and not (g['batch'] != batch and num(w) and not any(map(num, g['w']))): break
        else: g = {'w': [], 'r': [], 'batch': batch}; G[r['syllabus_id']].append(g)
        g['w'].append(w); g['r'].append(r)
    for i in G:
        n = max([g.get('n', 0) for g in G[i]] or [0])
        for g in sorted((g for g in G[i] if 'n' not in g), key=lambda g: -len(g['r'])): n += 1; g['n'] = n
add(load(web), 'web')
for f in more: add(load(f), re.search(r'recalls_(.*)\.csv', f)[1])
for i in sorted((x for x in G if x in ids), key=key) + sorted(x for x in G if x not in ids):
    for g in sorted(G[i], key=lambda g: g['n']):
        W = g['r']
        b = max([r for r in W if r['batch'] == g['batch']], key=lambda r: (bool(r['numbers_given']), len(r['question']))); cy = sorted({r['cycle'] for r in W} - {'unknown', ''})
        out.append(dict(qid=f"{i}-{g['n']}", syllabus_id=i, question=b['question'], numbers_given=b['numbers_given'], printed_answers=' // '.join(sorted({r['claimed_answer'] for r in W} - {'not given', ''})), times=len(W), sources=len({r['source_url'] for r in W}), cycles=' '.join(c.replace(' ', '_') for c in cy), source_url=b['source_url'], batch=g['batch']))
w = csv.DictWriter(open(R + 'recalls/bank.csv', 'w', encoding='utf-8'), fieldnames=list(out[0])); w.writeheader(); w.writerows(out)
F = []; seen = set()
for f in sorted(glob.glob(R + f'inbox/*_{S.upper()}_*')):
    if 'RECALLS' in f or 'LINKS' in f: continue
    H = None
    for l in open(f, encoding='utf-8').read().replace('\r', '').split('\n'):
        l = l.strip()
        if 'syllabus_id' in l and 'quote' in l: md = l[0] == '|'; H = [c.strip() for c in (l.strip('|').split('|') if md else next(csv.reader(io.StringIO(l))))]; continue
        if not H or not l: continue
        r = [c.strip() for c in l.strip('|').split('|')] if md else next(csv.reader(io.StringIO(l)))
        if not md and len(r) > len(H): k = H.index('quote'); z = len(H) - k - 1; r = r[:k] + [', '.join(r[k:len(r) - z])] + r[len(r) - z:]   # a comma in an unquoted quote
        if not r: continue
        m = re.match(r'\**([A-F]\d+\.\d+)', r[0])
        if not m or len(r) != len(H): continue
        d = dict(zip(H, r)); p = d.get('point') or d.get('formula_or_point') or ''; k = (m[1], re.sub(r'\W+', '', p.lower())[:90])
        if not p or k in seen: continue
        seen.add(k); src = ' '.join(x for x in (d.get('source') or d.get('source_url') or d.get('document') or '', d.get('section', '')) if x)
        F.append(dict(syllabus_id=m[1], point=(d['name'] + ': ' if d.get('name') else '') + p, source=src, quote=d['quote'].strip('`"'), other=d.get('other_version', ''), trap=d.get('trap') or d.get('common_mistake') or '', file=re.sub('^gemini_', '', os.path.basename(f))[:-3]))
F.sort(key=lambda d: key(d['syllabus_id'])); c = collections.Counter(d['syllabus_id'] for d in F); k = lambda d: (d['syllabus_id'], re.sub(r'\W+', '', d['point'].lower())[:200])
fix = {}
try: fix = {r['fid']: r['first_words'] for r in csv.DictReader(open(R + 'fact_fixes.csv', encoding='utf-8'))}
except FileNotFoundError: pass
try: old = {k(r): r['fid'] for r in csv.DictReader(open(R + 'facts_all.csv', encoding='utf-8'))}   # a fact keeps its number for ever
except FileNotFoundError: old = {}
for d in F:
    for v, w in fix.items():
        if d['syllabus_id'] == v.split('f')[0] and d['point'].startswith(w): old[k(d)] = v
# JUNK: answer rows ("YES") that slipped into the facts
F = [d for d in F if len(d['point']) > 11]
top = collections.Counter()
for v in old.values(): i, n = v.split('f'); top[i] = max(top[i], int(n))
for d in F:
    d['fid'] = old.get(k(d))
    if not d['fid']: top[d['syllabus_id']] += 1; d['fid'] = f"{d['syllabus_id']}f{top[d['syllabus_id']]}"
try:   # corrections by Claude, with the reason: fid,first_words,point,other,trap,why
    X = {r['fid']: r for r in csv.DictReader(open(R + 'fact_fixes.csv', encoding='utf-8'))}
except FileNotFoundError: X = {}
for d in F:
    if d['fid'] in X: d.update({c: X[d['fid']][c] for c in ('point', 'other', 'trap')})
# SOURCES: a better source and quote for a fact (fact_sources.csv); opened ones only replace
sp = f'research/{S}/fact_sources.csv'
if os.path.exists(sp):
    G = {r['fid']: r for r in csv.DictReader(open(sp)) if r['check'] in ('library', 'page', 'not opened')}
    for d in F:
        if d.get('fid') in G: d['source'], d['quote'] = G[d['fid']]['source'], G[d['fid']]['quote']
w = csv.DictWriter(open(R + 'facts_all.csv', 'w', encoding='utf-8'), fieldnames=['fid', 'syllabus_id', 'point', 'source', 'quote', 'other', 'trap', 'file']); w.writeheader(); w.writerows(F)
print(S, len(rows), 'recalls ->', len(out), 'distinct', dict(sorted(collections.Counter(o['syllabus_id'][0] for o in out).items())), '| facts', len(F), dict(sorted(collections.Counter(d['syllabus_id'][0] for d in F).items())), '| no fact', [i for i in ids if not c[i]], '| fewer than 3 facts', sum(0 < c[i] < 3 for i in ids))
