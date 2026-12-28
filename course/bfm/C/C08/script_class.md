# C08 · "Derivatives 1: OTC vs exchange, forwards, futures, and IRFs" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 8/8 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M, ADOPT. Previous version kept as `script_class_c3_1.md`. Earlier: **g3 (2026-12-08): Claude's rewrite on the base of Gemini's g2** (owner, 2026-12-08: "You do all the work; take
  review from Gemini to refine it further only"). From g2 (`gemini_g2/`; content `review_g2.md` ADOPT WITH FIXES 0 H / 3 M;
  agent listener 6.5 / 5.5): M1 (a buyer-loses check instead of a repeat), M2 (every desk term with its plain meaning
  first), and the listener's structural points: Chapter 2's promise is kept (Imran's side-by-side opens Chapter 3), the
  futures specs come as the contract sheet Deccan Tools asks for, the bond forward is Meera's own client deal, each exam
  card is a client's question with every old figure explained, no "clean / clear" fillers. Greeting and goodbye kept
  from c3 (in `greetings.md`). Previous locked version: `script_class_c3.md` (c3.1). Not locked: listener (agent +
  owner's Gemini) and content re-review pending.
- **pq8 (2026-12-14) LOCKED: past-question pass, batch 8** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq8.md` 0 H / 5 M / 11 L fixed).
* Plan: course/bfm/C/plans_C.md §C08. Course order v5: C07 → C07b → C08 → C08b.
* Syllabus: C6.1 (derivatives and the treasury), C6.2 (OTC and exchange-traded products), C6.3 (forwards, futures, IRF), C5.4 (hedging with forwards and IRFs), C2.1 (forex forward and swap recall).
* Facts: `research/bfm/facts/C6.1-C6.3_C08.md`, rows cited as [F1]–[F30]. Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI Act, 1934 (s. 45U(a)) · SC(R)A, 1956 (s. 2(ac)) · RBI MD – Market-makers in OTC Derivatives, 2021 (updated 21 Feb 2025) · RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) incl. A.P. (DIR) 25 (10 Oct 2026) · RBI (Commercial Banks – Undertaking of Financial Services) Directions, 2025, para 64 (updated 5 Oct 2026) · RBI MD – Rupee Interest Rate Derivatives, 2025 (eff. 1 Mar 2026; updated 22 Sep 2026) · RBI (Forward Contracts in Government Securities) Directions, 2025 (eff. 2 May 2025; updated 22 Sep 2026) · NSE Clearing IRF margins (updated 9 Mar 2026) · as at 31 December 2026".
* Greeting / goodbye (c3, in greetings.md): greeting "Okay, everyone, let's get going. Last class ended on a promise: today the bank starts using derivatives."; goodbye "Both sides of the see-saw now sit on your map. Well done for staying the course; next class, we swap the risk."
* Story: South Bank, Chennai (illustrative). Forex dealer Imran; textile exporter Kaveri Cottons (USD 50,000 in 60 days, fears a falling dollar); importer Deccan Tools (fears a rising dollar); two junior officers disagree whether a future is a forward with another name. G-sec dealer Meera holds ₹10 crore face value of 10-year G-secs and fears rising yields; a pension fund client asks her for a bond forward. Farhan (Mid-Office) audits the day. All names, rates, prices and amounts illustrative.
* Story question: "How can South Bank lock a price in advance, privately at the desk or on a stock exchange, and when prices move, who pays how much?"
* Confusion points: (1) market risk only; RBI neither market-maker nor user; the OR rule (N024–N039); (2) daily mark-to-market measured from yesterday, and both legs of a hedge (N053–N076); (3) forward ends in dollars, future ends in rupees; multiply by dollars, not lots; T+1 vs T+2 (N077–N100); (4) short, not buy, IRFs to hedge bonds (N106–N116); (5) USD 5 m once across banks and once across exchanges, old USD 100 m; old 10 % CRAR (N127–N138).
* Holds: questions 5 s; sums 15 s; audit 10 s; recall 15 s.
* Not in this video: FRAs, Interest Rate Swaps, OIS/MIBOR, swap types (next class); options (later in this module); FERR, NDDC/related-party bars, LEI/UTI, novation, ISDA precedence (the derivatives rulebook class); forward rate arithmetic and swap points (Module A).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold.

---

## Warm-up

N001 · Three desks, three headaches at South Bank, Chennai. Textile exporter Kaveri Cottons expects fifty thousand dollars in sixty days and fears the dollar will fall. Importer Deccan Tools must pay dollars and fears the dollar will rise. Down the hall, Meera holds ten crore rupees of ten-year G-secs and fears interest rates will jump.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Derivatives 1: OTC vs exchange, forwards, futures, IRFs"

N002 · How can all three lock their price in advance, either privately with a bank or on a stock exchange, and when prices move, which side pays and how much?
> 1 S: recall card "Opening HTM ₹8,000 cr · already sold ₹300 cr" · H: 4 s

N003 · First, last class's practice sum: South Bank's HTM book opened at eight thousand crore rupees, and three hundred crore is already sold. How much more can it sell this year without RBI's approval?
> 1 S: keys "8000 × 5 % = 400" · 2 N: "Yearly HTM sale cap = 5 % = ₹400 crore" · H: 5 s

N003a · Five percent of eight thousand is four hundred crore, so one hundred crore of room remains.
> 1 N: "Five percent of eight thousand"

N005 · Selling bonds is one way to handle a rate move. Tonight we meet the other way: lock the price in advance with a derivative.
> 1 B: underline "derivative"

N006 · Derivatives come in almost every sitting, June twenty twenty-three, July twenty twenty-four, December twenty twenty-five, December twenty twenty-six, often as a block of questions, with eight in one full paper.
> 1 C: badge "Derivatives: 4/7 cycles · 8 questions in Dec 2025 paper"

N007 · Imran is the forex dealer exporters and importers call at South Bank, while Farhan audits the day's deals from Mid-Office at close.
> 1 S: South Bank floor · name plate "Imran · Forex dealer · illustrative"

## Chapter 1 · What a derivative is, and who sits at the table

N014 · Picture a wedding caterer who signs a fixed menu price six months before the wedding.
> 1 S: chapter title "1 · What a derivative is" · 2 S: signed wedding menu card

N015 · That signed card is worth nothing by itself. Its value comes entirely from what food prices do by the wedding day.
> 1 C: card "Derivative = settled on a future date · no stand-alone value" [F1, F2]

N016 · A derivative works the same way: a contract settled on a future date, whose value comes from something else, called the underlying.
> 1 N: "Underlying = the rate, price or index it tracks" [F1]

N017 · For Kaveri Cottons, the underlying is the dollar-rupee rate. It can also be an interest rate, a bond, a share, a credit rating, or cotton.
> 1 C: card "Underlyings: interest rates · FX rates · bonds · shares · indices · credit ratings · commodities" [F1, F2]

N018 · Two laws define a derivative: the RBI Act, in section forty-five U, and the Securities Contracts Regulation Act, in section two, clause A C.
> 1 C: card "RBI Act, 1934 s. 45U(a) · SC(R)A, 1956 s. 2(ac)" [F1, F2]

N019 · People come to these markets for one of three reasons. Hedgers, like Kaveri Cottons, come to cut a risk.

N020 · Speculators come to bet on a move. Arbitrageurs come to profit from a price gap between two markets.
> 1 C: card "3 roles: Hedgers (cut risk) · Speculators (bet) · Arbitrageurs (price gaps between markets)" [F3]

N021 · Inside South Bank's treasury, derivatives serve three purposes.
> 1 S: three numbered boxes [F4]

N022 · One: protecting the bank's own balance sheet, which bankers call Asset Liability Management, matching what the bank owns with what it owes.
> 1 N: "1. Hedging / ALM (own balance sheet)" [F4]

N023 · Two: serving customers, by selling hedges to clients like Kaveri Cottons. Three: trading for the bank's own profit, within limits.
> 1 N: "2. Customer hedges · 3. Proprietary trading & market-making (within limits)" [F4]

N024 · All three deal with prices that move.

N025 · So can a derivative protect the bank when a dealer mistypes a figure, or when it loses a court case?
> 1 S: mistyped figure · legal file with red cross · H: 4 s

N026 · No. Derivatives cover market risk only: moves in interest rates, exchange rates, and prices.
> 1 C: trap card "'Derivatives hedge operational / legal risk' ✗ · Market risk only ✓" [F5]

N027 · A typing mistake needs internal controls, and the legal risk needs standard signed agreements.
> 1 N: "Operational → internal controls · Legal → standard agreements (e.g. ISDA)" [F5]

N028 · Now look at who sits across the table from Kaveri Cottons. Think of a bazaar: shopkeepers who quote prices, and customers who come to buy.
> 1 S: table split "Market-makers (quote prices)" vs "Users (deal)" [F6]

N029 · RBI calls the shopkeepers market-makers. A market-maker quotes a buying and a selling price, and needs no risk of its own to hedge.
> 1 N: "Market-maker = quotes two-way prices · no underlying exposure needed" [F6]

N030 · In rupee interest-rate deals, the shopkeepers are scheduled banks, and Primary Dealers, firms that specialise in government bonds.

N031 · Also the largest finance companies, and five national finance institutions such as EXIM Bank and NABARD.
> 1 C: card "Rupee IRD market-makers: Scheduled Banks · SPDs · NBFC-Upper Layer · 5 AIFIs (EXIM, NABARD, NHB, SIDBI, NaBFID)" [F7]

N032 · In rupee forex deals, the shop is smaller. Banks with a full foreign exchange licence quote, called Authorised Dealer Category-One banks.

N033 · So do a few Primary Dealers that hold a forex licence.
> 1 C: card "FX market-makers: AD Cat-I banks · AD Cat-III SPDs" [F7]

N034 · The Reserve Bank is the referee: neither a market-maker nor a user.
> 1 C: trap card "'RBI is a market-maker / user' ✗ · RBI regulates (neither) ✓" [F7]

N035 · Everyone else is a user, and users sit in two groups: retail and non-retail.
> 1 S: two user groups "Retail" · "Non-retail" [F8]

N036 · Non-retail means the big players: regulated financial firms, foreign entities, and Indian companies with five hundred crore net worth or one thousand crore turnover.
> 1 C: card "Non-retail company: net worth ≥ ₹500 cr OR turnover ≥ ₹1,000 cr (latest audited)" [F8]

N037 · Cross either line and the company is non-retail. Everyone else, including a mid-sized firm like Kaveri Cottons, is retail.
> 1 N: "Cross either bar → non-retail · all others = retail" [F8]

N038 · A big company may choose to be treated as retail, for more protection.

N039 · And a smaller firm may ask to move up, if the bank finds it understands the risks.
> 1 N: "Opt down (big → retail) · opt up (small → non-retail, if the bank is satisfied)" [F8]

N040 · That user group decides what you are allowed to do: a retail user may use these contracts only to hedge a real exposure, never to bet.
> 1 N: "Resident retail = hedging only" [F9]

N041 · A non-retail user may take rupee interest-rate positions without any exposure.

N042 · But in a rupee forex deal where real currency changes hands, every user needs a real exposure.
> 1 N: "Non-retail: rupee IRD, no purpose limit · deliverable INR FX: exposure needed for all" [F9] · 2 M: node "who and why" · H: 2 s

N043 · Quick check: a company has four hundred crore net worth and twelve hundred crore turnover. Retail or non-retail?
> 1 S: check card "Net worth ₹400 cr · Turnover ₹1,200 cr → retail or non-retail?" · H: 4 s

N044 · Non-retail. The rule says or, so the turnover alone is enough.
> 1 N: "Non-retail (turnover ≥ ₹1,000 cr) ✓" [F8]

N045 · Kaveri Cottons, then, is a retail user with a real export bill, so it may hedge. The only question is where.
> 1 S: Kaveri Cottons slip moves to Imran's desk

N046 · Two junior officers on Imran's desk disagree. One says a stock exchange future is just a bank forward with another name.
> 1 S: two junior officers at Imran's desk · 2 N: "Officer A: 'Future = forward with another name'"

N047 · The other says the daily cash on an exchange changes everything. Let's see who is right.
> 1 N: "Officer B: 'Daily cash settlement changes everything'"

## Chapter 2 · Privately with the bank, or on a stock exchange

N048 · A deal done privately with a bank, anywhere outside a recognised stock exchange, is called over the counter, or OTC.
> 1 S: chapter title "2 · OTC vs exchange" · 2 C: card "OTC = traded outside a recognised stock exchange" [F10]

N049 · Even a deal on an online trading screen between banks stays OTC, because no stock exchange stands in the middle.
> 1 C: card adds "incl. Electronic Trading Platforms (ETPs)" [F10]

N050 · Think of OTC as a tailored shirt. Imran can write Kaveri Cottons a forward for exactly fifty thousand dollars, due in exactly sixty days.
> 1 S: left panel "OTC: custom amount · custom date" [F11]

N051 · The catch: each side depends on the other to pay. If one side fails, the other loses. That is counterparty risk.
> 1 N: "OTC: bilateral counterparty risk" [F11]

N052 · The bank's rate also carries its own margin, and most OTC deals end with real dollars delivered because the client is hedging a real bill.
> 1 N: "OTC: bank margin in quote · mostly delivery · mostly hedging" [F11]

N053 · An exchange contract is a ready-made shirt: fixed sizes, fixed dates, prices everyone sees on the screen, and an easy exit on any day.
> 1 S: right panel "Exchange: standard lots · fixed expiry · screen prices · easy exit" [F11]

N054 · In the middle of every exchange deal stands a clearing house, called the central counterparty, or CCP.
> 1 S: clearing house icon between buyer and seller [F11]

N055 · It becomes the buyer to every seller and the seller to every buyer, so nobody depends on the stranger on the other side.
> 1 N: "CCP = buyer to every seller, seller to every buyer ✓" [F11]

N056 · Exchange deals mostly end in cash, not delivery, and most people there are traders, not hedgers.
> 1 N: "Exchange: mostly cash-settled · mostly trading" [F11]

N057 · If the clearing house stands behind everyone, how does it keep itself safe?
> 1 S: clearing house icon with a question mark · H: 3 s

N058 · First, an upfront deposit called initial margin, plus an extra cushion for extreme days called extreme loss margin.
> 1 C: card "Upfront: Initial Margin + Extreme Loss Margin" [F12]

N059 · Second, every evening it marks every contract to that day's settlement price, and the day's gain or loss moves in cash. That is daily mark-to-market.
> 1 C: card "Daily mark-to-market (M2M) = day's gain/loss paid in cash" [F12]

N060 · The cash moves the next working day, written T plus one, where T is the trade day.
> 1 B: underline "cash on T+1" [F12]

N061 · So the second officer was right. With a forward, nothing moves until the end. With a future, cash moves every single day.
> 1 C: trap card "'Future = forward with another name' ✗ · Daily cash M2M ✓" [F12]

N062 · Daily cash stops losses from piling up unseen. The price: the firm must keep cash ready for a bad day.
> 1 N: "Benefit: no loss pile-up · Cost: cash ready for margin calls" [F12]

N063 · Let's watch that cash move. Exchange contracts come in fixed bundles called lots, and one dollar-rupee lot is one thousand dollars.
> 1 S: sum card "1 USD-INR lot = USD 1,000" [F22]

N064 · So Kaveri Cottons' fifty thousand dollars is fifty lots.
> 1 S: keys "50000 ÷ 1000 = 50" · 2 N: "USD 50,000 = 50 lots" [F22]

N065 · It sells fifty lots at eighty-four point five zero. Selling a future is called going short: you lock the rate you will sell at.
> 1 N: "Short 50 lots (USD 50,000) @ ₹84.5000 · illustrative" [F22, F23]

N066 · If the dollar falls below that rate, the short future gains. If the dollar rises, it loses.
> 1 N: "Short gains when USD ↓ · loses when USD ↑" [F23]

N067 · Day one settles at eighty-four point two zero. The dollar fell thirty paise, so Kaveri Cottons gains.
> 1 S: keys "84.5000 − 84.2000 = 0.3000" [F12, F23]

N068 · Thirty paise times fifty thousand dollars: fifteen thousand rupees, credited the next day on T plus one.
> 1 S: keys "0.3000 × 50000 = 15000" · 2 N: "Day 1 M2M = +₹15,000.00 (T+1)" [F12, F23]

N069 · Day two settles at eighty-four point six five.

N070 · Here is the step people miss: measure from yesterday's eighty-four point two zero, not from the starting rate.
> 1 S: ticker "Day 1 ₹84.2000 → Day 2 ₹84.6500" · 2 B: circle "₹84.2000" [F12]

N071 · The rate rose forty-five paise from yesterday, so this time Kaveri Cottons pays.
> 1 S: keys "84.6500 − 84.2000 = 0.4500" [F12, F23]

N072 · Forty-five paise times fifty thousand dollars: twenty-two thousand five hundred rupees, debited.
> 1 S: keys "0.4500 × 50000 = 22500" · 2 N: "Day 2 M2M = −₹22,500.00 (T+1)" [F12, F23]

N073 · Over two days: fifteen thousand in, twenty-two thousand five hundred out, a net loss of seven thousand five hundred.
> 1 S: keys "15000 − 22500 = −7500" · 2 N: "Net M2M = −₹7,500.00" [F12, F23]

N074 · The hedge did not fail. Look at the export bill: the dollar is now fifteen paise above the eighty-four point five zero rate Kaveri locked.
> 1 S: keys "84.6500 − 84.5000 = 0.1500" [F12, F23]

N075 · Fifteen paise times fifty thousand dollars: the export dollars are now worth seven thousand five hundred rupees more.
> 1 S: keys "0.1500 × 50000 = 7500" · 2 N: "Export bill gain = +₹7,500.00" [F12, F23]

N076 · The futures loss and the export gain cancel. Kaveri Cottons is still locked at eighty-four point five zero. That is what a hedge does.
> 1 C: card "Futures −₹7,500 · Export bill +₹7,500 · Locked at ₹84.5000" [F12, F23] · 2 M: node "OTC vs exchange"

N077 · Now the other side: an importer buys one lot, one thousand dollars, at eighty-four point five zero, and the next day it settles at eighty-four point three zero.

N079 · Does the importer pay or receive, and how much?
> 1 S: check card adds "Pay or receive? How many ₹?" · H: 6 s

N080 · It pays two hundred rupees. A buyer loses when the dollar falls: twenty paise times one thousand dollars.
> 1 S: keys "84.5000 − 84.3000 = 0.2000" · "0.2000 × 1000 = 200" · 2 N: "Buyer pays ₹200 (USD ↓) ✓" [F12, F23]

N081 · OTC is custom, with counterparty risk and no daily cash. An exchange is standard, cleared by a CCP, with daily cash on T plus one.

N082 · Imran now puts the two contracts side by side, a bank forward and an exchange future, to show how each one ends.
> 1 S: two contracts on the desk, "Forward" and "Future"

## Chapter 3 · How a forward ends, and how a future ends

N083 · Start with the forward. A spot deal settles in two working days.

N084 · A forward is the same single deal, pushed further out, at a rate fixed today.
> 1 S: chapter title "3 · Forwards and futures" · 2 C: card "FX forward = OTC · beyond 2 working days · one exchange of currencies" [F17]

N085 · Both sides are bound, and on the due date the real dollars and rupees change hands at that fixed rate.
> 1 N: "Forward: binding on both · real delivery at the fixed rate" [F17]

N086 · You met the swap in the forex module: two deals back to back, a near one and a far one.

N087 · A forward is just one deal.
> 1 C: card "FX swap (recall) = near leg + far leg · Forward = one deal" [F18] · 2 M: node "forwards"

N088 · The future is the exchange twin.

N089 · It also binds both sides, and each paisa the rate moves gives the same gain or loss either way. Books call this a linear payoff.
> 1 C: card "FX future = exchange-traded · binding · linear payoff" [F19]

N090 · But it ends differently. No dollars change hands. The future ends in rupees: only the gain or loss is paid.
> 1 N: "Future: cash-settled in INR · no USD delivered" [F22]

N091 · Deccan Tools, the importer, likes the idea and asks what exactly it would be buying on the exchange.
> 1 S: Deccan Tools' finance head at Imran's desk

N092 · Imran pulls out the contract sheet. These futures have traded in India since twenty-nine August two thousand eight, when the National Stock Exchange started them.
> 1 C: card "Currency futures: NSE 29 Aug 2008 (BSE 1 Oct 2008 · MCX-SX 7 Oct 2008)" [F20]

N093 · There are seven currency pairs: four against the rupee, like the dollar, euro, pound and yen, and three pairs without the rupee.

N094 · Contracts run up to twelve months.
> 1 C: card "7 pairs (≤ 12 months): USD/EUR/GBP/JPY-INR + EUR-USD, GBP-USD, USD-JPY" [F21]

N095 · One dollar-rupee lot is one thousand dollars. The smallest price step, the tick, is a quarter of a paisa.
> 1 C: card "1 lot = USD 1,000 · tick = ₹0.0025" [F22]

N096 · Trading stops two working days before the last working day of the month. Older notes say the last Wednesday; that is outdated.
> 1 C: card "Last trading day: 2 working days before month's last business day · 'last Wednesday' ✗ old" [F22]

N097 · The final settlement price is RBI's daily reference rate, published by Financial Benchmarks India Private Limited, the FBIL rate.
> 1 N: "Final settlement price = FBIL Reference Rate" [F23]

N098 · Daily mark-to-market cash moves on T plus one. The final settlement at expiry moves on T plus two. Two different clocks.
> 1 B: box "Daily M2M = T+1 · Final settlement = T+2" [F12, F22] · H: 2 s

N099 · Deccan Tools buys twenty lots at eighty-four point four zero. Buying a future is called going long.
> 1 S: sum card "Deccan Tools · Long 20 lots @ ₹84.4000 · illustrative" [F22, F23]

N100 · On the last trading day, the FBIL rate is eighty-five point one five.

N101 · Pause if you need a moment: does Deccan Tools receive or pay, and how much?
> 1 S: check card "Long 20 lots @ ₹84.4000 · FBIL ₹85.1500 → receive or pay? ₹?" · H: 8 s

N102 · It receives. The dollar rose, and a buyer gains when the dollar rises.
> 1 N: "Buyer gains when USD ↑ ✓" [F23]

N103 · Eighty-five point one five minus eighty-four point four zero is seventy-five paise.
> 1 S: keys "85.1500 − 84.4000 = 0.7500" [F22, F23]

N104 · Twenty lots is twenty thousand dollars. Seventy-five paise times twenty thousand: fifteen thousand rupees.
> 1 S: keys "20 × 1000 = 20000" · "0.7500 × 20000 = 15000" · 2 N: "+₹15,000.00 received" [F22, F23]

N105 · And its import bill now costs fifteen thousand rupees more. The futures gain pays for it.
> 1 N: "Futures +₹15,000 offsets import bill +₹15,000 ✓" [F23]

N106 · A common slip: multiplying seventy-five paise by twenty lots. That gives fifteen rupees, a thousand times too small. Always multiply by the dollars.
> 1 C: trap card "0.75 × 20 = ₹15 ✗ · multiply by USD 20,000 ✓" [F22]

N106a · Keep the two settlement rules ready. A buyer gains the final price minus the futures price, times the dollars. A seller gains the futures price minus the final price, times the dollars.
> 1 C: card "Long: (final − futures) × $ · Short: (futures − final) × $" [F23]

N106b · And if the final price lands exactly on the futures price, the answer is no profit and no loss. December twenty twenty-five asked all three cases on one contract: above, below and exactly at the price.
> 1 N: "final = futures → no profit, no loss · Dec 2025: above / below / at" [F23]

N106c · Those papers also printed the spot rate on the day of the deal, beside the futures price. That is a distractor. Settlement compares only the futures price with the final price.
> 1 C: trap card "Spot on the deal day = distractor · use futures vs final only" [F22, F23]

N107 · One more word you will meet. Before expiry, the futures rate and the spot rate usually differ a little. That gap is called the basis.
> 1 C: card "Basis = spot − futures" [F23]

N108 · On expiry day the two rates meet, so the basis becomes zero. Books call this convergence.
> 1 N: "Convergence: basis → 0 at expiry" [F23]

N109 · So if a firm closes its future early, some basis may still be left, and its hedge will be a little off.
> 1 N: "Early exit → basis left → hedge not exact" [F23]

N110 · Lots also come only in thousands of dollars. An odd bill, say fifty thousand five hundred dollars, cannot be matched exactly.
> 1 N: "Lot rounding → hedge not exact" [F22]

N111 · That is why a futures hedge is close, not perfect, while a bank forward can match the exact amount and date.
> 1 C: card "Forward: exact match · Future: close, not exact" [F11, F22, F23] · 2 M: node "futures"

N112 · Both of Imran's clients are now covered. Down the hall, Meera has the same worry, only her price is an interest rate.
> 1 S: camera moves down the hall to Meera's desk

## Chapter 4 · Protecting Meera's bond book

N113 · You know the bond see-saw: when interest rates in the market rise, the price of an existing bond falls.

N114 · So a rate jump hurts Meera's ten-year bonds.
> 1 S: chapter title "4 · Interest Rate Futures & Bond Forwards" · 2 S: see-saw "Yield ↑ → Bond price ↓" [F30]

N115 · On the exchange, her tool is an Interest Rate Future, or IRF: a future on a standard model government bond defined by the exchange.
> 1 C: card "IRF = exchange-traded future on a notional G-sec" [F26]

N116 · For short-term rates there are also futures on ninety-one-day Treasury Bills and on the overnight rate at which banks lend to each other.
> 1 N: "Money-market futures: 91-day T-Bill · overnight interbank rate" [F26]

N117 · Three dates for the exam. Interest Rate Futures first came in June two thousand three.

N118 · Ten-year bond futures, settled in cash, came in January two thousand fourteen.
> 1 C: card "IRF: Jun 2003 (first) · Jan 2014 (10-yr, cash-settled)" [F27]

N119 · Six-year and thirteen-year bond futures followed in June two thousand fifteen.
> 1 C: card adds "Jun 2015 (6-yr & 13-yr)" [F27]

N120 · One IRF lot has a face value of two lakh rupees: two thousand bonds of one hundred rupees each.
> 1 C: card "IRF lot = ₹2,00,000 face value (2,000 × ₹100)" [F28]

N121 · Now the question that trips most people. Meera owns the bonds and fears rates will rise.
> 1 S: Meera's screen "Holds ₹10 cr G-secs · fears yield ↑"

N122 · To protect her bonds against rising rates, should Meera buy Interest Rate Futures, or sell them short?
> 1 S: two buttons "Buy IRF" · "Short IRF" · H: 4 s

N123 · Sell them short. If rates rise, bond prices fall, and her bonds lose.
> 1 B: box "Short IRF ✓" [F30]

N124 · So she needs something that gains when bond prices fall, and a short future does exactly that. Buying would double her loss.
> 1 C: trap card "'Buy IRF to hedge a bond book' ✗ · Short IRF ✓" [F30]

N125 · Count the lots: ten crore rupees of bonds divided by two lakh rupees per lot equals five hundred lots.
> 1 S: keys "100000000 ÷ 200000 = 500" · 2 N: "500 lots = ₹10 crore" [F28]

N126 · She sells five hundred lots at one hundred and one rupees fifty paise, the same price as her bonds.
> 1 S: sum card "Short 500 lots @ ₹101.50 · illustrative" [F30]

N127 · Rates rise. Her bonds and the future both fall to one hundred rupees twenty-five paise, a drop of one rupee twenty-five paise on every hundred.
> 1 S: keys "101.50 − 100.25 = 1.25" · 2 N: "Drop = ₹1.25 per ₹100 = 1.25 %" [F30]

N128 · One rupee twenty-five paise on every hundred of ten crore face value: her bonds lose twelve lakh fifty thousand rupees.
> 1 S: keys "100000000 × 1.25 % = 1250000" · 2 N: "Bond loss = −₹12,50,000.00" [F30]

N129 · On the future, each lot holds two thousand bonds of one hundred rupees, so one rupee twenty-five times two thousand equals two thousand five hundred rupees gained per lot.
> 1 S: keys "1.25 × 2000 = 2500" [F28, F30]

N130 · Two thousand five hundred times five hundred lots: twelve lakh fifty thousand rupees gained. Loss and gain cancel.
> 1 S: keys "2500 × 500 = 1250000" · 2 N: "Short IRF gain = +₹12,50,000.00 · Net = ₹0 ✓" [F28, F30] · 2 M: node "IRF" · H: 2 s

N130a · Meera's five hundred lots worked because her bonds and the future moved by the same amount. Usually they do not. Say her ten crore of bonds has Modified Duration four point five, but the bond behind the future has seven point five. The future moves more. So does she need more lots, or fewer?
> 1 S: two see-saws, small swing "4.5" and big swing "7.5" · 2 C: "More lots or fewer?" · H: 5 s

N130b · Fewer, because one lot moves more than her bonds do. Bond value times bond duration, divided by one lot times its own duration. Ten crore times four point five, divided by two lakh times seven point five. Three hundred lots.
> 1 B: calculator "10,00,00,000 × 4.5 = 45,00,00,000 · 2,00,000 × 7.5 = 15,00,000 · 45,00,00,000 ÷ 15,00,000 = 300 lots"

N131 · That evening, a pension fund client calls Meera.

N132 · It holds government bonds and wants to fix today the price at which it will sell them in three months.
> 1 S: phone call "Pension fund · holds dated G-secs · sell in 3 months · illustrative"

N133 · It does not want an exchange contract. It wants a private deal for its own bonds, a bond forward.
> 1 C: card "Bond forward = OTC deal to buy/sell a dated G-sec on a future date at today's price" [F24]

N134 · RBI has allowed these since the second of May twenty twenty-five. Before quoting, Meera checks three things.
> 1 C: card adds "eff. 2 May 2025" [F24]

N135 · One: the bond must be a dated government bond, meaning a longer-term coupon-paying G-sec, not a short-term Treasury Bill.

N136 · Two: the client must be non-retail, and a pension fund is a regulated big player.
> 1 N: "Dated G-secs only (no T-Bills) · users non-retail only" [F24]

N137 · Three: a client may sell forward only to hedge, and only bonds it already holds. The fund holds them, so Meera can quote.
> 1 C: trap card "'T-Bills / retail users / naked short' ✗ · covered short, hedging only ✓" [F24]

N138 · Bond forwards may be quoted by commercial banks and bond-specialist Primary Dealers, while small finance banks, payments banks, local area banks, and regional rural banks may not.
> 1 N: "Makers: SCBs (excl. SFB, PB, LAB, RRB) & SPDs" [F24]

N139 · On the due date, the bonds can be delivered through CCIL, the Clearing Corporation of India Limited, or another clearer RBI approves.

N140 · Or the deal can simply be settled in cash.
> 1 N: "Physical via CCIL (or RBI-approved clearer) · or cash" [F25]

N141 · And bonds held to cover a forward sale still count for the bank's SLR, the Statutory Liquidity Ratio, and can still be pledged in repo to borrow overnight cash.

N142 · So the bank's liquidity buffer stays intact. And the direction to remember: when rates rise, protect a bond book by selling Interest Rate Futures short.
> 1 N: "Cover G-secs remain SLR & repo eligible ✓" [F25]

N143 · So Imran's clients and Meera have all locked their prices, and you can work out who pays in each case.

## Exam cards

N144 · Farhan will audit these deals in the evening. Before that, four questions clients really ask, each answered by an RBI rule your exam tests.
> 1 S: chapter title "Exam cards" · three cards on the page

N145 · Your exam follows the rules in force on thirty-one December twenty twenty-six.
> 1 C: rule-date card "Rules in force on 31 December 2026"

N146 · Rule one. Kaveri Cottons asks whether it must show trade papers every time it hedges.
> 1 C: exam card 1 "No-proof limit (10 Oct 2026)" [F15]

N147 · Since the tenth of October twenty twenty-six, a user may hedge up to five million dollars without showing documents, though the exposure must really exist.
> 1 N: "USD 5 m without documents · exposure must exist" [F15]

N148 · That five million is counted once across all its banks together, and once more, separately, across all exchanges together.
> 1 C: card "USD 5 m across all ADs (OTC) + separate USD 5 m across all exchanges" [F15]

N149 · Older notes say one hundred million dollars. That limit is gone.
> 1 C: trap card "'USD 100 million' ✗ old · USD 5 m ✓" [F15]

N150 · Also, if a client cancels a rupee forex hedge, the bank may not book it again. Otherwise a hedge could be opened and closed all day like a bet.

N151 · It may only roll a contract over, meaning extend it to a fresh maturity date when the old one matures.
> 1 N: "No rebooking of cancelled INR FX derivatives · rollover at maturity OK · undertaking + records 2 years" [F16]

N152 · And a bank may net its exchange trades against opposite OTC deals within its open position limit, the most foreign currency it may leave uncovered.
> 1 N: "ADs may offset ETCD vs OTC within NOPL" [F13]

N153 · Rule two. South Bank asks whether it can trade on the currency exchange as a member instead of through a broker.
> 1 C: exam card 2 "Bank membership, currency derivatives segment" [F14]

N154 · A bank with a full forex licence needs four things. One: five hundred crore net worth.
> 1 N: "1. Net worth ≥ ₹500 cr" [F14]

N155 · Two: net non-performing assets, the bad loans left after provisions, of three per cent or less.

N156 · Three: a net profit in each of the last three years.
> 1 N: "2. Net NPA ≤ 3 % · 3. Net profit, last 3 years" [F14]

N157 · Four: the minimum capital RBI prescribes, including the capital conservation buffer, the extra capital kept aside for bad years.
> 1 N: "4. Minimum prescribed capital incl. CCB" [F14]

N158 · Older books say ten per cent capital adequacy for this; the rule now says the minimum capital with the buffer.

N159 · Miss any one, and the bank can join only as a client.
> 1 C: trap card "'10 % CRAR' ✗ old wording · min capital incl. CCB ✓ · fails any → client · own and client deals kept separate" [F14]

N160 · Rule three. Meera asks whether foreign funds can trade Interest Rate Futures beside domestic banks.

N161 · Yes. Foreign Portfolio Investors, funds from abroad that buy Indian bonds and shares, may.
> 1 C: exam card 3 "FPIs in IRFs (Rupee IRD Directions 2025, eff. 1 Mar 2026)" [F29]

N162 · Together, all Foreign Portfolio Investors may hold a net long position, futures bought minus futures sold, of at most five thousand crore rupees.

N163 · And each one may sell short only up to the bonds and bought futures it already holds.
> 1 N: "All FPIs: net long ≤ ₹5,000 cr · each FPI: gross short ≤ long G-secs + long IRFs" [F29]

N163h · Rule four, and it has come in more than one paper. A client's forward ends in the bank's favour, and the client does not pay. After how long is that money a bad debt?
> 1 C: "Derivative money due, not paid · NPA after?" · H: 5 s

N163i · Ninety days from the due date, the same as a loan. Two months late is not enough, and that is how the option tries to catch you.
> 1 C: "Derivative receivable: NPA after 90 days · 2 months ✗" [IRACP Directions para 42(9)]

N163j · And once that happens on a forward, a plain swap or an option, the client's loans at the same bank become bad loans too. The bank looks at the borrower, not at one account.
> 1 S: one client, arrows from "forward" to "all funded loans", all turning red "borrower-wise" [para 52(1)]

N163a · Before Farhan's evening audit, one case where you build each figure yourself. Coromandel Pharma, an exporter, expects seventy-five thousand dollars at month end. Today's spot rate is eighty-five forty. It sells month-end dollar-rupee futures at eighty-six ten.
> 1 S: case board "Coromandel Pharma · exporter · $75,000 month-end · spot 85.40 · sells futures @ 86.10" [F22]

N163b · Step one: how many lots, and why sell?
> 1 N: "Lots? Buy or sell?" [F22] · H: 5 s

N163c · Seventy-five lots, at a thousand dollars each. An exporter fears a weaker dollar, so it sells, locking the rate it will sell at.
> 1 N: "75,000 ÷ 1,000 = 75 lots · exporter → sell (short) ✓" [F22]

N163d · Step two, pause if you need a calculator: on the last trading day the FBIL rate is eighty-five sixty-two. Does Coromandel receive or pay, and how much?
> 1 N: "Final FBIL 85.62 · receive or pay? how much?" [F22, F23] · H: 14 s

N163e · It receives. The seller gains eighty-six ten minus eighty-five sixty-two: forty-eight paise, times seventy-five thousand dollars, thirty-six thousand rupees. The eighty-five forty spot rate plays no part.
> 1 N: "86.10 − 85.62 = 0.48 × 75,000 = ₹36,000 received ✓ · 85.40 plays no part" [F23]

N163f · Step three: its dollars now fetch less than the eighty-six ten it locked. Does the hedge still work?
> 1 N: "Weaker dollar: does the hedge work?" · H: 4 s

N163g · Yes. The thirty-six thousand rupees received makes up what the weaker dollar takes away, so Coromandel ends close to the eighty-six ten it locked.
> 1 N: "₹36,000 gain offsets the weaker dollar → ≈ 86.10 locked ✓" [F23]

## Close

N164 · Now Farhan's evening audit. Three requests are on his desk.
> 1 S: Farhan's audit file "South Bank · Mid-Office audit · illustrative"

N165 · One: an exporter wants to cancel a dollar-rupee forward today and book it again tomorrow.
> 1 S: audit list "1. Cancel & rebook INR FX forward"

N166 · Two: a small bank that made a loss two years ago wants to become a member of the currency exchange.
> 1 S: audit list adds "2. Bank with a loss 2 years ago applies for membership"

N167 · Three: a trainee wants to buy Interest Rate Futures to protect the bank's bonds from rising rates. How many of the three should Farhan stop?
> 1 S: audit list adds "3. Trainee: buy IRF to hedge bonds" · H: 5 s

N168 · All three. Rebooking a cancelled hedge is not allowed, and membership needs a profit in each of the last three years.

N169 · And a bond book is protected by selling Interest Rate Futures, not buying them.
> 1 N: "All 3 stopped ✓" [F14, F16, F30]

N169a · Five exam-style questions before we close. Question one, no options, pause if you need a calculator: an importer buys thirty lots at eighty-six twenty-five when spot is eighty-five eighty. The final rate is eighty-five ninety. Profit or loss, and how much?
> 1 S: board "Past-exam forms" · 2 N: "Long 30 lots @ 86.25 · spot 85.80 · final 85.90 · P/L?" [F23] · H: 14 s

N169b · A loss of ten thousand five hundred rupees. Eighty-five ninety minus eighty-six twenty-five is minus thirty-five paise, times thirty thousand dollars. The spot rate is the distractor.
> 1 N: "(85.90 − 86.25) × 30,000 = −₹10,500 ✓ · spot = distractor" [F23]

N169c · Question two, three statements. One: a derivative traded between banks on an electronic trading platform is still over the counter. Two: futures cash moves daily on T plus one and finally on T plus two. Three: currency futures stop trading on the last Wednesday of the month. Which are correct?
> 1 N: "1 ETP deal = OTC · 2 daily T+1, final T+2 · 3 last Wednesday" [F10, F22] · H: 9 s

N169d · One and two. The last trading day is two working days before the month ends.
> 1 N: "1 and 2 ✓ · last trading day = 2 working days before month-end" [F10, F22]

N169e · Question three, no options: a treasury holds four crore rupees of ten-year G-secs and sells Interest Rate Futures at one hundred point eight zero. The futures fall to one hundred point three zero. What is the gain on the futures? Try it on the calculator; stop the video if you need longer.
> 1 N: "₹4 cr G-secs · sell IRF @ 100.80 → 100.30 · gain?" · H: 12 s

N169f · Two lakh rupees. Four crore divided by two lakh is two hundred lots. Fifty paise times two thousand bonds is a thousand rupees a lot, times two hundred.
> 1 N: "200 lots × (0.50 × 2,000 = ₹1,000) = ₹2,00,000 ✓"

N169g · Question four: a regional rural bank wants to quote a bond forward on a ninety-one-day Treasury Bill to a small retail firm. How many rules does that one quote break?
> 1 N: "RRB · bond forward on a 91-day T-Bill · retail firm · rules broken?" · H: 6 s

N169h · Three. A regional rural bank cannot quote bond forwards, a Treasury Bill does not qualify, and the client must be non-retail.
> 1 N: "3 ✓: RRB can't quote · T-Bill excluded · client must be non-retail"

N169i · Question five: spot the false statement among these three. One: a retail user may take a rupee interest-rate derivative without any exposure. Two: a non-retail user may. Three: a market-maker needs no exposure to quote. Which one is false?
> 1 N: "Not true? retail, no exposure · non-retail · market-maker" · H: 9 s

N169j · The first. A retail user may only hedge a real exposure.
> 1 N: "Retail without exposure ✗ · hedge only"

N170 · Could you explain it to a colleague now? What derivatives protect, how an exchange differs from OTC, and how Meera protects her bonds.
> H: 6 s

N172 · Here is how I would say it. Derivatives protect against market risk only, for the bank's own book, for clients, and for trading.
> 1 M: twig lights "who and why"

N173 · OTC is custom with counterparty risk; an exchange is standard, cleared by a CCP, with daily cash on T plus one and final settlement from FBIL on T plus two.
> 1 M: twigs light "OTC vs exchange · forwards · futures"

N174 · And when rates rise, a bond book is protected by selling Interest Rate Futures short.
> 1 M: twig lights "IRF"

N175 · One practice sum before next time: a trader sells twenty lots of dollar-rupee futures at eighty-four point eight zero.
> 1 C: homework card "Short 20 lots USD-INR @ ₹84.8000"

N176 · The next day, it settles at eighty-four point nine five. Work out whether it is a credit or debit, and how many rupees, and bring that answer next time.
> 1 C: homework card adds "Next day ₹84.9500 · credit or debit? ₹?"

N177 · Today each deal locked one price for one date. Next class, a bank trades a whole stream of interest payments, floating for fixed.
> 1 S: preview card "Next class: trading a stream of interest payments"

N178 · That covers forwards, futures, and IRFs for the exporter, the importer, and Meera. Take a break; next class we look at FRAs and swaps.
> 1 S: full branch glows; fade out
