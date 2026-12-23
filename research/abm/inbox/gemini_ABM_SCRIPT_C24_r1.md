C24 · "Protection Without Selling: Credit Derivatives and Credit Information Companies" · CLASS EDITION (r1, with cue sheet)

- Status: c1 (23 Dec 2026) · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + gemini_ABM_PLAN_C_r1_part3.md §C24

- Plan: gemini_ABM_PLAN_C_r1_part3.md §C24 + C_status.md + bank.csv rows C7.7, C7.9. Course order: C23 → C24 → C25.

- Syllabus: C7.7 (Credit Derivatives — Credit Default Swap as two-person insurance, periodic premium vs one-time credit-event payout, physical vs cash vs auction settlement, funded CLN vs unfunded CDS, Total Return Swap, RBI Credit Derivatives Directions 2026: eligible reference obligations, market-makers vs users, no individuals, one-month hedging exit, thirty-minute CCIL trade reporting), C7.9 (Credit Information Companies — four RBI-registered CICs under CICRA 2005, mandatory membership in all four, fee caps, no separate consent clause, weekly / four-times-a-month reporting effective July 1, 2026, SMS/email DPD alerts, first-time borrower fair-lending rule, 30-day dispute window = 21 bank + 9 CIC and ₹100/day compensation credited within 5 working days; CRILC ₹5 crore monthly + weekly Friday RDB; Legal Entity Identifier 20-character alphanumeric code for ≥ ₹5 crore non-individual borrowers).

- Facts & Proof: from_gemini_ABM_SCRIPT_C24_r1_part2.md, rows cited as [F1]–[F12]. Sums: CDS quarterly premium and cash-settlement payout sums (teacher, learner, and case) plus CIC dispute compensation sums verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Credit Derivatives & Credit Information Companies (RBI Credit Derivatives Directions 2026; RBI Commercial Banks Credit Information Reporting Directions 2025 updated July 1, 2026; RBI Supervisory Returns Directions 2026; RBI LEI Circular 2022 · in force to 31 Dec 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_latest.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), continuing directly from C23. Vaishali (Branch Manager, twenty years in credit), Omkar (new credit officer, three months at the desk), and Faizan (field officer) face two warnings on the same morning: Bhima Bank's Mumbai treasury holds ₹50 crore of rated corporate bonds issued by a large steel maker, Deccan Ferro Alloys Limited (separate from Sarang Pumps, which is a ₹20 crore Kolhapur unit), and wants credit protection without selling the bonds; meanwhile, Faizan hears that a branch borrower, Sahyadri Auto Components, missed an instalment at a neighbouring bank last week. Case study near the end uses fresh faces at Koyna Mercantile Bank, Latur: Sunanda (Credit Manager), Pranav (Credit Officer), and borrower Mahesh of Marathwada Agro Mills Private Limited. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Nobody pays the full notional upfront at the start of an unfunded CDS — only the periodic quarterly premium flows unless a credit event occurs (N014–N017); (b) Funded CLN vs unfunded CDS vs Total Return Swap — CLN collects principal upfront to eliminate seller default risk, while TRS transfers both credit risk and market-price risk (N036–N043); (c) Mandatory CIC membership means ALL FOUR licensed CICs, not just one bureau (N047–N051); (d) Reporting to CICs moved from fortnightly to four times a month (9th, 16th, 23rd, and last day) effective July 2026, and CRILC + LEI both trigger at ₹5 crore aggregate fund-based and non-fund-based exposure (N052–N071).

- Memory hooks (4, all original to this lesson): (1) "Premium every quarter; payout once on default" (N015); (2) "CDS is unfunded, CLN is paid upfront, TRS moves price and default together" (N043); (3) "All four bureaus, four times a month, thirty days or one hundred rupees a day" (N060); (4) "Five crore opens both CRILC and the twenty-character LEI gate" (N071).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, CDS, CLN, TRS, CIC, CCIL, CRILC, LEI, DPD, PSU); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: SMA-0, SMA-1, SMA-2, ninety-day NPA classification, and provisioning percentages (taught next in C25); old superseded 2022 CDS text; unverified ₹1 crore current-account CRILC claim omitted per C_status.md.

