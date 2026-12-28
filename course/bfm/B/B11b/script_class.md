# B11b · "Credit risk passed on: CRM, securitisation, credit derivatives" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
* Status: c2, 2026-12-15. c1 + past-question pass (pqB3, other session) + review_pastqB3 fixes (round moved before the map recap; haircuts recalled from B06, not re-taught; bullet rule both halves; CLN roles; CLN-issuance claim dropped (no line in Credit Derivatives Directions 2026); repeats cut; short forms expanded). No length target.
* Syllabus: B5.7–B5.9 (credit risk mitigation, securitisation, credit derivatives), C7.3 (credit derivatives part).
* Rule version (opening card): "RBI Securitisation of Standard Assets Directions (24 Sep 2021, as amended) · RBI (Credit Derivatives) Directions, 2026 (25 Jun 2026, updated 22 Sep 2026) · as at 31 December 2026".
* Story: an illustrative bank with a large home-loan book and a mutual fund wanting housing returns; all figures illustrative.
* Plan: course/bfm/B/plans_B.md §B11b (builds on B06, B11; leads to C08; v3 additions (6)–(10)).
* Facts: B5.7-B5.9_C7.3_B11b.md only; rows cited as [F1] in the cue sheet.
* Greeting / goodbye: "Evening, everyone. Last time we controlled loans; today we pass risk on." / "That's credit risk passed on, and the pieces that stay behind. Rest up, and we'll meet operational risk next class."


---

## Warm-up & Opening

N001 · Last class we controlled loans inside the branch; tonight we see how a bank passes credit risk on to someone else.
> 1 S: notebook page; title card "B11b · Credit risk passed on" · 2 N: rule-version badge "RBI Rules as at 31 December 2026"


N002 · First, the Large Exposures question from last class: a bank has ten thousand crore of Tier One capital and lends two thousand one hundred crore to one borrower. Is it allowed?
> 1 S: homework check card "Tier 1 = ₹10,000 cr · Exposure = ₹2,100 cr"


N003 · Two thousand one hundred divided by ten thousand is twenty-one percent. That crosses the normal twenty percent ceiling, so only the Board's exceptional approval, up to twenty-five percent, allows it.
> 1 N: "21.00% > 20% normal limit → needs Board +5% exception ✓"


N004 · Securitisation calculations and credit derivative rules appear in almost every recent paper, so tonight's rules pay off directly on exam day.
> 1 S: IIBF calculator icon


N005 · Picture a bank holding a huge housing-loan portfolio, while a mutual fund is hunting for steady housing returns.
> 1 S: bank vault full of home loans; mutual fund across the counter


N006 · Can the bank sell that credit risk, walk away completely clean, and forget those loans?
> 1 N: question "Sell the risk and walk away clean?" · H: 4 s

## Chapter 1 · CRM at two levels and the risks it leaves behind

N007 · Hold that thought, because it leads straight into a common branch myth: once I take collateral or a guarantee, credit risk drops to zero.
> 1 S: chapter title "1 · CRM at two levels and residual risks" · 2 N: thought bubble "Collateral = zero risk?"


N008 · Collateral and guarantees cut credit risk, yes, yet they never leave zero risk behind.
> 1 B: strike through "zero risk"


N009 · Credit risk mitigation, CRM, works at two levels. At the transaction level, the bank offsets a single loan using eligible financial collateral or on-balance-sheet netting of deposits against loans.
> 1 S: two-box diagram · left box "Transaction CRM: collateral · netting · guarantees" [F1][F2]


N010 · You can also take a guarantee for that single exposure, provided it is direct, explicit, irrevocable, and unconditional.
> 1 B: highlight "direct, explicit, irrevocable, unconditional" [F2]

N010a · Remember from capital adequacy: collateral counts only after haircuts, with an extra eight percent deducted whenever the loan and the collateral sit in different currencies.
> 1 N: recall "collateral after haircuts · +8 % off if currencies differ" (B06)


N010f · Collateral haircut adjustments have come up in past exams, including December twenty twenty-three and July twenty twenty-four.
> 1 C: badge "Asked: Dec 2023 · Jul 2024"

