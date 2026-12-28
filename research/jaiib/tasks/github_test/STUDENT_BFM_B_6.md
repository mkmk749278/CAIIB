# STUDENT_BFM_B_6: the whole subject as a student · B07 to B07b

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_BFM_B_6.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 6 of 12 of Module B. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

## The classes

### Class B07: The risk in the bank's own bonds: market-risk capital

**Warm-up**
N001: At four in the afternoon, bond yields jump twenty basis points, and a portfolio of Government of India securities sitting on your bank's trading desk drops in value before the closing bell, even though the Government will never default.
N002: That brings us straight back to last class's puzzle. A hundred crore of Government of India bonds held for trading carry zero credit risk weight. Does zero credit risk mean they need no capital at all?
(pause 4 seconds)
N003: No. The Government will not default, that part is true. Yet when interest rates rise, bond prices fall, and the bank loses money without anyone defaulting. That price-move loss is market risk, and RBI requires capital against it.
N004: Today we work out how much. By the end of class, you will turn a bank's bonds, shares, and currency positions into market-risk risk-weighted assets, RWA, ready to sit in the same capital jar as loans.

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
N018: No market-risk charge, because AFS sits in the banking book under credit risk. Keep one plain rule in your pocket: bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach.
[MIND MAP ON SCREEN: lesson-map node 1 "what's charged: H-F-T bonds and shares · forex and gold everywhere · daily · standardised duration"]
(pause 1 seconds)

**Chapter 2 · Who issued the bond? The specific risk charge**
N019: Now open the interest-rate shelf for those held-for-trading bonds. For every bond, RBI separates two distinct risks: first, whether this specific issuer could run into trouble, which is specific risk; second, how much the bond moves if general interest rates shift for everyone, which is general market risk. You calculate both charges and add them together.
(pause 3 seconds)
N021: Start with specific risk, which works like a compact credit weight set by who issued the bond and how much life it has left. Central and State Government securities carry zero percent.
N022: Notice you only need one three-step ladder by remaining life for good issuers. A bond that a State Government only guarantees takes zero point two eight percent up to six months, one point one three percent from six months to two years, and one point eight percent over two years.
N023: Investment-grade corporate bonds, rated triple A down to triple B, follow that same three-step ladder. Below that, double B and lower carry thirteen and a half percent, and unrated bonds carry nine percent.
N024: Add one quick line for foreign sovereigns and bad-loan paper: foreign governments rated triple A or double A take zero, double B to single B take nine percent, and below B or unrated take thirteen and a half percent. Security receipts, the paper an asset reconstruction company issues when it buys bad loans from a bank, also carry thirteen and a half percent.
N025: Your turn on the calculator; stop the video if you need longer. The trading desk holds fifty crore of a State-guaranteed bond with three years left. What is its specific risk charge?
(pause 10 seconds)
N026: Check your figure. Three years is over two years, so the rate is one point eight percent. Fifty times zero point zero one eight gives zero point nine crore, or ninety lakh.
N027: A few interest-rate derivatives carry no specific risk charge at all: interest-rate swaps, forward rate agreements, forex forwards, and general interest-rate futures, because no single bond issuer stands behind them. The one exception is a future on a specific bond, where that bond's issuer still matters.
N028: One Indian market rule to note: banks in India cannot sell short, meaning selling a security they do not own, except in derivatives and Central Government securities. So almost every short position you meet comes from those two.
N029: Quick check on specific risk. An unrated corporate bond in the trading book: what specific charge?
(pause 4 seconds)
N030: Nine percent. And a Central Government bond?
(pause 4 seconds)
N031: Zero, because the sovereign issuer is not in doubt. Picture specific risk in one line: it prices the issuer; Government zero, good bonds in three life steps, unrated nine, weakest and security receipts thirteen and a half.
[MIND MAP ON SCREEN: lesson-map node 2 "specific risk: by issuer and remaining life · Govt 0 · 0.28 / 1.13 / 1.80 · unrated 9 · BB and below 13.5"]
(pause 1 seconds)

