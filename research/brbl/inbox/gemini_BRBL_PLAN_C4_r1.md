# BRBL_PLAN_C4 r1 (Part 1 of 1 — Complete): Class Plans for C08 and C09

## Input Pack Verification

| File | Rows Seen | Last ID | Matches Prompt |
| :---- | ----: | :---- | :---- |
| `C08_facts.csv` | 38 | `C5.2f4` | Yes (38 rows, last `C5.2f4`) |
| `C08_questions.csv` | 52 | `C5.2-4` | Yes (52 rows, last `C5.2-4`) |
| `C09_facts.csv` | 34 | `C5.10f5` | Yes (34 rows, last `C5.10f5`) |
| `C09_questions.csv` | 13 | `C5.9-6` | Yes (13 rows, last `C5.9-6`) |

---

# C08 — The company that buys bad loans

## 1. Goal & Opening

- **Goal:** By the end of this class, you can identify every party in a bad-loan sale to an Asset Reconstruction Company (ARC), state the exact statutory definitions and capital/registration rules under SARFAESI Chapter II, and spot every exam trap on ARC sponsors, NOF, RBI approval, and licence cancellation appeals.
- **Opening (Module C Story — Raichur office of Kumaradhara Bank):** Savitri opens Shivappa's Krishna Rice Mills file on her desk. After the demand notice and possession steps in C05–C07, Kumaradhara Bank's head office has decided to sell the ₹4 crore NPA loan rather than run a mill recovery itself. Imran asks: *"If we sell Shivappa's loan, who can legally buy it, what are we called in the law, and who polices the buyer?"* Savitri answers the homework from C07—confirming that selling a bad loan to a specialist company is a separate statutory route under SARFAESI—and lays out the players one by one with the assignment folder open in front of them.

## 2. Steps & 3. Depth

- **Step 1: Who stands on each side of the sale — Originator, Obligor, and Financial Asset**

  - *Link:* Savitri puts Shivappa's loan folder on the table: before calling a buyer, Imran must know what the law calls the bank, the borrower, and the loan itself.
  - *Content:* Teach **Originator** (`s. 2(1)(r)`—owner of the financial asset sold to an ARC, here Kumaradhara Bank; flag the exam trap that `s. 2(1)(za)` was omitted by Act 44 of 2016), **Obligor** (`s. 2(1)(q)`—person liable to the originator, wider than borrower because it covers existing, future, conditional, or contingent obligations and non-borrower counterparties owing receivables; here Shivappa and any trade debtor whose receivables are assigned), and **Financial Asset** (`s. 2(1)(l)`—debt or receivables, including *unsecured* debt/receivables, mortgages/charges on immovable property, hypothecation/pledge of movable property, beneficial interests, financial assistance, and 2016 additions for hire/financial lease/conditional sale tangible assets and intangible rights).
  - *Depth:* **Asked often** (Originator 7 recalls across cycles; Financial Asset & Obligor multiple recalls) — teach slowly with Shivappa's loan file and a concrete contrast between secured enforcement (`s. 13`) and wider ARC acquisition (`s. 2(1)(l)`).


- **Step 2: Meet the buyer — Asset Reconstruction Company, its Sponsor, and the two regulators (RBI vs SEBI)**

  - *Link:* We know the seller (Originator) and the asset; now who is allowed to buy it, who backs them, and who regulates them?
  - *Content:* Teach **Asset Reconstruction** (`s. 2(1)(b)`—acquiring bank/FI rights in financial assistance for realisation) and **Asset Reconstruction Company (ARC)** (must be registered with RBI under `s. 3` to do asset reconstruction, securitisation, or both; note Act 44 of 2016 merged "securitisation company" and "reconstruction company" into unified "ARC"). Teach **Sponsor** (`s. 2(1)(zh)`—any person holding **not less than 10%** of paid-up *equity* capital of an ARC, must be a "fit and proper person" under RBI guidelines, `s. 3(3)(f)`). Teach the statutory regulator split: in SARFAESI, **"Board"** (`s. 2(1)(e)`) always means **SEBI**, while **"Reserve Bank"** (`s. 2(1)(x)`) means **RBI**.
  - *Depth:* **Asked often** (Sponsor recalled 9 times; ARC & Board tested across 2024–2025) — teach slowly with a clean 2-column card: `Board = SEBI` vs `Reserve Bank = RBI`, and highlight the 10% equity threshold.


- **Step 3: How the ARC pays the bank — Securitisation, Scheme, Qualified Buyers, and Security Receipts**

  - *Link:* The ARC has bought Shivappa's ₹4 crore loan on paper—where does it get the cash to pay Kumaradhara Bank?
  - *Content:* Walk through the funding chain in order (**memory hook: S-S-Q-S — Securitisation runs a Scheme to Qualified Buyers who get Security Receipts**): **Securitisation** (`s. 2(1)(z)`—acquiring financial assets from an originator by raising funds from qualified buyers via security receipts representing an *undivided interest*, or otherwise e.g. debentures/bonds), **Scheme** (`s. 2(1)(y)`—the invitation/vehicle for subscribing to SRs, kept in separate accounts/trust), **Qualified Buyer (QB)** (`s. 2(1)(u)`—Act 44 of 2016 replaced "QIB" with "QB", covering FIs, banks, insurers, SFCs, SIDCs, ARCs, mutual fund AMCs, FIIs, plus other bodies corporate notified by **SEBI ("Board")**, while **RBI** under `s. 7(1)` can specify non-institutional investors; individual/HNI retail investors are NOT QBs), and **Security Receipt (SR)** (`s. 2(1)(zg)`—receipt/security issued by ARC to a QB under a scheme evidencing undivided right/title/interest; also a "security" under SCRA `s. 2(h)(ic)`).
  - *Depth:* **Asked often** (Security Receipts 4 recalls, Securitisation 2 recalls, QIB/QB exclusion trap) — teach slowly with the 4-link funding chain diagram.


