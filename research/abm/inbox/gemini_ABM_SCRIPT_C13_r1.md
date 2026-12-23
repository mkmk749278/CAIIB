# C13 · "Seventy-Three Days to Wait, Cash Needed on Monday: Bills, Discounting Rules, and TReDS" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (including Pace section) + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + gemini_ABM_PLAN_C_r1_part2.md §C12–C13 + gemini_ABM_DEPTH_C_r1.md.

- Syllabus: C3.6 (Bills/Receivables Finance — Bill Purchase vs. Bill Discounting, Clean vs. Documentary, DP vs. DA, Factoring vs. Forfaiting), C3.7 (RBI Guidelines for Discounting/Rediscounting of Bills — genuine trade bills vs. accommodation bills, recourse, rediscounting & Repo bans), C3.8 (Trade Receivables Discounting System — RBI TReDS Directions, 2026 rbi.org.in Id=13526, MSME Notification S.O. 4845(E) ₹250 crore threshold).

- Story: Bhima Bank, Kolhapur (Vaishali, Branch Manager; Omkar, Credit Officer; Faizan, Field Officer) & Sarang Pumps Private Limited (Mr. Mohite and Tejal) holding a 73-day ₹10 lakh invoice on Western Agro Tractors Limited (turnover ₹420 crore). Case study: Palar Commercial Bank, Vellore (Natarajan, Chief Manager; Malathi, Credit Officer; Sivakumar, promoter of Vellore Precision Gears; buyer Coromandel Heavy Earthmovers Limited, turnover ₹340 crore).

- Note: Part 2 (from_gemini_ABM_SCRIPT_C13_r1_part2.md) accompanies this script with script_check.py PASS output, opened official primary sources (RBI 13526, RBI 10878, RBI 156, PIB 2196858) with verbatim quotes and paragraph numbers, bank.csv C3.6–C3.8 coverage, double-checked arithmetic for every sum, and the blind listening pass.

## Warm-up

N001 · At Bhima Bank's Kolhapur branch, Tejal slides a fresh ten-lakh-rupee invoice across Omkar's desk: Western Agro Tractors will pay in seventy-three days, yet her copper supplier wants cash on Monday morning.

> S: title card "Bills, Discounting Rules & TReDS" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · Pull up a seat beside Omkar's counter, and keep your basic calculator beside you for two quick bill sums.

> N: "Bhima Bank, Kolhapur · Sarang Pumps ₹10 lakh, 73-day tractor invoice"

N003 · Last time we asked how banks finance trade through Bills and RBI's TReDS platform instead of lending against open book debts in a Cash Credit account.

> N: "Answering previous class question: Bills Finance & TReDS"

N004 · Today we follow Tejal's ten-lakh-rupee invoice from a traditional bank bill counter all the way onto TReDS, so you can separate bill purchase from bill discounting, spot a fake friendly bill, and know who bears the loss on TReDS.

> N: "Today: Bill Purchase vs. Discounting · RBI Bill Rules · TReDS 2026"

N005 · Vaishali steps over from her cabin and reminds Omkar that a bank never hands out cash on a plain verbal promise; it needs a binding trade instrument backed by real goods.

> N: "Why bills beat open book debts: legally enforceable trade instrument"

## Chapter 1 — Bills of Exchange: Purchase vs. Discounting, DP vs. DA

N006 · Before we run Tejal's numbers, let us put plain English on what a Bill of Exchange actually is under the Negotiable Instruments Act, eighteen eighty-one.

> N: "Bill of Exchange (NI Act, 1881): unconditional written order to pay"

N007 · It is an unconditional written order signed by the seller — called the drawer — directing the buyer — called the drawee — to pay a certain sum of money to a named person, called the payee.

> N: "Drawer = Seller | Drawee = Buyer | Payee = Person receiving payment"

N008 · Here, Sarang Pumps is the drawer, Western Agro Tractors is the drawee, and Bhima Bank becomes the payee once Tejal hands the bill over for finance.

