# C03b · "When the Reserve Bank Says Stop: Exposure Limits and Loans a Bank May Not Give" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 3 draft following ABM_SCRIPT_RULES_v2.md (including Pace rules) + model_script_A02.md + model_script_B05.md + story_C.md + plan_c_part1.md §C03 + C_status.md + opened RBI Master Directions 13152, 13153, and 13156 (all updated 1 Oct 2026).

- Plan: C03b split from C03 (PSL stays in C03; C03b covers Large Exposure Framework, Capital Market Exposure & BR Act s. 19(2), BR Act s. 20 & s. 20A, RBI regulatory prohibitions, and 2026 Acquisition Finance). Course order: C03 → C03b → C04.

- Syllabus: C1.7 (RBI Guidelines on Credit — Large Exposure Framework single/group ceilings & 10% LE threshold, connected counterparties, Capital Market Exposure 40%/20% on eligible capital base, BR Act 1949 s. 19(2) 30% share-holding cap, s. 20(1)(a) own shares ban, s. 20(1)(b) directors & related firms ban + key exceptions, s. 20A debt remission ban, RBI bans on buy-back loans, bullion/primary gold, land for private builders, other bank's FDRs, and 2026 Acquisition Finance guardrails).

- Facts & Proof: from_gemini_ABM_SCRIPT_C03b_r1_part2.md, rows cited as [F1]–[F14]. Sums: all 9 numerical checks verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Exposure Limits & Lending Restrictions (RBI Master Directions 13152, 13153 & 13156, updated 1 Oct 2026 · Banking Regulation Act, 1949) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_c.md.

- Story: Vaishali (Branch Manager, "she") and Omkar (new Credit Officer, "he") from Bhima Bank's Kolhapur branch spend a day at Bhima Bank's Head Office credit committee in Pune. Four files come before the committee: Pratap Steel Mills (a huge, top-rated borrower), Pratap Logistics (its group company), a borrower offering Bhima Bank's own shares as security, and a firm where a bank director is a partner. Sarang Pumps Private Limited stays small (annual sales ₹20 crore, term loan ₹1 crore) and Omkar sees at the end why its clean small-business file clears every gate. Case study near the end uses fresh faces at Indrayani Bank, Solapur: Mangesh (Chief Credit Officer), Kalyani (Credit Analyst), and Dattatray (Bank Director). All names and situations illustrative.

- Confusion points (spoon-fed): (a) LEF single (20% / +5% Board) and group (25%) caps use Tier 1 capital only, never Tier 2 (N006–N016); (b) Capital Market Exposure (40% aggregate / 20% direct) is measured on eligible capital base (Tier 1) under the 2026 Directions, not older net worth (N031–N034); (c) Section 19(2) BR Act caps share-holding at 30% of the company's paid-up share capital OR 30% of the bank's own paid-up share capital and reserves, whichever is less (N036–N041); (d) Section 20(1)(b) bans loans to a director's firm, but a non-fund-based facility fully backed by cash collateral is lawfully permitted (N051–N054, N094–N097).

- Memory hooks (4, all original to this lesson): (1) "Tier One stands alone when the giant falls" (N008); (2) "Thirty of theirs or thirty of ours, whichever is smaller" (N038); (3) "Own shares, own directors, never on the bank's own risk" (N050); (4) "Five hundred net worth, three years profit, seventy-five bank, three to one debt" (N075).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, CME, PAT, NBFC, FD); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in voice (placed on one reference card or later lessons): NBFC and gold-loan NBFC exposure ceilings (card), LEI, loan system for large borrowers, digital lending, individual share-loan limits.

- Length: 3,040 spoken words, 106 lines, ~26 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C03b_r1_part2.md) accompanies this script with the script_check.py PASS output, verified Facts table, bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Pune Credit Committee Exposure Gauge · Section 19(2) Two-Cap Balance · Statutory Ban Red Gates · Acquisition Finance Four Guardrails.

## Warm-up

N001 · Step off the morning train into Pune with Vaishali and Omkar, and welcome to our class on the hard gates of bank lending.

> S Bhima Bank Head Office, Pune · C Edition card: "CAIIB ABM · Module C · Exposure Limits & Lending Restrictions (RBI Master Directions 13152, 13153, 13156 — 1 Oct 2026)"

N002 · Last time we left one question open on the desk: is there a point where the Reserve Bank tells a bank to stop lending, however good the borrower is?

