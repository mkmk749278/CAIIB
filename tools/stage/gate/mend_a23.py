import json,sys
sys.path.insert(0,'.cache')
from parts import *
# word times of the five simulated days, from the pauses in the sound
for f in ['video/stage/ABM_A23/data/abm_a23_words.json','.cache/a23s/words.json']:
    j=json.load(open(f)); w=j if isinstance(j,list) else j['words']
    K=next(k for k in('w','word','text') if k in w[0]); A=next(k for k in('s','start','t') if k in w[0]); Z=next((k for k in('e','end') if k in w[0]),None)
    n0=next(i for i,x in enumerate(w) if 354.5<x[A]<355.5 and x[K].lower().startswith('day'))
    n9=next(i for i,x in enumerate(w) if i>n0 and x[A]>387.2)
    days=[i for i in range(n0,n9) if x_low(w[i][K]) ] if False else [i for i in range(n0,n9) if w[i][K]=='Day']
    assert len(days)==5,(f,days)
    cut=[355.19,361.65,368.23,374.63,381.0,387.0]
    for d in range(5):
        a=days[d]; b=days[d+1] if d<4 else n9; L_=[len(x[K])+2 for x in w[a:b]]; s=sum(L_); u=cut[d]; span=cut[d+1]-cut[d]-.4
        for x,l in zip(w[a:b],L_):
            x[A]=round(u,3); u+=span*l/s
            if Z: x[Z]=round(u-.02,3)
    json.dump(j,open(f,'w'),ensure_ascii=False)
