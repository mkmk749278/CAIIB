#!/usr/bin/env python3
"""Lengthen the pauses a blind listener called too short: abm_pauses.py <rN> <ID> [<ID> ...]
Finds each line by the stated seconds and the words of the listener's note; only ever makes a pause longer."""
import re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); from abm_polish import script
W = lambda x: {w for w in re.findall(r'[a-z]{4,}|\d+', x.lower())} - {'pause', 'seconds', 'needs', 'short', 'slightly', 'question', 'fault', 'calculator', 'basic', 'that', 'with', 'what', 'fixed', 'part'}
rnd, *ids = sys.argv[1:]
for i in ids:
    t = Path(f'research/abm/inbox/gemini_ABM_LISTEN_{i}_{rnd}.md').read_text().replace('\\', '').replace('**', '')
    t = t[t.lower().rfind('part 3'):]; p = script(i); s = p.read_text(); out = []
    for it in re.split(r'\n\s*(?=\d+\. |- [`"(*]|- [A-Z][^\n]{0,90}pause)', t)[1:]:
        a = re.search(r'(?i)pause:? (\d+) seconds?', it); n = re.findall(r'(?i)(?:needs?|allow|gives?|to|is|—|;)[^.\d]{0,30}?(?:(\d+)[–-])?(\d+) seconds', it[a.end():]) if a else []
        if not a: continue
        if not n: out.append(f'no target: {it[:70]!r}'); continue
        old, new = int(a[1]), min(int(n[-1][1]), 35)
        if new <= old: continue
        best = []
        for m in re.finditer(r'(?ms)^(N\w+) · ([^\n]*)\n(.*?)(?=^N\d|^## |\Z)', s):
            if re.search(rf'H: {old} s', m[3]):
                q = re.findall(r'"([^"]{15,})"', it); ex = any(re.sub(r'\W+', ' ', x.split('(pause')[0])[-60:].strip().lower() in re.sub(r'\W+', ' ', m[2]).lower() for x in q)
                best.append((100 if ex else len(W(it) & W(m[2] + m[3])), m[1], m.start(3) + m[3].index(f'H: {old} s')))
        best.sort(reverse=True)
        if not best or best[0][0] < 2 or (len(best) > 1 and best[0][0] == best[1][0]): out.append(f'unsure {old}→{new}: {it[:80]!r} {[b[:2] for b in best[:3]]}'); continue
        x = best[0][2]; s = s[:x] + f'H: {new} s' + s[x + len(f'H: {old} s'):]; out.append(f'{best[0][1]} {old}→{new}')
    p.write_text(s); print(i, ' · '.join(o for o in out if '→' in o and not o.startswith('unsure'))); [print('   ', o) for o in out if o.startswith(('unsure', 'no t'))]
