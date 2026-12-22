# C12 · "Software Firms, the Loan System, and Other Working Capital Questions" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 draft (23 Dec 2026)** · built on ABM_SCRIPT_RULES.md (including Pace rules), story_C.md, C_status.md, gemini_ABM_PLAN_C_r1_part2.md §C12, and gemini_ABM_DEPTH_C_r1.md.

- Plan: gemini_ABM_PLAN_C_r1_part2.md §C12 + C_status.md (status wins over plan: Loan System under RBI Master Direction 13153 para 92, ₹150 crore / ≥60% / ≥7 days, export credit and inland bills excluded first; Commercial Paper under RBI Master Direction 12592; CCF under RBI Capital Adequacy Directions 2025). Course order: C11 → C12 → C13.

- Syllabus: C3.5 (Working Capital Finance to Information Technology and Software Industry), C3.10 (Loan System for Delivery of Bank Credit, Undrawn CC Credit Conversion Factor, Commercial Paper, and Other Working Capital Issues).

- Facts & Proof: from_gemini_ABM_SCRIPT_C12_r1_part2.md follows as Part 2 (rows cited as [F1]–[F12], script_check.py PASS output, full bank.csv C3.5 & C3.10 coverage, every sum worked twice, and blind-listening pass).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Software Finance, RBI Loan System & Commercial Paper (RBI Credit Risk Management Directions 2025 updated Oct 2026 · RBI CP & NCD Directions 2024 · RBI Capital Adequacy Directions 2025) · May / June 2027".

- Greeting / goodbye: fresh, not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative): Vaishali (Branch Manager, "she"), Omkar (credit officer, "he"), Faizan (field officer, "he"). Two borrowers in this lesson: Panchganga SoftTech Private Limited (software exporter, director Prasad, zero factory stock) and Koyna Heavy Engineering Limited (large corporate borrower with ₹250 crore aggregate fund-based working capital limits). Sarang Pumps Private Limited is mentioned only once in passing as a small ₹20 crore sales company to show why the ₹150 crore rule does not touch it. Practice case near the end uses a fresh bank, town, and people not in greetings.md: Indrayani Commercial Bank, Solapur branch — Aarti (credit officer), Milind (branch manager), and Vidyut Cables Limited.

- Confusion points (spoon-fed): (a) A software firm with zero physical stock still has a real working capital gap (salaries paid monthly, overseas invoices collected later) and is assessed via 20% of projected turnover up to ₹2 crore or the monthly cash budget above ₹2 crore, not raw-material stock lending; (b) RBI's 60% loan component rule applies only to borrowers with aggregate fund-based WC limits of ₹150 crore and above (not every borrower, and not the old ₹10 crore / 80% rule); (c) Export credit and inland bills limits are carved out FIRST before applying the 60% floor; (d) Under RBI's 2025 Directions, the 60/40 split is maintained at the individual bank level even in a consortium; (e) Undrawn CC/OD for ₹150 crore+ borrowers attracts a 20% CCF even if unconditionally cancellable; (f) Commercial Paper in India runs from 7 days to 1 year (not the US 270-day ceiling), minimum ₹5 lakh and multiples of ₹5 lakh, minimum rating A3.

- Memory hooks (3, original to this lesson): (1) "No stock in the godown, still salaries every month" (software working capital); (2) "Exclude export and inland bills first, then sixty loan, forty cash credit" (RBI Loan System); (3) "Seven days to one year, five lakh steps, A three floor" (Commercial Paper).

- Holds: quick checks 5 s; two-item checks 7 s; learner sums 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (IT, RBI, WCDL, WCL, CC, OD, CCF, CP, IPA, SEBI, ECGC, TReDS); every short form expanded on first spoken use. Zero digits in spoken lines; Indian amount order ("five lakh rupees", "one hundred fifty crore rupees").

- Not in this video: detailed bills discounting, Letters of Credit, and TReDS mechanics (next class); composite loans for MSEs and collateral-free MSME schemes (MSME credit lesson); drawing power stock statements and security charges (earlier / security lessons).

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Asset-Light Software Card (Salaries vs Receivables) · Split Bar (Eligible WC → ≥60% WCL + ≤40% CC after carving out Export & Inland Bills) · Undrawn CC 20% CCF Box · Commercial Paper 3-Rule Strip.

