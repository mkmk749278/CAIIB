"""Solve the three tries of every first-exam plan by program and compare with the answer written in the plan.
   python3 tools/check/bankjobs_plans.py     (research/bankjobs/plans; English, R26 and R27 are read by a person)
Each answer is worked out here on its own way: steps simulated, models or seatings counted, never copied from the plan."""
import csv, itertools as I, math, pathlib, re, sys
from fractions import Fraction as F
ROOT = pathlib.Path(__file__).resolve().parents[2] / 'research/bankjobs'
def only(xs):
    xs = list(xs); assert len(xs) == 1, f'{len(xs)} solutions'; return xs[0]
def find(f, R=range(1, 100001)): return only(x for x in R if f(x))
def ratio(*a):
    a = [F(x) for x in a]; m = math.lcm(*(x.denominator for x in a)); b = [int(x * m) for x in a]; g = math.gcd(*b); return ':'.join(str(x // g) for x in b)
def near(v, step):                       # an approximate question: the option grid `step`, and the value must sit close to one of them
    n = round(v / step) * step; assert abs(v - n) < step * .15, v; return n
def compare(p, q):
    def roots(b, c): return [x for x in range(-60, 61) if x * x + b * x + c == 0]
    s = {(x > y) - (x < y) for x in roots(*p) for y in roots(*q)}
    return {(-1,): 'x < y', (1,): 'x > y', (0,): 'x = y', (-1, 0): 'x ≤ y', (0, 1): 'x ≥ y'}.get(tuple(sorted(s)), 'cannot be said')
def seats(names, ok, n=None, start=1):
    n = n or len(names); R = range(start, start + n)
    return only(d for p in I.permutations(R, len(names)) if ok(d := dict(zip(names, p))))
def at(d, v): return only(k for k, x in d.items() if x == v)
def days(rates, total):                  # turns, one day each
    done, t = F(0), F(0)
    for r in I.cycle(rates):
        if done + r >= total: return t + (total - done) / r
        done += r; t += 1
# --- statements: every world of up to 2^3 kinds of things, each group non-empty; a conclusion follows if true in all worlds
def worlds(k, prem):
    kinds = [t for t in I.product([0, 1], repeat=k) if any(t)]
    for m in range(1, 2 ** len(kinds)):
        w = [kinds[i] for i in range(len(kinds)) if m >> i & 1]
        if all(any(t[j] for t in w) for j in range(k)) and all(p(w) for p in prem): yield w
def All(a, b): return lambda w: all(t[b] for t in w if t[a])
def Some(a, b): return lambda w: any(t[a] and t[b] for t in w)
def No(a, b): return lambda w: not any(t[a] and t[b] for t in w)
def Not(a, b): return lambda w: any(t[a] and not t[b] for t in w)
def Few(a, b): return lambda w: Some(a, b)(w) and Not(a, b)(w)
def Can(c): return ('can', c)
def verdict(W, c1, c2, names='I II'.split()):
    W = list(W); assert W
    def f(c): return any(c[1](w) for w in W) if isinstance(c, tuple) else all(c(w) for w in W)
    a, b = f(c1), f(c2)
    if a and b: return 'both'
    if a or b: return 'only I' if a else 'only II'
    if not isinstance(c1, tuple) and not isinstance(c2, tuple) and all(c1(w) != c2(w) for w in W): return 'either'
    return 'neither'
def signs(letters, prem, c1, c2):
    W = [v for v in (dict(zip(letters, p)) for p in I.product(range(len(letters)), repeat=len(letters))) if prem(v)]
    return verdict(W, c1, c2)
def walk(steps):
    D = dict(N=(0, 1), S=(0, -1), E=(1, 0), W=(-1, 0)); return tuple(sum(D[d][i] * n for d, n in steps) for i in (0, 1))
def where(x, y): return '-'.join(w for w in (('north' if y > 0 else 'south' if y < 0 else ''), ('east' if x > 0 else 'west' if x < 0 else '')) if w)
A, B, C = 0, 1, 2
ROW = 'B 4 % K 7 E @ 2 M 9 # A 5 T & 3 R'.split()
def pairs(a, b): return sum(a(x) and b(y) for x, y in zip(ROW, ROW[1:]))
dig, let, sig, vow = str.isdigit, str.isalpha, (lambda x: not x.isalnum()), (lambda x: x in 'AEIOU')
def maths():
    T = {}
    T['M01'] = F(375, 1000) * 640, F(15, 100) * 460, 35000 / F(125, 100)
    T['M02'] = 398 + 467 - 265, 1249 + 751 - 385, F('72.6') + F('18.45') - F('41.05')
    T['M03'] = 48 * 25, 97 * 96, 36 * 125
    T['M04'] = F(48, 6) * 2, 120 - (F(30, 2 * 5) + 4 * 6), F(75, 100) * 80 + F(12 ** 2, 8)
    T['M05'] = F(16, 3) + F(5, 2) - F(23, 6), 7 - F(11, 4), F(15, 4) * F(12, 5)
    T['M06'] = find(lambda x: x * x == 1764) + find(lambda x: x ** 3 == 2744), 37 ** 2 - 33 ** 2, find(lambda x: math.isqrt(x) ** 2 == x and math.isqrt(x) + 15 == 40)
    T['M07'] = F(2 ** 5 * 4 ** 3, 8 ** 2), F((3 ** 2) ** 3, 3 ** 4), 5 ** 0 + find(lambda x: x ** 4 == 16 ** 3)
    T['M08'] = near(.4997 * 802.1 + 14.98 * 6.02, 10), near(1199.8 / 23.98 * 5.01, 10), near(624.7 ** .5 * 11.99, 10)
    def series(*s):                      # found rule: gaps whose own rule holds for every term given
        g = [b - a for a, b in zip(s, s[1:])]; n = len(g); out = set()
        h = [b - a for a, b in zip(g, g[1:])]; k = [b - a for a, b in zip(h, h[1:])]
        if len(set(h)) == 1: out.add(s[-1] + g[-1] + h[0])
        elif len(k) > 1 and len(set(k)) == 1: out.add(s[-1] + g[-1] + h[-1] + k[0])
        for e in (2, 3):
            for q in range(6):
                if all(g[i] == (i + q) ** e for i in range(n)): out.add(s[-1] + (n + q) ** e)
        for m0 in (F(1, 2), 1, 2, 3):    # times m, m+d, … and plus r, r+e, …
            for d in (0, F(1, 2), 1):
                for r in range(-5, 6):
                    for e in (-1, 0, 1):
                        if all(s[i] * (m0 + i * d) + r + i * e == s[i + 1] for i in range(n)): out.add(s[-1] * (m0 + n * d) + r + n * e)
        return only(out)
    T['M09'] = series(7, 10, 15, 22, 31), series(5, 6, 14, 41, 105), series(12, 14, 20, 32, 52)
    T['M10'] = series(6, 7, 16, 51, 208), series(48, 24, 24, 36, 72), series(5, 9, 16, 29, 54)
    T['M12'] = compare((-7, 12), (-11, 30)), compare((9, 20), (7, 12)), compare((-5, 6), (-4, -5))
    T['M14'] = find(lambda s: (s - F(40, 100) * s) * F(3, 4) == 18000), 100 - F(100 * 100, 125), (F(22000) - 16000 * F(105, 100) - 4000) / 4000 * 100
    T['M16'] = max(find(lambda u: (3 + 4 + 5) * u == 720) * k for k in (3, 4, 5)), find(lambda x: 4 * x == 60), max(('5/7', F(5, 7)), ('7/10', F(7, 10)), key=lambda t: t[1])[0]
    T['M17'] = ratio(2, 3, F(3 * 5, 4)), only(5 * i for i in range(1, 5001) for s in [5 * i - 4000] if s % 3 == 0 and 4 * i - s // 3 * 2 == 4000), only(3 * k for k in range(1, 99) if F(3 * k + 5, 4 * k + 5) == F(4, 5))
    T['M18'] = find(lambda s: s + 35 == 3 * (s + 5), range(1, 99)), only(a + b for a in range(7, 99) for b in range(7, 99) if 5 * a == 4 * b and 4 * (a - 6) == 3 * (b - 6)), 21 * 3 - (26 * 2 + 10)
    T['M19'] = F(42 * 10 - 30 + 50, 10), F(30 * 40 + 20 * 50, 50), 25 * 16 - 24 * 15
    T['M20'] = F(600 - 480, 480) * 100, (F(1, 10) - F(1, 12)) / F(1, 12) * 100, find(lambda c: c * 90 == 54000) * F(110, 100)
    T['M21'] = F(140 * 75, 100) - 100, 100 - F(80 * 90, 100), find(lambda m: F(m * 90, 100) == 720)
    T['M23'] = ratio(sum([12000] * 12), sum([18000] * 8)), F(18000 * 5000 * 12, 5000 * 12 + 6000 * 8), F(14000 * 4000 * 12, 6000 * 6 + 4000 * 12)
    T['M24'] = ratio(*only((a, b) for a in range(1, 9) for b in range(1, 9) if math.gcd(a, b) == 1 and 40 * a + 60 * b == 45 * (a + b))), find(lambda x: 30 * 10 + 30 * x == 15 * (30 + x)), find(lambda w: F(10 + w, 40 + w) == F(40, 100), range(1, 99))
    T['M26'] = sum(F(8000 * 5, 100) for _ in range(3)), find(lambda r: F(5 * r, 100) == F(6, 10), range(1, 99)), F(6000 * 8 * 9, 1200)
    def ci(p, r, n):
        a = F(p)
        for _ in range(n): a += a * r / 100
        return a - p
    T['M28'] = ci(10000, 10, 2), ci(8000, 5, 3), 2 * 2 * 2
    T['M31'] = 1 / (F(1, 12) + F(1, 6)), 1 / (F(1, 8) - F(1, 12)), only(a for a in range(1, 99) if F(1, a) + F(1, 3 * a) == F(1, 9))
    T['M32'] = (1 - 6 * (F(1, 20) + F(1, 30))) * 30, days([F(1, 6), F(1, 12)], 1), 6000 * (1 - 5 * (F(1, 10) + F(1, 15)))
    T['M33'] = F(12 * 15, 20), F(15 * 8 * 12, 18 * 10), F(40 * 30 - 40 * 6, 32)
    T['M34'] = 1 / (F(1, 12) + F(1, 15) - F(1, 20)), 1 / (F(1, 6) - F(1, 8)), days([F(1, 4), F(1, 12)], 1)
    T['M35'] = F(72 * 1000, 3600), F(2 * 120, 3 + 2), find(lambda t: t * F(5, 4) == t + 10, range(1, 999))
    T['M37'] = 180 / F(54 * 1000, 3600), F(150 + 250, 20) * F(3600, 1000), 300 / F((50 + 58) * 1000, 3600)
    T['M38'] = F(24, 10 - 2), only(b for b in range(1, 50) for r in range(1, 50) if b + r == 16 and b - r == 8), F(30, 10) + F(30, 6)
    T['M39'] = sum(not (2 <= x < 22 and 2 <= y < 17) for x in range(24) for y in range(19)), 4 * find(lambda s: s * s == 625, range(1, 99)) * 12, F(120 * 90, 100) - 100
    T['M40'] = 2 * F(22, 7) * 14, F(22, 7) * 7 + 14, find(lambda s: s * s == 8 * 8 + 6 * 6, range(1, 99))
    return T
def data():
    m, t, w = 120, 150, 90
    people = [(g, c) for g, c, n in (('w', 1, 60), ('w', 0, 180), ('m', 1, 180 - 60), ('m', 0, 600 - 240 - 120)) for _ in range(n)]
    assert len(people) == 600 and sum(g == 'w' for g, _ in people) == 240 and sum(c for _, c in people) == 180
    both, tea, cof = 20, 60, 50
    def q(a, b):
        s = {(x > y) - (x < y) for x in a for y in b}; return {(1,): 'I > II', (-1,): 'I < II', (0,): 'I = II', (-1, 0): 'I ≤ II', (0, 1): 'I ≥ II'}[tuple(sorted(s))]
    return {'D01': (F(t - m, m) * 100, F(m + t + w, 3), ratio(w, m + t + w)), 'D02': (F(60 - 45, 45) * 100, 40 + F(60 - 40, 5) * F(5, 2), F(40 + 50 + 45 + 60, 4)),
            'D03': (F(18 * 360, 100), F(72 * 4500, 360), find(lambda x: F(x * 10, 100) == 300)), 'D07': (sum(g == 'm' for g, _ in people), people.count(('m', 1)), people.count(('m', 0))),
            'D08': (100 - (tea + cof - both), tea - both, tea + cof - 2 * both), 'D12': (q([90], [88]), q([x for x in range(-50, 51) if x * x == 49], [7]), q([F(450 * 80, 100)], [F(400 * 90, 100)]))}
def reasoning():
    T = {}
    T['R02'] = find(lambda p: p - 3 == 3, range(1, 20)), find(lambda b: b - 2 - 1 == 2, range(1, 20)), find(lambda k: 9 - k == 4 - 1, range(1, 10))
    sol = [(p, f) for p in (dict(zip('ABCD', q)) for q in I.permutations(range(1, 5))) for f in (dict(zip(('apple', 'mango', 'grape', 'fig'), q)) for q in I.permutations(range(1, 5)))
           if p['A'] == f['mango'] + 1 and p['D'] == 4 and f['fig'] != 4 and p['B'] == f['grape'] and p['B'] < f['mango']]
    p, f = only(sol); T['R03'] = at(p, 1), at(p, f['fig']), at(f, p['C'])
    s = seats('PQRSTU', lambda d: d['Q'] == d['P'] + 1 and abs(d['Q'] - d['T']) == 4 and d['T'] > d['P'] and d['S'] == d['T'] - 1 and d['U'] > d['R'])
    T['R05'] = at(s, 6), abs(s['Q'] - s['S']) - 1, at(s, s['R'] + 1)
    D = 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split()
    def between(d, a, b): return sum(min(d[a], d[b]) < x < max(d[a], d[b]) for x in d.values())
    s = seats('ABCDEF', lambda d: 4 not in d.values() and d['A'] == 1 and between(d, 'A', 'D') == 2 and d['C'] == 3 and d['E'] == 7 and d['B'] > d['F'], n=7)
    T['R06'] = D[s['D'] - 1], D[s['B'] - 1], at(s, 2)
    L = [f'{d} {m}' for m in ('January', 'April', 'June') for d in (8, 23)]
    s = seats('PQRSTU', lambda d: d['Q'] == 1 and d['R'] - d['Q'] == 3 and d['S'] == d['R'] + 1 and d['P'] < d['Q'] and d['T'] % 2 == 0, start=0)
    T['R07'] = L[s['R']], L[s['U']], L[s['P']]
    s = seats('ABCDEFG', lambda d: d['A'] == 1 and d['C'] == 4 and d['B'] == d['C'] + 2 and abs(d['D'] - d['C']) == 1 and d['C'] < d['E'] < d['B'] and d['F'] not in (1, 7))
    T['R09'] = at(s, 7), at(s, s['E'] - 3), s['C'] - s['A'] - 1
    res = []                              # page columns 1 to 4; upper row looks down, so its left is the page's right
    for u in I.permutations(range(1, 5)):
        for l in I.permutations(range(1, 5)):
            a, b = dict(zip('ABCD', u)), dict(zip('PQRS', l))
            if a['A'] == 4 and b['P'] == a['A'] and b['Q'] == b['P'] - 2 and a['B'] == b['Q'] and a['C'] == a['B'] - 1 and b['R'] != a['C']: res.append((a, b))
    a, b = only(res); T['R10'] = at(b, a['D']), at(a, b['S']), at(a, a['D'] + 1)
    def ring(names, ok, out=''):          # chairs with the clock; looking in: left = +1, right = -1; looking out: turned
        n = len(names); res = []
        for q in I.permutations(range(1, n)):
            d = dict(zip(names, (0,) + q)); side = lambda x, k, d=d: at(d, (d[x] + (-k if x in out else k)) % n)   # k > 0: to the left
            if ok(d, side, n): res.append((d, side))
        return only(res)
    opp = lambda d, x, n: at(d, (d[x] + n // 2) % n)
    d, sd = ring('ABCDEF', lambda d, s, n: opp(d, 'A', n) == 'D' and s('A', -1) == 'B' and s('A', 2) == 'E' and (d['C'] - d['B']) % n not in (1, n - 1))
    h = only(dict(zip(x, range(1, 6))) for x in itertools.permutations('ABCDE') if x[3] == 'B' and x.index('A') - x.index('D') == 1 and abs(x.index('B') - x.index('C')) == 3); T['R01'] = only(x for x in h if h[x] == 1), only(x for x in h if h[x] == 5), only(x for x in h if h[x] == h['A'] - 1)
    T['R11'] = opp(d, 'B', 6), only(x for x in d if {sd(x, 1), sd(x, -1)} == {'B', 'D'}), sd('A', 1)
    d, sd = ring('PQRS', lambda d, s, n: s('P', -1) == 'Q' and s('Q', 1) == 'R', out='QS')
    T['R12'] = sd('R', -1), opp(d, 'P', 4), sd('S', 1)
    n, x = only((n, d) for n in range(4, 30) for d in [dict(M=4, N=7, K=1)] if d['N'] - d['M'] - 1 == 2 and n - d['N'] + 1 == 3); T['R14'] = n, n - x['M'], x['N']
    T['R17'] = verdict(worlds(3, [All(A, B), Some(B, C)]), Some(A, C), Some(B, A)), verdict(worlds(3, [No(A, B), All(C, A)]), No(C, B), Some(B, C)), verdict(worlds(3, [Some(A, B), All(B, C)]), Some(A, C), All(A, C))
    T['R18'] = verdict(worlds(3, [Few(A, B), All(B, C)]), All(A, B), Some(A, C)), verdict(worlds(2, [All(B, A)]), All(B, A), All(A, B)), verdict(worlds(3, [Few(A, B), All(B, C)]), Not(A, B), Some(A, C))
    T['R19'] = verdict(worlds(3, [Some(A, B), No(B, C)]), Can(All(A, C)), Not(A, C)), verdict(worlds(2, [All(A, B)]), Can(All(B, A)), Not(A, B)), verdict(worlds(3, [Some(A, B), Some(B, C)]), Can(All(A, C)), Can(No(A, C)))
    SS = [Some(A, B), Some(B, C)]
    T['R20'] = verdict(worlds(3, SS), Some(A, C), No(A, C)), verdict(worlds(3, [All(A, B), Some(B, C)]), All(C, A), Not(C, A)), verdict(worlds(3, SS), Some(A, C), Not(A, C))
    T['R22'] = (signs('ABCD', lambda v: v['A'] > v['B'] >= v['C'] == v['D'], lambda v: v['A'] > v['D'], lambda v: v['B'] >= v['D']),
                signs('PQRS', lambda v: v['P'] < v['Q'] <= v['R'] > v['S'], lambda v: v['P'] < v['R'], lambda v: v['Q'] > v['S']),
                signs('EFGH', lambda v: v['E'] <= v['F'] == v['G'] < v['H'], lambda v: v['E'] == v['H'], lambda v: v['G'] >= v['E']))
    T['R23'] = (signs('KLMN', lambda v: v['K'] >= v['L'] == v['M'] >= v['N'], lambda v: v['K'] > v['N'], lambda v: v['K'] == v['N']),
                signs('ABC', lambda v: v['A'] > v['B'] < v['C'], lambda v: v['A'] > v['C'], lambda v: v['A'] <= v['C']),
                signs('PQRS', lambda v: v['P'] > v['Q'] == v['R'] < v['S'], lambda v: v['P'] > v['S'], lambda v: v['P'] < v['S']))
    look = 'north east south west'.split(); k = 0
    for turn in (1, 1, -1): k = (k + turn) % 4
    T['R29'] = math.isqrt(sum(c * c for c in walk([('N', 3), ('E', 4)]))), look[k], where(*walk([('S', 6), ('W', 8)]))
    back = lambda st: where(*(-c for c in walk(st)))
    T['R30'] = back([('N', 5), ('E', 12)]), only(look[i] for i in range(4) if look[(i - 1) % 4] == 'west'), back([('S', 10), ('W', 4), ('N', 10)])
    S = [('rain falls here', 'ka po mi'), ('rain comes late', 'ti ka su'), ('here comes sun', 'po su ne')]; W = sorted({w for a, _ in S for w in a.split()}); Q = sorted({w for _, b in S for w in b.split()})
    c = only(m for p in I.permutations(Q) for m in [dict(zip(W, p))] if all({m[w] for w in a.split()} == set(b.split()) for a, b in S)); T['R32'] = c['rain'], c['comes'], ' '.join(sorted(c[w] for w in 'falls late here'.split()))
    T['R35'] = pairs(dig, sig), pairs(let, dig), pairs(vow, sig)
    T['R36'] = ROW[5], ROW[-4], ROW[10 - 3 - 1]
    N = ['482', '739', '156', '627', '394']
    T['R37'] = max(N, key=lambda x: ''.join(sorted(x))), int(max(N)[0]) + int(min(N)[-1]), sorted(N, key=lambda x: x[2] + x[1] + x[0])[1]
    T['R38'] = len(range(12, 41)), len(range(1, 9)) + 1 + len(range(1, 15)), len(range(11, 30 - 12 + 1))
    return T
def main():
    T = {**maths(), **data(), **reasoning()}; text = ''.join((ROOT / 'plans' / f'{n}.md').read_text() for n in ('start', 'maths', 'data', 'reasoning', 'english'))
    secs = {m[1]: m[0] for m in re.finditer(r'### (\w\d\d) ·.*?(?=\n### |\n# |\Z)', text, re.S)}; bad = n = 0; person = []
    want = {r['id'] for r in csv.DictReader(open(ROOT / 'course_plan.csv')) if r['level'] == 'P' or r['part'] == 'Start'}
    if want != set(secs): bad += 1; print('plans missing / too many:', sorted(want - set(secs)), sorted(set(secs) - want))
    for k, s in secs.items():
        if k[0] == 'S': continue
        line = re.search(r'\*\*Tries\*?\*?.*', s)[0]; ans = re.findall(r'→ \*\*(.+?)\*\*', line)
        if k not in T: person.append(k); continue
        for i, v in enumerate(T[k]):
            n += 1; w = ans[i] if i < len(ans) else None
            try: ok = w == v if isinstance(v, str) else F(w) == v
            except (ValueError, TypeError): ok = False
            if not ok: bad += 1; print('WRONG', k, i + 1, 'plan:', w, 'program:', v)
        if len(ans) != len(T[k]): bad += 1; print('COUNT', k, len(ans))
    print(f'{len(secs)} plans, {n} tries solved by program, {bad} faults; read by a person:', ' '.join(person)); return bad
if __name__ == '__main__': sys.exit(bool(main()))
