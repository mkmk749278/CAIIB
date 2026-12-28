# EXAM_BFM_B_13: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_13.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B11b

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

### Class B12

**Warm-up & Opening**
N001: Last class we passed credit risk off the balance sheet; tonight we turn to operational risk, the risk triggered when internal routines or external shocks break down.
N002: First, last class's four credit derivatives. Which two are unfunded, and which of them carries market risk as well?
(pause 5 seconds)
N003: CDS and TRS are unfunded. CDS moves credit risk alone; TRS moves credit plus market risk. A Credit Linked Note is funded, so the investor carries both issuer and reference risk, while a Credit Spread Option pays whenever credit spreads widen.
N004: Operational risk has appeared in seven of the last eight papers, most often testing the seven event types, the eight business lines, and their betas.
N005: Picture Monday morning at head office: one branch reports a forged cheque, another reports a six-hour ATM network outage, and a regional data centre floods.
(pause 3 seconds)

**Chapter 1 · Definition, classifications, seven event types, and eight business lines**
N006: Many officers assume operational risk means only fraud and that legal risk sits outside it.
N007: Both assumptions are wrong: operational risk is the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
N008: Remember the boundary cleanly: legal risk sits inside operational risk, whereas strategic risk and reputational risk are excluded.
N009: Transaction risk and compliance risk are also treated as forms of operational risk.
N009a: Technology risk, cyber attacks, and hacking also fall squarely inside operational risk because they stem from system vulnerabilities or external intrusions.
N009c: Keep strategic risk out of your answer when exam options slip it in, because Basel excludes both strategic and reputational risk.
N010: Banks classify an operational loss in two ways. First, by four root causes: people, process, systems, and external events, including key-person dependency.
N011: Second, by six financial effects. The first three are direct legal or physical hits: legal liability, regulatory penalty, and damage to physical assets.
N011a: The next three hit client balances and recoveries: customer restitution meaning refunding affected clients, loss of recourse meaning losing the legal right to recover, and asset write-downs.
N012: Next, picture Basel's seven loss-event types in two quick groups. The first three involve people and conduct: internal fraud, external fraud, and employment practices and workplace safety.
N013: The remaining four cover business and infrastructure: clients, products, and business practices; damage to physical assets; business disruption and system failures; and execution, delivery, and process management.
N013a: Under Execution, Delivery, and Process Management, a classic branch slip is a duplicate payment where a clerk keys the same customer transfer twice by mistake.
N013b: Because the slip happens while entering and executing the transaction, it is an execution error, not external fraud or market risk.
N013c: A treasury buy-versus-sell execution error came up in the June twenty twenty-six exam.
N014: Now recall Basel's eight business lines and their betas in a clean three-two-three pattern, because exams test these betas again under operational risk.
N015: Three lines carry an eighteen percent beta: corporate finance, trading and sales, and payment and settlement.
N016: Two lines sit in the middle at fifteen percent: commercial banking and agency services.
N016e: And the last three carry twelve percent: retail banking, asset management, and retail brokerage.
N016s: Past papers also asked you to match the work to the line. Home loans, deposits and cards for ordinary people are retail banking. Project finance, trade finance, bank guarantees and factoring are commercial banking. Factoring is the one that people put in the wrong place.
N016a: Know the key sub-activities too: Corporate Finance at eighteen percent covers underwriting public issues, and Trading and Sales at eighteen percent covers market making, proprietary positions, sales, and treasury.
N016b: Agency Services at fifteen percent covers escrow services, custody, corporate agency such as acting as paying agent on bond issues, and corporate trust.
N016c: Questions often ask for these betas with no options or test the gap between two lines, such as Payment and Settlement at eighteen percent minus Agency Services at fifteen percent giving three percentage points.
N016d: Business-line betas and sub-activity mappings such as project finance, escrow services, and market making have appeared in December twenty twenty-three, June twenty twenty-five, and December twenty twenty-five.
N017: One frequent slip to avoid: project finance sits inside commercial banking at fifteen percent, not corporate finance at eighteen percent.
N018: Map one quick branch slip: a data-entry clerk types an extra zero on a corporate wire, triggering a regulatory penalty.
N019: The cause is people and process; the effect is regulatory penalty or customer restitution; the event type is execution, delivery, and process management; and the business line is payment and settlement.
N020: Check two definition rules while they are fresh. First, does legal risk sit inside operational risk, or outside it?
(pause 4 seconds)
N021: Inside, while strategic and reputational risk sit outside. Second, which business line and beta hold project finance?
(pause 4 seconds)
N022: Commercial banking at fifteen percent. So operational risk includes legal risk and excludes strategic and reputational risk. We sort it by four causes, six effects, seven Basel event types, and eight business lines at eighteen, fifteen, and twelve percent betas.
[MIND MAP ON SCREEN: lesson-map node 1 "legal in · 7 events · 8 lines"]