> N Last class's question · H: 5 s

N003 · The answer is yes, and that stopping point is tied directly to a slice of the bank's own Tier One capital.

> G Answer: "Yes — a share of Tier 1 capital"

N004 · Today Bhima Bank's Kolhapur Branch Manager, Vaishali, and her new Credit Officer, Omkar, have been invited to observe a full day at the Head Office credit committee in Pune.

> S Pune conference room; Vaishali and Omkar seated beside four thick loan folders

N005 · Four files wait on the table: a massive, spotless steel maker, its sister logistics company, a customer offering Bhima Bank's own shares as security, and a firm where a bank director is a partner.

> M Four committee files on table

## 1 · Why a Bank Limits Even Its Best Borrower

N006 · Omkar opens the first folder, sees spotless profits and triple-A ratings, and whispers to Vaishali why any bank would ever say no to a customer this strong.

> S Omkar flipping File 1: Pratap Steel Mills

N007 · Vaishali replies calmly: because if one giant borrower stumbles tomorrow, the bank must still be standing to pay back every ordinary depositor.

> G Reason first: "One giant fails → bank must still survive"

N008 · That is why the Reserve Bank of India, RBI for short, sets its Large Exposure Framework on Tier One capital alone, never adding Tier Two capital.

> C Eligible capital base = Tier 1 capital only (Tier 2 excluded) · N Hook: "Tier One stands alone when the giant falls"

N009 · Why exclude Tier Two? Because Tier One is the bank's permanent, loss-absorbing cushion, whereas Tier Two debt cannot absorb losses smoothly while the bank is still open.

> B Tier 1 = permanent cushion · Tier 2 = ignored

N010 · First, RBI defines a Large Exposure as any exposure to a borrower or group that reaches ten per cent or more of the bank's Tier One capital.

> C Large Exposure threshold = 10% of Tier 1 capital

N011 · Second, the normal ceiling for a single counterparty is twenty per cent of the bank's Tier One capital at all times.

> C Single counterparty cap = 20% of Tier 1 capital

N012 · In an exceptional case, the bank's Board may approve an extra five per cent, lifting that single borrower up to twenty-five per cent of Tier One capital.

> C Exceptional Board approval = +5% (max 25% of Tier 1)

N013 · Let us put those three rules to work at the Pune table right now.

> S Pune credit committee whiteboard

N014 · Bhima Bank has Tier One capital of eight thousand crore rupees and Tier Two capital of two thousand crore rupees.

> C Bhima Bank: Tier 1 = ₹8,000 cr · Tier 2 = ₹2,000 cr (distractor)

N015 · Pratap Steel Mills, our first file, asks for a fresh exposure of one thousand seven hundred crore rupees.

> S File 1: Pratap Steel Mills asks ₹1,700 cr

N016 · Omkar quickly adds eight thousand and two thousand to get ten thousand crore rupees, takes twenty per cent, and says two thousand crore rupees is allowed.

> S Omkar writing ₹10,000 cr × 20% = ₹2,000 cr (wrong!)

N017 · Careful here. What mistake did Omkar just make?

> H: 5 s

N018 · He added Tier Two capital. Under the Large Exposure Framework, we ignore Tier Two completely and work strictly on the eight thousand crore rupees of Tier One capital.

> B Cross out Tier 2 (₹2,000 cr) · G Keep Tier 1 = ₹8,000 cr

N019 · On your basic calculator, type eight thousand, multiply by ten, press per cent: that gives eight hundred crore rupees, so anything from eight hundred crore rupees upward is a Large Exposure.

> C Calc: 8000 × 10 % = ₹800 cr (Large Exposure)

N020 · Now type eight thousand, multiply by twenty, press per cent: the normal single-borrower ceiling is one thousand six hundred crore rupees.

> C Calc: 8000 × 20 % = ₹1,600 cr (normal single cap)

N021 · Pratap Steel Mills wants one thousand seven hundred crore rupees, which is one hundred crore rupees above the normal ceiling, so the committee cannot clear it alone; it must go to the Board under the exceptional five per cent window, which goes up to two thousand crore rupees.

> B ₹1,700 cr > ₹1,600 cr → needs Board (+5% = ₹2,000 cr max)

N022 · Just then, the committee opens the second file: Pratap Logistics already has a four hundred crore rupee loan with Bhima Bank, and both companies share the same controlling parent.

