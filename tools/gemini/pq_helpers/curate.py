"""curate.py <lesson> <batch> <json>: json = {"drop": [substrings], "sub": [[old,new],...]} applied to the edits fence."""
import json,sys,re
lid,name,j=sys.argv[1:4]; c=json.load(open(j))
p=f"course/bfm/{lid[0]}/{lid}/gemini_edits_{name}.md"; s=open(p,encoding='utf-8').read()
a=s.index('```')+3; a=s.index('\n',a)+1; b=s.index('```',a)
lines=s[a:b].split('\n'); out=[]; dropped=0
for l in lines:
    if any(d in l for d in c.get('drop',[])): dropped+=1; continue
    for o,n in c.get('sub',[]): l=l.replace(o,n)
    out.append(l)
s=s[:a]+'\n'.join(out)+s[b:]; open(p,'w',encoding='utf-8').write(s)
miss=[d for d in c.get('drop',[]) if d not in s[:a]+'\n'.join(lines)]
print(lid,'dropped',dropped,'of',len([l for l in lines if l.strip()]),'missing drop keys',miss)
