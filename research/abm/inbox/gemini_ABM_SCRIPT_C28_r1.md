# C28 · "Selling a Stressed Loan: ARCs, Security Receipts, and Swiss Challenge" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (including Pace section), model_script_B05.md, model_script_A02.md, story_C.md, C_status.md, C2_status.md, and gemini_ABM_PLAN_C_r2.md §C28.

- Plan: gemini_ABM_PLAN_C_r2.md §C28 + C_status.md + C2_status.md + gemini_ABM_DEPTH_C_r1.md (C8.7 & Part 3 Trap 7) + bank.csv (C8.7 / ARC rows). Course order: C27 → C28 → C29.

- Syllabus: C8.7 (Sale of Financial Assets — RBI (Commercial Banks – Transfer and Distribution of Credit Risk) Directions, 2025 [13151], paras 13(7), 13(8), 13(11), 13(14), 17–21, 56, 59–63, 67–68, 79, 81–83, 86, 90, 93).

- Facts & Proof: from_gemini_ABM_SCRIPT_C28_r1_part2.md, rows cited as [F1]–[F14]. Sums: all 5 numerical problems (shortfall, nil write-back, cash-above-NBV write-back, learner calculator sum, and Solapur case sums) verified twice in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · RBI (Commercial Banks – Transfer and Distribution of Credit Risk) Directions, 2025 (Updated 1 Oct 2026) · May / June 2027".

- Greeting / goodbye: fresh pair checked against greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), continuing Vaishali (Branch Manager), Omkar (new credit officer, three months at the desk after years at the counter), and Faizan (field officer), joined by branch accountant Subhash. Per story_C.md, trouble never comes to Sarang Pumps: the stressed loan here is Panhala Forgings Private Limited, an auto-parts unit in Kolhapur (₹120 crore gross NPA, ₹70 crore specific provision, ₹50 crore Net Book Value). Case study near the end uses fresh faces at Bhogawati Commercial Bank, Solapur branch: Kedar (Credit Head), Suvarna (Stressed Assets Officer), and Nikhil (Accounts Officer), handling Siddheshwar Looms Private Limited. All names and figures illustrative.

- Confusion points (spoon-fed): (a) When sale price exceeds NBV (₹60 cr vs ₹50 cr) and cash is ₹9 cr, excess provision reversed to P&L is NIL — NOT ₹10 cr and NOT "up to the ₹9 cr cash received" — because cash alone must exceed NBV (N033–N039); (b) Government-of-India-guaranteed SRs allow full excess reversal to P&L, but the non-cash part (Excess − Cash) is deducted from CET 1 capital and no dividend may be paid from it (N045–N049); (c) The ₹100 crore Swiss Challenge threshold counts aggregate exposure (including investment exposure) of ALL lenders to the borrower, not just our bank's loan — and an ICA 75%/60% exit sale mandates Swiss Challenge at any exposure amount (N051–N059); (d) True sale forbids buyback promises, shortfall-sharing contingent prices, or loan participation for stressed loans (N012–N019).

- Memory hooks (3, original to this lesson): (1) "Real sale means clean exit — no strings, no buyback, no comeback" (N017); (2) "Cash must clear the book value before a single rupee reaches profit" (N037); (3) "One hundred crore across every lender, or an ICA exit at any size" (N057).

- Holds: single-item checks 5 s; two-part or case checks 7–12 s; basic calculator sums 15 s; closing recall 10 s.

- Say it right: short forms written plain in spoken text (RBI, NPA, SMA, ARC, NBV, SR, CET, ICA, IBC); every short form expanded on first spoken use. Years and numbers in words in every spoken line (zero spoken digits).

- Not in this video: Insolvency and Bankruptcy Code 2016/2026 process, CIRP, and liquidation (taught next class, C29–C31).

- Note: Part 2 (from_gemini_ABM_SCRIPT_C28_r1_part2.md) accompanies this script with the script_check.py PASS log, verified Facts table with exact quotes from RBI Directions 13151, bank.csv and depth coverage, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: True-Sale Exit Gate · NBV & 3-Outcome ARC Accounting Bar · GoI-Guaranteed SR Exception Card · Swiss Challenge Two-Trigger Gate.

## Warm-up

