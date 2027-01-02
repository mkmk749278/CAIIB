import glob,json
src=open('.cache/a11.py').read(); exec(src[:src.index('for p in sorted')])
for p in sorted(glob.glob('video/stage/ABM_B01/chapters/*.js')):
    s=open(p).read(); k=s.index('= [')+2; d=json.loads(s[k:].rstrip().rstrip(';')); o=[]
    for x in d:
        h=x.get('heading') or ''; c=x.get('cards') or []
        if h.startswith('Rules, Welfare'):
            o[-1]['t1']=740.0; o.append(dict(kind='cards',heading='At the Reception Lounge',cards=[C(740.0,'One Rule for All','gold',(740.0,'A wealthy builder walks in'),(745.0,'Wants his nephew hired, no exam'),(752.3,'Rulebook: same merit test for all'))],t0=740.0,t1=758.22))
            c[0].update(sub2='Written rules, chain of authority',sub2At=766.5,sub3='Hiring by merit, not by family',sub3At=771.4)
        if h.startswith('Dave Ulrich'):
            o[-1]['t1']=282.4; o.append(dict(kind='cards',heading='A Child of the Knowledge Era',cards=[C(282.4,'ITES','teal',(282.4,'Information Technology Enabled Services'),(287.8,'Call centres and back offices'),(291.2,'Lives on people and computers'))],t0=282.4,t1=300.5))
            x['items']=S((300.5,'Dave Ulrich: four waves of HR evolution','gold'),(311.0,'One headache: long waits at the loan desk','teal')); x['t1']=318.22; x['heading']='Dave Ulrich: Four Waves of HR'
            o.append(x); o.append(dict(kind='cards',heading='Waves 1 to 3 at One Slow Loan Desk',cards=[C(318.22,'Wave 1','gold',(318.22,'Administrative & Compliance'),(323.0,'Rules, payroll, labour law'),(330.6,'Checks attendance logs')),C(336.1,'Wave 2','teal',(336.1,'HR Practices'),(342.6,'Hiring, training, appraisal, rewards'),(349.8,'Sharper test, credit workshop')),C(355.96,'Wave 3','gold',(355.96,'Strategic Partner'),(360.5,'Aligns HR with business targets'))],t0=318.22,t1=366.66)); continue
        if h.startswith('Founding'):
            o[-1]['t1']=655.0; x['t0']=655.0; x['cards']=[C(655.0,'Pension Desk','gold',(655.0,'Management history is at our desks'),(673.14,'Timed vouchers in 4 repeatable steps'),(685.2,'F. W. Taylor: Scientific Management'),(693.4,'Time studies find the one best way'))]
        o.append(x)
        if h.startswith('Two Memos'): c[0].update(sub3='Joseph: 6 years on the loans desk',sub3At=50.1)
        if h.startswith('HRM Runs'): c[0].update(sub4='From applying to retiring',sub4At=124.6)
        if h.startswith('Wave 3 vs'): c[1].update(sub3='Builds talent around their needs',sub3At=392.5,sub4='Trains & rewards for faster turnaround',sub4At=404.88)
        if h.startswith('Four Branch'): x['cards']=[C(465.96,'Review Call','coral',(465.96,'Rates jumped; payments rule unclear'),(471.0,'Three old software modules clash'),(475.8,'New loan app: nobody knows'),(486.0,'Four letters: V, U, C, A'))]
        if h.startswith('VUCA: Origin'): x['items'].insert(1,dict(t=508.4,text='Managers took it up: same four storms',tone='teal')); x['items'][0]['text']='From the US Army War College, Fall 1987'
        if h.startswith('Unpacking'): c[0].update(sub2='Clue: speed and size of change',sub2At=537.2,sub3='Turmoil = Volatility',sub3At=543.2,sub4='Uncertainty: fog, unseen outcome',sub4At=550.42)
        if h.startswith('HR Planning'): x['given']['text']='120 officers; 8 retire, 4 promoted; new branches need 15'
    open(p,'w').write(s[:k]+json.dumps(o,ensure_ascii=False,indent=2)+';\n')
