repo: CAIIB id: D06 rows: 10 covered_before: 5 partly_before: 5 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED · N022–N024, N091 · Duration Gap formula MDA - W x MDL with W = RSL / RSA is taught and repeated in the closing map.
2. COVERED · N014–N015, N039, N049 · RBI's Duration Gap Analysis for measuring sensitivity of Market Value of Equity to interest rate changes is covered.
3. PARTLY · N003–N005, N022–N029 · D06 covers Duration Gap with W = RSL / RSA and recalls Gap = RSA - RSL, but does not explain using W = Total Liabilities / Total Assets when both RSA/RSL and Total Assets/Total Liabilities appear in a combined case study (note: Gap ratio belongs to D05 and NIM/ROA belong to bank profitability/balance-sheet ratios in Module D).
4. PARTLY · N023–N032, N044–N046 · Formulas for DGAP = DA - (RSL/RSA) x DL, leverage, and Modified Duration of Equity (MDOE) are covered, but the lesson lacks the MDE shorthand and a linked five-mark exam-style case study where the student derives intermediate inputs step by step.
5. COVERED · N014–N053 · Duration Gap Analysis concept, weighting, equity value impact, Pillar Two outlier rule, and limitations are covered.
6. COVERED · N014–N053 · Duration Gap (DGAP) mechanics and worked calculations are covered.
7. PARTLY · N039–N046 · The lesson teaches Delta E = -MDG x RSA x Delta i and MDOE = MDG x (RSA / Equity), but omits the explicit Leverage = Total Assets / Equity phrasing, the equivalent rupee formula Delta Equity = -MDE x Delta r x Equity, and a linked five-mark case study.
8. PARTLY · N022–N024 · The lesson teaches W = RSL / RSA only and omits the textbook/exam variant W = Total Liabilities / Total Assets (DA - DL x (Total Liabilities / Total Assets)).
9. PARTLY · N044–N046 · Multiplying MDOE by a 200 bps shock is shown on Bank A, but the standalone percentage formula % change in MVE = -MDE x Delta i for an arbitrary directly given MDE and non-200-bps shock (such as 150 bps with rounding) is not explicitly taught.
10. COVERED · N014–N015, N039, N049 · RBI's Duration Gap Analysis for Market Value of Equity sensitivity to interest rate changes is covered.

