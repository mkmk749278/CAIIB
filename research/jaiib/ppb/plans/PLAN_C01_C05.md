# JAIIB PPB — Teaching Plan: Classes C01 to C03 (Part 1 of 2)

**Paper:** JAIIB — Principles & Practices of Banking (PPB) · **Module C:** Banking Technology  
**Target Exam:** May 2027 (rules as at 31 Dec 2026)  
**Audience:** Beginner bank officer with no commerce or IT background  
**Paper Story:** *Keerthana's first year in a branch* — Kadamba Bank, Hosapete branch (near the bus stand & market): **Keerthana** (23, new botany-grad officer), **Thimmaiah** (30 years at the counter, dry humour), **Gowri** (calm branch manager).

## Input Verification Table (C01–C05)

All 10 input CSV files from `CAIIB/JAIIB/PPB/_plan/` were downloaded and verified to the last row before planning:

| Class | Facts File | Verified Facts | First → Last `fid` | Questions File | Verified Questions | First → Last `qid` | Status |
| :---- | :---- | :---: | :---- | :---- | :---: | :---- | :---- |
| **C01** | `C01_facts.csv` | 45 | `FC-1` → `FC-54` | `C01_questions.csv` | 26 | `PPB-0839` → `PPB-1788` | Verified |
| **C02** | `C02_facts.csv` | 8 | `FC-5` → `FC-104` | `C02_questions.csv` | 53 | `PPB-0841` → `PPB-1846` | Verified |
| **C03** | `C03_facts.csv` | 14 | `FC-95` → `FC-113` | `C03_questions.csv` | 43 | `PPB-0937` → `PPB-1851` | Verified |
| **C04** | `C04_facts.csv` | 21 | `FC-55` → `N17-11` | `C04_questions.csv` | 58 | `PPB-0888` → `PPB-1821` | Verified |
| **C05** | `C05_facts.csv` | 34 | `FC-67` → `FC-94` | `C05_questions.csv` | 30 | `PPB-0915` → `PPB-1836` | Verified |
| **Total** | **5 files** | **122** | — | **5 files** | **210** | — | **100% Match** |

---

# Class C01 — From Ledgers to Core Banking

**Syllabus covered:** `C1.1 C1.3 C1.4 C2.1 C2.2 C2.3 C2.4 C2.5 C2.6 C2.7 C2.8 C2.9 C2.10`

## 1. Goal & Opening

**Goal:** Explain how Indian bank branches moved from thick paper ledgers to a single central computer system (CBS), how that system stays powered, balanced, and closed safely every day, and what locks keep it secure.

**Opening (Hosapete branch, 9:42 AM):**  
A sudden power cut hits Kadamba Bank's Hosapete branch near the bus stand and market. The tube lights die, the ceiling fans sigh to a halt, and a steady *beep… beep…* starts coming from the glass-walled machine room behind the cash cabin. Keerthana, 23, a botany graduate two weeks into her first job, freezes with a customer's passbook in her hand. Across the counter, her terminal screen does not even flicker—the green light stays on.

Thirty-year veteran Thimmaiah does not look up from his rubber stamp. He opens the bottom steel cupboard and slides out a dusty, cloth-bound ledger book the size of a kitchen tray. *"When I joined, the lights went out and we stopped posting too,"* he says dryly. *"Now the box in that back room hums, the screen stays bright, and a farmer from Bellary can withdraw cash from my counter without me ever touching his ledger."*

Branch Manager Gowri walks calmly out of her cabin, glances at the glowing UPS display through the glass, and taps Keerthana's monitor. *"By lunch today, Keerthana, you won't just know why that box didn't let your screen die—you'll know where that farmer's balance actually lives, how a single entry keeps two branches balanced in seconds, and why you must never write your password under your keyboard."*

## 2. Teaching Steps (8 Connected Steps)

### Step 1 — Why the paper ledger gave way (`C1.1`)

- **Facts:** `FC-1`, `FC-2`, `FC-3`, `FC-4`  
- **Questions:** `PPB-0839`, `PPB-0840`, `PPB-2226`, `PPB-2227`, `PPB-2228`, `PPB-2229` *(plus `PPB-2230` flagged under `CHECK` — tests Business Process Re-engineering)*  
- **Plain meaning of new words:**  
  - **Ledger book:** A thick bound register where every customer's deposits and withdrawals were written by hand on separate pages.  
  - **ALPM (Advanced Ledger Posting Machine):** A standalone desktop computer at one counter—like an electronic typewriter with its own small memory that did not talk to the next counter.  
  - **MICR (Magnetic Ink Character Recognition):** Special magnetic ink printed at the bottom of a cheque leaf so a sorting machine can read the cheque number in a flash.  
  - **LAN (Local Area Network):** Cables linking all computers inside the same branch room to one shared branch box.  
  - **MIS (Management Information System):** Summary reports pulled from the computer so managers can see deposits, loans, and overdue accounts without flipping through registers.  
- **Story & memory hook — Four phases (`A-M-T-C`: "Always Move To Central"):**  
  1. **ALPMs (standalone):** One machine per counter, each holding its own local data—no inter-branch link (`FC-1`, `FC-3`).  
  2. **Mini-computers:** Back-office machines doing batch processing after hours (`FC-1`).  
  3. **TBA (Total Branch Automation):** All counters inside one branch share one branch server via LAN—still branch-level data (`FC-1`, `FC-3`).  
  4. **CBS (Core Banking Solution):** Every branch connects to one central Data Centre—customers become **customers of the bank**, not of one branch (`FC-1`, `FC-3`).  
- **Committees hook (`R1 = '83, R2 = '88`):**  
  - Computerisation began in the early **1980s (1980–81)**.  
  - **First Rangarajan Committee (1983, report 1984):** Front-office **ALPMs** + metro **MICR** cheque clearing (`FC-2`).  
  - **Second Rangarajan Committee (1988):** Full branch computerisation + inter-branch communication networks (`FC-2`).  
  - **Objectives (`FC-4`):** Faster service, error-free real-time ledger balancing, automated interest and NPA calculation, regulatory MIS, anytime-anywhere banking, better housekeeping and productivity. **NOT** an objective: *reducing bank staff* (`PPB-2229`).  
  - **Quick side-note for `PPB-2230` (CHECK):** Business Process Re-engineering (BPR) realigns processes with new technology and customer value—*not* implementing traditional manual processes.  
- **1-line link to Step 2:** *Once a branch stops keeping paper ledgers and runs on computers, a single power cut can freeze every counter—unless the machine room has the right power box.*

### Step 2 — Keeping the lights on in the machine room (`C1.3`)

- **Facts:** `FC-10`, `FC-11`, `FC-12`  
- **Questions:** `PPB-0871`, `PPB-2253`  
- **Plain meaning of new words:**  
  - **UPS (Uninterrupted Power Supply):** The humming metal box with batteries in the machine room that feeds clean, steady electricity to servers, CBS terminals, and ATMs when mains power fails, sags, surges, or spikes (`FC-10`).  
  - **Rectifier / Charger:** The part inside the UPS box that turns wall power (AC) into battery power (DC) to keep the batteries charged (`FC-12`).  
  - **Inverter:** The twin part inside the UPS box that turns battery power (DC) back into smooth wall-style power (AC) for the computers (`FC-12`).  
  - **Power factor:** The usable fraction of power a UPS actually delivers (`kW = kVA × power factor`) (`FC-12`).  
- **Story — Three types of UPS:**  
  - **Offline (Standby) UPS:** Feeds straight from mains; switches to battery only when power fails—brief flicker of a few milliseconds (`FC-11`).  
  - **Line-Interactive UPS:** Adds Automatic Voltage Regulation (AVR) to smooth minor dips without switching to battery (`FC-11`).  
  - **Online (Double-Conversion) UPS:** Continuously runs **AC → DC → AC** through rectifier, battery bank, and inverter, with a **Static Bypass Switch** in case the inverter fails or overloads. **Zero transfer time** and total isolation from mains spikes—mandatory for critical bank servers and Data Centres (`FC-11`, `FC-12`).  
- **Two core built-in components (`PPB-2253`):** Rectifier/Battery Charger + Inverter.  
- **1-line link to Step 3:** *Now that the power never blinks, where does Keerthana's screen actually send every deposit and withdrawal?*

### Step 3 — Inside Core Banking (CBS) & the Data Centre (`C1.4`)

- **Facts:** `FC-13`, `FC-14`, `FC-15`, `FC-16`  
- **Questions:** `PPB-0872`, `PPB-0873`, `PPB-0874`, `PPB-0876`, `PPB-2254`  
- **Plain meaning of new words:**  
  - **CORE:** Stands for **Centralised Online Real-time Exchange**—not just "essential" (`FC-13`).  
  - **Thin client:** A branch PC that acts like a shop window—it displays screens and takes clicks, while the real ledger lives miles away (`FC-14`).  
  - **Server rack:** A tall steel cabinet inside a distant, climate-controlled Data Centre holding the live banking computers and hard drives (`FC-14`, `FC-15`).  
  - **CIF (Customer Information File):** One permanent customer ID card inside CBS that links every account—savings, FD, loan—belonging to the same person (`FC-16`).  
- **Story & memory hook — 3-Tier CBS Architecture ("Waiter → Kitchen → Pantry"):**  
  1. **Presentation Tier (the waiter):** Branch browser/teller screen, ATM, mobile/internet banking (`FC-14`).  
  2. **Application / Middleware Tier (the kitchen):** Business rules, workflow, and transaction routing (`FC-14`).  
  3. **Database Tier (the pantry):** Centralised relational database (DBMS/RDBMS) storing CIF, accounts, loans, and General Ledger at the **Primary Data Centre (DC)**, replicated to a **Disaster Recovery (DR)** site (`FC-14`, `FC-15`).  
- **Primary DC vs DR site (`FC-15`):** Primary DC runs live CBS; DR site sits in a **different seismic/geographic zone** with real-time or near-real-time replication so one flood or earthquake cannot knock out both.  
- **Major CBS platforms in India (`FC-16`, `PPB-2254`):** **Finacle** (Infosys), **TCS BaNCS**, **Oracle Flexcube**. *(Trap: **Adobe** is NOT a CBS.)*  
- **OLTP note (`PPB-0876`):** The live CBS database handles high-volume real-time inserts/updates/deletes (OLTP); analytical reporting draws copies into a Data Warehouse (OLAP).  
- **1-line link to Step 4:** *With the Waiter, Kitchen, and Pantry all wired together in the Data Centre, what daily banking jobs does CBS actually run?*

### Step 4 — What CBS does all day (and night) (`C2.1`)

- **Facts:** `FC-21`, `FC-22`, `FC-23`  
- **Questions:** `PPB-0884`, `PPB-0885`, `PPB-1782`, `PPB-1783`, `PPB-1784`  
- **Plain meaning of new words:**  
  - **General Ledger (GL):** The bank's master summary book that totals every category of money—deposits, loans, cash, income, expenses (`FC-21`).  
  - **Batch job:** A scheduled task CBS runs automatically for thousands of accounts at once—like watering a whole garden on one timer instead of a watering can (`FC-22`).  
  - **STP (Straight-Through Processing):** An entry moving from a customer's phone or ATM straight into the ledger with zero human clicking in between (`FC-23`).  
- **Core CBS modules (`FC-21`):** Customer onboarding (CIF + KYC), Deposits (SB/CA/RD/TD), Loans (sanction, disbursement, EMI, NPA/IRAC), Remittance & clearing interfaces, Trade finance, GL maintenance, launching new products centrally (`PPB-1782`).  
- **Automated batch jobs (`FC-22`):** Daily interest accrual, monthly/quarterly interest application, Standing Instructions (SI), auto-renewal of term deposits, TDS deduction, service-charge recovery, statutory returns.  
- **Alternate delivery channels (`FC-23`):** ATMs, Internet Banking, Mobile Banking, UPI, PoS, NEFT/RTGS—all checking live balance and posting instantaneously.  
- **What is NOT in CBS (`PPB-0884`, `PPB-0885`, `PPB-1783`, `PPB-1784`):**  
  - *Not CBS:* **Email Management Statement**, standalone HR/word-processing tools.  
  - *False statements:* "Primary aim of CBS is directly to increase profit" (`PPB-1783`) and "Every branch needs a mandatory local server" (`PPB-1784`).  
- **1-line link to Step 5:** *Now suppose a customer hands Keerthana a ₹50,000 cash deposit slip—what exact safety checks stop one wrong digit from wrecking the bank's books?*

### Step 5 — How one transaction travels safely (`C2.2`, `C2.3`)

- **Facts:** `FC-24`, `FC-25`, `FC-26`, `FC-27`, `FC-28`, `FC-29`  
- **Questions:** *(None directly in this batch — keep crisp 1-line/card depth.)*  
- **Plain meaning of new words:**  
  - **Maker-Checker (Dual Control):** Two pairs of eyes on one voucher—the clerk (**Maker**) keys it in; the officer (**Checker**) approves it (`FC-24`).  
  - **SOL (Service Outlet):** CBS code for a single branch (`FC-28`).  
  - **Value Date:** The date from which interest actually starts ticking, even if the entry was typed later (`FC-29`).  
- **Key cards:**  
  - **Maker-Checker (`FC-24`):** Maker enters details and gets a Transaction ID; if amount exceeds teller's self-passing limit (or for non-financial master changes), Checker verifies and posts. Same user ID can *never* be both.  
  - **4 Transaction Stages (`FC-25`):** **Entered** (pending—blocks EOD!) → **Verified/Authorised** → **Posted** → **Reconciled**.  
  - **Self-service STP (`FC-26`):** ATM/UPI/IB flow via switch/gateway → middleware → CBS with real-time limit/balance check, no manual Maker-Checker.  
  - **Double-entry GL (`FC-27`):** Every account maps to a GL Sub-head; debits must strictly equal credits before posting.  
  - **Inter-SOL mirror entries (`FC-28`):** Customer of Branch A transacts at Branch B → CBS auto-posts mirror entries through a central Inter-Branch/Proxy/Office GL. Zero manual IBA backlog.  
  - **Transaction/Posting Date vs Value Date (`FC-29`):** Posting Date = calendar date entered; Value Date = interest start date. Office/Suspense/Parking accounts need daily ageing & reconciliation.  
- **1-line link to Step 6:** *Before Gowri locks the branch shutter at 5:30 PM, how does the bank close today's date and move every branch to tomorrow?*

### Step 6 — Closing the day, opening tomorrow (`C2.4`, `C2.5`)

