"""Check a Gemini fact sheet against the rule texts word for word: python3 -I tools/research/check_facts.py <sheet.md> <dir of rule .txt> [-v] [-f]"""
import csv,io,re,sys,glob,collections
p,rules=sys.argv[1:3]; t=re.sub(r'[\ue000-\uf8ff\ufeff\u200b]','',open(p,encoding='utf-8').read()).replace('\r','')
m=[l.strip() for l in t.split('\n')]; i=next(k for k,l in enumerate(m) if 'syllabus_id' in l and 'document' in l and 'quote' in l); H=m[i].strip('` ').split(',')
if '-v' in sys.argv: print('\n'.join(x for x in m[:i] if x)[:6000])
rows=[];off=[]
for r in csv.reader(io.StringIO('\n'.join(l for l in m[i+1:] if l and not l.startswith('`')))): (rows if len(r)==len(H) else off).append(r)
rows=[dict(zip(H,r)) for r in rows if r[0]!='syllabus_id']; print(len(rows),'rows; malformed',len(off),off[:3])
n=lambda s:re.sub(r'[^a-z0-9%₹.]+',' ',s.lower().replace('’',"'")).strip()
T={g.split('/')[-1].split('_')[0]:n(open(g,encoding='utf-8').read()) for g in glob.glob(rules+'/*.txt')}
bad=[];web=[]
for r in rows:
    d=re.search(r'\b1\d{4}\b',r['document']); d=d and d[0]
    if d not in T: web.append(r); continue
    q=n(r['quote']).rstrip('. ')
    if q not in T[d]: bad.append((r,[k for k in T if q in T[k]]))
print('in our text',len(rows)-len(web)-len(bad),'quote not found',len(bad),'web',len(web),collections.Counter(r['document'][:60] for r in web).most_common(12))
for r,o in bad[:25]: print(' ',r['syllabus_id'],r['document'],r['para'],'|',r['quote'][:110],'| other doc',o)
S=collections.Counter(r['syllabus_id'] for r in rows); print(dict(sorted(S.items()))); print('kinds',collections.Counter(r['kind'] for r in rows),'traps',sum(bool(r['trap']) for r in rows),'asked',collections.Counter(r['asked_before'] for r in rows))
num=lambda s:set(re.findall(r'\d+(?:\.\d+)?',re.sub(r'(?<=\d),(?=\d)','',s)))
print('figure in point, not in quote',sum(bool(num(r['point'])-num(r['quote'])) for r in rows))
if '-f' in sys.argv:
    for r in rows:
        if num(r['point'])-num(r['quote']) or r in web: print(f"{r['syllabus_id']}|{r['document'][:28]} {r['para']}|{r['point']}|“{r['quote']}”|{r['trap'][:160]}")
