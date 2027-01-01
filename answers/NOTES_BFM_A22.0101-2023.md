{"id": "A22", "title": "SWIFT gpi, ISO 20022, TReDS & DLT", "line": "Track gpi wires, navigate Indian trade platforms, and trace blockchain LCs.", "video": "ECLubwNO2ew", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Trade Finance Tech & DLT", "arms": [
      ["Messaging & e-docs", ["ISO 20022 replaced MT (Nov 2025)", "gpi tracks via UETR field 121", "eUCP 2.1 supplements UCP 600"]],
      ["Indian platforms", ["IDRBT built SFMS, IFTAS runs it", "TReDS: without recourse to MSME", "FX-Retail: free up to USD 50,000/day"]],
      ["Fintech & engines", ["Sandbox: no legal waivers, ₹10L NW", "PA-CB cap: ₹25 lakh per txn", "RPA follows rules; AI learns"]],
      ["Blockchain LC", ["Permissioned DLT for privacy", "Smart contract checks LC terms", "Payment rails still settle money"]]]}}]},
  {"t": "ISO 20022 and SWIFT gpi", "at": 117, "b": [
    {"p": "**SWIFT** (Belgian cooperative across 200+ countries) carries messages; correspondent accounts settle the money. **ISO 20022** (ISO TC 68) replaced cramped MT messages. India’s **NG-RTGS** adopted it in **December 2013** (world’s first). SWIFT MT/ISO coexistence ran March 2023 to **22 November 2025**."},
    {"p": "**SWIFT gpi** (Global Payments Innovation) credits ~60% of wires in 30 minutes and ~100% in 24 hours. A **36-character UETR** (Unique End-to-End Transaction Reference) sits in **field 121** unaltered. Banks confirm credits to the Tracker (since Nov 2020), **Stop and Recall** halts wrong wires, and **APIs** link corporate treasuries."}]},
  {"t": "Electronic trade rules & e-BL", "at": 213, "b": [
    {"p": "For digital presentations, the ICC issued **eUCP 2.1** for letters of credit and **eURC 1.1** for documentary collections."},
    {"p": "Legal standing of **electronic bills of lading** varies by country. For example, **Section 3 of the UK Electronic Trade Documents Act 2023** gives electronic trade documents the same legal effect as paper."},
    {"trap": "“When an LC goes digital, eUCP 2.1 replaces UCP 600.” Wrong. **eUCP 2.1 strictly supplements UCP 600** (and eURC 1.1 supplements URC 522); it never replaces paper rules."}]},
  {"t": "RBI portals, FETERS and SFMS", "at": 332, "b": [
    {"head": ["Platform / Return", "What it does"], "row": [
      ["EDPMS & IDPMS", "Exports (goods & services); imports (+ non-ind. service imports >₹10L from Oct 2026)"],
      ["FIRMS & FETERS", "Foreign investment; **FETERS** = fortnightly forex return for India’s BoP"],
      ["SFMS over INFINET", "4-tier domestic messaging for RTGS/NEFT; **IDRBT** (1996) built it, **IFTAS** runs it"],
      ["IBBIC", "Bank-owned company putting inland LCs on blockchain (after IDRBT’s Jan 2017 PoC)"]]},
    {"key": "IDRBT built SFMS and began blockchain research; IFTAS runs SFMS; IBBIC runs inland blockchain LCs."}]},
  {"t": "TReDS, ITFS and FX-Retail", "at": 451, "b": [
    {"p": "**TReDS** (Trade Receivables Discounting System, PSS Act) discounts MSME invoices. Under RBI’s **June 2026 Directions**, operators need **₹25 crore** net worth; sellers, buyers, financiers, insurers, and the credit guarantee trust participate."},
    {"key": "TReDS Factoring Units are strictly without recourse to MSME sellers (filed on CERSAI); financiers pay any insurance premium, never the seller."},
    {"p": "**ITFS** (International Trade Financing Services) at GIFT City is regulated by **IFSCA** (Dec 2024 rules). **FX-Retail** (run by **CCIL** since Aug 2019) gives live market rates, fee-free up to **USD 50,000 a day**."}]},
  {"t": "Fintech waves, sandbox & PA-CB", "at": 523, "b": [
    {"p": "RBI groups FinTech into five areas on India Stack: payments, lending, market provisioning, investment management, and data analytics. Waves: 1866 telegraph, 1967 ATM & 1973 SWIFT, post-2008 startups/mobile."},
    {"p": "**RBI Regulatory Sandbox** (Aug 2019, updated Feb 2024, **9-month cohort**): min net worth **₹10 lakh** (cut from ₹25L); cross-border cohort open **on tap since Sept 2022**. **No legal waivers**: KYC, AML, local storage, and **DPDP Act 2023** stay mandatory; crypto is excluded."},
    {"p": "**Payment Aggregators Cross-Border** (Sept 2025 MD): **₹15 crore rising to ₹25 crore** net worth; **₹25 lakh** per-transaction cap."}]},
  {"t": "Channels, UPI links & 4 engines", "at": 618, "b": [
    {"p": "Channels: mobile/internet banking, API UPI apps, interoperable QR, BBPS cross-border. **NPCI International** linked **UPI with Singapore’s PayNow** (Feb 2023, now 10+ countries); RBI joined **BIS Project Nexus** (June 2024) for 4 ASEAN links."},
    {"sides": [
      ["RPA (Software robots)", "Fixed rules", "Handles repetitive data collection and compliance reports; cannot make judgment calls."],
      ["AI & Big Data", "Learns & spots patterns", "AI onboards, scores credit, flags fraud/sanctions; Big Data spots risky currencies/countries."]]},
    {"trap": "“An RPA bot can approve a corporate loan on its own judgment.” Wrong. RPA only follows fixed rules; judgment and learning belong to AI."}]},
  {"t": "DLT, blockchain & smart code", "at": 764, "b": [
    {"p": "**DLT** (Distributed Ledger Technology) is a shared database updated by consensus. **Blockchain** is a linear chain of hashed blocks: **every blockchain is DLT, not vice versa**. Three traits: spread across nodes, tamper-evident hashes, cryptographic keys (private signs, public verifies)."},
    {"p": "A **smart contract** is self-executing code on DLT that checks agreed conditions and triggers actions automatically."},
    {"trap": "“Bank LCs on blockchain use public Bitcoin so everyone sees the invoice.” Wrong. Banks use **permissioned DLT** (Hyperledger Fabric, Corda, Quorum) for controlled access and privacy."}]},
  {"t": "Six steps of a blockchain LC", "at": 846, "b": [
    {"steps": [
      ["1. Encode terms", "Buyer and Meena put sales & LC terms into a smart contract on permissioned DLT."],
      ["2. Issue LC", "Issuing bank approves and records digital LC; visible instantly to Meena and advising bank."],
      ["3. Ship & upload", "Meena ships and uploads hashed e-docs; customs and inspectors add digital signatures."],
      ["4. Auto-check", "Smart contract checks data against LC terms and flags discrepancies at once."],
      ["5. Trigger pay", "Once matched, smart contract sends payment instruction to issuing bank."],
      ["6. Settle", "Money still moves via **nostro accounts, RTGS, and SWIFT** (unless on-ledger CBDC/tokenised deposits)."]]}]},
  {"t": "Benefits vs four big challenges", "at": 987, "b": [
    {"p": "Correspondent banking faces chains of intermediaries, multi-country compliance, and FX/time-zone delays. Tech adds speed, lower cost, tamper-evident trails, no double-financing of a BL, and real-time regulator access."},
    {"head": ["Challenge", "Key rule or fact"], "row": [
      ["Cyber security", "SWIFT programme & audits; RBI + **ReBIT**; **BIS Project Leap** tests quantum-safe crypto"],
      ["Legal & islands", "e-docs lack universal recognition; separate blockchains risk digital islands"],
      ["Data localisation", "Since **April 2018**, store payment data **only in India** (foreign leg may also sit abroad)"],
      ["Private stablecoins", "Fail three tests: **singleness of money**, **elasticity**, and **integrity**"]]}]},
  {"t": "One full case: Meena’s 4 jobs", "at": 1193, "b": [
    {"steps": [
      ["FX-Retail fee", "Sells 38,000 + 26,000 = 64,000 dollars -> **USD 14,000** above the 50,000 daily free limit."],
      ["PA-CB cap", "32,000 dollars × ₹85 = **₹27,20,000** -> **₹2,20,000 over** the ₹25 lakh cap (cannot pass)."],
      ["TReDS insurance", "Financier **cannot** charge MSME seller the insurance premium."],
      ["Late wire code", "36-character **UETR** travels in **field 121**."]]},
    {"calc": {"t": "PA-CB rupee check", "keys": ["32000", "×", "85", "=", "-", "2500000", "="], "a": "₹2,20,000 over"}}]},
  {"t": "Your turn: six questions", "at": 1306, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Three statements: (1) RPA handles rule-based repetitive tasks; (2) AI only follows fixed rules; (3) RPA approves corporate loans by judgment. Which are right?",
      "Which is NOT true of RBI’s Regulatory Sandbox: 9-month cohort, ₹10 lakh min net worth, cross-border cohort closed in 2021, or crypto excluded?",
      "Three statements on blockchain in Indian banks’ international business: (1) digitises trade docs; (2) speeds up cross-border payments; (3) replaces SWIFT and payment rails. Which are right?",
      "In which fortnightly return does a bank report its foreign exchange transactions to RBI?",
      "Who built SFMS, who operates it today, and which bank-owned company runs inland LCs on blockchain?",
      "Which three monetary tests do private stablecoins fail according to RBI?"]}]},
  {"t": "The answers, with the reason", "at": 1306, "b": [
    {"ask": [
      "**Only 1.** AI learns from data and spots patterns; judgment calls are beyond RPA.",
      "**Closed in 2021.** The cross-border payments cohort has been open on tap since September 2022.",
      "**1 and 2 only.** Payment rails (nostro, RTGS, SWIFT) still settle the money.",
      "**FETERS** (Foreign Exchange Transactions Electronic Reporting System).",
      "**IDRBT** built SFMS; **IFTAS** runs it today; **IBBIC** runs inland LCs on blockchain.",
      "**Singleness of money, elasticity, and integrity.**"]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1410, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["SWIFT MT / ISO 20022 coexistence ended?", "22 November 2025 (NG-RTGS Dec 2013)"],
      ["SWIFT gpi tracking code & field?", "36-character UETR in field 121 (unaltered)"],
      ["eUCP 2.1 vs UCP 600?", "Supplements UCP 600, never replaces it"],
      ["TReDS recourse & operator net worth?", "Without recourse to MSME; ₹25 crore NW"],
      ["FX-Retail free daily limit?", "USD 50,000 a day (run by CCIL)"],
      ["RBI Sandbox net worth & waivers?", "₹10 lakh NW; zero legal waivers; no crypto"],
      ["PA-CB net worth & txn cap?", "₹15 cr rising to ₹25 cr; ₹25 lakh per txn"],
      ["Every blockchain is DLT, or reverse?", "Every blockchain is DLT, not vice versa"],
      ["Payment data localisation rule?", "Only in India (since April 2018)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None