- **Facts:** `FC-30`, `FC-31`, `FC-32`, `FC-33`, `FC-34`, `FC-35`  
- **Questions:** `PPB-1785`, `PPB-1786`  
- **Plain meaning of new words:**  
  - **EOD (End of Day):** The nightly lock-and-tally ritual that closes today's business date and calculates interest/charges (`FC-30`).  
  - **BOD (Begin of Day):** The morning unlock that flips the system date to tomorrow, opens cash drawers, and fires scheduled Standing Instructions (`FC-30`, `FC-31`).  
  - **Checksum / check digit:** An extra calculated digit/code attached to an account or message number so the computer instantly spots a typing or transmission error (`PPB-1785`).  
- **Two-stage sequence (`FC-30`–`FC-35`):**  
  1. **Branch (SOL) EOD checks (`FC-32`, `FC-33`):** Zero pending/unauthorised transactions; physical cash = CBS teller/vault cash; clearing/office/suspense accounts reconciled; exception reports signed off. *(One unverified entry at one branch can stall bank-wide EOD.)*  
  2. **Central DC EOD batch jobs (`FC-32`, `FC-34`):** Daily interest accrual, NPA/overdue/DPD ageing, penal/service charges, Trial Balance & Day Book, backups to DR.  
  3. **Control reports (`FC-35`):** **ETR** (Exceptional Transactions Report), Supplemental Day Book, Pending/Unauthorised List, Balance Sheet/GL Tally.  
  4. **Next-morning BOD (`FC-31`):** Next working date, cash drawers open, SI/ECS/NACH batches run, daily limits reset, logins enabled.  
- **Power-cut-during-EOD action (`PPB-1786`):** If outages leave minimum-balance charges and mandatory reports incomplete, the branch manager must **immediately contact the Regional Office / Central CBS Helpdesk (DC)** the next business day before normal operations resume.  
- **1-line link to Step 7:** *Where does CBS look up the interest rates, penalty rules, and work classes it applies automatically every night during EOD?*

### Step 7 — The three filing cabinets: Master, Parameter & Transaction files (`C2.7`)

- **Facts:** `FC-40`, `FC-41`, `FC-42`  
- **Questions:** `PPB-1787`, `PPB-2268`  
- **Plain meaning of new words:**  
  - **Master File:** Semi-permanent records—like the printed name, address, and account number on the inside cover of a passbook (`FC-40`).  
  - **Parameter File:** The bank-wide rulebook—interest rate slabs, TDS thresholds, charges, holiday calendars, work classes, authorisation limits (`FC-40`, `PPB-1787`, `PPB-2268`).  
  - **Transaction File:** Today's register of every debit and credit that updates the Master File (`FC-40`).  
- **Protection rules (`FC-41`, `FC-42`):**  
  - One typo in a central Parameter File hits *thousands* of accounts instantly → changes restricted to **authorised Central Office staff** under strict **Maker-Checker**, tested in **UAT** before live rollout, and logged in immutable audit trails. Branch staff *never* edit bank-level Parameter Files.  
  - Master File integrity: mandatory format validations (PAN/Aadhaar/mobile) + dual verification of sensitive edits (address, mobile, nomination, lien/freeze).  
- **1-line link to Step 8:** *Even the best filing cabinets and rulebooks fail if anyone can walk in with a borrowed key—so who gets in, what gets logged, and who owns the risk?*

### Step 8 — Locks, logs, and who owns the risk (`C2.6`, `C2.8`, `C2.9`, `C2.10`)

- **Facts:** `FC-36`–`FC-39`, `FC-43`–`FC-54`  
- **Questions:** `PPB-0886`, `PPB-0887`, `PPB-1788`  
- **Plain meaning of new words:**  
  - **MFA (Multi-Factor Authentication):** Two different locks on one door—something you know (password) plus something you have/are (OTP, smart card, biometric) (`FC-45`, `FC-46`).  
  - **Audit trail:** An unerasable security camera log recording who logged in, when, and what they changed (`FC-47`).  
  - **Least Privilege / RBAC:** Giving a staff member *only* the keys needed for their current desk—nothing extra (`FC-46`).  
- **Four quick blocks:**  
  - **Passwords (`C2.6`, `FC-36`–`FC-39`):** Centralised auth; limited-life bank-issued password changed on **first login** (`FC-38`); length + complexity + periodic expiry + history; lockout after **3–5 failed attempts**; stored as **salted hashes** (never plaintext); deactivate dormant IDs; never share/write down passwords (`FC-39`).  
  - **Logical Access Control (`C2.8`, `FC-43`–`FC-46`, `PPB-0886`, `PPB-0887`, `PPB-1788`):** Valid business need only; **no admin rights** on end-user PCs/laptops (`FC-44`); MFA mandatory for privileged users (`FC-45`); **Identification** (User ID) → **Authentication** ("who you are") → **Authorisation** ("what you can do") (`FC-46`). Interest-rate edits governed by RBAC + Maker-Checker at Central Office (`PPB-1788`). Normal users never edit password/system files; CISO & IS Audit oversee (`PPB-0887`).  
  - **Monitoring & Controls (`C2.9`, `FC-47`–`FC-50`):** Audit logs on every critical system; supervise & log elevated access; monitor abnormal logon patterns; time-bound login windows; auto session lock; immediate revocation on transfer/exit; dual custody; daily ETR review.  
  - **Governance & Outsourcing (`C2.10`, `FC-51`–`FC-54`):** Senior management executes Board-approved IT Strategy and cyber hygiene (`FC-51`). **Never outsource core management functions** (Internal Audit, compliance, KYC decisions, loan sanctioning, investment portfolio)—even when IT/CBS hosting is outsourced, the **Board remains accountable** (`FC-52`). DC and DR **configurations & security patches must be identical** (`FC-53`). Bank owns WAN uptime, training, EOD/BOD discipline, parameter/master accuracy, confidentiality, SLA monitoring, and DR drills (`FC-54`).

## 3. Depth Per Step

| Step | Sub-topic | Past Qs (`times`) | Depth Rule | What to Emphasise |
| :---- | :---- | :---- | :---- | :---- |
| 1 | `C1.1` | 7 (`11` hits) | **Slow + example** | ALPM→Mini→TBA→CBS; Rangarajan I (1983) vs II (1988); objectives vs "reduce staff" trap |
| 2 | `C1.3` | 2 (`8` hits) | **Slow + example** | Online vs Line-Interactive vs Offline UPS; Rectifier + Inverter; kVA vs kW |
| 3 | `C1.4` | 5 (`31` hits — **highest**) | **Very slow + diagram + example** | CORE full form, 3-tier architecture, DC vs DR (different seismic zone), Finacle/BaNCS/Flexcube vs Adobe, OLTP |
| 4 | `C2.1` | 5 (`13` hits) | **Slow + example** | Modules, batch jobs, channels; non-CBS traps (Email Mgmt Statement, mandatory branch server, "aim is profit") |
| 5 | `C2.2`, `C2.3` | 0 (`0` hits) | **1-line / flashcard** | Maker-Checker, 4 stages, STP, double-entry GL, Inter-SOL mirror entries, Value Date |
| 6 | `C2.4`, `C2.5` | 2 (`2` hits) | **1 clear line each** | Checksum (`PPB-1785`), SOL→DC EOD→BOD order, EOD outage escalation (`PPB-1786`) |
| 7 | `C2.7` | 2 (`2` hits) | **1 clear line each** | Master vs Parameter vs Transaction file; CO Maker-Checker + UAT for Parameter changes |
| 8 | `C2.6`, `C2.8`–`10` | 3 (`4` hits) | **Medium on `C2.8`; 1-line cards on rest** | Authentication vs Authorisation (`PPB-0886`); encrypted/hashed passwords; no admin rights; never outsource core functions; identical DC/DR patches |

## 4. Confusions (5 Look-Alikes & 1-Line Separation Tests)

1. **First Rangarajan Committee (1983) vs Second Rangarajan (1988) vs Saraf Committee (1994)**  
   *Test:* First = **ALPM + MICR** ('83); Second = **full branch + networks** ('88); Saraf = **EFT / electronic payments** ('94).  
2. **TBA (Total Branch Automation) vs CBS (Core Banking Solution)**  
   *Test:* Where does the master ledger sit? **Branch LAN server** = TBA; **central Data Centre** = CBS.  
3. **UPS vs Voltage Stabiliser (and Offline vs Online UPS)**  
   *Test:* No battery backup = stabiliser; brief switchover flicker = Offline; **AC→DC→AC, zero transfer time** = Online.  
4. **Transaction (Posting) Date vs Value Date**  
   *Test:* Calendar day typed in CBS = Posting Date; **day interest actually starts** = Value Date.  
5. **Authentication vs Authorisation**  
   *Test:* **Authentication** proves *who you are* (password/OTP/biometric); **Authorisation** decides *what you can do* (RBAC/limits).

## 5. Mind Map (≤ 4 words per leaf)

- **C01: Ledgers to CBS**  
  - **Evolution (`C1.1`)**  
    - ALPMs → Mini → TBA → CBS  
    - Rangarajan I: 1983 ALPM/MICR  
    - Rangarajan II: 1988 Networks  
    - Not: reducing bank staff  
  - **UPS Power (`C1.3`)**  
    - Offline: brief transfer flicker  
    - Line-Interactive: adds AVR  
    - Online: zero transfer time  
    - Rectifier, battery, inverter, bypass  
    - kW = kVA × PF  
  - **CBS Core (`C1.4`, `C2.1`)**  
    - Centralised Online Real-time Exchange  
    - 3-tier: UI, Middleware, DB  
    - DC + seismic-zone DR  
    - Finacle, BaNCS, Flexcube  
    - Unique CIF & STP  
    - Not: Email Mgmt Statement  
  - **Daily Ops (`C2.2`–`C2.5`)**  
    - Maker-Checker dual control  
    - Entered→Verified→Posted→Reconciled  
    - Inter-SOL proxy GL  
    - Value Date = interest  
    - SOL EOD → DC EOD → BOD  
    - Outage: call DC Helpdesk  
  - **Files (`C2.7`)**  
    - Master: CIF & accounts  
    - Parameter: rates & rules  
    - Transaction: daily entries  
    - CO Maker-Checker + UAT  
  - **Security & Gov (`C2.6`, `C2.8`–`10`)**  
    - Salted hash; 3–5 lockout  
    - MFA; no PC admin  
    - AuthN vs AuthZ  
    - ETR & audit trails  
    - Core functions never outsourced  
    - Identical DC & DR patches

## 6. Sums — UPS Capacity Sizing (`kVA` vs `kW`, `FC-12`)

**Problem (fresh numbers):** A branch machine room runs CBS thin clients, network switches, and receipt printers drawing a steady real power load of **12 kW**. The bank installs an Online Double-Conversion UPS with a **power factor (PF) of 0.8**.

- **(a)** What is the **minimum kVA rating** needed for the 12 kW load?  
- **(b)** Policy adds **25% safety headroom** for surge/inrush current and growth. What **kVA rating** is needed now?  
- **(c)** A vendor offers a **15 kVA** UPS (PF **0.8**). How many usable **kW** does it give, and is it enough with the 25% headroom?

**Slow method (basic 4-function calculator):**

- **(a)** `kW = kVA × PF` ⇒ `kVA = kW ÷ PF = 12 ÷ 0.8 =` **15.00 kVA**  
- **(b)** Headroom load = `12 × 25% = 3.00 kW` → Total required real load = `12 + 3.00 = 15.00 kW` → Required kVA = `15.00 ÷ 0.8 =` **18.75 kVA** *(practically, order a 20 kVA unit)*  
- **(c)** Vendor usable kW = `15 × 0.8 =` **12.00 kW**. Shortfall vs headroom requirement = `15.00 − 12.00 =` **3.00 kW** (or `18.75 − 15.00 =` **3.75 kVA**). **No**, it covers only the bare steady load with zero headroom.

**Fast check:** `12 ÷ 0.8 = 15` | `12 × 1.25 ÷ 0.8 = 18.75` | `15 × 0.8 = 12` (short by `3 kW`).

## 7. Case Study + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh bank, town, and people)*

At **Kaveri Cooperative Bank's Mysuru branch**, Manager **Deepa** faces three incidents in one week:

1. On Monday evening, a transformer fault cuts mains power while teller **Suresh** is half-way through clearing pending cash vouchers before branch EOD. The branch's **Offline UPS** flickers during switchover, knocking two terminals offline and leaving minimum-balance charges and mandatory EOD reports incomplete.  
2. On Wednesday, a newly joined clerk, **Ananya**, asks Suresh to share his user ID and password so she can approve her own ₹45,000 transfer voucher and avoid waiting for Deepa. She also notices the branch PC lets her install software freely.  
3. On Friday, IT headquarters informs Deepa that they are moving CBS hosting to an external cloud vendor and updating the bank-wide savings interest rate slab in the central Parameter File directly in live production without testing.

**Questions (1 mark each):**

1. Why is an **Offline UPS** unsuitable for critical CBS loads compared to an **Online (Double-Conversion) UPS**?  
   *Answer:* An Offline UPS has a brief switchover transfer time (milliseconds) and less isolation; critical loads require an Online (Double-Conversion) UPS running AC→DC→AC with **zero transfer time**.  
2. What immediate action must **Deepa** take the next business morning after Monday's incomplete EOD?  
   *Answer:* Contact the **Regional Office / Central CBS Helpdesk (Data Centre)** immediately for guidance on completing pending SOL-level checks, minimum-balance/charge runs, and statutory reports before normal operations.  
3. Name **two** security violations in Ananya's Wednesday request and PC observation.  
   *Answer:* (i) Sharing user IDs/passwords and self-authorisation violates **Maker-Checker dual control**; (ii) allowing **administrative rights** on end-user PCs violates logical access control (`FC-44`).  
4. What is wrong with HQ updating the savings interest rate slab directly in live production?  
   *Answer:* Parameter File changes impact thousands of accounts bank-wide and must follow **Maker-Checker dual control** at Central Office, be **tested in UAT** first, and be logged in **immutable audit trails**.  
5. If CBS hosting is outsourced to a vendor, who retains ultimate regulatory accountability—and can Internal Audit or loan sanctioning also be outsourced?  
   *Answer:* The bank's **Board and Senior Management** retain ultimate regulatory accountability; core management functions (Internal Audit, compliance, KYC decisions, loan sanctioning, investment portfolio) can **never** be outsourced.

### 5 Standalone Past-Exam Style Questions *(Untouched angles)*

1. **Which of the following is NOT an objective of bank computerisation?**  
   (a) Faster customer service  (b) Improving housekeeping  (c) Reducing bank staff  (d) Assisting MIS decision-making  
   *Answer:* **(c)** Reducing bank staff.  
2. **Which software is NOT a Core Banking Solution (CBS) used by Indian banks?**  
   (a) Finacle  (b) TCS BaNCS  (c) Oracle Flexcube  (d) Adobe  
   *Answer:* **(d)** Adobe.  
3. **In CBS, what is a sequence of numbers/letters appended to detect data entry or transmission errors called?**  
   (a) Parity bit  (b) Checksum / check digit  (c) Proxy GL  (d) Session token  
   *Answer:* **(b)** Checksum / check digit.  
4. **How does a customer of Branch A transacting at Branch B keep both branches individually balanced without manual inter-branch entries?**  
   *Answer:* CBS automatically posts **Inter-SOL mirror entries** through a central Inter-Branch / Proxy / Office GL.  
5. **What is the difference between Authentication and Authorisation in CBS Logical Access Control?**  
   *Answer:* **Authentication** verifies *who the user is* (password/OTP/MFA); **Authorisation** determines *what actions/limits* that user is permitted to perform (RBAC/work class).

## 8. Homework *(Sets up C02: Networks — LAN, WAN and Topologies)*

> **Question for Keerthana (and you):**  
> Now that you know Hosapete's terminals talk to a Data Centre 350 km away in Bengaluru, trace the blue cable running out of the back of Counter 2 into the blinking boxes on the wall rack. **If someone accidentally kicks Counter 2's cable loose tomorrow morning, why won't Counter 1 and Counter 3 go offline—and which box in that wall rack sends the transaction from Hosapete to Bengaluru?** *(Answered in C02's opening story!)*

