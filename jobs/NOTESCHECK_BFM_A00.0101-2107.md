# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A00 · 2027-01-01 21:07 IST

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
 "id": "A00",
 "title": "Forex basics, value dates and rupee rate",
 "line": "Define forex, name value dates, and explain how India’s rate moves.",
 "video": "f5Q3DmhqEmE",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Foreign exchange basics", "arms": [ [ "FEMA & quotes", [ "Money plus three pockets", "Direct quote; inverse 1 ÷ rate", "GBP, EUR, AUD, NZD indirect" ] ], [ "Market & risk", [ "OTC, 24h; interbank and merchant", "Transaction, translation, economic" ] ], [ "Value dates", [ "Cash T+0, Tom T+1, Spot T+2", "Forward counts from spot", "Skip weekends and both holidays" ] ], [ "Rates & RBI", [ "Supply, demand, inflation, parity", "Market rate since March 1993", "RBI calms swings; FBIL benchmark" ] ] ] }
    }
   ]
  },
  {
   "t": "Foreign currency vs forex",
   "at": 158,
   "b": [
    { "p": "Under **FEMA 1999** (in force June 2000; replaced FERA 1973), currency includes cheques, drafts, cards, and bills. Only **currency notes** means notes and coins."
    },
    { "head": [ "Term", "What it covers" ], "row": [ [ "Foreign currency", "Any currency other than Indian currency" ], [ "Pocket 1", "Deposits/balances in foreign currency" ], [ "Pocket 2", "Rupee paper paid out in foreign currency" ], [ "Pocket 3", "Paper drawn abroad, payable in rupees" ] ]
    },
    { "trap": "A **London draft** payable in rupees is forex (Pocket 3). A Chennai draft paid in Mumbai in rupees is **not** forex."
    }
   ]
  },
  {
   "t": "Direct and indirect quotes",
   "at": 365,
   "b": [
    { "p": "India uses **direct quotes**: rupees per 1 foreign unit. **Indirect (inverse)** is foreign units per ₹1."
    },
    { "calc": { "t": "Inverse of ₹85 per dollar", "keys": [ "1", "÷", "85", "=" ], "a": "0.0118", "note": "Calculator shows 0.0117647; round to 4 decimals." }
    },
    { "key": "Four currencies quoted per unit against USD: **GBP, EUR, AUD, NZD**."
    },
    { "p": "Rates between two non-quoted currencies are built via USD as a **cross rate**."
    }
   ]
  },
  {
   "t": "Strong vs weak rupee",
   "at": 481,
   "b": [
    { "sides": [ [ "More ₹ per dollar", "Weaker rupee", "Each rupee buys less. Exporters gain; importers pay more." ], [ "Fewer ₹ per dollar", "Stronger rupee", "Each rupee buys more. Importers gain; exporters get less." ] ]
    },
    { "p": "Moving from ₹85.20 to ₹85.65 per dollar means the rupee fell a little overnight."
    }
   ]
  },
  {
   "t": "OTC market and two floors",
   "at": 531,
   "b": [
    { "p": "Forex is **over-the-counter (OTC)**: screen-based, no building, open 24 hours on weekdays. Onshore India hours: **9 a.m. to 5 p.m.**"
    },
    { "head": [ "Category", "Details" ], "row": [ [ "Six players", "RBI, banks, companies, funds, brokers, individuals" ], [ "Interbank floor", "Wholesale deals between banks (USD mio = millions)" ], [ "Merchant floor", "Any customer deal = interbank rate + bank margin" ] ]
    },
    { "key": "OTC means no exchange in the middle, not your branch counter."
    }
   ]
  },
  {
   "t": "Five motives and arbitrage",
   "at": 598,
   "b": [
    { "p": "Five reasons to trade: trade, investment, **hedging** (protecting), **speculation** (betting), and **arbitrage** (locking a price gap)."
    },
    { "p": "Two centres: **simple** arbitrage. Three or more currencies: **compound** arbitrage."
    },
    { "calc": { "t": "Simple arbitrage profit on USD 10,000", "keys": [ "84.35", "−", "84.20", "=", "×", "10000", "=" ], "a": "₹1,500" }
    }
   ]
  },
  {
   "t": "Three types of forex risk",
   "at": 716,
   "b": [
    { "p": "Forex risk is loss from adverse exchange-rate moves on open positions."
    },
    { "head": [ "Type", "Where it hits" ], "row": [ [ "Transaction risk", "Cash loss on a contracted trade bill or loan" ], [ "Translation risk", "Accounting loss restating overseas books at period end" ], [ "Economic risk", "Long-term hit to future earning power and competitiveness" ] ]
    }
   ]
  },
  {
   "t": "Four value dates from FEDAI",
   "at": 891,
   "b": [
    { "p": "FEDAI sets the four **value dates** (settlement days):"
    },
    { "rungs": [ [ "Forward", "Beyond spot", "Counted from spot date, not deal date" ], [ "Spot (default)", "T + 2", "Second working day after deal" ], [ "Tom", "T + 1", "Next working day" ], [ "Cash / Ready", "T + 0", "Same day" ] ], "mid": 1
    },
    { "trap": "**Spot** does not mean today. A Monday spot deal settles **Wednesday**; Friday spot settles **Tuesday** (Saturday never counts)."
    }
   ]
  },
  {
   "t": "Holidays and forward dates",
   "at": 1044,
   "b": [
    { "p": "For a USD/INR deal, **both** India and the US must be open on settlement day. Ignore third-country holidays (like EU or Japan)."
    },
    { "sides": [ [ "Known ≥ 3 working days", "Go back", "Customer forward settles on the prior working day." ], [ "Sudden holiday", "Go forward", "Customer forward settles on the next working day." ] ]
    },
    { "trap": "On a USD/INR Thursday spot deal, skip a US Friday holiday, but **do not** skip a Japan Monday holiday."
    }
   ]
  },
  {
   "t": "Case: Friday Tom branch deal",
   "at": 1217,
   "b": [
    { "p": "Friday, **13 March 2026**. Importer books Tom USD 1,50,000 at ₹84.40. Subsidiary needs GBP 5,000 at ₹108.20."
    },
    { "steps": [ [ "Tom date", "Skip Sat/Sun: settles **Monday, 16 March 2026**." ], [ "USD cost", "1,50,000 × 84.40 = **₹1,26,60,000**." ], [ "Inverse quote", "1 ÷ 84.40 = **0.0118** USD per ₹1 (4 decimals)." ], [ "GBP cost", "5,000 × 108.20 = **₹5,41,000**." ] ]
    }
   ]
  },
  {
   "t": "What moves the rupee rate",
   "at": 1393,
   "b": [
    { "p": "More USD buyers weaken the rupee; more USD sellers strengthen it. Causes fall in three groups:"
    },
    { "head": [ "Group", "Examples" ], "row": [ [ "Fundamental", "BoP current/capital, rates, growth, fiscal, FDI" ], [ "Technical", "Govt controls, outflow limits, daily order balance" ], [ "Speculative", "Traders’ mood and rate expectations" ] ]
    },
    { "trap": "Higher inflation in India makes the rupee **weaker** (purchasing power parity): each rupee buys less."
    }
   ]
  },
  {
   "t": "Interest rate parity trap",
   "at": 1633,
   "b": [
    { "p": "The rate gap between two currencies comes from **RBI policy**, **money-market demand/supply**, and **global rates**."
    },
    { "key": "Higher ₹ rate lifts the rupee **today**, but puts it at a **forward discount**."
    },
    { "p": "Extra interest earned on ₹ is cancelled by a higher forward USD/₹ rate (e.g., ₹85 spot to ~₹87.50 for 3% gap)."
    },
    { "trap": "Under a direct quote, a forward discount is taken off **both** buying and selling rates, never just one."
    }
   ]
  },
  {
   "t": "India’s road to market rate",
   "at": 1785,
   "b": [
    { "head": [ "Year", "Step" ], "row": [ [ "Pre-1971", "Par value (fixed Bretton Woods)" ], [ "1971 / 1975", "Linked to GBP, then currency basket" ], [ "Jul 1991", "Official **devaluation** (~18%, 2 rounds)" ], [ "Mar 1992", "LERMS dual rate (40% RBI, 60% market)" ], [ "Mar 1993", "Unified **market-determined** rate" ], [ "Aug 1994", "Current account convertible (IMF Art VIII)" ] ]
    },
    { "p": "Today: **managed float**. RBI calms wild swings. **FBIL** (since July 2018) publishes the noon reference rate at ~1:30 p.m."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 2133,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A travellers cheque worded in rupees, paid out in dollars. Foreign exchange, and which pocket?", "A Friday deal for Tom. Which settlement day?", "Which currency is quoted as USD per unit: JPY, CHF, or AUD?", "A foreign subsidiary shows lower ₹ value at year-end with no cash flow. Which forex risk?", "On Fri 27 Mar 2026, Tom USD 2,00,000 at ₹83.50 (no holiday Mon). Date and ₹ amount?", "Was India’s 1991 cut a devaluation or a depreciation?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 2133,
   "b": [
    { "ask": [ "**Yes, Pocket 2.** Rupee paper paid out in foreign currency.", "**Monday.** Tom is T+1; skip Saturday and Sunday.", "**AUD.** With GBP, EUR, and NZD; JPY and CHF are per USD.", "**Translation risk.** Accounting restatement, not a cash flow.", "**Mon 30 Mar 2026; ₹1,67,00,000.** 2,00,000 × 83.50.", "**Devaluation.** An official cut under a fixed rate." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 2428,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "FEMA year & old law?", "1999 (replaced FERA 1973)" ], [ "Four indirect currencies?", "GBP, EUR, AUD, NZD" ], [ "Simple vs compound arbitrage?", "2 centres vs 3+ currencies" ], [ "Spot value date?", "T+2 (skip Sat, Sun, holidays)" ], [ "Forward holiday ≥3 days notice?", "Go back to prior day" ], [ "Higher inflation in India?", "Weaker rupee" ], [ "Higher ₹ interest rate?", "Spot stronger; forward discount" ], [ "Market rate since when?", "March 1993" ], [ "Reference rate publisher?", "FBIL (since July 2018)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## How to read the cue sheet
## Warm-up
[0] Eleven in the morning at your branch counter. A customer holds up yesterday's receipt and says, Yesterday you gave me dollars at eighty-five twenty, and today your board says eighty-five sixty-five. Who changed it, RBI?
[17] Today we open Module A itself, and that single counter question drives the whole class.
[24] By the end of this session, you will be able to explain how the rupee's rate is set, and name the exact day the money moves in any forex deal.
[32] And the exam asks about this. Questions on what moves exchange rates, and on these settlement days, came up in the June twenty twenty-three exam. Your exam follows the rules in force on the thirty-first of December twenty twenty-six, and that's what we teach.
[49] One quick ground rule before we begin: this class will feel smooth while you watch, and smooth now is not the same as recalled in May.
[58] So I'll stop and ask you questions. When I do, answer out loud, even in a whisper, and then I'll check you. Keep a notebook and pen near you too. This is a class, not a movie.
[73] Let's start with something you already know. At your branch, a customer buys dollars for his son's college fees abroad. He pays you rupees, and he gets dollars.
[83] That's foreign exchange, and you've done it many times. Today we look at what sits behind that simple deal.
## Opening
[89] Now go back to our eleven-o'clock counter customer holding yesterday's receipt.
[94] When he asks who changed the rate overnight, two officers give two opposite answers.
[100] One officer says RBI fixes the rupee rate every morning, and banks just follow it.
[106] Another officer says each bank decides its own rate, any rate it likes. Which side do you back before we go on?
[118] Keep your answer in mind. This whole class is the road to the right one, and we'll settle it at the end. To get there, we need four things: what foreign exchange is, where it's traded and at what price, when the money moves, and what pushes the rate.
## Chapter 1 · What foreign exchange is
[134] First of our four parts: what actually counts as foreign exchange? Try this puzzle. A bank in London writes a draft on an Indian bank, payable in rupees. Is that foreign exchange?
[150] It's natural to say no at first glance: it's in rupees, so how can it be foreign? Hold that thought; we'll test it in a moment.
[158] To test it, we need two terms that sound alike but mean different things: foreign currency, and foreign exchange.
[166] Both are defined in one law, FEMA, the Foreign Exchange Management Act of nineteen ninety-nine. It came into force in June two thousand. It replaced the older law, FERA, the Foreign Exchange Regulation Act of nineteen seventy-three. Regulation became management.
[184] FEMA defines foreign currency very simply: any currency other than Indian currency. The dollar, the euro, the yen, the dirham.
[193] And in FEMA, the word currency is wider than notes. It also covers cheques, drafts, travellers cheques, cards, and trade papers like letters of credit and bills. When the law says currency notes, it means only notes and coins.
[209] So a dollar note and a dollar cheque are both foreign currency. Think of foreign currency as the foreign money itself.
[217] Foreign exchange is wider. It is all of that foreign money, plus three more kinds of claims. Picture a coat: the money is the coat, and it has three pockets.
[228] Pocket one: money kept in a foreign currency. Deposits, credits and balances payable in dollars or any other foreign currency. Like an exporter's dollar account in your bank.
[239] Pocket two: a paper written in rupees, but paid out in a foreign currency. For example, a travellers cheque worded in rupees, but paid out in dollars abroad. The same goes for a draft, a letter of credit, which is a bank's promise to pay a seller, or a bill, which is a written demand for payment. The shape to remember: rupees on paper, foreign money when paid.
[262] Pocket three is the surprise. The same kinds of paper, drawn by someone outside India, but payable in rupees.
[270] Now come back to the puzzle. The London draft, payable in rupees. Is it foreign exchange?
[279] Yes. Pocket three. It says rupees on paper, but it was born abroad: someone outside India drew it. That's why the law counts it.
[288] So here is the difference in one line: foreign currency is the money, and foreign exchange is the money plus the three pockets.
[296] Give the pockets short names, so they stick. One: foreign-currency balances. Two: rupee paper, foreign pay. Three: drawn abroad, rupee pay.
[307] Let's test the three pockets. An Indian exporter's dollar deposit. Foreign exchange, and which pocket?
[316] Yes. Pocket one, a foreign-currency balance.
[320] Next, a rupee draft issued by a bank in Chennai, payable in Mumbai. Foreign exchange?
[329] No. It was drawn in India and is paid in India, in rupees. It fits none of the pockets. Compare it with the London draft: same rupees, but drawn abroad.
[339] And one on the statute. Under FEMA, is a dollar cheque foreign currency, or only the dollar note?
[348] Both. In FEMA, currency includes cheques, drafts and cards. The narrower words, currency notes, cover only notes and coins.
[358] That's the coat: the foreign money itself, and the three pockets stitched around it.
## Chapter 2 · The price, the market and its players
[365] Second part on the board: where is foreign exchange traded, and how is it priced? Price first. The exchange rate is simply the price of one currency in another. In India, we say so many rupees for one dollar.
[379] This way of quoting, the home currency's price for one unit of the foreign one, is called a direct quote. The other way round, dollars for one rupee, is called an indirect quote. India uses the direct quote. Direct and indirect quotes, along with inverse rates, have come up in December twenty twenty-four and again in December twenty twenty-six, so hold on to this one.
[404] To turn a direct quote into an indirect quote, also called the inverse exchange rate, divide one by the given rate. Try eighty-five rupees per dollar. On your calculator, press one, divide, eighty-five, equals: zero point zero one one seven six four seven, which rounds to zero point zero one one eight US dollars per rupee.
[427] Notice how recent papers test this: forex rates now often appear as typed answers with no options, up to four decimal places, so you cannot back-solve from choices. Keep your rounding sharp.
[441] One more exam favourite. Four currencies are quoted the other way round against the US dollar: the British pound, the euro, the Australian dollar and the New Zealand dollar. The market quotes US dollars for one pound, one euro, one Australian or one New Zealand dollar. Seen from Britain or Europe, that's foreign money for one unit of home money, so the exam calls these indirect quotes.
[466] And what if you need a rate between two currencies that aren't quoted against each other? Dealers build it through a third, common currency, usually the US dollar. That's called a cross rate, and we work full cross-rate sums in the cross-rates class ahead.
[481] Quick check on direction. If you need more rupees to buy one dollar, has the rupee become stronger, or weaker?
[491] Weaker. Each rupee buys less of a dollar. So our customer's rate, eighty-five sixty-five, up from eighty-five twenty, means the rupee fell a little overnight.
[501] Reason this next one out. An importer has to pay dollars. Does he want a strong rupee, or a weak one?
[511] Strong. A strong rupee means fewer rupees for each dollar he pays. An exporter who receives dollars likes a weaker rupee, because each dollar brings him more rupees. Same rate, opposite feelings.
[525] That's the price. Now, where is this price made? Not in a building like the stock exchange.
[531] The main foreign exchange market has no building at all. It's an over-the-counter market, OTC. Banks and dealers deal with each other directly, mostly on screens, with no exchange in the middle. Over the counter here does not mean your branch counter; it means no exchange stands between the two sides.
[553] And because it lives on screens, it follows the sun. The day starts in Sydney and Tokyo and ends in New York. So on weekdays, somewhere in the world, the market is always open.
[565] In India, normal hours for onshore FCY to INR deals, where FCY simply stands for foreign currency, are nine in the morning to five in the evening, Monday to Friday.
[577] For the exam, keep two short lists on the board: who trades here, and why. Who first. Six kinds of players: the central bank, RBI; banks; companies; investors and funds; brokers, who bring buyers and sellers together; and individuals, like your customer.
[598] And why do they come to this market? Some to pay for trade. Some to invest. Some to protect themselves from a rate change. Some to bet on one. And some to catch a price gap. These five reasons have short names: trade, investment, hedging, speculation and arbitrage.
[619] Two of them get mixed up. Hedging means protecting yourself from a rate change. Speculation means taking a risk on purpose, to profit from a rate change.
[629] Check these two motives. A company has to pay dollars in three months, and fixes its rate with the bank today. Hedging or speculation?
[642] Hedging. It's protecting itself from a rise in the dollar, not betting on one.
[646] The last motive is arbitrage: buying where something is cheap and selling where it is costly, at the same moment, to lock in a sure gain.
[656] Arbitrage comes in two kinds, named by how many centres or currencies are in the chain. Two, like buying dollars cheap in one city and selling them dear in another, is simple arbitrage. Three or more, like rupee to dollar to euro and back to rupee, is compound arbitrage. And because traders jump on every gap, prices in different centres stay close to each other.
[681] Let's work a quick simple-arbitrage profit on your calculator so the idea is concrete. Suppose a dealer buys US dollars ten thousand in one centre at eighty-four rupees twenty paise and sells them at the exact same moment in another centre at eighty-four rupees thirty-five paise. Press eighty-four point three five, minus, eighty-four point two zero, equals: zero point one five rupees gain per dollar. Now press multiply, ten thousand, equals: one thousand five hundred rupees of locked-in arbitrage profit.
[716] The risk behind all these deals has a formal name you should know: foreign exchange risk, or forex risk. It is the risk that a bank or customer suffers a loss from adverse exchange rate movements on open spot or forward foreign currency positions.
[733] In the exam, foreign exchange risk is also split into three types. Transaction risk is the cash-flow loss on an actual trade bill or loan payment already contracted in foreign currency. Translation risk is the accounting loss when a company restates its overseas branch or foreign-currency balance sheet into home currency at period end. And economic risk is the longer-term hit to future earning power when lasting exchange rate shifts weaken a firm's competitiveness.
[764] One last idea about the market. It has two floors. When banks deal with each other, that's the interbank market, the wholesale floor.
[772] When a bank deals with a customer, that's the merchant market. Merchant here means any customer, not only a trader. And the merchant rate is built on the interbank rate, with the bank's margin added.
[784] Try the market now. Rupee to dollar to euro and back to rupee, for a profit. Simple or compound arbitrage?
[795] Compound, because three currencies are involved. And this one: your branch sells dollars to a student. Interbank, or merchant market?
[806] Merchant. A bank dealing with a customer.
[809] One shorthand you'll meet in interbank questions: dealers and exam papers often write USD mio, MIO, which simply means US dollars in millions. Don't let it slow you down.
[822] Keep this link in view: your counter rate is the interbank rate, plus a margin. Exam sums on a counter rate built from the interbank rate and margin came up in December twenty twenty-five and June twenty twenty-six. We'll use it to answer our customer.
## Chapter 3 · When the money moves
[841] So far we have what foreign exchange is, its price, and where it's traded. Third on the board is the question every exporter asks: when does the money actually move?
[856] Here's a branch story. It's Friday afternoon. An exporter sells you his dollars at today's normal market rate, what dealers call a spot deal. We'll see exactly what spot means in a minute.
[868] He asks, When will the rupees reach my account? I pay salaries on Monday. Monday, or Tuesday? Pick one now.
[880] By the end of this chapter, you'll know. To answer him, you need four words: cash, tom, spot and forward. Each one names the day the money moves.
[891] That day has a name: the value date. It's the day the money actually changes hands, the settlement day.
[899] The four value dates come from FEDAI, the Foreign Exchange Dealers' Association of India, the banks' own body that frames the rules for forex dealing. Cash, also called ready, settles the same day.
[913] Tom, short for tomorrow, settles the next working day.
[917] Spot settles on the second working day after the deal.
[921] So, a deal on Monday. Spot is which day?
[927] Wednesday. Monday is the deal day. Tuesday is working day one. Wednesday is working day two.
[935] Notice what that means. Officers often assume spot means on the spot, so today. It doesn't. A spot deal done on Monday settles on Wednesday. Spot is not on the spot. The same-day deal is the one called cash.
[951] Spot is also the normal deal of the market. So when a dealer gives you a rate without saying more, it's a spot rate.
[959] And forward is any date beyond spot. A forward deal fixes its price today, called the forward rate, for money that moves on that later date. The date is counted from the spot date, not from today. So for a Monday deal, spot is Wednesday, and a one-month forward falls one month after that Wednesday.
[979] If you want these in your notebook, pause the video and jot them down with the shorthand the exam uses. Cash, also called ready, same day, or T plus zero. Tom, next working day, or T plus one. Spot, second working day, or T plus two. Forward, beyond spot.
[1003] Now, the word working. Count with me. A deal on Friday, spot. Saturday doesn't count. Sunday doesn't count. Monday is working day one. Tuesday is working day two.
[1016] Why not Saturday? In India, the forex market itself does not work on Saturday. So when you count working days for a value date, skip Saturday, always.
[1027] Back to our exporter's spot deal on Friday. Do his rupees arrive on Monday, or Tuesday?
[1036] Tuesday, the second working day. If he needs the rupees sooner, he can ask for a cash deal, value today, instead of spot.
[1044] Holidays are skipped too, just like weekends. A Monday deal, with Wednesday a holiday, settles on Thursday.
[1051] Watch two holiday traps on real dates. First, for a two-currency deal like US dollar against rupee, both countries, India and the United States, must be open on the settlement day. Suppose a bank does a Tom deal on Thursday, fourth of May. Friday, fifth of May is a holiday in India; sixth and seventh are the weekend; and Monday, eighth of May is a holiday in the United States. Settlement rolls past every closed day and lands on Tuesday, ninth of May.
[1082] Second, watch for an irrelevant third-country holiday planted as a distractor. Suppose a dollar-rupee spot deal is struck on Wednesday, first of February. Friday, third of February is a US holiday, Saturday and Sunday are the weekend, and Monday, sixth of February is a European Union holiday. Ignore the European holiday completely: it does not touch a dollar-rupee deal. Thursday is working day one, Friday and the weekend are skipped, and Monday, sixth of February is working day two, the settlement date.
[1116] Now you count. A deal on Thursday, spot. Friday is working day one. Which day is working day two?
[1126] Monday. Saturday and Sunday don't count.
[1129] Dates are where marks slip. Value-date questions like this have come up in June twenty twenty-three, July twenty twenty-four, December twenty twenty-four, and again in June twenty twenty-six. Try a harder one: a deal on Wednesday, spot, and Thursday is a holiday. Which day?
[1154] Monday. The Thursday holiday doesn't count, so Friday is day one. Saturday and Sunday don't count either. Monday is day two.
[1162] Spot simply steps past a holiday. But a customer's forward contract has a fixed delivery date, so when that date lands on a holiday, one rule decides it. Forwards get their own class later, but this rule belongs with the dates. If the holiday was known at least three working days before the delivery date, there was time to plan, so delivery moves to the working day before.
[1186] If the holiday is declared suddenly, there's no time to settle early, so delivery moves to the next working day. So: known three working days ahead or more, go back. Sudden, go forward.
[1199] Apply it. A customer's forward contract falls due on a holiday announced a month ago. Deliver before, or after?
[1210] Before. It was known early, so go back. If it had been declared suddenly, the next working day.
[1217] Before we leave value dates, work one short branch case in today's exam style on a basic calculator. Picture Friday, thirteenth of March twenty twenty-six at your branch. An importer books a Tom deal to buy US dollars one lakh fifty thousand at eighty-four rupees forty paise per dollar; Monday is an ordinary working day in both Mumbai and New York. Later that morning, a corporate client asks you two quick things: first, the inverse quote, how many US dollars one rupee buys at eighty-four point four zero, to four decimal places with no options; and second, how many rupees its subsidiary needs to pay five thousand British pounds at one hundred and eight rupees twenty paise per pound.
[1261] Step one: on which date does the importer's Tom deal settle? Watch the weekend.
[1271] Monday, sixteenth of March twenty twenty-six. Tom is T plus one, the next working day, and Saturday and Sunday do not count.
[1280] Step two: how many rupees must the importer pay for US dollars one lakh fifty thousand at eighty-four point four zero? Press one five zero zero zero zero, multiply, eight four point four zero, equals.
[1303] One crore twenty-six lakh sixty thousand rupees. Always check whether the exam asks for the answer in rupees, lakhs, or crores.
[1313] Step three, no-options typed answer: what is the inverse quote for eighty-four point four zero rupees per dollar, to four decimal places? Press one, divide, eight four point four zero, equals.
[1334] Zero point zero one one eight US dollars per rupee. The calculator shows zero point zero one one eight four eight, which rounds cleanly to zero point zero one one eight.
[1345] Step four: how many rupees does the subsidiary need for five thousand British pounds at one hundred and eight rupees twenty paise per pound? Press five zero zero zero, multiply, one zero eight point two zero, equals.
[1367] Five lakh forty-one thousand rupees. Simple direct conversion: units of foreign currency multiplied by the direct rupee rate.
[1376] Keep this rule for value dates: cash is today, tom is next, spot is working day two, and forward counts from spot. And for a customer's forward on a holiday: known early, go back; sudden, go forward.
## Chapter 4 · Why rates move
[1393] So the money moves on fixed days. Now the fourth part, and our customer's real complaint: why the rate itself moves from day to day.
[1402] Think of a see-saw. On one side sit the people who want dollars. Importers paying bills. Students paying fees. Investors taking money out of India.
[1412] On the other side sit the people who have dollars to sell. Exporters. Families receiving money from relatives abroad. Investors bringing money into India.
[1422] When more people want to buy dollars than sell them, the buyers outweigh the sellers. So the price of a dollar goes up, and the rupee weakens.
[1432] When dollars pour in and the sellers outweigh the buyers, the price of a dollar comes down, and the rupee strengthens. That's the whole engine. One limit: the see-saw shows which way the rate moves, not how far.
[1446] So what tips the see-saw? We sort the causes into three groups: fundamental, technical and speculative. A simple way to hold them: the economy, the market's plumbing, and the mood.
[1459] The first group, the economy, needs one term you met in JAIIB. The balance of payments is India's account book with the world. Its current account holds trade, services, income and money sent home.
[1473] Its capital account holds investment and loans, in and out. And no, this current account is not the one at your branch. No cheque book comes with it.
[1483] Now the economy factors. A big current account deficit means India spends more dollars abroad than it earns. More people want dollars, so the rupee weakens.
[1494] Higher interest rates in India pull foreign money in, and that strengthens the rupee. So do strong growth, sound government finances, foreign investment and political stability. Their opposites weaken it.
[1507] The second group, technical, is the market's plumbing. Government controls on the market, and limits on how much money may move in and out of the country, belong here, because they change the pipes the money flows through, not what India earns or spends. So does the day's balance of buyers and sellers: on a quiet day with few sellers, one big order can move the rate more than usual.
[1530] The third group, speculative, is the mood: what traders expect. If they expect the dollar to rise, they buy it now, and their buying makes it rise.
[1540] Now the classic trap. If prices in India rise faster than in the US, meaning India's inflation is higher, does the rupee get stronger or weaker?
[1553] Weaker. If the same basket of goods gets dearer faster in India than in the US, each rupee buys less. So over time, the rupee is worth less against the dollar.
[1564] That idea has a name: purchasing power parity. Today you only need the idea.
[1571] Put the see-saw to work. Which of these strengthens the rupee: a bigger current account deficit, higher inflation in India than in the US, or more foreign investment coming in?
[1587] More foreign investment coming in. The other two weaken it. If you picked inflation, go back to the baskets: each rupee buys less.
[1596] Try a curveball. Which of these does not move the rupee-dollar rate: India's inflation, US interest rates, or Japan's rainfall?
[1608] Japan's rainfall. India's inflation and US rates both move it, because the rupee-dollar rate compares the two countries.
[1616] And one on the three groups. A government limit on how much money can flow out of the country. Fundamental, technical, or speculative?
[1628] Technical. It's a rule on the market's plumbing, not a change in the economy or the traders' mood.
[1633] We've seen what moves today's rate. One last thing: interest rates also set the price for a later date, the forward rate we met with the value dates. The short version first: the extra interest one currency pays is taken back in its forward rate. Now with round numbers. Today, eighty-five rupees a dollar. Rupee deposits pay seven percent a year, dollar deposits four.
[1657] Now a dealer tries three steps. One: change dollars into rupees today. Two: earn seven percent instead of four for a year. Three: change back into dollars at a forward rate he books today. If that forward rate were also eighty-five, he would keep three percent extra, with no risk at all.
[1677] Markets don't leave free money lying around. So the one-year forward rate settles higher, at more rupees for each dollar: roughly three percent above eighty-five, about eighty-seven and a half. That wipes out the extra three percent.
[1691] Eighty-seven and a half is a bigger number than eighty-five, so is the rupee at a premium? Careful. More rupees for the same dollar means each rupee is worth less later. So the rupee, the currency with the higher interest rate, is at a forward discount. The dollar, which now fetches more rupees, is at a forward premium. That rule is called interest rate parity. The full method and the sums come in the class on forward rates.
[1718] So does a higher rupee interest rate make the rupee stronger, or weaker? Think before I answer.
[1728] It depends on the question. Today's rate: stronger, because the higher rate pulls money in. The price fixed for a later date: a discount, to cancel the extra interest. Both are true.
[1741] And what determines that interest rate differential in the first place? In the exam, remember it is driven by all three of these: RBI's policy rates, domestic market demand and supply conditions, and prevailing global interest rates.
[1757] One more rule that catches officers out on forward quotes: under a direct quotation, when the forward foreign currency is at a discount, that discount is deducted from both the buying rate and the selling rate, never from just one side.
[1772] Hold the see-saw in one line: more rupees per dollar means a weaker rupee; a higher interest rate lifts that currency today, and puts that same currency at a forward discount.
## Chapter 5 · Who sets the rate in India?
[1785] Now we have everything we need to answer our customer's real question: who sets the rate in India? To answer it, we first need the three kinds of systems a country can choose.
[1796] A fixed rate is set officially, and the central bank holds it there. A floating rate is set by the market alone.
[1803] And a managed float is in between. The market sets the rate, and the central bank smooths it, with no fixed target. Keep that one in mind: it's where India is today.
[1814] Two words to keep apart. When a fixed rate is officially cut, that's a devaluation. When a floating rate falls in the market, that's a depreciation. And a market rise is an appreciation.
[1827] Now India's road to a market rate. It comes in two stretches: the controlled years, up to nineteen ninety-one, and then four quick reform steps. The controlled years first. After the Second World War, India had a par value system, a fixed official rate. It was part of the Bretton Woods system, a world agreement under which currencies were fixed against the dollar.
[1850] When that system broke down in nineteen seventy-one, the rupee was linked to the pound sterling.
[1855] And from September nineteen seventy-five, it was pegged to a basket of currencies, so that no single currency could pull it around. That ends the controlled years.
[1865] The reform steps begin with a storm. Step one, nineteen ninety-one. India ran short of dollars, and in July the rupee was devalued in two rounds, about eighteen percent in all.
[1878] So was the nineteen ninety-one cut a devaluation, or a depreciation?
[1885] Devaluation, because it was an official cut. A depreciation is a fall in the market.
[1891] Step two. March nineteen ninety-two, LERMS, the Liberalised Exchange Rate Management System. It was a dual rate. Anyone earning foreign exchange, like an exporter, had to sell forty percent of it at an official rate set by RBI. The other sixty percent was converted at the market rate. That was then. Today, RBI sets no official rate.
[1916] Step three. March nineteen ninety-three. The two rates were unified into one. From then on, the rupee's rate is market determined.
[1925] And step four, the next year, is a different kind of freedom. In August nineteen ninety-four, the rupee became convertible on the current account. India accepted Article Eight of the IMF, the International Monetary Fund: a promise to let everyday foreign payments, like trade, travel and money sent home, flow freely.
[1947] Convertible on the current account means you can change rupees into dollars for trade, services or travel without special permission. A few of those items are still banned, a few need approval, and a few have a cap; you'll meet that list in the class on remittances. Capital moves, like investing abroad, are a separate matter, with their own limits.
[1968] If you want the road in your notebook, pause the video and jot it down. Controlled years: par value, nineteen seventy-one sterling, seventy-five basket. Reform steps: ninety-one devaluation, ninety-two dual rate, forty and sixty, ninety-three unified, ninety-four current account convertible.
[1993] Here's the date papers come back to: since when has the rupee's rate been market determined?
[2001] March nineteen ninety-three. Not ninety-one, that was the devaluation. Not ninety-two, that was the dual rate.
[2009] So what does RBI do today? It doesn't fix the rate. In RBI's own words, it acts to keep the market orderly and to contain excessive volatility, which means sudden, wild swings. That's the managed float we met a minute ago.
[2025] When the swings get jerky, RBI sells dollars from its reserves, the dollars it keeps for the country, or buys dollars into them. The see-saw still moves. RBI only calms the wild swings.
[2038] So is there no official rate at all? There is a reference rate, published every working afternoon. Until July twenty eighteen, RBI published it. Since then, it comes from FBIL, Financial Benchmarks India.
[2054] FBIL builds the dollar rate from real deals done in the market around noon, in a random fifteen-minute slice between half past eleven and half past twelve. It publishes the rate at about half past one.
[2066] It's only a benchmark, used for things like converting figures in reports. RBI doesn't force it on your deal, and your counter rate needn't match it.
[2075] Now return to our eleven-o'clock question. Does RBI fix the rate every morning, or does each bank set any rate it likes?
[2087] Neither. RBI doesn't fix it: the rate moves with the market every day. And a bank can't pick any rate it likes either: the rate on its board has to start from the interbank market rate, and the bank only adds its margin.
[2101] Now you take the counter. Your customer asks, Who changed it, RBI? Answer him out loud, in one line.
[2114] Something like this: The market rate has moved since yesterday, sir. RBI only calms wild swings. Our board is the interbank rate, plus our margin.
[2123] In one sentence: India's rate has been market determined since nineteen ninety-three, and RBI steadies it; it doesn't fix it.
## Mixed practice
[2133] Now let's put it to work: five mixed questions first. Answer each before I do. One: a travellers cheque worded in rupees, but paid out in dollars. Foreign exchange, and which pocket?
[2149] Yes. Pocket two: rupee paper, foreign pay. Two: a deal on Friday, tom. Which day?
[2159] Monday. Tom is the next working day, and Saturday and Sunday don't count. Three: LERMS, the dual rate. Which year?
[2172] Nineteen ninety-two. Unified a year later, in ninety-three. Four: a sudden jump in traders' expectations that the dollar will rise. Fundamental, technical, or speculative factor?
[2186] Speculative, the mood. Five, the trap: rupee interest rates are higher than dollar rates. Is the rupee at a forward premium, or a forward discount? And does that higher rate lift the rupee today?
[2203] A forward discount, because the rupee already pays more interest. And yes, today it lifts the rupee, by pulling money in: two different questions. Count your score. Four or five, you're doing well; fewer, replay the part you missed tonight. Next, a quick past-exam round: six questions in recent shapes, statement checks, a negative question, and a typed numerical with no options.
[2228] Past-exam question one, a statement check. Which of these move the gap between two countries' interest rates? Statement one: RBI's policy rates. Statement two: demand and supply in the money market. Statement three: interest rates around the world. Only one and two, or all three?
[2253] All three. Each one moves either domestic or foreign interest rates and therefore shifts the gap between them.
[2260] Question two, watch the word not. Which of these statements is not true about exchange rate quotations? One: India uses the direct quotation method. Two: when the forward dollar is at a discount, you take it off the buying rate but not the selling rate. Three: a higher rupee-per-dollar rate means a weaker rupee.
[2286] Statement two is not true. Under a direct quote, a forward discount is deducted from both the buying rate and the selling rate.
[2294] Question three. On world markets, which is quoted as US dollars per one unit: the Japanese yen, the Swiss franc, or the Australian dollar?
[2307] The Australian dollar. It's one of the four, with the pound, the euro and the New Zealand dollar. The yen and the franc are quoted per dollar.
[2316] Question four, holiday trap. A dollar-rupee spot deal is struck on a Thursday. Friday is a holiday in the United States only, and the following Monday is a holiday in Japan. Pause the video if you need a moment: what is the settlement day?
[2339] Tuesday. Friday is skipped because the dollar's home is closed, Saturday and Sunday are the weekend, Monday is working day one because Japan has nothing to do with a dollar-rupee deal, and Tuesday is working day two.
[2353] Question five. An Indian company's foreign subsidiary shows a lower rupee value on its year-end consolidated balance sheet solely because the foreign currency weakened before closing day, with no actual cash flow. Is that transaction risk, translation risk, or economic risk?
[2374] Translation risk, because it arises from restating foreign-currency accounts into home-currency books rather than settling a cash payment.
[2382] Question six, typed numerical with no options. On Friday, twenty-seventh of March twenty twenty-six, a bank enters a Tom deal for US dollars two lakh at eighty-three rupees fifty paise per dollar, with no public holiday on Monday. Pause if you like, and work out the settlement date and the exact rupee amount.
[2414] Settlement date is Monday, thirtieth of March twenty twenty-six, skipping the weekend; and two lakh multiplied by eighty-three point five zero equals one crore sixty-seven lakh rupees.
## The map, from memory
[2428] Now the map. This time you fill it first. Five branches: our four things, and the answer to our customer. Say each one out loud before I draw it. Branch one: what is foreign exchange?
[2444] The money, plus three pockets. Branch two: what is its price, and where is it traded?
[2454] Rupees per dollar, a direct quote; more rupees means a weaker rupee. An over-the-counter market with no building, six players, and two floors, interbank and merchant. Branch three: the value dates?
[2471] Cash, tom, spot, forward. Spot is the second working day. And a customer's forward on a holiday: known three working days early, go back; sudden, go forward. Branch four: what moves the rate?
[2489] One see-saw, three groups of causes, and two traps: inflation, and the forward discount. Branch five: who sets India's rate?
[2502] The market, since March nineteen ninety-three, and the rupee convertible on the current account since ninety-four. RBI steadies, it doesn't fix. FBIL publishes the reference rate. That's the full picture.
## Close
[2516] So now you can define foreign exchange under FEMA, with its three pockets. You can name the value date of any deal. And you can say which factors push the rupee, and in which direction.
[2528] You can also explain India's road to a market rate, and what RBI and FBIL do. The sums on these ideas come in the forex sums classes ahead.
[2537] Small homework: without looking back at this video, sketch all five branches on paper on your own. Two minutes, that's all.
[2545] And next class, we walk up to the counter itself. One question there trips people up: at a forex counter, the rate on the board, is it the bank buying, or the bank selling?
[2559] That closes our first class of Module A. Rest up tonight, and come back fresh for the counter rates.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
