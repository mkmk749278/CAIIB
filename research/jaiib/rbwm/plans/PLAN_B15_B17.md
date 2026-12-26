# JAIIB RBWM Class Plan — Pack B15 to B17 (Part 1 of 2: B15 & B16)

## Input Verification (All 6 Files in Pack B15–B17)

- `B15_facts.csv`: 39 rows, last ID `F3-34`
- `B15_questions.csv`: 41 rows, last ID `RBWM-1401`
- `B16_facts.csv`: 29 rows, last ID `N18-20`
- `B16_questions.csv`: 17 rows, last ID `RBWM-1475`
- `B17_facts.csv`: 71 rows, last ID `F3-119`
- `B17_questions.csv`: 19 rows, last ID `RBWM-1421`

---

# Class B15 — Technology in Retail Banking: Channels, Processes, Analytics, IDRBT Rails, Cloud & Digital Wealth

## 1\. Goal & Opening

**Goal:** Understand how a retail bank connects front-end digital channels, straight-through processes, customer analytics, IDRBT/NPCI national rails (INFINET, SFMS, NFS, IBCC), and digital wealth tools—and spot who operates each rail today.

**Opening (Bhadra Bank, Davanagere Branch):** Monday morning at 9:45 AM in Davanagere. A textile-mill supervisor walks into Bhadra Bank furious: he started a home-loan top-up request on the mobile app on Sunday night, got an SMS alert for a card transaction he did not recognise, and now at the branch counter nobody can see his half-filled app form. Chethan—the 25-year-old physics-graduate sales officer—tries to calm him down by explaining database latency. Rahmath steps in calmly, pulls up the customer's unified profile on the Core Banking Solution (CBS), raises the dispute, and later asks Chethan: *"You know the physics of signals, Chethan, but do you know which wire carries an ATM withdrawal versus an NEFT message, and who owns those wires today?"* Poornima, the branch manager, adds from her cabin: *"Every piece of tech we pay for must answer two questions: does the customer actually need it, and does Bhadra Bank earn on it?"*

## 2\. Steps & Depth Tags

### Step 1 — Retail Banking Technology Pillars, CBS, DBUs & Virtual Banking

- **Link from opening:** Before fixing the supervisor's complaint, Chethan maps what "retail banking technology" actually sits on.
- **Depth:** **Asked often** (teach slowly with examples — `RBWM-0460` x8, `RBWM-1386` x5, `RBWM-1383` x3, `RBWM-1388` x3).
- **Teaching points:**
  - Retail banking tech automates high-volume, low-value transactions across branches, ATMs, internet, and mobile (`F3-1`), resting on four pillars: delivery channels, payment infrastructure, security controls, and customer data management (`F3-3`).
  - **Core Banking Solution (CBS)** links every branch to one centralised database for anywhere, anytime banking—unlike old decentralised branch ledgers (TBA/ALPM) (`F3-2`).
  - **Digital Banking Units (DBUs)** are specialised fixed-point outlets for 24x7 digital product delivery; **Virtual Banking** delivers services exclusively electronically with no physical branches (`N13-9`).
  - Security & vendor realities: a **Host Security Module (HSM)** is tamper-resistant *physical hardware* (not pure software) for cryptographic keys and PIN processing; third-party IT vendors create cyber, outage, concentration, and compliance risks, yet regulatory accountability stays with the bank; Bank of America introduced fingerprint/Touch ID mobile login in 2015 (`N13-9`).
  - Infrastructure cost hurdle (`RBWM-0461`): high upfront capital expenditure is why shared platforms and community clouds matter (linked to Step 6).

### Step 2 — Straight-Through Processing (STP), BPR & Video-KYC (V-CIP)

- **Link from Step 1:** Having CBS and DBUs is useless if staff still re-type paper forms behind the counter.
- **Depth:** **Asked once / conceptual** (`RBWM-1389` x1, `RBWM-1391` x1) — keep crisp with a clear contrast.
- **Teaching points:**
  - Retail tech processes cover five stages in order—**O-U-D-S-R**: **O**nboarding (e-KYC), **U**nderwriting, **D**isbursement, **S**ervicing, and **R**ecovery (`F3-5`). *Memory hook: "Our Unit Delivers Smoothly, Always Recovering."*
  - **Straight-Through Processing (STP)** executes a transaction end-to-end electronically with zero manual re-keying or intervention—unlike batch processing (`F3-4`).
  - **Business Process Re-engineering (BPR)** redesigns legacy branch workflows around digital capabilities instead of merely scanning paper forms (`F3-6`).
  - **Video-based Customer Identification Process (V-CIP)** under RBI's Commercial Banks KYC Directions, 2025 requires: (1) live audio-visual interaction, (2) GPS location capture in India, (3) PAN/OVD verification, and (4) a **mandatory stored audit trail** (`N13-10`). Claiming an audit trail is unnecessary or demanding a physical printed e-PAN is a classic trap.

### Step 3 — User-Friendly Features: Omni-Channel vs Multi-Channel & Real-Time Alerts

- **Link from Step 2:** Now Chethan understands why the mill supervisor was angry—Bhadra Bank had multiple channels, not one connected journey.
- **Depth:** **Never asked standalone, tested inside digital banking questions** — 1 clean contrast card \+ examples.
- **Teaching points:**
  - User-friendly features: single sign-on, biometric login, instant alerts, self-service card controls, and multilingual interfaces (`F3-7`).
  - **Omni-channel** lets a customer start a request on one channel (mobile app) and finish seamlessly on another (branch/web); **multi-channel** runs channels in separate silos (`F3-8`).
  - Real-time SMS/email/push alerts plus instant dispute buttons improve transparency and help spot unauthorised transactions early (`F3-9`).

### Step 4 — Customer Analytics: 4 Levels, RFM & Cross-Selling

- **Link from Step 3:** Poornima asks Chethan: *"Once every channel feeds data into CBS, how does Bhadra Bank earn on it?"*
- **Depth:** **Asked often** (`RBWM-0467` x4, `RBWM-1394` x2, `RBWM-1392` x1, `RBWM-1393` x1) — teach the 4-level ladder slowly with Davanagere branch examples.
- **Teaching points:**
  - Customer analytics studies demographic, transactional, and behavioural data to segment customers, predict churn, and tailor offers (`F3-10`).
  - **Four progressive levels of analytics** (story ladder for a declining savings balance):
    1. **Descriptive** — *what happened?* (Balance dropped ₹2 lakh last month.)
    2. **Diagnostic** — *why did it happen?* (Customer paid college fees and shifted FD to a rival bank.)
    3. **Predictive** — *what will happen?* (High churn probability in 60 days.)
    4. **Prescriptive** — *what action should we take?* (Offer pre-approved education top-up \+ loyalty FD rate today.) (`F3-11`). *Memory hook: **D-D-P-P** — "Data Diagnoses, Predicts, Prescribes."*
  - Applications: **cross-selling** (selling a complementary product, e.g., credit card to a savings holder), **up-selling** (upgrading to a higher tier), credit scoring, fraud detection, and **Customer Lifetime Value (CLTV)** (`F3-12`).
  - **RFM** in CRM analytics \= **R**ecency, **F**requency, **M**onetary value (`N13-11`).

### Step 5 — IDRBT & Its First Two National Rails: INFINET and SFMS

