# TWIN_01: KYC, money laundering, reports to FIU-IND: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_01.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A19b
N048: One: under Press Note Three, an entity or citizen of a country sharing a land border with India needs Government approval, and so does any investor whose beneficial owner, as the Prevention of Money Laundering Act, PMLA, defines it, is from such a country.
N073: No, only overseas funds or internal accruals. Write one clean rule beside it: country and beneficial owner first, then sector; downstream from foreign-owned never borrows domestically.
N110: Four checks: unlisted means FDI; clear land-border beneficial ownership; verify DPIIT startup; thirty lakh clears twenty-five lakh.

### bfm/A19c
N091: No: still a FEMA contravention. Keep one short line on the board: FIRC, KYC, ninety-day valuation, sixty to allot plus fifteen to refund.

### bfm/A20
N042: Every Banking Unit follows IFSCA's twenty twenty-two Anti-Money Laundering, Counter-Financing of Terrorism, and KYC Guidelines under PMLA.

### bfm/A21
N043: Not compoundable: a repeat within three years, an unquantifiable amount, a section thirty-seven-A case, or suspected money laundering.

### bfm/A22
N050: Never. RBI grants no legal waivers. Crypto services are excluded, while KYC, AML, local data storage, and the Digital Personal Data Protection Act, DPDP Act twenty twenty-three, stay mandatory.
N077a: December twenty twenty-five asked which uses of blockchain Indian banks have in international banking. Digitising trade documents and faster cross-border payments are true; limiting it to domestic KYC is the planted error.

### abm/A09
N023: Now Alka changes the test, and this is where officers lose marks. Dheeraj pulls one hundred active loan files to audit documentation. Thirty files have a late Know Your Customer, or KYC, update. Twenty files have a missing income proof. And ten files have both problems at the same time.
N025: Look closely at those ten files that have both late KYC and missing income proof. Farooq counted them once inside the thirty, and counted those same ten files a second time inside the twenty.

### abm/B02
N104: Let us put this entire lesson to work on a five-mark case study. Walk two streets down from Shanthi's regional office to Narmada Bank's Bengaluru Central Operations Hub, which processes retail loans and digital KYC for the state.

### abm/B09
N057: First, audit season arrives on top of monthly deposit targets, KYC remediation, and branch inspection prep. When there are simply too many expectations from the role set for one person to carry, Pareek calls it role overload.

### abm/B14
N039: Two-part check on Thomas–Kilmann. First, an auditor catches a teller bypassing a mandatory Know Your Customer check and halts the transaction firmly. Second, a manager stays out of a petty seating squabble during a half-day workshop so tempers can cool. Name the exact TKI mode for each.  [Check 2 (two parts): (a) Halting a KYC breach · (b) Stepping back from a trivial seating squabble — name both TKI modes]

### abm/B16
N033: For uniform rules like KYC or anti-money-laundering updates across ten thousand staff, self-paced Web-Based Training, or WBT, and short mobile micro-learning modules on the LMS work best because officers learn at their own pace. For interactive discussion on a brand-new RBI circular, Virtual Instructor-Led Training (VILT) connec

### abm/D07
N073a: One more habit belongs to the compliance risk of every branch, and that is the report about cash. A customer brings ten lakh rupees or more in cash. The report goes to the Government's financial intelligence unit in Delhi by the fifteenth of the next month.  [CTR: cash ₹10 lakh and above · to FIU-IND by the 15th of next month]
N073c: How fast must it go? Promptly, once the bank is satisfied that the transaction is suspicious. Older books say within seven working days. That limit was taken out in October twenty twenty-three, so do not wait for a seventh day.  [STR: promptly, once satisfied that it is suspicious · Old rule (till Oct 2023): within 7 working days]

### abfm/D15
N007: Second, somebody pays with her card at three in the morning, in a town where she's never been. The machine sees that in a thousandth of a second. It also scans for money laundering, and triggers far fewer false alarms than the old rule-based systems did.  [2 FRAUD and MONEY LAUNDERING: odd payments in milliseconds, fewer false alarms]

### brbl/A01
N023: Before Vikrant leaves the deposit counter, one rule there still puzzles him. Why did every new depositor at his old branch have to go through Know Your Customer, KYC for short, and Customer Due Diligence, CDD? One customer told him it is only there so that the government can open zero-balance accounts.  [Why does KYC / CDD exist?]
N092: The Banking Regulation Act of nineteen forty-nine and the Reserve Bank of India Act of nineteen thirty-four. SARFAESI is only for recovery. And KYC is there to keep out money laundering and terrorist financing, not to open zero-balance accounts.  [BR Act 1949 & RBI Act 1934 · SARFAESI = recovery · KYC = AML/CFT · Zero-balance = BSBDA]

### brbl/A15
N042: And beside it there is a second law, the Prevention of Money Laundering Act, P-M-L-A. It also has a five-year rule. The record of a payment is kept for five years from the payment. And the papers on who the customer is, for five years after his account is closed.  [PMLA, s. 12: transactions: 5 YEARS from the transaction · identity papers: 5 YEARS after the relationship ends]
N043: Until two thousand thirteen that was ten years. So ten is an old answer.  [Old PMLA: 10 years ✗]

### brbl/B01
N056: And if another law says something different? This Act goes first. Section seventy-one.  [s. 71: PMLA has OVERRIDING effect]

### brbl/B02
N003: The fish trader is already back on his boat. So we have a little time to find out what the law wants from us. It has one chapter for it, and the number of this chapter alone came three times. Chapter four.  [PMLA, CHAPTER IV: obligations of banking companies, financial institutions and intermediaries (reporting entities)]
N010: Can somebody be let off? Yes, but only by the Central Government. Not by the RBI.  [Exemption from Chapter IV: only the CENTRAL GOVERNMENT (✗ RBI, ✗ FIU-IND)]
N020: Leelavathi pulls out a thin book, the policy of the bank for all this. K-Y-C, know your customer. It stands on four legs.  [KYC POLICY: 4 elements]
N049: The company was found to have four failures. It didn't report suspicious transactions. And it has made Denzil the designated director as well.  [4 failures · Denzil = principal officer AND designated director]
N073: Now without the board. The four kinds of reporting entities, and the four legs of the policy.  [4 reporting entities? 4 KYC elements?]

