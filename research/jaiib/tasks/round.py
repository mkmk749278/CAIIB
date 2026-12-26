#!/usr/bin/env python3
"""round.py <queue.tsv> [max open, 11]: one pass over our Gemini jobs. queue.tsv lines: <task name>\\t<request file>\\t<answer folder>\\t<state: wait / open / in>.
Collects every open job's answer (first from_gemini file -> <answer folder>/from_gemini_<task>.md) and sends waiting jobs, top first, while fewer than <max> are open. No email: the pool gives them out."""
import subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; Q = Path(sys.argv[1]); most = int(sys.argv[2]) if len(sys.argv) > 2 else 11
J = [l.split('\t') for l in Q.read_text().splitlines() if l.strip()]
run = lambda *a: subprocess.run(a, capture_output=True, text=True, timeout=115)
def text(f):
    """An answer saved as a real Word file comes back as docx, not as markdown (26 Dec 2026): paragraphs and table rows converted by pandoc."""
    b = f.read_bytes()
    if b[:2] != b'PK': return b.decode('utf-8', 'replace')
    return subprocess.run(['pandoc', '-f', 'docx', '-t', 'gfm', '--wrap=none', str(f)], capture_output=True, text=True, timeout=60, check=True).stdout
def get(j):
    if j[3] != 'open': return
    with tempfile.TemporaryDirectory() as t:
        run(str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', f'gd:_gemini/handoff/{j[0]}', t, '--include', 'from_gemini*', '--drive-export-formats', 'md')
        F = sorted(Path(t).iterdir())
        if any('_part' in f.name for f in F) and time.time() - max(f.stat().st_mtime for f in F) < 1500: return  # more parts may still come
        if F:
            d = ROOT / j[2]; d.mkdir(parents=True, exist_ok=True); (d / f'from_gemini_{j[0]}.md').write_text('\n'.join(text(f) for f in F)); j[3] = 'in'
            print('IN  ', j[0], len(F), 'file(s)', sum(f.stat().st_size for f in F), '' if len(F) == 1 else '<- LOOK: parts or copies?')
def send(j):
    r = run('python3', str(ROOT / 'tools/gemini/handoff.py'), 'task', j[0], 'r1', '--file', j[1], '--pr', '490')
    ok = r.returncode == 0; known = 'already has a request without an answer' in r.stderr  # sent by a run that was cut off
    if ok or known: j[3] = 'open'
    print('SENT' if ok else 'KNOWN' if known else 'FAIL', j[0], '' if ok or known else r.stderr[-200:])
save = lambda: Q.write_text('\n'.join('\t'.join(j) for j in J) + '\n')
with ThreadPoolExecutor(6) as ex:
    list(ex.map(get, J)); save(); n = sum(j[3] == 'open' for j in J); list(ex.map(send, [j for j in J if j[3] == 'wait'][:max(0, most - n)]))
Q.write_text('\n'.join('\t'.join(j) for j in J) + '\n')
print({s: [j[0].replace('JAIIB_', '') for j in J if j[3] == s] for s in ('open', 'wait')})
