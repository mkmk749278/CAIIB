# BRBL_PLAN_C12 r1 (Part 2 of 2: Classes C30 & C31)

*(Part 1 covering C28 & C29 is in `from_gemini_BRBL_PLAN_C12_r1_part1.md`. All 8 CSV counts and last IDs were verified in Part 1 and match 100%.)*

---

# Class C30: Tax at the bank's counter

*(Syllabus: C21.1)*

## 1. Goal & Opening

- **Goal**: Apply the **Income-tax Act, 2025** (effective 1 April 2026) at a bank branch — computing personal tax under New vs Old regimes (including senior-citizen pensioner sums and marginal relief), checking TDS/TAN/advance-tax duties, applying bank-specific deductions, and handling IT attachment notices and tax appeals.
- **Opening**: At the Raichur branch of Kumaradhara Bank, retired mill supervisor Govindappa (aged 63) slides his passbook across the counter to Imran: "My annual pension is ₹12 lakh — do I pay zero tax, or do I owe over ₹1.6 lakh, and can I skip filing a return?" Just then, Savitri walks over with an Income Tax attachment notice on Krishna Rice Mills' account and a Form 121 declaration from Rukmini. "Welcome to tax day at the branch, Imran. From 1 April 2026, the Income-tax Act, 2025 governs every single one of these."

## 2. Steps (7 steps)

1. **The New Statute, Tax Year, Global Income & Five Heads** (`C21.1f32`, `C21.1f7`, `C21.1f33`, `C21.1f11`, `C21.1f27`)

   - *Link*: Before calculating a single rupee, Imran must anchor the governing law, the tax year, who gets taxed globally, and which head each income falls under.
   - *Depth*: **Asked often (5+ recalls)** — teach cleanly with the 2026 statute alert:
     - **Governing law**: **Income-tax Act, 2025** (effective **1 April 2026**, Tax Year 2026–27) replaced the 1961 Act as the substantive statute (FY 2025–26 and earlier continue under the 1961 Act via `s. 536` savings); **annual Finance Acts** prescribe and amend slab rates and TDS thresholds each year.
     - **Tax Year (`s. 3`)**: Replaces "previous year" — a 12-month financial year starting **1 April**, EXCEPT for a newly set-up business/profession or new income source, where it runs from setup date to 31 March (**less than 12 months**).
     - **Scope of Total Income (`s. 5`)**: A **Resident and Ordinarily Resident (ROR)** is taxed on **worldwide/global income** (India + outside India); a **Non-Resident (NR)** is taxed **only on India-sourced income**.
     - **Five Heads of Income (`s. 13`, old `s. 14`)**: (1) Salaries, (2) Income from house property, (3) Profits and gains of business or profession (PGBP), (4) Capital gains, (5) Income from other sources (residual head).



2. **New vs Old Tax Regime — Slabs, Standard Deduction, Rebate & Cess (TY 2026–27)** (`C21.1f12`, `C21.1f13`, `C21.1f35`, `C21.1f14`, `C21.1f15`, `C21.1f16`)

   - *Link*: Govindappa asks why two colleagues with the same ₹12 lakh pension got completely different tax bills.
   - *Depth*: **Asked VERY often (10+ recalls across 2025–2026)** — teach slowly with a side-by-side table:
     - **Default New Tax Regime (`s. 202(1)`, old `s. 115BAC`) — Uniform for ALL ages** (NO higher senior/super-senior slab):
       - `0–₹4L`: Nil | `₹4L–8L`: 5% | `₹8L–12L`: 10% | `₹12L–16L`: 15% | `₹16L–20L`: 20% | `₹20L–24L`: 25% | `>₹24L`: 30%.
       - Surcharge capped at **25%** (vs 37% Old); most Ch. VIII (old Ch. VI-A) deductions & HRA/LTA disallowed.
       - **Standard Deduction (`s. 19(1)` Table Sl. 2(a))**: **₹75,000** on salary/pension (family pension under Other Sources: 1/3rd or **₹25,000**).
       - **Rebate (`s. 156(2)`, resident individuals only)**: up to **₹60,000** if taxable normal income `<= ₹12,00,000` (zero tax up to **₹12,00,000** taxable / **₹12,75,000** gross salary or pension), plus **marginal relief (`s. 156(2)(b)`)** up to ~₹12,70,588 taxable (~₹13,45,588 gross). Rebate does NOT apply to NRIs, HUFs, firms, or special-rate capital gains.
     - **Optional Old Tax Regime**:
       - Basic exemption: **₹2.5L** (<60 or **any Non-Resident**, even senior NR!), **₹3L** (resident senior 60–79), **₹5L** (resident super senior 80+). Slabs: 5% (to ₹5L), 20% (₹5L–10L), 30% (>₹10L). Quick cumulative tax at ₹10L: `<60 = ₹1,12,500`, `60–79 = ₹1,10,000`, `80+ = ₹1,00,000`.
       - **Standard Deduction**: **₹50,000** (family pension: 1/3rd or ₹15,000). **Rebate**: up to **₹12,500** if taxable `<= ₹5L`. Allows 80C (₹1.5L), 80D, 80TTB (₹50k senior bank/PO interest), HRA.
       - **Opting out (`Form 10-IEA`)**: Taxpayers with **PGBP** income must file **Form 10-IEA** before ITR due date (may re-enter New Regime only once); salaried/pensioners without PGBP choose directly in the ITR each year.
     - **Health & Education Cess**: **4%** on `(tax after rebate + surcharge)` in BOTH regimes (if tax after rebate is ₹0, cess is ₹0).



