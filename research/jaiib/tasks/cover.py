#!/usr/bin/env python3
"""cover.py make <PAPER> <name> <class ...>: one Gemini job, is every past question of these classes answered by the SPOKEN words (exact quote)?
cover.py read <PAPER> <folder with the answers> <class ...>: every quote is looked up in today's words; prints what is open. Zero open before a lock."""
import csv, re, sys, glob, os
from pathlib import Path
R = Path(__file__).resolve().parents[3]; cmd, P, x, *C = sys.argv[1:]
nz = lambda s: re.sub(r'[^a-z]+', ' ', s.lower()).strip()
GUIDE = '''
These questions were open in the first check; the class has been mended since. The ANSWER column is a note for us and often says more than the question asks. So ask: which question could the paper really build from this row, and could the student tick the right option from the spoken words? If yes, write COVERED with the quote. Write PART or MISSING only when a real exam question from this row would be lost.
'''
def words(c): return re.findall(r'(?m)^(N\d+\w*) · (.*)$', (R / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md').read_text())
O = set((R / os.environ['ONLY']).read_text().split()) if os.environ.get('ONLY') else None  # second round: only the questions still open
def qs(c): return [q for q in csv.DictReader(open(R / f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}/questions.csv')) if O is None or q['qid'] in O]
if cmd == 'make':
    o = [f'''# {x}: can a student answer every past question from what was SAID in class?

For each class below you get (1) the spoken words of the class, line by line, and (2) the past questions that belong to it, with the right answer. A student only HEARS the class.
For EVERY question write one line, nothing else:

`<question id> | COVERED | "<exact words of the class that give the answer, copied letter by letter, 5 to 25 words>"`
`<question id> | PART | "<exact words>" | <what is still missing, short>`
`<question id> | MISSING | <what the class must say, in one plain spoken sentence>`

Be strict. COVERED only if the student could tick the right option from the quoted words. A topic-only entry is covered when every fact in its answer is said; if one fact is not said, write PART and name it. "In the class somewhere" is not a quote. Copy the quote exactly, never from the question or the answer. Do not skip a question; count them at the end: `TOTAL <n>`.
''']
    if O is not None: o.append(GUIDE)
    for c in C:
        Q = qs(c)
        if not Q: continue
        o.append(f'\n# Class {c}: {len(Q)} questions\n\n## Spoken words\n\n' + '\n'.join(f'{a} {b}' for a, b in words(c)) + '\n\n## Past questions\n\n' + '\n'.join(f"{q['qid']} | {q['question']} | {q['numbers']} | ANSWER: {q['answer']}" for q in Q))
    f = R / f'.cache/jaiib/cover/{x}.md'; f.parent.mkdir(parents=True, exist_ok=True); f.write_text('\n'.join(o)); print(x, sum(len(qs(c)) for c in C), 'questions', len('\n'.join(o)), 'characters')
else:
    A = {}
    for f in sorted(glob.glob(x + "/*COVER*"), reverse=True):  # the later round (Y) first
        for m in re.finditer(r'(?m)^[\s`*|-]*(' + P + r'-\d+)[`* ]*\|\s*\**(COVERED|PART|MISSING)\**\s*\|\s*(.*)$', open(f).read().replace('\\', '')): A.setdefault(m[1], (m[2], m[3]))
    for c in C:
        W = nz(' '.join(b for a, b in words(c))); Q = qs(c); op = 0
        for q in Q:
            k, v = A.get(q['qid'], ('NO ANSWER', '')); ql = re.findall(r'["“](.+?)["”]', v); there = bool(ql) and all(nz(p) in W for z in ql for p in re.split(r'\.\.\.|…', z))
            if k == 'COVERED' and there: continue
            op += 1; print(f"{q['qid']} x{q['times']} {k}{'' if k != 'COVERED' else ' but quote not in the words'} | {q['question'][:170]} | {v[:330]}")
        print(f'== {c}: {len(Q)} questions, {op} open\n')
