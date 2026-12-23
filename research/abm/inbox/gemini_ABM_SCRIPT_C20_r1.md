# C20 · "Paying Out the Loan: Consortium, Syndication, Straight-Through Lending, and Co-Lending" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 1 draft from ABM_SCRIPT_C20/to_gemini.md + gemini_ABM_PLAN_C_r2.md §C20 + opened RBI 12888 & 13151 (Part A, Part B, Part C) + bank.csv C5.5–C5.8.

- Plan: gemini_ABM_PLAN_C_r2.md §C20. Course order: C19 → C20 → C21.

- Syllabus: C5.5 (Disbursal of Loans), C5.6 (Lending under Consortium / Multiple Banking Arrangements), C5.7 (Syndication of Loans), C5.8 (Straight-Through Loan Processing or Credit Underwriting Engines), plus Co-Lending Arrangements (RBI 12888 & 13151 Part B, effective January 1, 2026).

- Facts & Proof: from_gemini_ABM_SCRIPT_C20_r1_part2.md, rows cited as [F1]–[F14]. Sums: three blended interest rate calculations (teacher sum, learner sum, case study sum), each verified twice on the basic eight-function calculator.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Disbursal, Consortium/MBA, Syndication, STP & Co-Lending · RBI (Co-Lending Arrangements) Directions, 2025 (12888) & RBI (Commercial Banks – Transfer and Distribution of Credit Risk) Directions, 2025 (13151, updated Oct 1, 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_latest.md.

- Story: Bhima Bank, Kolhapur branch (continuing from C19) — Omkar (credit officer) and Sarang Pumps Private Limited (promoter Raghavendra, MIDC Shiroli). Chapter 1 mini-check uses Pravin (regional credit desk). Case study near the end uses fresh faces at Bhandara Mercantile Bank, Akola branch: Shrikant (Chief Manager), Manjula (Credit Officer), and Kailash (promoter of Vidarbha Agro-Logistics). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Many banks lending to one borrower does NOT automatically mean a consortium — without a formal agreement and Lead Bank it is a Multiple Banking Arrangement (N036–N042); (b) Loan Syndication (large single-purpose Term Loans via Mandated Lead Arranger and Information Memorandum) vs Consortium (ongoing working-capital and term limits via Lead Bank) (N057–N066); (c) Straight-Through Processing does NOT skip KYC or bureau checks — it runs every check through automated APIs (N073–N082); (d) Co-Lending Arrangements Directions (12888 para 6 / 13151 para 98) explicitly exclude consortium, multiple banking, and syndication (N087–N091).

- Memory hooks (4, original to this lesson): (1) "Accept, stamp, register, margin first, then pay the seller directly" (N025); (2) "Five crore asks, quarterly shares, professional certifies" (N049); (3) "Underwritten owns the gap, Best-Efforts walks away, Club keeps it small" (N064); (4) "Ten stays on books, fifteen days to move, five caps the guarantee" (N101).

- Holds: quick commit/check questions 5 s; recall and case questions 6–8 s; learner calculation 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, RTGS, NEFT, DD, CERSAI, CIC, MLA, IM, MHP, STP, API, KYC, GSTN, ITR, BRE, KFS, APR, DLG, SMA, NPA, NBFC, CRILC, CA, CS, CMA, RE, MBA); every short form expanded on first spoken use. All numbers, years, percentages, and rupee amounts written in words in spoken lines (zero spoken digits).

- Not in this video: Early Warning Signals, Loan Review Mechanism, and post-disbursal monthly monitoring tools (taught next class, C21).

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Pre-Disbursal Gate Checklist · Four-Column Lending Architecture Grid · Syndication Three-Track Split · STP API-to-KFS Pipeline · Co-Lending 2026 Numbers Strip.

## Warm-up

N001 · Good morning, and settle in. Today we follow the rupee from the moment a loan file is stamped to the moment money actually leaves the branch.

> 1 S: title card "Paying Out the Loan: Consortium, Syndication, Straight-Through Lending, and Co-Lending" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · Last class left you with one practical question from Bhima Bank's Kolhapur branch. Once loan documents are executed and charges are perfected, how do banks safely disburse funds, share large loans across lenders, and stop diversion before it starts?

> 1 S: Bhima Bank, Kolhapur branch · Omkar's desk with stamped green sanction file of Sarang Pumps Private Limited

N003 · Look at Omkar's table this morning. The sanction for Sarang Pumps Private Limited is signed, the Registrar of Companies filing is done, and the Central Registry of Securitisation Asset Reconstruction and Security Interest entry is complete.

> 1 N: "Sarang Pumps Pvt. Ltd. · Sanction signed · RoC & CERSAI charges registered"

