# Read by bankjobs_questions2.py. Reasoning: a maker builds the picture, the solver reads only the printed clues and tries every arrangement.
import itertools as I
P, NM, NUM, ORD = Q.P, 'ABCDEFGHJKLMNPQRSTUV', Q.NUM, Q.ORD
o_ = lambda x: f'{x}{"th" if x % 100 in (11, 12, 13) else {1: "st", 2: "nd", 3: "rd"}.get(x % 10, "th")}'
five = lambda ans, pool, r: sorted([ans] + r.sample([x for x in pool if x != ans], 4))
def num5(v, r, lo=0, hi=99): a = r.randint(max(lo, v - 4), min(v, hi - 4)); return [str(a + i) for i in range(5)]
ask5 = lambda q, ans, opts, work, sec=35, slips=None: dict(q=q, options=[str(x) for x in opts], answer=[str(x) for x in opts].index(str(ans)), work=work, slips={str(k): w for k, w in (slips or {}).items() if str(k) in map(str, opts) and str(k) != str(ans)}, seconds=sec)
join = lambda L: ', '.join(L[:-1]) + ' and ' + L[-1]
# ---------- puzzles. A clue is a pattern and a test on the arrangement d (name -> place). The solver finds the pattern again from the words.
rx = lambda p: re.compile(re.sub(r'\\\{(\w)\\\}', lambda m: f'(?P<{m[1]}>\\w+)', re.escape(p)) + r'\Z')
class Puzzle:
    def __init__(s, cls, lvl, n, head, every, clues, asks, final, rare=(), need=None, ask=4, sec=40):
        s.cls, s.n, s.head, s.every, s.asks, s.final, s.rare, s.ask, s.sec, s.need = cls, n, head, every, [(rx(a), a, b, c) for a, b, c in asks], final, rare, ask, sec, need
        s.clues = [(rx(a), a, *b) for a, *b in clues]; special(cls, lvl, s.solve)(s.make)
    def read(s, c, X):
        for p, a, gen, test in s.clues:
            m = p.match(c)
            if m: g = m.groupdict(); return lambda d: test(d, V(g), X)
        raise ValueError(c)
    def solve(s, q):
        h, *cs = q['set'].split('\n'); X = s.head(None, h); fs = [s.read(c, X) for c in cs]; sol = [d for d in s.every(X) if all(f(d) for f in fs)]; assert len(sol) == 1, len(sol); return str(s.answer(q['q'], sol[0], X))
    def answer(s, q, d, X):
        for p, a, f, pool in s.asks:
            m = p.match(q)
            if m: return f(d, V(m.groupdict()), X)
        raise ValueError(q)
    def make(s, r):
        X, h = s.head(r, None); ev = list(s.every(X)); d = r.choice(ev); left, cs = ev, []
        for _ in range(160):
            if len(left) == 1: break
            p, a, gen, test = r.choice(s.clues)
            g = gen(d, X, r)
            if not g: continue
            c_ = a.format(**g)
            if c_ in cs: continue
            f = s.read(c_, X)
            if not f(d): continue
            if any(a.startswith(z) for z in s.rare) and (sum(c_.split()[1:3] == y.split()[1:3] for y in cs) or r.random() < .7): continue
            new = [x for x in left if f(x)]
            if len(new) < len(left): cs.append(c_); left = new
        if len(left) != 1: return
        for c_ in cs[:]:
            fs = [s.read(x, X) for x in cs if x != c_]
            if sum(all(f(x) for f in fs) for x in ev) == 1: cs.remove(c_)
        if not 4 <= len(cs) <= 8: return
        r.shuffle(cs); st = '\n'.join([h] + cs); fs = {c_: s.read(c_, X) for c_ in cs}; out = []; A = s.asks * 4; B = A[:len(s.asks)]; r.shuffle(B); A = B * 4
        for p, a, f, pool in A:
            if len(out) == s.ask: break
            N = X['names']; x, y = r.sample(N, 2); q = a.format(a=x, b=y, f=r.choice(X.get('things', ['-'])), k=r.choice(X.get('places', ['-'])))
            try: v = f(d, V(p.match(q).groupdict()), X)
            except (KeyError, ValueError, IndexError, AttributeError, StopIteration): continue
            if v is None or any(q == z['q'] for z in out) or any(str(v) == z['options'][z['answer']] for z in out): continue
            if any(len({str(s.safe(f, z, p, q, X)) for z in ev if fs[c_](z)}) == 1 for c_ in cs): continue
            po = pool(X, v, r, q)
            if not po or len(set(map(str, po))) != 5: continue
            out.append(dict(ask5(q, v, po, s.final(d, X), s.sec), set=st))
        return out if len(out) == s.ask else None
    def safe(s, f, z, p, q, X):
        try: return f(z, V(p.match(q).groupdict()), X)
        except (KeyError, ValueError, IndexError, AttributeError, StopIteration): return None
who = lambda X, v, r, q: (lambda L: five(v, L, r) if len(L) > 4 or (len(L) == 4 and v not in L) else None)([x for x in X['names'] if x == v or not re.search(rf'\b{x}\b', re.sub(r'^Who|^Which', '', q))])
cnt = lambda X, v, r, q: num5(v, r, 0, 12)
at = lambda d, p, K: next(x for x in K if d[x] == p)
two = lambda d, X, r: dict(zip('ab', r.sample(X['names'], 2)))
PL = lambda k, a, b: f'{NUM[k].capitalize()} {a if k == 1 else b}'
btw = lambda d, X, r: (lambda g: dict(g, k=NUM[abs(d[g['a']] - d[g['b']]) - 1].capitalize()) if abs(d[g['a']] - d[g['b']]) > 2 else None)(two(d, X, r))
btw1 = lambda d, X, r: (lambda g: g if abs(d[g['a']] - d[g['b']]) == 2 else None)(two(d, X, r))
bt = lambda d, g, X: abs(d[g.a] - d[g.b]) - 1 == (NUM.index(g.k.lower()) if 'k' in g else 1)
def perms(X): n = len(X['names']); return [dict(zip(X['names'], p)) for p in I.permutations(range(1, n + 1))]
def heads(text, n, **kw):
    def h(r, line):
        if line is None: N = sorted(r.sample(NM, n)); return dict(names=N, **kw), text.format(L=join(N))
        return dict(names=re.findall(r'\b([A-Z])\b', line), **kw)
    return h
# floors, rows, round tables: the three of the first file, more sets
for c0, l0 in (('R01', 2), ('R09', 2), ('R11', 2)):
    special(c0, l0, lambda q, c0=c0: str(Q.solve_set(c0, q['set'], q['q'])))(lambda r, c0=c0: Q.puzzle(c0, r))
# ---------- R05 boxes
Puzzle('R05', 2, 7, heads('Seven boxes, {L}, stand in one stack.', 7), perms, [
    ('Box {a} is just above box {b}.', two, lambda d, g, X: d[g.a] == d[g.b] + 1), ('Box {a} is somewhere above box {b}.', two, lambda d, g, X: d[g.a] > d[g.b]),
    ('{k} boxes are between box {a} and box {b}.', btw, bt), ('One box is between box {a} and box {b}.', btw1, bt), ('Box {a} is neither at the top nor at the bottom.', two, lambda d, g, X: 1 < d[g.a] < 7),
    ('As many boxes are above box {a} as below box {b}.', two, lambda d, g, X: 7 - d[g.a] == d[g.b] - 1), ('Box {a} does not touch box {b}.', two, lambda d, g, X: abs(d[g.a] - d[g.b]) != 1)],
    [('Which box is at the top?', lambda d, g, X: at(d, 7, X['names']), who), ('Which box is at the bottom?', lambda d, g, X: at(d, 1, X['names']), who), ('Which box is just above box {a}?', lambda d, g, X: at(d, d[g.a] + 1, X['names']) if d[g.a] < 7 else None, who), ('Which box is just below box {a}?', lambda d, g, X: at(d, d[g.a] - 1, X['names']) if d[g.a] > 1 else None, who), ('How many boxes are between box {a} and box {b}?', lambda d, g, X: abs(d[g.a] - d[g.b]) - 1, cnt), ('How many boxes are above box {a}?', lambda d, g, X: 7 - d[g.a], cnt)],
    lambda d, X: 'from the bottom: ' + ' '.join(sorted(d, key=d.get)))
# ---------- R06 days, one of them free
WD = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
def days_h(r, line):
    if line is None: N = sorted(r.sample(NM, 6)); f = r.randint(2, 6); return dict(names=N, free=f, places=WD), f'Six people, {join(N)}, come to an office on different days of one week, Monday to Sunday. Nobody comes on {WD[f - 1]}.'
    return dict(names=re.findall(r'\b([A-Z])\b', line), free=WD.index(re.search(r'on (\w+)\.$', line)[1]) + 1)
def days_e(X): return [dict(zip(X['names'], p)) for p in I.permutations([x for x in range(1, 8) if x != X['free']])]
ppl = lambda d, g, X: sum(min(d[g.a], d[g.b]) < z < max(d[g.a], d[g.b]) for z in d.values())
dayp = lambda X, v, r, q: sorted(five(v, [x for i, x in enumerate(WD, 1) if i != X['free']], r), key=WD.index)
Puzzle('R06', 2, 6, days_h, days_e, [
    ('{a} comes on {k}.', lambda d, X, r: (lambda a: dict(a=a, k=WD[d[a] - 1]))(r.choice(X['names'])) if r.random() < .25 else None, lambda d, g, X: d[g.a] == WD.index(g.k) + 1), ('{a} comes the day before {b}.', two, lambda d, g, X: d[g.a] == d[g.b] - 1), ('{a} comes some time before {b}.', two, lambda d, g, X: d[g.a] < d[g.b]),
    ('{k} people come between {a} and {b}.', lambda d, X, r: (lambda g: dict(g, k=NUM[ppl(d, V(g), X)].capitalize()) if ppl(d, V(g), X) > 1 else None)(two(d, X, r)), lambda d, g, X: ppl(d, g, X) == NUM.index(g.k.lower())), ('{k} days lie between the day of {a} and the day of {b}.', btw, bt), ('{a} comes neither on Monday nor on Sunday.', two, lambda d, g, X: 1 < d[g.a] < 7), ('{a} comes after the free day.', two, lambda d, g, X: d[g.a] > X['free'])],
    [('On which day does {a} come?', lambda d, g, X: WD[d[g.a] - 1], dayp), ('Who comes on {k}?', lambda d, g, X: at(d, WD.index(g.k) + 1, X['names']) if g.k in WD else None, who), ('Who comes last in the week?', lambda d, g, X: max(d, key=d.get), who), ('Who comes first in the week?', lambda d, g, X: min(d, key=d.get), who), ('How many people come between {a} and {b}?', lambda d, g, X: ppl(d, g, X), cnt), ('How many people come after {a}?', lambda d, g, X: sum(z > d[g.a] for z in d.values()), cnt)],
    lambda d, X: 'from Monday: ' + ' '.join(next((x for x in d if d[x] == i), '–') for i in range(1, 8)))
# ---------- R07 months and dates
MO = {'January': 31, 'March': 31, 'April': 30, 'May': 31, 'June': 30, 'July': 31, 'August': 31, 'September': 30, 'October': 31, 'November': 30, 'December': 31}
def mon_h(r, line):
    if line is None:
        N = sorted(r.sample(NM, 6)); m = sorted(r.sample(list(MO), 3), key=list(MO).index); a = r.randint(3, 14); b = r.randint(16, 28); return dict(names=N, m=m, dt=[a, b], places=[f'{z} {y}' for y in m for z in (a, b)]) if len({MO[x] for x in m}) == 2 else mon_h(r, None)[0], f'' if len({MO[x] for x in m}) != 2 else f'Six people, {join(N)}, have a birthday on the {o_(a)} or the {o_(b)} of {m[0]}, {m[1]} or {m[2]}, each on a different date.'
    m = [x for x in MO if x in line]; a, b = map(int, re.findall(r'(\d+)(?:st|nd|rd|th)', line)); return dict(names=re.findall(r'\b([A-Z])\b', line), m=m, dt=[a, b], places=[f'{z} {y}' for y in m for z in (a, b)])
