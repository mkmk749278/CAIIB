---

## repo: CAIIB id: C08b rows: 10 covered_before: 2 partly_before: 5 missing_before: 2 outdated: 0 mismapped: 1 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N072, N082 · Mentioned near/far legs only; added explicit first-leg vs second-leg Sell-Buy and Buy-Sell rules. Row 2 · PARTLY · N072, N082 · Same near/far gap; added explicit first-leg spot and second-leg forward mechanics plus ALM mapping. Row 3 · PARTLY · N014–N023, N046–N054 · Had single-step IRS sum only; added full 5-part treasury swap case study after N082a. Row 4 · COVERED · N014–N023, N030–N038a, N046–N060a · Plain-vanilla IRS, basis swaps, OIS, market-makers, and ALM hedging already covered. Row 5 · COVERED · N014–N016a, N038–N038a, N050–N054 · Fixed-floating exchange and core hedging purpose already taught; added June 2026 mention. Row 6 · PARTLY · N072, N082 · Covered Sell-Buy rupee funding only; added full simultaneous spot-and-forward USD/INR FX swap definition. Row 7 · MISSING · N079a + · Added 10-day Buy-Sell FX swap covered interest arbitrage worked sum and July 2024 mention. Row 8 · PARTLY · N014–N029, N046–N060, N083–N087 · Had two quick calls only; added full 5-step derivatives and swaps case study after N082a. Row 9 · MISMAPPED → Module A (Forex forward bills) · — · Merchant forward-bill ascending/descending swap points belong in Module A; no line added. Row 10 · MISSING · N079a + · Added annualised 365-day FX swap interest arbitrage formula, traps, and fresh option-less drill sum.

## Edits

