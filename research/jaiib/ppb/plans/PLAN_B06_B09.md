# JAIIB_PPB_PLAN_B06_B09 r1 (Part 1 of 2): Class Plans for B06 and B07

## Input File Verification (Row Count & Last ID — All 8 Files)  
- `B06_facts.csv`: **28 rows**, last ID **`FB1-133`** (matches expected 28 / `FB1-133`).  
- `B06_questions.csv`: **26 rows**, last ID **`PPB-0577`** (matches expected 26 / `PPB-0577`).  
- `B07_facts.csv`: **24 rows**, last ID **`N4-10`** (matches expected 24 / `N4-10`).  
- `B07_questions.csv`: **29 rows**, last ID **`PPB-1997`** (matches expected 29 / `PPB-1997`).  
- `B08_facts.csv`: **25 rows**, last ID **`N24-6`** (matches expected 25 / `N24-6`).  
- `B08_questions.csv`: **24 rows**, last ID **`PPB-2046`** (matches expected 24 / `PPB-2046`).  
- `B09_facts.csv`: **27 rows**, last ID **`N21-15`** (matches expected 27 / `N21-15`).  
- `B09_questions.csv`: **57 rows**, last ID **`PPB-2039`** (matches expected 57 / `PPB-2039`).

All eight input files match expected counts and last IDs.

---

# Class B06 — Securities: land, goods, documents of title, book debts (B4.1–B4.6, B4.10, B4.13, B4.14)

## 1. Goal & Opening  
- **Goal:** Classify bank loan securities accurately (primary vs collateral, tangible vs unsecured) and apply the exact charge mode, valuation, and operational checks for land, goods, documents of title, book debts, supply bills, and vehicles.  
- **Opening (Kadamba Bank, Hosapete):** A cotton-ginning trader walks up to the loan desk at Kadamba Bank, Hosapete, carrying five papers for a working-capital and vehicle package: a house title deed, a warehouse receipt for stored cotton bales, a list of unpaid shopkeeper bills, a Government supply invoice, and a quotation for a delivery van. New officer **Keerthana** (who studied botany) whispers to veteran **Thimmaiah**, *"If he gives his brother's personal guarantee, isn't the whole loan fully secured?"* Branch manager **Gowri** smiles calmly: *"Before we name a single rule, ask what could go wrong for the customer and for us if that brother has no cash when the loan defaults."*

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: What Makes a Good Security — and When a Loan Counts as "Unsecured"  
- *Link:* Opening scene — Keerthana thinks a personal guarantee makes a loan "secured"; Gowri defines what RBI actually counts as tangible security.  
- **Core teaching (`FB1-88`–`FB1-96`; `FB1-98` is `SAME` of `FB1-90`):**  
  - **Good security traits (`FB1-88`):** Explain in plain words (like checking a house key before buying a house): clear marketable title, easy valuation, value stability, ready liquidity, easy storage/maintenance, low creation/enforcement cost, and freedom from prior encumbrances. Also note fire insurance with the **"Agreed Bank Clause"** so claim proceeds come straight to the bank (borrower pays premium, full value to avoid under-insurance).  
  - **Independent Valuation (`FB1-89`, `FB1-90`):** Property collaterals must be valued by professionally qualified independent valuers with no direct/indirect interest; for properties valued at **₹50 crore or above**, obtain **at least two** independent valuation reports.  
  - **Primary vs Collateral & Tangible vs Personal (`FB1-94`, `FB1-95`):**  
    - **Primary security** = the asset *created out of the bank's loan* (financed stock, machine, van, house). **Collateral security** = *extra* security over and above primary (third-party house, FD, LIC, personal guarantee).  
    - **Tangible/Impersonal security** (land, goods, shares, deposits) gives a right against the asset (*right in rem*); **Personal security** (guarantee/indemnity) gives only a right against a person (*right in personam*).  
  - **Prudential "Unsecured Exposure" Rule (`FB1-91`, `FB1-92`, `FB1-93`, `FB1-96`):** For prudential purposes, "security" means **tangible** security properly charged — **guarantees (even State Government guarantees), comfort letters, and project rights/licenses/authorisations do NOT count** as tangible security. An exposure is classified as **unsecured** if the realisable value of tangible security assessed ab-initio is **not more than 10%** (`<= 10%`) of the outstanding exposure. *Exception (`FB1-96`):* Annuities under BOT road/highway projects and toll collection rights *may* be treated as tangible security if the bank's right to receive them is legally enforceable and irrevocable.  
- **Depth:** **Asked often** (`PPB-0548` primary vs collateral, `PPB-1974` 10% unsecured rule) — teach slowly with clear examples.

