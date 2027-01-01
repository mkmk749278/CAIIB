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
    l = re.sub(r'^(\W*)ID:(?=\s*\S+\s+USE:)', r'\1Q:', l)
    if not re.match(r'^\W*Q:\s*\S+\s+USE:', l):  # a later line of such a question: '3. … THEN: … A: … RIGHT: D BOARD: …'
        if len(re.findall(r'\s(?:%s):\s' % '|'.join(k for k in KEYS if len(k) > 1), l)) < 2: return l
    l = re.sub(r'\s(?:CORRECT|ANS):(?=\s*[A-D]\b)', ' RIGHT:', l)
    m = re.match(r'^(\W*Q:\s*\S+\s+USE:\s*\w+)\s+TYPE:\s*\w+\s+LINES?:\s*(.*?)\s+BOARD:\s*(.*?)\s+(?=(?:Q|STORY|STATEMENT|ASK):\s)(.*)$', l)  # a third form of Gemini 1 (1 Jan 2027): BOARD is the topic and the question is called Q
    if m: l = f"{m[1]} TOPIC: {m[3]} BOARD: {m[3]} LINES: {m[2]} " + re.sub(r'(^|\s)Q:\s', r'\1ASK: ', m[4])
    # and the word ASK: the question then stands right behind the line numbers (Gemini 1, 1 Jan 2027: 300 good questions read as "no q")
    l = re.sub(r'(\sLINES:\s*[A-Z]{1,2}\d+\w*+(?:\s*(?:[,;–-]|to|and|&)?\s*[A-Z]{1,2}\d+\w*+)*+)[\s,;.]*+(?!(?:%s):)(?=\S)' % '|'.join(KEYS), r'\1 ASK: ', l)
    l = re.sub(r'\s(%s):(?=\s|$)' % '|'.join(k for k in KEYS if len(k) > 1), r'\n\1:', l)
    return '\n'.join(re.sub(r'(?s)\sA:\s(.*?)\sB:\s(.*?)\sC:\s(.*?)\sD:\s', r'\nA: \1\nB: \2\nC: \3\nD: ', x) for x in l.split('\n'))
def parse(t):
    t = re.sub(r'(?<! )[*`]{1,3}|[*`]{1,3}(?! )|\\(?=[^\w\s])|\u200b', '', t).replace('\u00a0', ' '); t = re.sub(r'\bRs\.? ?(?=\d)', '₹', t); t = re.sub(r'(?<=USD )\d{1,2}(?:,\d\d)+,\d{3}', lambda m: f"{int(m[0].replace(',', '')):,}", t); out = []; q = k = None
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
                if k in ('STATEMENT', 'SLIP'): q.setdefault(k, []).extend(z for z in (re.split(r'\s+(?=[1-5][.)]\s)', m[2].strip()) if k == 'STATEMENT' else [m[2].strip()]) if z)
                else: q[k] = m[2].strip()
            elif k == 'STATEMENT' and re.match(r'^[1-5][.)]\s', l): q[k] += re.split(r'\s+(?=[1-5][.)]\s)', l)
            elif k and k not in ('STATEMENT', 'SLIP'): q[k] = (q[k] + ' ' + l).strip()
    return out
def calc(items):  # [(id, keys)] on the same calculator as the app
    js = f"const {{Calc}}=require('{R}/app/mock/calc.js');const a={json.dumps(items)};console.log(JSON.stringify(a.map(([i,k])=>{{try{{const c=new Calc();k.trim().split(/\\s+/).forEach(x=>c.press(x));return [i,c.value,c.shown]}}catch(e){{return [i,null,String(e)]}}}})))"
    return {i: (v, s) for i, v, s in json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)}
def keys(s): return ' '.join(re.sub(r'(\d|\.)', r' \1 ', s.replace('*', '×').replace('/', '÷').replace('-', '−').replace('–', '−').replace(',', '')).split())

def presses(s):
    """The keys as one can press them: no results in between ('1900 + 500 = 2400; 2400 ÷ …'), no memory keys or words (our calculator has neither): then None."""
    out = []
    for z in re.split(r'\s*;\s*', re.sub(r'sqrt', '√', s).strip()):
        z = re.sub(r'=[\d.,\s]+$', '=', z.strip()); out.append(z if z.endswith(('=', '√', '%')) else z + ' =')
    k = keys(' '.join(out)); return k if re.fullmatch(r'(?:[\d.+−×÷%√=] ?)+', k) and re.search(r'[+−×÷√%]', k) else None

