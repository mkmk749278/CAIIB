"""setlines.py <script> <json {id: new text}>: replace the spoken text of N-lines by id; prints count."""
import json,re,sys
p,j=sys.argv[1],sys.argv[2]
new=json.load(open(j)); s=open(p,encoding='utf-8').read().split('\n'); n=0
for i,l in enumerate(s):
    m=re.match(r'^(N\d+[a-z]*) · ',l)
    if m and m.group(1) in new:
        s[i]=f"{m.group(1)} · {new.pop(m.group(1))}"; n+=1
open(p,'w',encoding='utf-8').write('\n'.join(s)); print('set',n,'missing',list(new))
