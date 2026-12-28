# TWIN_23: Exchange rates, forwards, nostro, dealing, ECB, FDI, FEMA penalties and all other foreign exchange lines: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_23.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/A00
N018: Both are defined in one law, FEMA, the Foreign Exchange Management Act of nineteen ninety-nine. It came into force in June two thousand. It replaced the older law, FERA, the Foreign Exchange Regulation Act of nineteen seventy-three. Regulation became management.

### bfm/A02
N011: Nostro and Vostro sound like two different accounts. They're not. It's one account, seen from two sides.
N013: Keep one simple hook for all three: whose account, whose mouth. Ours is Nostro, yours is Vostro, theirs is Loro. Before you pick an option, ask whose account it is and whose mouth is speaking.
N018a: Questions on Nostro, Vostro, Loro and mirror accounts have come up in past exams, in July twenty twenty-four and again in June twenty twenty-six. Recent papers often tuck them into a short branch story and change who is speaking, hoping you'll swap Nostro and Vostro.
N032a: So come back to our father at the counter. His bank sends one payment message through SWIFT to its correspondent bank in New York, the kind the exam still calls an MT one-oh-three, pay eighteen thousand dollars to the university at its bank. The New York bank debits your Nostro and pays the university's bank. That's all that hap
N056: Because time in the Nostro costs money, RBI pushes banks to pass inward money on quickly. Under its rules on inward payments, in force since October twenty twenty-six, a bank must inform the customer as soon as the payment message arrives. If it comes after hours, at the start of the next business day.
N057: It must reconcile the Nostro often, which means matching its mirror account, its own copy, with the foreign bank's statement: normally at least once an hour, not just at the end of the day.
N059a: Now let's work a short branch case together, filtering out distractor figures as you would in the exam. Stop the video here if you'd like to press the keys yourself. Mr. Rao's brother sends forty thousand US dollars from abroad, and the credit has already hit your bank's New York Nostro during forex market hours. The interbank U
N059c: Let's trace it. The dollars are already sitting in our Nostro, no waiting, and the bank is buying them from Mr. Rao. So the TT buying rate applies. We start from the lower buying quote, eighty-four point two zero zero zero, and ignore both the selling quote and the bill buying margin, which are planted distractors.
N062b: Now compare the ordinary rupee Vostro. A bank opens an ordinary one for its foreign correspondent without RBI approval. There are two exceptions. Branches of Pakistani banks outside Pakistan need RBI's specific approval.

### bfm/A05
N025b: Forward rates from spot plus or minus points, often inside a multi-tenor table, came up in December twenty twenty-three, July and December twenty twenty-four, and both June and December twenty twenty-five. Watch two traps in a table like that. First, if the table also lists a cash-to-spot line, ignore it for a forward, because f

### bfm/A11
N015: Step two, declare, is RBI's. Its new rule book: the Export and Import of Goods and Services Regulations, twenty twenty-six. In force from the first of October, twenty twenty-six.
N076: Exporters already on RBI's old caution list on the thirtieth of September twenty twenty-six stay on it until removed.

### bfm/A11b
N063a: That second discount is a rediscount. The scheme is EBR, Export Bills Rediscounting, mainly for usance bills up to a hundred and eighty days.

### bfm/A14
N056: Five ranks, in million dollars: three, fifteen, fifty, two hundred, eight hundred. One Star Export House to Five Star.

### bfm/A15
N065: The rest of the shelf, one line each. Exports up to five crore: the Small Exporters Policy, SEP, with a shorter wait.

### bfm/A15b
N058: The Export-Import Bank of India. Set up by its own Act of nineteen eighty-one, in force from January nineteen eighty-two, with operations starting that March, head office Mumbai.
N077c: EXIM Bank: June twenty twenty-six asked exactly this. And it is not the same as the Export Development Fund in EXIM Bank's Act.

### bfm/A16
N049: The meter starts only after ten lakh rupees in the year. That's the tax law's line, not FEMA's dollar limit.

