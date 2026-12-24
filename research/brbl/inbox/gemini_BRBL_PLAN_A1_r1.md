# BRBL_PLAN_A1 r1 — Part 1 of 2 (Classes A01 and A02)

*(Part 2 covers Classes A03 and A04 in `from_gemini_BRBL_PLAN_A1_r1_part2.md`.)*

## Input File Verification (All 8 Files Checked)

| File | Rows Seen | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `A01_facts.csv` | 24 | `A1.2f5` | Matches prompt |
| `A01_questions.csv` | 31 | `A1.4-12` | Matches prompt |
| `A02_facts.csv` | 41 | `A1.3f38` | Matches prompt |
| `A02_questions.csv` | 28 | `A1.3-30` | Matches prompt |
| `A03_facts.csv` | 42 | `A1.5f13` | Matches prompt |
| `A03_questions.csv` | 13 | `A2.5-14` | Matches prompt |
| `A04_facts.csv` | 35 | `A1.8f9` | Matches prompt |
| `A04_questions.csv` | 13 | `A4.3-9` | Matches prompt |

---

# Class A01: What a bank may do, and what makes a company a bank

## 1. Goal & Opening

- **Goal**: Decide when a business legally becomes a "bank", what it may and may not do with public money, and which legal form creates each kind of Indian bank.
- **Opening (Module A Story)**: Inside a rented room in Puttur, Karnataka, Anasuya lays out her group's plan to launch **Kumaradhara Bank**—starting next month by taking public deposits, trading in arecanut stock on the side, and keeping a signboard that says "Kumaradhara Bank". Vikrant, fresh from a branch counter, thinks deposits and loans are all there is to it. Mubina, the calm law officer, sets down her pen: before they print a single board or take one rupee, she will show what goes wrong if a bank trades with depositor money—and where the law draws the fence.

## 2. Teaching Steps & Depth

### Step 1 — What Makes a Business "Banking" (and Who Is Left Out)

- **Link from opening**: Anasuya asks why her existing finance and trading firm cannot just take public deposits and call itself a bank.
- **Depth**: **Asked often** (teach slowly with a contrast example: a spice trader taking deposits from townsfolk to buy raw arecanut vs. a company taking deposits from the public to lend or invest).
- **Content**:
  - Banking means accepting deposits of **money** (not valuables) from the public, for the purpose of **lending or investment**, repayable on demand **or otherwise**, and withdrawable by cheque, draft, order, or otherwise (`A1.1f1`).
  - A **banking company** is any company carrying on the business of banking in India (`A1.1f2`). A manufacturer or trader taking deposits solely to finance its own business is **not** banking (Explanation to s. 5(c)).
  - Section hook: **Section 5(b)** = *banking*; **Section 5(c)** = *banking company* (`A1.1f14`). Memory hook: **b** for **b**usiness (*banking*), **c** for **c**ompany (*banking company*).

### Step 2 — Who Owes Whom at the Counter (and Why KYC Exists)

