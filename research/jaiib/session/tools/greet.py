# greet.py A01 ... : adds rows to course/jaiib/greetings.md from the script (first line, last line, case)
import re,sys
from pathlib import Path
R=Path('/home/user/CAIIB'); g=R/'course/jaiib/greetings.md'; t=g.read_text()
for c in sys.argv[1:]:
    s=(R/f'course/jaiib/ieifs/{c[0]}/{c}/script_class.md').read_text(); N=re.findall(r'^N\d+\w* · (.*)$',s,re.M); st=re.search(r'^- Story: (.*)$',s,re.M)[1]
    row=f'| IEIFS {c} | {N[0][:150]} | {N[-1][:120]} | {st} |'
    t=re.sub(rf'^\| IEIFS {c} \|.*\n','',t,flags=re.M).rstrip('\n')+'\n'+row+'\n'
g.write_text(t)