def mon_head(r, line):
    while True:
        z = mon_h(r, line)
        if line is not None or z[1]: return z
mth = lambda d, x, X: X['m'][(d[x] - 1) // 2]
Puzzle('R07', 2, 6, mon_head, perms, [
    ('{a} has a birthday in a month with {k} days.', lambda d, X, r: (lambda a: dict(a=a, k=MO[mth(d, a, X)]))(r.choice(X['names'])), lambda d, g, X: MO[mth(d, g.a, X)] == int(g.k)), ('{a} and {b} have a birthday in the same month.', two, lambda d, g, X: mth(d, g.a, X) == mth(d, g.b, X)), ('{a} comes just before {b}.', two, lambda d, g, X: d[g.a] == d[g.b] - 1), ('{a} comes some time before {b}.', two, lambda d, g, X: d[g.a] < d[g.b]),
    ('{k} people come between {a} and {b}.', btw, bt), ('One person comes between {a} and {b}.', btw1, bt), ('The birthday of {a} is in {k}.', lambda d, X, r: (lambda a: dict(a=a, k=mth(d, a, X)))(r.choice(X['names'])) if r.random() < .4 else None, lambda d, g, X: mth(d, g.a, X) == g.k), ('{a} and {b} have a birthday on the same date of different months.', two, lambda d, g, X: (d[g.a] - d[g.b]) % 2 == 0)],
    [('When is the birthday of {a}?', lambda d, g, X: X['places'][d[g.a] - 1], lambda X, v, r, q: sorted(five(v, X['places'], r), key=X['places'].index)), ('Who has the first birthday of the six?', lambda d, g, X: at(d, 1, X['names']), who), ('Who has the last birthday of the six?', lambda d, g, X: at(d, 6, X['names']), who), ('How many people come after {a}?', lambda d, g, X: 6 - d[g.a], cnt), ('Who comes just after {a}?', lambda d, g, X: at(d, d[g.a] + 1, X['names']) if d[g.a] < 6 else None, who), ('Who has a birthday in the same month as {a}?', lambda d, g, X: at(d, d[g.a] + (1 if d[g.a] % 2 else -1), X['names']), who)],
    lambda d, X: 'in order: ' + ' '.join(f'{x} {X["places"][d[x] - 1]},' for x in sorted(d, key=d.get)).rstrip(','))
# ---------- R03 floors with a second fact
FRU = ['apple', 'mango', 'grape', 'fig', 'guava', 'papaya', 'plum']
def fl_h(r, line):
    if line is None: N = sorted(r.sample(NM, 5)); T = sorted(r.sample(FRU, 5)); return dict(names=N, things=T), f'Five people, {join(N)}, live on five floors, one on each; the lowest floor is number 1. Each likes another fruit: {join(T)}.'
    return dict(names=re.findall(r'\b([A-Z])\b', line), things=[x for x in FRU if re.search(rf'\b{x}\b', line)])
def fl_e(X): return [dict(zip(X['names'] + X['things'], p + q)) for p in I.permutations(range(1, 6)) for q in I.permutations(range(1, 6))]
nf = lambda d, X, r: dict(a=r.choice(X['names']), f=r.choice(X['things']))
Puzzle('R03', 3, 5, fl_h, fl_e, [
    ('{a} likes {f}.', lambda d, X, r: nf(d, X, r) if r.random() < .5 else None, lambda d, g, X: d[g.a] == d[g.f]), ('{a} does not like {f}.', nf, lambda d, g, X: d[g.a] != d[g.f]), ('{a} lives just above the one who likes {f}.', nf, lambda d, g, X: d[g.a] == d[g.f] + 1), ('{a} lives just below the one who likes {f}.', nf, lambda d, g, X: d[g.a] == d[g.f] - 1),
    ('{a} lives on floor {k}.', lambda d, X, r: (lambda a: dict(a=a, k=d[a]))(r.choice(X['names'])) if r.random() < .4 else None, lambda d, g, X: d[g.a] == int(g.k)), ('{a} lives somewhere above {b}.', two, lambda d, g, X: d[g.a] > d[g.b]), ('{k} floors are between {a} and {b}.', btw, bt), ('One floor is between {a} and {b}.', btw1, bt), ('The one who likes {f} lives on the {k} floor.', lambda d, X, r: (lambda f: dict(f=f, k={1: 'lowest', 5: 'highest'}[d[f]]) if d[f] in (1, 5) else None)(r.choice(X['things'])), lambda d, g, X: d[g.f] == dict(lowest=1, highest=5)[g.k])],
    [('Which fruit does {a} like?', lambda d, g, X: at(d, d[g.a], X['things']), lambda X, v, r, q: X['things']), ('Who likes {f}?', lambda d, g, X: at(d, d[g.f], X['names']) if g.f in X['things'] else None, lambda X, v, r, q: X['names']), ('Who lives on the highest floor?', lambda d, g, X: at(d, 5, X['names']), lambda X, v, r, q: X['names']), ('On which floor does the one who likes {f} live?', lambda d, g, X: d[g.f] if g.f in X['things'] else None, lambda X, v, r, q: list(range(1, 6))), ('Which fruit does the person on the lowest floor like?', lambda d, g, X: at(d, 1, X['things']), lambda X, v, r, q: X['things']), ('On which floor does {a} live?', lambda d, g, X: d[g.a], lambda X, v, r, q: list(range(1, 6)))],
    lambda d, X: 'from floor 1: ' + ', '.join(at(d, i, X['names']) + ' ' + at(d, i, X['things']) for i in range(1, 6)), sec=50)
# ---------- R10 two rows; places 1 to 5 from left to right on the paper, the upper row looks down at you
def rw_h(r, line):
    if line is None: N = sorted(r.sample(NM, 10)); return dict(names=N, up=N[:5], lo=N[5:]), f'Ten people sit in two rows of five and face each other. {join(N[:5])} sit in the upper row and look south. {join(N[5:])} sit in the lower row and look north.'
    N = re.findall(r'\b([A-Z])\b', line); return dict(names=N, up=N[:5], lo=N[5:])
def rw_e(X): return [dict(zip(X['names'], p + q)) for p in I.permutations(range(1, 6)) for q in I.permutations(range(1, 6))]
same_ = lambda a, b, X: (a in X['up']) == (b in X['up'])
sgn = lambda a, X: -1 if a in X['up'] else 1                                    # where the right hand points on the paper
row2 = lambda d, X, r: dict(zip('ab', r.sample(X[r.choice(['up', 'lo'])], 2)))
Puzzle('R10', 3, 10, rw_h, rw_e, [
    ('{a} faces {b}.', lambda d, X, r: dict(a=r.choice(X['up']), b=r.choice(X['lo'])) if r.random() < .6 else None, lambda d, g, X: not same_(g.a, g.b, X) and d[g.a] == d[g.b]), ('{a} sits just to the right of {b}.', row2, lambda d, g, X: same_(g.a, g.b, X) and d[g.a] == d[g.b] + sgn(g.b, X)), ('{a} sits just to the left of {b}.', row2, lambda d, g, X: same_(g.a, g.b, X) and d[g.a] == d[g.b] - sgn(g.b, X)),
    ('{a} is second to the right of {b}.', row2, lambda d, g, X: same_(g.a, g.b, X) and d[g.a] == d[g.b] + 2 * sgn(g.b, X)), ('{a} is third to the left of {b}.', row2, lambda d, g, X: same_(g.a, g.b, X) and d[g.a] == d[g.b] - 3 * sgn(g.b, X)), ('{a} sits at one of the ends.', two, lambda d, g, X: d[g.a] in (1, 5)), ('{a} sits in the middle of the row.', two, lambda d, g, X: d[g.a] == 3), ('{a} does not face {b}.', lambda d, X, r: dict(a=r.choice(X['up']), b=r.choice(X['lo'])), lambda d, g, X: d[g.a] != d[g.b]), ('The one who faces {a} sits just to the left of {b}.', lambda d, X, r: (lambda z: dict(a=r.choice(X[z[0]]), b=r.choice(X[z[1]])))(r.sample(['up', 'lo'], 2)), lambda d, g, X: not same_(g.a, g.b, X) and d[g.a] == d[g.b] - sgn(g.b, X))],
    [('Who faces {a}?', lambda d, g, X: at(d, d[g.a], X['lo'] if g.a in X['up'] else X['up']), lambda X, v, r, q: X['up'] if v in X['up'] else X['lo']), ('Who sits just to the right of {a}?', lambda d, g, X: at(d, d[g.a] + sgn(g.a, X), X['up'] if g.a in X['up'] else X['lo']) if 1 <= d[g.a] + sgn(g.a, X) <= 5 else None, who), ('Who faces the person just to the left of {a}?', lambda d, g, X: at(d, d[g.a] - sgn(g.a, X), X['lo'] if g.a in X['up'] else X['up']) if 1 <= d[g.a] - sgn(g.a, X) <= 5 else None, lambda X, v, r, q: X['up'] if v in X['up'] else X['lo']), ('Who sits in the middle of the upper row?', lambda d, g, X: at(d, 3, X['up']), lambda X, v, r, q: X['up']), ('How many people sit between {a} and {b}?', lambda d, g, X: abs(d[g.a] - d[g.b]) - 1 if same_(g.a, g.b, X) else None, lambda X, v, r, q: list(range(5)))],
    lambda d, X: 'on the paper, upper row ' + ' '.join(sorted(X['up'], key=d.get)) + ', lower row ' + ' '.join(sorted(X['lo'], key=d.get)), sec=50)
# ---------- R12 round table, some look out; places go with the clock; looking in, left is with the clock
def io_h(r, line):
    if line is None: N = sorted(r.sample(NM, 7 if r.random() < 0 else 6)); u = sorted(r.sample(N, r.choice([2, 3]))); return dict(names=N, out=u), f'Six people, {join(N)}, sit round a table at equal distances. {join(u)} look outward; the others look at the centre.'
    a, b = line.split('. ', 1); return dict(names=re.findall(r'\b([A-Z])\b', a), out=re.findall(r'\b([A-Z])\b', b))
def io_e(X): return [dict(zip(X['names'], (0,) + p)) for p in I.permutations(range(1, 6))]
lf = lambda x, X: -1 if x in X['out'] else 1
Puzzle('R12', 3, 6, io_h, io_e, [
    ('{a} sits opposite {b}.', lambda d, X, r: two(d, X, r) if r.random() < .6 else None, lambda d, g, X: (d[g.a] - d[g.b]) % 6 == 3), ('{a} sits just to the left of {b}.', two, lambda d, g, X: (d[g.a] - d[g.b] - lf(g.b, X)) % 6 == 0), ('{a} sits just to the right of {b}.', two, lambda d, g, X: (d[g.a] - d[g.b] + lf(g.b, X)) % 6 == 0), ('{a} sits second to the left of {b}.', two, lambda d, g, X: (d[g.a] - d[g.b] - 2 * lf(g.b, X)) % 6 == 0), ('{a} sits second to the right of {b}.', two, lambda d, g, X: (d[g.a] - d[g.b] + 2 * lf(g.b, X)) % 6 == 0), ('{a} does not sit next to {b}.', two, lambda d, g, X: (d[g.a] - d[g.b]) % 6 not in (1, 5)), ('{a} sits next to {b}.', two, lambda d, g, X: (d[g.a] - d[g.b]) % 6 in (1, 5))],
    [('Who sits opposite {a}?', lambda d, g, X: at(d, (d[g.a] + 3) % 6, X['names']), who), ('Who sits just to the left of {a}?', lambda d, g, X: at(d, (d[g.a] + lf(g.a, X)) % 6, X['names']), who), ('Who sits just to the right of {a}?', lambda d, g, X: at(d, (d[g.a] - lf(g.a, X)) % 6, X['names']), who), ('Who sits second to the right of {a}?', lambda d, g, X: at(d, (d[g.a] - 2 * lf(g.a, X)) % 6, X['names']), who)],
    lambda d, X: 'with the clock: ' + ' '.join(x + ('↑' if x in X['out'] else '') for x in sorted(d, key=d.get)) + ' (↑ looks out)', sec=45)
# ---------- R14 a row of unknown length
def r14(q):
    C = q['set'].split('\n')[1:]; res = set()
    for n in range(5, 61):
        d, todo = {}, C[:]
        while todo:
            go = False
            for c_ in todo[:]:
                m = re.fullmatch(r'(\w) is (\d+)\w\w from the (left|right) end\.', c_)
                if m: d[m[1]] = int(m[2]) if m[3] == 'left' else n + 1 - int(m[2]); todo.remove(c_); go = True; continue
                m = re.fullmatch(r'(\d+) people sit between (\w) and (\w), and \3 is to the (left|right) of \2\.', c_); k, a, b, s_ = (int(m[1]) + 1, m[2], m[3], m[4]) if m else (None,) * 4
                if not m: m = re.fullmatch(r'(\w) is (\d+)\w\w to the (left|right) of (\w)\.', c_); k, a, b, s_ = int(m[2]), m[4], m[1], m[3]
                z = k if s_ == 'right' else -k
                if a in d and b in d:
                    if d[b] - d[a] != z: break
                    todo.remove(c_); go = True
                elif a in d: d[b] = d[a] + z; todo.remove(c_); go = True
                elif b in d: d[a] = d[b] - z; todo.remove(c_); go = True
            if not go: break
        if not todo and len(set(d.values())) == len(d) and all(1 <= x <= n for x in d.values()): res.add((n, tuple(sorted(d.items()))))
    (n, d), = res; d = dict(d); t = q['q']; x = re.findall(r'\b([A-Z])\b', t)
    return str(n if 'in the row' in t else n - d[x[0]] if 'to the right of' in t else d[x[0]] - 1 if 'to the left of' in t else d[x[0]] if 'from the left end' in t else abs(d[x[0]] - d[x[1]]) - 1)
@special('R14', 2, r14)
def unknown(r):
    N = r.sample(NM, 4); n = r.randint(11, 32); p = r.sample(range(1, n + 1), 4); d = dict(zip(N, p)); a, b, c_, e = N
    if min(abs(x - y) for x, y in I.combinations(p, 2)) < 2 or p[0] > 12 or n - p[3] > 11: return
    L = [f'{a} is {o_(d[a])} from the left end.']
    for x, y in ((a, b), (b, c_), (c_, e)): k = d[y] - d[x]; s_ = 'right' if k > 0 else 'left'; L.append(f'{abs(k) - 1} people sit between {x} and {y}, and {y} is to the {s_} of {x}.' if r.random() < .5 and abs(k) > 2 else f'{y} is {o_(abs(k))} to the {s_} of {x}.')
    L.append(f'{e} is {o_(n + 1 - d[e])} from the right end.'); r.shuffle(L); st = 'Some people sit in one row and look north.\n' + '\n'.join(L); w = f'places from the left: ' + ', '.join(f'{x} {d[x]}' for x in N) + f'; {d[e]} + {n + 1 - d[e]} − 1 = {n} people'
    Z = [('How many people sit in the row?', n), (f'How many people sit to the right of {b}?', n - d[b]), (f'What is the place of {c_} from the left end?', d[c_]), (f'How many people sit between {a} and {c_}?', abs(d[a] - d[c_]) - 1), (f'How many people sit to the left of {e}?', d[e] - 1)]; r.shuffle(Z)
    return [dict(ask5(q, v, num5(v, r, 0, 60), w, 40, {v + 1: 'one counted too many', v - 1: 'one left out'}), set=st) for q, v in Z[:4]]
# ---------- R02 the words of a clue
def r02(q):
    t = q['q']; n = re.search(r'building has (\d+) floors', t); n = int(n[1]) if n else 0; N = sorted(set(re.findall(r'\b([A-Z])\b(?!\w)', t)) - {'I'}); out = set()
    S_ = re.split(r'(?<=\.)\s', t)[1:-1]; quest = re.split(r'(?<=\.)\s', t)[-1]
    def ok(c_, d):
        for p, f in [(r'(\w) lives on floor (\d+)\.', lambda a, k: d[a] == int(k)), (r'(\w) lives (\w+) floors above (\w)\.', lambda a, k, b: d[a] - d[b] == NUM.index(k)), (r'(\w) lives (\w+) floors below (\w)\.', lambda a, k, b: d[b] - d[a] == NUM.index(k)), (r'There are (\w+) floors between (\w) and (\w), and \2 lives above \3\.', lambda k, a, b: d[a] - d[b] - 1 == NUM.index(k)), (r'As many people live above (\w) as below (\w)\.', lambda a, b: n - d[a] == d[b] - 1), (r'More than (\w+) people live above (\w), and (\w) lives on an (even|odd) floor higher than (\d+)\.', lambda k, a, b, e, h: n - d[a] > NUM.index(k) and a == b and d[a] % 2 == (e == 'odd') and d[a] > int(h)), (r'(\w) lives exactly in the middle between (\w) and (\w)\.', lambda a, b, c: 2 * d[a] == d[b] + d[c])]:
            m = re.fullmatch(p, c_)
            if m: return f(*m.groups())
        raise ValueError(c_)
    for p in I.permutations(range(1, n + 1), len(N)):
        d = dict(zip(N, p))
        if all(ok(c_, d) for c_ in S_): out.add(d[quest.split()[-2]] if quest.startswith('On which') else n - d[quest.split()[-1][0]] if 'above' in quest else d[quest.split()[-1][0]] - 1)
    v, = out; return str(v)
def w2(lvl, f):
    def g(r):
        n = r.randint(8, 14); N = r.sample(NM, 3); p = r.sample(range(1, n + 1), 3); z = f(r, n, N, p)
        if not z: return
        cl, x, px, w, sl = z; t = r.randint(0, 2); v = [px, n - px, px - 1][t]; quest = [f'On which floor does {x} live?', f'How many people live above {x}?', f'How many people live below {x}?'][t]
        return ask5(f'A building has {n} floors, one person on each; the lowest is number 1. {cl} {quest}', v, num5(v, r, 0 if t else 1, n if not t else n), w, 20, {[a, n - a, a - 1][t]: b for a, b in sl.items()})
    special('R02', lvl, r02)(g)
def c1(r, n, N, p): a, b = p[:2]; k = b - a; return (f'{N[0]} lives on floor {a}. {N[1]} lives {NUM[abs(k)]} floors {"above" if k > 0 else "below"} {N[0]}.', N[1], b, f'{a} {"+" if k > 0 else "−"} {abs(k)} = {b}; {abs(k) - 1} {"floor lies" if abs(k) == 2 else "floors lie"} between', {b + (1 if k > 0 else -1): '"floors above" read as "floors between"'}) if 1 < abs(k) < 8 else None
def c2(r, n, N, p): a, b = p[:2]; k = a - b; return (f'{N[1]} lives on floor {b}. There are {NUM[k - 1]} floors between {N[0]} and {N[1]}, and {N[0]} lives above {N[1]}.', N[0], a, f'{k - 1} between means {k} steps: {b} + {k} = {a}', {a - 1: '"between" read as "above"'}) if 2 < k < 9 else None
def c3(r, n, N, p): a = p[0]; b = n + 1 - a; return (f'{N[0]} lives on floor {a}. As many people live above {N[1]} as below {N[0]}.', N[1], b, f'{a - 1} live below {N[0]}, so {a - 1} above {N[1]}: {n} − {a - 1} = {b}', {b + 1: 'one floor too many', b - 1: 'the person counted too'}) if a != b else None
def c4(r, n, N, p): a, b = p[:2]; m = (a + b) // 2; return (f'{N[0]} lives on floor {a}. {N[1]} lives on floor {b}. {N[2]} lives exactly in the middle between {N[0]} and {N[1]}.', N[2], m, f'({a} + {b}) ÷ 2 = {m}', {}) if (a + b) % 2 == 0 and abs(a - b) > 2 else None
def c5(r, n, N, p): a, b = p[:2]; k = b - a; m = n + 1 - b; return (f'{N[0]} lives on floor {a}. {N[1]} lives {NUM[k]} floors above {N[0]}. As many people live above {N[2]} as below {N[1]}.', N[2], m, f'{N[1]} is on {b}, {b - 1} people below; so {n} − {b - 1} = {m}', {m + 1: 'one floor too many'}) if 1 < k < 9 and m not in (a, b) else None
for l, f in ((1, c1), (1, c2), (2, c3), (1, c4), (3, c5)): w2(l, f)
# ---------- statements: three of them, and "which one follows?". Maker: which kinds of thing are allowed, and what the statements force.
def force(k, prem):                             # prem: (form, x, y); returns a test for a conclusion
    T = [t for t in I.product([0, 1], repeat=k) if any(t)]
    for f, x, y in prem: T = [t for t in T if not (f == 'All' and t[x] and not t[y]) and not (f == 'No' and t[x] and t[y])]
    must = [[t for t in T if t[i]] for i in range(k)] + [[t for t in T if t[x] and t[y]] for f, x, y in prem if f in ('Some', 'Few')] + [[t for t in T if t[x] and not t[y]] for f, x, y in prem if f in ('Few', 'Not')]
    if any(not m for m in must): return None
    def sure(f, x, y):
        if f == 'All': return all(t[y] for t in T if t[x])
        if f == 'No': return not any(t[x] and t[y] for t in T)
        return any(all(t[x] and bool(t[y]) == (f == 'Some') for t in m) for m in must)
    def can(f, x, y):                           # one picture with everything allowed for "some"; for "all" and "no" strike first
        bad = [t for t in T if (f == 'All' and t[x] and not t[y]) or (f == 'No' and t[x] and t[y])]; U = [t for t in T if t not in bad]; return all(any(t in U for t in m) for m in must) and (f in ('All', 'No') or any(t[x] and bool(t[y]) == (f == 'Some') for t in T))
    return sure, can
SAY = {'All': 'All {} are {}.', 'Some': 'Some {} are {}.', 'No': 'No {} are {}.', 'Not': 'Some {} are not {}.', 'Few': 'Only a few {} are {}.'}
def three(cls, lvl, H_, K_, either=False, can_=False):
    def f(r):
        w = r.sample(Q.THINGS, 4); pr = [(r.choice(H_), i, i + 1) if r.random() < .75 else (r.choice(H_), i + 1, i) for i in range(3)]; z = force(4, pr)
        if not z: return
        i, j_ = r.choice([(0, 2), (2, 0), (1, 3), (3, 1), (0, 3), (3, 0)]); x, y = (i, j_) if r.random() < .5 else r.choice([(0, 2), (3, 1), (0, 3)]); c_ = [(r.choice(K_), i, j_), (r.choice(K_), x, y)]
        if either and r.random() < .5: c_ = r.choice([[('Some', i, j_), ('No', i, j_)], [('All', i, j_), ('Not', i, j_)]])
        if c_[0] == c_[1]: return
        cans = [can_ and g[0] == 'All' and r.random() < .7 for g in c_]
        if can_ and not any(cans) or all(cans): return
        t = 'Statements: ' + ' '.join(SAY[g].format(w[a], w[b]) for g, a, b in pr) + ' Conclusions: ' + ' '.join(f'{n}: ' + (f'That all {w[a]} are {w[b]} is a possibility.' if m else SAY[g].format(w[a], w[b])) for n, (g, a, b), m in zip(('I', 'II'), c_, cans))
        v = [z[1](*g) if m else z[0](*g) for g, m in zip(c_, cans)]; pair = not any(v) and not any(cans) and ({g[0] for g in c_} == {'Some', 'No'} and {c_[0][1], c_[0][2]} == {c_[1][1], c_[1][2]} or {g[0] for g in c_} == {'All', 'Not'} and c_[0][1:] == c_[1][1:])
        a = Q.TV[4 if all(v) else 0 if v[0] else 1 if v[1] else 2 if pair else 3]
        if a == Q.TV[3] and r.random() < .6: return
        e = Q.why_syl(t)
        return fixed(t, Q.TV, a, e, sec=35) if e else None
    special(cls, lvl, lambda q: Q.solve_syl(q['q']))(f)
three('R17', 2, ['All', 'Some', 'No', 'All'], ['All', 'Some', 'No', 'Not']); three('R18', 3, ['Few', 'All', 'No', 'Few'], ['All', 'Some', 'No', 'Not']); three('R19', 3, ['All', 'Some', 'No', 'Some'], ['All', 'Some', 'No', 'All'], can_=True); three('R20', 3, ['All', 'Some', 'Some', 'No'], ['All', 'Some', 'No', 'Not'], either=True)
def whichsyl(q):
    pre = q['q'].split('Statements: ')[1].split('  ')[0]; k = [x for x in Q.THINGS if re.search(rf'\b{x}\b', pre)]; W = [w for w in P.worlds(len(k), [Q.sentence(s, k) for s in re.findall(r'[^.]+\.', pre)])]
    f = [all(Q.sentence(o, k)(w) for w in W) for o in q['options']] if 'which one is certain' in q['q'] else [not any(Q.sentence(o, k)(w) for w in W) for o in q['options']]; assert sum(f) == 1, f; return q['options'][f.index(True)]
def one_sure(cls, lvl, H_, never=False):
    def f(r):
        w = r.sample(Q.THINGS, 3); pr = [(r.choice(H_), 0, 1), (r.choice(H_), 1, 2)]; z = force(3, pr)
        if not z: return
        C = [(g, a, b) for g in ('All', 'Some', 'No', 'Not') for a, b in I.permutations(range(3), 2)]; good = [c_ for c_ in C if (not z[1](*c_) if never else z[0](*c_)) and {c_[1], c_[2]} == {0, 2}]; bad = [c_ for c_ in C if not (not z[1](*c_) if never else z[0](*c_)) and c_ not in pr]
        if not good or len(bad) < 4: return
        c_ = r.choice(good); o = [c_]
        for b in r.sample(bad, len(bad)):
            if len(o) < 5 and {b[1], b[2]} == {0, 2} or len(o) >= 3 and len(o) < 5: o.append(b)
        if len(o) < 5: return
        r.shuffle(o); S_ = lambda g: SAY[g[0]].format(w[g[1]], w[g[2]]); t = 'Statements: ' + ' '.join(map(S_, pr)) + ('  Which of these can never be true?' if never else '  If both are true, which one is certain?')
        return fixed(t, [S_(x) for x in o], S_(c_), ('the statements already say the opposite: no picture can hold it' if never else 'the only one that stays true in every picture of the two statements') + f'; join them at "{w[1]}"', sec=30)
    special(cls, lvl, whichsyl)(f)
one_sure('R17', 1, ['All', 'Some', 'No', 'All']); one_sure('R18', 2, ['Few', 'All', 'No']); one_sure('R19', 2, ['All', 'Some', 'No'], never=True)
def whichpic(q): return Q.solve_syl(q['q'])
special('R17', 1, whichpic)(lambda r: (lambda z: z and {k: v for k, v in z.items() if k not in ('cls',)})(Q.MAKE['R17'][0](r)))
special('R18', 1, whichpic)(lambda r: (lambda z: z and {k: v for k, v in z.items() if k not in ('cls',)})(Q.MAKE['R18'][0](r)))
special('R19', 1, whichpic)(lambda r: (lambda z: z and {k: v for k, v in z.items() if k not in ('cls',)})(Q.MAKE['R19'][0](r)))
special('R20', 1, whichpic)(lambda r: (lambda z: z and {k: v for k, v in z.items() if k not in ('cls',)})(Q.MAKE['R20'][0](r)))
# ---------- signs: longer chains, two chains, which one is certain
OPS = Q.OPS
def chain_of(st): return [(w[i - 1], w[i], w[i + 1]) for s_ in st.split(';') for w in [s_.split()] for i in range(1, len(w), 2)]
def rels(st, a, b):                             # which of > = < can stand between a and b; every picture tried
    C = chain_of(st); L = sorted({x for c_ in C for x in (c_[0], c_[2])}); out = set()
    for p in I.product(range(len(L)), repeat=len(L)):
        v = dict(zip(L, p))
        if all(OPS[o](v[x], v[y]) for x, o, y in C): out.add('>' if v[a] > v[b] else '<' if v[a] < v[b] else '=')
    return out
def path(st, a, b):                             # the short way: walk from a to b, one sign against you ends it
    C = chain_of(st); G = {}; fl = {'>': '<', '<': '>', '≥': '≤', '≤': '≥', '=': '='}
    for x, o, y in C: G.setdefault(x, []).append((y, o)); G.setdefault(y, []).append((x, fl[o]))
    def go(x, seen, s_):
        if x == b: return s_
        for y, o in G[x]:
            if y not in seen:
                z = go(y, seen | {y}, s_ + [o])
                if z: return z
    s_ = set(go(a, {a}, [])); up, dn = s_ & {'>', '≥'}, s_ & {'<', '≤'}
    return '>=<' if up and dn else '>' if '>' in s_ else '<' if '<' in s_ else '>=' if up else '=<' if dn else '='
HOLD = lambda o, R_: set(R_) <= {'>': {'>'}, '<': {'<'}, '=': {'='}, '≥': {'>', '='}, '≤': {'<', '='}}[o]
def twochains(r, n=5):
    L = r.sample(NM, n); up = r.random() < .5; o = [r.choice('>≥=' if up else '<≤=') for _ in range(n - 1)]
    if r.random() < .45: k = r.randrange(n - 1); o[k] = '<' if up else '>'
    k = r.randint(1, n - 3); A_ = ' '.join(x for p in zip(L, o[:k + 1]) for x in p) + ' ' + L[k + 1]; j_ = r.randint(0, k + 1) if r.random() < .6 else k + 1; M = [L[j_]] + L[k + 2:]; B_ = ' '.join(x for p in zip(M, o[k + 1:]) for x in p) + ' ' + M[-1]; return f'{A_}; {B_}', L
def sv2(q):
    st, c1, c2 = re.fullmatch(r'Statements?: (.*?) {2,}Conclusions: I: (.*?) {2,}II: (.*)', q['q']).groups(); z = []
    for c_ in (c1, c2): a, o, b = c_.split(); z.append(HOLD(o, rels(st, a, b)))
    if any(z): return Q.TV[4 if all(z) else 0 if z[0] else 1]
    (a, o, b), (x, p, y) = c1.split(), c2.split()
    if {a, b} != {x, y}: return Q.TV[3]
    R_ = rels(st, a, b); one_ok = lambda o, a_, z_: OPS[o](*{'>': (1, 0), '=': (0, 0), '<': (0, 1)}[z_]) if a_ == a else OPS[o](*{'>': (0, 1), '=': (0, 0), '<': (1, 0)}[z_])
    return Q.TV[2] if all(one_ok(o, a, z_) != one_ok(p, x, z_) for z_ in R_) else Q.TV[3]
def signs2(cls, lvl, either):
    def f(r):
        st, L = twochains(r, r.choice([5, 5, 6]) if not either else 5)
        if either: a, b = r.sample(L, 2); c_ = [(a, o, b) for o in r.choice([('>', '='), ('<', '='), ('>', '≤'), ('<', '≥'), ('≥', '<'), ('<', '='), ('>', '<')])]; r.shuffle(c_)
        else: c_ = [(*(lambda p: (p[0], r.choice('>≥<≤'), p[1]))(r.sample(L, 2)),) for _ in 'ab']
        if {c_[0][0], c_[0][2]} == {c_[1][0], c_[1][2]} and not either: return
        R_ = [path(st, a, b) for a, _, b in c_]; z = [HOLD(c0[1], x) for c0, x in zip(c_, R_)]
        if any(c0[1] in '≥≤' and len(x) == 1 and h for c0, x, h in zip(c_, R_, z)): return
        if any(z): a = Q.TV[4 if all(z) else 0 if z[0] else 1]
        elif either: o, p = c_[0][1], c_[1][1]; a = Q.TV[2] if all(OPS[o](*q_) != OPS[p](*q_) for q_ in [{'>': (1, 0), '=': (0, 0), '<': (0, 1)}[y] for y in R_[0]]) else Q.TV[3]
        else: a = Q.TV[3]
        if a == Q.TV[3] and r.random() < .55: return
        w = '; '.join(dict.fromkeys(f'between {c0[0]} and {c0[2]} ' + ('the signs turn against each other: nothing is certain' if len(x) == 3 else f'it can be {x[0]} or {x[1]}' if len(x) == 2 else f'only {x} is possible') for c0, x in zip(c_, R_)))
        return fixed(f'Statements: {st}   Conclusions: I: {" ".join(c_[0])}   II: {" ".join(c_[1])}', Q.TV, a, w, sec=25)
    special(cls, lvl, sv2)(f)
signs2('R22', 2, False); signs2('R23', 2, True)
def sure1(q):
    st = re.search(r'Statements: (.*?) {2,}', q['q'])[1]; g = [o for o in q['options'] if (lambda w: HOLD(w[1], rels(st, w[0], w[2])))(o.split())]; assert len(g) == 1, g; return g[0]
@special('R22', 1, sure1)
def onesign(r):
    st, L = twochains(r, 5); good, bad = [], []
    for a, b in I.permutations(L, 2):
        x = path(st, a, b)
        for o in '><≥≤=': (good if HOLD(o, x) else bad).append((a, o, b, x))
    good = [g for g in good if not (g[1] in '≥≤' and len(g[3]) == 1) and g[1] != '=' and f'{g[0]} {g[1]} {g[2]}' not in st]; bad = [b for b in bad if b[1] != '=']
    if not good: return
    g = r.choice(good); o = [' '.join(g[:3])] + [' '.join(b[:3]) for b in r.sample(bad, 4)]; r.shuffle(o); return fixed(f'Statements: {st}   Which one is certain?', o, ' '.join(g[:3]), f'walk from {g[0]} to {g[2]}: no sign stands against you', sec=30)
@special('R23', 2, lambda q: (lambda m: {frozenset('>=<'): 'nothing is certain', frozenset('>='): f'{m[2]} > {m[3]} or {m[2]} = {m[3]}', frozenset('=<'): f'{m[2]} < {m[3]} or {m[2]} = {m[3]}', frozenset('>'): f'{m[2]} > {m[3]}', frozenset('<'): f'{m[2]} < {m[3]}'}[frozenset(rels(m[1], m[2], m[3]))])(re.fullmatch(r'Statements: (.*?) {2,}What is certain between (\w) and (\w)\?', q['q'])))
def howmuch(r):
    st, L = twochains(r, 5); a, b = r.sample(L, 2); x = path(st, a, b)
    if x == '=' or (len(x) == 3 and r.random() < .6): return
    o = [f'{a} > {b}', f'{a} > {b} or {a} = {b}', f'{a} < {b}', f'{a} < {b} or {a} = {b}', 'nothing is certain']; return fixed(f'Statements: {st}   What is certain between {a} and {b}?', o, {'>': o[0], '>=': o[1], '<': o[2], '=<': o[3], '>=<': o[4]}[x], 'one strict sign on the way makes it strict; only "or equal" signs leave both open; two signs against each other leave nothing', sec=20)
for c0 in ('R22', 'R23'): special(c0, 1, lambda q: Q.solve_sign(q['q']))(lambda r, c0=c0: (lambda z: z and {k: v for k, v in z.items() if k != 'cls'})(Q.MAKE[c0][0](r)))
# ---------- families. Solver: a small register of parents, couples, men and women, and what each word means
class Reg:
    def __init__(s): s.par, s.cou, s.sib, s.sex = set(), set(), set(), {}
    def add(s, w, x, y):                        # x is the w of y
        m = {'father': 1, 'mother': 0, 'son': 1, 'daughter': 0, 'brother': 1, 'sister': 0, 'husband': 1, 'wife': 0}[w]; s.sex[x] = m
        if w in ('father', 'mother'): s.par.add((x, y))
        elif w in ('son', 'daughter'): s.par.add((y, x))
        elif w in ('brother', 'sister'): s.sib |= {(x, y), (y, x)}
        else: s.cou |= {(x, y), (y, x)}; s.sex[y] = 1 - m
    def close(s):
        while True:
            n = len(s.par) + len(s.cou) + len(s.sib)
            s.par |= {(a, c_) for a, b in s.par for x, c_ in s.sib if x == b}; s.par |= {(z, b) for a, b in s.par for x, z in s.cou if x == a}
            s.cou |= {(a, b) for a, c_ in s.par for b, e in s.par if c_ == e and a != b}; s.sib |= {(b, c_) for a, b in s.par for x, c_ in s.par if a == x and b != c_}; s.sib |= {(a, c_) for a, b in s.sib for x, c_ in s.sib if x == b and a != c_}
            for a, b in s.cou:
                if a in s.sex: s.sex[b] = 1 - s.sex[a]
            if n == len(s.par) + len(s.cou) + len(s.sib): return s
    def word(s, x, y):                          # x is what to y?
        p = lambda a: {u for u, v in s.par if v == a}; k = lambda a: {v for u, v in s.par if u == a}; b = lambda a: {v for u, v in s.sib if u == a}; c_ = lambda a: {v for u, v in s.cou if u == a}; U = lambda f, S_: set().union(set(), *(f(z) for z in S_)); g = s.sex.get(x); W = []
        for w, S_ in (('father mother', p(y)), ('son daughter', k(y)), ('brother sister', b(y)), ('husband wife', c_(y)), ('grandfather grandmother', U(p, p(y))), ('grandson granddaughter', U(k, k(y))), ('uncle aunt', U(b, p(y)) | U(c_, U(b, p(y)))), ('nephew niece', U(k, b(y)) | U(k, U(b, c_(y)))), ('father-in-law mother-in-law', U(p, c_(y))), ('son-in-law daughter-in-law', U(c_, k(y))), ('brother-in-law sister-in-law', U(b, c_(y)) | U(c_, b(y))), ('cousin cousin', U(k, U(b, p(y))))):
            if x in S_: W.append(w.split()[1 - g] if g is not None else None)
        assert len(W) == 1, (x, y, W); return W[0]
FW = ['father', 'mother', 'son', 'daughter', 'brother', 'sister', 'husband', 'wife', 'grandfather', 'grandmother', 'grandson', 'granddaughter', 'uncle', 'aunt', 'nephew', 'niece', 'father-in-law', 'mother-in-law', 'son-in-law', 'daughter-in-law', 'brother-in-law', 'sister-in-law', 'cousin']
def famopts(a, r):
    i = FW.index(a); tw = FW[i ^ 1] if a != 'cousin' else 'nephew'; o = {a, tw}; near_ = {'uncle': ['nephew', 'brother', 'grandfather', 'father'], 'aunt': ['niece', 'sister', 'grandmother', 'mother'], 'nephew': ['uncle', 'son', 'grandson', 'cousin'], 'niece': ['aunt', 'daughter', 'granddaughter', 'cousin']}.get(a, [])
    L = near_ + r.sample(FW, len(FW))
    for x in L:
        if len(o) < 5: o.add(x)
    o = list(o); r.shuffle(o); return o
def tree(r):                                    # grandparents, two or three children, one or two couples, grandchildren; letters only
    L = r.sample(NM, 9); F_ = []; g1, g2 = L[0], L[1]; F_.append(('husband', g1, g2)); ch = L[2:2 + r.choice([2, 3])]; sx = {c_: r.random() < .5 for c_ in ch}; rest = L[2 + len(ch):]
    for i, c_ in enumerate(ch): F_.append((('son', 'daughter')[not sx[c_]], c_, r.choice([g1, g2]))) if i == 0 or r.random() < .5 else F_.append((('brother', 'sister')[not sx[c_]], c_, r.choice(ch[:i])))
    for c_ in r.sample(ch, r.choice([1, 2])):
        if not rest: break
        s_ = rest.pop(); F_.append(('wife' if sx[c_] else 'husband', s_, c_)); k = None
        for _ in range(r.choice([1, 1, 2])):
            if rest: z = rest.pop(); F_.append((r.choice(['son', 'daughter']), z, r.choice([c_, s_])) if k is None or r.random() < .5 else (r.choice(['brother', 'sister']), z, k)); k = k or z
    return F_
def reg(F_):
    R_ = Reg(); [R_.add(*f) for f in F_]; return R_.close()
FAMS = re.compile(r'(\w) is the ([a-z]+) of (\w)\.')
def r27(q):
    F_ = [(w, a, b) for a, w, b in FAMS.findall(q['set'])]; R_ = reg(F_); t = q['q']
    if t.startswith('How many women'): return str(sum(v == 0 for v in R_.sex.values()))
    if t.startswith('How many men'): return str(sum(v == 1 for v in R_.sex.values()))
    m = re.fullmatch(r'How is (\w) related to (\w)\?', t)
    if m: return R_.word(m[1], m[2])
    m = re.fullmatch(r'Who is the ([a-z-]+) of (\w)\?', t); g = [x for x in R_.sex if x != m[2] and safeword(R_, x, m[2]) == m[1]]; x, = g; return x
def safeword(R_, x, y):
    try: return R_.word(x, y)
    except AssertionError: return None
def steps_fam(F_, x, y):                        # the maker's own way: generations and sides, step by step along the told links
    lv = {'father': 1, 'mother': 1, 'son': -1, 'daughter': -1, 'brother': 0, 'sister': 0, 'husband': 0, 'wife': 0}; G = {}
    for w, a, b in F_: G.setdefault(a, {})[b] = (w, lv[w]); G.setdefault(b, {})[a] = ({'father': 'child', 'mother': 'child', 'son': 'parent', 'daughter': 'parent', 'brother': 'sib', 'sister': 'sib', 'husband': 'sp', 'wife': 'sp'}[w], -lv[w])
    Z = {x: (0, [])}; todo = [x]
    while todo:
        a = todo.pop(0)
        for b, (w, l) in G[a].items():
            if b not in Z: Z[b] = (Z[a][0] + l, Z[a][1] + [f'{a} {w} {b}']); todo.append(b)
    return Z[y][0]
GEN = {'father': 1, 'mother': 1, 'uncle': 1, 'aunt': 1, 'father-in-law': 1, 'mother-in-law': 1, 'grandfather': 2, 'grandmother': 2, 'son': -1, 'daughter': -1, 'nephew': -1, 'niece': -1, 'son-in-law': -1, 'daughter-in-law': -1, 'grandson': -2, 'granddaughter': -2}
SHARE = lambda g: {2: 'two steps up', 1: 'one step up', 0: 'the same step', -1: 'one step down', -2: 'two steps down'}[g]
@special('R27', 2, r27)
def passage(r):
    F_ = tree(r); R_ = reg(F_); N = list(R_.sex)
    if not 7 <= len(N) <= 9: return
    G = F_[:]; r.shuffle(G); st = f'{NUM[len(N)].capitalize() if len(N) < 9 else "Nine"} people, {join(sorted(N))}, are one family. Nobody married twice.\n' + '\n'.join(f'{a} is the {w} of {b}.' for w, a, b in G); out = []; told = {(a, b) for _, a, b in F_}; seen = set(); tr = []
    for x, y in I.permutations(N, 2):
        w = safeword(R_, x, y)
        if w and (x, y) not in told and (y, x) not in told and w not in ('father', 'mother', 'son', 'daughter', 'husband', 'wife', 'brother', 'sister') or w and (x, y) not in told and (y, x) not in told and r.random() < .15:
            if steps_fam(F_, x, y) != GEN.get(w, 0): raise AssertionError((F_, x, y, w))
            tr.append((w, x, y))
    r.shuffle(tr); row = 'oldest to youngest: ' + ' / '.join(', '.join(sorted(x + ('+' if R_.sex[x] else '−') for x in N if steps_fam(F_, F_[0][1], x) == g)) for g in (0, 1, 2)) + ' (+ man, − woman)'
    for w, x, y in tr:
        if len(out) == 3: break
        if w in seen: continue
        seen.add(w); same_w = [z for z in N if z != y and safeword(R_, z, y) == w]
        if len(same_w) == 1 and r.random() < .4: out.append(dict(ask5(f'Who is the {w} of {y}?', x, five(x, [z for z in N if z != y], r), row, 40), set=st))
        else: out.append(dict(ask5(f'How is {x} related to {y}?', w, famopts(w, r), f'{x} stands {SHARE(GEN.get(w, 0))} from {y}; {row}'.replace('the same step from', 'on the same step as'), 40), set=st))
    wn = sum(v == 0 for v in R_.sex.values()); g = r.choice(['women', 'men']); v = wn if g == 'women' else len(N) - wn; out.append(dict(ask5(f'How many {g} are in the family?', v, num5(v, r, 1, 10), row, 40), set=st)); return out if len(out) == 4 and len(R_.sex) == len(N) else None
SG = {'+': 'father', '−': 'mother', '×': 'brother', '÷': 'sister', '@': 'son', '&': 'daughter', '*': 'husband', '#': 'wife'}
def r26(q):
    t = q['q']; key = dict(re.findall(r'P ([^\w\s]) Q: P is the (\w+) of Q', t)); ch = re.search(r'In (.*?), how', t)[1].split(); R_ = reg([(key[ch[i]], ch[i - 1], ch[i + 1]) for i in range(1, len(ch), 2)]); m = re.search(r'how is (\w) related to (\w)\?', t); return R_.word(m[1], m[2])
CB = {'U': 1, 'D': -1, 'S': 0, 'M': 0}
def squeeze(s_):                                # the maker's way: join two links at a time. U parent of, D child of, S brother or sister of, M married to
    T = {'US': 'U', 'SD': 'D', 'SS': 'S', 'DU': 'S', 'UD': 'M', 'MU': 'U', 'DM': 'D', 'MM': ''}
    for _ in range(9):
        for k, v in T.items():
            if k in s_: s_ = s_.replace(k, v, 1); break
        else: break
    return {'U': 'father mother', 'D': 'son daughter', 'S': 'brother sister', 'M': 'husband wife', 'UU': 'grandfather grandmother', 'DD': 'grandson granddaughter', 'SU': 'uncle aunt', 'MSU': 'uncle aunt', 'DS': 'nephew niece', 'DSM': 'nephew niece', 'UM': 'father-in-law mother-in-law', 'MD': 'son-in-law daughter-in-law', 'SM': 'brother-in-law sister-in-law', 'MS': 'brother-in-law sister-in-law', 'DSU': 'cousin cousin'}.get(s_)
LET = {'father': 'U', 'mother': 'U', 'son': 'D', 'daughter': 'D', 'brother': 'S', 'sister': 'S', 'husband': 'M', 'wife': 'M'}
def signfam(lvl, n, signs):
    def f(r):
        N = r.sample(NM, n + 1); k = [r.choice(signs) for _ in range(n)]; w = squeeze(''.join(LET[SG[x]] for x in k))
        if not w or (n > 1 and len(set(k)) == 1): return
        m = SG[k[0]] in ('father', 'brother', 'son', 'husband'); a = w.split()[1 - m]; R_ = reg([(SG[z], N[i], N[i + 1]) for i, z in enumerate(k)])
        for i in range(n):                      # a later link must not speak against the sex of an earlier one, and no one marries a brother or sister
            x = N[i]
            if R_.sex[x] != (SG[k[i]] in ('father', 'brother', 'son', 'husband')): return
        if any((a_, b_) in R_.sib for a_, b_ in R_.cou) or any(a_ == b_ for a_, b_ in R_.cou | R_.sib | R_.par): return
        u = [z for z in SG if z in k] + r.sample([z for z in signs if z not in k], min(1, len([z for z in signs if z not in k]))); u.sort(key=list(SG).index)
        return ask5('; '.join(f'P {z} Q: P is the {SG[z]} of Q' for z in u) + f'. In {" ".join(x for p in zip(N, k) for x in p)} {N[-1]}, how is {N[0]} related to {N[-1]}?', a, famopts(a, r), 'word by word: ' + ', then '.join(f'{x} is the {SG[z]} of {y}' for x, z, y in zip(N, k, N[1:])), 30)
    special('R26', lvl, r26)(f)
signfam(1, 2, '+−×÷'); signfam(2, 3, '+−×÷'); signfam(2, 2, '+−×÷@&*#'); signfam(3, 3, '+−×÷@&*#')
def r26b(q): R_ = reg([(w, a, b) for a, w, b in re.findall(r'(\w+) is the (\w+) of (\w+)\.', q['q'])]); m = re.search(r'How is (\w+) related to (\w+)\?', q['q']); return R_.word(m[1], m[2])
@special('R26', 2, r26b)
def spoken(r):
    M, W = r.sample(MEN, 4), r.sample(WOMEN, 4); n = r.choice([2, 3, 3]); N = [None] * (n + 1); k = []
    for i in range(n): w = r.choice(list(LET)); k.append(w); N[i] = (M if w in ('father', 'brother', 'son', 'husband') else W).pop()
    s_ = squeeze(''.join(LET[w] for w in k)); N[n] = (W if k[-1] == 'husband' else M if k[-1] == 'wife' else r.choice([M, W])).pop()
    if not s_ or len(set(k)) == 1 or len(s_) < 5: return
    for i in range(n - 1):
        if k[i] in ('husband', 'wife') and (k[i] == 'husband') == (k[i + 1] in ('father', 'brother', 'son', 'husband')): return
    R_ = reg([(w, N[i], N[i + 1]) for i, w in enumerate(k)])
    if any((a_, b_) in R_.sib for a_, b_ in R_.cou) or any(a_ == b_ for a_, b_ in R_.cou | R_.sib | R_.par) or any(a_ in M + W for a_ in ()): return
    a = s_.split()[1 - (k[0] in ('father', 'brother', 'son', 'husband'))]; L = [f'{N[i]} is the {w} of {N[i + 1]}.' for i, w in enumerate(k)]; r.shuffle(L)
    return ask5(' '.join(L) + f' How is {N[0]} related to {N[-1]}?', a, famopts(a, r), 'in order: ' + ', '.join(f'{N[i]} → {w} of → {N[i + 1]}' for i, w in enumerate(k)), 25)
# ---------- directions
CD = ['north', 'east', 'south', 'west']
def faces(q):
    t = q['q']; i = CD.index(re.search(r'looks (north|east|south|west)', t)[1]); x = [0, 1, 0, -1][i], [1, 0, -1, 0][i]
    for w in re.findall(r'(left|right|round)', t.split('looks')[1]): x = (-x[1], x[0]) if w == 'left' else (x[1], -x[0]) if w == 'right' else (-x[0], -x[1])
    return {(0, 1): 'north', (1, 0): 'east', (0, -1): 'south', (-1, 0): 'west'}[x]
@special('R29', 1, faces)
def turning(r):
    i = r.randrange(4); T = [r.choice(['left', 'right', 'left', 'right', 'round']) for _ in range(r.randint(3, 6))]; l, ri, u = T.count('left'), T.count('right'), T.count('round'); k = (ri - l + 2 * u) % 4; z = [{'left': 'turns left', 'right': 'turns right', 'round': 'turns right round'}[x] for x in T]
    z = ['turns round' if x == 'turns right round' else x for x in z]; w = r.choice(WOMEN); return fixed(f'{w} looks {CD[i]}, then {", ".join(z)}. Where does {w} look now?', CD + ['north-east'], CD[(i + k) % 4], f'a left and a right strike each other out; {"nothing" if k == 0 else {1: "one right turn", 2: "one turn round", 3: "one left turn"}[k]} is left', sec=20)
def legs(t): x = [0, 0]; [x.__setitem__(d in ('north', 'south'), x[d in ('north', 'south')] + int(n) * (1 if d in ('north', 'east') else -1)) for n, d in re.findall(r'(\d+) km (north|south|east|west)', t)]; return x
@special('R29', 2, lambda q: show(math.isqrt(sum(z * z for z in legs(q['q'])))) if math.isqrt(sum(z * z for z in legs(q['q']))) ** 2 == sum(z * z for z in legs(q['q'])) else 'no')
def four(r):
    a, b, h = r.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20)]); a, b = r.sample([a, b], 2); u, v = r.sample(['north', 'south'], 2); e, w = r.sample(['east', 'west'], 2); x, y = r.randint(1, 6), r.randint(1, 6); L = [(a + x, u), (b + y, e), (x, v), (y, w)] if r.random() < .5 else [(x, v), (b + y, e), (a + x, u), (y, w)]; n = r.choice(MEN)
    return item('R29', f'{n} goes ' + ', then '.join(f'{k} km {d}' for k, d in L) + f'. How many km, in a straight line, is {n} from the start?', h, {a + b: 'the two sides added', sum(k for k, _ in L): 'the whole road'}, r, work=f'{a} km {u} and {b} km {e} are left; the longest side is {h}', sec=30)
