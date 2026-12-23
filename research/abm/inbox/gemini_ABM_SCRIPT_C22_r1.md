# C22 · "Credit Risk: Where It Comes From and What Softens It" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (including 23 Dec Pace rules) + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + gemini_ABM_PLAN_C_r1.md §C22

- Plan: gemini_ABM_PLAN_C_r1.md §C22 + to_gemini.md (opening two-customer contrast where neither is Sarang Pumps; C21 homework answered in opening; C22 homework at close; five credit-risk sources each in one file; EL = PD × LGD × EAD with teacher + learner basic-calculator sums; EL priced/provisioned vs Capital behind UL; mitigants + fresh RBI PCE rules opened today; RBI Credit Risk Management & Concentration Risk rules opened today; 5-question fresh case + 5–6 quick-fire questions) + bank.csv C7.1, C7.2, C7.3, C7.8. Course order: C21 → C22 → C23.

- Syllabus: C7.1 (Definition of Credit Risk, Internal vs External Factors, Five Sources of Credit Risk — Default, Migration/Spread, Concentration, Country/Transfer, Settlement/Counterparty — plus Annihilation/Tail Risk; contrast with Liquidity & Operational Risk), C7.2 (Expected Loss EL = PD × LGD × EAD, Recovery Rate and LGD = 1 − Recovery, Expected Loss vs Unexpected Loss, Pricing & Provisioning vs Capital), C7.3 (Credit Risk Mitigation — Collateral & Independent Valuation/CERSAI, Guarantees including ECGC/CGTMSE overview, On-Balance-Sheet Netting, Diversification & Syndication, Loan Covenants, and Partial Credit Enhancement under RBI Non-Fund Based Credit Facilities Directions, 2025 effective 1 April 2026), C7.8 (RBI Credit Risk Management Policy, Independent Appraisal, Credit Audit, UFCE & LEI, and Large Exposures Framework single/group/NBFC/country caps under RBI Concentration Risk Management Directions, 2025 updated 1 Oct 2026).

- Facts & Proof: from_gemini_ABM_SCRIPT_C22_r1_part2.md, rows cited as [F1]–[F14]. Every RBI rule, limit, and date opened fresh on rbi.org.in on 23 Dec 2026 and quoted verbatim in Part 2. Sums: all 6 numerical calculations verified by two independent methods in Python using basic 8-function exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Credit Risk Management (RBI Credit Risk Management Directions 2025, Concentration Risk Management Directions 2025 updated Oct 2026, Non-Fund Based Credit Facilities Directions 2025 eff. Apr 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative). Vaishali (Branch Manager, twenty years in credit, teaches by asking questions), Omkar (Credit Officer, three months at the credit desk after counter duty), and Faizan (Field Officer). Opening contrast uses two Kolhapur accounts — Deshmukh Dairy Cold Chain and Kulkarni Castings — each owing eighty lakh rupees (neither is Sarang Pumps). Five credit-risk sources are each pulled from one live Kolhapur file (Pawar Auto Ancillaries, Kulkarni Castings, Kolhapur Foundry Cluster, Shinde Leather Exports, and Ghatge Foreign Exchange client). Case study uses fresh faces at Malaprabha Commercial Bank, Belagavi: Raghavendra (Credit Risk Officer), Shobhana (Branch Head), Javed (Appraisal Officer), and Kalyani (Audit Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Security (collateral) lowers Loss Given Default (LGD), never Probability of Default (PD); (b) Credit-rating migration or spread risk hurts the bank before a single payment is missed; (c) Expected Loss (EL) is priced into interest and covered by provisions, while bank Capital stands behind Unexpected Loss (UL); (d) Partial Credit Enhancement (PCE) is an irrevocable contingent line of credit capped at 50% (single bank and all banks together) and 20% of Tier 1 capital, minimum pre-enhanced rating BBB−, and can never be provided as a guarantee; (e) Large Exposures Framework (LEF) caps use Tier 1 capital (not Total Capital).

- Memory hooks (4, all original to this lesson): (1) "Collateral cushions the fall, it does not stop the slip" (LGD vs PD); (2) "Price for the average rain, hold capital for the flood" (EL vs UL); (3) "Fifty on the bond, twenty on Tier One, triple B minus floor, never a guarantee" (PCE); (4) "Ten makes it large, twenty caps one name, twenty-five caps a group, all on Tier One" (LEF).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, PD, LGD, EAD, EL, UL, PCE, LEF, NBFC, LEI, CRILC, UFCE, CERSAI, ECGC, CGTMSE, ECAI, NPA); every short form expanded on first spoken use. All numbers and years written in words in every spoken line (zero spoken digits). Indian rupee amounts spoken with the amount before "rupees".

- Not in this video: full internal and external rating scales and Basel IRB formulas (taught next class, C23), full ECGC and CGTMSE claim mechanics (C25), NPA provisioning tables and IBC resolution steps (C26–C28).

- Length: 3,832 spoken words, 121 lines, ~32 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C22_r1_part2.md) accompanies this script with script_check.py PASS output, verified RBI Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Two Eighty-Lakh Files on Vaishali's Desk · Five Kolhapur Credit-Risk Files · EL = PD × LGD × EAD Calculator Strip · EL Provisions vs UL Capital Bar · PCE Guardrails Card · LEF Tier One Cap Ladder.

