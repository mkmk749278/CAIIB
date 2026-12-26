"""Which ABFM / BRBL classes still need a listen and have no open request: writes them with the next round number to .cache/s5.txt (for send_listen.py)."""
import json,re,sys,collections,glob,subprocess
sys.path.insert(0,'tools/research'); import lock_class
o=subprocess.run(['python3','tools/research/listeners.py','audit','abfm','brbl','--ids'],capture_output=True,text=True).stdout
L=json.loads(lock_class.rc('lsjson','-R','--files-only','--no-mimetype','--fast-list','--include','/{ABFM,BRBL}_LISTEN_*/**','gd:_gemini/handoff')); ev=collections.defaultdict(dict)
for x in L:
    d,n=x['Path'].split('/',1); k='q' if n=='to_gemini.md' else 'a' if n.startswith('from_') else None
    if k: ev[d][k]=max(ev[d].get(k,''),x['ModTime'])
T=[];op=0
for l in o.split('\n'):
    if ' 1 meets' in l or ': ' not in l: continue
    s=l.split()[0]
    for i in re.search(r': \d+  (.*)',l)[1].split():
        e=ev[f'{s.upper()}_LISTEN_{i}']
        if e.get('a','')>e.get('q',''):
            r=max([int(re.search(r'_r(\d+)\.md$',f)[1]) for f in glob.glob(f'research/{s}/tasks/task_{s.upper()}_LISTEN_{i}_r*.md')] or [0]); T.append(f'{s} {i} r{r+1}')
        else: op+=1
print('open',op,'to send',len(T),' · '.join(T)); open('.cache/s5.txt','w').write(' '.join(T))
