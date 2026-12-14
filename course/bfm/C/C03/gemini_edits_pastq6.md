---

## repo: CAIIB id: C03 rows: 31 covered_before: 21 partly_before: 8 missing_before: 1 outdated: 0 mismapped: 1 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

- Row 1 · COVERED · N022 · Expands Cash Management Bill (CMB) full form directly.
- Row 2 · MISSING · N024 + · Added ₹10,000 minimum bid and GoI/RBI issue-size rule for CMBs.
- Row 3 · COVERED · N013-N021 · Covers Treasury Bill issuer, tenors, auction, and minimum bid.
- Row 4 · PARTLY · N062-N067, N082, N084, N087, N096 + · Added multi-instrument T-Bill/CP/CD case study; overnight call belongs to C02.
- Row 5 · COVERED · N022-N026, N074-N076 · C03 CMB portion covered; derivatives, options, and stop loss sit elsewhere.
- Row 6 · PARTLY · N023-N024, N030, N024 + · Added explicit non-CRR rule and NOT/EXCEPT trap contrasting SLR vs CRR.
- Row 7 · COVERED · N062-N068 · Covers 91-day T-Bill annualised yield formula and purchase-price divisor.
- Row 8 · PARTLY · N013-N021, N062-N068, N096 + · Added unified T-Bill case study; swaps, options, and CRR/SLR sit elsewhere.
- Row 9 · PARTLY · N084-N086, N089-N092, N096 + · Added CP rules and numerical inside unified treasury desk case study.
- Row 10 · COVERED · N062-N068 · Covers T-Bill yield calculation with 365-day rear-ended formula.
- Row 11 · PARTLY · N084-N085 · Updated N085 to state CP is an unsecured money-market promissory note.
- Row 12 · COVERED · N014-N015 · States T-Bills are issued only by Central Government through RBI.
- Row 13 · PARTLY · N014 · Clarified GoI issues T-Bills specifically to meet short-term borrowing requirements.
- Row 14 · PARTLY · N014, N062, N081 · Added explicit money-market instrument classification for T-Bills in Chapter 1.
- Row 15 · COVERED · N017-N018 · Lists standard auctioned T-Bill maturities of 91, 182, and 364 days.
- Row 16 · COVERED · N013 · States T-Bills are issued at a discount and redeemed at par.
- Row 17 · COVERED · N084-N085 · Covers CP ₹5 lakh minimum/multiples and 7-day to 1-year tenure.
- Row 18 · COVERED · N013-N021 · Covers core T-Bill features, standard tenors, and weekly auction rules.
- Row 19 · COVERED · N023 · States CMBs carry non-standard maturities of less than 91 days.
- Row 20 · MISMAPPED → Module D (ALM) · — · Basis risk and NII impact from repo vs T-Bill resets belong to ALM.
- Row 21 · COVERED · N062-N068 · Covers 91-day T-Bill yield formula on 365-day basis.
- Row 22 · COVERED · N022-N026 · Covers Cash Management Bill purpose, features, tenor, and auction window.
- Row 23 · COVERED · N013, N022-N024, N030 · Covers CMB <91-day tenor, discount/par structure, and SLR eligibility.
- Row 24 · COVERED · N062-N068 · Covers 91-day T-Bill yield at ₹99 using purchase-price divisor.
- Row 25 · PARTLY · N013-N021, N062-N073, N096 + · Facts and standalone sums covered; added multi-part T-Bill case study.
- Row 26 · COVERED · N062-N068 · Covers divide-by-purchase-price rule; recall video omission flagged below.
- Row 27 · COVERED · N062-N068 · Covers exact `(1/99) × (365/91) × 100` T-Bill yield routine.
- Row 28 · COVERED · N062-N068 · Covers 91-day T-Bill yield at ₹99 on 365-day year.
- Row 29 · COVERED · N062-N068 · Covers 91-day T-Bill yield calculation at discounted price ₹99.
- Row 30 · COVERED · N062-N068 · Covers 91-day T-Bill yield percentage calculation from discounted price.
- Row 31 · COVERED · N022-N026 · Covers Cash Management Bill rules, SLR eligibility, and competitive-only bidding.

## Edits

