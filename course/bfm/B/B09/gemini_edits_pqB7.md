repo: CAIIB id: B09 rows: 30 covered_before: 3 partly_before: 6 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. MISMAPPED → B09b — General VaR theory and measurement methods are taught in B09b.
2. PARTLY — N072-N075, N080 cover oil surge and hedges; missing exact term portfolio diversification.
3. MISMAPPED → B09b — General VaR theory and measurement methods are taught in B09b.
4. MISMAPPED → B09b — General VaR theory and measurement methods are taught in B09b.
5. MISMAPPED → B09b — General VaR theory and measurement methods are taught in B09b.
6. MISMAPPED → B09b — General VaR theory and measurement methods are taught in B09b.
7. MISMAPPED → B09b — Price volatility formula, VaR calculations, and BPV formula belong to B09b.
8. MISMAPPED → B11 — CreditMetrics is a credit risk model taught in the credit risk lesson.
9. COVERED — N063-N064 cover losses in treasury securities from price moves as market risk.
10. MISMAPPED → B09b — Volatility and multi-day VaR scaling with square root of time are B09b.
11. MISMAPPED → B09b — General VaR questions belong to B09b; B09 uses VaR only as a limit.
12. MISMAPPED → B09b — BCBS 1996 Market Risk Amendment 99% and 10-day VaR parameters are B09b.
13. COVERED — N009-N010 state that market risk is also known as price risk.
14. MISMAPPED → B09b — Historical simulation VaR method and normality assumption are taught in B09b.
15. MISMAPPED → B09b — VaR approaches (correlation, historical simulation, Monte Carlo) are taught in B09b.
16. PARTLY — N009-N010 give price risk; missing warning that it appears without options.
17. MISMAPPED → B09b — Multi-statement comparison of VaR calculation approaches belongs to B09b.
18. COVERED — N009-N010 state that market risk is also known as price risk.
19. MISMAPPED → B09b — General VaR questions belong to B09b; B09 uses VaR only as a limit.
20. MISMAPPED → B09b — Multi-day VaR and volatility scaling using square root of days are B09b.
21. MISMAPPED → B09b — General VaR questions belong to B09b; B09 uses VaR only as a limit.
22. PARTLY — N026-N055 cover treasury controls; missing broker-principal, rate reasonability, AFS limits, numerical case.
23. MISMAPPED → B09b — Interpreting overnight forex VaR at 95% confidence belongs to B09b.
24. MISMAPPED → B09b — Monte Carlo simulation definition for VaR and stress testing belongs to B09b.
25. MISMAPPED → B09b — Correlation approach to Value at Risk is taught in B09b.
26. MISMAPPED → B09b — Multi-statement comparison of VaR approaches belongs to B09b.
27. PARTLY — N004, N042 introduce VaR intuitively; missing formal definition and 95-99% confidence range.
28. MISMAPPED → B09b — BCBS Market Risk Amendment 99%, 10-day, and 1-year data rules are B09b.
29. PARTLY — N004, N045, N051 omit VaR's 95-99% confidence range, defined horizon, normal-market assumption.
30. PARTLY — N051 notes VaR fails in extreme markets; missing exact phrase assumes normal market conditions.

