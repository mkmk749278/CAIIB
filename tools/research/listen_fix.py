#!/usr/bin/env python3
"""Fixes from a fresh listener's report, for any subject.
  listen_fix.py show abfm C09 r2 [brbl C01 r2 …]   every OLD / NEW edit with its line id, and the pause notes; reads research/<s>/inbox/gemini_<S>_LISTEN_<ID>_<r>*.md
  listen_fix.py apply < edits.txt                  put edits in, blocks as below; nothing is written for a class if one of its blocks fails
      @ abfm C09 r2          class and round
      + 0 2 3                take these edits of the report as they stand
      N014 = new text        the whole spoken line
      N014 ~ old >> new      part of the spoken line
      N014 > cue line        the whole cue ('> ' is added)
      N014 H 9               the pause of that line in seconds (0 takes it out)
      N014a + text || cue    a new line after N014 (or after N014a's predecessor by id)
      N014 -                 take the line out
  listen_fix.py lock abfm C09 "9 / 9 / 9 (r2)"     head line to LOCKED (c4)"""
import re, sys, glob, difflib
from pathlib import Path
R = Path(__file__).resolve().parents[2]
sp = lambda s, i: R / f'course/{s}/{i[0]}/{i}/script_class.md'
q = lambda t: t.replace('\\', '').replace('**', '').replace('’', "'").replace('“', '"').replace('”', '"').replace('\ufeff', '')
NUM = set('one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore'.split())
def report(s, i, r): return '\n'.join(q(Path(p).read_text()) for p in sorted(glob.glob(str(R / f'research/{s}/inbox/gemini_{s.upper()}_LISTEN_{i}_{r}*.md'))))
def edits(t):
    k = re.search(r'(?mi)^\W*part 2\b', t); t2 = t[k.start():] if k else t
    j = re.search(r'(?mi)^\W*part 3\b', t2); body = t2[:j.start()] if j else t2
    out = []
    for m in re.finditer(r'(?s)OLD\W*?:(.*?)NEW\W*?:(.*?)(?=\n[^\n\w]*(?:\d+\.)?\W*(?:Why|OLD|Reason)\b|["*(_ —-]*(?:Why|WHY|Reason)\**:|\n\s*\n|\Z)', body):
        x = [' '.join(re.sub(r'\s*\((?:pause|\d+ s)[^)]*\)', '', z).split()).strip(' `"-_*') for z in m.groups()]
        out.append((*x, re.findall(r'\(pause (\d+)', m[2])))
    return out, (t2[j.start():] if j else ''), body
def lines(t): return [(m[1], m[2], m[3].strip()) for m in re.finditer(r'(?m)^([NRM]\d+\w*) · (.*)\n((?:>.*\n?)*)', t)]
W = lambda x: re.findall(r"[a-z']+", x.lower())
def place(o, L):
    for a, (n, x, c) in enumerate(L):
        if o in q(x): return [n], 1.0
    best = (0, None)
    for a in range(len(L)):
        for k in (1, 2, 3, 4):
            seg = ' '.join(x for _, x, _ in L[a:a + k]); v = difflib.SequenceMatcher(None, W(o), W(seg)).ratio()
            if v > best[0] + .02: best = (v, [n for n, _, _ in L[a:a + k]])
    return best[1] or ['?'], best[0]
def show(s, i, r):
    t = report(s, i, r); L = lines(sp(s, i).read_text()); E, P, body = edits(t); print(f'\n######## {s} {i} {r}  ({len(E)} edits)')
    n1 = len(re.findall(r'OLD', body)); 
    if n1 != len(E): print(f'!! {n1} OLD marks, {len(E)} read:\n' + body)
    for k, (o, n, h) in enumerate(E):
        ids, v = place(o, L); f = '' if v == 1 else f' [{"over " + str(len(ids)) + " lines" if len(ids) > 1 else "near"} {v:.2f}]'
        d = [w for w in set(W(n)) ^ set(W(o)) if w in NUM]
        print(f'{k}. {" ".join(ids)}{f}{" NUMBERS " + " ".join(d) if d else ""}\n   - {o}\n   + {n}' + (f'  [pause {h}]' if h else ''))
    print('PAUSES:')
    for it in re.split(r'\n(?=\W*(?:\d+\.|-|Pause)\s)', P):
        if not re.search(r'\(?pause', it, re.I) or len(it) < 60: continue
        c = ' '.join(it.split()); m = re.search(r'["`(“]+([^"`]{12,}?)\s*\((?:pause )?(\d+)', c) or re.search(r'["`]([^"`]{12,})["`]', c)
        k = None
        if m:
            ask = re.split(r'(?<=[.?])\s+', m[1].strip())[-1]
            for z, (n, x, cu) in enumerate(L):
                if 'H:' in cu and ask.strip(' ."`') in q(x): k = z
            if k is None: k = max(range(len(L)), key=lambda z: difflib.SequenceMatcher(None, W(m[1]), W(L[z][1])).ratio() if 'H:' in L[z][2] else 0)
        print(' *', c[:2600])
        if k is not None:
            for n, x, cu in L[max(0, k - 2):k + 2]: h = re.search(r'H: (\d+)', cu); print(f'       {n}{" [H " + h[1] + "]" if h else ""} {x}')