N004 · Raghavendra, the promoter, walks in with a warm smile and one simple request. He asks Omkar to credit the forty-five lakh rupee machinery term loan straight into his company's current account today so he can pay the vendor himself.

> 1 S: Raghavendra across the desk pointing to current account slip · Omkar pauses with hand off keyboard

N005 · Omkar smiles back, closes the payment screen, and pulls out a single sheet of paper: his pre-disbursal checklist. Because in banking, a clean sanction can still turn into a bad loan in the five minutes it takes to press release.

> 1 C: "Core rule: Sanction approves the risk; disbursal controls where the money actually goes"

N006 · Across this class, we will walk through five real ways banks pay out and share loans: careful branch disbursal, Consortium and Multiple Banking, Loan Syndication, Straight-Through automated engines, and the Reserve Bank of India's Co-Lending rules effective from January two thousand twenty-six.

> 1 M: Four-Column Lending Architecture Grid + Pre-Disbursal Gate + Co-Lending 2026 Strip outline

## Chapter 1 · Disbursal of Loans and End-Use Controls

N007 · Before Omkar releases a single rupee to Sarang Pumps, five pre-disbursal gates must all turn green. Skipping even one creates a gap that an auditor or a court will catch later.

> 1 S: Pre-Disbursal Gate Checklist appears with 5 numbered switches

N008 · Gate one is unconditional acceptance of the sanction letter. The borrower and guarantors must sign the duplicate sanction letter agreeing to every term, interest rate, margin, and covenant without adding handwritten conditions of their own.

> 1 N: "Gate 1: Unconditional acceptance of sanction letter" [F1]

N009 · Gate two is properly executed and stamped loan and security documents, paired with charge registration. As we saw last class, a company charge must be filed with the Registrar of Companies within thirty days of creation, and security interests are registered with CERSAI under the SARFAESI Act.

> 1 N: "Gate 2: Executed & stamped docs + RoC (30 days) + CERSAI (SARFAESI Act)" [F1]

N010 · Gate three is the promoter's margin brought in first. If the machine costs sixty lakh rupees and the bank funds forty-five lakh rupees, Raghavendra must bring in his fifteen lakh rupee margin upfront, or at least proportionately alongside the bank's release.

> 1 N: "Gate 3: Promoter margin brought in first (or pari passu)" · "Machine ₹60L = Promoter ₹15L first + Bank ₹45L" [F1]

N011 · Pause for a second on why margin comes first. If the bank pays first and the promoter runs short of cash next week, the machine sits half-paid in a warehouse and the bank owns a stalled project.

> 1 G: "Margin first proves promoter skin in the game before bank funds move"

N012 · Gate four is comprehensive insurance of the secured asset with the agreed bank clause, noting Bhima Bank's hypothecation or mortgage right. Gate five is statutory clearances: factory licences, pollution consents, or municipal permissions required before the unit can run.

> 1 N: "Gate 4: Insurance with Bank Clause · Gate 5: Statutory clearances" [F1]

N013 · Now all five gates are green. Why did Omkar still say no to crediting forty-five lakh rupees into Sarang Pumps' current account?

> 1 H: 5 s · B: "Why refuse crediting the borrower's current account?"

N014 · Because once loan money lands in a borrower's current account, it mixes with routine cash flows and can easily be diverted to old dues, personal expenses, or sister concerns. End-use control breaks the moment cash leaves the bank's sight.

> 1 N: "Direct payment prevents fund diversion" [F2]

N015 · The discipline is simple: for machinery or raw-material purchases, the bank pays the supplier directly by Real Time Gross Settlement, National Electronic Funds Transfer, or a crossed Demand Draft marked account payee, using the vendor's verified invoice and bank details.

> 1 N: "Pay supplier directly via RTGS / NEFT / Account-Payee DD (never borrower's current account)" [F2]

N016 · What if Sarang Pumps is building a new factory shed over nine months instead of buying one ready machine? A bank does not hand over the entire construction term loan on day one.

> 1 S: timeline bar showing 3 construction stages (Foundation · Structure · Machinery)

N017 · Instead, the bank releases money stage by stage. Before each tranche, Omkar collects a Chartered Accountant certificate confirming how much promoter margin and earlier bank funds were spent, plus a Chartered Engineer certificate confirming physical progress on site.

> 1 N: "Stage-wise disbursal: CA expenditure certificate + Chartered Engineer progress certificate" [F2]

N018 · Disbursal does not end when the RTGS message says settled. Within a reasonable window after payment, Omkar visits the factory in Shiroli for post-disbursal asset verification.

> 1 S: Omkar inspecting new CNC pump machine on shop floor with invoice in hand

