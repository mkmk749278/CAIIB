# EXAM_BFM_B_10: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_10.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B09

**Warm-up**
N001: Last class we audited Godavari Bank's year-end capital sheet; tonight we walk straight onto its dealing floor, where prices and risk move every minute.
N002: First, check the number you carried home from last class: a bond book worth five hundred crore, daily volatility of one percent, and a bad day sitting two point three three standard deviations out. Roughly how many crore could that book lose on such a day?
(pause 10 seconds)
N003: One percent of five hundred crore is five crore, which is one standard deviation in rupees. Multiply five by two point three three, and you get eleven point six five crore.
N004: From our statistics class, two point three three cuts off the worst one percent of days, so on roughly one trading day in a hundred this book can lose more than eleven point six five crore. That figure is called Value at Risk, VaR, and next class we will build it three different ways.
N005: Tonight's focus is the people and guardrails around those bonds: a dealer named Kiran is sitting on that five-hundred-crore book right now, and we need to know who decides how much he may hold, who watches him, and who stops him.

**Chapter 1 · What moves the price**
N006: Wait a second, let us start even simpler. Before I define market risk, what could make Kiran's bonds lose value by this afternoon?
(pause 4 seconds)
N007: Interest rates, first and foremost. In RBI's words, market risk is the risk of losses arising from movements in market prices: interest rates, prices of securities, foreign exchange rates, and equity prices. The Basel definition names four factors: interest rates, exchange rates, equity prices, and commodity prices.
N007a: Basel also counts positions both on and off the balance sheet, so a forward contract or an interest rate swap on the desk carries market risk just like a bond.
N008: It is not just the price level that matters, but the swings as well. RBI's text explicitly includes the volatility of those prices, because a calm market and a jumpy market at the exact same rate carry very different risk.
N009: Since every one of those four factors hits the bank through a price move, market risk also carries a second, shorter name in the exam. What would you call it?
(pause 4 seconds)
N010: Price risk. RBI's own guidance note uses the phrase price risk when talking about the models that measure it. The CAIIB paper asked for this alternate name in June twenty twenty-three, and again in December twenty twenty-four.
N010a: It has even appeared without options, so keep those two exact words ready: price risk, not basis risk and not credit risk.
N011: Market risk lives primarily in the trading book, which for capital purposes today means securities held for trading, HFT, only. Because trading-book securities are bought to profit from short-term price moves and marked to market daily, price risk is the first worry there; the banking book is held for customer relationships, steady income, and statutory needs, where earnings and economic value are the focus.
N012: Now picture a subtle twist. Kiran holds a corporate bond, and a rating agency downgrades that company from double-A to single-A while market interest rates do not move at all. Does Kiran still lose money?
(pause 4 seconds)
N013: Yes. A lower rating means investors demand a higher yield, and a higher yield pushes the bond's price down. That is credit risk showing up inside the trading book through a rating downgrade or a default, the very specific risk we charged capital for in the market-risk capital class. Trading-book policies therefore set minimum rating standards.
N014: One more kind of credit risk on the desk. Kiran enters an interest rate swap with another bank, and today the swap's mark-to-market value is positive two crore to Godavari. Who carries the credit risk right now: Godavari, or the other bank?
(pause 5 seconds)
N015: Godavari. If the other bank fails today, Godavari loses the two crore it is owed. RBI's capital rules measure current credit exposure on derivatives as the sum of positive mark-to-market values; if the swap were worth minus two crore to Godavari, the other bank would carry the credit risk.
N016: Watch out for an old textbook slip that says derivative credit risk arises when mark-to-market value is negative. Positive to you means the counterparty owes you money.
N016a: So if an exam question lists several swaps with plus and minus values, add only the positive ones to get current credit exposure.
N017: Check yourself: what are the four market-risk factors in the Basel definition?
(pause 4 seconds)
N018: Interest rates, exchange rates, equity prices, and commodity prices. Two more points from this part: inside the trading book, downgrades hit bond prices, and a derivative carries credit risk only when its value is positive to you.
[MIND MAP ON SCREEN: lesson-map node 1 "four factors · price risk · downgrade and default · positive M-T-M"]
(pause 1 seconds)

