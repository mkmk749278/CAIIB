# EXAM_BFM_C_7: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_C_7.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **CAIIB Bank Financial Management (BFM)**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes

### Class C08b

**Warm-up**
N001: At South Bank in Chennai, Meera's desk holds ten-year fixed-rate home loans funded by six-month floating deposits, and the Monetary Policy Committee is hinting at more rate hikes. She wants an Interest Rate Swap to protect her margin.
N002: Should Meera pay fixed and receive floating, or receive fixed and pay floating?
(pause 4 seconds)
N003: Hold your side in mind while we clear last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. Credit or debit, and how much?
(pause 5 seconds)
N003a: A debit of three thousand rupees: fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
N004: And reaching back to monetary policy: after December's policy meeting, where does the repo rate stand?
(pause 4 seconds)
N005: Six percent, up half a percent. Rising rates are exactly what worries Meera's desk tonight.
N009: A recent paper asked how derivatives hedge a bank's asset-liability mismatch; tonight we lock in that decision grid alongside three worked sums.

**Chapter 1 · FRAs, Interest Rate Swaps, and FBIL**
N010: Start with the Forward Rate Agreement, or FRA.
N011: An FRA is a cash-settled over-the-counter contract locking an interest rate on a notional principal for one future period.
N012: Say a bank buys a three by six FRA. That locks a three-month rate starting three months from today.
N014: For many periods in a row, say ten half-years, you use an Interest Rate Swap, or IRS.
N015: In a fifty-crore swap, do both banks wire fifty crore rupees to each other on day one?
(pause 3 seconds)
N016: No. In an Interest Rate Swap, the notional principal is never exchanged; only the net interest difference changes hands.
N016a: One naming convention to lock in: the fixed-rate payer is the swap's buyer, and the fixed-rate receiver is its seller. An FRA buyer pays fixed too.
N016b: Swaps keep coming. June twenty twenty-six asked what an interest rate swap is for, and December twenty twenty-six set a five-mark case on its fixed and floating legs.
N017: Work our first sum. Bank A enters a fifty-crore rupee IRS, paying six point four zero percent fixed.
N018: For this one-hundred-eighty-two-day period, the floating benchmark resets at seven point one zero percent. Who pays whom?
(pause 4 seconds)
N019: Floating is higher, so Bank B pays Bank A the zero point seven zero percent difference.
N020: Key fifty crore times zero point seven zero percent, times one hundred eighty-two, divided by three hundred sixty-five.
(pause 5 seconds)
N021: Seventeen lakh forty-five thousand two hundred five rupees forty-eight paise. The commonest slip is forgetting the day count.
N022: Your turn. Forty crore notional, Bank A pays six point six zero percent fixed, floating resets at six point one zero percent, for one hundred eighty-two days. Pause the video to key it in: who pays, and how much?
(pause 12 seconds)
N023: Fixed is higher by half a percent, so Bank A pays nine lakh ninety-seven thousand two hundred sixty rupees twenty-seven paise.
N024: Now one detail that catches people in an FRA sum: an FRA settles at the start of the forward period, not at the end.
N025: Because you receive the cash upfront, we discount the gap back to the start. A bank buys a twenty-crore three by six FRA for ninety-one days.
N026: Fixed rate is six point five zero percent; the reference rate fixes at seven point three zero percent.
N026a: First, gross difference: twenty crore times zero point eight zero percent, times ninety-one, divided by three hundred sixty-five.
N027: Three lakh ninety-eight thousand nine hundred four rupees. Next, the discount factor: seven point three percent times ninety-one, divided by three hundred sixty-five, plus one, giving about one point zero one eight two.
N028: Divide the first answer by that factor.
(pause 8 seconds)
N029: Three lakh ninety-one thousand seven hundred seventy-three rupees eighty-three paise, seller to buyer. Forgetting to discount is the classic FRA trap.
N030: Beyond plain fixed-for-floating, a basis swap exchanges one floating rate for another floating rate in the same currency.
N031: An Overnight Indexed Swap, or OIS, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MIBOR, the Mumbai Interbank Outright Rate, or SORR, the Secured Overnight Rupee Rate.
N032: These benchmarks are published by FBIL, Financial Benchmarks India, authorised by RBI as a benchmark administrator.
N033: Since fourth August twenty twenty-five, Overnight MIBOR uses the first three hours of call trades and publishes at twelve forty-five in the afternoon.
N033a: Two older book lines are now traps: MIBOR polled by the stock exchange around nine fifty, and the old one-hour window from nine to ten. Both are gone.
N033b: And the old MIFOR, the Mumbai Interbank Forward Outright Rate, linked to LIBOR stopped after thirtieth June twenty twenty-three. Only Modified MIFOR is live today.
N034: SORR, FBIL's secured overnight rate built from repo trades, now has its own OIS too.
N035: Market-makers quoting these swaps are scheduled banks, primary dealers, upper-layer NBFCs, and five All India Financial Institutions.
N036: Market-makers need no underlying risk, so banks can warehouse swaps, meaning hold them on their own book without waiting for a matching client.
N037: One myth to clear: some classes say only banks can use MIBOR swaps, never corporates. True or false?
(pause 4 seconds)
N038: False. Any resident, including corporates, can enter MIBOR or SORR swaps. Retail users may transact for hedging only.
N038a: Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is a rupee rate built from the dollar overnight rate and dollar-rupee forward premium, and swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Clearing Corporation of India, within thirty minutes.
N040: Quick check on FRAs and swaps. First: why do we discount an FRA payoff?
(pause 4 seconds)
N041: Because it settles upfront at the start of the forward period. Second: can a mid-sized manufacturer use a MIBOR OIS to hedge?
(pause 4 seconds)
N043: Yes. Any resident, even a retail user, can hedge with a MIBOR OIS.
N043a: So an FRA is one discounted period, while an IRS is many net periods with zero principal exchange.
[MIND MAP ON SCREEN: map adds "FRA" and "IRS" [F4, F5]]