- Length: ~2,950 spoken words, 88 lines, ~23 min with holds.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: CDS Two-Person Insurance Diagram · Teacher & Learner CDS Calculator Board · Funded CLN vs Unfunded CDS vs TRS Table · Four CICs & Weekly Reporting Timeline · 30-Day Dispute & ₹100/Day Compensation Bar · CRILC & 20-Character LEI Gate Card.

## Warm-up

N001 · Settle beside Vaishali's desk in Kolhapur, because two very different warnings have landed on Bhima Bank on the same Tuesday morning.

> S: Bhima Bank Kolhapur branch, 9:30 AM · C: Opening Edition Card ("CAIIB ABM · Module C · Credit Derivatives & CICs · RBI Directions in force to 31 Dec 2026 · May/June 2027")

N002 · First, let us answer the question we carried out of our last class on securitisation and loan transfers.

> N: Bridge from C23 homework

N003 · We asked how a bank shifts credit risk without selling the loan, and what institutions let it check a borrower's record across all other banks.

> C: C23 Homework Answer | Transfer Risk Without Selling: CDS, CLN, TRS · Check Cross-Bank History: 4 CICs, CRILC, LEI

N004 · To transfer credit risk while keeping the asset on its books, the Reserve Bank allows credit derivatives such as Credit Default Swaps and Total Return Swaps.

> G: Highlight CDS and TRS on C23 Homework card

N005 · To check a borrower's history across the entire banking system, banks rely on four licensed Credit Information Companies, the central large-credit repository, and the Legal Entity Identifier.

> G: Highlight 4 CICs, CRILC, LEI on card

N006 · Now step into Kolhapur at half past nine, just as Vaishali hangs up a call from Bhima Bank's Mumbai treasury desk.

> S: Vaishali at desk putting down phone; Omkar and Faizan nearby

N007 · The bank holds fifty crore rupees of rated corporate bonds issued by a large steel maker, Deccan Ferro Alloys Limited.

> C: Treasury File | Issuer: Deccan Ferro Alloys Ltd · Rated Corporate Bonds: ₹50 crore · Worry: Steel-sector cash-flow dip

N008 · Steel margins have squeezed this quarter, and treasury is uneasy about default risk, yet it does not want to sell those bonds or strain a prized corporate relationship.

> N: Keep the bond, shed the default risk

N009 · Before Vaishali finishes her note, Faizan walks in from his morning round with a second worry.

> S: Faizan stepping in with field notebook

N010 · A regular Kolhapur borrower of Bhima Bank, Sahyadri Auto Components, is up to date here, yet a supplier told Faizan it missed an instalment at a neighbouring bank last week.

> C: Branch Alert | Borrower: Sahyadri Auto Components · Regular at Bhima Bank · Rumoured late at neighbouring bank

N011 · Omkar looks up and asks how a bank protects a bond it wants to keep, and how it spots trouble elsewhere before bazaar gossip arrives.

> M: Today's Roadmap | 1. CDS & Calculator Sums · 2. CLN & TRS · 3. Four CICs & Dispute Rules · 4. CRILC & LEI · 5. Case & Quick-Fire

## Part 1 — Credit Default Swap as Two-Person Insurance

N012 · Start with why a credit derivative exists at all.

> B: Bond = Money Lent + Default Risk (peel default risk apart)

N013 · When a bank buys a corporate bond, it carries both the money lent and the risk of default; a credit derivative peels that default risk away while the bond stays on the books.

> C: Credit Default Swap (CDS) | Protection Buyer (Bhima Bank) → pays quarterly premium → Protection Seller (Market-Maker) · On Credit Event → Seller pays loss

N014 · Picture a Credit Default Swap, or CDS, as plain insurance between two institutions.

> G: Highlight Protection Buyer and Protection Seller

N015 · Bhima Bank is the protection buyer paying a small fixed premium every quarter, while a market-maker bank is the protection seller that pays once only if a credit event strikes.

> N: Memory Hook 1 — "Premium every quarter; payout once on default"

N016 · Pause on the first common exam confusion: at the start of a Credit Default Swap, nobody pays the fifty crore rupees upfront.

