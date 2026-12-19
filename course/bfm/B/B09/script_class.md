# B09 · "Who watches the dealers: market risk organised and controlled" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**

- **c1.1 (2026-12-15)**: re-based on RBI's Guidance Note of 28 Nov 2025 (the 2002 note is repealed): four tiers with the
  market risk group, RMC approves limits, mandatory leave (14 days = old), five report qualities unranked; round Q4, Q5, Q8 replaced.
- **c1 (2026-12-15)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a risk-report case just before the round, a past-exam round of eight). Module B batch 7.

- **Syllabus**: B4.1, B4.2, B4.3 (monitoring, control, reporting; measurement is B09b with B03), B4.4, B4.5. **Facts**:
  `research/bfm/facts/B4.1-B4.5_B09.md`; rows cited as [F12].
- **Rule version (opening card)**: "RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI
  (Commercial Banks – Asset Liability Management) Directions, 2025 · Capital Adequacy Directions, 2025 (as updated 7 Oct
  2026) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (Godavari Bank's treasury floor, figures
  illustrative: the dealing room behind glass, a middle-office desk, a back-office room with a locked door, and above
  them a staircase of Board, Risk Management Committee and ALCO); answer before and after every idea; four chapters
  with a recall opener and a check; a risk-report case just before the round; past-exam round; map from memory;
  "you can now".
- **People**: Kiran, a bond dealer at Godavari Bank; Lata, in its middle office. Illustrative.
- **Money**: rupees in crore, illustrative and labelled so.
- **Holds**: as "H: n s". Pause questions at least 3 s; chapter ends 1 s.
- **Say it right**: numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Good to see you all. Last class Godavari Bank sat an
  exam; tonight we walk onto its trading floor, where the risk moves every minute." / "So the dealers trade, the
  middle office watches, the back office checks, and the Board draws the lines. Switch off for a while; next class we put a
  number on a bad day, three different ways."
- **Picture**: the floor plan above; four arrows into a bond price "rates · currencies · shares · commodities"; a
  limits board beside Kiran's screen with a red stop-loss line; a report card with five ticks; a market shown as a
  crowded hall, then an empty one. The Module B map's branch 5 "Market risk" opens with "factors · who does what ·
  limits · trading liquidity · mitigation".
- **Music bed**: low under the warm-up; out for the case and the round.
- **Past-exam mentions (4)**: market risk's other name, price risk (Jun 2023, Dec 2024, N010); middle-office
  functions (Dec 2026, N039); a risk report where treasury losses come from security prices (Jun 2026, N064); an oil
  price surge and how treasury responds (Jun 2023, N080).

---

## Warm-up

N001 · Last class we audited Godavari Bank's year-end capital sheet; tonight we walk straight onto its dealing floor, where prices and risk move every minute.
> 1 S: notebook page opens; the rule-version card · 2 S: Godavari Bank's treasury floor plan, lights coming on · 3 N: "Module B · class 11"

N002 · First, check the number you carried home from last class: a bond book worth five hundred crore, daily volatility of one percent, and a bad day sitting two point three three standard deviations out. Roughly how many crore could that book lose on such a day?
> 1 S: homework card "₹500 cr · σ 1 % a day · 2.33 σ" · H: 10 s

N003 · One percent of five hundred crore is five crore, which is one standard deviation in rupees. Multiply five by two point three three, and you get eleven point six five crore.
> 1 S: the calculator "500 × 1 % = 5 · 5 × 2.33 = 11.65" · 2 S: answer box "≈ ₹11.65 cr"

N004 · From our statistics class, two point three three cuts off the worst one percent of days, so on roughly one trading day in a hundred this book can lose more than eleven point six five crore. That figure is called Value at Risk, VaR, and next class we will build it three different ways.
> 1 S: a bell curve, the left one percent shaded · 2 C: card "₹11.65 cr = 1-day VaR at 99 % (B09b: the full method)" [F19]

N005 · Tonight's focus is the people and guardrails around those bonds: a dealer named Kiran is sitting on that five-hundred-crore book right now, and we need to know who decides how much he may hold, who watches him, and who stops him.
> 1 S: Kiran at his screen; three question marks above him · 2 C: goal card "what market risk is · who does what · limits · trading liquidity · cutting the risk"

## Chapter 1 · What moves the price

