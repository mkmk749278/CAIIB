repo: CAIIB id: B13b rows: 12 covered_before: 5 partly_before: 4 missing_before: 3 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED (N053–N055): Five SLS parts and reporting frequencies stated; Part C frequency discrepancy flagged below.
2. PARTLY (N030–N032): Only first four short-term liquidity buckets named; remaining seven structural liquidity buckets missing.
3. MISSING: Maturity ladder concept and bucket-to-cumulative cash-flow mechanics are not named or explained.
4. PARTLY (N033–N034): Single-step 14-day gap shown, but no multi-bucket five-mark cash-flow numerical case study.
5. PARTLY (N030–N032): Only first four ALM time buckets given; full medium- and long-term bucket ladder missing.
6. MISSING: 50% industry average benchmark for Core Deposits to Total Assets is not stated.
7. COVERED (N032, N037–N038, N066a–N066b): 15% net cumulative negative mismatch cap for 8 to 14 days explicitly covered.
8. MISSING: 50% industry average benchmark for Core Deposits to Total Assets is not stated.
9. COVERED (N030–N032, N042–N043): Four RBI cumulative mismatch percentage caps and 10% significant currency threshold covered.
10. COVERED (N053–N055, N062): Five SLS sections and Part B monthly versus fortnightly trap covered; Part C flagged below.
11. COVERED (N014–N015, N019, N025a–N025b): Temporary Assets to Volatile Liabilities above versus below 1.0 covered; other topics are outside B13b.
12. PARTLY (N029, N065): Behavioural studies mentioned, but default SB 10%/90% and Current 15%/85% bucket splits are missing.

