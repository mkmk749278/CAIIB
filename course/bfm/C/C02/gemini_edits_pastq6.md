---

## repo: CAIIB id: C02 rows: 57 covered_before: 18 partly_before: 15 missing_before: 2 outdated: 0 mismapped: 22 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N040–N056, N102+ · Repo rules covered; added multi-step collateralized borrowing case study Row 2 · MISSING · N031+ · Added FBIL as publisher of overnight MIBOR from NDS-Call trades Row 3 · MISMAPPED → C03 · — · Policy repo rate belongs to RBI liquidity corridor lesson Row 4 · PARTLY · N080+, N082–N083, N102+ · CD rules covered; added overnight call interest and CP yield math Row 5 · MISMAPPED → D02 · — · Repo and MCLR rate-cut impact belongs to ALM lesson Row 6 · PARTLY · N040–N056, N102+ · Repo concepts covered; added multi-step collateralized borrowing case study Row 7 · PARTLY · N040–N056, N102+ · Repo concepts covered; added multi-step collateralized borrowing case study Row 8 · PARTLY · N050–N052+, N102+ · Haircut covered; added 365-day repo interest and Leg 2 math Row 9 · PARTLY · N040–N053, N102+ · Repo rules covered; added full market repo operations case study Row 10 · MISMAPPED → D02 · — · ALM repricing gap and NII/NIM impact belong to ALM lesson Row 11 · MISMAPPED → C03 · — · Policy repo rate belongs to RBI liquidity corridor lesson Row 12 · COVERED · N040–N060 · Market repo and TREPS collateralized borrowing rules already covered Row 13 · MISMAPPED → C03 · — · Policy repo and reverse repo rates belong to C03 corridor Row 14 · PARTLY · N065–N080+, N102+ · CP rules covered; added CP yield formula and case drill Row 15 · MISMAPPED → D02 · — · MCLR versus policy repo relationship belongs to ALM lesson Row 16 · COVERED · N066, N093 · CP minimum denomination of five lakh rupees already covered Row 17 · COVERED · N081–N086 · Core Certificate of Deposit rules already covered in Chapter 3 Row 18 · MISMAPPED → C03 · — · Standing Deposit Facility belongs to RBI liquidity corridor lesson Row 19 · COVERED · N065–N066 · CP unsecured nature, seven-day to one-year tenor, five-lakh floor covered Row 20 · MISMAPPED → D02 · — · MCLR-linked corporate loan repricing belongs to ALM lesson Row 21 · PARTLY · N066 · Added multiples of five lakh to CP minimum denomination Row 22 · PARTLY · N081 · Added negotiable, unsecured money market instrument wording for CD Row 23 · PARTLY · N066, N080+ · Added multiples of five lakh and CP yield calculation Row 24 · MISMAPPED → D02 · — · Parallel rate-shift NII gap calculation belongs to ALM lesson Row 25 · COVERED · N073, N089 · CP seven-day buyback lock-in already covered in Chapter 3 Row 26 · PARTLY · N010 · Clarified overnight Call Money is repaid on next working day Row 27 · COVERED · N011, N035 · Notice Money two-to-fourteen-day tenor already covered in Chapter 1 Row 28 · MISMAPPED → D02 · — · Basis risk between repo and T-Bill belongs to ALM lesson Row 29 · PARTLY · N065–N066 · Added multiples of five lakh to CP denomination line Row 30 · MISSING · N031+ · Added overnight MIBOR as floating benchmark for OIS in India Row 31 · COVERED · N018–N019 · Old 100%/125% SCB cap and current Board limit both covered Row 32 · COVERED · N073 · Old thirty-day CP buyback trap and current seven-day rule covered Row 33 · PARTLY · N010 · Clarified overnight Call Money repayment on next working day Row 34 · COVERED · N011, N035 · Notice Money two-to-fourteen-day tenor already covered Row 35 · COVERED · N018–N019 · Old 100%/125% SCB cap and current Board limit both covered Row 36 · MISMAPPED → D01 · — · Balance sheet sources versus application of funds belongs to D01 Row 37 · COVERED · N083 · CD five-lakh minimum updated from one lakh already covered Row 38 · MISMAPPED → C01 · — · Integrated Treasury roles and functions belong to lesson C01 Row 39 · PARTLY · N067–N068+ · Current CP rules covered; added legacy four-crore net worth trap Row 40 · COVERED · N066, N093 · CP five-lakh minimum denomination already covered Row 41 · COVERED · N018–N019 · Current Board-approved SCB borrowing limits already covered Row 42 · MISMAPPED → D02 · — · Repo versus MCLR loan interest split belongs to ALM lesson Row 43 · MISMAPPED → D02 · — · Impact of 25 bps Repo and MCLR cut belongs to D02 Row 44 · PARTLY · N067–N068+ · Co-op/LLP floor covered; added removed four-crore corporate net worth trap Row 45 · COVERED · N018–N019 · Old 100%/125% SCB cap and current Board limit both covered Row 46 · MISMAPPED → D02 · — · Repo versus MCLR loan interest tranches belong to ALM lesson Row 47 · MISMAPPED → D02 · — · Portfolio 25 bps Repo/MCLR sensitivity belongs to ALM lesson Row 48 · MISMAPPED → D02 · — · Repo-linked loan 15 bps drop belongs to ALM lesson Row 49 · COVERED · N017–N024 · Call, Notice, and Term Money prudential limits already covered Row 50 · MISMAPPED → D02 · — · Repo versus MCLR loan interest sensitivity belongs to ALM lesson Row 51 · COVERED · N019, N024, N036 · Board-approved Call Money limits already covered in Chapter 1 Row 52 · MISMAPPED → D02 · — · Repo versus MCLR loan interest tranches belong to ALM lesson Row 53 · MISMAPPED → D02 · — · Repo-linked loan 15 bps drop belongs to ALM lesson Row 54 · MISMAPPED → D02 · — · MCLR 50 bps rate drop impact belongs to ALM lesson Row 55 · MISMAPPED → D02 · — · Assets split 40% RLLR and 60% MCLR belong to D02 Row 56 · COVERED · N065–N090 · CP and CD features and buyback rules already covered Row 57 · COVERED · N010–N011 · Call, Notice, and Term Money tenors already covered