- **Link from Step 4:** Rahmath now answers her opening challenge: *"Inside Bhadra Bank you use CBS and analytics. The moment money leaves Bhadra Bank for another bank, you enter IDRBT's four creations."*
- **Depth:** **Asked VERY often** (`RBWM-0468` x13, `RBWM-0472` x10, `RBWM-0470` x7, `RBWM-0469` x4, `RBWM-1395` x3, `RBWM-0471` x3, `RBWM-1396` x3) — slow, timeline-driven story.
- **Teaching points:**
  - **IDRBT** (Institute for Development and Research in Banking Technology): recommended by the **W. S. Saraf Committee (1994)** (NOT Rangarajan Committee), established by RBI in **March 1996** as a Society under the Societies Registration Act, headquartered in **Hyderabad** (NOT Mumbai) (`F3-13`, `N18-15`). Became financially independent in **2004**; apex policy body \= **Governing Council (GC)** (`F3-14`). Acts as **Certifying Authority (CA)** for Indian banking under the IT Act, 2000 (`F3-15`). On **April 22, 2025**, RBI announced the exclusive **`bank.in`** domain with IDRBT as exclusive domain registrar (`F3-16`).
  - **IDRBT's Four Flagship Creations (Chronological Story — "I-S-N-I"):**
    1. **INFINET** (June 19, 1999\) — Closed User Group (CUG) private communication network for banks (originally INSAT-3B satellite/VSAT, now **MPLS** encrypted high-speed traffic; NOT public internet) (`F3-17`, `F3-18`, `F3-19`).
    2. **SFMS** (December 14, 2001\) — Structured Financial Messaging System, secure intra-bank and inter-bank messaging standard carrying **NEFT, RTGS, DvP for G-Secs, and CFMS** (`F3-21`, `F3-22`).
    3. **NFS** (August 27, 2004\) — covered in Step 6\.
    4. **IBCC** (August 2, 2013\) — covered in Step 7 (`F3-30`).
  - **Ownership handoff timeline (crucial old-vs-new trap):** IDRBT hived off INFINET, SFMS, RTGS, NEFT, and IBCC to its subsidiary **IFTAS** in **February 2015** (`F3-20`); IFTAS took over operations of INFINET, SFMS, and IBCC effective **April 1, 2016** (`F3-23`); **RBI wholly acquired IFTAS in March 2019** (`F3-31`).

### Step 6 — National Financial Switch (NFS), NPCI Takeover & UPI-ATM / UPI-ICD

- **Link from Step 5:** INFINET and SFMS went to IFTAS (RBI), but IDRBT's third creation—the ATM switch—went to a different operator.
- **Depth:** **Asked VERY often** (`RBWM-0477` x15, `RBWM-0475` x9, `RBWM-1400` x4, `RBWM-0473` x1) — slow with exact dates and cardless limits.
- **Teaching points:**
  - **NFS** was launched by **IDRBT on August 27, 2004** to connect ATMs into one interoperable network (`F3-24`).
  - **NPCI took over NFS from IDRBT on December 14, 2009** (when it had 37 members and \~50,000 ATMs) (`F3-25`).
  - Scale as on **30 Nov 2026**: **1,436 members** (120 Direct, 1,283 Sub members, 28 RRBs, 5 WLAOs) and **2.57 lakh ATMs** (`F3-26`). Customers can use any member bank's ATM—not just their home bank. (A contactless card taps at PoS without needing NFS, which is the ATM switch — `RBWM-0473`.)
  - **Cardless limits on NFS (high-trap pair):**
    - **UPI-ATM (ICCW — Interoperable Cardless Cash Withdrawal):** up to **₹10,000** per transaction (within existing UPI daily limits) (`F3-27`).
    - **UPI-ICD (Interoperable Cash Deposit):** **less than ₹50,000** per transaction (`F3-28`).

### Step 7 — Cloud Computing, IBCC & Digital Wealth Management

- **Link from Step 6:** Poornima asks how mid-sized banks avoid crushing hardware CapEx while still offering wealth tools to Davanagere's mill owners and doctors.
- **Depth:** **Asked occasionally** (`RBWM-0479` x3, `RBWM-1401` x1; digital wealth never asked standalone yet) — crisp table \+ 1-line cards.
- **Teaching points:**
  - **IBCC (Indian Banking Community Cloud):** unveiled by **IDRBT on August 2, 2013** as a *community cloud* (NOT a public cloud) for Indian banks; now operated by **IFTAS** (wholly acquired by RBI in March 2019\) (`F3-29`, `F3-30`, `F3-31`).
  - **NIST SP 800-145 Cloud Taxonomy:**
    - **3 Service Models:** **IaaS** (Infrastructure), **PaaS** (Platform), **SaaS** (Software) (`N13-11`, `N18-16`).
    - **4 Deployment Models:** **Public, Private, Community, Hybrid** (`N18-16`).
  - **Digital Wealth Management & Robo-Advisors:** combine portfolio tracking, goal-based planning, risk profiling, and automated rebalancing (`F3-32`), real-time valuation, consolidated tax reporting, and suitability checks (`F3-34`). **Robo-advisors** use algorithms and questionnaires for low-cost asset allocation, often in hybrid models alongside human advisors (`F3-33`).

## 3\. Confusions (Look-Alikes & 1-Line Tests)

1. **INFINET vs SFMS:** INFINET is the *road* (CUG private communication network using MPLS); SFMS is the *envelope/messaging standard* riding on that road for NEFT, RTGS, DvP, and CFMS.
2. **Who runs what today — IDRBT vs IFTAS vs NPCI:** IDRBT *created* all four (INFINET, SFMS, NFS, IBCC) and still runs research, CA, and `bank.in`; **IFTAS** (RBI subsidiary) runs INFINET, SFMS, IBCC; **NPCI** runs NFS.
3. **Saraf Committee (1994) vs Rangarajan Committee (1980s):** Saraf recommended **IDRBT**; Rangarajan kicked off bank **computerisation** (ALPM/TBA/CBS, covered in B17).
4. **Cloud Service Models vs Deployment Models:** Service \= *what you rent* (**IaaS, PaaS, SaaS**); Deployment \= *who shares the building* (**Public, Private, Community, Hybrid** — IBCC is Community).
5. **UPI-ATM Withdrawal (ICCW) vs UPI-ICD Cash Deposit:** Withdrawal \= **up to ₹10,000**; Deposit \= **less than ₹50,000**.

## 4\. Mind Map

- **Centre:** Retail Banking Tech (B15)
  - **Core & Channels** → CBS (centralised DB) \| DBU (24x7 hub) \| Virtual Banking (no branch) \| HSM (physical hardware)
  - **Processes** → O-U-D-S-R lifecycle \| STP (zero re-keying) \| BPR (redesign workflow) \| V-CIP (live \+ GPS \+ audit)
  - **Experience & Analytics** → Omni vs Multi-channel \| D-D-P-P 4 levels \| RFM (Recency/Freq/Value) \| Cross-sell & CLTV
  - **IDRBT Rails** → Hyderabad, Mar 1996, Saraf \| `bank.in` & CA \| INFINET (1999) \+ SFMS (2001) → IFTAS \| NFS (2004) → NPCI (2009)
  - **Cloud & Wealth** → IBCC (2013, community) \| IaaS/PaaS/SaaS \| 4 deployments \| Robo-advisors (hybrid)

## 5\. Sums

