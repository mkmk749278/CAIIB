# C09 · "Spotless on Thirty-First March, Cracked by Fifth April: Creative Accounting and Related-Party Transactions" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md (including 23 Dec Pace section) + model_script_B05.md + model_script_A02.md + story_C.md + gemini_ABM_PLAN_C_r1.md §C09 + C_status.md + C1_status.md + gemini_ABM_DEPTH_C_r1.md

- Plan: gemini_ABM_PLAN_C_r1.md §C09 + gemini_ABM_DEPTH_C_r1.md (Ind AS 24 para 11 non-related-party exclusions) + bank.csv C2.14 rows (AS 9, AS 6 merged into AS 10, AS 29). Course order: C08 → C09 → C10.

- Syllabus: C2.14 (Creative Accounting & Window Dressing — year-end cash dressing, premature revenue recognition and channel stuffing under AS 9, capitalising routine expenses and under-providing depreciation under AS 10 / former AS 6, stock overvaluation, evergreening debtors, hiding off-balance-sheet liabilities under AS 29, banker detection checks: Operating Cash Flow vs Net Profit, GST vs P&L sales, physical stock vs book stock, Q4 spikes), C2.15 (Related Party Transactions — Companies Act 2013 s. 2(76), s. 188 and Rule 15 limits, arm's-length and ordinary-course carve-out, ratification and penalties, AS 18 mandatory disclosures, Ind AS 24 para 11 non-related-party exclusions, round-trip / circular trading).

- Facts & Proof: from_gemini_ABM_SCRIPT_C09_r1_part2.md, rows cited as [F1]–[F16], all opened today (23 Dec 2026) in primary statutory / ICAI texts. Sums: all 3 numerical checks verified by two independent methods in Python with basic exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Creative Accounting & Related-Party Transactions (Companies Act, 2013 s. 2(76) & s. 188; Companies (Meetings of Board and its Powers) Rules, 2014 Rule 15 as amended 18 Nov 2019; AS 9, AS 10, AS 18, AS 29; Ind AS 24) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative): Vaishali (Branch Manager), Omkar (new Credit Officer), Faizan (Field Officer). Borrower is NOT Sarang Pumps: a separate Kolhapur unit, Koyna Foundry Private Limited in Gokul Shirgaon industrial area, run by Mr. Deshmukh. Case study near the end uses fresh faces at Bhadravati Bank, Belagavi: Avinash (Credit Officer), Usha (Senior Credit Manager), and borrower Malaprabha Cables Private Limited (promoter Vasant). All names and figures illustrative.

- Confusion points (spoon-fed): (a) Window dressing vs fraud — creative accounting often exploits grey areas in accounting choices while fraud falsifies facts, yet both distort credit risk; (b) Rising net profit while operating cash flow falls — paper profit warning; (c) Related-party deals are NOT illegal — ordinary-course and arm's-length deals skip Section 188 approval but still require AS 18 disclosure; (d) Ind AS 24 para 11 exclusions — one common director, a lender, a trade union, a public utility, or a major customer is NOT automatically a related party.

- Memory hooks (4): (1) "Check fifth April, not just thirty-first March"; (2) "Profit climbs while cash drops means paper on the page"; (3) "Ordinary course plus arm's length skips Section one eighty-eight, never AS eighteen"; (4) "Lender, union, utility, one shared director — not related by themselves".

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, GST, AS, Ind AS, KMP); every short form expanded on first spoken use. Zero spoken digits; amounts in Indian style ("three hundred lakh rupees").

- Note: Part 2 (from_gemini_ABM_SCRIPT_C09_r1_part2.md) accompanies this script with the script_check.py PASS output, verified Facts table with opened URLs and verbatim quotes, bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: 31 March vs 5 April Cash Credit Card · Red-Flag Four-Pair Magnifying Glass · Related-Party Filter (s. 2(76) vs Ind AS 24 Exclusions) · Section 188 & Rule 15 Approval Ladder.

## Warm-up

N001 · At Bhima Bank's Kolhapur branch, Omkar places a neat blue file on Vaishali's desk, smiling because the ratios inside look spotless.

> 1 S: title card "Spotless on Thirty-First March, Cracked by Fifth April" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · This is not Sarang Pumps — it is another Kolhapur borrower, Koyna Foundry Private Limited, run by Mister Deshmukh in the Gokul Shirgaon industrial area.

> 1 S: Kolhapur branch desk · Omkar holding Koyna Foundry Private Limited file across from Vaishali

N003 · Remember the puzzle from our previous class: what if a borrower's ratios look wonderful only because he dressed up his balance sheet or routed paper sales through a sister firm?

