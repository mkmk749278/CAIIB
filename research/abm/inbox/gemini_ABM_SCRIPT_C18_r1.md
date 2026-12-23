# C18 · "Loan Papers, Limitation, and Guarantors" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (including 23 Dec Pace rules) + model_script_A02.md + story_C.md + C_status.md + gemini_ABM_PLAN_C_r1_part2.md §C18

- Plan: gemini_ABM_PLAN_C_r1_part2.md §C18 + C_status.md (wins over plan: do not teach director guarantee commission, security-owner-must-guarantee, or Rs 5 crore legal audit as current RBI rules) + bank.csv C5.1–C5.2. Course order: C17 → C18 → C19.

- Syllabus: C5.1 (Documentation and Law of Limitation — matching loan papers to facility types, demand promissory note, letter of continuity, term loan agreement, Indian Stamp Act 1899 section 35 proviso (a) unstamped promissory note trap, execution and title-deed review, RBI 30-day release of original property documents and Rs 5,000/day compensation, Limitation Act 1963 Articles 19/21/35/55/62, restarting limitation before expiry via sections 18 and 19, reviving time-barred debt after expiry via Indian Contract Act 1872 section 25(3)), C5.2 (Third-Party Guarantees — Indian Contract Act 1872 sections 126 to 147: nature of guarantee, co-extensive liability, continuing guarantee and revocation, discharge by variance/release/compounding/loss of security vs mere forbearance, rights of surety after payment: subrogation, benefit of securities, implied indemnity, and co-surety contribution).

- Facts & Proof: from_gemini_ABM_SCRIPT_C18_r1_part2.md, rows cited as [F1]–[F16]. Sums: all date and rupee sums verified by two independent methods with basic 8-function exam calculator key presses where applicable.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Loan Papers, Limitation & Third-Party Guarantees (Limitation Act, 1963 · Indian Contract Act, 1872 · Indian Stamp Act, 1899 · RBI Responsible Business Conduct Directions, 2025) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), continuing Module C's story. Branch Manager Vaishali (20 years in credit), new credit officer Omkar (3 months at the credit desk), and field officer Faizan prepare the loan papers for Sarang Pumps Private Limited (Shiroli industrial area; Mr. Mohite and daughter Tejal; honest, growing farm-pump maker with sales Rs 20 crore, paid-up capital Rs 500 lakh, TNW Rs 650 lakh, taking a Rs 1 crore term loan for a new winding machine). The three-year-two-month stale promissory note belongs to an old separate small-trader file (Kamble Hardware) that drops out of the steel cabinet — never Sarang Pumps. Case study near the end uses fresh faces at Pravara Bank's Solapur branch: Milind (Branch Manager), Snehal (Credit Officer), Pratap (Proprietor, Pratap Agro Tools), and Shirish (third-party guarantor). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Section 18 acknowledgement vs Section 25(3) fresh promise to pay — before expiry vs after expiry (N043–N047); (b) Resetting the 3-year clock from the date the acknowledgement is signed, never from the old expiry date (N048–N053); (c) Unstamped promissory note cannot be cured by paying a penalty under Stamp Act section 35 proviso (a) (N020–N022); (d) Co-extensive liability under Contract Act section 128 — bank can proceed against guarantor directly without suing borrower or selling collateral first (N058–N060); (e) Binding contract to give time (section 135, discharges surety) vs mere forbearance to sue (section 137, does NOT discharge surety) (N069–N073); (f) Co-sureties with unequal caps share equally up to their respective limits under section 147, not in proportion to their caps (N081–N085).

- Memory hooks (4, all original to this lesson): (1) "Three years on the note, twelve on the brick" (N037); (2) "Before it dies, sign or pay; after it dies, only a fresh written promise brings it back" (N047); (3) "Sign a deal to wait, surety walks; simply wait without a deal, surety stays" (N073); (4) "Equal shares first, cap stops the smaller pocket" (N085).

- Holds: single-item checks 5 s; two-part checks 7 s; date/rupee sums 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, DPN, AOD); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: Pledge, Hypothecation, Assignment, Lien, and Mortgage mechanics (taught next class, C19); Letter of Credit and Bank Guarantee non-fund-based limits (other lessons); outdated rules not in current RBI Directions (director guarantee commission, security-owner-must-guarantee, Rs 5 crore legal audit).

- Length: ~4,270 spoken words, 118 lines, ~32 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C18_r1_part2.md) accompanies this script with script_check.py PASS output, the verified Facts table, full bank.csv C5.1 & C5.2 coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Loan Paper Match Card · Three-Year vs Twelve-Year Timeline · Before-Expiry vs After-Expiry Gate · Guarantor Liability, Discharge & Rights Map.

## Warm-up

N001 · At Bhima Bank's Kolhapur branch, Omkar pulls open the steel cabinet to fetch blank loan papers for Sarang Pumps, and an old dusty folder slips right onto his shoe.

