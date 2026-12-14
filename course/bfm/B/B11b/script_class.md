# B11b · "Credit risk passed on: CRM, securitisation, credit derivatives" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-12-02. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain words; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B11b (builds on B06, B11; leads to C08; v3 additions (6)–(10)).
* Facts: B5.7-B5.9_C7.3_B11b.md only; rows cited as [F1] in the cue sheet.
* Greeting / goodbye (unique in course): "Good to have you back, everyone. Last time we controlled the loan book; today we pass the risk on." / "That's credit risk passed on—and the pieces that stay behind. Rest up, and I'll see you in the next class."


---

## Warm-up & Opening

N001 · Good to have you back, everyone. Last time we controlled loans; today we pass risk on.
> 1 S: notebook page; title card "B11b · Credit risk passed on" · 2 N: rule-version badge "RBI Rules as at 31 December 2026"


N002 · First, let's check the homework from last class. A bank has ten thousand crore Tier One capital and lends two thousand one hundred crore.
> 1 S: homework check card "Tier 1 = ₹10,000 cr · Exposure = ₹2,100 cr"


N003 · Two thousand one hundred over ten thousand is twenty-one per cent. That crosses the twenty per cent limit, so only the Board's exceptional approval, up to twenty-five per cent, allows it.
> 1 N: "21.00% > 20% normal limit → needs Board +5% exception ✓"


N004 · Securitisation sums and credit derivative rules come up in almost every recent paper, so this one matters.
> 1 S: phone "silent" icon + IIBF calculator icon


N005 · Picture a bank holding a large home-loan portfolio, while a mutual fund wants steady housing returns.
> 1 S: bank vault full of home loans; mutual fund across the counter


N006 · Can the bank sell that credit risk, walk away completely clean, and forget those loans? Keep your answer.
> 1 N: question "Sell the risk and walk away clean?" · H: 3 s

## Chapter 1 · CRM at two levels and the risks it leaves behind

N007 · Let's start with a belief I hear a lot. Once I take collateral or a guarantee, the credit risk is zero.
> 1 S: chapter title "1 · CRM at two levels and residual risks" · 2 N: thought bubble "Collateral = zero risk?"


N008 · It reduces credit risk, yes. But it never leaves zero risk behind. Let's see why.
> 1 B: strike through "zero risk"


N009 · Banks use credit risk mitigation at two levels. At the transaction level, you take eligible collateral or net deposits against loans.
> 1 S: two-box diagram · left box "Transaction CRM: collateral · netting · guarantees" [F1][F2]


N010 · You can also obtain a direct, explicit, irrevocable, and unconditional guarantee for that single exposure.
> 1 B: highlight "direct, explicit, irrevocable, unconditional" [F2]

N010a · When a bank takes eligible financial collateral under the Basel Three comprehensive approach, it cannot deduct full market value because asset prices and exchange rates move.
> 1 N: "Collateral: haircut, not full value"

N010b · Instead, the bank applies haircuts: it raises the exposure by an exposure haircut, cuts collateral value by a collateral haircut, and deducts an eight per cent currency-mismatch haircut if the loan and collateral are in different currencies.
> 1 N: "He ↑ exposure · Hc ↓ collateral · Hfx 8 %"

N010c · In formula terms, adjusted exposure equals exposure times one plus the exposure haircut, minus collateral times one minus the collateral haircut minus the currency-mismatch haircut, floored at zero.
> 1 S: formula board "E* = E(1 + He) − C(1 − Hc − Hfx), ≥ 0"

N010d · Take a quick example: a one hundred crore rupee loan with zero exposure haircut is backed by eighty crore of eligible rupee corporate bonds carrying a twelve per cent collateral haircut.
> 1 S: "Loan 100 · bonds 80 · Hc 12 %"

N010e · Press eighty, multiply by twelve, per cent: nine point six crore haircut; eighty minus nine point six leaves seventy point four crore of effective collateral, so adjusted exposure drops to twenty-nine point six crore.
> 1 S: "80 − 9.6 = 70.4 · E* = 29.6"

N010f · Credit risk mitigation and collateral haircut adjustments have come up in past exams, including December twenty twenty-three and July twenty twenty-four.
> 1 C: badge "Asked: Dec 2023 · Jul 2024"

