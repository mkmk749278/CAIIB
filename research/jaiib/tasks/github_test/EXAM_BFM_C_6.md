# EXAM_BFM_C_6: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_C_6.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class C07

**Warm-up**
N001: Twelve noon at South Bank's treasury desk. Dealer Meera started the morning holding one hundred crore rupees of government bonds. By lunchtime, two crore rupees of that value has vanished.
N002: Nobody cheated her, and no borrower defaulted. New bonds simply started paying higher interest this morning, pulling down the market price of Meera's older bonds.
N003: Two questions hit the desk right away: who has the authority to stop Meera, and at what exact number?
(pause 4 seconds)
N004: Keep that open alongside one more question as we follow an afternoon on South Bank's treasury floor: once she is stopped, is the bank safe for the rest of the day?
(pause 3 seconds)
N006: You already know the bond seesaw from our last two classes: when market yields rise, bond prices fall, and that is where Meera's two crore went this morning.
N010: A loss caused by market prices moving is called market risk. It covers interest rates, exchange rates, bond and share prices, even gold.
N011: On a treasury desk it is the biggest risk, because the desk holds things in order to trade them, and their prices change all day.

**Chapter 1 · Why anyone must stop her**
N015: First, look at why a trading desk needs tighter brakes than a normal branch loan.
N016: When the branch lends ten lakh, the worst case is clear.
N017: The borrower never pays, and the bank loses the ten lakh plus the interest. No more.
N018: A trading desk is different. Its losses have no such natural limit, and three things make that dangerous.
N019: One: a handful of dealers handle very large amounts. A single deal can be worth hundreds of crores.
N020: Two: much of it is done with borrowed money. Dealers call that leverage.
N021: Here is why borrowed money matters. Say a desk holds bonds worth ten times the money it really has.
N022: Then a fall of just ten per cent in their price wipes out all of its own money.
N023: Three: prices move in minutes, and a loss, once taken, cannot be undone.
[MIND MAP ON SCREEN: node "why watch"]
N024: So a desk needs two things that a branch loan does not.
N025: It needs someone who watches it all day, and a loss figure, fixed in advance, at which it must stop.
N026: Let's meet the watcher first.

**Chapter 2 · Who stops her: three offices**
N027: Recall the three-office walls from our treasury organisation class: Meera deals in the Front Office, the Back Office settles and confirms so no dealer ever confirms her own trade, and Farhan sits in the independent Mid-Office measuring risk daily.
N036: Because Farhan's Mid-Office reports to ALCO, the Asset Liability Committee, independently of the treasury, and not to Meera's treasury head, he can stop her the same day.
[MIND MAP ON SCREEN: node "three offices"]
N037: But a watcher needs something to watch for. He needs a number, fixed before the loss begins.

**Chapter 3 · At what number: the stop-loss**
N038: That number is the stop-loss. A stop-loss is a loss amount fixed in advance.
N039: When the loss reaches it, her position, meaning the bonds she holds, must be cut.
N039a: It works like a fuse that blows when the current is too high.
N040: Who fixes Meera's stop-loss: Meera herself, the Reserve Bank, or the bank's own Board?
(pause 4 seconds)
N041: Neither Meera nor RBI. A losing dealer will always want a little more room, and each bank's appetite for risk is different.
N042: The bank's Board of Directors sets its risk policy and its limits, through a committee of directors: the Risk Management Committee.
N043: That committee approves the stop-loss limits every year.
N044: And ALCO, the committee of senior managers that Farhan reports to, makes sure the limits are kept.
N045: Keep the two committees straight: the Board's Risk Management Committee sets the limits, and ALCO, the senior managers, monitors that they are kept.
N046: Farhan watches the number. When it is reached, the position is cut, or the matter goes straight up to ALCO and the bank's top managers.
N047: Now the number itself. To get it, we need one measure that dealers use all day.
N048: From last class: Meera's one-hundred-crore bond book has a Modified Duration of five, so a one percent rise in yields cuts it by five percent, five crore. A basis point is one-hundredth of a percent, so her Basis Point Value, BPV, is five lakh rupees per basis point.
N057: Before using BPV on Meera, check last class's practice sum: a ten-crore bond with MD four point five, and yields up ten basis points.
N059: What were its BPV and its rupee loss?
(pause 8 seconds)
N060: A full one percent rise costs four point five percent of ten crore, which is forty-five lakh rupees.
N061: A basis point is a hundredth of that: forty-five thousand rupees. So ten basis points cost four lakh fifty thousand.
N062: Now Meera. Her stop-loss is two crore, and every basis point costs her five lakh.
N063: How many basis points can yields rise before she has lost two crore rupees?
(pause 5 seconds)
N063a: Divide two crore by five lakh: forty basis points.
N064: And that is exactly what happened this morning.
N065: Yields rose forty basis points, her loss reached two crore by noon, the fuse blew, and Farhan stopped her.
N066: A common slip gives four instead of forty.
N067: That slip takes a basis point as zero point one percent instead of zero point zero one percent.
N068: Then BPV comes out ten times too big, fifty lakh, and two crore divided by fifty lakh gives four.
N069: Remember, a basis point is zero point zero one percent.
N070: Notice one more thing: the bigger the BPV, the fewer basis points it takes to hit the stop-loss.
[MIND MAP ON SCREEN: node "stop-loss"]
N070a: Stop-loss came as a five-mark case in December twenty twenty-five. Always find BPV first, then divide the stop-loss by BPV to get the trigger.
N071: So the first part of our question is answered.
N072: The Board's committee fixes the stop-loss, Farhan watches it, and for Meera the number is forty basis points.
N073: But when the fuse blows, Meera has to sell. And selling brings a danger of its own, called liquidity risk.
N074: Liquidity simply means how easily you can turn something into cash.
N075: What if nobody wants to buy her bonds at a fair price?
(pause 3 seconds)
N076: That is market liquidity risk, meaning trouble exiting an asset quickly without a steep discount. It has a bigger cousin, which we will meet shortly.

