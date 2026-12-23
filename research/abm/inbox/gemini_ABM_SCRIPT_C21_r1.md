# C21 · "Watching the Loan: Monitoring, Supervision, and Loan Review" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 3 draft following ABM_SCRIPT_RULES_v2.md (including Pace section) + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + plan_c_r1_part2.md §C21

- Plan: plan_c_r1_part2.md §C21 + C_status.md (do NOT teach "legal audit at ₹5 crore" as a current RBI rule; do NOT assert "every three months for high risk" unless in official RBI text) + bank.csv C6.1 & C6.2. Course order: C20 → C21 → C22.

- Syllabus: C6.1 (Credit Monitoring & Supervision — objectives, day-one start, human-spotted danger signs / Early Warning Signals, unit & godown inspection, monthly stock & book-debt statements, independent Stock & Receivables Audit, QIS Forms I–III, Annual Review / Renewal, CRILC monthly ≥ ₹5 crore & weekly Friday default report, Red Flagged Account reporting ≥ ₹3 crore within 7 days); C6.2 (Loan Review Mechanism / Credit Audit — independent post-sanction quality review, scope, 30–40% annual portfolio coverage, within 3 months of sanction for high-value loans, independent Loan Review Officers reporting directly to Board / Board Committee, distinct from voucher/branch audit).

- Facts & Proof: from_gemini_ABM_SCRIPT_C21_r1_part2.md, verified against RBI (Commercial Banks – Credit Risk Management) Directions, 2025 (id=13153), RBI (Commercial Banks – Resolution of Stressed Assets) Directions, 2025 (id=13145), RBI (Commercial Banks – Fraud Risk Management) Directions, 2025 (id=13641), RBI Supervisory Returns (id=13638), RBI Guidelines on Risk Management Systems in Banks (Oct 21, 1999, Id=85), and RBI Guidance Note on Credit Risk Management (Oct 12, 2002, Id=906).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Credit Monitoring, Supervision & Loan Review (RBI Credit Risk Management, Stressed Assets & Fraud Risk Management Directions, 2025) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_c.md.

- Story: Kolhapur branch (illustrative), with Vaishali (Branch Manager), Omkar (new credit officer, three months at the desk), and Faizan (field officer). Sarang Pumps Private Limited stays healthy and ordinary; the stressed-but-still-Standard file is another customer, Koyna Castings Private Limited (₹15 crore cash credit and non-fund limit, run by Mr. Deshmukh). Five-question case near the end uses fresh faces at Malaprabha Commercial Bank, Belagavi branch: Shashikant (Branch Head), Manjula (Credit Officer), Raghavendra (independent Loan Review Officer from Head Office), and borrower Suvarna Textiles Private Limited (₹12 crore aggregate limit). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Monitoring starts on the day of first disbursal, never on the first missed payment (N009–N012); (b) A borrower asking for a higher limit is not by itself a danger sign of failing finances (N020–N022); (c) CRILC monthly reporting applies at ₹5 crore and above (aggregate fund + non-fund), while Red Flagged Account reporting on CRILC applies at ₹3 crore and above within seven days under current 2025 RBI Fraud Risk Management Directions (N040–N045); (d) Loan Review Mechanism / Credit Audit is an independent credit-quality review reporting to the Board or Board Committee, never a routine voucher-checking branch audit (N049–N058).

- Memory hooks (3, all original to this lesson): (1) "Watch from Day One, not Default One" (N012); (2) "Five crore for the monthly CRILC register, three crore and seven days for a red flag" (N044); (3) "Vouchers belong to branch audit; credit quality belongs to Loan Review" (N052).

- Holds: single-item checks 5 s; two-part checks 7 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, CRILC, EWS, QIS, LRM, SMA, CBS); every short form expanded on first spoken use. Numbers written in words in every spoken line (zero spoken digits). Amounts in Indian English ("five crore rupees", never "rupees five crore").

- Not in this video: legal audit at ₹5 crore (not in current RBI directions held); NPA classification buckets and provisioning percentages (covered later in Module C); portfolio credit risk measurement and pricing (next class, C22).