N010g · Watch the trap: candidates often forget to deduct the extra eight per cent currency-mismatch haircut when a rupee loan is backed by dollar collateral, or they subtract the haircut from the exposure instead of reducing the collateral.
> 1 C: trap card "Forgot Hfx 8 % ✗"


N011 · At the portfolio level, you pass pool risk to others using loan transfers, securitisation, or credit derivatives.
> 1 S: right box "Portfolio CRM: loan transfers · securitisation · credit derivatives" [F1]


N012 · [seriously] Here is the catch: when you push credit risk out the front door, four residual risks enter through operational gaps.
> 1 S: four doors opening behind the bank [F3]


N013 · First, legal risk: the guarantee wording fails in court. Second, operational risk: staff miss a margin call or delay seizing the asset.
> 1 N: "1. Legal risk · 2. Operational risk" [F3]


N014 · Third, liquidity risk: nobody wants to buy your pledged asset during a crisis. Fourth, market risk: collateral value crashes below the loan amount.
> 1 N: "3. Liquidity risk · 4. Market risk" [F3] · 2 B: box all four under "Pillar 2 ICAAP"


N015 · Two questions before securitisation. Answer before I do. One. Name the two levels of credit risk mitigation.
> 1 S: card "Q1: Two levels of CRM?" · H: 3 s


N016 · Transaction level and portfolio level. Two: a borrower defaults, and the pledged shares fall forty per cent before sale. Which residual risk is that?
> 1 N: "Transaction & Portfolio ✓" · 2 S: card "Q2: Collateral falls 40% before sale?" · H: 3 s


N017 · Market risk, along with liquidity risk if you cannot sell quickly.
> 1 N: "Market risk (+ Liquidity risk) ✓"


N018 · So C-R-M cuts credit risk, but leaves legal, operational, liquidity and market risk behind.
> 1 S: chapter card "CRM = 2 levels · 4 residual risks (Pillar 2)"

## Chapter 2 · Securitisation, MRR, MHP, and two sums

N019 · Now securitisation. But first: which four leftover risks must Pillar two cover when a bank uses C-R-M?
> 1 S: chapter title "2 · Securitisation, MRR & MHP" · 2 N: recall prompt "4 residual risks?" · H: 3 s


N020 · Legal, operational, liquidity, and market risk. Now back to that bank bursting with home loans.
> 1 N: "Legal · Operational · Liquidity · Market ✓"


N021 · In securitisation, the bank sells a pool of performing loans to a bankruptcy-remote Special Purpose Entity, or SPE.
> 1 S: loan basket moves from Bank to SPE box ("bankruptcy-remote") [F4]


N022 · The SPE slices the cash flows into at least two tranches. Senior, mezzanine, and equity. And sells Asset-Backed or Mortgage-Backed Securities to investors.
> 1 S: waterfall slicing pool into Senior, Mezzanine, Equity tranches (ABS/MBS) · 2 N: "Min note size = ₹1 crore" [F4][F8]


N023 · Not every loan can enter that basket. RBI prohibits re-securitisation, synthetic deals, credit-card pools, and restructured loans in their cooling period.
> 1 S: red stamp "PROHIBITED: re-securitisation · synthetic · revolving · restructured" [F5]


N024 · Loans with residual maturity under three hundred sixty-five days are also barred from securitisation.
> 1 N: "Residual maturity < 365 days = PROHIBITED" [F5]


N025 · And the bank cannot walk away empty-handed. RBI requires retained risk share, called the Minimum Retention Requirement, or MRR.
> 1 S: rule card "MRR = Skin in the game" [F6]


N026 · Write this down, because the exam tests it every term. MRR is five per cent of book value for original maturity up to twenty-four months.
> 1 S: MRR table row 1: "Original maturity ≤ 24 months → 5%" [F6]


N027 · It is ten per cent for original maturity over twenty-four months, and ten per cent for bullet loans.
> 1 S: MRR table row 2: "> 24 months OR bullet → 10%" [F6]


N028 · Here is the classic exception: Residential Mortgage-Backed Securities. Home loans. Need only five per cent MRR, whatever the maturity.
> 1 S: MRR table row 3 (green highlight): "RMBS (home loans) → 5% regardless of maturity" [F6]

N028a · Under RBI's September twenty twenty-one Securitisation Master Direction, these exact same five per cent and ten per cent MRR slabs apply equally to NBFCs and other regulated lending institutions acting as originators, not only commercial banks.
> 1 N: "Same MRR slabs for NBFCs"

