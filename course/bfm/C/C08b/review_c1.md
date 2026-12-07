# C08b c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07): `script_class.md` c1 (103 spoken lines, **1,886 spoken words** without the [warmly] tags;
  **≈ 2,040 when read aloud** with every letter string spelled (F-R-A = 3, I-R-S = 3, M-I-F-O-R = 5 …);
  **no digits** in any N-line; **two 4-decimal figures spoken** (N028 "one point zero one eight two", N079 "six point
  six seven zero nine"); **8 lines over 25 words read aloud** (N034 = 32, N056 = 31, N091 = 29, N038a = 28, N042 = 28,
  N035 = 27, N064 = 26, N093 = 26); **no lesson code spoken**), `numericals.md` (3 sums + homework), `practice.md`
  (12 items), `map_nodes.md`, `review_pending.md`, `voice_class.md` / `voice_page_class.html` (built from this unreviewed
  draft), fact sheet `research/bfm/facts/C6.3-C7.2_C08b.md`, plan §C08b (`plans_C.md` line 445) and §C09b (line 511),
  `depth/C.md` C2.1, C5.4, C6.3, C6.4, C7.2, C1.3 (arbitrage) and §3 (outdated class statements), `book_check_B-C-D.md`
  (Module C, C-S3 LIBOR), `iibf_book.md` + book Unit 24 §24.4–24.5, Let Us Sum Up, Keywords and MCQs (via
  `book_unit.py C6`), `regulatory_updates.md` rows 80, 117, 120, 124, `importance_map.md` (C-DERIV 4/7),
  `fullpaper_tagged.csv` (FP1 Q96, Q97), `greetings.md` (all modules), C08 c3 (locked) N001–N009 and N090–N100 and
  `review_c2.md` "Note for C08b's review", C09 c1 (draft) header and N001–N006, C02b c3 (locked) N014, N087–N100, A06
  c4 (locked) N027–N034, D06b (draft) N022–N030 and N097, PLAYBOOK §5b, `lesson_spec.md`, `teaching_method.md` §7.
- **Verdict: ADOPT WITH FIXES.** The skeleton is the plan's (four chapters, crossing arrows, the decision grid, all
  seven v3 additions: swap-funding case, decision table + bond-book hedge, three currency-swap types, basis / OIS,
  FBIL, five swap types, derivatives in ALM), every sum is right to the paisa except one keyed product, and the rules
  hold in the primary texts: FRA and IRS definitions (Rupee IRD Directions 2025 para 2.1(ix), (xv)); market-makers
  "need not have an underlying risk" (2.1(xxi)); the eight market-maker classes (5.1); non-retail = ₹500 cr net worth
  or ₹1,000 cr turnover (5.2(ii)); retail users hedge only, other non-retail residents "without any restriction in
  terms of purpose", MMIFOR products only by SCBs / AD SPDs and "only for the purpose of hedging" (5.4); Overnight
  MIBOR from the first three hours of NDS-CALL, published by 12:45 PM from 4 Aug 2025 (FBIL PR 7/2025-26); SORR since
  7 Jul 2025 and SORR-OIS conventions of 18 Dec 2025 (FIMMDA FIMCIR/2025-26/39); FBA net worth ₹5 cr for significant
  benchmarks (FBA Directions 2023); currency swaps to convert an INR liability for residents other than individuals,
  natural hedge for retail (RMIBD 2.3(vi)); the bank's own ALM hedge under a Top-Management policy, value and maturity
  ≤ underlying (RMIBD Part A §III para 1); no swap of Innovative Tier I / Tier II rupee bonds into floating FCY (§III
  3(b)(2)); RSA, RSL and rate-sensitive OBS in the same buckets (ALM Directions 2025 paras 254, 258, 263(2)). **No
  High.** What fails:
  - **the joins**: C08's homework (₹3,000 debit) is not answered; the greeting repeats "welcome back to the trading
    desk" (C01b, C09b) and the goodbye repeats the "rest well … next class" frame (C09 and a dozen rows); the two-back
    recall is C08's own see-saw; N009 reuses C08's "eight questions" signal;
  - **the story** leaves South Bank (Raghav, Southern Commercial Bank, Hyderabad);
  - the **rule-version card** cites RMIBD "updated 1 Oct 2026" (the page says 3 Dec 2026), and the story ignores the
    4 Dec 2026 MPC (repo 6.00 %);
  - **book / exam points missing**: the swap buyer = fixed payer convention, IRS / FRA since 1999, and the book's stale
    benchmark claims (NSE-polled MIBOR at 9:50; MIFOR interbank-only, LIBOR-based) not trapped;
  - **numbers**: two 4-decimal figures spoken; the FX-swap product keyed on a basic calculator gives ₹8,63,98,143.80,
    not .84; "surplus dollars" then "repays the lender" contradict;
  - the **fact sheet** has its columns shifted by one row and cites an "RMID Annex XXII" that does not exist;
  - it runs **about 16.3 min read aloud**.

  **0 H · 8 M · 5 L.** Short re-review c2.