> 1 S: title card "Loan Papers, Limitation, and Guarantors" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · Inside is a demand promissory note from an old trader account, Kamble Hardware, dated three years and two months ago, and nobody ever took a fresh letter from the borrower.

> 1 S: Kolhapur credit desk · Omkar holding old Kamble Hardware folder · calendar stamp showing 3 years 2 months elapsed

N003 · Omkar looks up at Branch Manager Vaishali and asks the question every branch officer dreads: can the bank still take Kamble Hardware to court on this paper?

> 1 N: "3 years 2 months old · No fresh letter · Can the bank still sue?"

N004 · Pull your chair beside the steel cabinet in Kolhapur; a single missed signature can turn a good loan into a paper nobody can sue on.

> 1 S: Vaishali placing a clean set of Sarang Pumps loan folders on the desk

N005 · At the end of our last class, we asked which exact legal papers and third-party guarantee clauses let a bank actually enforce recovery in court after a loan is sanctioned.

> 1 N: "From sanction letter to enforceable recovery in court"

N006 · Today Vaishali lays out the fresh loan papers for Sarang Pumps's one-crore-rupee winding-machine loan, and we see how the right paper, the limitation clock, and a solid guarantee answer that exact question.

> 1 C: "Sarang Pumps Pvt Ltd · Rs 1 crore Term Loan · Winding Machine"

N007 · By the end of this class, you will match each loan to its core paper, work out any limitation deadline with confidence, and know exactly when a guarantor stays bound and when he walks free.

> 1 N: "Papers · Limitation clock · Third-party guarantor"

## Chapter One · Matching the Paper to the Loan

N008 · Before Omkar prints a single sheet, Vaishali asks him why a bank bothers with fresh legal papers at all when it has already issued a signed sanction letter.

> 1 S: Vaishali and Omkar at the desk with the sanction letter beside blank forms

N009 · The reason is simple: a sanction letter only records the bank's offer to lend on stated terms, whereas the executed loan papers prove in court that the borrower actually took the money and promised to repay it.

> 1 C: "Sanction letter = offer · Loan documents = enforceable proof of debt"

N010 · The first paper every branch officer meets is the Demand Promissory Note, or DPN for short, which is an unconditional written promise by the borrower to pay a fixed sum on demand.

> 1 C: "Loan Paper Match · Demand Promissory Note (DPN) → Demand loans, Cash Credit, Overdraft"

N011 · For a running facility like cash credit or an overdraft, a DPN alone is not enough, because money keeps flowing into and out of the account every week.

> 1 N: "Running account: credits flow in and out continuously"

N012 · Without a companion paper, the law could treat the borrower's early deposits as paying off the original promissory note, leaving later withdrawals uncovered, so the bank takes a Letter of Continuity alongside the DPN.

> 1 C: "Loan Paper Match · DPN + Letter of Continuity → Cash Credit / Overdraft"

N013 · For a fixed-schedule term loan like Sarang Pumps's one-crore-rupee machine loan, the bank instead takes a Term Loan Agreement setting out the instalment schedule, interest rate, and default terms, paired with the security deed we will study next class.

> 1 C: "Loan Paper Match · Term Loan Agreement → Fixed-schedule term loans · (Card also lists Bill Agreements & Indemnity Letters)"

N014 · Just then, Mr. Mohite and his daughter Tejal arrive from Shiroli to sign the papers for Sarang Pumps, and Omkar proudly slides a DPN and a Letter of Continuity across the table.

> 1 S: Mr. Mohite and Tejal seated across from Omkar; Vaishali stepping in gently

N015 · Vaishali catches his wrist with a quiet smile and swaps the folder: Sarang Pumps is taking a fixed-schedule term loan for one machine, not a running cash credit account, so it needs the Term Loan Agreement, not a Letter of Continuity.

> 1 N: "Fixed-schedule machine loan → Term Loan Agreement"

N016 · Quick check at the desk: a wholesaler runs a cash credit limit where deposits and withdrawals happen every week, and signs a demand promissory note. Which companion paper stops the bank's note from dying as soon as the first credits flow in?

> 1 N: "Running cash credit + DPN → Which companion paper?" · H: 5 s

N017 · That is the Letter of Continuity, which keeps the demand promissory note alive for the entire fluctuating balance.

> 1 G: "Letter of Continuity"

N018 · Now Mr. Mohite picks up a pen, and Vaishali stops him for a second to check the stamp duty on every sheet before ink touches paper.

> 1 S: Vaishali checking revenue stamps and non-judicial stamp paper before signature

N019 · Vaishali explains why a branch must verify stamp duty before the borrower signs, rather than trying to fix it later if the loan turns bad.

> 1 N: "Why stamp before execution?"

N020 · Under section thirty-five of the Indian Stamp Act of eighteen ninety-nine, a document that needs stamp duty cannot be admitted as evidence in court unless it is properly stamped.

