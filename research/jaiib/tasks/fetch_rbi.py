"""fetch.py: RBI Master Directions one at a time, 5 s apart, to plain text"""
import sys,re,html,subprocess,time,os
os.chdir(sys.argv[1])
for a in sys.argv[2:]:
    kind,i=a.split(':') if ':' in a else ('BS_ViewMasDirections',a)
    if any(f.startswith(i+'_') for f in os.listdir('.')): continue
    u=f'https://www.rbi.org.in/Scripts/{kind}.aspx?id={i}'
    p=subprocess.run(['curl','-s','-m','90','-A','Mozilla/5.0','-w','\n%{http_code}',u],capture_output=True); t=p.stdout.decode('utf-8','replace'); code=t[-3:]
    if code!='200': print(i,'HTTP',code,flush=True); 
    if code in('429','403'): break
    s=html.unescape(re.sub(r'(?s)<[^>]+>',' ',re.sub(r'(?i)</(p|tr|div|li|h\d)>|<br[^>]*>','\n',re.sub(r'(?is)<(script|style).*?</\1>',' ',t))))
    L=[' '.join(x.split()) for x in s.split('\n')]; L=[x for x in L if x]
    ti=next((x for x in L if re.search(r'(?i)directions?|scheme|circular|framework',x) and len(x)>25),'x'); ti=re.sub(r'[^a-z0-9]+','_',ti.lower())[:60]
    open(f'{i}_{ti}.txt','w').write(u+'\n'+'\n'.join(L)); print(i,len('\n'.join(L)),ti,flush=True); time.sleep(5)