- Length: ~2,625 spoken words, 87 lines, ~20 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C21_r1_part2.md) accompanies this script with the script_check.py PASS output, verbatim official RBI quotes with paragraph numbers, full bank.csv C6.1 & C6.2 coverage, threshold checks, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Credit Monitoring Radar (5 Rings) · Koyna Castings Early Warning Board · CRILC vs Red Flagged Account Threshold Card · Loan Review Mechanism Independence Map.

## Warm-up

N001 · At the Kolhapur branch, field officer Faizan walks in from the industrial estate, drops his dusty helmet on the spare chair, and lays a single blue file on Branch Manager Vaishali's desk.

> 1 S: title card "Watching the Loan: Monitoring, Supervision, and Loan Review" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · The file is not Sarang Pumps — Sarang Pumps is humming along cleanly — it is another customer, Koyna Castings Private Limited, holding a fifteen crore rupee cash credit limit that is still marked standard with zero overdue interest.

> 1 S: Kolhapur branch desk, Faizan placing blue file "Koyna Castings Pvt Ltd — ₹15 Cr CC — Status: Standard" before Vaishali and Omkar

N003 · Yet Faizan shakes his head and says the factory yard was half silent, and something inside that standard account does not feel right.

> 1 N: "Faizan (Field Officer): Zero overdue interest, yet the yard is half empty."

N004 · Last time we left you with a plain question: paying out a loan is only day one, so how do banks spot trouble months before a borrower misses an instalment?

> 1 C: "Previous homework: Disbursal is Day 1 — how do banks spot stress months before a missed EMI?"

N005 · The short answer is that banks never wait for a missed payment: they combine field visits, regular stock checks, and early warning signals from day one, and then send an independent reviewer to double-check the branch's own work.

> 1 C: "Answer: Day-1 Monitoring + Stock Checks + EWS + Independent Loan Review"

N006 · Good to have you beside us in Kolhapur today. Settle into your chair, because the quietest files in a branch are often the ones that need the sharpest eyes.

> 1 S: warm branch office lighting, Vaishali opening the Koyna Castings folder

N007 · By the end of this class, you will spot human-seen danger signs before an account turns bad, pick the exact monitoring tool for each job, and separate the Loan Review Mechanism from a routine branch audit.

> 1 C: "Goal: Early Warning Signals → 5 Monitoring Tools → CRILC & RFA → Loan Review Mechanism (LRM)"

N008 · Keep one steady picture in mind as we walk through Koyna Castings: five rings of credit monitoring, moving outward from the factory gate to the bank's boardroom.

> 1 M: "Credit Monitoring Radar: 1. Stock & DP → 2. Unit Visit & QIS → 3. Stock Audit & Annual Review → 4. CRILC & EWS → 5. Independent LRM"

## Part 1 · Why Monitoring Starts on Day One and What Danger Signs Look Like

N009 · New credit officer Omkar looks at the computer screen, points to the zero overdue column on Koyna Castings, and asks Vaishali why anyone should worry before a single payment is missed.

> 1 S: Omkar pointing at screen showing "Koyna Castings — Overdue: ₹0 — Standard"

N010 · Careful here, because Omkar has just walked straight into the most common habit that turns good loans into bad ones.

> 1 N: "Common mistake: Waiting for an overdue instalment before monitoring"

N011 · Why can a bank not wait for the first missed instalment? Because by the time a borrower stops paying interest, the cash is usually gone and the security has already shrunk.

> 1 C: "Why Day 1? By the first missed payment, cash and stock are often already gone."

N012 · So credit monitoring starts on the day the first rupee leaves the bank, never on the day of the first missed payment — watch from day one, not default one.

> 1 B: "Watch from Day One, not Default One"

N013 · Vaishali writes three plain aims of credit monitoring on her notepad so Omkar can see why the bank spends time on every live loan.

> 1 C: "Three Objectives of Credit Monitoring: 1. End-use of funds · 2. Security stays intact · 3. Business runs on projected lines"

N014 · First, monitoring checks end-use, meaning the money actually went into raw material or machinery and not into a cousin's land deal.

> 1 G: highlight "1. End-use of funds" on the objectives card

