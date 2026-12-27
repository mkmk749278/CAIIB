import csv,sys,glob
ids=sys.argv[2:]; w=int(sys.argv[1])
seen=set()
for f in sorted(glob.glob('research/jaiib/ieifs/facts/*.csv')):
    for r in csv.DictReader(open(f)):
        k=[x for x in r if x and x.lower() in('syllabus_id','topic','sub_topic')]
        if any(r[x] in ids for x in k) and r.get('fid') not in seen:
            seen.add(r['fid']); print(r['fid'],r[k[0]],'|',r['point'][:w],'| T',(r.get('trap') or '')[:110],'|',(r.get('check') or '')[:60])
print('## Q')
A=list(csv.DictReader(open('research/jaiib/ieifs/recalls/answers.csv'))); 
for r in A:
    s=[v for k,v in r.items() if k and v in ids]
    if s: 
        v=list(r.values()); print(v[0][-4:],v[1],'x'+str(r.get('times','')),'|',(r.get('question') or v[3])[:200],(r.get('numbers') or '')[:80],'|',(r.get('answer') or '')[:w])