3. **Pensioner Calculations & the 75+ ITR Exemption Trap** (`C21.1f17`, `C21.1f18`, `C21.1f19`, `C21.1f20`)

   - *Link*: Now Imran solves Govindappa's exact pension numbers — and answers his ITR-exemption question.
   - *Depth*: **Asked VERY often (7 recalls in 2026-06 alone!)** — walk through all 3 worked sums slowly:
     - **ITR Exemption (`s. 393(1)` Table Sl. 8(iii), `s. 263(8)(b)`, `s. 402(39)`, old `s. 194P`)**: Applies **ONLY** to a **Specified Senior Citizen aged 75 years or older** whose total income is ONLY pension + interest in the same specified bank and who submits annual **Form No. 125** (old Form 12BBA). A 62- or 63-year-old is **NEVER exempt** — ITR is mandatory if gross income exceeds ₹4L (New) / ₹3L (Old), even if net tax after rebate is ₹0.
     - **Three benchmark sums (see Section 6 for double-checked arithmetic)**:
       - ₹12,00,000 gross pension (age 62/63): **New = ₹0**; **Old (no Ch. VI-A) = ₹1,61,200** (or **₹1,76,800** if ₹12L is already *taxable*).
       - ₹12,90,000 gross pension (age 63, marginal relief): **New = ₹15,600** (NOT ₹64,740!); **Old = ₹1,89,280**.
       - ₹14,00,000 gross pension (age 62, no marginal relief): **New = ₹81,900**; **Old = ₹2,23,600** (no Ch. VI-A) or **₹1,61,200** (with ₹2L deductions).



4. **Employee Perquisites & Keyman Insurance** (`C21.1f30`, `C21.1f37`, `C21.1f36`, `C21.1f39`)

   - *Link*: Before leaving the desk, Shivappa asks about two items for Krishna Rice Mills — staff lunch vouchers and a Keyman policy on his chief engineer.
   - *Depth*: **Asked twice (2025-06 & 2026-06)** — teach as two crisp cards:
     - **Tax-free perquisites (`s. 17(2)`)**: Medical treatment in employer-maintained hospitals, specified health insurance premiums, foreign medical treatment/stay within RBI limits; **free food & non-alcoholic drinks** during working hours at workplace or via non-transferable meal vouchers up to **₹200/meal** from 1 April 2026 (IT Rules, 2026 rule 15; **old limit ₹50/meal** till 31 Mar 2026); tea & snacks in working hours are tax-free. *Trap*: Employer contribution to RPF/NPS/superannuation **> ₹7.5 lakh/yr** is taxable (`s. 17(1)(h)`).
     - **Keyman Insurance Policy (`s. 66(8)` & Sch. II Sl. 2(c)(ii), old Expl. 1 to `s. 10(10D)`)**: Taken by the **business/employer** on the life of a key employee/director to protect business profitability. The **employer** is policyholder, pays the premium, is **nominee**, and receives the death benefit/proceeds. **Proceeds are NOT tax-exempt** (excluded from life-insurance exemption).



5. **TDS, TAN, Forms 121/134/135, Advance Tax & Self-Assessment Tax** (`C21.1f24`, `C21.1f21`, `C21.1f31`, `C21.1f22`, `C21.1f25`, `C21.1f26`, `C21.1f28`, `C21.1f29`)

   - *Link*: Now Savitri checks the branch's own deduction and remittance rules — interest TDS, cash-withdrawal TDS, TAN, and advance tax.
   - *Depth*: **Asked VERY often (10 recalls!)** — teach slowly:
     - **TDS (`Ch. XIX-B`, `s. 393`)**: Payer deducts tax at payment or credit (whichever is earlier) and remits to Govt.
     - **Bank/Co-op Bank/Post Office Interest TDS (`s. 393(1)` Table Sl. 5(ii)–(iii), old `s. 194A`)**: **10%** (**20%** if no PAN) when aggregate interest **per bank** (not per branch under CBS) exceeds **₹1,00,000** for resident senior citizens (60+) or **₹50,000** for others (other payers: ₹10,000). *Trap*: Old ₹50k/₹40k limits are outdated!
     - **Nil-tax declaration (`Form 121`)**: Replaces old **Form 15G (<60)** and **Form 15H (60+)** from 1 April 2026. Submitted on **28 May** -> applies to the **current tax/financial year** starting 1 April (NOT prior year).
     - **Cash Withdrawal TDS (`s. 393(3)` Table Sl. 5, old `s. 194N`)**: **2%** above **₹1 crore** in a tax year (**above ₹3 crore** for a **co-operative society**). *Trap*: The old `s. 194N` non-filer row (2% >₹20L / 5% >₹1Cr) is **gone** in the 2025 Act table.
     - **TAN (`s. 397`, old `s. 203A`)**: **Tax Deduction and Collection Account Number** — unique **10-character alphanumeric** ID for deductors (penalty **₹10,000** for failure; PAN-based exceptions for individual/HUF rent, property purchase, contractor/VDA). Application: **Form 134 (Govt)** / **Form 135 (non-Govt)** from 1 April 2026 (replacing old **Form 49B**).
     - **Advance Tax (`s. 404`, old `s. 208/211`)**: Payable if estimated tax **>= ₹10,000**. **Cumulative** instalments: **15%** by 15 Jun, **45%** by 15 Sep, **75%** by 15 Dec, **100%** by 15 Mar (presumptive `s. 58`/old 44AD: 100% by 15 Mar). Resident **senior citizens (60+) with NO PGBP** are **exempt** (`s. 403`).
     - **Self-Assessment Tax (`s. 266`, old `s. 140A`)**: Balance tax (+ interest/fees) paid by assessee **before filing ITR** after reducing advance tax, TDS/TCS, and reliefs.