N015 · Second, it checks that the security backing the loan is still sitting safely in the godown and holding its value.

> 1 G: highlight "2. Security stays intact" on the objectives card

N016 · Third, it confirms the business is actually running on the projected sales and cash-flow lines that made the bank say yes in the first place.

> 1 G: highlight "3. Business runs on projected lines" on the objectives card

N017 · Now Faizan opens his field notebook on Koyna Castings and shows four quiet danger signs that people spot long before the computer ever flashes overdue.

> 1 C: "Early Warning Signals (EWS) on Koyna Castings: Late stock statements · Bounced cheques · Falling turnover · Stopped tax filings"

N018 · First, Koyna Castings' monthly stock statements started arriving weeks late, and when they did arrive, the numbers barely changed from the month before.

> 1 N: "Sign 1: Delayed or copy-pasted stock statements"

N019 · Second, cheques issued by the company began bouncing twice a week, monthly sales routed through the cash credit account dropped sharply, and Goods and Services Tax filings stopped two months ago.

> 1 C: "More EWS (on card): Devolved Letters of Credit · Invoked Bank Guarantees · Routing sales to outside banks · Auditor resignation · Diversion to sister concerns"

N020 · All of those signs share one plain message: real cash is either drying up inside the business or leaking quietly into another bank.

> 1 B: "All Early Warning Signals point to cash drying up or leaking outside the bank"

N021 · Omkar frowns and pulls up Sarang Pumps' folder beside him, saying that Mr. Mohite just walked in yesterday asking for a higher working capital limit, so maybe Sarang Pumps is in trouble too.

> 1 S: Omkar holding Sarang Pumps file with a worried look

N022 · Vaishali smiles and sets him straight: a healthy business with growing orders naturally asks for a higher limit, so a demand for a higher limit by itself is not a danger sign of failing finances.

> 1 C: "Exam distinction: Demand for a higher limit ≠ danger sign · Bounced bills, late stock statements, devolved LCs = danger signs"

N023 · Pause with Omkar for a moment and test yourself on two quick points from this desk.

> 1 N: "Desk Check 1"

N024 · First, on which day does credit monitoring actually begin for a sanctioned loan?

> 1 C: "Check 1A: When does credit monitoring begin?" · H: 5 s

N025 · On the day the first disbursement leaves the bank, not on the day an instalment is missed.

> 1 G: reveal "Day of first disbursal (Day One)"

N026 · Second, between delayed stock statements, devolved letters of credit, dishonoured bills, and a request for a higher limit, which one is not a danger sign of deteriorating borrower finances?

> 1 C: "Check 1B: Which is NOT a danger sign? (Delayed stock statement / Devolved LC / Dishonoured bills / Request for higher limit)" · H: 5 s

N027 · A request for a higher limit — because growing firms ask for more working capital, whereas the other three warn of strain.

> 1 G: reveal "Request for a higher limit (not a danger sign)"

## Part 2 · The Five Monitoring Tools on a Banker's Desk

N028 · Once Faizan spots those warning signs on Koyna Castings, Omkar asks what exact tools the branch is supposed to use instead of just guessing.

> 1 S: Omkar opening the branch monitoring register beside Vaishali

N029 · Vaishali lays out five tools in order, starting right at the factory gate and ending at the Reserve Bank of India's national database.

> 1 M: "5 Monitoring Tools: Unit Visit · Stock Statement · Stock & Receivables Audit · QIS & Annual Review · CRILC & RFA"

N030 · Tool one is the periodic unit and godown inspection, where a field officer like Faizan physically visits the factory to see whether machines are running, workers are on shift, and the stock actually sits on the floor.

> 1 C: "Tool 1 — Unit & Godown Inspection: Physical check of operations, machinery, and security"

N031 · Tool two is the monthly stock and book-debt statement, which you already met when calculating drawing power, because it tells the branch every month how much real stock and receivables stand behind the cash credit limit.

> 1 C: "Tool 2 — Monthly Stock & Book-Debt Statement: Tracks current assets & sets monthly Drawing Power (DP)"

