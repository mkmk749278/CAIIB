# C04b · "How money and bonds actually move" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C1.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c3** (2026-12-06): review c1 fixes applied (warm-up answers C04 homework at 90 %; T+1 answered; RTGS compensation at repo 6.00 %; PRB nominees; book date trap; new goodbye). Re-review c2 ADOPT (0 H · 0 M · 6 L), Lows fixed: **c3 LOCKED** (2026-12-06).
- **pq7 (2026-12-14) LOCKED: past-question pass, batch 7** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq7.md` 0 H / 6 M / 14 L fixed).
* Plan: course/bfm/C/plans_C.md §C04b (v4 split from C04: C4.3 Payment and settlement systems; v3 additions (1)–(4)). Course order v4: C04 → C04b → C05.
* Syllabus: C4.3 (Payment and settlement systems: RTGS vs NEFT, INFINET/SFMS/SWIFT, NDS/NDS-OM, CCIL, FX-CLEAR, TREPS, DvP, STP, depositories, PSS Act 2007 and Payments Regulatory Board).
* Facts: `research/bfm/facts/C4.3_C04b.md`, rows cited as [F1]–[F36]. Sums: C04b_numericals. Practice: C04b_practice.
* Rule version (opening card): "Payment and Settlement Systems Act, 2007 · Payments Regulatory Board Regulations, 2025 (PRB w.e.f. 9 May 2025) · RBI RTGS FAQs (14 Oct 2026) & NEFT FAQs (20 Nov 2026) · RBI LEI Circular (5 Jan 2021) · Master Direction – Access Criteria for NDS-OM Directions, 2025 (updated 27 Apr 2026) · Master Direction – Repo Directions, 2025 · Depositories Act, 1996 · Secondary Market Transactions in Government Securities Directions, 2026 (21 Dec 2026): outright G-sec T+1 · MPC resolution 4 Dec 2026 (repo 6.00 %) · as at 31 December 2026".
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

N001 · Four fifty-five in the afternoon. Dealer Meera buys three hundred crore rupees of government bonds. Two questions come up at once: which payment pipe settles her bond trade, and on which day does the cash move?
> 0 C: rule-version card "PSS Act 2007 · PRB w.e.f. 9 May 2025 · RTGS/NEFT FAQs Oct–Nov 2026 · NDS-OM MD 2025 (27 Apr 2026) · as at 31 Dec 2026" · 1 S: notebook page; title "Payment and Settlement Systems" · H: 4 s

N002 · Officers split immediately: some say RTGS handles every large transfer, while others say CCIL settles bonds on a net basis. Keep your choice until the end of class.
> 1 S: calculator icon in corner · 2 S: recall card "Homework: NDTL ₹50,000 cr → CRR? 90% floor? SLR?"

N003 · First, last class's practice sum on fifty thousand crore rupees of NDTL: what were CRR at three percent, the ninety percent daily floor, and SLR at eighteen percent?
> 1 S: three blank boxes "CRR ___ · 90% floor ___ · SLR ___" · H: 5 s

N004 · CRR is one thousand five hundred crore rupees, the ninety percent daily floor is one thousand three hundred fifty crore, and SLR is nine thousand crore rupees.
> 1 N: "50000 × 3 % = 1500 · 1500 × 90 % = 1350 ✓"

N004a · If you used ninety-nine percent for the floor, remember that temporary rule ended on thirtieth November twenty twenty-six.
> 1 N: "50000 × 18 % = 9000 ✓" · 2 C: trap card "99 % only 16 Oct–30 Nov 2026 ✗ · 90 % from 1 Dec 2026 ✓" · 3 S: second recall card "Earlier in Module A: international bank messaging network?"

N005 · One quick question from international banking: which global network carries cross-border bank payment messages without moving money itself?
> 1 S: globe icon between two banks · H: 4 s

N006 · SWIFT. Keep that distinction in mind, because we meet its Indian domestic twin tonight.
> 1 N: "SWIFT = messages only ✓" · 2 S: treasury desk in Chennai; clock reads 4:55 p.m.; card "South Bank Treasury · illustrative"

## Chapter 1 · RTGS and NEFT: two pipes for rupees

N011 · Start with the two rupee pipes: RTGS and NEFT. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India.
> 1 S: chapter title "1 · RTGS and NEFT" · 2 S: RBI building feeding two pipes: "RTGS" (top) and "NEFT" (bottom) [F1, F9]

N012 · RTGS stands for Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting.
> 1 N: "RTGS = Real Time Gross Settlement (one by one, no netting)" [F1] · 2 B: underline "without any netting"

N013 · Because settlement happens directly in RBI's own books, every RTGS payment is final and irrevocable the moment it posts.
> 1 C: card "RTGS finality: in RBI books → final &amp; irrevocable · intra-day liquidity from RBI keeps it flowing" [F2, F7]

N014 · Note the limits: RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI.
> 1 N: "RTGS min: ₹2,00,000 · max: no RBI ceiling" [F4] · 2 B: box "₹2,00,000"

N014a · It settles both interbank and customer payments in real time, with zero netting at any point in the day.
> 1 N: "RTGS: interbank + customer · each one, real time · zero netting" [F3]

N014b · July twenty twenty-four asked this as a three-statement question, planting a false line that RTGS settles on a day-end net basis. We will test that exact trap in our closing round.
> 1 C: card "Jul 2024: 3 statements on RTGS · one says 'day-end net' (judge it later)" [F3]

N015 · RTGS began operations on twenty-sixth March two thousand four, and has run twenty-four by seven since fourteenth December two thousand twenty.
> 1 C: card "RTGS live: 26 Mar 2004 (4 banks) · customer transfers 29 Apr 2004 · IIBF book: 'fully activated Oct 2004' · 24x7: 14 Dec 2020 · ISO 20022" [F3, F35]

N015a · Watch one date trap: RBI's live launch date is twenty-sixth March two thousand four, with customer transfers from twenty-ninth April, while the IIBF book says fully activated in October two thousand four. So if a question asks when RTGS was fully activated, pick October; if it asks when it began, pick March.
> 1 C: trap card "RTGS began 26 Mar 2004 · customer transfers 29 Apr 2004 · 'fully activated' (IIBF book) = Oct 2004" [F35]

N015b · Also separate who owns RTGS from who built its wires. RBI owns and operates RTGS. When July twenty twenty-four asked which institution developed RTGS, the exam answer is IDRBT, the bank technology institute in Hyderabad.
> 1 N: "RBI owns + operates RTGS · 'who developed RTGS?' (Jul 2024 recall) → IDRBT, Hyderabad" [F15]

N016 · Now NEFT, National Electronic Funds Transfer. Does NEFT settle each transfer one by one?
> 1 S: lower pipe "NEFT" glows · 2 C: trap card "'NEFT settles individually' ✗" [F9] · H: 4 s

N017 · No. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day.
> 1 C: card "NEFT = Deferred Net Settlement (DNS) · 48 half-hourly batches/day ✓" [F9, F10] · 2 S: batch boxes moving along NEFT pipe

N018 · Batches run from twelve-thirty at night to midnight on all days, twenty-four by seven. NEFT launched in November two thousand five.
> 1 N: "NEFT: 00:30 to 00:00 · launch: Nov 2005 · 24x7x365: 16 Dec 2019" [F9, F10]

N019 · What minimum and maximum amount does RBI prescribe for NEFT?
> 1 S: card "NEFT min / max?" · H: 4 s

N020 · None. RBI sets no minimum or maximum on NEFT, though a bank's Board may fix its own risk cap.
> 1 N: "NEFT: no RBI min or max (bank Board may cap)" [F11]

N021 · Watch one exception: a walk-in customer without a bank account may remit cash via NEFT up to fifty thousand rupees per transaction.
> 1 C: card "NEFT cash walk-in (no account): max ₹50,000/txn · Indo-Nepal one-way allowed" [F11, F13]

N022 · Both pipes are credit-push only, meaning only the sender pushes funds out; neither pipe can pull money from another account.
> 1 N: "Both RTGS &amp; NEFT: credit-push only · credit solely by account number" [F7, F13]

N023 · Both offer a free beneficiary name look-up before sending, and use an eleven-character IFSC: four bank letters, zero, and six branch characters.
> 1 C: card "IFSC (11 chars): 4 bank + 0 + 6 branch · free name look-up" [F7, F13]

N023a · And when should NEFT money reach the other account? Within two hours after its batch is settled.
> 1 C: "NEFT: credit within 2 hours of batch settlement" [RBI NEFT FAQ 17]

N024 · RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders.
> 1 N: "RBI fee waived: 1 Jul 2019 · online NEFT for SB: free (1 Jan 2020)" [F5, F12] · H: 2 s

N025 · For large transfers, any non-individual RTGS or NEFT of fifty crore rupees or more requires a twenty-character Legal Entity Identifier, or LEI.
> 1 C: card "LEI (20-digit): mandatory for non-individuals ≥ ₹50 crore (RTGS/NEFT, eff. 1 Apr 2021)" [F14] · 2 B: box "₹50 crore"

N026 · In India, LEI is issued by Legal Entity Identifier India Limited, LEIL, a subsidiary of CCIL. Also remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code.
> 1 N: "LEI issuer in India: LEIL · RTGS UTR = 22 chars · NEFT confirm = N10" [F7, F13, F14]

N027 · Under RTGS, the beneficiary bank must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier.
> 1 N: "RTGS: credit ≤ 30 min · return ≤ 1 hr (or EOD) · NEFT: credit/return ≤ 2 hrs" [F6, F13]

N028 · If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent.
> 1 C: card "RTGS delay compensation: Repo Rate + 2% (automatic, no request needed)" [F6]

N029 · Let us calculate one. A client sends fifty lakh rupees via RTGS; the account is closed, and return is two days late.
> 1 S: numerical card "₹50,00,000 · 2 days delay · Repo 6.00% (4 Dec 2026)" [F6, F36]

N030 · Repo Rate today is six percent after the December policy. Add two percent to get eight percent.
> 1 N: "Rate = 6.00% + 2% = 8.00% p.a." · 2 S: keys "6 + 2 = 8" [F6, F36]

N031 · Your turn. Key fifty lakh times zero point zero eight, times two, divided by three hundred sixty-five.
> 1 S: keys "5000000 × 8 % = 400000 × 2 ÷ 365 =" · H: 10 s

N032 · Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS.
> 1 N: "₹2,191.78 ✓" · 2 C: trap card "RTGS delay = Repo + 2% ✓ · Bank Rate + 3% = CRR penalty ✗" [F6]

N033 · Quick check on the rupee pipes. First: a customer wants to send one lakh fifty thousand rupees. RTGS or NEFT?
> 1 S: pause card "Ch 1 Check · Q1: ₹1,50,000 — RTGS or NEFT?" · H: 4 s

N034 · NEFT, because RTGS starts at two lakh rupees. Second: how many batches does NEFT run daily?
> 1 N: "Q1: NEFT (below ₹2 lakh) ✓" · H: 4 s

N035 · Forty-eight half-hourly batches. Third: a company sends sixty crore rupees by NEFT. Is an LEI required?
> 1 N: "Q2: 48 batches ✓" · H: 4 s

N036 · Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward. So RTGS is gross and instant from two lakh, while NEFT is batched and net across forty-eight daily windows.
> 1 N: "Q3: Yes (≥ ₹50 cr applies to NEFT too) ✓" · 2 M: map node "RTGS/NEFT" added to Reserves &amp; payments branch [F1, F9, F14]

## Chapter 2 · The bank network: INFINET, SFMS, and SWIFT

N037 · Now the communication wires underneath those pipes. First: why is an RTGS payment final and irrevocable?
> 1 S: chapter title "2 · INFINET, SFMS, and SWIFT" · 2 S: recall box "Why is RTGS final?" · H: 4 s

N038 · Because settlement happens directly in RBI's books. Now trace how payment messages safely travel from your branch to RBI.
> 1 N: "RBI books ✓" · 2 S: secure tunnel connecting Bank A, Bank B, and RBI

N039 · Over INFINET, the Indian Financial Network, a private Closed User Group MPLS network, meaning a dedicated bank-only highway isolated from the public internet.
> 1 C: card "INFINET = Indian Financial Network (Closed User Group MPLS network)" [F15] · 2 B: underline "Closed User Group"
> 1 S: highway lane labelled "INFINET · MPLS · CUG" [F15]

N041 · INFINET was built in nineteen ninety-nine by IDRBT, the Institute for Development and Research in Banking Technology in Hyderabad, and is now operated round the clock by IFTAS, Indian Financial Technology and Allied Services, a wholly owned RBI subsidiary.
> 1 N: "Built by: IDRBT (1999) · Operated by: IFTAS (wholly owned RBI subsidiary)" [F15] · then 1 C: card "IFTAS = Indian Financial Technology & Allied Services · wholly owned RBI subsidiary · runs INFINET & SFMS 24x7" [F15, F16]

N041a · IDRBT built the wires, IFTAS runs them today, and RBI owns and operates RTGS itself.
> 1 C: card "IDRBT built · IFTAS runs · RBI owns + operates RTGS" [F15, F16]

N043 · If INFINET is the private road, the locked envelopes travelling on it are SFMS, the Structured Financial Messaging System.
> 1 S: sealed envelope labelled "SFMS" driving along the INFINET road [F16]

N044 · Also created by IDRBT and operated by IFTAS, SFMS carries RTGS, NEFT, and government payment messages inside India.
> 1 N: "SFMS = domestic secure messaging for RTGS, NEFT, Govt payments" [F16]

N045 · The split is simple: SFMS is India's domestic messaging standard, while SWIFT carries cross-border messages worldwide.
> 1 C: card "SFMS (over INFINET) = domestic India · SWIFT = cross-border global" [F17]

N046 · Neither SFMS nor SWIFT settles money. They carry authenticated instructions; bank and RBI accounts settle later.
> 1 N: "Limit: messaging ≠ settlement (funds settle in RBI / Nostro books)" [F17]

N047 · Quick check on the wires. Which organisation operates INFINET and SFMS twenty-four by seven today?
> 1 S: pause card "Ch 2 Check · Q1: Who operates INFINET & SFMS today?" · H: 4 s

N048 · IFTAS, the wholly owned RBI subsidiary, while IDRBT built them earlier. And does SFMS settle funds between banks?
> 1 N: "Q1: IFTAS ✓" · H: 4 s

N049 · No, messaging only; settlement occurs in RBI's books. Think of a letter: INFINET is the road, SFMS is the envelope, and IFTAS runs both.
> 1 N: "Q2: No — messaging only ✓" · 2 S: Ch 2 dims to corner card [F15, F16, F17]

## Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories

N050 · Now back to Meera's three-hundred-crore bond trade. Quick bridge: what is the domestic Indian twin of SWIFT?
> 1 S: chapter title "3 · NDS-OM, CCIL, DvP, STP &amp; Depositories" · 2 S: recall box "Domestic twin of SWIFT?" · H: 4 s

N051 · SFMS. Now follow Meera's bond trade from screen to settlement. First, she buys the bond on NDS-OM, the Negotiated Dealing System Order Matching platform.
> 1 N: "SFMS ✓" · 2 S: trading screen "NDS-OM" connected by arrow to central hub "CCIL"

N052 · Clear a famous date trap first: RBI launched NDS on fifteenth February two thousand two, and launched NDS-OM on first August two thousand five.
> 1 C: trap card "Wrong years in classes: 'NDS 2022 / NDS-OM 2025' ✗" [F18, F19]

N054 · Owned by RBI and managed by Clearcorp, a wholly owned subsidiary of CCIL, NDS-OM is screen-based, anonymous, and purely order-driven for secondary G-sec trading.
> 1 N: "NDS-OM: RBI-owned, Clearcorp-managed · anonymous · order-driven" [F19]

N054a · June twenty twenty-three asked this as a one-liner: Clearcorp operates the NDS platform on behalf of RBI.
> 1 C: card "Jun 2023: 'who operates NDS for RBI?' → Clearcorp" [F22]

N055 · Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price.
> 1 N: "Matching: strict price-time priority · counterparty hidden" [F19]

N056 · Under RBI's current Directions, three access routes open NDS-OM today.
> 1 C: card "NDS-OM Access (2025 MD, upd. 27 Apr 2026): 1 Direct · 2 Indirect · 3 Stock Broker Connect" [F20]

N057 · Direct Access covers banks, primary dealers, NBFCs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or SGL, account with RBI for government bonds, plus CCIL membership.
> 1 N: "Direct: SGL with RBI + RBI/DSB current a/c + CCIL membership (apply on PRAVAAH)" [F20]

N058 · Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach NDS-OM through a SEBI-registered broker.
> 1 N: "Indirect: via direct member · Stock Broker Connect: retail demat via SEBI broker" [F20]

N059 · The moment Meera's order matches, Straight Through Processing, or STP, sends her trade straight to CCIL with zero manual re-keying.
> 1 S: glowing arrow "STP (zero manual re-keying)" from NDS-OM to CCIL [F19, F25] · 2 M: map node "NDS-OM"

N060 · Is CCIL a market regulator like RBI or SEBI?
> 1 C: trap card "'CCIL is a regulator' ✗" [F21] · H: 4 s

N061 · No. CCIL is an authorised payment system and Central Counterparty, regulated by RBI under the Payment and Settlement Systems Act, or PSS Act.
> 1 C: card "CCIL (operations from 15 Feb 2002) = Central Counterparty (CCP), NOT a regulator ✓" [F21]

N062 · Through novation, CCIL steps into the middle: it becomes buyer to every seller and seller to every buyer.
> 1 S: CCIL hub splits one trade into two guaranteed legs: Seller → CCIL → Buyer [F21]

N063 · It guarantees settlement through a Settlement Guarantee Fund, upfront initial margins, daily mark-to-market margins that collect price swings each evening, and committed bank credit lines.
> 1 N: "CCIL guarantee: novation + Settlement Guarantee Fund (SGF) + margins" [F21]

N064 · Clearcorp runs six platforms, in two groups. For bonds and money markets: NDS-OM for G-secs, NDS Call for call and notice money, TREPS for triparty repo, and CROMS for market repo. For forex and derivatives: FX-Clear for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS.
> 1 C: card "Clearcorp platforms: NDS-OM (G-sec) · TREPS (triparty repo) · CROMS (repo) · FX-CLEAR (USD-INR) · ASTROID (OIS)" [F22] · 2 M: map node "CCIL"

N064a · FX-Clear has come up more than once: CCIL launched it, and Clearcorp operates it today.
> 1 N: "FX-CLEAR: launched by CCIL · run by Clearcorp today · not RBI, not SEBI" [F22]

N065 · CCIL prevents Meera from paying cash without receiving her bonds through Delivery versus Payment, or DvP, where cash and securities move simultaneously.
> 1 N: "DvP = simultaneous transfer of funds and securities (eliminates principal risk)" [F23]

N066 · Three models exist: DvP One is gross securities and gross funds; DvP Two is gross securities and net funds; DvP Three is net securities and net funds.
> 1 C: card "DvP I: gross/gross · DvP II: gross sec / net funds · DvP III: net/net (since 2 Apr 2004)" [F23]

N067 · Since second April two thousand four, CCIL settles G-secs on DvP Three, netting both bonds and cash across the day.
> 1 N: "DvP III extended to Gilt Account Holders: 6 Jul 2011" [F23]

N067a · Outright G-sec trades settle on T plus one, so Meera's four fifty-five deal settles on the next working day.
> 1 C: card "Outright G-sec: T+1 (since 24 May 2005; Directions 2026, para 16) · FPI may be T+2" · G: glow "T+1" [F34]

N068 · Let us test DvP Three on Meera's desk. Bonds quote per hundred rupees of face value. She buys three hundred crore rupees at par, one hundred, and sells one hundred eighty crore at one hundred one.
> 1 S: worked box "Buy ₹300 cr @ ₹100 · Sell ₹180 cr @ ₹101 (same G-sec, illustrative)" [F23]

N069 · Net the bonds first: three hundred minus one hundred eighty leaves one hundred twenty crore rupees of bonds received.
> 1 S: keys "300 − 180 = 120" · 2 N: "Net bonds received: ₹120.00 cr" [F23]

N070 · Next, calculate sell inflow: one hundred eighty times one hundred one, divided by one hundred, equals one hundred eighty-one point eight zero crore rupees.
> 1 S: keys "180 × 101 ÷ 100 = 181.8" · 2 N: "Outflow ₹300 cr − Inflow ₹181.80 cr" [F23]

N071 · Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore rupees net, not three hundred crore gross.
> 1 S: keys "300 − 181.8 = 118.2" · 2 B: box "Net cash paid: ₹118.20 cr" [F23] · H: 2 s

N072 · G-secs settle in one time zone, so DvP Three works well. Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a counterparty that fails at midday takes the whole principal with it. That is the Herstatt risk you know.
> 1 C: card "FX time-zone gap → principal/settlement risk (no automatic DvP across currencies)" [F24]

N073 · Once trades settle, each type of security sits in its own electronic vault.
> 1 S: two vaults: "RBI SGL/CSGL (G-secs)" vs "NSDL (1996) &amp; CDSL (1999) (Corporate/Equity)" [F26]

N074 · Banks hold G-secs in RBI's SGL account. Equities, corporate bonds, Commercial Paper, and Certificates of Deposit sit in NSDL or CDSL demat accounts under SEBI.
> 1 N: "NSDL (1996) &amp; CDSL (1999): SEBI-regulated under Depositories Act 1996 · access via DPs" [F26]

N075 · Quick check on CCIL. First: on NDS-OM, how are competing orders matched?
> 1 S: pause card "Ch 3 Check · Q1: NDS-OM order matching rule?" · H: 4 s

N076 · Strict price-time priority. Second: under DvP Three, are securities settled gross or net?
> 1 N: "Q1: Price-time priority ✓" · H: 4 s

N077 · Net, because both legs are netted. Third: which Clearcorp platform handles interbank dollar-rupee spot and swaps?
> 1 N: "Q2: Net (both legs) ✓" · 2 N: "CCIL also settles interbank USD-INR net as CCP" · H: 4 s

N078 · FX-Clear. Follow one bond trade through: NDS-OM matches it anonymously, STP sends it straight on, and CCIL guarantees net DvP Three settlement on T plus one.
> 1 N: "Q3: FX-CLEAR ✓" · 2 S: Ch 3 dims to corner card [F19, F21, F22, F23, F25]

## Chapter 4 · The law and the new overseer: PSS Act and PRB

N079 · Last piece: the law behind every pipe. Quick check: is CCIL a regulator or a regulated entity?
> 1 S: chapter title "4 · PSS Act 2007 and Payments Regulatory Board" · 2 S: recall box "CCIL: regulator or regulated?" · H: 4 s

N080 · Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven.
> 1 N: "Regulated ✓" · 2 C: card "PSS Act, 2007: assent 20 Dec 2007 · effective 12 Aug 2008" [F27]

N081 · Assented in December two thousand seven, it took effect on twelfth August two thousand eight. Note six key sections, in two short sets.
> 1 S: four-rung law ladder "s. 3 · s. 4 · s. 23 · s. 25" [F27, F28, F30, F31]

N082 · Section three makes RBI the designated regulator. Section four forbids operating any payment system without RBI authorisation.
> 1 N: "s. 3: RBI designated authority · s. 4: mandatory RBI authorisation (domestic &amp; foreign)" [F27, F28]

N083 · Watch Section thirty-four: stock exchanges and clearing corporations set up under stock exchanges sit outside this Act.
> 1 C: card "s. 34 carve-out: stock exchanges &amp; their clearing corporations excluded" [F28]

N084 · Second set, covering appeals and settlement protection. If RBI refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under Section nine.
> 1 N: "s. 7: 6-month disposal target · s. 8: revocation · s. 9: appeal to Central Govt in 30 days" [F29]

N085 · Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent.
> 1 C: card "s. 23: gross &amp; net settlement final and irrevocable · protected against insolvency" [F30] · 2 B: underline "protected even if a participating bank goes insolvent"

N086 · Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque.
> 1 N: "s. 25: EFT dishonour = criminal offence · ss. 17–18: RBI directions · s. 24: dispute adjudication" [F30, F31]

N087 · Now the biggest twenty twenty-five update. Older books still name BPSS, the Board for Regulation and Supervision of Payment and Settlement Systems, as the oversight board.
> 1 C: trap card "OLD: BPSS (Committee of RBI Central Board) ✗" [F32]

N088 · On ninth May two thousand twenty-five, the Payments Regulatory Board, or PRB, replaced BPSS under amended Section three.
> 1 C: card "NEW (w.e.f. 9 May 2025): Payments Regulatory Board (PRB) · Regs eff. 20 May 2025 · members notified 30 Sep 2025 ✓" [F32] · 2 B: box "9 May 2025"

N090 · Of its six members, three are from RBI: the Governor as Chairperson, plus the Deputy Governor and Executive Director in charge of payments.
> 1 N: "RBI (3): Governor (Chair), DG (PSS), ED (PSS) · Permanent invitee: RBI Principal Legal Adviser" [F33] · then 1 S: six seats around a table: 3 blue (RBI) + 3 green (Central Govt) [F33]

N091 · The Central Government nominates three members: the Financial Services Secretary, the Electronics and IT Secretary, and one external expert.
> 1 N: "Govt (3): DFS Secy, MeitY Secy, 3rd nominee (notified 30 Sep 2025)" [F33] · 2 M: map node "PSS Act"

N091a · RBI's Principal Legal Adviser attends as a permanent invitee.
> 1 N: "Permanent invitee: RBI Principal Legal Adviser" [F33]

N092 · Quick check on the law. Which board oversees India's payment systems today, and since what date?
> 1 S: pause card "Ch 4 Check · Q1: Current oversight board &amp; effective date?" · H: 4 s

N093 · The Payments Regulatory Board, from ninth May two thousand twenty-five. And how many days does an operator have to appeal a refusal under Section nine?
> 1 N: "Q1: PRB, w.e.f. 9 May 2025 ✓" · H: 4 s

N094 · Thirty days. And the two facts of law asked most: the PSS Act protects net finality under Section twenty-three, and the six-member PRB leads oversight.
> 1 N: "Q2: 30 days (s. 9) ✓" · 2 S: Ch 4 dims [F29, F30, F32, F33]

## Close

N095 · Now settle Meera's opening desk in one mixed check. First: how does her three hundred crore G-sec trade settle?
> 1 S: mixed check card "1. ₹300 cr G-sec on NDS-OM · 2. ₹40,000 cash walk-in · 3. ₹60 cr corporate RTGS" · H: 4 s

N096 · Via STP to CCIL, net on DvP Three, on T plus one, final under Section twenty-three. So the net view was right.
> 1 N: "1. NDS-OM → STP → CCIL · DvP-III · T+1 · s. 23 ✓" · H: 3 s

N096a · Second: a walk-in customer arrives with forty thousand rupees in cash. Which pipe handles it?
> 1 S: question card "Walk-in · ₹40,000 cash → which pipe?" · H: 4 s

N097 · NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate RTGS transfer needs what extra code?
> 1 N: "2. NEFT cash (≤ ₹50,000) ✓" · H: 4 s

N098 · A twenty-character LEI, mandatory from fifty crore rupees upward.
> 1 N: "3. 20-digit LEI ✓" · 2 S: blank mind-map branch with 4 empty boxes

N098a · One more trade, and you compute every number yourself. On Monday, South Bank's treasury does two outright trades in the same G-sec on NDS-OM.
> 1 S: case board "South Bank treasury · Monday · two NDS-OM trades, same G-sec" [F19, F23]

N098b · Meera buys two hundred forty crore rupees face value at ninety-eight rupees fifty paise per hundred, and later sells one hundred fifty crore face value at ninety-nine rupees twenty paise.
> 1 N: "Buy ₹240 cr FV @ 98.50 · Sell ₹150 cr FV @ 99.20" [F23]

N098c · Step one: what net face value of bonds does South Bank receive under DvP Three, and on which day?
> 1 N: "Net bonds? Settles when?" [F23, F34] · H: 6 s

N098d · Ninety crore rupees face value, two hundred forty minus one hundred fifty, settling on Tuesday, T plus one.
> 1 N: "240 − 150 = ₹90 cr FV received · T+1 = Tuesday ✓" [F23, F34]

N098e · Step two, pause if you need a calculator: compute the buy outflow, two hundred forty times ninety-eight point five zero over one hundred; the sell inflow, one hundred fifty times ninety-nine point two zero over one hundred; and the net cash South Bank pays on Tuesday.
> 1 N: "Keys: 240 × 98.5 ÷ 100 = · 150 × 99.2 ÷ 100 = · subtract" [F23] · H: 15 s

N098f · Eighty-seven crore sixty lakh rupees. The buy costs two hundred thirty-six crore forty lakh, the sale brings one hundred forty-eight crore eighty lakh, and only the net difference moves.
> 1 N: "236.40 − 148.80 = ₹87.60 cr paid ✓" [F23]

N098g · Now six exam-style questions. Question one, three statements on RTGS. One: it settles on a day-end net basis. Two: it settles interbank and customer transfers instantly. Three: its minimum is two lakh rupees with no upper ceiling. Which are correct?
> 1 S: board "Past-exam round" · 2 N: "1 day-end net · 2 instant, interbank + customer · 3 min ₹2 lakh, no cap" [F3] · H: 6 s

N098h · Two and three only. Day-end net is NEFT's batching, never RTGS.
> 1 N: "2 and 3 only ✓ · 1 ✗ (NEFT style)" [F3]

N098i · Question two: which institution in Hyderabad built INFINET and SFMS, and is the expected answer when papers ask who developed RTGS?
> 1 N: "Built INFINET + SFMS? 'Developed RTGS' in recalls?" [F15, F16] · H: 4 s

N098j · IDRBT, not IFTAS which runs the wires today, and not RBI which owns and operates RTGS.
> 1 N: "IDRBT ✓ · IFTAS runs · RBI owns + operates" [F15]

N098k · Question three: Clearcorp operates all of these except one. FX-Clear, TREPS, ASTROID, or SWIFT?
> 1 N: "Clearcorp operates all EXCEPT: FX-CLEAR · TREPS · ASTROID · SWIFT" [F22] · H: 4 s

N098l · SWIFT, the global messaging network; the other three are Clearcorp platforms.
> 1 N: "SWIFT ✓ (global messages, not Clearcorp)" [F22]

N098m · Question four: a startup launches a retail payment app without RBI authorisation, claiming clearing corporations are outside the Act. Is it right?
> 1 N: "Payment app, no RBI authorisation: valid?" · H: 5 s

N098n · No. Section four requires RBI authorisation for any payment system, and Section thirty-four carves out only stock exchanges and clearing corporations set up under them.
> 1 C: card "PSS Act s.4: authorisation needed ✓ · s.34: only stock exchanges + their clearing corporations outside"

N098o · Question five: a bank holds equities, corporate bonds, Commercial Paper, and G-secs. Which one is not held in a demat account with NSDL or CDSL?
> 1 N: "Not in NSDL / CDSL demat: equities · corporate bonds · CP · G-secs?" · H: 4 s

N098p · The G-secs, which banks hold in RBI's SGL account; the other three sit in demat under SEBI.
> 1 N: "G-secs → RBI's SGL ✓ · rest → demat (SEBI)"

N098q · Question six, no options: a client sends thirty-six lakh fifty thousand rupees by RTGS to a closed account, and return is four days late. Repo Rate is six percent. What compensation is due?
> 1 N: "₹36,50,000 · RTGS · 4 days late · repo 6% · type ₹?" [F6] · H: 14 s

N098r · Three thousand two hundred rupees exactly. Repo plus two is eight percent: thirty-six lakh fifty thousand times zero point zero eight, times four, divided by three hundred sixty-five.
> 1 N: "36,50,000 × 8% × 4 ÷ 365 = ₹3,200 ✓" [F6]

N099 · Trace the whole chain once: RTGS and NEFT carry rupees, INFINET and SFMS carry the messages, NDS-OM and CCIL settle bonds net on DvP Three, and the PSS Act stands behind it all with the six-member PRB.
> 1 M: the closing map fills on the voice: "RTGS · NEFT", "INFINET · SFMS", "NDS-OM · CCIL · DvP-III · T+1", "PSS Act s. 23 · PRB 6"; the whole map glows once · H: 2 s

N101 · One quick review before next time: jot down the launch years of NDS, RTGS, NDS-OM, and NEFT without peeking.
> 1 C: homework card "Draw 4-node map + years: NDS (2002), RTGS (2004), NDS-OM (Aug 2005), NEFT (Nov 2005)"

N102 · Next class, we stay on Meera's bond desk to see why bond prices drop the moment RBI raises interest rates.
> 1 S: preview card "Next class: Bonds — why price and yield move like a see-saw"

N103 · Next time you send an RTGS at the counter, you'll know every step behind it. Keep those four launch years ready for the next class.
> 1 S: notebook closes gently
