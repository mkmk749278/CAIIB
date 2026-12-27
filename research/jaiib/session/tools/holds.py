# holds.py CLASS... : longer pauses where several statements or a reason must be kept in the head
import re,sys
for c in sys.argv[1:]:
    p=f"/home/user/CAIIB/.cache/{'script_ie' if __import__('os').environ.get('P','IEIFS')=='IEIFS' else 'script_afm'}/{c}.txt"; o=[];n=0
    for l in open(p).read().split('\n'):
        q=[x.strip() for x in l.split('||')]
        if len(q)==3 and q[2].isdigit():
            h=int(q[2]); s=len([x for x in re.split(r'(?<=[.?!])\s',q[0]) if x]); w=len(q[0].split()); m=6 if h<6 else h
            if re.search(r'\b(wrong|false|not (true|one|an|a|the|part)|does not|is not|which two|which of)\b',q[0].lower()) and s>=4: m=max(m,8)
            if re.search(r'\bwhy\b',q[0].lower()): m=max(m,8)
            if w>45: m=max(m,8)
            if m!=h: l=' || '.join([q[0],q[1],str(m)]);n+=1
        o.append(l)
    open(p,'w').write('\n'.join(o)); print(c,n)
