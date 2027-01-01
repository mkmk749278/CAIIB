#!/usr/bin/env python3
"""Reads the questions a Gemini wrote for the app and tests what a machine can (PLAYBOOK §9, "Tests for all subjects").

  python3 tools/app/quiz_check.py pull                fetch new answers from Drive into .cache/quiz/in/ (never into git)
  python3 tools/app/quiz_check.py bfm/B07 [-v]        check one class; no name: every class fetched
Good questions go to .cache/quiz/ok/<subject>.<class>.json; the faults are printed."""
import json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; IN, OK = R / '.cache/quiz/in', R / '.cache/quiz/ok'
sys.path.insert(0, str(R / 'tools/app')); import quiz_job
KEYS = ['USE', 'TOPIC', 'LINES', 'STORY', 'ASK', 'STATEMENT', 'THEN', 'A', 'B', 'C', 'D', 'RIGHT', 'KEYS', 'BOARD', 'WHY', 'ANSWER', 'TOLERANCE', 'UNIT', 'SLIP', 'NOTE']
num = lambda s: float(re.sub(r'[,\s₹%]', '', s))

def text(f):
    if f.suffix != '.docx': return f.read_text(encoding='utf-8')
    import docx
    return '\n'.join(p.text for p in docx.Document(f).paragraphs)
def unroll(l):
    """Some Geminis lose the line breaks: 'Q: x USE: quiz TOPIC: … A: … B: …' on one line."""
    if not re.match(r'^\W*Q:\s*\S+\s+USE:', l): return l
    l = re.sub(r'\s(%s):\s' % '|'.join(k for k in KEYS if len(k) > 1), r'\n\1: ', l); m = re.search(r'\sA:\s.*?\sB:\s.*?\sC:\s.*?\sD:\s', l, re.S)
    if m and 'RIGHT:' in l: h, x = l[:m.start()], l[m.start():]; l = h + re.sub(r'(?s)^\sA:\s(.*?)\sB:\s(.*?)\sC:\s(.*?)\sD:\s', r'\nA: \1\nB: \2\nC: \3\nD: ', x)
    return l
def parse(t):
    t = re.sub(r'[*`]{1,3}|\\(?=[^\w\s])|\u200b', '', t).replace('\u00a0', ' '); out = []; q = k = None
    for l in t.split('\n'):
        for l in re.split(r'[\v\n]', unroll(l)):
            l = l.strip().lstrip('-•').strip()
            m = re.match(r'^#*\s*Q:\s*(\S+)', l)
            if m: q = {'id': m[1]}; out.append(q); k = None; continue
            if re.match(r'^#*\s*DOUBTS', l): q = None
            if q is None or not l: continue
            m = re.match(r'^(%s):\s*(.*)$' % '|'.join(KEYS), l)
            if m:
                k = m[1]
                if k in ('STATEMENT', 'SLIP'): q.setdefault(k, []).append(m[2].strip())
                else: q[k] = m[2].strip()
            elif k and k not in ('STATEMENT', 'SLIP'): q[k] = (q[k] + ' ' + l).strip()
    return out
def calc(items):  # [(id, keys)] on the same calculator as the app
    js = f"const {{Calc}}=require('{R}/app/mock/calc.js');const a={json.dumps(items)};console.log(JSON.stringify(a.map(([i,k])=>{{try{{const c=new Calc();k.trim().split(/\\s+/).forEach(x=>c.press(x));return [i,c.value,c.shown]}}catch(e){{return [i,null,String(e)]}}}})))"
    return {i: (v, s) for i, v, s in json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)}
def keys(s): return ' '.join(re.sub(r'(\d|\.)', r' \1 ', s.replace('*', '×').replace('/', '÷').replace('-', '−').replace('–', '−').replace(',', '')).split())