> 1 N: "Previous puzzle: What if great ratios come from window dressing or sister-firm paper sales?"

N004 · Today you get the direct answer: polished thirty-first March ratios mean very little until you check the bank statement five days later and test profit against real cash from operations.

> 1 C: "Answer: Test 31 March ratios against 5 April bank statements and Operating Cash Flow"

N005 · Step up beside Omkar's desk in Kolhapur; today we learn how to read past a polished thirty-first March balance sheet.

> 1 C: "Goal: Spot creative accounting red flags · Apply Companies Act s. 2(76) & s. 188 · Check AS 18 & Ind AS 24"

N006 · By the time we wrap up, you will spot the classic balance-sheet dressing tricks from the lender's side, tell who is and who is not a related party under Indian law, and test related-party deals for arm's-length fairness and proper approval.

> 1 M: "Today's path: 1. Window dressing → 2. Profit vs Cash & AS checks → 3. Who is a related party → 4. Section 188 & Round-trip sales"

## Chapter One: The Thirty-First March Illusion

N007 · Omkar opens Koyna Foundry's thirty-first March balance sheet and points out a gleaming current ratio of one point six zero, with net profit up thirty per cent over last year.

> 1 C: "Koyna Foundry (31 March): Current Assets ₹480L · Current Liabilities ₹300L · Current Ratio = 1.60 · Net Profit +30%"

N008 · Vaishali does not even touch the ratio sheet; she simply asks Omkar to pull the cash credit account statement from twenty-eighth March to fifth April.

> 1 S: Vaishali tapping a 10-day Cash Credit statement printout on the desk

N009 · On twenty-ninth March, Mister Deshmukh deposited one hundred lakh rupees of personal funds into the cash credit account, shrinking current liabilities from four hundred lakh rupees down to three hundred lakh rupees.

> 1 B: "29 March: +₹100L promoter cash deposited → CC falls ₹400L → ₹300L"

N010 · Then on second April, two days after the balance sheet date, the company drew that exact hundred lakh rupees right back out to repay the promoter.

> 1 G: "2 April: ₹100L withdrawn back → CC jumps back to ₹400L"

N011 · This habit of making accounts look healthier on the closing date than they truly are is called window dressing, one of the most common forms of creative accounting.

> 1 N: "Window Dressing: temporary year-end moves that polish ratios on 31 March"

N012 · Why do borrowers do it? Because a higher current ratio and lower closing debt help them renew working capital limits or ask the bank for a fresh enhancement.

> 1 C: "Why borrowers dress accounts: Pass ratio covenants · Secure limit renewal or enhancement"

N013 · Let us check the real current ratio on fifth April on a basic calculator, where current assets stay at four hundred eighty lakh rupees and current liabilities return to four hundred lakh rupees.

> 1 C: "Basic calculator check: CA = ₹480L · True CL on 5 April = 300 + 100 = ₹400L"

N014 · Take a moment and divide four hundred eighty by four hundred to find Koyna Foundry's true current ratio on fifth April.

> 1 C: "Compute: 480 ÷ 400 = ?" · H: 10 s

N015 · Four hundred eighty divided by four hundred gives one point two zero, and a quick cross-check confirms one point two zero times four hundred equals four hundred eighty.

> 1 B: "Keys: 480 ÷ 400 = 1.20 · Cross-check: 1.20 × 400 = 480 · Artificial jump: +0.40"

N016 · One quick hundred-lakh deposit for four days artificially lifted the current ratio by zero point four zero without creating a single rupee of real business liquidity.

> 1 G: "31 March: 1.60 (dressed) vs 5 April: 1.20 (real)"

N017 · Omkar frowns and asks Vaishali whether window dressing automatically means the borrower committed criminal fraud on day one.

> 1 S: Omkar asking Vaishali across the desk

N018 · Vaishali shakes her head: creative accounting often stretches grey areas allowed inside accounting rules, whereas fraud means deliberate falsification of facts or forged documents.

> 1 C: "Creative accounting = stretching grey areas · Fraud = deliberate falsification · Both distort credit risk"

N019 · Let us check that distinction right away: does every act of window dressing immediately break criminal law on day one, or can it sit inside accounting grey areas while still misleading the lender?

> 1 N: "Check: Always illegal on day one, or grey areas that still distort credit risk?" · H: 5 s

N020 · It often sits inside accounting grey areas rather than outright forgery, yet for a credit officer both are dangerous because both hide the true repayment risk.

> 1 G: "Correct: Grey areas vs forgery — both distort credit risk for the bank"

## Chapter Two: Reading Past Paper Profit and Hidden Liabilities

