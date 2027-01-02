"""The method race, part 3: reasoning (bank jobs course).   python3 tools/check/bankjobs_race3.py [OUT.json]
Puzzles are played by program: one point for each clue read (again when it was put off), each look at a drawing and each name written;
half a point for each name copied into a second drawing; one point for each extra drawing kept open. Truth: all orders are tried.
Statements: truth comes from every possible picture of three groups (none of them empty, as the exams take it)."""
import itertools, json, math, random, sys
import numpy as np
import bankjobs_race as B
from bankjobs_race import race, pick
B.RACE.clear()
nth = lambda n: f"{n}{'th' if n % 100 in (11, 12, 13) else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"
# ---------- puzzles
NAMES = 'ABCDEFGH'
class Puzzle:
    """clues: at(a,k) up(a,b,d): a is d above b / to the right of b; gap(a,b,d): d apart, side not said; not(a,k); hi(a,b): somewhere above; away(a,b): not neighbours"""
    def __init__(z, n, clues, sol, ring): z.n, z.clues, z.sol, z.ring = n, clues, sol, ring
def perms(n, ring, _c={}):
    if (n, ring) not in _c:
        P = np.array(list(itertools.permutations(range(1, n))) if ring else list(itertools.permutations(range(n))), dtype=np.int8)
        _c[n, ring] = np.hstack([np.zeros((len(P), 1), np.int8), P]) if ring else P
    return _c[n, ring]
def mask(P, c, n, ring):
    k, a, b = c[0], P[:, c[1]].astype(int), None
    if k == 'at': return a == c[2]
    if k == 'not': return a != c[2]
    b = P[:, c[2]].astype(int)
    if k == 'hi': return a > b
    d = (a - b) % n if ring else a - b
    if k == 'up': return d == c[3]
    if k == 'gap': return (d == c[3]) | (d == (n - c[3] if ring else -c[3]))
    return (d != 1) & (d != (n - 1 if ring else -1))
def maker(n, ring, nail):
    def f(r):
        P = perms(n, ring)
        while True:
            s = P[r.randrange(len(P))]; cl, Q = [], P
            kinds = ['up', 'gap', 'gap', 'up', 'gap', 'not' if not ring else 'away', 'hi' if not ring else 'away']
            if nail: cl.append(('at', (a := r.randrange(n)), int(s[a])))
            tries = 0
            while len(cl) < 9 and tries < 60:
                if cl: Q = Q[mask(Q, cl[-1], n, ring)] if tries or len(cl) == 1 else Q
                if len(Q) == 1: break
                tries += 1; k = r.choice(kinds); a, b = r.sample(range(n), 2); d = int(s[a] - s[b])
                if k == 'up': c = ('up', a, b, d % n) if ring else ('up', *((a, b, d) if d > 0 else (b, a, -d)))
                elif k == 'gap': c = ('gap', a, b, min(d % n, -d % n) if ring else abs(d))
                elif k == 'not': c = ('not', a, r.choice([i for i in range(n) if i != s[a]]))
                elif k == 'hi': c = ('hi', a, b) if d > 0 else ('hi', b, a)
                else:
                    if (d % n in (1, n - 1)) if ring else abs(d) == 1: continue
                    c = ('away', a, b)
                if c[0] in ('up', 'gap') and (c[3] > 4 or any(x[0] in ('up', 'gap') and {x[1], x[2]} == {a, b} for x in cl)): continue
                if mask(Q, c, n, ring).sum() < len(Q): cl.append(c)
            if len(Q) != 1: continue
            for c in list(cl):                                                # no clue that is not needed
                if c[0] == 'at': continue
                R = P
                for x in cl:
                    if x is not c: R = R[mask(R, x, n, ring)]
                if len(R) == 1: cl.remove(c)
            if not 5 <= len(cl) <= 8 or sum(c[0] in ('up', 'gap') for c in cl) < 4: continue
            r.shuffle(cl); return (Puzzle(n, cl, tuple(map(int, s)), ring),)
    return f
def holds(z, c, m):
    if c[1] not in m: return None
    if c[0] == 'at': return m[c[1]] == c[2]
    if c[0] == 'not': return m[c[1]] != c[2]
    if c[2] not in m: return None
    a, b = m[c[1]], m[c[2]]; d = (a - b) % z.n if z.ring else a - b
    return {'hi': a > b, 'up': len(c) > 3 and d == c[3], 'gap': len(c) > 3 and d in (c[3], (z.n - c[3]) if z.ring else -c[3]), 'away': d not in (1, z.n - 1 if z.ring else -1)}[c[0]]
def ways(z, c, m):                                                            # where can the people of this clue go in this drawing?
    h = holds(z, c, m)
    if h is not None: return [m] if h else []
    free = [i for i in range(z.n) if i not in m.values()]; out = []
    todo = [x for x in (c[1:2] if c[0] in ('at', 'not') else c[1:3]) if x not in m]
    for pos in itertools.permutations(free, len(todo)):
        q = {**m, **dict(zip(todo, pos))}
        if holds(z, c, q): out.append(q)
    return out
