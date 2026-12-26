"""close_stale.py : a job file that is on no list any more and has no answer is replaced by a short note, so that a Gemini with an old list does not hear old words"""
import re,glob,os
D='research/jaiib/tasks/github_test/'; L={g:open(D+f'GEMINI{g}.md').read() for g in(1,2)}; n=0
allj=set(re.findall(r'`([A-Z_]*[A-DR][0-9R]+[a-d]?_r\d+[a-d])`',L[1]+L[2]))
for f in glob.glob(D+'*_r[0-9]*[ab].md'):
    x=os.path.basename(f)[:-3]
    if x in allj or os.path.exists(f'.cache/jaiib/listen_in/{x}/from_github.md'): continue
    t=open(f).read()
    if t.startswith('# Closed'): continue
    g=1 if x[-1]=='a' else 2; m=re.search(r'gemini/listen-(\d)',t); g=m[1] if m else g
    open(f,'w').write(f'# Closed: {x}\n\nThe words of this lesson have changed, so this job is closed. Write no answer for it.\n\nYour list is an old one. Read `{D}GEMINI{g}.md` on `main` again now, and go on with the first job there that has no answer on your branch.\n'); n+=1
print('closed',n)