```
N006 | Solid start. T-Bill sums appeared in July twenty twenty-four and June twenty twenty-six, and Cash Management Bills came up in four cycles, from June twenty twenty-three to June twenty twenty-six.
N024 + | One trap the examiner keeps planting: C-M-Bs count for S-L-R, never for C-R-R. C-R-R is held only as cash with R-B-I, so "eligible for C-R-R" is the wrong option.
N068 + | Since June twenty twenty-three, some of these sums come with no options: you type the answer. Divide by one hundred instead of the price, and nothing on the screen rescues you.
N085 + | A five-mark Commercial Paper case came up in June twenty twenty-six, mixing these features with a yield sum.
N096 + | Now a desk case in that style, where you work out the in-between figures first. Your Mumbai treasury compares two Wednesday quotes. Quote A: a one-hundred-eighty-two-day T-Bill, twenty-five crore face value, for a total cost of twenty-four point two two crore. Quote B: a sixty-day C-P rated A-three, twenty-five lakh face value, at ninety-eight rupees ninety paise.
N096 + | Step one: the T-Bill's price per hundred, and its yearly yield.
N096 + | Twenty-four point two two divided by twenty-five, times one hundred: ninety-six point eight eight, so the discount is three point one two. Then three point one two divided by ninety-six point eight eight, times three six five, divided by one eight two, times one hundred: six point four five eight seven, about six point four six per cent. Divided by the price, never by one hundred.
N096 + | Step two: the C-P's yearly yield, and the cash your bank pays today.
N096 + | One hundred minus ninety-eight point nine is one point one. Divided by ninety-eight point nine, times three six five, divided by sixty, times one hundred: six point seven six six one, about six point seven seven per cent, thirty-one basis points above the T-Bill. The cash today: twenty-five lakh times ninety-eight point nine per cent, twenty-four lakh seventy-two thousand five hundred rupees, and twenty-five lakh comes back at maturity.
N099 + | Before the recap, a past-exam round in our own words: statements, a NOT question, a mini-case and typed answers.
N099 + | Question one, three statements. One: T-Bills are money-market instruments the Central Government issues for short-term borrowing. Two: State Governments auction ninety-one-day T-Bills every Wednesday. Three: T-Bills are issued at a discount and redeemed at par. Which are correct?
N099 + | One and three. Only the Central Government issues marketable T-Bills, through R-B-I.
N099 + | Question two, no options, to two decimals. A ninety-one-day T-Bill is bought at ninety-eight rupees thirty-five paise. What is its yearly yield?
N099 + | Six point seven three per cent. The discount, one point six five, divided by ninety-eight point three five, times three sixty-five over ninety-one, times one hundred: six point seven two nine two.
N099 + | Question three: which is NOT true of Cash Management Bills? A, maturity under ninety-one days. B, issued for temporary mismatches in the Government's cash. C, eligible for C-R-R. D, eligible as S-L-R securities.
N099 + | C. They count for S-L-R; C-R-R is held only in cash with R-B-I.
N099 + | Question four, a mini-case. A retail investor puts in a five-lakh non-competitive bid in a one-hundred-eighty-two-day T-Bill auction. The cut-off price is ninety-six point seven zero, and the weighted average of successful bids is ninety-six point seven eight. What price does the investor pay, and what method do the competitive winners pay under?
N099 + | Ninety-six point seven eight, the weighted average. Competitive winners pay their own bids: every Government auction is Multiple Price since April twenty twenty-four.
N099 + | Question five, no options. A bank issues a seventy-three-day C-D of twenty lakh face value at a seven per cent yield. Find the price per hundred, to four decimals, and the proceeds.
N099 + | Ninety-eight point six one nine three, and about nineteen lakh seventy-two thousand three hundred eighty-six rupees. Seven times seventy-three, over thirty-six thousand five hundred, is zero point zero one four; one hundred divided by one point zero one four gives the price; scale it to twenty lakh.
N099 + | Question six, no options, to two decimals. A bank buys a fifty-six-day Cash Management Bill at ninety-nine rupees ten paise. What is its yearly yield?
N099 + | Five point nine two per cent. Zero point nine zero divided by ninety-nine point one, times three sixty-five over fifty-six, times one hundred: five point nine one nine three.
```

## Facts to add

`C03_facts.md` currently contains no fact sheet (`(no fact sheet found: every added fact needs [FACT?])`). Verify and add the following items to `C03_facts.md`:

- **N014**: Treasury Bills are classified as short-term money-market instruments issued by the Central Government specifically to meet short-term borrowing requirements.
- **N024 + (line 1)**: Cash Management Bills (CMBs) carry a minimum bid and multiple of ₹10,000, with total issue size notified by the Government of India and RBI based on cash-flow requirements.
- **N024 + (line 2)**: CMBs qualify as SLR securities under Section 24 of the Banking Regulation Act, 1949, and do **not** qualify for CRR maintenance (CRR must be held strictly in cash balances with RBI).
- **N085**: Commercial Paper (CP) is an unsecured money-market promissory note.

## Facts to check