**Chapter 2 · Principles and organisation structure**
N023: Now turn from classification to governance, looking at the principles that guide operational risk and who owns each layer inside the bank.
(pause 3 seconds)
N025: In March twenty twenty-one, Basel updated its Principles for the Sound Management of Operational Risk to twelve principles.
N026: RBI's Guidance Note on Operational Risk Management and Operational Resilience expands that to seventeen principles grouped into three pillars.
N027: Those three pillars are Prepare and Protect, Build Resilience, and Learn and Adapt.
N027a: RBI's Guidance Note casts a wide net: it covers every commercial bank, including Small Finance Banks, Payments Banks, Regional Rural Banks, and Local Area Banks.
N027e: Beyond commercial banks, it applies equally to cooperative banks, All-India Financial Institutions, and NBFCs including Housing Finance Companies.
N027b: Under this Guidance Note, operational disruptions stem from events such as cyber attacks, technology failures, natural disasters, pandemics, fraud, or third-party vendor failures.
N027c: Note one common distractor in except questions: routine poor customer service is not treated as an operational disruption event under this resilience framework.
N027d: Scope and disruption-cause except questions on RBI's Guidance Note appeared in the December twenty twenty-four exam.
N028: Inside the bank, governance runs through three lines of defence under the Board and its Risk Management Committee.
N029: At the executive level, the Operational Risk Management Committee, ORMC, coordinates operational risk policy across business units.
N030: Line one is Business Unit Management: branch and product teams own their daily operational risks and controls.
N031: Line two is the independent Operational Risk Management Department, ORMD, alongside Compliance: they design the framework, challenge line one, and track risk metrics.
N032: Line three is Internal Audit. Many officers assume internal audit manages operational risk, yet audit provides independent assurance only and never manages the risk.
N033: Two quick governance checks. First, how many principles sit in RBI's Guidance Note on Operational Risk Management and Operational Resilience?
(pause 4 seconds)
N034: Seventeen principles across three pillars, building on Basel's twelve principles of twenty twenty-one. Second, which line of defence does ORMD occupy?
(pause 4 seconds)
N035: The second line of defence. So Basel gives twelve principles, and RBI gives seventeen across three resilience pillars. Business units manage daily risk, independent ORMD challenges them, and internal audit provides assurance without running the risk.
[MIND MAP ON SCREEN: node 2 "12 + 17 principles · 3 lines"]