**Chapter 3 · When rates move: the duration method**
N032: Now move to the second question for those same Government bonds: general market risk, the price swing when interest rates move across the economy.
(pause 3 seconds)
N033: A brief reminder from your JAIIB days: modified duration tells you roughly what percent a bond's price falls when its yield rises by one percentage point. The treasury module builds duration in full; here we simply plug it in.
N034: RBI measures how much a bond would lose if yields rise by a prescribed shock. The bond's sensitivity charge is simply modified duration, times the assumed yield change, times the bond's market value.
N034a: If the paper asks for the change in price as a percentage, put a minus sign in front of that same product. Yield up, price down.
N035: The assumed yield shock depends on how much life the bond has left. Up to one year, RBI assumes a full one percent yield move. From there it steps down gradually to zero point six percent for bonds with more than seven point three years left, because long-term yields swing less sharply than short-term rates and duration already magnifies length.
N036: Picture a shelf with fifteen time bands grouped into three zones. Zone one covers up to one year in four bands. Zone two covers one year to three point six years in three bands. Zone three covers everything longer in eight bands. Four plus three plus eight makes fifteen bands.
N037: Put our homework bond on that shelf. One hundred crore of a Government bond, five years left, modified duration four. Five years falls in the four-point-three to five-point-seven year band, where the assumed yield change is zero point seven percent. What is its general market risk charge?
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
N064a: If an exam question asks for the risk weight on forex open positions, answer one hundred percent, since nine percent capital corresponds to a hundred percent weight. If it asks for market-risk RWA, we run that nine percent charge through the two conversion steps coming up next.
N065: Remember also that this forex charge sits on top of credit-risk capital on the same currency deals: credit risk covers the counterparty defaulting, while market risk covers the exchange rate moving.
N066: Just recognise one future change without mixing it into today's sums: from April twenty twenty-seven, forex capital will shift to nine percent of the actual open position only, using the shorthand method of the larger of total net longs or total net shorts plus gold, excluding permanent overseas capital. For exams on rules up to December twenty twenty-six, use the higher of limit and actual, which came up in December twenty twenty-six.
N067: Now turn all three capital charges into market-risk RWA in two steps. First, RBI scales each class up using transition scaling factors in place since April twenty twenty-four: multiply the interest-rate charge by one point two, equity by two, and forex by one point one.
N068: Second, multiply that scaled total by twelve point five to get market-risk RWA. Twelve point five is simply one divided by Basel's eight percent minimum, converting a capital charge into an RWA number you can add straight to credit RWA.
N069: Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five, so if both appear in options, choose twelve point five.
N070: Run one scaling sum on your calculator. Interest-rate charge one crore, equity charge half a crore, forex charge two crore. What is the market-risk RWA?
(pause 12 seconds)
N071: Scale each piece first: one times one point two is one point two; zero point five times two is one; two times one point one is two point two. Add them: one point two plus one plus two point two equals four point four crore. Multiply four point four by twelve point five, and you get fifty-five crore of market-risk RWA.
N072: Do not memorise this next footnote for today's calculations, just recognise the direction if a current-affairs question mentions it. From April twenty twenty-seven, RBI's September twenty twenty-six Market Risk Directions introduce the simplified standardised approach, raising scaling factors to one point three, three point five, and one point two, and aligning specific risk rates to Basel's figures like zero point two five instead of zero point two eight, while keeping the duration ladder.
N072a: At that same April twenty twenty-seven date, credit valuation adjustment risk, CVA, the drop in a derivative's value when the other side's credit weakens, moves out of counterparty credit risk into its own separate Directions under a basic approach. Park both April twenty twenty-seven notes aside: for exams up to December twenty twenty-six, answer strictly from today's rules.
N073: Quick recap before our full trading-desk case. What is the combined capital charge on listed shares held for trading?
(pause 4 seconds)
N074: Twenty point two five percent, eleven point two five specific plus nine general. And forex is nine percent of what?
(pause 4 seconds)
N075: The higher of the limit and the actual open position. Put shares, forex, and RWA on one mental index card: shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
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
N083: Spot the two traps you avoided: charging forex on the sixty-crore actual instead of the higher hundred-crore limit, and multiplying by twelve point five before scaling.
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
N092: Tier Three capital. Check your tally; any slip shows exactly which shelf to glance back at, the scope, the duration ladder, or the scaling step.