N001 · On a humid Tuesday afternoon at Bhima Bank's Kolhapur branch, accountant Subhash walks into Vaishali's cabin holding a printed offer sheet and a wide smile.

> 1 S: Bhima Bank Kolhapur cabin; Subhash enters smiling with an ARC offer sheet, Vaishali and Omkar at the desk

N002 · The offer is sixty crore rupees for a stressed auto-parts loan — Panhala Forgings — that sits on our books at fifty crore rupees, and Subhash is already counting a ten crore rupee profit.

> 2 B: "Panhala Forgings · Book Value: ₹50 cr · ARC Offer: ₹60 cr · Subhash: +₹10 cr profit?"

N003 · Pull up your notebook beside Omkar and settle in — because before this class ends, you will see why Vaishali stops Subhash's pen in mid-air.

> 3 C: "CAIIB Advanced Bank Management · Module C · RBI (Commercial Banks – Transfer and Distribution of Credit Risk) Directions, 2025 (Updated 1 Oct 2026) · May / June 2027"

N004 · That offer also answers last class's question on selling a stressed loan to an Asset Reconstruction Company: excess provision reverses to profit only when cash alone crosses net book value, and an open challenge auction is mandatory at one hundred crore rupees across all lenders or on an inter-creditor exit.

> 4 N: Warm-up bridge — "Cash > NBV for write-back · Swiss Challenge at ₹100 cr (all lenders) or ICA exit"

N005 · Today we trace every step of selling a stressed loan under the Reserve Bank of India Transfer and Distribution of Credit Risk Directions of two thousand twenty-five: who can buy, what makes it a clean exit, how the profit maths work, and how the open challenge auction protects the price.

> 5 M: Lesson compass — "Who Buys & True Sale · SRs & NBV · Cash-vs-NBV Profit Rule · GoI-Guaranteed SRs · Swiss Challenge"

## What Is Sold, Who Can Buy, and a Real Sale

N006 · Omkar leans over the Panhala Forgings file and asks Vaishali what kind of loan a bank is actually allowed to sell under stressed-loan rules.

> 6 S: Omkar opens Panhala Forgings stressed-asset folder beside Vaishali

N007 · Under the Transfer and Distribution of Credit Risk Directions, a stressed loan means any loan classified as a Special Mention Account — an SMA where repayment is slipping — or a Non-Performing Asset, an NPA.

> 7 C: "Stressed Loans = SMA (Special Mention Account) + NPA (Non-Performing Asset)"

N008 · In general, a bank may sell a stressed loan only to an Asset Reconstruction Company — an ARC, a specialist company licensed by the Reserve Bank to buy and recover bad loans — or to permitted transferees.

> 8 B: "Eligible Buyers: ARCs (RBI-registered) + Permitted Transferees (SCBs, AIFIs, SFBs, NBFCs/HFCs)"

N009 · Permitted transferees are other scheduled commercial banks, All India Financial Institutions such as NABARD and SIDBI, small finance banks, and non-banking finance companies including housing finance companies — and no buyer may be someone barred under Section twenty-nine A of the Insolvency and Bankruptcy Code.

> 9 N: "Buyer check: must NOT be disqualified under Section 29A of IBC, 2016"

N010 · Even a loan already marked as a fraud account may be sold to an ARC, which takes over ongoing reporting and police follow-up, though our bank still has to finish its own staff accountability check.

> 10 C: "Fraud accounts may be sold to ARCs · Staff accountability stays with the selling bank"

N011 · Next, Omkar asks whether Bhima Bank can keep the loan in its own name and simply share the risk with the buyer.

> 11 S: Omkar points to the legal transfer clause in the offer letter

N012 · No — for stressed loans, the transfer must be by assignment or novation, meaning legal ownership actually moves to the buyer; loan participation, where the bank stays the lender on record, is not allowed for stressed loans.

> 12 B: "Stressed Loan Transfer: Assignment or Novation ONLY · Loan Participation = NOT permitted"

N013 · Why is the Reserve Bank so strict about moving legal ownership? Because a stressed-loan sale must be a real sale — a clean break where the selling bank steps away from all risks and rewards of that loan immediately.

> 13 G: "True Sale Gate: immediate separation of risks and rewards"

N014 · That means the buyer has no recourse — no right to come back to Bhima Bank and demand money if recoveries disappoint later.

