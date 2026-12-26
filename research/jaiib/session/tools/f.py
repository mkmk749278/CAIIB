import sys
d='/home/user/CAIIB/.cache/jaiib/rbwm/'
def r(f,o):
    t=open(d+f).read()
    for a,b in o:
        print(f,t.count(a),end=' ')
        if t.count(a)!=1: print('!!',a[:50])
        t=t.replace(a,b)
    open(d+f,'w').write(t)
