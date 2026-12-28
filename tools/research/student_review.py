#!/usr/bin/env python3
"""student_review.py bfm : one listener goes through a WHOLE subject, module by module, as a real student would (owner, 28 Dec 2026).

Every earlier review heard one class alone. This one shows what only a run of classes shows: sameness, AI or script feel, tiredness, trust.
--round 2 --mods B,C : the mended modules once more, for the other Gemini (STUDENT2_...). --refresh JOB : same classes, today's words.
Writes GitHub jobs of at most 62 KB (research/jaiib/tasks/github_test/STUDENT_BFM_A_1.md ...); all parts of a module go to one Gemini, in order (lanes.py).
Spoken words only, with (pause) and [MIND MAP ON SCREEN: ...]; no other cue."""
import json, os, re, sys, glob
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = R + '/research/jaiib/tasks/github_test'
SPECIAL = {'bfm:A/A1': 'A01', 'bfm:A/A9_incoterms': 'A07', 'bfm:00_start': '00'}
EXAM = {'bfm': 'CAIIB Bank Financial Management (BFM)', 'abm': 'CAIIB Advanced Bank Management (ABM)', 'abfm': 'CAIIB Advanced Business and Financial Management (ABFM)', 'brbl': 'CAIIB Banking Regulations and Business Laws (BRBL)',
        'ppb': 'JAIIB Principles and Practices of Banking (PPB)', 'rbwm': 'JAIIB Retail Banking and Wealth Management (RBWM)', 'ieifs': 'JAIIB Indian Economy and Indian Financial System (IE & IFS)', 'afm': 'JAIIB Accounting and Financial Management (AFM)'}
MAX = 62000

def spoken(f):
    out = []; head = ''
    for l in open(f).read().splitlines():
        l = l.strip()
        if m := re.match(r'^#{2,3} (.+)', l): head = m[1]
        elif m := re.match(r'^(N\w+)\s*·\s*(.+)', l):
            if head: out.append(f'\n**{head}**'); head = ''
            out.append(f'{m[1]}: {m[2]}')
        elif m := re.match(r'^(M\w*|R\w*\d\w*)\s*·\s*(.+)', l): out.append(f'{m[1]} (another voice): {m[2]}')
        elif l.startswith('>'):
            if m := re.search(r'(?:^|·|>)\s*(?:\d+\s+)?M:\s*(.*?)(?=\s·\s(?:\d+\s+)?[A-Z]:\s|$)', l): out.append(f'[MIND MAP ON SCREEN: {m[1][:2500]}]')
            if m := re.search(r'\bH:\s*([\d.]+)\s*s', l): out.append(f'(pause {m[1]} seconds)')
    return '\n'.join(out)

ASK = '''Save your answer as `research/jaiib/tasks/github_test/answers/{job}.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part {i} of {n} of Module {m}. Do the parts in order.** {carry}

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **{exam}** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```
Repair faults first: a question without its answer, a broken promise between classes, a word used before it is explained, a rule that contradicts another class, a sentence nobody would say. NEW is the whole line, as a warm teacher says it: full sentences, no lists of bare figures, no slashes or symbols, no instruction to us. Leave a line alone if it is only a matter of taste. The pictures' maps are not to be repaired here.
{last}
## The classes
'''
LAST = '''
### 8. The whole module (this is its last part)
Look at your answers to all parts. Then: my satisfaction with the module (1 to 10) and why; would I pay, and how much for the whole paper; do I trust this teacher; the best and the weakest three classes; the three habits of the teacher that tire me most; what is missing that other courses have; do the maps of the classes join into one picture of the module; do I feel ready for the past questions of this module, and on which topics not; the five changes that would do most.
'''

def main():
    a = sys.argv[1:]; rnd = a[a.index('--round') + 1] if '--round' in a else ''; only = a[a.index('--mods') + 1].split(',') if '--mods' in a else None; s = a[0]; base = f'{R}/course/{s}' if os.path.isdir(f'{R}/course/{s}') else f'{R}/course/jaiib/{s}'
    k = lambda c: (c[0], int(re.sub(r'\D', '', c) or 99), c)
    C = {}
    for f in glob.glob(base + '/00_start/script_class.md') + glob.glob(base + '/[A-Z]/*/script_class.md'):
        p = os.path.dirname(f); C[SPECIAL.get(f'{s}:{os.path.relpath(p, base)}', os.path.basename(p))] = f
    mods = {}
    for c in sorted(C, key=k): mods.setdefault('A' if c == '00' else c[0], []).append(c)
    for m, L in mods.items():
        if only and m not in only: continue
        T = []
        for c in L:
            t = next(l for l in open(C[c]).read().splitlines() if l.startswith('# ')); q = re.search(r'"([^"]+)"', t)
            T.append((c, f'\n### Class {c}' + (f': {q[1]}' if q else '') + '\n' + spoken(C[c]) + '\n'))
        P = [[]]; z = 0; total = sum(len(t.encode()) for _, t in T); room = MAX - 6500; want = total / max(1, -(-total // int(room * .93)))
        for c, t in T:
            b = len(t.encode())
            if P[-1] and (z + b > room or z >= want): P.append([]); z = 0
            P[-1].append((c, t)); z += b
        for i, p in enumerate(P, 1):
            job = f'STUDENT{rnd}_{s.upper()}_{m}_{i}'
            carry = 'First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.' if i > 1 else 'You start fresh.'
            t = f"# {job}: the whole subject as a student · {p[0][0]} to {p[-1][0]}\n\n" + ASK.format(job=job, i=i, n=len(P), m=m, carry=carry, exam=EXAM[s], last=LAST if i == len(P) else '') + ''.join(x for _, x in p)
            open(f'{OUT}/{job}.md', 'w').write(t); print(job, [c for c, _ in p], len(t.encode()) // 1000, 'KB')
def refresh(job):
    f = f'{OUT}/{job}.md'; t = open(f).read(); s = job.split('_')[1].lower(); base = f'{R}/course/{s}' if os.path.isdir(f'{R}/course/{s}') else f'{R}/course/jaiib/{s}'
    back = {v: k.split(':')[1] for k, v in SPECIAL.items() if k.startswith(s + ':')}
    h, *P = re.split(r'(?m)^(?=### Class )', t)
    for i, p in enumerate(P):
        c = re.match(r'### Class (\w+)', p)[1]; d = back.get(c, f'{c[0]}/{c}') if s == 'bfm' else f'{c[0]}/{c}'
        P[i] = p.split('\n')[0] + '\n' + spoken(f'{base}/{d}/script_class.md') + '\n\n'
    open(f, 'w').write(h + ''.join(P)); print(job, 'refreshed', len(P), 'classes')
if __name__ != '__main__': pass
elif '--refresh' in sys.argv: [refresh(j) for j in sys.argv[2:]]
else: main()