## Edits

```
N010 | Three rungs sit here by tenor. Call Money is unsecured borrowing or lending overnight, repaid on the next working day.
N019 + | Call limits were asked in July twenty twenty-four, and many recall answers from that cycle still quote the old one hundred and one twenty-five per cent rule.
N019 + | So if an option says a commercial bank's call borrowing is capped at one hundred per cent of capital funds, that is the old rule, not today's.
N031 + | Who publishes the overnight call benchmark? Financial Benchmarks India Limited, F-B-I-L, from N-D-S Call trades. That overnight MIBOR is also the floating rate in India's Overnight Index Swaps.
N033 + | And the interest on a call loan? Principal times the yearly rate, times the days, over three hundred sixty-five. Rupee money-market deals count a three-hundred-sixty-five-day year.
N052 + | Collateralised borrowing came up in more than one shift of December twenty twenty-six, as multi-step repo case blocks rather than single definitions.
N052 + | The order in those blocks: take off the haircut to get the first-leg cash; then interest is that cash times the repo rate times days over three hundred sixty-five; add it back for the second-leg repurchase price.
N066 | Tenor is seven days to one year, minimum five lakh and multiples of five lakh; primary settlement within T plus four days.
N068 + | Old notes still list a four-crore tangible net worth and a working-capital limit for C-P issuers. Today's rules have no such floor for companies: the hundred-crore net worth applies only to co-ops and L-L-Ps, and every fund-based facility must be Standard.
N080 + | One C-P sum the examiner pairs with theory: the yield on a discount C-P. Face value minus issue price, divided by the issue price, not by the face value, times three sixty-five over the days, times one hundred.
N080 + | Quick check. A ninety-day C-P at ninety-eight rupees forty paise: one point six zero over ninety-eight point four, times three sixty-five over ninety, times one hundred, is six point five nine per cent a year.
N086 + | C-P and C-D features, the five-lakh minimum, the tenors and buyback, have come up in almost every cycle from February twenty twenty-two to June twenty twenty-six. Read every qualifier: thirty days or seven, one lakh or five, bank or A-I-F-I. The old figure is often sitting in the options.
N102 + | Now one case, the way the December paper set its repo blocks: each step builds on your own answer. Friday afternoon at Deccan Bank's treasury, three deals. One: a fourteen-day market repo, borrowing against one hundred sixty crore of listed C-P at six point five zero per cent, with the one point five per cent haircut. Two: one hundred eighty crore borrowed overnight in Call Money at five point eight five per cent. Three: buying a sixty-day C-P at ninety-eight rupees eighty paise.
N102 + | Step one: how much cash does Deccan Bank get on the first leg of the repo?
N102 + | One hundred fifty-seven point six crore. Key one six zero, times one point five, per cent: two point four crore haircut. One sixty minus two point four is one fifty-seven point six. Check: one sixty times ninety-eight point five per cent gives the same.
N102 + | Step two: the fourteen-day repo interest on that cash, and the second-leg repurchase price.
N102 + | Key one five seven point six, times six point five, per cent, times fourteen, divided by three six five: zero point three nine two nine crore, about thirty-nine lakh twenty-nine thousand. Add one fifty-seven point six: the second leg is one hundred fifty-seven point nine nine two nine crore.
N102 + | Step three: one day's interest on the call borrowing, and when it is repaid.
N102 + | One eight zero, times five point eight five, per cent, divided by three six five: zero point zero two eight eight four nine crore, which is two lakh eighty-eight thousand four hundred ninety-three rupees. It is repaid on the next working day: Monday, if Saturday is a holiday.
N102 + | Step four: the yearly yield on the sixty-day C-P.
N102 + | One hundred minus ninety-eight point eight is one point two. Divided by ninety-eight point eight, times three six five, divided by sixty, times one hundred: seven point three eight eight seven, so seven point three nine per cent. Divide by the price paid, not by one hundred.
N106 + | Before the recap, a past-exam round in our own words: statements, a mini-case, and typed answers.
N106 + | Question one, three statements. One: call money is repaid on the next working day. Two: a commercial bank's call borrowing is still capped by R-B-I at one hundred per cent of capital funds. Three: F-B-I-L publishes overnight MIBOR from N-D-S Call trades. Which are correct? A, one and two. B, one and three. C, two and three. D, all three.
N106 + | B, one and three. Since the November twenty twenty-six rules, commercial banks set their own Board limits; statement two is the old rule.
N106 + | Question two, no options, to two decimals. A company issues a one-hundred-eighty-day C-P at ninety-six rupees forty paise. What is its yearly yield?
N106 + | Seven point five seven per cent. Three point six zero over ninety-six point four, times three sixty-five over one hundred eighty, times one hundred.
N106 + | Question three, a mini-case. Krishna Foods has a net worth of three crore, an A-three rating, and every bank and N-B-F-C loan Standard. Can it issue a ninety-day C-P today, and after how many days can it buy the paper back?
N106 + | Yes, and after seven days. Today's rules set no four-crore floor for companies, and the old thirty-day buyback lock-in is gone.
N106 + | Question four, no options. An eligible N-B-F-C has net owned fund of six hundred fifty crore. What is its maximum Term Money borrowing, in crore?
N106 + | One thousand three hundred crore: two hundred per cent of N-O-F, six fifty times two.
N106 + | Question five, three statements. One: banks may rediscount genuine usance trade bills held by other banks. Two: banks may use rediscounted bills as repo collateral. Three: TREPS replaced C-B-L-O in twenty eighteen, with C-C-I-L as central counterparty. Which are correct? A, one and two. B, two and three. C, one and three. D, all three.
N106 + | C, one and three. Discounted or rediscounted bills cannot be used as repo collateral.
```

