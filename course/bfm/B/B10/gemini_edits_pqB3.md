repo: CAIIB id: B10 rows: 14 covered_before: 10 partly_before: 4 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED (N086) — CreditMetrics identified as J.P. Morgan's credit risk model.
2. PARTLY (N062) — Defines PD as one-year default probability; omits exact expansion Probability of Default.
3. PARTLY (N063–N067) — Solves EL for two term loans; misses multi-loan-type calculation with undrawn CCF and guarantees.
4. COVERED (N012–N018, N058–N063) — Broad credit risk concept, sources, components, and measurement covered.
5. COVERED (N012–N018, N058–N063) — General credit risk definition, governance, and loss framework covered.
6. COVERED (N086) — J.P. Morgan credit risk model CreditMetrics explicitly named.
7. COVERED (N061–N070) — Expected Loss numerical calculation using PD, LGD, and EAD taught with examples.
8. PARTLY (N012, N017) — Covers outright default; misses delayed repayments from large borrowers signalling credit risk in reports.
9. COVERED (N086–N088) — CreditMetrics mark-to-market transition matrix and forward-spread revaluation covered.
10. COVERED (N085–N108) — Three core credit risk models CreditMetrics, KMV, and Altman Z-Score covered.
11. PARTLY (N076) — Mentions RAROC pricing and hurdle rate; omits RAROC and EVA formulas and calculation.
12. COVERED (N061–N067) — PD, EAD, LGD, and Expected Loss formula and definitions taught.
13. COVERED (N086) — J.P. Morgan's CreditMetrics model explicitly taught.
14. COVERED (N061–N070) — Expected Loss formula PD times EAD times LGD taught; video speaker error flagged.