## Warm-up

N001 · At ten in the morning inside Bhima Bank's Kolhapur branch, field officer Faizan drops a blank stock inspection sheet onto Omkar's desk. He has just come back from visiting a software exporter called Panchganga SoftTech Private Limited, and he found no raw material, no warehouse, and no finished goods — only thirty engineers, rows of laptops, and unpaid overseas invoices.

> 0 C: edition card "CAIIB ABM · Software Finance, Loan System & Commercial Paper · May / June 2027" · 1 S: Bhima Bank Kolhapur desk; Faizan placing blank stock sheet before Omkar, Vaishali watching

N002 · Omkar looks at the empty sheet and asks Branch Manager Vaishali how a bank can possibly give working capital when there is nothing to count in a godown. Step right into Kolhapur beside them, and welcome to our class on software finance, the Reserve Bank of India's Loan System, and other working capital rules.

> 1 N: title bar "Software Finance, Loan System & Commercial Paper" · goal line "Assess asset-light IT firms, split large limits under RBI's Loan System, and check Commercial Paper rules"

N003 · That blank sheet answers last time's question on how banks finance a software company with zero factory stock. Even without stock, a firm pays monthly salaries while clients pay invoices later, so banks assess it through the monthly cash budget or projected turnover.

> 1 C: C11 homework answer "Zero stock ≠ zero WC · Assess via Cash Budget or Projected Turnover"

N004 · By the end of this class, you will be able to appraise an asset-light software firm, compute the mandatory loan share for a large corporate borrower, and check the core rules on undrawn cash credit and Commercial Paper.

> 1 N: "3 outcomes: Software WC · RBI 60% Loan System · CCF & Commercial Paper"

## Financing a Software Firm

N005 · Stay at Omkar's desk with Panchganga SoftTech. Why did the usual stock-based working capital sheet come back blank? Because in a software business, the main input is not steel or cotton sitting in a shed — it is skilled engineers whose salaries leave the bank account on the first of every month.

> 1 S: Asset-Light Software Card; left "Monthly salaries out" · right "Overseas invoices in 60–90 days"

N006 · Prasad, the founder of Panchganga SoftTech, explains to Vaishali that his clients in Europe pay sixty to ninety days after each software milestone is delivered. Even without a single box of inventory, his company faces a real cash gap between paying salaries today and collecting foreign invoices two months later.

> 1 N: "No stock in the godown, still salaries every month"

N007 · Omkar asks Vaishali how the bank should fix the working capital limit when there are no stock norms to plug into a formula. Vaishali tells him that the Reserve Bank of India framed flexible working capital guidelines for the Information Technology and software industry, and banks can also adapt them under their own Board policy.

> 1 S: Vaishali and Omkar reviewing Panchganga SoftTech proposal

N008 · Because small software units cannot easily maintain complex monthly forecasts, the Reserve Bank framework uses a simple turnover yardstick for smaller limits. For software borrowers with working capital limits up to two crore rupees, the bank may assess the limit at twenty per cent of projected annual turnover.

> 1 C: "IT / Software WC ≤ ₹2 crore → 20% of projected annual turnover" [F1]

N009 · Let us try that on Panchganga SoftTech first. Suppose Prasad projects annual turnover of eight crore rupees and asks for a working capital limit under two crore rupees. On a basic calculator, press eight, multiply by twenty, then press the per cent key, and you get one point six zero crore rupees, or one hundred sixty lakh rupees.

> 1 B: "8 × 20 % = 1.60 crore (₹160 lakh) · Check: 800 ÷ 5 = 160 lakh"

N010 · Check it a second way in lakhs: twenty per cent is one-fifth, so divide eight hundred lakh by five, and you again land on one hundred sixty lakh rupees. The promoter still brings a reasonable margin, and the bank may take a charge on receivables and any available collateral.

> 1 N: "Promoter margin + charge on receivables / available collateral" [F1]

N011 · Now what if the software company grows bigger and asks for a working capital limit above two crore rupees? A flat twenty per cent of sales can hide sharp month-by-month swings when big project payments arrive late. So above two crore rupees, banks assess working capital through the monthly cash budget method.