### bfm/A16b
N026a: Why are all four capital account? Because each one creates or changes something she owns, or is owed, outside India. That is FEMA's test.

### bfm/A18
N008: Do FEMA and Income-tax give the same verdict? Keep your answer; let's open Door one and Door two to see why they don't.
N009: Door one, FEMA section two-v. The base rule looks backwards: more than one-eighty-two days in India during the preceding financial year.
N010: Many think "one-eighty-two days" settles FEMA residency. Wrong. Two intention limbs override the day count immediately, going out and coming in.
N020: Immediately on return. Hold this one line: FEMA looks back and reads intention, permanent leave or return flips day one.
N024b: And don't mix the two doors. FEMA counts more than one-eighty-two days in the preceding financial year. Income-tax counts one-eighty-two days or more in the current tax year.

### bfm/A19
N009: External Commercial Borrowings after sixteen February twenty twenty-six. RBI consolidated ECB into Schedule One of the Borrowing and Lending Regulations.
N012: Firms under insolvency or restructuring may borrow if their plan permits. Pending FEMA investigations do not bar borrowing once disclosed in Form ECB One.

### bfm/A19c
N058: LSF works up to three years from the due date. Beyond three years, delays go to FEMA compounding.
N086: False. Missing sixty-day allotment or fifteen-day refund remains a FEMA contravention even if Companies Act interest is paid.
N091: No: still a FEMA contravention. Keep one short line on the board: FIRC, KYC, ninety-day valuation, sixty to allot plus fifteen to refund.
N096: Day eighty is a FEMA contravention despite interest, and a four-year reporting delay exceeds three years, so it needs compounding.

### bfm/A20
N019: Twenty fifteen. FEMA's IFSC rules came in March twenty fifteen, and RBI's IBU, IFSC Banking Unit, rules in April.

### bfm/A21
N012: First referee: the Reserve Bank of India and Parliament's law, FEMA, nineteen ninety-nine.
N018: Then came FEMA nineteen ninety-nine, enacted twenty-nine December nineteen ninety-nine and effective from one June two thousand.
N023: Notice residency too: FEMA checks over one hundred eighty-two days in the preceding year plus intention.
N028a: Two duties sit on every Authorised Person. Section ten, sub-section four: follow RBI's directions and never step outside its authorisation. Section ten, sub-section five: before a customer's deal, take a declaration that it will not break FEMA. If the customer won't give it, the bank refuses in writing and, if it suspects a brea
N068: Let us run three quick sums on our basic calculator. Worked example: a firm contravenes FEMA by forty lakh rupees.
N088f: Rule four point six: when funds move between Vostro accounts at two banks in India, the remitting bank sends Form A-three separately.

### bfm/AR
N005: When everything matches, it sends the payment instruction. And the last step surprises many: the ledger does not move the money. The banks still settle through Nostro accounts, as always.  [Steps 5–6: Payment instruction triggered → Traditional banking rails settle the cash]
N010: Two words get mixed up here. In TT buying, the dollars are already in the bank's Nostro account. In bill buying, the bank pays rupees today and waits for the dollars.  [Pair 1 · TT Buying (funds already in Nostro) vs Bill Buying (pays first, collects later)]
N070: Two strict rules. No bank may keep an account relation with a shell bank, even if the Board agrees. And a Special Rupee Vostro Account is always opened new. An old Vostro cannot be turned into one.

### bfm/C01
N101: Picture the forex desk in one line: virtual, round-the-clock, and liquid, where an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
N101g: One and two only. India still has partial capital-account convertibility under active RBI and FEMA rules.
N105d: And an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.

