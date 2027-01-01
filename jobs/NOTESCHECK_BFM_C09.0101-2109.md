# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C09 · 2027-01-01 21:09 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "C09",
 "title": "Options: calls, puts, payoffs & hedging",
 "line": "Split option premiums, compute payoffs and profits, and pick hedging strategies.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Options: right vs obligation", "arms": [ [ "Basics & style", [ "Buyer holds right; seller holds obligation", "Call = buy; Put = sell at strike", "Indian exchange & OTC vanilla = European" ] ], [ "Moneyness & premium", [ "Moneyness compares spot and strike only", "Premium = Intrinsic Value + Time Value", "Higher volatility lifts both calls & puts" ] ], [ "Payoffs & profit", [ "Buyer net profit = Payoff − Premium", "Naked short call has unlimited loss", "Check per-unit vs total premium" ] ], [ "Hedging & RBI rules", [ "Protective put floors loss; covered call caps gain", "Retail may only buy (zero-cost collar exception)", "Structured = non-retail; leveraged = barred" ] ] ] }
    }
   ]
  },
  {
   "t": "Call, put and European style",
   "at": 85,
   "b": [
    { "p": "Forwards and futures bind both sides. An **option** gives the buyer a **right** (no obligation) for an upfront **premium**, while the seller (writer) accepts the binding **obligation**."
    },
    { "sides": [ [ "Right to buy at strike", "Call option", "Buy a call when you expect prices to rise. Max buyer loss = premium." ], [ "Right to sell at strike", "Put option", "Buy a put when you expect prices to fall. Max seller gain = premium." ] ]
    },
    { "p": "**European** options exercise only on expiry day; **American** options on any day up to expiry. India’s exchange currency/equity options and RBI plain-vanilla OTC options are **European** (7 currency pairs; lots of 1,000 USD/EUR/GBP or 1,00,000 JPY; rupee settlement)."
    }
   ]
  },
  {
   "t": "Moneyness: spot vs strike only",
   "at": 234,
   "b": [
    { "head": [ "Status", "Call (right to buy)", "Put (right to sell)" ], "row": [ [ "In-the-Money (ITM)", "Spot > Strike", "Spot < Strike" ], [ "At-the-Money (ATM)", "Spot = Strike", "Spot = Strike" ], [ "Out-of-the-Money (OTM)", "Spot < Strike", "Spot > Strike" ] ]
    },
    { "trap": "Premium is a distractor for moneyness: compare **only** spot and strike. Also, ITM is not breakeven (a call breaks even at strike + premium)."
    }
   ]
  },
  {
   "t": "Intrinsic value & time value",
   "at": 324,
   "b": [
    { "p": "**Premium = Intrinsic Value + Time Value**. Intrinsic value is `Spot − Strike` (call) or `Strike − Spot` (put), never below zero. Every ATM and OTM option has **zero** intrinsic value. Time value is highest at ATM and drops to **zero** on expiry day."
    },
    { "calc": { "t": "Call: Spot ₹525, Strike ₹510, Premium ₹22", "keys": [ "525", "−", "510", "=" ], "a": "₹15 intrinsic", "note": "Time value = 22 − 15 = ₹7. Reverse: ITM call K = Spot − IV; ITM put K = Spot + IV." }
    }
   ]
  },
  {
   "t": "Five drivers, Greeks & parity",
   "at": 400,
   "b": [
    { "p": "Five drivers: spot, strike, time, **volatility**, interest rates. More time and higher volatility lift **both** calls and puts (unlike forward premiums, which use interest gaps alone). Five Greeks: **Delta** (price; call 0 to 1, put −1 to 0; delta 0.6 × ₹5 = ₹3), **Gamma** (delta speed), **Theta** (time decay), **Vega** (volatility), **Rho** (rates)."
    },
    { "calc": { "t": "Put-call parity: Call ₹7, K ₹105 (1 yr, 5%), Spot ₹102", "keys": [ "105", "÷", "1.05", "+", "7", "−", "102", "=" ], "a": "₹5 Put", "note": "Formula: Call + PV(Strike) = Put + Spot." }
    }
   ]
  },
  {
   "t": "Payoff vs net profit (4 sides)",
   "at": 603,
   "b": [
    { "p": "At expiry, time value is zero so payoff = intrinsic value. Buyer net profit = `Payoff − Premium`; seller net profit = `Premium − Payoff`."
    },
    { "head": [ "Position", "Breakeven", "Max profit / Max loss" ], "row": [ [ "Long Call", "Strike + Premium", "Unlimited / Premium" ], [ "Long Put", "Strike − Premium", "Strike − Premium / Premium" ], [ "Short Call", "Strike + Premium", "Premium / Unlimited" ], [ "Short Put", "Strike − Premium", "Premium / Strike − Premium" ] ]
    },
    { "trap": "Stopping at gross payoff without subtracting premium is the commonest error. Always check if premium is per unit or total."
    }
   ]
  },
  {
   "t": "Worked option profit sums",
   "at": 700,
   "b": [
    { "p": "Importer buys 10 lots (USD 10,000) USD-INR call: strike ₹84, premium ₹0.60/USD, expiry FBIL rate ₹85.20. (An exporter buys a dollar put.)"
    },
    { "calc": { "t": "Importer’s net profit", "keys": [ "85.20", "−", "84", "−", "0.60", "=", "×", "10000", "=" ], "a": "₹6,000", "note": "Seller loses ₹6,000. Gross payoff was ₹12,000." }
    },
    { "p": "Share examples: 100-share put (K ₹500, P ₹18, spot ₹465) nets `(35 − 18) × 100 = **₹1,700**`. 100-share call (K ₹520, P ₹14, spot ₹505) lapses: net loss **₹1,400**."
    }
   ]
  },
  {
   "t": "Protective put & covered call",
   "at": 866,
   "b": [
    { "sides": [ [ "Hold asset + buy put", "Protective put", "Sets a safety floor on loss while keeping upside open." ], [ "Hold asset + sell call", "Covered call", "Earns premium to cushion small drops, but caps upside at strike." ] ]
    },
    { "p": "Mr. Iqbal buys 100 shares at ₹500 and sells 100 calls at K ₹520, P ₹15. At ₹540: stock +₹4,000, call −₹500 = **+₹3,500** (capped). At ₹490: stock −₹1,000, call lapses (+₹1,500) = **+₹500** (breakeven ₹485)."
    }
   ]
  },
  {
   "t": "RBI rules: vanilla vs structured",
   "at": 967,
   "b": [
    { "head": [ "Category", "RBI rule" ], "row": [ [ "Plain-vanilla (generic)", "European calls/puts, interest rate caps & floors" ], [ "Retail users", "May only buy options (cannot write covered FX calls)" ], [ "Interest-rate collar", "Retail may buy cap + sell floor (or reverse) if no net premium earned" ], [ "Structured (barrier, digital)", "Non-retail users only, after enhanced due diligence" ], [ "Leveraged derivatives", "Payout exceeding notional is barred for users" ] ]
    },
    { "key": "Callable and putable bonds carry embedded options inside the debt."
    }
   ]
  },
  {
   "t": "Worked case: two desk clients",
   "at": 1097,
   "b": [
    { "p": "Client A (importer): 20,000 GBP calls, K ₹108.50, P ₹1.25/GBP; FBIL ₹110.60. Client B (exporter): 15,000 USD puts, K ₹86.40, **total** premium ₹12,000; FBIL ₹85.20."
    },
    { "steps": [ [ "Client A status", "ITM (110.60 > 108.50); breakeven = 108.50 + 1.25 = **₹109.75**." ], [ "Client A profit", "(110.60 − 108.50 − 1.25) × 20,000 = **₹17,000**." ], [ "Client B profit", "(86.40 − 85.20) × 15,000 = ₹18,000 − ₹12,000 total = **₹6,000**." ], [ "If USD ₹87.10", "Client B’s put lapses; loses only **₹12,000** premium." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1236,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Call: strike ₹600, premium ₹50, spot ₹635. Statements: (1) intrinsic value is ₹35; (2) time value is ₹15; (3) buyer’s max loss is ₹600. Which are correct?", "An ITM call has spot ₹92.40 and intrinsic value ₹1.65. What is its strike?", "Spot the false statement: (1) higher volatility lifts calls and puts; (2) spot and put value move opposite; (3) higher premium turns an OTM call into ITM.", "A put has strike ₹400 and premium ₹22. Find buyer’s max profit and seller’s max profit.", "Dealer buys a call on 200 shares at strike ₹310, paying ₹2,600 total premium. Expiry spot is ₹332. Find net profit." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1236,
   "b": [
    { "ask": [ "**1 and 2 only.** Buyer’s maximum loss is the ₹50 premium.", "**₹90.75.** For an ITM call, strike = spot − intrinsic value (92.40 − 1.65).", "**Statement 3 is false.** Moneyness compares only spot and strike.", "**Buyer ₹378 (if price hits 0); Seller ₹22 (the premium).**", "**₹1,800.** Gross payoff = (332 − 310) × 200 = ₹4,400; subtract ₹2,600 total premium once." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1380,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Who holds the obligation?", "Option seller (writer)" ], [ "India exchange currency option style?", "European (expiry day only)" ], [ "When is a put In-the-Money?", "Spot below strike" ], [ "Intrinsic value of OTM / ATM?", "Zero (all premium is time value)" ], [ "Higher volatility affects calls & puts?", "Lifts both" ], [ "Put-call parity equation?", "Call + PV(Strike) = Put + Spot" ], [ "Position with unlimited loss?", "Naked short call" ], [ "Covered call caps upside or downside?", "Caps upside at strike" ], [ "May retail write covered FX calls?", "No; retail may only buy FX options" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture Mr. Iqbal, a South Bank customer holding one hundred shares bought at five hundred rupees each. He expects the price to stay flat for a month and wants extra income without selling.
[13] Should he buy a put, or sell a call?
[20] Keep your choice in mind for chapter four. First, a quick directional recall from last class's ten-crore six by nine FRA bought at six point two zero percent, when the reference fixed at five point eight zero percent: who pays whom?
[39] The buyer pays the seller, because rates fell below the FRA rate, and the discounted cheque comes to ninety-nine thousand three hundred sixty-nine rupees twenty-two paise.
[50] And from two classes back: does a futures buyer hold a right, or an obligation?
[60] An obligation, and the seller has one too. Tonight's tool gives one side a right instead.
[66] Calls, puts, moneyness and option payoffs come up in almost every sitting we have recalls for, as quick checks and as full case sets.
[76] In this class we cover calls and puts, split an option premium, separate payoff from net profit, and see how to hedge while keeping upside.
## Chapter 1 · Call, Put, and Option Styles
[85] Start with how an option differs from a forward or a future.
[90] Forwards and futures bind both sides. An option gives the buyer a right, with no obligation.
[97] The seller, or writer, accepts the binding obligation if the buyer chooses to exercise.
[103] For that privilege, the buyer pays an upfront fee called the premium to the seller.
[108] A call option gives the buyer the right to buy the underlying at a fixed strike price.
[114] A put option gives the buyer the right to sell the underlying at a fixed strike price.
[118] Quick check: if you expect a stock or currency to rise, do you buy a call or a put?
[129] Buy a call, because buying at a lower strike pays off when prices climb.
[134] Remember this asymmetry: the buyer can lose at most the premium; the seller can gain at most that same premium.
[143] Now check exercise style. Many learners assume European and American options mean where the contract trades.
[149] Geography has nothing to do with it. Style only tells you when the buyer can exercise.
[155] A European option is exercised only on expiry day; an American one on any day up to expiry.
[163] Which style do India's exchange-traded currency options and equity options use?
[172] European. Exchange currency and equity options in India are European, and so are RBI's plain-vanilla, meaning standard no-frills, OTC options for users.
[184] Seven currency pairs trade there, in lots of one thousand dollars, euros or pounds, or one lakh yen for the yen-rupee pair, with premium and settlement in rupees.
[195] Quick check on option basics. First: who carries the binding obligation in an option contract?
[205] The option seller or writer, because the buyer holds only a right.
[210] Second: can you exercise an Indian exchange dollar-rupee call ten days before expiry?
[220] No, because Indian exchange currency options are European and exercise only on expiry day.
[227] So the buyer holds the right with capped loss, the seller carries the obligation, and India's exchange options are European.
## Chapter 2 · Moneyness and the Two Halves of Premium
[234] Now moneyness. But tell me first: what is the maximum amount an option seller can ever earn?
[245] Only the premium received upfront. Now compare spot price against strike price, which markets call moneyness.
[252] Start with a call, the right to buy at strike price K. When is a call immediately valuable?
[262] When spot exceeds strike. For a call: spot above strike is In-the-Money, equal is At-the-Money, below is Out-of-the-Money.
[272] Watch the classic exam trap. Many assume a put is also In-the-Money when spot exceeds strike.
[279] Flip it. A put is the right to sell at strike price K. Selling at five hundred when market is four eighty wins.
[287] So a put is the mirror: spot below strike is In-the-Money, equal is At-the-Money, above is Out-of-the-Money.
[295] Moneyness came up in December twenty twenty-three, July twenty twenty-four, and repeatedly in December twenty twenty-six.
[302] Those papers print spot, strike and premium together and ask in, at or out of the money. The premium is a distractor; moneyness compares only spot with strike.
[314] And keep in the money apart from breakeven. A call is in the money as soon as spot passes strike, but its buyer breaks even only at strike plus premium.
[324] Now split option premium into two blocks: Premium equals Intrinsic Value plus Time Value.
[331] Intrinsic value is what exercising now would give: spot minus strike for a call, strike minus spot for a put, never below zero.
[340] Every At-the-Money and Out-of-the-Money option has zero intrinsic value; its entire premium is time value.
[347] Time value is Premium minus Intrinsic Value. It pays for the chance of a favourable move before expiry.
[353] Quick sum one: a call with spot five hundred twenty-five, strike five hundred ten, and premium twenty-two rupees.
[361] Five hundred twenty-five minus five hundred ten equals fifteen rupees intrinsic value. Twenty-two minus fifteen equals seven rupees time value.
[370] Intrinsic value came up in July twenty twenty-four, December twenty twenty-five, and December twenty twenty-six. Recent papers also reverse it and ask for the strike.
[381] For a call in the money, strike is spot minus intrinsic value. For a put in the money, strike is spot plus intrinsic value.
[391] As expiry nears, time value melts away, and it's zero on expiry day. It's highest when the option is At-the-Money.
[400] Five things drive the premium: spot, strike, time to expiry, volatility, and interest rates.
[407] Higher volatility lifts both call and put premiums, because wider swings raise payoff odds while losses stay capped.
[416] The direction of each driver matters too. A higher spot lifts a call and lowers a put, so a put's value moves against the share price. A higher strike does the reverse. More time to expiry lifts both. And a higher interest rate lifts the call a little and lowers the put.
[435] Watch one trap: is an option premium calculated like a forward premium, from the interest-rate difference alone?
[446] No. A forward premium is just the interest-rate gap; an option premium also prices strike, time and, above all, volatility.
[456] Old papers also ask for the five Greeks. They are only names for a question: if one thing moves, how much does the premium move?
[465] Delta: the share price moves by one rupee. Gamma: how fast delta itself changes. Theta: one day passes, and the option you bought loses a little value. Vega: volatility changes. Rho: the interest rate changes.
[482] A call's delta is between zero and one, because a call gains when the price rises. A put's delta is between minus one and zero. Now, an option's delta is zero point six, and the share rises by five rupees. How much does the premium rise, roughly?
[505] Three rupees.
[506] There is also a rule that ties a call and a put together, when they have the same strike and the same expiry date. It is called put-call parity. The call, plus today's value of the strike, equals the put, plus the share.
[521] Try it. The call costs seven rupees. The strike is one hundred and five, one year away, and interest is five percent. The share is at one hundred and two. What should the put cost?
[547] First bring the strike back to today: one hundred and five divided by one point zero five is one hundred. Seven plus one hundred is one hundred and seven. Take away one hundred and two, and the put is five rupees.
[560] Quick check on moneyness. First: spot is four hundred eighty, strike five hundred. Is a put In-the-Money or Out-of-the-Money?
[573] In-the-Money, because spot is below strike, giving twenty rupees of intrinsic value.
[579] Second: an Out-of-the-Money call trades at nine rupees. What is its intrinsic value?
[589] Zero, because intrinsic value never goes below zero; all nine rupees are time value.
[596] Puts flip moneyness, intrinsic value stops at zero, and higher volatility lifts both calls and puts.
## Chapter 3 · Payoff, Profit, and the Four Positions
[603] Before the payoffs, one question. On expiry day, what is any option's time value?
[613] Zero. So on expiry day, payoff equals intrinsic value alone.
[618] Now guard against the second big misconception: confusing gross payoff with net profit.
[624] Payoff ignores upfront premium. Buyer net profit is Payoff minus Premium; seller net profit is Premium minus Payoff.
[633] Picture four payoff shapes, flat when the option lapses and sloping once it pays, where Long means buyer and Short means seller: Long Call, Long Put, Short Call, and Short Put.
[646] Long Call breaks even at strike plus premium; loss caps at premium, profit is unlimited.
[652] Long Put breaks even at strike minus premium; loss caps at premium, and the most it can make is strike minus premium, if the price falls to zero.
[661] Short Call and Short Put sit on the opposite side: the writer's gain is capped at the premium received, while losses can run deep.
[669] A short call's loss is unlimited. A short put's loss is large, but it stops at strike minus premium.
[676] Read whether the question asks about the buyer or the seller. On a put, the seller's best case is the premium; the buyer's best case is strike minus premium.
[685] And do not mix a forward with an option. Sell dollars forward at seventy-seven, and if spot ends at seventy-nine you lose two rupees a dollar. Buy a put at seventy-seven instead, and it simply lapses; you lose only the premium.
[700] Sum two, full worked. An importer client of South Bank buys an exchange dollar-rupee call: ten lots, ten thousand dollars.
[709] Strike eighty-four rupees, premium sixty paise per dollar, and the expiry FBIL rate, published by Financial Benchmarks India, is eighty-five twenty.
[721] Unit payoff: eighty-five point two minus eighty-four equals one point two zero rupees.
[727] Net profit per dollar: one point two minus zero point six equals zero point six zero rupees.
[734] Multiply by ten thousand dollars: buyer gains six thousand rupees; seller loses six thousand rupees.
[741] Commonest error: stopping at twelve thousand rupees, which is gross payoff before deducting six thousand premium.
[748] That's the importer's hedge: a dollar call caps his rupee cost. An exporter does the mirror and buys a dollar put.
[756] One more trap: check whether the premium is given per unit or as a total. If it is the total for the whole contract, find the payoff on all the units first, then take the total premium away once.
[768] Sum three, with fewer hints: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four hundred sixty-five. Pause the video if you want a moment: what is the buyer's net profit?
[793] Five hundred minus four sixty-five equals thirty-five payoff. Minus eighteen equals seventeen, times one hundred equals one thousand seven hundred rupees.
[803] Your turn, sum four: a call on one hundred shares, strike five hundred twenty, premium fourteen, expiry spot five hundred five. What is the buyer's net profit?
[823] Spot five zero five sits below strike five twenty, so the call lapses. Payoff is zero; net loss is one thousand four hundred rupees.
[833] Quick check on payoffs. First: a put has strike ninety and premium four. What is breakeven?
[843] Eighty-six, because put breakeven is strike minus premium.
[847] Second: which single option position carries theoretically unlimited loss?
[856] A naked short call, because underlying prices have no ceiling.
[861] Net profit always counts the premium. And a naked call writer's risk has no ceiling.
## Chapter 4 · Hedging, Vanilla vs Structured, and Embedded Options
[866] Last piece, hedging strategies. If a call expires Out-of-the-Money, who keeps the premium?
[876] The seller. Now ask why treasurers pay option premium instead of booking a free forward.
[882] A forward locks both sides; buying an option sets a safety floor while keeping favourable upside open.
[889] Two hedging strategies matter for exams. First, a protective put: hold the asset and buy a put.
[896] Like insurance, the put caps the worst loss and keeps the upside; unlike insurance, it covers only the price.
[903] Second, a covered call: hold the asset and sell a call. That brings us right back to Mr. Iqbal from our opening.
[911] If you picked sell a call, you got it right. Writing a call against shares he already owns is a covered call.
[918] Sum five, his numbers: one hundred shares bought at five hundred, and one hundred calls sold at strike five twenty, premium fifteen.
[928] Scenario A: shares jump to five forty. Stock gains forty per share, four thousand rupees.
[935] On the short call, he pays twenty payoff against fifteen premium, losing five per share, five hundred rupees.
[942] Combined net profit: four thousand minus five hundred, three thousand five hundred rupees. His upside caps at strike minus cost, plus premium.
[952] Scenario B: shares slip to four ninety. The stock loses one thousand rupees, the call lapses, and he keeps the fifteen hundred premium.
[961] Net profit is five hundred rupees; the premium cushioned the drop down to breakeven four eighty-five.
[967] Now one regulatory line from RBI: plain-vanilla versus structured options.
[973] Plain-vanilla European calls and puts, plus interest rate caps and floors, options paying when a floating rate goes above a ceiling or below a floor, are generic derivatives. Retail users may only buy options.
[986] With one exception, on interest rates. A retail user may buy a cap and sell a floor together. That pair is called a collar. The other way round is a reverse collar. It is allowed only if the user does not earn premium on the whole deal.
[1002] Anything else, like a barrier option that switches on or off at a set price, or a digital option that pays a fixed sum or nothing, is structured: allowed only for non-retail users, after deeper risk checks called enhanced due diligence.
[1017] Leveraged derivatives, which can pay out more than the contract's face value, or notional, are barred for users. And bonds that let the issuer repay early or the holder exit early, callable or putable bonds, simply carry options tucked inside the debt.
[1033] Quick check on strategies. First: does a covered call cap your upside or cap your downside?
[1044] It caps your upside at the strike price, while the premium only cushions a small drop.
[1049] Second: can a retail user write a covered dollar call option with an Indian bank?
[1058] No. Writing covered options is for non-retail users only. For dollars, a retail user may only buy options.
## Close
[1066] Mixed check: an exchange dollar-rupee put, strike eighty-five, premium one rupee, expiry spot eighty-four.
[1074] Is it In-the-Money, what is net profit per dollar, and could the buyer exercise a week early?
[1087] In-the-Money, because spot is below strike; net profit is zero, one minus one; and no early exercise, because it is European.
[1097] Now one case with two clients, the way recent papers set it. At South Bank, Client A, an importer, buys pound-rupee calls on twenty thousand pounds, strike one hundred eight fifty, premium one rupee twenty-five a pound.
[1113] Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in total as premium. At expiry, FBIL fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
[1130] Step one: is Client A's call in the money, and where does it break even?
[1140] In the money, because spot is above strike. Breakeven is one hundred eight fifty plus one twenty-five: one hundred nine seventy-five.
[1149] Step two: pause the video to key it in: what is Client A's net profit?
[1165] One hundred ten sixty minus one hundred eight fifty is two rupees ten; less one twenty-five premium is eighty-five paise; times twenty thousand pounds: seventeen thousand rupees. The writer loses the same.
[1179] Step three, back to Client B: fifteen thousand dollars of puts at strike eighty-six forty, expiry dollar at eighty-five twenty, and twelve thousand rupees total premium. What is Client B's net profit?
[1205] Eighty-six forty minus eighty-five twenty is one rupee twenty, times fifteen thousand dollars: eighteen thousand. Take the total premium away once: six thousand rupees.
[1216] Step four: if the dollar had fixed at eighty-seven ten instead, what would Client B lose?
[1227] Only the twelve thousand rupees of premium; the put lapses. A forward sale at eighty-six forty would have lost seventy paise on every dollar.
[1236] Five exam-style questions before we close. Question one, three statements. A call has strike six hundred, premium fifty, spot six hundred thirty-five. One: intrinsic value is thirty-five. Two: time value is fifteen. Three: the buyer's maximum loss is six hundred. Which are correct?
[1263] One and two. The buyer can lose only the fifty-rupee premium.
[1268] Question two, no options: an in-the-money call has spot ninety-two forty and intrinsic value one rupee sixty-five. What is the strike?
[1286] Ninety rupees seventy-five paise: spot minus intrinsic value.
[1291] Question three: spot the false statement among these three. One: higher volatility raises both call and put premiums. Two: spot price and put value move in opposite directions. Three: a higher premium turns a call from out of the money to in the money. Which one is false?
[1316] The last. Moneyness depends only on spot and strike.
[1321] Question four: a put has strike four hundred and premium twenty-two. What is the buyer's maximum profit, and the seller's maximum profit?
[1336] The buyer, three hundred seventy-eight, if the price falls to zero. The seller, twenty-two, the premium.
[1343] Question five, no options: a dealer buys a call on two hundred shares at strike three hundred ten, paying two thousand six hundred rupees in total. Expiry spot is three hundred thirty-two. Pause the video and check the trap: what is the net profit?
[1372] One thousand eight hundred rupees. Twenty-two times two hundred is four thousand four hundred, less the total premium once.
[1380] We built this class in four steps. What were they?
[1388] One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
[1401] Calls and puts, premiums, payoffs, covered calls, and vanilla against structured. That is the whole option page of the exam.
[1410] One practice sum before next time: Mr. Iqbal holds one hundred shares bought at five hundred and buys one hundred puts at strike five hundred, premium twelve.
[1420] Work out his net result if the shares fall to four hundred fifty at expiry, and bring that figure next time.
[1432] Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.
[1441] Do that protective put for Mr. Iqbal before the next class. After that, we read RBI's rules on who may sell him one.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