def check(x, verbose=False):
    s, i = x.split('/'); f = next(iter(sorted((IN / f'{s}.{i}').glob('*'))), None)
    if not f: return print(x, 'no answer')
    t = text(f); Q = parse(t); _, job = quiz_job.build(x); lines = {m[1]: m[2] for m in re.finditer(r'^([A-Z]{1,2}\d+\w*) · (.*)$', job, re.M)}; spoken = ' '.join(lines.values())
    good, bad, at, longest = [], [], [0] * 4, 0; C = calc([(q['id'], keys(q['KEYS'])) for q in Q if q.get('KEYS')])
    for n, q in enumerate(Q, 1):
        F = []; o = {'id': f'{s}.{i}-{n}', 'use': q.get('USE', '').lower(), 'topic': q.get('TOPIC', ''), 'c': i if s == 'bfm' else f'{s}.{i}', 'q': q.get('ASK', ''), 'board': q.get('BOARD', ''), 'why': q.get('WHY', ''), 'src': re.findall(r'[A-Z]{1,2}\d+\w*', q.get('LINES', ''))}
        if q.get('STORY'): o['story'] = q['STORY']; o['case'] = True
        if q.get('STATEMENT'): o['list'] = [re.sub(r'^\(?\d[.)]\s*', '', z) for z in q['STATEMENT']]; o['ask'] = q.get('THEN', '')
        for k in ('q', 'topic', 'board', 'why'):
            if not o[k]: F.append('no ' + k)
        if o['use'] not in ('quiz', 'exam'): F.append('USE')
        if len(o['board']) > 54: F.append(f"board {len(o['board'])} letters")
        if not o['src'] or any(z not in lines for z in o['src']): F.append('lines ' + ' '.join(z for z in o['src'] if z not in lines))
        if re.search(r'\bN\d{3}|the class|this lesson|line \d', ' '.join([o['q'], o['why'], o['board']])): F.append('speaks of the class')
        if 'ANSWER' in q:
            try: o.update(ans=num(q['ANSWER']), show=q['ANSWER'].strip(), tol=num(q.get('TOLERANCE', '0.01')) + 1e-4, unit=q.get('UNIT', ''), slips=[])
            except ValueError: F.append('answer is no number: ' + q['ANSWER']); bad.append((q['id'], F)); continue
            for z in q.get('SLIP', []):
                v, _, w = z.partition('|')
                try: v = num(v)
                except ValueError: F.append('slip ' + z[:30]); continue
                if abs(v - o['ans']) <= o['tol'] * 2: F.append(f'slip {v} is the answer')
                o['slips'].append({'v': v, 'tol': o['tol'], 'why': w.strip()})
            if not q.get('KEYS'): F.append('no keys')
        else:
            O = [q.get(k, '').partition('|') for k in 'ABCD']; r = 'ABCD'.find(q.get('RIGHT', 'x')[:1])
            if r < 0 or not all(a[0].strip() for a in O): F.append('options'); bad.append((q['id'], F)); continue
            o['opts'] = [{'t': a[0].strip(), **({'why': a[2].strip()} if k != r else {})} for k, a in enumerate(O)]; o['a'] = r; at[r] += 1
            if len({z['t'].lower() for z in o['opts']}) < 4: F.append('same option twice')
            if any(not z.get('why') for k, z in enumerate(o['opts']) if k != r): F.append('no reason for a wrong option')
            if re.search(r'\b(all|none|both) of (these|the above)', ' '.join(z['t'] for z in o['opts']), re.I): F.append('all / none of these')
            L = [len(z['t']) for z in o['opts']]; longest += L[r] > 1.25 * max(L[:r] + L[r + 1:])
        if q.get('KEYS'):
            o['keys'] = keys(q['KEYS']); v, show = C[q['id']]; want = [o['ans']] if 'ans' in o else [num(z) for z in re.findall(r'\d[\d,]*\.?\d*', o['opts'][o['a']]['t'])]
            if v is None or not any(abs(y - w) <= o.get('tol', 0) + 10 ** -len((str(w).split('.') + [''])[1]) * .51 for w in want for y in (v, -v, v / 1e5, v / 1e7)): F.append(f'keys give {show}, answer {want}')
        (bad if F else good).append((q['id'], F) if F else o)
    OK.mkdir(parents=True, exist_ok=True); (OK / f'{s}.{i}.json').write_text(json.dumps(good, ensure_ascii=False, indent=1), encoding='utf-8')
    need = 5 + quiz_job.exam(s, i); sums = sum('keys' in o for o in good); print(f"{x}: {len(good)} of {len(Q)} good (asked {need}), quiz {sum(o['use'] == 'quiz' for o in good)}, sums {sums}, typed {sum('ans' in o for o in good)}, right at {'/'.join(map(str, at))}, right is longest {longest}")
    for i_, F in bad: print('   ', i_, '; '.join(F))
    d = re.search(r'DOUBTS.*', t, re.S)
    if d and verbose: print(d[0][:600])
    return good
def drive(*a): return subprocess.run([R / 'tools/drive/drive.sh', 'rclone', *a], capture_output=True, text=True).stdout
def pull():
    tmp = R / '.cache/quiz/drive'; drive('copy', 'gd:_gemini/handoff', str(tmp), '--include', 'QUIZ_*/from_gemini*', '--drive-export-formats', 'docx,txt'); new = []
    for d in tmp.glob('QUIZ_*'):
        _, s, i = d.name.split('_', 2); i = i[:-1] + i[-1].lower() if len(i) > 3 else i; to = IN / f'{s.lower()}.{i}'; to.mkdir(parents=True, exist_ok=True)
        for f in d.glob('from_gemini*'):
            g = to / f.name
            if not g.exists() or g.stat().st_mtime != f.stat().st_mtime: g.write_bytes(f.read_bytes()); import os; os.utime(g, (f.stat().st_mtime,) * 2); new.append(f'{s.lower()}/{i}')
    print('new:', ' '.join(sorted(set(new))) or 'none'); return sorted(set(new))
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if x[0] != '-']
    L = pull() if a == ['pull'] else a or [d.name.replace('.', '/') for d in sorted(IN.glob('*'))]
    for x in L: check(x, '-v' in sys.argv)
