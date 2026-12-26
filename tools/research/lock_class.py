#!/usr/bin/env python3
"""Pull listener answers and lock classes.
  lock_class.py pull                               new answers of ABFM_, BRBL_ and ABM_LISTEN_* into research/<s>/inbox, marked read; prints the scores
  lock_class.py lock abfm C12 "9 / 9 / 9 (r2)" …   LOCKED head line (only when two different Geminis gave 8+, listeners.py), voice text and page, a row in greetings.md; refuses a script that fails script_check.py"""
import concurrent.futures as cf, json, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; D = str(R / 'tools/drive/drive.sh')
import datetime as dt; TODAY = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=5.5)).strftime('%-d %b %Y')  # IST
rc = lambda *a: subprocess.run([D, 'rclone', *a], capture_output=True, text=True, cwd=R).stdout
def score(t):
    o = []; t = re.sub(r'\(\s*1\s*[–-]\s*10\s*\)', '', t)  # 'Clarity (1–10): 9 / 10' (BRBL A19 r2)
    for k in ('clarity', '(?:flow|pacing)', r'exam', r'(?:keep\w*|likelihood)[^\n]{0,20}watching'):
        t2 = t[t.lower().rfind('scores'):] if 'scores' in t.lower() else t
        m = re.search(r'(?i)' + k + r'[^\n\d]{0,60}?\**(\d+(?:\.\d+)?)', t2) or re.search(r'(?i)' + k + r'[^\n\d]{0,60}?(\d+(?:\.\d+)?)\s*(?:/|out)', t); o.append(m[1] if m else '?')
    return ' / '.join(o)
def pull():
    F = {}
    for x in json.loads(rc('lsjson', '-R', '--files-only', '--no-mimetype', '--max-age', '30h', 'gd:_gemini/handoff') or '[]'):
        m = re.match(r'((ABFM|BRBL|ABM)_LISTEN_\w+)/from_gemini_\w+?_(r\d+)(?:\.|_|$)', x['Path'])
        if m: F[(m[1], m[3])] = x['Path']
    new = [(n, r) for n, r in F if not (R / f'research/{n.split('_')[0].lower()}/inbox/gemini_{n}_{r}.md').exists()]
    def one(j):
        n, r = j
        with tempfile.TemporaryDirectory() as t:
            rc('copy', '--drive-export-formats', 'txt', '--include', Path(F[j]).name.split('.')[0] + '*', f'gd:_gemini/handoff/{n}', t)
            g = sorted(Path(t).iterdir())
            if not g: return f'{n} {r} not downloaded'
            s = '\n'.join(l.rstrip() for l in g[0].read_text(encoding='utf-8-sig', errors='replace').splitlines())
        if len(s) < 1500: return f'{n} {r} only {len(s)} characters, not saved'
        (R / f'research/{n.split('_')[0].lower()}/inbox/gemini_{n}_{r}.md').write_text(s + '\n'); rc('touch', f'gd:_gemini/handoff/{n}/claude_read')
        return f'{n.split('_')[0].lower()} {n.split('_', 2)[2]} {r}   {score(s)}'
    with cf.ThreadPoolExecutor(8) as ex: print('\n'.join(sorted(ex.map(one, new))) or 'nothing new')
def lock(a):
    import listeners; N = listeners.notes()
    for s, i, sc in zip(a[::3], a[1::3], a[2::3]):
        H = listeners.heard(s, i, N)  # two different Geminis, each at 8+ (25 Dec 2026)
        if not listeners.good(H): print(i, 'NOT LOCKED: needs another Gemini at 8+:', '; '.join(f'{r} G{g} {v}' for r, g, v, _ in H)); continue
        sc = ' · '.join(f"Gemini {g} {r}: {' / '.join(f'{x:g}' for x in v)}" for r, g, v, ok in H if ok)
        d = R / f'course/{s}/{i[0]}/{i}'; p = d / 'script_class.md'
        k = subprocess.run([sys.executable, 'tools/gemini/script_check.py', str(p)], capture_output=True, text=True, cwd=R)
        if k.returncode: print(i, 'NOT LOCKED', k.stdout[-300:]); continue
        t = p.read_text(); t = re.sub(r'CLASS EDITION \(\w+, with', 'CLASS EDITION (c4, with', t, count=1)
        t, n = re.subn(r'(?m)^- Status: .*$', f'- Status: **LOCKED ({TODAY})** · two different listeners: {sc}; their points mended', t, count=1)
        if not n: t = re.sub(r'(?m)^(# .*\n)', rf'\1\n- Status: **LOCKED ({TODAY})** · two different listeners: {sc}; their points mended\n', t, count=1)
        p.write_text(t)
        v = subprocess.run([sys.executable, 'tools/video/voice_blocks.py', str(p), str(d / 'voice_class.md'), str(d / 'voice_page_class.html')], capture_output=True, text=True, cwd=R)
        L = re.findall(r'(?m)^[NRM]\d+\w* · (.*)$', t); w = lambda x, z: ' '.join(x.split()[:z]) + ('…' if len(x.split()) > z else '')
        c = re.search(r'Case: (.*?)(?:\.\s|\.$|$)', t[:3500], re.M); g = R / f'course/{s}/greetings.md'; G = g.read_text()
        if not re.search(rf'(?m)^\| {i} \|', G): g.write_text(G.rstrip('\n') + f'\n| {i} | {w(L[0], 12)} | {w(re.split(r"(?<=[.?]) ", L[-1])[-1], 14)} | {(c[1] if c else "").replace("|", ",")} |\n')
        print(i, 'locked', 'voice ok' if not v.returncode else 'VOICE FAILED ' + v.stderr[-200:])
if __name__ == '__main__': pull() if sys.argv[1] == 'pull' else lock(sys.argv[2:])
