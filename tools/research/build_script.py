#!/usr/bin/env python3
"""A class script from its short form, so a class is typed once and the ids and cue marks are made here:
  build_script.py abfm|brbl <file.txt>
First lines 'key: value' (id, title, syllabus, story, figures); then '## chapter' lines and one line for each spoken line:
  spoken text || C card text ~6        C card · B sum · S picture · M map; ~6 = pause of 6 s
Writes course/<s>/<M>/<ID>/script_class.md (never over a LOCKED one)."""
import re, sys
from pathlib import Path
s, f = sys.argv[1:3]; h, out, n, ch = {}, [], 0, 0
P = {'abfm': 'CAIIB ABFM · Advanced Business and Financial Management', 'brbl': 'CAIIB BRBL · Banking Regulations and Business Laws'}[s]
for l in open(f, encoding='utf-8').read().split('\n'):
    l = l.strip()
    if not l: continue
    if l.startswith('## '): ch += 1; out.append(f'\n{l}\n'); continue
    if not ch: k, v = l.split(':', 1); h[k.strip()] = v.strip(); continue
    n += 1; t, _, c = l.partition(' || ')
    if not c: sys.exit(f'line {n} has no cue: {t[:60]}')
    m = re.match(r'([CBSM]) (.*?)(?: ~(\d+))?$', c); k, x, p = m.groups()
    out.append(f'N{n:03d} · {t}\n> {ch} {k}: ' + (x if k == 'S' else f'"{x}"') + (f' · H: {p} s' if p else '') + '\n')
i = h['id']; M = i[0]; d = Path(f'course/{s}/{M}/{i}'); d.mkdir(parents=True, exist_ok=True); p = d / 'script_class.md'
if p.exists() and 'LOCKED' in p.read_text()[:900]: sys.exit(f'{i} is locked')
edition = f'{P} · Module {M} · May / June 2027 · rules up to 31 December 2026'
if '@OPEN' in out[1]: out[1] = out[1].replace('@OPEN', edition)
head = [f'# {i} · "{h["title"]}" · CLASS EDITION (r1, with cue sheet)', '', '- Status: **r1 DRAFT (25 Dec 2026)** · written by Claude from the fact sheet, the past questions and the plan',
        f'- Syllabus: {h["syllabus"]}', f'- Rule / Edition note (opening card): "{edition}".', f'- Story: {h["story"]}', f'- Figures: {h["figures"]}', '- Greeting / goodbye: fresh (checked against `greetings.md`).', '', '---', '']
p.write_text('\n'.join(head) + '\n' + '\n'.join(out), encoding='utf-8'); print(p, n, 'lines')
