C17 · "Infrastructure Projects and RBI's Project Finance Rules" · CLASS EDITION (r1, with cue sheet)

- Status: c1 (23 Dec 2026) · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + model_script_B05.md + story_C.md + abm_c1_status.md + gemini_ABM_PLAN_C_r1.md §C17

- Plan: gemini_ABM_PLAN_C_r1.md §C17 + abm_c1_status.md + gemini_ABM_DEPTH_C_r1.md §C4.5 + bank.csv C4.5 rows (2708, 2730–2731, 2754, 2792–2807, 2950, 3115, 3235, 3238–3243). Course order: C16 → C17 → C18.

- Syllabus: C4.5 (Infrastructure Projects & RBI Project Finance Directions, 2025 — unique characteristics & ALM mismatch, PPP road models: BOT, BOT-Toll, BOT-Annuity, HAM; RBI Project Finance Directions 2025 effective 1 Oct 2025: project finance definition ≥51% cash flows, three phases, 90% financial closure, 50%/75% minimum land/RoW, 85% economic life tenor cap, pre-DCCO lender exposure floor, DCCO deferment ceilings 3 yr infra / 2 yr non-infra, 30-day review & 180-day resolution timeline, 10% SBCF cost overrun, 25% one-time scope change, standard-asset provisioning during construction & operation plus quarterly DCCO-delay add-on; Take-out finance conditional vs unconditional, 5/25 flexible structuring, Partial Credit Enhancement).

- Facts & Proof: from_gemini_ABM_SCRIPT_C17_r1_part2.md, rows cited as [F1]–[F12]. All sums verified twice in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Infrastructure & Project Finance (RBI Project Finance Directions 2025, Ref. 12873, effective 1 Oct 2025; RBI Master Direction 13156 · in force to 31 Dec 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_latest.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), continuing from C16. Vaishali (Branch Manager) is invited onto a consortium review committee examining a four-lane state highway bypass — Sahyadri Expressway SPV Limited (another customer, not Sarang Pumps) — whose construction is fourteen months late because the land acquisition did not arrive on time. Omkar joins her as junior note-taker. Case study uses fresh faces at Koyna Mercantile Bank, Sangli: Mahendra (Regional Credit Head), Snehal (Project Finance Officer), and Rajaram (Risk Reviewer) evaluating Karad Solar Park SPV and Karad Commercial Residency. All names and figures illustrative.

- Confusion points (spoon-fed): (a) BOT-Toll puts traffic risk on the private builder, whereas BOT-Annuity and HAM shift traffic risk to the government authority (N026–N034); (b) Under RBI Project Finance Directions 2025 effective 1 Oct 2025, maximum DCCO deferment is 3 years for infrastructure and 2 years for non-infrastructure including CRE and CRE-RH — replacing the old 2+1+1 four-year court-case split, which belongs strictly on the trap card (N042–N051); (c) Construction provisioning is 1.00% for infrastructure and CRE-RH and 1.25% for CRE, dropping once operational to 0.40%, 0.75%, and 1.00% respectively — while DCCO deferment adds 0.375% per quarter for infra and 0.5625% per quarter for non-infra, reversed once commercial operations begin (N052–N068); (d) Take-out finance solves the bank's Asset-Liability Mismatch (ALM), not just liquidity, and unconditional take-out shifts credit risk whereas conditional take-out depends on milestones (N069–N076).

- Memory hooks (4, all original to this lesson): (1) "Fifty for PPP, seventy-five for the rest, eighty-five caps the life" (N022); (2) "Toll rides on traffic; Annuity and HAM ride on the authority" (N033); (3) "Three for roads, two for the rest — add three-seven-five or five-six-two-five each quarter" (N058); (4) "Banks build the bridge; long-term funds carry it home" (N073).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, DCCO, PPP, BOT, HAM, ALM, CRE, NPA, SPV, SBCF, IDC, NHAI, PCE, IIFCL, NaBFID); every short form expanded on first spoken use. All numbers and years written in words in every spoken line (zero spoken digits).

- Not in this video: legal documentation, hypothecation vs mortgage vs pledge, third-party guarantee clauses, and limitation periods (taught in C18). Old limits on lending against promoters' shares were replaced in 2026 under RBI Master Direction 13156 and are not taught here.