> 14 N: "No recourse: buyer cannot claim losses or expenses back from selling bank"

N015 · It also means no contingent price where the bank agrees to share a future shortfall, and no promise to buy the loan back or fund its repayment later.

> 15 C: "Barred clauses: no contingent shortfall-sharing price · no buyback promise"

N016 · Even after the sale closes, the bank cannot lend fresh money to that same borrower until a board-approved cooling period of at least twelve months has passed, and it cannot re-acquire a loan it previously sold except under a formal resolution plan.

> 16 N: "Cooling period: ≥ 12 months before fresh exposure · No re-acquisition (except formal resolution plan)"

N017 · Hold that plain line in your head: real sale means clean exit — no strings, no buyback, no comeback.

> 17 C: Hook 1 — "Real sale means clean exit — no strings, no buyback, no comeback"

N018 · Pause and test that rule on Omkar's desk: suppose a buyer offers to take Panhala Forgings through a loan participation agreement so Bhima Bank stays lender on record — is that allowed for a stressed loan?

> 18 B: Check 1 — "Stressed loan via Loan Participation (bank stays lender on record): Allowed or Barred?" · H: 5 s

N019 · Barred — stressed loans can be transferred only through assignment or novation, never through loan participation.

> 19 G: "Barred — Assignment or Novation ONLY for stressed loans"

## Security Receipts, Book Value, and Shortfall

N020 · Now Vaishali turns Subhash's offer sheet around and points to the payment terms at the bottom: of the sixty crore rupee offer, the ARC will pay only nine crore rupees in cash today, and the remaining fifty-one crore rupees in Security Receipts.

> 20 S: Vaishali underlines the payment split on the offer sheet · N: "₹60 cr = ₹9 cr Cash + ₹51 cr SRs"

N021 · Omkar taps the line reading Security Receipts and asks what that paper actually is.

> 21 S: Omkar taps the line reading "Security Receipts ₹51 crore"

N022 · Think of a Security Receipt, or SR, as a paper claim issued by the ARC's trust that promises to pay the bank later only if, and when, the ARC actually recovers money from Panhala Forgings' factory and land.

> 22 C: "Security Receipt (SR) = paper claim on future ARC recoveries (NOT cash today)"

N023 · Because it is a promise tied to uncertain recovery, the bank must value those receipts periodically at the lower of two figures: the Net Asset Value declared by the ARC from its recovery rating, or the loan's net book value at the time of transfer.

> 23 B: "Ongoing SR Valuation = LOWER of (ARC NAV from recovery rating) and (Loan NBV at transfer)"

N024 · And if the receipts are still not redeemed by the end of the ARC's resolution period — five years, or eight years if extended — the bank must treat them as a loss asset and provide one hundred per cent.

> 24 N: "Unredeemed SRs after resolution period (5 or 8 yrs) → Loss asset (100% provision)"

N025 · Now let us see where the fifty crore rupee book value came from. Panhala Forgings had a funded outstanding of one hundred twenty crore rupees, and Bhima Bank had already set aside seventy crore rupees as specific provision against it.

> 25 B: "Gross Funded Outstanding: ₹120 cr · Specific Provision Held: ₹70 cr"

N026 · Subtract the specific provision from the funded outstanding: one hundred twenty minus seventy leaves fifty crore rupees, and that figure is called the Net Book Value, or NBV.

> 26 C: "Net Book Value (NBV) = Funded Outstanding − Specific Provisions = ₹120 cr − ₹70 cr = ₹50 cr"

N027 · First, consider what happens if an ARC offers less than the net book value — say forty-two crore rupees for a loan whose net book value is fifty crore rupees.

> 27 B: "Scenario A (Shortfall): NBV ₹50 cr · ARC Offer ₹42 cr"

N028 · On your basic calculator, key in fifty, press minus, key in forty-two, press equals: the shortfall is eight crore rupees, and the bank must debit that entire eight crore rupee shortfall to its profit and loss account in the year of sale.

> 28 B: "50 − 42 = ₹8 cr shortfall → Debit to P&L in year of transfer"

N029 · Why does the Reserve Bank make the bank take that hit right away? Because the loss is now final — once the loan is sold at forty-two crore, those eight crore rupees are gone for good.

> 29 N: "Final realised loss → immediate P&L debit"

