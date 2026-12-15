# Claude's look at the KIT r3 motion reel (2026-12-15)

Frames every 1.5 s across the 8 reel slots of `KitSheet` r3 (Drive `BFM/_kit/renders/kitsheet_r3.mp4`).
Verdict: a real step up: keys press, numbers fly, rungs grow, the pen draws. Faults to fix in KIT r4:

1. **Pen marks touch digits**: the tick on TT Buying sits on "85.3573**0**"; the Bill Selling circle crosses the
   last "8"; the strike runs through "85.42000". Ticks / crosses go in a margin cell beside the row; circles go round
   the whole row with ≥ 12 px clear; a strike only on a *wrong answer* word, never on a rate the lesson keeps.
2. **CalcPress LCD rolls through meaningless numbers** (84.35, 84.26317 while keying 84.64 × 1.0015). A real
   calculator shows what is typed: 8 → 84 → 84. → 84.6 → 84.64, then × , then 1.0015 typed the same way, and the
   result appears whole on "=". Students copy the screen: no rolling on the calculator.
3. **LadderBuild ghost rungs show wrong values** before they grow (dim "84.63368", "84.47190"). A rung not yet built
   shows its label and an empty value cell, nothing else.
4. **CounterScene labels collide**: the "$18,000" pill covers "Father INR" and "US UNIVERSITY" ("$18,000 ITY"). The
   travelling pill moves on its own track below the boxes. The rupee stack is a few tiny bars: make it a real stack of
   notes that visibly shrinks / grows. The picture is still boxes and a dashed line: draw a counter (desk, glass
   window, rate board on the wall, customer figure) so it reads as a bank branch at a glance.
5. **MoneyFlow is the weakest part**: four small boxes in a row, thin dashed lines, labels ~48 px floating under
   them, half the card empty; "Foreign Bank" clipped by its box. Two rows (India side / abroad side), big nodes
   with icons (ship for goods, envelope for documents, ₹ / $ for money), thick animated arrows, step number badges.
6. **Zoom clips the card**: in Motion 8 the zoomed card loses its left and right edges ("OOM + MODULE C ACCENT",
   "CORA"). Zoom must keep the zoomed content inside zone 3's safe x (120–1800): zoom into the row, not the frame.
7. TimelineScene is clear but thin: a 4 px line and 48 px labels in a 600 px zone; thicker track, larger nodes, the
   bill pill bigger and travelling along it.
