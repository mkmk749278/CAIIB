#!/usr/bin/env python3
"""Check HRM_RECALLS r1 (web pages): ids, repeats, words that stand on no page; writes research/hrm/recalls/recalls_web.csv.  check_web_recalls.py <folder with from_gemini.txt and web/>"""
import csv,re,sys,glob,collections
d=sys.argv[1];t=open(d+'/from_gemini.txt').read();i=t.index('cycle,exam_date');R=[]
ids=set(re.findall(r'\b([A-E]\d+\.\d+)\b',open('research/hrm/syllabus_official.md').read()))
C='cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence'.split(',')
P={}
for f in glob.glob(d+'/web/**/*.txt',recursive=True):
    x=open(f).read();P[x.split('\n')[0].strip().rstrip('/')]=x
stop=set('question on of the and in a an to is for with from by vs or probably asked based related what which one about given topic name concept identify definition meaning following was were are between case types type'.split())
bad=[];seen=set();cov=collections.defaultdict(list)
for r in csv.reader(t[i:].split('\n')[1:]):
    if not r: continue
    if len(r)!=11: bad.append(('columns',len(r),r[:8]));continue
    q=dict(zip(C,r));R.append(r);u=q['source_url'].rstrip('/');pg=next((v for k,v in P.items() if u in k or k.endswith(u.split('//')[-1])),None)
    if q['syllabus_id'] not in ids: bad.append(('id',q['syllabus_id'],q['question'][:60]))
    if not pg: bad.append(('url',u));continue
    k=(u,q['exam_date'],q['shift'],q['question'].lower()); 
    if k in seen: bad.append(('repeat',q['question'][:80]))
    seen.add(k);low=pg.lower();w=[a for a in re.findall(r'[a-z0-9]{3,}',q['question'].lower()) if a not in stop]
    miss=[a for a in w if a[:5] not in low]
    if w and len(miss)>len(w)*.4: bad.append(('not on page',q['question'][:110],miss[:6]))
    cov[u].append(q['question'])
print(len(R),collections.Counter(b[0] for b in bad));[print(b) for b in bad[:45]]
csv.writer(open('research/hrm/recalls/recalls_web.csv','w')).writerows([C]+R)
import json;json.dump(cov,open(d+'/cov.json','w'))
