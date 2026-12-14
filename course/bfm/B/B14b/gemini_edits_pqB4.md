repo: CAIIB id: B14b rows: 24 covered_before: 14 partly_before: 7 missing_before: 1 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. MISMAPPED → Basel III Pillar 3 (DF-1 to DF-18 disclosure tables and frequencies belong in Pillar 3).
2. PARTLY (N022 notes asset liquidity; misses residual maturity, OBS basis, and capital-only RSF trap).
3. COVERED (N009 gives ASF divided by RSF formula and 100% minimum threshold).
4. COVERED (N008–N009, N028–N032 cover NSFR ratio; other listed topics belong to separate lessons).
5. COVERED (N008–N016, N022–N032 cover NSFR; other listed topics belong to separate lessons).
6. PARTLY (N028–N032 has brief math; lacks a full multi-step NSFR branch case study).
7. COVERED (N008–N016, N022–N032 cover NSFR; other listed topics belong to separate lessons).
8. MISMAPPED → Basel III Pillar 3 (DF-1 to DF-18 Market Discipline frequencies belong in Pillar 3).
9. COVERED (N008–N016, N022–N032 cover core NSFR concepts, weights, and computation).
10. COVERED (N009, N032 cover NSFR calculation and the 100% regulatory compliance threshold).
11. MISSING (100% RSF factor on loans of one year or more to financial institutions is absent).
12. PARTLY (N007–N009, N059 cover mismatch; misses DTL/NDTL distractor and reducing short-term wholesale reliance).
13. PARTLY (N015–N018 covers 6–12m wholesale at 50%; misses explicit NABARD/FI borrowing 6–12m rule).
14. PARTLY (N028–N032 computes balance-sheet NSFR, but has N029a duplicate, N032 unit slip, no compliance verdict).
15. COVERED (N005, N008 state full form Net Stable Funding Ratio under Basel III).
16. PARTLY (N007–N009 covers stable funding; misses NDTL distractor and reducing short-term wholesale reliance).
17. PARTLY (N015–N018 covers 6–12m wholesale at 50%; misses explicit NABARD/FI 6–12m borrowing example).
18. COVERED (N009, N032, N064 cover direct ASF divided by RSF percentage calculation).
19. COVERED (N009 states NSFR formula ASF divided by RSF and 100% minimum).
20. COVERED (N006, N059 contrast LCR 30-day survival horizon with NSFR one-year funding horizon).
21. COVERED (N009 states NSFR formula ASF divided by RSF and 100% minimum).
22. COVERED (N009 states NSFR formula ASF divided by RSF and 100% minimum).
23. COVERED (N009, N032, N064 cover direct ASF divided by RSF percentage calculation).
24. COVERED (N009, N032, N064 cover direct ASF divided by RSF percentage calculation).

