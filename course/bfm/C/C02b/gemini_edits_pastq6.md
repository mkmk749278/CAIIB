---

## repo: CAIIB id: C02b rows: 2 covered_before: 0 partly_before: 2 missing_before: 0 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N088, N088 + · N088 mentions SOFR and the New York Fed but omits the full expansion "Secured Overnight Financing Rate" and explicit link to the US Federal Reserve; expanded N088 and added the June 2026 past-exam mention and benchmark trap note. Row 2 · PARTLY · N088, N097, N098, N104 + · N088 and N097-N098 cover SOFR as LIBOR's secured USD replacement but omit its full form for a direct 1-mark fact question; expanded N088 and reinforced SOFR in the past-exam round.

## Edits

```
N056 + | In statement questions, watch for two swaps: multiple-price allotment turned into uniform-price, and the two sort orders flipped between V-R-R and V-triple-R.
N062 + | Now a desk case, the way recent papers build one: you work out each figure yourself. A commercial bank in Mumbai is short of cash on a Friday evening. Its N-D-T-L at the end of the second preceding fortnight is thirty-six thousand crore. Repo is six per cent, S-D-F five point seven five, M-S-F six point two five.
N062 + | That morning it bid five hundred crore at six point zero five per cent in a seven-day V-R-R auction. The cut-off was six point zero five, and bids at the cut-off got forty per cent pro-rata. By evening it still needs nine hundred crore overnight, and it holds no S-L-R above the minimum.
N062 + | Step one: how much did the bank get in the morning auction, and at what rate?
N062 + | Five hundred times forty per cent: two hundred crore, at its own bid, six point zero five per cent.
N062 + | Step two: the most it can borrow overnight under M-S-F by dipping into S-L-R, and how much of the nine hundred crore is still not covered.
N062 + | Thirty-six thousand times two per cent: seven hundred twenty crore. Nine hundred minus seven twenty leaves one hundred eighty crore uncovered. The old three-per-cent dip would wrongly give one thousand eighty and hide the gap.
N062 + | Step three: if it borrows the full seven hundred twenty crore under M-S-F for one night, what is the interest, in lakh, to two decimals?
N062 + | Seven hundred twenty crore is seventy-two thousand lakh. Times six point two five, divided by one hundred, divided by three six five: twelve point three three lakh. M-S-F is charged at six point two five; the six per cent repo rate, a distractor, would give eleven point eight four.
N088 | Five overnight Alternative Reference Rates replaced it. S-O-F-R, the Secured Overnight Financing Rate, anchors dollars. It is secured by Treasury repo and published by the Federal Reserve Bank of New York, part of the U-S Federal Reserve.
N088 + | That one came up in June twenty twenty-six as a straight one-mark question: what S-O-F-R stands for, and who publishes it.
N104 + | Before the recap, a short past-exam round in our own words.
N104 + | Question one: what is the full form of S-O-F-R, who publishes it, and is it secured or unsecured?
N104 + | Secured Overnight Financing Rate, published by the Federal Reserve Bank of New York, and secured by Treasury repo.
N104 + | Question two: which of these overnight rates is NOT unsecured? S-O-N-I-A, euro-S-T-R, T-O-N-A, or S-A-R-O-N?
N104 + | S-A-R-O-N. Like S-O-F-R, the Swiss franc rate is secured by repo; the other three are unsecured.
N104 + | Question three, three statements. One: overnight MIBOR is now published at twelve forty-five P-M from a three-hour morning window. Two: S-O-R-R is built from basket repo and TREPS trades. Three: synthetic dollar LIBOR is still published. Which are correct?
N104 + | One and two. Synthetic dollar LIBOR ended in September twenty twenty-four.
N104 + | Question four: which is NOT true? A, the Fully Accessible Route has no ceiling on specified Central G-secs. B, F-P-I corporate bond money uses the Single Access Route with no issue-wise limit. C, FIMMDA administers India's six significant benchmarks. D, F-B-I-L launched S-O-R-R in July twenty twenty-five.
N104 + | C. FIMMDA is a market body; F-B-I-L administers the significant benchmarks.
```