### brbl/B02b
N004: For some transactions, an ordinary look isn't enough. The money laundering Act calls them specified transactions, in section twelve double A.  [s. 12AA: SPECIFIED TRANSACTION → ENHANCED DUE DILIGENCE (EDD)]
N017: And something separate, which is easily mixed up. How often must a bank look again at how risky its customers are? Once in six months at least.  [Risk categorisation REVIEW: at least once in 6 MONTHS (✗ not the KYC update: 2 / 8 / 10 years)]
N021: He decides whether it is a suspicious transaction and sends a report to F-I-U. S-T-R. And how quickly? Promptly. The old seven working days are gone since October twenty twenty-three.  [SUSPICIOUS TRANSACTION REPORT (STR): PROMPTLY · ✗ '7 working days' (removed 17 Oct 2023)]
N027: There's something in between, not blocked and not free, and it is new. The RBI wrote it down on the twenty-seventh of November twenty twenty-six. It is a must from the first of July twenty twenty-seven. A bank may begin earlier.  [KYC (Second Amendment) Directions, 27 Nov 2026 · DEBIT HOLD procedure · from 1 JULY 2027 (earlier if the bank chooses)]
N037: And if the Director of F-I-U has ordered the bank to submit a monthly progress report on its compliance improvements, it is due by the tenth of the following month.  [Compliance report ordered under s. 13: monthly, by the 10TH of the next month]
N040: If F-I-U sees something that breaks another law, tax for instance, it must pass it on. Not may.  [s. 66: may share · if another law is broken: SHALL share]

### brbl/B03
N004: The rule for it is rule three of the money laundering rules. The first number is ten lakh. Cash of more than ten lakh rupees, in or out, or the same in foreign money.  [RULE 3 · CASH transactions of MORE THAN ₹10 LAKH (or equivalent in foreign currency)]
N029: For a transaction, the clock starts on the day of the transaction. At home or abroad, cash or suspicious, it's all the same.  [TRANSACTION records: 5 years from the DATE OF THE TRANSACTION (domestic and foreign)]
N037: And suspicion waits for no fifteenth. Promptly. Many books still print seven working days, but that has been struck out since October twenty twenty-three.  [SUSPICIOUS: PROMPTLY · ✗ 'within 7 working days' (removed 17 October 2023)]
N050: Aside from routine FIU reports, sometimes an officer of the Enforcement Directorate summons the bank to produce records. That's section fifty of the Money Laundering Act. It counts like a court proceeding. So nobody may lie there.  [s. 50: SUMMONS, evidence · deemed a JUDICIAL PROCEEDING]

### brbl/B04
N004: Now, when do you actually have to check K-Y-C? Not for every person who walks in to ask for a pen — three moments are in the rule.  [CUSTOMER DUE DILIGENCE (CDD): when? (PML Rule 9)]
N009: And what you've found out goes into a big cupboard for all the banks. The Central K-Y-C Registry. Within ten days.  [Upload to CENTRAL KYC RECORDS REGISTRY (CKYCR): within 10 DAYS of starting the relationship]
N028: Say the three limits again: yearly credits, monthly withdrawals, and maximum balance.  [Small account: IN a year? OUT a month? BALANCE?]
N075: Lay your pen down. Four lines for the beneficial owner. Company, partnership, association, trust.  [4 lines?]

### brbl/B05
N004: Many people had gone to the Supreme Court and said, this Act is too hard. That the accused must prove his innocence. That one hardly gets bail. That one must answer the officer. This can't be right.  [Challenge: PMLA violates fundamental rights?]
N032: He isn't satisfied with what the authority decided. A bank that got a penalty from F-I-U isn't either. Both go to the same door. The Appellate Tribunal. Within forty-five days.  [APPELLATE TRIBUNAL (s. 26): appeal within 45 DAYS · from the Adjudicating Authority or the Director, FIU-IND]
N035: And here is the finest trap in this class. At the High Court, one may argue about the law, and also about the facts.  [s. 42 PMLA: question of LAW OR FACT]
N036: In another Act, FEMA, about foreign money, it's only about the law. The exam likes to set the two side by side.  [PMLA s. 42: LAW OR FACT · FEMA s. 35: LAW only]
N044: Five marks from Basrur, the old town on the river. The Basrur Traders Bank didn't report seven transactions. The director of F-I-U demands seven lakh rupees.  [Case · Basrur Traders Bank · penalty ₹7 lakh by Director, FIU-IND · order received 1 March 2027]

### brbl/B09
N009: But if it says five crore, one asks questions first. Whose is it, and what for? You learnt that at the beginning.  [₹5 crore presented by a minor → KYC, source, purpose checks first]

### brbl/B10
N042: Five marks from the river crossing. Gopal works at the Bantwal Ferry Bank. A teacher whom he has known for years, with all her papers in order, pays in a crossed cheque of ninety thousand.  [Case · Bantwal Ferry Bank · Gopal · a teacher, KYC complete · crossed cheque ₹90,000]

### brbl/B13
N048: One comparison that is asked. In the law against money laundering, the High Court may look at the facts as well. Here only at the law.  [PMLA appeal to High Court: LAW or FACT · FEMA: only LAW]

### brbl/D19
N052: Third. It looks suspicious. A night watchman wants to borrow a crore in the company's name.  [✗ 3. SUSPICIOUS: should have ASKED]
N082: Beyond the objects it's void. What's public, you're taken to know, and that protects the company. What's inside, you may assume, and that protects you. But not if you knew better. Not with a forgery, or when it looked suspicious. And not if you'd never read the articles.

