# TWIN_02: Deposits, nomination, inoperative accounts, DEA Fund, lockers: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_02.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/A10
N040d: Shipment one goes on board on Tuesday, the fourth of August, for fifty thousand dollars, with an insurance policy dated the third of August for fifty-six thousand dollars. Documents reach the nominated bank on Monday, the twenty-fourth of August, and your Pune desk on Wednesday, the twenty-sixth of August.
N040h: Honour the fifty thousand. Four plus twenty-one is the twenty-fifth of August, so the twenty-fourth of August beats both the twenty-one days and the fourth of September expiry. And presentation to the nominated bank counts.

### bfm/A16
N065k: Seven lakh fifty thousand dollars. Three residents, the minor included, each two lakh fifty thousand.

### bfm/A18
N042: Two deposit-lien bars: never mark a lien on NRE savings deposits, and never lend against term deposits held at another bank.

### bfm/A20
N099a: Before the round, one branch file in today's style. Deccan Bank's IBU closed yesterday with eighteen million dollars of corporate term deposits, seven million of inter-bank borrowings, eight point four million of NRI individual deposits, and three point six million of resident individuals' LRS deposits.

### bfm/B08
N078: Keep two leverage traps out of your way: the numerator is always Tier One, never total capital; and the denominator is always the unweighted exposure measure, never RWA. Dividing by twelve thousand five hundred RWA gives ten point two percent, which is the Tier One ratio, not leverage.

### bfm/B14
N008: Keep one core trap in view from the start: in the LCR denominator, you divide by net cash outflows after capping expected inflows at seventy-five percent of gross outflows, never by gross outflows and never using uncapped inflows.
N047j: Carry this chant for the denominator: April twenty twenty-six adds two point five for digital retail to seven point five and twelve point five, cuts non-financial entities from one hundred to forty, and caps inflows at seventy-five percent.

### bfm/C02
N066: Tenor is seven days to one year, minimum denomination is five lakh rupees and multiples of five lakh, with primary settlement within T plus four working days.
N083: Minimum denomination is five lakh rupees, not one lakh. CDs are demat only, issued at a discount or on a fixed or floating rate, and bank CDs attract CRR and SLR.

### bfm/C03
N062: Indian money-market bills use Actual over three hundred sixty-five, always three hundred sixty-five days in the denominator, never three hundred sixty.

### bfm/C04b
N024: RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders.
N091: The Central Government nominates three members: the Financial Services Secretary, the Electronics and IT Secretary, and one external expert.

### bfm/C06
N042: Now the favourite exam trap: for half-yearly G-secs, always divide the yield by two inside the denominator bracket.
N044: Half of seven percent is three point five percent, so the denominator is one point zero three five.

### bfm/D01
N060a: That is the Depositor Education and Awareness Fund. Deposits unclaimed for ten years go there, and the bank still owes the customer if they return.

### bfm/D03
N085c: PCR and its denominator were asked in June and December twenty twenty-three, July twenty twenty-four, and December twenty twenty-four.

### bfm/D05
N052: Liabilities: one-year term deposits, three thousand six hundred crore; six-month floating borrowings, nine hundred; and seven hundred crore of savings.

### abm/A05
N060: Find the numerator first: twenty-seven minus thirteen equals fourteen. Find the denominator next: two times twenty-seven is fifty-four, minus thirteen is forty-one, minus twenty is twenty-one.
N069: On the basic calculator, four point eight divided by zero point two equals twenty-four. Plug twenty-four back in to check: the numerator twenty-four minus twelve is twelve, and the denominator forty-eight minus twenty-eight is twenty. Twelve divided by twenty is zero point six, times ten is six, and plus one hundred ten gives on  [Calc: 4.8 ÷ 0.2 = 24 · Verify: 110 + (12 ÷ 20) × 10 = 116]
N072: The numerator is twenty minus twelve, which is eight, and the denominator is two times twenty minus twelve minus f-two, which simplifies to twenty-eight minus f-two.
N097: Numerator twenty minus twelve equals eight; denominator two times twenty minus twelve minus eighteen equals ten; eight divided by ten times ten equals eight; plus twenty point five gives twenty-eight point five lakh rupees. Many pick twenty-nine point zero by forgetting the true lower boundary, or misread the denominator by addi  [Q3 Ans: 20.5 + (8 ÷ 10) × 10 = ₹28.5L]

### abm/A08
N035: Find the upper gap: forty minus twenty-six equals fourteen. Find the lower gap: twenty-six minus twenty equals six. Subtract lower gap from upper gap for the numerator: fourteen minus six equals eight. Add both gaps — or take Q-three minus Q-one — for the denominator: forty minus twenty equals twenty. On your calculator: eight, 
N038: Work the two gaps cleanly: upper gap is thirty-five minus twenty-seven equals eight; lower gap is twenty-seven minus fifteen equals twelve. Numerator is eight minus twelve equals minus four. Denominator is thirty-five minus fifteen equals twenty. On your calculator: four, divide by twenty, equals zero point two zero, and with th
N042: Watch the sharpest trap in moment skewness: look closely at beta-one. Because mu-three is squared in the numerator and mu-two is a positive variance cubed in the denominator, beta-one can never be negative — it is always zero or positive.
N045: First compute the numerator mu-three squared. Ignore the minus sign because a negative times a negative is positive: type sixteen times sixteen equals two hundred fifty-six, and jot that down. Next compute the denominator mu-two cubed: type four times four times four equals sixty-four. Now divide two hundred fifty-six by sixty-f
N052: Catch two favourite exam traps right inside that formula. Trap one: you must square mu-two in the denominator — dividing mu-four by plain mu-two without squaring leaves the wrong units and gives a wildly inflated answer. Trap two: the benchmark for a normal bell curve is beta-two equal to three, never zero. Zero is the benchmark
N057: First square mu-two by multiplying it by itself: type five times five equals twenty-five. Now divide mu-four by that denominator: type ninety-five divided by twenty-five equals three point eight zero. Subtract three for excess kurtosis: press minus three equals plus zero point eight zero. Because beta-two is above three, this cu
N069: Question four: using that same denominator of one thousand two hundred ninety-six, compute kurtosis beta-two and excess kurtosis for Fund Beta, whose fourth central moment mu-four is three thousand two hundred forty, and name its peak shape.

### abm/A09
N040: Let us multiply on a basic calculator without brackets. First multiply the numerators: four times three times two equals twenty-four. Jot down twenty-four. Now multiply the denominators: ten times nine times eight equals seven hundred and twenty. Finally press twenty-four, divided by, seven hundred and twenty, equals zero point 
N062a: As a formula it is short. Both together, divided by the condition. That is eighteen out of two hundred for being both self-employed and overdue, divided by eighty out of two hundred for being self-employed — both denominators of two hundred cancel out, leaving you with eighteen divided by eighty.
N065: Pause and compare two numbers that officers constantly confuse. The chance a salaried loan turns overdue is twelve divided by one hundred and twenty, which is ten per cent. The chance an overdue loan belongs to a salaried borrower is twelve divided by thirty, which is forty per cent. Flipping the given changes the denominator co  [Never flip the given: P(Overdue | Salaried) = 12/120 = 10% ≠ P(Salaried | Overdue) = 12/30 = 40%]
N094: Second, Vandana audited one hundred new files: twenty-five have an address mismatch, fifteen have missing nominee details, and five have both errors. Third, Tarun is picking a two-officer inspection pair from five officers — two senior and three junior. Let us walk through five exam-style questions.  [100 Audit Files: 25 address · 15 nominee · 5 both | Team: 5 officers (2 senior, 3 junior)]

### abm/A14
N044: Your turn now. Look at the three-row deposit table on the board: a branch has eight hundred deposit accounts—four hundred forty Savings, two hundred forty Current, and one hundred twenty Term Deposit. Audit wants a proportionate stratified sample of forty accounts. Find the sample count for each of the three categories.  [Board table (4 rows): Savings 440 | Current 240 | Term Deposit 120 | Total N = 800 | Planned n = 40]
N045: Let us check on the calculator. First find the sampling fraction: forty divided by eight hundred equals zero point zero five, again five per cent. Multiply each row by zero point zero five: four hundred forty gives twenty-two Savings accounts, two hundred forty gives twelve Current accounts, and one hundred twenty gives six Term
N090: Why did doubling the files fail to halve the error? Because small n sits inside a square root in the denominator. Doubling small n only divides the Standard Error by the square root of two—roughly one point four one four.
N091: To divide the denominator by two, the number inside the square root must grow by two times two, which is four. Multiply thirty-six by four: you get one hundred forty-four files. Check it: the square root of one hundred forty-four is twelve, and twenty-four divided by twelve is exactly two lakh rupees.

### abm/A15
N073: Normal parent means any n; skewed parent means thirty or more; plain Standard Error is sigma over root n; when both finite keys turn, multiply by root of N minus n over N minus one; and always use Standard Error in the denominator of your z-score.

### abm/A16
N070: Watch Farooq's compliance check at Gomti Bank. He inspects one hundred fifty randomly selected Know Your Customer files and finds eighteen files with minor address mismatches.

### abm/A18
N037: Now divide the top total by that denominator: eighty-eight divided by eighty-eight point nine nine four four equals zero point nine eight eight eight.

### abm/A19
N087: Dheeraj starts to divide four point four zero by five, and Alka points to the denominator: five minus two is three, so divide four point four zero by three to get one point four six six seven.

### abm/B05
N120: And she has started a new rule for training: every nomination in writing, with reasons. It has run for three months and people like it. Now she adds it to the staff manual and to the branch managers' appraisal form.

### abm/B07
N062: First, at least half of all nominated members must be women. Second, every member holds office for at most three years.
N072: No. Section four requires at least half of the nominated members to be women. One out of five is only twenty percent, so the committee is invalid.

### abm/B08
N096: Reema, a senior cashier, is supervised by a deputy manager who believes staff will shirk work unless he checks every register three times a day and issues written warnings for minor slips.

