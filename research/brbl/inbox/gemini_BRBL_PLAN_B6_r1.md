# BRBL_PLAN_B6 r1 — Part 1 (Classes B14, B15, and B16)

## Input CSV Verification (Row Counts & Last IDs)

All six input CSV files in `CAIIB/_gemini/handoff/BRBL_PLAN_B6/` were read in full and match the request specification exactly:

| File | Rows Seen | Expected | Last ID Seen | Expected Last ID | Match |
| :---- | ----: | ----: | :---- | :---- | :---- |
| `B14_facts.csv` | 21 | 21 | `B4.2f8` | `B4.2f8` | Exact match |
| `B14_questions.csv` | 11 | 11 | `B4.3-4` | `B4.3-4` | Exact match |
| `B15_facts.csv` | 30 | 30 | `B4.5f4` | `B4.5f4` | Exact match |
| `B15_questions.csv` | 7 | 7 | `B4.4-3` | `B4.4-3` | Exact match |
| `B16_facts.csv` | 25 | 25 | `B5.3f4` | `B5.3f4` | Exact match |
| `B16_questions.csv` | 17 | 17 | `B5.2-1` | `B5.2-1` | Exact match |

*Note:* All three classes (B14, B15, and B16) are delivered complete in this single self-contained Part 1 (`from_gemini_BRBL_PLAN_B6_r1_part1.md`). Every figure, date, and statutory rule stays strictly inside the input facts and `story.md`; no coaching-provider wording is used.

---

# B14 — The payment law: its words, and who may run a payment system (`B4.1`, `B4.2`)

## 1. Goal & Opening

- **Goal:** Equip a branch officer to master the Payment and Settlement Systems (PSS) Act, 2007's core definitions (especially gross vs net settlement, EFT, trade repository, CCP, LEI, and RBI Act s. 45U(a) derivatives), the May 2025 Payments Regulatory Board (PRB) replacing BPSS, and RBI's authorisation, exemption, revocation, and appeal rules.
- **Opening (Module B Story — Kumaradhara Bank, Malpe Harbour Branch, Udupi):** Picking up B13's homework ("the payment that never arrived", B14–B15), Jacinta D'Souza stands at the Malpe counter holding her phone: she initiated an RTGS payment to her ice-factory supplier, and separately a fintech representative walked into the harbour offering to run a local fish-auction payment clearing network without RBI approval. Nikhil says *"NEFT and RTGS work the same way, and the old 5-member BPSS inside RBI handles all payment licences!"* Leelavathi raises an eyebrow: *"Two big traps, Nikhil — RTGS is gross settlement (one by one), NEFT is netted, and since 9 May 2025 BPSS is gone, replaced by the 6-member Payments Regulatory Board."*

## 2. Steps & 3. Depth

1. **Step 1 — PSS Act, 2007: Dates, Scope, Stock Exchange Exclusion, IFSC Carve-Out, and CTS vs NI Act Crossing**

   - *Link from Opening:* Before checking Jacinta's payment rail, Nikhil needs to know when the PSS Act started and what systems sit inside vs outside its fence.
   - *Depth:* **Asked often** (`B4.1-3`, `B4.1-4`, `B4.1-5`, `B4.1-6`, `B4.1-7`, `B4.1-9`) — crisp foundation with exact dates.
   - *Core points taught (`B4.1f1`, `B4.1f2`, `B4.1f4`, `B4.1f13`):*
     - **Enactment & commencement (`B4.1f1`):** Assent received **20 December 2007**; came into force **12 August 2008**.
     - **Payment system (`B4.1f2`):** Enables payment between payer and beneficiary via clearing, payment, or settlement service — **EXCLUDES stock exchanges** and their clearing corporations (s. 2(1)(i) & s. 34).
     - **Extension & IFSC carve-out (`B4.1f4`):** Applies to **trade repositories** and **Legal Entity Identifier (LEI) issuers** (s. 34A), **BUT** RBI's powers do NOT apply to an **IFSC (GIFT City)** — regulated by **IFSCA** (s. 34B).
     - **CTS vs Account Payee crossing (`B4.1f13`):** Account Payee crossing restricts collection to the payee constituent (NI Act s. 131 / RBI directions); **CTS** and electronic clearing operate under **PSS Act, 2007**, distinct from NI Act Chapter XIV crossing rules.



2. **Step 2 — Gross Settlement vs Netting, Electronic Funds Transfer, System Participant/Provider, and "Bank"**

   - *Link from Step 1:* Now Leelavathi compares Jacinta's RTGS transfer against her NEFT/UPI transfers using the exact Section 2(1) terms.
   - *Depth:* **Asked every cycle** (`B4.1-1` recalled **20 times**!) — teach Gross vs Net settlement slowly using the Module B pair method ("same harbour payment, two rails, two settlement rules").
   - *Core points taught (`B4.1f3`, `B4.1f5`, `B4.1f7`, `B4.1f8`):*
     - **Gross settlement system (`B4.1f5`, s. 2(1)(d)):** Each settlement of funds or securities occurs on the basis of **separate or individual instructions** (e.g., **RTGS**).
     - **Netting / Net settlement (`B4.1f3`, `B4.1f5`, s. 2(1)(e)/(g)):** Determination by the system provider of money/securities due by **setting off or adjusting** payment obligations among system participants (e.g., **NEFT, CTS, UPI** — final and irrevocable under s. 23).
     - **EFT, System Participant & System Provider (`B4.1f7`):** **EFT** (s. 2(1)(c)) = electronic instruction/authorisation/order to a bank (POS, ATM, direct debit/credit, telephone, internet, card); **System Participant** (s. 2(1)(p)) = bank/person participating, **INCLUDING the system provider**; **System Provider** (s. 2(1)(q)) = person operating an authorised payment system.
     - **Bank (`B4.1f8`, s. 2(1)(a)):** Includes Second Schedule banks, **post office savings banks**, banking companies (BR Act s. 5(c)), **co-operative banks** (BR Act s. 5(cci)), and RBI-notified banks.



3. **Step 3 — Market Infrastructure Terms: Systemic Risk, CCP, Trade Repository, LEI, and Derivatives**

   - *Link from Step 2:* Beyond retail transfers, PSS Act covers four institutional terms that examiners love to pair with RBI Act derivatives.
   - *Depth:* **Asked once each** (`B4.1-2`, `B4.1-8`) + crisp syllabus definitions — teach via one clean 5-row terminology card.
   - *Core points taught (`B4.1f6`, `B4.1f9`, `B4.1f10`, `B4.1f11`, `B4.1f12`):*
     - **Trade Repository (`B4.1f6`, s. 2(1)(r), inserted 2015):** Collects, collates, stores, maintains, processes, or disseminates electronic records/data on derivatives or financial transactions specified by RBI (e.g., CCIL).
     - **Derivatives (`B4.1f12`, RBI Act s. 45U(a)):** Instrument settled at a future date whose value derives from change in interest rate, forex rate, credit rating/index, securities price, or a combination (IRS, FRAs, currency swaps/options).
     - **Systemic risk (`B4.1f9`, s. 2(1)(o)):** Participant's inability to pay when due or system disruption likely to cause other participants to fail and impact stability; if doubt arises, **RBI's decision is final** (not Central Govt).
     - **LEI (`B4.1f10`):** Unique identity code assigned by an issuer to identify a person in RBI-specified derivatives/financial transactions.
     - **Central Counter Party — CCP (`B4.1f11`):** System provider who by **novation** interposes between participants, becoming buyer to every seller and seller to every buyer.



