Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
293,"First leg (near leg) settles now; second leg (far leg) reverses it on a fixed future date (named by what happens to USD first: sell-buy or buy-sell).",C08b N072a,SURE,
591,"Near leg (first leg) settles now and far leg (second leg) reverses it on a fixed future date; sell-buy sells USD now for INR and buys USD back later.",C08b N072a,SURE,
647,"Notional is never exchanged; fixed payer is buyer, fixed receiver is seller; net payment = Notional x |fixed - floating| x days/365; if rising rates hurt (negative gap), pay fixed and receive floating.",C08b N082b,SURE,
815,"IRS exchanges fixed and floating interest over multiple periods with no principal exchange; OIS uses daily compounded MIBOR or SORR; standard rupee swaps are reported to CCIL within 30 minutes.",C08b N016,SURE,
939,"An IRS exchanges interest streams (such as fixed for floating) over multiple periods without exchanging principal, primarily to hedge multi-period interest-rate and ALM repricing mismatches.",C08b N050,SURE,
1397,"An FX swap exchanges principal only (no interim interest coupons) by buying or selling USD against INR now on the near leg and reversing it on a fixed future far leg.",C08b N072,SURE,
1447,"1.37% p.a. (annualised swap gain = (0.06/75.00) x (365/7) x 100 = 4.17%; plus 0.20% USD deposit minus 3.00% INR lending = 1.37%).",C08b N087d,SURE,
1808,"Covers FRA (discounted upfront settlement), IRS (net multi-period interest, pay fixed if rising rates hurt), currency swaps (POS, COS, full), and FX swap funding/arbitrage.",C08b N082b,SURE,
1923,Not taught in these classes.,C08b N079a,NOT TAUGHT,"C08b uses single spot/forward rates for FX swap funding and arbitrage, and does not teach ascending/descending two-way swap points or forex forward bill numericals."
1996,"1.37% p.a. ((0.06/75.00) x (365/7) x 100 = 4.17% + 0.20% - 3.00% = 1.37%).",C08b N087d,SURE,
35,"For an ITM call, Strike = Spot - Intrinsic Value; for an ITM put, Strike = Spot + Intrinsic Value.",C09 N048b,SURE,
42,"Call: ITM when spot > strike, ATM when spot = strike; Put: ITM when spot < strike, ATM when spot = strike (premium is ignored).",C09 N038,SURE,
43,"Call intrinsic value = max(0, Spot - Strike); Put intrinsic value = max(0, Strike - Spot); zero for ATM and OTM options.",C09 N043,SURE,
143,$5 (the premium paid).,C09 N066,SURE,
144,"$95 for the put buyer (Strike $100 - Premium $5, if price falls to zero); $5 for the put seller (the premium).",C09 N068b,SURE,
184,"Call gives right to buy, Put gives right to sell; premium = intrinsic value + time value; buyer net profit = payoff - premium, seller net profit = premium - payoff.",C09 N064,SURE,
288,"ITM call: Strike = Spot - Intrinsic Value; ITM put: Strike = Spot + Intrinsic Value.",C09 N048b,SURE,
296,"Call ITM if spot > strike (IV = spot - strike), Put ITM if spot < strike (IV = strike - spot); ATM (spot = strike) and OTM have zero intrinsic value.",C09 N043,SURE,
352,"Call IV = max(0, Spot - Strike); Put IV = max(0, Strike - Spot); never below zero.",C09 N043,SURE,
388,"Intrinsic value = Rs 10 (130 - 120, ITM put); time value melts away as expiry nears and converges to zero on expiry day.",C09 N049,SURE,
389,"Gross payoff = Rs 60 (560 - 500); buyer net profit = Rs 20 (60 - 40); seller net loss = Rs 20; breakeven = Rs 540.",C09 N064,SURE,
390,"Upside capped at Rs 20.40/share or Rs 2,040 total ((120 - 100) + 0.40); breakeven = Rs 99.60/share; if price stays <= Rs 120, call lapses and writer keeps Rs 40 premium.",C09 N097,SURE,
540,"ITM call: Strike = Spot - Intrinsic Value; ITM put: Strike = Spot + Intrinsic Value.",C09 N048b,SURE,
545,"Call is ITM when spot > strike and ATM when spot = strike; Put is ITM when spot < strike and ATM when spot = strike.",C09 N038,SURE,
546,"Call IV = max(0, Spot - Strike); Put IV = max(0, Strike - Spot); zero for ATM/OTM.",C09 N043,SURE,
600,"Option premium = Intrinsic Value + Time Value, driven by spot, strike, time, volatility, and interest rates; higher strike lowers call and raises put; ITM strike = Spot - IV (call) or Spot + IV (put).",C09 N051a,SURE,
613,"Ignore premium (distractor); compare only spot vs strike: Call ITM if spot > strike, ATM if equal, OTM if spot < strike; Put is the mirror.",C09 N041b,SURE,
616,"Call IV = max(0, Spot - Strike); Put IV = max(0, Strike - Spot); zero for ATM/OTM.",C09 N043,SURE,
676,"For a call to be ITM, spot > 95.75 (for a put, spot < 95.75); premium is a distractor for ITM, though breakeven is 95.75 + premium (call) or 95.75 - premium (put).",C09 N041c,SURE,
731,"Call ITM if spot > strike (IV = spot - strike, strike = spot - IV); Put ITM if spot < strike (IV = strike - spot, strike = spot + IV); ATM and OTM have IV = 0.",C09 N048b,SURE,
754,"Option intrinsic value is max(0, Spot - Strike) for call and max(0, Strike - Spot) for put; futures carry obligations for both sides, but futures pricing/payoffs are not taught here.",C09 N043,HALF,"C09 teaches option intrinsic value and notes futures carry obligations, but does not teach futures pricing or futures payoff calculations."
767,"Covers call/put rights and obligations, European vs American styles, moneyness, intrinsic/time value, Greeks, put-call parity, payoffs, breakeven, and net profit.",C09 N017,SURE,
970,"The buyer (holder) holds the right without obligation; the seller (writer) holds the binding obligation if the buyer exercises.",C09 N031,SURE,
1207,"Right (without obligation) to sell the share at Rs 520; currently In-the-Money with Rs 20 intrinsic value.",C09 N018,SURE,
1208,"In-the-Money call exercised at expiry; gross payoff = Rs 60 (810 - 750), net profit = Rs 25 (60 - 35).",C09 N064,SURE,
1281,"Forward sale at 77 with spot 79: loss of Rs 2 per USD. (If a put at 77, it lapses: buyer loses only the premium, seller keeps the premium.)",C09 N068c,SURE,
1325,"Net profit = Rs 75,000 ((67 - 66.80 - 0.15) = 0.05 per unit x 15,00,000 units).",C09 N074,SURE,
1345,"Intrinsic value = 20 (520 - 500), Time value = 25 (45 - 20), Breakeven = 545 (500 + 45), Maximum loss = 45 (the premium).",C09 N109l,SURE,
1361,"Exercise timing: European options can be exercised only on expiry day; American options can be exercised on any day up to expiry.",C09 N025,SURE,
1384,"Protective put (hold the stock and buy a put option to cap downside loss while keeping ownership and upside).",C09 N090,SURE,
1399,"Negative / inverse: spot price and put option value move in opposite directions (put delta is between -1 and 0).",C09 N051a,SURE,
1446,Call option.,C09 N017,SURE,
1452,"Spot price minus strike price, never below zero (max(0, Spot - Strike)).",C09 N043,SURE,
1526,"Call option (European call if exercisable only on the future expiry date).",C09 N017,SURE,
1696,"Call IV = max(0, Spot - Strike), TV = Premium - IV, Breakeven = Strike + Premium, Buyer net profit = max(0, Expiry Spot - Strike) - Premium.",C09 N073,SURE,
1716,"C09 covers the five option premium drivers, Greeks, and put-call parity (and C08b covers ALM swaps), but formal call option pricing models are not taught.",C09 N050,HALF,"C09 teaches the five premium drivers, Greeks, and put-call parity (and C08b covers ALM swaps), but does not teach formal call option pricing models (such as Black-Scholes or binomial pricing)."
1769,"Call gives right to buy, Put gives right to sell; covers styles, moneyness, intrinsic/time value, breakeven, payoffs, and hedging.",C09 N017,SURE,
1854,"Call: spot > strike ITM, spot = strike ATM, spot < strike OTM; Put: spot < strike ITM, spot = strike ATM, spot > strike OTM (ignore premium).",C09 N038,SURE,
1922,"Option buyer net profit = payoff - premium (seller = premium - payoff); IRS net interest = Notional x |fixed - floating| x days/365.",C09 N064,SURE,
1942,"Call ITM if spot > strike, ATM if spot = strike, OTM if spot < strike; Put ITM if spot < strike, ATM if spot = strike, OTM if spot > strike.",C09 N041,SURE,
1995,"Call option (European call if exercisable only on the future expiry date).",C09 N017,SURE,
2001,"Spot price minus strike price, never below zero (max(0, Spot - Strike)).",C09 N043,SURE,
2156,"Spot minus strike (zero if spot <= strike).",C09 N043,SURE,
2308,"Net profit = Rs 1,700 ((750 - 725) x 100 = Rs 2,500 gross payoff minus Rs 800 total premium).",C09 N076b,SURE,
2333,When the spot price exceeds the strike price (spot > strike).,C09 N038,SURE,
2352,"Call holder exercises if expiry spot > strike (net profit = spot - strike - premium); put holder exercises if expiry spot < strike (net profit = strike - spot - premium, or loses premium if it lapses).",C09 N109a,SURE,
```

### Five questions where the class could mislead me
1. **Q676 (GBP/INR option — spot rate needed to be in-the-money — C09 N041b–N041c)**: C09 N041c draws a strict line between ITM (spot passes strike 95.75) and breakeven (strike ± premium). In a fill-in-the-blank exam question asking for a single exact spot rate given strike and premium, if the exam loosely meant breakeven while saying "in-the-money", following N041c strictly vs adding the premium could give the wrong number.
2. **Q1281 (Sold USD 2 months forward/put at 77, maturity spot 79 — C09 N068c)**: C09 N068c contrasts selling dollars forward at 77 (loss Rs 2/USD) with *buying* a put at 77 (lapses, lose premium), without stating the *put seller's* outcome (lapses, seller keeps premium); if the question means a short put, N068c could mislead me into answering "lose premium" instead of "keep premium".
3. **Q1447 & Q1996 (7-day INR-USD interest arbitrage — C08b N078–N079a, N087c–N087d)**: C08b N087d uses an additive approximation (annualised swap points + foreign rate − local rate = 1.37% p.a.) rather than selling the USD principal plus 7-day USD interest forward as in N075–N077, which can differ slightly from an exact compounded exam key.
4. **Q144 (Maximum profit on a put option position — C09 N067, N068b)**: Because the prompt does not specify buyer vs seller, a student who remembers N067 (buyer max profit = strike − premium = $95) without checking N068b (seller max profit = premium = $5) could pick the wrong side.
5. **Q388 (European put at Rs 120, strike Rs 130, 30 days — C09 N049, N062)**: C09 N049 states time value melts to zero at expiry and is highest at ATM, without noting European put lower-bound subtleties when deep ITM, which could mislead on a conceptual time-value option.

### Three topics where I would lose most marks
1. **Two-way forex forward swap-point tables (ascending vs descending premium/discount) (Q1923)**: Completely untaught in C08b.
2. **Formal Option Pricing Models (Black-Scholes / Binomial) (Q1716)**: C09 teaches the 5 drivers, Greeks, and put-call parity, but not formal pricing formulas.
3. **Futures pricing and payoff mechanics inside C09 (Q754)**: Not taught in C09, leaving mixed futures and intrinsic-value questions only half-covered here.
