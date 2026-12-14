---

## repo: CAIIB id: C09 rows: 50 covered_before: 38 partly_before: 11 missing_before: 1 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · PARTLY · N017, N043, N066 · strike defined; added reverse strike-price calculation from spot/IV or breakeven Row 2 · COVERED · N036–N041 · call and put ITM and ATM moneyness rules taught Row 3 · COVERED · N043, N047–N048 · intrinsic value formula and worked calculation covered Row 4 · COVERED · N021, N066 · long call maximum loss capped at upfront premium Row 5 · PARTLY · N067–N068a · added Long Put max profit (K−P) vs Short Put max gain (P) Row 6 · COVERED · N017–N020, N070–N080 · call and put concepts and worked numericals covered Row 7 · PARTLY · N017, N043, N066 · added reverse calculation of option strike price Row 8 · COVERED · N036–N048 · call/put ITM/ATM/OTM moneyness and intrinsic value covered Row 9 · COVERED · N042–N045 · intrinsic value definition and zero floor covered Row 10 · COVERED · N043, N046, N049, N062 · put intrinsic value and time-value convergence at expiry Row 11 · COVERED · N064, N070–N076 · European call exercise, intrinsic value, and net profit covered Row 12 · COVERED · N092–N098a · covered call payoff, capped upside, and lapsed premium covered Row 13 · PARTLY · N017, N043, N066 · added reverse strike-price formula and no-options drill Row 14 · COVERED · N036–N041 · call and put ITM and ATM classification covered Row 15 · COVERED · N043, N047–N048 · intrinsic value formula and worked sum covered Row 16 · COVERED · N036–N041 · full ITM, ATM, and OTM rules for calls and puts Row 17 · COVERED · N042–N045 · intrinsic value definition and non-negative floor covered Row 18 · PARTLY · N017, N042, N066 · added linking option price and breakeven back to strike Row 19 · PARTLY · N036–N041 · added trap warning that premium is a distractor for moneyness Row 20 · COVERED · N042–N045 · intrinsic value formula and zero floor covered Row 21 · PARTLY · N038, N066 · added ITM vs breakeven distinction and no-options GBP-INR practice Row 22 · COVERED · N036–N048 · strike, ITM/ATM/OTM moneyness, and intrinsic value covered Row 23 · COVERED · N042–N048 · option intrinsic value covered here (futures covered in C08) Row 24 · COVERED · N017–N020, N070–N080 · call and put theory and worked numericals covered Row 25 · COVERED · N014–N015, N030–N031 · buyer holds right; seller holds binding obligation Row 26 · COVERED · N018, N040–N041 · put option confers right to sell at strike price Row 27 · COVERED · N064, N070–N076 · European call exercise, intrinsic value, and net profit covered Row 28 · PARTLY · N068–N068a · added OTM short-put expiry vs forward-sale contrast Row 29 · COVERED · N070–N074 · per-unit call net profit scaled across large contract units Row 30 · COVERED · N021, N047–N048, N066 · intrinsic value, time value, breakeven, max loss covered Row 31 · COVERED · N023–N025 · European expiry-only vs American any-day exercise covered Row 32 · COVERED · N090–N091 · protective put hedges downside while retaining upside Row 33 · MISSING · — · added inverse spot–put correlation and Black-Scholes driver directions Row 34 · COVERED · N017 · call option right-to-buy definition covered Row 35 · COVERED · N043 · call intrinsic value as spot minus strike covered Row 36 · COVERED · N017 · call option right-to-buy definition covered Row 37 · COVERED · N043 · call intrinsic value as spot minus strike covered Row 38 · COVERED · N070–N076, N079–N080 · ITM and OTM call option numericals worked Row 39 · PARTLY · N050–N053 · added Black-Scholes model name and all five driver directions Row 40 · COVERED · N017–N020 · call and put fundamentals covered Row 41 · COVERED · N036–N041 · ITM, ATM, and OTM moneyness concepts covered Row 42 · COVERED · N064, N070–N080 · call/put P\&L covered here (IRS covered in C08b) Row 43 · COVERED · N036–N041 · call and put moneyness mirror definitions covered Row 44 · COVERED · N017 · call option right-to-buy definition covered Row 45 · COVERED · N043 · call intrinsic value formula covered Row 46 · COVERED · N043, N047–N048 · call intrinsic value formula and worked sum covered Row 47 · COVERED · N017–N020, N036–N041 · call and put basics and moneyness covered Row 48 · PARTLY · N070–N078 · added per-unit vs total-contract premium numerical trap Row 49 · COVERED · N038 · call ITM when spot exceeds strike covered Row 50 · PARTLY · N070–N080 · added integrated treasury call-and-put case study