def use(p, z, c, cases):
    new = []
    for m in cases:
        p.look(); W = ways(z, c, m)
        for i, q in enumerate(W):
            p.s += len(q) - len(m)
            if i: p.w += len(m); p.s += 1                                     # a second drawing: everything once more
        new += W
    p.hold(len(new) - 1 if len(new) > 1 else 0); return new
BIND = ('at', 'up', 'gap')
def play(p, z, start, choose):
    """start: list of clues to begin with (None: none); choose(p, z, waiting, cases) → next clue"""
    left = list(z.clues); cases = [{}]
    for c in start: p.look(); left.remove(c); cases = use(p, z, c, cases)
    while left and not (len(cases) == 1 and len(cases[0]) >= z.n - 1 and all(holds(z, c, full(z, cases[0])) for c in left)):
        c = choose(p, z, left, cases); left.remove(c); cases = use(p, z, c, cases)
        cases = [m for m in cases if all(holds(z, x, m) is not False for x in z.clues if x not in left)]
        if len(cases) > 60: p.s += 200; break                                 # nobody goes on with sixty drawings
    out = []
    for m in cases:                                                           # the empty places
        rest = [x for x in range(z.n) if x not in m]; free = [i for i in range(z.n) if i not in m.values()]
        for pos in itertools.permutations(free):
            q = {**m, **dict(zip(rest, pos))}
            if all(holds(z, c, q) for c in z.clues): out.append(q)
        p.s += len(rest)
    t = {tuple(q[i] for i in range(z.n)) for q in out}
    if z.ring: t = {tuple((v - x[0]) % z.n for v in x) for x in t}
    return t.pop() if len(t) == 1 else None if not t else 'several'
def full(z, m):
    if len(m) == z.n: return m
    a = next(x for x in range(z.n) if x not in m); return {**m, a: next(i for i in range(z.n) if i not in m.values())}
def printed(p, z, left, cases): p.look(); return left[0]
def touches(c, m): return c[0] == 'at' or c[1] in m or (c[0] != 'not' and c[2] in m)
def ready(c, m): return (c[0] in BIND and touches(c, m)) or (c[0] in ('not',) and c[1] in m) or (c[0] in ('hi', 'away') and c[1] in m and c[2] in m)
def chain(p, z, left, cases):                                                 # the next clue, as printed, that touches somebody who is placed
    for c in left:
        p.look()
        if ready(c, cases[0]): return c
    b = [c for c in left if c[0] in BIND] or left; return b[0]
def exact(p, z, left, cases):                                                 # the same, but a clue with one place before a clue with two
    m = cases[0]; p.look(len(left)); R = [c for c in left if ready(c, m)]
    if not R: return ([c for c in left if c[0] in BIND] or left)[0]
    key = lambda c: 0 if c[0] not in BIND or c[0] == 'at' or (c[1] in m and c[2] in m) else 1 if c[0] == 'up' else 1 if one_side(z, c, m) else 2
    return min(R, key=key)
def one_side(z, c, m):
    return len(ways(z, c, m)) <= 1
def fewest(p, z, left, cases):                                                # count the places of every clue first
    p.look(2 * len(left)); return min(left, key=lambda c: (sum(len(ways(z, c, m)) for m in cases), c[0] not in BIND))
def nail(z): return [c for c in z.clues if c[0] == 'at']
def joined(z):                                                                # two clues with one person in common: a block of three, the longest
    L = [c for c in z.clues if c[0] in ('up', 'gap')]; best = None
    for c, d in itertools.permutations(L, 2):
        if {c[1], c[2]} & {d[1], d[2]}:
            k = (c[0] == 'up') + (d[0] == 'up'), c[3] + d[3]
            if best is None or k > best[0]: best = k, [c, d]
    return best[1] if best else L[:1]
def widest(z): return [max((c for c in z.clues if c[0] in ('up', 'gap')), key=lambda c: (c[3], c[0] == 'up'))]
def first(z): return [next(c for c in z.clues if c[0] in BIND)]
def busy(z):
    L = [c for c in z.clues if c[0] in ('up', 'gap')]; k = {x: sum(x in c[1:3] for c in L) for x in range(z.n)}; a = max(k, key=k.get)
    return [max((c for c in L if a in c[1:3]), key=lambda c: (c[0] == 'up', c[3]))]