> N: "Sarang Pumps (Drawer) → Western Agro Tractors (Drawee) → Bhima Bank (Payee)"

N009 · Now watch the first exam distinction that trips counter officers: the line between purchasing a bill and discounting a bill.

> N: "Core distinction: Bill Purchase vs. Bill Discounting"

N010 · If a bill is payable immediately on presentation — called a demand bill or sight bill — the bank buys it outright and calls the facility Bill Purchase.

> N: "Demand / Sight Bill (payable on presentation) → Bill Purchase"

N011 · If a bill gives the buyer a fixed credit period — say sixty, seventy-three, or ninety days — it is called a usance bill or time bill, and the bank deducts interest upfront and calls it Bill Discounting.

> N: "Usance / Time Bill (fixed future credit period) → Bill Discounting"

N012 · Because Western Agro Tractors pays after seventy-three days, Tejal's bill is a usance bill, so Bhima Bank handles it under Bill Discounting, never Bill Purchase.

> N: "Tejal's 73-day bill = Usance Bill → Bill Discounting"

N013 · Next, Omkar checks what papers sit clipped to the bill: a bill with no transport receipts attached is a Clean Bill, whereas a bill accompanied by a lorry receipt, railway receipt, or bill of lading and invoice is a Documentary Bill.

> N: "Clean Bill (no transport docs) vs. Documentary Bill (LR / RR / BL attached)"

N014 · Documentary bills split into two delivery instructions for the buyer's bank: Documents against Payment, or DP, and Documents against Acceptance, or DA.

> N: "Documentary Bills: DP (Documents against Payment) vs. DA (Documents against Acceptance)"

N015 · Under DP, the collecting bank hands over the lorry receipt so the buyer can collect the pumps only after the buyer pays cash in full — standard for demand or sight bills.

> N: "DP = Hand over transport documents ONLY against full payment (Sight bills)"

N016 · Under DA, the collecting bank hands over the lorry receipt once the buyer writes Accepted and signs across the usance bill, binding the buyer to pay on maturity seventy-three days later.

> N: "DA = Hand over transport documents against buyer's signed acceptance (Usance bills)"

N017 · Quick check before our first sum: if a seller hands Bhima Bank a demand bill payable at sight, does the bank classify it as Bill Purchase or Bill Discounting?

> N: "Check: Demand / Sight Bill — Bill Purchase or Bill Discounting? · H: 5 s"

N018 · Bill Purchase — a demand or sight bill is always purchased, whereas a usance or time bill is always discounted.

> N: "Answer: Bill Purchase (Demand = Purchase | Usance = Discount)"

## Chapter 2 — Calculating Bill Discounting Proceeds on the Basic Calculator

N019 · Tejal now asks Omkar the practical question every borrower asks: if Bhima Bank discounts her ten-lakh-rupee, seventy-three-day bill at twelve per cent per annum, she wants to know how much cash lands in her account on Monday.

> N: "Teacher Sum · Face Value ₹10,00,000 | Usance 73 days | Rate 12% p.a. (365-day year)"

N020 · On a three-hundred-sixty-five-day year, the formula is simple: Discount equals Face Value times Rate times Usance Days divided by three hundred sixty-five.

> N: "Discount = Face Value × Rate × (Days ÷ 365) | Net Proceeds = Face Value − Discount"

N021 · Let us press it step by step on a basic exam calculator: type ten lakh, press multiply, twelve, per cent — the screen shows one lakh twenty thousand rupees for a full year.

> N: "Step 1: 1000000 × 12 % = ₹1,20,000 (full-year interest)"

N022 · Now press multiply, seventy-three, divided by three hundred sixty-five, equals — the screen shows twenty-four thousand rupees as the upfront discount.

> N: "Step 2: 120000 × 73 ÷ 365 = ₹24,000 (73-day discount)"

N023 · Subtract twenty-four thousand rupees from ten lakh rupees, and Bhima Bank credits nine lakh seventy-six thousand rupees to Sarang Pumps on Monday morning.

