import re,sys,json
p=sys.argv[1]; C=json.load(open(sys.argv[2])); s=open(p).read()
def rep(m):
    i=m.group(1); h=re.search(r' · H: \d+ s',m.group(3))
    return m.group(2)+'\n> '+C[i]+(h.group(0) if h else '')
s=re.sub(r'^(([NR]\d+[a-z]?) · .*)\n> 1 N: \(cue to write: Gemini line\)(.*)$', lambda m: rep(type('M',(),{'group':lambda self,k:[None,m.group(2),m.group(1),m.group(3)][k]})()), s, flags=re.M)
open(p,'w').write(s); print('left:',s.count('cue to write'))
