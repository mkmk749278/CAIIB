#!/usr/bin/env python3
"""make.py <IEIFS|PPB|AFM|RBWM> <papers|pages|late> <folder> <out.md>: fill RECALLS_r1_template.md for one batch of input files."""
import sys, re
from pathlib import Path
p, kind, folder, out = sys.argv[1:]; here = Path(__file__).parent
syl = (here.parent / p.lower() / 'syllabus_official.md').read_text()
name = re.search(r'Paper \w+, (.*?):', syl)[1]; subs = re.search(r'(\d+) sub-topics', syl)[1]
files = sorted(f.name for f in Path(folder).glob('*.txt'))
t = (here / 'RECALLS_r1_template.md').read_text()
t = t.replace('JAIIB_{P}_RECALLS', f'JAIIB_{p}_{kind.upper()}').replace('web_recalls/`)', f'web_recalls/{kind}/`)')
t = t.replace('{P}', p).replace('{N}', str(len(files))).replace('{NAME}', name).replace('{S}', subs)
t += '\n## The input files, so that none is missed\n' + ''.join(f'{i}. `{f}`\n' for i, f in enumerate(files, 1))
Path(out).write_text(t); print(p, kind, len(files))