**Chapter 4 · Half past four: the forex desk before closing**
N077: Meera finds her buyers and closes out. That settles the bond desk, but the bank is not safe yet.
N078: At half past four, Farhan walks next door, to the forex desk, which buys and sells currencies.
N079: The dealer there is Imran. Today he has bought two million dollars from exporters without selling them on yet, leaving him long and holding an open position that can move overnight while London and New York trade.
N091: Recall the two forex open-position ceilings from our treasury organisation class. First, the Net Overnight Open Position Limit, the most the bank may leave open overnight, capped at twenty-five percent of total capital.
N094a: To measure the open position across multiple currencies, convert each to rupees, add all net longs, add all net shorts, and take the higher of the two totals.
N094b: Never subtract one from the other, and never add both. December twenty twenty-six asked this as a no-options sum. On that open position, the bank holds nine percent capital, the same nine percent RBI asks on risk-weighted assets.
N098: Second, the Aggregate Gap Limit, or AGL, which caps the mismatched dates of dollars received and paid over the coming months, at six times total capital. So a bank with one thousand crore of capital may leave two hundred fifty crore open overnight, while its gaps may add up to six thousand crore.
N098a: These are RBI's outer ceilings. Inside them, the bank's own Board fixes its actual limits and informs RBI straight away; RBI's prior approval is not needed.
N102c: A bank with stronger risk systems may set maturity-bucket limits using PV zero one, another name for BPV, and Value at Risk, which we unpack shortly, in place of this gap limit. In December twenty twenty-six, the gap limit came as a case with maturity buckets from overnight to a few months.
N102d: So let us work one. Imran's bank expects these dollars. In the first month, thirty million come in and twenty-two million go out. In the second month, fifteen million come in and twenty-five million go out. What is the gap in each month?
(pause 10 seconds)
N102e: Plus eight million in the first month, minus ten million in the second. A gap is simply what comes in less what goes out, in that bucket.
N102f: Now suppose the Board allows nine million for any one month. That is the Individual Gap Limit. Which month breaks it?
(pause 5 seconds)
N102g: The second. Minus or plus does not matter there, because ten million is bigger than nine.
N102h: The aggregate limit then looks at all the months together. How they are added up is written in the bank's own policy, so read the question for it. If it says add them ignoring the signs, eight and ten make eighteen million.
N102a: The Board's figure is then shared out among the dealers. Imran gets an overnight share, and also a daylight limit for the working day.
N105: Which would you make larger: his daylight limit or his overnight limit?
(pause 4 seconds)
N106: The daylight limit. During the day, Imran is at his screen and can close a position in minutes. At night, nobody can.
[MIND MAP ON SCREEN: node "forex limits"]
N106a: A December twenty twenty-five paper asked about the daylight limit and daylight loss. A larger daylight limit still lets a loss build up within the day, and the stop-loss is what cuts it off.

**Chapter 5 · Five o'clock: a bank on the other side is in trouble**
N108: By the close, Imran has sold enough dollars to bring his open position within his overnight share.
N108a: Then, at five, a message reaches Farhan: another bank, one that South Bank deals with, is in trouble.
N109: This is the third danger of the day. Not prices moving, but the other side failing to pay. That is called credit risk.
[MIND MAP ON SCREEN: node "three risks"]
N110: The bank on the other side of a deal is called the counterparty.
N111: Last week, South Bank agreed to buy one million dollars from this bank, at eighty-five rupees.
N112: Both sides will pay in one month, on what is called settlement day.
N113: The counterparty can fail at two different moments, and the loss is very different at each. Many people mix them up.
N114: Moment one: it fails before settlement day, when nobody has paid anything yet. This is called pre-settlement risk.
N115: South Bank has lost no money yet.
N116: But it still needs its dollars, so it buys them from someone else. Suppose the rate is now eighty-six.
N117: It pays one rupee more per dollar. On one million dollars, that is ten lakh rupees extra.
N118: That extra cost of replacing the deal is called the replacement cost. In pre-settlement risk, that is the loss.
N119: And if the rate had moved the other way, down to eighty-four rupees?
(pause 4 seconds)
N119a: Replacing the deal would cost less, so there would be no credit loss at all.
N120: Moment two: it fails on settlement day itself. One million dollars at eighty-five rupees is eight crore fifty lakh rupees.
N121: South Bank pays that, and the dollars never arrive. This is called settlement risk.
N122: Now the loss is the whole eight crore fifty lakh, the full amount paid.
N123: Same deal, two very different losses. Ten lakh if it fails before settlement day; eight crore fifty lakh if it fails on the day.
[MIND MAP ON SCREEN: node "other side fails"]
N124: But how can money go out and nothing come back? Each currency is paid in its own country, in that country's working hours. You met this in our treasury organisation class as Herstatt risk, after a German bank was shut in nineteen seventy-four. For forex, CLS cures it with Payment versus Payment, and for Indian bonds, CCIL uses Delivery versus Payment, whose three models you met in the payment-systems class.
N130: And what control keeps any single counterparty failure small?
(pause 4 seconds)
N131: Every counterparty gets a limit on how much business may be running with it at a time.
N132: So desk limits guard against market risk, while counterparty limits guard against credit risk.

