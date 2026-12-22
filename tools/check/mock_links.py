#!/usr/bin/env python3
"""Writes app/mock/links.js: which YouTube video, title and second each mock question opens. Run it after every upload.
  python3 tools/check/mock_links.py"""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
V = json.loads((R/'tools/youtube/schedule.json').read_text())['videos']
src = {**dict(re.findall(r"id: '(\w+)'.*?src: '([^']+)'", (R/'app/mock/questions.js').read_text())),
       **{a: b for a, b in re.findall(r"^[OK]\('(\w+)', '[^']+', '([^']+)'", (R/'app/mock/paper.js').read_text(), re.M)}}
links, at = {}, {}
for q, s in src.items():
    m = re.match(r'(\w+) (N\w+)', s); L, n = m.groups()
    if L not in V: continue
    v = V[L]; links[L] = {'v': v['videoId'], 'on': v['publishAt'], 't': re.sub(r'^.*?Class (\d+): ', r'Class \1: ', v.get('title') or L).split(',')[0]}
    f = next((R/f'video/stage/{L}/data').glob('*_words.json'))
    t = {}
    for w in json.loads(f.read_text())['words']: t.setdefault(w['line_id'], w['start'])
    assert n in t, (q, L, n); at[q] = int(t[n])
(R/'app/mock/links.js').write_text('/* made by tools/check/mock_links.py; do not edit */\nconst LINKS = ' + json.dumps(links, ensure_ascii=False, indent=1) + ';\nconst AT = ' + json.dumps(at) + ';\n')
print(len(links), 'lessons,', len(at), 'of', len(src), 'questions with a video moment')