N028b · MRR percentages for short-tenor pools, long-tenor pools, and RMBS have come up in past exams in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-five.
> 1 C: badge "Asked: Jun 2023 · Dec 2023 · Dec 2024 · Jun 2025"

N028c · Watch how the examiner frames this: December twenty twenty-three had a without-options typed MRR question, and RMBS stems routinely mention a twenty-year tenor or an NBFC originator to bait you into picking ten per cent instead of five per cent.
> 1 C: trap card "RMBS = 5 % even at 20 years"


N029 · One more rule on securitisation exposures: total originator exposure cannot cross twenty per cent, and an Interest-Only strip never counts toward MRR.
> 1 N: "Originator cap ≤ 20% · IO strip / excess spread excluded from MRR" [F7][F8]


N030 · Also, a bank may give a short-term liquidity facility for timing gaps. If drawn over ninety days, it turns NPA with full provision.
> 1 N: "Liquidity facility drawn > 90 days → NPA + 100% provision" [F9]


N031 · What if the bank simply assigns loans directly instead of securitising? Then it must wait out the Minimum Holding Period, or MHP.
> 1 S: MHP card "Direct loan transfer (Assignment / Novation / Participation)" [F10]


N032 · MHP is three months for loans up to two years tenor, and six months for loans over two years, from CERSAI registration.
> 1 N: "Tenor ≤ 2 yrs → 3 months · Tenor > 2 yrs → 6 months (factoring ≤ 90d exempt)" [F10]


N033 · Let's solve two MRR sums on the calculator. Sum one: a bank securitises four hundred crore of thirty-six-month auto loans. What is the minimum MRR?
> 1 S: Sum 1 card "Auto loans ₹400 cr · original maturity 36 months"


N034 · Thirty-six months exceeds twenty-four months, so MRR is ten per cent. Press four hundred, multiply by ten, per cent: forty crore.
> 1 S: calculator keys "400 × 10 % =" · 2 B: boxed answer "₹40.00 crore"


N035 · Sum two: the same bank securitises six hundred crore of twenty-year housing loans as RMBS. What is the minimum MRR now?
> 1 S: Sum 2 card "Housing loans ₹600 cr · 20-year RMBS"


N036 · Even though twenty years exceeds twenty-four months, RMBS takes the five per cent exception. Press six hundred, multiply by five, per cent: thirty crore.
> 1 S: calculator keys "600 × 5 % =" · 2 B: boxed answer "₹30.00 crore"


N037 · Notice how thirty crore on six hundred crore is actually less than forty crore on four hundred crore. Housing gets the break.
> 1 G: compare "₹40 cr (Auto) vs ₹30 cr (RMBS)"

N037a · Now let's work a full branch case in today's exam style, where you first filter out an ineligible pool and derive intermediate totals before answering.
> 1 C: title card "Case: four pools"

N037b · A bank's treasury desk proposes securitising one thousand five hundred crore across four pools: Pool A is four hundred fifty crore of thirty-month bullet-repayment corporate loans; Pool B is five hundred twenty crore of fifteen-year residential housing loans as RMBS; Pool C is three hundred thirty crore of eighteen-month commercial vehicle loans; and Pool D is two hundred crore of credit-card receivables.
> 1 N: "A 450 bullet 30 m · B 520 RMBS · C 330 18 m · D 200 credit cards"

N037c · Step one: derive the total eligible securitised book value. Check every pool against RBI's exclusions before you add.
> 1 C: card "Step 1: eligible book?" · H: 4 s

N037d · Pool D is a credit-card pool, which R-B-I does not allow to be securitised; press four hundred fifty, plus five hundred twenty, plus three hundred thirty, equals one thousand three hundred crore of eligible loans.
> 1 S: "D out · 450 + 520 + 330 = 1,300"

N037e · Step two: derive the minimum MRR for each eligible pool and find the total MRR across the transaction.
> 1 C: card "Step 2: MRR?" · H: 5 s

N037f · Pool A is over twenty-four months and a bullet loan, so it takes ten per cent: press four hundred fifty, multiply by ten, per cent, equals forty-five crore.
> 1 S: "A 10 % = 45"

N037g · Pool B is RMBS, so despite the fifteen-year tenor it takes five per cent: press five hundred twenty, multiply by five, per cent, equals twenty-six crore.
> 1 S: "B 5 % = 26"