N010g · Watch the usual slip: candidates forget the extra eight percent currency-mismatch haircut when a rupee loan is backed by dollar collateral, or subtract the haircut from the loan exposure instead of reducing the collateral value.
> 1 C: trap card "Forgot Hfx 8 % ✗"


N011 · At the portfolio level, the bank passes pool risk on to others through direct loan transfers, securitisation, or credit derivatives.
> 1 S: right box "Portfolio CRM: loan transfers · securitisation · credit derivatives" [F1]


N012 · Here is the catch: when you push credit risk out the front door, four residual risks walk in through operational gaps and must be assessed under Pillar Two.
> 1 S: four doors opening behind the bank [F3]


N013 · First, legal risk: guarantee wording fails in court. Second, operational risk: staff miss a margin call or delay seizing the asset.
> 1 N: "1. Legal risk · 2. Operational risk" [F3]


N014 · Third, liquidity risk: nobody buys your pledged asset quickly during a market freeze. Fourth, market risk: collateral value drops below the loan balance.
> 1 N: "3. Liquidity risk · 4. Market risk" [F3] · 2 B: box all four under "Pillar 2 ICAAP"


N015 · Quick two-part check before we open securitisation. First, what are the two levels of credit risk mitigation?
> 1 S: card "Q1: Two levels of CRM?" · H: 4 s


N016 · Transaction level and portfolio level. Second, a borrower defaults and the bonds he pledged fall forty percent before sale. Which residual risk just hit?
> 1 N: "Transaction & Portfolio ✓" · 2 S: card "Q2: Collateral falls 40% before sale?" · H: 4 s


N017 · Market risk, along with liquidity risk if the bank cannot sell quickly.
> 1 N: "Market risk (+ Liquidity risk) ✓"


N018 · So credit risk mitigation works at transaction and portfolio levels. It cuts credit risk, and leaves four Pillar Two residual risks behind: legal, operational, liquidity, and market risk.
> 1 M: lesson-map node 1 "mitigation: transaction · portfolio · 4 residual risks" · 2 S: chapter card "CRM = 2 levels · 4 residual risks (Pillar 2)"

## Chapter 2 · Securitisation, MRR, MHP, and two sums

N019 · Now shift from single-loan collateral to securitisation, and return to that bank packed with home loans.
> 1 S: chapter title "2 · Securitisation, MRR & MHP" · 2 N: recall prompt "4 residual risks?" · H: 3 s


N021 · In securitisation, the originating bank sells a pool of performing loans to a bankruptcy-remote Special Purpose Entity, SPE.
> 1 S: loan basket moves from Bank to SPE box ("bankruptcy-remote") [F4]


N022 · The SPE slices those pool cash flows into at least two tranches, such as senior, middle-tier mezzanine, and first-loss equity, and sells Asset-Backed or Mortgage-Backed Securities to investors.
> 1 S: waterfall slicing pool into Senior, Mezzanine, Equity tranches (ABS/MBS) · 2 N: "Min note size = ₹1 crore" [F4][F8]

N022s · One special kind is the CMO, the collateralised mortgage obligation. It is made from home loans too, but the tranches stand in a queue for the principal. The first tranche is repaid first, so its holders get their money early, and the last ones wait the longest.
> 1 C: "CMO = collateralised mortgage obligation · home-loan pool · tranches repaid one after another"

N023 · Not every loan can enter that pool. RBI bars re-securitisation, synthetic deals that pass risk through derivatives without selling the loans, revolving lines such as credit-card pools or cash credit, and restructured loans still in their cooling period.
> 1 S: red stamp "PROHIBITED: re-securitisation · synthetic · revolving · restructured" [F5]


N024 · Loans with residual maturity under three hundred and sixty-five days are also barred from securitisation.
> 1 N: "Residual maturity < 365 days = PROHIBITED" [F5]

N024a · Loans with a bullet repayment of both principal and interest cannot be securitised at all, whereas loans where only the principal is a bullet are permitted at ten percent Minimum Retention Requirement, MRR.
> 1 C: card "Bullet principal + interest ✗ · bullet principal only ✓ at 10 % MRR"