No numerical calculation questions appear in `B15_questions.csv`. (Only threshold/figure recall: ₹10,000 ICCW, \<₹50,000 ICD, 1996/1999/2001/2004/2009/2013/2015/2016/2019/2025 dates, 1,436 NFS members / 2.57 lakh ATMs.)

## 6\. Case (5-Mark Exam Style) & 5 Extra Questions

**Case (5 Marks — Different Bank & Town):** *Cauvery Gramin Bank in Mysuru* plans to upgrade its retail delivery. Its IT head proposes: (a) shifting all 140 branches from standalone ledgers to a centralised database, (b) hosting shared banking apps on a community cloud operated by an RBI-owned subsidiary, (c) letting customers start loan onboarding on mobile via Video-KYC (without storing an audit trail to save server space) and finish at a branch, and (d) enabling cardless cash withdrawals and deposits on its NFS-linked ATMs.

1. Which system replaces standalone branch ledgers with a centralised database? *(Ans: Core Banking Solution — CBS.)*
2. Name the Indian banking community cloud and its current operator. *(Ans: IBCC, operated by IFTAS, wholly acquired by RBI in March 2019.)*
3. Spot the regulatory violation in proposal (c). *(Ans: Under RBI Commercial Banks KYC Directions, 2025, V-CIP mandates a stored audit trail; omitting it violates KYC norms.)*
4. Starting onboarding on mobile and finishing seamlessly at a branch illustrates which experience model? *(Ans: Omni-channel experience.)*
5. State the per-transaction limits for NFS UPI-ATM cardless withdrawal and UPI-ICD cardless deposit. *(Ans: Up to ₹10,000 for UPI-ATM ICCW; less than ₹50,000 for UPI-ICD.)*

**5 Past-Exam Style Questions on Uncovered / High-Trap Points:**

1. Which body serves as the apex policy-making body of IDRBT, and in which city is IDRBT headquartered? *(Ans: Governing Council (GC); Hyderabad.)*
2. On April 22, 2025, RBI designated IDRBT as the exclusive domain registrar for which internet domain? *(Ans: `bank.in`.)*
3. Differentiate Predictive Analytics from Prescriptive Analytics in one line each. *(Ans: Predictive forecasts what will happen; Prescriptive recommends what action to take.)*
4. Why is scanning paper loan forms into PDFs NOT Business Process Re-engineering (BPR)? *(Ans: BPR redesigns the underlying workflow around digital capabilities rather than simply digitising legacy paper steps.)*
5. Under NIST SP 800-145, classify SaaS and Community Cloud into service vs deployment models. *(Ans: SaaS \= service model; Community Cloud \= deployment model.)*

## 7\. Homework (Bridging to B16)

Before tomorrow's class, ask yourself: *If a FinTech app sources personal loans for Bhadra Bank and offers to cover up to 10% of defaults in a pool account, which two RBI digital lending rules did that app just break?* (Chethan will face this exact pitch in B16's opening.)

## 8\. Coverage Table (Machine-Checked CSV)

```
lesson,step,fids,qids
B15,1,F3-1 F3-2 F3-3 N13-9,RBWM-0460 RBWM-0461 RBWM-1383 RBWM-1384 RBWM-1385 RBWM-1386 RBWM-1388
B15,2,F3-4 F3-5 F3-6 N13-10,RBWM-1389 RBWM-1391
B15,3,F3-7 F3-8 F3-9,
B15,4,F3-10 F3-11 F3-12 N13-11,RBWM-0467 RBWM-1392 RBWM-1393 RBWM-1394
B15,5,F3-13 F3-14 F3-15 F3-16 N18-15 F3-17 F3-18 F3-19 F3-20 F3-21 F3-22 F3-23,RBWM-0468 RBWM-0469 RBWM-0470 RBWM-1395 RBWM-0471 RBWM-1396 RBWM-1397 RBWM-0472 RBWM-1398
B15,6,F3-24 F3-25 F3-26 F3-27 F3-28,RBWM-0473 RBWM-0475 RBWM-0477 RBWM-1400
B15,7,F3-29 F3-30 F3-31 N18-16 F3-32 F3-33 F3-34,RBWM-0479 RBWM-1401
B15,CHECK,,RBWM-0456 RBWM-0457 RBWM-0458 RBWM-0459 RBWM-0462 RBWM-0463 RBWM-0464 RBWM-0465 RBWM-0466 RBWM-0474 RBWM-1387 RBWM-1390 RBWM-1399
```

**CHECK notes (why these 13 QIDs need a fact check or move):**

- `RBWM-0456`, `RBWM-0458` (Blockchain): `B15_facts.csv` has no blockchain facts (only IDRBT blockchain research appears in B17 `N13-13`); add blockchain DLT/immutability fact or move to B17.
- `RBWM-0457` (NFC in smart watches): relies on `F2-210, F2-212` (card/wearable payments, absent from `B15_facts.csv`).
- `RBWM-0459` (Data masking): relies on `F3-192` (absent from `B15_facts.csv`).
- `RBWM-0462`, `RBWM-0463` (Feasibility study / UAT implementation stages): rely on `F3-190, F3-191` (absent from `B15_facts.csv`).
- `RBWM-0464` (Customer feedback), `RBWM-0465` (Enterprise Data Warehouse — EDW), `RBWM-0466` (Customer lifecycle stages — acquisition/development/retention, not termination): rely on `F3-292, F3-294, F3-302, F3-196` (all absent from `B15_facts.csv`).
- `RBWM-0474` (NFS ATM interchange fee on cash withdrawal & balance enquiry): relies on `F3-237` (absent from `B15_facts.csv`).
- `RBWM-1387` (Digital marketing channels vs DDUs): `N13-9` defines DBUs, not DDUs or digital marketing channels.
- `RBWM-1390` (Predominantly horizontally organised retail banking process model): `B15_facts.csv` has no fact on horizontal vs vertical retail banking process models.
- `RBWM-1399` (SFMS modelled on SWIFT): SWIFT fact `N3-67` is absent from `B15_facts.csv` (also note `RBWM-1398` in Step 5 requires `[FACT?]` for SWIFT).

---

# Class B16 — FinTech, Digital Lending, Default Loss Guarantee, Account Aggregator, P2P & TReDS

## 1\. Goal & Opening

**Goal:** Master RBI's consolidated 2025 Digital Lending & DLG rules, the Account Aggregator (NBFC-AA) four-party architecture, NBFC-P2P exposure caps, FinTech vs TechFin models, and TReDS—without falling for 2025 consolidation or cap traps.

**Opening (Bhadra Bank, Davanagere Branch):** Tuesday morning, answering B15's homework: a Bengaluru Lending Service Provider (LSP) pitches Poornima and Chethan on a shiny digital personal-loan app for Davanagere's college lecturers. Their deck promises: *"Route disbursements through our nodal pool account for faster UX, let us auto-upgrade good borrowers' credit limits, and we'll give Bhadra Bank a 10% Default Loss Guarantee\!"* Chethan is impressed by the slick dashboard. Rahmath quietly draws red circles around three lines on the slide and tells Chethan: *"Every single promise they just made is illegal under RBI's November 2025 Commercial Banks Credit Facilities Directions. Let's read the rulebook before we sign anything."*

## 2\. Steps & Depth Tags

### Step 1 — FinTech vs TechFin & Business Models (B2C, B2B, Neobanks)