## Warm-up

N001 · Two customers at Bhima Bank's Kolhapur branch owe eighty lakh rupees each, and neither has missed a single instalment this year, yet Branch Manager Vaishali sleeps peacefully over only one of them.

> 1 S: title card "Credit Risk: Where It Comes From and What Softens It" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · Welcome back to Kolhapur, and pull your basic calculator close to your elbow before we open these two files.

> 1 S: Bhima Bank Kolhapur branch desk · Vaishali holding two green loan folders marked ₹80 lakh each

N003 · First, a quick answer to the question we left on your desk last time: monitoring spots stress inside one borrower's account, while portfolio credit risk management measures expected loss across the whole loan book, prices that loss into interest and provisions, holds capital for sudden shocks, and uses exposure caps and mitigants to soften the blow.

> 1 C: "C21 recap: Monitoring = one account · Credit Risk Management = measure, price, provision, capitalise & cap the whole book"

N004 · Now step beside Omkar, who has been at the credit desk for three months after moving from the cash counter.

> 1 S: Omkar looking puzzled at the two ₹80 lakh files: Deshmukh Dairy Cold Chain vs Kulkarni Castings

N005 · Both Deshmukh Dairy Cold Chain and Kulkarni Castings owe eighty lakh rupees, and both accounts show zero days overdue this morning.

> 1 C: "Deshmukh Dairy Cold Chain: ₹80 lakh · 0 days overdue | Kulkarni Castings: ₹80 lakh · 0 days overdue"

N006 · Deshmukh Dairy collects milk from sixty villages, sells to dozens of local distributors, and holds steady cash flows every week.

> 1 N: "Deshmukh Dairy: diversified buyers, steady weekly cash flow, strong collateral"

N007 · Kulkarni Castings sells almost its entire output to one overseas buyer whose home country is struggling, carries unhedged dollar debt, and was just put on a rating watch.

> 1 N: "Kulkarni Castings: single overseas buyer, unhedged USD debt, rating watch"

N008 · Vaishali taps the Kulkarni folder and asks Omkar why two identical balances carry completely different risk before a single rupee is missed.

> 1 S: Vaishali tapping Kulkarni Castings folder; Omkar pausing to think

N009 · By the end of today's class, you will trace the five sources of credit risk inside real branch files, compute Expected Loss on a basic exam calculator, separate what provisions cover from what bank capital absorbs, and apply the latest Reserve Bank of India rules on Partial Credit Enhancement and Large Exposures.

> 1 C: "Today: 5 Credit-Risk Sources → EL = PD × LGD × EAD → EL vs UL → Mitigants & PCE → RBI CRM & LEF Caps"

## Chapter 1 · Five Sources of Credit Risk Inside Five Kolhapur Files

N010 · Credit risk is the chance that a borrower or counterparty fails to meet its obligations on agreed terms, or that its credit quality worsens enough to hurt the bank's value.

> 1 C: "Credit Risk: failure to pay on agreed terms OR drop in credit quality that erodes value"

N011 · Before we open Omkar's drawer, notice what credit risk is not: if Bhima Bank runs short of cash to pay depositors today, that is liquidity risk, and if a clerk posts a wrong entry or a system crashes, that is operational risk.

> 1 C: "Credit Risk = borrower/counterparty failure · Liquidity Risk = funding shortage · Operational Risk = people, process, system failure"

N012 · Vaishali lays five separate Kolhapur files across the desk and tells Omkar that credit risk does not wear just one face.

> 1 S: five Kolhapur folders fanned out across the table as Field Officer Faizan walks in with a site report

N013 · File one is Pawar Auto Ancillaries, which skipped its quarterly term-loan instalment last Friday because its cash box ran dry.

> 1 C: "1. Default Risk — Pawar Auto Ancillaries: misses principal or interest payment outright"

N014 · That outright failure to pay principal or interest on time is default risk, the plainest form of credit risk every banker knows.

> 1 N: "Default Risk = borrower fails to pay principal or interest when due"

N015 · File two is Kulkarni Castings, our sleepless account from the opening: it paid this month's interest on the dot, yet an external agency just cut its credit rating by two notches.

> 1 C: "2. Migration / Spread Risk — Kulkarni Castings: 0 days overdue, yet 2-notch rating downgrade"

N016 · Omkar shrugs and says the account is still standard, so why worry today, and Vaishali shakes her head gently.

> 1 S: Omkar pointing to zero-overdue screen; Vaishali shaking her head

N017 · A falling rating pushes up the borrower's credit spread, drops the market value of any bonds the bank holds, and forces the bank to set aside higher regulatory capital immediately.

> 1 N: "Migration / Spread Risk hurts value and capital BEFORE a single payment is missed"

N018 · That is credit-rating migration risk, also called spread risk, and notice how it bites long before a single day of payment is missed.

> 1 C: "Key point: Downgrade = immediate value drop & higher risk weight even at 0 days past due"