N037h · Pool C has eighteen-month original maturity, within twenty-four months, so it takes five per cent: press three hundred thirty, multiply by five, per cent, equals sixteen point five crore.
> 1 S: "C 5 % = 16.5"

N037i · Add all three: press forty-five, plus twenty-six, plus sixteen point five, equals eighty-seven point five crore total minimum MRR.
> 1 S: "Total 87.5"

N037j · Step three: given RBI's twenty per cent cap on total originator exposure, how much additional exposure headroom remains for a liquidity facility or credit enhancement?
> 1 C: card "Step 3: headroom under 20 %?" · H: 5 s

N037k · Press one thousand three hundred, multiply by twenty, per cent, equals two hundred sixty crore maximum exposure; press two hundred sixty, minus eighty-seven point five, equals one hundred seventy-two point five crore of remaining headroom. Notice how missing the ineligible Pool D in step one would have ruined every number that followed.
> 1 S: "260 − 87.5 = 172.5"


N038 · Two questions on securitisation. One. A bank securitises two hundred crore of eighteen-month tractor loans. What is the M-R-R?
> 1 S: card "Q1: ₹200 cr · 18-month tractor loans → MRR?" · H: 3 s


N039 · Ten crore. Five per cent, because eighteen months is within twenty-four months. Two: how long is MHP for a three-year loan before assignment?
> 1 N: "₹10 crore (5%) ✓" · 2 S: card "Q2: MHP for 3-year loan?" · H: 3 s


N040 · Six months. So the M-R-R is five per cent up to twenty-four months or for R-M-B-S, and ten per cent above.
> 1 N: "6 months ✓" · 2 S: chapter card "MRR: 5% (≤24m or RMBS) · 10% (>24m/bullet) · MHP: 3m / 6m"

## Chapter 3 · CDS, TRS, CLN, and Credit Spread Options

N041 · Now credit derivatives. But first. If a liquidity facility in a securitisation stays drawn beyond ninety days, what happens to it?
> 1 S: chapter title "3 · Credit Derivatives Mechanics" · 2 N: recall prompt "Liquidity facility >90 days?" · H: 3 s


N042 · It becomes NPA with a hundred per cent provision. Now let's look at the third way to pass risk on: credit derivatives.
> 1 N: "NPA + 100% provision ✓"


N043 · Picture a Credit Default Swap, or CDS, as an umbrella held over a corporate bond. The protection buyer pays a regular fee in basis points.
> 1 S: umbrella ("CDS") over a corporate bond; fee arrows from Buyer to Seller [F11]


N044 · If a credit event hits. Like bankruptcy or payment default. The protection seller pays up via physical, cash, or FIMMDA-auction settlement.
> 1 N: "Credit event → Physical / Cash / Auction settlement (FIMMDA DC)" [F11]


N045 · Does a C-D-S transfer market price risk too? Many officers think so. It doesn't. A C-D-S transfers credit risk only, and the bond stays on the books.
> 1 B: highlight "CDS = Credit risk ONLY"


N046 · Compare that with a Total Return Swap, or TRS. Here, the payer passes all coupons and price gains to the receiver.
> 1 S: two-way swap diagram "TRS: Total return (coupon + price) ↔ Floating rate + spread" [F12]


N047 · In return, the receiver pays a floating benchmark rate plus a spread, and absorbs any price drop or default loss.
> 1 N: "TRS = Credit + Market risk" [F12]

N047a · The difference between a CDS and a TRS, along with why a protection buyer enters a credit derivative, has come up in past exams, including December twenty twenty-three.
> 1 C: badge "Asked: Dec 2023"

N047b · Watch the phrasing trap: the protection buyer's motive in a CDS is to transfer credit risk while keeping the underlying loan and client relationship on the balance sheet, not to sell the asset or shift market price risk.
> 1 C: trap card "CDS buyer keeps the loan, sheds credit risk"


N048 · Next is a Credit Linked Note, or CLN. A bond with a CDS built inside it.
> 1 S: card "CLN = Funded note + embedded CDS" [F13]


N049 · Because the investor pays cash upfront, there is a double trap: the buyer carries both reference entity risk and issuer risk.
> 1 N: "Double risk: Reference entity + CLN issuer (Indian banks barred from issuing CLNs)" [F13]


