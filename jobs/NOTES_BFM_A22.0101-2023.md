# Write the notes of one class: CAIIB Bank Financial Management · class A22: SWIFT gpi, ISO 20022, TReDS and Blockchain in Trade Finance · 2027-01-01 20:23 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {"p": "text"} · {"key": "the one line to remember"} · {"trap": "text"} · {"head": ["…","…"], "row": [["…","…"], …]} a table of two or three columns, 3 to 7 rows ·
{"map": {"root": "…", "arms": [["name", ["leaf", …]], …]}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]} two things against each other ·
{"rungs": [["name", "figure or word", "why"], …], "mid": 2} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{"calc": {"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}} · {"steps": [["Step", "what to do"], …]} · {"ask": ["…", …]} numbered questions or answers · {"gaps": [["question", "short answer"], …]}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "A22", "video" and "rule" exactly as: {"video": "ECLubwNO2ew", "rule": "Rules as at 31 December 2026"}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{"id": "A01", "title": "Forex buying and selling rates", "line": "Pick the side, build the four rates, name the rate for any deal.", "video": "…", "rule": "FEDAI Rules, 10th edition, as at 31 Dec 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Whose price? The bank’s", "arms": [
      ["Which side?", ["In: the bank buys", "Out: the bank sells", "B for buying, B for below"]],
      ["Which rung?", ["TT: money moves together", "Bill means burden: one rung further out", "Collection means TT buying"]],
      ["Which margin?", ["The bank sets its own", "Buying: taken off the bid", "Selling: added to the ask, then the bill margin on TT selling"]],
      ["Deal undone?", ["Flip the side, on TT", "Unpaid import bill: no flip", "A booked contract beats the board"]]]}}]},
  {"t": "Which side of the counter?", "at": 79, "b": [
    {"p": "The rate on the board is the **bank’s** price, not the customer’s. So ask one thing: is the foreign currency coming in, or going out?"},
    {"sides": [["Dollars come in", "Bank buys", "It pays fewer rupees. An exporter’s bill, money a son sends home."], ["Dollars go out", "Bank sells", "It takes more rupees. College fees abroad, an importer paying his supplier."]]},
    {"key": "B for buying, B for below: the buying rate is the lower number."},
    {"trap": "“The father is **buying** dollars, so he gets the buying rate.” No. His dollars leave the bank, so the bank sells. He pays the higher rate."}]},
  {"t": "The ladder: five rungs", "at": 235, "b": [
    {"p": "Market today: 85.40 bid, 85.42 ask. The bank adds its own margin on both sides."},
    {"rungs": [["Bill selling", "85.6337", "Import bill: documents to handle"], ["TT selling", "85.5054", "Money goes out, nothing more to do"], ["Market", "85.40 / 85.42", "Bid and ask. The gap is the spread: 2 paise"], ["TT buying", "85.3573", "Dollars already in the Nostro"], ["Bill buying", "85.2719", "Bank pays now, dollars come weeks later"]], "mid": 2},
    {"key": "TT sits next to the market. Bill means burden, so one rung further out."}]},
  {"t": "Build the two buying rates", "at": 509, "b": [
    {"p": "Turn the margin into a multiplier: divide it by 100, then take it from 1. Both buying rates come off the **bid**."},
    {"calc": {"t": "TT buying, margin 0.05%", "keys": ["85.40", "×", "0.9995", "="], "a": "85.3573"}},
    {"calc": {"t": "Bill buying, margin 0.15%", "keys": ["85.40", "×", "0.9985", "="], "a": "85.2719"}},
    {"p": "The exporter’s bill of 40,000 dollars, bought today:"},
    {"calc": {"t": "Rupees for the exporter", "keys": ["40000", "×", "85.2719", "="], "a": "₹34,10,876", "note": "Before the interest for the waiting days, which is charged separately."}}]},
  {"t": "Build the two selling rates", "at": 475, "b": [
    {"p": "Selling is a staircase. First the ask becomes TT selling. Then bill selling is built **on TT selling**."},
    {"calc": {"t": "TT selling, margin 0.10%", "keys": ["85.42", "×", "1.001", "="], "a": "85.50542", "note": "On the board: 85.5054. Carry the full figure to the next step."}},
    {"calc": {"t": "Bill selling, margin 0.15%", "keys": ["85.50542", "×", "1.0015", "="], "a": "85.6337"}},
    {"calc": {"t": "The father’s 18,000 dollars", "keys": ["18000", "×", "85.5054", "="], "a": "₹15,39,097.20"}},
    {"trap": "85.5481 means you added the bill margin to the ask. If a question names another base, follow the question."}]},
  {"t": "Which rate for which deal", "at": 694, "b": [
    {"row": [["Money received from abroad", "TT buying"], ["Export bill bought, discounted or negotiated", "Bill buying"], ["Export bill sent on collection, once the dollars arrive", "TT buying"], ["Money sent abroad", "TT selling"], ["Advance payment for an import", "TT selling"], ["Import bill paid (retired)", "Bill selling"], ["Any of these with a forward contract", "The contract rate"]], "head": ["The deal", "The rate"]},
    {"trap": "Collection looks like a bill, so many write bill buying. But the bank pays only after the money has come. It waits for nothing: **TT buying**."}]},
  {"t": "When a deal goes wrong", "at": 809, "b": [
    {"key": "Undo means flip, on TT."},
    {"row": [["Export bill bought, buyer does not pay", "TT selling"], ["His dollars come after all", "TT buying, or the contract rate"], ["Forward purchase contract cancelled on its date or after", "TT selling"], ["Forward sale contract cancelled on its date or after", "TT buying"], ["Import bill paid under an LC, importer does not pay", "Bill selling, or the contract rate"]], "head": ["What happened", "The rate"]},
    {"p": "The last row is **not** an undo: the bank did sell the dollars, and the sale stands."},
    {"p": "Turning unpaid dollars into a rupee debt is called **crystallisation**. Each bank’s own policy sets the day; in a sum, the case gives it."}]},
  {"t": "One full case, as asked today", "at": 1110, "b": [
    {"p": "An importer retires a bill for **25,000 dollars**. No forward contract. Market 84.60 / 84.64. Margins: TT selling 0.15%, bill selling 0.20%, TT buying 0.05%."},
    {"steps": [["Side and rung", "Dollars go out, import bill: bill selling."], ["TT selling", "84.64 × 1.0015 = 84.76696"], ["Bill selling", "× 1.002 = 84.9365"], ["Rupees", "25,000 × 84.9365 = **₹21,23,412.50**"]]},
    {"trap": "The TT buying margin is given only to tempt you. And 84.8093 is the planted option: the bill margin put straight on the ask."}]},
  {"t": "Your turn: six questions", "at": 1255, "b": [
    {"p": "Answer all six on paper first. The next page has the answers."},
    {"ask": ["Market 84.60 / 84.64, TT buying margin 0.05%. A customer receives 10,000 dollars. How many rupees?", "An exporter cancels his forward purchase contract on the due date. Which rate?", "True or false: FEDAI fixes the margin banks charge.", "The bank negotiates an export bill today. Which rate?", "Bill selling margin 0.20%. What do you multiply TT selling by?", "Which rate is the lowest on the board, and why?"]}]},
  {"t": "The answers, with the reason", "at": 1255, "b": [
    {"ask": ["**₹8,45,577.** Dollars come in, already in the Nostro: 84.60 × 0.9995 = 84.5577, then × 10,000.", "**TT selling.** The bank had agreed to buy, so it undoes that by selling.", "**False.** FEDAI says which rate fits which deal. Each bank sets its own margin.", "**Bill buying.** The bank pays now and waits weeks for the dollars.", "**1.002.** Divide the percent by 100 and add it to 1.", "**Bill buying.** The bank carries the bill until the money arrives, so it pays least."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1428, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [["Dollars in, dollars out?", "In: buys. Out: sells"], ["Which number is buying?", "The lower one"], ["Five rungs, top first?", "Bill selling, TT selling, market, TT buying, bill buying"], ["Bill selling is built on?", "TT selling, not the ask"], ["0.15% up, 0.15% down?", "× 1.0015, × 0.9985"], ["Export bill on collection?", "TT buying"], ["A deal is undone?", "Flip the side, on TT"], ["Unpaid import bill?", "No flip: bill selling"], ["He has a booked contract?", "The contract rate"]]}]}
 ]}


