import csv,sys,glob,os
P=os.environ.get('P','IEIFS').lower()
ids=sys.argv[2:]; w=int(sys.argv[1]); L=None; S={}
if ids[0][0] in 'ABCD' and '.' not in ids[0]:
    L=ids[0]; ids=next(r['syllabus_ids'].split() for r in csv.DictReader(open(f'research/jaiib/{P}/course_plan.csv')) if r['lesson']==L)
    for r in csv.DictReader(open(f'research/jaiib/{P}/plan_split.csv')): S.setdefault(r['id'],[]).append(r['lesson'])
ok=lambda i: not L or i not in S or L in S[i]
seen=set()
for f in sorted(glob.glob(f'research/jaiib/{P}/facts/*.csv')):
    for r in csv.DictReader(open(f)):
        k=[x for x in r if x and x.lower() in('syllabus_id','topic','sub_topic')]
        if any(r[x] in ids for x in k) and r.get('fid') not in seen and ok(r['fid']):
            seen.add(r['fid']); print(r['fid'],r[k[0]],'|',r['point'][:w],'| T',(r.get('trap') or '')[:110],'|',(r.get('check') or '')[:60])
print('## Q')
A=list(csv.DictReader(open(f'research/jaiib/{P}/recalls/answers.csv'))); 
for r in A:
    s=[v for k,v in r.items() if k and v in ids]
    if s and ok(r['qid']): 
        v=list(r.values()); print(v[0][-4:],v[1],'x'+str(r.get('times','')),'|',(r.get('question') or v[3])[:200],(r.get('numbers') or '')[:80],'|',(r.get('answer') or '')[:w])