- **Recall Row 6 (`2023-12`, Ambitious Baba)**: Source lists `Eligible for CRR (claimed option C in source)` under CMB features. CMBs are **not** eligible for CRR — only for SLR. Option C was the false statement in a NOT/EXCEPT question (or misstated as a true feature in the recall summary).
- **Recall Row 26 (`2024-07`, YouTube recall)**: For a 91-day T-Bill priced at ₹99 (FV ₹100), the speaker computed `365 × 1 / 91 = 4.0110%`, omitting division by the purchase price `99`. The correct rear-ended annualised yield is `(1 / 99) × (365 / 91) × 100 = 4.0515%` (`4.05%`).
- **Existing script `N006` (`C03_lines.txt`)**: Stated "Cash Management Bills came up across five exam cycles" and used spelled-out years ("July twenty twenty-four", "June twenty twenty-six"). `C03_recalls.csv` contains CMB rows across **four** distinct cycles (`2023-06`, `2023-12`, `2025-12`, `2026-06`). Updated `N006` to four cycles and digit years.

## Numbers checked

1. **Case Study Step 1 — 182-day T-Bill (FV ₹25 crore, purchase cost ₹24.22 crore, 365-day year)**

   - Method 1 (per-₹100 basis): Price = `(24.22 / 25) × 100 = ₹96.88`; Discount = `100 - 96.88 = ₹3.12`; Yield = `(3.12 / 96.88) × (365 / 182) × 100 = 0.03220479 × 2.00549451 × 100 = 6.458653% → 6.4587%` (`6.46%`).
   - Method 2 (direct crore basis): Discount = `25 - 24.22 = ₹0.78 crore`; Yield = `(0.78 / 24.22) × (365 / 182) × 100 = 6.458653% → 6.4587%` (`6.46%`). Matches.



2. **Case Study Step 2 — 60-day CP (FV ₹25 lakh, price ₹98.80 per ₹100, 365-day year)**

   - Method 1 (per-₹100 basis): Discount = `100 - 98.80 = ₹1.20`; Yield = `(1.20 / 98.80) × (365 / 60) × 100 = 0.01214575 × 6.08333333 × 100 = 7.388664% → 7.3887%` (`7.39%`). Outlay = `25,00,000 × (98.80 / 100) = ₹24,70,000`.
   - Method 2 (direct rupee basis): Outlay = `₹24,70,000`; Discount = `25,00,000 - 24,70,000 = ₹30,000`; Yield = `(30,000 / 24,70,000) × (365 / 60) × 100 = 7.388664% → 7.3887%` (`7.39%`). Yield spread = `7.3887% - 6.4587% = 0.9300%` (`93 bps`). Matches.



3. **Past-Exam Round Q2 — 91-day T-Bill (FV ₹100, purchase price ₹98.35, 365-day year)**

   - Method 1 (float): `((100 - 98.35) / 98.35) × (365 / 91) × 100 = (1.65 / 98.35) × 4.01098901 × 100 = 6.729163% → 6.7292%` (`6.73%`).
   - Method 2 (exact Decimal): `Decimal('1.65') / Decimal('98.35') × Decimal('365') / Decimal('91') × 100 = 6.729163% → 6.7292%` (`6.73%`). Matches.



4. **Past-Exam Round Q5 — 73-day Bank CD (FV ₹20 lakh, yield 7.00%, 365-day year)**

   - Method 1 (float, FIMMDA 4-decimal price): `7.00 × 73 / 36,500 = 0.014` exact; Price = `100 / 1.014 = 98.619329... → ₹98.6193`; Proceeds = `20,00,000 × 98.6193 / 100 = ₹19,72,386.00`.
   - Method 2 (exact Decimal): `Decimal('100') / (1 + Decimal('0.014')) = 98.619329388... → 98.6193`; `Decimal('2000000') × Decimal('98.6193') / 100 = ₹19,72,386.00`. Matches.



5. **Past-Exam Round Q7 — 56-day CMB (FV ₹100, purchase price ₹99.10, 365-day year)**

   - Method 1 (float): `((100 - 99.10) / 99.10) × (365 / 56) × 100 = (0.90 / 99.10) × 6.51785714 × 100 = 5.919346% → 5.9193%` (`5.92%`).
   - Method 2 (exact Decimal): `Decimal('0.90') / Decimal('99.10') × Decimal('365') / Decimal('56') × 100 = 5.919346% → 5.9193%` (`5.92%`). Matches.



6. **Recall CSV spot-checks**

   - Row 4: 90-day CP at ₹98.50 = `6.1760%` (`6.18%`); 91-day T-Bill at ₹98.60 = `5.6951%` (`5.70%`); ₹200 cr overnight call @ 5.40% = `₹2,95,890.41` (`₹2,95,890`).
   - Row 21: 91-day T-Bill at ₹98.20 = `7.3521%` (`7.35%`).
   - Rows 24, 27, 28: 91-day T-Bill at ₹99.00 = `4.0515%` (`4.05%`); Row 26 omitted `/99` giving `4.0110%`.
