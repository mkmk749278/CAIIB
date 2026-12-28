# multi.py <PAPER>: unlocked classes that two different Geminis passed when the last two rounds are taken together, with their coverage state
import subprocess as S,sys,glob,re,os,csv,concurrent.futures as cf
P=sys.argv[1]; low=P.lower()
def one(c):
    p=f'course/jaiib/{low}/{c[0]}/{c}/script_class.md'
    if not os.path.exists(p) or __import__('re').search(r'(?m)^- Status: .{0,12}LOCKED', open(p).read()): return
    rs=sorted({re.search(r'_(r\d+)[ab]__',f)[1] for f in glob.glob(f'.cache/lis/JAIIB_{P}_LISTEN_{c}_r*__*') if 'superseded' not in f},key=lambda r:int(r[1:]))
    if not rs: return
    best=None
    for k in (1,2):
        o=S.run([sys.executable,'research/jaiib/tasks/listeners.py',P,c,*rs[-k:]],capture_output=True,text=True,env={**os.environ,'NOPULL':'1'}).stdout
        m=re.search(r'different Geminis: (\d)',o)
        if m and int(m[1])>=2: best=rs[-k:]; break
    n=sum(1 for _ in csv.DictReader(open(f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}/questions.csv'))) if os.path.exists(f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}/questions.csv') else '?'
    cov=any(re.search(rf'\b{c}\b',open(f).read()) for f in glob.glob(f'.cache/jaiib/cover/JAIIB_{P}_COVER_*.md') if os.path.exists('.cache/cov_in/'+os.path.basename(f)[6:]))
    if best: return f"{c}:{'+'.join(best)}:{n} {'cover answered' if cov else 'cover open'}"
with cf.ThreadPoolExecutor(8) as ex: print('\n'.join(x for x in ex.map(one,[r['lesson'] for r in csv.DictReader(open(f'research/jaiib/{low}/course_plan.csv'))]) if x))
