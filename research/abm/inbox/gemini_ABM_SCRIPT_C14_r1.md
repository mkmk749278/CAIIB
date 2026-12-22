# C14 · "A Written Promise Instead of Cash: Bank Guarantees and Letters of Credit" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md (including Pace section, 23 Dec night) + model_script_A02.md + model_script_B05.md + story_C.md + gemini_ABM_PLAN_C_r1_part2.md §C14 + C_status.md + C1_status.md

- Chain: Opens by answering C13 homework ("What if a buyer doesn't want cash today, only the bank's written promise to pay if the buyer defaults — how do Bank Guarantees and Letters of Credit work?") in two short lines inside the opening scene. Closes with C14 homework ("Working capital finances day-to-day inventory and receivables — what changes when a borrower asks for a 7-year loan to build an entire factory?"). Course order: C13 → C14 → C15.

- Syllabus: C3.9 (Non-Fund-Based Credit Facilities — Financial Guarantee, Performance Guarantee, Deferred Payment Guarantee; Invocation & Independence Principle; narrow court exceptions of fraud and irretrievable injustice; RBI Non-Fund Based Credit Facilities Directions, 2025 effective April 1, 2026; Stock/Commodity Broker Guarantees under RBI Credit Facilities Directions, 2025 paras 219X–219ZA; Letters of Credit under UCP 600 — step-by-step flow, parties, papers-not-goods rule, Red Clause and Green Clause, LC limit calculation with Lead Time, Usance Period, and EOQ; Devolvement; Co-acceptance safeguards).

- Facts & Proof: from_gemini_ABM_SCRIPT_C14_r1_part2.md (verbatim script_check_latest.py PASS output, opened official RBI Master Directions 12889 and 13156, RBI Master Circular 12820 quoting the Supreme Court of India, ICC UCP 600 official page, all sums worked twice on basic 8-function calculator, full bank.csv C3.9 coverage audit, and Blind Listening Pass).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Bank Guarantees & Letters of Credit (RBI NFB Credit Facilities Directions, 2025 eff. 1 Apr 2026 · RBI Credit Facilities Directions, 2025 paras 219X–219ZA · ICC UCP 600) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md (zero time-of-day words).

- Story: Bhima Bank, Kolhapur branch (illustrative), following story_C.md. Vaishali (Branch Manager, 20 years in credit), Omkar (new Credit Officer, 3 months at the desk after years at the counter), and Faizan (Field Officer). Opening BG invocation involves another customer, Milind Kulkarni of Kulkarni Earthmovers (contractor, ₹50 lakh Performance Guarantee to the Irrigation Department). Letter of Credit workflow and limit assessment follow Sarang Pumps Private Limited (Shiroli industrial area, Mr. Mohite and daughter Tejal; sales ₹20 crore a year) buying steel sheets from Jamshedpur. Five-question case uses fresh bank, town, and people: Bhavani Commercial Bank, Salem branch — Natarajan (Branch Manager), Deepa (Credit Officer), and Karthikeyan (Promoter, Shevaroy Yarn Mills Private Limited). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Bank cannot withhold payment on an unconditional invoked BG because of an underlying commercial dispute — only a court order (egregious fraud or irretrievable injustice) stops payment; (b) Under UCP 600, banks deal strictly in documents, never in physical goods; (c) Red Clause LC authorises a pre-shipment advance to the seller — it is not a bad-loan or NPA warning; (d) Devolvement instantly converts a non-fund limit into a fund-based advance subject to fund-based prudential norms; (e) Broker BG collateral norms differ sharply for client margin (50% total / 25% cash) vs proprietary trading (100% total / 50% cash or bank FD).

- Memory hooks (3, original to this lesson): (1) "A bank guarantee is a promise to the beneficiary, not a referee for the quarrel" (N016); (2) "Red means ready cash before shipment; Green adds godown cover" (N055); (3) "The day a promise devolves, off-balance-sheet turns into a live loan" (N081).

- Holds: quick concept checks 5–8 s; sums with basic calculator key presses 10–15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (BG, LC, DPG, UCP, RBI, NOC, EOQ, CAIIB); every short form expanded on first spoken use. Amounts spoken in the Indian way ("fifty lakh rupees"). Zero spoken digits; zero A–D options read aloud; never four figures in a single spoken line.