### abm/B08b
N065: First, Fathima is a Scale Two credit officer. Biju tells her that if she clears twenty-five pending farm-loan files this month, he will nominate her for a prestigious Mumbai credit-risk workshop. Fathima knows she has the skill to clear all twenty-five files, and she trusts Biju's word completely — yet she has an elderly parent 
N070: Negative Valence. The offered reward — two weeks away in Mumbai — is undesirable to her, so multiplying by a negative valence pulls her motivational force below zero. Watch the tempting trap of picking low Expectancy or low Instrumentality: Fathima knows she can finish the files and trusts Biju will nominate her, so both E and I

### abm/B10b
N004: Across from him sits Nandini, Chair of the Nomination and Remuneration Committee. She does not raise her voice. She simply opens the Reserve Bank of India Commercial Banks Governance Directions of twenty twenty-five.  [Regulatory Anchor: RBI (Commercial Banks – Governance) Directions, 2025 (28 Nov 2025, updated Oct 2026) · replaced 2019 circular]

### abm/B11
N002: One sheet catches everyone's eye. Mihir, a Scale Two deposits officer, posted average audit scores and average recovery numbers for eleven straight months, then brought in one fifty-crore corporate term deposit on the twenty-seventh of March.

### abm/B15
N043: Suppose Narmada Bank launches an online portal where officers can nominate themselves for cross-functional fintech projects tied to the bank's five-year growth plan, while another tab lets clerks print their tax deduction certificate. Match each tab to its exact e-HRM level.
N054: The portal has three active modules. Module Alpha lets staff download Form Sixteen and update their bank-account nomination details. Module Beta runs online competency-based appraisal feedback between managers and officers alongside self-paced credit e-learning modules. Module Gamma maps green-finance and digital-audit skills ac

### abm/C02
N012: That means the bank cannot sue the minor to recover the money, and even a fresh promise after turning eighteen cannot bring a dead contract back to life.  [N: No recovery suit against a minor · cannot be ratified at age 18]
N013: What if a seventeen-year-old genuinely needs an education loan? Then a parent or legal guardian signs as co-borrower or guardian under bank policy, so a competent adult is legally bound.  [N: Education loan for a minor → parent or legal guardian signs]
N015: No. A minor's agreement is void from the start under the Indian Contract Act, so a later letter at eighteen cannot revive it.  [G: Answer: No — void from the start (Indian Contract Act, 1872 s. 11)]

### abm/C03
N035: Weaker Sections is an overlapping umbrella. It covers Small and Marginal Farmers along with Scheduled Castes and Scheduled Tribes, individual women and artisans up to two lakh rupees, persons with disabilities, transgenders, notified minorities, and self-help groups.  [Weaker Sections (Para 17 — overlapping 12% for SCBs/SFBs/UCBs, 15% for RRBs): SMFs · Artisans/village/cottage ≤₹2 lakh · SC/ST · NRLM/SRMS/DRI · SHGs/]

### abm/C04
N061a: But which side gets the debit? Omkar never could remember it. Vaishali says, there are only three kinds of accounts, and each has its own small rule.  [Three kinds: Personal · Real · Nominal]

### abm/C08
N034a: Watch for one exam twist on this same ratio, where the paper puts total tangible assets in the denominator instead of net worth. These are all the assets except goodwill and the like. Here that is six hundred forty of the outsiders plus six hundred fifty of the family, one thousand two hundred ninety. So the ratio is about zero 

### abm/C12
N048: Second, how much must an investor put in? Commercial Paper is issued in a minimum denomination of five lakh rupees, and in multiples of five lakh rupees thereafter.  [CP Denomination: minimum ₹5 lakh and multiples of ₹5 lakh]
N070: Because of the denomination. Commercial Paper must be in a minimum of five lakh rupees and multiples of five lakh, so twelve lakh is rejected. Watch out for blaming ninety days or A two — both pass easily.

### abm/C16
N026: Never take a simple mean of the four yearly ratios; always add all four numerators — one hundred ninety-five lakh — and divide by all four denominators — one hundred thirty lakh — giving an Average DSCR of one point five zero.
N122: Check yourself: interest sits in both numerator and denominator of DSCR; every single year must stay above one; accept when NPV is positive and IRR beats cost of capital; and a lower break-even point is better, because it leaves a wider Margin of Safety.

### abm/C19
N029b: But not everything in the bank can be held. A locker, a sealed box left for safe custody, a cheque given for one stated purpose: the lien does not touch these.  [No general lien on: safe custody articles, locker contents, goods or money given for a specific purpose]

### abm/D06
N057: Now a branch where you must find the holes yourself. It is in Kangra, in the hills, and belongs to Beas Bank. Chandan works there. For four years he has kept the locker keys, he has written the rent book, and he has allowed customers not to pay a late fee. All alone.  [Beas Bank, Kangra · Chandan: keys + rent book + fee waivers, 4 years]

### abm/D07
N059: Tenzin tries it with the locker room. He gives the threat a four, and the vulnerability a three. For the brakes he takes a number between zero and one, and small is good. He takes zero point four.  [Threat 4 · vulnerability 3 · control risk 0.40]
N077: The second desk looks after old lockers. Little happens there. But for two years nobody has checked the spare keys.  [Desk 2: old lockers · spare keys unchecked for 2 years]

### abfm/A02
N020: One morning a clerk ran a paper slip up six floors for permission to fix a minor clearing date, and ran it six floors back down.  [Slip climbs 6 floors up and down]

### abfm/C02
N058: Add for control. And because nobody can sell an unlisted firm in a day, one takes something off for this, the illiquidity discount.  [+ CONTROL PREMIUM · ✗ no minority discount · − discount for LACK OF MARKETABILITY]

### abfm/C12
N009: Malnad also owns pieces of others. Of a rice mill, ten per cent. Of a transport firm, thirty. And of a spice firm, sixty. Three drawers, and in each one the books do something else.  [CROSS HOLDINGS: < 20% MINORITY PASSIVE · 20–50% MINORITY ACTIVE · > 50% MAJORITY]
N013: There's too much in it. So one takes off what belongs to the others, the minority interest.  [≤ 50%: ADD stake at MARKET value · > 50%: SUBTRACT MINORITY INTEREST]

### abfm/D07
N038: That's an angel investor. Three marks: his own money, very early, and he helps along. A venture fund brings other people's money. An experienced founder puts personal money into a very young firm for a minority share, and guides it. The exam wants one word.  [OWN money · SEED stage · share + MENTORING = ?]

### abfm/D09
N008: So venture capital means: experts put money into young, unlisted firms with new ideas, for a share. Usually a small one, not the majority. It has four features, and you can see all of them at this table.  [VENTURE CAPITAL: managed risk money · young, innovative, unlisted firms · equity or CCPS · MINORITY share, 10% to 30%]

### abfm/D10
N014: The one with the saplings is Charulata. The firm is young. She takes a small part, ten to thirty-five percent, in twenty or thirty firms. And she pays with real money, hardly any loan.  [VENTURE CAPITAL: YOUNG, fast · MINORITY 10% to 35% · 15 to 30 firms · nearly all EQUITY · smaller cheques · CATEGORY I]

### abfm/D11b
N016: And not every house does it that way. Some take a small part in a firm that's growing, without debt. Some buy firms in distress. Some only lend, at a high rate. All of that is private equity too.  [KINDS: BUYOUT · GROWTH EQUITY ( minority, little debt ) · DISTRESSED · MEZZANINE and private credit · venture capital]

### brbl/A01
N022: Do not mix safe custody up with two neighbours at the counter. When the bank rents out a safe deposit locker, the bank is the lessor and the customer is the lessee. When a customer pledges gold for a loan, the customer is the pawnor and the bank is the pawnee.  [Locker: Lessor–Lessee · Pledge: Pawnor–Pawnee · Safe custody: Bailor–Bailee]

### brbl/A02
N027: Three groups sit on the Non-Official side, Mubina says. Ten Directors are nominated by the Central Government from fields like industry and finance. Four Directors come from the four Local Boards, one from each. And two are Government officials nominated by the Central Government.  [Non-Official: 10 nominated + 4 from Local Boards + 2 Govt officials]
N029: And how long do they stay? The Governor and the Deputy Governors, up to five years. The ten nominated Directors, four years, and at most two terms in a lifetime, so eight years in all.  [Gov / DG: up to 5 yrs · 10 nominated Directors [s. 8(1)(c)]: 4 yrs, max 2 terms (8 yrs, continuous or with a break)]
N039: And the one who simply does not come? If a nominated Director, or one from a Local Board, misses three meetings in a row without leave, the seat falls vacant. No order is needed.  [s. 11(2): absent without leave from 3 consecutive Central Board meetings → vacates office]
N078: Four, and they are Official Directors, together with the Governor. On the other side sit the sixteen Non-Official Directors: ten nominated, four from the Local Boards, and two Government officials.  [Official (1 Gov + up to 4 DGs) & Non-Official (10 + 4 + 2) · NOT 'statutory']
N086: One small task before we meet again. On one page, write how long a Governor stays and how long a nominated Director stays. Below that, write how the RBI becomes the banker of the Centre, and how it becomes the banker of a State.  [Your task: Gov vs Director term · Central vs State banker]

### brbl/A02b
N014: How big can a note be? The law allows notes from two rupees up to ten thousand rupees. Within that limit the Central Government decides which ones we have, on the recommendation of the Central Board of the RBI.  [s. 24: denominations ₹2 to ₹10,000 ceiling (Central Govt on Board advice)]
N030: Five lakh is an old, small figure, Mubina says, but look at the words next to it: real or exchangeable value. What counts is what the capital is worth today, and not what is printed on paper. A bank that no longer meets the test can be taken off the list.  [Real/exchangeable value (not nominal) · RBI may exclude a breaching bank]