**Chapter 6 · Evening: one number for tomorrow**
N133: Look back at Farhan's day. The stop-loss acted only after Meera had lost two crore.
N133a: The other limits cap how big a position can get, but none says what the desk could lose tomorrow.
N134: ALCO also wants a warning in advance.
N135: So every evening, Farhan sends ALCO one forward-looking number: how much could the desk lose tomorrow on a bad day?
(pause 3 seconds)
N136: That estimate is called Value at Risk, or VaR for short.
N137: Say Meera's one-day VaR, at ninety-nine percent confidence, is one crore rupees.
N138: It means this. On ninety-nine days out of a hundred, in normal markets, she should not lose more than one crore in a day.
N139: On the remaining one day in a hundred, she can lose more. And VaR does not tell you how much more.
N140: So VaR is not the worst possible loss. That is a favourite wrong option.
N141: Nor does VaR replace the stop-loss. They do different jobs: VaR warns before a loss, and the stop-loss acts after.
N142: Banks use both, along with BPV limits.
N143: VaR has one big weakness. It is built on normal days, so it can miss a rare crash. Banks check it in two ways.
N144: Back-testing looks back. It compares each day's VaR with what the desk actually lost that day.
N145: Stress testing looks ahead. It asks what-if questions, like what if yields jump two per cent overnight.
[MIND MAP ON SCREEN: node "VaR"]
N146: Now settle the second part of our opening question: once Meera is stopped, is the bank completely safe?
(pause 4 seconds)
N147: Safer, not completely safe. Limits cut losses, and VaR warns ahead of time, yet extreme losses can still get through.
N148: The bank's own capital absorbs those extreme losses, and that is what we unpack in the next class.

**Exam cards**
N149: Farhan's afternoon is over. Before our closing case, seven short rules around his desk that the exam likes.
N150: All of today's rules are as on thirty-one December twenty twenty-six, the date your exam follows.
N151: Card one, desk safeguards: every dealer must take a continuous two-week leave each year, so another pair of eyes runs the book, and deal-size caps stop any single ticket from blowing the fuse.
N156: Card two, brokers: one ordinary broker may get at most five percent of the bank's yearly brokered deal value, and any breach is recorded in writing and reported to the Board. Primary Dealers, the large government-bond dealers approved by RBI, trade for themselves, not as middlemen, so the cap does not apply to them.
N159: Card three: the exam's three names for today's controls.
N160: The walls between the three offices are organisational controls.
N161: Meera's stop-loss, the deal-size cap and Imran's overnight limit are position and stop-loss limits: limits on the desk itself.
N162: The counterparty limits and the broker cap are exposure ceilings: limits on the outsiders the desk deals with.
[MIND MAP ON SCREEN: node "three controls"]
N163: Card four: the other side of liquidity. Meera's worry, finding a buyer at a fair price, is market liquidity risk.
N164: Funding liquidity risk is the bank itself running short of cash. Say it borrowed short-term money to hold long bonds, and cannot repay on time.
N165: That one worries the whole bank, so ALCO watches it, and Module D takes it up properly.
N166: Card five: three kinds of currency exposure.
N166a: The first is transaction exposure: deals already agreed but not yet settled, like the dollar deals on Imran's desk.
N167: The second sounds similar but is different. Translation exposure shows up in the accounts. South Bank's London branch keeps its books in pounds.
N168: If the pound falls, those books are worth fewer rupees when they are added into the bank's accounts.
N169: Economic exposure shows up in future business.
N170: If the rupee stays strong for years, the exporters the bank lends to earn less, and in time, so does the bank.
N171: The desk's limits deal with the first kind, the open deals.
N172: Card six. Meera's government bonds fell because the whole market moved.
N173: A company bond can also fall for its own reasons, even when nobody misses a payment.
N174: A company bond carries two risks.
N175: Its price moves with market rates, which is market risk, and the company may not pay, which is credit risk.
N176: Buyers want extra return for that second risk.
N177: So a company bond's yield is the government bond yield plus an extra margin, called the credit spread.
N178: Now say a rating agency cuts the company's grade, its credit rating. Buyers want a bigger spread, so the yield rises and the price falls.
N179: When one company's own trouble pulls its bond down like this, the exam calls it specific risk, also called unsystematic.
N180: When the whole market falls together, as Meera's bonds did this morning, it is general market risk, also called systematic.
N180a: Quick check: Imran's open dollars lose money when the rupee moves. Is that market risk or credit risk?
(pause 4 seconds)
N180b: Market risk. A price moved; nobody failed to pay. Credit risk is only when the other side does not pay.
N181: Card seven: VaR when it sets capital.
N182: Farhan's internal VaR uses a confidence level the bank chooses, from ninety-five to ninety-nine percent.
N183: For capital, the rules come from Basel: the international rules for bank capital, agreed by regulators meeting in Basel, in Switzerland.
N184: There the level is fixed: ninety-nine percent confidence over a ten-day holding period.
N185: To stretch a one-day VaR to ten days, you do not multiply by ten.
N186: You multiply by the square root of ten, about three point one six.
N187: On your calculator, that is ten, then the square root key.
N188: Why multiply by the square root of ten instead of ten?
(pause 4 seconds)
N189: Because over ten days, bad days and good days partly cancel out, so the likely loss grows more slowly than the number of days.
N190: So Meera's one crore becomes about three point one six crore over ten days.
N190a: Now a full desk case in recent exam style. Coastal Bank has total capital of eight hundred crore rupees, and its Board's overnight limit is twenty percent of capital.
N190b: Step one: its bond desk holds sixty crore rupees with Modified Duration four, and a stop-loss of one crore twenty lakh rupees. What is the BPV? Give the keys a go yourself before I go on.
(pause 12 seconds)
N190c: Four percent of sixty crore is two crore forty lakh, divided by one hundred: two lakh forty thousand rupees per basis point.
N190d: Step two: how many basis points can yields rise before the stop-loss blows?
(pause 8 seconds)
N190e: One crore twenty lakh divided by two lakh forty thousand: fifty basis points.
N190f: Step three, pause if you need a pen: at close, the forex desk has two longs, dollars ninety-five crore and pounds forty-five crore, and two shorts, euros sixty crore and yen fifty crore. What is the net open position, and is it within the Board's limit?
(pause 14 seconds)
N190g: Longs add to one hundred forty crore, shorts add to one hundred ten crore; take the higher, one hundred forty crore. The Board's twenty percent limit on eight hundred crore is one hundred sixty crore, so it is within.
N190h: Step four: what is the capital charge on that position at nine percent?
(pause 8 seconds)
N190i: Twelve crore sixty lakh rupees: one hundred forty crore times nine percent.