- Not in this video: Full Deferred Payment Guarantee appraisal and DSCR (taught next class, C15); detailed UCP 600 article-by-article trade finance rules (covered in BFM foreign-trade classes); Partial Credit Enhancement for corporate bonds (separate bond market topic).

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Non-Fund to Fund Flip Diagram · Broker BG Collateral Split Card · Sarang Pumps Steel LC Step Flow · LC Limit Timeline (Lead Time + Usance).

## Warm-up

N001 · A sealed government envelope lands on Omkar's desk at Bhima Bank in Kolhapur, fifteen minutes before closing on the final day of a fifty-lakh-rupee bank guarantee.

> S: Bhima Bank Kolhapur credit desk · C: Title card — C14: Bank Guarantees & Letters of Credit · Rule note: RBI NFB Directions 2025 (eff. 1 Apr 2026) · RBI 13156 · ICC UCP 600 · May / June 2027

N002 · Welcome to class. That envelope brings us straight to last time's question — how Bank Guarantees and Letters of Credit work when a customer wants the bank's written promise instead of cash today.

> C: C13 Homework Answer — Non-fund limits lend the bank's promise first, not cash

N003 · Both are non-fund-based credit facilities. The bank does not hand out cash on day one; it lends its name and written promise to pay if the customer fails to honour a deal or a bill.

> C: Non-Fund Based (NFB) = Bank's written promise · No cash out on Day 1

N004 · By the end of this class, you will be able to handle an invoked guarantee at the counter, trace a Letter of Credit step by step, calculate an LC limit on your basic calculator, and spot when a promise turns into a live loan.

> M: What you will do today — Invoked BG · Broker BG card · LC flow & limit sum · Devolvement · Salem case

## The Guarantee Called on Its Last Day

N005 · Let us stay at Omkar's desk. The envelope is from the Maharashtra Irrigation Department, invoking a fifty-lakh-rupee guarantee issued for Milind Kulkarni of Kulkarni Earthmovers, a local civil contractor.

> S: Omkar holding the invocation letter; Milind Kulkarni rushing into the cabin · N: Invoking = formally demanding payment

N006 · Invoking simply means the beneficiary is formally demanding payment under the guarantee. Milind rushes into Vaishali's cabin, sweating, and begs the bank to hold payment for a week because the department's claim is unfair.

> S: Milind pleading across Vaishali's table; Omkar hesitating with the file

N007 · Omkar reaches for the phone to tell the department to wait, because he spent years at the counter and hates seeing a regular customer hurt. Vaishali gently puts her hand on the receiver and asks one question: who is our contract with?

> G: Pause on Vaishali's question — "Who is our contract with?" · H: 3 s

N008 · Under the Indian Contract Act, eighteen seventy-two, a guarantee is a contract to perform the promise or discharge the liability of a third person if that person defaults.

> C: Three parties — Applicant (Milind / Principal Debtor) · Guarantor (Bhima Bank) · Beneficiary (Irrigation Dept)

N009 · Before Vaishali answers Milind, notice the two main kinds of guarantees every bank issues, because past exams test this split often.

> C: Two core BG types — Financial Guarantee vs Performance Guarantee

N010 · A Financial Guarantee promises payment of money if the customer fails to pay, such as earnest money for a tender, a security deposit, or disputed tax dues.

> B: Financial Guarantee = promises money (EMD, tax, security deposit)

N011 · A Performance Guarantee promises that the customer will carry out a physical contract properly and on time, such as building a canal or supplying machinery. That is what Milind gave the Irrigation Department.

> B: Performance Guarantee = promises contract execution (works, supply)

N012 · There is also a third type called a Deferred Payment Guarantee, or DPG, where a bank backs multi-year instalments for buying capital machinery. Because it runs for years, banks appraise a DPG just like a term loan, which we take up in our next class.

> N: DPG = capital-goods instalments → appraised like a Term Loan (next class)

