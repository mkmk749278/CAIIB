#!/usr/bin/env python3
"""English practice questions for the bank exams: written by hand in text files (never in this repo: Drive BANKJOBS/questions/source/), turned here into the form the app reads.
   bankjobs_english.py make OUT_DIR FILE…    writes <class>.json and .md, 20 questions a class, answers spread over a to e
   bankjobs_english.py blind OUT_DIR TASK_DIR [classes a task, 5]   the questions without key for a second reader
   bankjobs_english.py compare OUT_DIR ANSWER…   lines "E01 7 c" against our key, and every remark of the reader
Lines: "# E01" class · "g sec level|question|right|wrong::why …|work" · "e sec level|part / part / *wrong part / part|repair|work" (no star: no error) · "c …" a marked phrase with "no change" ("=" is right) ·
"p …" two words that change places · "s sec|text" a passage for the next five · "o|five sentences in order|why". A machine cannot prove an English answer, so nothing goes to the app before the second reader."""
import collections, json, pathlib, random, re, sys
NC, NE = 'no change', 'no error'; LAB = {'g': 'choose', 'e': 'error', 'c': 'phrase', 'p': 'swap', 's': 'passage', 'o': 'order'}
def split(ws): W = [w.split('::') for w in ws]; return [w[0] for w in W], {w[0]: w[1] for w in W if len(w) > 1}
def read(files):
    out = collections.defaultdict(list); last = collections.Counter()
    for l in '\n'.join(pathlib.Path(f).read_text() for f in files).splitlines():
        if not l.strip(): continue
        if l[0] == '#': cls = l[2:].strip(); r = random.Random('caiib-bankjobs-english-' + cls); text = None; pos = collections.Counter(); continue
        head, *f = l.split('|'); k, *h = head.split(); sec, lvl = (int(h[0]), int(h[1])) if len(h) > 1 else (30, 1); keep = None; sl = {}; st = None
        if k == 's': text, n = f[0].replace('\\n', '\n'), 0; continue
        if k == 'o':
            S, why = f[:5], f[5]; p = [0, 1, 2, 3, 4]
            while p == [0, 1, 2, 3, 4] or p[0] == 0: r.shuffle(p)
            num = {s: i + 1 for i, s in enumerate(p)}; st = 'Five sentences, mixed up:\n' + '\n'.join(f'{i + 1}: {S[s]}' for i, s in enumerate(p)); a = r.randint(1, 3); w = 'right order: ' + ' '.join(str(num[i]) for i in range(5)) + '; ' + why
            for q, v in (('Which sentence comes first?', 0), ('Which sentence comes last?', 4), ('Which sentence comes second?', 1), ('Which sentence comes third?', 2), (f'Which sentence comes just after sentence {num[2]}?', 3)): out[cls].append(dict(cls=cls, q=q, options=list('12345'), answer=num[v] - 1, work=w, slips={}, seconds=25, level=2, kind=cls + '_order', set=st))
            continue
        if k == 'g': q, ans, *ws, work = f; q = q.replace('\\n', '\n'); ws, sl = split(ws)
        elif k == 'p': q, ans, *ws, work = f; q = f'Two words must change places. Which two?\n{q}'
        elif k == 'c':
            s, ans, *ws, work = f; q = f'Which is best for the words in [ ]?\n{s}'; assert s.count('[') == 1 == s.count(']'), s
            if ans == '=': ans = NC
            else: ws.append(NC)
            keep = NC
        elif k == 'e':
            s, fix, work = f; parts = [x.strip() for x in s.split('/')]; bad = [x for x in parts if x[0] == '*']; assert len(parts) == 4 and len(bad) == bool(fix), l
            O = [x.lstrip('*') for x in parts] + [NE]; ans = bad[0][1:] if bad else NE; q = 'Which part has the error?\n' + ' / '.join(O[:4]) + '.'; work = (f'right: "{fix}"; ' if fix else 'no error; ') + work
        if k != 'e':
            O = [ans] + ws; best = None
            for _ in range(60):
                r.shuffle(O)
                if keep: O.sort(key=lambda x: x == keep)
                c = pos[O.index(ans)]
                if best is None or c < best[0]: best = (c, O[:])
            O = best[1]
        assert len(O) == 5 == len(set(map(str.lower, O))) and ans in O and work and 5 <= sec <= 60 and not set(sl) - set(O), l
        pos[O.index(ans)] += 1; x = dict(cls=cls, q=q, options=O, answer=O.index(ans), work=work, slips=sl, seconds=sec, level=lvl, kind=f'{cls}_{"passage" if text else LAB[k]}')
        if text: x['set'] = text
        out[cls].append(x)
    return out
def show(qs, key=True):
    L, old = [], None
    for i, x in enumerate(qs, 1):
        if x.get('set') != old: old = x.get('set'); L.append('\n' + (old or '') + '\n')
        L.append(f'**{i}.** {x["q"]}\n' + '   '.join(f'{"abcde"[j]}) {o}' for j, o in enumerate(x['options'])) + (f'\n→ {"abcde"[x["answer"]]}; {x["work"]}' if key else '') + '\n')
    return '\n'.join(L)
def load(d): return {p.stem: json.loads(p.read_text()) for p in sorted(pathlib.Path(d).glob('E*.json'))}
if __name__ == '__main__':
    cmd, d, *a = sys.argv[1:]; d = pathlib.Path(d)
    if cmd == 'make':
        d.mkdir(parents=True, exist_ok=True); n = collections.Counter(); seen = set()
        for c, qs in read(a).items():
            assert len(qs) == 20, (c, len(qs)); w = ' '.join(x['q'] + x['work'] for x in qs); assert '  ' not in w, c
            for x in qs: k = c + x.get('set', '') + x['q']; assert k not in seen, k; seen.add(k); n[x['answer']] += 1
            (d / f'{c}.json').write_text(json.dumps(qs, ensure_ascii=False, indent=1)); (d / f'{c}.md').write_text(f'# {c}\n' + show(qs))
        print(len(seen), 'questions', dict(sorted(n.items())))
    if cmd == 'blind':
        t = pathlib.Path(a[0]); t.mkdir(parents=True, exist_ok=True); B = load(d); k = int(a[1]) if len(a) > 1 else 5; C = list(B)
        for i in range(0, len(C), k): (t / f'{i // k + 1}.md').write_text('\n'.join(f'\n## {c}\n{show(B[c], False)}' for c in C[i:i + k]))
    if cmd == 'compare':
        B = load(d); T = '\n'.join(pathlib.Path(f).read_text() for f in a).replace('*', ''); G = {(m[1], int(m[2])): (m[3].lower(), m[4].strip()) for m in re.finditer(r'\b(E\d\d)[ .|:#]+(\d+)[ .|:)]+([a-eA-E])\b[ .|:;)–-]*([^\n]*)', T)}; bad = 0
        for c, qs in B.items():
            for i, x in enumerate(qs, 1):
                g = G.get((c, i)); key = 'abcde'[x['answer']]
                if g is None: print('NOT ANSWERED', c, i); bad += 1
                elif g[0] != key or g[1]: print('DIFFERENT' if g[0] != key else 'remark', c, i, 'key', key, 'reader', g[0], '|', x['q'].replace('\n', ' // '), x['options'], '|', g[1]); bad += g[0] != key
        print(len(G), 'answers read;', bad, 'differences'); sys.exit(bad > 0)
