"""The quotes of an HRM fact sheet looked up in our law texts and on their own web pages; what is open goes to a second Gemini.
python3 -I tools/research/web_quotes.py <answer.md> [-v]   law texts from Drive HRM/_downloads/law in .cache/hlaw, pages kept in .cache/hweb"""
import csv,io,re,sys,glob,hashlib,subprocess,pathlib,concurrent.futures as cf,collections
n=lambda s:re.sub(r"[^a-z0-9%₹]+"," ",s.lower()).strip()
law={g:n(open(g,encoding="utf-8").read()) for g in glob.glob(".cache/hlaw/*.txt")}
C=pathlib.Path('.cache/hweb');C.mkdir(exist_ok=True)
def get(u):
    f=C/hashlib.md5(u.encode()).hexdigest()
    if not f.exists():
        subprocess.run(['curl','-sL','--max-time','25','-A','Mozilla/5.0','-o',str(f),u])
        if not f.exists(): f.write_bytes(b'')
    b=f.read_bytes()
    if b[:4]==b'%PDF':
        t=subprocess.run(['pdftotext',str(f),'-'],capture_output=True,timeout=60).stdout.decode('utf8','ignore')
    else:
        import html;t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'(?s)<(script|style).*?</\1>',' ',b.decode('utf8','ignore'))))
    return n(t)
p=sys.argv[1];S,F,H=collections.defaultdict(set),[],None
for l in open(p,encoding="utf-8").read().replace("\r","").translate({c:None for c in [0xFEFF,*range(0xE000,0xF8FF)]}).split("\n"):
    r=[x.strip() for x in (next(csv.reader(io.StringIO(l.strip())),[]) if ',' in l else [])]
    if 'quote' in r or 'link' in r: H=r;continue
    if not H or not r or not re.match(r"[A-F]\d",r[0]): continue
    if 'link' in H:
        for u in re.findall(r'https?://[^\s,"\)]+',l): S[r[0]].add(u)
        continue
    if len(r)>len(H):
        k=H.index("quote");z=len(H)-k-1;r=r[:k]+[", ".join(r[k:len(r)-z])]+r[len(r)-z:]
    if len(r)==len(H): F.append(dict(zip(H,r)))
U={u for s in S.values() for u in s}|{u for d in F for u in re.findall(r'https?://[^\s,"\)]+',d['document'])}
U={u for u in U if 'drive.google' not in u}
with cf.ThreadPoolExecutor(12) as x: T=dict(zip(U,x.map(get,U)))
ok=law_=0;bad=[]
for d in F:
    q=n(d['quote'])
    if any(q in t for t in law.values()): law_+=1
    elif any(q in t for t in T.values()): ok+=1
    else: bad.append(d)
print(len(F),'facts',law_,'in law',ok,'on page',len(bad),'open');print('pages empty/refused:',[u[:90] for u in U if len(T[u])<600])
if '-v' in sys.argv:
    for d in bad: print(d['syllabus_id'],'|',d['document'][:60],'|',d['point'][:130],'|',d['quote'][:110])
import json
if '--json' in sys.argv:
    print('JSON'+json.dumps([dict(id=d['syllabus_id'],doc=d['document'],sec=d.get('section') or '',point=d['point'],quote=d['quote'],links=sorted(re.findall(r'https?://[^\s,"\)]+',d['document']) or S[d['syllabus_id']])) for d in bad],ensure_ascii=False))
