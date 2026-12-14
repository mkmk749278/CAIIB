---

## repo: CAIIB id: C09b rows: 7 covered_before: 0 partly_before: 0 missing_before: 7 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · MISSING · N017, N028 · Credit derivative market-makers absent; added AIFIs (NABARD), banks, SPDs, NBFCs [FACT?] Row 2 · MISSING · N017, N028 · Eligible credit derivative market-makers missing; added full institutional eligibility list [FACT?] Row 3 · MISSING · N017, N028 · AIFIs (NABARD, NHB, SIDBI, EXIM, NaBFID) missing as market-makers; added [FACT?] Row 4 · MISSING · N017, N028 · Credit derivative market-maker eligibility absent; added banks, SPDs, NBFCs, AIFIs [FACT?] Row 5 · MISSING · N017 · Derivative market-makers not named; added FX, Rupee IRD, credit lists Row 6 · MISSING · N017, N028 · Credit derivative market-makers missing; added institutional list and regulator distinction [FACT?] Row 7 · MISSING · N017, N028 · Added credit market-makers vs regulators; flagged Commercial Bank recall option [FACT?]

## Edits

```
N017 + | Credit derivatives have their own market-makers: scheduled commercial banks, standalone primary dealers, eligible N-B-F-Cs, and all-India institutions such as NABARD, N-H-B, SIDBI and EXIM Bank. Regulators like R-B-I or S-E-B-I never make markets.
N017 + | December twenty twenty-three asked exactly this, again and again: who can be a market-maker in credit derivatives? The answer wanted was NABARD, set beside R-B-I and S-E-B-I.
N050 + | A favourite trap swaps the years: FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight.
N084 + | It sits in the bank's current account with R-B-I from the next working day until a day after the contract ends, and is reported to R-B-I by five in the evening.
N084 + | Hedges on the capital account stay outside it, and so do outflows that come from them, such as interest on a foreign loan or a dividend.
N093 + | Now one blotter in today's style: sort first, then calculate. On fifteen December twenty twenty-six, South Bank's forex desk books four dollar forwards, all at eighty-six fifty.
N093 + | Deal A: a large manufacturer, not a small enterprise, buys one point eight million dollars for raw-material imports. Deal B: a registered micro and small enterprise buys two point four million for a machine import.
N093 + | Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.
N093 + | Step one: which deals carry the reserve, and on how many dollars?
N093 + | A and D, three million dollars. A is a buyer of dollars, booked after the third of December, so any size counts. B is a small enterprise, exempt. C sells dollars, outside it. D is the bank's own balance-sheet hedge, which carries it.
N093 + | Step two: the reserve?
N093 + | Three million times eighty-six fifty is twenty-five crore ninety-five lakh. Twenty per cent of that: five crore nineteen lakh rupees, kept from the next working day.
N106 + | Now five questions in the forms the papers use. Question one: among R-B-I, S-E-B-I, a regulator of insurance, and NABARD, who may be a market-maker in credit derivatives?
N106 + | NABARD. Regulators do not make markets.
N106 + | Question two, two statements. One: a non-retail user may choose to be treated as retail. Two: a nine-month plain-vanilla dollar forward needs a full suitability check. Which is correct?
N106 + | Only one. Plain-vanilla forwards and European options up to thirteen months are exempt from that check.
N106 + | Question three, an except question. All of these are outside the reserve except one: an exporter selling dollars forward, a hedge of interest on a foreign loan, a small enterprise's import, and a large company buying one million dollars for an import on twenty December.
N106 + | The large company's import hedge. After the third of December, every size counts.
N106 + | Question four, type the answer. On eighteen December, a large importer buys two point two million dollars forward at eighty-five. The reserve, in crore?
N106 + | Three point seven four crore. Two point two million times eighty-five is eighteen crore seventy lakh; twenty per cent of it.
N106 + | Question five, three statements. One: under the I-S-D-A master agreement, the Schedule overrides a trade's Confirmation. Two: FIMMDA was set up in nineteen fifty-eight. Three: F-B-I-L publishes the dollar-rupee reference rate. Which is correct?
N106 + | Only three. The Confirmation wins for its own trade, and nineteen fifty-eight is FEDAI.
```