N025 · That Minimum Retention Requirement, MRR, ensures the originating bank cannot walk away empty-handed and keeps skin in the game.
> 1 S: rule card "MRR = Skin in the game" [F6]


N026 · Note the slabs carefully, because exams test them repeatedly: MRR is five percent of book value for loans with original maturity up to twenty-four months.
> 1 S: MRR table row 1: "Original maturity ≤ 24 months → 5%" [F6]


N027 · It rises to ten percent for original maturity over twenty-four months, and ten percent where principal is repaid as a bullet.
> 1 S: MRR table row 2: "> 24 months OR bullet → 10%" [F6]


N028 · Here is the classic exception: Residential Mortgage-Backed Securities, RMBS, meaning home-loan pools, need only five percent MRR regardless of maturity.
> 1 S: MRR table row 3 (green highlight): "RMBS (home loans) → 5% regardless of maturity" [F6]

N028a · Under RBI's Securitisation Directions, these exact five percent and ten percent MRR slabs apply equally to NBFCs and other regulated lending institutions acting as originators, not just commercial banks.
> 1 N: "Same MRR slabs for NBFCs"

N028b · MRR percentages across short-tenor pools, long-tenor pools, and RMBS have appeared in past exams in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five.
> 1 C: badge "Asked: Jun 2023 · Dec 2023 · Dec 2024 · Jun 2025"

N028c · Watch how questions frame this: some papers ask for the MRR as a typed figure with no options, and an RMBS question may name an NBFC originator to tempt you into picking ten percent instead of five.
> 1 C: trap card "RMBS = 5 % even at 20 years"


N029 · One more exposure cap: total originator exposure cannot exceed twenty percent of the deal's total securitisation exposures, and an interest-only strip, a slice carrying only surplus interest cash flows, never counts toward MRR.
> 1 N: "Originator cap ≤ 20% · IO strip / excess spread excluded from MRR" [F7][F8]


N030 · A bank may also provide a short-term liquidity facility strictly for timing mismatches; if drawn for more than ninety days, it turns NPA with one hundred percent provision.
> 1 N: "Liquidity facility drawn > 90 days → NPA + 100% provision" [F9]


N031 · A bank can't sell a loan the day after giving it. It must hold the loan first, for the Minimum Holding Period, MHP, whether it securitises standard loans or assigns them directly.
> 1 S: MHP card "Direct loan transfer (Assignment / Novation / Participation)" [F10]


N032 · MHP is three months for loans up to two years tenor and six months for loans over two years, counted from registration with CERSAI, the central registry of security interests.
> 1 N: "Tenor ≤ 2 yrs → 3 months · Tenor > 2 yrs → 6 months (factoring ≤ 90d exempt)" [F10]


N033 · Try two quick MRR calculations. First: a bank securitises four hundred crore of thirty-six-month auto loans. What is the minimum MRR?
> 1 S: Sum 1 card "Auto loans ₹400 cr · original maturity 36 months" · H: 6 s


N034 · Thirty-six months exceeds twenty-four months, so MRR is ten percent: four hundred times ten percent equals forty crore.
> 1 S: calculator keys "400 × 10 % =" · 2 B: boxed answer "₹40.00 crore"


N035 · Second: the same bank securitises six hundred crore of twenty-year housing loans as RMBS. What is the minimum MRR now?
> 1 S: Sum 2 card "Housing loans ₹600 cr · 20-year RMBS" · H: 6 s


N036 · Even though twenty years exceeds twenty-four months, RMBS takes the five percent exception: six hundred times five percent equals thirty crore.
> 1 S: calculator keys "600 × 5 % =" · 2 B: boxed answer "₹30.00 crore"


N037 · Notice how thirty crore on six hundred crore is smaller than forty crore on four hundred crore: residential housing gets the five percent break.
> 1 G: compare "₹40 cr (Auto) vs ₹30 cr (RMBS)"

