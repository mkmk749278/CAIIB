# JAIIB_PPB_PLAN_A06_A11 r1 (Part 1 of 2): Class Plans for A06, A07, and A08

## Input File Verification (Row Count & Last ID — All 12 Files)

- `A06_facts.csv`: **28 rows**, last ID **`N16-6`** (matches expected 28 / `N16-6`).  
- `A06_questions.csv`: **59 rows**, last ID **`PPB-1295`** (matches expected 59 / `PPB-1295`).  
- `A07_facts.csv`: **30 rows**, last ID **`FA1-187`** (matches expected 30 / `FA1-187`).  
- `A07_questions.csv`: **36 rows**, last ID **`PPB-1334`** (matches expected 36 / `PPB-1334`).  
- `A08_facts.csv`: **25 rows**, last ID **`FA4-63`** (matches expected 25 / `FA4-63`).  
- `A08_questions.csv`: **57 rows**, last ID **`PPB-1600`** (matches expected 57 / `PPB-1600`).  
- `A09_facts.csv`: **54 rows**, last ID **`N13-13`** (matches expected 54 / `N13-13`).  
- `A09_questions.csv`: **31 rows**, last ID **`PPB-1576`** (matches expected 31 / `PPB-1576`).  
- `A10_facts.csv`: **24 rows**, last ID **`FA4-67`** (matches expected 24 / `FA4-67`).  
- `A10_questions.csv`: **38 rows**, last ID **`PPB-1606`** (matches expected 38 / `PPB-1606`).  
- `A11_facts.csv`: **40 rows**, last ID **`FA2-36`** (matches expected 40 / `FA2-36`).  
- `A11_questions.csv`: **37 rows**, last ID **`PPB-1417`** (matches expected 37 / `PPB-1417`).

All twelve input files match expected counts and last IDs.

---

# Class A06 — Accounts of firms, companies, trusts, minors and others (A4.2)

## 1. Goal & Opening

- **Goal:** Open and operate bank accounts safely for non-individual customers — sole proprietorships, partnerships, LLPs, HUFs, companies (OPC/Private/Public/Government), trusts, cooperative societies, and SHGs — knowing exact KYC documents, member caps, liability, and operational traps.  
- **Opening (Kadamba Bank, Hosapete):** Five business customers line up at Kadamba Bank, Hosapete: a grain merchant (sole proprietor), a three-partner dal mill, a newly incorporated LLP, an HUF whose elder son just passed away leaving a 22-year-old daughter, and a temple trust. New officer **Keerthana** asks **Thimmaiah**, *"Can't I use the same account-opening form for all of them?"* Branch manager **Gowri** steps over: *"Each one is a different legal body. Ask first: if someone dies or disputes a cheque, who is legally liable — and who can sign?"*

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Sole Proprietorships & Self Help Groups (SHGs)

- *Link:* Opening scene — start with the simplest business account (one owner) and the simplest community group (SHG).  
- **Core teaching (`FA1-129`, `FA1-135`):**  
  - **Sole Proprietorship (`FA1-129`):** Proprietor and firm are the **same legal person** (not a separate entity). Opening requires CDD of the proprietor + **any two** listed business/activity proofs (or **one** proof at bank's discretion with contact point verification).  
  - **Self Help Groups — SHGs (`FA1-135`):** To open an SHG savings account, **CDD of all office bearers suffices** — all-member CDD is **NOT** required at account opening (undertaken only at the time of **credit linking**).  
- **Depth:** **Asked twice** (`PPB-1275` sole prop) — crisp 2-rule contrast.

### Step 2: Partnership Firms — Implied Authority, Minors, Death & Non-Registration

- *Link:* Now two or more people join together by contract — what can one partner do alone, and what breaks the firm?  
- **Core teaching (`FA1-130`, `FA1-131`, `N1-34`, `N11-11`, `N11-12`, `N11-13`, `N11-16`, `N16-6`):**  
  - **Definition, Limit & Liability (`FA1-130`, `N1-34`, `N11-16`):** Relation between persons agreeing to share profits of a business carried on by all or any acting for all (Partnership Act, 1932 s. 4). Max partners = **50** uniformly (Companies Act s. 464 r/w Rule 10; *Thimmaiah's old trap: 10 banking / 20 non-banking under 1956 Act is obsolete*). Every partner has **joint and several unlimited personal liability**.  
  - **Implied Authority & Operations (`N11-11`):** Under s. 19(1), usual business acts bind the firm; under s. 19(2), implied authority does **NOT** allow opening a bank account in a partner's own name, submitting disputes to arbitration, or transferring immovable property without express authority. All partners sign the **partnership mandate letter**; if no mandate specifies operators, **all partners act jointly**. **Stop-payment trap:** Any single partner (even a sleeping partner) can give a valid stop-payment instruction!  
  - **Minor in Partnership (`FA1-131`, `N11-12`):** Cannot be a full partner, but with consent of **all** partners may be admitted to the **benefits of partnership**. Under s. 30(5), within **6 months** of attaining majority (or learning of admission, whichever is later), must give public notice electing in or out; **silence beyond 6 months** makes them a full partner personally liable from date of admission!  
  - **Death & Non-Registration (`N1-34`, `N11-13`, `N16-6`):** Subject to contract, a partner's **death dissolves the firm** — stop operations on debit/CC accounts to fix liability (Clayton's Rule) unless deed provides continuation. Registration is **optional** (firm remains legal), but under **s. 69(1)/(2)** an unregistered firm/partner **cannot file a suit** against third parties to enforce contractual rights (though third parties can sue the firm).  
- **Depth:** **Asked very often** (`PPB-0127` recalled 29 times! Plus 12 more Qs) — teach slowly, drilling 50-partner cap, 6-month minor election, stop-payment by any partner, death = stop operations, and s. 69 bar.

### Step 3: Limited Liability Partnerships (LLPs) — Separate Entity & Small LLP Thresholds

- *Link:* What if partners want partnership flexibility *without* unlimited personal liability or dissolution on death?  
- **Core teaching (`FA1-132`, `N1-26`, `N1-27`, `N1-28`, `N11-17`):**  
  - **Nature & Designated Partners (`FA1-132`, `N1-28`, `N11-17`):** Body corporate under LLP Act, 2008 with **separate legal entity** and **perpetual succession** (death of a partner does NOT dissolve it); allotted a **7-character alphanumeric LLPIN**. Min **2 partners** and min **2 individual Designated Partners** (at least 1 resident in India), each holding a **DPIN**. Each partner is an agent of the **LLP only** (NOT of other partners, s. 26). Liability is **limited to agreed contribution** (s. 28(1), except own wrongful act/fraud — which is why banks often seek guarantees when lending).  
  - **Small LLP Thresholds (`N1-26`, `N1-27`):** Must satisfy **BOTH**: contribution `<= ₹25 lakh` AND preceding FY turnover `<= ₹40 lakh` (Statement of Accounts & Solvency).  
- **Depth:** **Asked very often** (`PPB-0125` recalled 17 times! Plus 6 more Qs) — drill 2 DPs + DPIN, agent of LLP only, ₹25L / ₹40L small LLP, and perpetual succession.

### Step 4: Hindu Undivided Family (HUF) — Status, Karta & Daughters as Coparceners

- *Link:* Unlike a firm or LLP (created by contract/statute), the next customer's HUF is created purely by **birth/status** under Hindu law.  
- **Core teaching (`FA1-136`, `N1-29`):**  
  - **Creation & Coparceners (`N1-29`):** Created by **status** (Hindus, Buddhists, Jains, Sikhs — NOT by contract). Under Mitakshara law (Hindu Succession Amendment 2005), a **daughter** (married or unmarried) becomes a **coparcener by birth** in her own right just like a son; survivorship is abolished on a coparcener's death (share passes by testamentary/intestate succession u/s 6(3)).  
  - **Karta & Operations (`FA1-136`, `N1-29`):** Operated by the **Karta** (senior-most adult coparcener — **a woman/eldest daughter CAN be Karta**! E.g., if Karta dies leaving wife, 14-yr son, and 22-yr daughter → the **22-year-old daughter** becomes Karta). All adult coparceners sign the HUF mandate; account payee cheques in Karta's name may be collected into HUF account with mandate & precaution (`FA1-136`). **Liability trap:** Karta has **unlimited** personal liability; other coparceners have **limited** liability up to their HUF share. Death of a coparcener does NOT end the HUF.  
- **Depth:** **Asked very often** (`PPB-0122` recalled 17 times! Plus 8 more Qs) — drill woman/daughter as Karta, status not contract, and Karta unlimited vs coparcener limited liability.

### Step 5: Companies — OPC, Private, Public, Government, MOA/AOA & Form INC-20A

- *Link:* Next is a corporate customer with its own seal and Certificate of Incorporation (conclusive proof of legal existence).  
- **Core teaching (`FA1-133`, `FA1-134`, `N1-30`, `N1-31`, `N1-32`, `N1-33`, `N11-14`, `N11-15`, `N16-4`, `N16-5`):**  
  - **Member Caps (memory hook — *"1 / 2–200 / 7–∞"*):**  
    - **OPC (`N11-14`, `N16-4`):** Private company with **1 member** (s. 2(62)) + **1 mandatory nominee** in MOA (s. 3(1)(c)).  
    - **Private Company (`FA1-133`, `N11-15`, `N1-31`):** Min **2**, max **200** members (excluding present/past employees; joint holders = 1; *old 1956 trap: 50*). Prohibits public invitation for securities. **Deemed public trap (`N1-31`):** A private subsidiary of a public company is legally a **deemed public company**.  
    - **Public Company (`FA1-133`):** Min **7**, max **unlimited**.  
    - **Government Company (`N1-30`):** Not less than **51%** paid-up share capital held by Central/State Government(s) (including subsidiaries; *trap: >=51%, not 50%*).  
  - **MOA vs AOA & Opening (`N1-32`, `N16-5`, `FA1-134`, `N1-33`):**  
    - **MOA (s. 4):** External charter with 6 clauses (Name, Registered Office State, Objects, Liability, Capital, Subscription/Association where each subscriber takes `>= 1` share); acts beyond MOA are *ultra vires*. **AOA (s. 5):** Internal management rules, subordinate to MOA.  
    - **Account opening (`FA1-134`):** Requires Certificate of Incorporation, MOA, AOA, **Board of Directors' Resolution** (naming authorised signatories/joint operation), POA if any, PAN, and BO/signatory KYC.  
    - **Commencement declaration (`N1-33`):** Company with share capital must file director's declaration (**Form INC-20A**) within **180 days** of incorporation before commencing business or borrowing.  
    - Company can even be a partner in a firm if its MOA allows; perpetual succession means member death does not end the company.  
- **Depth:** **Asked very often** (17 questions!) — drill member limits (1 / 2–200 / 7–∞), >=51% Govt company, 180-day INC-20A, and MOA vs AOA.

### Step 6: Trusts & Cooperative Societies (and Minor Current Account Trap)

- *Link:* Last in line is the temple trust — how do we protect trust money from a trustee's personal debts?  
- **Core teaching (`N1-35`):**  
  - **Trust Account (`N1-35`):** Obtain certified Registration Certificate, **Trust Deed**, PAN (or Form 60), attorney/BO KYC, and names of settlor, trustees, protector, and beneficiaries. Operated strictly per the **Trust Deed** (jointly if silent; trustee can borrow/mortgage trust property ONLY if Trust Deed explicitly permits). **Protection rules:** Trustee's personal insolvency does NOT affect trust funds; bank **cannot set off** trust balances against a trustee's personal debt. A Trust *can* open a Current Account (whereas a minor cannot). If all trustees die without succession clause, court appoints new trustees.  
  - **Cooperative Society:** Certified Registration Certificate, Bye-laws, Managing Committee resolution, and signatory/BO KYC.  
- **Depth:** **Asked often** (6 questions!) — drill Trust Deed supremacy, no set-off against personal debt, and Trustee borrowing only if deed allows.

## 3. Depth Summary (A06)

- **Step 1 (Sole Prop & SHG):** Asked twice — crisp 2-proof & SHG office-bearer CDD rules.  
- **Step 2 (Partnership Firms):** Asked very often (13+ Qs) — slowest step: 50 cap, 6-month minor, stop-payment, death, s. 69.  
- **Step 3 (LLP):** Asked very often (7+ Qs) — 2 DPs/DPIN, agent of LLP only, ₹25L/₹40L small LLP.  
- **Step 4 (HUF):** Asked very often (9+ Qs) — daughter coparcener/Karta, Karta unlimited liability.  
- **Step 5 (Companies):** Asked very often (17 Qs) — 1/2–200/7–∞, >=51% Govt, 180-day INC-20A, MOA vs AOA.  
- **Step 6 (Trusts & Societies):** Asked often (6 Qs) — Trust Deed, no personal set-off, borrowing power.

## 4. Confusions (5 Pairs + 1-Line Test)

1. **Partnership Firm vs LLP** — *Test:* Firm = unlimited joint/several liability, dissolves on death, agent of other partners; LLP = limited liability, perpetual succession, agent of **LLP only**.  
2. **Karta vs Other HUF Coparceners** — *Test:* Karta (senior-most adult coparcener, male or female) has **unlimited** personal liability; other coparceners have **limited** liability.  
3. **MOA vs AOA** — *Test:* MOA = external charter (6 clauses, *ultra vires* boundary); AOA = internal management rules (subordinate to MOA).  
4. **Private Company vs Deemed Public Company** — *Test:* Private max = 200 members (old 50), no public invitation; but a private subsidiary of a public company is a **deemed public company**.  
5. **SHG Account Opening vs Credit Linking KYC** — *Test:* Office-bearer CDD suffices to **open** the savings account; all-member CDD happens at **credit linking**.

## 5. Mind Map (A06 — Max 4 Words per Leaf)

- **Centre:** Non-Individual Bank Accounts  
  - **Sole Prop & SHG**  
    - Proprietor: two activity proofs  
    - SHG open: office-bearers CDD  
    - All-member CDD: credit linking  
  - **Partnership & LLP**  
    - Max 50 partners uniform  
    - Minor: 6-month majority notice  
    - Unregistered firm barred s.69  
    - Any partner stops payment  
    - LLP: 2 DPs, DPIN  
    - Small LLP: ₹25L / ₹40L  
  - **HUF**  
    - Created by Hindu status  
    - Daughter coparcener by birth  
    - Woman can be Karta  
    - Karta: unlimited personal liability  
  - **Companies & Trusts**  
    - OPC 1; Pvt 2–200  
    - Public 7–∞; Govt ≥51%  
    - INC-20A within 180 days  
    - MOA external; AOA internal  
    - Trust: no personal set-off

## 6. Sums (Threshold Checks, Worked Twice)

**Sum A06-1 (Small LLP & Government Company Threshold Check — `N1-26`, `N1-27`, `N1-30`):** (a) An LLP has ₹20 lakh contribution and ₹45 lakh preceding FY turnover. Is it a "Small LLP"? (b) A company has ₹10 crore paid-up capital; Central Govt holds ₹2.6 crore and a State Govt holds ₹2.5 crore. Is it a Government Company?

- *Method 1 (direct test):*  
  - (a) Contribution `20L <= 25L` (Pass), Turnover `45L > 40L` (Fail) → **NOT a Small LLP** (must satisfy BOTH).  
  - (b) Total Govt holding: `2.6 + 2.5 = 5.1 crore`; `5.1 ÷ 10 × 100 = 51%` (`>= 51%`) → **Yes, Government Company**.  
- *Method 2 (threshold margin check):*  
  - (a) Turnover exceeds cap by `45 − 40 = ₹5 lakh` → Fail.  
  - (b) `51%` of `10 Cr = 5.1 Cr`; `5.1 >= 5.1` → Pass. Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)

