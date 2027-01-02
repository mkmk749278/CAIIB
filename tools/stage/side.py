# scenes beside the spoken words: python3 tools/stage/side.py ABM_C26
import json,glob,sys,subprocess
I=sys.argv[1]
for f in sorted(glob.glob(f'video/stage/{I}/chapters/*.js')):
    s=open(f).read(); i=s.index('] = ')+4
    for x in json.loads(s[i:].rstrip().rstrip(';')):
        w=subprocess.run(['python3','tools/stage/gate/w.py',I,str(x['t0']),str(x.get('t1') or x['t0']+10)],capture_output=True,text=True).stdout.strip().replace(I+' ','')
        h=x.pop('hold',None); [x.pop(k,None) for k in('tone','id','t1','answerTone')]
        print('##',json.dumps(x,ensure_ascii=False).replace('"tone": ',''),'HOLD' if h else '',h and (h['start'],h['end']) or ''); print('  VOICE',w)
