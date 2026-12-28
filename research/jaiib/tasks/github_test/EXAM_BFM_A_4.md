# EXAM_BFM_A_4: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_A_4.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class A05

**Warm-up**
N001: Picture an importer in Coimbatore sitting across your desk. He owes a US supplier fifty thousand dollars in about two months, the exact day isn't fixed yet, and the morning paper says the rupee may fall.
N002: Today we look at forward rates, rates for money that moves later. That also answers the question from last class, why the dollar is dearer three months from now. Forex sums came up in all seven exam cycles we studied.
N003: Keep that Coimbatore importer on the board.
N004: Put yourself in his chair. Would you wait and hope, or fix the rate with the bank today?
(pause 4 seconds)
N005: Hold that thought. By the end of this class, you'll quote him the exact forward rate.

**Chapter 1 · Value dates**
N006: Every forex deal has two dates. The day you agree it, and the day the money moves. That second day is the value date.
N007: Cash, or ready, means the money moves the same day. Value next day, or tom, means the next working day.
N008: And spot means the second working day after the deal. That's the market's normal date.
N009: Quick check on the calendar. A deal is struck on Thursday, the third of December. When is spot? Remember, Saturday is not a forex working day.
(pause 5 seconds)
N010: Monday, the seventh. Friday is day one, the weekend is skipped, Monday is day two. A holiday in between is skipped the same way.
N010a: Watch how the exam tests this: a holiday in India, a weekend, and a holiday in the United States can chain together and push settlement several days ahead. And if the question mentions a European holiday on a dollar-rupee deal, ignore it, because only the two currencies' own holidays count.
N011: Anything later than spot is a forward. And a forward's months are counted from the spot date, not the deal date.
N012: So a one-month forward from that Thursday's deal falls on the seventh of January.
N013: What if that delivery day is a holiday? Put this line on the board: known pulls back, sudden pushes forward. A known holiday, known at least three working days ahead, pulls delivery back to the working day before. A sudden holiday pushes it forward, to the next working day.
N013a: That same known-versus-sudden holiday rule applies both to a fixed delivery date and to the last date of an option period.
N014: A forward with a bank is OTC, over the counter. Any amount, any date.
N015: A currency future is standard, traded on an exchange. You keep a deposit there, topped up daily. The clearing corporation guarantees every deal.
N016: Let's check the date rules before we price anything. First, spot is which day after the deal?
(pause 3 seconds)
N017: The second working day. Second, a known holiday lands on the delivery date. Earlier day or later day?
(pause 3 seconds)
N018: Earlier, the working day before, because known pulls back, sudden pushes forward. Third, watch the starting point. A one-month forward is counted from which date?
(pause 4 seconds)
N019: From spot. Read the board back: spot is two working days, forwards count from spot, and known pulls back, sudden pushes forward.

**Chapter 2 · Premium and discount**
N020: Now, where forwards are bought. A forward with a bank: exchange or over the counter?
(pause 3 seconds)
N021: Over the counter. Now, the price. A forward rate is the spot rate, plus or minus some points. Here, points are just rupees. Zero point three six is thirty-six paise.
N022: If the dollar costs more later, it's at a premium. You add. If it costs less later, it's at a discount. You take away.
N023: How do you tell from the dealing screen? Look at the two point figures, and keep this rule on the board: small then big, add the premium; big then small, cut the discount.
N023a: Watch a common trap on the screen: the exam often drops the words premium and discount and prints raw two-way points like twenty-eight, thirty-two. Always match the decimal places of the spot quote. If spot is quoted to four decimals, say eighty-three point two five zero zero, eighty-three point three three zero zero, then twenty-eight, thirty-two sits in the fourth decimal place: zero point zero zero two eight and zero point zero zero three two, not twenty-eight paise. Add them and you get eighty-three point two five two eight and eighty-three point three three three two. Only when spot is quoted to two decimals, like eighty-two point five zero, eighty-two point five two, do points like forty-five, fifty mean forty-five and fifty paise.
N024: Press along. Spot eighty-five point six zero, eighty-five point six two. Two-month points, zero point three six, zero point three nine.
N025: Small then big, so add. Bid: eighty-five point six, plus point three six, equals eighty-five point nine six. Ask: eighty-five point six two, plus point three nine, equals.
(pause 6 seconds)
N025a: Eighty-six point zero one.
N025b: Forward rates from spot plus or minus points, often inside a multi-tenor table, came up in December twenty twenty-three, July and December twenty twenty-four, and both June and December twenty twenty-five. Watch two traps in a table like that. First, if the table also lists a cash-to-spot line, ignore it for a forward, because forwards count from spot. Second, a margin can be a flat paise figure instead of a percentage, say five paise. For an export, the bank buys low, so take spot bid plus bid premium minus five paise; for an import, the bank sells high, so take spot ask plus ask premium plus five paise.
N026: Now last class's question. Why is the dollar dearer later? The popular answer: the market expects the rupee to fall.
(pause 3 seconds)
N027: Not quite. The premium comes from interest rates. Rupee deposits pay more than dollar deposits. The forward rate evens that out.
N028: Say you borrow dollars at four and a half percent. Change them to rupees, and earn six and a half.
N028a: Change back at the same rate, and that's two percent free. The premium closes that door. Buying dollars back costs more, and eats the two percent.
N029: Let's see it. Spot eighty-five point six zero. Rupee interest six and a half percent, dollar four and a half. Three months.
N029a: Three months is a quarter year. A quarter of six and a half percent is one point six two five percent. So one rupee grows to one point zero one six two five.
N029b: A quarter of four and a half is one point one two five percent. One dollar grows to one point zero one one two five.
N029c: Forward equals spot, times the rupee growth, divided by the dollar growth.
N030: Eighty-five point six, times one point zero one six two five, divided by one point zero one one two five, equals.
(pause 10 seconds)
N030a: Eighty-six point zero two three two.
N029d: Now the same habit for six months. Exam tables give per-annum rates, so scale both by the months over twelve. Spot eighty-five point eight five, India six percent a year, the US two percent: for six months that's three percent and one percent. Eighty-five point eight five, times one point zero three, divided by one point zero one, equals eighty-seven point five five.
N031: Dollar at a premium means the rupee, the higher-interest currency, is at a discount.
(pause 2 seconds)
N031a: How big a premium, per year? Forward minus spot, divided by spot. Then times twelve over the months, times a hundred.
N031b: Eighty-six point zero two three two, minus eighty-five point six. Divided by eighty-five point six, times four, times a hundred, equals.
(pause 8 seconds)
N031f: One point nine eight percent. Right around the two percent interest gap.
(pause 2 seconds)
N031h: Parity sums have come up in past exams, in February twenty twenty-two and again in June twenty twenty-five, and both times one used a non-dollar pair: the Saudi riyal, where the foreign currency pays the higher interest.
N031i: Try it. Spot riyal, twenty-two point nine zero. Rupee interest five point seven five percent a year, riyal six point five zero, for three months. A quarter of each: the rupee grows to one point zero one four three seven five, the riyal to one point zero one six two five. Twenty-two point nine zero, times one point zero one four three seven five, divided by one point zero one six two five, equals twenty-two point eight five seven seven, or twenty-two point eight six. Lower than spot: a forward discount, because the riyal carries the higher rate.
N031j: And read what the question asks. If it wants the twelve-month premium in rupees, not percent, find the forward and subtract spot. Spot eighty-five point eight five, India six point two five percent, the US two point two five: eighty-five point eight five, times one point zero six two five, divided by one point zero two two five, equals eighty-nine point two zero eight four. Minus spot: a premium of three rupees thirty-six paise.
N031c: Exams also run it backwards, with no options. Say spot is eighty-three point five zero, and the premium is two point four percent a year, for two months. Two point four, divided by twelve, times two, equals.
(pause 6 seconds)
N031d: Point four percent. So eighty-three point five, times one point zero zero four, equals.
(pause 6 seconds)
N031g: Eighty-three point eight three four zero.
N031e: One condition. The premium follows the interest gap fully only when both currencies are freely convertible. For the rupee, exporters' and importers' demand also moves it.
N032: Read these points off the board for me. First, zero point two four, zero point two zero. Premium or discount?
(pause 4 seconds)
N033: Discount. Big then small, so cut the discount. Second, which currency trades at a forward discount, the higher-interest one or the lower?
(pause 4 seconds)
N034: The higher-interest one. So on the board we have: small then big, add the premium; big then small, cut the discount; and the premium reflects the interest gap.

