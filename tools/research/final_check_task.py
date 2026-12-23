#!/usr/bin/env python3
"""Second past-question check, both subjects (owner, 2026-12-23: not one question missed).
final_check_task.py abm|bfm   -> task files task_<ABM|BFM>_FIN<module><n>_r1.md, every bank question once, placed in the class that should answer it.
final_check_task.py read <JOB>... -> what is not answered; every quote is looked up in the spoken words by this script.
Questions the first check marked OTHER go to the class it named.
final_check_task.py left <N> <JOB>... -> next round LEFT<N>: every question of those answered jobs that is not proven (no YES with a quote found in
today's spoken words, or an old figure) goes to the class the answer named, or stays in its own class, with today's text."""
import csv, glob, json, os, re, sys, collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
ROWS, WORDS = 170, 24000
NAME = {'bfm': 'Bank Financial Management', 'abm': 'Advanced Bank Management'}
TASKS = {'bfm': 'research/bfm/recalls', 'abm': 'research/abm/tasks'}

def spoken(p):
    v = open(p + '/voice_page_class.html').read()
    return '\n'.join(t['text'] for x in json.loads(re.search(r'^const PARTS = (.*);$', v, re.M)[1]) for t in x['turns'])

def classes(sub):
    L = {}
    for p in sorted(glob.glob(f'course/{sub}/*/*')):
        b = os.path.basename(p)
        i = {'A1': 'A01', 'A9_incoterms': 'A07', '00_start': '00'}.get(b, b)
        if os.path.exists(p + '/voice_page_class.html'):
            L[i] = (re.sub(r'^#\s*', '', open(p + '/script_class.md').readline().strip()), spoken(p))
    return L

def bank(sub):
    f = 'research/bfm/recalls/bank_mapped.csv' if sub == 'bfm' else 'research/abm/recalls/bank.csv'
    return [dict(r, cycles=r.get('cycles') or r.get('cycle') or '') for r in csv.DictReader(open(f))]

def key(q): return re.sub(r'\W+', ' ', q).strip().lower()

def moved(sub, L):
    """(old class, question) -> the class named by the first check"""
    out, un = {}, 0
    for t in glob.glob(f'{TASKS[sub]}/task_{sub.upper()}_*CHECK*_r1.md'):
        j = re.search(r'task_(.*)_r1', t)[1]
        a = glob.glob(f'research/{sub}/inbox/gemini_{j}_r1*.md')
        if not a: continue
        Q = {int(n): (c, q.split(' | numbers: ')[0].split(' | answer as recalled')[0]) for n, c, q in re.findall(r'(?m)^(\d+)\. \[(\w+) [^\]]*\] (.*)$', open(t).read())}
        group = set(c for c, _ in Q.values()) | set(re.search(r'classes (.*)', open(t).read())[1].split(', '))
        for n, rest in re.findall(r'(?m)^\|\s*\**(\d+)\**\s*\|\s*\**OTHER\**\s*\|(.*)$', '\n'.join(open(x).read() for x in a)):
            if int(n) not in Q: continue
            c, q = Q[int(n)]
            named = [x for x in re.findall(r'\b([ABCD]\d\d[b-d]?|[ABCD]R)\b', rest) if x in L and x not in group]
            if named: out[c, key(q)] = named[0]
            else: un += 1
    return out, un

