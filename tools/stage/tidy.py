#!/usr/bin/env python3
"""tidy.py <ID> …: small things put right in every bundle, the same few that came back in each class built from a list of boards (2 Jan 2027, ABM D06, D07, D16).
Arrows and rupee signs, no class code in a heading, four question lines clear of the title, short words in a map box, a line that fell behind the end of its board, an answer that stood for 0.3 s."""
import glob, json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'checks'))
from screen_numbers import spoken, U, T
STAND = 1.9  # seconds an answer stands before the next board


UP = str.maketrans('0123456789+-−n', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻ⁿ')


def maths(s):  # "sqrt(lambda) <= 0.9^5" reads like computer code (2 Jan 2027, ABM A11): λ, √, ≤, 0.9⁵
    s = re.sub(r'\bsqrt(?=\()', '√', s); s = re.sub(r'√\((\d[\d,.]*|λ|[a-z])\)', r'√\1', re.sub(r'\blambda\b', 'λ', s)); s = re.sub(r'(?<=× )pi\b', 'π', s)
    s = s.replace('<=', '≤').replace('>=', '≥').replace('beta-2', 'β₂')
    return re.sub(r'\^(\(([-−]?[\dn]+)\)|[\dn]+(?![\w.]))', lambda m: (m[2] or m[1]).translate(UP), s)


def words(s):
    s = maths(s)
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


NUM = {*U, *T, 'hundred', 'thousand', 'point'}
low = lambda w: re.findall(r'[a-z]+', part(w['word'])) or ['']
part = lambda x: re.sub('(' + '|'.join(T) + ')(one|two|three|four|five|six|seven|eight|nine)\\b', r'\1 \2', x.lower())  # "sixtyeight"


def said(text, W, a, b):
    """The second at which the voice says this line, between a and b: its last figure, else the first place with two of its words."""
    V = [w for w in W if a <= w['start'] < b]
    nums = [float(x.replace(',', '')) for x in re.findall(r'\d[\d,]*(?:\.\d+)?', re.sub(r'^\d[.)] ', '', text))]
    for v in nums[:-3:-1]:
        for i, w in enumerate(V):
            if low(w)[0] not in NUM or (i and low(V[i - 1])[-1] in NUM): continue
            j = i
            while j < len(V) and all(x in NUM or (x == 'and' and j > i) for x in low(V[j])) and j < i + 14: j += 1
            got = spoken(' '.join(part(x['word']) for x in V[i:j]))
            if v in got and (v == max(got) or v < 1 or any(abs(v - g) < 1e-9 for g in got if g != int(g)) or j - i < 3): return w['start']
    if nums: return None
    key = {x for x in re.findall(r'[a-z]{5,}', text.lower())}
    for i, w in enumerate(V):
        hit = {x for y in V[i:i + 9] for x in low(y) if x in key}
        if low(w)[0] in key and len(hit) >= 2: return w['start']
    return None


def retime(L, W):
    """Lines that came 0.6 s after each other because one long sentence says them all: each waits for its own words (2 Jan 2027, ABM A17)."""
    note = 0
    for a, b in zip(L, L[1:]):
        R = [(x, 't', 'text') for x in (a.get('items') or []) + (a.get('steps') or []) + (a.get('aCues') or [])]
        for c in a.get('cards') or []: R += [(c, 't', 'sub')] + [(c, f'sub{k}At', f'sub{k}') for k in (2, 3, 4) if c.get(f'sub{k}At')]
        R += [(a, f'question{k}At', f'question{k}') for k in (2, 3, 4, 5) if a.get(f'question{k}At')]
        if not R: continue
        R.sort(key=lambda r: r[0][r[1]]); prev = a['revealAt'] if a.get('aCues') and not a.get('question2At') else a['t0']; old = None
        for x, t, s in R:
            base = a['revealAt'] if s == 'text' and a.get('aCues') else None
            o = x[t]; q = max(old if old is not None else prev, base or 0); pile = o - q <= 0.65 or o < prev + 0.5
            lim = (a.get('hold') or {}).get('start', b['t0']) if s.startswith('question') else b['t0']
            if base and prev < base: prev = base
            if pile and o > a['t0'] + 0.01 and (x is not R[0][0] or t != R[0][1] or s.startswith('question')):
                n = said(str(x[s]), W, max(o, prev + 0.7), lim - 1.4)
                if n and n > o + 1.2: x[t] = round(n, 2); note += 1
                elif o < prev + 0.7 and prev + 0.9 < lim - 0.9: x[t] = round(prev + 0.9, 2)
            old = o; prev = max(prev, x[t])
    return note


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
        Y = json.load(open(glob.glob(f'video/stage/{i}/data/*words.json')[0])); X = [x for d in D for x in d[2]]; X.sort(key=lambda x: x['t0']); moved = retime(X, Y.get('words', Y))
        L, note = tidy([x for d in D for x in d[2]])
        for p, head, d in D: open(p, 'w', encoding='utf8').write(head + json.dumps(L[:len(d)], ensure_ascii=False, indent=2) + ';\n'); L = L[len(d):]
        p = f'video/stage/{i}/shared.js'; s = open(p, encoding='utf8').read(); a = ': 202 - (show.length - 1 - i) * 40;'
        if a in s: open(p, 'w', encoding='utf8').write(s.replace(a, ': show.length > 2 ? 208 - (show.length - 1 - i) * 36 : 202 - (show.length - 1 - i) * 40;'))
        print(i, 'tidy;', moved, 'lines wait for their words;', '; '.join(note) or 'nothing else')