```
N007 + | Notice BIS covers both on-balance-sheet and off-balance-sheet positions, so a forward or swap on the desk carries market risk just like a bond.
N010 | Price risk. R-B-I's own note calls it that. This other name for market risk has come up in past exams, including June 2023 and December 2024.
N010 + | Watch how the examiner frames it: this one has also appeared without options, so remember the exact two-word phrase, price risk, and do not mix it up with basis risk or credit risk.
N016 + | In an exam numerical, the table often lists both positive and negative swap values; ignore the negative ones and add only the positive mark-to-market figures to get your bank's credit exposure.
N029 + | Two broker rules that trip candidates up in statement questions: brokers must never act as principals on a deal, and broker notes must go straight to the back office the same day, alongside strict client confidentiality.
N029 + | The dealing room may also hold a small discretionary proprietary limit approved by the Risk Management Committee, never self-sanctioned by the desk.
N033 + | Ideally, the middle office also serves as ALCO's secretariat; in an EXCEPT or statement question, any line saying the middle office reports to the head of treasury is the false one.
N039 | Market risk and treasury operations have come up as a three-mark set in past exams, including June 2023, hitting middle office duties like independent monitoring, checking limits, marking positions to market, stress tests and reporting.
N043 + | Accrual books, including Available for Sale securities, also carry appropriate sensitivity limits, and desks can add extra limits such as basis risk limits where needed.
N045 + | In plain terms, Value at Risk measures the probable market-risk loss on a portfolio over a defined time period at a chosen confidence level, usually 95 to 99 percent, under normal market conditions.
N045 + | For example, a one-day VaR of 5 crore at 99 percent confidence means that on 99 normal trading days out of 100, losses should not exceed 5 crore, leaving a 1 percent tail chance of a worse day.
N045 + | Because VaR expresses risk in a single rupee number, it is comparable across desks and can be back-tested; just watch the examiner's trap of swapping the 99 percent confidence level with the 1 percent tail probability.
N050 + | R-B-I calls that independent price check a rate reasonability process, so no dealer can book an off-market trade and hide a loss.
N051 + | That is VaR's major limitation in exam questions: it assumes normal market conditions, so in a crash or liquidity freeze it understates loss; never pick an option saying stress tests replace VaR.
N064 | Market risk, plainly. This exact risk-report scenario has come up in past exams, including June 2026.
N064 + | In a risk-report case, separate the cause: a drop in security prices points to market risk, a borrower default points to credit risk, and inability to fund cash outflows points to funding liquidity risk.
N065 + | Another core defence is portfolio diversification, combining holdings that are negatively correlated so a gain in one cushions a loss in another.
N075 | Shorten the duration of the bond book or hedge it with a rate swap; cover open currency positions with forwards or options; and use portfolio diversification with negatively correlated holdings so one shock doesn't hit everything at once.
N080 | That oil line is a favourite. A sudden surge in oil prices and how treasury mitigates it has come up in past exams, including June 2023.
N080 + | Now a branch-style treasury desk case with numbers to derive step by step. Godavari Bank's bond trading book stands at 400 crore rupees, daily volatility is 1.2 percent, the 99 percent confidence multiplier is 2.33, the desk VaR limit is 10 crore, and the book's basis point value is 3.2 lakh per basis point.
N080 + | On the same desk, three interest-rate swaps show mark-to-market values of plus 3.5 crore, minus 2.8 crore, and plus 1.9 crore to Godavari, while one bond position is down 68 lakh against a 60 lakh stop-loss and the dealer wants to wait for tomorrow's auction.
N080 + | Step one: calculate the desk's one-day VaR at 99 percent confidence and check whether the 10 crore limit is breached. [hold 8s]
N080 + | Multiply 400 by 1.2, press percent: 4.8 crore is one standard deviation. Multiply 4.8 by 2.33: 11.184 crore. Subtract 10 from 11.184: an excess of 1.184 crore, so the VaR limit is breached and the middle office must report it upward independently of treasury.
N080 + | Step two: what is Godavari's total current credit exposure on the three interest-rate swaps? [hold 6s]
N080 + | Add only the positive mark-to-market values: 3.5 plus 1.9 equals 5.4 crore. Ignore the minus 2.8 crore swap, because when the value is negative to Godavari, the counterparty carries the credit risk.
N080 + | Step three: by how much has the dealer crossed the stop-loss, and may the dealer wait until tomorrow's auction? [hold 6s]
N080 + | Subtract 60 from 68: 8 lakh over the stop-loss. The dealer cannot wait; the middle office reports the breach upward, and either the position is cut back or a higher authority approves holding it in writing.
N080 + | Step four: if bond yields jump by 0.15 percent today, what is the approximate mark-to-market loss in crore? Watch the units. [hold 6s]
N080 + | Divide 0.15 by 0.01: that is 15 basis points. Multiply 3.2 lakh by 15: 48 lakh. Divide 48 by 100 to convert lakh to crore: 0.48 crore.
N089 + | Now seven exam-style questions, mixed forms. One, typed without options: by what other two-word name is market risk also known in R-B-I's guidance note? [hold 5s]
N089 + | Price risk. Every market factor hits a trading position through a change in its market price.
N089 + | Two, which statements are correct? One: the middle office reports to ALCO independently of treasury. Two: dealers may confirm small routine deals themselves. Three: every dealer must take at least 14 continuous days of leave each year. [hold 7s]
N089 + | Statements one and three only. Even routine deal confirmations must go solely through the back office so no trade can stay hidden.
N089 + | Three, all of the following are true about market-risk models and stress tests EXCEPT: A, models must be certified by someone other than the coder; B, spreadsheet models are covered too; C, stress tests replace VaR in extreme markets; D, stress tests run preferably every quarter. [hold 7s]
N089 + | C is the exception. Stress tests complement VaR rather than replacing it, because VaR assumes normal market conditions.
N089 + | Four, mini-case: a sudden jump in global crude prices pushes bond yields up and weakens the rupee, causing a mark-to-market drop in a bank's securities book. Which risk is triggered, and which broad treasury action cushions a single-factor shock? [hold 7s]
N089 + | Market risk on both interest rates and exchange rates; treasury mitigates it through portfolio diversification, shorter duration, and matched hedges.
N089 + | Five, no options: a bank holds three currency forwards with mark-to-market values of plus 6.2 crore, minus 4.5 crore, and plus 1.3 crore. What is the bank's current credit exposure in crore? [hold 6s]
N089 + | 7.5 crore. Add only positive mark-to-market values, 6.2 plus 1.3; a negative mark-to-market means the bank owes the counterparty.
N089 + | Six, no options: an equity desk holds 250 crore rupees with a daily volatility of 0.8 percent and a 95 percent confidence multiplier of 1.65. What is its one-day VaR in crore? [hold 8s]
N089 + | 3.3 crore. Multiply 250 by 0.8 percent to get 2 crore for one standard deviation, then multiply 2 by 1.65.
N089 + | Seven, which statements are correct? One: a new product without a full Market Risk Product Programme may run temporarily on a Product Transaction Memorandum. Two: funding liquidity risk is the inability to sell a thinly traded bond at market price. Three: in R-B-I's senior management risk report order, timeliness comes first and conciseness comes last. [hold 7s]
N089 + | Statements one and three only. Inability to sell a thinly traded bond at market price is market liquidity risk, not funding liquidity risk.
```

