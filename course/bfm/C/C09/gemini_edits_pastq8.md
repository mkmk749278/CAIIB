---

## repo: CAIIB id: C09 rows: 50 covered_before: 38 partly_before: 11 missing_before: 1 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N017, N043, N066 · strike defined; added reverse strike-price calculation from spot/IV or breakeven Row 2 · COVERED · N036–N041 · call and put ITM and ATM moneyness rules taught Row 3 · COVERED · N043, N047–N048 · intrinsic value formula and worked calculation covered Row 4 · COVERED · N021, N066 · long call maximum loss capped at upfront premium Row 5 · PARTLY · N067–N068a · added Long Put max profit (K−P) vs Short Put max gain (P) Row 6 · COVERED · N017–N020, N070–N080 · call and put concepts and worked numericals covered Row 7 · PARTLY · N017, N043, N066 · added reverse calculation of option strike price Row 8 · COVERED · N036–N048 · call/put ITM/ATM/OTM moneyness and intrinsic value covered Row 9 · COVERED · N042–N045 · intrinsic value definition and zero floor covered Row 10 · COVERED · N043, N046, N049, N062 · put intrinsic value and time-value convergence at expiry Row 11 · COVERED · N064, N070–N076 · European call exercise, intrinsic value, and net profit covered Row 12 · COVERED · N092–N098a · covered call payoff, capped upside, and lapsed premium covered Row 13 · PARTLY · N017, N043, N066 · added reverse strike-price formula and no-options drill Row 14 · COVERED · N036–N041 · call and put ITM and ATM classification covered Row 15 · COVERED · N043, N047–N048 · intrinsic value formula and worked sum covered Row 16 · COVERED · N036–N041 · full ITM, ATM, and OTM rules for calls and puts Row 17 · COVERED · N042–N045 · intrinsic value definition and non-negative floor covered Row 18 · PARTLY · N017, N042, N066 · added linking option price and breakeven back to strike Row 19 · PARTLY · N036–N041 · added trap warning that premium is a distractor for moneyness Row 20 · COVERED · N042–N045 · intrinsic value formula and zero floor covered Row 21 · PARTLY · N038, N066 · added ITM vs breakeven distinction and no-options GBP-INR practice Row 22 · COVERED · N036–N048 · strike, ITM/ATM/OTM moneyness, and intrinsic value covered Row 23 · COVERED · N042–N048 · option intrinsic value covered here (futures covered in C08) Row 24 · COVERED · N017–N020, N070–N080 · call and put theory and worked numericals covered Row 25 · COVERED · N014–N015, N030–N031 · buyer holds right; seller holds binding obligation Row 26 · COVERED · N018, N040–N041 · put option confers right to sell at strike price Row 27 · COVERED · N064, N070–N076 · European call exercise, intrinsic value, and net profit covered Row 28 · PARTLY · N068–N068a · added OTM short-put expiry vs forward-sale contrast Row 29 · COVERED · N070–N074 · per-unit call net profit scaled across large contract units Row 30 · COVERED · N021, N047–N048, N066 · intrinsic value, time value, breakeven, max loss covered Row 31 · COVERED · N023–N025 · European expiry-only vs American any-day exercise covered Row 32 · COVERED · N090–N091 · protective put hedges downside while retaining upside Row 33 · MISSING · — · added inverse spot–put correlation and Black-Scholes driver directions Row 34 · COVERED · N017 · call option right-to-buy definition covered Row 35 · COVERED · N043 · call intrinsic value as spot minus strike covered Row 36 · COVERED · N017 · call option right-to-buy definition covered Row 37 · COVERED · N043 · call intrinsic value as spot minus strike covered Row 38 · COVERED · N070–N076, N079–N080 · ITM and OTM call option numericals worked Row 39 · PARTLY · N050–N053 · added Black-Scholes model name and all five driver directions Row 40 · COVERED · N017–N020 · call and put fundamentals covered Row 41 · COVERED · N036–N041 · ITM, ATM, and OTM moneyness concepts covered Row 42 · COVERED · N064, N070–N080 · call/put P\&L covered here (IRS covered in C08b) Row 43 · COVERED · N036–N041 · call and put moneyness mirror definitions covered Row 44 · COVERED · N017 · call option right-to-buy definition covered Row 45 · COVERED · N043 · call intrinsic value formula covered Row 46 · COVERED · N043, N047–N048 · call intrinsic value formula and worked sum covered Row 47 · COVERED · N017–N020, N036–N041 · call and put basics and moneyness covered Row 48 · PARTLY · N070–N078 · added per-unit vs total-contract premium numerical trap Row 49 · COVERED · N038 · call ITM when spot exceeds strike covered Row 50 · PARTLY · N070–N080 · added integrated treasury call-and-put case study