def turned(q):
    t = q['q']; d = CD.index(re.search(r'km (north|east|south|west)', t)[1]); x = [0, 0]; V_ = [(0, 1), (1, 0), (0, -1), (-1, 0)]; n = int(re.search(r'(\d+) km', t)[1]); x = [V_[d][0] * n, V_[d][1] * n]
    for s_, n in re.findall(r'turns (left|right) and goes (\d+) km', t): d = (d + (1 if s_ == 'right' else 3)) % 4; x = [x[0] + V_[d][0] * int(n), x[1] + V_[d][1] * int(n)]
    h = math.isqrt(x[0] ** 2 + x[1] ** 2); assert h * h == x[0] ** 2 + x[1] ** 2; return show(h)
@special('R29', 2, turned)
def leftright(r):
    d = r.randrange(4); n = [r.randint(2, 15) for _ in 'abc']; T = [r.choice(['left', 'right']) for _ in 'ab']; w = r.choice(WOMEN); t = f'{w} goes {n[0]} km {CD[d]}, turns {T[0]} and goes {n[1]} km, turns {T[1]} and goes {n[2]} km. How many km, in a straight line, is {w} from the start?'
    along = n[0] + (n[2] if T[0] != T[1] else -n[2]); h2 = along ** 2 + n[1] ** 2; h = math.isqrt(h2)
    if h * h != h2 or along == 0: return
    return item('R29', t, h, {sum(n): 'the whole road', abs(along) + n[1]: 'the two sides added'}, r, work=f'the last part runs {"on with" if T[0] != T[1] else "against"} the first: {abs(along)} km; across {n[1]} km', sec=30)
