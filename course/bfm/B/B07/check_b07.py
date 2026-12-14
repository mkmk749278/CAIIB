"""B07 numericals, each solved two ways (the ladder by a general Basel-order routine)."""
ok = True
def eq(n, a, b, tol=1e-6):
    global ok
    g = abs(a - b) <= tol; ok &= g
    print("OK " if g else "BAD", n, round(a, 6), b)

WITHIN = {1: 0.40, 2: 0.30, 3: 0.30}
def gmr(bands):
    """bands: list of (zone, long, short) sensitivities. Returns (vertical, within, adjacent, far, net)."""
    vert = 0.0; zone_pos = {1: [], 2: [], 3: []}
    for z, L, S in bands:
        m = min(L, S); vert += 0.05 * m; zone_pos[z].append(L - S)
    within = 0.0; zn = {}
    for z, nets in zone_pos.items():
        lo = sum(x for x in nets if x > 0); sh = -sum(x for x in nets if x < 0)
        within += WITHIN[z] * min(lo, sh); zn[z] = lo - sh
    adj = 0.0
    for a, b in ((1, 2), (2, 3)):
        if zn[a] * zn[b] < 0:
            m = min(abs(zn[a]), abs(zn[b])); adj += 0.40 * m
            zn[a] -= m if zn[a] > 0 else -m; zn[b] -= m if zn[b] > 0 else -m
    far = 0.0
    if zn[1] * zn[3] < 0:
        m = min(abs(zn[1]), abs(zn[3])); far = 1.00 * m
        zn[1] -= m if zn[1] > 0 else -m; zn[3] -= m if zn[3] > 0 else -m
    net = abs(sum(zn.values()))
    return vert, within, adj, far, net

# chapter 2
eq("state-guar 3y", 50 * 0.018, 0.9); eq("alt", 50 * 1.8 / 100, 0.9)
# chapter 3: one bond
eq("one bond", 100 * 4 * 0.007, 2.8); eq("alt", 400 * 0.7 / 100, 2.8)
# ladder: band in zone 1 long 4 short 3; zone 2 net short 0.6; zone 3 net short 0.2
v, w, a, f, n = gmr([(1, 4.0, 3.0), (2, 0.0, 0.6), (3, 0.0, 0.2)])
eq("vertical", v, 0.15); eq("within", w, 0.0); eq("adjacent", a, 0.24); eq("far", f, 0.20); eq("net", n, 0.20)
eq("GMR total", v + w + a + f + n, 0.79); eq("by hand", 3 * .05 + .6 * .4 + .2 * 1 + (1 - .6 - .2), 0.79)
eq("net = plain sum", 4 - 3 - 0.6 - 0.2, 0.2)
eq("within zone 3 check", gmr([(3, 0.5, 0), (3, 0, 0.3)])[1], 0.09)
# chapter 4
eq("equity 40", 40 * 0.1125 + 40 * 0.09, 8.1); eq("alt", 40 * 0.2025, 8.1)
eq("fx higher", max(80, 50) * 0.09, 7.2)
eq("scaled try", (1 * 1.2 + 0.5 * 2.0 + 2 * 1.1) * 12.5, 55); eq("alt", 4.4 / 0.08, 55)
# case
ir = 0.5 + 2; eq_ = 20 * 0.2025; fx = max(100, 60) * 0.09
eq("case ir", ir, 2.5); eq("case eq", eq_, 4.05); eq("case fx", fx, 9)
ch = 1.2 * ir + 2.0 * eq_ + 1.1 * fx
eq("case charge", ch, 21); eq("case RWA", ch * 12.5, 262.5); eq("alt RWA", 21 / 0.08, 262.5)
eq("case trap actual", 60 * 0.09, 5.4)
# round
eq("Q6", 8 * 12.5, 100); eq("Q7", max(60, 75) * 0.09, 6.75)
# homework (answer in B07b)
eq("HW average", (300 + 360 + 420) / 3, 360)
print("ALL CHECKS PASSED" if ok else "FAILURES"); raise SystemExit(0 if ok else 1)