- **Step 4: The entry ticket — Net Owned Fund (₹300 cr / ₹1,000 cr), CAR 15%, skin-in-the-game, and Companies Act contrast**

  - *Link:* Imran asks: *"Can any group of investors with ₹2 crore start an ARC tomorrow?"* Savitri pulls out RBI's current capital sheet.
  - *Content:* Teach **today's law** first: minimum **Net Owned Fund (NOF) of ₹300 crore** by 31 March 2026 and ongoing (mark old figures strictly as traps: bare Act `s. 3(1)(b)` says ₹2 crore; old 2023 textbooks say ₹100 crore Oct 2022 / ₹200 crore Mar 2024; flag the wrong printed keys in `C5.1-8` and `C5.1-26`). Add the 10 March 2026 update: Owned Fund includes quarterly profits (after limited review/audit and dividend adjustment), while current-year losses must still be deducted in full. Teach **₹1,000 crore NOF** if an ARC acts as a Resolution Applicant under IBC 2016 (and cannot retain significant influence/control beyond 5 years after plan approval). Teach **CAR ≥ 15%**, **skin-in-the-game** (higher of 15% of transferors' SRs or 2.5% of total SRs), and asset realisation plan max 5 years (Board extendable to 8 years). Put a side-by-side comparison card for **Companies Act, 2013** (`s. 2(68)` Private/OPC, `s. 2(71)(b)` Public): **₹0** statutory minimum paid-up capital since 29 May 2015 (old pre-2015 traps: ₹1 lakh Private/OPC, ₹5 lakh Public) vs ARC's ₹300 crore NOF.
  - *Depth:* **Asked very often** (NOF/capital recalled 26+ times across 2024–2026) — teach slowly with a clean numerical table and worked skin-in-the-game sum.


- **Step 5: Applying to RBI for registration — Section 3 conditions and right to be heard**

  - *Link:* Having ₹300 crore is not enough; what does RBI check before stamping the Section 3 certificate?
  - *Content:* Application goes to **RBI** under **Section 3** (`s. 3(2)`). Before granting registration under `s. 3(3)`, RBI verifies: (a) no losses in any of the **3 preceding financial years** (not 5), (b) adequate arrangements for realisation of financial assets, (c) directors with adequate professional experience and no conviction for moral turpitude, (d) fit-and-proper sponsor (`s. 3(3)(f)`), and (e) compliance with RBI prudential norms. Note Act 44 of 2016 **omitted `s. 3(3)(d)`**, removing the old 50% cap on sponsor-nominee directors. Before rejecting an application (`s. 3(5)`), RBI **must** give a reasonable opportunity of being heard.
  - *Depth:* **Asked often** (authority = RBI and Section 3 recalled 12+ times, including no-option typed recall `C5.1-17`) — teach clearly with a 5-point checklist and highlight the 3-year loss-free check.


- **Step 6: Running an ARC — Prior RBI approval for major changes, plus new Compliance and Internal Audit functions**

  - *Link:* Once RBI grants the certificate, can the ARC freely change its CEO, shift its office, or merge?
  - *Content:* Under `s. 3(6)`, **prior RBI approval** (not post-facto intimation) is mandatory for three changes: (1) substantial change in management (**including appointment of any director, MD, or CEO**—added by Act 44 of 2016; Explanation defines substantial change as affecting sponsorship by share transfer, amalgamation, or transfer of business), (2) change of location of registered office, or (3) change of name. Add the upcoming governance rule (**issued 22 December 2026, in force 1 July 2027**): every ARC must set up an independent Compliance Function (headed by a Chief Compliance Officer) and an independent Internal Audit Function (headed by a Head of Internal Audit), both independent of the business side, with Board-approved policies.
  - *Depth:* **Asked once / new circular** (`C5.1-9` on `s. 3(6)`, plus upcoming 1 July 2027 governance rule) — teach with one crisp 3-item prior-approval list and one "Coming 1 July 2027" card.


- **Step 7: When RBI cancels the certificate — Grounds, 30-day appeal to Central Government (ARC & Bank side-by-side), and deemed-ARC duty**

  - *Link:* What if the ARC breaks RBI's rules after buying Shivappa's loan—can RBI pull the plug, and where can the ARC appeal?
  - *Content:* Under `s. 4(1)`, RBI may cancel registration if the ARC ceases business, ceases to hold QB investments, breaches registration conditions, fails `s. 3(3)(a)–(g)` conditions, or disobeys RBI directions/inspection/prior-approval rules (with an opportunity to comply under clauses (c), (d), or (e)(iv) unless delay is prejudicial). Under `s. 4(2)`, an ARC aggrieved by **cancellation** may appeal to the **Central Government within 30 days** from communication of the order (and must be heard before rejection). Note Act 30 of 2004 **removed appeal against initial rejection** of a registration application. Place **Banking Regulation Act, 1949 `s. 22(5)–(6)`** side by side: a banking company whose licence is cancelled by RBI also appeals to the **Central Government within 30 days** of communication (decision is final). Finally, under `s. 4(3)`, an ARC holding QB investments whose registration is rejected or cancelled continues to be **deemed an ARC** until it repays all investments with interest within the period directed by RBI.
  - *Depth:* **Asked very often** (30-day appeal to Central Government recalled 10+ times across 2023–2026) — teach slowly with a side-by-side "Cancellation Appeal" table (ARC vs Bank: both = Central Government, 30 days; NOT DRT/DRAT/SAT).

