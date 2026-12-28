# B13 · Liquidity risk 1: drivers, principles, governance, flow approach, stress tests & CFP — Class Script
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
Rule cut-off: 31 December 2026 (May/June 2027 exam).
* Status: LOCKED 2026-12-15 after Gemini past-question pass (pqB4, other session) and full content review `_batches/review_pastqB4.md`, review_pastqB4 fixes (call-risk check; case moved before the round; round repeats replaced; repo vs card-rate basis example). No length target.
full cue sheet [S/N/G/B/H | visual | F#].
|---|


---

## Warm-up & Homework Check (0:00 – 1:15)

N001 · Last class we finished operational risk. Tonight we face a risk that can sink a perfectly profitable bank before lunch, liquidity risk.
> [S | Title card: "Liquidity Risk: Part 1" + Rule Cut-off 31 Dec 2026 | —]


N002 · First, the seven Basel operational risk event types from last class. How many can you name?
> [S | Homework checklist card: 7 Basel Operational Risk Event Types | H: 8 s]


N003 · Three are about people and conduct: internal fraud like rogue trading, external fraud like forged cheques, and employment disputes.
> [S | Reveal the first three of seven as spoken: Internal fraud, External fraud, Employment practices; the other four stay empty | —]

N003a · Next four, business and systems: client mis-selling, physical asset damage like branch fires, system failures like ATM outages, and execution errors like duplicate transfers.
> 1 N: "Next four business and systems"


N004 · Liquidity risk came in six of the last eight papers. They ask its forms, its governance, and the stress horizons, and those are our three stops tonight.
> 1 B: mind-map branch "Liquidity: Managing" highlighted; badge "seen 6/8 cycles"

## Opening & Branch Moment (1:15 – 2:30)

N005 · Picture a Monday morning when a false rumour on social media sends hundreds of depositors queuing outside your branch.
> [B | Branch scene: Monday morning rumour on mobile chat + queue outside branch | F1]


N006 · The bank's loans are healthy and profitable. What threatens the bank before lunch today?
> [H | Pause 3s — Prompt: "What hits the bank first: insolvency or illiquidity?" | F1] · H: 4 s


N007 · Running out of cash at the counter. Solvency means total assets exceed total liabilities, whereas liquidity means having cash right now to honour withdrawals without fire-sale losses.
> [N | Side-by-side card: Solvency (Assets > Liabilities) vs Liquidity (Cash to pay today) | F1]


N008 · So a profitable, solvent bank can still fail if it runs out of cash when depositors line up.
> [N | Trap callout: "A profitable, solvent bank CAN fail from illiquidity" | F1]

## Chapter 1 · Forms, Basel Split & Drivers (2:30 – 5:45)

N009 · Operationally, liquidity strain hits a bank through three distinct channels that exams test side by side.
> [S | 3-box diagram: Funding Risk, Time Risk, Call Risk | F2]


N010 · First is funding risk: depositors withdraw unexpectedly or wholesale lenders refuse to roll over maturing deposits.
> [S | Box 1 highlight: Deposit outflow / non-renewal | F2]

N010a · In exam questions, funding risk is also called rollover risk or refinancing risk, because the bank must replace net outflows or raise fresh funds at a steeper cost when deposits do not renew.
> 1 N: "Funding risk = rollover / refinancing risk"

N010b · Funding risk also surfaces as maturity mismatch or gap risk whenever a bank borrows short to lend long.
> 1 N: "Borrow short, lend long → gap risk"

N010c · For example, if a bank funds a ten-year term loan with a shorter fixed deposit where only half the loan is repaid when the deposit matures, the cash shortfall at deposit maturity creates funding risk.
> 1 S: "Deposit matures, loan half repaid → shortfall"


N011 · Second is time risk: expected loan inflows arrive late or turn non-performing, starving the cash inflow pipe.
> [S | Box 2 highlight: Delayed loan repayment | F2]


N012 · Third is call risk: off-balance-sheet guarantees or letters of credit get invoked suddenly, or the bank misses profitable deals for lack of cash.
> [S | Box 3 highlight: Guarantees/LCs invoked + missed deals | F2]

N012a · Remember the exact phrase exams use for call risk: crystallisation of contingent liabilities, such as invoked bank guarantees, letters of credit, or sudden drawdowns on committed credit lines, alongside inability to pursue profitable business opportunities.
> 1 N: "Call risk: contingent liabilities crystallise · missed good deals"

N012b · This three-way split and call risk from crystallising contingent liabilities have appeared repeatedly across papers from December twenty twenty-three through December twenty twenty-six.
> 1 C: badge "Asked: Dec 2023 · Jul 2024 · Jun 2026 · Dec 2026"

N012c · Match-the-following questions plant one favourite decoy here: if a performing loan turns non-performing and delays expected inflows, that is time risk, not funding risk.
> 1 C: trap card "Loan turns NPA, inflow late → time risk"

N012d · Keep the trigger simple: deposit outflows or refinancing gaps are funding risk, delayed asset inflows are time risk, and invoked contingent liabilities or missed profitable deals are call risk.
> 1 S: "Outflows = funding · late inflows = time · contingents = call"


N013 · Alongside those three operational channels, Basel and RBI split liquidity risk into two core types plus intraday risk.
> [N | Basel split card: Funding Liquidity Risk vs Market Liquidity Risk + Intraday | F3]


N014 · Funding liquidity risk is failing to meet expected or unexpected cash and collateral needs without hurting daily operations.
> [N | Definition 1: Funding Liquidity Risk | F3]


N015 · Market liquidity risk is failing to sell a bond or asset near fair market price because market depth has dried up.
> [N | Definition 2: Market Liquidity Risk | F3]

N015a · Picture a treasury example: a bank borrows overnight in the call money market to buy ten-year government securities, and the next morning the bond market freezes so the treasurer cannot sell without a steep discount.
> 1 S: "Call money → 10-year G-secs → market freezes"

N015b · Because the bank cannot liquidate the holding near fair value, that freeze is market liquidity risk.
> 1 N: "Can't sell near fair value → market liquidity risk"

N015c · Note also that a bank's trading book carries four risks side by side: market risk, liquidity risk, credit or default risk, and operational risk.
> 1 N: "Trading book: market · liquidity · credit · operational"

N015d · July twenty twenty-four actually gave that call-money and bond-freeze scenario for market liquidity risk, and December twenty twenty-six tested those four trading-book risks together.
> 1 C: badge "Asked: Jul 2024 · Dec 2026"


N016 · Intraday liquidity risk is failing to settle real-time payment and clearing obligations during the business day.
> [N | Definition 3: Intraday Liquidity Risk | F3]


N017 · Inside the bank, liquidity stress builds from heavy wholesale funding, negative maturity gaps such as funding long loans with short deposits, rapid illiquid loan growth, and thin liquid buffers.
> [S | Two-column chart: Internal Drivers vs External Drivers | F4]


N018 · Bunched deposit maturities and large off-balance-sheet commitments heighten that internal vulnerability further.
> [S | Internal drivers detail: maturity concentration & OBS | F4]


N019 · Outside the bank, stress arrives through rumour-driven runs, market-wide freezes, economic slowdowns, or a sudden withdrawal of bulk government deposits.
> [S | Right column highlight: External Drivers | F4]


N020 · Sound liquidity management tracks deposit volatility, reliance on volatile funds, asset marketability, and off-balance-sheet triggers.
> [S | Key considerations card: deposit volatility, asset marketability, OBS triggers | F5]


N021 · It protects depositor confidence, lowers borrowing costs, and prevents selling good assets at distress discounts.
> [S | Benefits card: depositor trust, lower funding cost, no fire-sale loss | F5]

N021a · In multi-question risk-report cases, exams often place liquidity risk alongside four other risks so you must keep the labels separate.
> 1 S: "Risk report: five risks side by side"

N021b · Cash strain is liquidity risk, whereas earnings sensitivity to rate moves is interest rate risk, including basis risk when assets and liabilities reprice on different benchmarks and duration gap risk, meaning how rate shifts alter the market value of the bank's net worth.
> 1 N: "Cash stress = liquidity · rate sensitivity = IRR (basis, duration)"

N021c · Meanwhile, a trading-book price loss is market risk, a borrower defaulting on repayment is credit risk, and an internal system failure is operational risk.
> 1 N: "Price loss = market · default = credit · system failure = operational"

N021d · So if a case describes loans linked to the repo rate funded by deposits priced off the bank's own card rate, tag basis risk under interest rate risk, not liquidity risk.
> 1 C: trap card "two benchmarks (repo-linked loans vs card-rate deposits) → basis risk, not liquidity"


N022 · Quick two-part check on liquidity forms. First, a corporate misses a scheduled loan repayment due today. Is that funding, time, or call risk?
> [H | Pause 3s — Check Q: "A borrower misses an EMI due today. Which operational form is that?" | F2] · H: 4 s


N023 · Time risk, because an expected asset inflow failed to arrive on schedule.
> [N | Reveal: Time risk (delayed expected inflow) | F2]


N024a · Second, a customer suddenly invokes a bank guarantee issued by your branch. Which operational form of liquidity risk is that?
> 1 S: check "guarantee invoked → which form?" · H: 4 s

N024b · Call risk, because a contingent liability has crystallised into an immediate cash outflow.
> 1 N: "Call risk: contingent → payment today"

N024c · Solvency is positive net worth; liquidity is ready cash today. In daily work, deposit outflows bring funding risk, delayed loan inflows bring time risk, and invoked guarantees or commitments bring call risk. Basel splits it another way: funding, market, and intraday liquidity.
> 1 M: lesson-map node 1 "forms: funding · time · call | Basel: funding · market · intraday"


## Chapter 2 · BCBS Sound Principles & Four Governance Tiers (5:45 – 9:00)

N025 · Now move from liquidity forms to the global principles and internal governance that control them.
> [H | Recall Q from Ch1: "Name the two Basel liquidity risk types" | F3]


N027 · In September two thousand and eight, the Basel Committee issued seventeen Sound Principles for liquidity risk management and supervision.
> [S | Timeline badge: BCBS Sept 2008 — 17 Sound Principles (13 Banks + 4 Supervisors) | F6]


N028 · Principles one to thirteen guide banks, while principles fourteen to seventeen guide bank supervisors.
> [S | Split card: Principles 1–13 (Banks) vs Principles 14–17 (Supervisors) | F6]


N029 · They require banks to price liquidity costs into every loan and deposit product, monitor cross-entity flows, and manage intraday liquidity under Principle eight.
> [S | Highlight key principles: pricing liquidity, cross-entity, Principle 8 intraday | F6]


N030 · Banks must also separate encumbered collateral, assets already pledged, from unencumbered collateral that remains free to pledge for emergency cash, while holding a cushion of high-quality liquid assets.
> [S | Highlight collateral & HQLA cushion | F6]


N031 · Under RBI's Asset Liability Management Directions, four governance tiers share responsibility inside every bank.
> [S | 4-tier pyramid: Board -> RMC -> ALCO -> ALM Support Group | F7]


N032 · The Board approves liquidity policy, risk appetite, and the minimum survival horizon; the Board's Risk Management Committee oversees enterprise alignment.
> [S | Tier 1 & 2 highlight: Board & RMC | F7]


N033 · The Asset-Liability Management Committee, ALCO, headed by the CEO, CMD, or an Executive Director, manages balance-sheet mismatches and pricing.
> [S | Tier 3 highlight: ALCO headed by CEO/CMD or ED | F7]

N033a · Specifically, ALCO enforces the Board-approved risk tolerance limits and executes the bank's liquidity risk strategy.
> 1 N: "ALCO enforces Board limits, runs the liquidity strategy"

N033b · Both June twenty twenty-three and December twenty twenty-four tested ALCO responsibilities versus Board-approved liquidity risk tolerance.
> 1 C: badge "Asked: Jun 2023 · Dec 2024"

N033c · Statement questions like to swap these two: the Board sets and approves the policy and risk tolerance, whereas ALCO implements the strategy and enforces those Board limits.
> 1 C: trap card "Board approves · ALCO implements"


N034 · Beneath ALCO, the ALM Support Group compiles data, builds maturity ladders, and prepares management reports.
> [S | Tier 4 highlight: ALM Support Group | F7]


N035 · The Board reviews the liquidity policy at least annually, and teams run behavioural variance checks, comparing how customers actually withdrew or repaid against assumptions, at least once every six months.
> [N | Policy & Tolerance card: Annual Board review + 6-month variance analysis | F8]


N036 · Liquidity strategy adapts to the bank's business mix, product complexity, funding markets, and home-versus-host regulatory rules for banks operating overseas branches.
> [S | Strategy factors card: Business mix, products, markets, home/host rules | F8]


N037 · Risk tolerance is expressed through maturity mismatch limits, quantitative limits, and a minimum survival horizon without fresh unsecured market funding.
> [N | Tolerance card: Mismatch limits, quantitative limits, minimum survival horizon | F8]


N038 · That minimum survival horizon tells management how many days the bank can honour obligations if unsecured markets shut completely.
> [S | Survival horizon visual: Days bank survives without new unsecured borrowing | F8]

N038a · In statement questions on liquidity risk tolerance, check two anchors: it must be explicitly approved by the Board of Directors, and it may be expressed as a minimum survival horizon.
> 1 N: "Tolerance: Board-approved · can be a survival horizon"

N038b · Questions often flip a single word by assigning that approval to ALCO or the Risk Management Committee instead of the Board.
> 1 C: trap card "Approved by ALCO / RMC ✗ → Board ✓"


N039 · Check two governance facts briefly. First, who must head a bank's Asset-Liability Management Committee?
> [H | Pause 3s — Check Q: "Who heads ALCO under RBI directions?" | F7] · H: 4 s


N040 · The CEO, the CMD, or an Executive Director.
> [N | Reveal: CEO/CMD or an Executive Director | F7]


N041a · Second, out of Basel's seventeen Sound Principles, how many apply specifically to supervisors?
> [H | Ch2 Check (3s): "How many BCBS 2008 principles apply to supervisors rather than banks?" | F6] · H: 4 s

N041b · Four principles, principles fourteen through seventeen.
> [N | Answer: Principles 14 to 17 (4 principles) | F6]

N041c · Basel has seventeen Sound Principles, thirteen for banks and four for supervisors. RBI has four tiers. The Board approves policy and minimum survival horizon annually, ALCO headed by the CEO, CMD, or Executive Director enforces limits, and behavioural assumptions are checked every six months.
> 1 M: node 2 "17 principles (13 + 4) · Board · RMC · ALCO · desk · 6-monthly"


## Chapter 3 · The Flow Approach & Net Funding Requirement (9:00 – 12:30)

N042 · Now step into the flow approach, where banks project cash coming in and cash going out before trouble arrives.
> [H | Recall Q from Ch2: "How often must behavioural variance analysis be done?" | F8]


N044 · Unlike backward-looking balance-sheet ratios, the flow approach projects future cash flows across three dimensions.
> [S | Tank diagram: Inflows vs Outflows + 3 Flow Dimensions | F9]


N045 · First, measuring Net Funding Requirement on a maturity ladder, a timeline slotting expected cash inflows and outflows by day or week; second, diversifying market access; and third, contingency planning.
> [S | Dimension 1–3 cards: NFR Ladder, Market Access, Contingency Plan | F9]


N046 · Items without fixed maturities, such as savings accounts or cash-credit limits, are slotted using behavioural studies of how customers actually withdraw and repay, not just contract dates.
> [S | Behavioural slotting card: CASA & CC/OD slotted by behaviour, not contract | F11]


N047 · Banks project Net Funding Requirement across three scenarios: normal going-concern, a bank-specific crisis, and a general market crisis.
> [S | 3 Scenarios card: Going-Concern vs Bank-Specific vs General Market | F10]


N048 · Picture a fourteen-day maturity ladder. In normal times, nine hundred crore comes in against eight hundred and forty crore going out, leaving a sixty crore surplus.
> [N | Worked Numerical Table: Going-Concern 14-Day NFR | F10]


N049 · Now run a bank-specific crisis: inflows shrink to seven hundred and twenty crore while outflows surge to one thousand and fifty crore, flipping that surplus into a three hundred and thirty crore deficit.
> [N | Step 2: Bank-specific crisis numbers | F10]


N050 · And under a general market freeze, inflows slide to six hundred and eighty crore against nine hundred and sixty crore of outflows, opening a two hundred and eighty crore funding gap.
> [N | Step 3: General market crisis numbers | F10]

N051 · No treasury desk can patch a hole that size by improvising on Monday morning.
> [N | Light remark on crisis planning | F10]


N052 · To prevent such gaps, banks diversify borrowing across instruments, counterparties, and geographies rather than leaning on a single funding desk.
> [S | Market access card: Instrument, Provider, Geography diversification | F9]


N053 · Over-reliance on one bulk depositor or short-term wholesale market can freeze funding overnight when sentiment turns.
> [S | Concentration risk warning: Never depend on one bulk lender | F9]


N054 · Check one subtle liquidity trap: can a bank count an undrawn inter-bank credit line carrying a Material Adverse Change clause, a fine-print exit clause letting the lender pull the line in trouble, as guaranteed crisis cash?
> [H | Pause 3s — Check Q: "What if an undrawn credit line has a Material Adverse Change clause?" | F11] · H: 4 s


N055 · No, lenders invoke that clause and withdraw the line at the exact moment the bank needs it most.
> [N | Reveal: No—lenders revoke it during stress | F11]


N056 · In short, the flow approach projects Net Funding Requirement across going-concern, bank-specific, and general market scenarios using behavioural maturity ladders, diversified funding sources, and unencumbered buffers while excluding credit lines with Material Adverse Change clauses.
> 1 M: node 3 "flow: NFR in 3 scenarios"
> [B | Takeaway banner: "Flow = NFR + Market Access + CFP; MAC credit lines vanish in stress" | F9–F11]

## Chapter 4 · Stress Testing & Contingency Funding Plan (12:30 – 15:00)

N057 · Now look at the stress tests and Contingency Funding Plan that backstop those maturity ladders.
> [H | Recall Q from Ch3: "Name the three scenarios in the flow approach" | F10]


N059 · RBI requires extreme-but-plausible liquidity stress tests across three scenarios, each with a mandatory minimum horizon.
> [S | Stress Test Horizons card: Bank-specific >=5 biz days; Market & Combined >=1 month | F12]


N060 · Institution-specific stress must cover at least five business days, while general market-wide stress and combined stress must each cover at least one calendar month.
> [S | Horizon breakdown: 5 business days vs 1 calendar month | F12]


N061 · Whenever stress tests expose vulnerabilities, management reports them to the Board with an action plan and informs RBI's Department of Supervision immediately.
> [S | Escalation card: Report vulnerabilities to Board + DoS, RBI immediately | F13]


N062 · Behind those stress tests sits the Contingency Funding Plan, the bank's liquidity fire drill.
> [S | Fire-drill card: CFP 5 elements | F14]


N063 · It spells out emergency funding sources and amounts, escalation triggers, asset liquidation lead times, a named crisis team with alternates, and external communication rules.
> [S | Checklist: Emergency sources, triggers, lead times, crisis team + alternates, comms | F14]


N064 · The Contingency Funding Plan must be tested regularly for operational readiness and reviewed by the Board at least annually.
> [S | Cycle badge: Tested regularly; reviewed by Board annually | F14]


N065 · Keep three frequent exam mix-ups cleanly separated: first, solvency never guarantees liquidity.
> [N | Side-by-side Trap Card 1: Liquidity vs Solvency | F1]


N066 · Second, keep the three operational forms, funding, time, and call risk, distinct from Basel's funding versus market liquidity split.
> [N | Side-by-side Trap Card 2: Funding/Time/Call vs Funding/Market Liquidity | F2–F3]


N067 · Third, five business days applies only to bank-specific stress, whereas market-wide and combined stress require at least one calendar month.
> 1 N: trap card 3 "5 business days (bank-specific) vs 1 calendar month (market, combined)" [F12]


N067e · Quick check on the Contingency Funding Plan: how often must the Board review it?
> [H | Ch4 End Pause Q1 (3s): "How often must the Board review the Contingency Funding Plan?" | F14] · H: 4 s

N067f · At least annually, alongside regular operational drills.
> [N | Answer: At least annually | F14]

N067g · Stress tests must span at least five business days for bank-specific stress and one calendar month for market-wide or combined stress, with vulnerabilities reported to the Board and immediately to RBI's Department of Supervision alongside a regularly tested, annually reviewed Contingency Funding Plan.
> 1 M: node 4 "stress: 5 business days · 1 month · CFP yearly"


## Practice, Map Recap & Homework (15:00 – 16:30)

N068 · Notice how every piece connects: the Board sets the minimum survival horizon, while behavioural ladders, diversified funding, and stress tests keep the bank safely inside it.
> [S | Strategy & Concentration Recap | F8–F9]


N069 · Remember also that banks must price liquidity risk directly into every loan and deposit product rather than treating liquid buffers as free.
> [S | Liquidity Cost Pricing | F6]


N072 · Two quick checks before we work a full case. First, expected seven-day inflows are six hundred and fifty crore and outflows are nine hundred and ten crore. What is the net funding deficit?
> [H | Practice Q1 (pause 3s): "Inflows ₹650 crore, outflows ₹910 crore over 7 days. Find Net Funding Requirement." | F10] · H: 6 s


N073 · Two hundred and sixty crore, subtracting six hundred and fifty from nine hundred and ten.
> [N | Answer Q1: ₹260 crore deficit | F10]


N074 · Second, besides the Board, who must be informed immediately when stress tests reveal liquidity vulnerabilities?
> [H | Practice Q2 (pause 3s): "Who must be informed immediately when stress tests reveal material vulnerabilities?" | F13] · H: 4 s


N075 · RBI's Department of Supervision.
> [N | Answer Q2: Department of Supervision, RBI | F13]

N050a · Now a four-step liquidity case, with each set of numbers just when you need it. Write along if you can.
> 1 C: title card "Case: funding gap + stressed ladder"

N050b · Start with a branch funding mismatch: a branch funds a five-year corporate term loan of eight hundred lakh rupees using a two-year fixed deposit of eight hundred lakh rupees, and because of a one-year moratorium, only thirty-five percent of the loan principal is scheduled for repayment by Year two.
> 1 S: "5-yr loan 800 lakh · 2-yr FD 800 lakh · 35 % back by Y2"

N050e · Step one: find how much loan principal returns by Year two on that eight hundred lakh loan at thirty-five percent, and what funding shortfall hits when the eight hundred lakh deposit matures.
> 1 S: "Step 1: repaid and shortfall?" · H: 12 s

N050f · Eight hundred times thirty-five percent equals two hundred and eighty lakh repaid, leaving eight hundred minus two hundred and eighty, or a five hundred and twenty lakh funding shortfall, a classic funding risk from maturity mismatch.
> 1 N: "800 × 35 % = 280 → shortfall 520 lakh"

N050g · Step two moves to the bank's fourteen-day ladder: normal inflows are four hundred and twenty crore and drop by twenty percent under bank-specific stress. Find the stressed inflows first.
> 1 S: "Step 2: stressed inflows and outflows?" · H: 10 s

N050h · Twenty percent of four hundred and twenty is eighty-four crore, leaving three hundred and thirty-six crore of stressed inflows. On the outflow side, normal outflows of three hundred and ninety crore jump by twenty-five percent, adding ninety-seven point five crore to reach four hundred and eighty-seven point five crore.
> 1 N: "In 336 · out 487.5"

N050i · Step three: subtract those stressed inflows of three hundred and thirty-six crore from stressed outflows of four hundred and eighty-seven point five crore to find the stressed fourteen-day net funding deficit.
> 1 S: "Step 3: net deficit?" · H: 12 s

N050j · Four hundred and eighty-seven point five minus three hundred and thirty-six equals a one hundred and fifty-one point five crore net funding deficit.
> 1 N: "487.5 − 336 = 151.5 cr"

N050k · Step four: the bank holds one hundred and sixty crore of unencumbered liquid buffers plus a one hundred crore undrawn inter-bank line carrying a Material Adverse Change clause. Can the bank cover the one hundred and fifty-one point five crore deficit, and with how much cushion?
> 1 S: "Step 4: covered? and the 100 cr line?" · H: 8 s

N050l · Yes, with an eight point five crore cushion: only the one hundred and sixty crore unencumbered buffer counts, because the one hundred crore line carrying a Material Adverse Change clause cannot be relied on as guaranteed crisis cash.
> 1 N: "160 − 151.5 = 8.5 cushion · MAC line doesn't count"


N075a · Seven exam-style questions now, starting with statements. Question one, three brief statements. One: the ALM Support Group heads ALCO. Two: ALCO implements the Board-approved liquidity strategy. Three: behavioural assumptions are checked at least once in six months. Which statements are right?
> 1 C: title card "Exam round · Q1: tolerance statements" · H: 12 s

N075b · Statements two and three only: ALCO is headed by the CEO, CMD, or an Executive Director, never the ALM Support Group.
> 1 N: "2 and 3 only"

N075c · Question two: which of these is funding risk: a corporate EMI arrives late, a bulk depositor refuses to renew a maturing deposit, or a letter of credit is invoked?
> 1 S: "Q2: which is funding risk?" · H: 6 s

N075d · The bulk depositor refusing to renew, whereas the late EMI is time risk and the invoked letter of credit is call risk.
> 1 N: "Depositor not renewing → funding risk"

N075e · Question three: a bank cannot settle a large RTGS payment at two in the afternoon even though it will be flush by evening. Which Basel type of liquidity risk is that?
> 1 S: "Q3: RTGS at 2 pm, flush by evening" · H: 4 s

N075f · Intraday liquidity risk.
> 1 N: "Intraday liquidity risk"

N075g · Question four, no options: a bank funds a six-year corporate loan of six hundred lakh rupees with a two-year fixed deposit of six hundred lakh rupees, and only forty percent of loan principal is scheduled for repayment by Year two. What is the funding shortfall in lakh rupees at deposit maturity?
> 1 S: "Q4: 600 lakh loan · 2-yr FD · 40 % back" · H: 12 s

N075h · Three hundred and sixty lakh rupees: forty percent of six hundred equals two hundred and forty lakh repaid, leaving six hundred minus two hundred and forty, or three hundred and sixty lakh.
> 1 N: "600 − 240 = 360 lakh"

N075i · Question five, no options: on a fourteen-day ladder, normal inflows are five hundred crore and normal outflows are four hundred and sixty crore. In a general market crisis, inflows drop by fifteen percent and outflows rise by ten percent. Find the stressed net funding deficit in crore.
> 1 S: "Q5: in 500 −15 % · out 460 +10 %" · H: 18 s

N075j · Eighty-one crore: five hundred minus fifteen percent gives four hundred and twenty-five crore inflows, four hundred and sixty plus ten percent gives five hundred and six crore outflows, and five hundred and six minus four hundred and twenty-five equals an eighty-one crore deficit.
> 1 N: "506 − 425 = 81 cr"

N075k · Question six, risk-report case: a quarterly report flags sudden retail deposit runs straining counter cash, plus repo-linked loans funded by deposits priced off the bank's own card rate. Which two risks are flagged?
> 1 S: "Q6: deposit runs + two benchmarks" · H: 6 s

N075l · Funding liquidity risk for the deposit runs, and basis risk, a form of interest rate risk, for the two different rate benchmarks.
> 1 N: "Funding liquidity risk + basis risk"

N075m · Question seven: a bank's Board sets a minimum survival horizon. What does that horizon measure?
> 1 S: "Q7: survival horizon measures?" · H: 4 s

N075n · The number of days the bank can meet its obligations without fresh unsecured market funding.
> 1 N: "days without fresh unsecured funding"

N075o · Go back to that Monday morning queue. What kinds of liquidity risk were at work in it?
> 1 M: the lesson-map skeleton, four empty boxes · H: 6 s


N076 · Funding, time, and call risk, alongside Basel's funding, market, and intraday split. And remember, solvency differs from liquidity. Next: who governs it, and what does the ladder measure?
> 1 M: node 1 fills · H: 5 s

N076a · Basel's seventeen Sound Principles, RBI's four tiers and six-monthly behavioural checks. The maturity ladder measures the net funding requirement in three scenarios, with diversified funding behind it. And how long must a stress test run?
> 1 M: node 2 fills, then node 3 on "ladder" · H: 4 s

N076b · Five business days for bank-specific stress and one calendar month for market-wide or combined stress, backed by immediate reporting to RBI's Department of Supervision and an annually reviewed Contingency Funding Plan.
> 1 M: node 4 fills; the whole map glows once; the Module B map gets branch 8 "Liquidity: managing it" · H: 1 s


N077 · Next class we open RBI's quantitative liquidity rulebook: the seven stock ratios, structural liquidity buckets, broad norms, and currency-wise rules.
> [S | Next-class teaser card: Stock ratios, Structural Liquidity Statement, Broad Norms & Overseas rules | —]


N078 · For next class, three scenarios and their exact minimum horizons. Say them once tonight without looking.
> [S | Homework card | —]


N079 · Queues, ladders, stress, and a plan for the worst week. Enough for tonight. Next class, RBI puts numbers on all of it.
> [S | Goodbye card | —]
