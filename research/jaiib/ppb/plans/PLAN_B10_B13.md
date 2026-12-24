# JAIIB PPB — Teaching Plan: Classes B10 to B11 (Part 1 of 2)

Paper: JAIIB — Principles & Practices of Banking (PPB) · Module B: Functions of Banks (NPA, Provisioning & Recovery)  
Target Exam: May 2027 (rules as at 31 Dec 2026)  
Audience: Beginner bank officer with no commerce or IT background  
Paper Story: Keerthana's first year in a branch — Kadamba Bank, Hosapete branch (near the bus stand & market): Keerthana (23, new botany-grad officer), Thimmaiah (30 years at the counter, dry humour), Gowri (calm branch manager).

## Input Verification Table (B10–B13)

All 8 input CSV files from `CAIIB/JAIIB/PPB/_plan/` were downloaded and verified to the last row before planning:

| Class | Facts File | Verified Facts | First → Last `fid` | Questions File | Verified Questions | First → Last `qid` | Status |
| :---- | :---- | :---: | :---- | :---- | :---: | :---- | :---: |
| **B10** | `B10_facts.csv` | 26 | `FB1-163` → `N5-8` | `B10_questions.csv` | 34 | `PPB-0613` → `PPB-2062` | Verified |
| **B11** | `B11_facts.csv` | 24 | `FB1-187` → `N24-8` | `B11_questions.csv` | 46 | `PPB-0633` → `PPB-2088` | Verified |
| **B12** | `B12_facts.csv` | 32 | `FB1-201` → `N14-11` | `B12_questions.csv` | 30 | `PPB-0655` → `PPB-1693` | Verified |
| **B13** | `B13_facts.csv` | 21 | `FB1-222` → `N14-16` | `B13_questions.csv` | 18 | `PPB-0667` → `PPB-1705` | Verified |
| **Total** | **4 files** | **103** | — | **4 files** | **128** | — | **100% Match** |

---

# Class B10 — NPA: When a Loan Falls Sick; Gross and Net

**Syllabus:** B7.1, B7.2, B7.3, B7.4, B7.5, B7.6 | **Facts:** 26 | **Questions:** 34

## 1. Goal & Opening

**Goal:** Identify the exact day any loan turns Non-Performing, stop unrealised interest, classify assets from Standard to Loss, and compute Gross and Net NPA ratios accurately on a basic calculator.