```
N015 + | Keep the split sharp: Traditional Gap Analysis measures short-term Net Interest Income sensitivity, while Duration Gap Analysis measures the sensitivity of Market Value of Equity to interest rate changes. [FACT?]
N015 + | That exact distinction—that RBI recommends Duration Gap Analysis for Market Value of Equity sensitivity—has come up in past exams, including December 2023.
N015 + | Watch how the examiner frames this in statement or NOT questions: they love swapping Net Interest Income and Market Value of Equity between TGA and DGA, so always check which target the question names.
N024 + | Now watch one important textbook and exam variation of that weight W.
N024 + | When a balance-sheet case study gives Total Assets and Total Liabilities instead of—or alongside—RSA and RSL, the standard formula takes W as Total Liabilities divided by Total Assets, so Duration Gap equals DA minus Total Liabilities divided by Total Assets times DL. [FACT?]
N024 + | For example, if Total Assets are 1,500 crore, Total Liabilities are 1,350 crore, DA is 2.0 years, and DL is 1.5 years, then W is 1,350 divided by 1,500, which is 0.90; 0.90 times 1.5 gives 1.35, and 2.0 minus 1.35 leaves a Duration Gap of 0.65 years.
N024 + | Both the Duration Gap formula and its weight W have come up repeatedly in past exams, including across shifts in June 2026.
N024 + | Examiner trap to watch for: in a combined case study that prints both RSA and RSL for earnings gap and Total Assets and Total Liabilities for the full balance sheet, read carefully whether the question's Duration Gap uses RSL over RSA or Total Liabilities over Total Assets, and never drop W altogether.
N046 + | Notice two quick exam shortcuts that save time and match how questions are worded.
N046 + | First, exams often write Modified Duration of Equity simply as MDE, and when Total Assets are given instead of RSA, leverage is written as Total Assets divided by Equity, so MDE equals Duration Gap times Total Assets divided by Equity. [FACT?]
N046 + | Second, once you have MDE—or if the question hands you MDE directly—the percentage change in Market Value of Equity is simply minus MDE times the interest rate change, and the rupee change in equity is minus MDE times the rate change times Equity. [FACT?]
N046 + | For instance, if a bank's MDE is 9.45 and interest rates rise by 150 basis points—which is 1.5 percent—press 9.45 times 1.5 equals 14.175, so equity value drops by 14.18 percent after rounding to two decimal places.
N046 + | Five-mark case studies chaining Duration Gap, leverage, MDE, and both percentage and rupee impact on equity have come up in past exams, including June 2026.
N046 + | Watch three classic exam traps here: converting basis points cleanly so 150 bps is 1.5 percent and not 15 percent, checking the direction of the move so a rate rise with positive gap is a drop while a rate fall is a rise, and keeping crore versus lakh units straight on typed-answer numericals without options.
N053 + | Let's work through a full five-step branch case in today's exam style, where you have to derive the missing intermediate numbers yourself.
N053 + | Take Coastal Bank. Its balance sheet shows Total Assets of 2,500 crore and Total Liabilities of 2,250 crore. Weighted Modified Duration of Assets is 3.40 years, and Weighted Modified Duration of Liabilities is 1.60 years. Interest rates across the curve rise by 150 basis points. Notice Equity is not given directly.
N053 + | Step one: find Net Worth, which is Equity, and find the liability weight W using basic keys. [hold 5s]
N053 + | Press 2,500 minus 2,250 equals 250 crore for Equity. Now press 2,250 divided by 2,500 equals 0.90 for W.
N053 + | Step two: compute Coastal Bank's Duration Gap. [hold 6s]
N053 + | Press 0.90 times 1.60 equals 1.44. Then press 3.40 minus 1.44 equals 1.96 years. If you got 1.80, you forgot to multiply by W.
N053 + | Step three: find the bank's leverage ratio and its Modified Duration of Equity, MDE. [hold 5s]
N053 + | Press 2,500 divided by 250 equals 10 for leverage. Then press 1.96 times 10 equals 19.60 for MDE.
N053 + | Step four: find the percentage change in Market Value of Equity for the 150 basis points rate rise. Remember 150 basis points is 1.5 percent. [hold 5s]
N053 + | Press 19.60 times 1.5 equals 29.40. Because Duration Gap is positive and rates rose, Market Value of Equity drops by 29.40 percent.
N053 + | Step five: calculate the rupee impact on Equity, and cross-check it with the asset formula. [hold 6s]
N053 + | Press 250 times 29.40 percent equals 73.50 crore drop, or minus 73.50 crore. Cross-check: press 1.96 times 2,500 times 1.5 percent equals 73.50 crore. Both routes match to the exact paise.
N053 + | Notice one extra exam angle: at RBI's standard 200 basis points stress shock, 19.60 times 2 gives a 39.20 percent drop, which exceeds the 20 percent Pillar Two outlier trigger, yet it still hits economic value rather than immediate accounting profit.
N089 + | Before we close our mind map, let's run a seven-question past-exam round in mixed formats—including typed-answer numericals, NOT questions, statement checks, and a mini-case.
N089 + | Question one. Under RBI's ALM framework, which method measures the sensitivity of a bank's Market Value of Equity to interest rate changes? [hold 4s]
N089 + | Duration Gap Analysis. Traditional Gap Analysis tracks short-term Net Interest Income, whereas Duration Gap Analysis captures long-term Market Value of Equity.
N089 + | Question two. Which of the following is NOT true about Duration Gap Analysis? One: it captures economic value rather than immediate accounting profit. Two: it weights liability duration by liabilities over assets. Three: it accurately captures convexity and borrower prepayment options. Four: a positive duration gap means equity falls when rates rise. [hold 6s]
N089 + | Statement three is NOT true. Modified Duration holds only for small parallel yield shifts and ignores convexity and embedded prepayment options.
N089 + | Question three, typed-answer numerical with no options. A bank has Total Assets of 4,000 crore, Total Liabilities of 3,600 crore, asset duration 2.50 years, and liability duration 1.20 years. Find its Duration Gap in years. [hold 8s]
N089 + | 1.42 years. Weight W is 3,600 divided by 4,000 equals 0.90, times 1.20 equals 1.08, and 2.50 minus 1.08 equals 1.42 years.
N089 + | Question four, typed-answer numerical with no options. A bank has a Modified Duration of Equity of 8.40, and interest rates jump by 125 basis points. Find the percentage drop in its Market Value of Equity. [hold 6s]
N089 + | 10.50 percent drop. 125 basis points equals 1.25 percent, and 8.40 times 1.25 equals 10.50, with the positive gap and rate jump causing a drop.
N089 + | Question five, mini-case. A bank has Total Assets of 1,600 crore, Total Liabilities of 1,400 crore, and a Duration Gap of 1.50 years. If interest rates fall by 100 basis points, find the rupee change in Equity and its direction. [hold 8s]
N089 + | Plus 24 crore rise. Equity is 1,600 minus 1,400 equals 200 crore, leverage is 1,600 divided by 200 equals 8, MDE is 1.50 times 8 equals 12, and a 1 percent rate fall raises equity by 12 percent of 200 crore, which is 24 crore.
N089 + | Question six, statement check. Consider three statements. One: MCLR has four components including negative carry on CRR. Two: EBLR loans must reset at least once in three months. Three: a bank cannot reduce non-credit EBLR spread components before three years even for customer retention. Which statements are correct? [hold 6s]
N089 + | Only statements one and two are correct. Since October 2025, banks are permitted to reduce other spread components before three years for customer retention.
N089 + | Question seven. Which of the following loans is NOT exempt from benchmark floor lending rules? One: fixed-rate loans with tenor above three years. Two: loans against the customer's own term deposits. Three: floating-rate home loans to retail borrowers. Four: loans to bank staff. [hold 5s]
N089 + | Three, floating-rate home loans to retail borrowers. All floating retail and MSME loans must link to an external benchmark, whereas the other three categories are exempt.
```