6. **Bank-Specific Income-Tax Provisions (ss. 31, 56, 63, 185)** (`C21.1f1`, `C21.1f2`, `C21.1f3`, `C21.1f4`)

   - *Link*: Beyond customer counters, Kumaradhara Bank's own balance sheet and commercial borrowers face four high-yield rules.
   - *Depth*: **Tested under general IT Act questions (`C21.1-1`)** — teach as a tight 4-row table:
     - **Bad & Doubtful Debts Provision (`s. 31`, old `s. 36(1)(viia)`)**: Indian scheduled/non-scheduled/co-op banks deduct up to **8.5% of total income + 10% of aggregate average rural advances**; foreign banks, PFIs, SFCs, SIICs, and NBFCs get up to **5% of total income**.
     - **NPA Interest (`s. 56`, old `s. 43D`)**: Interest on bad/doubtful debts of specified financial institutions is taxed when **credited to P&L or actually received**, whichever is **earlier**.
     - **Tax Audit (`s. 63`, old `s. 44AB`)**: Business turnover **> ₹1 crore** (**> ₹10 crore** if cash receipts & cash payments are each **<= 5%**); profession receipts **> ₹50 lakh**. Specified date = **1 month before ITR due date** (`s. 263(1)`).
     - **Cash Loan/Deposit Bar (`s. 185`, old `s. 269SS`)**: Accepting cash loans/deposits of **₹20,000 or more** is barred (banks, co-op banks, Govt exempt; **₹2,00,000** limit for PACS/PCARDB with members). Non-account-payee cheque/draft also triggers the bar.



7. **IT Attachment Notice (`s. 226(3)`) & Appellate Hierarchy** (`C21.1f34`, `C21.1f38`, `C21.1f40`, `C21.1f23`)

   - *Link*: Savitri now holds up the Income Tax attachment notice on Krishna Rice Mills — and Fathima outlines where a disputed tax penalty can be appealed.
   - *Depth*: **Asked twice (high trap density)** — teach slowly:
     - **IT Attachment Notice (old `s. 226(3)` IT Act 1961; continued under IT Act 2025)**:
       - Attaches money **currently due AND money that may become due later (future deposits)** — unlike a civil court garnishee order, which attaches only existing debt.
       - **Priority**: In banking exam practice, treated as taking **priority over a civil court garnishee order** or unexercised banker's right of set-off (statutory/Govt debt precedence).
       - **Joint accounts (`s. 226(3)(ii)–(iii)`)**: Applies to joint accounts; shares of joint holders are **presumed equal** until contrary is proved; copy must be forwarded to **all joint holders** at last known addresses.
       - **Non-compliance**: Bank is deemed an **assessee in default**.
     - **Appellate Hierarchy**: `Assessing Officer` -> `CIT(A) / JCIT(A)` (1st appeal) -> `ITAT` (2nd appeal — **final fact-finding authority** on facts & law) -> `High Court` (**ONLY on a substantial question of law**, `s. 365(1)` IT Act 2025 / old `s. 260A`) -> `Supreme Court`. **CBDT** is purely administrative (issues circulars, does NOT hear appeals); **DRAT** has **NO** income-tax jurisdiction.

## 3. Depth Summary

- **Slow + High-Yield**: Steps 2, 3, 5, 7 (New vs Old slabs/rebate, pensioner sums + 75+ ITR rule, TDS/TAN/Advance Tax, IT attachment vs garnishee + ITAT/HC hierarchy).
- **Compact Reference Cards**: Steps 1, 4, 6 (statute/heads, perquisites/Keyman, bank ss. 31/56/63/185).

## 4. Confusions (5)

1. **New Regime vs Old Regime Senior Citizen Basic Exemption** — *Test*: Under the default **New Regime (`s. 202`)**, everyone gets **₹4 lakh** (NO higher slab for 60+ or 80+). Higher ₹3L / ₹5L slabs exist ONLY in the **Old Regime** (and only for *resident* seniors, never NRIs).
2. **ITR Exemption Age (60–74 vs 75+)** — *Test*: Only a **75+ Specified Senior Citizen** (pension + interest in same specified bank, annual **Form 125**) is exempt from filing ITR; a 62/63-year-old must still file even if net tax is ₹0.
3. **IT Attachment Notice (`s. 226(3)`) vs Civil Court Garnishee Order** — *Test*: IT attachment covers **existing AND future deposits** and takes **priority** over a garnishee order; a civil garnishee order attaches only existing debt.
4. **Bank Interest TDS Limits & Cash Withdrawal TDS (2026 vs Old Textbooks)** — *Test*: Interest TDS applies above **₹1,00,000 (senior)** / **₹50,000 (others)** with **Form 121** (not ₹50k/₹40k or 15G/15H); cash withdrawal TDS is **2% above ₹1Cr** (**₹3Cr** co-op societies), with NO 20L/5% non-filer row under the 2025 Act.
5. **ITAT vs High Court vs CBDT/DRAT** — *Test*: **ITAT** is final on facts; **High Court (`s. 365(1)`)** hears ONLY a **substantial question of law**; **CBDT** is administrative only; **DRAT** has zero tax jurisdiction.

## 5. Mind Map