## 4. Confusions (5 Pairs)

1. **Originator vs Obligor:** Officers swap who sells and who owes. *One-line test:* **Originator** (`s. 2(1)(r)`) originates and sells the loan (the bank); **Obligor** (`s. 2(1)(q)`) is obliged to pay it (the borrower/debtor).
2. **"Board" in SARFAESI vs Bank/ARC Board or RBI Board:** Officers assume "Board" means Board of Directors. *One-line test:* In SARFAESI `s. 2(1)(e)`, **"Board" always means SEBI**; RBI is always called **"Reserve Bank"** (`s. 2(1)(x)`).
3. **ARC Minimum NOF (₹300 cr vs ₹100 cr / ₹200 cr / ₹2 cr / ₹1,000 cr):** Old books and bare Act text show outdated numbers. *One-line test:* **₹300 crore** is the live ongoing minimum NOF (by 31 Mar 2026); **₹1,000 crore** is only if the ARC acts as an IBC Resolution Applicant; ₹2 cr (bare Act), ₹100 cr, and ₹200 cr are outdated traps.
4. **Sponsor threshold (10% equity vs 26% / 51% / preference shares):** Officers guess company-law thresholds. *One-line test:* A Sponsor holds **not less than 10% of paid-up equity capital** (`s. 2(1)(zh)`)—not preference capital, not 26%, not 51%.
5. **Cancellation appeal forum & scope (Central Government 30 days vs DRAT/SAT; cancellation vs initial rejection):** Officers send appeals to DRAT or assume rejected applicants can appeal. *One-line test:* Appeal against **cancellation** goes to the **Central Government within 30 days** (both ARCs and banks); **initial rejection** of an ARC application has **no statutory appeal** (removed in 2004).

## 5. Mind Map

- **Centre:** `C08: ARC Basics & Registration`
  - **Parties & Asset**
    - `Originator: bank s.2(1)(r)`
    - `Obligor: debtor s.2(1)(q)`
    - `Asset: secured or unsecured`
    - `Sponsor: >=10% equity`
  - **Regulators**
    - `Reserve Bank = RBI`
    - `Board = SEBI`
    - `RBI: non-institutional QBs`
    - `SEBI: body-corporate QBs`
  - **Funding Chain**
    - `Securitisation: acquire & fund`
    - `Scheme: trust / separate a/c`
    - `QB: institutional, no retail`
    - `SR: undivided interest, SCRA`
  - **Capital & Norms**
    - `NOF: Rs 300 cr`
    - `IBC RA: Rs 1,000 cr`
    - `CAR: >=15%`
    - `Skin: max(15% tr, 2.5% tot)`
  - **Registration & Changes**
    - `RBI s.3 certificate`
    - `3 yrs no loss`
    - `Prior approval: mgmt/office/name`
    - `CCO & HoIA: Jul 2027`
  - **Cancellation & Appeal**
    - `RBI s.4 grounds`
    - `Central Govt: 30 days`
    - `No appeal on rejection`
    - `Deemed ARC till repaid`

## 6. Sums (Basic Calculator: + − × ÷ % √)

- **Sum 1 — ARC Skin-in-the-Game Minimum Investment:**
  - *Setup:* An ARC buys a bad loan pool and issues total Security Receipts (SRs) of **₹200 crore**. The transferor bank subscribes to **₹30 crore** of those SRs (the remaining ₹170 crore is taken by other Qualified Buyers). What is the minimum SR amount the ARC itself must hold as skin-in-the-game?
  - *Rule:* Higher of **15% of transferors' SRs** OR **2.5% of total SRs** (`C5.1f4`).
  - *Work 1 (Calculator keys):*
    - Transferors' SRs check: `30 × 15 % = 4.5` → **₹4.50 crore**
    - Total SRs check: `200 × 2.5 % = 5` → **₹5.00 crore**
    - Higher of ₹4.50 crore and ₹5.00 crore = **₹5.00 crore**.
  - *Work 2 (Second check via fractions):* `15 ÷ 100 × 30 = 4.5`; `2.5 ÷ 100 × 200 = 5.0`. Since `5.0 > 4.5`, minimum ARC holding = **₹5 crore**.
- **Sum 2 — Sponsor Minimum Equity Stake:**
  - *Setup:* An ARC has paid-up equity capital of **₹320 crore** and preference share capital of **₹80 crore** (total capital ₹400 crore). An investor holds ₹30 crore in equity shares and ₹20 crore in preference shares. Is the investor a "Sponsor"?
  - *Rule:* Not less than **10% of paid-up equity capital** (`C4.27f1`).
  - *Work 1:* `320 × 10 % = 32` → minimum equity needed is **₹32 crore**. Investor holds only ₹30 crore equity (preference shares do not count) → **Not a Sponsor**.
  - *Work 2:* `30 ÷ 320 × 100 = 9.375%`. Since `9.375% < 10%`, **Not a Sponsor** (even though total holding ₹50 cr ÷ ₹400 cr = 12.5%).

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case

**Vidarbha Commercial Bank** in **Nagpur** decides to offload an NPA portfolio of ₹120 crore (comprising ₹90 crore of secured factory loans and ₹30 crore of unsecured trade receivables) to **Trishul Asset Reconstruction Ltd**, an RBI-registered ARC with a current Net Owned Fund of ₹310 crore. **Kalyani Holdings Ltd** owns 12% of Trishul's paid-up equity capital. Trishul launches "Trishul Scheme IV" to raise funds from institutional investors and also plans to appoint **Suhas Kulkarni** as its new Managing Director next month, notifying RBI after he joins. Separately, a wealthy individual investor, **Rajeshwar Rao**, wants to buy ₹5 crore of Security Receipts directly under Scheme IV.