## Facts to add

(`C02_facts.md` currently has no fact sheet; every added rule, figure, or convention below needs verification and addition to `C02_facts.md`.)

- Call Money repayment timing: overnight Call Money is repaid on the next working day (if the next day is a holiday/weekend, repayment shifts to the next business day).
- Indian money-market day-count convention: 365 days per year for overnight Call Money interest (`Principal × Rate × 1 / 365`), Market Repo interest (`Leg 1 × Repo Rate × Days / 365`), and CP annualised yield.
- FBIL & MIBOR: Financial Benchmarks India Limited (FBIL) publishes overnight MIBOR from NDS-Call trades, and MIBOR serves as the floating-rate benchmark for Overnight Index Swaps (OIS) in India.
- Market Repo Leg 2 calculation: Leg 1 borrowing proceeds equal collateral market value minus haircut; Leg 2 repurchase amount equals Leg 1 proceeds plus repo interest (`Leg 1 × Repo Rate × Days / 365`).
- CP & CD denomination multiples: minimum denomination is ₹5 lakh and multiples of ₹5 lakh thereafter (RBI 2024 CP & NCD Directions; RBI CD Directions).
- CP corporate net worth trap: legacy pre-2024 guidelines required ₹4 crore tangible net worth and a sanctioned working capital limit for companies; under the 2024 Directions, companies/NBFCs/InvITs/REITs/AIFIs have no ₹4 crore corporate net worth floor (only co-operative societies and LLPs require ₹100 crore net worth, and all fund-based facilities must be Standard).
- CP discount-to-yield formula: `[(Face Value − Issue Price) / Issue Price] × (365 / Days) × 100` (denominator is issue price, not face value).
- Certificate of Deposit definition: negotiable, unsecured money market instrument issued in dematerialised form by eligible banks and AIFIs.