## Machine-Checked Coverage Block (C01)

```
lesson,step,fids,qids
C01,1,FC-1 FC-2 FC-3 FC-4,PPB-0839 PPB-0840 PPB-2226 PPB-2227 PPB-2228 PPB-2229
C01,CHECK,,PPB-2230
C01,2,FC-10 FC-11 FC-12,PPB-0871 PPB-2253
C01,3,FC-13 FC-14 FC-15 FC-16,PPB-0872 PPB-0873 PPB-0874 PPB-0876 PPB-2254
C01,4,FC-21 FC-22 FC-23,PPB-0884 PPB-0885 PPB-1782 PPB-1783 PPB-1784
C01,5,FC-24 FC-25 FC-26 FC-27 FC-28 FC-29,
C01,6,FC-30 FC-31 FC-32 FC-33 FC-34 FC-35,PPB-1785 PPB-1786
C01,7,FC-40 FC-41 FC-42,PPB-1787 PPB-2268
C01,8,FC-36 FC-37 FC-38 FC-39 FC-43 FC-44 FC-45 FC-46 FC-47 FC-48 FC-49 FC-50 FC-51 FC-52 FC-53 FC-54,PPB-0886 PPB-0887 PPB-1788
```

---

# Class C02 — Networks: LAN, WAN and Topologies

**Syllabus covered:** `C1.2 C4.3`

## 1. Goal & Opening

**Goal:** Understand how teller terminals inside one bank branch connect to each other, to the central Data Centre in another city, and to modern Indian banking networks — and never confuse a Hub, Switch, Router, topology, or cable limit in the exam.

**Opening (Kadamba Bank, Hosapete Branch — answering C01's homework):**  
On Tuesday morning at 10:15 AM, right in the middle of the pension rush, Thimmaiah slides his chair back behind Counter 2 and accidentally kicks the blue **network cable** loose from the back of his desktop computer. His screen freezes with *"Network Cable Unplugged."*  
Keerthana rushes over, panicking that the whole Hosapete branch is about to shut down. Instead, she notices Counter 1 and Counter 3 are still clearing cheques smoothly. Branch Manager Gowri smiles and points to the locked wall rack above her cabin door, where a **grey box with blinking amber and green lights (the switch)** sits right above a **black box flashing steady green (the router)**.  
*"Keerthana,"* Gowri says, *"Thimmaiah's cable only goes to his own port on that grey box — so his mistake stays at Counter 2. Now tell me: when his cable is plugged back in, how does a cheque entry he types in Hosapete reach our Core Banking server sitting 350 kilometres away in Bengaluru?"*

## 2. Teaching Steps (6 Connected Steps)

### Step 1 — LAN, MAN, WAN: From One Branch to the Whole Bank (`FC-5`)

*Total exam pulls: 8 questions, 62 appearances*

*Plain-English branch meanings:*

- **Network:** Two or more computers connected so they can share data and devices, like all teller PCs sharing one branch printer.  
- **LAN (Local Area Network):** A private, high-speed network confined to one premises — such as the cables linking every counter, manager PC, and printer inside Hosapete branch.  
- **MAN (Metropolitan Area Network):** A network spanning a city or large campus — such as linking Kadamba Bank's Hosapete main branch with its nearby town extension counters.  
- **WAN (Wide Area Network):** A network linking geographically dispersed branches, ATMs, and the central Data Centre (DC) / Disaster Recovery (DR) site across cities or countries using telecom service providers (**leased lines, MPLS, VSAT satellite links, or VPNs**).

*What the exam tests:*

- **Core contrast (`PPB-0855`, `PPB-0870`, `PPB-2231`, `PPB-2234`):** LAN = one building/branch, private, high speed, low latency. WAN = across cities/countries, needs telecom providers, connects branches to centralised **Core Banking Solution (CBS)** for anywhere-anytime banking (`PPB-0865`).  
- **Advantages vs Limitations of LAN (`PPB-0852`, `PPB-2233`, `PPB-2246`):**  
  - *Advantages:* Resource sharing (printers, files, local database), centralised storage/backup/security, high speed, low cost.  
  - *Limitations:* Restricted geographical coverage (typically **100 m** per Cat 5e copper segment), initial cabling/setup cost, need for local administration and maintenance.  
- **1-line link to Step 2:** *Knowing the size of the network is half the story; next, look inside the Hosapete wall rack to see which hardware box handles which job.*

### Step 2 — Network Hardware: Hub, Switch, Router, Bridge, Repeater, NIC, Modem & Gateway (`FC-6`)

*Total exam pulls: 19 questions, 80 appearances — highest-hit single device comparison (`PPB-0841`: 29 times!)*

*Plain-English branch meanings:*

- **NIC (Network Interface Card):** The small socket at the back of Thimmaiah's PC where the blue cable clicks in; converts computer data into signals and carries a permanent hardware **MAC address**.  
- **Repeater:** A signal booster mounted along a long corridor cable to amplify a weakened electrical signal without reading any address.  
- **Hub (Layer 1 — Physical):** An old-style multi-port splitter box that blindly repeats ("broadcasts") every incoming signal to *all* connected PCs — like shouting a customer's account balance across the whole hall (**half-duplex**, shared bandwidth, causes collisions).  
- **Bridge (Layer 2 — Data Link):** A traffic guard that connects and segments two LANs using the *same* protocol, inspecting MAC addresses to reduce unnecessary traffic.  
- **Switch (Layer 2 — Data Link):** The grey blinking box in the Hosapete wall rack; reads the destination **MAC address** and sends data *only* to the intended port (**full-duplex**, isolated collision domain per port — preferred in bank branches).  
- **Router (Layer 3 — Network):** The black box flashing green next to the switch; connects *different* networks (branch LAN to bank WAN) and picks the best path using logical **IP addresses** (**full-duplex**).  
- **Modem:** The converter box on the telecom line that **mod**ulates digital PC signals to analog carrier waves and **dem**odulates incoming signals back to digital.  
- **Gateway (across layers):** A translator sitting between two *incompatible* network protocols.

*Exam trap checklist:*

- **Hub vs Router (`PPB-0841`, `PPB-0851`):** Hub = Layer 1, single LAN, broadcasts to all ports, **half-duplex**. Router = Layer 3, connects different networks, forwards packets by **IP address**, **full-duplex**.  
- **Hub vs Switch (`PPB-0844`, `PPB-0858`, `PPB-0859`, `PPB-2240`, `PPB-2242`, `PPB-2250`):** A hub does *not* intelligently forward data and is *less* efficient than a switch.  
- **Bridge vs Router (`PPB-0857`, `PPB-2252`):** Bridge = Layer 2 (MAC) *within* a network; Router = Layer 3 (IP) *between* different networks.  
- **Repeater vs VPN (`PPB-0861`, `PPB-2251`):** A **Repeater** amplifies and retransmits signals; a **VPN** builds an encrypted tunnel over a public network.  
- **NIC role (`PPB-0860`, `PPB-2235`):** LAN protocol implementation (Ethernet / Token Ring at Layers 1–2) depends on the NIC hardware.  
- **Not a network device (`PPB-2247`):** **HSM (Hardware Security Module)** is a cryptographic security appliance protecting private keys — NOT a network connectivity device.  
- **1-line link to Step 3:** *Once you have the right boxes, how you arrange the cables between them decides whether one loose wire kills one counter or the whole branch.*

### Step 3 — Network Topologies: Star, Bus, Ring, Tree & Mesh (`FC-7`)

*Total exam pulls: 17 questions, 99 appearances — most frequently tested cluster overall*

*Plain-English branch meaning:* **Topology** is the map of how computers and cables are arranged (**physical topology** = actual cable layout) versus how data travels (**logical topology** = e.g., broadcast or token passing) (`PPB-2232`). Note: *"mechanical"* is NOT a topology, and **Ethernet** is a LAN standard/protocol, NOT a topology (`PPB-2249`).

| Topology | Branch Picture | Key Rule / Exam Fact | Fault Tolerance | Cost |
| :---- | :---- | :---- | :---- | :---- |
| **Star** (`PPB-0842`, `PPB-0846`, `PPB-0868`, `PPB-2237`) | Every teller PC has its own cable going to the central switch. | **Most common topology in bank branches.** Easy fault isolation and expansion. Central switch failure brings down the whole LAN (single point of failure). | High for one cable; **single point of failure** at central switch | Moderate |
| **Bus** (`PPB-0847`, `PPB-0853`, `PPB-2243`, `PPB-2244`) | All PCs tap into one single shared backbone cable. | **Least fault-tolerant** (one backbone break kills the whole LAN) and **most vulnerable to eavesdropping/security breaches**. | **Lowest** | Lowest |
| **Ring** (`PPB-0843`, `PPB-0850`, `PPB-0867`) | PCs connect in a closed circle passing a digital permission slip (**token passing**). | Data travels **unidirectionally** in a standard single ring — **NOT** simultaneously in both directions. One break disrupts the single ring. | Low (single ring) | Low–Moderate |
| **Tree** (`PPB-0869`) | Central root backbone splitting into multiple Star branch clusters. | Hierarchical hybrid of **Bus + Star**; root backbone break disconnects sub-trees. | Moderate | Moderate |
| **Mesh** (`PPB-0856`, `PPB-2236`) | Every node connects directly to every other node via redundant paths. | **Highest fault tolerance** at the **highest cabling cost**. Used in critical WAN / DC backbones. | **Highest** | **Highest** |

- **1-line link to Step 4:** *With the cables laid out in a Star, what rules wrap each cheque entry so a PC in Hosapete and a server in Bengaluru understand each other?*

### Step 4 — OSI 7 Layers & TCP/IP 4 Layers (`FC-8`)

*Total exam pulls: 2 questions, 5 appearances*

**Memory Hook (OSI — bottom Layer 1 to top Layer 7): "Please Do Not Throw Sausage Pizza Away"**

1. **P**hysical — raw bits, cables, Hub, Repeater  
2. **D**ata Link — frames, MAC address, Switch, Bridge, NIC  
3. **N**etwork — packets, **IP address**, **Router** (`PPB-0854`)  
4. **T**ransport — end-to-end delivery (**TCP** vs **UDP**)  
5. **S**ession — opens, manages, closes conversations  
6. **P**resentation — formatting, encryption, compression  
7. **A**pplication — user-facing apps (**HTTP, SMTP**)

**TCP/IP 4-Layer Suite:** Network Access/Link (OSI 1–2) · Internet (OSI 3: **IP**) · Transport (OSI 4: **TCP/UDP**) · Application (OSI 5–7: **HTTP, SMTP**).

- **TCP vs UDP (`FC-8`):** **TCP** is *connection-oriented* and guarantees ordered, reliable delivery (banking data). **UDP** is *connectionless* and faster without guaranteed delivery (live streams).  
- **Non-protocol distractor (`PPB-2248`):** `BPP` is **NOT** an Internet Protocol (`TCP`, `SMTP`, and `HTTP` are valid).  
- **1-line link to Step 5:** *Those wrapped packets still need a physical wire or wireless wave to carry them—so which cable stops at 100 metres and which ignores electrical noise?*

### Step 5 — Guided vs Unguided Media & Packet vs Circuit Switching (`FC-9`)

*Total exam pulls: 6 questions, 10 appearances*

- **Guided (Wired) Media:**  
  1. **Twisted-pair copper (UTP / STP, Cat 5e / Cat 6):** Standard LAN patch cable behind teller counters (`PPB-2241`). Maximum segment length: **100 metres** (`PPB-0849`, `PPB-2239`).  
  2. **Coaxial cable:** Thick shielded copper cable used in legacy bus LANs.  
  3. **Optical fibre:** Hair-thin glass/plastic strands carrying **light pulses** — **highest bandwidth**, **completely immune to EMI/RFI**, used for branch-to-DC backbones (`PPB-2238`). *(HDMI is a display cable, not a LAN cable.)*  
- **Unguided (Wireless) Media:** Radio waves (Wi-Fi/Bluetooth), microwave, VSAT satellite. Wireless-capable devices include **printers, smart thermostats, and PCs** (`PPB-2245`).  
- **Ethernet (`PPB-0848`):** Standard LAN protocol over twisted-pair or optical fibre.  
- **Circuit vs Packet Switching:** Circuit reserves one dedicated path for the entire call; Packet splits data into small packets routed independently over shared lines (used by **IP** and bank WANs).  
- **1-line link to Step 6:** *Finally, how do Indian banks combine these cables, protocols, and links into modern nationwide networks?*

### Step 6 — Modern Banking Networks: SFMS, IPv6, SD-WAN & Zero-Trust (`FC-102`, `FC-103`, `FC-104`)

*Total exam pulls: 1 question, 1 appearance (`PPB-1846` under `C4.3`, mirroring `PPB-2245`)*

- **SFMS (Structured Financial Messaging System) (`FC-102`):** Launched **14 December 2001** — India's secure domestic messaging standard for **intra-bank and inter-bank** applications (India's domestic counterpart to SWIFT).  
- **IPv6 readiness (`FC-103`, `SAME` as at 31 Dec 2026):** Banks offering digital banking channels **must** have their network infrastructure enabled to handle **IPv6** traffic.  
- **Emerging Banking Network Trends (`FC-104`):**  
  - **SD-WAN (Software-Defined WAN):** Automatically steers traffic across multiple links (**MPLS, broadband, 4G/5G**).  
  - **IPv6 adoption:** Vast address space for mobile apps, ATMs, and IoT.  
  - **Encrypted API gateways:** Secure checkpoints for **Open Banking and UPI**.  
  - **Zero-trust network segmentation:** *"Never trust automatically, verify every request"* — isolating teller LANs, ATM VLANs, and guest Wi-Fi.  
  - **Wireless endpoints (`PPB-1846`):** Printers, smart thermostats, and PCs can connect wirelessly.

