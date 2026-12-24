#!/usr/bin/env python3
"""Write the blind listening task for a script: abm_listen_task.py B03 r1 "Lesson title" [abfm|brbl]"""
import re, sys
les, rnd, title = sys.argv[1:4]; sub = sys.argv[4] if len(sys.argv) > 4 else 'abm'; U = sub.upper()
paper = {'abm': 'Advanced Bank Management', 'abfm': 'Advanced Business and Financial Management', 'brbl': 'Banking Regulations and Business Laws'}[sub]
s = open(f'course/{sub}/{les[0]}/{les}/script_class.md').read().split('\n---\n', 1)[1]
L = [l for l in s.split('\n') if l.strip()]
out = []
for i, l in enumerate(L):
    m = re.match(r'N\d+\w* · (.*)', l)
    if m:
        h = re.search(r'H: (\d+) s', L[i + 1]) if i + 1 < len(L) else None
        out.append(m[1] + (f' (pause {h[1]} seconds)' if h else ''))
t = open('research/abm/tasks/task_ABM_LISTEN_B02_r1.md').read()
head = t[:t.index('B02 narration, exactly')]
head = re.sub(r'(?m)^# .*$', f'# Blind listening: {U} lesson "{title}"', head, count=1)
head = head.replace('ABM_LISTEN_B02_r1', f'{U}_LISTEN_{les}_{rnd}').replace('B02', les).replace('Advanced Bank Management', paper)
p = f'research/{sub}/tasks/task_{U}_LISTEN_{les}_{rnd}.md'
open(p, 'w').write(f'{head}{les} narration, exactly as spoken (pauses marked in brackets; the voice does not say them):\n\n' + ' '.join(out) + '\n')
print(p, len(' '.join(out).split()), 'words')