> 1 C: "Indian Stamp Act, 1899 · Section 35 · Unstamped instrument inadmissible in evidence"

N021 · Careful here: for most ordinary loan agreements, if a branch forgets the stamp, the court can still let the bank cure the mistake later by paying the missing duty plus a penalty.

> 1 N: "Ordinary agreement → curable by duty + penalty"

N022 · Under the proviso to section thirty-five, that escape door is completely slammed shut for a promissory note or a bill of exchange: an unstamped or under-stamped promissory note can never be saved by paying a penalty.

> 1 C: "TRAP · Unstamped Promissory Note → CANNOT be cured by penalty (Stamp Act s. 35 proviso)"

N023 · Vaishali also checks that every blank space is filled in before signature, that papers are signed at or before disbursement, and that the title deeds and valuation report for any mortgaged property are verified before funds leave the branch.

> 1 C: "Execution basics · Fill all blanks · Sign before disbursement · Verify title deeds & valuation"

N024 · While Mr. Mohite signs, field officer Faizan walks in with a reminder from another file: a customer who fully repaid his personal housing loan twenty-six days ago is asking for his original sale deed.

> 1 S: Faizan handing Vaishali a closed housing-loan folder marked "Day 26"

N025 · Vaishali immediately tells Omkar to release those papers before the end of the week, because the Reserve Bank of India, or RBI, sets a strict post-repayment clock on banks.

> 1 N: "RBI rule on releasing original property documents"

N026 · Why did RBI step in? Because borrowers who had cleared every single rupee of their personal loans were still waiting months for branches to hand back their house papers and cancel registry charges.

> 1 N: "Why RBI stepped in: protect borrowers after full repayment"

N027 · Under RBI's directions on releasing movable and immovable property documents for personal loans, a bank must hand back all original title documents and remove registered charges within thirty days of full repayment or settlement. This thirty-day rule has come up in past exams.

> 1 C: "RBI Property Document Release · 30 days after full repayment / settlement"

N028 · If the bank delays beyond thirty days for its own fault, it must pay the borrower compensation of five thousand rupees for every single day of delay.

> 1 C: "Bank delay > 30 days → Rs 5,000 per day compensation"

N029 · And if the bank loses or damages the original documents, it must help the borrower get duplicate or certified copies and bear the entire cost, receiving an extra thirty days, making sixty days in all, before that daily five-thousand-rupee penalty starts.

> 1 C: "Lost / damaged originals → Bank bears duplicate cost · 60 days total before Rs 5,000/day"

N030 · Pause and test that stamping rule: a borrower signs a demand promissory note with no revenue stamp at all, and two years later the bank offers to pay ten times the duty as a penalty in court. Will the court admit that promissory note as evidence?

> 1 N: "Unstamped DPN + offer to pay 10× penalty → Admitted?" · H: 5 s

N031 · No. Under section thirty-five of the Indian Stamp Act, an unstamped promissory note cannot be cured by paying a penalty, so the court will reject it as evidence.

> 1 G: "No · Promissory notes cannot be cured by penalty"

## Chapter Two · The Three-Year Clock and How to Keep It Alive

N032 · Once Sarang Pumps's papers are neatly filed, Omkar picks Kamble Hardware's dusty folder back up and asks Vaishali why a valid signed loan paper should ever expire at all.

> 1 S: Omkar holding the old Kamble Hardware folder beside Vaishali's desk

N033 · Vaishali explains the reason behind the Limitation Act of nineteen sixty-three: the law does not allow old disputes to drag into court decades later when witnesses have moved on and ledgers are lost.

> 1 C: "Limitation Act, 1963 · Bars stale suits"

N034 · Notice one crucial distinction: once the limitation period runs out, the law bars the bank's legal remedy of suing in court, though the underlying debt itself is not wiped out.

> 1 N: "Limitation bars the remedy (court suit), not the debt itself"

N035 · Now let us place the three core clocks on the desk. First, for money lent or a demand promissory note, Articles nineteen, twenty-one, and thirty-five of the Schedule give the bank three years, starting from the date the loan is made or the date of the note itself, not from the day the borrower first misses an instalment.

> 1 C: "Limitation Clocks · Money lent / DPN → 3 years from date of loan or note (Arts. 19, 21, 35)"

N036 · Second, here is the classic exam trap: if the loan is secured by a mortgage on immovable property, Article sixty-two gives the bank twelve years to enforce payment against that mortgaged property, counting from the date the money sued for becomes due.

> 1 C: "Limitation Clocks · Mortgage suit → 12 years from when money becomes due (Art. 62)"

N037 · Keep one short phrase in mind: three years on the note, twelve on the brick.

> 1 G: "Three years on the note, twelve on the brick"

N038 · Third, for a continuing guarantee payable on demand, the three-year clock under Article fifty-five starts when the contract is broken, meaning when the bank demands payment from the guarantor while the debt is still live and the guarantor refuses.