1. Can Trishul legally acquire the ₹30 crore of *unsecured* trade receivables as a "financial asset" under SARFAESI?
   - **Answer:** Yes. Under `s. 2(1)(l)`, "financial asset" expressly includes claims to both secured and unsecured debt or receivables (`C4.11f1`). (Only `s. 13` enforcement requires a security interest.)
2. What are Vidarbha Commercial Bank and Kalyani Holdings Ltd respectively called under SARFAESI?
   - **Answer:** Vidarbha Commercial Bank is the **Originator** (`s. 2(1)(r)`), and Kalyani Holdings Ltd is a **Sponsor** (`s. 2(1)(zh)`, holding ≥10% of paid-up equity capital).
3. Can Rajeshwar Rao subscribe to Security Receipts as a Qualified Buyer?
   - **Answer:** No. Individual investors (even HNIs) do not fall under the definition of Qualified Buyer under `s. 2(1)(u)` (`C4.18f1`, `C4.26f1`).
4. Is Trishul's plan to appoint Suhas Kulkarni as MD and inform RBI afterwards lawful?
   - **Answer:** No—this is a statutory violation. Under `s. 3(6)` (as amended by Act 44 of 2016), appointing any director, MD, or CEO requires **prior approval of RBI**, not post-facto intimation (`C5.1f6`).
5. If Trishul also wants to bid as a Resolution Applicant under IBC 2016, is its ₹310 crore NOF sufficient?
   - **Answer:** No. While ₹310 crore meets the ₹300 crore ongoing ARC NOF requirement, acting as an IBC Resolution Applicant requires at least **₹1,000 crore NOF** (`C5.1f3`).

### 5 Past-Exam Style Questions (Points Not Touched by Case)

1. Under the SARFAESI Act, 2002, the term **"Board"** refers to: (A) Board of Directors of the ARC (B) Central Board of RBI (C) Securities and Exchange Board of India (SEBI) (D) Insolvency and Bankruptcy Board of India.
   - **Answer:** **(C)** SEBI (`s. 2(1)(e)`, `C4.5f1`).
2. Which of the following statements about ARC registration and cancellation are correct? (1) RBI must verify no losses in the 3 preceding financial years before granting registration. (2) Before rejecting an application, RBI must give a reasonable opportunity of being heard. (3) An applicant whose initial registration application is rejected may appeal to the Central Government within 30 days. (4) An ARC whose registration is cancelled may appeal to the Central Government within 30 days of communication.
   - **Answer:** **1, 2, and 4 only.** Statement 3 is false because Act 30 of 2004 removed appeal against initial rejection (`C5.1f5`, `C5.1f7`, `C5.2f1`, `C5.2f3`).
3. What is the statutory minimum paid-up share capital for a Private Company and a Public Company under the Companies Act, 2013 today, compared to an ARC's ongoing NOF?
   - **Answer:** **₹0 (no statutory minimum)** for both Private and Public companies since 29 May 2015, versus **₹300 crore NOF** for an ARC (`C5.1f1`, `C5.1f11`).
4. Under the 22 December 2026 RBI guidelines (in force 1 July 2027), which two independent functions must every ARC establish with Board-approved policies?
   - **Answer:** An independent **Compliance Function** (headed by a Chief Compliance Officer) and an independent **Internal Audit Function** (headed by a Head of Internal Audit) (`C5.1f10`).
5. If RBI cancels the registration of an ARC that still holds Qualified Buyers' investments, what happens to its legal status?
   - **Answer:** It continues to be **deemed an ARC** until it repays all investments with interest within the period directed by RBI (`C5.2f4`).

## 8. Homework

- **Homework Question:** Suppose Kumaradhara Bank signs the transfer deed selling Shivappa's ₹4 crore loan to an ARC. Does the bank have to pay stamp duty on that transfer deed, and if the bank forgets to notify Shivappa about the sale, who gets the money if Shivappa walks into the Raichur branch and pays ₹10 lakh? *(Answered inside the opening story of C09.)*

## Machine-Checked Mapping Table (`C08`)

```
lesson,step,fids,qids
C08,1,C4.11f1 C4.11f2 C4.15f1 C4.15f2 C4.15f3 C4.16f1 C4.16f2,C4.11-1 C4.11-2 C4.15-1 C4.15-2 C4.15-3 C4.15-4 C4.15-5 C4.16-1
C08,2,C4.3f1 C4.3f2 C4.3f3 C4.5f1 C4.5f2 C4.27f1 C4.27f2,C4.3-1 C4.5-1 C4.27-1 C4.27-2 C4.27-3 C4.27-4 C4.27-5 C4.27-6
C08,3,C4.18f1 C4.18f2 C4.19f1 C4.19f2 C4.20f1 C4.20f2 C4.26f1 C4.26f2,C4.18-1 C4.20-1 C4.20-2 C4.26-1 C4.26-2 C4.26-3
C08,4,C5.1f1 C5.1f2 C5.1f3 C5.1f4 C5.1f11,C5.1-1 C5.1-2 C5.1-3 C5.1-8 C5.1-10 C5.1-14 C5.1-19 C5.1-20 C5.1-26
C08,5,C5.1f5 C5.1f7 C5.1f8,C5.1-4 C5.1-5 C5.1-11 C5.1-13 C5.1-15 C5.1-17 C5.1-18 C5.1-21 C5.1-22 C5.1-23 C5.1-24 C5.1-25
C08,6,C5.1f6 C5.1f9 C5.1f10,C5.1-6 C5.1-7 C5.1-9 C5.1-12 C5.1-16
C08,7,C5.2f1 C5.2f2 C5.2f3 C5.2f4 C5.2f5,C5.2-1 C5.2-2 C5.2-3 C5.2-4
```

