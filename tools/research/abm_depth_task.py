#!/usr/bin/env python3
"""Depth check of locked classes: every past question, syllabus point, today's question forms, learning and mind map, against the spoken words.
abm_depth_task.py A B C  -> research/abm/tasks/task_ABM_<M>CHECK<n>_r1.md (owner, 2026-12-23: facts right + pleasant to hear is not enough to lock)"""
import csv, glob, json, os, re, sys
ROWS, WORDS = 170, 21000
BFM = sys.argv[1] == 'bfm'          # abm_depth_task.py bfm A B C D  -> research/bfm/recalls/task_BFM_<M>CHECK<n>_r1.md
SUB, NAME = ('bfm', 'Bank Financial Management') if BFM else ('abm', 'Advanced Bank Management')
if BFM:
    bank = [dict(r, syllabus_id='', cycles=r['cycle']) for r in csv.DictReader(open('research/bfm/recalls/bank_mapped.csv'))]
else:
    bank = list(csv.DictReader(open('research/abm/recalls/bank.csv')))
cov = list(csv.reader(open(f'research/{SUB}/coverage.csv')))

def spoken(p):
    v = open(p + '/voice_page_class.html').read()
    return '\n'.join(t['text'] for x in json.loads(re.search(r'^const PARTS = (.*);$', v, re.M)[1]) for t in x['turns'])

def title(p):
    return re.sub(r'^#\s*', '', open(p + '/script_class.md').readline().strip())

for m in sys.argv[1 + BFM:]:
    L = [({'A1': 'A01', 'A9_incoterms': 'A07'}.get(os.path.basename(p), os.path.basename(p)), p, spoken(p)) for p in sorted(glob.glob(f'course/{SUB}/{m}/*')) if os.path.exists(p + '/voice_page_class.html')]
    groups, q, w = [[]], 0, 0
    for x in L:
        n, k = sum(r['lesson'] == x[0] for r in bank), len(x[2].split())
        if groups[-1] and (q + n > ROWS or w + k > WORDS):
            groups.append([]); q = w = 0
        groups[-1].append(x); q += n; w += k
    others = '\n'.join(f'- {i}: {title(p)}' for i, p, _ in L)
    for g, G in enumerate(groups, 1):
        ids = [i for i, _, _ in G]
        Q = [r for r in bank if r['lesson'] in ids]
        T = '\n'.join(f"{n}. [{r['lesson']} {r['syllabus_id']}] {r['question']}" + (f" | numbers: {r['numbers_given']}" if r['numbers_given'] else '')
                      + f" | answer as recalled: {r['claimed_answer']} | exams: {r['cycles'] or 'not known'}" for n, r in enumerate(Q, 1))
        S = '\n'.join(f'- {r[0]} {r[1]} (class {r[2]})' for r in cov if len(r) > 2 and r[2] in ids)
        out = f'research/bfm/recalls/task_BFM_{m}CHECK{g}_r1.md' if BFM else f'research/abm/tasks/task_ABM_{m}CHECK{g}_r1.md'
        open(out, 'w').write(f'''# Full check: CAIIB {SUB.upper()} Module {m}, classes {", ".join(ids)}

Sent {{now}}. A student will sit the CAIIB {NAME} exam having heard ONLY our classes. Find what that student could not answer or did not understand. Be strict: a topic that is named but not explained is not covered.

## Part 1: every past question
One row per question below, in order, none skipped:
| No. | Verdict | Class and the exact spoken words that answer it (or "none") | What is missing |
COVERED (the words give the answer) · PARTLY · MISSING · OUTDATED (say which rule replaced the recalled answer) · VAGUE (the recall names only a topic; judge if the class teaches it well enough for a five-mark case) · OTHER (belongs to another class of the module; name it from the list).
Quote exactly. Never write COVERED without a quote.

## Part 2: the syllabus
For each syllabus point below: fully taught, thin or missing, and what a hard question could still ask.

## Part 3: how the exam asks today
Since 2023 the exam has moved to questions without options (the student types a number), long case studies of five questions, "which statements are correct", "which is NOT", calculate and then interpret, old figures as decoys, crore written as million, and very new RBI rules.
For each class write six questions of these kinds in your own words, with the answer, and mark each: answered by the class or not. Work every sum twice.

## Part 4: how easily it is learnt
For each class: the one place where a tired student who is new to the topic gets lost, and why; terms used before they are explained; whether the student has to recall something before hearing it; the two ideas most easily confused, and whether the class sets them side by side.

## Part 5: a mind map for each class
The one picture a student should remember: the centre, three to six branches, and the leaves under each (at most four words a leaf, with the key number where there is one). Use only what the class teaches, and mark what you would add with (+).

## Part 6: what to add
The gaps joined into one list, the most often asked first: the class it belongs to, the exact fact or method, and its source (Act, RBI Direction or official text with paragraph and a full web address that you opened; for statistics, the worked formula). No primary source found: write "NO PRIMARY SOURCE" and where you saw it. Coaching sites are leads, not sources. Current rules only, as on 23 December 2026. Copy no sentence from any coaching provider or book.
Do not rewrite the classes, and do not judge them by their length.

Save the whole answer as from_gemini in the same Drive folder as this request. If it is too long for one file, save the rest as from_gemini_part2 first, and from_gemini last.

## Syllabus points
{S}

## All classes of Module {m}
{others}

## The past questions ({len(Q)})
{T}

## The classes, exactly as spoken
''' + '\n\n'.join(f'### {i}\n\n{t}' for i, _, t in G) + '\n')
        print(out.split('task_')[1][:-6], len(ids), 'classes', len(Q), 'questions', os.path.getsize(out) // 1000, 'KB')