4. **Step 4 — Payments Regulatory Board (PRB): Replacing BPSS Effective 9 May 2025**

   - *Link from Step 3:* Who sits at the top of RBI to regulate all these payment systems?
   - *Depth:* **Major 2025 statutory change** (`B4.3-4`) — teach slowly, flagging old 2023 textbooks' BPSS as obsolete!
   - *Core points taught (`B4.2f1`, `B4.2f2`):*
     - **Transition (`B4.2f1`):** **Payments Regulatory Board (PRB)** replaced the old 5-member all-RBI **BPSS** effective **9 May 2025**.
     - **Composition (`B4.2f2`):** **6 members** (3 RBI + 3 Central Govt nominees): (1) **RBI Governor** (Chairperson), (2) **DG in-charge PSS**, (3) **ED in-charge PSS**, and 3 Central Govt nominees — (4) **DFS Secretary**, (5) **MeitY Secretary**, (6) **1 expert**. RBI Principal Legal Adviser is permanent invitee.



5. **Step 5 — Authorisation to Run a Payment System: 51% PSU Rule, Form A, Exemptions, Revocation & 30-Day Appeal**

   - *Link from Step 4:* Now Nikhil can answer the harbour fintech representative who wants to run a local clearing house.
   - *Depth:* **Asked regularly** (`B4.2-1`) — teach as a clear 5-step licence lifecycle (Apply → Exempt? → Refuse? → Revoke? → Appeal).
   - *Core points taught (`B4.2f3`–`B4.2f8`):*
     - **Mandatory authorisation & 51% rule (`B4.2f3`, s. 4):** No one other than RBI may commence/operate a payment system without RBI authorisation; a non-RBI **retail clearing house** company needs at least **51% equity held by public sector banks** (s. 4(2)).
     - **Exemptions (`B4.2f6`, s. 4(1) proviso):** Pre-existing systems for up to 6 months from commencement, duly appointed agent of payee, **intra-group payments** (holding/subsidiary/fellow-subsidiary), and RBI-notified exemptions.
     - **Form A, fee & timeline (`B4.2f4`):** Apply in **Form A** with **₹10,000 fee (excl. GST)**; RBI endeavours to dispose within **6 months**.
     - **Refusal & revocation (`B4.2f7`, `B4.2f8`):** Refusal (s. 7(3)) requires **written notice with reasons + hearing**; revocation (s. 8(1)) requires a hearing **EXCEPT** when necessary in the interest of **monetary policy** or specified reasons (s. 8(2)); insolvent/dissolved/wound-up provider must inform RBI for revocation (s. 8(4)).
     - **Appeal (`B4.2f5`):** Against refusal/revocation → **Central Government** within **30 days**; Central Govt endeavours to dispose within **3 months**.

## 4. Confusions (5 Pairs)

1. **Gross Settlement vs Net Settlement (`B4.1f5`, `B4.1f3`):** **Gross** (e.g., RTGS) settles each instruction individually; **Net** (e.g., NEFT, CTS, UPI) sets off/adjusts obligations among participants.
2. **PRB (Current, w.e.f. 9 May 2025) vs BPSS (Obsolete) (`B4.2f1`, `B4.2f2`):** Old BPSS had 5 all-RBI members; current **PRB** has **6 members (3 RBI + 3 Central Govt nominees)** chaired by the RBI Governor.
3. **Trade Repository (PSS Act s. 2(1)(r)) vs Derivative (RBI Act s. 45U(a)) (`B4.1f6`, `B4.1f12`):** A **derivative** is the future-settled financial instrument; a **trade repository** is the entity storing/disseminating electronic records of those derivatives.
4. **System Provider vs System Participant (`B4.1f7`):** A **system provider** (s. 2(1)(q)) operates the system and is *included inside* **system participant** (s. 2(1)(p)).
5. **Revocation Hearing Rule vs Monetary Policy Exception (`B4.2f7`, `B4.2f8`):** RBI must grant a hearing before refusing (s. 7(3)) or revoking for non-compliance (s. 8(1)), **EXCEPT** when revoking in the interest of **monetary policy** (s. 8(2)).

## 5. Mind Map

- **Centre:** `PSS Act Words & Licensing (B14)`
  - **Dates & Fence**
    - `Assent 20 Dec 2007`
    - `Eff. 12 Aug 2008`
    - `Excludes stock exchanges`
    - `IFSC: IFSCA (s.34B)`
    - `Covers TR & LEI (s.34A)`
  - **Core Definitions**
    - `Gross: individual (RTGS)`
    - `Netting: set-off (NEFT/UPI)`
    - `Bank: incl. co-op, POSB`
    - `Participant incl. provider`
    - `Systemic risk: RBI final`
    - `CCP: novation buyer/seller`
    - `Derivative: RBI Act s.45U(a)`
  - **PRB (9 May 2025)**
    - `Replaced 5-member BPSS`
    - `6 members: 3 RBI + 3 CG`
    - `Chair: RBI Governor`
  - **Authorisation**
    - `Form A + ₹10,000`
    - `RBI dispose: 6 months`
    - `Retail clearing: ≥51% PSBs`
    - `Intra-group: exempt`
    - `Appeal CG: 30d / 3m`

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — Retail Clearing House 51% PSU Bank Equity Check (`B4.2f3`) & Form A Fee (`B4.2f4`)

- **Problem:** A proposed non-RBI retail clearing house has paid-up equity of **₹120 crore**, with public sector banks holding **₹57 crore**. Does it meet the s. 4(2) threshold? How much additional PSU bank equity is needed (holding total equity constant)?
  - *Check 1:* `57 ÷ 120 × 100 = 47.5%` (< 51% → **Fails**). Minimum required = `120 × 51 ÷ 100 =` **₹61.20 crore**. Shortfall = `61.20 − 57 =` **₹4.20 crore**.
  - *Check 2:* `61.20 ÷ 120 = 0.51` (exact 51%). Form A application fee = **₹10,000** (excl. GST; at 18% GST = `10000 × 1.18 = ₹11,800`).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Jaipur FinPay Clearing Services Ltd (Jaipur, Rajasthan)

**Devendra Rathore**, CEO of **Jaipur FinPay Clearing Services Ltd**, applies to RBI in Form A to operate a non-RBI retail clearing house with **40% equity held by public sector banks** and 60% by private investors. Separately:

- His sister company **Amber Group Treasury** runs an internal payment ledger strictly between its holding company and two wholly owned subsidiaries.
- Another group arm, **GIFT-Pay IFSC**, plans to operate a payment settlement rail inside GIFT City IFSC.
- RBI refuses Jaipur FinPay's application after written notice and hearing; Devendra wants to appeal.

**Questions (1 mark each):**