N037a · Now work a three-step securitisation case where you filter out an ineligible pool first and bring in numbers as you need them.
> 1 C: title card "Case: four pools"

N037b · A bank's treasury desk proposes securitising one thousand five hundred crore across four pools. Pool A has four hundred and fifty crore of thirty-month bullet-principal corporate loans, and Pool B has five hundred and twenty crore of fifteen-year housing loans as RMBS.
> 1 N: "A 450 bullet 30 m · B 520 RMBS · C 330 18 m · D 200 credit cards"

N037l · Pool C has three hundred and thirty crore of eighteen-month commercial vehicle loans, and Pool D has two hundred crore of credit-card receivables.
> 1 N: "Pool C has three hundred"

N037c · Step one: spot which pool RBI bars and add the remaining three eligible pools from four hundred and fifty, five hundred and twenty, three hundred and thirty, and two hundred crore. What is the eligible book value?
> 1 C: card "Step 1: eligible book?" · H: 12 s

N037d · Drop Pool D because credit-card pools are revolving lines barred by RBI. Adding four hundred and fifty plus five hundred and twenty plus three hundred and thirty gives one thousand three hundred crore of eligible loans.
> 1 S: "D out · 450 + 520 + 330 = 1,300"

N037e · Step two: pick the right MRR percentage for each eligible pool: Pool A thirty-month bullet loans, Pool B fifteen-year RMBS, and Pool C eighteen-month vehicle loans.
> 1 C: card "Step 2: MRR?" · H: 8 s

N037f · Pool A is over twenty-four months and bullet-principal, so ten percent of four hundred and fifty gives forty-five crore.
> 1 S: "A 10 % = 45"

N037g · Pool B is RMBS, so despite the fifteen-year tenor it takes five percent: five percent of five hundred and twenty gives twenty-six crore.
> 1 S: "B 5 % = 26"

N037h · Pool C has an eighteen-month original maturity, within twenty-four months, so five percent of three hundred and thirty gives sixteen point five crore.
> 1 S: "C 5 % = 16.5"

N037i · Adding forty-five plus twenty-six plus sixteen point five gives eighty-seven point five crore as total minimum MRR.
> 1 S: "Total 87.5"

N037j · Step three: take twenty percent of the one thousand three hundred crore eligible pool as the originator cap, then subtract the eighty-seven point five crore MRR. How much headroom remains?
> 1 C: card "Step 3: headroom under 20 %?" · H: 15 s

N037k · Twenty percent of one thousand three hundred is two hundred and sixty crore maximum exposure. Subtracting eighty-seven point five leaves one hundred and seventy-two point five crore of remaining headroom for credit enhancement or a liquidity facility. Missing Pool D in step one would have thrown off every figure that followed.
> 1 S: "260 − 87.5 = 172.5"


N038 · Two quick checks on securitisation before we shift gears. First, a bank securitises two hundred crore of eighteen-month tractor loans. What is the MRR?
> 1 S: card "Q1: ₹200 cr · 18-month tractor loans → MRR?" · H: 6 s


N039 · Ten crore, which is five percent because eighteen months is within twenty-four months. Second, how long is the Minimum Holding Period for a three-year loan before direct assignment?
> 1 N: "₹10 crore (5%) ✓" · 2 S: card "Q2: MHP for 3-year loan?" · H: 4 s


N040 · Six months. Now both rules together. Minimum Retention Requirement is five percent up to twenty-four months or for any residential mortgage pool, ten percent above twenty-four months or for bullet-principal loans, with total originator exposure capped at twenty percent. Minimum Holding Period is three or six months.
> 1 N: "6 months ✓" · 2 M: node 2 "securitisation: MRR 5 / 10 % · cap 20 % · MHP 3 / 6 m" · 3 S: chapter card "MRR: 5% (≤24m or RMBS) · 10% (>24m/bullet) · MHP: 3m / 6m"

## Chapter 3 · CDS, TRS, CLN, and Credit Spread Options

N041 · Before we open credit derivatives, check one securitisation red flag: if a liquidity facility stays drawn beyond ninety days, what happens to it?
> 1 S: chapter title "3 · Credit Derivatives Mechanics" · 2 N: recall prompt "Liquidity facility >90 days?" · H: 4 s