> B: Trap Check — Day 1 Principal Paid = ₹0 (Unfunded Derivative)

N017 · Because zero principal changes hands on day one, a Credit Default Swap is an unfunded credit derivative.

> G: Highlight "Unfunded = No Upfront Principal"

N018 · If Deccan Ferro Alloys keeps paying its bond on time, the protection seller keeps those quarterly premiums and never pays a rupee.

> N: No credit event → seller keeps premiums

N019 · If a credit event happens — such as bankruptcy, failure to pay, or distressed restructuring — the protection seller pays to cover Bhima Bank's loss.

> C: Credit Events | Bankruptcy · Failure to Pay · Distressed Restructuring

N020 · Now let us work the exact quarterly premium and payout for Bhima Bank's fifty crore rupee bond on your basic calculator.

> C: Teacher Sum — CDS Premium | Notional: ₹50 cr (5,000 lakh) · Annual Spread: 1.20% p.a. · Payable Quarterly

N021 · Suppose the market-maker quotes an annual CDS spread of one point two zero per cent, payable every quarter.

> B: Convert ₹50 cr → 5,000 lakh for clean quarterly reading

N022 · Convert fifty crore rupees into five thousand lakh rupees so the quarterly figure stays clear.

> N: Step 1 — Annual premium

N023 · Press five thousand, multiply by one point two, divide by one hundred, and press equals: the annual premium is sixty lakh rupees.

> B: Keystrokes: 5000 × 1.2 ÷ 100 = 60 lakh/year

N024 · Now divide by four quarters: press divide, four, equals, and Bhima Bank pays fifteen lakh rupees every quarter.

> B: Keystrokes: 60 ÷ 4 = 15 lakh/quarter · Check: 1.20% ÷ 4 = 0.30% × 5,000 = 15 lakh

N025 · Check that a second way: one point two zero per cent divided by four is zero point three zero per cent per quarter, and zero point three zero per cent of five thousand lakh is fifteen lakh rupees.

> G: Verified ₹15 lakh per quarter

N026 · Now suppose two quarters later, Deccan Ferro Alloys defaults, and the market recovery value of the bond is forty per cent.

> C: Teacher Sum — Cash Settlement | Recovery: 40% → Loss: 60% · Payout: 50 × 60 ÷ 100 = ₹30 cr

N027 · Under cash settlement, subtract forty from one hundred to get a sixty per cent loss rate; press fifty, multiply by sixty, divide by one hundred, equals thirty crore rupees.

> B: Keystrokes: 50 × 60 ÷ 100 = 30 cr · Check: 40% of 50 = 20 cr; 50 − 20 = 30 cr

N028 · Check it the second way: forty per cent recovery on fifty crore rupees is twenty crore rupees, and fifty minus twenty leaves thirty crore rupees from the protection seller.

> N: ₹30 cr cash payout + ₹20 cr bond value = ₹50 cr total recovery

N029 · Omkar asks how physical settlement differs: in physical settlement, Bhima Bank delivers the defaulted bond to the seller and receives the full fifty crore rupees in cash.

> C: Three Settlement Modes | Cash Settlement (Notional − Recovery) · Physical Settlement (Deliver bond for Notional) · Auction Settlement (Market auction fixes recovery price)

N030 · A third mode, auction settlement, uses an industry-wide market auction to fix one common recovery price for settling contracts cleanly.

> G: Highlight Auction Settlement

N031 · Quick desk check before your own sum: when Bhima Bank enters a fifty crore rupee CDS on day one, how much principal does it pay upfront?

> B: Check 1 · H: 5 s

N032 · Zero — only the quarterly premium flows, because a Credit Default Swap is unfunded.

> G: Answer confirmed: ₹0 upfront

## Part 2 — Your Turn on the Calculator, and Indian Market Rules

N033 · Now try one CDS sum yourself on the basic eight-function calculator.

> C: Learner Sum — Try This | Notional: ₹80 cr (8,000 lakh) · Spread: 1.50% p.a., quarterly · Recovery on Credit Event: 35% · Find: (1) Quarterly premium (2) Cash payout