> S File 2: Pratap Logistics ₹400 cr (same parent)

N023 · Why does RBI group two separate companies together? Because when one parent controls both, or when one firm depends so heavily on the other that if the first falls the second also defaults, the bank really faces one single risk.

> C Connected counterparties = (1) Control relationship OR (2) Economic interdependence

N024 · For a group of connected counterparties, RBI caps total exposure at twenty-five per cent of Tier One capital, with no extra five per cent Board window.

> C Group of connected counterparties cap = 25% of Tier 1 (no +5% extra)

N025 · On Bhima Bank's eight thousand crore rupees of Tier One capital, type eight thousand, multiply by twenty-five, press per cent: the group ceiling is two thousand crore rupees.

> C Calc: 8000 × 25 % = ₹2,000 cr (Group cap)

N026 · Add Pratap Steel Mills's one thousand seven hundred crore rupees and Pratap Logistics's four hundred crore rupees: the combined exposure is two thousand one hundred crore rupees, which breaches the group ceiling by one hundred crore rupees.

> B ₹1,700 + ₹400 = ₹2,100 cr > ₹2,000 cr (breach by ₹100 cr)

N027 · Even the Board cannot approve two thousand one hundred crore rupees; Bhima Bank must trim the new proposal by at least one hundred crore rupees so the group stays within two thousand crore rupees.

> G Trim new sanction to ≤ ₹1,600 cr → Group ≤ ₹2,000 cr

N028 · Your turn now with a smaller bank. Suppose a bank has Tier One capital of five hundred crore rupees and Tier Two capital of two hundred fifty crore rupees.

> C Learner Sum: Tier 1 = ₹500 cr · Tier 2 = ₹250 cr

N029 · Find the normal single-borrower ceiling and the connected-group ceiling using your basic calculator.

> H: 10 s

N030 · Ignore the two hundred fifty crore rupees of Tier Two capital. Five hundred multiplied by twenty per cent gives one hundred crore rupees for a single borrower, and five hundred multiplied by twenty-five per cent gives one hundred twenty-five crore rupees for a connected group.

> C Answer: Single = ₹100 cr (500 × 20 %) · Group = ₹125 cr (500 × 25 %) · C Reference Card (not read in full): NBFC limits — Single non-gold NBFC 20% Tier 1; Gold-loan NBFC 7.5% capital funds (+5% if infra); NBFC group 25% Tier 1.

## 2 · Shares, Capital Market Exposure, and Section Nineteen Two

N031 · Between committee files, Omkar asks whether a bank can freely invest in stock-market shares or lend freely against shares whenever equity markets are booming.

> S Pune tea break; Omkar asks about shares

N032 · Vaishali shakes her head: share prices can drop sharply in a single week, so RBI puts a tight roof over a bank's total Capital Market Exposure, CME for short.

> G Reason first: "Equity swings fast → cap total market risk"

N033 · Under RBI's amended twenty twenty-six Directions, a bank's total Capital Market Exposure cannot exceed forty per cent of its eligible capital base, which is Tier One capital.

> C Aggregate CME ≤ 40% of eligible capital base (Tier 1)

N034 · Within that overall forty per cent roof, direct investment in shares and equity-linked instruments cannot exceed twenty per cent of Tier One capital.

> C Direct CME (investments) ≤ 20% of eligible capital base (Tier 1)

N035 · Careful here on an exam habit: older textbooks measured that forty per cent on the bank's net worth, so keep the current Tier One base clear in your head.

> C Trap Card: Old rule = 40% of Net Worth · Current (w.e.f. 1 Jul 2026) = 40% of Eligible Capital Base (Tier 1)

N036 · Alongside RBI's market cap sits an older law passed by Parliament: the Banking Regulation Act, nineteen forty-nine.

> M Statutory gate: Banking Regulation Act, 1949

N037 · Why did Parliament step in? Because a bank is meant to lend money to businesses, not quietly take over ownership of commercial companies through pledged shares.

> G Reason first: "Banks lend to companies, not own them"

N038 · Section nineteen, sub-section two of the Banking Regulation Act says no bank may hold shares in any company—whether as pledgee, mortgagee, or absolute owner—beyond thirty per cent of that company's paid-up share capital, or thirty per cent of the bank's own paid-up share capital and reserves, whichever is less.

