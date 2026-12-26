import re,subprocess,sys
from pathlib import Path
s=Path('research/jaiib/tasks/make_captions.py').read_text(); T=re.search(r"T = '''(.*?)'''",s,re.S)[1]
for k in range(18,25):
    r=subprocess.run(['tools/drive/drive.sh','rclone','cat',f'gd:JAIIB/IEIFS/_downloads/recall_txt_{k}/_index.txt'],capture_output=True,text=True).stdout.split('\n'); r=[x for x in r if x.strip()]
    v=len({x[:11] for x in r}); o=Path(f'.cache/jaiib/cap/CAPTIONS_{k}.md'); o.parent.mkdir(exist_ok=True)
    o.write_text(T.format(P='IEIFS',k=k,v=v,m=len(r),NAME='IE & IFS (Indian Economy & Indian Financial System)')); print(k,v,len(r))
    with open('.cache/jaiib/queue.tsv','a') as q: q.write(f'JAIIB_IEIFS_CAPTIONS_{k}\t.cache/jaiib/cap/CAPTIONS_{k}.md\t.cache/jaiib/cap_in/IEIFS_{k}\twait\n')