N013 · Now return to Milind's plea. Under the Reserve Bank of India's Non-Fund Based Credit Facilities Directions, two thousand twenty-five, effective from April one, two thousand twenty-six, a bank guarantee is irrevocable, unconditional, and incontrovertible.

> C: RBI NFB Directions 2025 (eff. 1 Apr 2026) — Irrevocable · Unconditional · Incontrovertible

N014 · In plain words, irrevocable means the bank cannot cancel it on its own, and unconditional means the bank must pay without demur the moment a valid claim arrives within the guarantee terms.

> N: Without demur = without raising objections or stalling

N015 · Why does the Reserve Bank enforce this so strictly? Because if banks start arguing over road quality or cement bills, no government department or supplier will ever trust an Indian bank guarantee again.

> S: Vaishali explaining calmly to Omkar

N016 · Keep this line steady at your desk: a bank guarantee is a promise to the beneficiary, not a referee for the quarrel.

> C: Memory hook 1 — "A bank guarantee is a promise to the beneficiary, not a referee for the quarrel."

N017 · Omkar looks up from the deed and asks Vaishali whether there is any way at all to stop payment when a customer shouts foul.

> S: Omkar looking up from the deed

N018 · Vaishali answers cleanly: only a restraining order from a court can stop payment. And as the Supreme Court of India has settled, courts interfere only in two rare situations.

> C: Only a Court Order stops payment — 2 narrow Supreme Court exceptions

N019 · The first exception is clear, established fraud — egregious fraud that poisons the very root of the guarantee.

> B: Exception 1 — Established egregious fraud

N020 · The second exception is irretrievable harm, or irretrievable injustice, where allowing encashment would cause irreversible damage that the party could never recover later.

> B: Exception 2 — Irretrievable harm / irretrievable injustice

N021 · An ordinary billing quarrel with a government engineer is neither fraud nor irretrievable harm. So Vaishali tells Milind gently that Bhima Bank must honour the fifty-lakh-rupee claim today, and Milind can pursue his dispute with the department separately.

> S: Vaishali signing the payment voucher; Milind accepting the reality

N022 · Quick check before we move on. Suppose a builder's Performance Guarantee is invoked within its validity, and the builder shows Omkar photos proving the bridge is finished. There is no court stay. Should Bhima Bank pay the beneficiary or hold payment until the engineer visits?

> C: Desk Check — Valid invocation, photos shown, no court order → Pay or Hold? · H: 6 s

N023 · Bhima Bank must pay immediately. Without a court order grounded in fraud or irretrievable harm, the bank cannot judge the underlying bridge dispute.

> B: Pay immediately without demur

## RBI Safeguards and Guarantees for Brokers

N024 · After Milind leaves, Omkar wonders aloud whether any walk-in customer can pay a small commission and ask Bhima Bank to issue a guarantee this binding.

> S: Omkar closing Milind's file and asking Vaishali

N025 · Why does the Reserve Bank restrict who can get a non-fund facility? Because if the promise is called, the bank must have already studied the borrower's cash flows and repayment strength.

> C: RBI NFB Directions 2025 — NFB normally only for customers with a funded limit

N026 · That is why the general rule is simple: a bank issues a non-fund facility only to a customer who already enjoys a funded credit facility with that bank.

> B: General rule — Funded borrower of the bank

N027 · There are narrow exemptions — for instance, if the customer has no funded limit with any bank in India, or brings a No Objection Certificate from their funding bank, or gives full eligible financial collateral, or another bank gives a counter-guarantee.

> C: Key Exemptions — No funded facility anywhere · NOC from funding bank · 100% eligible financial collateral · Counter-guarantee of another RE

N028 · Also, banks must never issue a guarantee promising to redeem deposits, corporate bonds, or other debt raised by a company, unless specifically permitted by regulation.

> N: No BG assuring repayment of deposits or bonds

N029 · Now look at one special rule that past exams ask about: bank guarantees issued on behalf of stockbrokers or commodity brokers to stock exchanges or clearing houses.

> C: Broker BG Collateral Card (RBI Credit Facilities Directions 2025, updated Oct 2026) — Client margin / deposit BG: ≥50% collateral (≥25% cash) · Proprietary trading BG: 100% secured by cash, cash equivalents & G-Secs (≥50% cash or FD with lending bank)