def apply(txt):
    for b in re.split(r'(?m)^@ ', txt)[1:]:
        head, *rows = b.split('\n'); s, i, r = head.split(); p = sp(s, i); t = p.read_text(); err = []; n = 0; E = None
        def find(i_): return re.search(rf'(?m)^{i_} · (.*)\n((?:>.*(?:\n|$))*)', t)
        for row in rows:
            row = row.rstrip()
            if not row.strip() or row.startswith('#'): continue
            if row.startswith('+ '):
                E = E or edits(report(s, i, r))[0]
                for k in map(int, row[2:].split()):
                    o, w, h = E[k]; ids, v = place(o, lines(t)); m = find(ids[0])
                    if v == 1 and q(m[1]).count(o) == 1: a = q(m[1]).index(o); x = m[1][:a] + w + m[1][a + len(o):]
                    elif len(ids) == 1 and v > .8: x = w
                    else: err.append(f'{k}: not one line ({ids}, {v:.2f})'); continue
                    t = t[:m.start(1)] + x + t[m.end(1):]; n += 1
                continue
            m = re.match(r'([NRM]\d+\w*) (=|~|>|H|\+|-) ?(.*)$', row)
            if not m: err.append('unread: ' + row); continue
            i_, op, v = m.groups(); g = find(i_)
            if op == '+':
                x, _, c = v.partition(' || '); base = re.match(r'[NRM]\d+', i_)[0]
                fam = [y for y, _, _ in lines(t) if re.fullmatch(base + '[a-z]*', y) and y < i_]
                if g or not fam: err.append(f'{i_}: exists or no line before it'); continue
                g = find(fam[-1]); t = t[:g.end()].rstrip('\n') + f'\n\n{i_} · {x}\n> {c or "same card"}\n' + ('\n' if not t[g.end():].startswith('\n') else '') + t[g.end():]; n += 1; continue
            if not g: err.append(f'{i_}: no such line'); continue
            if op == '=': t = t[:g.start(1)] + v + t[g.end(1):]
            elif op == '-': t = t[:g.start()] + t[g.end():].lstrip('\n')
            elif op == '>': t = t[:g.start(2)] + '> ' + v + '\n' + t[g.end(2):]
            elif op == '~':
                o, _, w = v.partition(' >> ')
                if g[1].count(o) != 1: err.append(f'{i_}: "{o}" stands {g[1].count(o)} times in: {g[1]}'); continue
                t = t[:g.start(1)] + g[1].replace(o, w) + t[g.end(1):]
            elif op == 'H':
                c = re.sub(r' · H: \d+ s', '', g[2]).rstrip('\n')
                if v != '0': c = c.split('\n')[0] + f' · H: {v} s' + ''.join('\n' + z for z in c.split('\n')[1:])
                t = t[:g.start(2)] + c + '\n' + t[g.end(2):]
            n += 1
        if err: print(f'{s} {i}: NOT WRITTEN'); [print('   ', e) for e in err]
        else: p.write_text(t); print(f'{s} {i}: {n} edits in')
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'show':
        for k in range(1, len(a), 3): show(*a[k:k + 3])
    elif a[0] == 'lines':  # lines abfm C10 N012-N020 N033 brbl C01 N004 …
        s = i = None; k = 1
        while k < len(a):
            if a[k] in ('abfm', 'brbl', 'abm', 'bfm'): s, i = a[k:k + 2]; k += 2; L = lines(sp(s, i).read_text()); print('##', s, i); continue
            x, _, y = a[k].partition('-'); y = y or x; k += 1
            z = [n for n, _, _ in L]
            for n, t_, c in L[z.index(x):z.index(y) + 1]: print(f'{n} {t_}\n    {c}')
    elif a[0] == 'apply': apply(sys.stdin.read())
    elif a[0] == 'lock':
        p = sp(a[1], a[2]); t = p.read_text(); t = re.sub(r'CLASS EDITION \(\w+, with', 'CLASS EDITION (c4, with', t, count=1)
        t, k = re.subn(r'(?m)^- Status: .*$', f'- Status: **LOCKED (25 Dec 2026)** · fresh listeners {a[3]}, their points mended', t, count=1); p.write_text(t); print(a[2], 'locked' if k else 'NO STATUS LINE')