**The shelf from memory**
N093: Now the whole desk, from your memory first. Say each line before I say it. Scope: what is charged, and where?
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
N101: That is the bank's entire trading desk weighed, band by band. Keep that three-year average handy; in the next OfficerOS class, it turns into capital.

### Class B07b: People, systems and floods: operational-risk capital and the full CRAR

**Warm-up**
N001: A teller accidentally credits the wrong account during month-end closing, or a core-banking server crashes for three hours on salary day. There is no defaulting borrower and no bond price moving, yet the bank still takes a real rupee hit.
N002: First, check your three gross-income figures from last class: three hundred crore, three hundred and sixty crore, and four hundred and twenty crore. What is the three-year average?
(pause 4 seconds)
N003: Add them to get one thousand and eighty crore, then divide by three: three hundred and sixty crore. Keep that number handy; in a few minutes we turn it straight into operational-risk capital.
N004: We have already priced two Pillar One buckets: credit risk from loans, and market risk from the trading desk. Today we price the third bucket, operational risk, and then pour all three together to read a bank's full capital adequacy ratios.

**Chapter 1 · What it is, and the income it's measured on**
N005: Start with RBI's exact definition of operational risk: the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
N006: Picture everyday branch reality: a teller paying the wrong account, an internal staff fraud, a server crash during month-end, or a fire or flood in a branch. None of those has a market price or a borrower, yet each one costs the bank money.
N007: Notice one sharp boundary: one risk sits inside operational risk, and two sit outside. Fines, penalties, and lawsuits, which are legal risk, sit inside. What about losing customers because of bad press: is reputational risk inside operational risk too?
(pause 4 seconds)
N008: No. Reputational risk is excluded, and so is strategic risk, meaning a poor business decision. Neither gets an operational-risk capital charge.
N008a: Before you calculate anything, though, what does the Basel paper want a bank to look at? A recalled question gave three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.
N009: Sizing operational risk poses a puzzle because there is no loan amount or bond value to weigh. Basel's practical answer is that the bigger a bank's day-to-day business, the more can go wrong, so it measures bank size through gross income.
N010: Gross income is net interest income plus net non-interest income from fees, commissions, and trading. Two words decide exam questions here: it is taken before provisions and before operating expenses.
N011: That is why RBI gives a working formula starting from the bottom line of the profit and loss account. Take net profit, add back provisions and contingencies, add back operating expenses, and then subtract a short list of one-off items.
N012: Group those one-off exclusions in two quick threes. First, one-off gains on the books: profit from selling bank property like an old branch building, realised profit from selling banking-book securities such as held-to-maturity bonds, and earlier years' provisions written back. Second, windfalls: money won in a legal settlement, insurance payouts or claims, and any other extraordinary item.
N013: We strip them out because they do not come from running the bank every day, so they tell you nothing about day-to-day operational scale.
N014: Try one on your calculator in two short steps, at your own pace; pause whenever you need to. First, the add-back side: net profit is one hundred and twenty crore, provisions and contingencies are ninety crore, and operating expenses are two hundred and fifty crore.
(pause 30 seconds)
N014a: Now the three one-offs sitting inside income to subtract: fifteen crore profit from selling an old building, twenty-five crore from selling held-to-maturity bonds, and ten crore of last year's provision written back. What is the gross income?
(pause 15 seconds)
N015: Check your figure. Add back first: one hundred and twenty plus ninety is two hundred and ten, plus two hundred and fifty gives four hundred and sixty crore. Now subtract the three one-offs, fifteen plus twenty-five plus ten, which is fifty crore. Gross income is four hundred and ten crore.
N016: Notice the bond detail. Held-to-maturity bonds sit in the banking book, so their sale profit comes out; a profit from held-for-trading bonds would stay in. Which items are excluded from gross income came up in December twenty twenty-six.
N016a: Do not let one tricky exam phrase trip you up. Gross of provisions means provisions were never subtracted, so they stay added back to net profit. Even if an option says gross income is taken before provisions and operating expenses, or excludes deductions for them, nothing is cut for provisions or operating costs; only the one-off list is subtracted.
N017: Quick boundary check. A regulatory fine paid by the bank: inside operational risk or outside?
(pause 4 seconds)
N018: Inside, because fines belong to legal risk. And provisions made during the year: added back to net profit, or left out?
(pause 4 seconds)
N019: Added back, because gross income is measured before provisions. Keep one plain line for this first piece: operational risk is people, processes, systems, and outside events; legal is in, strategic and reputational are out; gross income adds back provisions and expenses, and strips out one-offs.
[MIND MAP ON SCREEN: lesson-map node 1 "operational risk: processes, people, systems, external events · legal in · strategic and reputational out · gross income = net profit + provisions + operating expenses − one-offs"]
(pause 1 seconds)