## The words of this class: [second] line
## Warm-up
[0] A Tiruppur exporter's bank just sent her a letter of credit on a shared digital ledger instead of a courier envelope. Before we celebrate, ask one practical question: when the money actually moves, does it leave that ledger, or does it still travel over the old rails?
[22] Your homework from the referees class first: the most a twenty-five lakh rupee FEMA breach could cost if it runs six days more?
[35] Seventy-five lakh thirty thousand rupees: three times twenty-five lakh, plus five thousand a day for six days. And from the same class: does FEDAI license authorised dealers, or is it a self-regulatory association?
[53] Self-regulatory association. RBI licenses authorised dealers under FEMA, while FEDAI sets market rules.
[62] One more from earlier in this module. When a bank sends a SWIFT message, does SWIFT move the money itself?
[72] No. SWIFT carries messages, while settlement happens through correspondent accounts or payment systems. Keep that rule close today.
[81] Blockchain has come up in June twenty twenty-three, three or four times in July twenty twenty-four, again in December twenty twenty-five, and twice in June twenty twenty-six.
## Opening
[92] Put Meena on the board again, our Tiruppur garment exporter. Last year, her export documents went by courier and took days to check.
[100] This year, her bank offers her the same letter of credit on a shared digital ledger.
[106] Keep this question at the corner of the board. Does a shared ledger speed up trade and replace SWIFT, or is it just a buzzword?
## Chapter 1 · From telex to ISO 20022 and e-documents
[117] First part on the board: from telex to structured data and electronic documents.
[122] For decades, cross-border banks sent MT, Message Type, messages over SWIFT, a Belgian member-owned cooperative linking thousands of banks in over two hundred countries.
[135] Legacy MT messages had cramped text fields. So banking adopted ISO two-zero-zero-two-two, an open standard from ISO committee TC sixty-eight.
[145] India's Next Generation RTGS adopted ISO two-zero-zero-two-two in December twenty thirteen, the first large-value system worldwide to do so.
[156] On SWIFT, coexistence between MT and ISO two-zero-zero-two-two began in March twenty twenty-three and ended on twenty-second November twenty twenty-five.
[167] Next is SWIFT gpi, Global Payments Innovation, which brought courier-style tracking to international wires.
[174] Nearly sixty per cent of gpi payments credit beneficiaries within thirty minutes, and almost one hundred per cent within twenty-four hours.
[183] That tracking uses a thirty-six character UETR, Unique End-to-End Transaction Reference, placed in field one-two-one.
[192] Intermediaries pass the UETR on unaltered. Since November twenty twenty, banks confirm credits to the Tracker, and Stop and Recall can halt a wrong payment.
[203] Banks also connect corporate treasuries via APIs, Application Programming Interfaces, letting software talk directly to bank systems.
[213] Now turn to Meena's trade documents. For electronic LC presentations, the ICC issued eUCP version two point one.
[222] When an LC goes digital, does eUCP replace UCP six hundred?
[229] No. eUCP strictly supplements UCP six hundred. Supplement, never replace. Likewise, eURC one point one supplements URC five-two-two for documentary collections.
[243] Another myth is that electronic bills of lading lack legal standing everywhere. Actually, legal recognition varies by country.
[252] For example, Section three of the UK Electronic Trade Documents Act twenty twenty-three gives electronic trade documents the same legal effect as paper.
[262] Three quick ones on messaging. One: when did SWIFT's MT and ISO two-zero-zero-two-two coexistence period end?
[273] Twenty-second November twenty twenty-five. Two: how many characters are in a UETR, and can intermediaries change it?
[284] Thirty-six characters, passed unaltered. Three, the rule book again: does eUCP two point one replace UCP six hundred?
[295] No, it supplements UCP six hundred. Keep one short line on the board: ISO two-zero-zero-two-two structures the data, gpi tracks it in field one-two-one, eUCP supplements paper rules.
## Chapter 2 · Platforms, fintech and delivery channels
[310] Second part: platforms, fintech and delivery channels. One question from messaging first.
[316] Which SWIFT gpi feature lets a bank halt a fraudulent or erroneous payment in flight?
[325] Stop and Recall. Good. Now let us put India's banking platforms on the board, one by one.
[332] Start with what customers see: bank portals for online inward and outward remittances, trade finance, and live forex dealing.
[340] Behind them sit RBI's reporting platforms: EDPMS for exports, IDPMS for imports, and FIRMS for foreign investment.
[348] Beside these portals sits a return the June twenty twenty-three paper asked about: FETERS, the Foreign Exchange Transactions Electronic Reporting System. It is the fortnightly return of a bank's foreign exchange transactions to RBI, the data behind India's balance of payments.
[366] Watch the old-book trap: older books say services sit outside these portals. Today EDPMS covers exports of goods and services, and IDPMS takes in service imports by non-individuals above ten lakh rupees from October twenty twenty-six.
[383] Next, SFMS, the Structured Financial Messaging System, India's domestic messaging network over INFINET, the Indian Financial Network, with four tiers, carrying RTGS and NEFT.
[397] Quick check: does IDRBT still run SFMS today?
[404] No. IDRBT, the Institute for Development and Research in Banking Technology, a society RBI set up in nineteen ninety-six, built SFMS. RBI's subsidiary IFTAS, Indian Financial Technology and Allied Services, runs it today.
[421] Mark this line: IDRBT initiated Indian banking blockchain work with its January twenty seventeen White Paper and domestic sight-LC proof of concept.
[432] June twenty twenty-six asked who carries this work into practice: a company owned by a group of leading Indian banks, the Indian Banks' Blockchain Infrastructure Company, set up to put inland LCs on blockchain. So IDRBT began the research; the banks' own company runs it.
[451] Next platform: TReDS, Trade Receivables Discounting System, an RBI-authorised electronic network under the Payment and Settlement Systems Act for MSME invoices.
[462] RBI's June twenty twenty-six TReDS Directions need an operator net worth of twenty-five crore, and admit sellers, buyers, financiers, insurers, and the credit guarantee trust.
[475] Watch this rule closely: Factoring Units discounted on TReDS are strictly without recourse to MSME sellers, with assignments filed on the central registry, CERSAI. Without recourse: that protects the small seller. And if the financier insures the deal, the premium is his own cost; the seller never pays it.
[491] For cross-border receivables at GIFT City, IFSCA regulates ITFS, International Trade Financing Services, platforms under revised guidelines issued in December twenty twenty-four.
[504] For small customers, RBI's FX-Retail platform, run by CCIL, the Clearing Corporation of India Limited, since August twenty nineteen, lets them buy or sell dollars at live market rates, free of platform charges up to fifty thousand dollars a day.
[523] Now fintech. RBI groups FinTech into five areas: payments, lending, market provisioning, investment management, and data analytics, built on India Stack.
[535] Fintech came in waves. The first rode the transatlantic telegraph cable of eighteen sixty-six; banking itself stayed on paper.
[544] The digital wave began with the first cash machine in nineteen sixty-seven; SWIFT followed in nineteen seventy-three.
[551] After the two thousand eight crisis, start-ups and mobile money took over, and countries like India leapt ahead.
[559] RBI launched its Regulatory Sandbox in August twenty nineteen, updated February twenty twenty-four, overseen by its FinTech Department with a nine-month cohort.
[569] Does entering RBI's Regulatory Sandbox grant a legal waiver from compliance?
[577] Never. RBI grants no legal waivers. Crypto services are excluded, while KYC, AML, local data storage, and the Digital Personal Data Protection Act, DPDP Act twenty twenty-three, stay mandatory.
[593] Two sandbox figures papers like to flip: the minimum net worth of an applicant is ten lakh rupees, cut from twenty-five lakh, and the cross-border payments cohort has been open on tap since September twenty twenty-two.
[605] Under RBI's September twenty twenty-five Master Direction, Payment Aggregators Cross-Border need fifteen crore rising to twenty-five crore net worth, capped at twenty-five lakh per transaction.
[618] Key delivery channels include mobile and internet banking, API-linked third-party apps on UPI, interoperable QR codes, and BBPS, Bharat Bill Payment System, cross-border bill payments.
[630] Behind these channels sit four engines: artificial intelligence, big data analytics, robotic process automation, and blockchain.
[640] Artificial intelligence helps banks onboard exporters, score credit, and flag unusual payments for fraud and sanctions checks.
[648] Big data analytics reads past trade patterns, so a bank spots volatile currencies and risky countries early.
[654] Robotic process automation hands repetitive work, like data collection and compliance reports, to software robots instead of people.
[662] RBI's sandbox lists AI, machine learning and data analytics among the technologies it may test.
[669] Keep the line between Robotic Process Automation, RPA, and AI sharp. RPA follows fixed rules and cannot make a judgment call such as a credit decision; AI learns from data and spots patterns.
[682] Abroad, NPCI International linked UPI with Singapore's PayNow in February twenty twenty-three, and UPI now works in more than ten countries.
[693] Multilaterally, RBI joined BIS Project Nexus in June twenty twenty-four to interlink UPI with four ASEAN fast payment systems.
[702] India's rails, tested. One: which RBI subsidiary operates SFMS round the clock today?
[712] IFTAS. Two: is TReDS discounting with recourse or without recourse to the MSME seller?
[722] Strictly without recourse. Three: which engine hands repetitive compliance work to software robots?
[733] Robotic process automation. Hold this one line: IDRBT built it, IFTAS runs it, TReDS is without recourse to the seller, and no sandbox waives the law.
## Chapter 3 · A trade deal on blockchain, step by step
[747] Third part: Meena's LC on a blockchain. One check from the platforms first.
[753] Which Indian institution published the January twenty seventeen Blockchain White Paper and tested a sight-LC proof of concept?
[764] IDRBT. Now let us put two terms cleanly on the board before running Meena's trade deal.
[771] Distributed Ledger Technology, DLT, is a shared database updated by consensus. Blockchain is a linear chain of hashed blocks: every blockchain is DLT, not vice versa.
[784] Each block stores the previous block's hash. Change one character and the hash breaks, while private keys sign entries and public keys verify them.
[794] Keep these three traits straight: a ledger spread across many nodes, records that cannot be changed quietly, and entries protected by cryptography. Watch for the flipped statement: one central ledger, or records the owner can quietly edit.
[811] Wait: if Meena's LC sits on a blockchain, does that mean Bitcoin, with her invoice price visible to everyone online? True or false?
[823] False on both counts. Bitcoin is permissionless. Banks use permissioned DLT like Hyperledger Fabric, Corda, or Quorum, where access is approved and private. Permissioned means private.
[837] Next term: a smart contract is self-executing code on DLT that checks agreed conditions and triggers actions automatically.
[846] Now trace Meena's export LC across six clean steps beside the paper relay on the board.
[852] Step one: buyer and Meena agree sales terms and encode LC conditions into a smart contract on the permissioned ledger.
[860] Step two: the issuing bank approves and records the digital LC on the ledger, visible instantly to Meena and her advising bank.
[869] Step three: Meena ships and uploads hashed e-documents, invoice, packing list, transport token; inspectors and customs add digital signatures.
[879] Step four: the smart contract automatically checks document data against LC terms, flagging discrepancies immediately instead of days later.
[888] Step five: once all conditions match, the smart contract automatically triggers the payment instruction to the issuing bank.
[896] Step six, back to our opening question: does the blockchain move central bank money by itself?
[905] No. The ledger only sends the instruction. Money still moves through nostro accounts and RTGS, with SWIFT carrying the messages. Rails settle the money.
[916] Only tokenised deposits or a central bank digital currency on the ledger could settle there.
[921] So back to Meena's opening question: the shared ledger cuts document delays, but it does not replace banks or payment rails.
[929] December twenty twenty-five asked which uses of blockchain Indian banks have in international banking. Digitising trade documents and faster cross-border payments are true; limiting it to domestic KYC is the planted error.
[944] Blockchain check. One: are all DLTs blockchains, or are all blockchains DLTs?
[954] All blockchains are DLTs. Two: why do banks choose permissioned DLT over permissionless networks?
[964] For transaction privacy and controlled access. Three: what happens right after Meena uploads hashed documents onto the ledger?
[976] The smart contract checks data against LC terms. Write one clean rule beside it: permissioned to protect, smart contract to check, payment rails to settle.
## Chapter 4 · Benefits, limits and challenges on one balance scale
[987] Fourth part, the balance scale: gains against risks. One from blockchain first.
[993] What do we call self-executing code on a distributed ledger that automatically checks LC conditions?
[1003] A smart contract. Now load the left pan: the benefits.
[1007] Traditional correspondent banking faces three frictions: chains of intermediaries, multi-country compliance checks, and foreign exchange plus time-zone delays.
[1017] Technology brings accuracy, speed, lower cost, fewer staff hours, better MIS, business continuity, and tamper-evident trails.
[1027] On a shared ledger, one bill of lading cannot be financed twice, and regulators see key documents in real time.
[1037] Now the right pan. Infrastructure costs, technical glitches, customers who need training, and rising cybercrime and fraud.
[1045] Challenge one: cyber security. Banks rely on SWIFT's security programme and annual audits, under RBI's cyber watch with its technology arm ReBIT, Reserve Bank Information Technology Private Limited; central banks test quantum-safe cryptography in BIS Project Leap.
[1064] Challenge two: legal gaps and interoperability. Electronic trade documents lack universal legal recognition, and separate blockchain networks risk becoming disconnected digital islands.
[1076] Challenge three: legacy cost, privacy and AML. Since April twenty eighteen, payment operators must store payment data only in India.
[1085] Fintech also faces doubtful regulators, high start-up costs, and customers who still want a human at the counter.
[1092] Challenge four: private stablecoins versus central bank digital currency. RBI notes stablecoins fail three tests: singleness of money, elasticity, and integrity.
[1104] Gains and risks, tested. One: name any two frictions in traditional correspondent cross-border payments.
[1115] Multiple intermediaries, cross-border compliance checks, or FX and time-zone delays. Two: where must Indian payment operators store domestic payment data?
[1129] Only in India, though a cross-border payment's foreign leg may also be kept abroad. Three: which three monetary tests do private stablecoins fail?
[1143] Singleness of money, elasticity, and integrity. Say it in one short line: speed and tamper-proof trails against cyber, local data, legal gaps, and private coins.
## Close
[1155] Mixed check across all four parts. One: who developed SFMS, and who operates it today?
[1164] IDRBT built it; IFTAS runs it. Two: does eUCP two point one replace or supplement UCP six hundred?
[1177] Supplement. Three: are cryptocurrency services allowed inside RBI's Regulatory Sandbox?
[1186] No, crypto is on the negative list, while permissioned blockchain and smart contracts are eligible.
[1193] One branch file before the round. Meena comes to your forex desk with four jobs.
[1197] Job one: she wants to sell export dollars on FX-Retail, thirty-eight thousand in the morning and twenty-six thousand in the afternoon. FX-Retail charges no fee up to fifty thousand dollars a day. Pause if you like, and find how much is above that.
[1223] Thirty-eight thousand plus twenty-six thousand is sixty-four thousand; minus fifty thousand leaves fourteen thousand dollars above the fee-free amount.
[1231] Job two: an overseas online buyer wants to pay her thirty-two thousand dollars in one go through a cross-border payment aggregator. At eighty-five rupees a dollar, can it pass as a single transaction? Work it out.
[1256] Thirty-two thousand times eighty-five is twenty-seven lakh twenty thousand rupees. The per-transaction cap is twenty-five lakh, so no, it is two lakh twenty thousand over. If you stopped at checking dollars, always convert to rupees for the cap.
[1271] Job three: she discounts an accepted invoice from an Indian buyer on TReDS. Can the financier charge her the insurance premium?
[1283] No. Insurance premiums cannot be levied on the MSME seller.
[1287] Job four: an inward payment is late, and the buyer quotes a thirty-six-character tracking code. In which field of the payment message does it travel?
[1300] Field one-two-one. It is the UETR, the Unique End-to-End Transaction Reference.
[1306] Four quick questions in the exam's own style now.
[1309] Question one, three statements. One: RPA handles rule-based, repetitive tasks. Two: AI can only follow fixed rules the bank writes. Three: an RPA bot can approve a corporate loan on its own judgment. Which are correct?
[1331] Only one. AI learns from data; judgment is beyond RPA.
[1337] Question two, negative form, on RBI's regulatory sandbox. Which is not true: cohorts ordinarily finish in about nine months; the applicant needs at least ten lakh rupees of net worth; the cross-border payments cohort closed for good in twenty twenty-one; crypto services are excluded?
[1362] The closed cohort. It has been open on tap since September twenty twenty-two.
[1367] Question three, three statements on blockchain in Indian banks' international business. One: it digitises trade finance documents. Two: it speeds up cross-border payments. Three: it replaces SWIFT and the payment rails. Which are correct?
[1389] One and two. The rails still settle the money.
[1392] Question four, no options: in which fortnightly return does a bank report its foreign exchange transactions to RBI?
[1404] FETERS, the Foreign Exchange Transactions Electronic Reporting System.
[1410] We covered six technology building blocks across today's class. Try naming all six before I read them back.
[1423] ISO two-zero-zero-two-two, gpi, platforms, fintech and channels, blockchain trade, and benefits versus challenges.
[1433] Before next time, draw the six-step blockchain flow beside a traditional LC relay, and mark where banking payment rails still sit.
[1442] That completes the Module A topics. Jot down three recent rule changes that surprised you; next class is our Module A revision, the whole map in one sitting.
[1452] That wraps up our final topic in Module A. Close the laptop for today, and I'll see you in the OfficerOS revision class.
## Facts needed (not in primary sources yet; omitted from spoken script)

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
