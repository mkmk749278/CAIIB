#!/usr/bin/env python3
"""clipped.py <ID> …: words on the board that were cut out of a spoken sentence and stop in its middle ("What is the gap, and does"), and machine-made "Key Point · …" cards
(30 Dec 2026: D02, D04, D01b, D03, D07b and DR passed every other check with 60 to 135 such cards each). run_checks.py fails a class with more than LIMIT of them:
a good class has 0 to 6, mostly short names that only look cut."""
import glob, os, re, sys
LIMIT = 12
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9%₹ ]', ' ', s.lower())).strip()
END = set('a an the and or but if is are was were does do did when which who why of to in at by for from with as that this its his her their it not than then so can could must may will into under about per be has have had al'.split())
SKIP = ('id', 'line', 'type', 'kind', 'icon', 'color', 'tone', 'mode', 'line_id')
def stills(bundle):
    import json, os, subprocess
    js = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'stills.js')
    r = subprocess.run(['node', js, bundle], capture_output=True, text=True)
    return [{'check': 'still_board', 'time': a, 'ts': f'{int(a // 60)}:{a % 60:04.1f}', 'detail': f'Band 3 frozen for {d:.2f}s starting at {int(a // 60)}:{a % 60:04.1f} (>= 14s): nothing new comes on the board. '
             'Put there what the voice says then (a time in "beats" alone shows nothing).'} for a, d in json.loads(r.stdout or '[]')]


def scan(bundle, script):
    say = ' '.join(l.split('·', 1)[-1] for l in open(script, encoding='utf8') if re.match(r'^[A-Z]\d+\w* ·', l))
    raw = say.split(); words = [norm(w) for w in raw]; join = ' ' + ' '.join(w for w in words if w) + ' '
    ends = {i for i, w in enumerate(raw) if re.search(r'[.?!,;:]["’”]?$', w)}; out = []
    for p in sorted(glob.glob(f'{bundle}/chapters/*.js') + glob.glob(f'{bundle}/shared.js')):
        for k, l in enumerate(open(p, encoding='utf8'), 1):
            for m in re.finditer(r'"?(\w+)"?:\s*"((?:[^"\\]|\\.)+)"', l):
                if m[1] in SKIP: continue
                t = m[2]; q = norm(t).split()
                if len(q) < 3 and not t.startswith('Key Point ·'): continue
                why = ''
                if t.startswith('Key Point ·'): why = 'KEYPOINT'
                elif q[-1] in END and not re.search(r'[?!:)]\s*$', t): why = 'ENDS'
                elif len(q) > 3 and not t.rstrip().endswith('?') and ' ' + ' '.join(q) + ' ' in join:
                    at = next((i for i in range(len(words) - len(q) + 1) if words[i:i + len(q)] == q), None)
                    if at is not None and at + len(q) - 1 not in ends: why = 'CUT'
                if why: out.append(f'{why} {p.split("/")[-1]}:{k} {m[1]}: {t}')
    return out
# Empty cards (1 Jan 2027): ABM_A03 r2 passed every check with 113 cards such as "Follow the board" and "Next step on board", put there only to have a change in every sentence
EMPTY = re.compile(r"^((follow|look at|see|watch) the (board|screen|sum|steps?)|next step( on (the )?board)?|(check|verify|note|read) (each|every|the|all)( \w+)? (figures?|steps?|numbers?|mean|data|board)|verify on (the )?calculator|key (exam |case |class )?(step|point|idea)( here)?|(add|subtract|multiply|divide|solve|read|look|watch|calculate|listen)( it)? (carefully|closely)|(add|check|solve|work) (it )?on (the |your )?calculator|solve step by step|step by step|divide by total count|compute the total|use class midpoint|note each group.?s data|pause if needed|keep going|stay with (me|this)|think carefully|remember this|important( point)?)[.!]?$", re.I)
PAIR = re.compile(r"^[A-Z][\w'’-]*, [A-Z][\w'’-]*$")  # "Back, Gomti", "Alka, Opens": ABM_A04 r3 had 217 of them
def empty(bundle):
    out = []
    for p in sorted(glob.glob(f'{bundle}/chapters/*.js')):
        for k, l in enumerate(open(p, encoding='utf8'), 1):
            for m in re.finditer(r'"?(text|note|sub|sub2|body|footer|label|hint)"?:\s*"((?:[^"\\]|\\.)+)"', l):
                if EMPTY.match(m[2].strip()) or PAIR.match(m[2].strip()): out.append(f'{p.split("/")[-1]}:{k} "{m[2]}"')
    return out