N019 · He matches the machine's physical serial number against the supplier's tax invoice and delivery challan, checks that the machine is installed and running, and verifies that the bank's hypothecation board is displayed where required.

> 1 N: "Post-disbursal verification: serial number, invoice, delivery challan, installation" [F2]

N020 · One quick regulatory number tied to large accounts before we move on. When a bank monitors large exposures and reports to the Central Repository of Information on Large Credits, known as CRILC, the threshold for reporting credit exposures is five crore rupees and above.

> 1 N: "CRILC credit reporting threshold: ₹5 crore and above" [F3]

N021 · Let us test this with a quick check. Pravin at a regional credit desk sees a branch manager release a thirty lakh rupee equipment loan into a borrower's current account because the borrower promised to pay the vendor that evening. Is that acceptable?

> 1 H: 5 s · C: "Quick check · Pravin's desk: loan credited to borrower's current account on promise to pay vendor"

N022 · No. Even with a good borrower, crediting a term loan into a current account breaks end-use discipline. The branch must remit directly to the machinery vendor after confirming the promoter's margin and collecting the invoice.

> 1 G: "Direct-to-supplier payment is the rule, not an optional courtesy"

N023 · Keep one plain phrase in your pocket for disbursal: accept, stamp, register, margin first, then pay the seller directly.

> 1 B: "Hook 1: Accept, stamp, register, margin first, then pay the seller directly"

## Chapter 2 · Consortium Lending and Multiple Banking Arrangements

N024 · Fast-forward three years. Sarang Pumps has grown into a major industrial supplier and now needs eighty crore rupees in working capital limits. That is too big a single-borrower bet for Bhima Bank alone.

> 1 S: Four-Column Lending Architecture Grid opens · Columns 1 & 2 (Consortium vs MBA) light up

N025 · When several banks lend to the same borrower, there are two distinct ways they can organize themselves: a Consortium Arrangement or a Multiple Banking Arrangement, often shortened to MBA.

> 1 N: "Two multi-bank models: Consortium Lending vs Multiple Banking Arrangement (MBA)"

N026 · In a Consortium Arrangement, the participating banks form one formal group under a single umbrella. They appoint a Lead Bank, normally the bank taking the largest share of the credit limit.

> 1 N: "Consortium: formal single umbrella + Lead Bank (usually largest share)" [F4]

N027 · Under a consortium, the banks carry out a common credit appraisal, execute unified joint documentation, share the borrower's security on a pari passu basis meaning equal footing in proportion to exposure, and meet regularly in Consortium Meetings to review the account.

> 1 N: "Consortium traits: common appraisal · unified docs · pari passu security · Consortium Meetings" [F4]

N028 · Now look at a Multiple Banking Arrangement. Here, four banks still lend to the same borrower, but each bank acts independently. Each runs its own appraisal, signs its own separate loan agreement, and takes its own separate security or mutually agreed share.

> 1 N: "MBA traits: independent appraisal · separate sanctions & docs · separate security" [F4]

N029 · Notice the classic exam confusion right here. If a case study says four banks have sanctioned working capital limits to the same company, does that automatically mean it is a consortium?

> 1 H: 5 s · B: "Four banks lending to one borrower — automatically a consortium?"

N030 · No. Many banks lending to one borrower do not automatically form a consortium. Without a formal consortium agreement, a designated Lead Bank, and joint documentation, it is a Multiple Banking Arrangement.

> 1 G: "Distinction: Formal agreement + Lead Bank = Consortium · Independent sanctions = MBA"

N031 · Why do regulators worry about Multiple Banking Arrangements? Because when four banks operate in silos, a clever borrower can pledge the same inventory twice, hide overdue bills at one bank, or route sales away from lenders.

> 1 S: four separate bank silos around one company with dotted red risk lines

N032 · To close that blind spot, the Reserve Bank of India consolidated its rules in Part C of the Commercial Banks Transfer and Distribution of Credit Risk Directions, two thousand twenty-five, updated in October two thousand twenty-six.

> 1 N: "RBI 13151 Part C Ch. I (paras 127–129) · updated Oct 1, 2026" [F5]

N033 · Under paragraph one hundred twenty-seven, banks must frame clear operational ground rules whenever they adopt sole banking, multiple banking, consortium, or syndication approaches.

> 1 N: "13151 para 127: Banks frame ground rules for sole / MBA / consortium / syndication" [F5]

N034 · Then paragraph one hundred twenty-eight lays down four mandatory information-sharing duties that apply across both consortium and multiple banking arrangements. Every single one of these four is a high-frequency exam question.

> 1 C: "13151 para 128: Four mandatory safeguards (Annex I, Annex II, Annex III, CIC)"

