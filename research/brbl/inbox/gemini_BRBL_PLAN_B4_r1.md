# BRBL_PLAN_B4 r1 — Part 1 of 1 (Classes B09 and B10)

## Input Verification (Row Counts & Last IDs)

All four input CSVs in `CAIIB/_gemini/handoff/BRBL_PLAN_B4/` were opened and verified before planning:

- `B09_facts.csv`: **36 rows**, last ID `B2.4f24` (matches brief)
- `B09_questions.csv`: **94 rows**, last ID `B2.4-96` (matches brief)
- `B10_facts.csv`: **9 rows**, last ID `B2.7f6` (matches brief)
- `B10_questions.csv`: **16 rows**, last ID `B2.7-16` (matches brief)

---

# Class B09 — Paying a cheque safely, and when it bounces

**1. Goal** By the end of this class, an officer can decide when a paying banker must honour or refuse a cheque under NI Act ss. 10, 31, 85, 85A, 123–130 and 2025–26 CTS Continuous Clearing rules, and compute every timeline, punishment, jurisdiction, and 20% interim/appeal deposit under ss. 138–148.

**Opening** At Kumaradhara Bank's Malpe harbour branch in Udupi, Nikhil spreads four cheques from **Jacinta D'Souza's** frozen-fish desk on the counter: one written in two different ink colours, one specially crossed to two banks, one bearer cheque presented by a minor payee, and a fourth cheque from a buyer that has just bounced for insufficient funds. Nikhil asks, "Ma'am, do we reject the two-ink cheque automatically, and if the buyer's cheque bounces, how fast must Jacinta send the legal notice?" Leelavathi pulls up the Negotiable Instruments Act, 1881 and the latest RBI CTS circular: "First, let us see when a paying banker is safe—and when a bounced cheque turns into a criminal case."

**2. Steps & 3. Depth**

