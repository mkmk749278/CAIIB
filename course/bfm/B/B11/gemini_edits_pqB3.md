repo: CAIIB id: B11 rows: 4 covered_before: 1 partly_before: 2 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. PARTLY — N027 mentions RAROC pricing; misses loss probability, return on net worth, profit margin.
2. MISMAPPED → C01 (Treasury Management) — primary functions of a bank's Treasury Department belong to Module C.
3. COVERED — N081 states catching weak loans early as the first objective of LRM.
4. PARTLY — Duplicate of row 1; misses the three pricing factors and operating-income exclusion.

```
N027 + | Risk-based loan pricing rests on three core factors: loss probability, return on net worth, and profit margin. [FACT?]
N027 + | A weaker borrower carries a higher chance of default and needs a larger capital buffer, so the bank charges a higher spread to protect its return on net worth and target profit margin. [FACT?]
N027 + | For example, if an A-rated firm and a B-rated firm both borrow ten crore, the B-rated firm pays a higher rate because its higher loss probability must be priced in.
N027 + | Risk-based pricing factors have come up in past exams, including December 2023.
N027 + | Watch the distractor trap here: exam questions often slip operating income into the list alongside loss probability, return on net worth, and profit margin, but operating income is a bank-level earnings outcome rather than a loan-pricing input, so exclude it. [FACT?]
N048 + | Watch two exam traps here: first, never swap the three-crore R-F-A fraud threshold with the five-crore C-R-I-L-C and L-E-I threshold, which may also be written as fifty million.
N048 + | Second, cash credit and overdraft accounts have no S-M-A-zero bucket, so any question asking for S-M-A-zero on a C-C account is a trap.
N064 + | Watch the old-versus-new trap in multi-statement and NOT questions: examiners still plant fifteen per cent, forty per cent, or total capital funds as distractors, whereas current L-E-F ceilings are twenty and twenty-five per cent of Tier one capital only.
N077 + | Now try a branch case in today's exam style where you derive each intermediate figure yourself. A bank has paid-up equity capital of 4,200 crore, statutory and free reserves of 2,800 crore, and Tier two capital of 2,500 crore.
N077 + | It holds a 1,100 crore term loan and a 450 crore non-fund credit limit for Alpha Steel Limited, plus a 300 crore loan to Beta Power Limited, in which Alpha Steel holds a 60 per cent controlling stake.
N077 + | Step one: derive the Tier one capital base for Large Exposures limits. [hold 6s]
N077 + | On your calculator, press 4200 plus 2800 equals 7000 crore. Tier one capital combines paid-up equity and free reserves; ignore the 2,500 crore Tier two capital completely. [FACT?]
N077 + | Step two: find Alpha Steel's total exposure and compare it with the normal twenty per cent single-counterparty limit. [hold 8s]
N077 + | Press 1100 plus 450 equals 1550 crore for total exposure, then 7000 times 20 per cent equals 1400 crore for the normal limit. Subtract: 1550 minus 1400 equals 150 crore above the normal limit, which requires exceptional Board approval and still stays within the 1,750 crore maximum ceiling from 7000 times 25 per cent.
N077 + | Step three: since Alpha Steel owns 60 per cent of Beta Power, find the connected-group exposure, the group ceiling, and any breach in crore and as a percentage of Tier one capital. [hold 8s]
N077 + | Press 1550 plus 300 equals 1850 crore for the group, against the 25 per cent ceiling of 1750 crore. Subtract: 1850 minus 1750 equals a 100 crore breach, and 1850 divided by 7000 times 100 equals 26.43 per cent of Tier one capital.
N077 + | Step four: find the ten per cent Large Exposure threshold and decide whether Beta Power crosses it on a standalone basis. [hold 6s]
N077 + | Press 7000 times 10 per cent equals 700 crore. Beta Power's standalone loan of 300 crore is below 700 crore, so it is not a standalone Large Exposure, yet it pushes the connected group 100 crore over the ceiling.
N081 + | The main objective of the Loan Review Mechanism has come up in past exams.
N081 + | Watch how questions frame this: when asked for the primary objective of L-R-M, early detection of weakness and deterioration in loan accounts comes first, not routine sanction checking or factory visits.
N095 + | Before we close, let's run a seven-question past-exam round across today's rules.
N095 + | Question one, a NOT question. Which of these is NOT a factor in risk-based loan pricing: loss probability, return on net worth, profit margin, or operating income? [hold 5s]
N095 + | Operating income. Risk-based pricing uses loss probability, return on net worth, and profit margin, whereas operating income is a bank-level earnings outcome. [FACT?]
N095 + | Question two, three statements. Statement one: internal credit ratings are reviewed quarterly or half-yearly, delinked from renewal. Statement two: a bank may rely on the borrower's outside consultant for credit appraisal. Statement three: the C-R-M-D officer on an Approval Grid carries zero volume targets. Which statements are correct? [hold 6s]
N095 + | Statements one and three only. Appraisal must be independent of the borrower's consultants, while rating reviews stay delinked from renewal and C-R-M-D carries no business targets.
N095 + | Question three, no options, type the exact figure in crore. A bank has Tier one capital of 6,500 crore and Tier two capital of 1,500 crore. What is its normal single-counterparty Large Exposure limit? [hold 8s]
N095 + | 1,300 crore. Multiply 6,500 by 20 per cent to get 1,300 crore, ignoring Tier two capital.
N095 + | Question four, a branch case. A cash credit account of 9 crore has stayed continuously above drawing power for 25 days, and its latest stock statement is 4 months old. Which S-M-A bucket applies today, and is the drawing power valid? [hold 6s]
N095 + | No S-M-A bucket yet, and drawing power is invalid. Cash credit has no S-M-A-zero and enters S-M-A-one only after 30 days, while stock statements older than 3 months make drawings irregular.
N095 + | Question five. What is the main objective of a Loan Review Mechanism, and what minimum share of the loan portfolio must it cover each year? [hold 5s]
N095 + | Early detection of weakness and deterioration in loan accounts, covering at least 30 to 40 per cent of the portfolio every year.
N095 + | Question six, no options. A bank has 12,000 crore in total advances, of which 9,000 crore sits above the L-R-M cut-off limit and 3,000 crore sits in smaller loans. Under the 5 to 10 per cent random-sample rule, what is the minimum value of smaller loans to sample? [hold 8s]
N095 + | 150 crore. Multiply 3,000 crore of smaller loans by 5 per cent to get 150 crore; the 9,000 crore above cut-off is already covered in full.
N095 + | Question seven, an EXCEPT question. All of these statements on early stress reporting are true EXCEPT one: R-F-A fraud tagging applies at 3 crore and above; R-F-A must be reported on C-R-I-L-C within 7 days; monthly C-R-I-L-C S-M-A reporting starts at 3 crore; and an unreviewed limit turns N-P-A after 180 days. Which statement is false? [hold 6s]
N095 + | Monthly C-R-I-L-C S-M-A reporting starts at 3 crore is false. Monthly C-R-I-L-C reporting and mandatory L-E-I start at 5 crore and above, whereas 3 crore is the R-F-A fraud threshold.
```

