import glob,json
def S(*r): return [dict(t=t,text=s,tone=k) for t,s,k in r]
def C(t,big,tone,*subs):
    c=dict(t=t,label='',big=big,tone=tone); 
    for i,(u,s) in enumerate(subs): 
        k='' if i==0 else str(i+1); c['sub'+k]=s
        if i: c[f'sub{i+1}At']=u
    return c
def cue(*r): return [dict(t=t,text=s) for t,s in r]
for p in sorted(glob.glob('video/stage/ABM_A11/chapters/*.js')):
    s=open(p).read(); k=s.index('= [')+2; d=json.loads(s[k:].rstrip().rstrip(';')); o=[]
    for x in d:
        h=x.get('heading') or ''; o.append(x)
        if h.startswith('Two Counting'):
            o.append(dict(kind='cards',heading="Alka's Fixed Loan Batch",cards=[C(70.4,'B I N S','gold',(70.4,'Ten loans: count fixed upfront'),(74.0,'Four conditions for Binomial'),(77.2,'Remember the letters B, I, N, S'))],t0=70.4,t1=81.1)); x['t1']=70.4
        if h.startswith('Complement'): x['answer']='P(at least 1) = 1 − P(0)'; x['aCues']=cue((291.0,'P(0) = 5C0 × 0.10⁰ × 0.90⁵ = 0.90⁵'))+x['aCues']
        if h.startswith('At Most One'): x['aCues'][-1]['t']=387.0
        if h=='Your Turn: Four-Loan Batch': x['answer']='0.80 × 0.80 = 0.64'; x['aCues']=cue((456.5,'P(0) = 0.64 × 0.64 = 0.4096'),(464.5,'P(≥ 1) = 1 − 0.4096 = 0.5904'))+x['aCues'][1:]
        if h=='Binomial Mean, Variance and SD':
            c=x['cards'][1]; c.update(sub='q = 1 − 0.20 = 0.80',sub2='Mean = 10 × 0.2 = 2.00',sub2At=521.5,sub3='Variance = 2 × 0.8 = 1.60',sub3At=526.6,sub4='SD = √1.60 = 1.2649',sub4At=533.2)
        if h.startswith('Reverse'): x.update(question='Variance = Mean × q',question2='Given only Mean and Variance: find q, p, n?',question2At=568.1)
        if h=='Your Turn: Find q, p and n': x['answer']='q = 4.8 ÷ 8 = 0.60'; x['aCues']=cue((656.0,'p = 1 − 0.60 = 0.40'),(660.7,'n = 8 ÷ 0.40 = 20'),(665.6,'Check: 20 × 0.40 × 0.60 = 4.8')); x['t1']=671.4
        if h.startswith('Binomial Mode'):
            x['t0']=671.4; x['cards'][0]=C(671.4,'Non-Integer','teal',(671.4,'Mode = most likely count'),(677.6,'Test number m = (n + 1) × p'),(692.0,'(10 + 1) × 0.20 = 2.2 → Mode 2'),(710.6,'(8 + 1) × 0.50 = 4.5 → Mode 4'))
        if h.startswith('Worked Sum: ATM'):
            x['t1']=954.0; o.append(dict(kind='cards',heading='Quick Check of P(≤ 2)',cards=[C(954.0,'e⁻³ taken out','teal',(954.0,'1 + λ + λ² ÷ 2'),(959.4,'1 + 3 + 4.5 = 8.5'),(966.0,'8.5 × 0.0498 = 0.4233'))],t0=954.0,t1=971.6))
        if h.startswith('Bridge: Poisson'):
            x['aCues']=cue((1153.6,'0.99²⁰⁰ is painful by hand'),(1160.0,'Poisson steps in, same answer almost')); x['t1']=1166.4
            o.append(dict(kind='calcSum',heading='Bridge Sum: 200 Cheques',given=dict(t=1166.4,text='n = 200 cheques, p = 0.01, e⁻² = 0.1353'),steps=S((1179.46,'λ = 200 × 0.01 = 2','teal'),(1184.36,'P(0) = 0.1353; P(1) = 0.2706','teal'),(1200.4,'P(≤ 1) = 0.1353 + 0.2706 = 0.4059','teal'),(1208.0,'P(≥ 2) = 1 − 0.4059 = 0.5941','gold')),t0=1166.4,t1=1214.5))
            o.append(dict(kind='cards',heading='Two Spreads, Almost Identical',cards=[C(1214.5,'Binomial SD','teal',(1214.5,'√(n × p × q)'),(1220.0,'√(200 × 0.01 × 0.99) = √1.98'),(1227.8,'= 1.4071')),C(1230.6,'Poisson SD','gold',(1230.6,'√λ = √2'),(1235.2,'= 1.4142'))],t0=1214.5,t1=1239.12))
        if h.startswith('Large Lambda: Spread'): x['cards'][0].update(sub3='SD = √100 = 10',sub3At=1345.0,sub4='95%: 100 ± 20 → 80 to 120',sub4At=1355.5)
        if h.startswith('Shape'):
            x['t1']=1429.4; o.append(dict(kind='cards',heading='Numbers Check: λ = 4',cards=[C(1429.4,'Poisson, λ = 4','gold',(1429.4,'√4 = 2'),(1435.1,'Skewness = 1 ÷ 2 = 0.50'),(1441.1,'β₂ = 3 + 1 ÷ 4 = 3.25'))],t0=1429.4,t1=1445.88))
        if h.startswith('Branch Audit 1'): x.update(question2='p = 0.40 repeat, q = 0.60 first-time',question2At=1463.7,question3='Variance and SD of repeat borrowers?',question3At=1471.0)
        if h.startswith('Branch Audit 2'): x.update(question='n = 5 loan files, p = 0.50',question2='Mode or modes?',question2At=1519.6)
        if h.startswith('Exam Check 3'): x.update(question='Mean rises 100 → 120 calls a day',question2='What happens to P(100)?',question2At=1717.0)
    open(p,'w').write(s[:k]+json.dumps(o,ensure_ascii=False,indent=2)+';\n')
