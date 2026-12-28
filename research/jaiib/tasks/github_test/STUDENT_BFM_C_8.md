# STUDENT_BFM_C_8: the whole subject as a student · C09 to CR

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_BFM_C_8.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 8 of 8 of Module C. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Bank Financial Management (BFM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```

### 8. The whole module (this is its last part)
Look at your answers to all parts. Then: my satisfaction with the module (1 to 10) and why; would I pay, and how much for the whole paper; do I trust this teacher; the best and the weakest three classes; the three habits of the teacher that tire me most; what is missing that other courses have; do the maps of the classes join into one picture of the module; do I feel ready for the past questions of this module, and on which topics not; the five changes that would do most.

## The classes

### Class C09: Options: choice, premium, and payoff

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
N034: Hold the first rule in one line: the buyer holds the right with capped loss, the seller carries the obligation, and India's exchange options are European.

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
N060: Keep the moneyness rule crisp: puts flip moneyness, intrinsic value stops at zero, and higher volatility lifts both calls and puts.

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
N086: Hold the payoff rule in one line: net profit always counts the premium, and a naked call writer's risk has no ceiling.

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
N110: Four branches grew on our options map tonight. Name them to yourself before checking mine.
[MIND MAP ON SCREEN: blank Options branch]
(pause 5 seconds)
N110a: One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
[MIND MAP ON SCREEN: full branch reveals "Styles · Moneyness & premium · Four payoffs · Hedging & structures", each label lighting up as it is named]
N111: You can now read calls and puts, split a premium, solve payoffs and covered calls, and tell vanilla from structured.
N112: One practice sum before next time: Mr. Iqbal holds one hundred shares bought at five hundred and buys one hundred puts at strike five hundred, premium twelve.
N112a: Work out his net result if the shares fall to four hundred fifty at expiry, and bring that figure next time.
(pause 5 seconds)
N113: Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.
N114: Every right has its price, and you can count it now. Keep that thought; next class on OfficerOS, we open the rulebook behind it.

### Class C09b: The rulebook on the desk: RBI's derivative rules and 2026 changes

**Warm-up**
N001: One November morning at South Bank's dealing desk in Chennai, exporter Mr. Thomas cancels his dollar-rupee forward after the rupee moves his way, and immediately asks Meera to book a fresh forward at the better rate.
N002: Can South Bank rebook that cancelled forward under RBI's October twenty twenty-six rule?
(pause 4 seconds)
N003: Keep your answer in mind for our final part. First, last class's protective put sum: Mr. Iqbal bought one hundred shares at five hundred, bought puts at five hundred for twelve, and the shares ended at four hundred fifty. What was his net result?
(pause 4 seconds)
N004: A net loss of one thousand two hundred rupees: the shares lose five thousand, the put pays five thousand back, and the premium costs twelve hundred.
(pause 3 seconds)
N005: And from the futures class: when is a resident company a non-retail user, and how much may it hedge without showing underlying papers?
(pause 5 seconds)
N006: Five hundred crore net worth, or one thousand crore turnover. And five million dollars without proof, with a separate limit on the exchanges.
(pause 3 seconds)
N007: Why this rulebook matters: in one recent full paper, treasury carried twenty-seven of one hundred questions, including when currency futures began.
N008: And RBI rewrote several of these rules in late twenty twenty-six, the last one in December. Each change gives a clean exam answer.

**Chapter 1 · Who May Deal and User Protection (~2.9 min)**
N015: Part one: who may deal in derivatives in India.
N016: Under Section forty-five V of the RBI Act, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty.
N017: You met the two camps in the futures class: market-makers quote prices and need no underlying; everyone else is a user.
N017a: Credit derivatives have four groups of market-makers: scheduled commercial banks, leaving out small finance, payments, local area, and regional rural banks; standalone primary dealers; upper and middle layer NBFCs, the larger RBI-categorised non-bank lenders, including housing finance companies; and five All India Financial Institutions, EXIM Bank, NABARD, NHB, SIDBI, and NaBFID. Regulators like RBI or SEBI never make markets.
N017b: December twenty twenty-three asked repeatedly who can be a market-maker in credit derivatives: the answer wanted was NABARD. A commercial bank qualifies too; a regulator never does.
N020: Every user then goes into one of two buckets, retail or non-retail, using the thresholds you just recalled.
N023: Quick check: can a non-retail company choose to be treated as retail?
(pause 4 seconds)
N024: Yes, freely. A retail user moves up only on request, and only if the bank is satisfied with its risk management.
N025: Before any deal, a retail user must be told the mid-market mark, the fair middle price, and it goes on the confirmation.
N026: Non-retail users may also write covered options, meaning sell options backed by an underlying asset, and take customised structured products; leveraged ones, as you saw last class, are barred for all.
N027: Insurers, mutual funds, pension funds, and Alternative Investment Funds, or AIFs, deal only as far as their own sectoral regulators allow.
N028: Credit default swaps on corporate bonds are allowed too, but never for individuals, and never on a related company.
N029: Part two: protection. Every market-maker needs a Board-approved derivative policy, and a front office kept apart from the back office.
N030: Before a deal, the bank checks suitability, does the product fit the goal, and appropriateness, can this user understand and bear it.
N031: Do suitability and appropriateness checks apply to every forex forward?
(pause 4 seconds)
N032: They don't. Plain-vanilla forex forwards and European forex options up to thirteen months are exempt.
N033: If a product is unsuitable yet the user insists, the bank must document it and escalate approval on both sides.
N034: Quick check on users and protection.
N035: First: four hundred crore net worth and nine hundred crore turnover. Retail or non-retail?
(pause 4 seconds)
N036: Retail. It misses both tests, five hundred crore net worth and one thousand crore turnover.
N037: Second: a retail exporter books a six-month plain-vanilla dollar-rupee forward. Is the suitability check mandatory?
(pause 4 seconds)
N038: No. Plain-vanilla forex forwards up to thirteen months are exempt.
N039: Hold the first part in one line: classify the user, protect the retail user, and remember the thirteen-month exemption for plain-vanilla forex forwards and European options.
[MIND MAP ON SCREEN: add node "Derivatives: rules"]

**Chapter 2 · Documents, Market Bodies, and Milestones (~2.6 min)**
N040: Next, parts three and four. Quick bridge: can an individual take a credit default swap?
(pause 4 seconds)
N041: No. Market-makers cannot offer credit default swaps, or total return swaps that pass on a bond's full return and price risk, to individuals.
N042: Part three: legal documents. To control legal risk, RBI expects standard contracts, such as the Master Agreement of ISDA, the International Swaps and Derivatives Association.
N043: The ISDA chain has three layers: the printed Master Agreement, the negotiated Schedule, and each trade's Confirmation.
N044: When the Schedule and the Confirmation clash on a specific trade, which one wins?
(pause 4 seconds)
N045: Under Section one-b of the ISDA agreement, the Schedule beats the printed Master Agreement, and the Confirmation beats both for its own trade.
N046: Picture a lease: standard printed form, custom schedule, and a signed memo for one room's rent.
N047: That analogy stops at one trade: a Confirmation overrides the Schedule only for that specific transaction.
N048: Part four: three market bodies, FEDAI, FIMMDA, and FBIL.
N049: FEDAI, the Foreign Exchange Dealers' Association of India, set up in nineteen fifty-eight, is the self-regulatory body of India's forex market and its authorised dealers.
N050: FIMMDA, the Fixed Income Money Market and Derivatives Association of India, for bonds, money markets, and derivatives, came forty years later, in nineteen ninety-eight, never fifty-eight.
N050a: A favourite trap swaps the years: FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight.
N051: FIMMDA sets market conventions for bonds and rupee derivatives, and accredits brokers in those markets.
N052: FBIL, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI, and the Indian Banks' Association to run benchmarks independently.
N053: RBI regulates FBIL, and its six significant benchmarks include Overnight MIBOR, Modified MIFOR, and the dollar-rupee reference rate.
N054: Two milestones from the futures class: currency futures began on NSE on twenty-ninth August two thousand eight.
N055: Rate futures first arrived in two thousand three and came back in two thousand nine. And before all this, only forwards existed, until nineteen ninety-eight.
N055a: Then came rate swaps in ninety-nine, currency options in two thousand three, and rate options in twenty seventeen.
N056: Quick check on documents and bodies.
N057: First: a swap Confirmation clashes with the ISDA Schedule. Which one governs that swap?
(pause 4 seconds)
N058: The Confirmation. Under section one-b, it wins for its own trade.
N059: Second: which body dates from nineteen fifty-eight, and which publishes the dollar-rupee reference rate?
(pause 4 seconds)
N060: FEDAI dates from nineteen fifty-eight, and FBIL publishes the reference rate.
N061: Hold the middle parts in one line: the Confirmation wins its trade, FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight, and FBIL runs the benchmarks.

**Chapter 3 · The 2025–2026 RBI Changes and FERR (~4.5 min)**
N062: Part five: the twenty twenty-six rule changes. Quick bridge: which three bodies set up FBIL?
(pause 4 seconds)
N063: FIMMDA, FEDAI, and the Indian Banks' Association. Now back to Mr. Thomas at Meera's desk.
N064: He cancelled that forward in November, and now he wants to rebook at a better rate.
N065: On tenth October twenty twenty-six, RBI barred banks from letting users rebook any cancelled rupee forex derivative, deliverable or non-deliverable.
N066: So Meera has to say no. What's still allowed is rolling a contract over on maturity.
N067: The same circular set the no-proof limit at five million dollars, not a hundred million, and added an undertaking against double hedging.
N071: Rupee non-deliverable derivative contracts, or NDDCs, which settle in dollars rather than exchanging rupees, run only through banks' units in the International Financial Services Centre, the IFSC, or standalone primary dealers.
N072: And since twelve October twenty twenty-six, non-residents may use them only for hedging.
N073: Since twenty April twenty twenty-six, banks can't do rupee forex derivatives with their own related parties.
N074: Two exceptions: cancelling or rolling over existing deals, and back-to-back deals for unrelated non-resident users.
(pause 2 seconds)
N075: For reporting, a twenty-character Legal Entity Identifier, or LEI, is already compulsory for every non-individual's OTC deal.
N075a: Banks also report these OTC deals to CCIL's trade repository, with rupee rate swaps reported within thirty minutes.
N076: The Unique Transaction Identifier, or UTI, up to fifty-two characters, is issued and takes effect on first January twenty twenty-seven.
N077: Two more changes: on nineteenth October twenty twenty-six, RBI deleted the gross PV zero one cap of zero point two five percent of net worth, which used to limit a bank's total rate-sensitivity risk on swaps.
N078: And since twenty-second September twenty twenty-six, novation, handing a deal to a new counterparty, runs market-maker to market-maker only, never between two users.
N079: It needs the remaining party's consent, the mark-to-market paid upfront, a three-way agreement, and a report to the trade repository.
(pause 2 seconds)
N080: Now the big numerical of late twenty twenty-six: the Foreign Exchange Risk Reserve, or FERR.
N081: Since tenth October twenty twenty-six, banks keep twenty percent of the rupee notional in zero-interest cash with RBI on certain user hedges.
N082: It applies when a user buys foreign currency against rupees to hedge a current-account payment, such as an import.
N082a: October's rule also had a size test: only deals above two million dollars. For deals after the third of December, that line is gone.
N082b: Now the reserve applies whatever the size, except on deals with micro and small enterprises.
N083: Banks also keep it on hedges of their own balance sheet where they buy foreign currency, but not on trading positions.
N084: FERR earns no interest, sits on top of CRR, does not count as high-quality liquid assets, and is reported daily.
N084a: It sits in the bank's current account with RBI from the next working day until a day after the contract ends, reported to RBI by five in the evening.
N084b: A user's hedges on the capital account stay outside it, and so do the outflows that come from them, such as interest on a foreign loan or a dividend.
N085: And an exporter selling dollars is outside it altogether: the user has to be buying foreign currency.
N086: Let's work one. Ms. Kavitha, a large importer, buys three million dollars forward at eighty-six for machinery, in mid-December.
N087: She's buying dollars for a current-account import, and she isn't a small enterprise, so the reserve applies.
N088: Notional first: three million times eighty-six is twenty-five crore eighty lakh rupees.
N089: Then times twenty percent: five crore sixteen lakh rupees, held in cash with RBI.
N090: Commonest slip: still using October's two-million-dollar line. For deals after the third of December, every size counts, on the full notional.
N091: Check it another way: twenty percent of three million is six lakh dollars; times eighty-six, again five crore sixteen lakh.
N092: Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. What is the FERR reserve? Your calculator, your pace; pause whenever you need to.
(pause 12 seconds)
N093: Thirty-four crore twenty lakh notional, so the reserve is six crore eighty-four lakh rupees.
N093a: Now one trade blotter, a desk's daily deal log, in today's exam style: sort first, then calculate. On fifteen December twenty twenty-six, South Bank's forex desk books four dollar forwards, all at eighty-six fifty.
N093b: Deal A: a large manufacturer, not a small enterprise, buys one point eight million dollars for raw-material imports. Deal B: a registered micro and small enterprise buys two point four million for a machine import.
N093c: Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.
N093d: Step one: between the large importer, the micro and small enterprise, the exporter, and the bank's own borrowing hedge, which deals carry FERR, and on how many dollars in total?
(pause 10 seconds)
N093e: A and D, three million dollars. A is a buyer of dollars, booked after the third of December, so any size counts. B is a small enterprise, exempt. C sells dollars, outside it. D is the bank's own balance-sheet hedge, which carries it. The capital-account exclusion is for users, not for the bank's own hedges.
N093f: Step two: what is the rupee FERR reserve? Press it through yourself first, and pause me if you're mid-way.
(pause 10 seconds)
N093g: Three million times eighty-six fifty is twenty-five crore ninety-five lakh rupees. Twenty percent of that is five crore nineteen lakh rupees, kept from the next working day.
N094: Quick check on the twenty twenty-six rules.
N095: First: what is RBI's cap today on gross PV zero one in rupee swaps?
(pause 4 seconds)
N096: None. RBI deleted it on nineteenth October twenty twenty-six.
N097: Second: can two group companies novate a swap directly between themselves?
(pause 4 seconds)
N098: No. Novation moves a deal from one market-maker to another, never from user to user.
N099: Hold the twenty twenty-six changes in one line: no rebooking, five million dollars without proof, twenty percent FERR on import-side hedges of any size except MSEs, and no PV zero one cap.
[MIND MAP ON SCREEN: add node "2026 changes"]

**Close**
N106a: Five exam-style questions to close Module C. Question one: among RBI, SEBI, the insurance regulator, and NABARD, who may be a market-maker in credit derivatives?
(pause 4 seconds)
N106b: NABARD. Regulators do not make markets.
N106c: Question two, two statements. One: a non-retail user may choose to be treated as retail. Two: a nine-month plain-vanilla dollar forward needs a full suitability check. Which is correct?
(pause 6 seconds)
N106d: Only one. Plain-vanilla forwards and European options up to thirteen months are exempt from that check.
N106e: Question three: all of these are outside FERR except one. An exporter selling dollars forward, a hedge of interest on a foreign loan, a micro and small enterprise's import, or a large company buying one million dollars for an import on twentieth December. Which one carries FERR?
(pause 6 seconds)
N106f: The large company's import hedge. After the third of December, every size counts.
N106g: Question four, no options: on eighteenth December, a large importer buys two point two million dollars forward at eighty-five. What is the FERR reserve, in crore? Run the keys once on your own; I can wait if you pause.
(pause 12 seconds)
N106h: Three point seven four crore rupees. Two point two million times eighty-five is eighteen crore seventy lakh, and twenty percent of that is three crore seventy-four lakh.
N106i: Question five, three statements. One: under the ISDA master agreement, the Schedule overrides a trade's Confirmation. Two: FIMMDA was set up in nineteen fifty-eight. Three: FBIL publishes the dollar-rupee reference rate. Which is correct?
(pause 6 seconds)
N106j: Only three. The Confirmation wins for its own trade, and nineteen fifty-eight is FEDAI.
N107: Two final branches close out Module C tonight. Name them to yourself before checking mine.
[MIND MAP ON SCREEN: blank branch on the Module C map]
(pause 5 seconds)
N108: First, derivative rules: user classes, the thirteen-month exemption, ISDA precedence, and FEDAI, FIMMDA, and FBIL.
[MIND MAP ON SCREEN: fill node "Derivatives: rules"]
N109: Second, the twenty twenty-six changes: no rebooking, five million dollars, FERR, related parties, novation, LEI and UTI, and no PV zero one cap.
[MIND MAP ON SCREEN: fill node "2026 changes"]
N110: You can now answer questions on Indian market developments and RBI's derivative rules as at thirty-first December twenty twenty-six.
N111: One practice sum before the next module: a large importer buys one point five million dollars at eighty-seven in late December. Work out whether FERR applies and how much.
(pause 5 seconds)
N112: Next class opens Module D on balance-sheet management by checking whether customer deposits sit on the asset side or the liability side.
N113: Rulebook read, and our treasury module is complete. Take a proper break; a fresh module is waiting for you on OfficerOS.

### Class CR: Module C in one sitting

**Warm-up**
N001: Meera's desk at South Bank is almost empty. The photo is gone, the coffee cup is gone, and next to the keyboard stands a small plant with a note. Water me on Mondays.
N002: It is her last day. Tomorrow she begins at the Mumbai office. And the new dealer is here already. Nisha, twenty-seven, from a branch, with a new notebook and cold hands.
N003: I have one day, says Meera, and there are ten things. When the market closes, you must know them all. Sit next to Nisha. If you know the answer before she does, you may take the chair.

**Branch One · The Floor**
N004: Nine o'clock. A dealer, says Meera, makes a deal, and then takes her hands off it. Somebody else confirms it, and somebody else pays. Which office is that?
[MIND MAP ON SCREEN: branch 1 "The floor"]
(pause 5 seconds)
N005: The Back Office. We trade, in the Front Office. And between us sits Farhan, in the Mid-Office. He watches our limits, and he looks every day at what our deals are worth.
N006: Nisha asks, so Farhan works for our head of treasury?
(pause 5 seconds)
N007: No. Then he would have to watch his own boss.
N008: And why is all this one treasury, rupees, dollars and bonds in one room? Because it is the same money. A dollar loan in a branch begins with a phone call to this room. Do we have the dollars, and what do they cost?

**Branch Two · Money for One Night**
N009: Half past nine. We need money until tomorrow. Which market? And what is it called when we need it for ten days?
[MIND MAP ON SCREEN: branch 2 "Money market"]
(pause 7 seconds)
N010: Overnight is Call Money. From two to fourteen days it is Notice Money. From fifteen days up to a year, Term Money.
N011: And a textile company with too much cash, may it come here?
(pause 5 seconds)
N012: Only to lend, and only in Term Money. It can never borrow here. It is in the new rules of the thirtieth of November, twenty twenty-six.
N013: Nisha has an old book in her bag. It says, a bank may borrow at most one hundred per cent of its capital in Call Money. Put it away, says Meera. Today the Board of each bank sets that limit.
N014: The call rate moves inside a corridor. The repo rate is in the middle, six per cent. Below is a floor, and above is a ceiling. What are the two called, and what are their rates?
(pause 12 seconds)
N015: The floor is the Standing Deposit Facility, the SDF, at five point seven five per cent. There RBI takes our money, and gives no security for it. The ceiling is the Marginal Standing Facility, the MSF, at six point two five per cent. There we may go even with a part of our SLR bonds, up to two per cent of our deposits base, the NDTL.

**Branch Three · Auctions and Bills**
N016: Half past ten, a Treasury bill auction. Three banks win, at three different prices. Does everybody pay his own price, or do they all pay the same?
[MIND MAP ON SCREEN: branch 3 "Auctions and bills"]
(pause 6 seconds)
N017: His own. This is a Multiple Price auction. For all bonds and bills of the central Government it has been so since April twenty twenty-four.
N018: A bill pays no interest. We buy it cheaper, and get the full hundred later. So here is one. Ninety-one days, price ninety-eight rupees fifty. What is the yield for a year, in per cent?
(pause 35 seconds)
N019: We gain one rupee fifty. And by which number do you divide? Not by a hundred. By ninety-eight fifty, because that is what we have paid.
N020: Then times three hundred and sixty-five, divided by ninety-one. Six point one one per cent.
N021: With commercial paper and certificates of deposit you count in the same way. And after how many days may a company buy its paper back?
(pause 5 seconds)
N022: Seven. The old book says thirty.

**Branch Four · CRR and SLR**
N023: Eleven o'clock. Farhan comes over. Are we safe with RBI today? He means the CRR. How much is it, and how much must be there on every single day?
[MIND MAP ON SCREEN: branch 4 "CRR and SLR"]
(pause 7 seconds)
N024: Three per cent of the NDTL, as an average over the fortnight. And on each day at least ninety per cent of that. From the middle of October to the end of November it was ninety-nine, but since the first of December it is ninety again.
N025: A sum. The NDTL is seventy thousand crore. This morning only one thousand eight hundred and seventeen crore lie with RBI. How much is missing for today?
(pause 28 seconds)
N026: Three per cent is two thousand one hundred. Ninety per cent of that, eighteen ninety. So the shortfall is seventy-three crore.
N027: RBI now takes a penalty. It is the Bank Rate plus three per cent, that is nine point two five. What does this one day cost us? Count a year as three hundred and sixty-five days.
(pause 30 seconds)
N028: Seventy-three crore, times nine point two five per cent, divided by three hundred and sixty-five. That is one lakh eighty-five thousand rupees. And if it happens again tomorrow, it is plus five per cent. Never use the repo rate here, take the Bank Rate.
N029: Nisha says, but we have so much cash in the branches. Does it help?
(pause 5 seconds)
N030: Not for the CRR, there only money with RBI counts. But for the SLR, which is eighteen per cent, yes.

**Branch Five · How Money and Bonds Travel**
N031: Noon. Meera sells a bond, one click, and then she eats an apple. Nisha is nervous. What if they take our bond and do not pay?
[MIND MAP ON SCREEN: branch 5 "Settlement"]
N032: They can't. The CCIL stands between us. It gives the bond only when the money comes, both at the same moment, on the next working day. What is this called?
(pause 5 seconds)
N033: Delivery versus Payment.
N034: That was the bond. And if we only want to send rupees to another bank? Think of a taxi and a bus. The taxi goes at once, for one person, but it costs at least two lakh to get in. The bus leaves every half hour and takes everybody together. Which one is RTGS?
(pause 6 seconds)
N035: RTGS is the taxi, NEFT is the bus. Both run day and night.
N036: And SWIFT, for our partners abroad? It is only the letter. It carries the message, and never the money.

**Branch Six · Bonds**
N037: One o'clock, lunch at the desk. A bond pays seven per cent, and the market now wants six. Is its price above a hundred, or below?
[MIND MAP ON SCREEN: branch 6 "Bonds"]
(pause 6 seconds)
N038: Above. Everybody wants this bond now. Yield down, price up, like a seesaw.
N039: Some bonds have a door in them. If the company may pay back early, it is a callable bond. If the investor may give it back early, it is putable. When would the company use its door?
(pause 6 seconds)
N040: When rates have fallen. Then it can borrow cheaper somewhere else.
N041: And you can cut a bond into pieces, every interest payment alone, and the last payment alone. These are STRIPS. And if you put the pieces together again?
(pause 5 seconds)
N042: Reconstitution.

**Branch Seven · Duration and BPV**
N043: Two o'clock. Meera's voice is quiet now. This one can hurt you, she says. If rates rise a little, how much do we lose? Take a Government bond, worth two crore. Its Macaulay duration is four point six eight years, the yield is eight per cent, and it pays twice a year.
[MIND MAP ON SCREEN: branch 7 "Duration and BPV"]
N044: First, the modified duration. Be careful, it pays twice a year.
(pause 22 seconds)
N045: So we take only half of the yield, four per cent. Four point six eight divided by one point zero four is four and a half.
N046: Now one basis point, a hundredth of one per cent. How many rupees does it cost?
(pause 20 seconds)
N047: Two crore, times four and a half, times zero point zero zero zero one. Nine thousand rupees. This is the basis point value, the BPV. And if rates jump by twenty points, one lakh eighty thousand rupees are gone.
N048: A little one. A bond without any interest payments, five years long. What is its Macaulay duration?
(pause 5 seconds)
N049: Five years, exactly. All the money comes on the last day.

**Branch Eight · Which Bucket, Which Limit**
N050: Half past two. We buy a bond, and before anything else we must say why. To keep it to the end? To keep it, but perhaps also sell it? Or for everything else? Three buckets. What are their names?
[MIND MAP ON SCREEN: branch 8 "Buckets and limits"]
(pause 8 seconds)
N051: HTM, AFS and FVTPL. And inside the last one there is a drawer for the quick deals, HFT.
N052: When the price moves, where do you see it? In HTM nowhere. In AFS in a reserve. And in FVTPL, at once in the profit.
N053: May I change the bucket later, if I was wrong? asks Nisha.
(pause 4 seconds)
N054: Almost never. The Board must agree, and RBI must agree before you do it. And out of HTM you may sell only five per cent in a year without asking RBI.
N055: So much for one bond. Now all your bonds together. On them one basis point costs five lakh, and Farhan stops you when you have lost two crore. After how many points does his phone ring?
(pause 14 seconds)
N056: Two hundred lakh divided by five. Forty points.

**Branch Nine · Forwards, Futures and Swaps**
N057: Three o'clock. A customer calls, he will get dollars in March, exactly on the nineteenth. Forward or future?
[MIND MAP ON SCREEN: branch 9 "Forwards and swaps"]
(pause 5 seconds)
N058: A forward. We make it to measure, like a shirt. A future comes in fixed sizes from the exchange, and the money moves every evening.
N059: And for ourselves. We have many bonds with a fixed rate, and we are afraid that rates will rise. In a swap, do we pay fixed or receive it?
(pause 7 seconds)
N060: We pay fixed, and get the floating rate. If rates rise, the swap brings back what the bonds lose.
N061: The last sum of the day, and the longest. We feared that rates would rise, so we have bought a forward rate agreement. Twenty-five crore, for ninety-one days, at six point three. Now the day has come, and the market says seven point three. Who pays whom?
(pause 7 seconds)
N062: The seller pays us, because the rate is higher than the one that we have agreed. First the plain difference. One per cent of twenty-five crore, for ninety-one days.
(pause 25 seconds)
N063: Twenty-five lakh, times ninety-one, divided by three hundred and sixty-five. About six lakh twenty-three thousand rupees. But we get it today, and not in three months, so we must discount it. By which rate?
(pause 6 seconds)
N064: By the market rate, seven point three per cent. For ninety-one days of the year that makes one point eight two per cent. So we divide by one point zero one eight two, and get about six lakh twelve thousand.

**Branch Ten · Options and the Rulebook**
N065: Four o'clock, one more hour. Nisha's notebook is nearly full. An option is a right, says Meera. The buyer may, and the seller must. How much can the buyer lose at most?
[MIND MAP ON SCREEN: branch 10 "Options and rules"]
(pause 5 seconds)
N066: Only the premium, the price of the option.
N067: An option to buy dollars at eighty-six, and the dollar stands at eighty-eight. The option costs three rupees. How much of that is intrinsic value, and how much is time value?
(pause 12 seconds)
N068: If you use it now, you gain two rupees. That is the intrinsic value. The third rupee is time value.
N069: And now the rules. Mister Thomas is on the phone. In November he cancelled his forward, and now the rate is nice again, and he would like the same one back. What does Nisha say?
(pause 5 seconds)
N070: No, sir. Since October twenty twenty-six a cancelled rupee contract may not be booked again. But a running one may be rolled over when it ends.
N071: He asks something else, and he is a bit loud now. Must I show you papers for every small deal? How far can he go without any proof?
(pause 5 seconds)
N072: Up to five million dollars. The old book says one hundred million.
N073: Meera did not say one word. She only listened, and smiled.

**Half Past Four · Ten Questions**
N074: The market closes in half an hour. Farhan brings tea, and a list. Before you get my signature, he says, ten quick ones.
N075: One. For how many days does Notice Money run?
(pause 5 seconds)
N076: Two to fourteen.
N077: Two. May a bank lend money against a certificate of deposit?
(pause 5 seconds)
N078: No, only if RBI has allowed it.
N079: Three. For CRR, which day's NDTL do we take?
(pause 6 seconds)
N080: The last day of the second fortnight before this one.
N081: Four. Who has built the network for the messages of Indian banks, INFINET?
(pause 5 seconds)
N082: The IDRBT, in Hyderabad.
N083: Five. Does the notional principal of an interest rate swap ever change hands?
(pause 5 seconds)
N084: Never. Only the difference in interest does.
N085: Six. A European option. On which day can you use it?
(pause 4 seconds)
N086: Only on the last one.
N087: Seven. A commercial bank and the Investment Fluctuation Reserve, does it still keep one?
(pause 5 seconds)
N088: No. That ended in May twenty twenty-six. Small finance banks still have it.
N089: Eight. The Master Agreement says one thing, and the confirmation of the deal says another. Which one wins?
(pause 5 seconds)
N090: The confirmation, for this one deal.
N091: Nine. How much of our yearly business may one broker get?
(pause 5 seconds)
N092: Five per cent.
N093: And ten. May RBI itself be a market-maker in credit derivatives?
(pause 4 seconds)
N094: No. A referee does not play.

**Close**
N095: Five o'clock. The screens stop. Now you, before Nisha. Ten branches, from the floor in the morning to Mister Thomas and his phone call. Say them.
[MIND MAP ON SCREEN: ten empty branches]
(pause 30 seconds)
N096: The floor. Money for one night. Auctions. CRR and SLR. How money travels. Bonds. Duration. Buckets and limits. Forwards and swaps. Options and the rules.
[MIND MAP ON SCREEN: full Module C mind map]
N097: If one of them was missing, you know now which class to watch again. Meera takes her bag, and gives Nisha the plant. Mondays, she says.
N098: Nisha sits down in the chair. It is still a little too high for her. After this we leave the dealing room and look at the whole bank, its own balance sheet. Take a day off first, you have earned it.
