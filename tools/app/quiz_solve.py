#!/usr/bin/env python3
"""A second Gemini solves the questions of a class without seeing the answers; every difference comes to Claude.

  python3 tools/app/quiz_solve.py send bfm/B07 …    request SOLVE_<SUBJECT>_<CLASS> (the pool never gives it to the writer)
  python3 tools/app/quiz_solve.py judge             compare; agreed questions go to .cache/quiz/done/, the rest are printed
  python3 tools/app/quiz_solve.py drop <id> …       throw a question away for good;  keep <id> …: the key stands after Claude read it
"""
import json, pathlib, re, subprocess, sys, tempfile
R = pathlib.Path(__file__).resolve().parents[2]; Q = R / '.cache/quiz'; sys.path[:0] = [str(R / 'tools/app'), str(R / 'tools/gemini')]
import handoff, quiz_check, quiz_job
TEXT = """# Solve these exam questions, blind · {name} · {cls} · {now}

Another Gemini wrote these questions for our study app. Solve each one **from the words of the class below only**, as a careful student with a basic calculator. You do not
see the answers: a question whose answer differs from yours, or that can be read in two ways, is mended or thrown away. So do not guess what was meant; say what you find.
First solve, then look at the question with an examiner's eye: is there exactly one right option? Is anything missing that one needs (rounding, year, rate)? Is every figure
and rule in the words of the class? Is the English simple and clear?

Save as **from_gemini.md** in this folder, plain text. First line: `Solver: Gemini <your number> · Model: <model>`. Then one line for each question, in order:
{first}: B | sure
{second}: 12.45 | sure
and where something is wrong: `<id>: B | DOUBT: <what is wrong, and the better wording or figure>`. Solve them yourself, one by one; do not write a program for it.

## The questions
{qs}

## The words of the class
{lines}
"""
def show(o):
    L = [o['id']] + ([o['story']] if 'story' in o else []) + [o['q']] + [f'  ({n}) {t}' for n, t in enumerate(o.get('list', []), 1)] + ([o['ask']] if o.get('ask') else [])
    return '\n'.join(L + ([f"  {'ABCD'[k]}: {z['t']}" for k, z in enumerate(o['opts'])] if 'opts' in o else [f"  (type the figure, in {o['unit']})"]))
def done(x): return Q / 'done' / (x.replace('/', '.') + '.json')
def send(L):
    have = {}
    for z in handoff.drive('rclone', 'lsf', '-R', '--files-only', '--include', 'SOLVE_*/*', 'gd:_gemini/handoff').split('\n'):
        if '/' in z: a, b = z.split('/', 1); h = have.setdefault(a, {'done': False, 'size': None}); h['done'] |= b.startswith('from_gemini'); h['size'] = 1 if b == 'to_gemini.md' else h['size']
    fresh = [x for x in L if x in MORE]; d = pathlib.Path(tempfile.mkdtemp()); n = 0
    for x in L:
        name, job = quiz_job.build(x); name = name.replace('QUIZ_', 'SOLVE_'); o = json.loads((Q / 'ok' / (x.replace('/', '.') + '.json')).read_text())
        sent = have.get(name)  # an open request is written again when questions were added to it since
        if sent is not None and (sent['done'] or sent['size'] is None or x not in fresh) or len(o) < 2: print(x, 'asked before, or nothing to solve'); continue
        s, i = x.split('/'); (d / name).mkdir(); n += 1
        (d / name / 'to_gemini.md').write_text(TEXT.format(name=quiz_job.NAME[s], cls=i, now=handoff.ist(), first=o[0]['id'], second=o[1]['id'], qs='\n\n'.join(map(show, o)), lines=job.split('## The spoken words of the class\n')[1]) + handoff.WAKE, encoding='utf-8')
    if n: handoff.drive('rclone', 'copy', str(d), 'gd:_gemini/handoff', '--transfers', '8')
    print(n, 'sent')
def judge():
    t = Q / 'solved'; quiz_check.drive('copy', 'gd:_gemini/handoff', str(t), '--include', 'SOLVE_*/from_gemini*', '--drive-export-formats', 'docx,txt'); said = json.loads((Q / 'said.json').read_text()) if (Q / 'said.json').exists() else {}; tot = [0, 0]
    for d in sorted(t.glob('SOLVE_*')):
        _, s, i = d.name.split('_', 2); i = i[:-1] + i[-1].lower() if len(i) > 3 else i; x = f'{s.lower()}/{i}'; f = max(d.glob('from_gemini*'), key=lambda f: f.stat().st_mtime); A = {m[1]: (m[2].strip(), m[3].strip()) for m in re.finditer(r'([a-z]+\.\w+-\d+)[*`]*:\s*([^|\n]+?)\s*\|(.*?)(?=\s[*`-]*[a-z]+\.\w+-\d+[*`]*:|\Z)', quiz_check.text(f).replace('\\', ''), re.S)}
        good = []
        for o in json.loads((Q / 'ok' / f'{s.lower()}.{i}.json').read_text()):
            a, w = A.get(o['id'], ('', 'not answered')); v = said.get(o['id'])
            if v == 'drop': continue
            try: same = a.strip('*` ')[:1] == 'ABCD'[o['a']] if 'opts' in o else abs(quiz_check.num(re.search(r'-?[\d,]*\.?\d+', a)[0]) - o['ans']) <= o['tol']
            except (TypeError, ValueError): same = False
            if v == 'keep' or same and 'DOUBT' not in w: good.append(o)
            else: print(f"\n{show(o)}\n  KEY {'ABCD'[o['a']] if 'opts' in o else o['show']} · solver {a} · {w}\n  lines {' '.join(o['src'])} · {o['why']}"); tot[1] += 1
        (Q / 'done').mkdir(exist_ok=True); done(x).write_text(json.dumps(good, ensure_ascii=False, indent=1), encoding='utf-8'); tot[0] += len(good)
    print(f'\n{tot[0]} agreed, {tot[1]} to read')
if __name__ == '__main__':
    c, *a = sys.argv[1:]; MORE = a if '--more' in a else []; a = [x for x in a if x[0] != '-']
    if c == 'send': send(a)
    elif c == 'judge': judge()
    elif c in ('drop', 'keep'): f = Q / 'said.json'; d = json.loads(f.read_text()) if f.exists() else {}; d.update({k: c for k in a}); f.write_text(json.dumps(d, indent=0))
