import glob,json
n=0
for p in sorted(glob.glob('video/stage/ABM_A13/chapters/*.js')):
    s=open(p).read(); k=s.index('= [')+2; d=json.loads(s[k:].rstrip().rstrip(';'))
    for x in d:
        h=x.get('heading') or ''; c=x.get('cards') or []
        def cu(i,t,txt): 
            global n
            for q in c[i]['cues']:
                if abs(q['t']-t)<.02: q['text']=txt; n+=1; return
            raise SystemExit((h,t))
        if h.startswith('Exposure at'): c[0].update(big='Drawn + Part'); cu(0,340.14,'Exposure at Default = ?'); c[1]['cues'].insert(0,dict(t=349.3,text='20 + (50% × 10) = 20 + 5'))
        if h.startswith('Worked Sum · Corporate'): c[1].update(big='PD × LGD × EAD',sub='Now multiply')
        if h.startswith('Worked Sum · One-Day'): c[1].update(big='95% · 99%',sub='Same ₹50 crore, two levels')
        if h.startswith('Multi-Day'): c[1].update(big='√10 × 1-Day',sub='No brackets needed: start with √10')
        if h.startswith('Reverse'): c[1].update(big='Step by Step',sub='₹40 cr · monthly σ 5% · z 1.65')
        if h.startswith('Your Turn · Monthly'): c[0]['sub']='25 days · 95% (z = 1.645)'; c[1].update(big='₹49.35 lakh',sub='25 × 1.645 × 0.012'); n+=1
        if h.startswith('VaR with'): cu(0,1046.7,'On the calculator: 1.65 × 0.12 = 0.1980'); c[1].update(big='(zσ − μ) × V',sub='Now subtract the expected return'); c[1]['cues'].insert(0,dict(t=1063.2,text='0.1980 − 0.10 = 0.0980'))
        if h.startswith('Worked Sum · Put'): c[1].update(big='C + PV(K) − S',sub='Isolate the put price')
        if h.startswith('Three Methods'): c[0]['cues']=[q for q in c[0]['cues'] if q['t']!=1228.06]; cu(0,1221.78,'Ranks ~500 days of real past losses'); cu(0,1237.58,'Which needs no bell curve, only real data?')
        if h.startswith('Option Pricing'): i=[q['t'] for q in c[0]['cues']].index(1643.5); c[0]['cues'].insert(i,dict(t=1640.5,text='The option is worth a little less'))
    open(p,'w').write(s[:k]+json.dumps(d,ensure_ascii=False,indent=2)+';\n')
print(n)
