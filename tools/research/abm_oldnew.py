#!/usr/bin/env python3
"""Put the OLD / NEW line edits of a blind-listening answer (ABM_LISTEN_<ID> rN) into the class script.
  abm_oldnew.py <ID> <rN> [--skip 0,3]     edits are numbered from 0; read them all first
An OLD that runs over two lines, has digits in the NEW or changes a number word is only shown, never applied; --force 2,5 applies after a hand check."""
import re, sys
from collections import Counter
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); from abm_polish import nums, script
i, r, *a = sys.argv[1:]
opt = lambda o: {int(x) for x in a[a.index(o) + 1].split(',')} if o in a else set()
t = Path(f'research/abm/inbox/gemini_ABM_LISTEN_{i}_{r}.md').read_text().replace('\\', '').replace('**', '').replace('`', '')
p = script(i); s = p.read_text(); n = 0
for k, (o, w) in enumerate(re.findall(r'OLD:\W*?"(.*?)"\s*\n*\W*NEW:\W*?"(.*?)"\s*(?:\n|$|Why|\(|—)', t)):
    o, w = (re.sub(r'\s*\(pause \d+ seconds?\)', '', x).replace('**', '') for x in (o, w))
    if k in opt('--skip'): print(i, k, 'skipped'); continue
    if s.count(o) != 1: print(i, k, f'found {s.count(o)} times:', o[:90]); continue
    if (nums(o) != nums(w) or re.search(r'\d', w)) and k not in opt('--force'): print(i, k, 'numbers differ', dict((nums(o) - nums(w)) + (nums(w) - nums(o))), '\n   ', w); continue
    s = s.replace(o, w); n += 1
p.write_text(s); print(f'{i}: {n} edits in')