- **Centre**: Income-tax Act, 2025 (C30)
  - **Core & Regimes**
    - Tax Year (`s.3`), ROR global
    - New `s.202`: 4L uniform, 75k SD
    - Rebate 60k `<=12L` + MR
    - Old: 2.5/3/5L, 50k SD, 10-IEA
  - **Pensioner & Perks**
    - 75+ only ITR exempt (`F.125`)
    - Meal perk ₹200 (2026)
    - Keyman: employer, taxable
  - **TDS, TAN & Advance**
    - Int: >1L sr / >50k (`F.121`)
    - Cash: 2% >1Cr / >3Cr co-op
    - TAN 10-char (`F.134/135`)
    - Adv: >=10k, 15/45/75/100%
  - **Bank Provisions**
    - `s.31`: 8.5% TI + 10% rural
    - `s.56` NPA; `s.63` audit 1Cr/10Cr
    - `s.185` cash loan >=20k bar
  - **Recovery & Appeals**
    - `s.226(3)`: future deposits, priority
    - Joint a/c equal share presumed
    - AO -> CIT(A) -> ITAT -> HC(law)

## 6. Sums (Worked Twice on Basic Calculator)

- **Sum 1 — 63-Year-Old Pensioner, ₹12,00,000 Gross Pension (New vs Old Regime, TY 2026–27)**:
  - *New Regime (default)*:
    - *Check 1 (slabs)*: `12,00,000 − 75,000 = 11,25,000` taxable. Tax: `0–4L = 0`, `4–8L @5% = 20,000`, `8–11.25L @10% = 32,500` -> `52,500` − `s. 156(2)` rebate `52,500` = **₹0** (`+ 4% cess = ₹0`).
    - *Check 2 (ceiling)*: Gross `₹12,00,000 <= ₹12,75,000` zero-tax ceiling -> **₹0**.
  - *Old Regime (Resident Senior 60–79, no Ch. VI-A)*:
    - *Check 1 (slabs)*: `12,00,000 − 50,000 = 11,50,000` taxable. Tax: `0–3L = 0`, `3–5L @5% = 10,000`, `5–10L @20% = 1,00,000`, `10–11.5L @30% = 45,000` -> `1,55,000 + 4% cess (6,200)` = **₹1,61,200**. (If `₹12,00,000` is *already taxable*: `1,70,000 × 1.04` = **₹1,76,800**.)
    - *Check 2 (quick formula >₹10L)*: `(1,10,000 + 0.30 × 1,50,000) × 1.04 = 1,55,000 × 1.04` = **₹1,61,200**.
- **Sum 2 — Marginal Relief on ₹12,90,000 Gross Pension (New Regime, TY 2026–27)**:
  - *Problem*: 63-year-old pensioner with ₹12,90,000 gross pension under New Regime.
  - *Check 1 (slab minus relief)*: Taxable = `12,90,000 − 75,000 = 12,15,000`. Normal slab tax = `0 + 20,000 + 40,000 + (15% × 15,000 = 2,250) = 62,250`. Excess over ₹12L = `₹15,000` (`< 62,250`), so marginal relief = `62,250 − 15,000 = 47,250`. Tax after relief = `15,000 + 4% cess (600)` = **₹15,600**.
  - *Check 2 (direct cap)*: `15,000 × 1.04` = **₹15,600** (vs Old Regime: `12,40,000` taxable -> `(1,10,000 + 72,000) × 1.04 = 1,89,280`).
- **Sum 3 — ₹14,00,000 Gross Pension (New Regime, No Marginal Relief) + Advance Tax Instalments**:
  - *Part A (Pension ₹14L, New Regime)*:
    - *Check 1*: Taxable = `14,00,000 − 75,000 = 13,25,000`. Slab tax = `60,000 + 15% × 1,25,000 = 60,000 + 18,750 = 78,750`. Excess over ₹12L (`1,25,000`) > `78,750` -> **no marginal relief**. Add 4% cess (`3,150`) = **₹81,900**.
    - *Check 2*: `78,750 × 1.04` = **₹81,900**.
  - *Part B (Company Advance Tax & Self-Assessment Tax)*: Estimated tax = `₹3 crore`; revised actual tax = `₹3.6 crore`.
    - *15 June (15%)*: `0.15 × 300 lakh = ₹45 lakh` (Check: `300 / 100 × 15 = ₹45 lakh`).
    - *15 Dec (75% cumulative)*: `0.75 × 300 lakh = ₹225 lakh = ₹2.25 crore` (Check: `3/4 × 300 = ₹225 lakh`).
    - *Self-assessment tax (`s. 266`)*: `3.6 − 3.0 = ₹0.6 crore = ₹60 lakh` (Check: `360 − 300 = ₹60 lakh`).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

- **5-Mark Case — Konark Steels Ltd. (Cuttack)**: Konark Steels Ltd. pays ₹28 lakh in annual salary and provides ₹180/meal non-transferable canteen vouchers during working hours to its plant head, Arvind. The company also takes a ₹2 crore Keyman Insurance Policy on Arvind's life, paying the premiums and naming Konark Steels Ltd. as nominee. Meanwhile, the company estimates its TY 2026–27 tax at ₹3 crore, pays ₹3 crore across advance-tax instalments, and at year-end finds actual tax is ₹3.6 crore. Separately, the Assessing Officer levies a penalty; Konark Steels loses before CIT(A) and ITAT, and wants to appeal a pure finding of fact to the High Court (or approach DRAT).

  1. **Are the ₹180/meal vouchers taxable as a perquisite from 1 April 2026?**
     - *Answer*: **No.** Under IT Rules, 2026 rule 15 (`s. 17(2)`), free food/non-transferable meal vouchers during working hours are tax-free up to **₹200/meal** (old ₹50/meal limit ended 31 Mar 2026).
  2. **Who receives the Keyman policy proceeds if Arvind dies, and are those proceeds tax-exempt?**
     - *Answer*: **Konark Steels Ltd.** (employer/policyholder/nominee) receives the proceeds, and they are **NOT tax-exempt** (excluded under `s. 66(8)` & Sch. II Sl. 2(c)(ii)).
  3. **How much cumulative advance tax was due by 15 December, and what is the ₹60 lakh balance paid before filing the return called?**
     - *Answer*: **₹2.25 crore** (75% of ₹3 crore) by 15 December; the ₹60 lakh balance is **Self-Assessment Tax** under `s. 266`.
  4. **Can Konark Steels appeal ITAT's pure finding of fact to the High Court or approach DRAT?**
     - *Answer*: **No to both.** ITAT is the final fact-finding authority; High Court appeals under `s. 365(1)` lie **only on a substantial question of law**, and **DRAT** has no income-tax jurisdiction.


