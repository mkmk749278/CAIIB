# JAIIB PPB — Teaching Plan: Classes C06 to C08 (Part 1 of 2)

**Paper:** JAIIB — Principles & Practices of Banking (PPB) · **Module C:** Banking Technology  
**Target Exam:** May 2027 (rules as at 31 Dec 2026)  
**Audience:** Beginner bank officer with no commerce or IT background  
**Paper Story:** *Keerthana's first year in a branch* — Kadamba Bank, Hosapete branch (near the bus stand & market): **Keerthana** (23, new botany-grad officer), **Thimmaiah** (30 years at the counter, dry humour), **Gowri** (calm branch manager).

## Input Verification Table (C06–C11)

All 12 input CSV files from `CAIIB/JAIIB/PPB/_plan/` were downloaded and verified to the last row before planning:

| Class | Facts File | Verified Facts | First → Last `fid` | Questions File | Verified Questions | First → Last `qid` | Status |
| :---- | :---- | :---: | :---- | :---- | :---: | :---- | :---- |
| **C06** | `C06_facts.csv` | 40 | `FC-105` → `N23-10` | `C06_questions.csv` | 28 | `PPB-0959` → `PPB-2318` | Verified |
| **C07** | `C07_facts.csv` | 16 | `FC-133` → `N15-8` | `C07_questions.csv` | 50 | `PPB-0981` → `PPB-1879` | Verified |
| **C08** | `C08_facts.csv` | 34 | `FC-145` → `N25-8` | `C08_questions.csv` | 34 | `PPB-1014` → `PPB-2287` | Verified |
| **C09** | `C09_facts.csv` | 30 | `FC-17` → `FC-261` | `C09_questions.csv` | 37 | `PPB-0877` → `PPB-2329` | Verified |
| **C10** | `C10_facts.csv` | 35 | `FC-167` → `N8-27` | `C10_questions.csv` | 35 | `PPB-1042` → `PPB-2308` | Verified |
| **C11** | `C11_facts.csv` | 51 | `FC-180` → `FC-236` | `C11_questions.csv` | 28 | `PPB-1059` → `PPB-2316` | Verified |
| **Total** | **6 files** | **206** | — | **6 files** | **212** | — | **100% Match** |

---

# Class C06 — From EFT to e-RUPI: Electronic Payments

**Syllabus:** `C4.4 C4.6 C4.7 C4.8 C5.1 C5.3 C9.1` | **Facts:** 40 | **Questions:** 28

## 1. Goal & Opening

**Goal:** Trace every electronic rupee from law and clearing rails to cheques, bulk mandates, citizen apps, and e-RUPI vouchers — and answer all 28 past-exam patterns without confusing look-alikes.