- Length: ~3,850 spoken words, 96 lines, ~30 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C17_r1_part2.md) accompanies this script with verbatim script_check_latest.py PASS output, opened official RBI 12873 / 60678 / 13156 sources with exact paragraphs and verbatim quotes, double-checked sums, bank.csv C4.5 coverage table, Blind Listening Pass, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Three-Phase Project Timeline & Land Gate Board · Road PPP Risk Split Card · RBI 2025 DCCO & Trap Comparison Board · Provisioning Matrix & Calculator Pad · Take-Out & 5/25 ALM Bridge.

## Warm-up & C16 Homework Bridge

N001 · On a quiet Wednesday morning in Kolhapur, Vaishali shuts her branch cabin door and packs a thick blue consortium folder into her briefcase.

> S: title card "Infrastructure Projects & RBI's Project Finance Rules" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · Good to sit with you today. That blue folder is not Sarang Pumps — it belongs to a four-lane highway bypass project that is already fourteen months late because the land did not arrive on time.

> S: Kolhapur branch desk · blue consortium folder labeled "Sahyadri Expressway SPV Ltd — 14 Months Delayed"

N003 · Vaishali has been asked to join the consortium review committee examining that highway, and Omkar is riding along with his notebook.

> S: Vaishali and Omkar walking out toward the zonal committee room

N004 · Remember the question we carried out of our last class: standard factories take one to two years to build, so what special Reserve Bank of India rules govern twenty-year roads, power plants, and ports?

> C: "C16 Homework: What special RBI rules govern 20-year roads, power plants & ports?" · H: 4 s

N005 · Today we answer that exact question using the Reserve Bank of India Project Finance Directions of two thousand twenty-five, which came into force on October first, two thousand twenty-five.

> C: "Edition Banner: RBI (Project Finance) Directions, 2025 (Ref. 12873) · Effective 1 Oct 2025 · In force to 31 Dec 2026"

N006 · We will walk through five things together: why infrastructure loans behave differently, who pays in road public-private partnership models, how far completion dates may move, how provisions work with two live sums, and how take-out finance rescues a bank's balance sheet.

> M: 5-stop roadmap — 1. Infra & Phases · 2. Road PPP Models · 3. DCCO Rules · 4. Provisioning Sums · 5. Take-Out & 5/25

## Part 1: Why Infrastructure Loans Are Different & Project Finance Basics

N007 · Inside the committee room, Omkar opens the highway file and asks Vaishali why a road loan cannot simply be appraised like a textile mill or a pump factory.

> S: Zonal committee table · highway map unrolled beside loan file

N008 · Vaishali points to three stubborn realities of infrastructure projects: a long gestation period before the first rupee of revenue arrives, heavy upfront capital spending, and delays in land acquisition or environmental clearances.

> C: "Why Infra Is Different: 1. Long gestation · 2. Heavy upfront capex · 3. Land & clearance delays · 4. ALM mismatch"

N009 · Then she adds the fourth reality that worries every bank treasury: Asset-Liability Mismatch, or ALM for short.

> B: "ALM Mismatch: 1–3 yr deposits funding 15–20 yr loans"

N010 · Most commercial bank deposits mature in one to three years, yet a highway, port, or power plant needs fifteen to twenty years to repay its debt.

> C: "RBI Master Direction 13156 (Para 142): Long-term infra lending creates ALM mismatch"

N011 · That is why infrastructure loans are structured as Project Finance inside a ring-fenced Special Purpose Vehicle, or SPV — a separate company created solely to build and run that one asset.

> C: "SPV = Ring-fenced company built for one project"

N012 · Under the two thousand twenty-five Reserve Bank Directions, a loan qualifies as Project Finance only when at least fifty-one percent of its repayment is planned to come from the project's own cash flows, under a common agreement with all lenders.

> C: "Project Finance Test (Para 9m): >= 51% repayment from project cash flows + common lender agreement"

N013 · Before you move ahead, test that threshold once: what minimum share of repayment must come from the project's own cash flows for RBI to treat it as Project Finance?

> C: "Quick Check: Minimum repayment share from project cash flows?" · H: 5 s