- **Link**: Vikrant says he has handled deposits, loans, and safe-custody envelopes for years—so what is the bank's legal position in each?
- **Depth**: **Asked once** per sub-point (one crisp contrast line each, anchored to Vikrant's counter experience).
- **Content**:
  - Deposit account: bank is **debtor**, customer is **creditor**. Loan/advance account: bank is **creditor**, customer is **debtor** (`A1.1f15`).
  - Safe custody of securities or valuables: bank is primarily a **bailee** (customer = bailor) under s. 148, Indian Contract Act, 1872, and a **trustee** where entrusted under a specific trust (in MCQs omitting "bailee", pick "trustee"—never pawnee/pledger/mortgagee) (`A1.1f16`). Contrast briefly with safe deposit locker (lessor-lessee) and pledge (pawnor-pawnee).
  - Why KYC/CDD exists: to prevent Money Laundering (ML) and Terrorist Financing (TF) by identifying and verifying customers and beneficial owners—**not** to enable the government to open zero-balance accounts (zero-balance accounts are Basic Savings Bank Deposit Accounts / BSBDA) (`A1.1f18`).

### Step 3 — What Else a Bank May Do (and Which Two Laws Govern Banking)

- **Link**: Once Kumaradhara is a banking company, Anasuya asks what side services it can offer—guarantees, bullion, M&A advice, or running a sister company?
- **Depth**: **Asked often** (teach with a clear "allowed list vs. hard fence" framing).
- **Content**:
  - Two primary statutes govern the business of banking in India: the **Banking Regulation Act, 1949** and the **Reserve Bank of India Act, 1934** (SARFAESI Act, 2002 is only for security enforcement/recovery, not general banking business).
  - Under **s. 6(1)** BR Act, banks may carry on enumerated ancillary businesses: borrowing/lending, bills, letters of credit, bullion, agency business, guarantees, underwriting, safe custody, and Central Government-notified businesses such as financial or **mergers & acquisitions (M&A) consultancy** under s. 6(1)(o) (`A1.1f7`).
  - **Exhaustive fence (s. 6(2))**: a banking company can do **only** what is listed in s. 6(1) and nothing else (`A1.1f3`).
  - Agency carve-out: even though a bank may do agency business (including clearing/forwarding goods and acting as attorney), it is **expressly barred** from acting as a **managing agent** or **secretary and treasurer** of a company (`A1.1f8`).

### Step 4 — The Word "Bank" on the Signboard

- **Link**: Anasuya wants to put "Kumaradhara Bank" outside the rented room today while keeping her brother's partnership firm named "Puttur Bankers". Mubina stops both.
- **Depth**: **Asked once** (one clear rule + two statutory exemptions).
- **Content**:
  - Positive duty (**s. 7(1)**): every company carrying on banking business in India **must** use at least one of `"bank"`, `"banker"`, or `"banking"` in its name (`A1.1f4`, `A1.1f9`).
  - Negative ban (**s. 7(2)**): no non-banking company, firm, individual, or group of individuals may use `"bank"`, `"banking"`, or `"banking company"` in its name for carrying on any business (`A1.1f9`). Exempted co-op societies under s. 3 must also avoid these words and cannot act as cheque drawees (`A1.1f4`).
  - Only **two exemptions** (**s. 7(3)**): (a) a banking company's subsidiary formed under s. 19(1) whose name shows it is a subsidiary of that bank, and (b) an association of banks for mutual interest protection registered as a non-profit company (s. 25 Companies Act 1956 / s. 8 Companies Act 2013) (`A1.1f10`).

### Step 5 — Why a Bank Cannot Trade in Goods (Section 8)

- **Link**: Anasuya still wants to buy and sell bales of cloth or electronics for extra profit. Mubina explains why depositor money cannot ride commodity prices.
- **Depth**: **Asked often** (teach slowly with the "what counts as goods" test—this is a high-frequency trap).
- **Content**:
  - Under **s. 8** BR Act, a bank cannot directly or indirectly buy, sell, or barter **goods**, except in four statutory cases: (1) realising security held for a loan (`A1.1f5`), (2) buying/selling/bartering for others in connection with bills of exchange received for collection or negotiation, (3) estate administration as executor/trustee under s. 6(1)(i), and (4) any Central Government-notified business under s. 6(1)(o) (`A1.1f11`).
  - **What is NOT "goods"** (Explanation to s. 8): actionable claims, stocks, shares, money, bullion, specie, and s. 6(1)(a) instruments are **excluded** from "goods" (`A1.1f12`). So dealing in shares, bullion, or actionable claims is **not** barred by s. 8, whereas trading in cloth or electronics **is** barred.

### Step 6 — Non-Banking Immovable Property: The 7 + 5 Year Clock (Section 9)

- **Link**: What if a defaulting borrower hands over a warehouse instead of cloth—can Kumaradhara keep that building forever?
- **Depth**: **Asked often** (teach with the clear 7 + 5 timeline and the "own use" exemption).
- **Content**:
  - Under **s. 9** BR Act, a banking company cannot hold any non-banking immovable property (howsoever acquired) for more than **7 years** from acquisition, unless the property is required for its **own use** (`A1.1f17`; repeats `A1.1f6`).
  - RBI may extend this period by up to **5 additional years** in the interest of depositors (`A1.1f17`).
  - During the 7-year (or RBI-extended) period, the bank **may** deal or trade in that property specifically to facilitate its disposal (`A1.1f13`).

### Step 7 — Three Legal Ways a Bank Is Born in India

- **Link**: Vikrant asks whether Kumaradhara will be created the same way as SBI or a rural bank. Mubina lays out the three legal births of Indian banks.
- **Depth**: **Asked often** (teach slowly as a 3-bucket table; highlight the repealed 1959 Act trap).
- **Content**:
  - **Bucket 1 — Statutory Bodies Corporate** (created directly by special Acts, with perpetual succession and a common seal, **not** registered under the Companies Act):
    - **State Bank of India**: constituted under the **SBI Act, 1955** to carry on banking and take over the **Imperial Bank of India** (not RBI) (`A1.2f4`, `A1.2f5`, `A1.2f6`). *(Old book note: SBI Associate/Subsidiary Banks operated under the SBI (Subsidiary Banks) Act, 1959, which was **repealed in 2018** by Act 30 of 2018 — `A1.2f6`.)*
    - **Corresponding New Banks (Nationalised Banks)**: constituted directly on commencement of the **1970 and 1980 Nationalisation Acts** (First Schedule)—no Memorandum of Association filed (`A1.2f1`, `A1.2f2`, `A1.2f6`).
    - **Regional Rural Banks (RRBs)**: distinct statutory bodies corporate under the **RRB Act, 1976** with power to contract, sue, and be sued (neither co-op societies nor Sponsor Bank subsidiaries) (`A1.2f3`, `A1.2f6`).
  - **Bucket 2 — Banking Companies**: registered/incorporated under the **Companies Act** (private sector, foreign, SFB, Payments Banks, LABs) and licensed by RBI under s. 22 BR Act (`A1.2f6`).
  - **Bucket 3 — Co-operative Banks**: registered under State Co-operative Societies Acts or the Multi-State Co-operative Societies Act (`A1.2f6`).

## 3. Confusions (4 Pairs)

1. **Section 5(b) vs. Section 5(c)** — *Test*: 5(b) defines the activity (**b**anking); 5(c) defines the entity (**c**ompany) and excludes traders taking deposits for their own business.
2. **Section 8 (Trading in goods) vs. Section 9 (Immovable property)** — *Test*: s. 8 bars commercial trading in movable **goods** (excluding bullion/shares/actionable claims); s. 9 caps holding **non-banking land/buildings** at 7 years (+ 5 by RBI), exempting own use.
3. **Deposit vs. Loan vs. Safe Custody Relationship** — *Test*: Deposit = bank owes customer (Debtor-Creditor); Loan = customer owes bank (Creditor-Debtor); Safe Custody = bank holds valuables as Bailee (or Trustee), not Pawnee or Lessor.
4. **Statutory Corporation vs. Companies Act Banking Company** — *Test*: SBI (1955), Nationalised Banks (1970/1980), and RRBs (1976) are born by special statute (no Companies Act registration; 1959 Subsidiary Banks Act repealed in 2018); private banks are Companies Act companies licensed under BR Act s. 22.

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: **Banking & Bank Forms**
  - **Branch 1: Core Definition**
    - s.5(b) banking activity
    - Public money deposits
    - Lending or investment
    - Demand or otherwise
    - s.5(c) banking company
    - Own-trade deposits excluded
  - **Branch 2: Counter Roles**
    - Deposit: bank is debtor
    - Loan: bank is creditor
    - Safe custody: bailee/trustee
    - KYC: AML/CFT check
    - BSBDA: zero-balance account
  - **Branch 3: Permitted Business**
    - BR & RBI Acts
    - s.6(1) exhaustive list
    - M&A consultancy allowed
    - s.6(2) bars unlisted
    - No managing agent
    - No secretary-treasurer
  - **Branch 4: Name & Bars**
    - s.7 mandatory "bank"
    - Non-banks barred
    - Two s.7(3) exemptions
    - s.8 bars goods trading
    - Shares bullion excluded
    - s.9 property: 7+5 yrs
    - Own-use property exempt
  - **Branch 5: Legal Forms**
    - SBI Act 1955
    - Took Imperial Bank
    - Nationalised: 1970/1980 Acts
    - RRB Act 1976
    - 1959 Act repealed 2018
    - Companies Act banks
    - Co-operative societies

## 5. Sums

No numerical calculations apply to A01 (only statutory time limits: 7 years + up to 5 years under s. 9).

## 6. Case Study & 5 Exam-Style Questions

### 5-Mark Case Study (Different Bank, Town, People)

**Vindhya Commercial Bank Ltd.**, a private-sector bank headquartered in Indore, is reviewing four proposals before its Board meeting chaired by Director Meera Joshi:

1. Buying and reselling 500 tonnes of cotton bales to earn seasonal trading profit, while also buying gold bullion for a customer transaction.
2. Offering mergers and acquisitions (M&A) advisory services to a mid-sized engineering client, and simultaneously accepting appointment as managing agent of a group company.
3. Retaining a foreclosed commercial building acquired in 2019 (not needed for the bank's own branches) beyond 2026 because property prices in Indore are soft.
4. Allowing an associate partnership firm run by a promoter's relative to operate under the name "Vindhya Bankers & Financers".

**Case Questions (5 marks)**:

1. Under Section 8 of the BR Act, 1949, how should the Board decide on cotton bales vs. gold bullion? *(Ans: Trading in cotton bales is prohibited as movable "goods"; gold bullion is expressly excluded from "goods" under the s. 8 Explanation and permitted under s. 6(1).)*
2. Which of the two advisory/agency proposals is permitted, and which is barred? *(Ans: M&A consultancy is permitted as a Central Govt-notified business under s. 6(1)(o); acting as managing agent is expressly prohibited under s. 6(1)(b).)*
3. What is the statutory holding limit for the foreclosed commercial building, and what relief can the bank seek? *(Ans: 7 years from acquisition under s. 9; RBI may extend the period by up to 5 additional years in the interest of depositors, and the bank may deal in the property to facilitate disposal.)*
4. Can the promoter's relative legally use the name "Vindhya Bankers & Financers"? *(Ans: No. Under s. 7(2), no firm, individual, or group of individuals may use "bank", "banker", or "banking" in its name, and the firm does not fall under either s. 7(3) exemption.)*
5. How was Vindhya Commercial Bank Ltd. legally constituted compared to a nationalised bank? *(Ans: As a private-sector banking company, it is incorporated under the Companies Act and licensed by RBI under s. 22 BR Act, whereas a nationalised bank is a statutory body corporate constituted directly under the 1970/1980 Nationalisation Acts.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. **Q**: Which of the following statements about Section 5(b) and 5(c) of the BR Act, 1949 is **incorrect**? (a) Deposits must be of money from the public (b) Deposits must be repayable on demand only (c) Deposits accepted by a trader solely to finance its own trade are excluded (d) Section 5(c) defines a banking company. **Ans**: **(b)** — Deposits may be repayable *on demand or otherwise*.
2. **Q**: A customer hands over sealed share certificates to a bank for safe custody. Which legal relationship arises primarily between the bank and the customer (and which alternate term applies if "bailee" is omitted from MCQ options)? **Ans**: **Bailee** (customer = bailor) under s. 148, Indian Contract Act, 1872; **trustee** where entrusted under a specific trust.
3. **Q**: Which of the following statements is **true** regarding KYC norms and bank accounts? (a) KYC norms are meant to enable the government to open zero-balance accounts (b) KYC/CDD norms aim to prevent Money Laundering and Terrorist Financing (c) In a deposit account, the bank is the creditor (d) SARFAESI Act, 2002 is one of the two primary statutes governing general banking business. **Ans**: **(b)** — Zero-balance accounts are BSBDA; in a deposit account the bank is debtor; general banking business is governed by the BR Act, 1949 and RBI Act, 1934.
4. **Q**: Which of the following pairings of bank category and governing Act is **erroneous/outdated**? (a) SBI — SBI Act, 1955 (took over Imperial Bank) (b) RRBs — RRB Act, 1976 (c) SBI Associate Banks — SBI (Subsidiary Banks) Act, 1959 (d) Nationalised Banks — Banking Companies (Acquisition and Transfer of Undertakings) Acts, 1970 & 1980. **Ans**: **(c)** — The SBI (Subsidiary Banks) Act, 1959 was repealed in 2018 (Act 30 of 2018).
5. **Q**: Which two entities are statutorily exempt from the Section 7 name restriction under the BR Act, 1949? **Ans**: (1) A subsidiary of a banking company formed under s. 19(1) whose name indicates it is a subsidiary of that bank, and (2) an association of banks for mutual interest protection registered as a non-profit company (s. 25 Companies Act 1956 / s. 8 Companies Act 2013).

## 7. Homework

- **Question**: *"Kumaradhara Bank will be a Companies Act company—so who is the referee standing above it, who owns that referee, and how much of Kumaradhara's deposits must sit idle with that referee?"* (Answered in A02's opening story.)

## 8. Machine-Check Table (A01)

```
lesson,step,fids,qids
A01,1,A1.1f1 A1.1f2 A1.1f14,A1.1-1 A1.1-2 A1.1-3 A1.1-4 A1.1-5 A1.1-9 A1.1-10 A1.1-12 A1.1-13
A01,2,A1.1f15 A1.1f16 A1.1f18,A1.1-11 A1.1-14
A01,3,A1.1f3 A1.1f7 A1.1f8,A1.1-6 A1.1-7 A1.1-8 A1.1-16 A1.1-17 A1.1-18
A01,4,A1.1f4 A1.1f9 A1.1f10,A1.1-19
A01,5,A1.1f5 A1.1f11 A1.1f12,A1.4-2 A1.4-4 A1.4-6 A1.4-10 A1.4-12
A01,6,A1.1f13 A1.1f17,A1.4-3 A1.4-7
A01,7,A1.2f1 A1.2f2 A1.2f3 A1.2f4 A1.2f5 A1.2f6,A1.2-1 A1.2-2 A1.2-3 A1.2-4 A1.2-5 A1.2-6
A01,SAME,A1.1f6,
```

---

# Class A02: The Reserve Bank of India Act: who is the RBI?

## 1. Goal & Opening

- **Goal**: Know how the RBI is constituted, owned, and governed under the RBI Act, 1934, how it issues currency and acts as banker to Governments, and how scheduled banks compute, report, and pay penalties on CRR.
- **Opening (Module A Story)**: Back in the Puttur office, Vikrant answers A01's homework: *"The referee is the RBI—is it a government department or a company, and do they pay us interest on the cash we park with them?"* Anasuya adds that once Kumaradhara gets on the "Scheduled" list, she wants to earn interest on its cash reserves. Mubina opens the **RBI Act, 1934** and explains who sits at the top of the system—and why cash kept as CRR earns zero interest.

## 2. Teaching Steps & Depth

### Step 1 — Birth, Ownership, Purpose & Surplus of the RBI

- **Link from opening**: Vikrant asks if RBI is a Companies Act company or a ministry department. Mubina starts with Section 3, Section 4, and the Preamble.
- **Depth**: **Asked often** (teach slowly; Section 3, Rs 5 crore capital, and Preamble objectives appear repeatedly).
- **Content**:
  - **Establishment (s. 3)**: RBI is a statutory **body corporate** with perpetual succession and a common seal—not a Companies Act company (`A1.3f5`).
  - **Capital & Ownership (s. 4)**: Share capital is **₹5 crore**, **100% owned by the Central Government** (originally privately held on 1 April 1935; nationalised w.e.f. 1 January 1949 under the RBI (Transfer to Public Ownership) Act, 1948) (`A1.3f10`).
  - **Preamble Objectives**: (1) regulate issue of bank notes, (2) keep reserves for monetary stability, (3) operate the currency and credit system to India's advantage, and (4) *(added by Finance Act, 2016)* operate a modern monetary policy framework to maintain **price stability while keeping in mind the objective of growth** (`A1.3f9`). Note: RBI does not license insurers (IRDAI) or regulate stock markets (SEBI).
  - **Surplus & Tax (ss. 47–48)**: After making statutory/banking provisions, RBI pays its **entire net surplus** to the Central Government (s. 47) and is **exempt from income-tax and super-tax** (s. 48) (`A1.3f37`).

### Step 2 — Who Runs the RBI: Central Board, Local Boards & Meetings

- **Link**: If the Central Government owns RBI, who actually sits around the table and votes?
- **Depth**: **Asked often** (teach the Central Board headcount slowly with the Official vs. Non-Official split and voting rule).
- **Content**:
  - **Central Board (s. 8)** — classified into **Official Directors** and **Non-Official Directors** (never "statutory directors") (`A1.3f8`, `A1.3f40`):
    - *Official (full-time)*: **1 Governor** + **up to 4 Deputy Governors** (term up to **5 years**, eligible for reappointment).
    - *Non-Official*: **10 Directors** nominated by Central Govt (s. 8(1)(c): **4-year term**, max **2 terms / 8 years** continuously or intermittently), **4 Directors** (one from each Local Board, s. 8(1)(b)), and **2 Government officials** (s. 8(1)(d), raised from 1 in 2012; hold office during Central Govt's pleasure) (`A1.3f8`, `A1.3f18`, `A1.3f40`; `A1.3f16` repeats `A1.3f18`).
  - **Voting rule (s. 8(3))**: Deputy Governors and the 2 Govt officials may attend and deliberate, **but cannot vote**—except that if the Governor is unable to attend, a **Deputy Governor authorised by him in writing** may vote for him (`A1.3f8`, `A1.3f15`).
  - **Local Boards (s. 9)**: 4 Local Boards (Western, Eastern, Northern, Southern — First Schedule), **5 members each**, appointed by Central Govt for **4 years** (max 2 terms / 8 years); they elect their **own Chairman** (`A1.3f19`).
  - **Removal & Absence (s. 11)**: Central Govt may remove Governor, DG, Director, or Local Board member (s. 11(1)). A nominated Director (s. 8(1)(b)/(c)) vacates office if absent without leave from **3 consecutive** Central Board meetings (s. 11(2)) (`A1.3f20`).
  - **Meetings (s. 13)**: Governor must convene the Central Board **at least 6 times a year** and **at least once every quarter** (contrast: MPC = 4/year); any **4 Directors** may requisition a meeting; presiding Governor/authorised DG has a **casting vote** (`A1.3f21`).

### Step 3 — What RBI May Do, May Not Do & Banker to Governments

- **Link**: Anasuya asks if RBI can lend directly to her sister's textile firm or pay interest on Kumaradhara's current account. Mubina contrasts s. 17 with s. 19.
- **Depth**: **Asked once / medium** (put s. 17 vs. s. 19 and Central Govt vs. State Govt side by side).
- **Content**:
  - **Permitted vs. Prohibited Business**: **s. 17** lists permitted businesses (non-interest deposits from Govts/banks, bill rediscounting, forex, lending); **s. 19** lists prohibited businesses (engaging in trade/direct commercial interest, buying bank shares or lending against them, drawing/accepting non-demand bills) (`A1.3f14`). Under **s. 19(3)**, RBI cannot lend on mortgage of immovable property or own immovable property except its own premises and staff residences; under **s. 19(6)**, RBI cannot pay interest on deposits/current accounts—*except* as permitted in s. 17 (`A1.3f24`).
  - **Interest Carve-Out — SDF (s. 17(1A), inserted 2018)**: RBI may accept interest-bearing deposits without collateral under the **Standing Deposit Facility (SDF)** Scheme approved by the Central Board (`A1.3f22`).
  - **Ways and Means Advances — WMA (s. 17(5))**: RBI may grant WMA to Central and State Governments repayable **not later than 3 months** from the date of advance (`A1.3f23`; `A1.3f3` repeats this).
  - **Banker to Governments**: **Central Government (ss. 20–21)** is **mandatory** by statute (cash balances, payments, remittance, public debt management) (`A1.3f11`); **State Governments (s. 21A)** is **by agreement** (every agreement laid before Parliament) (`A1.3f25`).
  - **Bank Rate (s. 49)**: Standard rate published by RBI at which it is prepared to buy or rediscount eligible bills/commercial paper (distinct from Repo Rate) (`A1.3f38`). *(Note: NBFC Board supersession under s. 45-IE—tested in multi-statement Q `A1.3-30`—is taught in A03.)*

### Step 4 — Bank Notes, Digital Currency & Legal Tender

- **Link**: Vikrant asks why ₹1 notes carry the Finance Secretary's signature while ₹500 notes carry the Governor's. Mubina walks through Chapter III.
- **Depth**: **Asked often** on s. 22 (sole right); **never asked** on ss. 23–30, 38–39 (teach as one tight sequence).
- **Content**:
  - **Sole right (s. 22)**: RBI has the sole right to issue bank notes in India; Central Govt issues ₹1 notes/coins (`A1.3f4`). Under **s. 2(aiv)** (Finance Act, 2022), "bank note" includes **physical or digital form (CBDC)**; **s. 22A** exempts digital notes from ss. 24, 25, 27, 28, 39 (`A1.3f17`).
  - **No private bearer demand notes (s. 31)**: No one except RBI (or authorised Central Govt) may issue bearer demand bills/notes; **cheques/drafts drawn on a banker** are exempted (`A1.3f6`).
  - **Separate Issue Department (s. 23 & s. 34)**: Issue Department is wholly separate from Banking Department; its assets back only notes in circulation (`A1.3f26`).
  - **Denominations, Design & Stamp Duty**: Denominations ₹2 to **₹10,000** ceiling (s. 24; Central Govt may specify/discontinue on Central Board recommendation) (`A1.3f27`). Design, form, and material approved by **Central Govt** after considering Central Board recommendations (s. 25); bank notes are exempt from stamp duty (s. 29) (`A1.3f28`).
  - **Legal Tender, Demonetisation & Mutilated Notes**: Legal tender guaranteed by Central Govt (s. 26(1)); **demonetisation (s. 26(2))** = Central Govt Gazette notification on Central Board recommendation (`A1.3f29`). Torn/spoiled notes not re-issued (s. 27); **no legal right** to recover lost/stolen/mutilated notes (s. 28—refund only by grace under RBI Note Refund Rules with Central Govt previous sanction) (`A1.3f30`).
  - **Rupee Coins (ss. 38–39)**: Central Govt puts rupee coins into circulation **only through RBI** (s. 38); RBI exchanges notes for coins and higher notes (₹2+) for lower denominations on demand (s. 39) (`A1.3f33`).

### Step 5 — Backing the Currency: Minimum Reserve System

- **Link**: If the Issue Department's assets back every note, what minimum treasure must sit inside it?
- **Depth**: **Never asked in this pack, but core syllabus** — one crisp card.
- **Content**:
  - **Minimum Reserve System (s. 33(2) & (5))**: Issue Department must always hold at least **₹200 crore** in gold coin, gold bullion, and foreign securities, of which **at least ₹115 crore** must be gold coin/bullion (balance ₹85 crore in foreign securities/gold); **at least 17/20ths (85%)** of gold assets must be held in India (`A1.3f31`).
  - **Suspension (s. 37)**: With Central Govt's previous sanction, RBI may suspend the foreign securities reserve requirement for up to **6 months** initially, extendable by up to **3 months** at a time (`A1.3f32`).

### Step 6 — Scheduled Banks & CRR: Rules, Rates & the New 2025–2026 Calendar

- **Link**: Anasuya wants Kumaradhara on the Scheduled Bank list—what qualifies it, and how much cash must sit with RBI?
- **Depth**: **Asked very often** (teach slowly with the exact 2025/2026 updates and old-book flags).
- **Content**:
  - **Second Schedule (s. 42(6))**: Scheduled banks are listed in the **Second Schedule** of the RBI Act, 1934. Eligibility: banking in India, real/exchangeable paid-up capital & reserves of at least **₹5 lakh**, affairs not detrimental to depositors, and eligible entity type (State co-op bank, company, notified institution, or foreign bank) (`A1.3f36`).
  - **CRR Rule (s. 42(1))**: Scheduled banks maintain average daily cash balance with RBI at notified % of **NDTL**; **no statutory floor or ceiling** *(old book: 3%–20% band removed in 2006)* (`A1.3f7`).
  - **Current Rate & Daily Minimum (Dec 2026)**: Notified CRR = **3.00% of NDTL** *(old book: 4.00% before Sep–Nov 2025 four 25 bps cuts)*. Daily minimum = **90%** of prescribed CRR from the fortnight beginning **1 Dec 2026** *(briefly 99% from 16 Oct–30 Nov 2026; earlier 95% before Apr 2016)* (`A1.3f39`, `A1.3f41`).
  - **New Fortnight & Form A Return (w.e.f. 15 Dec 2025)**: Fortnight = **1st–15th** or **16th–last day** of each calendar month (`A1.3f1`, `A1.3f7`) *(old book: Saturday to second following Friday)*. Single fortnightly **Form A** return due within **5 days** after the last day of the fortnight (no Provisional/Final/Special Form A) (`A1.3f2`) *(old book: 7 days provisional + 20 days final)*.
  - **Incremental CRR (s. 42(1A))**: RBI may notify additional CRR on excess DTL over a base date, up to **100%** of such excess (`A1.3f34`).
  - **Liabilities Excluded from CRR (s. 42(1) Expl. (c)(ii))**: Loans from **RBI, Exim Bank, NHB, NABARD, SIDBI, NaBFID**, or any other DFI are excluded from DTL (`A1.3f35`).

### Step 7 — Zero Interest on CRR & Default Penalties

- **Link**: Anasuya asks what Kumaradhara earns on CRR—and what happens if a treasury mistake leaves it short for one fortnight.
- **Depth**: **Asked often** (numerical penalty sum appeared in recent exams; teach slowly).
- **Content**:
  - **No interest**: RBI pays **no interest** on mandatory CRR balances (s. 42(1B) omitted in 2006) (`A1.3f12`).
  - **Penal interest (s. 42(3))**: Linked to **Bank Rate** (not Repo Rate): **Bank Rate + 3%** for the **first fortnight** of default, rising to **Bank Rate + 5%** if default continues in the **next succeeding fortnight** (`A1.3f13`).

## 3. Confusions (5 Pairs)

1. **RBI Act s. 22 vs. BR Act s. 22** — *Test*: RBI Act s. 22 = sole right to **issue bank notes**; BR Act s. 22 = **licensing** of banks.
2. **CRR (RBI Act s. 42) vs. SLR (BR Act s. 24)** — *Test*: CRR is cash with RBI (no floor/ceiling, 3.00% in Dec 2026, 90% daily min); SLR is liquid assets under BR Act s. 24 (18.00%, 40% ceiling).
3. **Governor/DG Term vs. s. 8(1)(c) Director Term** — *Test*: Governor/DG = up to **5 years**; s. 8(1)(c) nominated Directors (and Local Board members) = **4 years**, max **2 terms (8 years)**.
4. **s. 17 vs. s. 19 of RBI Act** — *Test*: s. 17 = what RBI **may** do (including SDF u/s 17(1A) and 3-month WMA u/s 17(5)); s. 19 = what RBI **may not** do (trade, bank shares, mortgage lending, deposit interest).
5. **Old vs. New CRR Calendar & Rates** — *Test*: From 15 Dec 2025, fortnight = **1st–15th / 16th–month-end**, Form A due in **5 days**; in Dec 2026, CRR = **3.00%**, daily min = **90%** (not 4%, not 99%, not 94%).

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: **RBI Act, 1934**
  - **Branch 1: Birth & Purpose**
    - s.3 body corporate
    - s.4 ₹5Cr capital
    - 100% Central Govt
    - Nationalised 1 Jan 1949
    - Price stability + growth
    - s.47 surplus to Govt
    - s.48 tax exempt
  - **Branch 2: Governance**
    - Official: 1 Gov, 4DG
    - Gov/DG: max 5 yrs
    - Non-official: 10+4+2
    - Nominated: 4yr, 2 terms
    - DGs/Govt: no vote
    - 4 Local Boards (5)
    - 6/yr, 1/quarter meetings
    - 3 absences = vacate
  - **Branch 3: Business & Govt**
    - s.17 permitted business
    - s.17(1A) interest SDF
    - s.17(5) WMA: 3 months
    - s.19 prohibited business
    - ss.20-21 Central Govt
    - s.21A State agreement
    - s.49 Bank Rate
  - **Branch 4: Currency**
    - s.22 sole note issue
    - s.2(aiv) digital CBDC
    - s.23 separate Issue Dept
    - s.24 max ₹10,000 note
    - s.26(2) demonetisation
    - s.33 ₹200Cr reserve
    - ₹115Cr gold (85% India)
    - s.31 no bearer notes
  - **Branch 5: Scheduled & CRR**
    - 2nd Schedule: ₹5 lakh
    - s.42(1) CRR: no band
    - Dec 2026 CRR: 3.00%
    - Daily min: 90% (Dec26)
    - Fortnight: 1-15 / 16-end
    - Form A: 5 days
    - Zero interest on CRR
    - Default: BR+3% / BR+5%

## 5. Sums (Own Numbers, Worked Twice, Basic Calculator)

### Sum 1 — CRR & Daily Minimum Balance (Current Dec 2026 Rule)

- **Problem**: A scheduled commercial bank has NDTL of **₹18,000 crore**. With CRR at **3.00%** and the daily minimum requirement at **90%** (effective 1 Dec 2026), find (a) required average CRR and (b) daily minimum balance.
- **Way 1 (Two steps)**:
  - Average CRR = `18,000 × 3 ÷ 100` = **₹540 crore**.
  - Daily minimum = `540 × 90 ÷ 100` = **₹486 crore**.
- **Way 2 (Combined % check)**:
  - Effective daily min % = `3 × 90 ÷ 100` = `2.7%`.
  - Daily minimum = `18,000 × 2.7 ÷ 100` = **₹486 crore**. *(Matches Way 1.)*

### Sum 2 — CRR Default Penal Interest (First vs. Second Fortnight)

- **Problem**: A scheduled bank has an average CRR shortfall of **₹50 crore** for a **15-day** fortnight (1st–15th of the month). Bank Rate is **6.50%**. Calculate penal interest if this is (a) the first fortnight of default, and (b) a continued default in the next succeeding 15-day fortnight.
- **Way 1 (First fortnight — Bank Rate + 3% = 9.50%)**:
  - `50,00,00,000 × 9.5 ÷ 100 × 15 ÷ 365` = `71,25,00,000 ÷ 365` = **₹19,52,054.79** (≈ **₹19.52 lakh**).
  - *Check 2*: `50 × 9.5 × 15 ÷ 365` = `7,125 ÷ 365` = `19.520548` → **₹19.52 lakh**.
- **Way 2 (Next succeeding fortnight — Bank Rate + 5% = 11.50%)**:
  - `50,00,00,000 × 11.5 ÷ 100 × 15 ÷ 365` = `86,25,00,000 ÷ 365` = **₹23,63,013.70** (≈ **₹23.63 lakh**).
  - *Check 2*: `50 × 11.5 × 15 ÷ 365` = `8,625 ÷ 365` = `23.630137` → **₹23.63 lakh**.

## 6. Case Study & 5 Exam-Style Questions

### 5-Mark Case Study (Different Bank, Town, People)

**Godavari Scheduled Bank Ltd.** (headquartered in Rajahmundry) reports NDTL of **₹10,000 crore** for the fortnight **1st–15th January** (15 days), after excluding a **₹400 crore** refinance borrowing from **NaBFID**. During the fortnight, its treasury desk accidentally leaves an average CRR shortfall of **₹20 crore** (first fortnight of default; Bank Rate = **6.00%**). Treasury manager Ramesh asks the CFO whether RBI will pay interest on the CRR balance maintained, when Form A is due, and what daily minimum applied in that fortnight.

**Case Questions (5 marks)**:

1. Was the bank right to exclude its ₹400 crore borrowing from NaBFID when computing CRR DTL? *(Ans: Yes. Under s. 42(1) Explanation (c)(ii) as amended by NaBFID Act, 2021, loans from RBI, Exim Bank, NHB, NABARD, SIDBI, NaBFID, and other DFIs are excluded.)*
2. At 3.00% CRR and 90% daily minimum, what are the bank's required average CRR and daily minimum balance on ₹10,000 crore NDTL? *(Ans: Required CRR = ₹300 crore; daily minimum = ₹270 crore.)*
3. By when must the bank file its single fortnightly Form A return for the 1st–15th January fortnight? *(Ans: Within 5 days after 15 January—i.e., by 20 January; no Provisional/Final Form A.)*
4. Will RBI pay any interest on the CRR balance maintained, and what penal interest applies to the ₹20 crore first-fortnight shortfall? *(Ans: Zero interest on CRR (s. 42(1B) omitted in 2006). First-fortnight penal rate = Bank Rate + 3% = 9% p.a.; penalty = `20 × 9 × 15 ÷ 365` = ₹7.397 lakh ≈ **₹7.40 lakh**.)*
5. Under which Schedule of the RBI Act is Godavari Scheduled Bank listed, and what is the statutory minimum real/exchangeable paid-up capital and reserves required under s. 42(6)? *(Ans: Second Schedule of the RBI Act, 1934; minimum ₹5 lakh real/exchangeable paid-up capital and reserves.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. **Q**: Which of the following statements about the RBI Central Board under Section 8 of the RBI Act, 1934 is **correct**? (a) Central Board Directors are classified as Statutory and Non-Statutory Directors (b) Deputy Governors may vote in every Central Board meeting (c) A s. 8(1)(c) nominated Director holds office for 4 years and up to 2 terms (d) The Central Board must meet at least 4 times a year. **Ans**: **(c)** — Directors are Official/Non-Official; DGs cannot vote unless authorised in writing in the Governor's absence; minimum meetings = 6/year and at least 1/quarter.
2. **Q**: Under Section 26(2) of the RBI Act, 1934, how can a series of bank notes cease to be legal tender? **Ans**: By **Central Government Gazette notification** issued on the **recommendation of the RBI Central Board**.
3. **Q**: Which statement correctly contrasts RBI's banking role for the Central Government vs. State Governments? **Ans**: Central Government banking business is **mandatory** under **ss. 20–21**; State Government banking business is undertaken **by agreement** under **s. 21A** (laid before Parliament).
4. **Q**: Under the Minimum Reserve System (s. 33(2) & (5)), what is the minimum reserve the Issue Department must hold, and what share of gold must be held in India? **Ans**: At least **₹200 crore** total (gold coin, bullion, foreign securities), including at least **₹115 crore** in gold coin/bullion, with at least **17/20ths (85%)** of gold held in India.
5. **Q**: What is the statutory maximum repayment period for RBI Ways and Means Advances (WMA) to Governments under s. 17(5), and which section permits RBI to pay interest on Standing Deposit Facility (SDF) balances? **Ans**: WMA max repayment = **3 months** (s. 17(5)); interest-bearing SDF is authorised under **s. 17(1A)** (carve-out to s. 19(6)).

## 7. Homework

- **Question**: *"We now know who the RBI is under the 1934 Act—so why do we need a second Act from 1949, and what changed in 2025 for nominations and 'substantial interest'?"* (Answered in A03's opening story.)

## 8. Machine-Check Table (A02)

```
lesson,step,fids,qids
A02,1,A1.3f5 A1.3f9 A1.3f10 A1.3f37,A1.3-2 A1.3-3 A1.3-5 A1.3-6 A1.3-7 A1.3-10 A1.3-12 A1.3-18 A1.3-25
A02,2,A1.3f8 A1.3f15 A1.3f18 A1.3f19 A1.3f20 A1.3f21 A1.3f40,A1.3-4 A1.3-9 A1.3-21 A1.3-24
A02,3,A1.3f11 A1.3f14 A1.3f22 A1.3f23 A1.3f24 A1.3f25 A1.3f38,A1.3-13 A1.3-15 A1.3-30
A02,4,A1.3f4 A1.3f6 A1.3f17 A1.3f26 A1.3f27 A1.3f28 A1.3f29 A1.3f30 A1.3f33,A1.3-8 A1.3-19 A1.3-23
A02,5,A1.3f31 A1.3f32,
A02,6,A1.3f1 A1.3f2 A1.3f7 A1.3f34 A1.3f35 A1.3f36 A1.3f39 A1.3f41,A1.3-1 A1.3-14 A1.3-17 A1.3-20 A1.3-22 A1.3-26 A1.3-28 A1.3-29
A02,7,A1.3f12 A1.3f13,A1.3-27
A02,SAME,A1.3f3 A1.3f16,
```

---

## End-of-Part Notes (A01 & A02)

- **Forward dependencies**: `A1.1-7`, `A1.1-16`, and `A1.2-5` in A01 touch on BR Act licensing (`s. 22`, taught in A05) and RBI Act scope (taught in A02); `A1.3-30` in A02 includes an NBFC supersession statement (`s. 45-IE`, taught in A03) and a bank chairman statement (`s. 10B/10BB`, taught in A07). Each is flagged with a clean one-line pointer so learners can answer the full MCQ without waiting.
- **Class load**: **A01** (24 facts, 31 questions) is well-balanced across 7 steps. **A02** (41 facts, 28 questions) is on the fuller side because it combines Central Board governance, currency issue (ss. 22–39), and CRR calculations; keeping Step 4–5 (less-tested currency mechanics) crisp and giving slow time to Steps 1, 2, 6, and 7 keeps it comfortable for a single night session.
