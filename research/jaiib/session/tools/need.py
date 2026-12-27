# need.py: for every unlocked class: passes n in the last round, letters still open there, and how many listens are missing
import re,glob
from pathlib import Path
have=set(re.sub(r'__.*','',Path(f).name) for f in glob.glob('.cache/lis/*'))
opn=set(open('.cache/open.txt').read().split())
job=set(Path(f).stem for f in glob.glob('.cache/jaiib/listen/*.md'))
for l in open('.cache/st.out'):
    m=re.match(r'(\w+) (\w+) (.*)\| n: (\d)',l)
    if not m: continue
    p,c,n=m[1],m[2],int(m[4])
    rs=sorted({re.search(r'_(r\d+)',x)[1] for x in job if f'{p}_LISTEN_{c}_r' in x})
    r=rs[-1] if rs else '-'
    o=[x[-1] for x in sorted(job) if x.startswith(f'JAIIB_{p}_LISTEN_{c}_{r}') and x not in have]
    if n+len(o)<2 or not rs: print(p,c,r,'pass',n,'open',''.join(o),'-> send',2-n-len(o) if n+len(o)<2 else 0)