N006 · Wait a second, let us start even simpler. Before I define market risk, what could make Kiran's bonds lose value by this afternoon?
> 1 S: Kiran's screen, a bond price ticking · H: 4 s

N007 · Interest rates, first and foremost. In RBI's words, market risk is the risk of losses arising from movements in market prices: interest rates, prices of securities, foreign exchange rates, and equity prices. The Basel definition names four factors: interest rates, exchange rates, equity prices, and commodity prices.
> 1 C: definition card "market risk = losses from movements in market prices" [F2] · 2 S: four arrows into a price "interest rates · exchange rates · shares · commodities" · 3 B: circle "four"

N007a · Basel also counts positions both on and off the balance sheet, so a forward contract or an interest rate swap on the desk carries market risk just like a bond.
> 1 N: "on- and off-balance-sheet positions" [F2]

N008 · It is not just the price level that matters, but the swings as well. RBI's text explicitly includes the volatility of those prices, because a calm market and a jumpy market at the exact same rate carry very different risk.
> 1 S: two price lines, one calm, one jagged, ending at the same level [F2]

N009 · Since every one of those four factors hits the bank through a price move, market risk also carries a second, shorter name in the exam. What would you call it?
> 1 S: the word "price" glowing on the screen · H: 4 s

N010 · Price risk. RBI's own guidance note uses the phrase price risk when talking about the models that measure it. The CAIIB paper asked for this alternate name in June twenty twenty-three, and again in December twenty twenty-four.
> 1 C: card "market risk = price risk" [F2] · 2 C: past-exam tag "Jun 2023 · Dec 2024 · market risk's other name: price risk"

N010a · It has even appeared without options, so keep those two exact words ready: price risk, not basis risk and not credit risk.
> 1 C: typed-answer card "other name for market risk: _____ → price risk"

N011 · Market risk lives primarily in the trading book, which for capital purposes today means securities held for trading, HFT, only. Because trading-book securities are bought to profit from short-term price moves and marked to market daily, price risk is the first worry there; the banking book is held for customer relationships, steady income, and statutory needs, where earnings and economic value are the focus.
> 1 S: two shelves "trading book: price risk" · "banking book: earnings and economic value" [F3] · 2 N: "trading book for capital = H-F-T only (B07)"

N012 · Now picture a subtle twist. Kiran holds a corporate bond, and a rating agency downgrades that company from double-A to single-A while market interest rates do not move at all. Does Kiran still lose money?
> 1 S: a rating tag dropping "AA → A" · H: 4 s

N013 · Yes. A lower rating means investors demand a higher yield, and a higher yield pushes the bond's price down. That is credit risk showing up inside the trading book through a rating downgrade or a default, the very specific risk we charged capital for in the market-risk capital class. Trading-book policies therefore set minimum rating standards.
> 1 S: yield arrow up, price arrow down [F4] · 2 C: card "credit risk inside the trading book: downgrade · default (= specific risk, B07)"

N014 · One more kind of credit risk on the desk. Kiran enters an interest rate swap with another bank, and today the swap's mark-to-market value is positive two crore to Godavari. Who carries the credit risk right now: Godavari, or the other bank?
> 1 S: a swap arrow between two banks, a tag "+₹2 cr to Godavari" · H: 5 s

N015 · Godavari. If the other bank fails today, Godavari loses the two crore it is owed. RBI's capital rules measure current credit exposure on derivatives as the sum of positive mark-to-market values; if the swap were worth minus two crore to Godavari, the other bank would carry the credit risk.
> 1 C: rule card "counterparty credit risk = positive mark-to-market to the bank" [F5] · 2 S: the tag flips to "−₹2 cr", the risk arrow flips side

N016 · Watch out for an old textbook slip that says derivative credit risk arises when mark-to-market value is negative. Positive to you means the counterparty owes you money.
> 1 C: trap card "credit risk on negative M-T-M ✗ · on positive M-T-M ✓" [F5]

N016a · So if an exam question lists several swaps with plus and minus values, add only the positive ones to get current credit exposure.
> 1 N: "credit exposure = sum of positive MTM only" [F5]

N017 · Check yourself: what are the four market-risk factors in the Basel definition?
> 1 S: four empty arrows · H: 4 s