> N: "Step 3: 10,00,000 − 24,000 = ₹9,76,000 (Net Proceeds)"

N024 · Let us check that a second way: seventy-three divided by three hundred sixty-five is one-fifth of a year, and one-fifth of twelve per cent is two point four per cent; two point four per cent of ten lakh rupees is twenty-four thousand rupees — exact.

> N: "Double-check: 73 ÷ 365 = 0.2 | 12% × 0.2 = 2.4% | 2.4% × ₹10L = ₹24,000"

## Learner Sum — Usance Bill Discounting Proceeds

N025 · Your turn on the basic calculator, using a three-hundred-sixty-five-day year.

> N: "Learner Sum · Face Value ₹15,00,000 | Usance 146 days | Rate 10% p.a. (365-day year)"

N026 · A supplier brings a fifteen-lakh-rupee usance bill payable in one hundred forty-six days, and the bank's discount rate is ten per cent per annum.

> N: "Given: ₹15,00,000 | 146 days | 10% p.a. | Basis: 365 days"

N027 · Calculate the discount amount and the net proceeds credited to the supplier.

> N: "Find Discount & Net Proceeds · H: 10 s"

N028 · First, fifteen lakh times ten per cent gives one lakh fifty thousand rupees for a full year; multiply by one hundred forty-six and divide by three hundred sixty-five to get sixty thousand rupees of discount.

> N: "Step 1–2: 1500000 × 10 % = ₹1,50,000 → × 146 ÷ 365 = ₹60,000"

N029 · Subtract sixty thousand rupees from fifteen lakh rupees, and the net proceeds are fourteen lakh forty thousand rupees.

> N: "Step 3: 15,00,000 − 60,000 = ₹14,40,000 (Net Proceeds)"

N030 · Checking a second way: one hundred forty-six divided by three hundred sixty-five is zero point four, times ten per cent is four per cent, and four per cent of fifteen lakh rupees is sixty thousand rupees — exact.

> N: "Double-check: 146 ÷ 365 = 0.4 | 10% × 0.4 = 4% | 4% × ₹15L = ₹60,000"

## Chapter 3 — RBI's Rules on Bill Discounting: Genuine Trade vs. Friendly Bills

N031 · Before Omkar books the bill, Vaishali asks Faizan a pointed question: he must check whether those submersible pumps actually left the Shiroli factory on a lorry, or whether this is just paper between friends.

> N: "RBI Bill Discounting Safeguards (RBI Circular on Discounting / Rediscounting of Bills)"

N032 · That draws the sharpest red line in bill finance: a Trade Bill arises from a genuine sale and movement of goods or actual services, backed by an invoice and transport proof.

> N: "Trade Bill = Genuine sale & movement of goods or actual services rendered"

N033 · An Accommodation Bill — bankers also call it a friendly bill or a kite bill — is drawn between two friendly firms or sister concerns with zero goods behind it, purely to raise quick bank cash.

> N: "Accommodation / Friendly / Kite Bill = NO underlying goods or trade"

N034 · RBI's bill-discounting guidelines lay down a flat ban: accommodation bills must never be purchased, discounted, or negotiated by any bank, and branches must verify the genuineness of the underlying trade documents.

> N: "RBI Rule: Accommodation bills strictly PROHIBITED; verify underlying trade docs"

N035 · Watch a second RBI rule on ordinary bank discounting that exam writers love to flip: outside TReDS, banks must not discount or negotiate bills marked without recourse.

> N: "Ordinary bank discounting: NEVER 'without recourse' — bank keeps recourse to drawer"

N036 · Why? Because a without-recourse stamp strips the bank of its legal right under the Negotiable Instruments Act to recover from its own borrower — the drawer — if the buyer defaults.

> N: "Outside TReDS: Bank keeps full WITH-RECOURSE right against its borrower"

N037 · Three more RBI rules on bill rediscounting come up often in banking exams, so pack them cleanly together.