> 1 C: "IT / Software WC > ₹2 crore → Monthly Cash Budget Method" [F1]

N012 · Under the monthly cash budget method, the borrower maps expected monthly inflows from client milestones against monthly outflows like salaries, cloud servers, and rent. The bank funds the peak monthly cash deficit and monitors the account through quarterly cash-flow statements.

> 1 N: "Cash Budget: monthly inflows vs outflows · quarterly cash-flow tracking" [F1]

N013 · Faizan raises a practical field concern before they close Prasad's file: if there is no factory stock to inspect, what risks can hurt a software borrower? Vaishali points to three everyday risks in software lending: high staff attrition when key engineers leave mid-project, client concentration on one or two foreign buyers, and milestone or intellectual property disputes that delay invoices.

> 1 C: "Software risks: Staff attrition · Client concentration · Milestone & IP disputes"

N014 · For export receivables from overseas clients, Vaishali adds that the bank can also protect itself with cover from the Export Credit Guarantee Corporation, ECGC for short, and offer concessional export credit rates where eligible.

> 1 N: "Export receivables → ECGC cover + concessional export credit rates" [F1]

N015 · This topic has come up in past exams, so let us pause for a quick check at Omkar's desk. A software exporter with zero physical inventory needs a working capital limit of three crore rupees. Omkar suggests assessing it by taking twenty per cent of projected turnover. Which assessment method fits better above two crore rupees?

> 1 N: "Check: Software exporter, ₹3 crore WC limit → Turnover or Monthly Cash Budget?" · H: 5 s

N016 · The monthly cash budget method. Up to two crore rupees, banks may use twenty per cent of projected turnover, but above two crore rupees, the monthly cash budget tracks the actual gap between monthly salaries and project collections.

> 1 N: "Answer: Monthly Cash Budget Method (limit > ₹2 crore) ✓" [F1]

## The Loan System for Delivery of Bank Credit

N017 · Just as Omkar closes Prasad's file, a much thicker folder lands on Vaishali's desk from the corporate banking team. It belongs to Koyna Heavy Engineering Limited, a large industrial group with aggregate fund-based working capital limits of two hundred fifty crore rupees across the banking system.

> 1 S: Vaishali placing Koyna Heavy Engineering ₹250 crore folder on desk; Omkar surprised

N018 · Koyna's finance director has written a polite email asking to keep the entire limit in a flexible Cash Credit account, CC for short, so he can draw and repay any amount on any morning. Omkar thinks that sounds convenient for a good corporate client, and asks why the bank cannot simply say yes.

> 1 S: Koyna request "Keep 100% in flexible Cash Credit"

N019 · Vaishali explains the reason before she quotes a single number. When a very large borrower keeps its entire limit in Cash Credit, it can pull out fifty or one hundred crore rupees in a single afternoon without warning. That sudden, unpredictable drawal hurts the bank's liquidity planning and weakens credit discipline at the borrower's end.

> 1 N: "Why Loan System exists: stops sudden huge CC drawals · improves bank liquidity & borrower discipline" [F2]

N020 · To fix that problem, the Reserve Bank of India enforces the Loan System for Delivery of Bank Credit under the Reserve Bank of India Commercial Banks Credit Risk Management Directions, two thousand twenty-five, updated in October two thousand twenty-six. Let us call these the Credit Risk Directions for short.

> 1 C: "RBI Credit Risk Management Directions, 2025 (updated Oct 2026)" [F2]

N021 · Here is the threshold rule, and this has come up in past exams many times. The Loan System applies to borrowers having an aggregate fund-based working capital limit of one hundred fifty crore rupees and above from the banking system, excluding intra-day credit facilities.

> 1 C: "Threshold: Aggregate fund-based WC ≥ ₹150 crore from banking system" [F2]

N022 · Careful here on one very common exam trap. This rule is not for every borrower in the branch. A small company like Sarang Pumps with twenty crore rupees in sales is completely outside it, and the old textbook threshold of ten crore rupees with an eighty per cent loan share is outdated.

> 1 C: "Trap: Not for every borrower · Old ₹10 cr / 80% rule is outdated" [F2]

