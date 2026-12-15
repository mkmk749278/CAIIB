"""dellines.py <script> ID [ID…]: delete N-lines (and the cue lines right after them). A trailing heading line given
as 'H:<text>' is deleted too. Duplicate ids: deletes the LAST occurrence when the id is suffixed with '@last'."""
import re,sys
p=sys.argv[1]; ids=sys.argv[2:]; L=open(p,encoding='utf-8').read().split('\n'); out=[]; skip=False
last={i[:-5] for i in ids if i.endswith('@last')}
pos={}
for k,l in enumerate(L):
    m=re.match(r'^(N\d+[a-z]*) · ',l)
    if m: pos.setdefault(m.group(1),[]).append(k)
kill=set()
for i in ids:
    if i.startswith('H:'):
        kill|={k for k,l in enumerate(L) if l.strip()==i[2:]}; continue
    b=i[:-5] if i.endswith('@last') else i
    ks=pos.get(b,[]); ks=ks[-1:] if i.endswith('@last') else ks
    for k in ks:
        kill.add(k); j=k+1
        while j<len(L) and (L[j].startswith('>') or L[j].strip()==''):
            if L[j].startswith('>'): kill.add(j)
            j+=1
out=[l for k,l in enumerate(L) if k not in kill]
s='\n'.join(out); s=re.sub(r'\n{4,}','\n\n\n',s); open(p,'w',encoding='utf-8').write(s); print('deleted',len(kill),'lines')