**Chapter 2 · The approach India uses: the Basic Indicator Approach**
N020: Now turn gross income into an actual capital charge. Today, every commercial bank in India uses the Basic Indicator Approach, BIA, the simplest of Basel's operational-risk methods.
(pause 3 seconds)
N022: The BIA rule is straightforward: fifteen percent of the average annual gross income of the previous three years. That fifteen percent is called alpha, and Basel fixed it.
N023: Bring back your three hundred and sixty crore average from the start of class. What is the BIA capital charge, and what is the operational-risk RWA?
(pause 10 seconds)
N024: Three hundred and sixty times fifteen percent, zero point one five, gives fifty-four crore of capital charge. Multiply fifty-four by twelve point five, just as we did for market risk, and you get six hundred and seventy-five crore of operational-risk RWA.
N024a: Why twelve point five? It is one hundred divided by eight, from Basel's eight percent minimum. India asks for nine, but RBI's rule still uses the same twelve point five.
N025: Now look at what happens when one of the three years goes badly. Suppose gross income was four hundred crore, then minus forty crore, then five hundred crore. What happens to that negative year?
(pause 4 seconds)
N026: It is dropped completely, out of the total and out of the count. Under BIA, only positive years count, and you divide by the number of positive years, which here is two.
N027: Work it cleanly: fifteen percent of four hundred is sixty crore, and fifteen percent of five hundred is seventy-five crore. Sixty plus seventy-five is one hundred and thirty-five crore; divide by two positive years, and the capital charge is sixty-seven point five crore.
N028: Two classic wrong options always wait here: dividing one hundred and thirty-five by three to get forty-five crore, or keeping the minus forty in to get forty-three crore. Both wrongly treat the negative year as if it counted.
N029: Sometimes the exam flips the formula around, just as it did in June twenty twenty-six: if average gross income is three hundred crore and the BIA charge is forty-five crore, what is alpha?
(pause 5 seconds)
N030: Forty-five divided by three hundred is zero point one five, or fifteen percent. Under BIA, alpha is always fifteen percent.
N031: One quick edge check. If a bank's gross income in one year is exactly zero, does that year stay in the three-year count?
(pause 4 seconds)
N032: No, zero is dropped just like a negative year. And what multiplier turns the operational-risk charge into RWA?
(pause 4 seconds)
N033: Twelve point five, matching market risk. Hold one crisp rule for India's current method: under the Basic Indicator Approach, take fifteen percent of positive three-year gross income, drop zero or negative years from both sum and count, then multiply by twelve point five.
[MIND MAP ON SCREEN: lesson-map node 2 "B-I-A: 15 % × average positive gross income, 3 years · bad years out of sum and count · × 12.5"]
(pause 1 seconds)