N030 · Why are broker guarantees held to strict collateral floors? Because stock and commodity markets swing sharply in a single afternoon, and a broker's shortfall can hit the bank overnight.

> G: Highlight volatile market risk

N031 · So when a commercial bank issues a guarantee to an exchange for a broker's client margin or security deposit, the Reserve Bank requires at least fifty percent collateral, and at least twenty-five percent must be in cash.

> B: Client / exchange BG — Min 50% collateral · Min 25% cash

N032 · And if the guarantee backs the broker's own proprietary trading — meaning trading on the broker's own book — it must be fully secured, one hundred percent, by cash, cash equivalents, or Government Securities, with at least half held as cash or fixed deposits with the lending bank.

> B: Proprietary trading BG — 100% secured · Min 50% cash or bank FD

N033 · Let us check that rule cleanly. A stockbroker asks Bhima Bank for a twenty-lakh-rupee guarantee to cover his own proprietary trading margin at the exchange. How much minimum collateral must he give, and how much of that must be cash or fixed deposits with the bank?

> C: Broker BG Check — ₹20L Proprietary Trading BG → Total collateral? Cash/FD? · H: 8 s

N034 · Because this is for proprietary trading, he must pledge full one hundred percent collateral — twenty lakh rupees — with at least half, ten lakh rupees, in cash or fixed deposits with Bhima Bank.

> B: Proprietary trading — ₹20L total collateral · ₹10L cash or FD with Bhima Bank

N035 · Do not mix that up with regular exchange client margin guarantees, where the minimum collateral is fifty percent with twenty-five percent in cash.

> B: Regular client margin — 50% collateral (min 25% cash)

## Letter of Credit: Sarang Pumps Buys Steel

N036 · Now our regular customer walks in. Tejal from Sarang Pumps Private Limited sits across from Omkar with a quotation for high-grade steel sheets from a mill in Jamshedpur.

> S: Tejal placing a steel quotation on Omkar's desk · N: Sarang Pumps (Shiroli, Kolhapur) buying steel from Jamshedpur

N037 · The Jamshedpur mill does not know a small Kolhapur pump maker yet, so it refuses to send steel on open credit. At the same time, Sarang Pumps does not want to send full cash in advance before the steel even leaves Jharkhand.

> C: Trade Trust Gap — Seller fears non-payment · Buyer fears non-delivery

N038 · That is the exact problem a Letter of Credit, or LC, solves. It is a written undertaking by Bhima Bank promising to pay the Jamshedpur mill as soon as the mill submits the exact shipping and invoice papers stated in the letter.

> C: Letter of Credit (LC) — Bank's written undertaking to pay against complying documents

N039 · Both domestic and cross-border LCs follow one global rulebook published by the International Chamber of Commerce: Uniform Customs and Practice for Documentary Credits, known as UCP six hundred.

> C: ICC UCP 600 — 39 Articles · Effective 1 July 2007 · Max 5 banking days to examine documents

N040 · Let us trace Sarang Pumps' steel LC step by step so every party name sticks naturally without cramming.

> M: Sarang Pumps Steel LC Flow — 1. Applicant (Sarang Pumps) → 2. Issuing Bank (Bhima Bank) → 3. Advising Bank (Jamshedpur) → 4. Beneficiary (Steel Mill) → 5. Negotiating Bank

N041 · Step one: Sarang Pumps, the buyer, is called the Applicant. Tejal applies to Bhima Bank to open an LC in favour of the Jamshedpur mill.

> B: Applicant = Buyer (Sarang Pumps)

N042 · Step two: Bhima Bank checks Sarang Pumps' credit limit and opens the LC. Bhima Bank is the Issuing Bank, also called the Opening Bank, and it carries the primary promise to pay.

> B: Issuing Bank = Buyer's Bank (Bhima Bank)

N043 · Step three: Bhima Bank sends the LC to a bank in Jamshedpur to verify that the letter is genuine and hand it to the steel mill. That local bank is the Advising Bank, and it gives no payment guarantee of its own.