N021 · Vaishali now hands Omkar the full profit and loss account, the Goods and Services Tax returns, called GST returns, and Field Officer Faizan's godown visit note.

> 1 M: "Four Banker Red-Flag Pairs: 1. P&L Sales vs GST · 2. Net Profit vs Operating Cash Flow · 3. Book Stock vs Physical Stock · 4. Third-Party vs Related-Party Sales"

N022 · First, Omkar notices that Koyna Foundry's sales jumped sharply in the final two weeks of March, yet its GST filings for the year are far lower than the sales printed in the profit and loss account.

> 1 C: "Trick 1 — Premature Revenue Recognition / Channel Stuffing: billing goods before ownership passes · Red flag: P&L Sales >> GST Returns & Q4 spike"

N023 · Why does that raise an alarm? Under Accounting Standard nine on Revenue Recognition, a seller may book sales revenue only when significant risks and rewards of ownership pass to the buyer and collection is reasonably certain.

> 1 N: "AS 9 (Revenue Recognition): book sale only when risks & rewards pass and collection is reasonably certain"

N024 · Pushing unrequested stock onto dealers in late March just to inflate turnover is called channel stuffing, and those paper bills often return as credit notes in April.

> 1 G: "Channel stuffing: March dispatch spikes → April returns & unpaid debtors"

N025 · Next, Omkar checks the cash flow statement and freezes: net profit climbed thirty per cent, yet cash flow from operating activities dropped into the negative.

> 1 C: "Red Flag #1: Net Profit ↑ while Operating Cash Flow ↓ = paper profit / uncollected debtors"

N026 · Why is that divergence the sharpest warning on any file? Because real sales bring real cash into the bank account, whereas paper sales only pile up unpaid debtors and unsold stock.

> 1 B: "Real sales → Cash in bank · Paper sales → Bloated debtors & stock"

N027 · Let us check that right here: if a borrower's net profit climbs sharply for two straight years while operating cash flow turns negative, what should a credit officer suspect first?

> 1 N: "Check: Net Profit up, Operating Cash Flow negative — what is the first warning?" · H: 5 s

N028 · Suspect aggressive revenue booking or rising uncollectible debtors, because profit on paper is not turning into cash to repay the bank.

> 1 G: "Correct: Aggressive revenue booking / fake or uncollectible debtors"

N029 · Omkar keeps turning pages and spots three more classic balance-sheet tricks that past exams have tested.

> 1 C: "Three More Balance-Sheet Tricks: Capitalising expenses · Under-providing depreciation · Overvaluing stock & hiding liabilities"

N030 · First, Mister Deshmukh booked routine factory repair bills as new machinery under fixed assets, and he quietly stretched the useful life of old furnaces to cut depreciation.

> 1 C: "Trick 2 & 3: Capitalising routine repairs + under-providing depreciation → artificially boosts Profit & Net Worth"

N031 · Under Accounting Standard ten on Property, Plant and Equipment — which absorbed the old Accounting Standard six on Depreciation Accounting when it was withdrawn — routine repairs must hit the profit and loss account immediately, and assets must be depreciated systematically.

> 1 N: "AS 10 (Property, Plant & Equipment; absorbed withdrawn AS 6 Depreciation): routine repairs = expense, not asset"

N032 · Second, Faizan's godown visit report shows dusty, rusted castings sitting in the back corner that are still priced at full fresh cost in the stock statement, inflating both closing stock and profit.

> 1 C: "Trick 4 — Stock Overvaluation: dead/obsolete stock valued at full cost · Red flag: Physical stock audit vs Book stock"

N033 · Third, Koyna Foundry converted overdue nine-month debtors into fresh ninety-day bills — a trick called evergreening of debtors — and left a disputed tax demand completely off the balance sheet.

> 1 C: "Trick 5 & 6: Evergreening overdue debtors into fresh bills · Hiding liabilities off-balance-sheet"

N034 · Under Accounting Standard twenty-nine on Provisions, Contingent Liabilities and Contingent Assets, a probable present obligation that can be reliably estimated must be recognised as a provision, and other possible obligations must be disclosed as contingent liabilities unless the outflow is remote.

> 1 N: "AS 29: Probable present obligation → Provision on BS · Possible obligation (not remote) → Contingent Liability note"

N035 · Let us pause for a quick two-part check on the standards you just met: which Accounting Standard governs revenue recognition, and which one governs provisions and contingent liabilities?

> 1 C: "Two-part check: (1) Revenue Recognition = AS ? · (2) Provisions & Contingent Liabilities = AS ?" · H: 7 s

N036 · Accounting Standard nine governs revenue recognition, and Accounting Standard twenty-nine governs provisions, contingent liabilities and contingent assets.

