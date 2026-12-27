# JAIIB_AFM_PLAN_A24_A26b r1 — Part 1 (Classes A24 & A25)

## Input Pack Verification (A24–A26b)

| **Class** | **Facts CSV**  | **Rows Seen** | **Last fid** | **Questions CSV**  | **Rows Seen** | **Last qid** | **Status** |
|-----------|----------------|---------------|--------------|--------------------|---------------|--------------|------------|
| A24       | A24_facts.csv  | 13            | F2-32        | A24_questions.csv  | 28            | AFM-1679     | Match      |
| A25       | A25_facts.csv  | 25            | F2-55        | A25_questions.csv  | 19            | AFM-1689     | Match      |
| A26       | A26_facts.csv  | 25            | N3-9         | A26_questions.csv  | 18            | AFM-0359     | Match      |
| A26b      | A26b_facts.csv | 18            | N18-6        | A26b_questions.csv | 18            | AFM-1701     | Match      |

All four packs match to_gemini.md exactly. Part 1 covers **A24** and **A25**; Part 2 covers **A26** and **A26b**.

# Class A24 : Bills in the books: discount, dishonour, renewal, accommodation (A8.4, A8.5, A8.6)

### 1. Goal & Opening

- **Goal**: Pass every journal entry for bills of exchange (drawing, discounting, endorsement, collection, dishonour, retirement, renewal, and accommodation) in both drawer's and drawee's books, compute discount/rebate/sharing on a basic calculator, and post Bill Books accurately.

- **Opening**: At Vaigai Bank's Bodinayakanur branch, Ezhil sells ₹60,000 of cardamom on 3 months' credit to a Madurai wholesaler who accepts a Bill of Exchange. Ezhil needs cash today to pay hill farmers, so he brings the bill to Nethra to discount it. Nethra asks Nagalakshmi: "When we discount Ezhil's bill, does the Madurai buyer pass an entry too? And what if the bill bounces on due date?" Madhavan lays a blank paper bill on the counter and walks through every stage of a bill's life using two notebooks—Ezhil's (Drawer) and the buyer's (Drawee).

### 2. Steps (7 steps)

1.  **Drawing, Acceptance, and Honour at Maturity (Both Books)** (F2-21 — *Depth: asked often, teach slowly with two-column notebook*).

    - *Link*: Before the bill goes to the bank, what happens the moment the buyer signs "Accepted"?

    - **Drawer's books** (Bills Receivable = Current Asset): On acceptance → Bills Receivable A/c Dr. To Drawee A/c. On honour (retained bill) → Cash/Bank A/c Dr. To Bills Receivable A/c (*Trap*: BR is CREDITED on honour, never debited!).

    - **Drawee's books** (Bills Payable = Current Liability): On acceptance → Drawer A/c Dr. To Bills Payable A/c. On honour → Bills Payable A/c Dr. To Cash/Bank A/c (same entry even if drawer had discounted or endorsed the bill!).

2.  **Three Ways Drawer Disposes of a Bill Before Maturity — and the Drawee's Golden Silence** (F2-22 — *Depth: asked VERY often (20+12+8+6+6+5 times), teach slowly*).

    - *Link*: Ezhil doesn't want to wait 3 months—he can discount it at Vaigai Bank, endorse it to his pepper supplier, or send it for collection. What happens in both books?

    - **In Drawer's books ONLY**:

      - \(a\) **Discounting with Bank**: Bank A/c Dr. (net), Discount A/c Dr. (charges) To Bills Receivable A/c (face value). (In **Bank's books**: Bills Purchased & Discounted A/c Dr. To Customer A/c (net) To Discount/Interest Received A/c.)

      - \(b\) **Endorsement to Creditor**: Creditor A/c Dr. To Bills Receivable A/c. (Endorsee debits BR, credits Endorser.)

      - \(c\) **Sent to Bank for Collection**: Bills Sent for Collection A/c Dr. To Bills Receivable A/c (on realisation: Bank A/c Dr. To Bills Sent for Collection A/c).

    - **In Drawee's books**: **NO ENTRY** when drawer discounts, endorses, or sends the bill for collection! (Drawee's liability on Bills Payable has not changed.) And if a discounted/endorsed bill is honoured on due date, Drawer passes **no entry**.

3.  **Dishonour with Noting Charges, Retirement under Rebate, Renewal & Insolvency** (F2-23, F2-24 — *Depth: asked often, teach slowly with one universal rule*).

    - *Link*: What if the Madurai buyer fails to pay on due date, pays early, or asks for 2 more months?

    - **Dishonour (F2-23)**: Universal Drawer rule—**ALWAYS Debit Drawee A/c (Bill + Noting Charges)**, and Credit whoever held the bill: (i) BR A/c & Cash A/c (if retained), (ii) Bank A/c (if discounted), (iii) Endorsee A/c (if endorsed), or (iv) Bills Sent for Collection A/c & Bank A/c (if sent for collection). Drawee ALWAYS passes: Bills Payable A/c Dr., Noting Charges A/c Dr. To Drawer A/c.

    - **Retirement under Rebate (F2-24)**: Early payment earns a rebate—Drawer: Bank A/c Dr., Rebate on Bill A/c Dr. To BR A/c; Drawee: BP A/c Dr. To Bank A/c, To Rebate Received A/c.

    - **Renewal (F2-24)**: 3 steps—(1) Cancel old bill (dishonour entry), (2) Charge interest (Drawer: Drawee Dr. To Interest), (3) Draw new bill for balance + interest.

    - **Insolvency (F2-24)**: First cancel the bill (Drawee Dr. To BR/Bank), then record dividend received (Cash Dr., Bad Debts Dr. To Drawee).

4.  **Worked Sums: Discounting Charges & Retirement Rebate** (F2-25 — *Depth: paper of sums, teach slowly on 4-function calculator*).

    - *Link*: Nethra calculates the exact discount Vaigai Bank deducts on Ezhil's bill and the rebate if the buyer retires it early.

    - Formula: Discount or Rebate = Bill Amount × (Rate / 100) × (Unexpired Months / 12) — ALWAYS use the **unexpired period remaining till due date**, not the total term of the bill!

5.  **Accommodation Bills (Kite / Wind Bills): Meaning & Legal Rules** (N18-4, F2-26, F2-27 — *Depth: asked VERY often (11+5+4 times), teach slowly*).

    - *Link*: Ezhil's friend offers to accept a fake bill with no cardamom sold so both can raise cash from Vaigai Bank—Nagalakshmi immediately spots an **Accommodation Bill**.

    - **Definition (N18-4)**: Drawn, accepted, or endorsed **without consideration** (no genuine sale of goods) solely to raise temporary finance by discounting—also called a **Kite Bill** or **Wind Bill** (NOT "mutual bill"!).

    - **Legal rules (F2-26, F2-27)**: Creates **no payment obligation between immediate parties**, but a **holder for value** (like Vaigai Bank after discounting) can recover from any prior party. The accommodated party cannot sue the accommodating party after paying, but the accommodating party CAN recover if forced to pay a holder for value. Accounting entries follow the **same** double-entry mechanics as trade bills!

6.  **Mutual Accommodation Sharing & Worked Sum** (F2-28, F2-29 — *Depth: paper of sums, teach slowly*).

    - *Link*: When two traders share discounted proceeds 2:1, how do they split the bank's discount charges?

    - **Sharing rule (F2-28)**: Discounting charges are shared in the **exact same ratio as the proceeds shared** (NOT necessarily 50:50), and each party remits its face-value share to the acceptor before maturity.

7.  **Bills Receivable Book & Bills Payable Book (Subsidiary Books)** (F2-30, F2-31, F2-32 — *Depth: asked directly (4 times), teach with posting arrow*).

    - *Link*: Once Ezhil handles 30 bills a month, Madhavan moves him from journal entries to two subsidiary Bill Books.

    - **BR Book (F2-30)**: Subsidiary book (journal) for bills received from buyers → individual debtor accounts are **credited** immediately; periodic total is **DEBITED to Bills Receivable A/c** in GL.

    - **BP Book (F2-31)**: Subsidiary book for bills accepted for creditors → individual creditor accounts are **debited** immediately; periodic total is **CREDITED to Bills Payable A/c** in GL.

    - **Standard columns (F2-32)**: Date of receipt/acceptance, drawer/acceptor/payee, date of bill, term (usance), due date (incl. 3 days grace), L.F., amount, remarks/disposal.

### 3. Confusions (5)

1.  **Drawee's entry on discounting/endorsement**: Officers pass an entry in the drawee's books. *One-line test*: Disposal before maturity happens in **Drawer's books ONLY** → **NO entry in Drawee's books**.

