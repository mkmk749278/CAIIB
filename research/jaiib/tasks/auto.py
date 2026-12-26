#!/usr/bin/env python3
"""auto.py [--dry]: keeps the JAIIB listening jobs moving without the owner (owner, 26 Dec 2026: "Make it seamlessly automatic, I can't paste every time").
Fast lane = GitHub: Gemini 1 and 2 read github_test/GEMINI<n>.md and answer on gemini/listen-<n>, about one a minute, as long as their chat runs. They have no
GitHub when they wake by themselves. So when a lane has been quiet for QUIET minutes with jobs open, its next jobs go into Drive, where the Gemini pool wakes any
Gemini by email. Answers from Drive are saved on the branch gemini/listen-drive; gh_pull.sh reads that one too. When a chat runs again, jobs it has answered are
taken out of Drive. Runs every 15 minutes in .github/workflows/jaiib-auto.yml from main; keeps no memory of its own."""
import base64, json, os, re, subprocess, sys, tempfile, time
from datetime import datetime
from pathlib import Path
R = Path(__file__).resolve().parents[3]; D = 'research/jaiib/tasks/github_test'; REPO = 'mkmk749278/caiib'; DRY = '--dry' in sys.argv
QUIET, KEEP = int(os.environ.get('QUIET', 20)), int(os.environ.get('KEEP', 16))  # minutes without an answer; jobs of one lane in Drive at a time
H = 'gd:_gemini/handoff'; BR = 'gemini/listen-drive'
def run(*a, ok=False):
    r = subprocess.run(a, capture_output=True, text=True, timeout=240, cwd=R)
    if r.returncode and not ok: sys.exit(f"{' '.join(a[:4])}: {r.stderr.strip()[-400:]}")
    return r
rc = lambda *a, ok=False: run(str(R / 'tools/drive/drive.sh'), 'rclone', *a, ok=ok)
gh = lambda *a, ok=False: run('gh', 'api', *a, ok=ok)
def slug(x): p, _, c = x.partition('_') if re.match('(RBWM|AFM|IEIFS)_', x) else ('PPB', '', x); return f'JAIIB_{p}_LISTEN_{c}'
def answered(b):
    if run('git', 'fetch', '-q', *(['--depth', '1'] if os.environ.get('GITHUB_ACTIONS') else []), 'origin', f'+refs/heads/{b}:refs/remotes/origin/{b}', ok=True).returncode: return {}, 0
    n = run('git', 'ls-tree', '--name-only', f'origin/{b}', D + '/answers/', ok=True).stdout.split()
    return {Path(f).stem for f in n if f.endswith('.md')}, int(run('git', 'log', '-1', '--format=%ct', f'origin/{b}', '--', D + '/answers').stdout.strip() or 0)
lane = {g: answered(f'gemini/listen-{g}') for g in (1, 2)}; from_drive = set(answered(BR)[0]); done = lane[1][0] | lane[2][0] | from_drive
jobs = {g: re.findall(r'`((?:(?:RBWM|AFM|IEIFS)_)?[A-DR][0-9R]+[a-d]?_r\d+[a-d])`', (R / D / f'GEMINI{g}.md').read_text()) for g in (1, 2)}
name = {slug(x): x for g in jobs for x in jobs[g]}
files = json.loads(rc('lsjson', '-R', '--files-only', '--no-mimetype', '--include', '/JAIIB_*_LISTEN_*/**', H).stdout or '[]'); drive = {}
for f in files: s, _, n = f['Path'].partition('/'); drive.setdefault(s, []).append(n)
base = lambda s: re.sub(r'_T\d+$', '', s)  # a second asking lies in <folder>_T2, _T3: a file of another Google account cannot be deleted from here
for s, fs in sorted(drive.items()):  # 1. what came back, and what is no longer needed
    x = name.get(base(s)); ask = [n for n in fs if n.startswith('to_gemini')]; ans = [n for n in fs if n.startswith('from_gemini')]
    if not x: continue
    if ans and x not in done:
        with tempfile.TemporaryDirectory() as t:
            rc('copy', f'{H}/{s}', t, '--include', 'from_gemini*', '--drive-export-formats', 'md'); txt = '\n'.join(p.read_text(errors='replace') for p in sorted(Path(t).iterdir()))
        if len(txt) < 1200:  # "already heard" or an empty page: ask again, the pool now knows who that was
            print('AGAIN', x, txt[:120].replace('\n', ' ')); continue
        print('IN   ', x, len(txt))
        if not DRY:
            if gh(f'repos/{REPO}/git/ref/heads/{BR}', ok=True).returncode:
                sha = json.loads(gh(f'repos/{REPO}/git/ref/heads/main').stdout)['object']['sha']; gh('-X', 'POST', f'repos/{REPO}/git/refs', '-f', f'ref=refs/heads/{BR}', '-f', f'sha={sha}')
            with tempfile.NamedTemporaryFile('w', suffix='.json') as j:
                json.dump({'message': f'JAIIB listening answer {x} (through Drive)', 'branch': BR, 'content': base64.b64encode(txt.encode()).decode()}, j); j.flush(); gh('-X', 'PUT', f'repos/{REPO}/contents/{D}/answers/{x}.md', '--input', j.name)
        done.add(x)
    elif ask and not ans and x in done: print('DROP ', x, '(answered on GitHub)'); DRY or [rc('deletefile', f'{H}/{s}/{n}', ok=True) for n in ask]
for g in (1, 2):  # 2. a quiet lane goes to Drive
    todo = [x for x in jobs[g] if x not in done]; quiet = (time.time() - lane[g][1]) / 60; waits = {name[base(s)] for s, fs in drive.items() if base(s) in name and any(n.startswith('to_gemini') for n in fs) and not any(n.startswith('from_gemini') for n in fs)}; waiting = [x for x in todo if x in waits]
    print(f'Gemini {g}: {len(todo)} open, last answer {quiet:.0f} min ago, {len(waiting)} in Drive')
    if quiet < QUIET: todo = [x for x in todo if '_LISTEN' not in x and not re.match('(RBWM|AFM|IEIFS)_', x)]  # a running chat keeps its list, but the last PPB classes also go to the pool at once
    if os.environ.get('LAST'): todo.reverse()  # a test: jobs that a running chat reaches last
    for x in [x for x in todo if x not in waiting][:max(0, KEEP - len(waiting))]:
        s = slug(x); n = 1
        while any(f.startswith('from_gemini') for f in drive.get(s, [])): n += 1; s = f'{slug(x)}_T{n}'
        t = (R / D / f'{x}.md').read_text()
        twin = x[:-1] + 'ab'['a' == x[-1]]; both = twin in jobs[3 - g] and twin not in done  # both listens still open: the pool itself gives them to two Geminis, so nobody needs to refuse
        t, k = re.subn(r'(?m)^Save your answer as .*$', f'Save `from_gemini_{s}` in this folder, then wake Claude.\n\nThis lesson needs two different listeners, and Gemini {3 - g} is the other one. If you are Gemini {3 - g}, do not listen: save only the words `already heard`.', t); assert k == 1, x
        if both: t = re.sub(r'\n\nThis lesson needs two different listeners, and Gemini \d is the other one\. If you are .*?`already heard`\.', '', t)
        print('SEND ', x)
        if DRY: continue
        with tempfile.NamedTemporaryFile('w', suffix='.md') as f: f.write(t); f.flush(); r = run('python3', 'tools/gemini/handoff.py', 'task', s, 'r1', '--file', f.name, '--pr', '490', ok=True)
        if r.returncode: print('  not sent:', r.stderr.strip()[-160:])