**Chapter 3 · The option period**
N035: Now, like our importer, a customer often doesn't know the exact day. So he picks a window: the option period.
N037: The window is at most one month. The contract states the first and the last date. And the customer chooses the day of delivery inside it.
N037a: "Second month" means from the end of month one to the end of month two. "Third month", from the end of month two to the end of month three.
N038: But which rate does the bank quote for a whole window? Put this hook on the board: option window picks the bank's best date. Selling dollars, the bank wants the most rupees. Buying dollars, it wants to pay the fewest.
N039: So, if the bank is selling dollars at a premium, it charges the premium to the last date. The highest rate.
N040: If the bank is buying dollars at a premium, it gives the premium only to the first date. The lowest rate. That's the exam convention, not a FEDAI, Foreign Exchange Dealers' Association of India, rule.
N041: Bring our Coimbatore importer back to the counter. He doesn't know the exact day, so the bank enters a sale contract to sell him dollars, delivery any day in the second month. Premium, so which date does the bank pick?
(pause 4 seconds)
N042: The last date, end of month two. Two-month ask, eighty-six point zero one. Plus the TT, telegraphic transfer, selling margin, point one two percent.
N040a: Let's put all four cases on the board so no option-period question can trip you. Selling at a premium, use the last date. Buying at a premium, the first date. Buying at a discount, the last date. And selling at a discount, the first date, because a smaller discount leaves the bank with a higher selling rate. Don't fall for an option that says use the mid-point; banks price at the date that favours the bank, while the customer holds the option of choosing the delivery day inside the window in every merchant contract except non-deliverable derivative contracts.
N043: Back to our importer's number: eighty-six point zero one, times one point zero zero one two, equals. Eighty-six point one one three two. That's his rate.
(pause 6 seconds)
N044: Round it to four decimals first. Eighty-six point one one three two, times fifty thousand, equals. Forty-three lakh, five thousand, six hundred sixty rupees. Fixed today.
(pause 5 seconds)
N044a: Watch for a simpler interbank version too: if Bank A contracts on the second of December to buy twenty lakh dollars from Bank B at a fixed forward rate of eighty-three point seven two five zero, settling on the thirty-first of January, ignore both dates and just multiply twenty lakh by eighty-three point seven two five zero, giving sixteen crore, seventy-four lakh, fifty thousand rupees.
N045: Your turn on your calculator. The bank enters a purchase contract to buy dollars from an exporter, delivery in the third month. TT buying margin, point zero eight percent. Our bids: two months, eighty-five point nine six; three months, eighty-six point one four. Run the keys once on your own; I can wait if you pause.
(pause 14 seconds)
N046: The bank buys at a premium, so only to the first date, the end of month two. Two-month bid, eighty-five point nine six, times point nine nine nine two. Eighty-five point eight nine one two.
N047: Did you get eighty-six point zero seven one one? You used three-month points, the last date. That's the trap.
N048: Two quick checks on option forwards. First, how long can an option period be?
(pause 3 seconds)
N049: One month at most. Second, think from the bank's side. The bank buys dollars at a discount. First date or last date?
(pause 4 seconds)
N050: The last date. The discount is biggest there, so the rate is lowest. Remember: option window picks the bank's best date.

