"""python3 research/bankjobs/methods/build.py maths_1 [maths_2 …] OUT.html : runs the races, writes <name>.md here and the phone page to OUT.html"""
import html, json, pathlib, sys
H = pathlib.Path(__file__).parent; sys.path.insert(0, str(H.parents[2] / 'tools/check')); import bankjobs_race as B
names, out = sys.argv[1:-1], sys.argv[-1]; E = html.escape; cls = {}; saved = []; label = {}
import importlib
for name in names:
    D = json.load(open(H / f'{name}.json')); label.update(D['classes']); R = {t['name']: t for t in importlib.import_module(D.get('race', 'bankjobs_race')).run()}
    md = [f'# The method race: {name}', '', f"Made by `build.py` from `tools/check/{D.get('race', 'bankjobs_race')}.py` (400 own questions a kind) and the words in the JSON file. Effort = small sums + numbers held + half a point for each digit copied; a count, not seconds. \"Never wrong\" means no wrong answer in those 400.", '']
    for k in D['kinds']:
        t = R[k['k']]; w = next(x for x in t['rows'] if x['name'] == (k.get('special') or t['winner'])); u = t['rows'][0]; share = t['cls'] == 'M10'
        assert k['way'] == w['name'], (k['k'], k['way'], w['name'])
        k.update(t=t, w=w, u=u, old=u['effort'], share=share); saved.append(w['effort'] / u['effort']); cls.setdefault(t['cls'], []).append(k)
        assert share or not w['wrong'], k['k']
        md += [f"## {t['cls']} · {k['k']}", f"**Winner: {w['name']}** ({w['effort']} against {u['effort']} for \"{u['name']}\"" + ('; close: ' + ', '.join(t['second']) if t['second'] else '') + ')' + (f", fits {w['cover']:.0%} of this kind" if w['cover'] < 1 else ''), f"- See it: {k['spot']}", f"- {k['ex']}: " + '; '.join(k['steps']) + f" → **{k['ans']}**", f"- Why: {k['why']}", f"- Care: {k['care']}", '', '| way | effort | can be used | wrong of 400 |', '|---|---|---|---|'] + [f"| {x['name']} | {x['effort']} | {x['cover']:.0%} | {x['wrong']} |" for x in t['rows']] + ['']
    open(H / f'{name}.md', 'w').write('\n'.join(md))
cls = dict(sorted(cls.items(), key=lambda c: ('MDR'.index(c[0][0]), c[0])))
def row(x, k, top):
    bad = x['wrong'] > 0 and not k['share']; win = x is k['w']
    note = f"found within two tries in {(400 - x['wrong']) / 4:.0f}%" if k['share'] else f"wrong {x['wrong']} times in 400" if bad else '' if x['cover'] == 1 else f"fits {x['cover']:.0%} of these"
    return f"<li class='{'win' if win else 'bad' if bad else ''}'><span>{E(x['name'])}{' <small>' + note + '</small>' if note else ''}</span>" + ('' if bad or k['share'] else f"<i><b style='width:{100 * x['effort'] / top:.0f}%'></b></i><em>{x['effort']:.0f}</em>") + '</li>'
def card(k):
    top = max(x['effort'] for x in k['t']['rows'] if not x['wrong'] or k['share'])
    return f"<article><h3>{E(k['k'])}</h3><p class=spot>{E(k['spot'])}</p><p class=ex>{E(k['ex'])}</p><ol>{''.join('<li>' + E(s) + '</li>' for s in k['steps'])}</ol><p class=ans>{E(k['ans'])}</p><p><strong>Why it works.</strong> {E(k['why'])}</p><p><strong>Take care.</strong> {E(k['care'])}</p><ul class=race>{''.join(row(x, k, top) for x in k['t']['rows'])}</ul></article>"
half = sum(s <= .5 for s in saved); n = len(saved); page = (H / 'page.html').read_text()
body = ''.join(f"<section id='{c.lower()}'><h2>{E(label[c])}</h2><div class=g>{''.join(map(card, ks))}</div></section>" for c, ks in cls.items())
nav = ''.join(f"<a href='#{c.lower()}'>{E(label[c])}</a>" for c in cls)
open(out, 'w').write(page.replace('{{N}}', str(n)).replace('{{C}}', str(len(cls))).replace('{{HALF}}', str(half)).replace('{{NAV}}', nav).replace('{{BODY}}', body)); print(n, 'kinds,', half, 'at half the effort or less')
