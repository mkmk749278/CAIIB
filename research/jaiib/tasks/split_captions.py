#!/usr/bin/env python3
"""split_captions.py <CAPTIONS_n.md> <text folder txt_n> [files per job, 4]: one long video in too many parts for one job -> CAPTIONS_<n>a.md, b, ... each with its own parts."""
import re, sys
from pathlib import Path
f, d = Path(sys.argv[1]), Path(sys.argv[2]); per = int(sys.argv[3]) if len(sys.argv) > 3 else 4; t = f.read_text(); n = f.stem.split('_')[-1]
F = sorted((x.name for x in d.glob('*_part*.txt')), key=lambda s: int(re.search(r'_part(\d+)of', s)[1])); assert len({x[:11] for x in F}) == 1
jobs = -(-len(F) // per)
for j in range(jobs):
    p = F[j * len(F) // jobs:(j + 1) * len(F) // jobs]; s = 'abcdefgh'[j]; x, c = t, []
    for a, b in ((rf'_CAPTIONS_{n} r1', f'_CAPTIONS_{n}{s} r1'), (r'\d+ text files from 1 YouTube videos \(.*?in order\)\.', f'**only `{p[0]}` to `{p[-1]}`** ({len(p)} files; the other parts of this long video are separate jobs), read in order.'),
                 (r'each of the \d+ files', f'each of your {len(p)} files'), ('Do only this folder', 'Do only your parts')):
        x, k = re.subn(a, lambda m: b, x, count=1); c.append(k)
    assert c == [1, 1, 1, 1], c
    f.with_name(f'CAPTIONS_{n}{s}.md').write_text(x); print(f'{n}{s}', p[0], p[-1])
