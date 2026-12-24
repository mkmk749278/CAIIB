# BRBL_PLAN_C10 r1 — Part 1 of 2 (C23 and C24)

## Input File Verification (All 6 Files Checked)

- `C23_facts.csv`: **37 rows**, last id `C16.17f5` (matches expected)
- `C23_questions.csv`: **19 rows**, last id `C16.17-1` (matches expected)
- `C24_facts.csv`: **36 rows**, last id `C17.6f6` (matches expected)
- `C24_questions.csv`: **17 rows**, last id `C17.5-5` (matches expected)
- `C25_facts.csv`: **33 rows**, last id `C18.5f8` (matches expected)
- `C25_questions.csv`: **42 rows**, last id `C18.5-17` (matches expected)

---

# C23 — When rescue fails: liquidation, and who is paid first

## 1. Goal & Opening

- **Goal:** Trace how a failed CIRP moves into IBC liquidation under the 2026 Amendments, how the liquidator realises assets and reverses avoidable transactions, and how Section 53's 8-tier waterfall pays every claimant in strict order.
- **Opening (Module C story — Raichur, Kumaradhara Bank):** In the Raichur recovery office, Savitri, Imran, and Fathima sit over the insolvency folder: suppose a corporate buyer of Krishna Rice Mills' paddy — whose CIRP was tracked across C18–C22 — receives no viable resolution plan within the CIRP window. Imran assumes the existing Resolution Professional will automatically liquidate the company and Kumaradhara Bank will be paid before everyone else, while the tax officer will jump ahead on statutory tax dues. Savitri opens the amended IBC (in force 26 May 2026): *"First be fair, then be quick — when rescue fails, Parliament rewrote who liquidates, what stays out of the estate, and exactly who stands in line."*

## 2. Steps (with 1-line links) & 3. Depth

1. **When NCLT orders liquidation, the one-time restoration option, and the liquidation moratorium (s. 33)** — *Asked in liquidation process questions: teach clearly with the 2026 update.*
   - NCLT orders liquidation on 4 triggers: (1) no resolution plan received in time, (2) plan rejected, (3) CoC resolves to liquidate by **66% vote** (any time after constitution and before confirmation), or (4) approved plan contravened (`C16.14f1`).
   - **2026 Amendment (w.e.f. 26 May 2026):** Under **s. 33(2A)**, NCLT must pass the liquidation order within **30 days** of intimation/application unless CoC (66% vote) gets a **one-time 120-day CIRP restoration** under **s. 33(1A)** (`C16.14f8`).
   - **Liquidation moratorium (`s. 33(1)(b)(iv)` & `33(6)`):** Bars both **new AND continued** suits against the corporate debtor and owner/lessor recovery of property *(old s. 33(5) barred only new suits)*; liquidator may start/continue a suit for the company only with NCLT leave; secured creditor may still realise u/s 52 (`C16.14f2`).
   - Liquidation order operates as a **notice of discharge** to officers, employees, and workmen — **except** when the liquidator continues the business during liquidation (`C16.14f7`).