```
N016a + | Interest rate swaps and their core hedging purpose showed up in June 2026, and fixed-and-floating legs returned as a full five-mark case in December 2026.
N016a + | Earlier papers settled for direct definitions, but recent papers bundle swaps into multi-step cases and option-less typed sums where confusing the fixed payer with the fixed receiver flips your sign.
N033 | Since 4 August 2025, Overnight MY-bor uses the first three hours of call trades on NDS-CALL, from nine to twelve noon, and publishes by twelve forty-five.
N033 + | Watch out for two outdated textbook traps: the old NSE-polled MY-bor announced around nine fifty, and the earlier one-hour window published at ten forty-five—both are gone.
N033 + | Similarly, old LIBOR-linked MIFOR ceased after 30 June 2023; only Modified MIFOR is live today.
N038a + | To tell a non-retail corporate from a retail one: a resident firm with at least five hundred crore net worth or one thousand crore turnover counts as non-retail, along with regulated financial entities.
N038a + | Every standard over-the-counter rupee interest rate derivative must be reported to C-C-I-L's Trade Repository within thirty minutes.
N072 + | The first and second legs of a forex swap came up in December 2026.
N072 + | In a dollar-rupee F-X swap, you enter two simultaneous opposite deals in the same currency pair: the first leg, or near leg, settles spot, and the second leg, or far leg, reverses it on a pre-agreed forward date with no interim interest.
N072 + | Name the swap by the dollar side: a Sell-Buy swap sells dollars on the first leg to raise rupees and buys dollars back on the second leg; a Buy-Sell swap buys dollars on the first leg to deploy surplus rupees and sells dollars forward on the second leg.
N072 + | Under R-B-I's 2025 A-L-M Directions, Buy-Sell swap funds up to one year sit under Volatile Liabilities, while Sell-Buy swap funds up to one year sit under Temporary Assets.
N079a + | Now flip the counter. Swapping surplus rupees into dollars for a short deposit and comparing the annualised gain against local lending appeared in July 2024.
N079a + | Say a desk has surplus rupees for ten days and can lend locally at five point zero zero per cent a year. Instead, it does a Buy-Sell F-X swap: buys dollars spot at eighty-four, invests them abroad at two point five zero per cent, and sells ten days forward at eighty-four point zero nine.
N079a + | First find the annualised swap yield on a three-sixty-five-day year. On your calculator, press zero point zero nine, divided by eighty-four, times three sixty-five, divided by ten, times one hundred, equals. What percentage do you get? [hold 5s]
N079a + | Three point nine one per cent. Now add the two point five zero per cent foreign dollar deposit rate: your total swapped return is six point four one per cent.
N079a + | Subtract the five point zero zero per cent local rupee lending rate. What is the net annualised arbitrage gain? [hold 3s]
N079a + | One point four one per cent a year. Watch two traps: always use a three-sixty-five-day year, and never forget to subtract the domestic lending rate at the end.
N079a + | In live interbank markets, active swap pricing enforces covered interest parity so risk-free arbitrage rarely lasts, but the formula still comes up as an exam numerical.
N082a + | Swaps have turned into multi-question cases both in June 2023 and again in December 2026, often asking you to work out intermediate figures without options.
N082a + | Try a full treasury case. Deccan Commercial Bank holds one hundred fifty crore rupees of five-year fixed corporate loans earning nine point two zero per cent, funded by one hundred fifty crore of six-month deposits linked directly to a floating benchmark.
N082a + | Rates are expected to climb, so Deccan enters a one hundred fifty crore plain-vanilla rupee I-R-S with a market-maker at seven point one zero per cent fixed against that floating benchmark, on an Actual over three-sixty-five basis.
N082a + | Step one: is Deccan's six-month repricing gap positive or negative, and should Deccan act as the swap buyer paying fixed or the swap seller receiving fixed? [hold 4s]
N082a + | Rate-sensitive liabilities exceed rate-sensitive assets, so the gap is negative. To protect against rising rates, Deccan becomes the swap buyer: pay seven point one zero per cent fixed and receive floating.
N082a + | Step two: at the end of a one-hundred-and-eighty-day reset period, the floating benchmark fixes at seven point six zero per cent. Who pays whom, and by how many basis points? [hold 4s]
N082a + | Floating is higher than fixed by zero point five zero per cent, or fifty basis points, so the market-maker pays Deccan.
N082a + | Step three, no options: calculate Deccan's exact net rupee receipt for the one-hundred-and-eighty-day period. Press one fifty crore, times zero point five zero, per cent, times one eighty, divided by three sixty-five, equals. [hold 8s]
N082a + | Thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
N082a + | Step four: because Deccan's floating swap receipt cancels its floating deposit cost, what net interest spread has Deccan locked in? [hold 4s]
N082a + | Two point one zero per cent: nine point two zero per cent loan yield minus seven point one zero per cent fixed swap rate.
N082a + | Step five: at maturity, does Deccan wire the one hundred fifty crore principal to the market-maker? [hold 3s]
N082a + | Never. An interest rate swap exchanges only net interest; notional principal never changes hands.
N087 + | Before we close, run a seven-question exam drill mixing statements, negative traps, mini-cases, and option-less sums.
N087 + | Question one, statements. Statement one: in a rupee I-R-S, notional principal is exchanged at maturity. Statement two: an O-I-S settles against a daily compounded overnight rate like F-B-I-L Overnight MY-bor or S-O-R-R. Statement three: any resident corporate can use a MY-bor O-I-S to hedge. Which statements are correct? [hold 5s]
N087 + | Two and three only: notional principal is never exchanged in an interest rate swap.
N087 + | Question two, spot the exception. Under R-B-I's 2025 Rupee Interest Rate Derivatives Directions, which of these is NOT permitted: A, a scheduled bank warehousing a swap without underlying risk; B, a firm with twelve hundred crore turnover trading a MY-bor swap without an underlying exposure; C, that same firm entering a Modified MIFOR swap for trading without an underlying exposure; or D, a retail firm hedging a loan with a S-O-R-R O-I-S? [hold 5s]
N087 + | Option C: Modified MIFOR swaps are hedging only for every user, even non-retail firms.
N087 + | Question three, no options. A bank has surplus rupees for fifteen days and can lend locally at five point zero zero per cent. Or it buys dollars spot at eighty, invests abroad at two point eight zero per cent, and sells fifteen days forward at eighty point one two. On a three-sixty-five-day year, what is the annualised arbitrage gain in per cent, to two decimal places? [hold 10s]
N087 + | One point four five per cent: swap yield is zero point one two divided by eighty, times three sixty-five over fifteen, times one hundred, which is three point six five per cent; add two point eight zero per cent and subtract five point zero zero per cent.
N087 + | Question four, legs and balance sheet. A bank runs a ninety-day dollar-rupee Sell-Buy F-X swap to raise rupees. What happens on the first leg and the second leg, and where does it sit under R-B-I's 2025 A-L-M stock ratios? [hold 5s]
N087 + | First leg sells dollars spot for rupees, second leg buys dollars forward to return rupees, and under 2025 A-L-M rules a Sell-Buy swap up to one year counts under Temporary Assets.
N087 + | Question five, mini-case. An Indian importer takes a five-year euro loan at a fixed rate and wants to hedge only the final bullet principal repayment, leaving periodic interest unhedged. Which currency swap fits? [hold 4s]
N087 + | A Principal-Only Swap, or P-O-S, which removes principal currency risk while leaving coupon risk open.
N087 + | Question six, no options and watch the counter. Bank X enters a twenty-five-crore rupee I-R-S as the swap seller at six point eight zero per cent fixed for one hundred eighty-two days on an Actual over three-sixty-five basis. Floating resets at seven point two zero per cent. Who pays whom, and how much? [hold 10s]
N087 + | Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise: the swap seller receives fixed and pays floating, so when floating exceeds fixed by zero point four zero per cent, Bank X pays.
N087 + | Question seven, find the false statement. A, F-B-I-L publishes Overnight MY-bor by twelve forty-five from the first three hours of NDS-CALL trades; B, old LIBOR-linked MIFOR ended after 30 June 2023; C, a bank may swap its fixed rupee Tier two bonds into a floating foreign-currency liability; D, standard OTC rupee I-R-D trades are reported to C-C-I-L within thirty minutes. Which one is false? [hold 5s]
N087 + | Statement C is false: R-B-I bars banks from swapping Innovative Tier one or Tier two rupee bonds into floating foreign-currency liabilities.
```

