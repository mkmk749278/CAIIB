# greet.py A01 ... : adds rows to course/jaiib/greetings.md from the script (first line, last line, case)
import re,sys
from pathlib import Path
P=__import__('os').environ.get('P','IEIFS')
R=Path('/home/user/CAIIB'); g=R/'course/jaiib/greetings.md'; t=g.read_text()
for c in sys.argv[1:]:
    s=(R/f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md').read_text(); N=re.findall(r'^N\d+\w* · (.*)$',s,re.M); st=re.search(r'^- Story: (.*)$',s,re.M)[1]
    row=f'| {P} {c} | {N[0][:150]} | {N[-1][:120]} | {st} |'
    t=re.sub(rf'^\| {P} {c} \|.*\n','',t,flags=re.M).rstrip('\n')+'\n'+row+'\n'
g.write_text(t)