## 3. Depth per Step

| Step | Topic Cluster | Exam Weight | Teaching Depth |
| :---- | :---- | :---- | :---- |
| **Step 1** | LAN / MAN / WAN (`FC-5`) | 8 Qs · **62 hits** (`PPB-0855` = 30×) | **Slow + branch example** — scope contrast, CBS role, LAN pros vs cons |
| **Step 2** | Hub, Switch, Router, Bridge, Repeater, NIC, Modem, Gateway (`FC-6`) | 19 Qs · **80 hits** (`PPB-0841` = 29×) | **Very slow + side-by-side table** — Layer 1/2/3, duplex, MAC vs IP, HSM trap |
| **Step 3** | Topologies: Star, Bus, Ring, Tree, Mesh (`FC-7`) | 17 Qs · **99 hits** (`PPB-0864` = 25×) | **Very slow + diagram drill** — Star bank default, Bus eavesdropping, Ring unidirectional, Mesh redundancy |
| **Step 4** | OSI 7 & TCP/IP 4 Layers (`FC-8`) | 2 Qs · 5 hits | **Crisp memory hook + 1 table** — Layers 1–4 mapping, TCP vs UDP, `BPP` distractor |
| **Step 5** | Guided/Unguided Media & Switching (`FC-9`) | 6 Qs · 10 hits | **Medium + cable props** — Cat 5e **100 m** rule, fibre EMI immunity, Packet vs Circuit |
| **Step 6** | SFMS, IPv6, SD-WAN (`FC-102`–`FC-104`) | 1 Q · 1 hit (`PPB-1846`) | **1 crisp line per fact** — SFMS **14 Dec 2001**, IPv6 mandate, SD-WAN / zero-trust cards |

## 4. Confusions (5 Look-Alikes with 1-Line Separation Tests)

2. **Hub vs Switch vs Router:** **Hub** shouts to *every* port (Layer 1, half-duplex); **Switch** delivers to one *MAC* port in the same LAN (Layer 2, full-duplex); **Router** sends *IP* packets *between different networks* (Layer 3, full-duplex).  
3. **Star vs Bus vs Ring vs Mesh:** **Star** = central switch (bank default); **Bus** = one shared backbone (least fault-tolerant, eavesdropping risk); **Ring** = one-way closed loop with token passing; **Mesh** = redundant links everywhere (highest fault tolerance & cost).  
4. **TCP vs UDP:** **TCP** shakes hands and guarantees ordered delivery (bank ledger entries); **UDP** fires fast without delivery guarantee (live streams).  
5. **LAN vs WAN:** **LAN** stays inside *one branch/building* on private cables; **WAN** crosses *cities/countries* via telecom providers (MPLS, leased line, VSAT, VPN).  
6. **Cat 5e 100 m Limit vs Fibre:** **Cat 5e copper** stops reliably at **100 metres** per segment and suffers electrical noise; **optical fibre** carries light far beyond 100 m and is immune to EMI.

## 5. Mind Map (≤ 4 words per leaf)

- **C02: Networks & Topologies**  
  - **Scale (`FC-5`)**  
    - LAN: one branch  
    - MAN: one city  
    - WAN: links DC/DR  
    - CBS over WAN  
  - **Devices (`FC-6`)**  
    - NIC: MAC card  
    - Repeater: boosts L1  
    - Hub: L1 broadcast  
    - Switch: L2 MAC  
    - Router: L3 IP  
    - Bridge: L2 segment  
    - Gateway: protocol bridge  
    - HSM: NOT network device  
  - **Topologies (`FC-7`)**  
    - Star: central switch  
    - Bus: shared backbone  
    - Ring: one-way token  
    - Tree: bus + stars  
    - Mesh: max redundancy  
  - **Layers (`FC-8`)**  
    - OSI: 7 layers  
    - TCP/IP: 4 layers  
    - TCP: reliable  
    - UDP: fast, best-effort  
  - **Media (`FC-9`)**  
    - Cat5e: 100 m max  
    - Fibre: light, no EMI  
    - Coaxial: legacy copper  
    - Wireless: Wi-Fi, VSAT  
    - Packet vs circuit  
  - **Modern (`FC-102`–`104`)**  
    - SFMS: 14 Dec 2001  
    - IPv6: digital mandate  
    - SD-WAN: multi-link  
    - Zero-trust: verify all

## 6. Sums & Numeric / Formula Checks

JAIIB PPB C02 has no interest sums, **but** tests **three numeric rules**:

1. **Full Mesh Cabling Formula:** `Links = n(n − 1) ÷ 2`.  
   - Example: **5** routers in full mesh → `5 × 4 ÷ 2 =` **10 links**. **10** PCs in full mesh → `10 × 9 ÷ 2 =` **45 cables** (vs only **10** in a Star topology).  
2. **Cat 5e / Cat 6 Copper Segment Limit (`PPB-0849`, `PPB-2239`):** **100 metres** max per segment without a repeater/switch.  
3. **IPv4 vs IPv6 & SFMS Date:** **IPv4 = 32 bits**, **IPv6 = 128 bits**; **SFMS launched 14 December 2001**.

## 7. Case Study + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh Bank, Town & People)*

**Godavari Grameena Bank — Nizamabad Branch:** Branch Manager **Ramesh** is upgrading the 12-terminal floor. Currently, all counters sit on a single shared coaxial cable. On Monday, IT officer **Kavitha** finds that a loose connector near Counter 9 knocked *all 12 counters* offline simultaneously. She proposes running each counter's own **Cat 5e** cable to a central Layer 2 box inside a wall rack, linked to a Layer 3 box connecting via **MPLS + 4G backup** to the Hyderabad Data Centre. Head Cashier **Subbu** asks whether the old **Hub** can be reused instead of buying a **Switch**, and whether the 135-metre corridor run to the record room can use a single Cat 5e cable.

1. Which topology is the branch using now, and which is Kavitha proposing?  
   *Answer:* Currently **Bus topology**; proposing **Star topology**.  
2. Should Ramesh reuse the old Hub? Give the OSI layer and forwarding reason.  
   *Answer:* **No.** A **Hub** (Layer 1) broadcasts to all ports in half-duplex; a **Switch** (Layer 2) forwards by MAC address only to the intended port in full-duplex.  
3. Which device connects the branch LAN to the Hyderabad DC over MPLS, and at which OSI layer?  
   *Answer:* A **Router**, operating at **OSI Layer 3 (Network layer)** using IP addresses.  
4. Will a single Cat 5e cable work for the 135-metre run? Give two practical fixes.  
   *Answer:* **No** (Cat 5e max = **100 m**). Fixes: place a **repeater/switch** within 100 m, or lay **optical fibre**.  
5. Which emerging technology automatically switches traffic between MPLS and 4G backup?  
   *Answer:* **SD-WAN (Software-Defined WAN)**.

### 5 Standalone Past-Exam Style Questions

1. Which statement about a **single-ring Ring Topology** is **INCORRECT**? (a) Closed loop (b) Token passing (c) Data travels simultaneously in both directions (d) Single node break disrupts ring → **Answer: (c)** (unidirectional only).  
2. Which is **NOT** a network connectivity device? (a) Switch (b) Hub (c) Gateway (d) HSM → **Answer: (d) HSM**.  
3. Which is **NOT** a TCP/IP Internet protocol? (a) TCP (b) SMTP (c) HTTP (d) BPP → **Answer: (d) BPP**.  
4. When was **SFMS** launched? → **Answer: 14 December 2001**.  
5. In a **full Mesh topology** connecting **6** critical servers, how many point-to-point links are needed? → **Answer: 15** (`6 × 5 ÷ 2`).

## 8. Homework *(Sets up C03: Data Communication, India's Networks, SWIFT — `C4.1`, `C4.2`, `C4.5`)*

