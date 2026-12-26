"""lists.py [--first1 X,Y] [--first2 X,Y]: rebuilds what each lane must hear, from the facts: for every unlocked RBWM class, does Gemini 1 / 2 have an answer of 8+ on words still >=0.95 the same? If not: a job with a NEW file name (a Gemini that read a file once keeps the old words)."""
import re,os,sys,csv,difflib,subprocess
from concurrent.futures import ProcessPoolExecutor as P
D='research/jaiib/tasks/github_test/'; I='.cache/jaiib/listen_in/'
def job(c,r):
    for f in (D+f'RBWM_{c}_{r}.md',f'.cache/jaiib/listen/JAIIB_RBWM_LISTEN_{c}_{r}.md'):  # the job file is what was heard; the local copy may have been renewed later
        if os.path.exists(f):
            t=open(f).read()
            if 'narration, exactly as spoken' in t: t=t[t.index('narration, exactly as spoken'):]; return ' '.join(re.sub(r' \(pause.*?\)','',l) for l in t.split('\n\n')[1:]).split()
def go(c):
    s=open(f'course/jaiib/rbwm/{c[0]}/{c}/script_class.md').read()
    if re.search(r'(?m)^- Status: \*\*c[\d.]+ LOCKED',s): return c,None
    b=' '.join(re.findall(r'(?m)^N\d+\w* · (.*)$',s)).split(); need=[]
    for k in 'ab':
        ok=False
        for n in range(1,9):
            a=I+f'RBWM_{c}_r{n}{k}/from_github.md'
            if not os.path.exists(a): continue
            sc=[float(x) for x in re.findall(r'(?<![\d.])(\d(?:\.\d)?|10) ?/ ?10',open(a).read())[:4]]; j=job(c,f'r{n}{k}')
            if len(sc)==4 and min(sc)>=8 and j and difflib.SequenceMatcher(None,j,b,autojunk=False).ratio()>=0.945: ok=True
        if not ok: need.append(k)
    return c,need
cl=[r['lesson'] for r in csv.DictReader(open('research/jaiib/rbwm/course_plan.csv'))]; cl=[c for c in cl if os.path.exists(f'course/jaiib/rbwm/{c[0]}/{c}/script_class.md')]
with P() as e: R=dict(e.map(go,cl))

arg=dict(a.split('=') for a in sys.argv[1:] if '=' in a); new=set(); L={'a':[], 'b':[]}
for c in cl:
    for k in R[c] or []:
        n=2
        while os.path.exists(I+f'RBWM_{c}_r{n}{k}/from_github.md'): n+=1
        L[k].append((c,n)); new.add((c,n))
T={r['lesson']:r['title'] for r in csv.DictReader(open('research/jaiib/rbwm/course_plan.csv'))}
def q(x): return subprocess.run(['bash','research/jaiib/tasks/queue_listen.sh',x[0],f'r{x[1]}','2'],env={**os.environ,'P':'RBWM'},capture_output=True,text=True).stdout
for x in sorted(new):
    o=q(x)
    if 'FAULT' in o: print(x,o)
for g,k in ((1,'a'),(2,'b')):
    ppb=[x for x in arg.get(f'ppb{g}','').split(',') if x and not os.path.exists(I+x+'/from_github.md')]
    # a class the OTHER lane has passed comes first: one listen locks it
    o='b' if k=='a' else 'a'; ks=sorted(L[k],key=lambda x:(o in (R[x[0]] or []),cl.index(x[0])))
    print(subprocess.run(['bash','research/jaiib/tasks/gh_give.sh',str(g)]+ppb+[f'RBWM_{c}_r{n}{k}' for c,n in ks],capture_output=True,text=True).stdout.strip()[-300:])
print('one listen from locking:',' '.join(c for c in cl if R[c] is not None and len(R[c])==1)); print('ready:',' '.join(c for c in cl if R[c]==[])); print('locked:',sum(R[c] is None for c in cl))
