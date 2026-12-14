"""B05 numericals, each solved two ways (direct and by a second route)."""
from fractions import Fraction as F

def band(c):  # CA25 Table 46: CET1 % -> % of earnings to keep
    if c <= 6.125: return 100
    if c <= 6.75: return 80
    if c <= 7.375: return 60
    if c <= 8.0: return 40
    return 0

ok = True
def eq(name, a, b, tol=1e-9):
    global ok
    good = abs(a - b) <= tol
    ok &= good
    print(("OK " if good else "BAD"), name, a, b)

# N016-17 Tier 2 bond 500, 2.5 y left: 60 % discount -> 200
eq("T2 bond 500", 500 * 0.40, 500 - 500 * 0.60)
# N019/Q1 revaluation 600 at 55 % discount -> 270
eq("reval 600", 600 * 0.45, 600 - 600 * 0.55)
eq("reval 600 =270", 600 * 0.45, 270)
# N028 gaps
eq("AT1 max", 7 - 5.5, 1.5); eq("T2 max", 9 - 7, 2)
eq("CET1+CCB", 5.5 + 2.5, 8); eq("T1+CCB", 7 + 2.5, 9.5); eq("CRAR+CCB", 9 + 2.5, 11.5)
eq("Basel total+CCB", 8 + 2.5, 10.5)
eq("India one point more", (5.5 - 4.5, 7 - 6, 9 - 8) == (1, 1, 1), True)
# N038 band width
eq("band width", 2.5 / 4, 0.625)
eq("bands", [5.5 + 0.625 * k for k in range(5)] == [5.5, 6.125, 6.75, 7.375, 8.0], True)
# N039-40 bank 2: CET1 7.5 -> keep 40, pay 60
eq("bank2 keep", band(7.5), 40)
# N041-42 CET1 9, no AT1/T2: buffer 0
eq("zero buffer", 9 - (5.5 + 1.5 + 2), 0)
# N044 CET1 6.5 -> 80
eq("6.5 keep", band(6.5), 80)
# N061 D-SIB CET1 needs
for nm, z, want in [("SBI", 0.8, 8.8), ("HDFC", 0.4, 8.4), ("ICICI", 0.2, 8.2)]:
    eq(nm, round(5.5 + 2.5 + z, 6), want)
# N071-72 leverage 6300 / 150000
eq("lev 4.2", 6300 / 150000, 0.042); eq("lev back", 150000 * 0.042, 6300)
# N073-75 max exposure
eq("max exp 3.5", 4200 / 3.5 * 100, 120000); eq("max exp check", 120000 * 0.035, 4200)
eq("max exp 4", 4200 / 4 * 100, 105000); eq("max exp 4 check", 105000 * 0.04, 4200)
# Case N086-92
rwa, c1, at1, t2, exp = 50000, 3500, 750, 1000, 115000
eq("case CET1", c1 / rwa, 0.07); eq("case T1", (c1 + at1) / rwa, 0.085); eq("case CRAR", (c1 + at1 + t2) / rwa, 0.105)
eq("case AT1 1.5", at1 / rwa, 0.015); eq("case T2 2", t2 / rwa, 0.02)
eq("case keep", band(7.0), 60); eq("exactly 8 still 40", band(8.0), 40); eq("case dividend nil (<=8)", 7.0 <= 8 + 0, True)
eq("case extra CET1", rwa * 0.08 - c1, 500); eq("case extra 2", rwa * 0.01, 500)
lev = (c1 + at1) / exp
eq("case lev ~3.7", round(lev * 100, 1), 3.7)
eq("passes 3.5", lev >= 0.035, True); eq("fails 4", lev < 0.04, True)
# Q5 9000 at 5 %
eq("Q5", 9000 / 5 * 100, 180000); eq("Q5 check", 180000 * 0.05, 9000)
# Q7 200 bond 1.5 y: 80 % off
eq("Q7", 200 * 0.20, 40); eq("Q7 b", 200 - 200 * 0.80, 40)
# Homework 100 cr at 11.5 %
eq("HW 100", 100 * 1.00 * 0.115, 11.5); eq("HW 50", 100 * 0.50 * 0.115, 5.75)
print("ALL CHECKS PASSED" if ok else "FAILURES")
raise SystemExit(0 if ok else 1)
