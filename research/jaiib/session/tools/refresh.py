"""refresh.py: for every IE&IFS class whose source changed: build+check; open unheld requests of the last round get the new words (HANDOFF_REPLACE)."""
import subprocess as S, json, re, sys, csv, os, io, contextlib
from pathlib import Path
import concurrent.futures as cf
P=__import__('os').environ.get('P','IEIFS')
cls=sys.argv[1:]; T={r['lesson']:r['title'] for r in csv.DictReader(open(f'research/jaiib/{P.lower()}/course_plan.csv'))}
S.run(['tools/drive/drive.sh','rclone','copy','gd:_gemini/pool/state.json','.cache/jaiib/pool'],capture_output=True)
held={k.split('|')[0].split('/')[-1] for k in json.load(open('.cache/jaiib/pool/state.json')).get('held',{})}
opn=set(open('.cache/open.txt').read().split())
os.environ['HANDOFF_REPLACE']='1'; sys.path.insert(0,'tools/gemini'); import handoff
todo=[]; none=[]
for c in cls:
    o=S.run(['bash','.cache/put.sh',c,'x','dry'],capture_output=True,text=True).stdout
    if 'PASS' not in o or 'pause after' in o: print(c,'CHECK',o[-300:])
    mine=sorted(n for n in opn if f'{P}_LISTEN_{c}_r' in n)
    if not mine: none.append(c); continue
    r=max(re.search(r'_(r\d+)',n)[1] for n in mine)
    S.run(['python3','research/jaiib/tasks/listen.py',P,c,r,T[c],'2'],capture_output=True)
    for n in mine:
        if n.endswith(('a','b')) and f'_{r}' in n:
            if n in held: print(n,'held'); continue
            todo.append(n)
def one(n): handoff.task(n,'r1',244,f'.cache/jaiib/listen/{n}.md'); return n
b=io.StringIO()
with cf.ThreadPoolExecutor(6) as ex, contextlib.redirect_stdout(b): d=list(ex.map(one,todo))
print('refreshed',len(d)); print('no open listen:',' '.join(none))