```
N009 + | The goal of NSFR is to maintain a stable funding profile over one year and reduce, not increase, over-reliance on short-term wholesale funding; unlike CRR or SLR, it is never a percentage of DTL or NDTL. [FACT?]
N009 + | The NSFR formula, its 100 percent minimum, and direct ASF-by-RSF calculations have come up repeatedly in past exams, including December 2023, December 2024, and June 2025.
N009 + | Watch for two exam traps here: multi-statement questions flip reduce to increase on wholesale reliance or swap RSF for NDTL, and no-options numericals expect exact rounding to two decimal places.
N016 + | Note an important boundary: borrowings from financial institutions, including refinance institutions like NABARD, SIDBI, or NHB, receive 50 percent ASF when residual maturity is six months to under one year, zero percent under six months, and 100 percent at one year or more. [FACT?]
N016 + | The 50 percent ASF weight on 6-to-12-month borrowings from financial institutions like NABARD has come up in past exams, including December 2024.
N016 + | Examiners plant an eight-month NABARD or inter-bank loan to see if you wrongly apply the under-six-month zero percent rule; always check the residual maturity first.
N022 + | Specifically, RSF is determined by both the liquidity characteristics and the residual maturity of a bank's on-balance-sheet assets and off-balance-sheet exposures, never by regulatory capital alone. [FACT?]
N022 + | In incorrect-statement questions, a classic distractor claims RSF depends solely on capital without looking at asset liquidity or maturity.
N026 + | Also put all loans granted to other financial institutions with residual maturity of one year or more, such as an 18-month inter-bank or NBFC term loan, in the 100 percent RSF bucket because long-term financial-sector lending is treated as illiquid structural exposure. [FACT?]
N026 + | Identifying which assets carry a 100 percent RSF weight, including loans of one year or more to financial institutions, has come up in past exams, including June 2025.
N026 + | Do not confuse a 1-year-plus loan to a financial institution at 100 percent RSF with a 1-year-plus performing loan to a non-financial corporate at 85 percent RSF.
N029a | DELETE
N032 | Required Stable Funding totals ten crore plus three hundred and ninety crore plus two hundred crore plus ten crore, or six hundred and ten crore. Giving an NSFR of one hundred thirty-five point two five percent, which complies with the one hundred percent minimum.
N035b + | Let us now work through a full branch case study in today's exam style, where you derive ASF and RSF from raw balance-sheet lines before checking compliance.
N035b + | Horizon Bank reports 450 crore of regulatory capital over one year, 1,200 crore of less stable retail deposits under one year, a 300 crore 9-month refinance loan from SIDBI, and 250 crore of 3-month inter-bank deposits.
N035b + | On the asset side, it holds 180 crore of total CRR with RBI, 400 crore of unencumbered Level 1 government securities, 1,000 crore of 2-year performing corporate loans at 100 percent risk weight, a 500 crore 18-month loan to an NBFC, and 300 crore of off-balance-sheet trade letters of credit.
N035b + | Step one: compute Horizon Bank's Available Stable Funding in crore. [hold 5s]
N035b + | On your basic calculator, type 1200 multiply 90 percent for 1080, and 300 multiply 50 percent for 150; the 3-month inter-bank deposit gets zero percent; now add 450 plus 1080 plus 150 plus 0 to get 1,680 crore ASF.
N035b + | Step two: compute Horizon Bank's Required Stable Funding in crore, remembering total CRR gets zero percent and the 18-month NBFC loan gets 100 percent. [hold 5s]
N035b + | Type 400 multiply 5 percent for 20, 1000 multiply 85 percent for 850, and 300 multiply 3 percent for 9; add 0 plus 20 plus 850 plus 500 plus 9 to get 1,379 crore RSF.
N035b + | Step three: calculate Horizon Bank's NSFR to two decimal places and state whether it complies. [hold 4s]
N035b + | Type 1680 divide 1379 multiply 100 to get 121.83 percent, which complies with the 100 percent minimum.
N035b + | Step four: suppose Horizon Bank replaces 400 crore of less stable retail deposits with 400 crore of 3-month inter-bank funding; compute the new NSFR and compliance status. [hold 5s]
N035b + | Type 400 multiply 90 percent for 360 lost ASF, subtract 1680 minus 360 to get 1,320 crore new ASF, then type 1320 divide 1379 multiply 100 to get 95.72 percent, which breaches the 100 percent minimum with a 59 crore shortfall.
N062f + | Question one: a bank has four hundred crore in stable retail deposits, one hundred crore in regulatory capital, and four hundred and fifty crore in Required Stable Funding. What is its NSFR? [hold 4s]
N068 + | Before we close Module B, here is a seven-question past-exam round. Question one: which statements about NSFR are incorrect? Statement one: NSFR promotes a stable funding profile over a one-year horizon. Statement two: NSFR is calculated as a percentage of Net Demand and Time Liabilities. Statement three: NSFR encourages banks to increase reliance on short-term wholesale funding. [hold 5s]
N068 + | Statements two and three are incorrect, because NSFR divides ASF by RSF and is designed to reduce, not increase, over-reliance on short-term wholesale funding.
N068 + | Question two: a bank borrows 240 crore from NHB with a residual maturity of seven months. What ASF factor applies, and how much ASF does it contribute? [hold 4s]
N068 + | Fifty percent ASF, contributing 120 crore, because financial-institution borrowings with six to twelve months residual maturity receive a 50 percent weight.
N068 + | Question three: which asset does NOT attract a 100 percent RSF factor: a non-performing loan, bank premises, a 15-month loan to another bank, or a 2-year performing corporate loan at 100 percent risk weight? [hold 4s]
N068 + | The 2-year performing corporate loan, which carries an 85 percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry 100 percent.
N068 + | Question four, no-options numerical: a bank reports Available Stable Funding of 920 crore and Required Stable Funding of 800 crore. Type its NSFR to two decimal places and compliance status. [hold 4s]
N068 + | 115.00 percent, compliant; type 920 divide 800 multiply 100 to get 115 percent, meeting the 100 percent minimum.
N068 + | Question five: which statement about Required Stable Funding is incorrect? A: RSF reflects both liquidity characteristics and residual maturity of assets. B: Off-balance-sheet commitments can carry RSF weights. C: RSF is determined solely by regulatory capital without considering asset liquidity or maturity. [hold 4s]
N068 + | Statement C is incorrect, because RSF depends on the liquidity characteristics and residual maturity of assets and off-balance-sheet exposures, not capital alone.
N068 + | Question six, mini-case: a branch holds 600 crore of stable retail deposits, 140 crore of 10-month corporate funding, and 700 crore of Required Stable Funding. Compute its NSFR to two decimal places. [hold 5s]
N068 + | 91.43 percent, non-compliant; 600 multiply 95 percent is 570, 140 multiply 50 percent is 70, total ASF is 640 crore, and 640 divide 700 multiply 100 equals 91.43 percent.
N068 + | Question seven: which statement is NOT true about Basel Three liquidity returns and NSFR? A: BLR-seven is filed quarterly within 21 days. B: BLR-four defines a significant currency at 5 percent of total liabilities. C: NSFR took effect in India on 1 January 2018 and applies zero percent RSF only to excess CRR. [hold 4s]
N068 + | Statement C is not true, because NSFR took effect in India on 1 October 2021 and assigns zero percent RSF to total CRR, covering both mandatory and excess balances.
```

