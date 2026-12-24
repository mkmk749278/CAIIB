# CAIIB BRBL — Class Plans: D20, D21, D22 (BRBL_PLAN_D9 r1)

## Input Verification

All six input CSV files for batch `BRBL_PLAN_D9` were read in full and verified before drafting:

| Lesson | Facts CSV | Fact Rows | Last `fid` | Questions CSV | Question Rows | Last `qid` |
| --- | --- | ---: | --- | --- | ---: | --- |
| D20 | `D20_facts.csv` | 31 | `D20.4f10` | `D20_questions.csv` | 10 | `D20.4-2` |
| D21 | `D21_facts.csv` | 38 | `D20.7f18` | `D21_questions.csv` | 2 | `D22.13-3` |
| D22 | `D22_facts.csv` | 42 | `D21.2f12` | `D22_questions.csv` | 13 | `D21.1-13` |

Total coverage verified in the machine-checked CSV tables below: **111 facts** (`31 + 38 + 42`) and **25 questions** (`10 + 2 + 13`).

---

# D20 — Who is a member, and how one becomes or stops being one

## 1. Goal and Opening

**Goal:** By the end of this class, you will know who legally qualifies as a member of a company under the Companies Act, 2013, which entities can or cannot become members, how membership starts and ends (transfer, transmission, refusal appeals), and the strict rules for maintaining, rectifying, and closing the Register of Members.

**Opening (Tumakuru Story):** Nagaveni's coconut-oil venture in Tumakuru has now incorporated as a company. Raghu wants to list their old family partnership firm and his 16-year-old nephew directly on the shareholder register, while a local investor wants to transfer physical shares and asks when the register will close for dividends. Priyanka at Kumaradhara Bank checks the company's Register of Members before sanctioning a term loan—because knowing who legally owns the company determines who can pledge shares and who stays liable for unpaid calls. Over coffee next door, Mr. Sadashiva remarks: *"In a company, your name on the register—or in depository records—is your ticket in; let us see who can hold that ticket and how it changes hands."*

---

## 2. Teaching Steps

### Step 1: Three Ways to Become a Member and Certificate Timelines (ss. 2(55), 56(4))
*Link:* Nagaveni incorporates the company—who is automatically a member on Day 1, and how do later investors join?
- **Three statutory modes of becoming a member** (`D20.1f1`, `D20.1f2`, `D20.2f2`, `D20.2f3`, s. 2(55)):
  1. **Subscribers to the MoA** (`D20.1f1`): deemed to have agreed to become members and become members automatically upon incorporation (even before allotment or register entry).
  2. **Written agreement + Register entry** (`D20.1f2`, `D20.2f2`): any other person who agrees in writing AND whose name is entered in the Register of Members (both conditions required under s. 2(55)(ii)).
  3. **Depository beneficial owner** (`D20.1f2`, `D20.2f3`): in dematerialised holdings, every person whose name appears as beneficial owner in CDSL/NSDL depository records is a statutory member without appearing in the physical register.
- **Security certificate delivery timelines** (`D20.1f4`, s. 56(4)): within **2 months** of incorporation (MoA subscribers), **2 months** of allotment (shares), **1 month** of receipt of transfer/transmission intimation, and **6 months** of debenture allotment (**60 days** for IFSC companies).

### Step 2: Who Can and Cannot Become a Member (Capacity, Firms, HUFs, Companies & Subsidiaries)
*Link:* Raghu tries to put a minor, a partnership firm, and a subsidiary on the register—who passes the legal filter?
- **Competence to contract** (`D20.2f5`): must be of the age of majority, of sound mind, and not disqualified (a minor or person of unsound mind cannot contract to take partly paid shares; an undischarged insolvent cannot contract for new shares, though an existing insolvent stays on the Register until removed with beneficial interest vesting in the Official Assignee, `D20.2f7`).
- **Partnership firm & Section 8 exception** (`D20.2f5`, `D20.2f6`): a partnership firm is NOT a separate legal person, so it **cannot** become a member in its own firm name (partners hold shares individually)—**TOP EXAM EXCEPTION:** under **s. 8(3)**, a partnership firm IS expressly permitted to become a member of a **Section 8 (charitable/non-profit) company**!
- **HUF & Foreign Nationals/NRIs** (`D20.2f7`): an HUF is not a juristic person for company membership, so shares are registered in the name of its **Karta** (not the collective HUF name); foreign nationals/NRIs may hold shares subject to FEMA, 1999.
- **Company as member & Subsidiary bar** (`D20.2f8`, `D20.2f1`, `D20.2f4`, s. 19(1)): a company (being a legal person) MAY become a member of another company if authorised by its MoA/AoA—**EXCEPT** a **subsidiary company CANNOT hold shares in its holding company**, save in 3 exceptions: (1) legal representative of a deceased member, (2) trustee, or (3) pre-existing shareholder before becoming a subsidiary (flag trap: pre-existing subsidiary shareholders have **NO voting rights**, whereas legal representative/trustee holdings retain voting rights, `D20.2f4`).
- Cover exam questions `D20.2-1`, `D20.2-2`, `D20.2-3`, `D20.2-4`, `D20.2-5`, `D20.2-6`, `D20.2-7`, `D20.2-8`.

### Step 3: Transfer vs Transmission of Shares and Other Modes of Cessation (ss. 56, 58)
*Link:* Once someone is a member, how do they leave—by voluntary sale, by death/insolvency, or by company action?
- **Voluntary transfer** (`D20.3f1`, `D20.3f2`, s. 56(1)): physical transfer requires a duly stamped, dated, and executed transfer instrument (**Form SH-4**) delivered to the company within **60 days** of execution (demat transfers between depository beneficial owners are exempt from SH-4).
- **Lost/late SH-4 & partly paid shares** (`D20.3f6`): if SH-4 is lost or delivered after 60 days, the Board may register on indemnity terms; if the transferor alone applies to transfer **partly paid shares**, the company must give notice to the transferee (Form SH-5), who has **2 weeks** to object.
- **Transmission by operation of law** (`D20.1f3`, `D20.3f5`, `D20.3f7`, s. 56(2) & (5)): on death or insolvency, transmission requires **NO Form SH-4**—only intimation of transmission with proof of title (`D20.1f3`). Upon death, the deceased's **estate remains liable** for unpaid calls until transmission/transfer is registered (`D20.3f5`). A legal representative may validly transfer the deceased's securities even without first becoming a registered member himself (`D20.3f7`, s. 56(5)); default under s. 56(1)–(5) attracts a fixed penalty of **₹50,000** on the company and every officer in default.
- **Other cessation modes** (`D20.3f4`): valid forfeiture, valid surrender, redemption of redeemable preference shares, buy-back (s. 68), NCLT order (s. 242), or winding up.

### Step 4: Refusal to Register Transfer and NCLT Appeal Windows (s. 58)
*Link:* What if the Board refuses to register a share transfer—how fast must they reply, and how long does the buyer have to appeal?
- **Private vs Public refusal** (`D20.3f3`, `D20.3f8`, `D20.3f9`):
  - **Private company (s. 58(1), (3)):** must send notice of refusal with reasons within **30 days** of delivery (`D20.3f3`). Transferee may appeal to NCLT within **30 days** of refusal notice, OR within **60 days** of delivery if no notice is sent (`D20.3f8`).
  - **Public company (s. 58(2), (4)):** securities are freely transferable (`D20.3f3`). If refused without sufficient cause within 30 days of delivery, transferee may appeal to NCLT within **60 days** of refusal, OR within **90 days** of delivery if no intimation is received (`D20.3f8`, `D20.3f9`).

### Step 5: Register of Members, Foreign Register, Index, and Evidence Value (ss. 88, 95)
*Link:* Where are all these memberships recorded, and what legal weight does the Register carry?
- **Mandatory registers** (`D20.4f1`, `D20.4f2`, `D20.4f3`, s. 88): every company must maintain a Register of Members (separately for equity and preference shares, resident and non-resident), plus registers of debenture-holders and other security holders (`D20.4f2`). A **foreign register** may be kept ONLY if authorised by the **Articles of Association** (`D20.4f1`). For demat shares, the depository's register & index of beneficial owners under s. 11 Depositories Act, 1996 is deemed the company's register (`D20.4f3`).
- **Index threshold & penalty** (`D20.4f7`, `D20.4f4`): Register of Members (Form MGT-1) must include an **index of names**, EXCEPT where the number of members is **less than 50** (`D20.4f7`). Failure to maintain the register attracts a civil monetary penalty of **₹3 lakh** on the company and **₹50,000** on every officer in default (`D20.4f4`—note 2020 Amendment decriminalised the old criminal fine).
- **Prima facie (not conclusive) evidence** (`D20.4f10`, s. 95): registers, indices, and annual return copies under ss. 88 and 94 are **prima facie evidence** (rebuttable, NOT conclusive proof!).

