#!/usr/bin/env python3
"""lock.py <PAPER> <class> <version> "<n> of <n> past questions" "<scores of the last two listeners>" "<people, case bank and town>" [round ...]: writes LOCKED into the script's status line and adds the class to greetings.md. Only after lock_check.py, script_check.py and two fresh listeners at 8 or more, heard by two different Geminis (listeners.py; name both rounds if they are in two)."""
import re, subprocess, sys, datetime
from pathlib import Path
P, c, v, n, s, who = sys.argv[1:7]; R = Path(__file__).resolve().parents[3]; f = R / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md'; t = f.read_text()
if subprocess.run([sys.executable, str(R / 'research/jaiib/tasks/listeners.py'), P, c, *sys.argv[7:]]).returncode: sys.exit(c + ': not two different listeners, not locked')
day = f"{datetime.date.today():%d %b %Y}"
t, k = re.subn(r'(?m)^- Status:.*$', f'- Status: **{v} LOCKED ({day})** · {n} · last two fresh listeners {s} (clarity, flow, exam, keep watching)', t, count=1); assert k; f.write_text(t)
l = re.findall(r'(?m)^N\d+\w* · (.*)$', t); g = R / 'course/jaiib/greetings.md'; x = g.read_text().rstrip('\n'); c0 = c; c = c if P == 'PPB' else f'{P} {c}'
x = '\n'.join(y for y in x.split('\n') if not y.startswith(f'| {c} |')) + f'\n| {c} | {l[0]} | {l[-1]} | {who} |\n'; g.write_text(x); print(c, 'locked')