## Edits

```
N007 | Calls, puts, moneyness, and option payoffs show up in almost every exam sitting, both as quick checks and full case sets.
N041 + | Moneyness classifications for calls and puts came up in December 2023, July 2024, and December 2026.
N041 + | Watch a sharp trap from recent papers: the question lists spot, strike, and premium together and asks whether the option is In-the-Money, At-the-Money, or Out-of-the-Money. Ignore the premium completely when judging moneyness, because moneyness compares only spot against strike.
N041 + | Keep In-the-Money separate from breakeven too: a call is In-the-Money the moment spot rises even one paise above strike, whereas the buyer only breaks even once spot reaches strike plus premium.
N048 + | Intrinsic value and time value have appeared repeatedly in July 2024, June 2025, December 2025, and December 2026.
N048 + | Earlier papers mostly gave spot and strike and asked for intrinsic value directly, whereas recent 2026 papers also flip the formula and ask you to work out the strike price.
N048 + | For an In-the-Money call, strike equals spot minus intrinsic value, or breakeven minus premium; for an In-the-Money put, strike equals spot plus intrinsic value, or breakeven plus premium.
N051 + | Indian exchanges use the Black-Scholes model with these five inputs, and the direction of each driver matters.
N051 + | A higher spot price lifts a call premium but lowers a put premium, so underlying price and put option value move in opposite directions — a strong negative correlation.
N051 + | A higher strike price does the reverse: it lowers a call premium and lifts a put premium. Longer time to expiry lifts both, and a higher domestic interest rate raises a call premium while lowering a put premium.
N067 | Long Put breaks even at strike minus premium; loss caps at premium, and maximum profit is strike minus premium if the underlying falls to zero.
N068a + | Option payoffs, breakeven, and maximum profit or loss came up across June 2023, June 2025, and December 2026, including typed no-options currency questions.
N068a + | Read carefully whether the question asks about the buyer or the seller: on a put option, the seller's maximum gain is only the premium, while the buyer's maximum profit is strike minus premium.
N068a + | Also separate a short put from a forward sale: if you sell a dollar forward at seventy-seven and expiry spot hits seventy-nine, you lose two rupees per dollar; if you sell a dollar put at strike seventy-seven and spot hits seventy-nine, the put lapses Out-of-the-Money and you keep the premium with zero payoff loss.
N076 + | Watch a second numerical trap: check whether the question gives premium per unit or total premium for the whole contract. If total premium is given for a lot of one hundred shares, compute gross payoff across all shares first and deduct that total premium once — never multiply a total premium by the lot size.
N080 + | Now work through a full branch treasury case in today's exam style, where you derive each step yourself without relying on answer choices.
N080 + | South Bank's forex desk tracks two European exchange-traded currency options expiring on Friday. Client A, an importer, buys twenty lots of pound-rupee calls — one thousand pounds per lot, so twenty thousand pounds total — at strike one hundred eight point five zero and premium one point two five rupees per pound.
N080 + | Client B, an exporter, buys fifteen lots of dollar-rupee puts — fifteen thousand dollars total — at strike eighty-six point four zero, paying a total contract premium of twelve thousand rupees. On expiry day, F-B-I-L fixes pound-rupee at one hundred ten point six zero and dollar-rupee at eighty-five point two zero.
N080 + | Step one: is Client A's pound-rupee call In-the-Money, and what exact expiry rate does Client A need to break even? [hold 8s]
N080 + | Yes, it is In-the-Money because spot one hundred ten point six zero exceeds strike one hundred eight point five zero. For breakeven, press one zero eight point five zero, plus, one point two five, equals one hundred nine point seven five rupees per pound.
N080 + | Step two: find Client A's net profit across all twenty lots, and the option writer's result. [hold 10s]
N080 + | First find unit payoff: press one one zero point six zero, minus, one zero eight point five zero, equals two point one zero rupees. Subtract premium: minus, one point two five, equals zero point eight five rupees per pound. Now multiply by two zero zero zero zero, equals seventeen thousand rupees net profit for Client A, and a seventeen thousand rupee loss for the writer.
N080 + | Step three: does Client B exercise the dollar-rupee put, and what is Client B's net profit? Watch the total premium here. [hold 10s]
N080 + | Spot eighty-five point two zero is below strike eighty-six point four zero, so the put is In-the-Money and exercised. Press eight six point four zero, minus, eight five point two zero, equals one point two zero rupees per dollar. Multiply by one five zero zero zero, equals eighteen thousand rupees gross payoff. Subtract total premium once: minus, one two zero zero zero, equals six thousand rupees net profit.
N080 + | Notice that dividing twelve thousand by fifteen thousand gives zero point eight zero rupees premium per dollar, so Client B's breakeven was eighty-five point six zero.
N080 + | Step four: suppose dollar-rupee had fixed at eighty-seven point one zero instead. What would Client B lose, and what would the put writer earn? [hold 8s]
N080 + | At eighty-seven point one zero, spot sits above strike eighty-six point four zero, so the put lapses Out-of-the-Money. Client B loses only the twelve thousand rupee premium, and the put writer keeps twelve thousand rupees — unlike a forward sale at eighty-six point four zero, which would have lost seventy paise per dollar.
N109 + | Before we map the lesson, run a quick seven-question past-exam round across the formats you will face on screen.
N109 + | Question one, statements I, II, and III: a trader buys a call at strike six hundred, premium fifty, with spot at six thirty-five. Statement I: intrinsic value is thirty-five. Statement II: time value is fifteen. Statement III: maximum loss is six hundred. Which statements are correct? [hold 8s]
N109 + | Only statements I and II are correct: intrinsic value is six thirty-five minus six hundred, thirty-five; time value is fifty minus thirty-five, fifteen; and maximum loss is the fifty-rupee premium, not the strike.
N109 + | Question two, no options: an In-the-Money call option has a spot rate of ninety-two point four zero and an intrinsic value of one point six five. Type the exact strike price. [hold 8s]
N109 + | Ninety point seven five, because for an In-the-Money call, strike equals spot minus intrinsic value: ninety-two point four zero minus one point six five.
N109 + | Question three: which of the following is NOT true about option pricing and moneyness? A, higher volatility raises both call and put premiums; B, spot price and put value move in opposite directions; C, a higher premium turns an Out-of-the-Money call into an In-the-Money call; D, time value drops to zero at expiry. [hold 8s]
N109 + | Option C is NOT true, because moneyness depends only on spot versus strike and never on the premium.
N109 + | Question four, no options: a pound-rupee call has strike one hundred four point two five, premium one point one five, and spot one hundred four point eight zero. What expiry spot rate does the buyer need to break even? [hold 8s]
N109 + | One hundred five point four zero, which is strike one hundred four point two five plus premium one point one five; at one hundred four point eight zero the call is already In-the-Money, but not yet at breakeven.
N109 + | Question five, mini-case: South Bank holds a block of corporate shares and wants to guard against a price fall without giving up gains if the market rallies. Which option position should it take? [hold 6s]
N109 + | Buy a put option — a protective put — which sets a downside floor while keeping upside open.
N109 + | Question six: a put option carries a strike of four hundred and a premium of twenty-two rupees. What is the maximum profit for the put buyer, and what is the maximum gain for the put seller? [hold 8s]
N109 + | Three hundred seventy-eight rupees for the buyer, strike minus premium if the price falls to zero, and twenty-two rupees for the seller, capped at the premium received.
N109 + | Question seven: a dealer buys a call on two hundred shares at strike three hundred ten, paying a total premium of two thousand six hundred rupees. If expiry spot is three hundred thirty-two, find net profit. [hold 10s]
N109 + | One thousand eight hundred rupees: gross payoff is twenty-two times two hundred, four thousand four hundred, minus the two thousand six hundred total premium deducted once.
N113 | And next class opens R-B-I's derivative rulebook: an exporter cancels a forward in November 2026. Can the bank rebook it?
```

