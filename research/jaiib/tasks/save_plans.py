#!/usr/bin/env python3
"""save_plans.py <PAPER> <folder with the pulled answers> <A01_A06> ...: join the parts of a plan job into <paper>/plans/PLAN_<range>.md, with every class under "# Class A01 ..."."""
import re, sys
from pathlib import Path
P, src, D = sys.argv[1], Path(sys.argv[2]), Path(__file__).resolve().parents[1]
for r in sys.argv[3:]:
    t = '\n\n'.join(f.read_text() for f in sorted(src.glob(f'JAIIB_{P}_PLAN_{r}__*'))); t = re.sub(r'(?m)^#* *(?:\*\*)?(?:Class |Plan |Lesson )?([A-D]\d\d[a-z]?)(?:\*\*)? ?([—:–-]) *(?=\S.{4})(?!S\d)', r'# Class \1 \2 ', t)
    a, b = r.split('_'); have = list(dict.fromkeys(re.findall(r'(?m)^# Class ([A-D]\d\d[a-z]?) ', t))); o = D / P.lower() / f'plans/PLAN_{r}.md'; o.parent.mkdir(exist_ok=True); o.write_text(t); print(r, len(t), have, '' if have and have[0] == a and have[-1] == b else 'LOOK')