**Chapter 3 · Tools: mapping, RCSA, loss data, and KRIs**
N036: With governance clear, look at the five practical tools a bank uses to spot operational risk before losses hit the profit-and-loss account.
(pause 3 seconds)
N038: Tool one is business process mapping: charting every step of a workflow end to end to expose bottlenecks and control gaps.
N039: Tool two is Risk and Control Self-Assessment, RCSA, often paired with scorecards, where teams score inherent risk, control strength, and residual risk.
N039a: Books also turn that score into one number. Multiply probability by impact. Then multiply by the part that the control does not cover. And take the square root, which only brings the product of two scores back to the size of one.
N039b: A teller fraud has probability five and impact eight, and the controls stop twenty-five percent of it. What is the risk level?
(pause 12 seconds)
N039c: Five times eight is forty. Seventy-five percent is left, so thirty. The square root of thirty is about five point four eight.
N039d: The slip is to multiply by the control itself. A stronger control must bring the risk down, never up.
N040: Tool three is operational risk event and loss data, logging internal losses along with near misses and outsourced-agent losses.
N041: Banks plot every loss on a frequency-versus-severity matrix to separate routine small errors from rare catastrophic tail shocks.
N042: Tool four is Key Risk Indicators, KRIs: forward-looking numbers tied to controls, such as failed transaction counts, staff turnover, or overdue reconciliations.
N043: Keep RCSA and KRIs cleanly apart: RCSA is a periodic self-check of controls, whereas KRIs are live early-warning dials that flash before a loss lands.
N044: Think of RCSA as your annual health checkup, and KRIs as your smartwatch heart-rate alert.
N045: Tool five is scenario analysis, where experts stress-test rare, severe tail events and benchmark them against internal and external loss data.
N046: Check these tools briefly. First, which tool tracks live early-warning trends against limits: RCSA, or KRIs?
(pause 4 seconds)
N047: KRIs. Second, why do banks run scenario analysis alongside historical loss data?
(pause 4 seconds)
N048: To capture rare, severe tail events that have not yet occurred in internal history. So a bank works in this order: process mapping, periodic Risk and Control Self-Assessment, frequency-versus-severity loss databases, live Key Risk Indicators, and scenario analysis for the rare shocks.
[MIND MAP ON SCREEN: node 3 "map · RCSA · loss data · KRI · scenario"]

**Chapter 4 · Measurement, mitigation, and operational resilience**
N049: Now move to capital measurement and operational resilience. First, one quick bridge check: which two dimensions classify every loss in a loss database?
(pause 4 seconds)
N050: Frequency and severity. Now the capital for all this. You worked these sums in the operational risk capital class, so we go fast and stop only where the exam sets traps.
N051: Under RBI's in-force rules, Indian commercial banks use the Basic Indicator Approach, BIA: fifteen percent alpha times three-year average positive gross income, dropping any zero or negative year from both sum and count.
N052: For the new Basel Three Standardised Approach, RBI issued the final amendment in October twenty twenty-six, taking effect from first April twenty twenty-seven.
N053: It replaces BIA using a Business Indicator, a scale measure of interest, service, and financial income across twelve, fifteen, and eighteen percent buckets, scaled by an Internal Loss Multiplier that adjusts capital up or down using the bank's own ten-year loss history.
N054: For Basel background knowledge, remember the older Standardised Approach, TSA, using eight business-line betas, and the Advanced Measurement Approach, AMA, built on four inputs: internal loss data, external loss data, scenario analysis, and business environment and internal control factors.
N054a: Remember the one TSA rule that differs from BIA: under TSA, a negative year's total counts as zero, yet you still divide by three.
N055: Do not mix up the insurance rule either: Basel's AMA allowed insurance to cut the capital charge by up to twenty percent, yet that is a Basel AMA rule, not an Indian BIA rule.
N056: In India, insurance complements internal controls such as segregation of duties and dual control, and never substitutes for them.
N057: Finally, operational resilience assumes disruptions will happen: banks map critical operations, oversee third- and fourth-party vendor chains, and test business continuity plans.
N057a: If a bank's Business Continuity Plan is improper or untested, the resulting risk is operational risk, because failed recovery controls stop critical services from running during an outage.
N057b: Never label an improper Business Continuity Plan as strategic risk or liquidity risk; it sits squarely inside operational risk.
N058: Two continuity numbers matter on exam day: Recovery Time Objective, RTO, sets maximum acceptable downtime before systems return, such as four hours; Recovery Point Objective, RPO, sets maximum acceptable data loss, such as fifteen minutes of transactions.
N058c: Check three measurement and resilience facts briefly. First, what is the insurance recognition cap under Basel's Advanced Measurement Approach?
(pause 4 seconds)
N058d: Twenty percent under Basel AMA, and remember it does not apply under India's Basic Indicator Approach.
N058e: Second, in business continuity planning, does Recovery Time Objective measure maximum acceptable downtime, or maximum acceptable data loss?
(pause 4 seconds)
N058f: Maximum acceptable downtime before critical operations must resume.
N058i: Third, what does Recovery Point Objective measure during a disaster recovery test?
(pause 4 seconds)
N058j: The maximum acceptable age of data loss before systems recover. So Indian banks hold fifteen percent BIA capital on positive gross income, with the Basel Three Standardised Approach arriving on first April twenty twenty-seven. Insurance complements controls without an Indian BIA cap. And resilience is tested by recovery speed, RTO, and data tolerance, RPO.

