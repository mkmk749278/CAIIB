# Write the notes of one class: CAIIB Bank Financial Management · class C05: Bond Price, YTM, Current Yield and Dirty Price Sums · 2027-01-01 20:23 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {"p": "text"} · {"key": "the one line to remember"} · {"trap": "text"} · {"head": ["…","…"], "row": [["…","…"], …]} a table of two or three columns, 3 to 7 rows ·
{"map": {"root": "…", "arms": [["name", ["leaf", …]], …]}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]} two things against each other ·
{"rungs": [["name", "figure or word", "why"], …], "mid": 2} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{"calc": {"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}} · {"steps": [["Step", "what to do"], …]} · {"ask": ["…", …]} numbered questions or answers · {"gaps": [["question", "short answer"], …]}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "C05", "video" and "rule" exactly as: {"video": "Z5-1DJ82w5g", "rule": "Rules as at 31 December 2026"}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{"id": "A01", "title": "Forex buying and selling rates", "line": "Pick the side, build the four rates, name the rate for any deal.", "video": "…", "rule": "FEDAI Rules, 10th edition, as at 31 Dec 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Whose price? The bank’s", "arms": [
      ["Which side?", ["In: the bank buys", "Out: the bank sells", "B for buying, B for below"]],
      ["Which rung?", ["TT: money moves together", "Bill means burden: one rung further out", "Collection means TT buying"]],
      ["Which margin?", ["The bank sets its own", "Buying: taken off the bid", "Selling: added to the ask, then the bill margin on TT selling"]],
      ["Deal undone?", ["Flip the side, on TT", "Unpaid import bill: no flip", "A booked contract beats the board"]]]}}]},
  {"t": "Which side of the counter?", "at": 79, "b": [
    {"p": "The rate on the board is the **bank’s** price, not the customer’s. So ask one thing: is the foreign currency coming in, or going out?"},
    {"sides": [["Dollars come in", "Bank buys", "It pays fewer rupees. An exporter’s bill, money a son sends home."], ["Dollars go out", "Bank sells", "It takes more rupees. College fees abroad, an importer paying his supplier."]]},
    {"key": "B for buying, B for below: the buying rate is the lower number."},
    {"trap": "“The father is **buying** dollars, so he gets the buying rate.” No. His dollars leave the bank, so the bank sells. He pays the higher rate."}]},
  {"t": "The ladder: five rungs", "at": 235, "b": [
    {"p": "Market today: 85.40 bid, 85.42 ask. The bank adds its own margin on both sides."},
    {"rungs": [["Bill selling", "85.6337", "Import bill: documents to handle"], ["TT selling", "85.5054", "Money goes out, nothing more to do"], ["Market", "85.40 / 85.42", "Bid and ask. The gap is the spread: 2 paise"], ["TT buying", "85.3573", "Dollars already in the Nostro"], ["Bill buying", "85.2719", "Bank pays now, dollars come weeks later"]], "mid": 2},
    {"key": "TT sits next to the market. Bill means burden, so one rung further out."}]},
  {"t": "Build the two buying rates", "at": 509, "b": [
    {"p": "Turn the margin into a multiplier: divide it by 100, then take it from 1. Both buying rates come off the **bid**."},
    {"calc": {"t": "TT buying, margin 0.05%", "keys": ["85.40", "×", "0.9995", "="], "a": "85.3573"}},
    {"calc": {"t": "Bill buying, margin 0.15%", "keys": ["85.40", "×", "0.9985", "="], "a": "85.2719"}},
    {"p": "The exporter’s bill of 40,000 dollars, bought today:"},
    {"calc": {"t": "Rupees for the exporter", "keys": ["40000", "×", "85.2719", "="], "a": "₹34,10,876", "note": "Before the interest for the waiting days, which is charged separately."}}]},
  {"t": "Build the two selling rates", "at": 475, "b": [
    {"p": "Selling is a staircase. First the ask becomes TT selling. Then bill selling is built **on TT selling**."},
    {"calc": {"t": "TT selling, margin 0.10%", "keys": ["85.42", "×", "1.001", "="], "a": "85.50542", "note": "On the board: 85.5054. Carry the full figure to the next step."}},
    {"calc": {"t": "Bill selling, margin 0.15%", "keys": ["85.50542", "×", "1.0015", "="], "a": "85.6337"}},
    {"calc": {"t": "The father’s 18,000 dollars", "keys": ["18000", "×", "85.5054", "="], "a": "₹15,39,097.20"}},
    {"trap": "85.5481 means you added the bill margin to the ask. If a question names another base, follow the question."}]},
  {"t": "Which rate for which deal", "at": 694, "b": [
    {"row": [["Money received from abroad", "TT buying"], ["Export bill bought, discounted or negotiated", "Bill buying"], ["Export bill sent on collection, once the dollars arrive", "TT buying"], ["Money sent abroad", "TT selling"], ["Advance payment for an import", "TT selling"], ["Import bill paid (retired)", "Bill selling"], ["Any of these with a forward contract", "The contract rate"]], "head": ["The deal", "The rate"]},
    {"trap": "Collection looks like a bill, so many write bill buying. But the bank pays only after the money has come. It waits for nothing: **TT buying**."}]},
  {"t": "When a deal goes wrong", "at": 809, "b": [
    {"key": "Undo means flip, on TT."},
    {"row": [["Export bill bought, buyer does not pay", "TT selling"], ["His dollars come after all", "TT buying, or the contract rate"], ["Forward purchase contract cancelled on its date or after", "TT selling"], ["Forward sale contract cancelled on its date or after", "TT buying"], ["Import bill paid under an LC, importer does not pay", "Bill selling, or the contract rate"]], "head": ["What happened", "The rate"]},
    {"p": "The last row is **not** an undo: the bank did sell the dollars, and the sale stands."},
    {"p": "Turning unpaid dollars into a rupee debt is called **crystallisation**. Each bank’s own policy sets the day; in a sum, the case gives it."}]},
  {"t": "One full case, as asked today", "at": 1110, "b": [
    {"p": "An importer retires a bill for **25,000 dollars**. No forward contract. Market 84.60 / 84.64. Margins: TT selling 0.15%, bill selling 0.20%, TT buying 0.05%."},
    {"steps": [["Side and rung", "Dollars go out, import bill: bill selling."], ["TT selling", "84.64 × 1.0015 = 84.76696"], ["Bill selling", "× 1.002 = 84.9365"], ["Rupees", "25,000 × 84.9365 = **₹21,23,412.50**"]]},
    {"trap": "The TT buying margin is given only to tempt you. And 84.8093 is the planted option: the bill margin put straight on the ask."}]},
  {"t": "Your turn: six questions", "at": 1255, "b": [
    {"p": "Answer all six on paper first. The next page has the answers."},
    {"ask": ["Market 84.60 / 84.64, TT buying margin 0.05%. A customer receives 10,000 dollars. How many rupees?", "An exporter cancels his forward purchase contract on the due date. Which rate?", "True or false: FEDAI fixes the margin banks charge.", "The bank negotiates an export bill today. Which rate?", "Bill selling margin 0.20%. What do you multiply TT selling by?", "Which rate is the lowest on the board, and why?"]}]},
  {"t": "The answers, with the reason", "at": 1255, "b": [
    {"ask": ["**₹8,45,577.** Dollars come in, already in the Nostro: 84.60 × 0.9995 = 84.5577, then × 10,000.", "**TT selling.** The bank had agreed to buy, so it undoes that by selling.", "**False.** FEDAI says which rate fits which deal. Each bank sets its own margin.", "**Bill buying.** The bank pays now and waits weeks for the dollars.", "**1.002.** Divide the percent by 100 and add it to 1.", "**Bill buying.** The bank carries the bill until the money arrives, so it pays least."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1428, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [["Dollars in, dollars out?", "In: buys. Out: sells"], ["Which number is buying?", "The lower one"], ["Five rungs, top first?", "Bill selling, TT selling, market, TT buying, bill buying"], ["Bill selling is built on?", "TT selling, not the ask"], ["0.15% up, 0.15% down?", "× 1.0015, × 0.9985"], ["Export bill on collection?", "TT buying"], ["A deal is undone?", "Flip the side, on TT"], ["Unpaid import bill?", "No flip: bill selling"], ["He has a booked contract?", "The contract rate"]]}]}
 ]}