## Facts to add

D06_facts.md is currently empty ((no fact sheet found)), so every added fact below has been marked with [FACT?] in the edits and should be added to D06_facts.md:

1. Traditional Gap Analysis (TGA) measures short-term Net Interest Income (NII) sensitivity, whereas Duration Gap Analysis (DGA) measures sensitivity of Market Value of Equity (MVE) to interest rate changes.
2. Standard textbook/exam Duration Gap weight variant: when Total Assets (A) and Total Liabilities (L) are given instead of or alongside RSA and RSL, W = Total Liabilities / Total Assets and DGAP = DA - (L / A) x DL.
3. Equivalent leverage and equity-impact formulas: Leverage = Total Assets / Equity (when Total Assets is used), % change in MVE = -MDE x Delta i, and Delta Equity = -MDE x Delta i x Equity.

## Facts to check

1. **Weight W in DGAP (RSL / RSA vs Total Liabilities / Total Assets)**: Existing script (N022–N024) teaches only W = RSL / RSA (citing RBI DGA), whereas recall Row 8 (DA - DL x (Total Liabilities / Total Assets)) and Row 3 (1,350 / 1,500 = 0.90, yielding DGAP = 0.65 even though RSA = 800 and RSL = 1,000 were also printed) use Total Liabilities / Total Assets. Verify RBI's 2025 ALM Directions wording vs Macmillan BFM textbook convention so both remain aligned without contradiction.
2. **N060 CET1 wording for MCLR 8% net worth weight**: Existing line N060 says "matching the eight percent CET1 requirement". Under RBI Basel III norms, minimum CET1 is 5.5% and CET1 + Capital Conservation Buffer (CCB) is 8.0% (5.5% + 2.5%). Verify whether N060 should be refined to say "CET1 plus Capital Conservation Buffer" in a future fact-cleanup pass.
3. **Row 3 combined case scope**: Row 3 bundles Gap and Gap ratio (D05), D-Gap (D06), and NIM / ROA (Module D profitability ratios). Confirm that Gap ratio (RSA / RSL) and NIM / ROA are already covered in their respective Module D lessons.