```
N017 + | In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk before outright default happens, because cash-flow strain weakens repayment capacity. [FACT?]
N017 + | For example, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for formal default.
N017 + | Identifying credit risk from borrower repayment delays and loan-level risk came up in past exams in June 2026 and December 2026.
N017 + | Watch how the examiner frames this in a risk-report case: delayed repayments are buried alongside liquidity or market numbers, so link borrower payment delays directly to credit risk, not liquidity or operational risk.
N062 | P-D, or Probability of Default, is the one-year chance of default. L-G-D, or Loss Given Default, is the loss percentage if default occurs: one minus recovery rate. [FACT?]
N062 + | The full forms of P-D, L-G-D, and E-A-D and the Expected Loss formula came up in past exams in June 2023 and June 2026.
N062 + | Watch two frequent traps on option-less Expected Loss numericals: multiplying by recovery rate or one minus L-G-D instead of L-G-D, and mixing up crore and lakh in the final answer.
N073 + | Now let's work a full branch case in today's exam style across three different loan types, where you derive intermediate figures first.
N073 + | Deccan Polymers Limited holds three facilities at your branch. Facility one is a forty crore term loan, fully drawn, P-D two per cent, recovery rate sixty per cent.
N073 + | Facility two is a cash credit limit with fifteen crore drawn, twenty-five crore undrawn at a twenty per cent credit conversion factor, P-D two per cent, recovery rate sixty per cent.
N073 + | Facility three is a thirty crore performance guarantee at a fifty per cent credit conversion factor, P-D two per cent, recovery rate fifty per cent.
N073 + | Step one, term loan Expected Loss. First find L-G-D: press one hundred, minus sixty, equals forty per cent. Now press forty, times two percent, times forty percent, equals. [hold 6s] Zero point three two crore, or thirty-two lakh.
N073 + | Step two, cash credit E-A-D. Convert the undrawn portion first: press twenty-five, times twenty percent, equals five crore, plus fifteen drawn, equals. [hold 6s] Twenty crore E-A-D.
N073 + | Now cash credit Expected Loss: press twenty, times two percent, times forty percent, equals. [hold 6s] Zero point one six crore, or sixteen lakh.
N073 + | Step three, performance guarantee E-A-D. Press thirty, times fifty percent, equals. [hold 5s] Fifteen crore.
N073 + | Guarantee L-G-D is one hundred minus fifty, which is fifty per cent. Now press fifteen, times two percent, times fifty percent, equals. [hold 6s] Zero point one five crore, or fifteen lakh.
N073 + | Step four, total borrower Expected Loss across all three facilities. Press zero point three two, plus zero point one six, plus zero point one five, equals. [hold 5s] Zero point six three crore, or sixty-three lakh.
N073 + | Notice how each facility type changes E-A-D before you ever touch the Expected Loss formula: term loans use drawn balance, working capital adds undrawn times C-C-F, and guarantees convert face value via C-C-F.
N076 + | Let's write both formulas cleanly. R-A-R-O-C equals Risk-Adjusted Return divided by Economic Capital, where Risk-Adjusted Return is Interest Income plus Fee Income minus Operating Cost minus Expected Loss. [FACT?]
N076 + | Economic Value Added, or E-V-A, equals Risk-Adjusted Return minus the capital charge, which is Economic Capital times Cost of Capital. [FACT?]
N076 + | Why do both matter? Expected Loss is deducted first as a normal business cost, and E-V-A checks whether the remaining return beats the bank's cost of capital to create shareholder value.
N076 + | Take a quick example. Interest income ninety-five crore, fee income fifteen crore, operating cost thirty crore, Expected Loss twenty crore, economic capital two hundred fifty crore, cost of capital fourteen per cent.
N076 + | Step one, Risk-Adjusted Return: press ninety-five, plus fifteen, minus thirty, minus twenty, equals. [hold 6s] Sixty crore.
N076 + | Step two, R-A-R-O-C: press sixty, divided by two hundred fifty, times one hundred, equals. [hold 6s] Twenty-four per cent.
N076 + | Step three, capital charge and E-V-A: press two hundred fifty, times fourteen percent, equals thirty-five crore. Now press sixty, minus thirty-five, equals. [hold 6s] Twenty-five crore E-V-A.
N076 + | Watch two examiner traps here: forgetting to deduct Expected Loss before dividing by economic capital, and confusing percentage R-A-R-O-C with rupee E-V-A.
N086 + | Identifying CreditMetrics as J-P Morgan's model came up repeatedly in past exams in June 2023 and June 2026.
N086 + | In multi-statement and NOT questions, examiners often swap model mechanics—attributing equity-as-a-call-option to CreditMetrics when that belongs to K-M-V.
N094 + | Watch the direction trap in statement questions: examiners sometimes state that a higher Zed-score indicates higher default risk, when higher actually means safer.
N108 + | Past-exam round, seven fresh questions. Question one, no options: a term loan has E-A-D of eighty crore, P-D of four per cent, and recovery rate of seventy-five per cent. Type Expected Loss in lakh. [hold 10s]
N108 + | Eighty lakh. L-G-D is twenty-five per cent, so eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
N108 + | Question two, statements one, two, and three. One: CreditMetrics was developed by J-P Morgan. Two: CreditMetrics captures only outright default, not downgrades. Three: K-M-V treats equity as a call option on firm assets. Which are correct? [hold 8s]
N108 + | Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
N108 + | Question three, NOT question. Which is NOT a credit risk source under R-B-I's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike? [hold 7s]
N108 + | A general interest-rate hike. That is market interest-rate risk, whereas the other three arise from borrower or counterparty credit risk.
N108 + | Question four, branch case. A quarterly risk report shows three large infrastructure borrowers delaying principal and interest repayments by forty-five days. Which risk does this signal, and what does P-D stand for? [hold 7s]
N108 + | Credit risk, and P-D stands for Probability of Default. Delayed repayments from large borrowers point to weakening credit quality and higher default probability.
N108 + | Question five, no options. A cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty per cent credit conversion factor, P-D of three per cent, and L-G-D of fifty per cent. Type Expected Loss in lakh. [hold 12s]
N108 + | Sixty lakh. E-A-D is thirty plus ten, which is forty crore, and forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
N108 + | Question six, no options. A lending desk reports interest income of one hundred twenty crore, fee income of ten crore, operating cost of thirty-five crore, Expected Loss of fifteen crore, economic capital of two hundred crore, and cost of capital of fifteen per cent. Find R-A-R-O-C and E-V-A. [hold 15s]
N108 + | R-A-R-O-C is forty per cent and E-V-A is fifty crore. Risk-adjusted return is eighty crore over two hundred crore capital, minus a thirty crore capital charge.
N108 + | Question seven, EXCEPT question. All are true EXCEPT one: a higher Altman Zed-score means lower default risk; E-B-I-T over assets carries the highest weight at three point three; bank capital covers Expected Loss; and pricing plus provisions cover Expected Loss. [hold 8s]
N108 + | Bank capital covers Expected Loss is false. Bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
```

