---

## repo: CAIIB id: C07 rows: 12 covered_before: 1 partly_before: 8 missing_before: 3 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N091–N094, N101 · C07 covers the NOOPL 25% total-capital ceiling, while shorthand NOOP numerical computation is added after N094 and drilled in the case study and exam round (NIM, EVA, and ALM time-bucket mismatch belong to Module D and are kept out of C07). Row 2 · PARTLY · N091–N094, N101 · NOOPL ceiling is taught, but option-less numericals on shorthand NOOP are missing; added shorthand NOOP rule after N094, a multi-currency NOOP step after N190, and a no-options NOOP numerical after N195. Row 3 · PARTLY · N104–N106 · Daylight limit vs overnight limit is covered, but daylight loss and its link to intraday stop-loss triggers are missing; added after N106 and tested in the exam round. Row 4 · PARTLY · N091–N094, N101 · NOOPL 25% ceiling is covered, while shorthand NOOP and 9% capital-charge one-liner numericals are missing; added after N094 and drilled after N190 and N195. Row 5 · MISSING · N094 · Shorthand-method calculation of NOOP (higher of aggregate net longs or aggregate net shorts across currencies) is not taught; added after N094 and worked in the case study and exam round. Row 6 · COVERED · N095–N103a · AGL definition as cumulative future FX inflow-outflow date mismatches, 6× total-capital ceiling, and Board approval without prior RBI approval are already taught; enriched after N102a with bucket-wise calculation and the PV01/VaR alternative. Row 7 · MISSING · N094 · Fill-in-the-blank NOOP / net outstanding position calculation and the 2026 NOP-INR USD 100 million onshore deliverable cap are not taught; added after N094 and drilled without options after N195. Row 8 · PARTLY · N094, N103–N103a · Board approval without prior RBI approval and the 25% cap are covered, but shorthand NOOP components and the 9% capital charge on overall NOP are missing; added after N094 and drilled after N190 and N195. Row 9 · MISSING · N129 · FX Payment versus Payment (PvP via CLS) is covered, but Delivery versus Payment (DvP) for securities settlement and DvP I/II/III models are missing; added after N129 (flagged `[FACT?]` for fact-sheet addition) and tested after N195. Row 10 · PARTLY · N095–N102a · AGL ceiling is taught, but an overnight-to-monthly bucket-wise AGL case study and the PV01/VaR alternative are missing; added after N102a and worked step-by-step in the Coastal Bank case study after N190. Row 11 · PARTLY · N038–N072 · Stop-loss authority, BPV, and a single 40 bps example are covered, but multi-step 5-mark exam-style framing is missing; added exam framing after N070, a multi-step stop-loss case block after N190, and a no-options numerical after N195. Row 12 · PARTLY · N104–N106 · Daylight (intraday) limit > overnight limit is covered, while daylight loss monitoring through intraday stop-loss triggers is missing; added after N106 and tested after N195.

## Edits

