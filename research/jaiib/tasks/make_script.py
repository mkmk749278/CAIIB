#!/usr/bin/env python3
"""make_script.py <PAPER> <class> <rnd> [steps 1-4] [plan class]: folder + request for one class script from the accepted plan (ppb/plans/PLAN_*.md); pushes the folder to Drive _gemini/handoff/JAIIB_<PAPER>_SCRIPT_<class>/.
make_script.py <PAPER> --check <class> <answer folder>: every question and fact of the class has its line."""
import csv, re, shutil, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P = sys.argv[1]; D = ROOT / f'research/jaiib/{P.lower()}'; rd = lambda p: list(csv.DictReader(p.open())); T = ROOT / 'research/jaiib/tasks'
NAME = {'PPB': 'Principles & Practices of Banking', 'RBWM': 'Retail Banking & Wealth Management', 'AFM': 'Accounting & Financial Management for Bankers', 'IEIFS': 'Indian Economy & Indian Financial System'}[P]
ID = r'(?:[FN][A-D]?\d+-\d+|[A-Z]+-\d{4})'
if sys.argv[2] == '--check':
    les, a = sys.argv[3], Path(sys.argv[4]); d = ROOT / f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{les}'; t = '\n'.join(f.read_text() for f in sorted(a.iterdir()))
    if not re.search(r'(?m)^\s*```', t): t = re.sub(r'\\([^\w\s])', r'\1', t)
    t = t.replace('\\_', '_').replace('\\-', '-'); lines = set(re.findall(r'(?m)^(N\d+\w?) ·', t)); bad = 0
    for k, c in (('questions', 'qid'), ('facts', 'fid')):
        ids = [r[c] for r in rd(d / f'{k}.csv')]; at = {m[1]: m[2] for m in re.finditer(rf'(?m)^\s*`?"?({ID})"?,(.*)$', t)}; miss = [i for i in ids if i not in at]
        ghost = [(i, at[i]) for i in ids if i in at for n in re.findall(r'\bN\d+\w?\b(?!-)', at[i]) if n not in lines]; out = [(i, at[i][:80]) for i in ids if re.search('left out|not answered', at.get(i, ''), re.I)]
        print(k, len(ids), 'missing', miss, 'no such line', ghost[:10], 'left out', out); bad += len(miss) + len(ghost)
    sys.exit(bool(bad))
arg = [a for a in sys.argv if a != '--dry']; les, rnd = arg[2:4]; steps = [n for x in arg[4].split(',') for n in range(int(x.split('-')[0]), int(x.split('-')[-1]) + 1)] if len(arg) > 4 else None; src = arg[5] if len(arg) > 5 else les
plan = '\n'.join(f.read_text() for f in sorted((D / 'plans').glob(f'PLAN_*.md'))); plan = re.sub(r'\\([^\w\s])', r'\1', plan) if '\\# ' in plan else plan; F = {r['fid']: r for r in rd(D / 'facts/facts_all.csv')}; Q = {r['qid']: r for r in rd(D / 'recalls/answers.csv')}; f, q = [], []
for l in plan.splitlines():
    r = [c.strip() for c in l.strip().strip('`').replace('"', '').split(',')]
    if len(r) < 3 or r[0] != src: continue
    n = re.search(r'\d+', r[1]); n = int(n[0]) if n and r[1].upper() != 'MOVE' else 1
    if r[1].upper() == 'MOVE' or not steps or n in steps:
        for i in ' '.join(r[2:]).split(): (f if i in F else q if i in Q else []).append(i)
f = [i for i in dict.fromkeys(f) if F[i]['check'] != 'drop']; q = list(dict.fromkeys(q)); title = next((r['title'] for r in rd(D / 'course_plan.csv') if r['lesson'] == les), '?')
name = f'JAIIB_{P}_SCRIPT_{les}'; d = ROOT / f'.cache/jaiib/scripts/{name}'; shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
def save(n, H, R):
    with (d / n).open('w', newline='') as o: w = csv.DictWriter(o, H, extrasaction='ignore'); w.writeheader(); w.writerows(R)
save('facts.csv', 'fid,syllabus_id,point,document,section,trap,check,today'.split(','), [F[i] for i in f]); save('questions.csv', 'qid,form,question,numbers,times,cycles,answer,fids,extra'.split(','), [Q[i] for i in q])
near = [i for i in dict.fromkeys(x for k in q for x in re.findall(r'[FN]\d+-\d+', Q[k]['fids'] or '')) if i in F and i not in f and F[i]['check'] != 'drop']
if near: save('facts_near.csv', 'fid,syllabus_id,point,trap,today'.split(','), [F[i] for i in near])  # taught in another class, but a question of this class leans on them
H = list(re.finditer(r'(?m)^#{1,2} (?:\W|Class|Plan)*([A-D]\d\d[a-z]?)\b[^\n]*$', plan))
i = next(k for k, m in enumerate(H) if m[1] == src); j = next((m.start() for m in H[i + 1:] if m[1] != src), len(plan)); (d / 'plan.md').write_text(plan[H[i].start():j])
model = ROOT / f'course/jaiib/{P.lower()}/A/A01/script_class.md'; model = model if model.exists() and les != 'A01' else ROOT / 'course/abm/D/D01/script_class.md'; own = ROOT / 'course/jaiib/greetings.md'
story = (D / 'tasks_plan_extra.md').read_text()
(d / 'story.md').write_text(story)
for a, b in ((D / f'plans/{les[0]}_status.md', 'status.md'), (T / 'SCRIPT_RULES.md', 'SCRIPT_RULES.md'), (T / 'BEFORE_AFTER.md', 'BEFORE_AFTER.md'), (model, 'model_script.md'), (own if own.exists() else ROOT / 'course/abm/greetings.md', 'greetings.md'), (ROOT / 'tools/gemini/script_check.py', 'script_check.py')): shutil.copy(a, d / b)
t = (ROOT / 'tools/research/script_task.md').read_text().replace(' Where it says ABM, read this paper; its Sarang Pumps and Vaishali belong to another module.', '')
for a, b in dict(NAME=name, RND=rnd, LES=les, TITLE=title, PAPER=f'JAIIB {NAME}', NF=len(f), NQ=len(q), STEPS=f'**Only steps {', '.join(map(str, steps))}**: the other steps are the neighbour class.' if steps else '').items(): t = t.replace('{' + a + '}', str(b))
if near: t += f'\n\n**`facts_near.csv` ({len(near)} rows)**: facts that belong to another class but that a question of this class needs. Say what the question needs of them in one plain clause, so the learner can answer it here; no line is owed for the rest.\n'
(d.parent / f'{name}_{rnd}.md').write_text(t); subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(d), f'gd:_gemini/handoff/{name}'], check=True) if '--dry' not in sys.argv else 0
w = [i for i in f if F[i]['check'] == 'web']; print(name, len(f), 'facts', len(q), 'questions', 'plan', (d / 'plan.md').stat().st_size, 'unproved', w, re.findall(r'\{[A-Z]+\}', t))
