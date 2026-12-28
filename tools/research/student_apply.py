#!/usr/bin/env python3
"""student_apply.py <subject> <module> <decisions.py> : puts the student review's edits into the scripts.
decisions.py holds SKIP (set of 'B03 N002' or 'B03' for a whole class), SAY (dict 'B06 N023': words we wrote ourselves; '' deletes nothing), AFTER (dict 'B05 N060': [(id, words, cue)]), CUE (dict: 'B05 N060': (old, new)).
An edit taken from the review is refused when its numbers differ from ours, unless SAY gives the words."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from student_edits import path
W = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
NUM = set(W) | set('twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore half'.split())
def nums(t): return sorted(w for w in re.findall(r'[a-z]+', t.lower().replace('percent', '')) if w in NUM)
def main():
    s, m, d = sys.argv[1:4]; D = {'SKIP': set(), 'SAY': {}, 'AFTER': {}, 'CUE': {}}; exec(open(d).read(), D)
    todo = {}; no = []
    for e in json.load(open(f'.cache/student_edits_{s}_{m}.json')):
        k = f"{e['c']} {e['n']}"
        if k in D['SKIP'] or e['c'] in D['SKIP'] or k in D['SAY']: continue
        if '(Move ' in e['new'] or not e['new'].strip().endswith(('.', '?', '!')) or not e['new'][0].isupper() or re.search(r'[.?!] [a-z]', e['new']): no.append(('broken', k)); continue
        if nums(e['old']) != nums(e['new']): no.append(('numbers', k, e['old'][:90], e['new'][:90])); continue
        todo[k] = e['new']
    todo.update(D['SAY']); by = {}
    for k in set(todo) | set(D['AFTER']) | set(D['CUE']): by.setdefault(k.split()[0], []).append(k)
    for c, ks in sorted(by.items()):
        f = path(s, c); t = open(f).read()
        for k in ks:
            n = k.split()[1]; mm = re.search(rf'(?m)^({n}\s*·\s*)(.*)$', t); assert mm, k
            if k in todo: t = t[:mm.start(2)] + todo[k] + t[mm.end(2):]
            a = re.search(rf'(?m)^{n}\s*·', t).start(); b = re.search(r'(?m)^(N\w+\s*·|#)', t[a + 1:]); b = a + 1 + b.start() if b else len(t); blk = t[a:b]
            if k in D['CUE']:
                for o, w in ([D['CUE'][k]] if isinstance(D['CUE'][k], tuple) else D['CUE'][k]): assert blk.count(o) == 1, (k, o, blk); blk = blk.replace(o, w)
            for i, words, cue in D['AFTER'].get(k, []): blk = blk.rstrip('\n') + f'\n\n{i} · {words}\n> {cue}\n\n'
            t = t[:a] + blk + t[b:]
        open(f, 'w').write(t)
    print(len(todo), 'lines changed in', len(by), 'classes'); [print('LEFT OUT', x) for x in no]
if __name__ == '__main__': main()
