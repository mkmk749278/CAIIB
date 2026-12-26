"""rl.py CLASS < edits : each line "N new spoken words" (card and pause kept) or "N words || card || hold" replaces line N of the .txt; "N DEL" removes it; "N+ words || card" adds after"""
import sys,re
c=sys.argv[1]; f=f'.cache/jaiib/rbwm/{c}.txt'; L=open(f).read().split('\n'); add={}; dele=set(); k=0
for e in sys.stdin.read().split('\n'):
    m=re.match(r'(\d+)(\+?) (.*)',e.strip())
    if not m: 
        if e.strip(): print('??',e[:60])
        continue
    n=int(m[1])-1; x=m[3]; k+=1
    if m[2]: add.setdefault(n,[]).append(x); continue
    if x=='DEL': dele.add(n); continue
    if L[n].startswith('## '): assert x.startswith('## '),(c,n+1,L[n]); L[n]=x; continue
    assert ' || ' in L[n], (c,n+1,L[n][:50])
    L[n]= x if ' || ' in x else ' || '.join([x]+L[n].split(' || ')[1:])
out=[]
for i,l in enumerate(L):
    if i not in dele: out.append(l)
    out+=add.get(i,[])
open(f,'w').write('\n'.join(out)); print(c,k,'lines')
