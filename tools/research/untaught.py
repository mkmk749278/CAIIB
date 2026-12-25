"""Pauses whose short answer holds a word never spoken before: tools/research/untaught.py brbl D16 D18b …
(25 Dec 2026: the usual reason a listener gives 7: a name, number or section asked before the class has said it. Run it before the first listen; in the closing quiz every hit is a fault, inside the class a hit is a guess-prompt and may stay.)"""
import re,sys
sys.path.insert(0,'tools/research'); import listen_fix as F
from pathlib import Path
STOP=set("the a an of is it no yes not and or to in for from only than on at he she they his her its it's that this both all none nothing with by as may can one two three four five six seven eight nine ten hundred thousand lakh crore days months years right wrong be if there i you him them who what then also so more less but too either neither still never always must".split())
s=sys.argv[1]
for i in sys.argv[2:]:
    L=F.lines(Path(f'course/{s}/{i[0]}/{i}/script_class.md').read_text()); seen=''; o=[]
    for k,(n,x,c) in enumerate(L):
        seen+=' '+x.lower()
        if re.search(r'H: \d+',c) and k+1<len(L):
            a=re.split(r'(?<=[.])\s',L[k+1][1])[0]; w=re.findall(r"[a-z][a-z'-]+",a.lower())
            if len(w)<=7:
                new=[z for z in w if z not in STOP and z.rstrip('s')[:6] not in seen]
                num=re.search(r'section',x.lower()) and a.lower().strip('.') not in seen
                if new or num: o.append(f'{n} …{x[-130:]} => {a}')
    if o: print('@',i); print('\n'.join(o))