```
N011 + | As an illustrative industry average benchmark, banks target core deposits to total assets of at least fifty percent. [FACT?]
N011 + | Staying at or above fifty percent means at least half the balance sheet is funded by sticky retail deposits that resist sudden runs. [FACT?]
N011 + | For example, a bank with 600 crore of core deposits on 1,000 crore of total assets sits at sixty percent, comfortably above the benchmark, whereas 420 crore gives forty-two percent and signals heavier reliance on volatile funding. [FACT?]
N011 + | This fifty percent benchmark for core deposits to total assets has come up in past exams, including December 2024.
N015 + | In exams, expect direction-flip traps that swap higher-is-safer with lower-is-safer, or pair temporary assets to volatile liabilities below 1.0 against above 1.0 to check whether you read the threshold correctly.
N028 + | Think of the Structural Liquidity Statement as a maturity ladder: a time-bucketed cash-flow table that lines up expected inflows against expected outflows in each bucket, computes the net bucket mismatch as inflows minus outflows, and adds them progressively to get the cumulative mismatch. [FACT?]
N028 + | The maturity ladder matters because it pinpoints the exact future window where cash outflows will outrun inflows, giving treasury time to arrange funding before a crunch hits. [FACT?]
N028 + | For example, if Day 1 has a negative mismatch of 20 crore and Days 2 to 7 have a negative mismatch of 30 crore, the maturity ladder shows a cumulative negative mismatch of 50 crore by Day 7. [FACT?]
N028 + | Maturity ladder and cash-flow bucket problems have come up in past exams, including June 2026 and December 2026.
N029 + | When a bank has not completed its own behavioural study, RBI's default rule splits Savings Bank deposits into ten percent volatile in the 1 to 14 day bucket and ninety percent core in the over 1 to 3 year bucket. [FACT?]
N029 + | For Current deposits, the default split puts fifteen percent volatile in the 1 to 14 day bucket and eighty-five percent core in the over 1 to 3 year bucket. [FACT?]
N029 + | Current accounts carry a higher volatile share because businesses churn working-capital balances daily; for example, on 400 crore of current deposits, 60 crore sits in 1 to 14 days and 340 crore sits in over 1 to 3 years. [FACT?]
N029 + | Watch the classic exam swap trap: options frequently interchange Savings Bank 10 and 90 percent with Current 15 and 85 percent, or shift core CASA into the 3 to 5 year bucket instead of over 1 to 3 years. [FACT?]
N032 + | Beyond the first four short-term buckets, the full eleven-bucket RBI structural liquidity ladder continues through 31 days to 2 months, over 2 to 3 months, over 3 to 6 months, over 6 months to 1 year, over 1 to 3 years, over 3 to 5 years, and over 5 years. [FACT?]
N032 + | Early buckets are sliced tightly in days because liquidity stress drains cash within the first month, while beyond 30 days each bank sets its own Board-approved internal mismatch limits. [FACT?]
N032 + | These cumulative negative mismatch limits across time buckets have come up in past exams, including July 2024.
N032 + | Expect option-less typed questions on the 8 to 14 day or 15 to 30 day cap, plus numerical traps that show the standalone bucket percentage alongside the cumulative percentage or tempt you to divide by inflows instead of cumulative outflows.
N034 + | Now let us solve a full multi-bucket cash-flow branch case in today's exam style, where you derive every intermediate figure step by step.
N034 + | Your treasury desk reports rupee cash flows in crore across the first three buckets: Day 1 has inflows of 480 and outflows of 500; Days 2 to 7 have inflows of 840 and outflows of 1,000; Days 8 to 14 have inflows of 750 and outflows of 900.
N034 + | Step one: find the standalone mismatch for each bucket by subtracting outflows from inflows. On your basic calculator, enter 480, press minus, enter 500, press equals; repeat for the other two buckets. [hold 5s]
N034 + | Day 1 mismatch is minus 20 crore; Days 2 to 7 mismatch is minus 160 crore; Days 8 to 14 mismatch is minus 150 crore.
N034 + | Step two: check Day 1 against its five percent cap. Enter 20, press divide, enter 500, press multiply, enter 100, press equals. [hold 4s]
N034 + | Four percent, which is safely within the five percent Day 1 cap.
N034 + | Step three: derive the cumulative 7-day mismatch and cumulative 7-day outflows. Enter 20, press plus, enter 160, press equals for the cumulative gap; then enter 500, press plus, enter 1,000, press equals for cumulative outflows. [hold 5s]
N034 + | Cumulative 7-day negative mismatch is 180 crore on cumulative outflows of 1,500 crore.
N034 + | Step four: compute the cumulative 7-day mismatch percentage and test the 2 to 7 day cap. Enter 180, press divide, enter 1,500, press multiply, enter 100, press equals. [hold 4s]
N034 + | Twelve percent, which breaches the ten percent tolerance limit by two percentage points and requires ALCO action.
N034 + | Step five: roll forward to 14 days by adding the third bucket. Enter 180, press plus, enter 150, press equals for cumulative mismatch, and 1,500, press plus, enter 900, press equals for cumulative outflows; then divide 330 by 2,400 and multiply by 100. [hold 6s]
N034 + | Cumulative 14-day mismatch is 330 crore on 2,400 crore of cumulative outflows, which equals 13.75 percent, safely inside the fifteen percent cap even though the standalone 8 to 14 day bucket looked high at 16.67 percent.
N055 + | The reporting frequency of these five Structural Liquidity Statement parts has come up in past exams, including December 2023.
N055 + | Examiners often frame this as an incorrect-statement or EXCEPT question claiming Part B overseas operations are filed fortnightly instead of monthly.
N068 | Now let us run a seven-question past-exam round with fresh numbers and mixed formats. Question one: a bank has total assets of 800 crore and core deposits of 360 crore; what is its core deposits to total assets ratio, and how does it sit against the industry average benchmark? [hold 5s]
N069 | Forty-five percent, which is below the fifty percent industry average benchmark, signalling weaker stable funding. [FACT?]
N070 | Question two, no options: a bank holds 270 crore of temporary assets against 300 crore of volatile liabilities; compute the ratio and state whether liquidity cover is strong or strained. [hold 5s]
N071 | Zero point nine zero, which is strained because any reading below 1.0 means liquid assets cannot fully cover volatile short-term liabilities.
N072 | Question three: which of the following statements is NOT correct regarding the reporting frequency of the Structural Liquidity Statement? A, Part A-one domestic Indian operations are filed fortnightly; B, Part A-two foreign currency Indian operations are filed fortnightly; C, Part B overseas branch operations are filed fortnightly; D, Part A-three combined Indian operations are filed fortnightly. [hold 5s]
N072 + | C is NOT correct, because Part B for overseas branch operations is submitted monthly within fifteen days, not fortnightly.
N072 + | Question four: consider three statements. Statement one: under RBI default rules, ten percent of Savings Bank deposits sit in the 1 to 14 day bucket as volatile. Statement two: eighty-five percent of Current deposits sit in the over 1 to 3 year bucket as core. Statement three: a US dollar maturity deficit may be netted against a rupee surplus in combined Indian operations. Which statements are correct? [hold 6s]
N072 + | Only statements one and two are correct; statement three is false because inter-currency netting of maturity gaps is strictly forbidden. [FACT?]
N072 + | Question five, no options: a bank's Day 1 outflows are 400 crore with a negative mismatch of 16 crore, and Days 2 to 7 outflows are 600 crore with a negative mismatch of 94 crore; type the cumulative 7-day negative mismatch percentage and state whether it breaches RBI's limit. [hold 6s]
N072 + | Eleven percent, breaching the ten percent 2 to 7 day cap by one percentage point, because cumulative negative mismatch of 110 crore divided by cumulative outflows of 1,000 crore equals eleven percent.
N072 + | Question six, branch case: a bank has Net Worth of 500 crore and CRAR of twelve percent, with 1,200 crore in domestic inter-bank borrowings plus 200 crore in collateralised TREPS borrowings; is it within RBI's inter-bank liability cap? [hold 5s]
N072 + | Yes: with CRAR at or above 11.25 percent, the ceiling is 300 percent of Net Worth or 1,500 crore, and TREPS is excluded, leaving 1,200 crore safely inside the cap.
N072 + | Question seven: under RBI structural liquidity guidelines, what is the maximum cumulative negative mismatch allowed in the 15 to 30 day bucket, and which time bucket immediately follows 15 to 30 days on the maturity ladder? [hold 5s]
N072 + | Twenty percent of cumulative cash outflows, and the next time bucket is 31 days to 2 months. [FACT?]
```

