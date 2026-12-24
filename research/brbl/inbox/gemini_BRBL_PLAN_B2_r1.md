# BRBL_PLAN_B2 r1 (Part 1 of 1): Class Plans for CAIIB BRBL — B04, B05, B06

## Input Files Verified (Row Counts & Last IDs)
All six input CSV packs in `CAIIB/_gemini/handoff/BRBL_PLAN_B2/` were verified to their final row and match the pack specification exactly:
- `B04_facts.csv`: **21 rows**, last id `B1.12f5`
- `B04_questions.csv`: **5 rows**, last id `B1.12-4`
- `B05_facts.csv`: **24 rows**, last id `B1.13f24`
- `B05_questions.csv`: **0 rows**, last id `NONE` (header only)
- `B06_facts.csv`: **21 rows**, last id `B2.1f21`
- `B06_questions.csv`: **19 rows**, last id `B2.2-29`

---

## Class B04 — Who is the customer really? Identity and its records (`B1.11`, `B1.12`)

### 1. Goal & Opening
- **Goal:** Identify who truly controls any customer account, apply the right KYC/onboarding limits and updation clocks, and preserve identity records for the full statutory period after closure.
- **Opening:** At Kumaradhara Bank's Malpe harbour branch, Nikhil is smiling at the counter. Three people have walked in together: Jacinta D'Souza wants to add her new fish-export partnership firm's account; an ice-factory worker without an OVD asks for a basic cash account; and a local fishermen's welfare society wants an account for boat-repair grants. Nikhil starts handing out standard forms when Leelavathi puts a hand on the pile and asks: *"Before you take a single rupee, Nikhil, who is the human being behind each of these accounts—and what happens five years after the account closes?"*

### 2. Steps & 3. Depth
1. **Step 1 — When does identity verification trigger, and when does it reach CKYCR?** *(Depth: Never asked directly in pack, core syllabus gate — one crisp 2-line rule + card)*
   - *Link:* Before opening any of the three files on the counter, Nikhil must know which acts trigger Client Due Diligence (CDD) and how fast the record must reach CKYCR.
   - *Content:* CDD triggers at three points: (a) start of any account-based relationship, (b) any international money transfer, or (c) any occasional transaction of ₹50,000 or more (single or linked transactions totalling ₹50,000+) (`B1.11f1`). Once an account-based relationship starts, upload KYC records to CKYCR within **10 days** (contrast card: **7 days** for subsequent KYC updates under Rule 9(1D)) (`B1.11f2`).

