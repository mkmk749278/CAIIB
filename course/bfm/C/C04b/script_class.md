# C04b · "How money and bonds actually move" · CLASS EDITION (script c4, with cue sheet)
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c3** (2026-12-06): review c1 fixes applied (warm-up answers C04 homework at 90 %; T+1 answered; RTGS compensation at repo 6.00 %; PRB nominees; book date trap; new goodbye). Re-review c2 ADOPT (0 H · 0 M · 6 L), Lows fixed: **c3 LOCKED** (2026-12-06).
- **pq7 (2026-12-14) LOCKED: past-question pass, batch 7** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq7.md` 0 H / 6 M / 14 L fixed).
* Plan: course/bfm/C/plans_C.md §C04b (v4 split from C04: C4.3 Payment and settlement systems; v3 additions (1)–(4)). Course order v4: C04 → C04b → C05.
* Syllabus: C4.3 (Payment and settlement systems: RTGS vs NEFT, INFINET/SFMS/SWIFT, NDS/NDS-OM, CCIL, FX-CLEAR, TREPS, DvP, STP, depositories, PSS Act 2007 and Payments Regulatory Board).
* Facts: `research/bfm/facts/C4.3_C04b.md`, rows cited as [F1]–[F36]. Sums: C04b_numericals. Practice: C04b_practice.
* Rule version (opening card): "Payment and Settlement Systems Act, 2007 · Payments Regulatory Board Regulations, 2025 (PRB w.e.f. 9 May 2025) · RBI RTGS FAQs (14 Oct 2026) & NEFT FAQs (20 Nov 2026) · RBI LEI Circular (5 Jan 2021) · Master Direction – Access Criteria for NDS-OM Directions, 2025 (updated 27 Apr 2026) · Master Direction – Repo Directions, 2025 · Depositories Act, 1996 · RBI T+1 for outright G-sec trades (24 May 2005) · MPC resolution 4 Dec 2026 (repo 6.00 %) · as at 31 December 2026".
* Greeting / goodbye (new, verified not in course/bfm/greetings.md):
   * Greeting: "Hello, everyone. Settle in with your notebook; tonight we trace the pipes that carry India's money and bonds."
   * Goodbye (c3): "Every rupee and every bond now has its pipe. Pour yourself some tea, and I'll catch you in the next class."
* Story: South Bank's treasury desk in Chennai (all names, amounts, and rates illustrative). At 4:55 p.m., dealer Meera has just bought ₹300 crore of 10-year Government securities on NDS-OM, and a corporate client needs ₹50 lakh sent urgently while a walk-in customer wants to remit ₹40,000 in cash.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node.
* Say it right: "R-T-G-S", "N-E-F-T", "I-F-S-C", "U-T-R", "L-E-I", "IN-fi-net" (INFINET), "S-F-M-S", "N-D-S-O-M", "C-C-I-L", "C-C-P", "TREPS" (as a word), "CROMS" (as a word), "D-v-P", "S-T-P", "N-S-D-L", "C-D-S-L", "S-G-L", "P-S-S Act", "P-R-B", "B-P-S-S".
* Not in this video: CRR, SLR, NDTL, the 90 % daily CRR floor (last class); SWIFT message formats, CHIPS, CHAPS, Nostro/Vostro (earlier in Module A); bond pricing and yield (next class).
* Length (c3): 103 lines, 1,897 spoken words ÷ 140 wpm = 13.6 min + 89 s holds ≈ 15.0 min; 0 lines > 25 words.
* Cue sheet: S scene · N note · G glow · B board mark (circle/box/underline/strike) · M map node · C card · H hold.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 16 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · [warmly] Hello, everyone. Settle in with your notebook; tonight we trace the pipes that carry India's money and bonds.
> 0 C: rule-version card "PSS Act 2007 · PRB w.e.f. 9 May 2025 · RTGS/NEFT FAQs Oct–Nov 2026 · NDS-OM MD 2025 (27 Apr 2026) · as at 31 Dec 2026" · 1 S: notebook page; title "Payment and Settlement Systems"

N002 · First, last class's homework.
> 1 S: calculator icon in corner · 2 S: recall card "Homework: NDTL ₹50,000 cr → CRR? 90% floor? SLR?"

N003 · On fifty thousand crore of N-D-T-L: what is the C-R-R, the ninety per cent daily floor, and the S-L-R?
> 1 S: three blank boxes "CRR ___ · 90% floor ___ · SLR ___" · H: 8 s

N004 · C-R-R at three per cent is fifteen hundred crore. The ninety per cent daily floor is thirteen fifty crore.
> 1 N: "50000 × 3 % = 1500 · 1500 × 90 % = 1350 ✓"

N004a · S-L-R at eighteen per cent is nine thousand crore. If you wrote ninety-nine for the floor, that rule ended on thirty November.
> 1 N: "50000 × 18 % = 9000 ✓" · 2 C: trap card "99 % only 16 Oct–30 Nov 2026 ✗ · 90 % from 1 Dec 2026 ✓" · 3 S: second recall card "Earlier in Module A: international bank messaging network?"

N005 · Now from earlier in Module A. Which global network carries cross-border payment messages between banks without moving money itself?
> 1 S: globe icon between two banks · H: 3 s

N006 · SWIFT. Keep that rule in mind, because we will meet its Indian twin tonight.
> 1 N: "SWIFT = messages only ✓" · 2 S: treasury desk in Chennai; clock reads 4:55 p.m.; card "South Bank Treasury · illustrative"

N007 · Last class I left you a question. At four fifty-five, South Bank's dealer Meera buys three hundred crore of government bonds.
> 1 C: card "Meera · South Bank · bought ₹300 cr G-sec (illustrative)"

N008 · Two questions hit her desk at once. Which pipe settles her bond trade, and on which day does the money move?
> 1 S: two pipes appear: one wide pipe, one pipe with batches · 2 C: card "Which pipe? Which day?"

N009 · Does R-T-G-S handle everything large? Does C-C-I-L settle the trade on a net basis? Officers split on both.
> 1 S: two buttons "RTGS direct" · "CCIL net settlement" · H: 3 s · then 1 N: "Goal: pick the right payment, network, market pipe, and regulator"

## Chapter 1 · RTGS and NEFT: two pipes for rupees

N011 · R-T-G-S and N-E-F-T first. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India.
> 1 S: chapter title "1 · RTGS and NEFT" · 2 S: RBI building feeding two pipes: "RTGS" (top) and "NEFT" (bottom) [F1, F9]

N012 · Start with R-T-G-S, Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting.
> 1 N: "RTGS = Real Time Gross Settlement (one by one, no netting)" [F1] · 2 B: underline "without any netting"

N013 · Because settlement happens directly in R-B-I's own books, every R-T-G-S payment is final and irrevocable the moment it posts.
> 1 C: card "RTGS finality: in RBI books → final &amp; irrevocable · intra-day liquidity from RBI keeps it flowing" [F2, F7]

N014 · Remember the limits. R-T-G-S carries a minimum of two lakh rupees, and no upper ceiling set by R-B-I.
> 1 N: "RTGS min: ₹2,00,000 · max: no RBI ceiling" [F4] · 2 B: box "₹2,00,000"

N014a · It settles interbank payments and customer payments alike, each one in real time, with no netting at any point of the day.
> 1 N: "RTGS: interbank + customer · each one, real time · zero netting" [F3]

N014b · In July twenty twenty-four this came as a three-statement question, and one of the statements said R-T-G-S settles on a day-end net basis. Hold on to that; we will judge it at the end of class.
> 1 C: card "Jul 2024: 3 statements on RTGS · one says 'day-end net' (judge it later)" [F3]

N015 · It began on twenty-six March two thousand four, and runs twenty-four by seven since fourteen December two thousand twenty.
> 1 C: card "RTGS live: 26 Mar 2004 (4 banks) · customer transfers 29 Apr 2004 · IIBF book: 'fully activated Oct 2004' · 24x7: 14 Dec 2020 · ISO 20022" [F3, F35]

N015a · Watch a date trap here. R-B-I's live date is twenty-six March two thousand four, with customer transfers from twenty-nine April. The I-I-B-F book says fully activated in October two thousand four. So if a question asks when R-T-G-S was fully activated, it wants October; if it asks when it began, March.
> 1 C: trap card "RTGS began 26 Mar 2004 · customer transfers 29 Apr 2004 · 'fully activated' (IIBF book) = Oct 2004" [F35]

N015b · Keep apart who runs R-T-G-S and who built its wires. R-B-I owns and operates R-T-G-S. In July twenty twenty-four, papers asked which institution developed R-T-G-S, and candidates recall the expected answer as I-D-R-B-T, the bank technology institute in Hyderabad. You will meet it in the next chapter.
> 1 N: "RBI owns + operates RTGS · 'who developed RTGS?' (Jul 2024 recall) → IDRBT, Hyderabad" [F15]

N016 · Now look at N-E-F-T, National Electronic Funds Transfer. Does it settle each transfer individually? Most officers guess yes.
> 1 S: lower pipe "NEFT" glows · 2 C: trap card "'NEFT settles individually' ✗" [F9]

N017 · It does not. N-E-F-T uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day.
> 1 C: card "NEFT = Deferred Net Settlement (DNS) · 48 half-hourly batches/day ✓" [F9, F10] · 2 S: batch boxes moving along NEFT pipe

N018 · Batches run from twelve-thirty at night to midnight on all days. N-E-F-T launched in November two thousand five.
> 1 N: "NEFT: 00:30 to 00:00 · launch: Nov 2005 · 24x7x365: 16 Dec 2019" [F9, F10]

N019 · What minimum and maximum amount does R-B-I prescribe for N-E-F-T? Think for three seconds.
> 1 S: card "NEFT min / max?" · H: 3 s

N020 · None. R-B-I sets no minimum or maximum on N-E-F-T, though a bank's board may fix its own risk cap.
> 1 N: "NEFT: no RBI min or max (bank Board may cap)" [F11]

N021 · Watch one exception: a walk-in customer without an account can remit cash via N-E-F-T up to fifty thousand rupees per transaction.
> 1 C: card "NEFT cash walk-in (no account): max ₹50,000/txn · Indo-Nepal one-way allowed" [F11, F13]

N022 · Both pipes are credit-push only, meaning only the sender pushes funds out; neither can pull money from another account.
> 1 N: "Both RTGS &amp; NEFT: credit-push only · credit solely by account number" [F7, F13]

N023 · Both offer a free beneficiary name look-up before sending, and use an eleven-character I-F-S-C: four bank letters, zero, six branch characters.
> 1 C: card "IFSC (11 chars): 4 bank + 0 + 6 branch · free name look-up" [F7, F13]

N024 · R-B-I waived its processing fee in July two thousand nineteen; online N-E-F-T is free for savings bank account holders.
> 1 N: "RBI fee waived: 1 Jul 2019 · online NEFT for SB: free (1 Jan 2020)" [F5, F12] · H: 2 s

N025 · For large transfers, any non-individual R-T-G-S or N-E-F-T of fifty crore or more requires a twenty-digit Legal Entity Identifier, or L-E-I.
> 1 C: card "LEI (20-digit): mandatory for non-individuals ≥ ₹50 crore (RTGS/NEFT, eff. 1 Apr 2021)" [F14] · 2 B: box "₹50 crore"

N026 · In India, L-E-I is issued by Legal Entity Identifier India Limited, or L-E-I-L, a subsidiary of the Clearing Corporation of India Limited, C-C-I-L. Remember R-T-G-S uses a twenty-two-character Unique Transaction Reference, or U-T-R, code.
> 1 N: "LEI issuer in India: LEIL · RTGS UTR = 22 chars · NEFT confirm = N10" [F7, F13, F14]

N027 · Under R-T-G-S, banks must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier.
> 1 N: "RTGS: credit ≤ 30 min · return ≤ 1 hr (or EOD) · NEFT: credit/return ≤ 2 hrs" [F6, F13]

N028 · If a bank delays returning an R-T-G-S payment, it must pay automatic compensation at current Repo Rate plus two per cent.
> 1 C: card "RTGS delay compensation: Repo Rate + 2% (automatic, no request needed)" [F6]

N029 · Let us calculate one. A client sends fifty lakh via R-T-G-S; the account is closed, and return is two days late.
> 1 S: numerical card "₹50,00,000 · 2 days delay · Repo 6.00% (4 Dec 2026)" [F6, F36]

N030 · Repo Rate today is six per cent, after the December policy. Add two per cent: eight per cent.
> 1 N: "Rate = 6.00% + 2% = 8.00% p.a." · 2 S: keys "6 + 2 = 8" [F6, F36]

N031 · Your turn on the calculator: multiply fifty lakh by eight per cent, times two, divided by three hundred sixty-five.
> 1 S: keys "5000000 × 8 % = 400000 × 2 ÷ 365 =" · H: 15 s

N032 · Two thousand one hundred ninety-one rupees and seventy-eight paise. Watch the trap: Bank Rate plus three is for C-R-R shortfall, not R-T-G-S.
> 1 N: "₹2,191.78 ✓" · 2 C: trap card "RTGS delay = Repo + 2% ✓ · Bank Rate + 3% = CRR penalty ✗" [F6]

N033 · The two pipes, tested. Question one: a customer wants to send one lakh fifty thousand rupees. R-T-G-S or N-E-F-T?
> 1 S: pause card "Ch 1 Check · Q1: ₹1,50,000 — RTGS or NEFT?" · H: 3 s

N034 · N-E-F-T, because R-T-G-S starts at two lakh rupees. Question two: how many batches does N-E-F-T run daily?
> 1 N: "Q1: NEFT (below ₹2 lakh) ✓" · H: 3 s

N035 · Forty-eight half-hourly batches. Question three, a large one: a company sends sixty crore by N-E-F-T. Is an L-E-I needed?
> 1 N: "Q2: 48 batches ✓" · H: 3 s

N036 · Yes, L-E-I applies to both pipes from fifty crore upward. Remember: R-T-G-S is gross and instant; N-E-F-T is batched and net.
> 1 N: "Q3: Yes (≥ ₹50 cr applies to NEFT too) ✓" · 2 M: map node "RTGS/NEFT" added to Reserves &amp; payments branch [F1, F9, F14]

## Chapter 2 · The bank network: INFINET, SFMS, and SWIFT

N037 · Now the wires underneath those pipes. But first: why is an R-T-G-S payment final and irrevocable?
> 1 S: chapter title "2 · INFINET, SFMS, and SWIFT" · 2 S: recall box "Why is RTGS final?" · H: 3 s

N038 · Because settlement occurs directly in R-B-I's books. Good. Now, how do payment messages safely reach R-B-I from your branch?
> 1 N: "RBI books ✓" · 2 S: secure tunnel connecting Bank A, Bank B, and RBI

N039 · Over I-N-F-I-N-E-T, the Indian Financial Network. Write this down: INFINET is a private Closed User Group M-P-L-S network for Indian banks.
> 1 C: card "INFINET = Indian Financial Network (Closed User Group MPLS network)" [F15] · 2 B: underline "Closed User Group"
> 1 S: highway lane labelled "INFINET · MPLS · CUG" [F15]

N041 · It was built in nineteen ninety-nine by the Institute for Development and Research in Banking Technology, I-D-R-B-T, in Hyderabad, and is now operated round the clock by I-F-T-A-S, Indian Financial Technology and Allied Services.
> 1 N: "Built by: IDRBT (1999) · Operated by: IFTAS (wholly owned RBI subsidiary)" [F15] · then 1 C: card "IFTAS = Indian Financial Technology & Allied Services · wholly owned RBI subsidiary · runs INFINET & SFMS 24x7" [F15, F16]

N041a · So three names, three jobs. I-D-R-B-T built the wires, I-F-T-A-S runs them today, and R-B-I owns and operates R-T-G-S itself.
> 1 C: card "IDRBT built · IFTAS runs · RBI owns + operates RTGS" [F15, F16]

N043 · If INFINET is the private road, what are the locked envelopes travelling on it? S-F-M-S, Structured Financial Messaging System.
> 1 S: sealed envelope labelled "SFMS" driving along the INFINET road [F16]

N044 · Also created by I-D-R-B-T and run by I-F-T-A-S, S-F-M-S carries R-T-G-S, N-E-F-T, and government payment messages inside India.
> 1 N: "SFMS = domestic secure messaging for RTGS, NEFT, Govt payments" [F16]

N045 · Here is the clean contrast with SWIFT: S-F-M-S is India's domestic messaging standard; SWIFT carries cross-border messages worldwide.
> 1 C: card "SFMS (over INFINET) = domestic India · SWIFT = cross-border global" [F17]

N046 · Watch the limit of this analogy: neither S-F-M-S nor SWIFT settles money. They carry authenticated instructions; bank accounts settle later.
> 1 N: "Limit: messaging ≠ settlement (funds settle in RBI / Nostro books)" [F17]

N047 · The wires, tested. Question one: which organisation operates INFINET and S-F-M-S twenty-four by seven today?
> 1 S: pause card "Ch 2 Check · Q1: Who operates INFINET & SFMS today?" · H: 3 s

N048 · I-F-T-A-S, the wholly owned R-B-I subsidiary; I-D-R-B-T built them earlier. Question two: does S-F-M-S settle funds between banks?
> 1 N: "Q1: IFTAS ✓" · H: 3 s

N049 · No, messaging only; settlement happens in R-B-I's books. INFINET is the road, S-F-M-S is the envelope.
> 1 N: "Q2: No — messaging only ✓" · 2 S: Ch 2 dims to corner card [F15, F16, F17]

## Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories

N050 · Now, Meera's bond question. Before we answer it: what is the domestic Indian twin of SWIFT?
> 1 S: chapter title "3 · NDS-OM, CCIL, DvP, STP &amp; Depositories" · 2 S: recall box "Domestic twin of SWIFT?" · H: 3 s

N051 · S-F-M-S. Now follow Meera's three hundred crore G-sec trade from screen to settlement. First, where did she buy the bond?
> 1 N: "SFMS ✓" · 2 S: trading screen "NDS-OM" connected by arrow to central hub "CCIL"

N052 · On N-D-S-O-M, Negotiated Dealing System – Order Matching. First, clear a famous date trap.
> 1 C: trap card "Wrong years in classes: 'NDS 2022 / NDS-OM 2025' ✗" [F18, F19]

N053 · R-B-I launched N-D-S on fifteen February two thousand two, and launched N-D-S-O-M on one August two thousand five.
> 1 C: card "NDS: 15 Feb 2002 · NDS-OM: 1 Aug 2005 (NOT 2022/2025) ✓" [F18, F19] · 2 B: box "2002 · 2005"

N054 · Owned by R-B-I and managed by Clearcorp, a wholly owned subsidiary of C-C-I-L, N-D-S-O-M is screen-based, anonymous, and purely order-driven for secondary G-sec trading.
> 1 N: "NDS-OM: RBI-owned, Clearcorp-managed · anonymous · order-driven" [F19]

N054a · A June twenty twenty-three paper asked exactly this as a one-liner: who operates the N-D-S platform on behalf of R-B-I? Clearcorp.
> 1 C: card "Jun 2023: 'who operates NDS for RBI?' → Clearcorp" [F22]

N055 · Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price.
> 1 N: "Matching: strict price-time priority · counterparty hidden" [F19]

N056 · Under R-B-I's current Directions, three access routes exist for N-D-S-O-M today.
> 1 C: card "NDS-OM Access (2025 MD, upd. 27 Apr 2026): 1 Direct · 2 Indirect · 3 Stock Broker Connect" [F20]

N057 · Direct Access covers banks, primary dealers, N-B-F-Cs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or S-G-L, account and C-C-I-L membership.
> 1 N: "Direct: SGL with RBI + RBI/DSB current a/c + CCIL membership (apply on PRAVAAH)" [F20]

N058 · Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach N-D-S-O-M via a broker.
> 1 N: "Indirect: via direct member · Stock Broker Connect: retail demat via SEBI broker" [F20]

N059 · The moment Meera's order matches, Straight Through Processing, or S-T-P, sends her trade straight to C-C-I-L with zero manual re-keying.
> 1 S: glowing arrow "STP (zero manual re-keying)" from NDS-OM to CCIL [F19, F25] · 2 M: map node "NDS-OM"

N060 · Is C-C-I-L a market regulator like R-B-I or S-E-B-I? Plenty of officers assume so. It is not.
> 1 C: trap card "'CCIL is a regulator' ✗" [F21]

N061 · C-C-I-L is an authorised payment system and Central Counterparty, regulated by R-B-I under the Payment and Settlement Systems Act, or P-S-S Act.
> 1 C: card "CCIL (operations from 15 Feb 2002) = Central Counterparty (CCP), NOT a regulator ✓" [F21]

N062 · Through novation, C-C-I-L steps in the middle: it becomes buyer to every seller and seller to every buyer.
> 1 S: CCIL hub splits one trade into two guaranteed legs: Seller → CCIL → Buyer [F21]

N063 · It guarantees settlement using a Settlement Guarantee Fund, initial and mark-to-market margins, and committed bank credit lines.
> 1 N: "CCIL guarantee: novation + Settlement Guarantee Fund (SGF) + margins" [F21]

N064 · Remember Clearcorp's six platforms: N-D-S-O-M for G-secs, N-D-S-CALL for call and notice money, TREPS for triparty repo, CROMS for market repo, F-X-CLEAR for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or O-I-S.
> 1 C: card "Clearcorp platforms: NDS-OM (G-sec) · TREPS (triparty repo) · CROMS (repo) · FX-CLEAR (USD-INR) · ASTROID (OIS)" [F22] · 2 M: map node "CCIL"

N064a · F-X-CLEAR has been asked more than once: who developed it, R-B-I, C-C-I-L or S-E-B-I? C-C-I-L launched it, and Clearcorp runs it today.
> 1 N: "FX-CLEAR: launched by CCIL · run by Clearcorp today · not RBI, not SEBI" [F22]

N065 · Next, how does C-C-I-L prevent Meera from paying cash without receiving bonds? Through Delivery versus Payment, or D-v-P.
> 1 N: "DvP = simultaneous transfer of funds and securities (eliminates principal risk)" [F23]

N066 · D-v-P One is gross-gross. D-v-P Two is gross securities, net funds. D-v-P Three is net-net for both legs.
> 1 C: card "DvP I: gross/gross · DvP II: gross sec / net funds · DvP III: net/net (since 2 Apr 2004)" [F23]

N067 · Since two April two thousand four, C-C-I-L settles G-secs on D-v-P Three, netting both bonds and cash across the day.
> 1 N: "DvP III extended to Gilt Account Holders: 6 Jul 2011" [F23]

N067a · And when? Outright G-sec trades settle T plus one, so Meera's four fifty-five deal settles on the next working day.
> 1 C: card "Outright G-sec: T+1 (RBI, eff. 24 May 2005) · FPI may be T+2" · G: glow "T+1" [F34]

N068 · Test D-v-P Three on Meera's desk. She buys three hundred crore at par, and sells one eighty crore at one hundred one.
> 1 S: worked box "Buy ₹300 cr @ ₹100 · Sell ₹180 cr @ ₹101 (same G-sec, illustrative)" [F23]

N069 · Net the bonds first: three hundred minus one hundred eighty equals one hundred twenty crore of bonds received.
> 1 S: keys "300 − 180 = 120" · 2 N: "Net bonds received: ₹120.00 cr" [F23]

N070 · Next, sell inflow: one eighty times one hundred one divided by one hundred equals one eighty-one point eight zero crore.
> 1 S: keys "180 × 101 ÷ 100 = 181.8" · 2 N: "Outflow ₹300 cr − Inflow ₹181.80 cr" [F23]

N071 · Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore net, not three hundred crore gross.
> 1 S: keys "300 − 181.8 = 118.2" · 2 B: box "Net cash paid: ₹118.20 cr" [F23] · H: 2 s

N072 · Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a mid-day failure leaves principal risk.
> 1 C: card "FX time-zone gap → principal/settlement risk (no automatic DvP across currencies)" [F24]

N073 · Finally, where are securities actually stored electronically?
> 1 S: two vaults: "RBI SGL/CSGL (G-secs)" vs "NSDL (1996) &amp; CDSL (1999) (Corporate/Equity)" [F26]

N074 · Banks hold G-secs in R-B-I's S-G-L. Equities, corporate bonds, C-Ps, and C-Ds sit in N-S-D-L or C-D-S-L under S-E-B-I.
> 1 N: "NSDL (1996) &amp; CDSL (1999): SEBI-regulated under Depositories Act 1996 · access via DPs" [F26]

N075 · C-C-I-L, tested. Question one: on N-D-S-O-M, how are competing orders matched?
> 1 S: pause card "Ch 3 Check · Q1: NDS-OM order matching rule?" · H: 3 s

N076 · Strict price-time priority. Question two: under D-v-P Three, are securities settled gross or net?
> 1 N: "Q1: Price-time priority ✓" · H: 3 s

N077 · Net — both legs are netted. Question three: which Clearcorp platform handles interbank dollar-rupee spot and swaps?
> 1 N: "Q2: Net (both legs) ✓" · 2 N: "CCIL also settles interbank USD-INR net as CCP" · H: 3 s

N078 · F-X-CLEAR. Remember: N-D-S-O-M matches anonymously, S-T-P sends it straight, and C-C-I-L guarantees net D-v-P Three settlement.
> 1 N: "Q3: FX-CLEAR ✓" · 2 S: Ch 3 dims to corner card [F19, F21, F22, F23, F25]

## Chapter 4 · The law and the new overseer: PSS Act and PRB

N079 · Last, the law behind every pipe. Is C-C-I-L a regulator or a regulated entity?
> 1 S: chapter title "4 · PSS Act 2007 and Payments Regulatory Board" · 2 S: recall box "CCIL: regulator or regulated?" · H: 3 s

N080 · Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven.
> 1 N: "Regulated ✓" · 2 C: card "PSS Act, 2007: assent 20 Dec 2007 · effective 12 Aug 2008" [F27]

N081 · Assented in December two thousand seven, it took effect on twelve August two thousand eight. Remember the key sections.
> 1 S: four-rung law ladder "s. 3 · s. 4 · s. 23 · s. 25" [F27, F28, F30, F31]

N082 · Section three makes R-B-I the designated regulator. Section four forbids operating any payment system without R-B-I authorisation.
> 1 N: "s. 3: RBI designated authority · s. 4: mandatory RBI authorisation (domestic &amp; foreign)" [F27, F28]

N083 · Watch section thirty-four: stock exchanges and clearing corporations set up under stock exchanges are outside this Act.
> 1 C: card "s. 34 carve-out: stock exchanges &amp; their clearing corporations excluded" [F28]

N084 · If R-B-I refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under section nine.
> 1 N: "s. 7: 6-month disposal target · s. 8: revocation · s. 9: appeal to Central Govt in 30 days" [F29]

N085 · Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent.
> 1 C: card "s. 23: gross &amp; net settlement final and irrevocable · protected against insolvency" [F30] · 2 B: underline "protected even if a participating bank goes insolvent"

N086 · Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque.
> 1 N: "s. 25: EFT dishonour = criminal offence · ss. 17–18: RBI directions · s. 24: dispute adjudication" [F30, F31]

N087 · Now the biggest twenty twenty-five update. Many old books still name B-P-S-S — the old Board for Regulation and Supervision of Payment and Settlement Systems — as the oversight board.
> 1 C: trap card "OLD: BPSS (Committee of RBI Central Board) ✗" [F32]

N088 · On nine May two thousand twenty-five, the Payments Regulatory Board, or P-R-B, replaced B-P-S-S under amended section three.
> 1 C: card "NEW (w.e.f. 9 May 2025): Payments Regulatory Board (PRB) · Regs eff. 20 May 2025 · members notified 30 Sep 2025 ✓" [F32] · 2 B: box "9 May 2025"

N090 · Of its six members, three are from R-B-I: the Governor as Chairperson, and the Deputy Governor and Executive Director for payments.
> 1 N: "RBI (3): Governor (Chair), DG (PSS), ED (PSS) · Permanent invitee: RBI Principal Legal Adviser" [F33] · then 1 S: six seats around a table: 3 blue (RBI) + 3 green (Central Govt) [F33]

N091 · The Government nominates three: the Financial Services Secretary, the Electronics and I-T Secretary, and one expert.
> 1 N: "Govt (3): DFS Secy, MeitY Secy, 3rd nominee (notified 30 Sep 2025)" [F33] · 2 M: map node "PSS Act"

N091a · R-B-I's Principal Legal Adviser attends as a permanent invitee.
> 1 N: "Permanent invitee: RBI Principal Legal Adviser" [F33]

N092 · The law, tested. Question one: which board oversees India's payment systems today, and since what date?
> 1 S: pause card "Ch 4 Check · Q1: Current oversight board &amp; effective date?" · H: 3 s

N093 · The Payments Regulatory Board, from nine May two thousand twenty-five. Question two: how many days to appeal a refusal?
> 1 N: "Q1: PRB, w.e.f. 9 May 2025 ✓" · H: 3 s

N094 · Thirty days, under section nine. So the P-S-S Act protects net finality, and the six-member P-R-B leads oversight.
> 1 N: "Q2: 30 days (s. 9) ✓" · 2 S: Ch 4 dims [F29, F30, F32, F33]

## Close

N095 · Now settle Meera's desk in one mixed check. First: how does her three hundred crore G-sec trade settle?
> 1 S: mixed check card "1. ₹300 cr G-sec on NDS-OM · 2. ₹40,000 cash walk-in · 3. ₹60 cr corporate RTGS" · H: 4 s

N096 · Via S-T-P to C-C-I-L, net on D-v-P Three, on T plus one, final under section twenty-three. So the net view was right.
> 1 N: "1. NDS-OM → STP → CCIL · DvP-III · T+1 · s. 23 ✓" · H: 3 s

N096a · Second: the walk-in customer with forty thousand rupees in cash?
> 1 S: question card "Walk-in · ₹40,000 cash → which pipe?" · H: 3 s

N097 · N-E-F-T, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate R-T-G-S needs what extra code?
> 1 N: "2. NEFT cash (≤ ₹50,000) ✓" · H: 3 s

N098 · A twenty-digit L-E-I, mandatory from fifty crore upward.
> 1 N: "3. 20-digit LEI ✓" · 2 S: blank mind-map branch with 4 empty boxes

N098a · One more trade, and this time you build every number yourself. On a Monday, South Bank's treasury does two outright trades in the same G-sec on N-D-S-O-M.
> 1 S: case board "South Bank treasury · Monday · two NDS-OM trades, same G-sec" [F19, F23]

N098b · Meera buys two hundred forty crore face value at ninety-eight rupees fifty paise per hundred. Later she sells one hundred fifty crore face value at ninety-nine rupees twenty paise.
> 1 N: "Buy ₹240 cr FV @ 98.50 · Sell ₹150 cr FV @ 99.20" [F23]

N098c · Step one: what net face value of bonds does South Bank receive under D-v-P Three, and on which day?
> 1 N: "Net bonds? Settles when?" · H: 6 s [F23, F34]

N098d · Ninety crore face value, two hundred forty minus one hundred fifty, settling on Tuesday, T plus one.
> 1 N: "240 − 150 = ₹90 cr FV received · T+1 = Tuesday ✓" [F23, F34]

N098e · Step two: the net cash. Buy outflow: two four zero, times, nine eight point five, divide by one zero zero. Sell inflow: one five zero, times, nine nine point two, divide by one zero zero. Subtract. What does South Bank pay on Tuesday?
> 1 N: "Keys: 240 × 98.5 ÷ 100 = · 150 × 99.2 ÷ 100 = · subtract" · H: 12 s [F23]

N098f · Eighty-seven crore sixty lakh. The buy costs two hundred thirty-six crore forty lakh, the sale brings one hundred forty-eight crore eighty lakh, and only the difference moves.
> 1 N: "236.40 − 148.80 = ₹87.60 cr paid ✓" [F23]

N098g · Six questions the papers have used, in their own forms. Question one, the July twenty twenty-four statements on R-T-G-S. One: it settles on a day-end net basis. Two: it settles interbank and customer transfers instantly. Three: its minimum is two lakh rupees with no upper ceiling. Which are correct?
> 1 S: board "Past-exam round" · 2 N: "1 day-end net · 2 instant, interbank + customer · 3 min ₹2 lakh, no cap" · H: 6 s [F3]

N098h · Two and three only. Day-end net is N-E-F-T's batching, never R-T-G-S.
> 1 N: "2 and 3 only ✓ · 1 ✗ (NEFT style)" [F3]

N098i · Question two: which institution in Hyderabad built INFINET and S-F-M-S, and is the answer papers expected when they asked who developed R-T-G-S?
> 1 N: "Built INFINET + SFMS? 'Developed RTGS' in recalls?" · H: 4 s [F15, F16]

N098j · I-D-R-B-T. Not I-F-T-A-S, which runs the wires today, and not R-B-I, which owns and operates R-T-G-S.
> 1 N: "IDRBT ✓ · IFTAS runs · RBI owns + operates" [F15]

N098k · Question three, an except question. Clearcorp operates all of these except one: F-X-CLEAR, TREPS, ASTROID, SWIFT.
> 1 N: "Clearcorp operates all EXCEPT: FX-CLEAR · TREPS · ASTROID · SWIFT" · H: 5 s [F22]

N098l · SWIFT. It is the global messaging network; the other three are Clearcorp platforms.
> 1 N: "SWIFT ✓ (global messages, not Clearcorp)" [F22]

N098m · Question four, a scenario. A startup launches a retail payment app without R-B-I's authorisation, saying clearing corporations are outside the Act. Is it right?
> 1 N: "Payment app, no RBI authorisation: valid?" · H: 6 s

N098n · No. Section four needs R-B-I's authorisation for any payment system. Section thirty-four leaves out only stock exchanges and the clearing corporations set up under them.
> 1 C: card "PSS Act s.4: authorisation needed ✓ · s.34: only stock exchanges + their clearing corporations outside"

N098o · Question five: a bank holds equities, corporate bonds, Commercial Paper and G-secs. Which one is not in a demat account with N-S-D-L or C-D-S-L?
> 1 N: "Not in NSDL / CDSL demat: equities · corporate bonds · CP · G-secs?" · H: 5 s

N098p · The G-secs. A bank holds them in R-B-I's S-G-L; the other three sit in demat under S-E-B-I.
> 1 N: "G-secs → RBI's SGL ✓ · rest → demat (SEBI)"

N098q · Question six, no options, type the answer. A client sends thirty-six lakh fifty thousand rupees by R-T-G-S to a closed account, and the return is four days late. Repo Rate is six per cent. What compensation is due?
> 1 N: "₹36,50,000 · RTGS · 4 days late · repo 6% · type ₹?" · H: 12 s [F6]

N098r · Three thousand two hundred rupees exactly. Repo plus two is eight per cent; thirty-six lakh fifty thousand, times eight per cent, times four, divided by three hundred sixty-five.
> 1 N: "36,50,000 × 8% × 4 ÷ 365 = ₹3,200 ✓" [F6]

N099 · Today's payments ran on four things. Say all four aloud before I give them: the rupee pipes, the G-sec screen, the central guarantor, and the law.
> 1 S: four blank slots glow one by one · H: 5 s

N100 · R-T-G-S and N-E-F-T, N-D-S-O-M, C-C-I-L, and the P-S-S Act with P-R-B. You can now put every payment and bond trade on its right pipe.
> 1 M: full branch revealed "RTGS/NEFT · NDS-OM · CCIL · PSS Act (PRB)" · 2 C: card "You can now: compare RTGS/NEFT, explain INFINET/SFMS, trace NDS-OM→CCIL DvP-III, apply PSS Act &amp; PRB (C4.3)"

N101 · Homework: sketch that four-node map without looking, and write the launch years of N-D-S, R-T-G-S, N-D-S-O-M, and N-E-F-T.
> 1 C: homework card "Draw 4-node map + years: NDS (2002), RTGS (2004), NDS-OM (Aug 2005), NEFT (Nov 2005)"

N102 · Next class, we stay on Meera's bond desk and ask: when R-B-I raises rates, why do bond prices drop immediately?
> 1 S: preview card "Next class: Bonds — why price and yield move like a see-saw"

N103 · [warmly] Every rupee and every bond now has its pipe. Pour yourself some tea, and I'll catch you in the next class.
> 1 S: notebook closes gently
