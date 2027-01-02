import json,sys
i=sys.argv[1]; w=json.load(open(f'video/stage/{i}/data/{i.lower()}_words.json')); w=w if isinstance(w,list) else w.get('words')
g=lambda x,*k:next(x[i] for i in k if i in x)
for r in sys.argv[2:]:
    a,b=map(float,r.split('-')); print(r,' '.join(f"{g(x,'w','word','text')}<{g(x,'s','start','t'):.1f}>" if n%5==0 else g(x,'w','word','text') for n,x in enumerate(x for x in w if a<=g(x,'s','start','t')<=b)),'\n')