> C BR Act s. 19(2): Max share-holding per company = LESSER of (30% of company's paid-up share capital) OR (30% of bank's own paid-up share capital & reserves)

N039 · Keep that short rule handy: thirty of theirs or thirty of ours, whichever is smaller.

> N Hook: "Thirty of theirs or thirty of ours, whichever is smaller"

N040 · Let us test it on a quick desk sum. Bhima Bank's own paid-up share capital and reserves total one thousand crore rupees, and a borrower wants to pledge shares of Kaveri Forgings Limited, whose paid-up share capital is forty crore rupees.

> C Desk Sum: Bank capital & reserves = ₹1,000 cr · Company paid-up capital = ₹40 cr

N041 · What is the maximum paid-up value of Kaveri Forgings shares Bhima Bank may hold as pledgee?

> H: 10 s

N042 · Take thirty per cent of forty crore rupees: forty multiplied by thirty per cent is twelve crore rupees. Thirty per cent of Bhima Bank's one thousand crore rupees is three hundred crore rupees. Whichever is less is twelve crore rupees.

> C Calc: 40 × 30 % = ₹12 cr vs 1000 × 30 % = ₹300 cr → Cap = ₹12 cr

## 3 · Statutory Bans: Own Shares and Bank Directors

N043 · Now the Pune committee opens File Three. A wealthy borrower asks for a five crore rupee loan and offers Bhima Bank's own shares as security.

> S File 3: Borrower pledges Bhima Bank's own shares for ₹5 cr

N044 · Omkar thinks that sounds comforting—after all, Bhima Bank knows its own shares best. Why does Vaishali immediately slide the file aside?

> S Omkar nodding; Vaishali sliding file away

N045 · Think about what happens if Bhima Bank ever hits trouble: its own share price collapses at the exact moment it needs security, and lending against its own shares quietly hollows out the bank's capital.

> G Reason first: "Bank in trouble → own shares worthless → capital hollowed out"

N046 · That is why Section twenty, sub-section one, clause a of the Banking Regulation Act places a complete statutory ban on any bank granting a loan or advance against the security of its own shares.

> C BR Act s. 20(1)(a): Absolute ban on loans against bank's own shares (no margin exception)

N047 · No extra margin, no Board resolution, and no spotless credit score can override it: the answer is a flat no.

> B Flat statutory ban

N048 · File Four is next. A trading partnership applies for a three crore rupee working capital limit, and the application reveals that one of Bhima Bank's own board directors is a partner in that firm.

> S File 4: Partnership firm where a Bhima Bank director is a partner

N049 · Why does the law step in here? Because a director sits at the top of the bank's governance and cannot be on both sides of the lending table, risking favouritism or pressure on branch officers.

> G Reason first: "Conflict of interest at the top of the bank"

N050 · Section twenty, sub-section one, clause b of the Banking Regulation Act prohibits a bank from granting or even committing to grant any loan or advance to any of its directors, or to any firm in which a director is a partner, manager, employee, or guarantor.

> C BR Act s. 20(1)(b): Ban on loans/commitments to bank directors or firms/companies where director is interested

N051 · The same ban covers companies where a bank director is a director or holds substantial interest, unless that company is a subsidiary of the bank, a not-for-profit Section Eight company, or a government company. Own shares, own directors, never on the bank's own risk.

> N Hook: "Own shares, own directors, never on the bank's own risk"

N052 · Does that mean a director can never have any facility at all with the bank? Not quite—RBI lists a narrow set of safe exceptions where the bank takes no credit risk on the director's favour.

> C Exceptions Card (RBI 13153 Para 15A(2)): (1) Pre-existing loan before appointment (no renewal/enhancement); (2) Public trust where director is trustee; (3) Personal loan against director's own FD / Govt securities / LIC policy; (4) Employee-type personal loan as part of remuneration; (5) Non-Fund Based facility 100% backed by cash collateral.

N053 · For instance, a director may take a personal loan against their own fixed deposit or government securities, or a bank may issue a non-fund-based guarantee for a director's firm if it is one hundred per cent secured by cash collateral.

> B Safe exceptions: own FD/G-Sec loan · NFB with 100% cash collateral

N054 · One quick check before we move on: suppose a bank director already had a housing loan from the bank two years before joining the board. Can the bank let that old loan run to maturity, or can it enhance the limit today?

> H: 5 s

