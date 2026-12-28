# EXAM_BFM_B_7: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_7.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B07

**Warm-up**
N001: At four in the afternoon, bond yields jump twenty basis points, and a portfolio of Government of India securities sitting on your bank's trading desk drops in value before the closing bell, even though the Government will never default.
N002: That brings us straight back to last class's puzzle. A hundred crore of Government of India bonds held for trading carry zero credit risk weight. Does zero credit risk mean they need no capital at all?
(pause 4 seconds)
N003: No. The Government will not default, that part is true. Yet when interest rates rise, bond prices fall, and the bank loses money without anyone defaulting. That price-move loss is market risk, and RBI requires capital against it.
N004: Today we work out how much. By the end of class, you will turn a bank's bonds, shares, and currency positions into market-risk risk-weighted assets, RWA, which we can add to the RWA of its loans.

**Chapter 1 · What gets charged, and how**
N005: Market risk is the risk of losing money because market prices move: interest rates, share prices, or exchange rates.
N006: Not every bond a bank owns carries this charge. Under RBI's investment rules, a bank sorts its securities into three buckets: held to maturity, HTM; available for sale, AFS; and fair value through profit and loss, FVTPL, meaning investments whose market price swings flow straight into profit and loss. Inside that third bucket sits a drawer called held for trading, HFT, for securities bought to sell soon at a profit. Which of those sits in the trading book?
(pause 4 seconds)
N007: Only held for trading. Since April twenty twenty-four, the trading book means HFT and nothing else. HTM, AFS, and the non-trading part of FVTPL all sit in the banking book and carry credit-risk capital, just like the loans we weighed last class.
N008: Now separate what gets charged where. Interest-rate instruments, mainly bonds, and equities are charged for market risk only in the trading book. Foreign exchange and gold, however, are charged across the whole bank, banking book and trading book alike, because an open currency position anywhere in the bank can lose money overnight.
N009: So RBI tracks three market-risk classes: interest rate, equity, and foreign exchange with gold tucked inside it.
N010: Notice how often the bank must meet this charge: not just once a quarter, but at the close of every business day, with trading positions marked to market every single day.
N011: One sharp edge case. Suppose a bond has matured and the issuer has not paid. Does it still carry a market-risk charge?
(pause 4 seconds)
N012: No. Once a bond matures, there is no market price left to move, only the question of whether the issuer pays. So it carries credit-risk capital only, and after ninety days unpaid it is weighted like a non-performing asset, an NPA.
N013: For this charge, RBI prescribes the standardised approach, using the duration method for interest rates. Put together, it is called the standardised duration approach. That exact name came up in December twenty twenty-three and keeps reappearing in exam recalls.
N014: Basel also permits banks to use internal models, and a second Basel method called the maturity method. In India, neither is used for Pillar One market-risk capital.
N015: One outdated name to cross off. Basel's nineteen ninety-six market-risk amendment created a special Tier Three capital usable only for market risk. Basel Three abolished it. Today, market risk is met from the same capital stack as credit risk.
N016: Quick scope check before we price bonds. A bank's foreign currency position sits in its banking book, not its trading book. Is it charged for market risk?
(pause 4 seconds)
N017: Yes, because foreign exchange and gold are charged across the entire bank. And an AFS bond?
(pause 4 seconds)
N018: No market-risk charge, because AFS sits in the banking book under credit risk. So bonds and shares are charged only if held for trading; forex and gold are charged across the whole bank, every evening, by the standardised duration approach.
[MIND MAP ON SCREEN: lesson-map node 1 "what's charged: H-F-T bonds and shares · forex and gold everywhere · daily · standardised duration"]
(pause 1 seconds)