> B: Advising Bank = Authenticates & delivers LC (no payment promise)

N044 · Step four: the steel mill is the Beneficiary. If the mill wants a second payment promise from a bank in its own city, a bank can add its guarantee — that bank is called a Confirming Bank.

> B: Beneficiary = Seller · Confirming Bank = Adds its own payment guarantee

N045 · Step five: the mill loads the steel onto trucks, collects the lorry receipt, invoice, and insurance paper, and submits them to its local bank — the Negotiating Bank — which checks the papers and claims payment from Bhima Bank.

> B: Negotiating Bank = Checks documents & claims payment

N046 · Under UCP six hundred, every bank examining the documents gets a maximum of five banking days following the day of presentation to accept them or send a refusal notice.

> G: Highlight "maximum 5 banking days"

N047 · Now pause for a classic mistake that trips up counter staff and exam candidates alike. Omkar asks Vaishali whether Bhima Bank can refuse to pay the Jamshedpur mill if Faizan opens the steel bundles at Shiroli and finds rust.

> S: Omkar imagining rusty steel sheets; Vaishali shaking her head

N048 · Careful here. Under UCP six hundred, banks deal strictly in documents, never in physical goods.

> C: Core LC Rule — Banks deal in DOCUMENTS, not GOODS

N049 · If the invoice, weight certificate, and transport receipt match every term of the LC on their face, Bhima Bank must pay. Sarang Pumps has to settle any quality complaint directly with the steel mill outside the LC.

> N: Autonomy of the LC — separate from the steel sale contract

N050 · And notice how the main flavours of LCs work. Under UCP six hundred, an LC is automatically Irrevocable — it cannot be cancelled or amended without the consent of the issuing bank, confirming bank if any, and the beneficiary.

> C: LC Flavours Card — Irrevocable (UCP 600 default) · Sight vs Usance · Confirmed · Revolving (auto-reinstates) · Transferable · Back-to-Back · Standby LC (acts like a guarantee)

N051 · Two flavours of payment timing matter right away for our limit sum: a Sight LC is paid as soon as complying papers arrive, while a Usance LC gives the buyer an agreed credit period — say sixty days — before payment falls due.

> B: Sight LC = pay on presentation · Usance LC = pay after agreed credit days

N052 · Now watch out for the second famous exam trap — the Red Clause LC.

> G: Amber highlight — "Red Clause LC"

N053 · Many new officers hear the word red and guess it means a warning, a default, or a non-performing account. That is completely wrong.

> B: Cross out "bad loan / NPA"

N054 · A Red Clause LC is an LC with a special clause — historically printed in red ink — authorising the seller's bank to grant a pre-shipment cash advance to the seller to buy raw materials or pack the goods before shipment.

> B: Red Clause = Pre-shipment cash advance before shipment

N055 · A Green Clause LC goes one step further: it allows that pre-shipment advance plus warehousing or storage cover at the port or godown before shipment.

> B: Green Clause = Pre-shipment advance + warehousing/storage cover

N056 · Tuck this line away: red means ready cash before shipment; green adds godown cover.

> C: Memory hook 2 — "Red means ready cash before shipment; green adds godown cover."

N057 · Let us do a quick check. Tejal hears the Jamshedpur supplier ask for a Red Clause LC, and Omkar whispers to Vaishali that the supplier's account must be stressed. Is Omkar right, or what is the supplier actually asking for?

> C: LC Trap Check — What does a Red Clause LC actually mean? · H: 6 s

N058 · Omkar is wrong. Red Clause has nothing to do with stress or default; the supplier is simply asking for a pre-shipment advance to fund production before loading the steel.

> B: Pre-shipment advance — NOT a bad loan

## How Much LC Limit Does Sarang Pumps Need?

N059 · This calculation has come up repeatedly in past exams, so let us keep your basic exam calculator beside you and work two clean sums step by step.

> S: Omkar opening his calculator beside Tejal's steel schedule · C: LC Limit Assessment — Basic 8-Function Calculator

N060 · Why do we need a formula for an LC limit? Because while one steel shipment is still on the road or waiting out its credit period, Sarang Pumps will already need to open the next LC so the factory never runs out of steel.