- **5 Past-Exam Style Questions (on points outside the case)**:

  1. **A bank receives an Income Tax attachment notice on a joint account of X and Y (balance ₹6 lakh), and X deposits ₹2 lakh two days later. Does the notice cover the new ₹2 lakh, and what share is presumed?**
     - *Answer*: **Yes**, an IT attachment notice (`s. 226(3)`) attaches both existing and **future deposits**, and joint holders' shares are **presumed equal** until proved otherwise (copy must be sent to all joint holders).
  2. **What is the TDS threshold on bank FD interest for a 65-year-old resident in TY 2026–27, and which declaration form stops TDS?**
     - *Answer*: **₹1,00,000** per bank (₹50,000 for non-seniors); **Form 121** (replacing Forms 15G/15H from 1 April 2026).
  3. **A co-operative society withdraws ₹2.5 crore in cash from its co-op bank during TY 2026–27. Must the bank deduct 2% TDS under `s. 393(3)`?**
     - *Answer*: **No.** For a **co-operative society**, the cash-withdrawal TDS threshold is **₹3 crore** (₹1 crore for other recipients).
  4. **Which forms replace Form 49B for TAN allotment from 1 April 2026, and what is the penalty for failing to obtain TAN?**
     - *Answer*: **Form 134** (Government) and **Form 135** (non-Government) under IT Rules, 2026 (`s. 397`); penalty is **₹10,000**.
  5. **What is the maximum bad-and-doubtful-debt provision deduction allowed to an Indian scheduled bank under `s. 31` vs a foreign bank?**
     - *Answer*: Indian scheduled/non-scheduled/co-op bank: **8.5% of total income + 10% of aggregate average rural advances**; foreign bank/NBFC: **5% of total income**.

## 8. Homework

- *Question*: Suppose Krishna Rice Mills trades non-agricultural commodity derivatives on an exchange and also pays loan processing fees and locker rent to Kumaradhara Bank — which indirect taxes apply to those trades and bank charges, and does GST apply to the interest on Shivappa's term loan?

## 9. Machine-Checkable Table (C30)

```
lesson,step,fids,qids
C30,1,C21.1f32 C21.1f7 C21.1f33 C21.1f11 C21.1f27,C21.1-1 C21.1-9 C21.1-16 C21.1-28 C21.1-29
C30,2,C21.1f12 C21.1f13 C21.1f35 C21.1f14 C21.1f15 C21.1f16,C21.1-2 C21.1-7 C21.1-14 C21.1-33
C30,3,C21.1f17 C21.1f18 C21.1f19 C21.1f20,C21.1-3 C21.1-5 C21.1-8 C21.1-11 C21.1-27 C21.1-31 C21.1-32
C30,4,C21.1f30 C21.1f37 C21.1f36 C21.1f39,C21.1-22 C21.1-34
C30,5,C21.1f24 C21.1f21 C21.1f31 C21.1f22 C21.1f25 C21.1f26 C21.1f28 C21.1f29,C21.1-13 C21.1-15 C21.1-17 C21.1-18 C21.1-19 C21.1-20 C21.1-21 C21.1-23 C21.1-24 C21.1-26
C30,6,C21.1f1 C21.1f2 C21.1f3 C21.1f4,
C30,7,C21.1f34 C21.1f38 C21.1f40 C21.1f23,C21.1-6 C21.1-30
C30,SAME,C21.1f8 C21.1f9 C21.1f10 C21.1f5 C21.1f6,
```

---

# Class C31: Commodity tax and GST for the banker

*(Syllabus: C21.2, C21.3)*

## 1. Goal & Opening

- **Goal**: Apply **Commodities Transaction Tax (CTT)** rates and deposit timelines, and master **GST** rules that directly hit banks — supply/composite vs mixed classification, registration, exempt vs taxable banking services, the **50% monthly ITC rule (`s. 17(4)`)** vs blocked credits (`s. 17(5)`), mandatory ISD, and unified `s. 74A` / GSTAT dispute timelines.
- **Opening**: Savitri answers the homework by opening Kumaradhara Bank's Raichur branch GST return alongside Shivappa's commodity-exchange contract note. "Imran, interest on Shivappa's term loan is GST-exempt — but the processing fee, his locker rent, and his credit card interest are all taxable. And on the exchange, non-agricultural derivatives attract CTT, while rice and jute stay exempt. Let's map every rule cleanly."

## 2. Steps (5 steps)

1. **Commodities Transaction Tax (CTT) — Scope, Rates & Deposit Due Date** (`C21.2f1`, `C21.2f2`, `C21.2f4`)

   - *Link*: First check Shivappa's commodity trades — which commodities are taxed, who pays, and when the exchange remits it.
   - *Depth*: **Compact syllabus card (0 past recalls in pack, high table-memorisation risk)**:
     - **Scope (Finance Act, 2013, Ch. VII; amended Finance Act 2020 w.e.f. 1 Apr 2020)**: Applies to taxable commodities transactions on **recognised stock exchanges**; **agricultural commodities are EXEMPT**.
     - **Four Rates (watch SELLER vs PURCHASER!)**:
       - Sale of commodity derivative / index: **0.01%** — **Seller**.
       - Sale of an **option** on commodity derivative: **0.05%** — **Seller**.
       - Sale of an option in goods, **exercised (actual delivery)**: **0.0001%** — **Purchaser**.
       - Sale of an option in goods, **settled otherwise**: **0.125%** — **Purchaser**.
     - **Deposit due date (`s. 119(2)` Finance Act 2013)**: Every recognised stock exchange must remit monthly CTT to the Central Government by the **7th day of the following calendar month** (same date as TDS deposit).