**Trap Cards & Practice**
N060a: Now work a crisp two-step BIA case for Godavari Bank where you derive the capital charge first and then convert it into RWA.
N060b: Godavari Bank reports Gross Income of two hundred and forty crore in Year one, negative thirty crore in Year two, and three hundred crore in Year three.
N060e: Step one: find the BIA operational risk capital charge, remembering to drop the negative Year two from both sum and count.
(pause 12 seconds)
N060f: Two hundred and forty plus three hundred equals five hundred and forty crore, divided by two gives two hundred and seventy crore average positive gross income, times fifteen percent equals forty point five crore.
N060g: Step two: convert that forty point five crore capital charge into Operational Risk RWA by multiplying by twelve point five.
(pause 14 seconds)
N060h: Forty point five times twelve point five equals five hundred and six point two five crore. That twelve point five factor comes from Basel's eight percent minimum capital floor, never one hundred over nine.
N061: One quick event check before our exam round: a bank's core banking system crashes for six hours. Which Basel event type is that?
(pause 4 seconds)
N062: Business disruption and system failures.
(pause 4 seconds)
N064a: Six questions in the paper's own style now. Question one: a forex dealer instructed to sell two lakh fifty thousand euros accidentally enters a buy order in the system. Name the error type and Basel event category.
(pause 6 seconds)
N064b: Execution error under Execution, Delivery, and Process Management, because reversing a trade direction is an internal order-execution failure.
N064c: Question two, three brief statements. One: technology risk and cyber hacking fall under operational risk. Two: strategic risk is part of Basel's operational risk definition. Three: an untested Business Continuity Plan creates operational risk. Which statements are right?
(pause 12 seconds)
N064d: Statements one and three only, because Basel explicitly excludes strategic and reputational risk from operational risk.
N064e: Question three: in RBI's three lines of defence, which line owns day-to-day operational controls?
(pause 4 seconds)
N064f: The first line, business unit management, while independent risk management is the second line and internal audit is the third.
N064g: Question four, no options: under Basel's Standardised Approach for Operational Risk, what is the difference in percentage points between the beta for Corporate Finance and the beta for Retail Brokerage?
(pause 8 seconds)
N064h: Six percentage points, because Corporate Finance carries an eighteen percent beta and Retail Brokerage carries a twelve percent beta.
N064i: Question five: a bank earns fees as paying agent on a corporate bond issue and from underwriting a public share issue. Name the two business lines and their betas.
(pause 8 seconds)
N064j: Agency Services at fifteen percent for the paying agent role, and Corporate Finance at eighteen percent for underwriting.
N064m: Question six: which capital approach must Indian commercial banks adopt for operational risk from first April twenty twenty-seven?
(pause 4 seconds)
N064n: The new Basel Three Standardised Approach built on the Business Indicator.

**Map Recap & Close**
N065: Say the seven events, the three lines and the tools to yourself while the map is still empty. First box: what is inside operational risk, and what stays out?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty boxes]
(pause 6 seconds)
N066: Legal risk sits inside while strategic and reputational sit outside, mapped across four causes, six effects, seven event types, and eight business lines at eighteen, fifteen, and twelve percent betas. Next two boxes: who guards it, and with which tools?
[MIND MAP ON SCREEN: node 1 fills]
(pause 5 seconds)
N067: Twelve Basel principles and seventeen RBI principles across three resilience pillars, and three lines of defence. The tools are process mapping, RCSA, loss data, live KRIs, and scenario analysis. And the last box: capital, and getting back on our feet?
[MIND MAP ON SCREEN: node 2 fills, then node 3 on "the tools"]
(pause 4 seconds)
N068: Fifteen percent BIA in force today, Basel Three Standardised Approach arriving first April twenty twenty-seven, controls backed by insurance, and tested BCP with RTO and RPO.
[MIND MAP ON SCREEN: node 4 fills "BIA 15 % · 1 Apr 2027 SA · RTO · RPO"; the whole map glows once; the Module B map gets branch 7 "Operational risk"]
(pause 1 seconds)
N069: One short exercise to carry to next class: jot down all seven Basel event types from memory with one real branch example beside each.
N070: Next class we enter liquidity risk: a rumour on WhatsApp, a Monday morning branch queue, and why a profitable bank can still fail.
N071: A forged cheque, a dead ATM network, a flooded data centre: you can now name, measure and plan for each. Step away from the screen for a while; next class, we meet a bank that is profitable yet runs short of cash.