def show(z):
    N = NAMES; f = lambda i: str(i + 1)
    T = dict(at=lambda c: f'{N[c[1]]} is on {f(c[2])}', up=lambda c: f'{N[c[1]]} is {c[3]} above {N[c[2]]}' if not z.ring else f'{N[c[1]]} is {c[3]} to the right of {N[c[2]]}', gap=lambda c: f'{N[c[1]]} and {N[c[2]]} are {c[3]} apart', hi=lambda c: f'{N[c[1]]} is above {N[c[2]]}', away=lambda c: f'{N[c[1]]} is not next to {N[c[2]]}')
    T['not'] = lambda c: f'{N[c[1]]} is not on {f(c[2])}'; return '; '.join(T[c[0]](c) for c in z.clues)
sol = lambda z: z.sol if not z.ring else tuple((v - z.sol[0]) % z.n for v in z.sol)
race('R01', 'Floors with one sure clue: which clue next?', show, maker(7, False, True), sol,
     ('clue after clue, as printed', '', 'always', lambda p, z: play(p, z, [], printed)),
     ('the sure one, then whoever is printed next and touches', '', 'always', lambda p, z: (p.look(3), play(p, z, nail(z), chain))[1]),
     ('the sure one, then clues with one place before clues with two', '', 'always', lambda p, z: (p.look(3), play(p, z, nail(z), exact))[1]),
     ('count the places of every clue each time', '', 'always', lambda p, z: (p.look(3), play(p, z, nail(z), fewest))[1]))
race('R05', 'A stack without a sure place: how to begin?', show, maker(7, False, False), sol,
     ('clue after clue, as printed', '', 'always', lambda p, z: play(p, z, [], printed)),
     ('begin with the first clue', '', 'always', lambda p, z: play(p, z, first(z), exact)),
     ('begin with the person named most', '', 'always', lambda p, z: (p.look(len(z.clues)), play(p, z, busy(z), exact))[1]),
     ('begin with the widest gap', '', 'always', lambda p, z: (p.look(len(z.clues)), play(p, z, widest(z), exact))[1]),
     ('join two clues into a block, then place the block', '', 'always', lambda p, z: (p.look(len(z.clues) + 2), block(p, z))[1]))
def block(p, z):                                                              # the block is joined beside the drawing: 3 names, then its places
    c, *d = joined(z)
    if not d: return play(p, z, [c], exact)
    q = B.Pen(); m = use(q, z, c, [{}]); m = use(q, z, d[0], m); left = [x for x in z.clues if x not in (c, d[0])]
    p.s += 3 + 3 * len(m) + len(m) - 1; p.hold(len(m) - 1); cases = m      # the block beside the drawing, then three names in every place
    w = Puzzle(z.n, z.clues, z.sol, z.ring); return go_on(p, w, left, cases)
def go_on(p, z, left, cases):
    left = list(left)
    while left and not (len(cases) == 1 and len(cases[0]) >= z.n - 1 and all(holds(z, c, full(z, cases[0])) for c in left)):
        c = exact(p, z, left, cases); left.remove(c); cases = use(p, z, c, cases)
    t = set()
    for m in cases:
        rest = [x for x in range(z.n) if x not in m]; free = [i for i in range(z.n) if i not in m.values()]; p.s += len(rest)
        for pos in itertools.permutations(free):
            q = {**m, **dict(zip(rest, pos))}
            if all(holds(z, c, q) for c in z.clues): t.add(tuple((q[i] - (q[0] if z.ring else 0)) % z.n for i in range(z.n)))
    return t.pop() if len(t) == 1 else 'several'
def seat(p, z, who, choose):                                                  # a ring has no first chair: put one person at the top
    p.s += 1; left = list(z.clues); cases = [{who: 0}]
    while left and not (len(cases) == 1 and len(cases[0]) >= z.n - 1 and all(holds(z, c, full(z, cases[0])) for c in left)):
        c = choose(p, z, left, cases); left.remove(c); cases = use(p, z, c, cases)
    return go_on(p, z, [], cases)