2. **GST Core Mechanics — Supply, Composite vs Mixed, Aggregate Turnover & Levy** (`C21.3f3`, `C21.3f4`, `C21.3f2`, `C21.3f5`)

   - *Link*: Before entering the bank's GST return, Imran reviews the four building blocks of CGST.
   - *Depth*: **Compact syllabus card**:
     - **Supply (`s. 7`)**: All forms of supply of goods/services for consideration in the course/furtherance of business, **PLUS import of services for consideration EVEN IF NOT in the course or furtherance of business**.
     - **Composite vs Mixed Supply (`s. 8`)**: **Composite supply** (naturally bundled, e.g., goods + transit insurance) -> taxed at the rate of the **principal supply**; **Mixed supply** (single price, NOT naturally bundled, e.g., gift hamper) -> taxed at the **HIGHEST rate** among its items.
     - **Aggregate Turnover (`s. 2(6)`)**: **All-India PAN-based** value of taxable supplies + exempt supplies + exports + inter-State supplies, **EXCLUDING inward reverse-charge (RCM) supplies and GST/cess**.
     - **Levy & Cap (`s. 9`)**: CGST applies to all intra-State supplies **EXCEPT alcoholic liquor for human consumption**, at notified rates **not exceeding 20%** (combined CGST + SGST statutory cap = **40%**). Five petroleum items (**crude, HSD, petrol, natural gas, ATF**) are deferred under `s. 9(2)`.



3. **GST Registration — Thresholds, Compulsory Cases & Deadlines** (`C21.3f9`, `C21.3f10`)

   - *Link*: When must a small borrower like Rukmini — or a multi-state bank like Kumaradhara Bank — register for GST?
   - *Depth*: **Compact syllabus card**:
     - **Thresholds (`s. 22`)**: **₹20 lakh** aggregate turnover (**₹10 lakh** in special category States; **₹40 lakh** notified for exclusive suppliers of goods).
     - **Compulsory registration (`s. 24`, regardless of turnover)**: Inter-State suppliers, **RCM payers**, and **ISDs** — banks routinely trigger `s. 24`.
     - **Timelines (`s. 25`)**: Apply within **30 days** of becoming liable; **casual / non-resident taxable persons** must apply at least **5 days PRIOR** to commencing business. Each State requires a **separate GSTIN** (**distinct persons** under `s. 25(4)`).



4. **Banking GST — Exempt vs Taxable Services, ITC Conditions, 50% Rule & Mandatory ISD** (`C21.3f16`, `C21.3f6`, `C21.3f15`, `C21.3f1`, `C21.3f7`, `C21.3f8`)

   - *Link*: This is the heart of GST for every banker — what the branch charges GST on, and how it claims Input Tax Credit (ITC).
   - *Depth*: **High-priority banking rules — teach slowly**:
     - **Exempt vs Taxable (`Notif. 12/2017-CT(Rate)` Sl. No. 27)**:
       - **EXEMPT**: Extending deposits, loans, or advances where consideration is **interest or discount**, and **inter-se bank forex trades**.
       - **TAXABLE**: **Credit card interest**, **loan processing fees**, and **safe-deposit locker rent**.
     - **General ITC Conditions (`s. 16`)**: Credited to Electronic Credit Ledger only if recipient (a) holds tax invoice, (b) invoice reflects in **GSTR-2B** (`s. 16(2)(aa)`), (c) received goods/services, (d) tax actually paid to Govt, and (e) filed return — deadline is **30 November** of the following FY (`s. 16(4)`).
     - **Blocked Credits FIRST (`s. 17(5)`)**: Ineligible credits (e.g., specified passenger motor vehicles) are **excluded BEFORE** applying the bank's 50% rule.
     - **Bank/FI/NBFC 50% Monthly ITC Option (`s. 17(4)`)**: May opt to claim **50% of eligible ITC** each month (balance 50% lapses). Two strict rules: (1) once chosen, **cannot be withdrawn** for the rest of that FY; (2) **100% ITC** (NOT 50%) is allowed on **same-PAN inter-branch supplies**.
     - **Mandatory ISD (`s. 2(61)` & `s. 20`, amended Finance Act 2024)**: From **1 April 2025**, **Input Service Distributor (ISD)** registration is **MANDATORY** for multi-state banks/entities receiving common third-party input services to distribute credit across same-PAN branches.



5. **Interest on Wrong ITC, Refunds, Unified `s. 74A` Demands & Appeals (AA / GSTAT)** (`C21.3f11`, `C21.3f12`, `C21.3f13`, `C21.3f14`)

   - *Link*: Finally, Fathima checks what happens if a branch over-claims ITC, seeks a refund, or receives a GST show-cause notice.
   - *Depth*: **Compact card with 2025–2026 updates**:
     - **Interest on Wrong ITC (`s. 50(3)`, w.r.e.f. 1 Jul 2017)**: Payable at **18% p.a.** (statutory ceiling **24%**) **ONLY when ITC is wrongly availed AND utilised** (mere unutilised claim in ledger attracts NO interest).
     - **Refunds (`s. 54`)**: File refund application within **2 years** from the relevant date.
     - **Demands (`s. 74A`, Finance Act 2024)**: Replaces old `s. 73` (non-fraud, 3 yrs) & `s. 74` (fraud, 5 yrs) for **FY 2024–25 onwards** with a **unified 42-month** common order period. Also, **CBIC Instruction 02/2026** (30 Oct 2026) directs **no SCN below ₹10,000**.
     - **Appeals**: First appeal to **Appellate Authority (AA)** within **3 months (+1 month condonation)**; second appeal to **GST Appellate Tribunal (GSTAT, launched Sep 2025)** within **3 months (+3 months condonation)** (single member hears disputes `<= ₹50 lakh` with no question of law; backlog `s. 112` window extended to 31 July 2026).

