"""The method race, part 2: percent, money, mixing, work, speed, areas, data (bank jobs course).
   python3 tools/check/bankjobs_race2.py [OUT.json]      counting rules: see bankjobs_race.py
A line with x in it costs one look and one number held. "Try the options" gets five options of our own round the answer, one of them
right, in a mixed order; it tries them one after the other and takes the last one untried."""
import json, math, random, sys
from fractions import Fraction as F
import bankjobs_race as B
from bankjobs_race import race, pick
B.RACE.clear(); B.N = 400
I = lambda r, a, b, s=1: r.randrange(a, b + 1, s)
def line(p, k=1): p.look(k); p.hold(k)
def red(p, a, b):                                      # a : b in lowest terms, one common divisor after the other
    a, b = F(a), F(b); k = a.denominator * b.denominator // math.gcd(a.denominator, b.denominator); a, b = int(a * k), int(b * k)
    g = math.gcd(a, b); z = 1
    if 100 in (a, b) and (a + b) % 5 == 0 and a and b: p.look(); return a // g, b // g       # 75% is 3/4: known by heart
    while a % (10 * z) == 0 and b % (10 * z) == 0: z *= 10
    a //= z; b //= z; g //= z; p.look()
    while g > 1:
        d = next(d for d in range(min(g, 12), 0, -1) if g % d == 0)
        if d == 1: d = g
        p.div(a, d); p.div(b, d); a //= d; b //= d; g //= d
    return a, b
def M(p, a, b):
    a, b = F(a), F(b); n = p.mul(a.numerator, b.numerator); d = a.denominator * b.denominator
    return F(n) if d == 1 else D(p, n, d)
def D(p, a, b):
    a, b = F(a), F(b); n, d = a.numerator * b.denominator, b.numerator * a.denominator
    if n % d == 0: return p.div(n, d)
    x, y = red(p, n, d); return F(x, y)
def part(p, a, n, d):                                  # n/d of a: cross out, divide, multiply
    n, d = red(p, n, d); a = F(a)
    if d == 1: return M(p, a, n)
    if a.denominator == 1 and a % d == 0: return M(p, p.div(int(a), d), n)
    a2, d2 = red(p, a, d); return D(p, M(p, a2, n), d2)