N030 · One quick check before we look at profits: if Bhima Bank suffers that eight crore rupee shortfall on selling to an ARC, is the bank allowed to use its floating or countercyclical provisions to absorb it?

> 30 B: Check 2 — "ARC sale shortfall (Price < NBV): May the bank use floating or countercyclical provisions?" · H: 5 s

N031 · Yes — the Directions expressly allow a bank to use countercyclical or floating provisions to meet a shortfall when a stressed loan is sold to an ARC below its net book value.

> 31 G: "Yes — Countercyclical / floating provisions permitted for ARC sale shortfall"

## When Extra Value Becomes Profit: Cash Against Book Value

N032 · Now we come back to Subhash's smile. Panhala Forgings has a net book value of fifty crore rupees, and the ARC is offering sixty crore rupees — nine crore in cash and fifty-one crore in ordinary Security Receipts.

> 32 S: Subhash holds up his pen over the P&L sheet; Vaishali shakes her head · N: "NBV ₹50 cr · Offer ₹60 cr (₹9 cr Cash + ₹51 cr SRs)"

N033 · Subhash says, fine, maybe I cannot book all ten crore rupees of excess, so let me book profit up to the nine crore rupees of cash we received today. Careful here — that exact line, up to the cash received, is a classic exam trap and it is completely wrong.

> 33 C: Trap Card — "WRONG: 'Book profit up to cash received (₹9 cr)' · Check CASH vs NBV first"

N034 · Why does the Reserve Bank reject Subhash's nine crore rupee profit? Because the bank's net book value of fifty crore rupees has not even come back in cash yet — forty-one crore rupees of book value is still sitting inside uncertain paper receipts.

> 34 G: "₹9 cr cash received vs ₹50 cr NBV → ₹41 cr of book value still unrecovered in cash"

N035 · So here is the exact rule for selling to an ARC above net book value: the bank may reverse excess provision to profit only when the total cash received — initial cash plus later cash from redeeming or selling the receipts — is higher than the net book value, and only by the amount cash exceeds that net book value.

> 35 C: "ARC Excess Rule: Reverse to P&L ONLY when Total Cash > NBV · Amount = Cash − NBV"

N036 · Let us check Subhash's offer step by step. Net book value is fifty crore rupees, and cash received is nine crore rupees. Since nine is less than fifty, the excess provision reversed to profit today is nil — zero rupees.

> 36 B: "Sum 1 (Nil): Cash ₹9 cr ≤ NBV ₹50 cr → Write-back to P&L = NIL (₹0)"

N037 · Keep one plain sentence in your pocket: cash must clear the book value before a single rupee reaches profit.

> 37 C: Hook 2 — "Cash must clear the book value before a single rupee reaches profit"

N038 · Now suppose a stronger ARC steps in with a seventy crore rupee bid for the same Panhala Forgings loan — paying fifty-six crore rupees in cash and fourteen crore rupees in Security Receipts.

> 38 B: "Sum 2 (Cash > NBV): NBV ₹50 cr · Bid ₹70 cr (₹56 cr Cash + ₹14 cr SRs)"

N039 · First compare cash with net book value: fifty-six crore is higher than fifty crore, so cash has cleared the book value. On your basic calculator, key in fifty-six, press minus, key in fifty, press equals: the bank reverses exactly six crore rupees to profit.

> 39 B: "56 − 50 = ₹6 cr reversed to P&L · Check: 50 + 6 = 56"

N040 · What about the remaining fourteen crore rupees in Security Receipts? That stays off the profit and loss account until the ARC actually redeems those receipts in cash later.

> 40 N: "Remaining ₹14 cr in SRs: NOT booked as profit until cash is realised"

N041 · Notice one quick contrast: if a bank sells a stressed loan to another commercial bank or NBFC rather than an ARC, the sale must be one hundred per cent in cash — no Security Receipts — so any price above net book value is already cash and can be reversed at once.

> 41 C: "Sale to Non-ARC (Bank / NBFC): 100% cash basis ONLY → entire excess above NBV is cash"

N042 · Now your turn on the basic calculator. A bank holds a stressed paper-mill loan of ninety crore rupees gross with forty-five crore rupees of specific provision, and sells it to an ARC for sixty-five crore rupees.

> 42 B: Learner Sum Data — "Gross ₹90 cr · Provision ₹45 cr · Offer ₹65 cr"

