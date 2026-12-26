"""build.py CLASS src.txt : src = header up to '===', then '## Title' lines and 'text || card [|| hold]' ; card starting 'M:' = map; numbers lines."""
import os, sys
from pathlib import Path
c,src=sys.argv[1:3]; h,b=Path(src).read_text().split('\n===\n'); o=[h.strip(),'','---','']; n=0
for l in b.split('\n'):
    if not l.strip(): continue
    if l.startswith('## '): o+=[l,'']; continue
    p=[x.strip() for x in l.split('||')]; n+=1; assert len(p)>=2,l
    k=p[1][2:].strip() if p[1].startswith('M:') else f'"{p[1]}"'; tag='1 M' if p[1].startswith('M:') else '1 C'
    o+=[f'N{n:03d} · {p[0]}','',f'> {tag}: {k}'+(f' · H: {p[2]} s' if len(p)>2 else ''),'']
f=Path(f'course/jaiib/{os.environ.get('P','PPB').lower()}/{c[0]}/{c}/script_class.md'); f.parent.mkdir(parents=True,exist_ok=True); f.write_text('\n'.join(o)); print(n,'lines')
