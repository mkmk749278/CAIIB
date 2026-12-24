#!/usr/bin/env python3
"""Proof-test jobs for questions that joined the bank later: python3 -I tools/research/proof_jobs.py abfm "Paper name" [rows per job]
Takes the bank questions without an answer in recalls/proof.csv, cuts them by module and sub-topic order, and writes for each job
.cache/proof_<s>/<NAME>/questions_K.csv + facts_K.csv (each under 85 KB) and research/<s>/tasks/task_<NAME>_r1.md. Names go on from the last PROOF_<module><n>."""
import csv, io, glob, re, sys, pathlib, shutil
S, PAPER = sys.argv[1:3]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 240; R = f'research/{S}/'; U = S.upper()
rd = lambda f: list(csv.DictReader(open(R + f, encoding='utf-8')))
key = lambda i: (i[0], *map(int, i[1:].split('.')))
done = {r['qid'] for r in rd('recalls/proof.csv')}; Q = [r for r in rd('recalls/bank.csv') if r['qid'] not in done and re.match(r'[A-D]\d', r['syllabus_id'])]
F = rd('facts_all.csv'); out = pathlib.Path(f'.cache/proof_{S}'); shutil.rmtree(out, ignore_errors=True)
def split(rows, cols, base, d):
    parts = []; cur = []; size = 0
    for r in rows:
        b = io.StringIO(); csv.writer(b).writerow([r[c] for c in cols]); z = len(b.getvalue().encode())
        if cur and size + z > 80000: parts.append(cur); cur = []; size = 0
        cur.append([r[c] for c in cols]); size += z
    parts.append(cur); L = []
    for k, p in enumerate(parts, 1):
        with open(d / f'{base}_{k}.csv', 'w', encoding='utf-8', newline='') as f: w = csv.writer(f); w.writerow(cols); w.writerows(p)
        L.append(f'`{base}_{k}.csv` ({len(p)} rows, {p[0][0]} to {p[-1][0]})')
    return ', '.join(L)
T = open('tools/research/proof_task.md', encoding='utf-8').read()
for m in 'ABCD':
    q = [r for r in Q if r['syllabus_id'][0] == m]
    if not q: continue
    units = sorted({r['syllabus_id'] for r in q}, key=key); jobs = [[]]; want = len(q) / max(1, round(len(q) / N)); n = 0
    for u in units:
        c = sum(r['syllabus_id'] == u for r in q)
        if n and n + c / 2 > want and len(jobs) < round(len(q) / N): jobs.append([]); n = 0
        jobs[-1].append(u); n += c
    k = max([int(x) for f in glob.glob(R + f'tasks/task_{U}_PROOF_{m}*_r*.md') for x in re.findall(rf'PROOF_{m}(\d+)_', f)] or [1])
    for j in jobs:
        k += 1; name = f'{U}_PROOF_{m}{k}'; d = out / name; d.mkdir(parents=True); qs = [r for r in q if r['syllabus_id'] in j]
        lo, hi = key(j[0]), key(j[-1]); fs = [r for r in F if r['syllabus_id'][0] == m and lo <= key(r['syllabus_id']) <= hi]
        a = split(qs, ['qid', 'question', 'numbers_given', 'printed_answers', 'cycles'], 'questions', d); b = split(fs, ['fid', 'point', 'other', 'trap'], 'facts', d)
        t = T.replace('{NAME}', name).replace('{PAPER}', PAPER).replace('{N}', str(len(qs))).replace('{RANGE}', f'{j[0]} to {j[-1]}').replace('{QF}', a).replace('{FF}', b).replace('{S}', S).replace('{U}', U)
        open(R + f'tasks/task_{name}_r1.md', 'w', encoding='utf-8').write(t); print(name, j[0], j[-1], len(qs), 'questions', len(fs), 'facts')
