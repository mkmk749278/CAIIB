import re,sys,glob
# ap.py CLASS ROUND n,n  : apply fixes with dashes turned to commas; prints lines
sys.path.insert(0,'.cache/jaiib')
clean=lambda s: re.sub(r'\s*\(pause \d+ seconds?\)','',s.strip().strip('"“”`* \n-')).strip()
c,r,ns=sys.argv[1:4]; ns=[int(x) for x in ns.split(',')]
s=re.sub(r'\\([^\w\s])',r'\1',open(glob.glob(f'.cache/jaiib/listen_in/{c}_{r}/*')[0]).read()); s=s[s.find('Part 2'):]; s=s[:s.find('Part 3')] if 'Part 3' in s else s
f=f'course/jaiib/ppb/{c[0]}/{c}/script_class.md' if c[0]=='A' and c!='AR' else f'.cache/jaiib/{c}.txt'; t=open(f).read()
for i,m in enumerate(re.finditer(r'(?s)\bOLD\b\**:?\**:?\s*(.*?)\s*\**\bNEW\b\**:?\**:?\s*(.*?)\s*[-*\s]*\**\b(?:WHY|Why)\b',s),1):
    if i not in ns: continue
    o,n=clean(m[1]),clean(m[2]); n=re.sub(r'\s*—\s*',', ',n)
    print(c,i,t.count(o)); t=t.replace(o,n,1)
open(f,'w').write(t)