> N: "RBI Rediscounting & Repo Rules (3 quick rules)"

N038 · First, a bank can rediscount only usance bills held by other banks; it must not rediscount bills earlier discounted by NBFCs, except bills arising from the sale of light commercial vehicles and two or three wheelers.

> N: "No rediscounting of NBFC bills EXCEPT LCVs & 2/3-wheelers"

N039 · Second, while banks may use commercial judgment to discount genuine services-sector bills, services-sector bills are never eligible for rediscounting.

> N: "Services-sector bills: May be discounted if genuine, NEVER rediscounted"

N040 · Third, banks must never use discounted or rediscounted bills as collateral in a Repo transaction.

> N: "RBI Ban: Discounted / rediscounted bills CANNOT be used as Repo collateral"

N041 · Quick check: if a bank discounts an ordinary domestic trade bill at its branch counter, should the bill carry a with-recourse obligation or a without-recourse stamp?

> N: "Check: Ordinary branch bill discounting — with recourse or without recourse? · H: 5 s"

N042 · With recourse — RBI directs banks not to purchase, discount, or negotiate ordinary bills bearing a without-recourse clause, because the bank must keep its right to recover from the drawer.

> N: "Answer: With recourse (RBI bars 'without recourse' on ordinary branch bills)"

## Chapter 4 — TReDS: Upload to Cash, Step by Step, Under the 2026 RBI Directions

N043 · Now Tejal raises a smart objection: if Bhima Bank discounts her bill with recourse, a late payment from Western Agro Tractors still hits Sarang Pumps' credit limit, and she wants competing banks to bid for a lower rate.

> N: "Tejal's dilemma: High rate, credit limit blocked, and recourse risk"

N044 · Vaishali smiles and opens the Reserve Bank of India's Trade Receivables Discounting System — TReDS — governed by the RBI Trade Receivables Discounting System Directions, two thousand twenty-six, issued on twenty-third June, two thousand twenty-six under the Payment and Settlement Systems Act, two thousand seven.

> N: "TReDS = Electronic platform under RBI TReDS Directions, 2026 (23 June 2026)"

N045 · In plain words, TReDS is an RBI-authorised electronic auction platform where small MSME sellers convert unpaid invoices from big buyers into immediate cash by letting multiple banks and NBFC-Factors bid against each other.

> N: "TReDS: MSME sellers auction accepted invoices to multiple competing financiers"

N046 · First, let us check who is allowed to sell and which big buyers are required by law to join.

> N: "TReDS Eligibility: Who sells & who MUST onboard as a buyer?"

N047 · Only Micro, Small, and Medium Enterprises — MSMEs defined under the MSMED Act, two thousand six — can participate as Sellers on TReDS; a large non-MSME company can only be a Buyer, never a Seller.

> N: "Sellers = MSMEs ONLY (MSMED Act, 2006) | Large companies = Buyers only"

N048 · And by Ministry of MSME Notification dated seventh November, two thousand twenty-four, the mandatory onboarding threshold for corporate buyers was cut from five hundred crore rupees down to turnover above two hundred fifty crore rupees, alongside all Central Public Sector Enterprises.

> N: "Mandatory Buyer Onboarding (Nov 2024): Turnover > ₹250 crore + all CPSEs (down from ₹500 cr)"

N049 · Because Western Agro Tractors has a turnover of four hundred twenty crore rupees — well above two hundred fifty crore rupees — it must be registered on TReDS.

> N: "Western Agro Tractors (₹420 cr turnover > ₹250 cr) → Must be on TReDS"

N050 · Second, who are the permitted participants on TReDS? Pay close attention here, because past exams loved asking about the fourth participant, and the twenty-twenty-six Directions now list five.

> N: "TReDS Participants (RBI 2026 Directions, Para 12): 5 Categories"

N051 · The original three participants are MSME Sellers, Buyers, and Financiers — meaning banks and NBFC-Factors permitted under the Factoring Regulation Act, two thousand eleven.