**Chapter 4 · Usance bills**
N051: Quick check before we open bill sums. The bank is selling at a premium. First date or last?
(pause 3 seconds)
N052: Last. Now, a usance bill: a bill with time to pay. Say an exporter brings a twenty-thousand-dollar bill, payable sixty days after sight, meaning sixty days after the buyer first sees it. The bank buys the bill today.
N052a: The dollars come in later, so the bank prices them for that later date. That's a forward rate.
N053: How long does the bank wait? First the bill travels abroad, and the money comes back. That's the normal transit period.
N053a: For a foreign currency bill not under a letter of credit, FEDAI sets it at twenty-five days. For a bill payable after sight, the bank adds it to the usance.
N053b: Keep the other FEDAI normal transit periods handy too: twenty days for rupee bills not under a letter of credit; three, seven, or twenty days for rupee bills under a letter of credit depending on where reimbursement happens; and a maximum of one hundred twenty days for exports to countries under UN guidelines.
N054: Sixty plus twenty-five, eighty-five days. Premium, and the bank is buying. Round up to three months, or down to two?
(pause 4 seconds)
N055: Down, to two completed months. Rounding up would give more premium than he has earned. Exam convention again.
N055a: At a discount, it's the other way. Round up to the next month. A bigger discount gives a lower rate, again in the bank's favour.
N056: Two-month bid, eighty-five point nine six. Less the bill buying margin, point one five percent. Times point nine nine eight five, equals.
(pause 6 seconds)
N056a: Eighty-five point eight three one one.
N057: Rounded first: eighty-five point eight three one one, times twenty thousand dollars, equals.
(pause 5 seconds)
N057a: Seventeen lakh, sixteen thousand, six hundred twenty-two rupees. And the bank recovers interest for those eighty-five days upfront.
N057b: One rounding detail. Round the rate to four decimals first. And if a question tells you to round to the nearest quarter-paisa, point zero zero two five, move that fourth decimal to the nearest multiple of twenty-five: sixty-eight point four eight seven one becomes sixty-eight point four eight seven five.
N058: One exception. If the bill has a fixed due date, the bank already knows when it's paid. Then the transit period doesn't apply.
N059: Listen carefully to this line, because every usance bill sum follows it: usance plus transit, rounded in the bank's favour, then the margin.
N059a: One full branch case now, built the way recent papers build their multi-step sets: you derive each piece yourself. Picture a textile firm in Tiruppur walking up to your forex desk. Spot dollar-rupee is eighty-four point zero zero zero zero, eighty-four point zero four zero zero. Six-month annual interest rates are six percent for India and two percent for the United States. On your customer board, two-month forward points are zero point three two zero zero, zero point three six zero zero, and three-month points are zero point four eight zero zero, zero point five two zero zero. Your bill buying margin is point one five percent, and your TT selling margin is point one zero percent.
N059b: Step one, no options. Using the spot bid of eighty-four point zero zero and interest rate parity, find the six-month dollar-rupee forward rate to four decimals, and the six-month forward premium in rupees. Pause the video if you want to key it first.
(pause 14 seconds)
N059c: Six months is half a year, so scale both rates by six over twelve: India is three percent, US is one percent. Press eighty-four, times, one point zero three, divided by, one point zero one, equals eighty-five point six six three three six six, which rounds to eighty-five point six six three four. Now subtract spot: press minus, eighty-four, equals one point six six three four rupees as the six-month forward premium.
N059d: Step two. The same firm hands you a thirty-thousand-dollar export bill, payable sixty days after sight, not under a letter of credit. First derive the total waiting period in days, and decide which month's forward bid you pick.
(pause 10 seconds)
N059e: A foreign-currency bill not under a letter of credit carries a twenty-five-day normal transit period. Sixty plus twenty-five equals eighty-five days. The points are ascending, so the dollar is at a premium, and the bank is buying. Round down to two completed months, so pick the two-month bid.
N059f: Step three. Calculate the bill buying rate to four decimals, and the rupee payout to the exporter. Stop the video here if you'd like to press the keys yourself.
(pause 14 seconds)
N059g: Two-month forward bid is eighty-four point zero zero zero zero plus zero point three two zero zero, equals eighty-four point three two zero zero. Deduct the point one five percent bill buying margin: press eighty-four point three two, times, point nine nine eight five, equals eighty-four point one nine three five two, rounded to eighty-four point one nine three five. Multiply by thirty thousand: press eighty-four point one nine three five, times, thirty thousand, equals twenty-five lakh, twenty-five thousand, eight hundred five rupees.
N059h: Step four. The firm also needs to pay ten thousand dollars to a machinery supplier anytime during the third month. Which date's rate does the bank pick, what is the TT selling rate to four decimals, and what is the rupee cost? Pause and press.
(pause 14 seconds)
N059i: The bank is selling at a premium, so it charges the premium up to the last date, end of month three. Three-month ask is eighty-four point zero four zero zero plus zero point five two zero zero, equals eighty-four point five six zero zero. Add the point one zero percent selling margin: press eighty-four point five six, times, one point zero zero one, equals eighty-four point six four four five six, rounded to eighty-four point six four four six. Times ten thousand equals eight lakh, forty-six thousand, four hundred forty-six rupees.
N059j: Now, a six-question past-exam round modelled on recent cycles, in mixed formats. Pause the video whenever you want extra time on your calculator.
N059k: Question one, no options. Spot dollar-rupee is eighty-four point one two zero zero, eighty-four point one six zero zero, and one-month swap points, another name for forward points, are thirty-five, thirty. What is the one-month forward selling rate to four decimals?
(pause 10 seconds)
N059l: Eighty-four point one five seven zero. The points fall, thirty-five then thirty, so the dollar is at a discount. On a four-decimal quote, thirty means point zero zero three zero, taken off the ask.
N059m: Question two, statements one, two, and three. Statement one: a one-month forward is counted from the spot value date. Statement two: a known holiday on the delivery date moves delivery to the next working day. Statement three: Saturday is not a forex working day for interbank deals. Which statements are correct?
(pause 6 seconds)
N059n: One and three only. A known holiday moves delivery back to the preceding working day; only a sudden holiday pushes it to the next working day.
N059o: Question three, watch the word not. Which of the following is not true about an option-period forward contract? A: the option period cannot exceed one month. B: the customer chooses the delivery day within the window. C: when selling dollars at a discount, the bank quotes the rate for the last date of the option period. D: the contract must state both the first and last dates.
(pause 6 seconds)
N059p: C is not true. When selling at a discount, the bank wants the highest rupee rate, so it applies the smaller discount of the first date, not the last date.
N059q: Question four, no options. Spot dollar-rupee is ninety point zero zero, and the three-month forward rate is ninety point six seven. Pause the video if you want a moment: what is the annualised forward premium percentage to two decimals?
(pause 12 seconds)
N059r: Two point nine eight percent. Press ninety point six seven, minus, ninety, divided by, ninety, times, four, times, one hundred, equals two point nine seven seven eight percent.
N059s: Question five, a short branch table. Spot dollar-rupee is eighty-two point five zero, eighty-two point five two, cash-to-spot is four, six, three-month forward points are forty-five, fifty, and flat TT margin is five paise. What is the three-month export forward rate? Take the time you need on the calculator, and pause me if it helps.
(pause 14 seconds)
N059t: Eighty-two point nine zero. Ignore cash-to-spot for a forward; export means the bank buys, so take spot bid eighty-two point five zero, plus forty-five paise, minus five paise margin.
N059u: Question six. A foreign-currency export bill, not under a letter of credit, is drawn at thirty days' sight, and the dollar is at a forward premium. Which month's forward bid does the bank use?
(pause 6 seconds)
N059v: One month. Thirty days plus the twenty-five-day transit period makes fifty-five days. At a premium the bank is buying, so it rounds down to completed months.