- **Link from opening:** Before checking the LSP's loan rules, Chethan classifies who these new players are.
- **Depth:** **Asked VERY often** (`RBWM-0480` x9, `RBWM-0487` x8) — slow with crisp brand sorting.
- **Teaching points:**
  - **FinTech** \= financial-services-first startups using technology (examples: **Paytm, Pine Labs, PolicyBazaar, Groww, Cred, Upstox**). **TechFin (BigTech)** \= large technology firms with existing digital platforms entering financial services (examples: **Google Pay, Amazon Pay**) (`N18-17`).
  - Three operating models (`N18-20`):
    - **B2C:** direct-to-consumer apps (payments, lending, wealth, insurance).
    - **B2B:** API/SaaS infrastructure, KYC, underwriting, and embedded finance sold to banks/businesses.
    - **Fintech banks / Neobanks:** digital-only interfaces that in India partner with licensed banks (they do NOT hold standalone universal bank licences).

### Step 2 — RBI Digital Lending Framework (2025 Consolidation): Fund Flow, KFS, Cooling-Off, Consent & Data

- **Link from Step 1:** Now Rahmath walks Chethan through the exact clauses that killed the LSP's pitch.
- **Depth:** **Asked often** (`RBWM-0488` x5, `RBWM-0482` x3, `RBWM-1403` x2, `RBWM-1402` x1, `RBWM-1404` x1, `RBWM-1475` x1) — slow, audit-checklist style (tested heavily in 1-2-3-4 statement questions\!).
- **Teaching points:**
  - **2025 Consolidation Trap (Old vs New):** Standalone Digital Lending Directions 2025 (Id=12848, which had repealed 2020/2022/2023 guidelines) and the KFS circular were withdrawn and consolidated into **Commercial Banks – Credit Facilities Directions, 2025 (Id=13156)** (effective **November 28, 2025**) and **Commercial Banks – Responsible Business Conduct Directions, 2025 (Id=13140, Para 348\)** — the core consumer rules live on unchanged (`F3-35`, `F3-39`).
  - **Definition:** Remote, automated lending using digital tech across acquisition, assessment, approval, disbursement, recovery, and customer service (`F3-36`). Applies to BNPL and all digital credit (`RBWM-1404`).
  - **Six Non-Negotiable Operational Rules (Memory hook: "U-A-K-D-C-G"):**
    1. **U**nbiased view: Multi-RE LSP must show all matching loan offers neutrally—no dark patterns (`F3-37`).
    2. **A**utomatic limit increase **banned**: requires borrower's explicit request evaluated and recorded by the RE (`F3-38`).
    3. **K**ey Fact Statement (**KFS**): mandatory before execution (`F3-39`).
    4. **D**irect fund flow: disbursement directly to borrower's bank account, repayment directly to RE's bank account—**no LSP pass-through/nodal pool account** (`F3-40`).
    5. **C**ooling-off period: explicit Board-fixed exit window of **not less than 1 day** (NOT a fixed 3 days by RBI) by paying principal \+ proportionate APR without penalty (`F3-41`).
    6. **G**rievance redressal: if rejected, unsatisfied, or unanswered within **30 days**, borrower can complain on **RBI's CMS portal** (`F3-42`).
  - **Data, Reporting & Accountability:**
    - Need-based, explicit-consent data collection; **no access** to phone files, media, contact lists, call logs, or telephony (one-time camera/mic/location only for onboarding/KYC) (`F3-43`).
    - **No biometric storage** unless allowed by statute; all data stored on **servers in India**; data processed abroad must be deleted and brought back within **24 hours** (`F3-44`).
    - **CIMS Portal:** REs report all deployed DLAs (own or LSP) on RBI's CIMS portal; RBI publishes the list **without verifying it** (listing ≠ RBI approval/registration) (`F3-45`).
    - **CIC Reporting:** **Regulated Entities (REs)**—NOT LSPs or DLAs—must report *all* digital lending to Credit Information Companies irrespective of nature or tenor (`N4-12`).

### Step 3 — Default Loss Guarantee (DLG) Rules: The 5% Cap & 120-Day Clock

- **Link from Step 2:** Now Chethan checks the LSP's third illegal promise—a 10% Default Loss Guarantee.
- **Depth:** **Asked often** (`RBWM-1405` x2, `RBWM-1407` x2) — slow with exact numbers and worked portfolio cap check.
- **Teaching points:**
  - **Permitted forms (only 3):** (1) Cash deposited with the RE, (2) Lien-marked FD with a Scheduled Commercial Bank, or (3) Bank Guarantee in favour of the RE (`F3-46`).
  - **Maximum cover cap:** **5% of the total amount disbursed** out of the specified loan portfolio (trap: NOT 5% of sanctioned limit\!) (`F3-47`).
  - **Invocation deadline:** RE must invoke DLG within a maximum overdue period of **120 days**, unless dues are made good earlier (`F3-48`).
  - **Monthly disclosure:** LSPs must disclose DLG portfolios monthly, within **7 working days** after month-end (`F3-49`).
  - **No reinstatement:** Once invoked, a DLG amount **cannot be reinstated**, even after subsequent loan recovery (`F3-50`).
  - **Banned products:** No DLG on **revolving credit facilities** through digital channels or **credit cards** (`F3-51`).

### Step 4 — Account Aggregator (NBFC-AA) Ecosystem