def starbusy(z): k = [sum(x in c[1:3] for c in z.clues if c[0] in BIND) for x in range(z.n)]; return k.index(max(k))
def starone(z): k = [sum(x in c[1:3] and (c[0] == 'up' or c[3] == z.n // 2) for c in z.clues if c[0] in BIND) for x in range(z.n)]; return k.index(max(k))
race('R11', 'A round table: whom to seat first?', show, maker(8, True, False), sol,
     ('clue after clue, as printed', '', 'always', lambda p, z: seat(p, z, z.clues[0][1], printed)),
     ('the first name, then whoever is printed next and touches', '', 'always', lambda p, z: seat(p, z, z.clues[0][1], chain)),
     ('the first name, then clues with one place first', '', 'always', lambda p, z: seat(p, z, z.clues[0][1], exact)),
     ('the one named most, then clues with one place first', '', 'always', lambda p, z: (p.look(len(z.clues)), seat(p, z, starbusy(z), exact))[1]),
     ('the one with the most sure clues, then clues with one place first', '', 'always', lambda p, z: (p.look(len(z.clues)), seat(p, z, starone(z), exact))[1]))
# ---------- statements: 0 = all, 1 = some, 2 = no, 3 = some not
W4 = ('All {} are {}', 'Some {} are {}', 'No {} is {}', 'Some {} are not {}')
REG = [r for r in itertools.product((0, 1), repeat=3) if any(r)]
def say(k, x, y, S):                                                          # S: the regions that are not empty
    both = any(r[x] and r[y] for r in S); only = any(r[x] and not r[y] for r in S); return (not only, both, not both, only)[k]
MODELS = [S for S in ([REG[j] for j in range(7) if m >> j & 1] for m in range(1, 128)) if all(any(r[i] for r in S) for i in range(3))]
def pictures(st): return [S for S in MODELS if all(say(k, x, y, S) for k, x, y in st)]
def state(r): k = pick(r, 0, 0, 1, 1, 2, 3); return k
def mk_syl(r):
    while True:
        a = (state(r), *pick(r, (0, 1), (1, 0))); b = (state(r), *pick(r, (1, 2), (2, 1)))
        if pictures([a, b]): return a, b, (pick(r, 0, 1, 1, 2, 2, 3, 3), *pick(r, (0, 2), (2, 0)))
spread = lambda s, x: (s[0] in (0, 2) and s[1] == x) or (s[0] in (2, 3) and s[2] == x)      # does it speak of every x?
minus = lambda s: s[0] in (2, 3)
def three_q(p, a, b, c):
    p.look(2)
    if not (spread(a, 1) or spread(b, 1)): return False
    p.look(2)
    if minus(a) + minus(b) != minus(c): return False
    for x in (0, 2):
        p.look(1 + spread(c, x))
        if spread(c, x) and not (spread(a, x) or spread(b, x)): return False
    return True
def all_pic(p, a, b, c):
    M = pictures([a, b])
    for i, S in enumerate(M):
        p.look(3)
        if not say(*c, S): return False
    return True
def plain(a, b):                                                              # the plainest picture: nothing touches that was not said to touch
    def cost(S): return sum(r[0] and r[2] for r in S) * 10 + len(S)
    return min(pictures([a, b]), key=cost)
def one_pic(p, a, b, c): p.look(6); return say(*c, plain(a, b))
def wide(a, b): return min(pictures([a, b]), key=lambda S: (-sum(r[0] and r[2] for r in S), sum(r[0] != r[2] for r in S), len(S)))
def two_pic(p, a, b, c):
    p.look(6)
    if not say(*c, plain(a, b)): return False
    p.look(3); return all(say(*c, S) for S in pictures([a, b]))               # a second try to break it
pa = lambda s: W4[s[0]].format(*['pens books cups'.split()[i] for i in s[1:]])
race('R17', 'Two statements: does it follow?', lambda a, b, c: f'{pa(a)}. {pa(b)}. So: {pa(c).lower()}?', mk_syl, lambda a, b, c: all(say(*c, S) for S in pictures([a, b])),
     ('every picture that fits', '', 'always', all_pic), ('a picture, and a second one to break it', '', 'always', two_pic), ('three questions, no picture', '', 'always', three_q), ('only the plainest picture', '', 'never', one_pic))
OPP = (3, 2, 1, 0)
def can_pic(p, a, b, c): p.look(6); S = wide(a, b) if c[0] in (0, 1) else plain(a, b); return say(*c, S)
def can_turn(p, a, b, c): p.look(); return not three_q(p, a, b, (OPP[c[0]], *c[1:]))
def can_all(p, a, b, c):
    for S in pictures([a, b]):
        p.look(3)
        if say(*c, S): return True
    return False
race('R19', 'Can it be?', lambda a, b, c: f'{pa(a)}. {pa(b)}. Possible: {pa(c).lower()}?', lambda r: (lambda a, b, c: (a, b, (pick(r, 0, 0, 1, 2), *c[1:])))(*mk_syl(r)), lambda a, b, c: any(say(*c, S) for S in pictures([a, b])),
     ('look through the pictures for one that fits', '', 'always', can_all), ('one picture, drawn to please the conclusion', '', 'always', can_pic), ('turn it round: is the opposite certain? then it cannot be', '', 'always', can_turn), ('the strict rule, as if it must follow', '', 'never', three_q))
def eo_true(a, b, c, d): M = pictures([a, b]); return not all(say(*c, S) for S in M) and not all(say(*d, S) for S in M) and all(say(*c, S) != say(*d, S) for S in M)
def same_pair(c, d): return (c[1:] == d[1:]) or (set(c[1:]) == set(d[1:]) and 1 in (c[0], d[0]) and 2 in (c[0], d[0]))
def eo_pairs(p, a, b, c, d):
    p.look(2)
    if {c[0], d[0]} not in ({1, 2}, {0, 3}) or not same_pair(c, d): return False
    return not three_q(p, a, b, c) and not three_q(p, a, b, d)
def eo_pic(p, a, b, c, d):
    M = pictures([a, b]); x = set()
    for S in M: p.look(4); x.add((say(*c, S), say(*d, S)))
    return x == {(True, False), (False, True)}
def mk_eo(r): a, b, c = mk_syl(r); return a, b, c, (pick(r, OPP[c[0]], OPP[c[0]], 0, 1, 2, 3), *(c[1:] if r.random() < .7 else c[:0:-1]))
race('R20', 'Either one or the other?', lambda a, b, c, d: f'{pa(a)}. {pa(b)}. I: {pa(c).lower()}. II: {pa(d).lower()}. Either I or II?', mk_eo, eo_true,
     ('every picture, both conclusions', '', 'always', eo_pic), ('a real pair? and neither alone certain?', '', 'always', eo_pairs), ('some and some-not taken as a pair', '', 'never', lambda p, a, b, c, d: (p.look(2), {c[0], d[0]} in ({1, 2}, {0, 3}, {1, 3}) and not three_q(p, a, b, c) and not three_q(p, a, b, d))[1]))
# ---------- signs
SG = {'>': 1, '≥': 1, '=': 0, '<': -1, '≤': -1}
def mk_sg(r):
    n = r.randint(5, 7); L = r.sample('ABCDEFGHJKMNPQRSTW', n); d = pick(r, '>≥=', '<≤=', '>≥=<', '<≤=>'); s = [r.choice(d) for _ in range(n - 1)]; i, j = sorted(r.sample(range(n), 2))
    if j - i < 2: return mk_sg(r)
    if r.random() < .5: i, j = j, i
    return ' '.join(x for t in zip(L, s + ['']) for x in t if x), L[i], r.choice('>≥=<≤'), L[j]
def between(t, x, y): t = t.split(); i, j = t.index(x), t.index(y); f = t[min(i, j) + 1:max(i, j):2]; return f if i < j else [{'>': '<', '<': '>', '≥': '≤', '≤': '≥', '=': '='}[o] for o in f[::-1]]
def sg_true(t, x, o, y):
    f = between(t, x, y); d = {SG[i] for i in f} - {0}
    if len(d) == 2: return False
    if not d: return o in '=≥≤'
    strict = any(i in '<>' for i in f); up = d == {1}; return o == ('>' if up else '<') if strict else o == ('≥' if up else '≤')
def sg_walk(p, t, x, o, y):
    f = between(t, x, y); d, strict = 0, False; p.look()
    for i in f:
        p.look(); s = SG[i]
        if s and d and s != d: return False
        d = d or s; strict |= i in '<>'
    p.look(); return o in '=≥≤' if not d else o == (('>' if strict else '≥') if d > 0 else ('<' if strict else '≤'))
def sg_dir(p, t, x, o, y):                                                    # only the signs that could hurt: first the direction, then the line below
    f = between(t, x, y); want = SG[o]; p.look(1 + (len(f) + 1) // 2)          # the eye passes two signs at a time
    if o == '=': p.look(); return all(i == '=' for i in f)
    bad = [i for i in f if SG[i] == -want]
    if bad: return False
    p.look(); strict = any(i in '<>' for i in f); eq = all(i == '=' for i in f); return o in '≥≤' if eq else (o in '<>') == strict
def sg_num(p, t, x, o, y):
    T = t.split(); v = {T[0]: 50}; c = 50
    for a, o2, b in zip(T[::2], T[1::2], T[2::2]): c += {'>': -1, '≥': -1, '=': 0, '<': 1, '≤': 1}[o2]; v[b] = c; p.look()
    p.look(2); a, b = v[x], v[y]; return {'>': a > b, '<': a < b, '≥': a >= b, '≤': a <= b, '=': a == b}[o]
def sg_all(p, t, x, o, y): p.look(len(t.split())); return sg_walk(p, t, x, o, y)
race('R22', 'A chain of signs: is it certain?', lambda t, x, o, y: f'{t}. Is {x} {o} {y} certain?', mk_sg, sg_true,
     ('write the whole chain anew, then read', '', 'always', sg_all), ('walk from letter to letter', '', 'always', sg_walk), ('hunt for one sign against you', '', 'always', sg_dir), ('put in numbers once', '', 'never', sg_num))
# ---------- family: steps up (+1) and down (−1)
REL = {'father': (1, 'm'), 'mother': (1, 'f'), 'brother': (0, 'm'), 'sister': (0, 'f'), 'son': (-1, 'm'), 'daughter': (-1, 'f')}
NM = {('U',): ('father', 'mother'), ('D',): ('son', 'daughter'), ('S',): ('brother', 'sister'), ('M',): ('husband', 'wife'), ('U', 'U'): ('grandfather', 'grandmother'), ('D', 'D'): ('grandson', 'granddaughter'), ('S', 'U'): ('uncle', 'aunt'), ('D', 'S'): ('nephew', 'niece'), ('D', 'S', 'U'): ('cousin', 'cousin')}
CUT = {('U', 'D'): ('M',), ('D', 'U'): ('S',), ('S', 'S'): ('S',), ('U', 'S'): ('U',), ('S', 'D'): ('D',), ('D', 'M'): ('D',), ('M', 'U'): ('U',)}
def shorten(w):
    w = list(w); i = 0; n = 0
    while i < len(w) - 1:
        if (w[i], w[i + 1]) in CUT: w[i:i + 2] = CUT[w[i], w[i + 1]]; i = 0; n += 1
        else: i += 1
    return tuple(w), n
def mk_fam(r):
    while True:
        R = [r.choice(list(REL)) for _ in range(3)]; w = tuple('DSU'[REL[x][0] + 1] for x in R); k, _ = shorten(w)
        if k in NM and k != ('D', 'S', 'U'):
            a = NM[k][REL[R[0]][1] == 'f']; O = [x for v in NM.values() for x in v if x != a and x != 'cousin']; O = r.sample(O, 4) + [a]; r.shuffle(O); return tuple(R), tuple(O)
fam_t = lambda R, O: NM[shorten(tuple('DSU'[REL[x][0] + 1] for x in R))[0]][REL[R[0]][1] == 'f']
def fam_tree(p, R, O): p.s += 4 + 3 + 2; p.look(2); return fam_t(R, O)
def fam_short(p, R, O): w, n = shorten(tuple('DSU'[REL[x][0] + 1] for x in R)); p.look(2 * n + 1); p.hold(n); return fam_t(R, O)
GEN = {n: (g, s) for k, v in NM.items() for s, n in zip('mf', v) for g in [sum({'U': 1, 'D': -1}.get(c, 0) for c in k)]}
def fam_count(p, R, O):
    p.look(4); g, s = sum(REL[x][0] for x in R), REL[R[0]][1]; f = [o for o in O if GEN[o] == (g, s)]; p.look(1); return f[0] if len(f) == 1 else None
def fam_mix(p, R, O): v = fam_count(p, R, O); return v if v else fam_short(p, R, O)
race('R26', 'A family chain with options', lambda R, O: f'A is the {R[0]} of B, B the {R[1]} of C, C the {R[2]} of D. A is D\'s? ({", ".join(O)})', mk_fam, fam_t,
     ('draw the tree', '', 'always', fam_tree), ('join two links at a time', '', 'always', fam_short), ('count steps up and down, man or woman; strike options; only then join', '', 'always', fam_mix), ('steps and man or woman alone', '', 'one option is left', fam_count))
# ---------- directions
D4 = ('north', 'east', 'south', 'west')
def mk_walk(r):
    d, L = r.randrange(4), []
    for i in range(r.randint(4, 6)): L.append((d, r.randint(2, 15))); d = (d + pick(r, 1, 3)) % 4
    x = sum(n * (1 if d == 1 else -1) for d, n in L if d % 2); y = sum(n * (1 if d == 0 else -1) for d, n in L if d % 2 == 0)
    k = math.isqrt(x * x + y * y); return (tuple(L),) if x and y and k * k == x * x + y * y else mk_walk(r)
def xy(L): return sum(n * (1 if d == 1 else -1) for d, n in L if d % 2), sum(n * (1 if d == 0 else -1) for d, n in L if d % 2 == 0)
def root(p, x, y): p.look(2); return math.isqrt(x * x + y * y)
def wk_draw(p, L): p.s += 2 * len(L); x, y = wk_sums(p, L); p.look(2); return root(p, x, y)
def wk_sums(p, L):
    out = []
    for ax in (0, 1):
        a = b = 0
        for d, n in L:
            if d % 2 == ax:
                if d < 2: a = p.add(a, n) if a else n
                else: b = p.add(b, n) if b else n
        p.hold(); out.append(abs(p.sub(a, b)) if a and b else a or b)
    return out[1], out[0]
def wk_run(p, L):
    x = y = 0
    for d, n in L:
        p.look(); v = n if d in (0, 1) else -n
        if d % 2: x = p.add(x, v) if x and (x > 0) == (v > 0) else (p.sub(x, -v) if x else v)
        else: y = p.add(y, v) if y and (y > 0) == (v > 0) else (p.sub(y, -v) if y else v)
        p.hold()
    return root(p, abs(x), abs(y))
def wk_net(p, L): p.look(len(L)); x, y = wk_sums(p, L); return root(p, x, y)
race('R29', 'How far from the start?', lambda L: ', '.join(f'{n} km {D4[d]}' for d, n in L), mk_walk, lambda L: math.isqrt(sum(v * v for v in xy(L))),
     ('draw the way, then measure the sides', '', 'always', wk_draw), ('keep the place after every leg', '', 'always', wk_run), ('all north-south, then all east-west', '', 'always', wk_net), ('add all the legs', '', 'never', lambda p, L: sum(n for _, n in L)))
def mk_turn(r): return (r.randrange(4), tuple(pick(r, 'left', 'right', 'left', 'right', 'round') for _ in range(r.randint(3, 6))))
TV = {'left': 3, 'right': 1, 'round': 2}
def tn_step(p, s, T):
    for t in T: p.look(2); s = (s + TV[t]) % 4
    return s
def tn_pairs(p, s, T): l, r_, u = T.count('left'), T.count('right'), T.count('round'); p.look(3); k = min(l, r_); q = (r_ - k) - (l - k) + 2 * (u % 2); q %= 4; p.look(2 if q else 1); return (s + q) % 4
race('R29', 'Many turns: which way now?', lambda s, T: f'Facing {D4[s]}; turns: {", ".join("about" if t == "round" else t for t in T)}', mk_turn, lambda s, T: (s + sum(TV[t] for t in T)) % 4,
     ('turn after turn', '', 'always', tn_step), ('strike a left with a right, turn once', '', 'always', tn_pairs))
# ---------- words in code
def mk_code(r):
    while True:
        V = r.sample('rice milk bread fruit tea sugar salt water coffee honey'.split(), 7); C = dict(zip(V, r.sample('ka mo ti ru pe zo la si nu da'.split(), 7)))
        S = [r.sample(V, 4) for _ in range(3)]; L = [(w, r.sample([C[x] for x in w], 4)) for w in S]; q = r.choice(V)
        ok = {C2 for C2 in C.values() if all((C2 in c) == (q in w) for w, c in L)}
        if len(ok) == 1 and any(q in w for w, c in L): return tuple((tuple(w), tuple(c)) for w, c in L), q, C[q]
def cd_all(p, L, q, t):                                                       # every word against every line
    words = []
    for w, c in L:
        for x in w:
            if x not in words: words.append(x)
    for x in words:
        p.look(len(L)); ok = {c for _, k in L for c in k if all((c in kk) == (x in ww) for ww, kk in L)}; p.look(2)
        if x == q: return ok.pop()
def cd_pair(p, L, q, t):                                                      # lines with exactly one common word first, strike, go on
    known = {}; 
    for (w1, c1), (w2, c2) in itertools.combinations(L, 2):
        p.look(4); W = [x for x in w1 if x in w2 and x not in known]; K = [c for c in c1 if c in c2 and c not in known.values()]
        if len(W) == 1: p.look(4); known[W[0]] = K[0]
        if q in known: return known[q]
    return cd_ask(p, L, q, t)
def cd_ask(p, L, q, t):                                                       # the asked word: in which lines? the code that is in the same lines
    p.look(len(L)); a = [c for w, c in L if q in w]; b = [c for w, c in L if q not in w]; K = list(a[0])
    for c in a[1:]: p.look(len(K)); K = [k for k in K if k in c]
    for c in b:
        if len(K) > 1: p.look(len(K)); K = [k for k in K if k not in c]
    return K[0]
race('R32', 'Words in code: one word asked', lambda L, q, t: '; '.join(f'{" ".join(w)} = {" ".join(c)}' for w, c in L) + f'. Code for {q}?', mk_code, lambda L, q, t: t,
     ('work out every word', '', 'always', cd_all), ('two lines with one common word, strike, go on', '', 'always', cd_pair), ('only the asked word: same lines, same code', '', 'always', cd_ask), ('the code in the same place', '', 'never', lambda p, L, q, t: (p.look(), next(c[w.index(q)] for w, c in L if q in w))[1]))
# ---------- rows, places, number sets
KIND = lambda c: 'sign' if c in '@#$%&*' else 'digit' if c.isdigit() else 'letter'
def mk_row(r): n = [pick(r, *'ABCDEFGHJKLMNPQRSTUVWXYZ') for _ in range(13)] + [pick(r, *'23456789') for _ in range(7)] + [pick(r, *'@#$%&*') for _ in range(5)]; r.shuffle(n); return ''.join(n), *pick(r, ('digit', 'sign'), ('sign', 'digit'), ('letter', 'sign'), ('sign', 'letter'), ('letter', 'digit'), ('digit', 'letter'))
rw = lambda s, a, b: sum(KIND(x) == a and KIND(y) == b for x, y in zip(s, s[1:]))
def rw_all(p, s, a, b): p.look(len(s)); p.look(sum(KIND(x) == a for x in s)); return rw(s, a, b)
def rw_first(p, s, a, b): p.look(len(s) // 5); p.look(2 * sum(KIND(x) == a for x in s)); return rw(s, a, b)
def rw_rare(p, s, a, b): p.look(len(s) // 5 + 1); p.look(2 * min(sum(KIND(x) == k for x in s) for k in (a, b))); return rw(s, a, b)
race('R35', 'How many of this, followed at once by that?', lambda s, a, b: f'{" ".join(s)} : {a}s followed at once by a {b}?', mk_row, rw,
     ('read the row sign by sign', '', 'always', rw_all), ('stop at every one of the first kind', '', 'always', rw_first), ('stop only at the rarer kind, look at its neighbour', '', 'always', rw_rare), ('the order turned round', '', 'never', lambda p, s, a, b: rw(s, b, a)))
def mk_lr(r):
    while True:
        n = r.randint(18, 30); a, b = pick(r, 'left', 'right'), pick(r, 'left', 'right'); k, m = r.randint(2, 9), r.randint(3, 16); v = m - k if a == b else m + k
        if 1 <= v <= n: return n, k, a, m, b
lr_t = lambda n, k, a, m, b: (m - k if a == b else m + k) if b == 'left' else n + 1 - (m - k if a == b else m + k)
def lr_fing(p, n, k, a, m, b): p.look(m); p.look(k); v = lr_t(n, k, a, m, b); p.look(v); return v
def lr_rule(p, n, k, a, m, b): p.look(); v = p.sub(m, k) if a == b else p.add(m, k); return v if b == 'left' else p.sub(n + 1, v)
def lr_each(p, n, k, a, m, b): v = m if b == 'left' else p.sub(n + 1, m); p.hold(); return p.sub(v, k) if a == 'left' else p.add(v, k)
race('R36', 'From the left, from the right', lambda n, k, a, m, b: f'A row of {n}: the {nth(k)} to the {a} of the {nth(m)} from the {b} end. Which place from the left?', mk_lr, lr_t,
     ('count with the finger', '', 'always', lr_fing), ('turn everything into places from the left', '', 'always', lr_each), ('same words: take away; different words: add', '', 'always', lr_rule), ('always add', '', 'never', lambda p, n, k, a, m, b: p.add(m, k)))
def mk_set(r): return (tuple(r.sample([x for x in range(123, 988) if '0' not in str(x) and len(set(str(x))) == 3], 5)), pick(r, (0, 1), (0, 2), (1, 2)), pick(r, 'largest', 'smallest'))
def swap(x, i, j): s = list(str(x)); s[i], s[j] = s[j], s[i]; return int(''.join(s))
def st_t(X, s, w): return (max if w == 'largest' else min)(X, key=lambda x: swap(x, *s))
def st_all(p, X, s, w): p.s += 2 * 5; p.w += 5; p.look(4); return st_t(X, s, w)
def st_dig(p, X, s, w):
    f = max if w == 'largest' else min; K = list(X)
    for i in range(3):
        p.look(len(K)); g = {x: str(swap(x, *s))[i] for x in K}; b = f(g.values()); K = [x for x in K if g[x] == b]; p.look()
        if len(K) == 1: return K[0]
race('R37', 'Digits change places: which is the largest now?', lambda X, s, w: f'{" ".join(map(str, X))}; digits {s[0] + 1} and {s[1] + 1} change places. The {w} then (old number)?', mk_set, st_t,
     ('change all five numbers', '', 'always', st_all), ('look only at the digit that will stand first', '', 'always', st_dig), ('the largest as it stands', '', 'never', lambda p, X, s, w: (p.look(5), (max if w == 'largest' else min)(X))[1]))
def mk_q(r): n = r.randint(20, 60); a = r.randint(4, n - 4); return a, n + 1 - a
race('R38', 'A place from both ends: how many in all?', lambda a, b: f'{nth(a)} from the left and {nth(b)} from the right. How many in all?', mk_q, lambda a, b: a + b - 1,
     ('before, behind, and the person', '', 'always', lambda p, a, b: (lambda x, y: (p.hold(), p.add(p.add(x, y), 1))[1])(p.sub(a, 1), p.sub(b, 1))), ('add, take one away', '', 'always', lambda p, a, b: p.sub(p.add(a, b), 1)), ('only add', '', 'never', lambda p, a, b: p.add(a, b)))
run = B.run
if __name__ == '__main__':
    res = run()
    for t in res:
        print(f"\n{t['cls']} {t['name']}   e.g. {t['example'][:150]} → {t['answer']}\n   WINNER: {t['winner']}" + ('' if t['firm'] else f"  (close: {', '.join(t['second'])})"))
        for x in t['rows']: print(f"   {x['effort']:6.1f}  {x['cover']:4.0%}  wrong {x['wrong']:3d}  {x['name']}" + (f"  (winner there {x['there']})" if 'there' in x else '') + (f"   e.g. {x['bad'][:160]}" if x['bad'] and x['wrong'] < 400 else ''))
    if len(sys.argv) > 1: json.dump(res, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1, default=str)
