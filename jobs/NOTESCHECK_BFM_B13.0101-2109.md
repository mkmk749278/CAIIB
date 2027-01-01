# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B13 · 2027-01-01 21:09 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B13",
 "title": "Liquidity risk: forms, governance & stress",
 "line": "Split liquidity forms, map governance, and calculate stressed funding gaps.",
 "video": "B13",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Liquidity Risk", "arms": [ [ "Forms & Basel", [ "Funding, time, call risk", "Basel: funding, market, intraday", "Solvency is not liquidity" ] ], [ "Governance", [ "BCBS: 17 Sound Principles", "Board approves; ALCO enforces", "Behavioural checks every 6 months" ] ], [ "Flow approach", [ "Maturity ladder: 3 scenarios", "Diversify funding sources", "Exclude MAC credit lines" ] ], [ "Stress & CFP", [ "5 business days: bank-specific", "1 month: market or combined", "Inform RBI DoS immediately" ] ] ] }
    }
   ]
  },
  {
   "t": "Solvency vs liquidity",
   "at": 57,
   "b": [
    { "sides": [ [ "Solvency", "Positive net worth", "Total assets exceed total liabilities over time." ], [ "Liquidity", "Cash right now", "Honour withdrawals today without fire-sale losses." ] ]
    },
    { "key": "A profitable, solvent bank can still fail before lunch if counter cash runs out."
    },
    { "p": "Keep risks separate: basis risk (different repricing benchmarks) and duration gap are interest rate risk, not liquidity risk."
    }
   ]
  },
  {
   "t": "Three operational forms",
   "at": 94,
   "b": [
    { "head": [ "Form", "Trigger" ], "row": [ [ "Funding risk", "Deposit runs, rollover/refinancing failure, or maturity mismatch (short FD funding long loan)" ], [ "Time risk", "Expected loan inflows arrive late or turn Non-Performing Asset (NPA)" ], [ "Call risk", "Crystallisation of contingent liabilities (guarantees, LCs, credit lines) or missed profitable deals" ] ]
    },
    { "trap": "“A performing loan turning NPA and delaying cash inflows is funding risk.” Wrong. Delayed asset inflows are time risk, not funding risk."
    }
   ]
  },
  {
   "t": "Basel split & trading book",
   "at": 217,
   "b": [
    { "head": [ "Basel type", "What fails" ], "row": [ [ "Funding liquidity", "Cannot meet cash or collateral needs without hurting operations" ], [ "Market liquidity", "Cannot sell a bond near fair value when market depth freezes" ], [ "Intraday liquidity", "Cannot settle real-time payment or clearing duties during the day" ] ]
    },
    { "p": "A trading book carries four risks: market, liquidity, credit/default, and operational. Internal drivers include wholesale funding, negative gaps, and thin buffers; external include rumours and bulk withdrawals."
    }
   ]
  },
  {
   "t": "BCBS 17 Sound Principles",
   "at": 446,
   "b": [
    { "p": "In September 2008, the Basel Committee on Banking Supervision (BCBS) issued 17 Sound Principles for liquidity risk management."
    },
    { "sides": [ [ "Principles 1 to 13", "For banks", "Price liquidity into loans and deposits; manage intraday liquidity (Principle 8)." ], [ "Principles 14 to 17", "For supervisors", "Guide supervisory review and cross-border liquidity oversight." ] ]
    },
    { "key": "Separate encumbered (pledged) from unencumbered (free) collateral, and hold high-quality liquid assets."
    }
   ]
  },
  {
   "t": "Four RBI governance tiers",
   "at": 490,
   "b": [
    { "head": [ "Tier", "Core role" ], "row": [ [ "Board of Directors", "Approves policy (annually), risk tolerance, and minimum survival horizon" ], [ "Board RMC", "Risk Management Committee oversees enterprise-wide alignment" ], [ "ALCO", "Headed by CEO, CMD, or Executive Director; executes strategy and enforces limits" ], [ "ALM Support Group", "Compiles data, builds maturity ladders, and prepares reports" ] ]
    },
    { "p": "Run behavioural variance checks at least every 6 months."
    },
    { "trap": "“ALCO approves liquidity risk tolerance and minimum survival horizon.” Wrong. Only the Board approves them; ALCO enforces them."
    }
   ]
  },
  {
   "t": "Flow approach & ladders",
   "at": 668,
   "b": [
    { "p": "The flow approach projects Net Funding Requirement on a maturity ladder across three scenarios: normal going-concern, bank-specific crisis, and general market crisis."
    },
    { "p": "Non-maturity items (savings, cash credit) are slotted using behavioural studies. Banks diversify across instruments, counterparties, and geographies."
    },
    { "trap": "“Count an undrawn inter-bank line with a Material Adverse Change (MAC) clause as guaranteed crisis cash.” Wrong. Lenders invoke MAC clauses and withdraw the line right when crisis hits."
    }
   ]
  },
  {
   "t": "Stress tests & CFP",
   "at": 825,
   "b": [
    { "head": [ "Stress scenario", "Minimum horizon" ], "row": [ [ "Institution-specific", "At least 5 business days" ], [ "General market-wide", "At least 1 calendar month" ], [ "Combined stress", "At least 1 calendar month" ] ]
    },
    { "p": "Report stress vulnerabilities to the Board with an action plan and immediately to RBI’s Department of Supervision (DoS)."
    },
    { "p": "The Contingency Funding Plan (CFP) sets emergency sources, triggers, liquidation lead times, crisis team, and comms; tested regularly and Board-reviewed annually."
    }
   ]
  },
  {
   "t": "Case: mismatch & stressed gap",
   "at": 1003,
   "b": [
    { "p": "₹800 lakh 5-yr loan, 2-yr FD (35% repaid Yr 2). Ladder: inflows ₹420 cr (−20%), outflows ₹390 cr (+25%); ₹160 cr buffer + ₹100 cr MAC."
    },
    { "calc": { "t": "Year-2 funding shortfall", "keys": [ "800", "×", "0.65", "=" ], "a": "₹520 lakh", "note": "35% = ₹280 lakh repaid; 800 − 280 = ₹520 lakh." }
    },
    { "calc": { "t": "Stressed net deficit", "keys": [ "390", "×", "1.25", "-", "336", "=" ], "a": "₹151.5 crore", "note": "Inflows 420 × 0.8 = ₹336 cr; cushion 160 − 151.5 = ₹8.5 cr (ignore MAC)." }
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1177,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. Who heads ALCO, and how often are behavioural assumptions checked?", "2. A bank misses a 2 pm RTGS settlement though flush by evening. Which Basel risk?", "3. A ₹600 lakh 6-yr loan funded by a 2-yr FD has 40% repaid by Year 2. Shortfall?", "4. Normal 14-day inflows ₹500 cr (−15% stress), outflows ₹460 cr (+10%). Stressed deficit?", "5. Repo-linked loans funded by card-rate deposits plus retail runs: which two risks?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1177,
   "b": [
    { "ask": [ "1. CEO, CMD, or Executive Director; every 6 months. ALM Support Group never heads ALCO.", "2. Intraday liquidity risk. Failure to settle real-time payments during the day.", "3. ₹360 lakh (600 − 240). 40% repaid is ₹240 lakh, leaving ₹360 lakh funding risk.", "4. ₹81 crore. Inflows 500 × 0.85 = ₹425 cr; outflows 460 × 1.10 = ₹506 cr; 506 − 425 = ₹81 cr.", "5. Funding liquidity risk (runs) and basis risk (interest rate risk from different benchmarks)." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1410,
   "b": [
    { "gaps": [ [ "Funding, time, call risk?", "Outflows; late loans; contingent claims" ], [ "Basel three liquidity types?", "Funding, market, intraday liquidity" ], [ "BCBS 2008 Sound Principles?", "17 total (1 to 13 banks, 14 to 17 supervisors)" ], [ "Who approves vs enforces?", "Board approves; ALCO enforces" ], [ "Who heads ALCO?", "CEO, CMD, or Executive Director" ], [ "Behavioural check & CFP review?", "Behavioural 6 months; CFP annually" ], [ "MAC clause credit line?", "Exclude from guaranteed crisis cash" ], [ "Stress test minimum horizons?", "5 business days bank; 1 month market/combined" ], [ "Who is informed immediately?", "RBI’s Department of Supervision" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Homework Check (0:00 – 1:15)
[0] Last class we finished operational risk. Tonight we face a risk that can sink a perfectly profitable bank before lunch, liquidity risk.
[10] First, the seven Basel operational risk event types from last class. How many can you name?
[24] Three are about people and conduct: internal fraud like rogue trading, external fraud like forged cheques, and employment disputes.
[33] Next four, business and systems: client mis-selling, physical asset damage like branch fires, system failures like ATM outages, and execution errors like duplicate transfers.
[46] Liquidity risk came in six of the last eight papers. They ask its forms, its governance, and the stress horizons, and those are our three stops tonight.
## Opening & Branch Moment (1:15 – 2:30)
[57] Picture a Monday morning when a false rumour on social media sends hundreds of depositors queuing outside your branch.
[65] The bank's loans are healthy and profitable. What threatens the bank before lunch today?
[74] Running out of cash at the counter. Solvency means total assets exceed total liabilities, whereas liquidity means having cash right now to honour withdrawals without fire-sale losses.
[87] So a profitable, solvent bank can still fail if it runs out of cash when depositors line up.
## Chapter 1 · Forms, Basel Split & Drivers (2:30 – 5:45)
[94] Operationally, liquidity strain hits a bank through three distinct channels that exams test side by side.
[101] First is funding risk: depositors withdraw unexpectedly or wholesale lenders refuse to roll over maturing deposits.
[109] In exam questions, funding risk is also called rollover risk or refinancing risk, because the bank must replace net outflows or raise fresh funds at a steeper cost when deposits do not renew.
[122] Funding risk also surfaces as maturity mismatch or gap risk whenever a bank borrows short to lend long.
[131] For example, if a bank funds a ten-year term loan with a shorter fixed deposit where only half the loan is repaid when the deposit matures, the cash shortfall at deposit maturity creates funding risk.
[144] Second is time risk: expected loan inflows arrive late or turn non-performing, starving the cash inflow pipe.
[153] Third is call risk: off-balance-sheet guarantees or letters of credit get invoked suddenly, or the bank misses profitable deals for lack of cash.
[162] Remember the exact phrase exams use for call risk: crystallisation of contingent liabilities, such as invoked bank guarantees, letters of credit, or sudden drawdowns on committed credit lines, alongside inability to pursue profitable business opportunities.
[179] This three-way split and call risk from crystallising contingent liabilities have appeared repeatedly across papers from December twenty twenty-three through December twenty twenty-six.
[191] Match-the-following questions plant one favourite decoy here: if a performing loan turns non-performing and delays expected inflows, that is time risk, not funding risk.
[203] Keep the trigger simple: deposit outflows or refinancing gaps are funding risk, delayed asset inflows are time risk, and invoked contingent liabilities or missed profitable deals are call risk.
[217] Alongside those three operational channels, Basel and RBI split liquidity risk into two core types plus intraday risk.
[226] Funding liquidity risk is failing to meet expected or unexpected cash and collateral needs without hurting daily operations.
[235] Market liquidity risk is failing to sell a bond or asset near fair market price because market depth has dried up.
[242] Picture a treasury example: a bank borrows overnight in the call money market to buy ten-year government securities, and the next morning the bond market freezes so the treasurer cannot sell without a steep discount.
[256] Because the bank cannot liquidate the holding near fair value, that freeze is market liquidity risk.
[262] Note also that a bank's trading book carries four risks side by side: market risk, liquidity risk, credit or default risk, and operational risk.
[273] July twenty twenty-four actually gave that call-money and bond-freeze scenario for market liquidity risk, and December twenty twenty-six tested those four trading-book risks together.
[284] Intraday liquidity risk is failing to settle real-time payment and clearing obligations during the business day.
[291] Inside the bank, liquidity stress builds from heavy wholesale funding, negative maturity gaps such as funding long loans with short deposits, rapid illiquid loan growth, and thin liquid buffers.
[303] Bunched deposit maturities and large off-balance-sheet commitments heighten that internal vulnerability further.
[311] Outside the bank, stress arrives through rumour-driven runs, market-wide freezes, economic slowdowns, or a sudden withdrawal of bulk government deposits.
[321] Sound liquidity management tracks deposit volatility, reliance on volatile funds, asset marketability, and off-balance-sheet triggers.
[330] It protects depositor confidence, lowers borrowing costs, and prevents selling good assets at distress discounts.
[337] In multi-question risk-report cases, exams often place liquidity risk alongside four other risks so you must keep the labels separate.
[346] Cash strain is liquidity risk, whereas earnings sensitivity to rate moves is interest rate risk, including basis risk when assets and liabilities reprice on different benchmarks and duration gap risk, meaning how rate shifts alter the market value of the bank's net worth.
[364] Meanwhile, a trading-book price loss is market risk, a borrower defaulting on repayment is credit risk, and an internal system failure is operational risk.
[375] So if a case describes loans linked to the repo rate funded by deposits priced off the bank's own card rate, tag basis risk under interest rate risk, not liquidity risk.
[387] Quick two-part check on liquidity forms. First, a corporate misses a scheduled loan repayment due today. Is that funding, time, or call risk?
[402] Time risk, because an expected asset inflow failed to arrive on schedule.
[407] Second, a customer suddenly invokes a bank guarantee issued by your branch. Which operational form of liquidity risk is that?
[419] Call risk, because a contingent liability has crystallised into an immediate cash outflow.
[425] Solvency is positive net worth; liquidity is ready cash today. In daily work, deposit outflows bring funding risk, delayed loan inflows bring time risk, and invoked guarantees or commitments bring call risk. Basel splits it another way: funding, market, and intraday liquidity.
## Chapter 2 · BCBS Sound Principles & Four Governance Tiers (5:45 – 9:00)
[446] Now move from liquidity forms to the global principles and internal governance that control them.
[451] In September two thousand and eight, the Basel Committee issued seventeen Sound Principles for liquidity risk management and supervision.
[460] Principles one to thirteen guide banks, while principles fourteen to seventeen guide bank supervisors.
[466] They require banks to price liquidity costs into every loan and deposit product, monitor cross-entity flows, and manage intraday liquidity under Principle eight.
[477] Banks must also separate encumbered collateral, assets already pledged, from unencumbered collateral that remains free to pledge for emergency cash, while holding a cushion of high-quality liquid assets.
[490] Under RBI's Asset Liability Management Directions, four governance tiers share responsibility inside every bank.
[497] The Board approves liquidity policy, risk appetite, and the minimum survival horizon; the Board's Risk Management Committee oversees enterprise alignment.
[507] The Asset-Liability Management Committee, ALCO, headed by the CEO, CMD, or an Executive Director, manages balance-sheet mismatches and pricing.
[519] Specifically, ALCO enforces the Board-approved risk tolerance limits and executes the bank's liquidity risk strategy.
[526] Both June twenty twenty-three and December twenty twenty-four tested ALCO responsibilities versus Board-approved liquidity risk tolerance.
[536] Statement questions like to swap these two: the Board sets and approves the policy and risk tolerance, whereas ALCO implements the strategy and enforces those Board limits.
[548] Beneath ALCO, the ALM Support Group compiles data, builds maturity ladders, and prepares management reports.
[555] The Board reviews the liquidity policy at least annually, and teams run behavioural variance checks, comparing how customers actually withdrew or repaid against assumptions, at least once every six months.
[568] Liquidity strategy adapts to the bank's business mix, product complexity, funding markets, and home-versus-host regulatory rules for banks operating overseas branches.
[579] Risk tolerance is expressed through maturity mismatch limits, quantitative limits, and a minimum survival horizon without fresh unsecured market funding.
[589] That minimum survival horizon tells management how many days the bank can honour obligations if unsecured markets shut completely.
[598] In statement questions on liquidity risk tolerance, check two anchors: it must be explicitly approved by the Board of Directors, and it may be expressed as a minimum survival horizon.
[610] Questions often flip a single word by assigning that approval to ALCO or the Risk Management Committee instead of the Board.
[618] Check two governance facts briefly. First, who must head a bank's Asset-Liability Management Committee?
[629] The CEO, the CMD, or an Executive Director.
[633] Second, out of Basel's seventeen Sound Principles, how many apply specifically to supervisors?
[644] Four principles, principles fourteen through seventeen.
[648] Basel has seventeen Sound Principles, thirteen for banks and four for supervisors. RBI has four tiers. The Board approves policy and minimum survival horizon annually, ALCO headed by the CEO, CMD, or Executive Director enforces limits, and behavioural assumptions are checked every six months.
## Chapter 3 · The Flow Approach & Net Funding Requirement (9:00 – 12:30)
[668] Now step into the flow approach, where banks project cash coming in and cash going out before trouble arrives.
[676] Unlike backward-looking balance-sheet ratios, the flow approach projects future cash flows across three dimensions.
[683] First, measuring Net Funding Requirement on a maturity ladder, a timeline slotting expected cash inflows and outflows by day or week; second, diversifying market access; and third, contingency planning.
[699] Items without fixed maturities, such as savings accounts or cash-credit limits, are slotted using behavioural studies of how customers actually withdraw and repay, not just contract dates.
[712] Banks project Net Funding Requirement across three scenarios: normal going-concern, a bank-specific crisis, and a general market crisis.
[720] Picture a fourteen-day maturity ladder. In normal times, nine hundred crore comes in against eight hundred and forty crore going out, leaving a sixty crore surplus.
[732] Now run a bank-specific crisis: inflows shrink to seven hundred and twenty crore while outflows surge to one thousand and fifty crore, flipping that surplus into a three hundred and thirty crore deficit.
[746] And under a general market freeze, inflows slide to six hundred and eighty crore against nine hundred and sixty crore of outflows, opening a two hundred and eighty crore funding gap.
[757] No treasury desk can patch a hole that size by improvising on Monday morning.
[762] To prevent such gaps, banks diversify borrowing across instruments, counterparties, and geographies rather than leaning on a single funding desk.
[771] Over-reliance on one bulk depositor or short-term wholesale market can freeze funding overnight when sentiment turns.
[780] Check one subtle liquidity trap: can a bank count an undrawn inter-bank credit line carrying a Material Adverse Change clause, a fine-print exit clause letting the lender pull the line in trouble, as guaranteed crisis cash?
[799] No, lenders invoke that clause and withdraw the line at the exact moment the bank needs it most.
[806] In short, the flow approach projects Net Funding Requirement across going-concern, bank-specific, and general market scenarios using behavioural maturity ladders, diversified funding sources, and unencumbered buffers while excluding credit lines with Material Adverse Change clauses.
## Chapter 4 · Stress Testing & Contingency Funding Plan (12:30 – 15:00)
[825] Now look at the stress tests and Contingency Funding Plan that backstop those maturity ladders.
[830] RBI requires extreme-but-plausible liquidity stress tests across three scenarios, each with a mandatory minimum horizon.
[839] Institution-specific stress must cover at least five business days, while general market-wide stress and combined stress must each cover at least one calendar month.
[850] Whenever stress tests expose vulnerabilities, management reports them to the Board with an action plan and informs RBI's Department of Supervision immediately.
[860] Behind those stress tests sits the Contingency Funding Plan, the bank's liquidity fire drill.
[867] It spells out emergency funding sources and amounts, escalation triggers, asset liquidation lead times, a named crisis team with alternates, and external communication rules.
[879] The Contingency Funding Plan must be tested regularly for operational readiness and reviewed by the Board at least annually.
[886] Keep three frequent exam mix-ups cleanly separated: first, solvency never guarantees liquidity.
[894] Second, keep the three operational forms, funding, time, and call risk, distinct from Basel's funding versus market liquidity split.
[903] Third, five business days applies only to bank-specific stress, whereas market-wide and combined stress require at least one calendar month.
[913] Quick check on the Contingency Funding Plan: how often must the Board review it?
[922] At least annually, alongside regular operational drills.
[926] Stress tests must span at least five business days for bank-specific stress and one calendar month for market-wide or combined stress, with vulnerabilities reported to the Board and immediately to RBI's Department of Supervision alongside a regularly tested, annually reviewed Contingency Funding Plan.
## Practice, Map Recap & Homework (15:00 – 16:30)
[945] Notice how every piece connects: the Board sets the minimum survival horizon, while behavioural ladders, diversified funding, and stress tests keep the bank safely inside it.
[957] Remember also that banks must price liquidity risk directly into every loan and deposit product rather than treating liquid buffers as free.
[967] Two quick checks before we work a full case. First, expected seven-day inflows are six hundred and fifty crore and outflows are nine hundred and ten crore. What is the net funding deficit?
[985] Two hundred and sixty crore, subtracting six hundred and fifty from nine hundred and ten.
[990] Second, besides the Board, who must be informed immediately when stress tests reveal liquidity vulnerabilities?
[1001] RBI's Department of Supervision.
[1003] Now a four-step liquidity case, with each set of numbers just when you need it. Write along if you can.
[1010] Start with a branch funding mismatch: a branch funds a five-year corporate term loan of eight hundred lakh rupees using a two-year fixed deposit of eight hundred lakh rupees, and because of a one-year moratorium, only thirty-five percent of the loan principal is scheduled for repayment by Year two.
[1027] Step one: find how much loan principal returns by Year two on that eight hundred lakh loan at thirty-five percent, and what funding shortfall hits when the eight hundred lakh deposit matures.
[1051] Eight hundred times thirty-five percent equals two hundred and eighty lakh repaid, leaving eight hundred minus two hundred and eighty, or a five hundred and twenty lakh funding shortfall, a classic funding risk from maturity mismatch.
[1065] Step two moves to the bank's fourteen-day ladder: normal inflows are four hundred and twenty crore and drop by twenty percent under bank-specific stress. Find the stressed inflows first.
[1087] Twenty percent of four hundred and twenty is eighty-four crore, leaving three hundred and thirty-six crore of stressed inflows. On the outflow side, normal outflows of three hundred and ninety crore jump by twenty-five percent, adding ninety-seven point five crore to reach four hundred and eighty-seven point five crore.
[1106] Step three: subtract those stressed inflows of three hundred and thirty-six crore from stressed outflows of four hundred and eighty-seven point five crore to find the stressed fourteen-day net funding deficit.
[1130] Four hundred and eighty-seven point five minus three hundred and thirty-six equals a one hundred and fifty-one point five crore net funding deficit.
[1138] Step four: the bank holds one hundred and sixty crore of unencumbered liquid buffers plus a one hundred crore undrawn inter-bank line carrying a Material Adverse Change clause. Can the bank cover the one hundred and fifty-one point five crore deficit, and with how much cushion?
[1163] Yes, with an eight point five crore cushion: only the one hundred and sixty crore unencumbered buffer counts, because the one hundred crore line carrying a Material Adverse Change clause cannot be relied on as guaranteed crisis cash.
[1177] Seven exam-style questions now, starting with statements. Question one, three brief statements. One: the ALM Support Group heads ALCO. Two: ALCO implements the Board-approved liquidity strategy. Three: behavioural assumptions are checked at least once in six months. Which statements are right?
[1210] Statements two and three only: ALCO is headed by the CEO, CMD, or an Executive Director, never the ALM Support Group.
[1222] Question two: which of these is funding risk: a corporate EMI arrives late, a bulk depositor refuses to renew a maturing deposit, or a letter of credit is invoked?
[1240] The bulk depositor refusing to renew, whereas the late EMI is time risk and the invoked letter of credit is call risk.
[1249] Question three: a bank cannot settle a large RTGS payment at two in the afternoon even though it will be flush by evening. Which Basel type of liquidity risk is that?
[1264] Intraday liquidity risk.
[1266] Question four, no options: a bank funds a six-year corporate loan of six hundred lakh rupees with a two-year fixed deposit of six hundred lakh rupees, and only forty percent of loan principal is scheduled for repayment by Year two. What is the funding shortfall in lakh rupees at deposit maturity?
[1297] Three hundred and sixty lakh rupees: forty percent of six hundred equals two hundred and forty lakh repaid, leaving six hundred minus two hundred and forty, or three hundred and sixty lakh.
[1308] Question five, no options: on a fourteen-day ladder, normal inflows are five hundred crore and normal outflows are four hundred and sixty crore. In a general market crisis, inflows drop by fifteen percent and outflows rise by ten percent. Find the stressed net funding deficit in crore.
[1346] Eighty-one crore: five hundred minus fifteen percent gives four hundred and twenty-five crore inflows, four hundred and sixty plus ten percent gives five hundred and six crore outflows, and five hundred and six minus four hundred and twenty-five equals an eighty-one crore deficit.
[1362] Question six, risk-report case: a quarterly report flags sudden retail deposit runs straining counter cash, plus repo-linked loans funded by deposits priced off the bank's own card rate. Which two risks are flagged?
[1384] Funding liquidity risk for the deposit runs, and basis risk, a form of interest rate risk, for the two different rate benchmarks.
[1393] Question seven: a bank's Board sets a minimum survival horizon. What does that horizon measure?
[1404] The number of days the bank can meet its obligations without fresh unsecured market funding.
[1410] Go back to that Monday morning queue. What kinds of liquidity risk were at work in it?
[1421] Funding, time, and call risk, alongside Basel's funding, market, and intraday split. And remember, solvency differs from liquidity. Next: who governs it, and what does the ladder measure?
[1440] Basel's seventeen Sound Principles, RBI's four tiers and six-monthly behavioural checks. The maturity ladder measures the net funding requirement in three scenarios, with diversified funding behind it. And how long must a stress test run?
[1460] Five business days for bank-specific stress and one calendar month for market-wide or combined stress, backed by immediate reporting to RBI's Department of Supervision and an annually reviewed Contingency Funding Plan.
[1475] Next class we open RBI's quantitative liquidity rulebook: the seven stock ratios, structural liquidity buckets, broad norms, and currency-wise rules.
[1486] For next class, three scenarios and their exact minimum horizons. Say them once tonight without looking.
[1492] Queues, ladders, stress, and a plan for the worst week. Enough for tonight. Next class, RBI puts numbers on all of it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
