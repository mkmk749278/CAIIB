"""ed.py < edits : '@ C02c' class; 'old >> new' replaces inside the .txt (once); 'A: old line start >> new full line' adds a line after the line that starts so"""
import sys
c=None;t=''
def save():
    if c: open(f'.cache/jaiib/rbwm/{c}.txt','w').write(t)
for l in sys.stdin.read().split('\n'):
    if not l.strip(): continue
    if l.startswith('@ '): save(); c=l[2:].strip(); t=open(f'.cache/jaiib/rbwm/{c}.txt').read(); continue
    add=l.startswith('A: '); o,n=(l[3:] if add else l).split(' >> ')
    if t.count(o)!=1: print(c,'COUNT',t.count(o),o[:70]); continue
    if add:
        i=t.index(o); j=t.index('\n',i); t=t[:j]+'\n'+n+t[j:]
    else: t=t.replace(o,n)
save()
