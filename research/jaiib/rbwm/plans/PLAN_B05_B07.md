JAIIB RBWM Class Plans — B05 to B07 (Round 1)
Input Verification
* B05_facts.csv: 49 rows, last ID F2-42 (matches)
* B05_questions.csv: 44 rows, last ID RBWM-1210 (matches)
* B06_facts.csv: 53 rows, last ID N17-13 (matches)
* B06_questions.csv: 57 rows, last ID RBWM-1230 (matches)
* B07_facts.csv: 57 rows, last ID F2-117 (matches)
* B07_questions.csv: 46 rows, last ID RBWM-1253 (matches)
* pattern.md: opened and read (Parts 4 and 5 used for sum types, case types, and 2027 question forms).


________________


Class B05: Current Accounts
1. Goal & Opening
* Goal: Decide who can open a current account, complete its KYC/documentation cleanly, enforce RBI's ₹10 crore current-account exposure discipline, and handle transfers, closures, and deceased-holder interest without tripping on traps.
* Opening: At Bhadra Bank's Davanagere branch, Veeresh, who runs a busy cotton-yarn wholesale shop near Mandipet, walks up to Chethan's desk with a thick bundle of cheques and asks for a savings account "that pays interest and lets me withdraw ten times a day." Chethan reaches for a savings form, but Poornima stops him: "Look at his cheque bundle, Chethan — does he need interest, or does he need unlimited movement? And before you open a current account for him, check how much his firm has already borrowed from other banks." That single shopkeeper's folder carries the whole class — from demand deposits and zero-interest rules, through KYC/OVDs and business-entity papers, to the ₹10 crore exposure rule, branch transfer, and closure.
2. Steps (6 Steps)
* Step 1 — Demand Deposits, CASA & DICGC Safety (Asked often — teach slowly with example)
   * Link: Veeresh wants money he can pull out any minute; first distinguish demand deposits from term deposits and show why banks love CASA.
   * Explain demand deposit (money you can pull out across the counter or by cheque without prior notice — Current and Savings, together called CASA) vs term/time deposit (FD/RD locked for a fixed period).
   * Explain debtor–creditor relationship ([FACT?] — standard banking law tested 7x in RBWM-1188): when Veeresh deposits cash into his account, the bank owes him that money, so the bank is Debtor and depositor is Creditor (reverses on a loan).
   * Why banks chase CASA: lowest cost of funds (0% on Current, modest on Savings).
   * DICGC deposit insurance: up to ₹5,00,000 per depositor (principal + interest combined) in the same right and same capacity (old trap: ₹1,00,000 before Feb 4, 2020; different capacities insured separately); under RBI All-Inclusive Directions (AID), DICGC pays within 90 days even before liquidation (Sec 18A, w.e.f. Sept 1, 2021).
* Step 2 — Current Account Features, Zero-Interest Rule & Deceased-Holder Exception (Asked often — teach slowly with sum)
   * Link: Veeresh asks why he gets no interest on a current account, and what happens if a sole proprietor dies leaving money in it.
   * Current Account vs Savings Account side by side: Current = 0% interest, unlimited deposits/withdrawals, overdraft facility, higher minimum balance, value-added business tools (CMS, multi-city clearing, bulk NEFT/RTGS/NACH), built for sole proprietors, partnerships, LLPs, companies, trusts, institutions.
   * Zero-interest rule + the one exam-favourite exception: no interest is paid on current accounts, EXCEPT balances of a deceased individual or sole proprietorship earn savings bank interest from the date of death till repayment (worked sum below!).
