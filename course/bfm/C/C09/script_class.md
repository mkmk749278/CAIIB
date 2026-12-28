# C09 · "Options: choice, premium, and payoff" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (13 Dec 2026, batch 8)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch8.md`), every edit checked (MIBOR = Mumbai Interbank Outright Rate; recall lines varied); content review `course/bfm/_batches/review_batch8.md` 0 H / 1 M / 2 L fixed (recall reveal moved after the hold). Previous version kept as `script_class_c3.md`. Earlier: **c3 (2026-12-07): reviews c1, c2 (ADOPT WITH FIXES), fixes applied; LOCKED.**
- **pq8 (2026-12-14) LOCKED: past-question pass, batch 8** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq8.md` 0 H / 5 M / 11 L fixed).
* Plan: course/bfm/C/plans_C.md §C09 (v4 split: C08 = basics/forwards/futures; C08b = FRAs/swaps; C09 = options; C09b = RBI derivative rules & 2025–26 changes; v3 additions: premium = intrinsic + time value & drivers, structured vs vanilla & embedded options, option basics incl. max loss, moneyness for calls & puts separately, European vs American incl. India's exchange style, option payoff case set incl. covered call).
* Syllabus: C6.3 (Options: calls, puts, European vs American, moneyness, intrinsic & time value, pricing drivers, payoff vs profit, four positions, vanilla vs structured, embedded options) and C5.4 (hedging with options keeps the upside: protective put, covered call).
* Facts: `research/bfm/facts/C6.3_C09.md`, rows [F1]–[F32] by position. Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · RBI MD – Rupee Interest Rate Derivatives Directions 2025 (updated 22 Sep 2026) · RBI MD – Market-makers in OTC Derivatives Directions 2021 (updated 21 Feb 2025) · SEBI Circular CIR/DNPD/6/2010 (European stock options) · NSE currency options contract specification · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Nice and settled, everyone? Last class promised the right to say no; today we find out what that right costs."; goodbye "Every right has its price, and you can count it now. Keep that thought; next class, we open the rulebook behind it."
* Story: Mr. Iqbal (illustrative), a South Bank customer, holds 100 shares bought at ₹500 and wants extra income without selling (covered call, ch 4; protective put homework). Sum 2: a South Bank importer client buys exchange USD-INR calls. All names, prices and amounts illustrative.
* Holds: questions 3 s; one-step sums 8 s; "your turn" 15 s; blank map 5 s; homework 5 s.
* Say it right: "R-B-I", "F-R-A", "F-B-I-L", "O-T-C"; "dollar-rupee" for USD-INR; "eighty-four rupees" for ₹84.0000; "Mr. Iqbal" (ik-BAAL).
* Not in this video: RBI's derivative rulebook — suitability, user classes, ISDA, FERR 20 %, no rebooking, novation, LEI / UTI, PV01 cap removal (next class); the USD 5 m no-proof limit (taught in C08); forwards and futures (C08), FRAs and swaps (C08b); option Greeks beyond Theta / Vega names; option pricing formulas (named only).
* Length (c3): 110 spoken lines, 1,817 spoken words ÷ 140 wpm + 94 s holds ≈ 14.55 min (≈ 14.65 read aloud); 0 lines > 25 words.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: the four hockey-stick payoff lines (long call, long put, short call, short put) and the two-colour premium bar (intrinsic value + time value).
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 12 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Picture Mr. Iqbal, a South Bank customer holding one hundred shares bought at five hundred rupees each. He expects the price to stay flat for a month and wants extra income without selling.
> 1 C: rule-version card (text in header "Rule version") · S: notebook page; title "Options: choice, premium, and payoff"

N002 · Should he buy a put, or sell a call?
> 1 S: desk + 8-function calculator icon · H: 4 s

N003 · Keep your choice in mind for chapter four. First, a quick directional recall from last class's ten-crore six by nine FRA bought at six point two zero percent, when the reference fixed at five point eight zero percent: who pays whom?
> 1 S: homework card "Bought 6×9 FRA · ₹10 cr · FRA 6.20 % · reference 5.80 % · 92 days · who pays?" · H: 4 s

N004 · The buyer pays the seller, because rates fell below the FRA rate, and the discounted cheque comes to ninety-nine thousand three hundred sixty-nine rupees twenty-two paise.
> 1 N: "100000000 × 0.40 % × 92 ÷ 365 = 100821.92 · 0.058 × 92 ÷ 365 + 1 = 1.01461918 · 100821.92 ÷ 1.01461918 = ₹99,369.22 · buyer → seller ✓"

N005 · And from two classes back: does a futures buyer hold a right, or an obligation?
> 1 S: recall card "Futures buyer: right or obligation?" · H: 4 s

N006 · An obligation, and the seller has one too. Tonight's tool gives one side a right instead.
> 1 N: "Futures: both sides obliged (daily margin) · Option: buyer's right ✓"

N007 · Calls, puts, moneyness and option payoffs come up in almost every sitting we have recalls for, as quick checks and as full case sets.
> 1 C: exam-signal badge "Tested Jun 2023–Dec 2026: calls, puts, ITM/ATM/OTM, intrinsic value, strike, covered call"

N008 · In this class we cover calls and puts, split an option premium, separate payoff from net profit, and see how to hedge while keeping upside.
> 1 N: goal bar "Styles → Moneyness & Premium → Payoff & Profit → Hedging"

## Chapter 1 · Call, Put, and Option Styles

N013 · Start with how an option differs from a forward or a future.
> 1 S: chapter title "1 · Call, Put, and Option Styles" · 2 M: branch node "Derivatives → Options"

N014 · Forwards and futures bind both sides. An option gives the buyer a right, with no obligation.
> 1 N: "Option = buyer's right, NO obligation · not to be confused with an option-period forward (A05: delivery is compulsory, only the date is chosen)" [F1] · 2 B: underline "right"

N015 · The seller, or writer, accepts the binding obligation if the buyer chooses to exercise.
> 1 N: "Seller (writer) = binding obligation" [F1]

N016 · For that privilege, the buyer pays an upfront fee called the premium to the seller.
> 1 N: "Upfront fee = Premium (Buyer → Seller)" [F1, F4]

N017 · A call option gives the buyer the right to buy the underlying at a fixed strike price.
> 1 C: names-first card "Call Option = Right to BUY at Strike (K)" [F2, F5]

N018 · A put option gives the buyer the right to sell the underlying at a fixed strike price.
> 1 C: names-first card "Put Option = Right to SELL at Strike (K)" [F3, F5]

N019 · Quick check: if you expect a stock or currency to rise, do you buy a call or a put?
> 1 S: question prompt "Expect price to RISE → Call or Put?" · H: 4 s

N020 · Buy a call, because buying at a lower strike pays off when prices climb.
> 1 N: "Bullish → Buy Call · Bearish → Buy Put" [F2, F3]

N021 · Remember this asymmetry: the buyer can lose at most the premium; the seller can gain at most that same premium.
> 1 N: "Buyer max loss = premium paid · Seller max gain = premium received" [F4] · B: box "premium"

N023 · Now check exercise style. Many learners assume European and American options mean where the contract trades.
> 1 C: trap card "Myth: European = Europe · American = USA" [F6]

N024 · Geography has nothing to do with it. Style only tells you when the buyer can exercise.
> 1 B: strike through myth · 2 N: "Style = WHEN you can exercise" [F6]

N025 · A European option is exercised only on expiry day; an American one on any day up to expiry.
> 1 C: compare card "European: expiry day only · American: any day up to expiry · Bermudan: set dates only" [F6]

N027 · Which style do India's exchange-traded currency options and equity options use?
> 1 S: India exchange badge "NSE / BSE Currency & Equity Options → ?" · H: 4 s

N028 · European. Exchange currency and equity options in India are European, and so are RBI's plain-vanilla, meaning standard no-frills, OTC options for users.
> 1 N: "India: exchange currency (7 pairs) & stock options (CE/PE) = European · RBI OTC options for users = European (RMIBD 2.2, 3.2(i))" [F7, F8]

N029 · Seven currency pairs trade there, in lots of one thousand dollars, euros or pounds, or one lakh yen for the yen-rupee pair, with premium and settlement in rupees.
> 1 N: "USD-INR, EUR-INR, GBP-INR, JPY-INR, EUR-USD, GBP-USD, USD-JPY · ≤ 12 months · cash-settled in INR · INR pairs at FBIL Reference Rate · premium in INR · lot USD 1,000 (NSE spec)" [F7]

N030 · Quick check on option basics. First: who carries the binding obligation in an option contract?
> 1 S: pause-check banner "Ch 1 Check (1/2)" · H: 4 s

N031 · The option seller or writer, because the buyer holds only a right.
> 1 N: "1. Seller (writer) ✓" [F1]

N032 · Second: can you exercise an Indian exchange dollar-rupee call ten days before expiry?
> 1 S: pause-check banner "Ch 1 Check (2/2)" · H: 4 s

N033 · No, because Indian exchange currency options are European and exercise only on expiry day.
> 1 N: "2. No — European style ✓" [F6, F7]

N034 · So the buyer holds the right with capped loss, the seller carries the obligation, and India's exchange options are European.
> 1 G: Ch 1 summary strip

## Chapter 2 · Moneyness and the Two Halves of Premium

N035 · Now moneyness. But tell me first: what is the maximum amount an option seller can ever earn?
> 1 S: chapter title "2 · Moneyness and the Two Halves of Premium" · 2 S: recall card · H: 4 s

N036 · Only the premium received upfront. Now compare spot price against strike price, which markets call moneyness.
> 1 N: "Seller max gain = Premium ✓" [F4] · 2 S: scale "Spot (S) vs Strike (K)"

N037 · Start with a call, the right to buy at strike price K. When is a call immediately valuable?
> 1 S: Call moneyness ladder · H: 4 s

N038 · When spot exceeds strike. For a call: spot above strike is In-the-Money, equal is At-the-Money, below is Out-of-the-Money.
> 1 C: names-first card "Call: S > K (ITM) · S = K (ATM) · S < K (OTM)" [F9]

N039 · Watch the classic exam trap. Many assume a put is also In-the-Money when spot exceeds strike.
> 1 C: trap card "Wrong: Put ITM when S > K" [F10]

N040 · Flip it. A put is the right to sell at strike price K. Selling at five hundred when market is four eighty wins.
> 1 B: strike through wrong line · 2 N: "Put = right to SELL high" [F3, F10]

N041 · So a put is the mirror: spot below strike is In-the-Money, equal is At-the-Money, above is Out-of-the-Money.
> 1 C: mirror card "Put: S < K (ITM) · S = K (ATM) · S > K (OTM) · ITM = strike better than market" [F10] · 2 B: box "Put ITM: S < K"

N041a · Moneyness came up in December twenty twenty-three, July twenty twenty-four, and repeatedly in December twenty twenty-six.
> 1 C: card "Moneyness asked: Dec 2023 · Jul 2024 · Dec 2026 (many)"

N041b · Those papers print spot, strike and premium together and ask in, at or out of the money. The premium is a distractor; moneyness compares only spot with strike.
> 1 C: trap card "Premium printed = distractor · moneyness = spot vs strike only" [F2]

N041c · And keep in the money apart from breakeven. A call is in the money as soon as spot passes strike, but its buyer breaks even only at strike plus premium.
> 1 N: "Call ITM: spot > strike · breakeven: strike + premium"

N042 · Now split option premium into two blocks: Premium equals Intrinsic Value plus Time Value.
> 1 S: two-colour bar "Premium = Intrinsic Value + Time Value" [F11]

N043 · Intrinsic value is what exercising now would give: spot minus strike for a call, strike minus spot for a put, never below zero.
> 1 N: "Call IV = max(S − K, 0) · Put IV = max(K − S, 0) · IV ≥ 0 always" [F12]

N045 · Every At-the-Money and Out-of-the-Money option has zero intrinsic value; its entire premium is time value.
> 1 N: "ATM & OTM → IV = 0; Premium = 100% Time Value" [F12]

N046 · Time value is Premium minus Intrinsic Value. It pays for the chance of a favourable move before expiry.
> 1 N: "Time Value = Premium − Intrinsic Value" [F11, F13]

N047 · Quick sum one: a call with spot five hundred twenty-five, strike five hundred ten, and premium twenty-two rupees.
> 1 S: Sum 1 data card "Call (illustrative): S = ₹525 · K = ₹510 · Premium = ₹22"

N048 · Five hundred twenty-five minus five hundred ten equals fifteen rupees intrinsic value. Twenty-two minus fifteen equals seven rupees time value.
> 1 N: "525 − 510 = ₹15 (IV) · 22 − 15 = ₹7 (TV)" [F11, F12] · 2 G: bar splits ₹15 / ₹7

N048a · Intrinsic value came up in July twenty twenty-four, December twenty twenty-five, and December twenty twenty-six. Recent papers also reverse it and ask for the strike.
> 1 C: card "Intrinsic value: Jul 2024 · Dec 2025 · Dec 2026 · now also 'find the strike'"

N048b · For a call in the money, strike is spot minus intrinsic value. For a put in the money, strike is spot plus intrinsic value.
> 1 N: "Call ITM: K = spot − IV · Put ITM: K = spot + IV"

N049 · As expiry nears, time value melts away, and it's zero on expiry day. It's highest when the option is At-the-Money.
> 1 N: "Time decay → TV = 0 at expiry · TV highest at ATM · ITM costs more than OTM · longer expiry costs more" [F13, F31]

N050 · Five things drive the premium: spot, strike, time to expiry, volatility, and interest rates.
> 1 C: 5-driver card "Spot · Strike · Time · Volatility (σ) · Interest rates (for FX options, both currencies' rates) · models such as Black-Scholes use these" [F14]

N051 · Higher volatility lifts both call and put premiums, because wider swings raise payoff odds while losses stay capped.
> 1 N: "Volatility ↑ → Call ↑ AND Put ↑ (positive Vega)" [F14, F16, F31]

N051a · The direction of each driver matters too. A higher spot lifts a call and lowers a put, so a put's value moves against the share price. A higher strike does the reverse. More time to expiry lifts both. And a higher interest rate lifts the call a little and lowers the put.
> 1 N: "Spot ↑: call ↑ put ↓ · strike ↑: call ↓ put ↑ · time ↑: both ↑" [F14]

N052 · Watch one trap: is an option premium calculated like a forward premium, from the interest-rate difference alone?
> 1 C: trap card "Option premium = forward premium? ✗" · H: 4 s

N053 · No. A forward premium is just the interest-rate gap; an option premium also prices strike, time and, above all, volatility.
> 1 N: "Forward premium = interest differential only · Option premium = spot, strike, time, volatility, rates" [F14, F15]

N053a · Old papers also ask for the five Greeks. They are only names for a question: if one thing moves, how much does the premium move?
> 1 S: a premium in the middle, five arrows into it

N053b · Delta: the share price moves by one rupee. Gamma: how fast delta itself changes. Theta: one day passes, and the option you bought loses a little value. Vega: volatility changes. Rho: the interest rate changes.
> 1 C: "Delta: spot · Gamma: change in delta · Theta: time · Vega: volatility · Rho: interest rate"

N053c · A call's delta is between zero and one, because a call gains when the price rises. A put's delta is between minus one and zero. Now, an option's delta is zero point six, and the share rises by five rupees. How much does the premium rise, roughly?
> 1 C: "Delta 0.6 · share +₹5 · premium + ?" · H: 6 s

N053d · Three rupees.
> 1 C: "0.6 × 5 = ₹3"

N053e · There is also a rule that ties a call and a put together, when they have the same strike and the same expiry date. It is called put-call parity. The call, plus today's value of the strike, equals the put, plus the share.
> 1 C: "Call + present value of strike = Put + spot" (European, no dividend)

N053f · Try it. The call costs seven rupees. The strike is one hundred and five, one year away, and interest is five percent. The share is at one hundred and two. What should the put cost?
> 1 C: "Call 7 · strike 105, one year, 5 % · spot 102 · put = ?" · H: 14 s

N053g · First bring the strike back to today: one hundred and five divided by one point zero five is one hundred. Seven plus one hundred is one hundred and seven. Take away one hundred and two, and the put is five rupees.
> 1 B: calculator "105 ÷ 1.05 = 100 · 7 + 100 − 102 = ₹5"

N054 · Quick check on moneyness. First: spot is four hundred eighty, strike five hundred. Is a put In-the-Money or Out-of-the-Money?
> 1 S: pause-check banner "Ch 2 Check (1/2)" · H: 4 s

N055 · In-the-Money, because spot is below strike, giving twenty rupees of intrinsic value.
> 1 N: "1. Put ITM (IV = ₹20) ✓" [F10, F12]

N056 · Second: an Out-of-the-Money call trades at nine rupees. What is its intrinsic value?
> 1 S: pause-check banner "Ch 2 Check (2/2)" · H: 4 s

N057 · Zero, because intrinsic value never goes below zero; all nine rupees are time value.
> 1 N: "2. ₹0 (all ₹9 is time value) ✓" [F12]

N060 · Puts flip moneyness, intrinsic value stops at zero, and higher volatility lifts both calls and puts.
> 1 G: Ch 2 summary strip

## Chapter 3 · Payoff, Profit, and the Four Positions

N061 · Before the payoffs, one question. On expiry day, what is any option's time value?
> 1 S: chapter title "3 · Payoff, Profit, and the Four Positions" · 2 S: recall card · H: 4 s

N062 · Zero. So on expiry day, payoff equals intrinsic value alone.
> 1 N: "At expiry: TV = 0 → Payoff = Intrinsic Value" [F13, F17]

N063 · Now guard against the second big misconception: confusing gross payoff with net profit.
> 1 C: trap card "Payoff ≠ Profit" [F17]

N064 · Payoff ignores upfront premium. Buyer net profit is Payoff minus Premium; seller net profit is Premium minus Payoff.
> 1 N: "Buyer Profit = Payoff − Premium · Seller Profit = Premium − Payoff" [F17] · 2 B: box formula

N065 · Picture four payoff shapes, flat when the option lapses and sloping once it pays, where Long means buyer and Short means seller: Long Call, Long Put, Short Call, and Short Put.
> 1 S: 2×2 grid of four hockey-stick payoff diagrams [F18–F21]

N066 · Long Call breaks even at strike plus premium; loss caps at premium, profit is unlimited.
> 1 G: Long Call hockey stick · 2 N: "Long Call BE = K + P · Max Loss = P · Max Gain = Unlimited" [F18]

N067 · Long Put breaks even at strike minus premium; loss caps at premium, and the most it can make is strike minus premium, if the price falls to zero.
> 1 G: Long Put hockey stick · 2 N: "Long Put BE = K − P · Max Loss = P · Max Gain = K − P" [F19]

N068 · Short Call and Short Put sit on the opposite side: the writer's gain is capped at the premium received, while losses can run deep.
> 1 G: Short Call & Short Put hockey sticks · N: "Writer: max gain = premium" [F20, F21]

N068a · A short call's loss is unlimited. A short put's loss is large, but it stops at strike minus premium.
> 1 C: trap card "'An option seller's loss is always unlimited' ✗ · short call: unlimited · short put: max loss K − P (price can't go below zero) · exchanges: buyer pays premium (T+1), writer posts margin" [F20, F21, F32] · B: underline "stops"

N068b · Read whether the question asks about the buyer or the seller. On a put, the seller's best case is the premium; the buyer's best case is strike minus premium.
> 1 N: "Put: seller best = premium · buyer best = strike − premium"

N068c · And do not mix a forward with an option. Sell dollars forward at seventy-seven, and if spot ends at seventy-nine you lose two rupees a dollar. Buy a put at seventy-seven instead, and it simply lapses; you lose only the premium.
> 1 C: trap card "Forward sold @ 77, spot 79 → −₹2/$ · put @ 77 → lapses, lose premium only" [F15]

N070 · Sum two, full worked. An importer client of South Bank buys an exchange dollar-rupee call: ten lots, ten thousand dollars.
> 1 S: Sum 2 data card "Importer hedge (illustrative): Long USD-INR call · 10 lots = USD 10,000 · K = ₹84.0000 · Prem = ₹0.6000 · S_T (FBIL) = ₹85.2000"

N071 · Strike eighty-four rupees, premium sixty paise per dollar, and the expiry FBIL rate, published by Financial Benchmarks India, is eighty-five twenty.
> 1 N: "K = 84.0000 · P = 0.6000 · S_T = 85.2000"

N072 · Unit payoff: eighty-five point two minus eighty-four equals one point two zero rupees.
> 1 N: "Unit Payoff: 85.2 − 84 = ₹1.2000" [F17]

N073 · Net profit per dollar: one point two minus zero point six equals zero point six zero rupees.
> 1 N: "Unit Profit: 1.2 − 0.6 = ₹0.6000" [F17, F18]

N074 · Multiply by ten thousand dollars: buyer gains six thousand rupees; seller loses six thousand rupees.
> 1 N: "Buyer = 0.6 × 10000 = +₹6,000.00 · Seller = −₹6,000.00 · check: BE 84.60; (85.20 − 84.60) × 10000 = ₹6,000.00 ✓" [F18, F20, F22]

N076 · Commonest error: stopping at twelve thousand rupees, which is gross payoff before deducting six thousand premium.
> 1 C: error-analysis note "Common wrong answer: ₹12,000 (forgot ₹6,000 premium)" [F17]

N076a · That's the importer's hedge: a dollar call caps his rupee cost. An exporter does the mirror and buys a dollar put.
> 1 C: card "Importer (pays USD) → buys USD call · Exporter (receives USD) → buys USD put · a USD put is also an INR call · upside kept, premium paid" [F2, F3, F23]

N076b · One more trap: check whether the premium is given per unit or as a total. If it is the total for the whole contract, find the payoff on all the units first, then take the total premium away once.
> 1 C: trap card "Total premium? → payoff on all units first, minus total premium once"

N077 · Sum three, with fewer hints: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four hundred sixty-five. Pause the video if you want a moment: what is the buyer's net profit?
> 1 S: Sum 3 data card "Long Put (illustrative): 100 shares · K = ₹500 · Prem = ₹18 · S_T = ₹465" · H: 10 s

N078 · Five hundred minus four sixty-five equals thirty-five payoff. Minus eighteen equals seventeen, times one hundred equals one thousand seven hundred rupees.
> 1 N: "Payoff: 500 − 465 = ₹35 · Profit: (35 − 18) × 100 = +₹1,700.00" [F19]

N079 · Your turn, sum four: a call on one hundred shares, strike five hundred twenty, premium fourteen, expiry spot five hundred five. What is the buyer's net profit?
> 1 S: "YOUR TURN · Sum 4: Call 100 shares · K = ₹520 · P = ₹14 · S_T = ₹505" · H: 8 s

N080 · Spot five zero five sits below strike five twenty, so the call lapses. Payoff is zero; net loss is one thousand four hundred rupees.
> 1 N: "Lapses (OTM) · Payoff = ₹0 · Profit = −14 × 100 = −₹1,400.00 ✓ · trap: −₹1,500 or −₹2,900 ✗ (a buyer never pays more than the premium)" [F4, F17, F18]

N082 · Quick check on payoffs. First: a put has strike ninety and premium four. What is breakeven?
> 1 S: pause-check banner "Ch 3 Check (1/2)" · H: 4 s

N083 · Eighty-six, because put breakeven is strike minus premium.
> 1 N: "1. ₹86 (K − P) ✓" [F19]

N084 · Second: which single option position carries theoretically unlimited loss?
> 1 S: pause-check banner "Ch 3 Check (2/2)" · H: 4 s

N085 · A naked short call, because underlying prices have no ceiling.
> 1 N: "2. Naked Short Call ✓" [F20]

N086 · Net profit always counts the premium. And a naked call writer's risk has no ceiling.
> 1 G: Ch 3 summary strip

## Chapter 4 · Hedging, Vanilla vs Structured, and Embedded Options

N087 · Last piece, hedging strategies. If a call expires Out-of-the-Money, who keeps the premium?
> 1 S: chapter title "4 · Hedging, Vanilla vs Structured, and Embedded Options" · 2 S: recall card · H: 4 s

N088 · The seller. Now ask why treasurers pay option premium instead of booking a free forward.
> 1 N: "Seller keeps premium ✓" [F22]

N089 · A forward locks both sides; buying an option sets a safety floor while keeping favourable upside open.
> 1 C: compare card "Forward: locks rate · Option: hedges downside + keeps upside" [F23]

N090 · Two hedging strategies matter for exams. First, a protective put: hold the asset and buy a put.
> 1 C: names-first card "Protective Put = Long Asset + Long Put (floor + open upside)" [F24]

N091 · Like insurance, the put caps the worst loss and keeps the upside; unlike insurance, it covers only the price.
> 1 N: "Analogy: car insurance (limit: covers price drop only)" [F23, F24]

N092 · Second, a covered call: hold the asset and sell a call. That brings us right back to Mr. Iqbal from our opening.
> 1 C: names-first card "Covered Call = Long Asset + Short Call (income + capped upside)" [F25]

N093 · If you picked sell a call, you got it right. Writing a call against shares he already owns is a covered call.
> 1 G: Mr. Iqbal's card returns · N: "His choice: Covered Call ✓" [F25]

N094 · Sum five, his numbers: one hundred shares bought at five hundred, and one hundred calls sold at strike five twenty, premium fifteen.
> 1 S: Sum 5 data card "Covered Call: 100 shares @ ₹500 · Short 100 Calls K = ₹520 · Prem = ₹15"

N095 · Scenario A: shares jump to five forty. Stock gains forty per share, four thousand rupees.
> 1 N: "Scenario A (S_T = ₹540): Stock P&L = (540 − 500) × 100 = +₹4,000" [F25]

N096 · On the short call, he pays twenty payoff against fifteen premium, losing five per share, five hundred rupees.
> 1 N: "Short Call P&L = (15 − 20) × 100 = −₹500" [F20]

N097 · Combined net profit: four thousand minus five hundred, three thousand five hundred rupees. His upside caps at strike minus cost, plus premium.
> 1 N: "Net Profit = ₹4,000 − ₹500 = +₹3,500 · Check: (520 − 500 + 15) × 100 = +₹3,500 ✓" [F25]

N098 · Scenario B: shares slip to four ninety. The stock loses one thousand rupees, the call lapses, and he keeps the fifteen hundred premium.
> 1 N: "Scenario B (S_T = ₹490): Stock −₹1,000 + Call +₹1,500" [F25]

N098a · Net profit is five hundred rupees; the premium cushioned the drop down to breakeven four eighty-five.
> 1 N: "Net Profit = +₹500 (BE = ₹485) ✓" [F25]

N099 · Now one regulatory line from RBI: plain-vanilla versus structured options.
> 1 C: compare card "Generic (plain-vanilla) vs structured derivatives (Market-makers in OTC Derivatives Directions 2021, 2.1(xxiii))" [F27]

N100 · Plain-vanilla European calls and puts, plus interest rate caps and floors, options paying when a floating rate goes above a ceiling or below a floor, are generic derivatives. Retail users may only buy options.
> 1 N: "Generic: European FX & IR calls/puts, caps, floors (+ forwards, swaps, FRAs, CDS, bond forwards) · Retail: buy only (FX calls, puts, call/put spreads, RMIBD 2.2(ii); IR options, caps, floors; collars only with no net premium received, RIRD 5.3(i))" [F27, F28, F29] · C: card "Cap = series of IR call options (caplets) · Floor = series of IR puts · Collar = buy cap + sell floor · Swaption = option on an IRS (non-retail only) (RIRD 2.1(xi)–(xiii), (xvi), 5.3(ii))" [F29]

N100a · With one exception, on interest rates. A retail user may buy a cap and sell a floor together. That pair is called a collar. The other way round is a reverse collar. It is allowed only if the user does not earn premium on the whole deal.
> 1 S: a band between two lines "cap bought above · floor sold below = collar" · 2 C: "Retail: allowed, if not a net receiver of premium" [Rupee IRD Directions 5.3(i)]

N101 · Anything else, like a barrier option that switches on or off at a set price, or a digital option that pays a fixed sum or nothing, is structured: allowed only for non-retail users, after deeper risk checks called enhanced due diligence.
> 1 N: "Structured = any OTC derivative other than generic · enhanced due diligence first (MM-OTC 5.1.3(iv)) · non-retail only: RMIBD 2.2(iii), RIRD 5.3(ii) (incl. swaptions)" [F26, F27, F28]

N102 · Leveraged derivatives, which can pay out more than the contract's face value, or notional, are barred for users. And bonds that let the issuer repay early or the holder exit early, callable or putable bonds, simply carry options tucked inside the debt.
> 1 N: "Leveraged (payout > notional or multiplier > 1.0) = not offered to users (RMIBD 1(i)(27), 2.2(iii); RIRD 2.1(xx), 5.3(ii)) · callable = issuer's right · putable = investor's right (embedded options) [F28, F30]"

N103 · Quick check on strategies. First: does a covered call cap your upside or cap your downside?
> 1 S: pause-check banner "Ch 4 Check (1/2)" · H: 4 s

N104 · It caps your upside at the strike price, while the premium only cushions a small drop.
> 1 N: "1. Caps upside ✓" [F25]

N105 · Second: can a retail user write a covered dollar call option with an Indian bank?
> 1 S: pause-check banner "Ch 4 Check (2/2)" · H: 4 s

N106 · No. Writing covered options is for non-retail users only. For dollars, a retail user may only buy options.
> 1 N: "2. No: retail = buy only (RMIBD 2.2(ii)); covered call/put writing = non-retail (2.2(iii)) ✓" [F26, F28]

## Close

N107 · Mixed check: an exchange dollar-rupee put, strike eighty-five, premium one rupee, expiry spot eighty-four.
> 1 S: mixed-check card "USD-INR Put (European): K = ₹85 · P = ₹1 · S_T = ₹84"

N108 · Is it In-the-Money, what is net profit per dollar, and could the buyer exercise a week early?
> 1 S: three blanks "Moneyness? · Net profit? · Early exercise?" · H: 6 s

N109 · In-the-Money, because spot is below strike; net profit is zero, one minus one; and no early exercise, because it is European.
> 1 N: "ITM ✓ · Net profit = ₹0 (breakeven) ✓ · No (European) ✓" [F7, F10, F19]

N109a · Now one case with two clients, the way recent papers set it. At South Bank, Client A, an importer, buys pound-rupee calls on twenty thousand pounds, strike one hundred eight fifty, premium one rupee twenty-five a pound.
> 1 S: case board "South Bank · A: importer, GBP calls £20,000 · K 108.50 · prem 1.25/£"

N109b · Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in total as premium. At expiry, FBIL fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
> 1 N: "B: exporter, USD puts $15,000 · K 86.40 · total prem ₹12,000 · expiry £ 110.60 · $ 85.20"

N109c · Step one: is Client A's call in the money, and where does it break even?
> 1 N: "A: ITM? breakeven?" · H: 5 s

N109d · In the money, because spot is above strike. Breakeven is one hundred eight fifty plus one twenty-five: one hundred nine seventy-five.
> 1 N: "ITM ✓ · 108.50 + 1.25 = 109.75"

N109e · Step two: pause the video to key it in: what is Client A's net profit?
> 1 N: "A: net profit?" · H: 10 s

N109f · One hundred ten sixty minus one hundred eight fifty is two rupees ten; less one twenty-five premium is eighty-five paise; times twenty thousand pounds: seventeen thousand rupees. The writer loses the same.
> 1 N: "(110.60 − 108.50 − 1.25 = 0.85) × 20,000 = ₹17,000 ✓"

N109g · Step three, back to Client B: fifteen thousand dollars of puts at strike eighty-six forty, expiry dollar at eighty-five twenty, and twelve thousand rupees total premium. What is Client B's net profit?
> 1 N: "B: net profit?" · H: 12 s

N109h · Eighty-six forty minus eighty-five twenty is one rupee twenty, times fifteen thousand dollars: eighteen thousand. Take the total premium away once: six thousand rupees.
> 1 N: "1.20 × 15,000 = 18,000 − 12,000 = ₹6,000 ✓"

N109i · Step four: if the dollar had fixed at eighty-seven ten instead, what would Client B lose?
> 1 N: "$ fixes 87.10: B's loss?" · H: 5 s

N109j · Only the twelve thousand rupees of premium; the put lapses. A forward sale at eighty-six forty would have lost seventy paise on every dollar.
> 1 N: "Lapses → lose ₹12,000 premium only · forward: −0.70/$"

N109k · Five exam-style questions before we close. Question one, three statements. A call has strike six hundred, premium fifty, spot six hundred thirty-five. One: intrinsic value is thirty-five. Two: time value is fifteen. Three: the buyer's maximum loss is six hundred. Which are correct?
> 1 S: board "Past-exam forms" · 2 N: "K 600 · prem 50 · spot 635 · 1 IV 35 · 2 TV 15 · 3 max loss 600" · H: 6 s

N109l · One and two. The buyer can lose only the fifty-rupee premium.
> 1 N: "1 and 2 ✓ · max loss = premium 50"

N109m · Question two, no options: an in-the-money call has spot ninety-two forty and intrinsic value one rupee sixty-five. What is the strike?
> 1 N: "Call ITM · spot 92.40 · IV 1.65 · K = ?" · H: 9 s

N109n · Ninety rupees seventy-five paise: spot minus intrinsic value.
> 1 N: "92.40 − 1.65 = 90.75 ✓"

N109o · Question three: spot the false statement among these three. One: higher volatility raises both call and put premiums. Two: spot price and put value move in opposite directions. Three: a higher premium turns a call from out of the money to in the money. Which one is false?
> 1 N: "Not true? vol ↑ both · spot vs put opposite · premium changes moneyness" [F14] · H: 6 s

N109p · The last. Moneyness depends only on spot and strike.
> 1 N: "Premium changes moneyness ✗"

N109q · Question four: a put has strike four hundred and premium twenty-two. What is the buyer's maximum profit, and the seller's maximum profit?
> 1 N: "Put K 400 · prem 22 · buyer max? seller max?" · H: 6 s

N109r · The buyer, three hundred seventy-eight, if the price falls to zero. The seller, twenty-two, the premium.
> 1 N: "Buyer 378 · seller 22 ✓"

N109s · Question five, no options: a dealer buys a call on two hundred shares at strike three hundred ten, paying two thousand six hundred rupees in total. Expiry spot is three hundred thirty-two. Pause the video and check the trap: what is the net profit?
> 1 N: "Call · 200 shares · K 310 · total prem ₹2,600 · spot 332 · net?" · H: 12 s

N109t · One thousand eight hundred rupees. Twenty-two times two hundred is four thousand four hundred, less the total premium once.
> 1 N: "22 × 200 = 4,400 − 2,600 = ₹1,800 ✓"

N110 · We built this class in four steps. What were they?
> 1 M: blank Options branch · H: 5 s

N110a · One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
> 1 M: full branch reveals "Styles · Moneyness & premium · Four payoffs · Hedging & structures", each label lighting up as it is named

N111 · Calls and puts, premiums, payoffs, covered calls, and vanilla against structured. That is the whole option page of the exam.
> 1 N: "C6.3 & C5.4 Options complete · Scope: RBI rules & 2026 changes in next class"

N112 · One practice sum before next time: Mr. Iqbal holds one hundred shares bought at five hundred and buys one hundred puts at strike five hundred, premium twelve.
> 1 C: homework card "Protective Put: 100 shares @ ₹500 + Long Put K = ₹500, P = ₹12 · S_T = ₹450"

N112a · Work out his net result if the shares fall to four hundred fifty at expiry, and bring that figure next time.
> 1 N: "Find net P&L at S_T = ₹450" · H: 5 s

N113 · Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.
> 1 C: next-class teaser "Forward cancelled, Nov 2026: rebook allowed or barred?"

N114 · Do that protective put for Mr. Iqbal before the next class. After that, we read RBI's rules on who may sell him one.
> 1 S: end card "See you in the next class"