N019 · File three is not one company but a fat rubber-banded bundle: twelve small foundries in the Kolhapur industrial belt, all supplying castings to the same tractor plant, alongside one large sugar-equipment group.

> 1 C: "3. Concentration Risk — 12 foundries tied to 1 buyer + 1 large sugar-equipment group"

N020 · When too much of a bank's loan book sits with one borrower, one connected group, or one single trade, a single local shock hits dozens of loans together; that is concentration risk.

> 1 N: "Concentration Risk = single-name, connected-group, or single-sector pile-up"

N021 · Pause right here for a quick desk check: if Kulkarni Castings pays every rupee on time this quarter after a two-notch downgrade, which source of credit risk has already hit Bhima Bank?

> 1 C: "Check: Kulkarni Castings pays on time after a 2-notch downgrade — which credit-risk source already hit?" · H: 5 s

N022 · Credit-rating migration risk, or spread risk, because the drop in rating lowers bond value and raises capital weight even with zero overdue days.

> 1 G: "Answer: Migration / Spread Risk — hurts before any payment default"

N023 · Now Faizan opens file four, Shinde Leather Exports, whose foreign buyer actually has plenty of local cash in its home bank account.

> 1 S: Faizan placing Shinde Leather Exports shipping file on the desk

N024 · Yet the buyer's government froze outward dollar remittances overnight during a foreign-exchange crisis, so the money cannot cross the border to Kolhapur.

> 1 C: "4. Country / Transfer Risk — Shinde Leather Exports: solvent buyer, but sovereign freezes outward FX"

N025 · When political turmoil, sovereign default, or exchange controls block payment from another nation, that is country risk and transfer risk, and it also hits domestic borrowers who depend heavily on one foreign market, which the Reserve Bank calls indirect country risk.

> 1 N: "Country & Transfer Risk includes indirect exposure through domestic borrowers tied to one foreign economy"

N026 · File five comes from Bhima Bank's treasury desk for a Kolhapur importer named Ghatge Textiles: the bank paid out rupees on a foreign-exchange forward contract at noon, and the counterparty collapsed before delivering the dollars that afternoon.

> 1 C: "5. Settlement / Counterparty Risk — Ghatge FX forward: rupees paid out, dollars never arrive"

N027 · Paying your leg of a trade while the other party fails before final settlement is settlement risk, a sharp form of counterparty risk.

> 1 N: "Settlement Risk (Herstatt-style) = bank delivers its leg; counterparty fails before settlement completes"

N028 · Behind all five files sits one rare extreme danger examiners love to name: annihilation risk, also known as tail risk, where a massive correlated economic shock wipes out a bank's capital across many borrowers at once.

> 1 C: "Annihilation / Tail Risk: rare, extreme correlated shock capable of wiping out bank capital"

N029 · Credit risk also splits by where trouble starts: internal factors come from lapses inside the bank or the borrower's own management, while external factors strike from the wider economy or market outside their control.

> 1 C: "Internal Factors: weak appraisal, poor monitoring, high leverage | External Factors: industry slump, cheap imports, FX swings, calamities"

N030 · Quick check before we pick up the calculator: suppose a profitable Indian textile mill faces a sudden flood of cheaper imports from abroad, squeezing its margins despite clean management — is that an internal factor or an external industry risk?

> 1 C: "Check: Profitable textile mill hit by cheaper foreign imports — internal factor or external industry risk?" · H: 5 s

N031 · External industry risk, because the shock comes from outside market competition rather than from poor internal management or weak bank appraisal.

> 1 G: "Answer: External factor — Industry Risk"

## Chapter 2 · Measuring Expected Loss on a Basic Calculator and Capital vs Provisions

N032 · Knowing where risk hides is step one, yet Vaishali still needs a rupee number before she prices Kulkarni Castings or sets aside a provision.

> 1 S: Vaishali turning to a blank notepad beside Omkar's basic 8-function calculator

N033 · Banks measure Expected Loss, written EL, by multiplying three simple ingredients: Probability of Default, Loss Given Default, and Exposure at Default.

> 1 C: "Expected Loss Formula: EL = PD × LGD × EAD"

N034 · First, Probability of Default, or PD, is the chance that the borrower will default over a given horizon, usually one year, expressed as a percentage or decimal.

> 1 N: "PD (Probability of Default) = likelihood borrower defaults within 1 year"

N035 · Second, Loss Given Default, or LGD, is the share of the exposure the bank still loses after selling collateral and recovering whatever it can, so LGD equals one hundred per cent minus the Recovery Rate.

> 1 C: "LGD (Loss Given Default) = 100% − Recovery Rate"

N036 · Third, Exposure at Default, or EAD, is the total rupee amount outstanding at the moment default happens, including the drawn loan plus the expected draw on any undrawn credit line.

> 1 N: "EAD (Exposure at Default) = drawn balance + expected draw on undrawn commitments"

N037 · Omkar looks at Deshmukh Dairy's prime cold-storage warehouse and says happily that strong collateral lowers Deshmukh's Probability of Default.

> 1 S: Omkar smiling at Deshmukh Dairy's property papers; Vaishali raising an eyebrow