**Close**
N191: Let's test the whole day with one audit. Three things happened at South Bank this month.
N192: The forex desk broke its overnight limit.
N193: One ordinary broker got eight per cent of the year's brokered deals, with no reason recorded. And a dealer confirmed his own deal.
N194: How many of these three are control failures?
(pause 4 seconds)
N195: All three. A limit was broken, the broker cap was crossed without written reasons, and the Back Office was bypassed.
N195a: Before we close, four exam-style questions. Question one, three statements. One: the overnight and gap limits need RBI's prior approval. Two: the Board's Risk Management Committee approves market-risk limits and ALCO sees they are kept. Three: the Mid-Office monitors limits and reports risk to ALCO independently of the treasury. Which are correct?
(pause 6 seconds)
N195b: Two and three only. The Board fixes the limits within RBI's ceilings and only informs RBI.
N195c: Question two, no options, pause if you need a pen: total capital is twelve hundred crore rupees. At close, longs are dollars one hundred ten crore and pounds seventy crore; shorts are euros one hundred thirty-five crore and Swiss francs sixty-five crore. What is the open position, and the capital at nine percent?
(pause 15 seconds)
N195d: Longs add to one hundred eighty crore, shorts to two hundred crore: the open position is two hundred crore, inside the twenty-five percent ceiling of three hundred crore. Capital at nine percent is eighteen crore rupees.
N195e: Question three, no options: a fifty-crore bond book has Modified Duration six and a stop-loss of seventy-five lakh rupees. Pause the video if you need a moment: how many basis points trigger it?
(pause 12 seconds)
N195f: Twenty-five basis points. Six percent of fifty crore is three crore, divided by one hundred gives a BPV of three lakh rupees, and seventy-five lakh divided by three lakh is twenty-five.
N195g: Question four, three statements. One: CLS uses Payment versus Payment. Two: under DvP One, bonds settle gross and money net. Three: under DvP Three, both settle net. Which are correct?
(pause 6 seconds)
N195h: One and three only. DvP One is gross for both; gross bonds with net money is DvP Two.
N196: Now without looking: who fixes the stop-loss, what are the two settlement losses, and what does VaR actually mean?
(pause 5 seconds)
N197: Here is how I would say it. The Board's Risk Management Committee fixes the stop-loss, and the Mid-Office watches it.
[MIND MAP ON SCREEN: twigs light "why watch · three offices · stop-loss"]
N198: If the counterparty fails before settlement, you lose the replacement cost. On settlement day, you can lose the entire principal paid.
[MIND MAP ON SCREEN: twigs light "forex limits · other side fails"]
N199: And VaR is an advance warning of a bad day's loss at a chosen confidence level, never the worst possible loss.
[MIND MAP ON SCREEN: twigs light "VaR · three controls"]
N200: One practice sum before next time on the broker cap: a bank's brokered deals this year total four thousand crore rupees.
N201: Bring next time the maximum amount one ordinary broker may receive.
N202: And carry this question forward: before any bond reaches Meera's desk, the bank must decide which investment bucket it belongs in.
N203: Next class we open the bank's bond cupboard and see why that choice changes profit every quarter.
N204: Tonight you sat in Farhan's chair. Step away from the screen for a while; that broker cap opens our next class.

### Class C08

**Warm-up**
N001: Three desks, three headaches at South Bank, Chennai. Textile exporter Kaveri Cottons expects fifty thousand dollars in sixty days and fears the dollar will fall. Importer Deccan Tools must pay dollars and fears the dollar will rise. Down the hall, Meera holds ten crore rupees of ten-year G-secs and fears interest rates will jump.
N002: How can all three lock their price in advance, either privately with a bank or on a stock exchange, and when prices move, which side pays and how much?
(pause 4 seconds)
N003: First, last class's practice sum: South Bank's HTM book opened at eight thousand crore rupees, and three hundred crore is already sold. How much more can it sell this year without RBI's approval?
(pause 5 seconds)
N003a: Five percent of eight thousand is four hundred crore, so one hundred crore of room remains.
N005: Selling bonds is one way to handle a rate move. Tonight we meet the other way: lock the price in advance with a derivative.
N006: Derivatives came up in June twenty twenty-three, July twenty twenty-four, December twenty twenty-five, and December twenty twenty-six, often as a block of questions, with eight in one full paper.
N007: Imran is the forex dealer exporters and importers call at South Bank, while Farhan audits the day's deals from Mid-Office at close.

