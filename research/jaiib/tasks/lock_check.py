#!/usr/bin/env python3
"""lock_check.py <PAPER> <class> <answer folder of the taken draft>: before a lock. Every past question of the class must still be answered by the FINAL spoken words. Prints the questions whose answering lines were changed after the draft (part2.md says which lines answer which question), with the final words of the changed lines; the rest are unchanged. Read each one."""
import csv, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[3]; P, c, d = sys.argv[1:4]
lines = lambda t: {m[1]: re.sub(r'\s+', ' ', m[2]).strip() for m in re.finditer(r'(?m)^(N\d+\w*) · (.*)$', re.sub(r'\\([^\w\s])', r'\1', t))}
new = lines((R / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md').read_text())
old = {}
for f in sorted(Path(d).glob('from*.md')):
    x = lines(f.read_text()); old = x if len(x) > len(old) else old
q = {r['qid']: r for r in csv.DictReader(open(R / f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}/questions.csv'))} if (R / f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}/questions.csv').exists() else {}
ch = {k for k in set(new) | set(old) if new.get(k) != old.get(k)}; n = bad = 0; shown = set()
for m in re.finditer(r'(?m)^"?(%s-\d+)"?,(.*)$' % P, (Path(d) / 'part2.md').read_text()):
    ids = re.findall(r'N\d+\w*', m[2]); n += 1; hit = [i for i in ids if i in ch]
    if not hit: continue
    bad += 1; r = q.get(m[1], {}); keep = [i for i in ids if i in new and i not in ch]
    if '--short' in sys.argv and keep: continue
    print(f"\n{m[1]} | {' / '.join(str(v) for k, v in r.items() if k not in ('qid', 'class', 'step') and v)[:420]}\n   unchanged {keep} changed {hit}")
    for i in hit:
        if i not in shown: shown.add(i); print(f"     {i}: {new.get(i, 'GONE')}")
print(f'\n{c}: {n} questions, {bad} to read, {len(ch)} lines changed')