### brbl/D21
N067: And an individual who indirectly holds ten per cent or more has to declare it too. He's called a significant beneficial owner.  [holds 10 % or more INDIRECTLY = SIGNIFICANT BENEFICIAL OWNER → must DECLARE]

### ppb/A01
N033: So far we spoke of one bank. But banks are not all alike, says Gowri. By the work they do, one kind does nearly everything: small accounts, big companies, and even buying and selling investments for customers. That is universal banking. The opposite is narrow banking. It puts the deposits only into very safe things, such as gove  [By work: universal (nearly everything) ↔ narrow (deposits only into very safe assets)]

### ppb/A01b
N053: Thimmaiah gently stops her. Large cash payments for outside products are hard to trace, so RBI drew a line. When a bank sells third-party products as an agent, any transaction of fifty thousand rupees and above needs account debit or cheque, plus Permanent Account Number, or PAN, verification.  [Third-party products (RBI KYC Directions, 2025) >= ₹50,000: account debit/cheque + PAN (NO cash)]

### ppb/A03
N009: So if Nagaraj's cash came from crime, asks Keerthana, how does he spend it without getting caught? In three stages, says Gowri, always in one fixed order. That order has come up again and again in past exams.  [Three stages of money laundering · strict chronological order]
N026: India's legal framework for Anti-Money Laundering and Combating the Financing of Terrorism stands on two pillars: the Prevention of Money-Laundering Act of two thousand two, called PMLA, and the Prevention of Money-Laundering Maintenance of Records Rules of two thousand five.  [India's AML/CFT framework: PMLA, 2002 + PML (Maintenance of Records) Rules, 2005]
N027: Notice the date gap, because PMLA has come up in past exams many times. The Act carries the year two thousand two, yet it came into force on first July two thousand five.  [PMLA, 2002 (Act 15 of 2003) · Came into force: 1 July 2005]
N028: For commercial banks, the Reserve Bank of India turns that law into daily Know Your Customer rules. An old book still names the rules of twenty sixteen. RBI replaced them in November twenty twenty-five.  [RBI Commercial Banks KYC Directions, 2025 · Repealed 2016 Master Direction (28 Nov 2025)]
N030: Keerthana points at the money changer across the road. Is he covered too? Yes, says Gowri. PMLA calls him an authorised person, somebody whom RBI has allowed to deal in foreign money. And it takes that meaning from another law, from Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [Authorised person: PMLA s. 2(1)(da) adopts FEMA 1999 s. 2(c) (AD, money changer, OBU, RBI-authorised)]
N033: When an offence needs chasing, the Enforcement Directorate steps in. Under Section forty-eight of PMLA, its officers from the Director down to the Assistant Director investigate and prosecute money laundering.  [Enforcement Directorate (PMLA s. 48): Director · Additional · Joint · Deputy · Assistant Director — investigates & prosecutes]
N037: Gowri pats the thick binder on her shelf. Every bank must have a Know Your Customer policy approved by its Board of Directors. Four key elements hold it up, and past exams ask for these four often.  [Board-approved KYC Policy · 4 key elements]
N045: Keerthana reaches for a fresh KYC form for Padmavathi's fixed deposit, and Thimmaiah stops her hand. Why ask her again? One customer has one number in the whole bank, the Unique Customer Identification Code, called UCIC. The checking is done for that number, not for each account. So a customer whose KYC is complete needs no fres  [CDD at UCIC level: existing KYC-compliant customer needs NO fresh ID for another account in same bank]
N051: And one boundary never moves: a bank may never outsource the decision-making work of judging whether a customer or file complies with KYC norms.  [KYC compliance decision-making CANNOT be outsourced]
N055: Under Section twelve of PMLA, every reporting entity must keep transaction records clear enough to reconstruct any single transaction later.  [PMLA s. 12: maintain transaction records to reconstruct individual transactions]
N058: For identity papers, beneficial owner details, account files, and business correspondence, count five years after the business relationship ends or the account closes, whichever is later.  [ID, beneficial owner, account files, correspondence: 5 years AFTER relationship ends / account closes (whichever is later)]
N077: Six short questions now, the way they come in the paper. One. Put the three stages of money laundering in order, and pick the odd one out among Placement, Structuring, Layering, and Integration.  [1. Order of 3 stages + odd one out: Placement · Structuring · Layering · Integration]
N082: From Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [FEMA, 1999 s. 2(c) (adopted by PMLA s. 2(1)(da))]
N083: Four. Name the four key elements of a bank's Board-approved KYC policy.  [4. Four key elements of a Board-approved KYC policy?]
N094: So if a friend asks what today's class covered, you can say it plainly. Dirty money moves through Placement, Layering, and Integration, while terrorist financing is judged by end use. FIU-IND reads reports and the Enforcement Directorate prosecutes. The Designated Director and Principal Officer stay separate, records follow five
N095: One small task before our next class. Look back at Nagaraj's eleven lakh rupees in cash for a newly formed trust. Find out in your own branch which reports go to FIU-IND when cash crosses ten lakh rupees, by which date they are due, and how many working days a bank gets once it confirms suspicion.  [Homework: ₹11L trust cash · Which FIU-IND reports, due date, and STR working days?]
N096: Gowri puts Nagaraj's three deposit slips in a folder, and opens the FIU-IND reporting screen. There are five reports to file, and one hard question about secrecy. That is where we begin next time.  [Next: Reports to FIU-IND, sanctions, penalties & secrecy]

