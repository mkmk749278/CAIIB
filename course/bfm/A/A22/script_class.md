# A22 · "The paper trail goes digital" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A2.md`, all fixes applied. **LOCKED (craft).**

- **pq5 (2026-12-14) LOCKED: past-question pass, batch 5** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq5.md` 0 H / 7 M / 12 L fixed).

- **Status**: **c4 locked (2026-12-13, batch 5)**: strict Gemini listen-and-adjust 7/8 → 9/9 (`gemini_edits_batch5.md`), every edit checked; content review `course/bfm/_batches/review_batch5.md` 0 H / 0 M / 4 L, fixed (new goodbye; N089 ReBIT wording). Previous version kept as `script_class_c3.md`. Earlier: **c3 LOCKED (2026-12-06)**: review c1 (ADOPT WITH FIXES, 2 H, 6 M, 10 L) → c2 author pass → re-review c2 (ADOPT WITH FIXES, 0 H, 1 M, 7 L) → c3 applies all eight; the reviewer cleared c3 to lock without another round. Voice page: `voice_page_class.html` (2 parts: 9,014 · 4,561 chars) https://claude.ai/artifact/KKZiXyXJvz2zH8wqJYeBFr
- **Plan**: `course/bfm/A/plans_A.md` §A22 (new in v3; all 7 v3 additions covered). Course order v4: A21 → **A22** → AR.
- **Syllabus**: A10.1 (digitisation overview and evolution), A10.2 (benefits and limitations), A10.3 (digital platforms), A10.4 (fintech and evolution), A10.5 (delivery channels under fintech), A10.6 (sample process of international trade using blockchain), A10.7 (challenges in fintech).
- **Facts**: `research/bfm/facts/A10.1-A10.7_A22.md`, rows cited as [F1]–[F57]. Numericals: `numericals.md` (none). Practice: `practice.md`.
- **Rule version (opening card)**: "Swift CBPR+ ISO 20022 (coexistence ended 22 Nov 2025; SR 2026) · Swift GPI · ICC eUCP 2.1, eURC 1.1, URDTT 1.0 · UK Electronic Trade Documents Act 2023 · RBI (TReDS) Directions, 2026 (23 Jun 2026) · RBI Regulatory Sandbox Framework (28 Feb 2024) · RBI Payment Aggregators MD (15 Sep 2025) · RBI Payment Systems Report (Dec 2025, pub. May 2026) · RBI FX-Retail (A.P. (DIR), 20 Jun 2019) · BIS CPMI G20 Roadmap · as at 31 December 2026".
- **Greeting / goodbye** (new, verified unused in `course/bfm/greetings.md`): greeting "Hello everyone, glad to have you with me. Today, the courier envelope turns into data, and we see what really changes."; goodbye "That wraps up our final topic in this module. Close the laptop for today, and I'll see you in the revision class."
- **Story**: Meena, a Tiruppur garment exporter (illustrative, continuing the export thread from A07–A08). Last year her export documents travelled by courier and her letter of credit took days to check. This year her bank offers the same letter of credit on a permissioned shared ledger. All names, shipments, and amounts are illustrative.
- **Not settled**: IBBIC (2021, 15 banks) is secondary-only and omitted from spoken script (listed under Facts needed); UNCITRAL MLETR full page and eUCP 2.1 exact effective date on verify list.
- **Holds**: questions at least 3 s; pause-check items 3–5 s; blank-map recall 5 s.
- **Say it right**: "SWIFT" as a word; "g-p-i" as letters; "U-E-T-R" as letters; "I-S-O two-zero-zero-two-two"; "e-U-C-P two point one"; "e-U-R-C one point one"; "S-F-M-S"; "I-D-R-B-T"; "IF-tas" for IFTAS; "T-Reds" for TReDS; "I-T-F-S"; "U-P-I"; "D-L-T"; "C-B-D-C"; "F-A-T-F".
- **Not in this video**: SWIFT/CHIPS/Fedwire/Nostro-Vostro basics (A02); UCP 600 document rules (A08–A09); domestic payment basics (JAIIB PPB); GIFT City IBU licensing (A20); FEMA and FEDAI governance (A21).
- **Length (c3)**: 1976 spoken words in 109 lines (0 over 25) + 83 s of holds ≈ 14.5 min at 150 wpm. Chapters: warm-up · 1 telex to ISO 20022 and e-documents · 2 platforms, fintech and channels · 3 a trade deal on blockchain · 4 benefits, limits and challenges · close.
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: Meena's **trade journey** digitised — in chapter 1 a **timeline pipe** (telex → MT → ISO 20022 + gpi + eUCP); in chapter 2 a **platform hub** (bank portals, EDPMS/IDPMS/FIRMS, SFMS/IFTAS, TReDS, ITFS, FX-Retail, Sandbox, UPI abroad, Nexus) and the **four engines** (AI, big data, RPA, blockchain); in chapter 3 a **six-block shared ledger** mirroring the paper LC relay; in chapter 4 a **balance scale** (benefits vs limits and challenges).
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 14 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---


## Warm-up


N001 · A Tiruppur exporter's bank just sent her a letter of credit on a shared digital ledger instead of a courier envelope. Before we celebrate, ask one practical question: when the money actually moves, does it leave that ledger, or does it still travel over the old rails?
> 0 C: rule-version card · 1 S: notebook page; title "Technology in international banking" · H: 3 s

N001a · Your homework from the referees class first: the most a twenty-five lakh rupee FEMA breach could cost if it runs six days more?
> 1 N: "Your homework from the referees" · H: 5 s


N002 · Seventy-five lakh thirty thousand rupees: three times twenty-five lakh, plus five thousand a day for six days. And from the same class: does FEDAI license authorised dealers, or is it a self-regulatory association?
> 1 S: margin card "last class check: RBI vs FEDAI" · H: 3 s


N003 · Self-regulatory association. RBI licenses authorised dealers under FEMA, while FEDAI sets market rules.
> 1 N: "RBI = regulator · FEDAI = self-regulatory ✓"


N004 · One more from earlier in this module. When a bank sends a SWIFT message, does SWIFT move the money itself?
> 1 S: SWIFT envelope card · H: 3 s


N005 · No. SWIFT carries messages, while settlement happens through correspondent accounts or payment systems. Keep that rule close today.
> 1 N: "SWIFT = messages, not money ✓" [F1]

N006 · Blockchain has come up in June twenty twenty-three, three or four times in July twenty twenty-four, again in December twenty twenty-five, and twice in June twenty twenty-six.
> 1 C: exam-signal card "Blockchain asked: Jun 2023; Jul 2024 (×3–4); Dec 2025; Jun 2026 (×2)"


## Opening


N008 · Put Meena on the board again, our Tiruppur garment exporter. Last year, her export documents went by courier and took days to check.
> 1 S: Tiruppur factory; paper envelope flying across sea (illustrative)


N009 · This year, her bank offers her the same letter of credit on a shared digital ledger.
> 1 S: paper envelopes transform into connected digital blocks


N010 · Keep this question at the corner of the board. Does a shared ledger speed up trade and replace SWIFT, or is it just a buzzword?
> 1 S: two buttons "replaces SWIFT & speeds up" · "just a buzzword" · H: 4 s


## Chapter 1 · From telex to ISO 20022 and e-documents


N012 · First part on the board: from telex to structured data and electronic documents.
> 1 S: chapter title "1 · From telex to ISO 20022 & e-documents" · 2 S: horizontal timeline pipe


N013 · For decades, cross-border banks sent MT, Message Type, messages over SWIFT, a Belgian member-owned cooperative linking thousands of banks in over two hundred countries.
> 1 S: timeline node 1 "Telex → SWIFT MT (MT103)" · 2 C: card "SWIFT: Belgian cooperative (1973) · 200+ countries · lead overseer NBB · RBI on SWIFT Oversight Forum" [F2] [F1, F5]


N015 · Legacy MT messages had cramped text fields. So banking adopted ISO two-zero-zero-two-two, an open standard from ISO committee TC sixty-eight.
> 1 S: timeline node 2 "ISO 20022 (ISO TC68): rich, structured data" [F3] · 2 M: node "ISO 20022"


N016 · India's Next Generation RTGS adopted ISO two-zero-zero-two-two in December twenty thirteen, the first large-value system worldwide to do so.
> 1 N: "India NG-RTGS: ISO 20022 on 20 Dec 2013 (world first LVPS)" [F4]


N017 · On SWIFT, coexistence between MT and ISO two-zero-zero-two-two began in March twenty twenty-three and ended on twenty-second November twenty twenty-five.
> 1 C: timeline card "CBPR+ coexistence: Mar 2023 → ended 22 Nov 2025 (≈ 97 % ISO on cutover eve)" [F5, F6] · 2 B: box "22 Nov 2025" · 3 N: "SR 2026: structured addresses → FATF Rec 16" [F7]


N019 · Next is SWIFT gpi, Global Payments Innovation, which brought courier-style tracking to international wires.
> 1 S: timeline node 3 "Swift GPI: speed, transparency, tracking" [F8] · 2 M: node "gpi"


N020 · Nearly sixty per cent of gpi payments credit beneficiaries within thirty minutes, and almost one hundred per cent within twenty-four hours.
> 1 C: card "Swift GPI: ~60% in 30 min · ~100% in 24 hrs · >$300B/day" [F8]


N021 · That tracking uses a thirty-six character UETR, Unique End-to-End Transaction Reference, placed in field one-two-one.
> 1 C: names-first card "UETR = 36-char tracking code · field 121" [F10] · 2 B: underline "36-char"


N022 · Intermediaries pass the UETR on unaltered. Since November twenty twenty, banks confirm credits to the Tracker, and Stop and Recall can halt a wrong payment.
> 1 N: "Universal Confirmations (22 Nov 2020) · Stop & Recall" [F9, F10, F11]


N023 · Banks also connect corporate treasuries via APIs, Application Programming Interfaces, letting software talk directly to bank systems.
> 1 N: "APIs = software-to-software bank links" [F9]


N024 · Now turn to Meena's trade documents. For electronic LC presentations, the ICC issued eUCP version two point one.
> 1 C: names-first card "ICC eUCP 2.1 · eURC 1.1 · URDTT 1.0" [F12, F13]


N025 · When an LC goes digital, does eUCP replace UCP six hundred?
> 1 N: thought bubble "eUCP replaces UCP 600?" · H: 3 s


N026 · No. eUCP strictly supplements UCP six hundred. Supplement, never replace. Likewise, eURC one point one supplements URC five-two-two for documentary collections.
> 1 B: strike thought bubble · 2 C: trap card "Wrong: replaces UCP 600 | Right: supplements UCP 600" [F12, F13]


N027 · Another myth is that electronic bills of lading lack legal standing everywhere. Actually, legal recognition varies by country.
> 1 N: thought bubble "e-documents have no legal standing?" · 2 B: strike thought bubble


N028 · For example, Section three of the UK Electronic Trade Documents Act twenty twenty-three gives electronic trade documents the same legal effect as paper.
> 1 C: card "UK ETDA 2023 s. 3 (20 Sep 2023): same legal effect as paper" [F14]


N029 · Three quick ones on messaging. One: when did SWIFT's MT and ISO two-zero-zero-two-two coexistence period end?
> 1 S: pause card "Ch 1 Check · Q1: CBPR+ coexistence end date?" · H: 3 s


N030 · Twenty-second November twenty twenty-five. Two: how many characters are in a UETR, and can intermediaries change it?
> 1 N: "22 Nov 2025 ✓" · 2 S: card "Q2: UETR length & intermediary rule?" · H: 3 s


N031 · Thirty-six characters, passed unaltered. Three, the rule book again: does eUCP two point one replace UCP six hundred?
> 1 N: "36 chars, unaltered ✓" · 2 S: card "Q3: eUCP 2.1 vs UCP 600?" · H: 3 s


N032 · No, it supplements UCP six hundred. Keep one short line on the board: ISO two-zero-zero-two-two structures the data, gpi tracks it in field one-two-one, eUCP supplements paper rules.
> 1 N: "Supplements UCP 600 ✓" · 2 S: chapter 1 summary card fills and dims [F5, F10, F12]


## Chapter 2 · Platforms, fintech and delivery channels


N033 · Second part: platforms, fintech and delivery channels. One question from messaging first.
> 1 S: chapter title "2 · Platforms, fintech & delivery channels"


N034 · Which SWIFT gpi feature lets a bank halt a fraudulent or erroneous payment in flight?
> 1 S: recall card "SWIFT gpi halt feature?" · H: 3 s


N035 · Stop and Recall. Good. Now let us put India's banking platforms on the board, one by one.
> 1 N: "Stop and Recall ✓" [F9] · 2 S: central platform hub diagram · 3 M: node "platforms"

N035a · Start with what customers see: bank portals for online inward and outward remittances, trade finance, and live forex dealing.
> 1 S: hub spoke "Bank portals: remittances · trade finance · live FX" [F51]


N035b · Behind them sit RBI's reporting platforms: EDPMS for exports, IDPMS for imports, and FIRMS for foreign investment.
> 1 N: "RBI platforms: EDPMS (exports) · IDPMS (imports) · FIRMS (FDI)" [F51] · 2 C: trap card "Services not in EDPMS / IDPMS ✗ (old book) → services in EDPMS; service imports > ₹10 lakh by importers other than resident individuals in IDPMS" [F51]

N035c · Beside these portals sits a return the June twenty twenty-three paper asked about: FETERS, the Foreign Exchange Transactions Electronic Reporting System. It is the fortnightly return of a bank's foreign exchange transactions to RBI, the data behind India's balance of payments.
> 1 N: 'Asked Jun 2023: FETERS = fortnightly return of a bank's forex transactions to RBI (BoP data)'

N035d · Watch the old-book trap: older books say services sit outside these portals. Today EDPMS covers exports of goods and services, and IDPMS takes in service imports by non-individuals above ten lakh rupees from October twenty twenty-six.
> 1 C: trap card 'Old books: services outside the portals ✗ · EDPMS goods + services · IDPMS service imports > ₹10 L from Oct 2026' [F51]


N036 · Next, SFMS, the Structured Financial Messaging System, India's domestic messaging network over INFINET, the Indian Financial Network, with four tiers, carrying RTGS and NEFT.
> 1 C: names-first card "SFMS over INFINET · 4-tier · carries RTGS & NEFT" [F17]


N037 · Quick check: does IDRBT still run SFMS today?
> 1 N: thought bubble "IDRBT operates SFMS?" · H: 3 s


N038 · No. IDRBT, the Institute for Development and Research in Banking Technology, a society RBI set up in nineteen ninety-six, built SFMS. RBI's subsidiary IFTAS, Indian Financial Technology and Allied Services, runs it today.
> 1 B: strike thought bubble · 2 C: trap card "Built by: IDRBT (1996, a society; RBI subsidiary ✗) | Run 24×7 by: IFTAS (wholly owned RBI subsidiary ✓)" [F15, F16, F57]


N039 · Mark this line: IDRBT initiated Indian banking blockchain work with its January twenty seventeen White Paper and domestic sight-LC proof of concept.
> 1 C: card "IDRBT Jan 2017: Blockchain White Paper & sight-LC PoC · Jan 2019 Blueprint" [F23] · 2 B: box "IDRBT Jan 2017"

N039a · June twenty twenty-six asked who carries this work into practice: a company owned by a group of leading Indian banks, the Indian Banks' Blockchain Infrastructure Company, set up to put inland LCs on blockchain. So IDRBT began the research; the banks' own company runs it.
> 1 N: 'Asked Jun 2026: IDRBT researched · banks' own company (IBBIC) runs inland LCs on blockchain' [F25]


N041 · Next platform: TReDS, Trade Receivables Discounting System, an RBI-authorised electronic network under the Payment and Settlement Systems Act for MSME invoices.
> 1 C: names-first card "TReDS: RBI (TReDS) Directions, 2026 (23 Jun 2026)" [F18]


N042 · RBI's June twenty twenty-six TReDS Directions need an operator net worth of twenty-five crore, and admit sellers, buyers, financiers, insurers, and the credit guarantee trust.
> 1 N: "Min net worth: ₹25 cr · Sellers, buyers, financiers, insurers, CGFSF" [F19]


N043 · Watch this rule closely: Factoring Units discounted on TReDS are strictly without recourse to MSME sellers, with assignments filed on the central registry, CERSAI. Without recourse: that protects the small seller. And if the financier insures the deal, the premium is his own cost; the seller never pays it.
> 1 C: card "TReDS: without recourse to seller · no buyer set-offs · CERSAI filing" [F20]


N044 · For cross-border receivables at GIFT City, IFSCA regulates ITFS, International Trade Financing Services, platforms under revised guidelines issued in December twenty twenty-four.
> 1 N: "IFSCA ITFS (GIFT IFSC, rev. Dec 2024): global factoring, forfaiting, LC discounting" [F21]


N045 · For small customers, RBI's FX-Retail platform, run by CCIL, the Clearing Corporation of India Limited, since August twenty nineteen, lets them buy or sell dollars at live market rates, free of platform charges up to fifty thousand dollars a day.
> 1 N: "FX-Retail (CCIL, live 5 Aug 2019): individuals & MSMEs buy or sell USD at market rates" [F53] · H: 3 s


N046 · Now fintech. RBI groups FinTech into five areas: payments, lending, market provisioning, investment management, and data analytics, built on India Stack.
> 1 C: card "FinTech: 5 areas · India Stack DPI" [F26, F27] · 2 M: node "fintech and channels"

N046a · Fintech came in waves. The first rode the transatlantic telegraph cable of eighteen sixty-six; banking itself stayed on paper.
> 1 C: card "FinTech 1.0: cable 1866" [F54]


N046b · The digital wave began with the first cash machine in nineteen sixty-seven; SWIFT followed in nineteen seventy-three.
> 1 N: "FinTech 2.0: digital (ATM 1967 · SWIFT 1973)" · 2 C: trap card "SWIFT est. 1967 ✗ → 1973 ✓" [F54]


N046c · After the two thousand eight crisis, start-ups and mobile money took over, and countries like India leapt ahead.
> 1 N: "FinTech 3.0: post-2008 start-ups · 3.5: emerging markets leapfrog" [F54]


N047 · RBI launched its Regulatory Sandbox in August twenty nineteen, updated February twenty twenty-four, overseen by its FinTech Department with a nine-month cohort.
> 1 C: card "RBI Regulatory Sandbox (Feb 2024): 9-month cohort · ₹10 lakh min net worth · Cohort 2 cross-border (Dec 2020) · on tap (5 Sep 2022)" [F28, F29, F30]


N049 · Does entering RBI's Regulatory Sandbox grant a legal waiver from compliance?
> 1 N: thought bubble "Sandbox = legal waiver?" · H: 3 s


N050 · Never. RBI grants no legal waivers. Crypto services are excluded, while KYC, AML, local data storage, and the Digital Personal Data Protection Act, DPDP Act twenty twenty-three, stay mandatory.
> 1 B: strike thought bubble · 2 C: trap card "No legal waivers · Crypto excluded · KYC/AML & DPDP Act 2023 mandatory" [F31]

N050a · Two sandbox figures papers like to flip: the minimum net worth of an applicant is ten lakh rupees, cut from twenty-five lakh, and the cross-border payments cohort has been open on tap since September twenty twenty-two.
> 1 C: trap card 'Sandbox: NW ₹10 L (old ₹25 L) · cross-border cohort on tap since Sep 2022' [F29, F30]


N051 · Under RBI's September twenty twenty-five Master Direction, Payment Aggregators Cross-Border need fifteen crore rising to twenty-five crore net worth, capped at twenty-five lakh per transaction.
> 1 C: card "PA-CB (15 Sep 2025 MD): ₹15 cr → ₹25 cr net worth · ₹25 lakh/txn cap" [F32]


N052 · Key delivery channels include mobile and internet banking, API-linked third-party apps on UPI, interoperable QR codes, and BBPS, Bharat Bill Payment System, cross-border bill payments.
> 1 N: "Channels: mobile/web · APIs/TPAPs · UPI/Bharat QR · BBPS cross-border" [F33]

N052a · Behind these channels sit four engines: artificial intelligence, big data analytics, robotic process automation, and blockchain.
> 1 S: four engines under the channels "AI · Big data · RPA · Blockchain" [F52] · 2 B: box "4 engines"


N052b · Artificial intelligence helps banks onboard exporters, score credit, and flag unusual payments for fraud and sanctions checks.
> 1 N: "AI: onboarding · credit scoring · fraud / sanctions alerts" [F52]


N052c · Big data analytics reads past trade patterns, so a bank spots volatile currencies and risky countries early.
> 1 N: "Big data: trade patterns → currency & country risk" [F52]


N052d · Robotic process automation hands repetitive work, like data collection and compliance reports, to software robots instead of people.
> 1 N: "RPA: repetitive tasks → software robots" [F52]


N052e · RBI's sandbox lists AI, machine learning and data analytics among the technologies it may test.
> 1 N: "Sandbox para 6.1.3.2: AI/ML · data analytics · blockchain · APIs" [F52]

N052f · Keep the line between Robotic Process Automation, RPA, and AI sharp. RPA follows fixed rules and cannot make a judgment call such as a credit decision; AI learns from data and spots patterns.
> 1 C: trap card 'RPA: fixed rules, no judgment ✗ credit calls · AI: learns, spots patterns'


N053 · Abroad, NPCI International linked UPI with Singapore's PayNow in February twenty twenty-three, and UPI now works in more than ten countries.
> 1 C: card "UPI–PayNow Feb 2023 · UPI abroad: 10+ countries (acceptance or remittance; count changes)" [F34, F55]


N054 · Multilaterally, RBI joined BIS Project Nexus in June twenty twenty-four to interlink UPI with four ASEAN fast payment systems.
> 1 N: "Project Nexus (30 Jun 2024): India + Malaysia, Philippines, Singapore, Thailand" [F36]


N056 · India's rails, tested. One: which RBI subsidiary operates SFMS round the clock today?
> 1 S: pause card "Ch 2 Check · Q1: Who operates SFMS 24×7?" · H: 3 s


N057 · IFTAS. Two: is TReDS discounting with recourse or without recourse to the MSME seller?
> 1 N: "IFTAS ✓" · 2 S: card "Q2: TReDS recourse rule?" · H: 3 s


N058 · Strictly without recourse. Three: which engine hands repetitive compliance work to software robots?
> 1 N: "Without recourse ✓" · 2 S: card "Q3: which engine automates repetitive work?" · H: 3 s


N059 · Robotic process automation. Hold this one line: IDRBT built it, IFTAS runs it, TReDS is without recourse to the seller, and no sandbox waives the law.
> 1 N: "RPA ✓" · 2 S: chapter 2 summary card fills and dims [F16, F20, F52]


## Chapter 3 · A trade deal on blockchain, step by step


N060 · Third part: Meena's LC on a blockchain. One check from the platforms first.
> 1 S: chapter title "3 · A trade deal on blockchain"


N061 · Which Indian institution published the January twenty seventeen Blockchain White Paper and tested a sight-LC proof of concept?
> 1 S: recall card "Jan 2017 Blockchain White Paper & PoC?" · H: 3 s


N062 · IDRBT. Now let us put two terms cleanly on the board before running Meena's trade deal.
> 1 N: "IDRBT ✓" [F23] · 2 M: node "blockchain trade"


N063 · Distributed Ledger Technology, DLT, is a shared database updated by consensus. Blockchain is a linear chain of hashed blocks: every blockchain is DLT, not vice versa.
> 1 C: names-first card "All blockchains are DLT; not all DLTs are blockchains" [F38, F39]


N064 · Each block stores the previous block's hash. Change one character and the hash breaks, while private keys sign entries and public keys verify them.
> 1 S: chain of blocks; changing one letter turns hash red · 2 N: "Private key signs · Public key verifies" [F39]

N064a · Keep these three traits straight: a ledger spread across many nodes, records that cannot be changed quietly, and entries protected by cryptography. Watch for the flipped statement: one central ledger, or records the owner can quietly edit.
> 1 N: 'Three true traits: distributed · tamper-resistant · cryptography · ✗ central ledger / editable' [F38, F39]


N065 · Wait: if Meena's LC sits on a blockchain, does that mean Bitcoin, with her invoice price visible to everyone online? True or false?
> 1 N: thought bubble "Blockchain = crypto & public?" · H: 3 s


N066 · False on both counts. Bitcoin is permissionless. Banks use permissioned DLT like Hyperledger Fabric, Corda, or Quorum, where access is approved and private. Permissioned means private.
> 1 B: strike thought bubble · 2 C: trap card "Public/Permissionless (crypto) ≠ Permissioned DLT (banks: Corda, Hyperledger)" [F40, F42]


N068 · Next term: a smart contract is self-executing code on DLT that checks agreed conditions and triggers actions automatically.
> 1 C: names-first card "Smart contract = self-executing code on DLT" [F41]


N069 · Now trace Meena's export LC across six clean steps beside the paper relay on the board.
> 1 S: six-block track appears beside the paper LC relay [F43]


N070 · Step one: buyer and Meena agree sales terms and encode LC conditions into a smart contract on the permissioned ledger.
> 1 S: block 1 lights up "1 · Sales terms → smart contract" [F43]


N071 · Step two: the issuing bank approves and records the digital LC on the ledger, visible instantly to Meena and her advising bank.
> 1 S: block 2 lights up "2 · Issuing bank records digital LC (live view)" [F43]


N072 · Step three: Meena ships and uploads hashed e-documents, invoice, packing list, transport token; inspectors and customs add digital signatures.
> 1 S: block 3 lights up "3 · Goods shipped → e-docs/tokens hashed on ledger" [F43]


N073 · Step four: the smart contract automatically checks document data against LC terms, flagging discrepancies immediately instead of days later.
> 1 S: block 4 lights up "4 · Smart contract checks terms → fewer discrepancies" [F43]


N074 · Step five: once all conditions match, the smart contract automatically triggers the payment instruction to the issuing bank.
> 1 S: block 5 lights up "5 · Conditions met → payment trigger" [F43]


N075 · Step six, back to our opening question: does the blockchain move central bank money by itself?
> 1 S: block 6 "6 · Money settlement?" · H: 3 s


N076 · No. The ledger only sends the instruction. Money still moves through nostro accounts and RTGS, with SWIFT carrying the messages. Rails settle the money.
> 1 C: card "Step 6: money settles via nostro / RTGS (SWIFT = messages) or CBDC" [F43] · 2 B: box "nostro / RTGS"


N076a · Only tokenised deposits or a central bank digital currency on the ledger could settle there.
> 1 G: "tokenised deposits · CBDC" [F43, F50]


N077 · So back to Meena's opening question: the shared ledger cuts document delays, but it does not replace banks or payment rails.
> 1 G: opening margin question resolved ✓ [F43]

N077a · December twenty twenty-five asked which uses of blockchain Indian banks have in international banking. Digitising trade documents and faster cross-border payments are true; limiting it to domestic KYC is the planted error.
> 1 N: 'Asked Dec 2025: trade documents ✓ · cross-border payments ✓ · "only domestic KYC" ✗'


N078 · Blockchain check. One: are all DLTs blockchains, or are all blockchains DLTs?
> 1 S: pause card "Ch 3 Check · Q1: DLT vs blockchain?" · H: 3 s


N079 · All blockchains are DLTs. Two: why do banks choose permissioned DLT over permissionless networks?
> 1 N: "All blockchains = DLT ✓" · 2 S: card "Q2: Why permissioned DLT?" · H: 3 s


N080 · For transaction privacy and controlled access. Three: what happens right after Meena uploads hashed documents onto the ledger?
> 1 N: "Privacy & access control ✓" · 2 S: card "Q3: Step after doc upload?" · H: 3 s


N081 · The smart contract checks data against LC terms. Write one clean rule beside it: permissioned to protect, smart contract to check, payment rails to settle.
> 1 N: "Smart-contract check ✓" · 2 S: chapter 3 summary card fills and dims [F38, F40, F43]


## Chapter 4 · Benefits, limits and challenges on one balance scale


N082 · Fourth part, the balance scale: gains against risks. One from blockchain first.
> 1 S: chapter title "4 · Benefits, limits & challenges" · 2 S: balance scale appears


N083 · What do we call self-executing code on a distributed ledger that automatically checks LC conditions?
> 1 S: recall card "Self-executing DLT code?" · H: 3 s


N084 · A smart contract. Now load the left pan: the benefits.
> 1 N: "Smart contract ✓" [F41] · 2 M: node "benefits / challenges"


N085 · Traditional correspondent banking faces three frictions: chains of intermediaries, multi-country compliance checks, and foreign exchange plus time-zone delays.
> 1 C: card "3 frictions: intermediaries · multi-country AML/CDD · FX & time zones" [F44] · 2 N: "G20 Roadmap (2020 → rev. 2023): 15 items · 3 themes" [F45]


N086 · Technology brings accuracy, speed, lower cost, fewer staff hours, better MIS, business continuity, and tamper-evident trails.
> 1 S: left pan fills "Benefits: accuracy · speed · cost · manpower · MIS · continuity · tamper-evident" [F46, F56]


N086a · On a shared ledger, one bill of lading cannot be financed twice, and regulators see key documents in real time.
> 1 N: "DLT: no double financing of one BL · regulators' real-time view" [F56] · H: 3 s


N088 · Now the right pan. Infrastructure costs, technical glitches, customers who need training, and rising cybercrime and fraud.
> 1 S: right pan lowers "Limits: infrastructure cost · glitches · customer awareness · cybercrime" [F56]


N089 · Challenge one: cyber security. Banks rely on SWIFT's security programme and annual audits, under RBI's cyber watch with its technology arm ReBIT, Reserve Bank Information Technology Private Limited; central banks test quantum-safe cryptography in BIS Project Leap.
> 1 N: "1 · Cyber risk (SWIFT CSP, ReBIT, audits) · Quantum (BIS Project Leap, Dec 2025)" [F2, F47]


N090 · Challenge two: legal gaps and interoperability. Electronic trade documents lack universal legal recognition, and separate blockchain networks risk becoming disconnected digital islands.
> 1 N: "2 · Legal gaps (e-docs) & interoperability ('digital islands')" [F14, F49]


N091 · Challenge three: legacy cost, privacy and AML. Since April twenty eighteen, payment operators must store payment data only in India.
> 1 N: "3 · Legacy cost · Local data storage (6 Apr 2018; foreign leg may also sit abroad) · DPDP Act 2023 · AML/FATF Rec 16" [F48, F49]

N091a · Fintech also faces doubtful regulators, high start-up costs, and customers who still want a human at the counter.
> 1 N: "Fintech: regulators' doubts · start-up cost · human touch" [F56]


N092 · Challenge four: private stablecoins versus central bank digital currency. RBI notes stablecoins fail three tests: singleness of money, elasticity, and integrity.
> 1 C: trap card "Stablecoins: fail singleness, elasticity, integrity | CBDC: sovereign fiat (RBI pilots Nov/Dec 2022)" [F50]


N093 · Gains and risks, tested. One: name any two frictions in traditional correspondent cross-border payments.
> 1 S: pause card "Ch 4 Check · Q1: 2 frictions in correspondent banking?" · H: 4 s


N094 · Multiple intermediaries, cross-border compliance checks, or FX and time-zone delays. Two: where must Indian payment operators store domestic payment data?
> 1 N: "Intermediaries / compliance / FX-time zones ✓" · 2 S: card "Q2: RBI payment data storage rule?" · H: 3 s


N095 · Only in India, though a cross-border payment's foreign leg may also be kept abroad. Three: which three monetary tests do private stablecoins fail?
> 1 N: "Only in India ✓" · 2 S: card "Q3: 3 tests stablecoins fail?" · H: 3 s


N096 · Singleness of money, elasticity, and integrity. Say it in one short line: speed and tamper-proof trails against cyber, local data, legal gaps, and private coins.
> 1 N: "Singleness, elasticity, integrity ✓" · 2 S: balance scale locks in equilibrium [F47, F48, F50]


## Close


N097 · Mixed check across all four parts. One: who developed SFMS, and who operates it today?
> 1 S: mixed check card "Final Check · Q1: SFMS builder vs operator?" · H: 3 s


N098 · IDRBT built it; IFTAS runs it. Two: does eUCP two point one replace or supplement UCP six hundred?
> 1 N: "IDRBT / IFTAS ✓" · 2 S: card "Q2: eUCP 2.1?" · H: 3 s


N099 · Supplement. Three: are cryptocurrency services allowed inside RBI's Regulatory Sandbox?
> 1 N: "Supplement ✓" · 2 S: card "Q3: Crypto in RBI Sandbox?" · H: 3 s


N100 · No, crypto is on the negative list, while permissioned blockchain and smart contracts are eligible.
> 1 N: "Excluded (negative list) ✓" [F28, F31]

N100a · One branch file before the round. Meena comes to your forex desk with four jobs.
> 1 S: case card 'Meena at the forex desk · four jobs'

N100b · Job one: she wants to sell export dollars on FX-Retail, thirty-eight thousand in the morning and twenty-six thousand in the afternoon. FX-Retail charges no fee up to fifty thousand dollars a day. Pause if you like, and find how much is above that.
> 1 S: 'Job 1 · FX-Retail 38,000 + 26,000 · fee-free USD 50,000 a day' · H: 10 s

N100c · Thirty-eight thousand plus twenty-six thousand is sixty-four thousand; minus fifty thousand leaves fourteen thousand dollars above the fee-free amount.
> 1 S: keys '38000 + 26000 = 64000 − 50000 = 14000' [F53]

N100d · Job two: an overseas online buyer wants to pay her thirty-two thousand dollars in one go through a cross-border payment aggregator. At eighty-five rupees a dollar, can it pass as a single transaction? Work it out.
> 1 S: 'Job 2 · USD 32,000 via PA-CB · ₹85' · H: 12 s

N100e · Thirty-two thousand times eighty-five is twenty-seven lakh twenty thousand rupees. The per-transaction cap is twenty-five lakh, so no, it is two lakh twenty thousand over. If you stopped at checking dollars, always convert to rupees for the cap.
> 1 S: keys '32000 × 85 = 2720000' · 2 N: '> ₹25 L per transaction ✗' [F32]

N100f · Job three: she discounts an accepted invoice from an Indian buyer on TReDS. Can the financier charge her the insurance premium?
> 1 S: 'Job 3 · TReDS: insurance premium on Meena?' · H: 4 s

N100g · No. Insurance premiums cannot be levied on the MSME seller.
> 1 N: 'No premium on the MSME seller' [F20]

N100h · Job four: an inward payment is late, and the buyer quotes a thirty-six-character tracking code. In which field of the payment message does it travel?
> 1 S: 'Job 4 · 36-character code: which field?' · H: 4 s

N100i · Field one-two-one. It is the UETR, the Unique End-to-End Transaction Reference.
> 1 N: 'UETR · field 121' [F10]

N100j · Four quick questions in the exam's own style now.
> 1 S: 'Past-exam round · 4 questions'

N100k · Question one, three statements. One: RPA handles rule-based, repetitive tasks. Two: AI can only follow fixed rules the bank writes. Three: an RPA bot can approve a corporate loan on its own judgment. Which are correct?
> 1 S: Q1 statements '1 RPA rule-based · 2 AI only fixed rules · 3 RPA approves loans on judgment' · H: 5 s

N100l · Only one. AI learns from data; judgment is beyond RPA.
> 1 N: '1 only ✓'

N100m · Question two, negative form, on RBI's regulatory sandbox. Which is not true: cohorts ordinarily finish in about nine months; the applicant needs at least ten lakh rupees of net worth; the cross-border payments cohort closed for good in twenty twenty-one; crypto services are excluded?
> 1 S: Q2 'Sandbox NOT true: 9-month cohort · NW ≥ ₹10 L · cross-border cohort closed 2021 · crypto excluded' · H: 5 s

N100n · The closed cohort. It has been open on tap since September twenty twenty-two.
> 1 N: 'On tap since Sep 2022' [F30]

N100o · Question three, three statements on blockchain in Indian banks' international business. One: it digitises trade finance documents. Two: it speeds up cross-border payments. Three: it replaces SWIFT and the payment rails. Which are correct?
> 1 S: Q3 statements '1 trade documents · 2 cross-border payments · 3 replaces SWIFT and rails' · H: 5 s

N100p · One and two. The rails still settle the money.
> 1 N: '1 and 2 ✓'

N100q · Question four, no options: in which fortnightly return does a bank report its foreign exchange transactions to RBI?
> 1 S: Q4 'Fortnightly forex-transactions return?' · H: 4 s

N100r · FETERS, the Foreign Exchange Transactions Electronic Reporting System.
> 1 N: 'FETERS' [F58]


N101 · We covered six technology building blocks across today's class. Try naming all six before I read them back.
> 1 M: blank map with 6 empty slots under "Pipes and plumbing → Technology" · H: 6 s


N102 · ISO two-zero-zero-two-two, gpi, platforms, fintech and channels, blockchain trade, and benefits versus challenges.
> 1 M: full 6 nodes light up in order: "ISO 20022 · gpi · platforms · fintech and channels · blockchain trade · benefits / challenges"


N104 · Before next time, draw the six-step blockchain flow beside a traditional LC relay, and mark where banking payment rails still sit.
> 1 N: "Homework: 6-step blockchain LC vs paper LC relay"


N105 · That completes the Module A topics. Jot down three recent rule changes that surprised you; next class is our Module A revision, the whole map in one sitting.
> 1 C: preview card "Next: Module A full revision"


N106 · That wraps up our final topic in Module A. Close the laptop for today, and I'll see you in the OfficerOS revision class.
> 1 S: notebook closes gently


---


## Facts needed (not in primary sources yet; omitted from spoken script)
1. **IBBIC (Indian Banks' Blockchain Infrastructure Co. Pvt. Ltd., 2021)**: Secondary reports state 15 Indian banks formed IBBIC for inland LCs on a distributed ledger, but no primary RBI, IBA, or IBBIC page was accessible. Confirm entity name, incorporation date, and current status from a primary source before adding a line on IBBIC (currently only IDRBT's primary-verified Jan 2017 White Paper and sight-LC PoC is taught).
2. **UNCITRAL MLETR (2017) enactment count**: The UNCITRAL webpage could not be opened directly; verify if MLETR adoption count is wanted alongside the UK Electronic Trade Documents Act 2023.
3. **ICC eUCP 2.1 / eURC 1.1 exact effective date**: Confirm from primary ICC PDF at freeze.
4. **Swift SR 2026 structured postal address revised deadline**: Swift's August 2026 note states it accepted a community extension request; confirm final deadline as at 31 Dec 2026.