N023 · Now here is the split required for borrowers at or above one hundred fifty crore rupees. At least sixty per cent of the sanctioned fund-based working capital limit, including ad-hoc limits and temporary overdrafts, must be drawn as a loan component called Working Capital Loan, WCL for short, also commonly known as a Working Capital Demand Loan, WCDL for short.

> 1 G: Split Bar "≥ 60% Loan Component (WCL / WCDL) · ≤ 40% Cash Credit / OD" [F2]

N024 · Only the remaining portion, at most forty per cent, may be used as a Cash Credit or Overdraft facility. Drawings up to that sixty per cent floor must come only from the loan component, never from Cash Credit.

> 1 N: "First 60% drawn only as WCL · excess up to 40% as CC / OD" [F2]

N025 · Omkar starts multiplying Koyna's two hundred fifty crore rupees straight by sixty per cent, and Vaishali gently stops his hand. Why? Because before you split the limit into sixty and forty, the Credit Risk Directions require you to carve out two specific trade limits first.

> 1 S: Vaishali stopping Omkar's calculator; "Exclude first, then split"

N026 · You must exclude export credit limits, both pre-shipment and post-shipment, and you must exclude bills limits for inland sales. Only the balance working capital limit left after those two exclusions is split into at least sixty per cent loan component and at most forty per cent Cash Credit.

> 1 C: "Carve out FIRST: (1) Export credit (pre & post-shipment) · (2) Inland sales bills limit" [F2]

N027 · Keep one short line in your pocket for this whole chapter: exclude export and inland bills first, then sixty loan, forty cash credit.

> 1 N: "Hook: Exclude export & inland bills first → 60% loan, 40% CC"

N028 · Before we touch the calculator, let us check two quick rules from the Credit Risk Directions. First, the tenor of the loan component cannot be less than seven days.

> 1 C: "Loan component tenor: minimum 7 days" [F4]

N029 · Banks may still split that loan component into tranches of different maturities, and allow repayment in instalments, bullet repayment, or rollover under standard asset-classification norms.

> 1 N: "Split maturities · instalments, bullet repayment, or rollover under IRAC norms" [F4]

N030 · Second, what if a large borrower banks with a consortium of four or five banks? Under the current Credit Risk Directions, the sixty-forty bifurcation must be maintained at the individual bank level in all cases, including consortium lending.

> 1 C: "Consortium & MBA: 60/40 split maintained at INDIVIDUAL bank level in all cases" [F3]

N031 · A few special exposures stay outside this minimum loan component rule altogether, and you can see the short list on the board: intra-day credit facilities, the Food Credit Consortium, Central Counterparties, and credit facilities given by overseas branches of the bank.

> 1 C: "Exempt from 60% WCL rule: Intra-day credit · Food Credit Consortium · Central Counterparties · Overseas branches" [F2]

N032 · Now let us work Koyna Heavy Engineering's exact sum together at Vaishali's desk. Koyna's total fund-based working capital limit is two hundred fifty crore rupees, which includes thirty crore rupees of export credit and twenty crore rupees of inland bills limit.

> 1 B: "Koyna Heavy Engineering: Total FB WC = ₹250 cr · Export = ₹30 cr · Inland bills = ₹20 cr"

N033 · Step one: subtract the two excluded limits first. On a basic calculator, press two hundred fifty, minus thirty, minus twenty, equals, and you get two hundred crore rupees as the eligible working capital limit.

> 1 B: "Step 1: 250 − 30 − 20 = ₹200 crore (eligible base)"

N034 · Step two: find the sixty per cent minimum loan component. Press two hundred, multiply by sixty, then press the per cent key, and you get one hundred twenty crore rupees.

> 1 B: "Step 2: 200 × 60 % = ₹120 crore (minimum WCL)"

N035 · Step three: find the maximum Cash Credit allowed by subtracting one hundred twenty from two hundred, which gives eighty crore rupees. Let us verify that a second way: press two hundred, multiply by forty, then press the per cent key, which also gives eighty crore rupees, and one hundred twenty plus eighty equals two hundred.