N038 · Vaishali stops him right there: a mortgaged warehouse never stops a borrower's sales from falling, so collateral lowers Loss Given Default, never Probability of Default.

> 1 C: "Key distinction: Collateral reduces LGD (loss after default), NOT PD (chance of default)"

N039 · Keep this short line in your pocket: collateral cushions the fall, it does not stop the slip.

> 1 G: "Hook 1: Collateral cushions the fall (LGD), it does not stop the slip (PD)"

N040 · Now let us work Kulkarni Castings together on the basic eight-function exam calculator, one key step per line, with no brackets.

> 1 C: "Teacher Sum (Kulkarni Castings): EAD = ₹80 lakh · PD = 3% · Recovery Rate = 60%"

N041 · Kulkarni Castings has an Exposure at Default of eighty lakh rupees, a one-year Probability of Default of three per cent, and an expected recovery rate of sixty per cent from its pledged machinery and factory shed.

> 1 N: "Given: EAD = ₹80 lakh · PD = 3% (0.03) · Recovery = 60%"

N042 · Step one: find Loss Given Default by subtracting recovery from one hundred, so one hundred minus sixty gives forty per cent, or zero point four zero.

> 1 B: "Step 1: 100 − 60 = 40% → LGD = 0.40"

N043 · Step two: enter eighty for eighty lakh rupees, press multiply, enter zero point zero three for three per cent, and press equals; your screen shows two point four lakh rupees.

> 1 B: "Step 2: 80 × 0.03 = 2.4 (₹2.40 lakh)"

N044 · Step three: without clearing the screen, press multiply, enter zero point four zero for LGD, and press equals; your screen shows zero point nine six lakh rupees, which is ninety-six thousand rupees.

> 1 B: "Step 3: 2.4 × 0.40 = 0.96 lakh = ₹96,000"

N045 · So Bhima Bank expects to lose ninety-six thousand rupees on average in a normal year on an account like Kulkarni Castings.

> 1 C: "Result: EL = ₹96,000 per year"

N046 · Your turn now on the basic calculator, using another Kolhapur file, Jadhav Cold Storage, with an exposure of fifty lakh rupees, a Probability of Default of four per cent, and an expected recovery rate of seventy-five per cent.

> 1 C: "Learner Sum (Jadhav Cold Storage): EAD = ₹50 lakh · PD = 4% · Recovery = 75% → Find EL" · H: 10 s

N047 · Let us check each key press together: first, one hundred minus seventy-five gives an LGD of twenty-five per cent, or zero point two five.

> 1 B: "Step 1: LGD = 100 − 75 = 25% (0.25)"

N048 · Next, enter fifty, multiply by zero point zero four, press equals to get two lakh rupees, then multiply by zero point two five and press equals to get zero point five zero lakh rupees, which is fifty thousand rupees.

> 1 B: "Step 2: 50 × 0.04 = 2.00 | Step 3: 2.00 × 0.25 = 0.50 lakh = ₹50,000"

N049 · If you got one lakh fifty thousand rupees, you multiplied by the recovery rate of seventy-five per cent instead of subtracting it from one hundred first to get LGD.

> 1 N: "Common slip: using Recovery (75%) instead of LGD (100% − 75% = 25%)"

N050 · Now comes the next place Omkar stumbles: he asks Vaishali whether Bhima Bank holds Tier One capital to pay for that ninety-six thousand rupee Expected Loss.

> 1 S: Omkar jotting "EL → Tier 1 Capital" on his pad; Vaishali tapping his pen

N051 · Vaishali draws a tall bar divided in two: Expected Loss is the average loss you already know is coming, so you price it into the loan's interest rate as a credit spread and build loan-loss provisions for it.

> 1 C: "Expected Loss (EL) → Priced into interest spread + Covered by Provisions"

N052 · Unexpected Loss, written UL, is the sudden jump above average loss during a bad year, and that is what bank capital stands behind to keep the bank alive.

> 1 C: "Unexpected Loss (UL) → Absorbed by Bank Capital (Tier 1 & regulatory capital)"

N053 · Remember it in nine words: price for the average rain, hold capital for the flood.

> 1 G: "Hook 2: Price for the average rain (EL), hold capital for the flood (UL)"

N054 · Quick two-part check before we move to mitigants: first, if a borrower pledges a stronger factory mortgage, does that cut PD or LGD, and second, which buffer absorbs Unexpected Loss?

> 1 C: "Check: (1) Stronger mortgage cuts PD or LGD? (2) What absorbs Unexpected Loss?" · H: 7 s

N055 · A stronger mortgage cuts LGD, not PD, and bank capital absorbs Unexpected Loss while pricing and provisions handle Expected Loss.

> 1 G: "Answers: (1) LGD (2) Bank Capital"

## Chapter 3 · What Softens Credit Risk and the Latest RBI Rules on Partial Credit Enhancement

N056 · Once a banker has measured risk, the real craft is softening it before the money leaves the branch.

> 1 S: Vaishali laying a fresh sheet headed "Credit Risk Mitigation" between Omkar and Faizan

N057 · Banks rely on five everyday shields, shown together on your screen so we can unpack why each one works without rushing.