N014 · At least fifty-one percent. If repayment relies mainly on the parent company's other factories, it is corporate lending, not Project Finance.

> G: "Answer: At least 51% from project cash flows"

N015 · Next, the Directions divide every project's life into three clean phases: the Design phase, the Construction phase, and the Operational phase.

> M: "Three Phases (Para 11): Design -> Financial Closure -> Construction -> Actual DCCO -> Operational"

N016 · The Design phase ends at Financial Closure — the milestone where financing agreements covering at least ninety percent of the total project cost become legally binding on all stakeholders.

> C: "Financial Closure (Para 9h): Minimum 90% of total project cost legally tied up"

N017 · Once financial closure is reached, the Construction phase runs until the day before actual commercial operations begin, and the Operational phase runs from that day until the last rupee is repaid.

> G: "Construction = FC to day before Actual DCCO · Operational = Actual DCCO to full repayment"

N018 · Now comes the exact rule that tripped Sahyadri Expressway: before a bank disburses its first rupee of construction money, how much land or right of way must already be in hand?

> S: Vaishali tapping the land acquisition sheet in the blue folder

N019 · Paragraph eighteen of the two thousand twenty-five Directions sets two clear gates: fifty percent minimum land or right of way for infrastructure projects under the public-private partnership, or PPP, model, and seventy-five percent for all other projects.

> C: "Pre-Disbursement Land / RoW Gate (Para 18): PPP Infra = 50% · All Other Projects = 75% · Transmission lines = lender-decided"

N020 · For power transmission lines alone, the lender decides the required right of way. Two more structural guardrails sit beside that land gate.

> N: "Transmission lines: right of way left to lender discretion"

N021 · First, the original or revised repayment tenor — including any moratorium period — cannot exceed eighty-five percent of the project's economic life. Second, during construction, each consortium lender must hold a minimum exposure floor so no bank stays as a tiny passenger.

> C: "Tenor Cap (Para 13c): <= 85% of economic life (incl. moratorium) · Lender Floor (Para 15): <= 1,500 cr -> 10% · > 1,500 cr -> 5% or Rs 150 cr (whichever higher)"

N022 · Keep our first memory hook right here: fifty for PPP, seventy-five for the rest, eighty-five caps the life.

> G: "Hook 1: Fifty for PPP, seventy-five for the rest, eighty-five caps the life"

N023 · Notice one quiet relief in that exposure floor rule: once actual commercial operations begin, that minimum lender floor disappears so banks can freely sell or transfer their loan.

> N: "Para 15: Pre-DCCO lender floor lifts after Actual DCCO (enables loan transfer / take-out)"

N024 · One quick check on the land gate: a private hospital — not a PPP project — asks for its first construction disbursement with sixty percent of its land registered. Can the bank disburse?

> C: "Quick Check: Non-PPP project has 60% land registered — can the bank disburse?" · H: 5 s

N025 · No — all projects outside PPP infrastructure need at least seventy-five percent land availability before disbursement.

> G: "Answer: No — 75% minimum required for non-PPP projects"

## Part 2: Who Pays in Road PPP Models? (BOT, Toll, Annuity, and HAM)

N026 · Before Vaishali checks the highway's delay, Omkar asks a basic question that appears again and again in CAIIB exams: in a public-private partnership road, who actually pays the builder back?

> S: Omkar sketching a highway toll plaza in his notebook

N027 · Vaishali tells him four short stories — one for each road model the exam tests. First is the umbrella model: Build-Operate-Transfer, or BOT.

> C: "BOT (Build-Operate-Transfer): Private builder builds -> operates during concession -> transfers road back to government"

N028 · Imagine a contractor building a two-hundred-kilometre bypass with its own money and bank loans, running the road for twenty years, and handing it back to the government at year twenty. That whole family is BOT.

> N: "BOT = umbrella family; differs by who collects revenue"

N029 · Now split BOT into two opposite payment stories. In BOT-Toll, the builder installs toll booths and collects fees directly from every truck and car that drives through.

> C: "BOT-Toll Story: Builder invests 100% · Collects toll from users · BUILDER bears traffic & revenue risk"

N030 · If an expressway opens nearby and truck traffic drops by half, the builder's toll cash dries up — so in BOT-Toll, the private builder carries the traffic and revenue risk.

