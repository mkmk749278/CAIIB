"""More practice questions for the bank jobs course: many kinds a class (read from bankjobs_kinds_maths.py and bankjobs_kinds_reason.py).
   python3 tools/check/bankjobs_questions2.py make OUT_DIR [count per class, default 60, and 80 for reasoning]
   python3 tools/check/bankjobs_questions2.py check OUT_DIR
The first 20 of an old class stay as they are (bankjobs_questions.py). New kinds: the maker uses the short way; the second solver puts
EACH of the five options back into the printed text and exactly one may fit. Sums printed in the explanation are worked out too.
The banks go to Drive BANKJOBS/questions/, never into this public repo. Nobody's paper, no candidate, no teacher: all our own."""
import importlib.util, json, math, multiprocessing, pathlib, random, re, sys
from fractions import Fraction as F
def load(n, f): s = importlib.util.spec_from_file_location(n, pathlib.Path(__file__).with_name(f)); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
Q = load('questions', 'bankjobs_questions.py'); nums, SUP = Q.nums, Q.SUP
show = lambda v: Q.show(v).replace('-', '−')
KINDS, CHK = {}, {}
def item(cls, text, ans, slips, r, unit='', fixed=None, work='', sec=35):
    """as in the first file, but the right answer stands at any of the five places with the same chance"""
    if fixed: return Q.item(cls, text, ans, slips, r, unit, fixed, work, sec)
    a = F(ans); sl = {}; [sl.setdefault(F(v), w) for v, w in slips.items() if F(v) > 0 and F(v) != a and F(v).denominator <= 12]
    step = F(1, 2) if a.denominator in (2, 4) and a < 40 else F(1) if a < 20 else F(2) if a < 60 else F(5) if a < 300 else F(10) ** (len(str(int(a))) - 2)
    if step == 5 and a.denominator == 1 and r.random() < .5: step = F(2)
    k = r.randint(0, 4); keys = list(sl); r.shuffle(keys); lo, hi = [], []
    for v in keys:
        if v < a and len(lo) < k: lo.append(v)
        elif v > a and len(hi) < 4 - k: hi.append(v)
    for side_, need, z in ((lo, k, -1), (hi, 4 - k, 1)):
        m = 1
        while len(side_) < need:
            v = a + z * m * step; m += r.choice([1, 1, 2])
            if v <= 0:
                if step > 1 and a > 5: step = step / 2 if (step / 2).denominator == 1 else F(1); m = 1
                else: return None
                if m > 50: return None
                continue
            if v not in side_: side_.append(v)
    o = sorted(lo + [a] + hi); return dict(cls=cls, q=text, options=[unit + show(v) for v in o], answer=o.index(a), work=work, slips={show(v): sl[v] for v in o if v in sl}, seconds=sec)
MEN = 'Ravi Arjun Kiran Suresh Mohan Imran Joseph Vikram Naveen Gopal'.split(); WOMEN = 'Asha Lata Meena Divya Fatima Anita Kavya Rekha Sunita Mary'.split()
class V(dict): __getattr__ = dict.__getitem__
R = lambda lo, hi, step=1: range(lo * step, hi * step + 1, step)
LOGO = lambda x: re.sub(r'([\d,]+) ([\d]+/\d+)', r'\1+\2', x)
def value(o):                                   # a printed option as a number: 1,200 · ₹300 · 33 1/3 · 3 : 4 · 12.5
    o = o.replace('₹', '').replace(',', '').strip()
    if ':' in o: a, b = o.split(':'); return F(int(a), int(b))
    m = re.fullmatch(r'(?:(\d+(?:\.\d+)?) ?)?(?:(\d+)/(\d+))?', o); return F(m[1] or 0) + (F(int(m[2]), int(m[3])) if m[2] else 0)
def side(s):
    s = re.sub(r'(\d+/\d+) of (\d)', r'(\1) × \2', s); s = re.sub(r'(\d+(?:\.\d+)?)% of (\d[\d,.]*)', r'(\1/100) × \2', s); return Q.line(s)
def EQ(n, x, t):                                # the option in the place of the question mark; both sides must agree
    a, b = t.split('\n')[0].replace('?', f'({x.numerator}/{x.denominator})' if x.denominator > 1 else str(x.numerator)).split(' = '); b = b.split('  ')[0]; return side(a) == side(b)
