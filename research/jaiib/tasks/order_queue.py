#!/usr/bin/env python3
"""order_queue.py: puts the waiting listen jobs into a sensible order. First the classes that already have an answer (they need only one more listener), then the rest in course order (first request, then second). Jobs that are open or answered, and all other jobs, keep their place."""
import re, fcntl, glob
Q='.cache/jaiib/queue.tsv'
with open('.cache/jaiib/lock','w') as lk:
    fcntl.flock(lk, fcntl.LOCK_EX); R=[l.split('\t') for l in open(Q).read().rstrip('\n').split('\n')]
    done={}
    for r in R:
        m=re.match(r'JAIIB_\w+_LISTEN_(\w+?)_(r\d)([ab])$',r[0])
        if m and r[3]=='in': done[m[1]]=done.get(m[1],0)+1
    w=[i for i,r in enumerate(R) if r[3]=='wait' and re.match(r'JAIIB_\w+_LISTEN_',r[0])]
    def key(r):
        m=re.match(r'JAIIB_\w+_LISTEN_(\w+?)_(r\d)([ab])$',r[0]); c=m[1]; o=(c[0],c[1:])
        return (0,o,m[2],m[3]) if done.get(c) else (1,m[3],o,m[2])
    s=sorted((R[i] for i in w),key=key)
    for i,r in zip(w,s): R[i]=r
    open(Q,'w').write('\n'.join('\t'.join(r) for r in R)+'\n')
    print(len(w),'waiting;',' '.join(r[0].split('LISTEN_')[1] for r in s[:45]))