**Chapter 2 · Who does what**
N019: Now that you know what moves prices on Kiran's screen, let us meet the people who keep him inside the lines.
(pause 4 seconds)
N020: RBI issued a fresh Guidance Note on Market Risk Management on twenty-eight November twenty twenty-five for all commercial banks, including small finance banks, payments banks, and local area banks, and repealed the old two thousand two note. Old two thousand two figures still float around in older practice books, and I will flag every one of them as we go.
N021: The ideal governance structure runs four tiers from top to bottom: the Board, the Risk Management Committee, the Asset Liability Management Committee, ALCO, and the market risk group, or middle office. Which of these four tiers sets the bank's overall risk limits?
(pause 4 seconds)
N022: The Board. It holds overall responsibility, decides the risk management policy, and sets the limits for liquidity, interest rate, foreign exchange, and equity price risks, along with review, reporting, and audit standards.
N023: Right below sits the Risk Management Committee, RMC, a Board-level sub-committee that may include the CEO, the Chief Risk Officer, and the heads of credit, market, and operational risk. The Board sets the big limits; the RMC reviews and approves the working limits under them, including triggers and stop-losses for both books. It also sets measurement and reporting policies, oversees robust models, and ensures independent market risk managers are appointed.
N024: Third is ALCO, the top operational committee for managing the balance sheet inside the Board's parameters. It ensures the bank stays within the Board's limits and aligns business strategy with risk appetite, covering deposit and loan pricing, maturity mix, rate views, funding, and transfer pricing.
N025: The fourth tier is the market risk group, or middle office, which we will walk into in a moment. Note one small exam trap: under RBI's twenty twenty-five Asset Liability Management Directions for liquidity risk, that fourth tier is called the ALM support group instead of the market risk group.
N026: Now step onto the treasury floor itself, split into three separate rooms. The front office is the dealing room, where Kiran trades. Suppose Kiran closes a big bond deal on the phone at four in the afternoon. Who should issue the written trade confirmation to the counterparty bank?
(pause 4 seconds)
N027: Never Kiran. The back office issues and receives every trade confirmation. If a dealer could confirm his own trades, he could easily hide a losing deal. That is why the back office is the primary control framework, segregated from the dealing room by separate reporting lines, separate physical space, and separate system access.
N028: The back office also owns two vital checks on accounts and prices: timely reconciliation of nostro and vostro accounts, meaning our accounts abroad and foreign banks' rupee accounts here, escalating material breaks to top management; and sourcing market rates independently of the dealing room, including for VaR.
N028a: It also checks limit usage independently from settlement records alongside the middle office's daily risk watch, and clears every payment under at least dual control, meaning two pairs of hands.
N029: Dealers in the front office sign a written undertaking to obey the dealing-room manual, starting with the codes of conduct of FEDAI, the Foreign Exchange Dealers' Association of India, and FIMMDA, the Fixed Income Money Market and Derivatives Association, plus all internal and RBI limits.
N029c: That manual also binds dealers to use only brokers from the RMC-approved panel, accept no gifts from brokers, respect dealing hours and overnight cut-offs, and keep deals confidential.
N029a: Watch three broker rules that exam statements like to twist: a broker acts only as an intermediary and never deals as a principal, broker notes must reach the back office the same day, and brokerage is paid only by the back office.
N029b: And if the dealing room takes proprietary trading positions on the bank's own account, it may do so only inside a discretionary limit granted by the Risk Management Committee.
N030: One dealing-room rule often surprises branch officers: dealers must take mandatory leave, and banks rotate treasury staff. Why would RBI insist on forcing a dealer to go on leave?
(pause 4 seconds)
N031: Because a hidden or manipulated trade needs the same person sitting at the desk to keep covering it up. When someone else runs the book while the dealer is away, hidden losses tend to surface. Here is a classic two thousand two trap: the repealed note specified at least fourteen days of continuous leave, whereas today's twenty twenty-five note simply requires compliance with the mandatory leave requirement and staff rotation policy without naming fourteen days.
N032: Between the front and back rooms sits the middle office, run by Lata. Her team handles independent market risk monitoring, measurement, analysis, and what-if simulations. To whom must Lata report: the head of treasury, or ALCO?
(pause 4 seconds)
N033: To ALCO, and strictly independently of the treasury function; reporting to the treasury head would mean judging her own boss's desk. Every day, the middle office also monitors potential loss in Price Value of a Basis Point, PVBP, meaning how much the portfolio loses for a one-hundredth of one percent rate move, against its limit.
N034: Every product a desk trades must sit inside an approved Market Risk Product Programme that lays down the procedures, limits, and controls for that product.
N035: What if Kiran wants to trade a brand-new product whose full product programme has not been approved yet?
(pause 4 seconds)
N036: It may run temporarily on a Product Transaction Memorandum, a PTM, carrying the minimum procedures, limits, and controls until the full Market Risk Product Programme is ready.
N036a: The middle office's exact duties were tested in December twenty twenty-six: independent monitoring and measurement, limit-usage checks, simulations, and reporting to ALCO. Any option that has the middle office reporting to the treasury head or confirming trades is the planted wrong answer.
N037: Quick check on segregation: why must the back office, rather than the dealer, issue and receive trade confirmations?
(pause 4 seconds)
N038: So no trade can be hidden or altered; the person who executes a deal must never verify his own trade.
[MIND MAP ON SCREEN: node 2 "Board · R-M-C · ALCO · market risk group · front / middle / back · P-T-M"]
(pause 1 seconds)