**Belagavi — Malaprabha Urban Bank:** Branch officer **Rekha** handles five counter situations:

1. In an HUF account, the Karta dies leaving his wife, a 15-year-old son, and a **22-year-old married daughter Sneha**. The family asks who becomes the new Karta.  
2. In a 3-partner firm, sleeping partner **Girish** walks in and instructs Rekha to stop payment of a cheque signed by the managing partner.  
3. **Bharath**, a Designated Partner of an LLP (contribution ₹22 lakh, turnover ₹38 lakh), asks if the LLP dissolves when one partner dies and whether it qualifies as a Small LLP.  
4. A newly incorporated company with share capital wants to open a current account and borrow on Day 10 without filing Form INC-20A.  
5. A trustee wants the bank to adjust his personal overdue credit card bill from the trust's savings account.

**Questions:**

1. Who becomes the new Karta of the HUF account? *(1 mark)*  
   - **Answer:** **Sneha** (the 22-year-old married daughter) — under Mitakshara law, daughters (married or unmarried) are coparceners by birth, so the senior-most adult coparcener becomes Karta.  
2. Must Rekha honour sleeping partner Girish's stop-payment instruction? *(1 mark)*  
   - **Answer:** **Yes.** Any single partner (including a sleeping partner) can issue a valid stop-payment on a partnership account (cancellation requires all partners).  
3. Does Bharath's LLP qualify as a Small LLP, and does it dissolve if a partner dies? *(1 mark)*  
   - **Answer:** **Yes**, it is a Small LLP (`₹22L <= ₹25L` contribution AND `₹38L <= ₹40L` turnover); **No**, an LLP has perpetual succession and does not dissolve on a partner's death.  
4. Can the new company borrow before filing Form INC-20A? *(1 mark)*  
   - **Answer:** **No.** A company with share capital must file director's declaration **Form INC-20A** within **180 days** of incorporation before commencing business or borrowing.  
5. Can Rekha set off the trustee's personal credit card dues against the trust account? *(1 mark)*  
   - **Answer:** **No.** Trust funds are held in fiduciary capacity; set-off against a trustee's personal dues is strictly barred.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Minor admitted to partnership:** A minor admitted to partnership benefits turns 18 and gives no public notice for 8 months. What is his legal status?  
   - **Answer:** He automatically becomes a **full partner** (s. 30(5) Partnership Act — 6-month notice window expired), personally liable from date of admission to benefits.  
2. **Unregistered firm:** Does non-registration make a partnership firm illegal, or what exact disability does s. 69 impose?  
   - **Answer:** Registration is optional (firm stays legal), but under **s. 69** an unregistered firm/partner **cannot file a court suit** against third parties to enforce contractual rights.  
3. **Private subsidiary of public company:** A private limited company (30 members) becomes a subsidiary of a public limited company. How is it treated under the Companies Act, 2013?  
   - **Answer:** As a **deemed public company** (even if its articles remain private).  
4. **OPC requirements:** How many members and how many nominees must a One Person Company (OPC) have?  
   - **Answer:** **1 member** (s. 2(62)) and **1 mandatory nominee** named in its MOA (s. 3(1)(c)).  
5. **SHG account opening:** Must a bank complete CDD of all 15 members of an SHG before opening its savings account?  
   - **Answer:** **No** — CDD of **all office bearers** suffices to open the savings account; all-member CDD is done at **credit linking**.

## 8. Homework (A06)

A retired staff member who is also a senior citizen walks into Kadamba Bank, Hosapete to open a ₹5 lakh Fixed Deposit, while a Municipal Corporation asks to open a Savings Bank account. Can the retired staff senior citizen get **both** extra interest rates, and can Keerthana open a Savings account for the Municipal Corporation? *(Answered in A07's opening.)*

## 9. Machine-Checked Coverage Table (A06)

```
lesson,step,fids,qids
A06,1,FA1-129 FA1-135,PPB-1275
A06,2,FA1-130 FA1-131 N1-34 N11-11 N11-12 N11-13 N11-16 N16-6,PPB-0108 PPB-0112 PPB-0124 PPB-0127 PPB-0129 PPB-1271 PPB-1272 PPB-1276 PPB-1281 PPB-1283 PPB-1284 PPB-1286 PPB-1289 PPB-1293
A06,3,FA1-132 N1-26 N1-27 N1-28 N11-17,PPB-0099 PPB-0101 PPB-0104 PPB-0110 PPB-0125 PPB-1277 PPB-1280 PPB-1282 PPB-1295
A06,4,FA1-136 N1-29,PPB-0100 PPB-0102 PPB-0103 PPB-0106 PPB-0115 PPB-0122 PPB-0132 PPB-1270 PPB-1287 PPB-1290
A06,5,FA1-133 FA1-134 N1-30 N1-31 N1-32 N1-33 N11-14 N11-15 N16-4 N16-5,PPB-0105 PPB-0107 PPB-0109 PPB-0113 PPB-0114 PPB-0117 PPB-0118 PPB-0119 PPB-0120 PPB-0121 PPB-0123 PPB-0126 PPB-0130 PPB-0131 PPB-1267 PPB-1274 PPB-1279 PPB-1285 PPB-1288
A06,6,N1-35,PPB-0111 PPB-0116 PPB-0133 PPB-1268 PPB-1278 PPB-1292
```

---

# Class A07 — Deposits and the interest on them (A5.1–A5.3, A5.7)

## 1. Goal & Opening

- **Goal:** Apply RBI's current (2025/2026) rules on deposit products (BSBD, Savings, Current, Bulk Deposits, CDs), interest calculation, TDS thresholds, prohibited deposit practices, e-banking fraud liability, and deceased-claim settlement.  
- **Opening (Kadamba Bank, Hosapete — answering A06 homework):** Answering the homework from A06, **Keerthana** welcomes a retired Kadamba Bank officer (now 65) and confirms with **Gowri**: **Yes**, a retired staff member who is also a resident senior citizen may receive **both** the up-to-1% additional staff interest AND the senior-citizen extra TD rate! Meanwhile, she politely tells the **Municipal Corporation** clerk that Government departments and municipal bodies **cannot open a Savings Bank account** (only Current account — whereas SHGs, Section 8 companies, and DWCRA groups *are* permitted under Schedule I).

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Deposit Products — BSBD (April 2026 Rules), Bulk Deposits, CDs & DICGC

- *Link:* Opening scene — now walk through the four deposit counters at Kadamba Bank: BSBD, regular Savings/Flexi, Bulk Deposits, and CDs.  
- **Core teaching (`FA1-150`–`FA1-155`, `N2-1`, `N2-2`, `N2-3`, `N11-18`):**  
  - **BSBD Account (`FA1-150`, `FA1-151`, `FA1-152`):** Zero balance; **only 1 BSBD account** across all banks; convert existing SB to BSBD within **7 days**. At least **4 free withdrawals/month** (ATM/transfers) — **digital payments (UPI, NEFT, RTGS, IMPS, PoS) are NOT counted** as withdrawals (*old trap: electronic transfers used to count*). **New w.e.f. 1 April 2026 (`FA1-150`):** Mandatory free **cheque book (min 25 leaves/year)**, internet/mobile banking, and passbook!  
  - **Minimum Balance, Passbooks & DICGC (`FA1-153`, `FA1-154`, `FA1-155`):** Min **1 month's notice** before changing minimum balance/penalty; penal charges proportionate and **never turn balance negative**; Govt scholarship accounts = zero min balance/credit cap. Free passbook/monthly statement with branch address/phone, MICR, IFSC, and DICGC cover details. DICGC is statutorily liable to pay insured amount on bank liquidation (`FA1-155`). *(Note: branch takeover keeps original deposit contract terms unchanged; duplicate FDR requires stamped Indemnity Bond; Flexi deposit = auto-sweep combining SB/CA liquidity + FD interest; IBA Caution List flags fraudulent third-party entities.)*  
  - **Bulk Deposit Thresholds (memory hook — *"3 Cr big / 1 Cr rural-Tier3-4 / 15L small UCB"*):**  
    - SCBs (excluding RRBs) & Small Finance Banks: **₹3 crore and above** (`N2-1`; *old trap: ₹2 crore prior to June 2024*).  
    - RRBs & Local Area Banks (LABs): **₹1 crore and above** (`N2-2`).  
    - Scheduled UCBs Tier 3 & 4: **₹1 crore and above**; Tier 1 & 2 UCBs: **₹15 lakh and above** (`N11-18`).  
  - **Certificates of Deposit (`N2-3`):** Issued by **SCBs, RRBs, SFBs, and AIFIs** (min ₹5 lakh & multiples; **LABs cannot issue CDs**).  
- **Depth:** **Asked very often** (19 questions!) — drill BSBD 2026 rules, ₹3 Cr / ₹1 Cr / ₹15L bulk thresholds, and CD issuers.

### Step 2: Interest Rules — Savings, Term Deposits, Overdue/Holiday Maturity, Staff & TDS

- *Link:* Now that the deposit is opened, how much interest does Kadamba Bank pay — and when does TDS kick in?  
- **Core teaching (`FA1-156`–`FA1-162`, `N2-4`, `N11-19`, `N12-1`):**  
  - **Current & Savings Interest (`FA1-156`, `FA1-157`):** Current accounts earn **no interest**, EXCEPT deceased individual/sole-prop current account earns **SB interest** from date of death till repayment! Domestic SB interest is calculated on **daily product** basis (uniform up to **₹1 lakh**, differential allowed above ₹1 lakh; *old 10th-to-last-day abolished in 2010*) and credited **quarterly or shorter** (even on frozen accounts).  
  - **Term Deposit Rules (`FA1-158`–`FA1-162`, `N2-4`, `N11-19`):**  
    - Domestic TD min tenor = **7 days** (general max 10 years / 120 months); **mandatory premature withdrawal** on all individual TDs of **₹1 crore and below** (*old trap: ₹15 lakh*). NRE TD min = **1 year**; NRO TD min = **7 days**; FCNR(B) = 360-day year, 180-day intervals.  
    - **Staff & Senior Citizens (`FA1-159`, `N2-4`):** Up to **1% p.a.** extra to staff/retired staff (including officers on **deputation**, contract, or probation — NOT casual staff); higher TD rate to resident senior citizens (**NOT HUF/Karta** even if Karta is 60+); retired staff senior citizens may get **both**.  
    - **Holiday Maturity vs Overdue Unclaimed Trap (`N11-19` vs `FA1-160`):** Matures on Sunday/holiday → **contracted FD rate** for intervening non-business days (`N11-19`). Matures and stays **unpaid/overdue** → **LOWER** of SB rate or contracted FD rate (`FA1-160`).  
    - **Bulk Rate Disclosure (`FA1-162`):** Effective **1 Oct 2026**, disclose daily on website at **10:00 AM** (10-min grace, latest **10:10 AM**).  
  - **TDS Thresholds (s. 194A(3), w.e.f. 1 April 2025, `N12-1`):** **₹50,000** for regular depositors (old ₹40,000) and **₹1,00,000** for senior citizens (old ₹50,000).  
- **Depth:** **Asked very often** (12 questions!) — drill holiday vs overdue rate, ₹1 Cr premature withdrawal, ₹50K/₹1L TDS, and deputation staff eligibility.

### Step 3: Deposit Restrictions & Eligible Savings Account Holders

- *Link:* Can Kadamba Bank offer a free gold coin or pay brokerage to boost deposits? Gowri lays down RBI's red lines.  
- **Core teaching (`FA1-163`–`FA1-167`):**  
  - **No brokerage/commission (`FA1-163`):** Except door-to-door deposit agents, DSAs/DMAs, and BFs/BCs.  
  - **No lotteries/free trips (`FA1-164`):** Only inexpensive gifts `<= ₹250` (IBA code).  
  - **Ad & Other-Bank TD rules (`FA1-165`):** Ads cannot show only compounded yield without **simple interest p.a.**; no loans against **other banks' TDs**.  
  - **Who can/cannot open Savings Account (`FA1-166`):** Barred: Govt departments, municipal bodies, political parties, trading/business concerns. Allowed: individuals, HUF Karta, and **Schedule I** bodies (SHGs, **Section 8 companies**, registered Societies, DWCRA).  
  - **NRE Lien & IRD Scope (`FA1-167`):** **No lien** on NRE savings deposits; IRD Directions do not apply to Call/Notice/Term Money, Participation Certificates, Capital Gains 1988, or CDs.  
- **Depth:** **Asked once** (`PPB-1316` Municipal Corp barred) — crisp 5-point restriction card.

### Step 4: Unauthorised E-Banking Liability, Service Charges & Deceased Claim Settlement (April 2026!)

- *Link:* Finally, two urgent customer-service crises at the counter: an unauthorised UPI/net-banking debit, and a deceased depositor's family arriving with a death certificate.  
- **Core teaching (`FA1-183`–`FA1-187`):**  
  - **Unauthorised E-Banking (`FA1-183`, `FA1-184`):** Third-party breach → **Zero customer liability** if notified within **3 working days** of bank communication (customer negligence like sharing OTP = full loss till reported). Bank must give **shadow credit within 10 working days** (burden of proof on bank). *(Note: from 1 Jan 2027, RBI Third Amendment changes zero-liability window and shadow reversal to 5 calendar days each.)*  
  - **Service Charge Hike (`FA1-185`):** Min **30 days' prior notice** + cost-free exit option within 30 days.  
  - **Deceased Claim Settlement (w.e.f. 1 April 2026, `FA1-186`, `FA1-187`):**  
    - Timeline: settle within **15 calendar days** (mandatory delay compensation w.e.f. Apr 1, 2026).  
    - Simplified claim without nominee: harmonised **₹15 lakh** floor (`FA1-186`).  
    - Missing persons: claims `< ₹1 lakh` settled on FIR + police non-traceable report (else court civil-death order under BSA 2023 ss. 110–111). *(Note: an **administrator** is court-appointed via Letters of Administration when a person dies intestate.)*  
- **Depth:** **Asked often** (`PPB-0185`, `PPB-1333`, `PPB-1334`) — drill 15 calendar days, ₹15 lakh floor, deceased CA earning SB interest, and 3/10 working days (Jan 2027 5-day note).

## 3. Depth Summary (A07)

- **Step 1 (BSBD, Bulk Deposits, CDs):** Asked very often (19 Qs) — slow on 2026 BSBD & ₹3Cr/₹1Cr/₹15L bulk caps.  
- **Step 2 (Interest & TDS):** Asked very often (12 Qs) — slow on holiday vs overdue rate, ₹1 Cr premature withdrawal, ₹50K/₹1L TDS.  
- **Step 3 (Deposit Restrictions):** Asked once — crisp card on Schedule I savings & ₹250 gift limit.  
- **Step 4 (E-Banking & Deceased Claims):** Asked often (4 Qs) — 15 calendar days, ₹15L floor, deceased CA = SB interest.

## 4. Confusions (5 Pairs + 1-Line Test)

1. **FD Maturing on Holiday vs Overdue Unclaimed FD** — *Test:* Holiday maturity = **contracted FD rate** for intervening days; overdue unclaimed = **LOWER** of SB rate or contracted rate.  
2. **Bulk Deposit Thresholds Across Banks** — *Test:* SCB/SFB = **₹3 Cr**; RRB/LAB/Tier 3–4 UCB = **₹1 Cr**; Tier 1–2 UCB = **₹15 lakh**.  
3. **Senior Citizen Extra Rate: Individual vs HUF Karta** — *Test:* Resident senior citizen = **Yes** (retired staff gets both); HUF account = **No**, even if Karta is a senior citizen.  
4. **TDS Thresholds (Post-April 2025 vs Old)** — *Test:* Today = **₹50,000** regular / **₹1,00,000** senior citizen (Old = ₹40,000 / ₹50,000).  
5. **Deceased Current Account Interest** — *Test:* Live current account = **0%**; deceased individual/sole-prop current account = **SB interest** from date of death till repayment.

## 5. Mind Map (A07 — Max 4 Words per Leaf)

- **Centre:** Deposits & Interest Rules  
  - **BSBD & Bulk**  
    - BSBD: 25 free cheques  
    - Digital excluded from 4-limit  
    - SCB/SFB bulk: ≥₹3 crore  
    - RRB/LAB bulk: ≥₹1 crore  
    - LABs cannot issue CDs  
  - **Interest & TDS**  
    - SB: daily product, quarterly  
    - TD min 7 days  
    - Premature withdrawal ≤₹1 crore  
    - Holiday: contracted FD rate  
    - Overdue: lower of SB/FD  
    - TDS: ₹50K / ₹1L (2025)  
  - **Restrictions & Service**  
    - Gifts capped at ₹250  
    - Municipal body: no SB  
    - Zero liability: 3 days  
    - Shadow credit: 10 days  
    - Deceased claim: 15 days  
    - Simplified deceased floor: ₹15L

## 6. Sums (Basic Calculator `+ − × ÷ % √`, Worked Twice)

**Sum A07-1 (Savings Daily Product Interest — modelling `PPB-1314`):** A domestic savings account (3% p.a.) holds ₹80,000 for 20 days and ₹1,40,000 for 10 days in a 30-day month (365-day year). Find the interest for the month.

- *Method 1 (sum of daily products):*  
  - `80000 × 20 = 1600000`; `140000 × 10 = 1400000`; Total product = `3000000`  
  - Interest = `3000000 × 3% ÷ 365 = 90000 ÷ 365 = ₹246.58`  
- *Method 2 (separate slabs):*  
  - `80000 × 20 × 3 ÷ 36500 = 131.51`; `140000 × 10 × 3 ÷ 36500 = 115.07`; `131.51 + 115.07 = ₹246.58`. Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)