> N: "Core 3: (1) MSME Sellers · (2) Buyers · (3) Financiers (Banks & NBFC-Factors)"

N052 · Insurance Companies were added as the fourth participant in two thousand twenty-three to offer credit insurance, and the twenty-twenty-six Directions also list a fifth participant: any Credit Guarantee Fund Trust notified by the Government of India.

> N: "4th Participant: Insurance Companies | 5th (2026): Govt-notified Credit Guarantee Fund Trust"

N053 · Now let us walk through TReDS from Tejal's upload on Monday morning to cash in her bank account, step by step.

> N: "TReDS Step-by-Step Flow (Upload → Accept → Bid → Cash → Settlement)"

N054 · Step one: Tejal uploads her ten-lakh-rupee invoice onto the TReDS platform, which turns the invoice into a digital instrument called a Factoring Unit, or FU.

> N: "Step 1: MSME Seller uploads invoice → creates Factoring Unit (FU)"

N055 · Note the twin term: when the MSME seller uploads the invoice, that is normal factoring; when the big buyer initiates and uploads the Factoring Unit itself, the RBI Directions call it Reverse Factoring.

> N: "Seller uploads = Factoring | Buyer uploads = Reverse Factoring"

N056 · Step two: Western Agro Tractors logs in and accepts the Factoring Unit online; once accepted, it carries the same legal enforceability as a physical bill under the Negotiable Instruments Act and Factoring Regulation Act.

> N: "Step 2: Buyer accepts FU online → Legally binding instrument (NI Act & FRA)"

N057 · Crucially, under the twenty-twenty-six Directions, acceptance creates an unconditional obligation for the buyer to pay on the due date, with zero right for the buyer to claim set-offs for quality disputes or anything else.

> N: "Para 15(i): Buyer's unconditional duty to pay — NO set-offs for quality disputes"

N058 · At the same time, Tejal gives a declaration that those pumps are not already financed or charged to another bank, and the platform files the assignment with CERSAI and notifies both working-capital banks so nobody double-finances the same invoice.

> N: "Double-finance guard: Seller undertaking + CERSAI filing + intimation to CC banks"

N059 · Step three: multiple registered Financiers view the accepted Factoring Unit and place competitive discount-rate bids transparently; Tejal picks the lowest rate, say nine per cent instead of twelve per cent.

> N: "Step 3: Multiple Financiers bid transparently → Seller accepts best rate"

N060 · Step four: the winning financier sends the discounted cash directly into Tejal's own bank account — the Directions require funds due to the seller to be credited in the seller's bank account only.

> N: "Step 4: Winning financier credits cash directly into MSME Seller's bank account only"

N061 · Step five: seventy-three days later, on the due date, Western Agro Tractors pays the full ten lakh rupees directly to the winning financier through the authorised payment system.

> N: "Step 5 (Day 73): Buyer pays ₹10 lakh directly to winning Financier"

N062 · Now pause on the single biggest exam trap in this whole chapter: if Western Agro Tractors defaults on day seventy-three, who bears the loss?

> N: "THE BIG TRAP: Buyer defaults on Day 73 — who bears the loss? · H: 5 s"

N063 · Under Paragraph Twenty of the RBI TReDS Directions, two thousand twenty-six, every Factoring Unit discounted on TReDS is strictly without recourse to the seller — nobody can come back to Sarang Pumps for a single rupee.

> N: "Para 20: Strictly WITHOUT RECOURSE to MSME Seller — Financier bears buyer default"

N064 · The financier bears the buyer's credit risk, and default by the buyer is not the responsibility of the TReDS platform either.

> N: "Buyer default risk = Financier's risk (NOT the MSME seller, NOT the TReDS operator)"

N065 · Notice how cleanly that contrasts with ordinary branch discounting: at a branch counter, bill discounting is with recourse to the seller, whereas on TReDS, discounting is strictly without recourse to the MSME seller.

> N: "Contrast: Branch Bill Discounting = WITH recourse | TReDS = WITHOUT recourse to MSME"