## Facts to add

none

## Facts to check

- **Recall Row 5 (2023-06, t7CCkxJNJHA [12:52])**: Claims maximum profit on a "put option position" (strike \$100, premium \$5) is \$5. That holds only for a **short put (writer)** (F21); for a **long put (buyer)**, maximum profit is `Strike − Premium = $95` (F19).
- **Recall Row 12 (2025-06, Scribd)**: Covered call writer owns 100 shares at Rs 100 and sells a call at strike Rs 120 for Rs 0.40/share (Rs 40 total). The claimed answer says "Max profit Rs 40 if expires worthless; delivers at Rs 120 if above strike" — Rs 40 is the max profit on the **short call leg alone**, whereas combined covered-call maximum profit if spot ≥ Rs 120 is `(120 − 100) × 100 + 40 = Rs 2,040` (F25).
- **Recall Row 21 (2026-12 Shift 2, 90WPVduh8W0 [6:39])**: Describes a no-options GBP/INR numerical (strike 95.75, premium given) as finding "the spot rate needed to be in-the-money", whereas the examiner-pattern note confirms adding premium to strike (`K + P`) — which is the **call buyer's breakeven rate** (F18), not the ITM threshold (`S > K`, F9).
- **Recall Row 28 (2025, nxxtRA3StYU [25:33])**: Conflates "sold USD 2 months forward/put at 77" with maturity spot 79 and claims a loss of Rs 2 per USD. A **forward sale** at 77 loses Rs 2/USD when spot is 79, whereas a **short put** at strike 77 expires Out-of-the-Money (`79 > 77`), so the put writer has zero payoff loss and keeps the premium (F10, F21).
- **Script `C09_lines.txt` N007 & N113**: N007 used the banned phrase `"were tested"` and N113 spelled out `"twenty twenty-six"` instead of digits `"2026"`; both are fixed in `## Edits`.

