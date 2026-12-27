cd /home/user/CAIIB; for c in "$@"; do python3 research/jaiib/tasks/make_script.py IEIFS $c r1 --dry; d=.cache/jaiib/scripts/JAIIB_IEIFS_SCRIPT_$c; python3 - $d <<'P'
import csv,sys,os
d=sys.argv[1]
for f in('facts.csv','facts_near.csv'):
    if os.path.exists(f'{d}/{f}'):
        print('##',f)
        for r in csv.DictReader(open(f'{d}/{f}')): print(r['fid'],r['syllabus_id'],'|',r['point'],'| TRAP',r['trap'],'|',r.get('check',''))
print('## Q')
for r in csv.DictReader(open(d+'/questions.csv')): print(r['qid'][-4:],'x'+r['times'],'|',r['question'],r['numbers'],'|',r['answer'],'|',r['extra'][:160])
P
grep -v "^\s*$" $d/plan.md | sed -n '/^[0-9#* ]*Goal\|Opening/p; /[Cc]ase/,/[Mm]achine/p' | cut -c1-420 | head -32; done