**Chapter 2 · The Decision Grid and Swaps in ALM**
N044: Now to Asset Liability Management. Quick bridge: which body publishes the floating benchmarks required for Indian rupee swaps?
(pause 4 seconds)
N045: FBIL. Now let us answer Meera's opening dilemma at South Bank.
N046: Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets, creating a negative repricing gap.
N047: When RBI raises rates, deposit costs jump while home-loan income stays flat, squeezing Net Interest Income.
N048: It is tempting to guess that when rates rise you should receive fixed to play safe. Test that.
N049: If Meera receives fixed and pays floating, she pays even more floating on top of her floating deposits. That doubles her pain.
N050: Instead, Meera must pay fixed and receive floating. The floating stream she receives covers her rising deposit cost, locking her spread.
N051: Hold this decision rule: position times rate view gives your swap side every time.
N052: If rising rates hurt you, pay fixed and receive floating, whether you hold a floating liability, a negative gap, or a fixed-rate bond book.
N053: For a fixed-rate bond book, rising yields cut bond prices, so paying fixed in a swap, or shorting an Interest Rate Future, IRF, offsets that loss.
N054: If falling rates hurt you, flip it: receive fixed and pay floating to lock yields on a floating asset, a positive gap, or a fixed liability.
N056: Match the tool to the gap: use an IRS for many repricing periods, and an FRA or IRF for one single future gap.
N057: For a foreign-currency mismatch, use a currency swap, under a Top Management policy, never exceeding the underlying value or maturity.
N058: Quick check on ALM swaps. First: a bank has floating corporate loans funded by fixed deposits, expecting rate cuts. Which side of an IRS should it take?
(pause 4 seconds)
N059: Receive fixed and pay floating, locking the asset yield. Second: to hedge a bond book against rising yields using futures, do you buy or sell IRF?
(pause 4 seconds)
N060: Sell, or short, the IRF, which gains as bond prices fall.
N060a: Fear rising rates, pay fixed. Fear falling rates, receive fixed.
[MIND MAP ON SCREEN: map adds "Swaps in ALM" [F25, F26]]