def write(sub, job, I, R, L):
    T = '\n'.join(f"{n}. [{c}] {r['question']}" + (f" | numbers: {r['numbers_given']}" if r['numbers_given'] else '')
                  + f" | recalled answer: {r['claimed_answer']} | exams: {r['cycles'] or 'not known'}" for n, (c, r) in enumerate(R, 1))
    open(f'{TASKS[sub]}/task_{job}_r1.md', 'w').write(f'''# Can our student answer every past question? CAIIB {sub.upper()}, classes {", ".join(I)}

Sent {{now}}. You are the student. You have heard ONLY the classes at the end of this file, and now you sit the exam. The target is that not one question below is missed, so a wrong "yes" costs more than a wrong "no".

One row per question, in order, none skipped, in this table:

| No. | Verdict | Your answer, worked out from the classes only (at most 20 words; a sum: show it) | Exact spoken words that gave it to you |

Verdicts:
- YES: the classes gave you the answer. Copy 6 to 25 words exactly as they are spoken; a computer looks every quote up in the text, and a quote it cannot find counts as NO.
- NO: you could not answer, or only half. Say in the third column what was missing.
- CHANGED: the recalled answer is an old rule and the class teaches today's rule. Quote it, and say if the class also warns about the old figure.
- ELSEWHERE: the question clearly belongs to a class that is not in this file. Name it from the list.

If the question is only a topic ("a question on lien"), imagine a hard five-question case on it: YES only if the classes teach the definition, the rule or number, and how to use it.
If the recalled answer itself looks wrong, say so in the third column and give the right one.

After the table, two short lists:
1. **What to add**: for every NO, the class, the exact fact or method, and the official source with a web address you opened (Act, RBI Direction with paragraph, official site; a worked formula for sums). If you found no official source, write NO SOURCE.
2. **Contradictions**: two spoken lines in these classes that disagree with each other or with the current rule. Quote both.

Copy no sentence from any coaching provider or book. Save the whole answer as from_gemini in the same Drive folder as this request. If it is too long for one file, save the rest as from_gemini_part2 first, and from_gemini last.

## All classes of the subject
''' + '\n'.join(f'- {i}: {t}' for i, (t, _) in L.items()) + f'\n\n## The past questions ({len(R)})\n{T}\n\n## The classes, exactly as spoken\n' + '\n\n'.join(f'### {c}\n\n{L[c][1]}' for c in I) + '\n')

def make(sub):
    L = classes(sub); M, un = moved(sub, L); Q = collections.defaultdict(list); seen = set(); mv = 0
    for r in bank(sub):
        k = (key(r['question']), r['numbers_given'], r['claimed_answer'])
        if k in seen: continue
        seen.add(k); c = M.get((r['lesson'], key(r['question'])), r['lesson'] or 'DR'); mv += c != r['lesson']
        Q[c].append(r)
    miss = {c: len(v) for c, v in Q.items() if c not in L}
    print(sub, 'questions', len(seen), 'moved', mv, 'no class named', un, 'without a class', miss)
    mods = collections.defaultdict(list)
    for c in L: mods[c[0]].append(c)
    for m, ids in sorted(mods.items()):
        G, q, w = [[]], 0, 0
        for c in ids:
            n, k = len(Q[c]), len(L[c][1].split())
            if G[-1] and G[-1][-1][:3] != c[:3] and (q + n > ROWS or w + k > WORDS): G.append([]); q = w = 0
            G[-1].append(c); q += n; w += k
        for g, I in enumerate(G, 1):
            R = [(c, r) for c in I for r in Q[c]]
            if not R: continue
            job = f'{sub.upper()}_FIN{m}{g}'; write(sub, job, I, R, L)
            print(' ', job, ' '.join(I), len(R), 'questions')

def norm(s): return re.sub(r'[^a-z0-9]+', ' ', s.lower().replace('^', '')).strip()

def read(jobs):
    for j in jobs:
        sub = j[:3].lower(); L = classes(sub); A = ' '.join(norm(t) for _, t in L.values())
        f = sorted(glob.glob(f'research/{sub}/inbox/gemini_{j}_r1*.md'))
        if not f: print('no answer', j); continue
        t = '\n'.join(open(x).read() for x in f)
        Q = dict(re.findall(r'(?m)^(\d+)\. (\[\w+\] .*)$', open(f'{TASKS[sub]}/task_{j}_r1.md').read().split('## The classes, exactly')[0]))
        rows = {n: (v.strip(' *'), a, q) for n, v, a, q in re.findall(r'(?m)^\|\s*\**(\d+)\**\s*\|([^|]*)\|(.*)\|([^|]*)\|\s*$', t)}
        c = collections.Counter(v for v, _, _ in rows.values()); print('#####', j, len(rows), 'of', len(Q), dict(c))
        for n in Q:
            if n not in rows: print(n, 'NOT ANSWERED', Q[n][:200]); continue
            v, a, q = rows[n]
            if v in ('YES', 'CHANGED'):
                parts = [norm(x) for x in re.findall(r'["“]([^"”]+)["”]', q) or [q]]
                bits = [y.strip() for x in parts for y in re.split(r'\s{2,}', x) if len(y.split()) > 3]
                bad = [b for b in bits if b not in A and not all(norm(z) in A for z in re.split(r'\.\.\.|…', b))]
                if not bits or bad: print(n, v, 'QUOTE NOT FOUND', Q[n][:150], '||', q[:160])
            else: print(n, v, Q[n][:230], '||', a[:260])
        i = re.search(r'(?mi)^[#*\d. ]*what to add', t)
        if i: print(re.sub(r'https?\S+', lambda m: m[0][:90], t[i.start():])[:7000])