N018 · Interest rates, exchange rates, equity prices, and commodity prices. Hold one clean rule for this opening section: price risk moves on four factors, rates, currencies, shares, and commodities; inside the trading book, downgrades hit bond prices, and a derivative carries credit risk only when its value is positive to you.
> 1 S: the arrows fill · 2 M: lesson-map node 1 "four factors · price risk · downgrade and default · positive M-T-M" · H: 1 s

## Chapter 2 · Who does what

N019 · Now that you know what moves prices on Kiran's screen, let us meet the people who keep him inside the lines.
> 1 S: the swap picture, tags blank · H: 4 s

N020 · RBI issued a fresh Guidance Note on Market Risk Management on twenty-eight November twenty twenty-five for all commercial banks, including small finance banks, payments banks, and local area banks, and repealed the old two thousand two note. Old two thousand two figures still float around in older practice books, and I will flag every one of them as we go.
> 1 C: card "Guidance Note on Market Risk Management, 28 Nov 2025 · the 2002 note repealed" [F1] · 2 S: the staircase appears, steps blank

N021 · The ideal governance structure runs four tiers from top to bottom: the Board, the Risk Management Committee, the Asset Liability Management Committee, ALCO, and the market risk group, or middle office. Which of these four tiers sets the bank's overall risk limits?
> 1 S: the four steps fill "Board · R-M-C · ALCO · market risk group / middle office" [F6] · H: 4 s

N022 · The Board. It holds overall responsibility, decides the risk management policy, and sets the limits for liquidity, interest rate, foreign exchange, and equity price risks, along with review, reporting, and audit standards.
> 1 C: rule card "Board: overall responsibility · risk policy · limits for liquidity, rates, FX, equity" [F7]

N023 · Right below sits the Risk Management Committee, RMC, a Board-level sub-committee that may include the CEO, the Chief Risk Officer, and the heads of credit, market, and operational risk. For market risk, it sets measurement and reporting policies, reviews and approves limits including triggers and stop-losses for both books, oversees robust models, and ensures independent market risk managers are appointed.
> 1 C: rule card "R-M-C: Board sub-committee (C-E-O, C-R-O, risk heads) · approves limits and stop-losses · robust models · independent risk managers" [F8]

N024 · Third is ALCO, the top operational committee for managing the balance sheet inside the Board's parameters. It ensures the bank stays within the Board's limits and aligns business strategy with risk appetite, covering deposit and loan pricing, maturity mix, rate views, funding, and transfer pricing.
> 1 C: rule card "ALCO: top operational unit · keeps to the Board's limits · strategy within risk appetite" [F9] · 2 N: "its agenda in detail: D01b"

N025 · The fourth tier is the market risk group, or middle office, which we will walk into in a moment. Note one small exam trap: under RBI's twenty twenty-five Asset Liability Management Directions for liquidity risk, that fourth tier is called the ALM support group instead of the market risk group.
> 1 C: card "market risk: 4th step = market risk group / middle office · liquidity rules: A-L-M support group" [F6, F10]

N026 · Now step onto the treasury floor itself, split into three separate rooms. The front office is the dealing room, where Kiran trades. Suppose Kiran closes a big bond deal on the phone at four in the afternoon. Who should issue the written trade confirmation to the counterparty bank?
> 1 S: the three rooms light up "front · middle · back" · 2 S: Kiran on the phone, a clock at 4 PM · H: 4 s

N027 · Never Kiran. The back office issues and receives every trade confirmation. If a dealer could confirm his own trades, he could easily hide a losing deal. That is why the back office is the primary control framework, segregated from the dealing room by separate reporting lines, separate physical space, and separate system access.
> 1 C: rule card "back office: all confirmations in and out" [F13] · 2 S: the locked door between front and back

N028 · The back office also owns two vital checks on accounts and prices: timely reconciliation of nostro and vostro accounts, meaning our accounts abroad and foreign banks' rupee accounts here, escalating material breaks to top management; and sourcing market rates independently of the dealing room, including for VaR.
> 1 C: list card "back office: confirmations · nostro and vostro reconciliation · independent rates · limit reports · payments under dual control" [F13]

N028a · It also checks limit usage independently from settlement records alongside the middle office's daily risk watch, and clears every payment under at least dual control, meaning two pairs of hands.
> 1 N: "It also checks limit usage"

