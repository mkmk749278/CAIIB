"""B04b sums, each two ways. Run: python3 course/bfm/B/B04b/check_b04b.py"""
from fractions import Fraction as F
ok = True
def chk(name, a, b, want):
    global ok
    g = float(a) == float(b) and abs(float(a) - want) < 1e-9
    ok &= g
    print(f"{name:44s} way1 {float(a):.4f}  way2 {float(b):.4f}  {'OK' if g else 'FAIL'}")
chk("case: crore to billion", F(180000, 100), F(180000) / 100, 1800)
chk("case: group B (500 < x <= 2000)", int(500 < 1800 <= 2000), 1, 1)
chk("case: CRAR %", F(22500, 180000) * 100, F(225, 18), 12.5)
chk("case: room points", F(25, 2) - F(23, 2), 1, 1)
chk("case: room crore", F(180000) * F(1, 100), 1800, 1800)
chk("case: room after +1 add-on", F(25, 2) - (F(23, 2) + 1), 0, 0)
print("all checks passed" if ok else "SOME CHECKS FAILED")
