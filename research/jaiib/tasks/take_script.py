#!/usr/bin/env python3
"""take_script.py <PAPER> <class> <answer folder> [--show]: saves Gemini's script part (unescaped, part 2 cut off) as course/jaiib/<paper>/<module>/<class>/script_class.md and the rest as part2.md in the answer folder; --show prints the voice with pauses only."""
import re, sys
from pathlib import Path
P, c, d = sys.argv[1], sys.argv[2], Path(sys.argv[3]); out = Path(__file__).resolve().parents[3] / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md'
if len(sys.argv) < 5 or not out.exists():
    t = '\n'.join(f.read_text() for f in sorted(d.iterdir()) if f.name.startswith('from_gemini')); t = re.sub(r'\\([^\w\s])', r'\1', t).replace('\\_', '_')
    ks = [m.start() for m in re.finditer(r'(?m)^N\d+\w* · ', t)]; a = t.rfind('\n# ', 0, ks[0]) + 1; e = re.search(r'(?m)^(#+ .*(Part 2|part2|Coverage|Mapping|Table)|```)', t[ks[0]:]); e = ks[0] + e.start() if e else len(t)
    if ks[-1] > e + 50 and re.search(r'(?m)^N\d+\w* · ', t[e:]): print('LOOK: script lines after the cut')
    s = '\n'.join(l.rstrip() for l in t[a:e].splitlines()).rstrip().removesuffix('---').rstrip() + '\n'; s = re.sub(r'\n{3,}', '\n\n', s)
    s = re.sub(r'(?m)^(N\d+\w* · .*)\n(>)', r'\1\n\n\2', s); out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s); (d / 'part2.md').write_text(t[e:])
L = [l for l in out.read_text().split('\n') if l.strip()]
for i, l in enumerate(L):
    if l.startswith('## '): print(l)
    if re.match(r'N\d+\w* · ', l): h = re.search(r'H: (\d+)', L[i + 1]) if i + 1 < len(L) else None; print(l.replace(' · ', ' ', 1) + (f' [{h[1]}s]' if h else ''))
