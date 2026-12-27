# questions.csv for classes written without a plan (sub-topic split from course_plan + plan_split)
import csv,sys
from pathlib import Path
PP=__import__('os').environ.get('P','IEIFS'); D=Path(f'research/jaiib/{PP.lower()}'); rd=lambda p:list(csv.DictReader(open(D/p)))
P={r['lesson']:r['syllabus_ids'].split() for r in rd('course_plan.csv')}
S={}
for r in rd('plan_split.csv'): S.setdefault(r['id'],[]).append(r['lesson'])
A=rd('recalls/answers.csv')
for c in sys.argv[1:]:
    q=[r for r in A if (c in S[r['qid']] if r['qid'] in S else r['syllabus_id'] in P[c])]
    b=Path(f'.cache/jaiib/scripts/JAIIB_{PP}_SCRIPT_{c}'); b.mkdir(parents=True,exist_ok=True)
    H='qid,form,question,numbers,times,cycles,answer,fids,extra'.split(',')
    with (b/'questions.csv').open('w',newline='') as f:
        w=csv.writer(f); w.writerow(H); w.writerows([r[h] for h in H] for r in q)
    print(c,len(q),end=' · ')
