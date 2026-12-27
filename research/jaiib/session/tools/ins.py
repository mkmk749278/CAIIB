# ins.py <dir> : reads blocks "@CLASS|anchor" + lines from stdin, inserts after the line that contains the anchor (once)
import sys,re
d=sys.argv[1]; blocks=[];cur=None
for l in sys.stdin.read().split('\n'):
    if l.startswith('@'):
        c,a=l[1:].split('|',1); cur=(c,a,[]); blocks.append(cur)
    elif l.strip(): cur[2].append(l.rstrip())
for c,a,new in blocks:
    p=f'{d}/{c}.txt'; L=open(p).read().split('\n')
    ix=[i for i,x in enumerate(L) if a in x]
    if len(ix)!=1: print('??',c,len(ix),a); continue
    L[ix[0]+1:ix[0]+1]=new; open(p,'w').write('\n'.join(L)); print('ok',c,len(new))