### ppb/A03b
N004: Gowri pulls four folders onto her desk. We will walk through all four: global checks on foreign wires, the five reports to India's Financial Intelligence Unit or FIU-IND, the penalties when a bank slips, and the four lawful doors out of secrecy.  [4 folders: Sanctions & global · 5 FIU-IND reports · Penalties · Secrecy]
N007: Suppose a name matches a live UN Sanctions entry. Why can the branch not wait till evening? Because terror funds move in minutes. Under UAPA, the bank must freeze the assets without delay and without prior notice, then inform the Ministry of Home Affairs and FIU-IND.  [UAPA Order (2 Feb 2021) · UNSC Match -> Freeze WITHOUT DELAY & WITHOUT PRIOR NOTICE · Inform MHA & FIU-IND]
N008: The same freeze applies to money for weapons of mass destruction. For that law, the Director of FIU-IND is the Central Nodal Officer, the one contact in the government. If somebody asks to unfreeze the assets, the bank must send that application to the Central Nodal Officer within two working days.  [WMD Act 2005 s. 12A (Order 1 Sep 2023) · CNO = Director, FIU-India · Unfreeze request -> CNO in 2 working days]
N011: Next, what if Nandini's buyer sits in a country flagged by FATF? The Financial Action Task Force is an inter-governmental body set up in nineteen eighty-nine to set global standards against money laundering and terror financing, and India is a member.  [FATF (est. 1989) · Global AML/CFT standards · India = member]
N021: Sanctions and foreign wires are clear, so Gowri lines up Nagaraj's three cash slips, Nandini's wire form, and the fake five-hundred-rupee note. Under the Prevention of Money-Laundering Act, banks send five prescribed transaction reports to the Director of FIU-IND through the Principal Officer on the online FINnet portal.  [5 prescribed FIU-IND reports · Filed by Principal Officer via FINnet]
N022: Keep the five names together. Cash, that is the Cash Transaction Report. A trust or a charity, the Non-Profit Organisation Transaction Report. Money across the border, the Cross-Border Wire Transfer Report. A fake note, the Counterfeit Currency Report. And anything suspicious, the Suspicious Transaction Report. Sanctions lists a  [CTR · NTR · CBWTR · CCR · STR (Routine sanctions/KYC ≠ FIU-IND reports)]
N023: The first four reports share one simple clock. CTR, NTR, CBWTR, and CCR go out monthly to the Director of FIU-IND by the fifteenth day of the next month on FINnet.  [Monthly by 15th of next month (FINnet): CTR · NTR · CBWTR · CCR]
N031: Now look at the single fake five-hundred-rupee note in Keerthana's tray. That is the Counterfeit Currency Report, or CCR. Does CCR wait for a rupee limit or a bundle of notes? No. Every single counterfeit note of any denomination goes into the CCR to FIU-IND by the fifteenth of next month.  [CCR: ANY counterfeit note (no amount or count limit) -> 15th of next month]
N032: Keep two fake-note dates apart. FIU-IND's monthly CCR is due by the fifteenth of next month, while RBI's Forged Note Vigilance Cell takes its separate monthly report by the seventh.  [FIU-IND CCR: 15th of next month · RBI FNV Cell: 7th of next month]
N035: The fifth report never waits for the fifteenth of next month: the Suspicious Transaction Report, or STR. It covers any cash or non-cash transaction, even an attempted one, that raises reasonable suspicion of crime proceeds, unusual complexity, or no clear economic rationale.  [STR: cash, non-cash, or ATTEMPTED suspicious transaction]
N036: Does an STR need five lakh or ten lakh rupees? No. There is no monetary threshold at all. Even a small suspicious or attempted transaction must be reported.  [STR threshold: NONE (never ₹5L or ₹10L)]
N037: And when does the STR clock start? The moment the Principal Officer is satisfied that the transaction is suspicious, the report must go to the Director of FIU-IND promptly. Older books say within seven working days. That limit was struck out in October twenty twenty-three.  [STR: PROMPTLY, once SATISFIED that it is suspicious · ✗ '7 working days' (removed 17 Oct 2023)]
N038: Three strict rules guard every STR. First, the Principal Officer must never sit on a late file, because each day's delay in reporting or correcting a transaction with FIU-IND counts as a separate violation.  [Each day's delay = a separate violation]
N040: Third, a bank must not freeze or restrict an account merely because an STR was filed. Filing an STR alerts FIU-IND; it is not an order to block the customer's money.  [STR filing alone does NOT freeze or restrict the account]
N044: Under Section four of PMLA, money laundering carries rigorous imprisonment of three to seven years and a mandatory fine. For narcotics offences under the Narcotic Drugs and Psychotropic Substances law, or NDPS, the prison term rises to ten years, not fifteen.  [PMLA s. 4: 3–7 years RI + mandatory fine (up to 10 years for NDPS, NOT 15)]
N045: An old book says the fine stops at five lakh rupees. That cap was dropped in February twenty thirteen. Today the fine is mandatory with no five-lakh-rupee ceiling.  [PMLA Amendment (Act 2 of 2013, eff. 15 Feb 2013): NO ₹5 lakh cap on fine]
N046: Now what if a bank fails on KYC or reporting? Alongside RBI's own regulatory action, the Director of FIU-IND under Section thirteen of PMLA may issue a written warning, give specific compliance directions, ask for periodic reports, or levy a monetary penalty.  [PMLA s. 13(2): Warning · Directions · Periodic reports · Monetary penalty (+ RBI action)]
N047: What is that penalty range? Under Section thirteen of PMLA, not less than ten thousand rupees and up to one lakh rupees for each failure — never as low as five hundred or five thousand rupees.  [Penalty per failure: ₹10,000 to ₹1,00,000 (NOT ₹500 or ₹5,000)]
N049: Thimmaiah smiles and asks Keerthana, what if an angry customer sues you for filing an STR in good faith? You are safe. Section fourteen of PMLA shields banks, their directors, and their staff from civil or criminal proceedings for furnishing information to FIU-IND.  [PMLA s. 14 Safe Harbour: No civil or criminal liability for good-faith FIU-IND reporting]
N057: One final lock stays on that file. Every record the bank keeps, checks, or submits under PMLA must itself stay confidential unless the law says otherwise. So FIU-IND reporting is legal under compulsion of law and stays strictly confidential.  [PMLA s. 12(2): All PMLA-furnished info must itself remain confidential]
N059: Meanwhile, branch manager Pradeep confirms on July two that a trader's transfers are suspicious, tells the trader why his account was flagged, and waits fifteen working days before filing the STR.  [Pradeep: confirmed suspicion July 2 · told trader · filed STR after 15 working days]
N069: Yes. Section fourteen of PMLA protects reporting entities, their directors, and their staff from civil or criminal proceedings for good-faith reports to FIU-IND.  [A5: Protected under PMLA s. 14 safe harbour]
N085: That completes the dirty-money shield. Daily sanctions checks and no shell banks. Five FIU-IND reports with exact limits and clocks. Clear penalties with good-faith protection. And four lawful doors out of banker's secrecy.
N087: The wall clock says six. Gowri locks the four folders in her steel cabinet, and leaves a blank account-opening kit on Keerthana's table. It is for the first customer of tomorrow.  [Next: KYC papers and who is checked]