## Facts to add

none

## Facts to check

- `C08b_lines.txt` line `N033` spelled out the year as "August twenty twenty-five"; replaced with "4 August 2025" in `## Edits` (matching `[F18]`).
- `C08b_recalls.csv` Row 9 (`OB-7oyn1p7E [10:24]`) is a Module A merchant forward-bill numerical on ascending/descending swap points, not a C08b swap topic; flagged as `MISMAPPED` with no line added.
- `C08b_recalls.csv` Rows 7 and 10 (`hLkB870djrQ [35:13]`, `rvwGX0h842c [20:32]`) use the additive approximation `(0.06 / 75.00) × (365 / 7) × 100 + 0.20% − 3.00% = 1.37%`; verified that exact compounded return also rounds to `1.37%` (`1.3716%`).
- `C08b_facts.md` `[F28]` flags that the 20%-of-MVE Pillar II outlier line was not located in ALM25 paras 251–263 and is unvoiced; kept unvoiced in `## Edits`.

## Numbers checked

- **Recall Rows 7 & 10 (7-day USD/INR interest arbitrage)**:
  - Check 1 (additive): `(75.06 − 75.00) / 75.00 × (365 / 7) × 100 = 4.1714%`; `4.1714% + 0.20% − 3.00% = 1.3714%` → **1.37%**.
  - Check 2 (exact compounded): `((1 + 0.002 × 7 / 365) × (75.06 / 75.00) − 1) × (365 / 7) × 100 − 3.00% = 1.3716%` → **1.37%**.
- **Teaching example (`N079a +`, 10-day Buy-Sell FX swap arbitrage)**:
  - Check 1 (additive): `(84.09 − 84.00) / 84.00 × (365 / 10) × 100 = 3.9107%` (`3.91%`); `3.9107% + 2.50% − 5.00% = 1.4107%` → **1.41%**.
  - Check 2 (exact compounded): `((1 + 0.025 × 10 / 365) × (84.09 / 84.00) − 1) × (365 / 10) × 100 − 5.00% = 1.4134%` → **1.41%**.
- **Treasury Case Study (`N082a +`, ₹150 crore IRS, 180/365 days)**:
  - Side of counter: Negative repricing gap (floating liabilities > floating assets) + rising rates → Deccan is swap buyer (pays 7.10% fixed, receives floating). Floating (7.60%) > fixed (7.10%) by 0.50% (50 bps) → market-maker pays Deccan.
  - Check 1 (direct): `1,50,00,00,000 × 0.005 × (180 / 365) = 75,00,000 × 0.49315068 = ₹36,98,630.14`.
  - Check 2 (exact decimal): `(1500000000 × 0.005 × 180) / 365 = 1350000000 / 365 = 3698630.136986...` → **₹36,98,630.14**.
  - Locked spread: `9.20% − 7.10% = 2.10%` (floating swap receipt cancels floating deposit cost).
- **Past-Exam Round Q3 (`N087 +`, 15-day Buy-Sell FX swap arbitrage)**:
  - Check 1 (additive): `(80.12 − 80.00) / 80.00 × (365 / 15) × 100 = 0.0015 × 24.333333 × 100 = 3.6500%` (`3.65%`); `3.65% + 2.80% − 5.00% = 1.4500%` → **1.45%**.
  - Check 2 (exact compounded): `((1 + 0.028 × 15 / 365) × (80.12 / 80.00) − 1) × (365 / 15) × 100 − 5.00% = 1.4542%` → **1.45%**.
- **Past-Exam Round Q6 (`N087 +`, ₹25 crore IRS, swap seller, 182/365 days)**:
  - Side of counter: Bank X is swap seller (receives 6.80% fixed, pays floating). Floating (7.20%) > fixed (6.80%) by 0.40% (40 bps) → Bank X pays.
  - Check 1 (direct): `25,00,00,000 × 0.004 × (182 / 365) = 10,00,000 × 0.49863014 = ₹4,98,630.14`.
  - Check 2 (exact decimal): `(250000000 × 0.004 × 182) / 365 = 182000000 / 365 = 498630.136986...` → **₹4,98,630.14**.