def ratios(x, s, r):
    k = r.randint(0, 4); c_ = list({F(a, b) for a in range(1, 12) for b in range(1, 12)} - {x}); near_ = [z for z in c_ if abs(math.log(z / x)) < .9]; r.shuffle(near_); near_ = list(s) + near_
    lo = list(dict.fromkeys(z for z in near_ if z < x))[:k]; hi = list(dict.fromkeys(z for z in near_ if z > x))[:4 - k]; return sorted(lo + [x] + hi) if len(lo) + len(hi) == 4 else None
def kind(cls, lvl, sec, text, vs, ans, chk, work, slips=None, ok=None, der=None, frac=False, fmt=None, fill=None):
    """vs: what each letter may be. ans: the short way. chk(numbers of the text, option, text): the story told with the option."""
    name = f'{cls}_{sum(k[0] == cls for k in KINDS.values()) + 1}'
    KINDS[name] = (cls, lvl)
    def f(r):
        for _ in range(4000):
            v = V({k: r.choice(list(x)) for k, x in vs.items()}); v['M'], v['M2'] = r.sample(MEN, 2); v['W'], v['W2'] = r.sample(WOMEN, 2)
            if ok and not ok(v): continue
            if der: v.update(der(v))
            if any(isinstance(z, F) and z.denominator > 1 for z in v.values()): continue
            for k, z in v.items():
                if isinstance(z, F): v[k] = int(z)
            x = F(ans(v))
            if x <= 0 or (x.denominator > 1 and not frac) or x.denominator > 9: continue
            t = (r.choice(text) if isinstance(text, list) else text).format(**v); s = {F(a): b for a, b in (slips(v, x) if slips else {}).items()}; s = {a: b for a, b in s.items() if a != x and a > 0 and a.denominator <= 12 and (a.denominator == 1 or x.denominator > 1 or fmt)}
            if fmt == 'ratio':
                o = ratios(x, s, r)
                if not o: continue
                sh = lambda z: f'{z.numerator} : {z.denominator}'; q = dict(cls=cls, q=t, options=[sh(z) for z in o], answer=o.index(x), work=work(v, x), slips={sh(a): b for a, b in s.items() if a in o}, seconds=sec)
            else: q = item(cls, t, x, s, r, work=work(v, x), sec=sec)
            if q: q['slips'] = {k: w for k, w in q['slips'].items() if k in q['options']}; return dict(q, kind=name, level=lvl)
    CHK[name] = EQ if chk == 'EQ' else chk; Q.MAKE.setdefault(cls, []); MORE.setdefault(cls, []).append((name, f))
MORE = {}
def special(cls, lvl, chk):                     # a kind with its own maker; chk(question) -> the right option as printed
    def w(f):
        name = f'{cls}_{sum(k[0] == cls for k in KINDS.values()) + 1}'; KINDS[name] = (cls, lvl); CHK[name] = ('text', chk)
        def g(r):
            for _ in range(4000):
                q = f(r)
                if q: return [dict(x, cls=cls, kind=name, level=lvl) for x in q] if isinstance(q, list) else dict(q, cls=cls, kind=name, level=lvl)
        MORE.setdefault(cls, []).append((name, g)); return f
    return w
def fixed(t, opts, ans, work, slips=None, sec=30): return dict(q=t, options=opts, answer=opts.index(ans), work=work, slips={k: v for k, v in (slips or {}).items() if k in opts and k != ans}, seconds=sec)
pc = lambda a, p: F(a * p, 100)
c = lambda x: show(x)
for z_ in ('maths', 'reason'): exec(pathlib.Path(__file__).with_name(f'bankjobs_kinds_{z_}.py').read_text())
# ---------- check, make
def sums(w):                                    # every "a × b = c" in an explanation
    for a, b in re.findall(r'(?<![\d/²³√] )(?<![\w%)])((?:\(?[\d,.]+(?: \d+/\d+|/\d+)?\)? [×÷+−] )+\(?[\d,.]+(?: \d+/\d+|/\d+)?\)?) = ₹?(−?[\d,]+(?:\.\d+)?(?: \d+/\d+|/\d+)?)(?![\d%]*[²³])', w):
        try: l = Q.line(a); g = Q.line(b.rstrip('.,'))
        except Exception: continue
        if l != g: return f'{a} = {b}'