**Close**
N060: Back to our Coimbatore importer. Wait and hope, or fix the rate? He fixes it with the bank at eighty-six point one one three two, locking his rupee cost at forty-three lakh, five thousand, six hundred sixty rupees.
N061: Read the four branches back off the board before we close. Branch one: spot is which day, and what happens on a holiday?
[MIND MAP ON SCREEN: branch "Rates", nodes "value dates · premium / discount · option period · usance bill" empty]
(pause 6 seconds)
N062: Spot is the second working day, forwards count from spot, and known pulls back, sudden pushes forward. Branch two: how do you read swap points?
[MIND MAP ON SCREEN: node "value dates" fills]
(pause 6 seconds)
N063: Small then big, add the premium; big then small, cut the discount; and the premium is the interest gap. Branch three: how is an option period priced?
[MIND MAP ON SCREEN: node "premium / discount" fills]
(pause 6 seconds)
N064: Up to one month, and option window picks the bank's best date. Branch four: a usance export bill?
[MIND MAP ON SCREEN: node "option period" fills]
(pause 6 seconds)
N065: Usance plus transit, rounded in the bank's favour, then the margin. That's the whole board.
[MIND MAP ON SCREEN: node "usance bill" fills; branch completes]
N066: One short drill to try tonight. Take spot eighty-five point six zero, eighty-five point six two, and one-month discount points zero point two four, zero point two zero. The bank sells, delivery in the second month. Work out which date applies and what rate the bank quotes.
N067: Next class, an exporter's buyer pays two months early, and we see what happens to the bank's forward purchase contract.
N068: Good session on the calendar and the points today. Keep those four hooks close, and bring your answer to that discount drill next time.
N068a: Thanks for learning with OfficerOS today.

### Class A06

**Warm-up**
N001: An exporter booked a three-month forward contract with your bank last month, and today her overseas buyer pays two months early. Does she simply get the contract rate, or does early money carry a price?
(pause 4 seconds)
N002: First, last class's homework. A bank sale at a discount, delivery in the second month. Which date? The first date, the bank's best. Eighty-five point four two, before the margin.
(pause 3 seconds)
N002a: Remember the full rule for an option delivery period: the bank always prices the date that is best for the bank. When the bank buys at a premium or sells at a discount, it uses the start of the option period; when it buys at a discount or sells at a premium, it uses the end.
N003: Forex sums came in all seven exam cycles we studied, and one recent paper asked straight out which rate cancels a forward contract.
N004: That brings back last class's question. Picture an exporter in Ludhiana. A month ago, she sold the bank a lakh of dollars, three months forward, at eighty-six point zero five.
N004a: Her buyer paid two months early. What happens to the bank's purchase contract?
(pause 4 seconds)
N005: Does the bank just hand her the contract rate, or does she gain if the market moved her way?
(pause 4 seconds)
N006: Keep that question open. By the end, you'll work out what she actually gets.