### brbl/A03
N011: Why so much noise about a cheque, asks Vikrant? Because an account with a cheque book is what the public takes for a bank. So only a few may take such deposits: a banking company, the RBI, State Bank, and whoever the Central Government names on the advice of the RBI. There is one more, and it is the Government itself, with its s  [BR Act s. 49A: Cheque deposits only by bank, RBI, SBI, or notified body (except Govt savings bank schemes)]
N027: How do we count? His own shares, plus those of the wife or husband, plus those of a minor child. Together. And the line is two crore rupees, or ten per cent of the company's paid-up capital, whichever is less. Go above it, and he has a substantial interest.  [Company: individual + spouse + minor child > ₹2 crore OR 10% of paid-up capital, WHICHEVER IS LESS]
N033: November next, and this one stands at your counter every day. Nomination. A father comes with three children. Earlier you had to tell him, choose one. Now he can name up to four people for his deposit.  [BR Act s. 45ZA(1) (w.e.f. 1 Nov 2025): Deposits → up to 4 nominees, SIMULTANEOUSLY or SUCCESSIVELY]
N035: Then he walks to the locker room and wants the same there. Forty per cent of a gold chain for the eldest, asks Vikrant? You see the trouble. Nobody can cut a locker into shares. So for a locker, and for things kept in safe custody, he may also name four, but only one after the other.  [s. 45ZC / 45ZE: Safe custody & lockers → up to 4 nominees, SUCCESSIVELY ONLY (never simultaneously)]
N037: That was for every bank. The same law of twenty twenty-five also changed two things for the public sector banks only, State Bank and the nationalised ones. A dividend that nobody collected for seven years no longer sleeps in the bank. It goes to the Investor Education and Protection Fund, and so do shares and bond money after se  [w.e.f. 1 Aug 2025 (ss. 15, 18, 20): SBI & nationalised banks transfer unclaimed dividends, 7-yr shares & bonds to IEPF]
N040: The partner has a substantial interest, because eleven per cent is more than ten. And the widow must fill the form again: for a locker, first one son, then the other.  [Firm: 11% > 10% → yes · Locker: successive only]
N054: Irshad has a customer with a fixed deposit and a locker. She wants her three nephews for both, with forty, thirty-five and twenty-five per cent. Ramnath brings two papers of the Board: a floating charge over the assets, and a change in the Memorandum. Both are ready to go out, and nobody has written to the RBI.  [1. 3 simultaneous nominees (deposit & locker) · 2. Floating charge & MoA alteration without RBI]
N057: He takes the one for the deposit. Three names, and the shares make one hundred. The one for the locker goes back to her. There the three nephews can only stand in a line.  [Q1. Deposit: YES (up to 4 simultaneous, 100%) · Locker: NO (up to 4 successive ONLY)]
N077: When he, his wife or her husband, and a minor child together own more than two crore, or more than ten per cent, whichever is less.  [Company: more than ₹2 crore or more than 10%, whichever is less (own + wife/husband + minor child)]
N077b: Up to four names for both. But only the deposit has shares, side by side. In the locker, one comes after the other.  [Deposit: up to 4, shares or one after another · Locker: up to 4, only one after another]
N079: One small thing for your own branch. Take any deposit form with a nominee in it, and look at the date. If it is older than November twenty twenty-five, that customer may not know that he can name four.  [Your task: one old nomination form · does the customer know about four nominees?]

### brbl/A03b
N007: And a man with money from a piece of land? He has none, and he never will. No savings account, no home loan, no locker. The RBI does not do retail banking for the public. Go to a bank near your house, Vikrant tells his cousin.  [NOT an RBI function: retail banking directly to the general public]

### brbl/A04
N027: And if it is Sunday night, and Delhi does not pick up the phone? Then the Governor can do it alone, or a Deputy Governor whom he has named. But only for thirty days, and he must tell the Government at once.  [BR Act s. 4(2): RBI Governor / nominated DG suspends up to 30 days · report forthwith to CG + Gazette]

### brbl/A06b
N034: Only two may come. The one who has lawfully bought the shares from him. And somebody who speaks for a child, or for a person of unsound mind.  [Except: a lawful transferee · on behalf of a minor or a person of unsound mind (Act: 'lunatic')]

### brbl/A07
N010: And what is a big piece? The law calls it substantial interest. In a company, more than two crore rupees of its shares, or more than ten per cent of them. The smaller one of the two counts. And you add what the wife or husband and the minor children hold.  [SUBSTANTIAL INTEREST, company: over ₹2 crore or over 10% of paid-up capital, WHICHEVER IS LESS (self + spouse + minor child)]

### brbl/A08
N058: And the third is the nomination and remuneration committee. It looks for people, and says what they earn. Only non-executive directors again. The chairman of the bank may sit there, but he may not lead it.  [NOMINATION AND REMUNERATION (NRC): only NON-EXECUTIVE directors · Chair of the Board may not chair it]

### brbl/A09
N028: But not everything. No current account. No loan and no overdraft, never one rupee below zero. And two children together cannot open a joint account.  [Minor: NO current account · NO overdraft or loan · two minors: no joint account]
N033: Only for very big single deposits may a bank set its own price. They are called bulk deposits. And big means three crore rupees or more, in one single term deposit. An older book says two crore.  [BULK DEPOSIT: single rupee term deposit of ₹3 CRORE and above (older: ₹2 crore)]
N036: Can she break her fixed deposit before the time? For amounts up to one crore, the bank must allow it to every person. Above that it may say, this one you cannot break. The old line was fifteen lakh.  [Individuals, term deposit up to ₹1 CRORE: premature withdrawal must be possible (older: ₹15 lakh)]
N042: It is not gone. But it is not in Mangaluru any more either. Money that nobody asks for goes on a journey after ten years. The place where it goes has a long name, the Depositor Education and Awareness Fund. People say DEAF, or DEA Fund.  [DEPOSITOR EDUCATION AND AWARENESS FUND (DEAF, DEA Fund) · s. 26A, BR Act · with the RBI]
N043: Ten years without any movement. Now from when do you count? For a savings account, from the last thing that the customer did. For a fixed deposit, not from the day when he made it, but from the day when it was due.  [Unclaimed: 10 YEARS · savings: from the last operation · FIXED DEPOSIT: from the date of MATURITY]
N052: Two things must not be mixed with it. An account is called inoperative after only two years, but its money stays in the bank. And once a year, within thirty days after December, every bank sends the RBI a list of all accounts which have slept for ten years. That is section twenty-six of the Banking Regulation Act. The fund is in  [2 years: account INOPERATIVE · s. 26: yearly RETURN of 10-year accounts, within 30 days after 31 December · s. 26A: the FUND]
N053: And there is another fund for other things. If a company, or a bank, has dividends or shares which nobody takes, after seven years they go to the IEPF, the Investor Education and Protection Fund. Since twenty twenty-five, the public sector banks do it too.  [IEPF: unclaimed DIVIDENDS, SHARES, bonds: 7 YEARS · DEAF: unclaimed DEPOSITS: 10 YEARS · public sector banks → IEPF: Banking Laws (Amendment) Act, 202]
N054: A customer comes after twelve years. Which of these are true? His money is lost. It is in the fund. He can claim it through his bank. SEBI looks after it.  [After 12 years: lost? · in the DEA Fund? · claim through the bank? · SEBI manages it?]
N091: Ten years, from the day when it was due. Into the DEA Fund.  [10 years · from maturity · DEA Fund]

### brbl/A10
N003: So why is there such a line at all? For how many people is there room? And does the money really belong to the one whose name stands there? That is our class, and it is a short one.  [Why nominate? · how many? · does the nominee own the money?]
N004: Let us begin with the last question, because even good officers get it wrong. Seethamma writes Vanaja. One day she is gone. Vanaja comes with the death certificate, and we pay her fourteen thousand rupees, without a court and without a lawyer.  [NOMINEE: the person to whom the bank pays after the death of the depositor]
N006: And is it Vanaja's own money now? Not just because of that. If Venkatesh has a right to half of it as a son, he keeps this right. But he must talk to his sister about it, and not to us. So the nominee is only a hand that receives, for the legal heirs.  [Nominee RECEIVES the money · legal HEIRS keep their rights · nominee ≠ owner]
N007: And whom may you write there? Only a person of flesh and blood. Not a temple, not a trust, and not a company.  [Only INDIVIDUALS can be nominees (✗ company, trust, society)]
N011: For many years there was exactly one line, and one name. Venkatesh or Vanaja, you had to decide, and there were families that did not speak with each other any more. That was changed. Since the first of November twenty twenty-five, there is room for four.  [Up to FOUR nominees · since 1 NOVEMBER 2025 · Banking Laws (Amendment) Act, 2025 (before: one)]
N012: That is asked in nearly every exam now, simply as a number. Four. And if an old answer key says only one, it comes from the time before the change.  [Maximum number of nominees: 4 (old key: 1)]
N013: The other parts of the amending Act of twenty twenty-five began on another day, on the first of August. And the nomination began on the first of November. They like to mix up the two.  [1 August 2025: other parts (directors, substantial interest) · 1 November 2025: NOMINATION]
N016: The second way is one after the other, like a queue. First Vanaja. Only if she is no longer alive, it is Venkatesh's turn. If he is not there either, the third one. This is called successive.  [SUCCESSIVE: in an order · the next counts only if the earlier nominee has DIED]
N023: How would you do that, with a saw? You can divide money. A chain or a locker you cannot divide. So here there is only the queue, one after the other. Up to four names here too.  [SAFE CUSTODY and LOCKER: up to 4 nominees, ONLY SUCCESSIVE · DEPOSIT: simultaneous OR successive]
N025: They also ask for the section numbers. For deposits it is forty-five ZA. For articles in safe custody, forty-five ZC. And for the locker, forty-five ZE.  [Deposits: s. 45ZA · safe custody: s. 45ZC · locker: s. 45ZE (BR Act)]
N026: One paper asked for the number of nominees under section forty-five Z. That is not quite right. Forty-five Z is about giving back paid cheques. But they want to hear four.  [s. 45Z itself: return of paid instruments · nomination: s. 45ZA to 45ZF]
N028: Only the first. The shares make a hundred. The locker allows only the queue. And a company is not a person of flesh and blood.  [1 ✓ · 2 ✗ only successive · 3 ✗ only individuals]
N031: What if the locker belonged to two sisters, and both always had to sign? One dies. Then her nominee cannot come alone. He comes together with the sister who is alive.  [Locker in joint names, joint signatures: access JOINTLY to surviving hirer(s) + nominee]
N034: No. The bank must not even take notice of such a letter. Only one thing stops the bank, an order from a court. It is the same for the deposit, for the chain and for the locker.  [Third-party claims: NOT binding on the bank · exception: decree, order, certificate of a COURT (s. 45ZB, 45ZD, 45ZF)]
N038: No. This stands in another law, the RBI Act, and that one was not changed here. So with a finance company it is still one person. Section forty-five QB. For the rest it is the same. A child can be named, with an adult who receives it. And when the nominee is paid, the company is discharged.  [NBFC deposits: s. 45QB, RBI Act: ONE nominee (not changed in 2025) · BANK deposits: up to 4]
N042: A fixed deposit of eight lakh. Three nominees at the same time. His wife fifty per cent, his mother thirty, a friend twenty.  [FD ₹8,00,000 · simultaneous: wife 50%, mother 30%, friend 20%]
N043: A locker, with the queue, first the wife, and then the son. And a parcel in safe custody. For this he had named his niece, who is nine, and an uncle who receives it for her.  [Locker: successive: wife → son · Safe custody: niece, 9; uncle appointed to receive]