**Chapter 2 · Who issued the bond? The specific risk charge**
N019: Now those held-for-trading bonds. For every bond, RBI separates two distinct risks: first, whether this specific issuer could run into trouble, which is specific risk; second, how much the bond moves if general interest rates shift for everyone, which is general market risk. You calculate both charges and add them together.
(pause 3 seconds)
N021: Start with specific risk, which works like a compact credit weight set by who issued the bond and how much life it has left. Central and State Government securities carry zero percent.
N022: Notice you only need one three-step ladder by remaining life for good issuers. A bond that a State Government only guarantees takes zero point two eight percent up to six months, one point one three percent from six months to two years, and one point eight percent over two years.
N023: Investment-grade corporate bonds, rated triple A down to triple B, follow that same three-step ladder. Below that, double B and lower carry thirteen and a half percent, and unrated bonds carry nine percent.
N024: Now foreign sovereigns and bad-loan paper. Foreign governments rated triple A or double A take zero. Single A to triple B take the same three steps by maturity as a State guarantee. Double B to single B take nine percent, and below B or unrated take thirteen and a half percent. Security receipts, the paper an asset reconstruction company issues when it buys bad loans from a bank, also carry thirteen and a half percent.
N025: Your turn on the calculator; stop the video if you need longer. The trading desk holds fifty crore of a State-guaranteed bond with three years left. What is its specific risk charge?
(pause 10 seconds)
N026: Check your figure. Three years is over two years, so the rate is one point eight percent. Fifty times zero point zero one eight gives zero point nine crore, or ninety lakh.
N027: A few interest-rate derivatives carry no specific risk charge at all: interest-rate swaps, forward rate agreements, forex forwards, and general interest-rate futures, because no single bond issuer stands behind them. The one exception is a future on a specific bond, where that bond's issuer still matters.
N028: One Indian market rule to note: banks in India cannot sell short, meaning selling a security they do not own, except in derivatives and Central Government securities. So almost every short position you meet comes from those two.
N029: Quick check on specific risk. An unrated corporate bond in the trading book: what specific charge?
(pause 4 seconds)
N030: Nine percent. And a Central Government bond?
(pause 4 seconds)
N031: Zero, because the sovereign issuer is not in doubt. Specific risk is only about the issuer: Government zero, good bonds in three steps by maturity, unrated nine, weakest and security receipts thirteen and a half.
[MIND MAP ON SCREEN: lesson-map node 2 "specific risk: by issuer and remaining life · Govt 0 · 0.28 / 1.13 / 1.80 · unrated 9 · BB and below 13.5"]
(pause 1 seconds)

**Chapter 3 · When rates move: the duration method**
N032: Now move to the second question for those same Government bonds: general market risk, the price swing when interest rates move across the economy.
(pause 3 seconds)
N033: A brief reminder from your JAIIB days: modified duration tells you roughly what percent a bond's price falls when its yield rises by one percentage point. The treasury module builds duration in full; here we simply plug it in.
N034: RBI measures how much a bond would lose if yields rise by a prescribed shock. The bond's sensitivity charge is simply modified duration, times the assumed yield change, times the bond's market value.
N034a: If the paper asks for the change in price as a percentage, put a minus sign in front of that same product. Yield up, price down.
N035: The assumed yield shock depends on how much life the bond has left. Up to one year, RBI assumes a full one percent yield move. From there it steps down gradually to zero point six percent for bonds with more than seven point three years left, because long-term yields swing less sharply than short-term rates and duration already magnifies length. Learn the two ends; past questions have given the figure for the middle bands.
N036: RBI sorts bonds into fifteen time bands, grouped into three zones. Zone one covers up to one year in four bands. Zone two covers one year to three point six years in three bands. Zone three covers everything longer in eight bands. Four plus three plus eight makes fifteen bands.
N037: Put our homework bond in its band. One hundred crore of a Government bond, five years left, modified duration four. Five years falls in the four-point-three to five-point-seven year band, where the assumed yield change is zero point seven percent. What is its general market risk charge?
(pause 10 seconds)
N038: One hundred times four is four hundred. Multiply four hundred by zero point seven percent, zero point zero zero seven, and you get two point eight crore. A Government bond with zero credit risk and zero specific risk still needs two point eight crore of capital against rate moves.
N039: Every bond on the desk gets that rupee price-loss figure and drops into its band: bonds the bank owns are long positions that lose when rates rise, while short positions, such as a swap side that gains when rates rise, sit opposite them. Can a long and a short in the very same band cancel each other out completely?
(pause 4 seconds)
N040: Not completely. Two different bonds in the same band never move in lockstep, and that leftover mismatch is called basis risk. So RBI disallows a small slice of every match inside a band: five percent of the matched amount. That is the vertical disallowance, described as a small proportion of matched positions in each time band, the exact wording tested in December twenty twenty-four.
N041: Matched simply means the smaller of the two sides. Suppose one band holds long sensitivities of four crore and short sensitivities of three crore. The matched amount is three crore. Five percent of three, three times zero point zero five, gives a vertical disallowance of zero point one five crore, leaving one crore of net long to carry forward.
N042: Watch one classic trap here. Basel's maturity method, which India does not use, charges ten percent for vertical disallowance. India's duration method charges five percent.
N043: Now the leftovers from each band try to offset sideways across different bands, which triggers the horizontal disallowance, because rates at different maturities do not move together either. Keep the rates in two pairs: within zone one is forty percent, while within zone two or zone three is thirty percent.
N044: Across zones, matching two neighbouring zones, one with two or two with three, carries forty percent. Matching the far ends, zone one against zone three, carries one hundred percent, meaning you get no capital relief at all for that offset.
N045: The sequence is fixed: first inside each band, the vertical; second inside each zone; third between neighbouring zones; fourth between zone one and zone three. Whatever remains unmatched at the end is the net position, charged in full.
N046: Carry our one crore of net long forward to see the whole chain in action. Suppose zone one finishes with net long one crore, zone two has net short zero point six crore, and zone three has net short zero point two crore. Zones one and two are neighbours at forty percent. What is their disallowance?
(pause 8 seconds)
N047: The smaller side is zero point six. Multiply zero point six by forty percent, zero point four, and you get zero point two four crore. Zone one still has zero point four crore of net long left.
N048: Hold our tally for a second: we have zero point one five from inside the band and zero point two four from neighbouring zones one and two. Zones two and three are both short, so nothing matches between them. That leaves zone one's leftover zero point four of long against zone three's zero point two of short, the far ends at one hundred percent. What is the far-zone disallowance, and what is the final net position?
(pause 10 seconds)
N049: Matched is zero point two, and at one hundred percent the disallowance is zero point two crore. What stays unmatched, zero point two of long, is the net position charged in full: another zero point two crore. A horizontal disallowance case like this appeared in June twenty twenty-three.
N050: Add all four pieces together: vertical zero point one five, neighbouring zones zero point two four, far zones zero point two, and final net position zero point two. What is the total?
(pause 6 seconds)
N051: Zero point seven nine crore of general market risk. Notice how much the disallowances matter: the plain net position was only zero point two crore, yet the full charge is nearly four times that.
N052: That covers three of the four components RBI lists for general market risk: net position, vertical disallowance, and horizontal disallowance. The fourth is a separate charge for options whenever a bank holds them. And each currency gets its own maturity ladder, with no offsetting across different currencies.
N053: Quick practice inside one zone. Inside zone three, one band has a net long of zero point five crore and another has a net short of zero point three crore. What is the within-zone disallowance?
(pause 8 seconds)
N054: Matched is zero point three, and inside zone three the rate is thirty percent: zero point three times zero point three gives zero point zero nine crore. And which disallowance always runs first, vertical or horizontal?
(pause 4 seconds)
N055: Vertical, inside each band, always runs first. Say the rate-risk rule once out loud: duration times yield move times value into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across far ends.
[MIND MAP ON SCREEN: lesson-map node 3 "general market risk: duration × yield change × value · 15 bands, 3 zones · vertical 5 % · horizontal 40 / 30 / 30, 40, 100 % · net position"]
(pause 1 seconds)

