#!/usr/bin/env python3
"""Who heard a class, and does it meet the lock rule: two DIFFERENT Geminis, each with every score 8 or more and
with real faults quoted (a report that finds nothing does not count, nor one from a model below Neon) (25 Dec 2026).

The Gemini of a listen comes from the `working_G<n>` note it saves in the job's Drive folder just before its answer; the scores
from the saved report (lock_class.score). Found on 25 Dec 2026: the pool had given second listens to the Gemini that did the first.
  listeners.py audit abfm brbl        every written class, sorted into groups (a listen without a note counts as unknown, not as good)
  listeners.py models abfm brbl       which model each Gemini named in its reports
  listeners.py audit abfm --ids       the class ids of each group on one line
"""
import collections, datetime, glob, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(R / 'tools/research'))
import lock_class, listen_fix  # noqa: E402

def empty(s, i, r):
    """A report that names no fault: no line edit and fewer than three quoted lines. 25 Dec 2026: 49 of Gemini 1's 165 good reports were
    like that, none of Gemini 2, 4 or 5's; a strict listener always finds some lines, so such a report does not count for a lock."""
    t = listen_fix.report(s, i, r); return not listen_fix.edits(t)[0] and len(re.findall(r'"[^"\n]{25,}"', t)) < 3

def secs(a, b):
    f = lambda x: datetime.datetime.fromisoformat(x[:19]); return (f(b) - f(a)).total_seconds()

def model(s, i, r):
    """The model a report names in its first lines (asked since 25 Dec 2026, 8:25 PM IST; the owner accepts Neon or stronger only) -> 'neon', 'not known', '' if none is named.
    A model's word about itself can be wrong: the name at the top of the Gemini app is the proof."""
    m = re.search(r'Model:\W*([^\n]{2,60})', listen_fix.report(s, i, r)[:600]); return m[1].strip(' .*`').lower() if m else ''

LIGHT = re.compile(r'helium|hydrogen|flash|lite|nano|\bfast\b')

def notes():
    """{'BRBL_LISTEN_C29': [(round, gemini)]} from the Drive folders."""
    ev = collections.defaultdict(list)
    for x in json.loads(lock_class.rc('lsjson', '-R', '--files-only', '--no-mimetype', '--fast-list', '--include', '/{ABFM,BRBL}_LISTEN_*/**', 'gd:_gemini/handoff') or '[]'):
        d, n = x['Path'].split('/', 1); ev[d].append((x['ModTime'], n))
    out = {}
    for d, L in ev.items():
        g = '?'; o = []
        last = ''  # an answer without a note before it: the note may come within three minutes after it (BRBL A15 r2, 25 Dec 2026)
        for when, n in sorted(L):
            if m := re.match(r'working_G(\d)', n):
                if o and o[-1][1] == '?' and secs(last, when) < 180: o[-1] = (o[-1][0], m[1])
                else: g = m[1]
            elif m := re.match(r'from_gemini_\w+?_(r\d+)(?:\.|_|$)', n): o.append((m[1], g)); g = '?'; last = when
        out[d] = o
    return out

def heard(s, i, N):
    o = []
    for r, g in N.get(f'{s.upper()}_LISTEN_{i}', []):
        f = R / f'research/{s}/inbox/gemini_{s.upper()}_LISTEN_{i}_{r}.md'
        if g == '?' and f.exists() and (m := re.search(r'Listener: \**Gemini (\d)', f.read_text()[:600])): g = m[1]  # since 25 Dec 2026, 6:15 PM the answer itself names its Gemini
        v = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', lock_class.score(f.read_text()))] if f.exists() else []
        o.append((r, g, v, len(v) >= 3 and min(v) >= 8 and not empty(s, i, r) and not LIGHT.search(model(s, i, r))))
    return o

def good(H):
    return len({g for _, g, _, ok in H if ok and g != '?'}) > 1

def group(H):
    ok = [h for h in H if h[3]]; ears = {h[1] for h in H if h[1] != '?'}
    if good(H): return '1 meets the rule: two different at 8+'
    if not ok: return '2 never heard at 8+'
    if len(H) == 1: return '3 heard once'
    return '4 same Gemini each time' if len(ears) < 2 else '5 two different heard it, only one of them at 8+'

def audit(a):
    N = notes(); ids = '--ids' in a; passed = {}
    for s in [x for x in a if x in ('abfm', 'brbl')]:
        out = collections.defaultdict(list)
        for p in sorted(glob.glob(str(R / f'course/{s}/*/*/script_class.md'))):
            i = p.split('/')[-2]; H = heard(s, i, N); out[group(H) if H else '6 not heard yet'].append(i)
            if not good(H): passed[f'{s.upper()}_LISTEN_{i}'] = sorted({g for _, g, _, ok in H if ok and g != '?'})
        for k in sorted(out): print(f'{s} {k}: {len(out[k])}' + ('  ' + ' '.join(out[k]) if ids else ''))
    if ids and {'abfm', 'brbl'} <= set(a):  # for the pool: who already gave a good listen to a class that is still open
        (R / 'research/listeners_passed.json').write_text(json.dumps(passed, indent=0, sort_keys=True) + '\n')

def models(a):
    """How many reports name which model, for each Gemini."""
    N = notes(); C = collections.Counter()
    for s in [x for x in a if x in ('abfm', 'brbl')]:
        for k, L in N.items():
            if k.startswith(s.upper()):
                for r, g, _, _ in heard(s, k.split('_LISTEN_')[1], N): C[g, model(s, k.split('_LISTEN_')[1], r) or 'none named'] += 1
    for (g, m), n in sorted(C.items()): print(f'Gemini {g}: {m}: {n}')

if __name__ == '__main__': (models if sys.argv[1:2] == ['models'] else audit)(sys.argv[2:])