> 1 B: "Step 3: 200 − 120 = ₹80 cr max CC · Check: 200 × 40 % = 80; 120 + 80 = 200 ✓"

N036 · Now it is your turn at the desk. Suppose another corporate borrower has two hundred crore rupees of aggregate fund-based working capital limits, including twenty crore rupees of inland bills limit and no export credit. Using your basic calculator, find the minimum Working Capital Loan required.

> 1 B: "Your turn: Total FB WC = ₹200 cr · Inland bills = ₹20 cr · Export = ₹0 → Min WCL?" · H: 10 s

N037 · Let us check your answer. First subtract twenty crore rupees of inland bills from two hundred crore rupees, leaving one hundred eighty crore rupees. Multiply one hundred eighty by sixty and press the per cent key, and you get one hundred eight crore rupees as the minimum Working Capital Loan.

> 1 B: "200 − 20 = 180 · 180 × 60 % = ₹108 crore min WCL ✓"

N038 · Verify it the second way: forty per cent of one hundred eighty crore rupees is seventy-two crore rupees for Cash Credit, and one hundred eighty minus seventy-two brings you right back to one hundred eight crore rupees.

> 1 B: "Check: 180 × 40 % = 72 cr max CC · 180 − 72 = 108 cr ✓"

## Undrawn Cash Credit and Commercial Paper

N039 · Koyna's finance director accepts the one hundred twenty crore rupee loan component, then asks Vaishali two sharp follow-up questions before signing. First he asks: if Koyna leaves thirty crore rupees of its Cash Credit limit undrawn for months, does that unused line cost the bank anything?

> 1 S: Koyna finance director asking Vaishali about undrawn ₹30 cr CC limit

N040 · Omkar guesses that unused money is sitting safely inside the bank, so it should carry zero capital charge. Vaishali corrects him with the reason first: even an undrawn Cash Credit limit is a promise that a big borrower can draw at short notice, so the Reserve Bank requires banks to hold capital against that standby risk.

> 1 N: "Why undrawn CC carries capital charge: borrower can draw at short notice" [F5]

N041 · Under the Reserve Bank of India Prudential Norms on Capital Adequacy Directions, two thousand twenty-five, for borrowers with aggregate fund-based working capital limits of one hundred fifty crore rupees and above, the undrawn portion of Cash Credit or Overdraft attracts a Credit Conversion Factor, CCF for short, of twenty per cent.

> 1 C: "Undrawn CC/OD (borrowers ≥ ₹150 cr): 20% Credit Conversion Factor (CCF)" [F5]

N042 · Notice the catch that trips up many officers in the exam: that twenty per cent Credit Conversion Factor applies whether the Cash Credit limit is unconditionally cancellable or not.

> 1 C: "20% CCF applies even if unconditionally cancellable" [F5]

N043 · To manage uneven drawals beyond capital cost, banks also use peak and non-peak seasonal limits, short ad-hoc limits for sudden spikes, and commitment charges on unutilised limits under their Board policy.

> 1 N: "Peak / non-peak limits · ad-hoc limits · commitment charges (Board policy)"

N044 · Now comes the finance director's second question: Koyna wants to raise cheap short-term working capital from the money market by issuing Commercial Paper, CP for short, and asks if our bank's investment in Koyna's Commercial Paper counts toward the sixty per cent loan component.

> 1 S: Koyna asking about Commercial Paper and the 60% loan floor

N045 · Vaishali nods yes. Under the Credit Risk Directions, investment by the bank in Commercial Paper issued by the borrower forms part of the loan component, provided that investment is sanctioned as part of the working capital limit.

> 1 C: "Bank investment in borrower's CP (inside WC limit) = counts toward 60% Loan Component" [F2]

N046 · Since Commercial Paper comes up often in past exams, Vaishali pulls out the Reserve Bank of India Commercial Paper and Non-Convertible Debentures Directions, two thousand twenty-four, in force from April two thousand twenty-four. Let us call these the Commercial Paper Directions for short.

> 1 C: "RBI CP & NCD Directions, 2024 (in force 1 Apr 2024)" [F6]

N047 · First, what exactly is Commercial Paper? It is an unsecured money market instrument issued in the form of a promissory note, held in dematerialised form, and issued at a discount to face value, ordinarily to finance current assets and operating expenses.

