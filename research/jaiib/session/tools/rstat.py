import re,glob
p='research/jaiib/STATUS.md'; t=open(p).read()
L=sorted(f.split('/')[-2] for f in glob.glob('course/jaiib/rbwm/*/*/script_class.md') if re.search(r'(?m)^- Status: \*\*c[\d.]+ LOCKED',open(f).read()))
t,k=re.subn(r'\*\*RBWM LOCKED \([^)]*\):[^*\n]*',lambda m:f'**RBWM LOCKED ({len(L)} of 107): '+', '.join(L)+('.' if m[0].endswith('.') else ''),t); open(p,'w').write(t); print(len(L),k)
