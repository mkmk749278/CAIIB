---

## repo: CAIIB id: C07 rows: 12 covered_before: 1 partly_before: 8 missing_before: 3 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N091–N094, N101 · C07 covers the NOOPL 25% total-capital ceiling, while shorthand NOOP numerical computation is added after N094 and drilled in the case study and exam round (NIM, EVA, and ALM time-bucket mismatch belong to Module D and are kept out of C07). Row 2 · PARTLY · N091–N094, N101 · NOOPL ceiling is taught, but option-less numericals on shorthand NOOP are missing; added shorthand NOOP rule after N094, a multi-currency NOOP step after N190, and a no-options NOOP numerical after N195. Row 3 · PARTLY · N104–N106 · Daylight limit vs overnight limit is covered, but daylight loss and its link to intraday stop-loss triggers are missing; added after N106 and tested in the exam round. Row 4 · PARTLY · N091–N094, N101 · NOOPL 25% ceiling is covered, while shorthand NOOP and 9% capital-charge one-liner numericals are missing; added after N094 and drilled after N190 and N195. Row 5 · MISSING · N094 · Shorthand-method calculation of NOOP (higher of aggregate net longs or aggregate net shorts across currencies) is not taught; added after N094 and worked in the case study and exam round. Row 6 · COVERED · N095–N103a · AGL definition as cumulative future FX inflow-outflow date mismatches, 6× total-capital ceiling, and Board approval without prior RBI approval are already taught; enriched after N102a with bucket-wise calculation and the PV01/VaR alternative. Row 7 · MISSING · N094 · Fill-in-the-blank NOOP / net outstanding position calculation and the 2026 NOP-INR USD 100 million onshore deliverable cap are not taught; added after N094 and drilled without options after N195. Row 8 · PARTLY · N094, N103–N103a · Board approval without prior RBI approval and the 25% cap are covered, but shorthand NOOP components and the 9% capital charge on overall NOP are missing; added after N094 and drilled after N190 and N195. Row 9 · MISSING · N129 · FX Payment versus Payment (PvP via CLS) is covered, but Delivery versus Payment (DvP) for securities settlement and DvP I/II/III models are missing; added after N129 (flagged `[FACT?]` for fact-sheet addition) and tested after N195. Row 10 · PARTLY · N095–N102a · AGL ceiling is taught, but an overnight-to-monthly bucket-wise AGL case study and the PV01/VaR alternative are missing; added after N102a and worked step-by-step in the Coastal Bank case study after N190. Row 11 · PARTLY · N038–N072 · Stop-loss authority, BPV, and a single 40 bps example are covered, but multi-step 5-mark exam-style framing is missing; added exam framing after N070, a multi-step stop-loss case block after N190, and a no-options numerical after N195. Row 12 · PARTLY · N104–N106 · Daylight (intraday) limit > overnight limit is covered, while daylight loss monitoring through intraday stop-loss triggers is missing; added after N106 and tested after N195.

## Edits

```
N070 + | Stop-loss came as a five-mark case in all three shifts of December twenty twenty-five. Papers give the book size and modified duration, so you find the B-P-V first, then the trigger.
N094 + | How is the open position measured when the desk holds many currencies? Convert each to rupees. Add all the net longs, add all the net shorts, and take the higher of the two totals.
N094 + | Never subtract one from the other, and never add both. A December twenty twenty-six paper asked this as a sum with no options. On that figure the bank holds capital of nine per cent.
N102a + | Add the gaps by size, ignoring plus or minus: a gap of one hundred and a gap of minus one hundred make two hundred, not zero.
N102a + | A bank with stronger risk measures may set tenor-wise P-V-zero-one and VaR limits in place of this gap limit. In December twenty twenty-six, the gap limit came as a case with buckets from overnight to a few months.
N106 + | A December twenty twenty-five paper asked about the daylight limit and daylight loss. A larger daylight limit still lets a loss build up within the day, and the stop-loss is what cuts it off.
N129 + | For bonds the same idea is called D-v-P, delivery versus payment, which you met with C-C-I-L: the bond moves only if the money moves. A December twenty twenty-six paper asked D-v-P and its three models.
N190 + | Now a full desk case in the style of recent papers. Coastal Bank has total capital of eight hundred crore. Its Board's overnight limit is twenty per cent of capital, and its gap limit five times capital.
N190 + | Step one: its bond desk holds sixty crore with modified duration four, and a stop-loss of one crore twenty lakh. What is the B-P-V?
N190 + | Sixty crore times four times zero point zero zero zero one: two lakh forty thousand rupees per basis point.
N190 + | Step two: how many basis points before the stop-loss blows?
N190 + | One crore twenty lakh divided by two lakh forty thousand: fifty basis points.
N190 + | Step three: at close, the forex desk is dollars long ninety-five crore, euros short sixty, pounds long forty-five, yen short fifty. The open position, and is it within the Board's limit?
N190 + | Longs add to one hundred forty, shorts to one hundred ten; take the higher, one hundred forty crore. The Board's limit is one hundred sixty crore, so it is within.
N190 + | Step four: the capital on that position, at nine per cent?
N190 + | Twelve crore sixty lakh.
N190 + | Step five: the dollar gaps by bucket are plus one fifty, minus four hundred, plus five hundred and minus three fifty crore. The aggregate gap, and is it within the Board's limit?
N190 + | Add them by size: one thousand four hundred crore. The Board's limit is five times eight hundred, four thousand crore, so it is well within.
N195 + | Now a past-exam round. Question one, three statements. One: the overnight and gap limits need R-B-I's prior approval. Two: the Board's Risk Management Committee approves market-risk limits and A-L-C-O sees they are kept. Three: the Mid-Office reports to A-L-C-O independently of the treasury. Which are correct?
N195 + | Two and three. The Board fixes the limits within R-B-I's ceilings and only informs R-B-I.
N195 + | Question two, type the answer. Total capital twelve hundred crore. At close: dollars long one hundred ten crore, pounds long seventy, euros short one hundred thirty-five, Swiss francs short sixty-five. The open position, and the capital at nine per cent?
N195 + | Longs one hundred eighty, shorts two hundred: the open position is two hundred crore, inside the ceiling of three hundred. Capital: eighteen crore.
N195 + | Question three, type the answer. A fifty-crore bond book has modified duration six and a stop-loss of seventy-five lakh. How many basis points trigger it?
N195 + | Twenty-five. The B-P-V is three lakh, and seventy-five lakh divided by three lakh is twenty-five.
N195 + | Question four, three statements. One: C-L-S uses payment versus payment. Two: under D-v-P One, bonds settle gross and money net. Three: under D-v-P Three, both settle net. Which are correct?
N195 + | One and three. D-v-P One is gross for both; gross bonds with net money is D-v-P Two.
N195 + | Question five. Gaps of plus two hundred, minus three hundred and plus one hundred crore. The aggregate gap?
N195 + | Six hundred crore, added by size. Zero, from netting the signs, is the trap.
```

