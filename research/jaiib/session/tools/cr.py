import csv,glob,subprocess,re,sys
p=sys.argv[1]; cl=sys.argv[2:]
t=subprocess.run(f'python3 research/jaiib/tasks/cover.py read {p} .cache/cov_in '+' '.join(cl),shell=True,capture_output=True,text=True).stdout
print('\n'.join(l[:400] for l in t.split('\n')))
d={q['qid']:q for f in glob.glob(f'.cache/jaiib/scripts/JAIIB_{p}_SCRIPT_*/questions.csv') for q in csv.DictReader(open(f))}
print('---- answers')
ids=re.findall(r'(?m)^(\S+-\d+) x',t); open(f'.cache/last_open_{p}','w').write('\n'.join(ids))
for i in ids: print(i[-4:],'|',(d[i].get('answer') or '')[:420])
