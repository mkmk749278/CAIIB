#!/usr/bin/env python3
"""Makes the tests of a subject from the questions that passed (.cache/quiz/done/) and puts them where the app fetches them.

  python3 tools/app/quiz_pack.py bfm            build .cache/quiz/packs/bfm.json and say what is complete
  python3 tools/app/quiz_pack.py bfm --push     also into our own store; the app takes it within three hours
  python3 tools/app/quiz_pack.py --save|--load  the working folder to or from Drive (a container does not last)

A class quiz appears as soon as its class is done; module tests, full papers and cases when every class of the modules they need is done."""
import collections, json, os, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; Q = R / '.cache/quiz'; sys.path[:0] = [str(R / 'tools/app')]; import quiz_job
MIX = quiz_job.MIX  # BFM as the recalled paper of December 2025; the others 25 from each module
CASES = 24
drive = lambda *a: subprocess.run([R / 'tools/drive/drive.sh', 'rclone', *a, '--transfers', '16', '--checkers', '16', '--drive-pacer-min-sleep', '20ms'], check=True)
mod = lambda o: o['c'].split('.')[-1][0]
def order(i): m = re.match(r'([A-F])(\d+|R)(\w*)$', i); return m[1], 999 if m[2] == 'R' else int(m[2]), m[3]
def moments(i):
    """BFM: the second of the video at which each line is spoken."""
    f = next(iter((R / f'video/stage/{i}/data').glob('*_words.json')), None); t = {}
    for w in json.loads(f.read_text())['words'] if f else []: t.setdefault(w['line_id'], int(w['start']))
    return t
def build(s):
    want = sorted((k.split('/')[1] for k in quiz_job.titles() if k.startswith(s + '/') and not k.endswith('R')), key=order); got = {i: json.loads((Q / 'done' / f'{s}.{i}.json').read_text()) for i in want if (Q / 'done' / f'{s}.{i}.json').exists()}
    for i in got:  # two cases more, asked by their own job (quiz_job.py, CASES)
        f = Q / 'done' / f'{s}.{i}x.json'; got[i] += json.loads(f.read_text()) if f.exists() else []
    tests, allq = {}, []; groups = {m: [] for m in 'ABCD'}; cid = lambda i: i if s == 'bfm' else f'{s}.{i}'
    for i, L in got.items():
        t = moments(i) if s == 'bfm' else {}
        for o in L:
            at = next((t[z] for z in o['src'] if z in t), None); o.update({'at': at} if at is not None else {}); allq.append(o)
        z = [o['id'] for o in L if o['use'] == 'quiz']
        if len(z) >= 3: tests['quiz.' + cid(i)] = z
        g = collections.OrderedDict()
        for o in L:
            if o['use'] == 'exam': g.setdefault(o.get('story', o['id']), []).append(o)
        for v in g.values():  # one sum may not stand beside the question that gives its answer away
            for o in v: o.pop('case', None); o.update({'case': True} if len(v) > 1 else {})
        groups[i[0]].append(list(g.values()))
    left = [i for i in want if i not in got]; whole = [m for m in 'ABCD' if not any(i[0] == m for i in left)]
    mix = MIX.get(s, dict(A=25, B=25, C=25, D=25)); papers = ['full2', 'full3', 'full4'] if s == 'bfm' else ['full', 'full2', 'full3', 'full4']; short = []
    bins = {}
    for m in whole:
        rows = groups[m]; line = [r[k] for k in range(max(map(len, rows), default=0)) for r in rows if k < len(r)]  # the first of every class, then the second of every class
        B = {f'mod{m}': 25, f'mod{m}2': 25, **{f'{p}:{m}': mix[m] for p in papers}, f'cases:{m}': CASES // 4}; have = {b: [] for b in B}; who = {b: set() for b in B}
        for g in sorted(line, key=lambda g: len(g) < 2):
            c = g[0]['c']; fit = [b for b in B if len(have[b]) + len(g) <= B[b] and (b[:5] != 'cases' or g[0].get('story'))]
            if not fit: continue
            b = min(fit, key=lambda b: (b[:5] != 'cases' or not len(g) > 1, c in who[b], len(have[b]) / B[b])); have[b] += [o['id'] for o in g]; who[b].add(c)
        short += [f'{b} {len(have[b])}/{B[b]}' for b in B if len(have[b]) < B[b]]; bins.update(have)
        for b in (f'mod{m}', f'mod{m}2'):
            if len(bins[b]) >= 20: tests[b] = bins[b]
    if len(whole) == 4:
        for p in papers:
            ids = [x for m in 'ABCD' for x in bins[f'{p}:{m}']]
            if len(ids) >= 95: tests[p] = ids
        c = [x for m in 'ABCD' for x in bins[f'cases:{m}']]
        if len(c) >= 15: tests['cases'] = c
        if s != 'bfm': tests['ten'] = [x for m in 'ABCD' for x in bins[f'full:{m}'][:3]][:10]
    used = {x for v in tests.values() for x in v}; qs = [{k: v for k, v in o.items() if k not in ('use', 'src')} for o in allq if o['id'] in used]
    f = Q / 'packs' / f'{s}.json'; f.parent.mkdir(exist_ok=True); f.write_text(json.dumps({'v': 1, 'questions': qs, 'tests': tests}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    k = 'quiz.' + cid('A01')  # the free part of a paid subject: the quiz of its first class
    if s != 'bfm' and k in tests: (f.parent / f'{s}-free.json').write_text(json.dumps({'v': 1, 'sample': True, 'questions': [q for q in qs if q['id'] in tests[k]], 'tests': {k: tests[k]}}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f"{s}: {len(got)} of {len(want)} classes, {len(allq)} questions, {len(qs)} used; quizzes {sum(k.startswith('quiz.') for k in tests)}, tests {' '.join(k for k in tests if not k.startswith('quiz.')) or 'none yet'}; {f.stat().st_size >> 10} KB"); print('  short:', ', '.join(short) or 'nothing') if whole else None
    return f
if __name__ == '__main__':
    if '--save' in sys.argv: drive('copy', str(Q), 'gd:OfficerOS/questions', '--exclude', 'drive/**', '--exclude', 'solved/**', *(['--exclude', 'said.json'] if os.environ.get('GITHUB_ACTIONS') else [])); sys.exit()  # the hourly job never writes over Claude's decisions
    if '--load' in sys.argv: drive('copy', 'gd:OfficerOS/questions', str(Q)); sys.exit()
    for s in [a for a in sys.argv[1:] if a[0] != '-']:
        f = build(s)
        if '--push' in sys.argv: subprocess.run([sys.executable, R / 'tools/app/r2_push.py', 'pack', s, f], check=True); x = f.with_name(f'{s}-free.json'); x.exists() and subprocess.run([sys.executable, R / 'tools/app/r2_push.py', 'pack', s + '-free', x], check=True)