def fault(q):
    if 'level' not in q: return Q.fault(q)
    o = q['options']
    if len(set(o)) != 5: return 'options not five different ones'
    if re.search(r'(^|[ (])-\d', q['work'] + ' '.join(o)): return 'a hyphen for a minus sign'
    w = sums(q['work'])
    if w: return 'explanation: ' + w
    try:
        h = CHK[q['kind']]
        if isinstance(h, tuple): g = h[1](q); return None if g == o[q['answer']] else f'solver says {g}'
        hit = []
        t = q.get('set', '') + '\n' + q['q'] if 'set' in q else q['q']
        for i, z in enumerate(o):
            try: good = h(nums(q['q']), value(z), t)
            except (ZeroDivisionError, AssertionError, ValueError): good = False
            if good: hit.append(i)
    except Exception as e: return f'not solved: {type(e).__name__} {e}'
    return None if hit == [q['answer']] else f'options that fit: {[o[i] for i in hit]}, key {o[q["answer"]]}'
def bank(a):
    cls, count = a; old = [dict(q) for q in Q.bank(cls, 20)] if cls in Q.CLASSES else []; r = random.Random('caiib-bankjobs-2-' + cls); out, lost = [], []; seen = {x.get('set', '') + x['q'] for x in old}; seenset = set(); ks = MORE.get(cls, []); got = {n: 0 for n, _ in ks}; miss = {n: 0 for n, _ in ks}; pos = [0] * 5
    while len(old) + len(out) < count and ks:
        live = [k for k in ks if miss[k[0]] < 60]
        if not live: break
        n, f = min(live, key=lambda k: got[k[0]]); q = f(r); new = q if isinstance(q, list) else [q] if q else []
        if not new: miss[n] += 1; continue
        if any(x.get('set', '') + x['q'] in seen for x in new): miss[n] += 1; continue
        bad = [x for x in map(fault, new) if x]
        if bad: lost.append((n, bad[0], new[0]['q'][:90])); miss[n] += 5; continue
        if len(new) == 1 and 'set' not in new[0] and max(pos) > 3 and sum(pos) and pos[new[0]['answer']] > .3 * (count - len(old)): miss[n] += 1; continue
        for x in new: pos[x['answer']] += 1; seen.add(x.get('set', '') + x['q'])
        got[n] += len(new); out += new
    single = sorted([x for x in out if 'set' not in x], key=lambda x: x['level']); return cls, old + single + [x for x in out if 'set' in x], lost, got
def again(p): return p.stem, [(q['answer'], fault(q), q.get('kind', 'set')) for q in json.loads(p.read_text())]
def run(mod_fault=fault):
    out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True); bad = 0; n = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[1] == 'make' else 60; cl = sorted(MORE)
    with multiprocessing.Pool() as m:
        if sys.argv[1] == 'make':
            for cls, qs, lost, got in m.imap(bank, [(x, n + 20 * (x[0] == 'R' and n == 60)) for x in cl], 1):
                (out / f'{cls}.json').write_text(json.dumps(qs, ensure_ascii=False, indent=1)); (out / f'{cls}.md').write_text(Q.md(cls, qs).replace('bankjobs_questions.py', 'bankjobs_questions2.py'))
                if len(qs) < n or len(lost) > 9 or 0 in got.values(): print(cls, len(qs), 'dropped', len(lost), {k: v for k, v in got.items() if v < 3}, *lost[:3], sep='\n   ')
        tot = 0; sp = [0] * 5; kn = {}
        for cls, rows in m.imap(again, sorted(p for p in out.glob('*.json') if p.stem in MORE), 1):
            for i, (k, f, z) in enumerate(rows, 1):
                tot += 1; sp[k] += 1; kn.setdefault(cls, set()).add(z)
                if f: bad += 1; print('FAULT', cls, i, f)
    print(f'{tot} questions, {len(kn)} classes, {sum(map(len, kn.values()))} kinds, fewest in a class {min(map(len, kn.values()))}; {bad} faults; right answer at a to e: {sp}'); sys.exit(bool(bad))
if __name__ == '__main__': run()