- **Link from Step 3:** Poornima asks: *"If DLAs can't scrape a borrower's phone, how do we verify a lecturer's salary and bank statements digitally?"* Rahmath introduces the Account Aggregator.
- **Depth:** **Asked VERY often** (`RBWM-0486` x12, `RBWM-0484` x4, `RBWM-0485` x1, `RBWM-1406` x1) — slow with 4-participant diagram and strict "cannot" list.
- **Teaching points:**
  - **Four Participants (`N18-19`):**
    1. **Customer** (gives explicit electronic consent),
    2. **Account Aggregator (NBFC-AA)** (RBI-regulated consent-based data-blind pipe),
    3. **FIP (Financial Information Provider)** (holds the data, e.g., customer's bank),
    4. **FIU (Financial Information User)** (receives the data, e.g., lending bank).
  - **Four Strict Prohibitions on NBFC-AA (Exam Goldmine):**
    1. **Cannot store/reside** customer financial information (`N4-13`).
    2. **FIP books prevail** over AA statement in any discrepancy (`N4-14`).
    3. **Cannot outsource** account aggregation to a third-party service provider, and **cannot access/store customer login credentials** (`N4-15`).
    4. **Strictly barred from ANY other business** (financial OR non-financial) other than account aggregation—except deploying investible surplus in non-trading instruments (`N13-12`).

### Step 5 — NBFC-P2P Lending Caps & TReDS (MSME Invoice Discounting)

- **Link from Step 4:** Beyond bank-LSP partnerships, two other RBI-regulated digital marketplaces show up on the exam: P2P for individuals and TReDS for MSMEs.
- **Depth:** **Asked regularly** (`RBWM-0489` x3, `RBWM-0483` x2, `RBWM-0481` x1) — tight figure card \+ without-recourse hook.
- **Teaching points:**
  - **NBFC-P2P Directions, 2025 — The 4 Limits (Memorise as "50L – 10L – 50K – 36M"):**
    - Lender aggregate exposure across all P2P platforms: **₹50,00,000** (consistent with net worth) (Para 26, `N4-16`).
    - Borrower aggregate loans across all P2P platforms: **₹10,00,000** (Para 27, `N4-17`).
    - Single lender to same borrower across all P2P platforms: **₹50,000** (Para 28, `N4-18`).
    - Maximum loan maturity: **36 months** (Para 29, `N4-18`).
  - **TReDS (Trade Receivables Discounting System):** MSME sellers discount corporate buyer invoices for working capital; transactions are strictly **"without recourse"** to the MSME seller—if the corporate buyer defaults, the financier cannot chase the MSME seller (`N4-19`).

## 3\. Confusions (Look-Alikes & 1-Line Tests)

2. **FinTech vs TechFin:** Started in finance (Paytm, Pine Labs, PolicyBazaar, Groww, Cred, Upstox) \= **FinTech**; started in BigTech (Google Pay, Amazon Pay) \= **TechFin**.
3. **FIP vs FIU in Account Aggregator:** **P**rovider \= holds/sends data (bank where account sits); **U**ser \= requests/uses data (lender evaluating a loan).
4. **DLG 5% of Disbursed vs Sanctioned:** RBI caps DLG at **5% of total amount disbursed** out of the specified portfolio—never sanctioned limit.
5. **P2P ₹50 Lakh vs ₹10 Lakh vs ₹50,000:** ₹50L \= **Lender** total; ₹10L \= **Borrower** total; ₹50,000 \= **1 lender → 1 borrower**; **36 months** (not 60\) \= max tenor.
6. **RBI CIMS DLA Directory vs RBI Approval:** Publishing a DLA on RBI's CIMS list is disclosure only—RBI does **not** verify or endorse the app.

## 4\. Mind Map

- **Centre:** FinTech & Digital Lending (B16)
  - **Models** → FinTech vs TechFin \| B2C / B2B / Neobanks (partner banks)
  - **Digital Lending (2025)** → Direct bank-to-bank \| KFS \+ ≥1-day cool-off \| 30-day CMS \| India data / 24h delete \| RE reports to CIC
  - **DLG** → ≤5% disbursed \| Cash / FD / BG only \| Invoke ≤120 days \| 7 working days report \| No reinstate / No cards
  - **Account Aggregator** → Customer-AA-FIP-FIU \| Zero storage \| FIP books prevail \| No outsourcing/creds \| No other business
  - **P2P & TReDS** → P2P: 50L / 10L / 50K / 36M \| TReDS: without recourse to MSME

## 5\. Sums (DLG Cap Check — Worked Twice)

**Problem:** A bank sanctions a digital personal-loan portfolio of ₹120 crore via an LSP, of which ₹80 crore is actually disbursed. Over 4 months, ₹3 crore of DLG is invoked on defaulted loans, and later ₹1 crore is recovered from those borrowers. What is (a) the maximum permissible DLG cover, and (b) the remaining available DLG cover after the ₹1 crore recovery?

- **Trap examiner plants:** Giving the ₹120 crore sanctioned limit as a distractor and implying the ₹1 crore recovery restores the DLG pool.
- **Method 1 (Direct %):**
  - Max DLG \= \$80 	imes 5 \\div 100 \= 	ext{₹}4	ext{ crore}\$ (based on disbursed ₹80 cr, NOT sanctioned ₹120 cr).
  - Remaining DLG \= \$4 \- 3 \= 	ext{₹}1	ext{ crore}\$ (recovery of ₹1 crore does **not** reinstate invoked DLG under `F3-50`).
- **Method 2 (Check via 1% unit):**
  - 1% of ₹80 crore \= ₹0.80 crore → \$0.80 	imes 5 \= 	ext{₹}4.00	ext{ crore}\$.
  - After ₹3.00 crore invocation: \$4.00 \- 3.00 \= 	ext{₹}1.00	ext{ crore}\$. Both methods match.

## 6\. Case (5-Mark Exam Style) & 5 Extra Questions

**Case (5 Marks — Different Bank & Town):** *Narmada Commercial Bank in Indore* partners with an LSP operating a Buy-Now-Pay-Later app. The LSP: (1) disburses loans from its own nodal account to speed up checkout, (2) offers a DLG equal to 5% of the ₹50 crore disbursed portfolio via a lien-marked FD with an SCB, (3) pulls borrowers' bank statements via an NBFC-AA whose statement differs from the customer's bank ledger, and (4) asks the NBFC-AA to cross-sell mutual funds on its consent screen.

1. Is routing disbursement through the LSP's nodal account permitted? *(Ans: No — funds must move directly between the RE's bank account and the borrower's bank account.)*
2. Is the DLG structure (5% of disbursed amount via lien-marked FD with an SCB) compliant, and within how many days of overdue must the bank invoke it? *(Ans: Yes, compliant; must be invoked within a maximum overdue period of 120 days.)*
3. In the discrepancy between the AA statement and the customer's bank ledger, which record prevails? *(Ans: The Financial Information Provider's (FIP) books prevail.)*
4. Can the NBFC-AA cross-sell mutual funds on its consent screen? *(Ans: No — NBFC-AA is strictly barred from undertaking any other financial or non-financial business.)*
5. Who must report these BNPL loans to Credit Information Companies (CICs)—the LSP or Narmada Commercial Bank? *(Ans: Narmada Commercial Bank, as the Regulated Entity (RE), regardless of nature or tenor.)*

**5 Past-Exam Style Questions on Uncovered / High-Trap Points:**

1. If a digital loan app processes borrower data on a server outside India, within how many hours must that data be deleted abroad and brought back to India? *(Ans: Within 24 hours.)*
2. Can an RE enter into a Default Loss Guarantee (DLG) arrangement for credit cards or digital revolving credit lines? *(Ans: No — strictly prohibited.)*
3. By when must an LSP disclose its DLG portfolios each month? *(Ans: No later than 7 working days following the end of that month.)*
4. Under RBI NBFC-P2P Directions, 2025, what is the maximum exposure a single lender can take to the same borrower across all P2P platforms, and what is the maximum loan maturity? *(Ans: ₹50,000; 36 months.)*
5. What does "without recourse" mean for an MSME seller discounting an invoice on TReDS? *(Ans: If the corporate buyer defaults on payment, the financier has no legal claim against the MSME seller.)*

## 7\. Homework (Bridging to B17)