### brbl/A12
N010: Within the RBI, who looks after this? For many years it was the BPSS, the Board for Regulation and Supervision of Payment and Settlement Systems. Since May twenty twenty-five it is the Payments Regulatory Board. The committee has six members, and half of it is new, because the Government sends three people.  [PAYMENTS REGULATORY BOARD (from 20 May 2025, replaced BPSS): Governor (chair) · Deputy Governor and Executive Director for payments · 3 CENTRAL GOVERN]

### brbl/A13
N040: Its directors are appointed for three years, and may serve six at most. And it keeps three separate funds: one for deposit insurance, one for credit guarantees, and one general fund.  [Nominated directors: 3 years, max 6 · 3 FUNDS: Deposit Insurance, Credit Guarantee, General · RBI may advance up to ₹5 crore]

### brbl/A19
N016: Tarun asks, what happens to my twenty shares if a truck hits me? You can write in one person, as with an account. A nominee. And that nomination overrides even a will.  [Shareholder may NOMINATE one person · overrides other laws and a will]
N017: And if a shareholder doesn't collect his dividend? After seven years it goes to the Investor Education and Protection Fund, the IEPF. Since the twenty twenty-five amendment, the same seven-year rule applies to the underlying shares, unpaid interest, and bond redemption money too.  [Unclaimed 7 YEARS → IEPF (Investor Education and Protection Fund): DIVIDEND · since 2025 also SHARES, bond INTEREST and REDEMPTION money]
N024: Such a person must own shares of at least five thousand rupees, counted by the ten rupees printed on them, the nominal value, not by the price on the market.  [Elected director: shares of ₹5,000 NOMINAL value (✗ market value) · fit and proper]
N052: No. It must be five thousand.  [Minimum nominal ₹5,000]

### brbl/A21
N016: The Government can add up to six more. And the outside shareholders elect one, two or three, depending on how much they hold.  [+ up to 6 nominated · + elected by shareholders: 1, 2 or 3]

### brbl/A22
N032: Everything else from the reform of twenty twenty-five holds for them as for us. Up to four nominees. And the fortnight which ends on the fifteenth, and on the last day of the month.  [Same as other banks: up to 4 NOMINEES · FORTNIGHT: 1 to 15, 16 to month end]

### brbl/A25
N038: From the middle floor on there must be three committees. One for the audit. One for who gets a post and what he is paid. And one for the risks, which may sit in the Board or below it.  [MIDDLE + UPPER: AUDIT COMMITTEE · NOMINATION AND REMUNERATION COMMITTEE · RISK MANAGEMENT COMMITTEE]

### brbl/B02b
N026: And a school child's account with eleven large credits in one week? The same way. Who is the guardian, where's it from, what is it for? Then to the principal officer.  [Minor's account: check the GUARDIAN, source, purpose → principal officer]

### brbl/B06
N012: Two small things on the edge. A post office savings bank is a banker too, for this Act. And old customs, such as the hundi, stay valid, unless the paper says no.  [BANKER includes POST OFFICE SAVINGS BANK (s. 3) · local usage (HUNDI) is saved]
N046: No. It binds all the others who signed. Only not the boy.  [s. 26: binds ALL parties EXCEPT the minor]

### brbl/B09
N008: And if a girl of fourteen brings a cheque in her own name? She may.  [MINOR as payee: may present and give a valid discharge (s. 26)]
N009: But if it says five crore, one asks questions first. Whose is it, and what for? You learnt that at the beginning.  [₹5 crore presented by a minor → KYC, source, purpose checks first]

### brbl/B09b
N036: Only one director is safe from it, the one whom the Government has nominated.  [✗ GOVERNMENT-NOMINATED director]

### brbl/B14
N040: And three whom the Central Government sends. The secretary for financial services, the secretary of the ministry for information technology, and one expert.  [3 nominated by the CENTRAL GOVERNMENT: Secretary DFS · Secretary MeitY · 1 expert]

### brbl/C03
N052: Two crore. Up to August twenty twenty-five it was five lakh, that's the old answer. His wife and his minor children count with him, by the way. And in a partnership, it's simply more than ten per cent.

### brbl/C31
N048: Five marks from Lingadahalli. The Lingadahalli Commercial Bank has branches in two States, and in April it chose the fifty per cent way. In May it earned interest on loans, interest on credit cards, processing fees, and rent for lockers. Sumitra keeps the books.  [Case · Lingadahalli Commercial Bank · 50% option from April · May: LOAN interest · CREDIT CARD interest · FEES · LOCKER rent · Sumitra]

### brbl/D01b
N004: Eighteen years. From this birthday on you may sign, says section eleven. Before that you're a minor. And it makes no difference that a court's given you a guardian. In the old days that made it twenty-one.  [MAJORITY: 18 YEARS completed ( Majority Act 1875 ) · old: 21 with a court guardian]
N005: Now the case, Mohori Bibee against Dharmodas Ghose. She stood for the lender. In Calcutta a young man called Dharmodas Ghose borrows money, twenty thousand rupees, and mortgages his house. He isn't of age yet. Then he goes to court himself and says, the mortgage doesn't count, I was a child.  [MOHORI BIBEE v. DHARMODAS GHOSE, 1903: a MINOR mortgaged his house for ₹20,000, then asked the court to cancel it]
N009: No. This rule is only for people who can make a contract. A minor can't.  [✗ NO REFUND · sections 64 and 65 don't apply to a minor]
N018: A minor's agreement is void from the beginning. Section eleven.  [MINOR'S agreement VOID AB INITIO · SECTION 11]
N021: Nagaveni. A minor may act as an agent. He only binds the one who sent him.  [minor as AGENT ✓ binds the PRINCIPAL, not himself]

### brbl/D03
N076: Which papers of yours contain the sentence, I'll make good the loss? Look at the one for your locker.  [Your task: find 1 INDEMNITY among your own papers]

### brbl/D06
N003: Mr. Sadashiva asks his question. Who promised what to whom? You gave him the sacks so that he presses them, and he's promised to give you back the oil. The Indian Contract Act calls that bailment, under section a hundred forty-eight, and it was asked more than fifty times. Whoever understands the sacks understands the locker in   [BAILMENT: who OWNS, who HOLDS? · CARE · used WRONGLY · MIXED up]

### brbl/D06b
N080: The small one's for work on this one thing, the great one's for everything that's owed. Bankers, factors, wharf owners, High Court lawyers and policy brokers. Not the sealed box, not the locker, and not what was left by mistake.

### brbl/D08
N017: No. Anybody can be an agent. Kavya's only sixteen, and it's valid.  [✗ ANY person ( section 184 ), a MINOR too]

### brbl/D13
N087: The cousin's boy's seventeen, and he's already in the shop every day, better than his father. Take me in, he says. Chandrappa likes the idea. Priyanka doesn't. He's a minor.  [Next time: a MINOR in the firm, and who may LEAVE]

### brbl/D14
N003: And at the bank Priyanka asks only one thing. If the firm goes under next year, does Vikas lose his moped, or his whole future? That's what it's about today. How you come in while you're still a child. And how you get out again.  [a MINOR comes IN: rights? risk? · at 18? · a partner goes OUT: retire · expelled · insolvent · dead]
N095: Priyanka gives Vikas a calendar. She's circled one day in it, half a year after his birthday. Don't forget it, she says. Tell me what he may do and what he risks, what happens in those six months, and how a partner gets out.  [MINOR: gets? risks? · 6 MONTHS: silent = ? liable since? · RETIRE: old debts? new debts?]

### brbl/D17b
N089: Kavya signs the paper for the nominee with a very serious face. And you look after your head, she says. Tell me what's special about the one-person company, the two numbers for small, fifty-one, and the family.  [ONE PERSON: nominee? convert? · SMALL: 2 numbers? · GOVERNMENT? · SUBSIDIARY / ASSOCIATE?]
N090: One member, one nominee, no forced change. Ten and a hundred crore, both. Not less than fifty-one. More than half or the board is a daughter, twenty per cent an associate.

### brbl/D18
N026: In a One Person Company, there is one more clause naming the nominee.  [ONE PERSON company: + NOMINEE clause]

### brbl/D20
N096: By signing the memorandum, by writing and register, by depository. Outside are the minor, the unsound mind and the firm. Out by sale or by death. And seven, thirty, forty-five.

### brbl/D24
N003: You'll meet four people today who come in between two meetings. And then the one who's there all day.  [ADDITIONAL · CASUAL VACANCY · ALTERNATE · NOMINEE · then the MANAGING DIRECTOR]
N086: In September there are two new faces at the table. One goes when the aeroplane from Toronto lands. The other one stays till Mr. Hebbar's term is over. Tell me the four who come in between, each one with his time, and how long a managing director may stay in one term.  [ADDITIONAL until? · CASUAL until? · ALTERNATE when, until? · NOMINEE by? · MD how long?]

### brbl/D26
N046: Two people whom they send.  [2 individuals as their NOMINEES]

