"""B08 numericals, each solved two ways."""
ok = True
def eq(n, a, b, tol=1e-4):
    global ok
    g = abs(a - b) <= tol; ok &= g
    print("OK " if g else "BAD", n, round(a, 6), b)
def band(cet1, z=0):
    cuts = [(8, 0), (10, 20), (12, 30), (14, 40), (16, 50), (17, 60), (18, 70), (19, 80), (20, 90)]
    for c, p in cuts:
        if cet1 <= c + z + 1e-9: return p
    return 100
def keep(cet1):
    for c, p in [(6.125, 100), (6.75, 80), (7.375, 60), (8.0, 40)]:
        if cet1 <= c + 1e-9: return p
    return 0
eq("HW", 1100 / 12500, 0.088); eq("HW short", 12500 * .09 - 1100, 25); eq("HW alt", (0.09 - 0.088) * 12500, 25)
rwa = 10000 + (80 + 120) * 12.5; eq("RWA", rwa, 12500); eq("RWA alt", 10000 + 80 * 12.5 + 120 * 12.5, 12500)
eq("old 100/9", 10000 + 200 / .09, 12222.22, 0.01)
cet1 = 300 + 250 + 280 + 245 - 50; eq("CET1", cet1, 1025)
t1 = cet1 + 250; eq("T1", t1, 1275)
gp = min(150, .0125 * 10000); bond = 250 * (1 - .40); t2 = gp + bond
eq("gp cap", gp, 125); eq("bond", bond, 150); eq("T2", t2, 275); eq("colleague T2", 150 + 250 + 90, 490)
tot = t1 + t2; eq("total", tot, 1550)
eq("CET1 %", cet1 / rwa * 100, 8.2); eq("T1 %", t1 / rwa * 100, 10.2); eq("tot %", tot / rwa * 100, 12.4)
eq("AT1 %", 250 / rwa * 100, 2.0); eq("T2 %", t2 / rwa * 100, 2.2)
eq("buffer left", 8.2 - 5.5, 2.7); eq("no AT1", 8.2 - 5.5 - 1.5, 1.2)
adj = 200 - .5 * 120; eq("adj PAT", adj, 140); eq("band", band(8.2), 20); eq("div", adj * band(8.2) / 100, 28); eq("75% cap", 200 * .75, 150)
r2 = rwa * 1.2; eq("RWA+20", r2, 15000)
eq("A cet1", cet1 / r2 * 100, 6.8333); eq("A t1", t1 / r2 * 100, 8.5); eq("A tot", tot / r2 * 100, 10.3333)
eq("gap cet1", .08 * r2 - cet1, 175); eq("gap t1", .095 * r2 - t1, 150); eq("gap tot", .115 * r2 - tot, 175)
eq("after raise tot", (tot + 175) / r2, .115); eq("keep", keep(cet1 / r2 * 100), 60); eq("div nil", band(cet1 / r2 * 100), 0)
eq("AT1 fix T1", (t1 + 150) / r2, .095)
eq("P2", (0.125 - 0.124) * rwa, 12.5)
eq("DSIB gap", (0.084 - 0.082) * rwa, 25); eq("DSIB div", band(8.2, .4), 0)
eq("lev", t1 / 34000 * 100, 3.75); eq("lev max", t1 / .04, 31875); eq("lev short", 34000 * .04 - t1, 85)
eq("lev wrong", t1 / rwa * 100, 10.2)
eq("Q1", 520 / 8000 * 100, 6.5); eq("Q1 keep", keep(6.5), 80)
eq("Q2", 200 * (1 - .8), 40); eq("Q3", min(300, 16000 * .0125), 200)
eq("Q4", 9000 + 1500 + 100 * 12.5, 11750); eq("Q5", 700 / 20000 * 100, 3.5)
eq("Q6", band(10.1, .2), 20); eq("Q6 edge", band(10.3, .2), 30)
eq("Q8", 1150 / .115, 10000); eq("Q8 alt", 10000 * .115, 1150)
eq("HW next", 500 * .01 * 2.33, 11.65)
print("ALL CHECKS PASSED" if ok else "FAILURES"); raise SystemExit(0 if ok else 1)
