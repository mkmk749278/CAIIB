#!/usr/bin/env python3
"""student_exam.py bfm [--mods A,B] : past questions, without their answers, to be solved from the words of our classes alone (owner, 28 Dec 2026: "can he able to solve every previous question").
Writes GitHub jobs EXAM_BFM_A_1.md ... (at most 62 KB) and the private key .cache/exam_key_bfm.json (question number -> recalled answer). `--read` compares the answers that are in (.cache/freeze/EXAM_*.md)."""
import csv, glob, io, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_a = sys.argv; sys.argv = ['x', '--refresh']; from student_review import spoken, SPECIAL, EXAM, R, OUT; sys.argv = _a
ASK = '''Save your answer as `research/jaiib/tasks/github_test/answers/{job}.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **{exam}**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes
'''
def main():
    a = sys.argv[1:]; s = a[0]; only = a[a.index('--mods') + 1].split(',') if '--mods' in a else None; base = f'{R}/course/{s}'
    k = lambda c: (c[0], int(re.sub(r'\D', '', c) or 99), c); C = {}
    for f in glob.glob(base + '/00_start/script_class.md') + glob.glob(base + '/[A-Z]/*/script_class.md'):
        p = os.path.dirname(f); C[SPECIAL.get(f'{s}:{os.path.relpath(p, base)}', os.path.basename(p))] = f
    Q = {}; key = {}; seen = {}; n = 0
    for x in csv.DictReader(open(f'{R}/research/{s}/recalls/bank_mapped.csv')):
        c = x['lesson'].strip(); q = x['question'].strip()
        if c not in C or len(q) < 12: continue
        w = frozenset(re.findall(r'[a-z0-9.]+', (q + ' ' + x['numbers_given']).lower()))
        if any(len(w & o) >= .8 * len(w | o) for o in seen.get(c, [])): continue
        seen.setdefault(c, []).append(w); n += 1; Q.setdefault(c, []).append((n, q + (f" [figures: {x['numbers_given']}]" if x['numbers_given'].strip() else '')))
        key[n] = dict(c=c, c2=x['lesson2'], q=q, num=x['numbers_given'], a=x['claimed_answer'], cyc=x['cycle'])
    json.dump(key, open(f'{R}/.cache/exam_key_{s}.json', 'w'), indent=0, ensure_ascii=False)
    mods = {}
    for c in sorted(C, key=k):
        if c in Q: mods.setdefault('A' if c == '00' else c[0], []).append(c)
    for m, L in mods.items():
        if only and m not in only: continue
        P = [[]]; z = 0
        for c in L:
            t = f'\n### Class {c}\n' + spoken(C[c]) + '\n'; q = [f'{i}. ({c}) {x}' for i, x in Q[c]]; b = len(t.encode()) + sum(len(x.encode()) + 1 for x in q)
            if P[-1] and z + b > 57000: P.append([]); z = 0
            P[-1].append((t, q)); z += b
        for i, p in enumerate(P, 1):
            job = f'EXAM_{s.upper()}_{m}_{i}'; t = f'# {job}: past questions from the classes alone\n\n' + ASK.format(job=job, exam=EXAM[s]) + ''.join(x for x, _ in p) + '\n## The questions\n' + '\n'.join(x for _, q in p for x in q) + '\n'
            open(f'{OUT}/{job}.md', 'w').write(t); print(job, len(t.encode()) // 1000, 'KB', sum(len(q) for _, q in p), 'questions')
def read():
    s = sys.argv[1]; K = json.load(open(f'{R}/.cache/exam_key_{s}.json')); tot = {}
    for f in sorted(glob.glob(f'{R}/.cache/freeze/EXAM_{s.upper()}_*.md')):
        t = open(f).read(); b = re.search(r'```csv\s*\n(.*?)```', t, re.S)
        if not b: print(f, 'no table'); continue
        for r in csv.reader(io.StringIO(b[1])):
            if len(r) < 4 or not r[0].strip().isdigit(): continue
            x = K[r[0].strip()]; h = r[3].strip().upper(); tot[h] = tot.get(h, 0) + 1
            print('\t'.join([r[0], x['c'], h, x['q'][:220] + ' ' + x['num'][:80], 'KEY ' + x['a'][:200], 'SAID ' + r[1][:200], r[2], '; '.join(r[4:])[:200]]))
    print(tot, file=sys.stderr)
if __name__ == '__main__': read() if '--read' in sys.argv else main()