2.  **BR A/c on honour at maturity**: Officers debit Bills Receivable when cash arrives. *One-line test*: Cash comes in (Dr. Cash/Bank), Bill goes out (Cr. Bills Receivable)—debited on acceptance, **credited on honour**.

3.  **Accommodation Bill accounting vs Trade Bill**: Officers think accommodation bills have special accounting rules. *One-line test*: Same double-entry mechanics; only difference is **no underlying goods** and discount is split in the **ratio of proceeds shared**.

4.  **BR Book vs BR Account**: Officers say "debit BR Book total to BR Book". *One-line test*: **BR Book** is a subsidiary journal whose periodic total is **DEBITED to BR Account**; **BP Book** total is **CREDITED to BP Account**.

5.  **Discount/Rebate period**: Officers multiply by the full original term. *One-line test*: Always calculate discount or rebate on the **unexpired period remaining** till due date.

### 4. Mind Map

- **Centre**: Bills in the Books (A24)

  - **Lifecycle Entries**

    - Accept: Dr BR / Cr BP

    - Honour: Dr Bank, Cr BR

    - Dispose: Drawer books ONLY

    - Dishonour: Always Dr Drawee

    - Retire: Rebate allowed/received

    - Renew: Cancel + Int + New

  - **Accommodation Bills**

    - Kite / Wind Bill

    - No goods / no consideration

    - Holder for value recovers

    - Discount split = proceeds ratio

    - Same journal mechanics

  - **Bill Books**

    - BR Book total -\> Dr BR A/c

    - BP Book total -\> Cr BP A/c

    - Tracks term + 3 grace days

### 5. Sums (Worked Twice on Basic Calculator)

- **Sum 1 (Bill Discounting & Early Retirement Rebate)**: A ₹1,20,000 trade bill for 4 months is discounted 1 month after drawing (3 months unexpired) at 12% p.a. (Part A). Alternatively, if retained and retired by the drawee 2 months before maturity at 6% p.a. rebate, find net payment (Part B).

  - *Why it works*: Bank charges interest only for the 3 unexpired months it waits for payment; drawee gets rebate only for the 2 months paid early.

  - *Working 1 (Formula)*:

    - Part A: Discount = 1,20,000 × (12/100) × (3/12) = **₹3,600**; Net proceeds = 1,20,000 − 3,600 = **₹1,16,400**.

    - Part B: Rebate = 1,20,000 × (6/100) × (2/12) = **₹1,200**; Net payment = 1,20,000 − 1,200 = **₹1,18,800**.

  - *Working 2 (Monthly rate check)*: 12% p.a. = 1%/month × 3 months = 3% of 1,20,000 = **₹3,600**; 6% p.a. = 0.5%/month × 2 months = 1% of 1,20,000 = **₹1,200**.

  - *Calculator (slow)*: 120000 × 12 ÷ 100 × 3 ÷ 12 = 3600; 120000 − 3600 = 116400.

  - *Calculator (fast)*: 120000 × 0.03 = 3600; 120000 - 3600 = 116400.

  - *Trap*: Using the full 4-month term instead of 3 unexpired months gives the wrong discount **₹4,800** (net ₹1,15,200).

- **Sum 2 (Mutual Accommodation Bill Sharing)**: Trader P draws a 3-month accommodation bill of ₹60,000 on Q, discounts it at 12% p.a., and shares net proceeds in the ratio 3:1 (P keeps 3/4, remits 1/4 to Q). Find Q's cash remittance, Q's share of discount, and the amount P must remit to Q before maturity.

  - *Working 1 (Total first, then split)*: Discount = 60,000 × 12/100 × 3/12 = ₹1,800; Net proceeds = 60,000 − 1,800 = ₹58,200; Q's cash = 58,200 × 1/4 = **₹14,550**; Q's discount = 1,800 × 1/4 = **₹450** (total debited to Q = ₹15,000); P remits P's 3/4 face value = **₹45,000** before maturity.

  - *Working 2 (Split face value first)*: Q's face share = 60,000 / 4 = ₹15,000; Q's discount = 15,000 × 3% = **₹450**; Cash to Q = 15,000 − 450 = **₹14,550** (Exact match!).

  - *Calculator (slow)*: 60000 × 12 ÷ 100 × 3 ÷ 12 = 1800; 60000 − 1800 = 58200; 58200 ÷ 4 = 14550; 1800 ÷ 4 = 450.

  - *Calculator (fast)*: 15000 × 0.03 = 450; 15000 - 450 = 14550.

  - *Trap*: Splitting the ₹1,800 discount 50:50 (₹900 each) instead of 3:1 gives the wrong cash remittance **₹14,100**.

### 6. Case & 5 Exam Questions

- **5-Mark Case (Pennar Bank, Nellore branch)**: Subbarao (Nellore Grain Traders) draws a 3-month bill of ₹2,00,000 on Venkatesh for grain supplied. Subbarao immediately discounts the bill with Pennar Bank at 12% p.a. through bills officer Kalyani. On the due date, Venkatesh dishonours the bill and Pennar Bank pays ₹500 noting charges.

  1.  Calculate the discounting charge and net proceeds credited to Subbarao's account. *(Ans: Discount = 2,00,000 × 12% × 3/12 = **₹6,000**; Net proceeds = **₹1,94,000**.)*

  2.  Pass the journal entry in Pennar Bank's books upon discounting the bill. *(Ans: Dr. Bills Purchased & Discounted A/c ₹2,00,000; Cr. Subbarao's A/c ₹1,94,000; Cr. Discount/Interest Received A/c ₹6,000.)*

  3.  What journal entry does Venkatesh (drawee) pass when Subbarao discounts the bill with Pennar Bank? *(Ans: **No entry** in Venkatesh's books.)*

  4.  Pass the dishonour entry in Subbarao's (drawer's) books on due date. *(Ans: Dr. Venkatesh A/c ₹2,00,500; Cr. Pennar Bank A/c ₹2,00,500.)*

  5.  Pass the dishonour entry in Venkatesh's (drawee's) books. *(Ans: Dr. Bills Payable A/c ₹2,00,000; Dr. Noting Charges A/c ₹500; Cr. Subbarao A/c ₹2,00,500.)*

<!-- -->

- **5 Past-Exam Style Questions**:

  1.  What journal entry does the drawer pass when sending a bill of exchange to a bank for collection? → **Dr. Bills Sent for Collection A/c; Cr. Bills Receivable A/c**.

  2.  A bill drawn and accepted without consideration purely to raise temporary finance by discounting is called: → **Accommodation Bill (Kite Bill / Wind Bill)**.

  3.  Where is the periodic total of the Bills Payable Book posted in the General Ledger? → **Credited to Bills Payable Account**.

  4.  When a drawer endorses a ₹25,000 bill to creditor Z, what entry is passed in the drawer's books? → **Dr. Z's A/c ₹25,000; Cr. Bills Receivable A/c ₹25,000**.

  5.  Which statement is FALSE about accommodation bills? (a) Drawn without consideration (b) Holder for value can sue acceptor (c) Discount is shared in ratio of proceeds (d) Accounting treatment differs completely from trade bills → **(d) Accounting treatment differs completely from trade bills**.

### 7. Homework

- When Kalyani discounted Subbarao's bill at Pennar Bank, she did not write a commercial Journal—how does a bank branch record every cash deposit, withdrawal, DD, and inter-branch entry every single evening, and what happens if inter-branch entries stay unreconciled past 6 months? *(Answered in A25 opening.)*

### 8. Machine-Checked Coverage Table (A24)

lesson,step,fids,qids

A24,1,F2-21,AFM-0306 AFM-0309 AFM-0313 AFM-0316 AFM-0317 AFM-1672 AFM-1677

A24,2,F2-22,AFM-0304 AFM-0307 AFM-0308 AFM-0311 AFM-0312 AFM-0314 AFM-0318 AFM-0319 AFM-0320 AFM-1673 AFM-1674

A24,3,F2-23 F2-24,AFM-1675 AFM-1676

A24,4,F2-25,AFM-0305 AFM-0315

A24,5,F2-26 F2-27 N18-4,AFM-0322 AFM-0324 AFM-0325 AFM-1678

A24,6,F2-28 F2-29,

A24,7,F2-30 F2-31 F2-32,AFM-1679

A24,CHECK,,AFM-0321



- **CHECK note (AFM-0321)**: AFM-0321 tests bank year-end Rebate on Bills Discounted (F3-72, F3-73, F3-64, F3-82, Bank Final Accounts), which are not in A24_facts.csv (A24 covers trade-bill discounting and retirement rebate F2-25).

