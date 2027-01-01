#!/usr/bin/env python3
"""The question work without Claude (GitHub job quiz-auto, hourly): fetch new answers, test them, ask another Gemini to solve them, compare.
Its log is public: it prints counts only, never a question. What is left for Claude: `quiz_pack.py --load`, `quiz_solve.py judge`, drop / keep, `quiz_pack.py <subject> --push`."""
import contextlib, io, json, pathlib, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; Q = R / '.cache/quiz'; T = R / 'tools/app'; run = lambda *a: subprocess.run([sys.executable, *map(str, a)], check=True, capture_output=True, text=True).stdout
run(T / 'quiz_pack.py', '--load'); new = run(T / 'quiz_check.py', 'pull').split('\n')[0].split()[1:]; sys.path.insert(0, str(T)); import quiz_job
good, weak = [], []
for f in sorted((Q / 'ok').glob('*.json')):
    s, i = f.stem.split('.'); n = len(json.loads(f.read_text())); (good if n >= 5 + .6 * quiz_job.exam(s, i) else weak).append(f'{s}/{i}')
sent = run(T / 'quiz_solve.py', 'send', *good).strip().split('\n')[-1] if good else '0 sent'
last = run(T / 'quiz_solve.py', 'judge').strip().split('\n')[-1]; run(T / 'quiz_pack.py', '--save')
print(f"{len(new) if new != ['none'] else 0} new classes, {len(good)} good, too few good questions: {' '.join(weak) or 'none'}; to the solver: {sent}; compared: {last}")