N035 · First, under paragraph one hundred twenty-eight sub-paragraph one, banks must obtain a formal declaration from the borrower in Annex One listing all credit facilities enjoyed from other lenders.

> 1 N: "Para 128(1) · Annex I: Borrower declaration of credit from all other lenders" [F6]

N036 · When is this Annex One declaration mandatory? At the time of granting any fresh credit facility, and also for existing borrowers availing sanctioned limits of five crore rupees and above.

> 1 G: "Annex I trigger: fresh facilities + existing borrowers with sanctioned limits ₹5 crore and above" [F6]

N037 · Second, under paragraph one hundred twenty-eight sub-paragraph two, banks must exchange information about the conduct of the borrower's accounts with all other participating lenders in the format of Annex Two, at least at quarterly intervals.

> 1 N: "Para 128(2) · Annex II: Account-conduct exchange among lenders at least quarterly" [F6]

N038 · That quarterly Annex Two exchange covers not just cash credit or term loans, but also derivative transactions and unhedged foreign exchange exposures. And no bank may sanction or renew a facility until it checks this shared conduct record.

> 1 N: "Annex II includes derivatives & unhedged FX; review before sanction/renewal" [F6]

N039 · Third, under paragraph one hundred twenty-eight sub-paragraph three, banks must obtain regular certification in Annex Three from an independent professional — preferably a Company Secretary, Cost Accountant, or Chartered Accountant — confirming compliance with statutory dues and laws.

> 1 N: "Para 128(3) · Annex III: Regular statutory compliance certificate by CS / CMA / CA" [F6]

N040 · Fourth, under paragraph one hundred twenty-eight sub-paragraph four, banks must pull and verify reports from Credit Information Companies, known as CICs, rather than relying only on borrower declarations.

> 1 N: "Para 128(4): Mandatory Credit Information Company (CIC) reports" [F6]

N041 · One more sharp rule in paragraph one hundred twenty-nine. Who takes the lead role in monitoring a borrower's unhedged foreign exchange exposure across multiple lenders?

> 1 H: 5 s · B: "Who monitors unhedged FX exposure under 13151 para 129?"

N042 · Paragraph one hundred twenty-nine assigns that lead role to the consortium leader in a consortium, or to the bank having the largest exposure in a Multiple Banking Arrangement.

> 1 N: "Para 129: Lead Bank (consortium) / Largest-exposure bank (MBA) leads unhedged FX monitoring" [F6]

N043 · Hold this short line for all of paragraph one hundred twenty-eight: five crore asks, quarterly shares, professional certifies.

> 1 B: "Hook 2: Five crore asks (Annex I), quarterly shares (Annex II), professional certifies (Annex III)"

## Chapter 3 · Loan Syndication

N044 · Now move to Column Three of our grid. Suppose a highway developer or a steel group needs a six hundred crore rupee single-purpose Term Loan for a greenfield project. That is the natural home of Loan Syndication.

> 1 S: Four-Column Lending Architecture Grid · Column 3 (Syndication) highlights

N045 · In Loan Syndication, the borrower awards a mandate to a lead institution called the Mandated Lead Arranger, or MLA. The arranger structures the deal, prices the terms, and invites other banks and institutions to fund slices of the loan.

> 1 N: "Loan Syndication: large single-purpose Term Loans · Mandated Lead Arranger (MLA)" [F7]

N046 · To market the loan to prospective lenders, the Mandated Lead Arranger prepares a detailed confidential dossier called the Information Memorandum, or IM, covering the borrower's financials, project viability, risks, and security structure.

> 1 N: "Information Memorandum (IM) = project & borrower dossier marketed to lenders" [F7]

N047 · Once lenders commit their shares, everyone signs a single common loan agreement, and the Mandated Lead Arranger earns an upfront arrangement or syndication fee for putting the group together.

> 1 N: "Single common loan agreement + upfront arrangement / syndication fee to MLA" [F7]

N048 · Syndication comes in three distinct flavours, and examiners love testing who carries the risk if the market falls short.

> 1 S: Syndication Three-Track Split appears (Underwritten · Best-Efforts · Club Deal)

N049 · First is Underwritten Syndication. Here, the Mandated Lead Arranger guarantees the full loan amount to the borrower. If the market subscribes only four hundred eighty crore rupees out of six hundred crore rupees, the arranger must fund the remaining one hundred twenty crore rupee gap from its own books.

> 1 N: "Underwritten: MLA guarantees full amount and absorbs any unsubscribed shortfall" [F7]

N050 · Second is Best-Efforts Syndication. Here, the arranger promises to market the loan diligently, but makes no guarantee to fund any shortfall. If only four hundred eighty crore rupees come in, the borrower gets four hundred eighty crore rupees or renegotiates terms.