> **Question for Keerthana (and you):**  
> Now that Thimmaiah's Counter 2 is plugged back into Hosapete's switch and router, his domestic transfer uses **SFMS** to reach another bank in India. Tomorrow, a Hosapete granite exporter walks in to wire **$50,000** to a buyer in **Italy**. **Which global messaging network carries that cross-border instruction, and what national closed banking network sits inside India connecting banks before they cross the border?** *(Answered in C03's opening story!)*

## Machine-Checked Coverage Block (C02)

```
lesson,step,fids,qids
C02,1,FC-5,PPB-0852 PPB-0855 PPB-0865 PPB-0870 PPB-2231 PPB-2233 PPB-2234 PPB-2246
C02,2,FC-6,PPB-0841 PPB-0844 PPB-0845 PPB-0851 PPB-0857 PPB-0858 PPB-0859 PPB-0860 PPB-0861 PPB-0862 PPB-0863 PPB-0866 PPB-2235 PPB-2240 PPB-2242 PPB-2247 PPB-2250 PPB-2251 PPB-2252
C02,3,FC-7,PPB-0842 PPB-0843 PPB-0846 PPB-0847 PPB-0850 PPB-0853 PPB-0856 PPB-0864 PPB-0867 PPB-0868 PPB-0869 PPB-2232 PPB-2236 PPB-2237 PPB-2243 PPB-2244 PPB-2249
C02,4,FC-8,PPB-0854 PPB-2248
C02,5,FC-9,PPB-0848 PPB-0849 PPB-2238 PPB-2239 PPB-2241 PPB-2245
C02,6,FC-102 FC-103 FC-104,PPB-1846
```

---

# Class C03 — Data Communication, India's Networks, and SWIFT

**Syllabus covered:** `C4.1 C4.2 C4.5`

## 1. Goal & Opening

**Goal:** Trace how a bank instruction travels—from the cable or dish at a branch, across India's closed banking network, all the way to a foreign bank via SWIFT—without confusing the message pipe with the money.

**Opening (Hosapete Branch, Tuesday, 10:15 AM — answering C02's homework):**  
Outside Kadamba Bank's Hosapete branch, monsoon rain rattles the roof of the rural extension counter 12 km away. Inside, **Keerthana** sees two urgent tickets hit her desk at once. First, the extension counter clerk calls saying the rooftop satellite dish link keeps blinking during the downpour, holding up morning entries. Second, a Hosapete granite exporter walks in with an invoice to wire USD to Milan, Italy, *today*—and asks whether the dollars actually "travel inside the cable." Veteran clerk **Thimmaiah** smiles and points to the conduit behind Branch Manager **Gowri**'s cabin: *"Before the money moves, a coded message crosses three pipes—our branch link, India's private bank network, and the global messaging highway. Let's trace all three."*

## 2. Teaching Steps (6 Connected Steps)

### Step 1 — How Data Travels: Simplex, Half-Duplex, and Full-Duplex (`C4.1` | `FC-95`)

- **Simplex** — like an **FM radio broadcast**: strictly one-way; you cannot talk back.  
- **Half-Duplex** — like a **walkie-talkie**: both sides can talk and listen, *only one at a time* ("Over!"). Old hubs worked this way, causing collisions.  
- **Full-Duplex** — like a **mobile phone call**: both sides speak and hear *simultaneously* on separate paths. Modern switched Ethernet and banking WAN links use full-duplex, eliminating collisions.  
- **1-line link to Step 2:** *Once we know which way traffic flows, how do computers pack many counters' digital pulses onto one telecom line?*

### Step 2 — Signals, Modems, Multiplexing & Key Devices (`C4.1` | `FC-96`)

- **Modem (Modulator–Demodulator):** Two-way translator converting digital PC pulses (`0`/`1`) into analog carrier waves and back.  
- **Multiplexing:** Combines multiple signals onto one shared channel:  
  - **FDM (Frequency Division):** Separate frequency lanes (like radio stations).  
  - **TDM (Time Division):** Repeating tiny time slices (taking turns on one microphone).  
  - **WDM (Wavelength Division):** Multiple colours of light down one optical fibre strand.  
- **Four networking devices:** **Router** (forwards packets between *different* networks), **Firewall** (security guard filtering unauthorised traffic), **Repeater** (boosts weak signals over distance), **Switch (Layer 2)** (reads MAC addresses, isolates collision domains).  
- **1-line link to Step 3:** *Next, what physical cable or wireless wave carries those signals—and which one laughs at electrical noise?*

### Step 3 — Cables, Wireless Waves, Microwave, MAC, Message Switch & WAP (`C4.1` | `N7-9`)

- **Guided (wired) media:**  
  - **Twisted Pair (UTP / STP):** Most common **LAN** cable inside branches. **UTP** is most vulnerable to **EMI** (from high-voltage lines/UPS); **STP** adds foil shielding.  
  - **Coaxial cable:** Copper core + metallic shield; higher transfer rate and better EMI shielding than standard twisted pair.  
  - **Optical Fibre:** Glass strands flashing light pulses (LED/laser) — **highest bandwidth**, **lowest error rate**, high security, **completely immune to EMI/RFI**.  
- **Unguided (wireless) media:**  
  - **Radio waves:** **Omnidirectional** waves for Wi-Fi, cellular, wireless links; reaches tough terrain without digging, but vulnerable to weather/interference and needs encryption (VPN/TLS).  
  - **Microwave:** High-frequency **modulated radio waves** beamed **line-of-sight** rooftop-to-rooftop, amplified by repeater towers or relayed via satellites.  
- **Three compact concepts:**  
  - **MAC (Media Access Control):** Permanent Layer 2 hardware address used by switches. *(In cryptography/payments, MAC can also mean Message Authentication Code.)*  
  - **Message Switch:** *Stores and forwards* complete data messages to multiple terminals over a single shared channel.  
  - **WAP (Wireless Application Protocol):** Early standard letting mobile phones access internet/mobile banking (secured by **WTLS**).  
- **1-line link to Step 4:** *Now leave the branch room—which WAN link carries Hosapete's data to Head Office, and why did the rural dish blink in the rain?*

### Step 4 — Branch-to-HQ WAN Links & Mesh Topology (`C4.1` | `FC-97`)

- **Dedicated Leased Line:** Fixed point-to-point private bandwidth reserved solely for the bank.  
- **MPLS (Multi-Protocol Label Switching):** Routes traffic using short path labels with Quality-of-Service (QoS) between **Layer 2 and Layer 3 (Layer 2.5)** — primary WAN backbone for Indian bank branches.  
- **VSAT (Very Small Aperture Terminal):** Rooftop satellite dish linking remote rural branches lacking fibre; heavy rain weakens the signal ("rain fade").  
- **VPN (Virtual Private Network):** Encrypted tunnel over public internet networks.  
- **Mesh Topology:** Every node connects directly to every other node, giving redundant paths and high fault tolerance.  
- **1-line link to Step 5:** *Once branch traffic reaches Head Office, which closed Indian highway connects Kadamba Bank safely to RBI and every other bank?*

### Step 5 — India's Financial Networks: INFINET, IDRBT, IFTAS, BANKNET & NICNET (`C4.2` | `FC-98`–`FC-101`, `N7-10`)

1. **BANKNET (1991):** Early RBI interbank messaging network in a **mesh topology** connecting major hubs; superseded by INFINET.  
2. **NICNET (National Informatics Centre Network):** Connects **Central, State, and district government offices** — NOT banks.  
3. **INFINET (Indian Financial Network, June 1999):** India's secure, membership-only **Closed User Group (CUG)** private network exclusively for RBI, member banks, and financial institutions. Established at **IDRBT, Masab Tank, Hyderabad**; started on **INSAT-3B VSAT**, upgraded to **terrestrial leased lines and MPLS**.  
4. **IDRBT → IFTAS handover:** **Feb 2015** — IDRBT hived off INFINET, SFMS, RTGS, NEFT, and IBCC to subsidiary **IFTAS (Indian Financial Technology and Allied Services)**. **2019** — IFTAS transferred to **RBI** as a **wholly owned subsidiary** under the **Companies Act, 2013**. Today, **IFTAS operates INFINET**.  
- **1-line link to Step 6:** *INFINET stops at India's border—so how does the granite exporter's USD instruction reach Milan?*

### Step 6 — SWIFT: Messaging-Not-Settlement, BIC Anatomy & ISO 20022 (`C4.5` | `FC-109`–`FC-113`)

- **What SWIFT is (and is NOT):** **Society for Worldwide Interbank Financial Telecommunication** — **member-owned, non-profit cooperative** under Belgian law, HQ in **La Hulpe / Brussels, Belgium**, running **24×7×365**.  
  - Sends **only authenticated, standardised financial messages** — does **NOT hold funds, settle accounts, or assume financial liability**. Actual USD settlement occurs across **Nostro / Vostro correspondent bank accounts**. *(India's domestic counterpart = **SFMS**.)*  
- **BIC (Business Identifier Code) — 8 or 11 characters:** `4` (Bank) + `2` (Country) + `2` (Location) + optional `3` (Branch; `XXX` = Head Office).  
- **Classic MT categories:** `MT1xx` (Customer payments), `MT2xx` (Bank-to-bank transfers), `MT7xx` (LCs & guarantees), `MT9xx` (Cash management/statements).  
- **ISO 20022 (MX) as at 31 Dec 2026:**  
  - SWIFT **MT/MX coexistence ended 22 November 2025**; cross-border payments migrated to **ISO 20022 MX**.  
  - **CBPR+ message families:** **`pain`** (payment initiation), **`pacs`** (clearing & settlement), **`camt`** (cash management).  
  - **Updated rule (Exam Trap for May 2027):** Following the postponement of SR2026 (announced 27 Aug 2026), Swift's December 2026 CBPR+ Roadmap updates removal of unstructured postal addresses to a future Standards release, with the textual rule applying from **SR 2027** (NOT retired on 14 Nov 2026).

## 3. Depth per Step

| Step | Topic | Exam Signal | Teaching Depth |
| :---- | :---- | :---- | :---- |
| **1** | Simplex / Half / Full-Duplex (`FC-95`) | **Often** (`PPB-0946`: 6×) | **Slow + example:** walkie-talkie vs phone; switched Ethernet eliminates collisions |
| **2** | Modem, Multiplexing & Devices (`FC-96`) | **Often** (Modem 8× combined) | **Slow + diagram:** analog↔digital, FDM/TDM/WDM, Router/Firewall/Repeater/Switch |
| **3** | Media, EMI, Microwave, Radio, Msg Switch, MAC, WAP (`N7-9`) | **Very often** (EMI/Fibre 11×, Microwave 8×, Radio 6×) | **Slow on Fibre/EMI, Microwave, Radio**; 1-line cards on Coax & WAP/WTLS |
| **4** | WAN Links (Leased, MPLS, VSAT, VPN) & Mesh (`FC-97`) | **Moderate** (Mesh 3×) | **Clear comparison:** MPLS Layer 2.5; VSAT rain fade; Mesh redundancy |
| **5** | INFINET, IDRBT, IFTAS, BANKNET, NICNET (`FC-98`–`101`, `N7-10`) | **Very often** (INFINET 16×) | **Slow + timeline:** 1991 → Jun 1999 (IDRBT Hyd) → Feb 2015 (IFTAS) → 2019 (RBI) |
| **6** | SWIFT, BIC, Nostro/Vostro, MT & ISO 20022 (`FC-109`–`113`) | **Heaviest** (45+ mentions) | **Slow + alert box:** Belgium HQ, 24×7, messaging-only, 8/11 BIC, Nov 2025 MX, Dec 2026 SR2026 update |

## 4. Confusions (5 Look-Alikes & 1-Line Separation Tests)

1. **Half-Duplex vs Full-Duplex:** One at a time (walkie-talkie) = **Half-Duplex**; simultaneous two-way (phone call) = **Full-Duplex**.  
2. **INFINET vs BANKNET vs NICNET:** Government offices = **NICNET**; retired 1991 RBI mesh = **BANKNET**; active CUG MPLS bank network = **INFINET**.  
3. **IDRBT vs IFTAS:** Born at **IDRBT** (Masab Tank, Hyderabad, 1999); **operated today** by **IFTAS** (hived off Feb 2015, wholly owned RBI subsidiary since 2019).  
4. **SWIFT Messaging vs Nostro/Vostro Settlement:** SWIFT sends the coded instruction only; **Nostro/Vostro** correspondent accounts settle the funds.  
5. **Classic MT vs ISO 20022 MX & SR2026:** Coexistence ended **22 Nov 2025** (`pain`/`pacs`/`camt`); unstructured postal addresses were **not** retired on 14 Nov 2026 — postponed to a future release (textual rule from **SR 2027**).

## 5. Mind Map (≤ 4 words per leaf)

- **C03: Data Comms & SWIFT**  
  - **Duplex Modes**  
    - Simplex: one-way broadcast  
    - Half-duplex: walkie-talkie turns  
    - Full-duplex: simultaneous two-way  
  - **Signals & Devices**  
    - Modem: digital ↔ analog  
    - Multiplexing: FDM, TDM, WDM  
    - Router: between networks  
    - Firewall: blocks bad traffic  
    - Repeater: boosts weak signal  
    - Message switch: store-and-forward  
  - **Media & Wireless**  
    - UTP/STP: LAN, EMI-prone  
    - Coaxial: faster copper  
    - Optical fibre: EMI-immune light  
    - Radio waves: omnidirectional  
    - Microwave: line-of-sight beam  
    - MAC: Layer 2 address  
    - WAP: mobile web protocol  
  - **WAN & Topology**  
    - Leased line: fixed lane  
    - MPLS: Layer 2.5 labels  
    - VSAT: remote satellite dish  
    - VPN: encrypted public tunnel  
    - Mesh: redundant direct paths  
  - **India's Networks**  
    - BANKNET: 1991 mesh, retired  
    - NICNET: government offices  
    - INFINET: 1999 CUG MPLS  
    - IDRBT: Masab Tank Hyderabad  
    - IFTAS: RBI subsidiary operator  
  - **SWIFT & ISO 20022**  
    - HQ: Belgium, 24×7 cooperative  
    - Role: messaging, not settlement  
    - Settlement: Nostro/Vostro accounts  
    - BIC: 8 or 11 chars  
    - MT: 1xx, 2xx, 7xx, 9xx  
    - MX: pain, pacs, camt  
    - SR2026: postponed to 2027

## 6. Sums / Structure Check

**Why no calculator sum applies:** Class `C03` has zero numerical calculations. Instead, master **BIC character-slot counting** (example: `SBININBBXXX`):

- Positions `1–4` (`SBIN`): **4 chars** — Bank code  
- Positions `5–6` (`IN`): **2 chars** — Country code (ISO 2-letter)  
- Positions `7–8` (`BB`): **2 chars** — Location code  
- Positions `9–11` (`XXX`, optional): **3 chars** — Branch code (`XXX` = Head Office)  
- **Total:** **8** (base BIC) or **11** (full branch BIC).

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh bank, town, and people)*

At the **Vellore** branch of **Palar Bank**, Manager **Raghavan** and clerk **Deepa** face two upgrades: (i) copper cables running beside a noisy generator/UPS drop packets, so their vendor recommends glass cable carrying light pulses; (ii) Palar Bank joins India's closed private banking network operated by an RBI subsidiary and sends an ISO 20022 export wire to Frankfurt via a Belgium-based cooperative using an 11-character code ending in `XXX`.

1. Why is replacing the trunk near the UPS room with optical fibre effective? → Optical fibre carries light pulses, making it **immune to EMI**, with high speed and low error rate.  
2. Which communication mode lets modern switched Ethernet PCs send and receive simultaneously without collisions? → **Full-Duplex**.  
3. Name the CUG network Palar Bank joins and where its hub was originally set up. → **INFINET**; originally at **IDRBT, Masab Tank, Hyderabad** (operated today by **IFTAS**).  
4. What do the first 8 characters and trailing `XXX` of the 11-char BIC denote? → **4-char bank + 2-char country + 2-char location**; `XXX` = **Head Office**.  
5. Did the Belgium-based cooperative itself transfer euros out of Palar Bank's account? → **No** — **SWIFT** sends messages only; settlement occurs across **Nostro/Vostro correspondent accounts**.

### 5 Standalone Past-Exam Style Questions

1. Which multiplexing splits one optical fibre into different wavelengths of light? → **WDM (Wavelength Division Multiplexing)**.  
2. What is the primary function of a **message switch**? → **Stores and forwards** complete data messages to multiple terminals over a single shared channel.  
3. Which topology connects every node directly to every other node (and which 1991 RBI network used it)? → **Mesh topology** (**BANKNET**).  
4. Which statement is TRUE about SWIFT ISO 20022 CBPR+ as at 31 Dec 2026? → **MT/MX coexistence ended 22 Nov 2025**, and removal of unstructured postal addresses was postponed to a future release (textual rule from **SR 2027**).  
5. Which protocol enabled early mobile phones to access internet/mobile banking wirelessly? → **WAP (Wireless Application Protocol)** (secured by WTLS).

## 8. Homework *(Sets up C04: ATMs and Other Channels — `C3.1 C3.2`)*

> **Question for Keerthana (and you):**  
> At 6 PM, a customer withdraws ₹5,000 from **another bank's ATM** outside Kadamba Bank's Hosapete gate. **Neither INFINET alone nor SWIFT is dedicated to linking every bank's ATM—which Indian switch links ATMs for interoperability, who operates it, and how many free transactions does that customer get each month?** *(Answered in C04's opening story!)*

## Machine-Checked Coverage Block (C03)

```
lesson,step,fids,qids
C03,1,FC-95,PPB-0946
C03,2,FC-96,PPB-0950 PPB-1838 PPB-1841 PPB-2270
C03,3,N7-9,PPB-0937 PPB-0938 PPB-0939 PPB-0940 PPB-0941 PPB-0942 PPB-0944 PPB-0947 PPB-0949 PPB-0951 PPB-0953 PPB-1839 PPB-1840 PPB-1842 PPB-1843 PPB-2269 PPB-2271 PPB-2272 PPB-2273
C03,4,FC-97,PPB-1837
C03,5,FC-98 FC-99 FC-100 FC-101 N7-10,PPB-0954 PPB-0955 PPB-0957 PPB-0958 PPB-1845 PPB-2274
C03,6,FC-109 FC-110 FC-111 FC-112 FC-113,PPB-0966 PPB-0967 PPB-0968 PPB-0969 PPB-0970 PPB-0971 PPB-1848 PPB-1849 PPB-1850 PPB-1851
C03,MOVE,,PPB-0956 PPB-1844
```

*`MOVE` notes:* `PPB-0956` (NFS operated by NPCI) belongs primarily in C04; `PPB-1844` (Internet protocols TCP/SMTP/HTTP vs BPP) belongs in C02.
# JAIIB PPB — Teaching Plan: Classes C04 to C05 & End Notes (Part 2 of 2)

**Paper:** JAIIB — Principles & Practices of Banking (PPB) · **Module C:** Banking Technology  
**Target Exam:** May 2027 (rules as at 31 Dec 2026)  
**Audience:** Beginner bank officer with no commerce or IT background  
**Paper Story:** *Keerthana's first year in a branch* — Kadamba Bank, Hosapete branch: **Keerthana** (23, new botany-grad officer), **Thimmaiah** (30 years at the counter, dry humour), **Gowri** (calm branch manager).

---

# Class C04 — ATMs and Other Channels

**Syllabus covered:** `C3.1 C3.2`

## 1. Goal & Opening

**Goal:** Master how banks deliver services outside the branch counter — from ADCs, DBUs, and ATM models to free limits, ₹23 fees, cash-out penalties, BNAs/CRMs, Cash at PoS, and Debit Card MDR caps.

**Opening (Hosapete branch, 9:40 AM — answering C03's homework):**  
Keerthana walks into Kadamba Bank's Hosapete branch to find a small crowd outside the on-site ATM near the bus stand. The machine ran out of cash overnight. Branch Manager **Gowri** sighs because the cash-out log is ticking past 9 hours this month. Inside the lobby, a pensioner shows Keerthana his SMS alert asking why he was charged **₹23 plus GST** for an extra ATM withdrawal at another bank's machine last week, while a provision-store owner holds a bundle of mixed ₹100, ₹200, and ₹500 notes asking if he can drop them straight into the lobby deposit machine without standing in **Thimmaiah**'s cash-receipt queue. By the end of this class, you will be able to answer all three calmly — and spot every exam trap in `C3.1` and `C3.2`.

## 2. Steps (8 Connected Steps)

### Step 1 — Alternate Delivery Channels (ADCs), Digital Banking Channels, Telebanking & DBUs (`C3.1`)

- **Why banks need ADCs (`FC-58`):** Deliver banking services *outside* brick-and-mortar teller counters — ATMs, CDMs/Recyclers, PoS terminals, Internet Banking, Mobile Banking, UPI, IVR/Phone Banking, Kiosks, and Digital Banking Units (DBUs). *(Historical note: **Dr. C. Rangarajan Committee** recommended setting up ATMs in India — `PPB-1821`.)*  
- **Digital Banking Channels (`FC-55`):** Modes provided over websites, mobile phones, or other customer devices for financial and non-financial transactions. Remember **View-Only** vs **Transactional** access, explicit customer consent, and two-factor authentication (`PPB-1793`).  
- **Telebanking / IVR (`PPB-0888`):** Cheque stop-payment, self-account transfer, ATM PIN/Green PIN generation, interest certificates, and mobile/email update requests (after authentication).  
- **Digital Banking Units — DBUs (`FC-56`, `FC-57`):**  
  - Domestic scheduled commercial banks with past digital banking experience have **general permission** to open DBUs in **Tier 1 to Tier 6 centres without prior RBI approval** (`SAME`).  
  - Each DBU is treated as a **Banking Outlet** and must have **separate entry, exit, and boundary** from any existing Banking Outlet.  
- **1-line link to Step 2:** *Of all these outside-the-counter channels, the ATM is still the busiest—so who owns the machine standing outside the market, and what do the colour labels mean?*

### Step 2 — ATM Ownership Models, White Label Rules & Colour Labels (`C3.2`)

- **Location split (`FC-66`):** **On-site ATM** (within branch premises) vs **Off-site ATM** (outside branch premises: bus stand, market, station).  
- **Ownership & branding split (`FC-66`):**  
  - **Brown Label ATM (BLA):** Hardware and site lease owned/maintained by a **third-party service provider**; cash management, network connectivity, and **logo/branding** belong to a **sponsor bank**. Cuts bank capex/maintenance (`PPB-0907`, `PPB-0902`).  
  - **White Label ATM (WLA):** Set up, owned, and operated by an **RBI-authorised non-bank entity** under the **Payment and Settlement Systems (PSS) Act, 2007**, carrying **NO bank's logo**. Interoperable across all banks (`PPB-0895`, `PPB-0899`, `PPB-0903`, `PPB-1819`). Cannot accept deposits or charge customers directly.  
- **RBI (White Label ATM Operators) Directions, 2026 (27 Nov 2026):**  
  - **Minimum net worth (`N15-5`):** **₹100 crore** at all times (as per last audited balance sheet).  
  - **Deployment ratio (`N15-6`):** Region-wise minimum ratio of **1 : 2 : 3** across **metro/urban : semi-urban : rural** regions (reviewed half-yearly), replacing old 2012 Scheme A/B/C schedules (`PPB-1814`).  
- **ATM Colour Labels (`N7-3`):** **White** (non-bank, no logo), **Brown** (3rd-party hardware, sponsor bank logo), **Yellow** (**E-commerce**, `PPB-0896`), **Green** (**Agriculture**), **Orange** (**Shares**), **Pink** (**Women**).  
- **1-line link to Step 3:** *Whether the box is White or Brown, how does it talk to your bank's database and what services can it safely perform?*

### Step 3 — ATM Types (Online/Offline/Networked/Micro), NFS, Security & Services (`C3.2`)

- **Connectivity types (`PPB-1800`, `PPB-1804`, `PPB-1813`, `PPB-1801`):**  
  - **Online ATM:** Connected to central CBS database in real time.  
  - **Offline ATM:** Not connected in real time; dispenses only up to a **preset floor limit**.  
  - **Networked ATM:** Linked across banks via shared switches ("Anywhere Anytime Banking").  
  - **Micro ATM:** Handheld biometric/card device run by Business Correspondents (BCs) in rural/remote areas.  
- **Communication network & NFS (`PPB-0893`, `PPB-0909`):**  
  - **National Financial Switch (NFS):** India's national interoperable ATM network — launched by **IDRBT (2004)**, taken over by **NPCI (14 Dec 2009)**. Backbone = **INFINET** (IFTAS), using **TCP/IP over ISO 8583**.  
  - **NFS Value-Added Services (`PPB-0904`, `PPB-1803`):** Interoperable Cash Deposit (ICD), **Aadhaar Number Seeding (ANS)**, Card-to-Card (C2C), Statement Request, Mobile Banking Registration, Cheque Book Request. *(Trap: PAN card registration & verification is NOT an NFS service.)*  
- **Security & PIN (`FC-64`, `PPB-1809`):** All ATMs must support **EMV Chip and PIN** (`FC-64`). **Green PIN** = paperless electronic PIN generation/reset.  
- **Can vs Cannot (`PPB-0900`, `PPB-0901`, `PPB-1815`–`1817`):** Can do withdrawals, balance/statement, cheque book, utility/card bills, insurance, fund transfer, FD opening, UPI cardless cash, cash recycling. **Cannot:** **Sanction a fresh overdraft limit**.  
- **1-line link to Step 4:** *Now answer the pensioner in Hosapete's lobby—how many free ATM visits does he get, and why was he charged ₹23 plus GST?*

### Step 4 — Free ATM Transactions, ₹10,000 Limit, Failed Txns, ₹23 Fee & Interchange (`C3.2`)

- **Free monthly limits (savings accounts, financial + non-financial):**  
  - **Own-bank ATMs (`FC-59`):** **5 free transactions** per month.  
  - **Other-bank ATMs (`FC-60`):** **3 free** at metro centres and **5 free** at non-metro centres, **capped at 5 total** combined *(do NOT add 3 + 5 = 8)*. WLAs count under other-bank quota (`PPB-0912`).  
- **Per-transaction withdrawal limit (`FC-61`):** Cash withdrawal at **other-bank ATMs** is capped at **₹10,000 per transaction** (`SAME`).  
- **Failed transactions (`FC-62`):** Failures due to technical reasons (hardware/software/communication/cash-out) or invalid PIN/validations are **NOT counted** and carry **zero charge**.  
- **Excess transaction charge (`FC-63`):** Beyond free limit, max **₹23 per transaction plus applicable taxes** *(old: ₹21 + taxes; consolidated in RBI Cash Withdrawal through ATMs and PoS Directions, 2026)*.  
- **Interchange fee (`N15-7`, `PPB-1820`):** Effective **1 May 2025** (consolidated 2026), RBI deregulated fixed interchange to the ATM network — **NPCI revised it to ₹19 (financial) and ₹7 (non-financial)** *(old Aug 2021 rates: ₹17 / ₹6)*.  
- **Cardless ATM / ICCW (`PPB-1808`):** UPI dynamic QR + UPI PIN; same ₹10,000/txn other-bank cap; eliminates skimming/cloning.  
- **1-line link to Step 5:** *What if the ATM runs dry overnight like Kadamba Bank's bus-stand machine—what penalty does RBI impose?*

### Step 5 — ATM Cash-Out Penalty (₹10,000 >10 hrs/month) & 5-Day Reporting (`C3.2`)

- **Cash-out penalty (`N7-1`, `PPB-0894`):** Under **RBI Master Direction `RBI/DCM/2026-27/393`** (1 Apr 2026; updated 27 May 2026; *withdrawn: `RBI/2021-22/84`*), cash-out for **more than 10 hours in a month** attracts a flat penalty of **₹10,000 per ATM** *(not ₹5,000)*. Originally effective 1 Oct 2021. For WLAs, charged to the **cash-supplying (sponsor) bank**, which may recover from the WLA operator.  
- **Monthly reporting deadline (`N17-11`):** Submit system-generated cash-out statements to RBI's **Issue Department** within **5 days of the following month**.  
- **1-line link to Step 6:** *Now turn to the provision-store owner holding a thick bundle of mixed notes—what machine takes cash in instead of only paying it out?*

### Step 6 — Bulk Note Acceptor (BNA / CDM) vs Cash Recycler Machine (CRM) (`C3.2`)

- **BNA / CDM (`N7-2`, `PPB-1806`, `PPB-0898`, `PPB-1802`):** Accepts, validates, counts, and sorts **mixed currency notes** (typically up to **200 notes per transaction** — *trap: 300 notes*) for **instant account credit**. **Deposit only**. **No separate prior RBI permission** required to install.  
- **Cash Recycler Machine — CRM (`N7-2`, `PPB-0892`):** **Both accepts deposits AND dispenses cash** using recycled fit notes (rejecting soiled/counterfeit notes). Typical **cardless cash deposit cap:** **₹20,000/day**.  
- **RBI deployment subsidy (`PPB-0890`, `PPB-1797`):** Under CDES, **75% rural/semi-urban vs 50% urban/metro** *(exam trap flips the two)*.  
- **1-line link to Step 7:** *What if there is no ATM nearby at all—can a customer withdraw cash at a shopkeeper's PoS machine?*

### Step 7 — Cash at PoS Terminals (Unified Limits, 1% Cap & Exclusions) (`C3.2`)

- **Unified limit (`FC-65`, `PPB-1796`, `PPB-0897`):** Cash withdrawal at merchant PoS terminals is capped at **₹2,000 per transaction/day** and **₹10,000 per month** across **ALL Tier 1 to Tier 6 centres** (`SAME`; *old pre-May 2021 rule: ₹1,000 in Tier 1–2*).  
- **Customer charge (`FC-65`):** Maximum **1%** of transaction amount.  
- **Eligible vs barred instruments (`FC-65`, `PPB-1789`, `PPB-1790`):** Allowed: **Debit cards, full-KYC open-system PPIs, UPI** (even without a purchase). **NOT allowed:** **Credit cards** (`PPB-1789`).  
- **Cardless PoS acceptance (`PPB-1795`) & cross-links (`PPB-0889`, `PPB-0911`, `PPB-1794`):** Merchants accept cardless payments via **UPI QR / Bharat QR**. *(Preview for C05: contactless without PIN = ₹5,000/txn; failed PoS auto-reversal TAT = T+5 days, ₹100/day penalty.)*  
- **1-line link to Step 8:** *Finally, when a customer swipes a debit card at that shopkeeper's PoS terminal, how much fee (MDR) can the acquiring bank charge the merchant?*

### Step 8 — Debit Card MDR Caps (Nov 2026 Directions) & Zero-MDR RuPay/UPI (`C3.2`)

- **Governing rule (`N7-4`, `N7-22`):** The 2022 RBI Discussion Paper is not operative. Debit card MDR caps (originally `RBI/2017-18/105`) are consolidated into **RBI (Digital Payments – Card-based transaction) Directions, 2026** (27 Nov 2026) (`REPLACED`).  
- **MDR vs Interchange (`PPB-0910`):** **MDR** = Merchant Discount Rate charged by acquirer bank to merchant; **Interchange** = share of MDR paid by acquirer to issuer bank.  
- **Maximum Debit Card MDR caps:**  
  - **Small merchants (annual turnover ≤ ₹20 lakh — `N7-4`):** Physical PoS / online **0.40%** (max **₹200**/txn); QR-based **0.30%** (max **₹200**/txn).  
  - **Other merchants (turnover > ₹20 lakh — `N7-22`):** Physical PoS / online **0.90%** (max **₹1,000**/txn); QR-based **0.80%** (max **₹1,000**/txn).  
- **Zero-MDR mandate:** **RuPay Debit Cards and UPI** carry **0% MDR** under **Section 10A, PSS Act, 2007** (effective 1 Jan 2020).

## 3. Depth per Step

| Step | Topic | Exam frequency (sum of `times`) | Depth strategy |
| :---- | :---- | :---- | :---- |
| **1** | ADCs, Digital Banking, Telebanking & DBUs | 6× (`PPB-0888` = 3×) | **Medium** — 1 clean line per channel + DBU separate entry/exit rule |
| **2** | ATM Ownership, WLA Rules & Colour Labels | **72×** (`PPB-0912` = 26×, `PPB-0907` = 11×) | **Slow + example** — BLA vs WLA, ₹100 Cr net worth, 1:2:3 ratio, 6 colour labels |
| **3** | Online/Offline/Networked/Micro, NFS & Services | 29× (`PPB-0904` = 5×) | **Medium-slow** — Online vs Offline vs Networked; NFS VAS vs PAN trap |
| **4** | Free Limits, ₹10k Cap, Failed Txns, ₹23 Fee, Interchange | 13× (`PPB-0905` = 6×) | **Slow + Sum 1** — 5 own / 3 metro / 5 non-metro (cap 5), ₹23 vs ₹21, ₹19/₹7 |
| **5** | Cash-Out Penalty (₹10,000 >10 hrs) & 5-Day Report | 9× (`PPB-0894` = 9×) | **Slow + crisp card** — >10 hrs = ₹10,000/ATM + 5-day reporting |
| **6** | BNA/CDM vs CRM | 12× (`PPB-0892`/`1806` = 3×) | **Medium-slow** — 200 notes, deposit-only vs recycle, ₹20k cardless, 50%/75% subsidy |
| **7** | Cash at PoS (Limits, 1% Cap, No Credit Card) | 19× (`PPB-0911` = 7×) | **Slow + example** — ₹2,000/txn & ₹10,000/month across ALL tiers; no credit card |
| **8** | Debit Card MDR Caps (Nov 2026) & 0% RuPay/UPI | 3× (`PPB-0910` = 3×) | **Medium + Sum 2** — small vs large slab + ₹200/₹1,000 caps + 0% RuPay/UPI |

## 4. Confusions (5 Look-Alikes & 1-Line Separation Tests)

1. **White Label ATM (WLA) vs Brown Label ATM (BLA):** No bank logo + non-bank owned (`₹100 Cr`, PSS Act) = **White**; sponsor bank's logo & cash + 3rd-party hardware/lease = **Brown**.  
2. **Other-bank free ATM txns (`3 + 5 = 8` trap vs cap of `5`):** Metro gives up to **3** free and non-metro up to **5** free, **capped at 5 total combined** — never add to 8.  
3. **Excess ATM fee (`₹23` vs old `₹21`) & interchange (`₹19/₹7` vs old `₹17/₹6`):** Max customer fee beyond free limit = **₹23 + taxes**; NPCI interchange = **₹19 financial / ₹7 non-financial**.  
4. **BNA/CDM vs CRM:** **BNA** is **deposit-only** (up to 200 mixed notes); **CRM** **both accepts deposits AND dispenses** recycled cash (cardless deposit ~₹20,000/day).  
5. **Cash at PoS (`₹2,000` all tiers vs old `₹1,000` Tier 1–2):** **₹2,000/txn & ₹10,000/month applies uniformly across all Tier 1–6 centres** (1% cap; no credit cards).

## 5. Mind Map (≤ 4 words per leaf)

- **C04: ATMs & Other Channels**  
  - **ADCs & DBUs**  
    - Outside teller counters  
    - Telebanking / IVR services  
    - DBUs: no RBI nod  
    - Separate entry/exit boundary  
  - **ATM Models & Colours**  
    - On-site vs Off-site  
    - Brown: sponsor bank logo  
    - White: non-bank, no logo  
    - WLA: ₹100 Cr, 1:2:3  
    - Yellow=e-comm, Green=agri  
    - Orange=shares, Pink=women  
  - **Networks & Security**  
    - Online / Offline / Networked  
    - NFS: IDRBT→NPCI (2009)  
    - INFINET, ISO 8583  
    - EMV Chip & PIN  
    - Green PIN (paperless)  
  - **Limits, Fees & Penalties**  
    - Own: 5 free/month  
    - Other: 3M / 5NM (cap 5)  
    - Other limit: ₹10,000/txn  
    - Failed txn: zero count/fee  
    - Excess fee: ₹23 + tax  
    - Cash-out >10h = ₹10,000  
    - Report: 5 days  
  - **BNA, CRM, PoS & MDR**  
    - BNA: deposit, 200 notes  
    - CRM: deposit + dispense  
    - Subsidy: 50% U, 75% R/SU  
    - PoS cash: ₹2k / ₹10k  
    - PoS cap: 1%, no credit  
    - Small MDR: 0.40%/0.30%, ₹200  
    - Large MDR: 0.90%/0.80%, ₹1,000  
    - RuPay / UPI: 0% MDR

## 6. Sums (Basic 4-Function Calculator `+ − × ÷ % √`)

### Sum 1 — Monthly ATM Free-Transaction & Excess-Fee Count

**Problem:** In Nov 2026, a savings holder makes: **6** valid own-bank ATM txns; **2** valid other-bank metro txns; **4** valid other-bank non-metro txns; **2** failed other-bank txns (cash-out & invalid PIN). Find max ATM charges (excl. and incl. 18% GST).

- **Slow method:** Own-bank: `6 − 5 = 1` billable. Failed: `0` counted, `₹0`. Other-bank: `2 + 4 = 6` valid; free = `2` metro + `3` non-metro = `5` (combined cap) → `6 − 5 = 1` billable. Total billable = `1 + 1 = 2`. Base fee = `2 × 23 = ₹46.00`. GST 18% = `46 × 0.18 = ₹8.28`. Total = **₹54.28** *(vs old ₹21 base: ₹42.00)*.  
- **Fast method:** `6 − 5 = 1`; `2 + 4 − 5 = 1`; `2 × 23 = 46`; `46 × 1.18 =` **₹54.28**.

### Sum 2 — Small vs Large Merchant Debit Card MDR Caps (Nov 2026 Directions)

Compute max allowable MDR: (a) Small (≤₹20L) physical PoS ₹18,000; (b) Small physical PoS ₹60,000; (c) Small QR ₹15,000; (d) Large (>₹20L) physical PoS ₹45,000; (e) Large physical PoS ₹1,40,000; (f) Large QR ₹80,000; (g) Any merchant, RuPay debit/UPI ₹50,000.

- **Slow method:**  
  - (a) `18,000 × 0.40% = ₹72.00` (≤₹200) → **₹72.00**  
  - (b) `60,000 × 0.40% = ₹240.00` (>₹200) → **₹200.00**  
  - (c) `15,000 × 0.30% = ₹45.00` (≤₹200) → **₹45.00**  
  - (d) `45,000 × 0.90% = ₹405.00` (≤₹1,000) → **₹405.00**  
  - (e) `1,40,000 × 0.90% = ₹1,260.00` (>₹1,000) → **₹1,000.00**  
  - (f) `80,000 × 0.80% = ₹640.00` (≤₹1,000) → **₹640.00**  
  - (g) RuPay/UPI → **₹0.00**  
- **Fast check:** Cap crossover points: Small physical PoS = `200 ÷ 0.004 = ₹50,000`; Large physical PoS = `1,000 ÷ 0.009 = ₹1,11,111.11`. Anything above locks to ₹200 / ₹1,000.

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh bank, town & people)*

**Narmada Gramin Bank, Ratlam branch** — Officer **Ananya Deshmukh** reviews three issues on 30 Nov 2026: (i) on-site ATM was cash-out for **11 hrs 30 min** in Nov 2026; (ii) savings customer **Raghav Patel** tried to withdraw **₹12,000** in one shot at another bank's ATM and failed, then completed **2** other-bank metro + **4** other-bank non-metro txns; (iii) kirana owner **Meera Joshi** (turnover **₹16 lakh**) took a **₹55,000** non-RuPay debit card payment on physical PoS.

1. Flat cash-out penalty for Nov 2026? → **₹10,000** (>10 hrs/month under `RBI/DCM/2026-27/393`).  
2. Monthly reporting deadline to RBI's Issue Department? → **5 December 2026** (within 5 days of following month).  
3. Why was Raghav's ₹12,000 withdrawal declined? → Other-bank ATM withdrawal is capped at **₹10,000 per transaction**.  
4. Billable other-bank txns & max base fee (excl. GST)? → Combined cap **5 free** → **1 billable** → **₹23**.  
5. Max MDR on Meera's ₹55,000 physical PoS sale? → `55,000 × 0.40% = ₹220`, capped at **₹200**.

### 5 Standalone Past-Exam Style Questions

1. Which colour-label ATMs serve agriculture and shares? → **Green Label** (agriculture); **Orange Label** (shares).  
2. Minimum net worth and region-wise deployment ratio under RBI WLA Directions, 2026? → **₹100 crore**; **1 : 2 : 3** (metro/urban : semi-urban : rural).  
3. Which is NOT an NFS value-added service? (a) ICD (b) Aadhaar Seeding (c) Card-to-Card (d) PAN registration & verification → **(d)**.  
4. Which card is barred from Cash at PoS, and what is max customer fee? → **Credit card** barred; max **1%** fee (₹2,000/txn, ₹10,000/month across Tier 1–6).  
5. Max mixed notes in a BNA txn and RBI CDES subsidy ratio? → **200 mixed notes**; **50% urban** and **75% rural/semi-urban**.

## 8. Homework *(Sets up C05: Cards, E-Banking, Customer Liability, Turnaround Time — `C3.3`–`C3.6`)*

> **Question for Keerthana (and you):**  
> Before tomorrow's shift, a Hosapete customer calls after his **debit card was debited at an ATM without cash**, and another calls after an **unauthorised ₹45,000 online card debit 5 working days ago**. **How many days does the bank get to auto-reverse a failed ATM/PoS debit (and what daily penalty applies), and how much of that ₹45,000 does the customer lose?** *(Answered in C05's opening story!)*

