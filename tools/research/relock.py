"""Compare locks with who really heard each class. First: python3 tools/research/listeners.py audit abfm brbl --ids > .cache/aud.txt
Writes the classes that now meet the rule to .cache/lock.txt (for lock_class.py lock) and takes a lock back when the rule is not met."""
import re,glob,subprocess,sys
sys.path.insert(0,'tools/research'); import listeners as K
A=open('.cache/aud.txt').read(); N=K.notes(); lock=[]
for s in('abfm','brbl'):
    good=set(re.search(rf'{s} 1 meets[^\n]*: \d+  (.*)',A)[1].split())
    n=0
    for p in glob.glob(f'course/{s}/*/*/script_class.md'):
        i=p.split('/')[-2]; t=open(p).read(); L='**LOCKED' in t[:2500]
        if i in good and not L: lock+=[s,i,'x']
        if L and i not in good:
            H=K.heard(s,i,N); h='; '.join(f"{r} Gemini {g} {'/'.join(f'{x:g}' for x in v)}{'' if ok or min(v or [0])<8 else ' (named no fault, not counted)'}" for r,g,v,ok in H)
            t,k=re.subn(r'(?m)^- Status: .*$',f'- Status: **SECOND LISTENER DUE (25 Dec 2026)** · heard: {h} · a lock needs two different Geminis at 8+ that name real faults',t,count=1); assert k; open(p,'w').write(t); n+=1
    print(s,'taken back',n)
print(' '.join(lock)); open('.cache/lock.txt','w').write(' '.join(lock))