* Step 3 — Opening Accounts for Business Entities & Operating Mandates (Asked occasionally — clear lines + entity card)
   * Link: Veeresh's brother runs an LLP and his cousin sits on a temple trust — Chethan asks what papers change when the customer is not one individual.
   * Sole proprietorship: CDD of proprietor + any 2 listed business proofs (or 1 proof with contact-point verification); nomination IS available (if refused, record refusal/declaration — never deny or delay opening).
   * Partnership: agreement to share profits carried on by all or any acting for all; every partner is jointly and severally liable.
   * LLP: body corporate with separate legal entity & perpetual succession; min 2 partners, min 2 individual designated partners (at least 1 resident in India); papers: Certificate of Incorporation, LLP Agreement, PAN, partner resolution, BO/signatory OVDs, registered/business address.
   * Company: Public = 7+ persons, Private = 2+ persons; needs Board Resolution + Power of Attorney (PoA) to officers. Explain PoA briefly (General vs Special; ends automatically on principal's death/insanity/insolvency; no sub-delegation or nomination).
   * Trust: registration certificate, trust deed, PAN/tax declaration, attorney/BO KYC, names of trustees/settlor/protector/beneficiaries; operated strictly per trust deed; trustee insolvency does not touch trust funds; no set-off against personal dues.
   * HUF & Survivorship mandates: account-payee cheque in Karta's name can be collected into HUF account with HUF mandate & precaution; survivorship styles = E or S, Anyone or S, Former or S, Latter or S.
* Step 4 — KYC, The 6 OVDs, Risk Categories, V-CIP & CKYCR (Asked very often — teach slowly with memory hooks)
   * Link: Before Chethan keys Veeresh's details into CBS, Rahmath hands him the KYC checklist — the single highest-frequency topic in this class.
   * Board-approved KYC Policy — 4 pillars (memory hook C-R-C-M: Customer Acceptance Policy, Risk Management, Customer Identification Procedure, Monitoring of Transactions; PMLA 2002 / PML Rules 2005).
   * CAP: no anonymous/fictitious/benami accounts; if CDD cannot be done (non-cooperation), refuse/close account and consider STR.
   * CIP rules: NEVER seek introductions from existing account holders (old practice banned); NEVER outsource KYC compliance decision-making (BCs can only assist operationally); V-CIP is on par with face-to-face KYC and MUST keep an independent verification + audit trail.
   * The 6 OVDs (memory hook P-D-A-V-N-N: Passport, Driving Licence, Aadhaar proof, Voter ID, NREGA job card, NPR letter). PAN card and Ration card are NOT OVDs — PAN (or Form 60) is a separate mandatory tax identifier. Utility bill (electricity, telephone, post-paid mobile, piped gas, water) is a deemed address OVD only if ≤ 2 months old.
   * Risk categorisation & periodic updation: Low / Medium / High (keep category confidential — no tipping off). Updation cycle 2 / 8 / 10 years (High = 2, Medium = 8, Low = 10). No change in KYC → self-declaration via registered email/mobile, ATM, or digital channels (no branch visit needed).
   * CKYCR: operated by CERSAI (authorised Nov 26, 2015); SCBs upload all new individual accounts opened on/after Jan 1, 2017 within 10 days.
* Step 5 — RBI Current Account Exposure Discipline (₹10 Crore Rule) & Ineligible Persons (Asked often — teach slowly with math check)
   * Link: Now Poornima asks the clinching question: Veeresh's wholesale group already has ₹12 crore in loans at three other banks — can Bhadra Bank legally open his current account?
   * Who cannot open a Current Account: minors (cannot contract or take OD), persons of unsound mind, undischarged insolvents, anonymous/benami entities.
   * RBI Current Account Discipline (effective April 1, 2026):
      * Cash Credit (CC): no restriction.
      * Aggregate banking-system exposure < ₹10 crore: any bank may freely maintain Current/OD accounts. (Old trap: ₹5 crore under the 2020/2022 rule — raised to ₹10 crore w.e.f. Apr 1, 2026!)
      * Aggregate exposure ≥ ₹10 crore: a bank may maintain Current/OD ONLY if it holds ≥ 10% share in aggregate exposure OR ≥ 10% share in aggregate fund-based exposure (if no bank or only one bank meets 10%, the top 2 exposure banks may maintain CA/OD).
      * Ineligible banks: may open only a Collection Account and must remit credited funds within 2 working days to the borrower's designated CC/CA/OD account.
      * Monitoring: review at least half-yearly; if a bank turns ineligible, notify customer within 1 month and convert/close within 3 months.
      * Exemptions & ban: FEMA, statutory/regulator-mandated, and regulated-entity accounts are exempt; current accounts must NEVER be used as pass-through channels for third-party transactions.
* Step 6 — Same-Bank Transfer, Existing-Customer Rule & Account Closure (Never/rarely asked — clear concise card)
   * Link: Two months later, Veeresh shifts his godown to Hubballi and asks if he needs fresh KYC to move or close his account.
   * Same-bank transfer: execute immediately on receipt; existing full KYC remains valid across branches if periodic updation is not due; existing KYC-compliant customers need no fresh CDD for another account/service (tracked at UCIC level). Term deposits are freely transferable across branches.
   * Refusal of PAN/Form 60: if customer states in writing they won't submit PAN (or e-document) / Form 60 (note: IT Rules 2026 Rule 159(2) replaces Form 60 with Form 97), bank must close the account.
   * Voluntary closure: collect unused cheque leaves & debit/ATM cards, settle pending charges/OD, obtain signatures per mode of operation.
3. Depth Summary
* Steps 1, 2, 4, 5: Asked often (slow teaching + examples + calculations).
* Step 3: Asked occasionally (structured entity card).
* Step 6: Rarely/never asked (crisp one-line rules card).
4. Confusions (5 Pairs)
1. PAN card vs OVD: One-line test — Is it one of the 6 OVDs (P-D-A-V-N-N)? No: PAN (or Form 60) is a mandatory tax identifier, never an OVD.
2. Utility bill age (2 months) vs Cheque validity (3 months): One-line test — Utility bill as deemed address OVD must be ≤ 2 months old, not 3 or 6 months.
3. Current account 0% interest vs Deceased sole proprietor: One-line test — Alive = 0%; deceased individual/sole proprietor = Savings Bank rate from date of death till repayment.
4. Old ₹5 crore vs New ₹10 crore CA discipline threshold (Apr 1, 2026): One-line test — Today (w.e.f. Apr 1, 2026), free below ₹10 crore; at ≥ ₹10 crore, bank needs ≥ 10% exposure share (else collection account, 2-working-day sweep).
5. KYC updation intervals (2 / 8 / 10 yrs) vs CKYCR upload (10 days): One-line test — High = 2 yrs, Medium = 8 yrs, Low = 10 yrs; CKYCR upload to CERSAI = 10 days.
5. Mind Map
* Centre: Current Accounts (B05)
   * Demand & CASA → Current + Savings; Bank = Debtor; DICGC ₹5L (90d AID)
   * Features & Interest → Unlimited txns, OD, CMS; 0% interest; Deceased sole prop = SB rate
   * Entity Papers → Prop (2 proofs); LLP (2 partners); Co (Board res + PoA); Trust (deed, no set-off)
   * KYC & CKYCR → 4 pillars (CRCM); 6 OVDs (no PAN/Ration); 2/8/10 yrs; CERSAI 10 days; V-CIP audit trail
   * ₹10 Cr Discipline → <₹10 cr free; ≥₹10 cr needs ≥10%; Collection a/c 2 days; 1m notice / 3m close
   * Transfer & Close → Immediate transfer; No fresh CDD; PAN refusal = close
6. Sums (Four-Function Calculator)
* Sum 1 — Deceased Sole Proprietor Current Account Interest (Modeled on RBWM-1210)
   * Problem: A deceased sole proprietor leaves ₹6,00,000 in a current account. Settlement takes 73 days; prevailing savings rate is 3.5% p.a. (365-day year). Calculate interest payable.
   * What examiner leaves out: Never says "use savings rate" — expects you to know the deceased-sole-proprietor exception and 365-day basis.
   * Slow recipe: 600000 × 3.5 = 2100000 → ÷ 100 = 21000 (1 year's interest) → × 73 = 1533000 → ÷ 365 = ₹4,200.
   * Fast recipe: 600000 × 0.035 × 73 ÷ 365 = ₹4,200.
* Sum 2 — Current Account 10% Exposure Share Check (Modeled on pattern.md Form 7, updated to Apr 1, 2026 ₹10 cr rule)
   * Problem: A borrower has ₹16 crore aggregate exposure (Bank P ₹9 cr, Bank Q ₹5.5 cr, Bank R ₹1.5 cr). Can Bank R open a Current Account?
   * What examiner leaves out: Does not state the 10% threshold or that ₹16 cr ≥ ₹10 cr triggers the restriction.
   * Slow recipe: 1.5 ÷ 16 = 0.09375 → × 100 = 9.375%. Since 9.375% < 10%, Bank R cannot open a Current Account; it may open only a Collection Account (remit within 2 working days).
   * Fast recipe: 10% of 16 = 1.6 cr; Bank R has 1.5 cr < 1.6 cr → Collection Account only.
7. Case (5-Mark) + 5 Past-Exam Style Questions
* 5-Mark Case (Another Bank & Town): Narmada Commercial Bank, Indore branch. Malwa Spices Pvt. Ltd. already has total banking-system exposure of ₹15 crore across three banks (Bank X: ₹8 cr; Bank Y: ₹5.7 cr; Narmada Bank: ₹1.3 cr). The company asks Narmada Bank to open a regular Current Account and offers an electricity bill dated 4 months ago plus the managing director's PAN card as sole address proof. Separately, a retired sole proprietor who held a current account with ₹4,00,000 balance at the same branch passed away 90 days ago; the branch paid only principal with zero interest.
   1. Can Narmada Bank open a regular Current Account for Malwa Spices Pvt. Ltd. under the rules effective April 1, 2026? (No — aggregate exposure ₹15 cr ≥ ₹10 cr, and Narmada Bank's share is 1.3/15 = 8.67% < 10%; only a Collection Account with 2-working-day remittance is allowed.)
   2. Can the 4-month-old electricity bill be accepted as a deemed OVD for address proof? (No — utility bills must be ≤ 2 months old.)
   3. Is the managing director's PAN card an OVD? (No — PAN is a mandatory tax identifier, not one of the 6 OVDs.)
   4. Was the branch right to pay zero interest on the deceased sole proprietor's ₹4,00,000 current account? (No — a deceased individual/sole proprietor's current account earns savings bank interest from date of death till repayment.)
   5. If Narmada Bank later becomes ineligible on an existing current account during a half-yearly review, what are its notice and closure/conversion timelines? (Notify within 1 month; convert or close within 3 months.)
* 5 Standalone Past-Exam Style Questions:
   1. Which agency operates the Central KYC Records Registry (CKYCR), and within how many days must SCBs upload new individual KYC records? (CERSAI; within 10 days.)
   2. Which of the following statements about V-CIP is INCORRECT: (a) on par with face-to-face KYC, (b) requires independent verification, (c) audit trail is optional, (d) requires informed consent? ((c) Audit trail is mandatory.)
   3. Periodic KYC updation for High, Medium, and Low risk customers is required at least once every ___ years respectively. (2, 8, and 10 years.)
   4. When a bank is placed under RBI All-Inclusive Directions (AID), within how many days must DICGC pay insured depositors up to ₹5 lakh? (90 days.)
   5. Which of the following is prohibited during Customer Identification Procedure (CIP): seeking introductions from existing customers, accepting Aadhaar, or obtaining Form 60? (Seeking introductions from existing customers.)
8. Homework
* Question for B06: Veeresh's cashier opens a zero-balance savings account for his elderly mother, who doesn't touch it for 28 months — does the bank close it, charge a minimum-balance fine, or stop paying interest? (Answered in B06's opening story.)
Machine-Checked Coverage Table (B05)
lesson,step,fids,qids
B05,1,F2-1 F2-2 F2-3 F2-4 F2-5,RBWM-0156 RBWM-1185 RBWM-1186 RBWM-1187 RBWM-1188 RBWM-1189
B05,2,F2-7 F2-11 F2-12 F2-13 F2-14 F2-15,RBWM-0157 RBWM-0158 RBWM-0159 RBWM-0160 RBWM-1191 RBWM-1210
B05,3,F2-16 F2-17 F2-18 F2-19 F2-20 F2-26 F2-27 F2-28 F2-29,RBWM-1202 RBWM-1206
B05,4,N2-1 N2-2 N2-3 N2-4 N2-5 N2-6 N2-7 N2-8 N12-2 N12-3 N12-4 N12-5 N12-6,RBWM-0161 RBWM-0163 RBWM-0164 RBWM-0165 RBWM-0166 RBWM-0167 RBWM-0168 RBWM-0169 RBWM-0170 RBWM-0171 RBWM-0172 RBWM-0173 RBWM-0174 RBWM-0175 RBWM-1193 RBWM-1194 RBWM-1195 RBWM-1196 RBWM-1197 RBWM-1199 RBWM-1200 RBWM-1201 RBWM-1204
B05,5,F2-21 F2-22 F2-23 F2-24 F2-25,RBWM-0176 RBWM-0177 RBWM-0178 RBWM-1205
B05,6,F2-30 F2-31 F2-32 F2-33 F2-40 F2-42,
B05,SAME,F2-6 F2-8 F2-9 F2-10 F2-41,
B05,CHECK,,RBWM-0162 RBWM-0179 RBWM-0180

* CHECK notes (B05):
   * RBWM-0162: PPI (Prepaid Payment Instrument) loading/balance caps and liability (F2-185..188) are not in B05_facts.csv; belongs in the cards/PPI payment-products class.
   * RBWM-0179 & RBWM-0180: Minor and visually impaired account rules (F2-50, F2-51, N2-13, F1-108) are housed in B06_facts.csv rather than B05_facts.csv; B05 teaches why minors cannot open a current account (F2-12, RBWM-1205) and B06 teaches the full minor/visually impaired rules.
   * Pattern vs Fact disagreement: pattern.md Part 5 Form 7 cites the old ₹5 crore–₹50 crore current-account exposure band, whereas F2-21/F2-22 confirm that effective April 1, 2026 the threshold is ₹10 crore (free below ₹10 crore; ≥10% share at ≥₹10 crore). Plan follows F2-21/F2-22.


________________


Class B06: Savings Accounts & Sleeping Accounts
1. Goal & Opening
* Goal: Master every rule on regular savings accounts, BSBDA, PMJDY, Small Accounts, special-category customers (minors, visually impaired, illiterate, third gender, SHGs), savings interest, inoperative/unclaimed accounts, and the November 2025 nomination rules.
* Opening: Carrying over from B05's homework, Veeresh's cashier brings his mother, Gowramma, to Chethan's desk at Bhadra Bank, Davanagere. Her old savings passbook hasn't had a single entry from her in 28 months — only quarterly interest credits. Behind her in the queue stand a 12-year-old schoolgirl with her mother, a visually impaired college lecturer who wants a cheque book, and a daily-wage helper without an OVD. Poornima smiles at Chethan: "One savings counter, six RBI rulebooks — let's handle every person in this queue without turning a single eligible customer away."
2. Steps (7 Steps)
* Step 1 — Savings Account Basics, CASA Ratio & Core Savings (Asked often — clear intro + formula)
   * Link: Before solving the queue, Chethan checks why savings accounts are the backbone of retail banking.
   * Savings deposit = interest-bearing demand deposit with withdrawal restrictions; combines DICGC safety (up to ₹5 lakh), liquidity, interest, and DBT/UPI gateway.
   * Core Savings Account: basic day-to-day transactional account (not for high long-term investment return); generally no overdraft (except scheme-specific like PMJDY).
   * CASA Ratio = (Current Deposits + Savings Deposits) / Total Deposits × 100 — lowers cost of funds, widens NIM, sticky retail core.
* Step 2 — Financial Inclusion Accounts: BSBDA & PMJDY (Asked very often — teach slowly with side-by-side table)
   * Link: First in line is a contract nurse asking for a zero-balance account with a free debit card and cheque book.
   * BSBDA (replaced "No-frills" accounts in Aug 2012):
      * Zero minimum balance; unlimited free cash/electronic deposits.
      * At least 4 free withdrawals/month (including ATM/transfers); digital payments (UPI, NEFT, RTGS, IMPS, PoS) do NOT count toward the 4 withdrawals (old trap: electronic transfers used to count).
      * Free ATM/ATM-cum-Debit card (zero issuance/annual renewal fee) + minimum 25 free cheque leaves/year (mandatory free from Apr 1, 2026 along with internet/mobile banking & passbook).
      * One BSBDA across all banks; convert existing SB to BSBDA within 7 days; close any other existing SB in the same bank within 30 days.
   * PMJDY: zero minimum balance; accounts opened after 28.08.2018 get RuPay card with ₹2 lakh accident cover (old: ₹1 lakh) and ₹10,000 overdraft for ages 18–65 (old: ₹5,000, age 18–60).
* Step 3 — Small Accounts (BSBDA-Small): The 50K / 10K / 1L & 12+12 Rule (Asked very often — teach slowly with calendar example)
   * Link: Next is the daily-wage helper who has no OVD yet — Chethan opens a Small Account with a self-attested photo, and Rahmath recites the exact caps.
   * 3 Hard Caps (memory hook 50 – 10 – 100): max balance at any point ₹50,000; max monthly withdrawals/transfers ₹10,000; max annual aggregate credits ₹1,00,000 (Govt grants/welfare excluded).
   * Validity (12 + 12 months from opening): operational for 12 months initially; extends for another 12 months (total 24 months from opening, NOT from date of application proof!) if proof of OVD application is submitted within the first 12 months.
   * Foreign remittances: strictly NOT allowed in a Small Account until full KYC is completed.
* Step 4 — Who Can & Cannot Open Savings Accounts + Special Customer Categories (Asked very often — teach slowly with look-alike contrasts)
   * Link: Now the 12-year-old girl, the visually impaired lecturer, and a women's SHG step up — each tests a classic exam trap.
   * Eligible: individuals legally able to contract (18+, sound mind), minors, illiterate/visually impaired persons, HUF Karta, Schedule I bodies (SHGs, Section 8 non-profit companies, registered societies, DWCRA). NOT permitted: commercial/trading concerns, Govt departments, municipal bodies, political parties.
   * Minors (effective July 1, 2025): any age via natural/legal guardian or mother (even while father is alive); age 10+ years may open & operate independently; NEVER overdrawn; banks may offer ATM/debit card, internet banking, cheque book per risk policy; on turning 18, take fresh instructions, specimen signature, balance confirmation, and fresh photograph.
   * Visually impaired vs Illiterate vs Lost both hands:
      * Visually impaired: MUST be offered ALL facilities (cheque book incl. third-party cheques, ATM/talking ATM with Braille, internet banking, locker, loans, cards) without discrimination; NEVER equate with illiterate; branch cash withdrawal paid in presence of another bank officer (no outside witness unless customer requests).
      * Illiterate borrower: loan terms explained before an independent witness who is NOT a bank employee.
      * Old/sick/incapacitated or lost both hands: valid via thumb/toe impression or physical mark identified by 2 independent witnesses including a responsible bank official.
   * Third Gender: mandatory 'third gender' option on ALL RBI/bank forms.
   * SHGs: CDD of office bearers only suffices to open savings account; all-member CDD only at credit linking.
* Step 5 — Savings Interest Rate, Calculation & Minimum Balance Charges (Asked often — clear rules + old traps)
   * Link: The lecturer asks who sets his savings interest rate and whether a frozen account stops earning interest.
   * Deregulated (w.e.f. Oct 25, 2011): set by each bank under a Board-approved policy (NOT RBI/IBA).
   * Uniform rate on end-of-day balances up to ₹1 lakh; differential rates allowed above ₹1 lakh.
   * Daily product basis (old trap: min balance between 10th and last day abolished in 2010), credited quarterly or shorter (old: half-yearly barred), even on frozen or inoperative accounts.
   * Minimum balance shortfall: at least 1 month's notice before changing limit/penalty; proportionate charges; never turn balance negative; Govt scholarship accounts = zero minimum balance/credit limits.
* Step 6 — Inoperative Accounts (>2 Years) & Unclaimed Deposits (≥10 Years / DEAF) (Asked very often — resolves Opening Homework!)
   * Link: Back to Gowramma's 28-month untouched passbook — Chethan answers the homework question cleanly.
   * 1 year: annual review & customer alert. Customer-induced includes Standing Instructions & auto-renewals; bank-induced (interest credits/charges) do NOT keep an account operative.
   * > 2 years (no customer-induced txns): Inoperative (applies to SB and Current). Exempt: zero-balance Govt scholarship / DBT / EBT accounts segregated in CBS are NEVER marked inoperative.
   * Reactivation: within 3 working days, zero charge, no minimum balance penalty while inoperative, SB interest continues throughout, fresh KYC documents submitted, monitored for at least 6 months after reactivation. (Also note: non-completion of periodic KYC — e.g., 10-year low-risk due — can trigger transaction restrictions.)
   * ≥ 10 years: Unclaimed Deposit, transferred to RBI's DEA Fund (DEAF) with a unique UDRN; bank files annual unclaimed return to RBI within 30 days of calendar year close.
* Step 7 — Value-Added Instruments, Cheques/DDs & November 2025 Nomination Rules (Asked very often — teach slowly with 2025 update)
   * Link: Before leaving, Gowramma wants to add her three grandchildren as nominees on her savings account and locker.
   * Passbook/Cheques/NEFT/DD: free passbook/monthly statement (branch address/phone, MICR, IFSC, intelligible entries, upfront DICGC details); min 25 free cheque leaves/year on request without physical visit; online outward NEFT free for SB holders (w.e.f. Jan 1, 2020; other outward NEFT caps ₹2.50 / ₹5 / ₹15 / ₹25 + GST; inward always free); Cheque/DD validity = 3 months (from Apr 1, 2012); DD/remittance/TC ≥ ₹50,000 only by account debit or cheque (never cash); open uncrossed cheque encashable by non-account holder at drawee/CBS branch (crossed cheque only via account).
   * Nomination Rules, 2025 (Banking Laws Amendment Act, 2025 notified 15 April 2025; effective 1 November 2025, replacing 1985 Rules / Forms DA1–DA3 with unified Nomination Form & e-nomination under amended Secs 45ZA/45ZC/45ZE):
      * Up to 4 nominees (old: 1).
      * Deposits: simultaneous (% shares) OR successive (ordered chain).
      * Safe custody & Lockers: successive ONLY (no % share!).
      * Joint locker: nomination/change/cancellation must be made jointly by all hirers; on death of one hirer in a joint-signature locker with nominee, access given jointly to nominee(s) and survivor(s).
   * Deceased claim delay: settle within 15 calendar days (F2-92 in B07); bank-attributable delay compensation = Bank Rate + 4% p.a. for deposit claims (vs ₹5,000/day for locker/safe-custody claims).
3. Depth Summary
* Steps 2, 3, 4, 6, 7: Asked very often (slow teaching + tables + calendar/case drills).
* Steps 1, 5: Asked often (crisp rules + CASA formula).
4. Confusions (5 Pairs)
1. Small Account ₹50,000 vs ₹1,00,000: One-line test — ₹50,000 is max balance at any point; ₹1,00,000 is max aggregate credits in a financial year; ₹10,000 is max monthly withdrawals/transfers.
2. BSBDA 7 days vs 30 days: One-line test — Convert existing SB to BSBDA in 7 days; close any other existing SB in the same bank in 30 days.
3. Visually impaired vs Illiterate customer: One-line test — Visually impaired gets cheque book & all facilities with no outside witness; illiterate borrower needs a non-bank witness for loan terms.
4. Deposits vs Lockers under 2025 Nomination Rules: One-line test — Both allow up to 4 nominees, but deposits allow simultaneous OR successive, whereas lockers/safe custody allow successive ONLY.
5. Deposit delay compensation vs Locker delay compensation: One-line test — Deposit claim delay = Bank Rate + 4% p.a.; locker/safe-custody claim delay = ₹5,000/day.
5. Mind Map
* Centre: Savings & Sleeping Accounts (B06)
   * Inclusion → BSBDA (0 bal, 4 w/d, 25 chq, 7d/30d); PMJDY (₹2L RuPay, ₹10k OD 18-65); Small A/c (50k/10k/1L, 12+12m, no forex)
   * Eligibility → Minor 10+ (no OD, mother OK); Blind (all facilities, no outside witness); Illiterate (non-bank witness); Third gender; SHG (office bearers)
   * Interest & Charges → Board policy; Daily product; Uniform ≤₹1L; Quarterly; 1m notice, never negative
   * Sleeping Accounts → >1y review; >2y Inoperative (0 fee, 3d activate, 6m watch; DBT exempt); ≥10y DEAF (UDRN, 30d return)
   * Nomination 2025 → Eff Nov 1, 2025; Max 4; Deposits sim/succ; Lockers succ only; Bank Rate+4% delay
6. Sums (Four-Function Calculator)
* Sum 1 — CASA Ratio (Modeled on RBWM-0195)
   * Problem: A branch has Current Deposits ₹180 cr, Savings Deposits ₹420 cr, and Term Deposits ₹600 cr. Find the CASA ratio.
   * What examiner leaves out: Gives Term Deposits instead of Total Deposits — you must add all three first!
   * Slow recipe: 180 + 420 = 600 (CASA) → 600 + 600 = 1200 (Total Deposits) → 600 ÷ 1200 = 0.5 → × 100 = 50%.
   * Fast recipe: (180 + 420) ÷ (180 + 420 + 600) × 100 = 50%.
* Sum 2 — Small Account 12+12 Month Expiry Date (Modeled on RBWM-0215)
   * Problem: A Small Account is opened on 10 March 2025 without OVD. Proof of OVD application is submitted on 20 January 2026. If no OVD is given later, until when does the account stay operational?
   * What examiner leaves out: Traps you into adding 12 months to January 2026 (Jan 2027) instead of 24 months from opening (March 2027).
   * Recipe: Opening = March 2025. Proof submitted in Jan 2026 (within first 12 months → qualifies). Extension = 24 months from opening = March 2027.
7. Case (5-Mark) + 5 Past-Exam Style Questions
* 5-Mark Case (Another Bank & Town): Sahyadri Bank, Mysuru branch. (a) Ramesh opens a Small Account in February 2025 without OVD and submits proof of Aadhaar application in November 2025; he also expects a $500 remittance from his brother abroad. (b) Kavitha, a visually impaired professor, requests a cheque book and internet banking; the clerk refuses unless she brings two outside witnesses. (c) Two joint locker hirers want to appoint 4 nominees with 25% share each under the 2025 Nomination Rules.
   1. Until which month can Ramesh's Small Account remain operational without full OVD? (February 2027 — 24 months from opening.)
   2. Can the $500 foreign remittance be credited to Ramesh's Small Account? (No — foreign remittances are barred in Small Accounts until full KYC.)
   3. Was the clerk right to demand two outside witnesses and refuse a cheque book to Kavitha? (No — visually impaired customers must be offered cheque book and internet banking without discrimination and without equating them to illiterate customers; no outside witness is required.)
   4. Can the joint locker hirers appoint 4 nominees with 25% percentage shares each? (No — under the Banking Companies (Nomination) Rules, 2025 effective Nov 1, 2025, lockers allow up to 4 nominees successively only, not simultaneous percentage shares; and all joint hirers must sign.)
   5. If a bank delays settling a deceased customer's savings deposit claim beyond 15 calendar days due to bank fault, what compensation applies? (Prevailing Bank Rate + 4% p.a. on the settlement amount due.)
* 5 Standalone Past-Exam Style Questions:
   1. Under BSBDA rules (effective April 1, 2026), do UPI and NEFT transactions count toward the 4 free monthly withdrawals, and how many free cheque leaves per year must be provided? (No, digital payments do not count; minimum 25 free cheque leaves per year.)
   2. Effective July 1, 2025, from what age can a minor independently open and operate a savings bank account, and can it be overdrawn? (10 years and above; never overdrawn.)
   3. Up to what end-of-day balance must a bank pay a uniform savings interest rate? (₹1 lakh.)
   4. Are zero-balance Government scholarship/DBT accounts classified as inoperative after 2 years of inactivity? (No — they must be segregated in CBS and kept exempt.)
   5. What is the maximum cash limit for purchasing a Demand Draft, and what is a DD's validity period? (Below ₹50,000 — ₹50,000 and above must be by account debit/cheque; validity 3 months.)
8. Homework
* Question for B07: Gowramma also holds a ₹12 lakh Fixed Deposit that matured six months ago and was never renewed — does she earn the higher of her old FD rate or the savings rate, or the lower of the two? (Answered in B07's opening story.)
Machine-Checked Coverage Table (B06)
lesson,step,fids,qids
B06,1,F2-43 F2-46 F2-47 F2-48,RBWM-0193 RBWM-0195 RBWM-0196 RBWM-0197 RBWM-1214 RBWM-1215
B06,2,F2-44 F2-45 F2-60 F2-62 N2-11 N2-12 N17-8,RBWM-0188 RBWM-0192 RBWM-0194 RBWM-0198 RBWM-0199
B06,3,F2-61 N2-9 N2-10 N2-28 N12-7,RBWM-0187 RBWM-0189 RBWM-0190 RBWM-0191 RBWM-0200 RBWM-0215 RBWM-0216
B06,4,F2-49 F2-50 F2-51 F2-52 N2-13 N2-14 N2-15 N12-8 N17-9,RBWM-0201 RBWM-0202 RBWM-0203 RBWM-0204 RBWM-0205 RBWM-0206 RBWM-0207 RBWM-0208 RBWM-0209 RBWM-0210 RBWM-0211 RBWM-1217 RBWM-1219 RBWM-1220 RBWM-1221
B06,5,F2-53 F2-54 F2-55 F2-56 F2-57 F2-58 N2-19,RBWM-0212 RBWM-0213 RBWM-0214 RBWM-1223
B06,6,F2-34 F2-35 F2-36 F2-37 F2-38 F2-39,RBWM-0182 RBWM-0183 RBWM-0184 RBWM-0186 RBWM-1207 RBWM-1208 RBWM-1226
B06,7,F2-63 F2-64 F2-65 N2-16 N2-17 N2-18 N12-9 N12-10 N12-11 N17-10 N17-11 N17-12 N17-13,RBWM-0217 RBWM-0218 RBWM-0219 RBWM-0220 RBWM-0221 RBWM-0222 RBWM-0223 RBWM-0224 RBWM-0226 RBWM-0227 RBWM-1229 RBWM-1230
B06,SAME,F2-59 N17-7,
B06,CHECK,,RBWM-0225

* CHECK notes (B06):
   * RBWM-0225: General Safe Deposit Locker operational rules (3-year rent TD security deposit, 180-day CCTV retention, 100x annual rent liability cap, 3-year break-open trigger — F1-143..F1-148) are NOT in B06_facts.csv (which covers only locker nomination under N2-17, N2-18, N17-11, N17-13). Recommend mapping RBWM-0225 to the lockers/ancillary services lesson or adding F1-143..148.


________________


Class B07: Fixed & Recurring Deposits, TDS
1. Goal & Opening
* Goal: Handle every term-deposit rule from booking to maturity — tenors, bulk/green/floating/NRI deposits, joint mandates, premature withdrawal, loans against FD, overdue/frozen deposits, the April 2026 TDS & Form 121 regime, 2-in-1 auto-sweep, and Recurring Deposits.
* Opening: Carrying over from B06's homework, Gowramma returns to Bhadra Bank, Davanagere with her nephew. She pulls out a matured ₹12 lakh Fixed Deposit receipt that has been sitting untouched for six months, asks whether she gets the higher of her old 7.5% FD rate or the 3% savings rate, and says she also wants a loan against her cousin's FD at another bank and wants to submit Form 15H so no TDS is cut. Rahmath raises an eyebrow at Chethan: "Three classic traps in one breath — overdue rate, another bank's FD, and a form that merged into Form 121 on April 1, 2026. Take them one by one."
2. Steps (8 Steps)
* Step 1 — Term Deposit Types, Tenors & Bulk / Floating / Green / NRI Deposits (Asked very often — teach slowly with quick-reference table)
   * Link: First define what sits on the term-deposit shelf and the key regulatory thresholds.
   * Term Deposit: interest-bearing deposit for a fixed period (includes FD, RD, Cumulative, Annuity, Reinvestment, Cash Certificates); FDR is NOT a negotiable instrument; usually earns higher interest than SB.
   * Tenors: domestic rupee TD minimum 7 days (generally up to 10 years per Board policy); NRE TD min 1 year; NRO TD min 7 days; FCNR(B) uses 360-day year & 180-day intervals.
   * Bulk Deposit: single rupee TD of ₹3 crore and above (old trap: ₹2 crore before June 2024).
   * Notice Deposit: withdrawable on at least 1 complete banking day's notice.
   * Floating Rate TD: linked to a directly observable, transparent market-determined external benchmark (never an opaque internal rate).
   * Green Deposits (RBI Framework, Apr 11, 2023): funds allocated to eligible green sectors (Renewable Energy, Energy Efficiency, Clean Transport) with third-party verification/assurance & impact assessment; excludes RRBs, LABs, and Payments Banks.
* Step 2 — Interest Rates, Compounding, Staff/Senior Spread & Holiday Maturity (Asked often — teach with compounding sum)
   * Link: Gowramma asks why her FD statement shows quarterly compounding and whether an HUF with a senior citizen Karta gets extra senior-citizen interest.
   * Who sets rates: each bank under Board-approved policy (deregulated).
   * Compounding: Indian FDs generally compound quarterly; higher frequency (monthly > quarterly > half-yearly > yearly) gives higher effective yield; ads cannot show only compounded yield without showing simple interest p.a..
   * Extra interest: up to +1% p.a. for staff/retired staff (as principal holder); higher rates for resident senior citizens (NOT HUF/Karta even if Karta is 60+!); retired staff senior citizens can get both.
   * Non-business working day maturity: standard TD pays originally contracted rate on original principal for intervening day(s); reinvestment & RD pay on the maturity value.
* Step 3 — Joint TDs, Nomination (2025) & Minors' TDs (Asked often — clear rules + joint-death trap)
   * Link: Gowramma asks what happens if she adds her nephew on an "Either or Survivor" FD and also names nominees.
   * Survivorship styles: E or S, Anyone or S, F or S, L or S. On maturity: E or S → either can collect; F or S → only Former while both alive.
   * Adding/deleting/splitting: allowed on request of all joint holders without penalty if original duration and aggregate amount stay unchanged.
   * Nomination (Secs 45ZA/45ZC/45ZE): up to 4 nominees (simultaneous or successive for deposits); bank acknowledges within 3 working days and prints 'Nomination Registered' + nominee name(s) on TDR. In a joint deposit, nominee's right arises ONLY after death of ALL depositors (survivor beats nominee). If some simultaneous nominees predecease the depositor, their shares lapse and go to legal heirs.
   * Minors (eff. Jul 1, 2025): any age via guardian/mother; age 10+ independently; never overdrawn; on turning 18, collect fresh instructions, specimen signature, balance confirmation, and fresh photo.
* Step 4 — Premature Withdrawal, Deceased Claims & Cash Repayment Limit (Asked very often — teach slowly with edge cases)
   * Link: What if Gowramma breaks her FD early — or what if a joint holder passes away before maturity?
   * Mandatory premature withdrawal: all individual TDs (single/joint) of ₹1 crore and below (old trap: ₹15 lakh).
   * Interest & penalty: paid at rate applicable to amount and period actually run (not contracted rate), minus disclosed penalty; no penalty if not disclosed upfront; zero interest (not even SB rate!) if withdrawn before 7 days.
   * On depositor's death: premature closure allowed at zero penal charge, even within lock-in; for joint E or S / F or S, premature withdrawal by survivor alone without legal heirs' concurrence is allowed ONLY if all depositors gave a specific joint mandate.
   * Deceased claim settlement: within 15 calendar days; simplified claim without nominee/legal representation up to ₹15 lakh (eff. Apr 1, 2026); missing person claim < ₹1 lakh via FIR + police non-traceable report (else court civil-death order under BSA 2023 ss.110–111); splitting on claimant request = zero penalty if tenor & amount unchanged.
   * Cash repayment prohibition: repayment of deposit/loan + interest of ₹20,000 or more MUST be by account-payee cheque/draft or account credit — Section 188 of Income-tax Act, 2025 (eff. Apr 1, 2026; old: Section 269T of 1961 Act).
* Step 5 — Loans / Overdrafts Against Term Deposits (Asked occasionally — clear contrast)
   * Link: Gowramma wants a loan against her cousin's FD at another bank — Rahmath stops her immediately.
   * Own-bank FD: allowed with lien on TDR, typical margin 10%–25%, interest at spread above FD rate, exempt from Base Rate / MCLR / EBLR (Board policy).
   * Another bank's FD: strictly prohibited by RBI!
   * NRE / FCNR(B) FD: Rupee or foreign currency loans allowed to depositor or third parties with no ceiling (old ₹100 lakh cap removed), subject to usual margin.
* Step 6 — Overdue, Unclaimed & Law-Enforcement Frozen Term Deposits (Asked very often — resolves Opening Homework!)
   * Link: Now Chethan answers Gowramma's homework question about her 6-month overdue FD.
   * Unclaimed matured TD: attracts the savings account rate OR contracted rate of the matured TD, WHICHEVER IS LOWER (never higher!). Also classified as a demand deposit once overdue without renewal.
   * Renewal policy: uniform, transparent, non-discretionary Board-approved policy.
   * Frozen by law enforcement / tax dept: on maturity, seek depositor's renewal term choice; if none received, renew for a term equal to the original term and intimate both department and depositor.
* Step 7 — TDS on Deposits & Unified Form No. 121 (Income-tax Act, 2025) (Asked very often — teach slowly with old-vs-new table)
   * Link: Gowramma asks for Form 15H — Chethan shows her the April 1, 2026 law that merged 15G and 15H.
   * Thresholds (Sec 393(1) Table Sl. No. 5(ii), Income-tax Act, 2025; old: Sec 194A): ₹1,00,000 for senior citizens (old: ₹50,000) and ₹50,000 for others (old: ₹40,000) per tax year. Applies to individuals AND businesses alike.
   * TDS Rates: 10% with valid PAN; 20% without PAN (old: Sec 206AA).
   * Nil-TDS Self-Declaration: Form No. 121 (Rule 211, Income-tax Rules, 2026; Sec 393(6)) merges old Form 15G (<60 yrs) and Form 15H (60+ yrs). Valid, operative PAN is mandatory (invalid without PAN). Bank delivers copy to Principal CCIT/CIT by 7th of following month (Sec 393(7); CBDT FAQ notes quarterly e-filing & Form 140).
   * Remittance, Returns & Late Interest: deposit March TDS by 30th April, other months by 7th of next month; non-salary quarterly return = Form 140 (old: 26Q), TDS certificate = Form 131 (old: 16A); failure to deposit after deduction = 1.5% simple interest per month or part (Sec 398(3)(a)(ii); old: 201(1A); failure to deduct = 1%/month).
* Step 8 — 2-in-1 Auto-Sweep Accounts & Recurring Deposits (RD) (Asked occasionally — clear mechanics + RD sum)
   * Link: Finally, Gowramma's nephew asks how to earn FD interest on idle savings and how his monthly RD works.
   * 2-in-1 (Auto-Sweep / MOD): links SB/CA with TD; sweep-out moves balance above threshold in fixed multiples (commonly ₹1,000) into TD; reverse sweep (sweep-in) breaks linked TD units (LIFO/FIFO) automatically when withdrawal exceeds SB balance.
   * Recurring Deposit (RD): explicitly a Term Deposit (TD rules apply); fixed periodic (usually monthly) instalments (commonly 6 months to 10 years); compounded quarterly; subject to TDS (combined with FD interest above threshold — common misconception that RD is exempt!); holiday maturity pays on maturity value.
3. Depth Summary
* Steps 1, 4, 6, 7: Asked very often (slow teaching + old-vs-new traps).
* Steps 2, 3: Asked often (formulas + joint-holder rules).
* Steps 5, 8: Asked occasionally (clear rules + RD calculation).
4. Confusions (5 Pairs)
1. Overdue matured TD rate (LOWER vs HIGHER): One-line test — Always whichever is LOWER of savings rate or contracted matured TD rate.
2. Bulk deposit (₹3 cr) vs Non-callable FD floor (₹1 cr): One-line test — Bulk deposit = ₹3 crore+ (old ₹2 cr); mandatory premature withdrawal = individual TDs ≤ ₹1 crore (old ₹15 lakh).
3. TDS Thresholds & Forms (Apr 1, 2026 vs Old): One-line test — Today: ₹1,00,000 senior / ₹50,000 others, unified Form 121 (10% with PAN, 20% without); Old: ₹50k/₹40k & 15G/15H.
4. Own-bank FD loan vs Other-bank FD loan: One-line test — Own bank = allowed (exempt from MCLR/EBLR); another bank's FD = strictly prohibited.
5. Holiday maturity base (Standard FD vs Reinvestment/RD): One-line test — Standard FD pays contracted rate on original principal; Reinvestment/RD pays on maturity value.
5. Mind Map
* Centre: Fixed & Recurring Deposits, TDS (B07)
   * Types & Tenors → Min 7d (NRE 1y); Bulk ≥₹3cr; Floating = external bench; Green (no RRB/LAB/PB)
   * Interest & Joint → Quarterly comp; Sr citizen (no HUF); Staff +1%; Survivor beats nominee; Max 4 nominees
   * Premature & Death → ≤₹1cr callable; <7d = 0%; Death = 0 penalty; 15d SLA; ₹15L simplified; ≥₹20k no cash (Sec 188/269T)
   * Loans & Overdue → Own FD only (no other bank); NRE no cap; Overdue = lower(SB, TD); Frozen = same term
   * TDS & RD / 2-in-1 → ₹1L Sr / ₹50k others; 10% PAN / 20% no PAN; Form 121; 7th/30 Apr (1.5%/m); Sweep-out/in; RD taxed
6. Sums (Four-Function Calculator)
* Sum 1 — Quarterly Compounded FD Maturity Value (Modeled on RBWM-1237)
   * Problem: ₹2,00,000 FD at 8% p.a. compounded quarterly for 1 year (4 quarters). Find maturity value.
   * What examiner leaves out: Gives annual rate 8% — you must divide by 4 (2% per quarter) and compound 4 times.
   * Slow recipe: Quarterly factor = 1 + (8 ÷ 400) = 1.02. Press 200000 × 1.02 = 204000, × 1.02 = 208080, × 1.02 = 212241.60, × 1.02 = ₹2,16,486.43.
   * Fast recipe: 1.02 × = = = (gives 1.08243216) × 200000 = ₹2,16,486.43.
* Sum 2 — Recurring Deposit Maturity (Simple-Interest Exam Approximation) (Modeled on RBWM-1253)
   * Problem: Monthly RD instalment ₹10,000 for 2 years (24 months) at 6% p.a. Find approximate maturity value.
   * What examiner leaves out: Formula I = P × [n(n+1)/2] × (r/12) and that you must add total principal P × n at the end.
   * Slow recipe: Principal = 10000 × 24 = 240000. Month-products = 24 × 25 ÷ 2 = 300. Interest = 10000 × 300 × 6 ÷ 1200 = 15000. Maturity = 240000 + 15000 = ₹2,55,000.
   * Fast recipe: 10000 × 300 × 0.005 = 15000; + 240000 = ₹2,55,000.
7. Case (5-Mark) + 5 Past-Exam Style Questions
* 5-Mark Case (Another Bank & Town): Godavari Grameen Commercial Bank, Vijayawada branch. (a) Mr. Subba Rao (age 64, valid PAN) earns ₹1,15,000 FD interest in FY 2026-27 and submits no nil-TDS declaration; his 42-year-old son earns ₹65,000 FD interest and has not furnished PAN. (b) Separately, a ₹18 lakh joint FD ("Either or Survivor", no special premature-withdrawal mandate) is held by a couple; the husband dies before maturity and the wife demands immediate premature closure alone. (c) Another ₹25,000 matured FD is requested in cash.
   1. Must the bank deduct TDS on Mr. Subba Rao's ₹1,15,000 FD interest, and at what rate? (Yes — exceeds ₹1,00,000 senior-citizen threshold; 10% with valid PAN.)
   2. At what rate must TDS be deducted on his son's ₹65,000 FD interest? (20% — exceeds ₹50,000 general threshold and PAN is not furnished.)
   3. If Mr. Subba Rao's estimated tax were nil, which unified form (effective April 1, 2026) would he submit? (Form No. 121 under Rule 211 of Income-tax Rules, 2026 — merging 15G and 15H, with mandatory PAN.)
   4. Can the wife close the ₹18 lakh E or S joint FD prematurely alone without legal heirs' concurrence? (No — without a specific joint premature-withdrawal mandate from all depositors, premature closure requires survivor + legal heirs' concurrence; zero penalty applies on death.)
   5. Can the bank pay the ₹25,000 matured FD in cash? (No — repayment of ₹20,000 or more must be by account-payee cheque/draft or account credit under Sec 188 of Income-tax Act, 2025 / old Sec 269T.)
* 5 Standalone Past-Exam Style Questions:
   1. What is the single rupee threshold for a Bulk Deposit, and up to what amount must all individual TDs allow premature withdrawal? (₹3 crore and above; ₹1 crore and below.)
   2. If a domestic FD is prematurely closed after 5 days, how much interest is payable? (Zero — no interest before completing 7 days.)
   3. What rate of interest applies to a matured FD that remains unpaid and unclaimed? (Lower of savings account rate or contracted rate of the matured TD.)
   4. By when must a bank deposit TDS deducted in March, and what monthly simple interest applies if deposited late? (By 30th April; 1.5% per month or part thereof.)
   5. Can a bank grant a loan against a Fixed Deposit held at another bank? (No — strictly prohibited by RBI.)
8. Homework
* Question for B08: A young Davanagere couple walks in with their salary slips asking for a home loan — before Rahmath checks their property papers, what single monthly-income ratio tells her whether they can afford the EMI? (Answered in B08's opening story.)
Machine-Checked Coverage Table (B07)
lesson,step,fids,qids
B07,1,F2-66 F2-67 F2-68 F2-69 F2-70 N2-20 N2-21,RBWM-0228 RBWM-0229 RBWM-0230 RBWM-0231 RBWM-0232 RBWM-0233 RBWM-1231 RBWM-1232 RBWM-1233
B07,2,F2-79 F2-80 F2-81 N2-24,RBWM-1236 RBWM-1237 RBWM-1238 RBWM-1239
B07,3,F2-72 F2-73 F2-74 F2-75 F2-76 F2-77 F2-78 F2-82 F2-83 F2-84,RBWM-0235 RBWM-0236 RBWM-1241
B07,4,F2-85 F2-86 F2-87 F2-88 F2-89 F2-90 F2-91 F2-92 F2-94 N2-22,RBWM-0234 RBWM-0237 RBWM-0238 RBWM-0239 RBWM-0240
B07,5,F2-95 F2-96 F2-97 N2-23,RBWM-0241 RBWM-0242 RBWM-0243
B07,6,F2-93 F2-98 F2-99 F2-101,RBWM-0244 RBWM-0245 RBWM-0246 RBWM-1243 RBWM-1244
B07,7,F2-104 F2-105 F2-106 F2-107 F2-108 F2-109 F2-110 F2-111,RBWM-0247 RBWM-0248 RBWM-0249 RBWM-0250 RBWM-0251 RBWM-0252 RBWM-0253 RBWM-0254 RBWM-1245 RBWM-1246 RBWM-1247 RBWM-1249 RBWM-1250
B07,8,F2-112 F2-113 F2-114 F2-115 F2-116 F2-117,RBWM-1251 RBWM-1252 RBWM-1253
B07,SAME,F2-71 F2-100 F2-102 F2-103,
B07,CHECK,,RBWM-0255

* CHECK notes (B07):
   * RBWM-0255: Fragmented recall on "TDS related to fire insurance" (insurance commission ₹20,000 threshold under Sec 393(1) Table Sl. No. 1(i)) is not covered by B07_facts.csv (which covers deposit-interest TDS under Sl. No. 5(ii)). Recommend moving to the bancassurance/insurance distribution class or keeping as a brief cross-note.


________________


End-of-Pack Review (B05–B07)
* Cross-class dependencies: B05 references minor and visually impaired rules (RBWM-0179, RBWM-0180) whose facts live in B06 (F2-50, F2-51); B06 references the 15-calendar-day deceased-claim SLA (RBWM-0220, RBWM-0222) whose fact (F2-92) lives in B07. Teaching B05 → B06 → B07 in sequence with a one-line cross-reference handles both cleanly.
* Load balance: B06 (53 facts, 57 questions — covering BSBDA, PMJDY, Small Accounts, special customers, inoperative/DEAF, AND 2025 nomination) and B07 (57 facts, 46 questions — covering TD types, joint/premature/death, loans, overdue, TDS/Form 121, 2-in-1, and RD) are both slightly full (at the top end of 7–8 steps). If audio runtime runs long during scripting, splitting B06's nomination/locker-nomination step or B07's TDS/Form 121 step into a short standalone sub-class would keep phone-at-night sessions crisp. B05 is well balanced.