1. Why will RBI refuse Jaipur FinPay's retail clearing house application under s. 4(2)? *(Answer: A non-RBI retail clearing house company requires at least **51% equity held by public sector banks** — 40% fails, `B4.2f3`.)*
2. Which regulatory board inside RBI now oversees payment and settlement systems since 9 May 2025, and how many members does it have? *(Answer: **Payments Regulatory Board (PRB)** replacing BPSS; **6 members** — 3 RBI + 3 Central Govt nominees, `B4.2f1`, `B4.2f2`.)*
3. Does Amber Group Treasury require RBI payment system authorisation for intra-group payments between holding and subsidiary companies? *(Answer: **No** — intra-group payments are statutorily exempt under **s. 4(1) proviso**, `B4.2f6`.)*
4. Does RBI exercise PSS Act powers over GIFT-Pay IFSC inside GIFT City? *(Answer: **No** — under **s. 34B**, RBI's PSS Act powers do not apply to an IFSC, which is regulated by **IFSCA**, `B4.1f4`.)*
5. To whom, and within how many days, may Devendra appeal RBI's refusal, and what is the disposal endeavour period? *(Answer: Appeal to the **Central Government** within **30 days**; disposal endeavour **3 months**, `B4.2f5`.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. *(Direct rule — `B4.1f5`, `B4.1f1`)* Define a "gross settlement system" under PSS Act s. 2(1)(d), give one Indian example, and state the date on which the PSS Act came into force. *(Answer: Settlement of funds/securities on **separate or individual instructions** (e.g., **RTGS**); effective **12 August 2008**.)*
2. *(Direct rule — `B4.1f6`, `B4.1f12`)* Distinguish a **Trade Repository** (PSS Act s. 2(1)(r)) from a **Derivative** (RBI Act s. 45U(a)). *(Answer: A trade repository collects/stores/disseminates electronic data on RBI-specified derivatives/financial transactions; a derivative is a future-settled instrument whose value derives from interest rate, forex, credit rating/index, or securities price.)*
3. *(4-statement MCQ — `B4.1f2`, `B4.1f8`, `B4.1f9`, `B4.1f11`)* Which statement is **INCORRECT** under the PSS Act, 2007? (A) Stock exchanges are excluded from "payment system". (B) Post office savings banks and co-operative banks are included in "bank". (C) The Central Government's decision is final on whether a risk is systemic. (D) A Central Counter Party interposes via novation. *(Answer: **C** — **RBI's** decision is final under s. 2(1)(o).)*
4. *(Direct rule — `B4.2f4`, `B4.2f8`)* What is the Form A application fee and RBI disposal endeavour period, and in what situation may RBI revoke authorisation without a prior hearing? *(Answer: **₹10,000 (excl. GST)**, **6 months** disposal; revocation without hearing is allowed in the interest of **monetary policy** under s. 8(2).)*
5. *(Direct rule — `B4.1f7`, `B4.1f10`, `B4.1f13`)* Is a "system provider" included within "system participant" under s. 2(1)(p), what is an LEI, and under which Act does CTS operate vs Account Payee crossing? *(Answer: **Yes**; LEI is a unique identity code assigned by an issuer for RBI-specified derivatives/financial transactions; CTS operates under **PSS Act, 2007** while Account Payee crossing is under **NI Act / RBI directions**.)*

## 8. Homework