## Facts to add

Because `B13b_facts.md` currently contains no fact sheet, add and verify all of the following facts in `B13b_facts.md`:

- Illustrative industry average benchmark for Core Deposits to Total Assets: 50% (higher is safer).
- Definition of Maturity Ladder: time-bucketed cash-flow schedule aligning expected inflows and outflows per bucket to compute net bucket mismatch (inflows minus outflows) and cumulative mismatch.
- Default RBI CASA slotting (in the absence of bank-specific behavioural studies): Savings Bank = 10% volatile (1–14 days), 90% core (over 1–3 years); Current deposits = 15% volatile (1–14 days), 85% core (over 1–3 years).
- Complete 11-bucket RBI Structural Liquidity Statement time-bucket ladder: Day 1, 2–7 days, 8–14 days, 15–30 days, 31 days–2 months, over 2–3 months, over 3–6 months, over 6 months–1 year, over 1–3 years, over 3–5 years, and over 5 years.
- Mismatch limits beyond 30 days: banks establish their own Board-approved internal tolerance limits for buckets beyond 30 days.

## Facts to check

- **SLS Part C (Consolidated) reporting frequency**: `B13b_lines.txt` (N055, N072) states Part C consolidated is filed **quarterly within 21 days**, whereas recall rows 1 and 10 (`hfhyPP-gqeM` at 32:02–32:04) claim both Part B overseas and Part C consolidated are filed **monthly**. Verify against the current RBI Liquidity Risk Management Guidelines / Supervisory Return calendar and align `B13b_facts.md` and `N055` accordingly.
- **Missing line `N067` in `B13b_lines.txt` and `B13b_spoken.txt`**: The original script jumps from `N066h` to `N068` (`Core deposits to total assets.`), leaving `N068` as an orphaned answer to an unstated Question 1 before `N069` (`Question two, no options...`). Resolved in the edits block by converting `N068`–`N072` into the structured Past-exam round.
- **15–30 days vs 15–28 days bucket boundary**: `B13b_lines.txt` (N032) uses `15 to 30 days`, whereas older textbook ALM tables sometimes cite `15 to 28 days` followed by `29 days to 3 months`. Confirm the exact current RBI SLS bucket labels for `B13b_facts.md`.
- **Default CASA volatile bucket presentation**: Recall row 12 (`u-lfPtrtqME` at 27:54) groups the volatile portion (SB 10%, Current 15%) in `1–14 days`; verify whether the current RBI circular splits that 1–14 day volatile share across Day 1, 2–7 days, and 8–14 days or retains the 1–14 day textbook summary.