N034 · A bank buys CDS protection on eighty crore rupees of rated corporate bonds at an annual spread of one point five zero per cent, paid quarterly, and later faces a credit event with thirty-five per cent recovery — what are the quarterly premium and cash payout?

> B: Learner Sum Prompt · H: 10 s

N035 · Let us verify both steps: eight thousand lakh times one point five divided by one hundred is one hundred and twenty lakh per year, divided by four equals thirty lakh rupees per quarter; and sixty-five per cent loss on eighty crore equals fifty-two crore rupees cash payout.

> B: Check 1: 8000 × 1.5 ÷ 100 = 120 ÷ 4 = 30 lakh/qtr (or 0.375% × 8000 = 30) · Check 2: 80 × 65 ÷ 100 = 52 cr (or 80 − 28 = 52 cr)

N036 · Now anchor four Indian market rules from the Reserve Bank's updated credit derivatives framework.

> C: RBI Credit Derivatives Rules (2026) | Eligible Assets: Demat money market debt, rated INR corporate bonds/debentures, unrated infra SPV bonds · Excluded: ABS/MBS, convertible or guaranteed bonds

N037 · Eligible reference assets are demat money market debt, rated rupee corporate bonds and debentures, and unrated rupee bonds of infrastructure special purpose vehicles; convertible bonds and asset-backed securities are excluded.

> G: Highlight Eligible vs Excluded Assets

N038 · Scheduled commercial banks — excluding small finance banks, payments banks, local area banks, and regional rural banks — along with standalone primary dealers, upper and middle layer non-banking financial companies, and All India Financial Institutions can act as market-makers.

> C: Participants & Timelines | Market-Makers: SCBs (excl. SFB/PB/LAB/RRB), SPDs, Upper/Middle NBFCs, AIFIs · Individuals: BARRED · Hedging exit: 1 month · Trade reporting: 30 min to CCIL

N039 · Individuals are strictly barred from buying or selling CDS or Total Return Swaps, retail corporate hedgers must exit within one month of ceasing to hold the underlying bond, and market-makers must report every over-the-counter trade to the Clearing Corporation of India trade repository within thirty minutes.

> G: Highlight No Individuals · 1-Month Exit · 30-Minute CCIL Reporting

## Part 3 — Funded versus Unfunded, and the Total Return Swap

N040 · Omkar now asks what a funded credit derivative looks like if a CDS is unfunded.

> S: Omkar sketching on notepad beside Vaishali

N041 · The classic funded credit derivative is a Credit-Linked Note, or CLN — a bond with a Credit Default Swap built inside it.

> C: Funded vs Unfunded vs TRS | CDS: Unfunded, default risk only · CLN: Funded upfront, default risk only, zero seller default risk · TRS: Transfers BOTH credit risk & market-price risk

N042 · In a Credit-Linked Note, the investor taking on the credit risk pays the full principal upfront on day one to buy the note and earns an enhanced coupon; if default strikes, the bank deducts the loss from the cash it already holds.

> G: Highlight CLN — cash held upfront eliminates seller counterparty risk

N043 · Alongside CDS, the Reserve Bank also permits a Total Return Swap, or TRS, where the bank passes all bond coupons and price gains to the counterparty and receives a steady fixed or floating rate plus cover for any market-price drop.

> G: Highlight TRS — transfers credit risk + market-price risk

N044 · Hold all three together in one line: a CDS is unfunded and shifts default risk alone, a CLN is paid upfront to remove seller default risk, and a TRS moves both credit risk and market-price risk together.

> N: Memory Hook 2 — "CDS is unfunded, CLN is paid upfront, TRS moves price and default together"

N045 · Quick check: which instrument eliminates protection-seller default risk by collecting principal upfront, and which instrument transfers market-price risk along with default risk?

> B: Check 2 · H: 7 s

N046 · A Credit-Linked Note collects principal upfront, while a Total Return Swap transfers both market-price risk and default risk.

> G: Confirmed — CLN upfront; TRS both risks

## Part 4 — Credit Information Companies and the Four-Bureau Rule

N047 · Now turn back to Faizan's warning about Sahyadri Auto Components missing an instalment at a neighbouring bank.

> S: Vaishali opening Sahyadri Auto Components file on desk