N055 · The pre-existing loan may run its original course, but the bank cannot renew, alter, or enhance it while that person remains a director.

> G Pre-existing loan runs as is; zero renewal or enhancement

N056 · And one final statutory line: under Section twenty A of the Banking Regulation Act, a bank cannot remit or waive any debt owed by a director or a director-connected firm without prior approval from the Reserve Bank—any waiver without RBI approval is void.

> C BR Act s. 20A: No debt remission for directors/connected firms without prior RBI approval (else void)

## 4 · Four Loans RBI Forbids at the Desk

N057 · After lunch, the Pune committee reviews four shorter proposals that show up in ordinary branches across India, and each one hits a specific RBI prohibition.

> S Afternoon session; four branch proposals

N058 · First, a listed company asks for a twenty crore rupee term loan to finance a buy-back of its own shares from the market.

> S Desk 1: Company wants loan for share buy-back

N059 · Why does RBI forbid buy-back loans? Because buying back shares shrinks a company's equity cushion, and doing that with borrowed bank money leaves creditors carrying higher leverage.

> C RBI Prohibition 1: No bank loans to companies for buy-back of shares/securities

N060 · Second, a bullion merchant walks in asking for a loan to buy gold bars, and offers primary gold bullion as security.

> S Desk 2: Bullion trader asks loan to buy gold bars / against primary gold

N061 · RBI prohibits banks from granting any loan to purchase gold in any form—bars, coins, or jewellery—and forbids lending against primary gold or silver bullion, because speculative hoarding of bullion drains productive credit.

> C RBI Prohibition 2: No loans to buy gold in any form, or against primary gold/silver (Proviso: need-based working capital allowed for genuine jewellers/industrial users)

N062 · Only genuine manufacturers or jewellers who process gold or silver as raw material may receive need-based working capital, never for speculation.

> B Raw-material working capital only; zero speculation

N063 · Third, a private real-estate builder asks for a ten crore rupee loan to purchase raw land for a planned housing project.

> S Desk 3: Private builder asks loan to buy raw land

N064 · Why does RBI say no here? Because funding land purchases by private builders fuels land speculation and drives up housing prices before a single brick is laid.

> C RBI Prohibition 3: No fund-based or non-fund-based facility to private builders for acquiring land (even as part of a housing project)

N065 · Neither fund-based loans nor bank guarantees may be given to private builders to buy land, though project-linked construction finance on approved land is a different matter.

> B Land acquisition barred for private builders; approved construction distinct

N066 · Fourth, a businessman walks into the branch holding a fixed deposit receipt issued by another commercial bank and asks for an overdraft against it.

> S Desk 4: Customer offers another bank's FD receipt as security

N067 · RBI advises banks to desist from granting advances against fixed deposits or term deposits of other banks, because marking a clean lien and preventing double pledging across different banks carries serious operational risk.

> C RBI Prohibition 4: Desist from advances against FDRs / term deposits of other banks

N068 · Quick desk check: a private builder asks for a bank guarantee—not a cash loan—to pay a landowner for buying a plot. Is that permitted?

> H: 5 s

N069 · No. The restriction bars both fund-based and non-fund-based facilities to private builders for acquiring land.

> G Both FB and NFB barred for private-builder land acquisition

## 5 · Acquisition Finance: Four Guardrails from Twenty Twenty-Six

N070 · Before Vaishali and Omkar catch the evening train back to Kolhapur, one modern proposal comes up: a large Indian manufacturing company wants to borrow money to buy controlling equity in another manufacturing firm.

> S Final Pune file: Strategic acquisition proposal

N071 · Historically, Indian banks stayed away from funding corporate takeovers, but RBI's twenty twenty-six Directions introduced a structured framework for Acquisition Finance with four clear guardrails an officer must know.

> M Acquisition Finance (RBI 13156 Ch. XI, w.e.f. 2026)

N072 · Guardrail one, who may borrow: only an eligible Indian non-financial company acquiring strategic control of a non-financial target, with a minimum net worth of five hundred crore rupees.

> C Guardrail 1a: Indian non-financial acquirer buying non-financial target · Net worth ≥ ₹500 cr

N073 · That acquirer must also have earned a net profit after tax, PAT for short, in each of the last three consecutive financial years.

> C Guardrail 1b: Positive PAT in each of previous 3 consecutive financial years (unlisted: BBB− or above)