> C: LC Cycle Timeline — Lead Time (opening to delivery) + Usance Period (credit days) = Total LC Cycle

N061 · That means the required LC limit depends on two things: how much raw material is bought on LC each month, and how long each LC stays alive on the bank's books.

> B: LC Limit = Monthly LC Purchases × Total LC Cycle (in months)

N062 · Two words define how long an LC stays alive. Lead time is the time from opening the LC until the goods are delivered and complying documents reach the bank. Usance period is the extra credit time the seller gives after that before the bill falls due.

> N: Total LC Cycle = Lead Time + Usance Period

N063 · Let us work Sarang Pumps' own steel requirement together first. Sarang Pumps plans to buy two hundred forty lakh rupees of steel in a year under LC.

> C: Teacher Sum (Sarang Pumps) — Annual LC steel purchases: ₹240L · Lead time: 1 month · Usance period: 2 months

N064 · The Jamshedpur mill takes one month of lead time from LC opening to delivery, and gives two months of usance credit.

> B: Total cycle = 1 + 2 = 3 months

N065 · Step one on your calculator: divide annual LC purchases of two hundred forty lakh rupees by twelve months.

> B: Key presses: 240 ÷ 12 = 20 (₹20L per month)

N066 · That gives twenty lakh rupees of steel bought on LC every month.

> G: Running figure: ₹20L/month

N067 · Step two: add lead time of one month and usance period of two months to get a total cycle of three months.

> B: Cycle = 1 + 2 = 3 months

N068 · Step three: multiply twenty lakh rupees per month by three months.

> B: Key presses: 20 × 3 = 60 (₹60L LC limit)

N069 · Sarang Pumps needs an LC limit of sixty lakh rupees.

> B: Answer: ₹60L LC limit

N070 · Let us check that a second way on your calculator: three months is one-quarter of a year, and two hundred forty divided by four gives the exact sixty lakh rupees.

> B: Double-check: 240 ÷ 4 = ₹60L · Match

N071 · Now it is your turn on the calculator, with a slight twist that past exams love to put in the first line. If you need extra time, pause the video and work it cleanly.

> C: Learner Sum — Annual raw-material purchase: ₹480L (75% on LC) · Lead time: 15 days · Usance period: 75 days

N072 · A manufacturing unit buys four hundred eighty lakh rupees of raw material in a year, of which seventy-five percent is purchased on inland LC.

> B: Step 1 hint: Only 75% is on LC

N073 · Lead time for delivery is fifteen days, and the supplier grants a usance period of seventy-five days. Using a three-hundred-sixty-day year, what LC limit in lakh rupees does this unit need?

> C: Prompt — Annual ₹480L · 75% on LC · Lead 15d + Usance 75d → LC Limit? · H: 15 s

N074 · Let us check step by step. First, find the annual purchases actually made on LC: press four hundred eighty times seventy-five percent, which gives three hundred sixty lakh rupees a year.

> B: Step 1: 480 × 75 % = ₹360L annual LC purchases

N075 · Second, divide three hundred sixty lakh rupees by twelve months, giving thirty lakh rupees of LC purchases per month.

> B: Step 2: 360 ÷ 12 = ₹30L per month

N076 · Third, add lead time of fifteen days and usance of seventy-five days to get ninety days, which is three months.

> B: Step 3: 15 + 75 = 90 days = 3 months

N077 · Multiply thirty lakh rupees by three months, and you get an LC limit of ninety lakh rupees.

> B: Step 4: 30 × 3 = ₹90L

N078 · Check it a second way: three hundred sixty times ninety divided by three hundred sixty lands on the same ninety lakh rupees.

> B: Double-check: 360 × 90 ÷ 360 = ₹90L · Match

N079 · Notice why that seventy-five percent step mattered: if you forgot to strip out the cash purchases and used all four hundred eighty lakh rupees, you would have over-sanctioned the limit at one hundred twenty lakh rupees.

> N: Always apply the LC share % first

## When the Bank Must Pay: Devolvement and Co-Acceptance

