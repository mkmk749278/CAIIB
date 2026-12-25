#!/usr/bin/env python3
"""edit_lines.py <PAPER> <class> <edits.txt>: my own line edits. edits.txt: `N012 | new spoken text` or `N012 | new text | 1 C: "card" · H: 6 s`; `N012 - ` drops the line; `N012a + text | cue` puts a new line after N012 (the longest id before it); `s/old/new/` lines replace words everywhere in the script; `h/N014/8/` sets a hold."""
import re, sys
from pathlib import Path
P, c, e = sys.argv[1:4]; f = Path(__file__).resolve().parents[3] / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md'; t = f.read_text()
for l in Path(e).read_text().splitlines():
    if not l.strip(): continue
    if l.startswith('s/'): _, a, b, _ = l.split('/'); assert a in t, l; t = t.replace(a, b); continue
    if l.startswith('h/'):  # h/N014/8/ = that line's hold becomes 8 s
        _, k, n, _ = l.split('/'); t, c = re.subn(rf'(?m)(^{k} · .*\n\n> .*?)(H: ?)[\d.]+', rf'\g<1>\g<2>{n}', t); assert c == 1, l; continue
    k, op, rest = re.match(r'(N\d+\w*) ([|+-]) ?(.*)', l).groups(); x = [y.strip() for y in rest.split(' | ')]
    after = max([i for i in re.findall(r'(?m)^(N\d+\w*) · ', t) if i.startswith(re.match(r'N\d+', k)[0]) and i < k] or [k[:-1]]) if op == '+' else k  # N021c goes behind N021b, not behind N021
    m = re.search(rf'(?m)^{after} · .*\n\n> .*\n', t); assert m, l; cue = m[0].split('\n\n')[1].strip()
    if op == '-': t = t[:m.start()] + t[m.end():].lstrip('\n'); continue
    new = f'{k} · {x[0]}\n\n' + (f'> {x[1]}' if len(x) > 1 else cue) + '\n'
    t = t[:m.start()] + new + t[m.end():] if op == '|' else t[:m.end()] + '\n' + new + t[m.end():]
f.write_text(t)