**Chapter 1 · What a derivative is, and who sits at the table**
N014: Picture a wedding caterer who signs a fixed menu price six months before the wedding.
N015: That signed card is worth nothing by itself. Its value comes entirely from what food prices do by the wedding day.
N016: A derivative works the same way: a contract settled on a future date, whose value comes from something else, called the underlying.
N017: For Kaveri Cottons, the underlying is the dollar-rupee rate. It can also be an interest rate, a bond, a share, a credit rating, or cotton.
N018: Two laws define a derivative: the RBI Act, in section forty-five U, and the Securities Contracts Regulation Act, in section two, clause A C.
N019: People come to these markets for one of three reasons. Hedgers, like Kaveri Cottons, come to cut a risk.
N020: Speculators come to bet on a move. Arbitrageurs come to profit from a price gap between two markets.
N021: Inside South Bank's treasury, derivatives serve three purposes.
N022: One: protecting the bank's own balance sheet, which bankers call Asset Liability Management, matching what the bank owns with what it owes.
N023: Two: serving customers, by selling hedges to clients like Kaveri Cottons. Three: trading for the bank's own profit, within limits.
N024: All three deal with prices that move.
N025: So can a derivative protect the bank when a dealer mistypes a figure, or when it loses a court case?
(pause 4 seconds)
N026: No. Derivatives cover market risk only: moves in interest rates, exchange rates, and prices.
N027: A typing mistake needs internal controls, and the legal risk needs standard signed agreements.
N028: Now look at who sits across the table from Kaveri Cottons. Think of a bazaar: shopkeepers who quote prices, and customers who come to buy.
N029: RBI calls the shopkeepers market-makers. A market-maker quotes a buying and a selling price, and needs no risk of its own to hedge.
N030: In rupee interest-rate deals, the shopkeepers are scheduled banks, and Primary Dealers, firms that specialise in government bonds.
N031: Also the largest finance companies, and five national finance institutions such as EXIM Bank and NABARD.
N032: In rupee forex deals, the shop is smaller. Banks with a full foreign exchange licence quote, called Authorised Dealer Category-One banks.
N033: So do a few Primary Dealers that hold a forex licence.
N034: The Reserve Bank is the referee: neither a market-maker nor a user.
N035: Everyone else is a user, and users sit in two groups: retail and non-retail.
N036: Non-retail means the big players: regulated financial firms, foreign entities, and Indian companies with five hundred crore net worth or one thousand crore turnover.
N037: Cross either line and the company is non-retail. Everyone else, including a mid-sized firm like Kaveri Cottons, is retail.
N038: A big company may choose to be treated as retail, for more protection.
N039: And a smaller firm may ask to move up, if the bank finds it understands the risks.
N040: That user group decides what you are allowed to do: a retail user may use these contracts only to hedge a real exposure, never to bet.
N041: A non-retail user may take rupee interest-rate positions without any exposure.
N042: But in a rupee forex deal where real currency changes hands, every user needs a real exposure.
[MIND MAP ON SCREEN: node "who and why"]
(pause 2 seconds)
N043: Quick check: a company has four hundred crore net worth and twelve hundred crore turnover. Retail or non-retail?
(pause 4 seconds)
N044: Non-retail. The rule says or, so the turnover alone is enough.
N045: Kaveri Cottons, then, is a retail user with a real export bill, so it may hedge. The only question is where.
N046: Two junior officers on Imran's desk disagree. One says a stock exchange future is just a bank forward with another name.
N047: The other says the daily cash on an exchange changes everything. Let's see who is right.

**Chapter 2 · Privately with the bank, or on a stock exchange**
N048: A deal done privately with a bank, anywhere outside a recognised stock exchange, is called over the counter, or OTC.
N049: Even a deal on an online trading screen between banks stays OTC, because no stock exchange stands in the middle.
N050: Think of OTC as a tailored shirt. Imran can write Kaveri Cottons a forward for exactly fifty thousand dollars, due in exactly sixty days.
N051: The catch: each side depends on the other to pay. If one side fails, the other loses. That is counterparty risk.
N052: The bank's rate also carries its own margin, and most OTC deals end with real dollars delivered because the client is hedging a real bill.
N053: An exchange contract is a ready-made shirt: fixed sizes, fixed dates, prices everyone sees on the screen, and an easy exit on any day.
N054: In the middle of every exchange deal stands a clearing house, called the central counterparty, or CCP.
N055: It becomes the buyer to every seller and the seller to every buyer, so nobody depends on the stranger on the other side.
N056: Exchange deals mostly end in cash, not delivery, and most people there are traders, not hedgers.
N057: If the clearing house stands behind everyone, how does it keep itself safe?
(pause 3 seconds)
N058: First, an upfront deposit called initial margin, plus an extra cushion for extreme days called extreme loss margin.
N059: Second, every evening it marks every contract to that day's settlement price, and the day's gain or loss moves in cash. That is daily mark-to-market.
N060: The cash moves the next working day, written T plus one, where T is the trade day.
N061: So the second officer was right. With a forward, nothing moves until the end. With a future, cash moves every single day.
N062: Daily cash stops losses from piling up unseen. The price: the firm must keep cash ready for a bad day.
N063: Let's watch that cash move. Exchange contracts come in fixed bundles called lots, and one dollar-rupee lot is one thousand dollars.
N064: So Kaveri Cottons' fifty thousand dollars is fifty lots.
N065: It sells fifty lots at eighty-four point five zero. Selling a future is called going short: you lock the rate you will sell at.
N066: If the dollar falls below that rate, the short future gains. If the dollar rises, it loses.
N067: Day one settles at eighty-four point two zero. The dollar fell thirty paise, so Kaveri Cottons gains.
N068: Thirty paise times fifty thousand dollars: fifteen thousand rupees, credited the next day on T plus one.
N069: Day two settles at eighty-four point six five.
N070: Here is the step people miss: measure from yesterday's eighty-four point two zero, not from the starting rate.
N071: The rate rose forty-five paise from yesterday, so this time Kaveri Cottons pays.
N072: Forty-five paise times fifty thousand dollars: twenty-two thousand five hundred rupees, debited.
N073: Over two days: fifteen thousand in, twenty-two thousand five hundred out, a net loss of seven thousand five hundred.
N074: The hedge did not fail. Look at the export bill: the dollar is now fifteen paise above the eighty-four point five zero rate Kaveri locked.
N075: Fifteen paise times fifty thousand dollars: the export dollars are now worth seven thousand five hundred rupees more.
N076: The futures loss and the export gain cancel. Kaveri Cottons is still locked at eighty-four point five zero. That is what a hedge does.
[MIND MAP ON SCREEN: node "OTC vs exchange"]
N077: Now the other side: an importer buys one lot, one thousand dollars, at eighty-four point five zero, and the next day it settles at eighty-four point three zero.
N079: Does the importer pay or receive, and how much?
(pause 6 seconds)
N080: It pays two hundred rupees. A buyer loses when the dollar falls: twenty paise times one thousand dollars.
N081: OTC is custom, with counterparty risk and no daily cash. An exchange is standard, cleared by a CCP, with daily cash on T plus one.
N082: Imran now puts the two contracts side by side, a bank forward and an exchange future, to show how each one ends.

