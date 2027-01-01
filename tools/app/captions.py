#!/usr/bin/env python3
"""The captions of a class for the app: under the picture, and as the text to read along. Made from the words the video was built on, so every line stands at its second.

  python3 tools/app/captions.py [--push] [bfm/B07 abm/A01 …]     none named: every class whose video is in video/stage/

Out: .cache/read/<subject>/<class>.json = {"v":1,"c":[[start, end, "text", line], …]}, seconds with one decimal; `line` counts the spoken lines, which are the paragraphs to read.
--push puts the changed ones into our own store (read/<subject>/<class>.json; the gate gives them out at /read/…) and writes their mark into app/stream/extras.json.
Then tools/app/catalog.py, tools/app/android_content.js and merge: a class shows captions once its mark is in the list."""
import hashlib, json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; X = R / 'app/stream/extras.json'
def name(d): return 'bfm/' + {'S00': '00'}.get(d, d) if '_' not in d else d.split('_')[0].lower() + '/' + d.split('_')[1]
def read(d):
    t = next((d / 'data').glob('*_captions.js')).read_text(encoding='utf-8'); L = json.loads(t[t.index('['):t.rindex(']') + 1]); out = []; n = -1; last = None; W = sorted((w['start'], w['line_id']) for w in json.loads(next((d / 'data').glob('*_words.json')).read_text(encoding='utf-8'))['words'])
    if not L:  # a bundle with an empty list (ABM A06, 2 Jan 2027): short lines from the words themselves
        for w in json.loads(next((d / 'data').glob('*_words.json')).read_text())['words']:
            p = L[-1] if L else None
            if p and p['id'] == w['line_id'] and len(p['text']) + len(w['word']) < 54 and not re.search(r'[.?!]$', p['text']): p['text'] += ' ' + w['word']; p['end'] = w['end']
            else: L.append({'id': w['line_id'], 'start': w['start'], 'end': w['end'], 'text': w['word']})
    for c in L:
        g = lambda *k: next((c[x] for x in k if x in c), None); a, b, i = g('start', 't0', 's'), g('end', 't1', 'e'), g('line_id', 'id'); s = re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', g('text', 't'))).strip()
        if i is None: i = next((l for z, l in W if z >= a - .05), last)  # some bundles do not name the line: the word spoken then does
        if not s: continue
        if i is None or i != last: n += 1; last = i
        if out and out[-1][3] == n and a - out[-1][1] < .6 and len(out[-1][2]) + len(s) < (66 if len(s) < 14 else 58) and not re.search(r'[.?!]$', out[-1][2]): out[-1][1:3] = [round(b, 1), out[-1][2] + ' ' + s]; continue  # no line of one word
        out.append([round(a, 1), round(b, 1), s, n])
    assert len(out) > 50 and all(x[0] <= y[0] for x, y in zip(out, out[1:])), d.name
    return out
if __name__ == '__main__':
    want = [a for a in sys.argv[1:] if a[0] != '-']; x = json.loads(X.read_text()) if X.exists() else {}; n = 0
    for d in sorted((R / 'video/stage').iterdir()):
        k = name(d.name)
        if not (d / 'data').is_dir() or want and k not in want: continue
        try: c = read(d)
        except (StopIteration, AssertionError) as e: print(k, 'no captions:', e or 'no file'); continue
        t = json.dumps({'v': 1, 'c': c}, ensure_ascii=False, separators=(',', ':')); h = hashlib.sha256(t.encode()).hexdigest()[:8]; f = R / f'.cache/read/{k}.json'; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(t, encoding='utf-8'); n += 1
        if '--push' in sys.argv and x.get(k, {}).get('cc') != h:
            subprocess.run([sys.executable, R / 'tools/app/r2_push.py', 'file', f'read/{k}.json', f], check=True); x.setdefault(k, {})['cc'] = h; X.write_text(json.dumps(x, indent=0, sort_keys=True) + '\n')
    print(n, 'classes')
