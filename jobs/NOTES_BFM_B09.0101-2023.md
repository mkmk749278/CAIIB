# Write the notes of one class: CAIIB Bank Financial Management · class B09: Market Risk Management, Front, Middle and Back Office, Limits · 2027-01-01 20:23 IST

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
"id": "B09", "video" and "rule" exactly as: {"video": "HVv5ecwU78E", "rule": "Rules as at 31 December 2026"}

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
[0] Last class we finished Godavari Bank's year-end capital sheet. Tonight we step onto its dealing floor, where prices and risk move every minute.
[11] First, check the number you carried home from last class: a bond book worth five hundred crore, daily volatility of one percent, and a bad day sitting two point three three standard deviations out. Roughly how many crore could that book lose on such a day?
[36] One percent of five hundred crore is five crore, which is one standard deviation in rupees. Multiply five by two point three three, and you get eleven point six five crore.
[49] From our statistics class, two point three three cuts off the worst one percent of days, so on roughly one trading day in a hundred this book can lose more than eleven point six five crore. That figure is called Value at Risk, VaR, and next class we will build it three different ways.
[69] Tonight's focus is the people and guardrails around those bonds: a dealer named Kiran is sitting on that five-hundred-crore book right now, and we need to know who decides how much he may hold, who watches him, and who stops him.
## Chapter 1 · What moves the price
[83] Wait a second, let us start even simpler. Before I define market risk, what could make Kiran's bonds lose value by this afternoon?
[96] Interest rates, first and foremost. In RBI's words, market risk is the risk of losses arising from movements in market prices: interest rates, prices of securities, foreign exchange rates, and equity prices. The Basel definition names four factors: interest rates, exchange rates, equity prices, and commodity prices.
[118] Basel also counts positions both on and off the balance sheet, so a forward contract or an interest rate swap on the desk carries market risk just like a bond.
[129] It is not just the price level that matters, but the swings as well. RBI's text explicitly includes the volatility of those prices, because a calm market and a jumpy market at the exact same rate carry very different risk.
[143] Since every one of those four factors hits the bank through a price move, market risk also carries a second, shorter name in the exam. What would you call it?
[158] Price risk. RBI's own guidance note uses the phrase price risk when talking about the models that measure it. The CAIIB paper asked for this alternate name in June twenty twenty-three, and again in December twenty twenty-four.
[172] It has even appeared without options, so keep those two exact words ready: price risk, not basis risk and not credit risk.
[181] Market risk lives primarily in the trading book, which for capital purposes today means securities held for trading, HFT, only. Because trading-book securities are bought to profit from short-term price moves and marked to market daily, price risk is the first worry there; the banking book is held for customer relationships, steady income, and statutory needs, where earnings and economic value are the focus.
[209] Now picture a subtle twist. Kiran holds a corporate bond, and a rating agency downgrades that company from double-A to single-A while market interest rates do not move at all. Does Kiran still lose money?
[227] Yes. A lower rating means investors demand a higher yield, and a higher yield pushes the bond's price down. That is credit risk showing up inside the trading book through a rating downgrade or a default, the very specific risk we charged capital for in the market-risk capital class. Trading-book policies therefore set minimum rating standards.
[251] One more kind of credit risk on the desk. Kiran enters an interest rate swap with another bank, and today the swap's mark-to-market value is positive two crore to Godavari. Who carries the credit risk right now: Godavari, or the other bank?
[272] Godavari. If the other bank fails today, Godavari loses the two crore it is owed. RBI's capital rules measure current credit exposure on derivatives as the sum of positive mark-to-market values; if the swap were worth minus two crore to Godavari, the other bank would carry the credit risk.
[291] Watch out for an old textbook slip that says derivative credit risk arises when mark-to-market value is negative. Positive to you means the counterparty owes you money.
[302] So if an exam question lists several swaps with plus and minus values, add only the positive ones to get current credit exposure.
[311] Check yourself: what are the four market-risk factors in the Basel definition?
[320] Interest rates, exchange rates, equity prices, and commodity prices. Two more points from this part: inside the trading book, downgrades hit bond prices, and a derivative carries credit risk only when its value is positive to you.
## Chapter 2 · Who does what
[337] Now that you know what moves prices on Kiran's screen, let us meet the people who keep him inside the lines.
[347] RBI issued a fresh Guidance Note on Market Risk Management on twenty-eight November twenty twenty-five for all commercial banks, including small finance banks, payments banks, and local area banks, and repealed the old two thousand two note. Old two thousand two figures still float around in older practice books, and I will flag every one of them as we go.
[369] The ideal governance structure runs four tiers from top to bottom: the Board, the Risk Management Committee, the Asset Liability Management Committee, ALCO, and the market risk group, or middle office. Which of these four tiers sets the bank's overall risk limits?
[391] The Board. It holds overall responsibility, decides the risk management policy, sets the overall limits for liquidity, interest rate, foreign exchange, and equity price risks, and lays down the review, reporting, and audit standards.
[407] Right below sits the Risk Management Committee, RMC, a Board-level sub-committee that may include the CEO, the Chief Risk Officer, and the heads of credit, market, and operational risk. The Board sets the big limits; the RMC reviews and approves the working limits under them, including triggers and stop-losses for both books. It also sets measurement and reporting policies, oversees robust models, and ensures independent market risk managers are appointed.
[438] Third is ALCO, the top operational committee for managing the balance sheet inside the Board's parameters. It ensures the bank stays within the Board's limits and aligns business strategy with risk appetite, covering deposit and loan pricing, maturity mix, rate views, funding, and transfer pricing.
[458] The fourth tier is the market risk group, or middle office, which we will walk into in a moment. Note one small exam trap: under RBI's twenty twenty-five Asset Liability Management Directions for liquidity risk, that fourth tier is called the ALM support group instead of the market risk group.
[476] Now step onto the treasury floor itself, split into three separate rooms. The front office is the dealing room, where Kiran trades. Suppose Kiran closes a big bond deal on the phone at four in the afternoon. Who should issue the written trade confirmation to the counterparty bank?
[497] Never Kiran. The back office issues and receives every trade confirmation. If a dealer could confirm his own trades, he could easily hide a losing deal. That is why the back office is the primary control framework, segregated from the dealing room by separate reporting lines, separate physical space, and separate system access.
[517] The back office also owns two vital checks. First, reconciling nostro and vostro accounts, our accounts abroad and foreign banks' rupee accounts here, on time, and escalating any material break to top management. Second, sourcing market rates independently of the dealing room, including for VaR.
[538] It also checks limit usage independently from settlement records alongside the middle office's daily risk watch, and clears every payment under at least dual control, meaning two pairs of hands.
[551] Dealers in the front office sign a written undertaking to obey the dealing-room manual, starting with the codes of conduct of FEDAI, the Foreign Exchange Dealers' Association of India, and FIMMDA, the Fixed Income Money Market and Derivatives Association, plus all internal and RBI limits.
[571] The dealing-room manual also sets basic discipline: use only RMC-approved brokers, take no gifts from them, stick to dealing hours and overnight cut-offs, and keep every deal confidential.
[585] Watch three broker rules that exam statements like to twist: a broker acts only as an intermediary and never deals as a principal, broker notes must reach the back office the same day, and brokerage is paid only by the back office.
[600] And if the dealing room takes proprietary trading positions on the bank's own account, it may do so only inside a discretionary limit granted by the Risk Management Committee.
[611] One dealing-room rule often surprises branch officers: dealers must take mandatory leave, and banks rotate treasury staff. Why would RBI insist on forcing a dealer to go on leave?
[627] Because a hidden or manipulated trade needs the same person sitting at the desk to keep covering it up. When someone else runs the book while the dealer is away, hidden losses tend to surface. Here is a classic two thousand two trap: the repealed note specified at least fourteen days of continuous leave, whereas today's twenty twenty-five note simply requires compliance with the mandatory leave requirement and staff rotation policy without naming fourteen days.
[655] Between the front and back rooms sits the middle office, run by Lata. Her team handles independent market risk monitoring, measurement, analysis, and what-if simulations. To whom must Lata report: the head of treasury, or ALCO?
[676] To ALCO, and strictly independently of the treasury function; reporting to the treasury head would mean judging her own boss's desk. Every day, the middle office also monitors potential loss in Price Value of a Basis Point, PVBP, meaning how much the portfolio loses for a one-hundredth of one percent rate move, against its limit.
[699] Every product a desk trades must sit inside an approved Market Risk Product Programme that lays down the procedures, limits, and controls for that product.
[709] What if Kiran wants to trade a brand-new product whose full product programme has not been approved yet?
[719] It may run temporarily on a Product Transaction Memorandum, a PTM, carrying the minimum procedures, limits, and controls until the full Market Risk Product Programme is ready.
[730] December twenty twenty-six asked these exact middle-office duties: independent monitoring and measurement, limit-usage checks, simulations, and reporting to ALCO. An option that has the middle office reporting to the treasury head, or confirming trades, is the planted wrong answer.
[749] Quick check on segregation: why must the back office, rather than the dealer, issue and receive trade confirmations?
[760] So no trade can be hidden or altered; the person who executes a deal must never verify his own trade.
## Chapter 3 · Limits, triggers and reports
[768] From memory, who approves market-risk limits and stop-losses, and who monitors and reports limit usage independently to ALCO?
[782] The Risk Management Committee approves them, and the middle office monitors and reports to ALCO. See how the work passes down: Board sets the limits, RMC approves limits and stop-losses, ALCO runs balance-sheet strategy. Front office trades, middle office reports independently to ALCO, and back office confirms, reconciles, sources rates, and pays under dual control.
[813] Now let us look at the limits themselves. What kinds of limits would you put on Kiran's desk?
[822] Three core kinds. First, a sensitivity limit, such as basis point value, capping how much the book loses for a one-hundredth of a percent rate move. Second, a VaR limit, capping how large a bad day may be. Third, a stop-loss or action trigger, forcing a cut once losses reach a preset amount. Extra limits like basis-risk limits sit inside the product programme.
[847] RBI's twenty twenty-five note makes sensitivity limits and VaR limits mandatory for every marked-to-market trading activity, on systems that compute sensitivities every day. And who approves what? The Board, the overall limits. The Risk Management Committee, the working limits under them. Top management, each desk's own stop-loss or action triggers, inside those limits.
[873] Limit requests go annually to the Risk Management Committee, which judges the front office's capacity, internal controls, audit ratings, and past revenues before approving them.
[884] Notice RBI's exact phrase for VaR: top management, meaning the senior executive layer under the Board, sets one bank-wide VaR limit covering the entire trading portfolio, forex, gold, and derivatives included, then splits it desk by desk alongside loss tolerance levels, usually at ninety-five to ninety-nine percent confidence.
[908] Picture a rough afternoon on the floor. Kiran's book is down ninety lakh rupees against a stop-loss of one crore. Yields keep climbing, and by four o'clock his loss hits one crore and ten lakh, ten lakh past the stop-loss. What happens next?
[929] Lata's middle-office screen flags the breach and escalates it independently to authority above the desk, never leaving it solely with Kiran's desk. The position is cut, or senior authority decides the action; Kiran never sits quietly hoping the market rebounds.
[945] Next, think about the computer models that price Kiran's bonds and calculate his VaR. Who should validate those models?
[957] Never the people who built them. The Risk Management Committee administers the model control and certification policy: every valuation and risk model must be fully documented, independently tested and validated, and have its assumptions reviewed annually.
[973] Prices are policed too: every deal must be executed and revalued at market rates that are independently checked. And banks must run stress tests on both the trading book and the banking book, preferably quarterly, or sooner whenever assumptions or markets shift, as ALCO decides.
[991] RBI calls that price verification the rate reasonability process, ensuring no dealer can book an off-market trade to hide a loss.
[1000] VaR is also back-tested against actual outcomes, and stress testing supplements VaR rather than replacing it, because VaR relies on past market history and can miss extreme shocks.
[1013] Now imagine you are the CEO receiving a daily risk report on Kiran's trading desk from the independent middle office. What two or three qualities would you insist on before trusting it?
[1029] Timely, reasonably accurate, highlighting portfolio risk concentrations, carrying written commentary, and concise. A flawless report that arrives late cannot stop a loss. Another two thousand two trap: older books rank these qualities in order of importance, whereas today's twenty twenty-five note simply lists all five without ranking.
[1053] Quick check on model governance. Kiran's desk writes a new pricing model, and Kiran says his desk colleague who coded it has already tested it thoroughly. Is that enough?
[1068] No, because validation must be independent of the people who built the model. So the controls are these: every marked-to-market desk runs daily sensitivity and VaR limits plus top-management stop-losses. Models are validated independently and reviewed yearly. Stress tests supplement VaR quarterly. And risk reports must be timely, accurate and concise, with commentary, and must show where risk is concentrated.
## Chapter 4 · When nobody wants to buy, and cutting the risk
[1098] That locks in the limits, models, and reports. Now look at a risk that stays invisible until Kiran actually tries to sell.
[1110] Imagine Kiran must sell a bond in a hurry, and almost nobody is bidding. His screen shows one price, yet the deal he can actually close is far worse. What is that risk called?
[1127] Market liquidity risk. That is the risk that a bank cannot easily offset or exit a position at the prevailing market price because the market lacks depth or is disrupted.
[1138] Keep that separate from funding liquidity risk, which is not being able to meet expected and unexpected cash flows and collateral needs efficiently without hurting daily operations or financial condition. We will cover funding liquidity in the liquidity classes; tonight is about exiting a trading position.
[1157] Market liquidity risk comes in two shapes. Sometimes only one odd, thinly traded bond is stuck while the rest of the market trades smoothly: that is asset-specific liquidity risk. Other times the entire market freezes in a crisis: that is market-wide liquidity risk.
[1176] This directly affects risk numbers too: the longer a thinly traded position takes to exit, the longer it stays exposed to price swings, which is why RBI's note lets banks adjust their VaR models for the liquidity of different assets.
[1191] In practice, a careful desk limits trading-liquidity risk by avoiding a large share of any single issue, thinly traded instruments, unusual maturities, and one-way markets where everyone wants to sell at once.
[1205] Test that distinction on an exam scenario. A monthly report to ALCO shows a drop in the value of the bank's securities because their market prices fell. Which risk is that?
[1220] Market risk, plain and simple. June twenty twenty-six asked this exact question inside a risk-report case.
[1227] In any risk-report case, sort strictly by cause: security prices fall is market risk, a borrower fails to pay is credit risk, and cash cannot be raised for outflows is funding liquidity risk.
[1242] Now the final piece: mitigating market risk. Each factor has a matching tool. When rates rise against Kiran's bonds, he can reduce or close the position, shorten duration, or hedge with an interest rate swap or a bond future. For a currency exposure, he can use a forward, a future, a money-market hedge, or an option. We will work the mechanics of each derivative in the treasury classes; tonight just match the tool to the risk.
[1269] Across every desk, one broad defence also helps: hold negatively correlated positions, meaning holdings that do not move in the same direction, so a gain in one cushions a loss in another, alongside firm limits themselves.
[1285] Remember that every hedge has a cost. Hedging cuts upside along with downside, buying an option to cap downside costs a premium, and a private over-the-counter hedge with another bank introduces counterparty credit risk, which is much lower when cleared through a central counterparty.
[1302] Quick check on liquidity shapes. One government bond trades all day while an old state-loan bond has not traded for a month. If the entire bond market froze during a crisis, which kind of liquidity risk would that freeze be?
[1320] Market-wide liquidity risk; the single dusty bond on its own is asset-specific. Market liquidity is failing to exit a position; funding liquidity is running out of cash. And hedges cut downside at the cost of some upside and, over the counter, bring counterparty risk.
## A case from the risk report
[1339] Now put all four pieces to work on Godavari Bank's month-end risk report, using illustrative figures. I will read four short lines; decide who should act, or what each line means, before I answer.
[1353] Line one: the forex desk crossed its VaR limit on three days this month, and the head of forex reports the breaches himself in his own memo. What is wrong with that picture?
[1369] The breach report must come independently from the middle office, never solely from the desk that broke the limit.
[1377] Line two: Brent crude jumps twenty percent this month, bond yields rise so the bond book loses value, and the rupee weakens. Which risk factors moved?
[1392] Market risk across two factors at once: interest rates and the exchange rate. Costlier oil stokes inflation fears, pushing yields up and bond prices down, while a heavier oil import bill weakens the rupee.
[1406] How should Godavari's treasury respond to that oil shock?
[1415] Shorten bond duration or hedge with interest rate swaps, cover open currency exposures using forwards or options, and diversify holdings so one macro shock does not hit every position at once.
[1428] Line three: a desk wants to trade a new structured product next week, while its full Market Risk Product Programme will take three months to finish. Is that allowed?
[1443] Yes, temporarily under a Product Transaction Memorandum, a PTM, with its own minimum procedures, limits, and controls until the full programme is approved.
[1454] Line four: Godavari holds forty percent of one small corporate bond issue that hardly anyone else trades. What is the risk worry here?
[1467] Asset-specific market liquidity risk: if Godavari has to sell, its own order will push the price against itself.
[1475] Keep that oil scenario handy, because a sudden oil-price surge and treasury's response appeared in June twenty twenty-three.
## Past-exam round
[1483] Eight short exam-style questions now, and you answer first. Question one: who sets the bank's limits for liquidity, interest rate, foreign exchange, and equity price risk?
[1500] The Board. Question two: who may grant the dealing room a discretionary proprietary limit for positions of its own?
[1512] The Risk Management Committee. Question three: treasury payments in the back office must run under at least how many people's control?
[1525] Two, meaning at least dual control. Question four: who sets the bank-wide VaR limit before it is split across desks?
[1539] Top management. Question five: under today's twenty twenty-five market risk note, what is the fourth governance tier below ALCO?
[1553] The market risk group, or middle office. Question six: what is the name of the risk that a bank cannot meet its cash payments as they fall due?
[1569] Funding liquidity risk, whereas market liquidity is about exiting a position. Question seven: how often should stress tests preferably be run?
[1583] Quarterly, or sooner when markets or assumptions change. Question eight: dealers sign up to the codes of conduct of which two Indian market bodies?
[1598] FEDAI and FIMMDA. If a who-does-what question slipped, revisit the three treasury rooms; if a limit, test, or report slipped, revisit controls; and if a liquidity label slipped, revisit market versus funding liquidity.
## The floor from memory
[1615] Four boxes sit empty on the board, and this time I'll wait. First box: what moves market prices, and when does a derivative carry credit risk?
[1632] Rates, currencies, shares, and commodities. Trading-book downgrades hit prices, and derivatives expose you to credit risk only when their value is positive to you. Second box: who sits above, and what does each of the three rooms do?
[1651] Board, RMC, ALCO, and middle office above; front office trading, middle office watching for ALCO, and back office confirming, reconciling, pricing, and paying under dual control. Third: which controls keep the desk honest?
[1672] Daily sensitivity and VaR limits with stop-losses, breaches escalated away from the desk, models independently checked every year, quarterly stress tests backing up VaR, and concise, timely reports. And the fourth: two kinds of liquidity, and the cost of a hedge?
[1693] Market liquidity is asset-specific or market-wide, while funding liquidity is cash outflows. Match every hedge to its factor, knowing it trades away upside and adds counterparty risk over the counter.
## Close
[1706] Walk that floor once more in your mind. Now you can place every role from the Board to the back office, spot the old two thousand two note traps, read limit breaches properly, and match every market risk to its control.
[1720] Until next class, one sum. A trading desk's one-day VaR is two crore. Using the square-root-of-time rule from our statistics class, roughly what is its ten-day VaR?
[1731] Next class we open the VaR engine itself: three ways to build it, how a bank back-tests whether its model told the truth, and how stress testing steps in on extreme days.
[1742] So now you know who trades, who watches, and who settles on the dealing floor. Switch off for tonight. Next class we calculate Value at Risk in three ways.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
