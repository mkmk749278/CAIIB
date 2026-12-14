---

## repo: CAIIB id: C08 rows: 20 covered_before: 7 partly_before: 6 missing_before: 0 outdated: 0 mismapped: 7 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

- Row 1 · MISMAPPED → Module B (Credit Derivatives) · — · Credit derivatives and protection-buyer risk transfer belong to Module B.
- Row 2 · COVERED · N014–N163 · Core derivatives concepts, OTC versus exchange, forwards, futures, and IRFs covered.
- Row 3 · PARTLY · N099–N106 · Settlement covered; added initial-spot distractor trap and typed-answer framing after N106.
- Row 4 · MISMAPPED → Module C (Options) · — · Options derivative contracts belong to the dedicated Options lesson in Module C.
- Row 5 · PARTLY · N078–N080, N099–N104 · Long loss covered; added explicit payoff formula and initial-spot distractor after N106.
- Row 6 · COVERED · N078–N080 · Long futures loss when expiry settles below contracted price is taught.
- Row 7 · COVERED · N099–N104 · Long futures profit when expiry settles above contracted price is taught.
- Row 8 · PARTLY · N089, N099–N104 · Linear payoff covered; added explicit zero-payoff break-even rule after N106.
- Row 9 · COVERED · N080, N089, N102 · Long buyer gain above strike and loss below strike are taught.
- Row 10 · COVERED · N065–N068 · Short USD futures profit when settlement rate falls lower is worked out.
- Row 11 · MISMAPPED → Module D (NPA / IRAC) · — · Crop-season and 90-day derivative overdue NPA classification belong to Module D.
- Row 12 · PARTLY · N086 · Rewrote N086 to specify simultaneous buy-spot and sell-forward reverse currency exchange.
- Row 13 · MISMAPPED → Module A (Forex Arithmetic) · — · Covered forex interest arbitrage and swap-yield calculations belong to Module A.
- Row 14 · MISMAPPED → Module D (NPA / IRAC) · — · NPA classification norms for crops and derivatives belong to Module D.
- Row 15 · PARTLY · N048–N111 · Forwards and futures taught; added integrated treasury case study after N163 (Options elsewhere).
- Row 16 · MISMAPPED → C09 · Interest-rate and currency swap case studies belong to next lesson C09.
- Row 17 · MISMAPPED → Module A (Forex Arithmetic) · — · Forward bill rates and ascending or descending swap points belong to Module A.
- Row 18 · COVERED · N064–N080, N099–N106, N125–N130 · Daily M2M, currency futures settlement, and IRF hedge numericals are worked out.
- Row 19 · PARTLY · N064–N076, N099–N106, N125–N130 · Single examples exist; added four-step exam-style treasury case study after N163.
- Row 20 · COVERED · N048–N050, N083–N085 · Defines OTC forward exchange contract as binding, non-exchange-traded, fixed-rate future delivery.

## Edits

```
N006 | Derivatives came up in June twenty twenty-three, July twenty twenty-four, December twenty twenty-five and December twenty twenty-six, often as a block of questions, with eight in one full paper. So this class pays.
N106 + | Keep the two settlement rules ready. A buyer gains the final price minus the futures price, times the dollars. A seller gains the futures price minus the final price, times the dollars.
N106 + | And if the final price lands exactly on the futures price, the answer is no profit and no loss. December twenty twenty-five asked all three cases on one contract: above, below and exactly at the price.
N106 + | Those papers also printed the spot rate on the day of the deal, beside the futures price. That is a distractor. Settlement compares only the futures price with the final price.
N163 + | Before Farhan's evening audit, one case where you build each figure yourself. Coromandel Pharma, an exporter, expects seventy-five thousand dollars at month end. Today's spot rate is eighty-five forty. It sells month-end dollar-rupee futures at eighty-six ten.
N163 + | Step one: how many lots, and why sell?
N163 + | Seventy-five lots, at a thousand dollars each. An exporter fears a weaker dollar, so it sells, locking the rate it will sell at.
N163 + | Step two: on the last trading day the F-B-I-L rate is eighty-five sixty-two. Does Coromandel receive or pay, and how much?
N163 + | It receives. The seller gains eighty-six ten minus eighty-five sixty-two: forty-eight paise, times seventy-five thousand dollars, thirty-six thousand rupees. The eighty-five forty spot rate plays no part.
N163 + | Step three: its dollars now fetch less in the market. Does the hedge still work?
N163 + | Yes. The thirty-six thousand rupees received makes up what the weaker dollar takes away, so Coromandel ends close to the eighty-six ten it locked.
N169 + | Now five questions in the forms the papers use. Question one, type the answer. An importer buys thirty lots at eighty-six twenty-five, when spot is eighty-five eighty. The final rate is eighty-five ninety. Profit or loss, and how much?
N169 + | A loss of ten thousand five hundred rupees. Eighty-five ninety minus eighty-six twenty-five is minus thirty-five paise, times thirty thousand dollars. The spot rate is the distractor.
N169 + | Question two, three statements. One: a derivative traded between banks on an electronic trading platform is still over the counter. Two: futures cash moves daily on T plus one and finally on T plus two. Three: currency futures stop trading on the last Wednesday of the month. Which are correct?
N169 + | One and two. The last trading day is two working days before the month ends.
N169 + | Question three, type the answer. A treasury holds four crore of ten-year G-secs and sells Interest Rate Futures at one hundred point eight zero. The futures fall to one hundred point three zero. The gain on the futures?
N169 + | Two lakh rupees. Four crore divided by two lakh is two hundred lots. Fifty paise times two thousand bonds is a thousand rupees a lot, times two hundred.
N169 + | Question four: a regional rural bank wants to quote a bond forward on a ninety-one-day Treasury Bill to a small retail firm. How many rules does that one quote break?
N169 + | Three. A regional rural bank cannot quote bond forwards, a Treasury Bill does not qualify, and the client must be non-retail.
N169 + | Question five: which is not true? A retail user may take a rupee interest-rate derivative without any exposure; a non-retail user may; a market-maker needs no exposure to quote.
N169 + | The first. A retail user may only hedge a real exposure.
```