**Chapter 3 · Currency Swaps, Five Swap Types, and FX Swap Funding**
N061: Currency swaps next. Quick bridge: which derivative closes a multi-period rupee repricing gap?
(pause 4 seconds)
N062: An interest rate swap. Now a South Bank client, Marina Motors, has a five-year dollar loan and earns only rupees.
N063: They need a currency swap, an over-the-counter contract exchanging interest, principal, or both in two currencies at a pre-agreed exchange rate.
N064: Spot the contrast: an IRS never exchanges principal, whereas a full currency swap usually does, at the start and at maturity.
N065: Notice RBI's wording: interest, principal, or both. That creates three currency-swap types, each removing a different risk.
N066: One: Principal-Only Swap, or POS. Only final principal is swapped, removing principal currency risk while leaving coupon risk open.
N067: Two: Coupon-Only Swap, or COS. Only periodic interest is swapped, removing interest and coupon currency risk while leaving principal risk open.
N068: Three: Principal plus Interest, the full cross-currency swap, removing both currency and interest-rate risk.
N069: Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
N071: Note the five swap types in finance: Interest Rate, Currency, Basis, Zero-Coupon with one fixed lump sum at maturity, and Equity swaps.
N072a: December twenty twenty-six asked about the first and second legs of a forex swap. The first leg, the near one, settles now; the second, the far one, reverses it on a fixed future date.
N072b: Name the swap by what happens to the dollar first. In the example coming right up, Meera does a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
N072: Third sum: raising short-term rupees with an FX swap, which exchanges principal only by selling dollars today and buying them back forward.
N073: Meera's desk has one million dollars borrowed abroad at four point five zero percent, and needs rupees for ninety days.
N074: She sells the dollars spot at eighty-five, raising eight crore fifty lakh rupees, and buys dollars back at eighty-five forty-five.
N075: At day ninety she owes the lender principal plus interest: one million, times four point five zero per cent, times ninety over three sixty-five.
N076: That interest comes to eleven thousand ninety-six dollars, so she buys one million eleven thousand ninety-six dollars forward at eighty-five point four five. Pause if you want to key that in, or follow the rupee outflow.
(pause 10 seconds)
N077: That outflow is about eight crore sixty-three lakh ninety-eight thousand rupees. Subtract the eight crore fifty lakh raised: the rupee cost is about thirteen lakh ninety-eight thousand rupees.
N078: Farhan in Mid-Office annualises it: divide by eight crore fifty lakh, times three sixty-five, divided by ninety, times a hundred.
(pause 8 seconds)
N079: About six point six seven percent a year.
N079a: Quick check: four point five zero dollar cost plus two point one five annualised premium equals roughly six point six five.
N080: Quick check on currency swaps. First: which currency swap hedges only the final principal repayment of a foreign-currency loan?
(pause 4 seconds)
N081: A Principal-Only Swap. Second: does a ninety-day dollar-rupee FX swap exchange interim interest coupons?
(pause 4 seconds)
N082: No, an FX swap exchanges principal only on its near and far legs.
N082a: POS, COS, or a full swap: whichever matches the exact cash flows at risk.
[MIND MAP ON SCREEN: map adds "Currency swaps" [F31]]
N082b: Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
N082c: Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero percent fixed against that benchmark, on an Actual over three sixty-five basis.
N082d: Step one: which side of the swap does Coastal Bank take?
(pause 4 seconds)
N082e: It pays fixed and receives floating. Its gap is negative, so rising rates hurt, and the floating it receives covers its deposit cost.
N082f: Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. That is fifty basis points on one hundred fifty crore, for one hundred eighty days over three sixty-five. Who pays whom, and how much?
(pause 8 seconds)
N082g: The other side pays Coastal Bank thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
N082h: Step three: what net spread has Coastal Bank locked in, and does the one hundred fifty crore principal ever change hands?
(pause 5 seconds)
N082i: Two point one zero percent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.

**Chapter 4 · Mixed Case Check**
N083: Before the closing five questions, two quick one-line calls from Meera's desk.
N084: Call one: a bank borrows for six months starting three months from now and fears a hike. Which tool, and which side?
(pause 5 seconds)
N085: A three by nine FRA, bought: the buyer pays the fixed rate, so it gains if rates rise.
N086: Call two: a company with six hundred crore net worth wants a Modified MIFOR swap for trading, not hedging. Allowed?
(pause 4 seconds)
N087: No. It is non-retail, so MIBOR swaps are open for any purpose, but Modified MIFOR is hedging only for everyone.
N087a: Five exam-style questions to close. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an OIS settles against a daily compounded overnight rate. Three: any resident company may use a MIBOR OIS to hedge. Which are correct?
(pause 6 seconds)
N087b: Two and three. The notional never moves.
N087c: Question two, no options, using the same swap-points idea: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. What is its net annual gain, to two decimals?
(pause 10 seconds)
N087d: One point four five percent. Twelve paise over eighty, times three sixty-five over fifteen, times one hundred, is three point six five percent. Add two point eight zero, subtract five. A sum just like this came in July twenty twenty-four.
N087e: Question three: in a ninety-day sell-buy dollar-rupee swap, what happens on each leg?
(pause 5 seconds)
N087f: The first leg sells dollars now for rupees; the second buys the dollars back on day ninety.
N087g: Question four, no options: Bank X is the swap seller at six point eight zero percent fixed on twenty-five crore rupees, for one hundred eighty-two days. Floating resets at seven point two zero percent. Who pays, and how much?
(pause 12 seconds)
N087h: Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise. The seller receives fixed and pays floating, and floating is forty basis points higher.
N087i: Question five: spot the false statement among these three. One: RBI bars banks from swapping Tier Two rupee bonds into floating foreign-currency liabilities. Two: standard rupee rate swaps are reported to CCIL within thirty minutes. Three: banks may swap Tier Two bonds freely. Which one is false?
(pause 6 seconds)
N087j: The last. Banks cannot swap their Tier one or Tier two bonds that way.

**Close**
N090: Four parts today. How many can you name before I do?
(pause 5 seconds)
N091: One: FRA, one discounted period. Two: IRS, many net periods with no principal exchange, plus basis swaps and OIS.
[MIND MAP ON SCREEN: "FRA" and "IRS" light up]
(pause 3 seconds)
N092: Three: swaps in ALM using the pay-or-receive grid. Four: currency swaps in three kinds, plus FX swap funding.
[MIND MAP ON SCREEN: "Swaps in ALM" and "Currency swaps" light up]
(pause 3 seconds)
N093: You can now price swaps, FRAs, and FX swap funding, and pick the right side of a swap.
N094: One practice sum before next time: a bank buys a ten-crore six by nine FRA for ninety-two days at six point two zero percent.
N094a: The reference rate fixes at five point eight zero percent. Work out who pays whom, and how much, and bring that figure next time.
N095: Next class looks at how you lock protection when rates move against you while keeping the freedom to walk away when they move your way.
N096: If you can say who pays fixed and why, this class has done its work. Next time, we buy the right to say no.

