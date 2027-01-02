"""The method race (bank jobs course): which way is the fastest for a kind of question, and does it always work?
   python3 tools/check/bankjobs_race.py [OUT.json]
Each kind: a maker of own questions, the answer worked out plainly, and every known method written as the steps a hand makes.
  wrong     a single wrong answer puts a method out (or shows that its condition is not tight enough)
  cover     share of the questions of this kind on which the method can be used at all
  effort    small sums made + numbers held + half a point for every digit copied from the screen into columns.
            A small sum = one column added or taken away, one table fact, one carry, one look, one doubling or halving of a small number.
            Known by heart: tables to 20 x 10, squares to 30, cubes to 15.
Effort is a count, not seconds; real seconds come from students. The winner is tried again with carries, held numbers and copied
digits weighing half and double: 'firm' = it wins every time."""
import json, math, random, sys
from fractions import Fraction as F
N = 400
dig = lambda n: [int(c) for c in str(abs(int(n)))]
nz = lambda n: sum(d > 0 for d in dig(n))
def bare(n):
    n = abs(int(n))
    while n and n % 10 == 0: n //= 10
    return n
class Pen:
    """counts what the hand does; c = carries and borrows, s = other small sums, h = numbers held"""
    def __init__(p): p.s = p.c = p.h = p.w = 0
    def copy(p, *n): p.w += sum(len(dig(x)) for x in n)
    def look(p, k=1): p.s += k
    def hold(p, k=1): p.h += k
    def add(p, a, b):
        x, y, k, used = abs(int(a)), abs(int(b)), 0, 0
        while x or y or k:
            i, j = x % 10, y % 10
            if (i and j) or (k and (i or j)): used += 1
            t = i + j + k; k = t // 10; p.c += k; x //= 10; y //= 10
        p.s += max(used, 1); return a + b
    def sub(p, a, b):
        if b == 0: return a
        if a < 0 or b < 0 or b > a:
            p.look(); big, small = max(abs(a), abs(b)), min(abs(a), abs(b))
            (p.add if (a < 0) == (b > 0) else p.sub)(big, small); return a - b
        z = len(str(int(a))) - len(str(int(a)).rstrip('0')); col = Pen(); col.sub_col(a, b)
        if z > 1 and b < 10 ** z and 1 + len(dig(b)) < col.cost(): p.s += 1 + len(dig(b)); return a - b      # from a round number: all from 9, the last from 10
        return p.sub_col(a, b)
    def sub_col(p, a, b):
        x, y, k = int(a), int(b), 0
        while y or k:
            i, j = x % 10, y % 10 + k; p.s += 1; k = int(i < j); p.c += k; x //= 10; y //= 10
        return a - b
    def mul(p, a, b):
        x, y = bare(a), bare(b)
        if x < y: x, y = y, x
        if y <= 1: return a * b
        if y == 2 and x < 100: p.s += 1; return a * b
        if (x == y and x <= 30) or (x <= 20 and y <= 10): p.s += 1; return a * b
        if y > 9:
            parts = [(x * d * 10 ** i) for i, d in enumerate(reversed(dig(y))) if d]
            for d in dig(y):
                if d: p.mul(x, d); p.hold()
            t = parts[0]
            for q in parts[1:]: t = p.add(t, q)
            return a * b
        k = 0
        for d in reversed(dig(x)):
            if d: p.s += 1
            if d and k: p.c += 1
            k = (d * y + k) // 10
        return a * b
    def div(p, a, b):
        x, y = bare(a), abs(int(b))
        while y > 1 and y % 10 == 0: y //= 10
        if y <= 1: return F(a, b)
        while x % y and x * 10 <= abs(int(a)): x *= 10               # 32,000 by 640 is 320 by 64, not 32 by 64
        if y == 2 and x < 100 and x % 2 == 0: p.s += 1; return F(a, b)
        if y <= 20 and x <= 10 * y and x % y == 0: p.s += 1; return F(a, b)
        r = 0; begun = False
        for d in dig(x):
            r = r * 10 + d; q = r // y; begun |= q > 0
            if begun: p.s += 1 if y <= 20 else 2
            r %= y; p.c += bool(r and begun)
        for _ in range(3):                              # at most three places behind the point
            if r: r = r * 10 % y; p.s += 1
        return F(a, b)
    def cost(p, c=1, h=1, w=.5): return p.s + c * p.c + h * p.h + w * p.w
