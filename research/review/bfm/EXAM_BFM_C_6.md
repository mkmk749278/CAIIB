Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
49,"NOOPL: higher of total net longs or net shorts in rupees (capped at 25% of total capital, 9% capital charge); forex bucket gap = inflow minus outflow. NIM, EVA, and ALM time-bucket mismatch are not taught here.",C07 N094a,HALF,"C07 teaches NOOPL and forex gap buckets, not Net Interest Margin (NIM), Economic Value Added (EVA), or ALM time-bucket mismatch."
317,"Convert each currency to rupees, add all net longs, add all net shorts, and take the higher total (never subtract or add both); ceiling is 25% of total capital; capital charge is 9%.",C07 N094a,SURE,
357,"Daylight limit is the dealer's intraday open-position limit (set larger than overnight limit since the dealer is at the screen and can close in minutes); intraday loss is cut off by the stop-loss.",C07 N106a,SURE,
527,"NOOPL ceiling is 25% of total capital; net open position is the higher of total net longs or total net shorts in rupees, with a 9% capital charge.",C07 N091,SURE,
566,"Convert each currency to rupees, sum all net longs, sum all net shorts, and take the higher of the two totals (never subtract or add both).",C07 N094a,SURE,
650,"AGL caps mismatched foreign-currency cash-flow dates over coming months at 6 times total capital; Board fixes actual limit within RBI's ceiling and informs RBI; bucket gap = inflow minus outflow.",C07 N098,SURE,
658,"NOOP = higher of total net longs or total net shorts across currencies in rupees; ceiling is 25% of total capital; 9% capital charge.",C07 N094a,SURE,
703,"Board fixes actual NOOPL within RBI's 25% of total capital ceiling and informs RBI (no prior approval needed); 9% capital charge applies on the higher of total net longs or net shorts.",C07 N094b,HALF,"C07 teaches Board approval and the 9% capital charge on the higher of net longs/shorts, but does not list the specific components or exclusions of NOOPL (such as spot, forward, gold, or options)."
711,"CCIL uses DvP for Indian bonds to cure settlement risk: DvP I settles both bonds and money gross, DvP II settles bonds gross and money net, and DvP III settles both net.",C07 N195h,SURE,
794,"In each maturity bucket, gap = inflow minus outflow; check each bucket's absolute gap against Individual Gap Limit (IGL) and sum across buckets per bank policy against AGL (capped at 6x total capital).",C07 N102e,SURE,
2288,"Board's Risk Management Committee sets stop-loss, ALCO monitors, Mid-Office watches; find BPV = (Position x MD%) / 100, then trigger in bps = Stop-loss / BPV.",C07 N070a,SURE,
2289,"Daylight limit is the intraday limit (larger than overnight limit since the dealer is at the screen); intraday daylight loss is cut off by the stop-loss.",C07 N106a,SURE,
223,Not taught in these classes.,C08 N017,NOT TAUGHT,C08 mentions credit rating only as a possible underlying and does not teach credit derivatives or the motive of a protection buyer or originator.
542,"Derivative is a contract settled on a future date whose value comes from an underlying (RBI Act s.45U, SCRA s.2(ac)); covers market risk only; traded OTC or on exchanges via a CCP.",C08 N016,SURE,
666,"0.05 per unit (1.35 - 1.30; buyer receives 0.05 per unit, seller pays 0.05 per unit; initial spot 1.25 is a distractor).",C08 N106a,SURE,
847,Not taught in these classes.,C08 N163j,NOT TAUGHT,"C08 mentions options only in the 90-day NPA rule and does not teach option contracts, call/put mechanics, premiums, or payoffs."
1133,"Loss of 4,000 ((81 - 85) x 1,000 = -4,000; initial spot 80 is a distractor).",C08 N106a,SURE,
1134,"Loss of 5,000 ((80 - 85) x 1,000 = -5,000).",C08 N106a,SURE,
1135,"Linear payoff: profit if expiry price > 85 (final - 85 per unit), loss if expiry price < 85 (85 - final per unit), and no profit or loss if expiry price = 85.",C08 N106b,SURE,
1163,"Seller (short) profits when final price is lower than contracted futures price: gain = (futures price - final price) x dollar amount.",C08 N106a,SURE,
1275,"2-month overdue derivative MTM is NOT an NPA (90 days from due date is required); short-crop and long-crop season NPA rules are not taught here.",C08 N163i,HALF,"C08 rules out the 2-month overdue derivative (90 days required), but does not teach agricultural NPA norms for short-duration and long-duration crops."
1504,"Derivative MTM overdue 2 months is false (must be 90 days from due date); crop-season NPA definitions are not taught here.",C08 N163i,HALF,"C08 gives the 90-day derivative NPA rule (ruling out 2 months), but does not state the crop-season NPA rules for short-duration and long-duration crops."
1598,"Forwards (OTC, custom, counterparty risk, physical delivery) and futures (exchange, CCP, daily MTM on T+1, cash settlement on T+2) are taught; options are not taught.",C08 N083,HALF,"C08 covers forwards and futures in detail, but does not teach options contracts or option payoffs."
2157,"Currency futures: MTM/settlement = price change x total dollars (1 lot = $1,000), ignoring initial spot; IRF: lots = bond value / Rs 2 lakh (or duration-weighted), gain/loss = price change x 2,000 bonds per lot x lots.",C08 N106a,SURE,
2287,"Currency futures hedging/settlement, IRF short hedging against rising rates, bond forwards (dated G-secs, non-retail), and RBI user/exchange-membership/90-day NPA rules.",C08 N163a,SURE,
2360,"A forward exchange contract is a single private over-the-counter (OTC) contract to exchange currencies on a future date at a rate fixed today; it is NOT traded on a stock exchange.",C08 N048,SURE,
```

### Five questions where the class could mislead me
1. **Q703 (NOOPL components, Board approval, and capital charge — C07 N094a–N094b)**: C07 N094a says simply to convert each currency to rupees, add net longs and net shorts, and take the higher total, without listing which components enter NOOPL or are excluded, which could mislead me into treating all forex items identically.
2. **Q1275 & Q1504 (NPA classification: crops vs derivative — C08 N163i)**: C08 N163i states only that two months overdue is not enough for a derivative receivable (90 days needed) and omits agricultural crop-season norms, leaving me able to eliminate the derivative option but forced to guess between 1-season short crop and 2-season long crop.
3. **Q1598 (Case study on Futures, Forwards, and Options — C08 N089, N163j)**: C08 N089 teaches linear payoffs for forwards/futures and N163j mentions "a forward, a plain swap or an option" together without teaching options, which could mislead me into applying linear futures payoff logic to an option leg.
4. **Q711 (DvP settlement mechanism and models — C07 N124, N195g–N195h)**: C07 N124 defers DvP's three models to another class and only the closing quiz (N195h) briefly states DvP I/II/III without saying which model CCIL currently uses for G-secs, which could trip me up on a detailed DvP question.
5. **Q650 & Q794 (Aggregate Gap Limit — C07 N098, N102h)**: C07 N102h says how monthly gaps are aggregated depends on the bank's own policy, so if an exam question tests a standard aggregation convention without stating the bank's policy, the class leaves me uncertain which method to choose.

### Three topics where I would lose most marks
1. **Options and Credit Derivatives (Q847, Q1598, Q223)**: Options are mentioned only once under the 90-day NPA rule (C08 N163j), and credit derivatives / protection buyer motives are not taught at all.
2. **Agricultural NPA norms paired with Derivative NPA rules (Q1275, Q1504)**: C08 N163i only teaches the 90-day derivative rule, not short-duration vs long-duration crop NPA rules.
3. **NIM, EVA, ALM time-bucket mismatch, and detailed NOOPL components (Q49, Q703)**: NIM, EVA, and ALM bucket mismatch are not taught in C07, and NOOPL's exact component list/exclusions are missing from C07 N094a–N094b.