2. **Step 2 — Peeling back the entity: Beneficial Owners & NPOs** *(Depth: Asked once in pack [`B1.11-1`] + high 2023 amendment trap — teach slowly with Jacinta's firm & society example)*
   - *Link:* Nikhil knows he must do CDD on Jacinta's firm and the welfare society; now he must find the real natural person behind each legal shell.
   - *Content:* Under PMLA s. 2(1)(fa), a **beneficial owner** is always a **natural individual** who ultimately owns or controls the client or on whose behalf a transaction runs (`B1.11f16`). Teach the 4 Rule 9 thresholds as a single ladder with the 2023 cuts in red:
     - **Company:** natural person with **>10%** shares/capital/profits or control (cut from >25% on 7 Mar 2023) (`B1.11f3`).
     - **Partnership firm:** natural person with **>10%** capital/profits or control (cut from >15% on 4 Sep 2023) (`B1.11f4`).
     - **Unincorporated association / BOI:** still **>15%** property/capital/profits (`B1.11f5`).
     - **Trust:** author, trustee, protector, and any beneficiary with **10% or more** interest (cut from 15% in Mar 2023; note "10% or more", not strictly ">10%") (`B1.11f6`).
     - *Memory hook (ordered 10 / 10 / 10+ / 15):* **"Co-Part-Trust dropped to Ten (Trust takes Ten-Exact); Unincorporated stayed Fifteen."**
     - For the fishermen's welfare society (an **NPO**), the bank must register its details on the **NITI Aayog DARPAN Portal** and keep those records for **5 years** (`B1.11f8`).

3. **Step 3 — Onboarding without a full regular OVD: Small Account, Deemed OVD, OTP e-KYC & V-CIP** *(Depth: Never asked directly in pack, high exam-card numbers — one clear side-by-side comparison card)*
   - *Link:* Entity owners are clear; now Nikhil turns to the ice-factory worker who has no regular OVD and to a harbour supplier asking to open remotely.
   - *Content:* Compare the four onboarding routes side by side:
     - **Small Account** (`B1.11f7`): max **₹1 lakh** aggregate credits/FY, **₹10,000** monthly withdrawals/transfers, **₹50,000** balance at any point; valid 12 months + 12 months extension on proof of OVD application.
     - **Deemed OVD (utility bill)** (`B1.11f10`): electricity, telephone, post-paid mobile, piped gas, or water bill **≤2 months old**; customer must submit an updated regular OVD within **3 months**.
     - **Aadhaar OTP e-KYC (non-face-to-face)** (`B1.11f11`): double the Small Account deposit/credit ceilings — max **₹1 lakh** aggregate deposit balance, **₹2 lakh** annual credits, **₹60,000** term loans/year; full CDD or V-CIP mandatory within **1 year**.
     - **V-CIP (Video-based CIP)** (`B1.11f12`): Aadhaar offline XML/QR code must be **≤3 working days old**; data stored in **India**; blinking/smiling is NOT mandatory for liveness; concurrent audit required before go-live.

4. **Step 4 — Special onboarding: Foreign student NRO account** *(Depth: Never asked in pack — one clear line + card)*
   - *Link:* While reviewing onboarding caps, Leelavathi flags one special visitor account that occasionally reaches coastal university towns near Udupi.
   - *Content:* A foreign student opening an NRO account must submit a local address declaration within **30 days**; until verified, foreign remittances are capped at **USD 1,000** and monthly withdrawals at **₹50,000**; Pakistani nationals need **prior RBI approval** (`B1.11f15`).

5. **Step 5 — Keeping KYC alive: Client updates, Periodic KYC & the 3+3 Notice Rule** *(Depth: Never asked in pack, fresh 2025 RBI Directions effective 1 Jan 2026 — one clear line + timeline card)*
   - *Link:* Opening the account is day one; Nikhil asks how long a verified KYC stays valid once the customer starts transacting.
   - *Content:* If a client's KYC document changes, the client must submit the updated document within **30 days** (`B1.11f9`). Periodic KYC updation cycles: **2 years** (high risk), **8 years** (medium risk), **10 years** (low risk) — for low-risk individuals, transactions continue and KYC must be updated within 1 year of falling due (`B1.11f13`). Under the **RBI Commercial Banks KYC Directions, 2025 (effective 1 Jan 2026)**, banks must send at least **3 advance intimations (at least 1 letter)** before due date and **3 reminders (at least 1 letter)** after due date (`B1.11f14`).

6. **Step 6 — CKYCR reliance liability & missing existing-client records** *(Depth: Never asked in pack, fresh Dec 2025 amendment — two crisp lines)*
   - *Link:* Nikhil asks if he must re-verify a customer whose KYC he just downloaded from CKYCR, and what to do if an old account has missing KYC papers.
   - *Content:* Under the **29 Dec 2025 RBI Amendment**, the reporting entity that **last uploaded or updated** the record in CKYCR bears verification responsibility; the downloading bank need **not** re-verify (`B1.12f2`). If a bank lacks identity records of an existing client, it must obtain them within the regulator-specified period or **close the account after giving due notice** (`B1.12f4`).

7. **Step 7 — Preserving identity records: The 5-year post-closure rule and its full scope** *(Depth: Asked often — 4 recalls across 2023–2025 [`B1.12-1`, `B1.12-2`, `B1.12-3`, `B1.12-4`] — teach slowly with timeline contrast & old-law red box)*
   - *Link:* Yusuf from head office arrives to audit closed accounts and asks Nikhil whether uploading to CKYCR lets the branch shred old files.
   - *Content:* Uploading to CKYCR does **NOT** exempt the bank from retaining identity records (`B1.12f3`). Under **PMLA s. 12(4) / Rule 10**, client identity records must be preserved for **5 years after the business relationship ends or account closes, whichever is later** (`B1.12f1`) — contrast with transaction/EDD records under s. 12(3) (**5 years from the transaction date**), and call out the stale **old pre-2013 "10 years"** trap (`B1.12f1`, `B1.12f5`). Under **Rule 10 Explanation**, "records of the identity of clients" includes not just OVD copies, but **updated identification data, account files, business correspondence, and results of any analysis under Rules 3 and 9** (`B1.12f5`).

### 4. Confusions (Side-by-Side Counter Pairs)
1. **Company / Partnership BO (>10%) vs. Unincorporated Association BO (>15%) vs. Trust BO (10% or more):** *Test:* Company & Partnership need strictly **more than 10%**; Trust catches **10% or more** (exactly 10% counts!); only Unincorporated Association/BOI stayed at **more than 15%**.
2. **Small Account vs. Aadhaar OTP e-KYC Account:** *Test:* OTP e-KYC is **double** the Small Account deposit/credit limits (**₹1L balance / ₹2L annual credits** vs. **₹50k balance / ₹1L annual credits**), plus OTP e-KYC allows up to ₹60,000 term loans/year and requires full CDD/V-CIP within 1 year.
3. **CKYCR initial upload (10 days) vs. CKYCR update (7 days) vs. Client KYC-change submission (30 days):** *Test:* Customer gets **30 days** to tell the bank; bank gets **10 days** for a brand-new account upload and **7 days** for a later update.
4. **Transaction record retention (s. 12(3)) vs. Client identity record retention (s. 12(4)):** *Test:* Both are **5 years** (old 10-year rule is gone), but transaction records count from the **transaction date**, while identity records count from **closure / end of relationship, whichever is later**.
5. **Deemed OVD utility-bill clocks (2 months vs. 3 months):** *Test:* **2 months** is how old the bill may be when handed in; **3 months** is how long the customer gets to bring a regular OVD.

### 5. Mind Map
- **Centre:** `Customer Identity & Records`
  - **Branch 1 — CDD & CKYCR**
    - `Account, forex, ₹50k+`
    - `Upload CKYCR 10 days`
    - `Updates CKYCR 7 days`
    - `Last uploader verifies`
  - **Branch 2 — Beneficial Owner**
    - `Always natural individual`
    - `Company, firm: >10%`
    - `Trust: 10% or more`
    - `Unincorporated BOI: >15%`
    - `NPO on DARPAN 5yr`
  - **Branch 3 — Onboarding Caps**
    - `Small: ₹50k/₹1L/₹10k`
    - `OTP eKYC: ₹1L/₹2L/₹60k`
    - `Bill ≤2m, OVD 3m`
    - `V-CIP XML ≤3 days`
    - `Foreign NRO: \$1k, ₹50k`
  - **Branch 4 — Updation Clocks**
    - `Client change: 30 days`
    - `Risk: 2/8/10 years`
    - `3 advance, 3 reminders`
    - `Missing KYC: due notice`
  - **Branch 5 — 5-Year Retention**
    - `5 yr after closure`
    - `Not 10 yr (old)`
    - `Keep despite CKYCR upload`
    - `Files, letters, CDD analysis`

### 6. Sums (Basic Calculator: `+ − × ÷ % √`)
- **Sum 1 — Beneficial Owner & Shareholding Gate:**
  - *Problem:* A private company has 4,00,000 paid-up equity shares. Partner A holds 40,000 shares, Partner B holds 44,000 shares, and a Trust holds 40,000 shares where Beneficiary C holds exactly 10% interest in the Trust. Who is a Beneficial Owner of the company under Rule 9?
  - *Work 1:* A's % = `40000 ÷ 400000 × 100 = 10%` (NOT >10%, so not BO by shareholding alone). B's % = `44000 ÷ 400000 × 100 = 11%` (>10%, **BO**). For the Trust itself (if the Trust were the client), C's 10% meets "10% or more" (**BO of the Trust**).
  - *Check 2:* `10% × 400000 = 40000` (exact boundary, needs >40,000 for company); `11% × 400000 = 44000 > 40000` → confirmed B is BO of the company.
- **Sum 2 — Aadhaar OTP e-KYC vs. Small Account Headroom:**
  - *Problem:* An account opened via Aadhaar OTP e-KYC has a current balance of ₹72,000 and cumulative FY credits of ₹1,65,000. The customer wants to deposit ₹40,000 in cash. By how much does this single deposit breach both the balance ceiling and the annual credit ceiling?
  - *Work 1:* New balance = `72000 + 40000 = 112000`; breach of ₹1,00,000 balance cap = `112000 − 100000 = ₹12,000`. New annual credits = `165000 + 40000 = 205000`; breach of ₹2,00,000 credit cap = `205000 − 200000 = ₹5,000`.
  - *Check 2:* Remaining balance room = `100000 − 72000 = ₹28,000`; `40000 − 28000 = ₹12,000` breach. Remaining credit room = `200000 − 165000 = ₹35,000`; `40000 − 35000 = ₹5,000` breach. Confirmed!

### 7. Case (5-Mark) & 5 Past-Exam Style Questions
**5-Mark Case (Fresh entities — Berhampur, Odisha):**
Subhashis Panda, Branch Manager at **Koraput Commercial Bank** (Berhampur), handles four files on 10 March 2026:
1. **Odisha Coastal Cold-Chain Pvt. Ltd.** applies for a current account. Ananya Mohanty owns 12% equity, Bikram Swain owns 10% equity (no other control), and the remaining 78% is dispersed among 20 minor investors.
2. **Utkal Fishermen Welfare Trust** (an NPO) applies for a grant account; one beneficiary holds a 10% interest in the trust.
3. A walk-in customer (no account) asks to remit ₹30,000 and ₹25,000 in two linked cash transfers on the same day.
4. A closed current account of a former trader was shut on 15 January 2026, and its KYC had already been uploaded to CKYCR in 2021.

- **Q1.** Who must be identified as a Beneficial Owner in Odisha Coastal Cold-Chain Pvt. Ltd.?
  - *Answer:* **Ananya Mohanty only** (12% > 10% under amended Rule 9); Bikram Swain holds exactly 10% (company rule requires strictly *more than 10%*).
- **Q2.** What two special obligations apply to Utkal Fishermen Welfare Trust?
  - *Answer:* (a) Identify the 10% beneficiary as a Beneficial Owner (trust rule is **10% or more**), and (b) register the NPO's details on the **NITI Aayog DARPAN Portal** and maintain records for **5 years**.
- **Q3.** Is Client Due Diligence required for the walk-in customer's two transfers?
  - *Answer:* **Yes.** Linked occasional transactions totalling ₹55,000 (`₹30,000 + ₹25,000`) meet the **₹50,000 or more** CDD threshold.
- **Q4.** Since the closed trader's KYC was uploaded to CKYCR in 2021, can the branch destroy the account file and business correspondence in 2027?
  - *Answer:* **No.** CKYCR upload does not exempt retention; identity records—including account files, business correspondence, and CDD/STR analysis—must be retained for **5 years after closure** (until at least **15 January 2031**).

**5 Past-Exam Style Questions (on untouched points):**
1. *(4-statement MCQ)* Which statements about KYC onboarding and updation are correct?
   1. A utility bill submitted as a deemed OVD must not be older than 2 months, and a regular OVD must follow within 3 months.
   2. In V-CIP, the Aadhaar offline XML/QR code must not be older than 3 working days, and blinking/smiling is mandatory for liveness.
   3. Banks must issue at least 3 advance intimations (including at least 1 letter) before KYC due date and 3 reminders (including 1 letter) after.
   4. A client must report any update in submitted KYC documents to the bank within 30 days.
   - **Answer:** **1, 3, and 4 only.** *(Statement 2 is false: blinking/smiling is NOT mandatory for V-CIP liveness.)*
2. Under the 29 December 2025 RBI Amendment, Bank X downloads a customer's KYC record from CKYCR that was last updated by Bank Y. Who is responsible for verifying the customer's identity and address?
   - **Answer:** **Bank Y** (the reporting entity that last uploaded or updated the record); Bank X need not re-verify it.
3. What are the periodic KYC updation intervals for high-risk, medium-risk, and low-risk customers respectively?
   - **Answer:** **2 years** (high), **8 years** (medium), and **10 years** (low).
4. A foreign student opens an NRO account and has not yet completed local address verification. What are the caps on foreign remittances and monthly withdrawals during this pending period, and within how many days must the local address declaration be submitted?
   - **Answer:** **USD 1,000** foreign remittances, **₹50,000** monthly withdrawals, and **30 days** for the local address declaration.
5. For an unincorporated association (not a company or partnership), what is the Beneficial Owner threshold under Rule 9?
   - **Answer:** **More than 15%** of the property, capital, or profits.

### 8. Homework
- **Homework Question:** Suppose the Enforcement Directorate attaches a harbour customer's bank account under PMLA, and the customer is later acquitted in the original cheating case—does the PMLA case still continue on its own, or does it end there? *(Answered in B05's opening story.)*

