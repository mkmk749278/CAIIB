C08 · Numericals (g2, 2026-12-08)
All names, rates, prices, and amounts are illustrative. Every sum uses only the IIBF basic calculator (+ − × ÷ % √, 12 digits) and is solved two independent ways (verified in Python Decimal; rates to 4 decimals, rupees to 2 decimals).
Core Rules (from C08_fact_sheet.md)
* USD-INR Currency Futures: 1 lot = USD 1,000; tick size = ₹0.0025; cash-settled in INR at the FBIL Reference Rate; daily M2M settled in cash on T+1 [F12, F22].
* Futures payoff direction: Buyer (Long) Payoff = (Settlement − Contract) × Notional; Seller (Short) Payoff = (Contract − Settlement) × Notional [F23].
* Interest Rate Futures (IRF): 1 lot = ₹2,00,000 face value (2,000 units of ₹100 par) [F28].
________________


Warm-up Homework Answer · HTM Yearly Sale Limit (N002–N004)
Carried over from previous class's homework (C08_neighbours.md).
* Data: South Bank's opening Held-to-Maturity (HTM) carrying value = ₹8,000 crore; already sold this year = ₹300 crore (no excluded sales); yearly sale cap without RBI approval = 5% of opening HTM carrying value.
* Method 1 (5% cap then subtract):
   * Yearly cap: 8000 × 5 % = → ₹400.00 crore
   * Remaining room: 400 − 300 = → ₹100.00 crore
* Method 2 (Percentage already used):
   * Percentage already sold: 300 ÷ 8000 × 100 = → 3.75%
   * Remaining percentage: 5 − 3.75 = → 1.25%
   * Remaining rupees: 8000 × 1.25 % = → ₹100.00 crore
* Verification: Both match (₹100.00 crore).
* Commonest wrong answer: Applying 5% to the remaining ₹7,700 crore (₹385 crore) instead of the opening ₹8,000 crore carrying value.
________________


Sum 1 (Worked) · Daily Mark-to-Market & Hedge Check on Short USD-INR Futures (N064–N078)
* Data: Kaveri Cottons (exporter, illustrative) shorts 50 lots of USD-INR currency futures (1 lot = USD 1,000 → notional USD 50,000) at ₹84.5000. Day 1 Daily Settlement Price (DSP) closes at ₹84.2000. Day 2 DSP closes at ₹84.6500. Compute Day 1 M2M, Day 2 M2M, cumulative net M2M, and the hedged outcome [F12, F22, F23].
* Method 1 (Per-dollar move × total USD notional):
   * Total USD notional: 50 × 1000 = → 50,000
   * Day 1 move for seller (Entry − Day 1 DSP): 84.5000 − 84.2000 = → +0.3000
   * Day 1 M2M gain: 0.3000 × 50000 = → +₹15,000.00 (credited on T+1)
   * Day 2 move for seller (Day 1 DSP − Day 2 DSP): 84.2000 − 84.6500 = → −0.4500
   * Day 2 M2M loss: 0.4500 × 50000 = → −₹22,500.00 (debited on T+1)
   * Cumulative net M2M: 15000 − 22500 = → −₹7,500.00
* Method 2 (Total rupee contract value differences & overall check):
   * Entry value: 50000 × 84.5000 = → ₹42,25,000.00
   * Day 1 value: 50000 × 84.2000 = → ₹42,10,000.00 → Day 1 gain = 4225000 − 4210000 = → +₹15,000.00
   * Day 2 value: 50000 × 84.6500 = → ₹42,32,500.00 → Day 2 change = 4210000 − 4232500 = → −₹22,500.00
   * Overall net check: (84.5000 − 84.6500) × 50000 = → −0.1500 × 50000 = −₹7,500.00
* Hedge check (both legs):
   * Export receivable gain when USD rises from ₹84.5000 to ₹84.6500: (84.6500 − 84.5000) × 50000 = → +₹7,500.00
   * Net hedged effect: −7500 + 7500 = → ₹0.00 (effective rate stays locked at ₹84.5000, illustrative)
* Verification: Both match (Day 1 +₹15,000.00, Day 2 −₹22,500.00, Cumulative net −₹7,500.00, Receivable +₹7,500.00).
* Commonest wrong answer: Measuring Day 2 M2M from the original entry price ₹84.5000 instead of Day 1's DSP ₹84.2000 (giving −₹7,500.00 for Day 2 instead of −₹22,500.00), or concluding the hedge failed because the futures leg showed a loss.
________________