> B: "BOT-Toll = Traffic risk on PRIVATE BUILDER"

N031 · Now flip the story to BOT-Annuity. Here the builder still builds and maintains the highway, but the National Highways Authority of India — NHAI — pays the builder a fixed amount every six months regardless of how many cars pass.

> C: "BOT-Annuity Story: Builder builds & maintains · Authority pays fixed semi-annual annuity · GOVERNMENT bears traffic risk"

N032 · Because the builder receives that fixed annuity even on quiet days, the government authority carries the traffic risk, while the builder carries only construction and maintenance risk.

> B: "BOT-Annuity = Traffic risk on GOVERNMENT AUTHORITY"

N033 · Finally comes the Hybrid Annuity Model, or HAM — India's favourite modern highway blend. During construction, the government pays forty percent of the project cost in milestone instalments, and the builder arranges sixty percent through bank debt and equity.

> C: "HAM (Hybrid Annuity Model): 40% Govt grant during construction · 60% Builder debt+equity · Paid back via fixed annuities + interest + O&M · NHAI collects toll"

N034 · Once the road opens, NHAI collects the toll from commuters and pays the builder's sixty percent back over fifteen years through fixed semi-annual annuities plus interest and maintenance fees. Hold our second hook: toll rides on traffic; annuity and HAM ride on the authority.

> G: "Hook 2: Toll rides on traffic; Annuity and HAM ride on the authority"

N035 · Let us check that right now: a bank is financing a HAM highway where actual vehicle count turns out thirty percent below forecast. Does that traffic drop directly cut the builder's scheduled annuity from NHAI?

> C: "Quick Check: Traffic drops 30% on a HAM road — does it cut the builder's annuity?" · H: 5 s

N036 · No — in HAM, as in BOT-Annuity, NHAI collects the toll and carries the traffic risk, so the builder's annuity depends on keeping the road open and maintained, not on vehicle count.

> G: "Answer: No — traffic risk sits with NHAI, not the builder"

## Part 3: DCCO and How Long It May Move Under RBI's 2025 Directions

N037 · Now Vaishali turns to the heart of the blue folder: Sahyadri Expressway's original completion date has slipped by fourteen months because local land handovers stalled.

> S: Committee room · project timeline showing 14-month slip past original DCCO

N038 · Every project loan has one crucial milestone written into the sanction letter: the Date of Commencement of Commercial Operations, or DCCO. That is the planned day the highway starts collecting toll or the power plant starts supplying electricity.

> C: "DCCO = Date of Commencement of Commercial Operations (planned start of commercial revenue)"

N039 · When a project cannot meet its DCCO, that delay triggers a credit event under the two thousand twenty-five Directions. Banks cannot simply ignore it and hope for the best.

> C: "Credit Event -> 30-day Review Period -> Resolution Plan implemented within 180 days from end of Review Period"

N040 · Under paragraphs twenty-five, twenty-seven, and twenty-eight, lenders get a thirty-day Review Period from the credit event to decide on a Resolution Plan, and they must implement that plan within one hundred eighty days after the Review Period ends — otherwise the loan is downgraded to Non-Performing Asset, or NPA, immediately.

> B: "Miss 180-day implementation window -> Immediate NPA downgrade"

N041 · Now comes the number every CAIIB officer must know cold: inside a valid Resolution Plan, how far can banks defer DCCO from the original DCCO while keeping the loan classified as Standard?

> S: Vaishali writing two numbers cleanly on the committee whiteboard

N042 · Under paragraph twenty-six of the two thousand twenty-five Directions, the permitted deferment ceiling is up to three years from original DCCO for infrastructure projects, and up to two years from original DCCO for non-infrastructure projects — including Commercial Real Estate, or CRE, and Commercial Real Estate Residential Housing, or CRE-RH.

> C: "RBI 2025 DCCO Deferment Ceilings (Para 26a): Infrastructure = Up to 3 years · Non-Infra (incl. CRE & CRE-RH) = Up to 2 years"

N043 · Look back at Sahyadri Expressway: a fourteen-month land delay sits comfortably inside the three-year ceiling for infrastructure projects, so the committee can keep the loan Standard if all resolution conditions are met.