> 1 G: "Correct: AS 9 (Revenue Recognition) · AS 29 (Provisions, Contingent Liabilities & Contingent Assets)"

## Chapter Three: Who Is a Related Party — and Who Is Not

N037 · Omkar flips to the debtors list and spots something startling: nearly half of Koyna Foundry's unpaid bills sit with a single buyer, Sahyadri Castings Private Limited.

> 1 S: Omkar highlighting Sahyadri Castings Pvt Ltd on the debtors schedule

N038 · A quick company search shows that Mister Deshmukh's brother-in-law is a director and shareholder in Sahyadri Castings, so Omkar asks Vaishali whether that makes Sahyadri Castings a related party under the law.

> 1 N: "Question at the desk: Is a private company where a director's relative is a director a related party?"

N039 · Why does Indian law care so deeply about related parties? Because when the same family or management sits on both sides of a deal, prices can be rigged and bank money can quietly walk out the back door.

> 1 C: "Why the law tracks related parties: Prevent rigged pricing & quiet diversion of bank funds"

N040 · In the Companies Act, two thousand thirteen, Section two sub-section seventy-six defines who is a related party of a company.

> 1 C: "Companies Act, 2013 — Section 2(76) Related Party: Directors, KMP & relatives · Partner firms · Private cos where director/relative is member/director · Public cos (>2% holding) · Holding/Subsidiary/Associate/Fellow Subsidiary"

N041 · On the personal side, it covers a director or key managerial personnel and their relatives, any partnership firm where they are partners, and any private company where a director or his relative is a member or director.

> 1 N: "Key Managerial Personnel (KMP): MD, CEO, Manager, CFO, CS, Whole-time Director"

N042 · On the corporate side, it covers holding, subsidiary, associate and fellow subsidiary companies, while for a public company a director or manager must be a director there and hold, along with relatives, more than two per cent of its paid-up share capital.

> 1 B: "Private company: director/relative is member or director · Public company: director + >2% paid-up share capital with relatives · Associate: ≥20% voting power"

N043 · So Sahyadri Castings, being a private company where Mister Deshmukh's relative is a director, is clearly a related party of Koyna Foundry under Section two sub-section seventy-six.

> 1 G: "Sahyadri Castings Pvt Ltd = Related Party under s. 2(76)(iv)"

N044 · Now Omkar asks a classic beginner question: Bhima Bank lends money to Koyna Foundry, and Koyna Foundry also shares one independent director with another Kolhapur workshop — does that make Bhima Bank or that other workshop a related party?

> 1 S: Omkar pointing to Bhima Bank's name and an independent director's name on the file

N045 · Vaishali smiles and opens Indian Accounting Standard twenty-four, called Ind AS twenty-four, on Related Party Disclosures, alongside Accounting Standard eighteen.

> 1 C: "Ind AS 24 (Para 11) & AS 18 (Para 4) — NOT Related Parties by themselves: 1. Two entities sharing only one common director · 2. Co-venturers sharing joint control · 3. Providers of finance (lenders) · 4. Trade unions · 5. Public utilities · 6. Single major customer/supplier (economic dependence alone)"

N046 · Ind AS twenty-four states plainly that certain everyday relationships are not related parties simply by virtue of normal dealings, even if they hold strong influence over the business.

> 1 N: "Hook: Lender, union, utility, one shared director — not related by themselves"

N047 · Specifically, two companies are not related parties merely because they share one common director, and two co-venturers are not related merely because they share joint control of a joint venture.

> 1 B: "Not related: One common director alone · Two co-venturers alone"

N048 · Likewise, a provider of finance such as a lending bank, a trade union, a public utility like an electricity board, or a single big customer or supplier is not a related party merely because of normal dealings or economic dependence.

> 1 G: "Not related: Lenders · Trade unions · Public utilities · Major customer/supplier (normal dealings)"

N049 · Let us check both of those traps right now: first, are two companies automatically related parties under Ind AS twenty-four simply because they share one common director?

> 1 C: "Check 1: Two companies share only one common director — automatically related under Ind AS 24?" · H: 5 s

N050 · No — Ind AS twenty-four explicitly excludes two entities that merely have a director or key manager in common.

> 1 G: "Correct: NOT related merely because of one common director (Ind AS 24 para 11(a))"

N051 · Second check: does Bhima Bank automatically become a related party of Koyna Foundry simply because it provides working capital finance?

> 1 C: "Check 2: Is a lending bank automatically a related party under Ind AS 24?" · H: 5 s

N052 · No — providers of finance in the course of their normal lending dealings are explicitly excluded under Ind AS twenty-four and Accounting Standard eighteen.