### ppb/A01b
N016: Now Suresh points to money his mill will not touch for a full year. Once money is left untouched for a set time, we move from demand deposits to term deposits.  [Fixed period -> Term Deposits]
N021: That is a notice deposit, says Thimmaiah. You lock it for a set period, and you can withdraw it after giving at least one complete banking day's notice.  [Notice Deposit: term deposit withdrawable on >= 1 complete banking day's notice]
N023: Gowri shakes her head. Bargaining starts at three crore rupees, in one single rupee term deposit. That is a bulk deposit.  [Bulk Deposit (RBI Deposits Directions, 2025): single Rupee term deposit >= ₹3 crore]
N032: Because CDs trade in the short-term money market among large investors, RBI keeps the minimum size large. The minimum denomination is five lakh rupees, and every larger CD must be in multiples of five lakh.  [CD denomination (RBI CD Directions, 2021): minimum ₹5 lakh and multiples of ₹5 lakh]
N067: No. A bulk deposit starts at three crore rupees in a single rupee term deposit. Two crore fifty lakh falls short.  [No · Bulk Deposit = ₹3 crore and above]
N088: One small question before we meet again. When Suresh deposits fifty thousand rupees at the counter, who owes money to whom, and how does that flip when he takes a loan or rents a locker? Notice it in your own branch before the next class.  [Homework: Deposit vs loan vs locker — who owes whom?]

### ppb/A02
N026: Three: when a customer relies completely on the bank's advice in a fiduciary tie of full trust. And in a family trust, if a grandparent puts property in trust for a child, the minor is the beneficiary and the grandparent who creates it is called the author.  [3. fiduciary trust · Minor trust: minor = Beneficiary, transferor = Author]
N028: Gowri adds one more case. When a depositor or locker hirer dies, the bank pays the balance or opens the locker to the nominee or survivor. That nominee is not the owner, only a trustee for the legal heirs.  [Deceased deposit / locker: Nominee / survivor = TRUSTEE for legal heirs (NOT owner)]
N061: Must he wait till the other branch confirms that the lost draft was not paid? That confirmation is called non-payment advice, and it takes time. So for a small draft, up to five thousand rupees, RBI lets the bank give a duplicate at once, against his indemnity.  [Duplicate DD ≤ ₹5,000: on indemnity without non-payment advice · Deceased claim w/o nominee: Annex VII Bond]
N070: No. A nominee who receives a deceased depositor's funds holds them only as a trustee for the legal heirs, never as the absolute owner.  [No: nominee holds ONLY as trustee for legal heirs]

### ppb/A03
N049: Why keep them apart? So the officer filing daily reports does not grade their own homework. RBI strictly forbids nominating the Principal Officer as the Designated Director.  [Rule: Principal Officer CANNOT be nominated as Designated Director]

### ppb/A03b
N031: Now look at the single fake five-hundred-rupee note in Keerthana's tray. That is the Counterfeit Currency Report, or CCR. Does CCR wait for a rupee limit or a bundle of notes? No. Every single counterfeit note of any denomination goes into the CCR to FIU-IND by the fifteenth of next month.  [CCR: ANY counterfeit note (no amount or count limit) -> 15th of next month]

### ppb/A04
N041a: Even a Basic Savings Bank Deposit Account, or BSBDA, is a full-KYC zero-balance account with no balance or credit cap. It gives at least four free withdrawals a month, twenty-five free cheque leaves a year, and allows only one BSBDA across all banks.  [BSBDA: full KYC · zero balance · no balance/credit cap · >=4 free withdrawals/mo · 25 free cheques/yr · max 1 across banks]

### ppb/A05
N003: The account, yes. Since first July twenty twenty-five, a child of any age can have a savings account or a term deposit through a guardian. And the guardian may be the mother, even while the father is alive.  [Eff. 1 Jul 2025: Minors of ANY age via natural/legal guardian or mother]
N004: And Meghna is over ten. From ten years a child may even open the account alone and run it alone. But no overdraft, says Gowri. The account of a minor may never go below zero.  [Age 10+: independent SB/TD operation · Minor account can NEVER be overdrawn]
N009: So what if some bank does lend money to Meghna? Her contract is void from the first day, as if it had never been written. The bank cannot recover the loan. And if she had pledged a gold chain for it, the bank could not keep the chain either.  [Minor's contract = void ab initio · Cannot lend or appropriate minor's pledged assets]
N010: But a child must eat, says Asha. If a shopkeeper gives an orphan boy rice and clothes, does he lose his money? No, for such necessaries there is Section sixty-eight. He is paid out of the boy's property, if there is any. The boy himself never owes him anything.  [Contract Act s.68: Necessaries reimbursed ONLY from minor's estate, never personally]
N011: Now Meghna puts a cheque on the glass. Her uncle has sent it for her birthday, payable to bearer. Can we pay a child? We can. Section twenty-six of the Negotiable Instruments Act lets a minor pass on a cheque. It binds everybody else, but not her. So the bank has paid the right person, and it is safe.  [NI Act s.26: Minor can negotiate cheque binding others (not self) -> valid discharge]
N017: Now the form. Whose papers does Keerthana need, the girl's or the mother's? Ask yourself who will run the account. Meghna will run it alone, so we take Meghna's own KYC. Her little brother is six, and Asha will run his account. So for him we take Asha's KYC, and a proof of his age.  [Minor >=10 self-operated: minor's KYC · Minor <10 guardian-operated: guardian's KYC]
N018: Who is the guardian by law? For a Hindu child, the Hindu Minority and Guardianship Act of nineteen fifty-six says: the father, and after him the mother. You heard already that RBI is more generous. In a bank the mother can open the account at any time, as long as it stays in credit.  [Hindu Minority & Guardianship Act, 1956 s.6: father, then mother · RBI allows mother anytime]
N020: Meghna's cousin is fifteen. Can we two have one account together, she asks. Good idea, but no. Each of them can have an account alone. Two minors together in one account, that is not possible.  [Two minors CANNOT open a joint deposit account together]
N020a: And together with her mother? There the guardian runs the account, for the child. So the bank does not write, either or survivor, on it. That is for two adults. And a current account is not for a child at all. Only savings and term deposits.  [Minor + guardian: NOT 'either or survivor' · guardian operates · no CURRENT account or overdraft for a minor]
N021: And in five years, on her eighteenth birthday? Then everything is taken fresh: new operating instructions, a new signature, a new photograph. And if a guardian has run the account until then, the young person also confirms the balance in writing.  [Minor turning 18: fresh instructions · specimen signature · fresh photo · balance confirmation]
N026: So Bharati, the music teacher, gets everything. A cheque book, an ATM card, net banking, a locker, a current account if she needs one. She must not be treated differently from anybody else.  [Visually impaired: ALL banking facilities without discrimination]
N029: And if somebody is of unsound mind, so that he cannot understand a contract? Then only a guardian can act for him. Either the court appoints one, or, for some disabilities, a Local Level Committee under the National Trust Act of nineteen ninety-nine. That guardian may open the account and run it. But he may not name a nominee fo  [National Trust Act, 1999: Local Level Committee guardian accepted · Guardian CANNOT appoint nominee]
N046: Other photographs have their own small rule. On a small account the customer signs his own photograph. Meghna will bring a new one at eighteen. And for a locker, the bank keeps passport photographs of everybody who hires it, and of everybody who is allowed to open it.  [Small a/c: self-attested photo · Minor->Major: fresh photo · Locker: passport photos of hirers & operators]
N061: The first. She is over ten, so she can run her own account. But not one with her brother, because both of them are minors.  [Alone: yes (10+) · Two minors jointly: no]