> G: "Sahyadri Expressway: 14-month delay <= 3-year infra ceiling -> eligible to remain Standard"

N044 · What if the delay also pushes up construction costs? Paragraph twenty-six allows lenders to fund cost overruns through a Standby Credit Facility, or SBCF, up to ten percent of the original project cost — over and above Interest During Construction, or IDC.

> C: "Cost Overrun (Para 26b): Standby Credit Facility (SBCF) up to 10% of original project cost (in addition to IDC)"

N045 · And what if the highway itself is widened from four lanes to six? A change in scope and size — where project cost rises by twenty-five percent or more of the original outlay — is permitted only once during the entire lifetime of the project.

> C: "Scope & Size Change (Para 26c): Cost rise >= 25% of original outlay · Permitted ONLY ONCE in project lifetime"

N046 · Now pause at our Trap Card, because older coaching notes and past-year questions still circulate superseded rules.

> C: "TRAP CARD (Old Rules — Superseded from 1 Oct 2025): Old DCCO 2+1+1 (4 yrs for court cases) · Draft 5% provision never enacted · Old promoter-share lending limits replaced in 2026"

N047 · Before October two thousand twenty-five, infrastructure DCCO could move two years ordinarily, plus one year for non-promoter reasons, plus one more year — four years total — for court cases. Under the two thousand twenty-five Directions, that four-year split is gone; the ceiling is three years for infrastructure and two years for non-infrastructure.

> B: "Trap Alert: Do NOT use the old 4-year court-case ceiling for new 2025-Directions projects"

N048 · One transition note from paragraph seven: projects that reached financial closure on or before October first, two thousand twenty-five stay on the earlier rules unless a fresh credit event occurs. Old limits on lending against promoters' shares were also replaced in two thousand twenty-six, so never quote them as today's rule.

> N: "Para 7 transition: pre-1 Oct 2025 FC stays on old rule unless fresh credit event · Promoter-share limits superseded in 2026 (Master Direction 13156)"

N049 · Quick check before we pick up the calculator: a commercial shopping mall — classified as CRE — faces a thirty-month construction delay under the two thousand twenty-five Directions. Can the bank defer DCCO by thirty months and keep it Standard?

> C: "Quick Check: CRE shopping mall needs 30-month DCCO deferment under 2025 Directions — Standard or NPA?" · H: 5 s

N050 · No — CRE falls under non-infrastructure projects, where the maximum deferment is two years, or twenty-four months. A thirty-month delay crosses the ceiling, so it must be downgraded to NPA.

> G: "Answer: NPA — 30 months exceeds the 2-year (24-month) Non-Infra / CRE ceiling"

N051 · Second quick check: how many times during a project's lifetime may lenders approve a change in scope and size with a twenty-five percent or higher cost rise?

> C: "Quick Check: How many times is a >= 25% scope & size change allowed?" · H: 5 s

N052 · Only once during the entire lifetime of the project.

> G: "Answer: Only once in the project's lifetime"

## Part 4: Provisioning While Building, After DCCO, and During Deferment (Two Worked Sums)

N053 · Omkar looks relieved that Sahyadri Expressway can stay Standard — until Vaishali flips to the provisioning sheet and reminds him that keeping a delayed loan Standard still costs the bank real profit today.

> S: Vaishali opening the Provisioning Matrix on the committee table

N054 · Under paragraph thirty-two of the two thousand twenty-five Directions, every Standard project loan carries a general provision on its funded outstanding — and the rate drops sharply once construction ends and repayment begins.

> C: "General Standard-Asset Provision (Para 32 — on funded outstanding): Construction vs Operational"

N055 · During the Construction phase, the standard provision is one point zero zero percent for infrastructure and all other non-CRE projects, one point zero zero percent for CRE Residential Housing, and one point two five percent for Commercial Real Estate.

> C: "Construction Phase Rates: Infra & All Others = 1.00% · CRE-RH = 1.00% · CRE = 1.25%"

N056 · Once the project enters the Operational phase — after actual DCCO and once repayment of interest and principal starts — those rates drop to zero point four zero percent for infrastructure and all other non-CRE projects, zero point seven five percent for CRE-RH, and one point zero zero percent for CRE.