**Chapter 4 · Shares, currencies, and turning it all into R-W-A**
N056: Now move from bonds to the other two market-risk shelves: listed shares and foreign exchange.
(pause 3 seconds)
N057: Listed shares held for trading carry two charges, both on the gross holding: eleven point two five percent for specific risk on the company, plus nine percent for general market risk on the stock market. Add them together and you get twenty point two five percent.
N058: Take forty crore of listed shares in the trading book. Forty times eleven point two five percent, zero point one one two five, is four point five crore. Forty times nine percent, zero point zero nine, is three point six crore. Together that is eight point one crore.
N059: Keep clear which shares sit here: listed shares held for trading. Shares in the bank's own subsidiaries, associates, and joint ventures, along with unlisted shares, belong in the banking book under credit risk.
N060: Now foreign exchange and gold. The net open position is what the bank is left holding in each foreign currency at day's end, bought minus sold, which the treasury module builds in full. The Board sets a ceiling on how much can stay open overnight, called the net overnight open position limit.
N061: Under today's rule, foreign exchange and gold open positions carry a hundred percent risk weight, meaning a nine percent capital charge. And RBI applies that nine percent to the limit or the actual open position, whichever is higher.
N062: RBI charges on the limit even when today's actual position is smaller because tomorrow morning the dealers are free to use the full limit, so capital must already sit behind what the bank is allowed to risk.
N063: Try one quick figure. A bank's overnight limit is eighty crore, and its actual open position at the close is fifty crore. What is the forex capital charge before scaling?
(pause 6 seconds)
N064: The higher of eighty and fifty is eighty. Eighty times nine percent, zero point zero nine, gives seven point two crore.
N064a: If an exam question asks for the risk weight on forex open positions, answer one hundred percent, since nine percent capital corresponds to a hundred percent weight. If it asks for market-risk RWA, the answer comes out higher, because RBI first scales the nine percent charge up. That is our next step.
N065: Remember also that this forex charge sits on top of credit-risk capital on the same currency deals: credit risk covers the counterparty defaulting, while market risk covers the exchange rate moving.
N066: One change is on its way: from April twenty twenty-seven, forex capital will shift to nine percent of the actual open position only, using the shorthand method of the larger of total net longs or total net shorts plus gold, excluding permanent overseas capital. It had not started on the thirty-first of December twenty twenty-six, the rule date for a May or June twenty twenty-seven paper, so use the higher of limit and actual, which came up in December twenty twenty-six.
N067: Now turn all three capital charges into market-risk RWA in two steps. First, RBI scales each class up using transition scaling factors in place since April twenty twenty-four: multiply the interest-rate charge by one point two, equity by two, and forex by one point one.
N068: Second, multiply that scaled total by twelve point five to get market-risk RWA. Twelve point five is simply one divided by Basel's eight percent minimum, converting a capital charge into an RWA number you can add straight to credit RWA.
N069: Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five, so if both appear in options, choose twelve point five.
N070: Run one scaling sum on your calculator. Interest-rate charge one crore, equity charge half a crore, forex charge two crore. What is the market-risk RWA?
(pause 12 seconds)
N071: Scale each piece first: one times one point two is one point two; zero point five times two is one; two times one point one is two point two. Add them: one point two plus one plus two point two equals four point four crore. Multiply four point four by twelve point five, and you get fifty-five crore of market-risk RWA.
N072: Do not memorise this next footnote for today's calculations, just recognise the direction if a current-affairs question mentions it. From April twenty twenty-seven, RBI's September twenty twenty-six Market Risk Directions introduce the simplified standardised approach, raising scaling factors to one point three, three point five, and one point two, and aligning specific risk rates to Basel's figures like zero point two five instead of zero point two eight, while keeping the duration ladder.
N072a: At that same April twenty twenty-seven date, credit valuation adjustment risk, CVA, the drop in a derivative's value when the other side's credit weakens, moves out of counterparty credit risk into its own separate Directions under a basic approach. For a May or June twenty twenty-seven paper, sums use today's method; the April changes can only come as a what-is-changing question.
N073: Quick recap before our full trading-desk case. What is the combined capital charge on listed shares held for trading?
(pause 4 seconds)
N074: Twenty point two five percent, eleven point two five specific plus nine general. And forex is nine percent of what?
(pause 4 seconds)
N075: The higher of the limit and the actual open position. So shares cost twenty point two five percent, forex nine percent on the higher of limit or actual. Then scale by one point two, two, and one point one, and multiply by twelve point five.
[MIND MAP ON SCREEN: lesson-map node 4 "equity 20.25 % · forex 9 % of the higher · × 1.2 / 2.0 / 1.1 · × 12.5 → R-W-A"]
(pause 1 seconds)