2. **Who becomes liquidator, CoC's replacement power, and what stays outside the estate (s. 34, s. 34A, s. 35, s. 36)** — *Link: NCLT has ordered liquidation; now who takes charge, what can they sell, and to whom?* — *Asked in 2026-12 & 2023-06: teach slowly with the 2026 RP-bar trap.*
   - **2026 RP Bar (`s. 34(4)`):** Bare s. 34(1) let the CIRP RP become liquidator on consent, but **IBC (Amendment) Act, 2026 (w.e.f. 26 May 2026) bars the CIRP RP from becoming liquidator** of the same debtor (`C16.14f3`). IBBI must propose another IP with written consent within **10 days** (`s. 34(6)`) (`C16.14f10`). Under **s. 34A**, CoC supervises the liquidator and may replace them by **66% vote** (`C16.14f3`, `C16.14f9`).
   - **No fresh claim round (post-26 May 2026):** Sections 38–42 are omitted; the liquidator simply keeps the existing list of claims up to date (`s. 35(1)(a)`) (`C16.14f4`). *(Mark old pre-26 May 2026 rules clearly on a card: 30 days to submit claims, 14 days to withdraw/vary u/s 38(5), 7 days for liquidator to communicate admission/rejection u/s 40(2), 14 days to appeal to NCLT u/s 42 — `C16.14f12`, `C16.14f13`, `C16.14f14`.)*
   - **Estate exclusions (`s. 36(4)`):** Excludes third-party trust/bailment assets, **PF/pension/gratuity funds**, personal assets of shareholders/partners, and underlying assets of Indian/foreign **subsidiaries** (liquidator sells only CD's shares) (`C16.14f11`).
   - **Asset sale & s. 29A bar (`s. 35(1)(f)`):** Liquidator may sell by public auction, private contract, or in parcels, but **cannot sell to any person ineligible u/s 29A** (`C16.14f21`).
3. **Clawing back avoidable transactions before payout (ss. 43–51)** — *Link: Before splitting the pot, Fathima checks whether promoters siphoned assets away before insolvency.* — *Never asked standalone in pack: teach as a crisp 4-row look-back table.*
   - **Preferential (`s. 43(4)`) & Undervalued/Gifts (`s. 45–46`):** Look-back = **2 years** (related parties) / **1 year** (others) before the **initiation date** plus the period up to insolvency commencement date (since 26 May 2026) (`C16.14f15`, `C16.14f16`).
   - **Defrauding creditors (`s. 49`):** Deliberately undervalued to keep assets from claimants — **NO look-back time limit** (`C16.14f18`).
   - **Extortionate credit (`s. 50–51`):** **2 years** for **all** counterparties (no 1-year split) (`C16.14f19`).
   - **Creditor direct remedy (`s. 47`):** If RP/liquidator fails to report avoidable/fraudulent/wrongful transactions despite having information, a creditor/member/partner may apply directly to NCLT, triggering IBBI disciplinary action (`C16.14f17`).
4. **Secured creditor's fork in the road — relinquish vs realise outside liquidation (s. 52)** — *Link: Now Kumaradhara Bank must make one crucial choice on its mortgaged godown.* — *Asked in liquidation & waterfall questions: teach clearly with the 14-day & 66% 2026 rules.*
   - Choice 1: **Relinquish** security to liquidation estate → paid at **s. 53(1)(b)(ii)** (since 26 May 2026, ranked at `(b)` only up to the value of that security; excess is unsecured) (`C16.14f5`, `C16.15f1`).
   - Choice 2: **Realise outside liquidation (`s. 52`)** → under 2026 Amendment, missing the **14-day notice deadline** causes deemed relinquishment; **shared security** needs **66% by value** secured-creditor consent (`C16.14f5`). Enforcing creditor must remit surplus proceeds plus its share of CIRP/liquidation costs and workmen's dues; any **shortfall drops to rank `(e)(ii)`** (behind relinquished creditors at `(b)`!) (`C16.14f20`).
5. **The Section 53 Waterfall — who is paid first to last (8 tiers in strict order)** — *Link: Every rupee is in the liquidation pot; now Savitri walks Imran down all 8 steps of Section 53.* — *Asked in almost EVERY cycle (15/19 questions!): teach slowly as a story with our memory hook **"C-W-E-U-G-R-P-E" (Costs, Workmen, Employees, Unsecured-FC, Govt, Remaining, Pref, Equity)** and the calculator sum.*
   - **(a)** CIRP & liquidation costs in full.
   - **(b)** *Pari passu*: **Workmen's dues (24 months)** + **relinquished secured creditors** (up to security value, post-26 May 2026).
   - **(c)** Other (non-workmen) employees' wages (**12 months**).
   - **(d)** Unsecured **financial creditors** (rank strictly BEFORE Government dues!).
   - **(e)** *Pari passu*: **Government dues (2 years** preceding liquidation — 2026 Amendment Explanation explicitly keeps statutory/tax charges at `(e)(i)` even if secured by operation of law, legislatively overruling *Rainbow Papers*, with older tax dues going to `(f)`) + **unpaid balance of secured creditors who enforced u/s 52**.
   - **(f)** Remaining debts & dues (incl. operational creditors & >2-yr Govt dues).
   - **(g)** Preference shareholders.
   - **(h)** Equity shareholders / partners (`C16.15f1`, `C16.15f2`, `C16.15f5`, `C16.15f6`, `C16.15f7`).
   - **Class rules:** Equal-ranking classes split **pari passu** when proceeds fall short (`C16.15f4`). Contractual arrangements disrupting s. 53(1) order are disregarded, **except** inter-se priority agreements between secured creditors (`s. 53(2)` Illus. II, 2026); **liquidator's fees** are deducted proportionately from each class (`C16.15f3`). *(Note on `C16.15-14`: 4 IBC pillars are taught in earlier IBC classes; waterfall is taught here.)*
6. **Dissolution, Omitted Fast-Track CIRP (ss. 55–58), and Unnotified CIIRP (ss. 58A–58K)** — *Link: Once every rupee is distributed, how does the company close — and what happened to Fast Track CIRP?* — *Fast Track omission is a major 2026 trap: teach clearly with an "Omitted vs Not Yet In Force" card.*
   - **Dissolution (`s. 54`):** NCLT orders dissolution; copy sent to **RoC within 7 days**. Since 26 May 2026, liquidator must apply within **180 days** (+ up to 90 days), NCLT decides in **30 days**, and CoC may also request straight-away dissolution (`C16.14f6`).
   - **Fast Track CIRP (`ss. 55–58`) OMITTED:** Bare Act gave 90 days (+ 45 days on 75% CoC vote) for small companies, notified startups (non-partnership), and unlisted companies with assets ≤ Rs 1 crore (`C16.16f1`, `C16.16f3`). **Omitted w.e.f. 26 May 2026 (S.O. 2625(E))** (`C16.16f1`, `C16.16f2`).
   - **CIIRP (`ss. 58A–58K`, Act 6 of 2026):** Out-of-court Creditor-Initiated Insolvency Resolution Process (notified FC with ≥51% value approval, 30 days' notice; 150 + max 45 days) — **enacted, NOT yet notified as at 31 Dec 2026** (`C16.16f2`, `C16.16f4`).
7. **Voluntary Liquidation for a solvent company (s. 59)** — *Link: What if a healthy company with zero defaults wants to wind up cleanly?* — *Asked once (`C16.17-1`): teach clearly with the 4-week / 7-day / 14-day timeline.*
   - Available **only** to a corporate person with **no default**, backed by a **majority-of-directors solvency declaration** + 2 years' audited financials (`C16.17f1`, `C16.17f2`).
   - **Timeline:** Special resolution (SR) within **4 weeks** → creditors holding **2/3rds in value** approve within **7 days** → notify **RoC and IBBI within 7 days** → file NCLT dissolution order with **RoC within 14 days** (contrast **7 days** in compulsory s. 54!) (`C16.17f1`, `C16.17f3`, `C16.17f4`).
   - **2026 Amendment (`s. 59(5A)–(5C)`):** Must finish within **1 year** (IBBI specifies exact period within 1 yr); may be **terminated mid-process** by SR + 2/3rds creditor approval within 7 days (liquidator intimates IBBI & RoC within 7 days) (`C16.17f3`, `C16.17f5`).

## 4. Confusions (5 pairs + 1-line test)

1. **Workmen's dues (24 mo, rank b) vs Other employees (12 mo, rank c) vs Govt dues (2 yrs, rank e):** *Test:* Workmen = 24 months at `(b)` pari passu with relinquished secured; other employees = 12 months at `(c)`; Govt dues = 2 years at `(e)` *below* unsecured FCs `(d)`.
2. **Relinquished secured creditor vs Enforcing secured creditor shortfall:** *Test:* Relinquishing security puts the bank at **rank (b)** (up to security value); enforcing outside u/s 52 pushes any unpaid shortfall down to **rank (e)(ii)**.
3. **Compulsory dissolution RoC filing (s. 54) vs Voluntary dissolution RoC filing (s. 59(9)):** *Test:* Compulsory liquidation dissolution order → **7 days** to RoC; voluntary liquidation dissolution order → **14 days** to RoC.
4. **CIRP RP becoming liquidator (old vs 26 May 2026 Amendment):** *Test:* Post-26 May 2026, the CIRP RP is **barred** from becoming liquidator (`s. 34(4)`); IBBI proposes a fresh IP within 10 days.
5. **Fast Track CIRP vs CIIRP as at 31 Dec 2026:** *Test:* Fast Track CIRP (`ss. 55–58`) is **omitted** (26 May 2026), while replacement CIIRP (`ss. 58A–58K`) is **not yet notified**.

## 5. Mind Map (max 4 words per leaf)

- **Centre:** IBC Liquidation (2026)
  - **Start & Liquidator**
    - 4 liquidation triggers
    - 30d order; 120d restore
    - RP barred as liquidator
    - IBBI proposes in 10d
    - CoC replaces by 66%
    - No s.29A asset sale
    - Excludes PF, trusts, subsidiaries
  - **Avoidable & s. 52**
    - Preferential/undervalued: 2yr/1yr
    - Defrauding: no time limit
    - Extortionate: 2yr all parties
    - s.52: 14d notice deadline
    - Shared security: 66% consent
    - Shortfall drops to (e)
  - **s. 53 Waterfall (8 Tiers)**
    - (a) CIRP/liq costs
    - (b) Workmen-24m + secured
    - (c) Other employees 12m
    - (d) Unsecured financial creditors
    - (e) Govt-2yr + shortfall
    - (f) Remaining debts/dues
    - (g) Preference; (h) Equity
    - Pari passu within class
  - **Close, Fast-Track, Voluntary**
    - Compulsory RoC: 7 days
    - Fast Track omitted 2026
    - CIIRP not yet notified
    - Voluntary: no default allowed
    - SR 4wk; 2/3rds 7d
    - Voluntary RoC: 14 days
    - Finish within 1 year

## 6. Sums (basic calculator `+ − × ÷ % √`, worked twice)

**Section 53 Waterfall Payout (Pari Passu Split at Tier b):** Total liquidation realisation = **Rs 56 crore**. Claims: (a) CIRP & liquidation costs = Rs 6 crore; (b) Workmen's 24-month dues = Rs 20 crore + Relinquished secured creditor (within security value) = Rs 80 crore; (c) Other employees' 12-month dues = Rs 10 crore; (d) Unsecured FCs = Rs 15 crore; (e) 2-year GST dues = Rs 12 crore.

- **Step 1:** Pay Tier (a) in full: `56 − 6 = Rs 50 crore` left.
- **Step 2:** Tier (b) total claims = `20 + 80 = Rs 100 crore`. Available = Rs 50 crore → payout ratio = `50 ÷ 100 = 0.50` (**50%** *pari passu*).
  - Workmen get `20 × 50% = Rs 10 crore`.
  - Relinquished secured creditor gets `80 × 50% = Rs 40 crore`.
- **Step 3:** Tiers (c), (d), (e) get **Rs 0**.
- **Pass 2 (check total):** `6 + 10 + 40 = 56 crore` (matches total realisation!).

## 7. Case (5 marks, lawful, fresh names) & 5 Past-Exam Style Questions

**Case (5 marks):** Godbole Textiles Pvt. Ltd., Nashik, enters liquidation on 10 July 2026 after its CoC rejects the sole resolution plan. NCLT appoints fresh IP Arvind Kulkarni (proposed by IBBI) as liquidator. Konkan Industrial Bank holds a sole mortgage on the factory valued at Rs 30 crore against a Rs 40 crore loan and opts to relinquish its security to the liquidation estate. Vidarbha FinCorp Ltd. holds a separate equipment charge, opts to realise outside liquidation u/s 52, sells the equipment for Rs 10 crore against its Rs 16 crore debt, and claims the Rs 6 crore shortfall. The State Tax Department claims Rs 8 crore in 18-month-old GST dues asserting a statutory first charge. Meanwhile, the company's former promoter (ineligible u/s 29A) submits the highest bid in the liquidation auction, and the workers' provident fund trust holds Rs 2 crore in a separate PF account.

1. Could the CIRP Resolution Professional have been appointed liquidator of Godbole Textiles on 10 July 2026?
   - *Answer:* No. Under **s. 34(4)** (IBC Amendment Act, 2026 w.e.f. 26 May 2026), the CIRP RP is barred from being appointed liquidator of the same corporate debtor.
2. How is Konkan Industrial Bank's Rs 40 crore claim (with Rs 30 crore security value) ranked under s. 53 post-26 May 2026?
   - *Answer:* **Rs 30 crore** ranks at **s. 53(1)(b)(ii)** (capped at security value); the remaining **Rs 10 crore** ranks as an **unsecured financial debt at s. 53(1)(d)**.
3. Where do Vidarbha FinCorp's Rs 6 crore shortfall and the State Tax Department's Rs 8 crore GST claim rank?
   - *Answer:* Both rank *pari passu* at **s. 53(1)(e)** — Vidarbha FinCorp's shortfall at `(e)(ii)` and 2-year Govt dues at `(e)(i)` (post-26 May 2026 Explanation overrides *Rainbow Papers*).
4. Can liquidator Arvind Kulkarni sell the factory to the former promoter's highest bid, and can he include the Rs 2 crore PF fund in the liquidation estate?
   - *Answer:* Neither. Selling to a **s. 29A-ineligible** person is barred by **s. 35(1)(f)** proviso, and **PF/pension/gratuity funds** are excluded from the liquidation estate under **s. 36(4)**.
5. After dissolution is ordered by NCLT, within how many days must the dissolution order be sent to the RoC?
   - *Answer:* Within **7 days** (s. 54).

**5 Past-Exam Style Questions (on points the case does not touch):**

1. *(Voluntary liquidation)* A solvent company with no default passes a special resolution for voluntary liquidation u/s 59. Within how many days must creditors holding 2/3rds in value approve, and within how many days must the NCLT dissolution order be filed with RoC? → *Answer: 7 days for 2/3rds creditor approval; 14 days to file the dissolution order with RoC.*
2. *(Look-back trap)* Compare the look-back periods for preferential transactions (s. 43), extortionate credit transactions (s. 50), and transactions defrauding creditors (s. 49). → *Answer: s. 43 = 2 yrs (related) / 1 yr (others); s. 50 = 2 yrs (all counterparties); s. 49 = no look-back limit.*
3. *(Fast Track / CIIRP 2026 trap)* As at 31 December 2026, what is the statutory status of Fast Track CIRP (ss. 55–58) and CIIRP (ss. 58A–58K)? → *Answer: Fast Track CIRP (ss. 55–58) was omitted w.e.f. 26 May 2026 (S.O. 2625(E)); CIIRP (ss. 58A–58K) is enacted but not yet notified.*
4. *(Business continuity trap)* Does a liquidation order automatically terminate all employees even if the liquidator continues running the business as a going concern? → *Answer: No; s. 33(7) carves out an exception where the business is continued during liquidation.*
5. *(Shared security u/s 52)* Under the 2026 Amendment, what voting threshold is required for secured creditors to realise a shared security outside liquidation, and what happens if a secured creditor misses the 14-day notice deadline? → *Answer: 66% by value of secured creditors; missing the 14-day notice deadline causes deemed relinquishment.*

## 8. Homework

- **Question:** Suppose Kumaradhara Bank has to prove Shivappa's loan balance in court or before a tribunal — must Savitri carry the branch's physical ledgers and server drives into the courtroom, or what does the new 2026 law on bankers' books allow? *(Answered in C24's opening story.)*

## Machine-Checked Coverage Table (C23)

```
lesson,step,fids,qids
C23,1,C16.14f1 C16.14f2 C16.14f7 C16.14f8,C16.14-1 C16.14-2
C23,2,C16.14f3 C16.14f4 C16.14f9 C16.14f10 C16.14f11 C16.14f12 C16.14f13 C16.14f14 C16.14f21,C16.14-3
C23,3,C16.14f15 C16.14f16 C16.14f17 C16.14f18 C16.14f19,
C23,4,C16.14f5 C16.14f20,
C23,5,C16.15f1 C16.15f2 C16.15f3 C16.15f4 C16.15f5 C16.15f6 C16.15f7,C16.15-1 C16.15-2 C16.15-3 C16.15-4 C16.15-5 C16.15-6 C16.15-7 C16.15-8 C16.15-9 C16.15-10 C16.15-11 C16.15-13 C16.15-14 C16.15-15 C16.15-16
C23,6,C16.14f6 C16.16f1 C16.16f2 C16.16f3 C16.16f4,
C23,7,C16.17f1 C16.17f2 C16.17f3 C16.17f4 C16.17f5,C16.17-1
```

---

# C24 — The bank's own books in court

## 1. Goal & Opening

- **Goal:** Apply the Bankers' Books Evidence Act, 2026 (in force 1 October 2026, repealing the 1891 Act) to prove bank records in court using First/Second Schedule certified copies, protect non-party bank officers from routine summons, and handle 3-clear-day inspection orders and costs.
- **Opening (Module C story — Raichur, Kumaradhara Bank):** Answering C23's homework, Imran packs a heavy bundle of Krishna Rice Mills' ledger printouts and asks Fathima whether Savitri must appear in person in court with the original registers and cloud server logs. Fathima smiles and places the brand-new **Bankers' Books Evidence Act, 2026** (in force 1 October 2026) on the Raichur desk: *"First be fair, then be quick — you don't haul the bank's books into court, you send a properly certified copy. And watch out: the 1891 Act was repealed on 1 October 2026, so old certificates and old 'three-certificate' rules have changed!"*

## 2. Steps (with 1-line links) & 3. Depth

1. **The new 2026 Act, what counts as a "bank", "bankers' books", "legal proceeding", and "Judge" (ss. 1, 2, 4, 16)** — *Asked often (especially "Judge" & "legal proceeding"): teach slowly with an "1891 vs 2026" card.*
   - **Bankers' Books Evidence Act, 2026 (Act No. 15 of 2026)** came into force **1 October 2026**, applies to the whole of India, and **repealed the 1891 Act** (`s. 16(1)`, NOT BSA 2023!); pending cases started under the 1891 Act continue under it (`s. 16(2)(e)`) (`C17.1f1`, `C17.1f9`).
   - **Corporation & Bank/Banker:** Corporation includes RBI, SBI, and nationalised banks (1970/1980) *(2026 Act drops old "subsidiary bank")* (`C17.1f2`). Bank/banker includes banking companies/corporations, any financial-sector entity notified by **Central Government u/s 4** *(old 1891 Act: State Govt for partnerships/individuals keeping 3 books)*, AND **post office savings bank / money order office** (`C17.1f3`, `C17.1f8`, `C17.1f11`).
   - **Bankers' books (`s. 2`):** Ledgers, day-books, cash-books, account books, and all ordinary-course records — **written/physical OR electronic/digital**, stored **onsite, offsite, on a virtual or cloud location, or at a back-up/disaster recovery site**; aligned with BNSS 2023, BSA 2023, IT Act 2000, A&C Act 1996 (`C17.1f4`, `C17.1f10`).
   - **Legal proceeding:** Includes evidence-taking inquiries, **arbitration**, and **police investigations under BNSS 2023** (`C17.1f5`).
   - **Judge trap:** The 2026 Act speaks only of **"the Court"**; under the repealed **1891 Act**, **"Judge" meant only a Judge of a High Court** (`C17.1f6`).
2. **Certifying physical books (First Schedule) vs electronic/digital books (Second Schedule & s. 7)** — *Link: Now Imran holds both a paper ledger and a CBS printout — how does Kumaradhara Bank certify each?* — *Asked often: teach slowly with the 1-vs-3 certificate 2026 shift.*
   - **Physical/written books (First Schedule, s. 3):** Standardised certificate confirming true copy from an ordinary book made in usual course and still in bank custody (or destroyed in usual course after copy made); dated and signed manually or via digital/electronic signature (IT Act 2000) by the **branch head, office head, or duly authorised officer** with name & designation *(replaces old 1891 Act "principal accountant or manager")* (`C17.1f7`, `C17.2f4`).
   - **Electronic/digital books (Second Schedule, ss. 3, 6, 7):** Needs **ONE standardised Second Schedule certificate** (replacing old 1891 Act's 3-certificate `s. 2A` structure!), signed by branch head/office head/authorised officer (`C17.2f1`, `C17.2f3`, `C17.2f4`).
   - **Section 7 statutory conditions (`s. 7(1)(a)–(i)`):** System in regular use, ordinary-course entry, system working properly (now inside the single Second Schedule certificate!), true copy, authorised persons with safeguards, safe transfer to removable media, no tampering, and **protection against cyber risk** (plus any Central Govt additions) (`C17.2f2`, `C17.2f3`, `C17.2f5`).
3. **Evidentiary value — prima facie only, and the Chandradhar Goswami corroboration rule** — *Link: Fathima warns Imran — once certified, does the printout automatically win the recovery suit by itself?* — *Asked often: teach slowly with the Supreme Court case.*
   - A **certified copy** (`s. 2(1)(c)` of 2026 Act) is received as **prima facie evidence** of the existence of the entry in all legal proceedings — **not conclusive proof**, so the borrower may rebut it (`C17.3f1`, `C17.3f3`, `C17.3f5`).
   - Admissible **only to the same extent as the original entry** itself is admissible by law, and not further or otherwise (`C17.3f2`, `C17.3f4`).
   - **Landmark SC rule — *Chandradhar Goswami v. Gauhati Bank Ltd.* (AIR 1967 SC 1058):** Mere entries in bank books of account (even certified!) are **not sufficient alone** to charge a person with liability; **independent corroborative evidence** (loan agreement, disbursement voucher, etc.) is mandatory (`BSA 2023 s. 28`, formerly IEA s. 34) (`C17.3f6`).
4. **Protecting non-party banks from routine summons — special cause (s. 8) & SP-rank police rule (s. 11)** — *Link: What if two traders fight a private lawsuit in Raichur where Kumaradhara Bank is NOT a party, and one summons Savitri as a witness?* — *Asked inside MCQs: teach clearly with the 3 new 2026 statutory grounds.*
   - When the bank is **not a party**, no bank officer can be compelled to produce bankers' books OR appear as a witness unless the Court orders for **special cause** (reasons recorded in writing under `s. 8`; old `s. 5`) (`C17.4f1`, `C17.4f2`).
   - **2026 Act codifies 3 exact "special cause" grounds (`s. 8(2)`):** (a) accuracy/genuineness of entry is doubtful, (b) regularity of record-keeping is interrupted, or (c) the bank failed to comply with a `s. 9` inspection/production order (`C17.4f4`).
   - **Police investigation (`s. 11`, old `s. 8`):** Order under ss. 8, 9, or 10 means an order of a police officer **not below the rank of Superintendent of Police (SP)** (or another officer named by the employing Government) (`C17.4f3`).
5. **Court inspection & production orders — the 3-clear-days rule and bank's options (s. 9)** — *Link: If a Court DOES order inspection of a customer's account, how much notice must Kumaradhara Bank get?* — *Asked very often (6 questions!): teach slowly with the holiday-exclusion calendar sum.*
   - Court may let a party inspect/copy entries or order the bank to supply certified copies within a stated time, plus a further certificate that **no other relevant entries exist** (signed by branch head/office head/authorised officer) (`C17.5f3`).
   - Order under `s. 8` or `s. 9` (old `s. 5` or `6`) may be made with or without summoning the bank, and **must be served at least 3 clear days (excluding bank holidays) before compliance** (`C17.5f1`, `C17.5f4`).
   - **Before the deadline**, the bank may either **offer to produce the books at trial** OR give **notice to show cause** against the order (once show-cause notice is given, the order cannot be enforced without a further court order) (`C17.5f2`).
6. **Costs against/for a bank (s. 10) and new good-faith immunity (s. 13)** — *Link: Who pays the expenses of copying and attending court, and can a customer sue Savitri for obeying a valid order?* — *Never asked standalone: 2 crisp lines + card.*
   - **Costs (`s. 10`, old `s. 7`):** At the Court's discretion; a bank (even when not a party) pays costs **only for its own fault or improper delay** (`C17.6f1`, `C17.6f3`). Executable as a **money decree** by a designated Civil Court without stripping the original Court's inherent enforcement powers (`s. 10(4)`) (`C17.6f2`, `C17.6f4`, `C17.6f5`).
   - **New in 2026 Act (`s. 13`):** No suit, prosecution, or legal proceeding lies against any person for anything done **in good faith** under the Act (`C17.6f6`).

## 4. Confusions (5 pairs + 1-line test)

1. **Who repealed the 1891 Act?** *Test:* Repealed by the **Bankers' Books Evidence Act, 2026 (w.e.f. 1 Oct 2026)** — NOT by the Bharatiya Sakshya Adhiniyam, 2023.
2. **3 certificates (old s. 2A) vs 1 Second Schedule certificate (2026 Act) & who signs:** *Test:* 2026 Act needs **one** Second Schedule certificate (covering s. 7 + cyber risk) signed by **branch head / office head / authorised officer** (replacing old 3 certificates & "principal accountant or manager").
3. **Prima facie evidence vs Conclusive proof:** *Test:* A certified copy is only **prima facie** evidence; under *Chandradhar Goswami*, independent corroboration is mandatory to prove liability.
4. **"Judge" (old 1891 Act) vs "the Court" (2026 Act) & Police rank:** *Test:* Old 1891 Act "Judge" = **High Court Judge**; in police investigations (`s. 11`), order must come from **SP rank or above**.
5. **3 clear days calculation:** *Test:* Exclude the day of service, the compliance day, AND all **bank holidays** in between.

## 5. Mind Map (max 4 words per leaf)

- **Centre:** Bankers' Books Act 2026
  - **Scope & Definitions**
    - In force 1-Oct-2026
    - Repeals 1891 Act
    - Covers cloud/offsite/DR records
    - Includes Post Office banks
    - Central Govt extends (s.4)
    - Legal proceeding: arbitration, BNSS
    - Old 'Judge': HC Judge
  - **Certification & Proof**
    - Sch.1: physical; Sch.2: digital
    - One digital certificate (s.7)
    - Cyber-risk security required
    - Branch/office head/authorised signs
    - Prima facie, not conclusive
    - Chandradhar: corroboration required
  - **Summons & Inspection**
    - Non-party officer protected (s.8)
    - 3 statutory special-cause grounds
    - Police: SP rank minimum
    - 3 clear days notice
    - Excludes bank holidays
    - Show-cause pauses enforcement
    - 'No other entries' certificate
  - **Costs & Shield**
    - Bank pays only fault/delay
    - Executable as money decree
    - Original court keeps powers
    - s.13: good-faith immunity (new)

## 6. Sums (basic calculator / calendar, worked twice)

**Counting 3 Clear Days Excluding Bank Holidays (s. 9):** A court inspection order is served on a Raichur branch on **Thursday, 12 November**. Saturday (14 Nov) is a second-Saturday bank holiday and Sunday (15 Nov) is a bank holiday. What is the **earliest valid compliance date**?

- **Pass 1 (day-by-day forward count):**
  - Thu 12 Nov = Service day (excluded).
  - Fri 13 Nov = Clear working day **1**.
  - Sat 14 Nov & Sun 15 Nov = Bank holidays (excluded).
  - Mon 16 Nov = Clear working day **2**.
  - Tue 17 Nov = Clear working day **3**.
  - Earliest compliance date = **Wednesday, 18 November**.
- **Pass 2 (reverse check):** Between 12 Nov and 18 Nov lie 5 calendar days (13, 14, 15, 16, 17); subtract 2 bank holidays (14, 15) = **3 clear days**. Confirmed: **Wednesday, 18 November**.

## 7. Case (5 marks, lawful, fresh names) & 5 Past-Exam Style Questions

**Case (5 marks):** In November 2026, Biswajit Panda sues Kalinga Hardware Distributors in a Cuttack civil court over a commercial dispute; Mahanadi Mercantile Bank is **not** a party. Biswajit obtains a court order on Monday (with Tuesday being a notified bank holiday) directing branch head Subhashree Mohanty to allow inspection of Kalinga's cloud-hosted CBS account on Thursday. Meanwhile, in a separate police inquiry under BNSS 2023, Sub-Inspector Ranjan Swain directly sends a written order demanding Mahanadi Mercantile Bank's ledger copies. Separately, in Mahanadi Mercantile Bank's own recovery suit against a defaulting borrower, the bank submits ONLY a Second Schedule certified printout with no loan agreement or disbursement voucher.

1. Can Mahanadi Mercantile Bank object to Thursday compliance for the Monday inspection order?
   - *Answer:* Yes. Excluding Monday (service day) and Tuesday (bank holiday), only Wednesday is a clear working day before Thursday — fewer than the mandatory **3 clear days excluding bank holidays** (`s. 9`). The bank may give show-cause notice before the deadline, pausing enforcement until a further order.
2. Are cloud-hosted CBS records covered as "bankers' books" under the 2026 Act, and how many certificates are needed?
   - *Answer:* Yes, `s. 2` expressly covers electronic/digital records on a **virtual or cloud location**, and only **one Second Schedule certificate** (confirming `s. 7` conditions incl. cyber-risk security) signed by Subhashree Mohanty (branch head) is required.
3. Is Sub-Inspector Ranjan Swain's direct written order valid under s. 11?
   - *Answer:* No. In a police investigation, an order under ss. 8–10 must come from an officer **not below the rank of Superintendent of Police (SP)** (such as SP Debashish Patnaik) or an officer named by the employing Government.
4. Since Mahanadi Mercantile Bank is not a party to Biswajit's suit, on what statutory grounds can the court compel Subhashree to appear personally as a witness?
   - *Answer:* Only for **special cause** with reasons recorded in writing under `s. 8(2)`: (a) doubtful accuracy/genuineness, (b) interrupted regularity of record-keeping, or (c) failure to comply with a `s. 9` order.
5. Can Mahanadi Mercantile Bank win its own recovery suit solely on the certified CBS printout without any other proof?
   - *Answer:* No. Under *Chandradhar Goswami v. Gauhati Bank Ltd.* (and `BSA 2023 s. 28`), a certified copy is only **prima facie** evidence; independent corroborative evidence is mandatory to charge liability.

**5 Past-Exam Style Questions (on points the case does not touch):**

1. *(Old 1891 trap)* Under the repealed Bankers' Books Evidence Act, 1891, what did the term "Judge" specifically mean, and how does the 2026 Act change it? → *Answer: Under the 1891 Act, "Judge" meant only a Judge of a High Court; the 2026 Act speaks only of "the Court".*
2. *(Scope trap)* Does the Bankers' Books Evidence Act, 2026 cover a Post Office Savings Bank and a Money Order Office, and who can extend the Act to other financial-sector entities? → *Answer: Yes, both are included; under s. 4, the **Central Government** may extend the Act by notification to any financial-sector entity.*
3. *(Costs trap)* A non-party bank causes improper delay in complying with a valid s. 9 inspection order. Can the court award costs against the non-party bank, and how is that cost order enforced? → *Answer: Yes (s. 10: bank pays costs for its own fault or improper delay), enforceable as a **money decree** through a designated Civil Court without stripping the original Court's inherent powers.*
4. *(Good-faith immunity)* Which new protection did Section 13 of the Bankers' Books Evidence Act, 2026 introduce that was absent in the 1891 Act? → *Answer: Statutory good-faith immunity — no suit, prosecution, or legal proceeding lies against any person for anything done in good faith under the Act.*
5. *(Pending case savings)* A civil suit involving bank records was instituted in May 2026 (before 1 October 2026). Which Act governs it after 1 October 2026? → *Answer: Under s. 16(2)(e) of the 2026 Act, a proceeding started under the 1891 Act continues under the 1891 Act.*

## 8. Homework

- **Question:** Suppose Shivappa and Kumaradhara Bank want to settle a Rs 14 lakh overdue claim quickly without fighting a long suit in court — can they take it to a Lok Adalat, and if they sign a settlement there, can either side appeal later? *(Answered in C25's opening story.)*

## Machine-Checked Coverage Table (C24)

```
lesson,step,fids,qids
C24,1,C17.1f1 C17.1f2 C17.1f3 C17.1f4 C17.1f5 C17.1f6 C17.1f8 C17.1f9 C17.1f10 C17.1f11,C17.1-1 C17.1-2 C17.1-3 C17.1-4 C17.1-5
C24,2,C17.1f7 C17.2f1 C17.2f2 C17.2f3 C17.2f4 C17.2f5,C17.3-5 C17.3-6
C24,3,C17.3f1 C17.3f2 C17.3f3 C17.3f4 C17.3f5 C17.3f6,C17.3-1 C17.3-2 C17.3-3 C17.3-4
C24,4,C17.4f1 C17.4f2 C17.4f3 C17.4f4,
C24,5,C17.5f1 C17.5f2 C17.5f3 C17.5f4,C17.4-1 C17.5-1 C17.5-2 C17.5-3 C17.5-4 C17.5-5
C24,6,C17.6f1 C17.6f2 C17.6f3 C17.6f4 C17.6f5 C17.6f6,
```

---

## Part 1 End Notes (C23 & C24)

- **Needs something taught later?** Neither C23 nor C24 depends on later classes (C23 closes the C18–C23 IBC arc; C24 is self-contained).
- **Too full or too thin?**
  - **C23 (37 facts, 19 questions) — SLIGHTLY FULL (>35 facts):** If splitting, split at **Steps 1–4 (liquidation order, 2026 liquidator rules, avoidable transactions, s. 52 security choice)** and **Steps 5–7 (s. 53 waterfall + sum, dissolution/omitted Fast Track/CIIRP, s. 59 voluntary liquidation)**.
  - **C24 (36 facts, 17 questions) — SLIGHTLY FULL (>35 facts):** If splitting, split at **Steps 1–3 (2026 Act scope, First/Second Schedule certificates, prima facie & Chandradhar)** and **Steps 4–6 (non-party protection/SP rule, 3-clear-day inspection orders, costs & s. 13 immunity)**.
- **NUMBERS WE ADDED (Part 1):**
  - **C23 (illustrative waterfall sum only):** Rs 56 crore total realisation; Rs 6 cr costs; Rs 20 cr workmen; Rs 80 cr relinquished secured; Rs 10 cr employees; Rs 15 cr unsecured FCs; Rs 12 cr GST.
  - **C24 (illustrative calendar sum only):** Service Thu 12 Nov, holidays Sat 14 & Sun 15 Nov → earliest compliance Wed 18 Nov. (No new figures added to Krishna Rice Mills' core `story.md` loan.)
