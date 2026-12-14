repo: CAIIB id: B09 rows: 30 covered_before: 4 partly_before: 2 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. MISMAPPED → B10 — VaR theory belongs in the next class on market risk measurement.
2. PARTLY — Commodity factor (N014, N016) and diversification (N102) miss oil-shock transmission and portfolio-level diversification.
3. MISMAPPED → B10 — VaR theory belongs in the next class on market risk measurement.
4. MISMAPPED → B10 — VaR theory belongs in the next class on market risk measurement.
5. MISMAPPED → B10 — VaR theory belongs in the next class on market risk measurement.
6. MISMAPPED → B10 — VaR theory belongs in the next class on market risk measurement.
7. MISMAPPED → B10 — Price volatility formula, VaR, and BPV belong in the next class.
8. MISMAPPED → B11 — CreditMetrics credit-migration model belongs in credit risk, not market risk.
9. COVERED (N012, N013) — Treasury losses from security price movements defined as market risk.
10. MISMAPPED → B10 — Volatility and multi-day VaR square-root scaling belong in the next class.
11. MISMAPPED → B10 — Value at Risk question belongs in the next class on measurement.
12. MISMAPPED → B10 — BCBS 1996 VaR 99% confidence and 10-day holding period belong in B10.
13. COVERED (N013) — Market risk explicitly identified as price risk.
14. MISMAPPED → B10 — Historical simulation VaR without normality assumption belongs in the next class.
15. MISMAPPED → B10 — Multi-statement VaR approaches (correlation, historical, Monte Carlo) belong in B10.
16. COVERED (N013) — Price risk synonym covered; add note on no-options recall framing.
17. MISMAPPED → B10 — Multi-statement VaR calculation methods belong in the next class on measurement.
18. COVERED (N013) — Market risk explicitly identified as price risk.
19. MISMAPPED → B10 — Value at Risk question belongs in the next class on measurement.
20. MISMAPPED → B10 — Multi-day VaR and volatility square-root calculation belong in the next class.
21. MISMAPPED → B10 — Value at Risk question belongs in the next class on measurement.
22. PARTLY — Treasury office roles (N045–N047) and limits (N064–N073) need a combined operations case.
23. MISMAPPED → B10 — Interpreting 95% overnight USD/INR VaR belongs in the next class.
24. MISMAPPED → B10 — Monte Carlo simulation for VaR scenarios belongs in the next class.
25. MISMAPPED → B10 — Correlation approach to VaR belongs in the next class on measurement.
26. MISMAPPED → B10 — Multi-statement VaR methods and Monte Carlo trap belong in B10.
27. MISMAPPED → B10 — Formal VaR definition belongs in the next class on measurement.
28. MISMAPPED → B10 — BCBS 1996 internal VaR 99% and 10-day parameters belong in B10.
29. MISMAPPED → B10 — VaR definition and treasury measurement parameters belong in the next class.
30. MISMAPPED → B10 — VaR limitation assuming normal market conditions belongs in the next class.

```
N013 + | That exact link — calling market risk price risk and spotting it from treasury security losses — has come up in past exams in June 2023, December 2024, and June 2026.
N013 + | Watch how the exam frames it: one recall asked for the synonym price risk with no options at all, while risk-report cases mix price losses with credit or liquidity distractors.
N016 + | Watch NOT and EXCEPT traps here: interest rate and equity risk sit in the trading book, while foreign exchange and commodities hit both trading and banking books.
N016 + | Take a sudden global oil price surge: as a commodity shock, it pushes inflation and bond yields higher, depressing fixed-rate bond values while pressuring currency rates across desks. [FACT?]
N047 + | Treasury operations and the split between Front, Middle, and Back Office came up as a three-mark set in June 2023.
N047 + | Watch single-word role swaps in multi-statement questions: Front Office only executes within limits, Middle Office monitors risk independently, and Back Office alone handles confirmations and Nostro reconciliation.
N067 + | Watch two numerical traps together: using Tier I alone instead of Tier I plus Tier II, and confusing crore with lakh when comparing a desk's loss or open position against its limit.
N073 + | Let's work a branch treasury case in today's exam style, where you derive total capital before checking limits.
N073 + | Suppose Coast Bank, illustrative, holds three thousand five hundred crore of Tier I capital, one thousand five hundred crore of Tier II capital, and two hundred forty crore of HFT corporate bonds with a three crore stop-loss.
N073 + | Step one: find total capital, then the maximum regulatory NOOPL at twenty-five per cent. [hold 6s]
N073 + | Key three five zero zero, plus, one five zero zero, equals five thousand crore total capital. Then five zero zero zero, multiply, twenty-five, per cent, equals one thousand two hundred fifty crore.
N073 + | Step two: using that same five thousand crore total capital, what is the maximum Aggregate Gap Limit at six times? [hold 4s]
N073 + | Key five zero zero zero, multiply, six, equals thirty thousand crore. Notice how skipping Tier II would understate both ceilings.
N073 + | Step three: bond prices drop one point seven five per cent on the two hundred forty crore book. Find the loss and how far past the three crore stop-loss it sits. [hold 6s]
N073 + | Key two four zero, multiply, one point seven five, per cent, equals four point two crore loss. Then four point two, minus, three, equals one point two crore past stop-loss, or one hundred twenty lakh.
N073 + | Step four: can the head dealer borrow one point two crore of unused stop-loss from another desk to avoid escalating? [hold 4s]
N073 + | No. Limits can never be shifted between desks; the breach escalates promptly to senior management for ratification and elimination.
N102 + | That diversification reaches across asset classes and sectors, not just issuers and maturities, so a sudden shock like a global oil price surge cannot knock down the entire treasury book at once. [FACT?]
N102 + | Using portfolio diversification to cushion a sudden global oil price surge came up in past exams in June 2023.
N113 + | Now a seven-question past-exam round with fresh numbers and traps before our closing map.
N113 + | Question one, no options: in a risk report, losses in treasury positions from security price movements point to market risk — type the two-word synonym market risk is also known by. [hold 4s]
N113 + | Price risk. Market risk is price risk across on- and off-balance-sheet positions affecting both earnings and capital.
N113 + | Question two, which statements are correct? Statement one: HFT securities are fair-valued daily through Profit and Loss. Statement two: foreign exchange risk applies only to the trading book. Statement three: a corporate bond overdue past ninety days as an NPI shifts to credit-risk capital. [hold 6s]
N113 + | Statements one and three only. Foreign exchange and commodity risks span both trading and banking books, not just the trading book.
N113 + | Question three: which of these is NOT a Back Office duty in treasury operations — issuing deal confirmations, Nostro reconciliation, executing trades within discretionary limits, or settling brokerage bills? [hold 5s]
N113 + | Executing trades within discretionary limits. Only Front Office executes trades; Back Office handles confirmations, Nostro reconciliation, and settlements.
N113 + | Question four: a sudden surge in global crude oil prices pushes domestic yields up and widens spreads across energy bonds; besides factor-matched hedging, which broad treasury action cushions the portfolio? [hold 5s]
N113 + | Portfolio diversification across uncorrelated sectors, issuers, and maturities, because spreading exposures stops one commodity shock from overwhelming the book. [FACT?]
N113 + | Question five, no options: River Bank has Tier I capital of two thousand six hundred crore and Tier II capital of one thousand four hundred crore; calculate its maximum regulatory NOOPL in crore. [hold 6s]
N113 + | One thousand crore. Key two six zero zero, plus, one four zero zero, equals four thousand crore total capital; multiply twenty-five, per cent, equals one thousand crore.
N113 + | Question six, no options: a bond desk holds one hundred eighty crore of HFT bonds with a two point five crore stop-loss, and prices fall two per cent; by how many lakh does the loss breach the stop-loss? [hold 6s]
N113 + | One hundred ten lakh. Key one eight zero, multiply, two, per cent, equals three point six crore; minus two point five equals one point one crore, times one hundred equals one hundred ten lakh.
N113 + | Question seven: which statement is NOT true under RBI's market risk governance rules — RMC approves stop-loss limits annually, dealers take two-week continuous leave, the dealing room supplies valuation rates, or stress tests run preferably quarterly? [hold 5s]
N113 + | The dealing room supplies valuation rates. All valuation and VaR rates must come independently from external sources, never from Front Office.
```