**A trading-desk case**
N076: Now price one complete bank trading desk at the close of a business day. Bonds have a specific risk charge of zero point five crore and a general market risk charge of two crore. Listed shares held for trading are twenty crore. Forex has a Board limit of one hundred crore and an actual open position of sixty crore. Let us work it in three steps.
(pause 1 seconds)
N077: Step one: work out the three raw charges before scaling. Bonds: zero point five plus two. Shares: twenty crore at twenty point two five percent. Forex: limit one hundred against actual sixty, at nine percent. Take your time.
(pause 15 seconds)
N078: Bonds: zero point five plus two equals two point five crore. Shares: twenty times twenty point two five percent, zero point two zero two five, gives four point zero five crore. Forex: the higher of one hundred and sixty is one hundred, and one hundred times nine percent is nine crore.
N079: Step two: apply the three scaling factors, one point two, two, and one point one, and add them up.
(pause 12 seconds)
N080: Bonds: two point five times one point two is three crore. Shares: four point zero five times two is eight point one crore. Forex: nine times one point one is nine point nine crore. Three plus eight point one plus nine point nine gives twenty-one crore.
N081: Step three: convert that twenty-one crore scaled charge into market-risk RWA.
(pause 8 seconds)
N082: Twenty-one times twelve point five equals two hundred and sixty-two point five crore of market-risk RWA, ready to add straight into the bank's total RWA alongside loans.
N083: Two traps were waiting there: charging forex on the sixty-crore actual instead of the higher hundred-crore limit, and multiplying by twelve point five before scaling.
N083a: One more desk, and this time only the ladder, because the paper has set the zones as a case. Vertical matching is done and cost zero point two seven crore. Here is what is left, in crore. Zone one: three and a half long, one and a half short. Zone two: one long, two point two short. Zone three: half long, one short.
N083b: Start inside each zone. What does the matching cost, and what is left in each?
(pause 25 seconds)
N083c: Zone one matches one and a half at forty percent: zero point six, and two long is left. Zone two matches one at thirty percent: zero point three, and one point two short is left. Zone three matches half at thirty percent: zero point one five, and half short is left. Together, one point zero five.
N083d: Now go across the zones, neighbours first and the far ends last. What does that cost, and what is left at the end?
(pause 25 seconds)
N083e: Zone one is two long and zone two is one point two short, so one point two matches at forty percent: zero point four eight. Zone two is now empty. Zone one still has zero point eight long, and zone three takes half of a crore from it at one hundred percent: zero point five. Zero point three long is left, and it is charged in full.
N083f: You have every piece now. Add them up for the general market risk charge, then scale it and turn it into RWA.
(pause 20 seconds)
N083g: The five pieces add to two point six crore. Scaled by one point two, that is three point one two. Times twelve point five: thirty-nine crore of RWA.