N042 · It turns NPA with one hundred percent provision. Now look at the third way to pass credit risk on: credit derivatives.
> 1 N: "NPA + 100% provision ✓"


N043 · Picture a Credit Default Swap, CDS, as an umbrella held over a corporate bond: the protection buyer pays a regular fee in basis points.
> 1 S: umbrella ("CDS") over a corporate bond; fee arrows from Buyer to Seller [F11]


N044 · If a credit event hits, such as bankruptcy or payment default, the protection seller pays up through physical settlement, cash settlement, or an auction run by FIMMDA, the Fixed Income Money Market and Derivatives Association.
> 1 N: "Credit event → Physical / Cash / Auction settlement (FIMMDA DC)" [F11]


N045 · Many officers assume a CDS transfers market price risk too, yet a CDS transfers credit risk only, and the bond stays on the buyer's books.
> 1 B: highlight "CDS = Credit risk ONLY"


N046 · Compare that with a Total Return Swap, TRS: here, the payer passes all coupons and bond price gains to the receiver.
> 1 S: two-way swap diagram "TRS: Total return (coupon + price) ↔ Floating rate + spread" [F12]


N047 · In return, the receiver pays a floating benchmark rate plus a spread, and absorbs any bond price drop or default loss.
> 1 N: "TRS = Credit + Market risk" [F12]

N047a · The difference between a CDS and a TRS, along with why a protection buyer enters a CDS, has come up in past exams, including December twenty twenty-three.
> 1 C: badge "Asked: Dec 2023"

N047b · Watch the phrasing trap: a CDS buyer's aim is to shift credit risk while keeping the underlying loan and client relationship on the balance sheet, not to sell the asset or pass on market price risk.
> 1 C: trap card "CDS buyer keeps the loan, sheds credit risk"


N048 · Third is a Credit Linked Note, CLN: essentially a bond with a CDS built inside it.
> 1 S: card "CLN = Funded note + embedded CDS" [F13]


N049 · Because the investor pays principal upfront, a CLN is funded, and that investor is the protection seller, carrying double risk: the reference borrower can default, and the bank that issued the note can default too.
> 1 N: "Double risk: reference entity + note issuer · investor = protection seller" [F13]


N050 · Know the CLN structure for the exam even though it is less common in Indian markets. Fourth is a Credit Spread Option, CSO.
> 1 S: card "Credit Spread Option: pays when credit spread widens past strike" [F14]

N050a · Credit Linked Notes and how they differ from an unfunded CDS have appeared in past exams, including June twenty nineteen and December twenty twenty-six.
> 1 C: badge "Asked: Jun 2019 · Dec 2026"

N050b · See the difference: an unfunded CDS uses periodic basis-point fees and exposes the seller only to the reference entity, whereas a funded CLN takes cash upfront and exposes the investor to both the note issuer and the reference entity.
> 1 N: "CDS unfunded · CLN funded, double risk"


N051 · A Credit Spread Option pays out whenever a borrower's credit spread widens beyond a set strike, even if no default has happened.
> 1 G: spread curve widening above strike line


N052 · Compare credit derivatives with insurance, bank guarantees, and Letters of Credit. Insurance requires insurable interest and cannot be traded.
> 1 S: 3-column table "Insurance (insurable interest, IRDAI) · BG/LC (named obligor trade) · CDS/TRS (tradable, novation)" [F15]


N053 · Bank guarantees and LCs back a specific borrower's trade or payment promise. By contrast, credit derivatives are standardised, can be exited by novation, meaning swapping in a replacement counterparty, and non-retail users need not own the underlying bond.
> 1 G: highlight "Non-retail CDS: no insurable interest required"


N054 · Check these four instruments briefly. First, which one transfers both credit risk and market risk: a CDS, or a TRS?
> 1 S: card "Q1: Credit + Market risk → CDS or TRS?" · H: 4 s