def rows_of(j, sub, A):
    """question number -> (text, proven, class named, answer given)"""
    t = '\n'.join(open(x).read() for x in sorted(glob.glob(f'research/{sub}/inbox/gemini_{j}_r1*.md')))
    Q = dict(re.findall(r'(?m)^(\d+)\. (\[\w+\] .*)$', open(f'{TASKS[sub]}/task_{j}_r1.md').read().split('## The classes, exactly')[0]))
    rows = {n: (v.strip(' *'), a, q) for n, v, a, q in re.findall(r'(?m)^\|\s*\**(\d+)\**\s*\|([^|]*)\|(.*)\|([^|]*)\|\s*$', t)}
    for n, q in Q.items():
        v, a, w = rows.get(n, ('', '', ''))
        parts = [norm(x) for x in re.findall(r'["“]([^"”]+)["”]', w) or re.findall(r'["“]([^"”]+)["”]', a + '|' + w) or [w]]  # a P(B|A) splits the table row
        bits = [x for x in parts if len(x.split()) > 3]
        fine = v == 'YES' or v == 'CHANGED' and re.search(r'(?i)warn|trap|old|earlier|previous', a) and not re.search(r'(?i)(not|no|without)( explicitly)? (warn|mention)', a)
        ok = fine and bits and all(b in A or all(norm(z) in A for z in re.split(r'\.\.\.|…', b)) for b in bits)
        yield n, q, ok, v, a + ' ' + w

MOVES = json.load(open('tools/research/final_moves.json'))

def left(N, jobs):
    by = collections.defaultdict(list)
    for j in jobs: by[j[:3].lower()].append(j)
    for sub, J in by.items():
        L = classes(sub); A = ' '.join(norm(t) for _, t in L.values()); Q = collections.defaultdict(list); c = collections.Counter()
        for j in J:
            for n, q, ok, v, note in rows_of(j, sub, A):
                c[v + ('' if ok else ', not proven')] += 1
                if ok: continue
                mv = MOVES.get(f'{j}:{n}', '')  # read by hand: the class that teaches it, MULTI (a list of topics) or UNCLEAR (the recall is garbled)
                if mv[:5] in ('MULTI', 'UNCLE'): c['by hand: ' + mv.split()[0]] += 1; continue
                m = re.match(r'\[(\w+)\] (.*?)(?: \| numbers: (.*?))? \| recalled answer: (.*?) \| exams: (.*)$', q)
                named = [x for x in re.findall(r'\b([ABCD]\d\d[a-d]?|[ABCD]R|00)\b', note) if x in L] if v == 'ELSEWHERE' else []
                k = mv or (named[0] if named else m[1])
                Q[k].append(dict(question=m[2], numbers_given=m[3] or '', claimed_answer=m[4], cycles=m[5]))
        ids = [i for i in L if Q[i]]; print(sub, dict(c), 'left', sum(map(len, Q.values())), 'in', len(ids), 'classes')
        G, w, k = [[]], 0, 0
        for i in ids:
            x = len(L[i][1].split())
            if G[-1] and (w + x > WORDS or k + len(Q[i]) > ROWS): G.append([]); w = k = 0
            G[-1].append(i); w += x; k += len(Q[i])
        for g, I in enumerate(G, 1):
            job = f'{sub.upper()}_LEFT{N}_{g}'; R = [(i, r) for i in I for r in Q[i]]
            if sub == 'bfm' and 'AR' not in I and any(i[0] == 'A' for i in I): I = I + ['AR']  # gaps of public Module A videos are filled in the revision class
            write(sub, job, I, R, L); print(' ', job, ' '.join(I), len(R))

if sys.argv[1] == 'left': left(sys.argv[2], sys.argv[3:])
elif sys.argv[1] == 'read': read(sys.argv[2:])
else:
    for s in sys.argv[1:]: make(s)