N048 · A bank should never rely on bazaar rumours to learn of a borrower's overdue elsewhere; that is why India created Credit Information Companies, or CICs, under the Credit Information Companies Regulation Act.

> C: Four RBI-Registered CICs | 1. TransUnion CIBIL · 2. Equifax · 3. Experian · 4. CRIF High Mark · Mandatory: Every bank must join ALL FOUR

N049 · India has four Reserve Bank-licensed bureaus: TransUnion CIBIL, Equifax, Experian, and CRIF High Mark.

> G: Highlight all four names on card

N050 · Watch out for the second classic exam confusion: joining just CIBIL or any one bureau is not enough, because every credit institution must become a member of all four licensed Credit Information Companies.

> B: Trap Check — Membership in ALL FOUR CICs is mandatory

N051 · To keep membership affordable, the Reserve Bank caps the one-time membership fee at ten thousand rupees per bureau and the annual fee at five thousand rupees per bureau, and because the statute backs data sharing, banks do not need a separate borrower consent clause.

> C: Membership Caps & Consent | One-time fee ≤ ₹10,000/CIC · Annual fee ≤ ₹5,000/CIC · Statutory backing: No separate consent clause needed

N052 · Now note a major recent upgrade that older guides miss: reporting to credit bureaus is no longer monthly or even fortnightly.

> C: Four-Times-a-Month Reporting (Effective July 2026) | Reference dates: 9th, 16th, 23rd, and last day of month · Last-day full file: by 5th of next month · 9th/16th/23rd incremental updates: within 4 calendar days

N053 · Under the Reserve Bank's updated reporting directions that took effect in July, banks submit credit data four times every month — as on the ninth, sixteenth, twenty-third, and last day of the month.

> G: Highlight 9th, 16th, 23rd, and last day

N054 · The full file as on the last day goes out by the fifth day of the next month, while incremental updates for the ninth, sixteenth, and twenty-third — including new accounts, closures, repayments, and days-past-due changes — go out within four calendar days.

> N: Overdues elsewhere show up within days, not months

N055 · Whenever a bank reports a default or days past due to a bureau, it must also send an SMS or email alert to the customer.

> C: Customer Safeguards | SMS/Email alert on default/DPD reporting · First-time borrowers cannot be rejected merely for having no credit history

N056 · Keep one fair-lending rule beside that: a bank must never reject a first-time borrower's loan application solely because the applicant has no prior credit history.

> G: Highlight first-time borrower protection

N057 · What if a bank reports a wrong overdue and hurts a clean customer's credit score?

> C: Dispute Resolution & Compensation | Overall limit: 30 calendar days (21 days Bank + 9 days CIC) · Delay penalty: ₹100 per calendar day · Credited within 5 working days of resolution

N058 · Together, the bank and the credit bureau have a strict total limit of thirty calendar days from initial filing to resolve the complaint — twenty-one calendar days for the bank to verify and forward the correction, and nine days for the bureau to update the report.

> G: Highlight 21 + 9 = 30 calendar days

N059 · Beyond thirty calendar days, the borrower earns compensation of one hundred rupees per calendar day of delay, shared proportionately by whichever side delayed, and credited to the borrower's bank account within five working days of resolution.

> B: ₹100/calendar day beyond Day 30 · Credit within 5 working days

N060 · Hold the whole bureau block in one rhythm: all four bureaus, four times a month, thirty days to fix or one hundred rupees a day.

> N: Memory Hook 3 — "All four bureaus, four times a month, thirty days or one hundred rupees a day"

N061 · Test that formula now: if Sahyadri Auto Components files a bureau complaint and receives its corrected report on day thirty-six from initial filing, how much compensation is due?

> B: Check 3 · H: 5 s

N062 · Thirty-six minus thirty equals six delayed days, and six times one hundred rupees equals six hundred rupees.

> G: Confirmed — 6 × ₹100 = ₹600

## Part 5 — CRILC and the Legal Entity Identifier

N063 · Credit bureaus cover every borrower from a small cardholder to a factory; for larger exposures, the Reserve Bank runs a dedicated early-warning radar called CRILC, the Central Repository of Information on Large Credits.