> 1 C: "Five Credit-Risk Mitigants: 1. Collateral · 2. Guarantees · 3. Netting · 4. Diversification & Syndication · 5. Loan Covenants"

N058 · First is collateral, or security, which reduces Loss Given Default only if the bank knows what the asset is truly worth and ensures nobody else has lent against it.

> 1 N: "1. Collateral: reduces LGD, provided valuation is independent and charge is registered"

N059 · Under Reserve Bank of India rules, every bank must follow a Board-approved valuation policy using professionally qualified independent valuers with no direct or indirect interest, and for any property valued at fifty crore rupees or above, the bank must obtain at least two independent valuation reports.

> 1 C: "RBI Valuation Rule: Board-approved policy · Independent valuers · ≥ 2 independent reports for properties ≥ ₹50 crore"

N060 · Banks also file security charges with CERSAI, the Central Registry of Securitisation Asset Reconstruction and Security Interest of India, so two branches cannot be fooled into lending on the same property.

> 1 N: "CERSAI registration stops multiple lending against the same asset"

N061 · Second is a guarantee, where a stronger third party promises to pay if the borrower fails. Institutional covers like the Export Credit Guarantee Corporation of India, or ECGC, and the Credit Guarantee Fund Trust for Micro and Small Enterprises, or CGTMSE, backstop lenders too, and their full claim rules wait for our guarantee class ahead.

> 1 C: "2. Guarantees: third-party / ECGC / CGTMSE backstops (full ECGC & CGTMSE mechanics in C25)"

N062 · Third is on-balance-sheet netting, where a bank has a legally enforceable right to set off a borrower's deposits against that borrower's loans, shrinking net exposure.

> 1 N: "3. Netting: legally enforceable set-off of loans against deposits lowers net exposure"

N063 · Fourth is spreading the bet through diversification across industries and regions, or syndication and consortium lending on large tickets so one failure never sinks one bank.

> 1 N: "4. Diversification & Syndication: spread across sectors, geographies, and multiple lenders"

N064 · Fifth is loan covenants — affirmative promises like insuring machinery and sending quarterly financials, and negative promises like taking no fresh debt or selling no fixed assets without the bank's consent — so the bank can step in early.

> 1 C: "5. Covenants: Affirmative (insure, report) & Negative (no fresh debt / no asset sale without consent)"

N065 · Now Vaishali pulls out a corporate bond file and introduces a sixth tool that examiners test again and again: Partial Credit Enhancement, or PCE.

> 1 S: Vaishali placing a corporate infrastructure bond prospectus on the desk

N066 · Why does Partial Credit Enhancement exist? Many solid infrastructure companies earn a triple B minus bond rating, yet insurance companies and pension funds can only invest in higher-rated double A bonds.

> 1 N: "Why PCE exists: lifts a BBB− corporate bond's rating so long-term investors can buy it"

N067 · So a bank provides a subordinated, irrevocable contingent line of credit right at the time of the bond issue, drawn only if the issuer's cash flows fall short while servicing the bonds.

> 1 C: "PCE = subordinated, irrevocable contingent line of credit drawn only for bond cash-flow shortfall"

N068 · Omkar immediately asks whether the bank can simply issue a bank guarantee to enhance the bond, and Vaishali underlines one firm rule from the Reserve Bank of India's Non-Fund Based Credit Facilities Directions that took effect in April twenty twenty-six.

> 1 S: Omkar writing "Bank Guarantee" and Vaishali crossing it out

N069 · Partial Credit Enhancement can never be provided by way of a guarantee; it must strictly be an irrevocable contingent line of credit.

> 1 C: "PCE Rule 1: Cannot be provided by way of a guarantee — must be an irrevocable contingent line of credit"

N070 · Now pay sharp attention to the updated exposure caps under those April twenty twenty-six Reserve Bank directions, because older textbooks still print the old twenty per cent single-bank limit.

> 1 N: "Updated RBI PCE rule (effective 1 April 2026): old 20% single-bank cap replaced"

N071 · Under the current Reserve Bank directions, a single bank's Partial Credit Enhancement is capped at fifty per cent of the bond issue size, and the aggregate exposure of all banks together for that bond issue is also capped at fifty per cent.

> 1 C: "PCE Cap on Bond Issue: Single bank ≤ 50% · All banks combined ≤ 50% of bond issue size"

N072 · On top of that, a bank's total Partial Credit Enhancement across all bonds put together cannot exceed twenty per cent of its Tier One capital.

> 1 C: "PCE Bank-Wide Cap: Total PCE exposure ≤ 20% of bank's Tier 1 capital"

N073 · Two rating rules protect quality: the bond's pre-enhanced rating cannot be lower than triple B minus from an accredited external credit assessment institution, or ECAI, and corporate bonds must remain rated by at least two ECAIs at all times.

> 1 C: "PCE Rating Floor: Pre-enhanced rating ≥ BBB− · Rated by ≥ 2 ECAIs at all times"

N074 · And if the line is ever drawn to cover a shortfall, that drawn tranche must be repaid within thirty days, and turns into a Non-Performing Asset, or NPA, if unpaid for ninety days or more from the due date.

> 1 N: "Drawn PCE tranche: repay within 30 days · NPA if unpaid ≥ 90 days from due date"