N029 · Dealers in the front office sign a written undertaking to obey the dealing-room manual, starting with the codes of conduct of FEDAI, the Foreign Exchange Dealers' Association of India, and FIMMDA, the Fixed Income Money Market and Derivatives Association, plus all internal and RBI limits.
> 1 C: card "dealer's undertaking: FEDAI and FIMMDA codes · limits · approved brokers · no gifts · hours" [F12]

N029c · That manual also binds dealers to use only brokers from the RMC-approved panel, accept no gifts from brokers, respect dealing hours and overnight cut-offs, and keep deals confidential.
> 1 N: "That manual also binds dealers"

N029a · Watch three broker rules that exam statements like to twist: a broker acts only as an intermediary and never deals as a principal, broker notes must reach the back office the same day, and brokerage is paid only by the back office.
> 1 C: card "broker = intermediary, never principal · notes to back office by close of business" [F12]

N029b · And if the dealing room takes proprietary trading positions on the bank's own account, it may do so only inside a discretionary limit granted by the Risk Management Committee.
> 1 N: "proprietary positions → only within RMC's discretionary limit" [F12]

N030 · One dealing-room rule often surprises branch officers: dealers must take mandatory leave, and banks rotate treasury staff. Why would RBI insist on forcing a dealer to go on leave?
> 1 S: a calendar with a block of days ringed · H: 4 s

N031 · Because a hidden or manipulated trade needs the same person sitting at the desk to keep covering it up. When someone else runs the book while the dealer is away, hidden losses tend to surface. Here is a classic two thousand two trap: the repealed note specified at least fourteen days of continuous leave, whereas today's twenty twenty-five note simply requires compliance with the mandatory leave requirement and staff rotation policy without naming fourteen days.
> 1 C: rule card "mandatory leave + staff rotation" [F12] · 2 C: trap card "'at least 14 days' = the repealed 2002 note" [F1]

N032 · Between the front and back rooms sits the middle office, run by Lata. Her team handles independent market risk monitoring, measurement, analysis, and what-if simulations. To whom must Lata report: the head of treasury, or ALCO?
> 1 S: Lata's desk between the two rooms · H: 4 s

N033 · To ALCO, and strictly independently of the treasury function; reporting to the treasury head would mean judging her own boss's desk. Every day, the middle office also monitors potential loss in Price Value of a Basis Point, PVBP, meaning how much the portfolio loses for a one-hundredth of one percent rate move, against its limit.
> 1 C: rule card "middle office → ALCO, independent of treasury · daily sensitivity check against limits" [F11] · 2 C: trap card "middle office reports to the head of treasury ✗"

N034 · Every product a desk trades must sit inside an approved Market Risk Product Programme that lays down the procedures, limits, and controls for that product.
> 1 C: card "Market Risk Product Programme: procedures · limits · controls, product by product" [F14]

N035 · What if Kiran wants to trade a brand-new product whose full product programme has not been approved yet?
> 1 S: a new product box with no label · H: 4 s

N036 · It may run temporarily on a Product Transaction Memorandum, a PTM, carrying the minimum procedures, limits, and controls until the full Market Risk Product Programme is ready.
> 1 C: rule card "new product → P-T-M (temporary) → full programme" [F14] · 2 C: trap card "P-T-M = permanent ✗"

N036a · The middle office's exact duties were tested in December twenty twenty-six: independent monitoring and measurement, limit-usage checks, simulations, and reporting to ALCO. Any option that has the middle office reporting to the treasury head or confirming trades is the planted wrong answer.
> 1 C: past-exam tag "Dec 2026 · middle-office functions" · 2 C: trap card "middle office → treasury head ✗ · confirms deals ✗"

N037 · Quick check on segregation: why must the back office, rather than the dealer, issue and receive trade confirmations?
> 1 S: a confirmation slip hovering between two rooms · H: 4 s

N038 · So no trade can be hidden or altered; the person who executes a deal must never verify his own trade.
> 1 S: the slip drops into the back office · 2 M: node 2 "Board · R-M-C · ALCO · market risk group · front / middle / back · P-T-M" · H: 1 s


## Chapter 3 · Limits, triggers and reports

N040 · From memory, who approves market-risk limits and stop-losses, and who monitors and reports limit usage independently to ALCO?
> 1 S: the staircase and the three rooms, labels hidden · H: 5 s

