import json,glob,sys
for p in sorted(glob.glob(f'video/stage/{sys.argv[1]}/chapters/*.js')):
    s=open(p).read(); L=json.loads(s[s.index('= [')+2:].rstrip().rstrip(';'))
    print('##',p.split('/')[-1])
    for x in L: print(json.dumps({k:v for k,v in x.items() if k not in('hold','answerTone','kind')},ensure_ascii=False).replace('"label": "", ','').replace('"tone": ','').replace('"text": ',''))