## Facts to add

1. NSFR's regulatory objective is to maintain a stable funding profile over a one-year horizon and reduce (not increase) over-reliance on short-term wholesale funding; NSFR is ASF/RSF, not a percentage of DTL or NDTL (added after `N009`).
2. Borrowings/funding from financial institutions (including refinance institutions like NABARD, SIDBI, NHB) with residual maturity of 6 months to less than 1 year receive 50% ASF, under 6 months receive 0% ASF, and 1 year or more receive 100% ASF (added after `N016`).
3. RSF is determined by both the liquidity characteristics and the residual maturity of on-balance-sheet assets and off-balance-sheet exposures, not by regulatory capital alone (added after `N022`).
4. All loans granted to other financial institutions with residual maturity of 1 year or more attract a 100% RSF factor under RBI's Basel III NSFR guidelines (added after `N026`).
5. `B14b_facts.md` currently has no fact sheet; populate it with verified RBI Master Direction entries for all NSFR ASF/RSF weights, 1 October 2021 implementation date, and BLR-1 to BLR-7 cycles/deadlines.

## Facts to check

1. `B14b_lines.txt` line `N029a` is an exact duplicate of `N029` (deleted in edits).
2. `B14b_lines.txt` line `N032` had a unit mismatch ("ten rupees plus three hundred and ninety rupees..." instead of "crore"; corrected in edits).
3. `B14b_lines.txt` skips `N063` between `N062f` and `N064`, leaving `N064` as an orphaned answer without Question one (Question one prompt restored after `N062f`).
4. `B14b_recalls.csv` Rows 1 and 8 (`Pcth6tVCd8c`) ask about Basel III Pillar 3 disclosure tables (DF-1 to DF-18) and belong in the Pillar 3 lesson rather than B14b.

## Numbers checked

1. Existing worked example (`N028`–`N032`):
   - Pass 1: ASF = 200(1.00) + 500(0.95) + 300(0.50) + 100(0.00) = 200 + 475 + 150 + 0 = 825 cr; RSF = 100(0.00) + 200(0.05) + 600(0.65) + 200(1.00) + 200(0.05) = 0 + 10 + 390 + 200 + 10 = 610 cr; NSFR = 825 / 610 × 100 = 135.2459% → 135.25%.
   - Pass 2: 610 × 1.3525 = 825.025 (matches 825 within rounding).
2. Existing Question 1 (`N064`):
   - Pass 1: ASF = 400(0.95) + 100 = 380 + 100 = 480 cr; NSFR = 480 / 450 × 100 = 106.6667% → 106.67%.
   - Pass 2: 450 × 1.0667 = 480.015 (matches 480 within rounding).
3. Horizon Bank branch case (after `N035b`):
   - Pass 1: ASF = 450(1.00) + 1200(0.90) + 300(0.50) + 250(0.00) = 450 + 1080 + 150 + 0 = 1,680 cr; RSF = 180(0.00) + 400(0.05) + 1000(0.85) + 500(1.00) + 300(0.03) = 0 + 20 + 850 + 500 + 9 = 1,379 cr; NSFR = 1,680 / 1,379 × 100 = 121.8274% → 121.83% (compliant).
   - Pass 2: 1,379 × 1.2183 = 1,680.0357 (matches 1,680 within rounding).
   - Funding shift Pass 1: Lost ASF = 400 × 0.90 = 360 cr; New ASF = 1,680 − 360 = 1,320 cr; New NSFR = 1,320 / 1,379 × 100 = 95.7215% → 95.72% (non-compliant); Shortfall = 1,379 − 1,320 = 59 cr.
   - Funding shift Pass 2: 1,379 × 0.9572 = 1,319.9788 (matches 1,320 within rounding); 1,320 + 59 = 1,379.
4. Past-exam round Q2 (after `N068`):
   - Pass 1: 240 × 50% = 120 cr. Pass 2: 120 / 0.50 = 240 cr.
5. Past-exam round Q4 (after `N068`):
   - Pass 1: 920 / 800 × 100 = 115.00%. Pass 2: 800 × 1.15 = 920 cr.
6. Past-exam round Q6 (after `N068`):
   - Pass 1: ASF = 600(0.95) + 140(0.50) = 570 + 70 = 640 cr; NSFR = 640 / 700 × 100 = 91.4286% → 91.43% (non-compliant).
   - Pass 2: 700 × 0.9143 = 640.01 (matches 640 within rounding).
7. Recall Row 14 check:
   - Pass 1: ASF = 3,000 + 28,500 + 5,000 = 36,500; RSF = 400 + 32,300 + 2,000 = 34,700; NSFR = 36,500 / 34,700 × 100 = 105.1873% → 105.19%.
   - Pass 2: 34,700 × 1.0519 = 36,500.93 (matches 36,500 within rounding).
8. Recall Rows 18, 23, 24 check:
   - Pass 1: 375 / 325 × 100 = 115.3846% → 115.38%. Pass 2: 325 × 1.1538 = 374.985 (matches 375 within rounding).