N055 · TRS. Second, why does a Credit Linked Note investor carry more risk than a protection seller in an unfunded CDS?
> 1 N: "TRS ✓" · 2 S: card "Q2: Extra risk in CLN?" · H: 4 s


N056 · Because the note investor faces the issuer's default on top of the reference entity's default. So, four instruments. A Credit Default Swap transfers credit risk alone while keeping the bond on the books. A Total Return Swap transfers both credit and market risk. A Credit Linked Note adds issuer risk upfront. And a Credit Spread Option pays on spread widening without default.
> 1 N: "Issuer counterparty risk + Reference risk ✓" · 2 M: node 3 "CDS · TRS · CLN · CSO" · 3 S: chapter card "CDS = credit · TRS = credit + market · CLN = funded (double risk)"

## Chapter 4 · Who may deal under the 2026 rules

N057 · Before we open India's twenty twenty-six rulebook, check one TRS detail: who absorbs a fall in the bond's market price?
> 1 C: recall card "TRS: who absorbs a price drop?" · H: 4 s


N058 · The total-return receiver. Now look at RBI's Credit Derivatives Directions twenty twenty-six, updated in September twenty twenty-six.
> 1 N: "TRS receiver absorbs it" · 2 S: rule card "RBI Credit Derivatives Directions 2026 (upd. 22 Sep 2026)"


N059 · First big shift: earlier rules permitted only single-name CDS, whereas the twenty twenty-six rules allow both CDS and TRS, along with exchange-traded contracts.
> 1 N: "2022: single-name CDS → 2026: CDS + TRS" [F16]


N060 · Second, permitted market-makers are scheduled commercial banks, standalone primary dealers, upper and middle layer NBFCs including housing finance companies, and all-India financial institutions.
> 1 S: two-box chart · Green "Market-makers: SCBs, SPDs, UL/ML NBFCs (incl. HFCs), AIFIs" [F17]


N061 · Watch the favourite exclusion trap: Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot act as market-makers.
> 1 S: Red box "EXCLUDED market-makers: SFBs · Payment Banks · LABs · RRBs" [F17]


N062 · Third, non-retail users include NBFCs, insurers, pension funds, mutual funds, alternative investment funds, foreign portfolio investors, and qualifying resident companies.
> 1 S: card "Non-retail companies: Net worth ≥ ₹500 cr OR Turnover ≥ ₹1,000 cr (2026 added turnover)" [F18]


N063 · A resident company qualifies as non-retail with five hundred crore net worth, or one thousand crore turnover, with that turnover route added in twenty twenty-six.
> 1 B: highlight "₹500 cr Net Worth OR ₹1,000 cr Turnover" [F18]


N064 · Every other entity counts as retail.
> 1 N: "Individuals = PROHIBITED from CDS & TRS" [F19]

N064a · Quick pulse check right there: can an individual buy CDS protection to hedge a corporate bond she owns?
> 1 N: "Quick pulse check right there" · H: 4 s

N064b · No. Individuals are completely barred from both CDS and TRS, even for hedging.
> 1 N: "No Individuals are completely barred"


N065 · Resident retail entities may buy protection strictly to hedge an asset they already hold, whereas resident non-retail users may buy CDS or TRS for any purpose.
> 1 N: "Retail: hedging only · Non-retail: any purpose (2026 widening)" [F19]


N066 · Insurers, pension funds, mutual funds, AIFs, and FPIs may also sell CDS protection, with FPI sales capped at five percent of India's outstanding corporate bond stock.
> 1 N: "FPI CDS protection sold ≤ 5% of corporate bond stock" [F20]


N067 · Eligible reference assets include money market instruments, rated rupee corporate bonds, and unrated infrastructure Special Purpose Vehicle, SPV, bonds, even when they carry call or put options allowing early redemption.
> 1 S: reference asset box · Green "MM debt · Rated INR corp bonds · Unrated infra SPV bonds (callable/puttable OK)" [F21]


N068 · Strictly excluded as reference assets are asset-backed securities, mortgage-backed securities, structured or guaranteed bonds, and convertible bonds that can turn into equity shares.
> 1 S: Red "EXCLUDED: ABS/MBS · structured/guaranteed · convertibles" · 2 N: "CCIL reporting ≤ 30 min" [F21][F22]

