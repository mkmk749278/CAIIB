P=$1; k=$2; W=/home/user/CAIIB/.cache/jaiib/capw/$P/txt_$k; mkdir -p $W/.full; cd /home/user/CAIIB
tools/drive/drive.sh rclone copy gd:JAIIB/$P/_downloads/recall_txt_$k $W 2>/dev/null
python3 -I - $W <<'P'
import sys,re
from pathlib import Path
W=Path(sys.argv[1]); d={}
for f in sorted(W.glob('*.txt')):
    if f.name=='_index.txt': continue
    d.setdefault(f.name[:11],[]).append(f.read_text())
for v,t in d.items(): (W/'.full'/f'{v}.txt').write_text('\n'.join(t))
print(W.parent.name,W.name,len(d))
P