RACE = []
def race(cls, name, show, make, truth, *methods): RACE.append(dict(cls=cls, name=name, show=show, make=make, truth=truth, methods=methods))
# a method = (name, how it goes in plain words, when it works, function(pen, *question) -> answer or None when it cannot be used)
up = lambda n, k: -(-n // k) * k
pick = lambda r, *a: r.choice(a)

# ---------- M02
def sch_chain(p, a, b, c): p.copy(a, b, c); x = p.add(a, b); p.hold(); return p.sub(x, c)
def rep_chain(p, a, b, c):
    u = up(c, 100); p.look(); p.copy(a, b); x = p.add(a, b); p.hold(); y = p.sub(x, u); return p.add(y, u - c)
def place_chain(p, a, b, c):
    A = p.sub(p.add(a // 100, b // 100), c // 100); p.hold(); B = p.sub(p.add(a % 100, b % 100), c % 100); return p.add(A * 100, B) if B >= 0 else p.sub(A * 100, -B)
def place_round(p, a, b, c):
    u = up(c, 100); p.look(); A = p.sub(p.add(a // 100, b // 100), u // 100); p.hold(); B = p.add(p.add(a % 100, b % 100), u - c); return p.add(A * 100, B)
def pair_chain(p, a, b, c):
    p.look()
    if (a + b) % 100: return None
    return p.sub(p.add(a // 100, b // 100 + 1) * 100, c)
race('M02', 'Two plus, one minus; the last number is just under a round one', lambda a, b, c: f'{a:,} + {b:,} − {c:,}',
     lambda r: (r.randint(1100, 9900), r.randint(300, 4900), r.randint(4, 30) * 100 - r.randint(1, 9)) , lambda a, b, c: a + b - c,
     ('column by column', 'Add in columns, then take away in columns.', 'always', sch_chain),
     ('round and repair', 'Take away the round number, then give back the little you took too much.', 'the number is 1 to 9 below a round one', rep_chain),
     ('hundreds apart, rest apart', 'Work out the hundreds, then the last two digits, and join.', 'always', place_chain),
     ('hundreds apart, with the round number', 'Take away the full hundreds; give the little back among the last two digits.', 'the number is 1 to 9 below a round one', place_round))
race('M02', 'Two plus, one minus; no friendly number', lambda a, b, c: f'{a:,} + {b:,} − {c:,}',
     lambda r: (r.randint(1100, 9900), r.randint(300, 4900), r.randint(311, 1089)), lambda a, b, c: a + b - c,
     ('column by column', 'Add in columns, then take away in columns.', 'always', sch_chain),
     ('round and repair', 'Take away the next full hundred, then give back the rest.', 'always, but helps only near a round number', rep_chain),
     ('hundreds apart, rest apart', 'Work out the hundreds, then the last two digits, and join.', 'always', place_chain))
def m_pair(r):
    a = r.randint(11, 79) * 100 + r.randint(1, 99); return a, (-a) % 100 + r.randint(2, 30) * 100, r.randint(311, 989)
race('M02', 'Two numbers that make a full hundred', lambda a, b, c: f'{a:,} − {c:,} + {b:,}', m_pair, lambda a, b, c: a + b - c,
     ('as it stands', 'From the left, in columns.', 'always', lambda p, a, b, c: (p.copy(a, b, c), p.hold(), p.add(p.sub(a, c), b))[2]),
     ('partners first', 'Look for two endings that make 100, join them, then do the third.', 'two endings add to 100', pair_chain),
     ('hundreds apart, rest apart', 'Work out the hundreds, then the last two digits, and join.', 'always', place_chain))
def nines(p, a, b):                # a = k thousands; the digits themselves, not a - b
    k, t, r = a // 1000, b // 1000, f'{b % 1000:03d}'; p.look(2)
    if t: k = p.sub(k, t)
    if int(r) == 0: return k * 1000
    e = len(r.rstrip('0')); p.s += e; out = ''.join(str((10 if i == e - 1 else 9) - int(d)) if i < e else '0' for i, d in enumerate(r)); return int(f'{k - 1}{out}')
def count_up(p, a, b):
    x, got = b, 0
    for k in (10, 100, 1000):
        if x % k: y = up(x, k); p.look(); p.hold(.5); got += y - x; x = y
    p.look(); return got + a - x
race('M02', 'A round number minus an awkward one', lambda a, b: f'{a:,} − {b:,}', lambda r: (r.randint(2, 9) * 1000, r.randint(111, 1999)), lambda a, b: a - b,
     ('column by column', 'Borrow through all the zeros.', 'always', lambda p, a, b: (p.copy(a, b), p.sub_col(a, b))[1]),
     ('all from 9, the last from 10', 'One thousand less in front; every digit taken from 9, the last one from 10.', 'the first number ends in zeros', nines),
     ('climb up', 'Climb from the small number to the next ten, hundred, thousand, and add the climbs.', 'always', count_up))
# ---------- M03
school = ('school way', 'Two rows, then add them.', 'always', lambda p, a, b: (p.copy(a, b) if min(bare(a), bare(b)) > 9 else 0, p.mul(a, b))[1])
def cross(p, a, b):
    if not (10 <= a < 100 and 10 <= b < 100): return None
    t, u = divmod(a, 10); v, w = divmod(b, 10); x = p.mul(u, w); y = p.add(p.mul(t, w), p.mul(u, v)); p.hold(); k = x // 10
    if k: y = p.add(y, k)
    z = p.mul(t, v); k = y // 10
    if k: z = p.add(z, k)
    return z * 100 + (y % 10) * 10 + x % 10
def round_one(p, a, b):
    best = None
    for m, n in ((a, b), (b, a)):
        q = Pen(); t = round(n / 10) * 10; d = n - t; q.look(); x = q.mul(m, t); q.hold()
        if d: y = q.mul(m, abs(d)); x = q.add(x, y) if d > 0 else q.sub(x, y)
        if best is None or q.cost() < best[0].cost(): best = (q, x)
    p.s += best[0].s; p.c += best[0].c; p.h += best[0].h; return best[1]
def gap100(p, a, b):
    x, y = a - 100, b - 100
    if max(abs(x), abs(y)) > 15: return None
    p.look(2); head = (p.add if (y > 0) else p.sub)(a, abs(y)); t = p.mul(abs(x), abs(y))
    return head * 100 + t if x * y > 0 else p.sub(head * 100, t)
def mid_sq(p, a, b):
    if (a + b) % 2: return None
    m, d = (a + b) // 2, abs(a - b) // 2
    if m % 10 and m > 30: return None
    p.look(); x = p.mul(m, m); y = p.mul(d, d); return p.sub(x, y)
race('M03', 'Both numbers near 100', lambda a, b: f'{a} × {b}', lambda r: (100 + pick(r, -1, 1) * r.randint(1, 12), 100 + pick(r, -1, 1) * r.randint(1, 12)), lambda a, b: a * b, school,
     ('gaps from 100', 'One number, less (or plus) the gap of the other: that is the hundreds. Gap times gap goes behind it.', 'both are within about 15 of 100', gap100),
     ('make one of them 100', 'One number times 100, then repair.', 'always', lambda p, a, b: (p.look(), p.hold(), (p.sub if b < 100 else p.add)(a * 100, p.mul(a, abs(b - 100))))[2]))
race('M03', 'Any two numbers of two digits', lambda a, b: f'{a} × {b}', lambda r: (r.randint(21, 98), r.randint(21, 98)), lambda a, b: a * b, school,
     ('crosswise', 'Ones times ones; the two cross products added; tens times tens. The answer is written from the right in one line.', 'both have two digits', cross),
     ('round one, repair', 'Take the number nearer to a full ten, multiply, then repair.', 'always', round_one),
     ('middle squared', 'Square the number in the middle, take away the square of the step.', 'the middle is a full ten (or 30 and less)', mid_sq))
race('M03', 'The middle is a full ten', lambda a, b: f'{a} × {b}', lambda r: (lambda m, d: (m - d, m + d))(r.randint(3, 11) * 10, r.randint(1, 9)), lambda a, b: a * b, school,
     ('crosswise', 'Ones, cross, tens.', 'both have two digits', cross), ('round one, repair', 'Take the number nearer to a full ten, then repair.', 'always', round_one),
     ('middle squared', 'Square the number in the middle, take away the square of the step.', 'same step down and up from a full ten', mid_sq))
def ends10(p, a, b):
    if a // 10 != b // 10 or a % 10 + b % 10 != 10: return None
    p.look(); t = a // 10; return p.mul(t, t + 1) * 100 + p.mul(a % 10, b % 10)
race('M03', 'Same tens, and the last digits make ten', lambda a, b: f'{a} × {b}', lambda r: (lambda t, u: (t * 10 + u, t * 10 + 10 - u))(r.randint(2, 11), r.randint(1, 9)), lambda a, b: a * b, school,
     ('crosswise', 'Ones, cross, tens.', 'both have two digits', cross),
     ('tens times the next', 'The ten times the next ten; behind it the two last digits multiplied, always two places.', 'same tens and the last digits add to 10', ends10))
def by_hundred(p, n, k):
    top, d = {5: (10, 2), 25: (100, 4), 125: (1000, 8), 50: (100, 2)}[k]
    p.look(); q, rest = divmod(n, d); p.div(n - rest, d); x = q * top
    if rest: p.look(); x += rest * (top // d)            # the rest: 1 over 4 is 25, 1 over 8 is 125
    return x
def double_half(p, a, b):
    p.look(); k = 0
    while a % 2 == 0 and bare(b) % 2 == 1 and bare(b) > 1 and k < 3 and nz(b) > 0:
        a2 = int(p.div(a, 2)); b = p.add(b, b); a = a2; k += 1
        if bare(a) < 10 or bare(b) < 10: break
    if k: p.hold()
    return p.mul(a, b)
race('M03', 'Times 5, 25, 50 or 125', lambda n, k: f'{n} × {k}', lambda r: (lambda k: (r.randint(13, 120) * (1 if k < 125 else 1), k))(pick(r, 5, 25, 50, 125)), lambda n, k: n * k, ('school way', 'Row by row.', 'always', lambda p, n, k: (p.copy(n, k) if k > 9 else 0, p.mul(n, k))[1]),
     ('divide and add zeros', '5 is ten halves, 25 is a hundred over 4, 125 is a thousand over 8: divide, then move the zeros.', 'always; a rest of 1 over 4 is 25, over 8 is 125', by_hundred),
     ('half and double', 'Halve one, double the other, until one is easy.', 'one number is even', double_half))
race('M03', 'An even number times one ending in 5', lambda a, b: f'{a} × {b}', lambda r: (r.randint(6, 48) * 2, pick(r, 15, 35, 45, 55, 65, 75, 85)), lambda a, b: a * b, school,
     ('crosswise', 'Ones, cross, tens.', 'both have two digits', cross), ('round one, repair', 'Take the number nearer to a full ten, then repair.', 'always', round_one),
     ('half and double', 'Halve the even one, double the other: 18 × 35 is 9 × 70. With 75 do it twice: 24 × 75 is 6 × 300.', 'the 5-number is 15, 35 or 45, or 75 with a number that 4 divides', lambda p, a, b: None if b not in (15, 35, 45, 75) or (b == 75 and a % 4) else (p.look(), p.mul(a, 1), p.look() if b == 75 else 0, p.mul(p.div(a, 4 if b == 75 else 2), b * (4 if b == 75 else 2)), p.look())[3]))
# ---------- M04
def left(p, a, b, c):
    p.hold()
    if a % b: p.look(2); return p.div(p.mul(a, c), b)        # does not come out: keep it as a fraction
    return p.mul(p.div(a, b), c)
def top_bottom(p, a, b, c):
    p.look(); g = math.gcd(b, c)
    if g > 1: p.s += 2
    b, c = b // g, c // g; g = math.gcd(a, b)
    if g > 1: p.div(a, g); p.s += g != b
    a, b = a // g, b // g; x = p.mul(a, c); return F(x, b) if b == 1 else p.div(x, b)
def m_dm(r):
    while 1:
        a, b, c = r.randint(20, 400), r.randint(3, 18), r.randint(2, 18)
        if a * c % b == 0 and a % b and b != c: return a, b, c
def m_dm2(r): b, q, c = r.randint(3, 15), r.randint(3, 25), r.randint(2, 15); return b * q, b, c
race('M04', 'Divide, then times; the first divide does not come out', lambda a, b, c: f'{a} ÷ {b} × {c}', m_dm, lambda a, b, c: F(a * c, b),
     ('from the left', 'Divide first, carry the fraction.', 'always', left),
     ('all in one fraction', 'Every × goes on top, every ÷ goes below, cross out, then multiply.', 'only × and ÷ in the line', top_bottom),
     ('times before divide', 'Do the × first because it "looks stronger".', 'never safe', lambda p, a, b, c: F(a, p.mul(b, c))))
race('M04', 'Divide, then times; the first divide comes out', lambda a, b, c: f'{a} ÷ {b} × {c}', m_dm2, lambda a, b, c: F(a * c, b),
     ('from the left', 'Divide first, then multiply.', 'always', left),
     ('all in one fraction', 'Every × on top, every ÷ below, cross out.', 'only × and ÷ in the line', top_bottom),
     ('times before divide', 'Do the × first because it "looks stronger".', 'never safe', lambda p, a, b, c: F(a, p.mul(b, c))))
# ---------- M05
def mk_mixed(r):
    d = pick(r, (2, 3, 6), (2, 4, 4), (3, 4, 12), (2, 5, 10), (3, 6, 4), (4, 5, 10)); f = []
    for lo, hi, x in ((3, 19, d[0]), (2, 14, d[1]), (1, 4, d[2])): f.append((r.randint(lo, hi), r.choice([k for k in range(1, x) if math.gcd(k, x) == 1]), x))
    return tuple(f)
mix = lambda t: f'{t[0]} {t[1]}/{t[2]}'
val = lambda t: t[0] + F(t[1], t[2])
def heavy(p, a, b, c):
    L = math.lcm(a[2], b[2], c[2]); p.look(); t = []
    for w, n, d in (a, b, c):
        x = p.add(p.mul(w, d), n); p.hold()
        if L != d: p.look(); x = p.mul(x, L // d)
        t.append(x)
    x = p.sub(p.add(t[0], t[1]), t[2]); p.hold(); p.div(x, L) if x % L == 0 else p.look(2); return F(x, L)
def apart(p, a, b, c):
    w = p.sub(p.add(a[0], b[0]), c[0]); p.hold(); L = math.lcm(a[2], b[2], c[2]); p.look(); t = []
    for _, n, d in (a, b, c):
        if L != d: p.look(); n = p.mul(n, L // d)
        t.append(n)
    x = p.sub(p.add(t[0], t[1]), t[2]); p.hold()
    if x < 0 or x >= L: p.look()
    return w + F(x, L)
def points(p, a, b, c):
    if any(d not in (2, 4, 5, 10) for _, _, d in (a, b, c)): return None
    p.look(3); v = [int(val(t) * 100) for t in (a, b, c)]; p.hold(); return F(p.sub(p.add(v[0], v[1]), v[2]), 100)
race('M05', 'Mixed numbers, plus and minus', lambda a, b, c: f'{mix(a)} + {mix(b)} − {mix(c)}', mk_mixed, lambda a, b, c: val(a) + val(b) - val(c),
     ('all top-heavy', 'Turn each into one fraction, same bottom, add, turn back.', 'always', heavy),
     ('whole parts apart', 'Whole numbers first, small parts after; borrow one if needed.', 'always for + and −, never for × and ÷', apart),
     ('as decimals', 'Write halves, quarters, fifths and tenths with a point.', 'bottoms are only 2, 4, 5 or 10', points))
def mk_mm(r):
    while 1:
        a, b = (r.randint(1, 9), r.randint(1, 8), r.randint(2, 9)), (r.randint(1, 9), r.randint(1, 8), r.randint(2, 9))
        if all(n < d and math.gcd(n, d) == 1 for _, n, d in (a, b)) and (val(a) * val(b)).denominator == 1: return a, b
def mm(p, a, b, first):
    x, y = (p.add(p.mul(t[0], t[2]), t[1]) for t in (a, b)); p.hold(2)
    if first:
        for n, d in ((x, b[2]), (y, a[2])):
            if math.gcd(n, d) > 1: p.s += 2
        g, h = math.gcd(x, b[2]), math.gcd(y, a[2]); u = p.mul(x // g, y // h); return F(u, (b[2] // g) * (a[2] // h))
    return p.div(p.mul(x, y), p.mul(a[2], b[2]))
def four(p, a, b):
    t = [p.mul(a[0], b[0])]
    for w, (_, n, d) in ((a[0], b), (b[0], a)): x = p.mul(w, n); t.append(F(x, d)); p.look(); p.hold()
    p.s += 2; t.append(F(a[1] * b[1], a[2] * b[2])); p.hold(); p.look(4); return sum(t)
race('M05', 'Mixed numbers multiplied', lambda a, b: f'{mix(a)} × {mix(b)}', mk_mm, lambda a, b: val(a) * val(b),
     ('multiply, then make small', 'Top-heavy, multiply tops and bottoms, divide at the end.', 'always', lambda p, a, b: mm(p, a, b, 0)),
     ('cross out first', 'Top-heavy, cross out top against bottom, only then multiply.', 'always', lambda p, a, b: mm(p, a, b, 1)),
     ('four small products', 'Whole × whole, whole × part, part × whole, part × part, and add.', 'always', four),
     ('whole × whole, part × part', 'Multiply the whole parts and the small parts, forget the cross.', 'never safe', lambda p, a, b: a[0] * b[0] + F(a[1] * b[1], a[2] * b[2])))
# ---------- M06
def sq_split(p, n): t, u = divmod(n, 10); x = p.mul(t, t) * 100; y = p.mul(2 * t, u) * 10; p.look(); p.hold(); z = p.mul(u, u); return p.add(p.add(x, y), z)
def sq_round(p, n): t = round(n / 10) * 10; d = abs(n - t); o = 2 * n - t; p.look(2); x = p.mul(o, t); return p.add(x, d * d) if d < 2 else (p.hold(), p.add(x, p.mul(d, d)))[1]
def sq50(p, n):
    d = n - 50
    if abs(d) > 19: return None
    p.look(); h = (p.add if d >= 0 else p.sub)(25, abs(d)); x = p.mul(d, d); return p.add(h * 100, abs(x)) if x > 99 else h * 100 + abs(x)
def sq100(p, n):
    d = 100 - n
    if not 0 < d < 21: return None
    p.look(); h = p.sub(n, d); x = p.mul(d, d); return p.add(h * 100, x) if x > 99 else h * 100 + x
def sq5(p, n): return None if n % 10 != 5 else (p.look(), p.mul(n // 10, n // 10 + 1) * 100 + 25)[1]
race('M06', 'Square of a number from 31 to 99', lambda n: f'{n}²', lambda r: (r.randint(31, 99),), lambda n: n * n,
     ('school way', 'The number times itself in two rows.', 'always', lambda p, n: (p.copy(n, n), p.mul(n, n))[1]), ('tens, double cross, ones', 'Square the tens, twice tens × ones, square the ones.', 'always', sq_split),
     ('to the full ten and back', 'One step to the full ten, the same step the other way; multiply; add the step squared. 47²: 50 × 44 + 9.', 'always', sq_round),
     ('from 50', '25 plus or minus the distance from 50 are the hundreds; behind it the distance squared.', '31 to 69', sq50),
     ('from 100', 'The number less its gap are the hundreds; behind it the gap squared.', '80 to 99', sq100), ('ends in 5', 'The ten times the next ten, then 25.', 'last digit 5', sq5))
def factors(p, n, e):
    x = n; cnt = {}; q = 2
    while x > 1:
        while x % q == 0: p.div(x, q) if q < 21 else p.look(2); x //= q; cnt[q] = cnt.get(q, 0) + 1
        if x > 1: p.look(); q += 1 if q == 2 else 2; 
        if q * q > x > 1 and x not in cnt: p.look(2); cnt[x] = cnt.get(x, 0) + 1; x = 1
    v = 1; p.hold()
    for k, m in cnt.items(): v = p.mul(v, k ** (m // e))
    return v
def longdiv(p, n):
    h, l = divmod(n, 100); t = math.isqrt(h); p.look(); rem = p.sub(h, t * t) * 100 + l; p.hold(); p.look(2); u = math.isqrt(n) - 10 * t; p.mul(20 * t + u, u); p.look(); return 10 * t + u
def two_tens(p, n):
    t = math.isqrt(n // 100); l = n % 10; p.look(2)
    if l == 0: return 10 * t
    if l == 5: return 10 * t + 5
    lo = {1: 1, 4: 2, 9: 3, 6: 4}[l]; m = p.mul(t, t + 1) * 100 + 25; p.look(); return 10 * t + (lo if n < m else 10 - lo)
race('M06', 'Square root of a perfect square of four digits', lambda n: f'√{n:,}', lambda r: (r.randint(32, 99) ** 2,), math.isqrt,
     ('prime factors', 'Break it into primes, take one of each pair.', 'always', lambda p, n: factors(p, n, 2)), ('long division', 'The school way for roots, two digits at a time.', 'always', longdiv),
     ('two tens, last digit, middle five', 'Which two tens is it between? The last digit leaves two numbers. The square of the middle five decides.', 'it is a perfect square', two_tens),
     ('last digit only', 'Take the first number whose last digit fits.', 'never safe', lambda p, n: (p.look(2), 10 * math.isqrt(n // 100) + {0: 0, 1: 1, 4: 2, 9: 3, 6: 4, 5: 5}[n % 10])[1]))
def cbrt(n): return round(n ** (1 / 3))
race('M06', 'Cube root of a perfect cube', lambda n: f'∛{n:,}', lambda r: (r.randint(16, 99) ** 3,), cbrt,
     ('prime factors', 'Break it into primes, take one of each three.', 'always', lambda p, n: factors(p, n, 3)),
     ('last digit and the front', 'The last digit of the cube gives the last digit (2 and 8 swap, 3 and 7 swap). Cover three digits; the rest gives the tens.', 'it is a perfect cube', lambda p, n: (p.look(3), 10 * max(k for k in range(1, 10) if k ** 3 <= n // 1000) + n ** 3 % 10 if False else 10 * max(k for k in range(1, 10) if k ** 3 <= n // 1000) + {2: 8, 8: 2, 3: 7, 7: 3}.get(n % 10, n % 10))[1]))
race('M06', 'Square minus square', lambda a, b: f'{a}² − {b}²', lambda r: (lambda b: (b + r.randint(2, 15), b))(r.randint(12, 80)), lambda a, b: a * a - b * b,
     ('two squares', 'Find both squares, take away.', 'always', lambda p, a, b: (lambda f: p.sub(f(p, a), (p.hold(), f(p, b))[1]))(lambda q, n: q.mul(n, n) if n <= 30 else sq_round(q, n))),
     ('gap times sum', 'The gap of the two numbers times their sum.', 'always', lambda p, a, b: p.mul(p.sub(a, b), (p.hold(), p.add(a, b))[1])),
     ('gap squared', 'Take away first, then square.', 'never safe', lambda p, a, b: p.mul(p.sub(a, b), a - b)))
# ---------- M07
def mk_pow(r):
    while 1:
        b = pick(r, 2, 3, 5); k = {2: (1, 2, 3, 4, 5), 3: (1, 2, 3), 5: (1, 2)}[b]; t = [(r.choice(k), r.randint(2, 5)) for _ in range(3)]; e = t[0][0] * t[0][1] + t[1][0] * t[1][1] - t[2][0] * t[2][1]
        if 1 <= e <= {2: 10, 3: 5, 5: 4}[b] and max(x * y for x, y in t) <= 15: return b, *t
def pow_all(p, b, x, y, z):
    v = []
    for k, n in (x, y, z):
        q = b ** k; c = q
        for _ in range(n - 1): c = p.mul(c, q)
        p.hold(); v.append(c)
    return p.div(p.mul(v[0], v[1]), v[2])
def pow_one(p, b, x, y, z):
    e = []
    for k, n in (x, y, z):
        if k > 1: p.look(); p.mul(k, n)
        e.append(k * n)
    p.hold(); return b ** p.sub(p.add(e[0], e[1]), e[2]) if (p.look() or 1) else 0
def pow_cancel(p, b, x, y, z):
    p.look(); e = 0
    for s, (k, n) in ((1, x), (1, y), (-1, z)): p.look(); e += s * k * n
    return b ** e
race('M07', 'Powers of one family: 4³ × 2⁵ ÷ 8²', lambda b, x, y, z: f'{b ** x[0]}^{x[1]} × {b ** y[0]}^{y[1]} ÷ {b ** z[0]}^{z[1]}', mk_pow, lambda b, x, y, z: F(b) ** (x[0] * x[1] + y[0] * y[1] - z[0] * z[1]),
     ('work out every power', 'Three big numbers, multiply, divide.', 'always', pow_all), ('one base, small numbers only', 'Write all with the same base; then only add and take away the small numbers on top.', 'all bases are powers of one number', pow_one),
     ('add the small numbers, bases as they are', 'Forget that 4 is 2².', 'never safe', lambda p, b, x, y, z: F(b) ** (x[1] + y[1] - z[1])))
# ---------- M08
def mk_near(r):
    q, n, a, b = pick(r, 15, 20, 25, 35, 40, 50, 60, 75), r.randint(12, 90) * 10, r.randint(6, 29), r.randint(5, 19); j = lambda x, k: F(round(x * 100) + pick(r, -1, 1) * r.randint(1, k), 100); return j(q, 4), j(n, 90), j(a, 4), j(b, 4), F(q * n, 100) + a * b, r.randint(0, 4)
def near_opts(v, k): g = max(F(5), F(int(v) // 12)); return [v + (i - k) * g for i in range(5)]
def near_pick(x, v, k): o = near_opts(v, k); return min(range(5), key=lambda i: abs(o[i] - x))
def near_exact(p, q, n, a, b, v, k): p.copy(int(q * 100), int(n * 100), int(a * 100), int(b * 100)); p.mul(int(q * 100), int(n * 100)); p.hold(); p.mul(int(a * 100), int(b * 100)); p.hold(); p.add(int(q * n), int(a * b)); return near_pick(q * n / 100 + a * b, v, k)
def near_soft(p, q, n, a, b, v, k): q, n, a, b = round(q), round(float(n) / 10) * 10, round(a), round(b); p.look(4); x = p.mul(q, n) / 100; p.hold(); y = p.mul(a, b); p.look(); p.add(int(x), y); return near_pick(x + y, v, k)
def near_rough(p, q, n, a, b, v, k):
    f = lambda x: round(float(x) / 10 ** (len(str(int(x))) - 1)) * 10 ** (len(str(int(x))) - 1); q, n, a, b = map(f, (q, n, a, b)); p.look(4); x = p.mul(q, n) / 100; p.hold(); y = p.mul(a, b); p.add(int(x), y); return near_pick(x + y, v, k)
race('M08', 'Nearly: a per cent and a product with ugly decimals', lambda q, n, a, b, v, k: f'{float(q):.2f}% of {float(n):.2f} + {float(a):.2f} × {float(b):.2f}', mk_near, lambda q, n, a, b, v, k: near_pick(q * n / 100 + a * b, v, k),
     ('exact sum', 'Every decimal kept.', 'always', near_exact), ('to the nearest easy whole number', 'Drop the small decimals: 24.97 is 25. Then an exact sum with easy numbers.', 'the decimals are small against the gap of the options', near_soft),
     ('one digit only', '36 becomes 40, 14 becomes 10.', 'never safe unless the options lie far apart', near_rough))
# ---------- M09 and M10: how to find the rule
PR = [q for q in range(2, 120) if all(q % d for d in range(2, q))]
def mk_gap(r):
    t = r.randint(0, 4); s = [r.randint(3, 40)]
    if t == 0: a, d = r.randint(3, 12), r.randint(2, 9); g = [a + d * i for i in range(5)]
    elif t == 1: q = r.randint(1, 7); g = [(i + q) ** 2 for i in range(5)]
    elif t == 2: q = r.randint(1, 3); g = [(i + q) ** 3 for i in range(5)]
    elif t == 3: a, d, e = r.randint(2, 9), r.randint(2, 6), r.randint(1, 4); g = [a + d * i + e * i * (i - 1) // 2 for i in range(5)]
    else: q = r.randint(0, 6); g = PR[q:q + 5]
    for x in g: s.append(s[-1] + x)
    return tuple(s),
def mk_times(r):
    while 1:
        t = r.randint(0, 3); s = [F(r.randint(2, 9))]
        if t == 0: m = [1 + i for i in range(5)]; e = pick(r, 0, 1); c0 = r.randint(1, 4); c = [c0 + e * i for i in range(5)]
        elif t == 1: m = [F(i + 1, 2) for i in range(5)]; c = [0] * 5; s = [F(8 * r.randint(4, 15))]
        elif t == 3: m = [pick(r, 2, 3)] * 5; c = [-r.randint(1, 5)] * 5; s = [F(r.randint(4, 9))]
        else: m = [pick(r, 2, 3)] * 5; c0 = r.randint(-3, 5); c = [c0 + i for i in range(5)]
        for a, b in zip(m, c): s.append(s[-1] * a + b)
        if len(set(s)) > 2 and all(x.denominator == 1 and x > 0 for x in s): return tuple(map(int, s)),
def known(g):                     # is there a pattern in this row? returns the next one
    d = [b - a for a, b in zip(g, g[1:])]
    if len(set(d)) == 1: return g[-1] + d[0]
    for e in (2, 3):
        q = [round(abs(x) ** (1 / e)) for x in g]
        if all(a ** e == b for a, b in zip(q, g)) and len({y - x for x, y in zip(q, q[1:])}) == 1 and q[1] - q[0] == 1: return (q[-1] + 1) ** e
    if g[0] in PR and g == PR[PR.index(g[0]):][:len(g)]: return PR[PR.index(g[0]) + len(g)]
def by_gaps(p, s):
    g = [b - a for a, b in zip(s, s[1:])]
    for a, b in zip(s, s[1:]): p.sub(max(a, b), min(a, b))
    p.hold(); p.look(); v = known(g)
    if v is not None: p.add(s[-1], v); return s[-1] + v
    h = [b - a for a, b in zip(g, g[1:])]
    for a, b in zip(g, g[1:]): p.sub(max(abs(a), abs(b)), min(abs(a), abs(b)))
    p.hold(); p.look(); k = {y - x for x, y in zip(h, h[1:])}
    if len(k) == 1 and min(g) > 0 and len(h) > 2: v = g[-1] + h[-1] + k.pop(); p.look(); p.add(s[-1], v); return s[-1] + v
def by_times(p, s):                # from the two biggest: multiplier, rest; then walk back
    n = len(s) - 1
    for a in range(1, 9):
        for d in (0, 1, 2):
            m = [F(a, 2) + F(d * i, 2) for i in range(n + 1)]; c = [s[i + 1] - s[i] * m[i] for i in range(n)]; e = {y - x for x, y in zip(c, c[1:])}
            if len(e) == 1 and max(map(abs, c)) <= 12 and (d or a > 2): 
                for i in range(n): p.look(); q = p.mul(s[i], int(2 * m[i])) if m[i].denominator > 1 else p.mul(s[i], int(m[i])); p.look()
                p.hold(); p.add(int(s[-1] * m[n]), int(c[-1])); p.mul(s[-1], int(2 * m[n])); return s[-1] * m[n] + c[-1] + e.pop()
    p.look(4); p.mul(s[-2], 2); p.hold(); p.mul(s[-3], 2); return None        # two tries that lead nowhere
def order(*f):
    def go(p, s):
        for x in f:
            v = x(p, s)
            if v is not None: return v
    return go
def size_first(cut):
    def go(p, s): p.look(); big = s[-1] >= cut * s[-2] or any(b < a for a, b in zip(s, s[1:])); return order(*((by_times, by_gaps) if big else (by_gaps, by_times)))(p, s)
    return go
five = lambda f: lambda p, s: f(p, s[:5])
race('M09', 'Number series, you do not know which sort', lambda s: ', '.join(map(str, s[:5])) + ', ?', lambda r: pick(r, mk_gap, mk_times)(r), lambda s: s[5],
     ('always gaps first', 'Write the gaps; if nothing shows, try multiplying.', 'always', five(order(by_gaps, by_times))), ('always multiplying first', 'Try multiplying; if nothing shows, write the gaps.', 'always', five(order(by_times, by_gaps))),
     ('look at the size first', 'Is the last number about double the one before (1.8 times or more), or does the row fall? Then multiplying. Otherwise gaps.', 'always', five(size_first(1.8))))
def guess(s, i): x, y = s[i], s[i + 1]; q = F(y, x); return F(math.floor(q * 2), 2) if q < 2 else F(math.floor(q))
def true_m(s):
    n = 4
    for a in range(1, 9):
        for d in (0, 1, 2):
            m = [F(a, 2) + F(d * i, 2) for i in range(n)]; c = [s[i + 1] - s[i] * m[i] for i in range(n)]
            if len({y - x for x, y in zip(c, c[1:])}) == 1 and (d or a > 2): return m
def mk_t2(r):
    while 1:
        s, = mk_times(r)
        if true_m(s): return s,
def near2(s, i): q = F(s[i + 1], s[i]); return {guess(s, i), guess(s, i) + (F(1, 2) if q < 2 else 1)}     # the multiplier below and the one above
race('M10', 'Which pair shows the multiplier?', lambda s: ', '.join(map(str, s[:5])) + ', ?', mk_t2, lambda s: 1,
     ('the first two numbers', 'Divide the second by the first; the multiplier just below or just above.', 'not safe: many rules fit small numbers', lambda p, s: (p.look(2), int(true_m(s)[0] in near2(s, 0)))[1]),
     ('the two biggest numbers', 'Divide the last by the one before. The multiplier is the one just below (something was added) or just above (something was taken away).', 'try both on one more pair', lambda p, s: (p.look(2), int(true_m(s)[3] in near2(s, 3)))[1]))
# ---------- M12
def mk_eq(r):
    f = lambda: (r.choice([-1, 1]) * r.randint(1, 12), r.choice([-1, 1]) * r.randint(1, 12)); return f(), f()
def verdict(x, y):
    a, b = min(x), max(x); c, d = min(y), max(y)
    return '>' if a > d else '<' if b < c else '≥' if a == d and not (b == c) else '≤' if b == c and not (a == d) else '='
def eq_txt(e, z): s, q = -(e[0] + e[1]), e[0] * e[1]; return f'{z}² ' + (f'{"+" if s > 0 else "−"} {abs(s) if abs(s) > 1 else ""}{z} ' if s else '') + f'{"+" if q > 0 else "−"} {abs(q)} = 0'
def formula(p, x, y):
    for a, b in (x, y): s, q = a + b, a * b; p.mul(s, s); p.mul(4, abs(q)); (p.add if q < 0 else p.sub)(s * s, abs(4 * q)); p.look(); p.hold(); p.add(abs(s), abs(a - b)); p.sub(max(abs(s), abs(a - b)), min(abs(s), abs(a - b))); p.look(2); p.hold()
    p.look(2); return verdict(x, y)
def fac(p, e):                     # sees only sum and product; tries the pairs 1 x q, 2 x q/2 ... and sets the signs
    S, Q = e[0] + e[1], e[0] * e[1]; q = abs(Q)
    for k in range(1, q + 1):
        if q % k: continue
        p.look(); m = q // k
        if (k + m if Q > 0 else abs(m - k)) == abs(S): break
    p.look(); p.hold(); big, small = max(k, m), min(k, m); g = -1 if S < 0 else 1
    return (g * big, g * small) if Q > 0 else (g * big, -g * small)
def factor_both(p, x, y): x = fac(p, x); p.look(); y = fac(p, y); p.look(3); return verdict(x, y)
def signs(p, x, y):
    k = lambda e: '±' if e[0] * e[1] < 0 else '+' if e[0] + e[1] > 0 else '−'; a, b = k(x), k(y); p.look(2)
    if a == b == '±': return '='
    if a == '+' and b == '−': return '>'
    if a == '−' and b == '+': return '<'
    x = fac(p, x); y = fac(p, y); p.look(2); return verdict(x, y)
race('M12', 'Two equations, compare x and y', lambda x, y: f'{eq_txt(x, "x")} ;  {eq_txt(y, "y")}', mk_eq, verdict,
     ('the formula', 'Under the root, root, two answers, twice.', 'always', formula), ('factor both', 'Two numbers with the right product and sum, twice, then compare.', 'whole-number roots', factor_both),
     ('signs first', 'Look only at the signs. Last sign minus in both: cannot be said, stop. One all plus, one all minus: done, stop. Otherwise factor.', 'always for the look; then whole-number roots', signs),
     ('compare the bigger roots only', 'Take the bigger root of each.', 'never safe', lambda p, x, y: (fac(p, x), fac(p, y), p.look(), '>' if max(x) > max(y) else '<' if max(x) < max(y) else '=')[3]))
def mk_lead(r):
    while 1:
        a, c = r.randint(2, 4), 1; u, v = r.randint(1, 9), r.randint(1, 7)
        if math.gcd(a, u) == 1: sg = pick(r, 1, -1); return a, sg * u, sg * v            # roots u/a and v
def lead_abc(p, a, u, v): b, c = a * abs(v) + abs(u), abs(u * v); p.mul(b, b); p.mul(4, a * c); p.sub(b * b, 4 * a * c); p.look(); p.hold(); s = abs(a * abs(v) - abs(u)); p.add(b, s); p.sub(b, s); p.div(b + s, 2 * a) if (b + s) % (2 * a) == 0 else p.look(2); p.div(b - s, 2 * a) if (b - s) % (2 * a) == 0 else p.look(2); p.hold(); return tuple(sorted((F(u, a), F(v))))
def lead_fac(p, a, u, v): b, c = a * v + u, u * v; p.mul(a, c); return fac(p, (lambda d: ((b + d) // 2, (b - d) // 2))(math.isqrt(b * b - 4 * a * c)))
race('M12', 'A number before x²', lambda a, u, v: f'{a}x² {"−" if u > 0 else "+"} {a * abs(v) + abs(u)}x + {u * v} = 0', mk_lead, lambda a, u, v: tuple(sorted((F(u, a), F(v)))),
     ('the formula', 'Under the root, root, two answers.', 'always', lead_abc),
     ('split the middle, take out twice', 'Write four terms, take out a factor twice, read two brackets.', 'whole-number factors', lambda p, a, u, v: (p.hold(2), p.look(6), tuple(sorted(F(k, a) for k in lead_fac(p, a, u, v))))[2]),
     ('first × last, then divide', 'Multiply first and last number, find the two numbers, turn the sign, divide both by the first number.', 'whole-number factors', lambda p, a, u, v: (p.look(3), tuple(sorted(F(k, a) for k in lead_fac(p, a, u, v))))[1]),
     ('forget to divide', 'Stop after finding the two numbers.', 'never safe', lambda p, a, u, v: tuple(sorted(map(F, lead_fac(p, a, u, v))))))

def run():
    out = []
    for R in RACE:
        r = random.Random('race-' + R['name']); Q = [R['make'](r) for _ in range(N)]; T = [R['truth'](*q) for q in Q]; rows = []
        for name, how, when, f in R['methods']:
            used = wrong = 0; P = [None] * N; bad = None
            for i, q in enumerate(Q):
                p = Pen(); v = f(p, *q)
                if v is None: continue
                used += 1
                if v != T[i]: wrong += 1; bad = bad or R['show'](*q)
                P[i] = p
            avg = lambda c, h, w=.5: sum(p.cost(c, h, w) for p in P if p) / max(used, 1)
            rows.append(dict(name=name, how=how, when=when, cover=used / N, wrong=wrong, effort=round(avg(1, 1), 1), right=1 - wrong / max(used, 1), P=P, bad=bad))
        ok = [x for x in rows if not x['wrong'] and x['cover'] == 1]; W = []
        for c, h, w in ((1, 1, .5), (.5, 1, .5), (2, 1, .5), (1, .5, .5), (1, 2, .5), (1, 1, .25), (1, 1, 1), (.5, .5, .25), (2, 2, 1)):
            W.append(min(ok or [min(rows, key=lambda x: x['wrong'])], key=lambda x: sum(p.cost(c, h, w) for p in x['P']))['name'])
        for x in rows:                                    # a special method against the winner, on the same questions
            if not x['wrong'] and x['cover'] < 1:
                i = [k for k in range(N) if x['P'][k]]; w = next(y for y in rows if y['name'] == W[0]); x['there'] = round(sum(w['P'][k].cost() for k in i) / max(len(i), 1), 1)
        for x in rows: x.pop('P')
        out.append(dict(cls=R['cls'], name=R['name'], example=R['show'](*Q[0]), answer=str(T[0]), winner=W[0], firm=len(set(W)) == 1, second=sorted(set(W) - {W[0]}), rows=rows))
    return out
if __name__ == '__main__':
    res = run()
    for t in res:
        print(f"\n{t['cls']} {t['name']}   e.g. {t['example']} → {t['answer']}\n   WINNER: {t['winner']}" + ('' if t['firm'] else f"  (close: {', '.join(t['second'])})"))
        for x in t['rows']: print(f"   {x['effort']:6.1f}  {x['cover']:4.0%}  wrong {x['wrong']:3d}  {x['name']}" + (f"  (winner there {x['there']})" if 'there' in x else '') + (f"   e.g. {x['bad']}" if x['bad'] else ''))
    if len(sys.argv) > 1: json.dump(res, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