## Machine-Checked Coverage Block (C04)

```
lesson,step,fids,qids
C04,1,FC-55 FC-56 FC-57 FC-58,PPB-0888 PPB-1791 PPB-1793 PPB-1821
C04,2,FC-66 N7-3 N15-5 N15-6,PPB-0891 PPB-0895 PPB-0896 PPB-0899 PPB-0902 PPB-0903 PPB-0907 PPB-0912 PPB-0914 PPB-1798 PPB-1799 PPB-1805 PPB-1810 PPB-1811 PPB-1812 PPB-1814 PPB-1819
C04,3,FC-64,PPB-0893 PPB-0900 PPB-0901 PPB-0904 PPB-0909 PPB-1800 PPB-1801 PPB-1803 PPB-1804 PPB-1809 PPB-1813 PPB-1815 PPB-1816 PPB-1817
C04,4,FC-59 FC-60 FC-61 FC-62 FC-63 N15-7,PPB-0905 PPB-0908 PPB-1808 PPB-1820
C04,5,N7-1 N17-11,PPB-0894
C04,6,N7-2,PPB-0890 PPB-0892 PPB-0898 PPB-1792 PPB-1797 PPB-1802 PPB-1806 PPB-1807 PPB-1818
C04,7,FC-65,PPB-0889 PPB-0897 PPB-0911 PPB-1789 PPB-1790 PPB-1794 PPB-1795 PPB-1796
C04,8,N7-4 N7-22,PPB-0910
```

