#!/usr/bin/env python3
"""Class-plan jobs from the closed bank: python3 -I tools/research/plan_jobs.py abfm "Paper name" A A01-A10 A11-A21
Writes .cache/plan_<s>/<NAME>/<lesson>_facts.csv + _questions.csv and research/<s>/tasks/task_<NAME>_r1.md, one job per range.
Check the answers:  python3 -I tools/research/plan_jobs.py abfm --check A   (every fact and every question has its class, once)."""
import csv, glob, io, re, sys, pathlib, shutil, collections
S = sys.argv[1]; R = f'research/{S}/'; U = S.upper()
rd = lambda f: list(csv.DictReader(open(R + f, encoding='utf-8')))
F, B, P = rd('facts_all.csv'), rd('recalls/bank.csv'), {r['qid']: r for r in rd('recalls/proof.csv')}
plan = [(r['lesson'], r['title'], r['syllabus_ids'].split()) for r in rd('course_plan.csv')]; where = {i: l for l, _, ids in plan for i in ids}
right = lambda r: (P[r['qid']].get('right_id') or '').strip() if r['qid'] in P else ''
home = lambda r: where.get(right(r)) or where.get(r['syllabus_id'])
live = lambda r: P.get(r['qid'], {}).get('verdict') != 'GARBLED'
if sys.argv[2] == '--check':
    m = sys.argv[3]; want = {r['fid'] for r in F if r['fid'][0] == m} | {r['qid'] for r in B if live(r) and (home(r) or '?')[0] == m}
    known = {r['fid'] for r in F} | {r['qid'] for r in B}; got = collections.defaultdict(list); odd = []; kinds = collections.Counter()
    for f in sorted(glob.glob(R + f'inbox/gemini_{U}_PLAN_{m}*')):
        for l in open(f, encoding='utf-8'):  # line by line: a lone quote mark in the text must not swallow a table row
            row = l.strip().strip('`').replace('"', '').split(',')
            if len(row) < 3 or not re.fullmatch(r'[A-D]\d\d[a-z]?|[A-D]\d+\.\d+', row[0].strip()): continue
            step = row[1].strip().upper(); kinds[step if step in ('MOVE', 'SAME', 'CHECK') else 'taught'] += 1
            for i in ' '.join(row[2:]).split():
                got[i].append((row[0].strip(), step)); i in known or odd.append(i)
    miss = sorted(want - set(got)); print(f'module {m}: {len(want)} ids, placed {len(want & set(got))}, missing {len(miss)}, unknown {len(set(odd))}', dict(kinds))
    print('missing', miss[:60]); print('unknown', sorted(set(odd))[:20]); print('twice', [(i, g) for i, g in got.items() if len([x for x in g if x[1] != 'MOVE']) > 1][:20]); print('check', [(i, g[0][0]) for i, g in got.items() if any(x[1] == 'CHECK' for x in g)])
    sys.exit(bool(miss or odd))
PAPER, M = sys.argv[2:4]; T = open('tools/research/plan_task.md', encoding='utf-8').read(); out = pathlib.Path(f'.cache/plan_{S}'); shutil.rmtree(out, ignore_errors=True)
def save(p, cols, rows):
    with open(p, 'w', encoding='utf-8', newline='') as f: w = csv.writer(f); w.writerow(cols); w.writerows(rows)
    if p.stat().st_size > 85000: print('TOO BIG', p, p.stat().st_size)
    return f'`{p.name}` ({len(rows)} rows' + (f', last {rows[-1][0]})' if rows else ')')
for n, rng in enumerate(sys.argv[4:], 1):
    a, b = rng.split('-'); name = f'{U}_PLAN_{M}{n}'; d = out / name; d.mkdir(parents=True); L = []
    for l, t, ids in plan:
        if not a <= l <= b: continue
        f = save(d / f'{l}_facts.csv', ['fid', 'syllabus_id', 'point', 'other', 'trap'], [[r['fid'], r['syllabus_id'], r['point'], r['other'], r['trap']] for r in F if where.get(r['fid'].split('f')[0]) == l])
        q = save(d / f'{l}_questions.csv', ['qid', 'question', 'times', 'cycles', 'answer', 'fids'], [[r['qid'], r['question'], r['times'], r['cycles'], P.get(r['qid'], {}).get('answer', ''), P.get(r['qid'], {}).get('fids', '')] for r in B if live(r) and home(r) == l])
        L.append(f'- **{l} {t}** ({" ".join(ids)}): {f}, {q}')
    t = T.replace('{PACKS}', '\n'.join(L)).replace('{NAME}', name).replace('{PAPER}', PAPER).replace('{FIRST}', a).replace('{LAST}', b).replace('{U}', U)
    open(R + f'tasks/task_{name}_r1.md', 'w', encoding='utf-8').write(t); print(name, *L, sep='\n')