> C: CRILC & Weekly Default Return (RDB) | Threshold: ₹5 crore and above (aggregate FB + NFB) · CRILC: Monthly (within 15 days of month-end) · RDB: Weekly every Friday (due next Wednesday)

N064 · Every scheduled commercial bank reports borrower-level data on CRILC for all borrowers having aggregate fund-based and non-fund-based exposure of five crore rupees and above.

> G: Highlight ₹5 crore aggregate (Fund-Based + Non-Fund-Based)

N065 · The main CRILC return goes in monthly within fifteen days of month-end, and banks also file a weekly Return on Defaulted Borrowers every Friday — due by the following Wednesday — flagging large borrowers entering or exiting default.

> B: Monthly CRILC (15 days) + Weekly Friday RDB (due Wednesday)

N066 · Always add fund-based and non-fund-based limits together when checking the threshold: three crore rupees of term loan plus two point five crore rupees of bank guarantees equals five point five crore rupees, so it crosses five crore and goes onto CRILC.

> N: Aggregate = FB + NFB

N067 · Now pair CRILC with the global corporate tag that links a borrower uniquely across every bank: the Legal Entity Identifier, or LEI.

> C: Legal Entity Identifier (LEI) | 20-character alphanumeric code (ISO 17442) · Indian LOU: LEIL (CCIL subsidiary) · Mandatory: Non-individual borrowers ≥ ₹5 cr aggregate exposure

N068 · An LEI is a twenty-character alphanumeric code issued in India by Legal Entity Identifier India Limited, a subsidiary of the Clearing Corporation of India.

> G: Highlight 20-character alphanumeric · LEIL

N069 · All non-individual borrowers enjoying aggregate exposure of five crore rupees and above from banks and financial institutions must obtain an LEI, or they are barred from any new exposure and from any renewal or enhancement of existing limits.

> B: No LEI at ≥ ₹5 cr → No new sanction, no renewal, no enhancement

N070 · Watch one sharp distinction: government departments and agencies are exempt from LEI, but public sector undertakings are not exempt and must obtain one.

> G: Exempt: Govt departments · NOT exempt: PSUs

N071 · Pair both thresholds in one short line: five crore rupees opens both CRILC and the twenty-character LEI gate.

> N: Memory Hook 4 — "Five crore opens both CRILC and the twenty-character LEI gate"

N072 · Check Omkar's desk: a private company holds a four crore rupee term loan and a two crore rupee bank guarantee, and asks for renewal without an LEI — can the branch renew it?

> B: Check 4 · H: 5 s

N073 · No — four plus two equals six crore rupees aggregate exposure, which crosses five crore, so renewal is barred until the company obtains its twenty-character LEI.

> G: Confirmed — Renewal barred without LEI

## Part 6 — Case Study: Koyna Mercantile Bank, Latur

N074 · Step away from Kolhapur into a fresh exam case at Koyna Mercantile Bank's Latur branch, where credit manager Sunanda and officer Pranav are reviewing Friday files.

> S: Koyna Mercantile Bank, Latur · Sunanda and Pranav at credit desk

N075 · First, the bank's treasury holds forty crore rupees of rated corporate bonds and buys CDS protection at an annual spread of one point six zero per cent, payable quarterly.

> C: Latur Case Data | Bond: ₹40 cr rated corporate · CDS Spread: 1.60% p.a. quarterly · Hypothetical Recovery: 30% · Borrower: Marathwada Agro Mills Pvt Ltd (₹6 cr FB + ₹2 cr NFB) · Bureau dispute resolved Day 38

N076 · Second, a local corporate borrower, Marathwada Agro Mills Private Limited, run by Mahesh, holds a six crore rupee fund-based limit and a two crore rupee non-fund-based limit, with annual renewal due next week and no LEI on file; Mahesh also had a bureau error resolved thirty-eight calendar days after initial filing.

> G: Highlight all three case numbers on card

N077 · Question one: what quarterly CDS premium does Koyna Mercantile Bank pay on the forty crore rupee bond?

> B: Case Q1 · H: 7 s

N078 · Convert forty crore to four thousand lakh: four thousand times one point six divided by one hundred equals sixty-four lakh rupees a year, divided by four equals sixteen lakh rupees every quarter.

