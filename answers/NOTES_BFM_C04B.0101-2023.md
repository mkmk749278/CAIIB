{"id": "C04b", "title": "RTGS, NEFT, SFMS, NDS-OM, CCIL & PSS Act", "line": "Trace rupee pipes, bond settlement, CCIL netting, and PSS Act rules.", "video": "OauRB1HKnHQ", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Rupee pipes to bond settlement", "arms": [
      ["RTGS and NEFT", ["RTGS: gross, instant, ₹2 lakh minimum", "NEFT: 48 half-hourly net batches", "LEI mandatory from ₹50 crore"]],
      ["Bank wires", ["INFINET is the private MPLS road", "SFMS is the domestic locked envelope", "IDRBT built them; IFTAS runs them"]],
      ["NDS-OM and CCIL", ["NDS-OM matches G-secs on price-time", "CCIL guarantees via novation and margins", "DvP III nets bonds and cash, T+1"]],
      ["PSS Act and PRB", ["Sec 4 needs RBI authorisation", "Sec 23 protects net settlement finality", "Six-member PRB replaced BPSS in 2025"]]]}}]},
  {"t": "RTGS and NEFT: gross vs net", "at": 86, "b": [
    {"p": "Both are Centralised Payment Systems owned and operated by Reserve Bank of India (RBI). Both are **credit-push only**, offer free beneficiary name look-up, and use an 11-character Indian Financial System Code (IFSC): 4 bank letters, 0, and 6 branch characters."},
    {"sides": [["Real Time Gross Settlement", "RTGS", "One-by-one, instant, zero netting. Final and irrevocable in RBI’s books."], ["National Electronic Funds Transfer", "NEFT", "Deferred Net Settlement in 48 half-hourly batches, 12:30 AM to midnight, 24×7."]]},
    {"trap": "“RTGS settles on a day-end net basis.” False. RTGS settles continuously with zero netting; batch netting belongs to NEFT."}]},
  {"t": "Limits, dates and extra codes", "at": 114, "b": [
    {"head": ["Item", "Rule or figure"], "row": [
      ["RTGS limits & UTR", "Min ₹2 lakh, no RBI max; 22-char Unique Transaction Reference (UTR)"],
      ["NEFT limits & credit", "No RBI min/max (walk-in cash max ₹50,000); credit in 2 hours of batch"],
      ["Fees", "RBI fee waived July 2019; online NEFT free for savings accounts"],
      ["LEI (≥ ₹50 crore)", "20-char Legal Entity Identifier for non-individuals, by LEIL (CCIL arm)"],
      ["Launch & 24×7", "RTGS: 26 Mar 2004 (24×7: 14 Dec 2020); NEFT: Nov 2005"]]},
    {"trap": "RTGS began live on **26 March 2004** (customer transfers 29 April), while textbooks say fully activated in **October 2004**. Match the exact wording asked."}]},
  {"t": "RTGS return delay penalty", "at": 306, "b": [
    {"p": "Under RTGS, the beneficiary bank must credit within **30 minutes**, or return uncreditable funds within **1 hour** or before end of day, whichever is earlier. Delay draws automatic compensation at **Repo Rate + 2%**."},
    {"calc": {"t": "₹50 lakh delayed 2 days (Repo 6% + 2% = 8%)", "keys": ["5000000", "×", "0.08", "×", "2", "÷", "365", "="], "a": "₹2,191.78"}},
    {"trap": "“Use Bank Rate + 3% for RTGS delay.” No. Bank Rate + 3% applies to CRR shortfall, never to RTGS."}]},
  {"t": "INFINET, SFMS and SWIFT", "at": 439, "b": [
    {"p": "Think of a letter: **INFINET** (Indian Financial Network, 1999) is the private Closed User Group MPLS road; **SFMS** (Structured Financial Messaging System) is the locked envelope for RTGS, NEFT, and government messages."},
    {"head": ["Role", "Institution"], "row": [
      ["Built INFINET, SFMS & developed RTGS", "IDRBT (Hyderabad)"],
      ["Operates INFINET & SFMS 24×7 today", "IFTAS (wholly owned RBI subsidiary)"],
      ["Owns and operates RTGS & NEFT", "RBI"],
      ["Cross-border payment messages", "SWIFT (global twin of SFMS)"]]},
    {"key": "Neither SFMS nor SWIFT settles money; settlement happens in RBI’s books."}]},
  {"t": "NDS-OM and three access routes", "at": 557, "b": [
    {"p": "RBI launched NDS on **15 February 2002** and NDS-OM (Negotiated Dealing System Order Matching) on **1 August 2005**. Owned by RBI and managed by **Clearcorp** (CCIL subsidiary), it is anonymous and matches orders on strict **price-time priority**."},
    {"head": ["Access route", "Who uses it"], "row": [
      ["Direct Access", "Banks, Primary Dealers, NBFCs, AIFIs, MFs, insurers, pension funds with RBI SGL & CCIL"],
      ["Indirect Access", "Entities routing through a direct member"],
      ["Stock Broker Connect", "Retail demat investors via a SEBI-registered broker"]]},
    {"key": "Straight Through Processing (STP) sends matched trades straight to CCIL with zero re-keying."}]},
  {"t": "CCIL and Clearcorp’s platforms", "at": 648, "b": [
    {"p": "Clearing Corporation of India Limited (CCIL) is a Central Counterparty **regulated by RBI** under the PSS Act, not a regulator. Via **novation**, it becomes buyer to every seller and seller to every buyer, backed by a Settlement Guarantee Fund, initial and daily mark-to-market margins, and credit lines."},
    {"head": ["Segment", "Clearcorp platforms"], "row": [
      ["G-secs & call money", "NDS-OM (G-secs), NDS Call (call and notice money)"],
      ["Repo markets", "TREPS (triparty repo), CROMS (market repo)"],
      ["Forex & derivatives", "FX-Clear (interbank USD-INR, launched by CCIL), ASTROID (OIS)"]]}]},
  {"t": "DvP models and security vaults", "at": 715, "b": [
    {"p": "Delivery versus Payment (DvP) moves cash and securities together. Since **2 April 2004**, CCIL settles outright G-secs on **DvP III** on **T+1**. Cross-border forex faces Herstatt risk across time zones."},
    {"head": ["Model / Vault", "How it works"], "row": [
      ["DvP I", "Gross securities, gross funds"],
      ["DvP II", "Gross securities, net funds"],
      ["DvP III", "Net securities, net funds (CCIL G-secs)"],
      ["RBI SGL account", "Holds banks’ government securities (G-secs)"],
      ["NSDL / CDSL demat", "Holds equities, corporate bonds, CP, CD under SEBI"]]}]},
  {"t": "PSS Act 2007: six key sections", "at": 895, "b": [
    {"p": "The Payment and Settlement Systems (PSS) Act, 2007 was assented in December 2007 and took effect on **12 August 2008**."},
    {"head": ["Section", "What it lays down"], "row": [
      ["Section 3", "Designates RBI as regulator"],
      ["Section 4", "No payment system may operate without RBI authorisation"],
      ["Section 9", "Appeal refusal or revocation to Central Govt within 30 days"],
      ["Section 23", "Statutory finality of gross & net settlement, even on insolvency"],
      ["Section 25", "Electronic transfer dishonour (insufficient funds) is a criminal offence"],
      ["Section 34", "Stock exchanges and their clearing corps sit outside this Act"]]}]},
  {"t": "Payments Regulatory Board", "at": 959, "b": [
    {"p": "On **9 May 2025**, the six-member **Payments Regulatory Board (PRB)** replaced BPSS (Board for Regulation and Supervision of Payment and Settlement Systems) under amended Section 3."},
    {"sides": [["3 RBI members", "RBI side", "Governor (Chairperson), Deputy Governor and Executive Director in charge of payments."], ["3 Govt nominees", "Central Govt side", "Financial Services Secretary, Electronics & IT Secretary, and one external expert."]]},
    {"p": "RBI’s Principal Legal Adviser attends as a **permanent invitee**."},
    {"trap": "“BPSS oversees India’s payment systems.” Outdated. PRB replaced BPSS on 9 May 2025."}]},
  {"t": "Worked case: DvP III netting", "at": 1089, "b": [
    {"p": "On Monday, South Bank buys ₹240 crore face value of a G-sec at ₹98.50 per ₹100 and sells ₹150 crore at ₹99.20 on NDS-OM."},
    {"steps": [
      ["Net bonds & day", "240 − 150 = **₹90 crore** face value received on Tuesday (T+1)."],
      ["Buy outflow", "240 × 98.50 ÷ 100 = ₹236.40 crore."],
      ["Sell inflow", "150 × 99.20 ÷ 100 = ₹148.80 crore."],
      ["Net cash paid", "236.40 − 148.80 = **₹87.60 crore**."]]},
    {"key": "Under DvP III, only the net bonds and net cash move on T+1."}]},
  {"t": "Your turn: six questions", "at": 1179, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Three statements on RTGS: (1) settles on a day-end net basis; (2) settles interbank and customer transfers instantly; (3) minimum ₹2 lakh with no upper ceiling. Which are correct?",
      "Which Hyderabad institute built INFINET and SFMS, and developed RTGS?",
      "Clearcorp operates all except one: FX-Clear, TREPS, ASTROID, or SWIFT?",
      "A startup runs a retail payment app without RBI authorisation, citing Section 34. Is it right?",
      "Equities, corporate bonds, Commercial Paper, G-secs: which is not held in NSDL or CDSL demat?",
      "₹36,50,000 RTGS to a closed account is returned 4 days late. Repo Rate is 6%. Find the compensation."]}]},
  {"t": "The answers, with the reason", "at": 1179, "b": [
    {"ask": [
      "**2 and 3 only.** RTGS is gross and instant; day-end net batching is NEFT.",
      "**IDRBT.** IFTAS operates the wires today; RBI owns and operates RTGS.",
      "**SWIFT.** SWIFT is the global messaging network; the other three are Clearcorp platforms.",
      "**No.** Section 4 requires RBI authorisation; Section 34 excludes only stock exchanges and their clearing corporations.",
      "**G-secs.** Banks hold G-secs in RBI’s SGL account; the other three sit in demat under SEBI.",
      "**₹3,200.** Repo + 2% = 8%: 36,50,000 × 0.08 × 4 ÷ 365 = ₹3,200."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1335, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["RTGS min, max, UTR length?", "₹2 lakh, no max, 22 characters"],
      ["NEFT batches & walk-in cash cap?", "48 half-hourly batches; ₹50,000 cash"],
      ["LEI threshold & length?", "₹50 crore non-individual; 20 characters"],
      ["RTGS return delay penalty?", "Repo Rate + 2% (automatic)"],
      ["Built vs runs INFINET & SFMS?", "IDRBT built; IFTAS operates 24×7"],
      ["NDS-OM owner & operator?", "RBI owns; Clearcorp manages"],
      ["CCIL G-sec DvP model & cycle?", "DvP III (net/net), T+1"],
      ["PSS Act finality & appeal sections?", "Sec 23 finality; Sec 9 appeal (30 days)"],
      ["PRB date & composition?", "9 May 2025; 3 RBI + 3 Govt nominees"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