N043 · The ARC pays fifty-two crore rupees in cash and thirteen crore rupees in ordinary Security Receipts. How much excess provision can the bank reverse to profit today?

> 43 B: Learner Sum Question — "₹52 cr Cash + ₹13 cr ordinary SRs · Find write-back to P&L" · H: 15 s

N044 · Let us trace both key presses together. Step one, find net book value: ninety minus forty-five equals forty-five crore rupees. Step two, compare cash with net book value: fifty-two is above forty-five, so key in fifty-two, minus forty-five, equals seven crore rupees reversed to profit.

> 44 G: "Step 1: 90 − 45 = ₹45 cr (NBV) · Step 2: 52 − 45 = ₹7 cr to P&L · Check: 45 + 7 = 52"

## The Government-Guaranteed Receipts Exception

N045 · Subhash asks one sharp follow-up: what changes if those fifty-one crore rupees of Security Receipts on Panhala Forgings carry an explicit guarantee from the Government of India?

> 45 S: Subhash taps the ARC brochure mentioning Government-guaranteed Security Receipts

N046 · That is the one special exception in the Directions — and it fits on one short card. When the sale price consists only of cash and Security Receipts guaranteed by the Government of India, the bank may reverse the entire excess provision — sale price minus net book value — to profit in the year of sale.

> 46 C: "GoI-Guaranteed SRs Exception: Full Excess (Sale Price − NBV) → P&L in year of transfer"

N047 · On Panhala Forgings' sixty crore offer against fifty crore net book value, sixty minus fifty equals ten crore rupees reversed to profit — but there are two strict strings attached.

> 47 B: "Panhala GoI-SR example: 60 − 50 = ₹10 cr reversed to P&L"

N048 · First, the non-cash part of that excess — excess provision minus cash received at transfer — must be deducted from Common Equity Tier One capital, or CET One, so paper profit cannot inflate the bank's core capital. Second, no dividend may be paid out of that non-cash component.

> 48 C: "Two Strings: (1) Non-cash part (Excess − Cash) deducted from CET 1 · (2) No dividend from non-cash part"

N049 · On our sixty crore example with nine crore cash, key in ten minus nine equals one crore rupees: ten crore goes to profit, while one crore is deducted from CET One capital and barred from dividends.

> 49 B: "Non-cash CET 1 deduction = 10 − 9 = ₹1 cr · Check: ₹9 cr cash + ₹1 cr non-cash = ₹10 cr excess"

## The Open Challenge: Swiss Challenge and Valuation

N050 · Just as Vaishali agrees to send Panhala Forgings' sixty crore offer to head office, Faizan walks in and asks whether Bhima Bank can sign a private one-on-one deal with this first ARC, or whether other buyers must get a chance to bid higher.

> 50 S: Faizan steps into the cabin asking if a bilateral deal can be signed directly

N051 · Whenever a bank negotiates a stressed-loan sale bilaterally — one on one — the Directions ask for an open challenge auction called the Swiss Challenge Method in two mandatory situations.

> 51 C: "Swiss Challenge Method: Open counter-bidding after a bilateral base-bid"

N052 · Trigger one: the aggregate exposure — including investment exposure — of all lenders to that borrower is one hundred crore rupees or more. Careful here: the one hundred crore line counts every lender's exposure to that borrower together, not just Bhima Bank's own loan.

> 52 B: "Trigger 1: Aggregate exposure (incl. investments) of ALL lenders to the borrower ≥ ₹100 cr"

N053 · Trigger two: whenever lenders sell a stressed loan as a resolution plan approved by an inter-creditor agreement majority — seventy-five per cent by value of total fund and non-fund facilities, and sixty per cent of signatories by number — for all signatories to exit together, Swiss Challenge is mandatory at any loan amount, even below one hundred crore rupees.

> 53 B: "Trigger 2: ICA exit resolution plan (75% by value + 60% by number) → Mandatory at ANY amount"

N054 · Also watch one old figure that still floats around: when the gross credit exposure being transferred — without netting provisions — is one hundred crore rupees or more, the selling bank must obtain two external valuation reports, not at fifty crore as older notes say.

> 54 C: "Valuation Rule: Gross exposure transferred ≥ ₹100 cr → TWO external valuation reports (not ₹50 cr)"

