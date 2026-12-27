import re,sys,glob
for n in sys.argv[1:]:
    f=glob.glob(f".cache/lis/*{__import__('os').environ.get('P','IEIFS')}_LISTEN_{n}__*")
    if not f: print('##',n,'none'); continue
    t=open(f[0]).read().replace('**','').replace('\\',''); print('\n##',n,re.findall(r'Gemini \d',t[:80]))
    i=t.rfind('Part 2'); t=t[i:]
    t=re.sub(r'\s+',' ',t)
    k=0
    for m in re.finditer(r'OLD:? *(.*?) *NEW:? *(.*?)(?= *Why|WHY| *\d+\. *(?:OLD)| *- *OLD|$)',t):
        k+=1; print(f'{k}. {m[1][:330]}\n   > {m[2][:360]}')
    if not k: print(t[:3000])