> 1 C: "Limitation Clocks · Continuing guarantee → 3 years from demand & refusal while debt is live (Art. 55)"

N039 · Let us check Kamble Hardware's note together right now. The demand promissory note is dated ten April two thousand twenty-three, with no mortgage behind it.

> 1 B: "Teacher Sum · Kamble Hardware DPN: 10 April 2023 · Period: 3 years"

N040 · Let us work the last date in two ways. First, by calendar years: start at ten April two thousand twenty-three and step forward three full years, which lands cleanly on ten April two thousand twenty-six.

> 1 B: "Method 1: 10 Apr 2023 + 3 years = 10 Apr 2026"

N041 · Second, check it month by month: April twenty-three to April twenty-four is twelve months, to April twenty-five is twenty-four months, and to April twenty-six is thirty-six months. Since today is three years and two months after the note, the three-year window closed two months ago, and the bank can no longer sue on that note.

> 1 B: "Method 2: 12 + 12 + 12 = 36 months → Expired on 10 Apr 2026"

N042 · Omkar sighs and asks how branches keep five-year or seven-year cash credit accounts alive if a promissory note only lasts three years.

> 1 S: Omkar looking puzzled at the Limitation timeline

N043 · That brings us to the two ways to restart the clock before it expires, and the single way to revive it after it expires.

> 1 C: "Before Expiry (Limitation Act) vs After Expiry (Contract Act)"

N044 · First, before the three years run out, under section eighteen of the Limitation Act, if the borrower signs a written acknowledgement of liability, which banks call an Acknowledgement of Debt, or AOD, a fresh three-year period starts from the date that letter is signed.

> 1 C: "Before expiry · Limitation Act s. 18 · Written signed AOD → fresh 3 years from signing date"

N045 · Second, also before expiry, under section nineteen of the Limitation Act, if the borrower or an authorised agent makes a part-payment of principal or interest, AND an acknowledgement of that payment appears in the borrower's handwriting or signed writing, such as a signed cheque or pay-in slip, a fresh three-year period starts from the date of that payment.

> 1 C: "Before expiry · Limitation Act s. 19 · Part-payment + payer's signed writing → fresh 3 years from payment date"

N046 · Now suppose the branch missed the deadline, just like Kamble Hardware's three-year-two-month note: once the three years are over, an ordinary section eighteen acknowledgement letter is completely useless.

> 1 N: "After expiry: ordinary s. 18 AOD does NOT revive the clock"

N047 · The only way to revive a time-barred debt is section twenty-five sub-section three of the Indian Contract Act of eighteen seventy-two: a fresh written and signed promise by the borrower to pay that debt. Before it dies, sign or pay; after it dies, only a fresh written promise brings it back.

> 1 C: "After expiry · Contract Act s. 25(3) · Fresh written signed PROMISE to pay"

N048 · Your turn at the desk now, and take your time with the dates. A trader signed a demand promissory note on fifteen July two thousand twenty-three.

> 1 B: "Learner Sum · DPN date: 15 July 2023"

N049 · On twenty January two thousand twenty-five, he came to the branch and signed a valid written acknowledgement of debt. What is the new last date for the bank to file a suit on that note?

> 1 B: "AOD signed: 20 January 2025 · New last date to sue?" · H: 10 s

N050 · Let us work it two ways. First, check whether the letter came before expiry: fifteen July two thousand twenty-three plus three years gives fifteen July two thousand twenty-six.

> 1 B: "Step 1: Original expiry = 15 Jul 2023 + 3 yrs = 15 Jul 2026"

N051 · Twenty January two thousand twenty-five is well before fifteen July two thousand twenty-six, so section eighteen applies, and the fresh three-year clock runs from the signing date itself: twenty January two thousand twenty-five plus three years gives twenty January two thousand twenty-eight.

> 1 B: "Method 1: 20 Jan 2025 + 3 years = 20 January 2028"

N052 · Check it by counting months: from twenty January twenty-five to twenty January twenty-six is twelve months, to twenty January twenty-seven is twenty-four months, and to twenty January twenty-eight is thirty-six months.

> 1 B: "Method 2: 12 + 12 + 12 = 36 months → 20 January 2028"

N053 · Careful not to fall for the common trap of adding three years to the old expiry date of fifteen July twenty-six to get twenty-nine: section eighteen always resets the clock from the date the acknowledgement is signed.

> 1 G: "20 January 2028 · Always count from signing date, never old expiry"

## Chapter Three · The Third-Party Guarantor: Liability and Discharge

N054 · Back at Sarang Pumps's table, Mr. Mohite is about to sign a personal guarantee alongside the company's term loan agreement, and he pauses to ask Vaishali what that extra signature really binds him to.

> 1 S: Mr. Mohite pausing with his pen over the Guarantee Deed

N055 · Why do banks ask for a third-party guarantor even when the borrower is a healthy business? Because a guarantee adds a second pocket that stands behind the loan if the main borrower fails to pay.