### bfm/C01b
N064b: Tie those two ideas together: Funds position tracks Nostro cash, currency position tracks exchange-rate exposure, shorthand never nets longs against shorts, and daylight limits always sit above overnight.
N073: And on real-time Nostro reconciliation, remember two strict timelines: unreconciled debits over two years need full provision, while unreconciled credits over three years move to a Blocked Account.
N077: Over two years, while credits over three years move to Blocked Account. Keep that cluster together: Board sets N O O P L within twenty-five percent and AGL within six times capital, onshore rupee open position caps at one hundred million dollars, and unreconciled Nostro debits over two years take full provision while credits ove
N077a: Now let us work a full dealing-room case in recent exam style. Kaveri Commercial Bank has total capital of one thousand six hundred crore rupees and a specialised treasury branch in Mumbai. Chief dealer Mohan heads its Front Office; Mid Office reports to the Chief Risk Officer; Back Office handles confirmations and Nostro reconc  [Case · Kaveri Commercial Bank · capital ₹1,600 cr · Front: chief dealer Mohan · Mid → CRO · Back: confirmations]
N100c: Remember the Board fixes the net overnight open position limit up to twenty-five percent and AGL up to six times capital, the onshore rupee open position stops at one hundred million dollars, and old Nostro debits over two years take full provision.

### bfm/C02b
N073: Borrowing above fifty percent of Tier One requires a Board policy, twelve percent Capital to Risk-weighted Assets Ratio, CRAR, and at least three-year maturity. Export-credit borrowings sit outside this cap.

### abm/C02
N071: In a fund-based facility, actual cash leaves the bank on day one — whether through Cash Credit or Overdraft for daily expenses, a Term Loan for machinery, or Bill Discounting where the bank pays the seller up front.  [C: Fund-Based: Cash Credit · Overdraft · Demand Loan · Term Loan · Bill Purchase/Discounting · Export Packing Credit]

### abm/C03
N009: So RBI directs every commercial bank to channel a fixed share of its credit book into eight broad priority categories, spanning farms and micro businesses through to education, modest housing, social infrastructure, and renewable energy.  [8 Priority Sector Categories (Para 5): Agriculture · MSME · Export Credit · Education · Housing · Social Infrastructure · Renewable Energy · Others]
N014: In plain words, what is ANBC? Start with the bank's total loans in India, and subtract the bills rediscounted with RBI and approved institutions. That gives Net Bank Credit. Then make six adjustments: three things are added, and three are taken away. In an exam sum, ANBC is usually given to you.  [ANBC Formula (Para 6.1): Bank Credit in India (I) − Bills rediscounted with RBI/approved FIs (II) = Net Bank Credit (III) + Outstanding RIDF/eligible ]
N073: Instead, up to thirty-two per cent of their target can come from Export Credit, and at least eight per cent must go to any other priority sector.

### abm/C25
N066d: Now step away from loans for one special provision that still shows up in this chapter. A bank keeps its own account abroad, called a Nostro. Sometimes a debit there does not match our books, and nobody can explain it. After two years, the bank must provide for it in full.  [Nostro: unmatched debit, more than 2 years → 100 % provision]
N066e: And an unmatched credit? After three years, it goes into a Blocked Account as a bank liability, so it counts for the cash reserve ratio, CRR, and the statutory liquidity ratio, SLR.  [Nostro: unmatched credit, more than 3 years → Blocked Account, counted for CRR and SLR]

### abm/D04
N033: Only one question remains: how old is old? For Nostro, a debit is old after two years, and a credit after three.  [Nostro: debit > 2 years → 100 % · credit > 3 years → Blocked Account]

### abfm/B03
N017: Tejas's cousin works in a bank in London, and money is cheap there. Could Varada borrow abroad? Yes. External commercial borrowing, E-C-B. The rules were rewritten in February twenty twenty-six.  [EXTERNAL COMMERCIAL BORROWING (ECB) · FEMA rules, amended 16 February 2026]

### abfm/B11
N017: Which two Indian Acts must lie on the table for that? This was asked. The foreign exchange Act, and the income tax Act.  [FEMA, 1999 · INCOME-TAX ACT, 2025 (✗ Factories Act, ✗ SEBI Act)]

### abfm/B12
N007: And now something that nobody in Nairobi sees. Until now Shailaja sold pumps to a dealer there, from Haveri. He won't buy those any more. On them she earned ten lakh. The books call this cannibalisation, the new child eats what the mother earned.  [CANNIBALISATION: lost EXPORTS of the parent, contribution ₹10 lakh]

