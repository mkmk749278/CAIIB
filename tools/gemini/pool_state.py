"""Who is working: last save, open job list, private folder and jobs held per Gemini, in IST."""
import json,datetime as dt,time,subprocess,pathlib
D=str(pathlib.Path(__file__).resolve().parents[1]/'drive/drive.sh')
s=json.loads(subprocess.run([D,'rclone','cat','gd:_gemini/pool/state.json'],capture_output=True,text=True).stdout);f=lambda t:dt.datetime.fromtimestamp(t+19800,dt.timezone.utc).strftime('%d %I:%M %p')
print('now',f(time.time()))
for g,v in s['geminis'].items(): print(g,'saved',f(v['free_at']),'told',v.get('told'),'box',v.get('box'),'holds',sum(x['g']==g for x in s['held'].values()))
