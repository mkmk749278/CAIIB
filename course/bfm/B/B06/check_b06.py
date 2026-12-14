"""B06 numericals, each solved two ways."""
ok = True
def eq(n, a, b, tol=1e-6):
    global ok
    g = abs(a - b) <= tol; ok &= g
    print("OK " if g else "BAD", n, round(a, 6), b)

def estar(E, cols, He=0.0):  # cols: list of (C, Hc, Hfx)
    return max(0.0, E * (1 + He) - sum(C * (1 - hc - hfx) for C, hc, hfx in cols))

eq("HW 100", 100 * 1.00 * 0.115, 11.5); eq("HW 50", 100 * 0.50 * 0.115, 5.75)
eq("HW half", 11.5 / 2, 5.75)
eq("AA 200 RWA", 200 * 0.30, 60); eq("AA capital", 60 * 0.09, 5.4); eq("AA alt", 200 * 0.30 * 0.09, 5.4)
eq("housing 60L", 60 * 0.35, 21)
eq("NPA share", 3 / 10, 0.30); eq("NPA RWA", (10 - 3) * 1.00, 7)
eq("CC undrawn", (50 - 35) * 0.20, 3); eq("CC RWA", 3 * 0.50, 1.5); eq("CC alt", 15 * 0.5 * 0.2, 1.5)
eq("perf guar", 40 * 0.50 * 1.00, 20)
eq("CRM govt", estar(100, [(60, 0.02, 0)]), 41.2); eq("CRM govt alt", 100 - (60 - 60 * 0.02), 41.2)
eq("CRM fx", estar(100, [(60, 0.04, 0.08)]), 47.2); eq("CRM fx alt", 100 - 60 * 0.88, 47.2)
e2 = estar(50, [(10, 0, 0), (20, 0.15, 0)])
eq("two coll E*", e2, 23); eq("two coll RWA", e2 * 0.5, 11.5); eq("two coll alt", (50 - 10 - 17) * 0.5, 11.5)
eq("guar", 30 * 0.20 + 20 * 1.50, 36); eq("unguar", 50 * 1.5, 75)
pa = 40 * (2 - 0.25) / (4 - 0.25)
eq("mat mismatch", round(pa, 2), 18.67); eq("mm alt", 70 / 3.75, pa)
# case
loan = estar(100, [(30, 0, 0)]) * 0.50; lc = 50 * 0.20 * 0.50; fg = 20 * 1.00 * 0.50
eq("case loan", loan, 35); eq("case lc", lc, 5); eq("case fg", fg, 10)
tot = loan + lc + fg
eq("case total", tot, 50); eq("case 9", tot * 0.09, 4.5); eq("case 11.5", tot * 0.115, 5.75)
# round
eq("Q1 second lowest", sorted([30, 50, 100])[1], 50); eq("dollar RWA", 47.2 - 41.2, 6.0); eq("Q6", 80 * 0.75, 60); eq("Q8", 120 * 1 + 80 * 0.5 + 50 * 0, 160)
print("ALL CHECKS PASSED" if ok else "FAILURES"); raise SystemExit(0 if ok else 1)