**Madurai — Vaigai Commercial Bank:** Officer **Karthik** handles five queries:

1. Retired bank officer **Sundaram** (age 64) places a ₹12 lakh FD and earns ₹92,000 interest in FY 2025–26; he asks if TDS applies.  
2. Depositor **Mala** has an ₹8 lakh FD (7.5% p.a.) that matured on Sunday; she comes on Monday to encash it, and Karthik wants to pay Sunday's interest at 3% SB rate.  
3. Mala also holds a BSBD account and made 3 ATM withdrawals plus 12 UPI payments this month; she fears she crossed the 4-withdrawal limit.  
4. A sole proprietor with ₹1,00,000 in his Current Account passes away without a nominee; his family submits a claim and asks how much they will get and how fast.

**Questions:**

1. Is TDS u/s 194A(3) deductible on Sundaram's ₹92,000 FD interest? *(1 mark)*  
   - **Answer:** **No.** Effective 1 April 2025, the annual TDS threshold for senior citizens is **₹1,00,000** (regular depositors ₹50,000).  
2. At what rate must Karthik pay interest for the intervening Sunday on Mala's matured FD? *(1 mark)*  
   - **Answer:** At the **contracted FD rate (7.5% p.a.)** on original principal (Para 13(8), IRD Directions 2025 — NOT the lower overdue SB rate).  
3. Did Mala's 12 UPI payments breach her BSBD 4-withdrawal limit? *(1 mark)*  
   - **Answer:** **No.** Digital payments (UPI, NEFT, RTGS, IMPS, PoS) are **excluded** from the 4 free monthly withdrawals in a BSBD account.  
4. What amount is payable on the deceased sole proprietor's ₹1,00,000 Current Account, and within how many days must the bank settle it? *(1 mark)*  
   - **Answer:** **₹1,00,000 plus SB interest** from date of death till repayment, settled within **15 calendar days** (and under the simplified ₹15 lakh no-nominee floor w.e.f. Apr 1, 2026).  
5. If Sundaram opens an FD in a Small Finance Bank for ₹1.5 crore, is it a Bulk Deposit? *(1 mark)*  
   - **Answer:** **No.** For SFBs and SCBs (excluding RRBs), the Bulk Deposit threshold is **₹3 crore and above** (raised June 2024).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Deputation staff:** Is a bank officer on deputation eligible for up to 1% p.a. additional staff interest on deposits?  
   - **Answer:** **Yes** (`N2-4` — deputation, probation, and fixed-duration contract officers are eligible; casual employees are not).  
2. **CD issuers:** Which of these cannot issue Certificates of Deposit — SCBs, RRBs, SFBs, or Local Area Banks?  
   - **Answer:** **Local Area Banks (LABs)** cannot issue CDs.  
3. **Differential SB rate:** Above what balance threshold may banks offer differential interest rates on domestic savings accounts?  
   - **Answer:** Above **₹1 lakh** (uniform rate mandatory up to ₹1 lakh).  
4. **Bulk rate website disclosure:** Effective 1 October 2026, by what time each business day must banks disclose bulk deposit rates on their website?  
   - **Answer:** **10:00 AM** with 10 minutes grace (latest **10:10 AM**).  
5. **Unauthorised e-banking:** In a third-party breach reported within 3 working days, what is the customer's liability and within how many working days must the bank give shadow credit?  
   - **Answer:** **Zero liability**; shadow credit within **10 working days** *(changing to 5 calendar days each w.e.f. 1 Jan 2027)*.

## 8. Homework (A07)

A customer's savings account has had no withdrawals for 26 months — only quarterly interest credits from Kadamba Bank. Is the account **inoperative** or still active, and if the customer later asks to appoint **four nominees** simultaneously on both her Fixed Deposit and her Safe Deposit Locker, can Keerthana allow simultaneous nomination on both? *(Answered in A08's opening.)*

## 9. Machine-Checked Coverage Table (A07)

```
lesson,step,fids,qids
A07,1,FA1-150 FA1-151 FA1-152 FA1-153 FA1-154 FA1-155 N2-1 N2-2 N2-3 N11-18,PPB-0144 PPB-0146 PPB-0148 PPB-0149 PPB-0152 PPB-0153 PPB-0154 PPB-0155 PPB-0156 PPB-0157 PPB-0158 PPB-0159 PPB-0161 PPB-0162 PPB-0163 PPB-0164 PPB-1302 PPB-1303 PPB-1308 PPB-1311
A07,2,FA1-156 FA1-157 FA1-158 FA1-159 FA1-160 FA1-161 FA1-162 N2-4 N11-19 N12-1,PPB-0150 PPB-0160 PPB-0165 PPB-1304 PPB-1305 PPB-1306 PPB-1307 PPB-1310 PPB-1312 PPB-1313 PPB-1314 PPB-1315
A07,3,FA1-163 FA1-164 FA1-165 FA1-166 FA1-167,PPB-1316
A07,4,FA1-183 FA1-184 FA1-185 FA1-186 FA1-187,PPB-0185 PPB-1333 PPB-1334
```

---

# Class A08 — Nominee, sleeping accounts, and orders from outside (A5.4, A5.6, A5.8–A5.9, A18.3)

## 1. Goal & Opening

- **Goal:** Handle inoperative accounts and DEAF transfers, apply the November 2025 multi-nominee rules, execute Court Garnishee and Tax Attachment Orders with exact balance priority, and produce certified entries under the Bankers' Books Evidence Act.  
- **Opening (Kadamba Bank, Hosapete — answering A07 homework):** Answering the homework from A07, **Keerthana** checks the 26-month-silent savings account: bank-credited interest does **NOT** count as a customer-induced transaction, so after **over 2 years** the account is **inoperative** (reactivated within 3 working days at ₹0 fee!). Next, the customer asks for **4 simultaneous nominees** on both her FD and her locker. **Gowri** clarifies the 1 November 2025 Banking Laws Amendment: *"Up to **4 nominees** are allowed on both — **simultaneously OR successively** on deposits, but **successively ONLY** on safe custody and lockers!"* Just then, a court bailiff walks in with a Garnishee Order Nisi.

## 2. Steps (with 1-Line Links & Memory Hooks)

### Step 1: Inoperative Accounts & Unclaimed Deposits (DEAF — s. 26A BR Act)