N041 · The Risk Management Committee approves them, and the middle office monitors and reports to ALCO. Keep the whole floor straight in one line: Board sets the limits, RMC approves limits and stop-losses, ALCO runs balance-sheet strategy, front office trades, middle office reports independently to ALCO, and back office confirms, reconciles, sources rates, and pays under dual control.
> 1 S: the limits board beside Kiran's screen, empty · H: 5 s

N041a · Now let us look at the limits themselves. What kinds of limits would you put on Kiran's desk?
> 1 N: "Now let us look at" · H: 4 s

N042 · Three core kinds. First, a sensitivity limit, such as basis point value, capping how much the book loses for a one-hundredth of a percent rate move. Second, a VaR limit, capping how large a bad day may be. Third, a stop-loss or action trigger, forcing a cut once losses reach a preset amount. Extra limits like basis-risk limits sit inside the product programme.
> 1 C: limits board fills "sensitivity (B-P-V) · VaR · stop-loss" [F15] · 2 N: "B-P-V: Module C later; VaR: next class"

N043 · RBI's twenty twenty-five note makes sensitivity limits and VaR limits mandatory for every marked-to-market trading activity, with trades booked on systems that compute sensitivities every day, along with operational stop-loss or action triggers approved by top management within the Risk Management Committee's overall policy limits.
> 1 C: rule card "compulsory: sensitivity + VaR limits · measured daily · stop-loss on every M-T-M activity, approved by top management" [F15]

N044 · Limit requests go annually to the Risk Management Committee, which judges the front office's capacity, internal controls, audit ratings, and past revenues before approving them.
> 1 C: card "limits renewed annually by the R-M-C · capacity, controls, audit, revenue" [F15]

N045 · Notice RBI's exact phrase for VaR: top management, meaning the senior executive layer under the Board, sets one bank-wide VaR limit covering the entire trading portfolio, forex, gold, and derivatives included, then splits it desk by desk alongside loss tolerance levels, usually at ninety-five to ninety-nine percent confidence.
> 1 S: one big VaR number splitting into desk boxes "bonds · forex · derivatives" [F19]

N046 · Picture a rough afternoon on the floor. Kiran's book is down ninety lakh rupees against a stop-loss of one crore. Yields keep climbing, and by four o'clock his loss hits one crore and ten lakh, ten lakh past the stop-loss. What happens next?
> 1 S: the loss meter climbing past the red line "stop-loss ₹1 cr" · H: 5 s

N047 · Lata's middle-office screen flags the breach and escalates it independently to authority above the desk, never leaving it solely with Kiran's desk. The position is cut, or senior authority decides the action; Kiran never sits quietly hoping the market rebounds.
> 1 S: Lata's flag goes up the staircase · 2 C: card "breach → reported by the independent office → cut, or decided higher up" [F11, F13, F15] · 3 C: trap card "the desk checks its own limits ✗ · middle office watches stop-losses ✓, sets them ✗ (R-M-C / top management)"

N048 · Next, think about the computer models that price Kiran's bonds and calculate his VaR. Who should validate those models?
> 1 S: a model box with gears · H: 4 s

N049 · Never the people who built them. The Risk Management Committee administers the model control and certification policy: every valuation and risk model must be fully documented, independently tested and validated, and have its assumptions reviewed annually.
> 1 C: rule card "models: R-M-C's control policy · documented · independent validation · assumptions reviewed yearly" [F17]

N050 · Prices are policed too: every deal must be executed and revalued at market rates that are independently checked. And banks must run stress tests on both the trading book and the banking book, preferably quarterly, or sooner whenever assumptions or markets shift, as ALCO decides.
> 1 C: card "rate reasonability: market rates, verified independently · stress tests preferably quarterly, trading and banking books" [F16]

N050a · RBI calls that price verification the rate reasonability process, ensuring no dealer can book an off-market trade to hide a loss.
> 1 N: "rate reasonability process" [F16]

N051 · VaR is also back-tested against actual outcomes, and stress testing supplements VaR rather than replacing it, because VaR relies on past market history and can miss extreme shocks.
> 1 C: card "VaR: normal markets · stress test: the shock · complements, not a substitute" [F19]

N052 · Now imagine you are the CEO receiving a daily risk report on Kiran's trading desk from the independent middle office. What two or three qualities would you insist on before trusting it?
> 1 S: a blank report card with five lines · H: 5 s

