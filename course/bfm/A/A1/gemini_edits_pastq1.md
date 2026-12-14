repo: CAIIB id: A01 rows: 12 covered_before: 0 partly_before: 2 missing_before: 10 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

row 1 · MISSING · N048 + · Added cross-currency (chain) rule mechanics via USD, unit-cancellation rule for multiply vs divide (with direct/indirect trap warning), bid/ask cross-rate rules, 4-decimal unrounded precision rule, worked GBP/INR example, and a 4-step GBP/INR branch case study. row 2 · MISSING · N074 +, N076b + · Added currency call and put option definitions, ITM/ATM/OTM moneyness rules, the premium distractor trap (moneyness vs breakeven), and a Past-Exam Round put-option moneyness question. row 3 · MISSING · N074 +, N076b + · Added currency futures maturity settlement rule, the initial spot rate distractor trap, fill-in-the-blank exam framing, a worked example, and a Past-Exam Round no-options futures numerical. row 4 · PARTLY · N024, N035–N042a, N075–N076b, N048 +, N076b + · Original lesson covered USD/INR ask rate, margins, and total value; added cross-currency ask rate + TT/bill selling margins + total rupee value in a 4-step branch case study with full calculator precision and June 2026 exam mention. row 5 · MISSING · N048 +, N076b + · Added the three defining features of the Cross Currency (Chain) Rule (unavailable direct quote, third common currency, multiply/divide given rates), multi-statement I-II-III exam framing, 2025 exam mention, and a Past-Exam Round I-II-III question. row 6 · MISSING · N074 +, N076b + · Added call option intrinsic value and net profit formula ((Spot − Strike − Premium) × units), a worked 10-lakh-unit example, and a Past-Exam Round no-options 15-lakh-unit numerical. row 7 · MISSING · N025 +, N076b + · Added forex value dates defining Spot rate as T+2 (second working day) settlement and a Past-Exam Round direct-fact question. row 8 · MISSING · N025 +, N076b + · Added Cash/Ready rate definition (same working day, T+0) contrasted with Spot (T+2), flagged the Ready-vs-Spot option wording trap, and added a Past-Exam Round question. row 9 · MISSING · N025 +, N076b + · Added Spot rate (T+2) definition, default market-quote convention, dual-country holiday shift rule (ignoring irrelevant third-country holidays), and June 2023 exam mention. row 10 · MISSING · N025 + · Added Spot rate (T+2) rule and December 2023 exam mention (note: NPA Provisioning in this recall row belongs to Module D, outside A01's scope). row 11 · PARTLY · N012, N024–N025, N012 +, N025 +, N076b + · Original lesson defined direct quote and named the 2-paise spread; added FEDAI 1-unit/100-unit direct quote rule, indirect quote contrast, explicit spread and percentage spread formulas, June 2023 mention, and spread calculation inside the branch case study. row 12 · MISSING · N025 +, N076b + · Added direct-quote forward rate formula (Spot + Premium / Spot − Discount), ascending vs descending unlabeled swap-point rule in the 4th decimal place, higher-interest-currency discount link, July 2024 mention, and a Past-Exam Round question.

```
N025 + | In an exam sum, the spread is just the ask minus the bid, nothing more. A short case on a direct quote and its spread has come up in past exams, in June 2023, so keep this simple subtraction ready.
N042a + | Sums exactly like this one, an ask rate with a margin added and then the rupee total, have come up in past exams again and again. One paper in June 2026 had about eight of them. So the order you just used, T-T selling first and the bill margin on top, is worth real marks.
N076b + | Now one full case in today's exam style. The paper gives you the screen and the margins, and you build every middle rate yourself. Calculators out.
N076b + | An importer comes to retire his import bill for twenty-five thousand US dollars. He has no forward contract. The interbank screen shows eighty-four point six zero, eighty-four point six four. Your bank's margins: T-T selling, point one five percent. Bill selling, point two zero percent. T-T buying, point zero five percent.
N076b + | Step one. Which side of the counter, and which rung? [hold 4s]
N076b + | Dollars go out, so the bank sells. It's an import bill, so bill selling. And the T-T buying margin? Not needed. The examiner adds it on purpose, to see if you'll use it.
N076b + | Step two. T-T selling first: the ask, plus point one five percent. Press eighty-four point six four, times one point zero zero one five, equals. [hold 6s]
N076b + | Eighty-four point seven six six nine six. Keep the full figure on your display.
N076b + | Step three. Now the bill margin on top of that: point two zero percent. Press times one point zero zero two, equals, and round to four decimals. [hold 6s]
N076b + | Eighty-four point nine three six five. If you got eighty-four point eight zero nine three, you added the bill margin straight to the ask: that's the option the examiner plants.
N076b + | Step four. How many rupees for twenty-five thousand dollars? Press two five zero zero zero, times eighty-four point nine three six five, equals. [hold 6s]
N076b + | Twenty-one lakh, twenty-three thousand, four hundred twelve rupees and fifty paise. Each step fed the next. That's how today's cases are built.
N076b + | Now a short past-exam round: six questions in the shapes recent papers use. Answer in the pause, before I do.
N076b + | One, watch the word NOT. Which of these is NOT correct? A: an export bill sent on collection is converted at T-T buying, once the dollars reach the Nostro. B: an unpaid import bill under a letter of credit is crystallised without flipping sides. C: FEDAI fixes the margin banks must charge. D: a booked forward contract beats the board rate. [hold 6s]
N076b + | C. FEDAI says which rate applies to which deal. Each bank sets its own margin.
N076b + | Two, a statement check. Statement one: T-T rates sit closer to the market than bill rates. Statement two: bill buying is the lowest rate on the board. Statement three: in the exam, bill selling is the ask plus the bill margin. Which are correct? [hold 6s]
N076b + | One and two. Statement three is the trap: bill selling is built on T-T selling, not on the ask.
N076b + | Three. An exporter booked a forward contract to sell his dollars to the bank. On the due date, he cancels it. At which rate does the bank undo the deal? [hold 4s]
N076b + | T-T selling. The bank had agreed to buy, so it undoes the purchase by selling, on the T-T rung.
N076b + | Four, typed answer, no options. The interbank screen shows eighty-four point six zero, eighty-four point six four, and the T-T buying margin is point zero five percent. A customer receives a remittance of ten thousand dollars. How many rupees does he get? [hold 8s]
N076b + | Eight lakh, forty-five thousand, five hundred seventy-seven rupees. Eighty-four point six zero, times point nine nine nine five, gives eighty-four point five five seven seven; then times ten thousand.
N076b + | Five. A bank negotiates an exporter's bill today, and the dollars will reach its Nostro weeks later. Which rate? [hold 4s]
N076b + | Bill buying. The bank pays now and waits for the money.
N076b + | Six. The bill selling margin is point two zero percent. What do you multiply the T-T selling rate by? [hold 4s]
N076b + | One point zero zero two. Adding a percentage is multiplying by one plus that percentage.
```

## Facts to add

- **Indirect quote definition** (`N012 +`): Confirm textbook / FEDAI definition of indirect quotation (units of foreign currency per 1 unit of home currency) alongside FEDAI 5.7 direct quote.
- **Forex spread and percentage spread formula** (`N025 +`): Confirm standard CAIIB BFM / Macmillan formula for absolute spread (`Ask − Bid`) and percentage spread (`(Ask − Bid) ÷ Ask × 100`, or whether Macmillan uses Ask or Bid/Mid as denominator).
- **Forex value dates — Cash/Ready (T+0), Tom (T+1), Spot (T+2), Forward (>T+2) & dual-country holiday rule** (`N025 +`, `N076b +`): Already noted as taught in A00 (`A01_facts.md` line 79); confirm FEDAI Rules / Macmillan definitions of Cash/Ready = same working day (T+0), Tom = T+1, Spot = T+2, Forward = beyond T+2, and the dual-country holiday shift rule (both currency centers must be open; third-country holidays ignored).
- **Forward exchange rate formula & swap-point sign convention** (`N025 +`, `N076b +`): Confirm Macmillan / FEDAI convention for direct quotes (`Forward = Spot + Premium` or `Spot − Discount`), ascending swap points = premium / descending = discount in the 4th decimal place, and IRP link (higher-interest currency trades at a forward discount).
- **Cross-currency (Chain) rule & two-way bid/ask cross-rate arithmetic** (`N048 +`, `N076b +`): Confirm Macmillan BFM definitions (used when direct quote is unavailable; via third common currency, usually USD; multiply when USD is on opposite sides / divide when on same side; bid×bid & ask×ask when multiplying; bid÷ask & ask÷bid when dividing).
- **Currency Options — Call/Put, Strike, Premium, Moneyness (ITM/ATM/OTM), Breakeven & Net Profit** (`N074 +`, `N076b +`): Confirm Macmillan BFM definitions of Call/Put ITM, ATM, OTM (comparing Spot vs Strike only, ignoring premium), breakeven (`Strike + Premium` for Call; `Strike − Premium` for Put), and net profit (`(Intrinsic Value − Premium) × units`).
- **Currency Futures — Maturity Settlement** (`N074 +`, `N076b +`): Confirm Macmillan BFM / RBI-SEBI currency futures settlement convention (settlement at maturity = `Maturity Spot Rate − Contracted Futures Rate` per unit for long; initial spot rate on trade date does not enter settlement).

## Facts to check

none

## Numbers checked

1. **USD/INR interbank spread & percentage spread (`N025 +`)**
   - Calculation 1: `85.42 − 85.40 = 0.02` (2 paise). Percentage spread on Ask: `(0.02 ÷ 85.42) × 100 = 0.0234137...%` → `0.0234%`.
   - Verification 2 (Python `Decimal`): `Decimal('85.42') - Decimal('85.40') = Decimal('0.02')`; `(Decimal('0.02') / Decimal('85.42')) * 100 = 0.0234%` (rounded to 4 decimals).
2. **Forward swap points — Premium vs Discount (`N025 +`)**
   - Calculation 1 (Premium 20/25): Bid `85.40 + 0.0020 = 85.4020`; Ask `85.42 + 0.0025 = 85.4225`.
   - Calculation 1 (Discount 25/20): Bid `85.40 − 0.0025 = 85.3975`; Ask `85.42 − 0.0020 = 85.4180`.
   - Verification 2 (Python `Decimal`): `85.4020 / 85.4225` and `85.3975 / 85.4180`. Exact match.
3. **GBP/INR interbank ask cross-rate (`N048 +` and Branch Case Study Step 1)**
   - Calculation 1: `85.42 × 1.2510 = 106.86042` → `106.8604` (rounded to 4 decimals).
   - Verification 2 (Python `Decimal`): `Decimal('85.42') * Decimal('1.2510') = Decimal('106.860420')`, `r4 = 106.8604`. Exact match.
4. **Illustrative Call Option net profit (`N074 +`)**
   - Calculation 1: Intrinsic value = `84.80 − 84.50 = 0.30`; Net profit/unit = `0.30 − 0.20 = 0.10`; Total = `10,00,000 × 0.10 = Rs 1,00,000` (1 lakh rupees).
   - Verification 2 (Python `Decimal`): `(Decimal('84.80') - Decimal('84.50') - Decimal('0.20')) * Decimal('1000000') = Decimal('100000.00')`. Exact match.
5. **Illustrative Currency Futures settlement (`N074 +`)**
   - Calculation 1: `1.29 − 1.24 = 0.05` per unit (ignoring initial spot `1.20`).
   - Verification 2 (Python `Decimal`): `Decimal('1.29') - Decimal('1.24') = Decimal('0.05')`. Exact match.
6. **Branch Case Study — 25,000 GBP Import Bill (`N076b +`)**
   - Step 1 (Interbank GBP/INR ask): `85.42 × 1.2510 = 106.86042`.
   - Step 2 (Unrounded TT Selling, +0.10%): `106.86042 × 1.001 = 106.96728042`.
   - Step 3 (Bill Selling, +0.15% on unrounded TT Selling): `106.96728042 × 1.0015 = 107.12773134063` → rounded to 4 decimals = `107.1277`. (Early-rounding check: `106.9673 × 1.0015 = 107.12775095` → `107.1278`, confirming the 1-point slip.)
   - Step 4 (INR debit): `25,000 × 107.1277 = ₹26,78,192.50`.
   - Verification 2 (Python `Decimal`): `106.86042 * 1.001 * 1.0015 = 107.12773134063`, `r4 = 107.1277`, `25000 * 107.1277 = 2678192.50`. Exact match.
7. **Past-Exam Round Q6 — 15 lakh USD Call Option (`N076b +`)**
   - Calculation 1: `(67.00 − 66.80 − 0.15) × 15,00,000 = 0.05 × 15,00,000 = ₹75,000`.
   - Verification 2 (Python `Decimal`): `Decimal('0.05') * Decimal('1500000') = Decimal('75000.00')`. Exact match.
8. **Past-Exam Round Q8 — Currency Futures (`N076b +`)**
   - Calculation 1: `1.35 − 1.30 = 0.05` per unit (ignoring initial spot `1.25`).
   - Verification 2 (Python `Decimal`): `Decimal('1.35') - Decimal('1.30') = Decimal('0.05')`. Exact match.
