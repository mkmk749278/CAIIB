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
N006 | Derivatives came up across the June 2023, July 2024, December 2025, and December 2026 exam cycles, often as multi-question blocks, so this class pays.
N086 | You met the foreign exchange swap in the forex module: two simultaneous deals in the same currency pair, buying spot and selling forward, or selling spot and buying forward, with principal exchanged on the near date and reversed on the far date.
N106 + | Keep two clean settlement formulas on your fingertips. For a buyer going long, payoff equals settlement price minus contracted futures price, multiplied by the total notional.
N106 + | For a seller going short, payoff equals contracted futures price minus settlement price, multiplied by the total notional.
N106 + | And if the settlement price on expiry lands right on the contracted futures price, the difference is zero: no profit and no loss for either side.
N106 + | Futures payoff blocks like this showed up heavily in December 2025 and again in December 2026, including typed fill-in-the-blank questions where no options appear on screen to help you eliminate.
N106 + | Watch for a favourite exam trap: the question often prints today's initial spot rate beside the contracted futures price to tempt you into subtracting the initial spot rate. Ignore the initial spot rate completely; final settlement depends only on the expiry settlement price versus your contracted futures price.
N152 + | Notice how recent papers frame regulatory rules compared to older exams: instead of asking for one plain definition, they plant the old figure and the new circular side by side in the same option set, such as 100 million dollars next to the 10 October 2026 limit of 5 million dollars, or the old 10 per cent capital adequacy wording next to minimum prescribed capital with the Capital Conservation Buffer.
N152 + | Always check whether the question refers to today's active rule before clicking, and remember that a non-retail threshold or a no-document limit never overrides the bar on rebooking a cancelled rupee forex hedge.
N163 + | Before Farhan's evening audit, let us work through one full treasury case study in the style that appeared across June 2023, July 2024, and December 2025 papers, where you derive each intermediate figure yourself.
N163 + | Coromandel Pharma, an Indian exporter with 380 crore rupees net worth and 1,150 crore rupees annual turnover, expects 75,000 US dollars at month-end. Today's spot rate is 85.40, and it locks a month-end USD-INR exchange futures contract at 86.10. On the last trading day, the FBIL Reference Rate is 85.62.
N163 + | Separately, South Bank's bond desk holds 6 crore rupees face value of 10-year Government Securities priced at 99.40 per 100 rupees face value, and hedges them using 10-year G-Sec Interest Rate Futures at 99.40. Market yields rise, and both the bonds and the futures drop to 98.60.
N163 + | Step one: Is Coromandel Pharma a retail or non-retail user, should it go long or short USD-INR futures, and how many lots cover 75,000 dollars? [hold 10s]
N163 + | Non-retail, because its 1,150 crore turnover crosses the 1,000 crore mark even though net worth is below 500 crore. As an exporter fearing a weaker dollar, it goes short, selling futures. On your desk calculator, type 75000, press divide, type 1000, press equals: 75 lots.
N163 + | Step two, typed-answer style with no options: Using the expiry FBIL Reference Rate of 85.62, does Coromandel Pharma receive or pay cash, and how many rupees? [hold 12s]
N163 + | Ignore the 85.40 initial spot rate; that is a distractor. Because the dollar fell below the 86.10 contracted rate, the short seller receives cash. Type 86.10, press minus, type 85.62, press equals to get 0.48; press multiply, type 75000, press equals: 36,000 rupees received on T plus two.
N163 + | Step three: For South Bank's 6 crore bond holding, how many Interest Rate Future lots must the desk sell short, and what is the rupee gain on the futures when the price falls from 99.40 to 98.60? [hold 12s]
N163 + | Each IRF lot is 2 lakh rupees face value, which is 2,000 units of 100 rupees. Working in lakhs, type 600, press divide, type 2, press equals: 300 lots sold short.
N163 + | Next, type 99.40, press minus, type 98.60, press equals to get 0.80 per 100 rupees; press multiply, type 2000, press equals to get 1,600 rupees per lot; press multiply, type 300, press equals: 4,80,000 rupees gained on the short futures, matching the 4,80,000 rupee drop on the bond book.
N163 + | Step four: Suppose Coromandel Pharma had cancelled a separate 2 million dollar OTC rupee forward midway and asked South Bank to rebook it next week, arguing it sits inside the 5 million dollar no-document limit. May South Bank rebook it? [hold 8s]
N163 + | No. Since 10 October 2026, rebooking any cancelled rupee forex derivative is prohibited regardless of amount; only rollover on maturity is allowed, and the 5 million dollar limit only waives upfront underlying proof.
N169 + | Now take a quick seven-question exam round across the exact formats you will face on screen.
N169 + | Question one, no options: An importer goes long 30 lots of USD-INR futures at 86.25 when the initial spot rate is 85.80. At expiry, the FBIL Reference Rate is 85.90. State whether it is a profit or loss, and type the exact rupee amount. [hold 12s]
N169 + | Loss of 10,500 rupees. Ignore the 85.80 initial spot distractor; long payoff is 85.90 minus 86.25, which is minus 0.35, times 30,000 dollars.
N169 + | Question two: Which statements are correct? One: a derivative traded on an Electronic Trading Platform between banks is still an OTC contract. Two: currency futures settle daily mark-to-market on T plus one and final expiry on T plus two. Three: Indian currency futures stop trading on the last Wednesday of the expiry month. Options: one and two only, two and three only, one and three only, or all three. [hold 10s]
N169 + | Statements one and two only. Electronic Trading Platform deals stay OTC and the two settlement clocks are T plus one and T plus two, whereas last trading day is two working days before month-end, not last Wednesday.
N169 + | Question three: An AD Category-One bank applies for trading and clearing membership of a recognised currency derivatives exchange. Which of these is NOT an eligibility requirement today: 500 crore rupees minimum net worth, Net NPA of 3 per cent or less, net profit in each of the last three financial years, or a flat 10 per cent capital adequacy ratio? [hold 8s]
N169 + | A flat 10 per cent capital adequacy ratio. The current RBI direction requires minimum prescribed capital including the Capital Conservation Buffer instead of the old 10 per cent wording.
N169 + | Question four, mini-case: A Regional Rural Bank wants to quote an OTC Bond Forward on 91-day Treasury Bills to a retail textile firm. How many RBI Bond Forward rules does this single quote break? [hold 8s]
N169 + | Three rules. Regional Rural Banks cannot act as market-makers in Bond Forwards, Treasury Bills are excluded because only dated Government Securities qualify, and users must be non-retail.
N169 + | Question five, no options: A treasury holds 4 crore rupees face value of 10-year Government Securities and hedges by selling 10-year G-Sec Interest Rate Futures at 100.80. If the futures price drops to 100.30, calculate the exact rupee gain on the futures hedge. [hold 12s]
N169 + | Gain of 2,00,000 rupees. Four crore divided by 2 lakh gives 200 lots, and a 0.50 drop times 2,000 units gives 1,000 rupees per lot times 200 lots.
N169 + | Question six: Which statement is NOT true under RBI derivative directions? One: the Reserve Bank is neither a market-maker nor a user. Two: a market-maker needs no underlying risk to quote prices. Three: a retail user may trade rupee interest-rate derivatives without an underlying exposure. Four: a foreign exchange swap combines a near exchange with a reverse far exchange in the same currency pair. [hold 10s]
N169 + | Statement three is NOT true. Retail users may enter rupee interest-rate or rupee forex derivative contracts only to hedge a real underlying exposure.
N169 + | Question seven: Check three statements. One: since 10 October 2026, hedging contracted forex exposure without proving underlying documents is capped at 5 million dollars across all banks and a separate 5 million dollars across all exchanges. Two: aggregate net long Interest Rate Future positions of all Foreign Portfolio Investors are capped at 5,000 crore rupees. Three: if a USD-INR future expires at the exact contracted futures price, the buyer earns the difference from the initial spot rate. Which statements are correct? [hold 10s]
N169 + | Statements one and two only. Statement three is false because when expiry equals the contracted futures price, payoff is zero—no profit and no loss.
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