### Class C09

**Warm-up**
N001: Picture Mr. Iqbal, a South Bank customer holding one hundred shares bought at five hundred rupees each. He expects the price to stay flat for a month and wants extra income without selling.
N002: Should he buy a put, or sell a call?
(pause 4 seconds)
N003: Keep your choice in mind for chapter four. First, a quick directional recall from last class's ten-crore six by nine FRA bought at six point two zero percent, when the reference fixed at five point eight zero percent: who pays whom?
(pause 4 seconds)
N004: The buyer pays the seller, because rates fell below the FRA rate, and the discounted cheque comes to ninety-nine thousand three hundred sixty-nine rupees twenty-two paise.
N005: And from two classes back: does a futures buyer hold a right, or an obligation?
(pause 4 seconds)
N006: An obligation, and the seller has one too. Tonight's tool gives one side a right instead.
N007: Calls, puts, moneyness and option payoffs come up in almost every sitting we have recalls for, as quick checks and as full case sets.
N008: Tonight we read calls and puts, split an option premium, work out payoff versus net profit, and hedge while keeping upside.

**Chapter 1 · Call, Put, and Option Styles**
N013: Start with how an option differs from a forward or a future.
[MIND MAP ON SCREEN: branch node "Derivatives → Options"]
N014: Forwards and futures bind both sides. An option gives the buyer a right, with no obligation.
N015: The seller, or writer, accepts the binding obligation if the buyer chooses to exercise.
N016: For that privilege, the buyer pays an upfront fee called the premium to the seller.
N017: A call option gives the buyer the right to buy the underlying at a fixed strike price.
N018: A put option gives the buyer the right to sell the underlying at a fixed strike price.
N019: Quick check: if you expect a stock or currency to rise, do you buy a call or a put?
(pause 4 seconds)
N020: Buy a call, because buying at a lower strike pays off when prices climb.
N021: Remember this asymmetry: the buyer can lose at most the premium; the seller can gain at most that same premium.
N023: Now check exercise style. Many learners assume European and American options mean where the contract trades.
N024: Geography has nothing to do with it. Style only tells you when the buyer can exercise.
N025: A European option is exercised only on expiry day; an American one on any day up to expiry.
N027: Which style do India's exchange-traded currency options and equity options use?
(pause 4 seconds)
N028: European. Exchange currency and equity options in India are European, and so are RBI's plain-vanilla, meaning standard no-frills, OTC options for users.
N029: Seven currency pairs trade there, in lots of one thousand dollars, euros or pounds, or one lakh yen for the yen-rupee pair, with premium and settlement in rupees.
N030: Quick check on option basics. First: who carries the binding obligation in an option contract?
(pause 4 seconds)
N031: The option seller or writer, because the buyer holds only a right.
N032: Second: can you exercise an Indian exchange dollar-rupee call ten days before expiry?
(pause 4 seconds)
N033: No, because Indian exchange currency options are European and exercise only on expiry day.
N034: So the buyer holds the right with capped loss, the seller carries the obligation, and India's exchange options are European.