### Step 6: Rectification of Register (s. 59) and Closing the Register (s. 91)
*Link:* What if a name is wrongly omitted, or the company needs to freeze the register before paying dividends?
- **Rectification by NCLT** (`D20.4f6`, `D20.4f8`, s. 59): any aggrieved person/member may appeal to NCLT (or notified foreign court for foreign members) if a name is entered/omitted without sufficient cause or transfer registration is unnecessarily delayed (`D20.4f6`). NCLT may order registration within **10 days** or rectification plus damages; pending appeal does not bar transfer/voting unless NCLT suspends voting rights (`D20.4f8`).
- **Closing the Register of Members** (`D20.4f5`, `D20.4f9`, s. 91): company may close the register for an aggregate of **not more than 45 days in each year**, and **not more than 30 days at any one time**, after giving at least **7 days' previous notice** (or shorter SEBI notice for listed companies). Default attracts a penalty of **₹5,000 per day** subject to a **maximum of ₹1 lakh** on the company and every officer in default (`D20.4f9`).
- Cover exam questions `D20.4-1`, `D20.4-2`.

---

## 3. Depth Guide

- **Deep (High-Frequency & Top Traps):** Who CANNOT be a member (partnership firm except s. 8 company; minor on partly paid shares; HUF via Karta; subsidiary in holding co u/s 19), Closing Register of Members (max **30 days** at a stretch, **45 days** per year, **7 days** prior notice, ₹5,000/day max ₹1 lakh), Physical transfer (SH-4 within 60 days) vs Transmission (no SH-4).
- **Medium:** Three modes of becoming a member (s. 2(55)), NCLT appeal windows (Private 30/60 vs Public 60/90 days), Certificate delivery timelines (2m / 2m / 1m / 6m), Index exemption (< 50 members), Civil penalty for non-maintenance (₹3 lakh / ₹50,000), Prima facie evidence (s. 95).
- **Light:** Foreign register needs AoA authority, Legal representative transferring without registration (s. 56(5)), 2-week transferee notice on partly paid transferor-only application, Rectification 10-day order (s. 59).

---

## 4. Common Exam Confusions

