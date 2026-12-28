#!/usr/bin/env python3
"""gh_list.py 1 IEIFS_A08_r1a AFM_A01_r1a … : put open Drive listening jobs on the GitHub page of Gemini 1 or 2 (the only two with GitHub); the page then holds exactly these jobs."""
import sys, re
from pathlib import Path
g, jobs = sys.argv[1], sys.argv[2:]; D = Path('research/jaiib/tasks/github_test')
for j in jobs:
    if j.startswith(('FREEZE_','TWIN_')): continue  # make_freeze.py writes these files itself
    p, r = j.split('_', 1); cov = r.startswith('COVER_')
    s = Path(f'.cache/jaiib/cover/JAIIB_{j}.md' if cov else f'.cache/jaiib/listen/JAIIB_{p}_LISTEN_{r}.md').read_text()
    if cov: s = s.replace('\n\n', f'\n\nSave `from_gemini_{j}` here.\n\n', 1)
    n = re.sub(r'(?m)^Save `from_gemini_.*$', f'Save your answer as `research/jaiib/tasks/github_test/answers/{j}.md` on the branch `gemini/listen-{g}`.', s, count=1)
    assert n != s, j; (D / f'{j}.md').write_text(n)
f = D / f'GEMINI{g}.md'; t = f.read_text(); w = []; l = '  '
for j in jobs:
    x = f' `{j}`,'
    if len(l + x) > 150: w.append(l); l = '  '
    l += x
w.append(l.rstrip(','))
f.write_text(re.sub(r'(\n\n)(   `[\s\S]*?`)(\n\n3\. )', lambda m: m[1] + '\n'.join(w) + m[3], t, count=1)); print(g, len(jobs))