### ppb/A04
N003: Keerthana shakes her head gently. Without identity papers, anti-money-laundering rules will not let me open this, she says. Gowri, the branch manager, steps over with a smile. Do not send him home, she says. Open a Small Account.  [No OVD → Small Account (strict caps keep it safe)]
N006: Thimmaiah laughs softly and slides both back. Great for taxes and borrowing novels, he says, not for opening an account. RBI counts only six papers as Officially Valid Documents, or OVDs.  [RBI Commercial Banks KYC Directions, 2025: exactly 6 OVDs]
N030: Now Revathi reaches her spice-packing firm. Because a firm or company cannot sign for itself, the bank checks three layers: the entity's formation papers and resolution, every authorised signatory who will sign cheques, and the Beneficial Owners.  [Legal entity account: KYC of 1. Entity · 2. ALL authorised signatories · 3. Beneficial Owners (BO)]
N031: Why hunt for a Beneficial Owner, or BO? Because a paper company can hide the real people. A BO is always a living person who in the end owns or controls the entity. It need not be the account holder. The rule stands in the Prevention of Money Laundering Rules, rule nine, sub-rule three.  [Beneficial Owner = natural person(s) who ultimately own or control a legal entity (mandatory)]
N032: In March twenty twenty-three, the government tightened these ownership thresholds so smaller controlling stakes could not slip past banks. Old textbooks still print the older numbers, so hear the updated four clearly.  [Beneficial Owner thresholds (post-March 2023 PMLR amendment)]
N037: Revathi mentions her salaried accountant, who signs the firm's cheques. Thimmaiah shakes his head. We run CDD on the accountant as an authorised signatory, he says, never as a Beneficial Owner. Only the controlling partners are BOs.  [Authorised employee/signatory ≠ Beneficial Owner (gets CDD as signatory only)]
N041: First, the full-KYC benchmark: an account opened with an OVD and PAN or Form sixty has no regulatory cap on balance, annual credits, monthly withdrawals, foreign remittances, or tenure.  [Full-KYC account: NO regulatory cap on balance, credits, withdrawals, foreign remittances, or tenure]
N041a: Even a Basic Savings Bank Deposit Account, or BSBDA, is a full-KYC zero-balance account with no balance or credit cap. It gives at least four free withdrawals a month, twenty-five free cheque leaves a year, and allows only one BSBDA across all banks.  [BSBDA: full KYC · zero balance · no balance/credit cap · >=4 free withdrawals/mo · 25 free cheques/yr · max 1 across banks]
N042: Mallappa has no OVD, so Kadamba Bank opens a Small Account with his self-attested photograph and his signature or thumb impression in front of an officer. Because full identity is still pending, RBI keeps the account small with three hard rupee caps.  [Small Account (no OVD): self-attested photo + sign/thumbprint in front of official · 3 rupee caps]
N043: Total credits in a financial year cannot cross one lakh rupees. Total withdrawals and transfers in a month cannot cross ten thousand rupees.  [Small Account: Annual credits <= Rs 1 lakh · Monthly withdrawals/transfers <= Rs 10,000]
N044: The balance at any point cannot cross fifty thousand rupees. One fair carve-out: government grants, welfare benefits, and procurement payments do not count toward that fifty-thousand-rupee balance cap.  [Small Account: Max balance <= Rs 50,000 at any time (EXCLUDING Govt grants & welfare benefits)]
N046: And it stays open for twelve months at first. It gets twelve more months, making twenty-four in all, only if Mallappa shows proof he applied for an OVD within the first twelve months. After twenty-four months, the bank reviews the relaxation.  [Small Account validity: 12 months + 12 months (on proof of OVD application) = 24 months max]
N047: Now set the second limited-KYC door right beside Mallappa's: a non-face-to-face account opened using a one-time password, or OTP, on Aadhaar e-KYC. Because the bank has verified an Aadhaar OTP though never met the person, the caps are double a Small Account.  [Non-face-to-face OTP-based Aadhaar e-KYC account]
N048: Across all deposit accounts of the customer, the aggregate balance cannot exceed one lakh rupees. Aggregate credits in a financial year cannot exceed two lakh rupees.  [OTP e-KYC: Balance <= Rs 1 lakh · Annual credits <= Rs 2 lakh (double the Small Account)]
N049: What if that customer asks for credit? Under OTP-based Aadhaar e-KYC, the bank may sanction only fixed-repayment term loans, up to sixty thousand rupees in a year. No running working-capital limits like cash credit or overdraft are allowed.  [OTP e-KYC borrowal: ONLY term loans up to Rs 60,000/year (no CC/OD)]
N050: Time is tighter too: at most one year to complete full face-to-face CDD or video KYC. Miss that year, and the deposit account must be closed immediately, with no further debits allowed in a loan account.  [OTP e-KYC validity: max 1 year to complete full CDD/V-CIP → else deposit closed immediately, no debits in loan]
N051: If the balance crosses one lakh before full KYC, the bank makes the account non-operational immediately until OVD and full CDD are done. The customer must also declare no other OTP e-KYC account exists or will be opened elsewhere.  [Balance > Rs 1 lakh before full KYC → make non-operational · declaration: no other OTP e-KYC account]
N052: Hear both side by side: Small Account is fifty thousand balance, one lakh annual credits, ten thousand monthly debits, twelve plus twelve months. OTP Aadhaar e-KYC is one lakh balance, two lakh annual credits, sixty thousand term loans only, one year.  [Side by side: Small (Rs 50k / Rs 1L / Rs 10k / 12+12 mo) vs OTP e-KYC (Rs 1L / Rs 2L / Rs 60k TL / 1 yr)]
N054: Monthly withdrawals cannot exceed ten thousand rupees, so twelve thousand breaks the cap. And foreign remittances are barred in a Small Account until full KYC is completed.  [Breach 1: > Rs 10,000 monthly withdrawal · Breach 2: foreign remittance prohibited]
N059: No. OTP-based Aadhaar e-KYC allows only term loans up to sixty thousand rupees a year. Working-capital cash credit or overdraft is never permitted.  [No: ONLY term loans up to Rs 60,000/yr (no CC or OD)]
N075: A BSBDA needs full KYC with zero minimum balance and no balance or credit cap; a Small Account needs no OVD but caps balance at fifty thousand and annual credits at one lakh. An OTP Aadhaar e-KYC account caps annual credits at two lakh.  [BSBDA: full KYC, no balance/credit cap · Small: no OVD, Rs 50k/Rs 1L caps · OTP e-KYC: Rs 2L annual credits]
N077: No, PAN is for tax compliance, not an OVD. Second: give the updated Beneficial Owner thresholds for an unlisted company, a partnership firm, and a trust.  [No · 2. BO thresholds: Company / Partnership / Trust?]
N082: One small puzzle before our next class. Suppose a Hosapete customer opened an OTP Aadhaar account and moved to Bengaluru. Her balance is near one lakh rupees and she cannot visit the branch. Find out how the bank finishes full KYC over live video, and which audit must finish first.  [Homework: OTP e-KYC customer in Bengaluru · how to complete full KYC by video, and what precedes activation?]

