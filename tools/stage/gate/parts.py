"""Short forms for the mend scripts of a gate (mend_*.py): S steps or items, C card, cue answers, T table, L list, W worked sum of three steps."""
import glob, json
m = '−'
def S(*r): return [dict(t=t, text=s, tone=k) for t, s, k in r]
def C(t, big, tone, *subs):
    c = dict(t=t, label='', big=big, tone=tone)
    for i, (u, s) in enumerate(subs):
        k = '' if i == 0 else str(i + 1); c['sub' + k] = s
        if i: c[f'sub{i+1}At'] = u
    return c
def cue(*r): return [dict(t=t, text=s) for t, s in r]
def T(h, t0, t1, head, *rows): return dict(kind='table', heading=h, t0=t0, t1=t1, head=head, rows=[dict(t=t, tone=k, cells=c) for t, k, c in rows])
def L(h, t0, t1, *r): return dict(kind='list', heading=h, items=S(*r), t0=t0, t1=t1)
def W(h, t0, t1, g, *r): return dict(kind='calcSum', heading=h, given=dict(t=t0, text=g), steps=[dict(t=t, text=s, tone='gold' if i == len(r) - 1 else 'teal') for i, (t, s) in enumerate(r)], t0=t0, t1=t1)
def Q(h, t0, t1, head, *r): return dict(kind='cards', heading=h, cards=list(r), t0=t0, t1=t1)
def chapters(keep, out):
    """for d, o in chapters('.cache/a21keep', 'video/stage/ABM_A21/chapters'): read d (list of scenes), fill o; written back after each round."""
    for p in sorted(glob.glob(keep + '/*.js')):
        s = open(p).read(); k = s.index('= [') + 2; o = []
        yield json.loads(s[k:].rstrip().rstrip(';')), o
        open(out + '/' + p.split('/')[-1], 'w').write(s[:k] + json.dumps(o, ensure_ascii=False, indent=2) + ';\n')
