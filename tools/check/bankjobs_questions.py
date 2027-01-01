"""Make and check our own practice questions for the bank jobs course (never from a paper, a candidate or a teacher).
   python3 tools/check/bankjobs_questions.py make OUT_DIR [count per class, default 20]   writes <class>.json and <class>.md
   python3 tools/check/bankjobs_questions.py check OUT_DIR                                solves every file again
The maker builds a question; SOLVE works it out again from the PRINTED TEXT alone. A question is kept only if both agree, the
five options differ, exactly one is right, and (puzzles) the clues allow one arrangement and no single clue gives an answer away.
The banks go to Drive BANKJOBS/questions/, never into this public repo."""
import importlib.util, itertools as I, json, math, multiprocessing, pathlib, random, re, sys
from fractions import Fraction as F
_s = importlib.util.spec_from_file_location('plans', pathlib.Path(__file__).with_name('bankjobs_plans.py')); P = importlib.util.module_from_spec(_s); _s.loader.exec_module(P)
MAKE, SOLVE = {}, {}
SUP = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹'); NUS = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')
def show(v):
    v = F(v)
    if v.denominator == 1: return f'{int(v):,}'
    d = v.denominator
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    if d == 1 and v.denominator > 12: return f'{float(v):g}'
    w, r = divmod(abs(v), 1); return ('−' if v < 0 else '') + (f'{w} ' if w else '') + f'{r.numerator}/{r.denominator}'
def nums(s): return [F(x.replace(',', '')) for x in re.findall(r'\d[\d,]*(?:\.\d+)?', re.sub(r',(?!\d)', '', s))]
def line(s):                                  # a printed sum, worked out from its own signs
    s = s.split('=')[0].split(':')[-1].replace(',', '').replace('−', '-').replace('×', '*').replace('÷', '/').replace('[', '(').replace(']', ')').replace('%', '/100')
    s = re.sub(r'(\d+) (\d+)/(\d+)', r'(\1+\2/\3)', s); s = re.sub(r'√(\d+)', lambda m: str(P.find(lambda x: x * x == int(m[1]), range(1, 200))), s); s = re.sub(r'∛(\d+)', lambda m: str(P.find(lambda x: x ** 3 == int(m[1]), range(1, 60))), s)
    s = re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹]+)', lambda m: '**' + m[1].translate(NUS), s); s = re.sub(r'(\d+(?:\.\d+)?(?:/100)?) of (\d+)', r'(\1*\2)', s)
    s = re.sub(r'\d+(?:\.\d+)?', lambda m: f'F("{m[0]}")', s)         # every number exact, no floats
    return F(eval(s, {'F': F, '__builtins__': {}}))
def item(cls, text, ans, slips, r, unit='', fixed=None, work='', sec=35):
    """slips: {wrong value: why a student lands there}; filled up with near values"""
    if fixed: opts = list(fixed); val = opts.index(ans)
    else:
        a = F(ans); o, why = [a], {}
        for v, w in slips.items():
            v = F(v)
            if v not in o and v > 0 and len(o) < 4: o.append(v); why[show(v)] = w
        step = F(1) if a < 20 else F(2) if a < 60 else F(5) if a < 300 else F(10) ** (len(str(int(a))) - 2)
        if a.denominator > 1: step = F(1, 2)
        ks = [k for k in range(-5, 6) if k]; r.shuffle(ks)
        for k in ks:
            if len(o) < 5 and a + k * step > 0 and a + k * step not in o: o.append(a + k * step)
        if len(o) < 5: return None
        o.sort(); val = o.index(a); opts = [unit + show(v) for v in o]; slips = why
    return dict(cls=cls, q=text, options=opts, answer=val, work=work, slips={str(k): v for k, v in slips.items()}, seconds=sec)
def kind(cls, solver):
    def deco(f): MAKE.setdefault(cls, []).append(f); SOLVE[f.__name__] = solver; return f
    return deco
pick = lambda r, *a: r.choice(a)
# ---------- maths
SL = {'12.5': F(1, 8), '37.5': F(3, 8), '62.5': F(5, 8), '87.5': F(7, 8), '25': F(1, 4), '75': F(3, 4), '20': F(1, 5), '40': F(2, 5), '60': F(3, 5), '5': F(1, 20)}
@kind('M01', line)
def slice_of(r):
    p, f = r.choice(list(SL.items())); n = f.denominator * r.randint(6, 60) * (2 if f.denominator < 8 else 1)
    return item('M01', f'{p}% of {n:,} = ?', f * n, {n * F(1, f.denominator): 'one slice instead of all of them', n - f * n: 'the part that is left'}, r, work=f'{f.numerator} of {f.denominator} slices; one slice is {n // f.denominator}', sec=15)
@kind('M01', lambda t: (lambda n: P.find(lambda x: x * (100 - n[0]) == 100 * n[1], range(1, 20001)))([int(x) for x in nums(t)]))
def old_price(r):
    d = pick(r, 10, 20, 25, 40, 50); old = r.randint(4, 60) * 100; new = F(old * (100 - d), 100)
    return item('M01', f'After {d}% off, a bag costs ₹{show(new)}. What was the old price in rupees?', old, {new * (100 + d) / 100: f'{d}% added to the new price', new + d: 'the percent taken as rupees'}, r, work=f'{100 - d} parts are {show(new)}, so 100 parts are {old:,}', sec=25)
@kind('M01', lambda t: abs(F(100 + nums(t)[0]) * (100 - nums(t)[1]) / 100 - 100))
def up_down(r):
    p = r.randint(1, 9) * 5; return item('M01', f'A price goes up by {p}% and then down by {p}%. By how many per cent is it lower than at the start?', F(p * p, 100), {p: 'the down step alone', F(p * p, 10): 'a zero lost', 2 * p: 'both steps added'}, r, work=f'{p} × {p} ÷ 100', sec=20)
