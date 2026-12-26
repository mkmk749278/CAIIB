"""again.py CLASS [skip-line ...] : runs the last rl.py edit block of this class from the transcript again (after an assertion stopped it)"""
import json,re,subprocess,sys
c=sys.argv[1]; sk=sys.argv[2:]; b=None
for l in open('/root/.claude/projects/-home-user-CAIIB/bbeb9611-06dc-54ca-88af-8c5f16c0b013.jsonl'):
    if f'python3 $R {c} <<' in l:
        for x in json.loads(l).get('message',{}).get('content',[]):
            if isinstance(x,dict) and x.get('type')=='tool_use':
                m=re.findall(r"\$R "+c+r" <<'E'\n(.*?)\nE(?:\n|$)",x['input'].get('command',''),re.S)
                if m: b=m[-1]
b='\n'.join(y for y in b.split('\n') if y.split(' ')[0] not in sk)
r=subprocess.run(['python3','.cache/jaiib/rbwm/rl.py',c],input=b,text=True,capture_output=True); print(r.stdout,r.stderr[-300:])