**Chapter 3 · Basel's other approaches, and the one coming next**
N034: Now look at Basel Two's other two operational-risk methods, which Indian banks never adopted in practice yet the CAIIB paper still tests regularly. The first is the Standardised Approach, TSA.
(pause 3 seconds)
N036: Under TSA, instead of one flat fifteen percent, the bank splits its operations into eight business lines, and each line's gross income gets its own percentage, called beta: riskier lines carry a higher beta.
N037: Memorise the eight betas as a simple three, two, three pattern: three lines at eighteen percent, two at fifteen, and three at twelve. The three at eighteen percent are corporate finance, trading and sales, and payment and settlement, where deals are big and flows move fast.
N038: The two in the middle at fifteen percent are commercial banking and agency services.
N039: And the three at twelve percent are retail banking, asset management, and retail brokerage, built on many smaller, steadier accounts.
N039a: Keep three frequent mapping clues clear. Corporate finance covers big advisory deals like mergers, underwriting, and public share issues. Commercial banking covers business lending, including project finance, trade finance, factoring, and bank guarantees.
N039c: And agency services covers acting as a neutral caretaker for clients: holding securities in custody, managing escrow accounts, or serving as paying agent on a company's bonds.
N039b: If an activity cannot be mapped cleanly to any single line, it goes to the business line with the highest capital charge, so a bank cannot park it somewhere cheap.
N040: Try one TSA year on your calculator. Retail banking gross income is five hundred crore, commercial banking is four hundred crore, and trading and sales is one hundred crore. What is that year's charge?
(pause 12 seconds)
N041: Retail at twelve percent: five hundred times zero point one two is sixty crore. Commercial banking at fifteen percent: four hundred times zero point one five is sixty crore. Trading and sales at eighteen percent: one hundred times zero point one eight is eighteen crore. Add them: one hundred and thirty-eight crore for that year, and the bank averages three such years.
N042: Spot one sharp difference from BIA. Inside a single year under TSA, a negative business line offsets positive lines in full. If the whole year's combined sum still turns negative, that year counts as zero in the numerator and stays in the three-year divisor. For instance, if three TSA years give charges of one hundred, minus twenty, and eighty crore, you count minus twenty as zero, add one hundred plus zero plus eighty for one hundred and eighty, and divide by three to get sixty crore, whereas BIA would divide by two.
N043: Quick comparison that appeared in December twenty twenty-five: how many percentage points apart are the betas for payment and settlement and agency services?
(pause 5 seconds)
N044: Eighteen percent minus fifteen percent: three percentage points.
N045: Basel Two's third method is the Advanced Measurement Approach, AMA, where a bank builds its own internal loss model using its own loss history, subject to supervisory approval.
N045a: Two headline numbers to remember for AMA: the model must meet a ninety-nine point nine percent confidence level over a one-year holding period, and insurance can cut the capital charge by up to twenty percent. A later operational-risk class picks up the loss-data governance side.
N045c: What goes into such a model? Four kinds of input: the bank's own losses, losses of other banks, scenarios that experts imagine, and how the business and its controls look today. From them the model estimates three things: how likely an event is, how much it could cost, and how much the controls take away.
N045d: And how small a loss must the bank still write down? Under RBI's Advanced Measurement guidelines the cut-off could not be more than fifty thousand rupees. That figure was asked in December twenty twenty-six. In the new rules from April twenty twenty-seven, it is one lakh.
N045b: Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
N046: Now one future footnote to keep separate from today's BIA sums. From April twenty twenty-seven, RBI replaces BIA with Basel Three's new standardised approach, with no parallel run. It applies to commercial banks, excluding small finance banks, local area banks, payments banks, and regional rural banks.
N047: Instead of gross income, the April twenty twenty-seven method starts from a three-part size measure called the business indicator, built from interest, services and fees, and financial trading gains or losses. That indicator then climbs a three-slab staircase just like income tax.
N048: The three marginal slabs are easy to hear: the first eight thousand crore at twelve percent; the slice above eight thousand up to two lakh forty thousand crore at fifteen percent; and anything above two lakh forty thousand crore at eighteen percent.
N049: Test how that income-tax staircase works on a bank with a business indicator of ten thousand crore. What is its business indicator component?
(pause 10 seconds)
N050: The first eight thousand crore at twelve percent, zero point one two, is nine hundred and sixty crore. Only the remaining two thousand crore pays fifteen percent, zero point one five, which is three hundred crore. Together, one thousand two hundred and sixty crore.
N051: Next, the bank's own ten-year loss record adjusts that component through an internal loss multiplier. If the bank's loss figure equals the component, the multiplier is one; heavier losses push it above one, and a cleaner record pulls it below one.
N051a: Smaller banks in the first slab, and larger banks without five years of high-quality loss data, simply hold the business indicator component itself. Just like before, the final charge multiplies by twelve point five to become RWA.
N052: Keep the date boundary firm: for any exam testing rules up to December twenty twenty-six, India's active method is BIA at fifteen percent.
N053: Quick contrast check. Under Basel Two's TSA, what is the beta for retail banking?
(pause 4 seconds)
N054: Twelve percent. And under the April twenty twenty-seven approach, what is the slab rate on the first eight thousand crore?
(pause 8 seconds)
N055: Twelve percent again: two twelves from two different rulebooks, so keep them distinct. Sum up the other methods in one clean line: Standardised splits eight lines at eighteen, fifteen, and twelve; Advanced uses the bank's own ninety-nine point nine percent model; from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs.
[MIND MAP ON SCREEN: lesson-map node 3 "T-S-A: 8 lines, 18 / 15 / 12 · A-M-A: own model, 99.9 %, insurance 20 % · coming 2027: business indicator, slabs 12 / 15 / 18, loss multiplier"]
(pause 1 seconds)