## The words of this class: [second] line
## Warm-up
[0] This afternoon RBI raises the policy repo rate. Meera, South Bank's bond dealer in Chennai, watches her government bonds on screen drop in market value even though every bond still pays the exact same coupon.
[15] Does a fixed coupon keep a bond's value flat, or do higher interest rates push bond prices straight down?
[26] Keep that guess. First, last class's homework: the launch years of NDS, RTGS, NDS-OM and NEFT. Say all four before I do.
[42] NDS in February two thousand two, RTGS in March two thousand four, NDS-OM in August two thousand five, and NEFT in November two thousand five.
[53] And reaching back two classes to reserves: what percentage of NDTL must commercial banks hold as SLR today?
[65] Eighteen percent of NDTL, in cash, gold, excess CRR, Standing Deposit Facility or SDF balances parked overnight with RBI, or unencumbered approved securities.
[82] Bonds keep returning across exam cycles: bond cases in December twenty twenty-three, current-yield sums in July twenty twenty-four, and full blocks on G-secs and STRIPS in June and December twenty twenty-six.
[95] Tonight we cover the types of bonds, price them on a basic calculator, and work through current yield, YTM, dirty price, and the yield curve.
## Opening Branch Moment
## Chapter 1 · The Bond Family, Varieties, SLR, and Categories
[105] Start with the basics. A bond is a tradable loan where the investor is a creditor, not an owner, earning periodic interest and principal at maturity.
[115] Sovereign Government Securities, or G-secs, carry virtually zero default risk and are called gilt-edged securities.
[122] The Central Government issues Treasury Bills of ninety-one, one hundred eighty-two, and three hundred sixty-four days, Cash Management Bills under ninety-one days, and dated securities from three up to fifty years.
[136] Older guides still print five to forty years for dated G-secs; go by today's calendar of three to fifty years. RBI's Public Debt Office keeps the register.
[146] State Governments issue only dated bonds: State Government Securities, formerly called State Development Loans. They also pay half-yearly coupons on a face value of one hundred rupees.
[158] December twenty twenty-five set these as three statements to judge together, so keep every distinction crisp.
[165] RBI sells them in auctions on e-Kuber, RBI's core banking platform. Small investors may bid non-competitively up to five percent of a Central issue and ten percent of a State issue, allotted at the weighted average price.
[180] Banks hold gilt-edged paper beyond their SLR minimum because it keeps the book safe and liquid, earns a steady coupon, and can be sold any day. June twenty twenty-six asked that directly.
[193] Note the holiday rule: a coupon falling on a holiday is paid on the next working day, while a maturity redemption is paid on the previous working day.
[202] Now walk through all seven bond varieties in two clean groups.
[206] First, fixed-rate bonds pay a constant coupon. Second, floating-rate bonds reset periodically to a Treasury Bill benchmark plus a fixed spread.
[216] Third, zero-coupon bonds pay no periodic interest; they are issued at a discount and redeemed at par, removing reinvestment risk completely.
[226] Fourth, STRIPS, Separate Trading of Registered Interest and Principal of Securities, splits each half-yearly coupon and final principal into standalone zero-coupon G-secs.
[239] STRIPS no longer cover only Central G-secs, since twelfth June twenty twenty-five.
[244] All transferable SLR Central G-secs qualify, plus fixed-coupon State Government Securities with up to fourteen years left and at least one thousand crore rupees outstanding.
[255] The reverse step is reconstitution: reassembling the stripped pieces back into the original G-sec on e-Kuber. STRIPS and reconstitution appeared repeatedly in December twenty twenty-six.
[268] How many pieces do you get? A five-year bond pays ten half-yearly coupons. So ten coupon pieces, and one more for the principal. Eleven. And RBI does not auction them. They are only cut out of a bond that already exists.
[283] A bank may strip eligible G-secs held in its available-for-sale or trading portfolios, the AFS and FVTPL of our first class, and stripping itself books no profit or loss.
[295] Now the last three varieties, which add special features. Fifth, callable bonds let the issuer redeem early when rates fall, while putable bonds let the investor exit early when rates rise.
[307] Sixth, step-up bonds raise coupons on preset triggers. Seventh, convertible debentures turn debt into equity shares, lowering the issuer's debt burden.
[318] Now separate SLR from non-SLR. Approved SLR securities are unencumbered Central dated G-secs, T-Bills, CMBs, State Government Securities, and STRIPS.
[330] Corporate bonds, debentures, and special securities such as oil or fertiliser bonds are non-SLR.
[336] Banks must hold every security in electronic form, whether G-sec or corporate debt, listed or privately placed. G-secs sit in RBI's SGL account, corporate debt in a demat account.
[349] Break one major outdated trap: old books still teach three equal buckets of HTM, AFS, and HFT.
[358] Under RBI's consolidated twenty twenty-five Directions, the three investment categories are Held to Maturity, HTM; Available for Sale, AFS; and Fair Value Through Profit and Loss, FVTPL, with Held for Trading, HFT, sitting as a sub-category inside FVTPL.
[378] Quick check on bonds and SLR. First: do corporate bonds ever count toward a bank's SLR?
[389] No, corporate bonds are non-SLR. Second: can a bank hold privately placed corporate debentures in physical certificate form?
[402] No, banks must hold all investments strictly in demat form. Third: can a fixed-coupon State Government Security with ten years left and two thousand crore rupees outstanding be stripped today?
[419] Yes, since twelfth June twenty twenty-five, fixed-coupon State Government Securities up to fourteen years and at least one thousand crore rupees qualify.
[428] G-secs count for SLR, corporate and special bonds do not. Everything sits in demat, and HFT lives inside FVTPL.
## Chapter 2 · Bond Price: Present Value of Cash Flows
[438] Now let us solve Meera's opening puzzle. Quick bridge: what are today's three investment categories?
[449] HTM, AFS, and FVTPL, with HFT inside FVTPL.
[455] A bond's fair price equals the present value of all future cash flows, discounted at its Yield to Maturity, or YTM. That is the yearly return you get if you buy today and keep the bond to the end.
[468] To discount on an ordinary basic calculator without a power key, simply divide repeatedly by one plus the periodic rate.
[476] When market yields rise, the denominator grows, every discounted cash flow shrinks, and the bond price falls. When yields fall, prices rise, but incoming coupons must be reinvested at lower rates.
[489] Never assume a one-for-one shortcut: a one percent rate hike does not cut every bond price by one percent; the exact drop depends on maturity and duration, which we measure next class.
[502] That settles Meera's screen: her coupon stayed fixed, while RBI's rate hike raised the discount rate and pushed bond prices down.
[510] First worked sum: a three-year annual-coupon bond, face value one thousand rupees, coupon eight percent, YTM nine percent.
[519] Because YTM nine percent is above the eight percent coupon, you already know the price sits below one thousand.
[526] Year one pays eighty rupees. Divide eighty by one point zero nine: seventy-three point three nine.
[533] Year two pays eighty again. Divide by one point zero nine twice: sixty-seven point three three.
[539] Year three pays one thousand eighty. Divide by one point zero nine three times: eight hundred thirty-three point nine six.
[547] Add all three keeping full decimals: nine hundred seventy-four rupees sixty-nine paise.
[553] Now the classic exam trap: Indian dated G-secs pay coupons half-yearly, not annually.
[559] Work a two-year G-sec: face value one hundred rupees, seven percent coupon paid half-yearly, YTM eight percent.
[568] Halve the coupon to three rupees fifty paise, halve the yield to four percent, and double two years into four half-year periods.
[576] Divide three point five zero by one point zero four once, twice, and three times.
[581] That gives three point three seven, three point two four, and three point one one.
[586] Period four pays one hundred three rupees fifty paise. Divide by one point zero four four times: eighty-eight point four seven.
[594] Add all four: ninety-eight rupees nineteen paise. Forget to halve, and you get ninety-eight rupees twenty-two paise, the commonest wrong choice.
[604] Your turn. A one-year bond, face value one hundred, pays an eight per cent coupon in two half-yearly parts, and the yield to maturity is ten per cent. Find its price.
[630] Period one: four divided by one point zero five is three point eight one. Period two: one hundred four divided by one point zero five twice is ninety-four point three three.
[641] Add them: ninety-eight rupees fourteen paise. If you matched that, your calculator rhythm is solid.
[647] Quick check on price and yield. First: if market yield equals coupon rate, does the bond trade at discount, par, or premium?
[660] At par. Second: for a five-year semi-annual bond yielding nine percent, what periodic rate and period count do you use?
[672] Four point five percent across ten half-yearly periods.
[676] Price and yield sit on a see-saw. And semi-annual means halve the rate and double the periods. Most wrong answers come from forgetting one of the two.
## Chapter 3 · Yields, Accrued Interest, Clean vs Dirty Price, and Spreads
[684] Now yield measures and dirty price. Quick bridge: for a premium bond, is YTM higher or lower than its coupon?
[697] Lower, because paying above par creates a redemption loss at maturity that pulls total return below coupon.
[704] Now three yields that people mix up.
[707] Coupon yield is annual coupon over face value. Current yield is annual coupon over market price, ignoring any capital gain or loss at maturity.
[717] Yield to Maturity, YTM, is the bond's internal rate of return if held to maturity, assuming coupons are reinvested at YTM.
[726] On a basic calculator, use the YTM approximation: annual coupon plus annualised capital gain, divided by the average of face value and market price.
[737] Work a four-year bond: face value one thousand rupees, annual coupon eighty-four rupees, trading at nine hundred sixty rupees.
[745] Current yield: eighty-four divided by nine hundred sixty, times one hundred, equals eight point seven five percent.
[752] For YTM, the yearly capital gain is forty divided by four, ten rupees. Add eighty-four to get ninety-four.
[759] Average price is nine hundred eighty. Ninety-four divided by nine hundred eighty, times one hundred, gives nine point five nine percent.
[768] Watch the semi-annual trap in YTM: for a half-yearly bond, use the half-year coupon over half-year periods to get the half-year yield, then double it.
[778] Try it: a three-year G-sec, face value one hundred rupees, eight percent paid half-yearly, priced at ninety-six. Pause if you need a calculator: what is its approximate annual YTM?
[804] Half-year coupon is four rupees. Gain to par is four rupees over six half-years, zero point six six six seven. Add them: four point six six six seven.
[815] Average price is ninety-eight. Divide to get four point seven six percent per half-year, then double it to nine point five two percent a year. Stopping at four point seven six is the trap.
[826] Sometimes the options sit so close together that the approximation cannot choose. Then the paper usually gives you two prices. A three-year bond with a seven percent coupon is worth ninety-seven point four two at a yield of eight percent, and ninety-four point nine four at nine percent. It trades at ninety-six. Where is its yield?
[847] Between eight and nine. From eight to nine, the price falls by two point four eight. We need a fall of only one point four two. How far along the way is that?
[865] Zero point five seven. So the yield is eight point five seven percent.
[869] Now step to secondary trading between coupon dates. The price quoted on screen is the clean price.
[876] Because the seller held the bond after the last coupon, the buyer adds accrued, or broken-period, interest.
[883] Clean price plus accrued interest equals dirty price, which sets the actual cash settled.
[889] Watch the day-count trap: Indian dated G-secs use thirty over three hundred sixty, treating every month as thirty days.
[897] By contrast, T-Bills use Actual over three hundred sixty-five, and listed corporate bonds use Actual over Actual.
[905] Work a trade: five crore rupees of a seven point two percent G-sec at a clean price of one hundred one rupees forty paise, seventy days after its last coupon.
[915] Accrued interest per hundred: seven point two times seventy, divided by three hundred sixty, equals one rupee forty paise.
[923] Add it to clean price: one hundred one point four zero plus one point four zero gives a dirty price of one hundred two rupees eighty paise.
[932] Five crore times one hundred two point eight zero, divided by one hundred: Meera pays five crore fourteen lakh rupees. Out of that, seven lakh rupees is broken-period interest.
[944] RBI's accounting rule: charge that seven lakh rupees of broken-period interest to Profit and Loss, never capitalise it into acquisition cost.
[952] Corporate bonds yield more than equivalent G-secs; that extra gap is the credit spread for default and liquidity risk.
[960] RBI also sets a floor for corporate bonds that nobody quotes: if they are rated, at least fifty basis points over the equivalent G-sec yield. And remember: FBIL, Financial Benchmarks India Private Limited, publishes G-sec valuation prices today, not FIMMDA, the fixed-income market association.
[980] Quick check on clean and dirty price. First: which price is quoted on NDS-OM, clean or dirty?
[992] Clean price. Second: which day-count convention applies to accrued interest on an Indian dated G-sec?
[1003] Thirty over three hundred sixty. Third: should a bank capitalise broken-period interest into the bond's purchase cost?
[1014] No, RBI requires broken-period interest to be expensed to Profit and Loss.
[1019] So on G-secs, quote the clean price, settle at the dirty price using thirty over three sixty, and charge broken-period interest to Profit and Loss.
## Chapter 4 · Yield Curve Shapes and Bond Risks
[1028] Last piece: the yield curve and bond risks. Quick bridge: what is the extra yield on a corporate bond over an equivalent G-sec called?
[1041] Credit spread, or quality spread, which widens as credit quality weakens.
[1046] Plot yields across maturities for the same credit quality, and you get the yield curve.
[1051] Three shapes: a normal curve slopes upward because investors demand higher yields for longer maturities.
[1058] A flat curve shows similar yields across tenors, while an inverted curve slopes downward with short yields above long yields.
[1067] Desks also read a zero-coupon yield curve, built from pure discount bonds with no interim coupons, which avoids YTM's constant-reinvestment-rate assumption.
[1077] Even default-free G-secs carry three risks: interest-rate risk, larger for longer maturities; reinvestment risk on coupons when rates fall; and liquidity risk in thinly traded papers.
[1091] Corporate bonds add credit risk, and callable bonds add call risk when falling rates trigger early redemption.
[1098] Quick check on the curve. First: on an inverted yield curve, are ten-year yields higher or lower than one-year yields?
[1109] Lower, because an inverted curve slopes downward. Second: which sovereign bond variety eliminates reinvestment risk completely?
[1122] Zero-coupon bonds or STRIPS, because they pay no interim coupons.
[1127] So even sovereign bonds carry rate, reinvestment, and liquidity risk, and the curve maps yields across time.
[1134] Now give Meera one linked trade where every number feeds the next. She buys ten crore rupees face value of an eight point one zero percent G-sec, paid half-yearly, two years left, at a clean price of ninety-eight, forty days after its last coupon.
[1151] Step one: what is its current yield?
[1162] Eight point one zero divided by ninety-eight, times one hundred: eight point two seven percent, above the coupon because it trades at a discount.
[1171] Step two, pause if you need a calculator: what is its approximate annual YTM using the semi-annual method?
[1192] Four point zero five per half-year, plus a gain of two rupees over four half-years, zero point five zero, equals four point five five. Divide by average price ninety-nine to get four point five nine six percent, then double to nine point one nine percent.
[1209] Notice the clean order for a discount bond: YTM nine point one nine, above current yield eight point two seven, above coupon eight point one zero.
[1219] Step three: find accrued interest and dirty price per hundred. Give the keys a go yourself before I go on.
[1238] Thirty over three sixty: eight point one zero times forty, divided by three hundred sixty, equals ninety paise. Dirty price is ninety-eight rupees ninety paise.
[1248] Step four: how much cash does South Bank pay, and where does the broken-period interest go?
[1261] Nine crore eighty-nine lakh rupees in total. Nine lakh rupees of that is broken-period interest, charged to Profit and Loss, never added to cost.
[1271] Six questions from past papers, rebuilt with our own numbers. Question one: which of these is not an approved SLR security: Central dated G-secs, Cash Management Bills, STRIPS, or Government oil and fertiliser special bonds?
[1292] The oil and fertiliser special bonds. Special securities, like corporate bonds, are non-SLR.
[1299] Question two, no options, to two decimals: a bond has a six point four zero percent coupon on face value one hundred and trades at ninety-six. What is its current yield? Try it on the calculator; stop the video if you need longer.
[1326] Six point six seven percent: six point four zero divided by ninety-six, times one hundred.
[1333] Question three: market rates fall sharply while a bank holds fixed-coupon G-secs. What happens to their prices, and to reinvestment risk?
[1347] Both rise: lower discount rates lift bond prices, while coupons must be reinvested at lower yields.
[1354] Question four: in State Government Security auctions, up to what share may go to non-competitive bidders?
[1365] Ten percent. Five percent is the Central G-sec figure, which is the trap.
[1370] Question five: what is reconstitution in G-secs?
[1377] Reassembling stripped coupons and principal back into the original bond on e-Kuber.
[1383] Question six, no options: a nine percent G-sec quotes a clean price of one hundred two rupees fifty paise, sixty days after its coupon. What is its dirty price per hundred?
[1406] One hundred four rupees. Nine times sixty divided by three hundred sixty is one rupee fifty paise of accrued interest, added to clean price.
## Close
[1415] Back to Meera's rate-hike afternoon: higher yields push prices down, semi-annual bonds halve rates and double periods, and G-secs quote clean but settle dirty on thirty over three sixty.
[1436] That covers all three parts: the seven bond varieties and SLR rules, present-value and dirty-price calculations, and current yield, YTM, and the yield curve.
[1447] Duration and Basis Point Value, BPV, which measure exactly how far a price swings, come next.
[1453] One practice sum before next time: a seven point two percent G-sec quotes a clean price of one hundred one rupees twenty paise, ninety days after its coupon. Find its dirty price.
[1464] And carry this teaser into next class: two three-year bonds both yield eight percent, one with annual coupons and one with zero coupons. When rates jump one percent, we will see which one falls more.
[1477] You can price a bond now with a basic calculator. Do that dirty price before the next class; we begin with it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