N068c · And on trade reporting, market-makers must report all over-the-counter credit derivative trades to the trade repository of CCIL, the Clearing Corporation of India, within thirty minutes.
> 1 N: "And on trade reporting market-makers"

N068a · Watch two common question traps on India's twenty twenty-six rules: not-or-except questions slip Small Finance Banks, Payment Banks, or convertible bonds into permitted lists, and outdated traps ignore that TRS and the one thousand crore corporate turnover route are now permitted.
> 1 C: trap card "SFB · PB ✗ · TRS ✓ now"

N068b · Always check whether a corporate bond in the question is callable or convertible: callable and puttable corporate bonds are eligible, while convertible bonds, Asset-Backed Securities, ABS, and Mortgage-Backed Securities, MBS, are strictly barred.
> 1 N: "Callable ✓ · convertible, ABS, MBS ✗"

N069 · Thirty minutes. The deal must reach CCIL almost before the dealer finishes his tea.
> 1 S: clock icon "30 min → CCIL"


N070 · Under India's twenty twenty-six credit derivatives rules, individuals are barred. Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot be market-makers. Asset-backed and convertible bonds are excluded as reference assets. And OTC trades report to CCIL within thirty minutes.
> 1 M: node 4 "India 2026: who may deal · report in 30 min" · 2 S: chapter card "No individuals · No SFB market-makers · No ABS/convertibles"

## Trap Cards & Practice

N071 · Two quick trap checks before our practice round. First trap: twenty-year housing loans packaged into RMBS.
> 1 S: Trap Card 1 "20-year RMBS?"


N072 · Many pick ten percent MRR because twenty years exceeds twenty-four months, yet RMBS always stays at five percent.
> 1 N: "Wrong: 20-yr RMBS → 10% · Right: RMBS = 5% always" [F6]


N073 · Second trap: Small Finance Banks acting as CDS market-makers. Even though they are scheduled banks, SFBs, Payment Banks, Local Area Banks, and RRBs are explicitly excluded.
> 1 S: Trap Card 2 "Wrong: SFB = market-maker · Right: SFBs/PBs/LABs/RRBs excluded" [F17]


N074 · One quick warm-up before the exam round: a bank securitises three hundred crore of thirty-month SME term loans. What is the MRR?
> 1 S: Practice Q1 "₹300 cr · 30-month SME loans → MRR?" · H: 6 s


N075 · Thirty months exceeds twenty-four months, so MRR is ten percent, or thirty crore.
> 1 N: "Q1: ₹30.00 crore (10%) ✓" · 2 S: Practice Q2 "Individual buys CDS to hedge her bond?" · H: 4 s

## Map Recap & Close

N077a · Seven exam-style questions now, with fresh numbers. Question one, no options: an NBFC securitises seven hundred and forty crore of twenty-five-year residential home loans as RMBS. Find the exact minimum MRR in crore.
> 1 C: title card "Past-exam round" · 2 C: "Q1: NBFC RMBS 740" · H: 8 s

N077b · Thirty-seven crore: RMBS always carries five percent MRR regardless of maturity, and the same RBI slab applies to NBFCs, so seven hundred and forty times five percent equals thirty-seven.
> 1 S: answer "✓ 37 cr"

N077c · Question two, no options: a bank securitises two hundred and eighty crore of thirty-six-month bullet-principal loans and three hundred and sixty crore of fifteen-month two-wheeler loan pools. Find the total minimum MRR in crore.
> 1 C: card "Q2: 280 bullet 36 m + 360 15 m" · H: 16 s

N077d · Forty-six crore: bullet-principal loans take ten percent, giving twenty-eight crore, and fifteen-month loans take five percent, giving eighteen crore, totalling forty-six crore.
> 1 S: answer "✓ 28 + 18 = 46"

N077e · Question three, three brief statements. One: a CDS transfers credit risk while the bond stays on the buyer's books. Two: a TRS transfers both credit risk and market price risk. Three: a CDS also passes coupon gains to the protection seller. Which statements are right?
> 1 C: card "Q3: CDS / TRS statements" · H: 12 s