**Chapter 3 · Limits, triggers and reports**
N040: From memory, who approves market-risk limits and stop-losses, and who monitors and reports limit usage independently to ALCO?
(pause 5 seconds)
N041: The Risk Management Committee approves them, and the middle office monitors and reports to ALCO. See how the work passes down: Board sets the limits, RMC approves limits and stop-losses, ALCO runs balance-sheet strategy. Front office trades, middle office reports independently to ALCO, and back office confirms, reconciles, sources rates, and pays under dual control.
(pause 5 seconds)
N041a: Now let us look at the limits themselves. What kinds of limits would you put on Kiran's desk?
(pause 4 seconds)
N042: Three core kinds. First, a sensitivity limit, such as basis point value, capping how much the book loses for a one-hundredth of a percent rate move. Second, a VaR limit, capping how large a bad day may be. Third, a stop-loss or action trigger, forcing a cut once losses reach a preset amount. Extra limits like basis-risk limits sit inside the product programme.
N043: RBI's twenty twenty-five note makes sensitivity limits and VaR limits mandatory for every marked-to-market trading activity, with trades booked on systems that compute sensitivities every day. Desks also need operational stop-loss or action triggers. Top management approves those, inside the overall limits the Risk Management Committee has approved.
N044: Limit requests go annually to the Risk Management Committee, which judges the front office's capacity, internal controls, audit ratings, and past revenues before approving them.
N045: Notice RBI's exact phrase for VaR: top management, meaning the senior executive layer under the Board, sets one bank-wide VaR limit covering the entire trading portfolio, forex, gold, and derivatives included, then splits it desk by desk alongside loss tolerance levels, usually at ninety-five to ninety-nine percent confidence.
N046: Picture a rough afternoon on the floor. Kiran's book is down ninety lakh rupees against a stop-loss of one crore. Yields keep climbing, and by four o'clock his loss hits one crore and ten lakh, ten lakh past the stop-loss. What happens next?
(pause 5 seconds)
N047: Lata's middle-office screen flags the breach and escalates it independently to authority above the desk, never leaving it solely with Kiran's desk. The position is cut, or senior authority decides the action; Kiran never sits quietly hoping the market rebounds.
N048: Next, think about the computer models that price Kiran's bonds and calculate his VaR. Who should validate those models?
(pause 4 seconds)
N049: Never the people who built them. The Risk Management Committee administers the model control and certification policy: every valuation and risk model must be fully documented, independently tested and validated, and have its assumptions reviewed annually.
N050: Prices are policed too: every deal must be executed and revalued at market rates that are independently checked. And banks must run stress tests on both the trading book and the banking book, preferably quarterly, or sooner whenever assumptions or markets shift, as ALCO decides.
N050a: RBI calls that price verification the rate reasonability process, ensuring no dealer can book an off-market trade to hide a loss.
N051: VaR is also back-tested against actual outcomes, and stress testing supplements VaR rather than replacing it, because VaR relies on past market history and can miss extreme shocks.
N052: Now imagine you are the CEO receiving a daily risk report on Kiran's trading desk from the independent middle office. What two or three qualities would you insist on before trusting it?
(pause 5 seconds)
N053: Timely, reasonably accurate, highlighting portfolio risk concentrations, carrying written commentary, and concise. A flawless report that arrives late cannot stop a loss. Another two thousand two trap: older books rank these qualities in order of importance, whereas today's twenty twenty-five note simply lists all five without ranking.
N054: Quick check on model governance. Kiran's desk writes a new pricing model, and Kiran says his desk colleague who coded it has already tested it thoroughly. Is that enough?
(pause 4 seconds)
N055: No, because validation must be independent of the people who built the model. So the controls are these: every marked-to-market desk runs daily sensitivity and VaR limits plus top-management stop-losses. Models are validated independently and reviewed yearly. Stress tests supplement VaR quarterly. And risk reports must be timely, accurate and concise, with commentary, and must show where risk is concentrated.
[MIND MAP ON SCREEN: node 3 "limits: sensitivity · VaR · stop-loss · daily · breach reported independently · model checks · five report qualities"]
(pause 1 seconds)