## Numbers checked

- **Treasury Case — Client A (Long GBP-INR Call, 20 lots × 1,000 = 20,000 GBP, K = 108.50, P = 1.25, S_T = 110.60)**:
  - Check 1 (per-unit): ITM (`110.60 > 108.50`); IV = `110.60 − 108.50 = 2.10`; Breakeven = `108.50 + 1.25 = 109.75`; Net profit/GBP = `2.10 − 1.25 = 0.85`; Total net profit = `0.85 × 20,000 = Rs 17,000` (Writer: `−Rs 17,000`).
  - Check 2 (total contract): Gross payoff = `(110.60 − 108.50) × 20,000 = Rs 42,000`; Total premium = `1.25 × 20,000 = Rs 25,000`; Net profit = `42,000 − 25,000 = Rs 17,000`.
- **Treasury Case — Client B (Long USD-INR Put, 15 lots × 1,000 = 15,000 USD, K = 86.40, total P = Rs 12,000, S_T = 85.20)**:
  - Check 1 (total contract): ITM (`85.20 < 86.40`); IV = `86.40 − 85.20 = 1.20`; Gross payoff = `1.20 × 15,000 = Rs 18,000`; Net profit = `18,000 − 12,000 = Rs 6,000`.
  - Check 2 (per-unit): Per-USD premium = `12,000 / 15,000 = Rs 0.80`; Breakeven = `86.40 − 0.80 = 85.60`; Net profit/USD = `1.20 − 0.80 = 0.40`; Total = `0.40 × 15,000 = Rs 6,000`.
- **Treasury Case — Client B Alternate Expiry (S_T = 87.10)**:
  - Check 1 (option): OTM (`87.10 > 86.40`), IV = `0`; Buyer P\&L = `0 − 12,000 = −Rs 12,000`; Writer P\&L = `+Rs 12,000`.
  - Check 2 (forward contrast): Short forward at `86.40` vs spot `87.10` loses `87.10 − 86.40 = Rs 0.70/USD` (`−Rs 10,500` on 15,000 USD).
- **Past-Exam Round Q1 (Long Call, K = 600, S = 635, P = 50)**:
  - Check 1: IV = `max(635 − 600, 0) = 35`; TV = `50 − 35 = 15`; Max loss = `50`.
  - Check 2: `IV + TV = 35 + 15 = 50 = P`; Breakeven = `600 + 50 = 650`.
- **Past-Exam Round Q2 (Reverse Strike, ITM Call, S = 92.40, IV = 1.65)**:
  - Check 1: `K = S − IV = 92.40 − 1.65 = 90.75`.
  - Check 2: `S − K = 92.40 − 90.75 = 1.65 = IV`.
- **Past-Exam Round Q4 (GBP-INR Call Breakeven, K = 104.25, P = 1.15, S = 104.80)**:
  - Check 1: Breakeven = `104.25 + 1.15 = 105.40`; at `104.80`, `S > K` (ITM, IV = `0.55`).
  - Check 2: At `S_T = 105.40`, Payoff = `105.40 − 104.25 = 1.15`, Net profit = `1.15 − 1.15 = 0`.
- **Past-Exam Round Q6 (Put Max Profit/Gain, K = 400, P = 22)**:
  - Check 1: Long Put max profit (at `S_T = 0`) = `400 − 22 = Rs 378`; Short Put max gain (when `S_T ≥ 400`) = `Rs 22`.
  - Check 2: Zero-sum check at `S_T = 0`: Buyer `+378`, Seller `22 − 400 = −378`, sum = `0`.
- **Past-Exam Round Q7 (Long Call with Total Premium, 200 shares, K = 310, S_T = 332, total P = Rs 2,600)**:
  - Check 1 (total contract): Gross payoff = `(332 − 310) × 200 = 22 × 200 = Rs 4,400`; Net profit = `4,400 − 2,600 = Rs 1,800`.
  - Check 2 (per share): Per-share premium = `2,600 / 200 = Rs 13`; Net profit/share = `22 − 13 = Rs 9`; Total = `9 × 200 = Rs 1,800`.