N077f · Statements one and two only: a CDS transfers credit risk alone without passing coupons or price changes, whereas a TRS transfers both credit and market risk.
> 1 S: answer "✓ 1 and 2"

N077g · Question four: which user may buy CDS protection only to hedge an asset it already holds: a retail resident company, an insurer, a mutual fund, or a standalone primary dealer?
> 1 C: card "Q4: hedge-only buyer?" · H: 6 s

N077h · The retail resident company, because resident retail users may buy protection only for hedging while the other three are non-retail.
> 1 S: answer "✓ retail resident company"

N077i · Question five: a corporate bond's credit spread widens sharply, yet the issuer has not defaulted. Which instrument pays out: a CDS, or a Credit Spread Option?
> 1 C: card "Q5: spread widens, no default: CDS or CSO pays?" · H: 4 s

N077j · The Credit Spread Option, because a CDS pays only on a credit event and spread widening alone is not one.
> 1 S: answer "✓ CSO · CDS needs a credit event"

N077k · Question six: a resident company with six hundred crore net worth wants to buy CDS protection without owning the underlying bond. Is that allowed?
> 1 C: card "Q6: net worth ₹600 cr · no bond · buy CDS?" · H: 4 s

N077l · Yes: above five hundred crore net worth it qualifies as a non-retail user, and non-retail users need no underlying bond.
> 1 S: answer "✓ Yes: non-retail (≥ ₹500 cr net worth)"

N077m · Question seven, spot the one false statement among three. One: re-securitisation is prohibited. Two: a cash-credit line can be securitised. Three: RMBS takes five percent MRR. Which statement is false?
> 1 C: card "Q7: NOT true?" · H: 10 s

N077n · Statement two is false: revolving lines such as cash credit and credit-card pools are strictly barred from securitisation.
> 1 S: answer "✓ cash credit can be securitised ✗"


N078 · Four boxes on the board: mitigation, securitisation, the four instruments, and India's rules. Start with the first two. What does each one leave with the bank?
> 1 M: the lesson-map skeleton, four empty boxes · H: 8 s

N079 · CRM works at transaction and portfolio levels yet always leaves legal, operational, liquidity, and market risk for Pillar Two.
> 1 M: node 1 fills

N079a · Securitisation runs through a bankruptcy-remote SPE with five percent MRR up to twenty-four months or for RMBS, ten percent above or for bullet principal, a twenty percent originator cap, and three or six months MHP. And the four instruments?
> 1 M: node 2 fills: "MRR 5 / 10 % · originator cap 20 % · MHP 3 / 6 m" · H: 5 s


N080 · CDS moves credit risk alone, TRS moves credit plus market risk, CLN adds issuer risk upfront, and a Credit Spread Option pays on spread widening. Last box: who may deal, and in what?
> 1 M: node 3 fills: "CDS credit · TRS credit + market · CLN + issuer · CSO spread" · H: 4 s

N080a · Both CDS and TRS are permitted, individuals are barred, SFBs and Payment Banks cannot be market-makers, ABS and convertibles are excluded as reference assets, and OTC trades report to CCIL within thirty minutes.
> 1 M: node 4 fills; the whole map glows once; the Module B map gets branch 6 "Credit risk: measure · control · pass on" · H: 1 s


N081 · One short exercise to carry to next class: sketch a four-row note comparing CDS, TRS, CLN, and Credit Spread Options on what risk each transfers and whether it is funded.
> 1 S: homework card "Draw a small table: CDS vs TRS vs CLN vs CSO"


N082 · Next class we shift from credit risk to operational risk, from a forged cheque to an ATM outage, and how Basel classifies all seven loss-event types.
> 1 N: next-class teaser "Next: Operational Risk (7 event types, 8 business lines)"


N083 · The bank can pass its credit risk on, but never all of it. Let those four instruments settle; next class, a forged cheque takes us into operational risk.
> 1 S: close card "B11b complete"