> 1 N: "Best-Efforts: MLA markets the deal, zero obligation to fund shortfall" [F7]

N051 · Third is a Club Deal. Here, a small group of close relationship banks — say three to five lenders who already know the borrower well — share the loan among themselves without broad market syndication, often taking equal or near-equal shares and splitting fees.

> 1 N: "Club Deal: small group of relationship banks share loan without broad market sale" [F7]

N052 · How do you keep Consortium and Syndication cleanly separated on exam day? Consortium is typically for ongoing working capital and term limits managed by a Lead Bank; Syndication is primarily for large single-purpose Term Loans, domestic or foreign-currency, assembled by a Mandated Lead Arranger using an Information Memorandum.

> 1 C: "Consortium = ongoing WC/term + Lead Bank · Syndication = large Term Loan + MLA + Info Memo"

N053 · Add one high-value RBI rule from Part A, paragraph forty-six of the Transfer and Distribution of Credit Risk Directions. Normally, when a bank transfers a loan to another lender, it must hold the loan on its books for a Minimum Holding Period, or MHP.

> 1 N: "Normal loan transfer: Minimum Holding Period (MHP) applies" [F8]

N054 · Paragraph forty-six explicitly exempts syndication from that rule: the Minimum Holding Period requirement does not apply to loans transferred by the arranging bank to other lenders under a syndication arrangement.

> 1 G: "13151 para 46: Syndication transfers by arranging bank are EXEMPT from MHP" [F8]

N055 · Remember the three syndication tracks in one clean breath: Underwritten owns the gap, Best-Efforts walks away, Club keeps it small.

> 1 B: "Hook 3: Underwritten owns the gap, Best-Efforts walks away, Club keeps it small"

## Chapter 4 · Straight-Through Loan Processing and Credit Underwriting Engines

N056 · Now step down from a six hundred crore rupee highway loan to a five lakh rupee shop-expansion loan. If Omkar spent five days manually appraising every five lakh rupee application, the branch would drown in paperwork.

> 1 S: Four-Column Lending Architecture Grid · Column 4 (STP Engine) highlights

N057 · That is why banks use Straight-Through Loan Processing, known as STP, powered by automated Credit Underwriting Engines. It delivers an end-to-end digital loan decision with minimal or zero manual intervention.

> 1 N: "Straight-Through Processing (STP): end-to-end automated loan origination & decisioning" [F9]

N058 · Notice what makes STP valuable for high-volume standardized retail and micro-enterprise loans like MUDRA, personal loans, or Goods and Services Tax linked working capital: uniform underwriting standards, standardized digital documentation, and complete location irrelevance.

> 1 N: "STP strengths: uniform approach · standardized docs · location irrelevance (retail & MSME)" [F9]

N059 · Let us open the hood of a Credit Underwriting Engine and trace how a loan gets decided in minutes. It starts with automated Application Programming Interface, or API, integrations that pull verified data straight from trusted sources.

> 1 S: STP API-to-KFS Pipeline appears (APIs → BRE + Scorecard → KFS → e-Sign/e-NACH → Disbursal)

N060 · Five digital pipes feed the engine automatically: electronic Know Your Customer checks using Aadhaar and Permanent Account Number, bank statements fetched with consent through the Account Aggregator framework, Goods and Services Tax Network returns, Income Tax Returns, and Credit Information Company bureau scores.

> 1 N: "5 API pipes: e-KYC (Aadhaar/PAN) · Account Aggregator · GSTN · ITR · CIC Bureau" [F9]

N061 · Those verified feeds enter two decision layers. First is the Business Rules Engine, or BRE, which runs hard knockout rules — age band, minimum bureau score, blacklists, and policy limits.

> 1 N: "Layer 1: Business Rules Engine (BRE) = hard policy & knockout rules" [F9]

N062 · Second is a statistical or machine-learning Scorecard, which weighs cash-flow stability, repayment history, and turnover to compute the exact loan eligibility, sanctioned limit, and risk-based interest rate.

> 1 N: "Layer 2: Statistical / ML Scorecard = eligibility, limit, and risk pricing" [F9]

N063 · Once approved, the engine automatically generates the Key Facts Statement, or KFS, showing the interest rate, fees, and Annual Percentage Rate. The borrower completes e-Sign and an electronic National Automated Clearing House mandate, and the money flows straight to the borrower's bank account.

> 1 N: "Output: auto-generated KFS → e-Sign + e-NACH → direct bank-to-borrower disbursal" [F9]

N064 · Now pause for our second common misconception. A student hears that an STP engine approved a loan in eight minutes and assumes the bank skipped Know Your Customer and bureau checks to move faster. Is that true?

> 1 H: 5 s · B: "Does 8-minute STP mean KYC and bureau checks were skipped?"