> 1 G: "Correct: Providers of finance are NOT related parties in normal dealings"

## Chapter Four: Section One Eighty-Eight, Disclosures, and Round-Trip Sales

N053 · Now Omkar is worried: since Sahyadri Castings is a related party, does that mean every sale Koyna Foundry made to Sahyadri Castings is illegal?

> 1 S: Omkar looking alarmed at the Sahyadri Castings ledger

N054 · Careful here — this is one of the commonest exam misconceptions. A transaction with a related party is not illegal.

> 1 C: "Key Rule: Related-party deals are NOT illegal — they must be fair (arm's length) and disclosed"

N055 · Under Section one hundred eighty-eight of the Companies Act, two thousand thirteen, seven categories of related-party contracts — covering goods, property, leasing, services and special appointments shown in the list — require Board of Directors approval by resolution at a Board meeting.

> 1 N: "Companies Act s. 188(1): Board resolution needed for 7 RPT categories (goods, property, leasing, services, agent, office of profit, underwriting)"

N056 · However, the law gives a vital carve-out: Section one hundred eighty-eight approval is not required if the transaction is both in the ordinary course of business and on an arm's-length basis.

> 1 C: "Carve-out (4th Proviso to s. 188(1)): Ordinary course of business + Arm's length = No s. 188 approval needed"

N057 · What does arm's-length mean in plain English? It means the deal is priced and conducted between two related parties exactly as if they were complete strangers, with no conflict of interest.

> 1 N: "Arm's-length transaction: conducted as if the two parties were unrelated (no conflict of interest)"

N058 · What if a deal is not at arm's length or not in the ordinary course of business, and its value crosses the limits set by the rules under Section one hundred eighty-eight?

> 1 C: "Rule 15(3) Shareholder Approval Limits (Ordinary Resolution; preceding audited year): Goods/Services/Leasing ≥10% of Turnover · Property ≥10% of Net Worth · Office of profit >₹2.5L/month · Underwriting >1% of Net Worth"

N059 · Then the company must also take prior approval of the shareholders by an ordinary resolution, and any shareholder who is a related party is barred from voting on that resolution unless ninety per cent or more of the members are relatives of promoters or related parties.

> 1 B: "Above Rule 15 limits: Prior Shareholders' Ordinary Resolution · Interested related-party member cannot vote"

N060 · The key limits to remember are ten per cent or more of turnover for goods, leasing or services, ten per cent or more of net worth for buying or selling property, and monthly pay exceeding two and a half lakh rupees for appointing a related party to an office or place of profit.

> 1 C: "Key Limits: Goods/Leasing/Services ≥10% Turnover · Property ≥10% Net Worth · Office of Profit >₹2.5L/month · Underwriting >1% Net Worth"

N061 · Omkar asks Vaishali what happens if a director skips Board or shareholder approval altogether.

> 1 S: Omkar asking Vaishali about consequences of skipping approval

N062 · Vaishali explains that the contract becomes voidable unless ratified within three months, and the defaulting director or employee faces a statutory penalty of twenty-five lakh rupees in a listed company or five lakh rupees in any other company.

> 1 N: "s. 188(3) & (5): Ratify within 3 months or voidable · Penalty: ₹25L (listed company) / ₹5L (any other company)"

N063 · Let us test the ten per cent turnover limit on Koyna Foundry with our basic calculator. Koyna Foundry's audited turnover last year was three thousand lakh rupees, and it sold castings to Sahyadri Castings below market price — so not at arm's length — for three hundred sixty lakh rupees.

> 1 C: "Koyna Foundry sum: Preceding audited turnover = ₹3,000L · Non-arm's-length sale of goods = ₹360L · Limit = 10% of turnover"

N064 · Take a moment to calculate ten per cent of three thousand lakh rupees, and decide whether Koyna Foundry needed prior shareholders' approval for that three hundred sixty lakh rupee sale.

> 1 C: "Compute 10% of ₹3,000L and decide: Shareholders' approval needed?" · H: 10 s

N065 · Three thousand times ten per cent equals three hundred lakh rupees, confirmed by three thousand divided by ten equals three hundred; since three hundred sixty lakh rupees is sixty lakh rupees above the three hundred lakh rupee limit, Koyna Foundry needed a prior ordinary resolution from its shareholders.

> 1 B: "Keys: 3000 × 10 % = 300L (check: 3000 ÷ 10 = 300L) · ₹360L ≥ ₹300L (12% of turnover) → Prior Shareholders' Ordinary Resolution required"

N066 · Now here is the subtle point every credit officer must remember: even when a related-party deal is in the ordinary course of business and at arm's length, so it skips Section one hundred eighty-eight approval, it still cannot be hidden.