def lcm(p, *v):
    v = sorted(v, reverse=True); L = v[0]
    for x in v[1:]:
        m = math.lcm(L, x); p.look(min(m // L, 6)); L = m
    p.hold(); return L
def opts(t, *q):
    r = random.Random(str(q)); t = F(t); s = max(1, round(t / 8)); s = s if s < 10 else 10 ** (len(str(s)) - 1) * int(str(s)[0]); k = r.randint(0, 4)
    return tuple(t + (i - k) * s for i in range(5))
def tryall(p, O, ok):
    O = [o for o in O]; random.Random(str(O)).shuffle(O)
    for o in O[:4]:
        if o > 0 and ok(o): return o
    return O[4]
def good(make, test):                                  # draw again until the numbers are friendly enough for an exam
    def f(r):
        while True:
            q = make(r)
            if test(*q): return q
    return f
whole = lambda *v: all(F(x).denominator == 1 for x in v)
rs = lambda n: f'₹{int(n):,}' if whole(n) else f'₹{float(n):,.2f}'
# ---------- M01 percent
NICE = {5: (1, 20), 10: (1, 10), 20: (1, 5), 25: (1, 4), 50: (1, 2), 75: (3, 4), 40: (2, 5), 60: (3, 5), 80: (4, 5), 30: (3, 10), 70: (7, 10), 90: (9, 10)}
def pc_school(p, q, n): p.copy(q, n); return D(p, M(p, q, n), 100)
def pc_build(p, q, n):                                 # fifties, tens, fives, ones of n
    t, left = None, q
    for s in (50, 10, 5, 1):
        k = left // s; left -= k * s
        if k:
            u = F(n * s, 100)
            if s == 50: p.div(n, 2)
            elif s == 5: p.div(n, 2)
            else: p.look()
            if k > 1: u = p.mul(int(u * 100), k) / F(100)
            if t is None: t = u
            else: p.hold(); t = p.add(int(t * 100), int(u * 100)) / F(100)
    return t
def pc_frac(p, q, n): return part(p, n, *NICE[q]) if q in NICE else None
def pc_swap(p, q, n): return (p.look(), part(p, q, *NICE[n]))[1] if n in NICE else None
race('M01', 'A round per cent of a number', lambda q, n: f'{q}% of {n}', lambda r: (pick(r, 5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90), I(r, 40, 2400, 20)), lambda q, n: F(q * n, 100),
     ('times, then over 100', '', 'always', pc_school), ('build it from 50, 10 and 5', '', 'always', pc_build), ('a known fraction', '', 'the per cent is one you know as a fraction', pc_frac))
race('M01', 'Any other per cent of a number', lambda q, n: f'{q}% of {n}', good(lambda r: (I(r, 4, 95), I(r, 40, 960, 20)), lambda q, n: q % 5), lambda q, n: F(q * n, 100),
     ('times, then over 100', '', 'always', pc_school), ('build it from 50, 10, 5 and 1', '', 'always', pc_build))
race('M01', 'An ugly per cent of a friendly number', lambda q, n: f'{q}% of {n}', lambda r: (pick(r, 12, 16, 24, 28, 32, 36, 44, 48, 64, 68, 72, 84, 88, 96), pick(r, 25, 50, 75)), lambda q, n: F(q * n, 100),
     ('times, then over 100', '', 'always', pc_school), ('build it from 50, 10, 5 and 1', '', 'always', pc_build), ('turn them round', '', 'the number is 25, 50 or 75', pc_swap))
def w_eq(p, q, t): line(p); return D(p, M(p, t, 100), q)
def w_ten(p, q, t): return M(p, D(p, t, q // 10), 10) if q % 10 == 0 else None
def w_fr(p, q, t): n, d = NICE[q]; p.look(); return M(p, D(p, t, n), d)
race('M01', 'The part is known, the whole is asked', lambda q, t: f'{q}% of a number is {t}. The number?', good(lambda r: (pick(r, *NICE), I(r, 12, 480)), lambda q, t: whole(F(t * 100, q)) and t % 2 == 0 and q != 50), lambda q, t: F(t * 100, q),
     ('x, then times 100, over the per cent', '', 'always', w_eq), ('one tenth first', '', 'the per cent ends in 0', w_ten), ('as a fraction, turned over', '', 'always', w_fr),
     ('the per cent of the part', '', 'never', lambda p, q, t: M(p, q, t) / 100))
def up_steps(p, n, a, b): x = part(p, n, a, 100); y = p.add(n, x); p.hold(); z = part(p, y, b, 100); return p.sub(y, z)
def up_ab(p, n, a, b): q = a - b - F(M(p, a, b), 100); p.sub(a, b); p.look(); p.hold(); return n + part(p, n, int(q * 100), 10000)
def up_frac(p, n, a, b): a2, a1 = red(p, 100 + a, 100); b2, b1 = red(p, 100 - b, 100); p.look(); x, y = red(p, a2 * b2, a1 * b1); return part(p, n, x, y)
race('M01', 'Up by one per cent, then down by another', lambda n, a, b: f'{rs(n)} goes up by {a}%, then down by {b}%', good(lambda r: (I(r, 200, 6000, 100), pick(r, 10, 20, 25, 30, 40, 50), pick(r, 5, 10, 20, 25)), lambda n, a, b: whole(F(n * a, 100), F(n * (100 + a) * (100 - b), 10000)) and a != b), lambda n, a, b: F(n * (100 + a) * (100 - b), 10000),
     ('step by step', '', 'always', up_steps), ('one per cent from both: a − b − ab/100', '', 'always', up_ab), ('two fractions, cross out', '', 'always', up_frac),
     ('only the difference of the two', '', 'never', lambda p, n, a, b: n + part(p, n, a - b, 100)))
# ---------- M14
def sal_x(p, a, b, R): line(p, 3); x = M(p, 100 - a, 100 - b) / 10000; return D(p, R, x)
def sal_100(p, a, b, R): s = p.sub(100, a); p.hold(); s = p.sub(s, part(p, s, b, 100)); return D(p, M(p, R, 100), s) if R % s else M(p, D(p, R, s), 100)
def sal_back(p, a, b, R):
    x = R
    for k in (b, a): n, d = red(p, 100 - k, 100); x = M(p, D(p, x, n), d)
    return x
def sal_bad(p, a, b, R): return D(p, M(p, R, 100), 100 - a - b)
race('M14', 'A per cent goes, then a per cent of the rest; what was the salary?', lambda a, b, R: f'{a}% on food, {b}% of the rest on rent, {rs(R)} is left. The salary?', good(lambda r: (lambda a, b, S: (a, b, F(S * (100 - a) * (100 - b), 10000)))(pick(r, 10, 20, 25, 30, 40, 50), pick(r, 10, 20, 25, 30, 40, 50), I(r, 10000, 60000, 2000)), lambda a, b, R: whole(R) and a + b < 100), lambda a, b, R: R * 10000 / ((100 - a) * (100 - b)),
     ('x for the salary', '', 'always', sal_x), ('the salary is 100 parts', '', 'always', sal_100), ('walk back with fractions', '', 'always', sal_back), ('add the two per cents', '', 'never', sal_bad))
UPS = (10, 20, 25, 50, 60, 100, F(100, 3), F(100, 9), F(100, 7), F(50, 3), F(200, 3), F(25, 2))
pcm = lambda q: f'{int(q)}%' if F(q).denominator == 1 else f'{int(q)} {(F(q) - int(q)).numerator}/{F(q).denominator}%'
def use_formula(p, u): line(p); return D(p, M(p, u, 100), 100 + F(u))
def use_parts(p, u): a, b = red(p, u, 100); p.look(); return D(p, 100 * a, a + b)
race('M14', 'The price goes up, the money stays: use falls by how much?', lambda u: f'Price up by {pcm(u)}, same money. Use falls by how many per cent?', lambda r: (F(pick(r, *UPS)),), lambda u: u * 100 / (100 + u),
     ('the formula with 100 + x', '', 'always', use_formula), ('as a fraction: 1 more on 4 is 1 less on 5', '', 'always', use_parts), ('the same per cent down', '', 'never', lambda p, u: (p.look(), u)[1]))
def sv_rupees(p, N, s, a, b): S = part(p, N, s, 100); E0 = p.sub(N, S); N2 = p.add(N, part(p, N, a, 100)); p.hold(); E2 = p.add(E0, part(p, E0, b, 100)); d = p.sub(p.sub(N2, E2), S); return D(p, M(p, d, 100), S)
def sv_level(p, N, s, a, b): e = p.sub(100, s); x = p.mul(e, b); y = p.sub(100 * a, x); p.hold(); return D(p, y, s)
def sv_parts(p, N, s, a, b): e = p.sub(100, s); x = M(p, e, b) / 100; p.hold(); g = a - x; p.sub(a, int(x)); return D(p, 100 * g, s)
race('M14', 'Income and spending both rise: the saving rises by how much?', lambda N, s, a, b: f'Income {rs(N)}, saving {s}%. Income up {a}%, spending up {b}%. Saving up by?', good(lambda r: (I(r, 10000, 60000, 5000), pick(r, 10, 20, 25, 30, 40), pick(r, 10, 15, 20, 25, 30), pick(r, 5, 10, 15, 20)), lambda N, s, a, b: whole(F(100 * a - (100 - s) * b, s)) and 100 * a > (100 - s) * b and a != b), lambda N, s, a, b: F(100 * a - (100 - s) * b, s),
     ('in rupees', '', 'always', sv_rupees), ('income is 100 parts', '', 'always', sv_parts))
# ---------- M16
def sh_x(p, S, a, b, c): line(p, 2); t = p.add(p.add(a, b), c); return M(p, D(p, S, t), max(a, b, c))
def sh_one(p, S, a, b, c): t = p.add(p.add(a, b), c); return M(p, D(p, S, t), max(a, b, c))
def sh_first(p, S, a, b, c): t = p.add(p.add(a, b), c); return D(p, M(p, S, max(a, b, c)), t)
race('M16', 'Share a sum in a ratio', lambda S, a, b, c: f'{rs(S)} in {a} : {b} : {c}. The largest share?', good(lambda r: (lambda a, b, c, u: ((a + b + c) * u, a, b, c))(I(r, 2, 9), I(r, 2, 9), I(r, 2, 9), I(r, 20, 400, 10)), lambda S, a, b, c: len({a, b, c}) == 3 and math.gcd(a, b, c) == 1), lambda S, a, b, c: F(S * max(a, b, c), a + b + c),
     ('x for one part', '', 'always', sh_x), ('one part, then times', '', 'always', sh_one), ('times first, then divide', '', 'always', sh_first))
def fr_cross(p, a, b, c, d): x = p.mul(a, d); p.hold(); y = p.mul(c, b); p.look(); return F(a, b) if x > y else F(c, d)
def fr_dec(p, a, b, c, d):
    for k in (1, 2, 3, 4):
        x, y = a * 10 ** k // b, c * 10 ** k // d; p.look(2 if b <= 20 else 4)
        if b <= 10 and d <= 10: pass
        if x != y: break
    p.hold(); p.look(); return F(a, b) if x > y else F(c, d)
def fr_same(p, a, b, c, d): L = lcm(p, b, d); x = p.mul(a, L // b); y = p.mul(c, L // d); p.look(2); p.hold(); return F(a, b) if x > y else F(c, d)
def fr_gap(p, a, b, c, d): p.look(3); return max(F(a, b), F(c, d)) if b - a == d - c else None
def fr_half(p, a, b, c, d): p.look(3); return max(F(a, b), F(c, d)) if (2 * a > b) != (2 * c > d) and 2 * a != b and 2 * c != d else None
race('M16', 'Which fraction is larger?', lambda a, b, c, d: f'{a}/{b} or {c}/{d}', good(lambda r: (lambda b, d: (I(r, 1, b - 1), b, I(r, 1, d - 1), d))(I(r, 5, 19), I(r, 5, 19)), lambda a, b, c, d: b != d and math.gcd(a, b) == 1 == math.gcd(c, d) and F(1, 200) < abs(F(a, b) - F(c, d)) < F(1, 5)), lambda a, b, c, d: max(F(a, b), F(c, d)),
     ('same number below', '', 'always', fr_same), ('as decimals', '', 'always', fr_dec), ('cross-multiply', '', 'always', fr_cross), ('the same gap to one', '', 'top and bottom differ by the same in both', fr_gap), ('one is above a half, one below', '', 'a half stands between them', fr_half))
# ---------- M17
def j_lcm(p, a, b, c, d): L = lcm(p, b, c); return tuple((lambda g: (x // g, L // g, y // g))(1)) if False else tri(p, M(p, a, L // b), L, M(p, d, L // c))
def tri(p, x, y, z): g = math.gcd(int(x), int(y), int(z)); p.look(); [p.div(int(v), g) for v in (x, y, z) if g > 1]; return tuple(int(v) // g for v in (x, y, z))
def j_all(p, a, b, c, d): x = p.mul(a, c); y = p.mul(b, c); z = p.mul(b, d); p.hold(2); return tri(p, x, y, z)
def j_fr(p, a, b, c, d): line(p, 2); x = F(a, b); y = F(d, c); L = lcm(p, b, c); return tri(p, M(p, x, L), L, M(p, y, L))
race('M17', 'Join A to B and B to C', lambda a, b, c, d: f'A : B = {a} : {b}, B : C = {c} : {d}. A : B : C?', good(lambda r: tuple(I(r, 2, 9) for _ in range(4)), lambda a, b, c, d: math.gcd(a, b) == 1 == math.gcd(c, d) and b != c), lambda a, b, c, d: tri(B.Pen(), a * c, b * c, b * d),
     ('A and C as fractions of B', '', 'always', j_fr), ('make B the same number', '', 'always', j_lcm), ('multiply all across', '', 'always', j_all), ('the two outer numbers, B added', '', 'never', lambda p, a, b, c, d: (p.add(b, c), tri(p, a, b + c, d))[1]))
def inc_make(r):
    while True:
        b, a = sorted((I(r, 2, 9), I(r, 2, 9))); d, c = sorted((I(r, 2, 9), I(r, 2, 9)))
        if b < a and d < c and math.gcd(a, b) == 1 == math.gcd(c, d) and c * b > a * d:
            x = F(1000 * I(r, 1, 6)); S = x * (c * b - a * d) / (c - d)      # a x − c y = b x − d y = S
            if whole(S, x * (a - b) / (c - d)): return (a, b, c, d, S) + (opts(a * x, a, b, c, d, S),)
def inc_eq(p, a, b, c, d, S, O): line(p, 4); k = p.sub(p.mul(b, c), p.mul(a, d)); t = M(p, S, p.sub(c, d)); p.hold(); return M(p, D(p, t, k), a)
def inc_gap(p, a, b, c, d, S, O):
    g, h = a - b, c - d; p.look(2); L = lcm(p, g, h) if g != h else g; m, n = L // g, L // h
    A = a * m if m == 1 else p.mul(a, m); C = c * n if n == 1 else p.mul(c, n); s = p.sub(A, C); p.hold(); return M(p, D(p, S, s), A)
def inc_try(p, a, b, c, d, S, O):
    def ok(o):
        if o % a: p.look(); return False
        y = M(p, D(p, o, a), b); u = o - S; v = y - S; p.look(2); p.hold(2); p.look(); return u > 0 and v > 0 and u * d == v * c
    return tryall(p, O, ok)
race('M17', 'Incomes and spendings in two ratios, equal savings', lambda a, b, c, d, S, O: f'Incomes {a} : {b}, spendings {c} : {d}, each saves {rs(S)}. The larger income?', inc_make, lambda a, b, c, d, S, O: F(S * (c - d), b * c - a * d) * a,
     ('two equations', '', 'always', inc_eq), ('make the gaps equal', '', 'always', inc_gap), ('try the options', '', 'always', inc_try))
def add_make(r):
    while True:
        a, b = sorted((I(r, 2, 11), I(r, 2, 11))); x = I(r, 2, 12); k = I(r, 2, 20); c, d = red(B.Pen(), a * x + k, b * x + k)
        if a < b and math.gcd(a, b) == 1 and d <= 13 and c < d: return a, b, k, c, d, opts(a * x, a, b, k, c, d)
def add_eq(p, a, b, k, c, d, O): line(p, 3); m = p.sub(p.mul(b, c), p.mul(a, d)); t = M(p, k, p.sub(d, c)); p.hold(); return M(p, D(p, t, m), a)
def add_gap(p, a, b, k, c, d, O):
    g, h = b - a, d - c; p.look(2); L = lcm(p, g, h) if g != h else g; m, n = L // g, L // h; A = a * m if m == 1 else p.mul(a, m); C = c * n if n == 1 else p.mul(c, n); s = p.sub(C, A); p.hold(); return M(p, D(p, k, s), A)
def add_try(p, a, b, k, c, d, O):
    def ok(o):
        if o % a: p.look(); return False
        y = M(p, D(p, o, a), b); p.look(2); p.hold(); u, v = o + k, y + k; p.look(); return u * d == v * c
    return tryall(p, O, ok)
race('M17', 'The same added to both numbers', lambda a, b, k, c, d, O: f'Two numbers {a} : {b}. With {k} added to each, {c} : {d}. The smaller number?', add_make, lambda a, b, k, c, d, O: F(k * (d - c), b * c - a * d) * a,
     ('equation with x', '', 'always', add_eq), ('make the gaps equal', '', 'always', add_gap), ('try the options', '', 'always', add_try), ('the rupees as parts', '', 'never', lambda p, a, b, k, c, d, O: (p.look(2), M(p, k, a))[1]))
# ---------- M18
def age_make(r):
    while True:
        k, t, s = pick(r, 2, 3, 4, 5), I(r, 2, 12), I(r, 3, 20); g = (k - 1) * (s + t)
        if 20 <= g <= 36: return g, t, k, opts(s, g, t, k)
def age_eq(p, g, t, k, O): line(p, 3); x = p.sub(p.add(g, t), p.mul(k, t)); p.look(); return D(p, x, k - 1)
def age_gap(p, g, t, k, O): p.look(); u = D(p, g, k - 1); return p.sub(u, t)
def age_try(p, g, t, k, O):
    def ok(o): f = p.add(o + g, t); s = p.add(o, t); p.hold(); return p.mul(s, k) == f
    return tryall(p, O, ok)
race('M18', 'So many years older; later so many times as old', lambda g, t, k, O: f'A father is {g} years older than his child. In {t} years he will be {k} times as old. The child now?', age_make, lambda g, t, k, O: F(g, k - 1) - t,
     ('equation with x', '', 'always', age_eq), ('the gap in parts', '', 'always', age_gap), ('try the options', '', 'always', age_try), ('the years forgotten', '', 'never', lambda p, g, t, k, O: D(p, g, k - 1)))
def old_make(r):
    while True:
        a, b = sorted((I(r, 2, 11), I(r, 2, 11))); x = I(r, 2, 8); k = I(r, 2, 12)
        if a < b and math.gcd(a, b) == 1 and a * x > k + 4:
            c, d = red(B.Pen(), a * x - k, b * x - k)
            if d <= 13: return a, b, k, c, d, opts((a + b) * x, a, b, k, c, d)
def old_eq(p, a, b, k, c, d, O): line(p, 3); m = p.sub(p.mul(a, d), p.mul(b, c)); t = M(p, k, p.sub(d, c)); p.hold(); return M(p, D(p, t, m), p.add(a, b))
def old_gap(p, a, b, k, c, d, O):
    g, h = b - a, d - c; p.look(2); L = lcm(p, g, h) if g != h else g; m, n = L // g, L // h; A = a * m if m == 1 else p.mul(a, m); C = c * n if n == 1 else p.mul(c, n); s = p.sub(A, C); p.hold(); return M(p, M(p, D(p, k, s), m), p.add(a, b))
def old_try(p, a, b, k, c, d, O):
    def ok(o):
        if o % (a + b): p.look(2); return False
        x = D(p, o, p.add(a, b)); u = M(p, x, a); v = M(p, x, b); p.look(2); p.hold(2); p.look(); return (u - k) * d == (v - k) * c
    return tryall(p, O, ok)
race('M18', 'Ratio now and ratio some years ago', lambda a, b, k, c, d, O: f'Ages now {a} : {b}; {k} years ago {c} : {d}. The sum now?', old_make, lambda a, b, k, c, d, O: F(k * (d - c), a * d - b * c) * (a + b),
     ('equation with x', '', 'always', old_eq), ('make the gaps equal', '', 'always', old_gap), ('try the options', '', 'always', old_try))
# ---------- M19
AV = good(lambda r: (I(r, 10, 60, 5), I(r, 20, 70), I(r, 10, 60, 5), I(r, 20, 70)), lambda m, a, n, b: m != n and 2 <= abs(a - b) <= 20 and whole(F(m * a + n * b, m + n)))
def av_tot(p, m, a, n, b): x = p.mul(m, a); p.hold(); y = p.mul(n, b); return D(p, p.add(x, y), p.add(m, n))
def av_level(p, m, a, n, b): d = abs(a - b); p.look(); x, y = red(p, m, n); t = p.add(x, y); u = part(p, d, y, t); p.hold(); return p.add(a, int(u)) if b > a else p.sub(a, int(u))
race('M19', 'Two groups together', lambda m, a, n, b: f'{m} pupils average {a}, {n} pupils average {b}. Together?', AV, lambda m, a, n, b: F(m * a + n * b, m + n),
     ('totals', '', 'always', av_tot), ('from one average towards the other', '', 'always', av_level), ('the plain middle', '', 'never', lambda p, m, a, n, b: F(p.add(a, b), 2)))
def rp_tot(p, n, a, x, y): t = p.mul(n, a); t = p.sub(t, x); t = p.add(t, y); return D(p, t, n)
def rp_shift(p, n, a, x, y): d = y - x; p.sub(max(x, y), min(x, y)); u = D(p, abs(d), n); return p.add(a, int(u)) if d > 0 else p.sub(a, int(u))
race('M19', 'One number is changed for another', lambda n, a, x, y: f'{n} numbers average {a}; a {x} is replaced by a {y}. New average?', good(lambda r: (I(r, 5, 25), I(r, 25, 80), I(r, 11, 90), I(r, 11, 90)), lambda n, a, x, y: x != y and (y - x) % n == 0), lambda n, a, x, y: a + F(y - x, n),
     ('totals', '', 'always', rp_tot), ('share out the change', '', 'always', rp_shift))
def nw_tot(p, n, a, b): x = p.mul(n, a); p.hold(); y = p.mul(n + 1, b); p.look(); return p.sub(y, x)
def nw_shift(p, n, a, b): d = b - a; p.look(2); return p.add(b, p.mul(n, d)) if d > 0 else p.sub(b, p.mul(n, -d))
race('M19', 'One more comes and the average moves', lambda n, a, b: f'{n} pupils average {a} years; with the teacher, {b}. The teacher?', good(lambda r: (I(r, 9, 49), I(r, 9, 24), I(r, 9, 27)), lambda n, a, b: 1 <= b - a <= 2 and 24 <= b + n * (b - a) <= 65), lambda n, a, b: b * (n + 1) - a * n,
     ('two totals', '', 'always', nw_tot), ('new average, plus one rise for each old one', '', 'always', nw_shift), ('the teacher not counted', '', 'never', lambda p, n, a, b: p.sub(p.mul(n, b), p.mul(n, a))))
# ---------- M20
PC = (5, 10, 15, 20, 25, 30, 35, 40, 50, 60)
def ga_formula(p, c, s): d = p.sub(s, c); p.hold(); return D(p, M(p, d, 100), c)
def ga_cross(p, c, s): d = p.sub(s, c); x, y = red(p, d, c); return D(p, 100 * x, y)
def ga_ten(p, c, s):
    d = p.sub(s, c); k = 0; left = F(d); p.hold()
    for q in (50, 10, 5, 1):
        u = F(c * q, 100)
        while left >= u: left -= u; k += q; p.look()
    return F(k) if left == 0 else None
race('M20', 'Gain per cent from two prices', lambda c, s: f'Bought for {rs(c)}, sold for {rs(s)}. Gain per cent?', good(lambda r: (lambda c, q: (c, F(c * (100 + q), 100)))(I(r, 80, 1800, 20), pick(r, *PC)), lambda c, s: whole(s)), lambda c, s: (s - c) * 100 / F(c),
     ('gain × 100 over cost', '', 'always', ga_formula), ('gain over cost, cross out first', '', 'always', ga_cross), ('count tenths of the cost', '', 'always', ga_ten), ('per cent of the selling price', '', 'never', lambda p, c, s: D(p, M(p, p.sub(s, c), 100), s)))
def ar_x(p, m, n): line(p, 3); return D(p, 100 * (m - n), n)
def ar_free(p, m, n): d = p.sub(m, n); x, y = red(p, d, n); return D(p, 100 * x, y)
race('M20', 'The cost of so many is the price of so many', lambda m, n: f'The cost of {m} pens is the selling price of {n}. Gain per cent?', good(lambda r: (I(r, 6, 40), I(r, 5, 36)), lambda m, n: n < m <= 2 * n and whole(F(100 * (m - n), n))), lambda m, n: F(100 * (m - n), n),
     ('₹1 for each pen', '', 'always', ar_x), ('pens left over as gain', '', 'always', ar_free), ('left over on the bigger number', '', 'never', lambda p, m, n: F(100 * p.sub(m, n), m)))
def tw_cost(p, P, a, b): line(p); c = D(p, M(p, P, 100), 100 - a); p.hold(); return p.add(int(c), part(p, c, b, 100))
def tw_one(p, P, a, b): p.look(2); return M(p, D(p, P, 100 - a), 100 + b)
def tw_parts(p, P, a, b): p.look(2); return part(p, P, 100 + b, 100 - a)
race('M20', 'From a loss to a wanted gain', lambda P, a, b: f'At {rs(P)} there is a {a}% loss. Which price gives a {b}% gain?', good(lambda r: (lambda c, a, b: (F(c * (100 - a), 100), a, b))(I(r, 100, 2400, 20), pick(r, 5, 10, 15, 20, 25), pick(r, 5, 10, 15, 20, 25, 30)), lambda P, a, b: whole(P, P * (100 + b) / (100 - a))), lambda P, a, b: P * (100 + b) / (100 - a),
     ('cost first', '', 'always', tw_cost), ('one part of the price, then the new parts', '', 'always', tw_one), ('one fraction, cross out', '', 'always', tw_parts), ('add the two per cents to the price', '', 'never', lambda p, P, a, b: P + part(p, P, a + b, 100)))
# ---------- M21
def mk_x(p, u, d): line(p); m = 100 + u; x = part(p, m, 100 - d, 100); return p.sub(x, 100) if x > 100 else x - 100
def mk_chain(p, u, d): m = 100 + u; p.look(); x = part(p, m, d, 100); y = p.sub(m, x); return y - 100
def mk_ab(p, u, d): a = p.sub(u, d) if u >= d else -p.sub(d, u); p.hold(); x = F(p.mul(u, d), 100); p.look(); return a - x
race('M21', 'Mark-up and discount: gain per cent', lambda u, d: f'Marked {u}% above cost, {d}% off. Gain per cent?', good(lambda r: (pick(r, 20, 25, 30, 40, 50, 60, 75, 80), pick(r, 5, 10, 15, 20, 25, 30)), lambda u, d: (100 + u) * (100 - d) > 10000), lambda u, d: F((100 + u) * (100 - d), 100) - 100,
     ('what is paid, of the mark', '', 'always', mk_x), ('chain: 100, mark, minus the discount', '', 'always', mk_chain), ('a − b − ab/100', '', 'always', mk_ab), ('only the difference', '', 'never', lambda p, u, d: p.sub(u, d) if u > d else u - d))
def dd_stay(p, a, b): x = p.sub(100, a); y = part(p, x, 100 - b, 100); p.look(); return 100 - y if not p.look() else 0
def dd_chain(p, a, b): x = p.sub(100, a); u = part(p, x, b, 100); return p.add(a, int(u)) if whole(u) else (p.add(a, int(u)), a + u)[1]
def dd_ab(p, a, b): s = p.add(a, b); p.hold(); x = F(p.mul(a, b), 100); p.look(); return s - x
race('M21', 'Two discounts, one after the other', lambda a, b: f'{a}% off, then {b}% off. One discount of how many per cent?', lambda r: (pick(r, 10, 15, 20, 25, 30, 40, 50), pick(r, 5, 10, 15, 20, 25, 30)), lambda a, b: a + b - F(a * b, 100),
     ('what stays, of what stays', '', 'always', dd_stay), ('first discount plus the second of the rest', '', 'always', dd_chain), ('a + b − ab/100', '', 'always', dd_ab), ('add the two', '', 'never', lambda p, a, b: p.add(a, b)))
def mp_two(p, c, d, g): s = p.add(c, int(part(p, c, g, 100))) if whole(F(c * g, 100)) else None; p.hold(); line(p); return D(p, M(p, s, 100), 100 - d)
def mp_one(p, c, d, g): p.look(2); return part(p, c, 100 + g, 100 - d)
race('M21', 'Which mark for a wanted gain?', lambda c, d, g: f'Cost {rs(c)}. {d}% off must still leave {g}% gain. The marked price?', good(lambda r: (I(r, 100, 3000, 20), pick(r, 5, 10, 15, 20, 25), pick(r, 5, 10, 15, 20, 25, 30)), lambda c, d, g: whole(F(c * (100 + g), 100 - d), F(c * g, 100))), lambda c, d, g: F(c * (100 + g), 100 - d),
     ('selling price first, then the mark', '', 'always', mp_two), ('straight from cost to mark', '', 'always', mp_one), ('add both per cents to the cost', '', 'never', lambda p, c, d, g: c + part(p, c, d + g, 100)))
# ---------- M23
def pt_full(p, a, m, b, n, P): x, y = p.mul(a, m), p.mul(b, n); p.copy(a, b); p.hold(2); u, v = red(p, x, y); return part(p, P, u, u + v) if not p.add(u, v) is None else 0
def pt_strike(p, a, m, b, n, P): x, y = red(p, a, b); s, t = red(p, m, n); u, v = red(p, p.mul(x, s), p.mul(y, t)); p.hold(); return part(p, P, u, p.add(u, v))
race('M23', 'Two partners, different months', lambda a, m, b, n, P: f'A puts {rs(a)} for {m} months, B {rs(b)} for {n} months. Of {rs(P)} profit, A gets?', good(lambda r: (I(r, 2000, 24000, 1000), I(r, 3, 12), I(r, 2000, 24000, 1000), I(r, 3, 12), I(r, 3000, 60000, 300)), lambda a, m, b, n, P: max(m, n) == 12 and m != n and a != b and whole(F(P * a * m, a * m + b * n)) and max(red(B.Pen(), a * m, b * n)) <= 20), lambda a, m, b, n, P: F(P * a * m, a * m + b * n),
     ('money × months in full', '', 'always', pt_full), ('shrink money and months first', '', 'always', pt_strike), ('by money only', '', 'never', lambda p, a, m, b, n, P: part(p, P, *(lambda u, v: (u, u + v))(*red(p, a, b)))))
# ---------- M24
MX = good(lambda r: (I(r, 20, 90), I(r, 20, 120), I(r, 20, 120)), lambda a, b, m: a < m < b)
def mx_eq(p, a, b, m): line(p, 3); x = p.sub(b, m); y = p.sub(m, a); p.look(); return red(p, x, y)
def mx_cross(p, a, b, m): x = p.sub(b, m); y = p.sub(m, a); p.look(); return red(p, x, y)
race('M24', 'Two prices and the middle: the ratio', lambda a, b, m: f'Rice at ₹{a} and ₹{b} for a mix at ₹{m}. The ratio?', MX, lambda a, b, m: red(B.Pen(), b - m, m - a),
     ('equation', '', 'always', mx_eq), ('the crossing', '', 'always', mx_cross), ('the crossing read straight down', '', 'wrong unless the middle is exact', lambda p, a, b, m: red(p, p.sub(m, a), p.sub(b, m))))
def sg_eq(p, V, a, b, m): line(p, 3); s = part(p, V, a, 100); t = part(p, V, m, 100); d = t - s; p.look(); return D(p, M(p, d, 100), p.sub(b, m))
def sg_cross(p, V, a, b, m): x = p.sub(b, m); y = p.sub(m, a); p.look(); return part(p, V, y, x)
race('M24', 'How much of the stronger one to add?', lambda V, a, b, m: f'{V} litres with {a}% sugar. How many litres with {b}% make it {m}%?', good(lambda r: (I(r, 10, 90, 5), I(r, 5, 30, 5), I(r, 20, 80, 5), I(r, 10, 60)), lambda V, a, b, m: a < m < b and whole(F(V * (m - a), b - m))), lambda V, a, b, m: F(V * (m - a), b - m),
     ('equation', '', 'always', sg_eq), ('the crossing', '', 'always', sg_cross))
def wa_eq(p, V, w, t): line(p, 3); a = part(p, V, w, 100); b = part(p, V, t, 100); p.look(); return D(p, M(p, b - a, 100), p.sub(100, t))
def wa_milk(p, V, w, t): m = part(p, V, p.sub(100, w), 100); n = D(p, M(p, m, 100), p.sub(100, t)); p.hold(); return p.sub(int(n), V)
def wa_short(p, V, w, t): p.look(2); n = part(p, V, p.sub(100, w), p.sub(100, t)); return p.sub(int(n), V)
def wa_cross(p, V, w, t): x = p.sub(t, w); y = p.sub(100, t); p.look(); return part(p, V, x, y)
race('M24', 'Water is added', lambda V, w, t: f'{V} litres of milk and water, {w}% water. How many litres of water make it {t}%?', good(lambda r: (I(r, 20, 120, 4), I(r, 5, 40, 5), I(r, 15, 70, 5)), lambda V, w, t: w < t and whole(F(V * (t - w), 100 - t))), lambda V, w, t: F(V * (t - w), 100 - t),
     ('equation', '', 'always', wa_eq), ('the milk stays: find the milk, then the new total', '', 'always', wa_milk), ('the milk stays: old milk part over new milk part', '', 'always', wa_short), ('the crossing, water is 100%', '', 'always', wa_cross), ('the per cents taken from the old litres', '', 'never', lambda p, V, w, t: part(p, V, p.sub(t, w), 100)))
# ---------- M26
SI = good(lambda r: (I(r, 1000, 24000, 200), I(r, 3, 15), I(r, 2, 6)), lambda P, r, t: whole(F(P * r, 100)))
def si_f(p, P, r, t): p.copy(P); return D(p, M(p, M(p, P, r), t), 100)
def si_add(p, P, r, t): q = p.mul(r, t); return pc_build(p, q, P) if q < 100 else part(p, P, q, 100)
def si_add2(p, P, r, t): q = p.mul(r, t); return M(p, F(P, 100), q)
race('M26', 'Simple interest for some years', lambda P, r, t: f'{rs(P)} at {r}% for {t} years. The interest?', SI, lambda P, r, t: F(P * r * t, 100),
     ('sum × rate × time over 100', '', 'always', si_f), ('one year, then times the years', '', 'always', lambda p, P, r, t: (p.hold(), M(p, M(p, F(P, 100), r), t))[1]), ('add the per cents, then build it', '', 'always', si_add), ('strike two zeros, times all the per cents', '', 'always', si_add2), ('the interest and the sum', '', 'never', lambda p, P, r, t: P + si_add2(p, P, r, t)))
def kx_f(p, k, t): line(p, 2); return D(p, M(p, (k - 1) * 100, 1), t)
def kx_g(p, k, t): p.look(); return D(p, (k - 1) * 100, t)
race('M26', 'A sum becomes so many times itself: the rate?', lambda k, t: f'A sum becomes {float(k):g} times itself in {t} years. The simple rate?', good(lambda r: (F(pick(r, 12, 13, 14, 15, 16, 18, 20, 24, 25, 30), 10), I(r, 2, 12)), lambda k, t: whole((k - 1) * 100 / t) and (k - 1) * 100 / t <= 25), lambda k, t: (k - 1) * 100 / t,
     ('the formula with P', '', 'always', kx_f), ('only what was added, shared by the years', '', 'always', kx_g), ('the whole, shared by the years', '', 'never', lambda p, k, t: D(p, k * 100, t)))
def mo_f(p, P, r, m): a, b = red(p, m, 12); return D(p, D(p, M(p, M(p, P, r), a), b), 100)
def mo_pc(p, P, r, m): q = part(p, r, m, 12); return M(p, F(P, 100), q)
race('M26', 'Interest for some months', lambda P, r, m: f'{rs(P)} at {r}% a year for {m} months. The interest?', good(lambda r: (I(r, 1000, 24000, 200), I(r, 4, 16), pick(r, 3, 4, 6, 8, 9, 10, 15, 18)), lambda P, r, m: whole(F(P * r * m, 1200))), lambda P, r, m: F(P * r * m, 1200),
     ('sum × rate × months over 1,200', '', 'always', mo_f), ('the per cent for these months first', '', 'always', mo_pc), ('months as years', '', 'never', lambda p, P, r, m: M(p, F(P, 100), p.mul(r, m))))
# ---------- M28
CI2 = good(lambda r: (I(r, 1000, 20000, 200), pick(r, 4, 5, 6, 8, 10, 12, 15, 20)), lambda P, r: whole(F(P * ((100 + r) ** 2 - 10000), 10000)))
def ci_pow(p, P, r): p.copy(P); a, b = red(p, 100 + r, 100); x = p.mul(a, a); y = p.mul(b, b); p.hold(); A = part(p, P, x, y); return p.sub(int(A), P)
def ci_year(p, P, r): i = pc_build(p, r, P); A = p.add(P, int(i)) if whole(i) else P + i; p.hold(); j = part(p, A, r, 100); return p.add(int(i), int(j)) if whole(i, j) else i + j
def ci_tree(p, P, r): i = pc_build(p, r, P); p.hold(); j = part(p, i, r, 100); d = M(p, i, 2); return p.add(int(d), int(j)) if whole(j) else d + j
def ci_ab(p, P, r): d = 2 * r; p.look(); q = d + F(p.mul(r, r), 100); p.hold(); return pc_mix(p, q, P)
def pc_mix(p, q, P): w = int(q); a = M(p, F(P, 100), w); f = q - w; return a if f == 0 else (p.hold(), a + M(p, F(P, 10000), int(f * 100)), p.look(2))[1]
race('M28', 'Compound interest for two years', lambda P, r: f'{rs(P)} at {r}% for 2 years, compound. The interest?', CI2, lambda P, r: F(P * ((100 + r) ** 2 - 10000), 10000),
     ('the power formula', '', 'always', ci_pow), ('year by year', '', 'always', ci_year), ('the tree: two branches and a small one', '', 'always', ci_tree), ('one per cent for both years', '', 'always', ci_ab), ('the rate twice', '', 'never', lambda p, P, r: M(p, F(P, 100), 2 * r)))
CI3 = good(lambda r: (I(r, 1000, 20000, 1000), pick(r, 5, 10, 20)), lambda P, r: whole(F(P * ((100 + r) ** 3 - 10 ** 6), 10 ** 6)))
def c3_pow(p, P, r): p.copy(P); a, b = red(p, 100 + r, 100); x, y = p.mul(p.mul(a, a), a), p.mul(p.mul(b, b), b); p.hold(2); return p.sub(int(part(p, P, x, y)), P)
def c3_year(p, P, r):
    A = F(P); t = F(0)
    for k in range(3): i = part(p, A, r, 100); p.hold(); t = p.add(int(t * 10), int(i * 10)) / F(10) if k else i; A = A + i; p.add(int(A - i), max(int(i), 1)) if k < 2 else 0
    return t
def c3_tree(p, P, r): a = pc_build(p, r, P); p.hold(); b = part(p, a, r, 100); p.hold(); c = part(p, b, r, 100); x = M(p, a, 3); y = M(p, b, 3); p.hold(); p.add(int(x), int(y)); p.look(); return x + y + c
C3 = {5: F(63050, 4000), 10: F(331, 10), 20: F(728, 10)}
def c3_ab(p, P, r): q = 2 * r + F(p.mul(r, r), 100); p.look(); p.hold(); p.add(int(q), r); q = q + r + q * r / 100; p.look(3); p.hold(); return D(p, M(p, P, int(q * 10000)), 10 ** 6)
race('M28', 'Compound interest for three years', lambda P, r: f'{rs(P)} at {r}% for 3 years, compound. The interest?', CI3, lambda P, r: F(P * ((100 + r) ** 3 - 10 ** 6), 10 ** 6),
     ('the power formula', '', 'always', c3_pow), ('year by year', '', 'always', c3_year), ('the tree: three, three, one', '', 'always', c3_tree), ('one per cent for all years', '', 'always', c3_ab), ('the rate three times', '', 'never', lambda p, P, r: M(p, F(P, 100), 3 * r)))
# ---------- M31
TG = good(lambda r: (I(r, 4, 40), I(r, 4, 40)), lambda a, b: a != b and F(a * b, a + b).denominator <= 2 and math.lcm(a, b) <= 180)
def tg_fr(p, a, b): line(p, 2); L = lcm(p, a, b); n = p.add(L // a, L // b) if not (p.div(L, a) and p.div(L, b)) is None else 0; x, y = red(p, n, L); p.look(); return F(y, x)
def tg_br(p, a, b): L = lcm(p, a, b); x = p.div(L, a); y = p.div(L, b); p.hold(); return D(p, L, p.add(int(x), int(y)))
def tg_ps(p, a, b): s = p.add(a, b); p.hold(); return part(p, a, b, s)
race('M31', 'Two alone, how long together?', lambda a, b: f'A needs {a} days, B {b} days. Together?', TG, lambda a, b: F(a * b, a + b),
     ('fractions of the work', '', 'always', tg_fr), ('bricks: a common number of them', '', 'always', tg_br), ('times over plus', '', 'two workers only', tg_ps), ('half of both', '', 'never', lambda p, a, b: F(p.add(a, b), 2)))
OT = good(lambda r: (I(r, 3, 24), I(r, 4, 40)), lambda t, a: a > t and whole(F(a * t, a - t)) and F(a * t, a - t) <= 90)
def ot_fr(p, t, a): line(p, 2); L = lcm(p, t, a); p.div(L, t); p.div(L, a); n = p.sub(L // t, L // a); x, y = red(p, n, L); p.look(); return F(y, x)
def ot_br(p, t, a): L = lcm(p, t, a); x = p.div(L, t); y = p.div(L, a); p.hold(); return D(p, L, p.sub(int(x), int(y)))
def ot_ps(p, t, a): s = p.sub(a, t); p.hold(); return part(p, a, t, s)
race('M31', 'Together and one alone: the other alone?', lambda t, a: f'Together {t} days, A alone {a}. B alone?', OT, lambda t, a: F(a * t, a - t),
     ('fractions of the work', '', 'always', ot_fr), ('bricks: a common number of them', '', 'always', ot_br), ('times over minus', '', 'two workers only', ot_ps), ('the days taken away', '', 'never', lambda p, t, a: p.sub(a, t)))
def tf_eq(p, k, t): line(p, 3); x, y = red(p, k + 1, k); return D(p, M(p, t, x), y)
def tf_parts(p, k, t): n = p.add(k, 1); x = p.mul(t, n); return D(p, x, k)
race('M31', 'So many times as fast, together so many days', lambda k, t: f'A is {k} times as fast as B. Together {t} days. A alone?', good(lambda r: (I(r, 2, 6), I(r, 2, 30)), lambda k, t: t % k == 0), lambda k, t: F(t * (k + 1), k),
     ('equation with 1/x', '', 'always', tf_eq), ('count helpers: A is so many Bs', '', 'always', tf_parts), ('times the number only', '', 'never', lambda p, k, t: F(p.mul(k, t))))
# ---------- M32
LV = good(lambda r: (I(r, 8, 40), I(r, 8, 45), I(r, 2, 12)), lambda a, b, d: a != b and math.lcm(a, b) <= 240 and F(d, a) + F(d, b) < 1 and whole(b * (1 - F(d, a) - F(d, b))))
def lv_fr(p, a, b, d): line(p, 3); L = lcm(p, a, b); n = p.add(L // a, L // b); x = p.mul(n, d); p.hold(); y = p.sub(L, x) if L > x else 0; return part(p, b, y, L)
def lv_br(p, a, b, d): L = lcm(p, a, b); x = int(p.div(L, a)); y = int(p.div(L, b)); p.hold(); z = p.sub(L, p.mul(p.add(x, y), d)); return D(p, z, y)
def lv_own(p, a, b, d): u, v = red(p, d, a); p.look(); t = part(p, b, v - u, v); return p.sub(int(t), d) if whole(t) else t - d
race('M32', 'Together, then one leaves', lambda a, b, d: f'A {a} days, B {b} days. After {d} days together A leaves. B needs how many more days?', LV, lambda a, b, d: b * (1 - F(d, a) - F(d, b)),
     ('fractions of the work', '', 'always', lv_fr), ('bricks, day by day', '', 'always', lv_br), ('what A did is gone: B does the rest from day one', '', 'always', lv_own))
def al_make(r):
    while True:
        a, b = I(r, 4, 24), I(r, 4, 24); L = math.lcm(a, b)
        if a != b and L <= 120: return a, b
def al_true(a, b):
    w, t = F(0), F(0)
    while True:
        for k in (a, b):
            if w + F(1, k) >= 1: return t + (1 - w) * k
            w += F(1, k); t += 1
def al_fr(p, a, b): line(p, 2); L = lcm(p, a, b); x, y = L // a, L // b; p.hold(); return al_go(p, L, x, y, 2)
def al_go(p, L, x, y, extra=0):
    s = p.add(x, y); n = L // s; p.div(L, s) if L >= s else 0; rest = L - n * s; p.look(1 + extra); p.hold()
    if rest == 0: return F(2 * n)
    if rest <= x: p.look(); return 2 * n + F(rest, x)
    p.look(2); return 2 * n + 1 + F(rest - x, y)
def al_br(p, a, b): L = lcm(p, a, b); x = int(p.div(L, a)); y = int(p.div(L, b)); p.hold(); return al_go(p, L, x, y)
def al_dbl(p, a, b): p.look(); return 2 * tg_br(p, a, b)
race('M32', 'Turn by turn', lambda a, b: f'A {a} days, B {b} days, turn by turn, A first. How many days?', al_make, al_true,
     ('fractions of the work', '', 'always', al_fr), ('bricks, two days as one step', '', 'always', al_br), ('twice the days together', '', 'only if the last pair of days comes out', al_dbl))
WG = good(lambda r: (I(r, 6, 40), I(r, 6, 40), I(r, 2, 15), I(r, 1200, 12000, 300)), lambda a, b, t, W: a != b and math.lcm(a, b, t) <= 240 and F(t, a) + F(t, b) < F(95, 100) and whole(F(W * t, a), F(W * t, b)))
def wg_br(p, a, b, t, W): L = lcm(p, a, b, t); x, y, z = (int(p.div(L, v)) for v in (a, b, t)); p.hold(2); c = p.sub(p.sub(z, x), y); return part(p, W, c, z)
def wg_own(p, a, b, t, W): x = part(p, W, t, a); p.hold(); y = part(p, W, t, b); return p.sub(p.sub(W, int(x)), int(y))
def wg_fr(p, a, b, t, W): line(p, 2); return wg_br(p, a, b, t, W)
race('M32', 'A helper comes: the wage of the helper', lambda a, b, t, W: f'A {a} days, B {b} days; with C they finish in {t} days for {rs(W)}. C gets?', WG, lambda a, b, t, W: W - F(W * t, a) - F(W * t, b),
     ('fractions, then share', '', 'always', wg_fr), ('bricks, then share', '', 'always', wg_br), ('pay A and B first, the rest is for C', '', 'always', wg_own), ('the same wage for each', '', 'never', lambda p, a, b, t, W: F(W, 3)))
# ---------- M33
def md_mul(p, m, d, n): return D(p, p.mul(m, d), n)
def md_part(p, m, d, n): return part(p, d, m, n)
race('M33', 'More men, fewer days', lambda m, d, n: f'{m} men need {d} days. {n} men?', good(lambda r: (I(r, 6, 48), I(r, 6, 40), I(r, 6, 60)), lambda m, d, n: m != n and whole(F(m * d, n))), lambda m, d, n: F(m * d, n),
     ('one man first, then share', '', 'always', md_mul), ('cross out before you multiply', '', 'always', md_part), ('more men, more days', '', 'never', lambda p, m, d, n: part(p, d, n, m)))
def mh_step(p, m, h, d, n, k): x = D(p, M(p, m, d), n); p.hold(); return D(p, M(p, x, h), k)
def mh_all(p, m, h, d, n, k): t = p.mul(p.mul(m, h), d); p.hold(); b = p.mul(n, k); return D(p, t, b)
def mh_cross(p, m, h, d, n, k): a, b = red(p, m, n); c, e = red(p, h, k); x, y = red(p, a * c, b * e); p.look(2); return part(p, d, x, y)
race('M33', 'Men, hours and days', lambda m, h, d, n, k: f'{m} men, {h} hours a day, {d} days. {n} men, {k} hours a day?', good(lambda r: (I(r, 6, 40), I(r, 5, 12), I(r, 6, 40), I(r, 6, 48), I(r, 5, 12)), lambda m, h, d, n, k: m != n and h != k and whole(F(m * h * d, n * k))), lambda m, h, d, n, k: F(m * h * d, n * k),
     ('one change at a time', '', 'always', mh_step), ('both products in full', '', 'always', mh_all), ('one fraction, cross out', '', 'always', mh_cross))
def fd_all(p, m, d, a, g): t = p.mul(m, d); p.hold(); u = p.sub(t, p.mul(m, a)); return D(p, u, p.sub(m, g))
def fd_left(p, m, d, a, g): l = p.sub(d, a); return part(p, l, m, p.sub(m, g))
race('M33', 'Food for so many, then some leave', lambda m, d, a, g: f'Food for {m} people for {d} days. After {a} days {g} people leave. The rest lasts?', good(lambda r: (I(r, 20, 200, 5), I(r, 15, 60), I(r, 3, 20), I(r, 5, 60, 5)), lambda m, d, a, g: g < m and a < d and whole(F(m * (d - a), m - g))), lambda m, d, a, g: F(m * (d - a), m - g),
     ('all the food, take away what was eaten', '', 'always', fd_all), ('from that day on: days left, crossed out', '', 'always', fd_left), ('the days gone forgotten', '', 'never', lambda p, m, d, a, g: part(p, d, m, p.sub(m, g))))
# ---------- M34
PI = good(lambda r: (I(r, 4, 30), I(r, 4, 30), I(r, 4, 40)), lambda a, b, c: len({a, b, c}) == 3 and math.lcm(a, b, c) <= 240 and F(1, a) + F(1, b) > F(1, c) and (1 / (F(1, a) + F(1, b) - F(1, c))).denominator <= 2 and 1 / (F(1, a) + F(1, b) - F(1, c)) <= 60)
def pi_br(p, a, b, c): L = lcm(p, a, b, c); x, y, z = (int(p.div(L, v)) for v in (a, b, c)); p.hold(2); return D(p, L, p.sub(p.add(x, y), z))
def pi_fr(p, a, b, c): line(p, 2); v = pi_br(p, a, b, c); p.look(); return v
def pi_two(p, a, b, c): t = part(p, a, b, p.add(a, b)); p.hold(); return D(p, M(p, t, c), c - t) if not p.look() else 0
race('M34', 'Two pipes fill, one empties', lambda a, b, c: f'Two pipes fill in {a} and {b} hours, one empties in {c}. All open?', PI, lambda a, b, c: 1 / (F(1, a) + F(1, b) - F(1, c)),
     ('fractions of the tank', '', 'always', pi_fr), ('bricks, the leak takes away', '', 'always', pi_br), ('times over plus, then times over minus', '', 'always', pi_two))
race('M34', 'A leak makes it slower', lambda t, a: f'A pipe needs {t} hours, with a leak {a}. The leak alone empties the full tank in?', OT, lambda t, a: F(a * t, a - t),
     ('fractions of the tank', '', 'always', ot_fr), ('bricks, the leak takes away', '', 'always', ot_br), ('times over minus', '', 'always', ot_ps), ('the hours taken away', '', 'never', lambda p, t, a: p.sub(a, t)))
# ---------- M35
def un_long(p, v): x = p.mul(v, 1000); return D(p, D(p, x, 60), 60)
def un_518(p, v): return part(p, v, 5, 18)
def un_36(p, v): p.look(); a = v // 36 * 10; b = v % 36; return F(a) if b == 0 else (p.hold(), F(p.add(a, 5)) if b == 18 else None)[1]
race('M35', 'Kilometres an hour into metres a second', lambda v: f'{v} km an hour in metres a second?', lambda r: (I(r, 18, 180, 18),), lambda v: F(v * 5, 18),
     ('metres, then seconds', '', 'always', un_long), ('times 5, over 18', '', 'always', un_518), ('36 is 10, 18 is 5', '', 'multiples of 18', un_36))
AS = good(lambda r: (I(r, 20, 90, 2), I(r, 20, 120, 2)), lambda a, b: a < b and whole(F(2 * a * b, a + b)))
def as_dist(p, a, b): L = lcm(p, a, b); x, y = p.div(L, a), p.div(L, b); p.hold(); return D(p, 2 * L, p.add(int(x), int(y)))
def as_formula(p, a, b): s = p.add(a, b); p.hold(); return part(p, 2 * a, b, s)
def as_cross(p, a, b): x, y = red(p, a, b); d = p.sub(b, a); p.look(); return a + part(p, d, x, x + y)
race('M35', 'There at one speed, back at another: the average', lambda a, b: f'There at {a}, back at {b} km an hour. The average?', AS, lambda a, b: F(2 * a * b, a + b),
     ('choose a distance', '', 'always', as_dist), ('2ab over a + b', '', 'always', as_formula), ('share the gap: nearer to the slow one', '', 'always', as_cross), ('the plain middle', '', 'never', lambda p, a, b: F(p.add(a, b), 2)))
def la_eq(p, n, d, m): line(p, 3); x = p.sub(d, n); return D(p, M(p, m, n), x)
def la_gap(p, n, d, m): p.look(); x = p.sub(d, n); return M(p, D(p, m, x), n)
race('M35', 'At a part of the usual speed, so many minutes late', lambda n, d, m: f'At {n}/{d} of the usual speed a man is {m} minutes late. The usual time?', good(lambda r: (I(r, 2, 9), I(r, 3, 10), I(r, 4, 40)), lambda n, d, m: n < d and math.gcd(n, d) == 1 and d - n <= 3 and m % (d - n) == 0), lambda n, d, m: F(m * n, d - n),
     ('equation', '', 'always', la_eq), ('time turns the fraction over: the extra part is the delay', '', 'always', la_gap), ('the other number of the fraction', '', 'never', lambda p, n, d, m: M(p, D(p, m, p.sub(d, n)), d)))
# ---------- M37
PL = good(lambda r: (I(r, 80, 300, 10), I(r, 60, 400, 10), I(r, 9, 40)), lambda l, q, t: whole(F((l + q), t) * F(18, 5)) and F((l + q), t) % 5 == 0)
def pl_ms(p, l, q, t): s = p.add(l, q); return part(p, D(p, s, t), 18, 5)
def pl_eq(p, l, q, t): line(p, 2); s = p.add(l, q); return D(p, M(p, s, 18), p.mul(t, 5))
def pl_36(p, l, q, t): s = p.add(l, q); v = D(p, s, t); p.look(); return M(p, v, 36) / 10 if v % 10 == 0 else M(p, v / 5, 18)
race('M37', 'A train and a platform: the speed', lambda l, q, t: f'{l} m long, it passes a {q} m platform in {t} seconds. Km an hour?', PL, lambda l, q, t: F(l + q, t) * F(18, 5),
     ('all in one formula', '', 'always', pl_eq), ('metres a second, then × 18/5', '', 'always', pl_ms), ('metres a second, then 5 is 18', '', 'metres a second end in 0 or 5', pl_36), ('the platform forgotten', '', 'never', lambda p, l, q, t: part(p, D(p, l, t), 18, 5)))
T2 = good(lambda r: (I(r, 80, 300, 10), I(r, 80, 300, 10), I(r, 30, 90), I(r, 30, 90)), lambda a, b, u, v: (u + v) % 18 == 0 and whole(F(a + b) / (F(u + v) * 5 / 18)) and u % 18)
def t2_each(p, a, b, u, v): x = part(p, u, 5, 18); y = part(p, v, 5, 18); p.hold(); s = x + y; p.look(3); return D(p, p.add(a, b), s)
def t2_sum(p, a, b, u, v): s = part(p, p.add(u, v), 5, 18); p.hold(); return D(p, p.add(a, b), s)
def t2_36(p, a, b, u, v): s = un_36(p, p.add(u, v)); p.hold(); return D(p, p.add(a, b), s)
race('M37', 'Two trains towards each other', lambda a, b, u, v: f'{a} m and {b} m long, at {u} and {v} km an hour towards each other. Seconds to pass?', T2, lambda a, b, u, v: F(a + b) / (F(u + v) * 5 / 18),
     ('turn each speed, then add', '', 'always', t2_each), ('add, then × 5/18', '', 'always', t2_sum), ('add, then 36 is 10', '', 'the sum is a multiple of 18', t2_36), ('the gap of the speeds', '', 'never', lambda p, a, b, u, v: D(p, p.add(a, b), part(p, abs(u - v), 5, 18)) if u != v else F(0)))
# ---------- M38
RT = good(lambda r: (I(r, 5, 24), I(r, 1, 8), I(r, 12, 160)), lambda b, c, d: c < b and whole(F(d, b + c), F(d, b - c)))
def rt_two(p, b, c, d): x = D(p, d, p.add(b, c)); p.hold(); y = D(p, d, p.sub(b, c)); return p.add(int(x), int(y))
def rt_f(p, b, c, d): line(p); x = p.add(b, c); y = p.sub(b, c); z = p.mul(x, y); p.hold(); n = M(p, 2 * d, b); return D(p, n, z)
race('M38', 'Down the river and back', lambda b, c, d: f'Boat {b}, river {c} km an hour: {d} km down and back. Hours?', RT, lambda b, c, d: F(d, b + c) + F(d, b - c),
     ('one formula', '', 'always', rt_f), ('down alone, up alone, add', '', 'always', rt_two), ('the boat speed both ways', '', 'never', lambda p, b, c, d: D(p, 2 * d, b)))
def st_eq(p, x, y): line(p, 2); s = p.add(x, y); return D(p, s, 2)
def st_mid(p, x, y): g = p.sub(x, y); p.look(); return F(p.add(y, int(F(g, 2)))) if g % 2 == 0 else y + F(g, 2)
race('M38', 'Down and up known: the boat', lambda x, y: f'{x} km an hour down, {y} up. The boat in still water?', good(lambda r: (I(r, 8, 40), I(r, 4, 30)), lambda x, y: y < x and (x - y) % 2 == 0), lambda x, y: F(x + y, 2),
     ('two equations', '', 'always', st_eq), ('the middle of the two', '', 'always', lambda p, x, y: F(p.add(x, y), 2) if not p.look() else 0), ('the small one and half the gap', '', 'always', st_mid), ('the speed down', '', 'never', lambda p, x, y: (p.look(), x)[1]))
# ---------- M39
PA = lambda r: (I(r, 20, 90, 5), I(r, 10, 60, 2), I(r, 1, 5))
def pa_big(p, l, b, w): L = p.add(l, 2 * w); Q = p.add(b, 2 * w); x = p.mul(L, Q); p.hold(); return p.sub(x, p.mul(l, b))
def pa_strips(p, l, b, w): x = p.mul(p.add(l, 2 * w), 2 * w); p.hold(); return p.add(x, p.mul(b, 2 * w))
def pa_band(p, l, b, w): s = p.add(p.add(l, b), 2 * w); p.look(); return p.mul(s, 2 * w)
race('M39', 'A path all round the outside', lambda l, b, w: f'A field {l} m by {b} m, a path {w} m wide outside. The area of the path?', PA, lambda l, b, w: (l + 2 * w) * (b + 2 * w) - l * b,
     ('big rectangle minus small one', '', 'always', pa_big), ('four strips', '', 'always', pa_strips), ('one long band: (length + breadth + 2 widths) × 2 widths', '', 'always', pa_band), ('one width instead of two', '', 'never', lambda p, l, b, w: p.sub(p.mul(l + w, b + w), p.mul(l, b))))
def ar_keep(p, a, b): x = part(p, 100 + a, 100 - b, 100); return x - 100 if not p.look() else 0
def ar_step(p, a, b): u = part(p, 100 + a, b, 100); return p.sub(a, int(u)) if whole(u) and a >= u else a - u
def ar_ab(p, a, b): x = a - b; p.sub(max(a, b), min(a, b)); p.hold(); y = F(p.mul(a, b), 100); p.look(); return x - y
race('M39', 'Length up, breadth down: the area', lambda a, b: f'Length up {a}%, breadth down {b}%. The area changes by?', good(lambda r: (pick(r, 10, 20, 25, 30, 40, 50), pick(r, 5, 10, 15, 20, 25, 30)), lambda a, b: a != b), lambda a, b: a - b - F(a * b, 100),
     ('what is left, of what is there', '', 'always', ar_keep), ('the first change, minus the second of the new', '', 'always', ar_step), ('a − b − ab/100', '', 'always', ar_ab), ('only the difference', '', 'never', lambda p, a, b: a - b))
# ---------- M40
def hc_two(p, r): x = part(p, r, 22, 7); p.hold(); return p.add(int(x), 2 * r)
def hc_36(p, r): x = D(p, r, 7); return M(p, x, 36)
race('M40', 'All the way round a half circle', lambda r: f'A half circle, radius {r} cm. All the way round?', lambda r: (I(r, 7, 84, 7),), lambda r: F(r * 36, 7),
     ('the curve, then the straight side', '', 'always', hc_two), ('36 for every 7 of the radius', '', 'always', hc_36), ('the straight side forgotten', '', 'never', lambda p, r: part(p, r, 22, 7)))
TR = ((3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29))
def rh_make(r): a, b, c = pick(r, *TR, *TR[:2]); k = I(r, 1, 30 // c * 2 + 1); return 2 * a * k, 2 * b * k
def rh_sq(p, x, y): a, b = x // 2, y // 2; p.look(2); u = p.mul(a, a); p.hold(); s = p.add(u, p.mul(b, b)); return B.two_tens(p, s) if 1000 < s < 10000 else (p.look(2), F(math.isqrt(s)))[1]
def rh_fam(p, x, y): a, b = x // 2, y // 2; p.look(2); u, v = red(p, a, b); p.look(); c = dict(((i, j), k) for i, j, k in TR)[(u, v)]; return M(p, a // u, c)
race('M40', 'A rhombus from its two diagonals: the side', lambda x, y: f'A rhombus with diagonals {x} and {y}. The side?', rh_make, lambda x, y: F(math.isqrt((x * x + y * y) // 4)),
     ('squares, then the root', '', 'always', rh_sq), ('the family: 3, 4, 5 and its friends', '', 'you know the families', rh_fam), ('the whole diagonals', '', 'never', lambda p, x, y: F(math.isqrt(p.add(p.mul(x, x), p.mul(y, y))))))
# ---------- data
def mo_r(p, a, b): x, y = red(p, b, a); return D(p, 100 * x, y) - 100 if not p.look(2) else 0
race('D01', 'One bar is how many per cent more than another?', lambda a, b: f'Monday {a}, Tuesday {b}. Tuesday is how many per cent more?', good(lambda r: (I(r, 40, 400, 10), I(r, 40, 500, 2)), lambda a, b: a < b <= 2 * a and whole(F((b - a) * 100, a))), lambda a, b: F((b - a) * 100, a),
     ('all of it over the first, minus 100', '', 'always', mo_r), ('gap × 100 over the first', '', 'always', ga_formula), ('gap over the first, cross out', '', 'always', ga_cross), ('count tenths of the first', '', 'always', ga_ten), ('gap over the second', '', 'never', lambda p, a, b: D(p, M(p, p.sub(b, a), 100), b)))
def pi_360(p, g, T): x, y = red(p, g, 360); return part(p, T, x, y)
def pi_full(p, g, T): p.copy(T); return D(p, M(p, g, T), 360)
def pi_pc(p, g, T): q = F(g * 10, 36); p.div(g * 10, 36); p.look(); return pc_build(p, int(q), T) if whole(q) else None
def pi_18(p, g, T): k = F(g, 18); p.div(g, 18); u = F(T, 20); p.div(T, 2); return M(p, u, k) if whole(k) else None
race('D03', 'A slice in degrees, and the total', lambda g, T: f'A slice of {g} degrees, total {T:,}. How many?', lambda r: (I(r, 18, 198, 18), I(r, 600, 9000, 100)), lambda g, T: F(g * T, 360),
     ('degrees × total over 360', '', 'always', pi_full), ('degrees over 360, cross out', '', 'always', pi_360), ('into per cent, then build it', '', 'always', pi_pc), ('18 degrees is a twentieth', '', 'multiples of 18', pi_18), ('degrees as per cent', '', 'never', lambda p, g, T: M(p, F(T, 100), g)))
def ve_f(p, n, a, b, c): s = p.add(a, b); p.hold(); u = p.sub(s, c); return p.sub(n, u)
def ve_c(p, n, a, b, c): x = p.sub(b, c); p.hold(); u = p.add(a, x); return p.sub(n, u)
def ve_d(p, n, a, b, c): x = p.sub(a, c); y = p.sub(b, c); p.hold(2); return p.sub(n, p.add(p.add(x, y), c))
race('D08', 'Two circles: how many like neither?', lambda n, a, b, c: f'{n} people, {a} tea, {b} coffee, {c} both. Neither?', good(lambda r: (I(r, 80, 400, 20), I(r, 30, 250), I(r, 30, 250), I(r, 10, 90)), lambda n, a, b, c: c < min(a, b) and a + b - c < n), lambda n, a, b, c: n - a - b + c,
     ('the formula: tea + coffee − both', '', 'always', ve_f), ('all tea, and coffee only', '', 'always', ve_c), ('all three fields of the picture', '', 'always', ve_d), ('the people who like both counted twice', '', 'never', lambda p, n, a, b, c: n - p.add(a, b)))
run = B.run
if __name__ == '__main__':
    res = run()
    for t in res:
        print(f"\n{t['cls']} {t['name']}   e.g. {t['example']} → {t['answer']}\n   WINNER: {t['winner']}" + ('' if t['firm'] else f"  (close: {', '.join(t['second'])})"))
        for x in t['rows']: print(f"   {x['effort']:6.1f}  {x['cover']:4.0%}  wrong {x['wrong']:3d}  {x['name']}" + (f"  (winner there {x['there']})" if 'there' in x else '') + (f"   e.g. {x['bad']}" if x['bad'] and x['wrong'] < 400 else ''))
    if len(sys.argv) > 1: json.dump(res, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1, default=str)