**Chapter 2 · Moneyness and the Two Halves of Premium**
N035: Now moneyness. Quick bridge: what is the maximum amount an option seller can ever earn?
(pause 4 seconds)
N036: Only the premium received upfront. Now compare spot price against strike price, which markets call moneyness.
N037: Start with a call, the right to buy at strike price K. When is a call immediately valuable?
(pause 4 seconds)
N038: When spot exceeds strike. For a call: spot above strike is In-the-Money, equal is At-the-Money, below is Out-of-the-Money.
N039: Watch the classic exam trap. Many assume a put is also In-the-Money when spot exceeds strike.
N040: Flip it. A put is the right to sell at strike price K. Selling at five hundred when market is four eighty wins.
N041: So a put is the mirror: spot below strike is In-the-Money, equal is At-the-Money, above is Out-of-the-Money.
N041a: Moneyness came up in December twenty twenty-three, July twenty twenty-four, and repeatedly in December twenty twenty-six.
N041b: Those papers print spot, strike and premium together and ask in, at or out of the money. The premium is a distractor; moneyness compares only spot with strike.
N041c: And keep in the money apart from breakeven. A call is in the money as soon as spot passes strike, but its buyer breaks even only at strike plus premium.
N042: Now split option premium into two blocks: Premium equals Intrinsic Value plus Time Value.
N043: Intrinsic value is what exercising now would give: spot minus strike for a call, strike minus spot for a put, never below zero.
N045: Every At-the-Money and Out-of-the-Money option has zero intrinsic value; its entire premium is time value.
N046: Time value is Premium minus Intrinsic Value. It pays for the chance of a favourable move before expiry.
N047: Quick sum one: a call with spot five hundred twenty-five, strike five hundred ten, and premium twenty-two rupees.
N048: Five hundred twenty-five minus five hundred ten equals fifteen rupees intrinsic value. Twenty-two minus fifteen equals seven rupees time value.
N048a: Intrinsic value came up in July twenty twenty-four, December twenty twenty-five, and December twenty twenty-six. Recent papers also reverse it and ask for the strike.
N048b: For a call in the money, strike is spot minus intrinsic value. For a put in the money, strike is spot plus intrinsic value.
N049: As expiry nears, time value melts away, and it's zero on expiry day. It's highest when the option is At-the-Money.
N050: Five things drive the premium: spot, strike, time to expiry, volatility, and interest rates.
N051: Higher volatility lifts both call and put premiums, because wider swings raise payoff odds while losses stay capped.
N051a: The direction of each driver matters too. A higher spot lifts a call and lowers a put, so a put's value moves against the share price. A higher strike does the reverse. More time to expiry lifts both.
N052: Watch one trap: is an option premium calculated like a forward premium, from the interest-rate difference alone?
(pause 4 seconds)
N053: No. A forward premium is just the interest-rate gap; an option premium also prices strike, time and, above all, volatility.
N053a: Old papers also ask for the five Greeks. They are only names for a question: if one thing moves, how much does the premium move?
N053b: Delta: the share price moves by one rupee. Gamma: how fast delta itself changes. Theta: one day passes, and the option you bought loses a little value. Vega: volatility changes. Rho: the interest rate changes.
N053c: A call's delta is between zero and one, because a call gains when the price rises. A put's delta is between minus one and zero. Now, an option's delta is zero point six, and the share rises by five rupees. How much does the premium rise, roughly?
(pause 6 seconds)
N053d: Three rupees.
N053e: There is also a rule that ties a call and a put together, when they have the same strike and the same expiry date. It is called put-call parity. The call, plus today's value of the strike, equals the put, plus the share.
N053f: Try it. The call costs seven rupees. The strike is one hundred and five, one year away, and interest is five percent. The share is at one hundred and two. What should the put cost?
(pause 14 seconds)
N053g: Today's value of the strike is one hundred. Seven plus one hundred is one hundred and seven. Take away one hundred and two, and the put is five rupees.
N054: Quick check on moneyness. First: spot is four hundred eighty, strike five hundred. Is a put In-the-Money or Out-of-the-Money?
(pause 4 seconds)
N055: In-the-Money, because spot is below strike, giving twenty rupees of intrinsic value.
N056: Second: an Out-of-the-Money call trades at nine rupees. What is its intrinsic value?
(pause 4 seconds)
N057: Zero, because intrinsic value never goes below zero; all nine rupees are time value.
N060: Puts flip moneyness, intrinsic value stops at zero, and higher volatility lifts both calls and puts.

**Chapter 3 · Payoff, Profit, and the Four Positions**
N061: Payoffs next. Quick bridge: on expiry day, what is any option's time value?
(pause 4 seconds)
N062: Zero. So on expiry day, payoff equals intrinsic value alone.
N063: Now guard against the second big misconception: confusing gross payoff with net profit.
N064: Payoff ignores upfront premium. Buyer net profit is Payoff minus Premium; seller net profit is Premium minus Payoff.
N065: Picture four payoff shapes, flat when the option lapses and sloping once it pays, where Long means buyer and Short means seller: Long Call, Long Put, Short Call, and Short Put.
N066: Long Call breaks even at strike plus premium; loss caps at premium, profit is unlimited.
N067: Long Put breaks even at strike minus premium; loss caps at premium, and the most it can make is strike minus premium, if the price falls to zero.
N068: Short Call and Short Put sit on the opposite side: the writer's gain is capped at the premium received, while losses can run deep.
N068a: A short call's loss is unlimited. A short put's loss is large, but it stops at strike minus premium.
N068b: Read whether the question asks about the buyer or the seller. On a put, the seller's best case is the premium; the buyer's best case is strike minus premium.
N068c: And do not mix a forward with an option. Sell dollars forward at seventy-seven, and if spot ends at seventy-nine you lose two rupees a dollar. Buy a put at seventy-seven instead, and it simply lapses; you lose only the premium.
N070: Sum two, full worked. An importer client of South Bank buys an exchange dollar-rupee call: ten lots, ten thousand dollars.
N071: Strike eighty-four rupees, premium sixty paise per dollar, and the expiry FBIL rate, published by Financial Benchmarks India, is eighty-five twenty.
N072: Unit payoff: eighty-five point two minus eighty-four equals one point two zero rupees.
N073: Net profit per dollar: one point two minus zero point six equals zero point six zero rupees.
N074: Multiply by ten thousand dollars: buyer gains six thousand rupees; seller loses six thousand rupees.
N076: Commonest error: stopping at twelve thousand rupees, which is gross payoff before deducting six thousand premium.
N076a: That's the importer's hedge: a dollar call caps his rupee cost. An exporter does the mirror and buys a dollar put.
N076b: One more trap: check whether the premium is given per unit or as a total. If it is the total for the whole contract, find the payoff on all the units first, then take the total premium away once.
N077: Sum three, with fewer hints: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four hundred sixty-five. Pause the video if you want a moment: what is the buyer's net profit?
(pause 10 seconds)
N078: Five hundred minus four sixty-five equals thirty-five payoff. Minus eighteen equals seventeen, times one hundred equals one thousand seven hundred rupees.
N079: Your turn, sum four: a call on one hundred shares, strike five hundred twenty, premium fourteen, expiry spot five hundred five. What is the buyer's net profit?
(pause 8 seconds)
N080: Spot five zero five sits below strike five twenty, so the call lapses. Payoff is zero; net loss is one thousand four hundred rupees.
N082: Quick check on payoffs. First: a put has strike ninety and premium four. What is breakeven?
(pause 4 seconds)
N083: Eighty-six, because put breakeven is strike minus premium.
N084: Second: which single option position carries theoretically unlimited loss?
(pause 4 seconds)
N085: A naked short call, because underlying prices have no ceiling.
N086: Net profit always counts the premium. And a naked call writer's risk has no ceiling.

