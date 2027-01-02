import glob,json
src=open('.cache/a11.py').read(); exec(src[:src.index('for p in sorted')]); m='−'
def T(h,t0,t1,head,*rows): return dict(kind='table',heading=h,t0=t0,t1=t1,head=head,rows=[dict(t=t,tone=k,cells=c) for t,k,c in rows])
def L(h,t0,t1,*r): return dict(kind='list',heading=h,items=S(*r),t0=t0,t1=t1)
YH=['Year','1','2','3','4','5']
for p in sorted(glob.glob('.cache/a20keep/*.js')):
    s=open(p).read(); k=s.index('= [')+2; d=json.loads(s[k:].rstrip().rstrip(';')); o=[]
    for x in d:
        h=x.get('heading') or ''; post=[]
        if h.startswith('Last Class'): x['steps'][0]['t']=12.5
        if h.startswith('Four Forces in'):
            x['items']=x['items'][:1]; x['items'][0]['text']='Five years of deposits: growth or festival?'; x['items'].append(dict(t=45.5,text='Separate the forces before you budget',tone='teal')); x['t1']=52.8
            post=[L('One Line, Four Things at Once',52.8,102.44,(55.5,'Baseline climbs year after year','gold'),(61.2,'Festival quarter jumps, then drops back','teal'),(64.5,'Three-year slowdown drags the line','coral'),(70.4,'One flood month: a deep dent','gold'),(87.8,'Goal: separate them, measure the trend','teal'))]
        if h.startswith('Seasonal (S)'): x['cards'][1].update(sub3='Depression → Recovery',sub4='Isolate by the residual method',sub4At=197.4)
        if h.startswith('Irregular (I)'): x['cards'][0].update(sub2At=215.9,sub3='S and C both go up and down',sub3At=222.5,sub='Erratic, one-off shocks')
        if h.startswith('Quick Check: Seas'): x['t1']=261.2; post=[L('How Do the Four Make One Y?',261.2,273.66,(261.2,'T, S, C and I → one deposit figure Y','gold'),(268.6,'Two decomposition models','teal'))]
        if h.startswith('Two Decomp'): x['cards'][1].update(sub3='4 quarterly indices = 400',sub3At=315.0,sub4='12 monthly indices = 1,200',sub4At=319.5)
        if h.startswith('Semi-Averages: 5'):
            x['steps'][2]['t']=427.6; x['steps'][2]['text']='Half 2: (275+305)/2 = 290.00 at Y4.5'; x['steps'].insert(2,dict(t=419.08,text='Half 2: Year 4 and Year 5',tone='teal')) if 0 else None
            x['steps'][2]['t']=421.5; x['t1']=434.0; x['steps'][3:]=[]; x['steps'][-1]['tone']='gold'
            post=[dict(kind='calcSum',heading='Semi-Averages: The Annual Rise',given=dict(t=434.0,text='222.50 at Year 1.5; 290.00 at Year 4.5'),steps=S((437.0,'Gap in years: 4.5 − 1.5 = 3','teal'),(443.4,'Gap in crore: 290 − 222.5 = 67.5','teal'),(449.6,'Rise: 67.5 / 3 = ₹22.50 crore a year','gold')),t0=434.0,t1=462.18)]
        if h.startswith('Your Turn: Semi'):
            x['t1']=535.0; x['aCues'][-1]['t']=529.5
            post=[L('Method 3: Moving Average (MA)',535.0,562.16,(535.6,'Smooths seasonal and random bumps','gold'),(543.0,'Window slides: drop oldest, add next','teal'),(551.0,'Odd window (3 or 5 years): clean middle','coral'),(558.0,'Write the average beside that middle year','gold'))]
        if h.startswith('Method 3: 3-Year Moving'):
            o.append(T('Method 3: 3-Year Moving Average',562.16,622.14,YH,(563.0,'gold',['Deposits','210','235','250','275','305']),(571.38,'teal',['Window sum','',[580.0,'695'],[598.0,'760'],[614.5,'830'],'']),(583.0,'gold',['÷ 3','',[584.5,'231.67'],[601.3,'253.33'],[618.5,'276.67'],''])))
            o.append(T('Method 3: 3-Year Moving Average',622.14,626.72,YH,(622.14,'teal',['Deposits','210','235','250','275','305']),(622.14,'gold',['3-year MA','lost','231.67','253.33','276.67','lost']))); continue
        if h.startswith('4-Quarter CMA'):
            H=['Quarter','1','2','3','4','5','6']
            o.append(T('Six Quarters of Cash Deposits',658.14,714.0,H,(664.5,'teal',['Deposits','40','52','60','48','44','56']),(670.0,'gold',['4-quarter MA','','','','','','']),(676.02,'teal',['Q1 to Q4','',[686.0,'200/4'],[686.0,'= 50.0'],'','','']),(688.54,'teal',['Q2 to Q5','','',[698.5,'204/4'],[698.5,'= 51.0'],'','']),(700.84,'teal',['Q3 to Q6','','','',[708.0,'208/4'],[708.0,'= 52.0'],''])))
            o.append(dict(kind='calcSum',heading='Step 2: Centre Them in Pairs',given=dict(t=714.0,text='MAs: 50.0 (Q2.5), 51.0 (Q3.5), 52.0 (Q4.5)'),steps=S((719.0,'50 + 51 = 101','teal'),(724.0,'101 / 2 = 50.50 → Quarter 3','gold'),(733.3,'51 + 52 = 103','teal'),(737.5,'103 / 2 = 51.50 → Quarter 4','gold')),t0=714.0,t1=743.48)); continue
        if h.startswith('Method 4'):
            x['t1']=864.0; x['items']=S((834.4,'Method of Least Squares','gold'),(840.5,'One straight line: Yc = a + bX','teal'),(845.0,'Squared gaps, Y to Yc, as small as possible','coral'),(853.1,'a = trend value where X = 0','gold'),(858.0,'b = slope per one-unit step in X','teal'))
            post=[L('The Zero-Sum Shortcut',864.0,912.16,(868.0,'Normally: two equations, slow work','gold'),(876.5,'Code the middle as zero: sum X = 0','teal'),(884.5,'a = sum Y / n','coral'),(889.0,'b = sum XY / sum X²','coral'),(900.2,'X = 1 to 5 adds to 15: shortcut fails','gold'))]
        if h.startswith('Odd-Year Least Squares: 5'):
            o.append(T('Code the Five Years',912.16,947.9,YH,(917.5,'teal',['Deposits Y',[918.1,'210'],[919.5,'235'],[920.8,'250'],[922.0,'275'],[924.0,'305']]),(929.3,'gold',['X',[933.5,'−2'],[934.5,'−1'],[930.5,'0'],[936.0,'+1'],[937.0,'+2']]),(940.22,'coral',['X²',[944.0,'4'],[944.0,'1'],[944.0,'0'],[944.0,'1'],[944.0,'4']]),(940.3,'teal',['Sums','','','','X: 0',[945.5,'X²: 10']])))
            x.update(heading='Intercept a',given=dict(t=947.9,text='n = 5; sum X = 0; sum X² = 10'),t0=947.9); x['steps']=x['steps'][2:]
        if h.startswith('Odd-Year Least Squares: Slope'):
            o.append(T('X Times Y, Year by Year',969.0,996.9,['']+['Y1','Y2','Y3','Y4','Y5'],(969.1,'teal',['Y','210','235','250','275','305']),(969.2,'teal',['X','−2','−1','0','+1','+2']),(970.0,'gold',['XY',[973.5,'−420'],[977.5,'−235'],[980.5,'0'],[983.5,'+275'],[987.5,'+610']]),(988.74,'coral',['Positives','','','','',[993.5,'885']])))
            x.update(heading='Slope b and the Year 7 Forecast',given=dict(t=996.9,text='a = 255; sum X² = 10; positives 885'),t0=996.9,t1=1035.0); x['steps']=S((997.46,'sum XY = 885 − 420 − 235 = +230','teal'),(1008.9,'b = 230 / 10 = 23 crore a year','teal'),(1018.0,'Year 7 is X = +4','teal'),(1028.0,'23 × 4 = 92; 92 + 255 = ₹347 crore','gold'))
            post=[L('What If the Years Are Even?',1035.0,1044.76,(1035.2,'4 or 6 years: no single middle year','gold'),(1040.0,'Past papers like this one','teal'))]
        if h.startswith('Even Years'): x['items'].insert(3,dict(t=1071.0,text='Next year = 2 units of X',tone='teal')); x['items'][-1]['text']='So Year 5 is X = +5, not +4'; x['items'][-1]['t']=1075.5; x['items'][-1]['tone']='gold'
        if h.startswith('Even-Year Least Squares: Fee'):
            x['t1']=1117.5; x['steps']=x['steps'][:2]; x['steps'][-1]['tone']='gold'
            post=[T('Fee Income: X Times Y',1117.5,1138.5,['Year','1','2','3','4'],(1117.5,'teal',['Y','10','14','16','20']),(1117.5,'teal',['X','−3','−1','+1','+3']),(1118.5,'gold',['XY',[1121.7,'−30'],[1124.8,'−14'],[1127.9,'+16'],[1130.9,'+60']]),(1132.0,'coral',['Sum XY','',[1133.5,'76'],[1135.0,'− 44'],[1137.5,'= 32']])),
              dict(kind='calcSum',heading='Slope and the Year 5 Forecast',given=dict(t=1138.5,text='a = 15; sum XY = 32; sum X² = 20'),steps=S((1140.6,'b = 32 / 20 = 1.60 per half-year','teal'),(1145.0,'That is 3.20 crore a full year','teal'),(1155.3,'Year 5 is X = +5','teal'),(1159.0,'1.60 × 5 = 8; 8 + 15 = ₹23 crore','gold')),t0=1138.5,t1=1163.86)]
        if h.startswith('Your Turn: Even-Year'): x['aCues'].insert(0,dict(t=1226.0,text='XY: −60, −24, +30, +102')); x['aCues']=[a for a in x['aCues'] if not a['text'].startswith('b = ')]+[dict(t=1244.2,text='b = 48 / 20 = 2.40')]; x['aCues'].sort(key=lambda a:a['t']); x['aCues'][-1]['t']=1254.0
        if h.startswith('Parabola & Perc'):
            x['cards'][0]['sub2']='sum X = sum X³ = 0'; x['cards'][0]['sub2At']=1285.5; x['cards'][0].update(sub3='Then b = sum XY / sum X²',sub3At=1290.5)
            x['cards'][1].update(sub='(Y / Yc) × 100',sub2='250 / 200 = 125%: 25% above trend',sub2At=1311.5); [x['cards'][1].pop(q,None) for q in ('sub3','sub3At')]; x['t1']=1317.5
            post=[dict(kind='cards',heading='Two Lookalikes',cards=[C(1317.5,'Base-Year %','teal',(1317.5,'No trend line in it'),(1327.0,'Sales: base 200, now 250'),(1333.5,'50 / 200 × 100 = 25% rise')),C(1339.5,'Cyclical Residual','gold',(1339.5,'Close cousin of % of trend'),(1344.0,'(Y − Yc) / Yc × 100'))],t0=1317.5,t1=1350.53)]
        if h.startswith('Your Turn: % of'): x['question3At']=1357.0
        if h.startswith('Udaipur Case Q1'): x['question2']='Y1-Y5: 80, 92, 100, 112, 126 crore'; x['question2At']=1514.0
        if h.startswith('Udaipur Case Q2'): x['aCues'].insert(0,dict(t=1627.0,text='Positives 364, negatives 252')) ; x['aCues'][1]['t']=1633.0
        if h.startswith('Udaipur Case Q4'): x['answer']='Y3 MA = 304 / 3 = 101.33 crore'
        o.append(x); o+=post
    open('video/stage/ABM_A20/chapters/'+p.split('/')[-1],'w').write(s[:k]+json.dumps(o,ensure_ascii=False,indent=2)+';\n')
