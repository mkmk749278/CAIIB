# ABM Script C05 (r2) — Part 2: Checker Output, Changes, Figure Counts, Verification & Listening Pass

## 1. Automated Script Check (script_check.py)

$ python3 downloads/script_check.py abm_c05/from_gemini_ABM_SCRIPT_C05_r2.md

150 lines, 3558 spoken words, average 24 a line, 0 lines over 60 words

PASS



- **Spoken lines:** 150 (N001–N150)

- **Spoken words:** 3,558 (average 24 words/line; 0 lines over 60 words)

- **Faults:** 0 (PASS)

- **Additional to_gemini.md ban scan:** 0 hits for "Ind AS", "unforgiving", "Trap Number", "Lesson C", "lock in", "Option A/B/C/D", or Schedule III / Guidance Note paragraph or note numbers.

- **Dense-line scan:** 0 spoken lines anywhere in the script contain 4 or more explicit financial/time figures.

## 2. What Changed from r1 to r2

1.  **Pacing rebuilt for the ear (ABM_SCRIPT_RULES.md Pace rules):**

    - Average spoken line trimmed to 24 words with zero lines over 60 words and one new idea per line.

    - Multi-figure tables (Sarang Pumps P&L, Learner Sum 2, Simhapuri Equity & P&L) stand on the board in the cue line while the voice speaks at most 2–3 figures at a time — never 6 figures in one spoken line.

2.  **Red pencil drives the balance sheet lesson:**

    - Vaishali hands Omkar the red pencil; Omkar strikes one line at a time, Vaishali asks why, and then names the banking rule.

    - **Four red-pencil strikes on Sarang Pumps' balance sheet:**

      1.  Strike 1 (N022–N024): Goodwill ₹120 lakh (intangible, zero distress value).

      2.  Strike 2 (N025–N029): Preliminary Expenses ₹30 lakh (fictitious, past cost) → **TNW = ₹650 lakh**.

      3.  Strike 3 (N045–N049): Overdue debtors past 6 months ₹60 lakh removed from Current Assets → **Adjusted CA = ₹440 lakh**.

      4.  Strike 4 (N051–N058): Term-loan instalments due within 12 months ₹80 lakh moved into Current Liabilities → **Adjusted CL = ₹320 lakh**, **Adjusted NWC = ₹120 lakh** (down from ₹260 lakh; NWC Ratio 27.27%).

    - Revaluation Reserve exclusion, Quasi-Equity subordination letter rule, Supplier Advance vs Capital Advance, Deferred Tax (always Non-Current), and Contingent Liabilities (in notes) arise organically from Tejal's questions at the desk rather than as a lecture dump.

3.  **Plain definition of "current" first:**

    - Opened Chapter 1 (N010) with one plain sentence — *"current simply means something that comes back as cash, or must be paid, within a year"* — before introducing Schedule Three of the Companies Act, 2013 and the operating cycle rule.

4.  **Removed all banned wording and legal/note citations from voice:**

    - Dropped all Schedule III / Guidance Note note numbers and paragraph numbers from spoken lines (retained in Part 2 sources below).

    - Dropped "Trap Number One", "Ind AS one", "Lesson C zero four", "lock in", and "unforgiving".

    - Wrote all abbreviations plain (TNW, NWC, EBITDA, EBIT, PBT, PAT), each explained once in simple words on first use.

5.  **Reduced learner practice from three sums to exactly TWO:**

    - Kept **Learner Sum 1** (NWC & hidden ₹50,000 instalment: Reported ₹2L / 40% → Adjusted ₹1.5L / 30%, verified two ways) and **Learner Sum 2** (P&L waterfall with ₹60L one-off land sale gain: Core EBITDA ₹210L, Core PAT ₹90L, Core Cash Accruals ₹140L, verified top-down and from Reported PAT).

    - Removed the redundant standalone TNW learner sum (TNW is worked live on Sarang Pumps in Chapter 2 and tested with the Quasi-Equity twist in Case Q1).

6.  **Pennar Mercantile Bank, Nellore case study revised:**

    - Removed all spoken multiple-choice options (Option A/B/C/D): every question now asks cleanly, pauses (H: 7–10 s), states the answer, and explains the wrong road (using "The near miss is" once, and varied wording on the other four).

    - **Replaced Case Q1** with the requested **promoter's unsecured loan question (with and without subordination letter)**: Venkatesh's ₹100L unsecured promoter loan lifts Simhapuri's base TNW of ₹750L to **₹850L** with a signed non-withdrawal/subordination letter (Quasi-Equity), or leaves it at **₹750L** without the letter (ordinary outside liability).

    - Verified zero repetition across chapter checks, case questions, and the 5-question Quick-Fire round.