**Chapter 4 · Hedging, Vanilla vs Structured, and Embedded Options**
N087: Last piece, hedging strategies. Quick bridge: if a call expires Out-of-the-Money, who keeps the premium?
(pause 4 seconds)
N088: The seller. Now ask why treasurers pay option premium instead of booking a free forward.
N089: A forward locks both sides; buying an option sets a safety floor while keeping favourable upside open.
N090: Two hedging strategies matter for exams. First, a protective put: hold the asset and buy a put.
N091: Like insurance, the put caps the worst loss and keeps the upside; unlike insurance, it covers only the price.
N092: Second, a covered call: hold the asset and sell a call. That brings us right back to Mr. Iqbal from our opening.
N093: If you picked sell a call, you got it right. Writing a call against shares he already owns is a covered call.
N094: Sum five, his numbers: one hundred shares bought at five hundred, and one hundred calls sold at strike five twenty, premium fifteen.
N095: Scenario A: shares jump to five forty. Stock gains forty per share, four thousand rupees.
N096: On the short call, he pays twenty payoff against fifteen premium, losing five per share, five hundred rupees.
N097: Combined net profit: four thousand minus five hundred, three thousand five hundred rupees. His upside caps at strike minus cost, plus premium.
N098: Scenario B: shares slip to four ninety. The stock loses one thousand rupees, the call lapses, and he keeps the fifteen hundred premium.
N098a: Net profit is five hundred rupees; the premium cushioned the drop down to breakeven four eighty-five.
N099: Now one regulatory line from RBI: plain-vanilla versus structured options.
N100: Plain-vanilla European calls and puts, plus interest rate caps and floors, options paying when a floating rate goes above a ceiling or below a floor, are generic derivatives. Retail users may only buy options.
N100a: With one exception, on interest rates. A retail user may buy a cap and sell a floor together. That pair is called a collar. The other way round is a reverse collar. It is allowed only if the user does not earn premium on the whole deal.
N101: Anything else, like a barrier option that switches on or off at a set price, or a digital option that pays a fixed sum or nothing, is structured: allowed only for non-retail users, after deeper risk checks called enhanced due diligence.
N102: Leveraged derivatives, which can pay out more than the contract's face value, or notional, are barred for users. And bonds that let the issuer repay early or the holder exit early, callable or putable bonds, simply carry options tucked inside the debt.
N103: Quick check on strategies. First: does a covered call cap your upside or cap your downside?
(pause 4 seconds)
N104: It caps your upside at the strike price, while the premium only cushions a small drop.
N105: Second: can a retail user write a covered dollar call option with an Indian bank?
(pause 4 seconds)
N106: No. Writing covered options is for non-retail users only. For dollars, a retail user may only buy options.

