"""B07b numericals, each solved two ways."""
ok = True
def eq(n, a, b, tol=1e-6):
    global ok
    g = abs(a - b) <= tol; ok &= g
    print("OK " if g else "BAD", n, round(a, 6), b)
def bia(gis, a=0.15):
    pos = [g for g in gis if g > 0]
    return sum(g * a for g in pos) / len(pos)
def bic(bi):
    return min(bi, 8000) * .12 + max(0, min(bi, 240000) - 8000) * .15 + max(0, bi - 240000) * .18
eq("HW avg", (300 + 360 + 420) / 3, 360)
eq("GI", 120 + 90 + 250 - (15 + 25 + 10), 410); eq("GI alt", 460 - 50, 410)
eq("BIA 360", bia([300, 360, 420]), 54); eq("BIA alt", 360 * .15, 54); eq("RWA 675", 54 * 12.5, 675)
eq("neg year", bia([400, -40, 500]), 67.5); eq("neg alt", (60 + 75) / 2, 67.5)
eq("trap /3", (60 + 75) / 3, 45); eq("trap keep", (400 - 40 + 500) / 3 * .15, 43)
eq("alpha", 45 / 300, 0.15)
eq("TSA year", 500 * .12 + 400 * .15 + 100 * .18, 138)
eq("beta gap", 18 - 15, 3)
eq("BIC 10000", bic(10000), 1260); eq("BIC RBI example", bic(350000), 55560)
eq("total RWA try", 5000 + 12.5 * (20 + 40), 5750); eq("alt", 5000 + 12.5 * 20 + 12.5 * 40, 5750)
rwa = 8750 + 12.5 * (40 + 60); eq("case RWA", rwa, 10000)
eq("CET1", 750 / rwa, 0.075); eq("T1", 900 / rwa, 0.09); eq("total", 1100 / rwa, 0.11)
eq("shortfall", (0.08 - 0.075) * rwa, 50); eq("shortfall T1", (0.095 - 0.09) * rwa, 50); eq("shortfall tot", (0.115 - 0.11) * rwa, 50)
eq("Q1 zero year", bia([200, 0, 300]), 37.5); eq("Q1 alt", (200 + 300) / 2 * .15, 37.5)
eq("Q2 commercial", 240 * .15, 36)
eq("HW", 1100 / (10000 * 1.25), 0.088)
print("ALL CHECKS PASSED" if ok else "FAILURES"); raise SystemExit(0 if ok else 1)
