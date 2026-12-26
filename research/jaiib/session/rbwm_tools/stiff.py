"""stiff.py [CLASS...]: counts translated-sounding phrases and exam words asked but never spoken"""
import re,sys,glob,os
S=r"\b(one|One) (can|may|must|does|has|gets|takes|sells|buys|pays|adds|wants|needs|sees|says|divides|never|only|cannot|begins|ever|knows|writes|asks|puts|lets|gives|calls|reads|looks)\b|\bNought\b|\bWhoever\b|\bwhoever\b|, therefore,|\bbesides\b|\bin former times\b|From what|on can one|stands? on the|\bone's\b|must one|does one|can one|may one|is it that|And he\?|Ten places|swing"
fs=sys.argv[1:] or sorted(os.path.basename(f)[:-4] for f in glob.glob('.cache/jaiib/rbwm/[A-D][0-9]*.txt') if 'pack' not in f)
o=[]
for c in fs:
    t=open(f'.cache/jaiib/rbwm/{c}.txt').read(); L=[l.split(' || ')[0] for l in t.split('\n') if ' || ' in l]
    n=sum(len(re.findall(S,l)) for l in L); w=sum(len(l.split()) for l in L); o.append((n,c,w))
print(' '.join(f'{c}:{n}' for n,c,w in o)); print('total',len(o))