**Close**
N107: Mixed check: an exchange dollar-rupee put, strike eighty-five, premium one rupee, expiry spot eighty-four.
N108: Is it In-the-Money, what is net profit per dollar, and could the buyer exercise a week early?
(pause 6 seconds)
N109: In-the-Money, because spot is below strike; net profit is zero, one minus one; and no early exercise, because it is European.
N109a: Now one case with two clients, the way recent papers set it. At South Bank, Client A, an importer, buys pound-rupee calls on twenty thousand pounds, strike one hundred eight fifty, premium one rupee twenty-five a pound.
N109b: Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in total as premium. At expiry, FBIL fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
N109c: Step one: is Client A's call in the money, and where does it break even?
(pause 5 seconds)
N109d: In the money, because spot is above strike. Breakeven is one hundred eight fifty plus one twenty-five: one hundred nine seventy-five.
N109e: Step two: pause the video to key it in: what is Client A's net profit?
(pause 10 seconds)
N109f: One hundred ten sixty minus one hundred eight fifty is two rupees ten; less one twenty-five premium is eighty-five paise; times twenty thousand pounds: seventeen thousand rupees. The writer loses the same.
N109g: Step three, back to Client B: fifteen thousand dollars of puts at strike eighty-six forty, expiry dollar at eighty-five twenty, and twelve thousand rupees total premium. What is Client B's net profit?
(pause 12 seconds)
N109h: Eighty-six forty minus eighty-five twenty is one rupee twenty, times fifteen thousand dollars: eighteen thousand. Take the total premium away once: six thousand rupees.
N109i: Step four: if the dollar had fixed at eighty-seven ten instead, what would Client B lose?
(pause 5 seconds)
N109j: Only the twelve thousand rupees of premium; the put lapses. A forward sale at eighty-six forty would have lost seventy paise on every dollar.
N109k: Five exam-style questions before we close. Question one, three statements. A call has strike six hundred, premium fifty, spot six hundred thirty-five. One: intrinsic value is thirty-five. Two: time value is fifteen. Three: the buyer's maximum loss is six hundred. Which are correct?
(pause 6 seconds)
N109l: One and two. The buyer can lose only the fifty-rupee premium.
N109m: Question two, no options: an in-the-money call has spot ninety-two forty and intrinsic value one rupee sixty-five. What is the strike?
(pause 9 seconds)
N109n: Ninety rupees seventy-five paise: spot minus intrinsic value.
N109o: Question three: spot the false statement among these three. One: higher volatility raises both call and put premiums. Two: spot price and put value move in opposite directions. Three: a higher premium turns a call from out of the money to in the money. Which one is false?
(pause 6 seconds)
N109p: The last. Moneyness depends only on spot and strike.
N109q: Question four: a put has strike four hundred and premium twenty-two. What is the buyer's maximum profit, and the seller's maximum profit?
(pause 6 seconds)
N109r: The buyer, three hundred seventy-eight, if the price falls to zero. The seller, twenty-two, the premium.
N109s: Question five, no options: a dealer buys a call on two hundred shares at strike three hundred ten, paying two thousand six hundred rupees in total. Expiry spot is three hundred thirty-two. Pause the video and check the trap: what is the net profit?
(pause 12 seconds)
N109t: One thousand eight hundred rupees. Twenty-two times two hundred is four thousand four hundred, less the total premium once.
N110: We built this class in four steps. What were they?
[MIND MAP ON SCREEN: blank Options branch]
(pause 5 seconds)
N110a: One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
[MIND MAP ON SCREEN: full branch reveals "Styles · Moneyness & premium · Four payoffs · Hedging & structures", each label lighting up as it is named]
N111: You can now read calls and puts, split a premium, solve payoffs and covered calls, and tell vanilla from structured.
N112: One practice sum before next time: Mr. Iqbal holds one hundred shares bought at five hundred and buys one hundred puts at strike five hundred, premium twelve.
N112a: Work out his net result if the shares fall to four hundred fifty at expiry, and bring that figure next time.
(pause 5 seconds)
N113: Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.
N114: Do that protective put for Mr. Iqbal before the next class. After that, we read RBI's rules on who may sell him one.