**Chapter 3 · How a forward ends, and how a future ends**
N083: Start with the forward. A spot deal settles in two working days.
N084: A forward is the same single deal, pushed further out, at a rate fixed today.
N085: Both sides are bound, and on the due date the real dollars and rupees change hands at that fixed rate.
N086: You met the swap in the forex module: two deals back to back, a near one and a far one.
N087: A forward is just one deal.
[MIND MAP ON SCREEN: node "forwards"]
N088: The future is the exchange twin.
N089: It also binds both sides, and each paisa the rate moves gives the same gain or loss either way. Books call this a linear payoff.
N090: But it ends differently. No dollars change hands. The future ends in rupees: only the gain or loss is paid.
N091: Deccan Tools, the importer, likes the idea and asks what exactly it would be buying on the exchange.
N092: Imran pulls out the contract sheet. These futures have traded in India since twenty-nine August two thousand eight, when the National Stock Exchange started them.
N093: There are seven currency pairs: four against the rupee, like the dollar, euro, pound and yen, and three pairs without the rupee.
N094: Contracts run up to twelve months.
N095: One dollar-rupee lot is one thousand dollars. The smallest price step, the tick, is a quarter of a paisa.
N096: Trading stops two working days before the last working day of the month. Older notes say the last Wednesday; that is outdated.
N097: The final settlement price is RBI's daily reference rate, published by Financial Benchmarks India Limited, the FBIL rate.
N098: Daily mark-to-market cash moves on T plus one. The final settlement at expiry moves on T plus two. Two different clocks.
(pause 2 seconds)
N099: Deccan Tools buys twenty lots at eighty-four point four zero. Buying a future is called going long.
N100: On the last trading day, the FBIL rate is eighty-five point one five.
N101: Pause if you need a moment: does Deccan Tools receive or pay, and how much?
(pause 8 seconds)
N102: It receives. The dollar rose, and a buyer gains when the dollar rises.
N103: Eighty-five point one five minus eighty-four point four zero is seventy-five paise.
N104: Twenty lots is twenty thousand dollars. Seventy-five paise times twenty thousand: fifteen thousand rupees.
N105: And its import bill now costs fifteen thousand rupees more. The futures gain pays for it.
N106: A common slip: multiplying seventy-five paise by twenty lots. That gives fifteen rupees, a thousand times too small. Always multiply by the dollars.
N106a: Keep the two settlement rules ready. A buyer gains the final price minus the futures price, times the dollars. A seller gains the futures price minus the final price, times the dollars.
N106b: And if the final price lands exactly on the futures price, the answer is no profit and no loss. December twenty twenty-five asked all three cases on one contract: above, below and exactly at the price.
N106c: Those papers also printed the spot rate on the day of the deal, beside the futures price. That is a distractor. Settlement compares only the futures price with the final price.
N107: One more word you will meet. Before expiry, the futures rate and the spot rate usually differ a little. That gap is called the basis.
N108: On expiry day the two rates meet, so the basis becomes zero. Books call this convergence.
N109: So if a firm closes its future early, some basis may still be left, and its hedge will be a little off.
N110: Lots also come only in thousands of dollars. An odd bill, say fifty thousand five hundred dollars, cannot be matched exactly.
N111: That is why a futures hedge is close, not perfect, while a bank forward can match the exact amount and date.
[MIND MAP ON SCREEN: node "futures"]
N112: Both of Imran's clients are now covered. Down the hall, Meera has the same worry, only her price is an interest rate.

**Chapter 4 · Protecting Meera's bond book**
N113: You know the bond see-saw: when interest rates in the market rise, the price of an existing bond falls.
N114: So a rate jump hurts Meera's ten-year bonds.
N115: On the exchange, her tool is an Interest Rate Future, or IRF: a future on a standard model government bond defined by the exchange.
N116: For short-term rates there are also futures on ninety-one-day Treasury Bills and on the overnight rate at which banks lend to each other.
N117: Three dates for the exam. Interest Rate Futures first came in June two thousand three.
N118: Ten-year bond futures, settled in cash, came in January two thousand fourteen.
N119: Six-year and thirteen-year bond futures followed in June two thousand fifteen.
N120: One IRF lot has a face value of two lakh rupees: two thousand bonds of one hundred rupees each.
N121: Now the question that trips most people. Meera owns the bonds and fears rates will rise.
N122: To protect her bonds against rising rates, should Meera buy Interest Rate Futures, or sell them short?
(pause 4 seconds)
N123: Sell them short. If rates rise, bond prices fall, and her bonds lose.
N124: So she needs something that gains when bond prices fall, and a short future does exactly that. Buying would double her loss.
N125: Count the lots: ten crore rupees of bonds divided by two lakh rupees per lot equals five hundred lots.
N126: She sells five hundred lots at one hundred and one rupees fifty paise, the same price as her bonds.
N127: Rates rise. Her bonds and the future both fall to one hundred rupees twenty-five paise, a drop of one rupee twenty-five paise on every hundred.
N128: One rupee twenty-five paise on every hundred of ten crore face value: her bonds lose twelve lakh fifty thousand rupees.
N129: On the future, each lot holds two thousand bonds of one hundred rupees, so one rupee twenty-five times two thousand equals two thousand five hundred rupees gained per lot.
N130: Two thousand five hundred times five hundred lots: twelve lakh fifty thousand rupees gained. Loss and gain cancel.
[MIND MAP ON SCREEN: node "IRF"]
(pause 2 seconds)
N130a: Meera's five hundred lots worked because her bonds and the future moved by the same amount. Usually they do not. Say her ten crore of bonds has Modified Duration four point five, but the bond behind the future has seven point five. The future moves more. So does she need more lots, or fewer?
(pause 5 seconds)
N130b: Fewer. Multiply each side by its own duration. Ten crore times four point five, divided by two lakh times seven point five. Three hundred lots.
N131: That evening, a pension fund client calls Meera.
N132: It holds government bonds and wants to fix today the price at which it will sell them in three months.
N133: It does not want an exchange contract. It wants a private deal for its own bonds, a bond forward.
N134: RBI has allowed these since the second of May twenty twenty-five. Before quoting, Meera checks three things.
N135: One: the bond must be a dated government bond, meaning a longer-term coupon-paying G-sec, not a short-term Treasury Bill.
N136: Two: the client must be non-retail, and a pension fund is a regulated big player.
N137: Three: a client may sell forward only to hedge, and only bonds it already holds. The fund holds them, so Meera can quote.
N138: Bond forwards may be quoted by commercial banks and bond-specialist Primary Dealers, while small finance banks, payments banks, local area banks, and regional rural banks may not.
N139: On the due date, the bonds can be delivered through CCIL, the Clearing Corporation of India Limited, or another clearer RBI approves.
N140: Or the deal can simply be settled in cash.
N141: And bonds held to cover a forward sale still count for the bank's SLR, the Statutory Liquidity Ratio, and can still be pledged in repo to borrow overnight cash.
N142: So the bank's liquidity buffer stays intact. And the direction to remember: when rates rise, protect a bond book by selling Interest Rate Futures short.
N143: So Imran's clients and Meera have all locked their prices, and you can work out who pays in each case.

