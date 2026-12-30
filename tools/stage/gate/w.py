import json,sys
i,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); w=json.load(open(f'.cache/v/sto/{i}/words.json'))
k=w['words'][0]; g=(lambda x:(x.get('word') or x.get('w') or x.get('text'),x.get('start',x.get('s')))) if isinstance(k,dict) else (lambda x:(x[0],x[1]))
print(i,' '.join(g(x)[0] for x in w['words'] if a<=g(x)[1]<=b))
