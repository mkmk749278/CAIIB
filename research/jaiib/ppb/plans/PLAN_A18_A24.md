# JAIIB PPB Class Plans — Part 1 (Confirmation Table + A18 & A19)

*Series: Keerthana's first year in a branch — **Kadamba Bank, Hosapete branch** (near bus stand & market; farmers, shop owners, students, pensioners, two small factories).*  
*Characters: **Keerthana** (23, botany graduate, asks beginner questions, makes beginner mistakes first) · **Thimmaiah** (30 years at counter, dry humour, sometimes cites an old rule) · **Gowri** (calm branch manager, asks "what could go wrong for the customer, and for us?" before naming a rule).*  
*Learners: Tired bank officers studying on a phone at night, non-commerce background, first attempt.*

---

## 14-File Confirmation Table (A18–A24)

| Lesson | Syllabus Scope | Facts File | Fact Rows | Last `fid` | Questions File | Question Rows | Last `qid` | Status |
| :---- | :---- | :---- | ----: | :---- | :---- | ----: | :---- | :---- |
| **A18** | A15.5–A15.9 | `ppb_A18_facts.csv` | 28 | `N3-17` | `ppb_A18_questions.csv` | 38 | `PPB-1533` | Verified |
| **A19** | A15.10–A15.14 | `ppb_A19_facts.csv` | 34 | `FA3-112` | `ppb_A19_questions.csv` | 47 | `PPB-1560` | Verified |
| **A20** | A16.1–A16.4 | `ppb_A20_facts.csv` | 25 | `N3-32` | `ppb_A20_questions.csv` | 27 | `PPB-1571` | Verified |
| **A21** | A18.1 A18.2 A18.5 A18.6 A18.7 A19.1 A19.2 A19.3 C7.13 | `ppb_A21_facts.csv` | 38 | `FC-227` | `ppb_A21_questions.csv` | 22 | `PPB-1619` | Verified |
| **A22** | A20.1–A20.10 | `ppb_A22_facts.csv` | 49 | `FA4-131` | `ppb_A22_questions.csv` | 14 | `PPB-0438` | Verified |
| **A23** | A20.11–A20.18 | `ppb_A23_facts.csv` | 34 | `FA4-164` | `ppb_A23_questions.csv` | 6 | `PPB-1631` | Verified |
| **A24** | A21.1–A21.13 | `ppb_A24_facts.csv` | 64 | `FA4-224` | `ppb_A24_questions.csv` | 21 | `PPB-1643` | Verified |

---

# Class Plan A18 — Electronic Payments: NEFT, RTGS, DBT/EBT, Mobile Banking & Small PPIs (A15.5–A15.9)

### 1. Goal & Opening

- **Goal:** Choose the right electronic payment rail (NEFT, RTGS, IMPS, UPI, NACH/APB, USSD `*99#`, Small PPI), quote its exact limit, settlement cycle, tracking code, and charges, and handle unauthorised electronic transaction liability at the counter.  
- **Opening (Kadamba Bank, Hosapete):** Answering the previous class's bridge question (*"How do we move money faster than paper cheques?"*), a Hosapete grain trader rushes to Keerthana's counter at 4:45 PM. He needs to pay ₹3.20 lakh to a supplier in Bengaluru **today** before the lorry leaves, and a second small bill of ₹45,000 in cash (no account). Keerthana wonders if NEFT shuts at 5 PM. Thimmaiah grumbles, *"Back in my day, both NEFT and RTGS closed early and didn't run on Sundays!"* Gowri stops them: *"Before picking a button, ask: how fast must it settle, how big is it, is it cash or account, and what goes wrong if money doesn't reach?"*  
  - Plain visible words introduced once: **credit-push** (you push money out from your phone/slip; the receiver cannot yank it out), **UTR / RRN** (the tracking number printed on the payment receipt slip), **IFSC** (the 11-character postal pin-code of a bank branch), **batch / DNS** (clearing cheques/orders in bundles every 30 minutes), **gross / RTGS** (sending each big order one-by-one immediately, no waiting for a bundle).

### 2. Steps