- **Length:** written 1,886 ÷ 140 wpm = 13.47 min; read aloud ≈ 2,040 ÷ 140 = 14.57 min; **+ 105 s holds** (26 holds:
  20 × 3 s, 4 s, 2 × 5 s, 2 × 8 s, 15 s; the header's "~2.3 min" and 150 wpm are both wrong) = **15.2 min written /
  ≈ 16.3 min read aloud**, over 12–15. With every fix below applied (I applied them to a scratch copy and counted):
  **97 lines, 1,742 written / 1,852 read-aloud words + 98 s holds (24 holds) ≈ 14.1 min written / ≈ 14.9 min read
  aloud**; 0 lines over 25 read aloud; 0 digits; 0 spoken 4-decimal figures; 0 lesson codes.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| RBI MD – Rupee Interest Rate Derivatives Directions, 2025 (RBI/FMRD/2025-26/380, 8 Dec 2025; **"Updated as on September 22, 2026"**; in force **1 Mar 2026**, para 1.3), https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13214&Mode=0 | 2.1(ix) FRA "a cash-settled OTC derivative contract", fixed FRA rate vs floating on a notional; 2.1(xv) IRS "exchange of a stream of agreed interest payments" on a notional; 2.1(xviii) hedging at balance-sheet, portfolio or item level; **2.1(xxi) "Market-makers need not have an underlying risk"**; OIS **not defined** (it is an IRS; conventions by FIMMDA, 5.6); 4.2 / 5.6(i) every floating rate "a benchmark published by an FBA"; **5.1** Scheduled Banks, SPDs, NBFC-UL, EXIM, NABARD, NHB, SIDBI, NaBFID; **5.2(ii)** ₹500 cr net worth or ₹1,000 cr turnover; 5.3 retail products FRAs, IRS, options / caps / floors (buy only), collars; non-retail adds swaptions, not leveraged or derivative-on-derivative; **5.4** retail residents "only for the purpose of hedging", other resident non-retail "without any restriction in terms of purpose", non-resident individuals hedge only; **MMIFOR**: offered only by SCBs and SPDs authorised under FEMA s. 10(1), "only for the purpose of hedging"; 5.6 settled "bilaterally or through any clearing arrangement approved by the Reserve Bank"; **5.7(a)(i)** report to CCIL TR "within 30 minutes". **match** N011, N014, N016, N035–N038a, N043, N087–N089, practice Q1, Q4–Q6 |
| RBI MD – Risk Management and Inter-Bank Dealings, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10485 | **"Updated as on December 03, 2026"** (draft card: 1 Oct 2026, M3). Definitions are in **para 1(i)**: (6) currency swap (interest and/or principal in two currencies at a pre-agreed rate), (18) foreign exchange swap "(principal amount only)" near + reverse far exchange, (19) FRA, (26) IRS (both *foreign-currency* interest-rate products). **No "Annex XXII", and no principal-only / coupon-only wording anywhere** (M7). 2.3(vi) currency swaps to "resident users, other than individuals … converting their INR liability into a foreign currency liability", retail "subject to the existence of a natural hedge"; Part A §III para 1 AD's own ALM hedge with IRS, caps / collars, currency swaps, FRAs: "policy … approved by the Top Management", "value and maturity of the hedge should not exceed those of the underlying"; §III 3(b)(2) no FCY-INR swap converting "fixed rate rupee liabilities in respect of Innovative Tier I/Tier II bonds" into floating FCY; Part C 3(a)(i) ADs swap FC against rupees with ADs in India. **match** N057, N063, N069, N070, N072 |
| RBI (Commercial Banks – ALM) Directions, 2025, RBI/DOR/2025-26/163, 28 Nov 2025, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13147 | para 251 earnings (NII) via TGA, economic value via DGA; 255 TGA = NII sensitivity, usually one year; 256 DGA = MVE; **254** RSL, RSA "and off-balance sheet positions" in buckets by residual maturity or next repricing, whichever earlier; 257 OBS notional as proxy; 258 MDG includes "rate sensitive OBS"; **263(2)** OBS notional "as RSA if positive and as RSL if negative"; **para 41 explanations**: "Swap funds (buy/ sell) up to one year" = volatile liabilities, "(sell / buy)" = temporary assets (fact sheet F37 cites "Ch III Table 1": wrong). The text names no swaps / FRAs, and I found **no 20 %-of-MVE outlier rule** in the part read (F28 unverified; not voiced). **match** N046, N055 card |
| FBIL Press Release 7/2025-26, 18 Jul 2025, https://www.fbil.org.in/uploads/FBIL_Press_Release_7_of_2025_26_July_18_2025_50dddf7284.pdf | from **4 Aug 2025** Overnight MIBOR published "by 12.45 PM instead of the present 10.45 AM", computed from NDS-CALL trades "for the first three hours of trading, i.e. from 9 AM to 12 Noon, instead of first one hour (9 – 10 AM)"; "around 70 to 80% of the daily traded volume" in the first 3 hours. **match** N033 and card, practice Q7 |
| FIMMDA FIMCIR/2025-26/39, 18 Dec 2025, https://www.fimmda.org/UploadPopupPageFiles/FIMCIR_2025_26_39.pdf | FBIL "has begun publication of Secured Overnight Rupee Rate (SORR) … since July 7, 2025", from the first three hours of Basket Repo and TREP trades; SORR-OIS = fixed / floating, SORR "observed daily and compounded … on the lines of the existing MIBOR-OIS"; T+1 start; between banks and with clients; minimum ₹5 cr interbank. **match** N031, N034 card (a recall of C02b N093) |
| RBI (Financial Benchmark Administrators) Directions, 2023 (28 Dec 2023), id=12581 | page redirected; search text of the RBI page: significant-benchmark FBA "minimum net-worth of ₹5 crore at all times", non-significant ₹1 crore (2019: flat ₹1 crore). **match** N032 card (re-open at the freeze) |
| IIBF book Unit 24 §24.4–24.5, Let Us Sum Up, Keywords, MCQs (depth only; never a source, not copied) | IRS shifts the basis fixed ↔ floating or floating ↔ floating (basis swap); notional never exchanged, payments netted; **"the fixed rate payer is known as the buyer of swap and the fixed rate receiver is the seller"** (not in the draft, M4); counterparty risk limited to the net interest; banks hedge residual swap risk in futures; FRA = single period, settled at the start and discounted; currency swap: POS / COS / P+I, banks offer them "without waiting for a matching demand", **"no arbitrage between major currencies, as the swap cost represents the interest rate differential"**; **IRS and FRA first allowed by RBI in 1999** (not in the draft, M4); FBIL took over O/N MIBOR, publishing from 2015. **Stale**: "MIBOR announced daily at around 9.50 a.m. by NSE … through a poll"; "MIFOR … only for inter-bank dealings. Corporates are not permitted"; "MIFOR combines LIBOR and forward premium"; "Corporate clients … can use IRS only for hedging"; "only plain vanilla type swaps are permitted"; CCF table; MCX-SX. None is voiced as true; none is trapped (M4). See book check |
| C08 c3 (locked) N090–N100; `review_c2.md` "Note for C08b's review" | homework N098 "an exporter sells twenty dollar-rupee futures lots at eighty-four eighty; next day's settlement is eighty-four ninety-five. Credit or debit, and how much?" (answer **₹3,000 debit**); preview N099 "a bank holds fixed home loans and floating deposits as rates rise: should it pay fixed or receive fixed?" (**= C08b N006–N008** ✓); goodbye "next, we swap the risk"; C08 N004–N005 already used the price–yield see-saw recall and N006 the "eight questions … December twenty twenty-five paper" signal; South Bank, Chennai: Meera deals, Farhan in Mid-Office. C08b N001–N009 match none of the joins except the preview (M1, M2) |
| C09 c1 (draft) N001–N006 | warm-up recalls "fixed-rate loans, floating deposits, fearing rising rates. Pay fixed or receive fixed?" (C08b's opening question, not its homework); its story makes "Investor Meera" a shareholder. Note for C09's review in L13. C08b's preview "protection without obligation" (N095) matches C09's topic ✓ |
| C02b c3 (locked) N014, N087–N100 | repo **6.00 % from 4 Dec 2026** (+50 bps, "calibrated tightening"); LIBOR and MIFOR ceased 30 Jun 2023, Modified MIFOR replaced MIFOR, **S-O-R-R taught (7 Jul 2025, Basket Repo + TREPS)**, FBIL six significant benchmarks; C02b speaks "MIFOR" and "Modified MIFOR" as words. C08b N034 re-teaches SORR as new and spells "M-I-F-O-R" (fixed in M8 / L10) |
| A06 c4 (locked) N027–N034 | early delivery = "sells today's dollars at spot, and buys dollars forward" = a swap; swap cost. C08b's FX swap (N072) is the same mechanism: a recall link is worth a card (M6) |
| D06b (draft) N022–N030, N097 | positive gap + rates falling → receive fixed; liability-sensitive + rising → pay fixed. **Consistent** with C08b's grid; D06b carries the gap / duration numericals, so C08b's two-bucket gap stays within its plan |
| `regulatory_updates.md` rows 117, 120, 124; `greetings.md` | MPC 2–4 Dec 2026 repo 6.00 / SDF 5.75 / MSF & Bank Rate 6.25, stance calibrated tightening (row 120, "fix in every lesson that states a policy rate"); novation (row 124) is C09b's. Greetings: "welcome back to the trading desk" also opens C09b ("Hello everyone, and welcome back to the trading desk") and C01b ("Good to have you back at the trading desk"); goodbye "rest well, and I'll see you in the next class" ≈ C09 "rest well, and I'll meet you in the next class". The replacements below ("There you are", "three words, swap the risk", "today's whole job", "both legs of the swap", "one calm look", "the right to say no") appear nowhere in the register |
| Not opened this run | Market-makers Directions 2021 paras 2.1(iii) / 2.1(x) (fact-sheet cites; not voiced); RBI circular on MIFOR as significant benchmark (23 Jun 2023; C02b's fact, consistent); RBI FRA / IRS guidelines MPD.BC.187 of 7 Jul 1999 (date as commonly cited; the new N014 card uses it: confirm at the freeze) |

## Sums (basic calculator, twice)
| Sum | Way 1 (keys) | Way 2 (keys) | Result |
|---|---|---|---|
| **C08 homework (new N002–N003)** · short 20 lots @ 84.80, next DSP 84.95 | 84.95 − 84.8 = 0.15 × 20000 = 3000 | 20000 × 84.95 = 1699000; 20000 × 84.8 = 1696000; 1699000 − 1696000 = 3000 | **₹3,000 debited** |
| **IRS worked** (N017–N021) · ₹50 cr, pay 6.40 % fixed, floating 7.10 %, 182 days | 500000000 × 0.7 % = 3500000 × 182 = 637000000 ÷ 365 = 1745205.479 | floating 500000000 × 7.1 % × 182 ÷ 365 = 17701369.86; fixed × 6.4 % … = 15956164.38; difference 1745205.48 | **₹17,45,205.48, Bank B → Bank A** ✓; full-year trap 500000000 × 0.7 % = 3500000 ✓ |
| **IRS your turn** (N022–N023) · ₹40 cr, pay 6.60 %, floating 6.10 % | 400000000 × 0.5 % = 2000000 × 182 = 364000000 ÷ 365 = 997260.274 | 13163835.62 − 12166575.34 = 997260.28 (legs rounded; unrounded 997260.27) | **₹9,97,260.27, Bank A pays** ✓ |
| **FRA** (N024–N029) · buy 3×6 @ 6.50 %, ref 7.30 %, ₹20 cr, 91 days | 200000000 × 0.8 % = 1600000 × 91 = 145600000 ÷ 365 = 398904.1096; 0.073 × 91 = 6.643 ÷ 365 = 0.0182 + 1 = 1.0182; 398904.11 ÷ 1.0182 = 391773.83 | 391773.83 × 1.0182 = 398904.11; legs 3640000 − 3241095.89 = 398904.11 | **₹3,91,773.83, seller → buyer** ✓ (undiscounted trap ₹3,98,904.11 ✓). The card's "7.30 % × 91 ÷ 365" (a % key with no first operand) gives 0.073 on some calculators and an error on others: key 0.073 (L9) |
| **FX swap funding** (N072–N079) · USD 1 m at 4.50 %, spot 85.00, 90-day fwd 85.45 | 1000000 × 4.5 % = 45000 × 90 = 4050000 ÷ 365 = 11095.89; 1011095.89 × 85.45 = **86398143.80**; − 85000000 = 1398143.80; ÷ 85000000 = 0.0164487506 × 365 = 6.00379 ÷ 90 = 0.0667088 × 100 = **6.6709 %** | 1 + 0.045 × 90 ÷ 365 = 1.01109589; 85.45 ÷ 85 = 1.00529412; product 1.01644875 − 1 = 0.01644875 × 365 ÷ 90 × 100 = 6.6709 %; approx 0.45 ÷ 85 × 365 ÷ 90 × 100 = 2.147 % + 4.5 = 6.647 % | **6.67 % p.a.** ✓; **but the keyed product is ₹8,63,98,143.80, net ₹13,98,143.80**, not the draft's .84 / .84 (the .84 comes from unrounded dollar interest, which a learner cannot key): M6 |
| **Homework** (N094) · buy 6×9 @ 6.20 %, ref 5.80 %, ₹10 cr, 92 days | 100000000 × 0.4 % = 400000 × 92 = 36800000 ÷ 365 = 100821.92; 0.058 × 92 ÷ 365 + 1 = 1.01461918; 100821.92 ÷ 1.01461918 = 99369.22 | 99369.22 × 1.01461918 = 100821.92; legs 1562739.73 − 1461917.81 = 100821.92 | **₹99,369.22, buyer → seller** ✓ (C09 must answer it: L13) |
| Practice Q10–Q12 | = IRS worked, FRA, FX swap | — | Q10 ✓, Q11 ✓, **Q12 ✓ at 6.6709 % but its working shows ₹8,63,98,143.84** (M6) |
| Practice Q1–Q9 (no sum) | Q1 (b) [F2]; Q2 (c) [F4, F30]; Q3 (b) [F6]; Q4 (d) [F8]; Q5 (a) [F10]; Q6 (b) [F11]; Q7 (b) [F18]; Q8 (b) [F24, F25]; Q9 (c) [F31] | n/a | ✓, each with one correct option |

Largest entry 637,000,000 and 86,398,143.8005 (12 digits): everything fits. No √ or power key. On a basic calculator
"A × B %" gives A × B ÷ 100, so the "0.70 %" keys are right.

## [F] citation check
The fact sheet's tables are shifted (M7), but the **script's [Fn] were written against the row positions**, so read by
position (F1 = governing rulebook … F39 = market-maker conduct; the section headers sit where F15, F21 and F29's numbers
should be) every pointer is right: N010–N012 [F2, F3] · N014 [F4, F5] · N016 [F4] · N024–N029 [F3] · N030 [F6] · N031
[F7] · N032 [F15, F16] · N033 [F18] · N034 [F19, F7] · N035 [F1, F8] · N036 [F8] · N038 [F11] · N038a [F10, F11, F17]
· N043 [F11] · N046–N047 [F23, F24] · N050–N054 [F25] · N055 [F22, F23] · N056 [F26] · N057 [F26, F27] · N063 [F29]
· N064 [F30] · N065–N068 [F31] · N069 [F32] · N070 [F33, F38] · N071 [F34] · N072, N082 [F35] · N073–N079 [F36] ·
N085 [F25] · N087 [F10, F11] · N089 [F11].

Rows that do not hold what they are cited for:
- **F31** (POS / COS / full CCS) cites "RMID Annex XXII(a)": RMIBD has no such annex and no POS / COS wording. It is standard theory (depth: book §24.4.2).
- **F2, F4, F29, F35** cite "RMID Annex XXII(k)/(q)/(a)/(j)": the RMIBD definitions are para 1(i)(19), (26), (6), (18), and its FRA / IRS are foreign-currency products. The rupee FRA / IRS come from RIRD25 2.1(ix) / (xv), which F2 and F4 also cite.
- **F7** is cited at N017 and N021 for the IRS day count; it holds Act/365 for OIS (FIMMDA), which is enough for "Act/365" on the card.
- **F37** cites "ALM25 Ch III Table 1"; the text is para 41's explanations.
- **F28**: the 20 %-of-MVE outlier rule is not in the ALM25 text I read (not voiced; mark unverified).
- **F34** types 4–5 (zero-coupon, equity) are "standard finance taxonomy": fine, so marked.

## Findings
1. **Medium · warm-up: C08's homework unanswered, a repeated greeting, C08's own recall and exam signal reused
   (N001–N009; checklist #1, #2, #25, #29; C08 review_c2 note).**
   - "Welcome back to the trading desk, everyone" repeats C09b and C01b.
   - The ₹3,000 homework is never answered.
   - The counterparty-risk question is C08's (one back), and the see-saw is C08's own N004–N005. So no recall reaches 2–4 lessons back.
   - "Derivatives carried eight questions in a recent full paper" repeats C08 N006.
   - The draft never uses the real 4 Dec 2026 hike, which makes the story's "rate hikes" concrete and recalls C02b.

   Replace:
   - N001 · "[warmly] There you are, everyone. Last class closed with three words, swap the risk, and that's today's whole job." Card `0 C: rule-version card (as in M3) · 1 S: trading desk notebook page; title "Derivatives 2: FRAs and swaps"`
   - N002 · "Calculator out. Homework first: twenty lots sold at eighty-four eighty, next day eighty-four ninety-five. Credit or debit?" Card `S: homework card "Short 20 lots @ ₹84.8000 → DSP ₹84.9500 → ?"` · H: 5 s
   - N003 · "Debit, three thousand rupees: zero point one five, times twenty thousand. A short loses when the rate rises." Card `N: "84.95 − 84.80 = 0.15 × 20000 = 3000 · debit ✓"`
   - N004 · "Now one from a few classes back. After December's policy meeting, where does the repo rate stand?" Card `S: recall card "Repo after the MPC of 4 Dec 2026?"` · H: 3 s
   - N005 · "Six per cent, up half a per cent. Rates are rising, and that's exactly what worries our desk today." Card `N: "Repo 6.00 % (+50 bps, 4 Dec 2026) · SDF 5.75 % · MSF / Bank Rate 6.25 % ✓"` · G: repo arrow up
   - N006, N007, N008: see M2.
   - N009 · "Hold that choice. A recent paper asked how derivatives hedge a bank's asset-liability mismatch; you'll answer it today, plus three sums." Card `N: "Dec 2025 memory-based paper (FP1 Q96): derivatives to hedge the ALM mismatch · 3 worked sums today"`
   - Header and `greetings.md` row: greeting as N001, goodbye as N096 (M8).

2. **Medium · the story leaves South Bank (header "Story", N006–N008, N045–N050, N062, N073–N078, N083; C08 review_c2
   note).** C04b–C08 run on South Bank, Chennai: Meera deals and Farhan watches from Mid-Office. The draft moves to
   "Raghav at Southern Commercial Bank, Hyderabad", and "Deccan" was C07's stray bank name. Replace (FX-swap lines in
   M6, Ch 4 in M4):
   - N006 · "Back at South Bank, Chennai, Meera's treasury desk holds ten-year fixed home loans, funded by six-month floating deposits." Card `S: South Bank desk (illustrative); left shelf "6m floating deposits", right shelf "10y fixed home loans"`
   - N007 · "The M-P-C's stance hints at more hikes. Meera wants an interest rate swap to protect her margin." Card `C: card "MPC stance: calibrated tightening · more hikes = margin risk (illustrative)"`
   - N008 · "Here's today's question. Should Meera pay fixed and receive floating, or receive fixed and pay floating? Lock your answer." (card as drafted) · H: 3 s
   - N045 · "F-B-I-L. Now let's answer Meera's opening question at South Bank."
   - N046 · "Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets: a negative repricing gap." (card as drafted)
   - N049 · "If Meera receives fixed and pays floating, she pays even more floating on top of her floating deposits. That doubles her pain."
   - N050 · "Instead, Meera must pay fixed and receive floating. The floating stream she receives covers her rising deposit cost, locking her spread." (card as drafted)
   - N062 · "An interest rate swap. Now a South Bank client, Marina Motors, has a five-year dollar loan and earns only rupees." Card `N: "IRS ✓" · S: Marina Motors card "USD 5-year ECB · INR revenues · illustrative"`
   - N083 · "Chapter four. Two quick calls from Meera's desk, mixing everything."
   - Header "Story": "South Bank, Chennai (illustrative; continues from C04b–C08): Meera's treasury desk holds ten-year fixed home loans funded by six-month floating deposits after the MPC's December hike; client Marina Motors has a five-year dollar loan; Meera raises ninety-day rupees with an FX swap and Farhan (Mid-Office) annualises the cost. All names, rates and amounts are illustrative."

3. **Medium · rule-version card and policy rate out of date (header "Rule version", N001 card, fact sheet; checklist
   #1).** The RMIBD page reads "Updated as on December 03, 2026", but the card says 1 Oct 2026. The story's rate view
   rests on the 4 Dec 2026 MPC, which the card does not name. "Market-makers in OTC Derivatives Directions, 2021" backs
   nothing that is spoken (practice and F39 only). Replace the card:
   - Rule version → "RBI MD – Rupee Interest Rate Derivatives Directions, 2025 (effective 1 Mar 2026, updated 22 Sep 2026) · RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · RBI Commercial Banks – ALM Directions, 2025 (28 Nov 2025) · RBI Financial Benchmark Administrators Directions, 2023 · FBIL Overnight MIBOR (from 4 Aug 2025) and SORR (from 7 Jul 2025) · FIMMDA SORR-OIS conventions (18 Dec 2025) · MPC 4 Dec 2026: repo 6.00 % · as at 31 December 2026"
   - Fact sheet: see M7.

4. **Medium · book / exam points missing: swap buyer = fixed payer, IRS / FRA since 1999, the book's stale
   benchmark claims, and a mixed check that only repeats a pause check (N014, N016, N033, N038a, N084–N089; book
   §24.4.1, §24.5; depth/C §3 "MIBOR interbank-only"; checklist #12, #30).**
   - "The fixed rate payer is known as the buyer of swap" is a classic MCQ, and the lesson never says it. N025 "a bank
     buys a … F-R-A" also leaves "buyer" undefined.
   - The book's stale statements would mislead a learner who also reads it, and the lesson traps none of them: MIBOR
     polled by NSE at about 9:50 AM; MIFOR interbank-only and LIBOR-based; corporates may use IRS only to hedge; only
     plain vanilla allowed.
   - Mixed call one (N084, positive gap + falling rates → receive fixed) is N058's pause check again, so the
     buyer / FRA choice is tested nowhere. Call two (N086–N087) only re-states N038a.

   Replace / add:
   - N014 · "For many periods in a row, say ten half-years, you use an Interest Rate Swap, or I-R-S." Card `C: names-first card "Interest Rate Swap (IRS) = many periods · FRA = one period · both allowed in India since Jul 1999 (RBI MPD.BC.187) [F4, F5, F41]"` (N013 dropped: M8)
   - after N016 add N016a · "One name to know: the fixed-rate payer is the swap's buyer, and the fixed receiver its seller. An F-R-A buyer pays fixed too." Card `C: card "Swap BUYER = pays fixed · SELLER = receives fixed · FRA buyer pays the FRA rate (market convention) [F40]"` · B: underline "buyer = pays fixed"
   - N033 card → `C: card "Overnight MIBOR (FBIL, from 4 Aug 2025): NDS-CALL trades 9 AM–12 Noon · published by 12:45 PM (old: 9–10 AM, 10:45 AM) · trap: 'polled rate announced by NSE ~9:50 AM' ✗ old [F18]"`
   - N038a card → `N: "Non-retail (₹500 cr NW or ₹1,000 cr turnover): no purpose limit · retail: hedging only · Modified MIFOR: SCBs / AD SPDs only, hedging only · traps: 'MIFOR = LIBOR-based, interbank-only' ✗ (ceased 30 Jun 2023) · 'corporates hedge only / plain vanilla only' ✗ old [F10, F11, F17]"`
   - N084 · "Call one. A bank borrows for six months, starting three months from now, and fears a hike. Which tool, and which side?" Card `C: card "Case 1: one future 6-month period, rates may rise → ?"` · H: 4 s
   - N085 · "A three by nine F-R-A, bought: the buyer pays the fixed rate, so it gains if rates rise." Card `N: "One period → FRA · 3×9 · BUY (pays fixed) ✓ [F2, F3, F40]"`
   - N086 · "Call two, the twist. A company with six hundred crore net worth wants a Modified MIFOR swap to trade. Allowed?" Card `C: card "Case 2: NW ₹600 cr · Modified MIFOR swap for trading?"` · H: 3 s
   - N087 · "No. It's non-retail, so MY-bor swaps are open for any purpose, but Modified MIFOR is hedging only, for everyone." Card `N: "Non-retail ✓ · MIBOR: any purpose ✓ · MMIFOR: hedging only ✗ trading [F10, F11]"`
   - Drop N088, N089 (merged into N086–N087).
   - Practice: add Q13 "In a rupee IRS, the party paying the fixed rate is called the: (a) seller (b) buyer (c) market-maker (d) receiver" · answer (b) · reason "Market convention: fixed payer = buyer, fixed receiver = seller [F40]".

5. **Medium · FRA sum speaks a 4-decimal figure and long numbers; one line over 25 (N025–N029; checklist #13, #28).**
   N028 says "one point zero one eight two" (four decimals) and re-reads "three lakh ninety-eight thousand nine hundred
   four point eleven". N026a and N027 then repeat the keys at length. The figures belong on cards. Replace:
   - N025 · "So we discount the gap back to the start. A bank buys a twenty-crore three by six F-R-A, for ninety-one days." Card `C: card "₹20 cr · Buy 3×6 FRA @ 6.50% · Ref fixes @ 7.30% · 91/365 · illustrative [F3]"`
   - N026 stays.
   - N026a · "Twenty crore, times zero point eight zero per cent, times ninety-one, divided by three sixty-five." Card `S: keys "200000000 × 0.80 % × 91 ÷ 365 = 398904.11"`
   - N027 · "Three lakh, ninety-eight thousand, nine hundred four rupees. Now the discount factor: one plus seven point three per cent for ninety-one days." Card `S: keys "0.073 × 91 ÷ 365 = 0.0182 · + 1 = 1.0182"` (L9)
   - N028 · "Divide the first answer by that factor." Card `S: keys "398904.11 ÷ 1.0182 = 391773.83"` · H: 8 s
   - N029 stays (23 read aloud; ₹3,91,773.83 seller → buyer; trap card as drafted).

6. **Medium · FX-swap sum: the story contradicts itself, a 4-decimal figure is spoken, and the keyed product does not
   match the card (N072–N079a, `numericals.md` Q3, `practice.md` Q12; checklist #13, #28).**
   - **Story.** N073 says Raghav "holds one million surplus dollars costing four point five zero per cent". N075 then
     has him "repay dollars plus interest", with no lender ever named. And the far leg buys back USD 1,011,095.89, not
     the USD 1,000,000 sold, although N072 has just defined an FX swap as "principal only". The method (cover principal
     plus interest forward, cost = dollar rate + annualised premium) is right if the dollars are *borrowed*. So say so,
     and card the nuance.
   - **4 decimals.** N079 speaks "six point six seven zero nine".
   - **Keyed product.** 1011095.89 × 85.45 on the calculator gives 86,398,143.80, not .84, and the net cost is
     13,98,143.80. The spoken "eighty-four paise" cannot be reproduced from the keys shown. The rate, 6.6709 %, is
     unchanged.
   - **Line length.** N072 is 26 words read aloud.

   Replace:
   - N072 · "Third sum: raising rupees with an F-X swap. Principal only: sell dollars today, buy them back on a forward date." Card `C: names-first card "FX swap = principal only: near leg (spot) + reverse far leg (forward) · no coupons · RMIBD 1(i)(18) · recall A06: early delivery = sell spot, buy forward [F35]"`
   - N073 · "Meera's desk has one million dollars, borrowed abroad at four point five zero per cent, and needs rupees for ninety days." Card `S: FX swap bridge "USD 1,000,000 borrowed @ 4.50% · Spot ₹85.0000 · 90d Fwd ₹85.4500 · 90/365 · illustrative [F36]"`
   - N074 · "She sells the dollars spot at eighty-five, raising eight crore fifty lakh rupees, and buys dollars back at eighty-five forty-five." (card as drafted)
   - N075 · "At day ninety she owes the lender principal plus interest: one million, times four point five zero per cent, times ninety over three sixty-five." Card `S: keys "1000000 × 4.50 % × 90 ÷ 365 = 11095.89 · + 1000000 = USD 1,011,095.89" · N: "far leg covers principal + interest (strictly: a USD 1 m swap + a forward for the interest)"`
   - N076 · "So she buys one million, eleven thousand and ninety-six dollars forward, at eighty-five point four five." Card `S: keys "1011095.89 × 85.45 = 86398143.80"` · H: 5 s
   - N077 · "Take away the eight crore fifty lakh she raised: the rupee cost is about thirteen lakh, ninety-eight thousand." Card `S: keys "86398143.80 − 85000000 = ₹13,98,143.80"`
   - N078 · "Farhan in Mid-Office annualises it: divide by eight crore fifty lakh, times three sixty-five, divided by ninety, times a hundred." Card `S: keys "1398143.80 ÷ 85000000 × 365 ÷ 90 × 100 ="` · H: 8 s
   - N079 · "About six point six seven per cent a year." Card `B: box "6.6709 % p.a." [F36]`
   - N079a stays.
   - `numericals.md` Q3: "Bank uses USD 1,000,000" → "Bank has USD 1,000,000 borrowed abroad at 4.50 % p.a."; "INR outflow at forward: 1011095.89 × 85.45 = ₹8,63,98,143.80"; "Net INR cost: 86398143.80 − 85000000 = ₹13,98,143.80"; "Annualised: 1398143.80 ÷ 85000000 × 365 ÷ 90 × 100 = 6.6709 % p.a." Add a line: "The far leg buys back principal + interest (USD 1,011,095.89); strictly a USD 1 m FX swap plus an outright forward for USD 11,095.89."
   - `practice.md` Q12: "uses USD 1,000,000 (cost 4.50% p.a.)" → "has USD 1,000,000 borrowed at 4.50 % p.a."; answer 12: "₹8,63,98,143.84" → "₹8,63,98,143.80" and "13,98,143.84" → "13,98,143.80" (6.6709 % stays).

7. **Medium · fact sheet shifted by one row, and wrong source pointers (`research/bfm/facts/C6.3-C7.2_C08b.md`;
   checklist #24).** As in every Gemini draft:
   - **Sources table.** Each source's name sits in the Id column, and its id sits in the *next* row's Read column (row 1 has lost its id "RIRD25"; row 14's "Points: FRAs…" is a header glued into a cell).
   - **Points tables.** The point text sits in the "#" column, the source in "Testable point", and the next row's number in "Source"; F15, F21 and F29 lost their numbers to section headers.
   - **Wrong pointers.** Several rows point to an RMIBD "Annex XXII" that does not exist.

   Fix:
   - **Sources table**: rebuild as `| Id | Source | URL | Read |` with ids RIRD25, RMIBD (rename "RMID" throughout), ALM25, MM21, FBA23, SIGBM, NOV26, FBA26, FRA99, FBIL_MIB, FBIL_MM, FIM_SORR, FIM_FCS, BIS_IRRBB in that order. RMIBD → "updated as on 3 Dec 2026", URL `https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10485`. Read for RIRD25, RMIBD, ALM25, FBIL_MIB, FIM_SORR → append "; 2026-12-07 re-read c1 (`course/bfm/C/C08b/review_c1.md`)". FBA23 → "2026-12-07: search text of the RBI page (₹5 cr / ₹1 cr); page redirected, re-open at the freeze".
   - **Points tables**: rebuild each as `| Id | Testable point | Source |` with F1–F39 by position (F15 = FBA authorisation rule, F21 = hedging levels, F29 = currency-swap definition). The script's [Fn] then hold as listed in the citation check.
   - F2, F4: "RMID Annex XXII(k)" / "(q)" → delete (keep RIRD25 2.1(ix) / 2.1(xv)); add "RMIBD 1(i)(19) / 1(i)(26) define the foreign-currency FRA / IRS".
   - F29: "RMID Annex XXII(a)" → "RMIBD para 1(i)(6)". F30: "RMID Annex XXII(a)" → "RMIBD para 1(i)(6)". F35: "RMID Annex XXII(j)" → "RMIBD para 1(i)(18)".
   - **F31**: source → "Standard theory; RMIBD 1(i)(6) says 'interest and/or principal' but names no POS / COS (depth: book §24.4.2; never a source)".
   - F34: "RMID Annex XXII(a)" → "RMIBD 1(i)(6)" (types 4–5 standard taxonomy, as now).
   - F37: "ALM25 Ch III Table 1 Explanation (1)–(2)" → "ALM25 para 41, explanatory notes".
   - F28: append "20 %-of-MVE outlier line not found in ALM25 paras 251–263 (review c1); not voiced; verify or delete".
   - F18: append "(old: polled rate announced by NSE ~9:50 AM; FBIL publishes O/N MIBOR since 2015: trap, book §24.4.1)". F17: append "MIFOR (LIBOR + forward premium; RBI once limited it to interbank use) ceased after 30 Jun 2023: trap".
   - Add **F40** "Swap buyer = fixed-rate payer; seller = fixed-rate receiver; an FRA buyer pays the FRA rate (gains if the reference rate rises). Market convention, no RBI text (depth: book §24.4.1)."
   - Add **F41** "RBI first permitted rupee FRAs and IRS in July 1999 (MPD.BC.187/07.01.279/1999-2000, 7 Jul 1999) — FRA99".
   - Opening paragraph: "Master Direction – Risk Management and Inter-Bank Dealings, updated 1 Oct 2026" → "updated 3 Dec 2026". "lets a bank raise rupees against surplus dollars" → "lets a bank raise rupees against dollars it holds or borrows".
   - "Verify at the freeze" item 1 → "RMIBD updated 3 Dec 2026 (read 2026-12-07); re-check any later update". Add "Market-makers Directions 2021 paras 2.1(iii), 2.1(x) (cited, not opened)" and "FRA99 date (F41)".
   - Status: "2026-12-07: checked in review c1 (`course/bfm/C/C08b/review_c1.md`): RIRD25, RMIBD, ALM25, FBIL PR 7/2025-26, FIMCIR/2025-26/39 read; tables realigned; RMIBD citations and F31 / F37 sources fixed; F40, F41 added."

8. **Medium · runs about 16.3 minutes read aloud, 8 lines over 25 words (header "Length"; checklist #28; lesson
   spec 12–15 min).** With M1–M6 applied plus the trims below: **97 lines, 1,852 read-aloud words + 98 s holds ≈ 14.9
   min** (14.1 written). Lines not listed stay as drafted.
   - **Drops:**
     - N013: folded into N014 (M4).
     - N042: Ch 1's check goes to two items; the "principal at maturity" item duplicates the N016 trap card.
     - N055: its card moves to N056.
     - N070: its facts move to the N069 and N071 cards.
     - N088, N089 (M4).
     - N095a: merged into N095.
   - **Rewrites:**
     - N021 · "Seventeen lakh, forty-five thousand, two hundred five rupees, forty-eight paise. The commonest slip? Forgetting the day count." (card as drafted)
     - N032 · "Who publishes these benchmarks? F-B-I-L, Financial Benchmarks India, authorised by R-B-I as a benchmark administrator." Card `C: names-first card "FBIL · RBI-authorised FBA (FBA Directions 2023; significant-benchmark FBA net worth ≥ ₹5 cr) [F15, F16]"`
     - N034 · "S-O-R-R, F-B-I-L's secured overnight rate from a few classes back, now has its own O-I-S too." Card `N: "SORR (FBIL, since 7 Jul 2025): Basket Repo + TREPS · SORR-OIS (FIMMDA, 18 Dec 2025): T+1, Act/365, compounded daily [F19, F7]"` (C02b N093 taught SORR; this is a recall now)
     - N035 · "Who quotes these swaps? Scheduled banks, primary dealers, upper-layer N-B-F-Cs and five development institutions: the market-makers." Card `C: card "Market-makers (Rupee IRD Directions 2025, eff. 1 Mar 2026, para 5.1): Scheduled Banks · SPDs · NBFC-UL · EXIM, NABARD, NHB, SIDBI, NaBFID [F1, F8]"`
     - N036 · "Market-makers need no underlying risk, so banks can warehouse swaps without waiting for a matching client." Card `N: "Market-makers need no underlying (para 2.1(xxi)) → warehousing · OTC IRD reported to CCIL TR within 30 min · settled bilaterally or via approved clearing [F8, F12]"`
     - N038a · "Non-retail firms face no purpose limit, except Modified MIFOR swaps: hedging only, for everyone." (card in M4)
     - N040 · "Pause check, chapter one. First: why do we discount an F-R-A payoff?" Card `S: pause card "Ch 1 Check · Q1"` · H: 3 s
     - N041 · "Because it settles upfront. Second, the twist: can a mid-sized manufacturer use a MY-bor O-I-S to hedge?" Card `N: "1: Upfront settlement → discounted ✓" · S: "Q2 (twist)"` · H: 3 s
     - N043 · "Yes. Any resident, even a retail user, can hedge with a MY-bor O-I-S." Card `N: "2: Yes, for hedging ✓ [F11]"`
     - N053 · "Why a bond book? Rising yields cut bond prices; paying fixed, or shorting an I-R-F, offsets that loss." (card as drafted)
     - N056 · "Match the tool to the gap: a swap for many repricing periods; an F-R-A or I-R-F for one future gap." Card `C: card "ALM Directions 2025 (paras 254, 263): RSA, RSL and rate-sensitive OBS (swaps, FRAs) in the same buckets · multi-period gap → IRS · single future gap → FRA / IRF [F22, F23, F26]"`
     - N064 · "Spot the contrast. An I-R-S never exchanges principal; a full currency swap usually does, at the start and at maturity." (card as drafted)
     - N069 card → `C: card "INR → FCY liability swap: residents other than individuals; retail needs a natural hedge (RMIBD 2.3(vi)) · banks: no swap of Innovative Tier I / Tier II rupee bonds into floating FCY (§III 3(b)(2)) [F32, F33]"`
     - N071 card → `C: 5-swap card "1 IRS · 2 Currency · 3 Basis · 4 Zero-Coupon · 5 Equity · trap: risk-free swap arbitrage between major currencies ✗ (swap cost = rate gap) [F34, F38]"`
     - N091 · "One: F-R-A, one discounted period. Two: I-R-S, many net periods, no principal; plus basis swaps and O-I-S." · H: 3 s
     - N092 · "Three: swaps in A-L-M, the pay-or-receive grid. Four: currency swaps, three kinds, plus F-X swap funding." · H: 3 s
     - N093 · "You can now price swaps, F-R-As and F-X swap funding, and pick the right side of a swap." Card `C: "You can now" card (C6.3 · C6.4 · C5.4 · C7.2 · C2.1) · scope: options next (C09); derivative rulebook (C09b); gap and duration sums (D05–D06b)`
     - N094 · "Homework. A bank buys a ten-crore six by nine F-R-A for ninety-two days at six point two zero per cent." (card as drafted)
     - N095 · "And next class: what if you want protection when rates move against you, but freedom to walk away when they don't?" Card `S: preview card "Protection without obligation?"` · G: on "walk away"
     - N096 · "[warmly] Both legs of the swap are on your map now. Give the grid one calm look; next class, we buy the right to say no." Card `S: desk dims; closing card` (checked: "both legs", "one calm look", "the right to say no" appear nowhere in `greetings.md`)
   - Header "Length": "1,742 spoken words (≈ 1,852 read aloud) + 98 s of holds (24) ≈ 14.1 min at 140 wpm (≈ 14.9 read aloud)".

9. **Low · calculator keys with a bare % (N027 card, `numericals.md` Q2 and the homework).** "7.30 % × 91 ÷ 365" has
   no first operand, so the % key behaves differently from calculator to calculator. The N027 card is in M5. In
   `numericals.md`, change Q2's denominator to "0.073 × 91 ÷ 365 = 0.0182 → + 1 = 1.0182" and the homework's to
   "0.058 × 92 ÷ 365 = 0.01461918 → + 1 = 1.01461918". The calculator list "(+ − × ÷ % √, 12 digits)" →
   "(+ − × ÷ % √ Tax+ Tax−, 12 digits)".

10. **Low · say-it-right and initialism consistency (header).** C02b speaks "MIFOR" and "Modified MIFOR" as words.
    The draft spells "M-I-F-O-R", and the header says "M-M-I-F-O-R". The replacements above use "Modified MIFOR".
    Header "Say it right":
    - "M-M-I-F-O-R for Modified MIFOR" → "Modified MIFOR ('MY-for')";
    - add "M-P-C", "F-X swap", "Marina Motors";
    - delete "I-R-F" only if no line speaks it (N053 and N056 do: keep it).

11. **Low · pause-check and card labels after the trims (N040, N041, N043 cards, N058–N060 unchanged).** The cards
    are given in M8. Also in the N017 card, "182/365 days" → "182/365 · Act/365". N063 card "Currency Swap (RMID Annex
    XXII)" → "Currency swap (RMIBD 1(i)(6)): interest and/or principal, two currencies, pre-agreed rate [F29]".

12. **Low · housekeeping.**
    - **Header:**
      - Status → "c1 reviewed 2026-12-07 (ADOPT WITH FIXES)".
      - Facts path → `research/bfm/facts/C6.3-C7.2_C08b.md`, rows [F1]–[F41].
      - Greeting / goodbye → N001 / N096.
      - Story (M2), Rule version (M3), Length (M8).
      - Holds: add "homework 5 s".
      - "Not in this video": add "options (C09)".
      - Chapters line: re-time after the fixes (warm-up ≈ 1.2 · Ch 1 ≈ 3.9 · Ch 2 ≈ 2.7 · Ch 3 ≈ 3.5 · Ch 4 ≈ 0.9 · close ≈ 1.2 min, read aloud).
    - **`map_nodes.md`:**
      - heading → "Mind Map Nodes (c2, 2026-12-07)";
      - node 2 add "swap buyer = fixed payer; IRS / FRA since 1999";
      - node 4 add "INR → FCY swap: natural hedge for retail; no Tier I / II bond swaps";
      - the node refs (N043a, N060a, N082a) survive the trims.
    - **`practice.md` and `numericals.md`:** headings → "(c2, 2026-12-07)". Practice "C08b_fact_sheet" → the fact
      sheet's path. Add Q13 (M4).
    - **At the lock:**
      - delete `review_pending.md`;
      - `greetings.md` row "C08b (draft)" → "C08b" with the new pair;
      - rebuild `voice_class.md` / `voice_page_class.html` (they hold the c1 text: "Raghav", "Welcome back to the trading desk");
      - run `tools/drive/sync_narration.sh C08b`.

13. **Low · cross-lesson notes (not C08b fixes).**
    - **C09's review:**
      - Its warm-up (N003–N004) recalls C08b's *opening* question, not its homework. It should answer the 6×9 FRA
        homework instead: reference 5.80 % < 6.20 %, so the **buyer pays the seller ₹99,369.22**
        (100000000 × 0.40 % × 92 ÷ 365 = 100821.92 ÷ 1.01461918).
      - Its greeting can pick up "the right to say no".
      - Its "Investor Meera … 100 shares" clashes with Meera the South Bank dealer: rename her there.
    - **C09b** re-teaches user classes: it should recall C08 / C08b (₹500 cr / ₹1,000 cr; MMIFOR hedging only), not re-derive them.
    - **D06b** is consistent with this grid. No change.

**Counts: 0 H · 8 M (1–8) · 5 L (9–13).**

## Examiner block (10 hard questions; can the lesson answer them?)
| # | Question (our words) | Answer | Draft | After fixes |
|---|---|---|---|---|
| 1 | In a rupee IRS the party paying the fixed rate is called the (a) seller (b) buyer (c) market-maker (d) floating payer | (b) | **no** | yes (N016a, N085, Q13) |
| 2 | A bank buys a 3×6 FRA on ₹20 cr at 6.50 %; reference fixes at 7.30 %; 91 days, Act/365. Settlement? | ₹3,91,773.83, seller → buyer | yes | yes |
| 3 | A "6×9 FRA" covers (a) 6 months starting in 9 (b) 3 months starting in 6 (c) 9 months (d) 6 to 9 days | (b) | partly (only 3×6 explained; homework) | yes (N084–N085 add 3×9) |
| 4 | From 4 Aug 2025, FBIL Overnight MIBOR is computed from (a) a poll of banks, published by NSE at 9:50 (b) NDS-CALL trades 9 AM–12 noon, published by 12:45 PM (c) TREPS trades (d) repo trades 9–10 AM | (b) | yes (N033); stale (a) not trapped | yes (trap card) |
| 5 | MMIFOR-based derivatives may be offered to users (a) by any market-maker for any purpose (b) only by SCBs / AD SPDs and only for hedging (c) only to banks (d) to non-retail users for trading | (b) | partly (purpose yes; who offers no) | yes (N038a card) |
| 6 | Which currency swap removes the coupon FX risk but leaves the principal open? | coupon-only swap | yes (N067) | yes |
| 7 | A bank's RSL exceed its RSA in the short buckets and rates are expected to rise. In an IRS it should | pay fixed, receive floating | yes | yes |
| 8 | An AD bank hedging its own FC asset-liability book with a currency swap needs (a) RBI prior approval (b) a Top-Management policy and hedge value / maturity ≤ underlying (c) ISDA only (d) nothing | (b) | yes (N057) | yes |
| 9 | USD 1 m borrowed at 4.50 %, spot 85.00, 90-day forward 85.45: annualised rupee cost of funds via the swap? | ≈ 6.67 % | yes (but keyed product mismatch) | yes |
| 10 | RBI first permitted rupee IRS and FRAs in (a) 1992 (b) 1999 (c) 2008 (d) 2015 | (b) | **no** | yes (N014 card) |

Draft: 6 fully, 2 partly, 2 not answerable. After fixes: all 10.

## Depth checklist (`depth/C.md`; plan v3 additions)
| Item | Result |
|---|---|
| C6.3 FRA (one period) vs IRS (many) | ✓ N010–N014, N043a |
| C6.4 IRS: notional not exchanged; fixed vs floating | ✓ N015–N016 (misconception broken) |
| C6.4 basis swap; OIS on MIBOR | ✓ N030–N031 |
| C6.4 FBIL publishes MIBOR and others | ✓ N032–N034 |
| C6.4 currency swaps: POS, COS, P+I and the risk each removes | ✓ N065–N068 |
| C6.4 currency-swap arbitrage between major currencies rarely exists | spoken in N070 (draft) → N071 trap card (M8) ✓ |
| C6.4 banks warehouse swaps | ✓ N036 |
| C6.4 / §3 "MIBOR usable only interbank" (class claim) | ✓ broken, N037–N038 (RIRD25 3.1, 5.4) |
| C5.4 decision table position × view; bond-book hedge (IRS / IRF) | ✓ N051–N054 |
| C7.2 item 3: IRS for a repricing gap, FRA / IRF for a future gap, currency swap for FC mismatch | ✓ N056–N057 |
| C2.1 USD/INR swap to raise rupees (worked) | ✓ N072–N079a (story fix M6) |
| depth/A A1.5 item 8: five swap types | ✓ N071 |
| plan traps: IRS no principal; currency swap principal usually exchanged; pay fixed vs rising rates on floating liability; arbitrage; MIBOR not bank-only | ✓ all five |
| plan "Opening" (pay fixed or receive fixed?) | ✓ N008, answered N050 |

## Book check (Unit 24 §24.4–24.5; §24.1–24.3 were C08's; §24.5 rules are C09b's)
- **Sub-points:**
  - Covered: IRS definition and basis ✓; notional never exchanged, payments netted ✓; basis swap ✓; FRA single
    period, settled at the start and discounted ✓; currency swap POS / COS / P+I ✓; banks offer swaps without a
    matching client ✓; no major-currency arbitrage ✓ (card).
  - **Add:** swap buyer = fixed payer (M4); IRS / FRA permitted in 1999 (M4, card).
  - **Covered elsewhere:** counterparty risk limited to the net interest is implied by N016 (no line needed); the
    treasury hedges residual swap risk with futures is C08's (its N038 card).
  - **Leave out:** CCF table (old Basel I factors; capital treatment is B-module's); CMS / INBMK / CP-index benchmarks
    (not recalled); quanto swaps and swaptions (non-retail products today, too detailed).
  - **C09b's:** ISDA chain, CCIL reporting history, options rules.
- **Stale book points as possible options** (all trapped on cards by M4):
  - MIBOR "announced … by NSE" from a poll at about 9:50 → FBIL, NDS-CALL trades, 12:45 PM;
  - MIFOR "only for inter-bank dealings", "combines LIBOR" → MIFOR ceased 30 Jun 2023, Modified MIFOR is hedging-only
    for users (book check C-S3);
  - "corporate clients can use IRS only for hedging" → non-retail users have no purpose limit;
  - "only plain vanilla swaps" → non-retail may take swaptions and other products (5.3).
- **Worked-example kinds:** the book has none for this section (an IRS illustration, T-bill + 2 %). Ours: IRS net
  payment, FRA discounted, FX-swap cost ✓.
- **MCQs:** none of the five is on §24.4. MCQ 3 (forward premium = rate gap) underpins N079a's check ✓.

## Teaching-method checklist (`teaching_method.md` §7)
| # | Result |
|---|---|
| 1 | AI disclosure N.A. (owner 2026-11-21); rule version **No** (stale RMIBD date, M3); true number **No** (reused C08's, M1); goal ✓ (N009) |
| 2 | **No**: C08's homework unanswered; two-back recall is C08's (M1) |
| 3 | ✓ easy early win (homework / repo recall after M1) |
| 4 | ✓ four chapters, one idea each, ≈ 1–4 min after trims (Ch 4 is a short case set, as planned) |
| 5 | ✓ N044, N061 |
| 6 | ✓ opening answered at N050; Ch 1 "ten periods" answered at N014 |
| 7 | ✓ names-first cards (FRA, IRS, basis, OIS, FBIL, currency swap, FX swap) |
| 8 | ✓ |
| 9 | ✓ "fear rising rates, pay fixed" (N052, N060a, N085) |
| 10 | ✓ Ch 1 principal exchange; Ch 2 "receive fixed to play safe"; Ch 3 IRS vs CCS principal; Ch 1 MIBOR myth |
| 11 | ✓ two items each after M8 (holds 3 s, twist last) |
| 12 | **partly**: call one repeats N058 (M4); ✓ after |
| 13 | ✓ IRS worked + your turn; FRA worked with error line; FX worked with approximation check. FRA has no "your turn" in-lesson (the homework is one): acceptable |
| 14 | ✓ |
| 15–19 | ✓ on the cue sheet as written; re-check the new cards after the edits |
| 20 | see-saw dropped from the warm-up (C08 used it); no analogy left needing a limit |
| 21 | **partly**: no scope statement (fixed in M8's N093 card) |
| 22 | ✓ preview after the mixed check |
| 23 | ✓ FRA, IRS, pay fixed, MIBOR each ≥ 5 uses, half as questions |
| 24 | **No** until the fact sheet is realigned and re-sourced (M7) |
| 25 | **No** (M1) → ✓ (FP1 Q96 is in `fullpaper_tagged.csv`) |
| 26 | ✓ |
| 27 | ✓ own story and numbers; the book used as a checklist only |
| 28 | **No**: 8 lines over 25, two 4-decimal figures (M5, M6, M8) → ✓ after |
| 29 | **No** (M1, M8) → ✓ after |
| 30 | **No** (examiner Q1, Q10) → ✓ after |

## Flow check (after fixes)
- **Warm-up:** answers C08's homework with keys; recalls the December repo hike (C02b / C04); South Bank, Meera's
  fixed loans vs floating deposits, "pay fixed or receive fixed?"; true exam signal; goal.
- **Chapter 1:** FRA (one period, discounted), IRS (many periods, no principal), swap buyer = fixed payer; worked IRS,
  your-turn IRS, worked FRA; basis, OIS on MIBOR and SORR; FBIL and the 2025 MIBOR change (stale poll trapped);
  market-makers warehouse; MIBOR not bank-only; non-retail vs Modified MIFOR; two-item check.
- **Chapter 2:** recall FBIL; negative gap, the opening answered (pay fixed); the grid; bond-book hedge (pay fixed or
  short IRF); ALM buckets with OBS; IRS vs FRA / IRF vs currency swap for each gap; Top-Management policy; check.
- **Chapter 3:** recall IRS; Marina Motors' dollar loan; currency swap vs IRS; POS / COS / full CCS; natural-hedge
  rule and Tier I / II bar (card); five swap types and the arbitrage trap (card); FX-swap funding worked with Meera and
  Farhan; check.
- **Chapter 4:** a 3×9 FRA buy (interleaves FRA + buyer + rate view); the Modified MIFOR twist.
- **Close:** blank map → four nodes → "you can now" with scope → 6×9 FRA homework (for C09) → options preview → new
  goodbye ("the right to say no").

Every spoken figure matches its card. After the fixes the lesson runs about 14.1 minutes written, 14.9 read aloud.