### abfm/C19
N088: First silence, then the intent. Then one looks closely, and only then comes the big contract. One pays in cash, in shares or in both. And the offices are the tribunal and the stock exchange. Then the competition office and FEMA. And for banks, the RBI.

### abfm/D04b
N041: A foreign loan. So the rules for external commercial borrowing count, and they're new since February twenty twenty-six. A company's total foreign borrowing can go up to a billion dollars, or up to three times its net worth including all its debts, whichever is higher.  [ECB rules, FEBRUARY 2026: up to USD 1 BILLION or total borrowing 300% of NET WORTH, whichever is HIGHER ( old: USD 750 million )]

### abfm/D22
N054: A case, five marks. Kochi Spice Exports is on the stock exchange, rank eight hundred seventy on the thirty-first of March. Annie writes the report, Sreejith wants to sell a green bond for sixty crore.  [KOCHI SPICE EXPORTS: listed, rank 870 on 31 March · green bond ₹60 crore]

### brbl/A26
N058: And the fourth step was the new law, FEMA. Now with the word management in it, not regulation. Made in nineteen ninety-nine, in force since the first of June two thousand. It doesn't want to guard dollars, but to make trade easier.  [FEMA, 1999: in force 1 JUNE 2000 · to FACILITATE trade and payments]
N059: And jail? A mistake with dollars is now a civil matter. You pay. At most three times the sum. If you can't say the sum, two lakh. And for each day that it goes on, five thousand.  [FEMA s. 13: CIVIL penalty: up to 3 × the sum · if not quantifiable ₹2 lakh · + ₹5,000 per day]
N090: Two reports of Narasimham. Ninety days. Six people instead of one. No more printing for the Government. And FEMA in the place of FERA.

### brbl/B05
N036: In another Act, FEMA, about foreign money, it's only about the law. The exam likes to set the two side by side.  [PMLA s. 42: LAW OR FACT · FEMA s. 35: LAW only]

### brbl/B11
N005: Then came the Foreign Exchange Management Act. FEMA. Listen to the middle word. Not regulation any more, but management. Whoever breaks it usually pays, he isn't locked up.  [FEMA, 1999: Foreign Exchange MANAGEMENT Act · CIVIL law]
N031: FEMA the year before, and the intention. Tax looks at the current year, only days.  [FEMA: PRECEDING year + INTENTION || TAX: CURRENT year, days]

### brbl/B12
N003: Thirty old questions. And three of them ask only for one number, which section lets the RBI look into our books. Keep your ears open for that.  [FEMA: what is FREE · what needs LEAVE · the AUTHORISED PERSON]
N007: Section four. Whoever lives here may not simply hold dollars, foreign shares or a house abroad. Only in the way that the Act allows.  [s. 4: a RESIDENT may not acquire, hold, own or transfer foreign exchange, foreign security, or property abroad, except as FEMA allows]
N010: And there's one place in Gujarat where the RBI's word under this Act doesn't count. In GIFT City, another authority has its powers.  [IFSC (GIFT City): powers of RBI under FEMA → IFSCA (since 1 October 2020)]

### brbl/B13
N048: One comparison that is asked. In the law against money laundering, the High Court may look at the facts as well. Here only at the law.  [PMLA appeal to High Court: LAW or FACT · FEMA: only LAW]

### brbl/B13b
N003: And at the end of it stands something that we said didn't exist under FEMA. Real prison. For exactly one thing.  [ENFORCEMENT DIRECTORATE · s. 37A · the one CRIME in FEMA]

### brbl/C03
N079: Two and a half, and ten. Twenty-five, and a hundred. A hundred twenty-five, and five hundred. Exports don't count, nor do land and building, clean water, safety and research.

### brbl/C17
N058: Shivappa signs. One crore eight lakh, he says, my brother's giving me that, and my wife's bangles. And for the rest, there's somebody who owes me a lot more. The man's already got a sheet in the typewriter. Golden Grain Exports, says Shivappa. In Bengaluru. For eleven months.