N075 · Tuck this four-beat hook into memory: fifty on the bond, twenty on Tier One, triple B minus floor, never a guarantee.

> 1 G: "Hook 3: 50% on the bond (single & total) · 20% of Tier 1 · BBB− floor (2 ECAIs) · Never a guarantee"

N076 · Quick check on Partial Credit Enhancement: suppose a company wants to issue a two hundred crore rupee bond rated triple B minus, and Bhima Bank has Tier One capital of four hundred crore rupees — what is the maximum Partial Credit Enhancement Bhima Bank can offer on this bond?

> 1 C: "Check: Bond = ₹200 cr (BBB−) · Bank Tier 1 = ₹400 cr · Max PCE by one bank?" · H: 10 s

N077 · Check both caps on your calculator: fifty per cent of the two hundred crore rupee bond is one hundred crore rupees, while twenty per cent of four hundred crore rupees Tier One capital is eighty crore rupees, so the tighter cap of eighty crore rupees binds Bhima Bank.

> 1 B: "50% × 200 = ₹100 cr | 20% × 400 = ₹80 cr → Lower cap binds: ₹80 crore"

## Chapter 4 · RBI Credit Risk Management Governance and Large Exposures Caps

N078 · Individual loans look tidy on a branch desk until you zoom out to the whole bank's balance sheet, which is why the Reserve Bank lays down clear governance and concentration guardrails.

> 1 S: Vaishali opening Bhima Bank's Board-approved Credit Risk Management binder

N079 · First, every commercial bank must put in place a comprehensive Board-approved Credit Risk Management Policy covering related-party lending, country risk, unhedged foreign currency exposures, property valuation and valuer empanelment, and current or cash-credit account discipline.

> 1 C: "RBI Governance: Comprehensive Board-approved Credit Risk Management Policy"

N080 · Every credit appraisal must be independent and objective — the bank cannot simply rely on appraisal reports prepared by outside consultants or the borrower's own in-house consultants — and an independent Credit Audit reviews whether the credit risk management policy is actually working on the ground.

> 1 N: "Independent appraisal (no reliance on borrower's consultants) + Credit Audit reviews CRM policy effectiveness"

N081 · Two identification rules start at five crore rupees: every non-individual borrower at or above five crore rupees needs a twenty-digit Legal Entity Identifier, or LEI, before any fresh sanction or renewal, and banks report such exposures to the Central Repository of Information on Large Credits, or CRILC.

> 1 C: "₹5 crore threshold: 20-digit LEI mandatory for non-individual borrowers · CRILC reporting starts at ₹5 crore"

N082 · For borrowers with foreign currency borrowings like Kulkarni Castings, banks must also assess Unhedged Foreign Currency Exposure, or UFCE, comparing potential exchange-rate loss against earnings before interest and depreciation, and hold extra standard provisioning and higher risk weights when that ratio climbs too high.

> 1 N: "UFCE: measure potential FX loss vs EBID → incremental provisioning (20–80 bps) & +25% pts risk weight above 75%"

N083 · Now turn to concentration caps under the Reserve Bank's Large Exposures Framework, or LEF, which keeps any single borrower or corporate group from bringing down a bank.

> 1 S: Vaishali drawing a stepped ladder of percentage caps on the whiteboard

N084 · Before you memorise a single percentage, hear the base they all sit on: under the Large Exposures Framework, the eligible capital base is the bank's effective Tier One capital, never total capital.

> 1 C: "LEF Base: Eligible Capital Base = Effective Tier 1 Capital (NOT Tier 1 + Tier 2)"

N085 · An exposure becomes a Large Exposure once it equals or exceeds ten per cent of Tier One capital, and banks must even check for economic interdependence whenever exposure to one name exceeds five per cent of Tier One capital.

> 1 C: "LEF Triggers: ≥ 10% of Tier 1 = Large Exposure · > 5% of Tier 1 = check economic interdependence"

N086 · For a single counterparty, the exposure cap is twenty per cent of Tier One capital, and only in exceptional cases may the bank's Board allow an additional five per cent, taking it to twenty-five per cent.

> 1 C: "Single Counterparty Cap: 20% of Tier 1 (+5% Board exceptional approval = 25%)"

N087 · For a group of connected counterparties, the hard ceiling is twenty-five per cent of Tier One capital at all times, with no extra five per cent Board extension.

> 1 C: "Group of Connected Counterparties Cap: 25% of Tier 1 (hard cap, no +5%)"

N088 · Two specialist limits also sit on Tier One capital: interbank exposures other than intra-day are capped at twenty-five per cent, and a single regular Non-Banking Financial Company, or NBFC, is capped at twenty per cent, or twenty-five per cent for a connected NBFC group.

> 1 C: "Tier 1 Specialist Caps: Interbank 25% · Single regular NBFC 20% · Connected NBFC group 25%"

N089 · Watch one sharp exception for a gold-loan NBFC with at least half its loans against gold: that single cap is seven point five per cent of total capital funds, rising to twelve point five per cent if the extra five per cent funds infrastructure on-lending.

