import sys,re,html,subprocess,time,os,csv,glob,hashlib,threading,collections
from urllib.parse import urlparse
out=sys.argv[1]; urls=set(sys.argv[2:])
for f in glob.glob(os.path.dirname(os.path.abspath(__file__))+'/../../../.cache/jaiib/*_SOURCES_*.csv')+glob.glob(os.path.dirname(os.path.abspath(__file__))+'/../../../.cache/jaiib/*_NEWFACTS.csv'):
    for r in csv.DictReader(open(f)):
        d=r['document']
        if r['check']=='web':
            u=re.search(r'https?://[^\]]*',d); i=re.search(r'\((prid|[iI]d)=(\d+)\)',d)
            if u: urls.add(re.sub(r'\)$','',u[0]).replace(' ','%20'))
            elif i: urls.add('https://www.rbi.org.in/Scripts/'+(f'BS_PressReleaseDisplay.aspx?prid={i[2]}' if i[1]=='prid' else f'NotificationUser.aspx?Id={i[2]}'))
H=collections.defaultdict(list)
for u in sorted({re.sub(r'(?i)^https?://m\.rbi\.org\.in/scripts/', 'https://www.rbi.org.in/Scripts/', x) for x in urls}):  # m.rbi.org.in answers with an empty shell page
    h=urlparse(u).netloc.replace('m.rbi','www.rbi')
    if 'indiankanoon' in h or 'iccwbo' in h: continue
    H[h].append(u)
def go(L):
    for u in L:
        fn=f'{out}/{hashlib.md5(u.encode()).hexdigest()[:8]}.txt'
        if os.path.exists(fn): continue
        p=subprocess.run(['curl','-sL','-m','60','-A','Mozilla/5.0','-o',fn+'.raw','-w','%{http_code}',u],capture_output=True,text=True); c=p.stdout[-3:]
        b=open(fn+'.raw','rb').read() if os.path.exists(fn+'.raw') else b''
        if b[:4]==b'%PDF': t=subprocess.run(['pdftotext','-layout',fn+'.raw','-'],capture_output=True).stdout.decode('utf-8','replace')
        else: t=html.unescape(re.sub(r'(?s)<[^>]+>',' ',re.sub(r'(?is)<(script|style).*?</\1>',' ',b.decode('utf-8','replace'))))
        if c=='200': open(fn,'w').write(u+'\n'+t)
        print(c,len(t),u[:120],flush=True)
        if os.path.exists(fn+'.raw'): os.remove(fn+'.raw')
        if c in('403','429'): break
        time.sleep(4)
T=[threading.Thread(target=go,args=(L,)) for L in H.values()]; [t.start() for t in T]; [t.join() for t in T]