N065 · Not at all. Fast does not mean unchecked. Straight-Through Processing runs every mandatory Know Your Customer, bureau, tax, and cash-flow check — it simply executes them through automated APIs instead of waiting for manual paper files.

> 1 G: "STP automates compliance checks via APIs — it never skips them"

N066 · Good engines also carry strict safeguards: periodic model validation to detect drift, explainability of why an application was rejected, a human referral queue for borderline cases, and full RBI Digital Lending compliance so funds flow directly between bank and borrower without sitting in any third-party pool account.

> 1 N: "Safeguards: model validation · explainability · human referral queue · direct bank-to-borrower flow" [F9]

## Chapter 5 · Co-Lending Arrangements under RBI's Two Thousand Twenty-Six Rules

N067 · Our final piece is short, fresh, and right at the centre of current banking exams: Co-Lending Arrangements, or CLAs, governed by the Reserve Bank of India's Co-Lending Arrangements Directions, two thousand twenty-five, and mirrored for commercial banks in Part B of the Transfer and Distribution of Credit Risk Directions.

> 1 S: Co-Lending 2026 Numbers Strip appears · header "RBI 12888 & 13151 Part B · Effective Jan 1, 2026"

N068 · When did these unified Co-Lending Directions come into force? January one, two thousand twenty-six, or earlier if a Regulated Entity chose to adopt them sooner.

> 1 N: "Effective date: January 1, 2026 (12888 para 2; 13151 para 2)" [F10]

N069 · Who can partner under these directions? Commercial Banks — excluding Small Finance Banks, Local Area Banks, and Regional Rural Banks — along with All-India Financial Institutions and Non-Banking Financial Companies, including Housing Finance Companies.

> 1 N: "Eligible REs: Commercial Banks (excl. SFB, LAB, RRB), AIFIs, NBFCs (incl. HFCs)" [F10]

N070 · Before memorizing a single number, catch the third major exam confusion. Do these Co-Lending Directions also cover consortium lending, multiple banking, or loan syndication?

> 1 H: 5 s · B: "Do Co-Lending rules cover Consortium, MBA, or Syndication?"

N071 · No. Paragraph six of the Co-Lending Directions and paragraph ninety-eight of the Transfer of Credit Risk Directions state plainly that these directions shall not apply to loans sanctioned under multiple banking, consortium lending, or syndication.

> 1 G: "Explicit exclusion: CLA rules do NOT apply to MBA, Consortium, or Syndication" [F10]

N072 · Now look at the six operational numbers and rules that define a compliant Co-Lending Arrangement. First, minimum retention: each Regulated Entity must retain at least ten percent share of every individual loan in its own books. Zero percent retention is illegal.

> 1 N: "Rule 1: Minimum 10% retention by EACH RE on individual loans (12888 para 10 / 13151 para 101)" [F11]

N073 · Second, the booking window. Under an irrevocable back-to-back commitment, the respective loan shares must be reflected in both Regulated Entities' books not later than fifteen calendar days from the date of disbursement.

> 1 N: "Rule 2: Shares booked within 15 calendar days of disbursement (12888 para 22 / 13151 para 112)" [F11]

N074 · Third, Default Loss Guarantee, or DLG. The originating Regulated Entity may offer a Default Loss Guarantee to its partner, capped at five percent of the loans outstanding under the arrangement.

> 1 N: "Rule 3: Originating RE DLG capped at 5% of loans outstanding (12888 para 32 / 13151 para 122)" [F12]

N075 · Fourth, escrow routing. Every disbursement and every repayment — both between the two lenders and with the borrower — must be routed through a dedicated escrow account maintained with a bank.

> 1 N: "Rule 4: All disbursements & repayments routed via bank escrow account (12888 para 26 / 13151 para 116)" [F12]

N076 · Fifth, borrower-level asset classification. If either lender classifies the borrower as a Special Mention Account or a Non-Performing Asset, that exact classification applies to the other lender too, shared near-real time and latest by the end of the next working day.

> 1 N: "Rule 5: Borrower-level SMA/NPA across both REs · share by end of next working day (12888 para 33)" [F13]

N077 · Sixth, pricing transparency. The borrower is charged a single blended interest rate — the weighted average of each lender's interest rate by its funding share — and all fees and charges must be folded into the Annual Percentage Rate inside the Key Facts Statement.

> 1 N: "Rule 6: Weighted Blended Interest Rate + APR disclosed in KFS (12888 paras 14, 17–19)" [F13]

N078 · Hold the three core numbers together in one line: ten stays on books, fifteen days to move, five caps the guarantee.

> 1 B: "Hook 4: Ten stays on books (10%), fifteen days to move (15d), five caps the guarantee (5% DLG)"