**Exam cards**
N144: That is the story. Before Farhan's audit, four questions clients really ask, each answered by an RBI rule your exam tests.
N145: Your exam follows the rules in force on thirty-one December twenty twenty-six.
N146: Rule one. Kaveri Cottons asks whether it must show trade papers every time it hedges.
N147: Since the tenth of October twenty twenty-six, a user may hedge up to five million dollars without showing documents, though the exposure must really exist.
N148: That five million is counted once across all its banks together, and once more, separately, across all exchanges together.
N149: Older notes say one hundred million dollars. That limit is gone.
N150: Also, if a client cancels a rupee forex hedge, the bank may not book it again.
N151: It may only roll a contract over, meaning extend it to a fresh maturity date when the old one matures.
N152: And a bank may net its exchange trades against opposite OTC deals within its open position limit, the most foreign currency it may leave uncovered.
N153: Rule two. South Bank asks whether it can trade on the currency exchange as a member instead of through a broker.
N154: A bank with a full forex licence needs four things. One: five hundred crore net worth.
N155: Two: net non-performing assets, the bad loans left after provisions, of three per cent or less.
N156: Three: a net profit in each of the last three years.
N157: Four: the minimum capital RBI prescribes, including the capital conservation buffer, the extra capital kept aside for bad years.
N158: Older books say ten per cent capital adequacy for this; the rule now says the minimum capital with the buffer.
N159: Miss any one, and the bank can join only as a client.
N160: Rule three. Meera asks whether foreign funds can trade Interest Rate Futures beside domestic banks.
N161: Yes. Foreign Portfolio Investors, funds from abroad that buy Indian bonds and shares, may.
N162: Together, all Foreign Portfolio Investors may hold a net long position, futures bought minus futures sold, of at most five thousand crore rupees.
N163: And each one may sell short only up to the bonds and bought futures it already holds.
N163h: Rule four, and it has come in more than one paper. A client's forward ends in the bank's favour, and the client does not pay. After how long is that money a bad debt?
(pause 5 seconds)
N163i: Ninety days from the due date, the same as a loan. Two months late is not enough, and that is how the option tries to catch you.
N163j: And once that happens on a forward, a plain swap or an option, the client's loans at the same bank become bad loans too. The bank looks at the borrower, not at one account.
N163a: Before Farhan's evening audit, one case where you build each figure yourself. Coromandel Pharma, an exporter, expects seventy-five thousand dollars at month end. Today's spot rate is eighty-five forty. It sells month-end dollar-rupee futures at eighty-six ten.
N163b: Step one: how many lots, and why sell?
(pause 5 seconds)
N163c: Seventy-five lots, at a thousand dollars each. An exporter fears a weaker dollar, so it sells, locking the rate it will sell at.
N163d: Step two, pause if you need a calculator: on the last trading day the FBIL rate is eighty-five sixty-two. Does Coromandel receive or pay, and how much?
(pause 14 seconds)
N163e: It receives. The seller gains eighty-six ten minus eighty-five sixty-two: forty-eight paise, times seventy-five thousand dollars, thirty-six thousand rupees. The eighty-five forty spot rate plays no part.
N163f: Step three: its dollars now fetch less than the eighty-six ten it locked. Does the hedge still work?
(pause 4 seconds)
N163g: Yes. The thirty-six thousand rupees received makes up what the weaker dollar takes away, so Coromandel ends close to the eighty-six ten it locked.