- **Step 1 — Payment in due course (s. 10), duty to honour (s. 31), minor payees (s. 26), and paying-banker protection (ss. 85 & 85A)**

  - *Link*: Before paying any cheque on the counter, what makes a payment legally safe, and when does the bank lose protection?
  - *Content*:
    - **Payment in due course (`s. 10`)**: Payment in accordance with **apparent tenor**, in **good faith and without negligence**, to a **person in possession**, under circumstances affording no reasonable ground to believe they are not entitled.
    - **Duty to honour (`s. 31`)**: Cheque must be properly drawn, signed by drawer, presented per apparent tenor within validity, and backed by sufficient funds properly applicable to its payment; **payee ID is not a statutory precondition** for an otherwise valid cheque. Wrongful dishonour makes the bank liable to compensate the **drawer** (not the payee). When multiple cheques arrive simultaneously against insufficient balance, there is **no fixed statutory NI Act priority favouring larger cheques**—banks follow standard order-of-presentation/clearing priority and act reasonably in the customer's interest (often minimising dishonour count/credit damage).
    - **Minor payee (`s. 26`)**: A minor may draw, indorse, deliver, and negotiate a cheque binding all parties except themselves; as payee presenting a valid cheque, a minor can receive payment and give a valid discharge (banks still apply enhanced KYC/AML scrutiny to unusually large sums like ₹5 crore).
    - **Statutory protections vs the fatal forged-drawer exception**:
      - **Order cheque (`s. 85(1)`)**: Purports to be endorsed by/on behalf of payee → paying banker discharged by payment in due course (protects against **forged endorsement**, NOT forged drawer's signature!).
      - **Bearer cheque (`s. 85(2)`)**: Originally payable to bearer → discharged by payment in due course to bearer regardless of any subsequent endorsement (**"once a bearer, always a bearer"**; protects a stolen bearer cheque with *genuine* drawer signature paid before stop-payment notice).
      - **Inter-branch Demand Draft (`s. 85A`)**: Extends s. 85(1) forged-endorsement protection to bank drafts drawn by one office on another.
      - **Forged drawer's signature (`s. 129` / common law)**: Paying banker has **NO statutory protection**—not even in good faith—on a cheque bearing a forged drawer's signature (including stolen cheques).
  - *Depth*: **Asked very often** (s. 10 definition, s. 85(1)/(2) vs forged drawer signature, s. 31 duty) — teach slowly with a side-by-side "Protected vs Liable" counter pair; **asked once** for minor payee (s. 26) and multi-cheque priority.


- **Step 2 — Crossing rules (ss. 123–130) and "Account Payee" direction**

  - *Link*: Now pick up Jacinta's cheque crossed specially to two banks—what do the crossing lines legally command the paying banker?
  - *Content*:
    - **General crossing (`s. 123`)**: Two parallel transverse lines across the face (with or without "and company" or "not negotiable").
    - **Special crossing (`s. 124`)**: Name of a banker written across the face (with or without "not negotiable")—**two parallel transverse lines are NOT mandatory** for special crossing.
    - **Payment rule (`s. 126` & `s. 127`)**: Generally crossed → pay only to a banker; specially crossed → pay only to the specified banker or its collecting agent (`s. 126`). **Double special crossing (`s. 127`)**: Crossed specially to more than one banker (except to an agent for collection) → **MUST refuse payment**.
    - **Protection vs strict liability (`s. 128` & `s. 129`)**: Paying a crossed cheque in due course protects **both the paying banker AND (if it reached the payee) the drawer** (`s. 128`). Paying contrary to crossing (e.g., cash over counter) makes the paying banker **strictly liable** to the true owner (`s. 129`).
    - **"Not negotiable" (`s. 130`)**: Still transferable, but the transferee **cannot acquire or give a better title** than the transferor had.
    - **"Account Payee" crossing**: Not a statutory NI Act crossing, but a direction primarily to the **collecting banker** (*Tailors Priya v. Gulabchand Danraj*) to credit proceeds only to the named payee's account; collecting for a third party is negligence and strips s. 131 protection. *(Trap: a recalled answer wrongly said "both paying and collecting bank equally".)*
  - *Depth*: **Asked often** (ss. 123–130, Account Payee direction) — teach slowly with a visual crossing matrix.


- **Step 3 — CTS Continuous Clearing (Oct & Dec 2025), finality, ink colour, and physical cheque retention**

  - *Link*: Nikhil still holds Jacinta's two-ink cheque—will CTS reject it, how fast does local clearing settle today, and can a paid cheque be sent back?
  - *Content*:
    - **RBI Continuous Clearing in CTS (`RBI/2025-26/73` dated 13 Aug 2025; modified by `RBI/2025-26/156` dated 24 Dec 2025)**: Local clearing moved from batch T+1 to **same-day continuous clearing with settlement on realisation**. **Phase 1 (live from 4 Oct 2025)**: presentation **9:00 AM–3:00 PM**, confirmation **9:00 AM–7:00 PM**, hourly settlement from **11:00 AM**, and funds released to customers **within 1 hour** of successful settlement. **Phase 2 (T+3 clear hours item expiry)** was **postponed until further notice** on 24 Dec 2025. *(Trap: T+1 batch clearing is outdated; claiming T+3 clear hours is already live is also wrong!)*
    - **Finality of paid cheque**: Once a cheque receives positive confirmation (or deemed approval at Item Expiry Time) and settles, **no return entry** is passed—only negative confirmation before Item Expiry Time returns unpaid.
    - **Ink colour & alterations under CTS-2010**: RBI has **NOT prescribed specific ink colours**; using 2 or 3 different inks or handwritings does **NOT** invalidate/dishonour a cheque if the drawer's signature is genuine and there is no material alteration (image-friendly permanent ink is advised). However, cheques with **alterations/modifications (other than date validation)** are **NOT accepted under CTS**. *(Trap: coaching/viral myth claiming different inks invalidate a cheque.)*
    - **Physical truncated cheque (`s. 64(2)`, `s. 81(2)–(3)`, CTS FAQs Jan 2026)**: Collecting/presenting bank retains the physical truncated cheque after payment (**10 years** under CTS FAQs) and a paying-bank certificate on the image printout is prima facie proof (`s. 81(3)`); if the drawee bank has reasonable suspicion of fraud/forgery/tampering, it may demand presentment of the physical cheque and retain it on payment (`s. 64(2)`).
  - *Depth*: **Asked often & high-priority 2025–26 update** (Continuous Clearing timings, different inks trap, finality) — teach slowly and contrast old T+1 vs live Phase 1.


- **Step 4 — Cheque bounce (s. 138): ingredients, punishment, valid defences, and the exact 30–15–1 timeline**

  - *Link*: Now turn to the fourth cheque on Jacinta's desk—the buyer's cheque bounced for insufficient funds. What makes it a crime, and what clock starts ticking?
  - *Content*:
    - **Ingredients (`s. 138`)**: Dishonour for **insufficiency of funds** or **exceeding arrangement**, presented within validity (**3 months** under RBI directions — `[cross-ref B2.2f5]`), AND drawn for discharge (whole or part) of a **legally enforceable debt or other liability** (so a cheque issued purely as a **gift, charity, or without consideration**, or for an unrevived time-barred debt, is a **valid defence**).
    - **Punishment (`s. 138`)**: Imprisonment **up to 2 years** (raised from 1 year in 2002), **or fine up to twice the cheque amount**, **or both**.
    - **Statutory timeline in strict order** (Memory hook: **30–15–1**: *Notice in 30, Pay in 15, Sue in 1*):
      1. Written demand notice by payee/HDC within **30 days** of receiving the bank's return memo (raised from 15 days in 2002).
      2. Drawer gets **15 days** from receipt of notice to pay; offence is completed on default → **cause of action arises on the 16th day**.
      3. Written complaint filed within **1 month** (NOT "30 days"!) of cause of action; court may condone delay on sufficient cause (`s. 142(1)(b)`). *(Trap: a recalled answer wrongly said "30 days".)*
  - *Depth*: **Asked very often** (25+ recalls!) — teach slowly on a calendar strip with worked dates.


- **Step 5 — Where to file, how the trial runs, presumptions, company liability, and parallel DRT recovery**

  - *Link*: Jacinta asks: "My buyer's bank is in Mumbai while my account is here at Malpe—which court do I file in, and can a bank file DRT recovery at the same time?"
  - *Content*:
    - **Jurisdiction (`s. 142(2)` & `s. 142A`)**: Where the **payee's bank branch** is situated (if delivered for collection through an account), or where the **drawee branch** is situated (if presented over the counter)—inserted in 2015 overriding *Dashrath Rupsingh Rathod*. Once a s. 138 complaint is pending against a drawer in that court, **all subsequent s. 138 complaints** by the same complainant against the same drawer must be filed in that **same court** (`s. 142A`).
    - **Presumptions & barred defence (`ss. 139–140`)**: Presumed (rebuttably) that holder received the cheque for a debt/liability (`s. 139`); **not a defence** that drawer had no reason to believe it might bounce (`s. 140`).
    - **Company offences (`s. 141`)**: Every person in charge and responsible is deemed guilty unless proving lack of knowledge/due diligence, **EXCEPT a director nominated by Central/State Government or a Govt-owned financial corporation**.
    - **Trial & procedure (`ss. 142(1)(c), 143, 144–147`)**: Minimum court = **Metropolitan Magistrate or JMFC** (`s. 142(1)(c)`). Summary trial (summary sentence up to 1 yr & fine >₹5,000), day-to-day, **endeavour to conclude within 6 months** of filing (`s. 143`). Summons by speed post/approved courier & refusal = due service (`s. 144`); evidence on affidavit (`s. 145`); bank's return memo with official mark = **prima facie proof** (`s. 146`); **every NI Act offence is compoundable** (`s. 147`).
    - **Parallel recovery & limitation**: A bank may pursue **DRT recovery** (debt **≥ ₹20 lakh** under RDB Act, 1993; raised from ₹10 lakh on 6 Sep 2018) **simultaneously** with s. 138. Under **Limitation Act s. 19**, part-payment (e.g., an EMI paid before 3 years expire) gives a **fresh 3-year limitation period** from the payment date.
  - *Depth*: **Asked often** (jurisdiction, compoundable, return memo, Govt nominee exemption, parallel DRT + Limitation s. 19) — teach with a crisp litigation card.


- **Step 6 — Interim compensation at trial (s. 143A) vs Mandatory deposit on appeal (s. 148)**

  - *Link*: Finally, Nikhil asks: "While the s. 138 case drags on, can Jacinta get partial money upfront—and what if the drawer loses and appeals?"
  - *Content*: Teach as a **paired contrast** (the single highest-frequency numerical trap in B09 — 30+ recalls!):
    - **Trial Court — `s. 143A` (w.e.f. 1 Sep 2018)**: Discretionary ("may order") **MAXIMUM 20% of the cheque amount**. Trigger: in a summary trial/summons case when the drawer **pleads not guilty**; in any other case upon **framing of charge** (cannot be ordered at filing!). Payable within **60 days + up to 30 days extension (90 days max)**. On **acquittal**, complainant must repay with **RBI Bank Rate** interest (prevalent at start of relevant FY) within **60 (+30) days**. Under `s. 143A(6)`, final s. 138 fine or `CrPC s. 357` (**BNSS, 2023 s. 395** w.e.f. 1 Jul 2024) compensation is **reduced** by interim compensation already paid.
    - **Appellate Court — `s. 148` (w.e.f. 1 Sep 2018)**: In drawer's appeal against conviction, court may order deposit of a **MINIMUM 20% of the fine or compensation awarded by the trial court** (NOT 20% of the cheque amount!), payable within **60 (+30) days**, **in addition to** any s. 143A interim compensation already paid. *(Trap: a recalled answer wrongly said "Up to 20%" for s. 148.)*
  - *Depth*: **Asked very often** — drill MAX 20% of cheque (`s. 143A`) vs MIN 20% of fine/compensation (`s. 148`) with two worked sums!

**4. Confusions**

1. **s. 143A (Trial) vs s. 148 (Appeal) — "MAX 20%" vs "MIN 20%" & Base Amount** — *One-line test*: `s. 143A` = **maximum 20% of cheque amount** (deducted from final fine); `s. 148` = **minimum 20% of fine/compensation awarded** (in addition to s. 143A).
2. **Forged Endorsement (`s. 85(1)`) vs Forged Drawer's Signature** — *One-line test*: Paying banker is **protected** for forged endorsement on an order cheque paid in due course, but **NEVER protected** for a forged drawer's signature.
3. **Different Inks/Handwritings vs Material Alteration under CTS** — *One-line test*: Different inks/handwritings are **valid** (RBI prescribes no ink colour); any **alteration/modification** (other than date validation) is **rejected** under CTS.
4. **1 Month vs 30 Days (s. 138/142 Complaint Deadline)** — *One-line test*: Demand notice = **30 days**; drawer payment = **15 days**; court complaint = **1 month** (not 30 days).
5. **CTS Continuous Clearing Phase 1 (Live) vs Old T+1 & Phase 2 T+3 Hours** — *One-line test*: Phase 1 same-day clearing (9 AM–3 PM present, 9 AM–7 PM confirm, funds within 1 hr of hourly settlement from 11 AM) is **live since 4 Oct 2025**; T+1 is old, and Phase 2 (T+3 clear hours) is **postponed until further notice** (24 Dec 2025).

**5. Mind Map**

- **Centre**: Paying Safely & Cheque Bounce
  - **Safe Payment**: s. 10 due course; s. 31 honour/no ID rule; s. 26 minor valid discharge; s. 85(1)/(2), 85A; No shield for forged drawer
  - **Crossings**: s. 123 general (2 lines); s. 124 special (no lines needed); s. 127 refuse double special; s. 128 shield / s. 129 strict liability; s. 130 not negotiable; Account Payee = collecting bank
  - **CTS 2025–26**: Phase 1 live 4 Oct 2025; 9–3 present, 9–7 confirm; Phase 2 T+3 postponed; Different inks OK; No alterations; 10-yr physical retention
  - **s. 138 Timeline**: Enforceable debt (no gift); Up to 2y / 2x fine / both; 30d notice → 15d pay → 1m sue; s. 142(2) payee branch; s. 142A same court
  - **Trial & Recovery**: JMFC/MM, 6m endeavour; s. 139/140 presume/no excuse; s. 141 Govt nominee exempt; s. 146 memo, s. 147 compound; Parallel DRT ≥₹20L + s. 19 EMI
  - **s. 143A vs s. 148**: s. 143A: max 20% cheque; Plea not guilty / charge; 60+30d, RBI rate refund; BNSS s. 395 set-off; s. 148: min 20% fine/comp

**6. Sums**

- **Sum 1 — s. 138 max fine, s. 143A max interim compensation, and s. 148 min appeal deposit**: Suppose a **₹16 lakh** cheque bounces for insufficient funds, and the trial court later convicts the drawer and awards **₹25 lakh** compensation.
  - *Check 1*:
    - Max s. 138 fine = `2 × 16 = ₹32 lakh`.
    - Max s. 143A interim compensation = `20% × 16 = 0.20 × 16 = ₹3.20 lakh` (`₹3,20,000`).
    - Min s. 148 appeal deposit = `20% × 25 = 0.20 × 25 = ₹5.00 lakh` (`₹5,00,000`, calculated on ₹25 lakh compensation, NOT ₹16 lakh cheque!).
  - *Check 2*: `3.20 × 5 = 16.00` ✓; `5.00 × 5 = 25.00` ✓; `32 ÷ 2 = 16` ✓.
- **Sum 2 — s. 138 Calendar Dates**: Cheque dated 2 February 2026 bounces; payee receives return memo on **10 February 2026**, sends written demand notice on **2 March 2026** (day 20 ≤ 30 days ✓), drawer receives notice on **5 March 2026** and does not pay.
  - *Check 1*: 15-day payment window ends `5 + 15 = 20 March 2026`; cause of action arises **21 March 2026** (16th day); 1-month complaint deadline expires **21 April 2026** (complaint on 10 April 2026 is within time; complaint on 26 April 2026 is late unless court condones delay).
  - *Check 2*: `20 − 5 = 15 days` ✓; `21 March + 1 month = 21 April` ✓.
- **Sum 3 — s. 143A / s. 148 Payment Window**: `60 days + 30 days max extension = 90 days max` (`90 − 60 = 30` ✓).

**7. Case & Practice Questions**

- **5-Mark Case (Modern 4-statement & scenario style)**: *Mahanadi Mercantile Bank, Cuttack (Odisha)*. Textile wholesaler **Siddharth Tripathy** issues a **₹20 lakh** cheque to supplier **Kabita Behera** toward fabric invoices. It bounces for insufficient funds; Kabita receives the return memo on 4 April 2026, sends a written demand notice on 24 April 2026 (received by Siddharth on 27 April 2026), and Siddharth fails to pay. Kabita files a s. 138 complaint on 20 May 2026 at the court where her collecting branch sits. Siddharth pleads not guilty, is later convicted with **₹30 lakh** compensation, and appeals. Branch manager **Pradeep Rout** reviews the case.

  1. Was Kabita's demand notice (day 20) and complaint (20 May 2026) filed within statutory limits? Show the exact cause-of-action date.
  2. At trial after Siddharth pleads not guilty, what is the maximum interim compensation under s. 143A, and within how many days (including extension) must it be paid?
  3. On appeal against the ₹30 lakh compensation order, what is the **minimum** deposit the Appellate Court may order under s. 148, and is it in addition to s. 143A?
  4. Consider four statements: (i) If Siddharth had been acquitted after paying s. 143A compensation, Kabita would have to repay it with RBI Bank Rate interest within 60 (+30) days; (ii) Section 138 offences are non-compoundable once filed; (iii) The bank's return memo with official mark is prima facie proof of dishonour under s. 146; (iv) If Siddharth issued a second bounced cheque to Kabita later, she must file that complaint in the same court under s. 142A. Which statements are correct?
  5. Suppose Siddharth also owes Mahanadi Mercantile Bank ₹24 lakh on a term loan (last EMI paid in May 2024). Can the bank file DRT recovery simultaneously with a s. 138 complaint, and does the May 2024 EMI refresh limitation?


- **5 Past-Exam Style Questions (on points the case does not touch)**:

  1. Under RBI's CTS Continuous Clearing Phase 1 (effective 4 October 2025, modified 24 December 2025), what are the presentation and confirmation session timings, and what is the current status of Phase 2 (T+3 clear hours)? *(Presentation 9:00 AM–3:00 PM; confirmation 9:00 AM–7:00 PM; Phase 2 postponed until further notice.)*
  2. A cheque is written in blue ink for the payee name and black ink for the amount, with a genuine drawer signature and no alteration. Must the bank dishonour it under CTS? *(No — RBI has not prescribed ink colours; only alterations other than date validation are rejected.)*
  3. A stolen order cheque bears a forged drawer's signature, while a second order cheque bears a genuine drawer's signature but a forged payee endorsement. In which case is the paying banker protected under NI Act s. 85(1)? *(Protected only for forged payee endorsement; NEVER protected for forged drawer's signature.)*
  4. A cheque is specially crossed to two different banks where neither is the other's collecting agent. What must the paying banker do under NI Act s. 127? *(Must refuse payment.)*
  5. Under NI Act s. 141, which category of company directors is statutorily exempt from prosecution for a company's s. 138 cheque dishonour? *(Directors nominated by virtue of office/employment in Central/State Government or a Government-owned financial corporation.)*

**8. Homework** Leelavathi slides a crossed Account Payee cheque deposited at the counter toward Nikhil: "We just learnt when the *paying* bank is safe. Now suppose Kumaradhara Bank *collects* a crossed cheque for a brand-new customer who opened an account with forged KYC papers—what tort is the true owner suing us for, and which NI Act section protects a collecting bank?" *(Answered in B10's opening.)*

**Machine-Check Table (B09)**

```
lesson,step,fids,qids
B09,1,B2.4f1 B2.4f2 B2.4f3 B2.4f12 B2.4f28 B2.4f30 B2.4f31 B2.4f32,B2.4-2 B2.4-4 B2.4-7 B2.4-10 B2.4-12 B2.4-18 B2.4-46 B2.4-47 B2.4-49 B2.4-50 B2.4-51 B2.4-52 B2.4-54 B2.4-64 B2.4-65 B2.4-66 B2.4-68 B2.4-69 B2.4-70 B2.4-77 B2.4-79 B2.4-86 B2.4-87
B09,2,B2.4f16 B2.4f17 B2.4f18 B2.4f19 B2.4f34,B2.2-25 B2.4-42 B2.4-72
B09,3,B2.4f15 B2.4f25 B2.4f26 B2.4f27 B2.4f33,B2.4-25 B2.4-34 B2.4-38 B2.4-61 B2.4-62 B2.4-78
B09,4,B2.4f4 B2.4f5 B2.4f6 B2.4f7 B2.4f13,B2.3-9 B2.3-13 B2.4-3 B2.4-6 B2.4-16 B2.4-17 B2.4-19 B2.4-21 B2.4-23 B2.4-24 B2.4-28 B2.4-33 B2.4-43 B2.4-48 B2.4-55 B2.4-67 B2.4-76 B2.4-81 B2.4-91 B2.4-92 B2.4-93 B2.4-94 B2.4-95 B2.4-96
B09,5,B2.4f8 B2.4f20 B2.4f21 B2.4f22 B2.4f23 B2.4f24 B2.4f35 B2.4f36,B2.3-11 B2.4-35 B2.4-56 B2.4-85
B09,6,B2.4f9 B2.4f10 B2.4f11 B2.4f14 B2.4f29,B2.1-18 B2.1-20 B2.3-10 B2.3-12 B2.4-1 B2.4-5 B2.4-11 B2.4-13 B2.4-14 B2.4-15 B2.4-20 B2.4-22 B2.4-27 B2.4-31 B2.4-32 B2.4-36 B2.4-39 B2.4-44 B2.4-45 B2.4-53 B2.4-57 B2.4-58 B2.4-59 B2.4-60 B2.4-63 B2.4-71 B2.4-73 B2.4-74 B2.4-75 B2.4-80 B2.4-82 B2.4-83 B2.4-88 B2.4-90
```

---

# Class B10 — Collecting a cheque for a customer: when the bank is protected

**1. Goal** By the end of this class, an officer can distinguish a collecting banker's role as agent vs holder for value, define conversion, and apply all four s. 131 protection conditions, Explanations I & II, the *Industrial Chain Concern* account-opening rule, and the RBI Account Payee ₹50,000 co-operative exception.

**Opening** At Kumaradhara Bank's Malpe harbour branch, Nikhil picks up the crossed Account Payee cheque Leelavathi left from B09 and also receives an outstation cheque from **Jacinta D'Souza** asking for immediate credit before clearing. Nikhil asks, "Ma'am, if we credit Jacinta immediately, do we lose our collecting-banker shield—and what happens if another counter officer opens an account using forged papers and collects a stolen crossed cheque?" Leelavathi opens Chapter XIV of the NI Act: "Let us put **Section 131** right next to **Section 85** so you never mix up the paying bank and the collecting bank."

**2. Steps & 3. Depth**

- **Step 1 — Principal & Agent vs Holder for Value (and s. 131 Explanation I)**

  - *Link*: Start with Jacinta's outstation cheque—what is Kumaradhara Bank's legal hat when collecting for a customer, and does immediate credit strip statutory protection?
  - *Content*:
    - **Normal collection**: Customer is **Principal**, collecting bank is **Agent**.
    - **Immediate credit / value paid before clearing**: Bank becomes a **Holder for Value / Holder in Due Course**.
    - **Explanation I to s. 131**: The collecting banker *still* receives payment "for a customer" and **retains s. 131 protection** even if it credits the customer's account with the cheque amount before receiving actual payment.
  - *Depth*: **Asked often** (agent vs HDC, Explanation I preliminary credit) — teach slowly with Jacinta's outstation cheque pair.


- **Step 2 — What is "Conversion", and the four cumulative conditions of s. 131 (plus s. 131A drafts)**

  - *Link*: If a customer deposits a stolen crossed cheque whose title is defective, why can the true owner sue Kumaradhara Bank even if the bank acted honestly?
  - *Content*:
    - **Conversion**: The tort of **wrongful or unlawful possession, use, or interference** with a negotiable instrument inconsistent with the true owner's right of ownership/possession. At common law, good faith alone does **not** excuse conversion—a collecting banker collecting for a customer with defective title is **strictly liable** unless protected by **NI Act s. 131**. *(Trap: never confuse the tort of conversion with converting a bearer cheque into an order cheque!)*
    - **Section 131 statutory shield (4 cumulative conditions — Memory hook: C-C-G-N)**:
      1. **Crossed cheque** (generally or specially — **zero protection for an open/uncrossed cheque**);
      2. Collected **for a customer**;
      3. In **good faith**;
      4. **Without negligence**.
    - **Demand Drafts (`s. 131A`)**: Chapter XIV collecting-banker protection (including s. 131) applies equally to **crossed bank drafts** as defined in `s. 85A`.
  - *Depth*: **Asked very often** (s. 131 4 conditions, meaning of conversion, s. 131A drafts) — teach slowly and contrast explicitly with paying-banker sections (`ss. 85, 85A, 89, 128`).


- **Step 3 — Account-opening negligence & Supreme Court precedent (*Indian Overseas Bank v. Industrial Chain Concern*, 1990)**

  - *Link*: Now answer B09's homework: what if the fraudster opened the account with forged KYC documents and later deposited a stolen crossed cheque?
  - *Content*: Teach the Supreme Court case in the module's 5-beat rhythm:
    - *Facts*: A fraudster opened a bank account without proper introduction/KYC verification and soon used it to collect stolen crossed cheques/drafts.
    - *Question*: Does negligence at account opening strip the collecting bank of s. 131 protection?
    - *Holding* (**Indian Overseas Bank v. Industrial Chain Concern (1990) 1 SCC 484**): **Negligence in opening a bank account** (e.g., accepting forged documents or failing KYC/due diligence) can shed light on and **defeat s. 131 protection** when the bank subsequently collects a cheque/draft as part of the fraud; the **onus of proving good faith and lack of negligence rests on the collecting banker**.
    - *Counter meaning*: KYC verification at onboarding is the foundation of s. 131 immunity.
  - *Depth*: **Asked very often** (4+ case studies on forged account-opening documents) — teach slowly as a landmark case.


- **Step 4 — CTS truncation verification duty (s. 131 Explanation II)**

  - *Link*: Under Cheque Truncation System (CTS), the paying bank never sees the paper—what statutory check must Nikhil perform before scanning the cheque?
  - *Content*: Under **s. 131 Explanation II**, for a truncated cheque in CTS clearing, it is the **duty of the collecting banker** to verify the **prima facie genuineness** of the cheque to be truncated and check for any **fraud, forgery, or tampering apparent on the face** of the instrument. Failing this physical inspection destroys s. 131 protection. *(Trap: match the exact Explanations — **Explanation I** = preliminary credit; **Explanation II** = CTS prima facie verification.)*
  - *Depth*: **Asked often** — pair Explanation I and Explanation II on one visual card.


- **Step 5 — Account Payee cheques & the ₹50,000 co-operative credit society exception**

  - *Link*: Finally, Nikhil looks at an Account Payee cheque brought in by a third party—can Kumaradhara Bank ever collect an Account Payee cheque for someone other than the named payee?
  - *Content*: Under RBI directions (and `B2.4f34`), banks **must NOT collect Account Payee cheques for any person other than the payee constituent**—doing so without enquiry is negligence and forfeits s. 131 protection. **Sole exception**: collecting for **co-operative credit societies' constituents**, strictly where the cheque amount **does not exceed ₹50,000** (`≤ ₹50,000`).
  - *Depth*: **Asked often** — drill the exact ₹50,000 cap and co-operative credit society condition.

**4. Confusions**

1. **Section 131 (Collecting Banker) vs Sections 85 / 85A / 89 / 128 (Paying Banker)** — *One-line test*: `s. 131` protects ONLY the **collecting** banker (crossed cheques/DDs); `ss. 85, 85A, 89, 128` protect the **paying** banker.
2. **Conversion (Tort) vs Converting Bearer to Order Cheque** — *One-line test*: In NI law, **conversion** is the tort of wrongful interference with a negotiable instrument inconsistent with the true owner's title.
3. **s. 131 Explanation I vs Explanation II** — *One-line test*: **Explanation I** = preliminary credit before clearing still keeps s. 131 shield; **Explanation II** = CTS duty to inspect physical cheque for apparent fraud/forgery/tampering.
4. **Agent vs Holder for Value (Immediate Credit)** — *One-line test*: Normal collection = **Principal & Agent**; immediate credit before clearing = **Holder for Value / HDC** (yet still keeps s. 131 protection!).
5. **Crossed Cheque vs Open Cheque under s. 131** — *One-line test*: `s. 131` covers **crossed** cheques (and crossed DDs under `s. 131A`) ONLY—there is **no s. 131 protection** for an uncrossed/open cheque.

**5. Mind Map**

- **Centre**: Collecting Banker (s. 131)
  - **Legal Hat**: Normal = Principal & Agent; Immediate credit = HDC; Expl I keeps s. 131
  - **Conversion & Shield**: Tort vs true owner; Good faith alone fails; 4 gates: Crossed, Customer, Good faith, No negligence; s. 131A crossed DDs
  - **Account Opening**: Forged KYC defeats s. 131; Onus on collecting bank; IOB v. Industrial Chain (1990)
  - **CTS & Account Payee**: Expl II: prima facie check; No third-party A/c Payee; Co-op exception ≤₹50,000

**6. Sums**

- **Sum 1 — Account Payee co-operative credit society limit**: Suppose Asom Co-operative Credit Society presents two Account Payee cheques of its members for collection: Cheque A for **₹48,500** and Cheque B for **₹52,000**.
  - *Check 1*: Limit is **not exceeding ₹50,000** (`≤ ₹50,000`). Cheque A (`48,500 ≤ 50,000`) → **permitted** under the co-op exception; Cheque B (`52,000 > 50,000`) → **must be refused** (`52,000 − 50,000 = ₹2,000` over cap).
  - *Check 2*: `50,000 − 48,500 = ₹1,500` under cap ✓; `50,000 + 2,000 = ₹52,000` ✓.

**7. Case & Practice Questions**

- **5-Mark Case (Modern 4-statement & scenario style)**: *Brahmaputra Valley Bank, Guwahati (Assam)*. **Dipankar Baruah** opens a savings account at **Bikramjit Kalita's** branch using forged address and ID documents that the branch fails to verify properly. Two weeks later, Dipankar steals a crossed "Account Payee" cheque of ₹6.5 lakh payable to **Nabanita Sarma** (which also has visible ink smudging over the payee line) and deposits it into his new account. Bikramjit scans it into CTS without checking the physical face and credits Dipankar's account immediately before clearing. Nabanita sues Brahmaputra Valley Bank.

  1. For what specific tort is Nabanita Sarma suing Brahmaputra Valley Bank, and why is "good faith" alone not a complete defence?
  2. Name the **three independent grounds** on which Brahmaputra Valley Bank loses protection under NI Act s. 131 in this scenario (cite the relevant Explanation and Supreme Court precedent).
  3. On whom does the legal onus rest to prove good faith and absence of negligence under s. 131?
  4. Suppose instead that the cheque had been properly payable to a genuine customer with valid KYC and clean face, and Bikramjit had credited the account before clearing: what would the bank's legal relationship be, and would immediate credit by itself forfeit s. 131 protection?
  5. If *Asom Co-operative Credit Society* later deposits an Account Payee cheque of **₹45,000** belonging to one of its members, may Brahmaputra Valley Bank collect it? What if the cheque were for **₹60,000**?


- **5 Past-Exam Style Questions (on points the case does not touch)**:

  1. Does NI Act s. 131 protect a collecting banker who collects an **uncrossed (open) cheque** for a customer in good faith and without negligence? *(No — crossing is one of the four mandatory conditions of s. 131.)*
  2. Which section extends Chapter XIV collecting-banker protection (including s. 131) from crossed cheques to **crossed bank drafts** (as defined in s. 85A)? *(Section 131A of the NI Act.)*
  3. When a bank accepts a cheque drawn on another bank for collection without giving immediate credit, what is the legal relationship between the customer and the bank? *(Principal — customer — and Agent — collecting bank.)*
  4. Assertion (A): A collecting banker who credits an Account Payee cheque to a third party's account without enquiry loses s. 131 protection. Reason (R): Section 131 protects only a banker receiving payment for a customer in good faith and without negligence. *(Both A and R are true, and R correctly explains A.)*
  5. Distinguish the statutory scope of **s. 131 Explanation I** and **s. 131 Explanation II** of the NI Act. *(Explanation I preserves s. 131 protection despite preliminary credit before clearing; Explanation II imposes the CTS duty to verify prima facie genuineness and check for apparent fraud, forgery, or tampering.)*

**8. Homework** Leelavathi closes the cheque drawer and turns to Jacinta D'Souza's export folder: "That finishes our harbour cheques! Next, Jacinta receives her first US-dollar remittance for a frozen-fish shipment to Europe—which law governs foreign exchange in India, and how does it separate a current-account export receipt from a capital-account transaction?" *(Sets up B11 — FEMA.)*

**Machine-Check Table (B10)**

```
lesson,step,fids,qids
B10,1,B2.7f6 B2.7f7,B2.7-10 B2.7-13
B10,2,B2.7f1 B2.7f3 B2.7f5,B2.7-1 B2.7-2 B2.7-3 B2.7-4 B2.7-5 B2.7-6 B2.7-8 B2.7-12 B2.7-14 B2.7-15
B10,3,B2.7f8,B2.7-7 B2.7-9 B2.7-11
B10,4,B2.7f2 B2.7f9,
B10,5,B2.7f4,B2.7-16
```

---

## Cross-Class Review

- **Forward/backward dependencies**:

  - `B09` questions `B2.4-55` and `B2.4-92` rely on the 3-month cheque validity rule (`B2.2f5`, taught earlier in `B2.2`), and `B2.4-46` relies on wrongful dishonour (`B2.3f2`, taught in `B2.3`); `B09` also mentions `B2.7f4` (Account Payee ₹50,000 co-op exception) and `B2.7f1` (s. 131) in cross-cutting case studies (`B2.2-25`, `B2.4-47`, `B2.4-64`, `B2.4-65`, `B2.4-87`), which **B10** immediately completes right after B09.
  - `B10` has zero unresolved forward dependencies—it cleanly closes the Module B cheque arc (B06–B10) before FEMA begins in B11.


- **Class fullness & recommended split points (>35 facts)**:

  - **B09 (36 facts, 94 questions — over 35-fact ceiling & two natural stories)**: Recommend splitting into **B09a (Steps 1–3: 17 facts, 32 questions)** — *Paying a cheque safely* (s. 10, s. 31, s. 26, ss. 85/85A vs forged drawer signature, crossings ss. 123–130 + Account Payee, CTS Continuous Clearing Oct/Dec 2025 & ink colour) — and **B09b (Steps 4–6: 19 facts, 62 questions)** — *When a cheque bounces* (s. 138 ingredients/punishment/30-15-1 timeline, ss. 139–147 trial/jurisdiction/DRT/Limitation s. 19, and s. 143A vs s. 148 20% deposits).
  - **B10 (9 facts, 16 questions)**: Compact, high-yield single class (slightly thin on fact count, but rich in case-study depth on s. 131, conversion, *Industrial Chain Concern*, and CTS Expl. II—works well as a brisk 20-minute wrap-up to the cheque unit, or could absorb `B2.4f34` Account Payee from B09 if B09 is kept lean).

---

## NUMBERS WE ADDED

- **B09**: No new permanent figures added to Kumaradhara Bank's story (illustrative sums use hypothetical ₹16 lakh cheque / ₹25 lakh compensation and 2 Feb–21 Apr 2026 dates).
- **B10**: No new permanent figures added to Kumaradhara Bank's story (illustrative sum uses hypothetical ₹48,500 and ₹52,000 co-op cheques against the statutory ₹50,000 cap).