**Chapter 4 · All three jars together**
N056: Now pour all three Pillar One risks together into one total RWA and check the bank's capital ratios.
(pause 3 seconds)
N057: Total RWA equals credit RWA, plus the market-risk capital charge times twelve point five, plus the operational-risk capital charge times twelve point five.
N058: Watch the one trap that catches tired candidates: credit risk already arrives as RWA, while market and operational risk arrive as capital charges. Multiply only the two charges by twelve point five, never credit RWA.
N058a: So read the label on every figure. If the paper already gives market and operational RWA, not charges, just add the three.
N059: Try one quick build. Credit RWA is five thousand crore, the market-risk charge, already scaled, is twenty crore, and the operational-risk charge is forty crore. What is the bank's total RWA?
(pause 10 seconds)
N060: Add the two charges first: twenty plus forty is sixty crore. Multiply sixty by twelve point five to get seven hundred and fifty crore. Add credit RWA of five thousand crore, and total RWA is five thousand seven hundred and fifty crore.
N061: Adding the two charges before multiplying by twelve point five saves keystrokes and gives the exact same answer.
N062: That exact formula, credit RWA plus twelve point five times the sum of market and operational charges, came up in December twenty twenty-five.
N063: Now lay our capital ratios from the capital-stack class beside total RWA: common equity Tier One at least five and a half percent, Tier One at least seven percent, and total capital at least nine percent.
N064: Add the two and a half percent capital conservation buffer, funded entirely in common equity, and the full marks rise to eight percent, nine and a half percent, and eleven and a half percent.
N065: Quick reminder check: can a bank use Tier Two capital to fill a capital conservation buffer shortfall?
(pause 4 seconds)
N066: No, only common equity can fill the buffer. And whenever a ratio falls short, the rupee shortfall is simply the missing percentage times total RWA.
N067: Lock this whole assembly into one line: credit arrives as RWA already; multiply only market and operational charges by twelve point five, add them up, and check five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
[MIND MAP ON SCREEN: lesson-map node 4 "total R-W-A = credit + 12.5 × (market + operational charges) · ratios 5.5 / 7 / 9 · with buffer 8 / 9.5 / 11.5 · shortfall = gap × R-W-A"]
(pause 1 seconds)

**A bank's year-end case**
N068: Now put everything together on one year-end bank. Credit RWA is eight thousand seven hundred and fifty crore, the market-risk charge, already scaled, is forty crore, and the operational-risk charge is sixty crore. On the capital side, common equity is seven hundred and fifty crore, additional Tier One is one hundred and fifty crore, and Tier Two is two hundred crore. Let us solve it in three steps.
(pause 1 seconds)
N069: Step one: work out the bank's total RWA from credit eight thousand seven hundred and fifty, market charge forty, and operational charge sixty.
(pause 10 seconds)
N070: Forty plus sixty is one hundred crore of charges. One hundred times twelve point five is one thousand two hundred and fifty crore. Add credit RWA of eight thousand seven hundred and fifty, and total RWA is a clean ten thousand crore.
N071: Step two: calculate all three capital ratios on that ten thousand crore of RWA, using common equity seven hundred and fifty, additional Tier One one hundred and fifty, and Tier Two two hundred.
(pause 12 seconds)
N072: Common equity is seven hundred and fifty over ten thousand: seven and a half percent. Tier One is seven hundred and fifty plus one hundred and fifty, nine hundred crore: nine percent. Total capital is nine hundred plus two hundred, one thousand one hundred crore: eleven percent.
N073: Step three: does this bank clear the minimums, and does it clear the capital conservation buffer? If it falls short, by how many crore, and in which kind of capital?
(pause 10 seconds)
N074: It clears all three minimums comfortably: seven and a half beats five and a half, nine beats seven, and eleven beats nine. With the buffer, however, every single ratio is half a percent short of eight, nine and a half, and eleven and a half. Half a percent of ten thousand crore is fifty crore of common equity needed. Here all three gaps match because additional Tier One and Tier Two are already full; when one ratio lags further behind than the others, the biggest gap sets how much capital the bank must raise, which we drill next class.
N075: Spot the two traps you just beat: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.