### ppb/A04b
N003: Last year she opened an account with us from her phone, with only an OTP on her Aadhaar. You remember the two limits of such an account: one lakh rupees, and one year. Her balance is already close to one lakh, and she gets no leave to come home.  [OTP Aadhaar e-KYC: Rs 1 lakh cap · Savithri cannot visit Hosapete]
N007: What may we use it for? For a new customer, and that can also be the person who signs for a company or a firm. For Savithri's case, when an OTP account must become a full one. And for the KYC update that every customer needs from time to time.  [Three uses: 1. New onboarding · 2. Converting OTP e-KYC · 3. Periodic re-KYC]
N023: The higher the risk, the sooner we ask. High risk, at least once in two years. Medium risk, once in eight years. Low risk, once in ten. Two, eight, ten.  [Re-KYC: High risk = 2 yrs · Medium = 8 yrs · Low = 10 yrs]
N047: What is it good for? The bank has checked the man, not the account. So if his KYC is in order, he can open the next account without a new identity check. And there is a second use. The bank sees all his accounts in all branches together, so nobody can hide by spreading his money over five branches.  [UCIC: 1. No fresh ID CDD for new account in same bank · 2. Consolidates all accounts across branches for AML monitoring]
N049: You should not have to, says Gowri. The papers of all customers go to one central place, the Central KYC Records Registry. In short, CKYCR. And who runs it? CERSAI. The Government of India has authorised it.  [CKYCR = Central KYC Records Registry · operated by CERSAI (authorised by GoI)]
N050: CERSAI was set up as the register of loans against property, so that nobody mortgages the same house to two banks. Then it got the KYC registry too. So not RBI, but CERSAI. Past exams have asked for this name again and again.  [Operator of CKYCR = CERSAI · Central Registry of Securitisation Asset Reconstruction and Security Interest of India]
N051: So when we open an account, we send the KYC record there. We have ten days. This figure is an old friend of the examiner too. The ten days come from rule nine, one A, of the money laundering rules.  [PML Rule 9(1A): upload new KYC records to CKYCR within 10 days]
N053: And if Veeresh moves to a new house and gives us the new address? Then the registry must hear of it, and faster this time. Within seven days. Ten days for a new record, seven for a change.  [New account upload = 10 days · Updated KYC upload = 7 days]
N057: For Veeresh. His is a change, seven days. Hers is a new record, ten days.  [New account = 10 days · Updated KYC = 7 days]
N062: What are the signs? Small amounts of cash from many towns across the country. Or a bundle of cheques, all for nearly the same amount. Then we do not wait. We report at once, and to two places: to RBI, and to the Financial Intelligence Unit, FIU-IND, the government office that reads such reports from all banks.  [MLM red flags (small nationwide cash deposits / bulk similar cheques) → report immediately to RBI AND FIU-IND]
N063: And the last alert is a student's account. Somebody pays him two thousand rupees a month to use it. He is a money mule: stolen money rides through his account. For such accounts RBI wrote a new procedure in November twenty twenty-six. It starts on first July twenty twenty-seven, and a bank may start earlier.  [Highly Suspicious Account / Money Mule SOP (inserted Nov 2026 · eff. 1 Jul 2027 or earlier adoption)]