# Class A25 : How a bank keeps its books, and the back office (A9.1, A9.2, A9.3, A10.1, A10.2, A10.3)

### 1. Goal & Opening

- **Goal**: Master the bank Slip System, voucher types, core branch entries, Front vs Back Office segregation, and RBI's exact Nostro and Inter-Branch reconciliation/provisioning rules (including the no-cross-category-set-off trap).

- **Opening**: Answering A24's homework at Vaigai Bank's Bodinayakanur branch, Nethra finishes her first day at the cash counter and watches the CBS End-of-Day (EOD) batch balance the branch's entire General Ledger in minutes. Nagalakshmi pulls up two screens: the branch's Cash Scroll and an ageing report of unreconciled inter-branch entries past 6 months. "A branch doesn't just take deposits—the back office keeps every voucher, Nostro account, and inter-branch head reconciled so errors and frauds never hide." Madhavan contrasts Ezhil's shop journal with Vaigai Bank's voucher-first Slip System.

### 2. Steps (8 steps)

1.  **The Slip System, Daily Balancing, Maker-Checker, Form A/B & Anti-Window-Dressing** (F2-33, F2-34, F2-35, F2-36 — *Depth: asked VERY often (9+5+1 times), teach slowly*).

    - *Link*: Why does Vaigai Bank skip the general journal that Ezhil uses in his spice shop?

    - **Slip System (F2-33)**: Voucher-first posting—original slips (pay-in slips, cheques, debit/credit vouchers) post **directly into personal/subsidiary ledgers first**, and voucher summary totals post to the **General Ledger** (reversing commercial Journal → Ledger).

    - **Daily Trial Balance & Controls (F2-34)**: Branches prepare a **Daily Trial Balance** (NOT weekly!) at day-end under strict **Maker-Checker** dual control, and maintain **Contra Accounts** for off-balance-sheet items.

    - **BR Act s.29 (F2-35) & True/Fair (F2-36)**: Annual Form A (BS, Sch 1–12) and Form B (P&L, Sch 13–16) under Third Schedule; **window dressing** (year-end inflation reversed next year), short provisioning, and capitalising NPA interest attract penal action.