7.  **Chain preserved without lesson numbers in voice:**

    - Opened (N003–N004) by answering C04b's homework (accountant's historical compliance view vs banker's repayment-safety view) inside the Kolhapur scene.

    - Closed (N149) with the exact C05 homework question (₹1.50 crore PAT yet bounced EMI cheque — how Cash Flow and Funds Flow statements reveal where the cash went), followed by a fresh closing line (N150) not used in greetings.md.

## 3. Figure Count per Chapter Outside Sums

Counts below measure explicit financial/time figures spoken aloud (excluding ordinal words like "first/second/four strikes") in every non-sum chapter, alongside the two Learner Sums and the Case Study for completeness:

| **Section**                                                       | **Type**                               | **Spoken Lines** | **Explicit Spoken Figures** | **Notes**                                                                                                  |
|-------------------------------------------------------------------|----------------------------------------|------------------|-----------------------------|------------------------------------------------------------------------------------------------------------|
| Opening — The Red Pencil on the Kolhapur Desk (N001–N009)         | Non-sum                                | 9                | 3                           | 3 months, ₹14.40 crore total                                                                               |
| Chapter 1 — What Current Really Means (N010–N019)                 | Non-sum                                | 10               | 4                           | 60 days, 12 months, ₹790L net fixed assets, 5-year term loan                                               |
| Chapter 2 — Strikes One and Two: Real Owner's Skin (N020–N040)    | Non-sum (Sarang Pumps TNW walkthrough) | 21               | 10                          | ₹500L, ₹300L, ₹800L, ₹120L, ₹30L, ₹150L, ₹650L, ₹40L reval example & check                                 |
| Chapter 3 — Strikes Three and Four: Working Capital (N041–N066)   | Non-sum (Sarang Pumps NWC walkthrough) | 26               | 25                          | ₹500L/₹240L/₹260L, ₹60L (9m), ₹440L, ₹400L (5-yr)/₹80L (12m), ₹320L, ₹120L, 27.27%, ₹10L vs ₹15L check     |
| Chapter 4 — The Profit Sheet: From Sales to Real Cash (N076–N096) | Non-sum (Sarang Pumps P&L walkthrough) | 21               | 19                          | Full Sarang Pumps P&L ladder ₹2,000L down to PAT ₹150L & Cash Accruals ₹230L, plus ₹100L land-sale example |
| Quick-Fire Past-Exam Round (N135–N145)                            | Non-sum                                | 11               | 4                           | 18 months, 15 months, 10 years                                                                             |
| Closing Recall and Next Step (N146–N150)                          | Non-sum                                | 5                | 3                           | 6 months, 12 months, ₹1.50 crore homework                                                                  |
| *Learner Sum 1 (N067–N075)*                                       | *Learner Sum*                          | *9*              | *12*                        | *Two-part NWC & hidden instalment sum*                                                                     |
| *Learner Sum 2 (N097–N107)*                                       | *Learner Sum*                          | *11*             | *17*                        | *6-line P&L table on board; voice speaks ≤3 figures/line*                                                  |
| *Case Study — Pennar Mercantile Bank (N108–N134)*                 | *5-Mark Case*                          | *27*             | *34*                        | *Board carries breakdowns; voice speaks ≤3 figures/line*                                                   |

- **Total explicit figures in non-sum chapters:** 68 across 103 spoken lines (~0.66 figures per line; max 3 figures in any single spoken line).

## 4. Arithmetic & New Case Question Double-Check

1.  **Sarang Pumps (story_C.md standard set — all figures retained):**

    - Balance Sheet Total: 500 + 300 + 400 + 240 = ₹1,440L | 790 + 120 + 30 + 500 = ₹1,440L.

    - TNW: 500 + 300 − (120 + 30) = ₹650L.

    - Adjusted CA: 500 − 60 = ₹440L | Adjusted CL: 240 + 80 = ₹320L | Adjusted NWC: 440 − 320 = ₹120L (down ₹140L from reported ₹260L) | NWC Ratio: 120 ÷ 440 × 100 = 27.27%.

    - P&L: 2,000 − 1,400 = 600 (GP) − 250 = 350 (EBITDA) − 80 = 270 (EBIT) − 70 = 200 (PBT) − 50 = 150 (PAT); Cash Accruals: 150 + 80 = ₹230L.

2.  **Learner Sum 1:**

    - Reported NWC: 5 − 3 = ₹2.0L; Reported NWC Ratio: 2 ÷ 5 × 100 = 40%.

    - Adjusted CL: 3.0 + 0.5 = ₹3.5L; Adjusted NWC: 5.0 − 3.5 = ₹1.5L; Adjusted NWC Ratio: 1.5 ÷ 5 × 100 = 30% (Shortcut check: 1 − 3.5/5 = 0.30 = 30%).

3.  **Learner Sum 2:**

    - Core EBITDA: 1,000 − 650 − 140 = ₹210L.

    - Core PAT: 210 − 50 − 40 − 30 = ₹90L (excludes ₹60L one-off land sale).

    - Core Cash Accruals: 90 + 50 = ₹140L (Check from Reported PAT ₹150L: 150 − 60 + 50 = ₹140L).