---

# C09 — What a reconstruction company does with a bad loan

## 1. Goal & Opening

- **Goal:** By the end of this class, you can trace the entire post-acquisition lifecycle of a bad loan inside an ARC—from stamp-duty-free transfer, pending-suit consolidation, and optional borrower notice to Security Receipt governance, the seven reconstruction measures, mandatory arbitration, and RBI's inspection/removal powers.
- **Opening (Module C Story — Raichur office of Kumaradhara Bank):** Savitri holds up the signed assignment agreement transferring Shivappa's ₹4 crore Krishna Rice Mills loan to the ARC. She answers C08's homework right away: first, no stamp duty is payable on this transfer deed because it is for asset reconstruction/securitisation (`s. 8F` of the Indian Stamp Act, 1899); second, if the bank has not yet sent Shivappa a notice of sale and he deposits ₹10 lakh at the Raichur counter, Kumaradhara Bank cannot keep it—the bank holds that ₹10 lakh **in trust** for the ARC and must hand it over forthwith. Imran asks: *"Now that the ARC holds the file, what happens to our lawyer Fathima's pending tribunal case, and what can the ARC actually do to revive or recover Shivappa's mill?"*

## 2. Steps & 3. Depth

- **Step 1: Buying the bad loan cleanly — Transfer modes, stamp duty exemption (`s. 8F`), and automatic vesting of rights**

  - *Link:* Savitri opens the assignment deed: how does the ARC pay, why is there no stamp duty, and do we have to re-execute Shivappa's mortgage and powers of attorney?
  - *Content:* Under `s. 5(1)` (which overrides inconsistent agreements or other laws), an ARC acquires financial assets from any bank/FI either by issuing debentures/bonds/similar securities or by entering into a transfer agreement on agreed terms. Under **`s. 8F` of the Indian Stamp Act, 1899**, documents executed by a bank/FI in favour of an ARC for **asset reconstruction or securitisation** are **exempt from stamp duty** (proviso trap: exemption does *not* apply if acquired for any other purpose). Under `s. 5(2A)` (added by Act 44 of 2016), any right/title/interest over tangible or intangible assets securing unpaid purchase price vests automatically without a separate conveyance deed. Under `s. 5(3)`, all subsisting contracts, deeds, bonds, powers-of-attorney, approvals, consents, and no-objections remain in full force for or against the ARC.
  - *Depth:* **Asked often** (`C5.3-1`, `C5.3-2`, `C5.3-3` in Dec 2025) — teach slowly with Shivappa's loan deed and highlight the `s. 8F` stamp-duty exemption and its purpose proviso.


- **Step 2: Pending court cases don't die — Substitution (`s. 5(5)`) and DRAT consolidation (`s. 5A`)**

  - *Link:* Fathima walks in with the tribunal file: *"We already had a recovery case pending—does selling the loan kill it?"*
  - *Content:* Under `s. 5(5)` (inserted by Act 1 of 2013), pending suits and appeals do **not** abate on acquisition; **with the originator's consent**, the ARC may apply to the DRT/DRAT/court to substitute its name. Under `s. 5A(1)–(4)`, when an ARC acquires a financial asset involving secured debts of multiple banks/FIs with applications pending before **two or more DRTs**, it may apply to **any DRAT having jurisdiction** (not High Court or Supreme Court) to transfer all applications to **any one DRT**. The DRAT's transfer order binds all concerned DRTs, and the resulting recovery certificate is executed under `s. 19(23)` of the RDB Act, 1993.
  - *Depth:* **Never asked yet, in syllabus** (`C5.3f4`, `C5.3f7`, `C5.3f8`) — teach as one clear, tight scene with Fathima and a 2-line rule card ("Originator's consent for substitution; DRAT consolidates across DRTs").


- **Step 3: Telling Shivappa (or not) — Optional notice (`s. 6`), full discharge, and trust duty**

  - *Link:* The transfer is complete on paper; must Kumaradhara Bank notify Shivappa before the sale takes effect?
  - *Content:* Under `s. 6(1)`, the bank/FI **may** (discretionary, *not* mandatory) give notice of acquisition to the obligor, any other concerned person, and the concerned registering authority (including RoC). Once notice is given (`s. 6(2)`), the obligor **must pay the ARC**, and that payment gives full discharge (paying the old bank after notice does *not* discharge liability). If **no notice** is given (`s. 6(3)`), any money or property subsequently received by the bank/FI is **held in trust** for the ARC and must be handed over forthwith to the ARC or its authorised agent.
  - *Depth:* **Never asked yet, high trap value** (`C5.4f1–f3`) — teach as a crisp 2-branch decision card ("Notice given → pay ARC only; No notice → bank holds receipt in trust").


