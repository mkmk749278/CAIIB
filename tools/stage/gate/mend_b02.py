import glob,json
src=open('.cache/a11.py').read(); exec(src[:src.index('for p in sorted')])
for p in sorted(glob.glob('.cache/b2keep/chapters/*.js')):
    s=open(p).read(); k=s.index('= [')+2; d=json.loads(s[k:].rstrip().rstrip(';')); o=[]
    for x in d:
        h=x.get('heading') or ''; c=x.get('cards') or []
        if h.startswith('Three Piles'):
            o.append(dict(kind='list',heading=h,items=S((8.5,'A stack of transfer requests','gold'),(11.5,'30 digital-lending officers before March','teal'),(17.3,'A suburban branch complains of burnout','coral')),t0=0,t1=20.94))
            x['t0']=20.94; x['heading']="Joseph's Question to Shanthi"; x['question']=x.pop('question2'); x.pop('question2At'); x['question2']=x.pop('question3'); x['question2At']=x.pop('question3At')
            x['answer']='Today: what an HR professional really does'; x['aCues']=cue((51.0,'How strategy ties people to business goals'),(56.5,'From old welfare laws to Four Labour Codes'),(67.26,'Recall the 4 hats: Admin, Care, Strategic, Change'))
            x['t1']=83.98; o.append(x); o.append(dict(kind='list',heading='Four Hats, Three Piles',items=S((83.98,"Every pile on Joseph's desk fits one hat",'gold')),t0=83.98,t1=96.42)); continue
        if h.startswith('Recap'): x.update(question3='How do books organise all these roles?',question3At=117.2)
        if h.startswith('Traditional HR'):
            o[-1]['t1']=689.8; o.append(dict(kind='cards',heading="The Regional Head's Three-Year Goal",cards=[C(689.8,'New Goal','gold',(689.8,"He walks into Shanthi's cabin"),(695.8,'Double small-business digital loans'),(699.4,'Cut branch turnaround time in half')),C(703.6,'First Instinct','coral',(703.6,'Joseph: clerk notice + 2-day seminar'),(713.1,'Shanthi: that is Traditional HR, reacting'))],t0=689.8,t1=716.4)); x['t0']=716.4; x['question']='Needed: Strategic HRM, not Traditional HR'
        if h.startswith('Becker'):
            o[-1]['t1']=794.0; x['t0']=794.0
            x['cards']=[C(794.0,'Technical HRM','teal',(794.0,'2001: they split HRM in two'),(804.12,'Basics: hiring, payroll, compliance'),(813.5,'Must be reliable first')),C(820.12,'Strategic HRM','gold',(820.12,'Goes beyond the basics'),(825.9,'HPWS: High-Performance Work System'),(833.0,'Lifts human capital bank-wide'))]
        if h.startswith('SHRM (US'):
            o[-1]['t1']=874.9; o.append(dict(kind='list',heading='What Must an HR Person Be Able to Do?',items=S((874.9,'Skills needed for strategic HR work','gold'),(879.3,'SHRM is also an American body for HR people','teal')),t0=874.9,t1=886.58))
        o.append(x)
        if h.endswith('Part 2'):
            x['t1']=229.9; o.append(dict(kind='list',heading='Past Exams: Match the Following',items=S((229.9,"Ulrich's model comes as a matching set",'gold'),(234.5,'Learn nicknames AND formal phrases','teal'),(239.0,'Strategic Human Resources · Firm Infrastructure','gold'),(242.5,'Employee Contribution · Transformation & Change','coral')),t0=229.9,t1=250.4))
        if h.startswith('Four Indian'): x['items'].insert(0,dict(t=337.14,text='Indian study books: four role titles',tone='teal')); x['items'][1]['t']=342.0
        if h.startswith('Primary Role'): x['aCues']=cue((408.82,'Equips managers with tools, training & climate'),(423.1,'Controller sits at headquarters and says no'),(427.86,'Enabler removes the blocks'))
        if h.startswith('Line Functions'): x['aCues'].insert(0,dict(t=461.7,text='They hold direct authority over teams'))
        if h.startswith('Line Managers'): c[0].update(sub3="Shanthi: HR person AND Joseph's manager",sub3At=534.0); x['cards'][1]=C(539.82,'Developing HR','gold',(539.82,'Qualification · Study circle · Experts'),(553.34,'Plus Project Study: all four are right'),(570.86,'HR builds the road; line drives the car'))
        if h.startswith('Pareek & Rao'): c[2]=C(618.84,'Personality','coral',(618.84,'Empathy, objectivity, fairness'),(630.5,'Concern for Excellence'),(640.56,'Shares the win; owns the failure'),(656.28,'Trap: NOT Managerial'))
        if x.get('kind')=='mindMap':
            b=x['branches']; b[0].update(t=2205.5,ask='Say the five parts aloud'); b[1]['t']=2210.8; b[2]['t']=2213.4; b[3].update(t=2217.0,label='Journey & 4 Codes',body='1923 → 1975 → 21 Nov 2025'); x['doneAt']=2224.5; x['t1']=2226.6
            o.append(dict(kind='list',heading='Four Lines Before Exam Day',items=S((2228.84,'Strategy · Systems · People · Change: 4 chairs','gold'),(2234.5,'HR builds the road; line managers drive the car','teal'),(2239.34,'Vertical: up to goals · Horizontal: side by side','coral'),(2245.34,'250: only a factory, a mine or a plantation','gold')),t0=2226.6,t1=2250.46))
    open('video/stage/ABM_B02/chapters/'+p.split('/')[-1],'w').write(s[:k]+json.dumps(o,ensure_ascii=False,indent=2)+';\n')