### ppb/A05
N017: Now the form. Whose papers does Keerthana need, the girl's or the mother's? Ask yourself who will run the account. Meghna will run it alone, so we take Meghna's own KYC. Her little brother is six, and Asha will run his account. So for him we take Asha's KYC, and a proof of his age.  [Minor >=10 self-operated: minor's KYC · Minor <10 guardian-operated: guardian's KYC]
N022: And an ordinary grown-up, who comes for himself? From him we take what you know from our KYC classes: one officially valid document, a photograph, and PAN or Form sixty. Must an old customer introduce him, as in our grandfather's time? No. RBI does not allow a bank to ask for that.  [Personal KYC: 1 of 6 OVDs + photo + PAN/Form 60 · No introduction required]
N023: And if a husband and wife open one account together? Then both give full KYC and both sign. They also tell us how they are related, and who may operate it. If one of them is seventy, is her KYC lighter? No, age does not make it lighter. And may a joint holder be an NRI? Yes, he may.  [Joint account: full KYC + specimen signatures for ALL holders + mandate · No senior-citizen KYC relaxation]
N046: Other photographs have their own small rule. On a small account the customer signs his own photograph. Meghna will bring a new one at eighteen. And for a locker, the bank keeps passport photographs of everybody who hires it, and of everybody who is allowed to open it.  [Small a/c: self-attested photo · Minor->Major: fresh photo · Locker: passport photos of hirers & operators]

### ppb/A05b
N006: Because families quarrel, says Gowri, and people die. Then somebody stands here and says, that was never my brother's wish. So on the first day we write down three things: how they are related, what the account is for, and who may sign.  [Collect: full KYC & signatures · relationship · purpose · explicit mode of operation]

### ppb/A06
N007: So first we do Chandrappa's own KYC. Then we want to see that the shop is real. He must bring two proofs of the business from RBI's list. He has his GST registration and his shop licence.  [Sole prop KYC: Individual CDD + any 2 business proofs (or 1 proof + contact point verification)]
N013: For the group, only the office bearers. For the tailor, his own KYC and his one licence. And somebody must visit the shop.  [SHG: office bearers only · Tailor: individual CDD + 1 proof + contact point verification]
N020: Gowri writes the three names on her form. And beside each name, his share. Why the share, asks Keerthana. Because in KYC we also look for the person behind the firm. You remember him, the beneficial owner. In a partnership, that is anybody with more than ten per cent of the capital or of the profits.  [Partnership Beneficial Owner threshold: > 10% of capital or profits]

### ppb/A06b
N029: Behind the paper there are people, and we want to see them. We do the KYC of everybody who signs. And of the beneficial owner: anybody who holds more than ten per cent of the company, or of its profits.  [Signatory & BO KYC (>10% shares/capital/profits) · Senior mgmt names · Regd & business address]
N034: How does a trust show that it exists? With its registration certificate and the trust deed. And we take its PAN. If it has none, Form sixty.  [Trust KYC (RBI KYC Directions, 2025, Para 35): Regn Cert · Trust Deed · PAN / Form 60]
N034a: Then the people again. The trustees, and any beneficial owner with an interest of ten per cent or more. It was fifteen, till March twenty twenty-three. And we write down all names: the settlor, the trustees, the beneficiaries, and the protector, if somebody was named to watch over the trustees.  [Trust BO: >=10% interest (lowered from 15% in Mar 2023) · List settlor, trustees, protector, beneficiaries]
N042a: So once more the three questions. Show me that you exist: the registration certificate. What may you do? That is in the bye-laws, the society's own rulebook. And who signs? A resolution of the managing committee says it.  [Society core papers (RBI KYC Directions, 2025, Para 36–37): Regn Cert · Bye-laws · Managing Committee resolution]
N042b: And of course the PAN or Form sixty, and the KYC of those who sign. Three folders, and each time it was the same three questions.  [Plus: PAN / Form 60 · Individual KYC of authorised signatories & BOs]

### ppb/A07
N020: You met another small account when we did KYC, and the exam loves to mix the two. The Small Account is for somebody with no papers at all, and there he may take out only ten thousand rupees a month. The B-S-B-D has no such limit in rupees.  [Small Account (weak KYC): Rs 10,000 out a month · BSBD: no rupee cap, 4 free withdrawals]

### ppb/A08
N016: He writes a request, and he gives his KYC papers fresh. Within three working days the account must work again.  [Reactivation: request + fresh KYC → within 3 working days]

### ppb/A09
N002: The onions belong to Husna. She sells vegetables by the lorry, and she empties a bag of notes on the counter. One note is torn and pasted together. And one is very new and very shiny.  [Husna · one torn note · one suspicious note]
N025: At Head Office there is a cell that watches all this, the Forged Notes Vigilance Cell. It reports to RBI, to the crime bureau, and to the Financial Intelligence Unit that you know. That last report must be there by the fifteenth of the next month.  [Forged Notes Vigilance Cell (HO) → RBI · NCRB · FIU-IND (report by the 15th of next month)]

### ppb/A09b
N052: If you are over seventy, or if you are disabled or very weak, the bank must even come to your house. It brings cash, it fetches cash, it takes your cheque and your life certificate.  [Doorstep banking: above 70 years, disabled, infirm · cash, cheques, DD, KYC, Life Certificate]

### ppb/A10
N034: And who is this accountant? We must know him as well as we know you. So we do his full KYC, although not one rupee is his.  [Full individual KYC (CDD) of every POA holder of a legal entity]

### ppb/A13
N071: Tell it to Iqbal's wife like this. Anyone who earns dollars may keep them, but not sleep on them: next month they are rupees. Someone who has come home after years brings his dollars with him, and they may rest and grow. And someone who has only a few left from a holiday gets the small account with the D.

### ppb/A17b
N008: What did she do until today? She had ninety lakh lying in two hundred small accounts, and at the same time she paid interest for a loan of eighty lakh at our counter.  [Rs 90 lakh idle in many places · Rs 80 lakh borrowed]
N019: The third thing is the most beautiful one. Every evening the money from all the two hundred small accounts flows into one big one. In the small ones the balance stands at zero.  [LIQUIDITY: physical pooling / sweeping → zero-balance accounts into one master account]

