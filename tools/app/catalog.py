#!/usr/bin/env python3
"""Writes app/mock/catalog.json: every subject of the app with its modules and classes, in course order (BFM's own list stays in course.js).

  python3 tools/app/catalog.py [--long]     --long: list the titles that will not fit in two lines on a phone

Titles: app/mock/titles.csv (subject,class,title), else the course plan. A class opens in the app once app/stream/ready.json names it:
{"abm/A01": {"on": "2027-02-01T01:30:00Z", "len": 1540, "ch": [[0, "…"]]}} — written when its video is in our own store."""
import csv, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parents[2]
SUB = [('abm', 'CAIIB', 'research/abm/course_plan.md'), ('abfm', 'CAIIB', 'research/abfm/course_plan.csv'), ('brbl', 'CAIIB', 'research/brbl/course_plan.csv'),
       ('ieifs', 'JAIIB', 'research/jaiib/ieifs/course_plan.csv'), ('ppb', 'JAIIB', 'research/jaiib/ppb/course_plan.csv'), ('afm', 'JAIIB', 'research/jaiib/afm/course_plan.csv'), ('rbwm', 'JAIIB', 'research/jaiib/rbwm/course_plan.csv')]
names = {s['id']: s for c in json.loads((R / 'tools/voice/studio/courses.json').read_text())['courses'] for s in c['subjects']}
own = {}
if (R / 'app/mock/titles.csv').exists():
    own = {(r['subject'], r['class']): r['title'] for r in csv.DictReader((R / 'app/mock/titles.csv').open(encoding='utf-8'))}
ready = json.loads((R / 'app/stream/ready.json').read_text()) if (R / 'app/stream/ready.json').exists() else {}

def plan(f):
    t = (R / f).read_text(encoding='utf-8')
    if f.endswith('.md'): return {m[1]: m[2].strip() for m in re.finditer(r'^\|\s*([A-F]\w+)\s*\|([^|]+)\|', t, re.M)}
    return {r['lesson']: r['title'].strip() for r in csv.DictReader(t.splitlines())}
def order(i): m = re.match(r'([A-F])(\d+|R)(\w*)$', i); return (m[1], 999 if m[2] == 'R' else int(m[2]), m[3])

out, bad = [], []
for sid, paper, f in SUB:
    s, P, L, n = names[sid], plan(f), [], {}
    for d in sorted((p for p in (R / s['path']).glob('[A-F]/*') if (p / 'script_class.md').exists()), key=lambda p: order(p.name)):
        i = d.name; t = own.get((sid, i)) or P.get(i); m = i[0]; n[m] = n.get(m, 0) + 1
        if not t: bad.append(f'{sid} {i}: no title · {(d / "script_class.md").open().readline().strip()[:110]}'); continue
        if len(t) > 66: bad.append(f'{sid} {i} {len(t)}: {t}')
        k = {'id': f'{sid}.{i}', 'm': m, 'n': n[m], 't': t}; r = ready.get(f'{sid}/{i}')
        if r: k.update(s=f'{sid}/{i}', **{x: r[x] for x in ('on', 'len', 'pts', 'r') if x in r}, ch=[{'at': a, 't': c} for a, c in r.get('ch', [])])
        L.append(k)
    out.append({'id': sid, 'paper': paper, 'short': s['short'], 'name': s['name'], 'modules': s['modules'], 'classes': L})
if bad and '--long' in sys.argv: print('\n'.join(bad))
if any('no title' in b for b in bad): sys.exit('titles missing')
(R / 'app/mock/catalog.json').write_text('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in out) + '\n]\n', encoding='utf-8')
print(', '.join(f"{x['short']} {len(x['classes'])}" for x in out), '·', len(bad), 'titles over 66 letters')