**Chapter 4 · When nobody wants to buy, and cutting the risk**
N056: That locks in the limits, models, and reports. Now look at a risk that stays invisible until Kiran actually tries to sell.
(pause 3 seconds)
N057: Imagine Kiran must sell a bond in a hurry, and almost nobody is bidding. His screen shows one price, yet the deal he can actually close is far worse. What is that risk called?
(pause 4 seconds)
N058: Market liquidity risk. RBI defines it as the risk that a bank cannot easily offset or eliminate a position at the prevailing market price because of inadequate market depth or market disruption.
N059: Keep it cleanly apart from funding liquidity risk, which is the risk of not meeting expected and unexpected cash flows and collateral needs efficiently without hurting daily operations or financial condition. Funding liquidity belongs to our later liquidity classes; tonight's focus is exiting a trading position.
N060: Market liquidity risk comes in two shapes. Sometimes only one odd, thinly traded bond is stuck while the rest of the market trades smoothly: that is asset-specific liquidity risk. Other times the entire market freezes in a crisis: that is market-wide liquidity risk.
N061: This directly affects risk numbers too: the longer a thinly traded position takes to exit, the longer it stays exposed to price swings, which is why RBI's note lets banks adjust their VaR models for the liquidity of different assets.
N062: In practice, a careful desk limits trading-liquidity risk by avoiding a large share of any single issue, thinly traded instruments, unusual maturities, and one-way markets where everyone wants to sell at once.
N063: Test that distinction on an exam scenario. A monthly report to ALCO shows a drop in the value of the bank's securities because their market prices fell. Which risk is that?
(pause 4 seconds)
N064: Market risk, plain and simple. June twenty twenty-six asked this exact question inside a risk-report case.
N064a: In any risk-report case, sort strictly by cause: security prices fall is market risk, a borrower fails to pay is credit risk, and cash cannot be raised for outflows is funding liquidity risk.
N065: Now the final piece: mitigating market risk. Each factor has a matching tool. When rates rise against Kiran's bonds, he can reduce or close the position, shorten duration, or hedge with an interest rate swap or a bond future. For a currency exposure, he can use a forward, a future, a money-market hedge, or an option. We will work the mechanics of each derivative in the treasury classes; tonight just match the tool to the risk.
N065a: Across every desk, one broad defence also helps: hold negatively correlated positions, meaning holdings that do not move in the same direction, so a gain in one cushions a loss in another, alongside firm limits themselves.
N066: Remember that every hedge has a cost. Hedging cuts upside along with downside, buying an option to cap downside costs a premium, and a private over-the-counter hedge with another bank introduces counterparty credit risk, which is much lower when cleared through a central counterparty.
N067: Quick check on liquidity shapes. One government bond trades all day while an old state-loan bond has not traded for a month. If the entire bond market froze during a crisis, which kind of liquidity risk would that freeze be?
(pause 4 seconds)
N068: Market-wide liquidity risk; the single dusty bond on its own is asset-specific. Market liquidity is failing to exit a position; funding liquidity is running out of cash. And hedges cut downside at the cost of some upside and, over the counter, bring counterparty risk.
[MIND MAP ON SCREEN: node 4 "market vs funding liquidity · asset-specific vs market-wide · hedge by factor"]
(pause 1 seconds)

