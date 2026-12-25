import csv,sys
d=f'.cache/jaiib/scripts/JAIIB_{sys.argv[2] if len(sys.argv)>2 else "PPB"}_SCRIPT_{sys.argv[1]}/'
for r in csv.DictReader(open(d+'questions.csv')): print(r['qid'][4:],r['form'][:9],'|',r['question'][:230],'|',r['numbers'][:80],'|',r['times'],'|',r['answer'][:430])
for r in csv.DictReader(open(d+'facts.csv')): print(r['fid'],r['point'][:400],'|',r['trap'][:130],'|',r['check'],r['today'][:90])