# Sums written as they are spoken (2 Jan 2027): ABM_A20 r2 passed everything with 21 lines such as "Times four equals ninety-two then plus". Finished classes have 0 to 3 ("Two minuses = plus")
SPOKEN = 6
_N = set('one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore zero point'.split())
_O = set('plus minus times divided equals press square'.split())
def spoken_sums(bundle):
    out = []
    for p in sorted(glob.glob(f'{bundle}/chapters/*.js')):
        for m in re.finditer(r'"?(text|sub|sub2|body|body2|answer)"?:\s*"((?:[^"\\]|\\.)+)"', open(p, encoding='utf8').read()):
            q = re.findall(r'[a-z]+', m[2].lower()); n = sum(w in _N for w in q); o = sum(w in _O for w in q)
            if not re.search(r'[0-9₹]', m[2]) and (n >= 2 or n and o): out.append(f'{p.split("/")[-1]}: "{m[2]}"')
    return out
# Stumps (1 Jan 2027): told that its boards stood still, a Gemini filled ABM_A02 r2 with 200 bare words picked out of the sentence being said ("Gives", "Farooq", "End class drawer")
STUMPS = 25  # the 76 finished classes have 0 to 15 (Yes / No, True / False, a name)
WHY = 'A learner who looks up must understand the line without the voice: take the stray words away and show the figure, the step of the sum, the rule or the contrast that the voice gives at that moment, in 3 to 8 words ("Third party answers for the absent borrower").'
def stumps(bundle, script):
    say = [norm(w) for l in open(script, encoding='utf8') if re.match(r'^[A-Z]+\d+\w* ·', l) for w in l.split('·', 1)[-1].split()]; say = [w for w in say if w]
    at = {}; out = []
    for i, w in enumerate(say): at.setdefault(w, []).append(i)
    for p in sorted(glob.glob(f'{bundle}/chapters/*.js')):
        T = re.sub(r'\s+', ' ', open(p, encoding='utf8').read())
        for m in re.finditer(r'"?t"?: ?[\d.]+, ?"?text"?: ?"((?:[^"\\]|\\.)+)"', T):
            s = m[1].strip(); q = norm(s).split()
            if not q or len(q) > 5 or re.search(r'[^A-Za-z\' ’-]', s): continue
            if len(q) == 1: out.append(f'{p.split("/")[-1]}: "{s}"'); continue
            for i in at.get(q[0], []):
                j = i
                for w in q[1:]:
                    j = None if j is None else next((k for k in range(j + 1, min(j + 5, len(say))) if say[k] == w), None)
                if j is not None and j - i > len(q) - 1: out.append(f'{p.split("/")[-1]}: "{s}"'); break
    return out
if __name__ == '__main__':
    for ID in sys.argv[1:]:
        f = [p for p in glob.glob('course/bfm/*/*/script_class.md') + glob.glob('course/bfm/00_start/script_class.md') if re.search(rf'^# {ID}\b', open(p, encoding='utf8').read(400), re.M)] if '_' not in ID else [p for p in ['course/{}/{}/{}/script_class.md'.format(ID.split('_')[0].lower(), ID.split('_')[1][0], ID.split('_')[1])] if os.path.exists(p)]
        if not f: print(f'== {ID}: no script found'); continue
        r = scan(f'video/stage/{ID}', f[0])
        for x in r: print(ID, x)
        e = empty(f'video/stage/{ID}')
        for x in e: print(ID, 'EMPTY', x)
        u = stumps(f'video/stage/{ID}', f[0])
        if len(u) > 5: [print(ID, 'STUMP', x) for x in u]
        print(f'== {ID}: {len(r)} to read, {len(e)} empty, {len(u)} stumps')