**Close**
N164: Now Farhan's evening audit. Three requests are on his desk.
N165: One: an exporter wants to cancel a dollar-rupee forward today and book it again tomorrow.
N166: Two: a small bank that made a loss two years ago wants to become a member of the currency exchange.
N167: Three: a trainee wants to buy Interest Rate Futures to protect the bank's bonds from rising rates. How many of the three should Farhan stop?
(pause 5 seconds)
N168: All three. Rebooking a cancelled hedge is not allowed, and membership needs a profit in each of the last three years.
N169: And a bond book is protected by selling Interest Rate Futures, not buying them.
N169a: Five exam-style questions before we close. Question one, no options, pause if you need a calculator: an importer buys thirty lots at eighty-six twenty-five when spot is eighty-five eighty. The final rate is eighty-five ninety. Profit or loss, and how much?
(pause 14 seconds)
N169b: A loss of ten thousand five hundred rupees. Eighty-five ninety minus eighty-six twenty-five is minus thirty-five paise, times thirty thousand dollars. The spot rate is the distractor.
N169c: Question two, three statements. One: a derivative traded between banks on an electronic trading platform is still over the counter. Two: futures cash moves daily on T plus one and finally on T plus two. Three: currency futures stop trading on the last Wednesday of the month. Which are correct?
(pause 9 seconds)
N169d: One and two. The last trading day is two working days before the month ends.
N169e: Question three, no options: a treasury holds four crore rupees of ten-year G-secs and sells Interest Rate Futures at one hundred point eight zero. The futures fall to one hundred point three zero. What is the gain on the futures? Try it on the calculator; stop the video if you need longer.
(pause 12 seconds)
N169f: Two lakh rupees. Four crore divided by two lakh is two hundred lots. Fifty paise times two thousand bonds is a thousand rupees a lot, times two hundred.
N169g: Question four: a regional rural bank wants to quote a bond forward on a ninety-one-day Treasury Bill to a small retail firm. How many rules does that one quote break?
(pause 6 seconds)
N169h: Three. A regional rural bank cannot quote bond forwards, a Treasury Bill does not qualify, and the client must be non-retail.
N169i: Question five: spot the false statement among these three. One: a retail user may take a rupee interest-rate derivative without any exposure. Two: a non-retail user may. Three: a market-maker needs no exposure to quote. Which one is false?
(pause 9 seconds)
N169j: The first. A retail user may only hedge a real exposure.
N170: Could you explain today to a colleague? Try three things: what derivatives protect, how an exchange differs from OTC, and how Meera protects her bonds.
(pause 6 seconds)
N172: Here is how I would say it. Derivatives protect against market risk only, for the bank's own book, for clients, and for trading.
[MIND MAP ON SCREEN: twig lights "who and why"]
N173: OTC is custom with counterparty risk; an exchange is standard, cleared by a CCP, with daily cash on T plus one and final settlement from FBIL on T plus two.
[MIND MAP ON SCREEN: twigs light "OTC vs exchange · forwards · futures"]
N174: And when rates rise, a bond book is protected by selling Interest Rate Futures short.
[MIND MAP ON SCREEN: twig lights "IRF"]
N175: One practice sum before next time: a trader sells twenty lots of dollar-rupee futures at eighty-four point eight zero.
N176: The next day, it settles at eighty-four point nine five. Work out whether it is a credit or debit, and how many rupees, and bring that answer next time.
N177: Today each deal locked one price for one date. Next class, a bank trades a whole stream of interest payments, floating for fixed.
N178: The exporter, the importer and Meera are all covered now. Well done for staying the course; next class, we swap the risk.

## The questions
49. (C07) 1-2 numericals on Net Interest Margin (NIM), Economic Value Added (EVA), NOOPL, and ALM time-bucket mismatch [figures: 1-2 marks NIM]
317. (C07) Two optionless numerical questions on Net Overnight Open Position Limit (NOOPL) [figures: 2 questions]
357. (C07) Daylight limit and daylight loss
527. (C07) Short one-liner numericals on Net Overnight Open Position Limit (NOOPL).
566. (C07) Numerical on Net Overnight Open Position (NOOP).
650. (C07) Question on Aggregate Gap Limit (AGL).
658. (C07) Two to three fill-in-the-blank questions on Net Overnight Open Position (NOOP / net outstanding position). [figures: 2-3 questions]
703. (C07) Question on Net Overnight Open Position Limit (NOOPL) components, Board approval, and capital charge. [figures: 9% capital charge on higher of net long/short]
711. (C07) Question on Delivery versus Payment (DvP) settlement mechanism and DvP models.
794. (C07) Case study on Aggregate Gap Limit (AGL) from overnight to monthly buckets.
2288. (C07) 5-mark case study on Stop Loss limit (also confirmed at [11:44]; appeared across Shifts 1, 2, and 3). [figures: 5 marks]
2289. (C07) Question on Daylight Limit (intraday limit) and Daylight Loss.
223. (C08) Motive of a protection buyer / originator of credit assets under credit derivatives
542. (C08) Questions on derivatives.
666. (C08) Fill-in-the-blank forex/futures numerical: spot rate is 1.25, futures contract is at 1.30, and rate on maturity date is 1.35 — calculate the payment/settlement. [figures: spot 1.25; futures 1.30; maturity rate 1.35]
847. (C08) Question on Options derivative contracts
1133. (C08) A bank enters a long futures contract for 1,000 units at 85 (initial spot 80); calculate profit or loss if expiry spot price is 81. [figures: 1,000 units; futures price 85; initial spot 80; expiry spot 81]
1134. (C08) Calculate profit or loss on the long futures contract (1,000 units at 85) if expiry spot price is 80. [figures: 1,000 units; futures price 85; expiry spot 80]
1135. (C08) What is the payoff outcome for the buyer of the long futures contract at 85 across different expiry price levels? [figures: Futures price 85]
1163. (C08) Profit/loss calculation on selling USD 3-month futures/forward when the future price is lower (2-3 questions). [figures: 3 months]
1275. (C08) Identify which given account (1-season short crop, 2-season long crop, 2-month derivative MTM overdue) qualifies as an NPA. [figures: Short crop 1 season; long crop 2 seasons; derivative 2 months]
1504. (C08) Which statement correctly defines NPA classification (short-duration crop 1 season, long-duration crop 2 seasons, derivative MTM overdue 2 months)?
1598. (C08) Case study on Futures, Forwards, and Options.
2157. (C08) Derivatives numerical question
2287. (C08) Case study on derivatives.
2360. (C08) Define a forward exchange contract and state whether it is traded on a stock exchange.