### ppb/A05b
N004: And if he goes before you? Then the money is yours, not the nephew's. Harish comes only when both of you are gone. Kamala looks at her husband. See, she says, the box on the form was important after all.  [Surviving joint holder beats nominee · Nominee's right arises ONLY after ALL holders die]
N028: Not your sister, says Gowri. In every joint deposit, with a survivor clause or without one, the nominee waits until the last of the holders has died. This has come up again and again in past exams.  [Any joint deposit (Para 285): nominee's right arises ONLY after ALL depositors die]
N033: First, Ramana and Usha. Five years, a joint fixed deposit, Former or Survivor, and Tarun is the nominee. They never signed any letter about breaking it early. In the second year Ramana dies. Usha and Tarun both stand before Latha, and both want the money today.  [Scenario 1: Ramana & Usha (F or S FD, nominee Tarun, no premature mandate) · Ramana dies in year 2]

### ppb/A06
N006: Is the shop a separate person from Chandrappa? No. A sole proprietorship is only a man with a signboard. If the shop owes money, he owes it, with his house and with everything else he has. And because he is one person, he can also name a nominee, as in a personal account.  [Sole prop = NOT a separate legal entity · Same person in law · Nomination allowed]
N035: He cannot be a partner, because a partnership is a contract, and he is a minor. But the law leaves a small door open. If all partners agree, he may be admitted to the benefits. So he gets a share of the profit, and he is not personally liable.  [Section 30(1): Minor CANNOT be full partner · Admitted to benefits with ALL partners' consent]

### ppb/A06b
N008a: But a company does not die, says Keerthana, and its only owner can. Exactly. So she must write one more name into the company's charter, and that person must agree in writing. This is the nominee. If something happens to her, he becomes the member.  [OPC mandatory nominee: 1 nominee named in MOA with prior written consent]
N021a: Then the money. How much can the owners lose, that is liability. How big is it, that is share capital. And at the end the founders sign for their first shares, that is subscription. In your sister's company the nominee stands here too. The names of managers do not.  [MOA Clauses 4–6: Liability · Capital · Subscription (>=1 share) · (+ Nominee for OPC)]
N049: A nominee, who has agreed in writing. And it is not too early. She may change at any time.  [1 mandatory nominee (written consent) · Voluntary conversion any time]

### ppb/A07
N031: All these have one name in the exam: time deposits, or term deposits. You leave the money for an agreed time. The notice deposit that Suresh took belongs here too, the one where you warn us one full banking day before.  [Time deposits = FD · recurring · reinvestment · notice deposit (1 full banking day's notice)]
N037: You know the answer already, from Suresh and his cousin. For a big deposit, called a bulk deposit, the bank may fix a special rate. But for a bank like ours, big begins at three crore rupees in a single deposit.  [Bulk deposit: Scheduled Commercial Banks = Rs 3 crore and above (single Rupee term deposit)]

### ppb/A07b
N006: Then the bank looks at two rates, the savings rate and the rate of your old deposit. And it gives you the lower one.  [Unclaimed matured FD: savings rate or contracted rate, whichever is LOWER]
N023: Fathima has saved something, and she wants to put it away. For how short a time can I do it, she asks. Seven days at least.  [Term deposit: minimum 7 days]
N051: And he named no nominee, she says. Must I go to court now? For small and middle sums, no. Since April twenty twenty-six we do it with simple papers up to fifteen lakh rupees. The family signs a bond of indemnity.  [No nominee: simple procedure up to Rs 15 lakh (from 1 Apr 2026) · indemnity bond]
N085: Keerthana takes the old slip from under the cloth and tears it up. Then she takes a new one, and writes two questions on it.  [Next: sleeping accounts and nominees]

### ppb/A08
N003: Behind him wait Harini and Manoj, with their four names on a paper. First we wake up the old man's account. Then we see where the four names may go, and what happens when a lawyer asks for our bank's books.  [Two questions: a sleeping account · four nominees at once]
N004: Closed, no. But it sleeps, says Thimmaiah. If the customer does nothing in a savings or current account for more than two years, it becomes an inoperative account.  [Inoperative account: savings / current, NO customer transaction for more than 2 years]
N010: I also have a fixed deposit with you, says Siddappa, for five years. I never touch that. Does it sleep too? No. A fixed deposit is made for lying still. Only savings and current accounts can fall asleep.  [Fixed deposit: never inoperative during its term]
N012: The government may pay late, and that is not the child's fault. So the bank keeps these accounts apart in its computer, and they never become inoperative.  [Scholarship / DBT accounts: segregated, never inoperative]
N021: After ten years it is called an unclaimed deposit, and it leaves the bank. It goes to RBI, into the Depositor Education and Awareness Fund. In short, the DEA Fund.  [Unclaimed deposit: 10 years or more → RBI's DEA Fund (DEAF)]
N026: A list of all these forgotten accounts goes to RBI once a year, within thirty days after the thirty-first of December.  [Annual return of unclaimed accounts: within 30 days of the calendar year's close]
N027: Now a different clock, and it has come up more often than all the others. Siddappa's nephew worked in Muscat, and he had a deposit here in US dollars. It matured four years ago. Nobody came for it.  [Unclaimed foreign-currency deposit, matured 4 years ago]
N032: Siddappa signs his request, and Harini and Manoj move up. Both their fathers died without a word about their bank accounts, and the families ran from office to office for two years. We do not want that for ours.  [Why nomination: families without delay]
N033: A nominee is the person to whom the bank may pay after a death without waiting for a court. In our banks that idea is about fifty years old. It came from the Talwar Committee.  [Nomination: recommended by the Talwar Committee (1975-77)]
N034: But we have four people whom we love, says Harini. My sister told me, one nominee is allowed, not more. Your sister was right, until the thirty-first of October twenty twenty-five. Since the first of November it is up to four.  [Banking Laws (Amendment) Act 2025, from 1 Nov 2025: up to 4 nominees · old: 1 (2 for a joint locker)]
N038: Manoj laughs. You cannot cut a chain into shares. So for a locker, and for things that you give us in safe custody, only the queue is allowed. Up to four again, but one after the other.  [Locker · safe custody: up to 4, SUCCESSIVE only]
N039: Now something for the paper, because the examiner asks for the sections. All of them are in the Banking Regulation Act, and all begin with forty-five Z. A for a deposit. C for safe custody. E for a locker.  [BR Act: 45ZA deposits · 45ZC safe custody · 45ZE lockers]
N040: And the order in the queue has a section of its own, a new one, forty-five Z-G.  [New s. 45ZG: priority of successive nominees]
N041: Harini has a sheet of paper with the names. We have three fixed deposits, she says, so please write on it, for all three. No, says Keerthana. Every deposit needs its own nomination. Three deposits, three forms.  [Separate nomination for EACH deposit / FD]
N042: One of my four is the temple in our street, says Manoj. The trust is very old. But a trust cannot be a nominee. It must be a living person.  [Nominee = natural individual only · no trust, no company]
N045: Three. She needs a form for each deposit. In the locker the daughters cannot stand side by side, only one after the other. And an orphanage is no living person.  [1. Separate forms · 2. Locker: successive only · 3. Individuals only]
N048: And if there is a will, the will decides who keeps it. A nomination does not change a will, and it does not change the law of inheritance.  [Nomination never overrides a will or succession law]
N051: How do we know that you have not lost our form? The bank must answer within three working days. It says yes, or it says in writing why not. And on the receipt it prints: nomination registered, with the name.  [Acknowledge or reject with reasons: 3 working days · 'Nomination Registered' + name on passbook / FDR]
N052: An old man on the bench has heard everything, and he does not like it. I trust nobody, he says. No nominee. Then he writes that down for us. And if he will not even write, we make a note. But we may not refuse the account, and we may not let him wait for it.  [Customer declines: written declaration, or bank records the refusal · account NOT refused or delayed]
N053: He is a pensioner. Is it the same for my pension account? Yes, for the money that lies in it. It is a deposit like any other, so up to four nominees. But the Atal Pension Yojana, the government's pension for workers, has its own rule.  [Pension account balance: s. 45ZA, up to 4 nominees]
N055: And if there is no nominee, and somebody dies? That was Shanta's case. The bank has fifteen days to settle it. And up to fifteen lakh rupees it pays without a court paper.  [Recall: 15 calendar days · simple claim up to Rs 15 lakh · missing person below Rs 1 lakh]
N066: Jayanna grew silk, and he forgot things. His savings account was silent for eleven years, and the money is with RBI now. And there is a fixed deposit, which he held together with his wife Leela. His nephew is the nominee.  [Jayanna: savings silent 11 years (DEA Fund) · joint FD with wife Leela · nominee: nephew]
N076: Five short ones, in the words of the paper. One. Which committee brought nomination into Indian banks? A: Talwar. B: Damodaran. C: Nayak.  [1. Nomination: Talwar · Damodaran · Nayak?]
N084: Five. After how many years does an unclaimed deposit in foreign money become rupees? A: two. B: three. C: ten.  [5. Foreign-currency deposit crystallised after? 2 / 3 / 10 years]
N085: Three. Two is for the sleeping account, and ten is for RBI's fund.  [3 years · (2 = inoperative · 10 = DEA Fund)]
N091: How would you tell it to your parents this evening? Do something in every account once in two years. If you forget it, it costs nothing to wake it up. After ten years look for it at your bank all the same. And write down your nominees, four if you like, but tell them that they only carry the money home.

### ppb/A08b
N073: The nominee, and the whole forty-five thousand. The order came too late.  [Rs 45,000 to the nominee]

### ppb/A09b
N062: And if he dies, the bank has its fifteen days again. For a locker a late bank pays more than for a deposit: five thousand rupees for every day.  [Locker / safe custody claim: after 15 days → Rs 5,000 per day of delay]
N080: Three. Which of these is not offered to senior citizens? A: a priority counter. B: doorstep banking above seventy. C: free insurance for what lies in their locker.  [3. NOT available to seniors?]

### ppb/A10b
N064: They took a joint loan of two lakh for a shop, each of them liable for all of it, and it is overdue. Sharada has a fixed deposit in her own name. And Pampanna has a locker.  [Joint loan Rs 2 lakh overdue · Sharada: FD, sole name · Pampanna: locker]
N079: Four. To which account does Clayton's rule belong? A: a fixed deposit. B: a cash credit. C: a locker.  [4. Clayton's rule applies to?]

### ppb/A14
N042: And a last quick one. What did we learn with Meghna, the girl with the cheque from her uncle? A minor may write and pass on such a paper. Everybody is bound by it, only not the minor.  [s. 26: minor's signature binds all parties except the minor]

### ppb/A15
N039: You ask the boy for his signature and his address on the back. That he is a child does not matter for a payment. You learned it with Meghna.  [Take his signature, name, address on the reverse · minor can receive payment (s. 26)]

### ppb/A17
N032: By the fifteenth of June. And for the ten days the fixed deposit rate.  [1 June + 14 days = 15 June · term deposit rate]

### ppb/A18b
N042: And one thing is important for you, says Gowri to Akkamma. If you do not touch this account for three years, it will not fall asleep. You know why, you were there when Siddappa's account woke up.  [DBT / scholarship zero-balance accounts: never marked inoperative]
N071: Akkamma pays Bhoomika back the ten rupees for the bus. With star ninety-nine hash. It takes her four minutes, and nobody in the hall dares to help her.  [Next: lockers, shares and government business]

### ppb/A19
N003: First, what do we do for him? We do not take his chain. We do not even want to know what he puts in. We only rent him a small room of steel.  [Locker = the bank rents out SPACE]
N006: A tenant signs a contract. So who cannot have a locker? Behind Maruthi stands his son Prajwal, fifteen years old, and he has some old coins.  [Prajwal, 15 · old coins · own locker?]
N007: He cannot. You know why, from Meghna: a minor cannot enter into a contract. This exact point has been asked eight times in past exams.  [MINOR: cannot hire a locker (Contract Act s. 11)]
N010: Some people pay for one year and are never seen again. So the bank may ask for a fixed deposit at the start. It covers three years of rent, and what it costs to break the door open.  [Term deposit allowed at allotment: 3 YEARS' rent + break-open charges]
N011: But not from him. He has been a good customer for twenty years. From a long-standing customer like him, or from somebody who already has a locker, the bank cannot demand this fixed deposit.  [NOT from existing locker holders or customers with a satisfactory account]
N015: Then Thimmaiah goes out. He does not look. And before the evening Maruthi gets a message on his phone: your locker was opened today at eleven.  [SMS and e-mail alert before the end of the day of each operation]
N017: A camera looks at the people who go in and out. How long are the pictures kept? You have heard the number in the vault: one hundred and eighty days.  [CCTV of locker area: at least 180 days]
N024: Can he buy insurance for the chain here at the counter? No. We may not sell him one, because then we would have to know what is inside.  [Bank must NOT offer insurance of locker contents]
N038: And if it is his alone, he should name somebody today. Remember Harini and Manoj? For a locker, you can name up to four nominees, but only one after the other, not all at once. And he can cancel the name on any day, or put in another one.  [Nominees: up to 4, SUCCESSIVELY only · BR Act s. 45ZE]
N039: When the nominee comes with all papers, we have fifteen days. After that every day costs the bank five thousand rupees.  [Claim: 15 calendar days · then Rs 5,000 per DAY]
N040: Do not confuse this with a delayed deposit claim, where the bank pays the Bank Rate plus four per cent.  [Late DEPOSIT claim: Bank Rate + 4 % a year · late LOCKER claim: Rs 5,000 a day]
N055: Five short ones, as the paper asks them. One. Who cannot hire a locker? A: a trust. B: a minor. C: a firm.  [1. Not eligible for a locker?]
N061: Four. The bank and the customer, what are they to each other with a locker? A: debtor and creditor. B: lessor and lessee.  [4. Relationship?]

### ppb/A21b
N031: Which of these three will he take? Shantha did not get back her locker key deposit. Murthy was refused a home loan. And Rosy has a case in court about the same draft.  [Shantha: deposit not returned · Murthy: loan refused · Rosy: same matter in court → which one?]

### ppb/A22b
N042: If the buyer has died, then his heirs. For a child the father or the mother. So the three women can come with one association together.  [Legal heir · parent or guardian of a minor]

### ppb/AR
N051: Four. In a deposit side by side or one after the other, in a locker only one after the other.  [Up to 4 · deposits: simultaneous or successive · locker: successive only]
N090: F-C-N-R. Only fixed deposits, from one to five years.  [FCNR(B): term deposit, 1 to 5 YEARS]
N124: Nine, who is what. Ten, the papers. Eleven, whose account. Twelve, money that sleeps.  [9 relations · 10 KYC · 11 accounts · 12 inoperative, nominee, garnishee]
N125: One, notes and lien. Two, cheques. Three, those from abroad. Four, sending. And before five, complaints.  [1 cash, lien · 2 cheques · 3 NRI, FEMA · 4 payments, locker · 5 Ombudsman, consumer, RTI]

### ppb/B01
N045: And what about a young man who was admitted to the benefits of his father's partnership firm while he was a minor? When he turns eighteen, he has six months to say, I stay or I go. If he says nothing, he is in.  [Minor admitted to benefits: 6 MONTHS after majority (or knowing) → public notice · silence = partner]

### ppb/B07
N046: No. What is in a locker is not given to us as security. We only rent her the box.  [Locker contents: NO right]

### ppb/B08
N016: And with a minor it is the same, void from the first day. But whoever supplied a minor with necessaries, like food or clothes, is paid out of the minor's own property.  [MINOR: void ab initio · necessaries: from the minor's PROPERTY (s. 68)]

### ppb/B09b
N008: And when does it not work? When he gave us the thing for a special purpose, or we have agreed on something else. The box in safe custody. What lies in his locker. Money that he only holds for others.  [NO lien: SAFE CUSTODY · LOCKER contents · trust money · specific purpose · contrary agreement]

### ppb/B14
N034: Then a man dies, and there is no nominee. Up to fifteen lakh the family signs a bond of indemnity, and nobody goes to court.  [Death claim without nominee, up to Rs 15 LAKH: BOND OF INDEMNITY]

### ppb/B25
N028: Fifteen per cent from the minorities.  [MINORITIES: 15 %]

### ppb/C05c
N017: How high it is depends on her account. For the simplest account of all, the Basic Savings Bank Deposit Account, or B-S-B-D-A, it is five thousand rupees. The paper has asked for that eight times.  [BASIC savings account (BSBD): max Rs 5,000 (asked 8 times)]

### ppb/C06b
N042: Three kinds of people are involved in DigiLocker. The citizen whose documents are stored there is called the resident.  [1. RESIDENT: owns the documents]

### ppb/C08
N016: It comes in denominations, from fifty paise up to two thousand rupees.  [Denominations: 50 PAISE to Rs 2,000 (retail)]

### rbwm/A02
N056: At the top of the staircase there is one single store of customer data, and every product takes from it. Rahmath would type Kavya's name, and see everything, the deposit, the card, the locker.  [One CENTRAL customer database (100 %)]

### rbwm/A04
N040: Next, we add something that Shanta does not have. The fees from lockers, from insurance, from guarantees. Five lakh. We call it other income, or non-interest income.  [+ OTHER INCOME (non-interest income) 5]

### rbwm/B01
N050: Mind the two deposits. The special term deposit is on level four, the senior citizens' term deposit on level five.  [SPECIAL term deposit: esteem · SENIOR CITIZENS': self-actualisation]

### rbwm/B02
N021: And the flexi deposit. It is a savings account from which the extra money goes by itself into a fixed deposit, and comes back when it is needed. Two in one.  [FLEXI DEPOSIT (sweep) = savings + term deposit = AUGMENTED]

### rbwm/B03
N040: Shivanna has another two lakh that he will not need for a year. For that we have the term deposit. A fixed time, a fixed rate.  [TERM DEPOSIT = TIME deposit: fixed period, fixed rate]
N044: How short may a term deposit be? At least seven days.  [Minimum: 7 DAYS]
N055: And then there are our people abroad. A deposit of a non-resident in an N-R-E, or Non-Resident External account, with money from abroad, must stay one year at least. In an N-R-O, or Non-Resident Ordinary account, for income from India, seven days are enough.  [NRE term deposit: minimum 1 YEAR · NRO: 7 days]

### rbwm/B03c
N004: A locker is a space that we rent out. What is in it, we do not know, and we do not want to know.  [LOCKER = the bank rents out a SPACE]
N006: May we ask them for a fixed deposit, as security? Yes, but not more than three years' rent, plus the cost of breaking the lock.  [TERM DEPOSIT as security: at most 3 YEARS' RENT + BREAK-OPEN charges]
N008: Each time somebody opens the locker, a message goes to the phone before the end of the day. If Saroja reads it and was not here, she will call at once.  [SMS and EMAIL before the end of the day]

### rbwm/B05c
N009: If he does not want to, he puts that in writing. But we may not refuse the account for it.  [Refuses nomination → written note, account is still opened]
N034: A minor cannot make a binding contract. And because his account may never go below zero into an overdraft, a current account is generally not for him.  [MINOR ✗ generally no current account: no contract, NO OVERDRAFT]
N035: But a savings account and a fixed deposit, yes. From ten years on he may even run it himself, if the bank agrees.  [MINOR: savings, term deposit ✓ · from age 10 on his own]

### rbwm/B06b
N005: Anybody below eighteen is a minor.  [MINOR = below 18]

### rbwm/B06c
N005: To see what happened to it, we go through those eleven years one by one. When does an account fall asleep? If the customer has done nothing with it for more than two years.  [INOPERATIVE account: no customer transaction for MORE THAN 2 YEARS]
N008: Such an account is called inoperative. The paper asks for this number again and again, two years.  [More than 2 years: asked often]
N019: But Prabhakar did not write after two years, and not after five. When ten years are over, the money must leave our bank.  [10 YEARS without operation or claim → UNCLAIMED DEPOSIT]
N026: After more than two years it is inoperative. After ten years the money goes to the fund at RBI.  [2: inoperative · 10: unclaimed → DEAF]
N032: It is in the Banking Regulation Act. For deposits Section forty-five Z-A, for lockers Section forty-five Z-E.  [Deposits: SECTION 45ZA · lockers: SECTION 45ZE]
N033: Until October twenty twenty-five, she could name only one. She had four children, and three were hurt.  [Before: only ONE nominee]
N034: Since the first of November twenty twenty-five, she can name up to four.  [Since 1 NOVEMBER 2025: up to FOUR nominees]
N035: The amendment was passed in April of that year, while this nomination rule took effect in November. The exam likes to mix up those two dates.  [Act notified 15 April 2025 · nomination in force from 1 NOVEMBER 2025]
N036: There are two ways. Either all at once, each with a share. Forty, thirty, twenty, ten. That is simultaneous nomination.  [1. SIMULTANEOUS: together, with SHARES in per cent]
N037: Or one after the other. The second one gets the money only if the first is no longer alive. That is successive nomination.  [2. SUCCESSIVE: one after the other; next one only if the earlier one has DIED]
N038: For a deposit she can choose between the two. For a locker, only the successive kind is allowed.  [DEPOSIT: either way · LOCKER and safe custody: only SUCCESSIVE]
N041: No. For a locker only one after the other.  [Lockers: successive only]
N043: And you can always change your mind. You can make a nomination, cancel it, or change it. Earlier the bank had three forms for that, one for each, and today one form is enough.  [MAKE · CANCEL · CHANGE (old forms DA1, DA2, DA3; since Nov 2025 one form)]
N047: If the bank is late with opening a locker for the family, it pays a fixed amount, five thousand rupees for each day.  [LOCKER: Rs 5,000 A DAY]
N048: And if there is no nominee? Then the family would normally need a paper from the court, to prove that they are the heirs. But up to fifteen lakh, the bank makes it easy. A simple claim is enough, without the court.  [NO nominee: up to Rs 15 LAKH: simple procedure, no court paper]
N049: If two people hold a deposit together, the nominee has to wait. He gets the money only when both have died.  [JOINT deposit: nominee's right only after ALL holders have died]
N085: Gulzar Begum has decided. Four children, twenty-five per cent each. For the locker she writes the youngest first. The other three look at each other for a long time.

### rbwm/B07
N016: Now suppose a cousin of Siddappa, who works in Muscat, wants to join in. With foreign earnings from there, in an N-R-E, Non-Resident External, deposit, he must keep the money for at least one year.  [NRE term deposit: at least 1 YEAR · free of Indian income tax · may go back abroad]

### rbwm/B07b
N033: Now it gets a little complicated, but it was asked. An uncle had ten lakh in a deposit in his name alone, and three nominees with shares. His wife fifty per cent, a brother thirty, a sister twenty.  [Rs 10 lakh · wife 50 % · brother 30 % · sister 20 %]
N036: And the other five? The shares of the two who died are void. That part goes to the legal heirs, by the ordinary way.  [Rs 5 lakh → LEGAL HEIRS (shares of dead nominees lapse)]
N038: If you name or change a nominee, the bank must confirm it within three working days, and print it on the receipt.  [Nomination: confirmed within 3 WORKING DAYS · ]

### rbwm/B18b
N023: One type of loan is spared. If someone borrows against his own fixed deposit or life insurance policy, and enough value is left to cover the loan, it does not become N-P-A.  [Exception: loans against own TERM DEPOSIT, NSC, KVP, LIFE POLICY with enough margin]

### rbwm/C05b
N001: There are two Rahmaths in the computer. Both live in Davanagere, both were born in May. One has a savings account and the other a locker. Rahmath of Bhadra Bank looks at the screen and says, that is me, twice. Hello, whichever of you that may be.  [JAIIB Retail Banking & Wealth Management · Module C · May / June 2027]
N086: Which one of me did you delete, asks Rahmath. The one with the locker, says Chethan. She goes to look whether her locker is still there.

### rbwm/D02b
N026: Exams still ask about an older seven point seven five per cent government savings bond, sold from January twenty eighteen to May twenty twenty from one thousand rupees upwards. It even had the word taxable in its name.  [7.75 % SAVINGS (TAXABLE) BONDS, 2018: 10 January 2018 to 28 May 2020 · from Rs 1,000 · minors through guardians]

### rbwm/D10
N020: Can a minor have one? Yes, but only as the sole holder, not together with somebody else.  [MINOR: YES, only as SOLE holder (asked 5 times)]

### rbwm/D13b
N022: And here is a surprise. A credit card charges four per cent a month. On paper that is forty-eight per cent a year. But the effective annual rate is about sixty.  [4 % a month: nominal 48 % → EAR about 60 %]

### ieifs/A01
N057: And today? In twenty twenty-five to twenty-six the real GDP grew by seven point seven per cent. Real means that higher prices are taken out, so only the additional goods are counted.  [2025-26: REAL GDP +7.7% (nominal +8.9%, real GVA +7.9%) · July to September 2026: +7.9%]
N063: There are two ways to measure, then. The first one uses current prices and the bank's exchange rate. Books call it nominal GDP in dollars. In this list India is the fourth largest economy, with about four and a half trillion dollars.  [NOMINAL, at the exchange rate: 4th · about 4.51 trillion dollars (2026)]

### ieifs/B04
N073: There are also three circles named with an L, for liquidity. L one matches M four by covering the post office, while L two and L three reach out to financial institutions and finance companies.  [LIQUIDITY AGGREGATES: L1 = NM3 (broad money of residents) + post office savings banks (no NSC)]

### ieifs/B05
N043: For the whole country you cannot make crosses. So you calculate. You take the value of all that the country has made and sold in the year, and divide it by the money.  [VELOCITY = NOMINAL GDP ÷ MONEY SUPPLY (M3)]

### ieifs/B07
N039: The third way takes everything that India makes in a year. You count it twice. Once with this year's prices, that is the nominal GDP.  [NOMINAL GDP: at this year's prices]
N041: Now divide the first by the second, times a hundred. What comes out is only the price part. This is the GDP deflator.  [GDP DEFLATOR = NOMINAL GDP ÷ REAL GDP × 100]
N042: Suppose nominal GDP is twelve hundred and real GDP is one thousand. Divide twelve hundred by one thousand and multiply by a hundred, and you get one hundred and twenty.  [1,200 ÷ 1,000 × 100 = 120]
N084: Nominal by real, times a hundred.  [NOMINAL ÷ REAL × 100]

### ieifs/B17
N004: And I asked for a second way to check it. There are even three ways, and they must all come to the same number. After that we take the price rise out of the GDP, and then we ask what the GDP cannot see.  [1. Three methods 2. Nominal and real 3. What GDP does not see]
N037: Five hundred times one hundred, fifty thousand. The nominal one is sixty thousand.  [Real 50,000 · nominal 60,000]
N038: Now divide the nominal GDP by the real GDP, and multiply by a hundred. Sixty by fifty, that is a hundred and twenty.  [60,000 ÷ 50,000 × 100 = 120]
N039: This number is the GDP deflator, also called the implicit price deflator. It tells you that all prices together are twenty per cent above the base year.  [GDP DEFLATOR = NOMINAL ÷ REAL × 100 · also IMPLICIT PRICE DEFLATOR]
N040: In the base year itself it is exactly a hundred.  [Nominal = real → deflator 100]
N053: In the new series, our real GDP grew by seven point nine per cent from July to September twenty twenty-six.  [Q2 of 2026-27: real GDP 81.39 lakh crore, +7.9% · nominal 89.84 lakh crore, +12.5%]
N098: Nominal by real, times a hundred.  [NOMINAL ÷ REAL × 100]

### ieifs/C10
N004: Between twenty and thirty past questions are on this law as a whole, and thirty more on one single section of it. So let us walk through the warehouse, and answer Badri point by point.  [1. What is a bank? 2. Buying and owning 3. The board 4. The profit 5. SLR and nominees]
N069: Before we practise, here is one counter rule updated in November twenty twenty-five: instead of just one nominee, a customer may now name up to four nominees to receive their money.  [NOMINATION: up to FOUR persons, since 1 November 2025 (old: one)]
N072: For a locker only the second way is allowed. You cannot cut a necklace into four pieces.  [LOCKERS and safe custody: only SUCCESSIVE]

### ieifs/C11
N017: After ten years an account counts as unclaimed. Each year, within thirty days after the end of December, we must send the Reserve Bank a list of them.  [SECTION 26: UNCLAIMED after 10 YEARS · RETURN within 30 DAYS after the year ends]
N019: And the money itself does not stay with us. It goes into a fund at the Reserve Bank, the Depositor Education and Awareness Fund.  [SECTION 26A: money goes to the DEPOSITOR EDUCATION AND AWARENESS FUND (DEA Fund)]

### ieifs/C21
N029: Then four directors from the four Local Boards, ten more from the government, and up to two government officers. Together at most twenty-one.  [+ 4 from LOCAL BOARDS + 10 nominated + 2 officials = up to 21]

### ieifs/D06
N042: He can hold it alone or jointly with his wife, and he can name two nominees who get it after him.  [Single or JOINT · up to 2 NOMINEES]

### afm/A18b
N037: And in the fourth case, money has come that you have not earned yet. A member has paid next year's locker rent in March. This is unearned income, or income received in advance.  [4. UNEARNED income = income received IN ADVANCE]

### afm/A26
N009: And the fourth one has only a calculator with her. Did we charge the right interest? The locker rent, the commission, the fees? She looks for income that has leaked away, that is the revenue audit.  [REVENUE AUDIT = INCOME LEAKAGE AUDIT: interest · commission · locker rent · charges]

### afm/B03
N033: You remember the three kinds of accounts. Real, personal, nominal. Now you see what they are good for. The nominal ones, income and expense, die at the year end. They are closed into the first two boxes.  [NOMINAL accounts (income, expense) → closed to TRADING, P&L]

### afm/B05
N063: But who takes over, when this one person dies? That is why a second name must be written down from the beginning. The nominee, who has agreed in writing.  [+ 1 NOMINEE, with written consent, named in the MEMORANDUM]

### afm/B07
N034: The top step. When the company is born, one number is written into its birth paper, the memorandum of association. This is the most that it may ever issue in shares. Authorised capital.  [1. AUTHORISED CAPITAL (nominal, registered): the maximum, in the MEMORANDUM]

### afm/B14
N009: Besides deposits and lending, a bank may do only the other activities that section six allows, such as handling bills or offering lockers. Everything else is forbidden.  [SECTION 6: permitted business · all else FORBIDDEN]
N053: The thin ones are the subsidiary ledgers. One for savings, one for current accounts, for deposits, for loans, for bills, for clearing. Every customer has a page.  [SUBSIDIARY LEDGERS: savings · current · term deposits · loans · bills · clearing · inter-branch]

### afm/C05
N017: The debt ratio uses a different denominator: total debt divided by total assets. Since total assets equal total funding, for Sankari that is seven lakh out of twelve lakh, which is fifty-eight per cent.  [DEBT RATIO = TOTAL DEBT ÷ TOTAL ASSETS = 7 ÷ 12 = 58%]

### afm/C06
N029: And in the denominator, put what the hotels usually owe us, two lakh on average. If they have given signed bills promising to pay later, called bills receivable, add those too.  [AVERAGE DEBTORS + BILLS RECEIVABLE: 2,00,000]

### afm/C07
N008: But a trader often says, I add so much on top of my cost. That is called markup, and it uses cost as the denominator instead of sales. Six divided by nine, sixty-seven per cent.  [MARKUP ON COST = 6 ÷ 9 = 67% · bottom: COST]

### afm/C08
N067: In the denominator you always use the market price, not the ten-rupee face value printed on the share.  [÷ MARKET PRICE, not FACE VALUE]

### afm/C09
N072: The eight per cent is the nominal rate. It is the rate printed on paper, before you account for inflation, rising prices.  [NOMINAL RATE: the stated rate, BEFORE inflation]
N073: If prices rise by five per cent in the same year, only about three per cent is really left. That is the real rate.  [REAL RATE ≈ NOMINAL − INFLATION = 8 − 5 = 3%]
N074: Remember that the word nominal has one more use in banking: it also does not show how often interest is compounded within a year, which we will cover in the next class.  [NOMINAL also ignores: how OFTEN it is compounded]

### afm/C10
N013: The ten per cent on the paper is the nominal rate. The ten point three eight is the effective annual rate. It tells you what you really pay or earn in a year.  [NOMINAL 10% → EFFECTIVE ANNUAL RATE 10.38%]
N016: If interest is added only once a year, is there any difference between the two rates? No. Then nominal and effective are the same.  [compounded YEARLY: EFFECTIVE = NOMINAL]

### afm/C15
N064: Some books use another denominator: zero point six times the price plus zero point four times the face value. If the paper gives you this formula, use it.  [other books: ÷ (0.6 × PRICE + 0.4 × FACE VALUE)]

### afm/D08b
N005: What the bank earns as a fee is taxed at eighteen per cent, for the loan file, the locker, a demand draft, or a transfer.  [FEES: 18%: PROCESSING FEE · LOCKER · DD · TRANSFER]
