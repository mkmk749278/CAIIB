#!/usr/bin/env python3
"""The question work without Claude (GitHub job quiz-auto, hourly): fetch new answers, test them, ask another Gemini to solve them, compare.
Its log is public: it prints counts only, never a question. What is left for Claude: `quiz_pack.py --load`, `quiz_solve.py judge`, drop / keep, `quiz_pack.py <subject> --push`."""
import json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; Q = R / '.cache/quiz'; T = R / 'tools/app'; run = lambda *a: subprocess.run([sys.executable, *map(str, a)], check=True, capture_output=True, text=True).stdout
run(T / 'quiz_pack.py', '--load'); new = run(T / 'quiz_check.py', 'pull').split('\n')[0].split()[1:]; sys.path[:0] = [str(T), str(R / 'tools/gemini')]; import quiz_job
good, weak = [], []
for f in sorted((Q / 'ok').glob('*.json')):
    s, i = f.stem.split('.'); n = len(json.loads(f.read_text())); (good if n >= 4 + .5 * quiz_job.exam(s, i) else weak).append(f'{s}/{i}')
sent = run(T / 'quiz_solve.py', 'send', *good).strip().split('\n')[-1] if good else '0 sent'
last = run(T / 'quiz_solve.py', 'judge').strip().split('\n')[-1]; run(T / 'quiz_pack.py', '--save')
# the next classes by themselves (1 Jan 2027): never fewer than FULL requests open, subject after subject; the first class of each, its free sample, was asked first
FULL = 60; ROW = ['bfm', 'abm', 'abfm', 'brbl', 'ieifs', 'ppb', 'afm', 'rbwm']; import handoff
D = {}
for z in handoff.drive('rclone', 'lsf', '-R', '--files-only', '--include', 'QUIZ_*/*', 'gd:_gemini/handoff').split('\n'):
    if '/' in z: a, b = z.split('/', 1); D[a] = D.get(a, False) or b.startswith('from_gemini')
key = lambda x: (ROW.index(x.split('/')[0]), x.split('/')[1][0], int((re.findall(r'\d+', x) or [0])[0]), x)
todo = [x for x in sorted(quiz_job.titles(), key=key) if re.search(r'/[A-D]\d', x) and 'QUIZ_' + x.replace('/', '_').upper() not in D]; room = FULL - sum(not v for v in D.values())
if todo and room > 0 and D: print('next classes:', run(T / 'quiz_job.py', *todo[:room]).strip().split('\n')[-1], f'({len(todo)} were still to ask)')
print(f"{len(new) if new != ['none'] else 0} new classes, {len(good)} good, too few good questions: {' '.join(weak) or 'none'}; to the solver: {sent}; compared: {last}")
