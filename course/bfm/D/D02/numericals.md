# D02 · Numericals (c2, 2026-12-07)
All names, amounts, rates and dates are illustrative (South Bank, Guntur branch). Every sum is solved two ways: (1) day counts or ratios as key presses on the IIBF basic calculator (+ − × ÷ % √, 12 digits); (2) exact calendar arithmetic or a rupee threshold comparison (checked in Python `datetime` / `Decimal`). Both match in every case.

Rules applied:
- Day-end tagging by exact continuous days overdue: SMA-0 up to 30 days (not for CC / OD), SMA-1 more than 30 up to 60, SMA-2 more than 60 up to 90, NPA beyond 90 [F16, F17, F19] (IRACP Directions 2025 paras 30–31, Illustration I; Resolution Directions para 15).
- Erosion jumps, only for an account already NPA: realisable value < 50 % of the last assessed value → straightaway doubtful; realisable value < 10 % of the outstanding → straightaway loss [F35, F36, F36a] (IRACP paras 67–68).
- Ageing: sub-standard while NPA ≤ 12 months; then doubtful, D1 for its first year in doubtful [F32, F33].

## Sum 0 · Warm-up: D01b homework, the three-way split (N002–N004)
Data: deposit 6.00 %; loan 9.80 %; 3-year FTP 7.00 %; 5-year FTP 7.50 %.

| Slice | Keys | Result |
|---|---|---|
| Deposit unit | 7 − 6 = | 1.00 % |
| Lending unit | 9.8 − 7.5 = | 2.30 % |
| Treasury | 7.5 − 7 = | 0.50 % |
| Total | 1 + 2.3 + 0.5 = | 3.80 % |

Check (method 2): 9.8 − 6 = 3.8 % = the whole margin ✓.

## Sum 1 · RBI's day-end example: due 31 March (N046–N051)
Data: EMI due 31 March, unpaid at day-end. April 30 days, May 31, June 30.

- Method 1 (keys): 30 days in April → 30 Apr (SMA-1). 30 + 30 = 60; May has 31, so 30 May (SMA-2). 60 + 30 = 90; 31 − 30 = 1 day left in May, 30 − 1 = 29 → 29 Jun (NPA).
- Method 2 (calendar): 31 Mar + 30 / 60 / 90 days = 30 Apr / 30 May / 29 Jun ✓ (= RBI Illustration I).
- Usual wrong answer: 30 June ("three months"), which is 91 days.

## Sum 2 · Your turn: due 30 June (N052–N053; practice Q2)
- Method 1: July has 31 days; 30 days after 30 June = 30 Jul (SMA-1). SMA-2: 31 − 30 = 1 day left in July + 29 in August → 29 Aug. NPA: 31 − 29 = 2 left in August + 28 in September → 28 Sep.
- Method 2: 30 Jun + 30 / 60 / 90 = 30 Jul / 29 Aug / 28 Sep ✓.

## Sum 3 · Homework: due 31 May (N124; D03's warm-up answers it)
- Method 1: June has 30 days → 30 Jun (SMA-1). 30 + 30 = 60; July has 31 → 30 Jul (SMA-2). 60 + 30 = 90; 31 − 30 = 1 left in July + 29 in August → 29 Aug (NPA).
- Method 2: 31 May + 30 / 60 / 90 = 30 Jun / 30 Jul / 29 Aug ✓.

## Sum 4 · Worked erosion check (N104–N107)
Data: a sub-standard NPA, outstanding ₹100 lakh; security last assessed ₹80 lakh; fresh realisable value ₹35 lakh.

- Method 1 (keys): 35 ÷ 80 = 0.4375 → 43.75 % < 50 % → straightaway doubtful. 35 ÷ 100 = 0.35 → 35 % ≥ 10 % → not loss.
- Method 2 (thresholds): 80 × 50 % = 40; 35 < 40 → doubtful. 100 × 10 % = 10; 35 ≥ 10 → not loss ✓.
- Usual wrong answer: dividing ₹35 lakh by the outstanding (₹100 lakh) for the 50 % test (35 % → "doubtful" for the wrong reason, or a wrong "not eroded" when the numbers differ).
- Condition: the account is already NPA; a standard account is not moved by this test [F36a].

## Sum 5 · Your turn: severe erosion (N108–N109)
Data: a sub-standard NPA, outstanding ₹50 lakh; last assessed ₹40 lakh; now ₹4 lakh.

- Method 1: 4 ÷ 50 = 0.08 → 8 % < 10 % → straightaway loss. (The 50 % test also fails: 4 ÷ 40 = 0.1 → 10 % < 50 %; the loss test overrides.)
- Method 2: 50 × 10 % = 5; 4 < 5 → loss ✓.

## Sum 6 · Opening case on 31 March 2026 (N011–N013, N068, N074, N083, N085)
February 2026 has 28 days.

| Account | Start | Method 1 (keys) | Method 2 (calendar) | Status |
|---|---|---|---|---|
| Krishna Hardware, cash credit (limit ₹20 L, DP ₹18 L, balance ₹19 L) | excess over the lower figure (₹18 L) from 20 Dec 2025 | 11 + 31 + 28 + 31 = 101 | 31 Mar 2026 − 20 Dec 2025 = 101 days | NPA (out of order, test 1) [F24] |
| Mr. Ravi, credit card | payment due date 15 Dec 2025 | 16 + 31 + 28 + 31 = 106 | 31 Mar 2026 − 15 Dec 2025 = 106 days | NPA [F29] |
| Subba Rao, sugarcane (season 18 months) | due 31 Aug 2025 | 30 + 31 + 30 + 31 + 31 + 28 + 31 = 212 days ≈ 7 months | 212 days, less than one 18-month season | Standard [F22] |

## Sum 7 · When the cane loan would turn NPA (N068a)
- A long-duration crop loan is NPA when overdue for one crop season. With an 18-month season (illustrative; the SLBC fixes it), unpaid since 31 Aug 2025: 31 Aug 2025 + 18 months → end of February 2027. Method 2: 2025 + 1 year = Aug 2026; + 6 months = Feb 2027 ✓. The exact day follows the SLBC's season dates; the script states it as "eighteen months after thirty-first August".

## Sum 8 · Ad hoc limit unreviewed (N090–N091)
- Method 1: sanctioned 1 Oct; days to 10 Apr: 30 (rest of Oct) + 30 + 31 + 31 + 28 + 31 + 10 = 191 > 180 → NPA.
- Method 2: 10 Apr 2026 − 1 Oct 2025 = 191 days ✓.

## Sum 9 · Ageing by dates (N099a–N099c, N113–N114)
- NPA on 31 Mar 2025. On 31 Dec 2025: 275 days ≈ 9 months ≤ 12 → sub-standard. Sub-standard up to 31 Mar 2026 (12 months); doubtful from then; D1 for its first year in doubtful (to 31 Mar 2027). On 30 Apr 2026: doubtful, D1.
- Method 2: 31 Dec 2025 − 31 Mar 2025 = 275 days < 365 ✓; 30 Apr 2026 is after 31 Mar 2026 and before 31 Mar 2027 → D1 ✓.
- Fourteen months as NPA (N113): 12 months sub-standard + 2 months doubtful → D1 ✓.