N066 · Three quick two thousand twenty-six TReDS rules round out the syllabus: first, every TReDS operator must maintain a minimum net-worth of twenty-five crore rupees on an ongoing basis, with existing operators given until thirty-first March, two thousand twenty-eight to comply.

> N: "2026 Rule 1 (Paras 9–11): TReDS operator minimum net-worth = ₹25 crore (existing by 31 Mar 2028)"

N067 · Second, financiers may trade discounted Factoring Units in a secondary market by further discounting or rediscounting them to other financiers.

> N: "2026 Rule 2 (Para 19): Secondary market — financiers can rediscount FUs to other financiers"

N068 · Third, if a financier buys credit insurance on TReDS, the insurance premium can never be charged to the MSME seller, and credit insurance does not count as a Credit Risk Mitigant for prudential capital relief.

> N: "2026 Rule 3 (Para 21): Insurance premium NEVER on seller; NOT a Credit Risk Mitigant (CRM)"

N069 · One last pair of terms from past papers so you never mix them up: Factoring finances short-term domestic or export trade receivables — on TReDS always without recourse — whereas Forfaiting finances medium-to-long-term export receivables for capital goods, always without recourse to the exporter.

> N: "Factoring (short-term receivables) vs. Forfaiting (medium/long-term export receivables, without recourse)"

N070 · Quick check: on TReDS, if a large corporate buyer defaults on the due date, can the winning financier recover the money from the MSME seller or from the TReDS operator?

> N: "Check: Corporate buyer defaults on TReDS — can financier recover from MSME or TReDS? · H: 5 s"

N071 · Neither — TReDS discounting is strictly without recourse to the MSME seller, and buyer default is not the responsibility of the TReDS platform; the financier bears the buyer's credit risk.

> N: "Answer: Neither — Financier bears buyer default risk (without recourse to MSME)"

## Case Study — Palar Commercial Bank, Vellore

N072 · Now we leave Kolhapur for Palar Commercial Bank in Vellore, where Chief Manager Natarajan and Credit Officer Malathi are reviewing the trade-receivables desk of Sivakumar, proprietor of Vellore Precision Gears, an MSME unit.

> N: "Case Study · Palar Commercial Bank, Vellore · Vellore Precision Gears (MSME)"

N073 · Sivakumar supplies twenty lakh rupees of precision gearboxes on seventy-three days' credit to Coromandel Heavy Earthmovers Limited, a company with an annual turnover of three hundred forty crore rupees.

> N: "Buyer: Coromandel Heavy Earthmovers Ltd (Turnover ₹340 cr) | Invoice: ₹20L, 73 days"

N074 · Five questions follow — listen to each situation, pause, and give the banker's answer.

> N: "5-Mark Case Study · Listen, pause, solve"

N075 · First, Coromandel's accounts head tells Sivakumar that his company does not have to register on TReDS because its three-hundred-forty-crore-rupee turnover is below five hundred crore rupees.

> N: "Case Q1 Data: Buyer turnover ₹340 crore — claims ₹500 crore threshold"

N076 · Question one: is Coromandel's accounts head right about the mandatory TReDS onboarding threshold?

> N: "Case Q1: Is ₹340 crore buyer exempt from mandatory TReDS onboarding? · H: 7 s"

N077 · No — the Ministry of MSME lowered the mandatory TReDS onboarding threshold from five hundred crore rupees to turnover above two hundred fifty crore rupees in November two thousand twenty-four, so Coromandel must onboard.

> N: "Answer Q1: No — Mandatory onboarding threshold is turnover > ₹250 crore (Nov 2024)"

N078 · Many exam candidates still carry the old five-hundred-crore-rupee threshold in their head and miss the updated two-hundred-fifty-crore-rupee cut-off.

> N: "Wrong road: Relying on the superseded ₹500 crore limit"