- *Link:* Opening scene — what happens if a silent account stays untouched for 2 years, and then for 10 years?  
- **Core teaching (`FA1-168`–`FA1-173`, `N2-5`, `N16-8`):**  
  - **2-Year Inoperative Rule (`FA1-168`, `FA1-171`, `FA1-172`, `FA1-173`):** SB/CA with no **customer-induced** transaction for **over 2 years** = inoperative (bank interest/charges don't count; **Standing Instructions & auto-renewal mandates DO count**; FDs are NOT inoperative while running). Annual review + alert after 1 year. **DBT / Govt scholarship** zero-balance accounts are segregated in CBS so they NEVER turn inoperative. Reactivation: fresh KYC, within **3 working days**, **₹0 charge**, no min-balance penalty while inoperative, SB interest continues, monitor reactivated account for **6 months** (never close unilaterally without notice).  
  - **10-Year Unclaimed & DEAF (`FA1-169`, `FA1-170`, `N2-5`, `N16-8`):** Unclaimed for **10 years or more** → transfer to RBI's **DEA Fund** (BR Act **s. 26A(2)**) within **3 months** of completing 10 years, tagged with a unique **UDRN** (annual unclaimed return to RBI within **30 days** of calendar year close). Foreign-currency unclaimed deposits crystallise into INR at 3 years past maturity (or at transfer). Refund from DEAF on interest-bearing deposits earns **3% p.a. simple interest** w.e.f. 11 May 2021 (*old traps: 4% till Jun 2018; 3.5% Jul 2018–May 2021*; non-interest-bearing = 0%).  
- **Depth:** **Asked very often** (`PPB-0166`–`0170`, `PPB-1317`–`1319` — foreign-currency crystallisation recalled 13 times!) — drill 2 yrs / 10 yrs / 3 months / 3% DEAF / ₹0 reactivation.

### Step 2: Nomination Facility — The November 2025 4-Nominee Overhaul (BR Act ss. 45ZA–45ZG)

- *Link:* How do we avoid lengthy death claims when a depositor passes away? By registering proper nominations.  
- **Core teaching (`FA1-179`–`FA1-182`, `N2-6`, `N2-7`):**  
  - **Sections & Origin (`FA1-179`):** Recommended by **Talwar Committee** (1975–77). **s. 45ZA** = Deposits; **s. 45ZC** = Safe Custody; **s. 45ZE** = Lockers; **s. 45ZG** = Successive priority.  
  - **Banking Laws (Amendment) Act, 2025 (w.e.f. 1 Nov 2025, `FA1-180`, `N2-6`, `N2-7`):**  
    - **Deposits (SB/CA/FD/Pension):** Up to **4 nominees**, **simultaneously** (explicit % shares totalling 100%) **OR successively** (*old trap: only 1 nominee*).  
    - **Safe Custody & Lockers:** Up to **4 nominees**, **successively ONLY** (effective for 1 person in priority order u/s 45ZG).  
  - **Practical Counter Rules (`FA1-181`, `FA1-182`):** Available for **sole proprietorships** too; only **natural individuals** can be nominees (a **temple trust CANNOT** be nominated!); **separate nomination** required for each account/FD; if customer declines, take declaration/record refusal — never delay account opening. Acknowledge registration/change/rejection within **3 working days** and print `'Nomination Registered'` + nominee name(s) on passbook/TDR. Legal status of nominee: **Trustee** for legal heirs (gives valid discharge to bank, not absolute owner).  
- **Depth:** **Asked very often** (11 questions!) — drill Nov 1, 2025 4-nominee split (deposits simultaneous/successive vs lockers successive only) and nominee = trustee.

### Step 3: Court Garnishee Orders (CPC O.21 R.46A) vs Tax Attachment Orders (Top Numerical & Case Zone!)

- *Link:* Suddenly the court bailiff hands Keerthana a **Garnishee Order Nisi** — what gets frozen, what escapes, and who gets paid first?  
- **Core teaching (`FA1-188`–`FA1-191`, `FA4-61`, `FA4-62`, `FA4-63`):**  
  - **Parties & Two Stages (`FA1-191`, `FA4-63`):** Issued by a **Civil Court** (CPC Order 21 Rule 46A / s. 60). Bank = **Garnishee**; Customer = **Judgment Debtor**; Decree-holder = **Judgment Creditor**. Stage 1: **Order Nisi** (freezes existing attachable credit balance, asks bank to show cause). Stage 2: **Order Absolute** (directs bank to pay attached sum into court). If no amount specified, entire attachable balance freezes.  
  - **What Garnishee Attaches — and What Escapes (`FA1-191`, `FA4-61`):**  
    - Attaches **ONLY clear credit balance** due/accruing due at the **exact time of service** (including credit balance in an OD account!).  
    - **ESCAPES:** **Future deposits** after service, **uncleared cheques** sent for collection, **unutilised OD limits**, **overseas branches** (e.g., Singapore — Indian court jurisdiction is India only), **deceased customer** (if death notice received before order → pay nominee), and **joint account** when order names only **1** debtor (no 50/50 split!).  
    - **ATTACHED:** **Sole proprietorship** account of individual debtor (same legal person), and **all 3 accounts** (joint + both individual) when order names **both joint debtors**!  
    - **Bank Priority:** Bank's **prior lien / Right of Set-Off** beats a subsequent Garnishee Order (e.g., ₹8L FD with ₹5L prior loan lien → only ₹3L attachable!). Two sequential orders: honour the **earlier** order first.  
  - **Garnishee vs Income-Tax Attachment Order (`FA1-191`, `FA4-62`):** Tax authority (ITO u/s 226(3)) issues Attachment Order independently — and **DOES attach future credits** too! Also: frozen SB keeps earning regular interest (`FA1-190`); frozen FD on maturity renews for equal original term if customer gives no choice (`FA1-189`); verify orders before releasing locker/safe-custody articles (`FA1-188`).  
- **Depth:** **Asked very often** (37 questions in A08!) — slowest step; drill Order Nisi vs Absolute, future-deposit contrast with IT Attachment, prior lien/set-off math, joint vs sole-prop rules, and Singapore branch jurisdiction.

### Step 4: Bankers' Books Evidence Act, 1891 (Certified Copies & Witness Protection)

- *Link:* After showing cause to the court, the lawyer demands Keerthana bring the branch's physical ledgers to court — must she carry them?  
- **Core teaching (`FA1-192`–`FA1-195`):**  
  - **Bankers' Books (`FA1-192`):** Ledgers, day-books, cash-books, account-books, and electronic/mechanical records used in ordinary business.  
  - **Certified Copies (`FA1-193`):** Admissible as **prima facie evidence** to the same extent as originals.  
  - **Officer Protection & Court Inspection (`FA1-194`, `FA1-195`):** No bank officer is compellable to produce original books or appear as witness when the bank is **not a party**, unless ordered by a Court/Judge for **special cause**. Court may order liberty to inspect/copy entries on a party's application.  
- **Depth:** **Asked once** (`PPB-0189`) — crisp 4-line card.

## 3. Depth Summary (A08)

- **Step 1 (Inoperative & DEAF):** Asked very often (8 Qs) — 2 yrs / 10 yrs / 3 months / 3% DEAF / ₹0 reactivation.  
- **Step 2 (Nomination — Nov 2025):** Asked very often (11 Qs) — 4 nominees (deposits simultaneous/successive; lockers successive only).  
- **Step 3 (Garnishee & Attachment):** Asked very often (37 Qs!) — slowest step with full scenario & numerical drills.  
- **Step 4 (Bankers' Books Evidence):** Asked once — certified copies = prima facie evidence.

## 4. Confusions (5 Pairs + 1-Line Test)

1. **Court Garnishee Order vs Income-Tax Attachment Order** — *Test:* Garnishee attaches **only existing clear balance** at service time (no future deposits); IT Attachment attaches **future credits too**.  
2. **Order Nisi vs Order Absolute** — *Test:* Nisi = freeze & show cause; Absolute = pay attached sum into court.  
3. **Nomination (Nov 2025): Deposits vs Lockers/Safe Custody** — *Test:* Up to 4 nominees in both, but Deposits = **simultaneous or successive**; Lockers/Safe Custody = **successive ONLY**.  
4. **Garnishee on Single Debtor's Joint Account vs Sole Proprietorship** — *Test:* Single debtor's **joint account** = NOT attached; single debtor's **sole proprietorship** = ATTACHED (same person).  
5. **Inoperative (2 yrs) vs Unclaimed/DEAF (10 yrs)** — *Test:* >2 years no customer transaction = Inoperative (at branch, ₹0 reactivation); ≥10 years unclaimed = transferred to RBI DEAF within 3 months (3% p.a. simple interest).

## 5. Mind Map (A08 — Max 4 Words per Leaf)

- **Centre:** Nominee, DEAF & Orders  
  - **Inoperative & DEAF**  
>     - 2 yrs: inoperative account  
    - Reactivate: 3 days, ₹0  
    - DBT accounts never inoperative  
    - ≥10 yrs: RBI DEAF  
    - DEAF transfer: 3 months  
    - DEAF interest: 3% simple  
  - **Nomination (Nov 2025)**  
    - s.45ZA/ZC/ZE: deposits/custody/lockers  
    - Deposits: 4 simultaneous/successive  
    - Lockers: 4 successive only  
    - Separate nomination per FD  
    - Nominee is legal trustee  
  - **Garnishee & Attachment**  
    - Order Nisi: freeze balance  
    - Order Absolute: pay court  
    - Garnishee skips future deposits  
    - IT attachment catches future  
    - Bank lien beats garnishee  
    - Single order skips joint  
  - **Bankers' Books Act**  
    - Certified copy: prima facie  
    - Officer exempt if non-party

## 6. Sums (Basic Calculator `+ − × ÷ % √`, Worked Twice)

**Sum A08-1 (Prior Bank Lien + Garnishee Order — modelling `PPB-1335` & `PPB-1583`):** A customer holds an ₹8,00,000 FD with a prior ₹5,00,000 loan lien marked by the bank. A Garnishee Order for ₹4,50,000 arrives at 1:30 PM, and the customer deposits ₹50,000 in his SB at 3:30 PM. What is the maximum attachable sum from the FD?

- *Method 1 (subtract prior lien first):*  
  - Free FD surplus: `800000 − 500000 = ₹3,00,000`  
  - Compare with ₹4,50,000 order: lower of `300000` and `450000` = **₹3,00,000** (3:30 PM deposit excluded).  
- *Method 2 (shortfall check):*  
  - Order `450000 − 300000 = 150000` unattached shortfall; `500000 (bank) + 300000 (court) = 800000`. Match.

**Sum A08-2 (Set-Off + IT Attachment Order + Cheque — modelling `PPB-1337`):** Account balance = ₹1,00,000. Bank receives an IT Attachment Order for ₹65,000, exercises prior Right of Set-Off of ₹10,000, and a ₹20,000 cheque arrives. What balance remains free, and does the cheque clear?

- *Method 1 (sequential deduction):*  
  - After set-off: `100000 − 10000 = 90000`; After IT attachment: `90000 − 65000 = ₹25,000`. -Wait: note in `PPB-1337` the account has ₹25,000 free after ₹10K set-off + ₹65K attachment, so if attachment freezes the account or ₹25K remains, check exact order terms (`100000 − 10000 − 65000 = ₹25,000`; if order attaches entire account until remitted, ₹20K cheque is returned).  
- *Method 2 (sum check):*  
  - `10000 + 65000 + 25000 = 100000`. Match.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case (Fresh Town, Bank & People)

**Vadodara — Vishwamitri Bank:** Branch manager **Nitin** receives a Court Garnishee Order Nisi for ₹2,00,000 at **1:00 PM** against individual judgment debtor **Harish**:

1. At 1:00 PM, Harish's sole proprietorship account holds ₹1,40,000 clear balance, plus a ₹30,000 cheque sent for collection (not yet cleared), and at **3:00 PM** Harish deposits ₹50,000 cash.  
2. Harish also holds a joint account (Either or Survivor) with **Jigna** having ₹3,00,000, and an account at the bank's **Singapore** branch.  
3. Separately, a customer tries to nominate a **registered temple trust** on her 3 FDs using a single combined form.

**Questions:**

1. How much of Harish's sole proprietorship account is attached by the 1:00 PM Garnishee Order? *(1 mark)*  
   - **Answer:** **₹1,40,000 only** — sole proprietorship is attached (same legal person as Harish), while the ₹30,000 uncleared cheque and the 3:00 PM ₹50,000 future deposit are **excluded**.  
2. Does the Garnishee Order attach Harish's joint account with Jigna or his Singapore branch account? *(1 mark)*  
   - **Answer:** **Neither** — an order against a single debtor never attaches a joint account (no 50/50 split), and an Indian civil court's Garnishee Order cannot attach an overseas (Singapore) branch account.  
3. If instead the Garnishee Order named **both Harish and Jigna** as joint judgment debtors, which accounts would be attached? *(1 mark)*  
   - **Answer:** **All** — their joint account (₹3,00,000) AND both of their individual accounts.  
4. Can Nitin register the temple trust as nominee on the 3 FDs using one single form? *(1 mark)*  
   - **Answer:** **No** on both counts — only **natural individuals** (never a trust) can be nominees, and a **separate nomination** must be filed for each FD.  
5. If a court asks Vishwamitri Bank (not a party to the suit) for Harish's account records, must Nitin carry original ledgers to court? *(1 mark)*  
   - **Answer:** **No** — under the Bankers' Books Evidence Act, 1891, **certified copies** are prima facie evidence and no officer is compellable to produce originals unless ordered for special cause.

### 5 Past-Exam Style Questions (Untouched Points)

1. **DEAF interest & deadline:** Within how many months of completing 10 years unclaimed must deposits be transferred to RBI's DEA Fund, and what interest rate applies on interest-bearing DEAF refunds?  
   - **Answer:** Within **3 months** (BR Act s. 26A(2)); **3% p.a. simple interest** (w.e.f. 11 May 2021).  
2. **Death before Garnishee:** A bank receives notice of a customer's death on 15 June and a Garnishee Order against that customer on 17 June. What should the bank do with the ₹20,000 balance?  
   - **Answer:** Pay the **registered nominee** (as trustee for legal heirs) — a Garnishee Order received after death notice does not attach the deceased's account.  
3. **Frozen FD maturity:** A Term Deposit is frozen by a law enforcement order and matures with no renewal instruction from the customer. What must the bank do?  
   - **Answer:** Renew it for a term **equal to the original term** (and continue crediting regular SB interest on frozen SB accounts).  
4. **Two Garnishee Orders:** Balance is ₹5,000; Order 1 (₹6,000) arrives at 10:03 AM and Order 2 (₹3,000) arrives at 1:03 PM. Which order gets the ₹5,000?  
   - **Answer:** **Order 1 (10:03 AM)** attaches the entire ₹5,000; inform the court for Order 2 that no balance remains.  
5. **Nomination committee:** Which committee recommended introducing statutory nomination in Indian bank accounts?  
   - **Answer:** **Talwar Committee** (1975–77).

## 8. Homework (A08)

A customer brings a torn, soiled ₹500 note and a suspected counterfeit ₹500 note to the cash counter at Kadamba Bank, Hosapete, while another customer complains that a failed ATM transaction took 8 days to reverse. Must Keerthana impound the fake note or return it, and how much daily penalty must the bank pay for a delayed ATM reversal? *(Answered in A09's opening.)*

## 9. Machine-Checked Coverage Table (A08)

```
lesson,step,fids,qids
A08,1,FA1-168 FA1-169 FA1-170 FA1-171 FA1-172 FA1-173 N2-5 N16-8,PPB-0166 PPB-0167 PPB-0168 PPB-0169 PPB-0170 PPB-1317 PPB-1318 PPB-1319
A08,2,FA1-179 FA1-180 FA1-181 FA1-182 N2-6 N2-7,PPB-0177 PPB-0178 PPB-0179 PPB-0180 PPB-0181 PPB-0182 PPB-0183 PPB-1329 PPB-1330 PPB-1331 PPB-1332
A08,3,FA1-188 FA1-189 FA1-190 FA1-191 FA4-61 FA4-62 FA4-63,PPB-0186 PPB-0187 PPB-0188 PPB-1335 PPB-1336 PPB-1337 PPB-1338 PPB-1339 PPB-1340 PPB-1341 PPB-0418 PPB-0419 PPB-0420 PPB-0421 PPB-0422 PPB-0423 PPB-0424 PPB-0425 PPB-1581 PPB-1582 PPB-1583 PPB-1584 PPB-1585 PPB-1586 PPB-1587 PPB-1588 PPB-1589 PPB-1590 PPB-1591 PPB-1592 PPB-1593 PPB-1594 PPB-1595 PPB-1596 PPB-1598 PPB-1599 PPB-1600
A08,4,FA1-192 FA1-193 FA1-194 FA1-195,PPB-0189
```


# JAIIB PPB — Teaching Plan (Part 2: A09, A10, A11 + End Notes)

---

# Class A09: Cash Handling, Counterfeit Notes, Vault Security & Customer Service

## 1. Goal & Opening

**Goal:** Equip a counter officer to handle soiled, mutilated, and counterfeit currency notes lawfully, secure vaults and ATMs, govern branch customer service committees, calculate ATM and unauthorised e-banking liability, and uphold KFS, accessibility, locker, and Official Language rules.

**Opening:** At Kadamba Bank, Hosapete branch, Keerthana recalls the two puzzles left at the counter from the previous session: a customer bringing a torn ₹500 note alongside a suspected counterfeit ₹500 note, and another customer whose failed ATM withdrawal took 8 days to reverse. Gowri settles both immediately: Keerthana must **never** return the counterfeit note—she must stamp it `COUNTERFEIT NOTE`, impound it, and hand over the prescribed receipt even if the customer refuses to countersign—while the bank must proactively pay **₹300** suo moto (3 days beyond the T+5 reversal deadline at ₹100/day) without waiting for a formal complaint. Thimmaiah mutters that "in the old days we just handed back a single fake note and charged ₹21 for extra ATM withdrawals," and Gowri smiles: "Under RBI's April 1, 2026 Counterfeit Notes Master Direction and 2026 ATM Directions, both of those habits will land the branch in trouble."

---

## 2. Teaching Steps (8 Steps)

1. **Note Issue, Clean Note Policy & Soiled/Mutilated Notes** — *Link:* Before detecting fakes, Keerthana must know which notes are legal tender and which worn notes she must exchange over the counter. *Hook:* **20–5,000 Soiled, 10 Mutilated, 10K Ceiling.**  
2. **Counterfeit Note Impounding, Reporting & Note Sorting Machines (BNA/NSM)** — *Link:* Once a note fails genuineness checks, the procedure flips from exchange to strict impounding and police reporting. *Hook:* **1–4 Monthly, 5+ Immediate FIR; 100+ Sorted, 200 Mixed, 50/75 Subsidy.**  
3. **Vault, Strong Room, Cash Remittance & ATM Physical/Cyber Security** — *Link:* Authentic cash is only safe if the strong room, inter-branch transit, and ATM terminals are locked down. *Hook:* **180-Day CCTV, Single Door, Lockable Cassettes, No USB.**  
4. **Customer Service Governance & Branch Working Hours** — *Link:* Beyond cash, RBI mandates a three-tier customer service structure and clear counter timings at every branch. *Hook:* **Board 6-Monthly, Standing CMD/ED, Branch Monthly.**  
5. **ATM Free Limits, Failed-Txn Compensation & Unauthorised E-Banking Liability** — *Link:* Digital and ATM disputes carry automatic penalties and strict zero-liability windows. *Hook:* **5 Own / 3 Metro / 5 Non-Metro / ₹23; T+5 ₹100/Day; 3-Day Zero, 5K–10K–25K (2027: 5/5/45–60).**  
6. **Demand Drafts, Dishonoured Cheques, KFS & Branch Transparency** — *Link:* Paper instruments and retail loans also have hard turnaround clocks and upfront disclosure rules. *Hook:* **₹20K A/c Payee DD (3M), ₹5K Dup 14d, 24h Return, KFS 3d, 2×2 Board, 30d Notice.**  
7. **Senior Citizens, Differently Abled & Visually Impaired Access** — *Link:* Service standards are incomplete unless elderly, infirm, and visually impaired customers get equal banking access. *Hook:* **70+ Doorstep, 25 Free Leaves, Ramps & Braille, 2 Witnesses (1 Staff), Full Visual Access.**  
8. **Safe Deposit Lockers, Deceased/Inoperative Reminders & Official Language** — *Link:* Finally, lockers, unclaimed accounts, and Hindi replies carry sharp statutory penalties and 100% targets. *Hook:* **3-Yr Break-Open, 100× Rent, ₹5K/Day Delay, 100% Hindi Reply.**

---

## 3. Depth per Step

- **Step 1 (Note Issue, Clean Note Policy & Soiled/Mutilated Notes):** Under **Section 22** of the RBI Act, 1934, RBI has the sole right to issue bank notes; under **Section 24(1)**, the maximum statutory denomination RBI may issue is **₹10,000** (even though ₹2,000 was withdrawn). Under **Section 28**, no person has an absolute legal right to recover the value of lost, stolen, mutilated, or imperfect notes—refunds are granted as a matter of grace under RBI's Note Refund Rules. **Coins of 25 paise and below** ceased to be legal tender from **June 30, 2011**. Under RBI's **Clean Note Policy**, branches must not staple, write on, or deface notes. **Soiled notes** (including a two-piece note pasted together where both halves belong to the same note) up to **20 pieces** with a maximum value of **₹5,000 per day** must be exchanged free of charge over the counter (FY 2025–26 Master Direction `RBI/2025-26/133` replaced on **April 1, 2026** by FY 2026–27 Master Direction `RBI/DCM/2026-27/395`); bulk tenders above 20 pieces or ₹5,000 are accepted against receipt and settled within **7 days**. Up to **10 pieces of mutilated notes** must normally be adjudicated over the counter. Notes bearing **political or religious slogans** cease to be legal tender and are rejected under **Rule 6(3)(iii)**, whereas notes with ordinary **scribbling or stains** remain legal tender and must be accepted. Note also what a **Currency Chest** is: a storehouse holding banknotes and rupee coins on RBI's behalf to facilitate cash distribution.  
- **Step 2 (Counterfeit Notes & BNA/NSM):** Under RBI's **Master Direction on Counterfeit Notes (April 1, 2026)**, a detected counterfeit note must **never** be returned to the tenderer or destroyed—failing to impound is treated as wilful circulation. The cashier must stamp it `COUNTERFEIT NOTE`, impound it, and issue the **prescribed receipt even if the tenderer refuses to countersign**. Reporting depends on the count in a **single transaction** (not per month): **1 to 4 counterfeit notes** → Nodal Bank Officer sends a **consolidated monthly statement** with the notes to the Nodal Police Station; **5 or more counterfeit notes** in a single transaction → **immediate FIR** with local police. Every bank maintains a **Forged Notes Vigilance Cell** at Head Office and reports to **RBI, NCRB, and FIU-IND**. Under RBI's **November 19, 2009** circular, banknotes of **₹100 and above** may be re-issued over counters or ATMs only after machine authentication and fitness sorting through BIS-certified Note Sorting Machines (NSMs). **Bulk Note Acceptors (BNAs) / Cash Deposit Machines / Cash Recyclers** require **no prior RBI permission** to install (onsite or offsite), offer instant account credit, accept up to **200 mixed currency notes** per bundle/transaction (not 300), and attract an RBI installation subsidy of **50% in urban areas** and **75% in rural/semi-urban areas**.  
- **Step 3 (Vault, Cash Remittance & ATM Security):** Bank **strong rooms/vaults** must have a **single defined entry and exit**, dual/joint custody locks, burglar/fire alarms, adequate guarding (currency chest specifications also include steel barricade grill, 15-inch guard observation gap, 18-inch gate/opening spec, and panic button), and **CCTV surveillance** covering strong room entry/exit, common areas, banking hall, and cash counters, with recordings preserved for at least **180 days** (longer—until investigation/dispute ends—if a theft or dispute occurs). **Duplicate keys** of dual-custody officials are deposited in a sealed cover with another nearby branch of the same bank. During **inter-branch physical cash remittance**, the cash box must be securely chained and locked to a fixed staple/object in the vehicle under armed guard escort. **Cash shortages** at day-end are debited to Suspense/Cash Shortage Account (recovered from the cashier if unresolved) and **cash excesses** are credited to Sundry Creditors/Cash Excess Account (never pocketed). **ATM security controls** mandated by RBI: **BIOS password**, disabling **USB ports and auto-run**, regular OS/software patching on **supported OS versions**, terminal security, **anti-skimming** and **whitelisting** solutions, and mandatory **lockable cassettes** swapped during cash replenishment.  
- **Step 4 (Customer Service Governance & Working Hours):** Every commercial bank must form a **Customer Service Committee of the Board** (with experts and customer representatives as invitees) to oversee policy and compliance; a detailed customer-service review memorandum must be placed before the Board **once every six months** (half-yearly, not quarterly/annually). Below it, the **Standing Committee on Customer Service** is chaired by the **CMD/CEO or ED** and includes non-official members. At the branch, the **Branch Level Customer Service Committee** includes customers (including senior citizens), meets **at least once a month**, and submits **quarterly reports** to the Standing Committee. In customer service ethics, an effective **apology** is followed by acknowledging the fault, accepting responsibility, explaining corrective action, and preventing recurrence. Operational counter rules: branches must offer **both cheque drop box and counter acknowledgment** (never force drop box); provide free **passbooks** (overnight retained passbooks kept under lock and key) or free monthly statements to individual SB holders; function for public transactions at least **4 hours on weekdays** and **2 hours on Saturdays**; extend **non-cash business hours** up to **1 hour before close of working hours** (passbooks, cheque books, DDs, clearing cheques, collection bills). For observing a **non-public business working day** (which must fall between two working days), branches at places with population **≤10,000** are treated as **rural branches**.  
- **Step 5 (ATM Charges, Failed Txns & Unauthorised E-Banking Liability):** Under the **ATM & PoS Directions, 2026 (Nov 27, 2026)**, customers get **5 free transactions/month** at own-bank ATMs (financial + non-financial; technical failures excluded) and at other-bank ATMs **3 free in metro** centres and **5 free in non-metro** centres; beyond free limits, charges are capped at **₹23 per transaction + applicable taxes** (raised from ₹21). For **failed ATM cash withdrawals** (account debited, cash not dispensed), banks must **proactively reverse within T + 5 calendar days**, and pay **₹100 per day of delay beyond T + 5 days suo moto** without waiting for a complaint. For **unauthorised electronic banking transactions** (current Table 1 rules): **zero customer liability** if bank is at fault (anytime) or for third-party breach reported within **3 working days**; if reported in 4–7 working days, liability is capped at transaction value or **₹5,000** (BSBD), **₹10,000** (other SB, PPIs, MSME CC/OD, credit cards ≤₹5 lakh), or **₹25,000** (credit cards >₹5 lakh and other CA/CC/OD). Banks must give **shadow reversal within 10 working days** (value-dated to transaction date) and resolve complaints within **90 days** (burden of proof on bank). *Coming update (January 1, 2027, Third Amendment `RBI/2026-27/167`):* replaces EBT liability with **5 calendar days** zero-liability, **5 calendar days** shadow reversal, **45/60 calendar days** resolution, and once-in-a-lifetime small-value fraud compensation of **85% or ₹25,000** for gross loss ≤₹50,000.  
- **Step 6 (DDs, Dishonoured Cheques, KFS & Transparency):** **Demand Drafts (DDs)** of **₹20,000 and above** must be issued **account payee crossed** and have a uniform validity of **3 months**. A **duplicate DD up to ₹5,000** may be issued on indemnity **without insisting on non-payment advice**, and must be issued within a **fortnight (14 days)** (else bank pays term deposit interest). **Dishonoured cheques** must be returned/dispatched within **24 hours** (immediately for same-bank transfer cheques). **Key Facts Statement (KFS)** is mandatory for new retail and MSME term loans sanctioned on or after **October 1, 2024** (credit card receivables exempt), carries a validity period of at least **3 working days** (for loans ≥7 days tenor), and fees omitted from KFS cannot be charged without explicit borrower consent. Branches must display a **comprehensive notice board** of minimum size **2 feet × 2 feet** (bilingual in Hindi-speaking states, trilingual elsewhere). Any **change in service charges** requires at least **30 days' prior notice**, with a cost-free exit option during those 30 days.  
- **Step 7 (Senior Citizens, Differently Abled & Visually Impaired):** Branches must provide a **dedicated/priority counter** for senior citizens and differently abled persons (including visually impaired), **at least 25 free cheque leaves per year** on request in SB accounts **without insisting on physical presence**, and **doorstep banking** for senior citizens aged **>70 years** and differently abled/infirm persons (cash, instruments, DDs, KYC, Life Certificates). **All ATMs** must be **talking ATMs with Braille keypads**, and banks must provide **ramps** at ATMs and branch entrances wherever feasible (if impracticable, record and display reasons). For incapacitated customers unable to sign or give a thumb impression, obtain a **thumb/toe impression or physical mark** attested by **two independent witnesses**, **one of whom must be a responsible bank official**. **Visually impaired persons** must invariably be offered **all banking facilities**—including **cheque books (and third-party cheques)**, ATMs, internet banking, lockers, retail loans, and credit cards—without discrimination.  
- **Step 8 (Lockers, Deceased/Inoperative Reminders & Official Language):** Banks may **break open a safe deposit locker** if rent remains unpaid for **3 consecutive years** (after due notice by letter, email, SMS, and two newspapers). For **fire, theft, burglary, building collapse, or employee fraud**, bank liability for locker contents is **100 times the prevailing annual rent** (not liable for natural calamities or sole customer negligence). For **delayed locker/safe custody claims** beyond **15 calendar days** from receipt of all documents, banks must pay **₹5,000 per day of delay**. *(Quick cross-reference from A07/A08 also tested here:)* **Deceased depositor claim** without nominee threshold is **₹15 lakh** for commercial banks (₹5 lakh for co-op banks) from April 1, 2026, settled within **15 calendar days**; **inoperative account** after **>2 years** without customer-induced transactions (free activation within **3 working days**) and **DEA Fund** transfer after **≥10 years** unclaimed. Under **Rule 5 of the Official Languages Rules, 1976**, replies to communications received in Hindi must be **100% in Hindi across all Regions A, B, and C** (not 60% in Region B).

---

## 4. Common Confusions (5)

1. **Two-piece pasted note vs Mutilated note:** *Test:* Same note pasted cleanly = **Soiled** (exchange free up to 20 pcs / ₹5,000); missing pieces or mismatched halves = **Mutilated** (adjudicate up to 10 pcs OTC).  
2. **Counterfeit FIR threshold (per transaction vs per month):** *Test:* **1–4 notes in a single transaction** = consolidated monthly statement to police; **≥5 notes in a single transaction** = immediate FIR. Never return a fake note.  
3. **ATM charge cap & failed-txn clock:** *Test:* Extra ATM fee cap is **₹23 + tax** (not ₹21); failed-txn reversal is **T+5 calendar days** with **₹100/day suo moto** beyond T+5.  
4. **Visually impaired cheque book ban myth:** *Test:* Visually impaired customers are **fully entitled** to cheque books (including third-party cheques), lockers, cards, and loans—refusing them violates RBI directions.  
5. **Hindi reply target in Region B:** *Test:* Under **Rule 5**, replying to a letter *received in Hindi* has a **100% target** in Regions A, B, and C alike.

---

## 5. Mind Map

```
Cash & Customer Service (A09)
├── Currency & Notes
│   ├── RBI s.24(1) Max₹10,000
│   ├── Soiled <=20pcs/₹5,000 Free
│   ├── Mutilated <=10pcs OTC
│   ├── Slogans Rejected; Scribbles Valid
│   ├── Fake: 1-4Monthly; >=5FIR
│   └── BNA 200Notes; 50%/75% Subsidy
├── Vault & ATM Security
│   ├── Single-Door Vault; 180d CCTV
│   ├── NSM Sorting >=₹100 Notes
│   └── Lockable Cassettes; No USB
├── Committees & Hours
│   ├── Board Half-Yearly; Branch Monthly
│   ├── 4h Weekday; 2h Saturday
│   └── Rural Non-Public Pop<=10,000
├── ATM & E-Banking
│   ├── 5 Own; 3M/5NM; ₹23+Tax
│   ├── Failed T+5; ₹100/Day
│   └── 3d Zero; 5K/10K/25K Cap
└── Transparency, Access & Lockers
    ├── DD>=₹20K Crossed; KFS 3d
    ├── 70+ Doorstep; 25-Free Leaves
    ├── Ramps; Braille; 2 Witnesses
    ├── Locker 3yr; 100x Rent
    └── ₹5,000/Day Delay; 100% Hindi
```

---

## 6. Calculator Sums (Worked Twice on Basic Calculator `+ − × ÷ % √`)

**Sum 1 (Failed ATM Reversal Compensation):** A customer's account is debited ₹10,000 on June 1 (`T`), cash is not dispensed, and the bank reverses the debit on June 9 (`T + 8`). Find the suo moto compensation payable.

- *Method 1 (Direct Delay Days):* Allowed window = `5` days (`T + 5`). Actual delay = `8 - 5 = 3` days. Compensation = `3 × 100 = ₹300`.  
- *Method 2 (Calendar Date Check):* `1 + 5 = 6` (June 6 deadline). Days late: `9 - 6 = 3`. `3 × 100 = ₹300`. Both match: **₹300** (paid suo moto).

**Sum 2 (Locker Fire Liability & Delayed Claim Penalty):** A locker with prevailing annual rent of ₹4,500 is damaged in a branch fire due to short-circuit, and the bank settles the nominee's complete claim 19 calendar days after receiving all documents. Find (a) maximum bank liability for contents and (b) delay compensation.

- *Method 1 (Direct Multiplication):* (a) `4500 × 100 = ₹4,50,000`. (b) Delay past 15 calendar days = `19 - 15 = 4` days → `4 × 5000 = ₹20,000`.  
- *Method 2 (Check by Reverse Division):* (a) `450000 ÷ 100 = 4500` (matches rent). (b) `20000 ÷ 5000 = 4`; `4 + 15 = 19` days (matches). Both match: **₹4,50,000** liability and **₹20,000** delay compensation.

---

## 7. Case Study (5 Marks) & 5 Past-Exam Questions

**Case Study — Malaprabha Commercial Bank, Dharwad Branch:** Shivanand tenders 6 currency notes of ₹500 at Basavaraj's cash counter; machine authentication flags all 6 as counterfeit. Shivanand refuses to sign any receipt and demands the notes back. Separately, a visually impaired customer asks branch manager Kavitha for a cheque book, and a senior citizen aged 74 requests doorstep pickup of a Life Certificate. That same week, a locker with ₹3,200 annual rent suffers burglary damage due to a faulty alarm.

1. Must Basavaraj return the 6 notes since Shivanand refused to countersign? *Answer:* **No**—counterfeit notes are never returned; stamp `COUNTERFEIT NOTE`, impound, and issue the prescribed receipt even without customer countersignature.  
2. What police reporting action is mandatory for 6 counterfeit notes in one transaction? *Answer:* **Immediate FIR** with local police (threshold is ≥5 notes in a single transaction), plus reporting to the Head Office Forged Notes Vigilance Cell / RBI / NCRB / FIU-IND.  
3. Can Kavitha decline the cheque book to the visually impaired customer? *Answer:* **No**—RBI mandates offering all facilities including cheque books (and third-party cheques) to visually impaired persons without discrimination.  
4. Is the 74-year-old customer eligible for doorstep pickup of the Life Certificate? *Answer:* **Yes**—doorstep banking is mandated for senior citizens aged **>70 years** and covers Life Certificates, cash, instruments, DDs, and KYC.  
5. What is the bank's maximum liability for the burglarised locker contents? *Answer:* **₹3,20,000** (`100 × ₹3,200` prevailing annual rent).

**5 Past-Exam Questions (Untouched Points):**

1. *(PPB-1370)* What percentage of BNA installation cost is subsidised by RBI in urban vs rural/semi-urban areas? → **50% urban, 75% rural/semi-urban**.  
2. *(PPB-1366)* Under Section 24(1) of the RBI Act, 1934, what is the maximum denomination note RBI can legally issue? → **₹10,000**.  
3. *(PPB-1573)* What are the monthly free ATM limits and maximum charge per extra transaction? → **5 own bank; 3 metro / 5 non-metro other bank; ₹23 + taxes**.  
4. *(PPB-1574)* How must a bank verify the mark of an incapacitated customer unable to give a thumb impression? → **Toe impression or other physical mark attested by 2 independent witnesses, one of whom is a responsible bank official**.  
5. *(PPB-1576)* Under Rule 5 of the Official Languages Rules, 1976, what is the Hindi reply target for Region B branches on letters received in Hindi? → **100%**.

---

## 8. Homework (A09)

A borrower at Kadamba Bank, Hosapete keeps gold ornaments in a safe custody packet and also has a ₹1,20,000 credit balance in his personal savings account while his sole-proprietorship overdraft is ₹1,00,000 overdue. Can Gowri exercise a banker's general lien on the safe custody gold or exercise right of set-off against the savings account? *(Answered in A10's opening.)*

---

## 9. Machine-Checked Coverage Table (A09)

```
lesson,step,fids,qids
A09,1,FA1-206 FA1-207 FA1-208 FA1-209 FA1-210 N12-4 FA4-38,PPB-0217 PPB-0218 PPB-1366 PPB-1367
A09,2,FA1-211 FA1-212 N2-10 N12-3 N16-9,PPB-0209 PPB-0210 PPB-0212 PPB-0215 PPB-0216 PPB-1225 PPB-1363 PPB-1364 PPB-1368 PPB-1369 PPB-1370 PPB-1372 PPB-1373
A09,3,FA1-213 FA1-214 FA1-215 FA1-216,PPB-0211 PPB-0213 PPB-1365 PPB-1374 PPB-1375 PPB-1376 PPB-1377
A09,4,FA4-19 FA4-20 FA4-21 FA4-22 FA4-23 FA4-24 FA4-25 FA4-26 FA4-27,PPB-0416 PPB-1572
A09,5,FA4-28 FA4-29 FA4-30 FA4-31 FA4-32 FA4-33 FA4-34 FA4-35 FA4-36 FA4-37,PPB-1573
A09,6,FA4-39 FA4-40 FA4-41 FA4-42 FA4-43 FA4-44 FA4-45,
A09,7,FA4-46 FA4-47 FA4-48 FA4-49 N3-33 N3-34,PPB-0417 PPB-1574 PPB-1575
A09,8,FA4-50 FA4-51 FA4-52 FA4-53 FA4-54 N13-13,PPB-1576
```

---

# Class A10: Mandates, Power of Attorney & Banker's Special Rights (Lien, Set-Off, Appropriation)

## 1. Goal & Opening

**Goal:** Distinguish mandates from powers of attorney, apply banker's general lien (and its exclusions), exercise the right of set-off across individual, joint, and partnership accounts, and apply Sections 59–61 and Clayton's Rule to loan payments.

**Opening:** Back at Kadamba Bank, Hosapete, Keerthana checks the puzzle from the last session: a borrower with an overdue ₹1,00,000 overdraft holds gold ornaments in safe custody and ₹1,20,000 in his personal savings account. Gowri splits the answer cleanly: **no banker's general lien** attaches to safe custody articles (the bank is a bailee for a specific purpose), **but** Gowri **can** exercise the **Right of Set-off** on the ₹1,20,000 savings balance after giving proper notice, because both accounts are in the same name and capacity and the overdraft is due and payable. Thimmaiah adds, "And what if his brother comes in with an unstamped letter asking to operate the account—is that a Power of Attorney?" Gowri shakes her head: "No, Thimmaiah, that's a Mandate—and mixing up mandates, POAs, liens, set-off, and Clayton's Rule is where most officers slip."

---

## 2. Teaching Steps (5 Steps)

1. **Bank Mandate (Informal, Unstamped Authority)** — *Link:* Start with the simplest way a customer lets someone else operate an account. *Hook:* **Unstamped Letter, Agent-Principal, Ends on Death.**  
2. **Power of Attorney (Formal, Stamped Instrument)** — *Link:* When authority must be formal, broad, or bind third parties—or used by companies—customers execute a Power of Attorney. *Hook:* **Stamped Deed, General/Specific, Irrevocable Survives Death.**  
3. **Banker's General Lien vs Particular Lien vs Negative Lien** — *Link:* Once accounts run, the bank's statutory rights protect its money—starting with holding the customer's goods and securities. *Hook:* **s.171 Implied Pledge; No Safe Custody/Locker/NRE; Negative = Promise Only.**  
4. **Right of Set-Off & Priority Over Garnishee Orders** — *Link:* While lien covers *goods/securities*, set-off combines *money balances* across accounts—and even beats a court garnishee order. *Hook:* **Same Capacity, Due Debt; Personal→Firm YES, Firm→Personal NO; Beats Garnishee.**  
5. **Appropriation of Payments (ss. 59–61), Clayton's Rule & Implied Charges** — *Link:* Finally, when a borrower with multiple debts or a running CC/OD makes a partial payment, who decides which debt gets wiped out first? *Hook:* **59 Debtor, 60 Bank (Even Time-Barred), 61 FIFO / Clayton's Rule—Rule Off on Death!**

---

## 3. Depth per Step

- **Step 1 (Bank Mandate):** A **Mandate** is a simple, **unstamped**, informal, short-term, revocable letter of authority addressed by an account holder (Principal) to the bank authorising a named third party (Mandate Holder/Agent) to operate the account without transferring ownership. All joint holders must sign a joint-account mandate. It creates a **Principal–Agent** relationship and **terminates** automatically on revocation by the customer, renunciation by the mandate holder, or **death, insanity, or insolvency** of either party. RBI rules also recognise specific customer mandates—such as an **HUF mandate** to collect Karta cheques and a **joint depositor mandate** allowing premature TD withdrawal by the survivor.  
- **Step 2 (Power of Attorney — POA):** A **Power of Attorney** is a formal, written, **stamped** legal instrument executed by the **Principal (Donor)** empowering an **Agent (Donee/Attorney)** to act on their behalf and bind third parties generally (used by both individuals and organisations). It may be **General** (broad powers) or **Specific** (limited to stated acts). An ordinary POA (general or specific) can be revoked anytime and **terminates immediately on the principal's death or insanity**—if a cheque signed by a GPA holder is presented after the principal's death, return it unpaid (`Principal deceased`). **Exception:** an **irrevocable POA coupled with interest** (where the agent has an interest in the subject-matter property) **cannot be terminated** to the prejudice of that interest absent express contract and survives death. For **legal entities**, banks must conduct **full individual CDD** on every POA holder; for **company accounts**, banks must obtain both the **Board Resolution** and the POA granted to managers/officers/employees.  
- **Step 3 (Banker's Lien — General, Particular & Negative):** Under **Section 171 of the Indian Contract Act, 1872**, bankers have a **General Lien** to retain any goods/securities bailed to them in the ordinary course of banking as security for a **general balance of account**, absent a contract to the contrary (contrast **Section 170 Particular Lien**, which covers only specific goods on which labour/skill was expended). Banker's general lien is treated in law as an **implied pledge**, giving the bank a **right of sale after reasonable notice** without a separate agreement. **Exclusions (No Lien):** articles left for **safe custody**, **safe deposit locker contents**, money/items deposited for a **specific purpose**, stolen goods, and **NRE savings deposits** (RBI prohibits any direct or indirect lien on NRE SB). Upon full loan repayment/realisation, banks must release securities unless a legitimate lien/claim exists for another debt. A **Negative Lien** is merely a borrower's written contractual **undertaking/declaration** promising *not* to sell, mortgage, pledge, or create any charge on specified assets without bank consent—it creates **no security interest or right of sale** over the asset.  
- **Step 4 (Right of Set-Off):** **Right of Set-off** is the bank's statutory/equitable right to **combine two or more accounts** of the same customer (adjusting a due debit against a credit balance) held in the **same name and same right/capacity** (lien = goods/securities; set-off = money/deposits). **Three essential conditions:** (1) **same right and capacity**—cannot set off a trust account or partnership firm's credit against a partner's personal debt, **but** a partner's **personal credit CAN** be set off against **firm debt** (and an individual's credit CAN be set off against a **joint loan** with joint & several liability); (2) debt must be **certain, ascertained, and presently due and payable** (**not** contingent or future); (3) **no agreement to the contrary**. Before exercising set-off to retain securities for another claim, the bank must give **notice with full particulars and supporting documents** to the borrower. **Automatic Right of Set-off** arises without customer consent on customer's death, insanity, insolvency, receipt of a garnishee order, or notice of assignment. **Priority:** Bank's **Right of Set-off / Lien** takes priority **first**, ahead of an **Attachment Order** and a court **Garnishee Order** (provided the debt is already due).  
- **Step 5 (Appropriation of Payments, Clayton's Rule & Implied Charges):** Governed by **Sections 59–61 of the Indian Contract Act, 1872**:  
  - **Section 59 (Debtor's Right):** If the debtor intimates (expressly or impliedly) which distinct debt a payment must discharge, the bank **must** apply it accordingly.  
  - **Section 60 (Creditor/Bank's Right):** If the debtor does not intimate, the bank may apply it at its discretion to any lawful debt actually due and payable—**including a time-barred debt**.  
  - **Section 61 (Order of Time / FIFO):** If neither party appropriates, the payment discharges debts strictly in **chronological order (first-in, first-out)**, whether or not time-barred (if equal standing, proportionately).  
  - **Clayton's Rule:** Applies Section 61 FIFO to **running accounts** (Cash Credit / Overdraft)—each credit entry wipes out the earliest debit entry. **Critical operational step:** on the **death/retirement/insolvency of a partner or guarantor**, or on notice of a **second charge**, the bank must immediately **rule off (stop) the CC/OD account** and route new transactions through a fresh account; otherwise, new credits will wipe out the old guaranteed debt while new debits remain unsecured by the deceased/retired party.  
  - **Implied Right to Charge Interest & Commission (`FA4-67`):** A banker also has an implied right to charge reasonable interest on advances and commission/service charges for banking services as per agreement and prior notice. *(Note: `FA4-64`, `FA4-65`, `FA4-66` repeat set-off notice, general lien, and ss. 59–61 appropriation—mapped as `SAME` in the coverage table.)*

---

## 4. Common Confusions (5)

1. **Mandate vs Power of Attorney:** *Test:* Mandate = **unstamped**, informal, short-term, addressed to bank; POA = **stamped** legal deed binding third parties. Both end on death—*except* irrevocable POA coupled with interest.  
2. **Banker's General Lien vs Negative Lien:** *Test:* General lien (s. 171) = statutory **implied pledge** with right of sale after notice; Negative lien = borrower's **promise only** (no charge, no right of sale).  
3. **Partnership & Joint Account Set-Off Direction:** *Test:* **Personal credit → Firm/Joint debt = YES** (joint & several liability); **Firm/Joint credit → Personal debt = NO** (different capacity).  
4. **Appropriating to a Time-Barred Debt (s. 60):** *Test:* If the debtor stays silent, the bank **CAN** appropriate a payment toward a **time-barred debt** under Section 60 (and Section 61 FIFO also covers time-barred debts).  
5. **Why Rule Off a CC/OD Account on Partner/Guarantor Death:** *Test:* Without ruling off, **Clayton's Rule** lets subsequent deposits wipe out the old debt guaranteed by the deceased while fresh withdrawals create an unguaranteed debt.

---

## 5. Mind Map

```
Mandates, POA & Rights (A10)
├── Mandate (A7.1)
│   ├── Unstamped Informal Letter
│   ├── Principal-Agent Relationship
│   └── Ends on Death/Insanity
├── Power of Attorney
│   ├── Stamped Legal Instrument
│   ├── General vs Specific
│   ├── Irrevocable Survives Death
│   └── Full Individual CDD
├── Banker's Lien (s.171)
│   ├── General; Implied Pledge
│   ├── No Safe Custody/Locker
│   ├── No Lien on NRE-SB
│   └── Negative Lien = Undertaking
├── Right of Set-Off
│   ├── Same Name & Capacity
│   ├── Certain & Due Debt
│   ├── Personal->Firm Allowed
│   └── Beats Garnishee Order
└── Appropriation (ss.59-61)
    ├── s.59 Debtor First
    ├── s.60 Bank (Time-Barred)
    ├── s.61 FIFO Order
    └── Clayton's: Rule Off CC
```

---

## 6. Calculator Sums (Worked Twice on Basic Calculator `+ − × ÷ % √`)

**Sum 1 (Right of Set-Off Across Personal & Firm Accounts):** A borrower has an overdue personal loan of ₹2,40,000, a personal savings balance of ₹1,85,000, a personal matured FD of ₹90,000, and a partnership firm current account (where he is a partner) with a ₹3,00,000 credit balance. Find the maximum amount the bank can set off and the surplus remaining in his personal accounts.

- *Method 1 (Combine Eligible Credits First):* Eligible personal credits (same capacity) = `185000 + 90000 = ₹2,75,000` (firm's ₹3,00,000 is excluded—firm credit cannot set off personal debt). Set off ₹2,40,000 → surplus = `275000 - 240000 = ₹35,000`.  
- *Method 2 (Sequential Deduction):* `240000 - 185000 = 55000` remaining debt; deduct from FD: `90000 - 55000 = ₹35,000` surplus. Both match: **₹2,40,000** set off, **₹35,000** surplus; firm account untouched.

**Sum 2 (Clayton's Rule FIFO in a Running CC Account):** A Cash Credit account has three chronological debits: ₹50,000 (Day 1), ₹60,000 (Day 5), and ₹70,000 (Day 10). On Day 12, the borrower deposits ₹1,00,000 with no appropriation instruction. Find the remaining unpaid debits.

- *Method 1 (Step-by-Step FIFO):* Credit ₹1,00,000 wipes out Day 1 debit (`100000 - 50000 = 50000` left), then pays ₹50,000 of Day 5 debit (`60000 - 50000 = 10000` left). Remaining unpaid = ₹10,000 (Day 5) + ₹70,000 (Day 10) = `10000 + 70000 = ₹80,000`.  
- *Method 2 (Total Balance Check):* Total debits = `50000 + 60000 + 70000 = 180000`. Net balance = `180000 - 100000 = ₹80,000` (consisting of ₹10,000 of the second debit and ₹70,000 of the third). Both match: **₹80,000**.

---

## 7. Case Study (5 Marks) & 5 Past-Exam Questions

**Case Study — Bhadra Commercial Bank, Shivamogga Branch:** M/s Malnad Timber Traders (partners Nagaraj and Harish) has an overdue Cash Credit debit of ₹4,50,000. Nagaraj holds ₹1,50,000 in his personal savings account and ₹2,00,000 in a personal NRE savings account (from an earlier stint abroad), plus bonds deposited with the bank without specific instructions. A court garnishee order arrives attaching Nagaraj's accounts, and the next day Harish passes away.

1. Between the bank's Right of Set-off and the court garnishee order on Nagaraj's ₹1,50,000 personal savings account, which has priority? *Answer:* The bank's **Right of Set-off** takes priority over the garnishee order, and personal credit **can** be set off against firm debt (joint & several liability).  
2. Can Savitha mark a banker's general lien on Nagaraj's ₹2,00,000 NRE savings deposit? *Answer:* **No**—RBI prohibits marking any lien (direct or indirect) on **NRE savings deposits**.  
3. Can the bank exercise a general lien over Nagaraj's bonds held without specific instructions? *Answer:* **Yes**—under **Section 171 of the Indian Contract Act, 1872**, general lien applies automatically as an implied pledge unless a contrary contract or specific purpose exists.  
4. What immediate action must Savitha take in the firm's Cash Credit account upon Harish's death? *Answer:* **Rule off (stop) the Cash Credit account immediately** to prevent **Clayton's Rule** from wiping out the debt secured by Harish's estate.  
5. Before retaining any remaining securities under set-off for another claim, what must the bank give the borrower? *Answer:* **Notice with full particulars** of the claims and supporting documents.

**5 Past-Exam Questions (Untouched Points):**

1. *(PPB-1299)* Who executes a Power of Attorney? → **The Principal (Donor)**.  
2. *(PPB-1380)* A cheque signed by a General POA holder is presented after the principal's death. What must the bank do? → **Return unpaid (`Principal deceased`)** because an ordinary GPA terminates on death.  
3. *(PPB-1386)* Does a Negative Lien give the bank a right to sell the borrower's asset? → **No**—it is only a contractual undertaking not to encumber or sell the asset.  
4. *(PPB-1390)* Can a bank exercise Right of Set-off for a contingent or future debt not yet due? → **No**—the debt must be certain, ascertained, and presently due and payable.  
5. *(PPB-1394)* If a debtor owes two loans (one time-barred) and makes a payment without indicating which loan to adjust, can the bank apply it to the time-barred debt? → **Yes**, under **Section 60** of the Indian Contract Act, 1872.

---

## 8. Homework (A10)

A resident customer at Kadamba Bank, Hosapete is returning from abroad with USD 6,200 in foreign currency notes and USD 3,000 in travellers' cheques (total USD 9,200), and wants to know if he must fill out a Currency Declaration Form (CDF) at Customs—and also asks whether his HUF can remit USD 1,00,000 abroad under LRS. *(Answered in A11's opening.)*

---

## 9. Machine-Checked Coverage Table (A10)

```
lesson,step,fids,qids
A10,1,FA1-217 FA1-218 FA1-219 FA1-220,PPB-0220 PPB-0222 PPB-1298 PPB-1378 PPB-1379
A10,2,FA1-221 FA1-222 FA1-223 FA1-224,PPB-0224 PPB-1299 PPB-1380 PPB-1381 PPB-1382
A10,3,FA1-225 FA1-226 FA1-227 FA1-228 FA1-229,PPB-0226 PPB-0227 PPB-0228 PPB-0230 PPB-1384 PPB-1385 PPB-1386 PPB-1387 PPB-1605
A10,4,FA1-230 FA1-231 FA1-232,PPB-0232 PPB-0233 PPB-1388 PPB-1389 PPB-1390 PPB-1391 PPB-1392 PPB-1393 PPB-1601 PPB-1604
A10,5,FA1-233 FA1-234 FA1-235 FA1-236 FA4-67,PPB-0234 PPB-0235 PPB-0236 PPB-1394 PPB-1395 PPB-1396 PPB-1602 PPB-1603 PPB-1606
A10,SAME,FA4-64 FA4-65 FA4-66,
```

---

# Class A11: Foreign Exchange (FEMA 1999), Travel Forex, MTSS/RDA, LRS & Indo-Nepal Remittance

## 1. Goal & Opening

**Goal:** Apply FEMA 1999 scope and definitions (PRII, capital vs current account, AD Cat-II), enforce travel forex/CDF/surrender ceilings, contrast MTSS with RDA, apply LRS and FEM (CAT) Schedules I–III, and process Indo-Nepal NEFT remittances accurately.

**Opening:** At Kadamba Bank, Hosapete, Keerthana checks the two forex questions from the last session: a returning traveller carrying USD 6,200 in cash notes and USD 3,000 in travellers' cheques (total USD 9,200), and a customer asking if his HUF can remit USD 1,00,000 under LRS. Gowri answers both in one breath: **Yes, a CDF is mandatory at Customs**, because even though the total USD 9,200 is below USD 10,000, the **cash notes alone exceed USD 5,000**; and **No, an HUF cannot use LRS**—LRS is strictly for **resident individuals (including minors)**, never HUFs, firms, trusts, or corporates. Thimmaiah grins: "I remember FERA 1973 when forex was a criminal offence—good thing FEMA 1999 turned it into civil management."

---

## 2. Teaching Steps (6 Steps)

1. **FEMA 1999 Framework vs FERA 1973** — *Link:* Every forex limit sits inside FEMA 1999—know why it replaced FERA and how far its jurisdiction reaches. *Hook:* **Act 42 of 1999, Dec 29 / Jun 1, Civil Law, Overseas Branches Too.**  
2. **Core FEMA Definitions (Authorised Person, Capital/Current, Currency, PRII)** — *Link:* Before touching a transaction, classify the *person* (resident or non-resident), the *instrument*, and the *account type*. *Hook:* **>182 Days + Intention; Currency Includes Cards; Capital Alters Assets/Liabilities.**  
3. **Travel Forex, CDF, Indian Currency Limits & 180-Day Surrender** — *Link:* Everyday branch forex starts with travellers bringing cash in or taking cash out. *Hook:* **CDF >10K Total / >5K Cash; INR ₹25K; Travel 3K (5K Iraq/Libya); 180d Surrender, Keep 2K + Coins.**  
4. **Inward Remittances: MTSS vs RDA & Export Wire** — *Link:* When money flows *into* India from families or overseas buyers, pick the right channel and its cap. *Hook:* **MTSS: USD 2,500 / ₹50K Cash / 30 Yr / 50L–1M; RDA: No Personal Cap / ₹15L Trade / Zero Cash.**  
5. **Outward Remittances: LRS & FEM (CAT) Rules Schedules I–III** — *Link:* When resident individuals send money *out* of India, LRS and the three Current Account Schedules draw the red lines. *Hook:* **LRS USD 2.5L/FY, Individuals+Minors, PAN+Form A2 Always, 1-Yr Capital; Sch I Ban, II Govt, III RBI.**  
6. **Indo-Nepal Remittance Facility (NEFT)** — *Link:* Close with RBI's dedicated one-way corridor for workers sending money to Nepal. *Hook:* **India→Nepal Only, May 2008, A/c ₹2L Unlimited vs Walk-In ₹50K×12, 1-Week Return.**

---

## 3. Depth per Step

- **Step 1 (FEMA 1999 vs FERA 1973):** Banking services catering to cross-border transactions are **international banking**. The **Foreign Exchange Management Act (FEMA)** is **Act No. 42 of 1999**, enacted on **29 December 1999** and effective from **1 June 2000**, administered by the **Ministry of Finance (Department of Economic Affairs)**. Under **Section 49**, FEMA repealed **FERA 1973** (Act 46 of 1973—which aimed at strict regulation/conservation and treated violations as criminal offences) and dissolved FERA's Appellate Board (s. 52(1)). FEMA is a **civil law** aimed at facilitating external trade/payments and promoting orderly development of India's forex market. It extends to the **whole of India** and **also applies to all branches, offices, and agencies outside India owned or controlled by a person resident in India**.  
- **Step 2 (Core FEMA Definitions):**  
  - **Authorised Person (s. 10(1)):** Includes an Authorised Dealer (AD), money changer (FFMC), off-shore banking unit, or any other person authorised by RBI to deal in forex/foreign securities. **AD Category-II** entities are licensed by RBI to handle **specified non-trade current account transactions** (education/exam fees, medical, global conferences, film shooting, visa fees) plus all FFMC money-changing activities (not full trade/capital flows).  
  - **Capital Account Transaction:** Alters **assets or liabilities (including contingent liabilities)** outside India of a PRII, or in India of a PROI (e.g., foreign securities investment, overseas immovable property, FDI into India).  
  - **Current Account Transaction:** Anything other than capital account—foreign trade payments, current business, services, short-term banking/credit facilities, living expenses.  
  - **Currency (s. 2(h)) vs Foreign Currency vs Foreign Exchange:** `Currency` includes currency notes, postal/money orders, cheques, drafts, travellers' cheques, LCs, bills of exchange, promissory notes, and **credit/debit/ATM cards**. `Foreign currency` = any currency other than INR; `foreign exchange` = foreign currency **plus** deposits, credits, balances, drafts, TCs, LCs, or bills payable in foreign currency. *(Quote check: `₹100 = USD 2.60` is an **indirect quote**—domestic currency fixed, foreign variable; `USD 1 = ₹84` is a **direct quote**.)*  
  - **PRII vs PROI (s. 2(v) & 2(w)):** A **Person Resident in India (PRII)** resided in India for **strictly more than 182 days** during the **preceding financial year** (NOT Income Tax's `≥182` days), **excluding** persons who went/stay abroad for employment, business, or vocation (intention test overrides citizenship—an Indian citizen moving to Canada on a 5-year job contract becomes PROI; a Canadian moving to India long-term to start a business becomes PRII). A **PROI** is anyone not resident in India.  
- **Step 3 (Travel Forex, CDF, INR Limits & 180-Day Surrender):**  
  - **Currency Declaration Form (CDF)** to **Customs Authorities** on arrival in India: **Not required** if aggregate forex ≤ **USD 10,000** AND cash notes ≤ **USD 5,000**; **mandatory** if aggregate forex (notes + TCs) **exceeds USD 10,000** **OR** foreign currency **notes (cash) alone exceed USD 5,000**.  
  - **Indian Currency Notes Brought into India:** Resident returning from abroad (other than Nepal/Bhutan) may bring up to **₹25,000** (old limits ₹10,000/₹7,500). From **Nepal or Bhutan** (for non-citizens of Pakistan/Bangladesh): denominations **up to ₹100 for any amount**, plus denominations **above ₹100 up to a total limit of ₹25,000** *(updated rule; old rule allowed only ≤₹100)*.  
  - **Outward Travel Cash Purchase:** Resident travellers going abroad may buy foreign currency notes/coins up to **USD 3,000 per visit** (general destinations), or up to **USD 5,000 per visit** for **Iraq or Libya** (within overall LRS entitlement).  
  - **Surrender & Retention:** Received/realised/unspent forex must be surrendered to an Authorised Person within **180 days** (unified—old 90-day note rule gone). Residents may retain foreign currency **notes + TCs up to USD 2,000** aggregate, and **foreign coins without any ceiling**, beyond 180 days.  
- **Step 4 (Inward Remittances — MTSS vs RDA & Export Wire):**  
  - **MTSS (Money Transfer Service Scheme):** **Personal inward remittances only** between individuals (**no outward**, no trade/commercial). Cap: **USD 2,500 per remittance**; max **30 remittances per calendar year** per beneficiary (not FY, not old 12/yr); **up to ₹50,000** may be paid in **cash** (excess must go to bank account). Eligibility: **Indian Agent** needs minimum **Net Owned Funds (NOF) of ₹50 lakh**; **Overseas Principal** needs minimum **net worth of USD 1 million** (latest audited balance sheet).  
  - **RDA (Rupee Drawing Arrangement):** **No upper limit** on amount or count of personal inward remittances; **trade-related transactions capped at ₹15.00 lakh**. **Zero cash disbursement**—all RDA funds must be credited directly to the beneficiary's bank account.  
  - **Export Advance / Normal Banking Channel:** For an Indian exporter receiving an advance payment from abroad (e.g., Sweden), **bank wire transfer (SWIFT)** through normal banking channels is fastest and credits directly; outward remittances require sufficient cleared balance and Form A2.  
- **Step 5 (Outward Remittances — LRS & FEM (CAT) Schedules I–III):**  
  - **Liberalised Remittance Scheme (LRS, launched 2004):** Resident individuals **including minors** (NOT corporates, partnership firms, HUFs, Trusts, or NRIs) may remit up to **USD 2,50,000 per Financial Year (April–March)** for permissible current or capital account transactions. **PAN is mandatory** for every LRS remittance (old ≤USD 25,000 waiver ended June 19, 2018). For **capital account** LRS remittances, the customer must have maintained the bank account for **at least 1 year** prior (does not apply to routine current account remittances). **Form A2** (physical or digital) must be obtained by ADs for **all cross-border remittances irrespective of value** *(updated Oct 1, 2026—old ≤USD 25,000 waiver removed)*. Unutilised forex must be surrendered within 180 days.  
  - **FEM (Current Account Transactions) Rules, 2000:**  
    - **Schedule I (Completely Prohibited):** Lottery winnings, income from racing/riding/other hobbies, football pools, banned magazines, **call-back services of telephones**, interest on **Non-Resident Special Rupee Account (NRSRA)** funds, and dividend balancing remittances.  
    - **Schedule II (Prior Central Government Ministry Approval):** E.g., **Cultural Tours** (Item 1) → requires prior approval of **Ministry of Education (formerly HRD), Department of Education and Culture**.  
    - **Schedule III (RBI Approval Above Threshold):** Facilities for individuals exceeding **USD 2,50,000 per FY** require prior RBI approval.  
- **Step 6 (Indo-Nepal Remittance Facility):** Launched by RBI in **May 2008**, it is a **one-way** cross-border scheme from **India to Nepal** only, enabled under the **NEFT** ecosystem.  
  - **NEFT Bank Account Holders:** Up to **₹2 lakh per transaction**, with **no cap on the number of remittances** per year *(enhanced Oct 2021 from ₹50,000 and 12/yr)*.  
  - **Walk-in / Non-Customers (Cash):** Up to **₹50,000 per remittance**, capped at **12 remittances per year**.  
  - **Unclaimed Remittances:** If the beneficiary in Nepal does not approach the money transfer company within **one week (7 days)** from the transaction date, arrangements are made to return the remittance to the originator.

---

## 4. Common Confusions (5)

1. **FEMA PRII (>182 days + intention) vs Income Tax (≥182 days):** *Test:* FEMA uses **strictly >182 days** in the preceding FY **plus intention** (moving abroad for a job makes an Indian citizen PROI immediately; citizenship does not decide FEMA status).  
2. **CDF Threshold (USD 10,000 vs USD 5,000):** *Test:* CDF is needed if **total forex >USD 10,000** OR **cash notes alone >USD 5,000**—carrying USD 6,000 cash with zero TCs still requires a CDF.  
3. **MTSS vs RDA Cash & Limits:** *Test:* **MTSS** = USD 2,500 / 30 per calendar year / **₹50,000 cash allowed** / personal only; **RDA** = no personal cap / ₹15 lakh trade cap / **NO cash payout**.  
4. **LRS Eligibility, Form A2 & 1-Year Account Rule:** *Test:* Individuals + minors only (no HUF/firm/trust); **Form A2 mandatory for ALL values** (from Oct 1, 2026); **1-year account vintage** applies only to **capital account** LRS.  
5. **Indo-Nepal Account Holder vs Walk-In Caps:** *Test:* One-way India→Nepal only; **Account holder = ₹2 lakh/txn, unlimited count**; **Walk-in = ₹50,000/txn, max 12/year**; unclaimed returned after **1 week**.

---

## 5. Mind Map

```
FEMA & Forex (A11)
├── FEMA 1999 Basics
│   ├── Act42/1999; Eff Jun1,2000
│   ├── Repealed FERA 1973 s.49
│   ├── Civil Law; Min-Finance DEA
│   └── Overseas Controlled Branches
├── Key Definitions
│   ├── PRII >182d + Intention
│   ├── Currency Includes Cards
│   ├── Capital Alters Assets/Liab
│   └── AD-II Non-Trade + FFMC
├── Travel & CDF
│   ├── CDF >10K Total/>5K Cash
│   ├── INR ₹25K; Nepal-<=₹100 Unlim
│   ├── Cash 3K; Iraq/Libya 5K
│   └── Surrender 180d; Keep 2K+Coins
├── MTSS vs RDA
│   ├── MTSS 2.5K/30yr/₹50K Cash
│   ├── Agent ₹50L; Principal $1M
│   └── RDA No Cap/₹15L Trade/NoCash
├── LRS & CAT Schedules
│   ├── USD 2.5L/FY; Indiv+Minors
│   ├── PAN + Form-A2 Always
│   ├── Sch-I:Ban; II:Govt; III:RBI
│   └── Cultural Tours: Min-Education
└── Indo-Nepal (NEFT)
    ├── India->Nepal; May 2008
    ├── A/c ₹2L Unlimited Count
    └── Walk-In ₹50Kx12; 1-Wk Return
```

---

## 6. Calculator Sums (Worked Twice on Basic Calculator `+ − × ÷ % √`)

**Sum 1 (LRS Remaining Headroom & MTSS Annual Ceiling):** A resident individual has remitted USD 1,45,000 so far in the current financial year under LRS. (a) How much more can she remit under LRS this FY? (b) Separately, what is the maximum total USD a single beneficiary can receive in a calendar year under MTSS?

- *Method 1 (Direct Calculation):* (a) `250000 - 145000 = USD 1,05,000`. (b) `2500 × 30 = USD 75,000`.  
- *Method 2 (Reverse Verification):* (a) `145000 + 105000 = 250000` (matches LRS ceiling). (b) `75000 ÷ 30 = 2500` (matches per-txn cap). Both match: **USD 1,05,000** LRS headroom and **USD 75,000** MTSS yearly max.

**Sum 2 (Indo-Nepal Walk-In Annual Max vs Account Holder 3 Transfers):** Compare the maximum annual amount a walk-in customer can remit to Nepal (12 remittances × ₹50,000) with 3 maximum-size remittances by an NEFT bank account holder (3 × ₹2,00,000).

- *Method 1 (Direct Multiplication):* Walk-in annual max = `12 × 50000 = ₹6,00,000`. Account holder 3 transfers = `3 × 200000 = ₹6,00,000`. Difference = `600000 - 600000 = ₹0`.  
- *Method 2 (Ratio Check):* `200000 ÷ 50000 = 4` (each account-holder transfer equals 4 walk-in transfers); `3 × 4 = 12` walk-in transfers. Both match: **₹6,00,000 each** (and account holders have no annual count cap).

---

## 7. Case Study (5 Marks) & 5 Past-Exam Questions

**Case Study — Netravathi Commercial Bank, Udupi Branch:** Sujatha (a resident individual who opened her SB account 6 months ago) wants to remit USD 15,000 abroad to buy foreign shares under LRS without submitting Form A2, and her music troupe wants to remit USD 12,000 for a Cultural Tour abroad. Meanwhile, her NRI cousin Vinayak sends ₹1,20,000 via RDA asking the branch to pay Sujatha in cash, and Bikram (a walk-in non-customer) wants to send ₹60,000 to his family in Nepal via NEFT.

1. Can forex officer Anitha process Sujatha's USD 15,000 capital-account LRS remittance to buy foreign shares? *Answer:* **No**—two breaches: (a) capital-account LRS requires a **1-year minimum bank account vintage** (she has only 6 months), and (b) **Form A2 is mandatory for all values** (from Oct 1, 2026).  
2. Whose prior approval is required for the Cultural Tour remittance? *Answer:* **Central Government — Ministry of Education (formerly HRD), Department of Education and Culture** under **Schedule II** of FEM (CAT) Rules, 2000.  
3. Can Anitha disburse Vinayak's ₹1,20,000 RDA remittance to Sujatha in cash? *Answer:* **No**—**no cash disbursement** is allowed under RDA; it must be credited directly to Sujatha's bank account.  
4. Can Bikram remit ₹60,000 in a single transaction as a walk-in customer under the Indo-Nepal Remittance Facility? *Answer:* **No**—walk-in non-customers are capped at **₹50,000 per remittance** (max 12/year); ₹2 lakh/txn is only for NEFT bank account holders.  
5. If Bikram remits ₹50,000 and his family in Nepal does not collect it within 7 days, what happens? *Answer:* After **one week**, arrangements are made to **return the remittance to the originator**.

**5 Past-Exam Questions (Untouched Points):**

1. *(PPB-0238)* Which Government of India ministry administers FEMA, 1999? → **Ministry of Finance (Department of Economic Affairs)**.  
2. *(PPB-0241)* Does "currency" under Section 2(h) of FEMA include credit cards and cheques? → **Yes** (notes, postal/money orders, cheques, drafts, TCs, LCs, bills, promissory notes, and credit/debit/ATM cards).  
3. *(PPB-1400)* An Indian citizen stayed 190 days in India in FY 2025–26 and moved to Canada on a 5-year job contract on April 10, 2026; a Canadian moved to India long-term to start a business. Who is PRII? → **The Canadian national is PRII**; the Indian citizen who moved abroad for employment is **PROI** (intention test).  
4. *(PPB-1403)* Among `USD 1 = ₹39.56`, `GBP 1 = ₹89.56`, and `₹100 = USD 2.60`, which is an indirect quote? → **`₹100 = USD 2.60`** (domestic currency fixed, foreign variable).  
5. *(PPB-1416)* Which Schedule of FEM (CAT) Rules prohibits remittances for lottery winnings, racing/riding, football pools, and call-back services? → **Schedule I**.

---

## 8. Homework (A11)

A resident customer at Kadamba Bank, Hosapete has a ₹10 lakh Term Deposit maturing next month, wants to understand how banks create security charges on movable and immovable assets when he applies for a business loan, and asks the difference between pledge, hypothecation, and mortgage. *(Sets up Module B.)*

---

## 9. Machine-Checked Coverage Table (A11)

```
lesson,step,fids,qids
A11,1,FA2-1 FA2-2 FA2-3 FA2-4,PPB-0238 PPB-0240 PPB-1397 PPB-1398 PPB-1399
A11,2,FA2-5 FA2-6 FA2-7 FA2-8 FA2-9 FA2-10 N2-11 N12-5,PPB-0241 PPB-0242 PPB-1400 PPB-1401 PPB-1402 PPB-1403
A11,3,FA2-11 FA2-12 FA2-13 FA2-14 FA2-15 FA2-16 FA2-17 FA2-18,PPB-0239 PPB-0244 PPB-0245 PPB-1404 PPB-1405
A11,4,FA2-19 FA2-20 FA2-21 FA2-22 FA2-23 FA2-24 FA2-25,PPB-1406 PPB-1407 PPB-1408
A11,5,FA2-26 FA2-27 FA2-28 FA2-29 FA2-30 FA2-31 N2-12 N2-13,PPB-0246 PPB-0248 PPB-0249 PPB-0250 PPB-0251 PPB-0252 PPB-0253 PPB-1409 PPB-1410 PPB-1411 PPB-1412 PPB-1413 PPB-1414 PPB-1415 PPB-1416
A11,6,FA2-32 FA2-33 FA2-34 FA2-35 FA2-36,PPB-0254 PPB-0255 PPB-1417
```

---

# End Notes (A06–A11)

## 1. Forward Dependencies Across A06–A11 (and Into Module B)

- **A06 → A07/A08:** Crossing, endorsement, material alteration, and holder-in-due-course concepts from A06 underpin paying/collecting banker protection (NI Act ss. 85, 85A, 131) and wrongful dishonour/garnishee priority in A07–A08.  
- **A07/A08 → A09:** Deceased depositor claim settlement (₹15 lakh commercial / ₹5 lakh co-op, 15 calendar days) and inoperative/DEAF timelines (2 years / 10 years) taught in A07–A08 are cross-tested in A09 (`FA4-52`, `FA4-54`) alongside locker break-open and ₹5,000/day delayed locker claim compensation.  
- **A08 → A10:** Garnishee order and attachment order mechanics from A08 feed directly into A10 Step 4 (Right of Set-off and Banker's Lien beating both attachment and garnishee orders).  
- **A10 → Module B:** Banker's general lien (implied pledge), negative lien, and ruling off CC/OD accounts under Clayton's Rule directly bridge into Module B's credit security creation (pledge, hypothecation, mortgage, assignment) and working-capital limits.  
- **A11 → Module B/C:** FEMA capital vs current account distinctions, Form A2, and SWIFT export advances connect to trade finance, letters of credit, and export credit in later classes.

## 2. Fullness, Overlap & Split Advice

- **A06 (28 facts, 59 Qs), A07 (30 facts, 36 Qs), A08 (25 facts, 57 Qs), A10 (24 facts, 38 Qs):** All four sit comfortably at or under the 35-fact ceiling and work well as single classes. In **A10**, `FA4-64`, `FA4-65`, and `FA4-66` duplicate `FA1-230`, `FA1-225`/`FA1-229`, and `FA1-233`–`FA1-235` within the same class and are marked `SAME` in A10's coverage table (net 21 unique facts).  
- **A09 (54 facts > 35 ceiling, 31 Qs) — Split Recommended:** A09 combines two distinct RBI domains (Currency Management & Physical/ATM Security `A6.3–A6.4` = 15 facts; Customer Service, E-Banking Liability, KFS, Accessibility & Lockers `A17.1–A17.8` = 39 facts). Recommend splitting into **A09A (Cash Handling, Counterfeit Notes, BNA/NSM & Vault/ATM Security — 15 facts + A17.1–A17.2 Governance & Hours 9 facts = 24 facts)** and **A09B (ATM/E-Banking Liability, DDs/KFS, Senior/PwD Access, Lockers & Official Language — 30 facts)** so neither session exceeds 35 facts. Also note `FA4-34`–`FA4-37` carry the upcoming **January 1, 2027** Third Amendment EBT liability transition (flag clearly in script).  
- **A11 (40 facts > 35 ceiling, 37 Qs) — Split Recommended:** A11 exceeds the 35-fact ceiling by 5 facts and packs heavy numerical ceilings across travel forex, inward remittances, and outward remittances. Recommend splitting cleanly into **A11A (FEMA 1999 Framework, Core Definitions, Travel Forex, CDF & 180-Day Surrender — 20 facts: `A8.1–A8.3`)** and **A11B (Inward & Outward Remittances: MTSS, RDA, LRS, FEM CAT Schedules I–III & Indo-Nepal NEFT — 20 facts: `A8.4–A8.6`)**.