> 1 G: "Hook: Ordinary course + arm's length skips s. 188, NEVER AS 18 / Ind AS 24 disclosure"

N067 · Under Accounting Standard eighteen on Related Party Disclosures, wherever control exists — such as between a holding company and its subsidiary — the company must disclose the party's name and relationship even if zero transactions happened during the year.

> 1 N: "AS 18 (Para 21): Where control exists, disclose name & relationship even with ZERO transactions"

N068 · And whenever transactions do take place, the company must disclose the party's name, relationship, nature and volume of transactions, and year-end outstanding balances and doubtful debt provisions — with any single deal above ten per cent of that transaction type disclosed separately as material.

> 1 C: "AS 18 (Para 23 & 27): Disclose name, relationship, nature, volume, year-end balances & provisions · Single RPT >10% of same type = material (disclose separately)"

N069 · Let us check that rule right now: if a borrower sells goods to a sister concern in the ordinary course of business and at true market price, can the borrower leave that transaction out of its Accounting Standard eighteen disclosures?

> 1 C: "Check: Ordinary course + arm's length — can the borrower skip AS 18 disclosure?" · H: 5 s

N070 · No — arm's-length and ordinary-course status only exempts the deal from Section one hundred eighty-eight Board and shareholder consent, never from Accounting Standard eighteen disclosure in the financial statements.

> 1 G: "Correct: AS 18 disclosure is still mandatory even for arm's-length deals"

N071 · Finally, Faizan walks back in from the field with the clincher: Sahyadri Castings has no factory of its own, and Koyna Foundry's three hundred sixty lakh rupee sale to Sahyadri Castings was matched by a nearly identical purchase of scrap iron from a third firm linked to the same family, with no trucks ever leaving the gate.

> 1 S: Faizan placing gate-register photos beside the purchase and sale invoices

N072 · That pattern is called round-trip sales, or circular trading: goods or paper invoices travel in a closed loop between related or friendly entities with no genuine economic sale.

> 1 C: "Round-Trip Sales / Circular Trading: paper invoices loop through related entities with no real movement of goods"

N073 · Why do troubled borrowers stage round-trip sales? To artificially inflate reported turnover and receivables so the bank grants a higher cash credit limit or releases drawing power against fake debtors.

> 1 G: "Banker action on Koyna Foundry: Decline enhancement · Commission forensic/stock audit · Flag circular trading"

N074 · Vaishali closes Koyna Foundry's file: the thirty-first March balance sheet looked like a star borrower, yet five days of bank statements, GST matching, Faizan's stock visit and a related-party check exposed the entire illusion.

> 1 S: Vaishali marking "Enhancement Declined — Red Flags Noted" on Koyna Foundry's cover

## Chapter Five: Five-Question Exam Case Study

N075 · Let us move to a fresh credit desk — Bhadravati Bank in Belagavi — where Credit Officer Avinash and Senior Manager Usha are reviewing the annual renewal file of Malaprabha Cables Private Limited, promoted by Mister Vasant.

> 1 S: Bhadravati Bank, Belagavi · Avinash & Usha reviewing Malaprabha Cables Pvt Ltd

N076 · Keep these four facts in mind as we work through five exam-style questions: first, Malaprabha's profit and loss account reports net sales of four thousand lakh rupees, while its annual GST filings show only three thousand lakh rupees.

> 1 C: "Malaprabha Cables (Belagavi) · Fact 1: P&L Sales = ₹4,000L · GST Filings = ₹3,000L"

N077 · Second, the company parked one hundred eighty lakh rupees of routine machine repair bills inside fixed assets.

> 1 C: "Fact 2: ₹180L routine machine repair bills parked inside Fixed Assets"

N078 · Third, against its audited turnover of four thousand lakh rupees, Malaprabha signed a non-arm's-length logistics service contract worth four hundred eighty lakh rupees with a firm where Mister Vasant's wife is a partner.

> 1 C: "Fact 3: Non-arm's-length service contract = ₹480L with spouse's firm (Turnover = ₹4,000L)"

N079 · Fourth, Malaprabha sold five hundred lakh rupees of finished cables to a sister concern and bought five hundred lakh rupees of copper back through a friendly dealer with no factory movement, while its local electricity utility supplies all its power and has an overdue bill.

> 1 C: "Fact 4: ₹500L closed-loop cable/copper invoices (no goods moved) · Local electricity utility has overdue bill"

N080 · Question one, using your basic calculator: with reported profit and loss sales of four thousand lakh rupees and GST filings of three thousand lakh rupees, what percentage of Malaprabha's reported sales is missing from its GST returns?