## Facts to add

- None — every added fact is grounded in `B09_facts.md` (F2, F5, F11–F13, F14–F19, F20, F23).

## Facts to check

- `B09_lines.txt` `N039` stated that the middle office's list of duties came up in December 2026, but no December 2026 row in `B09_recalls.csv` covers middle office duties (all 2026-12 rows in `B09_recalls.csv` are VaR, price volatility, and BPV). Replaced in `N039` with the verified June 2023 three-mark Market Risk and Treasury Operations set (row 22).
- `B09_lines.txt` `N010`, `N039`, `N064`, and `N080` spelled out years in words instead of digits; updated to digits (`June 2023`, `December 2024`, `June 2026`).
- 21 of 30 rows in `B09_recalls.csv` belong to other lessons (20 VaR theory/methods/scaling/BCBS 1996 rows → `B09b`; row 8 CreditMetrics → `B11` credit risk models) and should be tracked in those lessons' passes.

## Numbers checked

- **Branch case Step 1 (1-day VaR & limit breach)**:
  - Check 1: 400 x 1.2% = 400 x 0.012 = 4.8 crore; 4.8 x 2.33 = 11.184 crore; 11.184 - 10 = 1.184 crore excess.
  - Check 2: 1.2% x 2.33 = 2.796%; 400 x 0.02796 = 11.184 crore; 11.184 - 10.000 = 1.184 crore excess.
- **Branch case Step 2 (Swap current credit exposure)**:
  - Check 1: Positive MTM only = 3.5 + 1.9 = 5.4 crore (minus 2.8 ignored).
  - Check 2: 3.50 + 1.90 = 5.40 crore.
- **Branch case Step 3 (Stop-loss excess)**:
  - Check 1: 68 - 60 = 8 lakh.
  - Check 2: 60 + 8 = 68 lakh.
- **Branch case Step 4 (BPV loss in crore)**:
  - Check 1: 0.15 / 0.01 = 15 bps; 3.2 x 15 = 48 lakh; 48 / 100 = 0.48 crore.
  - Check 2: 3.2 lakh = 0.032 crore per bp; 0.032 x 15 = 0.48 crore.
- **Past-exam round Q5 (Forward current credit exposure)**:
  - Check 1: Positive MTM only = 6.2 + 1.3 = 7.5 crore (minus 4.5 ignored).
  - Check 2: 6.20 + 1.30 = 7.50 crore.
- **Past-exam round Q6 (1-day VaR at 95% confidence)**:
  - Check 1: 250 x 0.8% = 250 x 0.008 = 2.0 crore; 2.0 x 1.65 = 3.3 crore.
  - Check 2: 0.8% x 1.65 = 1.32%; 250 x 0.0132 = 3.3 crore.