@kind('M02', line)
def chain(r):
    a = r.randint(11, 99) * 100 + r.randint(1, 99); b = (-a) % 100 + r.randint(2, 30) * 100; c = r.randint(3, 20) * 50 - r.randint(1, 9)
    v = a + b - c; u = c + (-c) % 50
    return item('M02', f'{a:,} + {b:,} − {c:,} = ?', v, {a + b - u - (u - c): 'the repair made the wrong way', v + 100: 'a carry too many'}, r, work=f'{a:,} + {b:,} = {a + b:,}; take {u}, give back {u - c}', sec=20)
@kind('M02', line)
def points(r):
    x = lambda lo, hi: F(r.randint(lo, hi), r.choice([10, 100])); a, b, c = x(900, 9900), x(300, 5000), x(300, 900); v = a + b - c
    if v <= 5: return None
    f = lambda z: f'{float(z):g}'; q = item('M02', f'{f(a)} + {f(b)} − {f(c)} = ?', v, {}, r, sec=25, work='the points one under the other')
    cand = [v, v + 1, v - 1, v + F(1, 10), v - F(9, 100) * 10]; cand = sorted(set(cand)); q['options'] = [f(z) for z in cand]; q['answer'] = cand.index(v); return q if len(cand) == 5 else None
@kind('M03', line)
def near_hundred(r):
    a, b = 100 - r.randint(2, 12), 100 - r.randint(2, 12); v = a * b; x, y = 100 - a, 100 - b
    return item('M03', f'{a} × {b} = ?', v, {(100 - x - y) * 100 + x + y: 'the gaps added, not multiplied', (100 - x - y) * 10 + x * y: 'a place lost'}, r, work=f'100 − {x} − {y} = {100 - x - y}; {x} × {y} = {x * y:02d}', sec=15)
