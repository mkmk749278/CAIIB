"""apr.py CLASS_ROUND n,n ... : applies the numbered edits of an answer to the RBWM .txt (dashes to commas), marks it seen"""
import re,sys,glob,pathlib
clean=lambda s: re.sub(r'\s*\(pause \d+ seconds?\)','',s.strip().strip('"“”`* \n-')).strip()
for a in sys.argv[1:]:
    x,ns=a.split(':'); c=x.split('_')[0]; ns=[int(i) for i in ns.split(',') if i]
    s=re.sub(r'\\([^\w\s])',r'\1',open(f'.cache/jaiib/listen_in/RBWM_{x}/from_github.md').read())
    f=f'.cache/jaiib/rbwm/{c}.txt'; t=open(f).read()
    for i,m in enumerate(re.finditer(r'(?s)\bOLD\b\**:?\**:?\s*(.*?)\s*\**\bNEW\b\**:?\**:?\s*(.*?)\s*[-*\s]*\**\b(?:WHY|Why)\b',s),1):
        if i not in ns: continue
        o,n=clean(m[1]),clean(m[2]); n=re.sub(r'\s*[—–]\s*',', ',n)
        if t.count(o)!=1: print(x,i,'count',t.count(o),o[:60]); continue
        t=t.replace(o,n,1)
    open(f,'w').write(t); pathlib.Path(f'.cache/jaiib/seen_RBWM_{x}').touch()