> 1 C: "Indian Contract Act, 1872 · Sections 126–147 · Third-Party Guarantees"

N056 · Under section one hundred twenty-six of the Contract Act, a contract of guarantee is a contract to perform the promise, or discharge the liability, of a third person in case of his default.

> 1 C: "Section 126 · 3 Parties: Creditor (Bank), Principal Debtor (Borrower), Surety (Guarantor)"

N057 · Three people stand in this contract: the bank is the creditor, the borrower is the principal debtor, and the guarantor is the surety. By law a guarantee may be oral or written; banks take it in writing for proof in court.

> 1 N: "Law allows oral or written · Banks always take written for proof"

N058 · Now comes Mr. Mohite's sharp question: if Sarang Pumps ever missed an instalment, would Bhima Bank first have to sue the company and auction the winding machine before touching him?

> 1 S: Mr. Mohite asking Vaishali directly across the desk

N059 · Vaishali answers him plainly, and this is a classic exam trap: under section one hundred twenty-eight, the surety's liability is co-extensive with that of the principal debtor, unless the contract says otherwise.

> 1 C: "Section 128 · Co-extensive liability · Bank can demand from guarantor at once on default"

N060 · Co-extensive simply means equal in scope and standing side by side: the moment the borrower defaults, the bank does not have to exhaust its remedies against the borrower or sell the collateral first, and may go straight to the guarantor at once.

> 1 N: "No duty to sue borrower or sell security first"

N061 · What if the loan is not a single term loan, but a running cash credit account with dozens of withdrawals? Under section one hundred twenty-nine, a guarantee that extends to a series of transactions is called a continuing guarantee.

> 1 C: "Section 129 · Continuing guarantee covers a series of transactions"

N062 · Under section one hundred thirty, the guarantor can revoke a continuing guarantee at any time by giving notice to the bank, but only for future transactions; he remains fully bound for everything already drawn before the bank received his notice.

> 1 C: "Section 130 · Revocation stops FUTURE drawings only · Past balance stays bound"

N063 · Let us pause for a quick check on revocation. A guarantor signs a continuing guarantee for a ten-lakh-rupee cash credit limit. When the borrower has drawn six lakh rupees, the guarantor hands the branch a written notice revoking his guarantee. Later, the borrower draws another three lakh rupees and defaults. How much is the guarantor legally liable for?

> 1 N: "Limit Rs 10 lakh · Drawn Rs 6 lakh → Notice given → Draws Rs 3 lakh more · Liability?" · H: 5 s

N064 · Six lakh rupees. Under section one hundred thirty, revocation stops liability only for future transactions after the bank receives notice, so the six lakh rupees drawn earlier remains fully covered.

> 1 G: "Rs 6 lakh · Past drawings remain covered"

N065 · Now Omkar raises the reverse worry for any branch officer: once a guarantor has signed, the bank's own mistakes can accidentally set him free.

> 1 S: Omkar taking notes beside Vaishali

N066 · Why does the law free a guarantor at all? Because the guarantor agreed to carry a specific, known risk, and if the bank secretly changes that risk behind his back, it is unfair to keep him bound.

> 1 N: "Why discharge rules exist: bank cannot secretly alter the guarantor's risk"

N067 · First, under section one hundred thirty-three, any variance in the terms of the contract between the bank and the borrower made without the guarantor's consent discharges the guarantor for all transactions after that change.

> 1 C: "What Frees the Surety · s. 133: Variance in terms without consent (future transactions)"

N068 · Second, under section one hundred thirty-four, if the bank releases the principal debtor, or commits an act or omission whose legal effect is to discharge the debtor, the guarantor is discharged as well.

> 1 C: "What Frees the Surety · s. 134: Releasing the principal debtor"

N069 · Third, under section one hundred thirty-five, if the bank enters a binding contract with the borrower to compromise the debt, give him extra time to pay, or promise not to sue him, without the guarantor's assent, the guarantor is discharged.

> 1 C: "What Frees the Surety · s. 135: Binding contract to compound, give time, or not sue"

N070 · Fourth, under section one hundred forty-one, if the bank loses or parts with any security it held from the borrower when the guarantee was signed, without the guarantor's consent, the guarantor is discharged to the extent of the value of that security. Section one hundred thirty-nine similarly discharges him if the bank impairs his eventual remedy against the borrower.

> 1 C: "What Frees the Surety · s. 141: Losing/parting with security (discharged up to security's value) · s. 139: Impairing remedy"

N071 · Now hear the vital contrast. Omkar looks worried and tells Vaishali that on another small account, the branch simply waited four months after a missed instalment without signing any extension letter, hoping the trader would pay. Did that wait set the guarantor free?

> 1 S: Omkar checking an overdue ledger with a worried look

N072 · Vaishali reassures him right away: under section one hundred thirty-seven, mere forbearance by the bank to sue the borrower does not discharge the surety, unless the guarantee itself says otherwise.

