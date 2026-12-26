import csv,sys,glob,os
ans={}
for f in glob.glob('research/jaiib/ppb/recalls/answers*.csv'):
    for r in csv.reader(open(f)):
        if r: ans[r[0]]=r
for p in sys.argv[1:]:
    print('=== plan',p)
    for r in csv.reader(open(f'.cache/jaiib/scripts/JAIIB_PPB_SCRIPT_{p}/questions.csv')):
        a=ans.get(r[0])
        if a and r[0]!='qid': print(r[0][-4:],a[3][:140],'=>',(a[8] if len(a)>8 else a[-1])[:190])
