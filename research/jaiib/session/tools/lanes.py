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
L={'1':[],'2':[]}
D=lambda c:re.match(r'D(2[7-9]|3\d)',c)
P={}
for x in open('.cache/st.out'):   # who passed the class in the open round or the one before
    m=re.match(r'(IEIFS|AFM) (\w+) \{(.*)\} \|',x)
    if m: P[(m[1],m[2])]={int(r):set(re.findall(r'[ab]: ?(\d)',v)) for r,v in re.findall(r'r(\d+): \{(.*?)\}',m[3])}
front={'1':[],'2':[]}; rest={'1':[],'2':[]}; seen=set()
for p,c,r,l in sorted(jobs,key=lambda j:(j[0]=='AFM',-int(j[2][1]),j[1],j[3])):
    if r!=last[(p,c)] or (p,c) not in P: continue   # st.out lists only classes that are not locked
    n=int(r[1:]); q=P.get((p,c),{}); ok=q.get(n,set())|q.get(n-1,set()); o='b' if l=='a' else 'a'
    done=who(p,f'{c}_{r}{o}'); x=f'{p}_{c}_{r}{l}'
    if ok:                                  # one more pass locks it: only a Gemini that has not passed it, and one letter is enough
        if (p,c) in seen: continue
        can=[g for g in '12' if g not in ok and g!=done]
        if not can: continue
        g=min(can,key=lambda g:len(front[g])); seen.add((p,c)); front[g].append(x)
    else:
        g='1' if l=='a' else '2'
        if done==g: g='2' if g=='1' else '1'
        rest[g].append(x)
for g in L: L[g]=front[g]+rest[g]; print('front',g,len(front[g]))
for i,x in enumerate(sorted((a for a in sys.argv[1:] if 'COVER' in a),reverse=True)): L['12'[i%2]].insert(0,x)
import os
for x in sorted(Path(f).stem for f in glob.glob('research/jaiib/tasks/github_test/FREEZE_*.md')):   # year-end sweeps come after the listens; odd = Gemini 1, even = Gemini 2, a finished lane helps the other
    if not os.path.exists(f'.cache/freeze/{x}.md') and not (os.path.exists('.cache/freeze_drive.txt') and x[-2:] in open('.cache/freeze_drive.txt').read().split()): L['1' if int(x[-2:])%2 else '2'].append(x)
for x in sorted(Path(f).stem for f in glob.glob('research/jaiib/tasks/github_test/TWIN_*.md')):   # 28 Dec 2026: our courses against each other, after the sweeps
    if not os.path.exists(f'.cache/freeze/{x}.md'): L['1' if int(x[-2:])%2 else '2'].append(x)
ST={'BFM':{'C':'1','A':'1','B':'2','D':'2'}}   # 28 Dec 2026: the whole subject as a student; one Gemini per module, parts in order, modules in this order
for sub,o in ST.items():
    for m,g in o.items():
        for x in sorted((Path(f).stem for f in glob.glob(f'research/jaiib/tasks/github_test/STUDENT_{sub}_{m}_*.md')),key=lambda x:int(x.split('_')[-1])):
            if not os.path.exists(f'.cache/freeze/{x}.md'): L[g].append(x)
ST2={'BFM':{'B':'1','C':'2','D':'1'}}   # the mended modules once more, by the other Gemini
for sub,o in ST2.items():
    for m,g in o.items():
        for x in sorted((Path(f).stem for f in glob.glob(f'research/jaiib/tasks/github_test/STUDENT2_{sub}_{m}_*.md')),key=lambda x:int(x.split('_')[-1])):
            if not os.path.exists(f'.cache/freeze/{x}.md'): L[g].append(x)
EX={'BFM':{'A':'2','D':'2','C':'1','B':'1'}}   # past questions solved from the classes alone
for sub,o in EX.items():
    for m,g in o.items():
        for x in sorted((Path(f).stem for f in glob.glob(f'research/jaiib/tasks/github_test/EXAM_{sub}_{m}_*.md')),key=lambda x:int(x.split('_')[-1])):
            if not os.path.exists(f'.cache/freeze/{x}.md'): L[g].append(x)
SJ={'RBWM':{'A':'1','B':'1','C':'1','D':'1'},'PPB':{'A':'2','B':'2','C':'2','D':'2'}}   # after BFM: one Gemini per whole subject
for sub,o in SJ.items():
    for m,g in o.items():
        for x in sorted((Path(f).stem for f in glob.glob(f'research/jaiib/tasks/github_test/STUDENT_{sub}_{m}_*.md')),key=lambda x:int(x.split('_')[-1])):
            if not os.path.exists(f'.cache/freeze/{x}.md'): L[g].append(x)
for g in L: print(g,len(L[g]),*L[g])
if 'go' in sys.argv:
    import subprocess
    for g in L: subprocess.run(['python3','research/jaiib/tasks/gh_list.py',g,*L[g]],check=True)
