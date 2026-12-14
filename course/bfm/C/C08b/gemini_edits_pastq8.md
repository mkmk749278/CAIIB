---

## repo: CAIIB id: C08b rows: 10 covered_before: 2 partly_before: 5 missing_before: 2 outdated: 0 mismapped: 1 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N072, N082 · Mentioned near/far legs only; added explicit first-leg vs second-leg Sell-Buy and Buy-Sell rules. Row 2 · PARTLY · N072, N082 · Same near/far gap; added explicit first-leg spot and second-leg forward mechanics plus ALM mapping. Row 3 · PARTLY · N014–N023, N046–N054 · Had single-step IRS sum only; added full 5-part treasury swap case study after N082a. Row 4 · COVERED · N014–N023, N030–N038a, N046–N060a · Plain-vanilla IRS, basis swaps, OIS, market-makers, and ALM hedging already covered. Row 5 · COVERED · N014–N016a, N038–N038a, N050–N054 · Fixed-floating exchange and core hedging purpose already taught; added June 2026 mention. Row 6 · PARTLY · N072, N082 · Covered Sell-Buy rupee funding only; added full simultaneous spot-and-forward USD/INR FX swap definition. Row 7 · MISSING · N079a + · Added 10-day Buy-Sell FX swap covered interest arbitrage worked sum and July 2024 mention. Row 8 · PARTLY · N014–N029, N046–N060, N083–N087 · Had two quick calls only; added full 5-step derivatives and swaps case study after N082a. Row 9 · MISMAPPED → Module A (Forex forward bills) · — · Merchant forward-bill ascending/descending swap points belong in Module A; no line added. Row 10 · MISSING · N079a + · Added annualised 365-day FX swap interest arbitrage formula, traps, and fresh option-less drill sum.

## Edits

```
N016a + | Swaps keep coming. June twenty twenty-six asked what an interest rate swap is for, and December twenty twenty-six set a five-mark case on its fixed and floating legs.
N033 + | Two older book lines are now traps: MY-bor polled by the stock exchange around nine fifty, and the one-hour window from nine to ten. Both are gone.
N033 + | And the old MIFOR linked to LIBOR stopped after thirty June twenty twenty-three. Only Modified MIFOR is live today.
N072 + | December twenty twenty-six asked about the first and second legs of a forex swap. The first leg, the near one, settles now; the second, the far one, reverses it on a fixed future date.
N072 + | Name the swap by what happens to the dollar first. Meera's is a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
N082a + | Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore of five-year fixed loans earning nine point two zero per cent, funded by six-month deposits that move with a floating benchmark.
N082a + | Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero per cent fixed against that benchmark, on an actual by three sixty-five basis.
N082a + | Step one: which side does Coastal Bank take?
N082a + | It pays fixed and receives floating. Its gap is negative, so rising rates hurt, and the floating it receives covers its deposit cost.
N082a + | Step two: after one hundred eighty days the benchmark fixes at seven point six zero per cent. Who pays whom, and how much? Fifty basis points on one fifty crore, times one eighty, over three sixty-five.
N082a + | The other side pays Coastal Bank thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
N082a + | Step three: what spread has it locked in, and does the one hundred fifty crore ever change hands?
N082a + | Two point one zero per cent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.
N087 + | Now five questions in the forms the papers use. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an O-I-S is settled against a daily compounded overnight rate. Three: any resident company may use a MY-bor O-I-S to hedge. Which are correct?
N087 + | Two and three. The notional never moves.
N087 + | Question two, type the answer. A bank has spare rupees for fifteen days and can lend them at five per cent. Instead it buys dollars spot at eighty, invests them abroad at two point eight zero per cent, and sells them fifteen days forward at eighty point one two. Its gain a year, to two decimals?
N087 + | One point four five per cent. Twelve paise over eighty, times three sixty-five over fifteen, times a hundred, is three point six five. Add two point eight zero, take away five. A sum just like this came in July twenty twenty-four.
N087 + | Question three: a ninety-day sell-buy dollar-rupee swap. What happens on each leg?
N087 + | The first leg sells dollars now for rupees; the second buys the dollars back on day ninety.
N087 + | Question four, type the answer. Bank X is the swap seller at six point eight zero per cent fixed on twenty-five crore, for one hundred eighty-two days. Floating resets at seven point two zero. Who pays, and how much?
N087 + | Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise. The seller receives fixed and pays floating, and floating is forty basis points higher.
N087 + | Question five: which is false? R-B-I bars banks from swapping their Tier two rupee bonds into foreign-currency liabilities; standard rupee rate swaps are reported to C-C-I-L within thirty minutes; banks may swap Tier two bonds freely.
N087 + | The last. Banks cannot swap their Tier one or Tier two bonds that way.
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
