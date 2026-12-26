#!/usr/bin/env python3
"""Send scripts to a fresh listener in the shared Gemini pool, six at a time: send_listen.py <PR> abfm C09 r3 [brbl C01 r2 …]
A script that fails script_check.py is not sent. Starts the pool once at the end."""
import re, subprocess, sys, concurrent.futures as cf
sys.path.insert(0, 'tools/gemini'); import handoff
handoff.refresh_quietly = lambda: None
pr, *a = sys.argv[1:]
def one(j):
    s, i, r = j; f = f'course/{s}/{i[0]}/{i}/script_class.md'; run = lambda *c: subprocess.run([sys.executable, *c], capture_output=True, text=True)
    k = run('tools/gemini/script_check.py', f)
    if k.returncode: return f'{s} {i} NOT SENT: ' + k.stdout[k.stdout.index('FAIL'):][:300]
    h = re.search(r'(?m)^# (.*)', open(f, encoding='utf-8').read())[1]; m = re.search(r'"([^"]+)"', h)  # head lines differ: quoted title, else the longest piece
    t = m[1] if m else max(re.split(r' [·—|] |: ', re.sub(r'\([^)]*\)|Lesson [A-Z]\d+[a-z]? ?', '', h)), key=len).strip()
    k = run('tools/research/abm_listen_task.py', i, r, t, s)
    if k.returncode: return f'{s} {i} NO TASK: {k.stderr[-200:]}'
    U = s.upper()
    try: handoff.task(f'{U}_LISTEN_{i}', r, pr, f'research/{s}/tasks/task_{U}_LISTEN_{i}_{r}.md')
    except SystemExit as e: return f'{s} {i} NOT SENT: {e}'
    return f'{s} {i} {r} sent'
import io, contextlib
with cf.ThreadPoolExecutor(6) as ex, contextlib.redirect_stdout(io.StringIO()): out = list(ex.map(one, zip(a[::3], a[1::3], a[2::3])))
print('\n'.join(out)); print(subprocess.run([sys.executable, 'tools/gemini/pool.py', '--start'], capture_output=True, text=True).stdout[-200:])
