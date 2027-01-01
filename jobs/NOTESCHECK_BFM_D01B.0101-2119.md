# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D01b · 2027-01-01 21:19 IST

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
 "id": "D01b",
 "title": "ALM, ALCO and funds transfer pricing",
 "line": "Separate Board, ALCO and Treasury, read buckets, and split a margin.",
 "video": "D01b",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "ALM, ALCO & FTP", "arms": [ [ "ALM basics", [ "Three pillars: data, team, process", "Goals: earnings, net worth, limits", "Gap = RSA minus RSL" ] ], [ "Governance", [ "Board approves; ALCO steers", "Treasury hedges residual gap", "Bulk ₹3 cr+ online by 10 am" ] ], [ "Policies", [ "Six policies; annual review", "FIMMDA bonds; FEDAI forex", "Credit & ops outside ALCO" ] ], [ "FTP split", [ "Margin splits three ways", "Branch keeps credit risk", "Rate & liquidity to Treasury" ] ] ] }
    }
   ]
  },
  {
   "t": "What ALM is and its pillars",
   "at": 81,
   "b": [
    { "p": "ALM (Asset Liability Management) manages both balance-sheet sides, income, expenses, and off-balance-sheet items. NII (Net Interest Income) = interest earned minus paid; NIM (Net Interest Margin) = NII ÷ average total assets."
    },
    { "p": "Three pillars: information systems (data), organisation (top-led team), and process (measuring risk within limits). Three goals: steady earnings, growing net worth, risks within Board limits."
    },
    { "p": "Two strands: price matching (spread) and liquidity matching (cash inflows vs outflows)."
    },
    { "trap": "“ALM only keeps cash for a few days.” No. It covers cash, interest rates, forex, and market prices together."
    }
   ]
  },
  {
   "t": "Liquidity, equity and gaps",
   "at": 180,
   "b": [
    { "p": "Funding liquidity risk: failing to find cash or collateral at fair cost. Market liquidity risk: unable to sell in a thin market. Replacing a maturing deposit turns liquidity risk into interest rate risk."
    },
    { "p": "Economic Equity Ratio = owners’ funds ÷ total assets. Net worth = capital + free reserves + share premium − losses − intangibles (excludes revaluation reserve and provisions). Lower ratio = thinner cushion."
    },
    { "p": "Gap = Rate Sensitive Assets (RSA) − Rate Sensitive Liabilities (RSL). Positive gap gains if rates rise; negative gains if rates fall. Prepayment brings reinvestment risk; costlier deposits bring refinancing risk."
    }
   ]
  },
  {
   "t": "Two tables: rates vs liquidity",
   "at": 256,
   "b": [
    { "p": "In the IRS (Interest Rate Sensitivity) statement, buckets run from 1 to 28 days to over 15 years, plus non-sensitive. Items sit by residual maturity or next rate reset, whichever comes first."
    },
    { "head": [ "SLS Liquidity Bucket", "Max Cumulative Negative Mismatch" ], "row": [ [ "Next day", "5% of cumulative outflows" ], [ "2 to 7 days", "10% of cumulative outflows" ], [ "8 to 14 days", "15% of cumulative outflows" ], [ "15 to 30 days", "20% of cumulative outflows" ] ]
    },
    { "trap": "Mixing the two tables: the 1 to 28 day bucket belongs to the IRS rate table, while the 5/10/15/20% caps belong to the structural liquidity statement."
    }
   ]
  },
  {
   "t": "Four layers of ALM governance",
   "at": 397,
   "b": [
    { "p": "RBI’s 2025 ALM Directions set four layers:"
    },
    { "rungs": [ [ "Board of Directors", "Top", "Approves policies, sets risk tolerance, annual review" ], [ "Executive RMC", "Layer 2", "CEO + credit, market, ops risk heads; liquidity links" ], [ "ALCO", "Layer 3", "Chaired by CEO, CMD, or ED; heads of key desks" ], [ "ALM support group", "Layer 4", "Prepares reports and forecasts for ALCO" ] ]
    },
    { "key": "Board approves policies and limits; ALCO steers maturity mix, pricing, stress tests, and FTP policy."
    }
   ]
  },
  {
   "t": "Bulk deposits and Treasury",
   "at": 499,
   "b": [
    { "p": "From 1 October 2026, bulk deposits (₹3 crore+) must be published online by 10:00 am (10 minutes’ grace), uniform across branches with no bargaining; may price by LCR (Liquidity Coverage Ratio) run-off speed."
    },
    { "p": "Treasury runs the central pool, holds HQLA (High Quality Liquid Assets: cash, unencumbered G-secs), executes ALCO calls, and hedges only residual mismatches via IRS (interest rate swaps), FRAs, IRFs, currency swaps, caps, or collars (never exceeding exposure)."
    },
    { "trap": "“Treasury removes every mismatch.” No. Lending longer earns the term premium; hedging every rate move swings yearly earnings."
    }
   ]
  },
  {
   "t": "Six policies and two codes",
   "at": 716,
   "b": [
    { "head": [ "Written Policy", "Core Scope" ], "row": [ [ "ALM", "ALCO role, risk measures, pricing, earnings/net worth limits" ], [ "Liquidity", "Tolerance, funding mix, caps, stress tests, cash-crunch plan" ], [ "Investment", "Permitted securities, limits, valuation, half-yearly review" ], [ "Derivative", "Appetite, products; new product needs CCO + CRO, then Board" ], [ "Forex & Treasury", "Daylight, overnight, and stop-loss dealer limits" ], [ "Transfer Pricing", "Decided by ALCO within Board risk tolerance" ] ]
    },
    { "p": "Board reviews ALM and liquidity policies at least annually. Market codes: FIMMDA (bonds, rupee derivatives) and FEDAI (forex)."
    },
    { "trap": "“ALCO approves credit and operational risk policies.” No. Those sit with the Board and its Risk Management Committee."
    }
   ]
  },
  {
   "t": "Funds transfer pricing (FTP)",
   "at": 897,
   "b": [
    { "p": "Treasury notionally buys deposits and sells funds to branches. ALCO decides policy; Treasury sets daily rates from market rate, liquidity/hedging cost, and CRR/SLR reserve cost."
    },
    { "sides": [ [ "Lending & deposit branch", "Credit risk", "Keeps its booked slice; keeps borrower default risk." ], [ "Central Treasury", "Rate & liquidity", "Takes maturity mismatch spread and rate swings." ] ]
    },
    { "trap": "Subtracting 3-year FTP from a 5-year loan hides Treasury’s mismatch spread. Match each leg to its own tenor’s FTP."
    }
   ]
  },
  {
   "t": "Case 1: ratio, gap and cap",
   "at": 1198,
   "b": [
    { "p": "Capital ₹400 cr, free reserves ₹600 cr, revaluation ₹200 cr, assets ₹12,500 cr. 1 to 28d RSA ₹3,200 cr, RSL ₹3,800 cr. 8 to 14d inflows ₹1,640 cr, outflows ₹2,000 cr."
    },
    { "calc": { "t": "Economic Equity Ratio (no revaluation)", "keys": [ "400", "+", "600", "÷", "12500", "×", "100", "=" ], "a": "8%" }
    },
    { "calc": { "t": "1 to 28 day gap", "keys": [ "3200", "−", "3800", "=" ], "a": "-₹600 cr", "note": "Negative gap: rates rise, NII falls." }
    },
    { "calc": { "t": "8 to 14 day mismatch %", "keys": [ "1640", "−", "2000", "÷", "2000", "×", "100", "=" ], "a": "-18%", "note": "Cap is 15% (₹300 cr): over by ₹60 cr." }
    }
   ]
  },
  {
   "t": "Case 2: three-way FTP split",
   "at": 1335,
   "b": [
    { "p": "₹50 cr book: 2-year deposit at 6.40% (2-yr FTP 7.10%); 4-year loan at 9.75% (4-yr FTP 7.90%)."
    },
    { "calc": { "t": "Deposit unit slice", "keys": [ "7.10", "−", "6.40", "=" ], "a": "0.70%", "note": "₹35 lakh a year on ₹50 cr." }
    },
    { "calc": { "t": "Lending unit slice", "keys": [ "9.75", "−", "7.90", "=" ], "a": "1.85%", "note": "₹92.5 lakh a year." }
    },
    { "calc": { "t": "Treasury slice", "keys": [ "7.90", "−", "7.10", "=" ], "a": "0.80%", "note": "₹40 lakh. Check: 0.70 + 1.85 + 0.80 = 3.35% (₹167.5 lakh)." }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1403,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "2 to 7 day outflows are ₹4,000 crore. Maximum net cumulative negative mismatch allowed?", "3 to 6 month RSA is ₹2,450 crore, RSL ₹2,100 crore. Find gap and NII impact if rates drop.", "A company offers ₹5 crore for 1 year and asks 0.25% above the website rate. Allowed?", "A 5-year fixed-rate bond has 2.5 years left. Which IRS bucket?", "3-year loan 9.50%, 3-year FTP 7.80%. Lending spread, and which risk stays with the branch?", "Deposit 6.00% (3-yr FTP 7.00%), loan 9.80% (5-yr FTP 7.50%). Find all three FTP slices." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1403,
   "b": [
    { "ask": [ "₹400 crore. The 2 to 7 day cap is 10% of ₹4,000 crore.", "+₹350 crore; NII falls. Positive gap means more assets than liabilities reprice down.", "No. ₹5 crore is a bulk deposit (₹3 crore+); published morning rate is uniform, no bargaining.", "Over 1 to 3 years. Fixed-rate items sit by residual maturity.", "1.70%; credit risk. Rate and liquidity risk move to Treasury.", "Deposit 1.00%, lending 2.30%, Treasury 0.50%. Check: 1.00 + 2.30 + 0.50 = 3.80% (9.80 − 6.00)." ]
    },
    { "p": "Got one wrong? Revisit that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1592,
   "b": [
    { "p": "Cover the right side. Say each answer, then look."
    },
    { "gaps": [ [ "Three pillars of ALM?", "Information systems, organisation, process" ], [ "SLS negative mismatch caps?", "5% (1d), 10% (2 to 7d), 15% (8 to 14d), 20% (15 to 30d)" ], [ "Who chairs ALCO?", "CEO, CMD, or Executive Director" ], [ "Board vs ALCO split?", "Board approves policies; ALCO steers mix/pricing" ], [ "Bulk deposit rule (Oct 2026)?", "₹3 cr+, online by 10 am (+10m), uniform" ], [ "New OTC derivative sign-off?", "CCO and CRO sign off, then Board approves" ], [ "FIMMDA vs FEDAI codes?", "FIMMDA: bonds/rupee; FEDAI: forex" ], [ "Risks after FTP?", "Branch: credit; Treasury: rate & liquidity" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] At South Bank's Bengaluru branch, market interest rates drop by one full percentage point. Divya's fixed-rate borrowers start prepaying their loans to refinance cheaper elsewhere, while her fixed depositors stay locked at old, higher rates. Whose job was it to see this margin squeeze coming?
[24] Keep your answer ready. First, last class's schedule check: where did NABARD refinance, standard asset provisions, and the income tax provision go?
[37] Refinance: Schedule four, Borrowings. Standard asset provisions and the tax provision: Schedule five, Other Liabilities and Provisions.
[46] And each year's charge for both goes through the profit account's own line, Provisions and Contingencies.
[53] Last class left us asking who manages the mismatch between short deposits and long loans. Today that job gets a name.
[62] Questions on ALCO, the Asset Liability Management Committee, come up in this exam again and again, and near the end we split a margin three ways.
[72] Who steers the balance sheet? Which six policies do they work under? And how is a margin shared three ways? Those are our questions today.
## Opening
## Chapter 1 · What ALM is, and why it matters now
[81] A quick refresher first. A bank takes short deposits and gives long loans. Interest earned minus interest paid is its net interest income, NII.
[92] It is easy to think ALM, asset liability management, means only keeping enough cash for the next few days.
[99] It is wider. ALM covers cash, interest rates, foreign exchange, and market prices together.
[107] ALM, then, manages both shelves together, tying every asset, liability, income, and expense decision to the bank's plan.
[115] It rests on three named pillars: ALM information systems, the data; ALM organisation, a team led by top management; and the ALM process, measuring and managing risk within limits.
[130] ALM matters far more today because rates were freed, competition grew, rates swing harder, products carry customer options, and rules got tighter.
[140] A customer option is a right to change timing: a borrower repays early when rates fall; a depositor breaks a fixed deposit when rates rise.
[150] ALM has three goals: steady earnings, a growing net worth, and every risk kept inside the Board's limits.
[157] Net interest margin, NIM, is that net interest income as a share of the bank's average total assets.
[164] To hit those goals, ALM runs two linked strands: price matching and liquidity matching.
[171] Price matching protects your spread. Liquidity matching groups inflows and outflows by maturity so you meet cash obligations at reasonable cost.
[180] Liquidity risk itself comes in two forms. Funding liquidity risk is not finding the cash or collateral you need at a fair cost. Market liquidity risk is not being able to sell or close a position at the market price, because the market is too thin.
[197] Notice how liquidity risk turns into interest rate risk. A deposit that matures must be replaced at whatever rate the market charges then.
[207] And remember one shock-absorber ratio: Economic Equity Ratio equals owners' funds divided by total assets.
[215] Owners' funds here means net worth, exactly as last class: capital, free reserves and share premium, less losses and intangibles, with no revaluation reserve and no provisions.
[227] A lower ratio means more borrowed money for every rupee of owners' money: a thinner cushion against shocks.
[234] Next, the gap. In any time bucket, gap equals rate sensitive assets minus rate sensitive liabilities: RSA minus RSL.
[244] Rate sensitive means it matures, or its interest rate resets, inside that bucket.
[250] A positive gap gains when rates rise; a negative gap gains when rates fall.
[256] Where does a fixed-rate loan sit in the interest rate sensitivity, or IRS, statement, the ladder of time buckets?
[266] In the bucket for its residual maturity, the time it has left. Items sit by time left or next rate reset, whichever comes first.
[276] Two bucket tables matter. The rate sensitivity statement starts with a one-to-twenty-eight-day bucket and runs up to over fifteen years, with a separate non-sensitive column.
[286] In the structural liquidity statement, the net cumulative negative mismatch, where cumulative cash outflows exceed cumulative inflows up to that bucket, may not cross five per cent of cumulative outflows for the next day, ten per cent for two to seven days, fifteen per cent for eight to fourteen days, and twenty per cent for fifteen to thirty days.
[308] Recent papers asked these buckets too, so keep the two tables apart: the twenty-eight-day bucket belongs to rates, the four caps to liquidity.
[317] Before Divya's squeeze gets its answer, three quick ones for you. One: does ALM look at only the deposit side, or both sides?
[330] Both sides, plus income, expenses, and off-balance-sheet items. Two: if RSA exceeds RSL in a bucket, is the gap positive or negative?
[344] Positive, because assets exceed liabilities. Three: a five-year fixed-rate bond has two and a half years left. Which bucket?
[356] Over one year and up to three years: the time it has left, since a fixed rate never resets.
[362] Remember, ALM is not just about keeping cash for tomorrow, it manages both shelves together to protect earnings and net worth.
## Chapter 2 · ALCO, treasury and derivatives in ALM
[371] Quick bridge: a short deposit matures and must be replaced. What does its liquidity risk turn into?
[382] Interest rate risk, because the new deposit costs whatever the market charges then.
[388] Now back to Divya's squeeze: it was not her branch's job to catch a bank-wide rate move. Watching rate shifts for the whole bank belongs to Head Office.
[397] RBI's asset liability management Directions of twenty twenty-five set four layers to do it.
[403] At the top sits the Board of Directors, holding overall responsibility, approving policies, setting risk tolerance, and reviewing them annually.
[413] Below the Board sits an executive Risk Management Committee: the chief executive and the heads of the credit, market and operational risk committees. It weighs liquidity risk and how it interacts with the other risks. Don't mix it up with the Board's own Risk Management Committee, the one from Module B.
[431] Third is ALCO, headed by the chief executive, the chairman and managing director, or an executive director.
[438] Its members are the heads of investment, credit, treasury, international banking, risk, and economic research. Fourth, an ALM support group prepares the reports and forecasts that ALCO works from.
[452] Farhan's Mid-Office numbers from our treasury classes feed straight into this table.
[457] The Board and ALCO get mixed up easily. The Board approves policies and limits; ALCO carries out the strategy and decides the mix and pricing.
[468] ALCO keeps the bank inside the Board's limits and decides the desired maturity profile, funding mix, deposit and loan pricing, cash-flow projections, stress tests, meaning what-if checks for a bad day, and transfer pricing policy.
[483] ALCO's role is among the most asked points in this lesson, once as a three-mark case.
[488] Watch the swaps examiners set: Board approval passed off as ALCO's job, or credit and operational risk policies slipped into ALCO's list.
[499] One current rule on deposit pricing, from one October twenty twenty-six: banks publish their deposit rates on their website in advance.
[507] A bulk deposit is one of three crore rupees or more. Its rate must be online by ten in the morning, with ten minutes' grace.
[515] And the rate is the same at every branch for similar deposits that day: no bargaining.
[521] Banks may also price bulk deposits by how fast they could run off, meaning leave the bank in a stress event, under the liquidity coverage ratio, LCR. So pricing reflects liquidity risk.
[535] Now meet Mr. Venkat, South Bank's treasury head. ALCO decides the strategy; Treasury runs the bank's central pool of funds and carries it out.
[545] Treasury holds the high quality liquid assets, HQLA, such as cash and unencumbered Government securities, carries out ALCO's decisions in Indian and foreign markets, gives market prices for pricing, and hedges only the mismatch left after natural offsets, where existing assets and liabilities already cancel each other out.
[568] Treasury's core functions have come as a plain theory question.
[571] Should Mr. Venkat remove every maturity mismatch?
[579] No. Earning on long loans from short deposits is how a bank makes money; the extra for lending longer is the term premium.
[588] And if you lock the bank's net worth against every rate move, yearly earnings start to swing instead. So the bank chooses a balance.
[597] To hedge what is left beyond the limits, Treasury uses tools from our derivatives classes. One line each.
[603] An interest rate swap closes a repricing gap over many periods. A forward rate agreement, over the counter, hedges one future period; an interest rate future does the same on an exchange, in standard sizes.
[617] For foreign-currency mismatches, a bank may use currency swaps, interest rate swaps, interest-rate caps and collars, meaning rate ceilings and bands, and forward rate agreements, under a policy top management approves, and the hedge may never be bigger or longer than what it covers.
[635] Careful with the initials: IRS here is the interest rate swap, while the IRS statement from earlier is the ladder of rate-sensitivity buckets.
[644] Three quick ones before we open the policies. One: who heads ALCO?
[654] The chief executive, the chairman and managing director, or an executive director. Two: by what time must bulk deposit rates go up each business day?
[667] By ten in the morning, with grace till ten past ten. Three: can a branch manager bargain a higher bulk rate for a big customer?
[680] No. Rates are uniform across branches for similar deposits on the same day.
[686] Three different jobs, then: the Board approves the policies and limits, ALCO steers the mix and pricing inside them, and Treasury executes and hedges what is left.
## Chapter 3 · The policy environment and market codes
[696] Before the policy folders open: which swap hedges a foreign-currency mismatch on the balance sheet?
[707] A currency swap. Now, Treasury doesn't take any of these calls off the cuff, every move sits inside a written policy.
[716] Most banks keep six written policies under one integrated risk policy: ALM, liquidity, investment, derivatives, foreign exchange and treasury, and transfer pricing.
[729] One line on each. The ALM policy sets ALCO's role, risk measures, pricing rules, and limits on earnings and net worth at risk.
[738] The liquidity policy sets risk tolerance, funding mix, short-term mismatch caps, stress tests, and the contingency funding plan, a written plan for a cash crunch.
[749] The Investment Policy covers objectives, permitted securities, dealing authority, issuer and duration limits, valuation, and half-yearly Board portfolio review.
[760] The derivative policy sets risk appetite and permitted products. A new product needs the chief compliance and chief risk officers' sign-off, then the Board's approval.
[770] The foreign exchange and treasury policy sets dealers' limits: positions held during the day and overnight, and the stop-loss, where a losing deal is cut.
[779] Careful here. Credit risk and operational risk have their own Board policies, watched by the Board's Risk Management Committee.
[787] They are not ALCO's. ALCO looks after cash and interest rates.
[792] The transfer pricing policy, decided by ALCO within the Board's risk tolerance, sets how money is priced between the bank's own units.
[802] Who approves the main risk policies, and how often must the Board review them?
[811] The Board or its committee approves them, and reviews liquidity and ALM policies at least annually.
[817] Dealers also follow two market codes: FIMMDA's, the Fixed Income Money Market and Derivatives Association, for bonds and rupee derivatives.
[827] And FEDAI's, the Foreign Exchange Dealers' Association of India, for foreign exchange.
[833] Two quick ones on the folders. One: how often must the Board review the liquidity policy and the cash-crunch plan?
[844] At least once a year. Two: whose code covers dealing in Government securities and rupee interest rate derivatives?
[856] FIMMDA's. FEDAI's code covers foreign exchange, built on the global code for foreign exchange markets.
[863] So six written policies approved by the Board and reviewed every year, with the FIMMDA and FEDAI market codes alongside them.
## Chapter 4 · Transfer pricing and mixed-risk case
[872] Now a bridge to the policies: a new over-the-counter derivative, a deal made directly between two parties, needs two senior officers to sign off first. Who gives final approval?
[888] The Board of Directors. Now, how does South Bank measure Divya's branch fairly when rates move?
[897] The tool is funds transfer pricing, FTP. Treasury, on paper, buys deposits from branches and sells funds to lending units at internal rates.
[909] Ownership sits at two levels: ALCO decides the transfer pricing policy, while Treasury runs it every day and sets the rates.
[917] In exam options you may see either; both are right at their level.
[921] And yes, transfer pricing itself has been asked.
[925] Banks usually build the transfer rate from three parts: the market rate for that tenor, liquidity and hedging costs, and the cost of reserves.
[933] That reserve cost comes from CRR, the cash reserve ratio, and SLR, the statutory liquidity ratio: money that earns little or nothing.
[943] Look at the big trap. After FTP, which risk stays with the lending branch, and which risks move to Treasury?
[955] Credit risk stays with the lending branch. Interest rate risk and liquidity risk move to Treasury.
[961] Now Divya's squeeze. Each deposit and loan was priced against the transfer rate of the day it was booked, so its slice stays the same.
[970] The rate fall lands on Treasury's slice, where the rate risk belongs. A loan repaid early simply stops earning her slice.
[978] Let us work one three-way split on South Bank's illustrative ten-crore-rupee book.
[983] Divya's deposit unit raises a three-year deposit at six point eight zero per cent. Treasury's three-year transfer rate is seven point six zero.
[992] Press seven point six zero minus six point eight zero equals. Zero point eight zero per cent: eight lakh rupees a year on ten crore.
[1001] The lending unit gives a five-year loan at ten point one zero per cent. Treasury's five-year transfer rate is eight point two zero.
[1009] Press ten point one zero minus eight point two zero equals. One point nine zero per cent: nineteen lakh rupees a year.
[1017] What stays with Treasury is the five-year transfer rate minus the three-year transfer rate.
[1023] Press eight point two zero minus seven point six zero equals. Zero point six zero per cent, or six lakh rupees a year.
[1031] Check both ways. Add the three slices: zero point eight, plus one point nine, plus zero point six.
[1038] That equals three point three zero per cent, or thirty-three lakh rupees.
[1043] Direct check: loan rate ten point one zero minus deposit rate six point eight zero equals three point three zero per cent. Both match.
[1053] A slice can even be negative: if a branch pays more for a deposit than its transfer rate, that branch loses on it.
[1061] Now your turn. Five-year FTP rises to eight point four zero, and the loan is ten point two zero.
[1068] Deposit stays six point eight zero, and three-year FTP stays seven point six zero. Find all three slices. Give the keys a go yourself before I go on.
[1090] Check your slices. Deposit unit: zero point eight zero. Lending unit: one point eight zero.
[1097] Treasury: zero point eight zero. Total spread: three point four zero per cent.
[1102] Watch the common error: subtracting the three-year transfer rate from the five-year loan gives two point six zero and hides Treasury's mismatch spread.
[1112] Back to Divya's case. Rates fell, borrowers repaid five-year loans early, and three-year depositors stayed locked in. Which risks hit together?
[1126] Three risks. First, the loan money comes back years early and must be lent again at lower rates: the borrower's option, and reinvestment risk.
[1136] Second, Treasury's cash plan is now wrong: liquidity risk. Third, old costly deposits against cheaper new loans squeeze the margin: interest rate risk.
[1147] When rates rise instead, the deposit side bites: replacing deposits costs more. That is refinancing risk.
[1155] With transfer pricing, remember two things: the margin splits three ways, and the branch keeps credit risk while rate and liquidity risk move to Treasury.
## Close
[1165] Quick two-part check before our case study. One: who approves the Liquidity Policy, and who decides the Transfer Pricing Policy?
[1178] The Board approves the Liquidity Policy; ALCO decides the Transfer Pricing Policy within Board risk tolerance.
[1185] Two: a fixed-rate deposit has four months left. Does it sit in the three-to-six-month bucket, or non-sensitive?
[1195] Over three to six months, by time left.
[1198] Now one full case, the many-step kind the recent papers set. South Bank's quarterly ALCO pack, in crore rupees: paid-up capital four hundred, free reserves six hundred, revaluation reserve two hundred, total assets twelve thousand five hundred.
[1215] In the one-to-twenty-eight-day rate bucket, rate sensitive assets are thirty-two hundred and rate sensitive liabilities thirty-eight hundred. In the eight-to-fourteen-day liquidity bucket, cumulative inflows are sixteen hundred and forty and cumulative outflows two thousand.
[1231] And a fresh fifty-crore book: a two-year deposit at six point four zero per cent against a two-year transfer rate of seven point one zero, and a four-year loan at nine point seven five against a four-year transfer rate of seven point nine zero.
[1247] Step one: work out the economic equity ratio, watching the capital lines.
[1261] Eight per cent. Net worth is four hundred plus six hundred, one thousand; the revaluation reserve stays out. One thousand, divide, twelve thousand five hundred, multiply, one hundred.
[1274] Step two: what is the one-to-twenty-eight-day gap, and what happens to net interest income if rates rise?
[1287] Minus six hundred crore: thirty-two hundred minus thirty-eight hundred. A negative gap, so if rates rise, liabilities reprice up first and net interest income falls.
[1298] Step three: what is the eight-to-fourteen-day mismatch as a share of outflows, and is it inside the cap? Try it on the calculator; stop the video if you need longer.
[1323] Minus three hundred and sixty crore, which is eighteen per cent of two thousand. The cap is fifteen per cent, three hundred crore, so South Bank is over by sixty crore and ALCO must act.
[1335] Step four: take that fifty-crore book, with deposit at six point four zero, loan at nine point seven five, and transfer prices of seven point one zero and seven point nine zero. Pause the video to work all three slices: split the margin three ways, in per cent and in lakh rupees a year.
[1369] Deposit unit: seven point one zero minus six point four zero, zero point seven zero per cent, thirty-five lakh. Lending unit: nine point seven five minus seven point nine zero, one point eight five per cent, ninety-two and a half lakh. Treasury: seven point nine zero minus seven point one zero, zero point eight zero per cent, forty lakh. Check it both ways: the three slices add to three point three five per cent, the same as nine point seven five minus six point four zero, and to one hundred sixty-seven and a half lakh.
[1403] Then seven questions, each in a form the papers use. One, three statements. Statement one: the Board approves the ALM policy and the overall risk tolerance. Statement two: ALCO decides product pricing and the funding mix. Statement three: ALCO approves the credit risk and operational risk policies. Which are correct?
[1431] One and two only. Credit and operational risk policies sit with the Board and its Risk Management Committee, not ALCO.
[1440] Two, an odd one out. Which is not a pillar of ALM: information systems, organisation, process, or credit rating migration?
[1453] Credit rating migration. The three pillars are information systems, organisation and process.
[1460] Three, no options. Cumulative outflows in the two-to-seven-day bucket are four thousand crore. What is the largest net cumulative negative mismatch allowed?
[1477] Four hundred crore: ten per cent of four thousand.
[1479] Four, no options. In the three-to-six-month bucket, rate sensitive assets are twenty-four fifty crore and liabilities twenty-one hundred. What is the gap, and does net interest income rise or fall if rates drop?
[1501] Plus three hundred and fifty crore, and net interest income falls. With a positive gap, more assets than liabilities reprice down when rates drop.
[1511] Five, a branch moment. A company treasurer offers five crore for a one-year deposit and asks the branch manager for a quarter per cent above the website rate. Can the manager agree?
[1526] No. Five crore is a bulk deposit, and from October twenty twenty-six its rate is the one published that morning, the same at every branch, with no negotiation.
[1537] Six, three statements. One: Treasury removes every maturity mismatch. Two: Treasury may use an exchange-traded interest rate future to hedge a standard future rupee rate gap. Three: a foreign-currency hedge may be larger than the exposure. Which one is correct?
[1560] Only two. Treasury hedges only what is left after natural offsets, and a foreign-currency hedge can never exceed the underlying.
[1568] Seven. A three-year loan at nine point five zero per cent, three-year transfer rate seven point eight zero. What is the lending unit's spread, and which risk stays with the branch?
[1585] One point seven zero per cent, and the credit risk stays with the branch. Rate and liquidity risk move to Treasury.
[1592] Tell Divya, in a few words each, what the five parts of today's map do.
[1602] Check your five: ALM's goals and why now, ALCO, Treasury, the six policies, and FTP.
[1609] You can now explain ALM's role, separate the Board, ALCO and Treasury, list six policies and two codes, and split a margin three ways.
[1620] One practice split before next time: a six per cent deposit and a nine point eight per cent loan.
[1626] Use seven per cent for three-year FTP and seven point five per cent for five-year FTP, and bring the three slices next class.
[1634] Next class moves to loan quality, tracing when a missed instalment turns an account into SMA, special mention account, and then NPA, non-performing asset.
[1646] Draw those three slices once more. Next class we go to a branch and follow a loan from its first missed day.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
