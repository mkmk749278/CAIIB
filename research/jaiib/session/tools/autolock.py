# autolock.py <PAPER> <class:round[+round]:n> ... : fills in lock.py's arguments from the script's Story line and the listeners' answers
import sys,re,subprocess,glob
P=sys.argv[1]
def sc(f):
    t=re.sub(r'[*\\`]','',open(f).read()); out=[]
    for w in ('clarity','flow','exam','keep|likel'):
        m=re.search(r'(?im)^\W*(?:\d\.)?\W*[^\n:]{0,40}?(?:%s)[^:\n]{0,40}:\s*(\d+(?:\.\d)?)\s*(?:/|\(|$|out|\.)'%w,t); 
        if m: out.append(m[1])
    return ' / '.join(out)
for a in sys.argv[2:]:
    c,rs,n=a.split(':'); rs=rs.split('+')
    t=open(f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md').read()
    who=re.search(r'(?m)^- Story: (.*)$',t)[1].strip().rstrip('.')
    fs=[f for r in rs for h in 'ab' for f in glob.glob(f'.cache/lis/JAIIB_{P}_LISTEN_{c}_{r}{h}__*') if 'superseded' not in f]
    s=' and '.join(x for x in map(sc,fs) if x)
    print(c,'| scores',s)
    if '--go' in sys.argv or __import__('os').environ.get('GO'):
        r=subprocess.run([sys.executable,'research/jaiib/tasks/lock.py',P,c,'c1.1',f'{n} of {n} past questions',s,who,*rs],capture_output=True,text=True); print('   ',(r.stdout+r.stderr).strip()[-200:])
