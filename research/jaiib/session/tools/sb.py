# sb.py edits.txt : lines "A03 | old => new" (substring, must be unique)
import sys
D={}; bad=0;n=0
for l in open(sys.argv[1]).read().split('\n'):
    if ' => ' not in l: continue
    c,r=l.split(' | ',1); a,b=r.split(' => ',1); c=c.strip()
    p=f"/home/user/CAIIB/.cache/{'script_ie' if __import__('os').environ.get('P','IEIFS')=='IEIFS' else 'script_afm'}/{c}.txt"; t=D.get(p) or open(p).read()
    if t.count(a)!=1: print('LOOK',c,t.count(a),a[:80]); bad+=1; continue
    D[p]=t.replace(a,b); n+=1
for p,t in D.items(): open(p,'w').write(t)
print('done',n,'bad',bad)