### brbl/C17b
N001: The answer from Golden Grain Exports takes nine days. In the meantime, the man with the sleeve protectors has attached the mill's old lorry, just to be on the safe side. Number two-eight-four, a green one. But that isn't mine, says Shivappa. It belongs to my cousin. And beside him, his cousin's standing, and he's cross.  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]
N060: Golden Grain Exports, he reads. He reads it twice. They write that they can't pay. Not me, not you, not anybody. Shivappa sits down on the scale.  [Next time: a company that can't pay anybody]

### brbl/C19
N042: Five marks from Byadgi. Byadgi Chilli Exports Limited is in insolvency. Kasturi would like to run the process. She's a member of an agency, but she isn't registered with the Board yet. Moinuddin, who's run it so far, has caused a loss of twelve lakh, and gained fifteen lakh himself. The owner appeals against an order of the comp  [Case · Byadgi Chilli Exports Limited · Kasturi: member of an agency, not registered with the IBBI · Moinuddin: loss ₹12 lakh, gain ₹15 lakh · appeal o]

### brbl/C20
N001: Shivappa writes it by hand. He's got beautiful writing, with long tails. To Golden Grain Exports. You owe me two crore ten lakh for rice, bill by bill, please pay. He sticks a stamp on it, collects the postal receipt at the post office, and keeps it behind the clock at home. Ten days, he says to his wife.  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]

### brbl/C21
N001: The clock really does hang there, above the door of the office where Golden Grain Exports is being run now. Somebody's cut it out of cardboard. In the middle there's a number, and every morning somebody sticks a smaller one over it. When Shivappa comes in, it says a hundred sixty-two. It's like sowing, he says. If you miss the d  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]

### brbl/D26
N040: No, provided hundred per cent foreign investment is permitted in that sector without extra conditions, though he must bring in his contribution under FEMA.  [✗ if 100 % foreign investment is allowed without conditions · ✓ must follow FEMA]

### ppb/A03
N030: Keerthana points at the money changer across the road. Is he covered too? Yes, says Gowri. PMLA calls him an authorised person, somebody whom RBI has allowed to deal in foreign money. And it takes that meaning from another law, from Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [Authorised person: PMLA s. 2(1)(da) adopts FEMA 1999 s. 2(c) (AD, money changer, OBU, RBI-authorised)]
N082: From Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [FEMA, 1999 s. 2(c) (adopted by PMLA s. 2(1)(da))]

### ppb/A11
N007: Then trade grew, and the lock was in the way of honest people. So Parliament made a new law, the Foreign Exchange Management Act, FEMA. Listen to the one word that changed. Regulation became management.  [FEMA 1999: Regulation → Management]
N008: FEMA is a civil law. Anyone who breaks it pays, but is not a criminal. And its aim is a friendly one: to make foreign trade and payments easier, and to let the market for foreign money grow in good order.  [FEMA: civil law · facilitate external trade and payments · orderly development of the forex market]
N010: It pushed out the FERA of nineteen seventy-three. There was an older one of nineteen forty-seven too, and the paper sometimes puts that one in its place.  [FEMA s. 49 repealed FERA 1973 (NOT 1947)]
N035: Why do we divide them? The daily life may flow almost freely. For owning things across the border there are stricter rules. And for a few current payments, too, you must first take the permission of the government. They are listed in Schedule Two of the FEMA current account rules.  [Current: free unless restricted · Schedule II: Central Government approval needed]
N068: Five short ones, as the paper asks them. One. Which ministry looks after FEMA? A: Home. B: Finance. C: Commerce.  [1. FEMA: which ministry?]