> 1 C: "Does NOT Free the Surety · s. 137: Mere forbearance (passive waiting without binding deal)"

N073 · Keep this line steady in your head: sign a deal to wait, surety walks; simply wait without a deal, surety stays.

> 1 G: "Sign a deal to wait → surety walks (s. 135) · Simply wait → surety stays (s. 137)"

N074 · Check yourself on a partial-security trap. A borrower defaults on a twenty-lakh-rupee loan backed by gold worth six lakh rupees and a third-party guarantor. Without informing the guarantor, the branch returns the gold to the borrower. Is the guarantor freed from the entire twenty-lakh-rupee debt, or only up to six lakh rupees?

> 1 N: "Loan Rs 20 lakh · Gold Rs 6 lakh returned without consent · Discharged for Rs 20 lakh or Rs 6 lakh?" · H: 7 s

N075 · Only up to six lakh rupees. Under section one hundred forty-one, parting with security discharges the guarantor strictly to the extent of the value of that security, leaving him still liable for the remaining fourteen lakh rupees.

> 1 G: "Only Rs 6 lakh discharged · Rs 14 lakh remains payable"

## Chapter Four · When the Guarantor Pays: Subrogation, Indemnity, and Co-Sureties

N076 · Tejal has been listening quietly while her father signs, and she asks a very fair question: if a guarantor ever has to pay the bank out of his own pocket, what legal rights does he get in return?

> 1 S: Tejal asking Vaishali across the desk

N077 · Vaishali tells her the law does not leave an honest guarantor stranded: the moment he pays everything he is liable for, three strong statutory rights switch on in his favour.

> 1 C: "Surety's Rights After Paying · Subrogation · Indemnity · Co-Surety Contribution"

N078 · First is the right of subrogation under section one hundred forty: subrogation simply means stepping into the creditor's shoes, so the guarantor inherits every legal right the bank held against the borrower.

> 1 C: "Section 140 · Subrogation: surety steps into the bank's shoes"

N079 · Going hand in hand with that, under section one hundred forty-one, the paying guarantor is entitled to the benefit of every security the bank held against the borrower when the guarantee was made, whether or not the guarantor even knew that security existed when he signed.

> 1 C: "Section 141 · Benefit of every security held when guarantee was signed (even if unknown)"

N080 · Second, under section one hundred forty-five, every guarantee carries an implied promise by the borrower to indemnify the surety, meaning the borrower must repay whatever sum the surety rightfully paid under the guarantee, though not sums paid wrongfully.

> 1 C: "Section 145 · Implied indemnity: borrower must repay sums rightfully paid"

N081 · Third, what if two or more people guarantee the same debt as co-sureties? Under section one hundred forty-six, as between themselves, co-sureties must contribute equally to the whole debt.

> 1 C: "Section 146 · Co-sureties share the loss equally"

N082 · And here is the nuance that catches officers out: under section one hundred forty-seven, even if co-sureties are bound for different maximum limits, they still pay equally as far as the limits of their respective obligations permit, not in proportion to their limits.

> 1 C: "Section 147 · Unequal caps → pay EQUALLY up to each cap, NOT pro-rata"

N083 · Let us watch that work at the desk. Tejal imagines two friends guaranteeing a loan with different caps, ten lakh rupees for the first and twenty lakh rupees for the second, and the borrower defaults on twelve lakh rupees.

> 1 S: Tejal sketching the two-friend example on a notepad; Omkar guessing

N084 · Omkar immediately guesses a one-to-two ratio of four lakh and eight lakh rupees, and Vaishali gently taps the table: no, divide twelve lakh equally first to get six lakh each, check that six lakh fits inside both caps, and each friend pays six lakh rupees.

> 1 B: "Default Rs 12 lakh · Caps Rs 10L & Rs 20L → Equal split = Rs 6L each (both within caps)"

N085 · Hold that simple rule: equal shares first, cap stops the smaller pocket.

> 1 G: "Equal shares first, cap stops the smaller pocket"

N086 · One quick check before we step into a real branch case: a guarantor pays off a defaulted loan in full and only afterward learns that the bank also held a fixed deposit pledged by the borrower when the guarantee was signed. Can the guarantor claim the benefit of that fixed deposit even though he did not know about it earlier?

> 1 N: "Guarantor pays in full · Discovers pre-existing pledged FD he never knew of · Can he claim it?" · H: 5 s

N087 · Yes. Under section one hundred forty-one, the surety is entitled to the benefit of every security the creditor held when the guarantee was entered into, whether or not the surety knew of its existence.

> 1 G: "Yes · Section 141 covers securities even if unknown to surety"

## Case Study · Pravara Bank, Solapur Branch

N088 · Now step out of Kolhapur into a five-question exam-style case at Pravara Bank's Solapur branch, where Branch Manager Milind and Credit Officer Snehal are reviewing the accounts of Pratap, proprietor of Pratap Agro Tools, and his third-party guarantor, Shirish.