- **Step 4: Security Receipts in action — Investor categories, scheme ring-fencing, Registration Act exemption, and the 75% QB meeting rule**

  - *Link:* Now that the ARC owns Shivappa's loan, it issues Security Receipts to fund it—who can buy them, must they be registered, and what if the loan still doesn't recover?
  - *Content:* Under `s. 7(1)` (amended 2016), an ARC offers SRs to Qualified Buyers or other investor categories (including non-institutional investors) specified by **RBI in consultation with SEBI**. Under `s. 7(2)–(2A)`, the ARC must keep **separate and distinct accounts** for each scheme and each financial asset (no commingling); a scheme may be a trust governed by the Indian Trusts Act, 1882. Under `s. 8`, notwithstanding `s. 17(1)` of the **Registration Act, 1908**, issuing SRs (if only entitling the holder to an undivided interest under a registered instrument) and **any subsequent transfer of SRs** are **exempt from compulsory registration**. On non-realisation (`s. 7(3)–(4)`), QBs holding **at least 75% of the total value of SRs issued under THAT scheme** may call a meeting of all QBs, whose resolutions **bind the ARC**; the meeting follows **Board of Directors meeting procedure** (not company AGM procedure). Put the **75% vs 60%** comparison side by side (`75%` = QB meeting under `s. 7(3)` vs `60%` = joint-lender enforcement under `s. 13(9)`).
  - *Depth:* **Asked often** (SRs recalled 7 times across 2025–2026, especially "to whom issued" and 75% meeting rule) — teach slowly with the 75% vs 60% comparison table.


- **Step 5: The seven tools of asset reconstruction (`s. 9`) and other permitted roles (`s. 10`)**

  - *Link:* With the scheme funded, what can the ARC actually *do* with Shivappa's mill—and what other jobs is an ARC allowed to take on?
  - *Content:* Teach the **seven `s. 9(1)` measures** as a short story arc (**memory hook: M-S-R-E-S-P-C — Manage, Sell/Lease, Reschedule, Enforce, Settle, Possess, Convert**): (a) change/takeover of management, (b) sale/lease of borrower's business, (c) debt rescheduling, (d) enforcement of security interest, (e) settlement of dues, (f) taking possession of secured assets, and (g) **conversion of any portion of debt into shares** of a borrower company (added by Act 1 of 2013, retrospectively "deemed always to have been valid"). All are subject to binding **RBI policies and directions** (including fees and management rules, `s. 9(2)`). Under `s. 10(1)`, a registered ARC may also act as: (a) recovery **agent** for any bank/FI, (b) **manager** under `s. 13(4)(c)` (**proviso trap: NOT if doing so creates any pecuniary liability**), or (c) **receiver** appointed by any court or tribunal. Under `s. 10(2)`, any other business requires **prior RBI approval** (subsidiary excluded; existing non-permitted business at commencement had to cease within **1 year**).
  - *Depth:* **Asked once** (`C5.7-1` in Jun 2026) + `s. 10` syllabus rules — teach the 7 measures with the M-S-R-E-S-P-C hook and a 1-line trap callout on pecuniary liability.


- **Step 6: When bank, ARC, and buyers fight — Mandatory conciliation or arbitration (`s. 11`)**

  - *Link:* Suppose Kumaradhara Bank and the ARC later disagree over a ₹12 lakh recovery shortfall—can Savitri file a case in DRT or ask RBI to decide?
  - *Content:* Under **Section 11 of SARFAESI**, any dispute relating to securitisation, reconstruction, or non-payment of amounts due (including interest) **among bank/FI, ARC, and Qualified Buyers** **MUST** be settled by **conciliation or arbitration under the Arbitration and Conciliation Act, 1996**. Section 11 creates a **statutory deemed written arbitration agreement**—even if the assignment deed has no arbitration clause. Highlight the huge exam trap (and the wrong printed key in `C5.9-2`): `s. 11` disputes do **NOT** go to DRT, RBI, SEBI, or the Supreme Court directly; conversely, **borrower vs bank** disputes go to **DRT under `s. 17`**, NOT `s. 11` arbitration.
  - *Depth:* **Asked very often** (recalled 11 times across 2024–2025, 6 separate recall entries in Dec 2025 alone) — teach slowly with a side-by-side forum table (`Bank–ARC–QB dispute → s. 11 Arbitration (1996 Act)` vs `Borrower–Bank dispute → s. 17 DRT`).


- **Step 7: RBI's tight leash — Directions (`s. 12`), statements (`s. 12A`), and audit/inspection/director removal (`s. 12B`)**

  - *Link:* Finally, Imran asks: *"If an ARC misbehaves after buying loans, how does RBI police it day to day?"*
  - *Content:* Teach the three escalating RBI levers: (1) **`s. 12`** — RBI determines policy and issues binding directions on income recognition, accounting standards, provisioning, CAR, fund deployment, asset acquisition/valuation, aggregate acquisition value, management fees, and transfer of SRs (fees & SR transfer added in 2016); (2) **`s. 12A`** (added 2004) — RBI may at any time direct an ARC to furnish statements and information within a specified time; (3) **`s. 12B`** (added 2016) — RBI may carry out **audit and inspection**, **remove the Chairman or any director** (only after an opportunity of being heard), **appoint additional directors**, or appoint an **RBI officer as board observer**; every director, officer, or **employee** with custody/control must produce books, accounts, and documents within the stipulated time.
  - *Depth:* **In syllabus / tested inside composite ARC questions** (`C5.10f1–f5`) — teach as one clean 3-step escalation ladder (`12 Policy → 12A Info → 12B Audit & Removal`).

## 4. Confusions (5 Pairs)

