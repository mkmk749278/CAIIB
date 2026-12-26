import re,sys,difflib,glob
# sim.py CLASS round-with-letter : share of the heard words still in the present script
c,r=sys.argv[1:3]
p=[f for f in (f'research/jaiib/tasks/github_test/{c}_{r}.md',f'.cache/jaiib/listen/JAIIB_PPB_LISTEN_{c}_{r}.md') if glob.glob(f)][0]
t=open(p).read(); t=t[t.index('narration, exactly as spoken'):]; a=' '.join(re.sub(r' \(pause.*?\)','',l) for l in t.split('\n\n')[1:]).split()
b=' '.join(re.findall(r'(?m)^N\d+\w* · (.*)$',open(f'course/jaiib/ppb/{c[0]}/{c}/script_class.md').read())).split()
print(c,r,len(a),len(b),round(difflib.SequenceMatcher(None,a,b,autojunk=False).ratio(),3))
