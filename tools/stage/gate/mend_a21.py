from parts import *
Q=['Quarter','1','2','3','4']
for d,o in chapters('.cache/a21keep','video/stage/ABM_A21/chapters'):
    for x in d:
        h=x.get('heading') or ''; post=[]
        if h.startswith('Homework: Even'): x['question2']='Six years, 2021 to 2026'; x['question2At']=17.0; x['question3']='Coded X values: sum 0, no decimals?'; x['question3At']=23.5
        if h.startswith('Seasonal Index (SI) B'): x['items'][-1]['text']='SI 118 = 18% above; SI 80 = 20% below'
        if h.startswith('Simple Averages'):
            o.append(T('Step 1: Average Each Quarter',116.12,158.16,Q,(125.0,'teal',['Year 1',[131.2,'80'],[138.3,'100'],[144.7,'120'],[151.4,'100']]),(125.1,'teal',['Year 2',[132.2,'88'],[139.5,'108'],[146.0,'128'],[152.6,'116']]),(131.14,'gold',['Average',[136.6,'84'],[143.0,'104'],[149.8,'124'],[156.5,'108']]))); continue
        if h.startswith('Normalising'):
            x['t1']=347.5; x['items']=x['items'][:3]; post=[L('The Modified (Revised) Mean',347.5,366.8,(348.2,'Several ratios for the same quarter','gold'),(354.5,'Also called the revised mean','teal'),(359.3,'Throw out the highest and the lowest','coral'),(363.5,'One strange year pulls the average','gold'))]
        if h.startswith('Your Turn: Gold-Loan'):
            o.append(T('Your Turn: Gold-Loan Disbursals (₹ crore)',419.82,436.5,Q,(421.0,'teal',['Year 1',[426.5,'60'],[429.5,'72'],[431.8,'92'],[435.0,'80']]),(421.1,'teal',['Year 2',[427.7,'68'],[430.5,'80'],[432.9,'100'],[436.0,'88']])))
            x['t0']=436.5; x['question2At']=437.0; x['answer']='Q1 (60 + 68) / 2 = 64; Q2 = 76'; x['aCues'].insert(0,dict(t=479.0,text='Q3 (92 + 100) / 2 = 96; Q4 = 84'))
        if h.startswith('Annual Target'): x['items']=S((520.08,'Kalpana sets ₹480 crore annual retail target','gold'),(530.0,'Equal split: ₹120 crore every quarter','teal'),(536.0,'Fails in Q1, coasts through Q3','teal'),(543.94,'Quota = (Annual / 4) × (SI / 100)','coral'),(560.5,'New round SIs: 80, 95, 120, 105','gold')); x['items'][-1]['t']=560.5; x['t1']=566.6; post=[L('First, the Average Quarter',566.6,573.84,(566.6,'480 / 4 = ₹120 crore','gold'))]
        if h.startswith('Lucknow Quarterly Q'):
            x['t1']=607.0; post=[T('Check the Total',607.0,618.5,['Quarter','1','2','3','4','Year'],(607.0,'teal',['SI','80','95','120','105','400']),(607.3,'gold',['Quota','96','114','144','126',[614.0,'480']]))]
        if h.startswith('Single Exponential'):
            x['t1']=819.51; x['items']=x['items'][:3]; post=[L('The Same Formula, Read as a Correction',819.51,837.33,(823.5,'Start with the last forecast F','gold'),(826.5,'Add alpha × (D − F), the last error','teal'),(832.2,'Both forms give the same number','coral'),(834.6,'Why “exponential”?','gold'))]
        if h.startswith('Lucknow Logins'):
            M=['Month','1','2','3','4']
            o.append(T('Lucknow Logins: Alpha = 0.30',884.15,905.6,M,(889.0,'coral',['1 − alpha',[892.0,'0.70'],'','','']),(894.3,'gold',['Forecast F',[896.5,'100'],'','','']),(898.0,'teal',['Actual D',[901.0,'110'],[902.3,'104'],[903.8,'116'],''])))
            o+=[W('F2: Forecast for Month 2',905.6,921.6,'Month 1: D = 110, F = 100',(910.8,'0.30 × 110 = 33'),(915.0,'0.70 × 100 = 70'),(919.5,'F2 = 33 + 70 = 103.00')),
                W('F3: Forecast for Month 3',921.6,939.27,'Month 2: D = 104, F = 103',(927.8,'0.30 × 104 = 31.20'),(933.0,'0.70 × 103 = 72.10'),(937.0,'F3 = 31.20 + 72.10 = 103.30')),
                W('F4: Forecast for Month 4',939.27,958.9,'Month 3: D = 116, F = 103.30',(945.0,'0.30 × 116 = 34.80'),(951.5,'0.70 × 103.30 = 72.31'),(955.3,'F4 = 34.80 + 72.31 = 107.11')),
                W('Check It the Other Way',958.9,979.19,'F + alpha × (D − F)',(966.5,'Error: 116 − 103.30 = 12.70'),(972.0,'0.30 × 12.70 = 3.81'),(976.8,'103.30 + 3.81 = 107.11'))]; continue
        if h.startswith('Grading'): x['items'].insert(2,dict(t=1053.5,text='Else pluses and minuses cancel out',tone='teal'))
        if h.startswith('Lucknow Errors: MAD'):
            M=['Month','1','2','3']
            o.append(T('Lucknow Errors, Month by Month',1138.99,1160.5,M,(1139.2,'teal',['Actual D',[1140.0,'110'],[1146.9,'104'],[1153.7,'116']]),(1139.3,'teal',['Forecast F',[1142.0,'100'],[1148.8,'103'],[1155.9,'103.30']]),(1142.9,'gold',['Error e',[1144.3,'+10'],[1151.0,'+1'],[1158.3,'+12.70']])))
            x['t0']=1160.5; x['t1']=1176.5; x['given']['t']=1160.5; x['steps']=x['steps'][:2]; x['steps'][-1]['tone']='gold'; x['heading']='MAD: Average Size of the Miss'
            post=[dict(kind='calcSum',heading='MSE: Square Each Miss First',given=dict(t=1176.5,text='Errors: +10, +1, +12.70'),steps=S((1180.0,'10² = 100 and 1² = 1','teal'),(1187.0,'12.7 × 12.7 = 161.29','teal'),(1194.0,'100 + 1 + 161.29 = 262.29','teal'),(1198.5,'MSE: 262.29 / 3 = 87.43','gold')),t0=1176.5,t1=1200.99)]
        if h=='Lucknow Errors: MAPE': x['steps'][-1]=dict(t=1236.0,text='Sum: 9.09 + 0.96 + 10.95 = 21.00%',tone='teal'); x['steps'].append(dict(t=1243.0,text='MAPE: 21.00 / 3 = 7.00%',tone='gold'))
        if h.startswith('Your Turn: MAD'): x['aCues'][-1]=dict(t=1328.5,text='5/50 = 10%; 8/80 = 10%; 5/100 = 5%'); x['aCues'].append(dict(t=1341.0,text='MAPE: 25% / 3 = 8.33%'))
        if h.startswith('Ranchi Q2'): x['answer']='Divide by the index, then × 100'; x['aCues'].insert(0,dict(t=1473.0,text='245 / 122.45 × 100 = ₹200.08 lakh'))
        o.append(x); o+=post