> C: "Operational Phase Rates: Infra & All Others = 0.40% · CRE-RH = 0.75% · CRE = 1.00%"

N057 · Now add the DCCO-deferment charge under paragraph thirty-three. For every quarter that DCCO is deferred, the bank must hold an additional specific provision on top of the construction rate: zero point three seven five percent per quarter for infrastructure, and zero point five six two five percent per quarter for non-infrastructure including CRE and CRE-RH.

> C: "DCCO Deferment Add-on (Para 33): Infra = +0.375% per quarter · Non-Infra (incl. CRE & CRE-RH) = +0.5625% per quarter · Reversed at Actual DCCO"

N058 · Best of all, paragraph thirty-three states that this entire quarterly add-on is reversed once commercial operations actually commence. Hold our third memory hook: three for roads, two for the rest — add three-seven-five or five-six-two-five each quarter.

> G: "Hook 3: Three for roads, two for the rest — add three-seven-five or five-six-two-five each quarter"

N059 · Let us work our first sum together on Vaishali's actual committee file — Sahyadri Expressway SPV Limited.

> S: Teacher worked sum on calculator pad

N060 · The consortium's funded outstanding on this highway is four hundred crore rupees. Because the land arrived fourteen months late, the committee's Resolution Plan defers DCCO by five full quarters — fifteen months, giving a one-month buffer.

> C: "Teacher Sum: Infra Highway · Funded O/S = Rs 400 cr · DCCO deferred = 5 quarters (15 months for 14-month delay)"

N061 · Step one: find the base construction provision at one percent. On your basic calculator, press four hundred, multiply by one, press percent — you get four crore rupees.

> B: "Step 1 (Base 1.00%): 400 x 1 % = Rs 4.00 cr"

N062 · Step two: find the five-quarter deferment add-on for infrastructure. Press five, multiply by zero point three seven five, press equals — you get one point eight seven five percent.

> B: "Step 2a (Add-on rate): 5 x 0.375 = 1.875%"

N063 · Now press four hundred, multiply by one point eight seven five, press percent — you get seven point five zero crore rupees.

> B: "Step 2b (Add-on amount): 400 x 1.875 % = Rs 7.50 cr"

N064 · Step three: add the base and the add-on. Four plus seven point five zero equals eleven point five zero crore rupees — that is two point eight seven five percent of the loan held while construction finishes.

> G: "Total Provision during Deferment: 4.00 + 7.50 = Rs 11.50 cr (2.875%)"

N065 · Once the highway opens and repayment starts, that seven point five zero crore add-on reverses, and the base rate drops to zero point four zero percent. Four hundred times zero point four zero percent equals one point six zero crore rupees — releasing nine point nine zero crore rupees back to profit.

> G: "Post-DCCO Operational (0.40%): 400 x 0.40 % = Rs 1.60 cr · Profit Released = Rs 9.90 cr"

N066 · Now your turn on the basic calculator. A non-infrastructure cement plant — not CRE — has a funded outstanding of two hundred crore rupees, and its DCCO is deferred by four quarters, or twelve months. Calculate the total standard-asset provision the bank must hold during deferment.

> C: "Learner Sum: Non-Infra Cement Plant · Funded O/S = Rs 200 cr · Deferred = 4 quarters · Find total provision (Base + Add-on)" · H: 10 s

N067 · Let us check each key press together. Base construction provision at one percent of two hundred crore is two crore rupees. For non-infrastructure, four quarters times zero point five six two five percent equals two point two five percent — and two hundred times two point two five percent equals four point five zero crore rupees.

> B: "Base: 200 x 1% = Rs 2.00 cr · Add-on: 4 x 0.5625% = 2.25% -> 200 x 2.25% = Rs 4.50 cr"

N068 · Add them together: two plus four point five zero equals six point five zero crore rupees, or three point two five percent of the funded loan.

> G: "Answer: Rs 6.50 crore (3.25%)"

## Part 5: Take-Out Finance, 5/25 Structuring, and Partial Credit Enhancement

N069 · Once the committee clears Sahyadri Expressway's fifteen-month deferment, Omkar asks the sharpest strategic question of the morning: once the road finally opens, why would a commercial bank funded by two-year deposits want to hold a fifteen-year highway loan?