> 1 S: Pravara Bank, Solapur branch · Milind and Snehal reviewing Pratap Agro Tools files

N089 · Here are the facts. Three years and four months ago, Pratap signed a demand promissory note for fifteen lakh rupees, backed by a registered mortgage on his godown and a personal guarantee from Shirish, with no acknowledgement or part-payment taken since then.

> 1 C: "Case Facts · Rs 15 lakh DPN (3 yrs 4 mos old) + Registered Godown Mortgage + Shirish's Guarantee · No AOD/payment"

N090 · Last week, Pratap wrote and signed a plain letter to the branch stating, I hereby promise to pay Pravara Bank the entire fifteen lakh rupees owed on my past loan.

> 1 C: "Pratap's recent signed letter: explicit written promise to pay the Rs 15 lakh time-barred debt"

N091 · Two more facts sit on Milind's desk. On a separate machinery loan guaranteed by Shirish, Milind earlier signed a two-year repayment extension with Pratap without telling Shirish. On a separate personal housing loan Pratap closed thirty-five days ago, his original house sale deed still sits in the strongroom from branch delay.

> 1 C: "Machinery loan: signed 2-yr extension without Shirish · Personal housing loan: closed 35 days ago, deeds still held"

N092 · Question one of five. Three years and four months have passed since Pratap's demand promissory note with no acknowledgement. Even though the personal suit on the promissory note is time-barred, can Pravara Bank still file a suit to enforce the registered mortgage on Pratap's godown?

> 1 N: "Case Q1 · DPN 3 yrs 4 mos old · Can bank still sue on the registered mortgage?" · H: 5 s

N093 · Yes. Under Article sixty-two of the Limitation Act, a suit to enforce payment of money secured by a mortgage on immovable property has a twelve-year limitation period from when the money becomes due. The near miss is assuming the three-year promissory-note clock kills the mortgage too.

> 1 G: "Yes · 12 years for mortgage suit (Limitation Act Art. 62)"

N094 · Question two. Pratap's recent signed letter explicitly promises to pay the fifteen-lakh-rupee time-barred debt. Which exact legal provision revives Pravara Bank's right to sue Pratap personally on this debt?

> 1 N: "Case Q2 · Signed written promise to pay time-barred debt · Which legal provision?" · H: 5 s

N095 · Section twenty-five sub-section three of the Indian Contract Act of eighteen seventy-two. Do not mix it up with section eighteen of the Limitation Act, which works only when an acknowledgement is signed before the three-year clock expires.

> 1 G: "Indian Contract Act, 1872 · Section 25(3)"

N096 · Question three. On the separate machinery loan, Milind signed a binding two-year extension agreement with Pratap without Shirish's consent. Does Shirish remain legally liable as guarantor on that machinery loan?

> 1 N: "Case Q3 · Binding 2-year extension signed without Shirish · Still liable?" · H: 5 s

N097 · No, Shirish is discharged under section one hundred thirty-five of the Contract Act because the bank made a binding contract giving extra time without the surety's assent. Many pick section one hundred thirty-seven here, but that protects only passive waiting without a binding agreement.

> 1 G: "No · Discharged under Contract Act s. 135"

N098 · Question four, a short rupee sum on Pratap's closed personal housing loan. It has been thirty-five days since full repayment, and the delay is the branch's fault. How many days of delay attract RBI's daily compensation, and what is the total compensation payable so far?

> 1 B: "Case Q4 · 35 days elapsed · RBI limit: 30 days · Rate: Rs 5,000/day · Total payable?" · H: 10 s

N099 · Let us work it two ways. First, on a basic calculator, press three five minus three zero equals five days of delay, then press times five zero zero zero equals twenty-five thousand rupees.

> 1 B: "Method 1: 35 − 30 = 5 days · 5 × 5,000 = Rs 25,000"

N100 · Second, check by adding five thousand rupees for each day past day thirty: day thirty-one is five thousand, day thirty-two is ten thousand, day thirty-three is fifteen thousand, day thirty-four is twenty thousand, and day thirty-five is twenty-five thousand rupees. Watch out not to multiply all thirty-five days by five thousand; compensation runs only after the thirty-day window expires.

> 1 G: "5 days of delay · Rs 25,000 total compensation"

N101 · Question five. Suppose Pratap later defaults on a fresh guaranteed loan that is still well within limitation, and Shirish insists Pravara Bank must first auction Pratap's godown before asking Shirish for a single rupee. Is Shirish legally right?

> 1 N: "Case Q5 · Must bank auction godown before demanding from Shirish?" · H: 5 s

N102 · No. Under section one hundred twenty-eight of the Contract Act, the surety's liability is co-extensive with the borrower's, so Pravara Bank can demand payment from Shirish immediately on default. People often mistake a third-party guarantee for a last-resort backup that waits until all collateral is sold.