**Chapter 1 · Cancellation: the opposite deal**
N007: Start with the simplest change. The deal is off, and the customer cancels the contract.
N008: Say it in one short line: cancel means the mirror deal on TT. Cancelling is doing the opposite deal, at today's rate for the same date. The counter flips.
N009: A contract where the bank buys dollars is a purchase contract. Our exporter sold the bank dollars, so for the bank, hers is a purchase contract.
N009b: Pause on that wording, because exams love to twist it: when a question says an exporter booked a forward sale, that is the bank's purchase contract; and when an importer books a forward purchase, that is the bank's sale contract.
N009c: On a normal maturity with no changes, settlement is simple: multiply the dollar amount by the contracted forward rate. An importer paying one lakh dollars at eighty-seven point five five pays eighty-seven lakh, fifty-five thousand rupees.
N009a: To cancel a purchase contract, the bank sells the dollars back. At its TT selling rate.
N010: Quick check. A sale contract, where the bank sells dollars. Cancelled at which rate?
(pause 3 seconds)
N011: TT buying. The bank buys the dollars back. Then it settles the difference: contract rate against cancellation rate.
N012: Press along. A different exporter: a purchase contract, a lakh of dollars at eighty-six point zero five. His buyer cancels the order. On maturity, spot is eighty-six point three eight, eighty-six point four zero.
N013: TT selling, from the ask, with our point one two percent margin. Eighty-six point four, times one point zero zero one two, equals.
(pause 6 seconds)
N013a: Eighty-six point five zero three seven. Rounded to four places; key that in fresh.
N014: The bank bought at eighty-six point zero five. It sells back at eighty-six point five zero three seven. Who pays the difference?
(pause 4 seconds)
N015: The exporter. Eighty-six point five zero three seven, minus eighty-six point zero five, times a lakh, equals.
(pause 6 seconds)
N015b: Forty-five thousand, three hundred seventy rupees.
N015a: Why him? He must buy the dollars back dearer than he sold them. So the rule. Purchase contract: cancellation rate above the contract rate, the customer pays. Below it, the bank pays him.
N015c: Questions on picking the opposite TT rate and working out the cancellation amount came up in June twenty twenty-three, December twenty twenty-five, and June twenty twenty-six.
N016: Your turn on your calculator. The bank's sale contract with an importer, fifty thousand dollars at eighty-six point two zero. Cancelled on maturity. Spot eighty-five point eight zero, eighty-five point eight two. TT buying margin, point zero eight percent. Work it on your own first; the pause button is yours.
(pause 12 seconds)
N017: TT buying, from the bid. Eighty-five point eight, times point nine nine nine two, equals. Eighty-five point seven three one four. The importer pays the difference: twenty-three thousand, four hundred thirty rupees.
N017a: A sale contract is the mirror. Cancellation rate below the contract rate, the customer pays. Above it, the bank pays.
N018: A common slip here is using TT selling because the importer is buying dollars. Stay on the bank's side: the bank cancels its sale by buying back, at TT buying.
N018a: Notice how the examiner asks this now. In June twenty twenty-three it was a one-liner: which rate cancels a forward? In December twenty twenty-five it was a five-question case: the spot rate, the cancellation rate with margin, the loss per dollar, the total, and a rebooking rate. And with fifteen to twenty typed-answer questions in recent papers, you must work out the four-decimal rate cleanly, without leaning on choices.
N019: And before maturity? The same opposite deal. Today's rate for the maturity date is the forward TT rate.
N020: A loss can be paid in one go, or in instalments at least once a quarter, until the original maturity.
N021: Test the mirror idea. One. A purchase contract is cancelled at which rate?
(pause 3 seconds)
N022: TT selling. Two, here's where people slip. Cancelled a month before maturity. Spot rate, or forward?
(pause 4 seconds)
N023: The forward TT rate. Back to that one line: cancel means the mirror deal on TT, at today's rate for the same date.

**Chapter 2 · Early delivery**
N024: Flip it round. A sale contract is cancelled at which rate?
(pause 3 seconds)
N025: TT buying. Now back to our Ludhiana exporter. Her dollars came two months early. The bank doesn't have to accept early delivery. It's optional. But usually it does.
N026: Here's the problem. When the bank bought her dollars forward, it sold the same dollars forward in the market, to stay safe. That sale is due in two months.
N027: But her dollars came today. So the bank does a swap. It sells today's dollars at spot, and buys dollars forward, to meet its market sale on the original date.
N027a: Know the names of those two sides of a forex swap. The spot deal today is the first leg, or near leg; the opposite forward deal on the original maturity date is the second leg, also called the far leg or forward leg.
N027b: Questions asking you to name the first leg, the second leg and the forward leg of a swap have come up in past exams, in December twenty twenty-six.
N028: With the dollar at a premium, buying forward costs more than selling spot. That gap is the swap cost. The customer pays it, even if the bank does no actual swap. Keep this line with you: early delivery is a swap plus outlay interest.
N029: Press along. Interbank spot, eighty-five point seven zero, eighty-five point seven two. Two-month points, zero point three six, zero point three nine.
N030: In the market, the bank sells at the bid, eighty-five point seven zero. It buys forward at the ask: eighty-five point seven two plus point three nine. Eighty-six point one one.
N030a: Notice the basic formula we just used: forward exchange rate equals spot rate plus forward premium, or spot rate minus forward discount when the dollar is at a discount.
N031: Eighty-six point one one, minus eighty-five point seven, times a lakh, equals.
(pause 6 seconds)
N031a: Forty-one thousand rupees of swap cost.
N032: One more piece. The bank pays her eighty-six point zero five today. But it got only eighty-five point seven zero from the spot sale. That thirty-five paise gap, on one lakh dollars, is thirty-five thousand rupees of outlay: the bank's own money, paid out until the original date.
N033: The bank charges interest on that outlay, for the two months. Say ten percent a year. Thirty-five thousand, times point one, times two, divided by twelve, equals.
(pause 8 seconds)
N034: Five hundred eighty-three rupees, thirty-three paise. If the swap had brought money in instead, the bank would pay her interest.
N034a: And a swap can earn, too. With the dollar at a discount, buying forward is cheaper than selling spot. Then the bank pays the customer a swap gain. Same for an importer taking dollars early at a premium.
N035: Back to her. A lakh of dollars at eighty-six point zero five is eighty-six lakh, five thousand. Less forty-one thousand, less five hundred eighty-three thirty-three, equals.
(pause 6 seconds)
N036: Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise. Not the full contract amount.
N036a: A cousin of early delivery: an export bill paid early. The bank refunds interest for the days left, and settles a notional swap, just like this.
N037: Early delivery, tested. One. Must the bank accept it?
(pause 3 seconds)
N038: No, it's optional. Two, watch this detail. The bank never actually did a swap. Does it still recover swap cost?
(pause 4 seconds)
N039: Yes. In all cases. Hold that line again: early delivery is a swap plus outlay interest.