1. **Step 1 — NEFT: The 24x7 Half-Hourly Workhorse (`A15.5`):** Because the trader's ₹45,000 cash payment doesn't need instant gross settlement, we start with NEFT. `FA3-76` (24x7x365 since Dec 16, 2019; 48 half-hourly batches from 00:30 to 00:00 — *old trap: Thimmaiah's 23 hourly daytime batches*), `FA3-77` (no RBI min/max for account holders; **₹50,000 walk-in cash cap**, same cap noted for Indo-Nepal), `FA3-78` (inward free; online outward free for SB w.e.f. Jan 1, 2020; branch outward caps: ₹2.50 up to ₹10k, ₹5 >₹10k–₹1L, ₹15 >₹1L–₹2L, ₹25 >₹2L + GST), `FA3-79` (credit/return within 2 hours of batch settlement + N10 positive confirmation; 11-character IFSC: 4 alpha bank + `0` + 6 branch; credited solely on account number with free beneficiary name look-up), `N3-9` (one-way credit-push; **16-character UTR**; message codes **N06** outward, **N07** return, **N10** confirmation; **R41** customer RTGS, **R42** interbank RTGS). *Hook:* **"N-06 goes out, N-07 comes back, N-10 says it landed; 16-char UTR, 48 half-hours."**  
2. **Step 2 — RTGS: Instant Big-Ticket Settlement (`A15.6`):** The ₹3.20 lakh Bengaluru payment *cannot* wait for a half-hourly batch—so we step up to RTGS. `FA3-80` (continuous, individual, real-time gross settlement without netting; final & irrevocable; 24x7x365 since Dec 14, 2020 — *old trap: daytime working-day cut-offs*), `FA3-81` (minimum **₹2,00,000**, no upper ceiling; **22-character UTR**), `FA3-82` (credit within **30 minutes** or return within **1 hour**/end of day; **automatic delay compensation at Repo Rate + 2%** — customer need not claim), `FA3-83` (inward free; outward caps: **₹25** for ₹2L–₹5L, **₹50** above ₹5L + taxes; free online for SB if offered), `N3-10` (NG-RTGS uses **ISO 20022** messaging standard — do not confuse with ISO 27001).  
   - *Link to settlement cycles:* Gowri shows Keerthana the back-office screen for how UPI rides on RTGS. `N3-11` (UPI processes **10 AUTH settlement cycles** per day through RTGS + **2 separate dispute cycles DC1 & DC2**, i.e., 12 total cycles, w.e.f. Nov 3, 2025).  
   - *Link to IMPS tracking code:* Keerthana checks a receipt with a 12-digit code instead of 16 or 22. `N17-1` (under NPCI IMPS Consolidated Circular dated Oct 31, 2026, each IMPS transaction uses a **12-digit RRN**, initiated via mobile banking, internet banking, ATM, branch, SMS, IVR, or USSD).  
3. **Step 3 — Government Subsidies & Bulk Rails: DBT, EBT & NACH/APB (`A15.7`):** Next morning, a Hosapete farmer asks why his subsidy arrived in his account automatically without a NEFT UTR. Link from one-to-one credit-push to **one-to-many** government transfers. `FA3-84` & `N3-12` (pilot **"One District – One Bank"** model failed financial inclusion → RBI directed convergence with **Financial Inclusion Plans [FIP]** for villages >2,000 population under Service Area Approach: *"One District – Many Banks – One Leader Bank"*), `FA3-85` (zero-balance DBT/EBT/scholarship accounts segregated in CBS; **2-year non-operation inoperative rule does NOT apply**), `FA3-86` (**NACH Credit / Aadhaar Payment Bridge [APB]** sends 1-to-many DBT/EBT credits directly into **Aadhaar-seeded** accounts—NOT PAN-seeded).  
4. **Step 4 — Mobile Banking, IMPS, MMID & Feature-Phone `*99#` (`A15.8`):** The trader's son prefers sending smaller shop payments on his phone, while an older farmer has a keypad GSM phone with no internet. `FA3-87` (RBI removed earlier ₹50,000/day cap on mobile banking — *old: Dec 22, 2011*; banks set Board-approved limits), `FA3-88` (IMPS per-transaction limit **₹5 lakh** across channels — *old: ₹2 lakh*; **₹5,000** cap on SMS/IVR), `FA3-89` (SMS alert charges strictly on **actual usage basis**, never flat fee), `N3-13` (transactional mobile/digital banking needs **prior RBI approval** — historically via DPSS; under 2025 Directions w.e.f. Jan 1, 2026, **view-only needs no prior approval**), `N3-14` (**MMID** = **7-digit** code: first 4 bank + last 3 account; issued per linked account for IMPS mobile-number transfers), `N3-15` (USSD short code **`*99#`** / NUUP works without internet on feature phones).  
   - *Trap test:* **NACH** is bulk clearing, *not* a retail mobile banking app rail (`PPB-0375`).  
5. **Step 5 — Unauthorised E-Transactions, NPCI Rails & Small PPIs (`A15.9`):** Keerthana asks: *"What if the trader's phone is hacked tonight and money vanishes?"* Gowri walks through liability first, then wallets and other rails. `FA3-90` (third-party breach: **zero liability** if reported in **3 working days**; **4–7 working days** capped at **₹5,000** BSBD / **₹10,000** other SB, PPI, MSME, CC ≤₹5L / **₹25,000** CC >₹5L & other CC-OD; >7 working days per Board policy; bank negligence/fraud always zero), `FA3-91` (**shadow reversal** within **10 working days**, final resolution **90 days**, burden of proof on bank). *(Note future change line: `COMING` Jan 1, 2027 — 5 calendar days zero liability, 85%/₹25,000 cap on ≤₹50,000 gross loss, 45/60 calendar days resolution, 5-day CC shadow reversal.)*  
   - *Link to everyday retail rails & wallets:* `FA3-92` (BBPS rebranded **Bharat Connect**; **Gift PPI** cap **₹10,000**; **PPI-MTS** cap **₹3,000**), `FA3-93` (NPCI rails: **UPI**, **AePS** [Aadhaar biometric], **NACH**, **NETC/FASTag** [RFID]), `N3-16` & `N3-17` (**Small PPI**: max loading **₹10,000/month** & **₹1,20,000/FY**; max outstanding balance **₹10,000**; max monthly debit **₹10,000**; no cash withdrawal/fund transfer; convert to full-KYC within **24 months**; Full-KYC PPI outstanding cap **₹2,00,000**).

### 3. Depth

| Step | Syllabus | Frequency (Past Papers) | Depth Plan |
| :---- | :---- | :---- | :---- |
| Step 1 — NEFT | `A15.5` | **Asked often** (`PPB-0356` ×8, `PPB-0354` ×6, `PPB-1524` ×6, `PPB-0349` ×5) | **Slow + example:** Contrast 48 batches, ₹50k walk-in cash cap, SB online free, N06/N07/N10, 16-char UTR vs RTGS 22-char. |
| Step 2 — RTGS + UPI Cycles | `A15.6` | **Asked very often** (`PPB-0364` ×20, `PPB-0358` ×12, `PPB-0359` ×9, `PPB-0366` ×7, `PPB-0368` ×5) | **Slow + example + sum:** Min ₹2L, 22-char UTR, ISO 20022, 30-min/1-hr TAT, Repo+2% auto penalty, 10 AUTH + 2 DC cycles, plus worked net-position sum (`PPB-1526`). |
| Step 3 — DBT / EBT / NACH | `A15.7` | **Asked occasionally** (`PPB-1530` ×2; others ×1) | **1–2 clear lines each:** Pilot-to-FIP shift, Aadhaar (not PAN) seeding, 2-year inoperative exemption, 1-to-many APB. |
| Step 4 — Mobile / IMPS / MMID / USSD | `A15.8` | **Asked often** (`PPB-0377` ×11, `PPB-0372` ×7, `PPB-0373` ×5, `PPB-0375` ×4, `PPB-0371`/`0374`/`0376` ×3) | **Slow + phone-screen example:** Drill 7-digit MMID, `*99#`, ₹5L IMPS (₹5k SMS/IVR), DPSS/RBI approval, and NACH exclusion. |
| Step 5 — Unauth Txns, NPCI, Small PPI | `A15.9` | **PPIs asked often** (`PPB-0379` ×5, `PPB-0380` ×4); **FA3-90–93 never asked directly in A18 Qs** | **Slow on Small PPI** (₹10k/₹1.2L/24-mo); **crisp 1-line cards** for `FA3-90`, `FA3-91`, `FA3-92`, `FA3-93` (do not skip—zero-liability table is prime future exam material). |

### 4. Confusions

1. **NEFT UTR vs RTGS UTR vs IMPS/UPI RRN:** Test = *"How many characters on the receipt?"* → **NEFT = 16**, **RTGS = 22**, **IMPS/UPI = 12 (RRN)**.  
2. **ISO 20022 vs ISO 27001:** Test = *"Moving money or locking servers?"* → **ISO 20022** = NG-RTGS messaging format; **ISO 27001** = information security.  
3. **One District–One Bank vs FIP Convergence (One District–Many Banks–One Leader Bank):** Test = *"Old failed pilot or today's rule?"* → Pilot = One Bank; today = Many Banks + One Leader Bank under FIP.  
4. **NACH Credit (APB) vs NACH Debit vs Retail Mobile Rails:** Test = *"1-to-many bulk or single tap?"* → NACH Credit = 1-to-many subsidies/salaries; NACH Debit = many-to-1 EMIs; neither is a retail mobile transfer app like UPI/IMPS/NEFT.  
5. **Small PPI vs Full-KYC PPI:** Test = *"Can it send cash or hold >₹10,000?"* → Small PPI = **₹10k/mo load, ₹10k balance, ₹1.2L/FY**, no cash withdrawal/transfer (convert in 24 mo); Full-KYC = **₹2L** balance, transfers & cash allowed.

### 5. Mind Map

- **Centre:** Electronic Payments & Digital Rails (A18)  
  - **NEFT (A15.5)**  
    - 24x7, 48 batches  
    - Walk-in cash ₹50k  
    - SB online free  
    - 16-char UTR, N06/N07/N10  
    - 11-char IFSC (5th=0)  
  - **RTGS & Cycles (A15.6)**  
    - 24x7, no netting  
    - Min ₹2L, no max  
    - 22-char UTR, ISO 20022  
    - 30m credit, Repo+2%  
    - UPI: 10 AUTH + 2 DC  
  - **DBT / EBT (A15.7)**  
    - FIP replaces 1-Bank  
    - NACH Credit / APB  
    - Aadhaar seed (not PAN)  
    - No 2-yr freeze  
  - **Mobile / IMPS (A15.8)**  
    - No ₹50k day cap  
    - IMPS ₹5L (SMS ₹5k)  
    - MMID: 7 digits  
    - USSD: `*99#` no net  
    - Actual SMS charge  
    - RBI approval (txns)  
  - **Liability & PPIs (A15.9)**  
    - 3d: ₹0; 4–7d: 5k/10k/25k  
    - 10d shadow; 90d solve  
    - Small PPI: 10k / 1.2L  
    - Gift ₹10k; MTS ₹3k  
    - Bharat Connect (BBPS)

### 6. Sums

**Type: RTGS Net Settlement Position with Failed Transaction (Sum Family 13 — `PPB-1526`).**

- **Scenario (own numbers):** A branch receives **₹6.00 crore** in inward RTGS messages, sends **₹3.50 crore** in outward RTGS messages, and **₹40 lakh (₹0.40 crore)** fails.  
- **What the examiner leaves out on purpose:** Which side failed (**inward** vs **outward**) and the sign rule! (Also remember: RTGS still settles each payment *grossly* without netting; net position is only for checking the bank's end-of-day RBI account movement.)  
- **Basic 4-function calculator recipe (`+ − × ÷`):** Convert everything to crore first (`40 lakh ÷ 100 = 0.40 cr`).  
  1. **Worked slowly:**  
     - Net before failure = `Inward − Outward` = `6.00 − 3.50` = **`+₹2.50 crore` net credit**.  
     - *Case A — If the ₹0.40 cr failure is **INWARD*** (expected money did NOT come in): `2.50 − 0.40` = **`+₹2.10 crore` net credit**. (Check: `(6.00 − 0.40) − 3.50 = 2.10`.)  
     - *Case B — If the ₹0.40 cr failure is **OUTWARD*** (money we sent bounced back): `2.50 + 0.40` = **`+₹2.90 crore` net credit**. (Check: `6.00 − (3.50 − 0.40) = 2.90`.)  
  2. **Worked fast:** `6 − 3.5 = 2.5 cr` → inward fail *subtracts* (`2.5 − 0.4 = 2.1 cr`); outward fail *adds* (`2.5 + 0.4 = 2.9 cr`).

### 7. Case & 5 Questions

**Case (5 marks — *Sahyadri Cooperative Bank, Shivamogga branch* — completely different bank, town, and people):**  
Meenakshi, a spice exporter in Shivamogga, walks into Sahyadri Cooperative Bank's counter on a Sunday evening. She wants to transfer **₹1.80 lakh** immediately to a pepper grower in Madikeri using RTGS, and **₹3.50 lakh** using IMPS through the bank's mobile app. Later that night, her husband Ramesh logs into the branch's small-value wallet (**Small PPI**, minimum details, non-cash reloadable) to check why his **₹12,000** monthly reload failed, and calls the helpline asking if he can transfer ₹5,000 from it to Meenakshi's bank account.

2. Can Meenakshi use RTGS for **₹1.80 lakh** on Sunday? *(No — RTGS runs 24x7x365, but the minimum amount is **₹2,00,000**; ₹1.80 lakh must go via NEFT/IMPS/UPI.)*  
3. Can she send **₹3.50 lakh** via IMPS on the mobile app? *(Yes — IMPS limit is **₹5 lakh** per transaction on mobile banking; only SMS/IVR is capped at **₹5,000**.)*  
4. What tracking reference code length will she receive if she later sends **₹2.50 lakh** via RTGS vs **₹1.80 lakh** via NEFT? *(**22 characters** for RTGS UTR; **16 characters** for NEFT UTR.)*  
5. Why did Ramesh's **₹12,000** reload fail on his Small PPI, and can he send ₹5,000 to Meenakshi's bank account? *(Small PPI monthly loading and max balance are capped at **₹10,000** [₹1,20,000/FY]; cash withdrawal and funds transfer are **prohibited** on Small PPIs.)*  
6. If a third-party hacker steals ₹18,000 from Meenakshi's regular savings account and she reports it on **working day 5**, what is her maximum liability? *(**₹10,000** cap for regular savings accounts reported within 4–7 working days; bank must give shadow reversal within **10 working days**.)*

**5 Past-Exam Style Questions (points NOT covered by the case above):**

1. A bank delays crediting an inward RTGS transfer beyond **30 minutes** without returning it. What compensation is payable, and does the customer have to apply for it?  
   *Ans:* **Automatic compensation at Repo Rate + 2%** (no customer claim needed) (`FA3-82`).  
2. Effective November 3, 2025, how are UPI interbank settlements and disputes separated inside RTGS?  
   *Ans:* **10 daily AUTH settlement cycles** (Cycles 1–10) plus **2 separate dispute cycles** (**DC1 & DC2**, Cycles 11–12) (`N3-11`).  
3. Under the Electronic Benefit Transfer (EBT) scheme, which older pilot model was replaced, and what identifier must be seeded for NACH Credit / APB subsidies?  
   *Ans:* *"One District – One Bank"* pilot was replaced by **FIP convergence** (*"One District – Many Banks – One Leader Bank"* under Service Area Approach); requires **Aadhaar seeding** (not PAN) (`FA3-84`, `FA3-86`, `N3-12`).  
4. Which code identifies a customer's account for mobile-number IMPS transfers, how many digits does it have, and which short code works on feature phones without internet?  
   *Ans:* **MMID (7 digits: 4 bank + 3 account)**; feature-phone USSD short code **`*99#`** (NUUP) (`N3-14`, `N3-15`).  
5. Under NEFT SFMS/ISO message codes, match: outward customer payment, return message, positive confirmation, and interbank RTGS transfer.  
   *Ans:* Outward NEFT = **N06**, return = **N07**, positive confirmation = **N10**, interbank RTGS = **R42** (customer RTGS = **R41**) (`N3-9`).

### 8. Homework (Bridge to A19)

*"After moving his shop's payments online, a Hosapete jeweller asks Keerthana: 'My cash is safe in NEFT/RTGS, but where can I keep my family's gold and property deeds at Kadamba Bank—and if a flood hits the branch, does the bank pay me back?'"*

### Machine-Checked CSV Table — A18

```
lesson,step,fids,qids
A18,Step1_NEFT,FA3-76 FA3-77 FA3-78 FA3-79 N3-9,PPB-0348 PPB-0349 PPB-0351 PPB-0352 PPB-0353 PPB-0354 PPB-0356 PPB-1524
A18,Step2_RTGS_Cycles,FA3-80 FA3-81 FA3-82 FA3-83 N3-10 N3-11 N17-1,PPB-0358 PPB-0359 PPB-0361 PPB-0362 PPB-0363 PPB-0364 PPB-0366 PPB-0367 PPB-0368 PPB-1525 PPB-1526 PPB-1527
A18,Step3_DBT_EBT,FA3-84 FA3-85 FA3-86 N3-12,PPB-0369 PPB-0370 PPB-1528 PPB-1529 PPB-1530
A18,Step4_Mobile_IMPS,FA3-87 FA3-88 FA3-89 N3-13 N3-14 N3-15,PPB-0371 PPB-0372 PPB-0373 PPB-0374 PPB-0375 PPB-0376 PPB-0377 PPB-1531 PPB-1532
A18,Step5_Liability_PPI,FA3-90 FA3-91 FA3-92 FA3-93 N3-16 N3-17,PPB-0378 PPB-0379 PPB-0380 PPB-1533
```

**CHECK notes (A18):**

- `PPB-0358` & `PPB-1524`: Source CSVs flag conflicting coaching notes claiming 16 digits for RTGS or 22 for NEFT; proven rule is **NEFT = 16**, **RTGS = 22**, **IMPS/UPI RRN = 12**.  
- `PPB-1532`: Marks AePS as accessible via "mobile banking" ("all of the above"), though AePS normally runs via BC/micro-ATM biometric devices; teach with that nuance.  
- `FA3-90` / `FA3-91`: Note `COMING` change on Jan 1, 2027 (5 calendar days zero liability; 85%/₹25,000 cap on gross loss ≤₹50,000; 45/60 calendar days resolution; 5-day credit card shadow reversal). Today's active rule (3 working days / 10 working days / 90 days) governs.

---

# Class Plan A19 — Lockers, PMS, Merchant Banking, Agency & Govt Schemes, Service Charges (A15.10–A15.14)

### 1. Goal & Opening

- **Goal:** Apply safe deposit locker liability, break-open, and nomination rules; distinguish PMS and Merchant Banking 2026 norms; recall APY, SCSS, PMJJBY, PMSBY, and agency commission numbers; and apply fair service-charge rules.  
- **Opening (Kadamba Bank, Hosapete — directly answers A18 Homework):** Next morning, the Hosapete jeweller brings a velvet pouch of gold bangles and house deeds to Keerthana: *"My cash is safe in NEFT/RTGS, but where can I keep my family's gold and property deeds—and if a flood hits the branch, does the bank pay me back?"* Keerthana says, *"Of course we'll compensate you!"* Thimmaiah chuckles: *"In my old register, banks paid zero for anything—even burglary!"* Gowri steps in calmly: *"Both of you are half-wrong. First ask: who holds the key, what caused the loss, and what could go wrong for the customer and for us?"*  
  - Plain visible words introduced once: **lessor / lessee** (landlord renting out a locked steel box / tenant renting it), **dual-key** (bank's master key opens first, then customer's key), **underwriting** (bank promising to buy leftover shares if the public doesn't buy them all), **agency bank** (a bank acting as a paid counter-clerk for the Government), **intersol** (using a branch *other than* your home branch).

### 2. Steps

1. **Step 1 — Safe Deposit Lockers: Key Order, Deposit & Safeguards (`A15.10`):** Show the jeweller the locker room. `N3-18` (relationship = **Lessor–Lessee**, NOT Bailee–Bailor; **minors CANNOT hire independently** under s. 11 Contract Act; **dual-key order**: bank custodian's **master key FIRST**, then customer's key — `PPB-1536`), `FA3-94` (at allotment, optional **FD covering 3 years' rent + break-open charges** — CANNOT force existing holders or satisfactory operative account holders), `FA3-95` (**CCTV retained 180 days**, **SMS + email alert before end of day** of each visit, **2 months' notice + 2 newspapers** before relocating branch/locker), `FA3-96` (break-open triggers: **3 consecutive years unpaid rent** OR **7 years inoperative** even if rent paid → due notice + **bank officer + 2 independent witnesses + video recording**).  
2. **Step 2 — Locker Liability, Death & Nomination (`A15.10`):** Now answer the jeweller's flood question! `FA3-97`, `N3-19`, `N17-2` (**ZERO bank liability** for natural calamities/Acts of God—earthquake, flood, lightning, thunderstorm—OR **sole customer negligence** e.g. leaking liquid kept inside; **bank NEVER sells/cross-sells locker-contents insurance**; **100× prevailing annual rent cap** applies to fire, theft, burglary, robbery, dacoity, building collapse, or employee fraud — *old trap: Thimmaiah's "zero liability for everything"*), `FA3-98` (deceased-constituent claim settlement/communication within **15 calendar days**; delay penalty = **₹5,000/day** for lockers, **Bank Rate + 4% p.a.** for deposits; simplified threshold **₹15 lakh**).  
   - *Link to nomination & DigiLocker questions sitting in `A15.10`:* Surviving *"Either or Survivor"* joint hirer operates locker without succession certificate (`PPB-1535`); locker nomination under **s. 45ZE BR Act** allows **up to 4 successive nominees ONLY** w.e.f. Nov 1, 2025 (`PPB-1538`–`1541`; variation acknowledged in 3 working days; *old: 1 nominee single / 2 simultaneous joint*); **DigiLocker** (`PPB-0387`) gives paperless IT-Rules-2016 e-documents at par with physical originals for KYC.  
3. **Step 3 — Portfolio Management Services (PMS) & Wealth Advisory (`A15.11`):** Satisfied with his locker, the jeweller asks if Kadamba Bank can manage ₹60 lakh of his surplus in shares. `FA3-99` (under RBI Undertaking of Financial Services Directions, 2025, **NO departmental PMS from April 1, 2026**—only via **group entity** with prior RBI approval; *old: departmental allowed*), `FA3-100` (managed at **customer's risk**, **no guaranteed return**, **min 1-year** acceptance, cannot deploy in call money/bills/corporate lending; undeployed balances attract CRR/SLR), `FA3-101` (SEBI 2020: min net worth **₹5 crore**, min client ticket **₹50 lakh** [exempt accredited investors] — *old: ₹2 cr / ₹25 lakh*), `FA3-102` (no up-front fees, MF via **Direct Plans only**, up to **25% AUM** in unlisted securities, client report every **3 months**, grievance redressal **21 calendar days**, books **5 years**). Wealth management is delivered **face-to-face** balancing risk, return & liquidity (`PPB-1542`, `PPB-1544`).  
4. **Step 4 — Merchant Banking & Underwriting (`A15.12`):** One of Hosapete's two small factories wants to launch an IPO. `FA3-103` (SEBI amendment w.e.f. **Jan 3, 2026**: **Category I** = all permitted incl. main-board equity IPOs, min net worth **₹50 crore**; **Category II** = all except main-board equity public issues, min net worth **₹10 crore** — *old: single Cat I at ₹5 cr*), `FA3-104` (min **liquid net worth**: **₹12.50 cr Cat I / ₹2.50 cr Cat II**; total underwriting ≤ **20× liquid net worth** — *old: 20× total net worth*), `FA3-105` (no outsourcing core due diligence/offer docs; grievance **21 calendar days**; preserve records **8 financial years**; RBI-regulated entities use **SBU**), `FA3-106` (unlike PMS, **underwriting IS allowed departmentally or via subsidiary**), `N13-10` (SEBI ICDR Reg 32(1) main-board book-built IPO: **Reg 6(1)** = **RII ≥35%, NII ≥15%, QIB ≤50%**; **Reg 6(2)** = QIB ≥75%, NII ≤15%, RII ≤10%).  
5. **Step 5 — Agency Business & Government Social Security / Small Savings (`A15.13`):** Pensioners and farmers line up after lunch for government schemes. `FA3-107` (RBI Act **ss. 20, 21, 21A** banker to Govt; **s. 45** appoints eligible Agency Banks—**NOT** banks under PCA/moratorium), `FA3-108` (commission rates w.e.f. **Apr 1, 2025**: **₹40** physical receipt, **₹12** e-mode, **₹80** pension [cap 14 txns/pensioner/FY], **7 paise/₹100** other payments — *old: ₹40/₹9/₹75/6.5p*), `FA3-109` (claim within **60 calendar days** from quarter end — *old: 90 days*; split collection/accounting **75%:25%**; wrong claim penalty **Bank Rate + 2%**; QPX/e-Kuber cut-off **1800 hrs**).  
   - *4 flagship schemes taught side-by-side:*  
     - **APY** (`N3-20`, `N3-21`, `N13-11`, `N17-3`): Entry **18–40 yrs**, min **20 yrs** contribution, pension starts at **60**, **5 fixed slabs: ₹1,000 / ₹2,000 / ₹3,000 / ₹4,000 / ₹5,000** per month, PFRDA administered, **income-tax payers barred w.e.f. Oct 1, 2022**; historical Govt co-contribution **50% or ₹1,000/yr (whichever LOWER)** for 5 years only for early joiners (**June 1, 2015 – Mar 31, 2016**).  
     - **SCSS** (`N3-22`, `N17-4`): Max **₹30 lakh** (*old: ₹15 lakh before Apr 1, 2023*); age **60+** (**55** retired civilian / **50** retired Defence).  
     - **PMJJBY** (`N3-23`, `N3-24`, `N3-41`): Life cover (death **any cause**) **₹2 lakh**, age **18–50**, premium **₹436/yr** (*old: ₹330 before June 1, 2022*; pro-rata quarterly ₹436/₹342/₹228/₹114), **30-day lien**, cover **1 June – 31 May**.  
     - **PMSBY** (`N3-25`, `N3-26`): Accidental cover **₹2 lakh** death/full disability (**₹1 lakh** partial), age **18–70**, premium **₹20/yr** (*old: ₹12 before June 1, 2022*).  
6. **Step 6 — Crisp 1-Line Card: Service Charges (`A15.14` — Never Asked):** `FA3-110` (Board-approved, transparent, reasonable vs average cost), `FA3-111` (basic individual services: remittances **up to ₹10,000**, collections **below ₹10,000** — outside bundled products), `FA3-112` (**30 days' prior notice** before revision; no home vs non-home intersol discrimination; no cash-handling inside intersol charges).

### 3. Depth

| Step | Syllabus | Frequency (Past Papers) | Depth Plan |
| :---- | :---- | :---- | :---- |
| Steps 1 & 2 — Lockers | `A15.10` | **Asked very often** (`PPB-0381` ×11, `PPB-0385` ×8, `PPB-0384` ×7, `PPB-0383` ×6, `PPB-0387` ×5) | **Slow + counter cases:** Key order, 3-yr FD, 180-day CCTV, 3-yr/7-yr break-open, Act of God vs 100× rent, 15-day / ₹5k-day death claim, 4 successive nominees, DigiLocker card. |
| Step 3 — PMS | `A15.11` | **Asked occasionally** (`PPB-1544` ×2; others ×1) | **1 clear line each:** Apr 1, 2026 group-entity bar, ₹5 cr / ₹50L, 1-yr lock-in, Direct Plans, 21-day grievance. |
| Step 4 — Merchant Banking | `A15.12` | **Asked often** (`PPB-0393` ×8, `PPB-0392` ×4, `PPB-1547` ×2) | **Slow on 2026 update:** Cat I (₹50 cr / ₹12.50 cr liquid) vs Cat II (₹10 cr / ₹2.50 cr liquid), 20× liquid net worth, 8-yr records, ICDR Reg 32(1). |
| Step 5 — Agency & Govt Schemes | `A15.13` | **Asked very often** (`PPB-0395` ×8, `PPB-1555` ×5, `PPB-0401` ×4, `PPB-0397`/`0398`/`0402` ×3) | **Slow + comparison grid:** Side-by-side table for APY, SCSS, PMJJBY, PMSBY + 2025 agency commission card. |
| Step 6 — Service Charges | `A15.14` | **Never asked** (0 Qs) | **Crisp 1-line card** covering ₹10k basic services, no bundling, 30-day notice. |

### 4. Confusions

1. **Act of God / Customer Negligence vs Bank-Liable Loss (Lockers):** Test = *"Did nature/customer cause it, or fire/theft/staff?"* → Nature/customer = **₹0**; fire/theft/burglary/robbery/dacoity/collapse/staff fraud = **100× prevailing annual rent**.  
2. **Locker (Lessor–Lessee) vs Safe Custody (Bailee–Bailor):** Test = *"Who has the key?"* → Locker = **dual-key** (Lessor–Lessee, minor barred); Safe custody sealed packet = **Bailee–Bailor**.  
3. **PMS vs Underwriting (Bank Delivery Rule):** Test = *"Can the branch department do it directly?"* → **PMS = NO** (group entity only w.e.f. Apr 1, 2026); **Underwriting = YES** (departmentally or subsidiary).  
4. **PMJJBY vs PMSBY:** Test = *"Natural death or accident?"* → **PMJJBY** = any-cause death, **18–50**, **₹436/yr**, 30-day lien; **PMSBY** = accident only (₹2L full / ₹1L partial), **18–70**, **₹20/yr**.  
5. **APY Early-Joiner Co-Contribution:** Test = *"Higher or lower, and still active?"* → **Whichever is LOWER** (50% or ₹1,000/yr), **only** for June 1, 2015–Mar 31, 2016 joiners.

### 5. Mind Map

- **Centre:** Lockers, Fee Services & Govt Schemes (A19)  
  - **Lockers (A15.10)**  
    - Lessor–Lessee; no minor  
    - Master key first  
    - 3-yr FD; 180d CCTV  
    - Break: 3yr rent / 7yr idle  
    - 100× rent; ₹0 God/fault  
    - Death 15d (₹5k/day)  
    - 4 successive nominees  
  - **PMS (A15.11)**  
    - No dept w.e.f. Apr 2026  
    - ₹5cr NW; ₹50L ticket  
    - Min 1 yr; Direct MF  
    - 21d grievance; 5yr books  
  - **Merchant Bank (A15.12)**  
    - Cat I: ₹50cr / ₹12.5cr  
    - Cat II: ₹10cr / ₹2.5cr  
    - Cap: 20× liquid NW  
    - Records: 8 FY; SBU  
    - IPO: RII 35 / NII 15 / QIB 50  
  - **Agency & Schemes (A15.13)**  
    - s.45 RBI; no PCA bank  
    - Comm: 40/12/80/7p  
    - APY: 18–40; ₹1k–5k  
    - SCSS: ₹30L; 60/55/50  
    - PMJJBY: 18–50; ₹436  
    - PMSBY: 18–70; ₹20  
  - **Service Charges (A15.14)**  
    - Basic: ≤₹10k remitt.  
    - Outside bundled packs  
    - 30-day prior notice

### 6. Sums

**Type: Locker Liability Cap & Deceased-Claim Delay Penalty (simple multiplication recipe — no complex algebra).**

- **Scenario (own numbers):** A customer's locker has a prevailing annual rent of **₹4,500**. Burglary occurs due to bank negligence, destroying items worth ₹6,00,000. Separately, another deceased hirer's complete claim is settled **22 calendar days** after receipt.  
- **What the examiner leaves out on purpose:** That bank liability is **capped at 100× annual rent** (you do *not* pay the ₹6 lakh claimed value), and that the delay penalty starts *after* **15 calendar days** (not on Day 1!).  
- **Basic 4-function calculator recipe (`× −`):**  
  1. **Worked slowly:**  
     - Locker burglary cap = `4500 × 100` = **`₹4,50,000`** (even though loss claimed is ₹6,00,000, bank's ceiling is ₹4.50 lakh).  
     - Delay days beyond 15-day limit = `22 − 15` = **`7 days`**. Penalty = `7 × 5000` = **`₹35,000`**.  
  2. **Worked fast:** `4500 × 100 = 4,50,000`; `(22 − 15) × 5000 = 35,000`. *(Note: No complex Module-B-style ratio/algebra sums appear in A19.)*

### 7. Case & 5 Questions

**Case (5 marks — *Narmada Urban Bank, Nashik branch* — completely different bank, town, and people):**  
At Narmada Urban Bank, Nashik, retired army officer Major Deshmukh (age **52**) wants to open an **SCSS** account for **₹28 lakh** and asks if he can also join **Atal Pension Yojana (APY)** for himself. Meanwhile, his 16-year-old grandson Rohan tries to hire a small locker alone. On the same morning, a customer's locker (annual rent **₹3,000**) is damaged by a **thunderstorm flood**—she demands ₹3 lakh compensation. Finally, the branch is shifting its locker room to a new building and plans to post **15 days' notice** inside the branch only.

2. Can Major Deshmukh (age 52, retired Defence) open an SCSS account for **₹28 lakh**? *(Yes — retired Defence personnel qualify from age **50** [civilian retired 55, general 60], and the max deposit is **₹30 lakh**.)*  
3. Can Major Deshmukh join **APY** at age 52? *(No — APY entry age is **18–40 years**; also income-tax payers are barred w.e.f. Oct 1, 2022.)*  
4. Can 16-year-old Rohan independently hire a locker? *(No — locker is a **Lessor–Lessee** contract; a minor lacks capacity under s. 11 Contract Act.)*  
5. Must the bank pay ₹3 lakh (or 100× ₹3,000) for the **thunderstorm flood** damage? *(No — **₹0 liability**; floods and thunderstorms are Acts of God.)*  
6. Is 15 days' branch-only notice enough before relocating lockers? *(No — bank must give **at least 2 months' prior notice + 2 newspaper notices**.)*

**5 Past-Exam Style Questions (points NOT covered by the case above):**

1. After a bank takes over a **Portfolio Management Services (PMS)** mandate, from April 1, 2026 how may a bank offer PMS, and what is the minimum SEBI client investment?  
   *Ans:* Only through a **group entity** with prior RBI approval (no departmental PMS); min SEBI ticket **₹50 lakh** (min net worth **₹5 crore**; min 1-year lock-in; no up-front fees; Direct Plans only) (`FA3-99`, `FA3-100`, `FA3-101`, `FA3-102`).  
2. Under the SEBI (Merchant Bankers) amendment effective **January 3, 2026**, compare Category I and Category II net worth and underwriting cap.  
   *Ans:* **Category I**: min net worth **₹50 cr** (liquid **₹12.50 cr**); **Category II**: min net worth **₹10 cr** (liquid **₹2.50 cr**); underwriting cap = **20× liquid net worth** (`FA3-103`, `FA3-104`).  
3. Under revised agency commission rates effective **April 1, 2025**, what does a bank earn per **e-mode receipt** and per **pension payment**, and within how many days must it claim?  
   *Ans:* **₹12** e-mode receipt, **₹80** pension payment (cap 14 txns/FY), **₹40** physical, **7 paise/₹100** other; claim within **60 calendar days** from quarter end (`FA3-108`, `FA3-109`).  
4. Compare **PMJJBY** and **PMSBY** on entry age, annual premium, and benefit.  
   *Ans:* **PMJJBY**: **18–50 yrs**, **₹436/yr**, **₹2 lakh** death any cause (30-day lien). **PMSBY**: **18–70 yrs**, **₹20/yr**, **₹2 lakh** accidental death/full disability (**₹1 lakh** partial) (`N3-23`–`N3-26`, `N3-41`).  
5. What notice period must a bank give before revising general service charges, and which basic services must stay outside bundled products?  
   *Ans:* **30 days' prior notification**; basic individual services = remittances **up to ₹10,000** and collections **below ₹10,000** (`FA3-111`, `FA3-112`).

### 8. Homework (Bridge to A20)

*"A farmer from a village 18 km from Hosapete walks in to pay his electricity bill and asks Keerthana: 'Why do I have to spend half a day and bus fare coming to Hosapete just to deposit ₹500—can Kadamba Bank reach my village without building a full branch?'"*

### Machine-Checked CSV Table — A19

```
lesson,step,fids,qids
A19,Step1_Lockers_Ops,FA3-94 FA3-95 FA3-96 N3-18,PPB-0385 PPB-0388 PPB-1536 PPB-1537
A19,Step2_Lockers_Liab_Nom,FA3-97 FA3-98 N3-19 N17-2,PPB-0381 PPB-0382 PPB-0383 PPB-0384 PPB-0386 PPB-0387 PPB-0389 PPB-1534 PPB-1535 PPB-1538 PPB-1539 PPB-1540 PPB-1541
A19,Step3_PMS,FA3-99 FA3-100 FA3-101 FA3-102,PPB-1542 PPB-1543 PPB-1544
A19,Step4_Merchant_Bank,FA3-103 FA3-104 FA3-105 FA3-106 N13-10,PPB-0391 PPB-0392 PPB-0393 PPB-1545 PPB-1546 PPB-1547
A19,Step5_Agency_Schemes,FA3-107 FA3-108 FA3-109 N3-20 N3-21 N3-22 N3-23 N3-24 N3-25 N3-26 N3-41 N13-11 N17-3 N17-4,PPB-0395 PPB-0396 PPB-0397 PPB-0398 PPB-0399 PPB-0400 PPB-0401 PPB-0402 PPB-1226 PPB-1548 PPB-1549 PPB-1550 PPB-1551 PPB-1552 PPB-1553 PPB-1554 PPB-1555 PPB-1557 PPB-1558 PPB-1559 PPB-1560
A19,Step6_Service_Charges,FA3-110 FA3-111 FA3-112,
```

**CHECK notes (A19):**

- `PPB-1545`: Question's recalled caption lists `30%/50%/60%`, but the verified answer under SEBI (ICDR) Regulations, 2018 Reg 32(1) for Reg 6(1) main-board book-built IPO is **RII ≥ 35%, NII ≥ 15%, QIB ≤ 50%** (Reg 6(2): QIB ≥ 75%, NII ≤ 15%, RII ≤ 10%).  
- `PPB-1558`: Source `numbers` field cites the **old** PMJJBY premium (`₹330`), whereas the proven current answer is **₹436/year** w.e.f. June 1, 2022 (`N3-24`).  
- `PPB-0387`, `PPB-1538`–`PPB-1541`: Questions in `ppb_A19_questions.csv` reference external `fid`s (`FC-142` DigiLocker; `FA1-179`/`FA1-180`/`FA1-182`/`N2-6`/`N2-7` s. 45ZE locker nomination) that live in other lesson CSVs—kept mapped to `Step2_Lockers_Liab_Nom` here without inventing foreign `fid`s in A19's `fids` column.
# JAIIB PPB Class Plans — Part 2 (A20 & A21)

*Series: Keerthana's first year in a branch — Kadamba Bank, Hosapete branch (Module A: The Counter)*  
*Note: Class plans only (not spoken scripts). All figures anchored to the supplied fact sheets (rules as on 31 Dec 2026; upcoming 1 Apr 2027 changes flagged clearly as `COMING`).*

---

## Class A20 — Financial Inclusion, BSBDA, BC/BF, Kiosk Banking, USBs, Financial Literacy & RSETI

### 1. Goal & Opening

- **Goal:** Decide who brings formal banking to unbanked villages without a full branch, what a basic no-balance account allows, how Business Correspondents (BCs) differ from Business Facilitators (BFs), and how literacy centres and RSETIs turn access into self-employment.  
- **Opening (Answering A19's Homework):** A farmer from a village 18 km outside Hosapete walks up to Keerthana's counter holding a crinkled electricity bill and a ₹500 note. He asks: *"Why do I have to spend half a day and bus fare coming to Hosapete just to deposit ₹500—can Kadamba Bank reach my village without building a full branch?"* Keerthana instinctively reaches for a standard savings-account opening kit and starts checking whether he can maintain a minimum balance. Thimmaiah grins and points out a laminated wall chart from 2019: *"We only need a village middleman to collect loan forms—he can take the ₹500 too."* Gowri steps in before Keerthana nods: *"What goes wrong for the farmer if the middleman pockets his ₹500, and what goes wrong for us if our village outlet isn't properly supervised?"* Across this class, Kadamba Bank answers the farmer step by step—first checking whether he already has a bank account, then routing him to a zero-balance account, a village handheld BC device, a nearby Ultra Small Branch (USB), a free literacy camp, and finally a district training centre if his son wants to start a repair shop.

### 2. Steps

1. **Step 1 — Financial Inclusion & Its Scoreboard** *(Link: Before building anything in the village, Gowri asks what actually counts as bringing the unbanked into banking—and how India measures progress.)*  
     
   - Define **financial inclusion** in one line with a visible anchor: opening a bank's first passbook for a household that has never stepped inside a bank, rather than giving a second account or car loan to a regular customer (`PPB-1570`, `PPB-2199`, `PPB-0408`).  
   - Show the national map: **NSFI** (National Strategy for Financial Inclusion) sets **5 strategic objectives (Panch-Jyoti)** and **47 action points** (`FA4-1`); `Old`: NSFI 2019–2024 replaced by NSFI 2025–30 released Dec 1, 2025.  
   - Show the progress meter: **RBI FI-Index** = **70.0 in March 2026** (up from **67.0 in March 2025**) (`FA4-2`).  
   - Name the committee that pushed universal electronic accounts and Payments Banks: **Dr. Nachiket Mor Committee** (Committee on Comprehensive Financial Services for Small Businesses and Low-Income Households) (`N3-30`, `PPB-0406`).

   

2. **Step 2 — The Entry Passbook: BSBDA & PMJDY** *(Link: Once the farmer is inside formal banking, Keerthana must hand him an account that won't punish him for having only ₹500.)*  
     
   - Define **BSBDA** (Basic Savings Bank Deposit Account) — a plain zero-balance savings passbook with no frills (`FA4-3`, `N3-27`).  
   - **Rule stack (memory hook: "1 Account, 0 Balance, 4 Out, ∞ In"):**  
     - Only **1 BSBDA** across the *entire* banking system (same bank or any other bank) (`N3-27`, `PPB-0405`, `PPB-0409`).  
     - **Zero minimum balance** — no penalty (`FA4-4`).  
     - **No limit** on number or value of deposits per month (`N3-27`). *(Trap: ₹1 lakh/year credit and ₹50,000 balance caps apply only to Small Accounts, not full-KYC BSBDA.)*  
     - **Minimum 4 free withdrawals/month** (including ATM withdrawals); **digital payments** (PoS, NEFT, RTGS, UPI, IMPS) do **not** count in those 4 (`FA4-3`).  
   - **PMJDY extras** (flagship zero-balance scheme):  
     - Free RuPay debit card with **₹1 lakh** accident cover, raised to **₹2 lakh** for accounts opened **after 28.8.2018** (`FA4-5`).  
     - Eligible overdraft (OD) up to **₹10,000** (`Old`: earlier ₹5,000) (`FA4-6`, `PPB-0413`).  
   - Note on **BSBDA unauthorised-transaction liability** (`PPB-0410`, see `CHECK` below CSV): zero liability for bank negligence or third-party breach reported in 3 working days; max ₹5,000 if reported in 4–7 working days; shadow reversal within 10 working days; resolution within 90 days.

   

3. **Step 3 — Who Goes to the Village: BC vs. BF** *(Link: Thimmaiah suggested a village middleman take cash and loan forms; Gowri separates cash-handlers from non-cash helpers.)*  
     
   - Define **Business Correspondent (BC)** — a bank's appointed village agent carrying a handheld biometric/micro-ATM device who handles cash (`N3-28`, `FA4-10`).  
   - Define **Business Facilitator (BF)** — a bank's non-cash helper who only fills loan forms, spots borrowers, nurtures SHGs/JLGs, and follows up on recovery (`N3-29`, `PPB-1561`, `PPB-1564`, `PPB-1569`).  
   - **Side-by-side table (Who can be appointed?):**  
     - **Eligible BCs:** individuals (petrol pump owners, kirana store owners, PCO owners, retired bank/govt employees, retired teachers), NGOs/MFIs, Cooperative Societies, Post Offices, Payments Banks, companies with widespread retail outlets, and NBFCs-ND (non-deposit-taking) (`N3-28`, `PPB-0404`, `PPB-1563`, `PPB-2276`).  
     - **Eligible BFs:** NGOs/SHGs, Farmers Clubs, Cooperatives, Post Offices, Insurance agents, Panchayats, KVKs (`N3-29`, `PPB-1562`, `PPB-2277`).  
   - **Commission rule:** Bank pays the BC; the BC **cannot** charge customers directly (`PPB-1568`, `PPB-1566`).  
   - **Distinguishing question:** *"Does this agent touch the customer's ₹500 note?"* Yes = BC. No = BF (`PPB-1565`).

   

4. **Step 4 — How BCs Work on the Ground & 2027 Rule Changes** *(Link: Before appointing the village kirana owner as Kadamba Bank's BC, Gowri checks the devices, training, and new RBI structure.)*  
     
   - **Technology & mode:** BCs use **micro-ATMs**, **biometric devices**, and **kiosks** for authentication and fraud prevention; all transactions in **online mode only** (offline exceptions settled by end of day) (`FA4-10`).  
   - **Certification:** Individual BCs and BC sub-agents operating a **BC-BO** must obtain **IIBF Advanced BC Certification within 9 months** — non-compliance bars engagement by another bank until certified (`FA4-11`).  
   - **Upcoming change (`COMING: April 1, 2027` — NOT yet in force on Dec 31, 2026):**  
     - Under amended BC Directions (`RBI/2026-27/332`), banks deploy BCs only in **two structures**: **BC-BO** or **BC-BT** (`FA4-7`).  
     - Separate **BF category is abolished** w.e.f. April 1, 2027 (`FA4-7`, `N3-29`).  
     - **BC-BO duty hours:** at least **4 hours/day, 5 days/week** in a dedicated manner (exempt on NI Act holidays or unforeseen calamities) (`FA4-8`).  
     - **Inactivity rule:** no login or transaction for **60 continuous days** = **inactive**, must be reported on the **IBA BC registry portal** (`FA4-9`).  
     - Eligibility also widens from Apr 1, 2027 to any natural/juridical person except deposit-taking banks, NBFCs-D, and PACS (`N3-28`).

   

5. **Step 5 — Kiosk Banking & Ultra Small Branches (USBs)** *(Link: The farmer asks where he goes if his biometric fails or he wants a passbook printed—Keerthana maps the two physical rungs between his village and Hosapete.)*  
     
   - Define **Kiosk Banking** — an internet-enabled Customer Service Point (CSP) / self-service e-lobby machine screen (with ATM, CDM, passbook printer) where villagers run everyday tasks (`N3-31`, `PPB-0403`, `PPB-0414`).  
   - **What Kiosk Banking DOES:** balance enquiry, cash deposit/withdrawal, cheque/CTS cheque deposit, opening no-frills/BSBD accounts, passbook printing, fund transfers (`N3-31`, `PPB-0403`, `PPB-0414`).  
   - **What Kiosk Banking does NOT do:** full loan origination / credit appraisal (`N3-31`, `PPB-0407`).  
   - Define **Ultra Small Branch (USB)** — a small-room bridge set up between the Hosapete base branch and the village BC outlets (`N13-12`, `PPB-1567`).  
   - **USB numbers (May 17, 2012 guidelines):** supports about **8–10 BC units** at a reasonable distance of **3–4 km** (`N13-12`, `PPB-1567`).

   

6. **Step 6 — Financial Literacy: Teaching the Village to Use It Safely** *(Link: Giving a villager a RuPay card without explaining PIN safety invites fraud—Gowri brings in the literacy camp.)*  
     
   - Define **NSFE** (National Strategy for Financial Education): vision = *"a financially aware and empowered India"*; guided by the **5 C approach**: **Content, Capacity, Community, Communication, Collaboration** (`FA4-12`).  
   - **Financial Literacy Week (FLW):** held annually since 2016; **2026 edition ran Feb 9–13, 2026**; theme focused on **KYC as the first step to safe banking** (`FA4-13`).  
   - **FLCs & CFLs** (Financial Literacy Centres / Centres for Financial Literacy): conduct free financial awareness camps targeting adults in rural blocks (`FA4-14`).

   

7. **Step 7 — Turning Access into Livelihood: RSETIs** *(Link: After paying his bill, the farmer mentions his unemployed son—Gowri points to the district training institute.)*  
     
   - Define **RSETI** (Rural Self Employment Training Institute) — a district residential training centre that teaches practical skills so rural youth can open a shop and borrow from a bank (`FA4-15`, `FA4-16`, `PPB-1571`).  
   - **Ministry & Model:** operates under **Ministry of Rural Development (MoRD), GoI** (not Ministry of Finance or MSME) (`N3-32`, `PPB-0415`); modelled on **RUDSETI** (partnership between **SDME Trust and Canara Bank**; often cited with Syndicate Bank on NIRDPR pages) (`FA4-15`).  
   - **District story hook ("1–1–30/40–70"):**  
     - **1 RSETI per district**, run by the district lead bank (`FA4-16`).  
     - Up to **₹1 crore** government grant for **building/infrastructure** (recurring training costs are separate) (`FA4-16`).  
     - **30 to 40** skill development programmes per financial year; certificates recognised by all banks for credit linkage (`FA4-17`).  
     - At least **70% trainees from rural BPL** category (certified by **DRDA**); ideal batch size **25–30 candidates** (`FA4-18`).

### 3. Depth

| Step | Syllabus Weight | Depth & Classroom Handling |
| :---- | :---- | :---- |
| Step 1 (FI, NSFI, FI-Index, Nachiket Mor) | Asked often (`PPB-0408`, `PPB-0413`, `PPB-1570`, `PPB-2199`, `PPB-0406`) | Slow + example: test 4 scenarios to spot true FI (unbanked housewife vs. car loan to businessman). Memorise NSFI 5/47 & FI-Index 70.0 vs 67.0. Nachiket Mor = 1 clear line. |
| Step 2 (BSBDA & PMJDY) | Asked often (`PPB-0405`, `PPB-0409`, `PPB-0410`, `PPB-0413`) | Slow + example: contrast full-KYC BSBDA (no deposit cap) vs. Small Account (₹1L/yr, ₹50k bal). Drill RuPay date cutoff (28.8.2018) and OD ₹10,000 vs old ₹5,000. |
| Step 3 (BC vs. BF Eligibility & Services) | Asked VERY often (`PPB-0404`, `PPB-0411`, `PPB-0412`, `PPB-1561`–`PPB-1566`, `PPB-1568`, `PPB-1569`, `PPB-2276`, `PPB-2277`) | Slow + side-by-side table: drill every eligible entity, the cash vs. non-cash test, and who pays commission (bank, never customer). |
| Step 4 (BC Tech, Cert & Apr 2027 Changes) | Asked often inside `PPB-0412`, `PPB-1565`, `PPB-1566`, `PPB-0403` | Medium: crisp box flagging `COMING: Apr 1, 2027` separately from rules in force on Dec 31, 2026 so learners never confuse today's rule with 2027's. |
| Step 5 (Kiosk Banking & USBs) | Asked often (`PPB-0403`, `PPB-0407`, `PPB-0414`, `PPB-1567`) | Medium + 1-line exclusion test (loan appraisal = NOT kiosk). USB = slow on the 2 exact numbers (8–10 BCs, 3–4 km). |
| Step 6 (NSFE, FLW, FLC/CFL) | Asked rarely / bundled in `PPB-0413` | 1 crisp card each: 5 Cs, FLW Feb 9–13 2026 theme (KYC), FLC/CFL free camps. |
| Step 7 (RSETIs) | Asked twice (`PPB-0415`, `PPB-1571`) | Medium: drill MoRD (not Finance/MSME) + "1–1–30/40–70" hook. |

### 4. Confusions

1. **Business Correspondent (BC) vs. Business Facilitator (BF)** — *1-line test:* Can the agent accept or pay out the villager's cash? **Yes = BC; No = BF** (note: separate BF category abolished w.e.f. Apr 1, 2027).  
2. **Full-KYC BSBDA vs. Small Account** — *1-line test:* Does a monthly deposit cap apply? **Full-KYC BSBDA = NO deposit cap**; ₹1 lakh/year credit & ₹50,000 balance cap apply **only to Small Accounts**.  
3. **BSBDA Free Withdrawals (ATM vs. Digital)** — *1-line test:* Does UPI / PoS / NEFT / RTGS / IMPS eat into the 4 free monthly withdrawals? **No — digital payments are excluded; ATM withdrawals are included.**  
4. **PMJDY Old vs. New Figures (RuPay Cover & OD)** — *1-line test:* Opened **after 28.8.2018** = **₹2 lakh** cover (on/before = ₹1 lakh); OD ceiling = **₹10,000** (old = ₹5,000).  
5. **RSETI Parent Ministry & Grant Scope** — *1-line test:* Which Ministry runs RSETIs, and what does the ₹1 crore pay for? **MoRD** (not Finance/MSME), and **building/infrastructure only** (recurring training costs separate).

### 5. Mind Map

- **Centre:** A20 — Reaching the Unbanked  
  - **FI Scoreboard**  
    - Panch-Jyoti: 5 objectives  
    - 47 action points  
    - FI-Index: 70.0 (2026)  
    - Nachiket Mor Committee  
  - **BSBDA & PMJDY**  
    - 1 account per person  
    - Zero minimum balance  
    - 4 free withdrawals/month  
    - Digital excluded from 4  
    - Unlimited monthly deposits  
    - RuPay ₹2L post-28.8.2018  
    - OD up to ₹10,000  
  - **BC vs. BF**  
    - BC handles cash  
    - BF non-cash only  
    - Bank pays commission  
    - IIBF cert: 9 months  
    - Apr 2027: BC-BO/BT  
    - 4 hrs × 5 days  
    - 60 days = inactive  
  - **Kiosk & USB**  
    - Balance, cash, CTS  
    - No full loan appraisal  
    - USB: 8–10 BCs  
    - Distance: 3–4 km  
  - **Literacy**  
    - NSFE: 5 Cs  
    - FLW 2026: KYC  
    - FLC/CFL free camps  
  - **RSETI**  
    - Under MoRD  
    - RUDSETI model  
    - 1 per district  
    - ₹1 cr building grant  
    - 30–40 programmes/year  
    - 70% rural BPL

### 6. Sums

No multi-step `sum` questions appear in A20's question sheet. Do **one quick counter-check drill** (4-function mental arithmetic on the BSBDA free-withdrawal rule, `FA4-3`, and PMJDY date/OD caps, `FA4-5`/`FA4-6`):

- *Quick drill (BSBDA monthly withdrawal count):* A villager makes **2 ATM withdrawals**, **1 cash withdrawal at the BC kiosk**, **3 UPI payments**, and **1 NEFT transfer** in a month. How many free withdrawals remain?  
  - *Slow:* Exclude digital (3 UPI + 1 NEFT = 0 counted). Count cash/ATM (`2 + 1 = 3`). Subtract from 4 (`4 − 3 = 1`).  
  - *Fast:* `4 − 2 − 1 = 1` free withdrawal left.  
  - *What the examiner leaves out on purpose:* Fails to state that UPI/NEFT/IMPS/PoS are **excluded** from the 4-withdrawal limit, baiting you into counting `2 + 1 + 3 + 1 = 7`.

### 7. Case & 5 Questions

**Case (5 Marks) — *Malabar Gramin Seva, Wayanad (Kerala)***  
*Characters: Joseph (branch manager), Meera (officer), Rajan (kirana store owner), Kavitha (retired schoolteacher).*  
Joseph wants to cover 9 remote tribal hamlets located 3.5 km from a newly planned roadside outlet. He shortlists Rajan (owns a kirana store) to accept ₹500–₹2,000 cash deposits, collect small EMIs, and disburse cash via a handheld biometric device. He also shortlists Kavitha (retired teacher) and a local NGO strictly to identify borrowers, run awareness talks, fill loan forms, and follow up on recoveries—with zero cash handling. One hamlet member asks Rajan to pay a ₹20 "service fee" on a ₹1,000 deposit and wants to submit a ₹3 lakh tractor loan appraisal at the kiosk.

1. Can Rajan and Kavitha/NGO be appointed, and in which role (BC or BF)? *(Ans: Rajan = BC, handles cash; Kavitha/NGO = BF, non-cash only. Note: separate BF category abolished w.e.f. Apr 1, 2027.)*  
2. What type of intermediary outlet should Joseph place between the base branch and these 9 BC units? *(Ans: Ultra Small Branch (USB), supporting 8–10 BC units at a distance of 3–4 km.)*  
3. Can Rajan charge the ₹20 service fee directly to the customer? *(Ans: No — BC commission is paid by the bank, not charged to customers.)*  
4. Should the kiosk/CSP process the ₹3 lakh tractor loan appraisal? *(Ans: No — Kiosk Banking handles basic deposit, withdrawal, remittance, cheque deposit, balance enquiry, and no-frills/BSBD account opening, not full loan origination/credit appraisal.)*  
5. If Rajan is later placed at a dedicated BC-BO after April 1, 2027, what certification deadline and inactivity threshold apply? *(Ans: IIBF Advanced BC Certification within 9 months; 60 continuous days without login/transaction = inactive, reported on IBA BC registry portal.)*

**5 Past-Exam Style Questions (points not covered in the case):**

1. **Q:** Under which Union Ministry do Rural Self Employment Training Institutes (RSETIs) operate, and what share of trainees must be from rural BPL households?  
   **A:** Ministry of Rural Development (MoRD), GoI; at least **70%** rural BPL (DRDA-certified), ideal batch 25–30 (`N3-32`, `FA4-18`).  
2. **Q:** How many BSBDAs may an individual hold across India, and what is the monthly deposit limit in a full-KYC BSBDA?  
   **A:** Only **one** BSBDA across the entire banking system; **no limit** on the number or value of monthly deposits (`N3-27`).  
3. **Q:** A PMJDY account was opened on 10 October 2019. What are its RuPay accident insurance cover and maximum eligible overdraft limit?  
   **A:** **₹2 lakh** accident cover (accounts opened after 28.8.2018) and OD up to **₹10,000** (`FA4-5`, `FA4-6`).  
4. **Q:** Which RBI committee recommended universal electronic bank accounts for every adult resident and Payments Banks?  
   **A:** **Dr. Nachiket Mor Committee** (`N3-30`).  
5. **Q:** What was RBI's Financial Inclusion Index (FI-Index) for March 2026 compared to March 2025, and how many strategic objectives/action points does NSFI have?  
   **A:** **70.0** in March 2026 (vs. **67.0** in March 2025); **5 strategic objectives (Panch-Jyoti)** and **47 action points** (`FA4-1`, `FA4-2`).

### 8. Homework

*"After the Business Correspondent opens accounts in the village, a villager's cousin walks up to Keerthana's counter in Hosapete and asks for the villager's balance—can Keerthana tell him, and if the villager is unhappy with how the bank handled a mistake, who can he complain to?"*

```
lesson,step,fids,qids
A20,1,FA4-1 FA4-2 N3-30,PPB-0406 PPB-0408 PPB-0413 PPB-1570 PPB-2199
A20,2,FA4-3 FA4-4 FA4-5 FA4-6 N3-27,PPB-0405 PPB-0409 PPB-0410
A20,3,N3-28 N3-29,PPB-0404 PPB-0411 PPB-1561 PPB-1562 PPB-1563 PPB-1564 PPB-1565 PPB-1566 PPB-1568 PPB-1569 PPB-2276 PPB-2277
A20,4,FA4-7 FA4-8 FA4-9 FA4-10 FA4-11,PPB-0412
A20,5,N3-31 N13-12,PPB-0403 PPB-0407 PPB-0414 PPB-1567
A20,6,FA4-12 FA4-13 FA4-14,
A20,7,FA4-15 FA4-16 FA4-17 FA4-18 N3-32,PPB-0415 PPB-1571
```

**CHECK notes (A20):**

- `PPB-0408` references `FD-117` in the questions CSV, which is not in `ppb_A20_facts.csv` (likely belongs to another lesson's fact sheet; `FA4-1` and `FA4-2` sufficiently ground it here).  
- `PPB-0409` and `PPB-0410` reference `FA4-33`, `FA4-34`, `FA4-36`, `FA4-37` (BSBDA unauthorised-transaction liability slabs: zero / ₹5,000 / 10 working days / 90 days) which are NOT present as rows in `ppb_A20_facts.csv` (likely in A18/A19 electronic-banking facts). Figures are mentioned only as quoted from `PPB-0410`.  
- `FA4-8` and `FA4-9` (`BC-BO 4 hrs/day, 5 days/week`; `60-day inactivity`) take effect **April 1, 2027** (`RBI/2026-27/332`), not yet in force on Dec 31, 2026.  
- `N13-12` and `N3-32` carry `check = web` in the facts CSV; planned as usual.

---

## Class A21 — Secrecy, Banker's Duties, Customer Rights, BCSBI, Internal Ombudsman & RB-IOS 2026

### 1. Goal & Opening

- **Goal:** Know when a bank must keep a customer's account secret (and the 4 legal exceptions), what a bank owes on cheques, lockers, and SMS alerts, how BCSBI gave way to RBI's Customer Rights Charter, and the exact escalation ladder from Branch → Internal Ombudsman → RBI Ombudsman (RB-IOS 2026).  
- **Opening (Answering A20's Homework):** Two days after the BC camp opens accounts in the village, the villager's cousin leans over Keerthana's counter at Kadamba Bank, Hosapete, and asks: *"My cousin opened an account through your village agent—just tell me his balance so I can verify if my ₹2,000 reached."* Meanwhile, behind him, a local trader waves a smudged passbook claiming a wrong debit went unanswered for weeks and asks: *"If I'm unhappy with how you handle a mistake, who do I complain to?"* Keerthana nearly opens the villager's account screen to be "helpful to family," while Thimmaiah says: *"Just check the BCSBI manual—and tell the trader he has a whole year to write to the Banking Ombudsman for up to ₹20 lakh!"* Gowri stops both of them: *"What goes wrong for the villager if we leak his balance to a cousin—and what goes wrong for us if Thimmaiah quotes a dissolved board and old 2021 Ombudsman numbers?"*

### 2. Steps

1. **Step 1 — Duty of Secrecy & the 4 Tournier Exceptions** *(Link: First, Keerthana answers the cousin—smiling politely and closing the screen.)*  
     
   - **Dual obligation:** secrecy is *both* contractual (implied banker-customer contract / Deposit Policy) *and* statutory (fidelity & secrecy for nationalised banks; Deposit Policy must explicitly cover confidentiality, and tying other facilities to deposits is restrictive) (`FA4-55`, `FA4-56`, `PPB-1578`).  
   - **RTI check:** A third party asking for another customer's account under the RTI Act must be **declined** (fiduciary/confidential information) (`PPB-1580`).  
   - **Statutory disclosure:** CIC Act 2005 disclosures under **s. 13(4)** are permitted (`FA4-56`).  
   - **4 Tournier exceptions (memory hook: "L-P-I-C — Law, Public, Interest, Consent"):**  
     1. **Compulsion of law** (e.g., competent court order) (`FA4-57`, `PPB-1577`, `PPB-1579`).  
     2. **Duty to the public.**  
     3. **Bank's own interest.**  
     4. **Customer's express or implied consent.**  
   - *Answer to cousin:* A cousin is none of the four → **do NOT disclose.**

   

2. **Step 2 — Banker's Core Duties on Cheques & Reasonable Care** *(Link: Now Gowri checks whether the trader's passbook mistake breached a banker's basic duty.)*  
     
   - **Collecting banker protection:** gets statutory protection for crossed cheques collected for a customer *only* when acting in **good faith and without negligence** (fails if negligent or for a non-customer) (`FA4-58`).  
   - **Paying (drawee) banker duty:** with sufficient, properly applicable funds, the bank **must pay** the drawer's cheque or **compensate** for wrongful dishonour (`FA4-59`).  
   - **Reasonable care and skill:** obey customer mandates, verify signatures, and safeguard instruments in both paying and collecting roles (`FA4-60`).

   

3. **Step 3 — Customer Rights, Dissolved BCSBI & Everyday Safeguards** *(Link: Thimmaiah reaches for the old BCSBI booklet; Gowri swaps it for the RBI Charter and website display.)*  
     
   - **RBI's Charter of Customer Rights — 5 Rights (memory hook: "F-T-S-P-G"):**  
     1. **Fair Treatment**  
     2. **Transparency, Fair and Honest Dealing** (disclose terms, pricing, risks clearly) (`FA4-69`)  
     3. **Suitability**  
     4. **Privacy**  
     5. **Grievance Redress and Compensation** (`FA4-68`).  
   - **Caution messages:** branches warn customers *"high return means higher risk"* and not to invest in unregulated entities (`FA4-70`).  
   - **BCSBI is GONE:** decided to dissolve **Banking Codes and Standards Board of India (BCSBI) in 2019** — `Old` exam books treat it as active (`FA4-71`, `FA4-73`). Today banks display their own **Citizen's Charter, Deposit Policy, and Fair Practices Code** on their websites under RBI Directions (`FA4-72`).  
   - **Safe deposit lockers & SMS alerts:**  
     - Locker-hirers must **not** store illegal or hazardous substances (`FA4-74`).  
     - Mandatory **SMS alerts** for electronic transactions; no electronic txns (except ATM cash withdrawal) without a mobile number (`FA4-75`).  
     - Customer negligence (sharing credentials/OTP): **customer bears entire loss until reported**; losses **after reporting** are borne by the bank (`FA4-76`).

   

2. **Step 4 — Inside the Bank: Branch → GRO → PNO → Internal Ombudsman** *(Link: Before the trader leaves for RBI, Gowri walks him through the bank's own complaint register and escalation ladder.)*  
     
   - **First point of contact:** the **branch** (complaint register/box or Branch Manager) (`PPB-1611`). Disputes must be heard at least at the **next higher level**; consolidated review reports go to the **Board** periodically (`FA4-77`, `PPB-1607`).  
   - **Branch Customer Service Committee:** includes customers (including senior citizens), meets **monthly**, sends periodic/quarterly reports upward (`PPB-1608`).  
   - **Public display & GRO:** banks must prominently display grievance redressal mechanism, **RB-IOS 2026** details, and the **Grievance Redressal Officer (GRO)** name & contact number on websites and branches (notice board ≥ 2 ft × 2 ft) — covering **BCs, BC sub-agents, BC-BO, and BC-BT** too (`FA4-78`, `FA4-79`, `PPB-1610`).  
   - **Principal Nodal Officer (PNO):** at Head Office, rank **not less than General Manager** or equivalent; oversees RB-IOS 2026 compliance and represents the bank before the RBI Ombudsman (`N14-5`, `PPB-1612`, `PPB-1614`).  
   - **Internal Ombudsman (IO) Directions, 2026 (issued Jan 14, 2026):**  
     - Applies to commercial banks with **10 or more banking outlets** in India as on March 31, 2025 (`Old` 2018 scheme: "more than 10 branches") (`FA4-80`, `N14-3`, `PPB-1609`, `PPB-0426`).  
     - Fixed term of **3 to 5 years** (`FC-227`).  
     - **Auto-escalation:** complaints slated for **rejection or partial resolution** must be auto-escalated to the IO within **20 days** of receipt (and at least **10 days** before the applicable RBI/NPCI/card network timeline) (`FA4-81`).

   

3. **Step 5 — The RBI Ombudsman: RB-IOS 2026 (Effective July 1, 2026)** *(Link: If the trader still gets no reply—or a "no"—within 30 days, he takes the free road straight to RBI.)*  
     
   - **Launch & history:** Revised **RB-IOS, 2026** issued **January 16, 2026**, effective **July 1, 2026** (`FA4-83`, `FC-221`, `FC-222`). `Old`: RB-IOS, 2021 (Nov 12, 2021) integrated BOS 2006, NBFC OS 2018, and OSDT 2019 (`FC-221`).  
   - **Rural cooperative banks added:** **StCBs and CCBs** brought under RB-IOS w.e.f. **November 1, 2025** (`FC-224`).  
   - **Who appoints & fee:** Appointed by **RBI** (NOT Central Government, IBA, or banks) (`N3-38`, `PPB-0429`, `PPB-1618`). Filing/resolving is **completely free (₹0)** (`N3-35`, `PPB-0427`).  
   - **Where complaints go:** *"One Nation One Ombudsman"* — online CMS portal, email, or physical post to **CRPC Chandigarh** (NOT Delhi); toll-free helpline **14448** (`FA4-85`, `FC-225`, `PPB-1616`, `PPB-1618`).

   

4. **Step 6 — Filing Order, Timelines, Caps & Appeals (Side-by-Side 2021 vs. 2026)** *(Link: Thimmaiah insists the trader has 1 year and a ₹20 lakh cap—Gowri wipes the whiteboard and puts 2026 next to 2021.)*  
     
   - **Maintainability order (memory hook: "Ask → Wait 30 → File 90 → Free"):**  
     1. First complain formally to the bank (RE) (`FC-225`, `PPB-1616`).  
     2. Wait **30 days** for a reply (or go immediately on rejection/unsatisfactory reply) (`FA4-84`, `PPB-1613`). *(Note: `COMING` Apr 1, 2027 Para 87Z for BCs.)*  
     3. File within **90 days** under **RB-IOS, 2026** (`Old` 2021: **1 year** from reply, or 1 yr + 30 days if no reply) (`FA4-84`, `FC-225`, `PPB-1617`).  
     4. Must not be pending/decided by court/tribunal/ombudsman, must be by aggrieved party, not frivolous/abusive (`PPB-1617`).  
   - **Compensation ceilings (RB-IOS 2026 vs. Old 2021):**  
     - **Disputed transaction amount:** **NO upper limit** (`PPB-0428`, `PPB-1615`).  
     - **Consequential loss:** **₹30 lakh** (`Old`: ₹20 lakh) (`FA4-86`, `N3-36`, `FC-223`, `PPB-0428`).  
     - **Time, expenses, harassment/mental anguish:** **₹3 lakh** (`Old`: ₹1 lakh) (`FA4-86`, `N3-37`, `FC-223`, `PPB-0430`).  
   - **Appeals:**  
     - Goes to **Appellate Authority** (**Executive Director-in-Charge of CEPD, RBI**) (`FC-226`, `FA4-85`).  
     - Window: **30 days**, extendable/condonable by **up to another 30 days** (`FA4-85`, `FC-226`).  
     - **Critical trap — starting date differs:** **Complainant's** 30 days run from **receipt of the Award**; **Bank's (RE's)** 30 days run from **receipt of the complainant's letter of acceptance** (`N14-4`, `PPB-1619`).

### 3. Depth

| Step | Syllabus Weight | Depth & Classroom Handling |
| :---- | :---- | :---- |
| Step 1 (Secrecy, RTI, Tournier) | Asked often (`PPB-1577`–`PPB-1580`) | Slow + scenario: test cousin vs. court order vs. RTI applicant with L-P-I-C hook. |
| Step 2 (Paying/Collecting Duties) | Foundational (no standalone qids here) | 1 crisp line each on good faith/negligence, wrongful dishonour, reasonable care. |
| Step 3 (Rights Charter, BCSBI, Lockers, SMS) | Foundational / trap-prone (`FA4-71` old-book trap) | 1 crisp card each: 5 Rights (F-T-S-P-G), BCSBI dissolved 2019, locker hazard ban, SMS mandatory, negligence before vs. after reporting. |
| Step 4 (Branch, GRO, PNO, IO 2026) | Asked often (`PPB-1607`–`PPB-1612`, `PPB-1614`, `PPB-0426`) | Slow: map the 4 internal rungs + drill IO trigger (**10+ outlets**, **20-day** auto-escalation, **3–5 yr** term) and PNO rank (**≥ GM**). |
| Step 5 (RB-IOS 2026 Overview & Setup) | Asked VERY often (`PPB-0427`, `PPB-0429`, `PPB-0430`, `PPB-1618`) | Slow: drill RBI appointment, ₹0 fee, CRPC **Chandigarh** (not Delhi), helpline 14448, StCB/CCB from Nov 1 2025. |
| Step 6 (2021 vs. 2026 Caps, Timelines, Appeals) | Highest-frequency cluster (`PPB-0428`, `PPB-0430`, `PPB-1613`, `PPB-1615`–`PPB-1617`, `PPB-1619`) | Very slow + side-by-side table: drill every changed figure (₹30L/₹3L/90 days) AND the different appeal start dates for bank vs. complainant. |

### 4. Confusions

2. **Court Order vs. Third-Party RTI Request** — *1-line test:* Did a competent court order disclosure, or did a citizen file an RTI asking about another customer's account? **Court order = disclose (compulsion of law); third-party RTI = decline (fiduciary/confidential).**  
3. **RB-IOS 2021 (Old) vs. RB-IOS 2026 (Active from July 1, 2026)** — *1-line test:* Compare all three changed numbers: consequential loss **₹20L → ₹30L**, mental anguish **₹1L → ₹3L**, post-reply filing window **1 year → 90 days**.  
4. **Appeal Clock Start Date: Complainant vs. Bank (RE)** — *1-line test:* Whose 30 days start from the Award itself? **Complainant = from receipt of Award.** **Bank = from receipt of complainant's acceptance letter.**  
5. **CRPC Location & Appointing Authority** — *1-line test:* Where is CRPC and who appoints the Ombudsman? **Chandigarh** (not Delhi), appointed by **RBI** (not Central Govt).  
6. **Internal Ombudsman Threshold (Old 2018 vs. 2026)** — *1-line test:* "More than 10 branches" or "10 or more banking outlets"? **2026 = 10 or more banking outlets** (fixed term 3–5 years; auto-escalate within 20 days).

### 5. Mind Map

- **Centre:** A21 — Secrecy & Grievance Redressal  
  - **Secrecy (L-P-I-C)**  
    - Compulsion of law  
    - Duty to public  
    - Bank's own interest  
    - Customer consent  
    - RTI third-party: decline  
  - **Rights & Duties**  
    - Paying: avoid wrongful dishonour  
    - Collecting: good faith  
    - 5 Charter Rights  
    - BCSBI dissolved (2019)  
    - Mandatory SMS alerts  
  - **Inside the Bank**  
    - Branch register first  
    - GRO publicly displayed  
    - PNO: GM+ rank  
    - IO: 10+ outlets  
    - Auto-escalate: 20 days  
    - IO term: 3–5 yrs  
  - **RB-IOS 2026**  
    - Effective July 1, 2026  
    - Appointed by RBI  
    - Fee: ₹0  
    - CRPC Chandigarh / 14448  
    - StCB & CCB added  
  - **Caps & Timelines**  
    - Wait bank: 30 days  
    - File window: 90 days  
    - Dispute value: no cap  
    - Loss: ₹30L (old ₹20L)  
    - Anguish: ₹3L (old ₹1L)  
    - Appeal: 30 + 30 days

### 6. Sums

No multi-step arithmetic `sum` rows appear in A21's CSV, but examiners test **Award-cap arithmetic** by mixing disputed amount, consequential loss, and mental anguish into one scenario (`FA4-86`, `N3-36`, `N3-37`, `PPB-0428`, `PPB-1615`).

- *Worked example (own numbers, basic 4-function calculator):*  
  A bank error causes a customer a **₹12,00,000 disputed debit**, **₹35,00,000 consequential business loss**, and **₹4,50,000 mental anguish/expenses** under RB-IOS, 2026. What is the **maximum** total Ombudsman Award?  
  - *Slow:*  
    - Disputed amount (no cap) = **₹12,00,000**  
    - Consequential loss (cap ₹30,00,000; ₹35L > ₹30L) = **₹30,00,000**  
    - Mental anguish/expenses (cap ₹3,00,000; ₹4.5L > ₹3L) = **₹3,00,000**  
    - Total = `12,00,000 + 30,00,000 + 3,00,000` = **₹45,00,000**  
  - *Fast:* `12L + 30L + 3L = ₹45 lakh`.  
  - *What the examiner leaves out on purpose:* Doesn't tell you that the disputed amount has **no ceiling**, and uses amounts above ₹30L/₹3L (or invites you to use the old ₹20L/₹1L caps = ₹33L trap).

### 7. Case & 5 Questions

**Case (5 Marks) — *Deccan Urban Co-op Bank, Hubballi (Karnataka)***  
*Characters: Arvind (Principal Nodal Officer / GM), Priya (branch officer), Suresh (bakery owner).*  
Suresh suffers a wrong ATM/transfer debit and lodges a written complaint at his Hubballi branch on **10 August 2026**. The bank neither resolves nor replies by **12 September 2026** (33 days later). Meanwhile, a local journalist files an RTI-style request asking for Suresh's account statement, and Suresh's rival demands the same details. Later, the RBI Ombudsman passes an Award in Suresh's favour. Suresh sends his letter of acceptance to the bank on **5 October 2026**, which the bank receives on **8 October 2026** (Suresh himself had received the Award on **1 October 2026**).

1. Has Suresh waited long enough to approach the RBI Ombudsman, and what is his filing deadline under RB-IOS, 2026? *(Ans: Yes — 30 days elapsed with no reply. Under RB-IOS 2026, he must file free of cost within 90 days of the bank's reply/expiry, via CMS portal, email, or CRPC Chandigarh, helpline 14448.)*  
2. Should Priya hand Suresh's account statement to the journalist or rival? *(Ans: No — secrecy obligation applies; neither a journalist/third-party RTI nor a rival falls under the 4 Tournier exceptions.)*  
3. If the bank wanted to reject a complaint internally before it reached the Ombudsman (supposing it were a commercial bank with 14 banking outlets), what step is mandatory? *(Ans: Auto-escalation to the Internal Ombudsman within 20 days of receipt, and at least 10 days before the RBI/NPCI/card network timeline.)*  
4. From which date does the **bank's** 30-day appeal window start, and from which date does **Suresh's** 30-day appeal window start? *(Ans: Bank's 30 days start from **8 October 2026** — receipt of complainant's letter of acceptance. Suresh's 30 days start from **1 October 2026** — receipt of the Award. Both extendable by up to 30 days.)*  
5. To which Appellate Authority does any appeal lie? *(Ans: Executive Director-in-Charge of CEPD, RBI.)*

**5 Past-Exam Style Questions (points not covered in the case):**

1. **Q:** What is the fee for filing a complaint with the RBI Ombudsman, and who appoints the Ombudsman?  
   **A:** **No fee (₹0)**; appointed by the **Reserve Bank of India (RBI)** (`N3-35`, `N3-38`).  
2. **Q:** What is the status of the Banking Codes and Standards Board of India (BCSBI) today, and where do banks now publish customer commitments?  
   **A:** It was decided to **dissolve BCSBI in 2019**; banks now display their own **Citizen's Charter, Deposit Policy, and Fair Practices Code** on their websites (`FA4-71`, `FA4-72`).  
3. **Q:** If a customer shares their OTP/PIN and suffers an unauthorised electronic debit, who bears the loss before and after reporting to the bank?  
   **A:** **Customer bears the entire loss until reported**; losses occurring **after reporting** are borne by the bank (`FA4-76`).  
4. **Q:** What minimum rank must a bank's Principal Nodal Officer (PNO) hold at Head Office under RB-IOS, 2026?  
   **A:** Not less than **General Manager or equivalent** (`N14-5`).  
5. **Q:** When were State Co-operative Banks (StCBs) and Central Co-operative Banks (CCBs) brought under RB-IOS?  
   **A:** With effect from **November 1, 2025** (`FC-224`).

### 8. Homework

*"A Hosapete shopkeeper whose grievance was handled asks Gowri: 'Suppose a bank's mistake causes me a big loss and I want formal consumer-court compensation instead of just the Banking Ombudsman—which law protects me as a consumer and where do I file?'"*

```
lesson,step,fids,qids
A21,1,FA4-55 FA4-56 FA4-57,PPB-1577 PPB-1578 PPB-1579 PPB-1580
A21,2,FA4-58 FA4-59 FA4-60,
A21,3,FA4-68 FA4-69 FA4-70 FA4-71 FA4-72 FA4-73 FA4-74 FA4-75 FA4-76,
A21,4,FA4-77 FA4-78 FA4-79 FA4-80 FA4-81 N14-3 N14-5 FC-227,PPB-0426 PPB-1607 PPB-1608 PPB-1609 PPB-1610 PPB-1611 PPB-1612 PPB-1614
A21,5,FA4-83 N3-35 N3-38 FC-221 FC-222 FC-224,PPB-0427 PPB-0429 PPB-0430 PPB-1618
A21,6,FA4-84 FA4-85 FA4-86 N3-36 N3-37 N14-4 FC-223 FC-225 FC-226,PPB-0428 PPB-1613 PPB-1615 PPB-1616 PPB-1617 PPB-1619
```

**CHECK notes (A21):**

- Overlapping/duplicate facts kept mapped once per row: `FC-222` overlaps `FA4-83`; `FC-223`, `N3-36`, `N3-37` overlap `FA4-86`; `FC-225` overlaps `FA4-84`/`FA4-85`; `FC-226` overlaps `FA4-85`; `FC-227` overlaps `FA4-80`/`N14-3`.  
- Questions CSV cross-references `FA4-176`, `FA4-177` (on `PPB-1580`), `FA4-22` (on `PPB-1608`), and `FA4-44` (on `PPB-1610`) — those `fid`s are NOT in `ppb_A21_facts.csv` (likely reside in other lesson fact sheets). They are not added to the CSV block above.  
- `PPB-0428` and `PPB-1617` still contain old RB-IOS 2021 wording in their question text/numbers (`20 lacs`, `1 year`); taught with **RB-IOS, 2026** active figures (₹30 lakh / ₹3 lakh / 90 days) and old 2021 values clearly marked as `Old`.  
- `FA4-84` notes `COMING: April 1, 2027` for Para 87Z BC-specific escalation; the general 30-day escalation under RB-IOS 2026 is already in force.  
- `FA4-68`, `N14-3`, `N14-4`, `N14-5`, `FC-223`, `FC-224` carry `check = web` in the facts CSV; planned as usual.
# JAIIB PPB Class Plans — Module A (Part 3: A22, A23, A24)

**Series:** *Keerthana's first year in a branch* — Kadamba Bank, Hosapete branch (near bus stand & market; farmers, shop owners, students, pensioners, two small factories). **Characters:** **Keerthana** (23, botany graduate, asks beginner questions, makes the beginner mistake first) · **Thimmaiah** (30 years at the counter, dry humour, sometimes quotes an old rule) · **Gowri** (calm branch manager, asks *"what could go wrong for the customer, and for us?"* before naming a rule).

---

## Class A22 — Consumer Protection Act, 2019 (COPRA): Rights, Definitions, CCPA & Jurisdiction

### 1. Goal & Opening

**Goal:** Decide who counts as a consumer, whether a bank mistake is a *deficiency in service*, when the CCPA steps in, and which Consumer Commission (District, State, or National) takes the complaint.

**Opening (answers A21's homework):** Morning rush at Kadamba Bank, Hosapete. Basavaraj, a hardware shopkeeper near the market whose complaint was handled by Gowri last week, returns with a crinkled passbook and a question: *"Madam, suppose a bank's mistake causes me a big loss and I want formal consumer-court compensation instead of just the Banking Ombudsman—which law protects me as a consumer and where do I file?"* Keerthana writes *"Consumer Protection Act, 1986 — District Forum, ₹20 lakh?"* on a sticky note and Thimmaiah grins: *"Old notebook, Keerthana! Even the bare 2019 Act's ₹1 crore slab changed in 2021."* Gowri sets the passbook on the desk: *"Before we quote any rupee slab, let's check what could go wrong for Basavaraj—and for us—under the **Consumer Protection Act, 2019 (COPRA)**, which sits alongside the Banking Regulation Act and the Ombudsman scheme without cancelling either."*

---

### 2. Steps

1. **Why COPRA 2019 exists & the 6 consumer rights** — *Link: Basavaraj wants to know which law protects him first, before he picks a court.*  
   - Replaces the old Consumer Protection Act, 1986 (savings clause preserves earlier cases) and applies to all goods and services unless the Central Government notifies otherwise.  
   - **Memory hook for the 6 rights (`S-I-C-H-R-A` — "Safe Customers Hear Real Advice"):** Safety (against hazardous goods/services), Informed, Choose, Heard, Redressal, Awareness. *Right to fair competition* is NOT on the list.  
2. **When it applies & how it sits beside other laws** — *Link: Once Basavaraj knows the law exists, Keerthana asks if it wipes out RBI's Ombudsman.*  
   - Received Presidential assent on **9 August 2019** (Act No. 35 of 2019); most provisions commenced in **July 2020** (different dates can be appointed for different States/provisions). Bare Act text says "except J&K", which ended after the J&K Reorganisation Act, 2019 (Oct 2019).  
   - It is **in addition to, not in derogation of**, other laws (Banking Regulation Act, RERA, etc.): the customer can choose the forum unless barred, and CCPA can refer matters to sectoral regulators (RBI, IRDAI, TRAI) after preliminary inquiry.  
3. **Six new powers COPRA 2019 added** — *Link: Thimmaiah asks why Parliament replaced the 1986 Act at all.*  
   - Story hook: **Five modern gaps closed + one new police officer** — (1) **CCPA** (class-rights regulator), (2) **e-commerce** (digital products included), (3) **product liability** (harm from defective goods/services), (4) **unfair contracts** (one-sided terms declared null and void by State/National Commissions), (5) **e-filing** (e-Daakhil portal), and (6) **court-annexed mediation**.  
4. **Who is a consumer, what is a bank mistake, and who can file** — *Link: Gowri stops Keerthana—"Not every walk-in customer or complaint qualifies."*  
   - Plain counter words:  
     - **Consideration:** money paid or promised (like a fee on a bank challan or a loan processing charge).  
     - **Defect vs Deficiency:** *Defect* = fault in **goods** (a cracked water tank); *Deficiency* = fault, negligence, omission, or withholding info in a **service** (like a passbook entry missed or a cheque wrongly bounced).  
     - **Service:** explicitly includes banking, financing, insurance, transport, telecom, housing; **excludes** free-of-charge services and contracts *of* personal service (employer–employee). Note: contract *for* service IS included.  
     - **Unfair Trade Practice (UTP) vs Restrictive Trade Practice (RTP):** UTP = deceptive selling (false claims, spurious goods, no bill, leaking confidential data); RTP = manipulating price/delivery/supply (including tie-in sales, forcing a customer to buy an extra product).  
     - **Consumer:** buys goods/hires services for consideration (offline or online) **plus** any user/beneficiary using them with the buyer's approval. Excludes resale/commercial purpose—**except** buying exclusively to earn a livelihood by self-employment.  
     - **Complainant:** consumer, registered voluntary consumer association, Central/State Government, CCPA, legal heir, or minor's guardian. **Complaint:** written allegation seeking relief under the Act.  
5. **Three arms: Councils advise, Commissions decide, CCPA polices** — *Link: With Basavaraj confirmed as a consumer, Keerthana asks who actually hears him.*  
   - Story hook: **A-D-P (Advise, Decide, Police)**.  
   - **Councils (advise only, zero judging):** Central (Union Minister of Consumer Affairs; **≥1 meeting/year**), State (State Minister; **≥2/year**), District (District Collector; **≥2/year**).  
   - **Commissions (decide disputes):** 3-tier quasi-judicial — District, State, National (old Act called the lowest tier "Forum"; 2019 calls all three "Commissions").  
   - **CCPA (polices markets & ads):** protects class rights, stops UTPs and misleading ads.  
6. **Inside CCPA — recalls, endorsers & misleading-ad penalties** — *Link: Basavaraj remembers a flashy loan-app ad on his phone and asks if anyone punishes lying ads.*  
   - HQ in **NCR of Delhi**; Chief Commissioner + prescribed Commissioners; **Investigation Wing** headed by a **Director-General**.  
   - Can order **recall** of unsafe goods, **withdrawal** of services, and **reimbursement** of prices (after hearing the other side).  
   - Penalties for **false/misleading ads** (split **civil vs criminal**):  
     - **CCPA civil penalty (s. 21):** fine up to **₹10 lakh** (1st) / **₹50 lakh** (subsequent); **endorser ban** up to **1 year** (1st) / **3 years** (subsequent).  
     - **Criminal punishment (s. 89):** up to **2 years jail + ₹10 lakh** (1st) / **5 years jail + ₹50 lakh** (subsequent).  
7. **Where to file: composition, territorial & pecuniary jurisdiction (2021 Rules)** — *Link: Finally, Gowri answers the second half of Basavaraj's question—"Which building do you walk into?"*  
   - **Composition:** District = President + **≥2 members**; State = President + **≥4 members**; National = President + **≥4 members** (National President up to age 70; members up to age 67).  
   - **Territorial rule (big change from 1986):** now includes **where the complainant resides or personally works for gain** (so Basavaraj can file in Hosapete, not chase a bank's Mumbai HQ!).  
   - **Pecuniary limits (value of consideration PAID, under 2021 Rules — NOT the bare Act text):**  
     - **District Commission:** up to **₹50 lakh** *(Old bare Act s. 34(1): ₹1 crore)*  
     - **State Commission:** **> ₹50 lakh to ₹2 crore** *(Old bare Act s. 47(1)(a)(i): ₹1 crore to ₹10 crore)*  
     - **National Commission:** **> ₹2 crore** *(Old bare Act s. 58(1)(a)(i): > ₹10 crore)*

---

### 3. Depth

| Step | Exam Frequency | How to Teach |
| :---- | :---- | :---- |
| Step 1 (Purpose & 6 Rights) | **Asked often** (`PPB-0431` 36×; `PPB-1622` 1×) | Slow + list all 6 rights with `S-I-C-H-R-A`; flag "fair competition" trap. |
| Step 2 (Assent, Extent, Coexistence) | **Never asked directly** | 1 crisp line each (9 Aug 2019, J&K covered post-Oct 2019, coexists with RBI/RERA). |
| Step 3 (New Features) | **Asked once + inside topic** (`PPB-0433` 1×, `PPB-0431`) | Slow contrast: e-commerce, product liability, unfair contract, e-filing, mediation. |
| Step 4 (Definitions & Consumer Case) | **Asked often** (`PPB-0432` 7×, `PPB-1623` 7×, `PPB-0434` 3×, `PPB-1624` 2×, `PPB-1625` 1×) | Slow + counter examples: giftee/beneficiary, self-employment, diner wet floor, free service. |
| Step 5 (3 Arms & Councils) | **Never asked directly** | 1-line comparison table: Councils advise (1/2/2 meetings) vs Commissions decide vs CCPA polices. |
| Step 6 (CCPA & Penalties) | **Asked often** (`PPB-0436` 4×, `PPB-0435` 3×, `PPB-1626` 3×, `PPB-1627` 1×) | Slow: HQ/DG, recall powers, s. 21 civil fine vs s. 89 criminal jail + fine. |
| Step 7 (Composition & Jurisdiction) | **Asked often** (`PPB-0437` 6×, `PPB-0438` 3×) | Slow + table comparing 2021 Rules vs Old bare Act; stress *consideration paid*. |

---

### 4. Confusions

1. **Defect vs Deficiency** — *1-line test:* Goods you can drop on your foot = **defect**; service you experience (banking/restaurant) = **deficiency**.  
2. **Commercial purpose vs Self-employment** — *1-line test:* Bought to resell or scale a business = **excluded**; bought exclusively to earn own livelihood by self-employment = **protected consumer**.  
3. **CCPA civil penalty (s. 21) vs Criminal punishment (s. 89)** — *1-line test:* Fine only (₹10L/₹50L) + endorser ban (1 yr/3 yr) = **CCPA s. 21**; Jail (2 yr/5 yr) + fine (₹10L/₹50L) = **Criminal s. 89**.  
4. **2021 Rules pecuniary slabs vs Bare Act text** — *1-line test:* Exam wants **today's 2021 Rules** (≤₹50L / >₹50L–₹2Cr / >₹2Cr), **NOT** the bare Act's old ₹1Cr / ₹1Cr–₹10Cr / >₹10Cr.  
5. **Councils vs Commissions** — *1-line test:* Councils **advise** (Central 1×/yr; State & District 2×/yr); Commissions **adjudicate** complaints.

---

### 5. Mind Map

- **Centre:** COPRA 2019  
  - **6 Rights** → Safety & Informed · Choose & Heard · Redressal & Awareness · Not fair competition  
  - **New Powers** → CCPA & e-commerce · Product liability · Unfair contracts · e-filing & mediation  
  - **Definitions** → Defect = goods · Deficiency = service · Banking included · Free service out · Self-employed = in  
  - **3 Arms** → Councils: advise only · Commissions: decide disputes · CCPA: Delhi HQ · DG Investigation Wing  
  - **Penalties** → Ad civil: ₹10L/₹50L · Endorser ban: 1/3 yr · Ad jail: 2/5 yr  
  - **Jurisdiction (2021)** → District ≤ ₹50L · State ₹50L–₹2Cr · National > ₹2Cr · Complainant's residence works

---

### 6. Sums

*Note: A22 has slab-matching rather than formula arithmetic, so the calculator is only used to sum **consideration paid** (ignore the compensation claimed!).*

- **Recipe (`+` only):** Add ONLY fees/price **actually paid as consideration** → compare to `50,00,000` (₹50L) and `2,00,00,000` (₹2Cr).  
- **Example (worked twice):** A customer pays ₹42 lakh for a commercial-turned-personal machine (self-employment) + ₹10 lakh installation service fee = total consideration paid. They claim ₹1.2 crore compensation. Which Commission?  
  - *Slow:* `42 + 10 = 52` lakh. Compare: `52 > 50` and `52 ≤ 200` (₹2Cr) → **State Commission**.  
  - *Fast:* Ignore the ₹1.2 Cr claim! `42 + 10 = ₹52L` → State Commission.  
- **What the examiner leaves out on purpose:** Doesn't remind you that **consideration paid** (not claim amount) decides the tier, and hides the 2021 Rules slab override behind the old ₹1 Cr bare Act trap.

---

### 7. Case & 5 Questions

**Case (5 marks — Dakshin Grameen Bank, Hubballi branch; NOT Kadamba/Hosapete):** Ananya buys a ₹18 lakh bakery oven for her self-run home bakery (sole livelihood) using a loan from Dakshin Grameen Bank, Hubballi, and pays ₹45,000 processing fee. She gifts a box of pastries from the first batch to her friend Meera, who shares them with Meera's cousin Rohan; a broken metal pin inside injures Rohan. Meanwhile, the oven company runs a TV ad falsely promising "100% zero-defect steel — certified!" backed by a film actor. Ananya also claims Dakshin Grameen Bank misled her about mandatory insurance bundled with the loan.

1. Does Ananya qualify as a consumer despite buying an oven for her bakery? *(Yes — buying exclusively for earning livelihood by self-employment is NOT commercial purpose.)*  
2. Can Rohan file a complaint for the pastry injury? *(Yes — any beneficiary/user consuming goods with the buyer's approval is a consumer under s. 2(7).)*  
3. What type of practice is the bank's forced bundling of mandatory insurance? *(Restrictive trade practice — tie-in sale imposing unjustified condition precedent.)*  
4. Which authority can act against the misleading TV ad, and what civil penalty/ban can it impose for a first offence? *(CCPA — fine up to ₹10 lakh; endorser ban up to 1 year.)*  
5. If Ananya sues the oven seller solely on the ₹18 lakh paid, which Commission has pecuniary and territorial jurisdiction? *(District Commission, Hubballi — consideration paid ≤ ₹50 lakh, and complainant resides/works in Hubballi.)*

**5 Past-Exam Style Questions (points not covered in the case):**

1. **Q:** Which of these is NOT one of the six statutory consumer rights under s. 2(9): safety, to be informed, to choose, fair competition? **A:** **Fair competition** (the 6th right is **consumer awareness**).  
2. **Q:** A customer slips on a wet floor at a paid restaurant and gets injured. How is the customer treated under COPRA 2019? **A:** As a **consumer** of a service for consideration; negligence on the floor can be a **deficiency in service**.  
3. **Q:** How often must the Central, State, and District Consumer Protection Councils meet every year? **A:** Central = **at least 1**/year; State & District = **at least 2**/year (all advisory only).  
4. **Q:** What is the criminal punishment under s. 89 for a *subsequent* offence of false or misleading advertisement? **A:** Imprisonment up to **5 years** and fine up to **₹50 lakh**.  
5. **Q:** Under the 2021 Rules, what is the pecuniary jurisdiction of the National Commission (value of goods/services paid as consideration)? **A:** **Exceeds ₹2 crore** (bare Act's ₹10 crore was overridden).

---

### 8. Homework

*"Once the Hosapete customer knows which Consumer Commission has jurisdiction, he asks Keerthana: 'How many years do I have to file my complaint, can we settle it through mediation, and what if the bank wants to appeal?'"*

```
lesson,step,fids,qids
A22,1,FA4-87 FA4-88 FA4-89 N14-1 N17-5,PPB-0431 PPB-1622
A22,2,FA4-90 FA4-91 FA4-92 FA4-93 FA4-94 FA4-95,
A22,3,FA4-96 FA4-97 FA4-98 FA4-99 FA4-100 FA4-101,PPB-0433
A22,4,FA4-102 FA4-103 FA4-104 FA4-105 FA4-106 FA4-107 FA4-108 FA4-109 FA4-110 FA4-111 N3-39,PPB-0432 PPB-0434 PPB-1623 PPB-1624 PPB-1625
A22,5,FA4-112 FA4-113 FA4-114 FA4-115 FA4-116 FA4-117 FA4-118,
A22,6,FA4-119 FA4-120 FA4-121 FA4-122 FA4-123 FA4-124 N14-2,PPB-0435 PPB-0436 PPB-1626 PPB-1627
A22,7,FA4-125 FA4-126 FA4-127 FA4-128 FA4-129 FA4-130 FA4-131,PPB-0437 PPB-0438
```

*Cross-class note (not in CSV block):* `PPB-0431`, `PPB-0432`, `PPB-0437`, and `PPB-0438` also reference `FA4-146` (2-year limitation) and `FA4-161` (unfair contracts ≤ ₹10 Cr), which are placed in **A23** where they are taught in full.

---

## Class A23 — COPRA 2019 Procedure, Appeals, Mediation, Product Liability, Unfair Contracts & Data Protection

### 1. Goal & Opening

**Goal:** Track a consumer complaint from filing through disposal, review, appeal, mediation, and enforcement—and spot when product liability, unfair contracts, or data privacy rules apply.

**Opening (answers A22's homework):** Next afternoon at Kadamba Bank, Hosapete. Basavaraj stands at the counter with a stamped draft complaint and asks Keerthana: *"How many years do I have to file my complaint, can we settle it through mediation, and what if the bank wants to appeal?"* Keerthana guesses *"3 years to file, and ₹25,000 deposit to appeal?"* Thimmaiah chuckles: *"That ₹25,000 cap is the old 1986 rule—today it's flat **50%**!"* Gowri draws a quick timeline on a slip of paper: **2 years** to file, **5 days** to opt into mediation (final, no appeal!), and **45 days** to appeal a District order to State with a **50% pre-deposit**. *"Now let's walk every stop on that timeline so nothing blindsides the branch."*

---

### 2. Steps

1. **The filing clock & District Commission timeline** — *Link: Before any hearing starts, Basavaraj needs to know if he is still on time and how fast the Commission must move.*  
   - **Limitation period:** **2 years** from the date the cause of action arises (delay condonable if sufficient cause is shown and recorded in writing).  
   - **Story hook for disposal clock (`21 → 30+15 → 3/5`):**  
     - **21 days:** admissibility decision (if silent after 21 days, **deemed admitted**).  
     - **30 days (+15 days max = 45 days total):** opposite party gives its written version.  
     - **3 months** disposal target (no lab test) or **5 months** (if commodity analysis/testing needed; reasons in writing for extensions).  
   - Where many unidentifiable consumers suffer loss, minimum sum payable is **25%** of the value.  
2. **Review & higher Commission powers (State & National)** — *Link: What if a Commission makes an obvious mistake, or a term in a loan form looks grossly one-sided?*  
   - **Review power (new in 2019):** District, State, *and* National Commissions can review their own orders within **30 days** for an error apparent on the face of the record.  
   - **State Commission:** original, appellate (from District), and revisional jurisdiction.  
   - **Unfair contracts:** ONLY **State and National** Commissions can declare an unfair term null and void (**District cannot**).  
   - **National Commission:** hears appeals against State Commission orders and CCPA orders (CCPA orders within **30 days**).  
3. **Appeals & the flat 50% pre-deposit** — *Link: If the branch loses at the District level, Thimmaiah wants to know how long we have to appeal and how much cash gets locked up.*  
   - **District → State:** **45 days** *(Old 1986: 30 days)* + **flat 50% pre-deposit** *(Old 1986: 50% or ₹25,000, whichever lower)*.  
   - **State → National:** **30 days** + **50% pre-deposit** (second appeal only on substantial question of law).  
   - **National → Supreme Court:** **30 days** + **50% pre-deposit** (original orders).  
4. **Finality, enforcement & disobeying an order** — *Link: Suppose no appeal is filed—what gives the Commission's order teeth?*  
   - Order is **final** if no appeal is filed; enforced like a **civil court decree** (Order XXI CPC, 1908).  
   - **Non-compliance penalty:** imprisonment **1 month to 3 years**, OR fine **₹25,000 to ₹1 lakh**, OR both (summary trial as JMFC).  
5. **Court-annexed mediation (quick off-ramp)** — *Link: Basavaraj doesn't want a year-long fight; Gowri asks if both sides can settle across a table.*  
   - Consumer mediation cell attached to every District, State, and National Commission.  
   - **5 days** written consent from parties (Commission refers within **5 days** of consent) → settlement report → order recorded within **7 days**.  
   - **Golden rule:** **NO appeal** lies against a mediation settlement order.  
6. **Product liability — manufacturer, service provider, seller (and why banks stay out)** — *Link: One of Hosapete's small factories asks if Kadamba Bank gets sued when a financed machine explodes.*  
   - Three liable parties: (1) **Product manufacturer** (manufacturing/design defect, spec deviation, warranty breach, weak warnings — strict liability even without negligence); (2) **Product service provider** (faulty/deficient service, negligence, withholding info, missing warnings); (3) **Non-manufacturer seller** (if controlling design/packaging, altering product, independent warranty, unknown manufacturer, or failing reasonable care).  
   - **Defences:** barred against seller if product was **misused, altered, or modified** at time of harm (manufacturer exempt if user was under alcohol/unprescribed drug or danger was obvious).  
   - **Bank shield:** **'Product seller' EXCLUDES** anyone acting **only in a financial capacity** (plus sellers of immovable property unless in construction, and incidental professionals).  
7. **Unfair contracts & personal-data protection (COPRA + DPDP Act 2023)** — *Link: Gowri wraps up with two silent risks in branch forms: harsh fine print and leaking customer data.*  
   - **Unfair contract examples:** manifestly excessive security deposits; wholly disproportionate breach penalty (including refusing early debt repayment on applicable penalty); unilateral termination without reasonable cause; unilateral assignment to consumer's detriment.  
   - **Unfair contract slabs (unmodified by 2021 Rules!):** **State ≤ ₹10 crore**, **National > ₹10 crore**.  
   - **Privacy link:** disclosing a consumer's confidential personal info is an **unfair trade practice** unless authorised by law.  
   - **DPDP Act, 2023** (assent **11 August 2023**; phased commencement; Rules notified Nov 2025): digital personal data consent must be **free, specific, informed, unconditional, and unambiguous** with a clear affirmative action; Data Principal may withdraw consent anytime.

---

### 3. Depth

| Step | Exam Frequency | How to Teach |
| :---- | :---- | :---- |
| Step 1 (Limitation & District Procedure) | **Asked often** (`PPB-0439` 3×, `PPB-1628` 1×, `PPB-1629` 1×) | Slow + clock graphic (`2 yrs` → `21d` → `30+15d` → `3/5 mo`); flag free govt hospital exclusion. |
| Step 2 (Review & State/National Powers) | **Asked once** (`PPB-1630` 1×) | 1 crisp table: 30d review (all 3 tiers), unfair contracts (State/National only), CCPA appeals (National). |
| Step 3 (Appeals & 50% Pre-Deposit) | **Never asked directly** | Crisp 1-line card + worked 50% pre-deposit sum (shows old 1986 trap). |
| Step 4 (Finality & Enforcement) | **Never asked directly** | 1-line card: decree of civil court; 1 mo–3 yrs / ₹25k–₹1L. |
| Step 5 (Mediation) | **Never asked directly** | 1-line card: 5d consent → 7d order → no appeal. |
| Step 6 (Product Liability) | **Asked twice** (`PPB-0440` 1×, `PPB-1631` 1×) | Slow: 3 liable roles + financier exclusion under s. 2(37). |
| Step 7 (Unfair Contracts & DPDP) | **Never asked directly** | 1-line cards (note State ≤ ₹10 Cr vs normal ₹2 Cr; `FA4-164` PROVED web fact). |

---

### 4. Confusions

1. **Appeal window: District→State vs State→National vs National→SC** — *1-line test:* **45 days** only for District→State; **30 days** for State→National and National→SC (all three need **50%** pre-deposit).  
2. **Normal pecuniary slab vs Unfair-contract slab** — *1-line test:* Normal complaint = State **>₹50L–₹2Cr** (2021 Rules); Unfair contract = State **≤₹10Cr**, National **>₹10Cr** (2021 Rules didn't change sub-clause (ii)!).  
3. **21-day silence vs 30+15-day silence** — *1-line test:* Commission silent after **21 days** = complaint **deemed admitted**; opposite party silent after **30+15 days** = **ex parte** proceedings can follow.  
4. **Who can declare an unfair contract null and void** — *1-line test:* **State & National** Commissions = YES; **District** Commission = NO.  
5. **Product seller vs Pure financier** — *1-line test:* Store selling/altering goods = product seller (liable); bank acting **only in a financial capacity** = **excluded**.

---

### 5. Mind Map

- **Centre:** COPRA Procedure & Liability  
  - **Filing & District** → 2-year limit · 21d deemed admitted · 30+15d reply · 3 mo / 5 mo disposal  
  - **Review & Appeals** → 30d own review · D→S: 45d · S→N / N→SC: 30d · Flat 50% deposit  
  - **Enforcement** → Civil court decree · 1 mo–3 yrs jail · ₹25k–₹1L fine  
  - **Mediation** → 5d written consent · 7d settlement order · Final, no appeal  
  - **Product Liability** → Manufacturer strict · Service provider · Seller conditions · Financier excluded  
  - **Unfair & Privacy** → State ≤ ₹10Cr · National > ₹10Cr · Confidential leak = UTP · DPDP 2023 consent

---

### 6. Sums

**Recipe — Appeal Pre-Deposit (basic 4-function calculator `+ − × ÷ %`):**

- *Formula:* `Ordered Amount × 50 ÷ 100` (NO ₹25,000 cap!).  
- **Example (worked twice):** A District Commission orders a bank to pay **₹3,60,000** compensation. The bank wants to appeal to the State Commission. What is the mandatory pre-deposit and appeal deadline?  
  - *Slow:* `3,60,000 × 50 = 1,80,00,000` → `÷ 100 = ₹1,80,000`. Deadline = **45 days**.  
  - *Fast:* `3,60,000 × 50% = ₹1,80,000`, within **45 days**.  
- **What the examiner leaves out on purpose:** Does NOT state that the old 1986 cap ("50% or ₹25,000, whichever is lower") is gone—and does NOT remind you that District→State is 45 days (not 30).

---

### 7. Case & 5 Questions

**Case (5 marks — Sahyadri Co-op Bank, Mysuru branch; NOT Kadamba/Hosapete):** Karthik files a complaint against a washing-machine maker and Sahyadri Co-op Bank (which only financed the purchase via a consumer durable loan) 18 months after the machine caught fire due to a factory wiring fault. The District Commission waits 25 days without passing an admissibility order, then notifies the maker. The maker skips replying for 50 days, while Karthik asks the Commission to declare a clause in his loan agreement (allowing the bank to unilaterally cancel his limit without cause) null and void.

1. Was Karthik within the statutory limitation period? *(Yes — 18 months is within 2 years of cause of action.)*  
2. What happened on Day 22 when the District Commission had not decided admissibility? *(Complaint was **deemed admitted** after 21 days.)*  
3. Can Sahyadri Co-op Bank be sued as a "product seller" for the fire? *(No — a person acting only in a financial capacity is excluded from 'product seller' under s. 2(37).)*  
4. Can the District Commission declare the bank's unilateral-termination clause null and void? *(No — only State and National Commissions can declare unfair contract terms null and void.)*  
5. If the maker wants to appeal an order of ₹2,00,000 against it to the State Commission, how much must it deposit and within how many days? *(Flat **50% = ₹1,00,000**, within **45 days**.)*

**5 Past-Exam Style Questions (points not covered in the case):**

1. **Q:** What are the disposal targets for a Consumer Commission when lab testing is NOT required vs when it IS required? **A:** **3 months** (no analysis/testing) vs **5 months** (analysis/testing required).  
2. **Q:** Can a party appeal an order passed pursuant to a mediation settlement? **A:** **No** — mediation settlement orders (recorded within 7 days of settlement report) are final and **non-appealable**.  
3. **Q:** Within how many days can District, State, or National Commissions review their own order for an error apparent? **A:** **30 days**.  
4. **Q:** What is the penalty for non-compliance with a Consumer Commission order? **A:** Imprisonment **1 month to 3 years**, OR fine **₹25,000 to ₹1 lakh**, OR both.  
5. **Q:** Under the DPDP Act, 2023, what characteristics must a Data Principal's consent have? **A:** **Free, specific, informed, unconditional, and unambiguous**, with a clear affirmative action (and withdrawable anytime).

---

### 8. Homework

*"A retired schoolteacher in Hosapete who wants official records from a public-sector bank asks Keerthana: 'If I am not filing a consumer complaint, I just want official information from a public authority under law—how do I ask, how long do they have to reply, and can they refuse private customer details?'"*

```
lesson,step,fids,qids
A23,1,FA4-132 FA4-133 FA4-134 FA4-135 FA4-136 FA4-146,PPB-0439 PPB-1628 PPB-1629
A23,2,FA4-137 FA4-138 FA4-139 FA4-140,PPB-1630
A23,3,FA4-141 FA4-142 FA4-143 FA4-144,
A23,4,FA4-145 FA4-147 FA4-148 FA4-149,
A23,5,FA4-150 FA4-151 FA4-152 FA4-153,
A23,6,FA4-154 FA4-155 FA4-156 FA4-157 N3-40,PPB-0440 PPB-1631
A23,7,FA4-158 FA4-159 FA4-160 FA4-161 FA4-162 FA4-163 FA4-164,
```

*Note:* `FA4-164` (`check=web`, `today=PROVED`) is included directly in Step 7 as planned.

---

## Class A24 — Right to Information (RTI) Act, 2005

### 1. Goal & Opening

**Goal:** Know who can file an RTI request, which banks are covered, what is exempt (including the Nov 2025 DPDP amendment), every fee and day-count deadline, how appeals work, and how the CIC/SIC penalise a defaulting PIO.

**Opening (answers A23's homework):** Quiet Monday morning at Kadamba Bank, Hosapete. Master Raghavendra, a retired schoolteacher, hands Keerthana a ₹10 postal order and asks: *"If I am not filing a consumer complaint, I just want official information from a public authority under law—how do I ask, how long do they have to reply, and can they refuse private customer details?"* Keerthana points to the notice board by the door and whispers to Thimmaiah: *"Wait—can he ask for his neighbour's FD balance too? And do we charge him if we reply late?"* Thimmaiah sighs: *"Give me the old rulebook and I'll say '5-year CIC term' and 'free only for BPL'—better ask Gowri."* Gowri taps the RTI receipt book: *"Every citizen can ask, we normally have **30 days** (miss it and copies are **free**!), and **private customer details** sit behind confidentiality—plus the DPDP Act updated that privacy clause in November 2025."*

---

### 2. Steps

1. **Who can ask & where RTI applies** — *Link: First check whether Master Raghavendra qualifies and whether every Indian region/agency is covered.*  
   - **Section 3:** **all citizens of India ONLY** (foreign nationals, companies, juristic persons are NOT eligible).  
   - Extends to the **whole of India** (J&K exclusion omitted w.e.f. **31 Oct 2019** by Act 34 of 2019).  
   - Commencement: ss. 4(1), 5(1)-(2), 12, 13, 15, 16, 24, 27, 28 came into force **at once**; remaining provisions on the **120th day**.  
   - **Second Schedule:** Central intelligence & security organisations are exempt—**EXCEPT** allegations of **corruption** and **human rights violations** (human-rights info needs CIC approval and must be given within **45 days**).  
2. **Core definitions — Public Authority vs Competent Authority vs Information** — *Link: Master Raghavendra asks whether private banks like ICICI or Infosys must answer RTI too.*  
   - **Public Authority:** bodies created by/under the Constitution, Parliament/State law, Govt notification, plus bodies & NGOs **substantially financed** directly/indirectly by Govt funds. **Private sector entities** (e.g., Infosys, ICICI Bank) are **NOT** public authorities—though info about them accessible by a regulator (like RBI) under another law **can** be sought through that regulator!  
   - **Appropriate Government:** Central Govt (includes **UT administration** bodies!) vs State Govt.  
   - **Competent Authority:** Speaker/Chairman (legislatures), Chief Justice of India (SC), Chief Justice (HC), **President/Governor** (constitutional bodies), administrator (Art. 239).  
   - **Information:** any material in any form (records, memos, e-mails, opinions, contracts, reports, samples, models, electronic data) + private-body info accessible under another law. **Record:** paper files, manuscripts, microfilm/microfiche, computer material.  
   - **Right to Information includes:** inspecting work/documents/records, taking notes/extracts/certified copies, certified samples of material, and electronic/printout copies (NOT asking for legal advice not held on record).  
   - **Third party:** any person other than the citizen asking—**expressly includes a public authority**.  
3. **What can be refused (s. 8, s. 9) & the DPDP Act Nov 2025 update** — *Link: Now answer Master Raghavendra's question about private customer details.*  
   - Exempt categories under **s. 8(1)** (remember bank-desk favourites):  
     - **Breach of privilege** of Parliament or State Legislature;  
     - **Commercial confidence**, trade secrets, IP harming third-party competitive position (unless larger public interest);  
     - **Fiduciary relationship** (bank–customer secrecy! — unless larger public interest);  
     - **Cabinet papers** (Council of Ministers/Secretaries/officers deliberations; decisions & reasons go public once complete);  
     - **Personal information** *(Old bare Act text: unrelated to public activity/interest or privacy invasion; **updated w.e.f. 13 Nov 2025** by DPDP Act, 2023 s. 44(3) via G.S.R. 843(E)!)*.  
   - **Public-interest override (s. 8(2)):** STILL fully operative even after the DPDP amendment! Access may be given if public interest outweighs harm.  
   - **Severability:** if one paragraph is exempt, **give the rest** that can reasonably be severed.  
   - **Copyright rejection (s. 9):** CPIO/SPIO may reject if access infringes copyright held by someone **other than the State**.  
4. **Proactive duties & the branch notice board (s. 4)** — *Link: Gowri points to the wooden notice board near the entrance—"A good branch answers before anyone even files."*  
   - Maintain cataloged/indexed records and computerize/network nationwide (subject to resources).  
   - **17 categories** of proactive disclosure published within **120 days** of enactment, **updated every year** (including CPIO/CAPIO/FAA names, duties, fees, and procedures on the branch notice board).  
   - Publish key policy facts and give reasons for administrative/quasi-judicial decisions to affected persons; constantly maximise *suo motu* disclosure online.  
5. **The RTI officers in a bank — CPIO/SPIO, APIO & deemed PIO** — *Link: Master Raghavendra asks who actually takes his envelope at a bank.*  
   - **CPIO/SPIO** at all administrative units (Head/Zonal/Regional Offices) and **CAPIO/SAPIO (= APIO, Assistant Public Information Officer)** at sub-divisional/sub-district level (branches/sub-offices) — both designated within **100 days** of enactment.  
   - Duty: render reasonable assistance (including reducing **oral requests to writing**).  
   - **Deemed PIO:** any other officer whose help the CPIO/SPIO seeks is **treated as a CPIO/SPIO** for any contravention (so a lazy branch officer can't dodge the ₹250/day penalty!).  
6. **How to file, exact fees, BPL exemption & transfer** — *Link: Master Raghavendra puts his ₹10 postal order on the desk and asks if he must explain why he wants the record.*  
   - Written or electronic (English, Hindi, or local official language); **NO reason** needed and no personal details beyond contact info.  
   - **Application fee (Rule 3):** **₹10** (ordinarily ≤500 words, **cannot reject** solely for exceeding 500 words).  
   - **Copying/inspection fees (Rule 4):** **₹2/page** (A-3 or smaller); **actual cost** for larger paper; **₹50** per diskette/floppy; inspection **FREE for 1st hour**, then **₹5 per subsequent hour or fraction**.  
   - **BPL exemption (Rule 5):** BPL applicant with certificate pays **zero** under **both Rule 3 and Rule 4** (application AND copying/inspection).  
   - **Transfer (s. 6(3)):** if another public authority holds the info, transfer within **max 5 days** from receipt (don't reject!).  
7. **The RTI clock & appeals** — *Link: Once Gowri stamps the RTI receipt, the countdown starts.*  
   - **Story hook for all deadlines (`48h → 30d → 35d → 40d → 45d`):**  
     - **48 hours:** **life or liberty** of a person.  
     - **30 days** (calendar days): normal request (silence = **deemed refusal**, NOT approval!).  
     - **35 days** (`30 + 5`): filed through an **APIO** (CAPIO/SAPIO).  
     - **40 days:** confidential **third-party** info (5d notice + 10d third-party say → decision within 40d).  
     - **45 days:** human-rights info from exempted Second Schedule agency (with CIC approval) **OR** max total for **First Appeal**.  
   - **Late reply = FREE:** miss the s. 7(1) deadline → info must be given **free of charge** (s. 7(6)).  
   - **First Appeal:** to senior officer (First Appellate Authority) within **30 days** (disposal in **30 days**, max **45 days total** with written reasons).  
   - **Second Appeal:** to CIC/SIC within **90 days** (delay condonable).  
   - **Burden of proof (onus):** lies on the **CPIO/SPIO** to prove denial was justified—NOT on the citizen.  
8. **CIC/SIC, 2019 Amendment, PIO penalties & overriding effect** — *Link: What if the bank stonewalls all the way to Delhi?*  
   - **Section 18 complaints vs Section 19 appeals:** under s. 18, CIC/SIC inquires with **civil court powers** (summons, oath, discovery); CIC/SIC decisions are **binding**. Can order compliance steps, **compensation payable by the PUBLIC AUTHORITY**, or penalties on the PIO.  
   - **CIC (Central):** Chief IC + **≤10** ICs; appointed by **President** on recommendation of **PM (Chair) + LoP (Lok Sabha) + nominated Union Cabinet Minister**. Removed by President after **Supreme Court** inquiry.  
   - **SIC (State):** State Chief IC + **≤10** State ICs; appointed by **Governor** on recommendation of **CM (Chair) + LoP (Assembly) + nominated Cabinet Minister**. Removed by Governor after **Supreme Court** inquiry (NOT High Court!).  
   - **2019 Amendment (Act 24 of 2019) + Rules G.S.R. 810(E) (24 Oct 2019):** shifted term & pay from statutory 5 years to **Central Govt rules** (even for State ICs!). Today: **3-year tenure** (age cap **65**), **CIC = ₹2,50,000/month**, **Central IC / SCIC / State IC = ₹2,25,000/month**.  
   - **PIO penalty (s. 20):** **₹250/day**, max **₹25,000** (after hearing); persistent failure → recommend disciplinary action under service rules. Good-faith shield (s. 21) does NOT cover malafide denial.  
   - **Overriding effect (s. 22):** RTI overrides the **Official Secrets Act, 1923** and inconsistent laws. Civil courts barred from suits against RTI orders (High Court Art. 226 / SC Art. 32 writs survive).

---

### 3. Depth

| Step | Exam Frequency | How to Teach |
| :---- | :---- | :---- |
| Step 1 (Citizens, Extent, Sec 3) | **Asked often** (`PPB-0441` 29×, `PPB-1635` 3×, `PPB-0444` 1×) | Slow: citizens only (no UK citizen/company), J&K 31 Oct 2019, Sec Sch 45d exception. |
| Step 2 (Definitions) | **Asked often** (`PPB-0442` 3×, `PPB-1634` 3×, `PPB-1636` 2×, `PPB-1632` 1×) | Slow: private bank vs regulator, Competent Authority list, inspect/samples vs legal advice. |
| Step 3 (Exemptions & DPDP) | **Asked once + inside topic** (`PPB-0443` 1×, `PPB-1643`) | Slow: fiduciary/commercial/Cabinet/privilege + Nov 2025 DPDP s. 44(3) + s. 8(2) alive. |
| Step 4 (s. 4 Proactive & Notice Board) | **Asked twice** (`PPB-1633` 1×, `PPB-1637` 1×) | 1 crisp table: 17 categories, 120d update yearly, branch notice board items. |
| Step 5 (PIO / APIO / Deemed PIO) | **Asked often** (`PPB-0445` 6×, `PPB-0446` 3×, `PPB-0447` 2×, `PPB-1638` 1×) | Slow: 100d designation, APIO full form + level, deemed PIO liability. |
| Step 6 (Filing, Fees, BPL, Transfer) | **Inside topic** (`PPB-0441`, `PPB-0444`, `PPB-0449`) | Crisp list + worked fee sum (₹10, ₹2/pg, free 1st hr + ₹5/hr, BPL ₹0, 5d transfer). |
| Step 7 (Timelines & Appeals) | **Asked often** (`PPB-0449` 5×, `PPB-0448` 2×, `PPB-1639` 1×, `PPB-1640` 1×) | Slow clock (`48h/30/35/40/45`); 1st 30d, 2nd 90d, onus on PIO, deemed refusal, free if late. |
| Step 8 (CIC/SIC, 2019 Rules, Penalty) | **Asked often** (`PPB-1641` 2×, `PPB-1642` 1×, `PPB-1643` 1×) | Slow: PM/LoP/Minister (no CJI!), 3 yrs / ₹2.5L / ₹2.25L, ₹250/day max ₹25k, OSA override. |

---

### 4. Confusions

1. **100 days vs 120 days** — *1-line test:* **100 days** = designate PIOs/APIOs (s. 5); **120 days** = publish 17 proactive categories (s. 4) & remaining Act provisions start.  
2. **45 days vs 30+45 days (First Appeal)** — *1-line test:* Total max for First Appeal is **45 days** (NOT 75!).  
3. **Public Authority vs Competent Authority** — *1-line test:* **Public Authority** = the govt-funded body (PSB, funded NGO); **Competent Authority** = constitutional head (Speaker, CJI, HC CJ, President/Governor).  
4. **Compensation (s. 19(8)(b)) vs Penalty (s. 20)** — *1-line test:* Compensation = paid by the **public authority**; Penalty (₹250/day, max ₹25,000) = paid by the **PIO** personally.  
5. **Old 5-year / SCIC pay vs 2019 Rules** — *1-line test:* Today = **3 years** (age 65); **CIC = ₹2.50L**, **Central IC = ₹2.25L**, **SCIC = ₹2.25L**, **State IC = ₹2.25L**.

---

### 5. Mind Map

- **Centre:** RTI Act, 2005  
  - **Scope** → Citizens only · Whole India (Oct 2019) · Private banks excluded · Regulator route exists  
  - **Exemptions** → Fiduciary & commercial · Cabinet & privilege · DPDP s. 8(1)(j) (Nov 2025) · s. 8(2) override alive  
  - **Officers (100d)** → CPIO/SPIO (unit) · CAPIO/SAPIO (sub-district) · Deemed PIO liable  
  - **Fees** → App ₹10 · Copy ₹2/page · Inspection 1st hr free · Late/BPL = ₹0  
  - **Clocks** → 48h life/liberty · 30d normal · 35d APIO · 40d 3rd-party · 45d human rights  
  - **Appeals** → 1st: 30d (max 45d) · 2nd: 90d CIC/SIC · Onus on PIO  
  - **CIC / SIC** → 3 yr / age 65 · CIC ₹2.5L · Others ₹2.25L · SC removal inquiry  
  - **Teeth** → ₹250/day, max ₹25k · Overrides OSA 1923

---

### 6. Sums

**Recipe A — PIO Delay Penalty (s. 20):** `Delay Days × 250`, capped at **`25,000`**.

- **Example (worked twice):** A PIO delays info by **120 days** without reasonable cause (normal 30-day limit already passed). What is the s. 20 penalty?  
  - *Slow:* `120 × 250 = 30,000`. Compare to statutory cap `25,000` → **₹25,000** (NOT ₹30,000!).  
  - *Fast:* `120 > 100 days` (`25,000 ÷ 250 = 100`) → straight to cap **₹25,000**.  
- **What the examiner leaves out on purpose:** Doesn't mention the **₹25,000 maximum cap** (or asks total days from receipt so you forget to subtract the allowed 30 days first!).

**Recipe B — RTI Copying + Inspection Fee (non-BPL, timely reply):** `(Pages × 2) + (Extra Hours × 5) + 10 app fee`.

- **Example (worked twice):** A non-BPL citizen submits an RTI (₹10 paid), inspects records for **2 hours 15 minutes**, and wants **15 A-4 copies** (supplied on Day 20). Extra fee payable?  
  - *Slow:* 1st hour free; remaining `1 hr 15 min` counts as **2** subsequent hours (`fraction = 1 hr`) → `2 × 5 = ₹10`. Copies: `15 × 2 = ₹30`. Extra fee = `10 + 30 = ₹40` (total with app fee = ₹50).  
  - *Fast:* `2 × 5 + 15 × 2 = ₹40` extra (if supplied on Day 35, answer = **₹0** under s. 7(6)!).  
- **What the examiner leaves out on purpose:** Leaves out that a **fraction of an hour** counts as a full ₹5, and forgets to flag if reply was **after 30 days** (free!).

---

### 7. Case & 5 Questions

**Case (5 marks — Vindhya National Bank, Bhopal; NOT Kadamba/Hosapete):** Meena (an Indian citizen, not BPL) files an RTI application with Vindhya National Bank's CAPIO in Bhopal asking for (a) the bank's loan-policy circular on overdue interest and (b) details of her neighbour Suresh's fixed deposit. She pays ₹10. The bank replies on Day 42 (no third-party notice issued, no APIO-transfer excuse), refusing everything in one line and demanding ₹20 for 10 A-4 pages of the circular.

1. What was the bank's deadline when filed via the CAPIO? **35 days** (`30 + 5 days` for APIO).  
2. Was the bank right to refuse the entire request including the circular? **No** — under **severability**, the non-exempt circular must be given even if Suresh's FD details are refused (fiduciary relationship / personal info).  
3. Can the bank charge ₹20 for the 10 pages on Day 42? **No** — replying after the 35-day limit means info must be supplied **free of charge** (s. 7(6)).  
4. Where does Meena file her First Appeal, and within how many days? Before the **First Appellate Authority** (officer senior to CPIO) within **30 days** of decision/expiry.  
5. Who bears the burden of proving the denial was justified? **The CPIO/SPIO**, not Meena.

**5 Past-Exam Style Questions (points not covered in the case):**

1. **Q:** Can a UK citizen living in Bengaluru for business file an RTI application? **A:** **No** — Section 3 grants the right to **citizens of India only**.  
2. **Q:** Who appoints the CIC, and who sits on the 3-member selection committee? **A:** **President of India**, on recommendation of **PM (Chair) + Leader of Opposition in Lok Sabha + a Union Cabinet Minister nominated by the PM**.  
3. **Q:** What is the deadline to supply information concerning a person's life or liberty? **A:** **48 hours** from receipt of the request.  
4. **Q:** Under the 2019 RTI Rules, what is the tenure and fixed monthly salary of the State Chief Information Commissioner (SCIC)? **A:** **3 years** (up to age 65), **₹2,25,000/month** (same as State IC, NOT ₹2,50,000).  
5. **Q:** Does the Official Secrets Act, 1923 override the RTI Act? **A:** **No** — under s. 22, **RTI overrides** the Official Secrets Act, 1923 and inconsistent laws.

---

### 8. Homework

*"With the counter closed on a busy month-end at Kadamba Bank—deposits, cheques, KYC, grievances, COPRA, and RTI all behind you—a Hosapete rice-mill owner walks up to Gowri asking for a ₹40 lakh working-capital loan. Before Module B begins, list the first three things a bank officer must check before lending a single rupee."*

```
lesson,step,fids,qids
A24,1,FA4-165 FA4-166 FA4-167 FA4-168 N17-6,PPB-0441 PPB-0444 PPB-1635
A24,SAME,FA4-179,
A24,2,FA4-169 FA4-170 FA4-171 FA4-172 FA4-173 FA4-174 FA4-175,PPB-0442 PPB-1632 PPB-1634 PPB-1636
A24,3,FA4-176 FA4-177 FA4-178 FA4-180 FA4-181 FA4-182 FA4-183 N4-1 N4-2,PPB-0443
A24,4,FA4-184 FA4-185 FA4-186 FA4-187,PPB-1633 PPB-1637
A24,5,FA4-188 FA4-189 FA4-190 FA4-191 N4-3,PPB-0445 PPB-0446 PPB-0447 PPB-1638
A24,6,FA4-192 FA4-193 FA4-194 FA4-195 FA4-196 FA4-197 FA4-198,
A24,7,FA4-199 FA4-200 FA4-201 FA4-202 FA4-203 FA4-204 FA4-205 FA4-206 FA4-207,PPB-0448 PPB-0449 PPB-1639 PPB-1640
A24,8,FA4-208 FA4-209 FA4-210 FA4-211 FA4-212 FA4-213 FA4-214 FA4-215 FA4-216 FA4-217 FA4-218 FA4-219 FA4-220 FA4-221 FA4-222 FA4-223 FA4-224,PPB-1641 PPB-1642 PPB-1643
```

*SAME / cross-class notes:* `FA4-179` duplicates `N17-6` (s. 3 citizens' right). `PPB-1633` also references `FA4-44` from an earlier Module A lesson (RBI branch notice board norms), which is outside A24's facts CSV so it is NOT placed inside the CSV block above. `FA4-211` and `FA4-215` are marked `PROVED` in `today`.

---

## Closing Structural Review (A18–A24)

- **Density imbalance:** **A24 (64 facts, 21 Qs)** and **A22 (49 facts, 14 Qs)** are heavy and benefit from being split mentally into two short phone sittings (e.g., A24 Steps 1–4 vs 5–8), whereas **A23 (34 facts, only 6 Qs)** is light on past questions and best taught briskly via its 1-line cards for appeals/mediation/unfair contracts.  
- **Cross-class dependencies:** A22's questions (`PPB-0431`, `PPB-0432`, `PPB-0437`, `PPB-0438`) pull forward A23's `FA4-146` (2-year limit) and `FA4-161` (unfair-contract ₹10 Cr cap), and A24's `PPB-1633` cites earlier notice-board fact `FA4-44`; the A22→A23→A24 homework handoffs bridge these cleanly, while `DPDP Act, 2023` threads across both A23 (`FA4-163`, `FA4-164`) and A24 (`FA4-176`, `FA4-177`, `FA4-182`).