N080 · Now look at the sobering question Vaishali always weighs before signing any non-fund sanction — what happens on the sixtieth day if Sarang Pumps has no cash in its account when the Jamshedpur LC falls due.

> S: Vaishali pointing to the maturity date on the steel LC

N081 · Bhima Bank cannot tell the Jamshedpur mill to wait, because the bank's own name is on the LC. Bhima Bank must pay the bill on the due date by debiting the borrower's account or creating a devolved bill advance.

> C: Devolvement — Borrower fails to pay on due date → Bank pays beneficiary

N082 · When a bank is forced to pay out of its own pocket on an invoked guarantee or a matured LC because the borrower could not fund it, we call that devolvement.

> G: Highlight "Devolvement"

N083 · Under the Reserve Bank's Non-Fund Based Credit Facilities Directions, the moment a non-fund facility devolves and converts into a fund-based facility, all fund-based prudential norms apply immediately — including interest, margin adjustment, and asset classification.

> C: RBI NFB Directions 2025 (Para 9) — Devolved NFB → Fund-Based Advance immediately

N084 · Keep this third memory line with you: the day a promise devolves, off-balance-sheet turns into a live loan.

> C: Memory hook 3 — "The day a promise devolves, off-balance-sheet turns into a live loan."

N085 · Before we leave Kolhapur, one brief word on a close cousin of the LC: co-acceptance of bills, where a buyer's bank puts its own signature on a trade bill promising to pay the seller if the buyer defaults on the due date.

> C: Co-Acceptance Safeguards (RBI NFB Directions 2025) — Genuine trade bills only · Goods received in stock · Never co-accept bills drawn by another RE or already funded by any RE

N086 · Under the Reserve Bank's rules, a bank may co-accept only genuine trade bills where the goods actually enter the borrower's stock accounts. It must never co-accept accommodation bills, bills drawn by another regulated entity, or trade bills already funded by any other bank.

> N: No accommodation bills · No double-financing

## Case Study: Bhavani Commercial Bank, Salem

N087 · Now let us take everything you have learned to a fresh branch: Bhavani Commercial Bank in Salem.

> S: Bhavani Commercial Bank Salem credit desk · N: Natarajan (BM), Deepa (Credit Officer), Karthikeyan (Shevaroy Yarn Mills Pvt Ltd)

N088 · Branch Manager Natarajan and Credit Officer Deepa are reviewing an inland LC proposal from Karthikeyan, who runs Shevaroy Yarn Mills Private Limited.

> C: Salem Case Board — Shevaroy Yarn Mills Pvt Ltd · Annual yarn on LC: ₹360L · EOQ (each LC): ₹30L · Total cycle (lead + transit + usance): 90 days (3 months)

N089 · All the figures stand on the board. The mill buys three hundred sixty lakh rupees of cotton yarn on LC every year, and its Economic Order Quantity — the fixed size of each individual order and LC — is thirty lakh rupees.

> G: Highlight ₹360L annual LC · ₹30L EOQ

N090 · Each LC has a combined lead time, transit time, and usance period of ninety days, which is three months. Let us walk through five exam-style questions for Deepa and Natarajan.

> M: 5 Salem Case Questions — 1. LCs per year · 2. Total LC limit · 3. UCP 600 days & damp yarn · 4. Devolvement status · 5. Cousin's BG request

N091 · Question one: with annual LC yarn purchases of three hundred sixty lakh rupees and an Economic Order Quantity of thirty lakh rupees per order, how many LCs will the mill open in a year?

> C: Q1 — Annual ₹360L ÷ EOQ ₹30L → Number of LCs per year? · H: 10 s

N092 · Twelve LCs a year — three hundred sixty divided by thirty equals twelve, meaning one LC opened every month. The near miss is dividing by three months instead of the thirty-lakh-rupee order size, which mixes up duration with order frequency.

> B: Q1 Answer — 360 ÷ 30 = 12 LCs/year (1 LC every month)

N093 · Question two: since one thirty-lakh-rupee LC is opened every month and each LC stays alive for three months, what total LC limit in lakh rupees should Deepa assess?