def check(x, verbose=False):
    s, i = x.split('/'); f = next(iter(sorted((IN / f'{s}.{i}').glob('*'))), None)
    if not f: return print(x, 'no answer')
    t = text(f); Q = parse(t); _, job = quiz_job.build(x); lines = {m[1]: m[2] for m in re.finditer(r'^([A-Z]{1,2}\d+\w*) · (.*)$', job, re.M)}; spoken = ' '.join(lines.values())
    good, bad, at, longest = [], [], [0] * 4, 0; lost = 0; C = calc([(q['id'], presses(q['KEYS'])) for q in Q if presses(q.get('KEYS', ''))])
    for n, q in enumerate(Q, 1):
        F = []; o = {'id': f'{s}.{i}-{n}', 'use': q.get('USE', '').lower(), 'topic': q.get('TOPIC', ''), 'c': (i if s == 'bfm' else f'{s}.{i}').removesuffix('x'), 'q': q.get('ASK', ''), 'board': q.get('BOARD', ''), 'why': q.get('WHY', ''), 'src': re.findall(r'[A-Z]{1,2}\d+\w*', q.get('LINES', ''))}
        if q.get('STORY') and not q.get('ASK') and not q.get('STATEMENT'): o['q'] = q.pop('STORY')
        if q.get('STORY'): o['story'] = q['STORY']; o['case'] = True
        if len(q.get('STATEMENT') or []) == 1: o['q'] = ' '.join(x for x in (o['q'], q.pop('STATEMENT')[0], q.get('THEN', '')) if x)  # no list: the question itself
        if q.get('STATEMENT'): o['list'] = [re.sub(r'^\(?\d[.)]\s*', '', z) for z in q['STATEMENT']]; o['ask'] = q.get('THEN', ''); o['q'] = o['q'] or 'Read these statements.'
        for k in ('q', 'topic', 'board', 'why'):
            if not o[k]: F.append('no ' + k)
        if o['use'] not in ('quiz', 'exam'): F.append('USE')
        if len(o['board']) > 80: F.append(f"board {len(o['board'])} letters")
        if not o['src'] or any(z not in lines for z in o['src']): F.append('lines ' + ' '.join(z for z in o['src'] if z not in lines))
        if re.search(r'\bN\d{3}|the class(?! (?:width|mark|interval|limit|bound|size|frequenc))\b|this lesson|line \d', ' '.join([o['q'], o['why'], o['board']])): F.append('speaks of the class')
        if 'ANSWER' in q:
            try: o.update(ans=num(q['ANSWER']), show=q['ANSWER'].strip(), tol=num(q.get('TOLERANCE', '0.01')) + 1e-4, unit=q.get('UNIT', ''), slips=[])
            except ValueError: F.append('answer is no number: ' + q['ANSWER']); bad.append((q['id'], F)); continue
            for z in q.get('SLIP', []):
                v, _, w = z.partition('|')
                try: v = num(v)
                except ValueError: continue  # a slip told in words only: the question stands without it
                if abs(v - o['ans']) <= o['tol']: F.append(f'slip {v} is the answer')
                o['slips'].append({'v': v, 'tol': o['tol'], 'why': w.strip()})
        else:
            O = [q.get(k, '').partition('|') for k in 'ABCD']; free = [k for k, z in enumerate(O) if not z[2].strip()]; r = 'ABCD'.find(q['RIGHT'][:1]) if q.get('RIGHT') else free[0] if len(free) == 1 else -1  # a lost RIGHT line: the one option without a reason
            if r < 0 or not all(a[0].strip() for a in O): F.append('options'); bad.append((q['id'], F)); continue
            o['opts'] = [{'t': a[0].strip(), **({'why': a[2].strip()} if k != r else {})} for k, a in enumerate(O)]; o['a'] = r; at[r] += 1
            if len({z['t'].lower() for z in o['opts']}) < 4: F.append('same option twice')
            if any(not z.get('why') for k, z in enumerate(o['opts']) if k != r): F.append('no reason for a wrong option')
            if re.search(r'\b(all|none|both) of (these|the above)', ' '.join(z['t'] for z in o['opts']), re.I): F.append('all / none of these')
            L = [len(z['t']) for z in o['opts']]; long = L[r] > 1.25 * max(L[:r] + L[r + 1:]); longest += long
            if long and longest > 3: F.append('right answer again the longest')
        if q['id'] in C:  # keys that do not reach the answer are left out, not the question: another Gemini solves it blind anyway
            v = C[q['id']][0]; want = [(num(z), len((z.split('.') + [''])[1])) for z in ([q['ANSWER']] if 'ans' in o else re.findall(r'\d[\d,]*(?:\.\d+)?', o['opts'][o['a']]['t']))]
            if v is not None and any(abs(y - w) <= o.get('tol', 0) + 10 ** -d * .51 for w, d in want for y in (v, -v, v / 100, v * 100, v / 1e5, v / 1e7)): o['keys'] = presses(q['KEYS'])
            else: lost += 1
        (bad if F else good).append((q['id'], F) if F else o)
    OK.mkdir(parents=True, exist_ok=True); (OK / f'{s}.{i}.json').write_text(json.dumps(good, ensure_ascii=False, indent=1), encoding='utf-8')
    need = 5 + quiz_job.exam(s, i); sums = sum('keys' in o for o in good); print(f"{x}: {len(good)} of {len(Q)} good (asked {need}), quiz {sum(o['use'] == 'quiz' for o in good)}, sums {sums}, typed {sum('ans' in o for o in good)}, right at {'/'.join(map(str, at))}, right is longest {longest}" + (f', keys left out {lost}' if lost else ''))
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
    for x in L:
        try: check(x, '-v' in sys.argv)
        except Exception as e: print(x, 'could not be read:', type(e).__name__)