## Numbers checked

- **Core Deposits to Total Assets example (after N011)**:
  - Pass 1: 600 / 1,000 × 100 = 60% (>= 50%); 420 / 1,000 × 100 = 42% (< 50%).
  - Pass 2: 0.60 × 1,000 = 600; 0.42 × 1,000 = 420. Exact.
- **Maturity ladder quick example (after N028)**:
  - Pass 1: -20 + (-30) = -50 crore.
  - Pass 2: 20 + 30 = 50 crore cumulative negative mismatch. Exact.
- **Default Current Deposit slotting example (after N029)**:
  - Pass 1: 400 × 15% = 60 crore; 400 × 85% = 340 crore.
  - Pass 2: 60 + 340 = 400 crore; 60 / 400 = 0.15; 340 / 400 = 0.85. Exact.
- **Branch Case Study (after N034)**:
  - Day 1: 480 − 500 = −20 crore; 20 / 500 × 100 = 4.0% (check: 0.04 × 500 = 20; 4% <= 5% cap). Exact.
  - Days 2–7: 840 − 1,000 = −160 crore; Cumulative mismatch = −20 + (−160) = −180 crore; Cumulative outflows = 500 + 1,000 = 1,500 crore; 180 / 1,500 × 100 = 12.0% (check: 0.12 × 1,500 = 180; 12% − 10% = 2 percentage point breach). Exact.
  - Days 8–14: 750 − 900 = −150 crore; Standalone bucket % = 150 / 900 × 100 = 16.67% (check: 150 / 9 = 16.6667%); Cumulative mismatch = −180 + (−150) = −330 crore; Cumulative outflows = 1,500 + 900 = 2,400 crore; 330 / 2,400 × 100 = 13.75% (check: 0.1375 × 2,400 = 330; 13.75% <= 15% cap). Exact.
- **Past-exam round Q1 (N068–N069)**:
  - Pass 1: 360 / 800 × 100 = 45% (< 50%).
  - Pass 2: 0.45 × 800 = 360. Exact.
- **Past-exam round Q2 (N070–N071)**:
  - Pass 1: 270 / 300 = 0.90 (< 1.0).
  - Pass 2: 0.90 × 300 = 270. Exact.
- **Past-exam round Q5 (after N072)**:
  - Pass 1: Cumulative mismatch = 16 + 94 = 110 crore; Cumulative outflows = 400 + 600 = 1,000 crore; 110 / 1,000 × 100 = 11% (breaches 10% cap by 1 percentage point).
  - Pass 2: 0.11 × 1,000 = 110; 11% − 10% = 1%. Exact.
- **Past-exam round Q6 (after N072)**:
  - Pass 1: CRAR 12% >= 11.25% → ceiling = 300% × 500 = 1,500 crore; TREPS (200 crore) excluded → counted IBL = 1,200 crore <= 1,500 crore.
  - Pass 2: 500 × 3 = 1,500; 1,500 − 1,200 = 300 crore headroom. Exact.