N055 · How does the Swiss Challenge work in practice? The first ARC's negotiated offer becomes the base-bid. The bank publicly invites rival counter-bids with a board-approved minimum mark-up between five per cent and fifteen per cent over that base-bid.

> 55 G: "Swiss Challenge Flow: Base-bid → Public invite (min mark-up 5%–15%) → Highest counter-bid = Challenger"

N056 · If a rival crosses that mark-up, the highest counter-bid becomes the challenger bid, and the first bidder gets a chance to match or beat it. If the bank still refuses to sell to the winner, it must immediately provide the higher of the discount in the challenger bid or the normal asset-class provision.

> 56 N: "Base bidder may match/beat challenger · Refusing to sell → provide higher of challenger discount or normal provision"

N057 · Keep both triggers in one line: one hundred crore across every lender, or an ICA exit at any size.

> 57 C: Hook 3 — "One hundred crore across every lender, or an ICA exit at any size"

N058 · Check that second trigger right now: five consortium banks hold sixty crore rupees combined exposure to a defaulting borrower, and an inter-creditor majority of seventy-five per cent by value and sixty per cent by number votes to sell so all five exit. May they skip the Swiss Challenge?

> 58 B: Check 3 — "Total exposure ₹60 cr (< ₹100 cr) · ICA 75%/60% exit sale · May lenders skip Swiss Challenge?" · H: 5 s

N059 · No — an inter-creditor exit sale approved by seventy-five per cent by value and sixty per cent by number makes the Swiss Challenge mandatory regardless of the one hundred crore threshold.

> 59 G: "No — ICA 75%/60% exit sale ALWAYS requires Swiss Challenge"

## Case Study: Bhogawati Commercial Bank, Solapur

N060 · Let us step out of Kolhapur into Bhogawati Commercial Bank's Solapur branch, where Credit Head Kedar sits with Stressed Assets Officer Suvarna and Accounts Officer Nikhil over a defaulted textile account, Siddheshwar Looms.

> 60 S: Bhogawati Commercial Bank, Solapur branch; Kedar, Suvarna, and Nikhil reviewing Siddheshwar Looms

N061 · Here are the exact figures on their desk. Bhogawati Bank's own loan to Siddheshwar Looms is forty crore rupees gross, carrying twenty crore rupees of specific provision — so net book value is twenty crore rupees. Across all four consortium lenders together, total exposure to Siddheshwar Looms is one hundred thirty crore rupees.

> 61 B: "Siddheshwar Looms · Our Loan: ₹40 cr · Provision: ₹20 cr → NBV: ₹20 cr · All 4 Lenders: ₹130 cr"

N062 · An ARC makes a bilateral base-bid of twenty-eight crore rupees for Bhogawati Bank's loan — twelve crore in cash and sixteen crore in ordinary Security Receipts. Later, a rival bidder raises the offer in auction to thirty crore rupees — twenty-three crore in cash and seven crore in ordinary Security Receipts. Five exam-style questions wait on this desk.

> 62 B: "Bid 1: ₹28 cr (₹12 cr Cash + ₹16 cr SRs) · Bid 2: ₹30 cr (₹23 cr Cash + ₹7 cr SRs)"

N063 · Question one: Bhogawati Bank's own loan is only forty crore rupees, well below one hundred crore. Is the Swiss Challenge auction mandatory here?

> 63 B: Case Q1 — "Our loan ₹40 cr · All 4 lenders ₹130 cr · Swiss Challenge mandatory?" · H: 5 s

N064 · Yes — the one hundred crore trigger counts aggregate exposure of all lenders to the borrower, and one hundred thirty crore crosses one hundred crore.

> 64 G: "A1: Yes — all lenders' aggregate exposure is ₹130 cr (≥ ₹100 cr)"

N065 · Question two: under the first bid of twenty-eight crore rupees — twelve crore cash and sixteen crore ordinary receipts against a twenty crore net book value — how much excess provision can Nikhil reverse to profit?

> 65 B: Case Q2 — "Bid 1: ₹12 cr Cash + ₹16 cr ordinary SRs vs ₹20 cr NBV · Write-back to P&L?" · H: 7 s

N066 · Nil — zero rupees. Even though twenty-eight crore beats twenty crore, cash received is only twelve crore, which is below the twenty crore net book value.