N050 · In India, banks cannot issue CLNs, though you still need the concept. Fourth is a Credit Spread Option, or CSO.
> 1 S: card "Credit Spread Option: pays when credit spread widens past strike" [F14]

N050a · Credit Linked Notes and how they differ from an unfunded CDS have come up in past exams, including June twenty nineteen and December twenty twenty-six.
> 1 C: badge "Asked: Jun 2019 · Dec 2026"

N050b · Watch the contrast trap: an unfunded CDS involves periodic basis-point fees and reference-entity risk only, whereas a funded CLN requires upfront cash and exposes the buyer to both the issuer and the reference entity.
> 1 N: "CDS unfunded · CLN funded, double risk"


N051 · A CSO pays out when a borrower's credit spread widens beyond a strike, even before any default happens.
> 1 G: spread curve widening above strike line


N052 · Now compare credit derivatives with insurance, bank guarantees, and Letters of Credit. Insurance needs insurable interest and cannot be traded.
> 1 S: 3-column table "Insurance (insurable interest, IRDAI) · BG/LC (named obligor trade) · CDS/TRS (tradable, novation)" [F15]


N053 · Bank guarantees and LCs back a specific obligor's promise. By contrast, credit derivatives are standardised, unwindable by novation, and non-retail users need no underlying bond.
> 1 G: highlight "Non-retail CDS: no insurable interest required"


N054 · Two questions on the instruments. One. Which instrument transfers both credit risk and market risk? C-D-S or T-R-S?
> 1 S: card "Q1: Credit + Market risk → CDS or TRS?" · H: 3 s


N055 · TRS. Two: why is a Credit Linked Note riskier than an unfunded CDS for the protection seller?
> 1 N: "TRS ✓" · 2 S: card "Q2: Extra risk in CLN?" · H: 3 s


N056 · The CLN buyer faces issuer default risk on top of reference risk. Remember: CDS moves credit alone; TRS moves credit plus market risk.
> 1 N: "Issuer counterparty risk + Reference risk ✓" · 2 S: chapter card "CDS = credit · TRS = credit + market · CLN = funded (double risk)"

## Chapter 4 · Who may deal under the 2026 rules

N057 · Now India's rules. But first: may an Indian bank issue credit linked notes?
> 1 S: chapter title "4 · Credit Derivatives Rules (2026)" · 2 N: recall prompt "May Indian banks issue CLNs?" · H: 3 s


N058 · No, RBI does not permit Indian banks to issue CLNs. Now let's check RBI's Credit Derivatives Directions twenty twenty-six, updated in September twenty twenty-six.
> 1 N: "No ✓" · 2 S: rule card "Credit Derivatives Directions, 2026 (updated 22 Sep 2026)" [F16]


N059 · First big change: earlier rules only allowed single-name CDS; the twenty twenty-six rules allow both CDS and TRS, plus exchange-traded contracts.
> 1 N: "2022: single-name CDS → 2026: CDS + TRS" [F16]


N060 · Second, who can be a market-maker? Scheduled Commercial Banks, Standalone Primary Dealers, Upper and Middle Layer NBFCs including HFCs, and AIFIs.
> 1 S: two-box chart · Green "Market-makers: SCBs, SPDs, UL/ML NBFCs (incl. HFCs), AIFIs" [F17]


N061 · Watch the exam trap: Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot act as market-makers.
> 1 S: Red box "EXCLUDED market-makers: SFBs · Payment Banks · LABs · RRBs" [F17]


N062 · Third, who is a non-retail user? NBFCs, insurers, pension funds, mutual funds, AIFs, FPIs, and qualifying resident companies.
> 1 S: card "Non-retail companies: Net worth ≥ ₹500 cr OR Turnover ≥ ₹1,000 cr (2026 added turnover)" [F18]


N063 · A resident company qualifies with five hundred crore net worth or one thousand crore turnover. That turnover route was added in twenty twenty-six.
> 1 B: highlight "₹500 cr Net Worth OR ₹1,000 cr Turnover" [F18]


N064 · Everyone else is retail. And individuals are completely barred from both CDS and TRS.
> 1 N: "Individuals = PROHIBITED from CDS & TRS" [F19]


N065 · Resident retail entities can buy protection only to hedge an existing asset, while resident non-retail users can now buy CDS or TRS for any purpose.
> 1 N: "Retail: hedging only · Non-retail: any purpose (2026 widening)" [F19]