> C: Q2 — 1 LC/month · 3-month cycle · ₹30L each → Total LC Limit? · H: 10 s

N094 · Ninety lakh rupees. Three LCs stay open at the same time, and three times thirty lakh rupees gives ninety lakh rupees.

> B: Q2 Answer — 3 concurrent LCs × ₹30L = ₹90L (Check: 360 ÷ 12 × 3 = ₹90L)

N095 · Many candidates pick thirty lakh rupees thinking only one order matters, forgetting that two earlier orders are still running before the first one matures.

> B: Trap: ₹30L ignores two earlier open LCs

N096 · Question three: the supplier ships yarn and submits matching papers under UCP six hundred, but Karthikeyan calls Deepa saying the yarn arrived damp. Within how many banking days must Bhavani Bank decide on the documents, and can it refuse payment for damp yarn?

> C: Q3 — UCP 600 examination days? Refuse for damp yarn? · H: 8 s

N097 · Bhavani Bank has a maximum of five banking days after presentation to examine the documents, and no, it cannot refuse payment for damp yarn. Do not mix up physical quality with documentary compliance: under UCP six hundred, banks deal only in papers, not goods.

> B: Q3 Answer — Max 5 banking days · Cannot refuse (papers, not goods)

N098 · Question four: on the maturity date of one thirty-lakh-rupee LC, Karthikeyan has no balance in his account, so Bhavani Bank pays the supplier's bank. Does that thirty lakh rupees stay off-balance-sheet as a non-fund limit, or what does it become?

> C: Q4 — Unfunded ₹30L LC paid by bank → Non-fund or Fund-based? · H: 6 s

N099 · It devolves and immediately becomes a fund-based advance, governed by all fund-based prudential and asset classification norms. Some assume it stays non-fund until the quarterly review, which is wrong — conversion is instant upon payment.

> B: Q4 Answer — Converts immediately to Fund-Based Advance (Devolvement)

N100 · Question five: Karthikeyan's cousin runs a separate firm that has a Cash Credit account with another bank and no funded limit at Bhavani Bank. He asks Deepa for a ten-lakh-rupee Bank Guarantee without a No Objection Certificate and without full financial collateral. May Deepa issue it?

> C: Q5 — Non-constituent with CC elsewhere, no NOC, no 100% collateral → Issue BG? · H: 8 s

N101 · No. Under the Reserve Bank's Non-Fund Based Directions, a bank normally issues non-fund limits only to its own funded borrowers, and this cousin meets none of the exemptions such as an NOC from his funding bank or full eligible financial collateral. Saying yes simply because his relative is a good customer would breach the rule.

> B: Q5 Answer — No (outside RBI exemptions for non-constituents)

## Closing Recall & Homework

N102 · Before we close, try naming four things from memory: the two narrow court exceptions that can stop an invoked bank guarantee, what a Red Clause LC actually means, the maximum banking days to examine LC documents under UCP six hundred, and what happens to a non-fund limit on devolvement.

> C: Closing Recall — 4 points from memory · H: 8 s

N103 · Let us check them together: fraud and irretrievable harm are the two court exceptions; a Red Clause LC means a pre-shipment cash advance; UCP six hundred gives a maximum of five banking days; and devolvement converts a non-fund facility immediately into a fund-based advance.

> B: 1. Fraud & Irretrievable harm · 2. Pre-shipment advance · 3. Max 5 banking days · 4. Instant fund-based advance

N104 · Next time you see a Bank Guarantee or Letter of Credit register at your branch, glance at the expiry date and the margin held — you will spot the real risk at a glance.

> N: Branch desk habit — check expiry, margin, and devolvement risk

N105 · Carry one question with you to our next class: working capital finances day-to-day inventory and receivables, so think about what changes when a borrower asks for a seven-year loan to build an entire factory.

> C: C14 Homework → Next Class (C15): Term Loans & Deferred Payment Guarantees

N106 · Fold that non-fund-to-fund boundary into your credit notebook, and we will step into Sarang Pumps' new factory shed together in the next class.

> S: Bhima Bank Kolhapur ledger closing cleanly · C: Next up — C15: Term Loans & Deferred Payment Guarantees
