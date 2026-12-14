"""B04 sums, each worked two ways. Run: python3 course/bfm/B/B04/check_b04.py"""
from fractions import Fraction as F
ok = True
def chk(name, a, b, want):
    global ok
    good = abs(float(a) - float(b)) < 1e-9 and abs(float(a) - want) < 5e-5
    ok &= good
    print(f"{name:52s} way1 {float(a):.4f}  way2 {float(b):.4f}  {'OK' if good else 'FAIL'}")
import math
chk("warm-up: sd of 8,10,12", math.sqrt(8/3), math.sqrt(((8-10)**2+0+(12-10)**2)/3), 1.6330)
chk("warm-up: 0.5% x sqrt250", 0.5*math.sqrt(250), math.sqrt(250*0.25), 7.9057)
rwa = 50*0 + 80*F(1,2) + 100
chk("ch2 RWA", rwa, 40+100, 140)
chk("ch2 CRAR %", F(14)/rwa*100, F(1,10)*100, 10)
chk("ch2 try: Tier2 capped CRAR %", F(6+min(6,8))/140*100, F(12,140)*100, 8.5714)
chk("ch3 charge", max(6, 5*3), 15, 15)
chk("ch3 RWA", 15*F(25,2), F(15)/F(8,100), 187.5)
chk("ch3 try charge", max(20, 5*F(34,10)), 20, 20)
crw = 20*0 + 50*F(20,100) + 60*F(50,100) + 160
chk("case credit RWA", crw, 10+30+160, 200)
mc = max(2, F(15,10)*3)
chk("case market charge", mc, F(9,2), 4.5)
chk("case market RWA", mc*F(25,2), mc/F(8,100), 56.25)
cap = 14 + min(14, 16)
chk("case CRAR %", F(cap)/(crw+mc*F(25,2))*100, F(28)/F(25625,100)*100, 10.9268)
chk("round Q7 charge", max(9, 4*F(32,10)), F(64,5), 12.8)
chk("round Q7 RWA", F(64,5)*F(25,2), F(64,5)/F(8,100), 160)
print("all checks passed" if ok else "SOME CHECKS FAILED")