N053 · Timely, reasonably accurate, highlighting portfolio risk concentrations, carrying written commentary, and concise. A flawless report that arrives late cannot stop a loss. Another two thousand two trap: older books rank these qualities in order of importance, whereas today's twenty twenty-five note simply lists all five without ranking.
> 1 C: report card "timely · reasonably accurate · concentrations · commentary · concise" [F18] · 2 C: trap card "'in order of importance' = the 2002 note" [F1]

N054 · Quick check on model governance. Kiran's desk writes a new pricing model, and Kiran says his desk colleague who coded it has already tested it thoroughly. Is that enough?
> 1 S: a model box with a tick from "the coder" · H: 4 s

N055 · No, because validation must be independent of the people who built the model. Keep the whole controls layer in one line: every marked-to-market desk runs daily sensitivity and VaR limits plus top-management stop-losses, models are validated independently and reviewed yearly, stress tests supplement VaR quarterly, and risk reports must be timely, accurate, concentrated-risk aware, commented, and concise.
> 1 S: the tick is struck out · 2 M: node 3 "limits: sensitivity · VaR · stop-loss · daily · breach reported independently · model checks · five report qualities" · H: 1 s

## Chapter 4 · When nobody wants to buy, and cutting the risk

N056 · That locks in the limits, models, and reports. Now look at a risk that stays invisible until Kiran actually tries to sell.
> 1 S: the report card, blank · H: 3 s

N057 · Imagine Kiran must sell a bond in a hurry, and almost nobody is bidding. His screen shows one price, yet the deal he can actually close is far worse. What is that risk called?
> 1 S: the crowded market hall empties · H: 4 s

N058 · Market liquidity risk. RBI defines it as the risk that a bank cannot easily offset or eliminate a position at the prevailing market price because of inadequate market depth or market disruption.
> 1 C: definition card "market liquidity risk: can't offset or eliminate a position at the market price · thin market or disruption" [F20]

N059 · Keep it cleanly apart from funding liquidity risk, which is the risk of not meeting expected and unexpected cash flows and collateral needs efficiently without hurting daily operations or financial condition. Funding liquidity belongs to our later liquidity classes; tonight's focus is exiting a trading position.
> 1 S: two doors "market liquidity: selling the position" · "funding liquidity: paying the bills (B13)" [F20]

N060 · Market liquidity risk comes in two shapes. Sometimes only one odd, thinly traded bond is stuck while the rest of the market trades smoothly: that is asset-specific liquidity risk. Other times the entire market freezes in a crisis: that is market-wide liquidity risk.
> 1 S: one locked box in a busy hall · then an empty hall [F22] · 2 C: card "asset-specific · market-wide"

N061 · This directly affects risk numbers too: the longer a thinly traded position takes to exit, the longer it stays exposed to price swings, which is why RBI's note lets banks adjust their VaR models for the liquidity of different assets.
> 1 C: card "less liquid → longer to exit → bigger risk · VaR adjusted for liquidity" [F21]

N062 · In practice, a careful desk limits trading-liquidity risk by avoiding a large share of any single issue, thinly traded instruments, unusual maturities, and one-way markets where everyone wants to sell at once.
> 1 C: list card "avoid: a large share of one issue · thinly traded papers · odd tenors · one-way markets" [F22]

N063 · Test that distinction on an exam scenario. A monthly report to ALCO shows a drop in the value of the bank's securities because their market prices fell. Which risk is that?
> 1 S: a report line "treasury loss: securities prices fell" · H: 4 s

N064 · Market risk, plain and simple. June twenty twenty-six asked this exact question inside a risk-report case.
> 1 C: past-exam tag "Jun 2026 · treasury loss from security prices → market risk"

N064a · In any risk-report case, sort strictly by cause: security prices fall is market risk, a borrower fails to pay is credit risk, and cash cannot be raised for outflows is funding liquidity risk.
> 1 C: three-row card "prices fall → market · borrower defaults → credit · can't fund outflows → funding liquidity"

N065 · Now the final piece: mitigating market risk. Each factor has a matching tool. When rates rise against Kiran's bonds, he can reduce or close the position, shorten duration, or hedge with an interest rate swap or a bond future. For a currency exposure, he can use a forward, a future, a money-market hedge, or an option. We will work the mechanics of each derivative in the treasury classes; tonight just match the tool to the risk.
> 1 C: table card "rates → sell · shorten duration · swap · bond future | currency → forward · option | any → offsetting or negatively correlated positions" [F23]