### Step 2: Land and Buildings (Immovable Property)  
- *Link:* Now that Keerthana knows what tangible security is, she picks up the trader's house title deed.  
- **Core teaching (`FB1-97`, `FB1-99`):**  
  - **Charge mode (`FB1-97`):** Immovable property (land and buildings) is charged by **Mortgage** (transfer of an interest in specific immovable property to secure a loan; e.g., Equitable Mortgage or Simple Mortgage). Advantage: value generally appreciates and cannot be stolen; drawback: slower liquidity and complex title checks.  
  - **Pre-sanction checks:** Obtain a **Non-Encumbrance Certificate (NEC)** from the Sub-Registrar (confirming no prior mortgage/charge) plus a CERSAI search.  
  - **NPA Revaluation (`FB1-99`):** For NPA accounts with balance of **₹5 crore and above**, immovable property collateral must be revalued **once in 3 years**. *(Note: from 1 April 2027, IRACP Directions 2025 are replaced by RBI's 2026 ECL Stage 1/2/3 Directions.)*  
- **Depth:** **Asked often** (`PPB-0549`, `PPB-0550`, `PPB-0551`, `PPB-1976`) — clear home-loan mortgage + NEC + ₹5 Cr / 3-year NPA revaluation.

### Step 3: Goods & Inventory — Pledge vs Hypothecation & Drawing Power  
- *Link:* Next paper is the trader's cotton stock inside his ginning shed — can the bank lock it up, or does he need to keep running his machines?  
- **Core teaching (`FB1-100`, `FB1-101`, `FB1-102`):**  
  - **Look-alikes side by side:**  
    - **Pledge (`FB1-100`):** Goods in the **bank's possession** (bailment of goods as security).  
    - **Hypothecation (`FB1-101`):** Goods stay in the **borrower's possession** (raw materials, WIP, finished goods in a shop/factory). Bank protects itself via periodic stock statements, bank's name board, insurance with Agreed Bank Clause, and regular physical verification.  
  - **Drawing Power (DP) (`FB1-102`):** Must be computed from current stock statements **not older than 3 months** (excluding unpaid/obsolete stock; valued at lower of cost or market value).  
- **Depth:** **Asked once** directly (`PPB-0552`) and tested heavily in B09 — crisp contrast and 3-month stock-statement rule.

### Step 4: Documents of Title to Goods & Warehouse Receipts (Top Exam Zone!)  
- *Link:* What if the trader's cotton is sitting in a distant warehouse or on a railway wagon — how can Kadamba Bank take "possession" without moving a single bale?  
- **Core teaching (`FB1-103`, `FB1-104`, `FB1-105`, `N4-9`):**  
  - **Document of Title to Goods (Sale of Goods Act, 1930 s. 2(4), `FB1-103`):** Includes Bill of Lading, Dock-Warrant, Warehouse Keeper's Certificate, Wharfinger's Certificate, **Railway Receipt (RR)**, Multimodal Transport Document, and Delivery Warrant/Order. Transfer by endorsement/delivery gives the bank **constructive possession** (creating a **Pledge**, `FB1-104`). When the bank releases pledged goods/documents to the borrower for processing or sale, it takes a **Trust Receipt** (borrower holds goods/proceeds in trust for the bank).  
  - **What is NOT a document of title:** A **lorry receipt** from an unapproved transporter, or a **Post Parcel Receipt** (only evidence of dispatch for *small* quantities, like an airway bill — NOT a document of title).  
  - **Warehouse Receipt Rules (`N4-9`, `FB1-105`):**  
    - Only **Negotiable Warehouse Receipts (NWRs / e-NWRs)** issued by approved/WDRA-registered warehouses are acceptable — **never non-negotiable receipts**.  
    - Valid for delivery only till the **expiry of the declared shelf-life** of the stored goods (WDRA Act).  
    - Operational checks: issued in the **borrower's own name** (not freely endorsed receipts), **Grade I foodgrains only**, and mandatory **physical stock inspection** (existence, grade, shelf-life).  
    - **Limits (`FB1-105`):** Individual farmer loans up to **₹60 lakh** against pledge/hypothecation of agricultural produce (including WRs) for up to **12 months** qualify for crop-season NPA norms *(Thimmaiah's old-rule trap: old limit was ₹50 lakh, raised in 2025 Directions; note under 2025 PSL Directions, NWR/e-NWR cap is ₹90 lakh vs ₹60 lakh for other WRs, old ₹75L/₹50L)*.  
- **Depth:** **Asked very often** (13 questions in B06!) — teach slowly; drill NWR-only, Grade I foodgrains, physical inspection, constructive possession, Post Parcel Receipt trap, and ₹60L (old ₹50L).

### Step 5: Book Debts & Supply Bills (Actionable Claims)  
- *Link:* Now Keerthana looks at the trader's unpaid shopkeeper invoices and his Government department supply bill — there are no physical goods left to touch!  
- **Core teaching (`FB1-117`–`FB1-119`, `FB1-128`–`FB1-130`):**  
  - **Book Debts (`FB1-117`, `FB1-118`, `FB1-119`):** Unpaid customer receivables are **actionable claims**; assignment requires a **written instrument signed by the transferor**. Financed via Cash Credit/OD (hypothecation/assignment), Factoring, or Forfaiting. **Drawing Power exclusions:** exclude debts older than **90 days** (or stipulated cover period), inter-company/associate receivables, and disputed debts. Security interest over book debts must be filed with **CERSAI** (`FB1-119`).  
  - **Supply Bills (`FB1-128`, `FB1-129`, `FB1-130`):** Invoices drawn by contractors on Government departments, PSUs, or reputed corporates. **Crucial trap:** They are **NOT negotiable instruments or Bills of Exchange** until accepted — they are actionable claims charged by written Assignment (`FB1-129`). Bank precautions: verify inspection note/delivery challan, obtain an **irrevocable Power of Attorney (POA) registered with the paying authority** to receive payment directly, maintain **20–30% margin**, and track payment within the sanctioned cover period.  
- **Depth:** **Asked twice** (`PPB-1993`, `PPB-1998`) — crisp focus on >90-day DP exclusion, CERSAI filing, and supply bill = actionable claim + irrevocable POA.

### Step 6: Vehicle Finance (Hypothecation, EBLR & KFS)  
- *Link:* Last paper in the trader's folder: a quotation for a delivery van.  
- **Core teaching (`FB1-131`, `FB1-132`, `FB1-133`):**  
  - **Charge mode (`FB1-131`):** **Hypothecation** (borrower drives the van, so possession stays with borrower — NOT pledge!), with bank's hypothecation lien noted on the **RTO Registration Certificate (RC)** and comprehensive motor insurance carrying the bank's hypothecation clause.  
  - **Pricing & Disclosure (`FB1-132`, `FB1-133`):** Floating-rate retail vehicle loans must be benchmarked to an **External Benchmark Rate (EBLR)**, and new retail vehicle term loans require a **Key Facts Statement (KFS)** showing APR and amortisation schedule before execution.  
- **Depth:** **Asked once** (`PPB-0577` car loan = hypothecation) — clean 1-line rules for EBLR and KFS.

## 3. Depth Summary (B06)  
- **Step 1 (Good Security & Unsecured 10% Rule):** Asked often — slow on primary vs collateral & 10% tangible threshold.  
- **Step 2 (Land & Buildings):** Asked often — mortgage, NEC, ₹50 Cr (2 valuers), ₹5 Cr NPA (3-year revaluation).  
- **Step 3 (Goods: Pledge vs Hypothecation):** Asked once — sharp contrast + 3-month stock statement.  
- **Step 4 (Documents of Title & Warehouse Receipts):** Asked very often (13 Qs) — slowest step, full drill.  
- **Step 5 (Book Debts & Supply Bills):** Asked twice — >90-day exclusion, CERSAI, irrevocable POA.  
- **Step 6 (Vehicle Finance):** Asked once — hypothecation + RTO RC + EBLR + KFS.

## 4. Confusions (5 Pairs + 1-Line Test)  
1. **Primary Security vs Collateral Security** — *Test:* Bought with the bank's loan = Primary; extra safety cushion offered on top = Collateral.  
2. **Secured vs Unsecured Exposure (10% Rule)** — *Test:* If tangible security realisable value is `<= 10%` of outstanding (or only guarantees/licenses exist), it is **unsecured** — not just 0%.  
3. **Negotiable Warehouse Receipt (NWR) vs Non-Negotiable WR** — *Test:* Banks lend ONLY against **NWR / e-NWR** (Grade I foodgrains, borrower's own name, within shelf-life), never non-negotiable receipts.  
4. **Supply Bill vs Bill of Exchange** — *Test:* A supply bill on a Government department is an **actionable claim** (needs written assignment + irrevocable POA), NOT a negotiable Bill of Exchange.  
5. **Document of Title vs Post Parcel Receipt / Unapproved Lorry Receipt** — *Test:* Bill of Lading / Railway Receipt / NWR transfers constructive possession; a Post Parcel Receipt (small quantities) is only dispatch proof.

## 5. Mind Map (B06 — Max 4 Words per Leaf)  
- **Centre:** Bank Loan Securities  
  - **Basics & Unsecured**  
    - Primary: loan-created asset  
    - Collateral: extra safety security  
    - Guarantees not tangible security  
    - Tangible <= 10%: unsecured  
    - Two valuers >= ₹50Cr  
  - **Land & Goods**  
    - Land charged by mortgage  
    - NEC checks prior charges  
    - NPA ≥₹5Cr: 3-year reval  
    - Pledge: bank holds goods  
    - Hypothecation: borrower holds goods  
    - Stock statement ≤3 months  
  - **Documents of Title**  
    - s.2(4) SOGA constructive possession  
    - NWR/e-NWR only; Grade I  
    - Valid till shelf-life expiry  
    - Farmer norm: ₹60 lakh  
    - Post receipt: small quantities  
  - **Receivables & Vehicles**  
    - Exclude debtors >90 days  
    - File book-debt on CERSAI  
    - Supply bill: irrevocable POA  
    - Vehicle: hypothecation + RC  
    - Retail auto: EBLR, KFS

## 6. Sums (Basic Calculator `+ − × ÷ % √`, Worked Twice)

**Sum B06-1 (Unsecured Exposure 10% Test — `FB1-92`):**  
A borrower has an outstanding loan of ₹40,00,000 secured by a tangible asset with realisable value of ₹3,60,000 plus a State Government guarantee of ₹30,00,000. Is the exposure secured or unsecured? *(Examiner trap left out: State Govt guarantee is excluded!)*  
- *Method 1 (percentage of outstanding):*  
  - Ignore ₹30,00,000 State Govt guarantee (intangible).  
  - `360000 ÷ 4000000 × 100 = 9%` → Since `9% <= 10%`, classified as **Unsecured Exposure**.  
- *Method 2 (10% threshold check):*  
  - `4000000 × 10% = 400000`; `360000 <= 400000` → **Unsecured Exposure**. Match.

**Sum B06-2 (Drawing Power on Stock & Book Debts — `FB1-102`, `FB1-118`):**  
A trader submits a 1-month-old statement: paid stock ₹10,00,000 (25% margin), total debtors ₹6,00,000 of which ₹1,20,000 are older than 90 days (40% margin on eligible debtors). Calculate Drawing Power.  
- *Method 1 (eligible × (1 − margin)):*  
  - Stock DP: `1000000 × 75% = 750000`  
  - Eligible debtors: `600000 − 120000 = 480000`  
  - Debtors DP: `480000 × 60% = 288000`  
  - Total DP: `750000 + 288000 = ₹10,38,000`  
- *Method 2 (subtract margins):*  
  - Stock margin `1000000 × 25% = 250000` → `1000000 − 250000 = 750000`  
  - Debtors margin `480000 × 40% = 192000` → `480000 − 192000 = 288000`  
  - Total: `750000 + 288000 = ₹10,38,000`. Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)  
**Guntur — Palnadu Grameen Bank:** Credit officer **Lakshmi** appraises three proposals:  
1. Agro-trader **Srinivas** wants a ₹35 lakh pledge loan against a **non-negotiable** warehouse receipt for Grade II chilli/grain stored in an unapproved private godown, and also offers an e-NWR for Grade I paddy in a WDRA-registered warehouse.  
2. Contractor **Venkat** seeks finance against ₹20 lakh of unpaid supply bills drawn on a State Irrigation Department, claiming they are negotiable Bills of Exchange so no Power of Attorney is needed.  
3. A company seeks a ₹60 crore term loan against a commercial building valued at ₹65 crore by a single panel valuer.  
4. A retail customer takes a floating-rate car loan and asks what charge is created on the car.

**Questions:**  
1. Which warehouse receipt can Lakshmi accept from Srinivas, and what physical step is mandatory before disbursement? *(1 mark)*  
   - **Answer:** Only the **e-NWR** for **Grade I** produce in the WDRA-registered warehouse (never a non-negotiable receipt or unapproved private warehouse); Lakshmi must conduct **physical stock inspection** (verifying existence, grade, and shelf-life).  
2. Is Venkat right that Government supply bills are negotiable Bills of Exchange needing no POA? *(1 mark)*  
   - **Answer:** **No.** Supply bills are **actionable claims** (not negotiable Bills of Exchange), charged by written assignment, and require an **irrevocable Power of Attorney (POA)** registered with the paying department plus 20–30% margin.  
3. Is a single valuation report sufficient for the ₹65 crore commercial property? *(1 mark)*  
   - **Answer:** **No.** For properties valued at **₹50 crore or above**, banks must obtain **at least two** independent valuation reports.  
4. What charge is created on the car loan, and what pricing benchmark applies to a floating-rate retail auto loan? *(1 mark)*  
   - **Answer:** **Hypothecation** (noted on the RTO RC and motor insurance), benchmarked to an **External Benchmark Rate (EBLR)** (with a KFS provided before execution).  
5. If a project loan has only a State Government guarantee and ₹4 lakh of tangible security on a ₹50 lakh outstanding, how is it classified? *(1 mark)*  
   - **Answer:** **Unsecured exposure** — tangible security (`4 / 50 = 8%`) is `<= 10%` of outstanding, and a State Government guarantee does not count as tangible security.

### 5 Past-Exam Style Questions (Untouched Points)  
1. **NPA revaluation:** An NPA term loan has a balance of ₹6 crore secured by a factory building. How often must the immovable property be revalued?  
   - **Answer:** **Once in 3 years** (mandatory for NPA accounts with balance of ₹5 crore and above).  
2. **Trust Receipt:** When a bank releases pledged goods/documents of title to a borrower for processing or sale while keeping its pledgee rights, what document does the borrower sign?  
   - **Answer:** **Trust Receipt** (borrower holds goods and sale proceeds in trust for the bank).  
3. **Post Parcel Receipt:** Which statement about a Post Parcel Receipt is incorrect — (a) not a document of title to goods, (b) evidence of dispatch, (c) used for sending goods in large quantities, (d) similar to an airway bill?  
   - **Answer:** **(c)** — Post Parcel Receipts are used for sending goods in **small** quantities.  
4. **BOT road annuities:** Can legally enforceable and irrevocable annuities/toll collection rights under BOT highway projects be treated as tangible security?  
   - **Answer:** **Yes** (`FB1-96`), unlike ordinary project licenses/authorisations which are unsecured.  
5. **Book debts CERSAI & age:** Must security interest over book debts be filed with CERSAI, and which debtors are typically excluded from Drawing Power?  
   - **Answer:** **Yes**, movable/intangible security interests including book debts must be filed with **CERSAI**; debtors older than **90 days**, inter-company/associate receivables, and disputed debts are excluded from DP.

## 8. Homework (B06)  
A customer walks into Kadamba Bank, Hosapete, wanting a loan against his **fixed deposit held at another bank**, plus a second loan against his **LIC policy**, and a third loan against **gold ornaments**. Which of those three must Keerthana refuse on the spot, and which two are exempt from NPA classification if adequate margin exists? *(Answered in B07's opening.)*

## 9. Machine-Checked Coverage Table (B06)  
```csv  
lesson,step,fids,qids  
B06,1,FB1-88 FB1-89 FB1-90 FB1-91 FB1-92 FB1-93 FB1-94 FB1-95 FB1-96,PPB-0547 PPB-0548 PPB-1973 PPB-1974 PPB-1975  
B06,2,FB1-97 FB1-99,PPB-0549 PPB-0550 PPB-0551 PPB-1976  
B06,3,FB1-100 FB1-101 FB1-102,PPB-0552  
B06,4,FB1-103 FB1-104 FB1-105 N4-9,PPB-0553 PPB-0554 PPB-0555 PPB-0556 PPB-0557 PPB-0558 PPB-0560 PPB-0561 PPB-1977 PPB-1978 PPB-1979 PPB-1980 PPB-1981  
B06,5,FB1-117 FB1-118 FB1-119 FB1-128 FB1-129 FB1-130,PPB-1993 PPB-1998  
B06,6,FB1-131 FB1-132 FB1-133,PPB-0577  
B06,SAME,FB1-98,  
```  
*(Note on `SAME`: `FB1-98` repeats the ₹50 crore two-independent-valuers rule stated in `FB1-90`.)*

---

# Class B07 — Loans against policies, shares, deposits, gold (B4.7–B4.9, B4.11–B4.12)

## 1. Goal & Opening  
- **Goal:** Apply RBI's latest (2025/2026) LTV ceilings, rupee/weight caps, charge modes, pricing exemptions, and NPA rules for loans against life insurance policies, shares/debentures, term deposits, and gold/silver.  
- **Opening (Kadamba Bank, Hosapete — answering B06 homework):** A local hardware merchant arrives at Kadamba Bank's loan counter with three folders: an FDR from *another* bank, his LIC policy bond, and his family's gold bangles. Answering the homework from B06, **Keerthana** checks with **Gowri** and gives the crisp split: Kadamba Bank must **refuse the other bank's FDR** immediately; the **LIC policy** (and own-bank FDs) are **exempt from NPA classification** while adequate margin exists; but **gold ornaments are NOT exempt** from 90-day NPA norms even with high margin! **Thimmaiah** chuckles: *"And don't quote my old ₹20 lakh demat share limit or flat 75% gold LTV — RBI changed both in 2025–2026."*

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Advances Against Life Insurance Policies (Assignment & Surrender Value)  
- *Link:* Opening scene — Keerthana picks up the merchant's LIC policy bond first and asks whether the bank should "pledge" it.  
- **Core teaching (`FB1-106`, `FB1-107`, `FB1-108`, `N21-8`):**  
  - **Charge & Parties (`FB1-106`):** A life policy is an **actionable claim**, so the charge is **Assignment** in writing signed by the policyholder and registered with the insurer (NOT pledge/hypothecation). Relationship: **Assignor** (customer) and **Assignee** (bank).  
  - **Loan Basis, Precautions & Disadvantages (`FB1-106`, `FB1-107`):** Loan is linked to **Surrender Value** (never Sum Assured). Key precautions: verify policy is in force, regular premium payment (otherwise policy lapses), age admitted, no onerous/restrictive clauses (e.g., Married Women's Property Act trust or children's deferred endowment). Note: **insurable interest** is mandatory at policy inception (so "proposer may not have insurable interest" is an *incorrect* statement / NOT a bank disadvantage).  
  - **NPA & Income Recognition (`FB1-107`, `FB1-108`):** Advances against LIC policies (like own FDs, NSCs, KVPs) **need NOT be treated as NPA** and interest may be booked on accrual basis *provided adequate margin (surrender value) is available*.  
  - **Director Loan Exemption (`N21-8`):** Under RBI's Section 20 BR Act Directions (Jan 5, 2026), loans to a bank's own **director** against **government securities, LIC policies (within surrender value), or own fixed deposits** are *exempted* from the Section 20 prohibition (unlike loans against the bank's own shares or another bank's FDR).  
- **Depth:** **Asked very often** (`PPB-0564` recalled 12 times!) — teach Assignment, Surrender Value, NPA exemption, and Section 20 director exemption slowly.

### Step 2: Advances Against Shares, Equity MFs, IPO/FPO/ESOP (2026 RBI Rules!)  
- *Link:* Next, a salaried investor walks in wanting a loan against his demat shares and an ESOP subscription — Thimmaiah starts quoting ₹20 lakh, and Gowri updates him with RBI's 2026 numbers.  
- **Core teaching (`FB1-109`–`FB1-113`, `N21-5`, `N21-6`, `N21-7`):**  
  - **Charge & Prohibitions (`FB1-109`, `FB1-113`, `N21-7`):** Charge is **Pledge** (depository pledge for demat shares). **Prohibited:** loans against the **bank's own shares/securities** (except specified Long-Term Infrastructure Bonds to individuals), **partly paid shares**, or **securities under lock-in**.  
  - **2026 Individual Caps & LTV (`FB1-109`–`FB1-112`, `N21-6`):**  
    - **Listed shares & convertible debt:** Max **60% LTV** (min **40% margin**) *(Old trap: 50% margin)*.  
    - **Aggregate individual cap** (listed shares, equity MFs, ETFs): **₹1 crore per individual** *(Old trap: ₹20 lakh demat / ₹10 lakh physical)*.  
    - **Secondary-market acquisition sub-limit:** Max **₹25 lakh** per individual within the ₹1 crore cap.  
    - **IPO / FPO / ESOP subscription (`N21-6`):** Max **₹25 lakh** per individual (banking system level) and max **75% of subscription value** (min **25% cash margin**) *(Old trap: 90% or ₹20 lakh)*.  
    - **Continuous LTV monitoring (`FB1-112`):** Any LTV breach must be rectified within **7 working days**.  
  - **Section 19(2) BR Act Holding Cap (`N21-5`):** A banking company cannot hold shares in any company (as pledgee, mortgagee, or owner) exceeding **30% of that company's paid-up share capital** OR **30% of the bank's own paid-up share capital and reserves**, whichever is less *(Trap: do not confuse with 40% aggregate Capital Market Exposure cap or forget "and reserves")*.  
- **Depth:** **Asked very often** (10 questions!) — drill every 2026 figure side-by-side with its old-rule trap (`₹1 Cr` vs `₹20L`; `60% LTV` vs `50%`; `₹25L / 75%` ESOP vs `₹20L / 90%`; `30%` s. 19(2) cap; `7 working days`).

### Step 3: Advances Against Listed Debt Securities (Debentures & Bonds)  
- *Link:* What if the investor brings rated non-convertible debentures instead of equity shares?  
- **Core teaching (`FB1-114`, `FB1-115`, `FB1-116`):**  
  - **Non-convertible listed debt (`FB1-114`):** Max LTV **85%** for **AAA-rated** and **75%** for **AA to BBB-rated** securities.  
  - **Prudential limits & Downgrade rule (`FB1-115`):** Banks fix their own prudential limits (outside the ₹1 crore equity cap), but if rated **below BBB(-)**, securities must be replaced or repaid within **30 working days**.  
  - **Convertible debt trap (`FB1-116`):** Listed **convertible** debentures/bonds are clubbed with listed shares and capped at **60% LTV** (NOT 85%/75%).  
- **Depth:** **Asked inside LAS (`PPB-0569`)** — crisp 3-number card (`85% AAA`, `75% AA–BBB`, `60% convertible`, `30 working days` downgrade).

### Step 4: Advances Against Term Deposits (Own FD vs Other Bank FD)  
- *Link:* Now back to the merchant's FD — why can Kadamba Bank lend easily against its own FD but never against another bank's FDR?  
- **Core teaching (`FB1-120`–`FB1-123`):**  
  - **Other bank's FDR (`FB1-120`):** Banks must **desist** from sanctioning advances against FDRs/term deposits of **other banks** (fraud/prior-lien risk).  
  - **Own-bank FD privileges (`FB1-121`, `FB1-122`):** Exempt from **Base Rate / MCLR / EBLR** pricing norms (typically FD rate + 1–2% spread, e.g., 10% loan on 6% FD = 4% spread, up to Board-approved LTV such as 90%), and **need NOT be classified as NPA** provided adequate margin is available.  
  - **NRI deposits (`FB1-123`):** Advances against **NR(E)** and **FCNR(B)** term deposits are subject to **FEMA, 1999** guidelines.  
  - **Minor's FD note:** Cannot grant a loan to a minor independently (incompetent u/s 11 ICA — full minor rules in B08).  
- **Depth:** **Asked often** (6 questions!) — teach own-FD vs other-bank-FD and pricing/NPA exemptions clearly.

### Step 5: Advances Against Gold & Silver (2025/2026 Tiered LTV & Weight Caps!)  
- *Link:* Finally, the merchant opens his velvet pouch of gold bangles — Thimmaiah says "flat 75% LTV", and Gowri shows RBI's 2025/2026 tiered gold & silver rules.  
- **Core teaching (`FB1-124`–`FB1-127`, `N4-10`):**  
  - **Charge & Locker Trap:** Charge is **Pledge** (physical possession with bank; on default bank can sell after reasonable notice u/s 176 ICA, taught in B09 — but bank can **NEVER** seize gold inside the borrower's safe deposit locker).  
  - **Tiered Consumption LTV (`FB1-124`):**  
    - Loan `<= ₹2.5 lakh`: max **85% LTV**  
    - Loan `> ₹2.5 lakh to ₹5 lakh`: max **80% LTV**  
    - Loan `> ₹5 lakh`: max **75% LTV** *(Old trap: flat 75% across all non-agri gold loans; RRB old ₹1L/₹2L bullet caps replaced by uniform weight/LTV rules)*.  
  - **Per-Borrower Weight Caps (`FB1-125`, `FB1-126`):**  
    - Ornaments: max **1 kg gold** / **10 kg silver**  
    - Coins: max **50 grams gold** / **500 grams silver** (memory hook: *"Silver = 10× Gold: 1 kg / 10 kg ornaments; 50 g / 500 g coins"*).  
  - **Bullet Repayment & NPA Trap (`N4-10`, `FB1-127`):** Bullet repayment consumption tenor capped at **12 months** (renewable **only after payment of accrued interest**). **Critical trap (`FB1-127`):** Unlike own FDs and LIC policies, gold loans are **NOT exempt** from NPA classification even with adequate margin!  
- **Depth:** **Asked very often** (`PPB-0573` gold LTV sum, `PPB-0574`–`PPB-0576`, `PPB-1997`) — drill the 3 LTV slabs, weight caps, 12-month bullet rule, and NO NPA exemption.

## 3. Depth Summary (B07)  
- **Step 1 (LIC Policies):** Asked very often (8 Qs) — slow on Assignment, Surrender Value, NPA & s. 20 exemptions.  
- **Step 2 (Shares / IPO / ESOP):** Asked very often (10 Qs) — slow on 2026 limits & s. 19(2) 30% cap.  
- **Step 3 (Listed Debt Securities):** Asked inside LAS — crisp LTV & 30-day downgrade card.  
- **Step 4 (Term Deposits):** Asked often (6 Qs) — own vs other-bank FD, MCLR/EBLR & NPA exemptions.  
- **Step 5 (Gold & Silver):** Asked very often (5 Qs incl. sum) — slow on tiered LTVs, weight caps, and NPA non-exemption.

## 4. Confusions (5 Pairs + 1-Line Test)  
1. **NPA Exemption: Own FD & LIC vs Gold Loan** — *Test:* Own FD & LIC = **exempt** from NPA if adequate margin exists; Gold loan = **NOT exempt** even with adequate margin.  
2. **2026 Share Cap vs Old Rule** — *Test:* Today = **₹1 crore** aggregate (`60%` LTV, `₹25L` secondary/ESOP at `75%`); Old = ₹20L demat / 50% margin / 90% ESOP.  
3. **Convertible vs Non-Convertible Listed Debt LTV** — *Test:* Non-convertible = **85%** (AAA) / **75%** (AA–BBB); Convertible = **60%** (clubbed with shares).  
4. **Section 19(2) BR Act (30%) vs Aggregate CME (40%)** — *Test:* Single company share-holding cap u/s 19(2) = **30%** of target paid-up capital or 30% of bank's paid-up capital & reserves (whichever is less); bank-wide CME = 40%.  
5. **Pledged Gold vs Safe Deposit Locker Gold** — *Test:* Pledged gold = bank can sell on default after reasonable notice; Locker gold = bank is lessor and can **never** seize it.

## 5. Mind Map (B07 — Max 4 Words per Leaf)  
- **Centre:** Financial & Gold Collaterals  
  - **LIC Policies**  
    - Charge by written assignment  
    - Linked to surrender value  
    - NPA exempt with margin  
    - Director loan s.20 exempt  
  - **Shares & Debt (2026)**  
    - Listed shares: 60% LTV  
    - Individual cap: ₹1 crore  
    - IPO/ESOP: ₹25L; 75% LTV  
    - LTV breach: 7 days  
    - s.19(2) cap: 30% lesser  
    - AAA debt: 85% LTV  
    - Downgrade <BBB-: 30 days  
  - **Term Deposits**  
    - Other-bank FD strictly barred  
    - Own FD: EBLR/NPA exempt  
    - NRE/FCNR(B): FEMA 1999 rules  
  - **Gold & Silver (2025/26)**  
    - Tiered LTV: 85%/80%/75%  
    - Ornaments: 1kg/10kg cap  
    - Coins: 50g/500g cap  
    - Bullet tenor: 12 months  
    - NOT exempt from NPA

## 6. Sums (Basic Calculator `+ − × ÷ % √`, Worked Twice)

**Sum B07-1 (Tiered Gold Loan LTV — modelling `PPB-0573`):**  
A customer pledges 70 grams of 22-carat gold ornaments whose intrinsic gold value is ₹4,20,000 (excluding ₹35,000 worth of precious stones) for a consumption loan. What is the maximum eligible loan? *(Examiner trap left out: precious stones are excluded from valuation, and check which slab applies!)*  
- *Method 1 (slab check + multiply):*  
  - Ignore ₹35,000 precious stones. Value = ₹4,20,000 → loan falls in `> ₹2.5L to ₹5L` slab → max LTV = **80%**.  
  - `420000 × 80% = ₹3,36,000`. (Check: ₹3.36L is indeed inside `> ₹2.5L to ₹5L`, and 70g <= 1 kg cap.)  
- *Method 2 (subtract 20% margin):*  
  - Margin: `420000 × 20% = 84000`; `420000 − 84000 = ₹3,36,000`. Match.

**Sum B07-2 (Loan Against Listed Shares & ESOP 2026 Caps — `FB1-109`, `N21-6`):**  
An employee applies for an ESOP subscription worth ₹40,00,000 and separately wants a loan against ₹1,50,00,000 of listed demat shares. Find the maximum eligible loan for each under RBI's 2026 rules.  
- *Method 1 (LTV vs rupee ceiling — lower applies):*  
  - ESOP: `4000000 × 75% = 3000000`, capped at **₹25,00,000** (min 25% cash margin).  
  - Demat shares: `15000000 × 60% = 9000000`, within ₹1,00,00,000 cap → **₹90,00,000** (if combined individual cap applies across eligible securities, total stays `<= ₹1 crore`).  
- *Method 2 (margin check):*  
  - Listed shares min 40% margin: `15000000 × 40% = 6000000`; `15000000 − 6000000 = ₹90,00,000`. Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)  
**Thrissur — Malabar Citizens Bank:** Branch officer **Divya** handles five requests:  
1. Bank director **Mathew** requests a ₹6 lakh personal loan against the ₹8 lakh surrender value of his LIC policy.  
2. Customer **Arjun** brings a ₹10 lakh Fixed Deposit Receipt issued by another scheduled bank and asks for an ₹8 lakh overdraft.  
3. Arjun also offers ₹3,00,000 worth of listed **convertible** debentures and asks for an 85% LTV loan (₹2,55,000) because the issuer is AAA-rated.  
4. Arjun takes a 12-month bullet gold loan against 800 grams of gold ornaments, fails to pay interest for 100 days past due date, and argues the account cannot turn NPA because the gold value still exceeds the loan by 25%.  
5. On default of Arjun's gold loan, Divya wonders if she can open Arjun's safe deposit locker at the branch and seize extra jewellery kept inside.

**Questions:**  
1. Can Malabar Citizens Bank grant the ₹6 lakh loan to its director Mathew against his LIC policy? *(1 mark)*  
   - **Answer:** **Yes.** Under RBI's Section 20 BR Act Directions (Jan 2026), loans to a bank's director against LIC policies (within surrender value), government securities, or own FDs are exempted from Section 20 prohibition.  
2. Can Divya sanction the ₹8 lakh overdraft against the other bank's FDR? *(1 mark)*  
   - **Answer:** **No.** RBI instructs banks to desist from sanctioning advances against FDRs/term deposits of **other banks**.  
3. Is Arjun entitled to 85% LTV on his AAA-rated **convertible** debentures? *(1 mark)*  
   - **Answer:** **No.** Listed **convertible** debt securities are clubbed with listed shares and capped at **60% LTV** (max ₹1,80,000), not the 85% non-convertible AAA debt ceiling.  
4. Is Arjun right that his overdue gold loan cannot become an NPA because adequate gold margin exists? *(1 mark)*  
   - **Answer:** **No.** Unlike own FDs and LIC policies, gold loans are **NOT exempt** from NPA classification norms even when adequate margin exists.  
5. Can Divya seize jewellery from Arjun's safe deposit locker to recover the defaulted gold loan? *(1 mark)*  
   - **Answer:** **No.** The bank can sell only the **pledged** gold after giving reasonable notice (ICA s. 176); it has no pledge or general lien over safe deposit locker contents.

### 5 Past-Exam Style Questions (Untouched Points)  
1. **BR Act s. 19(2) holding cap:** Under Section 19(2) of the Banking Regulation Act, 1949, a bank cannot hold shares in any company exceeding 30% of that company's paid-up share capital or 30% of what bank metric, whichever is less?  
   - **Answer:** **30% of the bank's own paid-up share capital and reserves**, whichever is less.  
2. **LTV breach & rating downgrade timelines:** Within how many working days must (a) an LTV breach on a loan against shares be rectified, and (b) a listed debt security downgraded below BBB(-) be replaced or repaid?  
   - **Answer:** **(a) 7 working days** for share LTV breach; **(b) 30 working days** for debt downgrade below BBB(-).  
3. **Own FD pricing & spread:** A bank grants a ₹2,50,000 loan at 10% p.a. against its own ₹5,00,000 FD paying 6% p.a. Is this permitted, and must it follow EBLR?  
   - **Answer:** **Yes** (50% LTV, 4% spread), and advances to depositors against their **own deposits** are **exempt** from Base Rate / MCLR / EBLR pricing norms.  
4. **Gold & silver coin weight caps:** What is the maximum aggregate weight of pledged coins per borrower for (a) gold coins and (b) silver coins?  
   - **Answer:** **(a) 50 grams** for gold coins; **(b) 500 grams** for silver coins.  
5. **Bullet gold loan renewal:** What is the maximum tenor of a consumption bullet-repayment gold loan, and what condition applies to its renewal?  
   - **Answer:** Maximum **12 months**, renewable **only after payment of accrued interest**.

## 8. Homework (B07)  
A customer walks into Kadamba Bank, Hosapete, noticeably intoxicated, and signs a Demand Promissory Note (DPN) for a loan — while his colleague signs a loan agreement in Singapore and mails it to India. Is the intoxicated borrower's DPN *void* or *voidable*, and how many days/months does the bank have to stamp a domestic DPN versus the Singapore agreement? *(Answered in B08's opening.)*

## 9. Machine-Checked Coverage Table (B07)  
```csv  
lesson,step,fids,qids  
B07,1,FB1-106 FB1-107 FB1-108 N21-8,PPB-0562 PPB-0563 PPB-0564 PPB-0566 PPB-1982 PPB-1983 PPB-1984 PPB-1985  
B07,2,FB1-109 FB1-110 FB1-111 FB1-112 FB1-113 N21-5 N21-6 N21-7,PPB-0567 PPB-0568 PPB-0569 PPB-1986 PPB-1987 PPB-1988 PPB-1989 PPB-1990 PPB-1991 PPB-1992  
B07,3,FB1-114 FB1-115 FB1-116,  
B07,4,FB1-120 FB1-121 FB1-122 FB1-123,PPB-0570 PPB-0571 PPB-0572 PPB-1994 PPB-1995 PPB-1996  
B07,5,FB1-124 FB1-125 FB1-126 FB1-127 N4-10,PPB-0573 PPB-0574 PPB-0575 PPB-0576 PPB-1997  
```  

# JAIIB_PPB_PLAN_B06_B09 r1 (Part 2 of 2): Class Plans for B08 and B09

*(Part 2 covers B08 and B09 plus end notes for the B06–B09 batch; input file verification is in Part 1.)*

---

# Class B08 — Contracts, agency, bailment and documents (B5.1–B5.3, B6.1–B6.2)

## 1. Goal & Opening  
- **Goal:** Apply core Indian Contract Act rules (validity, capacity, agency, bailment, banker's general lien) to bank loan documentation, stamping, registration, and limitation renewal.  
- **Opening (Kadamba Bank, Hosapete — answering B07 homework):** Answering the homework from B07, **Keerthana** stops a visibly intoxicated customer from signing a Demand Promissory Note (DPN) at Kadamba Bank, Hosapete. **Thimmaiah** says, *"Wait, isn't a drunk man's contract just voidable?"* **Gowri** shakes her head calmly: *"No — under Sections 11 and 12 of the Indian Contract Act, a person too intoxicated to form a rational judgment cannot contract at all; the agreement is **void**. And for the two loan papers on our desk: a domestic DPN must be stamped **before or at execution** (zero days after!), while an agreement executed outside India in Singapore has **3 months** from first receipt in India."*

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Valid Contracts, Competency & Consideration Exceptions (ICA ss. 2(h), 10–12, 25, 68)  
- *Link:* Opening scene — Keerthana stopped an intoxicated borrower; Gowri lays out the full validity gate for every bank loan paper.  
- **Core teaching (`FB1-134`, `FB1-135`, `FB1-136`, `N4-11`, `N21-9`, `N21-10`, `N21-11`):**  
  - **Definition (`N21-9`):** Under **s. 2(h)** ICA 1872, *"an agreement enforceable by law is a contract."*  
  - **Essential elements (`FB1-134`, `FB1-136`):** Offer & acceptance, intention to create legal relations, free consent (no coercion, undue influence, fraud, misrepresentation, mistake), competent parties, lawful consideration, lawful object, certainty, possibility of performance, and not expressly declared void. **Trap:** Mandatory writing and government registration are **NOT** general essentials under ICA (oral contracts are valid unless another statute like TPA/Registration Act requires it).  
  - **Competency (`FB1-135`, `N4-11`, `N21-11`):** Age of majority (18+), sound mind, not disqualified by law.  
    - **Intoxicated/delirious person (`N4-11`):** Incapable of understanding/rational judgment while drunk → agreement is **VOID** (not voidable!).  
    - **Minor (`N21-11`):** Minor's contract is void ab initio, EXCEPT under **s. 68** ICA, a person supplying **necessaries** suited to the minor's condition in life gets reimbursement from the **minor's estate/property only** (never personal liability).  
  - **Consideration exceptions (`N21-10`):** Commercial contracts need consideration, EXCEPT: (1) **Agency (s. 185)** needs NO consideration; (2) registered written agreements out of **natural love and affection** between near relatives (s. 25(1)).  
- **Depth:** **Asked very often** (`PPB-0578`–`0580`, `PPB-1999`–`2004`) — teach intoxicated = void, writing/registration NOT general essential, and s. 25(1)/s. 185 exceptions slowly.

### Step 2: Contract of Agency at the Branch (ICA Chapter X, ss. 182, 185, 222–223)  
- *Link:* Notice agency needs no consideration — where does Kadamba Bank act as an agent every single day?  
- **Core teaching (`FB1-137`, `FB1-138`, `FB1-139`, `N21-12`):**  
  - **Who is who (`FB1-137`):** Under ICA 1872 (Chapter X, **s. 182**), an **Agent** represents the **Principal** in dealings with third persons.  
  - **Banking agency examples (`FB1-139`):** Collecting cheques/bills, paying standing instructions, buying/selling securities for customers, and appointing Business Correspondents or Recovery Agents. **No consideration is necessary to create an agency (s. 185).**  
  - **Indemnity of Agent (`FB1-138`, `N21-12`):** Principal must indemnify the agent for all lawful acts within authority (s. 222). Crucially, under **s. 223 (`N21-12`)**, even if an agent acting in **good faith** on the principal's instructions inadvertently harms a third party's rights, the **principal** is liable to indemnify the agent (not the innocent agent personally).  
- **Depth:** **Asked often** (`PPB-0581`, `PPB-2005`, `PPB-2006`) — clear banking examples + s. 185 & s. 223.

### Step 3: Bailment & Banker's General Lien (ICA ss. 148, 151, 171)  
- *Link:* When a customer hands over a sealed box for safe custody or pledges gold/warehouse receipts, the bank is no longer just an agent — it holds the customer's goods.  
- **Core teaching (`FB1-140`, `FB1-141`, `FB1-142`):**  
  - **Bailment (s. 148, `FB1-140`):** Delivery of goods by **bailor** to **bailee** for a purpose upon a contract to return or dispose of them once accomplished. **Look-alike trap:** Pledge and safe-custody ARE bailments; an **agreement of sale** is NOT bailment (sale transfers ownership, not temporary possession). Warehouse receipts (linked from B06) transfer constructive possession as bailment/pledge.  
  - **Duty of Care (`FB1-142`):** Bailee bank must take as much care as a person of ordinary prudence would take of their own goods (s. 151).  
  - **Banker's General Lien (s. 171, `FB1-141`):** Statutory right to retain goods/securities bailed to the bank for a general balance of account, absent a contract to the contrary. **Trap:** Does **NOT** apply to **safe deposit locker** contents (lessor-lessee) or specific-purpose safe custody!  
  - *(Section-matching hook for `PPB-2001`: **124** Indemnity, **126** Guarantee, **128** Surety co-extensive, **148** Bailment, **171** Banker's General Lien.)*  
- **Depth:** **Asked often** (`PPB-2001`, `PPB-2007`, `PPB-2008`) — highlight bailment vs sale and locker exclusion from s. 171.

### Step 4: Loan Documents — DPN, Letter of Continuity, KFS & Sanction Sequence  
- *Link:* Now that the customer is competent and the contract is valid, what exact papers must Keerthana place in the loan folder — and in what order?  
- **Core teaching (`FB1-156`, `FB1-157`, `FB1-158`, `N5-7`):**  
  - **Sanction-to-Disbursement Order (story hook — *"App → KYC/CIC → Appraisal → Sanction+KFS → Stamp & Sign → CERSAI/RoC → Disburse → Monitor/AOD"*):** Clearly separate pre-sanction (application, KYC/CIC, inspection/appraisal, sanction letter + KFS) from post-sanction (stamped document execution, CERSAI/RoC charge registration, disbursement, renewal/AOD).  
  - **Core Loan Document Set (`FB1-156`):** (1) **Demand Promissory Note (DPN)** + DPN Delivery Letter; (2) Term Loan / Cash Credit Agreement; (3) **Letter of Continuity** (vital for running CC/OD accounts to prevent Clayton's Rule from wiping out security); (4) Deed of Hypothecation / Pledge / Mortgage; (5) Deed of Guarantee; (6) Memorandum of Deposit of Title Deeds; (7) Balance Confirmation / Acknowledgement of Debt (AOD); (8) Letter of Set-Off. (Borrower-specific: Partnership Deed/Letter for firms; MOA/AOA/Board Resolution/RoC CHG-1 for companies; Trust Deed/Resolution for trusts.)  
  - **DPN Rules (`N5-7`):** Written unconditional signed undertaking to pay a certain sum **on demand** (NI Act s. 4) — **NOT** for a fixed predetermined repayment period! **Top exam trap:** Stamp duty on a **DPN** is **UNIFORM across India** (fixed by Central Government), whereas mortgage/hypothecation stamp duty varies by State!  
  - **KFS & SMA/NPA Disclosures (`FB1-157`, `FB1-158`):** Retail and MSME term loans must include a **Key Facts Statement (KFS)** summary box; agreements must state exact due dates, repayment frequency, principal-interest breakup, and examples of SMA/NPA dates.  
- **Depth:** **Asked very often** (`PPB-0610`, `PPB-0611`, `PPB-2040`–`2044` — DPN uniform stamp duty recalled 5+ times!) — drill DPN uniform stamp duty, on-demand nature, and Letter of Continuity.

### Step 5: Stamping, Registration, Execution Dates & Limitation (AOD)  
- *Link:* Keerthana has the signed papers — when must they be stamped, when must they be registered, and how does the bank keep them alive past 3 years?  
- **Core teaching (`FB1-159`–`FB1-162`, `N21-16`, `N22-1`; `N24-6` is `SAME` of `N21-16`):**  
  - **Stamping Timing (Indian Stamp Act, 1899):**  
    - Executed **in India (s. 17, `FB1-159`)**: **before or at the time of execution** (**0 days** after! 30/45/60/90 days are ALL wrong).  
    - Executed **outside India (s. 18(1), `N21-16`)**: instruments other than bills of exchange or promissory notes may be stamped within **3 months** after first receipt in India.  
  - **Registration (Registration Act, 1908, `FB1-160`, `FB1-161`, `N22-1`):**  
    - Compulsory for non-testamentary instruments creating/extinguishing rights of **₹100 and upwards** in immovable property (s. 17(1)(b); pure deposit of title deeds without written bargain is exempt).  
    - Present within **4 months** from date of execution (s. 23; do not confuse with 3 months stamping or 30 days RoC!).  
    - **Multiple signatories on different dates (`N22-1`):** For loan/limitation dating, the **last signature** completes execution; for registration (s. 24), 4 months runs from **each** execution.  
  - **Keeping Documents Alive (`FB1-162`):** Standard limitation period is **3 years**; obtain a written signed **Acknowledgement of Debt (AOD)** **before** expiry of limitation (an AOD taken *after* expiry does not revive u/s 18 Limitation Act — needs a fresh written promise u/s 25(3) ICA).  
- **Depth:** **Asked often** (`PPB-0612`, `PPB-2045`, `PPB-2046`) — drill the **"0 days / 3 months / 4 months / 3 years"** clock!

## 3. Depth Summary (B08)  
- **Step 1 (Contract Validity & Capacity):** Asked very often (9 Qs) — intoxicated = void, writing not general essential, s. 68 & s. 25(1)/185.  
- **Step 2 (Agency):** Asked often (3 Qs) — s. 182, s. 185 (no consideration), s. 223 good-faith indemnity.  
- **Step 3 (Bailment & General Lien):** Asked often (3 Qs) — bailment vs sale, s. 171 locker exclusion, section-match card.  
- **Step 4 (Loan Documents & DPN):** Asked very often (7 Qs) — DPN uniform stamp duty, on-demand rule, Letter of Continuity, KFS.  
- **Step 5 (Stamping, Registration & AOD):** Asked often (3 Qs) — 0 days / 3 months / 4 months / last-signature date / 3-year AOD.

## 4. Confusions (5 Pairs + 1-Line Test)  
1. **Intoxicated Person's Contract: Void vs Voidable** — *Test:* Under ss. 11–12 ICA, inability to form a rational judgment makes it **VOID** (not voidable).  
2. **Stamping Domestic vs Foreign Instrument vs Registration** — *Test:* Domestic stamp = **0 days after** (before/at execution); Foreign stamp = **3 months** of receipt; Registration = **4 months** of execution.  
3. **DPN Stamp Duty vs Mortgage/Hypothecation Stamp Duty** — *Test:* **DPN** stamp duty is **uniform across India** (Central); mortgage/hypothecation varies by State.  
4. **AOD Before vs After Limitation Expiry** — *Test:* Signed before 3 years = valid AOD (extends limitation); signed after 3 years = invalid as AOD (needs fresh promise u/s 25(3) ICA).  
5. **Bailment vs Agreement of Sale** — *Test:* Temporary delivery to return/dispose = **Bailment** (pledge, safe custody); transfer of ownership = **Sale** (not bailment).

## 5. Mind Map (B08 — Max 4 Words per Leaf)  
- **Centre:** Contracts, Agency & Documents  
  - **Contract Basics**  
    - s.2(h) enforceable agreement  
    - Writing not general essential  
    - Intoxicated contract is void  
    - Minor estate: s.68 necessaries  
    - Agency needs no consideration  
  - **Agency & Bailment**  
    - s.182 principal and agent  
    - s.223 good-faith agent indemnified  
    - s.148 bailment not sale  
    - s.171 lien excludes lockers  
  - **Loan Documents**  
    - DPN: payable on demand  
    - DPN stamp uniform India-wide  
    - Letter of Continuity: CC/OD  
    - KFS mandatory retail/MSME  
  - **Time Clocks**  
    - India stamp: before/at execution  
    - Abroad stamp: 3 months  
    - Immovable registration: 4 months  
    - Last signature completes execution  
    - AOD before 3-year expiry

## 6. Sums (Date & Clock Calculations, Worked Twice)  
**Sum B08-1 (Foreign Stamping vs Registration Deadline — modelling `PPB-2045` & `PPB-2046`):**  
An NRI executes a term loan agreement in Singapore on 10 February 2026; it is first received at an Indian branch on 1 March 2026. Separately, three promoters sign a mortgage deed in India on 22 Feb, 28 Feb, and 15 Mar 2026. Find (a) the last date to stamp the Singapore agreement, and (b) the execution date for loan limitation and the registration deadline for the last signatory.  
- *Method 1 (calendar forward count):*  
  - (a) Stamp Act s. 18(1) = **3 months** from first receipt (`1 March 2026 + 3 months` = **1 June 2026**).  
  - (b) Execution date for loan/limitation = last signature (**15 March 2026**); Registration Act s. 23/24 = **4 months** from execution (`15 March 2026 + 4 months` = **15 July 2026**).  
- *Method 2 (month-index check):*  
  - Month `3 + 3 = 6` (June 1); Month `3 + 4 = 7` (July 15). Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)  
**Nashik — Saptashringi Mercantile Bank:** Credit officer **Kavita** handles four documentation situations:  
1. NRI borrower **Prasad** signs a term loan agreement in Singapore (not a bill or DPN) and couriers it; it reaches Kavita's Nashik branch on 10 April. Prasad's brother claims it must be stamped within 30 days.  
2. Three co-promoters **Vinayak**, **Smita**, and **Prasad** sign a domestic Cash Credit agreement in Nashik on 2 March, 8 March, and 19 March respectively; the branch clerk stamps it on 25 March (6 days after execution).  
3. Kavita asks whether the bank should take a **Letter of Continuity** alongside the Demand Promissory Note for the running Cash Credit account.  
4. A branch recovery agent acting in good faith on the bank's lawful instructions accidentally causes a third-party loss; the agent fears personal liability.

**Questions:**  
1. By what date must Prasad's Singapore-executed loan agreement be stamped? *(1 mark)*  
   - **Answer:** Within **3 months** of first receipt in India — on or before **10 July** (s. 18(1) Indian Stamp Act, 1899; 30 days is wrong).  
2. What is the execution date of the three-promoter agreement, and was stamping it on 25 March legally valid? *(1 mark)*  
   - **Answer:** Execution date for loan/limitation is **19 March** (last signature). Stamping on 25 March is **invalid/defective** — domestic instruments must be stamped **before or at execution** (s. 17 Stamp Act; 0 days grace).  
3. Why must Kavita obtain a Letter of Continuity for the running Cash Credit account? *(1 mark)*  
   - **Answer:** To keep the DPN/security alive across fluctuating credits and debits and prevent **Clayton's Rule** from extinguishing the original debt/security.  
4. Who bears liability to indemnify the recovery agent who acted in good faith on the bank's instructions? *(1 mark)*  
   - **Answer:** The **bank (principal)** must indemnify the agent under **s. 223 ICA 1872**.  
5. Which loan document in the folder carries uniform stamp duty across all States in India? *(1 mark)*  
   - **Answer:** The **Demand Promissory Note (DPN)** (Central Government schedule under the Indian Stamp Act).

### 5 Past-Exam Style Questions (Untouched Points)  
1. **Contract sections match:** Match ICA Sections 124, 126, 128, 148, and 171 with their concepts.  
   - **Answer:** s. 124 = Indemnity; s. 126 = Guarantee; s. 128 = Surety's co-extensive liability; s. 148 = Bailment; s. 171 = Banker's General Lien.  
2. **Consideration exception:** Among a commercial loan, an agency contract, and a registered written natural-love gift between near relatives, which requires consideration?  
   - **Answer:** Only the **commercial loan** (agency u/s 185 and registered natural-love agreement u/s 25(1) need no consideration).  
3. **DPN repayment trap:** True or False — "Banks use a Demand Promissory Note when repayment is strictly for a predetermined fixed period."  
   - **Answer:** **False** — a DPN is payable **on demand** (NI Act s. 4).  
4. **Bailment vs Sale:** Which of the following is NOT a bailment — pledge, safe-custody deposit, or agreement of sale?  
   - **Answer:** **Agreement of sale** (transfers ownership, not possession for return/disposal).  
5. **Expired limitation:** A loan document's 3-year limitation period expired two months ago. Will a simple Acknowledgement of Debt (AOD) revive it?  
   - **Answer:** **No** — an AOD must be signed **before** limitation expires; after expiry, only a fresh written signed promise to pay u/s 25(3) ICA revives enforceability.

## 8. Homework (B08)  
A factory owner brings three assets to Kadamba Bank, Hosapete: his house title deeds, raw cotton inside his running factory, and a LIC policy. Can Keerthana use the same charge for all three, and once she registers a company's charge on **CERSAI**, is there still a rigid 30-day statutory deadline to file it? *(Answered in B09's opening.)*

## 9. Machine-Checked Coverage Table (B08)  
```csv  
lesson,step,fids,qids  
B08,1,FB1-134 FB1-135 FB1-136 N4-11 N21-9 N21-10 N21-11,PPB-0578 PPB-0579 PPB-0580 PPB-1999 PPB-2000 PPB-2002 PPB-2003 PPB-2004  
B08,2,FB1-137 FB1-138 FB1-139 N21-12,PPB-0581 PPB-2005 PPB-2006  
B08,3,FB1-140 FB1-141 FB1-142,PPB-2001 PPB-2007 PPB-2008  
B08,4,FB1-156 FB1-157 FB1-158 N5-7,PPB-0610 PPB-0611 PPB-2040 PPB-2041 PPB-2042 PPB-2043 PPB-2044  
B08,5,FB1-159 FB1-160 FB1-161 FB1-162 N21-16 N22-1,PPB-0612 PPB-2045 PPB-2046  
B08,SAME,N24-6,  
```  
*(Note on `SAME`: `N24-6` repeats the 3-month foreign-instrument stamping rule stated in `N21-16`.)*

---

# Class B09 — Charges: mortgage, pledge, hypothecation and the rest (B5.4, B5.5)

## 1. Goal & Opening  
- **Goal:** Match every asset class to its exact charge mode (Mortgage, Pledge, Hypothecation, Assignment, Lien, Set-Off, Appropriation), distinguish all six mortgages under TPA s. 58, and apply RoC and CERSAI registration rules.  
- **Opening (Kadamba Bank, Hosapete — answering B08 homework):** Answering the homework from B08, **Keerthana** lays the Hosapete factory owner's three assets side by side: house title deeds → **Mortgage** (immovable property); running factory cotton → **Hypothecation** (movable goods staying with the borrower); LIC policy → **Assignment** (actionable claim). **Thimmaiah** warns her, *"Better file it on CERSAI within 30 days or the portal locks you out!"* **Gowri** smiles: *"That rigid 30-day statutory cap was omitted on 24 January 2020 — you can file anytime, though our priority over other debts and taxes runs only from the date we register."*

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Pledge — Bailment as Security (ICA ss. 149, 172, 176)  
- *Link:* Start with the simplest movable charge — when the customer hands the goods (or godown keys) straight into Kadamba Bank's custody.  
- **Core teaching (`FB1-143`, `FB1-144`, `N5-5`, `N5-6`):**  
  - **Definition & Parties (`FB1-143`, `N5-6`):** Under **s. 172 ICA**, Pledge is a special bailment of movable goods as security for a debt/promise. **Pawnor** = borrower/bailor (keeps **ownership**); **Pawnee** = bank/bailee (gets **possession**).  
  - **Actual & Constructive Delivery (`N5-5`):** Possession passes by actual handover OR constructive delivery (handing over **godown keys**, **attornment** by warehouse keeper, or transferring a **document of title** u/s 149 ICA). If bank temporarily releases pledged goods for processing/sale, borrower signs a **Trust Receipt** (holds goods/proceeds in trust).  
  - **Default Remedies (`FB1-144`):** On default, pawnee may (a) sue on the debt while retaining goods, OR (b) sell the goods **only after giving reasonable notice of sale** (s. 176 ICA).  
  - **Priority & Safe-Custody Contrasts:** A valid pledge of an **NSC** registered with the Post Office has **priority over a nominee** (nominee receives only surplus). Goods left for **safe custody** (specific purpose) cannot be sold or held under banker's general lien (s. 171).  
- **Depth:** **Asked very often** (14 questions!) — drill Pawnor vs Pawnee, constructive delivery modes, Trust Receipt, and s. 176 reasonable notice.

### Step 2: Hypothecation, Assignment, Lien, Set-Off & Appropriation (The Movable & Claim Toolkit)  
- *Link:* What if the borrower needs to keep driving the car or spinning the cotton, or only has paper claims like book debts and LIC policies?  
- **Core teaching (`FB1-150`, `N4-12`, `N21-13`, `N24-2`; `N24-5` is `SAME` of `N21-13`):**  
  - **Hypothecation (`FB1-150`):** Defined under **Section 2(1)(n) of the SARFAESI Act, 2002** — charge on existing or future movable property **without transferring ownership or possession** (borrower keeps both: cars, WIP, stock-in-trade, machinery). On default, bank takes possession (it then operates like a pledge) and **can invoke SARFAESI**; unauthorised sale by borrower triggers loan recall, SARFAESI, and criminal breach of trust FIR.  
  - **Assignment (`FB1-150`, `N21-13`, `N24-2`):** Transfer of **actionable claims** (book debts, supply bills, third-party FDs) under **Section 130 of the Transfer of Property Act, 1882** (and life insurance policies under **Section 38 of the Insurance Act, 1938** by endorsement or separate signed instrument). **Key trap (`N21-13`):** Valid and complete upon executing a **signed written instrument** — prior notice to debtor or insurer consent is **NOT** mandatory for validity between parties (though notice stops the debtor from paying the assignor). Only rights/benefits transfer, not liabilities.  
  - **Quick Match Toolkit (`FB1-150`, `N4-12`):**  
    - **Gold loan** → Pledge (ICA s. 172); **Car/Stock** → Hypothecation (SARFAESI s. 2(1)(n)); **Home** → Mortgage (TPA s. 58); **LIC/Book debts** → Assignment (TPA s. 130 / Ins. Act s. 38); **Bailed securities** → Banker's General Lien (ICA s. 171); **Credit vs due debit** → Right of Set-Off.  
    - **Appropriation of Payments (`N4-12`, ICA ss. 59–61):** (1) Debtor directs (s. 59) → (2) Bank chooses, even time-barred (s. 60) → (3) Chronological order / **Clayton's Rule** (s. 61).  
- **Depth:** **Asked very often** (22 questions!) — slow on SARFAESI s. 2(1)(n), TPA s. 130 vs Insurance Act s. 38, and the 4-way product-to-charge match.

### Step 3: Property Transfers & the Six Types of Mortgage (TPA 1882 s. 58)  
- *Link:* Movable goods follow the Sale of Goods Act (`N5-4`), while land and buildings follow the Transfer of Property Act — how do the six mortgages differ?  
- **Core teaching (`FB1-145`–`FB1-149`, `N5-1`, `N5-2`, `N5-3`, `N5-4`, `N24-3`, `N24-4`):**  
  - **Transfer basics (`N5-1`, `N5-2`, `N5-4`, `N24-3`, `N24-4`):** Movable goods for a price = **Sale of Goods Act, 1930** (`N5-4`). Valid transfer under TPA requires a living person **competent to contract** and **entitled/authorised** to transfer (`N5-1`). **Compulsory registration:** Sale of tangible immovable property `>= ₹100` (`N5-2`; `< ₹100` may be by delivery or registered deed), **Gift** of immovable property (registered, signed, attested by 2 witnesses, `N24-3`), and **Lease** year-to-year / `> 1 year` / reserving yearly rent (`N24-4`).  
  - **The Six Mortgages (TPA s. 58, `FB1-145` — memory hook *"S-C-U-E-D-A"*: Simple, Conditional Sale, Usufructuary, English, Deposit of Title-Deeds, Anomalous):**  
    1. **Simple Mortgage (s. 58(b), `FB1-146`):** **NO possession** delivered; **personal covenant** to pay; sale only via **court decree** (or SARFAESI); compulsory registration (`>= ₹100`, 2 witnesses).  
    2. **Mortgage by Conditional Sale (s. 58(c), `N5-3`):** **Ostensible sale** becoming absolute on default / void on repayment; condition **MUST be in the same sale document**; no immediate absolute ownership, no personal liability; remedy = foreclosure.  
    3. **Usufructuary Mortgage (s. 58(d), `FB1-147`):** **Possession delivered**; bank retains possession and appropriates **rents/profits** toward debt; no personal suit or foreclosure.  
    4. **English Mortgage (s. 58(e), `FB1-148`):** Personal covenant to repay on a certain date + **absolute transfer** subject to reconveyance on repayment.  
    5. **Mortgage by Deposit of Title-Deeds / Equitable Mortgage (s. 58(f), `FB1-149`):** Delivering title deeds in **notified towns** with intent to create security; no compulsory registration (where no written bargain); outside SARFAESI, enforced by civil suit for sale (12-year limitation); mortgagee/bank files CERSAI.  
    6. **Anomalous Mortgage (s. 58(g), `FB1-145`):** Combination not falling into the first five.  
- **Depth:** **Asked very often** (15 questions!) — teach the 6-mortgage comparison table cleanly (Possession? Personal liability? Registration?).

### Step 4: Registering Charges — RoC (Companies Act s. 77) vs CERSAI (SARFAESI ss. 20, 23, 26, 26E)  
- *Link:* Creation of a charge is only half the job — how does Kadamba Bank announce its claim to the world and lock in priority over other lenders and tax authorities?  
- **Core teaching (`FB1-151`–`FB1-155`, `N21-14`, `N21-15`):**  
  - **Registrar of Companies — RoC (`FB1-151`, `FB1-152`, `FB1-153`):** Every **company** creating a charge on its assets (inside or outside India, tangible or intangible) must register it with RoC (Companies Act s. 77). Registration gives **deemed notice** to anyone acquiring the asset (`FB1-152`). Full payment/satisfaction must be intimated to RoC within **30 days** (`FB1-153`).  
  - **CERSAI (`FB1-154`, `FB1-155`, `N21-14`, `N21-15`):**  
    - **What it is (`FB1-154`):** Section 8 Government company operating the Central Registry under SARFAESI Act (s. 20, operational 2011) for immovable, movable, and intangible security interests — used by banks, FIs, NBFCs, HFCs, ARCs, and notified creditors to prevent multiple financing/fraud.  
    - **Priority superpower (`FB1-155`):** Registered secured creditors get **priority over all other debts and revenues/taxes/cesses** (SARFAESI s. 26E).  
    - **Timing (`N21-14`):** Amended **s. 23(1)** (w.e.f. **24 Jan 2020**) **omitted** the rigid 30-day statutory cap — filings can be made anytime, though priority runs from registration date *(Old trap: 30-day absolute cap)*.  
    - **Public search (`N21-15`):** Under **s. 26**, **any person (general public)** may inspect/search CERSAI electronic records during business hours on paying the prescribed fee (NOT limited to banks!).  
- **Depth:** **Asked often** (`PPB-0609`, `PPB-2035`–`2039`) — drill CERSAI priority (s. 26E), omitted 30-day cap (Jan 2020), public search (s. 26), and RoC 30-day satisfaction.

## 3. Depth Summary (B09)  
- **Step 1 (Pledge):** Asked very often (14 Qs) — slow on Pawnor/Pawnee, constructive delivery, s. 176 notice.  
- **Step 2 (Hypothecation, Assignment, Lien, Appropriation):** Asked very often (22 Qs) — slow on SARFAESI s. 2(1)(n), TPA s. 130, 4-way product match.  
- **Step 3 (Six Mortgages & TPA Transfers):** Asked very often (15 Qs) — slow on 6-type comparison & compulsory registration.  
- **Step 4 (RoC & CERSAI):** Asked often (5 Qs) — s. 26E priority, 2020 omitted 30-day cap, public search, RoC 30-day satisfaction.

## 4. Confusions (5 Pairs + 1-Line Test)  
1. **Pledge vs Hypothecation** — *Test:* Movable goods in **bank's** possession = Pledge (ICA s. 172); movable goods in **borrower's** possession = Hypothecation (SARFAESI s. 2(1)(n)).  
2. **Simple Mortgage vs Usufructuary Mortgage vs Equitable Mortgage** — *Test:* Simple = no possession + registered deed; Usufructuary = possession + rents/profits; Equitable = title-deed deposit in notified town.  
3. **TPA s. 130 Assignment vs Insurance Act s. 38** — *Test:* General actionable claims (book debts) = TPA s. 130; life insurance policies = Insurance Act s. 38 (both valid on signed written instrument without mandatory prior debtor/insurer consent).  
4. **CERSAI Filing Deadline vs RoC Satisfaction Deadline** — *Test:* CERSAI rigid 30-day cap was **omitted** in Jan 2020; RoC satisfaction intimation is still **30 days**.  
5. **Who Can Search CERSAI?** — *Test:* **Any person (general public)** on paying the prescribed fee (s. 26), NOT just banks.

## 5. Mind Map (B09 — Max 4 Words per Leaf)  
- **Centre:** Charges & Registration  
  - **Pledge (ICA s.172)**  
    - Pawnor owns; pawnee possesses  
    - Keys/RR: constructive delivery  
    - Sell after reasonable notice  
    - NSC pledge beats nominee  
  - **Hypothecation & Assignment**  
    - Hypothecation: SARFAESI s.2(1)(n)  
    - Borrower keeps movable possession  
    - Assignment: TPA s.130 written  
    - LIC assignment: Insurance s.38  
    - Debtor notice not mandatory  
  - **Six Mortgages (s.58)**  
    - Simple: no possession, registered  
    - Conditional: same-deed ostensible sale  
    - Usufructuary: possession plus rents  
    - English: transfer plus reconveyance  
    - Equitable: notified-town title deeds  
  - **RoC & CERSAI**  
    - RoC: deemed notice (s.77)  
    - RoC satisfaction: 30 days  
    - CERSAI: s.26E tax priority  
    - CERSAI 30-day cap omitted  
    - General public searches CERSAI

## 6. Sums (Registration & Priority Thresholds — Conceptual/No Complex Formula)  
*B09 is primarily legal classification and charge-matching; two quick numeric checks reinforced on a basic calculator:*  
- **Registration threshold check (`N5-2`):** Immovable property sale/mortgage value `>= ₹100` → compulsory registration (`₹99 < ₹100` may be by delivery for tangible sale; `₹100 >= ₹100` requires registered instrument).  
- **RoC satisfaction clock (`FB1-153`):** Full repayment on 10 May → RoC satisfaction intimation due within 30 days (`10 + 30 = 40 − 31 = 9 June`; check: 21 days left in May + 9 days in June = 30 days).

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)  
**Coimbatore — Kongu Industrial Bank:** Branch manager **Revathi** handles four security issues in the accounts of pump manufacturer **Murugan** and trader **Subramani**:  
1. Murugan's company borrows against raw steel and WIP staying in his factory floor, and unauthorisedly sells half the stock without informing the bank.  
2. Subramani pledges a ₹5 lakh NSC (registered with the Post Office, where his brother is named nominee) and also leaves antique brass lamps with the bank for safe custody. Subramani defaults on the loan.  
3. Murugan mortgages a rented warehouse by giving possession to the bank so the bank collects monthly rent towards the loan interest.  
4. A competing tax authority claims priority over Kongu Industrial Bank's CERSAI-registered mortgage, and a prospective buyer asks if an ordinary citizen is allowed to search CERSAI records.

**Questions:**  
1. What charge covers Murugan's factory stock, and what actions can Kongu Industrial Bank take on his unauthorised sale? *(1 mark)*  
   - **Answer:** **Hypothecation** (SARFAESI s. 2(1)(n)); the bank can recall the loan, take possession of remaining stock, invoke **SARFAESI**, and file an FIR for criminal breach of trust/cheating.  
2. On Subramani's default, does the bank's NSC pledge beat the brother's nomination, and can Revathi sell the antique brass lamps kept for safe custody? *(1 mark)*  
   - **Answer:** **Yes**, the registered NSC pledge has **priority over the nominee** (nominee gets only surplus); **No**, Revathi cannot sell or exercise general lien over the **safe-custody** lamps (specific-purpose bailment excluded u/s 171 ICA).  
3. Which of the six TPA mortgages did Murugan create on the rented warehouse? *(1 mark)*  
   - **Answer:** **Usufructuary Mortgage** (TPA s. 58(d) — possession delivered, mortgagee collects rents/profits).  
4. Between the tax authority and Kongu Industrial Bank's CERSAI-registered charge, who has priority? *(1 mark)*  
   - **Answer:** **Kongu Industrial Bank** — under SARFAESI s. 26E, CERSAI-registered secured creditors have priority over all other debts and revenues/taxes/cesses.  
5. Can the prospective buyer (an ordinary citizen) search CERSAI records? *(1 mark)*  
   - **Answer:** **Yes** — under SARFAESI s. 26, **any person (general public)** may search CERSAI electronically during business hours on paying the prescribed fee.

### 5 Past-Exam Style Questions (Untouched Points)  
1. **Conditional Sale condition:** In a Mortgage by Conditional Sale (TPA s. 58(c)), where must the condition of reconveyance on repayment be written?  
   - **Answer:** Embodied in the **same document** of ostensible sale (otherwise it is not a mortgage by conditional sale).  
2. **Equitable Mortgage enforcement:** Outside SARFAESI, if an Equitable Mortgage gives no independent power of sale, how must the bank enforce it on default?  
   - **Answer:** File a **civil suit for sale** to obtain a court decree (12-year limitation).  
3. **Constructive delivery in pledge:** Which of these validly creates a pledge — handing over godown keys, warehouse keeper's attornment, or endorsing a Railway Receipt?  
   - **Answer:** **All three** — each is valid constructive delivery u/s 149 r/w s. 172 ICA.  
4. **Compulsory registration under TPA:** Besides sale of immovable property `>= ₹100`, which other transfers of immovable property require a registered instrument?  
   - **Answer:** **Gift** of immovable property (signed, attested by 2 witnesses) and **lease** from year to year, exceeding 1 year, or reserving yearly rent.  
5. **RoC satisfaction filing:** Within how many days of full repayment of a company's registered charge must the company intimate satisfaction to the Registrar of Companies?  
   - **Answer:** Within **30 days** of satisfaction.

## 8. Homework (B09)  
Now that Kadamba Bank, Hosapete has perfected its charges and registered them on CERSAI, suppose a borrower still stops paying EMIs and the account crosses 30, 60, and 90 days overdue. When does an account move from SMA-0/1/2 to **NPA**, and what recovery tools can Gowri and Keerthana use next? *(Leads into B10.)*

## 9. Machine-Checked Coverage Table (B09)  
```csv  
lesson,step,fids,qids  
B09,1,FB1-143 FB1-144 N5-5 N5-6,PPB-0582 PPB-0583 PPB-0584 PPB-0598 PPB-0599 PPB-0607 PPB-0608 PPB-2013 PPB-2015 PPB-2027 PPB-2028 PPB-2029 PPB-2030  
B09,2,FB1-150 N4-12 N21-13 N24-2,PPB-0585 PPB-0586 PPB-0587 PPB-0588 PPB-0589 PPB-0590 PPB-0591 PPB-0592 PPB-0594 PPB-0595 PPB-0600 PPB-0602 PPB-0603 PPB-0604 PPB-2012 PPB-2014 PPB-2016 PPB-2017 PPB-2018 PPB-2020 PPB-2021 PPB-2024 PPB-2025 PPB-2031  
B09,3,FB1-145 FB1-146 FB1-147 FB1-148 FB1-149 N5-1 N5-2 N5-3 N5-4 N24-3 N24-4,PPB-0593 PPB-0596 PPB-0597 PPB-0601 PPB-0605 PPB-0606 PPB-2009 PPB-2010 PPB-2011 PPB-2019 PPB-2022 PPB-2023 PPB-2026 PPB-2032  
B09,4,FB1-151 FB1-152 FB1-153 FB1-154 FB1-155 N21-14 N21-15,PPB-0609 PPB-2035 PPB-2036 PPB-2037 PPB-2039  
B09,SAME,N24-5,  
B07,MOVE,,PPB-2034  
```  
*(Note on `SAME`: `N24-5` repeats the TPA s. 130(1) signed-written-instrument / no-mandatory-debtor-notice rule stated in `N21-13`. Note on `MOVE`: `PPB-2034` asks about disadvantages of advances against a Life Insurance Policy using `FB1-106`/`FB1-107`, which belong to B07 Step 1 alongside its sister question `PPB-1985`.)*

---

## End Notes (B06–B09)

### Forward Dependencies  
- **B06 & B07** briefly reference Mortgage (B09), Pledge default notice u/s 176 (B09), minor's contractual incapacity u/s 11 (B08), and the 2025 PSL ₹90 lakh NWR limit (`FB2-106` in PSL class) without teaching them in full.  
- **B08** previews Indemnity/Guarantee sections (ss. 124, 126, 128) in the section-match card ahead of the dedicated Indemnity & Guarantee lesson, and **B09** previews SARFAESI enforcement ahead of the NPA/Recovery classes.

### Class Fullness & Split Advice  
- All four classes sit comfortably below the 35-fact ceiling (**B06: 28**, **B07: 24**, **B08: 25**, **B09: 27**), so none requires an urgent split.  
- **B09** carries the heaviest past-question load (**57 questions** across 6 mortgages + pledge + hypothecation + assignment + CERSAI); if recording time runs tight, it splits cleanly into **B09a (Steps 1–2: Pledge, Hypothecation, Assignment, Lien & Appropriation)** and **B09b (Steps 3–4: Six Mortgages, TPA Registration, RoC & CERSAI)**.  
