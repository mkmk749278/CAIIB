"""Second check of a fact sheet: figures in a point that are not near its quote, then every row from other sites: python3 -I tools/research/check_figures.py <sheet.md> <dir of rule .txt>"""
import csv,io,re,glob,sys
t=re.sub(r'[\ue000-\uf8ff\ufeff\u200b]','',open(sys.argv[1],encoding='utf-8').read()).replace('\r','')
m=[l.strip() for l in t.split('\n')]; i=next(k for k,l in enumerate(m) if 'syllabus_id' in l and 'document' in l and 'quote' in l); H=m[i].strip('` ').split(',')
rows=[dict(zip(H,r)) for r in csv.reader(io.StringIO('\n'.join(l for l in m[i+1:] if l and not l.startswith('`')))) if len(r)==len(H) and r[0]!='syllabus_id']
n=lambda s:re.sub(r'[^a-z0-9%₹.]+',' ',re.sub(r'(?<=\d),(?=\d)','',s).lower().replace('’',"'")).strip()
W={w:str(k) for k,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen'.split())}|{'twenty':'20','thirty':'30','sixty':'60','ninety':'90','twenty one':'21','forty five':'45'}
num=lambda s:{x.rstrip('.') .removesuffix('.00') for x in re.findall(r'\d+(?:\.\d+)?',s)}|{W[w] for w in re.findall(r'[a-z]+',s) if w in W}
T={g.split('/')[-1].split('_')[0]:n(open(g,encoding='utf-8').read()) for g in glob.glob(sys.argv[2]+'/*.txt')}
k=0
for r in rows:
    d=re.search(r'\b1\d{4}\b',r['document']); d=d and d[0]
    if d not in T: continue
    q=n(r['quote']).rstrip('. '); a=T[d].find(q); win=T[d][max(0,a-2500):a+3500]
    miss={x for x in re.findall(r'\d+(?:\.\d+)?',re.sub(r'(?<=\d),(?=\d)','',r['point']))}-num(win)-{x+'.0' for x in num(win)}
    miss={x for x in miss if x.rstrip('0').rstrip('.') not in {y.rstrip('0').rstrip('.') for y in num(win)}}
    if miss: k+=1; print(r['syllabus_id'],d,r['para'],sorted(miss),'|',r['point'],'|',r['quote'][:90])
print('rows with a figure not near its quote:',k)
print('--- WEB')
for r in rows:
    d=re.search(r'\b1\d{4}\b',r['document'])
    if not(d and d[0] in T): print(r['syllabus_id'],r['document'][:70],r['para'][:20],'|',r['point'][:260],'|',r['trap'][:110])