**Opening (Kadamba Bank, Hosapete branch — answering B09's homework):**  
Quarter-end evening at Hosapete branch. Keerthana stares at three red-flagged loan folders on Gowri's desk: (1) Raghavendra Rice Mill's term loan instalment is unpaid for 92 days, while its sister cash credit account is regular; (2) a sugarcane farmer's crop loan is unpaid for 110 days; and (3) a state-enterprise loan backed by a State Government guarantee has missed four monthly instalments. Keerthana asks: *"Ma'am, can I keep the mill's cash credit Standard, book interest on the guaranteed loan, and mark the farmer NPA because 90 days passed?"* Thimmaiah chuckles over his ledger: *"Three guesses, three traps — that's why RBI wrote the IRACP rulebook."* Gowri slides a blank loan statement across the table: *"Before we touch a single figure, let's check what makes a loan fall sick."*

## 2. Teaching Steps (6 Connected Steps)

### Step 1 — What an NPA Is & Exact Trigger Clocks (Term Loan, CC/OD, Bills, Agri)

*Depth: Asked often (38+ recalls across PPB-0620, PPB-0615, PPB-2047, PPB-2048) — teach slowly with branch examples.*

- **Plain English + branch object:** A loan is like a fruit tree in the branch yard; a **Non-Performing Asset (NPA)** is a loan (including a leased asset) that has stopped yielding income for the bank (`FB1-163`). RBI introduced these prudential IRACP/NPA norms on the recommendations of the **Committee on the Financial System (Narasimham Committee I, Chairman M. Narasimham, 1991)** (`N22-2`).  
- **Four trigger clocks (story order — factory, shop, bill, farm):**  
  1. **Term loan:** Interest and/or principal instalment overdue for **more than 90 days** (`FB1-164` — Day 90 is still Standard; Day 91 is NPA).  
  2. **Cash Credit / Overdraft (CC/OD):** Becomes **"out of order"** if for a continuous 90-day period: (a) outstanding continuously exceeds sanctioned limit/drawing power, OR (b) no credits for 90 days, OR (c) credits are insufficient to cover interest debited in the previous 90 days (`FB1-165`). Also turns NPA if the regular/ad-hoc limit is **not reviewed/renewed within 180 days** from due date (`FB1-166`).  
  3. **Bills purchased/discounted:** Overdue for **more than 90 days** (`FB1-166`).  
  4. **Direct agricultural crop loans:** Not 90 days — overdue for **2 crop seasons** (short-duration crops) or **1 crop season** (long-duration crops like sugarcane) (`FB1-167`).  
- **Link to Step 2:** *Now Keerthana knows when one account falls sick — but what happens to the borrower's other accounts and Government guarantees?*

### Step 2 — Borrower-Wise Classification & Government-Guarantee Split

*Depth: Asked often (case studies & direct traps) — teach slowly with Raghavendra Rice Mill and the two Government guarantees.*

- **Borrower-wise, not facility-wise:** If Raghavendra Rice Mill's term loan turns NPA, **all** facilities and securities of that borrower (including its regular CC account) turn NPA/NPI together (`FB1-175`). Debits from devolved LCs or invoked bank guarantees parked in a separate account are treated as part of the borrower's principal operating account (`FB1-176`).  
- **Central vs State Government guarantees:** A **Central Government-guaranteed** overdue loan is NOT classified as NPA until the Central Government **repudiates** its guarantee when invoked (`N5-8`). A **State Government-guaranteed** loan gets NO exemption and follows the normal >90-day rule (`N5-8`).  
- **Link to Step 3:** *The account is now stamped NPA — can the branch still count its unpaid interest as branch profit?*

### Step 3 — Income Recognition: Accrual Stops, Cash Starts

*Depth: Asked often (PPB-0623, PPB-0629) — teach with clear P&L vs Memorandum contrast.*

- **Standard vs NPA:** Interest is booked on **accrual basis** only for Standard assets. Once an account is NPA (including **Central Government-guaranteed** overdue loans — the exemption is only for asset classification, never income recognition!), interest is recognised strictly on **actual receipt (cash) basis** (`FB1-168`).  
- **Reversal & Memorandum account:** On turning NPA, the bank must **reverse** all unrealised interest previously credited to income via P&L, stop applying further interest to the loan ledger, and track accrued interest only in a **Memorandum account** (`FB1-169`, `FB1-170`).  
- **One narrow exception:** Advances against **Term Deposits, NSCs, KVPs, and life insurance policies** may still take interest to income on due date provided **adequate margin** is available (`FB1-171`).  
- **Link to Step 4:** *Keerthana stops booking fake profit — now Head Office asks for the branch's Gross and Net NPA numbers.*

### Step 4 — Gross Advances, Gross NPA, Net NPA & Ratios (RBI Annex-I)

*Depth: Asked often (numericals & formula definitions) — teach slowly with calculator walkthrough.*

- **RBI Annex-I discipline:** Gross Advances, Net Advances, Gross NPAs, and Net NPAs must follow the RBI Annex-I format (`FB1-172`).  
- **What stays OUT of Gross Advances:** Never add unrealised NPA interest sitting in the **Memorandum account** (`FB1-173`), and never net off **Standard asset provisions** (they sit separately under **Schedule 5**) (`FB1-174`).  
- **Gross NPA Ratio:** $\text{Gross NPA Ratio (%)} = (\text{Gross NPAs} \div \text{Gross Advances}) \times 100$, where Gross NPAs = Substandard + Doubtful + Loss (excluding technical write-offs) (`FB1-177`).  
- **From Gross NPA to Net NPA:** Subtract only permitted NPA deductions: **Specific NPA provisions**, **DICGC/ECGC claims received and held pending adjustment**, **part payments in Suspense Account**, **Interest Suspense balance**, and **floating / voluntary additional NPA provisions** netted off (`FB1-179`, `FB1-180`, `FB1-181`). Floating provisions (until utilised) may either be netted from Gross NPA or treated as Tier II capital up to **1.25% of RWA** (`FB1-179`). **Never** deduct Standard asset provisions when computing Net NPA (`FB1-178`).  
- **Net NPA Ratio:** $\text{Net NPA Ratio (%)} = (\text{Net NPAs} \div \text{Net Advances}) \times 100$ (`FB1-181`).  
- **Link to Step 5:** *We have the totals — now how does the branch sort sick loans by how long they have stayed sick?*

### Step 5 — Asset Classification Ladder & Security Erosion Fast-Track

*Depth: Asked often (PPB-0628, PPB-0631, PPB-2056, PPB-2057, PPB-2059, PPB-2062) — teach as a visual time-and-security ladder.*

- **Three NPA rungs (story order: 1st year → after 1st year → uncollectible):**  
  1. **Substandard:** Remained NPA for **$\le$ 12 months** (`FB1-182`; old pre-2005 rule was 18 months).  
  2. **Doubtful:** Remained in the Substandard category for **12 months** (i.e., >12 months as NPA: D1 up to 1 yr, D2 1–3 yrs, D3 >3 yrs) (`FB1-183`).  
  3. **Loss:** Loss identified by the bank, internal/external auditors, or RBI inspection, but not yet wholly written off (`FB1-184`).  
- **Security erosion shortcut (skipping Substandard):** If realisable security value erodes **below 50%** of last assessed value, classify straightaway as **Doubtful**; if **below 10%** of outstanding, classify straightaway as **Loss** (`FB1-185`).  
- **Link to Step 6:** *Finally, Raghavendra brings partial cash to pay two of his four missed EMIs — can Keerthana upgrade his loan back to Standard?*

### Step 6 — Upgradation Rule (All Arrears or Nothing)

*Depth: Asked often (PPB-2052, PPB-2054, PPB-0620) — teach with one crisp counter test.*

- **Full clearance only:** An NPA account can be upgraded back to **Standard** only when **entire arrears of interest and principal across all facilities** of the borrower are paid in full (`FB1-186`). Paying just enough to bring overdue days below 90 does **not** upgrade an NPA.

## 3. Confusions (Look-Alikes Side by Side)

| Confusion Pair | One-Line Test That Separates Them |
| :---- | :---- |
| **90 days vs >90 days (Term Loan)** | Day 90 is still Standard (SMA-2); the loan turns NPA only on **Day 91** (>90 days overdue) (`FB1-164`). |
| **Central Govt vs State Govt Guarantee** | Central Govt guarantee pauses **asset classification** until repudiation (still cash-basis income!); State Govt guarantee gets **no exemption at all** (`N5-8`, `FB1-168`). |
| **Standard Asset Provision vs Specific NPA Provision** | Standard provisions sit in **Schedule 5** and are **never** subtracted from Gross Advances or Gross NPA; Specific/Floating NPA provisions are subtracted to get Net NPA (`FB1-174`, `FB1-178`, `FB1-181`). |
| **Substandard (12m) vs Old Rule (18m) / Security Erosion** | Normal Substandard lasts **$\le$ 12 months** (not 18m, not 6m), **unless** realisable security drops below 50% (straight to Doubtful) or below 10% (straight to Loss) (`FB1-182`, `FB1-185`). |
| **Partial Payment vs Full Arrears Upgradation** | Bringing overdue days under 90 does NOT upgrade an NPA — **100% of arrears** across **all facilities** must be cleared (`FB1-175`, `FB1-186`). |

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre: NPA & Classification (B10)**  
  - **Triggers (IRACP)**  
    - Term loan >90d  
    - CC/OD out-of-order 90d  
    - Non-renewal >180d  
    - Agri 2 / 1 seasons  
    - Narasimham Committee I  
  - **Scope & Income**  
    - Borrower-wise all facilities  
    - Central Govt repudiation only  
    - State Govt no exemption  
    - Cash basis on NPA  
    - Reverse via P&L / Memo  
    - TD/NSC/KVP/LIC exception  
  - **Gross & Net NPA**  
    - Annex-I format  
    - Exclude Memo interest  
    - Schedule 5 Std prov  
    - Net = Gross − deductions  
    - Floating ≤1.25% RWA  
  - **Buckets & Upgrade**  
    - Substandard ≤12 months  
    - Doubtful after 12m  
    - Loss identified uncollectible  
    - Erosion <50% D / <10% L  
    - Upgrade on full arrears

## 5. Sums (Worked Twice on Basic Calculator: `+ − × ÷ % √`)

**Sum 1 — Gross NPA Ratio, Net NPA, Net Advances & Net NPA Ratio**  
*Data (illustrative):* Gross Advances = ₹2,500 crore; Gross NPA = ₹150 crore; Specific NPA Provisions = ₹80 crore; DICGC/ECGC Claims Held Pending Adjustment = ₹10 crore; Standard Asset Provisions = ₹12 crore; Unrealised Memorandum Interest = ₹8 crore.  
*What the examiner leaves out / plants on purpose:* Plants **Standard Asset Provisions (₹12 crore)** and **Memorandum Interest (₹8 crore)** as distractors — **ignore both**!

- **Slow Method (Step-by-step):**  
  1. **Gross NPA Ratio:** `150 ÷ 2500 × 100 =` **6.00%**.  
  2. **Permitted NPA Deductions:** `80 + 10 =` **₹90 crore** (ignore ₹12 cr Standard provision and ₹8 cr Memo interest).  
  3. **Net NPA:** `150 − 90 =` **₹60 crore**.  
  4. **Net Advances:** `2500 − 90 =` **₹2,410 crore**.  
  5. **Net NPA Ratio:** `60 ÷ 2410 × 100 =` **2.49%** (2.4896%).  
- **Fast Method (Exam-hall 4-key sequence):**  
  - `150 ÷ 2500 %` → **6.00%** (Gross NPA%).  
  - Deductions = `80 + 10 = 90`; `150 − 90 = 60` (Net NPA); `2500 − 90 = 2410` (Net Adv); `60 ÷ 2410 × 100 =` **2.49%** (Net NPA%).

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

**5-Mark Case — Tungabhadra Bank, Ballari Branch (Fresh bank, town & people):**  
Credit Manager Savitha reviews four accounts of Ballari branch on 31 March 2027:  
(A) **Vijayanagara Dal Mills** has a ₹40 lakh Term Loan (instalment overdue 95 days) and a ₹30 lakh Cash Credit account (regular, well within drawing power).  
(B) **Sharanappa**, a local farmer, has a ₹5 lakh short-duration groundnut crop loan overdue for 1 crop season (150 days).  
(C) **Deccan State Transport Corp** has a ₹2 crore loan backed by a **State Government guarantee**, overdue for 120 days; while **Bharat Waterways Authority** has a ₹3 crore loan backed by a **Central Government guarantee**, overdue for 6 months (guarantee not invoked/repudiated).  
(D) **Kiran Plastics** has a ₹20 lakh loan whose mortgaged godown caught fire, leaving realisable security value at ₹7 lakh (35% of last assessed value of ₹20 lakh).

2. *How are Vijayanagara Dal Mills' ₹40 lakh Term Loan and ₹30 lakh Cash Credit classified?* — **Both NPA (Substandard)**, because asset classification is borrower-wise (`FB1-175`, `FB1-164`).  
3. *Is Sharanappa's groundnut crop loan an NPA?* — **No (Standard)**; short-duration crop loans turn NPA only after **2 crop seasons** overdue, not 90 days (`FB1-167`).  
4. *Compare the asset classification and income recognition of the State Govt vs Central Govt guaranteed loans.* — State Govt loan is **NPA** (no exemption); Central Govt loan stays **Standard** for classification until repudiated, **but interest income on it cannot be accrued** (cash basis only) (`N5-8`, `FB1-168`).  
5. *Into which category does Kiran Plastics move immediately?* — **Doubtful straightaway**, because realisable security eroded below 50% (35% remaining) but is not below 10% (`FB1-185`).  
6. *If Vijayanagara Dal Mills pays half its overdue interest next week so overdue days drop to 45, can Savitha upgrade the account to Standard?* — **No**; upgradation requires full clearance of **entire arrears of interest and principal across all facilities** (`FB1-186`).

**5 Past-Exam Style Questions (covering points untouched by the case):**

1. *A Cash Credit account has not been reviewed/renewed for 185 days past its due date, though interest is being serviced. What is its classification?* — **NPA** (non-renewal >180 days triggers NPA, `FB1-166`).  
2. *On which committee's recommendations did RBI introduce prudential NPA norms?* — **Committee on the Financial System (Narasimham Committee I, 1991)** (`N22-2`).  
3. *Interest on an overdue loan against a Term Deposit with adequate margin falls due. May the bank recognise it on accrual basis?* — **Yes** (exception for TD, NSC, KVP, and life policies with adequate margin, `FB1-171`).  
4. *Up to what ceiling may unutilised floating provisions be treated as Tier II capital if not netted from Gross NPA?* — **Up to 1.25% of Risk-Weighted Assets (RWA)** (`FB1-179`).  
5. *Where do Standard asset provisions appear on a bank's balance sheet, and are they deducted from Gross Advances?* — Under **Schedule 5**; **never** deducted from Gross Advances or Gross NPA (`FB1-174`, `FB1-178`).

## 7. Homework (Bridges to B11 Opening)

*"Raghavendra Rice Mill's ₹40 lakh loan just turned Substandard — how much profit must Hosapete branch set aside right now to absorb this shock, and what if the loan had been secured by an ECGC or CGTMSE guarantee?"*

## 8. Machine-Checked Mapping Table (B10)

```
lesson,step,fids,qids
B10,1,FB1-163 FB1-164 FB1-165 FB1-166 FB1-167 N22-2,PPB-0613 PPB-0614 PPB-0615 PPB-0616 PPB-0617 PPB-0618 PPB-0619 PPB-0620 PPB-0622 PPB-2047 PPB-2048 PPB-2049 PPB-2050 PPB-2052
B10,2,FB1-175 FB1-176 N5-8,PPB-0629 PPB-2051
B10,3,FB1-168 FB1-169 FB1-170 FB1-171,PPB-0623
B10,4,FB1-172 FB1-173 FB1-174 FB1-177 FB1-178 FB1-179 FB1-180 FB1-181,PPB-0624 PPB-0625 PPB-0626 PPB-0627 PPB-2053
B10,5,FB1-182 FB1-183 FB1-184 FB1-185,PPB-0628 PPB-0631 PPB-2056 PPB-2057 PPB-2059 PPB-2060 PPB-2061 PPB-2062
B10,6,FB1-186,PPB-2054
B12,MOVE,,PPB-0630 PPB-2055 PPB-2058
```

---

# Class B11 — Provisions, Write-Off and NPA Management

**Syllabus:** B7.7, B7.8, B7.9 | **Facts:** 24 | **Questions:** 46

## 1. Goal & Opening

**Goal:** Apply every RBI provisioning slab (Standard, Substandard, Doubtful D1–D3, Loss, accelerated, ECGC/CGTMSE, country risk), distinguish technical write-offs from waivers, and run automated NPA/CRILC monitoring cleanly.

**Opening (Kadamba Bank, Hosapete branch — answering B10's homework):**  
Monday morning after quarter-end. Keerthana enters Raghavendra Rice Mill's ₹40 lakh Substandard loan into the branch profit sheet and asks Gowri: *"If we haven't lost the money yet, why are we cutting our profit today? And what about our healthy loans — why do we set aside money even on a farmer's or builder's Standard loan?"* Thimmaiah taps a small brass coin box on his desk: *"Because a prudent banker sets aside umbrella money before the monsoon breaks — and bigger buckets once the roof leaks."* Gowri pulls out the RBI provisioning chart and the branch's ₹6 crore iron-ore trader file: *"Today we calculate every bucket, separate write-off from waiver, and report our large stressed accounts to CRILC."*

## 2. Teaching Steps (6 Connected Steps)

### Step 1 — Standard Asset General Provisioning (The Umbrella Before Rain)

*Depth: Asked often (PPB-0638, PPB-0644, PPB-0646, PPB-0648, PPB-0649, PPB-2082) — teach slowly with a 5-rung rate ladder.*

- **Plain English:** Provisioning is keeping profit aside as a shock absorber against expected loan losses. Even healthy (**Standard**) loans need a small general provision:  
  - **0.25%:** Direct farm credit to **agricultural activities**, **individual housing loans**, and **Micro & Small Enterprises (SMEs)** (`FB1-187`).  
  - **0.40%:** **Medium Enterprises** and general other Standard advances (`FB1-189`).  
  - **0.75%:** **Commercial Real Estate – Residential Housing (CRE-RH)** (`FB1-188`).  
  - **1.00%:** **Commercial Real Estate (CRE)** (`FB1-188`).  
  - **2.00%:** **Teaser-rate housing loans** (reverts to **0.40%** one year after reset to higher rates if still Standard) (`FB1-193`).  
- **Link to Step 2:** *What happens to the provision bucket the day a loan slips past 90 days into NPA?*

### Step 2 — Core NPA Provisioning: Substandard, Doubtful (D1/D2/D3) & Loss

*Depth: Highest-frequency topic in PPB (45+ recalls & numericals) — teach slowly with worked splits.*

- **Substandard (NPA $\le$ 12 months):** **15%** on secured outstanding; **25%** on unsecured exposures (15% + 10%); **20%** on unsecured **infrastructure** loans with escrow/first-claim safeguards (`FB1-190`).  
- **Doubtful (split into Secured + Unsecured every time):**  
  - **Unsecured portion:** Always **100%** across D1, D2, and D3 (`FB1-191`).  
  - **Secured portion:** **25%** up to 1 year (**D1**); **40%** for 1 to 3 years (**D2**); **100%** for more than 3 years (**D3**) (`FB1-191`).  
- **Loss assets:** Should be written off; if permitted to remain in books, **100%** of outstanding must be provided (`FB1-192`).  
- **Link to Step 3:** *What if the borrower has an ECGC or CGTMSE guarantee, or a wilful-defaulter director?*

### Step 3 — Special Provisioning: ECGC, CGTMSE, Accelerated & Country Risk

*Depth: Asked often (PPB-0637, PPB-2064, PPB-2065, PPB-2071, PPB-2077, PPB-2079, PPB-2081, PPB-2084) — teach the exact deduction order.*

- **ECGC & CGTMSE deduction order (Doubtful stage only!):** First subtract **realisable security** from outstanding to get the unsecured balance; next subtract the **ECGC** or **CGTMSE / CRGFTLIH / NCGTC** guaranteed portion (no provision on the guaranteed portion); provide **100%** only on the remaining **net unsecured** balance, plus D1/D2/D3% on the secured portion (`N22-3`, `N22-4`). Never deduct ECGC cover in the Substandard stage (`N22-3`).  
- **Accelerated provisioning (wilful-defaulter directors appearing >1 time):** For a **secured Substandard** NPA aged **6 months to 1 year**, provision jumps from 15% to **25%** (`N5-9`). For an **unsecured ab-initio (non-infra) Substandard** NPA aged **6 months to 1 year**, provision jumps from 25% to **40%** (`N22-6`).  
- **Country-risk provisioning (one clear card):** When net funded exposure to a country is **$\ge$ 1% of total assets**, ECGC **Low Risk A2** (and A1) attracts **0.25%** provision (`N22-7`; B1 5%, B2 20%, C1 25%, C2/D 100%).  
- **Link to Step 4:** *How do investors and RBI measure how thickly a bank has cushioned its total Gross NPAs?*

### Step 4 — Provision Coverage Ratio (PCR) & Reserve Ratios Card

*Depth: Asked moderately (PPB-2078, PPB-2080, PPB-2085) — teach formula + distractor filter.*

- **PCR:** $\text{PCR} = (\text{Total NPA Provisions} \div \text{Gross NPAs}) \times 100$. RBI prescribes **no regulatory minimum PCR** (`N22-5`). PCR relates strictly to NPAs — **never** to Net Interest Margin (NIM), borrower margin money, or asset depreciation (`N22-5`).  
- **Quick reserve-ratio card (for comparison traps):** From 29 Nov 2025 through Dec 2026, **CRR = 3% of NDTL** (cash with RBI, Sec 42 RBI Act) and **SLR = 18% of NDTL** (Sec 24 BR Act) (`N22-8`).  
- **Link to Step 5:** *Once a Loss asset is 100% provided, the bank cleans its balance sheet — does that mean the borrower walks free?*

### Step 5 — Write-Off vs Technical (Prudential) Write-Off vs Waiver

*Depth: Asked moderately (PPB-2088) — teach with one sharp balance-sheet vs court-file image.*

- **Loss write-off:** Loss assets should be written off from the bank's books (`FB1-194`).  
- **Technical (prudential) write-off:** Removes a fully provisioned NPA from the balance sheet to clean up books **while preserving the bank's full legal right to recover** from the borrower and guarantors — completely different from a loan **waiver/compromise** (`FB1-196`).  
- **No sneaky upgrade:** A bank doing a partial or technical write-off must **NEVER** show the remaining balance of that loan as a Standard asset (`FB1-195`).  
- **Link to Step 6:** *How does a bank catch distress early and stop branches from hiding NPAs manually?*

### Step 6 — Automated NPA Systems, MIS & CRILC Reporting

*Depth: Asked very often (PPB-0650, PPB-0651, PPB-0652, PPB-0653, PPB-2086, PPB-2087 — 30+ recalls!) — teach slowly with dates & thresholds.*

- **MIS & Automated IT System:** Banks must run a robust **MIS** for early distress detection across accounts and segments (`FB1-197`). **All borrowal accounts** (including temporary overdrafts), regardless of size or sector, must be inside an **automated IT-based system** for classification, upgradation, and provisioning (`FB1-198`). Manual override logs must be system-generated and stored untampered for at least **3 years** (`FB1-199`), and the system must undergo **system audit at least once a year** (`FB1-200`).  
- **CRILC (Central Repository of Information on Large Credits — set up by RBI):**  
  - **Threshold:** Borrowers with aggregate exposure (fund + non-fund) of **₹5 crore (₹50 million) and above** (`N5-10`).  
  - **Two streams for Commercial Banks:** (1) **CRILC-Main Report — Monthly**, due within **15 days** from the month-end reference date (`N5-10`, `N24-8`); (2) **Weekly Default Report (RDB)** — submitted at close of business **every Friday** (`N5-10`).  
  - **UCBs exception:** **CRILC-UCBs** is **quarterly**, due within **30 days** from quarter-end (`N24-7`).

## 3. Confusions (Look-Alikes Side by Side)

| Confusion Pair | One-Line Test That Separates Them |
| :---- | :---- |
| **Small/Micro (0.25%) vs Medium Enterprises (0.40%)** | Micro & Small Enterprises pay **0.25%** Standard provision; **Medium Enterprises** jump to **0.40%** (`FB1-187`, `FB1-189`). |
| **ECGC/CGTMSE in Substandard vs Doubtful** | Deduct security first, then ECGC/CGTMSE **only in the Doubtful stage** — never deduct ECGC cover in Substandard (`N22-3`, `N22-4`). |
| **Accelerated Substandard (6m–1y): Secured 25% vs Unsecured 40%** | Regular Substandard is 15%/25%; for wilful-defaulter directors (>1 appearance) aged 6m–1y, secured jumps to **25%** and unsecured ab-initio (non-infra) jumps to **40%** (`N5-9`, `N22-6`). |
| **Technical Write-Off vs Loan Waiver** | Technical write-off cleans the balance sheet while **keeping full legal recovery rights**; a waiver gives up recovery (`FB1-196`). |
| **CRILC-Main (Commercial Banks) vs CRILC-UCBs vs Weekly Default** | Commercial banks file **Monthly CRILC-Main** (within **15 days**) + **Weekly Friday** default report (₹5 cr / ₹50M); UCBs file **Quarterly** within **30 days** (`N5-10`, `N24-7`, `N24-8`). |

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre: Provisioning & CRILC (B11)**  
  - **Standard Provisions**  
    - Agri/Housing/SME 0.25%  
    - Medium/Others 0.40%  
    - CRE-RH 0.75% / CRE 1%  
    - Teaser housing 2.00%  
  - **NPA Provisions**  
    - Sub-std 15% / 25% / 20%  
    - D1 25% / D2 40% / D3 100%  
    - Doubtful unsecured 100%  
    - Loss 100% / write off  
  - **Special & PCR**  
    - Deduct security then ECGC  
    - CGTMSE 0% guaranteed part  
    - Accel 6m-1y: 25% / 40%  
    - Country A2 0.25%  
    - PCR = Prov ÷ GNPA  
    - CRR 3% / SLR 18%  
  - **Write-Off & IT/CRILC**  
    - Technical keeps legal right  
    - Never upgrade partial WO  
    - Override logs 3 years  
    - Annual IT system audit  
    - CRILC ≥₹5 cr (₹50M)  
    - Monthly 15d / Friday weekly  
    - UCBs quarterly 30d

## 5. Sums (Worked Twice on Basic Calculator: `+ − × ÷ % √`)

**Sum 1 — Doubtful-2 (D2) with Security & ECGC Guarantee**  
*Data (illustrative):* Outstanding = ₹20 lakh; Doubtful category = **D2** (1–3 years); Realisable Security = ₹8 lakh; ECGC Guarantee Cover = **60%** on unsecured balance.  
*What the examiner leaves out on purpose:* Does NOT state the unsecured balance or net unsecured balance — you must deduct **security first**, then apply ECGC% to the remaining unsecured amount!

- **Slow Method:**  
  1. Unsecured balance = `20 − 8 =` **₹12 lakh**.  
  2. ECGC guaranteed portion = `12 × 60 % =` **₹7.20 lakh** (0% provision).  
  3. Net unsecured balance = `12 − 7.20 =` **₹4.80 lakh** → 100% provision = **₹4.80 lakh**.  
  4. D2 secured provision (40%) = `8 × 40 % =` **₹3.20 lakh**.  
  5. Total Provision = `4.80 + 3.20 =` **₹8.00 lakh**.  
- **Fast Method:**  
  - Unsecured left after 60% ECGC = 40% of 12 → `12 × 40 % = 4.80`.  
  - Secured D2 = `8 × 40 % = 3.20`.  
  - Total = `4.80 + 3.20 =` **₹8.00 lakh**.

**Sum 2 — Doubtful-1 (D1) with CGTMSE Guarantee**  
*Data (illustrative):* Outstanding = ₹10 lakh (D1); Realisable Security = ₹4 lakh; CGTMSE Cover = **75%** of unsecured balance.

- **Slow Method:** Unsecured = `10 − 4 = 6`; CGTMSE = `6 × 75 % = 4.50`; Net unsecured = `6 − 4.50 = 1.50` (100% = ₹1.50L); D1 secured = `4 × 25 % = 1.00`; Total = `1.50 + 1.00 =` **₹2.50 lakh**.  
- **Fast Method:** `6 × 25 % = 1.50` + `4 × 25 % = 1.00` = **₹2.50 lakh**.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

**5-Mark Case — Malnad Commercial Bank, Shivamogga Branch (Fresh bank, town & people):**  
Branch Manager Harish audits four stressed accounts on 31 March 2027:  
(A) **Sharavathi Spices** (Medium Enterprise, Standard): ₹50 lakh; **Malnad Builders** (CRE, Standard): ₹100 lakh; **Kaveri Homes** (CRE-RH, Standard): ₹80 lakh.  
(B) **Bhadra Agro Exports** (Doubtful-1, 8 months in Doubtful): ₹16 lakh outstanding, ₹6 lakh realisable security, **50% ECGC cover** on unsecured balance.  
(C) **Sahyadri Auto Parts** (Substandard, secured, aged 9 months, director appears twice on the wilful defaulters list): ₹20 lakh.  
(D) **Western Timber Traders** has ₹6 crore aggregate exposure (₹4 crore fund-based + ₹2 crore bank guarantee) and defaults on a Wednesday.

1. *Compute total Standard asset provision for the three Standard accounts in (A).* — Medium Enterprise `50 × 0.40% = ₹0.20L` + CRE `100 × 1.00% = ₹1.00L` + CRE-RH `80 × 0.75% = ₹0.60L` = **₹1.80 lakh** (`FB1-188`, `FB1-189`).  
2. *Compute total NPA provision for Bhadra Agro Exports (D1 with 50% ECGC).* — Unsecured = `16 − 6 = ₹10L`; ECGC 50% = ₹5L; Net unsecured = ₹5L (100% = ₹5L); D1 secured = `6 × 25% = ₹1.50L`; Total = **₹6.50 lakh** (`FB1-191`, `N22-3`).  
3. *What provisioning rate and amount apply to Sahyadri Auto Parts?* — **25%** accelerated provisioning (secured Substandard aged 6m–1y with repeat wilful-defaulter director) = `20 × 25% =` **₹5.00 lakh** (`N5-9`).  
4. *Must Western Timber Traders be reported to CRILC, and when?* — **Yes** (aggregate fund + non-fund exposure = ₹6 cr $\ge$ ₹5 cr / ₹50M): weekly default report on **Friday** + monthly **CRILC-Main** within **15 days** of month-end (`N5-10`, `N24-8`).  
5. *If Harish technically writes off a ₹10 lakh Loss account and recovers ₹2 lakh later, did the write-off forfeit the bank's legal claim?* — **No**; a technical write-off removes the asset from the balance sheet while preserving full legal recovery rights (`FB1-196`).

**5 Past-Exam Style Questions (covering points untouched by the case):**

1. *What is the standard asset provisioning rate for a teaser-rate housing loan, and when does it revert?* — **2.00%**, reverting to **0.40%** one year after reset to higher rates if still Standard (`FB1-193`).  
2. *What provisioning rate applies to an unsecured infrastructure Substandard loan with escrow/first-claim safeguards?* — **20%** (vs 15% secured, 25% general unsecured, `FB1-190`).  
3. *For how long must system-generated manual override logs in the automated NPA classification system be preserved untampered, and how often must the system be audited?* — Preserved for at least **3 years** (`FB1-199`); audited at least **once a year** (`FB1-200`).  
4. *What is the reporting frequency and submission deadline for CRILC-UCBs as of 31 Dec 2026?* — **Quarterly**, within **30 days** from the end of the quarter (`N24-7`).  
5. *What country-risk provisioning rate applies to ECGC Low Risk category A2 when net funded exposure is $\ge$ 1% of total assets?* — **0.25%** (`N22-7`).

## 7. Homework (Bridges to B12 Opening)

*"Our ₹6 crore borrower just hit CRILC — before we drag them to court, how does RBI's early-warning SMA ladder work, and when can Hosapete branch seize their mortgaged factory without even stepping inside a courtroom?"*

## 8. Machine-Checked Mapping Table (B11)

```
lesson,step,fids,qids
B11,1,FB1-187 FB1-188 FB1-189 FB1-193,PPB-0638 PPB-0646 PPB-0647 PPB-0648 PPB-0649 PPB-2082
B11,2,FB1-190 FB1-191 FB1-192,PPB-0633 PPB-0634 PPB-0635 PPB-0636 PPB-0639 PPB-0640 PPB-0641 PPB-0642 PPB-0644 PPB-2063 PPB-2066 PPB-2067 PPB-2068 PPB-2069 PPB-2070 PPB-2072 PPB-2073 PPB-2074 PPB-2075 PPB-2076 PPB-2083
B11,3,N5-9 N22-3 N22-4 N22-6 N22-7,PPB-0637 PPB-0643 PPB-2064 PPB-2065 PPB-2071 PPB-2077 PPB-2079 PPB-2081 PPB-2084
B11,4,N22-5 N22-8,PPB-2078 PPB-2080 PPB-2085
B11,5,FB1-194 FB1-195 FB1-196,PPB-2088
B11,6,FB1-197 FB1-198 FB1-199 FB1-200 N5-10 N24-7 N24-8,PPB-0650 PPB-0651 PPB-0652 PPB-0653 PPB-2086 PPB-2087
```


# JAIIB PPB — Teaching Plan: Classes B12 to B13 & End Notes (Part 2 of 2)

Paper: JAIIB — Principles & Practices of Banking (PPB) · Module B: Functions of Banks (Resolution, DRT, SARFAESI, IBC, Lok Adalat & Limitation)  
Target Exam: May 2027 (rules as at 31 Dec 2026)  
Audience: Beginner bank officer with no commerce or IT background  
Paper Story: Keerthana's first year in a branch — Kadamba Bank, Hosapete branch (near the bus stand & market): Keerthana (23, new botany-grad officer), Thimmaiah (30 years at the counter, dry humour), Gowri (calm branch manager).

---

# Class B12 — Resolution, Restructuring, DRT and SARFAESI

**Syllabus:** B7.10, B7.11, B7.12, B8.1, B8.2 | **Facts:** 32 | **Questions:** 30

## 1. Goal & Opening

**Goal:** Trace stressed-asset handling from early SMA alerts, restructuring, ARCs, and wilful-defaulter tagging all the way to legal recovery via DRT and court-free enforcement under SARFAESI.

**Opening (Kadamba Bank, Hosapete branch — answering B11's homework):**  
Two borrowers walk into Hosapete branch on the same morning. First, an oil-mill owner whose ₹35 lakh mortgaged loan has been NPA for 100 days asks for a two-year EMI extension; second, a flood-hit dairy cooperative asks for calamity restructuring; and behind them sits a ₹28 lakh borrower who diverted loan money to buy a luxury car. Keerthana asks: *"Can we restructure both loans as Standard, or should we just lock the oil mill's gate tomorrow?"* Thimmaiah shakes his head: *"Lock a gate without a 60-day notice and you'll be sitting in DRT yourself."* Gowri opens the Recovery Register: *"Let's walk the recovery ladder in order — early alerts, restructuring, wilful tags, DRT, and SARFAESI."*

## 2. Teaching Steps (7 Connected Steps)

### Step 1 — Early Warning: SMA Ladder, CRILC, PCA & Resolution Plans

*Depth: Asked often (PPB-2089, PPB-0655, PPB-2090) — teach SMA buckets cleanly with the CC/OD trap.*

- **SMA (Special Mention Account) — the 90-day yellow-light zone before NPA:**  
  - **SMA-0:** Term loan overdue **1 to 30 days** (**CC/OD has NO SMA-0**!) (`FB1-201`).  
  - **SMA-1:** Overdue or continuously out-of-order **31 to 60 days** (`FB1-201`).  
  - **SMA-2:** Overdue or continuously out-of-order **61 to 90 days** (`FB1-202`).  
- **CRILC & Resolution Plans:** Monthly SMA reporting to **CRILC** for borrowers with aggregate exposure **$\ge$ ₹5 crore** (`FB1-203`). A **Resolution Plan (RP)** may involve regularisation, sale of exposures, change in ownership, or restructuring (`FB1-204`). For RPs involving restructuring or ownership change at **$\ge$ ₹100 crore** aggregate exposure, **Independent Credit Evaluation (ICE)** of residual debt is required (`FB1-205`).  
- **Two RBI guardrail cards:**  
  - **Revised PCA (Prompt Corrective Action, eff. 1 Jan 2022):** 3 monitored areas — **Capital (CRAR/CET1)**, **Asset Quality (NNPA)**, and **Leverage (Tier 1 Leverage Ratio)** (`N22-9`; old 2017 PCA had RoA profitability instead of Leverage; "provisioning threshold" is NOT a PCA parameter).  
  - **Legacy bank-to-bank NPA sale rule:** Minimum **2 years (24 months)** as NPA in seller's books (`N22-10`).  
- **Link to Step 2:** *What if the borrower asks to restructure the loan instead of selling it?*

### Step 2 — Restructuring: Normal vs Calamity & 2025 Project Finance Norms

*Depth: Asked moderately (PPB-0656, PPB-2091, PPB-2092) — contrast normal downgrade vs calamity shield.*

- **Normal vs Calamity (Chapter VI-A):** Normal restructuring triggers **immediate downgrade to NPA**. Under RBI's **calamity restructuring** (Chapter VI-A), Standard accounts retain Standard status (and accounts that slipped after the calamity may be upgraded to Standard) (`FB1-206`), carrying an **additional 5% specific provision** (reversible after **20% repayment** without default) (`FB1-207`).  
- **2025 Project Finance norms (eff. 1 Oct 2025):**  
  - **General provisions (Construction / Operational):** CRE **1.25% / 1.00%**; CRE-RH **1.00% / 0.75%**; all others **1.00% / 0.40%** (`FB1-208`).  
  - **Permitted DCCO deferment:** Up to **3 years** (infrastructure) and up to **2 years** (non-infra including CRE/CRE-RH) (`N22-11`).  
- **Legacy CDR trap (1 line):** Legacy **CDR Category 1** covered Standard and Substandard accounts, **but RBI withdrew CDR on 12 Feb 2018** (`N22-12`).  
- **Link to Step 3:** *What if the borrower is not hit by a flood, but deliberately siphoning money away?*

### Step 3 — Wilful Defaulters, Large Defaulters & CIC Membership

*Depth: Asked moderately (PPB-2093, PPB-2094) — teach the ₹25L vs ₹1Cr cut-off side by side.*

- **Two thresholds:** **Wilful Defaulter** = borrower/guarantor committing wilful default with outstanding **$\ge$ ₹25 lakh** (`FB1-209`); **Large Defaulter** = outstanding **$\ge$ ₹1 crore** where a suit is filed or account is Doubtful/Loss (`FB1-210`).  
- **Timeline & penalty:** Banks must complete wilful-default identification **within 6 months** of NPA classification (`FB1-211`). Existing Standard loans to companies whose director(s) appear **more than once** on the wilful defaulters list attract **5% Standard provisioning** plus accelerated NPA provisioning (`FB1-212`).  
- **CIC membership:** Under **Section 15 of CICRA 2005**, every Credit Institution (banks, FIs, NBFCs, HFCs, card companies, ARCs) must join at least one CIC (later expanded to all RBI-licensed CICs) (`N22-13`).  
- **Link to Step 4:** *Talks have failed — now the branch goes to court. Which tribunal handles bank loans of ₹20 lakh and above?*

### Step 4 — Debts Recovery Tribunal (DRT) & DRAT (RDB Act, 1993)

*Depth: Very high frequency (PPB-0658, PPB-0659, PPB-0660, PPB-0661, PPB-0662, PPB-1681–1687 — 45+ recalls!) — teach slowly as a 5-step courtroom journey.*

- **Establishment & Threshold:** The **Central Government** (not RBI or States) establishes DRTs by notification under **Sec 3(1) of RDB Act, 1993** (`N17-8`). Pecuniary jurisdiction threshold under **Sec 1(4)** is **₹20 lakh and above** (raised from ₹10 lakh in Sep 2018; below ₹20 lakh goes to Civil Court / Lok Adalat) (`FB1-216`).  
- **Presiding Officer tenure & age (2021 update trap!):** Under **Sec 5(i) of Tribunals Reforms Act, 2021**, tenure is **4 years** or **70 years of age**, whichever is earlier (`N5-12`, `N17-7`; old pre-2021 RDB Act was 5 years / 65 years).  
- **Procedure & Disposal:** Bank files Original Application (OA) → summons → written statement → DRT endeavours to dispose finally within **180 days** (`FB1-213`) → Presiding Officer issues Recovery Certificate.  
- **Recovery Officer (RO) powers:** Recovers dues via (1) **attachment & sale** of movable/immovable property, (2) **taking possession / appointing a receiver**, or (3) **arrest & detention** of the defendant (`FB1-215`).  
- **Appeal to DRAT:** Borrower must pre-deposit **50%** of debt determined by DRT, reducible to **not less than 25%** for recorded reasons (`FB1-214`; old pre-2016 deposit was 75%).  
- **Link to Step 5:** *DRT takes 180 days or more — can a secured creditor enforce its mortgage without going to court at all?*

### Step 5 — SARFAESI Act, 2002: Court-Free Enforcement & Timelines

*Depth: Very high frequency (PPB-0664, PPB-0666, PPB-1691, PPB-1692, PPB-1693 — 25+ recalls!) — teach the 60–45–30 day clock.*

- **Core power:** **SARFAESI Act, 2002** empowers secured creditors (banks, FIs, ARCs, notified NBFCs/HFCs) to enforce security interests on NPA accounts **without intervention of any court or tribunal** (`FB1-217`).  
- **The 60–45–30 day ladder (memory peg: "Notice 60, DRT 45, DRAT 30"):**  
  1. **Sec 13(2) demand notice:** Written notice giving the defaulting NPA borrower **60 days** to pay in full before taking **Sec 13(4)** measures (possession, management takeover, sale) (`FB1-218`).  
  2. **DRT challenge:** Any aggrieved person may apply to **DRT within 45 days** of Sec 13(4) measures (`FB1-219`).  
  3. **DRAT appeal:** Appeal against DRT's order lies to **DRAT within 30 days** of receipt (`FB1-220`).  
- **Link to Step 6:** *Can Keerthana slap a SARFAESI notice on every single loan in Hosapete branch?*

### Step 6 — SARFAESI Exclusions & CERSAI Registration

*Depth: Asked often (PPB-0663, PPB-0664, PPB-1691) — teach the 5 red-line exclusions.*

- **Where SARFAESI does NOT apply (Sec 31):** (1) **Agricultural land**, (2) **pledges** (e.g., gold loans), (3) **liens** under Indian Contract Act or Sale of Goods Act, (4) dues **$\le$ ₹1 lakh**, or (5) remaining dues **< 20% of principal and interest** (`FB1-221`).  
- **CERSAI:** **Section 20** of SARFAESI Act, 2002 requires registering security interests in the **Central Registry (CERSAI)** (`N5-13`; do not confuse with RoC charge registration under Companies Act s. 77).  
- **Link to Step 7:** *What if the bank prefers to sell the bad loan outright to a specialist turnaround company?*

### Step 7 — Asset Reconstruction Companies (ARCs) & Security Receipts

*Depth: Asked moderately (PPB-0655, PPB-1688, PPB-1689, PPB-1690) — teach NOF + SR rule.*

- **ARC capital:** An ARC registered with RBI must maintain a **minimum Net Owned Fund (NOF) of ₹300 crore** on an ongoing basis (`N5-11`; old minimum was ₹100 cr; glide path ₹200 cr by Mar 2024, ₹300 cr by 31 Mar 2026) plus **15% CAR** (`N5-11`).  
- **Security Receipts (SRs):** Under **SARFAESI s. 7(1)**, an ARC acquiring financial assets issues **Security Receipts (SRs)** to **Qualified Buyers (QIBs)** and specified investors — never by retail banks directly to the general public (`N14-11`).

## 3. Confusions (Look-Alikes Side by Side)

| Confusion Pair | One-Line Test That Separates Them |
| :---- | :---- |
| **Wilful Defaulter (₹25L) vs Large Defaulter (₹1Cr)** | Wilful Defaulter cut-off is **₹25 lakh** (6-month ID window); Large Defaulter cut-off is **₹1 crore** (suit-filed / Doubtful / Loss) (`FB1-209`, `FB1-210`). |
| **DRT PO Age/Tenure: Old (65y / 5y) vs Current (70y / 4y)** | Since the Tribunals Reforms Act, 2021, DRT Presiding Officer limit is **4 years or 70 years age** (not the superseded 5 yrs / 65 yrs) (`N5-12`, `N17-7`). |
| **SARFAESI 60 vs 45 vs 30 days** | **60 days** = Sec 13(2) demand notice; **45 days** = borrower's DRT application; **30 days** = DRAT appeal (`FB1-218`, `FB1-219`, `FB1-220`). |
| **DRT Threshold (₹20L) vs SARFAESI Floor (>₹1L)** | DRT takes claims **$\ge$ ₹20 lakh** (old ₹10L); SARFAESI applies when dues exceed **₹1 lakh** (and $\ge$ 20% of P+I) on eligible non-agri security (`FB1-216`, `FB1-221`). |
| **CERSAI (SARFAESI s. 20) vs RoC (Companies Act s. 77)** | CERSAI is established under **Section 20 of SARFAESI Act, 2002**, not the Companies Act (`N5-13`). |

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre: Resolution, DRT & SARFAESI (B12)**  
  - **SMA, PCA & RP**  
    - SMA-0 1-30d (no CC/OD)  
    - SMA-1 31-60d / SMA-2 61-90d  
    - CRILC ≥₹5 cr monthly  
    - RP ICE ≥₹100 cr  
    - PCA: Capital, Asset, Leverage  
  - **Restructuring & Wilful**  
    - Normal → immediate NPA  
    - Calamity keeps Std (+5%)  
    - DCCO 3y infra / 2y other  
    - CDR withdrawn Feb 2018  
    - Wilful ≥₹25L (6m ID)  
    - Large Defaulter ≥₹1Cr  
  - **DRT (RDB Act 1993)**  
    - Central Govt notifies  
    - Threshold ≥₹20 lakh  
    - PO: 4 yrs / 70 yrs  
    - Disposal endeavour 180d  
    - DRAT deposit 50% (min 25%)  
    - RO: attach, receiver, arrest  
  - **SARFAESI & ARCs**  
    - Court-free on NPA  
    - 60d notice / 45d DRT / 30d DRAT  
    - Excl: agri, pledge, ≤₹1L, <20%  
    - CERSAI under Sec 20  
    - ARC NOF ₹300 cr (15% CAR)  
    - SRs to Qualified Buyers

## 5. Sums

*No standalone numerical calculation is tested in B12; all quantitative questions test exact day/rupee/percentage thresholds (DRT ₹20L, DRAT 50%/25% deposit, SARFAESI 60/45/30 days & >₹1L/20%, ARC ₹300 cr NOF, Wilful ₹25L).*  
*(Quick check formula for DRAT pre-deposit: On a ₹40 lakh DRT-determined debt, normal 50% pre-deposit = `40 × 50 % = ₹20 lakh`; minimum reduced 25% pre-deposit = `40 × 25 % = ₹10 lakh`.)*

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

**5-Mark Case — Kaveri Grameena Bank, Mysuru Branch (Fresh bank, town & people):**  
Recovery Officer Prakash examines five NPA files on 10 January 2027:  
(A) **Mysuru Silk Looms** owes ₹24 lakh secured by a mortgaged factory shed (NPA for 100 days).  
(B) **Raju**, a farmer, owes ₹14 lakh secured by agricultural land.  
(C) **Nandini Jewels** owes ₹8 lakh secured by pledged gold ornaments.  
(D) **Cauvery Builders** owes ₹60 lakh; DRT determined the debt at ₹60 lakh, and the borrower wants to appeal to DRAT.  
(E) **Deccan Cold Storage** (₹32 lakh NPA, wilful diversion proved) has not yet been tagged wilful defaulter after 4 months of NPA.

2. *Can Prakash issue a SARFAESI Sec 13(2) notice to Mysuru Silk Looms, and how many days' notice must he give?* — **Yes** (dues > ₹1L, non-agri mortgage); **60 days** written demand notice (`FB1-217`, `FB1-218`).  
3. *Can Prakash use SARFAESI against Raju's agricultural land or Nandini Jewels' pledged gold?* — **No for both**; SARFAESI Sec 31 excludes agricultural land and pledges (`FB1-221`).  
4. *Where should Prakash file a legal recovery suit for Raju's ₹14 lakh loan — DRT or Civil Court?* — **Civil Court** (or Lok Adalat); DRT pecuniary jurisdiction starts at **₹20 lakh and above** (`FB1-216`).  
5. *How much must Cauvery Builders normally deposit to appeal to DRAT, and what is the minimum DRAT can reduce it to?* — Normally **50% = ₹30 lakh**; reducible for recorded reasons to not less than **25% = ₹15 lakh** (`FB1-214`).  
6. *Within what time from NPA classification must Prakash complete wilful-default identification for Deccan Cold Storage?* — Within **6 months** of NPA classification (threshold $\ge$ ₹25 lakh met at ₹32 lakh) (`FB1-209`, `FB1-211`).

**5 Past-Exam Style Questions (covering points untouched by the case):**

1. *What are the tenure and maximum age limit of a DRT Presiding Officer under the Tribunals Reforms Act, 2021?* — **4 years** or **70 years of age**, whichever is earlier (old pre-2021: 5 yrs / 65 yrs) (`N5-12`, `N17-7`).  
2. *Under which section of which Act is CERSAI established for registering security interests?* — **Section 20 of the SARFAESI Act, 2002** (`N5-13`).  
3. *What is the ongoing minimum Net Owned Fund (NOF) required for an Asset Reconstruction Company (ARC), and to whom does it issue Security Receipts?* — **₹300 crore** NOF (`N5-11`); Security Receipts issued to **Qualified Buyers (QIBs)** under Sec 7(1) (`N14-11`).  
4. *Which three parameters are monitored under RBI's revised Prompt Corrective Action (PCA) framework (eff. 1 Jan 2022)?* — **Capital (CRAR/CET1)**, **Asset Quality (NNPA)**, and **Leverage (Tier 1 Leverage Ratio)** (not RoA or provisioning threshold) (`N22-9`).  
5. *Under RBI's Project Finance Directions, 2025, what is the maximum permitted DCCO deferment for infrastructure vs non-infrastructure projects?* — Up to **3 years** (infrastructure) and up to **2 years** (non-infrastructure including CRE/CRE-RH) (`N22-11`).

## 7. Homework (Bridges to B13 Opening)

*"What if a corporate borrower defaults on ₹2 crore and enters insolvency, or a ₹15 lakh borrower wants an out-of-court settlement with no appeal — and how many years does Hosapete branch have before its loan papers expire in court?"*

## 8. Machine-Checked Mapping Table (B12)

```
lesson,step,fids,qids
B12,1,FB1-201 FB1-202 FB1-203 FB1-204 FB1-205 N22-9 N22-10,PPB-2089 PPB-2090
B12,2,FB1-206 FB1-207 FB1-208 N22-11 N22-12,PPB-0656 PPB-2091 PPB-2092
B12,3,FB1-209 FB1-210 FB1-211 FB1-212 N22-13,PPB-2093 PPB-2094
B12,4,FB1-213 FB1-214 FB1-215 FB1-216 N5-12 N17-7 N17-8,PPB-0657 PPB-0658 PPB-0659 PPB-0660 PPB-0661 PPB-0662 PPB-1681 PPB-1682 PPB-1683 PPB-1684 PPB-1685 PPB-1686 PPB-1687
B12,5,FB1-217 FB1-218 FB1-219 FB1-220,PPB-0664 PPB-0666 PPB-1692 PPB-1693
B12,6,FB1-221 N5-13,PPB-0663 PPB-1691
B12,7,N5-11 N14-11,PPB-0655 PPB-1688 PPB-1689 PPB-1690
```

---

# Class B13 — Insolvency Code (IBC), Lok Adalat and Limitation

**Syllabus:** B8.3, B8.4, B8.5 | **Facts:** 21 | **Questions:** 18

## 1. Goal & Opening

**Goal:** Master IBC 2016 timelines, authorities, and 2026 Amendment updates, settle small NPAs through Lok Adalats, and protect every loan document from becoming time-barred under the Limitation Act, 1963.

**Opening (Kadamba Bank, Hosapete branch — answering B12's homework):**  
Three files sit on Gowri's desk to close Module B: (1) a steel-rolling company owes Kadamba Bank ₹1.4 crore and has stopped operations; (2) a small tailor owes ₹12 lakh and wants a quick compromise at Saturday's Lok Adalat; and (3) Keerthana discovers a 3-year-2-month-old promissory note with no written acknowledgment. Keerthana asks: *"Ma'am, if the tailor's borrower doesn't mention the date in court, can we still sue on the old promissory note? And if the Lok Adalat passes an award, can the tailor appeal it?"* Thimmaiah taps the calendar on the wall: *"The court checks the calendar even if the borrower sleeps through it."* Gowri smiles: *"Let's finish our recovery toolkit: IBC for big insolvencies, Lok Adalat for fast settlements, and Limitation so our papers never die."*

## 2. Teaching Steps (6 Connected Steps)

### Step 1 — IBC 2016: Threshold, Adjudicating Authorities & Moratorium

*Depth: Asked often (PPB-0669, PPB-0671, PPB-1695, PPB-1698) — teach NCLT vs DRT split clearly.*

- **Default threshold:** Under **Sec 4 of IBC 2016**, minimum corporate default threshold is **₹1 crore** (notified March 2020; old/statutory floor in text was ₹1 lakh) (`FB1-222`).  
- **Two Adjudicating Authorities (never swap them!):**  
  - **NCLT (National Company Law Tribunal):** Corporate persons (companies & LLPs) (`FB1-224`, `N5-15`).  
  - **DRT (Debt Recovery Tribunal):** Individuals and partnership firms (other than LLPs) (`N5-15`).  
- **Moratorium (the instant freeze):** On insolvency commencement date, NCLT declares a **Moratorium** halting all suits, asset transfers, and **SARFAESI** enforcement (`FB1-224`).  
- **Link to Step 2:** *Once the moratorium freezes the company, who runs it, how long does resolution take, and what changed in 2026?*

### Step 2 — CIRP Timelines, CoC Voting, Appeals & 2026 IBC Amendment

*Depth: Asked often (PPB-0667, PPB-0668, PPB-1699, PPB-1700) — highlight the May 2026 Amendment clearly.*

- **CIRP clock:** Must be completed within **180 days** from insolvency commencement date, extendable once by up to **90 days** (270 days), with an overall outer cap of **330 days** including litigation (`FB1-223`).  
- **RP & CoC voting:** A **Resolution Professional (RP)** conducts the process; key **Committee of Creditors (CoC)** decisions (approving a resolution plan, replacing RP) require **66% voting share** (`FB1-225`; old pre-2018 threshold was 75%).  
- **IBC (Amendment) Act, 2026 (Act 6 of 2026):** Introduced the **Creditor-Initiated Insolvency Resolution Process (CIIRP)** alongside CIRP, reduced specified CoC voting thresholds from **66% to 51%** (`FB1-226`), and **omitted Chapter IV Fast-Track CIRP (Sec 56)** w.e.f. **26 May 2026** (`N14-13`; old pre-May 2026 Fast-Track CIRP was 90 days + 45-day extension).  
- **Restricted appeal ground:** An appeal against an order approving a resolution plan (Sec 61(3)) lies only on five statutory grounds, including **material irregularity** in exercise of powers by the Resolution Professional (`N5-14`).  
- **Link to Step 3:** *What about MSMEs and small individual borrowers under IBC?*

### Step 3 — MSME PPIRP & Individual Fresh Start Timelines

*Depth: Asked moderately (PPB-0670, PPB-1694, PPB-1696) — teach as three crisp numbers: 120, 14, 180.*

- **PPIRP (Pre-Packaged Insolvency Resolution Process for MSMEs):** Must be completed within **120 days** from commencement under Sec 54D(1) (CoC-approved plan submitted within 90 days) (`N14-12`).  
- **Fresh Start Process (eligible individuals):** Adjudicating Authority (DRT) admits or rejects the application within **14 days** of the RP's report (`N5-16`; same 14-day window applies to CIRP admission). Once admitted, the **Fresh Start moratorium** lasts **180 days** from admission date (`N14-14`).  
- **Link to Step 4:** *For a ₹12 lakh tailor loan, IBC is overkill — how can the branch settle cheaply in one Saturday with zero appeals?*

### Step 4 — Lok Adalat & Permanent Lok Adalat (LSAA, 1987)

*Depth: Asked often (PPB-0672, PPB-1701, PPB-1702, PPB-1703) — teach ceiling + no-appeal rule.*

- **Organisers & scope:** State, District, and Taluk Legal Services Authorities (and SC/HC Committees) organise **Lok Adalats** for amicable settlement of both court-pending and pre-litigation disputes (`FB1-227`). **No jurisdiction** over non-compoundable offences (`N14-15`).  
- **Bank recovery ceiling:** **₹20 lakh** for bank recovery cases referred to Civil Court Lok Adalats under RBI Circular dated 3 Aug 2004 (enhanced from ₹5 lakh) (`N14-15`, `N17-9`).  
- **Finality:** Every Lok Adalat award is deemed a **decree of a civil court** and is **final and binding with NO appeal to any court** (`FB1-228`).  
- **Permanent Lok Adalat:** Established by Central/State Authorities for **public utility service** disputes (`FB1-229`; contrast its ₹1 crore ceiling with regular Lok Adalat's ₹20 lakh bank ceiling, `N17-9`).  
- **Link to Step 5:** *No forum — DRT, Civil Court, or IBC — can help if our loan documents expire. How does the Limitation clock work?*

### Step 5 — Limitation Act, 1963: Mandatory Dismissal & Key Periods

*Depth: Asked often (PPB-0673, PPB-1704, PPB-1705) — teach the 3–12–30 year ladder + 90/30 appeal rule.*

- **Mandatory dismissal:** Every suit, appeal, or application filed after expiry of limitation **must be dismissed by the court even if the borrower does not plead limitation as a defence** (`FB1-230`).  
- **Key loan & appeal periods (memory peg: "3 for note, 12 to sell, 30 to foreclose; 90 High, 30 other"):**  
  - **Ordinary loans / Demand Promissory Notes (DPNs):** **3 years** (`FB1-233`).  
  - **Enforce payment charged on immovable property (mortgage sale):** **12 years** (`FB1-233`).  
  - **Foreclosure by a mortgagee:** **30 years** (`FB1-233`).  
  - **Civil appeal under CPC (Art. 116):** **90 days** to a **High Court**, and **30 days** to **any other court** (`N14-16`).  
  - *(Cross-module comparison card for PPB-1704: Consumer Protection Act complaint = 2 years; RB-IOS 2026 = 90 days after RE reply/30-day wait [old RB-IOS 2021: 1 year].)*  
- **Link to Step 6:** *How can Keerthana reset the 3-year clock before it runs out?*

### Step 6 — Extending Limitation: Acknowledgment (AOD) & Part Payment

*Depth: Asked often (PPB-0673) — teach the "BEFORE expiry" golden rule.*

- **Written Acknowledgment (Sec 18):** A **signed written acknowledgment of liability** obtained **before expiry** of the prescribed period starts a **fresh limitation period** from the date of signing (`FB1-231`; an acknowledgment signed *after* expiry is void under Sec 18!).  
- **Part Payment (Sec 19):** A **part payment** of debt or interest made **before expiry** by the liable person (with written acknowledgment of payment) also starts a **fresh limitation period** (`FB1-232`).

## 3. Confusions (Look-Alikes Side by Side)

| Confusion Pair | One-Line Test That Separates Them |
| :---- | :---- |
| **IBC Adjudicating Authority: NCLT vs DRT** | **NCLT** handles companies & LLPs; **DRT** handles individuals & partnership firms (`FB1-224`, `N5-15`). |
| **IBC Clocks: CIRP (180+90/330d) vs PPIRP (120d) vs Fast-Track (Omitted)** | CIRP = **180 + 90 / 330d**; MSME PPIRP = **120d**; Fresh Start moratorium = **180d** (14d admission); Fast-Track CIRP (90d) was **omitted on 26 May 2026** (`FB1-223`, `N14-12`, `N14-13`, `N14-14`). |
| **Lok Adalat Award vs Civil Court Decree** | A Lok Adalat award is deemed a civil court decree, **but carries NO appeal to any court** (`FB1-228`). |
| **Mortgage Sale (12 yrs) vs Foreclosure (30 yrs) vs Ordinary Loan (3 yrs)** | Ordinary loan/DPN = **3 yrs**; mortgage sale = **12 yrs**; mortgagee foreclosure = **30 yrs** (`FB1-233`). |
| **CPC Appeal: High Court (90d) vs Other Court (30d)** | Higher court gets the longer clock: **90 days** to High Court, **30 days** to any other lower appellate court (`N14-16`). |

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre: IBC, Lok Adalat & Limitation (B13)**  
  - **IBC Core & 2026**  
    - Default ≥₹1 crore  
    - NCLT corp / DRT indiv  
    - Moratorium freezes SARFAESI  
    - CIRP 180+90 (max 330d)  
    - CoC 66% (51% in 2026)  
    - CIIRP added May 2026  
    - Fast-Track omitted 2026  
  - **PPIRP, Fresh Start & Appeals**  
    - MSME PPIRP 120 days  
    - Admission within 14 days  
    - Fresh Start moratorium 180d  
    - Appeal: RP material irregularity  
  - **Lok Adalat (LSAA 1987)**  
    - Bank recovery ≤₹20 lakh  
    - Final decree, no appeal  
    - No non-compoundable offences  
    - Permanent: public utilities  
  - **Limitation Act, 1963**  
    - Dismiss even if unpleaded  
    - Loan 3y / Sale 12y / Foreclose 30y  
    - Appeal 90d HC / 30d other  
    - Signed AOD before expiry  
    - Part payment before expiry

## 5. Sums

*No numerical calculations are tested in B13; all quantitative items are statutory timelines and rupee ceilings (IBC ₹1 cr, 180/90/330d, 120d PPIRP, 14d admission, 180d Fresh Start; Lok Adalat ₹20L; Limitation 3/12/30 yrs, 90/30 days).*

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

**5-Mark Case — Sahyadri Cooperative Bank, Hubballi Branch (Fresh bank, town & people):**  
Legal Officer Meenakshi reviews five files on 1 June 2027:  
(A) **Dharwad Textiles Pvt Ltd** defaulted on ₹1.2 crore; NCLT admitted CIRP today, while the branch had a SARFAESI auction scheduled next week.  
(B) **Vinayak & Sons** (a partnership firm, not an LLP) defaulted on ₹90 lakh and faces individual/firm insolvency proceedings.  
(C) **Basavaraj** settled his ₹16 lakh NPA at the District Lok Adalat last month, but now wants to file an appeal in the High Court.  
(D) **Kulkarni Traders** signed a Demand Promissory Note on 1 March 2024; no acknowledgment or part payment was taken, and the branch wants to sue on 1 June 2027.  
(E) **Gadag Estates** has a registered mortgage loan whose 12-year enforcement window is still running.

1. *Can Hubballi branch proceed with next week's SARFAESI auction against Dharwad Textiles Pvt Ltd?* — **No**; NCLT's **Moratorium** on insolvency commencement prohibits SARFAESI enforcement (`FB1-224`).  
2. *Which Adjudicating Authority handles insolvency for the partnership firm Vinayak & Sons?* — **Debt Recovery Tribunal (DRT)** (NCLT is only for corporates & LLPs) (`N5-15`).  
3. *Can Basavaraj appeal the District Lok Adalat award in the High Court?* — **No**; every Lok Adalat award is deemed a civil court decree and is **final and binding with no appeal** (`FB1-228`).  
4. *If Kulkarni Traders does not mention limitation in court, will Hubballi branch win its suit on the 1 March 2024 DPN?* — **No**; the 3-year period expired on 1 March 2027, and the court **must dismiss** a time-barred suit even if limitation is not pleaded (`FB1-230`, `FB1-233`).  
5. *Compare the limitation period for mortgage sale vs foreclosure on Gadag Estates' mortgage.* — **12 years** to enforce payment charged on immovable property (mortgage sale); **30 years** for foreclosure by the mortgagee (`FB1-233`).

**5 Past-Exam Style Questions (covering points untouched by the case):**

1. *What did the Insolvency and Bankruptcy Code (Amendment) Act, 2026 (Act 6 of 2026) introduce and omit?* — Introduced **Creditor-Initiated Insolvency Resolution Process (CIIRP)** and cut specified CoC voting thresholds from **66% to 51%** (`FB1-226`); **omitted Chapter IV Fast-Track CIRP (Sec 56)** w.e.f. 26 May 2026 (`N14-13`).  
2. *Within how many days must an MSME Pre-Packaged Insolvency Resolution Process (PPIRP) be completed?* — **120 days** from commencement date (CoC-approved plan submitted within 90 days) (`N14-12`).  
3. *What are the admission decision window and moratorium period for the Fresh Start Process under IBC?* — **14 days** to admit/reject from RP's report (`N5-16`); **180 days** moratorium from admission date (`N14-14`).  
4. *Under Article 116 of the Limitation Act, 1963, what is the limitation period for a civil appeal to a High Court vs any other court?* — **90 days** to a High Court; **30 days** to any other court (`N14-16`).  
5. *If a borrower signs a written acknowledgment of liability two months AFTER the 3-year limitation period expired, does it restart limitation under Section 18?* — **No**; a written acknowledgment or part payment restarts limitation **only if made before expiry** (`FB1-231`, `FB1-232`).

## 7. Homework (Closes Module B & Bridges to Module C)

*"Module B ends with Keerthana locking up the Recovery Register — tomorrow she steps into Kadamba Bank's machine room: why did banks replace thick cloth-bound ledgers with Core Banking computers, and what breaks when the network goes down?"*

## 8. Machine-Checked Mapping Table (B13)

```
lesson,step,fids,qids
B13,1,FB1-222 FB1-224 N5-15,PPB-0669 PPB-0671 PPB-1695 PPB-1698
B13,2,FB1-223 FB1-225 FB1-226 N5-14 N14-13,PPB-0667 PPB-0668 PPB-1699 PPB-1700
B13,3,N5-16 N14-12 N14-14,PPB-0670 PPB-1694 PPB-1696
B13,4,FB1-227 FB1-228 FB1-229 N14-15 N17-9,PPB-0672 PPB-1701 PPB-1702 PPB-1703
B13,5,FB1-230 FB1-233 N14-16,PPB-0673 PPB-1704 PPB-1705
B13,6,FB1-231 FB1-232,
```

---

# End Notes (Sequencing & Balance Review: B10–B13)

1. **Forward-dependency (B10 & B11 need facts currently sitting in B12):**  
   - `FB1-201` and `FB1-202` (SMA-0/1/2) sit in `B12_facts.csv`, yet B10 has three direct SMA questions (`PPB-0630`, `PPB-2055`, `PPB-2058`, marked `MOVE` to B12 in B10's CSV) plus `PPB-0614`/`PPB-0619`. Moving `FB1-201` and `FB1-202` into B10 (right before Day 91 NPA) would remove that forward dependency cleanly.  
   - Similarly, `FB1-203` (CRILC ₹5 crore threshold) sits in `B12_facts.csv` while B11 holds six CRILC questions (`PPB-0650`–`PPB-0653`, `PPB-2086`–`PPB-2087`, covered in B11 via `N5-10`, `N24-7`, `N24-8`); `FB1-203` could optionally move to B11, and `PPB-1704` in B13 cross-references CPA/RB-IOS timelines from Module A (`FA4-146`, `FA4-83`, `FA4-84`).  
2. **Class load balance (Too full / Too thin?):**  
   - **B10 (26 facts, 34 Qs)** and **B13 (21 facts, 18 Qs)** are well-paced single classes.  
   - **B11 (24 facts, 46 Qs)** is heavy on numericals (many repeated D1/D2/ECGC/CGTMSE drills) and **B12 (32 facts, 30 Qs)** is the densest class conceptually (SMA + Restructuring + Wilful + DRT + SARFAESI + ARCs); both stay manageable if Step 1–3 of B12 stay crisp so DRT and SARFAESI keep the slow teaching time.