N074 · Guardrail two, how much banks may fund: total bank financing cannot exceed seventy-five per cent of the independently assessed acquisition value, and the acquirer must bring the remaining twenty-five per cent from its own funds, never from other borrowings.

> C Guardrail 2: Max 75% bank funding · Min 25% acquirer's own funds (no borrowings)

N075 · Guardrail three, the leverage limit: after the acquisition, the acquirer's consolidated debt-to-equity ratio cannot exceed three to one on a continuous basis.

> C Guardrail 3: Post-acquisition consolidated Debt-to-Equity ≤ 3:1

N076 · Guardrail four, the bank's own roof: a bank's total acquisition finance across all borrowers cannot exceed twenty per cent of its eligible capital base, and this sits inside its overall forty per cent Capital Market Exposure ceiling.

> C Guardrail 4: Bank's aggregate acquisition finance ≤ 20% of eligible capital base (inside 40% CME)

N077 · Hold those four numbers together in one line: five hundred net worth, three years profit, seventy-five bank, three to one debt.

> N Hook: "Five hundred net worth, three years profit, seventy-five bank, three to one debt"

N078 · Let us check the funding split once. An eligible acquirer buys a non-financial target independently valued at four hundred crore rupees. What is the maximum banks may fund, and how much must come from the acquirer's own funds?

> H: 10 s

N079 · Type four hundred, multiply by seventy-five, press per cent: banks may fund at most three hundred crore rupees. Subtract three hundred from four hundred: the acquirer must bring at least one hundred crore rupees from its own funds.

> C Calc: 400 × 75 % = ₹300 cr max bank · 400 − 300 = ₹100 cr own funds

## 6 · Back to Sarang Pumps in Kolhapur

N080 · On the train back to Kolhapur, Omkar opens the small folder of Sarang Pumps Private Limited and smiles for the first time all day.

> S Kolhapur train; Omkar reviewing Sarang Pumps Pvt. Ltd. file

N081 · Sarang Pumps has annual sales of twenty crore rupees and seeks a modest one crore rupee term loan for its pump business—nowhere near Bhima Bank's large exposure limits.

> C Sarang Pumps: Sales ₹20 cr · Term loan ₹1 cr (clean small-business file)

N082 · No bank director sits on its board, it is not pledging Bhima Bank's shares, and it is not buying gold bars, raw real-estate land, or another company.

> B Clears every statutory and regulatory gate

N083 · As Vaishali puts it, once a loan clears these legal and regulatory gates, the real credit work begins: reading whether the borrower's own business can repay.

> G Bridge to C04 (financial statements)

## 7 · Five-Question Case Study: Indrayani Bank, Solapur

N084 · Let us step into a fresh bank to test all five gates together: Indrayani Bank in Solapur, where Chief Credit Officer Mangesh and Credit Analyst Kalyani are clearing five proposals before the board meeting.

> S Indrayani Bank, Solapur · Mangesh and Kalyani at review desk

N085 · Indrayani Bank has Tier One capital of one thousand two hundred crore rupees, Tier Two capital of three hundred crore rupees, and its own paid-up share capital and reserves total eight hundred crore rupees.

> C Indrayani Bank Data: Tier 1 = ₹1,200 cr · Tier 2 = ₹300 cr · Own paid-up capital & reserves = ₹800 cr

N086 · Question one: Deccan Textiles, a single corporate borrower, asks for a fresh exposure of two hundred sixty crore rupees. Can the credit committee sanction this on its own, or does it need Board approval?

> C Case Q1: Deccan Textiles asks ₹260 cr · H: 10 s

N087 · Work strictly on the one thousand two hundred crore rupees of Tier One capital, ignoring Tier Two. Type one thousand two hundred, multiply by twenty, press per cent: the normal single-borrower ceiling is two hundred forty crore rupees.

> C Calc: 1200 × 20 % = ₹240 cr (normal single cap)

N088 · Two hundred sixty crore rupees exceeds the normal ceiling by twenty crore rupees, so the committee cannot approve it alone; it needs Board approval under the exceptional five per cent window, which reaches three hundred crore rupees.

> G Q1 Answer: Needs Board approval (₹260 cr > ₹240 cr, within ₹300 cr Board cap)