## Facts to add

- Delayed repayments or overdue instalments from large borrowers in a bank's risk report signal credit risk prior to formal default (`N017 +`).
- Standard full forms: PD = Probability of Default; LGD = Loss Given Default (`N062`).
- RAROC formula: `RAROC = (Interest Income + Fee Income - Operating Cost - Expected Loss) / Economic Capital` (`N076 +`).
- EVA formula: `EVA = Risk-Adjusted Return - (Economic Capital * Cost of Capital)` (`N076 +`).

## Facts to check

- Row 14 recall video (`https://youtu.be/ucwOuzl8aaY` at `[44:59]`): speaker misstated the Expected Loss formula using `1 - LGD` instead of `LGD` (where `LGD = 1 - Recovery Rate`). The correct formula is `EL = PD * LGD * EAD`.
- `B10_facts.md` is currently empty (`no fact sheet found`); verify and populate the fact sheet for B10, including confirming the RBI April 2026 Expected Credit Loss and Credit Risk Standardised Directions effective date (1 April 2027) already cited in N077–N078.

## Numbers checked

- **Deccan Polymers Branch Case (`N073 +`)**:
  - Term Loan: LGD = `100% - 60% = 40%`; EL = `40 * 2% * 40% = 0.80 * 0.40 = 0.32 cr = 32 lakh`. Cross-check: `0.02 * 0.40 * 40 = 0.32 cr`.
  - Cash Credit: Undrawn credit equivalent = `25 * 20% = 5 cr`; EAD = `15 + 5 = 20 cr`; EL = `20 * 2% * 40% = 0.16 cr = 16 lakh`. Cross-check: `20 * 0.008 = 0.16 cr`.
  - Performance Guarantee: EAD = `30 * 50% = 15 cr`; LGD = `100% - 50% = 50%`; EL = `15 * 2% * 50% = 0.15 cr = 15 lakh`. Cross-check: `15 * 0.01 = 0.15 cr`.
  - Total Portfolio EL: `0.32 + 0.16 + 0.15 = 0.63 cr = 63 lakh`. Cross-check: `32 + 16 + 15 = 63 lakh`.
- **RAROC & EVA Worked Example (`N076 +`)**:
  - Risk-Adjusted Return = `95 + 15 - 30 - 20 = 110 - 50 = 60 cr`.
  - RAROC = `(60 / 250) * 100 = 24%`. Cross-check: `250 * 0.24 = 60`.
  - Capital Charge = `250 * 14% = 35 cr`; EVA = `60 - 35 = 25 cr`. Cross-check: `(24% - 14%) * 250 = 10% * 250 = 25 cr`.
- **Past-Exam Round Q1 (`N108 +`)**:
  - LGD = `100% - 75% = 25%`; EL = `80 * 4% * 25% = 3.2 * 0.25 = 0.80 cr = 80 lakh`. Cross-check: `0.04 * 0.25 * 80 = 0.80 cr`.
- **Past-Exam Round Q5 (`N108 +`)**:
  - EAD = `30 + (20 * 50%) = 30 + 10 = 40 cr`; EL = `40 * 3% * 50% = 1.2 * 0.50 = 0.60 cr = 60 lakh`. Cross-check: `40 * 0.015 = 0.60 cr`.
- **Past-Exam Round Q6 (`N108 +`)**:
  - Risk-Adjusted Return = `120 + 10 - 35 - 15 = 130 - 50 = 80 cr`.
  - RAROC = `(80 / 200) * 100 = 40%`. Cross-check: `200 * 0.40 = 80`.
  - Capital Charge = `200 * 15% = 30 cr`; EVA = `80 - 30 = 50 cr`. Cross-check: `(40% - 15%) * 200 = 25% * 200 = 50 cr`.
- **Recall Rows Verified**:
  - Row 7: `15% * 80% * 90 = 0.12 * 90 = 10.8` (matches claimed answer).
  - Row 11: Return = `180 + 20 - 50 - 30 = 120 cr`; RAROC = `120 / 400 = 30%`; EVA = `120 - (400 * 12%) = 120 - 48 = 72 cr` (matches claimed answer).