N065a · Across every desk, one broad defence also helps: hold negatively correlated positions, meaning holdings that do not move in the same direction, so a gain in one cushions a loss in another, alongside firm limits themselves.
> 1 N: "diversification: positions that don't move together"

N066 · Remember that every hedge has a cost. Hedging cuts upside along with downside, buying an option to cap downside costs a premium, and a private over-the-counter hedge with another bank introduces counterparty credit risk, which is much lower when cleared through a central counterparty.
> 1 C: card "hedge: less downside, less upside · option premium · counterparty risk (lower via a central counterparty)" [F5, F23]

N067 · Quick check on liquidity shapes. One government bond trades all day while an old state-loan bond has not traded for a month. If the entire bond market froze during a crisis, which kind of liquidity risk would that freeze be?
> 1 S: one busy paper, one dusty paper, then the whole hall frozen · H: 4 s

N068 · Market-wide liquidity risk; the single dusty bond on its own is asset-specific. Hold this fourth rule cleanly: market liquidity is failing to exit a position, asset-specific or market-wide, while funding liquidity is running out of cash; hedges cut downside at the cost of some upside and, over the counter, bring counterparty risk.
> 1 S: answer box "frozen market → market-wide · one stuck paper → asset-specific" · 2 M: node 4 "market vs funding liquidity · asset-specific vs market-wide · hedge by factor" · H: 1 s

## A case from the risk report

N069 · Now put all four pieces to work on Godavari Bank's month-end risk report, using illustrative figures. I will read four short lines; decide who should act, or what each line means, before I answer.
> 1 S: a report page "Godavari Bank · month-end risk report" with four lines

N070 · Line one: the forex desk crossed its VaR limit on three days this month, and the head of forex reports the breaches himself in his own memo. What is wrong with that picture?
> 1 S: line 1 highlighted · H: 5 s

N071 · The breach report must come independently from the middle office, never solely from the desk that broke the limit.
> 1 S: answer box "independent report needed" [F11]

N072 · Line two: Brent crude jumps twenty percent this month, bond yields rise so the bond book loses value, and the rupee weakens. Which risk factors moved?
> 1 S: line 2 highlighted, an oil barrel with an up arrow · H: 5 s

N073 · Market risk across two factors at once: interest rates and the exchange rate. Costlier oil stokes inflation fears, pushing yields up and bond prices down, while a heavier oil import bill weakens the rupee.
> 1 S: oil arrow → "inflation fears → yields up → bond prices down" and "oil bill → rupee down" · 2 C: card "one shock, two factors"

N074 · How should Godavari's treasury respond to that oil shock?
> 1 S: a blank action list · H: 5 s

N075 · Shorten bond duration or hedge with interest rate swaps, cover open currency exposures using forwards or options, and diversify holdings so one macro shock does not hit every position at once.
> 1 S: action list "shorten duration / swap · forwards or options · diversify" [F23]

N076 · Line three: a desk wants to trade a new structured product next week, while its full Market Risk Product Programme will take three months to finish. Is that allowed?
> 1 S: line 3 highlighted · H: 5 s

N077 · Yes, temporarily under a Product Transaction Memorandum, a PTM, with its own minimum procedures, limits, and controls until the full programme is approved.
> 1 S: answer box "P-T-M until the programme" [F14]

N078 · Line four: Godavari holds forty percent of one small corporate bond issue that hardly anyone else trades. What is the risk worry here?
> 1 S: line 4 highlighted · H: 4 s

N079 · Asset-specific market liquidity risk: if Godavari has to sell, its own order will push the price against itself.
> 1 S: answer box "asset-specific liquidity risk" [F22]

N080 · Keep that oil scenario handy, because a sudden oil-price surge and treasury's response appeared in June twenty twenty-three.
> 1 C: past-exam tag "Jun 2023 · oil price surge → market risk → treasury's response"

## Past-exam round

N081 · Take a quick breath; now eight short exam-style questions, answering each one to yourself before I confirm. Question one: who sets the bank's limits for liquidity, interest rate, foreign exchange, and equity price risk?
> 1 C: practice card "Past-exam round · 8" · 2 S: Q1 · H: 5 s

