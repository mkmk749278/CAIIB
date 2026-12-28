# STUDENT_BFM_A_15: the whole subject as a student · A22 to AR

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_BFM_A_15.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 15 of 15 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Bank Financial Management (BFM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```

### 8. The whole module (this is its last part)
Look at your answers to all parts. Then: my satisfaction with the module (1 to 10) and why; would I pay, and how much for the whole paper; do I trust this teacher; the best and the weakest three classes; the three habits of the teacher that tire me most; what is missing that other courses have; do the maps of the classes join into one picture of the module; do I feel ready for the past questions of this module, and on which topics not; the five changes that would do most.

## The classes

### Class A22: The paper trail goes digital

**Warm-up**
N001: A Tiruppur exporter's bank just sent her a letter of credit on a shared digital ledger instead of a courier envelope. Before we celebrate, ask one practical question: when the money actually moves, does it leave that ledger, or does it still travel over the old rails?
(pause 3 seconds)
N001a: Your homework from the referees class first: the most a twenty-five lakh rupee FEMA breach could cost if it runs six days more?
(pause 5 seconds)
N002: Seventy-five lakh thirty thousand rupees: three times twenty-five lakh, plus five thousand a day for six days. And from the same class: does FEDAI license authorised dealers, or is it a self-regulatory association?
(pause 3 seconds)
N003: Self-regulatory association. RBI licenses authorised dealers under FEMA, while FEDAI sets market rules.
N004: One more from earlier in this module. When a bank sends a SWIFT message, does SWIFT move the money itself?
(pause 3 seconds)
N005: No. SWIFT carries messages, while settlement happens through correspondent accounts or payment systems. Keep that rule close today.
N006: Blockchain has come up in June twenty twenty-three, three or four times in July twenty twenty-four, again in December twenty twenty-five, and twice in June twenty twenty-six.

**Opening**
N008: Put Meena on the board again, our Tiruppur garment exporter. Last year, her export documents went by courier and took days to check.
N009: This year, her bank offers her the same letter of credit on a shared digital ledger.
N010: Keep this question at the corner of the board. Does a shared ledger speed up trade and replace SWIFT, or is it just a buzzword?
(pause 4 seconds)

**Chapter 1 · From telex to ISO 20022 and e-documents**
N012: First part on the board: from telex to structured data and electronic documents.
N013: For decades, cross-border banks sent MT, Message Type, messages over SWIFT, a Belgian member-owned cooperative linking thousands of banks in over two hundred countries.
N015: Legacy MT messages had cramped text fields. So banking adopted ISO two-zero-zero-two-two, an open standard from ISO committee TC sixty-eight.
[MIND MAP ON SCREEN: node "ISO 20022"]
N016: India's Next Generation RTGS adopted ISO two-zero-zero-two-two in December twenty thirteen, the first large-value system worldwide to do so.
N017: On SWIFT, coexistence between MT and ISO two-zero-zero-two-two began in March twenty twenty-three and ended on twenty-second November twenty twenty-five.
N019: Next is SWIFT gpi, Global Payments Innovation, which brought courier-style tracking to international wires.
[MIND MAP ON SCREEN: node "gpi"]
N020: Nearly sixty per cent of gpi payments credit beneficiaries within thirty minutes, and almost one hundred per cent within twenty-four hours.
N021: That tracking uses a thirty-six character UETR, Unique End-to-End Transaction Reference, placed in field one-two-one.
N022: Intermediaries pass the UETR on unaltered. Since November twenty twenty, banks confirm credits to the Tracker, and Stop and Recall can halt a wrong payment.
N023: Banks also connect corporate treasuries via APIs, Application Programming Interfaces, letting software talk directly to bank systems.
N024: Now turn to Meena's trade documents. For electronic LC presentations, the ICC issued eUCP version two point one.
N025: When an LC goes digital, does eUCP replace UCP six hundred?
(pause 3 seconds)
N026: No. eUCP strictly supplements UCP six hundred. Supplement, never replace. Likewise, eURC one point one supplements URC five-two-two for documentary collections.
N027: Another myth is that electronic bills of lading lack legal standing everywhere. Actually, legal recognition varies by country.
N028: For example, Section three of the UK Electronic Trade Documents Act twenty twenty-three gives electronic trade documents the same legal effect as paper.
N029: Three quick ones on messaging. One: when did SWIFT's MT and ISO two-zero-zero-two-two coexistence period end?
(pause 3 seconds)
N030: Twenty-second November twenty twenty-five. Two: how many characters are in a UETR, and can intermediaries change it?
(pause 3 seconds)
N031: Thirty-six characters, passed unaltered. Three, the rule book again: does eUCP two point one replace UCP six hundred?
(pause 3 seconds)
N032: No, it supplements UCP six hundred. Keep one short line on the board: ISO two-zero-zero-two-two structures the data, gpi tracks it in field one-two-one, eUCP supplements paper rules.

**Chapter 2 · Platforms, fintech and delivery channels**
N033: Second part: platforms, fintech and delivery channels. One question from messaging first.
N034: Which SWIFT gpi feature lets a bank halt a fraudulent or erroneous payment in flight?
(pause 3 seconds)
N035: Stop and Recall. Good. Now let us put India's banking platforms on the board, one by one.
[MIND MAP ON SCREEN: node "platforms"]
N035a: Start with what customers see: bank portals for online inward and outward remittances, trade finance, and live forex dealing.
N035b: Behind them sit RBI's reporting platforms: EDPMS for exports, IDPMS for imports, and FIRMS for foreign investment.
N035c: Beside these portals sits a return the June twenty twenty-three paper asked about: FETERS, the Foreign Exchange Transactions Electronic Reporting System. It is the fortnightly return of a bank's foreign exchange transactions to RBI, the data behind India's balance of payments.
N035d: Watch the old-book trap: older books say services sit outside these portals. Today EDPMS covers exports of goods and services, and IDPMS takes in service imports by non-individuals above ten lakh rupees from October twenty twenty-six.
N036: Next, SFMS, the Structured Financial Messaging System, India's domestic messaging network over INFINET, the Indian Financial Network, with four tiers, carrying RTGS and NEFT.
N037: Quick check: does IDRBT still run SFMS today?
(pause 3 seconds)
N038: No. IDRBT, the Institute for Development and Research in Banking Technology, a society RBI set up in nineteen ninety-six, built SFMS. RBI's subsidiary IFTAS, Indian Financial Technology and Allied Services, runs it today.
N039: Mark this line: IDRBT initiated Indian banking blockchain work with its January twenty seventeen White Paper and domestic sight-LC proof of concept.
N039a: June twenty twenty-six asked who carries this work into practice: a company owned by a group of leading Indian banks, the Indian Banks' Blockchain Infrastructure Company, set up to put inland LCs on blockchain. So IDRBT began the research; the banks' own company runs it.
N041: Next platform: TReDS, Trade Receivables Discounting System, an RBI-authorised electronic network under the Payment and Settlement Systems Act for MSME invoices.
N042: RBI's June twenty twenty-six TReDS Directions need an operator net worth of twenty-five crore, and admit sellers, buyers, financiers, insurers, and the credit guarantee trust.
N043: Watch this rule closely: Factoring Units discounted on TReDS are strictly without recourse to MSME sellers, with assignments filed on the central registry, CERSAI. Without recourse: that protects the small seller.
N044: For cross-border receivables at GIFT City, IFSCA regulates ITFS, International Trade Financing Services, platforms under revised guidelines issued in December twenty twenty-four.
N045: For small customers, RBI's FX-Retail platform, run by CCIL, the Clearing Corporation of India Limited, since August twenty nineteen, lets them buy or sell dollars at live market rates, free of platform charges up to fifty thousand dollars a day.
(pause 3 seconds)
N046: Now fintech. RBI groups FinTech into five areas: payments, lending, market provisioning, investment management, and data analytics, built on India Stack.
[MIND MAP ON SCREEN: node "fintech and channels"]
N046a: Fintech came in waves. The first rode the transatlantic telegraph cable of eighteen sixty-six; banking itself stayed on paper.
N046b: The digital wave began with the first cash machine in nineteen sixty-seven; SWIFT followed in nineteen seventy-three.
N046c: After the two thousand eight crisis, start-ups and mobile money took over, and countries like India leapt ahead.
N047: RBI launched its Regulatory Sandbox in August twenty nineteen, updated February twenty twenty-four, overseen by its FinTech Department with a nine-month cohort.
N049: Does entering RBI's Regulatory Sandbox grant a legal waiver from compliance?
(pause 3 seconds)
N050: Never. RBI grants no legal waivers. Crypto services are excluded, while KYC, AML, local data storage, and the Digital Personal Data Protection Act, DPDP Act twenty twenty-three, stay mandatory.
N050a: Two sandbox figures papers like to flip: the minimum net worth of an applicant is ten lakh rupees, cut from twenty-five lakh, and the cross-border payments cohort has been open on tap since September twenty twenty-two.
N051: Under RBI's September twenty twenty-five Master Direction, Payment Aggregators Cross-Border need fifteen crore rising to twenty-five crore net worth, capped at twenty-five lakh per transaction.
N052: Key delivery channels include mobile and internet banking, API-linked third-party apps on UPI, interoperable QR codes, and BBPS, Bharat Bill Payment System, cross-border bill payments.
N052a: Behind these channels sit four engines: artificial intelligence, big data analytics, robotic process automation, and blockchain.
N052b: Artificial intelligence helps banks onboard exporters, score credit, and flag unusual payments for fraud and sanctions checks.
N052c: Big data analytics reads past trade patterns, so a bank spots volatile currencies and risky countries early.
N052d: Robotic process automation hands repetitive work, like data collection and compliance reports, to software robots instead of people.
N052e: RBI's sandbox lists AI, machine learning and data analytics among the technologies it may test.
N052f: Keep the line between Robotic Process Automation, RPA, and AI sharp. RPA follows fixed rules and cannot make a judgment call such as a credit decision; AI learns from data and spots patterns.
N053: Abroad, NPCI International linked UPI with Singapore's PayNow in February twenty twenty-three, and UPI now works in more than ten countries.
N054: Multilaterally, RBI joined BIS Project Nexus in June twenty twenty-four to interlink UPI with four ASEAN fast payment systems.
N056: India's rails, tested. One: which RBI subsidiary operates SFMS round the clock today?
(pause 3 seconds)
N057: IFTAS. Two: is TReDS discounting with recourse or without recourse to the MSME seller?
(pause 3 seconds)
N058: Strictly without recourse. Three: which engine hands repetitive compliance work to software robots?
(pause 3 seconds)
N059: Robotic process automation. Hold this one line: IDRBT built it, IFTAS runs it, TReDS is without recourse to the seller, and no sandbox waives the law.

**Chapter 3 · A trade deal on blockchain, step by step**
N060: Third part: Meena's LC on a blockchain. One check from the platforms first.
N061: Which Indian institution published the January twenty seventeen Blockchain White Paper and tested a sight-LC proof of concept?
(pause 3 seconds)
N062: IDRBT. Now let us put two terms cleanly on the board before running Meena's trade deal.
[MIND MAP ON SCREEN: node "blockchain trade"]
N063: Distributed Ledger Technology, DLT, is a shared database updated by consensus. Blockchain is a linear chain of hashed blocks: every blockchain is DLT, not vice versa.
N064: Each block stores the previous block's hash. Change one character and the hash breaks, while private keys sign entries and public keys verify them.
N064a: Keep these three traits straight: a ledger spread across many nodes, records that cannot be changed quietly, and entries protected by cryptography. Watch for the flipped statement: one central ledger, or records the owner can quietly edit.
N065: Wait: if Meena's LC sits on a blockchain, does that mean Bitcoin, with her invoice price visible to everyone online? True or false?
(pause 3 seconds)
N066: False on both counts. Bitcoin is permissionless. Banks use permissioned DLT like Hyperledger Fabric, Corda, or Quorum, where access is approved and private. Permissioned means private.
N068: Next term: a smart contract is self-executing code on DLT that checks agreed conditions and triggers actions automatically.
N069: Now trace Meena's export LC across six clean steps beside the paper relay on the board.
N070: Step one: buyer and Meena agree sales terms and encode LC conditions into a smart contract on the permissioned ledger.
N071: Step two: the issuing bank approves and records the digital LC on the ledger, visible instantly to Meena and her advising bank.
N072: Step three: Meena ships and uploads hashed e-documents, invoice, packing list, transport token; inspectors and customs add digital signatures.
N073: Step four: the smart contract automatically checks document data against LC terms, flagging discrepancies immediately instead of days later.
N074: Step five: once all conditions match, the smart contract automatically triggers the payment instruction to the issuing bank.
N075: Step six, back to our opening question: does the blockchain move central bank money by itself?
(pause 3 seconds)
N076: No. The ledger only sends the instruction. Money still moves through nostro accounts and RTGS, with SWIFT carrying the messages. Rails settle the money.
N076a: Only tokenised deposits or a central bank digital currency on the ledger could settle there.
N077: So back to Meena's opening question: the shared ledger cuts document delays, but it does not replace banks or payment rails.
N077a: December twenty twenty-five asked which uses of blockchain Indian banks have in international banking. Digitising trade documents and faster cross-border payments are true; limiting it to domestic KYC is the planted error.
N078: Blockchain check. One: are all DLTs blockchains, or are all blockchains DLTs?
(pause 3 seconds)
N079: All blockchains are DLTs. Two: why do banks choose permissioned DLT over permissionless networks?
(pause 3 seconds)
N080: For transaction privacy and controlled access. Three: what happens right after Meena uploads hashed documents onto the ledger?
(pause 3 seconds)
N081: The smart contract checks data against LC terms. Write one clean rule beside it: permissioned to protect, smart contract to check, payment rails to settle.

**Chapter 4 · Benefits, limits and challenges on one balance scale**
N082: Fourth part, the balance scale: gains against risks. One from blockchain first.
N083: What do we call self-executing code on a distributed ledger that automatically checks LC conditions?
(pause 3 seconds)
N084: A smart contract. Now load the left pan: the benefits.
[MIND MAP ON SCREEN: node "benefits / challenges"]
N085: Traditional correspondent banking faces three frictions: chains of intermediaries, multi-country compliance checks, and foreign exchange plus time-zone delays.
N086: Technology brings accuracy, speed, lower cost, fewer staff hours, better MIS, business continuity, and tamper-evident trails.
N086a: On a shared ledger, one bill of lading cannot be financed twice, and regulators see key documents in real time.
(pause 3 seconds)
N088: Now the right pan. Infrastructure costs, technical glitches, customers who need training, and rising cybercrime and fraud.
N089: Challenge one: cyber security. Banks rely on SWIFT's security programme and annual audits, under RBI's cyber watch with its technology arm ReBIT, Reserve Bank Information Technology Private Limited; central banks test quantum-safe cryptography in BIS Project Leap.
N090: Challenge two: legal gaps and interoperability. Electronic trade documents lack universal legal recognition, and separate blockchain networks risk becoming disconnected digital islands.
N091: Challenge three: legacy cost, privacy and AML. Since April twenty eighteen, payment operators must store payment data only in India.
N091a: Fintech also faces doubtful regulators, high start-up costs, and customers who still want a human at the counter.
N092: Challenge four: private stablecoins versus central bank digital currency. RBI notes stablecoins fail three tests: singleness of money, elasticity, and integrity.
N093: Gains and risks, tested. One: name any two frictions in traditional correspondent cross-border payments.
(pause 4 seconds)
N094: Multiple intermediaries, cross-border compliance checks, or FX and time-zone delays. Two: where must Indian payment operators store domestic payment data?
(pause 3 seconds)
N095: Only in India, though a cross-border payment's foreign leg may also be kept abroad. Three: which three monetary tests do private stablecoins fail?
(pause 3 seconds)
N096: Singleness of money, elasticity, and integrity. Say it in one short line: speed and tamper-proof trails against cyber, local data, legal gaps, and private coins.

**Close**
N097: Mixed check across all four parts. One: who developed SFMS, and who operates it today?
(pause 3 seconds)
N098: IDRBT built it; IFTAS runs it. Two: does eUCP two point one replace or supplement UCP six hundred?
(pause 3 seconds)
N099: Supplement. Three: are cryptocurrency services allowed inside RBI's Regulatory Sandbox?
(pause 3 seconds)
N100: No, crypto is on the negative list, while permissioned blockchain and smart contracts are eligible.
N100a: One branch file before the round. Meena comes to your forex desk with four jobs.
N100b: Job one: she wants to sell export dollars on FX-Retail, thirty-eight thousand in the morning and twenty-six thousand in the afternoon. FX-Retail charges no fee up to fifty thousand dollars a day. Pause if you like, and find how much is above that.
(pause 10 seconds)
N100c: Thirty-eight thousand plus twenty-six thousand is sixty-four thousand; minus fifty thousand leaves fourteen thousand dollars above the fee-free amount.
N100d: Job two: an overseas online buyer wants to pay her thirty-two thousand dollars in one go through a cross-border payment aggregator. At eighty-five rupees a dollar, can it pass as a single transaction? Work it out.
(pause 12 seconds)
N100e: Thirty-two thousand times eighty-five is twenty-seven lakh twenty thousand rupees. The per-transaction cap is twenty-five lakh, so no, it is two lakh twenty thousand over. If you stopped at checking dollars, always convert to rupees for the cap.
N100f: Job three: she discounts an accepted invoice from an Indian buyer on TReDS. Can the financier charge her the insurance premium?
(pause 4 seconds)
N100g: No. Insurance premiums cannot be levied on the MSME seller.
N100h: Job four: an inward payment is late, and the buyer quotes a thirty-six-character tracking code. In which field of the payment message does it travel?
(pause 4 seconds)
N100i: Field one-two-one. It is the UETR, the Unique End-to-End Transaction Reference.
N100j: Four quick questions in the exam's own style now.
N100k: Question one, three statements. One: RPA handles rule-based, repetitive tasks. Two: AI can only follow fixed rules the bank writes. Three: an RPA bot can approve a corporate loan on its own judgment. Which are correct?
(pause 5 seconds)
N100l: Only one. AI learns from data; judgment is beyond RPA.
N100m: Question two, negative form, on RBI's regulatory sandbox. Which is not true: cohorts ordinarily finish in about nine months; the applicant needs at least ten lakh rupees of net worth; the cross-border payments cohort closed for good in twenty twenty-one; crypto services are excluded?
(pause 5 seconds)
N100n: The closed cohort. It has been open on tap since September twenty twenty-two.
N100o: Question three, three statements on blockchain in Indian banks' international business. One: it digitises trade finance documents. Two: it speeds up cross-border payments. Three: it replaces SWIFT and the payment rails. Which are correct?
(pause 5 seconds)
N100p: One and two. The rails still settle the money.
N100q: Question four, no options: in which fortnightly return does a bank report its foreign exchange transactions to RBI?
(pause 4 seconds)
N100r: FETERS, the Foreign Exchange Transactions Electronic Reporting System.
N101: We covered six technology building blocks across today's class. Try naming all six before I read them back.
[MIND MAP ON SCREEN: blank map with 6 empty slots under "Pipes and plumbing → Technology"]
(pause 6 seconds)
N102: ISO two-zero-zero-two-two, gpi, platforms, fintech and channels, blockchain trade, and benefits versus challenges.
[MIND MAP ON SCREEN: full 6 nodes light up in order: "ISO 20022 · gpi · platforms · fintech and channels · blockchain trade · benefits / challenges"]
N104: Before next time, draw the six-step blockchain flow beside a traditional LC relay, and mark where banking payment rails still sit.
N105: That completes the Module A topics. Jot down three recent rule changes that surprised you; next class is our Module A revision, the whole map in one sitting.
N106: That wraps up our final topic in Module A. Close the laptop for today, and I'll see you in the OfficerOS revision class.

### Class AR: Module A in one sitting

**Warm-up**
N001: Twenty-eight classes, one clock face. Come behind the forex counter one more time, and let us walk round it together.
N002: First, the homework from the last class. You had to put Meena's six blockchain steps beside a paper letter of credit, and pick three rule changes that surprised you.
N003: The six steps. The buyer and Meena put the terms into a smart contract. The buyer's bank approves it, and Meena and her bank see it at once.
N004: She ships the garments and uploads the documents. Customs and the inspectors sign them digitally. Then the smart contract checks them and shows any mistake straight away.
N005: When everything matches, it sends the payment instruction. And the last step surprises many: the ledger does not move the money. The banks still settle through Nostro accounts, as always.
N006: For the three rule changes, here are mine. A cancelled rupee forward cannot be booked again. The old yearly limit of seven hundred fifty million dollars on foreign borrowing is gone. And the tax collected on money sent abroad changed in April twenty twenty-six.
N007: Now round the clock with Meena's order. At every stop I ask first, and you answer before I do. Keep your calculator near; there are four sums on the way.
[MIND MAP ON SCREEN: Module A clock mind map — 12 o'clock to 11 o'clock clockwise]

**Branch One (Twelve O'Clock) · Rates**
N008: Twelve o'clock is rates. A father sends dollars abroad for his son's college fees. Is the bank buying dollars or selling them?
[MIND MAP ON SCREEN: Clock 12 highlighted — "Rates"]
(pause 5 seconds)
N009: Selling. The dollars leave the bank. Always stand on the bank's side: it buys at the lower rate and sells at the higher one.
N010: Two words get mixed up here. In TT buying, the dollars are already in the bank's Nostro account. In bill buying, the bank pays rupees today and waits for the dollars.
N011: The bank waits, so it pays less. That is why bill buying is the lowest rate on the board, and bill selling is the highest.
N012: First sum. Meena's German buyer pays in euros, and your screen has no direct euro-rupee rate.
N013: Euro-dollar is one point zero nine two zero and one point zero nine two five. Dollar-rupee is eighty-six point two zero and eighty-six point two four. At what rate does the bank buy her euros?
(pause 25 seconds)
N014: The bank buys, so take the lower rate from both pairs. One point zero nine two zero times eighty-six point two zero is ninety-four point one three zero four.
N014a: Keep these two pairs in mind for one more kind of sum, a profit from three currencies. A dealer starts with ninety-three lakh fifty thousand rupees. The market gives him one dollar for eighty-five rupees, one euro for one point one dollars, and ninety-four rupees for one euro.
N014b: He goes round once: rupee, dollar, euro, and back to rupee. How much more does he have?
(pause 12 seconds)
N014c: Divide by eighty-five: one lakh ten thousand dollars. Divide by one point one: one lakh euros. Times ninety-four: ninety-four lakh rupees. He gains fifty thousand. It is compound arbitrage, because three currencies are in it.
N016: Now forwards. Until October twenty twenty-six, a customer could cancel a forward contract and book it again. Since the tenth of October, a cancelled rupee forward cannot be booked again, with any bank.
N017: A rollover is still allowed, on or before the maturity date. And if the customer stays silent, the bank cancels within three working days. A loss is his; a gain stays with the bank.
N018: Second sum. Meena had sold sixty thousand dollars forward to the bank at eighty-six point three zero. On the maturity date her buyer cancels, and no dollars come.
N019: That day, spot is eighty-six point four zero and eighty-six point four five, and the TT selling margin is zero point one zero per cent. At what rate does the bank cancel, and how much does Meena pay?
(pause 30 seconds)
N020: The bank had bought dollars, so to cancel, it sells. It adds its margin of zero point one zero per cent. On the calculator, that is eighty-six point four five times one point zero zero one, eighty-six point five three six five.
N021: Take away eighty-six point three zero. The gap is zero point two three six five on every dollar. On sixty thousand dollars, Meena pays fourteen thousand one hundred ninety rupees.

**Branch Two (One O'Clock) · People Who Send Money**
N023: One o'clock is people who send money abroad. How much can one resident send in a year under the Liberalised Remittance Scheme, LRS for short? And if some of it comes back the same year, can he send that part again?
[MIND MAP ON SCREEN: Clock 1 highlighted — "People who send money"]
(pause 8 seconds)
N024: Two lakh fifty thousand dollars in a financial year, for everything together. And no. Money that comes back does not refill the limit.
N025: LRS is for individuals, even a minor. Not for a company, a firm or a trust. For medical treatment, studies abroad and emigration, the amount can go higher on an estimate from the hospital, the college or the country.
N026: Back to Mrs. Lakshmi's counter in Coimbatore. Old books say no PAN is needed up to twenty-five thousand dollars. Today PAN is needed every time.
N027: Then the tax collected at source, TCS. The first ten lakh rupees of the year are free. Above that, for education and medical treatment it is two per cent now. It was five.
N028: For gifts and investments it stays at twenty per cent. On a bank's education loan it is nil. And on an overseas tour package it is two per cent, from the first rupee.
N029: Third sum. Her neighbour sends eighteen lakh rupees this year, from his own savings, for his daughter's treatment abroad. How much TCS?
(pause 20 seconds)
N030: Ten lakh are free, so eight lakh are left. Two per cent of eight lakh is sixteen thousand rupees.
N031: And it is not a cost. He gets it back against his income tax.
N031a: Not every bill abroad is LRS. A company pays a foreign consultant. Without asking RBI, it can pay up to ten million dollars for an infrastructure project, and one million for any other. LRS is only for persons.
N031b: Two payments. A daughter travels with her father for his operation abroad, and needs money for her stay. And a businessman wants to pay the first costs of opening his company's branch abroad. Which one fits under LRS?
(pause 6 seconds)
N031c: The daughter's. The branch is the company's own business.
N031d: And if a man invests abroad under LRS, and the income lies there unused? He can invest it again. If he does not, he must bring it back within one hundred eighty days.
N031e: One more from this table. A man lends rupees to his son, who is an NRI. The son may use the money in India, but not for everything. No chit fund and no Nidhi company. No farming or plantation. And no business in real estate, farm houses or development rights.

**Branch Three (Two O'Clock) · People Abroad**
N032: Two o'clock is people abroad. Meera works as a nurse in Dubai and gets rent from her flat in Kochi. Where does the rent go: her NRE account or her NRO account?
[MIND MAP ON SCREEN: Clock 2 highlighted — "People abroad"]
(pause 5 seconds)
N033: NRO, because it is Indian income. NRE is for income earned abroad. It is in rupees, it can go back out freely, and its interest is tax-free in India.
N034: On NRO, the interest is taxed. Balances and sale money can go abroad up to one million dollars a year. Current income such as rent, after tax, goes outside that limit.
N035: Two more accounts. FCNR B is a fixed deposit in foreign currency, for one to five years, and never a savings account. The Special Non-Resident Rupee account, SNRR, is for any non-resident, since June twenty twenty-six even without business in India, and it pays no interest.
N036: SNRR once had a limit of seven years. That is gone. And since June twenty twenty-six, money can move from NRO to SNRR, inside the one million dollars.
N038: Vikram comes home from London to Pune for good. Two laws ask whether he is a resident. FEMA looks at last year's stay, more than one hundred eighty-two days, but it looks at his purpose too. He came back to stay, so he is a resident from the first day.
N039: Income tax counts only the days he is in India, and does not ask why. And since April twenty twenty-six, the law says tax year, not previous year.
N039a: A few more questions from this counter. Meera wants a rupee loan in India. Into which account can the bank pay the money, NRE or NRO? And can she buy farm land with it?
(pause 6 seconds)
N039b: Only NRO. And no farm land, no plantation, no real estate business. For personal needs, or her own business here, yes.
N039c: Her brother in Kochi holds her Power of Attorney. He can pay her local bills, and send money abroad to Meera herself. To nobody else abroad. He can't make a gift from the account, and he can't open a new NRE or FCNR B account in her name.
N039d: She lands with twenty thousand dollars in her bag. When does she need the Currency Declaration Form? Above five thousand dollars in notes, or above ten thousand in all, with traveller's cheques. So here, yes. With that form, the dollars can go into her NRE account.
N039e: Who must ask RBI before opening an account here? A person or company from Pakistan, and a company from Bangladesh. A person from Bangladesh does not need to ask, if the visa and the residence permit are valid.
N039f: Vikram is home now, with dollars in his RFC Domestic account. Next year he moves abroad again. That balance can go back into an NRE or an FCNR B account.
N039p: What is this RFC Domestic account? A resident comes back from a trip with some dollars left, or he gets a gift in dollars from abroad. He can keep them in this account, as foreign money. But not for long. What comes in during one month must be changed into rupees by the last day of the next month, except what he needs for an allowed payment.
N039g: And two old report names. STAT five was the return for FCNR B deposits. STAT eight was for NRE and NRO. Today one monthly return, NRD-CSR, covers non-resident deposits.
N039h: A paper gave the pairs and asked which one is wrong. It had STAT six for FCNR B. Wrong, that is STAT five. And BAL was the statement of balances in the bank's nostro and vostro accounts.

**Branch Four (Three O'Clock) · Trade Documents**
N040: Three o'clock is trade documents. Meena sells CIF Rotterdam. The ship leaves Chennai, and two days later a storm sinks her container. Whose loss is it?
[MIND MAP ON SCREEN: Clock 3 highlighted — "Trade documents"]
(pause 5 seconds)
N041: The buyer's. Under CIF, the risk passes when the goods are on board at Chennai, even though Meena pays the freight and the insurance. If her documents are clean, she still gets paid, because banks look at documents, not at goods.
N042: Incoterms twenty twenty has eleven rules: seven for any transport, and four only for sea. The new name to know is DPU, Delivered at Place Unloaded. It replaced DAT.
N042a: Two more changes came in twenty twenty. Under FCA, the buyer can tell his carrier to give the seller an on-board bill of lading, because many letters of credit ask for one. And in FCA and the three D rules, the seller or buyer may use his own truck.
N042b: And one trap. DDP is the most the seller can do, but he does not unload. The buyer does. Only in DPU does the seller unload.
N043: UCP six hundred has thirty-nine articles. The old one, UCP five hundred, had forty-nine. And today every letter of credit is irrevocable, unlike the old days.
N044: Three numbers from the same class. The bank gets five banking days to check. It sends one refusal notice, with all the faults in it. And original transport documents must come within twenty-one days of shipment.
N044a: The bill of lading comes back in paper after paper, for its three jobs. It is a receipt: the goods are on the ship. It shows the contract of carriage. And it is a document of title: whoever holds it can claim the goods.
N044b: Must its date and the date of shipment be the same?
(pause 5 seconds)
N044c: Not always. If there is a separate on-board note with its own date, that date is the shipment date.
N044d: And what is written on it? The goods, the ship, and the signature of the carrier or his agent. If the letter of credit asks, its number and the issuing bank's name too. The seller hands over the full set of originals. The non-negotiable copies are only for information; nobody can claim goods with them.
N044e: A paper also asked history. Banks look at documents on their face. Which edition of the rules first used those words? The answer given was UCP two hundred twenty-two, the edition of nineteen sixty-two.

**Branch Five (Four to Six O'Clock) · Exporters and Importers**
N045: Four, five and six o'clock belong together: exporters, importers, and the loan before the ship leaves. Meena ships to Hamburg on the twentieth of January, twenty twenty-seven. How many months does she have to bring the money in? And if the invoice is in rupees?
[MIND MAP ON SCREEN: Clock 4–6 highlighted — "Exporters and Importers"]
(pause 7 seconds)
N046: Nine months from shipment. With a rupee invoice, twelve. The bank follows her bill in EDPMS. For an importer's payment it is IDPMS. E for export, I for import.
N046a: And when Meena's money has come, the bank sends an electronic certificate to the foreign trade office, DGFT. It is called e-BRC, the bank realisation certificate. She needs it for her export benefits.
N046b: Suppose Meena takes her goods to a trade fair in Paris and sells them there. She may open a foreign currency account abroad for that money. After the fair closes, how long can she keep it there?
(pause 5 seconds)
N046c: One month from the day the fair closes. Then the balance must come home to India.
N047: October twenty twenty-six changed this branch the most. The old twenty-one days to give the export documents to the bank? Now each bank decides, in its own policy.
N048: Goods sold from a warehouse abroad once had fifteen months from shipment. Now it is nine months from the sale.
N049: An exporter once wrote off five per cent by himself, and a status holder ten. That table is gone. Now his own declaration is enough for a shipping bill up to ten lakh rupees.
N050: And the Madurai hospital that imports its machine once had six months to pay. Now it follows its contract.
N051: The last sum. Meena has a new CIF order for ninety-five thousand dollars. Five thousand of it is freight and insurance.
N052: The rate is eighty-five rupees. Making the goods costs seventy-four lakh rupees, and the margin is ten per cent. How much packing credit can she get?
(pause 30 seconds)
N053: Take out the freight and insurance: ninety thousand dollars FOB. Times eighty-five, that is seventy-six lakh fifty thousand rupees. Her cost is lower, seventy-four lakh, so we take the cost.
N054: Ten per cent less is sixty-six lakh sixty thousand rupees.
N055: When she ships, the bank buys her bill, and that closes the packing credit. If the buyer never pays, the bank turns the dollars into rupees at TT selling. That is crystallisation. If the dollars come later, they come in at TT buying.

**Branch Six (Seven O'Clock) · Borrowing and Investment from Abroad**
N056: Seven o'clock is borrowing and investment from abroad. Deccan Precision in Hyderabad wants a foreign loan, an External Commercial Borrowing, ECB for short. What is the limit today?
[MIND MAP ON SCREEN: Clock 7 highlighted — "Borrowing and investment from abroad"]
(pause 5 seconds)
N057: One billion dollars outstanding, or three hundred per cent of its net worth, whichever is higher. The old seven hundred fifty million a year is gone, and so is the seven-to-one ratio.
N058: A manufacturer may borrow for a short time too, one to three years. That limit went up from fifty million to one hundred fifty million dollars.
N059: Do not mix up ECB with foreign direct investment, FDI. An ECB is a loan, and it must be repaid. With FDI, the investor owns a part of the company. The company reports it in Form FC-GPR within thirty days.
N059a: And the third kind, the portfolio investor, FPI. It buys shares and bonds in the market, and may hold them for a short time or a long time. Both are allowed.

**Branch Seven (Eight O'Clock) · Insurance and Risk**
N060: Eight o'clock is insurance and risk. ECGC protects Meena with a policy. What does it give to the bank that lends to her?
[MIND MAP ON SCREEN: Clock 8 highlighted — "Insurance and risk"]
(pause 5 seconds)
N061: A cover, called ECIB. Old books call it a guarantee. The policy protects the exporter if the buyer fails. The cover protects the bank if the exporter fails.
N061t: Very large exporters have their own policy, the Export Turnover Policy. Who can take it? One who pays a premium of twenty lakh rupees or more in a year. An older paper had ten lakh. Today it is twenty.
N061a: ECGC also covers exporters who sell IT services, not goods. There are two policies. One for a specific customer, one for many customers. The papers call them SITES and MITES. S for single, M for multi.
N061b: Both pay eighty per cent, and both run for twelve months. They cover commercial and political risk.
N061p: And three letters: SAL. Specific Approval List. These are exporters with whom ECGC has had trouble. If a bank wants cover on a loan to one of them, it must first ask ECGC.

**Branch Eight (Nine O'Clock) · Referees**
N062: Nine o'clock is the referees. Mr. Ramesh changes money in Bengaluru and does not like the bank's margin. Who fixed that margin: RBI, FEDAI, or the bank?
[MIND MAP ON SCREEN: Clock 9 highlighted — "Referees"]
(pause 5 seconds)
N063: The bank. FEDAI writes the market's rules on which rate is used for which deal. But it does not supervise any bank. RBI does. And if FEMA is broken, the Enforcement Directorate investigates.
N064: One change from May twenty twenty-six. The old money-changing franchisees could only buy. They must close by May twenty twenty-eight. Forex Correspondents take their place, and they can buy and sell.

**Branch Nine (Ten O'Clock) · Special Zone**
N065: Ten o'clock is the special zone, GIFT City. Who gives the licence to a bank's unit there, called an IBU? And how much capital must the parent bank keep for it?
[MIND MAP ON SCREEN: Clock 10 highlighted — "Special zone"]
(pause 7 seconds)
N066: IFSCA gives the licence. It took over the work of four regulators in October twenty twenty. And the capital is twenty million dollars.
N067: Two traps here. A bank could once open only one IBU. That limit went away in July twenty twenty-three. And an IBU keeps no CRR or SLR, but on deposits of individuals it keeps three per cent, every day.
N067a: Some papers still use the old name, Offshore Banking Unit, OBU. Read it as IBU.

**Branch Ten (Eleven O'Clock) · Pipes and Plumbing**
N068: Eleven o'clock, the last stop: accounts abroad and payment systems. An Indian bank talks about its own dollar account in New York. Is it Nostro, Vostro or Loro?
[MIND MAP ON SCREEN: Clock 11 highlighted — "Pipes and plumbing"]
(pause 5 seconds)
N069: Nostro, our account with you. Vostro is your account with us. Loro is their account, a third bank's. And the copy that we keep in our own books is the mirror account.
N070: Two strict rules. No bank may keep an account relation with a shell bank, even if the Board agrees. And a Special Rupee Vostro Account is always opened new. An old Vostro cannot be turned into one.
N071: And remember what SWIFT does. It carries the message; the accounts move the money. Since November twenty twenty-five, those messages use a new format, ISO two zero zero two two.
N071a: Banks also report. FETERS, every fortnight, on forex transactions. And IBS, International Banking Statistics, every quarter, on what the bank owes and is owed abroad.
N071p: In FETERS every transaction carries a purpose code: why did this money move? The bank uploads it on RBI's portal, bop dot rbi dot org dot in. Payments abroad by card and UPI go in a separate one, FETERS Cards, every month, within seven working days.
N071q: I-F-S-C has two meanings. One is the International Financial Services Centre, our ten o'clock. The other is on every cheque book: the Indian Financial System Code. Eleven characters. Four letters for the bank, then a zero, then six for the branch.
N071r: And a small finance bank that wants a full forex licence, AD Category One? First it must work two years as Category Two. And its capital must be at least fifteen per cent, its net NPA not above six. The rest is on the card. Do not mix it with the list for joining a currency exchange. There the net NPA is three.
N071b: And for blockchain, one company name: IBBIC, now called IBDIC. A group of Indian banks owns it, in equal shares. It puts inland letters of credit on a blockchain.

**Final Mixed Round**
N072: That is the whole clock. Now ten questions from anywhere on it. Say your answer aloud before mine.
N073: One. A bank in London draws a draft on an Indian bank, payable in rupees. Under FEMA, is it foreign exchange?
(pause 5 seconds)
N074: Yes. It is payable in rupees, but it was drawn outside India.
N075: Two. A spot deal is made on a Friday. On which day does it settle?
(pause 5 seconds)
N076: Tuesday. Two working days, and Saturday and Sunday do not count.
N077: Three. Fedwire, CHIPS, CHAPS and Europe's T two. Which one is private, and settles net?
(pause 5 seconds)
N078: CHIPS. The other three settle every payment one by one.
N079: Four. A letter of credit does not mention UCP six hundred. Does UCP apply?
(pause 5 seconds)
N080: No. It is not a law. It applies only when the credit says so.
N081: Five. What is the longest period for packing credit? And for a usance bill after shipment?
(pause 7 seconds)
N082: Three hundred sixty days for packing credit. Three hundred sixty-five days from shipment for the bill.
N083: Six. A bill was sent only for collection, and the bank gave no money on it. The buyer does not pay. Does the bank crystallise it?
(pause 5 seconds)
N084: No. The bank gave nothing, so there is nothing to recover.
N085: Seven. Can an ordinary trader pay in advance to import gold?
(pause 5 seconds)
N086: No. Only a qualified jeweller who buys through IIBX, the bullion exchange in GIFT City, and only eleven days ahead.
N087: Eight. Vikram came home for good on the first of November. Can he keep his NRE account until March?
(pause 5 seconds)
N088: No. He is a resident from the first day, so the account must be changed at once.
N089: Nine. A company reports FDI. How old can the valuation certificate be on the day of the investment: ninety days or one hundred eighty?
(pause 5 seconds)
N090: Ninety days at most.
N091: Ten. Where must a payment company in India keep its payment data?
(pause 5 seconds)
N092: Only in India.

**Close**
N093: Close your notes. Start at twelve o'clock and name the ten branches, all the way round to eleven.
[MIND MAP ON SCREEN: Blank Module A clock outline]
(pause 25 seconds)
N094: Rates. People who send money. People abroad. Trade documents. Exporters and importers. Borrowing and investment from abroad. Insurance and risk. Referees. The special zone. And accounts and payment systems.
[MIND MAP ON SCREEN: Full Module A clock mind map illuminated]
N095: Was one of them slow to come? Watch only that class again. You do not need the whole book.
N096: Module A is behind you now. Take a day of rest, and I will meet you in Module B, where we take up risk.