1. **Partnership Firm as Member (`D20.2f5`, `D20.2f6`, `D20.2-5`–`D20.2-7`):** A partnership firm CANNOT be a member of an ordinary company in its firm name—EXCEPT in a **Section 8 (non-profit) company** under s. 8(3)!
2. **30 Days vs 45 Days Register Closure (`D20.4f5`, `D20.4-1`, `D20.4-2`):** **30 days** is the maximum continuous closure at **one single stretch**; **45 days** is the maximum **aggregate in a year** (with at least **7 days'** prior notice).
3. **Private vs Public NCLT Refusal Appeal Windows (`D20.3f8`, `D20.3f9`):** Private company = **30 days** from refusal notice (or **60 days** from delivery if no notice); Public company = **60 days** from refusal (or **90 days** from delivery if no notice).
4. **Subsidiary Holding Shares in Holding Company (`D20.2f1`, `D20.2f4`):** Allowed in 3 exceptions (legal rep, trustee, pre-existing shareholder), BUT a **pre-existing** subsidiary shareholder has **NO voting rights**, whereas legal rep/trustee holdings retain voting rights.
5. **Prima Facie Evidence (s. 95) vs Conclusive Proof (`D20.4f10`):** Under s. 95, the Register of Members is **prima facie** (rebuttable) evidence—NOT conclusive proof.

---

## 5. Mind Map

```text
Company Membership (D20)
├── Becoming a Member
│   ├── MoA subscriber: automatic
│   ├── Written agreement + Register
│   ├── Demat beneficial owner
│   └── Certs: 2m, 1m, 6m
├── Eligibility & Bars
│   ├── Minor: no partly paid
│   ├── Firm: only Sec 8 co
│   ├── HUF: in Karta's name
│   └── Subsidiary: 3 exceptions only
├── Exit & Refusal
│   ├── Transfer: SH-4 within 60d
│   ├── Transmission: no SH-4
│   ├── Private appeal: 30d / 60d
│   └── Public appeal: 60d / 90d
└── Register of Members
    ├── Index if >= 50 members
    ├── Foreign register: AoA needed
    ├── Close: 30d/time, 45d/year
    ├── Notice: 7 days prior
    └── Prima facie evidence only
```

---

## 6. Worked Sums (Basic Calculator)

**Problem (Register Closure Penalty u/s 91(2) & Days Left in Annual Cap):**
Mysuru Silk Weavers Ltd closes its Register of Members for 22 continuous days in June and later closes it again for 28 continuous days in November (without shortening either period), and in a separate year closes it without giving the mandatory 7-day notice for 25 days. Calculate: (a) how many days the company exceeded the 45-day annual aggregate cap in Year 1, and (b) the total statutory penalty on the company and one officer in default u/s 91(2) for the 25-day unnotified closure in Year 2.

- **Method A (Direct computation):**
  1. **Year 1 annual cap check:** Total closed days = `22 + 28 = 50 days`. Statutory annual cap = `45 days`. Excess = `50 − 45 = 5 days` (violation of s. 91(1), even though each stretch was ≤ 30 days).
  2. **Year 2 penalty u/s 91(2):** `₹5,000/day × 25 days = ₹1,25,000`, capped at the statutory maximum of **₹1,00,000** for the company and **₹1,00,000** for each officer in default (`₹2,00,000` combined for company + 1 officer).

- **Method B (Cap-threshold cross-check):**
  1. Days to hit ₹1,00,000 cap at ₹5,000/day = `1,00,000 ÷ 5,000 = 20 days`.
  2. Since `25 days > 20 days`, the cap of **₹1,00,000** applies to the company and **₹1,00,000** to the officer in default. (Matches Method A exactly.)

---

## 7. Case Study and Practice Questions

### Lawful 5-Mark Case Study (Fresh Scenario)
**Mysuru Silk Weavers Ltd** (a public company promoted by **Chandan Urs** and **Lakshmi Narasimhan**) has 65 members and holds a term loan from **Srirangapatna Urban Bank**. Four membership requests reach the Company Secretary:
1. **Chamundi Looms** (a partnership firm) applies to buy 1,000 equity shares in the firm's name.
2. **Mandya Yarns Pvt Ltd** (a wholly owned subsidiary of Mysuru Silk Weavers Ltd) already held 500 shares in Mysuru Silk Weavers Ltd before becoming a subsidiary and wants to vote on those 500 shares at the AGM.
3. A deceased member's legal representative submits a death certificate and succession proof requesting transmission of 400 partly paid shares, without attaching Form SH-4.
4. The Board refuses a separate public-share transfer without sufficient cause and sends no intimation at all for 45 days after delivery of SH-4.

1. **Can Chamundi Looms be registered as a member of Mysuru Silk Weavers Ltd in its partnership firm name?**
   - *Answer:* No. A partnership firm is not a separate legal person and cannot become a member of an ordinary company in its own name (partners must hold shares individually); the s. 8(3) exception applies only to Section 8 companies.
2. **Can Mandya Yarns Pvt Ltd keep its pre-existing 500 shares and vote on them?**
   - *Answer:* Under s. 19(1), it may keep the shares as a pre-existing shareholder, **but it CANNOT vote** on those 500 shares (unlike holdings as legal representative or trustee).
3. **Can the Company Secretary reject the transmission request for lack of Form SH-4, and who is liable for unpaid calls on those 400 partly paid shares until transmission is completed?**
   - *Answer:* No—under s. 56(2), transmission by operation of law requires NO Form SH-4. Until transmission/transfer is registered, the **deceased member's estate** remains liable for unpaid calls.
4. **Within how many days from delivery of SH-4 may the transferee in Request 4 appeal to NCLT?**
   - *Answer:* Within **90 days** of delivery of the transfer instrument (s. 58(4) for a public company when no refusal intimation is sent).

### 5 Past-Exam Style Questions on Untouched Points
1. **A private company has 38 members. Must its Register of Members (Form MGT-1) include an index of names?**
   - *Answer:* No. Under s. 88(2) read with Rule 6(1), an index of names is not required when the number of members is **less than 50**.
2. **A company wants to open a foreign register of members in Singapore, though its Articles of Association are silent on foreign registers. Is this permitted?**
   - *Answer:* No. Under s. 88(4), a foreign register can be maintained ONLY if authorised by the company's **Articles of Association**.
3. **Within what period must a company deliver share certificates after allotment of shares, and after receipt of a transfer deed?**
   - *Answer:* Within **2 months** of allotment of shares, and within **1 month** of receipt of the instrument of transfer/transmission intimation (s. 56(4)).
4. **A company fails to maintain its Register of Members under Section 88. What is the current statutory penalty on the company and each officer in default?**
   - *Answer:* Civil monetary penalty of **₹3 lakh** on the company and **₹50,000** on every officer in default (decriminalised under Companies Amendment Act, 2020).
5. **Can a Hindu Undivided Family (HUF) have shares registered in the collective name of the HUF?**
   - *Answer:* No. An HUF is not a juristic person for company membership; shares are registered in the name of its **Karta**.

---

## 8. Homework

Make a 4-row timeline card for D20: **Form SH-4 delivery (60 days)**, **Certificate delivery (2m / 1m / 6m)**, **Register closure (30d / 45d / 7d notice)**, and **NCLT refusal appeals (Private 30/60 vs Public 60/90)**.

---

## 9. Machine-Checked Coverage Table (D20)

```csv
lesson,step,fids,qids
D20,1,D20.1f1 D20.1f2 D20.1f4 D20.2f2 D20.2f3,
D20,2,D20.2f1 D20.2f4 D20.2f5 D20.2f6 D20.2f7 D20.2f8,D20.2-1 D20.2-2 D20.2-3 D20.2-4 D20.2-5 D20.2-6 D20.2-7 D20.2-8
D20,3,D20.1f3 D20.3f1 D20.3f2 D20.3f4 D20.3f5 D20.3f6 D20.3f7,
D20,4,D20.3f3 D20.3f8 D20.3f9,
D20,5,D20.4f1 D20.4f2 D20.4f3 D20.4f4 D20.4f7 D20.4f10,
D20,6,D20.4f5 D20.4f6 D20.4f8 D20.4f9,D20.4-1 D20.4-2
```

---

# D21 — What a member may see, ask and do

## 1. Goal and Opening

**Goal:** By the end of this class, you will know what registers and minutes a member can inspect, how beneficial ownership (s. 89) and SBO (s. 90) disclosures work, when limited liability breaks (s. 3A, List B), and every voting, proxy, EGM requisition, Special Resolution (3:1), and class-right rule under the Companies Act, 2013.

**Opening (Tumakuru Story):** Nagaveni's Tumakuru company now has outside investors and a preference shareholder. One shareholder walks in asking to inspect the Register of Members and the Board meeting minutes; another asks to send a proxy who wants to speak at the AGM; and Raghu asks how many votes are needed to pass a Special Resolution to shift the Register to Bengaluru. Priyanka at Kumaradhara Bank watches closely—especially the Significant Beneficial Ownership (SBO) register, which bankers check for KYC and ultimate control. Mr. Sadashiva sets down his cup: *"Owning a share gives you eyes, a voice, and a vote—but the Act draws sharp lines around each one."*

---

## 2. Teaching Steps

### Step 1: Where Registers Live, Free Inspection, Preservation, and Electronic Records (ss. 94, 119, 120)
*Link:* The shareholder asks to see the Register of Members and minute-books—where are they kept, and who pays?
- **Place of keeping registers & 2017 Amendment** (`D20.5f1`, `D20.5f3`, `D20.5f6`, s. 94(1)): kept at the registered office, OR at any other place in India where **more than 1/10th (>10%, NOT "at least 10%")** of total members reside, approved by **Special Resolution** (note `D20.5f4` RoC filing/notice context and `D20.5f6`: the 2017 Amendment **OMITTED** the old requirement to send a copy of the proposed special resolution to the Registrar in advance).
- **Free inspection vs paid copies & permanent preservation** (`D20.5f2`, `D20.5f4`, `D20.5f5`, `D20.5f9`): members, debenture-holders, and beneficial owners inspect and take extracts **free** during business hours (`D20.5f2`, `D20.5f4`); non-members pay a fee **not exceeding ₹50**; requested copies (paid even by members) must be supplied within **7 days** of fee deposit; the Register of Members must be preserved **PERMANENTLY** (debenture register/annual returns for 8 years, `D20.5f5`). Refusal carries **₹1,000/day up to ₹1 lakh** (`D20.5f2`), and the **Central Government** (not RBI/SEBI) may order immediate inspection/extracts u/s 94(5) (`D20.5f9`).
- **General meeting minutes (NOT Board minutes!) & electronic form** (`D20.5f7`, `D20.5f8`): general meeting minute-books (s. 119—NOT Board meeting minutes!) must be open to free member inspection for at least **2 hours** each business day; copies supplied within **7 working days**; refusal penalty **₹25,000** (company) and **₹5,000** (officer), with NCLT empowered to order immediate inspection (`D20.5f7`). Any statutory register/minutes may be maintained and inspected in **electronic form** u/s 120 (`D20.5f8`).

### Step 2: Member Liabilities — Minimum Members (s. 3A), List B Contributories (s. 285), and Personation (s. 57)
*Link:* Before looking at member powers, check when a member's shield of limited liability cracks or criminal liability hits.
- **Falling below minimum members** (`D20.6f3`, s. 3A): if members fall below **7 (public)** or **2 (private)** and the company carries on business for **more than 6 months**, every remaining member cognizant of the fact is **severally liable** for all debts contracted after those 6 months.
- **Past member (List B contributory)** (`D20.6f4`, s. 285(3)): in winding up, a past member who ceased membership **within 1 year** before commencement of winding up is liable to contribute if existing members (List A) cannot satisfy debts contracted before he left.
- **Calls in advance carry NO voting rights** (`D20.6f5`, s. 50): if authorised by Articles, a company may accept unpaid share capital in advance, but the member gets **NO voting rights** on the advance until actually called up.
- **Deceitful personation** (`D20.6f6`, s. 57): deceitfully personating as owner of any security/share warrant/coupon carries mandatory minimum imprisonment of **1 year (up to 3 years)** AND mandatory minimum fine of **₹1 lakh (up to ₹5 lakh)**.

### Step 3: Beneficial Interest (s. 89) and Significant Beneficial Ownership — SBO (s. 90)
*Link:* Priyanka asks who really controls the shares behind a nominee name—enter ss. 89 and 90.
- **Declaration of beneficial interest** (`D20.6f1`, `D20.6f7`, `D20.6f8`, s. 89): a registered member not holding beneficial interest (and the beneficial owner) must declare particulars/changes to the company within **30 days**, and the company files **Form MGT-6** with RoC within **30 days** (`D20.6f7`). Failure bars enforcement of any right in those shares (s. 89(8), `D20.6f1`, `D20.6f7`). Penalties (2020 Amendment, `D20.6f8`): failure to declare = **₹50,000 + ₹200/day (max ₹5 lakh)**; company failure to file = **₹1,000/day (max ₹5 lakh company / ₹2 lakh officer)**.
- **Significant Beneficial Owner — SBO** (`D20.6f9`, s. 90): an individual holding indirectly (or together with direct holdings) **≥10%** of shares/voting rights/dividend (25% in Act) or significant influence/control must declare SBO status to the company (which maintains an SBO register and files with RoC); failure can trigger NCLT restrictions on share transfer/voting.

### Step 4: Core Statutory Rights, Voting Rights, and Restrictions (ss. 47, 106, 136, 241)
*Link:* Now look at what a compliant member CAN do—receive financials, vote, and seek NCLT protection.
- **Management vs Member rights** (`D20.7f3`, `D20.7f4`): general management vests in the **Board of Directors** (s. 179(1)), not individual members; members' statutory rights include receiving audited financial statements at least **21 days before the AGM** (s. 136), applying to NCLT against oppression/mismanagement (ss. 241/244), voting by show of hands (1 vote per member present in person, s. 107), and demanding a poll (s. 109).
- **Equity vs Preference voting** (`D20.6f2`, `D20.7f5`, s. 47): every equity shareholder votes on every resolution proportional to paid-up equity capital (`D20.6f2`). Preference shareholders vote ONLY on resolutions directly affecting their rights, winding up, or repayment/reduction of capital—**EXCEPT** if preference dividend remains **unpaid for 2 years or more**, they get the right to vote on **ALL resolutions** (`D20.7f5`).
- **Only two grounds to restrict voting** (`D20.6f10`, s. 106): Articles may restrict a member's voting rights ONLY for (1) unpaid calls/sums presently payable, or (2) company's exercise of lien; on a poll, a member with multiple votes need not use all votes or cast them all the same way.

### Step 5: Voting Mechanics — Show of Hands, E-Voting, Poll, and Special Resolution (3:1)
*Link:* How are votes actually counted at the meeting, and what is the exact threshold for a Special Resolution?
- **Show of hands & Chairman's conclusive declaration** (`D20.7f13`, s. 107): resolutions are decided by show of hands unless a poll is demanded or voting is electronic; the Chairman's declaration entered in the minutes is **conclusive evidence** of passing or non-passing.
- **E-voting** (`D20.7f14`, s. 108 & Rule 20): mandatory for **listed companies** and companies with **≥1,000 members**.
- **Demand for a poll** (`D20.7f15`, s. 109): ordered by Chairman suo motu OR demanded by members (in person or proxy) holding **≥1/10th of total voting power** OR shares with aggregate paid-up value **≥₹5 lakh**. Poll on adjournment or Chairman appointment must be taken **forthwith**; any other poll within **48 hours**.
- **Special Resolution (3:1 / ≥75% rule)** (`D20.7f19`, s. 114(2)): requires (a) intention specified in notice, (b) due notice given, and (c) votes cast in favour **not less than 3 times** the votes cast against (**3:1 ratio**, i.e., **≥75%** of votes cast, excluding abstentions).
- Cover exam questions `D20.7-1`, `D22.13-3`.

### Step 6: Proxies, EGM Requisition, Circulation of Resolutions, and Representatives (ss. 100, 105, 111–113)
*Link:* What if a member cannot attend in person, or wants to force a meeting or put an item on the agenda?
- **Proxies** (`D20.7f2`, `D20.7f11`, `D20.7f12`, s. 105): any member may appoint a proxy (need not be a member); proxy **cannot speak** and votes **only on a poll** (not show of hands); cannot act for **more than 50 members** (and prescribed 10% share cap); proxy rules don't apply to companies without share capital unless Articles allow (`D20.7f11`). Articles cannot require deposit **more than 48 hours** before the meeting; members may inspect lodged proxies from **24 hours before** until conclusion by giving **≥3 days' prior written notice**; selective company-paid proxy invitations carry a **₹50,000** penalty (`D20.7f12`).
- **EGM requisition** (`D20.7f1`, `D20.7f10`, s. 100): members holding **≥1/10th** of paid-up voting capital/power can requisition an EGM. Board must proceed within **21 days** to call the EGM for a day within **45 days** of receipt; failing which requisitionists may call and hold it themselves within **3 months** of the requisition date, recovering reasonable expenses from the company (deducted from defaulting directors' fees, `D20.7f10`).
- **Circulating members' resolutions/statements** (`D20.7f16`, s. 111): members meeting the 1/10th threshold may requisition circulation of a resolution (deposited **≥6 weeks** before meeting) or statement (**≥2 weeks** before meeting) with expenses; default carries **₹25,000** penalty.
- **President/Governor & Corporate representatives** (`D20.7f17`, `D20.7f18`, ss. 112–113): a representative appointed by the President/Governor (s. 112) or authorised by a body corporate's Board resolution (s. 113) is **deemed to be a member** (NOT a proxy!) and can speak, vote on show of hands, and appoint a proxy/use postal ballot.

### Step 7: Variation of Class Rights (s. 48), Nomination (s. 72), and NCLT Enforcement (s. 58)
*Link:* Close with three special member shields—protecting class rights, nominating an heir, and enforcing NCLT transfer orders.
- **Variation of class rights & 10% dissent** (`D20.7f6`, `D20.7f7`, s. 48): requires written consent of holders of **≥3/4ths** of issued shares of that class OR a Special Resolution at a separate class meeting (plus 3/4ths consent of any other affected class, `D20.7f6`). Dissenting holders of **≥10%** of issued shares of that class may apply to NCLT within **21 days** to cancel the variation; variation takes no effect until confirmed, and NCLT's order must be filed with RoC within **30 days** (`D20.7f7`).
- **Nomination of securities** (`D20.7f9`, s. 72): any security holder (or all joint holders together) may nominate a person to whom securities vest on death notwithstanding any will/testamentary disposition; if nominee is a minor, holder may appoint a person to take entitlement during minority.
- **NCLT s. 58 transfer enforcement** (`D20.7f8`): NCLT may direct registration within **10 days** of order or rectification + damages; contravening NCLT's order carries **1 to 3 years** imprisonment and **₹1 lakh to ₹5 lakh** fine; contracts restricting transfer in a public company remain enforceable as a contract (s. 58(2) proviso).

---

## 3. Depth Guide

- **Deep (High-Frequency & Top Traps):** Special Resolution **3:1 / ≥75%** votes-cast rule (abstentions excluded, s. 114(2)), Preference shareholders voting on ALL resolutions after **2+ years** unpaid dividend (s. 47(2)), Proxy limits (no speaking, poll only, max 50 members, 48-hour cap), EGM requisition (1/10th, Board 21d/45d, requisitionists 3m), Keeping Register outside registered office (>10% members + Special Resolution, 2017 Amendment dropped advance RoC copy), General meeting minutes vs Board minutes (s. 119).
- **Medium:** Sec 3A (>6 months below 7/2 members), List B contributory (1 year), Beneficial interest (30d/30d, MGT-6) & SBO (≥10%), Poll demand (1/10th or ₹5 lakh paid-up; forthwith vs 48h), Class-right variation (3/4ths consent; ≥10% dissent within 21d), Corporate/President representative ≠ proxy (ss. 112–113).
- **Light:** Calls in advance no voting rights (s. 50), Personation penalty (s. 57), Circulation of resolutions (6w/2w, s. 111), Nomination overriding will (s. 72), Electronic records (s. 120), Register of Members permanent preservation & ₹50 non-member fee.

---

## 4. Common Exam Confusions

1. **Special Resolution: 3:1 of Votes Cast (Not Total Shareholding!) (`D20.7f19`, `D20.7-1`, `D22.13-3`):** Abstentions are **excluded**—votes cast in favour must be at least **3 times** votes cast against (≥75% of votes cast).
2. **Corporate Representative (s. 113) vs Proxy (s. 105) (`D20.7f11`, `D20.7f18`):** A proxy CANNOT speak and CANNOT vote on a show of hands; a body corporate's Board-authorised representative under s. 113 (and President/Governor representative u/s 112) is **deemed a member** and CAN speak, vote on show of hands, and even appoint a proxy.
3. **General Meeting Minutes vs Board Minutes Inspection (`D20.5f7`):** Section 119 gives members free inspection (≥2 hours/business day) of **general meeting** minute-books ONLY—NOT Board meeting minutes!
4. **Calls in Advance & Voting Rights (`D20.6f5`):** Paying uncalled capital in advance does **NOT** increase voting rights until the amount is actually called up (s. 50(2)).
5. **Central Government vs NCLT for Refused Inspection (`D20.5f9`, `D20.5f7`):** For refusal of inspection of **statutory registers/annual returns** (s. 94(5)), the **Central Government** orders immediate inspection; for refusal of **general meeting minutes** (s. 119(4)), **NCLT** orders immediate inspection.

---

## 5. Mind Map

```text
Member Rights & Duties (D21)
├── Inspection & Registers
│   ├── >10% members + SR to shift
│   ├── Free for members; <=₹50 others
│   ├── Register preserved permanently
│   ├── GM minutes only (2 hrs/day)
│   └── CG orders s.94; NCLT s.119
├── Liabilities & Disclosures
│   ├── Sec 3A: >6m below 7/2
│   ├── List B: left within 1 yr
│   ├── Calls in advance: no vote
│   ├── Sec 89: 30d + MGT-6
│   └── SBO (s.90): >=10% indirect
├── Voting & Meetings
│   ├── Equity: all; Pref: 2yr unpaid
│   ├── Special Res: 3:1 (>=75% cast)
│   ├── Poll: 1/10th or ₹5L paid-up
│   ├── Proxy: no speak, poll, <=50
│   ├── EGM: 1/10th, 21d/45d/3m
│   └── Corp/Pres rep = member
└── Special Shields
    ├── Class rights: 3/4th; 10% dissent
    ├── Nomination overrides will
    └── E-voting: listed / >=1,000
```

---

## 6. Worked Sums (Basic Calculator)

**Problem (Special Resolution 3:1 Check u/s 114(2) & EGM Requisition Threshold u/s 100):**
Mangaluru Marine Foods Ltd has ₹2,00,00,000 paid-up equity voting share capital (20,00,000 shares of ₹10 each). At a general meeting, 1,20,000 valid votes are cast on a Special Resolution: 88,000 in favour, 32,000 against, and 40,000 abstentions. Separately, a group of shareholders holding 1,80,000 equity shares wants to requisition an EGM. Calculate: (a) whether the Special Resolution passes, and (b) how many additional shares the group needs to validly requisition an EGM.

- **Method A (Ratio & threshold method):**
  1. **Special Resolution check (abstentions excluded):** Ratio of favour to against = `88,000 ÷ 32,000 = 2.75`. Required ratio = `3.0` (`32,000 × 3 = 96,000` votes needed in favour). Since `88,000 < 96,000`, the Special Resolution **FAILS** (short by `96,000 − 88,000 = 8,000` votes).
  2. **EGM requisition check (1/10th of paid-up voting capital):** Required = `20,00,000 × 0.10 = 2,00,000 shares`. Group holds `1,80,000 shares`. Additional shares needed = `2,00,000 − 1,80,000 = 20,000 shares`.

- **Method B (Percentage cross-check):**
  1. Votes cast = `88,000 + 32,000 = 1,20,000` (40,000 abstentions ignored). Share in favour = `(88,000 ÷ 1,20,000) × 100 = 73.33% < 75%` → **FAILS**.
  2. Group's voting share = `(1,80,000 ÷ 20,00,000) × 100 = 9.0% < 10%`; shortfall = `1.0% × 20,00,000 = 20,000 shares`. (Matches Method A exactly.)

---

## 7. Case Study and Practice Questions

### Lawful 5-Mark Case Study (Fresh Scenario)
**Mangaluru Marine Foods Ltd** (an unlisted public company with 1,200 members and ₹1,00,00,000 paid-up share capital, banking with **Netravathi Commercial Bank**) holds its AGM chaired by MD **Rohan Alva**. Four issues arise:
1. Preference shareholder **Shobha Prabhu**, whose preference dividend has not been paid for the past 3 consecutive years, demands to vote on an ordinary resolution appointing a new director.
2. **Karwar Logistics Pvt Ltd** (holding 12% equity) sends its Board-authorised representative, who asks to speak on the resolution and vote on a show of hands.
3. Equity shareholder **Divya Shetty** requests free inspection of the **Board meeting minute-book** under s. 119.
4. Equity shareholder **Naveen Pai** holds ₹6,00,000 paid-up equity shares (6% of total voting power) and demands a poll on the appointment of an auditor.

1. **Can Shobha Prabhu legally vote on the ordinary resolution appointing a director?**
   - *Answer:* Yes. Under s. 47(2), when preference dividend remains unpaid for **2 years or more**, preference shareholders acquire the right to vote on **all** resolutions placed before the company.
2. **Can Karwar Logistics Pvt Ltd's Board-authorised representative speak and vote on a show of hands?**
   - *Answer:* Yes. Under s. 113, a body corporate's Board-authorised representative is deemed a member (not a proxy) and enjoys all member rights including speaking and voting on a show of hands.
3. **Is Mangaluru Marine Foods Ltd obliged to let Divya Shetty inspect the Board meeting minute-book u/s 119?**
   - *Answer:* No. Section 119 grants members a right to inspect **general meeting** minute-books only, not Board meeting minutes.
4. **Is Naveen Pai's demand for a poll valid even though he holds less than 1/10th of voting power?**
   - *Answer:* Yes. Under s. 109(1)(a), a poll may be demanded by members holding ≥1/10th of total voting power **OR** shares with aggregate paid-up value of **at least ₹5 lakh** (Naveen holds ₹6,00,000).

### 5 Past-Exam Style Questions on Untouched Points
1. **A public company drops to 5 members and continues trading for 8 months with all 5 members knowing the fact. What is their liability for debts contracted in Months 7 and 8?**
   - *Answer:* Under s. 3A, every remaining cognizant member is **severally liable** for all company debts contracted after the 6-month grace period.
2. **A company wants to keep its Register of Members in Pune, where exactly 10% of its members reside. Is that permissible under Section 94(1)?**
   - *Answer:* No. Section 94(1) requires **more than 1/10th (>10%)** of total members to reside at that place, approved by Special Resolution.
3. **How many days before a meeting can a company's Articles require proxy instruments to be deposited, and what is the maximum number of members one proxy can represent?**
   - *Answer:* Articles cannot require deposit **more than 48 hours** before the meeting; one proxy cannot act for **more than 50 members** (and prescribed 10% share cap, s. 105).
4. **Holders of 12% of a share class dissent from a 3/4ths class-right variation. Within how many days may they apply to NCLT to cancel the variation?**
   - *Answer:* Within **21 days** of the consent or resolution (s. 48(2); threshold ≥10%).
5. **A shareholder leaves all his shares to his brother in a registered will, but earlier filed a valid Section 72 nomination in favour of his daughter. Who gets the shares on his death?**
   - *Answer:* The **nominee (his daughter)**—under s. 72, securities vest in the nominee to the exclusion of all others notwithstanding any testamentary disposition.

---

## 8. Homework

Write a 3-column comparison table contrasting **Proxy (s. 105)**, **Corporate Representative (s. 113)**, and **Preference Shareholder (s. 47(2))** on: (1) Can speak?, (2) Vote on show of hands?, and (3) Vote on all resolutions?

---

## 9. Machine-Checked Coverage Table (D21)

```csv
lesson,step,fids,qids
D21,1,D20.5f1 D20.5f2 D20.5f3 D20.5f4 D20.5f5 D20.5f6 D20.5f7 D20.5f8 D20.5f9,
D21,2,D20.6f3 D20.6f4 D20.6f5 D20.6f6,
D21,3,D20.6f1 D20.6f7 D20.6f8 D20.6f9,
D21,4,D20.6f2 D20.6f10 D20.7f3 D20.7f4 D20.7f5,
D21,5,D20.7f13 D20.7f14 D20.7f15 D20.7f19,D20.7-1 D22.13-3
D21,6,D20.7f1 D20.7f2 D20.7f10 D20.7f11 D20.7f12 D20.7f16 D20.7f17 D20.7f18,
D21,7,D20.7f6 D20.7f7 D20.7f8 D20.7f9,
```

---

# D22 — The invitation to the public: the prospectus

## 1. Goal and Opening

**Goal:** By the end of this class, you will distinguish all five types of prospectus (Full, Red Herring, Shelf, Deemed, Abridged), master every statutory deadline (3 days RHP, 90 days validity, 1-year shelf, 15-day refund, 5% application money, 30-day minimum subscription), and apply both criminal (ss. 34, 36, 38, 447) and civil (s. 35) liability rules for misstatements—including bank-loan fraud under s. 36(c).

**Opening (Tumakuru Story):** Nagaveni's Tumakuru coconut-oil enterprise has now grown into a public limited company preparing for its first public issue to fund a modern refinery. Raghu wants to circulate a glossy brochure promising "guaranteed triple returns," while the merchant banker hands Priyanka at Kumaradhara Bank a **Red Herring Prospectus** with a blank final share price and asks the branch to open a separate scheduled-bank escrow account for IPO application monies. Mr. Sadashiva taps the draft brochure: *"Once you invite the public's money, every word in that booklet is a legal promise—and a single lie can trigger Section 447 fraud."*

---

## 2. Teaching Steps

### Step 1: Public vs Private Offers, Regulator Split, and Definition of Prospectus (ss. 2(70), 23–24, 29)
*Link:* Nagaveni's company wants to raise public capital—who is allowed to issue a prospectus, who regulates it, and in what form must shares be issued?
- **Public vs Private offer routes** (`D21.1f10`, `D21.1f11`, s. 23): a **public company** may issue via public offer (prospectus), private placement, or rights/bonus issue; a **private company** CANNOT make a public offer (only rights, bonus, or private placement). Under s. 23(3)–(4) (2020 Amendment, notified 30 Oct 2023), prescribed Indian public companies may directly list on permitted foreign exchanges (e.g., GIFT IFSC, `D21.1f11`).
- **SEBI vs Central Government** (`D21.1f12`, s. 24): **SEBI** administers Chapters III, IV, and s. 127 for **listed or intending-to-be-listed** companies; the **Central Government** administers all other companies.
- **Prospectus definition & mandatory demat** (`D21.1f3`, `D21.1f21`): prospectus (s. 2(70)) includes any document described/issued as a prospectus, including RHP, shelf prospectus, notice, circular, or advertisement inviting public offers (`D21.1f3`). Every public offer—and prescribed unlisted companies including non-small private companies u/s 29(1A)—must issue securities **only in dematerialised form** (`D21.1f21`).

### Step 2: Contents, Dating, 90-Day Validity, Expert Consent, Advertisements, and Object Variation (ss. 26–27, 30)
*Link:* Before printing the prospectus, what must it contain, when does it expire, and can the company change how it spends IPO money?
- **Dated, signed, RoC filing & 90-day shelf life** (`D21.1f4`, `D21.1f14`, `D21.1f15`, `D21.1f17`, s. 26): must be dated (deemed publication date), signed, and a signed copy delivered to RoC on or before publication; **NOT valid if issued more than 90 days** after delivery to RoC (`D21.1f4`, `D21.1f15`). Rights issues to existing members/debenture-holders and uniform quoted issues are exempt from s. 26(1) (`D21.1f14`). Contravention carries a fine of **₹50,000 to ₹3 lakh** on the company and every knowing party (imprisonment omitted by 2020 Amendment, `D21.1f17`).
- **Expert's statement** (`D21.1f16`, s. 26(5)): cannot be included unless the expert is independent (not engaged/interested in formation, promotion, or management) AND gave written consent not withdrawn before delivery to RoC.
- **Prospectus advertisements & varying objects** (`D21.1f22`, `D21.1f18`, `D21.1f19`): every prospectus advertisement must state MoA objects, member liability, share capital, MoA signatories & subscribed shares, and capital structure (`D21.1f22`, s. 30). Varying objects/contracts in a prospectus requires a **Special Resolution** + notice in **two newspapers** (1 English, 1 vernacular) (`D21.1f18`, s. 27), dissenting shareholders get a promoter **exit offer**, and IPO money can **NEVER** be used to buy/trade equity shares of another listed company (`D21.1f19`).

### Step 3: Special Prospectus Types — Red Herring (s. 32), Shelf (s. 31), Deemed (s. 25), OFS (s. 28), Abridged (s. 33)
*Link:* Now unpack the five specialised prospectuses examiners test repeatedly!
- **Red Herring Prospectus (RHP — TOP EXAM TOPIC!)** (`D21.1f6`, `D21.1f24`, `D21.1f30`, s. 32):
  - Omits complete particulars of **quantum (number) or price** of securities—used in book-building IPOs (with a price band) for price discovery (`D21.1f6`, `D21.1f30`).
  - Must be filed with RoC **at least 3 days PRIOR** to opening of the subscription list and offer (`D21.1f6`—explicitly flag two wrong recalled keys: `D21.1-2` alternate "within 3 days" and `D21.1-6` "30 days"!).
  - Carries the **same legal obligations** as a full prospectus; variations must be highlighted, and upon **closing** of the offer, the final prospectus (total capital raised + closing price) is filed with RoC and SEBI (`D21.1f24`, `D21.1f30`).
- **Shelf Prospectus** (`D21.1f1`, `D21.1f2`, `D21.1f5`, `D21.1f23`, s. 31): eligible SEBI-specified classes may file a shelf prospectus valid for **up to 1 year from the date of opening of the first offer** (NOT date of filing!). Subsequent offers need only an **Information Memorandum** disclosing new charges and financial changes (`D21.1f23`); applicants who withdraw after changes must be refunded within **15 days** (`D21.1f2`).
- **Deemed Prospectus & Offer for Sale (OFS)** (`D21.1f8`, `D21.1f9`, `D21.1f13`, `D21.1f20`):
  - **Deemed Prospectus (s. 25):** document offering allotted securities to the public—presumed if offered **within 6 months** of allotment OR **before whole consideration is received** (`D21.1f8`, `D21.1f9`); must disclose net consideration and inspection details, signed by 2 directors or ≥1/2 of partners (`D21.1f13`).
  - **OFS by existing members (s. 28):** members consulting the Board offer shares to the public; offer document is deemed a company prospectus, and selling members collectively authorise the company and reimburse expenses (`D21.1f20`).
- **Abridged Prospectus** (`D21.1f8`, `D21.1f25`, s. 33): must accompany every public application form (exempt: bona fide underwriting invitations or non-public offers); full prospectus must be furnished on request before closing; default penalty **₹50,000 per default** (`D21.1f25`).
- Cover exam questions `D21.1-1`, `D21.1-2`, `D21.1-3`, `D21.1-4`, `D21.1-5`, `D21.1-6`, `D21.1-7`, `D21.1-8`, `D21.1-9`, `D21.1-10`, `D21.1-11`, `D21.1-12`, `D21.1-13`.

### Step 4: Minimum Subscription, Allotment Return, Listing, and Separate Bank Account (ss. 39–40)
*Link:* Once investors apply, when can the company legally allot shares—and where must Priyanka hold the IPO money?
- **Minimum subscription & 5% application money** (`D21.1f7`, `D21.1f26`, `D21.1f27`, s. 39): no public allotment unless minimum subscription stated in prospectus is received; application money must be **at least 5% of nominal amount** (or higher SEBI rate); if minimum subscription is not received within **30 days** of prospectus issue, monies must be refunded (`D21.1f7`, `D21.1f26`). Company must file return of allotment (**Form PAS-3**) with RoC; refund/filing default attracts **₹1,000/day or ₹1 lakh, whichever is less** (`D21.1f27`).
- **Stock exchange listing & separate scheduled bank account** (`D21.1f28`, `D21.1f29`, s. 40): company must apply to ≥1 recognised stock exchange before the public offer, name them in the prospectus, and keep ALL application monies in a **separate bank account in a scheduled bank** (`D21.1f28`). Default attracts a fine of **₹5 lakh to ₹50 lakh** (company) and **₹50,000 to ₹3 lakh** (officer; imprisonment omitted in 2020, `D21.1f29`).

### Step 5: Criminal Liability for Misstatements (s. 34) and Section 447 Fraud
*Link:* Now return to Raghu's "guaranteed triple returns" brochure—what happens criminally if a prospectus lies?
- **Criminal liability u/s 34 → s. 447** (`D21.2f1`, `D21.2f2`, `D21.2f3`, `D21.2f8`): every person authorising a prospectus containing an untrue/misleading statement or omission is criminally liable for **fraud under s. 447** (`D21.2f1`, `D21.2f3`).
- **Section 447 punishment tiers** (`D21.2f2`): for fraud of **₹10 lakh or 1% of turnover (whichever is lower)** or more: **6 months to 10 years** imprisonment (**minimum 3 years** if public interest involved) + fine **1× to 3×** fraud amount; smaller fraud with no public interest: up to 5 years, or fine up to ₹50 lakh, or both.
- **Defences to criminal liability** (`D21.2f8`, s. 34 proviso): escapes criminal liability if he proves the statement/omission was **immaterial**, OR he had **reasonable grounds to believe** (and did believe up to issue) that it was true or necessary.

### Step 6: Civil Liability (s. 35), Defences, Unlimited Fraud Liability, and *Peek v. Gurney*
*Link:* Beyond criminal prosecution, who pays back investors who lost money—and can secondary-market buyers sue?
- **Civil compensation & *Peek v. Gurney* (1873)** (`D21.2f4`, `D21.2f7`): company, directors, promoters, and experts are civilly liable to compensate subscribers who suffer loss (`D21.2f4`). Under ***Peek v. Gurney* (1873)** (`D21.2f7`), a prospectus is addressed to **original subscribers (allottees)**, so a subsequent purchaser on the **secondary market** ordinarily has NO remedy unless specifically intended to induce secondary buyers.
- **Civil defences & unlimited fraud liability** (`D21.2f9`, `D21.2f10`): under s. 35(2), a person escapes civil liability if he withdrew consent before issue, OR prospectus was issued without his knowledge/consent and he gave reasonable public notice forthwith, OR (2017 Amendment) he had reasonable grounds to believe an expert's statement was true (`D21.2f9`). However, if issued with **intent to defraud**, every person under s. 35(1) is personally liable **without any limitation of liability** (`D21.2f10`, s. 35(3)).

### Step 7: Fraudulent Inducement of Bank Credit (s. 36), Class Action (s. 37), and Fictitious Applications (s. 38)
*Link:* Close with three banker-critical anti-fraud weapons directly tied to Chapter III.
- **Fraudulent inducement — includes bank loans!** (`D21.2f5`, `D21.2f11`, s. 36): knowingly or recklessly making false/misleading statements/forecasts or concealing material facts to induce investment—**OR to obtain credit facilities from any bank or financial institution (s. 36(c))!**—is punishable under **s. 447**.
- **Class / representative action** (`D21.2f6`, s. 37): any affected person, group of persons, or association of persons may file a class/representative suit under ss. 34, 35, or 36.
- **Fictitious or multiple applications** (`D21.2f12`, s. 38): applying for securities in a fictitious name or making multiple applications in different name combinations attracts **s. 447** liability, must be prominently reproduced in every prospectus/application form, and the Court may order **disgorgement** of gains credited to IEPF.

---

## 3. Depth Guide

- **Deep (Very High Exam Frequency & Top Traps):** Red Herring Prospectus (omits quantum/price; filed **≥3 days PRIOR** to opening; book-building; final prospectus filed on closing with RoC & SEBI), Shelf Prospectus (**1 year from opening of first offer**, Information Memorandum, **15-day refund**), Prospectus validity (**90 days** from RoC delivery), Deemed Prospectus (6 months / unpaid consideration), Abridged Prospectus (s. 33), Minimum subscription (30d) & **5% nominal** application money, Separate scheduled bank account (s. 40), Section 447 fraud tiers & bank-credit inducement (s. 36(c)).
- **Medium:** *Peek v. Gurney* (1873) secondary-market limit, Criminal/Civil defences (ss. 34–35) & unlimited fraud liability (s. 35(3)), Variation of objects (Special Resolution + 2 newspapers + exit offer + no buying listed equity), Decriminalised fines u/ss. 26 & 40, Class action (s. 37) & fictitious applications (s. 38).
- **Light:** Direct overseas listing u/s 23(3)–(4) (GIFT IFSC), SEBI vs Central Govt split (s. 24), Expert independence (s. 26(5)), OFS by existing members (s. 28), Prospectus advertisement contents (s. 30), Mandatory demat including non-small private companies (s. 29(1A)).

---

## 4. Common Exam Confusions

1. **RHP Filing Window: "At Least 3 Days PRIOR" (Not "Within 3 Days" or "30 Days") (`D21.1f6`, `D21.1-2`, `D21.1-6`):** Under s. 32(2), RHP must be filed with RoC **at least 3 days prior** to opening of the subscription list and offer.
2. **Shelf Prospectus 1-Year Clock (`D21.1f1`, `D21.1f5`, `D21.1-3`):** Counted from the **date of opening of the FIRST offer**—NOT the date of filing with RoC!
3. **5% Application Money Basis (`D21.1f7`, `D21.1f26`):** Under s. 39(2), minimum application money is **5% of the NOMINAL (face) value** (or higher percentage specified by SEBI)—not 5% of issue price.
4. **Section 36(c) Covers Bank Credit Facilities (`D21.2f5`, `D21.2f11`):** Section 36 is NOT limited to IPO shares—knowingly/recklessly making false statements or concealing facts to obtain **credit facilities from a bank or FI** is punishable as **s. 447 fraud**!
5. ***Peek v. Gurney* (1873) Secondary-Market Buyer (`D21.2f7`):** A buyer who purchases shares on the secondary stock market ordinarily CANNOT sue for a prospectus misstatement—only original subscribers/allottees can.

---

## 5. Mind Map

```text
Prospectus (Companies Act, D22)
├── Core Rules & Filing
│   ├── Public co only; demat
│   ├── Dated, signed, 90d validity
│   ├── Expert: independent + consent
│   ├── Vary objects: SR + 2 papers
│   └── No buying listed equity
├── 5 Prospectus Types
│   ├── RHP: no price/qty, >=3d prior
│   ├── Shelf: 1 yr from 1st offer
│   ├── Deemed: <=6m or unpaid
│   ├── OFS (s.28): member sale
│   └── Abridged: with every form
├── Allotment & Bank
│   ├── Min subscription in 30d
│   ├── App money >=5% nominal
│   ├── Separate scheduled bank a/c
│   └── Return of allotment: PAS-3
└── Misstatement & Fraud
    ├── Criminal: s.34 -> s.447
    ├── Civil: s.35; Peek v. Gurney
    ├── Fraud intent: unlimited liability
    ├── Bank loan lie: s.36(c)
    └── Class suit (s.37); fake apps (s.38)
```

---

## 6. Worked Sums (Basic Calculator)

**Problem (Minimum Application Money u/s 39(2) & Section 447 Fraud Fine Range):**
Vijayawada Agro Tech Ltd issues 10,00,000 equity shares of face (nominal) value ₹10 each at an issue price of ₹60 per share (₹50 premium). Separately, a promoter commits a prospectus fraud of ₹40,00,000 involving public interest (company turnover is ₹50,00,00,000). Calculate: (a) statutory minimum application money per share and total minimum application money under s. 39(2) (ignoring higher SEBI norms), and (b) whether the ₹40,00,000 fraud crosses the s. 447 threshold, plus the statutory minimum and maximum fine under s. 447.

- **Method A (Direct computation):**
  1. **Minimum application money u/s 39(2) (5% of NOMINAL value ₹10):** `10 × 0.05 = ₹0.50 per share`. Total across 10,00,000 shares = `10,00,000 × 0.50 = ₹5,00,000`.
  2. **Section 447 threshold check:** Lower of `₹10,00,000` or `1% of ₹50,00,00,000 (₹50,00,000)` = `₹10,00,000`. Since `₹40,00,000 ≥ ₹10,00,000`, full s. 447 tier applies (imprisonment **3 to 10 years** because public interest is involved).
  3. **Section 447 fine range (1× to 3× fraud amount):** Minimum fine = `40,00,000 × 1 = ₹40,00,000`; Maximum fine = `40,00,000 × 3 = ₹1,20,00,000`.

- **Method B (Cross-check):**
  1. Total nominal value = `10,00,000 × 10 = ₹1,00,00,000`; `5% of ₹1,00,00,000 = ₹5,00,000`.
  2. Fine spread = `3× − 1× = 2× = ₹80,00,000`; `40,00,000 + 80,00,000 = ₹1,20,00,000`. (Matches Method A exactly.)

---

## 7. Case Study and Practice Questions

### Lawful 5-Mark Case Study (Fresh Scenario)
**Vijayawada Agro Tech Ltd** (director **Subbarao Naidu**, CFO **Anitha Chowdary**) prepares a book-building IPO of equity shares and opens its IPO escrow account with **Amaravati Mercantile Bank**.
1. The company files a **Red Herring Prospectus** with the Registrar of Companies on **10 March** and opens the subscription list on **12 March** (2 days later).
2. Independent valuer **Murali Krishna** gives written consent to include his valuation report, which is not withdrawn before RoC delivery.
3. After IPO allotment, investor **Sridhar Varma** buys 5,000 shares of Vijayawada Agro Tech Ltd on the secondary stock exchange three months later, then discovers an innocent misstatement in the IPO prospectus and sues the company for civil damages.
4. Separately, CFO Anitha Chowdary knowingly submits fabricated financial projections to Amaravati Mercantile Bank to obtain a ₹5,00,00,000 working-capital credit facility.

1. **Did Vijayawada Agro Tech Ltd comply with Section 32(2) in filing the Red Herring Prospectus?**
   - *Answer:* No. Under s. 32(2), an RHP must be filed with the Registrar **at least 3 days prior** to the opening of the subscription list and offer (filing on 10 March for a 12 March opening is only 2 days).
2. **Was Murali Krishna's valuation report lawfully included in the prospectus under Section 26(5)?**
   - *Answer:* Yes—he is independent (not engaged/interested in formation, promotion, or management) and gave written consent not withdrawn before RoC delivery.
3. **Can secondary-market buyer Sridhar Varma recover civil damages for the prospectus misstatement?**
   - *Answer:* Ordinarily no. Under ***Peek v. Gurney* (1873)**, a prospectus is addressed to original subscribers/allottees, not subsequent secondary-market purchasers.
4. **Can Amaravati Mercantile Bank invoke Section 36 read with Section 447 against CFO Anitha Chowdary even though her false projections were for a bank loan and not an IPO?**
   - *Answer:* Yes. Under **s. 36(c)**, knowingly or recklessly making false/misleading statements or forecasts to induce any agreement for obtaining **credit facilities from a bank or financial institution** is punishable as **s. 447 fraud**.

### 5 Past-Exam Style Questions on Untouched Points
1. **A public company delivers a signed prospectus to the Registrar on 1 January and publishes it to the public on 15 April (104 days later). Is the prospectus valid?**
   - *Answer:* No. Under s. 26(8), no prospectus is valid if issued **more than 90 days** after the date of delivery of a copy to the Registrar.
2. **An eligible company files a Shelf Prospectus on 1 February and opens its first offer on 1 April. Until when is the Shelf Prospectus valid, and within how many days must withdrawing applicants be refunded after an Information Memorandum?**
   - *Answer:* Valid up to **1 year from 1 April** (opening of the first offer, s. 31(1)); withdrawing applicants must be refunded within **15 days** (s. 31(2)).
3. **A company allots shares to an intermediary, who offers them to the public 4 months later. What is the legal status of the intermediary's offer document?**
   - *Answer:* Under s. 25(2), because the shares are offered to the public **within 6 months** of allotment, the document is presumed to be a **Deemed Prospectus**.
4. **Can a company use ₹2 crore of unspent IPO proceeds to buy equity shares of another listed blue-chip company?**
   - *Answer:* No. Under s. 27(1) proviso, a company cannot use any money raised through a prospectus to buy, trade, or deal in equity shares of any other listed company.
5. **What is the penalty if a company fails to keep IPO application monies in a separate scheduled bank account under Section 40?**
   - *Answer:* Fine of **₹5 lakh to ₹50 lakh** on the company and **₹50,000 to ₹3 lakh** on every officer in default (imprisonment omitted by Companies Amendment Act, 2020).

---

## 8. Homework

Make a 5-row "Prospectus Numbers" cheat card: **RHP (≥3 days prior)**, **Prospectus validity (90 days)**, **Shelf validity (1 year from 1st offer + 15-day refund)**, **Deemed presumption (6 months / unpaid)**, and **Allotment (5% nominal + 30-day min subscription)**.

---

## 9. Machine-Checked Coverage Table (D22)

```csv
lesson,step,fids,qids
D22,1,D21.1f3 D21.1f10 D21.1f11 D21.1f12 D21.1f21,
D22,2,D21.1f4 D21.1f14 D21.1f15 D21.1f16 D21.1f17 D21.1f18 D21.1f19 D21.1f22,
D22,3,D21.1f1 D21.1f2 D21.1f5 D21.1f6 D21.1f8 D21.1f9 D21.1f13 D21.1f20 D21.1f23 D21.1f24 D21.1f25 D21.1f30,D21.1-1 D21.1-2 D21.1-3 D21.1-4 D21.1-5 D21.1-6 D21.1-7 D21.1-8 D21.1-9 D21.1-10 D21.1-11 D21.1-12 D21.1-13
D22,4,D21.1f7 D21.1f26 D21.1f27 D21.1f28 D21.1f29,
D22,5,D21.2f1 D21.2f2 D21.2f3 D21.2f8,
D22,6,D21.2f4 D21.2f7 D21.2f9 D21.2f10,
D22,7,D21.2f5 D21.2f6 D21.2f11 D21.2f12,
```

---

## Closing Notes

### (a) Dependencies on Later Classes
- **D20–D21 (Membership, Voting & Meetings) → D23–D25 (Directors, Board Powers & Oppression/Mismanagement):** D21 introduces the divide between Board management powers (s. 179(1)) and member general-meeting powers (ss. 100, 114, 241), setting up D23–D25's deep dive into directors' duties, appointments, and Board meetings.
- **D22 (Prospectus & s. 447 Fraud) → D23–D25 (Directors' Liability) & D36 (Prevention of Corruption / Fraud):** Section 447 fraud thresholds and s. 36(c) bank-credit inducement connect directly to directors' statutory liabilities in D23–D25.

### (b) Load and Split Check
- **D20 (31 facts, 10 questions) — RIGHT-SIZED (≤ 35 facts):** Fits cleanly in one class.
- **D21 (38 facts, 2 questions) — OVERLOAD (> 35 facts); recommend splitting into 2 classes:**
  - **D21A (Steps 1–4, 19 facts, 0 questions):** Inspection & preservation of registers/minutes (ss. 94, 119–120), Sec 3A & List B liabilities, calls in advance, beneficial interest (s. 89), SBO (s. 90), and equity vs preference voting rights.
  - **D21B (Steps 5–7, 19 facts, 2 questions):** Show of hands, e-voting, poll, Special Resolution 3:1 rule (s. 114(2)), proxies, EGM requisition, circulation of resolutions, corporate/President representatives, class-right variation, and nomination.
- **D22 (42 facts, 13 questions) — OVERLOAD (> 35 facts); recommend splitting into 2 classes:**
  - **D22A (Steps 1–4, 30 facts, 13 questions):** Public vs private offers, prospectus contents & 90-day validity, RHP (3 days prior), Shelf (1 year + 15-day refund), Deemed, OFS, Abridged, minimum subscription (5% / 30d), and separate scheduled bank account.
  - **D22B (Steps 5–7, 12 facts, 0 questions):** Misstatements—criminal liability (s. 34/447), civil liability (s. 35) & *Peek v. Gurney*, defences, unlimited fraud liability, bank-loan inducement (s. 36(c)), class action (s. 37), and fictitious applications (s. 38).

### (c) NUMBERS WE ADDED
All statutory figures (60d SH-4, 2m/1m/6m certs, 30d/60d/90d appeals, 30d/45d/7d register closure, <50 index, >10% shift, 3:1 SR, 1/10th EGM, 21d/45d/3m, 48h proxy / 50 members, 3d RHP, 90d validity, 1yr shelf / 15d refund, 5% nominal / 30d min subscription, ₹10L/1% s. 447 threshold) come strictly from the verified CSV packs. The following illustrative numbers were invented purely for the Tumakuru story, worked sums, and practice scenarios:
- **D20:** Tumakuru opening: 16-year-old nephew; Sum: 22 days (June) + 28 days (Nov) = 50 days, 25-day unnotified closure; Case: 65 members, 1,000 shares, 500 pre-existing shares, 400 partly paid shares, 45 days no intimation; Untouched Qs: 38 members.
- **D21:** Sum: ₹2,00,00,000 paid-up capital (20,00,000 shares @ ₹10), 88,000 favour / 32,000 against / 40,000 abstentions, 1,80,000 shares held; Case: 1,200 members, ₹1,00,00,000 paid-up capital, 3 years unpaid preference dividend, 12% equity, ₹6,00,000 paid-up (6%); Untouched Qs: 5 members for 8 months, 12% dissenters.
- **D22:** Sum: 10,00,000 shares @ ₹10 face / ₹60 issue price (₹50 premium), ₹40,00,000 fraud, ₹50,00,00,000 turnover; Case: RHP filed 10 March / opens 12 March, 5,000 shares after 3 months, ₹5,00,00,000 credit facility; Untouched Qs: 1 Jan / 15 Apr (104 days), 1 Feb / 1 Apr shelf, 4 months deemed, ₹2 crore unspent IPO proceeds.
