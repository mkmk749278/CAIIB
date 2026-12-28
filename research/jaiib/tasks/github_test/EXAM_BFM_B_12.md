# EXAM_BFM_B_12: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_12.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B10

**Warm-up**
N001: Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
N002: First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR.
(pause 12 seconds)
N003: One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
N004: One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD?
(pause 4 seconds)
N005: The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
N006: Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
N007: By the end of tonight's class you will map who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower.

**Opening**
N008: Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
N009: Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
N011: Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions?
(pause 4 seconds)

**Chapter 1 · What credit risk is, where it lives, and who runs it**
N012: Keep that answer in mind; we test it once the numbers are on the board. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
N013: It is tempting to think credit risk lives only inside loans, yet that is incomplete.
N014: Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
N015: Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
N016: Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
N017: Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
N017a: In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
N017b: For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
N017c: Spotting credit risk from borrower repayment delays came up in past exams, including June twenty twenty-six.
N017d: In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
N018: The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
N019: Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
N020: That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
N021: Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
N022: The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
N023: Tier two is the Risk Management Committee of the Board, RMCB, which must have a majority of non-executive directors and meet at least quarterly with a quorum of three members. You met it in the market risk class; here is who sits on it.
N024: An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
N025: Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
N026: Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC?
(pause 4 seconds)
N027: The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
N028: Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
N029: RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
N030: The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
[MIND MAP ON SCREEN: node "Credit risk: organisation"]
N031: Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk?
(pause 4 seconds)
N032: Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that?
(pause 4 seconds)
N033: Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?
(pause 4 seconds)
N034: No. RBI strictly prohibits dual hatting for the CRO.
N035: Credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade. And from top to bottom: the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.

**Chapter 2 · Identifying and rating the borrower**
N036: Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC?
(pause 4 seconds)
N037: The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
N038: Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
N039: Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
N040: Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
N041: RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
N042: Quick check on scope: should a bank rate only large corporate loans, or all credit exposures?
(pause 4 seconds)
N043: All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
N044: For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
N045: Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
N046: Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans?
(pause 4 seconds)
N047: Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
N048: Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
N049: Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
[MIND MAP ON SCREEN: node "Credit risk: rating"]
N050: Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families.
(pause 5 seconds)
N051: Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time?
(pause 4 seconds)
N052: Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating?
(pause 4 seconds)
N053: No, assigning and approving ratings must always be segregated.
N054: So rate all exposures on an internal scale, distinct from external agency grades, and separate who assigns a rating from who approves it. For corporates, weigh financial, business, industry, and management risk. For retail, use credit scoring standalone. And track migration.

**Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing**
N055: Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model?
(pause 4 seconds)
N056: No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
N057: If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
N058: Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
N059: Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
N060: Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
N061: Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
N062: PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
N062a: Both the full forms of PD, LGD, and EAD and the Expected Loss calculation appeared in June twenty twenty-three and June twenty twenty-six.
N062b: Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
N063: EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
N064: Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
N065: Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
N066: Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
N067: Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
N068: Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss.
(pause 10 seconds)
N069: Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
N070: If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
N071: Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
N072: Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
N073: Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
N073a: Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
N073b: Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
N073e: Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent.
(pause 8 seconds)
N073f: Zero point three two crore, or thirty-two lakh rupees.
N073g: Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD?
(pause 8 seconds)
N073h: Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
N073i: Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent.
(pause 6 seconds)
N073j: Zero point one six crore, or sixteen lakh rupees.
N073k: Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD?
(pause 6 seconds)
N073l: Fifteen crore.
N073m: With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent.
(pause 8 seconds)
N073n: Zero point one five crore, or fifteen lakh rupees.
N073o: Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss.
(pause 6 seconds)
N073p: Zero point six three crore, or sixty-three lakh rupees.
N073q: Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
N074: Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
N075: Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
N076: Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
N077: Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
N078: Both take effect on first April twenty twenty-seven. A May or June twenty twenty-seven paper follows the rules of the thirty-first of December twenty twenty-six, so these are issued and coming, while current asset-classification and capital rules still govern.
[MIND MAP ON SCREEN: node "Credit risk: EL/UL"]
N079: Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital?
(pause 4 seconds)
N080: Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh?
(pause 8 seconds)
N081: Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up?
(pause 4 seconds)
N082: No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
N083: Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF. Pricing and provisions absorb Expected Loss; bank capital absorbs Unexpected Loss.

**Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score**
N084: Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD?
(pause 4 seconds)
N085: Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
N086: First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
N086a: Identifying CreditMetrics as JP Morgan's model appeared in June twenty twenty-three and June twenty twenty-six.
N086b: Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
N087: CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
N088: It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
N089: Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
N090: Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
N090a: A fourth name sometimes stands in the options: CreditRisk Plus, from Credit Suisse, in nineteen ninety-seven. It looks only at default, like an insurance company counts accidents. Downgrades do not interest it.
N091: Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
N091a: It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
N092: Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
N093: Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
N094: Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
N094a: Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
N095: Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
N095a: Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
N096: Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
N097: Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
N098: Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
N099: Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
N099a: X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
N100: Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
N100a: Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
N101: Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into?
(pause 5 seconds)
N102: The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
N103: Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
[MIND MAP ON SCREEN: node "Credit risk: models"]
N104: Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default?
(pause 4 seconds)
N105: CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score?
(pause 4 seconds)
N106: X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in?
(pause 4 seconds)
N107: The Distress Zone, since one point six zero is below one point eight one.
N108: Three models, three ideas. CreditMetrics tracks rating migration through a transition matrix. KMV treats equity as a call option for Distance to Default. And Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
N108a: Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
(pause 12 seconds)
N108b: Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
N108c: Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right?
(pause 12 seconds)
N108d: Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
N108e: Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
(pause 6 seconds)
N108f: A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
N108g: Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers?
(pause 5 seconds)
N108h: Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
N108i: Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. What is the expected loss, in lakh rupees?
(pause 15 seconds)
N108j: Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
N108k: Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false?
(pause 10 seconds)
N108l: Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.

**Close**
N109: One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD?
(pause 4 seconds)
N110: EAD, by turning undrawn commitments into exposure.
(pause 3 seconds)
N112: The credit desk in four boxes. You start: who governs credit risk, from the top down?
(pause 6 seconds)
N113: Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
[MIND MAP ON SCREEN: all 4 nodes fill: "Credit risk: organisation · rating · EL/UL · models"]
N113a: In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
N114: With those four pillars in place, you can map credit governance, separate rating from scoring, compute Expected Loss across facilities, and interpret Altman's Zed-score cleanly.
N115: One short calculation to try before next class: find Altman's Zed-score and its zone for these five decimal ratios: X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
N116: Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
N117: You can now measure a borrower before he defaults. Leave that Zed-score sum on your desk for the morning; next class, we open the files after the loan is given.

### Class B11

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

## The questions
102. (B10) Which credit risk model was developed by J.P. Morgan?
168. (B10) What PD stands for in credit risk
544. (B10) Question on calculating credit risk on different types of loans.
749. (B10) Question on Credit Risk.
860. (B10) Question on credit risk
916. (B10) Credit risk model developed by JP Morgan
969. (B10) Numerical calculation of Expected Loss (EL = PD * LGD * EAD) [figures: PD 15%; LGD 80%; EAD 90]
1005. (B10) Risk report case study Q4: Which risk is reflected by delayed repayments from large borrowers?
1040. (B10) Question on CreditMetrics
1351. (B10) Calculate RAROC and EVA given interest income, fee income, operating cost, expected loss, economic capital, and cost of capital. [figures: Interest = 180 cr; Fee = 20 cr; Op cost = 50 cr; Expected loss = 30 cr; Economic capital = 400 cr; Cost of capital = 12%]
1679. (B10) Question on Probability of Default (PD), Exposure at Default (EAD), Loss Given Default (LGD), and Expected Loss calculation.
1804. (B10) Identify JP Morgan's credit risk model
1834. (B10) Formula / calculation of Expected Loss using PD, EAD, and LGD
239. (B11) Factors that form part of risk-based pricing
1131. (B11) Identify the primary functions of a bank's Treasury Department.
1401. (B11) What is the main objective of a Loan Review Mechanism (LRM)?
2279. (B11) Which factors are part of risk-based pricing (loss probability, return on net worth, profit margin, operating income)?