> 1 N: "CP = unsecured promissory note · demat · issued at discount to face value" [F6]

N048 · Second, how much must an investor put in? Commercial Paper is issued in a minimum denomination of five lakh rupees, and in multiples of five lakh rupees thereafter.

> 1 C: "CP Denomination: minimum ₹5 lakh and multiples of ₹5 lakh" [F7]

N049 · Third, what are the shortest and longest maturities allowed? Under the Commercial Paper Directions, the tenor of a Commercial Paper shall not be less than seven days and shall not be more than one year.

> 1 C: "CP Tenor: minimum 7 days · maximum 1 year" [F7]

N050 · Fourth, because Commercial Paper is completely unsecured, how does an investor know the company can repay? The Reserve Bank sets a strict quality floor: all fund-based facilities of the issuer from banks, financial institutions, and NBFCs must be classified as Standard, and the minimum credit rating from a SEBI-registered Credit Rating Agency must be A three.

> 1 C: "CP Eligibility: Standard asset status + minimum credit rating A3 (SEBI)" [F8]

N051 · Four safeguards sit together beside A three to keep repayment strict and transparent: a Scheduled Commercial Bank acts as Issuing and Paying Agent, IPA for short, and no underwriting, co-acceptance, call or put option, or grace period on repayment is allowed.

> 1 C: "CP Safeguards: Scheduled Bank IPA · No grace period · No underwriting / co-acceptance / call-put options · Buyback only after 7 days" [F9]

N052 · Keep this one-line hook for Commercial Paper: seven days to one year, five lakh steps, A three floor.

> 1 N: "Hook: 7 days to 1 year · ₹5 lakh steps · A3 floor"

N053 · Let us test that right away at Omkar's desk. A large corporate borrower wants to issue Commercial Paper for five days with a credit rating of A four. Which two rules of the Commercial Paper Directions does that proposal break?

> 1 N: "Check: CP for 5 days with A4 rating → which 2 rules are broken?" · H: 7 s

N054 · It breaks the minimum tenor rule and the minimum credit rating rule. Commercial Paper must run for at least seven days, not five, and the lowest permitted credit rating is A three, not A four.

> 1 N: "Answer: Min tenor is 7 days (not 5) · Min rating is A3 (not A4) ✓" [F7, F8]

## Five-Mark Practice Case

N055 · Now let us leave Bhima Bank in Kolhapur and step into a fresh branch for a five-mark exam case. You are sitting beside credit officer Aarti and branch manager Milind at Indrayani Commercial Bank's Solapur branch.

> 1 S: Indrayani Commercial Bank, Solapur branch; Aarti and Milind reviewing Vidyut Cables Limited file

N056 · Their borrower, Vidyut Cables Limited, enjoys aggregate fund-based working capital limits of three hundred crore rupees across a consortium of three banks. Indrayani Commercial Bank's own share is one hundred crore rupees, which includes ten crore rupees of export credit and ten crore rupees of inland bills limit.

> 1 B: "Vidyut Cables Ltd: Banking system WC = ₹300 cr · Indrayani Bank share = ₹100 cr (Export ₹10 cr, Inland bills ₹10 cr)"

N057 · Out of the remaining eighty crore rupees with Indrayani Commercial Bank, Vidyut Cables wants to keep fifty crore rupees in Cash Credit and thirty crore rupees in Working Capital Loan. Keep those numbers on the board as we walk through five questions.

> 1 B: "Remaining ₹80 cr: borrower wants ₹50 cr CC + ₹30 cr WCL"

N058 · Question one: Aarti wonders whether the Reserve Bank's sixty per cent Loan System rule applies to Indrayani Commercial Bank's share, since Indrayani's own limit is only one hundred crore rupees, below one hundred fifty crore rupees. Does the rule apply to Indrayani Bank's share, and why?

> 1 N: "Case Q1: Indrayani share ₹100 cr, total banking system WC ₹300 cr → Does 60% rule apply?" · H: 5 s

N059 · Yes, it applies. The one hundred fifty crore rupee threshold is tested on the borrower's aggregate fund-based working capital limit from the entire banking system, which is three hundred crore rupees here, and under the Credit Risk Directions the sixty-forty split must be maintained at the individual bank level even in a consortium.