## Facts to add

- Eligible market-makers in credit derivatives under RBI Master Direction – Reserve Bank of India (Credit Derivatives) Directions, 2026 (S4): verify exact paragraph and full list of eligible institutions (Scheduled Commercial Banks excluding RRBs, SFBs, Payments Banks, and LABs; Standalone Primary Dealers; eligible NBFCs including HFCs; and All India Financial Institutions — EXIM Bank, NABARD, NHB, SIDBI, and NaBFID) and add alongside [F3] / [F14].

## Facts to check

- Row 7 recall-video option list (`Who can act as a market maker in credit derivatives (RBI, SEBI, Commercial Bank, NABARD)?` with claimed answer `NABARD`): Scheduled Commercial Banks (excluding SFBs, Payments Banks, LABs, and RRBs) are also eligible market-makers in credit derivatives alongside AIFIs like NABARD. Either the recall speaker misremembered one distractor as "Commercial Bank" (instead of e.g. RRB, Payments Bank, or IRDAI) or the recall answer missed that both Scheduled Commercial Banks and NABARD qualify.
- Existing `C09b_lines.txt` has spelled-out years in untouched lines (e.g., N049, N050, N052, N065, N072, N073, N076, N096, N105, N106, N110); all new edits above use digits strictly. No arithmetic errors found in existing FERR worked examples (N088–N093, N111).

## Numbers checked

- Case Study (15 Dec 2026 blotter, USD/INR 86.50):
  - Eligible deals: Deal A (USD 1.8m non-MSE import, buying FC, post-3 Dec 2026) + Deal D (USD 1.2m AD own balance-sheet hedge, buying FC) = USD 3.0m. (Deal B USD 2.4m MSE = exempt; Deal C USD 3.5m exporter selling FC = exempt.)
  - Method 1 (per-deal INR notional, then 20%, then sum): Deal A = 1,800,000 × 86.50 = ₹15,57,00,000 (₹15.57 Cr) → 20% = ₹3,11,40,000 (₹3.114 Cr); Deal D = 1,200,000 × 86.50 = ₹10,38,00,000 (₹10.38 Cr) → 20% = ₹2,07,60,000 (₹2.076 Cr); Total Notional = ₹25,95,00,000 (₹25.95 Cr); Total FERR = ₹3.114 Cr + ₹2.076 Cr = ₹5.19 Cr (₹5,19,00,000).
  - Method 2 (combined USD → 20% → multiply by rate): (USD 1.8m + USD 1.2m) = USD 3.0m → 20% = USD 0.6m (6 lakh USD) → 600,000 × 86.50 = ₹5,19,00,000 = ₹5.19 Cr. Matches Method 1.
- Past-Exam Round Question 5 (18 Dec 2026, USD 2.2m non-MSE import @ 85.00):
  - Method 1: 2,200,000 × 85.00 = ₹18,70,00,000 (₹18.70 Cr) → 20% = ₹3,74,00,000 = ₹3.74 Cr.
  - Method 2: 20% of USD 2.2m = USD 0.44m (4.4 lakh USD) → 440,000 × 85.00 = ₹3,74,00,000 = ₹3.74 Cr. Matches Method 1.
- Existing script verification (for audit completeness):
  - N088–N091: USD 3m × 86 = ₹25.80 Cr → 20% = ₹5.16 Cr (and 0.6m × 86 = ₹5.16 Cr). Verified.
  - N092–N093: USD 4m × 85.50 = ₹34.20 Cr → 20% = ₹6.84 Cr (and 0.8m × 85.50 = ₹6.84 Cr). Verified.
  - N111 homework: USD 1.5m × 87 = ₹13.05 Cr → 20% = ₹2.61 Cr (and 0.3m × 87 = ₹2.61 Cr). Verified.