**Past-exam round**
N076: Now a ten-question exam round across every operational-risk angle. Keep a tally as we go. Question one: gross income over three years is two hundred crore, zero, and three hundred crore. What is the BIA capital charge?
(pause 10 seconds)
N077: Thirty-seven point five crore: drop the zero year, average two hundred and three hundred over two years to get two hundred and fifty crore, then multiply by fifteen percent. Next, question two: under TSA, commercial banking gross income is two hundred and forty crore. What is that line's charge?
(pause 8 seconds)
N078: Thirty-six crore, from two hundred and forty times fifteen percent, zero point one five. Next, question three: a bank finances a power project. Which TSA business line does it belong to, and what is its beta?
(pause 6 seconds)
N079: Commercial banking at fifteen percent, because project finance is business lending. Next, question four: how many business lines does TSA use?
(pause 5 seconds)
N080: Eight business lines. Next, question five: under AMA, what confidence level must the bank's internal model meet?
(pause 5 seconds)
N081: Ninety-nine point nine percent over a one-year horizon. Next, question six: a bank receives an insurance claim payout after a branch fire. Does that stay in gross income?
(pause 5 seconds)
N082: No, insurance claims are stripped out as one-off items. Next, question seven: under TSA, one year's combined total across all eight lines comes out negative. How does that year count in the three-year average?
(pause 6 seconds)
N083: It counts as zero in the sum, and still stays in the three-year divisor. Question eight: from April twenty twenty-seven, what replaces BIA for commercial banks in India?
(pause 6 seconds)
N084: Basel Three's new standardised approach, built on the business indicator. Question nine: which of these is not one of Basel Two's operational-risk methods? Basic Indicator, Standardised, foundation internal ratings-based, or Advanced Measurement?
(pause 6 seconds)
N084a: Foundation internal ratings-based. Last, question ten: one desk of a bank works as escrow agent and paying agent for corporate bonds, with gross income of one hundred and sixty crore. Which business line is it, which beta, and what is that desk's charge for the year?
(pause 12 seconds)
N084b: Agency services, fifteen percent, so twenty-four crore. Check your score; any miss points straight to either the gross-income exclusions or the beta and slab numbers.

**The jars from memory**
N085: From your memory first. Say each line before I say it. What is operational risk, and how is gross income built?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N086: People, processes, systems, and outside events; legal stays in, strategic and reputational stay out; and gross income adds back provisions and expenses while stripping out one-offs. India's charge today?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N087: The Basic Indicator Approach: fifteen percent of positive three-year gross income, dropping any zero or negative year from both sum and count, then times twelve point five. The other rulebooks?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N088: TSA splits eight lines in a three, two, three pattern at eighteen, fifteen, and twelve; AMA runs a ninety-nine point nine percent model; and from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs. And all three buckets together?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N089: Credit is RWA already; multiply only the market and operational charges by twelve point five, then measure against five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 4 adds "operational RWA · CRAR"]

**Close**
N090: With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.
N091: One quick sum to carry into next class. Take tonight's year-end bank: total capital of one thousand one hundred crore on total RWA of ten thousand crore. Suppose next year its total RWA grows by twenty-five percent while its capital does not change. Work out its new total capital ratio and check whether it still clears nine percent.
N092: Next class we put one complete bank on a single page and work five full exam-style questions in a row, combining every capital trap from these last four classes.
N093: Three risk buckets, one ratio ruler, and a bank fifty crore short of its buffer. Bring that bank with you; next time on OfficerOS, it sits a full exam paper.