### ppb/A18b
N031: What may she do with it? Buy things. She may not take cash out of it, and she may not send it to a friend. There are two kinds of it. One can also be filled with cash. The other one only from a bank account, a credit card, or a real, checked purse.  [Small PPI: only goods and services · NO cash withdrawal · NO fund transfer · without cash loading: only from bank account / credit card / full-KYC PPI]
N032: If she wants that, she shows her full papers. Then the purse becomes a real one, with up to two lakh inside.  [Full-KYC PPI: up to Rs 2,00,000 · small PPI to be converted within 24 months]

### ppb/A20b
N035: And once a year RBI observes Financial Literacy Week. In February twenty twenty-six the theme was K-Y-C, your first step to safe banking.  [Financial Literacy Week, Feb 2026: ]
N063: Only A. The one-lakh annual credit cap applies to a Small Account opened without full KYC documents.  [A · Rs 1 lakh a year = SMALL ACCOUNT]

### ppb/AR
N027: A cash transaction report, to the F-I-U, by the fifteenth of the next month.  [CTR (above Rs 10 LAKH) → FIU-IND, by the 15th]
N029: A suspicious transaction report, promptly, as soon as the Principal Officer is satisfied that it is suspicious. And not a word to the customer.  [STR: PROMPTLY · no tipping off · ✗ 7 working days (old)]
N124: Nine, who is what. Ten, the papers. Eleven, whose account. Twelve, money that sleeps.  [9 relations · 10 KYC · 11 accounts · 12 inoperative, nominee, garnishee]

### ppb/B02b
N004: A loan goes through four stages. First the application, with his KYC and his credit report. Then the appraisal.  [STAGE 1: application, KYC, credit report · STAGE 2: APPRAISAL]

### ppb/B08b
N022: Somappa is one man, so he brings himself and his KYC. If two partners own the kiln, we want the partnership deed, and a letter that all partners sign.  [INDIVIDUAL: KYC · FIRM: partnership deed + letter signed by ALL partners]

### ppb/C05b
N019: And it does not run for ever. Within twenty-four months she must show her full K-Y-C papers.  [Must become FULL-KYC within 24 MONTHS]
N025: And the twenty-four months of the small one? Do not wait for them, says our manager Gowri, show your papers now. With them your small wallet becomes a full-K-Y-C one.  [FULL-KYC PPI]
N052: Because he has not given his full K-Y-C papers within twenty-four months.  [Convert to full-KYC within 24 months]

### ppb/CR
N050: Ten thousand, both times. With full K-Y-C, two lakh.  [SMALL PPI 10,000 / 10,000 · FULL-KYC 2 LAKH]

### rbwm/A05
N062: Two. The paper goes to a central processing office, and we have time to talk with people.  [2. CENTRALISE: KYC checks, account opening, loan checking in central offices]

### rbwm/B05b
N008: It is the Prevention of Money Laundering Act of two thousand two, with its rules of two thousand five.  [PREVENTION OF MONEY LAUNDERING ACT (PMLA), 2002 · Rules, 2005]
N039: And depending on it, we ask for the papers again. High risk, every two years.  [HIGH risk: KYC again every 2 YEARS]
N061: And the account itself? In many banks, the branch only scans the papers. One central office checks them, opens the account, and sends out the passbook and the cheque book. If the customer agrees, it can also take her details electronically from the Aadhaar system.  [CENTRALISED account opening: up to passbook and cheque book · Aadhaar e-KYC with consent]
N070: Mobile wallets follow the same KYC logic: without full KYC, at most ten thousand rupees may be in it; with full KYC, two lakh.  [WALLET (prepaid): small, minimum details: Rs 10,000 · FULL KYC: up to Rs 2 lakh]

### rbwm/B06
N017: Yellamma's neighbours have a self-help group, twelve women who save together. May they have one? Yes. For the opening we check only the office bearers.  [SELF-HELP GROUP ✓ · KYC of the OFFICE BEARERS is enough to open]

### rbwm/B12
N017: The small one. Mumtaz gave only her number and her name for it, on a rainy evening.  [SMALL PPI: MINIMUM DETAILS (part KYC)]
N022: And within twenty-four months she must bring her papers.  [To be converted to full KYC within 24 MONTHS]
N023: If she completes full K-Y-C, Know Your Customer, she gets the full-KYC wallet, and up to two lakh may be in it.  [FULL-KYC PPI: balance up to Rs 2 LAKH (old: Rs 1 lakh, till May 2021)]

### rbwm/B14b
N039: RBI watches agents like Lakshman closely. If he is inactive for three months, his K-Y-C papers must be checked again.  [Agents (touchpoint operators): checked · idle for 3 MONTHS → fresh KYC]

### rbwm/B16
N032: It may use the camera, the microphone and the location only once, at the start, to check who she is, and only if she agrees.  [One time, with consent: camera · microphone · location, for KYC]

### rbwm/B17b
N031: Next, spotting fraud. At three in the morning, someone in another town pays with your card eleven times in two minutes, and the machine sees that it is not you.  [FRAUD detection · strange payments · money laundering]

### ieifs/A21
N039: Next is one body that is not a trade club, but a watchman against dirty money from drugs or terror, what banks call money laundering. It is FATF, the Financial Action Task Force, which makes the global rules against it. Each time you ask a customer for his papers, you are working for it a little.  [FATF = FINANCIAL ACTION TASK FORCE, 1989: standards against MONEY LAUNDERING and terror finance]

### afm/D06
N046: Before we move to refunds, one quick exam-trap warning about two look-alike three-letter names. I-T-R is this income tax return, while S-T-R is something quite different, a suspicious transaction report.  [ITR = income tax RETURN · STR = SUSPICIOUS TRANSACTION REPORT]