> S: Committee room wrapping up · Vaishali pointing to the refinancing clause

N070 · The answer is Take-Out Finance — the classic banking tool built specifically to solve the Asset-Liability Mismatch in infrastructure lending.

> C: "Take-Out Finance: Commercial bank funds early construction -> Long-term institution takes over post-DCCO -> Solves ALM mismatch"

N071 · A commercial bank funds the initial construction phase — say five to seven years. Once the highway reaches actual DCCO and earns steady cash, a long-term institution like India Infrastructure Finance Company Limited, IIFCL, or the National Bank for Financing Infrastructure and Development, NaBFID, buys the loan for the remaining fifteen years.

> N: "Long-term take-out institutions: IIFCL, NaBFID, insurance & pension funds"

N072 · Remember why paragraph fifteen of the two thousand twenty-five Directions matters here: the minimum individual lender floor lifts after actual DCCO, letting the construction bank step out cleanly.

> N: "Post-DCCO: Pre-DCCO lender floor lifts -> clean exit via Take-Out"

N073 · Keep our fourth memory hook: banks build the bridge; long-term funds carry it home.

> G: "Hook 4: Banks build the bridge; long-term funds carry it home"

N074 · Exams also test the two flavours of Take-Out Finance. In an unconditional take-out, the take-out institution must buy the loan on the agreed date regardless of performance, so credit risk shifts fully off the bank's books. In a conditional take-out, the transfer happens only if the project meets agreed milestones like actual DCCO or revenue targets.

> C: "Unconditional Take-Out = Mandatory buyout (credit risk shifts fully) · Conditional Take-Out = Buyout only if milestones met"

N075 · Two companion tools sit right beside Take-Out Finance in past papers. First is the five-twenty-five flexible structuring scheme, where a long-term infrastructure loan is amortised over a twenty-five-year economic life — within the eighty-five percent tenor cap — while banks refinance or hand off the debt every five years to match their deposit tenors.

> C: "5/25 Flexible Structuring: 25-year economic life amortisation (within 85% cap) + refinancing every 5 years"

N076 · Second is Partial Credit Enhancement, or PCE — an irrevocable, limited credit line provided by banks to boost the credit rating of an infrastructure SPV's bonds so pension and insurance funds can buy them, triggered only if the bond issuer defaults.

> C: "Partial Credit Enhancement (PCE): Irrevocable credit line boosting infra bond rating · Triggered on bond default"

N077 · One quick check before our case study: what is the primary risk that Take-Out Finance helps a commercial bank manage?

> C: "Quick Check: Primary risk solved by Take-Out Finance?" · H: 5 s

N078 · Asset-Liability Mismatch — replacing short-to-medium-term commercial bank funding with long-term institutional money once construction is over.

> G: "Answer: Asset-Liability Mismatch (ALM)"

## Part 6: Case Study — Koyna Mercantile Bank, Sangli

N079 · Now let us leave Kolhapur and step into a fresh regional office at Koyna Mercantile Bank in Sangli, where Regional Credit Head Mahendra sits with Project Finance Officer Snehal and Risk Reviewer Rajaram.

> S: Koyna Mercantile Bank, Sangli · Mahendra, Snehal, and Rajaram at a conference table

N080 · Two new project files sit on their table under the two thousand twenty-five Directions. File one is Karad Solar Park SPV — a PPP infrastructure solar plant with a twenty-five-year economic life.

> C: "Case File 1: Karad Solar Park SPV · PPP Infrastructure · 25-year economic life"

N081 · File two is Karad Commercial Residency — a CRE-RH residential housing project with a funded outstanding of three hundred crore rupees, currently seeking a four-quarter DCCO deferment. Let us answer five rapid-fire committee questions together.

> C: "Case File 2: Karad Commercial Residency · CRE-RH · Funded O/S = Rs 300 cr · 4-quarter DCCO deferment"

N082 · Question one: before Koyna Mercantile Bank releases the first construction tranche to Karad Solar Park SPV — a PPP infrastructure project — what minimum percentage of land or right of way must be available?

> C: "Case Q1: Minimum land / RoW required for PPP Infra (Karad Solar Park)?" · H: 5 s

