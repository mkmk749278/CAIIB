# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B14 · 2027-01-01 21:09 IST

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
 "id": "B14",
 "title": "Liquidity Coverage Ratio (LCR): the sums",
 "line": "Build HQLA tiers, apply April 2026 run-offs, and compute LCR.",
 "video": "B14",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Basel III LCR (≥ 100%)", "arms": [ [ "Formula & stress", [ "30-day acute stress", "Unencumbered HQLA on top", "Inflows capped at 75%" ] ], [ "HQLA tiers", [ "Excess CRR + 18% SLR", "Haircuts: 0%, 15%, 50%", "Caps: L2 40%, L2B 15%" ] ], [ "Apr 2026 run-offs", [ "IMB retail: 7.5% & 12.5%", "Non-financial entities: 40%", "SBC ceiling: ₹7.5 crore" ] ], [ "Breach & FX", [ "Report breach to RBI DoS", "FALLCR: repo + 200 bps, 90d", "FX LCR at 5% liabilities" ] ] ] }
    }
   ]
  },
  {
   "t": "LCR formula & 30-day stress",
   "at": 0,
   "b": [
    { "key": "LCR = High-Quality Liquid Assets (HQLA) ÷ 30-day net cash outflows ≥ 100%."
    },
    { "p": "The 30-calendar-day stress blends bank-specific and market-wide shocks simultaneously: retail runs, wholesale freeze, rating drop up to 3 notches, extra collateral and haircuts, credit-line draws, and debt buyback."
    },
    { "p": "Eligible HQLA must be unencumbered (never repo-pledged), low risk, easily valued, liquid, and central-bank eligible."
    }
   ]
  },
  {
   "t": "Inflow cap & HQLA shortfall",
   "at": 212,
   "b": [
    { "p": "Only contractual inflows from performing assets count (never contingent lines or central-bank facilities), capped at 75% of gross outflows."
    },
    { "calc": { "t": "Target HQLA at 115% on ₹600 cr", "keys": [ "600", "×", "1.15", "=" ], "a": "₹690 crore" }
    },
    { "calc": { "t": "Net outflow (₹1,000 cr gross, ₹900 cr in)", "keys": [ "1000", "-", "750", "=" ], "a": "₹250 crore", "note": "Inflows cap at 75% = ₹750 cr." }
    },
    { "trap": "“Divide by gross outflows or uncapped inflows.” Wrong. Always cap inflows at 75% first."
    }
   ]
  },
  {
   "t": "Level 1 HQLA & FALLCR",
   "at": 349,
   "b": [
    { "head": [ "Level 1 item", "Rule (0% standard haircut)" ], "row": [ [ "Cash, SDF, excess SLR", "Fully included (from 1 Apr 2026 G-secs absorb LAF/MSF margin haircuts)" ], [ "Excess CRR only", "Statutory mandatory CRR is completely excluded" ], [ "MSF carve-out", "2% of Net Demand and Time Liabilities (NDTL)" ], [ "FALLCR carve-out", "16% of NDTL (total SLR carve-out = 18% NDTL); draw repo + 200 bps, max 90 days" ] ]
    },
    { "trap": "“Mandatory CRR counts, or FALLCR is a separate loan window outside SLR.” Wrong on both; FALLCR is an SLR carve-out tapped only after all other HQLA."
    }
   ]
  },
  {
   "t": "Level 2 haircuts & two caps",
   "at": 500,
   "b": [
    { "head": [ "Tier", "Assets & haircut", "Share cap" ], "row": [ [ "Level 2A", "AA−+ corporate bonds, 20% RW sovereign/multilateral (15% haircut)", "Total Level 2 ≤ 40% of HQLA" ], [ "Level 2B", "A+ to BBB− corporate bonds, index equities (50% haircut)", "Level 2B ≤ 15% of HQLA" ] ]
    },
    { "p": "Cap shortcuts: Level 2 ≤ 2/3 of Level 1; Level 2B ≤ 15/85 of (L1 + L2A) (or 15/60 of L1 if the 40% cap also bites)."
    },
    { "trap": "“Level 2B has a 15% haircut.” Wrong. 50% is the Level 2B haircut; 15% is its share cap."
    }
   ]
  },
  {
   "t": "Cap tricks in action",
   "at": 588,
   "b": [
    { "p": "Example 1: Level 1 ₹600 cr, post-haircut L2A ₹350 cr, L2B ₹100 cr (actual L2 = ₹450 cr)."
    },
    { "calc": { "t": "40% Level 2 cap (2/3 of L1)", "keys": [ "600", "×", "2", "÷", "3", "=" ], "a": "₹400 crore", "note": "Drop ₹50 cr excess; HQLA = ₹1,000 cr." }
    },
    { "p": "Example 2: L1 ₹1,500 cr, L2A ₹200 cr, L2B ₹400 cr."
    },
    { "calc": { "t": "15% Level 2B cap", "keys": [ "1700", "×", "15", "÷", "85", "=" ], "a": "₹300 crore", "note": "Drop ₹100 cr; HQLA = ₹2,000 cr." }
    }
   ]
  },
  {
   "t": "Run-off rates (1 Apr 2026)",
   "at": 788,
   "b": [
    { "p": "RBI’s amendment effective 1 April 2026 adds +2.5% for Internet and Mobile Banking (IMB, incl. UPI) on retail and Small Business Customers (SBC, non-financial ≤ ₹7.5 crore)."
    },
    { "head": [ "Deposit / funding type", "Run-off (1 Apr 2026)" ], "row": [ [ "Stable retail / SBC (IMB vs non-IMB)", "7.5% (non-IMB 5%)" ], [ "Less stable retail / SBC (IMB vs non-IMB)", "12.5% (non-IMB 10%)" ], [ "Non-financial trusts, LLPs, partnerships (>₹7.5 cr)", "40% (down from 100%)" ], [ "Operational deposits (clearing/custody)", "25% (insured 5%)" ] ]
    },
    { "p": "Non-callable FDs pledged as loan collateral are treated as callable for LCR."
    }
   ]
  },
  {
   "t": "Breach, FX LCR & rules",
   "at": 1020,
   "b": [
    { "p": "Commercial banks (excluding Payment Banks, RRBs, Local Area Banks) hold ≥ 100% LCR daily (solo and consolidated) and report monthly."
    },
    { "head": [ "Operational rule", "Requirement" ], "row": [ [ "Stress breach (<100%)", "Allowed in genuine stress; report immediately to RBI DoS with restoration plan" ], [ "Significant FX LCR", "Separate LCR when liabilities in a foreign currency ≥ 5% of total liabilities" ], [ "Market access test", "Treasury periodically monetises a small HQLA sample via repo or sale" ] ]
    }
   ]
  },
  {
   "t": "Case: South Bank HQLA",
   "at": 1293,
   "b": [
    { "p": "Cash ₹1,000 cr, mandatory CRR ₹2,500 cr (drop), excess CRR ₹600 cr, excess SLR ₹2,400 cr; L2A ₹2,000 cr, L2B ₹600 cr."
    },
    { "calc": { "t": "Level 1 HQLA", "keys": [ "1000", "+", "600", "+", "2400", "=" ], "a": "₹4,000 crore" }
    },
    { "calc": { "t": "Post-haircut Level 2 (15%, 50%)", "keys": [ "2000", "×", "0.85", "+", "300", "=" ], "a": "₹2,000 crore", "note": "Both caps pass -> total HQLA = ₹6,000 crore." }
    }
   ]
  },
  {
   "t": "Case: South Bank LCR",
   "at": 1402,
   "b": [
    { "p": "Gross outflows = ₹3,000 (IMB stable) + ₹5,000 (IMB less stable) + ₹4,000 (trusts 40%) + ₹13,000 (wholesale) = ₹25,000 cr. Inflows ₹19,500 cr cap at 75% (₹18,750 cr)."
    },
    { "calc": { "t": "30-day net cash outflows", "keys": [ "25000", "-", "18750", "=" ], "a": "₹6,250 crore" }
    },
    { "calc": { "t": "South Bank LCR", "keys": [ "6000", "÷", "6250", "×", "100", "=" ], "a": "96%", "note": "Shortfall = ₹250 crore (4 percentage points)." }
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1562,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. HQLA is ₹900 cr and 30-day net outflows are ₹750 cr. Find LCR.", "2. Up to what funding amount does a Small Business Customer get retail run-offs?", "3. L1 ₹3,200 cr, L2A ₹1,200 cr, L2B ₹400 cr (pre-haircut); net outflows ₹4,000 cr. Find LCR.", "4. IMB less stable retail ₹500 cr + non-financial partnership ₹300 cr. Combined outflow?", "5. Total liabilities ₹80,000 cr; Euro liabilities ₹4,400 cr. Separate Euro LCR needed?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1562,
   "b": [
    { "ask": [ "1. 120% (900 ÷ 750 × 100). Passes the 100% floor.", "2. ₹7.5 crore. Larger non-financial entities take 40%.", "3. 110.5%. HQLA = 3,200 + 1,020 (1,200 × 0.85) + 200 (400 × 0.5) = ₹4,420 cr; 4,420 ÷ 4,000 × 100 = 110.5%.", "4. ₹182.5 crore. (500 × 0.125 = 62.5) + (300 × 0.40 = 120).", "5. Yes. 4,400 ÷ 80,000 = 5.5%, crossing the 5% threshold." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1859,
   "b": [
    { "gaps": [ [ "LCR floor & inflow cap?", "≥100%, 30d; inflows ≤75%" ], [ "Mandatory vs excess CRR?", "Only excess CRR enters Level 1" ], [ "SLR carve-out (MSF + FALLCR)?", "2% + 16% = 18% of NDTL" ], [ "FALLCR cost & max period?", "Repo + 200 bps; up to 90 days" ], [ "Haircuts: L1, L2A, L2B?", "0% (G-sec LAF/MSF), 15%, 50%" ], [ "Level 2 & Level 2B caps?", "L2 ≤ 40%; L2B ≤ 15% of HQLA" ], [ "IMB retail (1 Apr 2026)?", "7.5% stable; 12.5% less stable" ], [ "Non-financial entities (>₹7.5 cr)?", "40% run-off (down from 100%)" ], [ "Significant FX LCR threshold?", "5% of total liabilities" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Homework Check (0:00 – 1:15)
[0] It is Friday night. Funding markets freeze overnight, and depositors start pulling money out through UPI and mobile banking apps for thirty straight days.
[10] How much unencumbered liquid buffer must a bank hold on day one to survive thirty calendar days of acute stress without collapsing?
[24] Basel Three answers with one ratio: the Liquidity Coverage Ratio, or LCR, where High-Quality Liquid Assets divided by thirty-day net cash outflows must be at least one hundred percent.
[37] What do you still have from last class? Give me RBI's four caps on the cumulative negative mismatch, and how often SLS Parts A one to A three, B and C are filed.
[57] Five, ten, fifteen, and twenty percent. Parts A one to A three go fortnightly, within seven days. Part B monthly, within fifteen. And Part C quarterly, within twenty-one.
## Opening & Branch Moment (1:15 – 2:30)
[72] Today we build out Basel Three's thirty-day survival shield, covering the High-Quality Liquid Asset tiers, FALLCR, and RBI's first of April, twenty twenty-six run-off updates.
[84] Keep one core trap in view from the start: in the LCR denominator, you divide by net cash outflows after capping expected inflows at seventy-five percent of gross outflows, never by gross outflows and never using uncapped inflows.
[101] LCR formula and thirty-day net outflow sums are regulars on the exam, showing up in December twenty twenty-three, December twenty twenty-four, and both twenty twenty-six sittings.
[112] Watch how the exam frames them: LCR sums often appear without options, so you cannot guess from choices, and gross outflows or uncapped inflows are planted as distractors.
## Chapter 1 · Formula, Stress Scenario & HQLA Features (2:30 – 5:15)
[124] The thirty-day stress scenario blends bank-specific trouble and a market-wide freeze at the exact same time.
[131] RBI lists seven shocks that hit together. Think of three groups. Money stops coming in: retail depositors run, unsecured lenders stay away, and so do some of the lenders who had security. Markets turn against the bank: its own rating falls by up to three notches, so it must hand over more collateral, and haircuts grow. And customers pull: they draw their unused credit lines, and the bank may even buy back its own debt, only to save its name.
[162] The July twenty twenty-four sitting checked these stress shocks together in a multi-statement question where every one of them applies at once.
[171] One exam point inside that list: how far must the rating fall in this scenario?
[180] Up to three notches.
[182] Now look at the numerator: not every bond on a bank's balance sheet qualifies as High-Quality Liquid Assets, or HQLA.
[191] First and foremost, the asset must be unencumbered, meaning completely free of any lien or pledge and never already pledged as collateral elsewhere.
[201] It must also carry low risk, easy valuation, low correlation with risky assets, an active liquid market, low volatility, and central-bank eligibility.
[212] Quick mental test: if thirty-day net cash outflows are five hundred and fifty crore, what minimum HQLA is required to meet the one hundred percent floor?
[227] Exactly five hundred and fifty crore, because five hundred and fifty divided by five hundred and fifty equals one hundred percent.
[234] When a bank targets an LCR above one hundred percent, say one hundred and ten or one hundred and fifteen percent, multiply thirty-day net cash outflows by that LCR ratio to find the HQLA held.
[248] For example, if thirty-day net cash outflows are six hundred crore and the bank maintains one hundred and fifteen percent LCR, multiply six hundred by one point one five to get six hundred and ninety crore of HQLA.
[262] In the reverse case, when eligible HQLA falls below thirty-day net cash outflows, the rupee shortfall is net cash outflows minus HQLA, and the percentage shortfall is one hundred percent minus the LCR.
[276] For instance, five hundred and seventy crore of HQLA against six hundred crore of net cash outflows gives an LCR of ninety-five percent, which is a thirty crore or five percentage-point shortfall.
[288] Check your instinct: can a government bond already pledged under a repo borrowing count inside your HQLA stock?
[299] No. Once pledged, it is encumbered, and only unencumbered securities qualify as HQLA.
[306] One quick inflow-cap test before we open the HQLA tiers: gross outflows are one thousand crore and expected inflows are nine hundred crore. What is thirty-day net cash outflow?
[326] Two hundred and fifty crore. If you got one hundred crore, remember inflows cap at seventy-five percent of gross outflows, or seven hundred and fifty crore, so one thousand minus seven hundred and fifty leaves two hundred and fifty crore.
[339] Thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows.
## Chapter 2 · HQLA Levels, Haircuts, Caps & FALLCR/MSF (5:15 – 9:30)
[349] Now let us sort HQLA into its three regulatory tiers. First, name any three qualifying features that make an asset high-quality and liquid.
[363] Unencumbered, low risk, and traded in an active liquid market, along with easy valuation and central-bank eligibility.
[372] HQLA sits in three jars: Level one, Level two-A, and Level two-B.
[378] Level one is the purest cash tier: cash in hand, excess Cash Reserve Ratio balance above the statutory minimum, overnight cash parked in RBI's Standing Deposit Facility, or SDF, and excess Statutory Liquidity Ratio government securities.
[394] Watch the CRR trap closely: mandatory statutory CRR never counts. Only excess CRR sitting above the regulatory minimum enters Level one.
[405] RBI also lets banks count a carve-out of mandatory SLR government bonds inside Level one, measured against Net Demand and Time Liabilities, or NDTL, which is essentially the bank's total deposit base. First comes two percent of NDTL under the Marginal Standing Facility, or MSF, RBI's overnight emergency borrowing window.
[428] Beside that sits sixteen percent of NDTL under FALLCR, the Facility to Avail Liquidity for Liquidity Coverage Ratio, bringing the combined SLR carve-out to eighteen percent of NDTL.
[442] Keep FALLCR's identity crystal clear: FALLCR is an SLR carve-out counted inside Level one HQLA, never a separate standalone borrowing window outside SLR.
[455] June twenty twenty-six asked for FALLCR by its full meaning, its sixteen percent NDTL ceiling, and how long a bank may draw on it. That last one, ninety days, comes back when a bank really borrows.
[469] In not-true or incorrect-statement questions on FALLCR, watch for distractors calling it a separate loan window outside SLR or swapping the sixteen percent FALLCR share with the two percent MSF share.
[483] Also note a fresh first of April, twenty twenty-six update: Level one government securities must now reflect RBI's margin haircuts from the Liquidity Adjustment Facility, or LAF, and MSF, meaning the safety discount deducted from bond values.
[500] Next come the two Level two jars: Level two-A assets, like double A minus or higher non-financial corporate bonds and twenty percent risk-weight sovereign or multilateral bonds, take a fifteen percent haircut; Level two-B assets, like A-plus to triple B minus corporate bonds and qualifying index equities, take a fifty percent haircut in India.
[522] Haircuts and the fifteen percent Level two-B cap have shown up in December twenty twenty-three and June twenty twenty-six, often as without-options blanks.
[532] Under the standard Basel Three haircut table, Level one cash, excess CRR, and SDF take a zero percent haircut, Level two-A takes fifteen percent, and Level two-B takes fifty percent.
[546] Keep both straight for exam day: standard haircut sums use zero, fifteen, and fifty percent, while from the first of April, twenty twenty-six, Level one government securities also absorb RBI's LAF and MSF margin haircuts.
[563] Two portfolio caps sit on the Level two jars: total Level two cannot exceed forty percent of adjusted HQLA, and Level two-B alone cannot exceed fifteen percent of adjusted HQLA.
[576] Watch the classic swap trap: never mix up Level two-B's fifteen percent share cap with Level two-B's fifty percent haircut or Level two-A's fifteen percent haircut.
[588] Let us test the forty percent cap with numbers: suppose a bank has six hundred crore of Level one, plus after haircuts three hundred and fifty crore of Level two-A and one hundred crore of Level two-B.
[601] Here is the quick ratio trick: if Level two can be at most forty percent of total HQLA, then Level one must be at least sixty percent, and forty divided by sixty equals two-thirds. So Level two is capped at two-thirds of Level one: two-thirds of six hundred crore is four hundred crore.
[622] Actual Level two is three hundred and fifty plus one hundred, or four hundred and fifty crore. Deduct the fifty crore excess, leaving six hundred plus four hundred, or one thousand crore of adjusted HQLA.
[636] The smaller cap works the same way. If Level two-B can be at most fifteen percent, then Level one and Level two-A must be at least eighty-five. So take Level one plus two-A, multiply by fifteen, divide by eighty-five.
[652] Try it. After haircuts, Level one is one thousand five hundred crore, two-A is two hundred, and two-B is four hundred. How much of two-B counts, and what is the total HQLA?
[676] One thousand seven hundred times fifteen, divided by eighty-five, is three hundred. So one hundred crore of two-B is lost, and HQLA is one thousand five hundred plus two hundred plus three hundred, two thousand crore. Three hundred out of two thousand is exactly fifteen percent.
[697] RBI writes one more test into the formula, fifteen over sixty of Level one alone. It bites only when two-A is so large that the forty percent cap is hit too.
[710] Quick check: combined across MSF and FALLCR, what percentage of NDTL can banks carve out of mandatory SLR into Level one?
[724] Eighteen percent of NDTL: two percent MSF plus sixteen percent FALLCR.
[730] Second check: is FALLCR a separate standalone RBI borrowing window outside SLR?
[742] No. FALLCR is a sixteen percent SLR carve-out counted inside Level one HQLA.
[749] Third check: a bank holds four thousand crore of mandatory CRR and two hundred crore of excess CRR. How much enters Level one HQLA?
[768] Only two hundred crore of excess CRR. Mandatory CRR is excluded completely.
[775] Only excess CRR plus eighteen percent SLR carve-out enter Level one. Haircuts run zero, fifteen, fifty. Level two caps at forty percent and Level two-B at fifteen percent.
## Chapter 3 · Run-off Rates (1 Apr 2026) & 75% Inflow Cap (9:30 – 13:00)
[788] Now we move to the denominator: thirty-day cash outflows and inflows. Before we open the run-off table, what haircut applies to Level two-A assets?
[803] Fifteen percent.
[804] Pay close attention to RBI's amendment dated twenty-first April, twenty twenty-five, which took effect from the first of April, twenty twenty-six.
[813] Retail and Small Business Customer deposits enabled with Internet and Mobile Banking, or IMB, including UPI, now carry an extra two point five percent run-off buffer. Remember a Small Business Customer, or SBC, is a non-financial small business with aggregate funding up to seven point five crore rupees.
[834] So digital IMB-enabled stable retail deposits, meaning insured accounts where the customer has an established relationship like a salary account, rise from five percent to seven point five percent; less stable retail deposits, such as uninsured or high-value balances, rise from ten percent to twelve point five percent. Non-IMB deposits remain at five percent and ten percent.
[858] At the same time, unsecured wholesale funding from non-financial entities like trusts, partnerships, limited liability partnerships, and associations of persons drops from one hundred percent to forty percent, unless they qualify as Small Business Customers up to seven point five crore.
[878] On the inflow side, only contractual inflows from fully performing exposures within thirty days count, and they are capped at seventy-five percent of total gross cash outflows, which means net cash outflows can never fall below twenty-five percent of gross outflows.
[895] Let us run a quick calculation: one thousand crore of digital stable retail deposits at seven point five percent, plus eight hundred crore of digital less stable deposits at twelve point five percent, with one hundred and twenty crore of performing thirty-day inflows.
[912] First find gross outflows: one thousand times zero point zero seven five gives seventy-five crore, and eight hundred times zero point one two five gives one hundred crore, totalling one hundred and seventy-five crore.
[927] Next check the seventy-five percent inflow cap: one hundred and seventy-five times zero point seven five is one hundred and thirty-one point two five crore. Because our one hundred and twenty crore inflows sit below that cap, all one hundred and twenty crore count, leaving fifty-five crore of net outflows.
[946] The logic is plain branch reality: because deposits can leave in seconds over UPI, RBI raised digital run-off buffers to match modern withdrawal speed.
[956] Quick check: from the first of April, twenty twenty-six, what is the run-off factor for IMB-enabled less stable retail deposits?
[969] Twelve point five percent.
[970] And if a large non-SBC corporate trust places one hundred crore of unsecured wholesale funding, what run-off applies from the first of April, twenty twenty-six?
[985] Forty percent, or forty crore, down from the old one hundred percent rate.
[990] And money that a company must keep with the bank for its clearing, custody or cash management does not run so easily. These operational deposits take twenty-five percent, or only five percent if they are insured.
[1004] April twenty twenty-six changed the denominator in two places. Digital retail pays two point five more, so seven point five and twelve point five. Non-financial entities come down from one hundred to forty. And inflows still cap at seventy-five percent.
[1020] Now let us cover stress breaches, FALLCR pricing, foreign-currency LCR, and key exam traps.
[1027] First, can a bank dip below one hundred percent LCR during genuine liquidity stress?
[1038] Yes. HQLA is a shock absorber meant to be used during real stress, not locked in a glass case.
[1045] However, any breach below one hundred percent must be reported immediately to RBI's Department of Supervision along with a restoration plan, and banks disclose their LCR in annual financial statements under RBI's prescribed format.
[1060] Keep three classic exam traps side by side: first, only excess CRR counts as Level one HQLA, never mandatory CRR.
[1071] Second, FALLCR is an SLR carve-out inside HQLA, never a standalone loan facility.
[1079] Third, always use the first of April, twenty twenty-six rates of seven point five, twelve point five, and forty percent, never the outdated pre-twenty twenty-six table.
[1091] When a bank actually draws liquidity under FALLCR, the borrowing cost is the LAF repo rate plus two hundred basis points, available for up to ninety days.
[1101] And a bank may tap FALLCR only after exhausting every other eligible High-Quality Liquid Asset, including its two percent MSF carve-out.
[1111] The bank must even declare to RBI that everything else is used up. And the bonds take the same haircuts as under MSF.
[1120] Remember the seven point five crore threshold for Small Business Customers: deposits up to seven point five crore follow retail run-off rates, whereas larger non-financial entities take forty percent.
[1132] One more April twenty twenty-six rule: if a non-callable fixed deposit is contractually pledged as collateral for a loan, treat it as callable for LCR.
[1142] Keep the corporate bond boundary sharp: double A minus or higher non-financial corporate bonds sit in Level two-A, whereas A-plus to triple B minus bonds and qualifying equities sit in Level two-B.
[1156] Commercial banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, maintain at least one hundred percent LCR daily at both solo and consolidated levels, and report it monthly.
[1168] Beyond domestic rupees, banks must also monitor and report LCR separately for every significant foreign currency.
[1176] A foreign currency is significant here when aggregate liabilities in that currency equal five percent or more of the bank's total liabilities. Don't mix it with the ten percent for overseas balance sheets from last class. For example, on one lakh crore of total liabilities, US dollar liabilities of five thousand crore trigger a separate US dollar LCR.
[1199] Operationally, HQLA must sit under the dedicated control of the liquidity management function, free of transfer barriers, and treasury must periodically monetise a small sample via repo or outright sale to verify market access.
[1216] Finally, never count contingent credit lines or central bank liquidity facilities as expected thirty-day cash inflows.
[1224] Let us run three quick checks before our full branch case. First: at what percentage of total liabilities does a foreign currency trigger its own separate LCR?
[1240] Five percent of the bank's total liabilities.
[1243] Second: if a bank draws HQLA below one hundred percent during stress, who must it inform immediately?
[1255] RBI's Department of Supervision, together with a restoration plan.
[1259] Third: under the April twenty twenty-six rules, how is a non-callable fixed deposit treated for LCR if it is pledged as loan collateral?
[1273] Treated as callable for LCR purposes.
[1276] So a bank may spend its HQLA in stress, but it must report immediately to RBI's Department of Supervision with a restoration plan. Watch the five percent foreign-currency LCR trigger, and treat pledged non-callable FDs as callable.
[1293] Now let us work a complete balance-sheet case for South Bank step by step. Feel free to jot figures down or pause whenever you want.
[1310] Step one, Level one HQLA: South Bank holds one thousand crore cash, two thousand five hundred crore mandatory CRR, six hundred crore excess CRR, and two thousand four hundred crore excess SLR already adjusted for margin haircuts. Drop mandatory CRR completely, and Level one totals one thousand plus six hundred plus two thousand four hundred, or four thousand crore.
[1336] Now add Level two: South Bank also holds two thousand crore of double A minus Level two-A bonds and six hundred crore of A-plus Level two-B bonds. Apply the fifteen percent and fifty percent haircuts, check both caps, and find total eligible HQLA.
[1369] Six thousand crore. Level two-A takes a fifteen percent haircut, so multiply two thousand by zero point eight five to get one thousand seven hundred crore. Level two-B takes a fifty percent haircut, so multiply six hundred by zero point five zero to get three hundred crore. Total Level two is two thousand crore, well inside two-thirds of four thousand, and Level two-B at three hundred is well inside fifteen percent of six thousand, giving six thousand crore total HQLA.
[1402] Step two, thirty-day gross outflows under the first of April, twenty twenty-six rules. First, retail: South Bank has forty thousand crore of IMB-enabled stable retail deposits and forty thousand crore of IMB-enabled less stable retail deposits.
[1428] Second, wholesale: ten thousand crore of unsecured deposits from non-financial trusts, plus thirteen thousand crore of maturing unsecured wholesale funding at one hundred percent run-off. What are total gross cash outflows?
[1461] Twenty-five thousand crore. Forty thousand times zero point zero seven five gives three thousand crore; forty thousand times zero point one two five gives five thousand crore; ten thousand times zero point four zero gives four thousand crore; plus thirteen thousand crore wholesale gives twenty-five thousand crore gross outflows.
[1482] Now apply the seventy-five percent inflow cap: South Bank expects nineteen thousand five hundred crore of performing thirty-day inflows. Seventy-five percent of twenty-five thousand crore is twenty-five thousand times zero point seven five, or eighteen thousand seven hundred and fifty crore. Because nineteen thousand five hundred exceeds that cap, cap inflows at eighteen thousand seven hundred and fifty crore. Subtracting eighteen thousand seven hundred and fifty from twenty-five thousand leaves six thousand two hundred and fifty crore of net cash outflows.
[1517] Step three: with six thousand crore of eligible HQLA and six thousand two hundred and fifty crore of net cash outflows, compute South Bank's LCR percentage and its rupee shortfall to reach one hundred percent.
[1543] Divide six thousand by six thousand two hundred and fifty and multiply by one hundred to get ninety-six percent LCR. Subtracting six thousand from six thousand two hundred and fifty gives a two hundred and fifty crore HQLA shortfall, or four percentage points below the one hundred percent floor.
## Chapter 4 · Breach Procedure, Stress Use & Traps (13:00 – 15:00)
[1562] Now a past-exam round of seven questions with fresh numbers and mixed formats. Question one, without options: a bank holds nine hundred crore of HQLA against thirty-day net cash outflows of seven hundred and fifty crore. What is its LCR, and does it pass the floor?
[1591] One hundred and twenty percent, calculated as nine hundred divided by seven hundred and fifty times one hundred, so it comfortably passes the one hundred percent floor.
[1601] Question two, three statements on Basel Three LCR. Statement one: the stress horizon is thirty calendar days. Statement two: it blends bank-specific and market-wide shocks. Statement three: mandatory CRR counts as Level one HQLA. Which statements are correct?
[1630] One and two only. Statement three is false because only excess CRR enters Level one.
[1637] Question three, spot the false statement about FALLCR. Option A, it can be used only after all other HQLA including the MSF share; Option B, it can be availed for up to ninety days; Option C, it is priced at the LAF repo rate plus one hundred basis points; Option D, its ceiling is sixteen percent of NDTL. Which option is not true?
[1677] Option C is not true. FALLCR is priced at the LAF repo rate plus two hundred basis points, not one hundred.
[1686] Question four, without options: up to what aggregate funding amount is a non-financial Small Business Customer treated under retail deposit run-off rates?
[1701] Seven point five crore rupees.
[1703] Question five is a small case. A bank holds three thousand two hundred crore of Level one assets, one thousand two hundred crore of Level two-A bonds, and four hundred crore of Level two-B bonds, all before haircuts. Its thirty-day net cash outflows are four thousand crore. What is its LCR? Take your calculator, and pause the video if you need longer.
[1744] One hundred and ten point five percent. Level two-A after its fifteen percent haircut is one thousand two hundred times zero point eight five, or one thousand and twenty crore; Level two-B after its fifty percent haircut is two hundred crore. Adding three thousand two hundred gives four thousand four hundred and twenty crore of eligible HQLA, well within both caps. Dividing four thousand four hundred and twenty by four thousand times one hundred gives one hundred and ten point five percent.
[1773] Question six, April twenty twenty-six run-off check: a bank holds five hundred crore of IMB-enabled less stable retail deposits and three hundred crore of unsecured deposits from a non-financial partnership firm. What is the combined thirty-day cash outflow?
[1806] One hundred and eighty-two point five crore. Five hundred times zero point one two five gives sixty-two point five crore, plus three hundred times zero point four zero gives one hundred and twenty crore, totalling one hundred and eighty-two point five crore.
[1824] Question seven: a bank with eighty thousand crore in total liabilities holds four thousand four hundred crore in Euro-denominated liabilities. Must it monitor a separate Euro LCR, and what is the threshold?
[1848] Yes. Four thousand four hundred divided by eighty thousand times one hundred is five point five percent, which crosses the five percent significant-currency threshold.
[1859] One last look, from memory. The formula first: how many days, what floor, and which cap on inflows?
## Practice, Map Recap & Homework (15:00 – 16:30)
[1875] Thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows. Then the tiers and the new run-offs?
[1892] Only excess CRR plus eighteen percent SLR carve-out enter Level one, haircuts run zero, fifteen, fifty, Level two caps at forty and Level two-B at fifteen. April twenty twenty-six moves digital retail to seven point five and twelve point five and cuts non-financial entities to forty percent. And if the ratio breaks?
[1919] Spend HQLA in stress but report immediately to RBI's Department of Supervision with a restoration plan. Track any foreign currency at five percent of total liabilities, and treat pledged non-callable FDs as callable.
[1934] Next class finishes liquidity and Module B with the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the Basel Three liquidity returns.
[1944] One table to write out before we meet again: the April twenty twenty-six run-offs, and under it both Level two HQLA caps.
[1953] Check the seventy-five percent inflow cap before you divide, every single time. Let the run-off table sink in. Only one regular class is left in this module.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