## Numbers checked

1. **Inline example after N024 (Row 3 D-Gap check)**:
   - W = 1,350 / 1,500 = 0.90 (check: 0.90 x 1,500 = 1,350).
   - W x DL = 0.90 x 1.5 = 1.35 (check: 1.5 - 0.15 = 1.35).
   - DGAP = 2.0 - 1.35 = 0.65 years (check: 0.65 + 1.35 = 2.0).
2. **Inline example after N046 (Row 9 MDE check)**:
   - 150 bps = 1.5%.
   - % change in MVE = -9.45 x 1.5% = -14.175% -> 14.18% drop (check: 9.45 + 4.725 = 14.175).
3. **Coastal Bank five-step case study (after N053)**:
   - Equity = 2,500 - 2,250 = 250 crore (check: 2,250 + 250 = 2,500).
   - W = 2,250 / 2,500 = 0.90 (check: 0.90 x 2,500 = 2,250).
   - W x DL = 0.90 x 1.60 = 1.44 (check: 1.60 - 0.16 = 1.44).
   - DGAP = 3.40 - 1.44 = 1.96 years (check: 1.96 + 1.44 = 3.40).
   - Leverage = 2,500 / 250 = 10 (check: 250 x 10 = 2,500).
   - MDE = 1.96 x 10 = 19.60 (check: 19.60 / 10 = 1.96).
   - % change in MVE at +150 bps (+1.5%) = -19.60 x 1.5% = -29.40% (check: 19.60 + 9.80 = 29.40).
   - Delta Equity via MDE: -29.40% x 250 = -73.50 crore (check: 0.294 x 250 = 73.50).
   - Delta Equity via DGAP: -1.96 x 2,500 x 1.5% = -4,900 x 0.015 = -73.50 crore (check: 49 + 24.5 = 73.50).
   - Pillar Two 200 bps stress check: 19.60 x 2% = 39.20% drop (> 20% outlier threshold; check: 19.60 x 2 = 39.20).
4. **Past-exam round Q3 (typed-answer DGAP)**:
   - W = 3,600 / 4,000 = 0.90 (check: 0.90 x 4,000 = 3,600).
   - W x DL = 0.90 x 1.20 = 1.08 (check: 1.20 - 0.12 = 1.08).
   - DGAP = 2.50 - 1.08 = 1.42 years (check: 1.42 + 1.08 = 2.50).
5. **Past-exam round Q4 (typed-answer % MVE drop)**:
   - 125 bps = 1.25%.
   - % change in MVE = -8.40 x 1.25% = -10.50% (check: 8.40 + 2.10 = 10.50).
6. **Past-exam round Q5 (mini-case rupee change in Equity)**:
   - Equity = 1,600 - 1,400 = 200 crore (check: 1,400 + 200 = 1,600).
   - Leverage = 1,600 / 200 = 8 (check: 200 x 8 = 1,600).
   - MDE = 1.50 x 8 = 12 (check: 12 / 8 = 1.50).
   - % change in MVE at -100 bps (-1%) = -12 x (-1%) = +12%.
   - Delta Equity via MDE: +12% x 200 = +24 crore (check: 0.12 x 200 = 24).
   - Delta Equity via DGAP: -1.50 x 1,600 x (-1%) = +2,400 x 0.01 = +24 crore (check: 24.00).
7. **Existing script verification (N082–N085)**:
   - 0.92 x 6.20 + 0.08 x 12 = 5.704 + 0.96 = 6.664%.
   - Negative carry at 3% CRR: (3 x 6.664) / 97 = 19.992 / 97 = 0.2061%.
   - 6.664 + 0.2061 + 0.55 + 0.30 = 7.7201% -> 7.72%; + 1.28% = 9.00%. Verified.
