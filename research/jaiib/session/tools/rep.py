import sys,json
def r(p,prs):
    s=open(p).read(); miss=[]
    for a,b in prs:
        if a not in s: miss.append(a); continue
        s=s.replace(a,b)
    open(p,'w').write(s)
    if miss: print('MISSING',p,miss)