> 1 C: "Gold-loan NBFC Exception: 7.5% of Total Capital Funds (12.5% with 5% infrastructure on-lending)"

N090 · And on country risk, whenever a bank's net funded exposure to any country reaches one per cent or more of its total assets, it must maintain a Board-approved Country Risk Management policy and internal country rating reviewed at least once a year, and its exposure limit for any country cannot exceed its regulatory capital except for insignificant-risk countries.

> 1 C: "Country Risk: ≥ 1% of total assets triggers policy & internal rating (annual review) · Cap ≤ regulatory capital (excl. insignificant risk)"

N091 · Hold this four-part ladder for the Large Exposures Framework: ten makes it large, twenty caps one name, twenty-five caps a group, all on Tier One.

> 1 G: "Hook 4: 10% = Large · 20% = Single (+5% Board) · 25% = Group · All on Tier 1"

N092 · Test it on a classic exam trap right now: a bank has total capital of seven hundred fifty crore rupees and Tier One capital of five hundred crore rupees — what is its normal maximum exposure to one single corporate borrower?

> 1 C: "Check: Total Capital = ₹750 cr · Tier 1 Capital = ₹500 cr · Normal single-borrower cap?" · H: 10 s

N093 · Ignore the seven hundred fifty crore rupee total capital, enter five hundred on your calculator, multiply by zero point two zero, and press equals to get one hundred crore rupees.

> 1 B: "500 × 0.20 = ₹100 crore (Tier 1 base, NOT ₹750 cr total capital)"

## Chapter 5 · Belagavi Branch Case Study (Five Questions)

N094 · Now let us leave Kolhapur and step into Malaprabha Commercial Bank in Belagavi, where Credit Risk Officer Raghavendra, Branch Head Shobhana, Appraisal Officer Javed, and Audit Officer Kalyani are reviewing five files before their quarterly committee meeting.

> 1 S: Malaprabha Commercial Bank, Belagavi conference room · Raghavendra, Shobhana, Javed, and Kalyani

N095 · Question one: Javed presents a Belagavi weaving mill with clean management and regular payments, yet its margins suddenly dropped because cheaper imported fabric flooded the domestic market — which category of credit risk factor is hitting this mill?

> 1 C: "Case Q1: Clean weaving mill squeezed by cheaper imported fabric — which risk factor?" · H: 5 s

N096 · External industry risk. The near miss is internal operational or management risk, which is wrong because the shock came from outside market competition rather than internal lapses inside the mill or bank.

> 1 G: "Q1 Answer: External industry risk (not internal management risk)"

N097 · Question two: Raghavendra reviews a Belagavi cold-storage loan with an Exposure at Default of forty lakh rupees, a one-year Probability of Default of five per cent, and an expected recovery rate of sixty per cent — calculate the Expected Loss on your basic calculator.

> 1 C: "Case Q2: EAD = ₹40 lakh · PD = 5% · Recovery = 60% → Calculate EL" · H: 10 s

N098 · Subtract sixty from one hundred for an LGD of forty per cent, then multiply forty by zero point zero five to get two lakh rupees, and multiply by zero point four zero to get eighty thousand rupees; using sixty per cent recovery directly is the slip that gives one lakh twenty thousand rupees.

> 1 B: "LGD = 100 − 60 = 40% | 40 × 0.05 = 2.00 | 2.00 × 0.40 = 0.80 lakh = ₹80,000"

N099 · Question three: Malaprabha Commercial Bank has total capital of nine hundred crore rupees and Tier One capital of six hundred crore rupees, and three connected sugar mills under one promoter group ask for fresh limits — what is the bank's maximum aggregate exposure to this connected group under the Large Exposures Framework?

> 1 C: "Case Q3: Total Capital = ₹900 cr · Tier 1 = ₹600 cr · Max exposure to a connected group?" · H: 10 s

N100 · One hundred fifty crore rupees, found by multiplying six hundred crore rupees of Tier One capital by twenty-five per cent; taking twenty-five per cent of nine hundred crore rupees total capital is wrong because the Large Exposures Framework uses Tier One capital as its eligible capital base.

> 1 B: "600 × 0.25 = ₹150 crore (Tier 1 base, not ₹900 cr total capital)"

N101 · Question four: an infrastructure company asks Shobhana to issue a bank guarantee as Partial Credit Enhancement for its corporate bond currently rated double B plus — can Malaprabha Commercial Bank approve this proposal?

> 1 C: "Case Q4: Infrastructure firm seeks Bank Guarantee as PCE on a BB+ bond — permissible?" · H: 7 s

N102 · No, it fails on two separate Reserve Bank rules: Partial Credit Enhancement can never be given as a bank guarantee, and the bond's pre-enhanced rating must be at least triple B minus, whereas double B plus sits below that floor; approving it on the assumption that a fifty per cent cap is the only test misses both mandatory eligibility rules.

> 1 G: "Q4 Answer: Not permissible — fails on both form (no guarantee) and rating floor (needs ≥ BBB−)"

N103 · Question five: Kalyani audits a Belagavi logistics park file where a sixty crore rupee property was accepted as primary collateral based on a single valuation report from one empanelled valuer — what Reserve Bank valuation gap has Kalyani spotted?

