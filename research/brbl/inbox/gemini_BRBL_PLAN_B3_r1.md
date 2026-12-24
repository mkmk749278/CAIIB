# BRBL_PLAN_B3 r1 — Part 1 (Classes B07 and B08)

## Input CSV Verification (Row Counts & Last IDs)

All four input CSV files in `CAIIB/_gemini/handoff/BRBL_PLAN_B3/` were read in full and match the request specification exactly:

| File | Rows Seen | Expected | Last ID Seen | Expected Last ID | Match |
| :---- | ----: | ----: | :---- | :---- | :---- |
| `B07_facts.csv` | 27 | 27 | `B2.2f21` | `B2.2f21` | Exact match |
| `B07_questions.csv` | 31 | 31 | `B2.5-11` | `B2.5-11` | Exact match |
| `B08_facts.csv` | 28 | 28 | `B2.6f4` | `B2.6f4` | Exact match |
| `B08_questions.csv` | 24 | 24 | `B2.5-13` | `B2.5-13` | Exact match |

*Note:* Both classes (B07 and B08) are delivered complete in this single self-contained Part 1 (`from_gemini_BRBL_PLAN_B3_r1_part1.md`). Every figure and rule stays strictly inside the input facts and `story.md`; no coaching-provider wording is used.

---

# B07 — Note, bill, cheque: the kinds and their marks (`B2.2`)

## 1. Goal & Opening

- **Goal:** Equip a branch officer to distinguish promissory notes, bills of exchange, and cheques (including electronic and truncated cheques), handle every counter anomaly on dates, amounts, and bearer/order wording, compute maturity dates and 18% statutory interest, and separate Holder, Holder in Due Course, Holder for Value, and Payment in Due Course.
- **Opening (Module B Story — Kumaradhara Bank, Malpe Harbour Branch, Udupi):** Jacinta D'Souza walks up to the counter with a thick folder from her frozen-fish export desk: a signed promise to pay from a local ice-plant supplier, a 30-day trade bill drawn on a Kochi wholesaler, and four cheques — one undated, one dated two weeks ahead, one whose words and figures disagree, and one where someone has struck out "or bearer". Nikhil reaches for the "Pay" stamp on all four cheques, answering the homework from B06 by saying "they're all negotiable papers, so we pay them on sight." Leelavathi puts her hand gently over his stamp: *"Before we pay a single rupee, Nikhil, ask two questions on each sheet — what kind of paper is it, and what mark on it changes what the bank may do?"*

## 2. Steps & 3. Depth