N083 · Fifty percent — under paragraph eighteen, infrastructure projects under the PPP model require fifty percent land availability before disbursement, compared to seventy-five percent for all other projects.

> G: "Answer: 50% (PPP infrastructure)"

N084 · Question two: Karad Solar Park has a twenty-five-year economic life. Using your basic calculator, what is the maximum permitted repayment tenor — including any moratorium period — under paragraph thirteen?

> C: "Case Q2: 25-year economic life -> Max repayment tenor (incl. moratorium) at 85% cap?" · H: 7 s

N085 · Press twenty-five, multiply by eighty-five, press percent — twenty-one point two five years. The total repayment tenor including moratorium cannot cross eighty-five percent of economic life.

> G: "Answer: 21.25 years (25 x 85%)"

N086 · Question three: turning to Karad Commercial Residency, which is classified as CRE-RH, what is the maximum DCCO deferment allowed under the two thousand twenty-five Directions without downgrading the account to NPA?

> C: "Case Q3: Max DCCO deferment for CRE-RH (Karad Commercial Residency) without NPA?" · H: 5 s

N087 · Up to two years — CRE and CRE-RH both fall under the non-infrastructure ceiling of two years, not the three-year infrastructure ceiling.

> G: "Answer: Up to 2 years"

N088 · Question four: calculate the total standard-asset provision — base construction plus deferment add-on — that Koyna Mercantile Bank must hold on Karad Commercial Residency's three hundred crore rupee funded outstanding during its four-quarter deferment.

> C: "Case Q4: CRE-RH · Rs 300 cr · 4 quarters deferment · Total provision (Base 1.00% + Add-on 0.5625%/qtr)?" · H: 10 s

N089 · Base construction provision for CRE-RH is one percent of three hundred crore, or three crore rupees. Four quarters at zero point five six two five percent equals two point two five percent — giving six point seven five crore rupees. Together, total provision equals nine point seven five crore rupees, or three point two five percent.

> G: "Answer: Rs 9.75 crore (Rs 3.00 cr base + Rs 6.75 cr add-on = 3.25%; drops to 0.75% = Rs 2.25 cr once operational)"

N090 · Question five: once Karad Solar Park achieves actual DCCO, Mahendra recommends signing an unconditional take-out finance agreement with a long-term infrastructure institution. Name two concrete benefits this gives Koyna Mercantile Bank.

> C: "Case Q5: Two benefits of unconditional take-out finance post-DCCO?" · H: 7 s

N091 · First, it removes the bank's Asset-Liability Mismatch by transferring a twenty-year loan to a long-term lender; second, because it is unconditional, credit risk shifts completely off Koyna Mercantile Bank's balance sheet — and the pre-DCCO lender floor no longer blocks the exit.

> G: "Answer: (1) Solves ALM mismatch · (2) Shifts credit risk fully off bank's books (post-DCCO floor lifted)"

## Closing Recall & Homework

N092 · Pause for a quiet moment and recall our four memory hooks from today's highway committee before I speak them aloud.

> C: "Final Recall: 4 Hooks — Land/Life · PPP Risk · DCCO & Quarters · Take-Out Bridge" · H: 8 s

N093 · First: fifty for PPP, seventy-five for the rest, eighty-five caps the life. Second: toll rides on traffic; annuity and HAM ride on the authority.

> G: "Hooks 1 & 2 anchored"

N094 · Third: three for roads, two for the rest — add three-seven-five or five-six-two-five each quarter. Fourth: banks build the bridge; long-term funds carry it home.

> G: "Hooks 3 & 4 anchored"

N095 · Before we meet again, carry this question from the sanction desk into our next class: once a loan is sanctioned, what exact legal documents and third-party guarantee clauses ensure the bank can actually enforce recovery in court?

> C: "C17 Homework: What legal documents & third-party guarantee clauses ensure court-enforceable recovery?"

N096 · Vaishali clips the approved fifteen-month deferment note onto Sahyadri Expressway's blue folder, and next time we open the bank's security vault in Kolhapur to see what turns a sanctioned loan into an enforceable legal claim.

> S: Kolhapur closing · approved deferment note clipped to blue folder beside security vault key
