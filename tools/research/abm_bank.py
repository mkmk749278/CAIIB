#!/usr/bin/env python3
"""ABM: one bank from every recall file, then the importance map.
  python3 tools/research/abm_bank.py
Reads research/abm/recalls/recalls_*.csv; writes bank.csv (one row per distinct question: how many sources and
exam cycles recall it, all links) and importance_map.md, and the asked_* columns of coverage.csv."""
import collections, csv, glob, re
R = 'research/abm/'
WHEN = {**dict.fromkeys(('may', 'jun', 'june', 'jul', 'july', 'sep'), '06'), **dict.fromkeys(('nov', 'dec'), '12')}
STOP = set('the a an of in is are was to for and or which what following on by with as from that it its be find calculate given question asked about'.split())

def cycle(s):
    if 'Jan 2022' in s: return '2021-12'            # the Nov-Dec 2021 exam was held in January 2022
    y = re.search(r'20\d\d', s); m = re.search(r'may|june?|july?|sep|nov|dec', s.lower())
    return f'{y[0]}-{WHEN[m[0]]}' if y and m else 'unknown'

def words(q): return frozenset(w for w in re.findall(r'[a-z0-9.]+', q.lower()) if w.strip('.') and w not in STOP)
def same(a, b):
    if not a or not b: return a == b
    na, nb = ({w for w in x if w[0].isdigit()} for x in (a, b))
    k = len(a & b); return k / len(a | b) >= .6 or (len(na & nb) >= 3 and k / min(len(a), len(b)) >= .6)

# recalls filed under the wrong sub-topic, found while the lesson plans were checked; None = not in the ABM syllabus
MOVE = {'COO receives customer feedback about slow response': 'B2.2', 'newly appointed COO faces issues': None,
    'COO of a mid-sized bank is concerned about rising': None, 'statements on credit rating models are correct': 'C7.5',
    'faces headwinds from Bangladesh imports': 'C7.2', 'BATNA': 'B6.8', 'First stage of money laundering': None,
    'Periodic KYC updation interval': None, 'resolution framework applies to stressed MSMEs': 'C9.7'}

# questions filed under attitude / self-development (B2.3, B2.5) that belong to another topic (found by the B04 script's proof)
REFILE = [('Johari', 'B2.5'), ('PQR Bank', 'B4.2'), ('ompensation', 'B4.2'), ('Role Analysis Technique|role ambiguity|role occupant|take charge of the new role', 'B3.5'),
          ('Pareek and Rao', 'B1.3'), ('Erikson|life stage|Type A', 'B3.1'), ('job enlargement|Maslow|Vroom|Alderfer|Herzberg', 'B3.4'),
          ('[Jj]ob analysis|[Jj]ob [Dd]escription|qualifications and experience required', 'B3.5'), ('[Kk]nowledge management', 'B7.7'),
          ('learning theor|training evaluation|earning and development|adult learning', 'B2.2'), ('attrition|talent management', 'B2.6'), ('career anchor', 'B2.4'), ('Rabble', 'B1.1')]

rows = []
for f in sorted(glob.glob(R + 'recalls/recalls_*.csv')):
    for r in csv.DictReader(open(f)): rows.append({**r, 'file': f[-6:-4]})
for r in rows:
    for k, v in MOVE.items():
        if k in r['question']: r['syllabus_id'] = v or 'out'
    if r['syllabus_id'].strip() in ('B2.3', 'B2.5'): r['syllabus_id'] = next((v for k, v in REFILE if re.search(k, r['question'])), r['syllabus_id'])
old = [r for r in rows if not re.fullmatch(r'[ABCD]\d+\.\d+', r['syllabus_id'].strip())]
groups = collections.defaultdict(list)
for r in rows:
    if r in old: continue
    w = words(r['question'] + ' ' + (r['numbers_given'] or '')); G = groups[r['syllabus_id'].strip()]
    for g in G:
        if any(same(w, x) for x in g['w']): break
    else: g = {'w': [], 'r': []}; G.append(g)
    g['w'].append(w); g['r'].append(r)