COMP8 = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
def rel_dir(q):
    t = q['q']; d = {}
    F_ = re.findall(r'(\w) is (\d+) km (north|south|east|west) of (\w)\.', t)
    d[F_[0][3]] = (0, 0)
    for _ in F_:
        for a, n, w, b in F_:
            v = {'north': (0, 1), 'south': (0, -1), 'east': (1, 0), 'west': (-1, 0)}[w]; n = int(n)
            if b in d: d[a] = (d[b][0] + n * v[0], d[b][1] + n * v[1])
            elif a in d: d[b] = (d[a][0] - n * v[0], d[a][1] - n * v[1])
    m = re.search(r'In which direction is (\w), seen from (\w)\?', t); return P.where(d[m[1]][0] - d[m[2]][0], d[m[1]][1] - d[m[2]][1])
@special('R30', 2, rel_dir)
def points(r):
    N = r.sample(NM, 4); W = [r.choice(CD) for _ in 'abc']; n = [r.randint(2, 15) for _ in 'abc']; t = ' '.join(f'{N[i + 1]} is {n[i]} km {W[i]} of {N[i]}.' for i in range(3)); a, b = r.choice([(3, 0), (0, 3), (0, 2), (3, 1)]); lo, hi = sorted((a, b)); x = [sum(n[i] * {'east': 1, 'west': -1}.get(W[i], 0) for i in range(lo, hi)), sum(n[i] * {'north': 1, 'south': -1}.get(W[i], 0) for i in range(lo, hi))]
    if 0 in x or len(set(W)) < 2: return
    if a < b: x = [-x[0], -x[1]]
    v = ('north' if x[1] > 0 else 'south') + '-' + ('east' if x[0] > 0 else 'west'); opp = ('south' if x[1] > 0 else 'north') + '-' + ('west' if x[0] > 0 else 'east'); return fixed(t + f' In which direction is {N[a]}, seen from {N[b]}?', Q.COMP, v, f'seen from {N[b]}: {abs(x[1])} km {v.split("-")[0]} and {abs(x[0])} km {v.split("-")[1]}', {opp: 'seen from the wrong end'}, 30)
