# BRBL_PLAN_C3 r1 (Part 1 of 1 — C06 & C07)
*Class plans for CAIIB BRBL (Banking Regulations and Business Laws), Module C: C06 to C07*

## Input File Row Count & Last ID Verification
- `C06_facts.csv`: **47 rows**, last ID **`C6.2f6`** (matches pack specification: 47 rows, last `C6.2f6`).
- `C06_questions.csv`: **41 rows**, last ID **`C16.15-12`** (matches pack specification: 41 rows, last `C16.15-12`).
- `C07_facts.csv`: **39 rows**, last ID **`C6.7f3`** (matches pack specification: 39 rows, last `C6.7f3`).
- `C07_questions.csv`: **28 rows**, last ID **`C6.7-3`** (matches pack specification: 28 rows, last `C6.7-3`).

---

# C06 — Notice, possession, sale: how the bank takes the security
*(CAIIB BRBL · Module C · `BRBL_PLAN_C3` r1)*

## 1. Goal & Opening

- **Goal:** Show how a secured creditor enforces a charged asset without a civil court — from the 60-day `s. 13(2)` demand notice and 15-day `s. 13(3A)` reply, through `s. 13(4)` possession / CMM–DM `s. 14` order and sale, to the `s. 13(7)` order of payment — while naming the key statutory definitions only as the file needs them.
- **Opening (Raichur office of Kumaradhara Bank — answering C05's Homework):**
  Savitri places Shivappa's **Krishna Rice Mills** file open on the desk between herself and Imran. The secured term loan is **₹100 lakh**, and the account became an NPA on **1 July 2025**. Imran reaches straight for a lock and a newspaper clipping, ready to visit the mill gate. Savitri stops him with her rule: *"First be fair, then be quick."*
  - **What has happened in the file:** Default is confirmed, the account is NPA as of **1 July 2025**, and Kumaradhara Bank is an eligible secured creditor. Fathima confirms the mortgage and charge papers are in the folder.
  - **Answering C05's Homework:** Before stepping onto the mill premises, Savitri must serve a **written 60-day demand notice under `s. 13(2)`** stating exactly **(a) the amount payable** and **(b) the secured assets intended to be enforced** (`s. 13(3)`). If Shivappa submits any representation or objection, Kumaradhara Bank cannot ignore it or send a bare refusal — it must **consider it and communicate reasons for non-acceptance in writing within 15 days of receipt** (`s. 13(3A)`). Only after the 60 days expire (and any objection has received its reasoned reply) may the bank proceed to `s. 13(4)` enforcement measures.

*(Story reminder: Rukmini's micro-enterprise jute-bag shed supplies the mill; Shivappa is an honest man hit by two bad seasons and an unpaid buyer. No threats, no shaming.)*

## 2. Steps (8 Steps)

*(Definitions are spread across Steps 1 and 2 where Shivappa's file physically needs each word — never stacked as a glossary list.)*

### Step 1 — Who is in the file, and what backs the loan?
*Link from Opening:* Before Savitri types a single line of the `s. 13(2)` notice, Imran must know *who* may send it, *who* receives it, and *which paper* gives the bank power to touch the mill.
- **In Shivappa's hand:** Savitri lifts four items from the file folder — the bank's sanction letter (**secured creditor**), Shivappa's loan + his brother's personal guarantee (**borrower**), the deposit of title deeds over the mill plot (**security agreement**), and the right it gives the bank over the mill (**security interest**).
- **Rules covered:**
  - **Secured creditor** (`C4.23f1`, `C4.23f2`): any bank/FI (or consortium/group), debenture trustee appointed by a bank/FI, ARC (direct or as trustee), SEBI-registered debenture trustee for secured debt securities (added by Act 44 of 2016), or other trustee holding securities for a bank/FI.
  - **Borrower** (`C4.6f1`, `C4.6f2`): principal debtor + any guarantor + any third-party mortgagor/pledgor; post-Act 44 of 2016 also includes an ARC borrower post-acquisition and an issuer of debt securities. *(Contrast: `obligor` under `s. 2(1)(q)` is broader.)*
  - **Security interest** (`C4.25f1`, `C4.25f2`): right, title, or interest of any kind upon property created in favour of a secured creditor — **excluding** those specified in `s. 31` (agricultural land, pledges, aircraft, vessels, loans ≤ ₹1 lakh). Act 44 of 2016 brought hire-purchase, financial lease, conditional sale, and unpaid-price intangible assignments/licences inside `security interest` (omitting old `s. 31(e)`).
  - **Security agreement** (`C4.21f1`, `C4.21f2`): any agreement, instrument, document, or arrangement creating a security interest — expressly **including an equitable mortgage by deposit of title deeds**.

### Step 2 — What property is charged, and how is it held?
*Link from Step 1:* Now that Imran knows who is bound and which paper creates the bank's right, he asks which things inside Krishna Rice Mills actually count as collateral — the land, the paddy stock, the rice-milling machines, or the warehouse receipt?
- **In Shivappa's hand:** The mill building (**immovable property**), the trademarked rice brand (**intangible property**), a warehouse receipt for stored paddy (**negotiable document**), and the milling machinery staying inside the mill (**hypothecation**, NOT pledge).
- **Rules covered:**
  - **Property** (`C4.17f1`, `C4.17f2`): immovable, movable, any debt/right to receive payment (secured or unsecured), existing/future receivables, **and intangibles** (know-how, patent, copyright, trademark, licence, franchise, or prescribed business/commercial rights notified by Central Govt in consultation with RBI — qualifier added by Act 44 of 2016).
  - **Negotiable document** (`C4.17f3`, `s. 2(1)(na)`, Act 44 of 2016): document embodying a right to delivery of **tangible assets** (e.g., warehouse receipt, bill of lading) — not a money claim like a cheque/promissory note.
  - **Secured asset** (`C4.22f1`, `C4.22f2`): the **property** on which security interest is created (`s. 2(1)(zc)`). Contrast with **secured debt** (`s. 2(1)(ze)`), the liability backed by it.
  - **Hypothecation** (`C4.13f1`, `C4.13f2`, `C4.13f3`, `s. 2(1)(n)`): charge on **movable property** (existing or future) **without delivery of possession**, including a **floating charge** and its **crystallisation** into a fixed charge. Never applies to immovable property. Contrast with **pledge** (`s. 172` Contract Act, *with* delivery, excluded by SARFAESI `s. 31(b)`).

### Step 3 — The 60-day demand notice and the transfer freeze
*Link from Step 2:* With the exact secured assets listed on paper, Savitri drafts the notice that starts the statutory clock and stops Shivappa from quietly selling off the mill.
- **Ordered road (Stage 1 of Notice → Objection → Possession → Sale):**
  - *Memory hook:* **"N-O-P-S"** — **N**otice (60 days) → **O**bjection & Reply (15 days) → **P**ossession (`s. 13(4)` / `s. 14`) → **S**ale & **W**aterfall (`s. 13(7)`).
- **Rules covered:**
  - **No court needed** (`C6.1f9`, `s. 13(1)`): operates *notwithstanding* `ss. 69` and `69-A` of the Transfer of Property Act, 1882 (does not override Contract Act pledges).
  - **60-day demand notice** (`C6.1f1`, `C6.1f3`, `s. 13(2)`): written notice to the NPA borrower giving **60 days** to discharge liabilities in full. *(2016 proviso exception: NPA classification is NOT required for debt securities.)*
  - **Mandatory notice contents** (`C6.1f10`, `s. 13(3)`): must state **(a) amount payable** and **(b) exact secured assets intended to be enforced**. A vague general demand fails `s. 13(3)`.
  - **Transfer freeze** (`C6.1f20`, `s. 13(13)`): after receiving the `s. 13(2)` notice, Shivappa may **not** transfer (sell, lease, etc.) any listed secured asset without the bank's prior written consent — **except in the ordinary course of business** (e.g., selling bagged rice stock).
  - **Substituted service** (`C6.1f22`, Rule 3(1) proviso): only if the borrower **avoids service** or normal service cannot be effected → affix demand notice on outer door/conspicuous part **AND** publish contents in **2 leading newspapers (one vernacular)** with sufficient local circulation. **No "within 6 months" deadline exists.**

### Step 4 — Shivappa replies: the 15-day reasoned answer
*Link from Step 3:* Two weeks after the notice lands at Krishna Rice Mills, Shivappa writes back disputing part of the interest calculation. Imran asks: "Can we just ignore it until day 60?" Savitri shakes her head.
- **Ordered road (Stage 2 of N-O-P-S):** **O**bjection & **15-day reasoned reply** (`s. 13(3A)`).
- **Rules covered:**
  - **15-day duty** (`C6.1f2`, `C6.1f4`): if the borrower sends any representation or objection to the `s. 13(2)` notice, the secured creditor must **consider it and communicate reasons for non-acceptance within 15 days of receipt**. *(Amendment trap: Act 30 of 2004 originally said "one week"; Act 44 of 2016 changed it to **15 days**.)*
  - **No DRT gate yet:** a rejection reply under `s. 13(3A)` does **not** give the borrower a right to apply to DRT under `s. 17` (that right comes only after a `s. 13(4)` measure — covered in C07).

### Step 5 — Stepping in: `s. 13(4)` measures, consortium 60% rule, and Rule 8 symbolic possession
*Link from Step 4:* Day 60 passes. Shivappa has not paid in full, and his objection received a reasoned reply inside 15 days. Now Savitri shows Imran the lawful doors open under `s. 13(4)` — and how the bank actually takes symbolic possession of a rice godown.
- **Ordered road (Stage 3 of N-O-P-S):** **P**ossession / enforcement measure (`s. 13(4)` + Rule 8).
- **Rules covered:**
  - **`s. 13(4)(b)` business-takeover provisos** (`C6.1f11`): lease/assignment/sale of the *borrower's business* applies only where a **substantial part** of the business is held as security; if **severable**, takeover is limited to the part relatable to the security.
  - **Manager & third-party debt notice** (`C6.1f12`, `s. 13(4)(c)–(d)` & `s. 13(5)`): bank may appoint a manager, or serve written notice on a third party who owes money to the borrower (e.g., Shivappa's unpaid rice buyer). Payment by that third party to the bank gives a **valid discharge** as if paid to Shivappa.
  - **Consortium 60% rule** (`C6.1f6`, `C6.1f17`, `s. 13(9)`): if multiple secured creditors finance the asset, `s. 13(4)` enforcement requires consent of creditors holding **≥ 60% in value** outstanding as on a record date (lowered from 75% by Act 1 of 2013). *Drafting trap:* Explanation (a) on "record date" **still reads three-fourth (75%)**.
  - **Direct route to guarantor / pledge** (`C6.1f19`, `s. 13(11)`): bank may proceed against a **guarantor** or sell **pledged assets** directly without first exhausting mortgaged property under `s. 13(4)(a)–(d)`.
  - **Symbolic possession of immovable property** (`C6.1f23`, `C6.1f24`, Rule 8(1)–(2)): Authorised officer must **(1)** deliver possession notice in **Appendix IV** to the borrower, **(2)** affix it on the outer door/conspicuous place, and **(3)** publish it in **2 leading newspapers (one vernacular)** with sufficient local circulation — as soon as possible and **not later than 7 days** from taking possession `[FACT?: C6.1f23 notes retrieved text omits the 7-day clause; verify amended Rule 8(2) gazette text]`. *(Note: Sale notice for public auction uses **Appendix IV-A** under Rule 8(6) proviso.)*

### Step 6 — Asking the CMM or District Magistrate (`s. 14`)
*Link from Step 5:* Symbolic possession puts a notice on the godown door, but what if the bank needs *physical* possession and the locks stay shut? Savitri tells Imran: "We never push past a borrower ourselves — we ask the Magistrate."
- **Rules covered:**
  - **9-point affirmed affidavit** (`C6.2f3`, Act 1 of 2013): written request to CMM/DM must carry an authorised officer's affirmed 9-point affidavit detailing dues, valid security, default, NPA, 60-day notice, and `s. 13(3A)` reply.
  - **30 + 30 day clock** (`C6.2f4`, Act 44 of 2016): CMM/DM must pass orders within **30 days** of application; if delayed for reasons beyond control, after recording reasons in writing, within an **aggregate maximum of 60 days**.
  - **Delegation & finality** (`C6.2f5`, `s. 14(1A)`, Act 1 of 2013): CMM/DM may authorise any **subordinate officer** to take possession and forward assets/documents; no act done under `s. 14` can be called in question in any court or before any authority.
  - **Necessary force** (`C6.2f6`): CMM/DM may take such steps and use **such force** (including police assistance) as in his opinion may be necessary.

### Step 7 — Sale, bank bidding, and Shivappa's last chance to redeem
*Link from Step 6:* Possession is secured. Now Savitri prepares the auction notice — and Imran asks: "Wait, if Shivappa arranges the money on auction morning, can he stop the sale? And can Kumaradhara Bank buy the mill itself if no bidder turns up?"
- **Ordered road (Stage 4a of N-O-P-S):** **S**ale + redemption cutoff.
- **Rules covered:**
  - **Redemption cutoff** (`C6.1f5`, `s. 13(8)`, post-Act 44 of 2016): borrower may tender full dues + all costs/charges **at any time BEFORE the date of publication** of the notice for public auction / tender / private treaty — halting transfer. *(Old law trap: pre-2016 allowed redemption up to the "date fixed for sale".)*
  - **Bank bidding on failed sale** (`C6.1f13`, `C6.1f14`, `s. 13(5A)–(5C)`, Act 1 of 2013): if an **immovable property** sale fails for want of a bid at or above the **reserve price**, the bank's authorised officer may bid at any **subsequent** sale (never the first failed auction). Purchase price is adjusted against the claim, and **`s. 9` BR Act 1949** applies (must dispose of non-banking asset within **7 years**, extendable by RBI up to 5 years).
  - **Transferee's title** (`C6.1f15`, `s. 13(6)`): any transfer after `s. 13(4)` vests all owner-equivalent rights in the buyer — even without Shivappa signing the sale deed.
  - **Shortfall recovery** (`C6.1f18`, `s. 13(10)`): if sale proceeds do not cover full dues, the bank applies to **DRT or a competent Court** for the balance. It cannot directly seize uncharged personal assets under `s. 13`.

### Step 8 — Where the auction money goes: `s. 13(7)` order of payment
*Link from Step 7:* The auction cheque clears. Now Savitri holds the money **in trust** and opens a three-line ledger to pay everyone in exact statutory order.
- **Ordered list taught as a story (`s. 13(7)` 3-step appropriation):**
  - *Story & memory hook:* **"Clean Costs, Clear Bank, Carry Residue"** (**C → B → R**):
    1. **Firstly — Costs, charges & expenses** properly incurred/incidental to preservation and enforcement. *(Always BEFORE the bank's principal/interest!)*
    2. **Secondly — Discharge of secured creditor's dues**.
    3. **Thirdly — Residue** paid to the person entitled thereto (e.g., Shivappa or subsequent charge-holder).
- **Rules covered:**
  - **`s. 13(7)` appropriation** (`C6.1f7`, `C6.1f8`, `C6.1f21`): subject to any contract to the contrary, and **overridden by IBC `s. 53`** once corporate liquidation begins (per `s. 26E` Explanation). Strictly speaking, "waterfall" is **IBC `s. 53`'s 8-tier liquidation order** — notes sometimes casually call `s. 13(7)` a waterfall.
  - **Company liquidation workmen's dues** (`C6.1f16`, `s. 13(9)` provisos): in winding up/liquidation of a company, proceeds are distributed per **`s. 529-A` of the Companies Act, 1956** (*pari passu* workmen's dues); a secured creditor realising security must deposit actual/estimated workmen's dues with the liquidator with an undertaking.

## 3. Depth

| Step | Topic | Exam Signal | Depth Taught |
|---|---|---|---|
| **1** | Definitions: secured creditor, borrower, security interest, security agreement | `borrower` asked **11 times** across 7 qids (`C4.6-1`–`C4.6-7`); others in syllabus | **Borrower** taught slowly with guarantor/mortgagor example; **secured creditor, security interest, security agreement** = one clear line each on the file card |
| **2** | Definitions: property, negotiable document, secured asset, hypothecation | `hypothecation` asked **twice** (`C4.13-1`, `C4.13-2`); others in syllabus | **Hypothecation** (`s. 2(1)(n)` vs pledge) taught slowly with mill machinery example; **property, negotiable document, secured asset vs debt** = one clear line / card |
| **3** | `s. 13(1)–(3)` 60-day notice, `s. 13(13)` transfer freeze, Rule 3(1) substituted service | **Asked very often** (`C6.1-2`, `C6.1-7`, `C6.1-8`, `C6.1-10`, `C6.1-18`, `C6.1-21`, `C6.1-28`, `C6.1-29`) | **Taught slowly with calendar & Shivappa's notice example**; Rule 3(1) "no 6 months" trap highlighted clearly |
| **4** | `s. 13(3A)` 15-day reasoned reply to borrower's objection | **Asked often** inside case studies & statements (`C6.1-3`, `C6.1-11`, `C6.1-14`, `C6.1-22`) | **Taught slowly** with Shivappa's interest-dispute letter + old "1 week" vs new "15 days" amendment note |
| **5** | `s. 13(4)` measures, `s. 13(9)` 60% consortium, `s. 13(11)` guarantor, Rule 8(1)–(2) symbolic possession | **Asked very often** (`C6.1-1` = 21x, `C6.1-4` = 17x, `C6.1-20` godown symbolic possession) | **Taught slowly** with consortium sum + Appendix IV vs IV-A + godown symbolic possession story |
| **6** | `s. 14` CMM/DM 9-point affidavit, 30+30 day clock, delegation & force | **Asked occasionally** inside broad case recalls (`C6.1-5`, `C6.1-27`, `C6.1-30`) | **One clear clock visual + 9-point affidavit card** (30 days normal / 60 days aggregate max) |
| **7** | `s. 13(8)` redemption cutoff, `s. 13(5A)–(5C)` creditor bid, `s. 13(6)` title, `s. 13(10)` shortfall | **Asked inside broad recalls** (`C6.1-24`, `C6.1-25`) | **`s. 13(8)` cutoff taught slowly** (old vs new date); `s. 13(5A)–(5C)`, `s. 13(6)`, `s. 13(10)` = one crisp line each |
| **8** | `s. 13(7)` 3-step appropriation, `s. 13(9)` workmen's dues, vs IBC `s. 53` | **Asked very often in 2026-12** (`C6.1-6`, `C6.1-9`, `C6.1-16`, `C6.1-17`, `C6.1-31`, `C10.4-2`, `C16.15-12`) | **Taught slowly with worked auction sum** (C → B → R) + contrast note vs IBC `s. 53` 8-tier waterfall |

## 4. Confusions (5 Pairs + One-Line Tests)

1. **Hypothecation (`s. 2(1)(n)`) vs Pledge (`s. 172` Contract Act)**
   - *One-line test:* Goods stay with the **borrower** (no delivery) = **Hypothecation** (inside SARFAESI); goods handed over to the **bank** (with delivery) = **Pledge** (excluded under `s. 31(b)`).
2. **Rule 3(1) proviso (demand notice substituted service) vs Rule 8(2) (possession notice publication)**
   - *One-line test:* **Demand notice** in 2 papers applies *only when service fails/is avoided* with **no 6-month limit**; **Possession notice** (`Appendix IV`) in 2 papers is mandatory **within 7 days** of taking possession. *(Sale notice uses `Appendix IV-A`.)*
3. **Consortium `s. 13(9)` 60% enforcement threshold vs 75% record-date Explanation**
   - *One-line test:* **60% in value** decides whether to *enforce* under `s. 13(4)` (lowered by Act 1 of 2013), while literal `Explanation (a)` wording for agreeing the *record date* still says **75% (three-fourth)**.
4. **`s. 13(8)` redemption cutoff: pre-2016 vs post-2016**
   - *One-line test:* Today (post-Act 44 of 2016), redemption ends **before publication** of the auction/tender/private-treaty notice — *not* on the day of the actual sale.
5. **SARFAESI `s. 13(7)` appropriation vs IBC `s. 53` waterfall**
   - *One-line test:* **Outside liquidation**, `s. 13(7)` has **3 steps** (Costs → Creditor → Residue); **inside corporate liquidation**, IBC `s. 53`'s **8-tier waterfall** overrides it.

*(Bonus note on `C6.1f1`/`C6.1f4`: Rejection of objection under `s. 13(3A)` requires **15 days** [not old 1 week], and does **not** allow an immediate DRT `s. 17` appeal.)*

## 5. Mind Map
*(Centre → Branches → Leaves, **max 4 words per leaf**)*

- **Centre: SARFAESI Enforcement (C06)**
  - **Key Definitions**
    - Borrower includes guarantor
    - Secured creditor includes trustee
    - Security agreement includes mortgage
    - Security interest excludes s.31
    - Property includes intangibles
    - Negotiable document: tangible goods
    - Secured asset ≠ debt
    - Hypothecation: no possession
  - **Notice & Reply**
    - No civil court needed
    - NPA except debt securities
    - 60-day s.13(2) demand
    - Amount and assets listed
    - s.13(13) freezes transfers
    - Ordinary course sale allowed
    - Substituted service: 2 papers
    - 15-day reasoned reply
  - **Possession (`s.13(4)`, `s.14`)**
    - Business takeover if substantial
    - Third-party debtor pays bank
    - 60% consortium value consent
    - Record date reads 75%
    - Direct guarantor or pledge
    - Appendix IV: 7 days
    - CMM/DM 9-point affidavit
    - 30 days, max 60
  - **Sale & Redemption**
    - Redeem before notice publication
    - Bank bids after failure
    - 7-year BR Act rule
    - Buyer gets owner title
    - Shortfall goes to DRT
  - **Money Order (`s.13(7)`)**
    - 1: Costs and expenses
    - 2: Secured creditor dues
    - 3: Residue to owner
    - Liquidation: s.529-A workmen
    - IBC s.53 overrides outside

## 6. Sums (Worked Twice on Basic Calculator)

### Sum 1 — 60-Day `s. 13(2)` Notice & 15-Day `s. 13(3A)` Reply Calendar
- **Given:** Shivappa's ₹100 lakh loan turns NPA on **1 July 2025**. Savitri serves the `s. 13(2)` notice on **15 July 2025**. Shivappa files a written objection on **10 August 2025**.
- **60-day notice end date:**
  - *Method 1 (month by month):* Days left in July = `31 − 15 = 16`. August = `31` → `16 + 31 = 47`. Days needed in September = `60 − 47 = 13` → 60th day is **13 September 2025**.
  - *Method 2 (forward check):* `13 + 31 + 16 = 60` days. Earliest `s. 13(4)` action: **14 September 2025**.
- **15-day reply deadline:**
  - *Method 1:* `10 + 15 = 25` → **25 August 2025**.
  - *Method 2:* `25 − 10 = 15` days. (Must be communicated in writing inside 15 days of receipt.)

### Sum 2 — `s. 13(9)` Consortium 60% Threshold (vs 75% Record-Date Explanation)
- **Given:** Illustrative consortium total outstanding = **₹200 lakh**: Bank A = ₹80 lakh, Bank B = ₹50 lakh, Bank C = ₹40 lakh, Bank D = ₹30 lakh.
- **Enforcement threshold (60%):**
  - *Method 1:* `200 × 60 ÷ 100 = ₹120 lakh`.
  - *Method 2:* `80 + 50 = ₹130 lakh` → `130 ÷ 200 × 100 = 65%` ≥ 60% (**Banks A + B can enforce**).
- **Record-date Explanation (a) (literal 75% wording):**
  - *Method 1:* `200 × 75 ÷ 100 = ₹150 lakh`.
  - *Method 2:* A + B (`₹130 lakh`) is **short** by `150 − 130 = ₹20 lakh`. Adding Bank C: `80 + 50 + 40 = ₹170 lakh` (`85%` ≥ 75% → **sufficient**).

### Sum 3 — `s. 13(7)` Appropriation Order (and `s. 13(10)` Shortfall)
- **Given:** On Shivappa's ₹100 lakh loan, total dues at sale (principal + accrued interest) = **₹112 lakh**. Proper preservation/enforcement/auction expenses = **₹5 lakh**.
- **Case A — Auction fetches ₹125 lakh (surplus):**
  - Step 1 (Costs): `125 − 5 = ₹120 lakh` left.
  - Step 2 (Bank dues): `120 − 112 = ₹8 lakh` left.
  - Step 3 (Residue to Shivappa): **₹8 lakh**.
  - *Second check:* `5 + 112 + 8 = ₹125 lakh` ✓.
- **Case B — Auction fetches ₹95 lakh (shortfall):**
  - Step 1 (Costs): `95 − 5 = ₹90 lakh` left for bank.
  - Step 2 (Shortfall unpaid): `112 − 90 = ₹22 lakh` (`s. 13(10)` → apply to **DRT/Court**).
  - *Second check:* Sale proceeds check `5 + 90 = ₹95 lakh` ✓; total claim+costs check `5 + 90 + 22 = ₹117 lakh` (`= 5 + 112`) ✓.

### Sum 4 — `s. 14` CMM/DM Possession Order Clock (30 + 30 Days)
- **Given:** Savitri files the `s. 14` application with the 9-point affirmed affidavit on **1 October 2025**.
- **Normal deadline (30 days):**
  - *Method 1:* October has 31 days → `1 + 30 = 31` → **31 October 2025**.
  - *Method 2:* `31 − 1 = 30` days ✓.
- **Aggregate maximum (60 days, with written reasons):**
  - *Method 1:* `30` remaining days in October + `30` days of November = `60` → **30 November 2025**.
  - *Method 2:* `31 Oct + 30 days = 30 Nov 2025` ✓.

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh bank, fresh town, fresh people)*
In **Belagavi**, **Netravathi Bank** lent **₹140 lakh** to **Kulkarni Packaging Units** (sole proprietor **Suresh Kulkarni**), secured by an equitable mortgage of the factory building and hypothecation of packaging machines, with a personal guarantee from Suresh's uncle **Basavaraj Patil**. The loan became NPA on **10 April 2025**. Authorised officer **Anjali Deshmukh** served a `s. 13(2)` demand notice on **20 April 2025** stating ₹148 lakh due and listing both factory and machines. On **5 May 2025**, Suresh submitted a written objection questioning penal interest. Anjali replied with written reasons rejecting the objection on **18 May 2025** (13 days later). On **22 June 2025** (after 60 days expired on **19 June 2025**), Anjali took symbolic possession of the factory by serving **Appendix IV**, affixing it on the main gate, and publishing it in two newspapers (one Kannada) on **26 June 2025** (4 days later). On **30 June 2025**, Netravathi Bank published a public-auction notice. On **2 July 2025**, Suresh offered to tender the full ₹148 lakh plus costs to redeem the factory.

1. **Was Netravathi Bank's `s. 13(3A)` reply timely?**
   *Answer:* Yes — received 5 May, replied 18 May = **13 days**, within the **15-day** limit (post-Act 44 of 2016).
2. **Was symbolic possession of the factory compliant with Rule 8(1)–(2)?**
   *Answer:* Yes — Appendix IV delivered, affixed on the gate, and published in 2 newspapers (one vernacular) within **4 days** (inside the 7-day Rule 8(2) window).
3. **Can Suresh compel Netravathi Bank to release the factory by tendering full dues on 2 July 2025?**
   *Answer:* **No** — under `s. 13(8)` (post-Act 44 of 2016), the right of redemption ends **before the date of publication** of the auction notice (published **30 June 2025**).
4. **Can Netravathi Bank proceed directly against guarantor Basavaraj Patil before auctioning the factory?**
   *Answer:* **Yes** — under `s. 13(11)`, the secured creditor may proceed against guarantors or pledged assets directly without first taking `s. 13(4)(a)–(d)` measures against the mortgaged property.

### 5 Past-Exam Style Questions *(Untouched points, our own words)*
1. **Q:** Under which exact subsection of the SARFAESI Act, 2002 is *hypothecation* defined, and how does it differ from a pledge?
   **A:** **`s. 2(1)(n)`** — charge on movable property (existing or future) *without* delivery of possession, including a floating charge and its crystallisation. A pledge (`s. 172` Contract Act) involves delivery of possession and is excluded from SARFAESI under `s. 31(b)`.
2. **Q:** A secured creditor issues a `s. 13(2)` notice for a ₹60 lakh NPA loan. The borrower sells ₹4 lakh of finished rice bags to a regular customer next week and leases out the vacant side godown without telling the bank. Which act violates `s. 13(13)`?
   **A:** Leasing out the godown **violates `s. 13(13)`** (requires prior written consent). Selling finished rice bags is protected by the **ordinary course of business** exception.
3. **Q:** During a first public auction of an immovable secured asset, no bid reaches the reserve price. Can the bank's authorised officer buy the property right then? What statutory disposal limit applies if the bank later buys it?
   **A:** **No** — under `s. 13(5A)`, the authorised officer may bid only at a **subsequent** sale after the auction fails for want of reserve price. Under `s. 13(5C)`, **`s. 9` of the Banking Regulation Act, 1949** applies (7-year limit to dispose of non-banking assets, extendable by RBI up to 5 years).
4. **Q:** When a company borrowing under SARFAESI enters liquidation, what statutory rule governs workmen's dues under the `s. 13(9)` provisos?
   **A:** Proceeds are distributed per **`s. 529-A` of the Companies Act, 1956** (*pari passu* workmen's dues); the secured creditor must deposit actual or estimated workmen's dues with the liquidator along with an undertaking. *(In IBC corporate liquidation, IBC `s. 53` governs.)*
5. **Q:** Under `s. 13(4)(d)` and `s. 13(5)`, if a bank sends written notice to a buyer who owes ₹12 lakh to the NPA borrower, whom must the buyer pay to get a valid discharge?
   **A:** The buyer must pay the **secured creditor (bank)**. Under `s. 13(5)`, payment to the secured creditor gives the buyer a valid discharge as if paid to the borrower.

## 8. Homework (Leading into C07)

*"Now that Kumaradhara Bank has followed every date — the 60-day `s. 13(2)` notice, the 15-day `s. 13(3A)` reply, and `s. 13(4)` possession of Krishna Rice Mills — what can Shivappa legally do next to fight back? Specifically, when may the bank take over management instead, can Shivappa claim compensation for loss of office, and what are his exact time limits and deposit rules to approach the DRT (`s. 17`) and DRAT (`s. 18`)?"*

## Machine-Checked CSV Table (C06)

```csv
lesson,step,fids,qids
C06,1,C4.23f1 C4.23f2 C4.6f1 C4.6f2 C4.25f1 C4.25f2 C4.21f1 C4.21f2,C4.6-1 C4.6-2 C4.6-3 C4.6-4 C4.6-5 C4.6-6 C4.6-7
C06,2,C4.17f1 C4.17f2 C4.17f3 C4.22f1 C4.22f2 C4.13f1 C4.13f2 C4.13f3,C4.13-1 C4.13-2
C06,3,C6.1f1 C6.1f3 C6.1f9 C6.1f10 C6.1f20 C6.1f22,C6.1-2 C6.1-7 C6.1-8 C6.1-10 C6.1-18 C6.1-21 C6.1-28 C6.1-29
C06,4,C6.1f2 C6.1f4,C6.1-3 C6.1-11 C6.1-14 C6.1-22
C06,5,C6.1f6 C6.1f11 C6.1f12 C6.1f17 C6.1f19 C6.1f23 C6.1f24,C6.1-1 C6.1-4 C6.1-13 C6.1-19 C6.1-20 C6.1-23 C6.1-26
C06,6,C6.2f3 C6.2f4 C6.2f5 C6.2f6,C6.1-5 C6.1-27 C6.1-30
C06,7,C6.1f5 C6.1f13 C6.1f14 C6.1f15 C6.1f18,C6.1-24 C6.1-25
C06,8,C6.1f7 C6.1f8 C6.1f16 C6.1f21,C6.1-6 C6.1-9 C6.1-16 C6.1-17 C6.1-31 C10.4-2 C16.15-12
C06,SAME,C4.13f4 C6.2f1 C6.2f2,
C06,CHECK,,C6.1-15
```

- **`CHECK` reason (`C6.1-15`):** The 2026 recall question printed `"Within 6 months"` for newspaper publication of the `s. 13(2)` demand notice, which has **no basis** in Rule 3(1) proviso (substituted service applies only when normal service fails or is avoided; Rule 8(2)'s 7-day deadline applies to the *possession* notice).
- **`SAME` rows:** `C4.13f4` duplicates `C4.13f3`; `C6.2f1` duplicates `C6.1f5`; `C6.2f2` duplicates `C6.1f6`.

---

# C07 — The borrower's side: when he can fight back
*(CAIIB BRBL · Module C · `BRBL_PLAN_C3` r1)*

## 1. Goal & Opening

- **Goal:** Know every lawful step a borrower (or aggrieved third party) can take after a bank's `s. 13(4)` action — where to apply, within how many days, how much to deposit, what the tribunal checks, and what compensation the bank pays if possession was unlawful.
- **Opening (Raichur office of Kumaradhara Bank — answering C06's Homework):**
  Shivappa walks in with the `s. 13(4)` notice folder in hand for **Krishna Rice Mills** (secured term loan **₹100 lakh**, NPA date **1 July 2025**). He is calm, polite, and firm: he had two bad seasons and one unpaid buyer, and he refuses to stay silent now that the bank has moved against his security. **Savitri** opens the file on the table with her line — *"First be fair, then be quick."* **Imran** expects a quick finish because the `s. 13(3A)` objection was already rejected. **Fathima**, the bank's lawyer, pulls up a chair — because the moment a `s. 13(4)` measure is taken, the file leaves the branch desk and can enter the tribunal.

## 2. Steps (8 Steps)

### Step 1 — What puts the file on the table: `default`, takeover of management, and who runs the mill
*Link from Opening:* Starting from Shivappa's folder after `s. 13(4)`, Savitri checks what legally counts as **default** and what happens when a bank/ARC takes over *management* instead of merely locking the gate.
- **Definition (introduced where needed):** **Default** (`C4.2f1`) — NPA classification, or non-payment of debt securities after a 90-day demand notice (debt securities do not need NPA classification before `s. 13(2)`).
- **Content:**
  - Newspaper notice on takeover of management u/s `9(a)` or `s. 13(4)(b)`: **one English + one Indian-language newspaper** circulating where the borrower's principal office sits (`C6.3f2`). On publication, existing directors/administrators vacate office and management contracts are deemed terminated (`s. 15(2)(a)–(b)`).
  - During takeover, shareholders cannot appoint directors, shareholder resolutions have no effect without secured creditor approval, and no winding-up/receiver proceeding lies without secured creditor consent (`C6.3f3`).
  - Who manages the company? The **secured creditor or ARC** appoints directors/administrator/manager — **not NCLT** (`C6.3-1`).
  - On full realisation of debt, management must be restored to the borrower — **except** where creditors/ARC converted part of the debt into shares and acquired a controlling interest (inserted by **Act 44 of 2016**, `C6.3f4`).

### Step 2 — After takeover: barred compensation (`s. 16(1)`), honest dues (`s. 16(2)`), and CERSAI attachment filings
*Link from Step 1:* Once old directors step aside on management takeover, Shivappa asks whether a director or manager loses unpaid past salary too — and Imran checks how attachment orders are filed on CERSAI.
- **Content:**
  - **`s. 16(1)` bar (`C6.4f4`):** No MD, director, manager, or person in charge of management gets compensation for **loss of office or premature termination** of a management contract upon `s. 15` takeover (no "golden parachute").
  - **`s. 16(2)` carve-out (`C6.4f5`):** Does **not** affect the right to recover ordinary moneys otherwise than as loss-of-office compensation — e.g., **unpaid past salary or loans advanced** to the borrower business.
  - **CERSAI attachment filings (`C6.4f6`):** Under SARFAESI (Central Registry) Rules, 2011 `Rule 4(2F)-(2G)` (G.S.R. 45(E), 24 Jan 2020):
    - Tax/govt attachment orders u/s `26B(4)` → electronic **Form I** by authorised officer → **NIL fee**.
    - Court/authority attachment orders u/s `26B(5)` → electronic **Form I** by decree-holder → **₹50 (up to ₹5 lakh) / ₹100 (above ₹5 lakh)** via e-sign, DSC, or CKYC.
    - Modification/satisfaction uses **Form I or Form II**.
- **Note on misplaced facts:** `C6.4f1`, `C6.4f2`, `C6.4f3` (auction sale notice 30/15 days, 25% deposit, 75% balance) are flagged as **MOVE → C06** in the CSV table.

### Step 3 — Meet the two rooms: DRT (`s. 3(1)`) and DRAT (`s. 8(1)`) — and why `s. 13(3A)` cannot go there
*Link from Step 2:* Before Shivappa can challenge the `s. 13(4)` action itself, Fathima names the two forums already sitting under the 1993 Act — and explains why the earlier `s. 13(3A)` rejection letter alone could not open the tribunal door.
- **Definitions (introduced where needed):**
  - **DRT (Debts Recovery Tribunal)** (`C4.8f1`) — established under **`s. 3(1)`** of the RDDBFI Act, 1993 (now RDB Act, 1993).
  - **DRAT (Appellate Tribunal)** (`C4.2f2`, `C4.2f3`) — established under **`s. 8(1)`** of the 1993 Act. **Not newly created by SARFAESI**; SARFAESI borrows the existing forum.
- **Content:**
  - Role split (`C4.8f2`): DRT handles initial **`s. 17` applications** (not "appeals" — changed by Act 30 of 2004) against `s. 13(4)` measures; DRAT handles **`s. 18` appeals** from DRT orders.
  - **`s. 13(3A)` bar (`C6.5f6`):** Communicating reasons rejecting a borrower's `s. 13(3A)` objection (or likely action) does **not** entitle the borrower or any person to file a `s. 17` application.

### Step 4 — Opening the door to DRT: `s. 17(1)` application, 45 days, no pecuniary limit, and where to file
*Link from Step 3:* Now that `s. 13(4)` is actually taken, Shivappa holds the right to knock on DRT's door — Fathima opens the calendar and shows *how long*, *how small/big a loan*, and *which DRT*.
- **Content:**
  - **45-day deadline (`C6.5f1`, `C6.5f2`):** Any person (including borrower) aggrieved by any `s. 13(4)` measure may apply to DRT within **45 days** from the date the measure is taken (heading changed from *"Right to appeal"* to *"Application against measures to recover secured debts"* by **Act 44 of 2016**). **Zero pre-deposit** at DRT stage.
  - **No pecuniary limit (`C6.5f13`):** Unlike RDB Act `s. 1(4)` (₹20 lakh floor for bank OAs) and SARFAESI `s. 31(h)` (≤ ₹1 lakh enforcement exclusion), `s. 17` has **no minimum or maximum rupee threshold**.
  - **3-place territorial jurisdiction (`C6.5f8`, Act 44 of 2016):** DRT where (a) cause of action wholly/partly arises, (b) secured asset is located, or (c) branch/office maintaining the account with outstanding debt is situated.
  - **Fee proviso (`C6.5f7`):** Different fees may be prescribed for a borrower vs a non-borrower applicant (same under `s. 18(1)` proviso).
  - **Procedure (`C6.5f11`):** Unless SARFAESI provides otherwise, DRT disposes of `s. 17` applications per the **RDB Act, 1993 (51 of 1993)** and its rules.
  - **J&K / Ladakh update (`C6.5f12`):** `s. 17A` (District Judge) and `s. 18B` (High Court) were **omitted w.e.f. 18 March 2020** (J&K Reorganisation Adaptation Order, 2020). Borrowers there now use DRT (`s. 17`) and DRAT (`s. 18`); pending cases stood transferred u/s `19A` (S.O. 3807(E), 26 Oct 2020).

### Step 5 — Inside the DRT room: `s. 17(2)` today, tenancy claims (`s. 17(4A)`), and the 60-day / 4-month clock
*Link from Step 4:* Filing within 45 days puts Shivappa inside the DRT room — next, Savitri and Fathima show what DRT actually examines (including a tenant occupying part of a premise) and how fast it must decide.
- **Content:**
  - **`s. 17(2)` today (`C6.5f5`):** Original `s. 17(2)` demanded a **75% pre-deposit** before DRT — **struck down** in *Mardia Chemicals Ltd. v. Union of India (2004)* as violating Article 14. **Act 30 of 2004** substituted `s. 17(2)`: today DRT checks whether `s. 13(4)` measures comply with the Act and rules (**0% pre-deposit**). *(Trap note: do not confuse with Banking Regulation Act `s. 17(2)`, Reserve Fund reporting within 21 days.)*
  - **Multiple measures (`C6.5f9`):** If DRT declares the creditor's `s. 13(4)` recourse compliant, the creditor may take **one or more** `s. 13(4)` measures notwithstanding any other law.
  - **Tenancy/leasehold claims (`C6.5f3`, `C6.5f10`, Act 44 of 2016):** Under `s. 17(4A)(i)`, DRT examines 4 specific grounds: (a) lease expired/determined, (b) contrary to **`s. 65A` Transfer of Property Act, 1882**, (c) contrary to mortgage terms, or (d) created **after `s. 13(2)` notice**. DRT can restore possession/management and declare invalid any non-compliant measure (`s. 17(3)`).
  - **DRT disposal clock (`C6.5f4`):** **60 days target**; extensions with recorded reasons cannot exceed **4 months total pendency**, after which any party may apply to DRAT for expeditious disposal (`s. 17(6)`).
  - **Contrast card (`C6.3f1`):** CMM or DM under `s. 14` must pass possession order within **30 days, extendable by up to 30 more days (60 days max total)**, requiring a 9-point affidavit from the Authorised Officer.

### Step 6 — Two other DRT clocks officers mix up: RDB Act OA (`s. 19`/`s. 24`) and Recovery Officer appeal (`s. 30(1)`)
*Link from Step 5:* Seeing the 45-day and 60-day clocks, Imran asks if *every* DRT deadline is 45 days — Fathima draws the line between SARFAESI's `s. 17` clock and the two RDB Act clocks.
- **Content:**
  - **Bank's Original Application (`s. 19` r/w `s. 24`, `C6.5f14`):** Governed by the **Limitation Act, 1963** (generally **3 years** for money recovery suits, extended by written acknowledgment / part payment).
  - **Appeal against Recovery Officer (`s. 30(1)`, `C6.5f15`):** Any aggrieved person may appeal to the **DRT (NOT DRAT!)** within **30 days** from the date a copy of the order is issued. *(Contrast: appeal from DRT to DRAT under RDB Act `s. 20` is also 30 days.)*

### Step 7 — Going higher: appeal to DRAT (`s. 18`), 30 days, the 50% / 25% deposit, and caveats (`s. 18C`)
*Link from Step 6:* Whoever loses at DRT — Shivappa *or* Kumaradhara Bank — has one appellate door left: DRAT. Fathima shows the tighter clock, the mandatory deposit, and how to block surprise ex parte interim orders.
- **Content:**
  - **30-day appeal (`C6.6f1`, `C6.6f2`):** Within **30 days** from receipt of the DRT order under `s. 18(1)`.
  - **Pre-deposit rule (`C6.6f3`):** No DRAT appeal is entertained unless the borrower deposits **50% of the debt due** (as claimed by the secured creditor **or** determined by DRT, **whichever is less**). DRAT may reduce this for recorded reasons to **not less than 25%**. **DRAT cannot waive it to 0%.**
  - **Caveat (`C6.6f4`, `C6.6f6`, Act 1 of 2013):** Under `s. 18C`, a secured creditor or party claiming right to appear may lodge a caveat in `s. 17`/`s. 18` proceedings; stays in force for **90 days** unless filed earlier. Caveator serves notice by registered post AD; Tribunal/AT must serve notice on caveator, and applicant/appellant must furnish copies of application/appeal and supporting documents before ex parte interim relief.
  - **Transitional fee validation (`C6.6f5`):** `s. 18A` (Act 30 of 2004) validates DRT/DRAT appeal fees levied before the 2004 Amendment. *(Spent provision — do not confuse with `s. 18C` caveat.)*
- **Learner-Filled Comparison Table (fill blanks from memory before revealing):**

| Item | DRT (`s. 17` SARFAESI) | DRAT (`s. 18` SARFAESI) | Old Struck-Down `s. 17(2)` *(Trap Only)* |
|---|---|---|---|
| Established under (RDB Act, 1993) | *[fill: s. 3(1)]* | *[fill: s. 8(1)]* | — |
| Filing type | *[fill: Application]* | *[fill: Appeal]* | Appeal (pre-2004) |
| Time limit | *[fill: 45 days from s. 13(4)]* | *[fill: 30 days from DRT order]* | — |
| Mandatory pre-deposit | *[fill: 0% (none)]* | *[fill: 50%, min 25%]* | *[fill: 75% — struck down 2004]* |
| Pecuniary limit | *[fill: None]* | None on `s. 18` | — |
| Disposal timeline | *[fill: 60 days / max 4 months]* | — | — |
| Caveat validity (`s. 18C`) | *[fill: 90 days]* | *[fill: 90 days]* | — |

### Step 8 — When the bank got it wrong: return of asset, compensation & costs (`s. 19`)
*Link from Step 7:* Savitri closes Shivappa's folder on her office rule — *"First be fair, then be quick."* If the Tribunal holds that possession was unlawful, the bank does not just hand back the keys.
- **Content:**
  - **Return + compensation + costs (`C6.7f1`, `C6.7f2`):** If DRT (`s. 17`) or DRAT (`s. 18`) holds that possession of secured assets was not in accordance with SARFAESI/rules and directs return, the borrower **or any other aggrieved person** is entitled to **compensation and costs**. *(Amendment trap: Act 30 of 2004 extended `s. 19` beyond borrowers to any other aggrieved applicant. District Judge / HC routes under `ss. 17A, 18B` for J&K are gone since 18 March 2020.)*
  - **Quantum (`C6.7f3`):** Determined by the Tribunal/Appellate Tribunal/Court directing return — **no statutory cap or fixed percentage formula**.

## 3. Depth (by exam frequency)

| Step | Exam Frequency | Teaching Depth |
|---|---|---|
| Step 1 (`default`, takeover) | `C6.3-1` (asked once) | **Asked once = one clear line** per rule (`default` + `s. 15` takeover notice/restoration). |
| Step 2 (`s. 16` & CERSAI attachment) | `C6.4-1` (asked once, 2026-06 case) | **Asked once = one clear line** each for `s. 16(1)`, `s. 16(2)`, and `Rule 4(2F)-(2G)` Form I fees. |
| Step 3 (`DRT s. 3(1)` / `DRAT s. 8(1)` / `s. 13(3A)`) | Foundation / never standalone | **Never asked standalone, in syllabus = one line / card** (feeds all DRT/DRAT questions). |
| Step 4 (`s. 17` 45d, no floor, jurisdiction, J&K) | **Asked often** (`C6.5-2` ×4, `C6.5-10` ×2, plus 8 more) | **Asked often = taught slowly with calendar example** (45 days, "application", no pecuniary limit); 1 line for J&K omission & fee proviso. |
| Step 5 (`s. 17(2)`, tenancy, 60d/4m, CMM/DM) | `s. 17(2)` asked 4× across cycles (`C6.5-1, -3, -5, -6`) | **Asked often = taught slowly with before/after example** (*Mardia Chemicals* 75% → 0% compliance review); 1 line/card for `s. 17(4A)` & `s. 14` 30/60d. |
| Step 6 (RDB Act `s. 24` & `s. 30(1)`) | `C6.5-4` (asked once, 2026-12) | **Asked once = one clear line** separating 3 yrs OA vs 30d RO appeal to DRT. |
| Step 7 (`s. 18` DRAT 30d, 50%/25%, caveat) | **Asked often** (`C6.6-2` ×2, plus 7 more) | **Asked often = taught slowly with calculator example** (30d, 50%/25% on lower sum, cannot waive to 0%); 1 line each for `s. 18C` caveat & `s. 18A`. |
| Step 8 (`s. 19` compensation & costs) | **Asked often** (`C6.7-2` ×2, `C6.7-1`, `C6.7-3`) | **Asked often = taught slowly with example** (return + compensation + costs, any aggrieved person, no cap). |

## 4. Confusions (5 Pairs + One-Line Test)

1. **`s. 17` DRT (45 days, 0% deposit) vs `s. 18` DRAT (30 days, 50%/25% deposit)**
   - *One-line test:* First fight against `s. 13(4)` = DRT (**45 days, ₹0 deposit**); appeal against DRT's order = DRAT (**30 days, 50% reducible to 25% — never 0%**). *(Printed notes saying 45 or 60 days for DRAT in `C6.5-9`, `C6.6-2`, `C6.6-5`, `C6.6-6`, `C6.6-7` are wrong.)*
2. **DRT `s. 3(1)` vs DRAT `s. 8(1)` (RDB Act, 1993)**
   - *One-line test:* Lower number = lower room — **`s. 3(1)` builds DRT**, **`s. 8(1)` builds DRAT** (SARFAESI borrows both).
3. **`s. 16(1)` barred compensation vs `s. 16(2)` recoverable dues**
   - *One-line test:* Compensation for *losing the chair* is barred (`s. 16(1)`); *earned past salary or money lent* survives (`s. 16(2)`).
4. **Old `s. 17(2)` 75% vs Today's `s. 17(2)` 0% vs BR Act `s. 17(2)` 21 days**
   - *One-line test:* Old 75% was killed by *Mardia Chemicals (2004)*; today's SARFAESI `s. 17(2)` is compliance review (**0%**); BR Act `s. 17(2)` is Reserve Fund reporting (**21 days**).
5. **No pecuniary limit (`s. 17`) vs ₹20 lakh floor (RDB OA) vs ₹1 lakh exclusion (`s. 31(h)`)** — plus **RO appeal `s. 30(1)` goes to DRT, not DRAT**
   - *One-line test:* Borrower's `s. 17` door has **no rupee bar**; bank's RDB OA starts at **₹20 lakh**; SARFAESI skips dues **≤ ₹1 lakh**; Recovery Officer appeals go **back up to DRT (30 days)**, never straight to DRAT.

*(Also note: `C6.3-1` printed answer "NCLT" is wrong — secured creditor/ARC manages takeover, not NCLT. `C6.4f1–f3` are misplaced auction-sale rules moved to C06.)*

## 5. Mind Map *(max 4 words per leaf)*

- **C07: Borrower Fights Back**
  - **Before the fight**
    - Default: NPA or 90d
    - `s. 13(3A)` no DRT
    - Takeover: 2 newspapers
    - Restore unless equity control
    - `s. 16(1)` no chair payoff
    - `s. 16(2)` salary survives
    - Tax Form I: NIL
    - Court Form I: ₹50/₹100
  - **Two borrowed rooms**
    - DRT: `s. 3(1)` RDB Act
    - DRAT: `s. 8(1)` RDB Act
    - J&K routes gone 2020
  - **DRT: `s. 17` application**
    - 45 days from `s. 13(4)`
    - Application, not appeal
    - Zero pre-deposit today
    - Old 75% struck down
    - No pecuniary limit
    - 3-place jurisdiction rule
    - Tenancy: 4 grounds `s. 17(4A)`
    - 60d target, 4m max
    - Contrast CMM/DM: 30/60d
  - **RDB Act clocks**
    - OA: 3 years Limitation
    - RO appeal: 30d DRT
  - **DRAT: `s. 18` appeal**
    - 30 days from order
    - 50% of lower sum
    - Floor 25%, never 0%
    - Caveat `s. 18C`: 90 days
    - `s. 18A` old fees valid
  - **Wrongful possession `s. 19`**
    - Return of asset
    - Compensation and costs
    - Any aggrieved person
    - No statutory cap

## 6. Sums *(worked twice on a basic calculator `+ − × ÷ % √`)*

1. **DRAT `s. 18` Pre-Deposit on Shivappa's Loan (`C6.6f3`)**
   - Facts: Kumaradhara Bank claims **₹100 lakh**; DRT determines debt due at **₹92 lakh**.
   - Rule: *Whichever is less* → base = **₹92 lakh** *(NOT ₹100 lakh)*.
   - **Standard 50% pre-deposit:**
     - Check 1: `92 × 50 %` = **₹46 lakh**
     - Check 2: `92 ÷ 2` = **₹46 lakh**
   - **Reduced 25% floor (recorded reasons):**
     - Check 1: `92 × 25 %` = **₹23 lakh**
     - Check 2: `46 ÷ 2` = **₹23 lakh**
   - **Old struck-down `s. 17(2)` DRT trap (NOT today's law):** `100 × 75 %` = **₹75 lakh** (today at DRT = **₹0**).

2. **Calendar Deadlines — DRT `s. 17(1)`, 60-day Target, DRAT `s. 18(1)`, Caveat `s. 18C` (`C6.5f2`, `C6.5f4`, `C6.6f2`, `C6.6f4`)**
   - Bank takes `s. 13(4)` possession: **10 November 2025**.
   - **45-day DRT deadline:**
     - Check 1: `30 − 10 = 20` days left in Nov; `45 − 20 = 25` → **25 December 2025 (Thursday)** *(check holiday calendar; file earlier if closed)*.
     - Check 2: `10 + 45 = 55`; `55 − 30 (Nov) = 25` → **25 December 2025**.
   - **60-day DRT disposal target (from filing on 25 Dec 2025):**
     - Check 1: `31 − 25 = 6` (Dec) + `31` (Jan) + `23` (Feb) = `60` → **23 February 2026 (Monday)**.
   - **30-day DRAT deadline (DRT order received 2 March 2026):**
     - Check 1: `31 − 2 = 29` (Mar) + `1` (Apr) = `30` → **1 April 2026 (Wednesday)**.
     - Check 2: `2 + 30 = 32`; `32 − 31 (Mar) = 1` → **1 April 2026**.
   - **90-day `s. 18C` caveat validity (lodged 1 April 2026):**
     - Check 1: `30 − 1 = 29` (Apr) + `31` (May) + `30` (Jun) = `90` → **30 June 2026 (Tuesday)**.

3. **CERSAI `Rule 4(2F)-(2G)` Attachment Filing Fees (`C6.4f6`)**
   - 1 tax attachment order u/s `26B(4)` (₹12 lakh) → **₹0 (NIL)**.
   - 1 court attachment order u/s `26B(5)` (₹4.5 lakh, ≤ ₹5 lakh) → **₹50**.
   - 1 court attachment order u/s `26B(5)` (₹8 lakh, > ₹5 lakh) → **₹100**.
   - Check 1: `0 + 50 + 100` = **₹150**.
   - Check 2: `100 + 50 + 0` = **₹150**.

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case *(Fresh bank, town, people — lawful actions unless flagged)*
**Pennar Mercantile Bank** (Guntur branch) sanctioned a secured loan to **Srinivasarao Textiles Pvt. Ltd.** (MD: **Venkata Rao**). After NPA classification and a lawful 60-day `s. 13(2)` demand notice claiming **₹80 lakh**, the bank rejected the company's `s. 13(3A)` objection in writing and lawfully took possession under `s. 13(4)` on **10 November 2025**. **Anitha**, a tenant claiming a lease over the godown floor created *after* the `s. 13(2)` notice, also approached the tribunal alongside the company. DRT later held that the debt due was **₹72 lakh** and found the bank's `s. 13(4)` possession **non-compliant with the Act and rules**. *(Mistake flagged: Pennar Mercantile Bank had told Venkata Rao he must deposit 75% before approaching DRT.)*

1. **Could Venkata Rao challenge the `s. 13(3A)` rejection letter directly in DRT before `s. 13(4)`?**
   *Answer:* No. Communicating reasons rejecting a `s. 13(3A)` objection does not entitle any person to apply under `s. 17` (`C6.5f6`).
2. **By what date can the company apply to DRT, and what pre-deposit is required?**
   *Answer:* Within **45 days** of 10 November 2025 (**25 December 2025**; file earlier if closed). **₹0 pre-deposit** — the old 75% requirement was struck down in *Mardia Chemicals (2004)* (`C6.5f2`, `C6.5f5`).
3. **Can DRT examine Anitha's lease claim, and on what ground?**
   *Answer:* Yes. Under `s. 17(4A)(i)`, DRT examines leases **created after the `s. 13(2)` notice** (`C6.5f3`, `C6.5f10`).
4. **If the company still had to appeal to DRAT against a DRT order, what is the standard 50% pre-deposit and the lowest possible 25% floor?**
   *Answer:* Base is **₹72 lakh** (lower of ₹80 lakh claimed and ₹72 lakh determined). Standard 50% = **₹36 lakh**; reduced 25% floor (recorded reasons) = **₹18 lakh** (`C6.6f3`).
5. **Apart from return of the secured asset, what relief can DRT award to the company or an aggrieved applicant like Anitha?**
   *Answer:* **Compensation and costs** determined by the Tribunal, with no statutory cap (`s. 19`, extended to any aggrieved person by Act 30 of 2004; `C6.7f2`, `C6.7f3`).

### 5 Past-Exam Style Questions *(Untested points, our own words)*
1. **Q:** Under which section of the RDB Act, 1993 are DRT and DRAT respectively established, and does SARFAESI create a new DRAT?
   **A:** DRT under **`s. 3(1)`** and DRAT under **`s. 8(1)`** of the RDB Act, 1993. SARFAESI borrows the existing DRAT (`C4.8f1`, `C4.2f2`, `C4.2f3`).
2. **Q:** Upon a `s. 15` management takeover, can an ousted Managing Director claim (a) golden-parachute compensation for premature termination, and (b) unpaid salary for the three months before takeover?
   **A:** (a) **No** — barred under `s. 16(1)`. (b) **Yes** — recoverable under `s. 16(2)` as ordinary dues other than loss-of-office compensation (`C6.4f4`, `C6.4f5`).
3. **Q:** What is the pecuniary floor for a borrower filing a `s. 17` application before DRT under SARFAESI?
   **A:** **No pecuniary limit** (contrast ₹20 lakh floor for bank OAs under RDB Act `s. 1(4)` and ≤ ₹1 lakh exclusion under SARFAESI `s. 31(h)`) (`C6.5f13`).
4. **Q:** Which forum hears an appeal against an order of a Recovery Officer under RDB Act `s. 30(1)`, and within how many days?
   **A:** The **DRT** (not DRAT) within **30 days** from issuance of the order copy (`C6.5f15`).
5. **Q:** In Jammu & Kashmir / Ladakh, can a borrower still approach the District Judge under `s. 17A` or High Court under `s. 18B`?
   **A:** **No.** Both `s. 17A` and `s. 18B` were omitted w.e.f. **18 March 2020**; borrowers now use DRT (`s. 17`) and DRAT (`s. 18`), with pending matters transferred u/s `19A` (`C6.5f12`).

## 8. Homework (Leading into C08)

*If Kumaradhara Bank decides not to keep fighting in tribunals and instead sells Shivappa's ₹100 lakh stressed loan to an Asset Reconstruction Company, what happens to Shivappa's `s. 17` application — and can the ARC simply step into the bank's shoes?*

## Machine-Checked CSV Table (C07)

```csv
lesson,step,fids,qids
C07,1,C4.2f1 C6.3f2 C6.3f3 C6.3f4,C6.3-1
C07,2,C6.4f4 C6.4f5 C6.4f6,C6.4-1
C07,3,C4.8f1 C4.8f2 C4.2f2 C4.2f3 C6.5f6,
C07,4,C6.5f1 C6.5f2 C6.5f7 C6.5f8 C6.5f13 C6.5f11 C6.5f12,C6.5-2 C6.5-7 C6.5-8 C6.5-9 C6.5-10 C6.5-11 C6.5-12 C6.5-13 C6.5-14 C6.5-15
C07,5,C6.5f5 C6.5f3 C6.5f4 C6.5f9 C6.5f10 C6.3f1,C6.5-1 C6.5-3 C6.5-5 C6.5-6
C07,6,C6.5f14 C6.5f15,C6.5-4
C07,7,C6.6f1 C6.6f2 C6.6f3 C6.6f4 C6.6f5 C6.6f6,C6.6-1 C6.6-2 C6.6-3 C6.6-4 C6.6-5 C6.6-6 C6.6-7 C6.6-8
C07,8,C6.7f1 C6.7f2 C6.7f3,C6.7-1 C6.7-2 C6.7-3
C06,MOVE,C6.4f1 C6.4f2 C6.4f3,
```

---

## End-of-Pack Notes: Forward Dependencies, Split Recommendations & NUMBERS WE ADDED

### Forward Dependencies
- **C06:** `C07` covers borrower remedies (`s. 15` management takeover, `s. 16` compensation bar, `s. 17` DRT 45-day application, `s. 18` DRAT appeal & deposit) previewed in C06's Homework and `C6.1-4`/`C6.1-27`/`C6.1-30`. `C16`/IBC modules cover the full 8-tier `s. 53` liquidation waterfall referenced in `C6.1f7`, `C6.1f21`, `C6.1-17`, and `C16.15-12`; `C10`/`C12` cover `s. 26E` priority and `s. 31` exclusions.
- **C07:** Borrows RDB Act `s. 3(1)`/`s. 8(1)` forum definitions and `s. 24`/`s. 30(1)` clocks (covered in depth later in **C13–C17**), and references CERSAI `Rule 4(2F)-(2G)` attachment filings (`C6.4f6`), whose fuller registry framework sits in **C10–C12**.

### Class Size & Split Recommendations
- **C06 (47 total facts; 44 unique after 3 `SAME` duplicates — exceeds 35):** Split into **C06A (Steps 1–4; 24 unique facts, 21 qids)** — *Definitions, 60-day `s. 13(2)` notice, `s. 13(13)` freeze, and 15-day `s. 13(3A)` reply* — and **C06B (Steps 5–8; 20 unique facts, 19 qids)** — *`s. 13(4)` measures, 60% consortium, Rule 8 symbolic possession, `s. 14` CMM/DM, sale/redemption, and `s. 13(7)` appropriation*.
- **C07 (39 total facts; 36 taught after moving `C6.4f1–f3` to C06 — exceeds 35):** Split into **C07A (Steps 1–4; 19 facts)** — *Management takeover, `s. 16`, DRT/DRAT setup, and `s. 17` filing* — and **C07B (Steps 5–8; 17 facts)** — *`s. 17(2)`/tenancy/timelines, RDB clocks, `s. 18` DRAT & caveat, and `s. 19` compensation*.

### NUMBERS WE ADDED
- **C06 (Story / Sums):** Carried over from C05: Shivappa's Krishna Rice Mills loan **₹100 lakh**, NPA **1 July 2025**. Added: `s. 13(2)` notice **15 July 2025**, objection **10 August 2025**, 15-day reply deadline **25 August 2025**, 60th day **13 September 2025**, earliest `s. 13(4)` **14 September 2025**; consortium example **₹200 lakh** (Bank A ₹80L, B ₹50L, C ₹40L, D ₹30L); auction examples on Shivappa's loan **₹112 lakh** total dues, **₹5 lakh** costs, **₹125 lakh** surplus sale / **₹95 lakh** shortfall sale; `s. 14` application **1 October 2025** (30d **31 Oct 2025**, 60d max **30 Nov 2025**); past-exam Q2/Q5 examples **₹60 lakh** loan, **₹4 lakh** rice bags, **₹12 lakh** buyer debt.
- **C06 (Separate Belagavi Case):** Netravathi Bank loan **₹140 lakh**, demand notice **₹148 lakh**, NPA **10 April 2025**, notice **20 April 2025**, objection **5 May 2025**, reply **18 May 2025**, 60th day **19 June 2025**, symbolic possession **22 June 2025**, Appendix IV publication **26 June 2025**, auction notice **30 June 2025**, redemption tender **2 July 2025**.
- **C07 (Story / Sums):** Hypothetical DRT-determined debt due on Shivappa's ₹100 lakh claim **₹92 lakh** (50% = ₹46 lakh, 25% = ₹23 lakh); hypothetical `s. 13(4)` possession **10 November 2025** (45d DRT **25 Dec 2025**, 60d target **23 Feb 2026**); DRT order receipt **2 March 2026** (30d DRAT **1 April 2026**, 90d caveat **30 June 2026**); CERSAI attachment orders **₹12 lakh** tax, **₹4.5 lakh** court, **₹8 lakh** court (fees ₹0 + ₹50 + ₹100 = ₹150).
- **C07 (Separate Guntur Case):** Pennar Mercantile Bank claim **₹80 lakh**, DRT-determined debt **₹72 lakh** (50% = ₹36 lakh, 25% = ₹18 lakh), `s. 13(4)` possession **10 November 2025**.
