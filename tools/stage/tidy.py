#!/usr/bin/env python3
"""tidy.py <ID> …: small things put right in every bundle, the same few that came back in each class built from a list of boards (2 Jan 2027, ABM D06, D07, D16).
Arrows and rupee signs, no class code in a heading, four question lines clear of the title, short words in a map box, a line that fell behind the end of its board, an answer that stood for 0.3 s."""
import glob, json, re, sys
STAND = 1.9  # seconds an answer stands before the next board


def words(s):
    s = re.sub(r'\s*->\s*', ' → ', s).replace('₹ ', '₹').strip()
    return re.sub(r'^(ABM|BFM|ABFM|BRBL)?\s*[A-D]\d\d[a-d]?\s*[—:·-]+\s*', '', s)


def walk(x):
    if isinstance(x, dict): return {k: walk(v) for k, v in x.items()}
    if isinstance(x, list): return [walk(v) for v in x]
    return words(x) if isinstance(x, str) else x


SHORT = {'Preventive, detective, corrective': 'Prevent, detect, correct', 'Preventive, detective, punitive': 'Prevent, detect, punish', 'Sanctions, financial, reputation': 'Fine, loss, reputation'}


def tidy(L):
    L = walk(L); note = []
    for a, b in zip(L, L[1:] + [None]):
        for r in a.get('branches') or []: r['body'] = SHORT.get(r.get('body'), r.get('body'))
        if not b: continue
        # the answer needs time to be read: the next board waits for it
        last = max([a['revealAt']] + [c['t'] for c in a.get('aCues') or []]) if a.get('kind') == 'question' and a.get('revealAt') else max([c['t'] for c in (a.get('items') or []) + (a.get('steps') or [])] or [0])
        if last and b['t0'] - 3 < last < b['t0'] and b['t0'] < last + STAND and not b.get('isBrand'):
            t = round(last + STAND, 2); later = [v for v in times(b) if v > b['t0'] + 0.01]
            if not later or t < min(later): shift(b, b['t0'], t); note.append(f"{a.get('heading')}: answer stands until {t}")
            else: note.append(f"LOOK {a.get('heading')}: answer stands only {b['t0'] - last:.1f} s")
        # a line whose time lies behind the end of its board would never be seen
        for c in (a.get('items') or []) + (a.get('steps') or []):
            if c['t'] > b['t0'] - 1.2: note.append(f"LOOK {a.get('heading')}: \"{c['text']}\" comes at {c['t']}, the board ends at {b['t0']}")
        a['t1'] = b['t0']
    return L, note


def times(x):
    if isinstance(x, dict): return [v for k, v in x.items() if (k == 't' or k.endswith('At')) and isinstance(v, (int, float))] + [t for v in x.values() for t in times(v)]
    return [t for v in x for t in times(v)] if isinstance(x, list) else []


def shift(x, old, new):  # everything that began with the board begins with it still
    if isinstance(x, dict):
        for k, v in x.items():
            if isinstance(v, (int, float)) and abs(v - old) < 0.01 and (k in ('t', 't0') or k.endswith('At')): x[k] = new
            else: shift(v, old, new)
    elif isinstance(x, list):
        for v in x: shift(v, old, new)


if __name__ == '__main__':
    for i in sys.argv[1:]:
        P = sorted(glob.glob(f'video/stage/{i}/chapters/*.js'), key=lambda p: int(re.search(r'(\d+)\.js', p)[1])); D = []
        for p in P:
            s = open(p, encoding='utf8').read(); k = s.index('= [') + 2; D.append((p, s[:k], json.loads(s[k:].rstrip().rstrip(';'))))
        L, note = tidy([x for d in D for x in d[2]])
        for p, head, d in D: open(p, 'w', encoding='utf8').write(head + json.dumps(L[:len(d)], ensure_ascii=False, indent=2) + ';\n'); L = L[len(d):]
        p = f'video/stage/{i}/shared.js'; s = open(p, encoding='utf8').read(); a = ': 202 - (show.length - 1 - i) * 40;'
        if a in s: open(p, 'w', encoding='utf8').write(s.replace(a, ': show.length > 2 ? 208 - (show.length - 1 - i) * 36 : 202 - (show.length - 1 - i) * 40;'))
        print(i, 'tidy;', '; '.join(note) or 'nothing else')
