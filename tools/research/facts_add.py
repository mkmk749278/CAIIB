#!/usr/bin/env python3
"""New facts of an elective into research/<s>/facts_all.csv: python3 -I tools/research/facts_add.py hrm <inbox file>…
Reads csv blocks (fact-gap answers: syllabus_id,document,…; gap tests: syllabus_id,point,kind,source,quote,…) and markdown tables (id | point | source no | quote).
A point we hold already (same opening words, or the same quote) is left out. Ids go on from the last one of the sub-topic."""
import csv, io, pathlib, re, sys
S = sys.argv[1]; P = f'research/{S}/facts_all.csv'; old = list(csv.DictReader(open(P, encoding='utf8'))); cols = list(old[0]); n = lambda s: re.sub(r'[^a-z0-9]+', ' ', s.lower()).strip()
have = {(r['syllabus_id'], n(r['point'])[:60]) for r in old} | {n(r['quote']) for r in old if len(r['quote']) > 30}; last = {}
for r in old: last[r['syllabus_id']] = max(last.get(r['syllabus_id'], 0), int(re.search(r'f(\d+)$', r['fid'])[1]))
new = []
for f in sys.argv[2:]:
    H, tab, src, k = None, None, {}, 0
    for l in re.sub('[\ufeff\u200b\ue000-\uf8ff]', '', open(f, encoding='utf8').read()).splitlines():
        l = l.strip()
        if l.startswith('|'):
            c = [x.strip() for x in l.strip('|').split('|')]
            if re.fullmatch(r'\d+', c[0]) and any('http' in x for x in c): src[c[0]] = f'{c[1]} ({next(x for x in c if "http" in x)})'
            elif re.fullmatch(r'[A-F]\d+\.\d+', c[0]) and len(c) >= 4 and c[2] in src: new.append(dict(syllabus_id=c[0], point=c[1].replace('*', ''), source=src[c[2]], quote=c[3], file=f)); k += 1
            continue
        if l.startswith('syllabus_id,'): H = l.split(','); continue
        if not H or not re.match(r'[A-F]\d+\.\d+,', l): continue
        if 'point' not in H: continue
        r = next(csv.reader(io.StringIO(l)))
        if len(r) != len(H) and H[:2] == ['syllabus_id', 'document']:  # commas without quotation marks: link) , section , point. , quote , kind , trap
            z = re.match(r'([A-F]\d+\.\d+),(.*?\)),(.*?),(?=[A-Z])(.*\.),(.*?),(definition|author|stages|who|when|amount|limit|exception|process|compare|history),(.*)$', l)
            if z: r = list(z.groups())
        if len(r) != len(H): print('  columns?', pathlib.Path(f).name, l[:110]); continue
        d = dict(zip(H, r)); new.append(dict(syllabus_id=d['syllabus_id'], point=d['point'], source=' '.join(x for x in (d.get('document') or d.get('source') or '', d.get('section') or '') if x), quote=d.get('quote', ''), other=d.get('other_version', ''), trap=d.get('trap', ''), file=f)); k += 1
    print(pathlib.Path(f).name, k, 'rows')
add = 0
for d in new:
    a, q = (d['syllabus_id'], n(d['point'])[:60]), n(d['quote'])
    if a in have or (len(q) > 25 and q in have): continue
    have |= {a, q}; i = last[a[0]] = last.get(a[0], 0) + 1; d['fid'] = f'{a[0]}f{i}'; d['file'] = re.sub(r'^gemini_|\.md$', '', pathlib.Path(d['file']).name); old.append({c: d.get(c, '') for c in cols}); add += 1
with open(P, 'w', encoding='utf8', newline='') as o: w = csv.DictWriter(o, cols, lineterminator='\r\n'); w.writeheader(); w.writerows(old)
print('added', add, 'now', len(old))