**Opening (Kadamba Bank, Hosapete branch — answering C05's homework):**  
**Mallikarjun**, a wholesale grain merchant, leans across the counter holding three items: a supplier's **₹3.5 lakh** bill, a crisp **₹80,000** cheque, and a printed QR voucher from a state seed scheme. *"Madam, NEFT, RTGS, IMPS, or UPI — which moves my ₹3.5 lakh fastest without fees? Do I have to mail this cheque to Bengaluru? And my farm worker has only a button phone — can he use this voucher?"*  
**Keerthana** (23, new botany-grad officer) pauses at the keyboard. **Thimmaiah** (30 years at the counter) taps the brass paperweight and grins: *"Same seed, different irrigation pipes. Today we trace the pipes before we open the tap."* **Gowri** (calm branch manager) nods: *"Start with the rulebook that lets any pipe exist."*

## 2. Teaching Steps (7 Connected Steps)

### Step 1 — Payment Rules & World Rails *(PSS Act 2007 + Global EFT)*

*Facts: `FC-105` `FC-106` `FC-107` `FC-108` `N7-11` | Qs: `PPB-0959` `PPB-0960` `PPB-0961` `PPB-0962` `PPB-0963` `PPB-0964` `PPB-0965` `PPB-1847`*

- **Plain English + branch object:** Like a **branch licence plaque** on the wall, **PSS Act, 2007** gives RBI sole gatekeeping power: **Sec 4(1)** — no one except RBI can run a payment system without RBI authorisation; **Sec 18** — RBI issues binding directions; **Sec 25** — bouncing an electronic transfer for insufficient funds is a punishable offence, analogous to cheque bounce (NI Act Sec 138).  
- **India's timeline:** Paper clearing → SEFT & ECS (1990s) → RTGS (2004) → NEFT (2005) → IMPS (2010) → UPI (2016). Note: **NSS (National Settlement Service)** is RBI's back-office interbank ledger, *not* a customer-facing EFT facilitator.  
- **World rails (memory peg):** **CHAPS** = UK (sterling RTGS, Bank of England, final & irrevocable once settled); **CHIPS & Fedwire** = USA (USD); **CHATS** = Hong Kong (RTGS); **TARGET2/T2** = Eurozone. Under **US UCC Article 4A**, EFT starts with an electronic/wire payment order to a bank.  
- *Link to Step 2:* Before money moved on wires, it moved on paper cheques — and scanners still read them.

### Step 2 — Paper to Image *(MICR, EDI & CTS)*

*Facts: `FC-114` `FC-115` `FC-116` `FC-117` `FC-118` `FC-119` `FC-120` `N7-12` | Qs: `PPB-0974` `PPB-0975`*

- **Plain English + branch object:** Flip a cheque under Thimmaiah's **UV lamp & tray**. The **MICR band** (Magnetic Ink Character Recognition, **E-13B font** on **8" × 3⅔"** MICR paper) is **9 numeric digits**: `3 city + 3 bank + 3 branch` (unlike **IFSC**: 11 alphanumeric).  
- **CTS (Cheque Truncation System):** The **presenting (collecting) bank** — *not* the paying bank — stops ("truncates") the physical cheque, scans it, sends the image + MICR data, and retains the paper for **10 years**.  
- **Latest rules (as at 31 Dec 2026):** Three regional grids (Delhi, Chennai, Mumbai) merged into one **National Grid (NGCH, Chennai)** w.e.f. **13 Oct 2023**. Under **Continuous Clearing** (RBI circular **13 Aug 2025**), drawee banks must confirm within *Item Expiry Time* or the cheque is deemed approved. Under **Positive Pay System (PPS)**, banks *must* offer PPS for cheques of **₹50,000+** (customer's choice; banks may mandate at **₹5 lakh+**).  
- **EDI (Electronic Data Interchange):** Computer-to-computer exchange of structured invoices/POs/payment advices (UN/EDIFACT, ANSI X12) — zero manual re-typing.  
- *Link to Step 3:* Scanning a cheque still waits for an image — what if we drop the paper completely and send instructions in timed buses?

### Step 3 — Retail Batch Rail *(NEFT 24x7 & Two-Level Architecture)*

*Facts: `FC-121` `FC-122` `FC-123` `FC-124` | Qs: `PPB-0976` `PPB-0977`*

- **Plain English + branch object:** Picture the **branch out-tray cleared every 30 minutes** like a shuttle bus. Every e-payment system has two halves: **messaging/clearing** (carrying instructions) and **settlement** (moving cash between banks).  
- **Two-level architecture:** **DNS (Deferred Net Settlement)** bundles retail transfers and settles the *net* difference per batch (**NEFT**), while **RTGS** settles each high-value payment individually and instantly (**gross**).  
- **NEFT rules:** Runs **24x7x365** (since **16 Dec 2019**) in **48 half-hourly batches** (first settles after 00:30, last ends at 00:00). **No RBI minimum or maximum** for account-to-account transfers (walk-in cash cap: **₹50,000**). **₹0 charge** for online NEFT from savings accounts (since **1 Jan 2020**). *(Fedwire is US, not an Indian EFT rail.)*  
- *Link to Step 4:* For Mallikarjun's ₹3.5 lakh grain invoice, he can skip the 30-minute bus and take the dedicated express lane.

### Step 4 — High-Value Instant Rail *(RTGS, DVP, PPIs & Aggregators)*

*Facts: `FC-125` `FC-126` `FC-127` `FC-128` `FC-129` | Qs: `PPB-1852` `PPB-1853`*

- **Plain English + branch object:** **RTGS** is like a **single-passenger VIP escort** from teller to teller — no waiting for a batch. Runs **24x7x365** (since **14 Dec 2020**), minimum **₹2,00,000**, **no maximum**. Inward is free; outward max charge (excl. GST): **₹25** (₹2L–₹5L) and **₹50** (>₹5L). Delayed credit/return by recipient bank = penalty at **current Repo Rate + 2%**.  
- **Combined lens (UPI vs NEFT vs RTGS):** All three are 24x7x365. RBI runs NEFT & RTGS; NPCI runs UPI (₹1L/day general; ₹5L for IPO/Retail Direct/tax/education/hospital).  
- **DVP (Delivery Versus Payment):** Operated by **CCIL** for Government Securities — settles securities and money *simultaneously* so neither side risks losing principal.  
- **PPIs & Aggregators:** Full-KYC reloadable PPI wallets cap outstanding balance at **₹2,00,000** (Small PPIs: ₹10,000/month). Online, Physical PoS, and Cross-Border Payment Aggregators fall under RBI's consolidated Master Direction (**15 Sep 2025**, updated **11 Nov 2026**) under PSS Act 2007 & FEMA 1999.  
- *Link to Step 5:* One-off transfers are easy — how does a bank handle *lakhs* of monthly EMIs, salaries, and subsidies at once?

### Step 5 — Bulk Clearing & Umbrella Body *(NACH & NPCI)*

*Facts: `FC-130` `FC-131` `FC-132` | Qs: `PPB-0978` `PPB-0979` `PPB-0980` `PPB-1854`*

- **Plain English + branch object:** Think of a **rubber stamp batch** for 10,000 standing instructions. **NACH (National Automated Clearing House)**, run by NPCI, replaced fragmented regional ECS systems for bulk repetitive transfers: **NACH Credit** (subsidies/DBT, dividends, salaries) and **NACH Debit** (EMIs, SIPs, utility bills).  
- **Penalty hook:** Failed NACH reversal TAT is **T+1 calendar day** by the beneficiary bank; delay beyond T+1 = **₹100/day** penalty.  
- **NPCI:** Not-for-profit umbrella body (Sec 25 of Companies Act 1956 → **Sec 8 of 2013 Act**), promoted by **10 core banks**: SBI, PNB, Canara, BoB, Union Bank, BoI, ICICI, HDFC, Citibank N.A., and HSBC.  
- **Mobile access:** NEFT, RTGS, UPI, IMPS, and AePS (via micro-ATM/BC) are all mobile-accessible; today **IMPS, UPI, and RTGS** all run instant 24x7 (pre-Dec 2020 keys picked IMPS alone).  
- *Link to Step 6:* Beyond interbank pipes, citizens carry whole branches in their pockets — including digital currency and note readers.

### Step 6 — Citizen Digital Rails *(BHIM, DigiLocker, UMANG, PMJDY, MANI, CBDC)*

*Facts: `FC-141` `FC-142` `FC-143` `FC-144` `N7-19` `N15-9` | Qs: `PPB-1012` `PPB-1013` `PPB-1880` `PPB-1881` `PPB-1882` `PPB-1883`*

- **Plain English + branch object:** Lay out the **lobby helpdesk apps**:  
  - **BHIM:** NPCI's simple UPI payment app. *(Also note **NUUP `*99#`** feature-phone banking, ₹5,000/txn — `C07` overlap.)*  
  - **DigiLocker:** Digital vault legally at par with physical originals (IT Act 2000). **3 stakeholders:** *Residents, Issuers, Requestors*. Pairs with **e-Sign** across IT, banking, passport, telecom, and education.  
  - **UMANG:** MeitY + NeGD unified app for Central, State & local e-governance.  
  - **PMJDY:** Zero-balance BSBD account + free RuPay debit card with **₹2 lakh** accident cover + **₹10,000** OD *(post-Aug 2018; old was ₹1L/₹5,000)*.  
  - **MANI App** (launched **1 Jan 2020**): Helps visually impaired identify banknote *denominations* — **does NOT detect counterfeits**. (Other RBI platforms: *Retail Direct* for G-Secs, *DAKSH* SupTech, *UDGAM* unclaimed deposits, *PRAVAAH* regulatory filings.)  
  - **CBDC / Digital Rupee (e₹):** Direct **liability of RBI** and sovereign legal tender; *complements* (does not replace) cash and aids targeted DBT.  
- *Link to Step 7:* Finally, Mallikarjun's seed-scheme QR voucher works *without* a bank account or smartphone — that's e-RUPI.

### Step 7 — Purpose-Locked Digital Voucher *(e-RUPI)*

*Facts: `FC-237` `FC-238` `FC-239` `FC-240` `FC-241` `N8-32` `N8-33` `N8-34` `N23-10` | Qs: `PPB-1077` `PPB-1079` `PPB-2317` `PPB-2318`*

- **Plain English + branch object:** Picture a **stamped canteen coupon** — valid *only* for rice, *only* for one named person, no cash back. **e-RUPI** (launched **Aug 2021** by **NPCI** on the UPI rail) is a **person-specific, purpose-specific** prepaid digital voucher sent as an **SMS string or QR code**.  
- **No prerequisites:** Beneficiary needs **NO bank account, NO card, NO app, NO internet banking** — works on basic button phones (`N8-32`, `N8-33`/`N8-34` = `SAME` core rule).  
- **Issuance & limits:** Only **RBI-authorised bank PPI issuers participating as UPI PSPs** can issue it (*not* non-bank PPI issuers). Cap: **₹10,000** general; **₹1,00,000** for Central/State Govt schemes (multiple redemptions allowed).  
- **Validity & bars:** Max validity **1 year** (NPCI 2026 UPI Consolidated Circular), **non-transferrable**. Barred: cash withdrawal, cashback, loan/card repayment, gold, insurance, investments, wallet loads. Irrevocable once UPI PIN is set.

## 3. Depth per Step

- **Slow + Example (High-frequency exam magnets):** Step 5 (`NACH` **17×**), Step 7 (`e-RUPI` **11×/6×/6×/3×**), Step 1 (`CHAPS/CHIPS/CHATS` **5×/5×/2×**), Step 2 (`MICR & EDI` **3× each**).  
- **Medium:** Step 3 (`NEFT` 48 batches, 00:30–00:00), Step 4 (`RTGS` ₹2L/₹25/₹50/Repo+2%, `PPI` ₹2L).  
- **1-line Card (Rare/1–2×):** `UCC Art 4A` (`PPB-0959`), `DVP/CCIL` (`PPB-1853`), `PMJDY`, `UMANG`, `DigiLocker/e-Sign` (`PPB-1881/82`), `CBDC` (`PPB-1880/83`), `MANI` (`PPB-1013`).

## 4. Confusions (Look-Alikes & 1-Line Separation Tests)

1. **CHAPS vs CHIPS vs Fedwire vs CHATS:** CHAPS = UK (GBP); CHIPS & Fedwire = USA (USD); CHATS = Hong Kong.  
2. **MICR vs IFSC:** MICR = **9 numeric** digits (`3+3+3`); IFSC = **11 alphanumeric** (`4 bank + 0 + 6 branch`).  
3. **NEFT vs RTGS:** NEFT = DNS half-hourly batches, no min; RTGS = gross instant, **₹2L min**.  
4. **Presenting vs Drawee Bank in CTS:** **Presenting (collecting)** bank truncates & retains physical cheque for **10 years**.  
5. **MANI vs Note Checker / e-RUPI vs UPI:** MANI tells *denomination* only (not fake/real); e-RUPI needs *no* bank account/app (standard UPI needs both).

## 5. Mind Map (≤ 4 words per leaf)

- **C06: Electronic Payments**  
  - **Rules & Global:** PSS Act 2007 | Sec 4/18/25 | CHAPS UK / CHIPS US | Fedwire US / CHATS HK  
  - **Cheques & EDI:** MICR 9-digit (3+3+3) | CTS 10-yr retain | National Grid 2023 | Continuous Clearing 2025 | PPS ₹50k / ₹5L  
  - **Core Transfer Rails:** NEFT 48 batches | No min / ₹0 online | RTGS ₹2L min | ₹25 / ₹50 max | Repo + 2% delay  
  - **Bulk & NPCI:** NACH Credit/Debit | T+1 / ₹100/day | NPCI Sec 8 / 10 banks  
  - **Citizen Apps:** BHIM / NUUP *99# | DigiLocker + e-Sign | UMANG / PMJDY ₹2L | MANI / CBDC e₹  
  - **e-RUPI Voucher:** NPCI Aug 2021 | SMS/QR no bank | ₹10k / ₹1L govt | 1-yr non-transferrable

## 6. Sums (Verified on 4-Function Calculator)

- **Sum A — RTGS Outward Max Charges + 18% GST** *(illustrative GST)*: A firm sends **₹4,00,000** and **₹8,50,000** by RTGS outward.  
  - *Slow:* ₹4L (₹2L–₹5L slab) = ₹25 + 18% GST (`25 × 0.18 = 4.50`) = **₹29.50**. ₹8.5L (>₹5L slab) = ₹50 + 18% GST (`50 × 0.18 = 9.00`) = **₹59.00**. Total = **₹88.50**.  
  - *Fast:* `(25 + 50) × 1.18 = 75 × 1.18 =` **₹88.50**.  
- **Sum B — RTGS Delay Compensation** *(illustrative assumed Repo = 6.0% p.a.)*: A **₹10,00,000** RTGS credit is delayed **2 days**. Rate = Repo + 2% = **8.0% p.a.**  
  - *Slow:* `10,00,000 × 0.08 = 80,000/yr` → `÷ 365 = 219.178/day` → `× 2 =` **₹438.36**.  
  - *Fast:* `1000000 × 8 × 2 ÷ 100 ÷ 365 =` **₹438.36**.  
- **Code check:** `583002001` = 9 digits (**MICR**: City `583` / Bank `002` / Branch `001`); `KADM0001234` = 11 chars (**IFSC**).

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case *(Godavari Bank, Nizamabad branch)*

**Prakash** (treasurer, Nizamabad Cotton Co-op) asks **Sunitha** (new officer) to process four items while **Raghav** (branch manager) supervises: (a) a **₹6,00,000** cheque, (b) an **₹8,000** online NEFT from a savings account, (c) a monthly **₹12,000** NACH EMI debit bounced on Day 1 and unreversed 3 extra days past T+1, and (d) **100** fertiliser-subsidy **₹15,000** e-RUPI vouchers issued through a non-bank wallet company for feature-phone farmers.

1. For the ₹6,00,000 cheque, is PPS compulsory to offer, and who keeps the physical cheque for 10 years? → Yes (banks must offer PPS at ₹50,000+, may mandate at ₹5L+). **Presenting (collecting) bank** truncates and retains it for **10 years**.  
2. Max bank charge on ₹8,000 online savings NEFT? → **₹0** (nil since 1 Jan 2020).  
3. Penalty on unreversed NACH debit delayed 3 days beyond T+1? → `100 × 3 =` **₹300**.  
4. Are the 100 ₹15,000 vouchers valid under e-RUPI rules? → Amount **is valid** (≤₹1,00,000 govt cap), *but* **non-bank PPI issuers cannot issue e-RUPI** (only RBI-authorised bank PPI issuers acting as UPI PSPs).  
5. Can a farmer with a feature phone and no bank account redeem a validly issued e-RUPI voucher? → **Yes** (SMS/QR code; no bank account, card, app, or internet banking required).

### 5 Standalone Past-Exam Style Questions

1. **CHATS** is the RTGS system of which region? → **Hong Kong**.  
2. Which is **NOT** a customer-facing Indian EFT facilitator: NEFT, RTGS, CTS, or NSS? → **NSS (National Settlement Service)**.  
3. Max outstanding balance in a **Full-KYC reloadable PPI**? → **₹2,00,000**.  
4. **MANI** app (1 Jan 2020) is meant to: → **Identify banknote denominations** for the visually impaired *(NOT detect counterfeits)*.  
5. Which organisation operates **NACH** and **e-RUPI**, and under which Companies Act section is it registered? → **NPCI**; **Section 8 of Companies Act, 2013**.

## 8. Homework *(Sets up C07 — NPCI and its products, `C5.2`)*

Ask a kirana shopkeeper: *"Between a UPI QR, a RuPay debit card tap, and Aadhaar thumbprint cash at a BC point — which single organisation runs all three behind the screen, and what is the daily UPI limit for hospital bills vs groceries?"* *(Answered in C07's opening!)*

## Machine-Checked Coverage Block (C06)

*Notes:* `N8-33`, `N8-34` restate `N8-32`'s no-app/no-bank-account rule; `PPB-1012` (`*99#`) bridges directly to C07 (`C5.2`).

```
lesson,step,fids,qids
C06,1,FC-105 FC-106 FC-107 FC-108 N7-11,PPB-0959 PPB-0960 PPB-0961 PPB-0962 PPB-0963 PPB-0964 PPB-0965 PPB-1847
C06,2,FC-114 FC-115 FC-116 FC-117 FC-118 FC-119 FC-120 N7-12,PPB-0974 PPB-0975
C06,3,FC-121 FC-122 FC-123 FC-124,PPB-0976 PPB-0977
C06,4,FC-125 FC-126 FC-127 FC-128 FC-129,PPB-1852 PPB-1853
C06,5,FC-130 FC-131 FC-132,PPB-0978 PPB-0979 PPB-0980 PPB-1854
C06,6,FC-141 FC-142 FC-143 FC-144 N7-19 N15-9,PPB-1012 PPB-1013 PPB-1880 PPB-1881 PPB-1882 PPB-1883
C06,7,FC-237 FC-238 FC-239 FC-240 FC-241 N8-32 N8-33 N8-34 N23-10,PPB-1077 PPB-1079 PPB-2317 PPB-2318
```

---

# Class C07 — NPCI and Its Products

**Syllabus:** `C5.2` | **Facts:** 16 | **Questions:** 50

## 1. Goal & Opening

**Goal:** Distinguish every NPCI product—its limits, channels, identifiers, and settlement rules—without confusing it with RBI's NEFT/RTGS or older limits.

**Opening (Kadamba Bank, Hosapete — answering C06's homework):**  
Last evening, Keerthana asked why eight different stickers sat on Gowri's desk glass: UPI, UPI LITE, UPI123Pay, IMPS/MMID, RuPay NCMC, AePS, FASTag, and BBPS. Next morning, a Hosapete wholesale trader rushes in holding a basic keypad phone, a RuPay metro card, and a highway toll SMS on his son's smartphone: *"Why do so many payment rails have different rules if they all clear under one roof?"*  
Thimmaiah slides a **brass umbrella stand** beside the counter: *"Think of **NPCI**—a Section 8 not-for-profit company promoted by 10 banks and regulated by **RBI under the PSS Act, 2007**—as one shared umbrella stand. Every stick inside handles a different kind of rain. RBI keeps the two giant pipes—**NEFT and RTGS**—under its own roof."*

## 2. Steps (6 Connected Steps)

### Step 1 — NPCI Umbrella & IMPS (`FC-135`, `N7-13`, `N7-24`)

- **Plain English + branch object:** **IMPS** (*Immediate Payment Service*) is the branch's **24×7 pneumatic cash tube**—instant interbank transfers even on Sundays and holidays.  
- **Rules:** Per-transaction ceiling **₹5 lakh** *(old: ₹2 lakh)* across all channels **except SMS and IVR**. Works via Mobile, Internet banking, **ATM**, Branch, SMS, IVR, USSD (mobile banking registration is **not** mandatory for ATM/Internet Banking).  
- **3 Beneficiary Modes:** (1) Account No. + 11-char IFSC, (2) Registered Mobile + **7-digit MMID**, (3) Aadhaar number.  
- **Tracking & Failure:** **12-digit RRN** (vs 16-char NEFT, 22-char RTGS). Failed IMPS auto-reversal TAT: **T+1 calendar day** (₹100/day penalty beyond T+1).  
- **Not NPCI:** **NEFT & RTGS** are RBI-owned/operated. Eligible **NBFCs** use NEFT/RTGS (not IMPS or SWIFT for domestic settlement).  
- *Link → Step 2:* IMPS moved cash 24×7 using account/MMID numbers; **UPI** removes even those numbers with a single alias.

### Step 2 — UPI, UPI 2.0, BHIM, Limits & T+0 Settlement (`N7-14`, `N7-15`, `N7-16`)

- **Plain English + branch object:** A **VPA** (`name@bank`) is a **post-box nickname** taped to a locker—anyone can pay you without knowing your account number or IFSC.  
- **Core features:** Open API, 24×7 instant interoperable P2P & P2M, links multiple bank accounts, no prior beneficiary registration. Supports **Push** (send) and **Pull** (collect). **BHIM** uses **3-factor authentication** (device ID + mobile/passcode + UPI PIN).  
- **Limits:** Standard **₹1 lakh/day** (P2P count: up to 20/day per NPCI; many banks set 10/day). Enhanced: **₹2 lakh** (capital markets, collections, insurance, foreign inward); **₹5 lakh/txn** (tax, hospitals, education, **IPOs/ASBA**, **RBI Retail Direct**—raised from ₹2L); up to **₹10 lakh/day** for select verified P2M categories (from Sept 2025).  
- **UPI 2.0 (4 features):** **Signed Intent & QR** (verifies merchant authenticity), **One-Time Mandate**, **Invoice in the Inbox**, **Overdraft account linking**.  
- **Bharat QR:** Common interoperable **P2M** QR standard across NPCI (RuPay), Visa, Mastercard & Amex.  
- **Settlement & Reversal:** **T+0** interbank net settlement via NPCI/RBI across **12 daily cycles** (10 payment + 2 dispute; old: 8). Failed auto-reversal: **T+1 (P2P)** / **T+5 (P2M)** with **₹100/day** penalty.  
- *Link → Step 3:* Standard UPI hits the core server with a PIN on a smartphone; **UPI LITE, *99#, and UPI123Pay** handle tiny payments and keypad phones.

### Step 3 — UPI LITE & Feature-Phone UPI (`FC-133`, `FC-134`, `N7-17`, `N15-8`)

- **Plain English + branch object:** **UPI LITE** is a **coin pouch** in your shirt pocket—top it up once, then pay small change without opening the vault.  
- **UPI LITE:** On-device wallet for fast, **PIN-less** txns **below ₹1,000** *(old: ₹500)*. Max stored balance: **₹5,000** *(old: ₹2,000)*.  
- ***99# (NUUP):** USSD short code for feature phones over GSM. Operated by **NPCI**, **regulated by RBI under PSS Act, 2007** (TRAI sets only telecom session tariff). Limit: **₹5,000/txn**.  
- **UPI123Pay:** Launched **8 March 2022** by RBI (with 24×7 **DigiSaathi** helpline). Feature-phone UPI **without internet** via IVR, app, missed call, or proximity sound. Limit: **₹10,000/txn** *(raised from ₹5,000 in Oct 2024)*.  
- *Link → Step 4:* What if a rural customer owns *no* phone at all? **AePS and RuPay NCMC** cover biometrics and tap-cards.

### Step 4 — AePS & RuPay / NCMC (`FC-136`, `FC-137`)

- **AePS:** Bank-led model enabling online interoperable financial-inclusion transactions at any bank's AePS touchpoint using Aadhaar authentication.  
- **RuPay:** India's indigenous **card payment network** (like Visa/Mastercard). **RuPay Contactless** complies with **NCMC** (*National Common Mobility Card*) specs for transit and retail.  
- *Link → Step 5:* Just as cards cross banks at POS/transit gates, **NFS** connects every bank's ATM nationwide.

### Step 5 — National Financial Switch (NFS) & VAS (`FC-138`, `N7-18`)

- **NFS:** India's largest interoperable ATM network: **>1,436 banks** and **>2.57 lakh ATMs**. Built by **IDRBT (2004)**, handed over to **NPCI (14 Dec 2009)**.  
- **Interoperable VAS:** Interoperable Cash Deposit (ICD), Mobile Banking Registration (MBR), Card-to-Card (C2C), Cheque Book Request, Statement Request, Aadhaar Number Seeding (ANS). **Trap:** *Personal Loan Disbursement* is **NOT** an NFS VAS.  
- *Link → Step 6:* Finally, NPCI steps outside the ATM lobby to clear highway tolls and household bills.

### Step 6 — NETC FASTag & NBBL / BBPS (`FC-139`, `FC-140`)

- **NETC FASTag:** Non-FASTag vehicles entering dedicated FASTag lanes pay **double (2×) the applicable toll fee**.  
- **BBPS & NBBL:** **NPCI Bharat Bill Pay Limited (NBBL)**, a wholly owned NPCI subsidiary, is the authorised Payment System Provider for **BBPS**, operating with **BBPOUs**.

## 3. Depth per Step

| Step | Priority | Exam Focus & Pace |
| :---- | :---- | :---- |
| 1 (IMPS/MMID/NPCI) | **Very High** (IMPS 38×, MMID 10×) | **Slow + example:** ₹5L cap, 7-digit MMID, 24×7, ATM/IB channels, 12-digit RRN, NEFT/RTGS not NPCI |
| 2 (UPI/2.0/Limits/T+0) | **Very High** (UPI 13×, T+0 11×, BQR 10×) | **Slow + example:** ₹1L/₹2L/₹5L/₹10L caps, T+0 & 12 cycles, Signed Intent & QR, Bharat QR P2M |
| 3 (LITE/*99#/123Pay) | **High** (*99# 4×) | **Slow + contrast:** old vs new caps (<₹1,000/₹5,000; ₹10,000); RBI regulates *99# |
| 4 (AePS/RuPay/NCMC) | **Low–Med** | **1-card crisp:** bank-led Aadhaar auth; RuPay = card network; NCMC |
| 5 (NFS/VAS) | **High** (NFS 12×) | **Slow + list:** IDRBT 2004 → NPCI 2009; >1,436 banks / 2.57L ATMs; Loan ≠ VAS |
| 6 (FASTag/BBPS) | **Med** (BBPS 5×) | **1-card crisp:** 2× toll penalty; NBBL subsidiary + BBPOUs |

## 4. Confusions (Look-Alikes & 1-Line Separation Tests)

1. **IMPS ₹5L vs NEFT (no cap):** Instant 24×7 single transfer = **IMPS (≤₹5L)**; ₹12L account-to-account = **NEFT (no RBI cap; 48 batches)**.  
2. **UPI LITE old vs new limits:** Old = ₹500 / ₹2,000; **current = <₹1,000/txn, ₹5,000 max wallet**.  
3. ***99# vs UPI123Pay:** ***99#** = older USSD (**₹5,000/txn**, RBI-regulated); **UPI123Pay** = 2022 IVR/missed-call/app/sound (**₹10,000/txn**).  
4. **UPI T+0 settlement vs T+1/T+5 reversal:** Succeeded UPI settles **T+0 (12 cycles)**; failed auto-reversal = **T+1 (P2P)** / **T+5 (P2M)**, ₹100/day.  
5. **Bharat QR vs UPI QR:** **UPI QR** = UPI-only; **Bharat QR** = shared **P2M** QR for RuPay, Visa, Mastercard, Amex & UPI.

## 5. Mind Map (≤ 4 words per leaf)

- **C07: NPCI (`C5.2`)**  
  - **IMPS:** 24×7x365 | ≤₹5L (no SMS/IVR) | 7-digit MMID | 12-digit RRN | ATM/IB/Mobile  
  - **UPI & 2.0:** VPA Push/Pull | ₹1L/₹2L/₹5L/₹10L | T+0 (12 cycles) | Signed Intent & QR | BHIM 3-factor  
  - **LITE & Feature:** <₹1,000 / ₹5,000 | *99# USSD (₹5k) | UPI123Pay (₹10k)  
  - **Cards & Inclusion:** AePS Aadhaar auth | RuPay card network | NCMC contactless  
  - **NFS ATMs:** IDRBT 2004 → NPCI 2009 | 2.57L+ ATMs | VAS (no loan)  
  - **Tolls & Bills:** FASTag 2× non-tag | BBPS via NBBL | BBPOUs  
  - **Not NPCI:** NEFT (RBI) | RTGS (RBI)

## 6. Sums (4-Function Calculator — Slow + Fast)

- **Sum A — UPI LITE Wallet Headroom:** Customer loads **₹3,500** and pays **₹850, ₹600, ₹999** (all <₹1,000, PIN-less).  
  - *Slow:* `850 + 600 + 999 = 2449`; Balance = `3500 − 2449 = ₹1,051`; Max next top-up = `5000 − 1051 =` **₹3,949**.  
  - *Fast:* `5000 − (3500 − 2449) =` **₹3,949**.  
- **Sum B — FASTag Double-Toll & P2M Delay Penalty:**  
  - Non-FASTag car in FASTag lane where normal toll = **₹145** → `145 × 2 =` **₹290** (extra penalty ₹145).  
  - Failed UPI P2M on Day 1 (T+5 = Day 6), reversed Day 10 → `(10 − 6) × 100 =` **₹400**.

## 7. Case + 5 Standalone Questions

**5-Mark Case (Narmada Gramin Bank, Warangal):** Officer **Raghav** assists trader **Sujatha**: (a) ₹3.2L Sunday transfer via branch ATM without mobile banking, (b) ₹4.5L IPO ASBA bid via UPI, (c) verify merchant QR, (d) ₹750 PIN-less on UPI LITE, (e) failed ₹1,200 P2M took 9 days to reverse.

1. Can Sujatha do the ₹3.2L Sunday ATM transfer without mobile banking? → **Yes** (IMPS 24×7 up to ₹5L via ATM/IB; mobile reg not mandatory).  
2. Is ₹4.5L IPO ASBA allowed on UPI? → **Yes** (₹5L/txn limit for IPO ASBA & RBI Retail Direct).  
3. Which UPI 2.0 feature guards against a tampered QR? → **Signed Intent & QR**.  
4. Does ₹750 qualify PIN-less on UPI LITE? → **Yes** (<₹1,000/txn; ₹5,000 wallet).  
5. Delay compensation for 9-day failed P2M reversal? → `(9 − 5) × 100 =` **₹400**.

**5 Standalone Questions:**

1. Digits in an MMID? → **7 digits**.  
2. Who regulates *99# USSD payments? → **RBI (under PSS Act, 2007)**; TRAI sets only telecom session tariff.  
3. Which is *not* an NFS VAS: ICD, C2C, MBR, Personal Loan Disbursement? → **Personal Loan Disbursement**.  
4. Who built NFS (2004) and when did NPCI take it over? → **IDRBT; 14 Dec 2009**.  
5. Which systems among NEFT, RTGS, NACH, AePS, IMPS are *not* operated by NPCI? → **NEFT and RTGS** (RBI).

## 8. Homework *(Sets up C08: New Technology — `C6.1`–`C6.5`)*

Gowri tells Keerthana that NPCI cleared billions of UPI pings last month—and now RBI's Digital Rupee (e₹) rides on UPI QRs too. **For tomorrow's class (C08), note how e₹ differs from Bitcoin, and name one job each for AI, Blockchain, and Cloud in a bank.**

## Machine-Checked Coverage Block (C07)

```
lesson,step,fids,qids
C07,1,FC-135 N7-13 N7-24,PPB-0981 PPB-0982 PPB-0983 PPB-0984 PPB-0988 PPB-0990 PPB-0995 PPB-1002 PPB-1004 PPB-1007 PPB-1858 PPB-1863 PPB-1865 PPB-1866 PPB-1868 PPB-1872 PPB-1874 PPB-1876 PPB-1877
C07,2,N7-14 N7-15 N7-16,PPB-0985 PPB-0986 PPB-0987 PPB-0991 PPB-0992 PPB-0993 PPB-1001 PPB-1008 PPB-1009 PPB-1010 PPB-1855 PPB-1856 PPB-1857 PPB-1859 PPB-1862 PPB-1864 PPB-1869 PPB-1870 PPB-1871 PPB-1878 PPB-1879
C07,3,FC-133 FC-134 N7-17 N15-8,PPB-0994 PPB-1861 PPB-1875
C07,4,FC-136 FC-137,PPB-1867
C07,5,FC-138 N7-18,PPB-0996 PPB-0997 PPB-0999 PPB-1005 PPB-1860
C07,6,FC-139 FC-140,PPB-1000
```

---

# Class C08 — New Technology: AI, Blockchain, Cloud & Others

**Syllabus:** `C6.1 C6.2 C6.3 C6.4 C6.5` | **Facts:** 34 | **Questions:** 34

## 1. Goal & Opening

**Goal:** Distinguish CBDC, crypto, RBIH/ULI, Sandbox/BPR, AI/FREE-AI, DLT/blockchain, cloud, RPA, and wearables—and catch every exam trap in one branch morning.

**Opening (Kadamba Bank, Hosapete — answering C07's homework):**  
A trader scans the counter UPI QR and pays in Digital Rupee (e₹)—the receipt flashes `@drkadamba`. Beside him, a farmer asks about digital KCC loans via "ULI", while **Keerthana** tests the lobby AI chatbot for a card-block query. **Thimmaiah** eyes his stapler: *"My brass stapler feels underqualified."* **Gowri** smiles: *"Let's separate real banking rails from buzzwords—one desk object at a time."*

## 2. Teaching Steps (7 Connected Steps)

### Step 1 — CBDC (e₹): Retail, Wholesale & Interoperability

- **Object:** A ₹500 note in a sealed acrylic sleeve—digital form, same sovereign promise.  
- `FC-145` CBDC (e₹) is digital legal tender issued by RBI, **1:1 at par** with cash, on **RBI's balance sheet** (complements cash). `FC-146` **CBDC-R (Retail)**: token-based (cash-like). **CBDC-W (Wholesale)**: account-based. `FC-147` Non-interest bearing; **Managed Anonymity** (small = anonymous, high = traceable).  
- `N8-4` **e₹-W pilot: 1 Nov 2022** (govt securities settlement). `N8-15` **e₹-R pilot: 1 Dec 2022**. `FC-148` e₹-R denominations: **50p–₹2,000**; e₹-W has none; **s.22A** of RBI Act, 1934 exempts digital banknotes from s.24 caps. `FC-149` UPI handle **`@dr<bankname>`** with dedicated purpose code. `N25-8` Global retail CBDCs: **Bahamas Sand Dollar** (Oct 2020), **Nigeria eNaira** (Sep 2021).  
- *Link → Step 2:* Contrast RBI-backed e₹ with private digital coins.

### Step 2 — Digital Currencies vs Crypto, Bitcoin & SC 2020

- **Object:** Four desk trays—one *RBI Legal Tender*, three *Private/Closed*.  
- `N8-7` 4 types: (1) **CBDC** (e₹, e-CNY), (2) **Crypto** (Bitcoin, Ethereum, Ripple, Litecoin — private, non-legal-tender), (3) **Stablecoins** (USDT, USDC — fiat-pegged), (4) **Closed-loop tokens** (loyalty/gaming).  
- `N8-2` **Bitcoin** (2009, Satoshi Nakamoto): public permissionless blockchain, Proof-of-Work, **21M cap**, volatile, **not legal tender in India**. `N8-6` **SC (4 Mar 2020, *IAMAI v. RBI*, WP Civil 528/2018)** set aside RBI's 2018 virtual-currency circular; banks cannot cite it, but KYC/AML/CFT applies.  
- *Link → Step 3:* What shared digital rails *does* RBI actively build for banks?

### Step 3 — RBIH, ULI / PTPFC & Tech Upgradation

- **Object:** One brass pipe linking village records to Gowri's loan desk—no photocopies.  
- `FC-150` **RBIH**: Section 8 company (Companies Act, 2013), **₹100 Cr** initial capital. `FC-151` **PTPFC / ULI** (2023 pilot): digital **KCC up to ₹1.6 lakh**. `FC-152` *(CORRECTED)* As on **31 Oct 2026**: **138 lenders, 14 service providers, 147 services live** *(not 67 service providers)*. `FC-153` Tech lowers per-tx cost, widens inclusion (AePS/UPI/DBU), aids real-time AML, enables **STP**. Incompatible IT hurts bank mergers (`PPB-1015`).  
- *Link → Step 4:* Before going live, new rails test safely inside RBI's sandbox.

### Step 4 — Regulatory Sandbox, BPR & IT Impact

- **Object:** Roped-off corner running a trial token machine before replacing the queue book.  
- `FC-154` **Sandbox net worth:** min **₹10 lakh** *(2024 revision, down from 2019 draft's ₹25L)*. `FC-155` Cohort = **9 months**; exited/rejected = **6-month cooling period**. `FC-156` **Apr 2025:** 'On Tap' opened for **'Theme Neutral'** year-round. `FC-157` Global trends: ISO 20022, API Open Banking, cloud-native CBS, UPI-PayNow, Embedded Finance.  
- `N7-20` **BPR (Business Process Reengineering)** = fundamental rethinking & **radical redesign** of core processes via IT/CBS for dramatic gains in cost, quality, speed, service. `FC-161` IT shifted banks to 24×7 omnichannel—adding vendor, concentration, and cyber risks.  
- *Link → Step 5:* On a redesigned desk, AI handles repetitive customer queries.

### Step 5 — AI, ML, NLP, Chatbots & FREE-AI

- **Object:** Smart desk directory that understands spoken Kannada/English—no fixed menus.  
- `N7-21` AI components: **ML**, **NLP** (text/voice), **Computer Vision**, **Speech/Voice Recognition**. *Trap:* **Remote learning** and **crypto** are **NOT** AI components. AI automates/humanises—does *not* replace human intelligence (`PPB-2280`).  
- `N8-5` Chatbots: rule-based vs AI/NLP (**SBI SIA, HDFC EVA, ICICI iPal**). Voice assistants (**Siri, Alexa, Cortana, Google Now**) = AI chatbots; *IBM PowerPoint* is not (`PPB-2281`).  
- **FREE-AI Committee (Aug 2025):** `FC-158` **7 Sutras**, **26 recs**, **6 pillars**. `FC-159` Survey: **20.80% (127/612)** entities used/developed AI in 2025. `FC-160` **₹5,000 Cr** corpus (+ ₹1,000 Cr/yr × 5 yrs); **AI inventory updated at least half-yearly**.  
- *Link → Step 6:* Front-desk AI needs tamper-proof shared ledgers behind it.

### Step 6 — Blockchain vs DLT

- **Object:** Carbon-copy register held by five managers—any edit shows in all books.  
- `FC-162` **All blockchains are DLT; not all DLTs are blockchains.** `FC-163` **Permissioned** (approval-based; banking consortia) vs **Permissionless** (open; Bitcoin). `N8-3` Decentralised, **append-only, immutable** ledger via hashing & consensus. Uses: trade finance (LCs), cross-border, KYC, smart contracts, loan syndication.  
- *Link → Step 7:* Ledgers and AI run on shared servers where cloud rules, bots, and wearables meet.

### Step 7 — Cloud, RPA & Wearables

- **Object:** Rented locker (**Cloud**), unseen mailroom clerk (**RPA**), wristwatch tap-and-pay (**Wearable/NFC**).  
- `FC-166` **IaaS** (servers/storage), **PaaS** (runtime/DB), **SaaS** (web apps). Deployment: Public, Private, Community (banks), Hybrid. `FC-164` **Shared responsibility** (RE + CSP) + cloud adoption policy (`PPB-2285`). `FC-165` **TPSP/cloud cyber incident reported to RBI within 6 hours** of TPSP detection.  
- `N8-8` **RPA** = software bots for rule-based back-office work (recon, KYC, data entry); physical robots greet/guide in branches.  
- `N8-1` Wearables (Smartwatch, **Google Glass, CommBadge**): **NFC + tokenisation** (no raw PAN stored). Risks: loss, Bluetooth interception, weak lock; controls: PIN/biometric, remote wipe, limits.

## 3. Depth per Step

- **Slow + example (high-freq):** Step 1 (CBDC, 16 hits), Step 2 (crypto/DC, 16 hits), Step 5 (AI/chatbots, 12+ hits), Step 7 (wearables 9+, cloud/RPA 5+).  
- **Medium:** Step 6 (Blockchain/DLT, 7 hits).  
- **1-line card (low/new):** Step 3 (RBIH ₹100 Cr, ULI 138/14/147) & Step 4 (Sandbox ₹10L/9m/6m, BPR).

## 4. Confusions & 1-Line Separation Tests

1. **CBDC vs Crypto:** RBI legal tender 1:1 = **CBDC**; private, volatile, no issuer = **Crypto**.  
2. **Blockchain vs DLT:** *All* blockchains are DLT; *not* all DLTs chain blocks.  
3. **Sandbox ₹10L vs ₹25L:** Old 2019 draft = ₹25L; **current = ₹10L** + Theme Neutral On Tap.  
4. **BPR vs Automation:** Patching manual steps = **automation**; radical redesign from zero = **BPR**.  
5. **AI vs RPA:** Learns / grasps intent = **AI**; fixed repetitive clicks = **RPA**.

## 5. Mind Map (≤ 4 words per leaf)

- **C08: New Tech**  
  - **CBDC:** 1:1 tender | Retail token | Wholesale acct | `@dr<bank>` | s.22A exempt  
  - **Crypto/Law:** BTC 21M cap | No legal tender | SC Mar 2020 | 4 DC types  
  - **RBIH/ULI:** Sec 8 ₹100Cr | KCC ₹1.6L | 138/14/147 live  
  - **Sandbox/BPR:** ₹10L NW | 9m / 6m | Theme Neutral | Radical redesign  
  - **AI/FREE-AI:** ML, NLP, Vision | 7 Sutras, 26 recs | ₹5,000Cr | 20.80%  
  - **DLT/Cloud:** Immutable, perm. | IaaS/PaaS/SaaS | Shared sec. | 6-hr report  
  - **RPA/Wearable:** Software bots | NFC tap-pay | Tokenised PAN | Glass/Watch/Badge

## 6. Sums / Numeric Check

**No calculator sum applies.** Key memory figures: e₹-W **1 Nov 2022** | e₹-R **1 Dec 2022** (50p–₹2,000) | RBIH **₹100 Cr** | ULI KCC **₹1.6L** | Live (31 Oct 2026) **138 / 14 / 147** | Sandbox **₹10L / 9m / 6m** | FREE-AI **7 Sutras / 26 recs / 6 pillars / 20.80% / ₹5,000 Cr** | Cloud/TPSP incident **6 hrs**.

## 7. 5-Mark Case & 5 Standalone Questions

**Case (Sahyadri Grameen Bank, Dharwad):** Officer **Raghav** helps **Meenakshi** (spice-trading startup, net worth ₹12L): (a) pay via e₹ on UPI QR, (b) join RBI Sandbox, (c) host on cloud, (d) check RBI's 2018 crypto circular.

1. UPI handle for e₹? → `@dr<bankname>`.  
2. Sandbox net-worth eligible? → **Yes** (₹12L ≥ ₹10L).  
3. Cooling period after exit for similar product? → **6 months**.  
4. CSP detects cyber incident at 10 AM; report to RBI by? → **4 PM (6 hrs)**.  
5. Ruling barring citation of 2018 circular? → **SC, 4 Mar 2020 (*IAMAI v. RBI*)**.

**5 Standalone Questions:**

1. **Not** an AI component: ML, NLP, Computer Vision, Remote Learning? → **Remote learning**.  
2. First Indian CBDC pilot & date? → **e₹-W, 1 Nov 2022**.  
3. Valid CBDCs in {Sand Dollar, eNaira, e₹, Ripple, Litecoin}? → **3**.  
4. RBI Act section exempting digital notes from s.24 caps? → **Section 22A**.  
5. FREE-AI inventory update frequency? → **At least half-yearly**.

## 8. Homework *(Sets up C09: Data, FinTech, Account Aggregators, Open Banking)*

**How does a farmer's consent let ULI pull land records and bank statements across three banks without PDFs—who acts as the licensed "consent pipe"?** *(Answered in C09's opening!)*

## Machine-Checked Coverage Block (C08)

*Flags:* `FC-152` **CORRECTED** (14 service providers, not 67).

```
lesson,step,fids,qids
C08,1,FC-145 FC-146 FC-147 FC-148 FC-149 N8-4 N8-15 N25-8,PPB-1019 PPB-1020 PPB-1022 PPB-1033 PPB-2286
C08,2,N8-2 N8-6 N8-7,PPB-1031 PPB-1037 PPB-1039 PPB-2287
C08,3,FC-150 FC-151 FC-152 FC-153,PPB-1014 PPB-1015
C08,4,FC-154 FC-155 FC-156 FC-157 FC-161 N7-20,PPB-1016
C08,5,FC-158 FC-159 FC-160 N7-21 N8-5,PPB-1017 PPB-1018 PPB-1024 PPB-1026 PPB-1027 PPB-1029 PPB-1034 PPB-2279 PPB-2280 PPB-2281 PPB-2282 PPB-2283
C08,6,FC-162 FC-163 N8-3,PPB-1032 PPB-2284
C08,7,FC-164 FC-165 FC-166 N8-1 N8-8,PPB-1021 PPB-1023 PPB-1025 PPB-1028 PPB-1030 PPB-1036 PPB-1040 PPB-2285
```


# JAIIB PPB — Teaching Plan: Classes C09 to C11 & End Notes (Part 2 of 2)

**Paper:** JAIIB — Principles & Practices of Banking (PPB) · **Module C:** Banking Technology  
**Target Exam:** May 2027 (rules as at 31 Dec 2026)  
**Audience:** Beginner bank officer with no commerce or IT background  
**Paper Story:** *Keerthana's first year in a branch* — Kadamba Bank, Hosapete branch: **Keerthana** (23, new botany-grad officer), **Thimmaiah** (30 years at the counter, dry humour), **Gowri** (calm branch manager).

---

# Class C09 — Data, FinTech, Account Aggregators & Open Banking

**Syllabus:** `C1.5 C9.2 C9.3 C9.4 C9.5 C9.6` | **Facts:** 30 | **Questions:** 37

## 1. Goal & Opening

**Goal:** Trace bank data from teller counter to MIS, FinTechs, social channels, Account Aggregators, and open APIs without mixing look-alikes.

**Opening (Kadamba Bank, Hosapete — answering C08's homework):**  
At 10:15 AM, **Keerthana** watches: (1) a borrower approve one OTP to share 12 months of another bank's statements straight into Kadamba's loan screen (AA); (2) a pensioner check balance on WhatsApp Banking past **Thimmaiah's** queue; (3) **Gowri** receive an auto Head Office alert: *"Agri-loan demand +14% YoY."* Thimmaiah grins: *"We hauled green ledgers; now they fly over Wi-Fi."* Gowri: *"Let's trace that pipe."*

## 2. Connected Steps (7 Steps)

- **Step 1 — Data Warehouse, ETL/ELT & Vasudevan (`C1.5`):** *Object:* locked back-room **archive register**. **Data Warehouse** (`FC-17`): central historical store with 4 properties—**Subject-oriented**, **Integrated**, **Time-variant**, **Non-volatile** (read-only, appended—never overwritten like CBS). Loaded by **ETL** (Extract→Transform→Load) or **ELT** (load raw, transform in target; `PPB-2263`). Root: **Vasudevan Committee (1999)** (`N23-8`) urged MIS built on warehousing & mining. *Link → Step 2:* How do we query history without slowing live tellers?  
- **Step 2 — OLTP vs OLAP, Mart/Lake & Mining (`C1.5`):** *Object:* **counter terminal vs quarterly binder**. **OLTP** = live CBS txns (insert/update/delete); **OLAP** = heavy historical queries (`FC-18`). Running OLAP on CBS degrades live speed. Stores (`FC-19`): **Warehouse** (structured enterprise history), **Mart** (dept slice, e.g., retail loans), **Lake** (raw structured/semi-/unstructured data for big-data/ML). **Data Mining** (`FC-20`): stats/ML (classification, clustering, association, anomaly, regression) for credit scoring, fraud/AML, churn, cross-sell. *Note (`CHECK`):* Data integrity (`PPB-2261`) = accurate, complete, unaltered. *Link → Step 3:* Who builds apps, ensures compliance & supervises?  
- **Step 3 — FinTech, RegTech, SupTech/DAKSH & SRO-FT (`C9.2`):** *Object:* **staff badge vs RBI clipboard**. **FinTech** = tech financial services (e.g., crowdfunding, `PPB-2323`); **RegTech** = *banks/REs* automating KYC/AML/reporting; **SupTech** = *regulators* (`FC-246`). **DAKSH** (`FC-243`): RBI's web SupTech app. **FinTech Dept: Jan 2022** (`FC-242`). **Collaboration** (`N8-47`): bank licence/trust/balance sheet + FinTech agility. **SRO-FT (30 May 2024)** (`FC-244`, `SAME`): Sec 8 non-profit, min **₹2 Cr net worth**, **<10% single stake**, **no banks**. **FACE** recognised **28 Aug 2024** (`FC-245`, `SAME`). *`CHECK`:* **Sandbox** (`PPB-2322`: ₹10L net worth, 9-mo cohort, 6-mo cooling, Apr 2025 On Tap/Theme Neutral); **DigiLocker** (`PPB-2324`: Residents, Issuers, Requestors). *Link → Step 4:* Customers want banking inside chat apps.  
- **Step 4 — Social Media & WhatsApp Banking (`C9.3`):** *Object:* **enquiry desk**. Social Banking (`FC-247`): WhatsApp, FB, X, Instagram for balances, mini-statements, cheque requests, grievances (*Ning* = non-popular, `PPB-2327`). **WhatsApp Banking** (`FC-249`): verified business account + API middleware on registered mobile. No standalone RBI MD—general security/confidentiality rules apply. **Risks/controls** (`FC-248`): imposter handles, phishing, takeover, public PII leaks → verified handles, E2E encryption, OTP/2FA, no PII in public replies. Voice-command risks (`PPB-2325`): add biometrics/2FA, don't ban. *Link → Step 5:* What about one-word `#commands`?  
- **Step 5 — Hashtag Banking (`C9.4`):** *Object:* **two-word slip under grille**. Social subset using `#bal`, `#mini`, `#recharge` to official handle (`FC-250`; no standalone circular). Link handle to mobile/net banking; txns redirect to **OTP/m-PIN**—never public credentials (`FC-251`). Lightweight queries vs full **Mobile App** (device/biometric binding, stronger RBI controls; `FC-252`). *Link → Step 6:* How to safely pull *another* bank's statements?  
- **Step 6 — Account Aggregator: NBFC-AA Dir., 2025 (`C9.5`):** *Object:* **sealed envelope messenger cannot open**. **NBFC-AA Directions, 2025** (28 Nov 2025, upd. 23 Jan 2026; **Sec 45JA** RBI Act; CoR **Sec 45IA**) replaced 2016 MD (`FC-253`, `SAME`). **Base Layer** (SBR), min **₹2 Cr NOF** (`FC-254`), max **leverage 7**, in-principle **12 mo** (`FC-255`), **IS Audit every 2 yrs** (CISA), complaints **1 mo** (`FC-257`). **Data-blind consent manager** (`FC-256`): **zero storage**. Flow (`N8-35`–`N8-38`): explicit **consent artefact** (ID, type/purpose, recipient, URL, dates, AA signature) → **FIP** verifies, signs, relays encrypted data live via AA to **FIU**. Customer can **revoke** (incl. partial); fresh artefact sent to FIP. *Link → Step 7:* AA is one lane on Open Banking.  
- **Step 7 — Open Banking, APIs, UPI & OCEN (`C9.6`):** *Object:* **3-pin wall socket**. **Open Banking** (`FC-258`) = permissioned bank data shared via APIs. India's **hybrid (prescriptive+facilitative)** model uses **AA** (`FC-259`). Open API rails: **UPI** (banks/TPAPs, RBI/NPCI; `FC-260`) & **OCEN** (credit flow: lenders/borrowers/LSPs; `FC-261`).

## 3. Depth Per Step

| Step | Freq | Pace |
| :---- | :---- | :---- |
| 1. Warehouse/ETL/Vasudevan | **Very High** (`PPB-0881`: 22×) | **Slow:** 4 properties (`Non-volatile` trap), ETL/ELT, 1999 |
| 2. OLTP/OLAP/Mart/Lake/Mining | **High** (`0880`: 7×; `2262`: 5×) | **Slow:** Contrast + CBS slowdown |
| 3. FinTech/RegTech/SupTech/SRO | **High** (`2321`: 8×; `2319`: 4×) | **Slow:** Jan 2022, DAKSH, ₹2 Cr/FACE |
| 4. Social/WhatsApp | **Rare** (1×) | **Fast:** 1-line card (2FA, biometrics) |
| 5. Hashtag Banking | **Rare** (1×) | **Fast:** 1-line card (`#bal`, redirect OTP) |
| 6. AA (2025 Dir.) | **High** (`1086`: 4×) | **Slow:** Zero-storage, artefact, revocation, 2025 rule |
| 7. Open Banking/UPI/OCEN | **Rare** (1×) | **Fast:** 1-line card (hybrid, AA, UPI, OCEN) |

## 4. Look-Alike Confusions

1. **OLTP vs OLAP:** Live CBS txns = **OLTP**; historical MIS = **OLAP**.  
2. **Warehouse vs Mart vs Lake:** Whole-bank structured = **Warehouse**; one dept = **Mart**; raw all-format = **Lake**.  
3. **RegTech vs SupTech:** **Bank** compliance = **RegTech**; **RBI** (DAKSH) = **SupTech**.  
4. **FIP vs FIU vs AA:** Holds data = **FIP**; uses data = **FIU**; blind pipe = **AA**.  
5. **Vasudevan 1999 vs Rangarajan 1983/88:** Warehousing/MIS = **Vasudevan**; early computerisation = **Rangarajan**.

## 5. Mind Map (≤ 4 words per leaf)

- **C09: Data & Open Rails**  
  - **Data:** 4 props (SITN) | ETL vs ELT | OLTP=CBS, OLAP=MIS | Mart=dept, Lake=raw | Mining=patterns | Vasudevan 1999  
  - **FinTech:** Dept Jan 2022 | RegTech=banks | SupTech=DAKSH | SRO-FT: ₹2 Cr | FACE Aug 2024 | No banks  
  - **Social:** WhatsApp API | Verified handles | No public PII | Hashtag `#bal` | Redirect OTP/m-PIN  
  - **AA 2025:** Base Layer, ₹2 Cr | Leverage ≤ 7 | Zero storage | Consent artefact | Revoke anytime | 2-yr IS Audit  
  - **Open Banking:** Hybrid model | AA layer | UPI + TPAPs | OCEN APIs

## 6. Sums & Thresholds

*No calculator sum applies*—thresholds only: **SRO-FT** (Sec 8, min ₹2 Cr NW, <10% stake, no banks); **NBFC-AA 2025** (min ₹2 Cr NOF, Leverage ≤7, Approval 12 mo, IS Audit 2 yrs CISA, Complaints 1 mo, Storage **0 days**); **Sandbox** (₹10L, 9 mo, 6 mo).

## 7. Practice Questions

**5-Mark Case — Sahyadri Bank, Shivamogga:** Manager **Prakash** & trainee **Nivedita** pilot MSME loans. A borrower shares 12-mo *Deccan Bank* statements via **SetuAA**. IT wants ML churn on raw PDFs, call logs & CBS without slowing NEFT.

1. Label FIP/FIU/AA: → Deccan = **FIP**; Sahyadri = **FIU**; SetuAA = **NBFC-AA**.  
2. May SetuAA store data 90 days? → **No**—zero-storage, data-blind.  
3. Stop future pulls? → **Revoke consent** (full/partial); fresh artefact to FIP.  
4. Store for raw PDFs + logs + CBS? → **Data Lake** (raw native).  
5. ML on live CBS violates? → Separating **OLTP** (CBS) from **OLAP**.

**5 Standalone Questions:**

1. *NOT* a DW property: Subject-oriented, Integrated, Time-variant, Volatile? → **Volatile**.  
2. **DAKSH** = RegTech, SupTech, Hashtag, or OCEN? → **SupTech**.  
3. 1999 Data Warehousing committee? → **Vasudevan Committee**.  
4. 2025 NBFC-AA NOF & layer? → **₹2 Cr, Base Layer**.  
5. *Incorrect* SRO-FT claim: Sec 8, ₹2 Cr, <10% stake, Banks vote as members? → **Banks vote as members** (excluded).

## 8. Homework *(Sets up C10: Threats, controls & online fraud, `C7.1 C7.2 C7.3 C7.7`)*

Gowri asks Keerthana: *"If a scammer copies Kadamba's WhatsApp logo, sends a fake OTP link, or alters data in transit—name **two** break-in methods and **one** integrity control."* *(Answered in C10's opening!)*

## Machine-Checked Coverage Block (C09)

*Flags:* `CHECK` refs outside C09: `PPB-2261`, `PPB-2322`, `PPB-2324`, `PPB-2325`.

```
lesson,step,fids,qids
C09,1,FC-17 N23-8,PPB-0881 PPB-0882 PPB-0883 PPB-2255 PPB-2259 PPB-2262 PPB-2263 PPB-2264
C09,2,FC-18 FC-19 FC-20,PPB-0877 PPB-0878 PPB-0879 PPB-0880 PPB-2256 PPB-2257 PPB-2258 PPB-2260 PPB-2261 PPB-2265 PPB-2266 PPB-2267
C09,3,FC-242 FC-243 FC-244 FC-245 FC-246 N8-47,PPB-1081 PPB-2319 PPB-2320 PPB-2321 PPB-2322 PPB-2323 PPB-2324
C09,4,FC-247 FC-248 FC-249,PPB-2325 PPB-2326 PPB-2327
C09,5,FC-250 FC-251 FC-252,PPB-2328
C09,6,FC-253 FC-254 FC-255 FC-256 FC-257 N8-35 N8-36 N8-37 N8-38,PPB-1082 PPB-1083 PPB-1084 PPB-1085 PPB-1086
C09,7,FC-258 FC-259 FC-260 FC-261,PPB-2329
```

---

# Class C10 — Threats, Controls and Online Fraud

**Syllabus:** `C7.1 C7.2 C7.3 C7.7` | **Facts:** 35 | **Questions:** 35

## 1. Goal & Opening

**Goal:** Understand what banks must protect, how digital attacks and online frauds strike customers and systems, and which layered controls stop, spot, or fix them.

**Opening (Kadamba Bank, Hosapete — answering C09's homework):**  
A retired pensioner hurries to the counter showing an SMS warning his account will be frozen today unless he clicks a "KYC expiry" link. **Thimmaiah** grins over his brass stapler: *"No lockpick needed, Keerthana—they just knocked and asked him to hand over the key."* Moments later, **Gowri** forwards an HO IT alert flagging a traffic-flood probe against internet banking. *Both threats target the same bank—one tricks a human, the other floods a server.*

## 2. Seven Connected Steps

### Step 1 — What We Protect & Why Attacks Hurt (`C7.1`)

- **CIA Triad** (`FC-167`): **Confidentiality** (only authorised eyes), **Integrity** (unaltered figures), **Availability** (works on demand).  
- **DLP** (`FC-168`): Data Loss/Leakage Prevention across endpoints and transit.  
- **SOC Outsourcing Risk** (`FC-169`): Lower visibility over bank data outside—needs strict contracts and monitoring.  
- **IT Risk Areas & Business Impact** (`FC-170`, `N8-9`, `N8-10`): Weak access, leaks, cloud/vendor concentration, unpatched legacy systems, weak BCP/DR, social engineering → causes productivity loss, disruption, investigation costs, customer compensation, penalties, and reputational damage. Strong controls protect decision-making, prevent account havoc, and deter fraud.  
- *Link → Step 2:* Knowing what to protect, we now meet harmful software built to break it.

### Step 2 — Malware Family (`C7.2`)

- **Malware** (`FC-173`): **Virus** (attaches to host file, needs execution), **Worm** (self-replicates across networks with *no* host file), **Trojan Horse** (disguised as genuine software), **Ransomware** (encrypts data + extortion), **Spyware/Keylogger** (covertly harvests credentials).  
- *Link → Step 3:* Not every attack hides in a file—some attack the network pipe directly.

### Step 3 — Network & Web Attacks (`C7.2`)

- **DoS vs DDoS** (`FC-174`, `N8-13`): Single-system flood = **DoS**; **botnet** of hijacked devices = **DDoS** (targets **Availability**, not data theft).  
- **Other Web Threats** (`FC-172`, `FC-174`): **MITM** (intercepts in transit), **SQL Injection** (malicious DB queries via unsanitised web inputs), **Spoofing** (fake IP/email/caller ID), **Brute-force**, **DNS cache poisoning**.  
- **Bank Response** (`FC-171`, `FC-172`): Playbooks for ransomware, data destruction, DDoS; adaptive auth, server-side **CAPTCHA**, patching (**MFA** stops account takeover, *not* volumetric DDoS).  
- *Link → Step 4:* When firewalls block machines, attackers trick people instead.

### Step 4 — Social Engineering & Phishing Family (`C7.2` + `C7.7`)

- **Social Engineering** (`N8-17`): Manipulating fear, urgency, or authority (pretexting, baiting, tailgating, quid pro quo). Classic Indian lure: *"Update KYC or account blocked!"* (`FC-198`).  
- **Channel Variants** (`N8-11`, `N8-16`, `FC-190`, `FC-191`): **Phishing** (email/lookalike site), **Spear Phishing** (targeted), **Whaling** (senior executives/C-suite), **Vishing** (voice call), **Smishing** (SMS). *(Fake distractors: **"Mishing"** and **"Dolphing"** do NOT exist!)*  
- *Link → Step 5:* Whether fraud enters from outside or inside, weak controls let it post.

### Step 5 — Computer Fraud Vectors & Control Layers (`C7.2` + `C7.3`)

- **Fraud Vectors** (`N8-12`, `N8-14`): Weak control over data/media, easy access, unreviewed outputs → (i) **utility programs** bypassing validation, (ii) unauthorised **master/transaction file manipulation**, (iii) unauthorised **post-entry amendments**.  
- **Control Layers** (`FC-179`): **Preventive** (Firewalls, MFA, encryption, Maker-Checker, **IPS**), **Detective** (**IDS**, SIEM, audit trails, ETR), **Corrective** (Backups, DR, patching). *(Trap: **Load Balancer** = uptime, not security; **Firewall** = logical, not physical.)*  
- **App & Network Controls** (`N8-18`, `N8-19`): Automated limit/balance/stop-payment/PDC/stale checks; **firewalls** (packet-filtering, stateful, proxy, NGFW) guarding the **DMZ**.  
- *Link → Step 6:* Beyond blocking doors, banks scramble data, fingerprint records, and test their walls.

### Step 6 — Crypto, Testing & Takedown Defences (`C7.3`)

- **Data Protection** (`FC-175`): **Encryption** (Confidentiality), **Checksum/hash** (Integrity), **Data masking** (testing), **Backup** (recovery).  
- **Takedown & Testing** (`FC-176`, `FC-177`, `FC-178`): External **anti-phishing / anti-rogue app** takedown. Customer-facing/DMZ systems: **VA** at least **every 6 months**; **PT** at least **every 12 months** (`SAME`). **Red Teaming** simulates real attackers.  
- *Link → Step 7:* Even strong back-office defences fail if a customer gets tricked—enter RBI's consumer playbook.

### Step 7 — Online Fraud Typologies & Reporting (`C7.7`)

- **RBI 'BE(A)WARE' Booklet** (`FC-189`, `SAME`, **7 Mar 2022**): **Screen-sharing / remote-access apps** (`FC-192`), **SIM swap/cloning** (`FC-193`), **QR code rule** (`FC-194`: receiving money *never* needs scanning QR or entering PIN), **Juice jacking** (`FC-195`: public USB port), **Money Mule** (`FC-196`), **Callback scam** (`N8-26`: spoofed IVR).  
- **Staff Awareness & Reporting** (`N8-27`, `FC-197`, `SAME`): Staff study attacker TTPs; victims call **1930** (earlier 155260) or **`www.cybercrime.gov.in`**.

## 3. Depth Per Step

- **Slow + example (High-frequency):** Step 4 Social Engineering (`PPB-1054` 12×, `1053` 10×, `1056`/`1068` 6×), Step 3 DDoS (`1051` 5×), Step 5 Firewalls/Controls (`1058` 4×), Step 1 Cyber Risks (`1044` 4×), Step 6 Data Protection (`2300` 4×).  
- **1-line card (Low-frequency):** Step 2 Malware overview (`2293` 1×), Step 5 utility/post-entry fraud (1×), Step 6 Checksum (1×), Step 7 Callback IVR / TTP (1×).

## 4. Confusions — 1-Line Separation Tests

1. **Virus vs Worm vs Trojan:** Host file + click = **Virus**; self-replicates over network = **Worm**; trusted disguise = **Trojan**.  
2. **DoS vs DDoS:** Single source = **DoS**; botnet = **DDoS** (both hit Availability).  
3. **Phishing vs Vishing vs Smishing vs Whaling vs "Mishing":** Email = Phishing; Voice = Vishing; SMS = Smishing; C-suite = Whaling; **"Mishing"/"Dolphing"** = fake.  
4. **Preventive vs Detective vs Corrective:** Blocks before (Firewall/IPS/MFA) vs alerts (IDS/SIEM/audit trail) vs restores (Backup/DR).  
5. **Confidentiality vs Integrity vs Availability:** Who sees it (**C**) vs unaltered (**I**) vs works on demand (**A**).

## 5. Mind Map (≤ 4 words per leaf)

- **C10: Threats & Fraud**  
  - **CIA & Risk:** Confidentiality Integrity Availability | DLP strategy | SOC outsourcing risk | Multi-front losses  
  - **Malware & Net:** Virus needs host | Worm self-replicates | Ransomware extorts | DDoS botnet flood  
  - **Social Tricks:** Phishing email link | Smishing SMS lure | Vishing voice call | Whaling hits execs  
  - **Controls:** Preventive stops early | Detective raises alerts | Corrective restores service | VA 6m / PT 12m  
  - **Online Fraud:** BE(A)WARE 2022 | QR only pays | SIM swap OTP | 1930 cybercrime portal

## 6. Sums

No calculator sum applies in C10—frequency/date anchors only (`VA` 6m, `PT` 12m, `1930`, 7 Mar 2022).

## 7. Case + 5 Standalone Questions

**Case (5 Marks) — Narmada Bank, Jabalpur:** Retired teacher **Surya** gets an SMS to call a number; an automated menu steals his card + OTP (₹48,000 gone). Clerk **Raghav** sees a 40-min portal slowdown from thousands of hijacked devices. Officer **Meenakshi** logs both.

1. Attack using SMS + automated voice menu? → **Smishing with callback vishing via spoofed IVR**.  
2. Portal slowdown attack & CIA pillar hit? → **DDoS; Availability**.  
3. Would MFA have stopped the portal slowdown? → **No** (MFA stops credential takeover, not volumetric DDoS).  
4. Immediate helpline & portal for Surya? → **1930 / `www.cybercrime.gov.in`**.  
5. VA and PT cadence for customer-facing DMZ portal? → **VA every 6 months; PT every 12 months**.

**5 Standalone Questions:**

1. NOT a recognised cyberattack: Phishing, Vishing, Mishing, Whaling? → **Mishing**.  
2. Malware spreading across networks without a host file? → **Worm**.  
3. NOT a threat-detection/blocking tool: IDS, IPS, NGFW, Load Balancer? → **Load Balancer**.  
4. Verifies data Integrity without hiding text? → **Checksum / hash**.  
5. QR action/PIN needed to receive UPI money? → **None** (only for paying out).

## 8. Homework *(Sets up C11: Audit, security, DR, cyber law, incidents — `C7.4`–`C8.2`)*

*Once a fraud or breach hits Kadamba Bank, which **Board committee** and **senior officer** oversee information security, and which **IT Act, 2000 section** punishes cheating by personation using a computer or phone?* *(Answered in C11's opening!)*

## Machine-Checked Coverage Block (C10)

```
lesson,step,fids,qids
C10,1,FC-167 FC-168 FC-169 FC-170 N8-9 N8-10,PPB-1042 PPB-1043 PPB-1044
C10,2,FC-173,PPB-2293
C10,3,FC-171 FC-172 FC-174 N8-13,PPB-1047 PPB-1049 PPB-1051 PPB-1052 PPB-2288 PPB-2289 PPB-2290
C10,4,N8-11 N8-16 N8-17 FC-190 FC-191 FC-198,PPB-1045 PPB-1046 PPB-1053 PPB-1054 PPB-1055 PPB-1056 PPB-1068 PPB-2291 PPB-2292 PPB-2308
C10,5,N8-12 N8-14 FC-179 N8-18 N8-19,PPB-1048 PPB-1050 PPB-1057 PPB-1058 PPB-2294 PPB-2295 PPB-2296 PPB-2301
C10,6,FC-175 FC-176 FC-177 FC-178,PPB-2297 PPB-2298 PPB-2300
C10,7,FC-189 FC-192 FC-193 FC-194 FC-195 FC-196 FC-197 N8-26 N8-27,PPB-1067 PPB-1069 PPB-1070
```

---

# Class C11 — Audit, Security, Disaster Recovery, Cyber Law & Incidents

**Syllabus:** `C7.4 C7.5 C7.6 C7.8 C7.9 C7.10 C7.11 C7.12 C8.1 C8.2` | **Facts:** 51 | **Questions:** 28

## 1. Goal & Opening

**Goal:** Master how banks audit IT systems, govern cybersecurity independently, rehearse disaster recovery, apply IT Act 2000 sections, and report cyber incidents and frauds on RBI/CERT-In clocks.

**Opening (Kadamba Bank, Hosapete — answering C10's homework):**  
At 9:30 AM, an Information System (IS) Auditor hands **Gowri** a formal **Letter of Audit** defining scope and access before touching a single terminal. At the exact same moment, a Head Office circular flashes on **Keerthana**'s screen: *"Half-yearly DR switchover drill this Friday—full BOD to EOD from Disaster Recovery site."* **Thimmaiah** chuckles: *"Yesterday we learned who tries to break in; today we see who checks our locks, who reports straight to the Board, and how fast we must ring RBI if the alarm actually trips."*

## 2. Teaching Steps (8 Connected Steps)

### Step 1 — Audit Trail, Computer Audit Approaches, CAATs & Letter of Audit (`C7.4`)

- **Plain English + branch object:** Like a **security camera logbook** showing who opened the cash safe, when, and what changed, an **Audit Trail** (`FC-180`) is a chronological record reconstructing a transaction from start to finish (records user ID, terminal/IP, timestamp, event — **NOT** CPU usage %, `PPB-2302`).  
- **Letter of Audit / Engagement Letter** (`N8-20`): Formal written agreement issued **before** an audit setting objective, scope, roles, timeline, confidentiality, and reporting terms *(not an audit report issued after)*.  
- **3 Audit Approaches** (`FC-181`): **Auditing Around the Computer** (black box: inputs vs outputs only — *inadequate for CBS*), **Through the Computer** (tests internal program logic/validations), **With the Computer** (uses software tools/CAATs on 100% of data).  
- **4 CAATs** (`FC-182`): **GAS** (Generalised Audit Software like ACL/IDEA), **Test Data** (dummy txns in *offline test*), **ITF** (*Integrated Test Facility*: dummy entity inside *live production* — needs cleanup), **Parallel Simulation** (re-running live data on auditor's software).  
- *Link → Step 2:* Who oversees these IT auditors so the IT department cannot grade its own homework?

### Step 2 — IS Audit Governance (`C7.5`)

- **ACB Oversight** (`FC-183`): **Audit Committee of the Board (ACB)** oversees IS Audit and approves/reviews the IS Audit Policy **at least annually** *(never reports to Head of IT)*.  
- **Separate Internal Function** (`FC-184`): Must sit as a **separate function within Internal Audit**; even if external specialists assist, accountability stays internal (`PPB-2303`, `PPB-2304`). Core audit objective (safeguarding assets & data integrity) stays the same in manual and computerised environments—only techniques change; IS auditors never design/install systems.  
- **Risk-Based Approach** (`FC-185`): Plan IS Audits on a **risk-based approach**, with optional continuous auditing for critical systems.  
- *Link → Step 3:* Beyond auditors checking after the fact, which Board committee and executive run day-to-day cyber defence?

### Step 3 — ITSC, ISC, CISO & Operational Security Measures (`C7.6`)

- **ITSC** (`FC-186`): Board-level **IT Strategy Committee** of **≥3 directors**, chaired by an **independent director** with **≥7 years** substantial IT expertise, meeting **at least quarterly**.  
- **ISC** (`FC-187`): **Information Security Committee** under ITSC, includes CISO, **headed from the risk management vertical** *(NOT IT operations)*.  
- **CISO** (`FC-188`): Senior executive (preferably **GM rank**), **no direct reporting to Head of IT/CIO**, **no business targets**, reports directly to **ED overseeing Risk Management**, presents quarterly cyber reviews to Board/RMCB/ITSC.  
- **5 Operational Measures** (`N8-21`): Least-privilege access, periodic modem/remote-access password changes, restricted system maintenance, periodic internal audit access reviews, CISO oversight (`PPB-1061`, `PPB-1065`).  
- *Link → Step 4:* Inside the machine room, four technical shields protect identities, test files, servers, and signatures.

### Step 4 — Biometrics, Data Masking, Honeypot & Asymmetric Cryptography (`C7.6`)

- **Biometrics** (`N8-22`): **Inherence factor** ("something you are" — cannot be reset if leaked). Physiological (fingerprint, iris, retina, face, voice) vs Behavioural (signature dynamics, keystroke rhythm). Accuracy: **FAR** (False Acceptance), **FRR** (False Rejection), **CER** (Crossover Error Rate). Authentication verifies identity (`PPB-2307`).  
- **Data Masking** (`N8-23`): Replaces sensitive fields (card, Aadhaar, name) with realistic fakes for testing/dev/analytics — **static** (at rest) vs **dynamic** (on the fly). Generally **irreversible** (unlike encryption).  
- **Honeypot** (`N8-24`): Decoy server/network segment luring attackers to detect probing early, deflect from production, and collect IOCs (low/high-interaction; linked = **honeynet**).  
- **Asymmetric (Public-Key) Crypto & Non-Repudiation** (`N8-25`): **Private key** (kept strictly secret in an **HSM**) signs digital signatures & decrypts; **Public key** (shared openly) verifies signatures & encrypts. Ensures **Non-Repudiation** (`PPB-2306`) — sender cannot deny sending.  
- *Link → Step 5:* What if a flood or fire hits the Primary Data Centre despite every lock?

### Step 5 — IT Projects, Capacity, Exit Strategy & BCP/DR (`C7.8`, `C7.9`)

- **IT Governance & Outsourcing Exit** (`FC-199`, `FC-200`, `FC-201`): Formal IT project management & enterprise architecture; **ITSC** reviews IT capacity; documented **exit strategy** before cloud/IT outsourcing covering data return TAT, portability, and secure data purge.  
- **BCP/DR Policy & Drills** (`FC-202`, `FC-203`): Adopt **ISO 22301** (`SAME`). **DR drills** for critical systems **at least half-yearly**, running DR as primary for **at least a full working day (BOD to EOD)**. DR site sits in a **different seismic zone** (`PPB-2275`, `PPB-2310`).  
- **RTO vs RPO & 3 DR Sites** (`FC-204`, `FC-205`): **RTO** (*Recovery Time Objective*, ITSC-approved) = max tolerable **downtime** (forward); **RPO** (*Recovery Point Objective*, near-zero) = max tolerable **data loss** (backward to last backup). **Hot Site** (live replicated, fastest, costliest) · **Warm Site** (hardware/network ready, needs backup restore) · **Cold Site** (empty powered shell, cheapest, slowest).  
- *Link → Step 6:* When digital records or cybercrimes reach court, which Indian law governs signatures and punishments?

### Step 6 — Information Technology Act, 2000 & eSign (`C7.10`)

- **Digital Signatures & Legal Recognition** (`FC-206`, `FC-207`, `N8-28`): **Sec 3** — digital signature via asymmetric crypto + hash (**private key signs; public key verifies**); **Sec 4** — legal recognition of electronic records.  
- **eSign** (`N23-9`): **Sec 3A** + CCA guidelines — open-API Aadhaar e-KYC (OTP/biometric) online signing across DigiLocker, tax, banking, passport, telecom, education; one-time private key destroyed immediately on HSM (`PPB-2311`, `PPB-2312`).  
- **Civil Liability & Cyber Offences** (`FC-208`–`FC-212`):  
  - **Sec 43:** Civil compensation for unauthorised access/damage. **Sec 43A:** Body corporate negligence protecting sensitive personal data.  
  - **Sec 66:** Dishonestly/fraudulently doing Sec 43 act → up to **3 yrs / ₹5 lakh / both**.  
  - **Sec 66C (Identity Theft):** Fraudulent use of password/signature/unique ID → up to **3 yrs + ₹1 lakh**.  
  - **Sec 66D (Cheating by Personation):** Using computer/phone → up to **3 yrs + ₹1 lakh**.  
  - **Sec 70B:** Designates **CERT-In** as national cyber incident response agency.  
- *Link → Step 7:* How did RBI combine its 2011 Gopalakrishna and 2016 cyber rules into one 2026 rulebook?

### Step 7 — Gopalakrishna Legacy → 2026 Directions, DAKSH 6-Hr Clock, CSOC & SIEM (`C7.11`, `C7.12`)

- **Gopalakrishna Committee (2010; circular Apr 29, 2011)** (`FC-213`–`FC-216`, `N8-29`, `N8-30`): Covered **9 areas** (IT Governance, InfoSec, IS Audit, IT Ops, **IT Services Outsourcing**, Cyber Fraud, BCP, Customer Awareness, Legal; RRBs excluded), technology-neutral, quarterly Board review, separate InfoSec function, enterprise **data classification** (public/confidential/top secret — no indefinite access or unrestricted media, `PPB-1074`). **Repealed 1 Apr 2024** (`REPLACED`) into 2023 IT Governance MD (`RBI/2023-24/107`).  
- **2026 Consolidated Framework** (`FC-217`, `SAME`): RBI consolidated the 2016 Cyber Security Framework and 2023 IT Governance Directions into **RBI (Commercial Banks – Cybersecurity, Technology: Risk, Resilience and Assurance Framework) Directions, 2026** (31 Jul 2026; updated 1 Oct 2026).  
- **6-Hour Reporting & CSOC/SIEM** (`FC-218`–`FC-220`, `N8-31`): Report cyber incidents within **6 hours** of detection on **RBI's DAKSH platform** + notify CERT-In *(old 2016: 2–6 hrs email/CSITE)*. Run **CSOC** with **SIEM** (**Security Information and Event Management** — not Incident/Error), root-cause analysis, IOCs, IP geo-location, and honeypots. *(Prevention trap `PPB-2313`: **VAPT** proactively prevents web code-injection breaches; SIEM detects/correlates logs.)*  
- *Link → Step 8:* Finally, when a fraud or cyber incident strikes, what exact clocks govern Show Cause Notices, FMRs, containment, and 180-day logs?

### Step 8 — Fraud Management, Incident Response & CERT-In (`C8.1`, `C8.2`)

- **Fraud vs Cybercrime** (`FC-231`): **Fraud** = intentional deception for gain (manual or digital); **Cybercrime** = statutory offence where a computer/network is target or instrument. Repeated customer frauds also trigger **Reputation risk** (`PPB-2314`).  
- **RBI Fraud Risk Management (15 Jul 2024)** (`FC-228`, `FC-229`): Serve **Show Cause Notice ≥ 21 days** before classifying an account as fraud. File **FMR (FMR-1)** to RBI irrespective of amount **immediately and ≤ 14 days** of classification (`PPB-2315`).  
- **Incident Definition & Lifecycle** (`FC-230`, `FC-232`–`FC-234`): **NIST SP 800-61r3** (Apr 2025; replaced withdrawn Rev. 2) maps the 4 classic phases (**Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident**) to 6 NIST CSF 2.0 functions. Once a breach is identified, prioritise **Containment** (quarantine/shielding) immediately (`PPB-2316`), then root-cause/forensics.  
- **CERT-In Directions (28 Apr 2022)** (`FC-235`, `FC-236`): Sync ICT clocks to **NIC/NPL NTP**; report Annexure I incidents within **6 hours**; retain ICT logs for **180 rolling days** in India (5-yr subscriber/KYC logs for cloud/VPN/data centres/VASPs); non-compliance under **Sec 70B(7)** → up to **1 yr imprisonment or ₹1 lakh fine or both**.

## 3. Depth Per Step

- **Slow + Example (High-frequency):** Step 3/4 Security/Honeypot/Biometrics (`PPB-1065` 10×, `1064`/`2305` 5× each, `1062` 4×), Step 1/2 IS Audit & Trails (`1060` 7×, `2304` 5×), Step 5 RTO vs RPO & DR (`1071` 7×, `2275` 3×), Step 6 Digital Signature (`1072` 4×), Step 8 Cybercrime/FMR (`1076` 4×).  
- **Medium:** Step 7 Gopalakrishna 9 areas & 2026 consolidation (`1074` 3×), Step 6 IT Act penalties (s.66/66C/66D).  
- **1-line Card (1×):** Letter of Audit (`1059`), Data Masking (`1063`), eSign (`2311`/`2312`), SIEM (`1075`), VAPT vs SIEM (`2313`), Containment (`2316`).

## 4. Confusions — 1-Line Separation Tests

1. **Auditing Around vs Through vs With Computer:** Black-box I/O only = **Around** (unfit for CBS); tests program logic = **Through**; runs CAATs on 100% data = **With**.  
2. **Test Data vs ITF:** Offline test system = **Test Data**; dummy branch inside *live production* = **ITF**.  
3. **CISO Reporting Line:** Reports to **ED overseeing Risk Management** (and ISC headed from Risk) — **never** to Head of IT / CIO.  
4. **RTO vs RPO:** Max acceptable **downtime** forward = **RTO**; max acceptable **data loss** backward = **RPO**.  
5. **Private Key vs Public Key / Data Masking vs Encryption:** **Private key** signs & decrypts (kept in HSM); **Public key** verifies & encrypts. **Masking** is irreversible for test data; **Encryption** is reversible with a key.

## 5. Mind Map (≤ 4 words per leaf)

- **C11: Audit, DR & Cyber Law**  
  - **IS Audit:** Audit trail (no CPU%) | Around / Through / With | GAS, Test, ITF, Parallel | Letter before audit | ACB annual review  
  - **Governance & Tools:** ITSC ≥3, 7-yr chair | ISC: risk vertical | CISO → ED Risk | Biometrics: FAR/FRR/CER | Masking / Honeypot / HSM  
  - **BCP & DR:** ISO 22301 | Half-yearly BOD–EOD | RTO=time, RPO=data | Hot / Warm / Cold | Exit: return & purge  
  - **IT Act 2000:** s.3 DigSig / s.3A eSign | s.4 Legal record | s.43/43A Civil | s.66 (3y/₹5L) | s.66C/66D (3y/₹1L) | s.70B CERT-In  
  - **RBI & CERT-In:** 2026 Cyber Directions | DAKSH: 6 hours | CSOC + SIEM | SCN ≥21d / FMR ≤14d | CERT-In: 6h / 180d

## 6. Sums / Timeline Check

No financial formula applies; master the **RTO/RPO clock check**:

- Suppose CBS backups run every **15 minutes** (last backup 10:00 AM), a server crashes at **10:12 AM**, and services must resume by **11:12 AM**.  
  - **Data lost (backward):** `10:12 − 10:00 = 12 min` → within a **15-min RPO**.  
  - **Downtime (forward):** `11:12 − 10:12 = 60 min` → meets a **1-hour RTO**.

## 7. Case + 5 Standalone Questions

**5-Mark Case — Deccan Mercantile Bank, Hubballi:** At **11:00 AM**, CSOC detects a web-application data breach. CISO **Arvind** reports it while IS Auditor **Lakshmi** prepares a separate branch audit and reviews DR readiness.

1. To whom must CISO Arvind report — Head of IT or ED overseeing Risk? → **ED overseeing Risk Management** (never Head of IT).  
2. By what time must the breach be reported on RBI's DAKSH platform and to CERT-In? → **5:00 PM (within 6 hours of detection)**.  
3. Which incident-response phase must Arvind prioritise immediately upon identifying the breach? → **Containment** (quarantine/shielding controls).  
4. How long must the bank retain ICT logs in India under CERT-In Directions? → **180 rolling days**.  
5. If an account is later proposed to be classified as fraud, what minimum Show Cause Notice period and FMR filing deadline apply? → **≥ 21 days** SCN; **≤ 14 days** FMR (FMR-1) from classification.

**5 Standalone Questions:**

1. Which item is NOT in a standard Audit Trail: User ID, Terminal No., Timestamp, CPU Usage %? → **CPU Usage %**.  
2. Which CAAT creates a dummy entity inside live production? → **Integrated Test Facility (ITF)**.  
3. What does **SIEM** stand for? → **Security Information and Event Management**.  
4. Which IT Act section punishes cheating by personation via computer/phone, and with what max penalty? → **Section 66D** (up to **3 years** imprisonment + **₹1 lakh** fine).  
5. How often must DR drills run for critical banking systems, and for what duration? → **At least half-yearly**, as primary for **at least one full working day (BOD to EOD)**.

## 8. Homework *(Bridges Module C to Module D — Ethics in Banks)*

Module C ends here—we now have every lock, audit trail, and reporting clock in place. **For Module D ("the evenings when nobody is watching"), ask yourself: when a rule is silent or a customer trusts you with a blank signed form, what guides a banker when no SIEM alert will ever fire?**

## Machine-Checked Coverage Block (C11)

*Flags:* `FC-215` repeats `FC-213`'s repeal/replacement fact while adding the RRB exclusion trap (both mapped cleanly); `FC-202` & `FC-217` verified `SAME`; `FC-213`, `FC-215`, `FC-229` `REPLACED`.

```
lesson,step,fids,qids
C11,1,FC-180 FC-181 FC-182 N8-20,PPB-1059 PPB-1060 PPB-2302
C11,2,FC-183 FC-184 FC-185,PPB-2303 PPB-2304
C11,3,FC-186 FC-187 FC-188 N8-21,PPB-1061 PPB-1065
C11,4,N8-22 N8-23 N8-24 N8-25,PPB-1062 PPB-1063 PPB-1064 PPB-1066 PPB-2305 PPB-2306 PPB-2307
C11,5,FC-199 FC-200 FC-201 FC-202 FC-203 FC-204 FC-205,PPB-1071 PPB-2275 PPB-2310
C11,6,FC-206 FC-207 FC-208 FC-209 FC-210 FC-211 FC-212 N8-28 N23-9,PPB-1072 PPB-2311 PPB-2312
C11,7,FC-213 FC-214 FC-215 FC-216 N8-29 N8-30 FC-217 FC-218 FC-219 FC-220 N8-31,PPB-1073 PPB-1074 PPB-1075 PPB-2313
C11,8,FC-228 FC-229 FC-230 FC-231 FC-232 FC-233 FC-234 FC-235 FC-236,PPB-1076 PPB-2314 PPB-2315 PPB-2316
```

---

# End Notes (C06–C11)

1. **Classes needing a later topic:**  
     
   - **C06** mentions `*99#`/NUUP (`PPB-1012`) and CBDC (`PPB-1880`/`1883`) before **C07** (NPCI) and **C08** (CBDC) teach them in full; keep them to 1-line previews in C06.  
   - **C09** contains four cross-reference questions (`PPB-2261` data integrity → C10, `PPB-2322` Sandbox → C08, `PPB-2324` DigiLocker → C06, `PPB-2325` biometrics → C11) and **C10** touches Sec 66D / IT Governance taught in **C11**; each is flagged `CHECK` for clean cross-linking.

   

2. **Classes too full or too thin:**  
     
   - **C11** (**51 facts / 28 Qs**) is the heaviest regulatory pack in Module C (consider splitting or keeping IT Act + Incident clocks tight on summary cards), while **C07** (**16 facts / 50 Qs**) is extremely question-dense (spend class time drilling IMPS/UPI/NFS limits and traps rather than theory).  
   - **C06** (**40f/28q**), **C08** (**34f/34q**), **C09** (**30f/37q**), and **C10** (**35f/35q**) are well balanced—give extra board time in C06 to NACH/e-RUPI/CHAPS, in C08 to CBDC/AI/Cloud, and in C10 to Social Engineering/DDoS.