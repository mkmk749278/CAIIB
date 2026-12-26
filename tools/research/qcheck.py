#!/usr/bin/env python3
"""Past-question check of written classes (owner, 23 Dec 2026: zero misses before a lock counts).
  qcheck.py make <PR> abfm A B C …      jobs <S>_QCHECK_<M><n> to the Gemini pool: every past question of the plan beside the spoken words of its class(es)
  qcheck.py read abfm A …               answers pulled; every quote is looked up in today's spoken words by this script; prints what is not proven
A question is proven only by a quote that really stands in the voice. Classes split in two (A02, A02b) are checked together."""
import contextlib, csv, glob, importlib.util, io, json, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; LIM = 78000
rows = lambda f: list(csv.DictReader(open(R / f, encoding='utf-8')))
def table(s, base):
    q = []
    for p in sorted(glob.glob(str(R / f'research/{s}/inbox/gemini_{s.upper()}_PLAN_{base[0]}*'))):
        last = ''
        for l in open(p, encoding='utf-8'):
            row = [c.strip() for c in l.strip().strip('`').replace('"', '').split(',')]
            if len(row) < 3: continue
            if row[0].upper() in ('CHECK', 'SAME') and last: row = [last, row[0], *row[2:]]
            if not re.fullmatch(r'[A-D]\d\d[a-z]?', row[0]) or not re.fullmatch(r'(Step )?\d+|MOVE|SAME|CHECK', row[1], re.I): continue
            if row[1].upper() != 'MOVE': last = row[0]
            if row[0][:3] == base: q += [i for i in ' '.join(row[2:]).split() if re.fullmatch(r'[A-D]\d+\.\d+-\d+', i)]
    return list(dict.fromkeys(q))
def spoken(s, i): return re.findall(r'(?m)^([NRM]\d+\w*) · (.*)$', (R / f'course/{s}/{i[0]}/{i}/script_class.md').read_text())
def groups(s, m):
    g = {}
    for p in sorted((R / f'course/{s}/{m}').glob('*/script_class.md')): g.setdefault(p.parent.name[:3], []).append(p.parent.name)
    return g
def make(pr, s, mods):
    B = {r['qid']: r for r in rows(f'research/{s}/recalls/bank.csv')}; P = {r['qid']: r for r in rows(f'research/{s}/recalls/proof.csv')}; jobs = []
    for m in mods:
        parts = []
        for b, cl in groups(s, m).items():
            q = table(s, b); words = ''.join(f'\n### {i}, spoken words\n' + '\n'.join(f'{n} {x}' for n, x in spoken(s, i)) + '\n' for i in cl)
            qs = '\n'.join(f"{i} | {' '.join(B[i]['question'].split())[:420]} | ANSWER: {' '.join(P[i]['answer'].split())[:260]}" for i in q if i in B and i in P)
            parts.append((len(q), f'\n\n# Class {" + ".join(cl)}\n{words}\n### {len(q)} past questions of this class: id | question | right answer\n{qs}\n'))
        cur, n = '', 0
        def out():
            nonlocal cur, n
            if cur: jobs.append((f'{s.upper()}_QCHECK_{m}{sum(j[0].startswith(f"{s.upper()}_QCHECK_{m}") for j in jobs) + 1}', cur, n)); cur, n = '', 0
        for k, t in parts:
            if len((cur + t).encode()) > LIM: out()
            cur += t; n += k
        out()
    sys.path.insert(0, str(R / 'tools/gemini')); import handoff; handoff.refresh_quietly = lambda: None
    import concurrent.futures as cf
    def send(j):
        name, body, n = j
        t = f"""# {name}: can a student answer every past question after hearing the class?

You get the spoken words of some classes and, under each, every past exam question that belongs to it, with the right answer. The student only heard the words; there is no screen.
For **each** of the {n} questions decide:
- YES: the spoken words are enough to pick or work out the right answer. Give one line id and an exact quote of 4 to 14 words, copied letter by letter from that line.
- PART: something needed is missing. Say in a few words what.
- NO: the point is not in the spoken words. Say in a few words what is missing.
Be strict: a word that only sounds similar is not enough. A sum counts as YES when the same kind of sum is taught, with other numbers. A question that is only a topic name is YES when the topic is really taught.
If the answer we give is itself wrong or contradicts the class, write CLASH and why.

## Answer file
One file, `from_gemini_{name}_r1.md`: a csv block with exactly {n} rows, in the order given, `qid,verdict,line,quote or what is missing` (the last field in double quotes), then one line `rows: <number>`. Nothing else.

{body}"""
        f = R / f'.cache/{name}.md'; f.write_text(t)
        try:
            with contextlib.redirect_stdout(io.StringIO()): handoff.task(name, 'r1', pr, str(f))
            return f'{name} {n} questions, {len(t) // 1000} KB sent'
        except SystemExit as e: return f'{name} NOT SENT {e}'
    with cf.ThreadPoolExecutor(6) as ex: print('\n'.join(ex.map(send, jobs)))
    print(subprocess.run([sys.executable, 'tools/gemini/pool.py', '--start'], capture_output=True, text=True, cwd=R).stdout[-120:])
norm = lambda x: re.sub(r"[^a-z0-9]+", ' ', x.lower().replace('’', "'")).strip()
def read(s, mods):
    U = s.upper(); tmp = Path(tempfile.mkdtemp())
    subprocess.run([str(R / 'tools/drive/drive.sh'), 'rclone', 'copy', 'gd:_gemini/handoff', str(tmp), '--include', f'/{U}_QCHECK_*/from_gemini*', '--drive-export-formats', 'txt', '--transfers', '8'], cwd=R, capture_output=True)
    for m in mods:
        A = {}
        for p in tmp.glob(f'{U}_QCHECK_{m}*/from_gemini*'):
            t = p.read_text(encoding='utf-8-sig', errors='replace'); (R / f'research/{s}/inbox/gemini_{p.parent.name}_r1.md').write_text(t)
            for z in re.finditer(r'(?m)^`?([A-D]\d+\.\d+-\d+)\s*,\s*(\w+)\s*,([^,]*),\s*(.*)$', t): A[z[1]] = (z[2].upper(), z[3].strip(), z[4].strip(' "`'))
        tot = ok = re_ = 0; bad = []
        for b, cl in groups(s, m).items():
            L = [norm(x) for i in cl for _, x in spoken(s, i)]; W = ' '.join(L)
            def reworded(q):  # the line was polished after the check: most of the quoted words still stand together in one line or two neighbours
                w = q.split()
                return len(w) > 3 and any(sum(k in f' {a} {b} '.split() for k in w) >= .75 * len(w) for a, b in zip(L, L[1:] + ['']))
            for q in table(s, b):
                tot += 1; v = A.get(q)
                if v and v[0] == 'YES' and norm(v[2]) and norm(v[2]) in W: ok += 1
                elif v and v[0] == 'YES' and reworded(norm(v[2])): re_ += 1
                else: bad.append((b, q, v))
        print(f'== {s} {m}: {tot} questions, {ok} proven by a real quote, {re_} more by a line that was reworded since, {len(bad)} open')
        if A:
            for b, q, v in bad: print(f'  {b} {q} {v[0] + " " + v[1] + " " + v[2][:200] if v else "no answer"}')
if __name__ == '__main__':
    if sys.argv[1] == 'make': make(sys.argv[2], sys.argv[3], sys.argv[4:])
    else: read(sys.argv[2], sys.argv[3:])