## Facts to add

- Risk-based loan pricing factors: loss probability, return on net worth, and profit margin (excluding operating income, which is a bank-level earnings outcome rather than a pricing input) — needed in `B11_facts.md` (currently empty) to ground `N027 +` and `N095 +` (Q1).
- Tier 1 capital composition for Large Exposures Framework calculation (paid-up equity capital plus statutory/free reserves, excluding Tier 2 capital) — needed in `B11_facts.md` to ground the Branch Case Step 1 (`N077 +`).
- Core B11 regulatory anchors already spoken in `B11_lines.txt` (LEI ≥ ₹5 crore, RFA ≥ ₹3 crore / 7-day CRILC / 180-day decision, CRILC monthly SMA ≥ ₹5 crore, LEF 10%/20%/+5%/25% of Tier 1, LRM 30–40% coverage and 5–10% small-loan sample) should be added to `B11_facts.md` so the lesson has a verified fact sheet.

## Facts to check

- `B11_lines.txt` N039 ("Where system exposure is ten crore or more, only banks with ten per cent share can run current accounts"): verify against RBI's current account opening discipline circulars, where the 10% exposure-share rule applies to borrowers with aggregate banking system exposure of ₹50 crore and above (whereas ₹5 crore to < ₹50 crore allows lending banks to open current accounts without the 10% share floor).
- `B11_lines.txt` N014, N040, N049, N060: verify exact circular titles and effective dates cited in the narration ("twenty twenty-five Credit Risk Directions", "twenty twenty-six Fraud Risk Directions", "Expected Credit Loss Directions twenty twenty-six issued in April, taking effect one April twenty twenty-seven", "Concentration Risk Directions twenty twenty-five") since `B11_facts.md` is currently missing.
- `B11_recalls.csv` Rows 1 & 4 (`hfhyPP-gqeM`, 44:37 / 44:48): both rows are duplicates of the same December 2023 recall question; confirm against the Macmillan BFM textbook wording for risk-based pricing components.
- `B11_recalls.csv` Row 2 (`CavhxQyVYfg`, `[87:17]`): Treasury Department primary functions is mismapped to B11 and should be reassigned to Module C (Treasury Management).

## Numbers checked

- Branch Case Step 1 (Tier 1 capital): `4,200 + 2,800 = 7,000` crore. Recheck: `7,000 - 2,800 = 4,200` crore. Tier 2 (`2,500` crore) excluded.
- Branch Case Step 2 (Alpha Steel exposure vs normal single limit): `1,100 + 450 = 1,550` crore (recheck: `1,550 - 450 = 1,100`). Normal 20% limit: `7,000 × 0.20 = 1,400` crore (recheck: `1,400 / 7,000 = 20%`). Excess: `1,550 - 1,400 = 150` crore (recheck: `1,400 + 150 = 1,550`). Exceptional 25% ceiling: `7,000 × 0.25 = 1,750` crore (recheck: `1,750 / 7,000 = 25%`); `1,550 <= 1,750`.
- Branch Case Step 3 (Connected group exposure & breach): `1,550 + 300 = 1,850` crore (recheck: `1,850 - 300 = 1,550`). Group ceiling: `7,000 × 0.25 = 1,750` crore. Breach: `1,850 - 1,750 = 100` crore (recheck: `1,750 + 100 = 1,850`). Share of Tier 1: `(1,850 / 7,000) × 100 = 26.42857% → 26.43%` (recheck: `7,000 × 0.2642857 = 1,850`).
- Branch Case Step 4 (Large Exposure 10% threshold): `7,000 × 0.10 = 700` crore (recheck: `700 / 7,000 = 10%`). Beta Power standalone `300 < 700` crore.
- Past-Exam Round Q3 (Normal single-counterparty limit): `6,500 × 0.20 = 1,300` crore (recheck: `1,300 / 0.20 = 6,500` crore; Tier 2 `1,500` crore excluded).
- Past-Exam Round Q6 (LRM minimum small-loan sample): Smaller loans = `12,000 - 9,000 = 3,000` crore; 5% minimum = `3,000 × 0.05 = 150` crore (recheck: `150 / 0.05 = 3,000`; `3,000 + 9,000 = 12,000` crore).
