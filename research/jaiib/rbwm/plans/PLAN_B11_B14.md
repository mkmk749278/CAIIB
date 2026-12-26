JAIIB RBWM Class Plans — B11 to B12 (Round 1, Part 1 of 2)
Input Verification
* B11_facts.csv: 37 rows, last ID N18-3 (matches)
* B11_questions.csv: 55 rows, last ID RBWM-1348 (matches)
* B12_facts.csv: 49 rows, last ID N3-56 (matches)
* B12_questions.csv: 38 rows, last ID RBWM-1356 (matches)
* pattern.md: opened and read (Parts 4 and 5 used for credit-card billing-cycle/interest/MAD sums, case patterns, and 2027 question forms).


________________


Class B11: Credit Cards & Charge Cards
1. Goal & Opening
* Goal: Master how credit cards and charge cards work under RBI Directions, compute interest-free periods, Minimum Amount Due (MAD), and daily-balance finance charges without falling for billing-date traps, and apply every cardholder-protection penalty and eligibility rule cleanly.
* Opening: At Bhadra Bank's Davanagere branch, Raghu, who runs a hardware store on PB Road, walks up to Chethan's desk waving his credit card statement: "I paid ₹5,000 on time, and they still charged me interest from day one!" Chethan looks puzzled—he thought paying the Minimum Amount Due kept the interest-free period alive. Rahmath leans over with a red pen: "Paying MAD only saves you from a late fee and default tag, Chethan—it kills the entire interest-free period." Poornima adds a second wrinkle: "And before we pitch a card to his wholesale partner, check whether he wants a revolving credit card, a secured card against his FD, or a charge card with zero rollover." That one desk conversation carries the whole class.
2. Steps (5 Steps)
* Step 1 — What a Credit Card Is, History, 4 vs 5 Parties, Card Number Structure & RuPay-on-UPI (Asked very often — teach slowly with visual card anatomy)
   * Link: Before solving Raghu's bill, Chethan checks what a credit card actually is, who sits behind every swipe, and what the 16 digits on the front mean.
   * Core definition: physical or virtual payment instrument with a pre-approved revolving credit limit for purchasing goods/services or drawing cash advances (contrast with Debit Card, which draws on own SB/CA balance).
   * History (exam favourites):
      * World's first independent travel & entertainment charge card: Diners Club (1950) by Frank McNamara in New York (entered India in 1961 via Kali Mody's franchise; Citibank acquired Diners Club globally in 1981 and began Indian retail banking in 1985).
      * First Indian bank to launch credit cards in India: Central Bank of India (Centralcard, 1980; Andhra Bank followed in 1981).
   * 4 Parties vs 5 Parties: Standard 4-party model = Cardholder, Merchant, Acquiring Bank, Issuing Bank; textbooks/MCQs count 5 parties when the Card Payment Network / Clearing Network (RuPay, Visa, Mastercard) is listed separately.
   * 16-Digit Card Number (ISO/IEC 7812) (15 digits for Amex):
      * 1st digit = Major Industry Identifier (MII: 4 = Visa, 5 = Mastercard, 6 = RuPay/Discover).
      * First 6 or 8 digits = Bank/Issuer Identification Number (BIN / IIN).
      * Middle digits = Cardholder account identifier.
      * Last digit (16th) = Luhn algorithm check digit.
   * Smart Card hardware: embedded microprocessor / IC chip (plus RAM/ROM/EEPROM memory) for secure cryptographic storage and authentication.
   * RuPay Credit Card on UPI (RBI/NPCI OC019A): permitted for merchant QR (P2M) payments authenticated via UPI PIN; prohibited for P2P, P2PM, card-to-card payments, and cash withdrawal at merchants (IPO is excluded).
   * Product-segmentation case (XYZ Bank Credit Card Entry): launching tiered cards (Classic, Gold, Platinum) — especially the Platinum Card for affluent customers — using market segmentation boosted membership and sales.
* Step 2 — Who Can Issue Credit Cards & Capital Adequacy Risk Weights (Asked often — teach slowly with clean eligibility table)
   * Link: Raghu asks if his local co-operative bank or finance company can also issue him a credit card.
   * Commercial Banks: net worth ≥ ₹100 crore may undertake credit card business independently or in tie-up with Board approval (no prior RBI approval needed for own business, EXCEPT setting up a separate subsidiary requires prior RBI approval).
   * Scheduled Urban Co-operative Banks (UCBs): financially sound, well-managed, CBS-enabled Scheduled UCBs with minimum net worth ₹100 crore may issue credit cards after applying to RBI—ONLY to regular and nominal members, and NO co-branded cards.
   * NBFCs: NEVER allowed without prior RBI approval.
   * Who CANNOT issue credit cards: Commercial banks with net worth < ₹100 crore, Payments Banks (can issue debit cards & PPIs, barred from lending/credit cards), Regional Rural Banks (RRBs) / non-scheduled UCBs without RBI approval.
   * Capital Adequacy Risk Weights (RBI): Credit card receivables = 150% for SCBs (125% for NBFCs); Consumer credit (personal loans, excluding housing/education/vehicle/gold loans) = 125% for both banks and NBFCs (higher than housing/education loans).
* Step 3 — Billing Cycle, Interest-Free Period, MAD, APR vs AER, Daily Interest & Cash Advances (Asked very often — teach slowly with worked sums)
   * Link: Now Rahmath opens Raghu's statement and walks Chethan line by line through why partial payment triggers interest from transaction date.
   * Interest-Free Credit Period: transaction date to payment due date—typically 20 to 50 days depending on when the swipe falls in the billing cycle. Issuer must send statements promptly so the customer gets at least one fortnight (14 days) before interest starts.
   * Billing-cycle flexibility: cardholders must get the option to modify their billing cycle at least once via helpline, email, IVR, or app.
   * Revolving credit & loss of interest-free period: paying Total Amount Due (TAD) by due date = zero interest. Paying any amount less than TAD (including paying MAD or partial payment) suspends/loses the interest-free period—interest accrues from the date of transaction on the unpaid outstanding amount adjusted for payments made (NOT on the unadjusted total bill).
   * Minimum Amount Due (MAD): commonly 5% of statement outstanding (plus EMIs/taxes/fees/overlimit) or ₹250 indicative floor (whichever is higher). Under RBI Directions, MAD must never cause negative amortization, issuers cannot capitalise unpaid taxes, levies, or charges, and every statement must prominently warn that paying only MAD stretches repayment over months/years with compounded interest.
   * Finance Charge, APR vs AER:
      * Finance charge accrues on daily outstanding balance: $\text{Interest} = \text{Principal} \times \text{APR} \times \frac{\text{Days}}{365}$.
      * APR (formula) $= \text{Monthly rate} \times 12$; under RBI Directions, APR represents the total annual cost of credit including interest plus all applicable fees and charges.
      * AER (Annual Effective Rate) $= \left[(1 + r)^n - 1\right] \times 100$ (captures monthly compounding).
   * ATM Cash Advances: NEVER interest-free—attract a cash advance fee plus finance charges from the exact date of withdrawal until full repayment.
   * Reward points & fee waivers: reward earn rates vary by tier (Silver/Gold/Platinum) and select premium cards allow cash/statement redemption, but points are NOT automatically redeemed periodically; banks commonly waive annual/joining/renewal fees on hitting spend milestones or relationship tiers.
* Step 4 — Cardholder Protection, Unsolicited Cards, Closure TAT & Past-Due Rules (Asked very often — teach slowly with exact numbers)
   * Link: Raghu's cousin received an unsolicited card and also waited two weeks to close an old card—Poornima reads out RBI's exact penalty table.
   * Unsolicited cards / upgrades: strictly prohibited; renewals must give an option to decline beforehand. If an unsolicited card/upgrade is activated without explicit consent and billed, issuer must reverse all charges + pay penalty of 2× (twice) the reversed charges.
   * No undisclosed charges: cannot levy any charge not explicitly indicated at issuance without explicit consent (exception: subsequent Government/statutory taxes).
   * Overlimit / ad hoc limit: sanctioned credit limit cannot be breached without explicit consent; no overlimit facility/charges without consent; interest/charges cannot be added to breach limit.
   * Closure TAT & penalty: honour closure request within 7 working days (subject to dues paid); delay beyond 7 working days triggers ₹500 per calendar day penalty payable to the cardholder.
   * Past-due reporting & late fee: account reported as "past due" to CICs or levied late payment charges ONLY if past due for more than 3 days; late payment charges apply only on the unpaid outstanding after due date, never on total billed amount.
   * Inactive card (> 1 year): if unused for > 1 year, issuer initiates closure after intimating cardholder and giving 30 days to reply.
   * Credit balance refund: on customer request (from refunds/reversed txns), refund to bank account within 3 working days.