**Chapter 3 · Extension and the 2026 rules**
N040: Now, the opposite problem. The buyer will pay late. The customer wants more time: a rollover, carrying the contract on to a later date.
N042: FEDAI's rule: settle the old contract at today's rate, and start a new one at the current rate. The request must come on or before maturity.
N042a: Press along. The importer from chapter one, fifty thousand dollars at eighty-six point two zero. On maturity, he asks for one more month.
N042b: Step one: settle at TT buying, eighty-five point seven three one four. He pays twenty-three thousand, four hundred thirty, as before.
N042c: Step two: a new one-month contract at today's forward TT selling. Take the ask eighty-five point eight two, add a one-month premium of point two zero, and add the point one two percent margin: eighty-five point eight two, plus point two, times one point zero zero one two, equals.
(pause 6 seconds)
N042d: Eighty-six point one two three two. Not his old eighty-six point two zero. A rollover is always at the current rate.
N043: Now, on the tenth of October twenty twenty-six, RBI changed the game. A rupee forward contract cancelled after that can't be rebooked, with any bank.
N044: What's still allowed? A rollover, done on the maturity date itself. He may ask earlier, but it happens on maturity. Priced just as we did.
N045: So FEDAI's method is still how a rollover is priced, and exams ask it. Keep this one-liner in mind: rollover on maturity, never cancel and rebook.
(pause 3 seconds)
N045a: A December twenty twenty-five paper asked students to calculate a one-month rebooking rate after cancelling a forward contract, and that was before the tenth of October twenty twenty-six rule change. Today, an option allowing rebooking after cancellation is a trap; the same forward-rate arithmetic applies only to a rollover done on maturity.
N046: Same circular, one more number. A customer can fix a forward rate without showing papers for the real trade behind it. That's hedging without proving the underlying.
N046a: The limit was a hundred million dollars. Now, how much?
(pause 4 seconds)
N047: Five million dollars, across all banks. And the bank takes an undertaking that the same exposure isn't hedged elsewhere.
N047b: A separate limit of five million dollars applies to exchange-traded currency derivatives, across all exchanges. And watch two old textbook figures the examiner still plants: a hundred million dollars without proving the exposure, and the pre-twenty twenty past-performance route, with its separate one-lakh-dollar route for individuals. Both were replaced.
N047a: And why book forwards at all? To cover transaction exposure: a known payment in dollars, on a known date.
N047c: And what credit risk does the bank itself carry on an over-the-counter forward contract? Counterparty credit exposure, which has two parts: current replacement exposure, the cost of replacing the contract at today's rate if the customer defaults right now, plus potential future exposure, the extra loss if exchange rates move further before maturity.
N048: One line for later. For some contracts, the bank now keeps twenty percent of the rupee value in cash with RBI. We'll work that later, in the derivatives rulebook class.
N049: Rollovers, tested. One. Old rate or current rate?
(pause 3 seconds)
N050: Current. Two, and the rule changed recently. A contract cancelled with Bank A. Can it be rebooked with Bank B?
(pause 4 seconds)
N051: No, with no bank. Say that short rule back: rollover on maturity, never cancel and rebook.