## 3. Depth Summary

- **Slow + High-Yield Banking Focus**: Step 4 (Exempt vs taxable bank services, `s. 17(5)` before `s. 17(4)` 50% vs 100% inter-branch ITC, mandatory ISD from 1 Apr 2025).
- **Compact Syllabus Cards**: Steps 1, 2, 3, 5 (CTT table, GST core definitions, registration, interest/refunds/s. 74A/GSTAT).

## 4. Confusions (5)

1. **Loan Interest vs Credit Card Interest (Notif. 12/2017 Sl. 27)** — *Test*: Interest on loans/deposits is **EXEMPT** from GST; **credit card interest**, processing fees, and locker rent are **TAXABLE**.
2. **s. 17(5) Blocked Credits vs s. 17(4) 50% Bank ITC vs Inter-Branch Supplies** — *Test*: First strip **100% of `s. 17(5)` blocked credits**, then take **50%** of remaining third-party eligible ITC, and take **100%** on **same-PAN inter-branch** supplies.
3. **Composite Supply vs Mixed Supply (`s. 8`)** — *Test*: **Composite** (naturally bundled) = **principal supply rate**; **Mixed** (not naturally bundled, single price) = **highest rate** among items.
4. **Wrongly Availed ITC vs Wrongly Availed AND Utilised ITC (`s. 50(3)`)** — *Test*: **18% p.a.** interest applies ONLY if wrongly availed **AND utilised** — not if merely sitting unused in the Electronic Credit Ledger.
5. **CTT Seller vs Purchaser & Agri vs Non-Agri** — *Test*: Agricultural commodities are **exempt**; **Seller** pays 0.01% (derivative) / 0.05% (option); **Purchaser** pays 0.0001% (exercised, actual delivery) / 0.125% (settled otherwise).

## 5. Mind Map

- **Centre**: CTT & Banking GST (C31)
  - **CTT (FA 2013)**
    - Agri exempt; exchanges only
    - Seller: 0.01% / 0.05%
    - Buyer: 0.0001% / 0.125%
    - Due: 7th next month
  - **GST Basics & Reg**
    - Import svc = supply always
    - Composite=princ; Mixed=max
    - 20L/10L/40L; `s.24` compulsory
    - 30d normal; 5d prior casual
  - **Banking GST & ITC**
    - Exempt: loan int, bank forex
    - Taxable: CC int, fees, locker
    - Strip `s.17(5)` -> 50% `s.17(4)`
    - Inter-branch 100%; ISD mandatory
  - **Compliance & Disputes**
    - `s.50(3)` 18% availed+utilised
    - Refund 2 yrs; `s.74A` 42 mo
    - AA 3+1m; GSTAT 3+3m

## 6. Sums (Worked Twice on Basic Calculator)

- **Sum 1 — Bank Monthly ITC under `s. 17(4)` + `s. 17(5)` + Inter-Branch**:
  - *Problem*: In a month, Kumaradhara Bank's Raichur branch (having opted for `s. 17(4)`) has total GST input invoices of ₹10,00,000, consisting of: (a) ₹1,00,000 GST on a blocked passenger car (`s. 17(5)`), (b) ₹2,00,000 GST on same-PAN head-office IT support (inter-branch supply), and (c) ₹7,00,000 GST on eligible third-party vendor services. How much ITC can the branch claim, and how much lapses?
  - *Rule*: Exclude `s. 17(5)` blocked credit first (`₹0`); claim **100%** of same-PAN inter-branch GST (`₹2,00,000`); claim **50%** of remaining eligible third-party ITC (`50% × ₹7,00,000 = ₹3,50,000`).
  - *Check 1 (component sum)*: `0 + 2,00,000 + 3,50,000` = **₹5,50,000 claimed**; lapsed = `1,00,000 (blocked) + 3,50,000 (50% lapse)` = **₹4,50,000**.
  - *Check 2 (reconciliation)*: `Claimed (5,50,000) + Blocked/Lapsed (4,50,000) = ₹10,00,000` total input GST.
- **Sum 2 — CTT Calculation on Non-Agricultural Commodity Trades**:
  - *Problem*: On a recognised stock exchange, a trader sells ₹50,00,000 of non-agricultural metal futures (derivative) and ₹10,00,000 of wheat (agricultural) futures, and buys & exercises a non-agricultural commodity option settled otherwise than by actual delivery for ₹20,00,000. Compute total CTT payable.
  - *Check 1*: Metal derivative (seller @ 0.01%): `50,00,000 × 0.0001 = ₹500`. Wheat (agri): **₹0 (exempt)**. Option settled otherwise (purchaser @ 0.125%): `20,00,000 × 0.00125 = ₹2,500`. Total CTT = `500 + 0 + 2,500` = **₹3,000** (remitted by exchange by **7th of following month**).
  - *Check 2*: `50 lakh / 10,000 = ₹500`; `20 lakh × 1.25 / 1,000 = ₹2,500`; `500 + 2,500` = **₹3,000**.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