def shad(q):
    t = q['q']; sun = 'east' if 'morning' in t or 'sunrise' in t else 'west'; sh = (CD.index(sun) + 2) % 4; s_ = re.search(r'to (?:the|\w+) ?(left|right|front|back)', t) or re.search(r'(left|right|front|behind)', t); k = {'right': 1, 'left': 3, 'front': 0, 'behind': 2}[s_[1]]; return CD[(sh - k) % 4]
@special('R30', 2, shad)
def shadow(r):
    m = r.random() < .5; n = r.choice(MEN + WOMEN); s_ = r.choice(['left', 'right', 'front', 'behind']); i = ((3 if m else 1) - {'right': 1, 'left': 3, 'front': 0, 'behind': 2}[s_]) % 4
    t = r.choice(['{n} stands in the sun early in the {m}. The shadow of {n} falls {s}. Which way does {n} look?', 'Just {u}, {n} stands in an open field and the shadow falls {s}. Which way does {n} look?']).format(n=n, m='morning' if m else 'evening', u='after sunrise' if m else 'before sunset', s={'left': f'to the left', 'right': 'to the right', 'front': 'in front', 'behind': 'behind'}[s_]); return fixed(t, CD + ['north-east'], CD[i], f'{"morning sun in the east, shadow to the west" if m else "evening sun in the west, shadow to the east"}; that is {dict(left="on the left", right="on the right", front="in front", behind="behind")[s_]}', sec=20)