## Edits

```
N007 | Calls, puts, moneyness and option payoffs come up in almost every sitting we have recalls for, as quick checks and as full case sets.
N041 + | Moneyness was asked in December twenty twenty-three, July twenty twenty-four and many times in December twenty twenty-six.
N041 + | Those papers print spot, strike and premium together and ask in, at or out of the money. The premium is a distractor; moneyness compares only spot with strike.
N041 + | And keep in the money apart from breakeven. A call is in the money as soon as spot passes strike, but its buyer breaks even only at strike plus premium.
N048 + | Intrinsic value was asked in July twenty twenty-four, December twenty twenty-five and December twenty twenty-six. The newest papers also turn it round and ask for the strike.
N048 + | For a call in the money, strike is spot minus intrinsic value. For a put in the money, strike is spot plus intrinsic value.
N051 + | The direction of each driver matters too. A higher spot lifts a call and lowers a put, so a put's value moves against the share price. A higher strike does the reverse. More time to expiry lifts both.
N067 | Long Put breaks even at strike minus premium; loss caps at premium, and the most it can make is strike minus premium, if the price falls to zero.
N068a + | Read whether the question asks about the buyer or the seller. On a put, the seller's best case is the premium; the buyer's best case is strike minus premium.
N068a + | And do not mix a forward with an option. Sell dollars forward at seventy-seven, and if spot ends at seventy-nine you lose two rupees a dollar. Buy a put at seventy-seven instead, and it simply lapses; you lose only the premium.
N076 + | One more trap: check whether the premium is given per unit or as a total. If it is the total for the whole contract, find the payoff on all the units first, then take the total premium away once.
N109 + | Now one case with two clients, the way recent papers set it. At South Bank, Client A, an importer, buys pound-rupee calls on twenty thousand pounds, strike one hundred eight fifty, premium one rupee twenty-five a pound.
N109 + | Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in all as premium. At expiry, F-B-I-L fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
N109 + | Step one: is Client A's call in the money, and where does it break even?
N109 + | In the money, because spot is above strike. Breakeven is one hundred eight fifty plus one twenty-five: one hundred nine seventy-five.
N109 + | Step two: Client A's net profit?
N109 + | One hundred ten sixty minus one hundred eight fifty is two rupees ten; less one twenty-five premium is eighty-five paise; times twenty thousand pounds: seventeen thousand rupees. The writer loses the same.
N109 + | Step three: Client B's net profit? Watch the premium.
N109 + | Eighty-six forty minus eighty-five twenty is one rupee twenty, times fifteen thousand dollars: eighteen thousand. Take the total premium away once: six thousand rupees.
N109 + | Step four: if the dollar had fixed at eighty-seven ten instead, what would Client B lose?
N109 + | Only the twelve thousand rupees of premium; the put lapses. A forward sale at eighty-six forty would have lost seventy paise on every dollar.
N109 + | Now five questions in the forms the papers use. Question one, three statements. A call has strike six hundred, premium fifty, spot six thirty-five. One: intrinsic value is thirty-five. Two: time value is fifteen. Three: the buyer's maximum loss is six hundred. Which are correct?
N109 + | One and two. The buyer can lose only the fifty-rupee premium.
N109 + | Question two, type the answer. A call in the money has spot ninety-two forty and intrinsic value one rupee sixty-five. The strike?
N109 + | Ninety rupees seventy-five paise: spot minus intrinsic value.
N109 + | Question three: which is not true? Higher volatility raises both premiums; spot and put value move in opposite directions; a higher premium turns a call from out of the money to in the money.
N109 + | The last. Moneyness depends only on spot and strike.
N109 + | Question four: a put has strike four hundred and premium twenty-two. The buyer's maximum profit, and the seller's?
N109 + | The buyer, three hundred seventy-eight, if the price falls to zero. The seller, twenty-two, the premium.
N109 + | Question five, type the answer. A dealer buys a call on two hundred shares at strike three hundred ten, paying two thousand six hundred rupees in all. Expiry spot is three hundred thirty-two. Net profit?
N109 + | One thousand eight hundred rupees. Twenty-two times two hundred is four thousand four hundred, less the total premium once.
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
