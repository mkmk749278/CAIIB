#!/usr/bin/env python3
"""listeners.py <PAPER> <class> [round ...]: which Gemini heard each listen of a class (Drive `_gemini/pool/state.json`). Exit 1 unless two DIFFERENT Geminis heard the named rounds (default: the last one).
25 Dec 2026: A02, A04b and A06b were locked although one Gemini had done both "fresh" listens."""
import json, re, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[3]; W = R / '.cache/jaiib/pool'; W.mkdir(parents=True, exist_ok=True)
import os
if not os.environ.get('NOPULL'): subprocess.run([str(R / 'tools/drive/drive.sh'), 'rclone', 'copy', 'gd:_gemini/pool/state.json', str(W)], check=True, timeout=90, capture_output=True)
P, c, want = sys.argv[1], sys.argv[2], sys.argv[3:]; who = {}; K = c if P == 'PPB' else f'{P}_{c}'  # folder and hand-list name
for k, g in json.loads((W / 'state.json').read_text())['last'].items():
    m = re.search(rf'JAIIB_{P}_LISTEN_{c}_(r\d+)([a-d])\|', k)
    if m: who.setdefault(m[1], {})[m[2]] = g
for k, v in json.loads((W / 'state.json').read_text()).get('held', {}).items():  # just answered, not yet moved to 'last'
    m = re.search(rf'JAIIB_{P}_LISTEN_{c}_(r\d+)([a-d])\|', k)
    if m and any((R / f'.cache/jaiib/listen_in/{K}_{m[1]}{m[2]}').glob('*')): who.setdefault(m[1], {}).setdefault(m[2], v['g'])
H = R / 'research/jaiib/tasks/heard_by_hand.json'  # answers that never reached Drive (owner's screenshot)
for r, x in json.loads(H.read_text()).get(K, {}).items(): who.setdefault(r, {}).update(x)
for d in (R / '.cache/jaiib/listen_in').glob(K + '_r*'):  # since 25 Dec 2026, 6:15 PM the answer names its Gemini in the first line; that line wins over the pool's record
    n = re.fullmatch(rf'{K}_(r\d+)([a-d])', d.name); h = [m[1] for f in d.iterdir() if (m := re.search(r'Listener: \**Gemini (\d)', f.read_text(errors='ignore')[:600]))]
    if n and h: who.setdefault(n[1], {})[n[2]] = h[0]
def weak(d):
    """No report counts that finds nothing (no OLD / NEW edit) or scores below 8, nor one from a model below Neon (owner, 25 Dec 2026)."""
    x = ''.join(f.read_text(errors='ignore') for f in d.iterdir()) if d.is_dir() else ''
    y = x.replace('\\', ''); s = []  # the score that follows each heading, never a '5/10 years' further on in the line
    for w in ('clarity', 'flow', 'exam', 'keep|watch'):
        m = [float(v) for v in re.findall(rf'(?i)(?:{w})[^0-9\n]{{0,45}}?(\d+(?:\.\d)?)\**\s*(?:/|out of)\s*\**10\b', y) if float(v) <= 10]; s += m[:1]
    return bool(x) and (len(s) < 4 or min(s) < 8 or not re.search(r'\bOLD\b', x) or bool(re.search(r'Model:.*(helium|hydrogen|flash|lite|nano)', x[:600], re.I)))
hand = json.loads(H.read_text()).get(K, {})
for r in who:
    for k in [k for k in who[r] if k not in hand.get(r, {}) and not any((R / f'.cache/jaiib/listen_in/{K}_{r}{k}').glob('*'))]: print(f'{c} {r}{k}: no answer on file, does not count'); who[r].pop(k)
    for k in [k for k in who[r] if weak(R / f'.cache/jaiib/listen_in/{K}_{r}{k}')]: print(f'{c} {r}{k}: Gemini {who[r].pop(k)} below 8, or names no fault, or a light model: does not count')
want = want or sorted(who, key=lambda r: int(r[1:]))[-1:]; G = {g for r in want for g in who.get(r, {}).values()}
print(c, who, '| rounds', want, '| different Geminis:', len(G)); sys.exit(len(G) < 2)