## The questions
293. (C08b) First leg and second leg of forex swap/transaction
591. (C08b) Question on first leg and second leg of a swap/forex transaction.
647. (C08b) 5-mark case study on swaps involving fixed and floating legs. [figures: 5 marks]
815. (C08b) One to two questions on Interest Rate Swaps (IRS)
939. (C08b) Direct question on Swaps (Interest Rate Swap and primary purpose)
1397. (C08b) What does a USD/INR forex swap transaction refer to?
1447. (C08b) Forex interest arbitrage: A bank can lend surplus INR locally at 3% for 7 days, or buy USD at 75.00, invest USD abroad at 0.20% for 7 days, and sell forward at 75.06. Calculate the arbitrage gain. [figures: Local lending = 3% (7 days); Spot USD/INR = 75.00; 7-day forward = 75.06; Foreign USD deposit = 0.20%]
1808. (C08b) Case study on derivatives and swaps
1923. (C08b) Forex forward bill numerical (identifying premium vs discount from ascending/descending swap points)
1996. (C08b) Calculate annualized interest arbitrage gain when a bank swaps INR into USD for 7 days instead of lending INR at 3% [figures: 7 days; INR lending 3%; USD/INR swap 75.00 and 75.06; USD abroad deposit 0.20%; 365-day year]
35. (C09) Question on option contract strike price calculation
42. (C09) Question on Call and Put options (ITM and ATM moneyness)
43. (C09) Numerical on calculating intrinsic value of an option
143. (C09) Maximum loss a trader can incur on buying a stock call option [figures: Strike \$100; expiry 3 months; premium \$5; CMP \$95]
144. (C09) Maximum profit on a put option position with given strike and premium [figures: Strike \$100; expiry 3 months; premium \$5]
184. (C09) Call and Put options numerical/concept
288. (C09) Option strike price calculation
296. (C09) Call and Put options ITM/ATM/OTM and intrinsic value
352. (C09) Intrinsic value of an option
388. (C09) European put option on stock at Rs 120, strike Rs 130, 30 days to expiry: intrinsic value and time value convergence [figures: Spot Rs 120; Strike Rs 130; 30 days]
389. (C09) European call option strike Rs 500, premium Rs 40, expiry spot Rs 560: payoff profile [figures: Strike Rs 500; Premium Rs 40; Spot Rs 560]
390. (C09) Covered call writer owns 100 shares at Rs 100, sells call strike Rs 120 for Rs 0.40/share (Rs 40 total) [figures: 100 shares @ Rs 100; Strike Rs 120; Premium Rs 40]
540. (C09) Question on option contract strike price calculation.
545. (C09) Question on call and put options (ITM and ATM classification).
546. (C09) Question on calculating intrinsic value.
600. (C09) Question on option price and strike price.
613. (C09) Question on call/put option moneyness (ITM, ATM, OTM) given strike rate, premium, and spot rate.
616. (C09) One-mark question on intrinsic value. [figures: 1 mark]
676. (C09) Fill-in-the-blank (no options) GBP/INR option numerical: strike rate 95.75, premium given, spot rate given — calculate the spot rate needed to be in-the-money. [figures: strike 95.75]
731. (C09) Questions on call/put options covering strike price, ITM, OTM, ATM, and intrinsic value.
754. (C09) Question on futures and intrinsic value.
767. (C09) Theory and numerical questions on derivatives (call option and put option).
970. (C09) Who holds the right versus the obligation to execute an Option contract
1207. (C09) A share trades at Rs 500 and an investor buys a put option at strike Rs 520; what does this confer? [figures: Spot Rs 500; strike Rs 520]
1208. (C09) An investor buys a European call option at strike Rs 750 for Rs 35 premium and expiry market price is Rs 810; determine the investor's position. [figures: Strike Rs 750; premium Rs 35; expiry price Rs 810]
1281. (C09) You sold USD 2 months forward/put at 77 and the maturity spot price is 79; calculate the profit or loss per USD. [figures: 2 months; contract/strike price 77; maturity spot price 79]
1325. (C09) Calculate the net profit on 15 lakh units of a call option given spot rate, strike price, and premium paid. [figures: Units = 15,00,000; Spot = 67; Strike = 66.80; Premium = 0.15]
1345. (C09) A trader buys a call option at strike 500, premium 45, with spot at 520. Identify correct statements on intrinsic value, time value, breakeven, and maximum loss. [figures: Strike = 500; Premium = 45; Spot = 520]
1361. (C09) What is the primary difference between American and European options?
1384. (C09) A bank holding stock in Company A wants to protect against downside price risk while retaining ownership. What derivative strategy should it use?
1399. (C09) What is the correlation between stock price movement and put option value?
1446. (C09) Which type of option gives the holder the right to buy an underlying asset at a predetermined price?
1452. (C09) How is the intrinsic value of a call option calculated?
1526. (C09) Which type of option grants the holder the right to buy an underlying asset at a pre-fixed strike price on a future date?
1696. (C09) Numerical question on Call Option.
1716. (C09) Questions on Call Option Pricing, ALM, and Derivatives.
1769. (C09) Question on Call and Put Options.
1854. (C09) Options moneyness concepts: In-the-Money (ITM), At-the-Money (ATM), and Out-of-the-Money (OTM)
1922. (C09) Derivatives: Call option / Put option profit or loss calculation and Interest Rate Swaps
1942. (C09) Option moneyness definitions: ITM, ATM, and OTM for call and put options
1995. (C09) Option type giving the holder the right (without obligation) to buy an underlying asset at a pre-fixed price on a future date
2001. (C09) Formula for calculating intrinsic value of a Call option
2156. (C09) Intrinsic value of a call option (seen in Shifts 1, 2, and 3)
2308. (C09) Calculate net profit or loss for a dealer holding a long call option on 100 shares. [figures: 100 shares; strike Rs 725; spot Rs 750; total premium Rs 800]
2333. (C09) When is a call option considered in the money?
2352. (C09) Call and Put option case study: determine whether the call option holder exercises the deal and whether the put option holder makes a profit or loss.