N079 · Let us work one blended interest rate sum together on a basic eight-function calculator, and then you will work the next one yourself.

> 1 S: basic 8-function calculator overlay appears on screen

N080 · Suppose a commercial bank funds eighty percent of a co-lending loan at nine percent per annum, and its partner Non-Banking Financial Company funds twenty percent at fourteen percent per annum. What is the blended interest rate?

> 1 N: "Teacher Sum: Bank 80% @ 9.00% + NBFC 20% @ 14.00%" [F14]

N081 · Step one: multiply the bank's share by its rate. Key in zero point eight zero times nine equals seven point two zero percent.

> 1 N: "Step 1: 0.80 × 9 = 7.20%"

N082 · Step two: multiply the partner's share by its rate. Key in zero point two zero times fourteen equals two point eight zero percent.

> 1 N: "Step 2: 0.20 × 14 = 2.80%"

N083 · Step three: add the two weighted parts. Seven point two zero plus two point eight zero equals ten point zero zero percent per annum. Quick mental check: start at nine percent and add twenty percent of the five-percent gap, which is one percent, giving ten percent.

> 1 G: "Blended Rate = 7.20% + 2.80% = 10.00% p.a. (Check: 9% + 20% × 5% = 10.00%)" [F14]

N084 · Now your turn on the basic calculator. A bank funds seventy-five percent of a co-lending loan at ten percent per annum, and the originating NBFC retains twenty-five percent at sixteen percent per annum. What is the blended interest rate? Take ten seconds.

> 1 H: 10 s · C: "Learner Sum: Bank 75% @ 10.00% + NBFC 25% @ 16.00% · Find blended rate"

N085 · Let us check your answer. Zero point seven five times ten gives seven point five zero percent. Zero point two five times sixteen gives four point zero zero percent. Add them: seven point five zero plus four point zero zero equals eleven point five zero percent per annum.

> 1 G: "Answer: 7.50% + 4.00% = 11.50% p.a. (Check: 10% + 25% × 6% = 11.50%)" [F14]

## Chapter 6 · Case Study: Bhandara Mercantile Bank, Akola Branch

N086 · Let us put all five topics together in one fresh exam-style case. Meet Shrikant, Chief Manager, and Manjula, Credit Officer, at Bhandara Mercantile Bank's Akola branch.

> 1 S: Bhandara Mercantile Bank, Akola branch · Shrikant and Manjula reviewing Vidarbha Agro-Logistics file

N087 · Their borrower is Kailash, promoter of Vidarbha Agro-Logistics. Kailash has four active credit requests on the table this quarter, each touching a different piece of today's class.

> 1 N: "Case: Vidarbha Agro-Logistics (Kailash) · 4 facilities on Akola branch desk"

N088 · First, Kailash wants a sixty lakh rupee cold-storage compressor loan credited directly to his company's current account so he can bargain with the supplier. Second, he already enjoys working capital limits of four crore rupees each from three banks under separate documents with no Lead Bank.

> 1 N: "1) ₹60L compressor loan requested in current a/c · 2) ₹4 cr × 3 banks = ₹12 cr total, separate docs, no Lead Bank"

N089 · Third, he has mandated a large corporate bank to arrange a five hundred crore rupee cold-chain Term Loan on a Best-Efforts basis using an Information Memorandum. Fourth, his small vendor-finance partners get three lakh rupee loans in six minutes through Bhandara Mercantile Bank's Straight-Through Processing engine.

> 1 N: "3) ₹500 cr Term Loan via Best-Efforts Syndication · 4) ₹3L vendor loans via 6-minute STP engine"

N090 · Finally, Bhandara Mercantile Bank is drafting a Co-Lending Arrangement with an NBFC starting in March two thousand twenty-six: bank ninety percent at nine percent per annum, NBFC ten percent at fifteen percent per annum, with the NBFC offering an eight percent Default Loss Guarantee and transferring the bank's share on day twenty.

> 1 N: "5) CLA (Mar 2026): Bank 90% @ 9% + NBFC 10% @ 15% · proposed 8% DLG · transfer on Day 20"

N091 · Question one. Should Manjula approve Kailash's request to credit the sixty lakh rupee compressor loan into Vidarbha Agro-Logistics' current account? Why or why not?

> 1 H: 6 s · C: "Case Q1: Credit ₹60L compressor loan to current account?"

N092 · No. To safeguard end-use and prevent diversion, Manjula must ensure the promoter brings in his upfront margin first and then remit the loan directly to the compressor supplier via RTGS, NEFT, or an account-payee Demand Draft, followed by physical asset verification.

> 1 G: "A1: No — promoter margin first, direct payment to supplier, post-disbursal verification"