2.  **Three Bank Voucher Types & Contra Entries** (N3-1, N3-2 — *Depth: asked VERY often (13+7+5+3+2+2+1 times), teach with 3-colour slip card*).

    - *Link*: Nethra sorts the day's vouchers into three stacks—Debit, Credit, and Composite.

    - **Debit Vouchers (N3-1)**: Customer cheques, cash withdrawal forms, paid demand drafts/pay orders, debit notes, matured TD receipts for payment.

    - **Credit Vouchers (N3-1)**: Pay-in slips (cash/cheque deposits), DD/pay order applications, tax challans, interest credited.

    - **Composite / Contra Vouchers (N3-1, N3-2)**: Record BOTH debit and credit legs simultaneously—**Letters of Credit (LCs), Bank Guarantees, Bills for Collection**. Contra entries (Dr. Constituents' Liability for LCs; Cr. Letters of Credit A/c, reversed on payment/expiry) do NOT affect Balance Sheet totals (disclosed in Schedule 12 / Bills for Collection).

3.  **Evolution of Bank Books (Manual → ALPM/TBA → CBS) & Principal vs Subsidiary Books** (F2-37, F2-38, F2-39 — *Depth: asked occasionally, teach clearly*).

    - *Link*: How did Vaigai Bank move from bound registers to "Anywhere Banking"?

    - **3 Stages (F2-37)**: (1) Manual bound registers/scrolls → (2) ALPM & standalone TBA branch servers → (3) **CBS** (centralized real-time database enabling Anywhere Banking).

    - **Books (F2-38)**: Principal Books = Cash Book/Cashier's Cash Books + General Ledger (control accounts); Subsidiary Books = SB, CA, TD, CC/Loan ledgers, Bills/Clearing/Drafts registers.

    - **CBS (F2-39)**: Simultaneous real-time customer ledger + GL + interest accrual + inter-branch posting with role-based access and automated EOD balancing.

4.  **Core Branch Entries (Deposits, Withdrawals, Loans, Premature FD, DD, Clearing, Bills) & Day Cash Sum** (F2-40, F2-41, F2-42 — *Depth: asked as cases + sum, teach from bank's perspective*).

    - *Link*: Nethra remembers the one mental flip: a customer's deposit is the bank's **Liability** (credit on deposit, debit on withdrawal); a customer's loan is the bank's **Asset** (debit on disbursement, credit on repayment).

    - **Core Entries (F2-40, F2-41)**:

      - Cash deposit to SB: Dr. Cash, Cr. Customer SB (Credit voucher). Withdrawal: Dr. Customer SB, Cr. Cash (Debit voucher).

      - Loan repayment: Dr. Borrower's CA/Cash/Clearing, Cr. Loan A/c.

      - Premature FD closure: Dr. Fixed Deposit A/c, Dr. Interest Paid on FD A/c (contracted/card rate less penalty), Cr. Customer SB/CA A/c.

      - DD issued against cash (inter-branch / intra-bank): Originating branch Dr. Cash, Cr. DD Payable (or Inter-Branch/HO), Cr. Commission/Exchange; Responding branch Dr. Inter-Branch/HO, Cr. Cash/Payee.

      - Outward clearing: Dr. Clearing House, Cr. Customer A/c. Bill discounted: Dr. Bills Purchased & Discounted, Cr. Customer A/c, Cr. Discount/Commission.

    - Includes Worked Sum 1 (Branch Day Cash & GL Balancing, F2-42).

5.  **Front Office vs Back Office Segregation & CPC Concurrent Audit** (F2-43, F2-44, F2-45 — *Depth: asked often (6+5 times), teach slowly*).

    - *Link*: Nagalakshmi explains why Vaigai Bank's treasury dealer in Chennai can NEVER confirm or settle his own deal.

    - **Front Office**: Customer service, deposit mobilisation, loan origination, treasury dealing.

    - **Back Office**: Settlement, book-keeping, accounting, reconciliation (including inter-office entries), regulatory/MIS reporting, KYC/doc verification, clearing, monitoring GL/SGL/Parking/Internal accounts (F2-44). CBS did NOT eliminate back-office controls—it centralized them, and back office plays a critical role in treasury settlement!

    - **CPCs (F2-45)**: All Centralized Processing Centres (including business origination/monitoring) MUST be covered under **concurrent audit**.

6.  **Nostro & Digital/Clearing Reconciliations (The 2-Year / 3-Year Nostro Rule)** (F2-46, F2-47, F2-48, F2-49, F2-50 — *Depth: asked often, teach with clean comparison card*).

    - *Link*: What happens when an entry in Vaigai Bank's foreign currency account abroad (Nostro) or an ATM/UPI settlement sits unmatched?

    - **Nostro (F2-46)**: Real-time reconciliation against Mirror Account with immediate escalation.

    - **Nostro Credit \> 3 years (F2-47)**: Transfer to **Blocked Account**, show as outstanding liability, reckon for **CRR and SLR**.

    - **Nostro Debit \> 2 years (F2-48)**: Make **100% provision**.

    - **No P&L Write-Back (F2-49)**: Unreconciled credit balances in transitory/unclaimed accounts shall NEVER be transferred to P&L or reserves.

    - **Other Reconciliations (F2-50)**: ATM/POS/UPI switch-CBS-NPCI (RBI TAT penalty risk), CTS/NACH clearing, RBI/correspondent bank current accounts, Office/Suspense/Sundry Deposit accounts.

7.  **Inter-Branch / Inter-Office Reconciliation Rules (6 Months, 5 Years, ₹1 Lakh)** (F2-51, F2-52, F2-53, F2-54 — *Depth: asked VERY often (4+4+2+1+1 times), teach slowly*).

    - *Link*: Unreconciled inter-office entries arise from **time lag, clerical mistakes, or fraud**. Drafts Payable is an **inter-office / intra-bank** account (NOT inter-bank!).

    - **Inter-Branch Net Debit \> 6 months (F2-53, F2-54)**: Segregate category-wise (head-wise) entries \> 6 months; aggregate net debits across categories and make **100% provision**—**NO cross-category set-off** of a net debit in one category against a net credit in another!

    - **Inter-Branch Credit \> 5 years (F2-51)**: Transfer to **Blocked Account** under *Other Liabilities & Provisions – Others*, reckon for **CRR & SLR**.

    - **Blocked Account Release (F2-52)**: Requires **two officials**—one must be from Controlling/Head Office if amount **exceeds ₹1 lakh**.

8.  **Worked Sum 2: Inter-Branch \> 6 Months Provisioning (No Cross-Category Set-Off Trap)** (F2-55 — *Depth: paper of sums, teach slowly on 4-function calculator*).

    - *Link*: Nethra computes the exact provision when overall inter-branch entries show a net credit, yet two individual categories show net debits.

### 3. Confusions (5)

1.  **Nostro vs Inter-Branch Ageing Windows**: Officers swap 2yr/3yr with 6m/5yr. *One-line test*: **Nostro** = Debit **\> 2 yrs** (100% prov), Credit **\> 3 yrs** (Blocked + CRR/SLR); **Inter-Branch** = Net Debit **\> 6 months** (100% prov), Credit **\> 5 yrs** (Blocked + CRR/SLR).

2.  **Cross-Category Set-Off in Inter-Branch Provisioning**: Officers net all categories together and book ₹0 provision if overall net credit. *One-line test*: **NEVER net across categories**—sum ONLY categories with net debit \> 6 months for 100% provision!

3.  **Inter-Branch (Intra-Bank) vs Inter-Bank**: Officers call Drafts Payable an inter-bank account. *One-line test*: Two branches of the **same bank** (DD Payable, HO adjustment) = **Inter-Office / Intra-Bank**; **two different banks** (Clearing House, Nostro) = **Inter-Bank**.

4.  **Debit Voucher vs Credit Voucher vs Composite Voucher**: Officers call a pay-in slip a debit voucher. *One-line test*: Deposit/credit to customer = **Credit Voucher**; Cheque/withdrawal/pay order = **Debit Voucher**; LC/BG/Bills for Collection = **Composite/Contra Voucher**.

5.  **CBS & Back Office**: Officers think CBS eliminated the Back Office. *One-line test*: CBS automated/centralized back-office controls into CPCs (all under concurrent audit); it NEVER removed back-office treasury settlement or reconciliation.

### 4. Mind Map

- **Centre**: Bank Books & Back Office (A25)

  - **Slip System & Books**

    - Voucher -\> SL -\> GL

    - Daily TB + Maker-Checker

    - Dr, Cr, Composite vouchers

    - Contra = off-BS (Sch 12)

    - Manual -\> ALPM/TBA -\> CBS

  - **Core Entries**

    - Deposit = Bank Liability (Cr)

    - Loan = Bank Asset (Dr)

    - DD = Inter-branch + Comm

    - No window dressing

  - **Back Office & Recon**

    - Segregated from Front Office

    - CPCs under Concurrent Audit

    - Nostro: Dr\>2y / Cr\>3y

    - Inter-Branch: Dr\>6m / Cr\>5y

    - No cross-category set-off

    - Blocked \>1L = 2 officials+HO

### 5. Sums (Worked Twice on Basic Calculator)

- **Sum 1 (Branch Day Cash & GL Balancing)**: Opening Cash ₹3,00,000. Day's transactions: (1) SB cash deposits ₹2,20,000; (2) CA cash withdrawals ₹1,10,000; (3) DD issued against cash ₹50,000 + ₹300 commission; (4) Branch electricity bill paid in cash ₹4,300. Find Closing Cash and verify GL tally.

  - *Working 1 (Running Cash)*: 3,00,000 + 2,20,000 + 50,300 − 1,10,000 − 4,300 = **₹4,56,000**.

  - *Working 2 (Net change & GL check)*: Cash receipts = 2,20,000 + 50,300 = 2,70,300; Cash payments = 1,10,000 + 4,300 = 1,14,300; Net increase = +1,56,000 → Closing Cash = 3,00,000 + 1,56,000 = **₹4,56,000**. GL Debits (+Cash 1,56,000 + CA Dr 1,10,000 + Exp 4,300 = 2,70,300) = GL Credits (SB 2,20,000 + DD Payable 50,000 + Comm 300 = 2,70,300) → Tallied!

  - *Calculator (slow)*: 300000 + 220000 + 50300 − 110000 − 4300 = 456000.

  - *Calculator (fast)*: 300000 + 270300 - 114300 = 456000.

  - *Trap*: Forgetting to include the ₹300 DD commission received in cash gives the wrong Closing Cash **₹4,55,700**.

- **Sum 2 (Inter-Branch \> 6 Months Provisioning)**: On 31 March, unreconciled inter-branch entries \> 6 months are: Category A (DDs): Dr ₹60 lakh, Cr ₹42 lakh; Category B (Transfers): Dr ₹25 lakh, Cr ₹65 lakh; Category C (Clearing): Dr ₹14 lakh, Cr ₹9 lakh. Find the mandatory RBI provision.

  - *Working 1 (Category-wise net)*: Cat A = 60 − 42 = Net Dr ₹18 lakh; Cat B = 25 − 65 = Net Cr ₹40 lakh (IGNORE—no cross-category set-off!); Cat C = 14 − 9 = Net Dr ₹5 lakh. Total Net Debit = 18 + 5 = **₹23 lakh** → 100% Provision = **₹23 lakh**.

  - *Working 2 (Check wrong overall netting)*: Overall Dr = 60 + 25 + 14 = 99 lakh; Overall Cr = 42 + 65 + 9 = 116 lakh (overall net credit ₹17 lakh → WRONG to book ₹0!). RBI forbids cross-category set-off, confirming **₹23 lakh**.

  - *Calculator (slow)*: 60 − 42 = 18; 14 − 9 = 5; 18 + 5 = 23.

  - *Calculator (fast)*: (60-42) + (14-9) = 18 + 5 = 23 (₹23 lakh).

  - *Trap*: Netting Cat B's ₹40 lakh credit against Cat A & C's debits gives the wrong option **₹0**.

### 6. Case & 5 Exam Questions

- **5-Mark Case (Mahanadi Bank, Cuttack branch)**: Back-office manager Debashish and reconciliation officer Priyanka review 31 March ageing reports: (i) Nostro account has an unreconciled debit of ₹12 lakh pending 2.5 years and an unreconciled credit of ₹8 lakh pending 3.5 years; (ii) Inter-branch accounts \> 6 months show DD Head: Dr ₹30 lakh / Cr ₹20 lakh, and Transfer Head: Dr ₹10 lakh / Cr ₹35 lakh; (iii) An old inter-branch Blocked Account entry of ₹2.5 lakh needs reversal; (iv) The branch also issued a ₹50 lakh Letter of Credit.

  1.  What provision or transfer is required for the two Nostro entries? *(Ans: Debit ₹12 lakh \> 2 yrs → **100% provision (₹12 lakh)**; Credit ₹8 lakh \> 3 yrs → transfer to **Blocked Account** and reckon for **CRR & SLR**.)*

  2.  Calculate the mandatory provision for the inter-branch entries \> 6 months. *(Ans: DD Head Net Dr = ₹10 lakh; Transfer Head Net Cr = ₹25 lakh \[no set-off\] → 100% provision = **₹10 lakh**.)*

  3.  Who must authorise the ₹2.5 lakh adjustment from the inter-branch Blocked Account? *(Ans: **Two officials**, one of whom must be from the **Controlling Office / Head Office** since the amount exceeds ₹1 lakh.)*

  4.  Which type of voucher is used for the ₹50 lakh Letter of Credit, and does it change the Balance Sheet total? *(Ans: **Composite / Contra voucher**; does NOT change Balance Sheet totals—disclosed off-balance-sheet in Schedule 12.)*

  5.  Can Mahanadi Bank write back the ₹8 lakh unclaimed Nostro credit to Profit & Loss Account to boost profit? *(Ans: **No** — unreconciled/unclaimed credit balances in transitory accounts shall never be transferred to P&L or reserves.)*

<!-- -->

- **5 Past-Exam Style Questions**:

  1.  When a customer deposits ₹50,000 cash in a Savings Account, which voucher is prepared by the bank? → **Credit Voucher (pay-in slip)**.

  2.  Which banking entry is passed when a corporate borrower repays ₹2,50,000 of a loan from its Current Account? → **Dr. Borrower's Current A/c ₹2,50,000; Cr. Loan A/c ₹2,50,000**.

  3.  Unreconciled inter-branch credit entries outstanding for more than \_\_\_ years are transferred to a Blocked Account and reckoned for CRR/SLR? → **5 years**.

  4.  Are Centralized Processing Centres (CPCs) undertaking business origination covered under concurrent audit? → **Yes, mandatory**.

  5.  Which of the following is NOT an inter-bank entry? (a) Clearing house settlement (b) Nostro remittance (c) Demand Draft issued by Branch A payable at Branch B of the same bank (d) Inter-bank call money → **(c) DD between two branches of the same bank (inter-office / intra-bank)**.

### 7. Homework

- Debashish caught the unreconciled entries in Mahanadi Bank's back office—now Nagalakshmi asks Nethra: "Who checks the checkers? How do **Risk-Based Internal Audit (RBIA)**, **RBI Inspection**, **Forensic Audit**, and **Revenue Audit** work inside a bank?" *(Answered in A26 opening.)*

### 8. Machine-Checked Coverage Table (A25)

lesson,step,fids,qids

A25,1,F2-33 F2-34 F2-35 F2-36,AFM-0329 AFM-1680

A25,2,N3-1 N3-2,AFM-0326 AFM-0328 AFM-0330 AFM-0331 AFM-0332 AFM-1681 AFM-1682

A25,3,F2-37 F2-38 F2-39,

A25,4,F2-40 F2-41 F2-42,AFM-0333 AFM-0334 AFM-1684 AFM-1686

A25,5,F2-43 F2-44 F2-45,AFM-0335 AFM-1683

A25,6,F2-46 F2-47 F2-48 F2-49 F2-50,AFM-1687

A25,7,F2-51 F2-52 F2-53 F2-54,AFM-1685 AFM-1688 AFM-1689

A25,8,F2-55,



## End-of-Part Notes (A24 & A25)

- **A24 Balance**: A24 is busy (28 questions, mostly high-repeat journal entries on discounting, endorsement, collection, dishonour, and accommodation bills), all cleanly anchored to 7 steps + 2 worked sums. AFM-0321 (Rebate on Bills Discounted in bank final accounts) is flagged under CHECK as its facts (F3-72, F3-73) sit outside A24_facts.csv.

- **A25 Balance**: A25 covers 25 facts across both bank bookkeeping (A9) and back-office reconciliations (A10); keeping Nostro (Step 6) and Inter-Branch (Steps 7–8) right beside each other prevents students from mixing up the 2yr/3yr vs 6m/5yr rules.


# JAIIB_AFM_PLAN_A24_A26b r1 — Part 2 (Classes A26 & A26b)

## Input Pack Verification (Part 2: A26 & A26b)

| **Class** | **Facts CSV**  | **Rows Seen** | **Last fid** | **Questions CSV**  | **Rows Seen** | **Last qid** | **Status** |
|-----------|----------------|---------------|--------------|--------------------|---------------|--------------|------------|
| A26       | A26_facts.csv  | 25            | N3-9         | A26_questions.csv  | 18            | AFM-0359     | Match      |
| A26b      | A26b_facts.csv | 18            | N18-6        | A26b_questions.csv | 18            | AFM-1701     | Match      |

Both packs match to_gemini.md exactly. Part 2 covers **A26** and **A26b** (Part 1 covers A24 and A25).

# Class A26 : Why banks are audited: internal, inspection and risk based (A11.1, A11.2, A11.4, A11.6)

### 1. Goal & Opening

- **Goal**: Distinguish every type of bank audit (Statutory, RBIA, Forensic, Revenue, IS, Legal) and Inspection, master the RBIA 9-cell Risk Matrix and HIA governance rules, and know RBI's Section 35 inspection and BFS framework.

- **Opening**: Answering A25's homework at Vaigai Bank's Bodinayakanur branch, Nethra learns that the branch has been rated "Cell C — Extremely High Risk" after an internal risk assessment, meaning 100% transaction testing starts Monday morning, while a ₹6 crore cardamom cold-storage loan also awaits its periodic legal audit. Nagalakshmi explains: "Every audit has a different job—Revenue Audit plugs missed charges, Forensic Audit builds court evidence for fraud, RBIA focuses on where risk is highest, and RBI Inspection checks compliance from the outside." Madhavan sketches the bank's Three Lines of Defence on a notepad.

### 2. Steps (7 steps)

1.  **The Audit Risk Formula & Statutory Audit Foundations (BR Act s.30–31)** (N3-3, F2-56, F2-57, F2-58, F2-59 — *Depth: asked often, teach slowly*).

    - *Link*: Before exploring internal audits, Nethra asks what "Audit Risk" means and what the law mandates for every bank's annual accounts.

    - **Audit Risk Formula (N3-3)**: Audit Risk = Inherent Risk × Control Risk × Detection Risk (Inherent and Control risks belong to the bank; ONLY **Detection Risk** is controlled by the auditor through audit procedures).

    - **BR Act Foundations (F2-56 to F2-59)**: s.29 accounts audited by a qualified company auditor / CA (F2-56); **prior RBI approval** mandatory for appointment, re-appointment, AND removal (F2-57); RBI may order a **Special Audit** under **s.30(1B)** in public/depositor interest at bank's expense (F2-58); **3 copies** of audited BS, P&L, and audit report furnished to RBI within **3 months** (extendable by up to 3 more months, F2-59). Scrutinising adherence to accounting policies is the **Auditor's** duty (not Bookkeeper/Treasurer).

2.  **Specialised Bank Audits: Forensic, Revenue (Income Leakage), Legal (₹5 Crore), and IS Audit** (N3-4, N13-2, N13-4, N3-5 — *Depth: asked VERY often (20+9+4+1+1+2 times), teach slowly with 4-card grid*).

    - *Link*: Nagalakshmi points to four specialised audits that officers constantly mix up in MCQs.

    - **Forensic Audit (N3-4)**: Investigates suspected fraud, embezzlement, or financial crime to gather documentary financial evidence **admissible in a court of law** (not mere arithmetic checking, and does NOT avoid naming fraudsters; uses CBS audit trail logs).

    - **Revenue / Income Leakage Audit (N3-4)**: Verifies accurate recovery of loan interest, penal charges, BG/LC commission, exchange, locker rent, and service charges—and checks excess interest paid on deposits—to plug income leakage.

    - **Periodic Legal Audit (N13-2)**: Mandatory re-verification of title deeds and documents for all credit facilities of **₹5 crore and above** until full repayment.

    - **IS Audit (N13-4, N3-5)**: Must follow a **risk-based approach** inside the RBIA framework; ICAI **SIA 14** covered Internal Audit in an IT Environment (superseded by revised **SIA 520**; SIA 13 is Enterprise Risk Management).

3.  **Risk-Based Internal Audit (RBIA): Why, Who Approves, and the 9-Cell Risk Matrix** (F2-60, F2-61, F2-62, F2-63, N13-3, N18-5 — *Depth: asked often (7+5+4 times), teach slowly with 3×3 matrix*).

    - *Link*: Why did Vaigai Bank abandon old 100% post-mortem vouching of every branch in favour of RBIA?

    - **Core Shift (F2-60)**: RBIA evaluates risk management systems and internal controls alongside selective transaction testing, focusing audit resources on high-risk branches/areas.

    - **Governance & Cadence (F2-61, F2-63, N13-3, N18-5)**: Board (or LAB for foreign banks) approves RBIA policy, risk methodology, Annual Audit Plan (delegable to ACB), retired-staff engagement policy (max 3-year tenure), and minimum service period for IA staff (N13-3). Risk assessment is done **at least annually** and updated periodically (F2-63). Under 2024 IPPF (Global Internal Audit Standards), adoption took effect **9 January 2025** (N18-5, superseding 2017 IPPF).

    - **9-Cell Risk Matrix (F2-62)**: Plots Inherent Business Risk (H/M/L) vs Control Risk (L/M/H). **Cell C** (High Inherent + High Control = Extremely High Risk) requires immediate attention and **100% transaction testing** (as do Cells B & F with an increasing risk trend). *(Note: consolidated into Governance Directions Para 33L w.e.f. 1 Apr 2027.)*

4.  **Independence of IAD, No Outsourcing, and Head of Internal Audit (HIA) Safeguards** (F2-71, F2-72, F2-73, F2-74 — *Depth: asked often (7+5 times), teach slowly*).

    - *Link*: Can Vaigai Bank tie internal auditors' bonuses to branch profits or outsource its Internal Audit Department?

    - **Independence (F2-71)**: IAD must be independent of operational/control duties; IA staff remuneration must **never** be linked to financial performance of audited business lines.

    - **3rd Line of Defence (F2-72)**: RBIA is distinct from the Risk Management Department (2nd line)—RBIA even audits Risk Management itself!

    - **No Outsourcing (F2-73)**: Banks **cannot outsource** their Internal Audit Function (may hire niche contractual experts/former staff, but audit report ownership stays strictly with regular IAD officers).

    - **HIA Rules (F2-74)**: Senior executive with no business-vertical reporting/targets; tenure **preferably minimum 3 years**; reports to ACB or MD&CEO/WTD (if reporting to MD&CEO/WTD, ACB is reviewing authority, Board is accepting authority, and **ACB must meet HIA at least ONCE A QUARTER \[4 times a year\] without senior management**—NOT twice a year!). *(Governance 2nd Amendment w.e.f. 1 Apr 2027 adds functional reporting to Board/ACB and 5 working days prior RBI DoS intimation.)*

5.  **RBI Statutory Inspection (Section 35) & Central Government Powers (Section 35(4))** (F2-83, N3-8 — *Depth: asked directly, teach with crisp s.35(1) vs s.35(4) split*).

    - *Link*: Now Nagalakshmi shifts from internal audits to the regulator's own inspection team.

    - **Section 35(1) (F2-83)**: RBI may at any time (and must when directed by Central Govt) inspect any banking company and its books, and MUST supply a copy of the inspection report to the bank. (s.35(1A) = scrutiny, copy on request or if adverse action contemplated.)

    - **Section 35(4) (N3-8)**: If a bank's affairs are conducted to the detriment of depositors' interests, the **Central Government** (after considering RBI's report) may BOTH **(a) prohibit receiving fresh deposits** AND **(b) direct RBI to apply under Section 38 for winding up**.

6.  **Board for Financial Supervision (BFS)** (N3-9 — *Depth: asked directly, teach with 1994 trap*).

    - *Link*: Who inside RBI oversees this entire inspection and supervision machinery?

    - **BFS (N3-9)**: Constituted in **November 1994** under the RBI (Board for Financial Supervision) Regulations, **1994** (NOT 1949!) framed under **Section 58 of the RBI Act, 1934**; chaired by the **RBI Governor**; normally meets **monthly**.

7.  **Inspection vs Audit, LFAR Objective & Reporting SCA Lapses** (F2-86, F2-85, F2-84 — *Depth: asked often, teach side by side*).

    - *Link*: Madhavan puts Inspection and Audit side by side—and notes what the Board must do if a statutory auditor commits a serious lapse.

    - **Inspection vs Audit (F2-86)**: Inspection focuses on regulatory/internal compliance, housekeeping, and asset quality; Audit focuses on independent verification of financial truth and fairness and adequacy of internal controls. (Bank audit is NOT *only* for regulatory compliance!)

    - **LFAR (F2-85)**: Identifies gaps and vulnerable areas in operations, risk management, compliance, and internal audit efficacy for the Board.

    - **SCA Lapses (F2-84)**: Board/ACB reviews SCA/SA performance annually and must report serious lapses/negligence to DoS, RBI within **2 months** of annual audit completion.

### 3. Confusions (5)

1.  **Forensic Audit vs Statutory Audit**: Officers think fraud detection is the primary goal of statutory audit. *One-line test*: **Statutory Audit** = true & fair view opinion (fraud detection is incidental); **Forensic Audit** = exhaustive fraud investigation for **court-admissible evidence**.

2.  **ACB–HIA Meeting Frequency**: Exam traps say "twice a year". *One-line test*: If HIA reports to MD&CEO/WTD, ACB must meet HIA **at least quarterly (4 times a year)** without senior management.

3.  **BFS Establishing Year**: Officers pick 1949 (confusing with BR Act). *One-line test*: BFS was constituted in **November 1994** under 1994 Regulations framed under **Section 58 of the RBI Act, 1934**.

4.  **SIA 14 vs SIA 13**: Officers swap IT and ERM standards. *One-line test*: **SIA 14** (superseded by **SIA 520**) = **IT Environment**; **SIA 13** = Enterprise Risk Management.

5.  **Periodic Legal Audit Threshold**: Options list ₹1 cr, ₹5 cr, ₹10 cr, ₹25 cr. *One-line test*: Mandatory periodic legal audit of title deeds applies to credit facilities of **₹5 crore and above**.

### 4. Mind Map

- **Centre**: Bank Audit & Inspection (A26)

  - **Core & Special Audits**

    - Audit Risk = IR x CR x DR

    - Forensic: court fraud proof

    - Revenue: plug fee/int leak

    - Legal Audit: \>= Rs 5 crore

    - IS Audit: risk-based (SIA 14/520)

  - **RBIA & IAD Governance**

    - 9-cell Matrix (Cell C = 100%)

    - Annual risk assessment

    - No outsourcing of IAD

    - HIA \>= 3 yrs, no biz pay

    - ACB meets HIA quarterly

  - **RBI Supervision**

    - s.35(1): RBI inspection

    - s.35(4): Govt deposit ban/wind-up

    - BFS: Nov 1994, s.58 RBI Act

    - LFAR: control gaps to Board

    - SCA lapses -\> RBI in 2m

### 5. Sums (Audit Risk Formula Numerical)

- **Sum 1 (Calculating Audit Risk & Required Detection Risk)**: At a high-volume branch, the auditor assesses Inherent Risk (IR) = 60% (0.60) and Control Risk (CR) = 50% (0.50). (Part A) If Detection Risk (DR) is 20% (0.20), find Audit Risk. (Part B) If the bank's maximum acceptable Audit Risk is 3% (0.03), what maximum Detection Risk can the auditor tolerate?

  - *Why it works*: AR = IR × CR × DR; because the auditor cannot change IR or CR, a lower target AR forces the auditor to lower DR by testing more transactions.

  - *Working 1 (Formula)*:

    - Part A: AR = 0.60 × 0.50 × 0.20 = 0.06 = **6%**.

    - Part B: DR = AR / (IR × CR) = 0.03 / (0.60 × 0.50) = 0.03 / 0.30 = 0.10 = **10%**.

  - *Working 2 (Check)*: Plugging DR = 10% back in: 0.60 × 0.50 × 0.10 = 0.03 = 3% (Exact match!).

  - *Calculator (slow)*: 0.6 × 0.5 × 0.2 = 0.06 (6%); 0.03 ÷ 0.3 = 0.1 (10%).

  - *Calculator (fast)*: 0.6 × 0.5 = 0.3; 0.3 × 0.2 = 0.06; 0.03 ÷ 0.3 = 0.10.

  - *Trap*: Adding IR + CR + DR instead of multiplying gives a nonsensical sum \> 100%.

### 6. Case & 5 Exam Questions

- **5-Mark Case (Chambal Bank, Kota branch)**: Harish, Head of Internal Audit (HIA) of **Chambal Bank**, reviews Kota branch managed by Meenakshi. The branch has High Inherent Business Risk and High Control Risk, a ₹7.5 crore industrial loan whose title deeds have not been re-verified since sanction, and a suspected ₹40 lakh voucher-siphoning case that management wants to prosecute in court. Separately, the bank's MD proposes linking internal auditors' bonuses to branch profit targets and outsourcing the entire Internal Audit Department.

  1.  Which RBIA 9-cell Matrix cell does Kota branch fall into, and what testing intensity is required? *(Ans: **Cell C — Extremely High Risk**, requiring immediate audit attention and **100% transaction testing**.)*

  2.  Which specialised audits apply to (a) the ₹7.5 crore loan's title deeds and (b) the ₹40 lakh suspected siphoning for court prosecution? *(Ans: (a) **Periodic Legal Audit** \[mandatory for exposures ≥ ₹5 crore\]; (b) **Forensic Audit** \[gathers court-admissible fraud evidence\].)*

  3.  Are the MD's proposals to link IAD bonuses to branch profits and outsource Internal Audit permitted under RBI guidelines? *(Ans: **No** to both — IAD remuneration cannot be linked to audited business-line performance, and the Internal Audit Function **cannot be outsourced**.)*

  4.  If Harish reports administratively to the MD&CEO, how often must the Audit Committee of the Board (ACB) meet him without senior management? *(Ans: At least **once every quarter \[4 times a year\]**.)*

  5.  If an RBI inspection under Section 35(1) finds the bank operating to the detriment of depositors, who can prohibit fresh deposits and direct winding-up under Section 35(4)? *(Ans: The **Central Government**, after considering RBI's inspection report.)*

<!-- -->

- **5 Past-Exam Style Questions**:

  1.  Which audit checks whether a branch properly recovered loan interest, locker rent, and BG commission? → **Revenue (Income Leakage) Audit**.

  2.  Which ICAI Standard on Internal Audit originally covered Internal Audit in an IT Environment (now superseded by SIA 520)? → **SIA 14**.

  3.  Under which statute and year's Regulations was the Board for Financial Supervision (BFS) established? → **Section 58 of the RBI Act, 1934; BFS Regulations, 1994 (Nov 1994)**.

  4.  Within how many months of annual audit completion must a bank report serious lapses by SCAs/SAs to RBI (DoS)? → **Within 2 months**.

  5.  Which component of Audit Risk (IR × CR × DR) is directly controlled by the auditor? → **Detection Risk (DR)**.

### 7. Homework

- Harish runs Chambal Bank's RBIA—now Nethra asks Nagalakshmi: "Who sits inside our branch **every week** catching errors before the ink dries, and how many **Statutory Central Auditors (SCAs)** must Vaigai Bank appoint if its assets cross ₹15,000 crore?" *(Answered in A26b opening.)*

### 8. Machine-Checked Coverage Table (A26)

lesson,step,fids,qids

A26,1,F2-56 F2-57 F2-58 F2-59 N3-3,AFM-0336 AFM-0338 AFM-0359

A26,2,N3-4 N3-5 N13-2 N13-4,AFM-0337 AFM-0339 AFM-0340 AFM-0344 AFM-1691 AFM-1692 AFM-1693

A26,3,F2-60 F2-61 F2-62 F2-63 N13-3 N18-5,AFM-0341 AFM-0342

A26,4,F2-71 F2-72 F2-73 F2-74,AFM-0345 AFM-1694

A26,5,F2-83 N3-8,AFM-0356 AFM-0357

A26,6,N3-9,AFM-0358

A26,7,F2-84 F2-85 F2-86,AFM-1690



# Class A26b : Concurrent audit and statutory audit (A11.3, A11.5)

### 1. Goal & Opening

- **Goal**: Master RBI's exact rules on Concurrent Audit (tenure, age limit, conflict bar, fraud reporting) and Statutory Audit of commercial banks (appointment, joint-audit asset slabs, branch coverage, 3+6 year cooling-off, concurrent caps, and 60-day LFAR submission).

- **Opening**: Answering A26's homework at Vaigai Bank's Bodinayakanur branch, Nethra meets two different external Chartered Accountants in the same month: one arrives every Monday to check last week's vouchers in real time (**Concurrent Auditor**), while the other arrives in April to certify the annual Balance Sheet and issue the **Long Form Audit Report (LFAR)** (**Statutory Auditor**). Nagalakshmi warns Nethra: "Never confuse their rules—a concurrent auditor cannot become our statutory auditor, and RBI sets exact caps on tenures, asset slabs, and cooling-off periods." Madhavan draws a crisp two-column rule card on the notepad.

### 2. Steps (6 steps)

1.  **Concurrent Audit: Purpose, RBI Guidelines, Conflict Bar & Misconduct Reporting** (F2-64, F2-65, F2-66 — *Depth: asked often, teach slowly*).

    - *Link*: Why does a bank pay an auditor to check transactions almost as soon as they happen?

    - **Core Purpose (F2-64)**: Shortens the interval between a transaction and its independent examination—acts as an **early warning system** continuously checking internal controls, compliance, and operational limits alongside routine operations. Guidelines on appointment, tenure, and termination are issued by **RBI**.

    - **Conflict Bar (F2-65)**: If any partner of a CA firm is a Director on the bank's Board, **no partner of the same firm** can be concurrent auditor.

    - **Serious Omission/Commission (F2-66)**: After a hearing, bank cancels appointment and reports to **three bodies**: **ACB/LM, RBI, and ICAI**.

2.  **Concurrent Audit Tenures, Age Limit & Four-Tier Escalation Ladder** (F2-67, F2-68, F2-69, F2-70 — *Depth: asked directly in MCQs, teach with number hook*).

    - *Link*: Madhavan gives Nethra the 3-number hook for concurrent auditors: **5 – 3 – 70**.

    - **Tenure & Age (F2-67 to F2-69)**: Max continuous tenure with a **bank = 5 years**; max tenure with a **single branch/unit = 3 years**; max age limit for **retired bank staff = 70 years**.

    - **Escalation Ladder (F2-70)**: Minor irregularities → rectified **on the spot**; Major deficiencies → immediately to **HO/Controlling Office**; Zone-wise quarterly reviews → **ACB/LM**; Frauds → immediately to **IAD (HO), Chief Vigilance Officer (CVO), and Branch Manager (UNLESS Branch Manager is involved)**.

3.  **Statutory Audit: Meaning of "Statute", Qualification, Primary Objective & Appointment** (N18-6, N3-6, N3-7 — *Depth: asked VERY often (10+8+5+4 times), teach slowly*).

    - *Link*: Shifting from weekly checks to the annual Balance Sheet sign-off—what does "Statute" mean, who qualifies, and who appoints bank statutory auditors?

    - **Statute & Scope (N18-6)**: "Statute" = written **law** (BR Act s.30(1)). Conducted annually by an independent external **Chartered Accountant** (or firm whose majority of partners practising in India are CAs, Companies Act s.141(1)). Primary objective = independent opinion on **true and fair view** and statutory compliance (examining advances, PSL, CRR/SLR, CRAR, RBI circulars, internal controls)—**fraud detection** and **operational efficiency recommendations** are NOT the primary objective! Management (not the auditor) prepares financial statements, audit frequency is statutory (not chosen by management), the auditor's report is a **public document**, and RBI can order a special audit under s.30(1B). (BR Act s.30 governs statutory audit, NOT internal audit.)

    - **Appointment (N3-6, N3-7)**:

      - **Private Sector Banks**: Appointed by **Shareholders at AGM** (Companies Act s.139(1)) with **prior annual RBI approval** (BR Act s.30(1A)).

      - **PSBs**: Appointed by **Board/ACB** from RBI-approved panel with prior RBI approval.

      - **Shortlisting (N3-7)**: Commercial banks must shortlist a **minimum of 2 audit firms** in order of preference for every SCA/SA vacancy (not required for reappointment within the 3-year term).

4.  **Joint Audit Threshold (₹15,000 Cr), Asset-Size SCA Caps & Branch Coverage** (F2-75, F2-76, F2-77, F2-78 — *Depth: asked in panel/slab questions, teach with ladder hook*).

    - *Link*: How many statutory audit firms must a bank hire as its balance sheet grows from ₹10,000 crore to ₹25 lakh crore?

    - **Joint Audit (F2-75)**: Commercial banks with previous-year asset size **≥ ₹15,000 crore** MUST have **joint audit (minimum 2 firms**, no common partners/same network); below ₹15,000 crore → minimum 1 firm.

    - **Maximum SCAs/SAs by Asset Size (F2-76, F2-77)**:

      - Up to ₹5 lakh crore → **4**

      - ₹5 lakh crore to ₹10 lakh crore → **6**

      - ₹10 lakh crore to ₹20 lakh crore → **8**

      - ₹20 lakh crore → **12**

      - *Hook*: **5–10–20** lakh crore → **4–6–8–12** firms.

    - **Branch Coverage (F2-78)**: SCAs/SAs must cover at least the **top 20 branches** (or **top 20% of branches** if the bank has \<100 branches) by outstanding advances, covering at least **15% of total gross advances**.

5.  **Tenure (3+6 Years), Cooling-Off & Concurrent Audit-Firm Caps** (F2-79, F2-80, F2-81 — *Depth: asked often, teach with crisp numbers*).

    - *Link*: Can a CA firm audit Vaigai Bank forever, or audit 10 commercial banks at once?

    - **Concurrent-to-Statutory Bar (F2-79)**: Concurrent auditors **cannot** be appointed as SCAs/SAs of the same bank; minimum **1-year cooling-off** before/after SCA/SA tenure for Section 144 non-audit works or RBI-regulated Group Entities.

    - **Tenure & Cooling-Off (F2-80)**: Continuous tenure of **3 years** (annual RBI approval; removal needs prior RBI approval) followed by mandatory **6-year (two tenures) cooling-off** in the same bank even after a part-tenure.

    - **Max Concurrent Audits by One Firm in a Year (F2-81)**: **4** Commercial/SFB/PB/LABs (max **1** PSB or 1 AIFI or RBI), **8** UCBs, **8** NBFCs, and **5** StCBs/CCBs (max 1 StCB). (*Hook: **4–8–8–5***.)

6.  **Long Form Audit Report (LFAR) Submission (60 Days)** (F2-82 — *Depth: asked often (6 times), teach one sharp deadline*).

    - *Link*: After SCAs submit the LFAR highlighting control/advance gaps, how many days does the bank have to send it to RBI?

    - **LFAR Deadline (F2-82)**: Bank must forward the LFAR along with agenda notes and Board/ACB views to the concerned SSM, DoS, RBI **within 60 days** from its submission by the SCA/SA.

### 3. Confusions (5)

1.  **Concurrent Auditor Tenure (Bank vs Branch)**: Officers swap 5 and 3. *One-line test*: **5 years** max with the **bank**; **3 years** max with a **single branch/unit**; **70 years** max age for retired staff.

2.  **Statutory Auditor Tenure & Cooling-Off**: Older notes say 4 years for PSBs. *One-line test*: Harmonised RBI rule = **3 years continuous tenure + 6 years (two tenures) cooling-off** even after a part-tenure.

3.  **Who Appoints Private Bank vs PSB Statutory Auditors**: Officers say RBI appoints them. *One-line test*: **Private banks** = Shareholders at AGM; **PSBs** = Board/ACB from panel—BOTH require **prior RBI approval (s.30(1A))**.

4.  **Primary Objective of Statutory Audit**: Officers pick "detecting fraud" or "improving operational efficiency". *One-line test*: Primary objective = **true and fair view opinion & statutory compliance** (fraud detection is incidental; management prepares the accounts).

5.  **LFAR Deadline (60 Days) vs s.31 Accounts Deadline (3 Months)**: Officers mix up 60 days and 3 months. *One-line test*: **Audited accounts to RBI (s.31) = 3 months**; **LFAR with Board/ACB views to RBI = 60 days** of receipt from SCA/SA.

### 4. Mind Map

- **Centre**: Concurrent & Statutory Audit (A26b)

  - **Concurrent Audit**

    - Near real-time early warning

    - Tenure: 5y bank / 3y branch

    - Retired staff age \<= 70

    - Director's CA firm barred

    - Fraud -\> IAD, CVO, BM

    - Cancel -\> ACB, RBI, ICAI

  - **Statutory Audit Rules**

    - Statute = Law (BR s.30)

    - CA qualified; public report

    - Pvt: AGM; PSB: Board (+RBI)

    - Shortlist \>= 2 per vacancy

    - 3y term + 6y cooling-off

    - LFAR to RBI in 60 days

  - **Slabs & Caps**

    - =15,000 cr -\> Joint (\>=2)

    - \<=5/10/20/\>20L cr -\> 4/6/8/12

    - Top 20 branches & \>=15% adv

    - Firm cap: 4 Bks / 8 UCB / 8 NBFC / 5 StCB

### 5. Sums (Branch Coverage & Joint-Audit Asset Slab Check)

- **Sum 1 (Branch Coverage & Joint Audit Calculation)**: A Commercial Bank has total assets of ₹6,20,000 crore, 80 branches, and total gross advances of ₹4,00,000 crore. Determine: (a) whether joint audit is mandatory, (b) the maximum permitted SCAs, (c) minimum number of top branches SCAs must cover, and (d) minimum rupee value of gross advances SCAs must cover.

  - *Why it works*: Applies RBI's exact statutory-audit thresholds—joint audit at ≥₹15,000 cr, asset slab cap (\>₹5L to ₹10L cr = 6), \<100 branches rule (top 20% of branches), and 15% gross advances floor.

  - *Working 1 (Formula)*:

    - \(a\) Assets ₹6,20,000 cr ≥ ₹15,000 cr → **Joint audit mandatory (minimum 2 firms)**.

    - \(b\) Slab \> ₹5,00,000 cr up to ₹10,00,000 cr → **Maximum 6 SCAs**.

    - \(c\) Bank has 80 branches (\< 100) → 20% of 80 = 80 × 0.20 = **16 branches** (top 16 by advances).

    - \(d\) Minimum advances covered = 15% of ₹4,00,000 cr = 4,00,000 × 0.15 = **₹60,000 crore**.

  - *Working 2 (Check)*: 10% of 4,00,000 = 40,000 + 5% (20,000) = **₹60,000 crore**; 10% of 80 = 8 × 2 = **16 branches**.

  - *Calculator (slow)*: 80 × 20 % = 16; 400000 × 15 % = 60000.

  - *Calculator (fast)*: 80 × 0.2 = 16; 400000 × 0.15 = 60000.

  - *Trap*: Blindly picking "20 branches" when the bank has fewer than 100 branches (80 branches → top 20% = 16 branches).

### 6. Case & 5 Exam Questions

- **5-Mark Case (Sabarmati Bank, Surat branch)**: Jignesh, a Chartered Accountant, has served as external Concurrent Auditor of **Sabarmati Bank** for 4.5 years (including 3 years at Surat branch). Chief Compliance Officer Kavita notes that Sabarmati Bank's assets reached ₹18,000 crore on 31 March, and the bank now wants to (i) keep Jignesh at Surat branch for a 4th year, (ii) appoint Jignesh's firm as Statutory Central Auditor (SCA) next year, and (iii) appoint only 1 SCA firm. Separately, the current SCA submitted its LFAR on 10 May.

  1.  Can Jignesh continue at Surat branch for a 4th year, and what is his maximum continuous tenure with Sabarmati Bank? *(Ans: **No** — max tenure at a single branch is **3 years**; max continuous tenure with the bank is **5 years**.)*

  2.  Can Jignesh's firm be appointed as SCA of Sabarmati Bank next year? *(Ans: **No** — concurrent auditors of a bank cannot be appointed as SCAs/SAs of the same bank, and a minimum 1-year cooling-off gap applies for non-audit/Group Entity assignments.)*

  3.  Can Sabarmati Bank appoint only 1 SCA firm given its asset size of ₹18,000 crore? *(Ans: **No** — banks with assets ≥ ₹15,000 crore must conduct **joint audit by a minimum of 2 audit firms** with no common partners/network.)*

  4.  How many audit firms must Sabarmati Bank shortlist per SCA vacancy before seeking RBI approval, and for how many years is an SCA appointed? *(Ans: Shortlist a **minimum of 2 firms** in order of preference per vacancy; continuous tenure is **3 years** followed by a **6-year cooling-off**.)*

  5.  Within how many days of 10 May must Sabarmati Bank forward the LFAR with Board/ACB views to RBI? *(Ans: Within **60 days** from submission by the SCA.)*

<!-- -->

- **5 Past-Exam Style Questions**:

  1.  What is the maximum age limit for retired bank staff engaged as concurrent auditors? → **70 years**.

  2.  One audit firm can concurrently take up statutory audit of at most how many Commercial Banks, UCBs, NBFCs, and StCBs/CCBs in a year? → **4 Commercial Banks (max 1 PSB/AIFI/RBI), 8 UCBs, 8 NBFCs, 5 StCBs/CCBs**.

  3.  Who appoints the statutory auditors of a private sector bank? → **Shareholders at the AGM (Companies Act s.139(1)), with prior annual RBI approval (BR Act s.30(1A))**.

  4.  For a serious act of omission or commission by an external concurrent audit firm, to which three bodies must the bank report after cancelling the appointment? → **ACB/LM, RBI, and ICAI**.

  5.  What is the maximum number of SCAs/SAs permitted for a commercial bank with asset size above ₹20,00,000 crore? → **12 SCAs/SAs**.

### 7. Homework

- Module A is now complete—Ezhil's spice shop is ready to incorporate as a company in Module B. Before we open Module B, check: what is the one big difference between a sole trader's capital account and a company's Share Capital? *(Links to Module B opening.)*

### 8. Machine-Checked Coverage Table (A26b)

lesson,step,fids,qids

A26b,1,F2-64 F2-65 F2-66,AFM-0343 AFM-1696 AFM-1697

A26b,2,F2-67 F2-68 F2-69 F2-70,

A26b,3,N3-6 N3-7 N18-6,AFM-0346 AFM-0347 AFM-0348 AFM-0349 AFM-0350 AFM-0351 AFM-0352 AFM-1698 AFM-1699 AFM-1700 AFM-1701

A26b,4,F2-75 F2-76 F2-77 F2-78,AFM-0353

A26b,5,F2-79 F2-80 F2-81,AFM-0355

A26b,6,F2-82,AFM-0354

A26,MOVE,,AFM-1695



## End-of-Part Notes (A26 & A26b)

- **A26 Balance**: A26 is rich (25 facts, 18 questions) but flows cleanly from Audit Risk & specialised audits (Steps 1–2) to RBIA & HIA governance (Steps 3–4) and RBI Inspection/BFS (Steps 5–7).

- **A26b Balance**: A26b is crisp and high-yield (18 facts, 18 questions) with exact numerical hooks (5-3-70, 4-6-8-12, 4-8-8-5, 3+6, 60 days). AFM-1695 (internal audit objective, citing F2-60, F2-72, F2-86 from A26) is marked A26,MOVE,,AFM-1695.