N082 · The Board. Question two: who may grant the dealing room a discretionary proprietary limit for positions of its own?
> 1 S: ✓ Q1 "Board" · 2 S: Q2 "discretionary limit: who?" · H: 5 s

N083 · The Risk Management Committee. Question three: treasury payments in the back office must run under at least how many people's control?
> 1 S: ✓ Q2 "R-M-C" · 2 S: Q3 · H: 5 s

N084 · Two, meaning at least dual control. Question four: who sets the bank-wide VaR limit before it is split across desks?
> 1 S: ✓ Q3 "dual control" · 2 S: Q4 · H: 5 s

N085 · Top management. Question five: under today's twenty twenty-five market risk note, what is the fourth governance tier below ALCO?
> 1 S: ✓ Q4 "top management" · 2 S: Q5 · H: 5 s

N086 · The market risk group, or middle office. Question six: what is the name of the risk that a bank cannot meet its cash payments as they fall due?
> 1 S: ✓ Q5 "market risk group / middle office" · 2 S: Q6 · H: 5 s

N087 · Funding liquidity risk, whereas market liquidity is about exiting a position. Question seven: how often should stress tests preferably be run?
> 1 S: ✓ Q6 "funding liquidity" · 2 S: Q7 · H: 5 s

N088 · Quarterly, or sooner when markets or assumptions change. Question eight: dealers sign up to the codes of conduct of which two Indian market bodies?
> 1 S: ✓ Q7 "quarterly" · 2 S: Q8 · H: 5 s

N089 · FEDAI and FIMMDA. If a who-does-what question slipped, revisit the three treasury rooms; if a limit, test, or report slipped, revisit controls; and if a liquidity label slipped, revisit market versus funding liquidity.
> 1 S: ✓ Q8 "FEDAI · FIMMDA" · 2 N: "who → ch 2 · limits / tests / reports → ch 3 · liquidity → ch 4"

## The floor from memory

N090 · Before we leave the dealing floor, four boxes sit empty on tonight's map. What goes in each one? Say all four to yourself before I fill them in.
> 1 M: the lesson-map skeleton, four empty nodes · H: 6 s

N091 · First, think of market risk as price risk across rates, currencies, shares, and commodities, remembering that trading-book downgrades hit prices and derivatives expose you to credit risk only when their value is positive to you.
> 1 M: node 1 fills · H: 4 s

N092 · Second, keep the rooms and tiers cleanly separated: Board, RMC, ALCO, and middle office above; front office trading, middle office watching for ALCO, and back office confirming, reconciling, pricing, and paying under dual control.
> 1 M: node 2 fills · H: 4 s

N093 · Third, trust independent controls: daily sensitivity and VaR limits with stop-losses, breaches escalated away from the desk, models independently checked every year, quarterly stress tests backing up VaR, and concise, timely reports.
> 1 M: node 3 fills · H: 4 s

N094 · And fourth, separate exiting a position from finding cash: market liquidity is asset-specific or market-wide, while funding liquidity is cash outflows; match every hedge to its factor, knowing it trades away upside and adds counterparty risk over the counter.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 5 adds "factors · who does what · limits · trading liquidity · mitigation"

## Close

N095 · With that floor map in place, you can spot credit risk inside a trading book, place every role from the Board to the back office, catch old two thousand two note traps, read limit breaches properly, and match every risk to its control.
> 1 C: "you can now" list "four factors · price risk · downgrade and positive M-T-M · Board to back office · limits and breaches · report qualities · trading liquidity · hedges" (B4.1–B4.5)

N096 · One quick number to carry to next class. A trading desk's one-day VaR is two crore. Using the square-root-of-time rule from our statistics class, work out roughly what its ten-day VaR will be.
> 1 S: homework card "1-day VaR ₹2 cr → 10-day?"

N097 · Next class we open the VaR engine itself: three ways to build it, how a bank back-tests whether its model told the truth, and how stress testing steps in on extreme days.
> 1 S: the bell curve returns, the tail shaded

N098 · The dealers trade, the middle office watches, the back office verifies, and the Board draws the lines. Switch off for tonight; next class on OfficerOS, we put a number on a bad day, three different ways.
> 1 S: the floor lights dim; the notebook page turns