* Step 5 — Secured Credit Cards (FDR), Virtual Credit Cards (VCC) & Charge Cards (Asked often — clear comparison card)
   * Link: Poornima finishes by matching three special card types to customers who don't fit a standard unsecured revolving card.
   * Secured Credit Card (against FDR): bank marks a lien on the FD as collateral, sets limit at 75%–90% of FD value, needs no high credit score/income proof, and helps build CIBIL score while the FD keeps earning interest.
   * Virtual Credit Card (VCC): digital-only card (unique card number, expiry, CVV) inside banking app/wallet for online / card-not-present (CNP) payments—no physical plastic, lower compromise risk.
   * Charge Card (B6.2):
      * Holder MUST pay 100% of billed amount in full on due date—NO rollover / revolving credit permitted.
      * Typically no pre-set revolving credit limit or revolving interest rate; non-payment attracts late-payment fees / suspension.
      * World's first multipurpose charge card: Diners Club (1950) (India 1961).
      * Under RBI Card Directions, both personal and business/corporate charge cards are governed by the same issuance and conduct framework as credit cards.
3. Depth Summary
* Steps 1, 2, 3, 4: Asked very often (slow teaching + exact RBI numbers + worked billing/interest/MAD sums).
* Step 5: Asked often (crisp side-by-side comparison of Credit vs Charge vs Virtual vs Secured cards).
4. Confusions (5 Pairs)
1. Paying MAD keeps interest-free period vs Loses it: One-line test — Paying MAD only avoids late-fee/default; any unpaid balance kills the interest-free period and triggers interest from transaction date.
2. Purchase before billing date vs Purchase after billing date: One-line test — A purchase on 9 June (billing 10th) is due 30 June (~21 days); a purchase on 18 July falls into the 10 August bill due 30 August (~43 days).
3. Credit Card vs Charge Card: One-line test — Credit card = revolving rollover allowed; Charge card = pay 100% full bill on due date, zero rollover.
4. First Indian bank credit card vs First card in India: One-line test — First Indian bank = Central Bank of India (1980); first foreign scheme in India = Diners Club (1961) (world's first = 1950).
5. Commercial Bank vs NBFC vs UCB vs Payments Bank: One-line test — SCB ≥ ₹100 cr = Board approval (subsidiary needs RBI); NBFC = prior RBI approval; Scheduled CBS UCB ≥ ₹100 cr = RBI approval, members only, no co-branded; Payments Bank = barred.
5. Mind Map
* Centre: Credit Cards & Charge Cards (B11)
   * Basics & History → Revolving credit; Diners 1950 (India 1961); Central Bank 1980; 4/5 parties; 16-digit ISO 7812 (MII/BIN/Luhn); RuPay-on-UPI (P2M only)
   * Eligibility & Risk → SCB ≥ ₹100 cr (Board); NBFC (RBI); Sch UCB ≥ ₹100 cr (members, no co-brand); Payments Bank barred; RW 150% SCB / 125% NBFC
   * Billing & Interest → 20–50 days free (≥ 14d after bill); MAD 5% / ₹250 floor (no neg amort); Daily interest = P × APR × d/365; Cash advance = 0 free days
   * Protections → Unsolicited = 2× penalty; Closure 7 working days (₹500/day); Past due > 3 days; Inactive > 1 yr (30d notice); Credit refund 3 working days
   * Special Cards → Secured (FDR lien 75–90%); Virtual (digital CNP); Charge Card (100% due, no rollover)
6. Worked Sums (4 Sums)
* Sum 1 — Billing-Date Trap: Miss Due Date vs Beat Due Date (covers RBWM-1318, RBWM-1319)
   * Given: Billing date = 10th of every month; 20-day payment window; interest = 4% p.m. (48% p.a.).
   * Case A: Purchase ₹4,00,000 on 9 June → billed 10 June → due 30 June. Paid 4 July (25 days after purchase, 4 days late). Because due date is missed, interest-free period is lost → interest runs for all 25 days from 9 June: $$\text{Interest} = 4{,}00{,}000 \times 48% \times \frac{25}{365} = \frac{48{,}00{,}000}{365} \approx \mathbf{₹13{,}150.68}$$
   * Case B: Purchase ₹5,00,000 on 18 July → falls in 10 August bill → due 30 August. Paid in full on 18 August (30 days later, still 12 days before due date) → ₹0 interest.
* Sum 2 — Exact Daily-Balance Finance Charge (covers RBWM-1320, RBWM-0326)
   * Given: Revolving principal = ₹15,000, rate = 3% p.m., period = 20 days, 365-day year.
   * Step 1: $\text{APR} = 3% \times 12 = 36%\text{ p.a.}$
   * Step 2: $\text{Interest} = 15{,}000 \times 0.36 \times \frac{20}{365} = \frac{1{,}08{,}000}{365} = \mathbf{₹295.89}$.
* Sum 3 — Partial Payment (MAD Paid) Next-Cycle Balance (covers RBWM-1321)
   * Given: Statement balance = ₹10,000, cardholder pays MAD = ₹500, monthly interest = 3.5%.
   * Step 1: Unpaid balance adjusted for payment (RBI rule) $= 10{,}000 - 500 = ₹9{,}500$.
   * Step 2: 1-month interest on adjusted balance $= 9{,}500 \times 3.5% = ₹332.50$ → Next-cycle balance $= \mathbf{₹9{,}832.50}$ (note: older exam keys sometimes compute 3.5% on ₹10,000 = ₹350 giving ₹9,850; highlight RBI's adjusted-balance rule so the student spots both).
* Sum 4 — MAD Floor vs 5% of Statement Outstanding (covers RBWM-1322, RBWM-1323)
   * Case A: Purchase = ₹500 → 5% is ₹25, compared with ₹250 indicative floor → MAD = ₹250.
   * Case B: Credit limit = ₹2,20,000, statement balance = ₹80,000 → ignore credit limit; MAD = $5% \times 80{,}000 = \mathbf{₹4{,}000}$.
7. 5-Mark Exam Case (Separate Bank & People)
* Scenario: At Sharavathi Bank, Shivamogga, customer Narasimha holds a credit card (limit ₹2,00,000; billing date 10th; due date 30th; interest 3% p.m.). On 2 April, the bank activates an unsolicited upgraded card in his name and bills ₹2,500 joining fee. Meanwhile, on his active card he swipes ₹60,000 on 15 April, pays only ₹3,000 (5% MAD) on 30 May, and later submits a closure request on 10 June after clearing all dues—the bank closes it on 26 June (11 working days later, 4 calendar days past the 7-working-day limit).
* 5 Questions (1 mark each):
   1. What penalty must Sharavathi Bank pay for the unsolicited upgraded card billed at ₹2,500? (Reverse ₹2,500 + pay ₹5,000 — twice the reversed charges.)
   2. Did paying ₹3,000 MAD on 30 May preserve Narasimha's interest-free credit period? (No—any unpaid balance suspends the interest-free period.)
   3. On what amount can interest be charged after his ₹3,000 payment? (On the adjusted unpaid outstanding of ₹57,000, never the unadjusted total bill.)
   4. What delay penalty is payable for closing the card 4 calendar days past the 7-working-day TAT? (₹2,000 = 4 × ₹500/calendar day.)
   5. If Narasimha had instead held a Charge Card, could he have paid ₹3,000 and rolled over ₹57,000? (No—a charge card requires 100% full settlement on the due date with zero rollover.)
8. 2027 Question Form Check
* Multi-statement ("Which statements are correct / incorrect?"): Cardholder protections (unsolicited 2×, 7 working days ₹500/day, >3 days past due, 3 working days credit refund) + RuPay-on-UPI restrictions (P2M yes, P2P/cash no) + reward points (tier-based, NOT auto-redeemed).
* Billing-cycle date traps: Purchase 1 day before billing date vs 8 days after billing date; 365-day daily interest formula; MAD on statement balance (not credit limit).
* Eligibility matrix: SCB ≥ ₹100 cr vs NBFC vs Scheduled UCB vs Payments Bank; 150% vs 125% risk weights.
9. Coverage Table (B11)
lesson,step,fids,qids
B11,Step 1,"F2-174,N3-30,N3-31,N3-33,N13-3,N13-4,N18-4","RBWM-0324,RBWM-0330,RBWM-0335,RBWM-0339,RBWM-0341,RBWM-0344,RBWM-0345,RBWM-1335,RBWM-1336,RBWM-1337,RBWM-1338,RBWM-1339,RBWM-1342,RBWM-1343,RBWM-1344,RBWM-1346"
B11,Step 2,"F2-175,F2-180,N3-19,N13-2,N17-16","RBWM-0320,RBWM-1329,RBWM-1330,RBWM-1334,RBWM-1345,RBWM-1347"
B11,Step 3,"N3-20,N3-21,N3-22,N3-24,N3-25,N3-27,N3-28,N3-29,N3-32,N3-34,N18-1","RBWM-0321,RBWM-0322,RBWM-0323,RBWM-0326,RBWM-0328,RBWM-0329,RBWM-0331,RBWM-0333,RBWM-0336,RBWM-0338,RBWM-0342,RBWM-0343,RBWM-1318,RBWM-1319,RBWM-1320,RBWM-1321,RBWM-1322,RBWM-1323,RBWM-1327,RBWM-1331,RBWM-1332,RBWM-1340,RBWM-1341"
B11,Step 4,"F2-176,F2-177,F2-178,F2-179,F2-181,N3-23,N3-26,N18-2","RBWM-0325,RBWM-0327,RBWM-0332,RBWM-0334,RBWM-0337,RBWM-0346"
B11,Step 5,"N3-35,N3-36,F2-182,F2-183,F2-184,N18-3","RBWM-0340,RBWM-0347,RBWM-0348,RBWM-1348"

* MOVE / SAME / CHECK notes: None moved; all 37 facts (F2-174..N18-3) and 55 questions (RBWM-0320..RBWM-1348) fit cleanly in B11.
* CHECK: RBWM-1321 older exam key uses unadjusted ₹10,000 × 3.5% = ₹9,850 while RBI Para 23(5) (N3-25) mandates adjusted unpaid balance ₹9,500 × 3.5% = ₹9,832.50—teach RBI rule clearly and note the ₹9,850 exam-option quirk.


________________


Class B12: Prepaid, Debit, Co-Branded & Contactless Cards
1. Goal & Opening
* Goal: Master RBI's Prepaid Payment Instrument (PPI) limits and types, debit card issuance/ATM/PoS/EMV/tokenisation/auto-reversal rules, co-branded card restrictions, and the ₹5,000 contactless NFC tap-and-pay limit without confusing old limits with current ones.
* Opening: At Bhadra Bank's Davanagere branch, college student Meenakshi walks in with three questions for Chethan: her wallet stopped loading past ₹10,000, her new debit card won't tap at a coffee shop, and her father's travel agency wants to launch a co-branded card with customer spend data. Chethan grins and pulls out four sample cards from Rahmath's drawer—a wallet card, a RuPay debit card, a co-branded fuel card, and a tap-and-pay NFC card. Poornima sets the rule for the morning: "Every one of these cards has one headline limit and one trap where old textbooks lie—learn both."
2. Steps (5 Steps)
* Step 1 — Prepaid Payment Instruments (PPIs): Types, Small vs Full-KYC Limits & Interoperability (Asked very often — teach slowly with clean limit table)
   * Link: First, Chethan solves why Meenakshi's wallet blocked her at ₹10,000.
   * Full form & 4 parties: Prepaid Payment Instrument (PPI); 4 parties = PPI issuer, PPI holder, merchant, payment network/acquirer.
   * Closed System PPI: issued by an entity solely to buy goods/services from that same entity; no cash withdrawal, no third-party settlement, not regulated/supervised by RBI.
   * RBI-authorised PPIs — 2 Types (old 3-tier Closed / Semi-Closed / Open replaced):
      1. Small PPI (minimum-detail PPI): max loading ₹10,000/month and ₹1,20,000/financial year; max outstanding ₹10,000 at any point; max monthly debits ₹10,000; no cash withdrawal or funds transfer; must convert to Full-KYC within 24 months.
      2. Full-KYC PPI (banks & non-banks): reloadable; max outstanding balance ₹2,00,000 (₹2 lakh) at any point (old trap: ₹1 lakh prior to May 2021).
         * Funds transfer: up to ₹2,00,000/month per pre-registered beneficiary; ₹10,000/month for all other (non-pre-registered) cases.
         * Cash withdrawal: permitted on bank-issued Full-KYC PPIs (legacy MCQ label: Open System PPI; semi-closed/closed never allow cash withdrawal). Cash withdrawal at PoS = ₹2,000/txn, ₹10,000/month across all locations.
   * Cash loading cap: max ₹50,000/month across PPIs (Para 7.6 of RBI PPI Master Direction 2021, still in force; subject to overall PPI cap).
   * Minimum validity: 1 year from the date of last loading/reloading (NOT from initial issue date).
   * Mandatory interoperability: required for Full-KYC PPIs via authorised card networks (card PPIs) and UPI (wallet PPIs); PPI-MTS is exempt and Gift PPIs are optional.
* Step 2 — Gift PPIs & Cross-Border PPIs (Asked often — teach slowly with exact ceilings)
   * Link: Meenakshi wants to gift a prepaid card to her sister and buy a software subscription abroad.
   * Gift PPI:
      * Max value ₹10,000 per instrument; non-reloadable.
      * No cash-out or funds transfer allowed, except transferring back to the source account with holder's consent.
      * Issuer maintains purchaser KYC; separate KYC not needed if funded by debit to an Indian bank account or credit card.
   * Cross-Border PPI Rules:
      * INR-denominated PPIs generally NOT permitted for cross-border use, except two narrow windows:
         1. Outward (Para 8.1): ONLY Full-KYC PPIs issued by AD Category-I licensed banks, enabled on explicit customer request, EMV Chip & PIN if card form, ONLY for permissible current account goods & services (NO outward fund transfer / NO LRS); capped at ₹10,000 per transaction and ₹50,000 per month.
         2. Inward MTSS (Para 8.2): up to ₹50,000 from individual inward MTSS remittances may be loaded into beneficiary's Full-KYC PPI; any excess must go to a bank account.
* Step 3 — Debit Cards: Issuance, ATM/PoS Limits, EMV Chip, Tokenisation & T+5 Auto-Reversal (Asked very often — teach slowly with updated ₹23 ATM fee)
   * Link: Next, Chethan inspects Meenakshi's RuPay debit card—why it declined when her balance was short, and what happens if an ATM fails.
   * Core nature & RuPay: draws directly on customer's own SB/CA balance (declined if ₹15,000 balance tries a ₹20,000 purchase; does NOT offer Buy Now Pay Later / revolving credit). NPCI launched domestic RuPay in March 2012. Instant account-opening cards are usually generic (non-personalised / unembossed).
   * Issuance rules: Commercial banks need no prior RBI approval (Board-approved policy). Issued ONLY to Savings Bank or Current Accounts—NOT to Cash Credit or loan accounts (exception: PMJDY overdraft & KCC accounts). Banks must NOT force customers to take a debit card or bundle it with another product.
   * ATM Free Transactions & Charges:
      * Own-bank ATMs (SB): 5 free transactions/month (financial + non-financial).
      * Other-bank ATMs (SB): 3 free in metro centres, 5 free in non-metro centres (combined cap = 5).
      * Cash withdrawal at other-bank ATMs: max ₹10,000 per transaction.
      * Charge beyond free limit: max ₹23 per transaction + taxes (old trap: ₹21 prior to RBI revision).
   * Cash at PoS (debit card / Full-KYC PPI / UPI): ₹2,000 per transaction and ₹10,000 per month across all Tier 1 to 6 centres (old trap: ₹1,000 in Tier 1–2 vs ₹2,000 in Tier 3–6); customer fee capped at 1%.
   * Security — EMV Chip & Tokenisation:
      * All credit, debit, and PPI cards MUST be EMV Chip cards (magnetic-stripe-only banned; ab-initio magstripe processing of EMV cards prohibited—liability falls on acquirer).
      * Tokenisation: replaces actual card number with a unique token (Card-on-File Token = card+requestor+merchant; Device Token = card+requestor+device) generated by a Token Service Provider (TSP) (card network/issuer).
   * Failed Transaction Auto-Reversal (RBI TAT):
      * Failed ATM / Micro-ATM cash dispensing AND failed PoS / Cash-at-PoS / Card-Not-Present (e-commerce): pro-active auto-reversal within T + 5 days; delay attracts ₹100/day compensation to customer.
* Step 4 — Co-Branded Cards: Partner Boundaries & UCB Ban (Asked often — clear rules card)
   * Link: Meenakshi's father wants to co-brand a card with Bhadra Bank and receive every customer's monthly swipe statement—Poornima says an instant no.
   * Business rationale: banks + service providers (airlines, hotels, oil companies) collaborate for brand recall, customer loyalty, and better revenue/cross-sell (e.g., airline co-branded card with travel rewards).
   * Co-branding partner's strict limit: role limited strictly to marketing/distribution of cards and providing access to offered goods/services.
   * Zero transaction-data access: co-branding partner MUST NOT have access to transaction information on the co-branded card (regardless of any other service it provides to the issuer).
   * Branding & revenue disclosure: must prominently display the card-issuer's branding; revenue-sharing details must be indicated to the cardholder and displayed on the issuer's website.
   * Network still required: co-branded cards still run on RuPay / Visa / Mastercard—co-branding never eliminates the payment network.
   * UCB prohibition: Urban Co-operative Banks are NOT allowed to issue co-branded credit/debit cards.
* Step 5 — Contactless (NFC) Cards & Default Card Controls (Asked very often — #1 most-asked figure in B12!)
   * Link: Finally, Chethan fixes why Meenakshi's brand-new card wouldn't tap at the coffee shop.
   * Technology: NFC (Near Field Communication)—short-range wireless tap-and-pay at PoS with EMV chip.
   * PIN-free / No-AFA limit: ₹5,000 per transaction (asked 25+ times! Old trap: ₹2,000 before Jan 1, 2021). AFA relaxation never applies to ATMs.
   * Customer choice: even below ₹5,000, customers cannot be forced to use contactless and may choose contact (chip+PIN) mode.
   * Default card-control rule (issue/re-issue): all new/re-issued physical & virtual cards are enabled ONLY for contact-based domestic ATM and PoS; contactless, online (CNP), and international usage require explicit customer opt-in (that's why Meenakshi's new card didn't tap!).
   * Contactless vs Virtual Card: Contactless = physical EMV card, long-term validity, tapped at PoS (≤ ₹5,000 no PIN); Virtual = digital-only (often temporary) card for online/CNP payments with lower physical compromise risk.
3. Depth Summary
* Steps 1, 3, 5: Asked very often (slow teaching + exact RBI ceilings + old-vs-new traps).
* Steps 2, 4: Asked often (crisp rules cards with clear boundaries).
4. Confusions (5 Pairs)
1. Contactless NFC limit (₹5,000) vs Old limit (₹2,000): One-line test — Today it is ₹5,000/txn without PIN/AFA (never ₹2,000, never at ATMs).
2. Full-KYC PPI max balance (₹2 lakh) vs Small PPI / Gift PPI (₹10,000): One-line test — Small PPI & Gift PPI = ₹10,000; Full-KYC PPI = ₹2,00,000 (pre-reg transfer ₹2L/mo; non-pre-reg ₹10,000/mo).
3. ATM charge beyond free limit (₹23) vs Old ₹21: One-line test — Updated RBI cap is ₹23 + taxes (own-bank 5 free; other-bank 3 metro / 5 non-metro, combined max 5).
4. Cash at PoS (₹2,000/txn across ALL tiers) vs Old Tier 1–2 ₹1,000: One-line test — Today ₹2,000/txn and ₹10,000/month across all Tier 1 to 6 centres (fee ≤ 1%).
5. Cross-border PPI outward limit (₹10,000/txn, ₹50,000/mo) vs LRS: One-line test — AD-I Full-KYC PPI allows goods/services up to ₹10,000/txn, ₹50,000/mo on explicit opt-in, NEVER LRS or outward fund transfer.
5. Mind Map
* Centre: Prepaid, Debit, Co-Branded & Contactless Cards (B12)
   * PPIs → Closed (unregulated); Small (₹10k/mo, ₹1.2L/FY, 24m upgrade); Full-KYC (₹2L bal, ₹2L/₹10k transfer, interoperable); Validity ≥ 1 yr from last load; Cash load ₹50k/mo
   * Gift & Cross-Border → Gift ₹10k non-reloadable; Cross-border AD-I Full-KYC ₹10k/txn, ₹50k/mo (goods/services only, no LRS); Inward MTSS ₹50k
   * Debit Cards → SB/CA only (PMJDY OD/KCC exception); RuPay (NPCI Mar 2012); ATM 5/3/5 free, ₹10k other-bank, ₹23+tax; PoS cash ₹2k/₹10k; EMV + Tokenisation; Failed T+5, ₹100/day
   * Co-Branded → Marketing/distribution only; ZERO txn data to partner; Issuer branding + revenue-share disclosure; Still needs network; UCB barred
   * Contactless (NFC) → ₹5,000/txn PIN-free (old ₹2k); Default off on new cards (domestic contact ATM/PoS only); vs Virtual (online CNP)
6. Worked Sums (2 Quick Limit Checks)
* Check 1 — Debit Card Balance & ATM Fee Check (covers RBWM-0365, F2-196..199)
   * Customer has ₹15,000 in SB account and tries a ₹20,000 debit card swipe → Declined (insufficient funds; no credit line).
   * Same customer makes 4 transactions at another bank's ATM in a metro centre → 3 free, 1 chargeable at max ₹23 + taxes.
* Check 2 — PPI Bucket Check (covers RBWM-0351..0359)
   * Small PPI holder loads ₹8,000 on 5 May and tries ₹5,000 more on 18 May → Blocked (monthly load & balance cap = ₹10,000).
   * Full-KYC PPI holder transfers ₹1,50,000 to a pre-registered beneficiary → Allowed (cap ₹2,00,000/month), whereas ₹15,000 to an unregistered beneficiary → Blocked (cap ₹10,000/month).
7. 5-Mark Exam Case (Separate Bank & People)
* Scenario: At Netravati Bank, Mangaluru, customer Deepa opens a Savings Account and gets an instant unembossed RuPay debit card, plus a bank-issued Full-KYC PPI wallet. On day 1 she tries to tap her new debit card for ₹3,500 at a supermarket and it fails; later at another bank's ATM in Bengaluru (metro), her account is debited ₹6,000 with no cash dispensed, and the bank reverses it on T + 8 days. Meanwhile, Netravati Bank plans a co-branded card with a hotel chain that asks for monthly customer transaction logs.
* 5 Questions (1 mark each):
   1. Why did Deepa's ₹3,500 contactless tap fail even though it is within the ₹5,000 NFC limit? (New/re-issued cards are enabled only for contact domestic ATM/PoS by default; contactless needs explicit customer opt-in.)
   2. What penalty must the bank pay for reversing the failed ATM debit on T + 8 days instead of T + 5 days? (₹300 = 3 delay days × ₹100/day.)
   3. What is the maximum outstanding balance Deepa can hold in her Full-KYC PPI wallet? (₹2,00,000.)
   4. Can Deepa use her AD-I bank Full-KYC PPI to remit ₹40,000 abroad under LRS? (No—cross-border PPIs allow only current-account goods/services up to ₹10,000/txn & ₹50,000/mo, never LRS or outward fund transfers.)
   5. Can Netravati Bank share monthly customer transaction logs with its hotel co-branding partner? (No—co-branding partners are strictly barred from accessing card transaction information.)
8. 2027 Question Form Check
* Multi-statement PPI & Cross-Border traps: Mixing Small PPI (₹10k), Full-KYC balance (₹2L), pre-registered (₹2L) vs unregistered transfer (₹10k), Gift PPI (₹10k non-reloadable), and cross-border LRS ban.
* Updated-limit traps: Contactless ₹5,000 (not ₹2,000); ATM fee ₹23 (not ₹21); Cash at PoS ₹2,000 across all Tiers 1–6 (not ₹1,000 in Tier 1–2).
* Compare tables: Contactless vs Virtual card; Debit vs Credit card; Closed vs Small vs Full-KYC PPI.
9. Coverage Table (B12)
lesson,step,fids,qids
B12,Step 1,"F2-185,F2-186,F2-187,F2-188,F2-190,F2-191,F2-192,N3-37,N3-38,N3-39,N3-41,N3-42,N3-44,N13-5","RBWM-0349,RBWM-0350,RBWM-0351,RBWM-0352,RBWM-0354,RBWM-0355,RBWM-0356,RBWM-0359,RBWM-0360,RBWM-0363,RBWM-0364,RBWM-1349,RBWM-1351"
B12,Step 2,"F2-189,N3-40,N3-43,N3-45,N3-46,N3-47,N3-48,N3-49","RBWM-0353,RBWM-0357,RBWM-0358,RBWM-0361,RBWM-0362,RBWM-1350"
B12,Step 3,"F2-193,F2-194,F2-195,F2-196,F2-197,F2-198,F2-199,F2-200,F2-201,F2-202,F2-203,F2-204,F2-205,N3-50,N3-51,N3-52","RBWM-0365,RBWM-0366,RBWM-0367,RBWM-0368,RBWM-0369,RBWM-1352,RBWM-1353"
B12,Step 4,"F2-206,F2-207,F2-208,F2-209,N3-53,N3-54","RBWM-0370,RBWM-0371,RBWM-0372,RBWM-0373,RBWM-1354"
B12,Step 5,"F2-210,F2-211,F2-212,N3-55,N3-56","RBWM-0374,RBWM-0375,RBWM-0376,RBWM-0377,RBWM-0378,RBWM-0379,RBWM-1356"

* MOVE / SAME / CHECK notes: None moved; all 49 facts (F2-185..N3-56) and 38 questions (RBWM-0349..RBWM-1356) fit cleanly in B12.
* CHECK: RBWM-1351 cites ₹10,000 in recalled options, whereas Para 7.6 of RBI Master Direction on PPIs, 2021 (N13-5) sets cash loading at ₹50,000/month (subject to overall PPI cap)—teach ₹50,000/month per Para 7.6 and note ₹10,000 applies to Small PPI monthly cap.
﻿JAIIB RBWM Class Plans — B13 to B14 (Round 1, Part 2 of 2)
Input Verification
* B13_facts.csv: 58 rows, last ID N18-14 (matches)
* B13_questions.csv: 60 rows, last ID RBWM-0455 (matches)
* B14_facts.csv: 37 rows, last ID F2-250 (matches)
* B14_questions.csv: 36 rows, last ID RBWM-1382 (matches)
* pattern.md: opened and read (Parts 4 and 5 used for EBT liability cases, payment-rail comparisons, and 2027 question forms).


________________


Class B13: Payment Systems in One View (B7.1, B7.8)
1. Goal & Opening
* Goal: Master the legal backbone of Indian payment systems (PSS Act 2007, NPCI, Unauthorized EBT Liability), every banking code length (IFSC, MICR, SWIFT, MMID, LEI, RRN), UPI/IMPS/BHIM/feature-phone/offline/CBDC limits, and RBI's Benchmarking & Digital Payments Index (RBI-DPI).
* Opening: At Bhadra Bank's Davanagere branch, spice trader Basavaraj rushes up to Chethan's desk in a panic: "Someone siphoned ₹45,000 out of my savings account through an unknown UPI link yesterday—who pays, me or the bank? And my uncle in his village only has a basic keypad phone—how does he pay without internet?" Rahmath puts a calm hand on the counter and draws a single one-page map for Chethan: "Every payment question in banking sits on five shelves—the law and fraud-liability clock, the routing codes, the instant rails (IMPS & UPI), the no-internet/CBDC rails, and the global scorecards." That map runs the whole class.
2. Steps (5 Steps)
* Step 1 — Legal Backbone (PSS Act 2007), NPCI & Unauthorised EBT Liability Matrix (Asked very often — teach slowly with exact day-count matrix)
   * Link: First, Chethan checks the law behind payment systems and answers Basavaraj's urgent question: who bears the ₹45,000 fraud loss?
   * Payment and Settlement Systems (PSS) Act, 2007:
      * Section 4(1): no person other than RBI may commence or operate a payment system without RBI authorisation.
      * Section 18: empowers RBI to issue general or specific directions to payment system providers/participants.
      * Section 25: dishonour of an electronic funds transfer due to insufficiency of funds is a punishable offence analogous to Section 138 of the NI Act.
   * NPCI (National Payments Corporation of India):
      * Incorporated December 2008 as a not-for-profit company under Section 8 of Companies Act, 2013 (earlier Section 25, Companies Act 1956), set up jointly by RBI and IBA with 10 core promoter banks (SBI, PNB, Canara, BoB, Union Bank, BoI, ICICI, HDFC, Citibank, HSBC).
      * Launch timeline (match-the-following favourite): Mobile Banking (2008), CTS (Feb 2008 NCR), IMPS (2010), UPI (2016).
   * Unauthorised Electronic Banking Transaction (EBT) Liability (RBI):
      * Zero customer liability: (a) contributory fraud/negligence/deficiency on the bank's part (whether reported or not); OR (b) third-party breach (neither bank nor customer at fault) reported within 3 working days of receiving bank's communication.
      * Customer negligence (sharing OTP/PIN/credentials): customer bears entire loss until reporting; any loss after reporting is borne by the bank.
      * Third-party breach reported in 4 to 7 working days — capped at lower of transaction value OR:
         * ₹5,000 for BSBD accounts;
         * ₹10,000 for other SB accounts, PPIs, Gift cards, MSME/small individual current/OD/CC accounts, and credit cards with limit ≤ ₹5 lakh;
         * ₹25,000 for all other accounts (large current/CC/OD, credit cards > ₹5 lakh).
      * Beyond 7 working days: determined per bank's Board-approved policy.
      * Bank's clock: shadow reversal (credit) within 10 working days of notification (value-dated to transaction date, without waiting for insurance); final resolution within 90 days (else prescribed compensation).
* Step 2 — The 6 Essential Codes, CTS, Demand Draft & MTSS (Asked very often — teach slowly with a code-length memory card)
   * Link: Before sending Basavaraj's next remittance, Chethan checks every code printed on cheques, transfer forms, and international wires.
   * The 6 Code Lengths (memorise as a single ladder: 7 – 9 – 11 – 12 – 20):
      * MMID (Mobile Money Identifier, IMPS): 7 numeric digits linked to mobile number.
      * MICR (Magnetic Ink Character Recognition, cheques): 9 numeric digits — 3 city + 3 bank + 3 branch.
      * IFSC (Indian Financial System Code, NEFT/RTGS/IMPS): 11 alphanumeric characters — 4 alpha bank + 5th character always 0 (zero) + 6 branch.
      * SWIFT / BIC (Society for Worldwide Interbank Financial Telecommunication, ISO 9362): 8 characters (4 bank + 2 country + 2 location) or 11 characters (+ 3 branch).
      * RRN (Retrieval Reference Number, UPI & IMPS): 12 numeric digits (contrast: NEFT UTR 16, RTGS UTR 22).
      * LEI (Legal Entity Identifier): 20 alphanumeric characters, issued in India by LEIL (under GLEIF); mandatory for all non-individual RTGS/NEFT payments ≥ ₹50 crore (individuals exempt).
   * Cheque Truncation System (CTS):
      * Legal basis: Section 6, NI Act 1881 (cheque includes electronic image of truncated cheque; eliminates physical paper movement).
      * Launched in NCR in February 2008 (full volume migrated July 2009).
      * Continuous Clearing & Settlement on Realisation Phase 1: implemented October 4, 2025 (presentation 09:00 AM–03:00 PM; Phase 2 postponed until further notice).
   * Demand Draft (DD):
      * Legal basis: Section 85A, NI Act 1881; order drawn by one office of a bank upon another office of the same bank, payable to order on demand (pre-paid, cannot bounce for insufficient funds).
      * Banker–customer relationship: Debtor (bank) and Creditor (purchaser/holder).
      * Cash DD cap: below ₹50,000 (max ₹49,999 in cash; ₹50,000 and above must be by account debit/cheque).
   * MTSS (Money Transfer Service Scheme): inward personal remittances ONLY (no outward); cap USD 2,500 per transaction, max 30 remittances per calendar year per individual beneficiary.
* Step 3 — IMPS, UPI, BHIM, AutoPay & Bharat QR (Asked very often — teach slowly with updated OC 185B limits)
   * Link: Next, Chethan compares IMPS and UPI side by side so Basavaraj knows which instant rail fits a ₹3 lakh supplier payment.
   * IMPS (Immediate Payment Service):
      * Operated by NPCI (24×7×365 instant real-time interbank transfer over NFS).
      * Limit: ₹5 lakh per transaction across all channels (old trap: ₹2 lakh before Oct 2021), EXCEPT ₹5,000 for SMS and IVR.
      * Modes: P2P (Mobile + MMID), P2A (Account number + IFSC, no beneficiary mobile registration needed), and ABRS (Aadhaar-Based Remittance Service using Aadhaar as financial address for DBT/EBT).
      * Failed IMPS auto-reversal TAT: T + 1 day, else ₹100/day suo moto penalty.
   * UPI (Unified Payments Interface):
      * Developed & operated by NPCI, built over IMPS infrastructure for real-time bank-to-bank transfers (payer- or payee-initiated; NOT a prepaid wallet).
      * Identifier: VPA / UPI ID (e.g., name@bank); security: 4–6 digit UPI-PIN (distinct from bank MPIN) under 1-click 2FA.
      * Institutional participants: Payer PSP, Payee PSP, Remitter Bank, Beneficiary Bank, NPCI, account holders/merchants, and TPAPs.
      * What UPI offers vs does NOT offer: offers real-time transfers, merchant payments, bill payments, standing instructions (UPI AutoPay—pre-debit notice ≥ 24 hrs; AFA limit ₹15,000 / ₹1 lakh for select categories); does NOT offer standalone Aadhaar verification.
      * UPI Limits:
         * General P2P / BHIM UPI: ₹1,00,000 (₹1 lakh) per txn and per day (zero NPCI customer charges).
         * BHIM app: developed by NPCI, supports 20 languages, supports IPO ASBA mandate up to ₹5,00,000 (₹5 lakh) per day.
         * Verified Merchant (P2M) enhanced limits (NPCI OC 185B, w.e.f. Sept 15, 2025): up to ₹5 lakh per txn (and up to ₹10 lakh 24-hr cumulative for Capital Market, Insurance, GeM EMD, Travel, etc., per NPCI categories; individual banks may set lower caps).
   * Bharat QR: common interoperable standards-based QR solution enabling buyer-to-merchant (P2M) payments via cards or UPI.
* Step 4 — Feature-Phone, Offline Payments & Digital Rupee (e₹) (Asked very often — exact updated limits!)
   * Link: Now Chethan answers Basavaraj's second question—how his uncle pays on a basic keypad phone without internet.
   * UPI 123PAY (basic feature phones, no smartphone/internet):
      * Launched March 2022, available in 12 languages.
      * 4 methods: (1) IVR number, (2) OEM feature-phone app, (3) Missed call, (4) Proximity sound-based payment (exam trap: QR code scan & smartphone UPI app are NOT UPI 123PAY methods).
      * Per-transaction limit: ₹10,000 (raised from ₹5,000 by RBI on Oct 9, 2024; NPCI compliance Jan 1, 2025).
   * UPI Lite (on-device small-value wallet, no PIN):
      * Per-transaction limit: ₹1,000 (old: ₹500 / ₹200).
      * Stored-value wallet balance limit: ₹5,000 (old: ₹2,000).
   * Offline Small-Value Digital Payments (without internet):
      * Upper limit: ₹500 per transaction (old: ₹200) and ₹2,000 total limit on a payment instrument at any point in time.
   * USSD *99# (NUUP — National Unified USSD Platform):
      * Operated by NPCI (regulated by RBI); works on any GSM phone without internet; limit ₹5,000 per transaction; DoT reduced telecom USSD rate to 50 paise (₹0.50) (Lok Sabha Q. 4150, Mar 21, 2018).
   * Digital Rupee (e₹ — CBDC):
      * India's Central Bank Digital Currency, issued by RBI as legal tender at par with physical cash; retail e₹ pilot live since December 2022; zero minimum balance, 24×7 P2P/P2M.
* Step 5 — RBI Benchmarking, RBI-DPI & Global Payment Systems (Asked occasionally — crisp scorecard card)
   * Link: Poornima zooms out for the final 3 minutes: how does India's payment stack compare globally, and how does RBI measure digital growth?
   * RBI Benchmarking India's Payment Systems:
      * 2019 report: 41 indicators across 21 areas.
      * July 2022 follow-on report (21 countries): 40 indicators across 20 areas (omitted Govt e-Payments); India rated Leader/Strong in 25 (up from 21) and Weak in 8 (down from 12)—Leader in fast payments, RTGS, credit transfers, debit cards/ATMs/PoS, cost regulation & oversight; Weak in cash-in-circulation to GDP.
   * RBI Composite Digital Payments Index (RBI-DPI):
      * Base period: March 2018 = 100 (trap: NOT 2021, which was when publication started).
      * Published semi-annually with a 4-month lag; 5 parameters: Payment Enablers (25%), Demand-side Infrastructure (10%), Supply-side Infrastructure (15%), Payment Performance (45%), Consumer Centricity (5%).
   * Global Payment Rails (exam favourites):
      * FedNow Service (USA): launched by US Federal Reserve in July 2023—24×7×365 interbank instant payment (RTGS) service.
      * CHAPS (UK): Clearing House Automated Payment System—UK's sterling same-day high-value wholesale RTGS system.
      * SEPA (Europe): Single Euro Payments Area—cashless euro payments across 41 European countries (includes countries outside the Eurozone and EU!).
3. Depth Summary
* Steps 1, 2, 3, 4: Asked very often (slow teaching + exact updated limits + code-length ladder + EBT liability matrix).
* Step 5: Asked occasionally (crisp figures card for RBI-DPI, Benchmarking, FedNow/CHAPS/SEPA).
4. Confusions (5 Pairs)
1. IFSC (11) vs SWIFT (8/11) vs MICR (9) vs MMID (7) vs LEI (20): One-line test — MMID 7, MICR 9 (3+3+3), IFSC 11 (4+0+6), SWIFT 8 or 11, RRN 12, LEI 20.
2. UPI 123PAY (₹10,000) vs UPI Lite (₹1,000 / ₹5,000) vs Offline (₹500 / ₹2,000) vs USSD *99# (₹5,000): One-line test — Feature-phone 123PAY = ₹10,000; Lite = ₹1k/₹5k; Offline = ₹500/₹2k; *99# = ₹5,000.
3. EBT Third-Party Breach (0–3 days vs 4–7 days) vs Customer Negligence: One-line test — Shared OTP = customer bears 100% till reporting; 3rd-party breach ≤ 3 working days = ₹0; 4–7 working days = ₹5k / ₹10k / ₹25k cap.
4. RBI-DPI Base Year (March 2018) vs First Published (2021): One-line test — Base period = March 2018 (= 100); published semi-annually from March 2021.
5. SEPA Coverage (41 countries) vs Eurozone/EU only: One-line test — SEPA covers 41 European countries, including non-Eurozone and non-EU nations.
5. Mind Map
* Centre: Payment Systems in One View (B13)
   * Law & EBT Liability → PSS Act Sec 4(1)/18/25; NPCI (Dec 2008, Sec 8, RBI+IBA); EBT ≤3d = ₹0, 4–7d = ₹5k/₹10k/₹25k, shadow credit 10d, resolve 90d
   * Codes & Paper → MMID 7, MICR 9, IFSC 11, SWIFT 8/11, RRN 12, LEI 20 (≥₹50 cr); CTS Feb 2008 (Oct 4, 2025 Ph-1); DD <₹50k cash; MTSS $2,500 / 30 yr
   * IMPS & UPI → IMPS ₹5L (SMS/IVR ₹5k), T+1 ₹100/d; UPI P2P ₹1L, P2M ₹5L (OC 185B), BHIM 20 langs & ₹5L IPO, AutoPay, Bharat QR
   * No-Internet & CBDC → 123PAY ₹10k (4 methods, 12 langs); UPI Lite ₹1k/₹5k; Offline ₹500/₹2k; *99# ₹5k; e₹ Dec 2022
   * Scorecards & Global → 2022 Benchmark 40 ind (25 Leader/Strong, 8 Weak); RBI-DPI base Mar 2018 = 100 (45% Performance); FedNow (2023), CHAPS (UK), SEPA (41)
6. Worked Example — EBT Liability Clock (covers RBWM-0380, F2-216..221)
* Case A: Third-party phishing breach drains ₹45,000 from a regular Savings Account on Monday; customer alerts bank on Thursday (Day 3) → ₹0 customer liability (within 3 working days); bank must shadow-credit within 10 working days.
* Case B: Same breach reported on Day 5 (within 4–7 working days) → customer liability capped at ₹10,000 (regular SB cap; bank bears ₹35,000). If it were a BSBD account, cap = ₹5,000; if a credit card with ₹8 lakh limit, cap = ₹25,000.
* Case C: Customer voluntarily shared OTP and lost ₹30,000 before calling the bank, and ₹15,000 was debited after calling → customer bears ₹30,000, bank bears ₹15,000.
7. 5-Mark Exam Case (Separate Bank & People)
* Scenario: At Hemavathi Bank, Hassan, customer Shankar (regular Savings Account) suffers an unauthorised ₹40,000 debit via a third-party breach and reports it on the 5th working day after receiving the SMS alert. Separately, his mother uses a keypad phone without internet to send ₹8,000 to a clinic, and his brother wants to buy a ₹65,000 Demand Draft using cash.
* 5 Questions (1 mark each):
   1. What is Shankar's maximum liability for the ₹40,000 third-party breach reported on Day 5? (₹10,000—regular SB cap for 4–7 working days.)
   2. Within how many working days must Hemavathi Bank shadow-credit the disputed amount, and within how many days must it resolve the complaint? (Shadow credit: 10 working days; final resolution: 90 days.)
   3. Can Shankar's mother send ₹8,000 on her basic feature phone via UPI 123PAY? (Yes—limit was raised to ₹10,000/txn in Oct 2024; USSD *99# is capped at ₹5,000.)
   4. Can Shankar's brother purchase a ₹65,000 Demand Draft against cash? (No—cash DD is allowed only below ₹50,000; ₹50,000+ requires account debit or cheque.)
   5. What is the banker–customer relationship between Hemavathi Bank and the purchaser of a Demand Draft? (Debtor and Creditor.)
8. 2027 Question Form Check
* Updated Oct 2024 / Sept 2025 limits: UPI 123PAY ₹10,000, UPI Lite ₹1,000 / ₹5,000, Offline ₹500 / ₹2,000, Verified Merchant UPI ₹5 lakh (OC 185B).
* Match-the-following: Launch years (Mobile Banking 2008, CTS 2008, IMPS 2010, UPI 2016) and Code lengths (MMID 7, MICR 9, IFSC 11, RRN 12, LEI 20).
* Multi-statement "NOT offered / NOT used": UPI does NOT offer Aadhaar verification; UPI 123PAY does NOT use QR scan or smartphone UPI app.
9. Coverage Table (B13)
lesson,step,fids,qids
B13,Step 1,"F2-213,F2-214,F2-215,F2-216,F2-217,F2-218,F2-219,F2-220,F2-221,N3-75,N18-8","RBWM-0380,RBWM-0406,RBWM-0425,RBWM-1358,RBWM-1359"
B13,Step 2,"F2-222,F2-223,N3-59,N3-60,N3-61,N3-64,N3-66,N3-67,N3-76,N3-77,N3-78,N3-81,N3-82,N3-83,N3-84,N18-13","RBWM-0383,RBWM-0384,RBWM-0385,RBWM-0386,RBWM-0389,RBWM-0390,RBWM-0392,RBWM-0393,RBWM-0394,RBWM-0416,RBWM-0417,RBWM-0420,RBWM-0423,RBWM-0424"
B13,Step 3,"N3-57,N3-58,N3-62,N3-63,N3-68,N3-73,N3-74,N3-80,N4-1,N4-2,N13-7,N18-6,N18-9,N18-10","RBWM-0381,RBWM-0382,RBWM-0387,RBWM-0388,RBWM-0395,RBWM-0399,RBWM-0400,RBWM-0402,RBWM-0404,RBWM-0409,RBWM-0410,RBWM-0411,RBWM-0412,RBWM-0413,RBWM-0414,RBWM-0415,RBWM-0419,RBWM-0421,RBWM-0422,RBWM-0429,RBWM-0430,RBWM-1364,RBWM-1365"
B13,Step 4,"N3-65,N3-69,N3-70,N3-71,N3-72,N3-79,N3-85,N18-5,N18-7","RBWM-0391,RBWM-0396,RBWM-0397,RBWM-0398,RBWM-0401,RBWM-0403,RBWM-0405,RBWM-0407,RBWM-0408,RBWM-0418,RBWM-0426,RBWM-0427,RBWM-0428,RBWM-1366"
B13,Step 5,"N13-6,F2-251,F2-252,F2-253,N4-9,N4-10,N4-11,N18-14","RBWM-1361,RBWM-0453,RBWM-0454,RBWM-0455"

* MOVE / SAME / CHECK notes: None moved; all 58 facts (F2-213..N18-14) and 60 questions (RBWM-0380..RBWM-0455) fit cleanly in B13.
* CHECK: F2-221 notes RBI's draft/upcoming compensation timeline update (Jan 1, 2027); teach current 90-day resolution rule cleanly and mention any updated rule only as a brief sidebar.


________________


Class B14: NEFT, RTGS, ECS, NACH, AePS & BBPS (B7.2–B7.7)
1. Goal & Opening
* Goal: Compare NEFT, RTGS, and IMPS effortlessly on settlement mode, limits, charges, UTR length, and delay penalties, and master bulk/inclusion rails—ECS-to-NACH migration, NACH MMS (UMRN), AePS ATO due diligence (2026), and BBPS (NBBL/BBPOU).
* Opening: At Bhadra Bank's Davanagere branch, factory owner Prakash brings four payments to Chethan's counter at 4:30 PM on a Saturday: ₹1.5 lakh to a supplier, ₹8 lakh to a machinery dealer, ₹40,000 in cash from his non-account-holder nephew to a relative in Kathmandu, and monthly salaries for 250 workers. Chethan panics: "It's Saturday evening—aren't NEFT and RTGS closed?" Rahmath smiles: "Not since 2019 and 2020, Chethan—both run 24×7×365! Now match each of Prakash's four payments to the right rail." That Saturday-evening queue carries all six systems in one flow.
2. Steps (4 Steps)
* Step 1 — NEFT & Indo-Nepal Remittance Facility (plus IMPS Comparison) (Asked very often — teach slowly with exact batch/charge/node numbers)
   * Link: First, Chethan handles Prakash's ₹1.5 lakh supplier transfer and his nephew's ₹40,000 Kathmandu remittance.
   * Operator & Settlement: NEFT = National Electronic Funds Transfer, owned and operated by RBI (trap: NOT NPCI!). Operates on Deferred Net Settlement (DNS) in 48 half-hourly batches daily (00:30 to 00:00), 24×7×365 w.e.f. December 16, 2019 (old trap: 23 hourly batches on working days).
   * Limits: NO minimum and NO maximum for account-to-account transfers (highest limit among UPI/NUUP/NEFT/ATM). Walk-in / non-account cash remittance capped at ₹50,000 per transaction (all DD/MT/TT/NEFT/IMPS remittances ≥ ₹50,000 must be by account debit/cheque, with purchaser's name on DD/PO/BC).
   * Charges: Free for Savings Bank account holders doing online NEFT (w.e.f. Jan 1, 2020). Branch/other outward NEFT max charges (excl. GST): ₹2.50 (≤ ₹10k), ₹5 (> ₹10k–₹1L), ₹15 (> ₹1L–₹2L), ₹25 (> ₹2L).
   * Credit, Confirmation & Liability:
      * Destination bank must credit or return within 2 hours of batch settlement and send positive confirmation (N10).
      * Credit is released solely based on account number (entering the right account number is the remitter's responsibility—name is not matched).
      * Delay penalty: RBI LAF Repo Rate + 2% for the period of delay (trap: NOT ₹100/day!).
   * NEFT 5 Institutional Nodes & 16-char UTR:
      * 5 parties/nodes in NEFT flow: (1) Originating bank/branch, (2) Originating NEFT Service Centre (pooling), (3) RBI NEFT Processing Centre, (4) Beneficiary NEFT Service Centre, (5) Beneficiary bank/branch.
      * NEFT UTR: 16 alphanumeric characters (last 6 digits = unique daily sequence number). Routed via 11-character IFSC.
   * Indo-Nepal Remittance Facility (powered by NEFT, one-way India → Nepal ONLY):
      * Account holders: up to ₹2 lakh per transaction, NO cap on number of remittances (old trap: ₹50,000 & 12/year before Oct 2021).
      * Walk-in / non-customers: up to ₹50,000 per remittance, max 12 remittances per year.
   * IMPS comparison: operated by NPCI, instant real-time 24×7 (no half-hourly wait like NEFT, no ₹2 lakh floor like RTGS), limit ₹5 lakh (SMS/IVR ₹5,000).
* Step 2 — RTGS: Real-Time Gross Settlement (Asked very often — teach slowly with 22-char UTR breakdown)
   * Link: Next, Chethan routes Prakash's ₹8 lakh machinery payment—large enough for instant gross settlement.
   * Operator & Settlement: owned and operated by RBI; settles continuously and individually on a gross basis without netting ("Gross Settlement"), final and irrevocable, 24×7×365 w.e.f. December 14, 2020.
   * Limits: Minimum ₹2,00,000 (₹2 lakh), NO upper ceiling.
   * Charges: Inward = Free; Outward max (excl. tax): ₹25 for ₹2L–₹5L; ₹50 for above ₹5L.
   * Delay penalty: RBI Repo Rate + 2% paid by delaying recipient bank to originating member.
   * Standards & Codes:
      * NG-RTGS uses ISO 20022 financial messaging standard (trap: NOT ISO 27001).
      * RTGS UTR: 22 characters (XXXXRCYYYYMMDD######## — 4-char sender bank IFSC prefix + R for RTGS + channel + 8-digit date + 8-digit sequence) (contrast: NEFT UTR = 16 chars!).
      * LEI: 20 alphanumeric characters mandatory for non-individual RTGS/NEFT payments ≥ ₹50 crore.
* Step 3 — ECS (Discontinued) & NACH (24×7 Bulk Clearing + MMS) (Asked very often — teach slowly with UMRN & T+1)
   * Link: Now Chethan sets up Prakash's monthly salary disbursement to 250 workers—the textbook bulk-clearing job.
   * ECS (Electronic Clearing Service):
      * ECS Credit = one-to-many bulk repetitive disbursements (salaries, dividends, pensions); ECS Debit = many-to-one collections (utility bills, loan EMIs).
      * Discontinued in January 2020 and fully migrated to NACH (unified nationwide platform replacing fragmented Local/Regional/National ECS).
      * Delay penalty in NECS / ECS-Credit: RBI LAF Repo Rate + 2% from due date of credit.
   * NACH (National Automated Clearing House):
      * Operated by NPCI; supports NACH Credit, NACH Debit, and APBS (Aadhaar Payment Bridge System) for DBT/subsidies; available 24×7×365 w.e.f. August 1, 2021 (eligible for corporates, banks, government entities).
      * NACH Mandate Management System (MMS): Sponsor Bank forwards mandates → Destination Bank authorises/rejects → NPCI auto-generates a Unique Mandate Reference Number (UMRN).
      * Failed APBS / NACH reversal: beneficiary bank must reverse within T + 1 day, else ₹100/day compensation.
* Step 4 — AePS (2026 ATO Due Diligence) & BBPS (NBBL / BBPOU) (Asked occasionally — clear rules card)
   * Link: Finally, Poornima covers two inclusion & bill-pay rails that branch officers handle daily.
   * AePS (Aadhaar Enabled Payment System):
      * Bank-led online interoperable model developed by NPCI via authorised AePS Touchpoint Operators (ATOs) at PoS/micro-ATMs using Aadhaar biometric authentication (balance enquiry, cash withdrawal/deposit, fund transfer, mini statement, BHIM Aadhaar Pay).
      * RBI ATO Due-Diligence Directions (under Sec 18 r/w Sec 10(2), PSS Act 2007): effective January 1, 2026.
      * 3-month inactivity rule: if an ATO performs no financial or non-financial customer transaction for 3 continuous months, the acquiring bank must re-verify the ATO's KYC before re-enabling.
      * Failed AePS reversal: Acquirer initiates Credit Adjustment within T + 5 days, else ₹100/day penalty.
   * BBPS (Bharat Bill Payment System):
      * NBBL (NPCI Bharat BillPay Ltd.), wholly owned subsidiary of NPCI, is the authorised BBPCU providing guaranteed settlement of all BBPS transactions.
      * BBPOUs: Banks and non-bank Payment Aggregators operating as BBPOUs do NOT require separate RBI authorisation (old trap: previously required separate RBI authorisation).
      * Escrow: every non-bank BBPOU must maintain an exclusive escrow account with a Scheduled Commercial Bank for BBPS transactions.
3. Depth Summary
* Steps 1, 2, 3: Asked very often (slow teaching + master NEFT/RTGS/IMPS/NACH comparison table).
* Step 4: Asked occasionally (crisp 2026 AePS ATO & BBPS NBBL/BBPOU rules card).
4. Confusions (5 Pairs)
1. NEFT UTR (16 chars) vs RTGS UTR (22 chars) vs UPI/IMPS RRN (12 digits): One-line test — RRN 12, NEFT UTR 16, RTGS UTR 22 (IFSC is 11, LEI is 20).
2. NEFT/RTGS/ECS Delay Penalty (Repo + 2%) vs IMPS/NACH/AePS Penalty (₹100/day): One-line test — RBI rails (NEFT/RTGS/ECS) = LAF Repo + 2%; NPCI rails (IMPS/NACH T+1; ATM/PoS/AePS T+5) = ₹100/day.
3. NEFT Operator (RBI) vs IMPS/UPI/NACH/AePS/BBPS Operator (NPCI/NBBL): One-line test — RBI runs NEFT & RTGS; NPCI (or NBBL) runs IMPS, UPI, NACH, AePS, BBPS.
4. Indo-Nepal Account Holder (₹2 lakh, no count cap) vs Walk-in (₹50,000, 12/year): One-line test — Account holder = ₹2 lakh, unlimited; Walk-in = ₹50,000, max 12/yr (one-way India → Nepal only).
5. BBPOU Authorisation (NO separate RBI approval) vs Non-bank BBPOU Escrow (mandatory SCB escrow): One-line test — Banks & non-bank PAs need no separate RBI authorisation to be BBPOUs, but non-bank BBPOUs must hold an exclusive SCB escrow account.
5. Mind Map
* Centre: NEFT, RTGS, ECS, NACH, AePS & BBPS (B14)
   * NEFT (RBI) → DNS 48 half-hourly batches, 24×7 (Dec 16, 2019); No min/max (walk-in cash ₹50k); Online SB free; 2 hr + N10; Repo+2%; 16-char UTR; 5 nodes; Indo-Nepal ₹2L / ₹50k(12)
   * RTGS (RBI) → Real-time gross, final, 24×7 (Dec 14, 2020); Min ₹2L, no max; Outward ₹25/₹50; Repo+2%; ISO 20022; 22-char UTR; LEI 20-char (≥₹50 cr)
   * ECS & NACH → ECS discontinued Jan 2020 (Credit 1-to-many, Debit many-to-1, Repo+2%); NACH (NPCI, 24×7 Aug 1, 2021, APBS, MMS UMRN, T+1 ₹100/d)
   * AePS & BBPS → AePS (NPCI, ATO rules Jan 1, 2026, 3-mo KYC re-verify, Acquirer T+5 ₹100/d); BBPS (NBBL guaranteed settlement, no separate BBPOU auth, SCB escrow)
6. Master Rail Comparison Table (covers RBWM-0436, 0437, 0444, 0447)
Rail
	Operator
	Settlement
	Hours
	Min / Max
	Delay Penalty
	Tracking Code
	NEFT
	RBI
	DNS (48 half-hr batches)
	24×7×365 (Dec 2019)
	None / None (Cash ₹50k)
	Repo + 2% (>2 hrs)
	16-char UTR
	RTGS
	RBI
	Real-Time Gross (final)
	24×7×365 (Dec 2020)
	₹2 lakh / None
	Repo + 2%
	22-char UTR
	IMPS
	NPCI
	Instant real-time
	24×7×365
	₹1 / ₹5 lakh (SMS/IVR ₹5k)
	₹100/day (>T+1)
	12-digit RRN
	NACH
	NPCI
	Bulk Credit/Debit + APBS
	24×7×365 (Aug 2021)
	Bulk / Mandate-based
	₹100/day (>T+1)
	UMRN
	7. 5-Mark Exam Case (Separate Bank & People)
* Scenario: At Kabini Bank, Mysuru, a manufacturing firm sends ₹60 crore via RTGS to a vendor, pays monthly salaries to 2,000 staff electronically, and one of its workers (without a bank account) remits ₹45,000 cash to his family in Nepal via NEFT. Separately, a rural AePS Touchpoint Operator (ATO) has done zero customer transactions for 4 continuous months, and a failed AePS withdrawal is reversed by the acquirer on T + 7 days.
* 5 Questions (1 mark each):
   1. What 20-character code must accompany the firm's ₹60 crore RTGS transfer? (LEI — Legal Entity Identifier, mandatory for non-individual RTGS/NEFT ≥ ₹50 crore.)
   2. How many characters are in the RTGS UTR vs the NEFT UTR? (RTGS = 22 characters; NEFT = 16 characters.)
   3. Which payment service handles the firm's 2,000-employee bulk salary disbursement today (and what did it replace)? (NACH Credit operated by NPCI; replaced ECS Credit, discontinued Jan 2020.)
   4. Is the walk-in worker's ₹45,000 cash remittance to Nepal allowed, and what is his annual count cap? (Yes—within ₹50,000/txn walk-in limit; capped at 12 remittances/year.)
   5. What two actions apply to the inactive ATO (4 months) and the T + 7 failed AePS reversal? (Acquiring bank must re-verify the ATO's KYC after 3 months continuous inactivity; acquirer pays ₹200 = 2 delay days × ₹100/day beyond T + 5.)
8. 2027 Question Form Check
* Multi-statement "Incorrect statement" traps: Claiming RTGS has no minimum or works only during banking hours; claiming NEFT is operated by NPCI; claiming bank verifies beneficiary name in NEFT; claiming BBPOUs need separate RBI authorisation.
* Abbreviation expansions: SWIFT, NEFT, FOIR, CERSAI, UTR, UMRN, LEI, NBBL.
* 2026 fresh rules: AePS ATO due-diligence directions effective Jan 1, 2026 (3-month inactivity KYC re-verification).
9. Coverage Table (B14)
lesson,step,fids,qids
B14,Step 1,"F2-224,F2-225,F2-226,F2-227,F2-228,F2-229,F2-230,F2-231,N4-3,N4-4,N4-5,N4-6,N4-7,N18-12,N18-18","RBWM-0431,RBWM-0432,RBWM-0433,RBWM-0434,RBWM-0435,RBWM-0436,RBWM-0437,RBWM-0438,RBWM-0439,RBWM-0441,RBWM-0442,RBWM-0443,RBWM-1367,RBWM-1368,RBWM-1369,RBWM-1371"
B14,Step 2,"F2-232,F2-233,F2-234,F2-235,F2-236,N18-11","RBWM-0444,RBWM-0445,RBWM-0446,RBWM-0447,RBWM-0448,RBWM-0449,RBWM-0450,RBWM-1372,RBWM-1373,RBWM-1374"
B14,Step 3,"F2-237,F2-238,F2-239,N4-8,F2-240,F2-241,F2-242,N13-8","RBWM-0451,RBWM-1375,RBWM-1376,RBWM-0452,RBWM-1377,RBWM-1378,RBWM-1379,RBWM-1380"
B14,Step 4,"F2-243,F2-244,F2-245,F2-246,F2-247,F2-248,F2-249,F2-250","RBWM-1381,RBWM-1382"

* MOVE / SAME / CHECK notes: None moved; all 37 facts (F2-224..F2-250) and 36 questions (RBWM-0431..RBWM-1382) fit cleanly in B14.
* CHECK: RBWM-1368 tests abbreviations SWIFT, NEFT, FOIR, CERSAI—mention FOIR (Fixed Obligation to Income Ratio) and CERSAI (Central Registry of Securitisation Asset Reconstruction and Security Interest of India) briefly as a cross-reference note in Step 1.