#!/usr/bin/env python3
"""Listening and line-polish round for ABM classes, three classes a job (2026-12-23; after the past-question additions).

  abm_polish.py write <round> <ID> [<ID> ...]   task files research/abm/tasks/task_ABM_POLISH<round>_<i>_r1.md
  abm_polish.py show <JOB>                      scores and the stops Gemini named
  abm_polish.py apply <JOB> [--skip ID:line,..] [--force ID:line,..] put its line edits into the scripts; refuses an edit that changes a number or a name
"""
import re, subprocess, sys
from collections import Counter
from pathlib import Path

LINE = re.compile(r'^(N\d+\w*) · (.*)$')
NUM = set('''zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen
nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore half quarter first second third fourth fifth
sixth seventh eighth ninth tenth not never no only'''.split())
ASK = '''# Listening and line fixes: {ids}

You are one person with two jobs. For each class below do both, one class after the other. Work only with the text in this file.

**1. Listen as the student.** I sit the CAIIB paper Advanced Bank Management in May / June 2027, my first attempt. I work in a branch, I hear
this at night on a phone, English is my third language. I hear only the voice (with the pictures of a video). Some lines were added later,
so look hard at the places where a new line does not join the line before it. Score clarity, flow, exam help and keep-watching out of
10. Anchors: 9 = I would send it to a friend; 8 = clear, small bumps; 7 = I followed with effort. Any place where I would stop or
rewind caps the score at 7.

**2. Repair it as the teacher.** For every place where the student stumbled, rewrite that line. Then listen again to the new version, and repeat
until it is 9 or you find nothing more. The teacher talks like a warm Indian teacher at the board: short sentences, plain words, a reason
before a rule, one question at a time. No slogans, no "exact same", "crisp", "lock in", no exclamation marks, no `**`. A list of more than
five things is not read aloud: say what they share and give two or three; the card on the screen shows them all (put `[CARD]` at the end of such an edit and
keep every name in the comment behind it). The machine has already found these faults, repair them too:
{faults}

**Never** change a fact, a number, a year, a name, a section, the count of things, a pause or an answer. No line may give away the answer of a later
question. Good lines stay as they are: no fix for the sake of fixing.

**Your answer**, for every class, in exactly this form (a missing `edits` block means no edits):

## <ID> · clarity X · flow X · exam X · keep watching X  (first listen) → X · X · X · X (after your fixes)
Stops: the line numbers where I stopped, a few words each
```edits
N012 | the whole new spoken line, one line, no quotation marks around it
N045 + | a new short line to come after N045 (only a bridge, never a new fact)
```

'''

def script(i): return Path(f'course/abm/{i[0]}/{i}/script_class.md')

def spoken(i):
    L = script(i).read_text().split('\n---\n', 1)[1].split('\n'); out = []
    L = [l for l in L if l.strip()]
    for k, l in enumerate(L):
        if l.startswith('## '): out.append('\n' + l)
        m = LINE.match(l)
        if m:
            h = re.search(r'H: (\d+) s', L[k + 1]) if k + 1 < len(L) else None
            out.append(l + (f' (pause {h[1]} s)' if h else ''))
    return '\n'.join(out)

def write(rnd, ids):
    for g in range(0, len(ids), 3):
        grp = ids[g:g + 3]; f = []
        for i in grp:
            r = subprocess.run([sys.executable, 'tools/gemini/script_check.py', str(script(i))], capture_output=True, text=True).stdout
            hit = [l.strip() for l in r.split('\n') if re.match(r'\s*N\d+', l) and 'mark or tag' not in l]
            f.append(f'- {i}: ' + ('; '.join(hit) if hit else 'nothing'))
        p = Path(f'research/abm/tasks/task_ABM_POLISH{rnd}_{g // 3 + 1}_r1.md')
        p.write_text(ASK.format(ids=', '.join(grp), faults='\n'.join(f)) + '\n\n'.join(f'---\n\n# {i}\n{spoken(i)}' for i in grp) + '\n')
        print(p.name, *grp, len(p.read_text()) // 1000, 'KB')

def blocks(job):
    t = Path(f'research/abm/inbox/gemini_{job}_r1.md').read_text().replace('\\', '')
    for part in re.split(r'(?m)^#+\s*(?=[A-D]\d\d[a-z]?\s*·)', t)[1:]:
        yield part[:4].strip(' ·'), part

def nums(t): return Counter(w for w in re.findall(r"[a-z]+", t.lower()) if w in NUM and w not in ('no', 'only', 'first', 'second', 'one', 'not'))

def apply(job, skip, force=None):  # force: only these ID:line edits, checked by hand
    for i, part in blocks(job):
        p = script(i); s = p.read_text(); done = 0
        for raw in part.split('\n'):
            m = re.match(r'^\s*(N\d+\w*)\s*(\+)?\s*\|\s*(.+)$', raw)
            if not m: continue
            n, plus, new = m[1], m[2], m[3].strip().strip('"').replace('**', '')
            card = '[CARD]' in new; new = new.split('[CARD]')[0].strip()
            new = re.sub(r'\s*\(pause \d+ s\)', '', new)
            if f'{i}:{n}' in skip: print(f'  {i} {n}: skipped by hand'); continue
            if force is not None and (plus or f'{i}:{n}' not in force): continue
            old = re.search(rf'(?m)^{n} · (.*)$', s)
            if not old: print(f'  {i} {n}: no such line'); continue
            if plus:
                if nums(new): print(f'  {i} {n} +: has a number, not added: {new}'); continue
                k = next(f'{n}{c}' for c in 'zyxwv' if not re.search(rf'(?m)^{n}{c} · ', s))
                nxt = re.compile(rf'(?ms)^{n} · .*?(?=^N\d|^## |\Z)').search(s)
                s = s[:nxt.end()].rstrip('\n') + f'\n\n{k} · {new}\n> 1 N: "{" ".join(new.split()[:6]).rstrip(".,;:?")}"\n\n' + s[nxt.end():]; done += 1; continue
            if new == old[1]: continue
            if re.search(r'\d', new): print(f'  {i} {n}: digits, refused: {new}'); continue
            a, b = nums(old[1]), nums(new)
            if a != b and not card and force is None:
                print(f'  {i} {n}: numbers differ {dict((a - b) + (b - a))}\n     OLD {old[1]}\n     NEW {new}'); continue
            if card: print(f'  {i} {n}: CARD, check the cue\n     OLD {old[1]}\n     NEW {new}')
            s = s[:old.start(1)] + new + s[old.end(1):]; done += 1
        p.write_text(s); print(f'{i}: {done} edits in')

if __name__ == '__main__':
    c, *a = sys.argv[1:]
    if c == 'write': write(a[0], a[1:])
    elif c == 'show':
        for j in a:
            for i, part in blocks(j): print(j, part.split('\n')[0]); print('   ', ' '.join(re.findall(r'(?m)^\**Stops?:?.*$', part))[:400])
    elif c == 'apply':
        opt = lambda o: set(a[a.index(o) + 1].split(',')) if o in a else None
        apply(a[0], opt('--skip') or set(), opt('--force'))