> 1 N: "Q1: Yes — aggregate system WC is ₹300 cr (≥ ₹150 cr) & split applies at individual bank level ✓" [F2, F3]

N060 · The near miss is treating Indrayani Bank as exempt because its own slice is one hundred crore rupees. Always check the banking system total first, then apply the split inside each bank's share.

> 1 N: "Avoid: checking only single-bank share instead of banking-system total"

N061 · Question two: Indrayani Bank's share is one hundred crore rupees, including ten crore rupees of export credit and ten crore rupees of inland bills limit. What is the eligible base after exclusions, and what is the minimum Working Capital Loan required from Indrayani Bank?

> 1 B: "Case Q2: Share ₹100 cr − Export ₹10 cr − Inland bills ₹10 cr → Eligible base & Min WCL?" · H: 10 s

N062 · Subtract ten and ten from one hundred to get an eligible base of eighty crore rupees. Multiply eighty by sixty and press the per cent key, and you get forty-eight crore rupees as the minimum Working Capital Loan.

> 1 B: "Q2: 100 − 10 − 10 = ₹80 cr · 80 × 60 % = ₹48 cr min WCL ✓" [F2]

N063 · Check it the second way: forty per cent of eighty crore rupees is thirty-two crore rupees for Cash Credit, and forty-eight plus thirty-two equals eighty. Do not mix it up with sixty crore rupees, which is the wrong answer you get if you forget to remove export credit and inland bills before taking sixty per cent.

> 1 B: "Check: 80 × 40 % = ₹32 cr max CC · 48 + 32 = 80 · Avoid ₹60 cr (forgetting exclusions)"

N064 · Question three: Vidyut Cables asked for fifty crore rupees in Cash Credit out of that eighty crore rupee eligible base, while the maximum Cash Credit allowed is thirty-two crore rupees. By how many crore rupees must Vidyut Cables cut its Cash Credit request at Indrayani Bank?

> 1 B: "Case Q3: Requested CC ₹50 cr vs Max CC ₹32 cr → Cut needed?" · H: 7 s

N065 · Eighteen crore rupees. Subtract thirty-two from fifty, and check from the loan side: raising the loan from thirty to forty-eight crore rupees is the same eighteen crore shift. Many officers slip and answer ten crore by taking forty per cent of the full one hundred crore.

> 1 B: "Q3: 50 − 32 = ₹18 cr cut (same as 48 − 30 = ₹18 cr WCL rise) ✓"

N066 · Question four: Later in the year, Vidyut Cables leaves twenty crore rupees of its sanctioned Cash Credit limit undrawn at Indrayani Bank, and the sanction letter says the line is unconditionally cancellable. Under the Reserve Bank's twenty per cent Credit Conversion Factor, what credit equivalent amount is taken for capital adequacy?

> 1 B: "Case Q4: Undrawn CC = ₹20 cr · CCF = 20% → Credit equivalent amount?" · H: 7 s

N067 · Four crore rupees. On a basic calculator press twenty, multiply by twenty, press the per cent key, and you get four; check by dividing twenty by five, which also gives four.

> 1 B: "Q4: 20 × 20 % = ₹4 cr · Check: 20 ÷ 5 = ₹4 cr ✓" [F5]

N068 · A common slip is answering zero because the line is unconditionally cancellable, forgetting that for borrowers at or above one hundred fifty crore rupees, twenty per cent applies either way.

> 1 N: "Avoid ₹0 — 20% CCF applies even if unconditionally cancellable"

N069 · Question five: Vidyut Cables also plans a Commercial Paper issue of twelve lakh rupees for ninety days with an A two rating. Why will the Issuing and Paying Agent reject this proposal?

> 1 N: "Case Q5: CP ₹12 lakh · 90 days · A2 rating → Why rejected?" · H: 5 s

N070 · Because of the denomination. Commercial Paper must be in a minimum of five lakh rupees and multiples of five lakh, so twelve lakh is rejected. Watch out for blaming ninety days or A two — both pass easily.