@kind('M03', line)
def partner(r):
    k, m = pick(r, (25, 4), (125, 8), (5, 2), (50, 2)); n = m * r.randint(6, 40); return item('M03', f'{n} × {k} = ?', n * k, {n * k * 10: 'a zero too many', n * k // 2: 'halved once too often'}, r, work=f'{n} ÷ {m} = {n // m}, times {k * m}', sec=15)
@kind('M04', line)
def order1(r):
    b, c, q = r.randint(2, 9), r.randint(2, 9), r.randint(2, 15); a = b * c * q; return item('M04', f'{a} ÷ {b} × {c} = ?', q * c * c, {q: 'the multiply done first'}, r, work=f'from the left: {a // b} × {c}', sec=15)
@kind('M04', line)
def order2(r):
    p, q = r.randint(2, 6), r.randint(2, 6); k, m, n = r.randint(2, 9), r.randint(2, 9), r.randint(3, 9); top = k * p * q; out = k + m * n + r.randint(10, 90)
    return item('M04', f'{out} − [{top} ÷ ({p} of {q}) + {m} × {n}] = ?', out - k - m * n, {out - k + m * n: 'the minus kept from the second part', out - top // p * q - m * n: '"of" done after the divide sign', (out - k - m) * n: 'the last times done on everything'}, r, work=f'{p} of {q} = {p * q}; {k} + {m * n} = {k + m * n}', sec=35)
@kind('M05', line)
def mixed(r):
    d = pick(r, (2, 3, 6), (2, 4, 4), (3, 4, 12), (2, 5, 10)); w = [r.randint(3, 9), r.randint(2, 6), r.randint(1, 4)]; n = [r.choice([k for k in range(1, x) if math.gcd(k, x) == 1]) for x in d]; f = [a + F(b, c) for a, b, c in zip(w, n, d)]; v = f[0] + f[1] - f[2]
    return item('M05', ' + '.join(f'{a} {b}/{c}' for a, b, c in zip(w[:2], n, d)) + f' − {w[2]} {n[2]}/{d[2]} = ?', v, {w[0] + w[1] - w[2] + F(n[0], d[0]) + F(n[1], d[1]) + F(n[2], d[2]): 'the minus left off the small part', v + 1: 'the one that was borrowed forgotten'}, r, work=f'whole parts {w[0] + w[1] - w[2]}, small parts {show(sum(f) - 2 * f[2] - (w[0] + w[1] - w[2])) if v != w[0] + w[1] - w[2] else 0}', sec=35)
@kind('M05', line)
def mixed_times(r):
    for _ in range(200):
        a, b = F(r.randint(5, 40), r.randint(2, 9)), F(r.randint(5, 40), r.randint(2, 9)); v = a * b
        if a.denominator > 1 < b.denominator and v.denominator == 1 and a > 1 < b and v < 60: break
    else: return None
    return item('M05', f'{show(a)} × {show(b)} = ?', v, {int(a) * int(b): 'only the whole parts multiplied', int(a) * int(b) + 1: 'the small parts rounded'}, r, work=f'{a.numerator}/{a.denominator} × {b.numerator}/{b.denominator}, then cancel', sec=25)
@kind('M06', line)
def roots(r):
    a, b = r.randint(21, 75), r.randint(4, 15); return item('M06', f'√{a * a} + ∛{b ** 3} = ?', a + b, {a + b + 10 - 2 * (a % 10): 'the other number with the same last digit', a: 'the cube root forgotten'}, r, work=f'{a} + {b}', sec=25)
@kind('M06', line)
def two_squares(r):
    b = r.randint(12, 60); a = b + r.randint(2, 9); return item('M06', f'{a}² − {b}² = ?', (a - b) * (a + b), {(a - b) ** 2: 'the difference squared', a + b: 'the gap forgotten'}, r, work=f'{a - b} × {a + b}', sec=15)
@kind('M07', line)
def powers(r):
    b = pick(r, 2, 3, 5); x, y = r.randint(3, 9), r.randint(3, 9); z = x + y - r.randint(1, {2: 8, 3: 5, 5: 4}[b]); z = max(z, 1); s = lambda k: str(k).translate(SUP)
    return item('M07', f'{b}{s(x)} × {b}{s(y)} ÷ {b}{s(z)} = ?', b ** (x + y - z), {(x + y - z) * b: 'the small number used as a factor', b ** (x + y - z + 1): 'one power too many', b ** max(x + y - z - 1, 0): 'one power too few'}, r, work=f'{x} + {y} − {z} = {x + y - z}', sec=20)
@kind('M08', None)
def nearly(r):
    p, n, a, b = pick(r, 20, 25, 40, 50, 75), r.randint(4, 20) * 40, r.randint(6, 20), r.randint(5, 15); j = lambda x: x + r.choice([-1, 1]) * r.randint(1, 3) / 100; v = F(p * n, 100) + a * b; t = f'{j(p):.2f}% of {n + r.choice([-1, 1]) * r.randint(1, 4) / 10:.1f} + {j(a):.2f} × {j(b):.2f} = ?'
    q = item('M08', t + ' (nearly)', v, {}, r, work=f'{p}% of {n} + {a} × {b}', sec=30); g = max(10, int(v) // 12); k = r.randint(0, 4); q['options'] = [show(v + (i - k) * g) for i in range(5)]; q['answer'] = k; q['gap'] = g; return q if v - k * g > 0 else None
def solve_nearly(t):
    p, n, a, b = map(float, nums(t)); return p * n / 100 + a * b
SOLVE['nearly'] = solve_nearly
def rule(t):                                   # next number; the same rule finder for both series classes, must find one rule only
    s = [int(x) for x in nums(t.split('?')[0])]; g = [b - a for a, b in zip(s, s[1:])]; n = len(g); out = set(); h = [b - a for a, b in zip(g, g[1:])]; k = [b - a for a, b in zip(h, h[1:])]
    if len(set(h)) == 1: out.add(s[-1] + g[-1] + h[0])
    elif len(set(k)) == 1: out.add(s[-1] + g[-1] + h[-1] + k[0])
    for e in (2, 3):
        for q in range(12):
            if all(g[i] == (i + q) ** e for i in range(n)): out.add(s[-1] + (n + q) ** e)
    for a in range(1, 9):
        for d in (0, 1, 2):
            m = [F(a, 2) + F(d * i, 2) for i in range(n + 1)]; c = [s[i + 1] - s[i] * m[i] for i in range(n)]
            if len({y - x for x, y in zip(c, c[1:])}) == 1: out.add(s[-1] * m[n] + c[-1] + c[1] - c[0])
    return P.only(out)
@kind('M09', rule)
def gaps(r):
    s = [r.randint(3, 40)]; t = r.randint(0, 3)
    if t == 0: a, d = r.randint(3, 12), r.randint(2, 9); g = [a + d * i for i in range(6)]; w = f'gaps grow by {d}'
    elif t == 1: q = r.randint(1, 7); g = [(i + q) ** 2 for i in range(6)]; w = f'gaps are squares from {q}²'
    elif t == 2: q = r.randint(1, 3); g = [(i + q) ** 3 for i in range(6)]; w = f'gaps are cubes from {q}³'
    else: a, d, e = r.randint(2, 9), r.randint(2, 6), r.randint(1, 4); g = [a + d * i + e * i * (i - 1) // 2 for i in range(6)]; w = 'the gaps of the gaps grow evenly'
    for x in g: s.append(s[-1] + x)
    return item('M09', ', '.join(map(str, s[:6])) + ', ?  What comes next?', s[6], {s[5] + g[4]: 'the last gap used again', s[5] + 2 * g[4] - g[3]: 'the gap of the gap not grown'}, r, work=f'{w}: {", ".join(map(str, g))}', sec=30)
@kind('M10', rule)
def times(r):
    t = r.randint(0, 2); s = [r.randint(2, 9)]
    if t == 0: m, e = [1 + i for i in range(5)], r.choice([0, 1]); c0 = r.randint(1, 4); c = [c0 + e * i for i in range(5)]
    elif t == 1: m = [F(i + 1, 2) for i in range(5)]; c = [0] * 5; s = [8 * r.randint(4, 15)]
    else: k = r.choice([2, 3]); m = [k] * 5; c0 = r.randint(-3, 5); c = [c0 + i * r.choice([1]) for i in range(5)]
    for a, b in zip(m, c): s.append(s[-1] * a + b)
    if any(F(x).denominator > 1 or x < 1 for x in s): return None
    s = [int(x) for x in s]
    return item('M10', ', '.join(map(str, s[:5])) + ', ?  What comes next?', s[5], {s[4] * m[3] + c[3]: 'the last step used again', s[4] * m[4]: 'the added number forgotten'}, r, work='; '.join(f'× {show(a)}' + (f' {"+" if b > 0 else "−"} {abs(b)}' if b else '') for a, b in zip(m, c)), sec=35)
FIVE = ['x > y', 'x ≥ y', 'x < y', 'x ≤ y', 'x = y or cannot be said']
def eqs(t):
    c = [(0 if not s else int(a or 1) * (-1 if s == '−' else 1), int(b) * (-1 if z == '−' else 1)) for s, a, z, b in re.findall(r'[xy]² (?:([+−]) (\d*)[xy] )?([+−]) (\d+) = 0', t)]; assert len(c) == 2; v = P.compare(*c); return v if v in FIVE else FIVE[4]
@kind('M12', eqs)
def two_eq(r):
    def e(v):
        a, b = r.choice([-1, 1]) * r.randint(1, 12), r.choice([-1, 1]) * r.randint(1, 12); s, p = -(a + b), a * b; f = lambda n, z: ('+ ' if n > 0 else '− ') + (f'{abs(n)}' if abs(n) > 1 or not z else '') + f'{z} ' if n else ''
        return f'{v}² {f(s, v)}{f(p, "")}= 0', (a, b)
    (t1, a), (t2, b) = e('x'), e('y'); t = f'I: {t1}   II: {t2}   How do x and y stand to each other?'; return item('M12', t, eqs(t), {}, r, fixed=FIVE, work=f'x is {a[0]} or {a[1]}; y is {b[0]} or {b[1]}'.replace('-', '−'), sec=35)
@kind('M14', lambda t: (lambda n: P.find(lambda s: s * (100 - n[0]) * (100 - n[1]) == n[2] * 10000, range(100, 200001)))([int(x) for x in nums(t)]))
def salary(r):
    a, b, s = pick(r, 20, 25, 30, 40, 50), pick(r, 10, 20, 25, 50), r.randint(10, 80) * 1000; left = F(s * (100 - a) * (100 - b), 10000)
    if left.denominator > 1 or a + b >= 100: return None
    return item('M14', f'{a}% of a salary goes on food and {b}% of the rest on rent. ₹{show(left)} is left. How many rupees is the salary?', s, {round(left * 100 / (100 - a - b), -2): 'rent counted on the whole salary'}, r, work=f'{100 - a} parts, and {100 - b}% of them: {show(F((100 - a) * (100 - b), 100))} parts of 100', sec=40)
@kind('M14', lambda t: 100 - F(10000) / (100 + nums(t)[0]))
def price_up(r):
    p = pick(r, 25, F(100, 3), 50, 100, 60, F(50, 3), F(25, 2)); p = F(p)
    if p.denominator > 1: return None
    return item('M14', f'The price of oil goes up by {show(p)}%. A family spends the same money as before. By how many per cent does its use fall?', 100 - F(10000) / (100 + p), {p: 'the rise itself'}, r, work=f'100 parts of money, {show(100 + p)} parts of price', sec=25)
@kind('M16', lambda t: (lambda n: P.find(lambda u: u * sum(n[1:4]) == n[0]) * max(n[1:4]))([int(x) for x in nums(t)]))
def share(r):
    a = r.sample(range(2, 10), 3); u = r.randint(4, 60) * 10; return item('M16', f'₹{sum(a) * u:,} is shared in the ratio {a[0]} : {a[1]} : {a[2]}. How many rupees is the largest share?', max(a) * u, {min(a) * u: 'the smallest share', (max(a) - min(a)) * u: 'the gap between two shares'}, r, work=f'{sum(a)} parts; one part is {u}', sec=20)
# ---------- reasoning: puzzles; every clue is read back from its printed words
NM = 'ABCDEFGHJKLMNPQRSTUV'; NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight']; ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth']
CL = [(r'^(\w) lives on floor (\d)\.$', lambda d, n, a, k: d[a] == int(k)), (r'^(\w) lives just above (\w)\.$', lambda d, n, a, b: d[a] == d[b] + 1), (r'^(\w) lives somewhere above (\w)\.$', lambda d, n, a, b: d[a] > d[b]),
      (r'^(\w+) (?:floor|floors) (?:is|are) between (\w) and (\w)\.$', lambda d, n, k, a, b: abs(d[a] - d[b]) == NUM.index(k.lower()) + 1), (r'^(\w) lives neither on the lowest nor on the highest floor\.$', lambda d, n, a: 1 < d[a] < n),
      (r'^(\w) does not live next to (\w)\.$', lambda d, n, a, b: abs(d[a] - d[b]) != 1),
      (r'^(\w) sits just to the (right|left) of (\w)\.$', lambda d, n, a, s, b: d[a] - d[b] == (1 if s == 'right' else -1)), (r'^(\w) sits at one of the ends\.$', lambda d, n, a: d[a] in (1, n)), (r'^(\w) is (\w+) to the right of (\w)\.$', lambda d, n, a, k, b: d[a] == d[b] + ORD.index(k)), (r'^(\w) is (\w+) to the left of (\w)\.$', lambda d, n, a, k, b: d[a] == d[b] - ORD.index(k)),
      (r'^(\w+) (?:person|people) (?:sits|sit) between (\w) and (\w)\.$', lambda d, n, k, a, b: abs(d[a] - d[b]) == NUM.index(k.lower()) + 1), (r'^(\w) and (\w) are not neighbours\.$', lambda d, n, a, b: abs(d[a] - d[b]) != 1), (r'^(\w) sits in the middle\.$', lambda d, n, a: 2 * d[a] == n + 1),
      (r'^(\w) sits opposite (\w)\.$', lambda d, n, a, b: (d[a] - d[b]) % n * 2 == n), (r'^(\w) sits on the immediate (left|right) of (\w)\.$', lambda d, n, a, s, b: (d[a] - d[b]) % n == (1 if s == 'left' else n - 1)),
      (r'^(\w) sits (second) to the (left|right) of (\w)\.$', lambda d, n, a, _, s, b: (d[a] - d[b]) % n == (2 if s == 'left' else n - 2)), (r'^(\w) does not sit next to (\w)\.$', lambda d, n, a, b: (d[a] - d[b]) % n not in (1, n - 1))]
def read(c):
    for pat, f in CL:
        m = re.match(pat, c)
        if m: return lambda d, n, f=f, g=m.groups(): f(d, n, *g)
    raise ValueError(c)
def clues(kind_, d, n, r):
    a, b = r.sample(list(d), 2); k = abs(d[a] - d[b]); pl = lambda x, one, many: f'{NUM[x].capitalize()} {one if x == 1 else many}'
    if kind_ == 'R01': c = [f'{a} lives on floor {d[a]}.'] * (r.random() < .25) + [f'{a} lives just above {b}.', f'{a} lives somewhere above {b}.', f'{pl(k - 1, "floor is", "floors are")} between {a} and {b}.', f'{a} lives neither on the lowest nor on the highest floor.', f'{a} does not live next to {b}.']
    elif kind_ == 'R09': c = [f'{a} sits at one of the ends.', *([f'{a} sits just to the right of {b}.', f'{a} sits just to the left of {b}.'] if k == 1 else [f'{a} is {ORD[k]} to the right of {b}.', f'{a} is {ORD[k]} to the left of {b}.']), f'{pl(k - 1, "person sits", "people sit")} between {a} and {b}.', f'{a} and {b} are not neighbours.', f'{a} sits in the middle.']
    else: c = [f'{a} sits opposite {b}.', f'{a} sits on the immediate left of {b}.', f'{a} sits on the immediate right of {b}.', f'{a} sits second to the left of {b}.', f'{a} sits second to the right of {b}.', f'{a} does not sit next to {b}.']
    c = [x for x in c if not x.startswith('No ') and read(x)(d, n)]; return r.choice(c) if c else None
def orders(names, circle):
    n = len(names)
    return [dict(zip(names, (0,) + p)) for p in I.permutations(range(1, n))] if circle else [dict(zip(names, p)) for p in I.permutations(range(1, n + 1))]
ASK = {'R01': [(r'Who lives on the highest floor\?', lambda d, n: P.at(d, n)), (r'Who lives on the lowest floor\?', lambda d, n: P.at(d, 1)), (r'Who lives just above (\w)\?', lambda d, n, a: P.at(d, d[a] + 1)), (r'How many floors are between (\w) and (\w)\?', lambda d, n, a, b: abs(d[a] - d[b]) - 1), (r'How many people live above (\w)\?', lambda d, n, a: n - d[a])],
       'R09': [(r'Who sits at the left end\?', lambda d, n: P.at(d, 1)), (r'Who sits at the right end\?', lambda d, n: P.at(d, n)), (r'Who is on the immediate right of (\w)\?', lambda d, n, a: P.at(d, d[a] + 1)), (r'How many people sit between (\w) and (\w)\?', lambda d, n, a, b: abs(d[a] - d[b]) - 1), (r'How many people sit to the left of (\w)\?', lambda d, n, a: d[a] - 1)],
       'R11': [(r'Who sits opposite (\w)\?', lambda d, n, a: P.at(d, (d[a] + n // 2) % n)), (r'Who sits on the immediate left of (\w)\?', lambda d, n, a: P.at(d, (d[a] + 1) % n)), (r'Who sits on the immediate right of (\w)\?', lambda d, n, a: P.at(d, (d[a] - 1) % n)), (r'Who sits second to the left of (\w)\?', lambda d, n, a: P.at(d, (d[a] + 2) % n))]}
ASK['R05'] = ASK['R01']
HEAD = {'R01': '{N} people, {L}, live on {n} floors, one on each. The lowest floor is number 1.', 'R09': '{N} people, {L}, sit in one row. All of them look north.', 'R11': '{N} people, {L}, sit round a table at equal distances. All of them look at the centre.'}
def answer(cls, d, n, q):
    for pat, f in ASK[cls]:
        m = re.fullmatch(pat, q)
        if m:
            try: return f(d, n, *m.groups())
            except AssertionError: return None
def solve_set(cls, text, q):
    h, *cs = text.split('\n'); names = re.findall(r'\b([A-Z])\b', h); n = len(names); fs = [read(c) for c in cs]
    sol = [d for d in orders(names, cls == 'R11') if all(f(d, n) for f in fs)]; assert len(sol) == 1, len(sol); return answer(cls, sol[0], n, q)
def puzzle(cls, r, ask=4):
    n = r.choice([6, 6, 8]) if cls == 'R11' else r.choice([6, 7]) if cls == 'R01' else 7; names = sorted(r.sample(NM, n)); every = orders(names, cls == 'R11'); d = r.choice(every); left, cs, tries = every, [], 0
    while len(left) > 1:
        tries += 1
        if tries > 300: return None
        c = clues(cls, d, n, r)
        if not c or c in cs: continue
        f = read(c); new = [x for x in left if f(x, n)]
        if len(new) < len(left): cs.append(c); left = new
    for c in cs[:]:                            # strike every clue that is not needed
        rest = [read(x) for x in cs if x != c]
        if sum(all(f(x, n) for f in rest) for x in every) == 1: cs.remove(c)
    if not 4 <= len(cs) <= 7 or len({x for c in cs for x in re.findall(r'\b[A-Z]\b', c)}) < n - 1: return None
    r.shuffle(cs); text = '\n'.join([HEAD[cls].format(N=NUM[n].capitalize(), n=NUM[n], L=', '.join(names[:-1]) + ' and ' + names[-1])] + cs); qs = []; pats = ASK[cls][:]; r.shuffle(pats); pats *= 3
    for pat, _ in pats:
        if len(qs) == ask: break
        a, b = r.sample(names, 2); q = re.sub(r'\\\?', '?', pat); q = q.replace(r'(\w)', a, 1).replace(r'(\w)', b, 1); v = answer(cls, d, n, q)
        if v is None or any(q == x['q'] for x in qs) or any(str(v) == x['options'][x['answer']] for x in qs): continue
        if any(len({answer(cls, x, n, q) for x in every if read(c)(x, n)}) == 1 for c in cs): continue   # one clue alone gives it away
        if isinstance(v, str): o = r.sample([x for x in names if x != v and x not in q.replace('Who', '')], 4) + [v]; o.sort()
        else: lo = max(0, min(v - r.randint(0, 4), n - 5)); o = list(range(lo, lo + 5))
        if v not in o: continue
        qs.append(dict(cls=cls, set=text, q=q, options=[str(x) for x in o], answer=o.index(v), work=('from the lowest: ' if cls == 'R01' else 'from the left: ' if cls == 'R09' else 'with the clock: ') + ' '.join(sorted(d, key=d.get)), slips={}, seconds=35))
    return qs if len(qs) == ask else None
# ---------- statements and signs
THINGS = 'pens books maps cups plates bowls chairs tables lamps boxes keys bags roads trees rivers shops coins notes cards files'.split()
TV = ['only I follows', 'only II follows', 'either I or II follows', 'neither follows', 'both follow']
def sentence(s, k):
    for pat, f in [(r'All (\w+) are (\w+)\.?', P.All), (r'Some (\w+) are not (\w+)\.?', P.Not), (r'Some (\w+) are (\w+)\.?', P.Some), (r'No (\w+) are (\w+)\.?', P.No), (r'Only a few (\w+) are (\w+)\.?', P.Few)]:
        m = re.fullmatch(pat, s.strip())
        if m: return f(k.index(m[1]), k.index(m[2]))
    m = re.fullmatch(r'That all (\w+) are (\w+) is a possibility\.?', s.strip()); return P.Can(P.All(k.index(m[1]), k.index(m[2])))
CACHE = {}
def parts(t):
    pre, c1, c2 = re.fullmatch(r'Statements: (.*) Conclusions: I: (.*?) II: (.*)', t).groups(); return pre, c1, c2, [x for x in THINGS if re.search(rf'\b{x}\b', pre)]
def why_syl(t):                                # a reason a student can draw; None where answer keys disagree (a certain thing called a possibility)
    pre, c1, c2, k = parts(t); W = sorted(P.worlds(len(k), [sentence(s, k) for s in re.findall(r'[^.]+\.', pre)]), key=len); out = []; fs = [sentence(c, k) for c in (c1, c2)]
    draw = lambda w: '; '.join('something that is only among the ' + n[0] if len(n) == 1 else 'something that is among the ' + ' and the '.join(n) for n in ([k[i] for i in range(len(k)) if g[i]] for g in w))
    for n, c in zip(('I', 'II'), fs):
        if isinstance(c, tuple):
            good = [w for w in W if c[1](w)]
            if len(good) == len(W): return None
            out.append(f'{n} can be: picture {draw(good[0])}' if good else f'{n} can never be')
        else:
            bad = [w for w in W if not c(w)]; out.append(f'{n} need not be true: picture {draw(bad[0])}' if bad else f'{n} is true in every picture')
    if solve_syl(t).startswith('either'): out.append('but the two can never be both true nor both false, so one of them holds')
    return '. '.join(out)
def solve_syl(t):
    pre, c1, c2, k = parts(t); key = (pre, c1, c2)
    if key not in CACHE: CACHE[key] = P.verdict(P.worlds(len(k), [sentence(s, k) for s in re.findall(r'[^.]+\.', pre)]), sentence(c1, k), sentence(c2, k))
    return dict(zip(['only I', 'only II', 'either', 'neither', 'both'], TV))[CACHE[key]]
def syl(cls, heads, tails):
    def f(r):
        x, y, z = k = r.sample(THINGS, 3); pre = f'{r.choice(heads).format(x, y)} {r.choice(heads).format(y, z)}'; a, b = r.choice([(x, z), (z, x)]); c = r.sample(tails, 2)
        if cls == 'R20' and r.random() < .6: c = r.choice([['Some {} are {}.', 'No {} are {}.'], ['All {} are {}.', 'Some {} are not {}.']])
        t = f'Statements: {pre} Conclusions: I: {c[0].format(a, b)} II: {c[1].format(a, b)}'
        if c[0].startswith('That') and c[1].startswith('That'): return None
        w = why_syl(t); return item(cls, t, solve_syl(t), {}, r, fixed=TV, work=w, sec=25) if w else None
    f.__name__ = 'syl_' + cls; MAKE[cls] = [f]; SOLVE[f.__name__] = solve_syl
ST = ['All {} are {}.', 'Some {} are {}.', 'No {} are {}.']; CT = ['All {} are {}.', 'Some {} are {}.', 'No {} are {}.', 'Some {} are not {}.']
syl('R17', ST, CT); syl('R18', ST + ['Only a few {} are {}.'] * 4, CT); syl('R19', ST, CT + ['That all {} are {} is a possibility.'] * 3); syl('R20', ST, CT)
OPS = {'>': lambda a, b: a > b, '<': lambda a, b: a < b, '≥': lambda a, b: a >= b, '≤': lambda a, b: a <= b, '=': lambda a, b: a == b}
def why_sign(t):                               # None where answer keys disagree (a weaker sign although the strict one is certain)
    s, c1, c2 = re.fullmatch(r'Statement: (.*?)\s+Conclusions: I: (.*?)\s+II: (.*)', t).groups(); w = s.split(); L = w[::2]; out = []
    V = [v for v in (dict(zip(L, p)) for p in I.product(range(4), repeat=4)) if all(OPS[w[i]](v[w[i - 1]], v[w[i + 1]]) for i in range(1, 7, 2))]
    for a, o, b in {tuple(c1.split()), tuple(c2.split())}:
        rel = ''.join(x for x in '>=<' if any(OPS[x](v[a], v[b]) for v in V))
        if o in '≥≤' and len(rel) == 1 and OPS[o](*{'>': (1, 0), '=': (0, 0), '<': (0, 1)}[rel]): return None
        x = f'between {a} and {b} ' + ('nothing is certain' if len(rel) == 3 else 'it can be ' + ' or '.join(rel) if len(rel) == 2 else f'only {rel} is possible')
        if x not in out: out.append(x)
    return '; '.join(sorted(out))
def solve_sign(t):
    s, c1, c2 = re.fullmatch(r'Statement: (.*?)\s+Conclusions: I: (.*?)\s+II: (.*)', t).groups(); w = s.split(); L = w[::2]
    def one(c): a, o, b = c.split(); return lambda v: OPS[o](v[a], v[b])
    return dict(zip(['only I', 'only II', 'either', 'neither', 'both'], TV))[P.signs(L, lambda v: all(OPS[w[i]](v[w[i - 1]], v[w[i + 1]]) for i in range(1, len(w), 2)), one(c1), one(c2))]
def sign(cls):
    def f(r):
        L = r.sample(NM, 4); up = r.random() < .5; o = [r.choice('>≥=' if up else '<≤=') for _ in range(3)]
        if r.random() < .3: o[r.randrange(3)] = '<' if up else '>'
        st = ' '.join(x for p in zip(L, o) for x in p) + ' ' + L[3]; i, j = sorted(r.sample(range(4), 2)); k, m = sorted(r.sample(range(4), 2))
        if cls == 'R23': k, m = i, j; i, j, k, m = 0, 3, 0, 3; c = r.sample('><=≤≥', 2)
        else: c = [r.choice('>≥=' if up else '<≤=') for _ in 'ab']
        if (i, j, c[0]) == (k, m, c[1]): return None
        t = f'Statement: {st}   Conclusions: I: {L[i]} {c[0]} {L[j]}   II: {L[k]} {c[1]} {L[m]}'; w = why_sign(t); return item(cls, t, solve_sign(t), {}, r, fixed=TV, work=w, sec=20) if w else None
    f.__name__ = 'sign_' + cls; MAKE[cls] = [f]; SOLVE[f.__name__] = solve_sign
sign('R22'); sign('R23')
# ---------- directions, rows, queues
DIRS = {'north': 'N', 'south': 'S', 'east': 'E', 'west': 'W'}
def steps(t): return [(DIRS[d], int(n)) for n, d in re.findall(r'(\d+) km (north|south|east|west)', t)]
@kind('R29', lambda t: (lambda n: P.find(lambda x: x * x == n, range(1, 200)))(sum(c * c for c in P.walk(steps(t)))))
def far(r):
    a, b = r.choice([(3, 4), (6, 8), (5, 12), (8, 15), (9, 12), (12, 16)]); a, b = r.sample([a, b], 2); u, v = r.choice([('north', 'south'), ('south', 'north')]); w = r.choice(['east', 'west']); e = r.randint(1, 5)
    return item('R29', f'Leela walks {a + e} km {u}, then {b} km {w}, then {e} km {v}. How many km is she from her start, in a straight line?', math.isqrt(a * a + b * b), {a + b: 'the two sides added', a + b + 2 * e: 'the whole road'}, r, work=f'{a} and {b} are the two short sides', sec=25)
COMP = ['north-east', 'north-west', 'south-east', 'south-west', 'north']
@kind('R30', lambda t: P.where(*(-c for c in P.walk(steps(t)))))
def back(r):
    u, w = r.choice(['north', 'south']), r.choice(['east', 'west']); a, b = r.sample(range(2, 15), 2); t = f'Leela walks {a} km {u} and then {b} km {w}. In which direction is her start, seen from where she stands now?'; v = ('south' if u == 'north' else 'north') + '-' + ('west' if w == 'east' else 'east')
    return item('R30', t, v, {f'{u}-{w}': 'seen from the start, not from the end'}, r, fixed=COMP, work=f'she stands {u}-{w} of the start; turn both', sec=20)
def q38(t):
    n = [int(x) for x in re.findall(r'\d+', t)]
    if 'between' in t: return len(range(n[1] + 1, n[0] - n[2] + 1))
    return len(range(n[1], n[0] + 1)) if 'In a row of' in t else len(range(1, n[0])) + 1 + len(range(1, n[1]))
@kind('R38', q38)
def place(r):
    n = r.randint(25, 60); a = r.randint(5, n - 5); k = r.randint(0, 2); o = lambda x: f'{x}{"th" if x % 100 in (11, 12, 13) else {1: "st", 2: "nd", 3: "rd"}.get(x % 10, "th")}'
    if k == 0: return item('R38', f'In a row of {n} people, Asha is {o(a)} from the left. What is her place from the right?', n - a + 1, {n - a: 'the one not added', n - a - 1: 'taken away instead of added'}, r, work=f'{n} − {a} + 1', sec=15)
    if k == 1: return item('R38', f'Asha is {o(a)} from the left and {o(n - a + 1)} from the right. How many people are in the row?', n, {n + 1: 'Asha counted twice', n - 1: 'one taken away too often'}, r, work=f'{a} + {n - a + 1} − 1', sec=15)
    b = r.randint(3, n - a - 2) if n - a > 5 else 0
    return item('R38', f'There are {n} people in a row. Lata is {o(a)} from the left and Mohan is {o(b)} from the right. How many people are between them?', n - a - b, {n - a - b + 1: 'one of the two counted', n - a - b - 1: 'one taken away too often'}, r, work=f'{n} − {a} − {b}', sec=20) if b else None
def solve_row(t):
    row = t.split('\n')[0].split(); q = t.split('\n')[1]; m = re.fullmatch(r'Which is the (\d+)\w\w to the (left|right) of the (\d+)\w\w from the (left|right)\?', q); k, s, a, e = m.groups(); i = int(a) - 1 if e == 'left' else len(row) - int(a); i += int(k) * (-1 if s == 'left' else 1); assert 0 <= i < len(row); return row[i]
@kind('R36', solve_row)
def inrow(r):
    row = r.sample('ABDEFGHJKMNPRTUV', 9) + r.sample('23456789', 6) + r.sample('#%&@★$', 5); r.shuffle(row); n = len(row); o = lambda x: f'{x}{"th" if x in (11, 12, 13) else {1: "st", 2: "nd", 3: "rd"}.get(x % 10, "th")}'; a, k = r.randint(5, 13), r.randint(2, 6); e, s = pick(r, 'left', 'right'), pick(r, 'left', 'right'); i = a - 1 if e == 'left' else n - a; j = i + (-k if s == 'left' else k)
    if not 0 <= j < n or not 0 <= 2 * i - j < n: return None
    w = [row[j], row[2 * i - j]]; w += r.sample([x for x in row if x not in w], 3); ans, slip = w[0], w[1]; r.shuffle(w)
    return item('R36', ' '.join(row) + f'\nWhich is the {o(k)} to the {s} of the {o(a)} from the {e}?', ans, {slip: 'counted to the wrong side'}, r, fixed=w, work=f'{a} {"−" if e == s else "+"} {k} = {a - k if e == s else a + k} from the {e}', sec=20)
# ---------- make, check, write
def same(q, v):
    o = q['options'][q['answer']]
    if 'gap' in q: return abs(float(v) - float(o.replace(',', ''))) < q['gap'] / 3
    if isinstance(v, str): return v == o
    p = re.fullmatch(r'(−?)(?:([\d,.]+) ?)?(?:(\d+)/(\d+))?', o); return F(v) == F((p[2] or '0').replace(',', '')) + (F(int(p[3]), int(p[4])) if p[3] else 0)
def fault(q):
    if len(set(q['options'])) != 5: return 'options not five different ones'
    try: v = solve_set(q['cls'], q['set'], q['q']) if 'set' in q else SOLVE[q['kind']](q['q'])
    except Exception as e: return f'not solved: {type(e).__name__} {e}'
    return None if (str(v) == q['options'][q['answer']] if 'set' in q else same(q, v)) else f'solver says {v}'
def bank(cls, count):
    r = random.Random('caiib-bankjobs-' + cls); out, seen, lost = [], set(), 0; per = {}
    for _ in range(4000):
        if len(out) >= count: break
        if cls in ('R01', 'R09', 'R11'): new = puzzle(cls, r) or []
        else:
            f = min(MAKE[cls], key=lambda g: per.get(g.__name__, 0)); q = f(r); per[f.__name__] = per.get(f.__name__, 0) + (1 if q else 0); new = [dict(q, kind=f.__name__)] if q else []
        if not new or (new[0].get('set', '') + new[0]['q']) in seen: continue
        if 'kind' in new[0] and len(new[0]['options']) == 5 and new[0]['options'][0] in TV + FIVE[:1]:   # fixed options: no answer more than a third of the bank
            if sum(x['answer'] == new[0]['answer'] for x in out) >= math.ceil(count * .3): continue
        bad = [x for x in map(fault, new) if x]
        if bad: lost += 1; LOST.append((cls, bad[0], new[0]['q'][:80])); continue
        seen.add(new[0].get('set', '') + new[0]['q']); out += new
    return out[:count]
LOST = []
def md(cls, qs):
    t = [f'# {cls} practice · {len(qs)} questions · {sum(q["seconds"] for q in qs) // 60 + 1} minutes · wrong answer −¼', 'Our own questions, made and solved by `tools/check/bankjobs_questions.py`. Answers at the end.', '']; last = None
    for i, q in enumerate(qs, 1):
        if q.get('set') != last and q.get('set'): t += ['', '**' + q['set'].split('\n')[0] + '**'] + ['- ' + c for c in q['set'].split('\n')[1:]]; last = q['set']
        t.append(f'{i}. ' + q['q'].replace('\n', '  \n   ') + '  \n   ' + ' · '.join(f'({"abcde"[k]}) {o}' for k, o in enumerate(q['options'])))
    t += ['', '## Answers'] + [f'{i}. **({"abcde"[q["answer"]]}) {q["options"][q["answer"]]}** · {q["work"]}' + ''.join(f' · {k}: {w}' for k, w in q['slips'].items() if k in q['options']) for i, q in enumerate(qs, 1)]; return '\n'.join(t) + '\n'
def one(a): del LOST[:]; return a[0], (bank(*a), LOST[:])
def again(p): return p.stem, [(q['answer'], fault(q)) for q in json.loads(p.read_text())]
def pool(f, xs):
    with multiprocessing.Pool() as m: return m.map(f, xs, 1)
CLASSES = list(MAKE) + ['R01', 'R09', 'R11']
if __name__ == '__main__':
    out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True); bad = 0
    if sys.argv[1] == 'make':
        n = int(sys.argv[3]) if len(sys.argv) > 3 else 20
        for c, (b, lost) in pool(one, [(c, n) for c in sorted(CLASSES)]):
            LOST.extend(lost); (out / f'{c}.json').write_text(json.dumps(b, ensure_ascii=False, indent=1)); (out / f'{c}.md').write_text(md(c, b))
            if len(b) < n: print('only', len(b), 'for', c)
        for x in LOST[:12]: print('dropped:', *x)
        print('dropped by the second solver:', len(LOST))
    tot = 0; spread = [0] * 5
    for c, rows in pool(again, sorted(out.glob('*.json'))):
        for i, (k, f) in enumerate(rows, 1):
            tot += 1; spread[k] += 1
            if f: bad += 1; print('FAULT', c, i, f)
    print(f'{tot} questions in {len(list(out.glob("*.json")))} classes, {bad} faults; right answer at a to e: {spread}'); sys.exit(bool(bad))