N089 · Question two: while checking files, Kalyani discovers that Deccan Textiles guarantees every loan of Solapur Yarns, which already has seventy crore rupees with Indrayani Bank. Can even the Board approve the full two hundred sixty crore rupees now?

> C Case Q2: Solapur Yarns ₹70 cr (guaranteed by Deccan Textiles) · H: 10 s

N090 · Because of that guarantee, the two firms are economically interdependent and form one group of connected counterparties. Their combined exposure would be two hundred sixty plus seventy, which is three hundred thirty crore rupees.

> B ₹260 + ₹70 = ₹330 cr combined group exposure

N091 · Type one thousand two hundred, multiply by twenty-five, press per cent: the group ceiling is three hundred crore rupees. Even the Board cannot approve three hundred thirty crore rupees; Indrayani Bank must trim the new loan to at most two hundred thirty crore rupees.

> G Q2 Answer: No — breaches ₹300 cr group cap by ₹30 cr; max new loan = ₹230 cr

N092 · Question three: another customer offers to pledge shares of Bhairav Agro Limited, whose paid-up share capital is fifty crore rupees. Under Section nineteen, sub-section two, what is the maximum paid-up value of those shares Indrayani Bank may hold?

> C Case Q3: Bhairav Agro paid-up capital ₹50 cr · Bank capital & reserves ₹800 cr · H: 10 s

N093 · Thirty per cent of fifty crore rupees is fifteen crore rupees. Thirty per cent of Indrayani Bank's eight hundred crore rupees is two hundred forty crore rupees. Whichever is less is fifteen crore rupees.

> G Q3 Answer: ₹15 cr (30% of ₹50 cr = ₹15 cr < 30% of ₹800 cr = ₹240 cr)

N094 · Question four: Dattatray, a director on Indrayani Bank's board, is a partner in Pandharpur Spices, which applies for a two crore rupee cash credit limit. What must Mangesh decide?

> C Case Q4: Director Dattatray is partner in Pandharpur Spices (₹2 cr CC) · H: 5 s

N095 · Mangesh must decline it outright under Section twenty, sub-section one, clause b of the Banking Regulation Act, which prohibits loans or commitments to any firm in which a bank director is a partner.

> G Q4 Answer: Declined under BR Act s. 20(1)(b)

N096 · Question five: Pandharpur Spices still needs a one crore rupee bank guarantee for a government tender, and offers to place a one crore rupee fixed deposit with Indrayani Bank as full cash collateral. May Mangesh lawfully issue that guarantee?

> C Case Q5: ₹1 cr bank guarantee (NFB) backed by ₹1 cr FD cash collateral · H: 7 s

N097 · Yes. Under RBI's Credit Risk Management Directions, a non-fund-based facility on behalf of a director-connected firm is lawfully permitted when it is fully secured by cash collateral of equivalent or higher value.

> G Q5 Answer: Yes — lawful NFB exception with 100% cash collateral

## Closing Recall

N098 · Before we step off the platform, let us test three essentials from memory—no notes in front of you.

> S Quiet recall check

N099 · First: which capital base do RBI's twenty per cent single-borrower and twenty-five per cent group exposure ceilings use?

> H: 8 s

N100 · Tier One capital alone—never adding Tier Two.

> G Recall 1: Tier 1 capital only

N101 · Second: under Section twenty of the Banking Regulation Act, what two things are strictly banned for a bank?

> H: 8 s

N102 · Lending against the bank's own shares, and lending to its own directors or firms and companies in which a director is interested.

> G Recall 2: Own shares (s. 20(1)(a)) & Directors/their firms (s. 20(1)(b))

N103 · Third: in RBI's twenty twenty-six Acquisition Finance framework, what is the maximum percentage of the acquisition value that banks may fund, and what is the post-acquisition debt-to-equity limit?

> H: 8 s

N104 · At most seventy-five per cent bank funding, with consolidated debt-to-equity staying within three to one.

> G Recall 3: ≤ 75% bank funding · Consolidated D/E ≤ 3:1

N105 · Here is your question to carry into our next class: once a loan passes all of these RBI and statutory gates, how does a banker read the borrower's own accounts to see whether he can actually repay?

> C Next-class homework: "Once a loan passes these gates, how does a banker read the borrower's own accounts to see whether he can repay?"

N106 · We step off the evening train in Kolhapur with Sarang Pumps' clean file in hand, and next time we open its balance sheet line by line.

> S Kolhapur station evening lights; end card
