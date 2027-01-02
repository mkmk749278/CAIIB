cd /home/user/CAIIB
for c in $(cat .cache/notes_check/done.txt); do python3 - $c <<'P' || python3 tools/app/notes.py $c --push 2>&1 | tail -1
import json,sys,hashlib,pathlib
n=sys.argv[1];i=n.split('/')[1];x=json.load(open('app/stream/extras.json')).get(n,{}).get('pdf');o=pathlib.Path('.cache/notes/bfm')
h=hashlib.sha256((o/f'{i}.html').read_bytes()+(o/f'{i}_a4.html').read_bytes()).hexdigest()[:8]
sys.exit(0 if x==h else 1)
P
done
echo pushed