**Chapter 4 · When the customer does nothing**
N052: Last case: the customer goes quiet.
N053: A customer simply forgets. Maturity passes, no delivery, no instructions. What does the bank do?
(pause 4 seconds)
N054: It cancels the contract itself, within three working days after maturity. Any swap cost is charged to the customer, with a written note, an advice.
N055: On time, a cancellation gain goes to the customer. But after maturity? Say the market moved in his favour. Does he get the gain?
(pause 4 seconds)
N056: No. He defaulted, so the gain stays with the bank. A loss, he must pay. The bank may pass the gain only if the delay was beyond his control.
N057: And if a government order makes the deal impossible? The contract still stands. The customer must ask to cancel it.
N057a: One question on silence. No instructions after maturity. Within how many days does the bank cancel?
(pause 4 seconds)
N058: Three working days. Put one crisp line on the board: silence cancels in three working days, he pays the loss, the bank keeps the gain.
N058a: Watch the two common examiner traps on automatic cancellation: the window is within three working business days after maturity, not on the maturity date itself and not fifteen days later, and even if the market moved in the customer's favour, a defaulting customer gets no gain unless the bank is satisfied the delay was beyond his control.
N058b: Full case studies on forward contracts have come up repeatedly, including in December twenty twenty-three, December twenty twenty-four, and December twenty twenty-five. Let's work one together in today's multi-step style, where you derive each figure yourself.
N058c: Picture a textile exporter in Surat whose three-month forward purchase contract with your branch is for one lakh fifty thousand dollars at eighty-six point four zero. On the maturity date, her overseas buyer delays shipment by a month, so she requests a one-month rollover on maturity. Remember, rollover on maturity is allowed, whereas cancelling and rebooking is barred after the tenth of October twenty twenty-six.
N058d: Here is your branch desk's market data on maturity. Interbank spot is eighty-six point one zero, eighty-six point one six. One-month forward premium is zero point two zero, zero point two four. Your bank's TT selling margin is zero point one five percent, and TT buying margin is zero point one zero percent.
N058e: Step one. If she had delivered on maturity as originally planned, how many rupees would she have received? Press one lakh fifty thousand, times eighty-six point four zero, equals.
(pause 10 seconds)
N058f: One crore, twenty-nine lakh, sixty thousand rupees. Straightforward maturity settlement: dollar amount times contracted forward rate.
N058g: Step two. To settle the maturing contract before the rollover, which rate applies, and what is the cancellation rate to four decimal places? Pause if you want to key it first.
(pause 12 seconds)
N058h: TT selling. The bank had a purchase contract with her, so the bank undoes it by selling, from the ask: eighty-six point one six, times one point zero zero one five, equals eighty-six point two eight nine two four. Rounded, eighty-six point two eight nine two. Key that four-decimal figure in fresh.
N058i: Step three. What is the exchange difference per dollar, and who pays, the exporter or the bank? Press eighty-six point four zero, minus eighty-six point two eight nine two, equals.
(pause 8 seconds)
N058j: Zero point one one zero eight rupees per dollar, and the bank pays the exporter. Because the TT selling cancellation rate of eighty-six point two eight nine two is below her contract rate of eighty-six point four zero, she has a gain, and since she requested the rollover on maturity, she gets that gain.
N058k: Step four. What is the total rupee gain your branch pays her on this settlement? Press zero point one one zero eight, times one lakh fifty thousand, equals.
(pause 8 seconds)
N058l: Sixteen thousand, six hundred twenty rupees.
N058m: Step five. Now price her new one-month forward purchase contract for the rollover, to four decimal places. The bank is buying dollars one month forward, so take the spot bid, add the one-month bid premium, and deduct the zero point one zero percent TT buying margin. Press eighty-six point one zero, plus zero point two zero, equals eighty-six point three zero; then times zero point nine nine nine, equals.
(pause 12 seconds)
N058n: Eighty-six point two one three seven. Notice how every single step fed the next, with no intermediate figures handed to you.
N058o: Now let's run an eight-question past-exam round in mixed exam formats. Pause the video whenever you want extra time on your calculator.
N058p: Question one, statement check. Statement one: when an exporter cancels his forward sale, the bank undoes its purchase at its TT selling rate. Statement two: if a forward contract is cancelled before maturity, the bank applies the appropriate forward TT rate. Statement three: on automatic cancellation after maturity, any exchange gain must be passed to the customer. Which statements are correct?
(pause 6 seconds)
N058q: Statements one and two only. Statement three is wrong because after maturity, a defaulting customer is not entitled to an exchange gain unless the bank records that the delay was beyond the customer's control.
N058r: Question two, spot the word not. Which of the following is not permitted under current RBI and FEDAI rules? A: rolling over a rupee forward contract on its maturity date at the current rate. B: rebooking a cancelled rupee forward contract with another bank the next day. C: recovering a cancellation loss in uniform quarterly instalments up to original maturity. D: hedging up to five million dollars across all banks without submitting underlying documents.
(pause 6 seconds)
N058s: B. Under RBI's directions of the tenth of October twenty twenty-six, a cancelled rupee forward contract cannot be rebooked with any bank.
N058t: Question three, no options, type the exact rupee amount. An importer books a six-month forward purchase of eighty thousand dollars from the bank at eighty-seven point two five. How many rupees are payable at maturity?
(pause 10 seconds)
N058u: Sixty-nine lakh, eighty thousand rupees. Dollar amount times the contracted forward rate.
N058v: Question four, no options, four decimal places. An exporter cancels a forward sale on maturity when interbank spot is eighty-five point four zero, eighty-five point four six, and the bank's TT margin is zero point two zero percent. What is the cancellation rate?
(pause 12 seconds)
N058w: Eighty-five point six three zero nine. The bank undoes its purchase by selling: the ask, eighty-five point four six, times one point zero zero two, gives eighty-five point six three zero nine two.
N058x: Question five. In a forex swap arranged for early delivery of an export forward, the bank sells dollars at spot today and buys them back forward. What are those two legs called?
(pause 5 seconds)
N058y: The first leg, or near leg, is the spot sale today; the second leg, also called the far leg or forward leg, is the forward purchase.
N058z: Question six. What two components make up a bank's counterparty credit exposure on an over-the-counter forex forward contract?
(pause 5 seconds)
N201: Current replacement exposure plus potential future exposure.
N202: Question seven. A customer books an option-period forward sale contract where the bank sells dollars at a forward premium for delivery any time in month three. Does the bank price the start of month three or the end of month three?
(pause 4 seconds)
N203: The end of month three. On a bank sale at a premium, the higher end-of-period rate is best for the bank.
N204: Question eight, mini-case. The bank's sale contract with an importer for forty thousand dollars at eighty-six point five zero matures with no instructions. Two working days later, the bank cancels it automatically at a TT buying rate of eighty-six point eight zero. Who gets the twelve-thousand-rupee difference?
(pause 6 seconds)
N205: The bank keeps it. Thirty paise times forty thousand dollars is twelve thousand rupees, normally a gain for an importer when the cancellation rate exceeds the contract rate, but because he defaulted past maturity, the gain stays with the bank.
N206: That wraps our past-exam round. Now let's close the loop on our opening story.

**Close**
N059: Back to Ludhiana. The contract rate, with no cost? No. She gets the contract rate, less swap cost and interest on the outlay.
N059a: And any market gain? Not here. Early delivery is priced by the swap. Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise.
N060: Read the four branches back off the board. Cancelling a purchase contract?
[MIND MAP ON SCREEN: branch "Rates", nodes "cancellation · early delivery · extension · no instructions" empty (amber)]
(pause 4 seconds)
N061: TT selling: cancel means the mirror deal on TT. Branch two. Early delivery?
[MIND MAP ON SCREEN: node "cancellation" fills]
(pause 4 seconds)
N062: Early delivery is a swap plus outlay interest. Branch three. Extension?
[MIND MAP ON SCREEN: node "early delivery" fills]
(pause 4 seconds)
N063: Rollover on maturity, never cancel and rebook. Branch four. No instructions?
[MIND MAP ON SCREEN: node "extension" fills]
(pause 4 seconds)
N064: Silence cancels in three working days, he pays the loss, the bank keeps the gain. That's the whole board.
[MIND MAP ON SCREEN: node "no instructions" fills; branch completes]
N065: One drill for tonight. Take our fifty-thousand-dollar bank sale contract at eighty-six point two zero, with TT buying margin point zero eight percent, and suppose the market fell to spot eighty-five point nine zero, eighty-five point nine two. Work out who pays now, and how much.
N066: Next class, we move to the goods themselves: who pays the freight and where risk passes under Incoterms.
N067: Steady work through all four forward changes today. Keep those four hooks close, and bring your answer to that market-fall drill next time.
N067a: The Incoterms road opens next, here on OfficerOS.