## Facts to check

- Row 31, Row 35, Row 45 (July 2024 recalls): claimed answer states Scheduled Commercial Banks are capped at 100% of capital funds (fortnightly daily average) and 125% on any single day in Call/Notice Money. This was the pre-November 2026 rule; per `C02_lines.txt` (N018–N020), SCBs and SFBs now set Board-approved limits within inter-bank liability norms, while RRBs and Payments Banks retain the 100%/125% cap.
- Row 32 (unknown cycle recall): claimed answer gives CP buyback lock-in as 30 days. Outdated under RBI's 2024 CP & NCD Directions; current buyback lock-in is 7 days (already taught in N073).
- Row 39 (June 2023 recall): claimed answer cites ₹4 crore tangible net worth and sanctioned working capital limit for CP issuers. Outdated under RBI's 2024 CP & NCD Directions (replaced by Standard asset status for all fund-based facilities and ₹100 crore net worth only for co-ops/LLPs).
- Row 4 (June 2026 recall): claimed answers verified — 90-day CP at ₹98.50 yields `((100−98.50)/98.50)×(365/90)×100 = 6.1760%` (rounds to 6.18%, correct); 91-day T-bill at ₹98.60 yields `5.6951%` (rounds to 5.70%, correct; T-bills belong to C03); ₹200 crore overnight call at 5.40% yields `₹2,95,890.41` (rounds to ₹2,95,890, correct).

## Numbers checked

- **Ch 3 CP Yield Worked Check (90-day CP at ₹98.40 per ₹100 FV)**:
  - Method 1: `((100 − 98.40) / 98.40) × (365 / 90) × 100 = (1.60 / 98.40) × 4.055556 × 100 = 6.5944% → 6.59%`.
  - Method 2: `(100 / 98.40 − 1) × (365 / 90) × 100 = 0.01626016 × 4.055556 × 100 = 6.5944% → 6.59%`.
- **Case Study Step 1 (Market Repo Leg 1, ₹160 cr listed CP, 1.5% haircut — borrower side)**:
  - Method 1: `160 × 1.5% = ₹2.40 cr` haircut; `160 − 2.40 = ₹157.60 cr`.
  - Method 2: `160 × (1 − 0.015) = 160 × 0.985 = ₹157.60 cr`.
- **Case Study Step 2 (14-day Repo Interest @ 6.50% p.a. on ₹157.60 cr, 365-day year — borrower side)**:
  - Method 1 (crores): `157.60 × 0.065 × (14 / 365) = ₹0.392921 cr (₹39.29 lakh)`; Leg 2 = `157.60 + 0.392921 = ₹157.9929 cr (₹157.99 cr)`.
  - Method 2 (rupees): `₹1,57,60,00,000 × 0.065 × 14 / 365 = ₹39,29,205.48`; Leg 2 = `₹1,57,99,29,205.48 = ₹157.9929 cr`.
- **Case Study Step 3 (Overnight Call Money, ₹180 cr @ 5.85% p.a., 365-day year — borrower side)**:
  - Method 1: `(180 × 0.0585 / 365) × 1,00,00,000 = 0.028849315 × 1,00,00,000 = ₹2,88,493.15 (₹2.88 lakh)`.
  - Method 2: `₹1,80,00,00,000 × 5.85 / 100 / 365 = ₹2,88,493.15`.
- **Case Study Step 4 (60-day CP at ₹98.80 per ₹100 FV — investor side)**:
  - Method 1: `((100 − 98.80) / 98.80) × (365 / 60) × 100 = (1.20 / 98.80) × 6.083333 × 100 = 7.3887% → 7.39%`.
  - Method 2: `(100 / 98.80 − 1) × (365 / 60) × 100 = 0.01214575 × 6.083333 × 100 = 7.3887% → 7.39%`.
- **Past-Exam Q3 (180-day CP at ₹96.40 per ₹100 FV)**:
  - Method 1: `((100 − 96.40) / 96.40) × (365 / 180) × 100 = (3.60 / 96.40) × 2.027778 × 100 = 7.5726% → 7.57%`.
  - Method 2: `(100 / 96.40 − 1) × (365 / 180) × 100 = 0.03734440 × 2.027778 × 100 = 7.5726% → 7.57%`.
- **Past-Exam Q6 (NBFC Term Money borrowing limit, ₹650 cr NOF @ 200%)**:
  - Method 1: `650 × 2.00 = ₹1,300 cr`.
  - Method 2: `650 + 650 = ₹1,300 cr`.