N079 · Second, once Coromandel accepts the twenty-lakh-rupee, seventy-three-day Factoring Unit on TReDS, Sivakumar accepts a financier's bid at nine per cent per annum on a three-hundred-sixty-five-day year.

> N: "Case Q2 Data: ₹20,00,000 | 73 days | 9% p.a. | 365-day year"

N080 · Question two: calculate the discount deducted and the net amount credited to Sivakumar's bank account.

> N: "Case Q2: Discount and Net Proceeds on basic calculator? · H: 10 s"

N081 · Press twenty lakh times nine per cent equals one lakh eighty thousand rupees; multiply by seventy-three and divide by three hundred sixty-five to get thirty-six thousand rupees of discount, leaving nineteen lakh sixty-four thousand rupees net.

> N: "Answer Q2: Discount = ₹36,000 | Net Proceeds = ₹20,00,000 − ₹36,000 = ₹19,64,000"

N082 · Checking quickly: seventy-three over three hundred sixty-five is one-fifth, one-fifth of nine per cent is one point eight per cent, and one point eight per cent of twenty lakh is thirty-six thousand rupees — exact.

> N: "Double-check: 1.8% × ₹20L = ₹36,000 (Watch out for forgetting to subtract discount)"

N083 · Third, on day seventy-three, Coromandel delays payment and tells the financier it wants to withhold five lakh rupees over a claimed gearbox surface defect.

> N: "Case Q3 Data: Day 73 delay + buyer claims ₹5L set-off for quality defect"

N084 · Question three: can the financier debit Sivakumar's account, and can Coromandel set off a quality dispute against an accepted Factoring Unit on TReDS?

> N: "Case Q3: Can financier debit MSME, or buyer claim quality set-off? · H: 8 s"

N085 · No to both: TReDS financing is strictly without recourse to the MSME seller, and once a buyer accepts a Factoring Unit online, its obligation to pay on the due date is unconditional with no set-offs for quality disputes.

> N: "Answer Q3: No to both — Without recourse to MSME (Para 20) & NO quality set-offs (Para 15(i))"

N086 · Treating an accepted Factoring Unit like an informal invoice where buyers can deduct dispute claims breaks the core legal promise of TReDS.

> N: "Wrong road: Allowing buyer set-offs after online FU acceptance"

N087 · Fourth, the winning financier wants to buy credit insurance on the TReDS platform for Coromandel's exposure and deduct the insurance premium from Sivakumar's payout.

> N: "Case Q4 Data: Financier wants to charge TReDS credit insurance premium to MSME seller"

N088 · Question four: does RBI's twenty-twenty-six TReDS Direction permit charging that insurance premium to Sivakumar, and can the financier treat the insurance as a Credit Risk Mitigant?

> N: "Case Q4: Insurance premium on seller & CRM benefit allowed? · H: 7 s"

N089 · No to both: Paragraph Twenty-One clearly states that insurance premium shall not be levied on the seller, and credit insurance shall not be treated as a Credit Risk Mitigant for prudential benefits.

> N: "Answer Q4: No to both — Premium barred on seller; NOT a CRM (Para 21)"

N090 · Confusing credit insurance with a sovereign credit guarantee fund trust leads officers to wrongly expect capital-relief benefits.

> N: "Wrong road: Treating TReDS credit insurance as a prudential CRM"

N091 · Fifth, outside TReDS, Sivakumar's brother-in-law offers to draw a ten-lakh-rupee friendly bill between their two firms with no goods shipped, asking Malathi to discount it at Palar Bank for quick festival cash.

> N: "Case Q5 Data: ₹10L friendly bill between relatives, zero goods shipped"

N092 · Question five: what type of bill is this, and what must Malathi do under RBI guidelines?

> N: "Case Q5: What bill is this, and what is Malathi's decision? · H: 7 s"

N093 · It is an accommodation bill — or kite bill — with no genuine underlying trade transaction, so Malathi must refuse it outright; RBI strictly prohibits banks from purchasing, discounting, or negotiating accommodation bills.