```
N070 + | Stop-loss limits came up as a full five-mark case across all three shifts in December 2025.
N070 + | Earlier papers asked simple one-liners on who fixes a stop-loss, whereas recent papers give a bond book's size and modified duration and expect you to derive BPV first before finding the basis-point trigger, planting 0.1 per cent instead of 0.01 per cent or swapping RMC with ALCO as traps.
N094 + | NOOP and NOOPL came up repeatedly in December 2026, including short numericals and fill-in-the-blank questions without options.
N094 + | To calculate NOOP across multiple currencies, RBI uses the shorthand method: convert each currency's net open position into rupees, add all net long positions together, add all net short positions together, and take whichever total is higher.
N094 + | Watch the exam trap here: never subtract shorts from longs, and never add the two totals together; the shorthand method always picks the higher of total net longs or total net shorts.
N094 + | On that overall net open position, the bank holds a market-risk capital charge of nine per cent, and this forex capital rule applies across the whole bank, covering both trading and banking books.
N094 + | Keep one 2026 update ready as well: from April 2026, authorised dealer banks must keep their onshore deliverable rupee open position, called NOP-INR, within one hundred million US dollars at the end of each business day, while hedged positions under RBI's FCNR(B), ECB, and OFCB swap facilities are excluded from both this cap and NOOP.
N102a + | Aggregate Gap Limit also turned up as a maturity-bucket case in December 2026.
N102a + | Rather than stopping at the six-times-capital ceiling, recent papers list foreign currency inflows and outflows across buckets from overnight to monthly tenors, and ask you to find each bucket's net mismatch and add their sizes up ignoring the plus or minus sign. [FACT?]
N102a + | Also note that under RBI rules, a bank with stronger risk systems may replace AGL with tenor-wise PV01 and VaR limits approved by its Board and communicated immediately to RBI.
N106 + | Daylight limit and daylight loss appeared in December 2025.
N106 + | Because a dealer's daylight limit is larger than the overnight limit, a sharp intraday rate move can still build up a heavy daylight loss before the market closes.
N106 + | That is why intraday trading is policed by Board-approved stop-loss triggers, so any daylight loss blows the fuse and forces the dealer to cut the position or escalate before it grows further.
N129 + | That simultaneous swap of two currencies is called Payment versus Payment, or PvP. For bonds and other securities, the twin safeguard is Delivery versus Payment, or DvP, where securities move to the buyer if and only if funds move to the seller, wiping out principal settlement risk. [FACT?]
N129 + | Exams often pair PvP against the three DvP models: DvP I settles both securities and funds gross, deal by deal; DvP II settles securities gross and funds net; and DvP III settles both securities and funds on a net basis. [FACT?]
N190 + | Before we close, let's work one full treasury desk case in the multi-step style of recent papers. Coastal Bank has total capital of 800 crore rupees, a Board-approved NOOPL of 20 per cent of total capital, and a Board-approved AGL of 5 times total capital.
N190 + | First, its G-sec desk holds a 60 crore bond book with a modified duration of 4 and a Board-approved stop-loss of 1.20 crore. Find the desk's BPV in lakh rupees. [hold 10s]
N190 + | Sixty crore is 6,000 lakh; on a basic calculator, press 6000, into, 4, divide by, 10000, equals, 2.4 lakh rupees per basis point.
N190 + | Next, how many basis points can yields rise before Coastal Bank's 1.20 crore stop-loss is triggered? [hold 10s]
N190 + | One point two zero crore is 120 lakh; press 120, divide by, 2.4, equals, 50 basis points.
N190 + | Now walk over to Coastal Bank's forex desk at closing time. Its open currency positions in rupee terms are US dollar long 95 crore, euro short 60 crore, British pound long 45 crore, and Japanese yen short 50 crore. Using the shorthand method, what is the NOOP, and is it within the bank's Board NOOPL? [hold 12s]
N190 + | Add the longs: press 95, plus, 45, equals, 140 crore. Add the shorts: press 60, plus, 50, equals, 110 crore. Taking the higher total gives a NOOP of 140 crore. Board NOOPL is 20 per cent of 800 crore: press 800, into, 20, per cent, equals, 160 crore, safely inside RBI's 25 per cent cap of 200 crore, so the desk is within limit.
N190 + | What is the 9 per cent market-risk capital charge on that 140 crore NOOP? [hold 8s]
N190 + | Press 140, into, 9, per cent, equals, 12.60 crore rupees.
N190 + | Finally, look at Coastal Bank's foreign currency maturity buckets: overnight has inflows of 400 crore and outflows of 250 crore; one-month has inflows of 900 crore and outflows of 1,300 crore; three-month has inflows of 1,500 crore and outflows of 1,000 crore; six-month has inflows of 800 crore and outflows of 1,150 crore. Find the Aggregate Gap and check it against Coastal Bank's Board AGL. [hold 15s]
N190 + | The four bucket mismatches are plus 150 crore, minus 400 crore, plus 500 crore, and minus 350 crore. Ignoring signs, press 150, plus, 400, plus, 500, plus, 350, equals, 1,400 crore. Board AGL is 5 times 800 crore, or 4,000 crore, inside RBI's 6-times cap of 4,800 crore, so the gap is comfortably within limit.
N195 + | Now let's run a brisk seven-question past-exam round mixing statement checks, NOT questions, mini-cases, and no-options numericals.
N195 + | Question one, check which of these three statements are right. Statement one: NOOPL and AGL require prior RBI approval before taking effect. Statement two: the Board's Risk Management Committee approves market-risk limits, and ALCO monitors adherence. Statement three: the Mid-Office reports independently to ALCO rather than to the treasury head. [hold 10s]
N195 + | Statements two and three are right, while statement one is wrong: the Board fixes NOOPL and AGL within RBI ceilings and informs RBI immediately, with no prior approval needed.
N195 + | Question two, no options on this one. A bank with total capital of 1,200 crore ends the day with US dollar long 110 crore, British pound long 70 crore, euro short 135 crore, and Swiss franc short 65 crore. Type the NOOP and the 9 per cent market-risk capital charge. [hold 12s]
N195 + | Total longs are 180 crore and total shorts are 200 crore, so the shorthand NOOP is the higher figure, 200 crore, which is within the 300 crore RBI ceiling, and 9 per cent of 200 crore is 18 crore rupees.
N195 + | Question three: which of the following statements about daylight and overnight limits is NOT true? A: daylight limits are kept higher than overnight limits because dealers are at their screens during market hours. B: intraday daylight losses are policed through stop-loss triggers. C: overnight limits are kept higher than daylight limits because global markets stay open at night. D: open positions carry market risk rather than credit risk. [hold 10s]
N195 + | Option C is NOT true: because global markets move while the local desk is closed, overnight limits are kept stricter and lower than daylight limits.
N195 + | Question four, another no-options numerical. A treasury holds a 50 crore government bond portfolio with a modified duration of 6 and a stop-loss limit of 75 lakh rupees. How many basis points of yield rise will trigger the stop-loss? [hold 10s]
N195 + | Twenty-five basis points: 50 crore is 5,000 lakh, so BPV is 5000 into 6 divided by 10000, which equals 3 lakh rupees per basis point, and 75 lakh divided by 3 lakh equals 25 basis points.
N195 + | Question five, check which statements are right. Statement one: CLS uses Payment versus Payment to eliminate FX settlement risk. Statement two: under DvP I, securities settle gross while funds settle net. Statement three: under DvP III, both securities and funds settle on a net basis. [hold 10s]
N195 + | Statements one and three are right, while statement two is wrong: DvP I is gross-gross, whereas gross securities with net funds is DvP II. [FACT?]
N195 + | Question six, a short branch-treasury case. Your bank contracted to buy 2 million US dollars forward at 84 rupees per dollar. Before settlement day, the counterparty defaults when the replacement rate is 85.50 rupees. What is the pre-settlement credit loss, and what would the loss have been if default happened on settlement day after your bank paid rupees? [hold 12s]
N195 + | Pre-settlement loss is the replacement cost of 1.50 rupees per dollar on 2 million dollars, or 30 lakh rupees; on settlement day, the full principal paid, 2 million into 84, or 16.80 crore rupees, is at risk.
N195 + | Question seven: which statement on current 2026 treasury rules is NOT true? A: from April 2026, onshore deliverable NOP-INR is capped at 100 million US dollars end-of-day. B: hedged positions under RBI's FCNR(B), ECB, and OFCB swap facilities are excluded from the NOP-INR cap and NOOP. C: a bank may replace AGL with tenor-wise PV01 and VaR limits approved by its Board. D: Primary Dealers are subject to the 5 per cent annual individual broker cap. [hold 10s]
N195 + | Option D is NOT true: Primary Dealers trade as principals in government securities and are exempt from the 5 per cent broker cap.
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