N032 · Now why does a bank not stop at the borrower's own monthly stock sheet for a large account? Because a stressed borrower can inflate stock numbers on paper or keep old, unsaleable goods on the list.

> 1 N: "Why go beyond self-declared stock sheets? Paper stock can hide stale goods or fake debtors."

N033 · That brings in tool three: an independent Stock and Receivables Audit carried out by an external chartered accountant, which verifies whether the stock statement, the receivables statement, and the balance sheet figures are genuinely reliable.

> 1 C: "Tool 3 — Independent Stock & Receivables Audit: Outside CA verifies stock statement, receivables statement, and balance sheet figures"

N034 · Tool four starts with structured periodic returns: for large working capital borrowers, banks collect the Quarterly Information System, or QIS, alongside monthly select operational data to track sales, stocks, and funds flow between balance sheets.

> 1 C: "Tool 4A — QIS (Forms I, II, III) & MSOD: Quarterly funds-flow and operational tracking for large working capital borrowers"

N034b · Paired with that is the full annual review or renewal using the borrower's audited balance sheet, so no credit limit ever runs on autopilot year after year.

> 1 C: "Tool 4B — Annual Review / Renewal: Yearly assessment on audited balance sheet"

N035 · Why does the Reserve Bank of India warn banks against endless ad-hoc short renewals? Because rolling a loan over for three months at a time lets a sick account hide without a proper financial check.

> 1 N: "RBI 2020 guidance: Do not mask stress with repeated ad-hoc short renewals."

N036 · Now Vaishali taps the Koyna Castings file and asks Omkar a sharper question: what if Koyna Castings is paying us on time only by borrowing from another bank across town, and hiding its missed bills there?

> 1 S: Vaishali tapping the Koyna Castings folder; Omkar thinking

N037 · That is why tool five exists at the national level: the Central Repository of Information on Large Credits, known simply as CRILC.

> 1 C: "Tool 5 — CRILC: Central Repository of Information on Large Credits (RBI national register)"

N038 · Why did the Reserve Bank of India build CRILC? So that when a large borrower starts slipping at one bank, every other bank and the regulator can see the strain early instead of lending blind.

> 1 N: "Purpose of CRILC: Early system-wide visibility of large-borrower stress"

N039 · Under the Reserve Bank of India's Resolution of Stressed Assets Directions of twenty twenty-five, every bank must report credit information — including Special Mention Account status — to CRILC every month for all borrowers with aggregate exposure of five crore rupees and above.

> 1 C: "CRILC Monthly Reporting (RBI Stressed Assets Directions, 2025): Aggregate fund-based + non-fund-based exposure ≥ ₹5 crore · includes SMA status · crop-season farm loans excluded from SMA norms"

N040 · Notice two quiet details in that rule: aggregate exposure counts both fund-based limits like cash credit and non-fund-based limits like letters of credit, and banks also file a weekly default report on CRILC every Friday for those same five crore rupee and above borrowers.

> 1 C: "CRILC Weekly Default Report: Every Friday (or preceding working day) for borrowers with aggregate exposure ≥ ₹5 crore"

N041 · Omkar pauses and asks what happens if Faizan's warning signs on Koyna Castings look like deliberate cheating rather than plain business trouble.

> 1 S: Omkar leaning forward with a pen poised

N042 · Vaishali turns to the Reserve Bank of India's Fraud Risk Management Directions of twenty twenty-five: every bank must run an Early Warning Signals system linked to its Core Banking Solution, or CBS, so suspicious patterns trigger an immediate check for fraud.

> 1 C: "EWS Framework (RBI Fraud Risk Management Directions, 2025): Quantitative + qualitative alerts integrated with CBS"

N043 · If those alerts lead the bank to mark an account as a Red Flagged Account, and the borrower's aggregate fund and non-fund exposure is three crore rupees and above, the bank must report that red flag on the CRILC platform within seven days.

> 1 C: "Red Flagged Account (RFA) Reporting (2025 Directions): Aggregate exposure ≥ ₹3 crore · report on CRILC within 7 days of red flagging"

N044 · Keep those two numbers cleanly apart in your head: five crore rupees for the monthly CRILC register, and three crore rupees with seven days for a red flag.