### Machine-Checked CSV Table — B04
```csv
lesson,step,fids,qids
B04,1,B1.11f1 B1.11f2,
B04,2,B1.11f16 B1.11f3 B1.11f4 B1.11f5 B1.11f6 B1.11f8,B1.11-1
B04,3,B1.11f7 B1.11f10 B1.11f11 B1.11f12,
B04,4,B1.11f15,
B04,5,B1.11f9 B1.11f13 B1.11f14,
B04,6,B1.12f2 B1.12f4,
B04,7,B1.12f1 B1.12f3 B1.12f5,B1.12-1 B1.12-2 B1.12-3 B1.12-4
```

---

## Class B05 — The courts and money laundering: the cases (`B1.13`)

### 1. Goal & Opening
- **Goal:** Trace how PMLA enforcement moves from ED arrest and attachment through the Adjudicating Authority, Special Court, Appellate Tribunal, and High Court—and spot every authority, timeline, and appeal trap.
- **Opening:** Yusuf from head office compliance walks back into the Malpe branch with a court order in hand—a local fish-meal broker whose account was earlier flagged has just been acquitted in the underlying cheating case. Nikhil whispers to Leelavathi: *"So the Enforcement Directorate will still prosecute him under PMLA, right?"* Leelavathi shakes her head: *"That's the exact question the Supreme Court settled in **Vijay Madanlal Choudhary (2022)**—if the scheduled predicate offence dies in final acquittal or discharge, PMLA cannot survive on its own."* She opens Yusuf's file to walk Nikhil through every court and authority in the PMLA chain.