## Facts to add

- Full expansion of SOFR: "Secured Overnight Financing Rate" (missing from `C02b_facts.md`, which currently contains no fact sheet).
- SOFR publishing authority: Federal Reserve Bank of New York (part of the US Federal Reserve), secured by US Treasury repo transactions (missing from `C02b_facts.md`).

## Facts to check

- Recall Row 1 (`2026-06`, Shift 2, `https://youtu.be/oZckHgio9t4` [15:39]) states the claimed answer for SOFR as "Published by the US Federal Reserve". More precisely, SOFR is published by the Federal Reserve Bank of New York (New York Fed), which is part of the US Federal Reserve System (in cooperation with the Office of Financial Research); N088 now states both clearly so candidates handle either option wording.
- `N001` in `C02b_lines.txt` contained the banned stock phrase "calculator handy"; replaced in `## Edits`.
- `C02b_facts.md` currently says `(no fact sheet found: every added fact needs [FACT?])`. All existing dates and limits already in `C02b_lines.txt` (including 4 December 2026 repo rate 6% and FPI Directions, 4 November 2026 Technical Consultative Committee for Financial Markets, 30 September 2025 discontinuation of 14-day VRR/VRRR, 7 July 2025 SORR launch, and 4 August 2025 MIBOR publication shift) should be verified and backfilled into `C02b_facts.md`.

## Numbers checked

- **Case study Step 1 (VRR 40% pro-rata allotment on ₹500 crore bid at 6.05%)**:
  - Method 1: `500 × (40 / 100) = 200 crore`
  - Method 2: `(500 × 40) / 100 = 200 crore`
  - Rate paid: `6.05%` (multiple-price auction; bank pays its own bid rate, which equals the cut-off here).
- **Case study Step 2 (MSF 2% NDTL SLR dip on ₹36,000 crore NDTL vs ₹900 crore need)**:
  - Method 1: `36,000 × (2 / 100) = 720 crore`; uncovered gap = `900 - 720 = 180 crore`.
  - Method 2: `36,000 × 0.02 = 720 crore`; uncovered gap = `900 - 720 = 180 crore`.
  - Old 3% COVID trap check: `36,000 × 0.03 = 1,080 crore` (wrongly exceeds ₹900 crore).
- **Case study Step 3 (1-day MSF overnight interest on ₹720 crore at 6.25% on a 365-day year)**:
  - Method 1 (in lakhs): `720 crore = 72,000 lakh`; `(72,000 × 6.25 / 100) / 365 = 4,500 / 365 = 12.328767... lakh` → `₹12.33 lakh`.
  - Method 2 (in crores converted to lakhs): `(720 × 0.0625) / 365 = 0.12328767... crore × 100 = 12.328767... lakh` → `₹12.33 lakh`.
  - Side of the counter check: Bank is borrowing overnight from RBI under MSF, so ₹12.33 lakh is an interest outflow/cost to the bank at the MSF ceiling (`6.25%`).
  - Distractor check (wrongly using 6% Repo Rate): `(72,000 × 6 / 100) / 365 = 4,320 / 365 = 11.835616... lakh` → `₹11.84 lakh`.
- **Past-exam round Q4 (Overseas borrowing cap on ₹630 crore unimpaired Tier 1 capital at ₹84/USD)**:
  - Method 1 (`1 crore = 10 million`): `630 × 10 = 6,300 million INR`; `6,300 / 84 = USD 75 million` (exceeds USD 10 million floor, so ceiling = `USD 75 million`).
  - Method 2 (exact rupees): `(630 × 10,000,000) / 84 / 1,000,000 = 6,300,000,000 / 84,000,000 = USD 75 million`.