> 1 N: "Q5: ₹12 lakh is not a multiple of ₹5 lakh · 90 days & A2 are both valid ✓" [F7, F8]

## Past-Exam Style Quick Round

N071 · Let us finish our practice with five quick past-exam style questions on points our case and chapter checks did not touch. Question one: a small software startup projects annual turnover of five crore rupees and asks for a working capital limit under two crore rupees. Under the twenty per cent turnover yardstick, how much bank finance is assessed?

> 1 B: "Round Q1: IT startup · Projected turnover ₹5 cr · 20% norm → Assessed WC?" · H: 7 s

N072 · One crore rupees, or one hundred lakh rupees. Press five, multiply by twenty, press the per cent key, and you get one crore rupees; check by dividing five hundred lakh by five, which also gives one hundred lakh rupees.

> 1 B: "Q1: 5 × 20 % = ₹1 cr (₹100 lakh) · Check: 500 ÷ 5 = 100 lakh ✓" [F1]

N073 · Question two: under the Reserve Bank's Loan System, what is the shortest permitted tenor for a Working Capital Loan?

> 1 N: "Round Q2: Minimum tenor of Working Capital Loan under Loan System?" · H: 4 s

N074 · Seven days.

> 1 N: "Q2: 7 days ✓" [F4]

N075 · Question three, and this catches people who read old notes: a colleague tells you Commercial Paper can have a maximum maturity of two hundred seventy days. Is that right under the Reserve Bank's current directions, or what is the true maximum?

> 1 N: "Round Q3: Is max CP maturity 270 days in India?" · H: 5 s

N076 · That is not right for India. Under the Reserve Bank's Commercial Paper Directions, the maximum maturity is one year — two hundred seventy days is the United States market rule, not India's.

> 1 N: "Q3: Maximum is 1 year (270 days is US rule, not RBI) ✓" [F7]

N077 · Question four: if a bank invests in Commercial Paper issued by its large working capital borrower as part of the sanctioned working capital limit, does that investment count toward the loan component or the Cash Credit component?

> 1 N: "Round Q4: Bank investment in borrower's CP (inside WC limit) → WCL or CC?" · H: 5 s

N078 · The loan component.

> 1 N: "Q4: Loan component (WCL) ✓" [F2]

N079 · Question five: is Commercial Paper a secured instrument, and can it carry a call or put option?

> 1 N: "Round Q5: Is CP secured? Are call / put options permitted?" · H: 5 s

N080 · No to both. Commercial Paper is an unsecured promissory note, and call or put options are not permitted on it.

> 1 N: "Q5: Unsecured · Call / put options NOT permitted ✓" [F6, F7]

## Close

N081 · Before we close the Kolhapur desk, pull three things up from your own memory with no sheet in front of you: how a larger software firm without stock is assessed, the threshold and loan share under the Reserve Bank's Loan System, and the maturity window and minimum rating of Commercial Paper.

> 1 M: 3 blank memory boxes "Software > ₹2 cr" · "RBI Loan System" · "Commercial Paper" · H: 8 s

N082 · Check your three answers: above two crore rupees, software firms use the monthly cash budget; at or above one hundred fifty crore rupees, at least sixty per cent goes to the loan component after removing export credit and inland bills; and Commercial Paper runs seven days to one year with an A three floor.

> 1 M: reveal all 3 boxes "Monthly Cash Budget" · "≥ ₹150 cr → ≥ 60% WCL (excl. export & inland bills)" · "CP: 7 days–1 yr · A3"

N083 · Next time you review any corporate working capital sanction note at your desk, glance first at the total banking-system limit and check whether export credit and inland bills were taken out before computing the loan share.

> 1 C: desk habit "Check total banking-system WC ≥ ₹150 cr · carve out export & inland bills first"

N084 · And here is one question to carry into our next class: instead of lending against open book debts inside a Cash Credit account, how do banks finance trade through bills and the Reserve Bank's Trade Receivables Discounting System, TReDS for short?

> 1 S: preview card "Next class: Bills, Discounting Rules & TReDS"

N085 · We leave Kolhapur's corporate folder stamped and filed, and next time we open the trade bills register together.

> 1 S: closing card with Split Bar + CP 3-Rule Strip