> 1 B: "₹5 crore → monthly CRILC register · ₹3 crore & 7 days → Red Flagged Account on CRILC"

N045 · Time for a quick check across the desk before we move to the boardroom ring.

> 1 N: "Desk Check 2"

N046 · First, a borrower holds three crore rupees in cash credit and two crore rupees in bank guarantees — does this borrower cross the monthly CRILC reporting line, and why?

> 1 C: "Check 2A: ₹3 crore CC + ₹2 crore BG — does it trigger monthly CRILC reporting?" · H: 7 s

N047 · Yes, because CRILC counts aggregate fund-based plus non-fund-based exposure, and three plus two reaches five crore rupees.

> 1 G: reveal "YES — ₹3 cr (fund) + ₹2 cr (non-fund) = ₹5 cr aggregate exposure"

N048 · Second, under the current twenty twenty-five Fraud Risk Management Directions, what is the aggregate exposure line and reporting time limit for reporting a Red Flagged Account on CRILC?

> 1 C: "Check 2B: RFA reporting threshold and deadline on CRILC?" · H: 5 s

N049 · Three crore rupees and above, reported on the CRILC platform within seven days of red flagging.

> 1 G: reveal "≥ ₹3 crore aggregate exposure · within 7 days"

## Part 3 · Loan Review Mechanism (Credit Audit): Who Checks the Sanctioner?

N050 · The next morning, an email arrives from Head Office announcing a Credit Audit of Kolhapur branch's high-value loans, including Koyna Castings.

> 1 S: Vaishali reading Head Office email on screen; Omkar looking puzzled

N051 · Omkar shrugs and says the branch concurrent auditor already checks vouchers, cash totals, and interest postings every week, so why is another team coming in?

> 1 N: "Omkar's mix-up: Thinking Credit Audit is just another voucher check"

N052 · Vaishali shakes her head gently: vouchers and arithmetic belong to routine branch audit, while credit quality belongs to the Loan Review Mechanism, also called Credit Audit.

> 1 B: "Vouchers belong to branch audit; credit quality belongs to Loan Review"

N053 · Why does a bank need a separate Loan Review Mechanism when it already has branch managers and credit officers? Because the person who sanctioned a loan naturally wants to believe it is still safe, and may miss a slipped rating or a broken condition.

> 1 C: "Why LRM exists: Sanctioning officers can have blind spots — banks need a fresh, independent pair of eyes."

N054 · Under the Reserve Bank of India's Credit Risk Management Directions of twenty twenty-five, banks must follow the Guidance Note on Credit Risk Management, which sets up this independent post-sanction quality review across the loan portfolio.

> 1 C: "Regulatory anchor: RBI Credit Risk Management Directions, 2025 → Guidance Note on Credit Risk Management + Risk Management Systems Guidelines"

N055 · First, which accounts does the Loan Review Mechanism cover? It targets high-value loans and other accounts showing elevated risk, covering at least thirty to forty per cent of the bank's total loan portfolio in a year.

> 1 C: "LRM Coverage: High-value & elevated-risk accounts · at least 30%–40% of the loan portfolio each year"

N056 · Second, how soon after sanction should a high-value loan be reviewed? Under the Reserve Bank of India's risk management guidelines, reviews of high-value loans should usually be taken up within three months of sanction or renewal.

> 1 C: "LRM Timing: High-value loans reviewed usually within 3 months of sanction or renewal"

N057 · Why within three months? Because if a security document is missing or an internal credit rating was too generous, catching it in ninety days lets the bank fix it while the borrower still cooperates.

> 1 N: "Why 3 months? Early enough to fix missing covenants or wrong ratings before trouble hardens."

N058 · Third, and this is the exam favourite, who may carry out the Loan Review Mechanism? Dedicated Loan Review Officers who are strictly independent of the officers who sanctioned the loan.

> 1 C: "Who conducts LRM? Independent Loan Review Officers — strictly separate from credit sanctioning staff"

N059 · And to protect that independence, where do Loan Review Officers send their findings? Directly to the Board of Directors or a Committee of the Board — never filtered through the branch manager or sanctioning officer whose file they just reviewed.