**A case from the risk report**
N069: Now put all four pieces to work on Godavari Bank's month-end risk report, using illustrative figures. I will read four short lines; decide who should act, or what each line means, before I answer.
N070: Line one: the forex desk crossed its VaR limit on three days this month, and the head of forex reports the breaches himself in his own memo. What is wrong with that picture?
(pause 5 seconds)
N071: The breach report must come independently from the middle office, never solely from the desk that broke the limit.
N072: Line two: Brent crude jumps twenty percent this month, bond yields rise so the bond book loses value, and the rupee weakens. Which risk factors moved?
(pause 5 seconds)
N073: Market risk across two factors at once: interest rates and the exchange rate. Costlier oil stokes inflation fears, pushing yields up and bond prices down, while a heavier oil import bill weakens the rupee.
N074: How should Godavari's treasury respond to that oil shock?
(pause 5 seconds)
N075: Shorten bond duration or hedge with interest rate swaps, cover open currency exposures using forwards or options, and diversify holdings so one macro shock does not hit every position at once.
N076: Line three: a desk wants to trade a new structured product next week, while its full Market Risk Product Programme will take three months to finish. Is that allowed?
(pause 5 seconds)
N077: Yes, temporarily under a Product Transaction Memorandum, a PTM, with its own minimum procedures, limits, and controls until the full programme is approved.
N078: Line four: Godavari holds forty percent of one small corporate bond issue that hardly anyone else trades. What is the risk worry here?
(pause 4 seconds)
N079: Asset-specific market liquidity risk: if Godavari has to sell, its own order will push the price against itself.
N080: Keep that oil scenario handy, because a sudden oil-price surge and treasury's response appeared in June twenty twenty-three.

**Past-exam round**
N081: Eight short exam-style questions now, and you answer first. Question one: who sets the bank's limits for liquidity, interest rate, foreign exchange, and equity price risk?
(pause 5 seconds)
N082: The Board. Question two: who may grant the dealing room a discretionary proprietary limit for positions of its own?
(pause 5 seconds)
N083: The Risk Management Committee. Question three: treasury payments in the back office must run under at least how many people's control?
(pause 5 seconds)
N084: Two, meaning at least dual control. Question four: who sets the bank-wide VaR limit before it is split across desks?
(pause 5 seconds)
N085: Top management. Question five: under today's twenty twenty-five market risk note, what is the fourth governance tier below ALCO?
(pause 5 seconds)
N086: The market risk group, or middle office. Question six: what is the name of the risk that a bank cannot meet its cash payments as they fall due?
(pause 5 seconds)
N087: Funding liquidity risk, whereas market liquidity is about exiting a position. Question seven: how often should stress tests preferably be run?
(pause 5 seconds)
N088: Quarterly, or sooner when markets or assumptions change. Question eight: dealers sign up to the codes of conduct of which two Indian market bodies?
(pause 5 seconds)
N089: FEDAI and FIMMDA. If a who-does-what question slipped, revisit the three treasury rooms; if a limit, test, or report slipped, revisit controls; and if a liquidity label slipped, revisit market versus funding liquidity.