- **5-Mark Case — Malabar FinServe Bank (Kochi)**: Malabar FinServe Bank operates branches in Kerala and Karnataka under the same PAN and opts for the Section 17(4) 50% monthly ITC mechanism in April. In May, its Kochi branch earns ₹80 lakh in term-loan interest, ₹6 lakh in credit card interest, ₹4 lakh in loan processing fees, and ₹2 lakh in locker rent. Its head office receives a common third-party cloud-security invoice for both States. Later in August, the bank wants to withdraw its 50% option for the rest of the financial year, and discovers ₹1 lakh of wrongly claimed ITC sitting unused in its Electronic Credit Ledger.

  1. **Which of the Kochi branch's four revenue streams are taxable under GST, and which is exempt?**
     - *Answer*: **Term-loan interest (₹80 lakh) is EXEMPT** (`Notif. 12/2017` Sl. 27); **credit card interest (₹6L), processing fees (₹4L), and locker rent (₹2L)** are all **TAXABLE**.
  2. **Can Malabar FinServe Bank withdraw its Section 17(4) 50% option in August?**
     - *Answer*: **No.** Once opted, the Section 17(4) option **cannot be withdrawn during the remaining financial year**.
  3. **Is ISD registration optional or mandatory for distributing the common third-party cloud-security credit across Kerala and Karnataka branches?**
     - *Answer*: **Mandatory** w.e.f. **1 April 2025** under amended `s. 2(61)` and `s. 20` (Finance Act 2024).
  4. **Does 18% interest under Section 50(3) apply to the ₹1 lakh wrongly claimed ITC sitting unused in the Electronic Credit Ledger?**
     - *Answer*: **No.** Under substituted `s. 50(3)`, 18% interest applies **only when ITC is wrongly availed AND utilised**.


- **5 Past-Exam Style Questions (on points outside the case)**:

  1. **An individual imports interior-design services from Italy for her personal home (not for business) for ₹5 lakh. Is this a "supply" under GST?**
     - *Answer*: **Yes.** Import of services for consideration is a taxable supply **whether or not in the course or furtherance of business** (`s. 7`).
  2. **A store sells a single-priced festival box containing chocolates (18%), dry fruits (12%), and a brass lamp (28%), not naturally bundled. Which GST rate applies?**
     - *Answer*: **28%** — it is a **mixed supply**, taxed at the **highest rate** among its items (`s. 8`).
  3. **How many days in advance must a casual or non-resident taxable person apply for GST registration, vs a regular taxpayer?**
     - *Answer*: At least **5 days prior** to commencing business (regular taxpayer: within **30 days** of becoming liable).
  4. **Under unified Section 74A (applicable from FY 2024–25 onwards), what is the common demand order time limit, and what is the CBIC 2026 minimum SCN threshold?**
     - *Answer*: **42 months** common period under `s. 74A`; **CBIC Instruction 02/2026** directs **no SCN below ₹10,000**.
  5. **What is the appeal time limit (with condonation) before the GST Appellate Authority vs GSTAT, and what is the GST refund time limit?**
     - *Answer*: **AA**: **3 months (+1 month)**; **GSTAT**: **3 months (+3 months)**; **Refund**: **2 years** from the relevant date.

## 8. Homework

- *Question*: Looking back across Module C, if Kumaradhara Bank wants to recover a 4-year-old defaulted loan, an Income Tax attachment notice arrives on the borrower's account, and the branch also needs to claim ITC on legal fees paid to Fathima's firm — which one rule from C28–C31 governs each of those three situations?

## 9. Machine-Checkable Table (C31)

```
lesson,step,fids,qids
C31,1,C21.2f1 C21.2f2 C21.2f4,
C31,2,C21.3f3 C21.3f4 C21.3f2 C21.3f5,
C31,3,C21.3f9 C21.3f10,
C31,4,C21.3f16 C21.3f6 C21.3f15 C21.3f1 C21.3f7 C21.3f8,
C31,5,C21.3f11 C21.3f12 C21.3f13 C21.3f14,
C31,SAME,C21.2f3,
```

---

## Notes (SAME / Split Recommendations for C30 & C31)

- **Split Recommendation for C30 (40 facts > 35-fact ceiling)**: C30 carries 40 facts and 30 past questions (35 unique facts after collapsing 5 `SAME` summary rows). Recommend splitting into **C30A — Personal Income Tax & Pensioner Sums (IT Act 2025: Steps 1–4, 19 unique facts)** and **C30B — TDS, TAN, Bank Provisions, Attachment & Appeals (Steps 5–7, 16 unique facts)** so each class stays brisk and exam-focused.
- **SAME (Duplicate / Summary) Facts Flagged**:
  - `C21.1f8` (C30) -> `SAME` (consolidated summary of `C21.1f12`–`C21.1f16`).
  - `C21.1f9` (C30) -> `SAME` (repeats `C21.1f17` on 75+ Specified Senior Citizen ITR exemption & Form 125).
  - `C21.1f10` (C30) -> `SAME` (repeats `C21.1f23` on Income Tax appellate hierarchy & `s. 365(1)`).
  - `C21.1f5` (C30) -> `SAME` (short summary of `C21.1f21` on bank interest TDS ₹1L/₹50k).
  - `C21.1f6` (C30) -> `SAME` (short summary of `C21.1f22` on cash withdrawal TDS 2% >₹1Cr / >₹3Cr co-op).
  - `C21.2f3` (C31) -> `SAME` (partial summary of `C21.2f1` & `C21.2f2` on CTT rates & agri exemption).
- **MOVE**: None — all C30 (`C21.1`) and C31 (`C21.2`, `C21.3`) facts and questions belong in their respective classes.