> 1 M: "LRM Independence Map: Independent Loan Review Officer → Reports directly to Board / Board Committee (bypasses sanctioning officer)"

N060 · What exactly does a Loan Review Officer examine inside a file like Koyna Castings? Five core quality areas sit on the card, and they all ask one question: did the bank price, rate, document, and follow up this loan properly?

> 1 C: "Depth of LRM Review: 1. Approval process · 2. Accuracy & timeliness of internal credit ratings · 3. Adherence to loan policy & laws · 4. Compliance with loan covenants · 5. Post-sanction follow-up"

N061 · Notice what the Loan Review Mechanism does not do: it does not run recovery suits, it does not initiate legal action, and it does not count cash vouchers — it grades credit quality and compliance so top management can act early.

> 1 C: "What LRM is NOT: Not voucher/arithmetic checking · Not initiating legal recovery suits"

N062 · Let us run a quick check on the Loan Review Mechanism before we leave Kolhapur for today's case study.

> 1 N: "Desk Check 3"

N063 · First, under Reserve Bank of India guidelines, high-value loans should usually be reviewed under the Loan Review Mechanism within how many months of sanction, and what share of the portfolio should be covered in a year?

> 1 C: "Check 3A: Usual review window for high-value loans + annual portfolio share?" · H: 7 s

N064 · Usually within three months of sanction, and at least thirty to forty per cent of the loan portfolio in a year.

> 1 G: reveal "Within 3 months of sanction · at least 30%–40% of portfolio per year"

N065 · Second, why must Loan Review Officers report directly to the Board or a Committee of the Board rather than to the sanctioning authority?

> 1 C: "Check 3B: Why direct reporting to the Board / Board Committee?" · H: 5 s

N066 · To protect their independence, so weaknesses in the sanction process or internal credit rating are reported honestly without pressure from the sanctioner.

> 1 G: reveal "Ensures independence from sanctioning officers"

## Case Study · Malaprabha Commercial Bank, Belagavi

N067 · Let us step out of Kolhapur and visit a fresh desk: Malaprabha Commercial Bank's Belagavi branch, where Branch Head Shashikant and Credit Officer Manjula manage a textile account called Suvarna Textiles Private Limited.

> 1 S: Malaprabha Commercial Bank, Belagavi branch; Shashikant and Manjula reviewing Suvarna Textiles file

N068 · Suvarna Textiles enjoys an aggregate credit limit of twelve crore rupees — nine crore rupees as cash credit and three crore rupees as letters of credit — and its account is still marked standard with zero overdue interest.

> 1 C: "Suvarna Textiles Pvt Ltd (Belagavi): ₹9 cr Cash Credit + ₹3 cr Letters of Credit = ₹12 cr aggregate · Status: Standard (₹0 overdue)"

N069 · Yet over the past quarter, four things happened: its monthly stock statement arrived forty-five days late, two letters of credit devolved, most of its sales receipts began moving through an outside bank, and a surprise visit showed half the looms standing idle.

> 1 C: "Facts on file: Stock statement 45 days late · 2 devolved LCs · Sales routed to outside bank · Half of looms idle"

N070 · Meanwhile, independent Loan Review Officer Raghavendra arrives from Head Office to check whether the branch's internal credit rating for Suvarna Textiles is still accurate and whether sanction covenants were honoured.

> 1 N: "Raghavendra (Head Office Loan Review Officer) arrives for post-sanction review"

N071 · Let us work through five exam-style questions on Suvarna Textiles, one at a time, giving yourself a beat before each answer.

> 1 N: "5-Question Case Study · Malaprabha Commercial Bank, Belagavi"

N072 · Question one: Manjula argues that because zero interest is overdue, the branch can wait until an instalment slips before escalating. Explain why she is wrong, and name two early warning signals from the file that show cash is strained or leaking.

> 1 C: "Q1: Why is Manjula wrong? Name 2 Early Warning Signals on file." · H: 7 s

N073 · She is wrong because credit monitoring starts on day one to catch stress before default; the early warning signals here include the forty-five-day delay in stock statements, two devolved letters of credit, routing sales through an outside bank, and idle looms.