1. **75% QB meeting (`s. 7(3)`) vs 60% joint-lender enforcement (`s. 13(9)`):** Officers mix up the two percentages. *One-line test:* **75%** of SRs in *that scheme* lets Qualified Buyers call a binding meeting on non-realisation; **60%** is for consortium banks enforcing security under `s. 13(9)`.
2. **Bank–ARC–QB dispute (`s. 11`) vs Borrower–Bank dispute (`s. 17`):** Officers send Bank–ARC disputes to DRT or RBI. *One-line test:* Disputes *among* Bank/FI, ARC, and QBs go to **mandatory conciliation/arbitration under the 1996 Act (`s. 11`)**; borrower challenges go to **DRT (`s. 17`)**.
3. **Stamp duty exemption (`s. 8F`) vs Registration Act exemption (`s. 8`):** Officers confuse which document gets which exemption. *One-line test:* **Transfer deed from bank to ARC** is exempt from **stamp duty (`s. 8F`, Indian Stamp Act)**; **Security Receipt issue/transfer** is exempt from **compulsory registration (`s. 8`, Registration Act `s. 17(1)`)**.
4. **`s. 6(1)` Notice to obligor (optional vs mandatory):** Officers think the assignment fails without notice. *One-line test:* Notice under `s. 6(1)` is **optional ("may")**—without notice, the sale still works, and the bank holds any later borrower payments **in trust** for the ARC.
5. **ARC acting as Manager (`s. 10(1)(b)`) — allowed vs barred:** Officers mark "ARC can act as manager" unconditionally true. *One-line test:* An ARC may act as agent, manager, or receiver, **except as manager if it creates any pecuniary liability**.

## 5. Mind Map

- **Centre:** `C09: Inside an ARC`
  - **Acquisition (s.5, 5A)**
    - `Debentures or agreement`
    - `s.8F: no stamp duty`
    - `Suits: substitute w/ consent`
    - `DRAT: consolidates DRTs`
  - **Notice (s.6)**
    - `Notice is optional`
    - `Notified: pay ARC only`
    - `No notice: bank trust`
  - **Security Receipts (s.7, 8)**
    - `QBs & RBI-notified`
    - `Separate scheme accounts`
    - `No Registration Act filing`
    - `>=75% scheme SRs bind`
  - **Measures & Roles (s.9, 10)**
    - `7 measures: M-S-R-E-S-P-C`
    - `Debt-to-shares: valid 2013`
    - `Agent / Manager / Receiver`
    - `No pecuniary liability`
  - **Disputes (s.11)**
    - `Bank / ARC / QB`
    - `Mandatory 1996 Arbitration`
    - `Deemed written agreement`
    - `Not DRT or RBI`
  - **RBI Powers (s.12, 12A, 12B)**
    - `s.12: binding directions`
    - `s.12A: call for info`
    - `s.12B: audit & remove`
    - `Hearing before removal`

## 6. Sums (Basic Calculator: + − × ÷ % √)