P=['Packets a day','10','20','30','40']
for d,o in chapters('.cache/a23keep','video/stage/ABM_A23/chapters'):
    for x in d:
        h=x.get('heading') or ''; post=[]
        if h.startswith('Why Simulate'):
            x['cards']=[C(44.26,'The Dilemma','gold',(0,'9:30 AM: how much cash to order?'),(51.8,'100 days: 10 to 40 packets a day'),(60.5,'Too few: counters run dry'),),
                        C(74.54,'Deterministic','teal',(0,'Every input fixed and known (LP)'),(83.5,'One exact best answer')),
                        C(91.2,'Stochastic','coral',(0,'Inputs follow probabilities'),(102.0,'Simulation imitates a real system'),(112.34,'For problems too complex for a formula'))]
        if h.startswith('Past Bottlenecks'): x['aCues'].append(dict(t=155.5,text='Monte Carlo: random numbers + probability table'))
        if h.startswith('Monte Carlo Method'):
            x['items']=S((171.12,'1. Name the uncertain variable: daily demand','gold'),(177.0,'2. Counts → probabilities → cumulative','teal'),(188.78,'3. Give each level its two-digit tags','coral'),(200.1,'4. Match each random number to a demand','teal'),(207.26,'5. Work out the average, profit or cost','gold'))
        if h.startswith('Lucknow Branch: 100'):
            o.append(T('Farooq’s Table: 100 Working Days',218.38,251.62,P,(218.5,'teal',['Days',[221.2,'20'],[227.8,'35'],[235.5,'30'],[242.6,'15']]),(222.5,'teal',['Probability',[224.3,'0.20'],[229.0,'0.35'],[237.2,'0.30'],[244.0,'0.15']]),(224.4,'gold',['Cumulative',[225.0,'0.20'],[233.6,'0.55'],[240.5,'0.85'],[246.0,'1.00']]))); continue
        if h.startswith('Assigning 2-Digit'):
            o+=[Q('Two-Digit Tags: 00 to 99',251.62,285.08,0,C(251.62,'20% share','teal',(0,'100 numbers: 00 to 99'),(261.5,'Takes 00 to 19, which is 20 numbers'),(269.7,'00–09 is ten, 10–19 is ten')),C(278.2,'00 to 20 ✗','coral',(0,'That makes 21 numbers'),(283.0,'20 would overlap the next row'))),
                T('Tags on Farooq’s Board',285.08,310.3,P,(285.1,'teal',['Cumulative','0.20','0.55','0.85','1.00']),(286.5,'gold',['Tags',[287.6,'00–19'],[292.8,'20–54'],[298.4,'55–84'],[303.4,'85–99']]),(288.3,'teal',['How many',[288.6,'20'],[290.5,'35'],[300.5,'30'],[306.0,'15']])),
                Q('If the Table Starts at 01',310.3,344.18,0,C(310.3,'01 to 100','gold',(0,'Some papers number it this way'),(318.5,'00 stands for 100'),(323.0,'First 20%: 01 to 20')),C(326.3,'Next 35%','teal',(0,'21 to 55, still 35 numbers')),C(333.48,'Check First','coral',(0,'Does it start at 00 or 01?'),(337.5,'Never mix the two')))]; continue
        if h.startswith('Worked 5-Day'):
            o+=[T('Five Simulated Days',344.18,387.1,['Day','1','2','3','4','5'],(347.5,'teal',['Random no.',[350.2,'14'],[350.9,'62'],[351.8,'45'],[352.7,'91'],[353.6,'28']]),(356.0,'teal',['Its tags',[357.3,'00–19'],[363.8,'55–84'],[370.4,'20–54'],[376.6,'85–99'],[383.2,'20–54']]),(359.5,'gold',['Demand',[360.2,'10'],[366.8,'30'],[373.2,'20'],[379.7,'40'],[386.0,'20']])),
                W('The Simulated Average',387.1,402.02,'Demands: 10, 30, 20, 40, 20',(392.5,'10 + 30 + 20 + 40 + 20 = 120 packets'),(398.52,'120 / 5 = 24 packets a day'))]; continue
        if h.startswith('Your Turn: 5-Day'): x['question']='Tags: 00–19 → 10 | 20–54 → 20 | 55–84 → 30 | 85–99 → 40'; x['question2']='Random numbers: 05, 89, 64, 92, 58'; x['question3']='Find the average daily demand'
        if h.startswith('Theoretical'):
            o.append(T('Expected Value of Daily Demand',500.88,551.2,P,(515.5,'teal',['Probability',[517.5,'0.20'],[517.7,'0.35'],[517.9,'0.30'],[518.1,'0.15']]),(527.5,'teal',['Demand × P',[529.8,'2'],[533.2,'7'],[537.0,'9'],[541.4,'6']]),(542.16,'gold',['Add them','2','+ 7','+ 9','+ 6 = 24']))); continue
        if h.startswith('Does Simulation Find'): x['aCues'][0]=dict(t=623.46,text='It only tests the plan you give it'); x['aCues'].insert(1,dict(t=636.5,text='30 packets instead? Run it again, compare')); 
        if h.startswith('Four Simulation'):
            o+=[Q('Two Kinds of Inputs',698.48,711.6,0,C(701.0,'Controllable','teal',(0,'Farooq decides them'),(703.8,'Packets to stock')),C(706.0,'Uncontrollable','coral',(0,'Nobody decides them'),(708.1,'Customers who walk in'))),
                Q('Two Look-Alike Checks',711.6,725.9,0,C(715.84,'Verification','teal',(0,'Did we build it correctly?'),(718.8,'No mistakes in the program')),C(720.6,'Validation','gold',(0,'Is it like real life?'),(723.0,'Behaves like the branch'))),
                Q('How the Clock Moves',725.9,744.76,0,C(729.32,'Fixed Steps','teal',(0,'Look every 5 minutes'),(734.5,'May miss the exact moment')),C(737.6,'Next Event','gold',(0,'Jump customer to customer'),(742.0,'Skips the quiet minutes'))),
                L('When to Stop the Run',744.76,767.26,(748.5,'After a fixed time: an 8-hour banking day','gold'),(752.5,'After a fixed count of customers or trials','teal'),(756.0,'When the average settles: steady state','coral'))]; continue
        if h.startswith('Warangal Forex Desk: Q1'):
            D=['Cards a day','20','30','40','50']
            o+=[Q('Musi Commercial Bank, Warangal',767.26,785.0,0,C(772.0,'30 Cards','gold',(0,'Prepaid travel cards'),(774.6,'Stocked every morning')),C(776.0,'+ ₹80','teal',(0,'Fee on each card sold')),C(780.2,f'{m} ₹20','coral',(0,'Loss on each card left over'))),
                T('Demand on the Past 50 Days',785.0,812.3,D,(790.5,'teal',['Days',[793.0,'15'],[795.3,'20'],[797.3,'10'],[799.6,'5']]))]
            x.update(t0=812.3,question='Demand 20, 30, 40, 50 cards',question2='on 15, 20, 10, 5 days out of 50',question2At=812.6,question3='30 cards: probability, and its 00–99 tags?',question3At=815.0,answer='30 cards: 20 / 50 = 0.40',aCues=cue((850.3,'20 cards before it: 0.30, tags 00–29'),(857.78,'Cumulative 0.70, so 30 cards: tags 30–69'),(866.4,'Not 30–70: that is 41 numbers')),t1=872.94); x.pop('question4',0); x.pop('question4At',0)
            post=[T('The Finished Tag Table',872.94,892.14,D,(873.0,'teal',['Probability','0.30','0.40',[878.4,'0.20'],[885.9,'0.10']]),(873.1,'teal',['Cumulative','0.30','0.70',[880.5,'0.90'],[887.8,'1.00']]),(873.2,'gold',['Tags','00–29','30–69',[882.0,'70–89'],[890.0,'90–99']]))]
        if h.startswith('Warangal Q2'):
            x.update(question='Tags: 00–29 → 20 | 30–69 → 30 | 70–89 → 40 | 90–99 → 50',question2='Random numbers: 18, 74, 42, 95',question2At=894.5,question3='Average daily demand over the four days?',question3At=898.5,answer='18 → 20 and 74 → 40'); x['aCues'].insert(0,dict(t=927.0,text='42 → 30 and 95 → 50'))
        if h.startswith('Warangal Q4'): x.update(question='Day 4 demand was 50, so stock 50 on Day 5',question2=f'Random number 12 | +₹80 sold, {m}₹20 unsold',question3='Day 5 net profit?',answer='12 is in 00–29: demand 20 cards')
        if h.startswith('Warangal Q5'): x['aCues']=cue((1130.9,'Simulation tests a policy; it never optimises'),(1137.3,'35 or 40 cards were never tested'),(1141.52,'Four days is far too short a run'),(1153.86,'Do not blame the random-number table'))
        if h.startswith('Quick Memory'):
            x.update(heading='Four Things From Memory',question='1. Where does each 00–99 tag row end?',question2='2. What does a short run do?',question2At=1168.9,question3='3. What can simulation not guarantee?',question3At=1170.9,question4='4. Two ways the clock can move?',question4At=1173.3,answer='1. One below the cumulative: 00–19',aCues=cue((1206.0,'2. It wanders around the true average'),(1211.2,'3. The best answer: it only tests a policy'),(1216.5,'4. Fixed steps, or next event')),t1=1224.0)
            x['question']='1. Where does each 00–99 tag row end?'
        if (x.get('title') or '').startswith('Homework'): x.update(t0=1224.0,title='Homework, Then Module B',body='Probability 0.15; cumulative before it 0.40',cues=[dict(t=1237.8,text='0.15 comes after 0.40: which 00–99 tags?'),dict(t=1249.3,text='Module A is complete. Well done!'),dict(t=1257.0,text='Module B: the people come in')])
        o.append(x); o+=post