def dist2(q):
    t = q['q']; a, b = t.split(' At the same time '); u, v = legs(a), legs(b); z = (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2; h = math.isqrt(z); assert h * h == z; return show(h)
@special('R30', 3, dist2)
def twowalk(r):
    a, b, h = r.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20), (20, 21, 29), (7, 24, 25)]); a, b = r.sample([a, b], 2); x = r.randint(1, b - 1); y = b - x; u = r.choice(['north', 'south']); M, W = r.choice(MEN), r.choice(WOMEN); p = r.randint(1, 8)
    return item('R30', f'{M} goes {a + p} km {u} and then {x} km east. At the same time {W} starts from the same place and goes {p} km {u} and then {y} km west. How many km, in a straight line, are they apart?', h, {a + b: 'the two sides added', x + y: 'only east and west'}, r, work=f'{a} km north to south and {x} + {y} = {b} km east to west', sec=40)
special('R30', 1, lambda q: Q.SOLVE['back'](q['q']))(lambda r: (lambda z: z and {k: v for k, v in z.items() if k != 'cls'})(Q.MAKE['R30'][0](r)))
# ---------- R32 words in code
CW = 'rice milk tea salt fruit sugar bread water fish egg oil corn'.split(); CC = [a + b for a in 'kmpstrnl' for b in 'aeiou']
def r32(q):
    L = [(a.split(), b.split()) for a, b in re.findall(r'"([a-z ]+)" is "([a-z ]+)"', q['set'])]; W = sorted({w for a, _ in L for w in a}); C_ = sorted({w for _, b in L for w in b}); out = set(); t = q['q']
    sg = lambda w, k: tuple(w in l[k] for l in L); G = {}
    for w in W: G.setdefault(sg(w, 0), []).append(w)
    H = {}
    for c_ in C_: H.setdefault(sg(c_, 1), []).append(c_)
    assert {k: len(v) for k, v in G.items()} == {k: len(v) for k, v in H.items()}; m = re.findall(r'"([a-z ]+)"', t)[0]
    if t.startswith('Which word'): g = G[sg(m, 1)]; assert len(g) == 1; return g[0]
    if 'could be' in t:
        ok = []
        for o in q['options']:
            x = [c_ for c_ in o.split() if c_ in C_]; need = [sg(w, 0) for w in m.split() if w in W]; new = [w for w in m.split() if w not in W]; left = [c_ for c_ in o.split() if c_ not in C_]
            if sorted(sg(c_, 1) for c_ in x) == sorted(need) and len(left) == len(new): ok.append(o)
        assert len(ok) == 1, ok; return ok[0]
    g = H[sg(m, 0)]; assert len(g) == 1; return g[0]
