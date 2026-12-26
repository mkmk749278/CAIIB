import sys,re,glob,os
# search spoken words of all RBWM classes
for pat in sys.argv[1:]:
    print('##',pat)
    for f in sorted(glob.glob('.cache/jaiib/rbwm/[A-D][0-9]*.txt')):
        if 'pack' in f: continue
        t=open(f).read().split('===\n',1)[-1]
        hits=[l.split(' || ')[0] for l in t.split('\n') if re.search(pat,l.split(' || ')[0],re.I)]
        if hits: print(os.path.basename(f)[:-4],len(hits),'|',hits[0][:170])