1. **Step 1 — Three Papers on the Counter: Promissory Note (s. 4), Bill of Exchange (s. 5), and Cheque (s. 6, incl. Electronic & Truncated)**

   - *Link from Opening:* Before checking dates or signatures, Nikhil must sort Jacinta's folder into its three legal buckets and know when a digital image counts as a cheque.
   - *Depth:* **Asked often** (`B2.1-5`, `B2.2-7`, `B2.2-12`, `B2.2-19`, `B2.2-23`, `B2.2-24`, `B2.2-27`) — teach slowly with Jacinta's three physical papers side by side, plus a CTS clearing-house truncation graphic.
   - *Core points taught (`B2.2f1`, `B2.2f2`, `B2.2f3`, `B2.2f13`, `B2.2f14`):*
     - **Promissory note (s. 4):** Written unconditional *undertaking* (promise), signed by maker, to pay a certain sum of money to/order/bearer; 2 parties (maker, payee); excludes bank-notes and currency-notes (`B2.2f1`).
     - **Bill of exchange (s. 5):** Written unconditional *order*, signed by maker/drawer, directing a certain person to pay a certain sum; 3 parties (drawer, drawee, payee) — a mere polite request is not a bill (`B2.2f2`).
     - **Certainty & unconditionality (`B2.2f13`):** Payable after an event *certain to happen* (e.g., after D's death, even if time is uncertain) is NOT conditional (contrast marriage, which is uncertain). A sum stays "certain" even with future interest, an indicated/course exchange rate, or an instalment-default acceleration clause.
     - **Cheque (s. 6, amended 2002):** A bill of exchange drawn on a *specified banker* and not expressed to be payable otherwise than on demand; includes both an **electronic cheque** (drawn using a computer resource, signed with digital/electronic signature and asymmetric crypto system) and a **truncated cheque** (truncated during a clearing cycle by an RBI-managed/recognised clearing house OR the paying/receiving bank immediately upon generating an electronic image) (`B2.2f3`, `B2.2f14`).



2. **Step 2 — Dates, 3-Month Validity, Stale Revalidation, and the ₹50,000 Cash-Ban Rule**

   - *Link from Step 1:* Nikhil now knows which papers are cheques; next he checks the date box on Jacinta's cheques and a customer's cash request for a demand draft.
   - *Depth:* **Asked often** (`B2.2-2` recalled 4 times; `B2.2-31`) — teach slowly with three counter cheques (undated, post-dated, stale) plus a ₹50,000 DD counter card.
   - *Core points taught (`B2.2f5`, `B2.2f6`, `B2.2f23`, `B2.2f24`, `B2.2f25`):*
     - **3-month validity (`B2.2f5`):** Cheques, demand drafts, pay orders, and banker's cheques must NOT be paid beyond **3 months** from the instrument date per RBI directions (w.e.f. 1 Apr 2012). Call out the exam trap: NI Act s. 138 text still reads *"six months or within the period of its validity, whichever is earlier"* — RBI's 3-month rule governs.
     - **Undated cheque (`B2.2f23`):** Paying banker must return it unpaid (incomplete; cannot verify validity period) — do NOT insert a date at the counter.
     - **Post-dated cheque (`B2.2f24`):** Not payable before the date written on it; premature payment exposes the bank to liability if the drawer later stops payment or later valid cheques bounce.
     - **Stale cheque revalidation (`B2.2f25`):** A cheque past 3 months can be revalidated by the drawer **any number of times** by changing the date and authenticating with **full signature** (trap: claiming it can be revalidated only once).
     - **Cash limit on DDs/transfers (`B2.2f6`):** Demand drafts, mail transfers, telegraphic transfers, NEFT, IMPS, and travellers cheques for **₹50,000 and above** must be issued only by debit to account or against cheque — never against cash (trap: threshold is ₹50,000 *and above*, not strictly above ₹50,000).



3. **Step 3 — Marks on the Face: Words vs Figures (s. 18), Bearer vs Order (s. 13(1)), and Conversion Authority**

   - *Link from Step 2:* The dates are valid; now Nikhil spots two wording anomalies on Jacinta's cheques — a mismatch between words and figures, and a struck-out "or bearer".
   - *Depth:* **Asked often** (`B2.2-6` recalled 3 times, `B2.2-26`, `B2.2-30`, `B2.2-32`, `B2.5-11`) — teach slowly with a 4-row counter anomaly card and an explicit callout of the incomplete printed key on `B2.2-26`.
   - *Core points taught (`B2.2f11`, `B2.2f22`, `B2.2f26`, `B2.2f27`):*
     - **Words vs figures (`B2.2f26`, s. 18):** When amount in figures and words differ, the **amount in words** prevails (not the smaller amount, not the figure amount).
     - **Neither "order" nor "bearer" (`B2.2f27`, s. 13(1) Expl. (i)):** Payable to a named person without words prohibiting transfer or specifying "bearer" = treated as payable to **order**.
     - **Both "order" and "bearer" left intact (`B2.2f22`):** Under banking practice, treated as a **bearer cheque** (do not treat as order or return unpaid).
     - **Converting bearer ↔ order (`B2.2f11`):**
       - **Bearer → Order:** **Either the drawer OR a holder** may strike out "or bearer" (note: under s. 85(2), *"once a bearer, always a bearer"* still protects the paying bank if originally drawn to bearer). *Wrong/incomplete recalled key callout (`B2.2-26`):* A recalled key stating only "Drawer of a cheque" is incomplete because a **holder** may also convert bearer to order.
       - **Order → Bearer:** **ONLY the drawer** may cancel "or order" and authenticate with **full signature**; a holder doing so commits a material alteration (s. 87).



4. **Step 4 — Counting Maturity: Demand vs Usance, 3 Days of Grace (s. 22), Calendar Months (s. 23–24), Public Holidays (s. 25), and Instalments**

   - *Link from Step 3:* Jacinta's cheques are payable on demand, but her supplier's promissory note and trade bill carry future due dates — Nikhil must calculate the exact maturity date.
   - *Depth:* **Asked often** (`B2.2-1` x2, `B2.2-28` x2) — teach slowly with the calendar rules and worked Sum 1 below.
   - *Core points taught (`B2.2f10`, `B2.2f15`, `B2.2f16`, `B2.2f17`, `B2.2f20`):*
     - **On demand / at sight / on presentment (`B2.2f15`, ss. 19, 21):** No time specified (or cheque, "at sight", "on presentment") = payable on demand, **NO days of grace**. Contrast **"after sight"**: usance instrument measured after presentment for sight (PN) or acceptance/noting/protest for non-acceptance (BoE) — carries **3 days of grace**.
     - **3 days of grace (`B2.2f10`, s. 22):** Every time/usance PN or BoE NOT payable on demand/at sight/on presentment matures on the **3rd day** after the stated due date. Applies to **every instalment** of an instalment PN (`B2.2f20`).
     - **Counting months & days (`B2.2f16`, ss. 23–24):** Months after date/sight end on the corresponding date (or last day of month if none, e.g., 29 Jan + 1 month = 28 Feb + 3 grace days = 3 Mar); days after date/sight *exclude* the date of drawing/presentment/event.
     - **Public holiday (`B2.2f17`, s. 25):** If maturity falls on a public holiday (Sundays + Central Govt Official Gazette notified holidays), due on the **next PRECEDING business day** (not succeeding).



5. **Step 5 — Three Faces at the Counter: Holder (s. 8), Holder in Due Course (s. 9), and Holder for Value**

   - *Link from Step 4:* Now Nikhil knows *when* the paper is due; next Leelavathi puts the same cheque in two different customers' hands to ask *who* holds clean legal rights.
   - *Depth:* **Asked very often** (`B2.1-8` x2, `B2.1-9`, `B2.1-12`, `B2.1-17`, `B2.1-19`, `B2.1-21`, `B2.2-3` x2, `B2.2-10`, `B2.2-13`, `B2.2-14`) — teach slowly using the Module B pair method ("same paper, two customers, two answers").
   - *Core points taught (`B2.2f7`, `B2.2f8`, `B2.2f9`):*
     - **Holder (s. 8, `B2.2f7`):** Entitled *in their own name* to possession and to receive/recover the amount due (if lost/destroyed, the person so entitled at loss). Legal entitlement, not mere physical custody — a thief or finder of a bearer cheque is **NOT** a holder.
     - **Holder in Due Course — HDC (s. 9, `B2.2f8`):** Must satisfy **4 cumulative conditions** (memory hook **C-P-B-G**: **C**onsideration, **P**ossessor/payee/indorsee lawfully, **B**efore maturity, **G**ood faith / no sufficient cause to believe any defect in transferor's title). Gets title free from prior equities/defects. Someone taking a cheque as a **gift** (no consideration) or **after maturity** is a Holder, NOT an HDC.
     - **Holder for Value (`B2.2f9`):** A holder (such as a collecting bank) who has given value before realisation (allowing drawings against an uncleared cheque, adjusting an overdrawn account, or exercising lien). Critical banking effect: a collecting banker acting as Holder for Value **loses s. 131 collecting-agent protection** and must sue in its own right.



6. **Step 6 — Shelter Rule, Post-Maturity & Accommodation Bills, and Payment in Due Course (s. 10)**

   - *Link from Step 5:* If an HDC gifts Jacinta's cheque to her daughter, or if Kumaradhara Bank pays out on a valid-looking cheque at the counter, who stays protected?
   - *Depth:* **Asked often on s. 10** (`B2.4-9` x2, `B2.4-29` x2, `B2.2-20`) — teach Payment in Due Course slowly with its 4 cumulative tests; teach Shelter Rule & Accommodation Bill exception concisely with one counter example each.
   - *Core points taught (`B2.2f4`, `B2.2f18`, `B2.2f19`):*
     - **Shelter rule (`B2.2f18`):** A holder deriving title from an HDC enjoys all rights of that HDC — even without fresh consideration or with notice of a prior defect — provided they were not a party to the fraud.
     - **Post-maturity / dishonoured acquisition (`B2.2f19`):** Acquiring after dishonour (with notice) or after maturity gives only the transferor's rights — **EXCEPT** a bona fide holder for consideration after maturity of an **accommodation** note/bill may recover from any prior party.
     - **Payment in Due Course (s. 10, `B2.2f4`):** 4 cumulative elements (hook **A-G-N-P**): **A**pparent tenor, **G**ood faith, without **N**egligence, to a person in **P**ossession (under circumstances not affording reasonable ground to believe they lack entitlement).



7. **Step 7 — When the Paper Bounces: Notice of Dishonour (s. 93) and 18% Statutory Interest (s. 80)**

   - *Link from Step 6:* Suppose Jacinta's customer's bill or cheque bounces — what notice must go out, and what interest applies if the paper left the interest rate blank?
   - *Depth:* **Asked once** (`B2.2-15`) + high-trap syllabus figure (`B2.2f21`) — clear rule + worked Sum 2 contrasting 18% vs obsolete 6%.
   - *Core points taught (`B2.2f12`, `B2.2f21`):*
     - **Notice of dishonour (s. 93, `B2.2f12`):** Applies to **ALL three** instruments — promissory notes, bills of exchange, **AND cheques** (in addition to s. 138's 30-day statutory demand notice for cheques). Exceptions where notice is unnecessary (e.g., drawer countermanded payment or has no funds) are in s. 98.
     - **Statutory interest when silent (s. 80, `B2.2f21`):** **18% per annum** from the date the amount ought to have been paid (indorser liable for interest only from receiving notice of dishonour). Call out obsolete pre-1988 **6% p.a.** as a trap.

## 4. Confusions (5 Pairs)

1. **Promissory Note (s. 4) vs Bill of Exchange (s. 5):** Both are unconditional written money instruments, but a PN is an *undertaking* (promise) with **2 parties** (maker, payee), while a BoE is an *order* with **3 parties** (drawer, drawee, payee).
2. **"At sight" vs "After sight" (ss. 21–22):** *"At sight"* means payable on demand (**0 grace days**); *"After sight"* is a time/usance instrument starting after sight/acceptance (**3 grace days**).
3. **Bearer → Order vs Order → Bearer (`B2.2f11`):** **Drawer OR holder** can strike out "or bearer" to make it order; **ONLY the drawer** (with full signature) can cancel "or order" to make it bearer.
4. **Holder (s. 8) vs Holder in Due Course (s. 9) vs Holder for Value (`B2.2f7–f9`):** A gift recipient is a **Holder** (no consideration); an **HDC** satisfies all 4 tests (C-P-B-G) and takes free of defects; a collecting bank allowing drawings against an uncleared cheque is a **Holder for Value** and forfeits s. 131 agent protection.
5. **Public Holiday Maturity (s. 25) & Statutory Interest (s. 80):** Public-holiday maturity moves **backward** to the *next preceding* business day (never forward); blank interest rate defaults to **18% p.a.** (never the obsolete pre-1988 6%).

## 5. Mind Map

- **Centre:** `Note, Bill & Cheque (B07)`
  - **Three Instruments**
    - `PN s.4: undertaking, 2`
    - `BoE s.5: order, 3`
    - `Cheque s.6: bank, demand`
    - `Electronic & truncated cheque`
    - `Certain event ≠ conditional`
  - **Dates & Face Marks**
    - `3-month RBI validity`
    - `Undated: return unpaid`
    - `Post-dated: hold till date`
    - `Stale: revalidate unlimited times`
    - `DD ≥ ₹50,000: no cash`
    - `Words beat figures (s.18)`
    - `Neither word = order`
    - `Both words = bearer`
    - `Order→Bearer: drawer only`
  - **Maturity & Grace**
    - `Demand/sight/cheque: 0 grace`
    - `Usance/instalments: +3 days`
    - `Months: calendar end (s.23)`
    - `Days: exclude draw date`
    - `Holiday: preceding business day`
  - **Holders & Payment**
    - `Holder s.8: legal entitlement`
    - `HDC s.9: C-P-B-G`
    - `Holder for value: -s.131`
    - `Shelter rule: HDC shield`
    - `Accommodation bill: post-maturity OK`
    - `Payment in due course`
  - **Dishonour & Interest**
    - `s.93: PN, BoE, Cheque`
    - `s.80 silent rate: 18%`

## 6. Sums (Calendar & Basic Calculator, Worked Twice)

### Sum 1 — Maturity Dates with Calendar Months, Days, 3 Days of Grace, and Public Holiday (ss. 22–25)

- **Part A (Calendar Months — s. 23 + s. 22):** Jacinta receives a bill drawn on **29 January 2026** (non-leap year) payable **1 month after date**.
  - *Check 1 (Calendar):* 29 Jan + 1 calendar month → February 2026 has no 29th, so period ends on the last day of Feb = **28 Feb 2026** (s. 23). Add 3 days of grace (s. 22): 1 Mar, 2 Mar, **3 March 2026 (Tuesday)**.
  - *Check 2 (Trap check):* Do NOT add 30 days (`29 Jan + 30 = 28 Feb` happens to land on 28 Feb here, but for 31 Jan + 1 month it would falsely give 2 Mar instead of 28 Feb). Always use calendar month-end first, then `+ 3` grace days → **3 March 2026**.
- **Part B (Days After Date + Double Public Holiday — s. 24 + s. 22 + s. 25):** Jacinta's supplier draws a bill on **14 July 2026** payable **30 days after date**.
  - *Check 1 (Calculator + Calendar):* Exclude 14 July (s. 24). Remaining days in July = `31 − 14 = 17`. Days needed in August = `30 − 17 = 13` → **13 August 2026 (Thursday)**. Add 3 days of grace: `13 + 3 = 16` → **16 August 2026 (Sunday — public holiday)**. Preceding day is **15 August 2026 (Saturday — Independence Day, Central Govt public holiday)**. Next preceding business day = **Friday, 14 August 2026**.
  - *Check 2 (Reverse check):* `17 (Jul) + 13 (Aug) = 30 days` → 13 Aug; `+ 3 grace` = 16 Aug (Sun); step back past 16 Aug (Sun) and 15 Aug (Independence Day) → **Friday, 14 August 2026**.

### Sum 2 — Statutory Interest at 18% p.a. When Interest Rate Is Blank (s. 80)

- **Problem:** A promissory note for **₹4,00,000** (no interest rate mentioned) is dishonoured on its due date and remains unpaid for **9 months**. Find the statutory interest and total amount payable under NI Act s. 80.
  - *Check 1 (Basic calculator keys):* `400000 × 18 ÷ 100 × 9 ÷ 12 =` **₹54,000**. Total payable = `400000 + 54000 =` **₹4,54,000**.
  - *Check 2 (Monthly rate check):* `18 ÷ 12 = 1.5%` per month. `1.5 × 9 = 13.5%`. `400000 × 13.5 ÷ 100 =` **₹54,000**. Total = **₹4,54,000**. *(Obsolete pre-1988 6% trap would give `400000 × 6 ÷ 100 × 9 ÷ 12 = ₹18,000` — wrong!)*

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Kochi Spice-Craft Exports (Kochi, Kerala)

**Biju Mathew**, proprietor of **Kochi Spice-Craft Exports**, presents three instruments at **Periyar Mercantile Bank** (Ernakulam branch) on **10 August 2026**:

1. A cheque dated **10 August 2026** drawn by buyer **Ananya Nair** for "Rupees Seventy-Five Thousand Only" in words and `₹57,000` in figures, where both `"or order"` and `"or bearer"` are printed and neither is struck out.
2. A cheque dated **25 April 2026** for `₹90,000` drawn by Ananya Nair, which Ananya has not revalidated.
3. A cheque for `₹1,20,000` that Biju received as a **gift** (no consideration) from his cousin, who himself had acquired it for value, before maturity, in good faith without notice of any defect in title. Separately, Biju asks the branch to issue a **₹50,000 demand draft** against cash.

**Questions (1 mark each):**

1. On Cheque 1, what amount is legally payable and is it treated as an order or bearer cheque? *(Answer: **₹75,000** — words prevail over figures under s. 18, `B2.2f26`; treated as a **bearer cheque** under banking practice when both "order" and "bearer" remain uncancelled, `B2.2f22`.)*
2. Should Periyar Mercantile Bank pay Cheque 2 presented on 10 August 2026, and how many times may Ananya revalidate it? *(Answer: **No**, it is stale — past the 3-month RBI validity period expiring 25 July 2026, `B2.2f5`; Ananya may revalidate it **any number of times** by changing the date with full signature authentication, `B2.2f25`.)*
3. On Cheque 3, although Biju gave no consideration, can he enforce clean rights free of prior defects? *(Answer: **Yes** — under the **shelter rule** (`B2.2f18`), a holder deriving title from an HDC enjoys all rights of that HDC provided they were not a party to any fraud.)*
4. May the branch issue the ₹50,000 demand draft against cash? *(Answer: **No** — DDs for **₹50,000 and above** must be issued only by debit to account or against cheque, never cash, `B2.2f6`.)*
5. If Periyar Mercantile Bank allows Biju to draw `₹60,000` immediately against an uncleared cheque lodged for collection, what legal status does the bank acquire and what statutory shield does it lose? *(Answer: The bank becomes a **Holder for Value** (`B2.2f9`) and loses collecting-banker agent protection under **s. 131**.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. *(4-statement MCQ — `B2.2f1`, `B2.2f2`, `B2.2f13`)* Which of the following statements is **NOT** true regarding promissory notes and bills of exchange? (A) A currency note is excluded from s. 4. (B) A bill payable "three months after X's death" is conditional and invalid. (C) A sum with a stated interest rate is still a "certain sum". (D) A bill of exchange contains an unconditional order. *(Answer: **B** — death is certain to happen, so the bill is NOT conditional.)*
2. *(Direct rule — `B2.2f11`)* A cheque is originally drawn "Pay Meera or order". Can Meera convert it into a bearer cheque by striking out "or order" and signing? *(Answer: **No** — only the **drawer** can convert an order cheque into a bearer cheque with full signature authentication; either drawer or holder may convert bearer to order.)*
3. *(Trap — `B2.2f14`)* Under NI Act s. 6 Explanations I–II, who may truncate a cheque during a clearing cycle? *(Answer: A clearing house managed or recognised by RBI, OR the paying bank, OR the receiving/collecting bank immediately upon generating an electronic image.)*
4. *(Direct rule — `B2.2f19`, `B2.2f20`)* Identify the correct statement: (A) Days of grace apply only to the last instalment of an instalment PN. (B) A bona fide holder for consideration after maturity of an accommodation bill can recover from prior parties. (C) An undated cheque should be dated by the paying banker and paid. (D) Notice of dishonour under s. 93 does not apply to cheques. *(Answer: **B**.)*
5. *(Direct rule — `B2.2f4`, `B2.2f27`)* A cheque says simply "Pay Sridhar" (no "or order", no "or bearer", no words prohibiting transfer). How is it classified under s. 13(1) Explanation (i), and what 4 cumulative elements must the bank satisfy for Payment in Due Course under s. 10? *(Answer: Treated as payable to **order** (`B2.2f27`); s. 10 requires **apparent tenor, good faith, without negligence, to a person in possession** (`B2.2f4`).)*

## 8. Homework

Jacinta hands Nikhil a cheque she signed in blue ink, while her accountant wrote the payee name and amount in black ink, and a supplier's bill of exchange that carries a second name at the bottom corner marked *"In case of need, apply to Canara Coastal Traders"*. Ask yourself: **which signatures on a note, bill, or cheque legally bind the signer, and does writing a cheque in two different inks make it an invalid material alteration?** *(Answered in B08's opening.)*

## Machine-Check CSV (B07)

```
lesson,step,fids,qids
B07,1,B2.2f1 B2.2f2 B2.2f3 B2.2f13 B2.2f14,B2.1-5 B2.2-7 B2.2-12 B2.2-19 B2.2-23 B2.2-24 B2.2-27
B07,2,B2.2f5 B2.2f6 B2.2f23 B2.2f24 B2.2f25,B2.2-2 B2.2-31
B07,3,B2.2f11 B2.2f22 B2.2f26 B2.2f27,B2.2-6 B2.2-26 B2.2-30 B2.2-32 B2.5-11
B07,4,B2.2f10 B2.2f15 B2.2f16 B2.2f17 B2.2f20,B2.2-1 B2.2-28
B07,5,B2.2f7 B2.2f8 B2.2f9,B2.1-8 B2.1-9 B2.1-12 B2.1-17 B2.1-19 B2.1-21 B2.2-3 B2.2-10 B2.2-13 B2.2-14
B07,6,B2.2f4 B2.2f18 B2.2f19,B2.2-20 B2.4-9 B2.4-29
B07,7,B2.2f12 B2.2f21,B2.2-15
B06,MOVE,,B2.2-11
```

*Note on `MOVE` row:* `B2.2-11` tests Section 17 Ambiguous Instruments (confirming NI Act has no s. 17(2)), whose backing fact `B2.1f6` belongs to **B06**.

---

# B08 — Who is bound by a signature, and what a change on the paper does (`B2.3`, `B2.5`, `B2.6`)

## 1. Goal & Opening

- **Goal:** Equip a branch officer to map every party's liability on a note, bill, or cheque (drawer, drawee, acceptor, drawee in case of need, agents, indorsers, estoppels, and bank's s. 31 liability), distinguish void material alterations from permitted changes and multi-ink cheques under CTS-2010, and apply the paying banker's s. 89 shield.
- **Opening (Module B Story — Kumaradhara Bank, Malpe Harbour Branch, Udupi):** Picking up B07's homework right at the counter, Nikhil holds up Jacinta's cheque — signed by Jacinta in blue ink with the payee and ₹2,00,000 written by her accountant in black ink — and starts reaching for a return memo: *"Two inks! Material alteration under CTS!"* Beside it sits a trade bill naming *"Canara Coastal Traders"* as drawee in case of need. Leelavathi smiles and stops him: *"Hold on, Nikhil. Two pens do not void a cheque — tampering does. And before you return a valid cheque when Jacinta has ₹35 lakh in her account, remember who gets sued under Section 31 if we dishonour it wrongly!"*

## 2. Steps & 3. Depth

1. **Step 1 — Parties on the Paper: Drawer, Drawee, Payee, Acceptor, Co-Drawees, and Drawee in Case of Need (ss. 6–7)**

   - *Link from Opening:* Before checking who pays or who is discharged, Nikhil must label every role on Jacinta's cheque and trade bill accurately.
   - *Depth:* **Asked very often** (`B2.2-21`, `B2.2-22`, `B2.3-1` x2, `B2.3-3`, `B2.3-4`, `B2.3-5`, `B2.3-6`, `B2.3-7`) — teach slowly with Jacinta's cheque and trade bill side by side, explicitly flagging the wrong printed illustration in `B2.2-21`.
   - *Core points taught (`B2.3f3`, `B2.3f5`, `B2.3f7`, `B2.3f11`):*
     - **Three primary parties (`B2.3f3`):** Maker of a bill or cheque = **Drawer**; person directed to pay = **Drawee** (for a cheque, ALWAYS the specified banker under s. 6 — *wrong printed key callout `B2.2-21`*: calling the payee "Rita" the drawee is wrong); beneficiary = **Payee**. When the drawee of a bill signs assent and delivers/gives notice, they become the **Acceptor** (a cheque has no acceptor in ordinary course).
     - **Who can accept a bill (`B2.3f5`, `B2.3f11`):** Only the drawee (or some/all of several drawees), a drawee in case of need, or an acceptor for honour can bind themselves by accepting. Where there are several **non-partner** drawees, each can accept only for himself — none can bind another without authority.
     - **Drawee in case of need (s. 7 & s. 115, `B2.3f7`):** Named in the bill **OR in any indorsement thereon** in addition to the drawee, to be resorted to if primary drawee dishonours. Under s. 115, the bill is **not dishonoured** until dishonoured by such drawee in case of need.



2. **Step 2 — Chain of Liability: Principal Debtor vs Surety, and Wrongful Dishonour by Bank (ss. 30, 31, 32, 37)**

   - *Link from Step 1:* Now Nikhil knows who the parties are; next Leelavathi asks who bears primary liability if a bill is accepted vs unaccepted, and who can sue the bank if Nikhil wrongly bounces Jacinta's cheque.
   - *Depth:* **Asked often** (`B2.3-2` x3, `B2.3-8`, `B2.4-84`) — teach slowly with a before/after acceptance flip diagram and a s. 31 wrongful-dishonour counter scenario.
   - *Core points taught (`B2.3f1`, `B2.3f2`, `B2.3f4`, `B2.3f6`):*
     - **Primary vs secondary (`B2.3f1`, `B2.3f4`, `B2.3f6`):** Maker of a PN and acceptor of a BoE before maturity are bound unconditionally at maturity (`B2.3f4`). Under s. 37 (`B2.3f6`), absent contrary contract: maker of a note/cheque, **drawer of a bill UNTIL acceptance**, and **acceptor AFTER acceptance** are **principal debtors**; all other parties (including the drawer of a bill *after* acceptance) are **sureties**. Drawer of a bill/cheque compensates holder on dishonour provided due notice of dishonour is given (`B2.3f1`).
     - **Bank's liability for wrongful dishonour (s. 31, `B2.3f2`):** A drawee bank with sufficient funds properly applicable must pay when duly required, or else compensate **ONLY the drawer (customer)** — **NOT the payee/holder**.



3. **Step 3 — Agents, Legal Representatives, Indorsers, Forged/Fictitious Bills, and Statutory Estoppels (ss. 27–29, 35, 40–42, 120–122)**

   - *Link from Step 2:* Jacinta asks whether her office manager can indorse bills under a general business mandate, and what happens if a later holder strikes out an earlier indorser's name.
   - *Depth:* **Syllabus / not yet recalled** (`B2.3f9`, `B2.3f10`, `B2.3f12`, `B2.3f13`, `B2.3f14`, `B2.3f17`) — brisk counter-card treatment with one sharp trap line per rule so no officer is blindsided.
   - *Core points taught:*
     - **Agency limits (s. 27, `B2.3f9`):** General authority to transact business/receive debts does NOT confer power to accept/indorse bills; authority to draw bills does NOT import authority to indorse.
     - **Personal liability of agent / legal representative (ss. 28–29, `B2.3f10`):** Agent signing without indicating agency or excluding personal liability is personally liable (except to one who induced him believing only principal would be bound); a legal representative signing is personally liable unless expressly limiting liability to assets received.
     - **Indorser's liability & discharge (`B2.3f12`, `B2.3f13`):** Indorser before maturity compensates subsequent holders on dishonour + due notice; indorser *after dishonour* is liable as on a **demand** instrument (`B2.3f12`). If holder destroys/impairs an indorser's remedy against a prior party without consent (e.g., striking out an intermediate indorsement), that indorser is **discharged** (`B2.3f13`).
     - **Forged indorsement / fictitious drawer (ss. 41–42, `B2.3f14`):** Acceptor of an already-indorsed bill is NOT relieved if he knew or had reason to believe the indorsement was forged at acceptance (s. 41); acceptor of a bill drawn in a fictitious name payable to drawer's order remains liable to an HDC claiming under an indorsement by the same hand (s. 42).
     - **Statutory estoppels (ss. 120–122, `B2.3f17`):** Against an HDC, maker/drawer/acceptor for honour cannot deny original validity (s. 120), and maker/acceptor cannot deny payee's capacity to indorse (s. 121); against a subsequent holder, an indorser cannot deny signature or capacity of any prior party (s. 122).



4. **Step 4 — How Acceptance Terms or Presentment Delay Discharge Prior Parties (ss. 63, 83, 84, 86)**

   - *Link from Step 3:* Even when every signature is genuine, three timing or acceptance mistakes by the holder can silently release prior parties.
   - *Depth:* **Syllabus / high-trap rules** (`B2.3f8`, `B2.3f15`, `B2.3f16`) — one clean rule each + worked Sum 1 on the 48-hour deliberation clock.
   - *Core points taught:*
     - **48-hour deliberation window (ss. 63 & 83, `B2.3f15`):** Holder must allow drawee **48 hours (exclusive of public holidays)** to deliberate on acceptance; allowing **more than 48 hours** without prior parties' consent discharges all non-consenting previous parties.
     - **Qualified acceptance (s. 86, `B2.3f8`):** If holder acquiesces in a qualified/limited acceptance without prior parties' consent, all non-consenting previous parties are discharged against the holder.
     - **Delayed cheque presentment (s. 84, `B2.3f16`):** If a cheque is not presented within reasonable time AND the drawer suffers **actual damage** through the delay (e.g., drawee bank fails while drawer had sufficient funds), drawer is discharged *to the extent of such damage* and holder steps into his shoes as creditor of the bank (no discharge if no actual damage).



5. **Step 5 — Material Alteration (ss. 87–88): Void Against Prior Parties, Underlying Debt Lost, Later Signers Bound**

   - *Link from Step 4:* Now Nikhil turns to the second half of B07's homework: what happens when someone actually alters the date, amount, or payee on a cheque without consent?
   - *Depth:* **Asked often** (`B2.5-1` x3, `B2.5-7`, `B2.5-9`, `B2.5-10`) — teach slowly with a before/after timeline showing who walks free and who stays bound.
   - *Core points taught (`B2.5f1`, `B2.5f2`, `B2.5f3`):*
     - **General rule (s. 87 para 1, `B2.5f1`):** Any material alteration (e.g., changing `₹5,000` to `₹35,000` by adding `'3'` in blue ink before `'5000'` in green ink, suggesting tampering) renders the instrument **void against all non-consenting prior parties**, unless made to carry out the original parties' common intention (and subject to ss. 20, 49, 86, 125).
     - **Double penalty on altering indorsee (s. 87 para 2, `B2.5f2`):** If a material alteration is made by an indorsee, it discharges their indorser from liability **even on the underlying original debt/consideration**.
     - **Subsequent signers stay bound (s. 88, `B2.5f3`):** Any acceptor or indorser who signs *after* the material alteration remains bound by the instrument as altered.



6. **Step 6 — What Is NOT a Material Alteration: Different Inks/Handwriting (CTS-2010), Statutory Exceptions (ss. 20, 49, 86, 125), and Inchoate Recovery Caps**

   - *Link from Step 5:* Having seen true tampering, Leelavathi puts Jacinta's two-ink cheque next to the tampered cheque ("same counter, two papers, two answers") and lists the four statutory changes the Act explicitly allows.
   - *Depth:* **Asked very often** (`B2.5-2`, `B2.5-3`, `B2.5-4`, `B2.5-5`, `B2.5-6`, `B2.5-8`, `B2.5-12`, `B2.5-13`) — teach slowly, calling out the wrong printed keys on `B2.5-3` and `B2.5-8` and working Sum 2 on s. 20 inchoate caps.
   - *Core points taught (`B2.5f4`, `B2.5f5`, `B2.5f6`, `B2.5f7`):*
     - **Different inks/handwritings (`B2.5f7`):** Mere use of two or three different pens/inks or handwritings (e.g., blank signed cheque completed by payee under s. 20) is **VALID** under the NI Act and RBI CTS-2010 guidelines if the signature is genuine, filled by drawer/authorised person, and no visible tampering/alteration occurred (consistent with *Bir Singh v. Mukesh Kumar* (2019) and *Ghulam Rasool Lone v. Fayaz Ahmad Dar* (J&K&L HC, 2026)). Only visible alterations/modifications (other than date validation) are barred under CTS-2010. *Wrong recalled key callout (`B2.5-3`, `B2.5-8`):* Printed keys treating different inks alone as invalid/material alteration are **WRONG**.
     - **Four statutory exceptions to s. 87 (`B2.5f4`, `B2.5f5`):**
       1. Completing an **inchoate stamped instrument** up to stamp value (s. 20).
       2. Converting a **blank indorsement to full** without signing (s. 49).
       3. **Qualified acceptance** (s. 86).
       4. **Crossing after issue** (s. 125): crossing an uncrossed cheque generally/specially, general → special, adding `"not negotiable"`, or banker re-crossing specially to an agent banker for collection. *(Trap: **removing/obliterating** a crossing IS a material alteration.)*
     - **Inchoate stamped instrument cap (s. 20, `B2.5f6`):** Signer is liable to an **HDC** for the full amount completed up to the stamp value, **PROVIDED** no person *other than an HDC* (e.g., the immediate payee) can recover more than the amount actually intended by the signer.



7. **Step 7 — Paying Banker's Shield & CTS Image Exactness Duties (s. 89(1)–(3))**

   - *Link from Step 6:* What if a clever forger alters a cheque or obliterates a crossing so cleanly that Nikhil cannot see it, or a CTS image gets distorted between banks?
   - *Depth:* **Asked regularly** (`B2.4-8` x2) — crisp walkthrough of s. 89(1), (2), and (3).
   - *Core points taught (`B2.6f1`, `B2.6f2`, `B2.6f3`, `B2.6f4`):*
     - **Non-apparent alteration & obliterated crossing (s. 89(1), `B2.6f1`, `B2.6f3`):** Paying banker who pays in due course according to apparent tenor is discharged from liability when either a material alteration is **not apparent** OR a crossing has been **obliterated** so the cheque does not appear crossed at presentation.
     - **CTS truncation image mismatch (s. 89(2)–(3), `B2.6f2`, `B2.6f4`):** Any difference in apparent tenor between the electronic image and the truncated physical cheque is a **material alteration** (`B2.6f2`). Dual statutory duty: transmitting bank/clearing house ensures exactness (`s. 89(2)`), and receiving bank/clearing house must **verify from the transmitting party** that the received image is exactly the same (`s. 89(3)`, `B2.6f4`).

## 4. Confusions (5 Pairs)

1. **Drawee of a Cheque vs Payee (`B2.3f3`, `B2.2-21`):** Drawee of a cheque is **ALWAYS the specified bank** (s. 6); the person receiving money is the **Payee** (never call the payee "drawee").
2. **Drawer of a Bill Before vs After Acceptance (`B2.3f6`):** Before acceptance, **drawer** is principal debtor; after acceptance, **acceptor** becomes principal debtor and drawer steps back to **surety**.
3. **Who Can Sue Bank for Wrongful Dishonour (s. 31, `B2.3f2`):** Only the **drawer (customer)** can claim damages under s. 31 — the **payee** has no statutory s. 31 claim against the drawee bank.
4. **Different Inks/Handwriting vs Visible Tampering (`B2.5f7` vs `B2.5f1`):** Two or three ink colours with genuine signature and no tampering = **VALID** under NI Act & CTS-2010; adding a digit in another ink to inflate `5,000` to `35,000` = **VOID** material alteration (s. 87).
5. **Adding/Strengthening Crossing (s. 125) vs Obliterating Crossing (`B2.5f5`, `B2.6f3`):** Adding or strengthening a crossing under s. 125 is statutorily permitted; **obliterating** a crossing is a material alteration (though paying bank is shielded under s. 89(1) if obliteration is not apparent).

## 5. Mind Map

- **Centre:** `Signatures & Alterations (B08)`
  - **Parties & Roles**
    - `Cheque: Drawer, Bank, Payee`
    - `Bill: +Acceptor on assent`
    - `Drawee in need: s.7/115`
    - `Co-drawees: bind self only`
  - **Liability & Discharge**
    - `Pre-accept: drawer principal`
    - `Post-accept: acceptor principal`
    - `s.31: compensate drawer only`
    - `s.27-29: agent/LR traps`
    - `s.120-122: statutory estoppels`
    - `48h excl. holidays (s.63/83)`
    - `Qualified accept: discharge priors`
    - `Late cheque: actual damage`
  - **Material Alteration**
    - `s.87: void vs non-consenters`
    - `Indorsee loses original debt`
    - `s.88: later signers bound`
  - **Valid / Permitted Changes**
    - `Multi-ink valid (CTS-2010)`
    - `s.20: inchoate (HDC cap)`
    - `s.49: blank→full indorsement`
    - `s.125: add/strengthen crossing`
  - **Paying Bank & CTS (s.89)**
    - `s.89(1): non-apparent shield`
    - `Obliterated crossing shield`
    - `Image mismatch = alteration`
    - `s.89(2)-(3): dual verify`

## 6. Sums (Calendar & Basic Calculator, Worked Twice)

### Sum 1 — 48-Hour Deliberation Window Excluding Public Holidays (ss. 63 & 83)

- **Problem:** Jacinta's export buyer presents a bill of exchange for acceptance on **Friday, 14 August 2026 at 11:00 AM**. Saturday 15 August is Independence Day (public holiday) and Sunday 16 August is Sunday (public holiday). By what exact date and time must the drawee decide, before allowing extra time without consent discharges prior parties under s. 83?
  - *Check 1 (Calendar hour-by-hour):* Exclude Sat 15 Aug and Sun 16 Aug (both public holidays under s. 25, excluded by s. 63). First 24 hours: Fri 14 Aug 11:00 AM → **Mon 17 Aug 11:00 AM**. Second 24 hours: Mon 17 Aug 11:00 AM → **Tuesday, 18 August 2026 at 11:00 AM**.
  - *Check 2 (Day count):* 2 working days (48 non-holiday hours) from Fri 14 Aug 11:00 AM = Mon 17 Aug (24h) + Tue 18 Aug (48h) → **Tuesday, 18 August 2026 at 11:00 AM**. Allowing until Wednesday without prior parties' consent discharges them under s. 83.

### Sum 2 — Inchoate Stamped Instrument Recovery Limit: Immediate Payee vs HDC (s. 20)

- **Problem:** A customer signs a blank stamped promissory note whose stamp covers up to **₹5,00,000**, intending the payee to fill in **₹2,50,000**. The payee instead fills in **₹4,50,000**. Compare the maximum recovery by (a) the immediate payee and (b) a subsequent Holder in Due Course, and (c) what if the payee filled in **₹6,00,000**?
  - *Check 1 (Rule application):*
    - (a) Immediate payee (not an HDC) → capped at intended amount = **₹2,50,000** (`B2.5f6`).
    - (b) HDC → `4,50,000 ≤ 5,00,000` (within stamp value) → recovers full **₹4,50,000**.
    - (c) If filled for `₹6,00,000` → exceeds stamp value `₹5,00,000` → HDC recovery capped at stamp value **₹5,00,000** (`600000 − 500000 = ₹1,00,000` excess unrecoverable).
  - *Check 2 (Boundary check):* Non-HDC ceiling = `min(intended, filled, stamp) = min(2.5L, 4.5L, 5L) = ₹2,50,000`; HDC ceiling = `min(filled, stamp) = min(4.5L, 5L) = ₹4,50,000` (or `min(6L, 5L) = ₹5,00,000`).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Siliguri Tea-Machinery Works (Siliguri, West Bengal)

**Subhashis Sen**, partner of **Siliguri Tea-Machinery Works**, maintains a current account with **₹28 lakh** balance at **Teesta Commercial Bank** (Siliguri branch). Four events occur in one week:

1. Subhashis issues a valid ₹1,50,000 cheque to supplier **Dipankar Roy**, signed by Subhashis in blue ink while Dipankar (with Subhashis's authority) fills in his own name and amount in black ink. Teesta Commercial Bank wrongly dishonours the cheque citing "two different inks". Dipankar loses a discount and sues Teesta Commercial Bank under NI Act s. 31.
2. Dipankar crosses an uncrossed cheque from Subhashis by drawing two parallel transverse lines and writing `"Not Negotiable"` across the face.
3. On a separate ₹40,000 cheque, an unscrupulous indorsee adds a digit so it visibly reads ₹1,40,000 without consent, and then indorses it to **Kanchenjunga Packagers**.
4. A fourth cheque's crossing was chemically obliterated so cleanly that it was completely invisible at presentation; Teesta Commercial Bank pays it in due course over the counter.

**Questions (1 mark each):**

1. Was Teesta Commercial Bank justified in returning Cheque 1 for using two different inks? *(Answer: **No** — mere use of different pens/inks or handwriting is NOT a material alteration under the NI Act or RBI CTS-2010 guidelines when the signature is genuine and no tampering is visible, `B2.5f7`.)*
2. Can supplier Dipankar Roy recover damages from Teesta Commercial Bank under NI Act s. 31 for the wrongful dishonour of Cheque 1? *(Answer: **No** — under s. 31, the drawee bank is liable to compensate **only the drawer** Subhashis Sen, not the payee Dipankar Roy, `B2.3f2`.)*
3. Does Dipankar's addition of a crossing and `"Not Negotiable"` on Cheque 2 amount to a material alteration voiding the cheque? *(Answer: **No** — crossing an uncrossed cheque and adding `"Not Negotiable"` are statutorily authorised under **s. 125**, `B2.5f5`.)*
4. On Cheque 3, can the altering indorsee still sue their prior indorser on the original ₹40,000 debt, and is Kanchenjunga Packagers (if they later indorse it) bound? *(Answer: **No** to suing the prior indorser — under **s. 87 para 2**, an altering indorsee discharges the indorser even on the underlying consideration (`B2.5f2`); **Yes** as to Kanchenjunga Packagers if they indorse after the alteration — subsequent signers remain bound under **s. 88** (`B2.5f3`).)*
5. Is Teesta Commercial Bank protected on Cheque 4 where the crossing was invisibly obliterated? *(Answer: **Yes** — under **s. 89(1)**, a paying banker paying in due course according to apparent tenor is protected where a crossing is obliterated so as not to appear crossed at presentation, `B2.6f3`.)*

### 5 Past-Exam Style Questions (Untouched Points)

1. *(Direct rule — `B2.3f7`)* Who may name a "drawee in case of need" on a bill of exchange under NI Act s. 7, and when is such a bill treated as dishonoured under s. 115? *(Answer: Named in the bill by the drawer **OR in any indorsement thereon**; under s. 115 it is **not dishonoured** until dishonoured by the drawee in case of need.)*
2. *(4-statement MCQ — `B2.3f9`, `B2.3f10`, `B2.3f11`)* Which statement is **CORRECT** under the NI Act? (A) General authority to transact business includes authority to indorse bills. (B) Signing a cheque simply as "Executor" excludes personal liability automatically. (C) One of two non-partner co-drawees cannot bind the other by accepting without authority. (D) An indorser after dishonour enjoys the original bill's maturity period. *(Answer: **C** — s. 27/29/35 contradict A, B, and D.)*
3. *(Trap — `B2.3f13`, `B2.3f8`)* What is the common legal effect when a holder (without prior parties' consent) either (i) strikes out an intermediate indorsement or (ii) acquiesces in a qualified acceptance? *(Answer: Non-consenting prior parties / affected indorsers are **discharged** under s. 40 / s. 86.)*
4. *(Direct rule — `B2.3f14`, `B2.3f17`)* Under NI Act ss. 42 and 121, can the acceptor of a bill escape liability to a Holder in Due Course by pleading that (i) the drawer's name was fictitious (when indorsed by the same hand) or (ii) the payee was a minor incapable of indorsing? *(Answer: **No** to both — acceptor stays liable under s. 42 (`B2.3f14`) and is estopped from denying payee's capacity to indorse under s. 121 (`B2.3f17`).)*
5. *(CTS rule — `B2.6f2`, `B2.6f4`)* In Cheque Truncation System (CTS) clearing, what is the legal consequence if the electronic image differs in apparent tenor from the physical truncated cheque, and what duty does s. 89(3) impose on the receiving bank/clearing house? *(Answer: The difference is a **material alteration** (`B2.6f2`), and under **s. 89(3)** the receiving bank/clearing house must **verify from the transmitting party** that the received image is exactly the same (`B2.6f4`).)*

## 8. Homework

Jacinta's fish buyer sends a crossed cheque marked `"Account Payee"` and another crossed cheque bearing a forged indorsement on the back. Nikhil asks Leelavathi: **how do general, special, "Not Negotiable", and "Account Payee" crossings work, and when do Sections 85 and 131 protect our branch as paying or collecting banker?** *(Answered in B09's opening.)*

## Machine-Check CSV (B08)

```
lesson,step,fids,qids
B08,1,B2.3f3 B2.3f5 B2.3f7 B2.3f11,B2.2-21 B2.2-22 B2.3-1 B2.3-3 B2.3-4 B2.3-5 B2.3-6 B2.3-7
B08,2,B2.3f1 B2.3f2 B2.3f4 B2.3f6,B2.3-2 B2.3-8 B2.4-84
B08,3,B2.3f9 B2.3f10 B2.3f12 B2.3f13 B2.3f14 B2.3f17,
B08,4,B2.3f8 B2.3f15 B2.3f16,
B08,5,B2.5f1 B2.5f2 B2.5f3,B2.5-1 B2.5-7 B2.5-9 B2.5-10
B08,6,B2.5f4 B2.5f5 B2.5f6 B2.5f7,B2.5-2 B2.5-3 B2.5-4 B2.5-5 B2.5-6 B2.5-8 B2.5-12 B2.5-13
B08,7,B2.6f1 B2.6f2 B2.6f3 B2.6f4,B2.4-8
```

---

## Closing Notes (BRBL_PLAN_B3 — B07 & B08)

### NUMBERS WE ADDED (for reuse in B09–B10)

- **B07 (Sum 1):** Jacinta's trade bills: 1-month after-date bill drawn **29 Jan 2026** (matures **3 Mar 2026**); 30-day after-date bill drawn **14 Jul 2026** (matures **14 Aug 2026** due to 15–16 Aug holidays).
- **B07 (Sum 2):** Sample dishonoured promissory note of **₹4,00,000** (silent interest rate) unpaid for **9 months** → **₹54,000** interest at 18% p.a. (total **₹4,54,000**).
- **B08 (Opening):** Jacinta's current-account balance **₹35 lakh** and two-ink cheque of **₹2,00,000** at Kumaradhara Bank, Malpe branch.
- **B08 (Sum 1 & Sum 2):** 48-hour acceptance window example starting **Fri 14 Aug 2026, 11:00 AM** (ends **Tue 18 Aug 2026, 11:00 AM**); inchoate stamped note example (**₹5,00,000** stamp value, **₹2,50,000** intended, **₹4,50,000** filled).

### Forward-Dependency & Class-Load Check

- **Does either class need something taught later?** B07 briefly touches s. 85(2) ("once a bearer, always a bearer") and s. 131 collecting-banker protection (in `B2.2f11` and `B2.2f9`), and B08 mentions s. 125 crossings (`B2.5f5`) and CTS collecting-banker verification (`B2.4-8`), all of which are taught in full in **B09–B10**; one-line forward signposts keep both classes self-contained without stealing B09–B10's thunder. Also note `B2.2-11` (s. 17 Ambiguous Instruments) is marked `MOVE` to **B06** where `B2.1f6` lives.
- **Is either class too full or too thin?** Both classes are well-balanced: **B07** has 27 facts / 30 in-class questions (+1 `MOVE`), and **B08** has 28 facts / 24 questions — both comfortably under the 35-fact split threshold with one unified Malpe counter story each.