Sum 2 (Your Turn) · Currency Futures Final Cash Settlement (N096–N101)
* Data: Deccan Tools (importer, illustrative) goes long 20 lots of USD-INR currency futures (USD 20,000) at ₹84.4000. On the last trading day, the FBIL Reference Rate is ₹85.1500. Compute the settlement direction and total rupee payoff [F22, F23].
* Method 1 (Per-dollar gain × total USD notional):
   * Per-dollar gain for buyer (Settlement − Entry): 85.1500 − 84.4000 = → +0.7500
   * Total USD notional: 20 × 1000 = → 20,000
   * Total rupee gain: 0.7500 × 20000 = → +₹15,000.00 (received by buyer in INR)
* Method 2 (Per-lot gain × number of lots):
   * Gain per lot: 0.7500 × 1000 = → ₹750.00
   * Total across 20 lots: 750 × 20 = → +₹15,000.00 (received by buyer in INR)
* Verification: Both match (+₹15,000.00 received by the buyer).
* Commonest wrong answer: Multiplying 0.7500 × 20 lots = ₹15.00 (forgetting the USD 1,000 lot size), or reversing direction and assuming the buyer loses when USD rises.
________________


Sum 3 (Worked) · Hedging a G-Sec Bond Book with Interest Rate Futures (N118–N123)
* Data: Meera at South Bank holds ₹10 crore face value of 10-year G-secs priced at ₹101.50 per ₹100 face value (illustrative). Fearing rising yields, she shorts 500 lots of 10-year G-sec IRF (1 lot = ₹2,00,000 face value = 2,000 units; 500 lots = ₹10 crore) at ₹101.50. Yields rise and both the G-secs and the IRF fall to ₹100.25. Compute the bond-book loss, short IRF gain, and net hedged result [F28, F30].
* Method 1 (Price drop per ₹100 × units):
   * Number of IRF lots: 100000000 ÷ 200000 = → 500 lots
   * Price drop per ₹100 face value: 101.50 − 100.25 = → ₹1.2500
   * Bond-book loss: 100000000 ÷ 100 × 1.25 = → −₹12,50,000.00
   * Short IRF gain: 1.25 × 2000 × 500 = → +₹12,50,000.00
   * Net hedged result: −1250000 + 1250000 = → ₹0.00
* Method 2 (Percentage drop on ₹10 crore vs per-lot IRF gain):
   * Bond-book loss: 100000000 × 1.25 % = → −₹12,50,000.00
   * IRF gain per lot: 1.25 × 2000 = → ₹2,500.00; across 500 lots: 2500 × 500 = → +₹12,50,000.00
   * Net hedged result: ₹0.00
* Verification: Both match (Bond loss −₹12,50,000.00, Short IRF gain +₹12,50,000.00, Net ₹0.00).
* Commonest wrong answer: Buying (going long) IRF instead of shorting IRF — when yields rise and prices fall, a long IRF loses another ₹12,50,000.00, doubling the loss to −₹25,00,000.00.
________________


Quick Sizing Check · IRF Lots for a ₹20 Crore Bond Book (N124–N125)
* Data: Bond book face value doubles to ₹20 crore (₹20,00,00,000); 1 IRF lot = ₹2,00,000 face value [F28].
* Method 1 (Direct division): 200000000 ÷ 200000 = → 1,000 lots
* Method 2 (Scaling from ₹10 crore = 500 lots): 500 × 2 = → 1,000 lots
* Verification: Both match (1,000 lots).
* Commonest wrong answer: Dividing by ₹1,00,000 (giving 2,000 lots) or ₹20,000 (giving 10,000 lots).
________________


Homework (Set for Next Class, N153–N155) · Next-Day M2M on Short USD-INR Futures
Matches C08_neighbours.md (answered at the start of next class).
* Data: A trader shorts 20 lots of USD-INR currency futures (1 lot = USD 1,000 → notional USD 20,000) at ₹84.8000. Next day's settlement price closes at ₹84.9500. Credit or debit, and for how many rupees? [F12, F22, F23]
* Method 1 (Per-dollar move × total USD notional):
   * Total USD notional: 20 × 1000 = → 20,000
   * Per-dollar move for seller (Entry − Settlement): 84.8000 − 84.9500 = → −0.1500
   * Total M2M: 0.1500 × 20000 = → Debit of ₹3,000.00 (−₹3,000.00)
* Method 2 (Per-lot loss × 20 lots):
   * Loss per lot: 0.1500 × 1000 = → ₹150.00
   * Across 20 lots: 150 × 20 = → Debit of ₹3,000.00 (−₹3,000.00)
* Verification: Both match (Debit of ₹3,000.00).
* Commonest wrong answer: Marking it as a credit of ₹3,000.00 (forgetting that a short position loses when the rate rises).