Suppose Jacinta's RTGS transfer succeeds, but her ice supplier's NACH electronic debit bounces for insufficient funds, AND a wallet provider holding customer money goes bankrupt mid-settlement. Ask yourself: **can a liquidator reverse already-netted payments, who gets first claim on customer escrow funds, and what criminal and civil penalties apply under the PSS Act?** *(Answered in B15's opening.)*

## Machine-Check CSV (B14)

```
lesson,step,fids,qids
B14,1,B4.1f1 B4.1f2 B4.1f4 B4.1f13,B4.1-3 B4.1-4 B4.1-5 B4.1-6 B4.1-7 B4.1-9
B14,2,B4.1f3 B4.1f5 B4.1f7 B4.1f8,B4.1-1
B14,3,B4.1f6 B4.1f9 B4.1f10 B4.1f11 B4.1f12,B4.1-2 B4.1-8
B14,4,B4.2f1 B4.2f2,B4.3-4
B14,5,B4.2f3 B4.2f4 B4.2f5 B4.2f6 B4.2f7 B4.2f8,B4.2-1
```

---

# B15 — The RBI over payment systems: control, netting, penalties (`B4.3`, `B4.4`, `B4.5`)

## 1. Goal & Opening

- **Goal:** Equip a branch officer to apply RBI's supervisory controls (including the 2026 s. 10A zero-charge notification and 30-day/2-week system-change rule), s. 23 settlement/netting finality and s. 23A customer escrow protection, the updated 2024–2025 penalty and compounding regime (s. 25, s. 26, s. 30, s. 31), and RBI's s. 38 regulation-making rules.
- **Opening (Module B Story — Kumaradhara Bank, Malpe Harbour Branch, Udupi):** Answering B14's homework at the Malpe counter, Jacinta shows Nikhil two alerts: her ice supplier's NACH electronic debit bounced for insufficient funds, and a local shopkeeper asks whether a bank can charge a ₹10 convenience fee on a ₹1,500 UPI QR code payment. Nikhil says *"Bounced electronic debits have no criminal penalty — only paper cheques do — and RBI's civil penalty under Section 30 is capped at ₹5 lakh!"* Leelavathi pulls up the updated 2024–2026 compliance sheet: *"Both outdated, Nikhil. Section 25 mirrors cheque dishonour for electronic funds transfers, Section 30 doubled to ₹10 lakh in January 2024, and Section 10A's September 2026 notification bans any charge on UPI up to ₹2,000 and RuPay debit cards."*

## 2. Steps & 3. Depth

1. **Step 1 — RBI Supervision (Ch. IV), Zero-Charge Electronic Modes (s. 10A, 2026), and System Changes (s. 11)**

   - *Link from Opening:* Before penalties come into play, how does RBI supervise payment systems day to day and control system changes?
   - *Depth:* **Asked once** (`B4.3-5`) + major **2026 statutory amendment** (`B4.3f8`) — teach s. 11 notice timelines and s. 10A 2026 notification clearly.
   - *Core points taught (`B4.3f1`, `B4.3f7`, `B4.3f8`, `B4.3f9`):*
     - **Ch. IV RBI toolkit (`B4.3f7`):** Determine payment standards (s. 10), call for returns/info (s. 12), enter & inspect premises/computer systems (s. 14), order audits/inspections (s. 16), issue specific/general directions (ss. 17–18).
     - **Zero-charge electronic modes (`B4.3f8`, s. 10A amended w.e.f. 17 Aug 2026):** No bank or system provider may impose any direct/indirect charge on modes notified by Central Govt — **S.O. 5067(E) of 14 Sep 2026** names two modes: **(1) RuPay debit cards** and **(2) UPI (BHIM-UPI & UPI QR code) for transactions up to ₹2,000** *(old pre-17 Aug 2026 rule tied to ITA 1961 s. 269SU)*.
     - **System structure changes (`B4.3f1`, `B4.3f9`, s. 11):** Requires **prior RBI approval** + at least **30 days' notice** to participants; RBI has **2 weeks** to communicate objections (s. 11(2)), and system provider has **2 weeks** to forward comments (s. 11(3), trap: not 30 days).



2. **Step 2 — Confidentiality, Participant Disclosures, Bankers' Books Evidence Act, 2026 & 3-Tier Dispute Resolution**

   - *Link from Step 1:* When participants argue or courts ask for payment logs, what rules protect data and resolve disputes?
   - *Depth:* **Syllabus / 2026 update card** (`B4.3f2`, `B4.3f10`, `B4.3f11`) — crisp 3-point card.
   - *Core points taught:*
     - **RBI confidentiality (`B4.3f10`):** Info under ss. 12–14 kept confidential, **EXCEPT** for payment system integrity/effectiveness/security, banking/monetary policy, or public interest.
     - **System provider duties & evidence (`B4.3f11`):** Must disclose terms, charges, liability limits & netting rules to participants (s. 21); keep participant documents confidential except under Act/consent/court order (s. 22(1)); **Bankers' Books Evidence Act, 2026** (s. 16(2)(f), eff. **1 Oct 2026**, replacing 1891 Act) applies to **payment system provider** records too (s. 22(2)).
     - **3-tier dispute resolution (`B4.3f2`, s. 24):** (1) Panel of **≥ 3 non-party participants** → (2) **RBI** (final & binding) → (3) **Central Govt (≥ Joint Secretary)** if RBI itself is a party.



3. **Step 3 — Settlement & Netting Finality (s. 23), CCP Insolvency, and Customer Escrow Protection (s. 23A)**

   - *Link from Step 2:* Answering the second half of B14's homework — what happens if a participant bank, CCP, or wallet provider goes insolvent mid-day?
   - *Depth:* **Asked regularly** (`B4.4-1`, `B4.4-2`, `B4.4-3`) — teach slowly with an insolvency-firewall visual.
   - *Core points taught (`B4.4f1`–`B4.4f6`):*
     - **Statutory finality (`B4.4f1`, `B4.4f3`):** Both **gross** (e.g., RTGS) and **netting** (e.g., NEFT/CTS/UPI) settlements determined under RBI-approved procedures (and loss-distribution rules) are **final and irrevocable**, overriding **BR Act 1949, Companies Act 2013, and IBC 2016**.
     - **Collateral & CCP insolvency (`B4.4f4`, `B4.4f5`):** Insolvency does NOT affect a system provider's right to appropriate participant collateral (s. 23(4)). On **CCP insolvency**, CCP-participant obligations (incl. future-dated) are determined forthwith as final and irrevocable (s. 23(5)); liquidator cannot reopen them and must **return excess collateral** to participants (s. 23(6)).
     - **Customer funds protection (`B4.4f2`, `B4.4f4`, `B4.4f6`, s. 23A):** Customer funds collected by a provider (e.g., PPI/payment aggregator) must be kept in a **separate account with a scheduled commercial bank** (and/or RBI-specified **liquid assets**, `B4.4f6`); customers hold a **first and paramount charge**, and funds cannot be used for any purpose other than discharging customer payment liabilities (s. 23A(2)).



4. **Step 4 — Criminal Offences: Dishonoured EFT (s. 25) and Section 26 Offence Matrix + Cognizance**

   - *Link from Step 3:* Now Leelavathi answers Jacinta's bounced NACH debit and lists the exact criminal penalties in ss. 25–28.
   - *Depth:* **Asked regularly** (`B4.3-1`, `B4.3-2`, `B4.3-3`) — teach as one crisp comparison table contrasting s. 25 vs s. 26(1)/(5) vs s. 26(2) vs s. 26(3)/(6) vs s. 26(4).
   - *Core points taught (`B4.3f3`, `B4.3f6`, `B4.3f12`–`B4.3f17`):*
     - **EFT dishonour (`B4.3f3`, s. 25):** Insufficient funds on ECS/NACH/standing instruction → up to **2 years prison** OR fine up to **2x amount** OR both; **NI Act Ch. XVII** (30-day notice, 15-day pay window) applies.
     - **Unauthorised operation / breach / RBI direction default / unpaid s. 30 penalty (`B4.3f6`, `B4.3f15`, ss. 26(1) & 26(5)):** **1 month to 10 years prison** OR fine up to **₹1 crore** OR both + up to **₹1 lakh/day** continuing.
     - **Materially false statement (`B4.3f12`, s. 26(2)):** Up to **3 years prison AND fine ₹10 lakh to ₹50 lakh** *(not compoundable!)*.
     - **Failure to furnish returns / inspection answers / residual offence (`B4.3f13`, ss. 26(3) & 26(6)):** Fine up to **₹10 lakh + ₹25,000/day** continuing.
     - **Unlawful disclosure under s. 22 (`B4.3f14`, s. 26(4)):** Up to **6 months prison** OR fine up to **₹5 lakh or twice damages (whichever is higher)** OR both.
     - **Company liability & cognizance (`B4.3f16`, `B4.3f17`, ss. 27–28):** "Company" includes **partnership firms/associations** (s. 27). Cognizance ONLY on written complaint by duly authorised **RBI officer** — **EXCEPT s. 25 EFT dishonour**, where the **aggrieved person** may complain; no court below **MM or JMFC** shall try.



5. **Step 5 — RBI Civil Penalty (s. 30, Doubled Jan 2024), Recovery Tools, Compounding (s. 31, Jan 2025 Framework) & Overriding Effect**

   - *Link from Step 4:* Beside criminal courts, RBI can impose civil monetary penalties directly — and two major 2024–2025 updates changed the numbers!
   - *Depth:* **Major 2024–2025 updates** (`B4.3f4`, `B4.3f5`, `B4.3f18`–`B4.3f20`) — teach slowly with worked Sum 1 below.
   - *Core points taught:*
     - **s. 30 civil penalty (`B4.3f4`):** Doubled w.e.f. **22 January 2024** (Jan Vishwas Act, 2023) from old ₹5 lakh to **₹10 lakh** (or **twice** the quantifiable amount) + **₹25,000/day** continuing; payable within **30 days** (`B4.3f5`).
     - **Recovery tools (`B4.3f18`):** RBI may (a) **directly debit** defaulter's current account or liquidate securities (s. 30(4)), (b) apply to principal Civil Court for decree-enforceable certificate (s. 30(3),(5)), OR (c) issue a **third-party garnishee notice** (s. 33).
     - **Compounding (`B4.3f5`, `B4.3f19`, s. 31 & 30 Jan 2025 RBI Framework):** Disposed within **6 months**; **25% lower** than calculated penalty, but **+50% surcharge** if repeated within **5 years**. **Bar (`B4.3f19`):** Offences punishable with imprisonment only, or imprisonment **AND** fine (e.g., **s. 26(2)** false statements) **cannot be compounded**.
     - **Overriding effect (`B4.3f20`):** PSS Act overrides anything inconsistent in any other law.



6. **Step 6 — RBI Regulation-Making Power (s. 38) & Parliament Laying (30 Days)**

   - *Link from Step 5:* Finally, Yusuf notes how RBI frames operational rules like the PRB Regulations, 2025.
   - *Depth:* **Syllabus / card** (`B4.5f1`–`B4.5f4`) — crisp 3-line summary.
   - *Core points taught:*
     - **Scope (`B4.5f1`, `B4.5f2`):** s. 38(2) covers PRB meetings/quorum (PRB Regulations, 2025 eff. 20 May 2025), Form A & fees, authorisation certificate, payment standards, and return intervals.
     - **Parliament laying & effective date (`B4.5f3`, `B4.5f4`):** Forwarded to Central Govt and laid before each House for **30 session days** (spanning one or successive sessions; modification/annulment is prospective). May specify an earlier or later effective date, provided **NOT earlier than 12 August 2008** (commencement of PSS Act).

## 4. Confusions (5 Pairs)

1. **s. 26(1) Criminal Penalty vs s. 30 RBI Civil Penalty (`B4.3f6`, `B4.3f4`):** s. 26(1) (unauthorised operation) = **1m–10 yrs prison / ₹1 crore + ₹1L/day**; s. 30 (RBI civil penalty, w.e.f. 22 Jan 2024) = **₹10 lakh (or 2x) + ₹25,000/day** *(old 2023 textbook trap: ₹5 lakh)*.
2. **s. 11 System-Change Notice (30 Days) vs RBI Objection & Provider Reply (2 Weeks Each) (`B4.3f1`, `B4.3f9`):** Participants get **30 days' notice**; RBI gets **2 weeks** to object; provider gets **2 weeks** (not 30 days) to reply.
3. **Who Files Complaint: General PSS Offences vs s. 25 EFT Dishonour (`B4.3f17`):** General PSS offences require a written complaint by an **RBI officer**; **s. 25 EFT dishonour** may be filed by the **aggrieved person**.
4. **Compoundable vs Non-Compoundable PSS Offences (`B4.3f19`, `B4.3f12`):** Offences punishable with imprisonment **AND** fine (like **s. 26(2)** false statements: up to 3 yrs + ₹10L–₹50L) **cannot be compounded** under s. 31.
5. **s. 10A 2026 Zero-Charge Modes (`B4.3f8`):** Under S.O. 5067(E) of 14 Sep 2026, zero-charge applies to **RuPay debit cards** and **UPI / UPI QR up to ₹2,000** (no longer tied to ITA 1961 s. 269SU).

## 5. Mind Map

- **Centre:** `RBI Control, Netting & Penalties (B15)`
  - **Supervision & s.10A**
    - `s.10–18: standards, inspect, direct`
    - `s.10A (2026): RuPay, UPI ≤₹2k`
    - `s.11: 30d notice, 2w/2w`
    - `s.22(2): BBE Act 2026`
    - `Disputes: 3-panel → RBI → CG`
  - **Finality & Escrow**
    - `s.23: gross & net final`
    - `Overrides BR, Cos, IBC`
    - `CCP insolvency: return excess`
    - `s.23A: SCB escrow + paramount`
  - **Offences & Penalties**
    - `s.25 EFT: 2yr / 2x`
    - `s.26(1)/(5): 1m–10yr / ₹1Cr`
    - `s.26(2): 3yr AND ₹10L–50L`
    - `s.30 (2024): ₹10L / 2x + 25k/d`
    - `s.31 (2025): -25% / +50% 5yr`
  - **Regulations (s.38)**
    - `PRB Regs: 20 May 2025`
    - `30 session days Parliament`
    - `Not before 12 Aug 2008`

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — Section 30 Civil Penalty + January 2025 Compounding Discount (-25%) vs Repeat Surcharge (+50%)

- **Problem:** A payment system provider commits a quantifiable contravention involving **₹8,00,000**. Compute (a) maximum s. 30 base penalty, (b) first-time compounding amount under the Jan 2025 RBI Framework, and (c) repeat compounding amount if repeated within 5 years.
  - *Check 1 (Calculator):*
    - (a) Base s. 30 cap = `max(₹10,00,000, 2 × ₹8,00,000) =` **₹16,00,000** (`B4.3f4`).
    - (b) First-time compounding (-25%): `1600000 × 75 ÷ 100 =` **₹12,00,000** (`B4.3f5`).
    - (c) Repeat within 5 years (+50%): `1600000 × 150 ÷ 100 =` **₹24,00,000** (`B4.3f5`).
  - *Check 2 (Reverse check):* `1600000 − (1600000 × 25 ÷ 100) = 1600000 − 400000 = ₹12,00,000`; `1600000 + (1600000 × 50 ÷ 100) = 1600000 + 800000 = ₹24,00,000`.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Nagpur QuickSettle Systems Pvt Ltd (Nagpur, Maharashtra)

**Nagpur QuickSettle Systems Pvt Ltd** (director **Shrikant Deshmukh**) operates an RBI-authorised prepaid payment system with customer funds parked in a separate escrow account at **Vidarbha Scheduled Bank**. Four events occur:

1. Nagpur QuickSettle charges merchants a ₹15 fee on **₹1,200 UPI QR code** transactions in October 2026.
2. It modifies its settlement structure after giving participants only **10 days' notice** and without prior RBI approval.
3. Separately, merchant **Wardha Cotton Mills**'s **₹6,00,000 NACH electronic debit** bounces for insufficient funds.
4. Nagpur QuickSettle later faces a winding-up petition; its liquidator tries to seize customer funds in the Vidarbha Scheduled Bank escrow account to pay general creditors and tries to reopen the prior day's completed net settlement batch.

**Questions (1 mark each):**

1. Is Nagpur QuickSettle's ₹15 fee on ₹1,200 UPI QR transactions lawful under PSS Act s. 10A as amended in 2026? *(Answer: **No** — under amended s. 10A and **S.O. 5067(E) of 14 Sep 2026**, no charge may be imposed on UPI/UPI QR transactions up to ₹2,000 or RuPay debit cards, `B4.3f8`.)*
2. What notice and approval rules did Nagpur QuickSettle breach under s. 11? *(Answer: Required **prior RBI approval** and at least **30 days' prior notice** to participants; RBI has 2 weeks to object and provider has 2 weeks to reply, `B4.3f1`, `B4.3f9`.)*
3. What criminal punishment applies to Wardha Cotton Mills's ₹6,00,000 bounced NACH debit under s. 25, and who may file the complaint? *(Answer: Up to **2 years prison** or fine up to **₹12,00,000** (2x) or both, with NI Act Ch. XVII 30-day notice/15-day pay window applying (`B4.3f3`); the **aggrieved person** may file the complaint (`B4.3f17`).)*
4. Can the liquidator reopen the prior day's completed net settlement batch under IBC/Companies Act? *(Answer: **No** — under **s. 23**, RBI-approved gross and netting settlements are **final and irrevocable**, overriding BR Act, Companies Act, and IBC, `B4.4f1`, `B4.4f3`.)*
5. Can the liquidator take customer funds from the Vidarbha Scheduled Bank escrow account for general creditors? *(Answer: **No** — under **s. 23A**, customers have a **first and paramount charge** over those funds, usable only to discharge customer payment liabilities, `B4.4f2`, `B4.4f4`.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. *(Direct rule — `B4.3f6`, `B4.3f15`)* What is the criminal punishment under PSS Act s. 26(1) for operating a payment system without RBI authorisation, and does failing to pay a s. 30 penalty within 30 days attract the same s. 26(5) punishment? *(Answer: **1 month to 10 years prison**, or fine up to **₹1 crore**, or both + **₹1 lakh/day** continuing; **Yes**, s. 26(5) carries the same sanction for unpaid s. 30 penalties.)*
2. *(4-statement MCQ — `B4.3f12`, `B4.3f14`, `B4.3f19`, `B4.3f18`)* Which statement is **CORRECT** under the PSS Act, 2007? (A) Wilful false statements under s. 26(2) are compoundable by RBI. (B) Unlawful s. 22 disclosure carries a flat ₹5 lakh cap regardless of damages. (C) RBI may recover unpaid s. 30 penalties by directly debiting the defaulter's current account or issuing third-party garnishee notices. (D) Partnership firms are excluded from s. 27 company liability. *(Answer: **C**.)*
3. *(Direct rule — `B4.3f2`)* Outline the 3-tier dispute escalation under PSS Act s. 24 when two payment system participants disagree, and state who decides if RBI itself is a party. *(Answer: Panel of **≥ 3 non-party participants** → **RBI** (final & binding) → **Central Govt (≥ Joint Secretary)** if RBI is a party.)*
4. *(Direct rule — `B4.4f5`, `B4.4f6`)* On insolvency of a Central Counter Party (CCP), what happens to excess participant collateral after appropriation, and what liquid-asset requirement can RBI impose under s. 23A? *(Answer: Liquidator must **return excess collateral** to participants (`B4.4f5`); RBI may require maintaining **liquid assets** equal to an RBI-specified percentage of outstanding customer collections (`B4.4f6`).)*
5. *(Direct rule — `B4.3f11`, `B4.5f3`, `B4.5f4`)* Which updated evidence law applies to payment system provider records from 1 October 2026 under s. 22(2), for how many session days must s. 38 RBI regulations be laid before Parliament, and what is the earliest date they can take effect? *(Answer: **Bankers' Books Evidence Act, 2026**; **30 session days**; not earlier than **12 August 2008**.)*

## 8. Homework

Jacinta now wants a term loan from Kumaradhara Bank to expand her cold-storage factory, offering her Malpe factory land as security by depositing her original sale deed at the branch. Ask yourself: **which of the six Transfer of Property Act mortgages is she creating, must it be registered, and what happens if she later executes a registered mortgage on the same land at another bank?** *(Answered in B16's opening.)*

## Machine-Check CSV (B15)

```
lesson,step,fids,qids
B15,1,B4.3f1 B4.3f7 B4.3f8 B4.3f9,B4.3-5
B15,2,B4.3f2 B4.3f10 B4.3f11,
B15,3,B4.4f1 B4.4f2 B4.4f3 B4.4f4 B4.4f5 B4.4f6,B4.4-1 B4.4-2 B4.4-3
B15,4,B4.3f3 B4.3f6 B4.3f12 B4.3f13 B4.3f14 B4.3f15 B4.3f16 B4.3f17,B4.3-1 B4.3-2 B4.3-3
B15,5,B4.3f4 B4.3f5 B4.3f18 B4.3f19 B4.3f20,
B15,6,B4.5f1 B4.5f2 B4.5f3 B4.5f4,
```

---

# B16 — Land as security: the mortgage and the title deeds (`B5.1`, `B5.2`, `B5.3`)

## 1. Goal & Opening

- **Goal:** Equip a branch officer to classify all six mortgages under TPA s. 58, apply registration thresholds (s. 59), remedies (s. 67) and private-sale rules (s. 69), execute valid equitable mortgages (including *K.J. Nathan*'s 3 requisites, MOE, constructive deposit, and copy exceptions), and resolve priority battles between TPA s. 48/s. 78 and Registration Act s. 47.
- **Opening (Module B Story — Kumaradhara Bank, Malpe Harbour Branch, Udupi):** Starting the final arc of Module B ("Jacinta wants a loan: land, stock, a lien, a charge on her company", B16–B20) and answering B15's homework, Jacinta brings her Malpe factory land papers to Kumaradhara Bank: a municipal tax receipt, an encumbrance certificate, and a certified copy of her sale deed (leaving the original at home). Nikhil says *"Great! Tax receipts and a copy are enough for an equitable mortgage — and wait, if another bank registers a mortgage next week, won't their registered deed automatically beat our unregistered equitable mortgage?"* Leelavathi puts the folder down: *"Three classic credit-desk mistakes in one breath, Nikhil. Let's learn what a mortgage truly transfers, which papers count as title deeds, and why an earlier valid equitable mortgage beats a later registered one."*

## 2. Steps & 3. Depth

1. **Step 1 — What a Mortgage Is (TPA s. 58(a)) and the Uncloggable Right of Redemption (s. 60)**

   - *Link from Opening:* Before picking a mortgage type, Nikhil must know what Jacinta is transferring to the bank.
   - *Depth:* **Asked regularly** (`B5.1-2`, `B5.1-11`, `B5.1-15`) — crisp definition + right of redemption.
   - *Core points taught (`B5.1f1`, `B5.1f2`):*
     - **Definition (`B5.1f2`, s. 58(a)):** Transfer of an **interest** (NOT full ownership, except English mortgage proviso) in specific immoveable property to secure a loan, an **existing OR future debt**, or performance of an engagement giving rise to pecuniary liability (transferor = mortgagor, transferee = mortgagee).
     - **Right of redemption (`B5.1f1`, s. 60):** Anytime after principal becomes due, mortgagor has a statutory right to redeem on payment/tender — cannot be clogged (*"once a mortgage, always a mortgage"*).



2. **Step 2 — The Six Types of Mortgages under TPA s. 58**

   - *Link from Step 1:* Leelavathi lines up all six statutory mortgages on one counter sheet so Nikhil can spot each instantly.
   - *Depth:* **Asked very often** (`B5.1-1` x5, `B5.1-7`, `B5.1-10`, `B5.1-14`) — teach slowly with a 6-row comparison table (Possession? Personal liability? Key mark?).
   - *Core points taught (`B5.1f3`–`B5.1f8`):*
     - **Simple (`B5.1f3`):** No possession; personal covenant to pay; right to cause property to be sold via court.
     - **Conditional Sale (`B5.1f4`):** Ostensible sale becoming absolute on default / void on payment — **1929 proviso:** condition **MUST be in the SAME sale document** (separate deed = NOT a mortgage by conditional sale).
     - **Usufructuary (`B5.1f5`):** Possession delivered; mortgagee retains possession and appropriates rents/profits; **NO personal liability**.
     - **English (`B5.1f6`):** Personal covenant to repay on a **certain date** + **absolute transfer** subject to re-transfer proviso.
     - **Deposit of Title-Deeds / Equitable (`B5.1f7`, s. 58(f)):** Delivery of title deeds in **Calcutta, Madras, Bombay, or State Govt-notified town** with intent to create security. **Trap:** Notified-town rule applies to the **place of DEPOSIT of deeds**, NOT where the property is situated!
     - **Anomalous (`B5.1f8`):** Any mortgage not falling in the above five (combination); governed by deed contract, failing that local usage (s. 98).



3. **Step 3 — Registration Thresholds (s. 59), Remedies Matrix (s. 67), and Private Sale Without Court (s. 69)**

   - *Link from Step 2:* Once Nikhil names the mortgage, two operational questions follow: must it be registered, and how does the bank enforce on default?
   - *Depth:* **Asked regularly** (`B5.1-6`) + high-trap matrices — teach via two compact visual cards.
   - *Core points taught (`B5.1f9`–`B5.1f13`):*
     - **Registration (`B5.1f9`, `B5.1f10`, s. 59):** Principal **≥ ₹100** → every mortgage **OTHER THAN equitable mortgage (s. 58(f))** MUST be by registered instrument signed by mortgagor + attested by **at least 2 witnesses**. Principal **< ₹100** → registered instrument OR delivery of property — **EXCEPT a Simple Mortgage**, which MUST ALWAYS be registered even below ₹100 because no possession is delivered!
     - **Remedies matrix (`B5.1f11`, s. 67):** **Simple / Equitable / English** → Suit for **SALE** (never foreclosure for simple); **Conditional Sale** (or anomalous if deed allows) → **FORECLOSURE only** (not sale); **Usufructuary** → **NEITHER sale NOR foreclosure**.
     - **Private sale without court (`B5.1f12`, `B5.1f13`, s. 69 — outside SARFAESI):** Valid ONLY in **3 cases**: (a) English mortgage between non-Hindus/non-Muslims/non-Buddhists, (b) deed confers power & mortgagee is Government, (c) deed confers power & property is in Calcutta, Madras, Bombay, or notified town. **Two triggers (`B5.1f13`):** 3 months unpaid principal after written notice, OR **≥ ₹500 interest** in arrear and unpaid for **3 months**.



4. **Step 4 — Equitable Mortgage Deep Dive: s. 96, *K.J. Nathan* Requisites, Constructive Deposit, MOE & What Is NOT a Title Deed**

   - *Link from Step 3:* Banks love equitable mortgages (no compulsory TPA registration, lower stamp cost, borrower keeps possession) — so Leelavathi tests Jacinta's folder against Supreme Court case law.
   - *Depth:* **Asked very often** (`B5.1-3`, `B5.1-5`, `B5.1-8`, `B5.1-9` x2, `B5.1-12`, `B5.2-1`) — teach slowly, calling out the wrong printed key on `B5.1-5`.
   - *Core points taught (`B5.1f15`, `B5.2f1`–`B5.2f5`):*
     - **s. 96 footing (`B5.2f1`):** All TPA provisions for a simple mortgage apply to an equitable mortgage.
     - ***K.J. Nathan v. S.V. Maruthi Rao*** **(AIR 1965 SC 430, `B5.2f3`):** **3 essential requisites**: (i) **debt** (existing or future), (ii) **deposit of title deeds**, and (iii) **intention** that the deeds shall be security for the debt. *(Wrong recalled key callout `B5.1-5`:* notified-town rule applies to place of **deposit**, NOT property location, and neither registration nor express written agreement is required under TPA s. 59.)*
     - **Constructive deposit (`B5.2f4`):** If the bank already holds the deeds for an earlier loan, parties may simply agree to hold them for a new/extended loan without physical hand-back and re-delivery.
     - **Memorandum of Entry — MOE (`B5.1f15`):** Records a *past* deposit of title deeds. Exempt from compulsory registration under Registration Act, 1908 if it merely records the past deposit without embodying contract terms — **BUT** several States mandate stamp duty or Notice of Intimation (NOI)/registration locally.
     - **Documents of title vs non-title papers (`B5.2f2`, `B5.2f5`):** True title deeds prove ownership transfer/vesting (sale deed, assignment deed, gift deed, partition deed). **Encumbrance certificates, tax receipts, revenue receipts, patta (after private transfer), and Village Officer certificates are NOT standalone documents of title** — corroborative only!



5. **Step 5 — Priority Showdown: TPA s. 48 & s. 78 vs Registration Act s. 47 Relation-Back**

   - *Link from Step 4:* Now Leelavathi answers Nikhil's second question using two exact date-line scenarios side by side ("same property, two dates, two winners").
   - *Depth:* **Asked often** (`B5.1-4`, `B5.1-13`, `B5.1-16`) — teach slowly with the two timeline sums below!
   - *Core points taught (`B5.1f14`, `B5.1f16`):*
     - **Rule 1 — TPA s. 48 (*qui prior est tempore potior est jure*, `B5.1f14`):** An **earlier valid equitable mortgage** (e.g., 29 Jan) **PREVAILS** over a **subsequently executed registered simple mortgage** (e.g., 31 Jan) — expressly saved by Registration Act s. 48 proviso. A prior mortgagee is postponed under **TPA s. 78** ONLY for **fraud, misrepresentation, or gross neglect**.
     - **Rule 2 — Registration Act s. 47 relation-back (`B5.1f16`):** A registered deed operates from its **DATE OF EXECUTION**, NOT its date of actual registration! Thus a mortgage **executed 28 Jan** (registered 11 Feb) relates back to 28 Jan and **BEATS** an intervening equitable mortgage created **1 Feb**.



6. **Step 6 — Originals vs Copies: The Three Exceptions Where a Certified/Registration Copy Suffices**

   - *Link from Step 5:* Finally, Leelavathi rejects Jacinta's certified copy because her original sale deed is sitting at home — and explains the ONLY three exceptions when a bank may accept a copy.
   - *Depth:* **High-value banking syllabus card** (`B5.3f1`–`B5.3f4`) — teach with a crisp 3-exception hook (**Lost, Co-donee, Court**).
   - *Core points taught:*
     - **General rule (`B5.3f1`):** A registration/certified copy is **NOT** ordinarily a document of title (owner could fraudulently pledge the original elsewhere).
     - **3 recognised exceptions (`B5.3f2`, `B5.3f3`, `B5.3f4`):** (1) **Original proved lost** and cannot be misused, with safeguards (affidavit/non-traceable proof); (2) **Original covers multiple donees/co-sharers** and is held by another co-donee (registration copy + tax receipts + written confirmation of intent); (3) **Original filed in Court** and therefore unavailable.

## 4. Confusions (5 Pairs)

1. **TPA s. 48 Priority vs Registration Act s. 47 Relation-Back (`B5.1f14`, `B5.1f16`):** Always compare **creation/execution dates**, not registration dates: earlier equitable (29 Jan) beats later-executed registered (31 Jan) under s. 48; earlier-executed registered (28 Jan, reg. 11 Feb) beats intervening equitable (1 Feb) under s. 47.
2. **Notified Town = Place of Deposit vs Location of Property (`B5.1f7`, `B5.1-5`):** Under TPA s. 58(f), the **deposit of title deeds** must happen in Calcutta, Madras, Bombay, or a State-notified town — the land itself can lie anywhere!
3. **Simple Mortgage < ₹100 vs Other Mortgages < ₹100 (`B5.1f9`, `B5.1f10`):** Below ₹100, other mortgages can be created by delivery of property, **BUT a Simple Mortgage MUST ALWAYS be registered** (no possession delivered).
4. **Remedies Matrix (`B5.1f11`):** Simple/Equitable/English → **Sale**; Conditional Sale → **Foreclosure only**; Usufructuary → **Neither sale nor foreclosure**.
5. **Title Deeds vs Corroborative Papers & Copies (`B5.2f2`, `B5.2f5`, `B5.3f1`–`f4`):** Sale/gift/partition deeds = title deeds; tax receipts/ECs = NOT title deeds; copies work ONLY if original is **lost**, with a **co-donee**, or **filed in Court**.

## 5. Mind Map

- **Centre:** `Mortgages & Title Deeds (B16)`
  - **Core & 6 Types (s.58)**
    - `Interest, not ownership`
    - `s.60: uncloggable redemption`
    - `Simple: no poss., sale`
    - `Cond. Sale: same deed, foreclose`
    - `Usufructuary: poss., neither`
    - `English: absolute + date`
    - `Equitable: deposit notified town`
    - `Anomalous: contract/usage`
  - **Registration & Sale**
    - `s.59: ≥₹100 reg + 2 wit`
    - `Simple <₹100: still registered`
    - `s.69 private sale: 3 cases`
    - `s.69 trigger: 3m / ₹500 int`
  - **Equitable & Priority**
    - `K.J. Nathan: debt+deed+intent`
    - `Constructive deposit valid`
    - `MOE: past deposit, State rules`
    - `TPA s.48: earlier equitable wins`
    - `Reg s.47: execution date rules`
    - `TPA s.78: fraud/gross neglect`
  - **Title Deeds & Copies**
    - `EC/tax receipt ≠ title`
    - `Copies: Lost / Co-donee / Court`

## 6. Sums (Date-Line Priority Check, Worked Twice)

### Sum 1 — Priority Timeline Check: TPA s. 48 vs Registration Act s. 47

- **Scenario A (TPA s. 48):** Bank X takes a valid equitable mortgage on **10 March 2026**. Bank Y executes and registers a simple mortgage on **15 March 2026**.
  - *Check 1:* Effective dates: Bank X = `10 Mar 2026`; Bank Y = `15 Mar 2026`. `10 Mar < 15 Mar` → **Bank X (equitable mortgage) wins** under TPA s. 48 (unless s. 78 fraud/gross neglect).
  - *Check 2:* Registration Act s. 48 proviso expressly saves Bank X's prior equitable mortgage.
- **Scenario B (Registration Act s. 47):** Bank Z **executes** a simple mortgage on **8 March 2026**, Bank X creates an equitable mortgage on **10 March 2026**, and Bank Z **registers** its deed on **18 March 2026**.
  - *Check 1:* Under Registration Act s. 47, Bank Z's registered deed relates back to execution date = `8 Mar 2026`. Compare `8 Mar` vs `10 Mar` → **Bank Z wins**!
  - *Check 2:* Never compare `18 Mar` (registration date) against `10 Mar`; always compare `8 Mar` (execution date) against `10 Mar`.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Madurai Agro-Cold Storage (Madurai, Tamil Nadu)

**Senthil Kumar**, proprietor of **Madurai Agro-Cold Storage**, owns land in Madurai (non-notified village outside city limits). Four events happen around his land financing:

1. Senthil travels to **Chennai** (a notified town) and deposits his original sale deed with **Vaigai Bank** on **10 March 2026** with clear intention to secure a ₹40 lakh loan; the branch records a Memorandum of Entry (MOE) of the past deposit.
2. Earlier, on **8 March 2026**, Senthil had executed a simple mortgage deed on the same land in favour of **Pandyan Bank**, which Pandyan Bank got registered on **18 March 2026**.
3. Later, on **15 March 2026**, Senthil executes and registers another simple mortgage on the same land in favour of **Chola Finance**.
4. For a separate ₹15 lakh loan on a family-gifted plot whose single original gift deed is held by his brother (co-donee), Senthil offers a **registration copy** of the gift deed supported by tax receipts and written confirmation of intent.

**Questions (1 mark each):**

1. Is Vaigai Bank's equitable mortgage invalid because the mortgaged land lies in a non-notified village outside Chennai? *(Answer: **No** — valid! Under TPA s. 58(f), the notified-town requirement applies to the **place of deposit of deeds** (Chennai), NOT where the property is situated, `B5.1f7`.)*
2. Between **Pandyan Bank** (executed 8 March, registered 18 March) and **Vaigai Bank** (equitable mortgage 10 March), who gets first priority? *(Answer: **Pandyan Bank** — under **Registration Act s. 47**, a registered deed operates from its **date of execution (8 March)**, beating Vaigai Bank's 10 March equitable mortgage, `B5.1f16`.)*
3. Between **Vaigai Bank** (equitable mortgage 10 March) and **Chola Finance** (registered mortgage executed 15 March), who gets priority? *(Answer: **Vaigai Bank** — under **TPA s. 48** and Registration Act s. 48 proviso, an earlier valid equitable mortgage prevails over a subsequently executed registered mortgage unless TPA s. 78 fraud/misrepresentation/gross neglect applies, `B5.1f14`.)*
4. Must Vaigai Bank's MOE (merely recording a past deposit without contract terms) be compulsorily registered under central law? *(Answer: **No** under Registration Act, 1908 central law — though applicable **State stamp duty / Notice of Intimation** rules must still be checked, `B5.1f15`.)*
5. Can Senthil create a valid equitable mortgage on the family-gifted plot using a registration copy when the common original gift deed is held by his co-donee brother? *(Answer: **Yes** — co-donee holding the common original deed (with tax receipts & written confirmation of intent) is one of the three recognised copy exceptions, `B5.3f3`.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. *(Direct rule — `B5.1f4`, `B5.1f5`, `B5.1f11`)* State the mandatory 1929 proviso for a Mortgage by Conditional Sale, and contrast its statutory remedy under s. 67 with that of a Usufructuary Mortgage. *(Answer: Condition must be embodied in the **same sale document**; Conditional Sale remedy = **Foreclosure only**; Usufructuary Mortgage = **neither sale nor foreclosure**.)*
2. *(Trap — `B5.1f9`, `B5.1f10`)* A Simple Mortgage secures a principal loan of only **₹80**. Can it be created orally without registration since the principal is below ₹100? *(Answer: **No** — under TPA s. 59, a **Simple Mortgage** must ALWAYS be registered even below ₹100 because possession is not delivered.)*
3. *(Direct rule — `B5.1f12`, `B5.1f13`)* Outside SARFAESI Act, list the 3 narrow situations where private sale without court intervention is valid under TPA s. 69, and the two default triggers before exercising it. *(Answer: (a) English mortgage between non-Hindus/non-Muslims/non-Buddhists, (b) Government mortgagee with deed power, (c) deed power + property in Calcutta/Madras/Bombay/notified town; triggers: **3 months** principal default after written notice OR **≥ ₹500 interest** unpaid for **3 months**.)*
4. *(Direct rule — `B5.2f3`, `B5.2f4`, `B5.2f5`)* Name the landmark Supreme Court case laying down the 3 requisites of an equitable mortgage, explain "constructive deposit", and state whether an encumbrance certificate + tax receipt alone create an equitable mortgage. *(Answer: **K.J. Nathan v. S.V. Maruthi Rao** (AIR 1965 SC 430); constructive deposit = bank already holds deeds and parties agree to hold them for a new/extended loan; **No**, EC/tax receipts are NOT documents of title.)*
5. *(Direct rule — `B5.3f1`, `B5.3f2`, `B5.3f4`)* Why is a certified copy ordinarily rejected for an equitable mortgage, and name the other two exceptions (besides co-donee) where a certified copy creates a valid equitable mortgage. *(Answer: Owner could still hold/pledge the original deed fraudulently; exceptions: (1) **original proved lost** with affidavit/non-traceable safeguards, (2) **original filed in Court**.)*

## 8. Homework

Now that Jacinta's factory land is mortgaged, she asks Kumaradhara Bank for a working-capital cash credit limit against her frozen-fish inventory, cold-storage machinery, and fixed deposits. Ask yourself: **what separates a pledge, hypothecation, general banker's lien, and right of set-off — and when must a company register a charge with the ROC?** *(Answered in B17's opening.)*

## Machine-Check CSV (B16)

```
lesson,step,fids,qids
B16,1,B5.1f1 B5.1f2,B5.1-2 B5.1-11 B5.1-15
B16,2,B5.1f3 B5.1f4 B5.1f5 B5.1f6 B5.1f7 B5.1f8,B5.1-1 B5.1-7 B5.1-10 B5.1-14
B16,3,B5.1f9 B5.1f10 B5.1f11 B5.1f12 B5.1f13,B5.1-6
B16,4,B5.1f15 B5.2f1 B5.2f2 B5.2f3 B5.2f4 B5.2f5,B5.1-3 B5.1-5 B5.1-8 B5.1-9 B5.1-12 B5.2-1
B16,5,B5.1f14 B5.1f16,B5.1-4 B5.1-13 B5.1-16
B16,6,B5.3f1 B5.3f2 B5.3f3 B5.3f4,
```

---

## Closing Notes (BRBL_PLAN_B6 — B14, B15, B16)

### NUMBERS WE ADDED (for reuse in B17–B20)

- **B14 (Sum 1):** Sample retail clearing house equity **₹120 crore** (PSU banks ₹57 crore = 47.5% vs required 51% = ₹61.20 crore, shortfall ₹4.20 crore); Form A fee ₹10,000 (+18% GST = ₹11,800).
- **B15 (Opening & Sum 1):** Shopkeeper's ₹1,500 UPI QR fee query (barred under Sep 2026 s. 10A notification); s. 30 quantifiable contravention **₹8,00,000** → base cap **₹16,00,000** → first-time compounding (-25%) **₹12,00,000** / 5-year repeat (+50%) **₹24,00,000**.
- **B16 (Sum 1):** Priority date-line drill (8 March execution / 10 March equitable / 15 March registered / 18 March registration).

### Forward-Dependency & Class-Load Check

- **Does any class need something taught later?** B14 briefly references Account Payee crossing (`B4.1f13`, already taught in B09–B10) and s. 23 netting finality (taught immediately in B15); B16's s. 69 private-sale rule notes SARFAESI Act s. 13 as a brief signpost to Module C. No forward gaps block any of B14–B16.
- **Is any class too full or too thin?** All three classes are cleanly sized under the 35-fact split threshold: **B14** (21 facts / 11 questions), **B15** (30 facts / 7 questions — rich in 2024–2026 statutory updates), and **B16** (25 facts / 17 questions).