### ppb/A13
N005: Not only for merchants. The professor who gave a lecture in Singapore may have one. The consultant, the company director who gets a fee from abroad.  [Exporters · professionals: lecture, consultancy, director's fees]

### ppb/AR
N098: FEMA of nineteen ninety-nine. It is a civil law. The old FERA was a criminal one.  [FEMA 1999 (in force 1 June 2000)]

### ppb/B19
N008: There are eight groups. Farmers. Micro, small and medium enterprises. Exporters. Students. Small houses.  [8 CATEGORIES: 1. AGRICULTURE · 2. MSME · 3. EXPORT CREDIT · 4. EDUCATION · 5. HOUSING]

### ppb/C03b
N032: SWIFT says to that bank, take four thousand from our account and give it to the university. So the money was there all the time.  [Settlement: through NOSTRO / VOSTRO accounts]

### ieifs/A15
N060: The new one is called FEMA, from nineteen ninety-nine. One letter has changed, and the whole spirit with it. The R stood for regulation, and the M stands for management.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999 (R = regulation, M = management)]

### ieifs/A17
N057: Beyond mentoring, the government also approved a new Export Promotion Mission in November twenty twenty-five, with twenty-five thousand crore rupees spread over six years.  [EXPORT PROMOTION MISSION: approved 12 November 2025 · Rs 25,060 crore · 2025-26 to 2030-31]

### ieifs/C13
N031: And there is an old limit. When an Indian firm built a dam abroad, EXIM Bank could agree only up to a hundred million dollars. This limit is gone.  [PROJECT EXPORTS: old limit USD 100 million → today NO LIMIT]
N077: The Export-Import Bank of India Act, nineteen eighty-one.  [EXPORT-IMPORT BANK OF INDIA ACT, 1981]

### ieifs/D06
N030: Two exam comparisons on dates: FIMMDA is older than FEMA, the foreign exchange act, by one year.  [FIMMDA 1998 → FEMA 1999]

### ieifs/D10
N031: And the law changed too. FERA from seventy-three treated you like a thief. FEMA, since June two thousand, wants to make trade easy, and asks for a fine and not for prison.  [FERA 1973 (criminal) → FEMA 1999, in force 1 JUNE 2000 (civil penalties)]
N044: So Halke, who brings dollars, gets the first one. The lower one.  [Exporter gets the BID]

### ieifs/D12
N007: Then the country opened up. The new law is the Foreign Exchange Management Act of nineteen ninety-nine, FEMA. It has been in force since the first of June, two thousand.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999 · in force 1 JUNE 2000]
N044: What if somebody does not follow FEMA? He pays money, a penalty. It is a civil law, not a criminal one.  [CIVIL penalty]

### ieifs/D20
N072: Four.  [4: SELLER · BUYER · EXPORT FACTOR · IMPORT FACTOR]

### ieifs/D21
N002: Asif brought us here. She builds railway signals, and he makes parts for them. Together they can win the order from Kenya, fifteen crore.  [Export order: Rs 15 CRORE]

### afm/A25b
N054: For Nostro accounts, the time limits are different, listen carefully to this pair. Any debit open for more than two years needs a hundred per cent provision.  [NOSTRO DEBIT > 2 YEARS → 100% PROVISION]
N055: A credit that is open for more than three years goes to the blocked account.  [NOSTRO CREDIT > 3 YEARS → BLOCKED ACCOUNT, counts for CRR and SLR]
N056: Now lay both accounts side by side. At home, six months and five years. Abroad, two years and three years.  [BRANCHES: debit 6 months · credit 5 years | NOSTRO: debit 2 years · credit 3 years]
N083: Between branches, six months for an open debit and five years for an open credit. With the Nostro account, two years for an open debit and three years for an open credit.  [BRANCHES 6 months · 5 years | NOSTRO 2 · 3 years]

### afm/C17
N008: This system has a long name, LERMS. The Liberalised Exchange Rate Management System. One year later, in March nineteen ninety-three, there was only one rate, that of the market.  [LERMS = LIBERALISED EXCHANGE RATE MANAGEMENT SYSTEM · March 1993: ONE market rate]
N029: Whoever deals with foreign money in India meets one law. The Foreign Exchange Management Act of nineteen ninety-nine, FEMA.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999]