> 1 G: reveal "Monitoring starts Day 1 · EWS: 45-day late stock statement, 2 devolved LCs, outside-bank sales routing, idle looms"

N074 · Question two: Shashikant wants an independent outside professional to verify whether Suvarna Textiles' declared inventory, debtors, and balance sheet numbers are genuine. Which monitoring tool should he commission?

> 1 C: "Q2: Which monitoring tool independently verifies stock, debtors, and balance sheet figures?" · H: 5 s

N075 · An independent Stock and Receivables Audit carried out by an external chartered accountant.

> 1 G: reveal "Independent Stock and Receivables Audit"

N076 · Question three: considering Suvarna Textiles' nine crore rupee cash credit and three crore rupee letter of credit limit, must Malaprabha Bank report this borrower on CRILC every month, and on what basis?

> 1 C: "Q3: Must Suvarna Textiles be reported monthly on CRILC? Why?" · H: 7 s

N077 · Yes, because its aggregate fund-based plus non-fund-based exposure is twelve crore rupees, which is above the five crore rupee CRILC reporting threshold.

> 1 G: reveal "YES — ₹9 cr + ₹3 cr = ₹12 cr ≥ ₹5 cr CRILC threshold"

N078 · Question four: suppose the bank's early warning alerts lead it to classify Suvarna Textiles as a Red Flagged Account for suspected fraud. Within how many days must Malaprabha Bank report that red flag on the CRILC platform?

> 1 C: "Q4: Red Flagged Account (₹12 cr exposure) — reporting deadline on CRILC?" · H: 5 s

N079 · Within seven days of red flagging, because its twelve crore rupee aggregate exposure exceeds the three crore rupee threshold under the twenty twenty-five Fraud Risk Management Directions.

> 1 G: reveal "Within 7 days (₹12 cr ≥ ₹3 cr RFA line)"

N080 · Question five: when Raghavendra finishes checking the branch's internal credit rating and covenant compliance on Suvarna Textiles, should he submit his report to Branch Head Shashikant or directly to the Board or a Committee of the Board, and what is this review called?

> 1 C: "Q5: Who receives Raghavendra's report, and what is this review called?" · H: 7 s

N081 · He reports directly to the Board or a Committee of the Board to preserve independence, and this review is the Loan Review Mechanism, also known as Credit Audit.

> 1 G: reveal "Directly to Board / Board Committee · Loan Review Mechanism (Credit Audit)"

## Closing Recall & Homework

N082 · Back at Kolhapur, Vaishali closes Koyna Castings' blue folder and sets the stock audit letter on top before any instalment has had a chance to slip.

> 1 S: Kolhapur desk at dusk, Koyna Castings folder closed with stock audit order clipped on top

N083 · Close your notebook for a moment and pull three things from memory without looking: first, when credit monitoring begins; second, the CRILC threshold versus the Red Flagged Account threshold and deadline; and third, who a Loan Review Officer reports to.

> 1 C: "Recall from memory: 1. When monitoring starts · 2. CRILC vs RFA line & days · 3. LRM reporting line" · H: 8 s

N084 · Check yourself: monitoring begins on day one of disbursal; CRILC monthly reporting starts at five crore rupees while a Red Flagged Account starts at three crore rupees and is reported within seven days; and a Loan Review Officer is independent of the sanctioner and reports directly to the Board or a Committee of the Board.

> 1 G: reveal "Day 1 · CRILC ₹5 cr / RFA ₹3 cr in 7 days · LRM independent → Board / Board Committee"

N085 · Before we close, here is your question to carry into the next class: monitoring spots stress in one account, so how do banks measure, price, and mitigate credit risk across an entire loan portfolio?

> 1 C: "Homework for C22: Monitoring spots stress in one account — how do banks measure, price, and mitigate Credit Risk across an entire loan portfolio?"

N086 · Keep Faizan's habit of looking before the first missed payment, and next time we step back from one account to measure credit risk across the whole loan book.

> 1 S: end card "Next: Credit Risk Across the Whole Portfolio"
