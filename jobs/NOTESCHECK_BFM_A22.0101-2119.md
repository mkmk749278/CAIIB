# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A22 · 2027-01-01 21:19 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "A22",
 "title": "SWIFT gpi, ISO 20022, TReDS & DLT",
 "line": "Track gpi wires, navigate Indian trade platforms, and trace blockchain LCs.",
 "video": "ECLubwNO2ew",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Trade Finance Tech & DLT", "arms": [ [ "Messaging & e-docs", [ "ISO 20022 replaced MT (Nov 2025)", "gpi tracks via UETR field 121", "eUCP 2.1 supplements UCP 600" ] ], [ "Indian platforms", [ "IDRBT built SFMS, IFTAS runs it", "TReDS: without recourse to MSME", "FX-Retail: free up to USD 50,000/day" ] ], [ "Fintech & engines", [ "Sandbox: no legal waivers, ₹10L NW", "PA-CB cap: ₹25 lakh per txn", "RPA follows rules; AI learns" ] ], [ "Blockchain LC", [ "Permissioned DLT for privacy", "Smart contract checks LC terms", "Payment rails still settle money" ] ] ] }
    }
   ]
  },
  {
   "t": "ISO 20022 and SWIFT gpi",
   "at": 117,
   "b": [
    { "p": "**SWIFT** (Belgian cooperative across 200+ countries) carries messages; correspondent accounts settle the money. **ISO 20022** (ISO TC 68) replaced cramped MT messages. India’s **NG-RTGS** adopted it in **December 2013** (world’s first). SWIFT MT/ISO coexistence ran March 2023 to **22 November 2025**."
    },
    { "p": "**SWIFT gpi** (Global Payments Innovation) credits ~60% of wires in 30 minutes and ~100% in 24 hours. A **36-character UETR** (Unique End-to-End Transaction Reference) sits in **field 121** unaltered. Banks confirm credits to the Tracker (since Nov 2020), **Stop and Recall** halts wrong wires, and **APIs** link corporate treasuries."
    }
   ]
  },
  {
   "t": "Electronic trade rules & e-BL",
   "at": 213,
   "b": [
    { "p": "For digital presentations, the ICC issued **eUCP 2.1** for letters of credit and **eURC 1.1** for documentary collections."
    },
    { "p": "Legal standing of **electronic bills of lading** varies by country. For example, **Section 3 of the UK Electronic Trade Documents Act 2023** gives electronic trade documents the same legal effect as paper."
    },
    { "trap": "“When an LC goes digital, eUCP 2.1 replaces UCP 600.” Wrong. **eUCP 2.1 strictly supplements UCP 600** (and eURC 1.1 supplements URC 522); it never replaces paper rules."
    }
   ]
  },
  {
   "t": "RBI portals, FETERS and SFMS",
   "at": 332,
   "b": [
    { "head": [ "Platform / Return", "What it does" ], "row": [ [ "EDPMS & IDPMS", "Exports (goods & services); imports (+ non-ind. service imports >₹10L from Oct 2026)" ], [ "FIRMS & FETERS", "Foreign investment; **FETERS** = fortnightly forex return for India’s BoP" ], [ "SFMS over INFINET", "4-tier domestic messaging for RTGS/NEFT; **IDRBT** (1996) built it, **IFTAS** runs it" ], [ "IBBIC", "Bank-owned company putting inland LCs on blockchain (after IDRBT’s Jan 2017 PoC)" ] ]
    },
    { "key": "IDRBT built SFMS and began blockchain research; IFTAS runs SFMS; IBBIC runs inland blockchain LCs."
    }
   ]
  },
  {
   "t": "TReDS, ITFS and FX-Retail",
   "at": 451,
   "b": [
    { "p": "**TReDS** (Trade Receivables Discounting System, PSS Act) discounts MSME invoices. Under RBI’s **June 2026 Directions**, operators need **₹25 crore** net worth; sellers, buyers, financiers, insurers, and the credit guarantee trust participate."
    },
    { "key": "TReDS Factoring Units are strictly without recourse to MSME sellers (filed on CERSAI); financiers pay any insurance premium, never the seller."
    },
    { "p": "**ITFS** (International Trade Financing Services) at GIFT City is regulated by **IFSCA** (Dec 2024 rules). **FX-Retail** (run by **CCIL** since Aug 2019) gives live market rates, fee-free up to **USD 50,000 a day**."
    }
   ]
  },
  {
   "t": "Fintech waves, sandbox & PA-CB",
   "at": 523,
   "b": [
    { "p": "RBI groups FinTech into five areas on India Stack: payments, lending, market provisioning, investment management, and data analytics. Waves: 1866 telegraph, 1967 ATM & 1973 SWIFT, post-2008 startups/mobile."
    },
    { "p": "**RBI Regulatory Sandbox** (Aug 2019, updated Feb 2024, **9-month cohort**): min net worth **₹10 lakh** (cut from ₹25L); cross-border cohort open **on tap since Sept 2022**. **No legal waivers**: KYC, AML, local storage, and **DPDP Act 2023** stay mandatory; crypto is excluded."
    },
    { "p": "**Payment Aggregators Cross-Border** (Sept 2025 MD): **₹15 crore rising to ₹25 crore** net worth; **₹25 lakh** per-transaction cap."
    }
   ]
  },
  {
   "t": "Channels, UPI links & 4 engines",
   "at": 618,
   "b": [
    { "p": "Channels: mobile/internet banking, API UPI apps, interoperable QR, BBPS cross-border. **NPCI International** linked **UPI with Singapore’s PayNow** (Feb 2023, now 10+ countries); RBI joined **BIS Project Nexus** (June 2024) for 4 ASEAN links."
    },
    { "sides": [ [ "RPA (Software robots)", "Fixed rules", "Handles repetitive data collection and compliance reports; cannot make judgment calls." ], [ "AI & Big Data", "Learns & spots patterns", "AI onboards, scores credit, flags fraud/sanctions; Big Data spots risky currencies/countries." ] ]
    },
    { "trap": "“An RPA bot can approve a corporate loan on its own judgment.” Wrong. RPA only follows fixed rules; judgment and learning belong to AI."
    }
   ]
  },
  {
   "t": "DLT, blockchain & smart code",
   "at": 764,
   "b": [
    { "p": "**DLT** (Distributed Ledger Technology) is a shared database updated by consensus. **Blockchain** is a linear chain of hashed blocks: **every blockchain is DLT, not vice versa**. Three traits: spread across nodes, tamper-evident hashes, cryptographic keys (private signs, public verifies)."
    },
    { "p": "A **smart contract** is self-executing code on DLT that checks agreed conditions and triggers actions automatically."
    },
    { "trap": "“Bank LCs on blockchain use public Bitcoin so everyone sees the invoice.” Wrong. Banks use **permissioned DLT** (Hyperledger Fabric, Corda, Quorum) for controlled access and privacy."
    }
   ]
  },
  {
   "t": "Six steps of a blockchain LC",
   "at": 846,
   "b": [
    { "steps": [ [ "1. Encode terms", "Buyer and Meena put sales & LC terms into a smart contract on permissioned DLT." ], [ "2. Issue LC", "Issuing bank approves and records digital LC; visible instantly to Meena and advising bank." ], [ "3. Ship & upload", "Meena ships and uploads hashed e-docs; customs and inspectors add digital signatures." ], [ "4. Auto-check", "Smart contract checks data against LC terms and flags discrepancies at once." ], [ "5. Trigger pay", "Once matched, smart contract sends payment instruction to issuing bank." ], [ "6. Settle", "Money still moves via **nostro accounts, RTGS, and SWIFT** (unless on-ledger CBDC/tokenised deposits)." ] ]
    }
   ]
  },
  {
   "t": "Benefits vs four big challenges",
   "at": 987,
   "b": [
    { "p": "Correspondent banking faces chains of intermediaries, multi-country compliance, and FX/time-zone delays. Tech adds speed, lower cost, tamper-evident trails, no double-financing of a BL, and real-time regulator access."
    },
    { "head": [ "Challenge", "Key rule or fact" ], "row": [ [ "Cyber security", "SWIFT programme & audits; RBI + **ReBIT**; **BIS Project Leap** tests quantum-safe crypto" ], [ "Legal & islands", "e-docs lack universal recognition; separate blockchains risk digital islands" ], [ "Data localisation", "Since **April 2018**, store payment data **only in India** (foreign leg may also sit abroad)" ], [ "Private stablecoins", "Fail three tests: **singleness of money**, **elasticity**, and **integrity**" ] ]
    }
   ]
  },
  {
   "t": "One full case: Meena’s 4 jobs",
   "at": 1193,
   "b": [
    { "steps": [ [ "FX-Retail fee", "Sells 38,000 + 26,000 = 64,000 dollars -> **USD 14,000** above the 50,000 daily free limit." ], [ "PA-CB cap", "32,000 dollars × ₹85 = **₹27,20,000** -> **₹2,20,000 over** the ₹25 lakh cap (cannot pass)." ], [ "TReDS insurance", "Financier **cannot** charge MSME seller the insurance premium." ], [ "Late wire code", "36-character **UETR** travels in **field 121**." ] ]
    },
    { "calc": { "t": "PA-CB rupee check", "keys": [ "32000", "×", "85", "=", "-", "2500000", "=" ], "a": "₹2,20,000 over" }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1306,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Three statements: (1) RPA handles rule-based repetitive tasks; (2) AI only follows fixed rules; (3) RPA approves corporate loans by judgment. Which are right?", "Which is NOT true of RBI’s Regulatory Sandbox: 9-month cohort, ₹10 lakh min net worth, cross-border cohort closed in 2021, or crypto excluded?", "Three statements on blockchain in Indian banks’ international business: (1) digitises trade docs; (2) speeds up cross-border payments; (3) replaces SWIFT and payment rails. Which are right?", "In which fortnightly return does a bank report its foreign exchange transactions to RBI?", "Who built SFMS, who operates it today, and which bank-owned company runs inland LCs on blockchain?", "Which three monetary tests do private stablecoins fail according to RBI?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1306,
   "b": [
    { "ask": [ "**Only 1.** AI learns from data and spots patterns; judgment calls are beyond RPA.", "**Closed in 2021.** The cross-border payments cohort has been open on tap since September 2022.", "**1 and 2 only.** Payment rails (nostro, RTGS, SWIFT) still settle the money.", "**FETERS** (Foreign Exchange Transactions Electronic Reporting System).", "**IDRBT** built SFMS; **IFTAS** runs it today; **IBBIC** runs inland LCs on blockchain.", "**Singleness of money, elasticity, and integrity.**" ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1410,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "SWIFT MT / ISO 20022 coexistence ended?", "22 November 2025 (NG-RTGS Dec 2013)" ], [ "SWIFT gpi tracking code & field?", "36-character UETR in field 121 (unaltered)" ], [ "eUCP 2.1 vs UCP 600?", "Supplements UCP 600, never replaces it" ], [ "TReDS recourse & operator net worth?", "Without recourse to MSME; ₹25 crore NW" ], [ "FX-Retail free daily limit?", "USD 50,000 a day (run by CCIL)" ], [ "RBI Sandbox net worth & waivers?", "₹10 lakh NW; zero legal waivers; no crypto" ], [ "PA-CB net worth & txn cap?", "₹15 cr rising to ₹25 cr; ₹25 lakh per txn" ], [ "Every blockchain is DLT, or reverse?", "Every blockchain is DLT, not vice versa" ], [ "Payment data localisation rule?", "Only in India (since April 2018)" ] ]
    }
   ]
  }
 ]
}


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
