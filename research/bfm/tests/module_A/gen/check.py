import json, datetime as dt
from fractions import Fraction as F
Q=json.load(open('final.json'))
L="ABCDE"
def ans(prefix):
    for x in Q:
        if x['stem'].startswith(prefix): return x['opts'][L.index(x['ans'])], x['n']
    raise KeyError(prefix)
def r25(fr):  # nearest multiple of 0.0025 using fractions
    q=fr/F(1,400); n=int(q+F(1,2)); return F(n,400)
def f4(fr): return f"{float(fr):.4f}"
chk=[]
def ok(prefix,expect):
    a,n=ans(prefix); good = expect in a; chk.append((n,good,expect,a)); 
ok("Inter-bank quotes: USD/INR 88.4250",f4(F('1.2610')*F('88.4250')))
ok("USD/JPY is 152.40",f4(F('88.30')*100/F('152.50')))
ok("Spot USD/INR is 88.0000",f"{float((F('88.66')-88)/88*F(12,3)*100):.2f}%")
ok("Spot USD/INR is 88.2500/88.2700",f"{f4(F('88.25')+F('0.215'))}/{f4(F('88.27')+F('0.225'))}")
ok("An AD receives an inward remittance",f4(r25(F('88.42')*F(9985,10000))))
ok("An importer retires an import bill",f4(r25(F('88.43')*F(10015,10000)*F(1002,1000))))
ok("A forex deal is struck on Thursday","Monday, 7 December 2026")
ok("On 15 November 2026 an AD books","Rs 5.28 crore")
ok("A resident contravenes FEMA","Rs 1.20 crore")
ok("In May 2027 (financial year 2027-28)", "Rs 30,000")
ok("Mr. Kumar buys an overseas tour","Rs 8,000")
ok("An NRI applies for a housing loan","Rs 56.00 lakh")
d=dt.date(2027,3,3)+dt.timedelta(21); ok("An LC expires on 31 March 2027",d.strftime("%-d March %Y"))
ok("An LC is issued for 'about USD 200,000'", "USD 220,000")
ok("An LC expires on Sunday, 31 January 2027","Tuesday 2 February 2027")
v=F(40000)*F('88.30'); net=v-v*F(9,100)*F(25,365); ok("An exporter submits a sight bill for USD 40,000",f"Rs {int(net+F(1,2)):,}".replace("3,510,227","35,10,227"))
# ECB limit
lim=max(F(1000),(3*10000-12000)*F(10**7)/88/10**6); ok("A manufacturing company (not regulated",f"USD {int(lim):,} million")
ok("An unlisted Indian company issues partly paid","Rs 2.5 crore; 12 months")
prov=F(800)*F(20,100)-F(300)*F(20,100)*F(75,100); ok("A bank's total assets are Rs 50,000 crore",f"Rs {int(prov)} crore")
ok("A bank holds ECIB WT-PC cover at 75%",f"Rs {float((40-4)*F(3,4)):.2f} lakh")
ok("Bank P makes an inter-bank Vostro transfer",f"Rs {(12-5)*1000:,}")
ok("An IBU has deposits of USD 40 million",f"USD {float(40*F(3,100))} million")
ok("A customer wants to know how many rupees one Swiss franc",f"{float(F('88.20')/F('0.80')):.2f}")
ok("An exporter presents a USD sight bill (not under LC)",f4(r25((F('88.42')+F('0.12'))*F(99875,100000))))
ok("The USD 40,000 sight export bill",f"Rs 35,56,000 and Rs {int(40000*F('88.90')-40000*F('88.30')):,}")
ok("An exporter had booked a forward sale","Exporter pays Rs 35,000")
ok("An exporter with a forward purchase contract for USD 50,000","Rs 13,500")
# 14(b): 5 banking days after Mon 8 Feb 2027
d=dt.date(2027,2,8); c=0
while c<5:
    d+=dt.timedelta(1)
    if d.weekday()<5: c+=1
ok("Documents under an LC are presented",d.strftime("%A, %-d February %Y"))
ok("An LC for CIF value of USD 80,000",f"USD {int(80000*F(11,10)):,}")
ok("An exporter holds a confirmed export order",f"Rs {int(60000*88*F(9,10)):,}".replace("4,752,000","47,52,000"))
ok("In FY 2026-27, Mr. Ravi","Rs 80,000")
ok("A husband, wife and their adult son","USD 750,000")
for c in chk: print(c)
print('ALL OK' if all(c[1] for c in chk) else 'FAIL', len(chk), 'checked; numeric flagged:', sum(x['num'] for x in Q))
print('flagged numeric not checked:',[x['n'] for x in Q if x['num'] and x['n'] not in [c[0] for c in chk]])
