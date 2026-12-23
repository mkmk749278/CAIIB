# C26 · "Can Pay, Will Not Pay: Wilful Defaulters, Large Defaulters, and Borrowers Who Do Not Cooperate" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + story_C.md + abm_plan_c_part3.md §C26

- Plan: abm_plan_c_part3.md §C26 + C_status.md + bank.csv C8.2–C8.3 (31 C8.2/C8.3 rows + cross-tagged wilful/non-cooperative rows). Course order: C25 → C26 → C27.

- Syllabus: C8.2 (Wilful Defaulters & Large Defaulters — RBI Directions, 2025, id=13144: ₹25 lakh wilful defaulter threshold, ₹1 crore large defaulter threshold, all 5 wilful-default acts, diversion vs siphoning, honest failure contrast, Identification Committee & Review Committee two-tier due process, 6-month / 21-day / 15-day / 30-day timelines, personal hearing, no lawyer right, 1-year & 5-year penal bars, restructuring bar, Board-approved photograph policy, compromise full-payment rule, criminal proceedings, loan transfer check, IBC management change, non-whole-time/independent director shield, Section 128 guarantor liability, DIN & monthly 4-CIC reporting), C8.3 (Non-Cooperative Borrowers — repealed 2014 circular DBR.No.CID.BC.54/20.16.064/2014-15, id=12713 Para 2(5), taught strictly as an older-papers trap card with ₹5 crore threshold and substandard provisioning on new loans).

- Facts & Proof: from_gemini_ABM_SCRIPT_C26_r1_part2.md, rows cited as [F1]–[F15], verified verbatim from rbi.org.in id=13144 (updated 17 Oct 2026) and id=12713 (30 Jul 2024) on 23 Dec 2026. Sums: both timeline/date sums verified by two independent methods in Python with basic 8-function exam calculator key presses.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Wilful Defaulters, Large Defaulters & Non-Cooperative Borrowers (RBI Commercial Banks Directions, 2025, id=13144, updated Oct 2026; 2014 NCB circular repealed per id=12713) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative) — Vaishali (Branch Manager), Omkar (Credit Officer), Faizan (Field Officer). Never Sarang Pumps for trouble; six separate borrower files on the Kolhapur table. Fresh 5-question exam case: Panchaganga Bank, Sangli branch (Sunanda, Pravin, Madhavrao, Bhosale, Gaikwad).

## Warm-up

N001 · Good day, bankers. Settle in, because we have two very different files on the table today.


> C Title card: C26 · Wilful Defaulters, Large Defaulters & Non-Cooperative Borrowers · Subtitle: RBI Commercial Banks Directions, 2025 (id=13144, updated Oct 2026) · CAIIB ABM Module C · May / June 2027
N002 · Before we open them, let us answer the question left at the end of our last class. When a borrower is not unlucky in business, but deliberately siphons funds away or blocks inspection, RBI does not treat the account as an ordinary bad loan. It triggers the wilful defaulter framework, with strict due process and heavy credit bars.


> C Homework bridge card: Last class question → Deliberate default / siphoning → RBI Wilful Defaulter Framework (id=13144)
N003 · Now step into Bhima Bank, Kolhapur branch. Branch Manager Vaishali places two non-performing files in front of Omkar and field officer Faizan. Both borrowers owe one crore forty lakh rupees, and both have stopped paying.


> C Split scene card: Bhima Bank, Kolhapur — Two NPA Files (₹1.40 crore each) · Left: Prakash (Textiles) · Right: Ramesh (Grain Shop)
N004 · File one is Prakash, who took a working-capital limit to buy yarn stock, and instead used the bank's money to buy two residential flats in Pune. File two is Ramesh, whose grain shop beside the river was completely washed away in the monsoon flood.


> C Add under Left: Used stock loan to buy 2 flats in Pune · Add under Right: Shop & stock washed away in flood
N005 · Omkar looks at the two files and says, both owe more than twenty-five lakh rupees, so I will declare both of them wilful defaulters today. Wait — how many mistakes did Omkar just make in that one sentence?