## Facts to add

- None. Every rule, date, threshold, lot size, and formula added in `## Edits` is verified in `C08_facts.md` (`[F1]`–`[F30]`).

## Facts to check

- Recall Row 3 (`2026-12` Shift 1, `i0xcMQiQoOM` [7:20]): The recall transcript gives `spot 1.25; futures 1.30; maturity rate 1.35` with no `claimed_answer`, no lot size/notional, and no long/short direction. Only the per-unit settlement difference (`1.35 − 1.30 = 0.05`, ignoring the `1.25` initial spot distractor) can be determined from the recall text.
- Recall Rows 5–8 (`2025-12`, `CavhxQyVYfg` [89:21]–[90:53]): All four claimed answers (`Loss of Rs 4,000`, `Loss of Rs 5,000`, `Profit of Rs 2,000`, `No profit, no loss`) are mathematically verified as correct (`(Expiry − 85) × 1,000`, ignoring initial spot `80`).
- Existing script line `N006` originally said "with eight questions in one full paper", which is not directly verified in `C08_recalls.csv` (maximum single-cycle count in `C08_recalls.csv` is 7 rows in `2025-12`); replaced `N006` with the exact verified cycles from `C08_recalls.csv`.

## Numbers checked

- **Case Study Step 1 (Coromandel Pharma lots)**:
  - Check 1: `75,000 / 1,000 = 75` lots.
  - Check 2: `75 × 1,000 = 75,000` USD notional.
- **Case Study Step 2 (Coromandel Pharma short USD-INR futures settlement; distractor spot `85.40` ignored)**:
  - Check 1 (formula): `(86.10 − 85.62) × 75,000 = 0.48 × 75,000 = ₹36,000` (received by short seller).
  - Check 2 (per-lot): `(0.48 × 1,000) × 75 = ₹480 × 75 = ₹36,000`.
- **Case Study Step 3 (South Bank 10-year G-Sec short IRF hedge)**:
  - Lot count Check 1: `₹6,00,00,000 / ₹2,00,000 = 300` lots (`600 lakh / 2 lakh = 300`).
  - Lot count Check 2: `300 × ₹2,00,000 = ₹6,00,00,000`.
  - Payoff Check 1 (per-lot): `(99.40 − 98.60) × 2,000 × 300 = 0.80 × 2,000 × 300 = ₹1,600 × 300 = ₹4,80,000` gain.
  - Payoff Check 2 (bond book %): `(0.80 / 100) × ₹6,00,00,000 = ₹4,80,000` bond loss offset.
- **Past-Exam Round Q1 (Long 30 lots USD-INR futures at `86.25`, expiry `85.90`; distractor spot `85.80` ignored)**:
  - Check 1 (formula): `(85.90 − 86.25) × (30 × 1,000) = −0.35 × 30,000 = −₹10,500` (Loss of ₹10,500).
  - Check 2 (per-lot): `(−0.35 × 1,000) × 30 = −₹350 × 30 = −₹10,500`.
- **Past-Exam Round Q5 (Short 10-year G-Sec IRF on ₹4 crore at `100.80` → `100.30`)**:
  - Check 1 (per-lot): Lots = `₹4,00,00,000 / ₹2,00,000 = 200`; gain = `(100.80 − 100.30) × 2,000 × 200 = ₹1,000 × 200 = ₹2,00,000`.
  - Check 2 (bond book %): `(0.50 / 100) × ₹4,00,00,000 = ₹2,00,000`.
- **Recall Rows 5–8 verification (Long 1,000 units at `85`, initial spot `80` ignored)**:
  - Expiry `81`: `(81 − 85) × 1,000 = −₹4,000` (Loss of ₹4,000).
  - Expiry `80`: `(80 − 85) × 1,000 = −₹5,000` (Loss of ₹5,000).
  - Expiry `87`: `(87 − 85) × 1,000 = +₹2,000` (Profit of ₹2,000).
  - Expiry `85`: `(85 − 85) × 1,000 = ₹0` (No profit, no loss).