> 1 C: "Case Q1: P&L Sales ₹4,000L vs GST ₹3,000L — percentage gap?" · H: 10 s

N081 · Subtract three thousand from four thousand to get a gap of one thousand lakh rupees, then divide one thousand by four thousand and multiply by one hundred to get twenty-five per cent; checking back, twenty-five per cent of four thousand is one thousand.

> 1 B: "Keys: 4000 − 3000 = 1000 · 1000 ÷ 4000 × 100 = 25% · Check: 4000 × 25 % = 1000"

N082 · The near miss is dividing one thousand by three thousand to get thirty-three point three three per cent, which uses GST filings as the base instead of reported profit and loss sales.

> 1 G: "Watch the base: % of reported P&L sales uses ₹4,000L, not ₹3,000L"

N083 · Question two: when Malaprabha parks one hundred eighty lakh rupees of routine machine repair bills inside fixed assets, what is this creative accounting trick called, and how does it distort both profit and net worth?

> 1 C: "Case Q2: Parking ₹180L routine repairs in Fixed Assets — name the trick & its effect" · H: 7 s

N084 · It is called capitalising routine revenue expenses as fixed assets, and it artificially inflates both current-year net profit and net worth by keeping expenses out of the profit and loss account.

> 1 G: "Answer: Capitalising routine expenses → inflates Profit & Net Worth (violates AS 10)"

N085 · Do not mix it up with under-providing depreciation, which keeps a genuine fixed asset on the balance sheet but writes off too little of its cost each year.

> 1 N: "Distinction: Capitalising expenses turns a repair into an asset · Under-depreciation shrinks write-off on a real asset"

N086 · Question three: Malaprabha signed a non-arm's-length service contract of four hundred eighty lakh rupees with Mister Vasant's wife's firm against audited turnover of four thousand lakh rupees — under Section one hundred eighty-eight and its rules, what approval is needed beyond the Board, and who is barred from voting?

> 1 C: "Case Q3: ₹480L non-arm's-length services vs ₹4,000L turnover — what approval & who cannot vote?" · H: 10 s

N087 · Ten per cent of four thousand lakh rupees is four hundred lakh rupees, and four hundred eighty lakh rupees is twelve per cent of turnover, crossing the ten per cent limit for services; so prior shareholders' approval by an ordinary resolution is required, and any related-party shareholder is barred from voting.

> 1 B: "Keys: 4000 × 10 % = 400L · ₹480L ≥ ₹400L (12%) → Prior Shareholders' Ordinary Resolution · Related-party members barred from voting"

N088 · Many officers pick a special resolution out of old habit, forgetting that the law was amended to require an ordinary resolution for related-party contracts above the rule thresholds.

> 1 G: "Careful: Ordinary resolution (not special resolution) under amended s. 188(1)"

N089 · Question four: Malaprabha books five hundred lakh rupees of cable sales to a sister concern and buys back five hundred lakh rupees of copper through a friendly dealer with no movement of goods — what is this pattern called, and why is it a major red flag for Usha?

> 1 C: "Case Q4: ₹500L closed-loop invoices with no factory movement — name & lender risk?" · H: 7 s

N090 · It is called round-trip sales or circular trading, and it is a severe red flag because it fabricates turnover and debtors to extract higher working capital limits without real business cash flow.

> 1 G: "Answer: Round-trip sales / circular trading → inflates turnover & drawing power without real cash"

N091 · Do not confuse it with channel stuffing, where genuine goods are actually shipped to independent dealers late in March and may come back as sales returns later.

> 1 N: "Distinction: Channel stuffing ships real goods early · Circular trading loops paper invoices with no real sale"

N092 · Question five: Malaprabha's local electricity utility supplies one hundred per cent of its factory power and has an overdue bill — does that make the public utility a related party under Ind AS twenty-four?

> 1 C: "Case Q5: Sole electricity utility with overdue bill — related party under Ind AS 24?" · H: 5 s

N093 · No — Ind AS twenty-four explicitly states that public utilities, in the course of their normal dealings with an entity, are not related parties even if the business depends completely on them.

> 1 G: "Answer: NOT a related party — public utilities excluded under Ind AS 24 para 11(c)(iii)"

N094 · Avoid falling for the economic-dependence trap: supplying one hundred per cent of a factory's power creates operational dependence, not related-party control or significant influence.

> 1 N: "Operational dependence ≠ Related-party control"

## Chapter Six: Past-Exam Style Rapid Round

N095 · Let us run six quick exam-style questions on rules we have not tested yet.

> 1 C: "Rapid Exam Round — 6 Fresh Questions"

