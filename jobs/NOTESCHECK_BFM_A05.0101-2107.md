# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A05 · 2027-01-01 21:07 IST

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
 "id": "A05",
 "title": "Forward rates, options and usance bills",
 "line": "Date forwards, price points, pick option dates, buy usance bills.",
 "video": "Xwj_-u08HjY",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Pricing money that moves later", "arms": [ [ "Value dates", [ "Spot: second working day", "Forwards count from spot", "Known back, sudden forward" ] ], [ "Swap points", [ "Small then big: add", "Big then small: cut", "Reflects the interest gap" ] ], [ "Option period", [ "One month at most", "Customer picks the day", "Bank picks best date" ] ], [ "Usance bills", [ "Usance plus transit days", "Round in bank’s favour", "Then apply bill margin" ] ] ] }
    }
   ]
  },
  {
   "t": "Value dates and spot",
   "at": 47,
   "b": [
    { "p": "Every deal has a deal date and a **value date** (when money moves)."
    },
    { "rungs": [ [ "Forward", "After spot", "Counts from spot" ], [ "Spot", "Day 2", "Second working day" ], [ "Tom", "Day 1", "Next working day" ], [ "Cash / ready", "Day 0", "Same day" ] ]
    },
    { "p": "Deal Thu 3 Dec: Saturday is closed, so spot is **Mon 7 Dec**."
    },
    { "trap": "Counting a European holiday on USD/INR. Only India and US holidays count."
    }
   ]
  },
  {
   "t": "Holiday rules on delivery",
   "at": 112,
   "b": [
    { "p": "A one-month forward from Monday 7 Dec falls on **7 Jan**."
    },
    { "sides": [ [ "≥ 3 working days ahead", "Known holiday", "Pulls delivery **back** to the working day before." ], [ "No advance notice", "Sudden holiday", "Pushes delivery **forward** to the next working day." ] ]
    },
    { "key": "Known pulls back, sudden pushes forward."
    },
    { "p": "This applies to a fixed delivery date and the last day of an option period."
    }
   ]
  },
  {
   "t": "Forward vs currency future",
   "at": 152,
   "b": [
    { "sides": [ [ "Over the counter (OTC)", "Bank forward", "Any amount and any date, agreed directly with the bank." ], [ "On an exchange", "Currency future", "Standard terms. Deposit topped up daily. Clearing corporation guarantees deals." ] ]
    },
    { "key": "Forwards are custom bank deals. Futures are standard exchange deals."
    }
   ]
  },
  {
   "t": "Premium, discount and points",
   "at": 222,
   "b": [
    { "p": "Forward rate = spot plus or minus **points** (also called swap points)."
    },
    { "sides": [ [ "Small then big", "Premium: add", "Dollar costs more later. Example: 0.36 / 0.39." ], [ "Big then small", "Discount: cut", "Dollar costs less later. Example: 0.24 / 0.20." ] ]
    },
    { "trap": "Reading **28 / 32** as 28 and 32 paise on a four-decimal quote like 83.2500. Match decimals: 0.0028 and 0.0032."
    }
   ]
  },
  {
   "t": "Price forwards from points",
   "at": 303,
   "b": [
    { "p": "Spot 85.60 / 85.62. Two-month points 0.36 / 0.39 (small then big, so add)."
    },
    { "calc": { "t": "Two-month forward bid", "keys": [ "85.60", "+", "0.36", "=" ], "a": "85.96" }
    },
    { "calc": { "t": "Two-month forward ask", "keys": [ "85.62", "+", "0.39", "=" ], "a": "86.01" }
    },
    { "trap": "Using a **cash-to-spot** line for forwards. Ignore it. With a flat margin, cut it from bid (export) or add to ask (import)."
    }
   ]
  },
  {
   "t": "Why the dollar costs more",
   "at": 377,
   "b": [
    { "p": "Not a rupee-fall guess. The **interest rate gap** drives the premium. Forward = spot × rupee growth ÷ dollar growth."
    },
    { "calc": { "t": "3m forward: spot 85.60, INR 6.5%, USD 4.5%", "keys": [ "85.60", "×", "1.01625", "÷", "1.01125", "=" ], "a": "86.0232", "note": "Quarter year: 6.5 ÷ 4 = 1.625%; 4.5 ÷ 4 = 1.125%." }
    },
    { "key": "The higher-interest currency trades at a forward discount."
    }
   ]
  },
  {
   "t": "Annualised premium and parity",
   "at": 499,
   "b": [
    { "calc": { "t": "Annualised premium % (3m)", "keys": [ "86.0232", "−", "85.60", "÷", "85.60", "×", "4", "×", "100", "=" ], "a": "1.98%" }
    },
    { "calc": { "t": "Reverse: 83.50, 2.4% p.a., 2 months", "keys": [ "83.50", "×", "1.004", "=" ], "a": "83.8340", "note": "2.4 ÷ 12 × 2 = 0.4%." }
    },
    { "p": "Saudi riyal at higher rate than rupee trades at a **discount**. Parity holds fully only if both currencies are freely convertible."
    }
   ]
  },
  {
   "t": "Option period: bank’s best",
   "at": 692,
   "b": [
    { "p": "Window is **at most one month**. First and last dates are stated. Customer picks the delivery day (except non-deliverable derivatives)."
    },
    { "head": [ "Bank side and rate", "Date bank picks", "Why" ], "row": [ [ "Sells at premium", "Last date", "Highest rupee rate" ], [ "Buys at premium", "First date", "Lowest rupee rate" ], [ "Buys at discount", "Last date", "Biggest cut, lowest rate" ], [ "Sells at discount", "First date", "Smaller cut, higher rate" ] ]
    },
    { "trap": "Using the **mid-point** of the window. The bank always prices at the date that favours itself."
    }
   ]
  },
  {
   "t": "Option period sums",
   "at": 754,
   "b": [
    { "p": "Importer buys **50,000 dollars**, second month. Premium, so bank picks last date (86.01)."
    },
    { "calc": { "t": "TT selling (0.12% margin)", "keys": [ "86.01", "×", "1.0012", "=" ], "a": "86.1132", "note": "Rounded to 4 decimals: × 50,000 = ₹43,05,660." }
    },
    { "p": "Exporter sells, third month. 2m bid 85.96, 3m bid 86.14, TT buying 0.08%. Bank picks **2m bid**."
    },
    { "calc": { "t": "Exporter’s rate", "keys": [ "85.96", "×", "0.9992", "=" ], "a": "85.8912" }
    }
   ]
  },
  {
   "t": "Usance bills and transit",
   "at": 969,
   "b": [
    { "p": "Wait = usance + **normal transit period** (FEDAI, Foreign Exchange Dealers’ Association of India)."
    },
    { "head": [ "Bill type", "Transit" ], "row": [ [ "Foreign currency, no LC", "25 days" ], [ "Rupee bill, no LC", "20 days" ], [ "Rupee bill under LC", "3, 7 or 20 days" ], [ "Exports, UN guidelines", "Max 120 days" ] ]
    },
    { "p": "Premium buy: round **down** to completed months. Discount buy: round **up**. Fixed due date: no transit added."
    },
    { "p": "Quarter-paisa rounding: 68.4871 → **68.4875**."
    }
   ]
  },
  {
   "t": "Full case: Tiruppur firm",
   "at": 1128,
   "b": [
    { "p": "Spot 84.0000 / 84.0400. 6m rates: INR 6%, USD 2%. Points: 2m 0.32 / 0.36, 3m 0.48 / 0.52. Bill buy 0.15%, TT sell 0.10%."
    },
    { "steps": [ [ "6m parity", "84.00 × 1.03 ÷ 1.01 = 85.6634 (prem ₹1.6634)" ], [ "Wait (60d sight, no LC)", "60 + 25 = 85 days → 2m bid (premium)" ], [ "30,000 dollar bill", "84.32 × 0.9985 = 84.1935 → **₹25,25,805**" ], [ "10,000 dollar 3m sell", "84.56 × 1.001 = 84.6446 → **₹8,46,446**" ] ]
    },
    { "key": "Usance plus transit, rounded in bank’s favour, then margin."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1402,
   "b": [
    { "p": "Work all six on paper before checking the next page."
    },
    { "ask": [ "Spot 84.1200 / 84.1600, 1m swap points 35 / 30. What is the 1m forward selling rate?", "True or false: a known holiday moves delivery to the next working day.", "Spot 90.00, 3m forward 90.67. Annualised forward premium %?", "Spot 82.50 / 82.52, cash-to-spot 4 / 6, 3m points 45 / 50, flat margin 5 paise. Export rate?", "FCY bill, no LC, 30 days sight at a premium. Which month’s bid?", "Bank sells at a discount in an option period. First date or last?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1402,
   "b": [
    { "ask": [ "**84.1570.** Falling points = discount; 30 is 0.0030 off the ask.", "**False.** Known pulls back; only a sudden holiday pushes forward.", "**2.98%.** (90.67 − 90) ÷ 90 × 4 × 100 = 2.9778%.", "**82.90.** Ignore cash-to-spot; 82.50 + 0.45 − 0.05.", "**1 month.** 30 + 25 = 55 days; round down at a premium.", "**First date.** Smaller discount leaves a higher selling rate." ]
    },
    { "p": "Missed one? Return to that single page."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1671,
   "b": [
    { "p": "Cover the right side. Say each answer, then check."
    },
    { "gaps": [ [ "Spot value date?", "Second working day after deal" ], [ "Forwards count from?", "Spot date, not deal date" ], [ "Known vs sudden holiday?", "Known back, sudden forward" ], [ "Small then big points?", "Premium: add to spot" ], [ "Higher-interest currency?", "Trades at a forward discount" ], [ "Max option period?", "One month at most" ], [ "Option period rate?", "Bank’s best date" ], [ "FCY bill no LC transit?", "25 days" ], [ "Fixed due date bill?", "No transit added" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture an importer in Coimbatore sitting across your desk. He owes a US supplier fifty thousand dollars in about two months, the exact day isn't fixed yet, and the morning paper says the rupee may fall.
[14] Today we look at forward rates, rates for money that moves later. That also answers the question from last class, why the dollar is dearer three months from now. Forex sums came up in all seven exam cycles we studied.
[28] Keep that Coimbatore importer on the board.
[31] Put yourself in his chair. Would you wait and hope, or fix the rate with the bank today?
[41] Hold that thought. By the end of this class, you'll quote him the exact forward rate.
## Chapter 1 · Value dates
[47] Every forex deal has two dates. The day you agree it, and the day the money moves. That second day is the value date.
[55] Cash, or ready, means the money moves the same day. Value next day, or tom, means the next working day.
[64] And spot means the second working day after the deal. That's the market's normal date.
[69] Quick check on the calendar. A deal is struck on Thursday, the third of December. When is spot? Remember, Saturday is not a forex working day.
[84] Monday, the seventh. Friday is day one, the weekend is skipped, Monday is day two. A holiday in between is skipped the same way.
[92] Watch how the exam tests this: a holiday in India, a weekend, and a holiday in the United States can chain together and push settlement several days ahead. And if the question mentions a European holiday on a dollar-rupee deal, ignore it, because only the two currencies' own holidays count.
[112] Anything later than spot is a forward. And a forward's months are counted from the spot date, not the deal date.
[119] So a one-month forward from that Thursday's deal falls on the seventh of January.
[125] What if that delivery day is a holiday? Put this line on the board: known pulls back, sudden pushes forward. A known holiday, known at least three working days ahead, pulls delivery back to the working day before. A sudden holiday pushes it forward, to the next working day.
[143] That same known-versus-sudden holiday rule applies both to a fixed delivery date and to the last date of an option period.
[152] A forward with a bank is OTC, over the counter. Any amount, any date.
[157] A currency future is standard, traded on an exchange. You keep a deposit there, topped up daily. The clearing corporation guarantees every deal.
[167] Let's check the date rules before we price anything. First, spot is which day after the deal?
[176] The second working day. Second, a known holiday lands on the delivery date. Earlier day or later day?
[187] Earlier, the working day before, because known pulls back, sudden pushes forward. Third, watch the starting point. A one-month forward is counted from which date?
[203] From spot. Read the board back: spot is two working days, forwards count from spot, and known pulls back, sudden pushes forward.
## Chapter 2 · Premium and discount
[212] Now, where forwards are bought. A forward with a bank: exchange or over the counter?
[222] Over the counter. Now, the price. A forward rate is the spot rate, plus or minus some points. Here, points are just rupees. Zero point three six is thirty-six paise.
[234] If the dollar costs more later, it's at a premium. You add. If it costs less later, it's at a discount. You take away.
[243] How do you tell from the dealing screen? Look at the two point figures, and keep this rule on the board: small then big, add the premium; big then small, cut the discount.
[255] Watch a common trap on the screen: the exam often drops the words premium and discount and prints raw two-way points like twenty-eight, thirty-two. Always match the decimal places of the spot quote. If spot is quoted to four decimals, say eighty-three point two five zero zero, eighty-three point three three zero zero, then twenty-eight, thirty-two sits in the fourth decimal place: zero point zero zero two eight and zero point zero zero three two, not twenty-eight paise. Add them and you get eighty-three point two five two eight and eighty-three point three three three two. Only when spot is quoted to two decimals, like eighty-two point five zero, eighty-two point five two, do points like forty-five, fifty mean forty-five and fifty paise.
[303] Press along. Spot eighty-five point six zero, eighty-five point six two. Two-month points, zero point three six, zero point three nine.
[312] Small then big, so add. Bid: eighty-five point six, plus point three six, equals eighty-five point nine six. Ask: eighty-five point six two, plus point three nine, equals.
[331] Eighty-six point zero one.
[333] Forward rates from spot plus or minus points, often inside a multi-tenor table, came up in December twenty twenty-three, July and December twenty twenty-four, and both June and December twenty twenty-five. Watch two traps in a table like that. First, if the table also lists a cash-to-spot line, ignore it for a forward, because forwards count from spot. Second, a margin can be a flat paise figure instead of a percentage, say five paise. For an export, the bank buys low, so take spot bid plus bid premium minus five paise; for an import, the bank sells high, so take spot ask plus ask premium plus five paise.
[377] Now last class's question. Why is the dollar dearer later? The popular answer: the market expects the rupee to fall.
[389] Not quite. The premium comes from interest rates. Rupee deposits pay more than dollar deposits. The forward rate evens that out.
[398] Say you borrow dollars at four and a half percent. Change them to rupees, and earn six and a half.
[404] Change back at the same rate, and that's two percent free. The premium closes that door. Buying dollars back costs more, and eats the two percent.
[413] Let's see it. Spot eighty-five point six zero. Rupee interest six and a half percent, dollar four and a half. Three months.
[422] Three months is a quarter year. A quarter of six and a half percent is one point six two five percent. So one rupee grows to one point zero one six two five.
[433] A quarter of four and a half is one point one two five percent. One dollar grows to one point zero one one two five.
[441] Forward equals spot, times the rupee growth, divided by the dollar growth.
[446] Eighty-five point six, times one point zero one six two five, divided by one point zero one one two five, equals.
[463] Eighty-six point zero two three two.
[466] Now the same habit for six months. Exam tables give per-annum rates, so scale both by the months over twelve. Spot eighty-five point eight five, India six percent a year, the US two percent: for six months that's three percent and one percent. Eighty-five point eight five, times one point zero three, divided by one point zero one, equals eighty-seven point five five.
[491] Dollar at a premium means the rupee, the higher-interest currency, is at a discount.
[499] How big a premium, per year? Forward minus spot, divided by spot. Then times twelve over the months, times a hundred.
[507] Eighty-six point zero two three two, minus eighty-five point six. Divided by eighty-five point six, times four, times a hundred, equals.
[524] One point nine eight percent. Right around the two percent interest gap.
[531] Parity sums have come up in past exams, in February twenty twenty-two and again in June twenty twenty-five, and both times one used a non-dollar pair: the Saudi riyal, where the foreign currency pays the higher interest.
[545] Try it. Spot riyal, twenty-two point nine zero. Rupee interest five point seven five percent a year, riyal six point five zero, for three months. A quarter of each: the rupee grows to one point zero one four three seven five, the riyal to one point zero one six two five. Twenty-two point nine zero, times one point zero one four three seven five, divided by one point zero one six two five, equals twenty-two point eight five seven seven, or twenty-two point eight six. Lower than spot: a forward discount, because the riyal carries the higher rate.
[583] And read what the question asks. If it wants the twelve-month premium in rupees, not percent, find the forward and subtract spot. Spot eighty-five point eight five, India six point two five percent, the US two point two five: eighty-five point eight five, times one point zero six two five, divided by one point zero two two five, equals eighty-nine point two zero eight four. Minus spot: a premium of three rupees thirty-six paise.
[612] Exams also run it backwards, with no options. Say spot is eighty-three point five zero, and the premium is two point four percent a year, for two months. Two point four, divided by twelve, times two, equals.
[631] Point four percent. So eighty-three point five, times one point zero zero four, equals.
[643] Eighty-three point eight three four zero.
[646] One condition. The premium follows the interest gap fully only when both currencies are freely convertible. For the rupee, exporters' and importers' demand also moves it.
[657] Read these points off the board for me. First, zero point two four, zero point two zero. Premium or discount?
[668] Discount. Big then small, so cut the discount. Second, which currency trades at a forward discount, the higher-interest one or the lower?
[681] The higher-interest one. So on the board we have: small then big, add the premium; big then small, cut the discount; and the premium reflects the interest gap.
## Chapter 3 · The option period
[692] Now, like our importer, a customer often doesn't know the exact day. So he picks a window: the option period.
[701] The window is at most one month. The contract states the first and the last date. And the customer chooses the day of delivery inside it.
[710] "Second month" means from the end of month one to the end of month two. "Third month", from the end of month two to the end of month three.
[718] But which rate does the bank quote for a whole window? Put this hook on the board: option window picks the bank's best date. Selling dollars, the bank wants the most rupees. Buying dollars, it wants to pay the fewest.
[734] So, if the bank is selling dollars at a premium, it charges the premium to the last date. The highest rate.
[740] If the bank is buying dollars at a premium, it gives the premium only to the first date. The lowest rate. That's the exam convention, not a FEDAI, Foreign Exchange Dealers' Association of India, rule.
[754] Bring our Coimbatore importer back to the counter. He doesn't know the exact day, so the bank enters a sale contract to sell him dollars, delivery any day in the second month. Premium, so which date does the bank pick?
[772] The last date, end of month two. Two-month ask, eighty-six point zero one. Plus the TT, telegraphic transfer, selling margin, point one two percent.
[782] Let's put all four cases on the board so no option-period question can trip you. Selling at a premium, use the last date. Buying at a premium, the first date. Buying at a discount, the last date. And selling at a discount, the first date, because a smaller discount leaves the bank with a higher selling rate. Don't fall for an option that says use the mid-point; banks price at the date that favours the bank, while the customer holds the option of choosing the delivery day inside the window in every merchant contract except non-deliverable derivative contracts.
[817] Back to our importer's number: eighty-six point zero one, times one point zero zero one two, equals. Eighty-six point one one three two. That's his rate.
[834] Round it to four decimals first. Eighty-six point one one three two, times fifty thousand, equals. Forty-three lakh, five thousand, six hundred sixty rupees. Fixed today.
[850] Watch for a simpler interbank version too: if Bank A contracts on the second of December to buy twenty lakh dollars from Bank B at a fixed forward rate of eighty-three point seven two five zero, settling on the thirty-first of January, ignore both dates and just multiply twenty lakh by eighty-three point seven two five zero, giving sixteen crore, seventy-four lakh, fifty thousand rupees.
[875] Your turn on your calculator. The bank enters a purchase contract to buy dollars from an exporter, delivery in the third month. TT buying margin, point zero eight percent. Our bids: two months, eighty-five point nine six; three months, eighty-six point one four. Run the keys once on your own; I can wait if you pause.
[909] The bank buys at a premium, so only to the first date, the end of month two. Two-month bid, eighty-five point nine six, times point nine nine nine two. Eighty-five point eight nine one two.
[923] Did you get eighty-six point zero seven one one? You used three-month points, the last date. That's the trap.
[931] Two quick checks on option forwards. First, how long can an option period be?
[939] One month at most. Second, think from the bank's side. The bank buys dollars at a discount. First date or last date?
[951] The last date. The discount is biggest there, so the rate is lowest. Remember: option window picks the bank's best date.
## Chapter 4 · Usance bills
[960] Quick check before we open bill sums. The bank is selling at a premium. First date or last?
[969] Last. Now, a usance bill: a bill with time to pay. Say an exporter brings a twenty-thousand-dollar bill, payable sixty days after sight, meaning sixty days after the buyer first sees it. The bank buys the bill today.
[984] The dollars come in later, so the bank prices them for that later date. That's a forward rate.
[990] How long does the bank wait? First the bill travels abroad, and the money comes back. That's the normal transit period.
[997] For a foreign currency bill not under a letter of credit, FEDAI sets it at twenty-five days. For a bill payable after sight, the bank adds it to the usance.
[1008] Keep the other FEDAI normal transit periods handy too: twenty days for rupee bills not under a letter of credit; three, seven, or twenty days for rupee bills under a letter of credit depending on where reimbursement happens; and a maximum of one hundred twenty days for exports to countries under UN guidelines.
[1028] Sixty plus twenty-five, eighty-five days. Premium, and the bank is buying. Round up to three months, or down to two?
[1039] Down, to two completed months. Rounding up would give more premium than he has earned. Exam convention again.
[1046] At a discount, it's the other way. Round up to the next month. A bigger discount gives a lower rate, again in the bank's favour.
[1055] Two-month bid, eighty-five point nine six. Less the bill buying margin, point one five percent. Times point nine nine eight five, equals.
[1070] Eighty-five point eight three one one.
[1073] Rounded first: eighty-five point eight three one one, times twenty thousand dollars, equals.
[1084] Seventeen lakh, sixteen thousand, six hundred twenty-two rupees. And the bank recovers interest for those eighty-five days upfront.
[1092] One rounding detail. Round the rate to four decimals first. And if a question tells you to round to the nearest quarter-paisa, point zero zero two five, move that fourth decimal to the nearest multiple of twenty-five: sixty-eight point four eight seven one becomes sixty-eight point four eight seven five.
[1111] One exception. If the bill has a fixed due date, the bank already knows when it's paid. Then the transit period doesn't apply.
[1119] Listen carefully to this line, because every usance bill sum follows it: usance plus transit, rounded in the bank's favour, then the margin.
[1128] One full branch case now, built the way recent papers build their multi-step sets: you derive each piece yourself. Picture a textile firm in Tiruppur walking up to your forex desk. Spot dollar-rupee is eighty-four point zero zero zero zero, eighty-four point zero four zero zero. Six-month annual interest rates are six percent for India and two percent for the United States. On your customer board, two-month forward points are zero point three two zero zero, zero point three six zero zero, and three-month points are zero point four eight zero zero, zero point five two zero zero. Your bill buying margin is point one five percent, and your TT selling margin is point one zero percent.
[1171] Step one, no options. Using the spot bid of eighty-four point zero zero and interest rate parity, find the six-month dollar-rupee forward rate to four decimals, and the six-month forward premium in rupees. Pause the video if you want to key it first.
[1201] Six months is half a year, so scale both rates by six over twelve: India is three percent, US is one percent. Press eighty-four, times, one point zero three, divided by, one point zero one, equals eighty-five point six six three three six six, which rounds to eighty-five point six six three four. Now subtract spot: press minus, eighty-four, equals one point six six three four rupees as the six-month forward premium.
[1231] Step two. The same firm hands you a thirty-thousand-dollar export bill, payable sixty days after sight, not under a letter of credit. First derive the total waiting period in days, and decide which month's forward bid you pick.
[1256] A foreign-currency bill not under a letter of credit carries a twenty-five-day normal transit period. Sixty plus twenty-five equals eighty-five days. The points are ascending, so the dollar is at a premium, and the bank is buying. Round down to two completed months, so pick the two-month bid.
[1276] Step three. Calculate the bill buying rate to four decimals, and the rupee payout to the exporter. Stop the video here if you'd like to press the keys yourself.
[1299] Two-month forward bid is eighty-four point zero zero zero zero plus zero point three two zero zero, equals eighty-four point three two zero zero. Deduct the point one five percent bill buying margin: press eighty-four point three two, times, point nine nine eight five, equals eighty-four point one nine three five two, rounded to eighty-four point one nine three five. Multiply by thirty thousand: press eighty-four point one nine three five, times, thirty thousand, equals twenty-five lakh, twenty-five thousand, eight hundred five rupees.
[1336] Step four. The firm also needs to pay ten thousand dollars to a machinery supplier anytime during the third month. Which date's rate does the bank pick, what is the TT selling rate to four decimals, and what is the rupee cost? Pause and press.
[1366] The bank is selling at a premium, so it charges the premium up to the last date, end of month three. Three-month ask is eighty-four point zero four zero zero plus zero point five two zero zero, equals eighty-four point five six zero zero. Add the point one zero percent selling margin: press eighty-four point five six, times, one point zero zero one, equals eighty-four point six four four five six, rounded to eighty-four point six four four six. Times ten thousand equals eight lakh, forty-six thousand, four hundred forty-six rupees.
[1402] Now, a six-question past-exam round modelled on recent cycles, in mixed formats. Pause the video whenever you want extra time on your calculator.
[1413] Question one, no options. Spot dollar-rupee is eighty-four point one two zero zero, eighty-four point one six zero zero, and one-month swap points, another name for forward points, are thirty-five, thirty. What is the one-month forward selling rate to four decimals?
[1440] Eighty-four point one five seven zero. The points fall, thirty-five then thirty, so the dollar is at a discount. On a four-decimal quote, thirty means point zero zero three zero, taken off the ask.
[1455] Question two, statements one, two, and three. Statement one: a one-month forward is counted from the spot value date. Statement two: a known holiday on the delivery date moves delivery to the next working day. Statement three: Saturday is not a forex working day for interbank deals. Which statements are correct?
[1484] One and three only. A known holiday moves delivery back to the preceding working day; only a sudden holiday pushes it to the next working day.
[1494] Question three, watch the word not. Which of the following is not true about an option-period forward contract? A: the option period cannot exceed one month. B: the customer chooses the delivery day within the window. C: when selling dollars at a discount, the bank quotes the rate for the last date of the option period. D: the contract must state both the first and last dates.
[1526] C is not true. When selling at a discount, the bank wants the highest rupee rate, so it applies the smaller discount of the first date, not the last date.
[1537] Question four, no options. Spot dollar-rupee is ninety point zero zero, and the three-month forward rate is ninety point six seven. Pause the video if you want a moment: what is the annualised forward premium percentage to two decimals?
[1564] Two point nine eight percent. Press ninety point six seven, minus, ninety, divided by, ninety, times, four, times, one hundred, equals two point nine seven seven eight percent.
[1577] Question five, a short branch table. Spot dollar-rupee is eighty-two point five zero, eighty-two point five two, cash-to-spot is four, six, three-month forward points are forty-five, fifty, and flat TT margin is five paise. What is the three-month export forward rate? Take the time you need on the calculator, and pause me if it helps.
[1614] Eighty-two point nine zero. Ignore cash-to-spot for a forward; export means the bank buys, so take spot bid eighty-two point five zero, plus forty-five paise, minus five paise margin.
[1627] Question six. A foreign-currency export bill, not under a letter of credit, is drawn at thirty days' sight, and the dollar is at a forward premium. Which month's forward bid does the bank use?
[1647] One month. Thirty days plus the twenty-five-day transit period makes fifty-five days. At a premium the bank is buying, so it rounds down to completed months.
## Close
[1657] Back to our Coimbatore importer. Wait and hope, or fix the rate? He fixes it with the bank at eighty-six point one one three two, locking his rupee cost at forty-three lakh, five thousand, six hundred sixty rupees.
[1671] Read the four branches back off the board before we close. Branch one: spot is which day, and what happens on a holiday?
[1685] Spot is the second working day, forwards count from spot, and known pulls back, sudden pushes forward. Branch two: how do you read swap points?
[1701] Small then big, add the premium; big then small, cut the discount; and the premium is the interest gap. Branch three: how is an option period priced?
[1718] Up to one month, and option window picks the bank's best date. Branch four: a usance export bill?
[1731] Usance plus transit, rounded in the bank's favour, then the margin. That's the whole board.
[1738] One short drill to try tonight. Take spot eighty-five point six zero, eighty-five point six two, and one-month discount points zero point two four, zero point two zero. The bank sells, delivery in the second month. Work out which date applies and what rate the bank quotes.
[1756] Next class, an exporter's buyer pays two months early, and we see what happens to the bank's forward purchase contract.
[1763] Good session on the calendar and the points today. Keep those four hooks close, and bring your answer to that discount drill next time.
[1771] Thanks for learning with OfficerOS today.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
