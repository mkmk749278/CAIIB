#!/usr/bin/env python3
"""Script job for one class from its accepted plan: python3 -I tools/research/script_job.py abfm "Paper name" A01 r1 [steps, e.g. 5-8] [plan lesson, e.g. A03]
Writes .cache/script_<s>/<NAME>/ (copy it to _gemini/handoff/<NAME>/) and research/<s>/tasks/task_<NAME>_<r>.md.
Check an answer:  python3 -I tools/research/script_job.py abfm --check A01 r1"""
import csv, glob, io, re, sys, pathlib, shutil
S = sys.argv[1]; R = f'research/{S}/'; U = S.upper()
rd = lambda f: list(csv.DictReader(open(R + f, encoding='utf-8')))
def table(les, steps=None):  # ids of a class from the plan's own table: {'f': [...], 'q': [...]}, moved-in ids included
    f, q = [], []
    for p in sorted(glob.glob(R + f'inbox/gemini_{U}_PLAN_{les[0]}*')):
        last = ''
        for l in open(p, encoding='utf-8'):
            row = [c.strip() for c in l.strip().strip('`').replace('"', '').split(',')]
            if len(row) < 3: continue
            if row[0].upper() in ('CHECK', 'SAME') and last: row = [last, row[0], *row[2:]]  # a table with its columns swapped (A15)
            if not re.fullmatch(r'[A-D]\d\d[a-z]?', row[0]) or not re.fullmatch(r'(Step )?\d+|MOVE|SAME|CHECK', row[1], re.I): continue
            if row[1].upper() != 'MOVE': last = row[0]
            if row[0] != les: continue
            st = re.search(r'\d+', row[1])
            if steps and not steps[0] <= (int(st[0]) if st else 1) <= steps[1]: continue
            for i in ' '.join(row[2:]).split():
                if re.fullmatch(r'[A-D]\d+\.\d+f\d+', i): f.append(i)
                elif re.fullmatch(r'[A-D]\d+\.\d+-\d+', i): q.append(i)
    return list(dict.fromkeys(f)), list(dict.fromkeys(q))
if sys.argv[2] == '--check':
    les, rnd = sys.argv[3:5]; d = pathlib.Path(f'.cache/script_{S}/{U}_SCRIPT_{les}'); t = '\n'.join(open(p, encoding='utf-8').read() for p in sorted(glob.glob(R + f'inbox/gemini_{U}_SCRIPT_{les}_{rnd}*')))
    lines = set(re.findall(r'(?m)^\**(N\d+\w?)\**\s*·', t)); bad = 0
    for k, c in (('questions', 'qid'), ('facts', 'fid')):
        ids = [r[c] for r in csv.DictReader(open(d / f'{k}.csv', encoding='utf-8'))]; at = {m[1]: m[2] for m in re.finditer(r'(?m)^`?([A-D]\d+\.\d+(?:-|f)\d+),(.*)$', t)}
        miss = [i for i in ids if i not in at]; ghost = [(i, at[i]) for i in ids if i in at for n in re.findall(r'N\d+\w?', at[i]) if n not in lines]; out = [(i, at[i][:90]) for i in ids if 'left out' in at.get(i, '').lower() or 'not answered' in at.get(i, '').lower()]
        print(k, len(ids), 'missing', miss, 'line not in the script', ghost, 'left out', out); bad += len(miss) + len(ghost)
    sys.exit(bool(bad))
PAPER, les, rnd = sys.argv[2:5]; steps = tuple(map(int, sys.argv[5].split('-'))) if len(sys.argv) > 5 else None; src = sys.argv[6] if len(sys.argv) > 6 else les
title = next(r['title'] for r in rd('course_plan.csv') if r['lesson'] == les); f, q = table(src, steps); name = f'{U}_SCRIPT_{les}'
d = pathlib.Path(f'.cache/script_{S}/{name}'); shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
F = {r['fid']: r for r in rd('facts_all.csv')}; B = {r['qid']: r for r in rd('recalls/bank.csv')}; P = {r['qid']: r for r in rd('recalls/proof.csv')}
def save(n, cols, rows):
    with open(d / n, 'w', encoding='utf-8', newline='') as o: w = csv.writer(o); w.writerow(cols); w.writerows(rows)
save('facts.csv', ['fid', 'point', 'source', 'other', 'trap'], [[i, F[i]['point'], F[i]['source'], F[i]['other'], F[i]['trap']] for i in f])
save('questions.csv', ['qid', 'question', 'times', 'cycles', 'answer', 'fids'], [[i, B[i]['question'], B[i]['times'], B[i]['cycles'], P[i]['answer'], P[i]['fids']] for i in q])
plan = '\n'.join(open(p, encoding='utf-8').read() for p in sorted(glob.glob(R + f'inbox/gemini_{U}_PLAN_{les[0]}*')))
heads = [m for m in re.finditer(r'(?m)^#{1,2} .*?\b([A-D]\d\d)\b.*(?:—|:|\(|$)', plan) if re.search(r'Class|^#{1,2} [A-D]\d\d', m[0]) and 'PLAN_' not in m[0] and 'CSV' not in m[0] and 'Table' not in m[0]]
i = next(k for k, m in enumerate(heads) if m[1] == src); j = next((m.start() for m in heads[i + 1:] if m[1] != src), len(plan)); (d / 'plan.md').write_text(plan[heads[i].start():j], encoding='utf-8')
for a, b in ((R + f'plans/{les[0]}_status.md', 'status.md'), (R + f'tasks/story_{les[0]}.md', 'story.md'), ('research/abm/tasks/ABM_SCRIPT_RULES.md', 'SCRIPT_RULES.md'), ('course/abm/D/D01/script_class.md', 'model_script.md'), ('course/abm/greetings.md', 'greetings.md'), ('tools/gemini/script_check.py', 'script_check.py')): shutil.copy(a, d / b)
more = pathlib.Path(R + 'tasks/SCRIPT_RULES_MORE.md')
own = pathlib.Path(f'course/{S}/greetings.md'); first = pathlib.Path(f'course/{S}/A/A01/script_class.md')  # this subject's own greetings; its first locked class is the model
if own.exists(): (d / 'greetings.md').open('a', encoding='utf-8').write('\n' + own.read_text(encoding='utf-8'))
if first.exists() and 'LOCKED' in first.read_text(encoding='utf-8')[:900]: shutil.copy(first, d / 'model_script.md')
if more.exists(): (d / 'SCRIPT_RULES.md').open('a', encoding='utf-8').write(more.read_text(encoding='utf-8'))
if (ba := pathlib.Path(R + 'tasks/BEFORE_AFTER.md')).exists(): shutil.copy(ba, d / 'before_after.md')
t = open('tools/research/script_task.md', encoding='utf-8').read()
for a, b in dict(NAME=name, RND=rnd, LES=les, TITLE=title, PAPER=PAPER, NF=len(f), NQ=len(q), STEPS=f'**Only steps {steps[0]} to {steps[1]}**: the other steps are the neighbour class.' if steps else '').items(): t = t.replace('{' + a + '}', str(b))
open(R + f'tasks/task_{name}_{rnd}.md', 'w', encoding='utf-8').write(t); print(name, len(f), 'facts', len(q), 'questions', 'plan', (d / 'plan.md').stat().st_size)