N096 · First — this has come up in past exams: before it was withdrawn and merged into Accounting Standard ten on Property, Plant and Equipment, what did Accounting Standard six deal with?

> 1 C: "Q1: What did former AS 6 (now merged into AS 10) deal with?" · H: 5 s

N097 · Accounting Standard six dealt with Depreciation Accounting, which is now housed inside Accounting Standard ten.

> 1 G: "Answer: Depreciation Accounting (merged into AS 10 in 2016)"

N098 · Second: under Accounting Standard eighteen, if a holding company controls a subsidiary, must it disclose the name and nature of that relationship even when zero transactions took place during the year?

> 1 C: "Q2: Control relationship with zero transactions during the year — disclose under AS 18?" · H: 5 s

N099 · Yes — wherever control exists, Accounting Standard eighteen requires disclosure of the related party's name and the nature of the relationship regardless of whether any transaction occurred.

> 1 G: "Answer: Yes — mandatory whenever control exists (AS 18 para 21)"

N100 · Third: under Section one hundred eighty-eight and its rules, appointing a related party to an office or place of profit requires prior shareholders' approval when monthly remuneration exceeds what rupee amount?

> 1 C: "Q3: Office or place of profit — monthly remuneration threshold for shareholder approval?" · H: 5 s

N101 · Two and a half lakh rupees per month — any monthly remuneration exceeding two lakh fifty thousand rupees triggers prior shareholders' ordinary resolution.

> 1 G: "Answer: Exceeding ₹2.5 lakh per month (Rule 15(3)(b))"

N102 · Fourth: if a director enters into a covered related-party contract without Board or shareholder consent, within how many months must it be ratified before it becomes voidable at the option of the Board or shareholders?

> 1 C: "Q4: Unapproved s. 188 contract — ratification window before it becomes voidable?" · H: 5 s

N103 · Within three months from the date the contract or arrangement was entered into.

> 1 G: "Answer: Within 3 months (Companies Act s. 188(3))"

N104 · Fifth: under Section one hundred eighty-eight sub-section five, what is the statutory monetary penalty on a defaulting director or employee in a listed company, and what is it in an unlisted company?

> 1 C: "Q5: Statutory penalty under s. 188(5) — (a) Listed company · (b) Any other company" · H: 7 s

N105 · Twenty-five lakh rupees in a listed company, and five lakh rupees in any other company.

> 1 G: "Answer: ₹25 lakh (listed company) · ₹5 lakh (any other company)"

N106 · Sixth: a single large retailer buys eighty per cent of a manufacturer's output every year — under Accounting Standard eighteen and Ind AS twenty-four, does that high volume alone make the retailer a related party?

> 1 C: "Q6: Single customer buys 80% of output — related party by economic dependence alone?" · H: 5 s

N107 · No — both Accounting Standard eighteen and Ind AS twenty-four explicitly exclude a single customer, supplier, franchisor, distributor or general agent when the link is merely economic dependence.

> 1 G: "Answer: No — economic dependence alone does not create a related party"

## Closing Recall and Next Step

N108 · Before we close Koyna Foundry's file, pause and name four things from memory: the one cash-flow warning that exposes paper profit, the two conditions that exempt a related-party deal from Section one hundred eighty-eight approval, and one party explicitly excluded under Ind AS twenty-four.

> 1 C: "Recall from memory: 1. Profit vs Cash warning · 2–3. Two s. 188 carve-out conditions · 4. One Ind AS 24 exclusion" · H: 8 s

N109 · Net profit rising while operating cash flow falls warns of paper profit; ordinary course of business plus arm's-length pricing exempts a deal from Section one hundred eighty-eight consent though never from Accounting Standard eighteen disclosure; and a shared director, lender, trade union, public utility or single major customer is not automatically a related party.

> 1 G: "Recap: Profit↑/OCF↓ · Ordinary course + Arm's length (still disclose under AS 18) · Lender/Union/Utility/1 common director excluded"

N110 · The next time you pick up a renewal file at your branch, pull the bank statement for the first five days of April before you celebrate a clean thirty-first March ratio.

> 1 N: "Desk habit: Check 28 March to 5 April cash credit movement before trusting 31 March ratios"

N111 · Now that you can trust the numbers on a borrower's balance sheet, here is the question we carry into our next class: how does money flow day to day through raw material, production, stock and debtors?

> 1 C: "Next class puzzle: How does money flow day-to-day through raw material, production, stock, and debtors?"

N112 · Keep that fifth-of-April habit in your pocket, and I will meet you back in Kolhapur when raw material starts moving through the shop floor.

> 1 S: Kolhapur branch desk · Koyna Foundry file closed; fresh working-capital folder opening
