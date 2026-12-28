# STUDENT2_BFM_B_9: the whole subject as a student · B11 to B11b

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT2_BFM_B_9.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 9 of 12 of Module B. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Bank Financial Management (BFM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```

## The classes

### Class B11: Credit risk controlled: from one loan to the whole book

**Warm-up**
N001: Last class we measured credit risk on paper; tonight we walk into the branch file room to see how a bank actually controls it before and after disbursement.
N002: First, the Altman Zed-score from last class. The five ratios were zero point zero five, zero point one zero, zero point zero five, zero point five zero and zero point nine zero. Multiply each by its weight and add them up. What total do you get?
(pause 6 seconds)
N002a: The five products are zero point zero six, zero point one four, zero point one six five, zero point three, and zero point nine, and together they make one point five six five.
N004: Because one point five six five sits below one point eight one, that borrower lands squarely in the Distress Zone.
N005: One quick warm-up from last class: does bank capital cover Expected Loss, or Unexpected Loss?
(pause 4 seconds)
N006: Unexpected Loss, while Expected Loss sits in loan pricing and provisions.
N007: Tonight's rules are daily branch bread and butter, and exam favourites too: Special Mention Account buckets, Large Exposure limits, and Loan Review Mechanism.
N008: By the end of tonight's class you will know how to police a single loan file, spot early stress before default, guard the whole portfolio, and run an independent loan review.

**Opening**
N009: Picture a credit reviewer opening Tirupur Textiles' forty-crore loan file six months after sanction.
N010: Three warning lights flash immediately: stock statements are four months old, temporary overdrafts keep repeating, and operating margins have slipped.
N012: The borrower has not crossed the ninety-day overdue mark yet. Should the branch wait for the formal ninety-day NPA tag, or intervene well before default?
(pause 4 seconds)

**Chapter 1 · Transaction-level credit risk policies**
N013: Hold that file in mind; we will come back to Tirupur Textiles right after we lock in the pre-sanction controls. Credit risk control begins at the transaction level, before a single rupee leaves the bank.
N014: Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow the two thousand two Guidance Note on Credit Risk Management.
N015: Rule one is independent, objective credit appraisal: a bank cannot lean on appraisal reports prepared by outside consultants, especially the borrower's own in-house consultants.
N016: For infrastructure projects, banks must run sensitivity tests for time delays and cost overruns, and confirm promoter equity is genuine rather than parent debt disguised as project equity.
N017: Loan policies must also require Credit Information Reports from credit bureaus and a twenty-digit Legal Entity Identifier, LEI, for non-individual borrowers.
N018: At what aggregate banking exposure does that twenty-digit LEI become mandatory for non-individual borrowers: one crore, or five crore?
(pause 4 seconds)
N019: Five crore and above. Without a valid LEI, a bank cannot sanction new limits, renew existing limits, or grant enhancements.
N020: The Board-approved Loan Policy sets prudential benchmarks too: ratios like debt-to-equity and debt service coverage, plus exposure, industry, and maturity ceilings.
N021: A deviation from policy is allowed only where the Loan Policy explicitly permits it and the designated higher authority approves it.
N022: Above a specified loan threshold, no single officer sanctions alone: an Approval Grid or Committee of at least three or four officers decides, with approval authority escalating as loan size or risk rating worsens.
N023: That Approval Grid must invariably include one officer from the Credit Risk Management Department, CRMD, carrying zero volume and zero profit targets.
N024: A proposal cannot pass without majority agreement on creditworthiness, and any dissenting view must be placed on record.
N025: Watch a common branch misconception: people assume internal credit ratings are updated only when a loan comes up for annual renewal.
N026: Under RBI norms, internal credit ratings must be reviewed quarterly or at least half-yearly, and invariably delinked from regular loan renewal, with shorter cycles for weaker borrowers.
N027: Remember also that assigning a rating and approving it must stay segregated, and loan pricing follows the rating through risk-based pricing and RAROC, risk-adjusted return on capital.
[MIND MAP ON SCREEN: node "Credit risk: transaction controls"]
N027a: Risk-based pricing builds the interest rate from expected loss probability, the bank's required return on capital, and its margin, factoring in rating, tenor, collateral, and guarantees.
N027b: If an A-rated company and a B-rated company both borrow ten crore, the B-rated borrower pays a higher spread so the bank never underprices risk just to win market share.
N027d: A December twenty twenty-three exam question listed pricing inputs and slipped in operating income as a decoy: operating income is not a risk-based pricing factor.
N028: Test yourself on three single-loan rules. One: can a bank rely on a credit appraisal written by the borrower's outside consultant?
(pause 4 seconds)
N029: No, appraisal must be independent. Two: at what aggregate exposure is a twenty-digit LEI mandatory for non-individual borrowers?
(pause 4 seconds)
N030: Five crore and above. Three: can the CRMD officer sitting on an Approval Grid carry a branch loan-growth target?
(pause 4 seconds)
N031: No, that CRMD officer must have zero volume and zero profit targets.
N032: Before the money goes out, then: appraise independently, require a twenty-digit LEI at five crore and above, seat a target-free CRMD officer on the Approval Grid, and review internal ratings quarterly or half-yearly delinked from renewal.

**Chapter 2 · Post-disbursement monitoring, EWS, and SMA**
N033: Now step past disbursement into post-sanction monitoring. Quick check first: can a branch renew a six-crore corporate limit without a valid LEI?
(pause 4 seconds)
N034: No, LEI is mandatory from five crore upward. Now return to Tirupur Textiles' file.
N035: Waiting for the ninety-day NPA tag means acting after the damage is done; real credit control lives in active post-disbursement monitoring, including industry studies, site visits, and at least quarterly management reviews of weak accounts.
N036: Start with working-capital discipline: drawing power must be calculated from current stock statements not older than three months.
N037: Any outstanding based on a four-month-old stock statement, like Tirupur Textiles, is already deemed irregular.
N038: Regular and ad-hoc credit limits must be reviewed within three months of their due date; if a limit stays unreviewed for one hundred and eighty days, the account turns NPA.
N039: Check current-account discipline too: where total banking-system exposure is ten crore or more, only banks holding at least a ten percent share may run current or overdraft accounts, while non-eligible banks may keep only collection accounts that remit funds within two working days.
N039a: And on the working-capital side, once fund-based limits reach one hundred and fifty crore or more, at least sixty percent must be drawn as a working capital loan component.
N040: Next come Early Warning Signals, EWS. Under RBI's July twenty twenty-six Fraud Risk Management Directions, the Board's Risk Management Committee oversees the EWS framework and approves the alert indicators.
N041: Every EWS alert must be examined within a turnaround time of preferably thirty days or less.
N042: If EWS triggers raise fraud suspicion, the bank tags the account as a Red Flagged Account, RFA. Any account can be red-flagged regardless of its loan size.
N043: However, if aggregate fund and non-fund exposure is three crore or more, the bank must report the RFA on CRILC, RBI's Central Repository of Information on Large Credits, within seven days, and ordinarily finish deciding fraud or lifting the flag within one hundred and eighty days.
N044: Alongside EWS sits Special Mention Account, SMA, classification, tagged immediately on default at day-end to catch incipient stress early.
N045: For term loans and non-revolving facilities, SMA-zero covers one to thirty days overdue, SMA-one covers thirty-one to sixty days, and SMA-two covers sixty-one to ninety days.
N046: Watch the revolving-credit trap that trips up even seasoned officers: does a cash credit or overdraft account have an SMA-zero bucket?
(pause 4 seconds)
N047: No. Cash credit and overdraft accounts skip SMA-zero completely and start at SMA-one after staying continuously over limit or drawing power for more than thirty days up to sixty days, followed by SMA-two from sixty-one to ninety days.
N048: For borrowers with aggregate exposure of five crore and above, banks report SMA status monthly and defaults weekly every Friday to CRILC.
N048c: Once default occurs, a thirty-day Review Period begins: lenders sign an Inter-Creditor Agreement, a joint resolution pact backed by seventy-five percent of lenders by value and sixty percent by number, and for large accounts of one thousand five hundred crore and above, the Resolution Plan must be implemented within one hundred and eighty days.
N048a: Keep three rupee thresholds cleanly separated on exam day: three crore triggers seven-day CRILC reporting for Red Flagged Accounts; five crore, sometimes written as fifty million, triggers mandatory LEI and monthly or Friday CRILC SMA reporting; and ten crore triggers the ten-percent-share current-account rule.
N048b: And lock in the revolving-credit rule: cash credit and overdraft accounts never have an SMA-zero bucket.
N049: One regulatory timeline note: RBI's Expected Credit Loss Directions issued in April twenty twenty-six replace the twenty twenty-five asset-classification rules from first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming.
[MIND MAP ON SCREEN: node "Credit risk: monitoring & SMA" [F17]]
N050: Picture three quick files on your branch desk. First, a borrower brings in a four-month-old stock statement. What is the maximum age allowed for drawing power?
(pause 4 seconds)
N051: Three months. Second, your branch red-flags a four-crore account for fraud suspicion. Within how many days must it go on CRILC?
(pause 4 seconds)
N052: Seven days. Third, a cash credit account stays over drawing power for twenty days straight. Which SMA bucket is it in?
(pause 4 seconds)
N053: None, because cash credit has no SMA-zero bucket; SMA-one begins only after thirty days.
N054: After the money goes out: stock statements stay within three months, EWS alerts get examined within thirty days, RFAs at three crore go to CRILC within seven days, monthly CRILC reporting starts at five crore, and revolving cash credit has no SMA-zero.

**Chapter 3 · Portfolio-level control, concentration, and active management**
N055: Now zoom out from one loan file to the entire credit portfolio. One fast threshold check: does monthly CRILC SMA reporting start at three crore, or five crore?
(pause 4 seconds)
N056: Five crore, while three crore is the RFA reporting line. Now look at the whole loan book.
N057: Counting NPAs at year-end tells you what already broke; true portfolio control starts with rating migration.
N058: CRMD tracks upward and downward rating migration across internal grades every quarter or half-year to spot quiet portfolio erosion well before accounts turn bad.
N059: Next come portfolio ceilings: caps on aggregate exposure in lower rating grades, industry and sector limits, and sub-limits on unsecured consumer credit.
N059a: Banks also cap exposure to REITs, Real Estate Investment Trusts, at ten percent of eligible capital, and hold aggregate Capital Market Exposure within forty percent of eligible capital, with direct investment capped at twenty percent.
N060: Under RBI's twenty twenty-five Concentration Risk Management Directions, the Large Exposures Framework, LEF, caps single and connected-group borrowers strictly against Tier One capital.
N061: Any exposure at ten percent or more of Tier One capital is defined as a Large Exposure. What is the normal ceiling for a single counterparty?
(pause 4 seconds)
N062: Twenty percent of Tier One capital, though the Board may allow an extra five percent in exceptional circumstances, taking it to twenty-five percent.
N063: For a group of connected counterparties, linked by more than fifty percent voting control or economic interdependence such as half or more of receipts or spending, the ceiling is twenty-five percent of Tier One capital.
N064: Ignore older textbooks quoting fifteen percent single and forty percent group limits of total capital funds: RBI replaced those old exposure norms in April twenty nineteen.
N064a: Examiners still plant fifteen percent, forty percent, or total capital funds as distractors; always anchor current LEF ceilings at twenty and twenty-five percent of Tier One capital only.
N065: Try a quick mental figure: a bank has Tier One capital of eight thousand crore. What is its normal twenty percent single-borrower limit?
(pause 6 seconds)
N066: One thousand six hundred crore, with exceptional Board approval able to stretch it up to twenty-five percent, or two thousand crore.
N066a: Does the limit apply to everybody? Think of the biggest borrower in the country, the Government of India. If the twenty percent ceiling applied there, no bank could keep its SLR bonds. So exposures to the Government of India, the State Governments and the RBI stay outside. So do loans that the Government of India fully guarantees.
N066b: Money that banks lend each other within the day is outside too, and so are food credit and the deposits kept with NABARD or SIDBI for a priority sector shortfall.
N066c: And a finance company, an NBFC? It is inside, and RBI holds one company to twenty percent of Tier One capital. A gold loan company is much tighter, seven point five percent, and that one rule is still written on capital funds.
N066d: Check yourself. One company borrows with a full guarantee of the Government of India. Does it eat into the bank's large exposure limit?
(pause 5 seconds)
N066e: Outside. Principal and interest are both guaranteed, so for this limit the bank is looking at the Government, not at the company.
N067: Now watch a subtle diversification trap: suppose a bank lends to one steel company and one cement company owned by completely different promoters.
N068: On paper that looks diversified, yet if both depend heavily on government infrastructure spending, a budget slowdown hits both at once. That shared sensitivity is portfolio correlation.
N069: Banks also run macro-economic stress tests to uncover hidden correlation, and use Credit VaR, typically at ninety-nine percent confidence over one year, to estimate extreme unexpected losses in a bad year beyond normal Expected Loss.
N070: Rather than holding every loan passively to maturity, banks also practise active credit portfolio management by selling, securitising, or hedging loans.
(pause 3 seconds)
N071: Three forces drive active management: top corporate borrowers raise money directly in bond markets, concentrations build up inside banks, and thinner margins demand sharper capital use.
N072: The main active tools are secondary-market loan sales, securitisation, and credit derivatives, and we will open securitisation and credit derivatives in our next class.
[MIND MAP ON SCREEN: node "Credit risk: portfolio" [F23]]
N073: Before we run a Large Exposures case, confirm two quick numbers. First, are LEF ceilings measured on Tier One capital, or total capital?
(pause 4 seconds)
N074: Tier One capital. And what is the normal ceiling for a connected group of borrowers?
(pause 4 seconds)
N075: Twenty-five percent of Tier One capital. One last concept check: does lending to two different industries with different promoters guarantee zero correlation?
(pause 4 seconds)
N076: No, shared macro drivers like government capex or interest rates can pull both down together.
N077: For the whole book: track rating migration, and watch for shared macro correlation. Cap single counterparties at twenty percent and connected groups at twenty-five percent of Tier One capital, never old fifteen or forty percent of capital funds.
N077a: Now work a four-step Large Exposures branch case where you derive every number step by step. Take a bank with paid-up equity capital of four thousand two hundred crore, statutory and free reserves of two thousand eight hundred crore, and Tier Two capital of two thousand five hundred crore.
N077b: The bank lends to Alpha Steel Limited and to Beta Power Limited, in which Alpha Steel holds a sixty percent controlling stake. We will bring in each borrower's exposure at the step you need it.
N077c: Step one: derive the bank's Tier One capital base for Large Exposures limits from paid-up equity four thousand two hundred crore, free reserves two thousand eight hundred crore, and Tier Two two thousand five hundred crore.
(pause 8 seconds)
N077d: Four thousand two hundred plus two thousand eight hundred equals seven thousand crore of Tier One capital; ignore the two thousand five hundred crore of Tier Two capital completely.
N077e: Step two: Alpha Steel has a one thousand one hundred crore term loan plus four hundred and fifty crore of guarantee exposure after conversion factors. Find Alpha Steel's total exposure and compare it with the normal twenty percent limit on seven thousand crore Tier One.
(pause 15 seconds)
N077f: Alpha Steel's total exposure is one thousand one hundred plus four hundred and fifty, or one thousand five hundred and fifty crore. Twenty percent of seven thousand is one thousand four hundred crore, so Alpha Steel sits one hundred and fifty crore above the normal limit, needing exceptional Board approval while staying inside the twenty-five percent maximum of one thousand seven hundred and fifty crore.
N077g: Step three: because Alpha Steel owns sixty percent of Beta Power, they form a connected group. Beta Power has a three hundred crore loan. Add it to Alpha Steel's one thousand five hundred and fifty crore and find by how many crore the group breaches the one thousand seven hundred and fifty crore ceiling.
(pause 10 seconds)
N077h: One thousand five hundred and fifty plus three hundred equals one thousand eight hundred and fifty crore, which breaches the one thousand seven hundred and fifty crore ceiling by one hundred crore. On a calculator, one thousand eight hundred and fifty divided by seven thousand works out to twenty-six point four three percent of Tier One capital.
N077i: Step four: what is the ten percent Large Exposure threshold on seven thousand crore Tier One, and is Beta Power's three hundred crore loan a standalone Large Exposure?
(pause 10 seconds)
N077j: Ten percent of seven thousand is seven hundred crore. Beta Power's three hundred crore loan is below seven hundred crore, so it is not a standalone Large Exposure, yet combining it with Alpha Steel pushes the connected group one hundred crore over the cap.

**Chapter 4 · Loan Review Mechanism (LRM)**
N078: Now turn to the final safeguard: who audits whether all these transaction and portfolio rules actually happened on the ground? First, one quick echo: above what share of Tier One capital is an exposure called a Large Exposure?
(pause 4 seconds)
N079: Ten percent of Tier One capital. Now meet the independent audit arm on the loan book.
N080: It is the Loan Review Mechanism, LRM, also called Credit Audit: an independent health check across the bank's loan portfolio.
N081: LRM serves five core objectives: catch early signs of weakness in loan accounts, maintain rating integrity, check adequacy of loan-loss provisions, check compliance with policy and regulations, and keep top management briefed.
N081a: The primary objective of the Loan Review Mechanism has appeared in past exams too.
N081b: When asked for the main objective of LRM, pick early detection of weakness and deterioration in loan accounts, rather than routine sanction checking or factory inspections.
N082: Do not fall for two common myths: LRM does not stop at checking the sanction note, and a sanctioning officer can never review their own file.
N083: Loan Review Officers must have strong credit, legal, and policy expertise, stay completely independent of credit sanction and administration, and report their findings directly to the Board or a Board Committee.
N084: They operate under a Board-approved Loan Review Policy, which the Board reviews every year.
N085: Their scope covers both sanction and post-sanction follow-up: documentation, covenant compliance, and whether the branch's internal credit rating was accurate.
N086: In terms of annual coverage, at least thirty to forty percent of the total loan portfolio must be subjected to LRM every year.
N087: That coverage includes all accounts above a cut-off limit, their group and associate accounts, plus a five to ten percent random sample of smaller loans including retail.
N088: Fresh and renewed high-value loans are reviewed within three to six months of sanction, usually within three months for large accounts, and ongoing frequency then follows risk.
N089: In RBI's illustration, high-risk accounts are reviewed every three months, average-risk accounts every six months, and low-risk accounts once a year.
N090: Note one practical detail credit auditors appreciate: LRM is carried out on-site at the sanctioning branch, without requiring visits to the borrower's factory or office.
[MIND MAP ON SCREEN: node "Credit risk: LRM" [F28]]
N091: Check LRM before our final practice round. To whom do Loan Review Officers report their findings directly?
(pause 4 seconds)
N092: Directly to the Board or a Board Committee. What minimum share of the loan portfolio must LRM cover each year?
(pause 4 seconds)
N093: At least thirty to forty percent. And in RBI's illustration, how often does a high-risk account get reviewed?
(pause 4 seconds)
N094: Every three months.
N095: That rounds out the fourth layer: Loan Review Mechanism runs independently of sanction, reports directly to the Board or a Board Committee, covers at least thirty to forty percent of the portfolio yearly with a five to ten percent sample of smaller loans, and audits on-site at the branch without factory visits.
N095a: Now seven fresh questions across tonight's rules, mixed the way the paper mixes them.
N095b: Question one: an account with a total exposure of two crore throws up EWS fraud signals. Can the bank red-flag it, and must it report it on CRILC?
(pause 6 seconds)
N095c: Yes, any account can be red-flagged regardless of size, yet no CRILC RFA return is required because CRILC RFA reporting starts at three crore.
N095d: Question two, three brief statements. One: internal credit ratings are reviewed quarterly or half-yearly, delinked from renewal. Two: a bank may rely on the borrower's outside consultant for appraisal. Three: the CRMD officer on an Approval Grid carries zero volume targets. Which statements are right?
(pause 12 seconds)
N095e: Statements one and three only: appraisal must be independent of borrower consultants, while rating reviews stay delinked from renewal and CRMD carries no business targets.
N095f: Question three, no options: a bank has Tier One capital of six thousand five hundred crore and Tier Two capital of one thousand five hundred crore. What is its normal single-counterparty Large Exposure limit in crore?
(pause 10 seconds)
N095g: One thousand three hundred crore: twenty percent of six thousand five hundred crore Tier One capital, ignoring Tier Two completely.
N095h: Question four: a term loan's instalment is forty days overdue. Which SMA bucket does it fall into?
(pause 4 seconds)
N095i: SMA-one, the thirty-one to sixty day bucket.
N095j: Question five: what is the primary objective of a Loan Review Mechanism, and what minimum share of the portfolio must it cover yearly?
(pause 6 seconds)
N095k: Early detection of weakness and deterioration in loan accounts, covering at least thirty to forty percent of the portfolio each year.
N095l: Question six, no options: a bank has twelve thousand crore in total advances, with nine thousand crore above the LRM cut-off limit and three thousand crore in smaller loans. Under the five to ten percent random-sample rule, what is the minimum value of smaller loans to sample?
(pause 10 seconds)
N095m: One hundred and fifty crore, which is five percent of the three thousand crore in smaller loans; the nine thousand crore above cut-off is already reviewed in full.
N095n: Question seven, spot the one false statement among three. One: RFAs of three crore and above go on CRILC within seven days. Two: monthly CRILC SMA reporting starts at three crore. Three: an unreviewed credit limit turns NPA after one hundred and eighty days. Which statement is false?
(pause 12 seconds)
N095o: Statement two is false: monthly CRILC SMA reporting and mandatory LEI start at five crore, whereas three crore is the RFA reporting threshold.

**Close**
N096: One final tie-breaker before we close: a cash credit account stays continuously over drawing power for forty-five days. Which SMA bucket is it in?
(pause 4 seconds)
N097: SMA-one, since cash credit skips SMA-zero and enters SMA-one after thirty days.
(pause 3 seconds)
N099: The file has four parts now, and the map is empty. Which part comes first, and what is in it?
(pause 6 seconds)
N100: At sanction, appraise independently, enforce LEI from five crore, seat a target-free CRMD officer on the Approval Grid, and delink rating reviews from renewal.
[MIND MAP ON SCREEN: all 4 nodes fill: "Transaction controls · Monitoring & SMA · Portfolio · LRM"]
N100a: After disbursement, keep stock statements within three months, examine EWS within thirty days, report RFAs at three crore in seven days and SMA at five crore on CRILC, and remember cash credit has no SMA-zero.
N100b: Across the portfolio, watch rating migration and macro correlation while holding single borrowers to twenty percent and connected groups to twenty-five percent of Tier One capital.
N100c: And behind it all, let an independent Loan Review Mechanism audit thirty to forty percent of the book every year and report straight to the Board.
N101: With those four layers in place, you can police a single loan file, tag EWS and SMA accurately, compute Large Exposures limits, and outline an LRM cycle without missing a trap.
N102: One quick number to carry to next class: a bank has Tier One capital of ten thousand crore, and one single borrower owes two thousand one hundred crore. Check whether that sits inside the normal limit, and if not, what allows it.
N103: Next class we learn how banks pass credit risk on, through collateral, securitisation, and credit derivatives, and what residual risk still stays on the books.
N104: From one branch file to the whole portfolio: that is how a bank controls credit risk. Close the file for now; next class, we hand some of that risk to others.

### Class B11b: Credit risk passed on: CRM, securitisation, credit derivatives

**Warm-up & Opening**
N001: Last class we controlled loans inside the branch; tonight we see how a bank passes credit risk on to someone else.
N002: First, the Large Exposures question from last class: a bank has ten thousand crore of Tier One capital and lends two thousand one hundred crore to one borrower. Is it allowed?
N003: Two thousand one hundred divided by ten thousand is twenty-one percent. That crosses the normal twenty percent ceiling, so only the Board's exceptional approval, up to twenty-five percent, allows it.
N004: Securitisation calculations and credit derivative rules appear in almost every recent paper, so tonight's rules pay off directly on exam day.
N005: Picture a bank holding a huge housing-loan portfolio, while a mutual fund is hunting for steady housing returns.
N006: Can the bank sell that credit risk, walk away completely clean, and forget those loans?
(pause 4 seconds)

**Chapter 1 · CRM at two levels and the risks it leaves behind**
N007: Hold that thought, because it leads straight into a common branch myth: once I take collateral or a guarantee, credit risk drops to zero.
N008: Collateral and guarantees cut credit risk, yes, yet they never leave zero risk behind.
N009: Credit risk mitigation, CRM, works at two levels. At the transaction level, the bank offsets a single loan using eligible financial collateral or on-balance-sheet netting of deposits against loans.
N010: You can also take a guarantee for that single exposure, provided it is direct, explicit, irrevocable, and unconditional.
N010a: Remember from capital adequacy: collateral counts only after haircuts, with an extra eight percent deducted whenever the loan and the collateral sit in different currencies.
N010f: Collateral haircut adjustments have come up in past exams, including December twenty twenty-three and July twenty twenty-four.
N010g: Watch the usual slip: candidates forget the extra eight percent currency-mismatch haircut when a rupee loan is backed by dollar collateral, or subtract the haircut from the loan exposure instead of reducing the collateral value.
N011: At the portfolio level, the bank passes pool risk on to others through direct loan transfers, securitisation, or credit derivatives.
N012: Here is the catch: when you push credit risk out the front door, four residual risks walk in through operational gaps and must be assessed under Pillar Two.
N013: First, legal risk: guarantee wording fails in court. Second, operational risk: staff miss a margin call or delay seizing the asset.
N014: Third, liquidity risk: nobody buys your pledged asset quickly during a market freeze. Fourth, market risk: collateral value drops below the loan balance.
N015: Quick two-part check before we open securitisation. First, what are the two levels of credit risk mitigation?
(pause 4 seconds)
N016: Transaction level and portfolio level. Second, a borrower defaults and the bonds he pledged fall forty percent before sale. Which residual risk just hit?
(pause 4 seconds)
N017: Market risk, along with liquidity risk if the bank cannot sell quickly.
N018: So credit risk mitigation works at transaction and portfolio levels. It cuts credit risk, and leaves four Pillar Two residual risks behind: legal, operational, liquidity, and market risk.
[MIND MAP ON SCREEN: lesson-map node 1 "mitigation: transaction · portfolio · 4 residual risks"]

**Chapter 2 · Securitisation, MRR, MHP, and two sums**
N019: Now shift from single-loan collateral to securitisation, and return to that bank packed with home loans.
(pause 3 seconds)
N021: In securitisation, the originating bank sells a pool of performing loans to a bankruptcy-remote Special Purpose Entity, SPE.
N022: The SPE slices those pool cash flows into at least two tranches, such as senior, middle-tier mezzanine, and first-loss equity, and sells Asset-Backed or Mortgage-Backed Securities to investors.
N022s: One special kind is the CMO, the collateralised mortgage obligation. It is made from home loans too, but the tranches stand in a queue for the principal. The first tranche is repaid first, so its holders get their money early, and the last ones wait the longest.
N023: Not every loan can enter that pool. RBI bars re-securitisation, synthetic deals that pass risk through derivatives without selling the loans, revolving lines such as credit-card pools or cash credit, and restructured loans still in their cooling period.
N024: Loans with residual maturity under three hundred and sixty-five days are also barred from securitisation.
N024a: Loans with a bullet repayment of both principal and interest cannot be securitised at all, whereas loans where only the principal is a bullet are permitted at ten percent Minimum Retention Requirement, MRR.
N025: That Minimum Retention Requirement, MRR, ensures the originating bank cannot walk away empty-handed and keeps skin in the game.
N026: Note the slabs carefully, because exams test them repeatedly: MRR is five percent of book value for loans with original maturity up to twenty-four months.
N027: It rises to ten percent for original maturity over twenty-four months, and ten percent where principal is repaid as a bullet.
N028: Here is the classic exception: Residential Mortgage-Backed Securities, RMBS, meaning home-loan pools, need only five percent MRR regardless of maturity.
N028a: Under RBI's Securitisation Directions, these exact five percent and ten percent MRR slabs apply equally to NBFCs and other regulated lending institutions acting as originators, not just commercial banks.
N028b: MRR percentages across short-tenor pools, long-tenor pools, and RMBS have appeared in past exams in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five.
N028c: Watch how questions frame this: some papers ask for the MRR as a typed figure with no options, and an RMBS question may name an NBFC originator to tempt you into picking ten percent instead of five.
N029: One more exposure cap: total originator exposure cannot exceed twenty percent of the deal's total securitisation exposures, and an interest-only strip, a slice carrying only surplus interest cash flows, never counts toward MRR.
N030: A bank may also provide a short-term liquidity facility strictly for timing mismatches; if drawn for more than ninety days, it turns NPA with one hundred percent provision.
N031: A bank can't sell a loan the day after giving it. It must hold the loan first, for the Minimum Holding Period, MHP, whether it securitises standard loans or assigns them directly.
N032: MHP is three months for loans up to two years tenor and six months for loans over two years, counted from registration with CERSAI, the central registry of security interests.
N033: Try two quick MRR calculations. First: a bank securitises four hundred crore of thirty-six-month auto loans. What is the minimum MRR?
(pause 6 seconds)
N034: Thirty-six months exceeds twenty-four months, so MRR is ten percent: four hundred times ten percent equals forty crore.
N035: Second: the same bank securitises six hundred crore of twenty-year housing loans as RMBS. What is the minimum MRR now?
(pause 6 seconds)
N036: Even though twenty years exceeds twenty-four months, RMBS takes the five percent exception: six hundred times five percent equals thirty crore.
N037: Notice how thirty crore on six hundred crore is smaller than forty crore on four hundred crore: residential housing gets the five percent break.
N037a: Now work a three-step securitisation case where you filter out an ineligible pool first and bring in numbers as you need them.
N037b: A bank's treasury desk proposes securitising one thousand five hundred crore across four pools. Pool A has four hundred and fifty crore of thirty-month bullet-principal corporate loans, and Pool B has five hundred and twenty crore of fifteen-year housing loans as RMBS.
N037l: Pool C has three hundred and thirty crore of eighteen-month commercial vehicle loans, and Pool D has two hundred crore of credit-card receivables.
N037c: Step one: spot which pool RBI bars and add the remaining three eligible pools from four hundred and fifty, five hundred and twenty, three hundred and thirty, and two hundred crore. What is the eligible book value?
(pause 12 seconds)
N037d: Drop Pool D because credit-card pools are revolving lines barred by RBI. Adding four hundred and fifty plus five hundred and twenty plus three hundred and thirty gives one thousand three hundred crore of eligible loans.
N037e: Step two: pick the right MRR percentage for each eligible pool: Pool A thirty-month bullet loans, Pool B fifteen-year RMBS, and Pool C eighteen-month vehicle loans.
(pause 8 seconds)
N037f: Pool A is over twenty-four months and bullet-principal, so ten percent of four hundred and fifty gives forty-five crore.
N037g: Pool B is RMBS, so despite the fifteen-year tenor it takes five percent: five percent of five hundred and twenty gives twenty-six crore.
N037h: Pool C has an eighteen-month original maturity, within twenty-four months, so five percent of three hundred and thirty gives sixteen point five crore.
N037i: Adding forty-five plus twenty-six plus sixteen point five gives eighty-seven point five crore as total minimum MRR.
N037j: Step three: take twenty percent of the one thousand three hundred crore eligible pool as the originator cap, then subtract the eighty-seven point five crore MRR. How much headroom remains?
(pause 15 seconds)
N037k: Twenty percent of one thousand three hundred is two hundred and sixty crore maximum exposure. Subtracting eighty-seven point five leaves one hundred and seventy-two point five crore of remaining headroom for credit enhancement or a liquidity facility. Missing Pool D in step one would have thrown off every figure that followed.
N038: Two quick checks on securitisation before we shift gears. First, a bank securitises two hundred crore of eighteen-month tractor loans. What is the MRR?
(pause 6 seconds)
N039: Ten crore, which is five percent because eighteen months is within twenty-four months. Second, how long is the Minimum Holding Period for a three-year loan before direct assignment?
(pause 4 seconds)
N040: Six months. Now both rules together. Minimum Retention Requirement is five percent up to twenty-four months or for any residential mortgage pool, ten percent above twenty-four months or for bullet-principal loans, with total originator exposure capped at twenty percent. Minimum Holding Period is three or six months.
[MIND MAP ON SCREEN: node 2 "securitisation: MRR 5 / 10 % · cap 20 % · MHP 3 / 6 m"]

**Chapter 3 · CDS, TRS, CLN, and Credit Spread Options**
N041: Before we open credit derivatives, check one securitisation red flag: if a liquidity facility stays drawn beyond ninety days, what happens to it?
(pause 4 seconds)
N042: It turns NPA with one hundred percent provision. Now look at the third way to pass credit risk on: credit derivatives.
N043: Picture a Credit Default Swap, CDS, as an umbrella held over a corporate bond: the protection buyer pays a regular fee in basis points.
N044: If a credit event hits, such as bankruptcy or payment default, the protection seller pays up through physical settlement, cash settlement, or an auction run by FIMMDA, the Fixed Income Money Market and Derivatives Association.
N045: Many officers assume a CDS transfers market price risk too, yet a CDS transfers credit risk only, and the bond stays on the buyer's books.
N046: Compare that with a Total Return Swap, TRS: here, the payer passes all coupons and bond price gains to the receiver.
N047: In return, the receiver pays a floating benchmark rate plus a spread, and absorbs any bond price drop or default loss.
N047a: The difference between a CDS and a TRS, along with why a protection buyer enters a CDS, has come up in past exams, including December twenty twenty-three.
N047b: Watch the phrasing trap: a CDS buyer's aim is to shift credit risk while keeping the underlying loan and client relationship on the balance sheet, not to sell the asset or pass on market price risk.
N048: Third is a Credit Linked Note, CLN: essentially a bond with a CDS built inside it.
N049: Because the investor pays principal upfront, a CLN is funded, and that investor is the protection seller, carrying double risk: the reference borrower can default, and the bank that issued the note can default too.
N050: Know the CLN structure for the exam even though it is less common in Indian markets. Fourth is a Credit Spread Option, CSO.
N050a: Credit Linked Notes and how they differ from an unfunded CDS have appeared in past exams, including June twenty nineteen and December twenty twenty-six.
N050b: See the difference: an unfunded CDS uses periodic basis-point fees and exposes the seller only to the reference entity, whereas a funded CLN takes cash upfront and exposes the investor to both the note issuer and the reference entity.
N051: A Credit Spread Option pays out whenever a borrower's credit spread widens beyond a set strike, even if no default has happened.
N052: Compare credit derivatives with insurance, bank guarantees, and Letters of Credit. Insurance requires insurable interest and cannot be traded.
N053: Bank guarantees and LCs back a specific borrower's trade or payment promise. By contrast, credit derivatives are standardised, can be exited by novation, meaning swapping in a replacement counterparty, and non-retail users need not own the underlying bond.
N054: Check these four instruments briefly. First, which one transfers both credit risk and market risk: a CDS, or a TRS?
(pause 4 seconds)
N055: TRS. Second, why does a Credit Linked Note investor carry more risk than a protection seller in an unfunded CDS?
(pause 4 seconds)
N056: Because the note investor faces the issuer's default on top of the reference entity's default. So, four instruments. A Credit Default Swap transfers credit risk alone while keeping the bond on the books. A Total Return Swap transfers both credit and market risk. A Credit Linked Note adds issuer risk upfront. And a Credit Spread Option pays on spread widening without default.
[MIND MAP ON SCREEN: node 3 "CDS · TRS · CLN · CSO"]

**Chapter 4 · Who may deal under the 2026 rules**
N057: Before we open India's twenty twenty-six rulebook, check one TRS detail: who absorbs a fall in the bond's market price?
(pause 4 seconds)
N058: The total-return receiver. Now look at RBI's Credit Derivatives Directions twenty twenty-six, updated in September twenty twenty-six.
N059: First big shift: earlier rules permitted only single-name CDS, whereas the twenty twenty-six rules allow both CDS and TRS, along with exchange-traded contracts.
N060: Second, permitted market-makers are scheduled commercial banks, standalone primary dealers, upper and middle layer NBFCs including housing finance companies, and all-India financial institutions.
N061: Watch the favourite exclusion trap: Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot act as market-makers.
N062: Third, non-retail users include NBFCs, insurers, pension funds, mutual funds, alternative investment funds, foreign portfolio investors, and qualifying resident companies.
N063: A resident company qualifies as non-retail with five hundred crore net worth, or one thousand crore turnover, with that turnover route added in twenty twenty-six.
N064: Every other entity counts as retail.
N064a: Quick pulse check right there: can an individual buy CDS protection to hedge a corporate bond she owns?
(pause 4 seconds)
N064b: No. Individuals are completely barred from both CDS and TRS, even for hedging.
N065: Resident retail entities may buy protection strictly to hedge an asset they already hold, whereas resident non-retail users may buy CDS or TRS for any purpose.
N066: Insurers, pension funds, mutual funds, AIFs, and FPIs may also sell CDS protection, with FPI sales capped at five percent of India's outstanding corporate bond stock.
N067: Eligible reference assets include money market instruments, rated rupee corporate bonds, and unrated infrastructure Special Purpose Vehicle, SPV, bonds, even when they carry call or put options allowing early redemption.
N068: Strictly excluded as reference assets are asset-backed securities, mortgage-backed securities, structured or guaranteed bonds, and convertible bonds that can turn into equity shares.
N068c: And on trade reporting, market-makers must report all over-the-counter credit derivative trades to the trade repository of CCIL, the Clearing Corporation of India, within thirty minutes.
N068a: Watch two common question traps on India's twenty twenty-six rules: not-or-except questions slip Small Finance Banks, Payment Banks, or convertible bonds into permitted lists, and outdated traps ignore that TRS and the one thousand crore corporate turnover route are now permitted.
N068b: Always check whether a corporate bond in the question is callable or convertible: callable and puttable corporate bonds are eligible, while convertible bonds, Asset-Backed Securities, ABS, and Mortgage-Backed Securities, MBS, are strictly barred.
N069: Thirty minutes. The deal must reach CCIL almost before the dealer finishes his tea.
N070: Under India's twenty twenty-six credit derivatives rules, individuals are barred. Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot be market-makers. Asset-backed and convertible bonds are excluded as reference assets. And OTC trades report to CCIL within thirty minutes.
[MIND MAP ON SCREEN: node 4 "India 2026: who may deal · report in 30 min"]

**Trap Cards & Practice**
N071: Two quick trap checks before our practice round. First trap: twenty-year housing loans packaged into RMBS.
N072: Many pick ten percent MRR because twenty years exceeds twenty-four months, yet RMBS always stays at five percent.
N073: Second trap: Small Finance Banks acting as CDS market-makers. Even though they are scheduled banks, SFBs, Payment Banks, Local Area Banks, and RRBs are explicitly excluded.
N074: One quick warm-up before the exam round: a bank securitises three hundred crore of thirty-month SME term loans. What is the MRR?
(pause 6 seconds)
N075: Thirty months exceeds twenty-four months, so MRR is ten percent, or thirty crore.
(pause 4 seconds)

**Map Recap & Close**
N077a: Seven exam-style questions now, with fresh numbers. Question one, no options: an NBFC securitises seven hundred and forty crore of twenty-five-year residential home loans as RMBS. Find the exact minimum MRR in crore.
(pause 8 seconds)
N077b: Thirty-seven crore: RMBS always carries five percent MRR regardless of maturity, and the same RBI slab applies to NBFCs, so seven hundred and forty times five percent equals thirty-seven.
N077c: Question two, no options: a bank securitises two hundred and eighty crore of thirty-six-month bullet-principal loans and three hundred and sixty crore of fifteen-month two-wheeler loan pools. Find the total minimum MRR in crore.
(pause 16 seconds)
N077d: Forty-six crore: bullet-principal loans take ten percent, giving twenty-eight crore, and fifteen-month loans take five percent, giving eighteen crore, totalling forty-six crore.
N077e: Question three, three brief statements. One: a CDS transfers credit risk while the bond stays on the buyer's books. Two: a TRS transfers both credit risk and market price risk. Three: a CDS also passes coupon gains to the protection seller. Which statements are right?
(pause 12 seconds)
N077f: Statements one and two only: a CDS transfers credit risk alone without passing coupons or price changes, whereas a TRS transfers both credit and market risk.
N077g: Question four: which user may buy CDS protection only to hedge an asset it already holds: a retail resident company, an insurer, a mutual fund, or a standalone primary dealer?
(pause 6 seconds)
N077h: The retail resident company, because resident retail users may buy protection only for hedging while the other three are non-retail.
N077i: Question five: a corporate bond's credit spread widens sharply, yet the issuer has not defaulted. Which instrument pays out: a CDS, or a Credit Spread Option?
(pause 4 seconds)
N077j: The Credit Spread Option, because a CDS pays only on a credit event and spread widening alone is not one.
N077k: Question six: a resident company with six hundred crore net worth wants to buy CDS protection without owning the underlying bond. Is that allowed?
(pause 4 seconds)
N077l: Yes: above five hundred crore net worth it qualifies as a non-retail user, and non-retail users need no underlying bond.
N077m: Question seven, spot the one false statement among three. One: re-securitisation is prohibited. Two: a cash-credit line can be securitised. Three: RMBS takes five percent MRR. Which statement is false?
(pause 10 seconds)
N077n: Statement two is false: revolving lines such as cash credit and credit-card pools are strictly barred from securitisation.
N078: Four boxes on the board: mitigation, securitisation, the four instruments, and India's rules. Start with the first two. What does each one leave with the bank?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty boxes]
(pause 8 seconds)
N079: CRM works at transaction and portfolio levels yet always leaves legal, operational, liquidity, and market risk for Pillar Two.
[MIND MAP ON SCREEN: node 1 fills]
N079a: Securitisation runs through a bankruptcy-remote SPE with five percent MRR up to twenty-four months or for RMBS, ten percent above or for bullet principal, a twenty percent originator cap, and three or six months MHP. And the four instruments?
[MIND MAP ON SCREEN: node 2 fills: "MRR 5 / 10 % · originator cap 20 % · MHP 3 / 6 m"]
(pause 5 seconds)
N080: CDS moves credit risk alone, TRS moves credit plus market risk, CLN adds issuer risk upfront, and a Credit Spread Option pays on spread widening. Last box: who may deal, and in what?
[MIND MAP ON SCREEN: node 3 fills: "CDS credit · TRS credit + market · CLN + issuer · CSO spread"]
(pause 4 seconds)
N080a: Both CDS and TRS are permitted, individuals are barred, SFBs and Payment Banks cannot be market-makers, ABS and convertibles are excluded as reference assets, and OTC trades report to CCIL within thirty minutes.
[MIND MAP ON SCREEN: node 4 fills; the whole map glows once; the Module B map gets branch 6 "Credit risk: measure · control · pass on"]
(pause 1 seconds)
N081: One short exercise to carry to next class: sketch a four-row note comparing CDS, TRS, CLN, and Credit Spread Options on what risk each transfers and whether it is funded.
N082: Next class we shift from credit risk to operational risk, from a forged cheque to an ATM outage, and how Basel classifies all seven loss-event types.
N083: The bank can pass its credit risk on, but never all of it. Let those four instruments settle; next class, a forged cheque takes us into operational risk.
