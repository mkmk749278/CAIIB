import re,sys,difflib,os,concurrent.futures as cf
def go(c):
    out=[c]
    b=' '.join(re.findall(r'(?m)^N\d+\w* · (.*)$',open(f'course/jaiib/rbwm/{c[0]}/{c}/script_class.md').read())).split()
    for r in ('r1a','r1b','r2a','r2b','r3a','r3b','r4a','r4b','r5a','r9a','r6a','r6b','r10a','r10b'):
        a=f'.cache/jaiib/listen_in/RBWM_{c}_{r}/from_github.md'
        if not os.path.exists(a): continue
        f=next((f for f in (f'research/jaiib/tasks/github_test/RBWM_{c}_{r}.md',f'.cache/jaiib/listen/JAIIB_RBWM_LISTEN_{c}_{r}.md') if os.path.exists(f) and 'narration, exactly as spoken' in open(f).read()),None)
        if not f: continue
        t=open(f).read(); t=t[t.index('narration, exactly as spoken'):]; x=' '.join(re.sub(r' \(pause.*?\)','',l) for l in t.split('\n\n')[1:]).split()
        sc='/'.join(re.findall(r'([0-9.]+) ?/ ?10',open(a).read())[:4])
        out.append(f'{r} {sc} sim {difflib.SequenceMatcher(None,x,b,autojunk=False).ratio():.3f}')
    return ' | '.join(out)
with cf.ProcessPoolExecutor() as e: print('\n'.join(e.map(go,sys.argv[1:])))