> B: 4000 × 1.6 ÷ 100 = 64 ÷ 4 = 16 lakh/quarter

N079 · Question two: if a credit event hits that bond and market recovery is thirty per cent, what cash-settlement payout does Koyna Mercantile Bank receive?

> B: Case Q2 · H: 7 s

N080 · Loss rate is one hundred minus thirty, or seventy per cent; forty crore times seventy divided by one hundred equals twenty-eight crore rupees.

> B: 40 × 70 ÷ 100 = ₹28 crore (check: 40 − 12 = 28)

N081 · Question three: would issuing a Credit-Linked Note reduce Koyna Mercantile Bank's counterparty risk compared to an unfunded CDS?

> B: Case Q3 · H: 5 s

N082 · Yes — in a Credit-Linked Note, the investor pays full principal upfront, so the bank already holds the cash to absorb any loss, whereas an unfunded CDS leaves the bank depending on the seller paying after default.

> G: Confirmed — CLN eliminates seller default risk

N083 · Question four: how much compensation is owed to Mahesh for the bureau correction delivered on day thirty-eight?

> B: Case Q4 · H: 5 s

N084 · Thirty-eight minus thirty permissible days equals eight delayed calendar days, times one hundred rupees equals eight hundred rupees, credited within five working days of resolution.

> B: 8 × ₹100 = ₹800 within 5 working days

N085 · Question five: must Koyna Mercantile Bank report Marathwada Agro Mills on CRILC, and can Sunanda renew its limit next week without an LEI?

> B: Case Q5 · H: 7 s

N086 · Aggregate exposure is six plus two, or eight crore rupees, which exceeds five crore — so the bank must report the account on CRILC, and Sunanda cannot renew the limit until the twenty-character LEI is obtained.

> G: Confirmed — CRILC yes; renewal blocked until LEI

## Part 7 — Quick-Fire Check, Closing Recall, and Homework

N087 · Five quick-fire checks to cover the remaining exam points: within how many minutes must a market-maker report an over-the-counter CDS trade to CCIL, can an individual buy a CDS, how many CICs must a bank join, on which four dates each month do banks report to CICs, and are public sector undertakings exempt from LEI?

> C: Quick-Fire Round (5 Checks) | 1. CCIL reporting window? · 2. Individuals in CDS? · 3. CIC membership count? · 4. Monthly CIC dates? · 5. PSUs exempt from LEI? · H: 10 s

N088 · Check your five answers: thirty minutes to CCIL; no, individuals are barred; all four licensed CICs; the ninth, sixteenth, twenty-third, and last day of the month; and no, only government departments are exempt while public sector undertakings must obtain an LEI.

> C: Quick-Fire Answers | 1. 30 min · 2. No · 3. All 4 CICs · 4. 9th, 16th, 23rd, last day · 5. No (PSUs not exempt)

N089 · Before we close our Kolhapur ledger, recall four points in your own words: unfunded CDS versus funded CLN versus TRS, mandatory membership in all four CICs with four-times-a-month reporting, thirty-day dispute resolution with one hundred rupees a day for delay, and the five crore rupee gate for both CRILC and the twenty-character LEI.

> C: Four-Point Closing Recall | 1. CDS vs CLN vs TRS · 2. All 4 CICs + 4x/month · 3. 30 days (21+9) / ₹100/day · 4. ₹5 cr → CRILC + 20-char LEI · H: 8 s

N090 · Carry one question into our next class: when a borrower actually misses an instalment on day one, day thirty-one, day sixty-one, and day ninety-one, how does the account travel from Standard to Special Mention Account to Non-Performing Asset — and how much profit must the bank set aside as provision?

> C: Homework for Class C25 | "When a borrower actually misses an instalment on Day 1, Day 31, Day 61, and Day 91, how does the account travel from Standard to SMA to NPA — and how much profit must the bank set aside as provision?" · H: 5 s

N091 · Tuck those two shields — credit protection on the bond and four-bureau visibility across the system — into your Kolhapur folder, and next time we follow an overdue account day by day into provisioning.

> S: Vaishali closing both files on desk; Kolhapur branch fade-out
