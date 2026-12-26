import re,glob
L=sorted(p.split('/')[-2] for p in glob.glob('course/jaiib/ppb/*/*/script_class.md') if re.search(r'Status: .*LOCKED',open(p).read()))
s=open('research/jaiib/STATUS.md').read(); s,n=re.subn(r'\*\*PPB LOCKED \(\d+\): [^*]*\*\*',f"**PPB LOCKED ({len(L)}): {', '.join(L)}.**",s); assert n==1; open('research/jaiib/STATUS.md','w').write(s); print(len(L))