## The questions
116. (A05) If the customer rebooks for 1 month with 1-month forward premium 0.15/0.17 and 0.20% margin on spot 85.23, find rebooking rate [figures: Spot 85.23; 1m prem 0.15/0.17; margin 0.20%]
374. (A05) Forex forward rate (6-month and 12-month) [figures: 6 month; 12 month]
521. (A05) 000; Spot = 68.14; Premium = 0.45; Exchange margin = 0.15% | **Claimed answer:** Add premium to spot [figures:  deduct 0.15% exchange margin]
1075. (A05) Calculate the cancellation loss payable by the exporter per USD. [figures: Cancellation rate 85.40; original forward rate 85.30]
1166. (A05) Bank P enters a forward forex contract with Bank Q on 02 Dec 2024 to purchase USD 20,00,000 at 83.7250 settling 31 Jan 2025; calculate INR payable by Bank P. [figures: USD 20,00,000; forward rate 83.7250; trade date 02/12/2024; settlement 31/01/2025]
1180. (A05) Using Interest Rate Parity (simple interest), calculate the 6-month forward rate for USD/INR. [figures: Spot USD/INR 85.85; 6M annual interest rates INR 6%, USD 2%]
1181. (A05) Using Interest Rate Parity (simple interest), calculate the 3-month forward rate for SAR/INR. [figures: Spot SAR/INR 22.90; 3M annual interest rates INR 5.75%, SAR 6.50%]
1182. (A05) Calculate the approximate 12-month forward premium for USD/INR using Interest Rate Parity. [figures: Spot USD/INR 85.85; 12M annual interest rates INR 6.25%, USD 2.25%]
1184. (A05) Why is the 3-month forward rate of SAR/INR lower than its spot rate? [figures: SAR annual interest 6.50%; INR annual interest 5.75%]
1279. (A05) Calculate the 1-month forward buying and selling rates for USD/INR given the spot rate and 1-month forward premium. [figures: Spot (T+2) 83.2500/83.3300; 1M forward premium 28/32]
1332. (A05) Using Interest Rate Parity (simple interest), calculate the 6-month forward USD/INR rate given spot rate and domestic/foreign interest rates. [figures: Spot USD/INR = 83.40; India rate = 7%; US rate = 3%; Tenure = 6 months]
1335. (A05) Calculate the annualised forward premium given USD/INR spot rate and 3-month forward rate. [figures: Spot = 90.00; 3-month forward = 90.67]
1426. (A05) What is the correct formula for calculating a forex forward exchange rate?
1476. (A05) How is the forex forward rate calculated from the spot rate?
1638. (A05) Five-question Forex forward rate case study: calculate 3-month export forward rate given spot, cash/spot, forward premia, and TT margin. [figures: Spot 82.50/52; Cash/Spot 4/6; 1M 24/32; 3M 45/50; 6M 92/101; Margin 5 paise]
1663. (A05) Five-mark Forex forward rate case study: 3-month export forward, 1-month export forward, and 6-month import forward. [figures: Spot 82.50/52; Cash/Spot 4/6; 1M 24/32; 3M 45/50; 6M 92/101; Margin 5 paise]
1713. (A05) Case study on calculating 3-month, 6-month, and 12-month forward rates.
1869. (A05) Services provided by SWIFT (banking/payments messaging, trade finance/LC, forex)
1977. (A05) Formula for calculating Forward Exchange Rate from Spot Rate
2159. (A05) Forward rate calculation (spot rate plus premium)
2317. (A05) Calculate 6-month USD/INR forward exchange rate using interest rate parity (also repeated in 2020 per [5:12]). [figures: Spot USD/INR 73.75; INR rate 6% p.a. (3% for 6m); USD rate 2% p.a. (1% for 6m)]
2318. (A05) Calculate 3-month Riyal forward exchange rate using interest rate parity (type repeated in 2022 and 2020 per [5:12]). [figures: Spot 19.32; Quote rate 5.75% p.a.; Base rate 6.5% p.a.; 3 months]
112. (A06) Exporter cancels USD 2 lakh export forward sale booked at 85.30 when spot USD/INR is 85.17/85.23; what is the applicable spot rate for cancellation? [figures: USD 2 lakh; fwd 85.30; spot 85.17/85.23]
113. (A06) In the same forward cancellation case with 0.20% exchange margin on spot selling 85.23, compute cancellation rate [figures: Spot 85.23; margin 0.20%]
114. (A06) In the same forward cancellation case (booked 85.30 vs cancellation 85.40), find amount per USD customer must pay [figures: 85.40 vs 85.30]
115. (A06) In the same forward cancellation case (USD 2 lakh at Rs 0.10/USD), find total cancellation loss payable by customer [figures: USD 2 lakh; 0.10/USD]
174. (A06) Forward contract cancellation rate rule
605. (A06) Question on first leg, second leg, and forward leg.
879. (A06) Applicable forex rate on cancellation of a forward contract
1073. (A06) An exporter cancels a USD 2,00,000 forward sale contract booked at 85.30; determine the applicable spot rate for cancellation. [figures: Contract USD 2,00,000 at 85.30; cancellation date 10/05/2025; spot 85.17/85.23; 1M premium 0.15/0.17; margin 0.20%]
1074. (A06) Calculate the applicable cancellation rate (spot selling rate plus exchange margin) for the cancelled export forward contract. [figures: Spot selling 85.23; exchange margin 0.20%]
1076. (A06) Calculate the total INR cancellation amount payable by the exporter on the cancelled USD 2,00,000 forward contract. [figures: USD 2,00,000; 0.10 per USD]
1077. (A06) Calculate the rate if the customer requests rebooking of the forward contract for 1 month from the cancellation date. [figures: Spot selling 85.23; 1M forward premium 0.15/0.17; exchange margin 0.20%]
1183. (A06) Importer B needs to pay USD 1,00,000 after 6 months via a forward contract; calculate the INR payable at maturity using the 6-month forward rate. [figures: USD 1,00,000; 6M forward rate 87.55]
1240. (A06) What is the formula for calculating the forward exchange rate for a forward contract?
1402. (A06) What does counterparty credit exposure in an OTC forex forward contract include?
1404. (A06) How do banks treat forward premium or discount when a forward contract has an option delivery period?
1619. (A06) Case study on Forward Contracts.
1761. (A06) Question on Forward Contract Cancellation (which rate is applied).
2220. (A06) Case study on forward contracts