- **Sum — Checking the 75% Qualified Buyer Threshold for a Binding Meeting (`s. 7(3)`):**
  - *Setup:* An ARC runs two schemes: **Scheme A** has issued **₹80 crore** of Security Receipts, and **Scheme B** has issued **₹120 crore** of Security Receipts (total ₹200 crore across the ARC). On non-realisation in Scheme A, two Qualified Buyers holding **₹38 crore** and **₹24 crore** of Scheme A's SRs want to call a binding meeting of Scheme A's QBs. Can they call it?
  - *Rule:* At least **75% of the total value of SRs issued under THAT scheme** (`C5.5f4`—NOT 75% of all SRs of the ARC).
  - *Work 1 (Calculator keys):*
    - Threshold for Scheme A: `80 × 75 % = 60` → **₹60 crore** required.
    - Combined holding of the two QBs: `38 + 24 = 62` → **₹62 crore**.
    - Since `62 ≥ 60`, **Yes, they can call the binding meeting** (even though ₹62 cr is only 31% of the ARC's ₹200 cr total SRs).
  - *Work 2 (Second check via percentage):* `62 ÷ 80 × 100 = 77.5%`. Since `77.5% ≥ 75%`, **Yes, valid**.

## 7. Case (5-Mark) & 5 Past-Exam Style Questions

### 5-Mark Case

**Doaba Bank** in **Jalandhar** assigns a ₹50 crore NPA account of **Sutlej Agro Foods Pvt Ltd** (owned by **Harpreet Singh**) to **Shivalik Asset Reconstruction Ltd** for asset reconstruction. Doaba Bank chooses not to send a formal notice of assignment to Harpreet Singh immediately. Ten days later, Harpreet Singh deposits ₹4 crore towards the loan at Doaba Bank's Jalandhar branch. To fund the purchase, Shivalik ARC launches "Shivalik Trust-IX" and issues ₹50 crore of Security Receipts to **Orient Life Insurance** (₹30 crore) and **Apex Mutual Fund** (₹20 crore). Six months later, a dispute erupts between Doaba Bank and Shivalik ARC over an unpaid ₹1.5 crore adjustment claim, and Doaba Bank threatens to file a case before the DRT because the assignment deed contains no arbitration clause.

1. Must Doaba Bank pay stamp duty on the assignment deed transferring Sutlej Agro Foods' loan to Shivalik ARC?
   - **Answer:** No. Documents transferring financial assets from a bank/FI to an ARC for asset reconstruction or securitisation are exempt from stamp duty under **Section 8F of the Indian Stamp Act, 1899** (`C5.3f1`, `C5.3f3`).
2. Was Doaba Bank legally required to notify Harpreet Singh before the assignment took effect, and what must it do with the ₹4 crore he deposited?
   - **Answer:** Notice under `s. 6(1)` is **optional**, not mandatory. Because no notice was given, Doaba Bank holds the ₹4 crore **in trust** for Shivalik ARC and must hand it over forthwith (`C5.4f1`, `C5.4f3`).
3. Do Orient Life Insurance and Apex Mutual Fund need to register their Security Receipts (or a later sale of those SRs) under the Registration Act, 1908?
   - **Answer:** No. Under `s. 8` of SARFAESI, both issue and subsequent transfer of Security Receipts (representing an undivided interest under a registered instrument) are exempt from compulsory registration under `s. 17(1)` of the Registration Act, 1908 (`C5.6f1–f3`).
4. If the asset is not realised, can Orient Life Insurance alone (holding ₹30 crore of ₹50 crore SRs) call a binding QB meeting?
   - **Answer:** No. `30 ÷ 50 = 60%`, which falls short of the **75%** threshold (`₹37.5 crore`) required under `s. 7(3)` (`C5.5f1`, `C5.5f4`).
5. Can Doaba Bank take its ₹1.5 crore dispute with Shivalik ARC to the DRT because there is no arbitration clause in the deed?
   - **Answer:** No—this is a mistake. Under **Section 11 of SARFAESI**, disputes between a bank and an ARC must be settled by **mandatory conciliation or arbitration** under the Arbitration and Conciliation Act, 1996, and `s. 11` creates a **statutory deemed written arbitration agreement** (`C5.9f1–f3`).

### 5 Past-Exam Style Questions (Points Not Touched by Case)

1. When an ARC acquires secured debts of multiple banks with recovery applications pending before three different DRTs, which authority may order transfer of all applications to a single DRT?
   - **Answer:** Any **DRAT having jurisdiction** under `s. 5A(1)–(2)` (not High Court or Supreme Court) (`C5.3f7`).
2. To substitute its own name in a pending recovery suit before a DRT after acquiring a loan, whose consent must the ARC obtain under `s. 5(5)`?
   - **Answer:** The **originator's consent** (`C5.3f4`).
3. Which asset reconstruction measure was inserted into `s. 9(1)` by Act 1 of 2013 with retrospective validation ("deemed always to have been valid")?
   - **Answer:** **Conversion of any portion of debt into shares** of a borrower company (`C5.7f2`).
4. Under `s. 10(1)`, an ARC may act as recovery agent, manager, or receiver—when is an ARC **prohibited** from acting as a manager?
   - **Answer:** Whenever acting as a manager gives rise to **any pecuniary liability** (`C5.8f1`, `C5.8f2`).
5. Under `s. 12B`, before RBI passes an order removing an ARC's Chairman or director after an audit/inspection, what mandatory safeguard must RBI follow, and who inside the ARC must produce books during inspection?
   - **Answer:** RBI must give an **opportunity of being heard** before removal (`C5.10f4`), and **every director, officer, or employee** having custody or control of books/accounts/documents must produce them within the stipulated time (`C5.10f5`).

## 8. Homework

- **Homework Question:** Now that the ARC holds Shivappa's mortgage over Krishna Rice Mills, where is that security interest recorded centrally so another bank cannot lend against the same mill—and what happens if an ARC or bank fails to file it? *(Leads into C10: Central Registry / CERSAI and penalties.)*

## Machine-Checked Mapping Table (`C09`)

```
lesson,step,fids,qids
C09,1,C5.3f1 C5.3f2 C5.3f3 C5.3f5 C5.3f6,C5.3-1 C5.3-2 C5.3-3
C09,2,C5.3f4 C5.3f7 C5.3f8,
C09,3,C5.4f1 C5.4f2 C5.4f3,
C09,4,C5.5f1 C5.5f2 C5.5f3 C5.5f4 C5.5f5 C5.6f1 C5.6f2 C5.6f3,C5.5-1 C5.5-2 C5.5-3
C09,5,C5.7f1 C5.7f2 C5.7f3 C5.8f1 C5.8f2 C5.8f3 C5.8f4,C5.7-1
C09,6,C5.9f1 C5.9f2 C5.9f3,C5.9-1 C5.9-2 C5.9-3 C5.9-4 C5.9-5 C5.9-6
C09,7,C5.10f1 C5.10f2 C5.10f3 C5.10f4 C5.10f5,
```

---

## Closing Notes for Course Editors

### 1. Does Any Class Need Something Taught Later?

- **C08** references `s. 13` enforcement (taught in C05–C07, already covered) and briefly contrasts `s. 13(9)` (60%) in **C09** and `s. 17` DRT borrower appeals (taught in C07/C13). Neither blocks C08 or C09; a one-line cross-reference is enough.
- **C09** mentions `s. 30A` penalties (in `C5.10f3` trap note) and `s. 19(23)` RDB Act recovery certificate execution (`C5.3f8`); both are taught in full in C10–C17 and need only a pointer here.

### 2. Is Any Class Too Full or Too Thin? (Split Recommendation)

- **C08 is full (38 facts > 35-fact ceiling, 52 questions).** If you want a lighter listening load, split C08 cleanly into **C08a (Steps 1–3, 22 facts: Parties, Definitions, Regulators, and the Securitisation/SR Funding Chain)** and **C08b (Steps 4–7, 16 facts: NOF/CAR Capital, Registration, Governance, and Cancellation Appeals)**.
- **C09 is balanced (34 facts, 13 questions)** and runs as a single natural timeline from acquisition to RBI oversight; no split needed.

### 3. NUMBERS WE ADDED (for Story Continuity in Later Module C Classes)

- **C08:** Krishna Rice Mills NPA loan amount sold by Kumaradhara Bank to the ARC = **₹4 crore**.
- **C09:** Hypothetical post-assignment counter deposit by Shivappa (used in C08 homework / C09 opening to illustrate `s. 6(3)` trust duty) = **₹10 lakh**; hypothetical Bank–ARC shortfall dispute illustration in Step 6 = **₹12 lakh**.
