import re,glob,collections,sys
P=[r"Run the keys once on your own; I can wait if you pause\.",r"Take the time you need on the calculator, and pause me if it helps\.",r"Work it on your own first; the pause button is yours\.",r"Your calculator, your pace; pause whenever you need to\.",r"Press it through yourself first, and pause me if you're mid-way\.",r"Give it a few seconds; pause if it helps\.",r"Stay on it a moment; stop me if you need longer\.",r"Think it through; the pause button is yours\.",r"Take a moment with it; pause me if you need\.",r"Pause here if you'd like a little longer\.",r"Stop the video if you want a few more seconds\."]
n=collections.Counter()
for f in sorted(glob.glob('course/bfm/[BCD]/*/script_class.md')):
    c=f.split('/')[3]
    if c=='B03': continue
    s=open(f).read()
    def g(m):
        l=m[0]
        if c=='B04' and int(re.match(r'N0*(\d+)',l)[1])<50: return l
        for p in P:
            l2=re.sub(r"\s*"+p,"",l)
            if l2!=l: n[c]+=1; l=l2
        return l
    t=re.sub(r'(?m)^N\d+\w* · .*$',g,s)
    if t!=s: open(f,'w').write(t)
print(sum(n.values()),dict(n))