> 66 G: "A2: NIL (₹0) — Cash ₹12 cr ≤ NBV ₹20 cr"

N067 · Question three: under the winning thirty crore bid — twenty-three crore cash and seven crore ordinary receipts against the same twenty crore net book value — how much excess provision can Bhogawati Bank reverse to profit?

> 67 B: Case Q3 — "Bid 2: ₹23 cr Cash + ₹7 cr ordinary SRs vs ₹20 cr NBV · Write-back to P&L?" · H: 10 s

N068 · Three crore rupees. Cash of twenty-three crore exceeds the twenty crore net book value, so key in twenty-three minus twenty equals three crore rupees reversed to profit, while the seven crore in receipts waits for cash redemption.

> 68 G: "A3: ₹3 cr (23 − 20 = 3 · Check: 20 + 3 = 23) · ₹7 cr SRs wait for redemption"

N069 · Question four: suppose the first twenty-eight crore bid — twelve crore cash and sixteen crore receipts — had carried a Government of India guarantee on those receipts. How much excess goes to profit, and how much is deducted from CET One capital?

> 69 B: Case Q4 — "Bid 1 with GoI-guaranteed SRs: ₹28 cr (₹12 cr Cash) vs ₹20 cr NBV · Profit? CET 1 deduction?" · H: 12 s

N070 · Eight crore rupees goes to profit — twenty-eight minus twenty — and zero is deducted from CET One capital, because the twelve crore cash received at transfer already covers the entire eight crore excess, leaving no non-cash excess.

> 70 G: "A4: ₹8 cr to P&L (28 − 20) · CET 1 deduction = ₹0 (₹12 cr cash > ₹8 cr excess)"

N071 · Question five: before signing the final deed, the winning ARC asks Kedar to add a side letter promising that Bhogawati Bank will buy the loan back if recoveries fall short in two years. Can Kedar sign it?

> 71 B: Case Q5 — "ARC asks for a 2-year buyback side letter if recoveries fall short · Allowed?" · H: 5 s

N072 · No — a true sale requires immediate separation of risks and rewards, and the Directions forbid any buyback obligation or recourse for future shortfall.

> 72 G: "A5: No — true sale bars any buyback promise or recourse"

## Recall and Close

N073 · Before we leave Kolhapur, pull four rules straight from memory. When can excess provision on an ARC sale go back to profit? What two strings attach to Government-guaranteed Security Receipts? What are the two triggers for a mandatory Swiss Challenge? And why is loan participation barred for stressed loans?

> 73 M: Blank recall — "1. Excess write-back · 2. GoI-SR strings · 3. Two Swiss Challenge triggers · 4. Why no loan participation" · H: 10 s

N074 · First, cash alone must exceed net book value, and reversal is limited to cash minus net book value. Second, Government-guaranteed receipts allow full excess to profit, with the non-cash part deducted from CET One and barred from dividends.

> 74 G: Recall verified (1 & 2) — Cash > NBV · GoI-SR CET 1 & dividend strings

N075 · Third, Swiss Challenge is mandatory at one hundred crore across all lenders or at any amount for an ICA seventy-five and sixty exit sale. Fourth, stressed loans move by assignment or novation so legal ownership leaves the bank cleanly.

> 75 G: Recall verified (3 & 4) — Swiss Challenge triggers · Clean true-sale exit

N076 · One small task for your desk: write the three lines — shortfall below NBV, nil write-back when cash is below NBV, and cash minus NBV when cash clears it — on a single sticky note.

> 76 N: Desk habit — 3-line ARC accounting summary note

N077 · And carry this question into our next class: when out-of-court restructuring and selling a stressed loan to an ARC both fail, India's unified bankruptcy code takes over — what exactly do insolvency and bankruptcy mean, and what change in control did the code as in force from twenty-six May two thousand twenty-six bring?

> 77 C: Next class homework — "Insolvency vs Bankruptcy · Paradigm shift under IBC (in force from 26 May 2026)"

N078 · Subhash caps his pen and folds the sixty crore offer back inside Panhala Forgings' blue folder, and next time we follow a defaulted account through the doors of the tribunal.

> 78 S: Subhash caps his pen and closes Panhala Forgings' folder at Bhima Bank, Kolhapur · N: End of C28