> N: "Answer Q5: Accommodation / Kite Bill — Refuse outright (strict RBI ban)"

N094 · Discounting a bill just because the drawer is a known customer without verifying movement of goods turns the branch into a funding line for fictitious paper.

> N: "Wrong road: Discounting friendly paper without genuine trade documents"

## Quick-Fire Past-Exam Round

N095 · Five short past-exam checks now on angles neither Kolhapur nor Vellore tested yet.

> N: "Quick-Fire Round · 5 fresh past-exam angles"

N096 · One: can a large corporate company with five hundred crore rupees of turnover participate as a Seller on TReDS?

> N: "QF 1: Can a large non-MSME corporate act as a Seller on TReDS? · H: 5 s"

N097 · No — only MSMEs under the MSMED Act, two thousand six are eligible to participate as Sellers on TReDS.

> N: "Answer: No — Sellers must be MSMEs only"

N098 · Two: when the corporate buyer — instead of the MSME seller — initiates and uploads the Factoring Unit on TReDS, what is that transaction called?

> N: "QF 2: Buyer uploads the Factoring Unit — name of the transaction? · H: 5 s"

N099 · Reverse Factoring, as defined in Paragraph Three of the twenty-twenty-six TReDS Directions.

> N: "Answer: Reverse Factoring (Para 3(iii))"

N100 · Three: once a Factoring Unit is financed on TReDS, which central registry must the TReDS platform file the assignment of receivables with?

> N: "QF 3: Which registry receives the TReDS assignment filing? · H: 5 s"

N101 · CERSAI — the Central Registry of Securitisation Asset Reconstruction and Security Interest of India.

> N: "Answer: CERSAI (Para 15(iii))"

N102 · Four: under RBI's bill-discounting guidelines, are genuine bills drawn for the services sector eligible for rediscounting by banks?

> N: "QF 4: Are services-sector bills eligible for rediscounting? · H: 5 s"

N103 · No — banks may discount genuine services-sector bills using commercial judgment, but services-sector bills are not eligible for rediscounting.

> N: "Answer: No — Services-sector bills are NOT eligible for rediscounting"

N104 · Five: can a bank pledge its portfolio of discounted or rediscounted trade bills as collateral in a Repo transaction?

> N: "QF 5: Can discounted bills be used as Repo collateral? · H: 5 s"

N105 · No — RBI guidelines explicitly bar banks from entering into Repo transactions using discounted or rediscounted bills as collateral.

> N: "Answer: No — Repo against discounted/rediscounted bills is prohibited"

## Closing Recall and Next Step

N106 · Before Tejal logs off TReDS, pause and pull four firm rules from memory: which bill is purchased versus discounted, which bill RBI bans outright, what buyer turnover mandates TReDS onboarding, and who bears default risk on TReDS.

> N: "Recall 4 core rules from memory · H: 8 s"

N107 · Check yourself: demand bills are purchased and usance bills are discounted; accommodation bills with no goods are strictly banned; corporates above two hundred fifty crore rupees turnover and all CPSEs must join TReDS; and TReDS is strictly without recourse to the MSME seller.

> N: "1. Demand=Purchase, Usance=Discount · 2. No Accommodation Bills · 3. >₹250 cr TReDS · 4. Without Recourse"

N108 · Next time an MSME customer walks up to your desk holding a long-dated invoice on a large corporate buyer, check whether that buyer is already on TReDS before locking up the borrower's Cash Credit limit.

> N: "Desk habit: Check TReDS eligibility before blocking Cash Credit limits"

N109 · And here is your question before we meet again: what if a buyer does not want cash today, only the bank's written promise to pay if the buyer defaults — how do Bank Guarantees and Letters of Credit work?

> N: "Next class question: How do Bank Guarantees & Letters of Credit work? · H: 5 s"

N110 · Pack away Tejal's seventy-three-day tractor invoice, keep that three-hundred-sixty-five-day calculator chain handy, and next time we step onto the non-fund side of the credit counter.

> N: "See you in the next class"
