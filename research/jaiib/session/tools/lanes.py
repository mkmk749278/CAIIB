"""lanes.py: split open IE&IFS + AFM listens between GitHub Gemini 1 and 2 (never the one who gave the other letter of the same round)"""
import re,glob,sys
from pathlib import Path
have=set(re.sub(r'__.*','',Path(f).name) for f in glob.glob('.cache/lis/*'))
def who(p,k):
    for f in glob.glob(f'.cache/lis/JAIIB_{p}_LISTEN_{k}__*'):
        m=re.search(r'Listener:?\**:?\s*\**\s*Gemini\s*(\d)',open(f).read()); 
        if m: return m[1]
    return None
jobs=[]; allj=[]
for f in glob.glob('.cache/jaiib/listen/JAIIB_*_LISTEN_*.md'):
    n=Path(f).stem; m=re.match(r'JAIIB_(IEIFS|AFM)_LISTEN_(\w+?)_(r\d)([ab])$',n)
    if m: allj.append(m.groups())
    if m and n not in have: jobs.append(m.groups())
last={}
for p,c,r,l in allj: last[(p,c)]=max(last.get((p,c),''),r)
L={'1':[],'2':[]}; skip=[]
D=lambda c:re.match(r'D(2[7-9]|3\d)',c)
key=lambda j:(j[0]=='AFM', -int(j[2][1]), j[1], j[3])
for p,c,r,l in sorted(jobs,key=key):
    if r!=last[(p,c)] or (p=='IEIFS' and D(c)) or (p=='IEIFS' and c in __import__('os').environ.get('SKIP','').split()): continue
    o='b' if l=='a' else 'a'; w=who(p,f'{c}_{r}{o}')
    g='1' if l=='a' else '2'
    if w==g: g='2' if g=='1' else '1'
    L[g].append(f'{p}_{c}_{r}{l}')
for i,x in enumerate(sorted((a for a in sys.argv[1:] if 'COVER' in a),reverse=True)): L['12'[i%2]].insert(0,x)
for g in L: print(g,len(L[g]),*L[g])
if 'go' in sys.argv:
    import subprocess
    for g in L: subprocess.run(['python3','research/jaiib/tasks/gh_list.py',g,*L[g]],check=True)
