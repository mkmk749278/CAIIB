#!/usr/bin/env python3
"""make_new.py <PAPER> <out dir> [rows per job]: join the caption rows (.cache/jaiib/<PAPER>_CAPTIONS.csv) to our numbered question list: jobs by unit, each with the existing questions of those units.
Pushes JAIIB/<PAPER>/_new and writes NEW_<PAPER>_<k>.md. Check and merge the answers with join_new.py."""
import csv, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P = sys.argv[1]; low = P.lower(); out = Path(sys.argv[2]); per = int(sys.argv[3]) if len(sys.argv) > 3 else 420
syl = (ROOT / f'research/jaiib/{low}/syllabus_official.md').read_text(); ids = re.findall(r'(?m)^- ([A-D]\d+\.\d+) ', syl); units = list(dict.fromkeys(i.split('.')[0] for i in ids))
B = list(csv.DictReader((ROOT / f'research/jaiib/{low}/recalls/answers.csv').open())); R = list(csv.DictReader((ROOT / f'.cache/jaiib/{P}_CAPTIONS.csv').open()))
for i, r in enumerate(R, 1): r['row'] = f'V{i}'
with (ROOT / f'.cache/jaiib/{P}_CAPTIONS_NUM.csv').open('w', newline='') as f: w = csv.DictWriter(f, list(R[0])); w.writeheader(); w.writerows(R)
u = lambda s: s.strip().split('.')[0] if s.strip() in ids else 'NONE'
R.sort(key=lambda r: ((units + ['NONE']).index(u(r['syllabus_id'])), ids.index(r['syllabus_id'].strip()) if r['syllabus_id'].strip() in ids else 0, re.sub('[^a-z0-9]+', ' ', r['question'].lower())))
jobs = [[[], []]]
for x in units + ['NONE']:
    q = [r for r in R if u(r['syllabus_id']) == x]
    if jobs[-1][1] and len(jobs[-1][1]) + len(q) > per * 1.15: jobs.append([[], []])
    if q: jobs[-1][0].append(x); jobs[-1][1] += q
box = out / f'{low}_new'; box.mkdir(parents=True, exist_ok=True); (box / 'syllabus_official.md').write_text(syl)
QH = 'qid,syllabus_id,form,question,numbers'.split(',')
with (box / 'all_questions.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(QH[:4]); w.writerows([b[h] for h in QH[:4]] for b in B)
T = '''# JAIIB_{P}_NEW_{k} r1: which of these {n} recalled rows are new questions? (units {us})

We already have a list of {P} exam questions with checked answers. {n} more rows came out of video captions. Join each row to the question we have, or make a new question of it: our classes must answer every line of the final list.

## Input (Drive `CAIIB/JAIIB/{P}/_new/`, read only)
- `rows_{k}.csv`: {n} rows, `row,cycle,question,numbers,claimed_answer,syllabus_id` (first {a}, last {b}: check that you see both).
- `have_{k}.csv`: the questions we already have in these units: `qid,syllabus_id,form,question,numbers`. `all_questions.csv` = the whole list, for a row whose id is loose.
- `syllabus_official.md`: the ids.

## Rules
1. **Every row number stands in exactly one output line.** We count by machine: a lost row or a row used twice fails the job.
2. A row joins an existing qid only when that question asks **the same thing** (same point, same answer). "Section 138" and "penalty under section 138" are two questions. When in doubt: new question.
   A bare topic ("question on NPA") joins the "Topic only: ..." line of that topic or, if there is none, a question on just that point; else it is a new line "Topic only: ...".
3. `extra`, only for an existing qid: options, figures or a twist that these rows add and that a student must also be able to answer (short; "" if nothing). Do not repeat what the question already says.
4. New question: one or two plain English sentences of **your own**, complete for a student who sees only this line; figures of a sum or case in `numbers`; right `syllabus_id` (check it again; "OTHER" = belongs to another JAIIB paper, "UNREADABLE" = nobody can understand it); `form`: define / figure / who / time / compare / incorrect-statement / match / order / sum / case / topic. Join rows that ask the same new thing.
5. `answers_seen`: claimed answers, each different one, short; two that disagree = both and "CONFLICT".
6. `cycles`: each cycle once, oldest first, " | " between them, written `2026-11`, `2025-05`, or `unknown`. `rows`: with a space between them.

## Output (every field with a comma in double quotes; too long = part2, part3 with the header again)
Counts first: rows in, rows joined to old questions, new questions, OTHER, UNREADABLE. Then two ```csv blocks:
1. `qid,rows,cycles,extra`
2. `new,question,numbers,form,syllabus_id,cycles,answers_seen,rows` with new = N1, N2, ... sorted by syllabus_id
Work in blocks of 60 rows and check the row numbers after each block.
'''
for k, (us, q) in enumerate(jobs, 1):
    with (box / f'rows_{k}.csv').open('w', newline='') as f:
        w = csv.writer(f); w.writerow('row,cycle,question,numbers,claimed_answer,syllabus_id'.split(',')); w.writerows([r['row'], r['cycle'], r['question'], '' if r['numbers_given'].lower() == 'none' else r['numbers_given'], r['claimed_answer'], r['syllabus_id']] for r in q)
    h = [b for b in B if u(b['syllabus_id']) in us]
    with (box / f'have_{k}.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(QH); w.writerows([b[x] for x in QH] for b in h)
    (out / f'NEW_{P}_{k}.md').write_text(T.format(P=P, k=k, n=len(q), us=f'{us[0]} to {us[-1]}', a=q[0]['row'], b=q[-1]['row']))
    print(k, us[0], us[-1], 'rows', len(q), 'have', len(h), [(box / f'{x}_{k}.csv').stat().st_size for x in ('rows', 'have')])
if '--dry' not in sys.argv: subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{P}/_new'], check=True)