## The questions
145. (B11b) Minimum Retention Requirement (MRR) for originators of Residential Mortgage-Backed Securities (RMBS)
148. (B11b) Meaning and RBI requirement for MRR in securitization [figures: <=24 months: 5%; >24 months or bullet: 10%; RMBS: 5%]
170. (B11b) Features of Cash Management Bills (CMBs)
202. (B11b) Minimum Retention Requirement (MRR) for originators in RMBS with maturity less than 24 months [figures: <24 months]
218. (B11b) Which statement is NOT true regarding Cash Management Bills (CMBs) [figures: <91 days]
227. (B11b) MRR percentage of book value under RBI Securitization Master Direction (24 Sep 2021) for underlying loans with maturity <=24 months [figures: <=24 months]
246. (B11b) Minimum Retention Requirement (MRR) for loans <=24 months vs >24 months [figures: <=24 months; >24 months]
412. (B11b) Cash Management Bills (CMBs) and CRR/SLR case study
431. (B11b) MRR percentage in securitization and case study on provisions & PCR
459. (B11b) MRR percentage for residential mortgage-backed securities (under 24 months) in securitization [figures: < 24 months]
513. (B11b) Minimum Retention Requirement (MRR) for residential mortgage-backed securities originator under RBI securitization guidelines
655. (B11b) Question on Credit Linked Notes (CLNs).
1195. (B11b) Under RBI's securitization framework, what is the Minimum Retention Requirement (MRR) for loans with original maturity of more than 24 months? [figures: Maturity > 24 months]
1265. (B11b) Under RBI's Master Direction (24 Sep 2021) on Securitization, what is the MRR for loans with original maturity of 24 months or less? [figures: Maturity <= 24 months]
1267. (B11b) Identify correct statements regarding Certificates of Deposit (CDs). [figures: Min Rs 5 lakh; maturity 7 days to 1 year]
1271. (B11b) What is the maturity period of Cash Management Bills (CMBs)?
1292. (B11b) What is the Minimum Retention Requirement (MRR) for residential mortgage-backed securities (RMBS)?
1496. (B11b) Under RBI Master Direction on Securitisation (24 Sep 2021), what is the Minimum Retention Requirement (MRR) for loans with original maturity of 24 months or less? [figures: Original maturity <= 24 months]
1498. (B11b) Which statements about Certificates of Deposit (CDs) are correct (negotiable instrument with higher rate than regular deposits, Rs 5 lakh minimum, 7 days to 1 year maturity)? [figures: Min Rs 5 lakh; 7 days to 1 year]
1536. (B11b) What is the Minimum Retention Requirement (MRR) percentage for securitization? [figures: 24 months or less; >24 months; MBS]
1556. (B11b) Which statement is NOT true about Cash Management Bills (CMBs)? [figures: Maturity < 91 days]
1611. (B11b) Without-options question: What is the Minimum Retention Requirement (MRR) percentage in securitization? [figures: MBS / <=24 months]
1612. (B11b) Question on the features of Cash Management Bills (CMBs). [figures: Maturity < 91 days]
1636. (B11b) What is the Minimum Retention Requirement (MRR) percentage for securitization?
1672. (B11b) Question on Cash Management Bills (CMBs) maturity and SLR eligibility. [figures: Maturity < 91 days]
1712. (B11b) Question on Minimum Retention Requirement (MRR).
1738. (B11b) What is the Minimum Retention Requirement (MRR) for maturity <= 24 months versus > 24 months? [figures: <=24 months; >24 months]
1758. (B11b) Question on features of Cash Management Bills (CMBs) with 4-5 options. [figures: Maturity < 91 days (3 months)]
1823. (B11b) Minimum Retention Requirement (MRR) in securitization for RMBS/mortgage-backed securities and NBFCs [figures: 5% for RMBS / tenure < 2 years; 10% for tenure > 2 years]
1847. (B11b) Differences between Credit Default Swap (CDS) and Total Return Swap (TRS) under credit derivatives
2158. (B11b) Question on credit risk mitigation
2194. (B11b) Minimum Retention Requirement (MRR) for housing mortgage securitization
2255. (B11b) Which statement is NOT true regarding Cash Management Bills (CMBs) (maturity <91 days, temporary GoI cash mismatch, CRR eligibility, SLR eligibility)? [figures: Maturity < 91 days]
2260. (B11b) What is the motive of a protection buyer (originator of a credit asset) in a credit derivative?
2304. (B11b) Under RBI securitisation norms, what is the default Minimum Retention Requirement (MRR) for originators in Residential Mortgage-Backed Securities (RMBS)?
2305. (B11b) Calculate total MRR under RBI Master Direction on Securitisation 2021 across a bullet-repayment loan, an RMBS pool, and a loan with maturity under 24 months. [figures: Rs 500 cr bullet (10%); Rs 500 cr RMBS (5%); Rs 500 cr <24m maturity (5%)]
2347. (B11b) Difference between Credit Linked Notes (CLN) and Credit Default Swaps (CDS), and definition of Economic Equity Ratio.
2375. (B11b) What is a transaction in which financial securities are issued against cash flows generated from a pool of assets called?
70. (B12) A treasury dealer instructed to buy USD 100 from a customer mistakenly enters a sell transaction in the system; what type of error is this? [figures: USD 100]
156. (B12) Key risks treasury should evaluate before investing in a new forex trading platform
188. (B12) Technology risk falls under which risk category
190. (B12) Improper Business Continuity Plan (BCP) falls under which type of risk
863. (B12) Which risk category includes strategic risk
893. (B12) Fill-in-the-blank question on percentage of market risk and operational risk
999. (B12) Treasury dealer instructed to buy USD 100 mistakenly enters a sell transaction in the system; identify the error type [figures: USD 100]
1006. (B12) Risk report case study Q5: Which risk is indicated by disruptions from internal processing system failures?
1042. (B12) Operational risk question: dealer executes a sell instead of a buy order; identify the error category
1127. (B12) Under the Standardized Approach for Operational Risk, what is the difference between the beta factors of Payment & Settlement and Agency Services? [figures: Payment & Settlement 18%; Agency Services 15%]
1192. (B12) Under Basel's Standardized Approach for Operational Risk, under which business line does Project Finance fall?
1194. (B12) Under the Standardized Approach for Operational Risk, under which Level 1 business line do Escrow Services fall?
1210. (B12) What is the beta factor for Commercial Banking under the Standardized Approach for Operational Risk?
1211. (B12) What is the beta factor for Corporate Finance under the Standardized Approach for Operational Risk?
1221. (B12) Under which of the 8 Operational Risk business lines do Escrow Services offered by a bank fall?
1223. (B12) Which of the following is an example of effect-based classification of operational risk events under the earlier approach?
1259. (B12) Operational Risk is caused by which situations?
1379. (B12) Calculate the estimated level of operational risk using sqrt(Probability x Impact x (1 - Control)) given probability 6, financial impact 6, and internal control effectiveness 40%. [figures: Probability = 6; Impact = 6; Internal control = 40%]
1407. (B12) Which of the following are included in operational risk (fraud, hacking/cyber risk, process failure)?
1490. (B12) Operational risk is caused by which situations (inadequate/failed internal processes, people errors, external events)?
1773. (B12) Technology risk falls under which type of risk?
1776. (B12) If a Business Continuity Plan (BCP) is not properly implemented, which type of risk arises?
1848. (B12) Operational risk categories and commercial banking beta factor applied to gross income
1959. (B12) Questions on Market Risk, Operational Risk, and Yield Curve Risk
2234. (B12) Under RBI Guidance Note on Operational Risk Management and Operational Resilience, operational disruption in REs can arise from all EXCEPT which?
2235. (B12) Which entities fall under the scope of RBI's Guidance Note on Operational Risk Management?
2302. (B12) Which activity falls under the Trading and Sales business line for operational risk?