> 1 C: "Case Q5: ₹60 crore property accepted with 1 valuation report — what RBI rule is breached?" · H: 5 s

N104 · For properties valued at fifty crore rupees or above, banks must obtain a minimum of two independent valuation reports; thinking one empanelled report suffices misses the fifty crore rupee two-report threshold.

> 1 G: "Q5 Answer: Needs minimum 2 independent valuation reports (property ≥ ₹50 crore)"

## Chapter 6 · Quick-Fire Past-Exam Drill and Wrap-Up

N105 · Six rapid-fire checks on points we have not quizzed yet, one sharp thought at a time.

> 1 C: "Quick-Fire Drill: 6 untouched past-exam checks"

N106 · First: what do bankers call a rare, extreme correlated shock across the loan book that can wipe out the bank's entire capital?

> 1 C: "QF1: Rare extreme correlated shock that can wipe out bank capital?" · H: 5 s

N107 · Annihilation risk, or tail risk.

> 1 G: "QF1: Annihilation risk (tail risk)"

N108 · Second: what is the primary purpose of a Credit Audit inside a commercial bank?

> 1 C: "QF2: Primary purpose of a Credit Audit?" · H: 5 s

N109 · To review the effectiveness of the bank's Credit Risk Management policy and compliance with sanction terms, rather than merely checking daily vouchers.

> 1 G: "QF2: Review effectiveness of Credit Risk Management policy"

N110 · Third: what percentage of Tier One capital turns an exposure into a Large Exposure, and what smaller percentage triggers an economic interdependence check?

> 1 C: "QF3: Large Exposure trigger % and economic interdependence check % (of Tier 1)?" · H: 7 s

N111 · Ten per cent of Tier One capital defines a Large Exposure, and above five per cent triggers the economic interdependence check.

> 1 G: "QF3: ≥ 10% = Large Exposure · > 5% = economic interdependence check"

N112 · Fourth: at what aggregate exposure threshold does the twenty-digit Legal Entity Identifier become mandatory for non-individual borrowers, and what is the single-borrower exposure cap for a gold-loan NBFC?

> 1 C: "QF4: LEI threshold (non-individual) & single gold-loan NBFC cap?" · H: 7 s

N113 · Five crore rupees and above for the Legal Entity Identifier, and seven point five per cent of total capital funds for a gold-loan NBFC, rising to twelve point five per cent if the extra five per cent is for infrastructure on-lending.

> 1 G: "QF4: LEI ≥ ₹5 crore · Gold-loan NBFC = 7.5% of Total Capital (12.5% with 5% infra)"

N114 · Fifth: under Partial Credit Enhancement, how many accredited external rating agencies must rate a corporate bond at all times, and what is the bank-wide Tier One capital cap on all Partial Credit Enhancement combined?

> 1 C: "QF5: Minimum ECAIs rating a PCE corporate bond & bank-wide Tier 1 PCE cap?" · H: 7 s

N115 · At least two accredited external rating agencies at all times, and twenty per cent of the bank's Tier One capital across all Partial Credit Enhancement exposures combined.

> 1 G: "QF5: ≥ 2 ECAIs at all times · Total PCE ≤ 20% of Tier 1 capital"

N116 · Sixth and last: at what share of total assets must a bank put in place a Board-approved Country Risk Management policy and internal country rating for a country?

> 1 C: "QF6: Threshold of total assets triggering Country Risk policy & internal rating?" · H: 5 s

N117 · One per cent or more of the bank's total assets, reviewed at least once a year and reckoning indirect country risk as well.

> 1 G: "QF6: Net funded exposure ≥ 1% of total assets (annual review + indirect country risk)"

N118 · Before we shut the Kolhapur folders, pause and recall four anchors from memory: the Expected Loss formula, what collateral reduces, which buffer absorbs Unexpected Loss, and the single versus group caps under the Large Exposures Framework.

> 1 C: "Closing Recall: 1. EL formula · 2. Collateral cuts PD or LGD? · 3. UL buffer · 4. LEF single & group caps" · H: 8 s

N119 · EL equals PD times LGD times EAD; collateral cuts LGD, not PD; bank capital absorbs Unexpected Loss while pricing and provisions cover Expected Loss; and under the Large Exposures Framework, single counterparty is capped at twenty per cent and connected groups at twenty-five per cent of Tier One capital.

> 1 G: "Recap: EL = PD×LGD×EAD · Collateral → LGD · Capital → UL · LEF 20% / 25% of Tier 1"

N120 · Here is your homework before we meet next time: once you know credit risk exists, how do banks score a borrower from triple A to D — and what is the difference between internal ratings and external ratings?

> 1 C: "C22 Homework: How do banks score a borrower from AAA to D — and what is the difference between internal and external ratings?"

N121 · Vaishali closes the Kulkarni Castings folder with a clear action plan on top, and Omkar finally knows why two identical loan balances never tell the same story; fold those four hooks into your notebook, and we will open the rating ladder together in Kolhapur next class.

> 1 S: Vaishali and Omkar closing the two ₹80 lakh folders at Bhima Bank, Kolhapur · end card "Next: C23 — Credit Rating Models & Scoring"