---

# Class C05 — Cards, E-Banking, Customer Liability & Turnaround Time (TAT)

**Syllabus covered:** `C3.3 C3.4 C3.5 C3.6`  
*(Rules as at 31 Dec 2026, with 1 Jan 2027 amendment flags where notified)*

## 1. Goal & Opening

**Goal:** Distinguish every card, digital channel, and PPI limit; apply the exact customer-liability slab for unauthorised electronic debits; and compute ₹100/day TAT and ₹500/day card-closure penalties on a basic calculator.

**Opening (Kadamba Bank, Hosapete branch — answering C04's homework):**  
Tuesday morning at **Kadamba Bank, Hosapete branch**, two customers reach **Keerthana**'s counter at once. First, a regular account holder waves an SMS alert from five working days ago showing an unauthorised **₹45,000** debit on his EMV card—asking, *"Will I lose all ₹45,000?"* Right behind him, a college student asks why her brand-new debit card failed on an international website even though it worked at the local kirana PoS machine. Veteran clerk **Thimmaiah** glances over his spectacles while Branch Manager **Gowri** nods toward the circular binder: today's lesson turns three rules into everyday counter answers—**card controls**, **reporting clocks**, and **auto-reversal clocks**.

## 2. Steps (7 Connected Steps)

### Step 1 — Plastic Money Types & Card Standards (`C3.3`)

- **What counts as plastic money (`N7-7`):** Credit, debit, prepaid, smart, and charge cards. A **cheque** is a *paper* negotiable instrument, *not* plastic money.  
  - **Credit card vs Charge card:** Credit cards allow minimum-due revolving credit with interest. **Charge cards** require **full balance payment on the statement due date**—no revolving credit.  
  - **Smart card:** Embedded microprocessor (IC) chip governed by **ISO/IEC 7816**.  
  - **Cash Deposit Card:** Deposit-only card for CDMs/BNAs/CRMs—no withdrawal access.  
- **RuPay snapshot (`PPB-0926`, cross-ref C06):** Developed by NPCI; RuPay Contactless supports NCMC; zero MDR on RuPay Debit Cards under s. 10A PSS Act; PMJDY RuPay Debit Card carries ₹2 lakh accident cover.  
- **EMV Chip & PIN mandate (`FC-67`, `FC-68`):** All credit, debit, and PPI cards **must be EMV chip cards** (no magstripe-only cards). Ab-initio magstripe processing of an EMV card is barred—**any customer loss falls on the acquirer**.  
- **Card data security (`N7-6`):** Governed by **PCI-DSS** and **PCI-SSF**.  
- **Gift PPI (`N7-5`):** Can be gifted to a third person for goods/services (no cash-out), **non-reloadable**, max **₹10,000**.  
- **1-line link to Step 2:** *Once a customer holds an EMV card in hand, which channels are switched ON by default, and what happens if they want to close a credit card?*

### Step 2 — Contactless, Default Card Controls, Tokenisation & Issuer Rules (`C3.3`)

- **Contactless / NFC "Tap & Go" (`FC-69`, `PPB-1822`, `PPB-1828`):** Powered by **NFC**. AFA/PIN relaxed **up to ₹5,000 per transaction** for card-present contactless EMV payments *(old: ₹2,000)*. Does **not** apply to ATM or CNP transactions.  
- **Default card controls at issue/re-issue (`FC-70`):** Newly issued/re-issued cards come enabled **only for contact-based domestic ATM and PoS**. Online, international, and contactless stay **OFF** until the customer explicitly activates them via 24×7 controls.  
- **PoS cash withdrawal (`PPB-0916`, cross-ref C04):** Uniformly **₹2,000/txn** and **₹10,000/month** across all Tier 1–6 centres.  
- **Tokenisation (`FC-71`):** Replaces real card details with a unique alternate **token** via a TSP: **Card-on-File Token (CoFT)** (card + requestor + merchant) vs **Device Token** (card + requestor + identified device).  
- **Unsolicited cards & renewal (`FC-73`):** Issuers **cannot** dispatch unsolicited cards; before renewal, must give an option to decline.  
- **Credit card closure penalty (`FC-72`):** With zero dues, failure to close within **7 working days** attracts **₹500 per calendar day** payable to the cardholder.  
- **1-line link to Step 3:** *Cards are only half of digital banking—how do browser banking, mobile apps, and the April 2026 2FA rule protect online logins?*

### Step 3 — Digital Banking Channels, Consent & 2FA Security (`C3.4`)

- **Internet vs Mobile Banking (`FC-74`):** **Internet Banking** = web browser apps (*excludes* mobile apps); **Mobile Banking** = mobile apps, USSD, SMS.  
- **View-Only vs Transactional (`FC-75`):** **View-Only** = non-financial (balance/statements); **Transactional** = fund transfers/financial actions.  
- **Bank websites (`PPB-1832`, `PPB-1833`):** Information, financial education, CSR, selling products, account services—**not** bad-loan recovery.  
- **Explicit consent (`FC-76`):** Documented explicit customer consent required to register/de-register digital banking + SMS/email alert notice.  
- **Two-Factor Authentication — Dynamic Factor (`FC-77`):** Domestic digital payments require **two factors**, with **at least one dynamically created or proven** factor for non-card-present txns (**effective 1 April 2026**). SMS OTP is no longer the only permitted second factor (biometrics, passkeys, device tokens allowed).  
- **Browser security (`FC-78`):** Internet banking sites must offer a **virtual keyboard** and automatic **inactivity timeout**.  
- **1-line link to Step 4:** *Alongside bank accounts, millions of customers use mobile wallets—what are the exact caps on Small vs Full-KYC PPIs?*

### Step 4 — Prepaid Payment Instruments (PPIs): Small vs Full-KYC (`C3.4`)

- **Small (minimum-detail) PPIs (`N7-8`, `N7-23`, `N17-12`):** Issued by **both banks and non-banks** (reloadable). Loading cap: **₹10,000/month** and **₹1,20,000/FY**; max outstanding balance **₹10,000** at any time. Must convert to **Full-KYC PPI within 24 months**, else **no further credit** allowed.  
- **Full-KYC PPIs:** Reloadable, max outstanding balance **₹2,00,000** *(old: ₹1,00,000)*.  
- **Gift PPI:** Max **₹10,000**, non-reloadable, no cash-out.  
- **1-line link to Step 5:** *Now answer the anxious customer at Keerthana's counter—when an unauthorised electronic debit hits an account, who pays?*

### Step 5 — Customer Liability: Unauthorised Electronic Banking Transactions (`C3.5`, `CHECK`)

*(Rules active as on **31 December 2026**)*

- **Bank fault (`FC-79`):** Contributory fraud/negligence/deficiency on bank's part → **Zero customer liability**, whether reported or not.  
- **Customer negligence (`FC-81`):** Sharing PIN/OTP/credentials → **Customer bears 100% until reporting**; **bank bears all loss after reporting**.  
- **Third-party breach (`FC-80`, `FC-82`):** Clock = **working days of home branch**, excluding date of receiving bank communication:  
  - **0–3 working days:** **Zero liability**.  
  - **4–7 working days (Limited liability):** Lower of **txn value** OR: **₹5,000** (BSBD) · **₹10,000** (Other SB, PPIs, MSME/small CA/CC/OD ≤₹25L, credit cards ≤₹5L) · **₹25,000** (Other CA/CC/OD, credit cards >₹5L).  
  - **Beyond 7 working days:** Determined by **bank's Board-approved policy** (NOT a fixed ₹25,000 cap).  
- **Exam Watch — 1 Jan 2027 (`RBI/2026-27/167`):** Third Amendment Directions 2026 shift to a **5-calendar-day** window and introduce once-in-a-lifetime small-value fraud compensation (**85% of net loss or ₹25,000**, whichever lower, for gross loss ≤₹50,000).  
- **1-line link to Step 6:** *Once the customer reports the fraud, how fast must the bank put the money back and close the case?*

### Step 6 — Shadow Reversal & Complaint Resolution Timelines (`C3.5`, `CHECK`)

- **Shadow reversal (`FC-83`):** Within **10 working days** of notification, credit the unauthorised amount **without waiting for insurance settlement**, value-dated to txn date.  
- **Final resolution (`FC-84`):** Resolve and establish liability within **90 days** of receipt, else pay prescribed compensation.  
- **Exam Watch — 1 Jan 2027 (`RBI/2026-27/167`):** Credit card shadow reversal → **5 calendar days** (Para 76R); max resolution → **45 calendar days (domestic) / 60 calendar days (cross-border)** (Para 76Q).  
- **1-line link to Step 7:** *What if there is no fraud—just a genuine failed ATM, PoS, or UPI transaction where the account was debited?*

### Step 7 — RBI Harmonisation of TAT & ₹100/Day Compensation (`C3.6`)

- **Suo moto rule (`FC-85`):** Credit compensation **automatically**—do not wait for a complaint.  
- **Calendar-day clock (`FC-86`):** **'T'** = transaction date in **calendar days**. **₹100/day** penalty beyond TAT:

| Transaction Type | Auto-Reversal TAT | Responsible Entity / Trap | FID |
| :---- | :---- | :---- | :---- |
| **ATM / Micro-ATM** (cash not dispensed) | **T + 5 calendar days** | Pro-active reversal; ₹100/day after | `FC-87` |
| **PoS / Cash at PoS / CNP (e-commerce)** | **T + 5 calendar days** | ₹100/day after | `FC-89` |
| **UPI — Merchant payment** | **T + 5 calendar days** | Trap: Merchant is **T+5**, P2P is **T+1** | `FC-91` |
| **AePS (incl. Aadhaar Pay)** | **T + 5 calendar days** | **Acquirer** initiates Credit Adjustment | `FC-92` |
| **Card-to-Card transfer** | **T + 1 calendar day** | Trap: **T+1**, not T+5 | `FC-88` |
| **IMPS** | **T + 1 calendar day** | Beneficiary not credited | `FC-90` |
| **UPI — P2P fund transfer** | **T + 1 calendar day** | ₹100/day after | `FC-91` |
| **APBS / NACH** (uncredited) | **T + 1 calendar day** | **Beneficiary bank** reverses | `FC-93` |
| **On-Us PPI card/wallet** | **T + 1 calendar day** | Off-Us follows underlying rail's TAT | `FC-94` |

## 3. Depth per Step

| Step | Exam Weight | Teaching Depth |
| :---- | :---- | :---- |
| **Step 1** Plastic Money & Card Standards | Very High (48 hits across 13 Qs; RuPay 9×, Smart 8×) | **Slow + contrast examples** (Charge vs Credit, ISO 7816, Cheque exclusion); 1 line PCI-DSS & Gift PPI |
| **Step 2** Contactless, Controls, Tokenisation & Closure | High (7 hits; PoS cash 4×) | **Slow on default controls + ₹500/day sum**; 1 line each for ₹5k NFC, Tokenisation, unsolicited cards |
| **Step 3** Digital Channels & 2FA | Medium (7 hits) | **Moderate** — side-by-side table + **1 slow line on Apr 1, 2026 dynamic 2FA** |
| **Step 4** Small vs Full-KYC PPIs | Very High (15 hits; Small PPI trap 6×) | **Slow + drill** on ₹10k/mo, ₹1.2L/FY, ₹10k balance, 24-month KYC, banks+non-banks |
| **Step 5** Unauthorised Txn Liability | Very High (9 hits; BSBD ₹5k asked 8×) | **Slow + table + sum** on 0–3 / 4–7 / >7 wd and ₹5k/₹10k/₹25k + 1 Jan 2027 alert |
| **Step 6** Shadow Reversal & Resolution | Low (0 standalone Qs) | **1 clear line each** (10 wd; 90 days) + 1 Jan 2027 alert |
| **Step 7** TAT & ₹100/Day Compensation | Medium-Low (2 hits) | **Memory card**: group **T+5** vs **T+1** + worked sum |

## 4. Confusions (5 Look-Alikes & 1-Line Separation Tests)

1. **Credit Card vs Charge Card:** Credit card allows minimum due + revolving interest; **Charge card mandates full payment on due date**.  
2. **Contactless ₹5,000 vs Old ₹2,000:** NFC Tap & Go without AFA is **₹5,000/txn** (card-present only; never ATM/CNP).  
3. **Small PPI (₹10k/₹1.2L) vs Full-KYC PPI (₹2L):** Small = **₹10k/mo, ₹1.2L/FY, ₹10k balance** (24-month upgrade); Full-KYC = **₹2,00,000 balance**.  
4. **Liability 0–3 vs 4–7 vs >7 working days (3rd-party breach):** **0–3** = Zero; **4–7** = capped (₹5k/₹10k/₹25k); **>7** = **Board-approved policy**.  
5. **T+5 vs T+1 TAT:** Physical/merchant/cash rails (ATM, PoS/CNP, UPI Merchant, AePS) = **T+5**; direct transfers (IMPS, UPI P2P, Card-to-Card, APBS/NACH, On-Us PPI) = **T+1** — all **suo moto**, **₹100/day**.

## 5. Mind Map (≤ 4 words per leaf)

- **C05: Cards & E-Banking**  
  - **Plastic Money**  
    - Cheque is NOT plastic  
    - Charge: full bill due  
    - Credit: revolving minimum due  
    - Smart: ISO 7816 chip  
    - Cash Deposit: deposit only  
    - EMV mandatory; no magstripe  
    - PCI-DSS protects card data  
  - **Card Controls & Rules**  
    - NFC contactless: ₹5,000 AFA  
    - Default: domestic contact only  
    - PoS cash: ₹2k/₹10k uniform  
    - Token: CoFT or Device  
    - No unsolicited cards  
    - Closure: 7 working days  
    - Delay: ₹500/calendar day  
  - **Digital Channels & PPIs**  
    - Internet: browser only  
    - Mobile: app, USSD, SMS  
    - View-Only vs Transactional  
    - 2FA dynamic (Apr 2026)  
    - Virtual keyboard & timeout  
    - Gift PPI: ₹10k non-reload  
    - Small: ₹10k/mo, ₹1.2L/FY  
    - Full-KYC: ₹2L balance  
  - **Unauthorised Txn Liability**  
    - Bank fault: Zero always  
    - Customer fault: till report  
    - 3rd-party 0–3 wd: Zero  
    - 4–7 wd: ₹5k/₹10k/₹25k cap  
>     - 7 wd: Board policy  
    - Shadow credit: 10 wd  
    - Resolution: 90 days max  
  - **Failed Txn TAT**  
    - Suo moto, no claim  
    - T = calendar date  
    - ₹100/day late penalty  
    - T+5: ATM, PoS, AePS  
    - T+5: UPI Merchant  
    - T+1: IMPS, UPI P2P  
    - T+1: C2C, NACH, On-Us

## 6. Sums (Basic 4-Function Calculator `+ − × ÷ % √`)

### Sum (a) — Unauthorised Liability (Third-Party Breach, Working Day 5)

Four accounts hit on working day 5: (1) BSBD ₹3,800; (2) Regular SB ₹42,000; (3) CA (>₹25L) ₹42,000; (4) Credit Card (₹6L limit) ₹42,000.

- **Slow method:** BSBD = `min(3800, 5000) = ₹3,800` (bank ₹0); SB = `min(42000, 10000) = ₹10,000` (bank ₹32,000); CA = `min(42000, 25000) = ₹25,000` (bank ₹17,000); CC = `min(42000, 25000) = ₹25,000` (bank ₹17,000). Total customer = **₹63,800**; Total bank = **₹66,000**.  
- **Fast check:** `3800 + 42000 × 3 = 129800`; `129800 − 63800 =` **₹66,000** bank loss.

### Sum (b) — Failed Txn TAT & ₹100/Day Suo Moto Compensation

All fail on **T = 5 Nov 2026**: ATM reversed **16 Nov** (TAT 10 Nov → 6 days = ₹600); PoS reversed **14 Nov** (TAT 10 Nov → 4 days = ₹400); UPI P2P reversed **11 Nov** (TAT 6 Nov → 5 days = ₹500).

- **Fast check:** `(6 + 4 + 5) × 100 =` **₹1,500** (credited suo moto).

### Sum (c) — Credit Card Closure Delay Penalty (₹500/Calendar Day)

Zero dues; closure requested **Mon 2 Nov 2026** (Mon–Fri working); closed **Thu 19 Nov 2026**.

- **Slow method:** 7 working days excluding 2 Nov = **Wed 11 Nov 2026**. Delay = `19 − 11 = 8 calendar days` × `₹500 =` **₹4,000**.  
- **Fast check:** `19 − 11 = 8` → `8 × 500 =` **₹4,000**.

## 7. Case + 5 Past-Exam Style Questions

### 5-Mark Case Study *(Fresh bank, town & people)*

**Sahyadri Gramin Bank, Kundapura** — **Raghuram Shetty** holds a Regular SB account and a Small PPI (22 months old). On **Mon 12 Oct 2026**, he receives an SMS for an unauthorised **₹28,000** third-party SB debit. Manager **Meenakshi Rao** and AM **Pranav Kulkarni** also see a failed **₹3,000 UPI merchant payment** from **1 Oct 2026** reversed on **10 Oct 2026**.

1. Liability if reported on **Thu 15 Oct** (3rd working day)? → **Zero**.  
2. Max liability if reported on **6th working day**? → **₹10,000** (lower of ₹28,000 and ₹10,000 SB cap).  
3. Shadow reversal deadline? → **10 working days** without waiting for insurance, value-dated to 12 Oct 2026.  
4. Suo moto compensation on failed ₹3,000 UPI merchant txn (1 Oct → 10 Oct)? → TAT = T+5 (6 Oct); delay = `10 − 6 = 4 days` × ₹100 = **₹400**.  
5. What happens to Raghuram's Small PPI if not upgraded within 2 more months (24 months)? → **No further credits** allowed until converted to Full-KYC PPI.

### 5 Standalone Past-Exam Style Questions

1. Who bears loss when an EMV Chip & PIN card is processed ab-initio via magstripe? → **The acquirer**.  
2. Difference between CoFT and Device Token? → **CoFT** binds card + requestor + **merchant**; **Device Token** binds card + requestor + **identified device**.  
3. What changes for domestic non-card-present 2FA from 1 April 2026? → At least **one factor must be dynamically created/proven** (biometrics, passkeys, tokens allowed alongside OTP).  
4. Can issuers send unsolicited credit cards or auto-renew without notice? → **No** unsolicited cards; must offer **option to decline** before renewal.  
5. Who initiates T+5 Credit Adjustment for AePS, and who reverses uncredited NACH/APBS within T+1? → **Acquirer** (AePS); **Beneficiary bank** (APBS/NACH).

## 8. Homework *(Sets up C06: Payment Systems — NEFT, RTGS, IMPS, UPI, NACH, CTS, AePS, BBPS)*

> **Question for Keerthana (and you):**  
> A Hosapete merchant asks: *"When a customer pays me ₹80,000 by NEFT, ₹2.5 lakh by RTGS, ₹40,000 by IMPS, or ₹15,000 by UPI—which rail settles instantly 24×7, which has a minimum amount, and why did my failed UPI merchant payment get T+5 while a friend's UPI P2P got T+1?"* Write down 1-line answers for **minimum amount** and **settlement speed** of NEFT, RTGS, IMPS, and UPI. *(Answered in C06's opening story!)*

## Machine-Checked Coverage Block (C05)

```
lesson,step,fids,qids
C05,1,N7-7 N7-6 FC-67 FC-68 N7-5,PPB-0915 PPB-0917 PPB-0918 PPB-0919 PPB-0920 PPB-0921 PPB-0922 PPB-0923 PPB-0925 PPB-0926 PPB-0927 PPB-1825 PPB-1826
C05,2,FC-69 FC-70 FC-71 FC-72 FC-73,PPB-0916 PPB-1822 PPB-1823 PPB-1828
C05,3,FC-74 FC-75 FC-76 FC-77 FC-78,PPB-0934 PPB-0935 PPB-1832 PPB-1833
C05,4,N7-8 N7-23 N17-12,PPB-0930 PPB-0931 PPB-0932 PPB-0933 PPB-1824 PPB-1834
C05,CHECK,FC-79 FC-80 FC-81 FC-82 FC-83 FC-84,PPB-0936 PPB-1835
C05,7,FC-85 FC-86 FC-87 FC-88 FC-89 FC-90 FC-91 FC-92 FC-93 FC-94,PPB-1836
```

*`CHECK` note:* Steps 5 & 6 (`FC-79`–`FC-84`, `PPB-0936`, `PPB-1835`) are flagged `CHECK` for the **1 January 2027** Third Amendment Directions (`RBI/2026-27/167`) vs the 31 Dec 2026 baseline.

---

# End Notes (C01–C05)

1. **Classes needing a later topic:**  
     
   - **C05** references **C06** payment-system rails (*RuPay/NPCI in `PPB-0926`, IMPS/UPI/AePS/APBS/NACH in `FC-90`–`FC-93` & `PPB-1824`*) before C06 teaches them in full; introduce each in 1 line during C05 and defer full mechanics to C06.  
   - **C03** has two misplaced past questions (`PPB-0956` on NFS → C04; `PPB-1844` on Internet protocols → C02), and **C05** Steps 5–6 need a quick exam-cycle check on the **1 Jan 2027** customer-liability amendment (`RBI/2026-27/167`).

   

2. **Classes too full or too thin:**  
     
   - **C01** (**45 facts / 26 Qs**) is fact-heavy (keep Steps 5–8 crisp on 1-line cards), while **C02** (**8 facts / 53 Qs**) and **C04** (**21 facts / 58 Qs**) are very question-heavy (spend time on Hub/Switch/Router, topologies, WLA/BLA, free limits, and PoS drills rather than extra theory).  
   - **C03** (**14 facts / 43 Qs**) is well-focused around media, INFINET, and SWIFT/ISO 20022, and **C05** (**34 facts / 30 Qs**) is the most balanced—budget extra board time for PPI limits, liability slabs, and the T+5 vs T+1 table.