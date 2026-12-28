"""Solve every sum and puzzle of the two bank-jobs pilot classes by program: one right answer, no second solution."""
from fractions import Fraction as F
from itertools import permutations as P
pc=lambda a,b:F(a)*F(b)/100
S={'37.5% of 640':(pc('37.5',640),240),'16 2/3% of 774':(pc(F(50,3),774),129),'15% of 460':(pc(15,460),69),'21% of 300':(pc(21,300),63),
'18% of 50':(pc(18,50),9),'500 +20 -20':(500*F(6,5)*F(4,5),480),'10 up, 10 down':(100-100*F(11,10)*F(9,10),1),'35000 back 25%':(35000/F(5,4),28000),
'trap 35000-25%':(35000*F(3,4),26250),'Sita less':(F(25,125)*100,20),'pass mark':((150+30)/F(2,5),450),'phone':(12000-pc('12.5',12000),10500),'seconds each':(round(20*60/35),34),
# practice M01
'P1 62.5% of 480':(pc('62.5',480),300),'P2 35% of 240':(pc(35,240),84),'P3 28% of 25':(pc(28,25),7),'P4 30 up 30 down':(100-100*F(13,10)*F(7,10),9),
'P5 720 after 20% off':(720/F(4,5),900),'P6 11 1/9% of 1,107':(pc(F(100,9),1107),123),'P7 pass 35%, got 90, short 50':(140/F(35,100),400),
'P8 A 20% less than B, B more by':(F(20,80)*100,25),'P9 4000 up 10 then 20':(4000*F(11,10)*F(6,5),5280),'P10 boys 60% of 450, girls':(450-pc(60,450),180)}
for k,(a,b) in S.items(): assert a==b,(k,a,b)
def solve(names,ok): return [dict(zip(p,range(1,len(names)+1))) for p in P(names) if ok(dict(zip(p,range(1,len(names)+1))))]
def one(t,r,want):
    assert len(r)==1,(t,len(r)); got=' '.join(sorted(r[0],key=r[0].get)); assert got==want,(t,got); print('one solution:',t,'|',got); return r[0]
one('small house',solve('ABCDE',lambda f:f['A']==f['D']+1 and abs(f['B']-f['C'])==3 and f['B']==4),'C D A B E')
h=one('big house',solve('ABCDEFGH',lambda f:f['A']>f['C'] and f['B']==f['H']+1 and f['E']!=8 and abs(f['E']-f['D'])!=1 and abs(f['G']-f['H'])==4 and f['F']==f['G']-1 and abs(f['D']-f['F'])==2 and f['D']==3),'F G D C E H B A')
assert abs(h['C']-h['B'])-1==2 and [abs(h[a]-h[b])==1 for a,b in ('FG','GD','CE','HB','DE')]==[1,1,1,1,0]
assert [h['H']%2==0,h['B']>h['E'],h['F']==1,h['G']==h['D']+1]==[1,1,1,0]
one('boxes, top first',solve(['Red','Blue','Green','Yellow','White','Black'],lambda f:f['Green']==3 and f['Black']==f['Yellow']-1 and abs(f['Green']-f['White'])==3 and abs(f['Red']-f['Green'])!=1 and f['Blue']<f['Green']),'Red Blue Green Black Yellow White')
# practice R01
a=one('practice 1, floors',solve('JKLMNOP',lambda f:f['M']==5 and abs(f['M']-f['K'])==2 and f['J']==f['K']+1 and f['P']>f['M'] and f['P']!=7 and f['O']!=7 and f['N']==f['O']-1),'N O K J M P L')
assert a['L']-a['J']-1==2 and [abs(a[x]-a[y])==1 for x,y in ('NO','KJ','MP','PL','OJ')]==[1,1,1,1,0] and sum(a[x]>a['J'] for x in a)==3
b=one('practice 2, queue, front first',solve('QRSTUV',lambda f:f['U']==3 and f['Q']==f['U']+1 and f['T']<f['U'] and abs(f['T']-f['S'])==3 and f['R']!=6),'R T U Q S V')
assert abs(b['R']-b['S'])-1==3 and b['V']==6 and b['S']-1==4
print(len(S),'sums right')