**Past-exam round**
N084: Now an eight-question exam round in recent paper style. Keep a rough count as we go. Question one: what is the exact name of the approach RBI prescribes for market-risk capital?
(pause 6 seconds)
N085: The standardised duration approach. Next, question two: under the duration method, what percentage of the matched position is the vertical disallowance?
(pause 6 seconds)
N086: Five percent. Next, question three: a bond has fifteen years left to maturity. What is its assumed change in yield?
(pause 6 seconds)
N087: Zero point six percent, which covers every band above seven point three years. Next, question four: how many time bands and how many zones sit in the duration maturity ladder?
(pause 6 seconds)
N088: Fifteen time bands in three zones. Next, question five: what is the specific risk charge on security receipts held in the trading book?
(pause 6 seconds)
N089: Thirteen and a half percent. Next, question six: a bank's total market-risk charge after scaling is eight crore. What is its market-risk RWA?
(pause 8 seconds)
N090: One hundred crore, from eight times twelve point five. Next, question seven: the Board's forex limit is sixty crore, while the actual open position at close is seventy-five crore. What is the forex capital charge before scaling?
(pause 8 seconds)
N091: Six point seven five crore: this time the actual seventy-five crore is higher, and seventy-five times zero point zero nine is six point seven five. Last one, question eight: which tier of capital was once allowed only for market risk and was abolished under Basel Three?
(pause 6 seconds)
N092: Tier Three capital. Whichever question slipped, you know where to look: what is charged, the duration sums, or the scaling step.

**The shelf from memory**
N093: The whole desk again, and this time you talk first. What is charged, and where?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N094: Bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach. Second, issuer risk?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N095: Specific risk is zero for Government, three life steps for good bonds, nine for unrated, and thirteen and a half for the weakest and security receipts. Third, rate risk?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N096: Duration times yield move times value, into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across the far ends, plus the net position in full. And fourth, shares, forex and the road to RWA?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N097: Shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 4 adds "market RWA"]

**Close**
N098: That closes the puzzle from the start of class: even a zero-credit-risk Government bond on the trading desk carries real capital once rates can move against it.
N099: One quick number to carry into next class. Suppose a bank's gross income, roughly its net interest income plus net other income, was three hundred crore, three hundred and sixty crore, and four hundred and twenty crore over the last three years. Work out the three-year average and keep it in mind.
N100: Next class we open the third Pillar One bucket: not borrowers, not market prices, but operational risk from people, systems, and processes failing, and how RBI prices it into capital.
N101: That is the bank's entire trading desk weighed. Keep that three-year average handy; in the next class it turns into capital.

## The questions
252. (B07) Approach prescribed by RBI for calculating market risk capital charge
452. (B07) RBI-adopted approach for computing capital adequacy for market risk
1245. (B07) Under the four components of General Market Risk capital charge, which correctly describes Vertical Disallowance?
1382. (B07) Under the Standardised Duration Method for general market risk on bonds, what formula is used to compute the capital charge?
1479. (B07) In the four components of general market risk capital charge, what is the correct description of vertical disallowance?
1607. (B07) Which approach does RBI prescribe for calculating Market Risk capital charge in India?
1640. (B07) Which approach is adopted by RBI for Market Risk capital adequacy calculation?
1660. (B07) Which method is adopted in India for calculating Market Risk as per RBI?
1744. (B07) Which approach does RBI use for Market Risk capital adequacy calculation?
1799. (B07) Case study on horizontal disallowance under market risk
2250. (B07) Which approach is recommended by RBI guidelines for calculating capital adequacy for market risk?