4.  **New Case Study Q1 (Promoter's Unsecured Loan — Simhapuri Auto Forgings Pvt Ltd):**

    - Base TNW: 600 (Paid-up) + 280 (Free Reserves) − 110 (Goodwill) − 20 (Preliminary Expenses) = ₹750L (Revaluation Reserve ₹90L excluded).

    - Promoter's Unsecured Loan: ₹100L.

    - **With signed subordination / non-withdrawal letter:** Treated as Quasi-Equity → Adjusted TNW = 750 + 100 = ₹850L.

    - **Without signed subordination letter:** Remains an ordinary outside liability → Adjusted TNW = ₹750L.

5.  **Case Study Q2–Q5:**

    - Q2 Adjusted NWC: (460 − 60) − (220 + 50) = 400 − 270 = ₹130L (down ₹110L from reported ₹240L).

    - Q3 DTL ₹45L: Strictly Non-Current Liability under Schedule III.

    - Q4 Core EBITDA: 1,800 − 1,260 − 220 = ₹320L (excludes ₹70L warehouse sale gain).

    - Q5 Core Cash Accruals: Core PAT 320 − (60 + 50 + 40) = ₹170L + Depreciation ₹60L = ₹230L.

## 5. Verified Sources (Carried Forward from r1)

All statutory and accounting rules in r2 are unchanged from r1 and remain grounded in the three primary sources opened and verified in from_gemini_ABM_SCRIPT_C05_r1_part2.md:

1.  **MCA Notification G.S.R. 404(E) (6 April 2016), Schedule III to the Companies Act, 2013** — https://live.icai.org/bos/vcc-2nd-batch-recorded-lectures/pdf/4.%20Ind%20AS%20Compliant%20Sch%20III%20notification%20for%20companies.pdf (opened: yes in r1) — Current Asset/Liability 12-month & operating-cycle rules, Current Maturities of Long-Term Debt under Current Liabilities, Contingent Liabilities in Notes, Revenue from Operations vs Other Income.

2.  **ICAI Guidance Note on Division II – Ind AS Schedule III (Revised July 2019)** — https://live.icai.org/bos/vcc-2nd-batch-recorded-lectures/pdf/6.%20ICAI%20Guidance%20Note%20on%20Division%20II-%20Ind%20AS%20Schedule%20III_Revised.pdf (opened: yes in r1) — EBITDA as performance measure, Deferred Tax Assets/Liabilities strictly Non-Current, Capital Advances as Non-Current Assets, Profit on sale of fixed assets under Other Income.

3.  **ICAI Study Material, Chapter 9: Accounts of Companies** — https://resource.cdn.icai.org/77892bos62598-cp9.pdf (opened: yes in r1) — Companies Act, 2013 Section 2(57) Net Worth excluding Revaluation Reserve, write-back of depreciation, and amalgamation reserves.

## 6. Blind Listening Pass (Spoken Lines Only — Tired Counter Clerk Test)

Read all 150 spoken lines aloud end-to-end without looking at the visual cues:

1.  **Caught & fixed on Draft 1 (N099, N105, N108, N113, N115, N121, N125):** Seven lines in Learner Sum 2 and the Nellore case study packed 4 to 6 figures into a single spoken sentence, forcing the listener to hold too many numbers in working memory. **Fix:** Moved the full equity breakdown of Simhapuri onto the board (N110) so voice announces only the ₹90L exclusion and ₹750L base TNW, and split every multi-figure case setup and calculation into two short lines of 1–3 figures each.

2.  **Caught & fixed on Draft 2 (N130):** Line N130 still carried 4 figures (three hundred twenty lakh, sixty, fifty, forty) even though N128 had just stated three hundred twenty lakh. **Fix:** Trimmed the repeated three hundred twenty lakh from N130 so the line states only the three charges (sixty, fifty, forty).

3.  **Caught & fixed on Draft 1 (Sarang Pumps completeness):** Net fixed assets (₹790 lakh) from story_C.md was initially absent from voice. **Fix:** Wove seven hundred ninety lakh rupees in net fixed assets naturally into N016 as the concrete example of a non-current asset.

4.  **Final ear test:** Every concept enters through Omkar, Vaishali, or Tejal at the Kolhapur desk; every red-pencil strike explains *why* before naming the rule; no line exceeds 3 figures or 60 words; every acronym (TNW, NWC, EBITDA, EBIT, PBT, PAT) is spoken naturally and explained once in plain words.

    - **Clarity:** 9 / 10

    - **Flow:** 9 / 10

    - **Exam readiness:** 9 / 10

## 7. What I Am Unsure Of

Nothing open — all Sarang Pumps figures match story_C.md, all legal/accounting rules match the verified MCA/ICAI primary sources, and script_check.py printed PASS with 0 long-line hints.
