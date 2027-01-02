import sys,re,collections; sys.path.insert(0,'tools/gemini'); import pool, chat_lane
st=pool.load(); jobs=pool.scan(); o={k:j for k,j in jobs.items() if not j['answered']>j['asked']}
c=collections.Counter(); h=collections.Counter()
for k,j in o.items():
    m=re.match(r'[A-Z]+(_(?:ABM|BFM|ABFM|BRBL|HRM|PPB|RBWM|IEIFS|AFM))?',j['slug']); t=m[0] if m else j['slug'][:20]; c[(j['repo'],t,'held' if k in st['held'] else 'waiting','chat' if chat_lane.may(pool.CFG,j) else 'drive')]+=1
print(len(o)); [print(v,*k) for k,v in sorted(c.items())]
g=collections.defaultdict(list)
for k,v in st['held'].items(): g[v.get('g') or v.get('to') or str(v)[:40]].append(k.split('/')[-2] if '/' in k else k)
for x in sorted(g): print(x,g[x])
