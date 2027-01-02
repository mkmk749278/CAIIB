# fill.py <ID> <report.md> min : every still stretch with the words said there
import re,sys,json,glob
i,rep,mn=sys.argv[1],sys.argv[2],float(sys.argv[3])
W=json.load(open(glob.glob(f'video/stage/{i}/data/*words.json')[0]))['words']
S=[]
for p in glob.glob(f'video/stage/{i}/chapters/*.js'):
    s=open(p).read(); S+=json.loads(s[s.index('= [')+2:].rstrip().rstrip(';'))
S.sort(key=lambda x:x['t0']); seen=set()
for m in re.finditer(r'frozen for ([\d.]+)s starting at (\d+):([\d.]+)',open(rep).read()):
    d=float(m[1]);a=int(m[2])*60+float(m[3])
    if d<mn or a in seen: continue
    seen.add(a); sc=[x for x in S if x['t0']<=a+d][-1]
    print(f"{a:.1f}+{d} [{sc['kind']} {sc.get('heading')}] n={sum(1 for _ in (sc.get('items') or sc.get('steps') or sc.get('cards') or sc.get('aCues') or []))}:",' '.join(f"{w['word']}" + (f"<{w['start']:.1f}>" if k%7==0 else '') for k,w in enumerate(x for x in W if a<=x['start']<a+d)))