N066 · Insurers, pension funds, mutual funds, AIFs, and FPIs may also sell CDS protection, with FPI sales capped at five per cent of corporate bond stock.
> 1 N: "FPI CDS protection sold ≤ 5% of corporate bond stock" [F20]


N067 · Eligible reference assets are money market instruments, rated rupee corporate bonds, and unrated infra SPV bonds. Even with call or put options.
> 1 S: reference asset box · Green "MM debt · Rated INR corp bonds · Unrated infra SPV bonds (callable/puttable OK)" [F21]


N068 · Asset-backed securities, mortgage-backed securities, structured or guaranteed bonds, and convertible bonds are strictly excluded. And market-makers report OTC trades to CCIL within thirty minutes.
> 1 S: Red "EXCLUDED: ABS/MBS · structured/guaranteed · convertibles" · 2 N: "CCIL reporting ≤ 30 min" [F21][F22]

N068a · Watch two examiner traps on India's twenty twenty-six rules: NOT or EXCEPT questions slip Small Finance Banks, Payment Banks, or convertible bonds into permitted lists, and old-vs-new traps ignore that TRS and the one thousand crore corporate turnover route are now allowed.
> 1 C: trap card "SFB · PB ✗ · TRS ✓ now"

N068b · Always check whether a corporate bond in the stem is callable or convertible: callable and puttable corporate bonds are eligible reference assets, while convertible bonds, ABS, and MBS are strictly barred.
> 1 N: "Callable ✓ · convertible, ABS, MBS ✗"

N069 · [lightly] That thirty-minute CCIL clock runs faster than a branch tea break.
> 1 S: clock icon "30 min → CCIL"


N070 · So: individuals are out, S-F-Bs aren't market-makers, and A-B-S or convertibles can't be reference assets.
> 1 S: chapter card "No individuals · No SFB market-makers · No ABS/convertibles"

## Trap Cards & Practice

N071 · Two trap cards before practice. Trap one: twenty-year housing loans in RMBS.
> 1 S: Trap Card 1 "20-year RMBS?"


N072 · Some pick ten per cent MRR because twenty years exceeds twenty-four months. Wrong: RMBS is always five per cent.
> 1 N: "Wrong: 20-yr RMBS → 10% · Right: RMBS = 5% always" [F6]


N073 · Trap two: Small Finance Banks as CDS market-makers. Some say yes because they are scheduled banks. Wrong: SFBs, Payment Banks, LABs, and RRBs are explicitly excluded.
> 1 S: Trap Card 2 "Wrong: SFB = market-maker · Right: SFBs/PBs/LABs/RRBs excluded" [F17]


N074 · Pause now and test yourself on three questions. One: a bank securitises three hundred crore of thirty-month SME term loans. Find the MRR.
> 1 S: Practice Q1 "₹300 cr · 30-month SME loans → MRR?" · H: 5 s


N075 · Thirty months is over twenty-four months, so MRR is ten per cent: thirty crore. Two: can a Small Finance Bank act as a CDS market-maker?
> 1 N: "Q1: ₹30.00 crore (10%) ✓" · 2 S: Practice Q2 "Can an SFB be a CDS market-maker?" · H: 4 s


N076 · No, Small Finance Banks are excluded. Three: which of these cannot be a CDS reference obligation. A callable corporate bond or a convertible bond?
> 1 N: "Q2: No ✓" · 2 S: Practice Q3 "Callable bond vs Convertible bond?" · H: 4 s


N077 · The convertible bond is excluded; callable corporate bonds are permitted.
> 1 N: "Q3: Convertible bond excluded ✓"

## Map Recap & Close

N078 · Let's read our finished map from top to bottom. Credit risk passed on has four branches.
> 1 S: full mind map B11b

N077a · Now let's run a seven-question past-exam round with fresh numbers and mixed exam formats. Question one, no options: an NBFC securitises seven hundred forty crore of twenty-five-year residential home loans as RMBS; type the exact minimum MRR in crore.
> 1 C: title card "Past-exam round" · 2 C: "Q1: NBFC RMBS 740" · H: 5 s

N077b · Thirty-seven crore: RMBS always carries five per cent MRR regardless of maturity, and the same RBI slab applies to NBFCs, so seven hundred forty times five per cent is thirty-seven.
> 1 S: answer "✓ 37 cr"

