import glob,re,os,collections,json,csv
from concurrent.futures import ProcessPoolExecutor
D='.cache/bj/cap/'
def conv(f):
    s=open(f,encoding='utf-8',errors='ignore').read(); out=[]; last=-999; prev=''
    for b in re.split(r'\n\n+',s):
        m=re.match(r'(?:\S+\n)?(\d+):(\d+):(\d+)\.\d+ -->',b)
        if not m: continue
        t=int(m[1])*3600+int(m[2])*60+int(m[3])
        for l in b.split('\n'):
            if '-->' in l: continue
            l=re.sub(r'<[^>]+>','',l).strip()
            if not l or l==prev: continue
            if t-last>=60: out.append(f'\n[{t//60}:{t%60:02d}]'); last=t
            out.append(l); prev=l
    return f,' '.join(out),last
if __name__=='__main__':
    T={}; Q={}
    for l in open('research/bankjobs/videos.tsv'):
        p=l.rstrip('\n').split('\t')
        if len(p)>=5 and len(p[0])==11: T[p[0]]=p
    for f in glob.glob(D+'found_*.tsv'):
        for l in open(f):
            p=l.rstrip('\n').split('\t')
            if len(p[0])==11: T.setdefault(p[0],[p[0],'',*p[1:]]); 
    fs=glob.glob(D+'*.vtt'); os.makedirs('.cache/bj/txt',exist_ok=True); R=[]
    with ProcessPoolExecutor() as ex:
        for f,x,last in ex.map(conv,fs,chunksize=8):
            b=os.path.basename(f); i=b[:11]; lang=b[12:-4]; open(f'.cache/bj/txt/{i}.{lang}.txt','w').write(x)
            R.append([i,lang,len(x.encode()),last//60,*(T.get(i,['']*6)[2:])])
    csv.writer(open('.cache/bj/all.csv','w')).writerows(R)
    print(len(R),len({r[0] for r in R}),sum(r[2] for r in R)/1e6); print(collections.Counter(r[1] for r in R).most_common(8)); print('no title',sum(len(r)<6 or not r[-1] for r in R))