@special('R32', 2, r32)
def code(r):
    W = r.sample(CW, r.choice([6, 7, 7])); C_ = dict(zip(W, r.sample(CC, 7))); L = [r.sample(W, r.choice([3, 3, 4])) for _ in range(r.choice([3, 4]))]; sg = lambda w: tuple(w in l for l in L); S_ = [sg(w) for w in W]; one__ = [w for w in W if S_.count(sg(w)) == 1 and any(sg(w))]
    if len(one__) < 4 or any(sum(w in l for l in L) == 0 for w in W) or len({tuple(sorted(l)) for l in L}) < len(L): return
    st = 'In a code each word has one code word; the order is mixed.\n' + '\n'.join(f'"{" ".join(l)}" is "{" ".join(r.sample([C_[w] for w in l], len(l)))}"' for l in L); wh = lambda w: join([o_(i + 1) for i, l in enumerate(L) if w in l]) if sum(sg(w)) > 1 else o_(1 + sg(w).index(True)); why = lambda w: f'"{w}" stands in the {wh(w)} line{"s" if sum(sg(w)) > 1 else ""} only, and so does "{C_[w]}"'
    a, b, c_, e = r.sample(one__, 4); out = [ask5(f'What is the code for "{a}"?', C_[a], five(C_[a], C_.values(), r), why(a), 25), ask5(f'What is the code for "{b}"?', C_[b], five(C_[b], C_.values(), r), why(b), 25), ask5(f'Which word has the code "{C_[c_]}"?', c_, five(c_, W, r), why(c_), 25)]
    nw = r.choice([w for w in CW if w not in W]); fr = r.choice([z for z in CC if z not in C_.values()]); g = [C_[e], C_[a], fr]; r.shuffle(g); O = [' '.join(g)]; V_ = list(C_.values())
    while len(O) < 5:
        x = r.choice([[C_[e], r.choice(V_), fr], [r.choice(V_), C_[a], fr], [C_[e], C_[a], r.choice(V_)], [r.choice(V_), r.choice(V_), fr]]); r.shuffle(x)
        if len(set(x)) == 3 and sorted(x) != sorted(g) and not any(sorted(x) == sorted(y.split()) for y in O): O.append(' '.join(x))
    z = O[0]; r.shuffle(O); out.append(ask5(f'Which could be the code for "{e} {a} {nw}"?', z, O, f'{e} is {C_[e]}, {a} is {C_[a]}; "{nw}" is new, so its code must be new too', 35)); return [dict(x, set=st) for x in out]
# ---------- R35, R36 a row of letters, digits and signs
KI = {'letter': 'A-Z', 'digit': '0-9', 'sign': r'#%&@★$', 'vowel': 'AEIOU', 'consonant': 'B-DF-HJ-NP-TV-Z', 'even digit': '2468', 'odd digit': '13579'}
def mkrow(r): a = r.sample('BCDFGHJKMNPRTV', 7) + r.sample('AEIU', 3) + r.sample('23456789', 7) + [r.choice('#%&@★$') for _ in range(6)]; r.shuffle(a); return a
isk = lambda x, k: re.match(f'[{KI[k]}]', x) is not None
def r35(q):
    row, t = q['q'].split('\n'); s_ = row.replace(' ', ''); g = lambda w: KI[w.rstrip('s') if w.rstrip('s') in KI else w]
    m = re.fullmatch(r'How many ([a-z ]+)s are followed at once by an? ([a-z ]+)\?', t)
    if m: return str(len(re.findall(f'(?=[{g(m[1])}][{g(m[2])}])', s_)))
    m = re.fullmatch(r'How many ([a-z ]+)s have an? ([a-z ]+) just before them and an? ([a-z ]+) just after them\?', t)
    if m: return str(len(re.findall(f'(?=[{g(m[2])}][{g(m[1])}][{g(m[3])}])', s_)))
    m = re.fullmatch(r'All ([a-z ]+)s are taken out\. Which is then the (\d+)\w\w from the (left|right)\?', t)
    if m: z = re.sub(f'[{g(m[1])}]', '', s_); return z[int(m[2]) - 1] if m[3] == 'left' else z[-int(m[2])]
    m = re.fullmatch(r'How many ([a-z ]+)s stand between (\S) and (\S)\?', t); a, b = sorted((s_.index(m[2]), s_.index(m[3]))); return str(len(re.findall(f'[{g(m[1])}]', s_[a:b])) - bool(re.match(f'[{g(m[1])}]', s_[a])))
AN = lambda k: ('an ' if k[0] in 'aeo' else 'a ') + k
def rows35(lvl, f): special('R35', lvl, r35)(lambda r: f(r, mkrow(r)))
def small(t, v, w, r, sec, sl=None): return ask5(t, v, num5(v, r, 0, 30), w, sec, sl)
def a1(r, s_): x, y = r.choice([('letter', 'digit'), ('digit', 'sign'), ('sign', 'letter'), ('digit', 'letter'), ('vowel', 'digit'), ('consonant', 'sign'), ('letter', 'sign')]); L = [a + b for a, b in zip(s_, s_[1:]) if isk(a, x) and isk(b, y)]; rev = sum(isk(a, y) and isk(b, x) for a, b in zip(s_, s_[1:])); return small(' '.join(s_) + f'\nHow many {x}s are followed at once by {AN(y)}?', len(L), 'these: ' + ', '.join(L) if L else 'none', r, 20, {rev: 'before and after changed about'})
def a2(r, s_):
    x, y, z = r.choice([('letter', 'digit', 'sign'), ('digit', 'letter', 'sign'), ('digit', 'sign', 'letter'), ('letter', 'sign', 'digit'), ('digit', 'letter', 'letter'), ('letter', 'digit', 'letter'), ('digit', 'consonant', 'sign')]); L = [a + b + c_ for a, b, c_ in zip(s_, s_[1:], s_[2:]) if isk(a, y) and isk(b, x) and isk(c_, z)]; rev = sum(isk(a, z) and isk(b, x) and isk(c_, y) for a, b, c_ in zip(s_, s_[1:], s_[2:]))
    return small(' '.join(s_) + f'\nHow many {x}s have {AN(y)} just before them and {AN(z)} just after them?', len(L), 'these: ' + ', '.join(L) if L else 'none', r, 30, {rev: 'before and after changed about'}) if L or r.random() < .2 else None
def a3(r, s_):
    x = r.choice(['sign', 'digit', 'letter', 'vowel', 'even digit']); e = r.choice(['left', 'right']); k = r.randint(4, 9); z = [c_ for c_ in s_ if not isk(c_, x)]; y = z if e == 'left' else z[::-1]; u = s_ if e == 'left' else s_[::-1]
    if k > len(y) or u[k - 1] == y[k - 1] or y[k - 1] in '#%&@★$': return
    sl = {u[k - 1]: 'counted before anything was taken out'}; o = {y[k - 1]}; w = [c_ for c_ in [u[k - 1]] + y[max(0, k - 4):k + 3] if c_ not in '#%&@★$'] + [c_ for c_ in s_ if c_.isalnum()]
    for c_ in w:
        if len(o) < 5: o.add(c_)
    o = list(o); r.shuffle(o); return ask5(' '.join(s_) + f'\nAll {x}s are taken out. Which is then the {o_(k)} from the {e}?', y[k - 1], o, f'strike the {x}s with the eye and count {k} from the {e}: ' + ' '.join(y[:k]), 25, sl)
def a4(r, s_):
    c_ = [i for i, x in enumerate(s_) if x.isalnum()]; i, j_ = sorted(r.sample(c_, 2)); x = r.choice(['digit', 'letter', 'sign', 'consonant', 'odd digit'])
    if j_ - i < 7: return
    L = [y for y in s_[i + 1:j_] if isk(y, x)]; a, b = r.sample([s_[i], s_[j_]], 2); return small(' '.join(s_) + f'\nHow many {x}s stand between {a} and {b}?', len(L), 'these: ' + ' '.join(L) if L else 'none', r, 20, {len(L) + isk(s_[i], x) + isk(s_[j_], x): 'the two ends counted too'})
