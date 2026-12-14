repo: CAIIB id: D06b rows: 1 covered_before: 0 partly_before: 1 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. PARTLY · N004–N005, N015, N028–N029 · N004–N005 define liability sensitivity, N015 mentions shifting maturity/repricing mix, and N028–N029 name two valid tactics (lengthen fixed deposits, float loans). Added full asset-side and liability-side restructuring checklist, explicit contrast with inappropriate tactics that widen a negative gap, and negative-polarity exam framing after N029.

```
N025 + | Watch how the examiner frames these two rules. Old-versus-new traps often plant the deleted 0.25 per cent PV01 cap as a valid limit, or give both opening and closing HTM carrying values to catch candidates who apply the 5 per cent cap to the closing figure.
N029 + | Let us unpack on-balance-sheet restructuring clearly, because in December 2023 a negative-polarity question asked which balance-sheet tactic is inappropriate for lowering a bank's liability sensitivity.
N029 + | Start from the reason. A liability-sensitive bank has more liabilities than assets repricing in the near term, so when interest rates rise, deposit costs jump faster than loan yields and net interest income shrinks.
N029 + | To lower liability sensitivity and narrow that negative gap, ALCO pulls two balance-sheet levers in opposite directions.
N029 + | On the asset side, shorten maturities or shift fixed-rate loans and bonds into floating-rate assets so interest income reprices sooner when rates climb.
N029 + | On the liability side, lengthen maturities or shift short-term and floating-rate borrowings into longer-tenor fixed-rate deposits or bonds so funding costs stay locked in.
N029 + | Picture a branch replacing one-year fixed deposits with five-year fixed deposits while converting five-year fixed term loans into floating-rate loans. Both moves cut near-term repricing liabilities and raise near-term repricing assets, lowering liability sensitivity.
N029 + | Now flip it to spot the inappropriate tactics. Extending fixed-rate loan tenors, buying long-term fixed-rate bonds, or shifting long-term fixed deposits into short-term money-market funds all do the exact opposite.
N029 + | Those wrong-direction moves lock in older asset yields while leaving funding exposed to higher rates, which widens the negative gap and increases liability sensitivity.
N029 + | Examiner trap to catch in five seconds: read negative words like inappropriate, NOT, or EXCEPT carefully, and check which side of the balance sheet is moving. Lengthening fixed-rate assets protects an asset-sensitive bank when rates fall, not a liability-sensitive bank when rates rise.
N051 + | In the exam, governance questions often arrive as three-statement checklists or NOT-and-EXCEPT items that swap roles across the four tiers.
N051 + | Keep the split sharp: the Board or Risk Management Committee approves strategy and EaR or MVE limits, ALCO executes and approves duration gap yields and behavioural studies, an independent unit measures risk, and the ACB vets the independent model auditor.
N079 + | Let us work a full branch case in the no-options style used in recent exams. Picture illustrative Kaveri Commercial Bank.
N079 + | Its rate-sensitive assets stand at 8,000 crore with a modified duration of 3.20 years, rate-sensitive liabilities are 6,000 crore with a modified duration of 2.00 years, and equity is 1,200 crore. The standardised shock is plus 200 basis points.
N079 + | Step one: find the liability weight and the weighted liability duration. [hold 8s]
N079 + | On your basic calculator, press 6000 divided by 8000 equals 0.75, then multiply by 2.00 equals 1.50 years.
N079 + | Step two: find the modified duration gap. [hold 6s]
N079 + | Press 3.20 minus 1.50 equals plus 1.70 years.
N079 + | Step three: find the change in Market Value of Equity in crore under the plus 200 basis point shock. [hold 8s]
N079 + | First convert 200 basis points to a decimal by pressing 200 divided by 10000 equals 0.02. Then press 1.70 multiply by 8000 multiply by 0.02 equals 272 crore, which is a fall of 272 crore because rates rose on a positive duration gap.
N079 + | Step four: find the percentage fall in MVE and decide if the bank is a Pillar Two outlier. [hold 8s]
N079 + | Press 272 divided by 1200 multiply by 100 equals 22.67 per cent. Because 22.67 per cent exceeds 20 per cent, Kaveri Commercial Bank is an outlier.
N079 + | Step five: suppose ALCO enters a pay-fixed swap that cuts the modified duration gap to 1.20 years. Find the new percentage fall in MVE. [hold 10s]
N079 + | Press 1.20 multiply by 8000 multiply by 0.02 equals 192 crore, then press 192 divided by 1200 multiply by 100 equals 16 per cent, safely below 20 per cent. Watch two classic traps: always divide by equity of 1,200 crore, never by assets of 8,000 crore, and never enter 200 basis points as 0.20 instead of 0.02.
N089 + | Expect side-by-side comparison traps between today's rules and the forthcoming framework. Examiners swap 11 buckets with 19 buckets, 200 basis points with 250 basis points parallel for rupees, 20 per cent of MVE with 15 per cent of Tier One capital, and 3 years with 10 years of NMD data.
N089 + | Also watch the balance-sheet pair: delta-EVE always uses a run-off balance sheet excluding own equity, whereas delta-NII uses a constant balance sheet over a rolling twelve months.
N096 + | Before our closing mind map, let us run a six-question exam round mixing negative-polarity, multi-statement, and no-options numerical styles.
N096 + | Question one, negative-polarity check. A bank has a negative repricing gap and wants to lower its liability sensitivity before rates rise. Which tactic is inappropriate: A, shifting fixed-rate loans to floating-rate; B, mobilising five-year fixed deposits; C, replacing two-year fixed loans with seven-year fixed loans; or D, shortening the maturity of AFS bonds? [hold 6s]
N096 + | Answer: option C, replacing two-year fixed loans with seven-year fixed loans. Lengthening fixed-rate asset maturity locks in old yields longer and widens the negative gap instead of narrowing it.
N096 + | Question two, three-statement check. Statement one: ALCO approves the bank's overall interest rate risk appetite and EaR limits. Statement two: the treasury dealing desk must not measure and report its own interest rate risk. Statement three: the Audit Committee of the Board vets the suitability of the independent auditor reviewing IRR models. Which statements are correct: only one and two, only two and three, only one and three, or all three? [hold 7s]
N096 + | Answer: only two and three. Statement one is false because the Board or its Risk Management Committee approves overall risk appetite and EaR limits, while ALCO executes strategy.
N096 + | Question three, no-options numerical. A bank's Held-to-Maturity portfolio has an opening carrying value of 18,000 crore and a closing carrying value of 20,000 crore. What is the maximum non-exempt HTM sale in crore allowed in the year without prior RBI approval? [hold 8s]
N096 + | Answer: 900 crore. The five per cent cap applies to opening carrying value, so 18,000 multiplied by 0.05 equals 900 crore, and the 20,000 crore closing figure is a distractor.
N096 + | Question four, regulatory update check. Which statement on Rupee interest rate derivatives is NOT correct as of December 2026: A, hedging an HTM bond with an interest rate swap does not taint HTM classification; B, non-option Rupee derivatives are capped at a PV01 of 0.25 per cent of net worth; C, hedging can cover the balance sheet, a portfolio, or individual items; or D, banks can use swaps, FRAs, futures, caps, floors, collars, and swaptions? [hold 6s]
N096 + | Answer: option B is NOT correct. RBI deleted the 0.25 per cent net-worth PV01 cap on 19 October 2026, so that legacy limit no longer applies.
N096 + | Question five, no-options numerical. A bank has rate-sensitive assets of 5,000 crore, equity of 500 crore, and a modified duration gap of plus 1.40 years. Under a plus 200 basis point parallel shock, what is the percentage fall in MVE? [hold 10s]
N096 + | Answer: 28 per cent, which makes it a Pillar Two outlier above 20 per cent. Multiply 1.40 by 5,000 by 0.02 to get 140 crore, then divide 140 by 500 and multiply by 100.
N096 + | Question six, three-statement check on RBI's forthcoming IRRBB framework. Statement one: delta-EVE uses a run-off balance sheet excluding own equity. Statement two: the rupee parallel shock is 200 basis points. Statement three: the Pillar Two outlier trigger is a delta-EVE fall exceeding 15 per cent of Tier One capital under any of the six shocks. Which statements are correct: only one and two, only one and three, only two and three, or all three? [hold 7s]
N096 + | Answer: only one and three. Statement two is false because the forthcoming rupee parallel shock is 250 basis points, while 200 basis points is today's existing shock.
```