N077c · Question two, no options: a bank securitises two hundred eighty crore of thirty-six-month bullet-repayment loans and three hundred sixty crore of fifteen-month gold-loan pools; type the total minimum MRR in crore.
> 1 C: card "Q2: 280 bullet 36 m + 360 15 m" · H: 6 s

N077d · Forty-six crore: bullet loans require ten per cent, giving twenty-eight crore, and fifteen-month loans require five per cent, giving eighteen crore, which sums to forty-six crore.
> 1 S: answer "✓ 28 + 18 = 46"

N077e · Question three, statements one, two, and three: one, a CDS transfers credit risk while the bond stays on the protection buyer's books; two, a TRS transfers both credit risk and market price risk; three, a CDS also passes coupon gains to the protection seller. Which statements are correct?
> 1 C: card "Q3: CDS / TRS statements" · H: 5 s

N077f · Statements one and two only: a CDS transfers credit risk alone without passing coupons or market price changes, while a TRS transfers both credit and market risk.
> 1 S: answer "✓ 1 and 2"

N077g · Question four: under RBI's twenty twenty-six Credit Derivatives Directions, all of the following can act as CDS market-makers EXCEPT which one. A Standalone Primary Dealer, an Upper Layer NBFC, an All India Financial Institution, or a Small Finance Bank?
> 1 C: card "Q4: NOT a market-maker?" · H: 4 s

N077h · A Small Finance Bank: RBI explicitly excludes Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks from acting as market-makers.
> 1 S: answer "✓ Small Finance Bank"

N077i · Question five, short case: a corporate treasurer proposes buying a Credit Linked Note issued by an Indian scheduled bank to earn a higher yield than an unfunded CDS. Identify the two flaws in this plan.
> 1 C: card "Q5: buy a bank-issued CLN?" · H: 5 s

N077j · First, Indian banks are not permitted to issue CLNs; second, a CLN investor pays cash upfront and takes double default risk on both the reference entity and the note issuer.
> 1 S: answer "✓ banks can't issue · double risk"

N077k · Question six, no options: a bank has a two hundred fifty crore rupee loan with zero exposure haircut, backed by two hundred crore of dollar-denominated bonds carrying a ten per cent collateral haircut and an eight per cent currency-mismatch haircut; type the adjusted exposure in crore.
> 1 C: card "Q6: loan 250 · USD bonds 200 · Hc 10 % + Hfx 8 %" · H: 6 s

N077l · Eighty-six crore: subtracting ten per cent and eight per cent leaves eighty-two per cent of two hundred crore, which is one hundred sixty-four crore of effective collateral, and two hundred fifty minus one hundred sixty-four equals eighty-six crore.
> 1 S: answer "✓ 86 cr"

N077m · Question seven: which of the following statements about RBI securitisation rules is NOT true. Re-securitisation is prohibited, an Interest-Only strip counts toward MRR, a liquidity facility drawn beyond ninety days turns NPA with full provision, or MHP for a three-year assigned loan is six months?
> 1 C: card "Q7: NOT true?" · H: 5 s

N077n · That an Interest-Only strip counts toward MRR is NOT true: RBI explicitly bars Interest-Only strips from counting toward the Minimum Retention Requirement.
> 1 S: answer "✓ IO strip counts toward MRR ✗"


N079 · CRM at two levels with four residual risks; securitisation with SPE tranches, five and ten per cent MRR, and three or six month MHP.
> 1 G: branches 1 & 2 glow


N080 · Credit derivatives. CDS, TRS, CLN, and spread options. Versus insurance and guarantees; and the twenty twenty-six rules on participants, excluded assets, and thirty-minute CCIL reporting.
> 1 G: branches 3 & 4 glow


N081 · Homework for tonight. Draw a two-by-two table comparing C-D-S, T-R-S, C-L-N and credit spread options, on the risk transferred and whether they're funded.
> 1 S: homework card "Draw 2×2 table: CDS vs TRS vs CLN vs CSO"


N082 · Next class we shift from credit risk to operational risk. From a forged cheque to an ATM outage, and how Basel classifies all seven event types.
> 1 N: next-class teaser "Next: Operational Risk (7 event types, 8 business lines)"


N083 · That's credit risk passed on, and the pieces that stay behind. Rest up, and we'll meet operational risk next class.
> 1 S: close card "B11b complete"