## Facts to add

- `B09_facts.md` is currently empty ("no fact sheet found"); create and verify a fact sheet for B09 covering RBI 28 Nov 2025 Market Risk Guidance Note, RBI 2025 Investment Portfolio Directions, NOOPL (25% of total capital), AGL (6x total capital), and treasury office separation.
- After `N016` (`[FACT?]`): Commodity shock transmission — a sudden global oil price surge feeds inflation and higher bond yields, depressing fixed-rate bond values and pressuring currency rates.
- After `N102` and `N113` Q4 (`[FACT?]`): Portfolio diversification across uncorrelated asset classes and sectors (in addition to issuers and maturities) as treasury mitigation against a sudden commodity/oil price shock.

## Facts to check

- `B09_lines.txt` `N027` and `N036` contain an extra word `"the"` after `"RBI's"` (`"RBI's the twenty-first of September..."` and `"RBI's the twenty-eighth of November..."`); verify if narration cleanup is needed in the polish pass.
- `B09_recalls.csv` Row 2 (`2023-06`) lists `"Portfolio diversification"` as the claimed answer for treasury mitigation of a global oil price surge; confirm against the source recall whether factor-matched hedging was excluded from the options.
- `B09_recalls.csv` contains 23 VaR measurement/theory rows (Rows 1, 3–7, 10–12, 14–15, 17, 19–21, 23–30) and 1 CreditMetrics row (Row 8) that belong to B10 and B11 respectively; confirm they are routed to those lessons' recall files so nothing is dropped.

## Numbers checked

- Branch case (after `N073`) — Total capital: `3500 + 1500 = 5000` crore. Second check: `(3000 + 1000) + (500 + 500) = 4000 + 1000 = 5000` crore. Match.
- Branch case (after `N073`) — Max NOOPL (25% of total capital): `5000 × 0.25 = 1250` crore. Second check: `5000 / 4 = 1250` crore. Match.
- Branch case (after `N073`) — Max AGL (6× total capital): `5000 × 6 = 30000` crore. Second check: `(3500 × 6) + (1500 × 6) = 21000 + 9000 = 30000` crore. Match.
- Branch case (after `N073`) — Bond loss (1.75% of 240 crore): `240 × 0.0175 = 4.2` crore. Second check: `(240 × 1%) + (240 × 0.75%) = 2.4 + 1.8 = 4.2` crore. Match.
- Branch case (after `N073`) — Stop-loss breach: `4.2 - 3.0 = 1.2` crore = `1.2 × 100 = 120` lakh. Second check: `420 lakh - 300 lakh = 120` lakh. Match.
- Past-exam round Q5 (after `N113`) — Total capital and Max NOOPL: `2600 + 1400 = 4000` crore; `4000 × 0.25 = 1000` crore. Second check: `4000 / 4 = 1000` crore. Match.
- Past-exam round Q6 (after `N113`) — Bond loss and stop-loss breach in lakh: `180 × 0.02 = 3.6` crore; `3.6 - 2.5 = 1.1` crore = `110` lakh. Second check: `(180 / 50) = 3.6` crore = `360` lakh; `360 - 250 = 110` lakh. Match.