for l, f in ((1, a1), (2, a2), (2, a3), (1, a4)): rows35(l, f)
def sgl(r): a = r.sample('ABDEFGHJKMNPRTUV', 10) + r.sample('23456789', 6) + r.sample('#%&@★$', 4); r.shuffle(a); return a
def r36(q):
    row, t = q['q'].split('\n') if '\n' in q['q'] else ('', q['q']); s_ = row.split(); n = len(s_)
    m = re.fullmatch(r'The first (\d+) are written in turned order\. Which is then the (\d+)\w\w from the left\?', t)
    if m: k = int(m[1]); return (s_[:k][::-1] + s_[k:])[int(m[2]) - 1]
    m = re.fullmatch(r'Which stands exactly in the middle between the (\d+)\w\w from the left and the (\d+)\w\w from the right\?', t)
    if m: a, b = int(m[1]) - 1, n - int(m[2]); assert (a + b) % 2 == 0; return s_[(a + b) // 2]
    m = re.fullmatch(r'In a row of (\d+), which place from the (left|right) is the (\d+)\w\w to the (left|right) of the (\d+)\w\w from the (left|right)\?', t)
    N = int(m[1]); L = list(range(1, N + 1)); i = (int(m[5]) - 1) if m[6] == 'left' else N - int(m[5]); i += int(m[3]) * (1 if m[4] == 'right' else -1); assert 0 <= i < N; return str(L[i] if m[2] == 'left' else N + 1 - L[i])
@special('R36', 2, r36)
def halfturn(r):
    s_ = sgl(r); k = r.choice([8, 9, 10, 11, 12]); p = r.randint(2, k - 1)
    if 2 * p == k + 1: return
    v = s_[k - p]; o = [v, s_[p - 1]] + r.sample([x for x in s_ if x not in (v, s_[p - 1])], 3); r.shuffle(o); return ask5(' '.join(s_) + f'\nThe first {k} are written in turned order. Which is then the {o_(p)} from the left?', v, o, f'do not turn the row, turn the number: {k} + 1 − {p} = {k + 1 - p}', 25, {s_[p - 1]: 'the row not turned'})
@special('R36', 2, r36)
def midway(r):
    s_ = sgl(r); a, b = r.randint(1, 9), r.randint(1, 9); i, j_ = a - 1, 20 - b
    if (i + j_) % 2 or j_ - i < 4: return
    m = (i + j_) // 2; o = [s_[m], s_[m - 1], s_[m + 1]] + r.sample([x for x in s_ if x not in s_[m - 1:m + 2]], 2); r.shuffle(o); return ask5(' '.join(s_) + f'\nWhich stands exactly in the middle between the {o_(a)} from the left and the {o_(b)} from the right?', s_[m], o, f'places {a} and {j_ + 1} from the left; the middle is {m + 1}', 25)
@special('R36', 1, r36)
def placeonly(r):
    N = r.randint(20, 45); k = r.randint(2, 9); p = r.randint(8, N - 8); d, e, w = (r.choice(['left', 'right']) for _ in 'abc'); i = (p if e == 'left' else N + 1 - p) + (k if d == 'right' else -k)
    if not 1 <= i <= N: return
    v = i if w == 'left' else N + 1 - i; u = p - k if d == e else p + k; return item('R36', f'In a row of {N}, which place from the {w} is the {o_(k)} to the {d} of the {o_(p)} from the {e}?', v, {2 * p - u if w == e else N + 1 - 2 * p + u: 'plus and minus changed about', u if w != e else N + 1 - u: 'counted from the other end'}, r, work=f'{"same words, take away" if d == e else "different words, add"}: {p} {"−" if d == e else "+"} {k} = {u} from the {e}' + ('' if w == e else f'; {N} + 1 − {u} = {v} from the {w}'), sec=20)
# ---------- R37 number sets and word sets
def r37(q):
    t = q['q']; L = re.findall(r'\b\d{3}\b', t.split('\n')[0]); T = t.split('\n')[1]
    if 'change places' in T:
        i, j_ = (('first', 'second', 'last').index(x) for x in re.search(r'the (\w+) and the (\w+) digit change', T).groups()); N = []
        for x in L: y = list(x); y[i], y[j_] = y[j_], y[i]; N.append(int(''.join(y)))
        s_ = sorted(N); w = re.search(r'which is then the ([a-z ]+)\?', T)[1]; return str({'largest': s_[-1], 'smallest': s_[0], 'second largest': s_[-2], 'second smallest': s_[1]}[w])
    if 'rising order' in T: s_ = sorted((int(''.join(sorted(x))), x) for x in L); w = re.search(r'now gives the (\w+)', T)[1]; return s_[-1 if w == 'largest' else 0][1]
    if T.startswith('Add the first'): s_ = sorted(map(int, L)); return str(int(str(s_[-1])[0]) + int(str(s_[0])[2]))
    if T.startswith('1 is added'): k = ('first', 'second', 'last').index(re.search(r'to the (\w+) digit', T)[1]); N = [int(x) + (100, 10, 1)[k] for x in L]; return str(sum(n % 2 == 0 for n in N)) if 'even' in T else str(sum(n % 3 == 0 for n in N))
def set5(r):
    while True:
        L = [str(r.randint(112, 989)) for _ in range(5)]
        if len({x[0] for x in L}) == 5 and all('0' not in x and len(set(x)) == 3 for x in L) and len({x[2] for x in L}) >= 4: return L
@special('R37', 1, r37)
def swapd(r):
    L = set5(r); P3 = ('first', 'second', 'last'); i, j_ = r.choice([(0, 1), (0, 2), (1, 2)]); N = {}
    for x in L: y = list(x); y[i], y[j_] = y[j_], y[i]; N[''.join(y)] = x
    w = r.choice(['largest', 'smallest', 'second largest', 'second smallest']); s_ = sorted(N); v = {'largest': s_[-1], 'smallest': s_[0], 'second largest': s_[-2], 'second smallest': s_[1]}[w]
    if len(N) < 5: return
    return ask5(' '.join(L) + f'\nIn each number the {P3[i]} and the {P3[j_]} digit change places. Of the new numbers, which is then the {w}?', v, list(N), f'look at the {P3[j_] if i == 0 else "first"} digit of the old numbers first; {N[v]} becomes {v}', 25, {})
@special('R37', 2, r37)
def rising(r):
    L = set5(r); w = r.choice(['largest', 'smallest']); s_ = sorted((''.join(sorted(x)), x) for x in L); v = (s_[-1] if w == 'largest' else s_[0])
    if len({a for a, _ in s_}) < 5 or s_[-1][0][0] == s_[-2][0][0] and s_[-1][0][:2] == s_[-2][0][:2]: return
    big = max(L) if w == 'largest' else min(L); return ask5(' '.join(L) + f'\nIn each number the digits are put into rising order. Which old number now gives the {w}?', v[1], L, f'the smallest digit of each now stands first; {v[1]} becomes {v[0]}', 30, {big: f'the {w} of the old numbers'})
@special('R37', 1, r37)
def adddig(r): L = set5(r); s_ = sorted(L); v = int(s_[-1][0]) + int(s_[0][2]); return ask5(' '.join(L) + '\nAdd the first digit of the largest number and the last digit of the smallest number. What do you get?', v, num5(v, r, 1, 19), f'{s_[-1]} and {s_[0]}: {s_[-1][0]} + {s_[0][2]} = {v}', 15, {int(s_[0][0]) + int(s_[-1][2]): 'largest and smallest changed about'})
@special('R37', 2, r37)
def plusone(r):
    L = set5(r); k = r.randrange(3); a = [int(x) + (100, 10, 1)[k] for x in L]; e = r.random() < .5
    if any(x[k] == '9' for x in L): return
    v = sum(n % 2 == 0 for n in a) if e else sum(n % 3 == 0 for n in a); return ask5(' '.join(L) + f'\n1 is added to the {("first", "second", "last")[k]} digit of each number. How many of the new numbers are {"even" if e else "divisible by 3"}?', v, num5(v, r, 0, 5), ('only the last digit decides' if e else 'add the digits of each: ' + ', '.join(str(sum(map(int, str(n)))) for n in a)) + f'; the new numbers are {" ".join(map(str, a))}', 30, {sum(int(x) % 2 == 0 for x in L) if e else sum(int(x) % 3 == 0 for x in L): 'the old numbers looked at'})
W3 = 'ant arm art bag bat bed bus cab can cap cat cow cup dog ear egg fan fox gum hat hen ice ink jam jar key leg lip map mat net nut oak oil owl pan pen pig pot rat red rod sea sky sun tea tin toy van wax web zoo'.split()
def w37(q): a, t = q['q'].split('\n'); L = a.split(); L = [x[::-1] for x in L] if 'backwards' in t else L; k = re.search(r'Which is the (\w+)', t)[1]; s_ = sorted(L); return s_[{'first': 0, 'second': 1, 'third': 2, 'fourth': 3, 'last': 4}[k]]
@special('R37', 1, w37)
def dictorder(r):
    L = r.sample(W3, 5); b = r.random() < .4; N = [x[::-1] for x in L] if b else L; k = r.randint(0, 4); s_ = sorted(N)
    if len({x[0] for x in N}) == 5 and r.random() < .7: return
    return ask5(' '.join(L) + ('\nEach word is written backwards, and the new words are put in the order of a dictionary. Which is the ' if b else '\nThe words are put in the order of a dictionary. Which is the ') + ('first', 'second', 'third', 'fourth', 'last')[k] + '?', s_[k], N, 'in order: ' + ' '.join(s_), 25)
# ---------- R38 places in a queue
def r38(q):
    t = q['q']; n = [int(x) for x in re.findall(r'\d+', t)]
    if 'moves' in t: N = next(N for N in range(1, 200) if N + 1 - (n[0] + n[1] * (1 if 'to the right and' in t else -1)) == n[2]); return str(N)
    if 'passed' in t: return str(next(N for N in range(1, 300) if (N - n[2]) + 1 - n[0] == n[1]))
    if 'middle' in t: a, b = n[0], n[2] + 1 - n[1]; assert (a + b) % 2 == 0; return str((a + b) // 2)
    if 'join' in t: return str(next(N for N in range(1, 300) if N + 1 - n[0] == n[1]) + n[2])
@special('R38', 2, r38)
def moves(r): a, k, b = r.randint(6, 25), r.randint(2, 5), r.randint(5, 25); s_ = r.choice(['right', 'left']); z = a + (k if s_ == 'right' else -k); w = r.choice(WOMEN); return item('R38', f'{w} stands {o_(a)} from the left in a row. {w} moves {k} places to the {s_} and is then {o_(b)} from the right. How many people are in the row?', z + b - 1, {a + b - 1: 'the move forgotten', z + b: 'counted twice'}, r, work=f'now {z} from the left: {z} + {b} − 1 = {z + b - 1}', sec=25)
@special('R38', 2, r38)
def passed(r): a, b, c_ = r.randint(4, 30), r.randint(4, 40), r.randint(3, 15); m = r.choice(MEN); return item('R38', f'Among those who passed a test, {m} is {o_(a)} from the top and {o_(b)} from the bottom. {c_} people did not pass. How many took the test?'.replace('Among those who passed a test', 'Among those who passed'), a + b - 1 + c_, {a + b - 1: 'those who did not pass forgotten', a + b + c_: 'counted twice'}, r, work=f'{a} + {b} − 1 = {a + b - 1} passed; {a + b - 1} + {c_} = {a + b - 1 + c_}', sec=25)
@special('R38', 2, r38)
def middle(r):
    n = r.randint(20, 50); a, b = r.randint(3, 15), r.randint(3, 15); z = n + 1 - b
    if (a + z) % 2 or z - a < 6: return
    return item('R38', f'Lata is {o_(a)} from the left and Mohan {o_(b)} from the right in a row of {n} people. Ravi stands exactly in the middle between them. What is the place of Ravi from the left?', (a + z) // 2, {(a + b) // 2 if (a + b) % 2 == 0 else n // 2: 'the two numbers taken from different ends'}, r, work=f'Mohan is {z} from the left; ({a} + {z}) ÷ 2 = {(a + z) // 2}', sec=30)
@special('R38', 1, r38)
def joined(r): a, b, c_ = r.randint(6, 30), r.randint(6, 30), r.randint(2, 12); w = r.choice(WOMEN); return item('R38', f'{w} is {o_(a)} from the front and {o_(b)} from the back of a queue. Then {c_} people join at the end. How many people are in the queue now?', a + b - 1 + c_, {a + b - 1: 'the new ones forgotten', a + b + c_: f'{w} counted twice'}, r, work=f'{a} + {b} − 1 = {a + b - 1}; {a + b - 1} + {c_} = {a + b - 1 + c_}', sec=20)