> C Question prompt card: Omkar's sentence: 'Both owe > ₹25L → I will declare both wilful defaulters today.' How many errors?
N006 · He made two classic exam mistakes at once. First, Ramesh's flood loss is an honest business failure, never a wilful default — no matter how large the unpaid loan is. Second, a branch manager cannot declare anybody a wilful defaulter, not even Prakash. That power sits strictly with two senior committees, after formal notice and a hearing.


> C Reveal 2 red badges: 1. Honest flood loss ≠ Wilful Default · 2. Branch Manager CANNOT declare — Two Committees required
## Part 1 · What Makes a Default Wilful — All Five Acts

N007 · Under RBI's two thousand twenty-five Directions for Commercial Banks, wilful default is never declared for an isolated slip or genuine misfortune. The bank must establish that the default was intentional, deliberate, and calculated, backed by objective evidence.


> C Principle card: Intentional · Deliberate · Calculated (Para 5(1)–(2), id=13144) — Never isolated slips or genuine loss
N008 · RBI lists five specific acts that turn a borrower's default into a wilful default. Let us meet each of the five acts through a real file on Vaishali's desk, while keeping Ramesh's flooded grain shop beside them as our constant contrast.


> C Heading card: The 5 Wilful-Default Acts (Para 3(1)(xviii)(A)) vs. Honest Failure (Ramesh)
N009 · Act one is defaulting despite having the capacity to honour the obligation. Meet Kishor, whose engineering workshop holds healthy profits and cash reserves in another account, yet he simply refuses to pay Bhima Bank's instalments. Can pay, will not pay — that is act one.


> C Row 1 highlight: 1. Capacity to pay, yet defaults → Kishor (cash reserves present, refuses to pay)
N010 · Act two is diversion of funds. Meet Meena, who took a short-term working-capital limit for cloth inventory, used it to buy long-term factory land, and routed her sales through another bank without Bhima Bank's prior written permission.


> C Row 2 highlight: 2. Diversion of funds → Meena (short-term WC used for long-term land; routed via another bank)
N011 · Notice what diversion covers under RBI's rule: using short-term working capital for long-term purposes, creating assets other than what was sanctioned, transferring funds to subsidiaries or group companies without approval, investing in other entities without approval, routing funds through another lender without written permission, or any unaccounted shortfall in deployment.


> C Detail card: Diversion of Funds (Para 3(1)(vii)): Short-term→long-term · Unsanctioned assets · Group transfers · Unapproved equity/debt · Routing via another bank · Unaccounted shortfall
N012 · Act three is siphoning of funds, which is what Prakash did when he used yarn-stock money to buy residential flats in Pune. Look at the clean difference between diversion and siphoning: in diversion, money is misused within business or group channels; in siphoning, borrowed money is used for purposes completely unrelated to the borrower's operations.


