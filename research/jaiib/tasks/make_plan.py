#!/usr/bin/env python3
"""make_plan.py <PAPER> <out dir> <A01-A06> [<A07-A12> ...]: class-plan jobs (one per range) from course_plan.csv, facts_all.csv and answers.csv, on the shared request tools/research/plan_task.md.
Pushes JAIIB/<PAPER>/_plan. Check:  make_plan.py <PAPER> --check <folder with the answers> <A01-A06> ...: every fact and every question stands in one class."""
import collections, csv, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P = sys.argv[1]; D = ROOT / f'research/jaiib/{P.lower()}'; rd = lambda p: list(csv.DictReader(p.open()))
NAME = {'PPB': 'Principles & Practices of Banking', 'RBWM': 'Retail Banking & Wealth Management', 'AFM': 'Accounting & Financial Management for Bankers', 'IEIFS': 'Indian Economy & Indian Financial System'}[P]
C = [(r['lesson'], r['title'], r['syllabus_ids'].split()) for r in rd(D / 'course_plan.csv')]; F, Q = rd(D / 'facts/facts_all.csv'), rd(D / 'recalls/answers.csv'); home = {i: l for l, _, x in C for i in x}; sp = D / 'plan_split.csv'; sp = {r['id']: r['lesson'] for r in rd(sp)} if sp.exists() else {}; at = lambda r: sp.get(r.get('fid') or r['qid']) or home[r['syllabus_id']]  # plan_split.csv: ids of a sub-topic shared by two classes
inside = lambda rng: [c for c in C if rng.split('-')[0] <= c[0] <= rng.split('-')[1]]
if sys.argv[2] == '--check':
    known = {r['fid'] for r in F} | {r['qid'] for r in Q}; got = collections.defaultdict(list); odd = set(); last = None
    for f in sorted(Path(sys.argv[3]).rglob('*')):
        if not f.is_file(): continue
        for l in f.read_text().replace('\\_', '_').replace('\\-', '-').splitlines():
            r = l.strip().strip('`').replace('"', '').split(',')
            if len(r) < 3 or not re.fullmatch(r'[A-D]\d\d[a-z]?', r[0].strip()): continue
            for i in ' '.join(r[2:]).split(): (got[i].append((r[0].strip(), r[1].strip().upper())) if i in known else odd.add(i))
    for rng in sys.argv[4:]:
        L = {c[0] for c in inside(rng)}; want = {r['fid'] for r in F if at(r) in L} | {r['qid'] for r in Q if at(r) in L}; miss = sorted(want - set(got))
        print(rng, 'want', len(want), 'missing', len(miss), miss[:12])
    k = collections.Counter(s if s in ('MOVE', 'SAME', 'CHECK') else 'taught' for g in got.values() for _, s in g); print(dict(k), 'unknown', sorted(odd)[:12], 'taught twice', [(i, g) for i, g in got.items() if sum(s not in ('MOVE', 'SAME', 'CHECK') for _, s in g) > 1][:8])
    print('MOVE', [(i, g[0][0]) for i, g in got.items() if g[0][1] == 'MOVE'][:60]); print('CHECK', [(i, g[0][0]) for i, g in got.items() if any(s == 'CHECK' for _, s in g)][:60]); sys.exit()
out = Path(sys.argv[2]); box = out / f'{P.lower()}_plan'; box.mkdir(parents=True, exist_ok=True); T = (ROOT / 'tools/research/plan_task.md').read_text()
def save(p, H, R):
    with p.open('w', newline='') as f: w = csv.DictWriter(f, H, extrasaction='ignore'); w.writeheader(); w.writerows(R)
    if p.stat().st_size > 88000: print('TOO BIG', p.name, p.stat().st_size)
    return f'`{p.name}` ({len(R)} rows, last {R[-1][H[0]]})' if R else f'`{p.name}` (empty)'
extra = D / 'tasks_plan_extra.md'
for rng in [a for a in sys.argv[3:] if a != '--dry']:
    L = []; n = 0
    for l, t, x in inside(rng):
        f = [r for r in F if at(r) == l]; q = [r for r in Q if at(r) == l]; n += len(f) + len(q)
        for R in (f, q): R.sort(key=lambda r: x.index(r['syllabus_id']))
        L.append(f'- **{l} {t}** ({" ".join(x)}): ' + save(box / f'{l}_facts.csv', 'fid,syllabus_id,point,trap,check,today'.split(','), f) + ', ' + save(box / f'{l}_questions.csv', 'qid,syllabus_id,form,question,numbers,times,cycles,answer,fids,extra'.split(','), q))
    name = f'JAIIB_{P}_PLAN_{rng.replace("-", "_")}'
    t = T.replace('`_gemini/handoff/{NAME}/`', f'`CAIIB/JAIIB/{P}/_plan/`').replace('`CAIIB/_gemini/handoff/{U}_PATTERN/` (answer r1)', f'`CAIIB/JAIIB/{P}/_plan/pattern.md`').replace('another class: a row', 'another class: a row').replace('A04,MOVE,A1.7f12,A1.7-31', f'{C[3][0]},MOVE,{F[11]["fid"]},{Q[30]["qid"]}')
    t = t.replace('{PACKS}', '\n'.join(L)).replace('{NAME}', name).replace('{PAPER}', f'JAIIB {NAME}').replace('{FIRST}', rng.split('-')[0]).replace('{LAST}', rng.split('-')[1])
    if extra.exists(): t = t.replace('## For each class, in order', extra.read_text().strip() + '\n\n## For each class, in order', 1)
    (out / f'{name}.md').write_text(t); print(name, len(L), 'classes', n, 'ids', re.findall(r'\{[A-Z]+\}', t))
if '--dry' not in sys.argv: subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{P}/_plan'], check=True)