### 2. Steps & 3. Depth
1. **Step 1 — The Supreme Court anchor: *Vijay Madanlal Choudhary v. Union of India* (2022)** *(Depth: Zero pack recalls, but flagged as the #1 landmark PMLA case in CAIIB — teach slowly with the 2-line case rule)*
   - *Link:* Answering the homework question immediately establishes the foundation of PMLA litigation: what the Supreme Court upheld and where it drew the hard boundary.
   - *Content:* *Facts:* Constitutional challenges to ED's core PMLA powers. *Holding (3-judge bench, 27 Jul 2022):* (1) Upheld constitutional validity of PMLA **s. 3** (offence), **s. 5** (attachment), **s. 19** (arrest), **s. 24** (burden of proof), **s. 45** (twin bail conditions), and **s. 50** (ED statements) (`B1.13f1`). (2) **Hard boundary:** If a person is finally discharged or acquitted of the scheduled (predicate) offence, there can be **no offence of money laundering** against them under PMLA (`B1.13f4`).

2. **Step 2 — The Adjudicating Authority: Who sits on it and how it works** *(Depth: Never asked in pack — concise 1-line rules + quick card)*
   - *Link:* When the predicate offence is alive and ED provisionally attaches an account, who decides whether that attachment stands?
   - *Content:* Central Government appoints the **Adjudicating Authority** under s. 6(1)–(2): **Chairperson + 2 Members** (experience in law, administration, finance, or accountancy) (`B1.13f5`). Term: **5 years** or up to age **65 years** (old pre-2009 trap: 62 years) (`B1.13f6`). Procedure: **NOT bound by CPC 1908**, guided by **natural justice** (`B1.13f7`), YET under **s. 11** it holds **Civil Court powers** for discovery/inspection, summoning on oath, compelling records, affidavits, and commissions—and proceedings are deemed **judicial proceedings** under ss. 193 & 228 IPC (now **BNS, 2023** w.e.f. 1 Jul 2024) (`B1.13f13`).

3. **Step 3 — From Confirmed Attachment to Possession, Confiscation & Management** *(Depth: Never asked in pack, high exam-trap sequence — teach as a 5-stage story in exact statutory order)*
   - *Link:* Once the Adjudicating Authority confirms the attachment, what happens to the property next—and who actually confiscates it?
   - *Content:* Teach the ordered sequence with a memory hook (**"365 → Take → Special Court Confiscates → Clean Title → Joint Sec Manages"**):
     1. **365-day investigation cap (s. 8(3) Expl.):** Confirmed attachment lasts up to 365 days during investigation, excluding any period stayed by **any court** (contrast s. 5(1) 180-day provisional stay exclusion = High Court only) (`B1.13f8`).
     2. **Possession forthwith (s. 8(4)):** Only **after confirmation** under s. 8(3) does the Director/authorised officer take physical possession (not during provisional attachment) (`B1.13f9`).
     3. **Confiscation or release (s. 8(5)–(7)):** Ordered by the **Special Court** (NOT the Adjudicating Authority!) upon conviction, acquittal, or if trial cannot proceed due to death/proclaimed offender (`B1.13f10`).
     4. **Vesting free of encumbrances (s. 9):** Title vests absolutely in the Central Government free from encumbrances; sham encumbrances created to defeat Chapter III may be declared void (saving a bona fide lender's hearing and suit for damages) (`B1.13f11`).
     5. **Management (s. 10):** Central Government appoints an **Administrator** not below **Joint Secretary to GoI** to receive, manage, and dispose of confiscated property (`B1.13f12`).

4. **Step 4 — Arrest under PMLA and the 24-hour production clock** *(Depth: Never asked in pack — two crisp safeguard lines)*
   - *Link:* Attachment targets the money; what safeguards apply when ED arrests the person?
   - *Content:* Under **s. 19(1)**, Director / Deputy Director / Assistant Director / authorised officer may arrest **only** if, on material in possession, they record **written reasons to believe** guilt and **inform the grounds of arrest** as soon as may be (mere suspicion is not enough) (`B1.13f14`). Under **s. 19(3)**, the arrested person must be produced before the Special Court / Judicial Magistrate / Metropolitan Magistrate within **24 hours (excluding journey time)** (`B1.13f15`).

5. **Step 5 — The Special Court: Designation, Cognizance, Bail & Prosecutor** *(Depth: Never asked in pack — 4-point reference card)*
   - *Link:* Once the arrested person is brought before the Special Court, how is that court created and how does trial begin?
   - *Content:*
     - **Designation:** Central Government designates Courts of Session as Special Courts **in consultation with the Chief Justice of the High Court** (`B1.13f19`).
     - **Cognizance:** Only on a **complaint by an authorised authority** (NOT a police report), **without committal** (`B1.13f20`).
     - **High Court Bail:** s. 44 does not affect High Court's special bail powers under **s. 439 CrPC** (corresponding to **s. 483 BNSS, 2023** w.e.f. 1 Jul 2024) (`B1.13f21`).
     - **Public Prosecutor:** Must have at least **7 years' practice as an Advocate** (`B1.13f22`).

6. **Step 6 — The Appeal Ladder: Appellate Tribunal → High Court** *(Depth: Never asked in pack, huge cross-Act exam trap on s. 42 vs FEMA s. 35 — teach slowly with appeal ladder visual)*
   - *Link:* Suppose Kumaradhara Bank itself receives an FIU-IND penalty order under s. 13(2), or a customer loses before the Adjudicating Authority—where does the appeal go?
   - *Content:*
     - **First Appeal → Appellate Tribunal (s. 26):** Against an Adjudicating Authority order OR a Director (FIU-IND) s. 13(2) penalty/direction order (by any **reporting entity**, updated by 2013 Amendment), within **45 days**; Tribunal endeavours to dispose within **6 months** (`B1.13f2`, `B1.13f16`). Not bound by CPC (guided by natural justice), but holds Civil Court powers for summons, discovery, affidavits, public records, commissions, review, and ex parte orders (`B1.13f17`).
     - **Second Appeal → High Court (s. 42):** Within **60 days (+60 days condonation = 120 days max)** on any **question of law OR fact** (`B1.13f3`) — *Red-Box Contrast:* FEMA s. 35 allows High Court appeal on **question of law ONLY**!
     - **Continuation on death/insolvency (s. 72):** If a party dies or becomes insolvent before or during an appeal under s. 26 or s. 42, legal representatives or the official assignee/receiver may file or continue it (`B1.13f24`).

7. **Step 7 — Bar of Civil Courts & Good-Faith Immunity** *(Depth: Never asked in pack — two crisp boundary lines)*
   - *Link:* Nikhil asks whether an angry customer can rush to the local civil court in Udupi to get an injunction stopping ED or FIU-IND.
   - *Content:* **No Civil Court** has jurisdiction over matters empowered to the Director, Adjudicating Authority, or Appellate Tribunal, and **no civil court injunction** may be granted (does NOT bar High Court Art. 226 writ petitions) (`B1.13f18`). Under **s. 67**, civil courts cannot set aside/modify PMLA orders, and **good-faith immunity** protects the **Government and its officers** from suits/prosecution (reporting entities get separate immunity under s. 14) (`B1.13f23`).

### 4. Confusions (Side-by-Side Counter Pairs)
1. **High Court Appeal under PMLA s. 42 vs. FEMA s. 35:** *Test:* PMLA s. 42 allows appeal on **question of law OR fact** (60 + 60 days); FEMA s. 35 allows **question of law ONLY**.
2. **Who Confiscates Property? Adjudicating Authority vs. Special Court:** *Test:* Adjudicating Authority **confirms attachment** (s. 8(3)); **Special Court** orders final **confiscation** (s. 8(5)) post-2013 amendment.
3. **Physical Possession: Provisional Attachment (s. 5) vs. Confirmed Attachment (s. 8(4)):** *Test:* During provisional attachment, the owner keeps enjoyment; ED takes **possession forthwith only after confirmation** under s. 8(3).
4. **Stay Exclusion: s. 5(1) 180-day clock vs. s. 8(3) 365-day clock:** *Test:* 180-day provisional stay exclusion applies to **High Court** stays; 365-day confirmed-attachment stay exclusion applies to stays by **any court**.
5. **Adjudicating Authority / Tribunal & CPC 1908:** *Test:* **Not bound** by technical CPC procedure (guided by natural justice), **but vested** with specific Civil Court evidence/summoning powers (s. 11 / Tribunal powers).

### 5. Mind Map
- **Centre:** `PMLA Courts & Cases`
  - **Branch 1 — SC Landmark (2022)**
    - `Vijay Madanlal Choudhary`
    - `Upheld s.3,5,19,24,45,50`
    - `Predicate acquittal kills PMLA`
  - **Branch 2 — Adjudicating Authority**
    - `Chair + 2 Members`
    - `5 yrs, max 65`
    - `Natural justice, not CPC`
    - `s.11 Civil Court powers`
  - **Branch 3 — Attachment to Vesting**
    - `365d excl. court stays`
    - `Possession after confirmation`
    - `Special Court confiscates`
    - `Vests free of encumbrances`
    - `Admin: Joint Secretary+`
  - **Branch 4 — Arrest & Trial**
    - `Written reasons + grounds`
    - `24 hrs excl. journey`
    - `Designated with HC CJ`
    - `Complaint only, no committal`
    - `Prosecutor: 7 yrs advocate`
  - **Branch 5 — Appeals & Bars**
    - `Tribunal: 45d (6m dispose)`
    - `HC: 60+60d law/fact`
    - `s.72 legal rep continues`
    - `Civil barred; Art.226 ok`
    - `s.67 Govt good-faith shield`

### 6. Sums (Basic Calculator / Calendar: `+ − × ÷ % √`)
- **Sum 1 — High Court Appeal Maximum Window (s. 42):**
  - *Problem:* An Appellate Tribunal order is communicated to a reporting entity on 1 March 2026. What is the standard deadline (60 days) and the absolute maximum deadline if the High Court condones the full further 60 days?
  - *Work 1:* Standard = `60 days` (Mar has 30 remaining days + Apr has 30 days → **30 April 2026**). Maximum window = `60 + 60 = 120 days` (30 in Mar + 30 in Apr + 31 in May + 29 in Jun → **29 June 2026**).
  - *Check 2:* `30 + 30 + 31 + 29 = 120 days`. Confirmed!
- **Sum 2 — Confirmed Attachment Remaining Investigation Days (s. 8(3) Explanation):**
  - *Problem:* An attachment is confirmed on Day 0. After 150 days of investigation, a District/Sessions or High Court stays the investigation for 90 days. Once the stay is vacated, how many investigation days remain under the 365-day ceiling, and what is the total elapsed calendar span?
  - *Work 1:* Remaining active investigation days = `365 − 150 = 215 days`. Total elapsed calendar span = `150 + 90 + 215 = 455 calendar days` (because the 90-day stay by any court is excluded).
  - *Check 2:* `365 + 90 = 455`; `455 − 150 − 90 = 215 days` left. Confirmed!

### 7. Case (5-Mark) & 5 Past-Exam Style Questions
**5-Mark Case (Fresh entities — Pollachi, Tamil Nadu):**
Enforcement Directorate Deputy Director **Dr. Shalini Nair** arrests **Senthil Nathan**, promoter of **Kongu Spices Exports LLP** (Pollachi), at 10:00 AM on 12 May 2026 after recording written reasons to believe based on material in possession and handing him the grounds of arrest. Transporting him to the jurisdictional Special Court takes 5 hours. Meanwhile, FIU-IND imposes a monetary penalty under s. 13(2) on **Kovai Mercantile Bank**, where **Karthikeyan Velu** is compliance officer. The bank considers filing a civil suit in Pollachi Civil Court to obtain an injunction against FIU-IND, and Senthil's family asks if the Adjudicating Authority can confiscate his factory immediately upon confirming attachment.

- **Q1.** Counting the 5-hour journey time, by what latest clock time on 13 May 2026 must Senthil Nathan be produced before the Special Court/Magistrate under s. 19(3)?
  - *Answer:* **3:00 PM on 13 May 2026** (24 hours from 10:00 AM = 10:00 AM next day, plus 5 hours excluded journey time).
- **Q2.** Can Kovai Mercantile Bank obtain an injunction from the Pollachi Civil Court against FIU-IND's penalty order? Where and within how many days should it appeal instead?
  - *Answer:* **No** — Civil Courts are barred from entertaining suits or granting injunctions against PMLA/FIU-IND action (only High Court Art. 226 writ jurisdiction remains). The bank must appeal to the **Appellate Tribunal** within **45 days**.
- **Q3.** If Kovai Mercantile Bank later loses at the Appellate Tribunal purely on a factual dispute (no question of law), can it still appeal to the High Court under PMLA s. 42?
  - *Answer:* **Yes.** PMLA s. 42 permits an appeal to the High Court within 60 days (+60 days condonation) on any **question of law OR fact**.
- **Q4.** Can the Adjudicating Authority confiscate Senthil's factory upon confirming attachment? Who manages confiscated property?
  - *Answer:* **No.** Upon confirmation under s. 8(3), ED takes **possession** (s. 8(4)), but final **confiscation** is ordered only by the **Special Court** (s. 8(5)). Confiscated property is managed by an **Administrator** not below the rank of **Joint Secretary to the Government of India** (s. 10).

**5 Past-Exam Style Questions (on untouched points):**
1. What is the maximum term and age limit for the Chairperson and Members of the PMLA Adjudicating Authority under s. 6(8)?
   - **Answer:** **5 years** or until attaining **65 years** of age (raised from 62 in 2009).
2. *(4-statement MCQ)* Which statements about a PMLA Special Court are correct?
   1. It is a Court of Session designated by the Central Government in consultation with the Chief Justice of the High Court.
   2. It takes cognizance of a s. 3 offence on a police charge-sheet after committal by a Magistrate.
   3. A Public Prosecutor before it must have at least 7 years' practice as an Advocate.
   4. Section 44 does not affect the High Court's special bail powers under s. 439 CrPC (now s. 483 BNSS, 2023).
   - **Answer:** **1, 3, and 4 only.** *(Statement 2 is false: cognizance is only on a complaint by an authorised authority, without committal.)*
3. If an aggrieved person dies while their appeal is pending before the PMLA Appellate Tribunal or High Court, what happens to the appeal under s. 72?
   - **Answer:** The appeal does not abate; **legal representatives** (or official assignee/receiver in insolvency) may prefer or continue the appeal.
4. Who is protected by the good-faith immunity clause under PMLA s. 67?
   - **Answer:** The **Government and Government officers** (reporting entities have separate immunity under s. 14).
5. In *Vijay Madanlal Choudhary v. Union of India* (2022), what did the Supreme Court rule happens to a PMLA prosecution if the accused is finally acquitted of the scheduled predicate offence?
   - **Answer:** There can be **no offence of money laundering** under PMLA once the person is finally discharged or acquitted of the scheduled offence.

### 8. Homework
- **Homework Question:** Suppose Jacinta walks into Malpe branch with a drawer full of trade papers—a cheque, a promissory note, a Fixed Deposit Receipt, and a Bill of Lading for her frozen fish shipment—which of those papers are actually negotiable instruments under the NI Act, and which ones are not? *(Answered in B06's opening story.)*

### Machine-Checked CSV Table — B05
```csv
lesson,step,fids,qids
B05,1,B1.13f1 B1.13f4,
B05,2,B1.13f5 B1.13f6 B1.13f7 B1.13f13,
B05,3,B1.13f8 B1.13f9 B1.13f10 B1.13f11 B1.13f12,
B05,4,B1.13f14 B1.13f15,
B05,5,B1.13f19 B1.13f20 B1.13f21 B1.13f22,
B05,6,B1.13f2 B1.13f16 B1.13f17 B1.13f3 B1.13f24,
B05,7,B1.13f18 B1.13f23,
```

---

## Class B06 — What makes a paper worth money: the negotiable instrument (`B2.1`)

### 1. Goal & Opening
- **Goal:** Separate true statutory negotiable instruments from look-alike commercial papers, classify order/bearer and inland/foreign instruments, and apply every rule of negotiation, indorsement (including allonge), minor capacity, and s. 118 presumptions.
- **Opening:** The cash-bag PMLA week is behind them; now Jacinta D'Souza spreads a stack of trade papers across Nikhil's desk at the Malpe branch—a supplier's promissory note, a cheque from a Mangalore buyer, a Kumaradhara Bank Fixed Deposit Receipt, and a Bill of Lading for a container of frozen prawns. Nikhil reaches for the stamp saying, *"Four negotiable instruments, ma'am—let's process them!"* Leelavathi pulls the FDR and Bill of Lading back across the counter: *"Hold on, Nikhil—two of those are NOT negotiable instruments under Section 13 of the NI Act. Let's sort what actually makes a paper negotiable."*

### 2. Steps & 3. Depth
1. **Step 1 — The Act's scope, commencement, "banker", and inland vs. foreign papers** *(Depth: Broad NI Act frame asked 13 times [`B2.1-1`] — crisp 3-point foundation card)*
   - *Link:* Before sorting Jacinta's papers, Nikhil needs to know when the NI Act started, whether Post Office Savings Banks count as "bankers", and when a cross-border trade bill becomes "foreign".
   - *Content:*
     - **NI Act, 1881** came into force on **1 March 1882** (trap: enacted 9 Dec 1881) and **saves local usages** for oriental-language instruments like **hundis** unless expressly excluded (`B2.1f10`).
     - Under **s. 3**, **"banker"** includes any person acting as a banker AND any **post office savings bank** (`B2.1f11`).
     - **Inland (s. 11) vs. Foreign (s. 12):** Inland = drawn/made in India **AND** (either payable in India OR drawn on a person resident in India). Anything else—e.g., Jacinta's bill drawn in Malpe on a Singapore buyer and payable in Singapore—is **foreign** (`B2.1f12`).

2. **Step 2 — The three statutory negotiable instruments, order vs. bearer, and RBI's ban** *(Depth: Asked often [`B2.1-4`, `B2.1-11`] — teach slowly with counter examples)*
   - *Link:* Now Nikhil checks which of Jacinta's papers actually qualify under Section 13—and whether a private trader can write a "bearer on demand" promissory note.
   - *Content:*
     - Under **s. 13(1)**, only **three** statutory negotiable instruments exist: **Promissory Note (PN), Bill of Exchange (BoE), and Cheque**, payable either to **order** or to **bearer** (`B2.1f1`).
     - **Order vs. Bearer:** Payable to **order** if payable to a particular person without words prohibiting transfer (even `"Pay Jacinta"` without `"or order"` is transferable as an order instrument!), and `"Pay to the order of Jacinta"` is payable to Jacinta or her order at her option (`B2.1f2`, `B2.1f13`). Payable to **bearer** if expressed as bearer OR if the only/last indorsement is **in blank** (`B2.1f2`).
     - **Multiple payees (s. 13(2)):** May be payable to two or more payees **jointly** (`A and B`) or **in the alternative** (`A or B`, or one/some of several) (`B2.1f3`).
     - **RBI Act s. 31(1) ban:** No person in India except **RBI or Central Government** may draw/make/issue a PN, BoE, or hundi **payable to bearer on demand** — *proviso exempts cheques and drafts drawn on a banker* (`B2.1f9`).

3. **Step 3 — Look-alike non-negotiable papers, ambiguous instruments & words vs. figures** *(Depth: Asked VERY often — 6 recalls [`B2.1-2`, `B2.1-3`, `B2.1-6`, `B2.1-7`, `B2.1-14`, `B2.1-23`] — teach slowly with red-box traps)*
   - *Link:* That explains why Leelavathi pulled back Jacinta's FDR and Bill of Lading—now Nikhil spots two more tricky papers in the stack: one worded like both a PN and a BoE, and a cheque where figures and words disagree.
   - *Content:*
     - **NOT statutory NIs under s. 13 (`B2.1f5`):** Fixed Deposit Receipts (**FDRs**), Money Orders, Postal Orders, Share Certificates, and **Documents of Title to Goods** (**Bill of Lading**, Railway Receipt, Dock Warrant, Warehouse Receipt). Why it matters: a quasi-negotiable Bill of Lading follows *nemo dat*—a transferee **cannot** get a better title than the transferor.
     - **Ambiguous Instrument (s. 17) (`B2.1f6`):** If a paper can be read as either a PN or a BoE, the holder may **elect** to treat it as either—once elected, they cannot switch. *Exam trap:* NI Act, 1881 has **NO Section 17(2)**!
     - **Words vs. Figures (s. 18) (`B2.1f15`):** When the amount in figures and words differs, the **amount in words** governs (never "the smaller amount").

4. **Step 4 — Passing the paper on: Negotiation, Indorsement & the Allonge** *(Depth: Asked MOST often in this pack — **9 recalls** on allonge alone [`B2.1-13`, `B2.1-15`, `B2.1-22`, `B2.2-4`, `B2.2-5`, `B2.2-8`, `B2.2-16`, `B2.2-18`, `B2.2-29`] — teach slowly with physical paper demo)*
   - *Link:* Jacinta wants to endorse her Mangalore cheque over to her ice supplier, but the back of the bill is already full of signatures.
   - *Content:*
     - **Negotiation (s. 14):** Transferring a PN, BoE, or cheque so as to make the transferee its holder (`B2.1f4`).
     - **Mode of negotiation (ss. 47 & 48):** **Bearer** instrument = negotiable by **mere delivery**; **Order** instrument = negotiable by **indorsement AND delivery** (`B2.1f7`).
     - **Indorsement (s. 15) & Allonge:** Signing on the **back, face, or an annexed slip of paper (allonge)** for the purpose of negotiation (`B2.1f4`). When the back is full, staple/annex an **allonge** so further indorsements continue smoothly.

5. **Step 5 — Types of indorsement and special transfer limits** *(Depth: Asked once [`B2.2-17`] — teach as 5 quick counter scenarios on one card)*
   - *Link:* Nikhil sees five different ways customers write on the back of a bill and asks Leelavathi which ones stop transfer, remove liability, or fail altogether.
   - *Content:*
     - **Blank vs. Full (s. 54):** Signature only = **in blank** (turns an order instrument into a **bearer** instrument, negotiable by delivery alone!). Adding a payee's name = **in full** (`B2.1f14`).
     - **Restrictive indorsement:** Express words stop further negotiation (`"Pay C only"` or `"Pay C for my use"`) or make indorsee an agent; plain `"Pay C"` does NOT restrict (`B2.1f17`).
     - **Sans Recourse / Conditional:** Express words (`"Without recourse"`) exclude personal liability; if such an indorser later reacquires the instrument as holder, **all intermediate indorsers are liable to him** (`B2.1f18`).
     - **Partial indorsement bar + exception:** Cannot indorse only *part* of the amount due—**EXCEPT** where part has already been paid, a note of part-payment is indorsed, and the instrument is negotiated for the **remaining balance** (`B2.1f19`).
     - **Deceased's undelivered instrument:** A legal representative **cannot** negotiate by mere delivery an order instrument signed on the back by the deceased before death if the deceased never delivered it (`B2.1f20`).

6. **Step 6 — Minor's signature, s. 118 presumptions, and when fraud/theft flips the burden** *(Depth: Never asked directly in pack, high conceptual trap — two clear counter rules)*
   - *Link:* Finally, Nikhil checks a bill indorsed by a 17-year-old apprentice and asks whether a bank can always assume the holder is a Holder in Due Course.
   - *Content:*
     - **Minor's capacity:** A minor may draw, indorse, deliver, and negotiate a PN, BoE, or cheque so as to **bind all parties EXCEPT himself** (the paper is NOT void against other parties) (`B2.1f16`).
     - **Section 118 statutory presumptions** (until contrary proved): (a) **consideration**, (b) **date**, (c) **time of acceptance**, time of transfer, order of indorsements, **stamp**, and (g) **holder is a Holder in Due Course** *(trap: sufficient bank balance is NOT a s. 118 presumption!)* (`B2.1f8`).
     - **Lost / stolen / fraud flip (s. 118(g) proviso):** If the paper was lost or obtained by offence, fraud, or unlawful consideration, no possessor/indorsee claiming through the wrongdoer can recover unless he is (or claims through) an HDC—and the **burden of proving HDC status shifts to the holder** (`B2.1f21`).

### 4. Confusions (Side-by-Side Counter Pairs)
1. **Statutory Negotiable Instrument (s. 13) vs. Quasi-Negotiable Document (Bill of Lading / FDR):** *Test:* Only **PN, BoE, Cheque** are statutory NIs; a **Bill of Lading** or **FDR** is NOT under s. 13, and a Bill of Lading transferee cannot get better title than the transferor (*nemo dat*).
2. **Order Instrument `"Pay A"` vs. Restrictive Indorsement `"Pay A only"`:** *Test:* `"Pay A"` (even without `"or order"`) is freely negotiable; only express restrictive words like **`"Pay A only"`** stop further negotiation.
3. **Bearer-on-Demand Promissory Note vs. Bearer Cheque:** *Test:* RBI Act s. 31(1) **bans** private bearer-on-demand PNs/BoEs/hundis, but **expressly exempts cheques and drafts drawn on a banker**.
4. **Section 118(g) HDC Presumption (Normal vs. Fraud/Loss):** *Test:* Normally the holder is **presumed** to be an HDC; once **loss, theft, or fraud** is proved, the **burden flips onto the holder** to prove HDC status.
5. **Partial Indorsement (Void) vs. Balance Indorsement After Part-Payment (Valid):** *Test:* Splitting an unpaid ₹1,00,000 note into ₹60,000 is void; noting ₹40,000 already paid and indorsing the **₹60,000 balance** is valid.

### 5. Mind Map
- **Centre:** `Negotiable Instruments (B2.1)`
  - **Branch 1 — Scope & Types**
    - `Commenced 1 Mar 1882`
    - `Saves hundi local usage`
    - `Banker: incl. Post Office`
    - `Inland vs Foreign (s.11-12)`
    - `Only PN, BoE, Cheque`
  - **Branch 2 — Not NI & Traps**
    - `FDR, BoL: not NI`
    - `Nemo dat on BoL`
    - `s.17 Ambiguous: holder elects`
    - `NO Section 17(2)`
    - `s.18 Words beat figures`
  - **Branch 3 — Order & Bearer**
    - `Bearer: mere delivery`
    - `Order: indorse + delivery`
    - `Blank turns order→bearer`
    - `Joint or alternative payees`
    - `s.31 bans bearer PN`
  - **Branch 4 — Indorsement Rules**
    - `Back, face, or allonge`
    - `Restrictive: "Pay C only"`
    - `Without recourse: reacquire ok`
    - `Partial: only after part-pay`
    - `Deceased undelivered: LR barred`
  - **Branch 5 — Capacity & Presumptions**
    - `Minor binds others only`
    - `s.118: 7 presumptions`
    - `Balance NOT presumed`
    - `Fraud/loss flips HDC burden`

### 6. Sums (Basic Calculator: `+ − × ÷ % √`)
- **Sum 1 — Partial Indorsement After Part-Payment (`B2.1f19`):**
  - *Problem:* A promissory note is for ₹2,40,000. The maker pays ₹90,000, and a note of part-payment is indorsed on the instrument. For what exact maximum amount can the holder validly negotiate the note?
  - *Work 1:* Remaining unpaid balance = `240000 − 90000 = ₹1,50,000`. Indorsing for ₹1,00,000 (partial) would be invalid; indorsing for the full balance **₹1,50,000** is valid.
  - *Check 2:* `150000 + 90000 = ₹2,40,000`. Confirmed!
- **Sum 2 — Words vs. Figures Discrepancy (`B2.1f15`):**
  - *Problem:* A cheque reads `₹48,500` in figures and `"Rupees Forty-Eight Thousand Only"` in words. What is the legally payable amount under NI Act s. 18, and what is the discrepancy?
  - *Work 1:* Words govern → payable amount = **₹48,000**. Discrepancy = `48500 − 48000 = ₹500`.
  - *Check 2:* `48000 + 500 = ₹48,500`. *(Note: Even if figures had been smaller—say ₹47,500 vs. ₹48,000 in words—words of ₹48,000 still govern under s. 18!)* Confirmed!

### 7. Case (5-Mark) & 5 Past-Exam Style Questions
**5-Mark Case (Fresh entities — Dibrugarh, Assam):**
**Pranjal Bora**, proprietor of **Upper Assam Tea Machinery Traders** (Dibrugarh), banks with **Jorhat Valley Bank**. In one week he presents four items:
1. A Bill of Lading for tea-drying rollers shipped to Kolkata, endorsed by a broker whose own title was defective.
2. A bill of exchange drawn in Dibrugarh on **Tinsukia Packaging Co.** (Assam) payable in Dibrugarh, whose back is completely filled with indorsements; a fresh slip is stapled to it carrying the next signature.
3. A promissory note payable to `"Dipankar Kalita"` (with no words `"or order"`), signed on the back solely with Dipankar's signature and handed to Pranjal.
4. A cheque indorsed by **Rohan Das** (aged 17, an apprentice) in favour of Pranjal, which was drawn by a solvent adult buyer.

- **Q1.** Can Pranjal claim a better title to the tea-drying rollers than the defective-title broker under the NI Act?
  - *Answer:* **No.** A Bill of Lading is a quasi-negotiable document of title to goods, **not** a statutory negotiable instrument under NI Act s. 13; *nemo dat* applies.
- **Q2.** Is the bill on Tinsukia Packaging Co. an inland or foreign instrument, and what is the stapled slip called under s. 15?
  - *Answer:* **Inland instrument** (s. 11 — drawn in India and payable in India / drawn on an Indian resident), and the annexed slip is an **allonge** (s. 15).
- **Q3.** Was Dipankar's promissory note negotiable even without the words `"or order"`, and how can Pranjal negotiate it further after Dipankar signed only his name?
  - *Answer:* **Yes** — `"Pay Dipankar"` without words prohibiting transfer is an order instrument (s. 13). Dipankar's signature alone is an **indorsement in blank** (s. 54), converting it into a **bearer** instrument negotiable by **mere delivery**.
- **Q4.** Does Rohan Das's minority make the cheque completely void against the adult drawer?
  - *Answer:* **No.** A minor can draw, indorse, deliver, and negotiate a cheque so as to **bind all parties except himself**; the adult drawer remains bound.

**5 Past-Exam Style Questions (on untouched points):**
1. *(4-statement MCQ)* Which statements under the Negotiable Instruments Act, 1881 and RBI Act, 1934 are correct?
   1. A private partnership firm can validly issue a promissory note payable to bearer on demand.
   2. A post office savings bank is included in the definition of "banker" under NI Act s. 3.
   3. NI Act, 1881 has no Section 17(2); Section 17 allows a holder to elect how to treat an ambiguous instrument.
   4. Sufficient balance in the drawer's account is a statutory presumption under NI Act s. 118.
   - **Answer:** **2 and 3 only.** *(Statement 1 violates RBI Act s. 31(1); Statement 4 is false—bank balance is not a s. 118 presumption.)*
2. An indorser signs `"Without recourse"` on a bill of exchange. Later, through subsequent transfers, the same indorser becomes the holder of the bill again. Can he sue the intermediate indorsers?
   - **Answer:** **Yes.** All intermediate indorsers are liable to him when he reacquires the instrument as holder.
3. A deceased payee signed his name on the back of an order cheque before his death, intending to transfer it, but kept it in his drawer without delivering it. Can his legal representative complete negotiation by handing the cheque to the indorsee?
   - **Answer:** **No.** A legal representative cannot negotiate by mere delivery an order instrument indorsed by the deceased but not delivered before death.
4. When a negotiable instrument is proved to have been obtained by fraud or theft, what happens to the s. 118(g) presumption that the holder is a Holder in Due Course?
   - **Answer:** Under the **s. 118(g) proviso**, the presumption ceases and the **burden of proving HDC status shifts to the holder**.
5. On what date did the Negotiable Instruments Act, 1881 come into force, and how does it treat local usages for hundis?
   - **Answer:** It came into force on **1 March 1882** (enacted 9 Dec 1881) and **saves local usages** relating to oriental-language instruments like hundis unless excluded by express words.

### 8. Homework
- **Homework Question:** Suppose Jacinta brings a promissory note and a bill of exchange side by side to the counter—who is the maker, drawer, drawee, and acceptor on each paper, and what turns an ordinary holder into a Holder in Due Course? *(Answered in B07's opening story.)*

### Machine-Checked CSV Table — B06
```csv
lesson,step,fids,qids
B06,1,B2.1f10 B2.1f11 B2.1f12,B2.1-1
B06,2,B2.1f1 B2.1f2 B2.1f13 B2.1f3 B2.1f9,B2.1-4 B2.1-11
B06,3,B2.1f5 B2.1f6 B2.1f15,B2.1-2 B2.1-3 B2.1-6 B2.1-7 B2.1-14 B2.1-23
B06,4,B2.1f4 B2.1f7,B2.1-13 B2.1-15 B2.1-22 B2.2-4 B2.2-5 B2.2-8 B2.2-16 B2.2-18 B2.2-29
B06,5,B2.1f14 B2.1f17 B2.1f18 B2.1f19 B2.1f20,B2.2-17
B06,6,B2.1f16 B2.1f8 B2.1f21,
```

---

## End-of-File Checks
- **Forward dependencies (does any class need something taught later?):**
  - **B05** mentions the FEMA s. 35 "question of law only" High Court appeal contrast (`B1.13f3` trap) ahead of the FEMA classes (B11–B13), which works cleanly as a 1-line preview card without needing FEMA taught first.
  - **B06** mentions "Holder in Due Course" (`B2.1f8`, `B2.1f21`) before s. 8/s. 9 are defined in full in **B07**, and `B2.1-1`, `B2.1-3`, `B2.1-11` are broad overview recalls that span B06–B10; a 1-line teaser in B06 Step 6 ("the super-protected bona fide holder we unpack next class") bridges smoothly into B07.
- **Class load (too full or too thin?):**
  - **B04 (21 facts, 5 Qs)**, **B05 (24 facts, 0 Qs)**, and **B06 (21 facts, 19 Qs)** are all well-balanced (well below the 35-fact split threshold, single story each—no split needed).
  - **B05** has 0 past recalls in this pack, so keep its procedural steps (Steps 2, 4, 5, 7) crisp and card-driven while giving full teaching weight to *Vijay Madanlal Choudhary* (Step 1), the attachment-to-confiscation sequence (Step 3), and the s. 42 appeal trap (Step 6).

## NUMBERS WE ADDED
- No new fixed company figures were added to Jacinta D'Souza's export business or Kumaradhara Bank's Malpe branch balance sheet in B04, B05, or B06 (all worked sums use standalone illustrative figures, and all 5-mark cases use separate non-story companies).