> C Row 3 highlight: 3. Siphoning of funds → Prakash (unrelated to borrower's operations: personal flats) · Contrast box: Diversion = wrong business/group use vs. Siphoning = unrelated to operations
N013 · Act four is disposing of or removing secured assets without the lender's approval. Meet Sandeep, who quietly sold the hypothecated power-loom machines in his shed without telling Bhima Bank. Whether the security is movable machinery or immovable property, selling or removing it without the bank's permission triggers wilful default.


> C Row 4 highlight: 4. Disposing of secured movable/immovable assets without approval → Sandeep (sold hypothecated looms)
N014 · Act five is often missed because older books listed only four acts. Meet Harsha, who promised to infuse forty lakh rupees of promoter equity so the bank would grant a concession. She had the ability to bring in that equity, yet broke her promise. Failing an equity-infusion commitment despite ability is act five.


> C Row 5 highlight: 5. Failing equity-infusion commitment despite ability → Harsha (broke ₹40L promoter-equity promise)
N015 · Now put Ramesh's flooded grain shop next to all five files. Did Ramesh have capacity to pay, divert, siphon, sell pledged stock, or break an equity promise? No — a natural disaster destroyed his shop. So Ramesh is a genuine defaulter, never a wilful defaulter.


> C Side panel (green): Ramesh (Flood loss) → None of the 5 acts → Genuine Default, NOT Wilful
## Part 2 · The Two Threshold Lines: Twenty-Five Lakh and One Crore

N016 · Now let us place the two big rupee lines side by side, because exam questions love swapping them. First, a borrower or guarantor who commits any of those five acts is classified as a wilful defaulter when the outstanding amount is twenty-five lakh rupees and above.


> C Two-line ladder card: ₹25 lakh and above → Wilful Defaulter (must prove 1 of 5 deliberate acts)
N017 · Second, what is a large defaulter? Under the same Directions, a large defaulter is a defaulter with an outstanding amount of one crore rupees and above, where either a suit has been filed, or the account has been classified as doubtful or loss. Unapplied interest is included when checking that one crore rupee mark.


> C Second line added: ₹1 crore and above (incl. unapplied interest) + Suit-filed OR Doubtful/Loss → Large Defaulter
N018 · Pause and test this on Ramesh's flooded grain shop. Ramesh owes one crore forty lakh rupees, and suppose his account has slipped into the doubtful category. Is Ramesh a large defaulter, a wilful defaulter, or both?


> C Quick check card: Ramesh: ₹1.40 crore · Doubtful · Flood loss → Large Defaulter / Wilful Defaulter / Both?
N019 · Ramesh is a large defaulter, because his doubtful balance is one crore rupees and above, but he is not a wilful defaulter. Never assume every large defaulter is wilful, and never assume every bad loan above twenty-five lakh rupees is wilful.


> C Answer reveal: Large Defaulter ONLY (≥ ₹1 cr & Doubtful) — NOT Wilful (genuine flood loss)
## Part 3 · Two Committees, Zero Overlap, and Every Day Count

N020 · Now we come to Omkar's second mistake. Who actually has the power to declare Prakash a wilful defaulter? RBI mandates a strict two-tier process inside the bank, with zero overlap between the two committees.


> C Flowchart header: Two-Tier Due Process — Branch Manager has ZERO power to declare
N021 · Tier one is the Identification Committee. Normally, it is chaired by a Whole-Time Director other than the Managing Director and CEO, along with two senior officials not more than two ranks below. Below a Board-approved threshold, an officer just below Whole-Time Director chairs it with two senior officials.


> C Box 1: Tier 1: Identification Committee — WTD (not MD & CEO) + 2 senior officials (below threshold: officer just below WTD + 2 senior officials)
N022 · Tier two is the Review Committee. Normally, it is chaired by the Managing Director and CEO, along with two independent or non-executive directors. Below the Board-approved threshold, a Whole-Time Director chairs it with two senior officials. And here is the key rule: no member of the Identification Committee can sit on the Review Committee.


> C Box 2: Tier 2: Review Committee — MD & CEO + 2 Independent/Non-Exec Directors (below threshold: WTD + 2 senior officials) · Red callout: NO overlapping members!
N023 · Now trace the exact clock from the day an account turns non-performing. First, the bank must examine every non-performing account of twenty-five lakh rupees and above and complete wilful defaulter classification within six months of the account turning non-performing.


> C Timeline strip — Step 1: NPA ≥ ₹25L → Complete classification within 6 MONTHS (Para 6(2))
N024 · Second, if the Identification Committee sees prima facie evidence, it issues a Show Cause Notice disclosing all relied-upon materials, and gives the borrower, promoter, or guarantor twenty-one days to submit a written reply.


> C Step 2: Identification Committee → Show Cause Notice (full material) → 21 DAYS to reply (Para 5(4))
N025 · Third, after considering that reply, if the Identification Committee still proposes wilful defaulter classification, it sends its written reasons to the borrower, who gets fifteen days to submit a written representation to the Review Committee.


> C Step 3: Proposal with written reasons → 15 DAYS for written representation to Review Committee (Para 5(7))
N026 · Fourth, the Review Committee must give an opportunity for a personal hearing, and then pass a reasoned order. One sharp detail to remember: because this is an in-house proceeding, the borrower has no right to be represented by a lawyer during the hearing.


> C Step 4: Review Committee → Personal hearing (NO right to a lawyer — in-house) → Reasoned order (Para 5(9)–(11))
N027 · Fifth, once declared, the bank reports both suit-filed and non-suit-filed wilful defaulters every month to all four Credit Information Companies, with each director's Director Identification Number included mandatorily.


> C Step 5a: Monthly reporting to all 4 CICs (suit-filed & non-suit-filed; DIN mandatory) (Para 12(1), 18(2))
N028 · And later, once the balance drops below twenty-five lakh rupees or is settled in full, the bank must notify all four bureaus to remove the name promptly, and not later than thirty days.


> C Step 5b: Removal notice to all 4 CICs ≤ 30 DAYS once eligible (Para 12(2))
N029 · Let us work one date sum together on your basic exam calculator so these day counts stick for good. Suppose Prakash's account turns non-performing on ten April two thousand twenty-six, with forty-two lakh rupees outstanding.


> C Worked Sum 1 card: NPA Date: 10 Apr 2026 (₹42L) · Find: (a) 6-month deadline · (b) 21-day SCN close if SCN issued 15 Jun 2026 · (c) 15-day Review reply if proposed 15 Jul 2026
N030 · First, add six months to ten April two thousand twenty-six. That gives ten October two thousand twenty-six as the bank's outer date to complete classification.


> C Step (a): 10 Apr 2026 + 6 months = 10 Oct 2026
N031 · Second, suppose the Identification Committee issues its Show Cause Notice on fifteen June two thousand twenty-six. June has thirty days. On your calculator, press thirty minus fifteen equals fifteen days remaining in June. Now press twenty-one minus fifteen equals six. So the twenty-one-day reply window closes on six July two thousand twenty-six.


> C Step (b) calculator presses: 30 − 15 = 15 days in Jun · 21 − 15 = 6 → 6 Jul 2026
N032 · Third, suppose the Identification Committee sends its proposal with reasons on fifteen July two thousand twenty-six. Add fifteen days: fifteen plus fifteen equals thirty. So the borrower has until thirty July two thousand twenty-six to send a written representation to the Review Committee.


> C Step (c) calculator presses: 15 + 15 = 30 → 30 Jul 2026
N033 · Now your turn with your basic calculator. Sandeep's sixty lakh rupee account turns non-performing on fifteen May two thousand twenty-six, and his Show Cause Notice goes out on eighteen July two thousand twenty-six. Find the six-month deadline and the twenty-one-day notice closing date. Remember July has thirty-one days. Take eight seconds.


> C Learner Sum 2 card: NPA: 15 May 2026 (₹60L) · SCN: 18 Jul 2026 (Jul has 31 days) · Find: (1) 6-month deadline · (2) 21-day SCN end date
N034 · Let us check your two dates. Six months from fifteen May two thousand twenty-six is fifteen November two thousand twenty-six. For the notice period, press thirty-one minus eighteen equals thirteen days left in July, then twenty-one minus thirteen equals eight. So the twenty-one-day window ends on eight August two thousand twenty-six.


> C Reveal answers: (1) 15 Nov 2026 · (2) 31 − 18 = 13; 21 − 13 = 8 → 8 Aug 2026
N035 · And one quick bonus check on that same file: if Sandeep pays his compromise settlement in full on twelve January two thousand twenty-seven, press thirty-one minus twelve equals nineteen days left in January, and thirty minus nineteen equals eleven. So the bank must notify all four bureaus by eleven February two thousand twenty-seven.


> C Bonus check: Full settlement 12 Jan 2027 + 30 days → 31 − 12 = 19; 30 − 19 = 11 → 11 Feb 2027
## Part 4 · Penal Measures, Compromise Settlements, Directors, and Guarantors

N036 · Once a person lands on the List of Wilful Defaulters, what real-world penalties bite? First, no lender can grant any additional credit facility to a listed wilful defaulter, and that bar continues for one year after the name is removed from the list.


> C Penal Bars card — Bar 1: NO additional credit facility while on LWD + 1 YEAR after removal (Para 7(3))
N037 · Second, no lender can grant any credit facility for floating new ventures for five years after the name is removed from the list. Remember the pair cleanly: one year after removal for any additional credit, and five years after removal for floating new ventures.


> C Bar 2: NO credit for floating NEW VENTURES for 5 YEARS after removal from LWD (Para 7(3))
N038 · Third, a listed wilful defaulter is ineligible for loan restructuring, unless the defaulting promoter is replaced or delinked. Banks also put a loan covenant stopping borrowers from inducting any listed wilful defaulter onto their board of directors.


> C Bars 3 & 4: NO restructuring (unless promoter replaced) · Board covenant barring LWD persons (Para 7(3)–(4))
N039 · Fourth, what about publishing photographs in newspapers? Faizan asks Vaishali if he can print Prakash's photo in the local paper tomorrow morning. Vaishali says no — banks may publish photographs of declared wilful defaulters strictly under a non-discriminatory Board-approved policy that clearly sets out the criteria, never at a branch official's whim.


> C Bar 5: Photographs → ONLY per a non-discriminatory Board-approved policy (Para 4 & 7(2))
N040 · Fifth, watch a favourite exam trap on compromise settlements. If a wilful defaulter settles by compromise, the name is removed only after full payment of the compromise amount. A part payment that merely drops the balance below twenty-five lakh rupees does not remove the name, and criminal proceedings continue even after removal.


> C Removal Rules 1 & 2: 1. Compromise → remove ONLY after FULL payment (part payment < ₹25L does NOT remove) · 2. Criminal cases continue after removal (Para 7(1), 13)
N041 · Also, before transferring or selling any defaulted loan of twenty-five lakh rupees and above to another entity, the bank must complete its internal wilful-default examination. A loan transfer is never treated as recovery.


> C Rule 3: 3. Loan transfer ≥ ₹25L → internal wilful-default check mandatory first; transfer ≠ recovery (Para 14)
N042 · And if a company changes management under the Insolvency and Bankruptcy Code or a resolution framework, the company's name is removed from the list, while the penal bars still continue on the erstwhile promoters and directors.


> C Rule 4: 4. IBC / resolution change of management → company removed, penal bars stay on erstwhile promoters/directors (Para 15)
N043 · Now check who inside a company is shielded and who is caught. Promoters and whole-time directors are covered directly. Independent, nominee, and other non-whole-time directors cannot be declared wilful defaulters unless consent or connivance is proved, or they learned of it from board minutes and failed to record their objection.


> C Directors & Guarantors card — Top: Independent / Nominee / Non-WTD Shield (Para 5(14)): Liable ONLY if consent/connivance OR aware from Board minutes and failed to record objection
N044 · What about guarantors? Under Section one hundred twenty-eight of the Indian Contract Act, eighteen seventy-two, a guarantor's liability is coextensive with the principal borrower. Once the bank invokes the guarantee, it can proceed directly against the guarantor without first exhausting remedies against the borrower.


> C Bottom part 1: Guarantors (Para 10): Sec 128 Indian Contract Act, 1872 — coextensive & immediate on invocation without exhausting borrower remedies
N045 · And if a guarantor with sufficient means refuses to honour an invoked guarantee, disposes of secured assets without approval, or breaks an equity-infusion commitment despite ability, that guarantor too can be declared a wilful defaulter.


> C Bottom part 2: Guarantor Wilful Default (Para 3(1)(xviii)(B)): Refuses despite means · Disposes secured assets · Fails equity commitment
## Part 5 · Non-Cooperative Borrowers — An Older-Papers Trap Card

N046 · Now let us clear up the biggest confusion on the syllabus: Non-Cooperative Borrowers. Look closely at what happened in July two thousand twenty-four. When RBI issued its Master Direction on Wilful Defaulters and Large Defaulters, Paragraph two sub-para five expressly repealed the December two thousand fourteen circular on Non-Cooperative Borrowers.


> C Trap Card (amber border): NON-COOPERATIVE BORROWERS — REPEALED 2014 RULE (id=12713 Para 2(5) repealed DBR.No.CID.BC.54/20.16.064/2014-15)
N047 · So treat Non-Cooperative Borrowers strictly as an older rule of twenty fourteen, asked in older papers — never as today's active rule. If an older exam question still asks about that twenty fourteen framework, remember these four facts.


> C Sub-banner: Older rule of 2014, asked in older papers — NEVER today's live rule
N048 · Under that repealed twenty fourteen circular, the cut-off was five crore rupees and above in aggregate fund-based and non-fund-based facilities. It targeted borrowers who deliberately obstructed the bank by refusing information, denying asset inspection, or blocking takeover of security.


> C Bullets 1 & 2: Cut-off: ≥ ₹5 crore (aggregate fund + non-fund) · Trigger: deliberately obstructing info, inspection, or security takeover
N049 · Under that same repealed framework, banks reported non-cooperative borrowers quarterly to CRILC, reviewed the list half-yearly at the Board, and had to make higher provisioning at substandard rates on any new loans granted to them.


> C Bullets 3 & 4: Reporting: quarterly to CRILC + half-yearly Board review · Penalty: substandard-rate provisioning on new loans
N050 · Keep your three thresholds cleanly separated in one glance: twenty-five lakh rupees is today's wilful defaulter line, one crore rupees is today's large defaulter line, and five crore rupees was the repealed twenty fourteen non-cooperative borrower line from older papers.


> C Threshold Ladder: ₹25L = Wilful Defaulter (live) · ₹1 cr = Large Defaulter (live) · ₹5 cr = Non-Cooperative Borrower (repealed 2014 rule)
## Part 6 · Fresh Five-Question Exam Case — Panchaganga Bank, Sangli

N051 · Now let us test everything on a fresh five-question exam case at a new branch. Welcome to Panchaganga Bank, Sangli branch. Branch Manager Sunanda and credit officer Pravin are reviewing Kadam Cold Storage, run by promoter Madhavrao, with sixty-eight lakh rupees outstanding.


> C Case header: Panchaganga Bank, Sangli — Kadam Cold Storage (Promoter: Madhavrao · ₹68 lakh NPA on 10 Mar 2026)
N052 · The account turned non-performing on ten March two thousand twenty-six. During inspection, Pravin discovers Madhavrao quietly sold the hypothecated cooling compressors without telling the bank. Meanwhile, independent director Bhosale recorded his written objection in the board minutes, and personal guarantor Gaikwad has plenty of assets yet refuses to pay after invocation.


> C Case facts: 1. Sold hypothecated compressors without approval · 2. Independent director Bhosale recorded dissent in minutes · 3. Guarantor Gaikwad has means, refuses after invocation
N053 · Now suppose on twenty October two thousand twenty-six — more than seven months after non-performing date — Sunanda directly emails CIBIL to tag Madhavrao as a wilful defaulter without any committee notice. Let us answer five exam questions on this case, one by one.


> C Add fact 4: 4. On 20 Oct 2026 (>7 months), BM Sunanda emails CIBIL directly without committee or SCN
N054 · Question one: does sixty-eight lakh rupees cross the wilful defaulter threshold, and which of the five wilful-default acts did Madhavrao commit? Take five seconds.


> C Q1: ₹68L ≥ threshold? Which of the 5 acts?
N055 · Yes — sixty-eight lakh rupees is well above the twenty-five lakh rupee threshold, and selling hypothecated compressors without bank approval is act four, unauthorized disposal of secured movable assets.


> C A1: Yes (≥ ₹25L) · Act 4: Unauthorized disposal of secured movable assets
N056 · Question two: spot two procedural violations committed by Branch Manager Sunanda on twenty October two thousand twenty-six. Take five seconds.


> C Q2: Name 2 procedural violations by BM Sunanda on 20 Oct 2026.
N057 · First, she missed the mandatory six-month examination window — six months from ten March ended on ten September two thousand twenty-six. Second, a branch manager has zero power to declare a wilful defaulter; she bypassed both the Identification Committee's twenty-one-day Show Cause Notice and the Review Committee's reasoned order.


> C A2: 1. Missed 6-month window (ended 10 Sep 2026) · 2. BM cannot declare — bypassed Identification Committee (21-day SCN) & Review Committee
N058 · Question three: can independent director Bhosale be declared a wilful defaulter? Take five seconds.


> C Q3: Can independent director Bhosale be declared a wilful defaulter?
N059 · No. An independent director is shielded unless consent or connivance is proved, or he failed to record objections after learning of the default from board minutes. Bhosale recorded his written dissent, so he is protected.


> C A3: NO — recorded dissent in Board minutes (protected under Para 5(14))
N060 · Question four: must Panchaganga Bank first exhaust all legal remedies against Kadam Cold Storage before proceeding against personal guarantor Gaikwad? Take five seconds.


> C Q4: Must bank exhaust remedies against borrower before proceeding against guarantor Gaikwad?
N061 · No. Under Section one hundred twenty-eight of the Indian Contract Act, eighteen seventy-two, guarantor liability is coextensive and immediate on invocation. Since Gaikwad has sufficient means and refuses to pay, he too can face wilful defaulter proceedings.


> C A4: NO — Sec 128 Contract Act: coextensive & immediate on invocation; wilful default applies to Gaikwad
N062 · Question five: if Madhavrao is later properly listed as a wilful defaulter and then settles in full so his name is removed on one March two thousand twenty-seven, until what dates is he barred from additional credit and from floating new ventures? Take five seconds.


> C Q5: Removed 1 Mar 2027 → Bar end dates for (a) additional credit and (b) new ventures?
N063 · One year after removal for any additional credit — so until one March two thousand twenty-eight. And five years after removal for floating new ventures — so until one March two thousand thirty-two.


> C A5: Additional credit: 1 Mar 2028 (+1 yr) · New ventures: 1 Mar 2032 (+5 yrs)
## Part 7 · Five Quick-Fire Checks and Next-Class Homework

N064 · Before we close, five rapid exam checks — answer each before the reveal. Check one: what is the threshold for a large defaulter, and does it include unapplied interest?


> C Quick Check 1: Large defaulter threshold? Includes unapplied interest?
N065 · One crore rupees and above — suit-filed or classified as doubtful or loss — and yes, unapplied interest is included.


> C Reveal 1: ≥ ₹1 crore (suit-filed OR doubtful/loss), incl. unapplied interest
N066 · Check two: during a Review Committee personal hearing, can the borrower insist on bringing a lawyer to argue the case?


> C Quick Check 2: Right to a lawyer at Review Committee hearing?
N067 · No — it is an in-house proceeding, so there is no right to be represented by a lawyer.


> C Reveal 2: NO — in-house proceeding, no right to lawyer (Para 5(10))
N068 · Check three: a wilful defaulter owing forty lakh rupees makes a part payment of twenty lakh rupees under a compromise settlement, bringing the balance to twenty lakh rupees. Must the bank remove his name from the list?


> C Quick Check 3: ₹40L → ₹20L via part payment under compromise → Remove name?
N069 · No. Under a compromise settlement, the name is removed only after full payment of the entire compromise amount.


> C Reveal 3: NO — removal ONLY after FULL payment of compromise amount (Para 13)
N070 · Check four: if a company changes management under the Insolvency and Bankruptcy Code, does the bank remove the company from the list, and what happens to the old promoters?


> C Quick Check 4: IBC change of management → Company vs. Old promoters?
N071 · The company is removed from the list once management changes, but the penal bars continue on the erstwhile promoters and directors.


> C Reveal 4: Company removed · Penal bars continue on erstwhile promoters/directors (Para 15)
N072 · Check five: if an older exam question asks for the threshold of a Non-Cooperative Borrower, what figure do you mark, and what is that circular's status today?


> C Quick Check 5: Non-Cooperative Borrower threshold & current RBI status?
N073 · Five crore rupees and above — and remember, it was an older rule of twenty fourteen, repealed by RBI in July two thousand twenty-four.


> C Reveal 5: ₹5 crore (aggregate) — repealed 2014 circular (asked in older papers)
N074 · Here is your question for our next class: when a stressed borrower is still viable — or when it is not and you must recover — what restructuring and legal recovery tools are on the bank's table: Lok Adalat, Debt Recovery Tribunals, SARFAESI, and RBI's seven June two thousand nineteen framework?


> C Homework card: Next Class (C27): Recovery & Restructuring — Lok Adalat · DRT · SARFAESI · RBI 7 Jun 2019 Framework
N075 · We will unpack every one of them next time. Keep your ledger clean, and I will see you in the next class.


> C Closing card: CAIIB ABM · Lesson C26 Complete