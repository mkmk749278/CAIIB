import re,sys,json
# setcue.py <script> <json {id: cue}>: replace the first cue line after the id's spoken line
p=sys.argv[1]; C=json.load(open(sys.argv[2])); L=open(p).read().split('\n'); miss=set(C)
for i,l in enumerate(L):
    m=re.match(r'^([NR]\d+[a-z]?) · ',l)
    if m and m.group(1) in C:
        j=i+1
        if j<len(L) and L[j].startswith('> '):
            h=re.search(r' · H: \d+ s',L[j]); L[j]='> '+C[m.group(1)]+(h.group(0) if h and 'H:' not in C[m.group(1)] else '')
        else: L.insert(j,'> '+C[m.group(1)])
        miss.discard(m.group(1))
open(p,'w').write('\n'.join(L)); print('cues set; missing',sorted(miss))