> 1 G: "No · Co-extensive liability (Contract Act s. 128)"

## Exam Practice Round

N103 · Now five quick past-exam-style questions on points neither our chapter checks nor the Solapur case touched.

> 1 N: "Exam Practice Round · 5 fresh questions"

N104 · Question one. Two years after signing a demand promissory note, a borrower deposits a cash part-payment at the counter, but the pay-in slip is signed only by the bank cashier, with no handwriting or signature of the borrower or his authorised agent. Does this payment restart the three-year limitation clock under section nineteen?

> 1 N: "Q1 · Cash part-payment · Slip signed only by cashier · Restarts s. 19 clock?" · H: 5 s

N105 · No. Section nineteen of the Limitation Act requires an acknowledgement of the payment to appear in the handwriting of, or in a writing signed by, the person making the payment or his authorised agent.

> 1 G: "No · Payer's handwriting or signed writing is mandatory (s. 19)"

N106 · Question two. True or false: under the Indian Contract Act of eighteen seventy-two, an oral guarantee is legally void in India. This Contract Act distinction has come up in past exams.

> 1 N: "Q2 · True or False: An oral guarantee is legally void under Contract Act?" · H: 5 s

N107 · False. Section one hundred twenty-six expressly states that a guarantee may be either oral or written; banks insist on written guarantees for proof in court, not because oral ones are void.

> 1 G: "False · Section 126 allows oral or written guarantees"

N108 · Question three, a quick co-surety sum where the smaller cap bites. Two co-sureties guarantee a loan with maximum caps of four lakh rupees for the first and ten lakh rupees for the second. The borrower defaults on a ten-lakh-rupee balance. How much must each co-surety pay?

> 1 B: "Q3 · Default Rs 10 lakh · Caps: Rs 4 lakh & Rs 10 lakh · Each pays?" · H: 10 s

N109 · Four lakh rupees from the first co-surety, and six lakh rupees from the second. Split ten lakh equally to get five lakh each; that passes the first surety's four-lakh cap, so stop him at four lakh and pass six lakh to the second. Check by adding back: four lakh plus six lakh equals ten lakh, both within their caps.

> 1 G: "Rs 4 lakh (first) and Rs 6 lakh (second) · Contract Act s. 147"

N110 · Question four. If a bank accidentally loses a borrower's original property title deed after full repayment of a personal loan, how many total days does the bank get to help arrange duplicate copies at its own cost before the five-thousand-rupee daily compensation kicks in? This RBI property-document rule has come up in past exams.

> 1 N: "Q4 · Bank loses original title deed · Total days before Rs 5,000/day penalty starts?" · H: 5 s

N111 · Sixty days in total: the standard thirty days plus an additional thirty days to assist in obtaining duplicate or certified copies at the bank's own cost.

> 1 G: "60 days total (30 + 30 additional days)"

N112 · Question five. A guarantor voluntarily pays off a debt that was already time-barred and legally unenforceable, without the borrower's consent. Can the guarantor force the borrower to reimburse him under the implied indemnity of section one hundred forty-five?

> 1 N: "Q5 · Guarantor voluntarily pays time-barred debt · Can he claim indemnity under s. 145?" · H: 5 s

N113 · No. Section one hundred forty-five covers only sums rightfully paid under the guarantee, not sums paid wrongfully when neither party was legally bound to pay.

> 1 G: "No · Section 145 covers only sums rightfully paid"

## Closing

N114 · Before we close Sarang Pumps's folder in Kolhapur, recall four anchors cleanly from memory: the normal limitation period for a promissory note, the limitation period for a mortgage suit, the Contract Act section that revives an already time-barred debt, and the number of days a bank gets to return original property documents after full repayment.

> 1 N: "Recall 4 anchors: DPN clock · Mortgage clock · Revival section · Property deed release days" · H: 8 s

N115 · Say them with me: three years on the note, twelve years on the mortgage, section twenty-five sub-section three of the Contract Act, and thirty days to release original property documents.

> 1 C: "3 years (DPN) · 12 years (Mortgage) · Contract Act s. 25(3) · 30 days (RBI deed release)"

N116 · One small habit for your desk tomorrow: pull a single live loan file at your branch and check the date on its demand promissory note or latest acknowledgement of debt against the three-year mark.

> 1 N: "Desk habit: check one live file's DPN / AOD date against 3 years"

N117 · And here is the question that opens our next class: documents prove the debt exists, so how do banks legally lock onto gold and stock or deposits and property through pledge, hypothecation, assignment, lien, and mortgage?

> 1 C: "Next Class Question · Pledge, Hypothecation, Assignment, Lien, and Mortgage"

N118 · Keep that three-year date check beside your rubber stamp in Kolhapur, and next time we follow Vaishali and Omkar into the strongroom to see how banks actually lock onto a borrower's security.

> 1 S: Vaishali locking Sarang Pumps's executed loan folder into the steel cabinet · end card