cov = list(csv.DictReader(open(R + 'coverage.csv'))); out, stat = [], {}
RANK = {'2': 0, '3': 1, '4': 1, '5': 1, '6': 2}
def src(r): return re.sub(r'[?#&].*', '', r['source_url']) if 'youtu.be' in r['source_url'] else r['source_url']
for c in cov:
    G = groups.get(c['id'], [])
    for g in G:
        cy = sorted({cycle(r['cycle']) for r in g['r']} - {'unknown'}); s = sorted({src(r) for r in g['r']})
        best = max(g['r'], key=lambda r: (bool(r['numbers_given']), 'high' in r['confidence'], len(r['question'])))
        out.append(dict(syllabus_id=c['id'], lesson=c['video'], question=best['question'], numbers_given=best['numbers_given'],
            claimed_answer=best['claimed_answer'], sources=len(s), cycles=' '.join(cy), source_url=best['source_url'],
            timestamp=best['timestamp'], confidence=best['confidence'], more=' '.join(x for x in s if x != src(best))[:400]))
    allr = [r for g in G for r in g['r']]
    cy = {cycle(r['cycle']) for r in allr} - {'unknown'}
    # a question with real wording from a video or page that shows the paper, not only a topic name
    real = sum(1 for g in G if max(len(w) for w in g['w']) >= 6)
    stat[c['id']] = dict(cycles=len(cy), sources=len({src(r) for r in allr}), questions=len(G), real=real)
    s = stat[c['id']]
    c.update(asked_cycles=s['cycles'], asked_sources=s['sources'], asked_questions=real)
    for k in ('web_cycles', 'web_mentions', 'tier_v0'): c.pop(k, None)
score = lambda i: stat[i]['cycles'] * 2 + min(stat[i]['sources'], 20)
for c in cov:
    s = stat[c['id']]; c['tier'] = 'A' if s['cycles'] >= 7 and s['sources'] >= 12 else 'B' if s['cycles'] >= 4 else 'C' if s['questions'] else 'D'
out.sort(key=lambda r: (r['syllabus_id'][0], [int(x) for x in r['syllabus_id'][1:].split('.')], -r['sources']))
def write(p, L):
    with open(p, 'w', newline='') as f: w = csv.DictWriter(f, L[0].keys()); w.writeheader(); w.writerows(L)
write(R + 'recalls/bank.csv', out); write(R + 'coverage.csv', cov)
name = {c['id']: c for c in cov}; T = collections.Counter(c['tier'] for c in cov)
allcy = collections.Counter(cycle(r['cycle']) for r in rows)
md = [f"""# ABM importance map, v1: web pages and class captions (2026-12-22)

Built by `tools/research/abm_bank.py`: {len(rows):,} recalled rows from {len({src(r) for r in rows})} pages and videos; {len(old)} old-syllabus rows left out; repeats joined →
**{len(out):,} distinct questions** in `recalls/bank.csv`. Recalls are leads: every answer is checked in the primary text before a lesson uses it. Many videos
name no exam, so a sub-topic can matter more than its cycle count shows.

Rows per exam: {', '.join(f'{k} {v}' for k, v in sorted(allcy.items()))}.

Tier A = asked in 7+ exams and 12+ sources, B = 4+ exams, C = recalled at all, D = never recalled (still taught: the exam draws on the whole
syllabus). **Tiers set practice volume only.** Sub-topics: {', '.join(f'{t} {T[t]}' for t in 'ABCD')}.
"""]
for m, t in zip('ABCD', ('Statistics', 'Human Resource Management', 'Credit Management', 'Compliance and Corporate Governance')):
    md.append(f'\n## Module {m}: {t}\n\n| Tier | Sub-topic | Exams | Sources | Questions | Lesson |\n|---|---|---|---|---|---|')
    for c in sorted((c for c in cov if c['id'][0] == m and c['tier'] != 'D'), key=lambda c: ('ABC'.index(c['tier']), -score(c['id']))):
        s = stat[c['id']]; md.append(f"| {c['tier']} | {c['id']} {c['subtopic'][:80]} | {s['cycles']} | {s['sources']} | {s['real']} | {c['video']} |")
    d = [c['id'] for c in cov if c['id'][0] == m and c['tier'] == 'D']; md.append(f"\nNever recalled: {', '.join(d) or 'none'}")
multi = sorted((r for r in out if len(words(r['question'])) >= 6), key=lambda r: (-len(r['cycles'].split()), -r['sources']))[:40]
md.append('\n## The most repeated questions (short form)\n\n| Exams | Sources | Lesson | Question |\n|---|---|---|---|')
md += [f"| {len(r['cycles'].split())} | {r['sources']} | {r['lesson']} | {r['question'][:170].replace('|', '/')} |" for r in multi]
open(R + 'importance_map.md', 'w').write('\n'.join(md) + '\n')
print(len(rows), 'rows ->', len(out), 'questions; old syllabus', len(old), dict(T))