## Facts to add

None — every regulatory figure, governance role, and framework threshold used in the edits is already present in `D06b_lines.txt`. (Note: `D06b_facts.md` currently contains no fact sheet; when creating `D06b_facts.md`, include the baseline figures already anchored in `D06b_lines.txt`.)

## Facts to check

None — all existing regulatory references and numerical examples in `D06b_lines.txt` (N071–N079 and N104) are internally consistent.

## Numbers checked

1. **Kaveri Commercial Bank branch case (after N079)**:
   - Liability weight `L/A`: `6,000 / 8,000 = 0.75` (check 2: `6/8 = 3/4 = 0.75`).
   - Weighted liability duration: `0.75 × 2.00 = 1.50` years (check 2: `3/4 × 2 = 1.50`).
   - Modified duration gap: `3.20 - 1.50 = +1.70` years (check 2: `1.70 + 1.50 = 3.20`).
   - Shock decimal: `200 bps = 200 / 10,000 = 0.02` (check 2: `2% = 0.02`).
   - MVE fall: `1.70 × 8,000 × 0.02 = 13,600 × 0.02 = 272` crore (check 2: `8,000 × 0.02 = 160`; `160 × 1.70 = 160 + 112 = 272`).
   - Percentage fall in MVE: `272 / 1,200 × 100 = 22.6667% ≈ 22.67%` (check 2: `22.6667 × 12 = 272.00`). Above `20%` -> outlier.
   - Post-hedge MVE fall (gap `= 1.20`): `1.20 × 8,000 × 0.02 = 192` crore (check 2: `160 × 1.20 = 192`). Percentage fall: `192 / 1,200 × 100 = 16%` (check 2: `16 × 12 = 192`). Below `20%` -> safe.
2. **Past-exam round Q3 (HTM 5% cap, after N096)**:
   - `5%` of opening carrying value `18,000` crore: `18,000 × 0.05 = 900` crore (check 2: `10%` is `1,800`, half is `900`).
3. **Past-exam round Q5 (MVE percentage fall, after N096)**:
   - MVE fall: `1.40 × 5,000 × 0.02 = 140` crore (check 2: `5,000 × 0.02 = 100`; `100 × 1.40 = 140`).
   - Percentage fall in MVE: `140 / 500 × 100 = 28%` (check 2: `28 × 5 = 140`). Above `20%` -> outlier.
4. **Existing script verification (D06b_lines.txt N071–N079, N104)**:
   - N073–N076: `9,000 / 10,000 = 0.90`; `0.90 × 1.50 = 1.35`; `2.50 - 1.35 = 1.15`; `1.15 × 10,000 × 0.02 = 230` crore; `230 / 1,000 × 100 = 23%` (verified).
   - N079: `0.75 × 10,000 × 0.02 = 150` crore; `150 / 1,000 × 100 = 15%` (verified).
   - N104: `5%` of `24,000 = 1,200` crore; `1,400 > 1,200` (`5.83%`), so RBI approval needed (verified).