Before our next class, think: *Bhadra Bank wants to add an AI chatbot to handle routine loan queries. If a customer thinks they are chatting with a human officer—or if a fraudster uses a deepfake video to pass Video-KYC—what rules and risks apply?* (We open B17 with Bhadra Bank's AI pilot.)

## 8\. Coverage Table (Machine-Checked CSV)

```
lesson,step,fids,qids
B16,1,N18-17 N18-20,RBWM-0480 RBWM-0487
B16,2,F3-35 F3-36 F3-37 F3-38 F3-39 F3-40 F3-41 F3-42 F3-43 F3-44 F3-45 N4-12,RBWM-0482 RBWM-0488 RBWM-1402 RBWM-1403 RBWM-1404 RBWM-1475
B16,3,F3-46 F3-47 F3-48 F3-49 F3-50 F3-51,RBWM-1405 RBWM-1407
B16,4,N4-13 N4-14 N4-15 N13-12 N18-19,RBWM-0484 RBWM-0485 RBWM-0486 RBWM-1406
B16,5,N4-16 N4-17 N4-18 N4-19,RBWM-0481 RBWM-0483
B16,CHECK,,RBWM-0489
```

**CHECK note:**

- `RBWM-0489` (Topic: TReDS — asks which Act authorises TReDS, i.e., PSS Act 2007, and CERSAI registration): relies on `F4-194, F4-195, F4-199`, which are absent from `B16_facts.csv` (only `N4-19` without-recourse rule is present in B16).
# JAIIB RBWM Class Plan — Pack B15 to B17 (Part 2 of 2: B17 & End-of-Pack Audit)

# Class B17 — Technology Evolution, India Stack & Artificial Intelligence in Retail Banking

## 1\. Goal & Opening

**Goal:** Trace how banking technology evolved from manual ledgers to India Stack and AI, distinguish AI from rule-based RPA, memorise NITI Aayog / RBI FREE-AI figures and governance rules, and evaluate AI benefits versus bias and deepfake risks.

**Opening (Bhadra Bank, Davanagere Branch):** Wednesday afternoon. Bhadra Bank's head office rolls out a pilot AI chat assistant and asks Davanagere branch to test it. Within an hour, Chethan watches two things happen: first, a Kannada-speaking farmer uses voice chat to check his KCC instalment status in 20 seconds; second, a customer gets frustrated because the bot won't let him reach a human officer and never told him he was talking to an AI. Poornima calls Chethan and Rahmath in: *"AI is exciting, Chethan, but under RBI's FREE-AI guidance, hiding that a bot is AI breaks consumer protection—and we haven't even talked about deepfakes hitting Video-KYC yet. Let's map the whole arc from old ledgers to FREE-AI."*

## 2\. Steps & Depth Tags

### Step 1 — Dimensions of Banking Tech, Modern Banking & Why Tech Changes Economics

- **Link from opening:** Before jumping into AI, Rahmath frames the three layers every banking technology sits on.
- **Depth:** **Asked occasionally** (`RBWM-1412` x2, `RBWM-1413` x2) — crisp conceptual framing.
- **Teaching points:**
  - **Three technical dimensions:** hardware/infrastructure, software/applications, and communication networks (`F3-52`).
  - **Three functional layers:** front-office (customer channels), middle-office (risk/analytics), back-office (core processing, reconciliation) (`F3-53`), wrapped in an overarching layer of governance, cybersecurity, and regulatory compliance (`F3-54`).
  - **Modern banking:** 24x7 self-service, real-time instant payments, paperless onboarding, personalised digital products (`F3-55`); competition now includes FinTechs, BigTechs, and non-bank payment providers via open APIs (`F3-56`); physical branches have shifted from routine cash counters to advisory and complex relationship hubs (`F3-57`).
  - **Economics & trust:** Banking is information-intensive (money, contracts, credit histories are data at scale) (`F3-58`). Tech lowers per-transaction cost, enables scale, cuts turnaround time, and widens reach (`F3-59`), yet banking still rests fundamentally on trust, risk management, and compliance (`F3-60`).
  - **Retail tech stack & benefits:** Front-end (mobile, web, ATMs, PoS, QR) \+ back-end (CBS, CRM, loan origination, fraud engines) (`F3-73`), Video-KYC and e-Sign cutting onboarding from days to minutes (`F3-74`), automated reconciliation and rule-based credit engines (`F3-75`). Benefits: for banks—lower cost/txn, more cross-selling, better risk monitoring, higher productivity (`F3-76`); for customers—24x7 convenience, faster turnaround, transparency, wider access (`F3-77`); digital records cut paper/errors and leave auditable trails (`F3-78`).

### Step 2 — Evolution of Banking Tech: Global Arc, Indian Milestones, Adoption Hurdles & TCO

- **Link from Step 1:** How did Indian branches move from bound ledger books to Video-KYC and AI?
- **Depth:** **Asked regularly** (`RBWM-1411` x4, `RBWM-1419` x2, `RBWM-1420` x1) — teach as a clear chronological story \+ TCO card.
- **Teaching points:**
  - **Global evolution:** manual ledgers → standalone computers → mainframes → ATMs (self-service cash outside branch hours) → electronic clearing → internet & mobile banking (customer-owned devices) → cloud, open APIs, big data → AI-driven platforms (`F3-61`, `F3-62`, `F3-63`).
  - **New era:** AI \+ cloud-native \+ open banking APIs \+ **embedded finance** (putting credit/payments/insurance directly inside non-financial apps and merchant checkouts) \+ **hyper-personalisation** (`F3-64`, `F3-65`, `F3-66`).
  - **Indian evolution story:**
    1. **1980s:** **Dr. C. Rangarajan Committee** reports → ALPMs → Total Branch Automation (TBA) → networked CBS (`F3-67`).
    2. **National rails:** MICR, IDRBT, INFINET, SFMS, RTGS, NEFT, CTS, and NPCI rails (NFS, IMPS, UPI) (`F3-68`).
    3. **Digital Public Infrastructure (India Stack):** Aadhaar, e-KYC, e-Sign, DigiLocker, Account Aggregator, UPI (`F3-69`).
  - **Indian adoption spectrum & hurdles:** Large PSBs/private banks lead in AI/cloud/APIs, smaller UCBs/RRBs adopt gradually (`F3-97`); PSBs leverage branch \+ Jan Dhan scale while new private banks/SFBs run agile digital-first journeys (`F3-98`); RBI IT governance/cyber/outsourcing rules set baseline standards (`F3-99`). Hurdles: legacy cores, high CapEx, talent gaps, cyber threats (`F3-70`), digital literacy/multilingual/rural connectivity gaps (`F3-71`), staff change management, vendor dependency, and data-localisation compliance (`F3-72`).
  - **Three quick exam terms (`N13-13`):**
    - **SWAYAM:** SBI's barcode-based self-service passbook printing kiosk.
    - **Total Cost of Ownership (TCO):** full lifecycle cost (acquisition \+ maintenance \+ integration \+ training \+ operations), NOT just upfront software licence fees.
    - **IDRBT:** conducts blockchain and emerging-technology research for Indian banking.

### Step 3 — Artificial Intelligence Foundations: Subfields, AI vs RPA & History (1955–2020s)

- **Link from Step 2:** Chethan, as a physics graduate, asks: *"Is every automated bank script 'AI'?"* Rahmath draws the boundary cleanly.
- **Depth:** **Asked VERY often** (`RBWM-0496` x34\!\!, `RBWM-0494` x7, `RBWM-0493` x6, `RBWM-1415` x2, `RBWM-0495` x2, `RBWM-0490` x1, `RBWM-1414` x1, `RBWM-1416` x1, `RBWM-1417` x1) — slow, high-retention focus on John McCarthy (1955/1956), AI ⊃ ML ⊃ DL ⊃ GenAI, and AI vs RPA.
- **Teaching points:**
  - **AI definition:** Machine-based systems performing human-like cognitive tasks—learning, reasoning, perception, language understanding (`F3-79`).
  - **Nested circles (memory hook: "AI \> ML \> DL \> GenAI"):** Core subfields \= **Machine Learning** (learns patterns from data), **Deep Learning** (multi-layer neural networks), **NLP**, and **Computer Vision** (`F3-80`). Not all AI is ML (symbolic/rule-based expert systems are non-ML AI). **Narrow AI** performs specific trained tasks (chatbots, fraud scoring), unlike hypothetical **AGI** (`F3-81`).
  - **AI vs Traditional Automation / RPA (high-trap comparison):**
    - **RPA / traditional automation:** fixed, pre-programmed deterministic rules on structured repetitive tasks (data entry, reconciliation); does **not** learn (`F3-82`, `F3-84`).
    - **AI:** adapts/improves from data, handles **unstructured** inputs (text, voice, images), produces **probabilistic** predictions; excels at pattern recognition, anomaly detection, NLP (`F3-83`, `F3-84`).
  - **History timeline (34-times exam favourite\!):**
    - **1950s:** Turing Test \+ **John McCarthy** (Dartmouth College, with Minsky, Rochester, Shannon) authored the **1955** Dartmouth proposal coining **"Artificial Intelligence"** for a 2-month, 10-man study in **summer 1956** (`F3-85`, `N4-21`). *(Trap: Alan Turing did NOT coin the term—John McCarthy did\!)*
    - **1980s → 1990s–2000s:** Symbolic AI / expert systems → funding slumps (**AI winters**) → statistical Machine Learning resurgence (`F3-85`, `F3-86`).
    - **2010s → 2020s:** Big data \+ GPUs \+ Deep Learning (2010s) → **Transformer-based Generative AI** (2020s) creating text, images, audio, video (`F3-87`).

### Step 4 — India's AI Policy & RBI's FREE-AI Framework (Exact Numbers\!)

- **Link from Step 3:** Poornima pulls out RBI's rulebook: *"Before we expand our chatbot pilot, memorise India's national AI mission and RBI's FREE-AI numbers."*
- **Depth:** **Asked inside topic questions & prime 2027 figure-trap zone** — slow, drill every number cleanly.
- **Teaching points:**
  - **NITI Aayog & IndiaAI:**
    - **NSAI** (National Strategy for Artificial Intelligence) released **June 2018**, theme **"AI for All"** (`F3-89`).
    - Estimated economic addition: **USD 957 billion** (**15% of current GVA**) to India's economy by **2035** (`F3-88`).
    - **5 priority sectors:** health, education, agriculture, smart cities, mobility (`F3-91`).
    - **IndiaAI Mission:** backed by **₹10,372 crore** in the **2024 Union Budget** (`F3-90`).
  - **RBI's FREE-AI Committee Framework (Memorise "7 – 26 – 6 – 5,000 – 1,000 – Half-Yearly"):**
    - Guided by **7 Sutras** (foundational principles for AI development, deployment, governance) (`F3-92`, `F3-93`).
    - Proposed **26 actionable recommendations** under **6 strategic pillars** (`F3-92`).
    - Suggested indicative **₹5,000 crore** initial corpus for shared AI data & compute infrastructure (`F3-94`) \+ **₹1,000 crore per annum** for the next **5 years** (`F3-95`).
    - **Internal AI Inventory:** REs must maintain a comprehensive inventory (models, use cases, dependencies, risks, grievances) updated **at least half-yearly** (`F3-96`).
    - **Consumer protection:** Customers must be **explicitly informed** whenever interacting with AI and given the option to **switch to a human representative** (`F3-112`).

### Step 5 — Why Banks Use AI, Real-World Retail Applications & RBI Survey Numbers

- **Link from Step 4:** Now Chethan connects the Davanagere Kannada voice-bot to the bigger retail banking picture.
- **Depth:** **Asked regularly** (`RBWM-1421` x1, plus inside `RBWM-0493`/`0495`) — concise bullet synthesis \+ survey figures.
- **Teaching points:**
  - **Drivers:** massive structured/unstructured data volumes (`F3-100`), rising fraud sophistication, FinTech competition, demand for instant personalisation (`F3-101`), cost reduction, proactive risk/compliance, and reaching thin-file segments (`F3-102`).
  - **Core Banking Uses:** real-time fraud/AML anomaly detection, alternate credit scoring, 24x7 conversational chatbots (`F3-103`, `F3-106`), back-office document extraction/summarisation/compliance screening (`F3-104`), and predictive early-warning signals for stressed loans \+ dynamic risk pricing (`F3-105`).
  - **Retail & Inclusion Impact:** alternate credit scoring for thin-file/new-to-credit borrowers via utility bills, mobile usage, GST filings, e-commerce data (`F3-107`); regional-language **voice-enabled banking** for illiterate/semi-literate users (`F3-108`); hyper-personalised cross-sell/upsell & faster approvals (`F3-117`), real-time monitoring & early delinquency prediction (`F3-118`), and viable small-ticket retail lending (`F3-119`).
  - **RBI Survey Benchmarks:**
    - **RBI DoS survey (612 entities):** only **20.80% (127)** using/developing AI (`F3-109`). Across **583 AI apps**, top uses: **customer support (15.60%)**, **credit underwriting (13.70%)**, **sales & marketing (11.80%)**, **cybersecurity (10.60%)** (`F3-110`).
    - **RBI FTD survey (76 entities):** **67%** exploring at least one **Generative AI** use case (mostly experimental internal chatbots/support) (`F3-111`).

### Step 6 — AI Barriers, Algorithmic Bias, Cyber Threats & Ethical Risks

- **Link from Step 5:** Poornima closes the review by asking what can go wrong if Bhadra Bank rushes AI without guardrails.
- **Depth:** **Asked inside AI/GenAI topic questions** (`RBWM-0494`, `RBWM-0495`) — high-value 4-point risk checklist.
- **Teaching points:**
  - **Adoption barriers:** AI talent gap, high implementation costs, lack of high-quality training data, insufficient compute power, and legal uncertainty (`F3-113`).
  - **Model risks:** **algorithmic bias** and the **black box problem** (hard to explain decisions or audit outputs) (`F3-114`).
  - **New AI cyber threats:** **data poisoning**, **adversarial inputs**, **prompt injection**, automated phishing, and **deepfake audio/video frauds compromising Video-KYC** (`F3-115`).
  - **NITI Aayog ethical risks:** lack of explainability, inherent bias, exclusion from essential services, accountability gaps, privacy risks, and job impact (`F3-116`).

## 3\. Confusions (Look-Alikes & 1-Line Tests)

1. **John McCarthy vs Alan Turing:** Turing proposed the Turing Test; **John McCarthy** coined the term **"Artificial Intelligence"** (1955 Dartmouth proposal for summer 1956 study).
2. **AI vs Machine Learning vs Generative AI:** AI is the big umbrella; ML is a data-learning subset (not all AI is ML); Generative AI is a Deep Learning subset that creates new content.
3. **RPA vs AI:** **RPA** follows fixed deterministic rules on structured tasks without learning; **AI** learns from data, handles unstructured inputs, and makes probabilistic predictions.
4. **IndiaAI Budget vs FREE-AI Corpus:** **IndiaAI Mission** \= **₹10,372 crore** (2024 Union Budget); **RBI FREE-AI** \= **₹5,000 crore** initial corpus \+ **₹1,000 crore/year for 5 years**.
5. **TCO vs Software Licence Cost:** **TCO** includes full lifecycle costs (acquisition, maintenance, integration, training, operations)—never just the upfront licence fee.

## 4\. Mind Map

- **Centre:** Tech Evolution & AI (B17)
  - **Dimensions & Stack** → HW / SW / Network \| Front / Mid / Back-office \| India Stack (Aadhaar, UPI, AA) \| SWAYAM & TCO
  - **AI Basics & History** → AI \> ML \> DL \> GenAI \| Narrow AI vs AGI \| RPA (rules) vs AI (learns) \| John McCarthy (1955/56)
  - **Policy & FREE-AI** → NSAI (Jun 2018, AI for All) \| IndiaAI ₹10,372 cr \| 7 Sutras, 26 recs, 6 pillars \| Half-yearly inventory
  - **Uses & Surveys** → Chatbots, fraud, thin-file \| Voice regional banking \| DoS: 20.80% (127/612) \| FTD: 67% GenAI
  - **Risks** → Bias & black box \| Data poisoning & prompt injection \| Deepfake Video-KYC \| Human handoff rule

## 5\. Sums

No calculation sums appear in `B17_questions.csv`. (Key recall figures: 1955/1956 McCarthy, Jun 2018 NSAI, USD 957B / 15% GVA by 2035, ₹10,372 cr IndiaAI, 7 Sutras / 26 recs / 6 pillars / ₹5,000 cr \+ ₹1,000 cr×5 yrs, half-yearly inventory, 20.80% DoS / 67% FTD GenAI.)

## 6\. Case (5-Mark Exam Style) & 5 Extra Questions

**Case (5 Marks — Different Bank & Town):** *Godavari Urban Bank in Nashik* deploys a new Generative AI chatbot on its mobile app and a rule-based RPA bot in its back office to reconcile daily NEFT entries. The chatbot does not tell customers it is an AI and has no option to transfer to a human agent. Meanwhile, fraudsters attempt to open accounts using synthetic video streams during Video-KYC.

1. Why is the NEFT reconciliation bot classified as RPA rather than AI? *(Ans: It executes fixed, pre-programmed deterministic rules on structured repetitive tasks without learning from data.)*
2. Identify two FREE-AI consumer protection breaches in the bank's chatbot rollout. *(Ans: Customers are not explicitly informed they are interacting with AI, and they cannot switch to a human representative.)*
3. How often must Godavari Urban Bank update its internal AI inventory under RBI's FREE-AI guidance? *(Ans: At least half-yearly.)*
4. Name the specific AI-enabled cyber threat targeting the bank's Video-KYC process. *(Ans: Deepfake audio/video fraud.)*
5. Which RBI survey benchmark shows how widely Indian entities are exploring Generative AI? *(Ans: RBI FTD survey of 76 entities — 67% exploring at least one Generative AI use case.)*

**5 Past-Exam Style Questions on Uncovered / High-Trap Points:**

1. Which committee initiated India's banking computerisation in the 1980s (ALPMs → TBA → CBS)? *(Ans: Dr. C. Rangarajan Committee.)*
2. List the five priority focus sectors identified in NITI Aayog's National Strategy for Artificial Intelligence (NSAI, June 2018). *(Ans: Health, education, agriculture, smart cities, and mobility.)*
3. What is the indicative shared AI data/compute corpus proposed by RBI's FREE-AI Committee, and what annual addition did it suggest? *(Ans: ₹5,000 crore initial corpus \+ ₹1,000 crore per annum for the next 5 years.)*
4. In the RBI DoS survey of 612 entities, what percentage were using or developing AI, and what was the \#1 use case share? *(Ans: 20.80% (127 entities); customer support at 15.60%.)*
5. Give two examples of non-traditional data AI uses to score thin-file/new-to-credit borrowers. *(Ans: Utility bill payments, mobile usage, GST filings, or e-commerce behaviour.)*

## 7\. Homework (Bridging to Module C)

Before starting Module C, ask yourself: *Now that we know how retail products and digital channels work, how does a bank actually market those products, measure customer satisfaction, and build a branch-level marketing plan?*

## 8\. Coverage Table (Machine-Checked CSV)

```
lesson,step,fids,qids
B17,1,F3-52 F3-53 F3-54 F3-55 F3-56 F3-57 F3-58 F3-59 F3-60 F3-73 F3-74 F3-75 F3-76 F3-77 F3-78,RBWM-1412 RBWM-1413
B17,2,F3-61 F3-62 F3-63 F3-64 F3-65 F3-66 F3-67 F3-68 F3-69 F3-70 F3-71 F3-72 F3-97 F3-98 F3-99 N13-13,RBWM-1411 RBWM-1419 RBWM-1420
B17,3,F3-79 F3-80 F3-81 F3-82 F3-83 F3-84 F3-85 F3-86 F3-87 N4-21,RBWM-0490 RBWM-0493 RBWM-0494 RBWM-0495 RBWM-0496 RBWM-1414 RBWM-1415 RBWM-1416 RBWM-1417
B17,4,F3-88 F3-89 F3-90 F3-91 F3-92 F3-93 F3-94 F3-95 F3-96 F3-112,
B17,5,F3-100 F3-101 F3-102 F3-103 F3-104 F3-105 F3-106 F3-107 F3-108 F3-109 F3-110 F3-111 F3-117 F3-118 F3-119,RBWM-1421
B17,6,F3-113 F3-114 F3-115 F3-116,
B17,CHECK,N4-20,RBWM-0491 RBWM-0492 RBWM-1410 RBWM-1418
```

**CHECK notes (why 1 FID and 4 QIDs need a fact check):**

- `N4-20`, `RBWM-0492`, `RBWM-1418` (SBI's SIA, HDFC's EVA, ICICI's iPal): `N4-20` is flagged `check=drop, today=NOTFOUND` in `B17_facts.csv` (and EVA/iPal only appear in its trap column); verify whether to keep or drop before recording.
- `RBWM-0491` (`SWWS` and `HWWS`): garbled exam recall; not standard AI acronyms (likely Weak/Narrow vs Strong/General AI).
- `RBWM-1410` (First technology introduced — Credit Card in 1950s / India 1980): `F3-61` does not mention Credit Cards or 1950s/1980; needs `N3-31, N13-4` imported if taught here.

---

# End-of-Pack Audit (B15–B17)

1. **Dependencies & Order:**
   - **B15 → B16 → B17** works cleanly in sequence: B15 builds CBS, V-CIP, analytics, and IDRBT/NPCI rails; B16 layers FinTech, Digital Lending/DLG, Account Aggregator, P2P, and TReDS onto those rails; B17 zooms out to tech evolution, India Stack, and AI/FREE-AI (referencing Video-KYC from B15 and Account Aggregator from B16).
   - **No circular dependencies.** One light forward pointer: `RBWM-0456` / `RBWM-0458` (Blockchain in B15) and `RBWM-1420` (IDRBT blockchain research in B17) split blockchain across B15 and B17—consolidating a 2-line blockchain fact card into B17 (and moving `RBWM-0456`/`0458` to B17) is cleaner than teaching blockchain twice.
2. **Class Balance (Too Full vs Too Thin):**
   - **B15 (39 facts, 41 questions):** Slightly dense because 13 questions cite facts outside `B15_facts.csv` (blockchain, NFC, data masking, feasibility/UAT, EDW/lifecycle, SWIFT, NFS interchange). Once those `CHECK` items are resolved or moved, B15 is a well-paced 7-step class.
   - **B16 (29 facts, 17 questions):** Ideal density—tight, high-yield regulatory class with 100% factual backing (only `RBWM-0489` TReDS Act/CERSAI needs `F4-194/195/199` added).
   - **B17 (71 facts, 19 questions):** Fact-heavy on paper (`71` rows), but \~40 rows are light conceptual definitions (`B9.1`–`B9.9`, `B9.16`–`B9.21`) that group naturally into 6 brisk steps while giving slow exam depth to John McCarthy (x34), AI vs RPA, NITI Aayog, and RBI FREE-AI.