N093 · Question two. Are the three banks lending four crore rupees each under separate documents operating a consortium or a Multiple Banking Arrangement, and how often must they exchange Annex Two account-conduct information?

> 1 H: 6 s · C: "Case Q2: Consortium or MBA? How often is Annex II exchanged?"

N094 · Because there is no formal consortium agreement or Lead Bank, it is a Multiple Banking Arrangement. With total sanctioned limits of twelve crore rupees — well above the five crore rupee threshold — the banks must collect Annex One declarations and exchange Annex Two conduct reports at least quarterly.

> 1 G: "A2: MBA (not Consortium) · ₹12 cr ≥ ₹5 cr → Annex I declaration + Annex II exchange at least quarterly"

N095 · Question three. In the five hundred crore rupee Best-Efforts Syndication, suppose participating lenders subscribe only four hundred crore rupees. Is the Mandated Lead Arranger legally required to fund the one hundred crore rupee shortfall?

> 1 H: 6 s · C: "Case Q3: ₹400 cr subscribed out of ₹500 cr Best-Efforts deal — must MLA fund ₹100 cr?"

N096 · No. In a Best-Efforts Syndication, the Mandated Lead Arranger carries no obligation to absorb an unsubscribed shortfall. Funding the shortfall is required only in an Underwritten Syndication.

> 1 G: "A3: No — Best-Efforts carries no underwriting guarantee (only Underwritten Syndication owns the gap)"

N097 · Question four. A junior clerk worries that approving three lakh rupee vendor loans in six minutes through Straight-Through Processing means the bank skipped Know Your Customer and bureau checks. How should Shrikant correct him?

> 1 H: 6 s · C: "Case Q4: Did 6-minute STP skip KYC and credit-bureau checks?"

N098 · Shrikant explains that STP never skips mandatory checks. Automated APIs pull electronic Know Your Customer, Account Aggregator statements, Goods and Services Tax returns, and Credit Information Company bureau scores, run them through the Business Rules Engine and Scorecard, and generate the Key Facts Statement before disbursing.

> 1 G: "A4: STP runs every check via APIs → BRE + Scorecard → KFS → direct disbursal"

N099 · Question five, two parts. Compute the blended interest rate for the proposed Co-Lending Arrangement, and identify the two RBI rule breaches in the NBFC's proposal. Take eight seconds.

> 1 H: 8 s · C: "Case Q5: Blended rate (90% @ 9% + 10% @ 15%) + identify 2 CLA violations"

N100 · First, the blended interest rate: zero point nine zero times nine equals eight point one zero percent, plus zero point one zero times fifteen equals one point five zero percent, giving nine point six zero percent per annum.

> 1 N: "Blended Rate = 0.90 × 9 + 0.10 × 15 = 8.10% + 1.50% = 9.60% p.a. (Check: 9 + 10% × 6 = 9.60%)"

N101 · Second, the two breaches: the NBFC's ten percent retention satisfies the minimum ten percent floor, but the proposed eight percent Default Loss Guarantee breaches the five percent cap, and transferring the bank's share on day twenty breaches the fifteen calendar day deadline.

> 1 G: "A5: 9.60% p.a. · Violations: 8% DLG (> 5% cap) & Day 20 transfer (> 15 calendar days)"

## Closing & Homework

N102 · Take a slow look back at what you now hold cleanly. Before money moves, verify all five gates and pay the seller directly; across multiple banks, separate Consortium from Multiple Banking and keep quarterly Annex Two exchanges running.

> 1 S: Four-Column Lending Architecture Grid + Co-Lending 2026 Strip in full view

N103 · Keep Syndication anchored to large Term Loans led by an arranger, remember that Straight-Through Processing automates checks rather than skipping them, and keep the three Co-Lending numbers sharp: ten percent retention, fifteen calendar days, and five percent Default Loss Guarantee.

> 1 C: "Summary: Direct vendor pay · MBA ≠ Consortium (Annex II quarterly) · MLA Syndication · STP APIs · CLA 10% / 15d / 5%"

N104 · Here is your homework for next class. Once a loan is disbursed, how does a branch officer monitor the borrower month after month — and what Early Warning Signals and Loan Review Mechanism checks catch trouble before day ninety?

> 1 H: 8 s · C: "Homework for C21: Monthly monitoring, Early Warning Signals (EWS) & Loan Review Mechanism (LRM) before Day 90"

N105 · Keep Omkar's pre-disbursal checklist on one side of your desk and those three Co-Lending numbers on the other. Next time, we follow Sarang Pumps into the months after payout and watch how a sharp banker spots trouble early.

> 1 S: closing card "Next Class: Credit Monitoring, Early Warning Signals, and Loan Review Mechanism" · fade out
