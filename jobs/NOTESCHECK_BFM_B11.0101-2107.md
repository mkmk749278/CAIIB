# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B11 · 2027-01-01 21:07 IST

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
 "id": "B11",
 "title": "SMA, EWS, Large Exposures & Loan Review",
 "line": "Tag EWS and SMA, cap large exposures, and run LRM.",
 "video": "AYfIWm5iXbA",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Credit Risk Controls", "arms": [ [ "Pre-sanction", [ "Independent appraisal only", "LEI mandatory at ₹5 cr+", "Target-free CRMD on grid" ] ], [ "EWS & SMA", [ "Stock statement ≤ 3 months", "RFA ₹3 cr+ CRILC in 7 days", "CC/OD has no SMA-0 bucket" ] ], [ "Portfolio & LEF", [ "Tier 1: 20% single, 25% group", "Large exposure = 10%+ Tier 1", "Watch macro correlation" ] ], [ "Loan Review", [ "Early weakness detection", "30 to 40% portfolio yearly", "Reports direct to Board" ] ] ] }
    }
   ]
  },
  {
   "t": "Pre-sanction credit controls",
   "at": 122,
   "b": [
    { "p": "RBI’s 2025 Credit Risk Management Directions (updated 1 Oct 2026) enforce independent appraisal: never rely on borrower consultants. Infrastructure loans need delay/cost sensitivity tests and genuine equity."
    },
    { "head": [ "Control", "Rule" ], "row": [ [ "LEI (20-digit)", "Mandatory for non-individuals at ₹5 crore+ (no new/renew/enhance)" ], [ "Approval Grid", "3 to 4 officers above threshold; escalates with size or weak rating" ], [ "CRMD member", "Credit Risk Management Dept officer with zero volume/profit targets" ], [ "Grid voting", "Majority agreement required; dissent placed on record" ] ]
    }
   ]
  },
  {
   "t": "Rating reviews & risk pricing",
   "at": 260,
   "b": [
    { "p": "Review internal credit ratings quarterly or half-yearly, delinked from loan renewal (shorter for weak accounts). Keep rating assignment and approval separate."
    },
    { "p": "Risk-based pricing and Risk-Adjusted Return on Capital (RAROC) price loans from expected loss, required capital return, margin, rating, tenor, collateral, and guarantees."
    },
    { "trap": "“Internal ratings refresh only at annual renewal, and operating income is a risk-based pricing input.” Wrong on both: ratings are delinked from renewal, and operating income is not a pricing factor."
    }
   ]
  },
  {
   "t": "Working capital & CA rules",
   "at": 408,
   "b": [
    { "head": [ "Rule", "Threshold & limit" ], "row": [ [ "Stock statement", "Not older than 3 months for drawing power (4 months = irregular)" ], [ "Limit review", "Within 3 months of due date; unreviewed 180 days = NPA" ], [ "Current account", "At ₹10 crore+ exposure, only ≥10% share banks run CA/OD" ], [ "Non-eligible bank", "Collection account only; remit funds within 2 working days" ], [ "WC loan share", "At ₹150 crore+ fund-based limits, ≥60% as loan component" ] ]
    }
   ]
  },
  {
   "t": "EWS & Red Flagged Accounts",
   "at": 477,
   "b": [
    { "p": "Under RBI’s July 2026 Fraud Risk Management Directions, the Board’s Risk Management Committee oversees Early Warning Signals (EWS) and approves alert indicators."
    },
    { "head": [ "Stage", "Timeline & threshold" ], "row": [ [ "EWS alert review", "Examine preferably within 30 days" ], [ "Red Flagged Account", "Tag any account on fraud suspicion regardless of loan size" ], [ "CRILC RFA report", "Exposure ₹3 crore+: report on CRILC within 7 days" ], [ "Fraud decision", "Confirm fraud or lift RFA flag ordinarily within 180 days" ] ]
    }
   ]
  },
  {
   "t": "SMA buckets & CRILC lines",
   "at": 529,
   "b": [
    { "head": [ "Bucket", "Term loan overdue", "Cash credit / OD over limit" ], "row": [ [ "SMA-0", "1 to 30 days", "None (CC/OD skips SMA-0)" ], [ "SMA-1", "31 to 60 days", "More than 30 to 60 days" ], [ "SMA-2", "61 to 90 days", "61 to 90 days" ] ]
    },
    { "p": "At ₹5 crore+: report SMA monthly and defaults every Friday on CRILC. Default starts a 30-day Review Period and Inter-Creditor Agreement (75% value, 60% number); ₹1,500 cr+ plan in 180 days. (Expected Credit Loss rules apply 1 Apr 2027.)"
    },
    { "trap": "“A cash credit account 20 days over drawing power is SMA-0.” Wrong. CC/OD has no SMA-0."
    }
   ]
  },
  {
   "t": "Portfolio caps & correlation",
   "at": 726,
   "b": [
    { "p": "CRMD tracks rating migration every quarter or half-year to spot quiet book erosion before NPA."
    },
    { "head": [ "Portfolio cap / tool", "Limit or role" ], "row": [ [ "REITs exposure", "Max 10% of eligible capital" ], [ "Capital market cap", "Max 40% of eligible capital (direct investment max 20%)" ], [ "Macro correlation", "Steel and cement with separate promoters still share capex risk" ], [ "Credit VaR & active", "99% 1-year VaR; loan sales, securitisation, credit derivatives" ] ]
    }
   ]
  },
  {
   "t": "Large Exposures Framework",
   "at": 791,
   "b": [
    { "p": "Under RBI’s 2025 Concentration Risk Management Directions, Large Exposures Framework (LEF) limits are measured strictly on Tier 1 capital."
    },
    { "head": [ "Category", "Tier 1 capital limit" ], "row": [ [ "Large Exposure", "10% or more of Tier 1" ], [ "Single counterparty", "20% (Board exceptional +5% = 25%)" ], [ "Connected group", "25% (>50% voting control or economic interdependence)" ] ]
    },
    { "trap": "“Single limit is 15% and group limit is 40% of total capital funds.” Wrong. Replaced in April 2019; always use 20% and 25% of Tier 1 only."
    }
   ]
  },
  {
   "t": "LEF exemptions & NBFC caps",
   "at": 884,
   "b": [
    { "sides": [ [ "Outside LEF", "Exempt exposures", "GoI, States, RBI, full GoI guarantees, intraday interbank, food credit, NABARD/SIDBI shortfall deposits." ], [ "Inside LEF", "NBFC caps", "Single NBFC: 20% of Tier 1. Gold-loan NBFC: 7.5% of capital funds (older rule)." ] ]
    },
    { "key": "Full GoI guarantee (principal + interest) sits outside the LEF cap."
    }
   ]
  },
  {
   "t": "Case: Alpha Steel & Beta Power",
   "at": 1094,
   "b": [
    { "p": "Equity ₹4,200 cr, reserves ₹2,800 cr, Tier 2 ₹2,500 cr. Alpha (₹1,100 cr + ₹450 cr guarantee) owns 60% of Beta (₹300 cr)."
    },
    { "calc": { "t": "Tier 1 base (ignore Tier 2)", "keys": [ "4200", "+", "2800", "=" ], "a": "₹7,000 crore" }
    },
    { "calc": { "t": "Normal 20% single cap", "keys": [ "7000", "×", "0.2", "=" ], "a": "₹1,400 crore", "note": "Alpha ₹1,550 cr needs Board nod (inside 25% = ₹1,750 cr)." }
    },
    { "calc": { "t": "Group breach over ₹1,750 cr", "keys": [ "1550", "+", "300", "-", "1750", "=" ], "a": "₹100 crore", "note": "₹1,850 cr = 26.43%; Beta ₹300 cr < ₹700 cr 10% LE." }
    }
   ]
  },
  {
   "t": "Loan Review Mechanism (LRM)",
   "at": 1302,
   "b": [
    { "key": "Primary objective: early detection of weakness and deterioration in loan accounts."
    },
    { "head": [ "LRM rule", "Requirement" ], "row": [ [ "Independence", "No sanctioning role; report directly to Board or Board Committee" ], [ "Annual coverage", "At least 30 to 40% of total book (all above cut-off + group + 5 to 10% small/retail sample)" ], [ "Fresh high-value", "Review in 3 to 6 months of sanction (3 months for large accounts)" ], [ "Ongoing cycle", "High-risk: 3 months; average: 6 months; low-risk: 1 year" ], [ "Where conducted", "On-site at sanctioning branch; no borrower factory visit needed" ] ]
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1516,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. A ₹2 crore account shows EWS fraud signs. Can it be red-flagged, and must it go on CRILC?", "2. Tier 1 is ₹6,500 crore and Tier 2 is ₹1,500 crore. What is the normal single LEF limit?", "3. A term loan instalment is 40 days overdue. Which SMA bucket?", "4. Total book is ₹12,000 crore (₹3,000 crore smaller loans). Minimum 5% LRM random sample?", "5. A cash credit account is 45 days over drawing power. Which SMA bucket?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1516,
   "b": [
    { "ask": [ "1. Red-flag yes; CRILC no. Any size can be RFA, but CRILC RFA reporting starts at ₹3 crore.", "2. ₹1,300 crore (6,500 × 0.20). LEF uses 20% of Tier 1 only, ignoring Tier 2.", "3. SMA-1. Term loans 31 to 60 days overdue sit in SMA-1.", "4. ₹150 crore (3,000 × 0.05). The 5 to 10% sample applies to smaller loans below cut-off.", "5. SMA-1. Cash credit skips SMA-0 and enters SMA-1 after 30 days." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1770,
   "b": [
    { "gaps": [ [ "₹3 cr, ₹5 cr, ₹10 cr?", "RFA; LEI/CRILC SMA; CA rule" ], [ "Max stock statement age?", "3 months (unreviewed 180d = NPA)" ], [ "EWS & RFA timelines?", "EWS ≤ 30d; RFA CRILC in 7d" ], [ "CC/OD SMA-0 bucket?", "None; SMA-1 after 30 days" ], [ "LEF single & group caps?", "20% (25% Board) & 25% Tier 1" ], [ "Large Exposure line?", "10%+ of Tier 1 capital" ], [ "Gold-loan NBFC cap?", "7.5% capital funds (NBFC 20% T1)" ], [ "LRM primary objective?", "Early detection of account weakness" ], [ "LRM coverage & report?", "30 to 40% yearly; direct to Board" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Last class we measured credit risk. Tonight we open the branch loan files to see how a bank controls it before and after disbursement.
[10] First, the Altman Zed-score from last class. The five ratios were zero point zero five, zero point one zero, zero point zero five, zero point five zero and zero point nine zero. Multiply each by its weight and add them up. What total do you get?
[34] The five products are zero point zero six, zero point one four, zero point one six five, zero point three, and zero point nine, and together they make one point five six five.
[47] Because one point five six five sits below one point eight one, that borrower lands squarely in the Distress Zone.
[54] One quick warm-up from last class: does bank capital cover Expected Loss, or Unexpected Loss?
[65] Unexpected Loss, while Expected Loss sits in loan pricing and provisions.
[70] Tonight's rules are daily branch bread and butter, and exam favourites too: Special Mention Account buckets, Large Exposure limits, and Loan Review Mechanism.
[81] Tonight we follow one loan file, spot early stress before default, guard the whole portfolio, and end with a review by someone who never sold the loan.
## Opening
[91] Picture a credit reviewer opening Tirupur Textiles' forty-crore loan file six months after sanction.
[98] Three warning lights flash immediately: stock statements are four months old, temporary overdrafts keep repeating, and operating margins have slipped.
[108] The borrower has not crossed the ninety-day overdue mark yet. Should the branch wait for the formal ninety-day NPA tag, or intervene well before default?
## Chapter 1 · Transaction-level credit risk policies
[122] Hold that file in mind; we will come back to Tirupur Textiles right after we lock in the pre-sanction controls. Credit risk control begins at the transaction level, before a single rupee leaves the bank.
[134] Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow the two thousand two Guidance Note on Credit Risk Management.
[147] Rule one is independent, objective credit appraisal: a bank cannot lean on appraisal reports prepared by outside consultants, especially the borrower's own in-house consultants.
[160] For infrastructure projects, banks must run sensitivity tests for time delays and cost overruns, and confirm promoter equity is genuine rather than parent debt disguised as project equity.
[172] Loan policies must also require Credit Information Reports from credit bureaus and a twenty-digit Legal Entity Identifier, LEI, for non-individual borrowers.
[184] At what aggregate banking exposure does that twenty-digit LEI become mandatory for non-individual borrowers: one crore, or five crore?
[198] Five crore and above. Without a valid LEI, a bank cannot sanction new limits, renew existing limits, or grant enhancements.
[208] The Board-approved Loan Policy sets prudential benchmarks too: ratios like debt-to-equity and debt service coverage, plus exposure, industry, and maturity ceilings.
[219] A deviation from policy is allowed only where the Loan Policy explicitly permits it and the designated higher authority approves it.
[227] Above a specified loan threshold, no single officer sanctions alone: an Approval Grid or Committee of at least three or four officers decides, with approval authority escalating as loan size or risk rating worsens.
[242] That Approval Grid must invariably include one officer from the Credit Risk Management Department, CRMD, carrying zero volume and zero profit targets.
[252] A proposal cannot pass without majority agreement on creditworthiness, and any dissenting view must be placed on record.
[260] Watch a common branch misconception: people assume internal credit ratings are updated only when a loan comes up for annual renewal.
[268] Under RBI norms, internal credit ratings must be reviewed quarterly or at least half-yearly, and invariably delinked from regular loan renewal, with shorter cycles for weaker borrowers.
[280] Remember also that assigning a rating and approving it must stay segregated, and loan pricing follows the rating through risk-based pricing and RAROC, risk-adjusted return on capital.
[292] Risk-based pricing builds the interest rate from expected loss probability, the bank's required return on capital, and its margin, factoring in rating, tenor, collateral, and guarantees.
[304] If an A-rated company and a B-rated company both borrow ten crore, the B-rated borrower pays a higher spread so the bank never underprices risk just to win market share.
[316] A December twenty twenty-three exam question listed pricing inputs and slipped in operating income as a decoy: operating income is not a risk-based pricing factor.
[326] Test yourself on three single-loan rules. One: can a bank rely on a credit appraisal written by the borrower's outside consultant?
[339] No, appraisal must be independent. Two: at what aggregate exposure is a twenty-digit LEI mandatory for non-individual borrowers?
[352] Five crore and above. Three: can the CRMD officer sitting on an Approval Grid carry a branch loan-growth target?
[365] No, that CRMD officer must have zero volume and zero profit targets.
[370] Before the money goes out, then: appraise independently, require a twenty-digit LEI at five crore and above, seat a target-free CRMD officer on the Approval Grid, and review internal ratings quarterly or half-yearly delinked from renewal.
## Chapter 2 · Post-disbursement monitoring, EWS, and SMA
[387] Now step past disbursement into post-sanction monitoring. Quick check first: can a branch renew a six-crore corporate limit without a valid LEI?
[401] No, LEI is mandatory from five crore upward. Now return to Tirupur Textiles' file.
[408] Waiting for the ninety-day NPA tag means acting after the damage is done; real credit control lives in active post-disbursement monitoring, including industry studies, site visits, and at least quarterly management reviews of weak accounts.
[423] Start with working-capital discipline: drawing power must be calculated from current stock statements not older than three months.
[431] Any outstanding based on a four-month-old stock statement, like Tirupur Textiles, is already deemed irregular.
[438] Regular and ad-hoc credit limits must be reviewed within three months of their due date; if a limit stays unreviewed for one hundred and eighty days, the account turns NPA.
[449] Check current-account discipline too: where total banking-system exposure is ten crore or more, only banks holding at least a ten percent share may run current or overdraft accounts, while non-eligible banks may keep only collection accounts that remit funds within two working days.
[466] And on the working-capital side, once fund-based limits reach one hundred and fifty crore or more, at least sixty percent must be drawn as a working capital loan component.
[477] Next come Early Warning Signals, EWS. Under RBI's July twenty twenty-six Fraud Risk Management Directions, the Board's Risk Management Committee oversees the EWS framework and approves the alert indicators.
[491] Every EWS alert must be examined within a turnaround time of preferably thirty days or less.
[498] If EWS triggers raise fraud suspicion, the bank tags the account as a Red Flagged Account, RFA. Any account can be red-flagged regardless of its loan size.
[509] However, if aggregate fund and non-fund exposure is three crore or more, the bank must report the RFA on CRILC, RBI's Central Repository of Information on Large Credits, within seven days, and ordinarily finish deciding fraud or lifting the flag within one hundred and eighty days.
[529] Alongside EWS sits Special Mention Account, SMA, classification, tagged immediately on default at day-end to catch incipient stress early.
[540] For term loans and non-revolving facilities, SMA-zero covers one to thirty days overdue, SMA-one covers thirty-one to sixty days, and SMA-two covers sixty-one to ninety days.
[553] Watch the revolving-credit trap that trips up even seasoned officers: does a cash credit or overdraft account have an SMA-zero bucket?
[566] No. Cash credit and overdraft accounts skip SMA-zero completely and start at SMA-one after staying continuously over limit or drawing power for more than thirty days up to sixty days, followed by SMA-two from sixty-one to ninety days.
[583] For borrowers with aggregate exposure of five crore and above, banks report SMA status monthly and defaults weekly every Friday to CRILC.
[593] Once default occurs, a thirty-day Review Period begins: lenders sign an Inter-Creditor Agreement, a joint resolution pact backed by seventy-five percent of lenders by value and sixty percent by number, and for large accounts of one thousand five hundred crore and above, the Resolution Plan must be implemented within one hundred and eighty days.
[614] Keep three rupee thresholds cleanly separated on exam day: three crore triggers seven-day CRILC reporting for Red Flagged Accounts; five crore, sometimes written as fifty million, triggers mandatory LEI and monthly or Friday CRILC SMA reporting; and ten crore triggers the ten-percent-share current-account rule.
[636] And lock in the revolving-credit rule: cash credit and overdraft accounts never have an SMA-zero bucket.
[643] One regulatory timeline note: RBI's Expected Credit Loss Directions issued in April twenty twenty-six replace the twenty twenty-five asset-classification rules from first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming.
[660] Picture three quick files on your branch desk. First, a borrower brings in a four-month-old stock statement. What is the maximum age allowed for drawing power?
[674] Three months. Second, your branch red-flags a four-crore account for fraud suspicion. Within how many days must it go on CRILC?
[687] Seven days. Third, a cash credit account stays over drawing power for twenty days straight. Which SMA bucket is it in?
[699] None, because cash credit has no SMA-zero bucket; SMA-one begins only after thirty days.
[707] After the money goes out: stock statements stay within three months, EWS alerts get examined within thirty days, RFAs at three crore go to CRILC within seven days, monthly CRILC reporting starts at five crore, and revolving cash credit has no SMA-zero.
## Chapter 3 · Portfolio-level control, concentration, and active management
[726] Now zoom out from one loan file to the entire credit portfolio. One fast threshold check: does monthly CRILC SMA reporting start at three crore, or five crore?
[742] Five crore, while three crore is the RFA reporting line. Now look at the whole loan book.
[749] Counting NPAs at year-end tells you what already broke; true portfolio control starts with rating migration.
[755] CRMD tracks upward and downward rating migration across internal grades every quarter or half-year to spot quiet portfolio erosion well before accounts turn bad.
[767] Next come portfolio ceilings: caps on aggregate exposure in lower rating grades, industry and sector limits, and sub-limits on unsecured consumer credit.
[778] Banks also cap exposure to REITs, Real Estate Investment Trusts, at ten percent of eligible capital, and hold aggregate Capital Market Exposure within forty percent of eligible capital, with direct investment capped at twenty percent.
[791] Under RBI's twenty twenty-five Concentration Risk Management Directions, the Large Exposures Framework, LEF, caps single and connected-group borrowers strictly against Tier One capital.
[804] Any exposure at ten percent or more of Tier One capital is defined as a Large Exposure. What is the normal ceiling for a single counterparty?
[817] Twenty percent of Tier One capital, though the Board may allow an extra five percent in exceptional circumstances, taking it to twenty-five percent.
[825] For a group of connected counterparties, linked by more than fifty percent voting control or economic interdependence such as half or more of receipts or spending, the ceiling is twenty-five percent of Tier One capital.
[838] Ignore older textbooks quoting fifteen percent single and forty percent group limits of total capital funds: RBI replaced those old exposure norms in April twenty nineteen.
[850] Examiners still plant fifteen percent, forty percent, or total capital funds as distractors; always anchor current LEF ceilings at twenty and twenty-five percent of Tier One capital only.
[862] Try a quick mental figure: a bank has Tier One capital of eight thousand crore. What is its normal twenty percent single-borrower limit?
[876] One thousand six hundred crore, with exceptional Board approval able to stretch it up to twenty-five percent, or two thousand crore.
[884] Does the limit apply to everybody? Think of the biggest borrower in the country, the Government of India. If the twenty percent ceiling applied there, no bank could keep its SLR bonds. So exposures to the Government of India, the State Governments and the RBI stay outside. So do loans that the Government of India fully guarantees.
[905] Money that banks lend each other within the day is outside too, and so are food credit and the deposits kept with NABARD or SIDBI for a priority sector shortfall.
[916] And a finance company, an NBFC? It is inside, and RBI holds one company to twenty percent of Tier One capital. A gold loan company is much tighter, seven point five percent. That is a separate, older rule, so it is still written on capital funds.
[934] Check yourself. One company borrows with a full guarantee of the Government of India. Does it eat into the bank's large exposure limit?
[947] Outside. Principal and interest are both guaranteed, so for this limit the bank is looking at the Government, not at the company.
[956] Now watch a subtle diversification trap: suppose a bank lends to one steel company and one cement company owned by completely different promoters.
[966] On paper that looks diversified, yet if both depend heavily on government infrastructure spending, a budget slowdown hits both at once. That shared sensitivity is portfolio correlation.
[979] Banks also run macro-economic stress tests to uncover hidden correlation, and use Credit VaR, typically at ninety-nine percent confidence over one year, to estimate extreme unexpected losses in a bad year beyond normal Expected Loss.
[996] Rather than holding every loan passively to maturity, banks also practise active credit portfolio management by selling, securitising, or hedging loans.
[1010] Three forces drive active management: top corporate borrowers raise money directly in bond markets, concentrations build up inside banks, and thinner margins demand sharper capital use.
[1023] The main active tools are secondary-market loan sales, securitisation, and credit derivatives, and we will open securitisation and credit derivatives in our next class.
[1034] Before we run a Large Exposures case, confirm two quick numbers. First, are LEF ceilings measured on Tier One capital, or total capital?
[1047] Tier One capital. And what is the normal ceiling for a connected group of borrowers?
[1056] Twenty-five percent of Tier One capital. One last concept check: does lending to two different industries with different promoters guarantee zero correlation?
[1070] No, shared macro drivers like government capex or interest rates can pull both down together.
[1076] For the whole book: track rating migration, and watch for shared macro correlation. Cap single counterparties at twenty percent and connected groups at twenty-five percent of Tier One capital, never old fifteen or forty percent of capital funds.
[1094] Now work a four-step Large Exposures branch case where you derive every number step by step. Take a bank with paid-up equity capital of four thousand two hundred crore, statutory and free reserves of two thousand eight hundred crore, and Tier Two capital of two thousand five hundred crore.
[1112] The bank lends to Alpha Steel Limited and to Beta Power Limited, in which Alpha Steel holds a sixty percent controlling stake. We will bring in each borrower's exposure at the step you need it.
[1124] Step one: derive the bank's Tier One capital base for Large Exposures limits from paid-up equity four thousand two hundred crore, free reserves two thousand eight hundred crore, and Tier Two two thousand five hundred crore.
[1147] Four thousand two hundred plus two thousand eight hundred equals seven thousand crore of Tier One capital; ignore the two thousand five hundred crore of Tier Two capital completely.
[1157] Step two: Alpha Steel has a one thousand one hundred crore term loan plus four hundred and fifty crore of guarantee exposure after conversion factors. Find Alpha Steel's total exposure and compare it with the normal twenty percent limit on seven thousand crore Tier One.
[1190] Alpha Steel's total exposure is one thousand one hundred plus four hundred and fifty, or one thousand five hundred and fifty crore. Twenty percent of seven thousand is one thousand four hundred crore, so Alpha Steel sits one hundred and fifty crore above the normal limit, needing exceptional Board approval while staying inside the twenty-five percent maximum of one thousand seven hundred and fifty crore.
[1215] Step three: because Alpha Steel owns sixty percent of Beta Power, they form a connected group. Beta Power has a three hundred crore loan. Add it to Alpha Steel's one thousand five hundred and fifty crore and find by how many crore the group breaches the one thousand seven hundred and fifty crore ceiling.
[1244] One thousand five hundred and fifty plus three hundred equals one thousand eight hundred and fifty crore, which breaches the one thousand seven hundred and fifty crore ceiling by one hundred crore. On a calculator, one thousand eight hundred and fifty divided by seven thousand works out to twenty-six point four three percent of Tier One capital.
[1264] Step four: what is the ten percent Large Exposure threshold on seven thousand crore Tier One, and is Beta Power's three hundred crore loan a standalone Large Exposure?
[1286] Ten percent of seven thousand is seven hundred crore. Beta Power's three hundred crore loan is below seven hundred crore, so it is not a standalone Large Exposure, yet combining it with Alpha Steel pushes the connected group one hundred crore over the cap.
## Chapter 4 · Loan Review Mechanism (LRM)
[1302] Now turn to the final safeguard: who audits whether all these transaction and portfolio rules actually happened on the ground? First, one quick echo: above what share of Tier One capital is an exposure called a Large Exposure?
[1321] Ten percent of Tier One capital. Now meet the independent audit arm on the loan book.
[1326] It is the Loan Review Mechanism, LRM, also called Credit Audit: an independent health check across the bank's loan portfolio.
[1336] LRM serves five core objectives: catch early signs of weakness in loan accounts, maintain rating integrity, check adequacy of loan-loss provisions, check compliance with policy and regulations, and keep top management briefed.
[1352] Past papers also ask directly for the primary objective of the Loan Review Mechanism.
[1357] When asked for the main objective of LRM, pick early detection of weakness and deterioration in loan accounts, rather than routine sanction checking or factory inspections.
[1368] Do not fall for two common myths: LRM does not stop at checking the sanction note, and a sanctioning officer can never review their own file.
[1378] Loan Review Officers must have strong credit, legal, and policy expertise, stay completely independent of credit sanction and administration, and report their findings directly to the Board or a Board Committee.
[1391] They operate under a Board-approved Loan Review Policy, which the Board reviews every year.
[1397] Their scope covers both sanction and post-sanction follow-up: documentation, covenant compliance, and whether the branch's internal credit rating was accurate.
[1407] In terms of annual coverage, at least thirty to forty percent of the total loan portfolio must be subjected to LRM every year.
[1415] That coverage includes all accounts above a cut-off limit, their group and associate accounts, plus a five to ten percent random sample of smaller loans including retail.
[1427] Fresh and renewed high-value loans are reviewed within three to six months of sanction, usually within three months for large accounts, and ongoing frequency then follows risk.
[1438] In RBI's illustration, high-risk accounts are reviewed every three months, average-risk accounts every six months, and low-risk accounts once a year.
[1448] Note one practical detail credit auditors appreciate: LRM is carried out on-site at the sanctioning branch, without requiring visits to the borrower's factory or office.
[1459] Check LRM before our final practice round. To whom do Loan Review Officers report their findings directly?
[1471] Directly to the Board or a Board Committee. What minimum share of the loan portfolio must LRM cover each year?
[1483] At least thirty to forty percent. And in RBI's illustration, how often does a high-risk account get reviewed?
[1494] Every three months.
[1496] That rounds out the fourth layer: Loan Review Mechanism runs independently of sanction, reports directly to the Board or a Board Committee, covers at least thirty to forty percent of the portfolio yearly with a five to ten percent sample of smaller loans, and audits on-site at the branch without factory visits.
[1516] Now seven fresh questions across tonight's rules, mixed the way the paper mixes them.
[1522] Question one: an account with a total exposure of two crore throws up EWS fraud signals. Can the bank red-flag it, and must it report it on CRILC?
[1539] Yes, any account can be red-flagged regardless of size, yet no CRILC RFA return is required because CRILC RFA reporting starts at three crore.
[1551] Question two, three brief statements. One: internal credit ratings are reviewed quarterly or half-yearly, delinked from renewal. Two: a bank may rely on the borrower's outside consultant for appraisal. Three: the CRMD officer on an Approval Grid carries zero volume targets. Which statements are right?
[1584] Statements one and three only: appraisal must be independent of borrower consultants, while rating reviews stay delinked from renewal and CRMD carries no business targets.
[1597] Question three, no options: a bank has Tier One capital of six thousand five hundred crore and Tier Two capital of one thousand five hundred crore. What is its normal single-counterparty Large Exposure limit in crore?
[1621] One thousand three hundred crore: twenty percent of six thousand five hundred crore Tier One capital, ignoring Tier Two completely.
[1629] Question four: a term loan's instalment is forty days overdue. Which SMA bucket does it fall into?
[1640] SMA-one, the thirty-one to sixty day bucket.
[1643] Question five: what is the primary objective of a Loan Review Mechanism, and what minimum share of the portfolio must it cover yearly?
[1658] Early detection of weakness and deterioration in loan accounts, covering at least thirty to forty percent of the portfolio each year.
[1665] Question six, no options: a bank has twelve thousand crore in total advances, with nine thousand crore above the LRM cut-off limit and three thousand crore in smaller loans. Under the five to ten percent random-sample rule, what is the minimum value of smaller loans to sample?
[1693] One hundred and fifty crore, which is five percent of the three thousand crore in smaller loans; the nine thousand crore above cut-off is already reviewed in full.
[1703] Question seven, spot the one false statement among three. One: RFAs of three crore and above go on CRILC within seven days. Two: monthly CRILC SMA reporting starts at three crore. Three: an unreviewed credit limit turns NPA after one hundred and eighty days. Which statement is false?
[1737] Statement two is false: monthly CRILC SMA reporting and mandatory LEI start at five crore, whereas three crore is the RFA reporting threshold.
## Close
[1747] One final tie-breaker before we close: a cash credit account stays continuously over drawing power for forty-five days. Which SMA bucket is it in?
[1760] SMA-one, since cash credit skips SMA-zero and enters SMA-one after thirty days.
[1770] The file has four parts now, and the map is empty. Which part comes first, and what is in it?
[1782] At sanction, appraise independently, enforce LEI from five crore, seat a target-free CRMD officer on the Approval Grid, and delink rating reviews from renewal.
[1793] After disbursement, keep stock statements within three months, examine EWS within thirty days, report RFAs at three crore in seven days and SMA at five crore on CRILC, and remember cash credit has no SMA-zero.
[1811] Across the portfolio, watch rating migration and macro correlation while holding single borrowers to twenty percent and connected groups to twenty-five percent of Tier One capital.
[1822] And behind it all, let an independent Loan Review Mechanism audit thirty to forty percent of the book every year and report straight to the Board.
[1831] You can now follow one loan file from sanction to review, tag EWS and SMA accurately, work out Large Exposures limits, and outline an LRM cycle.
[1842] One question stays open until next class. A bank has Tier One capital of ten thousand crore, and one single borrower owes two thousand one hundred crore. Is that inside the normal limit, and if not, what allows it?
[1856] Next class we learn how banks pass credit risk on, through collateral, securitisation, and credit derivatives, and what residual risk still stays on the books.
[1867] That was credit risk control, from one branch file to the whole portfolio. Close the file for now. Next class, we hand some of that risk to others.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