## Facts to add

- Delivery versus Payment (DvP) mechanism for securities settlement and the three BIS/RBI DvP models (DvP I: gross securities, gross funds; DvP II: gross securities, net funds; DvP III: net securities, net funds) — used at `N129 +` and `N195 +` (Q5), currently absent from `C07_facts.md` (which covers only FX PvP/CLS in F18).
- Aggregate Gap (AGL) bucket-summation formula (summing absolute net mismatches across maturity buckets from overnight to monthly tenors, ignoring signs) — used at `N102a +` and `N190 +`, while `C07_facts.md` F9 states only the 6× total-capital ceiling and PV01/VaR alternative.

## Facts to check

- None of the recall answers in `C07_recalls.csv` (Row 6 AGL definition, Row 8 9% capital charge on higher of net long/short, Row 9 DvP eliminating principal/Herstatt risk with DvP I gross-gross and DvP III net-net) conflict with `C07_facts.md` as on 31 December 2026.
- Row 1 of `C07_recalls.csv` bundles three Module D topics (NIM, EVA, ALM time-bucket mismatch) alongside NOOPL; confirm those three topics remain mapped to their respective Module D lessons rather than C07.
- In `C07_lines.txt`, existing line N150 spells out "thirty-one December twenty twenty-six" and N125 spells out "June nineteen seventy-four"; left untouched as outside the recall-gap edits, while all new lines strictly use digit years (`2025`, `2026`).

## Numbers checked

- Case study Part 1 (Coastal Bank BPV & Stop-Loss):
  - Method 1: BPV = 60 cr × 4 × 0.0001 = 0.024 cr = ₹2.40 lakh (₹2,40,000); trigger = 1.20 cr / 0.024 cr = 50 bps.
  - Method 2: 1% yield rise = 4% × 60 cr = 2.40 cr; 1 bp = 2.40 cr / 100 = 2.40 lakh; 120 lakh / 2.40 lakh = 50 bps. Matches.
- Case study Part 2 (Coastal Bank NOOP, NOOPL & 9% Capital Charge):
  - Method 1: Longs = 95 + 45 = 140 cr; Shorts = 60 + 50 = 110 cr; NOOP = max(140, 110) = 140 cr. Board NOOPL = 20% × 800 = 160 cr (within RBI 25% × 800 = 200 cr). Capital charge = 140 × 0.09 = ₹12.60 cr.
  - Method 2: (140 × 9) / 100 = 12.60 cr; 140 < 160 < 200. Matches.
- Case study Part 3 (Coastal Bank AGL):
  - Method 1: Bucket gaps = (400 - 250) = +150, (900 - 1,300) = -400, (1,500 - 1,000) = +500, (800 - 1,150) = -350; sum of absolute gaps = 150 + 400 + 500 + 350 = ₹1,400 cr. Board AGL = 5 × 800 = ₹4,000 cr (within RBI 6 × 800 = ₹4,800 cr).
  - Method 2: Positive gaps = 150 + 500 = 650 cr; negative gap magnitudes = 400 + 350 = 750 cr; combined = 650 + 750 = 1,400 cr < 4,000 cr. Matches.
- Past-exam round Q2 (NOOP & 9% Capital Charge):
  - Method 1: Longs = 110 + 70 = 180 cr; Shorts = 135 + 65 = 200 cr; NOOP = max(180, 200) = ₹200 cr (within RBI 25% × 1,200 = ₹300 cr); 9% × 200 = ₹18 cr.
  - Method 2: (200 × 9) / 100 = 18 cr. Matches.
- Past-exam round Q4 (Stop-Loss in bps):
  - Method 1: BPV = 50 cr × 6 × 0.0001 = 0.03 cr = ₹3 lakh; trigger = 75 lakh / 3 lakh = 25 bps.
  - Method 2: 5,000 lakh × 6 / 10,000 = 3 lakh; ₹75,00,000 / ₹3,00,000 = 25 bps. Matches.
- Past-exam round Q6 (Pre-settlement vs Settlement Loss, buy-side check):
  - Method 1: Bank agreed to buy USD 2 million at ₹84; replacement buy rate is ₹85.50 (adverse by ₹1.50/USD). Pre-settlement loss = 2,000,000 × 1.50 = ₹30,00,000 = ₹30 lakh. Settlement-day loss = 2,000,000 × 84 = ₹16,80,00,000 = ₹16.80 cr.
  - Method 2: 20 lakh USD × 1.50 = 30 lakh; 20 lakh USD × 84 = 1,680 lakh = 16.80 cr. Matches.
