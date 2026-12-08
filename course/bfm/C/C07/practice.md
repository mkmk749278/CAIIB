# C07 · Practice (c11.2, 2026-12-08)
c11.2: Q7 (second stop-loss trigger, the old in-lesson try-one) and Q8 (which risk is this loss?) added.
c6: Q5–Q8 of c2 (disallowances, Market Risk Directions, investment buckets) moved to `course/bfm/C/C07b/practice.md` with those chapters.
Original questions (c2, 2026-12-06) written from `research/bfm/facts/C5.1-C5.3_C07.md` (rules as at 31 December 2026). All names and figures are illustrative. Answers and one-line reasons citing [F#] are at the end.
Questions
1. Who approves a commercial bank's Net Overnight Open Position Limit (NOOPL) and Aggregate Gap Limit (AGL) under RBI's Master Direction on Risk Management and Inter-Bank Dealings?
(a) The Chief Dealer, ratified monthly by ALCO
(b) The Reserve Bank of India, through prior written approval before any limit takes effect
(c) The bank's Board of Directors, communicated immediately to RBI through CIMS/email
(d) FEDAI, in consultation with FIMMDA
2. Why is a bank's daylight open foreign exchange position limit typically set higher than its overnight limit?
(a) RBI mandates daylight limits to be twice the NOOPL
(b) Exchange risk is easier to manage while markets are open and to accommodate client flows, whereas overnight positions face closed-market uncertainty
(c) Overnight positions attract zero market-risk capital charge
(d) Daylight positions are excluded from mark-to-market valuation
3. Case study (Control breaches): During a concurrent audit of South Bank's treasury, the auditor notes three findings: (i) a dealer authorised a brokerage invoice for an empanelled broker; (ii) 7.5% of total brokered bond deals for the year went through one non-Primary-Dealer broker with no written justification or Board intimation; and (iii) a dealer has not taken continuous leave for 20 months. Which of these represent control breaches under RBI guidelines?
(a) Only (ii)
(b) Only (i) and (ii)
(c) Only (ii) and (iii)
(d) All three: (i), (ii), and (iii)
4. An Indian bank pays EUR 10 million to a European counterparty in the morning, expecting USD 11 million in New York later that day. Before New York settles, the European counterparty is closed by regulators. Which risk has crystallised, and what is at stake?
(a) Market risk; replacement cost only
(b) Pre-settlement credit risk; mark-to-market difference only
(c) Settlement (Herstatt) risk; the full principal amount paid out
(d) Operational risk; brokerage and transaction fees
5. (Calculate) Meera's G-sec book is ₹60 crore with modified duration 4, and her stop-loss is ₹96 lakh. How many basis points can yields rise before the stop-loss trips?
6. (Define) An Indian bank's London branch keeps its books in pounds. When the rupee rises against the pound, the rupee value of the branch's net assets in the bank's consolidated accounts falls, though no deal has been settled. This is: (a) transaction exposure (b) translation exposure (c) economic exposure (d) settlement risk
7. (Calculate) A desk's BPV is ₹4,00,000 and its stop-loss is ₹1 crore. How many basis points can yields rise before the stop-loss is hit?
8. (Classify) Say which risk each loss is: (i) the bank's open dollars lose value when the rupee rises; (ii) a counterparty fails before settlement day and the bank buys its dollars elsewhere at a higher rate; (iii) the bank pays rupees on settlement day and the dollars never arrive.
(a) market · credit (pre-settlement) · credit (settlement)
(b) credit · market · credit (settlement)
(c) market · market · credit (settlement)
(d) credit · credit (pre-settlement) · market
Answers and Reasons
   1. (c) — The Board of Directors fixes NOOPL (≤ 25% of total capital) and AGL (≤ 6× total capital) and communicates them immediately to RBI via CIMS/email; prior RBI approval is not required [F5, F8, F9].
   2. (b) — Daylight limits are set higher because active market management and client flows occur during trading hours, while overnight positions carry greater closed-market uncertainty [F7].
   3. (d) — All three are breaches: Back Office (never dealers) must process brokerage [F11], individual broker share is capped at 5% (PDs exempt) with written reasons and post-facto Board reporting for any breach [F11], and dealers must take an annual compulsory two-week continuous break [F4].
   4. (c) — Paying one currency leg before receiving the counter-currency across time zones is settlement (Herstatt) risk, exposing the bank to loss of the full principal [F17].
   5. 40 bps — BPV = 1000 × 4 × 60 = ₹2,40,000; 96,00,000 ÷ 2,40,000 = 40 [F37; numericals.md Sum 8].
   6. (b) — Translation exposure is the change in reported value of overseas books on conversion; transaction exposure is on unsettled deals, economic exposure on future earnings [F39].
   7. 25 bps — 1,00,00,000 ÷ 4,00,000 = 25; check 4,00,000 × 25 = 1,00,00,000 (numericals Sum 1c) [F6].
   8. (a) — A rate move is market risk, even on a currency; credit risk is the other side not paying: replacement cost before settlement, full principal on settlement day [F13, F16, F17].