**The floor from memory**
N090: Four boxes sit empty on the board, and this time I'll wait. First box: what moves market prices, and when does a derivative carry credit risk?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 6 seconds)
N091: Rates, currencies, shares, and commodities. Trading-book downgrades hit prices, and derivatives expose you to credit risk only when their value is positive to you. Second box: who sits above, and what does each of the three rooms do?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N092: Board, RMC, ALCO, and middle office above; front office trading, middle office watching for ALCO, and back office confirming, reconciling, pricing, and paying under dual control. Third: which controls keep the desk honest?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N093: Daily sensitivity and VaR limits with stop-losses, breaches escalated away from the desk, models independently checked every year, quarterly stress tests backing up VaR, and concise, timely reports. And the fourth: two kinds of liquidity, and the cost of a hedge?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N094: Market liquidity is asset-specific or market-wide, while funding liquidity is cash outflows. Match every hedge to its factor, knowing it trades away upside and adds counterparty risk over the counter.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 5 adds "factors · who does what · limits · trading liquidity · mitigation"]

**Close**
N095: With that floor map in place, you can spot credit risk inside a trading book, place every role from the Board to the back office, catch old two thousand two note traps, read limit breaches properly, and match every risk to its control.
N096: One quick number to carry to next class. A trading desk's one-day VaR is two crore. Using the square-root-of-time rule from our statistics class, work out roughly what its ten-day VaR will be.
N097: Next class we open the VaR engine itself: three ways to build it, how a bank back-tests whether its model told the truth, and how stress testing steps in on extreme days.
N098: That wraps up who trades, who watches, and who verifies on the dealing floor. Switch off for tonight; next class we calculate Value at Risk three different ways.

## The questions
40. (B09) Theory question on Value at Risk (VaR)
157. (B09) How a sudden global oil price surge affects market risk and how treasury mitigates it
292. (B09) Value at Risk (VaR) theory
806. (B09) Direct questions on price volatility formula, Value at Risk (VaR), and Basis Point Value (BPV).
949. (B09) Credit risk model CreditMetrics (developer and what it measures)
1004. (B09) Risk report case study Q3: Which risk is indicated by losses in treasury positions from security price movements?
1037. (B09) Two to three questions on Volatility and multi-day VaR scaling [figures: 2-3 questions]
1114. (B09) Under the BCBS 1996 Market Risk Amendment, what one-tailed confidence interval and holding period must banks use for daily VaR?
1257. (B09) By what other name is Market Risk also known?
1381. (B09) Which method of calculating Value at Risk (VaR) does NOT rely on the assumption that asset returns follow a normal distribution?
1439. (B09) Which statements about Value at Risk (VaR) approaches (correlation/variance-covariance, historical simulation, Monte Carlo) are correct?
1488. (B09) What is another name for market risk (no options given)?
1522. (B09) Which statements about VaR calculation methods (correlation method, historical simulation, Monte Carlo) are correct?
1574. (B09) What is Market Risk also known as?
1595. (B09) Question on Value at Risk (VaR).
1656. (B09) Question on calculating multi-day Value at Risk (VaR) / volatility using square root of days times daily volatility.
1828. (B09) Three-mark question set on Market Risk and Treasury Operations [figures: 3 marks]
1861. (B09) Interpret an overnight Value at Risk (VaR) of 45 paise on USD/INR at 95% confidence level [figures: 45 paise; 95% confidence]
1950. (B09) Correlation approach to Value at Risk (VaR)
1988. (B09) Multi-statement question on VaR calculation approaches (Correlation method, Historical simulation, and mislabeling Monte Carlo as Correlation)
2024. (B09) Definition of Value at Risk (VaR)
2356. (B09) Define Value at Risk (VaR) and its key measurement parameters in treasury.
2374. (B09) What is the major limitation of Value at Risk (VaR)?
