# C06 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-06): `script_class.md` c1 (98 spoken lines, **1,982 spoken words** without the [warmly] tags;
  **no digits or symbols in the N-lines**, so the written and read-aloud counts are the same; 0 lines over 25 words
  (longest N038, N044, N047, N049, N065, N085 at 25); **no lesson code spoken** ("C5.3" appears only on the N087 card)),
  `numericals.md` (5 sums + homework + 3 practice sums), `practice.md` (8 items), `map_nodes.md`, `voice_class.md` /
  `voice_page_class.html` (built from this unreviewed draft), fact sheet `research/bfm/facts/C5.3_C06.md`, plan §C06
  (`plans_C.md` line 345) and §C07 (opening), `depth/C.md` C5.3, `book_check_B-C-D.md` (Module C), `iibf_book.md` +
  book Unit 23 §23.3.2 (via `book_unit.py C5`), `regulatory_updates.md` rows 66, 106, 117–123, `importance_map.md` +
  `items_tagged.csv` (C-MKTRISK rows), `greetings.md` (all modules), C05 c3 (locked) N001–N008a and N109–N116, C04b c3
  (locked) N067a, C07 c1 N001–N019.
- **Verdict: ADOPT WITH FIXES.** Every sum is right, the four core ideas are taught in a sound order (Macaulay as a
  balance point, MD with the semi-annual trap, BPV with the per-crore shortcut, portfolio MD with a five-question case),
  numbers are already spoken in words, and the one regulatory claim the lesson leans on holds in the primary text
  (para 37 of the Miscellaneous Directions 2025 deleted on 19 Oct 2026 by RBI/2026-27/294; the duration method is in
  the 2026 Market Risk Directions, 15 bands, 0.6–1.0 pp shifts, 5 % vertical disallowance). What fails: the joins
  (a physical "phone on silent" cue; the homework card gives the accrued interest away; the "two to four lessons back"
  recall is last lesson's day count again; the dealer is Ananya, not Meera; C05's preview is not called "last class's
  question"; homework and preview do not hand over to C07's opening); the exam-signal line credits the whole market-risk
  cluster to duration; greeting and goodbye echo the register; the opening answer ignores that Bond B costs ₹79, so
  "falls more" is true only per rupee; a pause question says PV01 measures "rate volatility"; two testable book points
  are missing (what lengthens duration besides coupon; immunisation); four-decimal figures are read aloud; the lesson
  runs **about 16.3 min**; the rule-version card cites texts the lesson does not use and one stale version; the fact
  sheet is shifted by one row as in every Gemini draft. Short re-review c2. **0 H · 13 M · 10 L.**
- **Length:** 1,982 ÷ 140 wpm = 14.16 min + **126 s holds** (24 holds: 15 × 3 s, 3 × 5 s, 4 × 8 s, 2 × 10 s, 15 s —
  counting N002's 8 s and the case's 5 + 10 + 8 + 8 + 10 s) = **16.3 min**, over 12–15. The header's "15.0 min at
  140 wpm" leaves out the holds. M5's two-decimal readouts (about −45 words), M6's cuts (about −150 words, −26 s of
  holds), and the additions in M1, M2, M9, M10, L3 (about +95 words) land at **≈ 1,880 spoken words ≈ 13.4 min + 100 s
  ≈ 15.1 min**. If the built video still runs long, drop N083's first sentence and N030a/N031 (Ch 1 keeps one pause
  question plus the mixed check).

## Primary texts read (2026-12-06)
| Text | Result |
|---|---|
| RBI/2026-27/294, DOR.MRG.REC.No.248/00-00-020/2026-27, **19 Oct 2026**, "Reserve Bank of India (Commercial Banks – Miscellaneous) Second Amendment Directions, 2026", https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13740&Mode=0 | amends Section C "Limits for Non-Option Derivative Contracts", Chapter IV; para 4: **paragraph 37 deleted**; para 3(ii) "come into effect immediately upon issuance"; s. 35A BR Act. **match** N063–N064, N067a, practice Q7 |
| RBI (Commercial Banks – Miscellaneous) Directions, 2025 (RBI/DOR/2025-26/174, 28 Nov 2025, **updated as on 19 Oct 2026**), https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13136 | para 37 reads "[Deleted]", footnote "Deleted with effect from October 19, 2026, vide … Second Amendment Directions, 2026". The deleted text itself is not shown; the 0.25 %-of-net-worth gross PV01 limit comes from RBI/2005-06/267 (28 Dec 2005) via the fact sheet and `regulatory_updates.md` row 123 ("RBI verified"). **match** |
| RBI (Commercial Banks – Minimum Capital Requirements for Market Risk) Directions, 2026 (RBI/DOR/2026-27/472, issued **21 Sep 2026**, effective **1 Apr 2027**), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13705 | para 39 **simplified standardised approach**; general interest-rate risk by the **standardised duration method** (paras 47–50, Tables 3–4): **15 time bands in 3 zones**, assumed yield change **0.6 to 1.0 percentage points**, **5 % vertical disallowance**, horizontal disallowances (Table 4); para 102 repeals Section D of Ch IV of the Capital Adequacy Directions 2025 from 1 Apr 2027 (today's method stays the rule until then). **match** N083 card (but see L4) |
| RBI, "Government Securities Market in India – A Primer" (1 Apr 2020), https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=711 | Q25 day count: **G-secs 30/360, T-Bills Actual/365**; Q27 duration ("Macaulay Duration") = "time taken to recover the initial investment in present value terms", higher coupon → shorter duration, "only a zero coupon bond … duration equal to its maturity"; Box IV worked 2-year 10 % semi-annual bond at 9 %: 3.73 half-years = **1.86 years**; Q27.2 MD = 1.86 / (1 + 0.09/2) = 1.78 (semi-annual divisor), MD as price elasticity; Q27.3 **PV01 = actual price change for one basis point**; Q27.4 convexity: for large rises price falls less, for large falls rises more; Q29.4 ALM by matching asset and liability durations. **match** N005, N013, N016–N019, N028, N035–N037, N042, N048–N049, N056. **Immunisation is not in the Primer** (the book has it, M10) |
| `regulatory_updates.md` rows 66, 106 (market-risk Directions "issued, coming"), 117–121 (MPC 4 Dec 2026: repo 6.00 %, SDF 5.75 %, MSF / Bank Rate 6.25 %; daily CRR 90 % from 1 Dec 2026), 123 (PV01 cap removed) | the script states **no** policy rate and no CRR figure, so nothing stale there; PV01 row **match** |
| `importance_map.md` row C-MKTRISK; `items_tagged.csv` | C-MKTRISK = "Duration, modified duration, BPV, **VaR, stop loss, bond price and yield**": 6/7 cycles, 27 mentions. Duration / MD / BPV rows alone: **Jun 2023** (MD numerical; "Duration Calculation-5 Marks"), **Jul 2024** (BPV), **Jun 2025** (MD; BPV ×2), **Dec 2025** (BPV), **Jun 2026** (duration and MD; MD case ×2; duration case) = **5 of 7 cycles**. N006 overclaims (M3) |
| IIBF book (2023) Unit 23 §23.3.2 (read for depth only; not copied) | YTM recap; Macaulay as PV-weighted life, in years; **longer duration → greater price sensitivity**; zero-coupon D = maturity; portfolio duration as a weighted average; **immunisation: hold portfolio duration equal to the holding period and rebalance as duration drifts with time**; MD = D / (1 + Y) with a 5-bps example; limitations (small changes, non-linear curve), **convexity as the second-order term**; duration gap for the balance sheet. See book check below |
| C04b c3 (locked) N067a | "Outright G-sec trades settle T plus one" (RBI, eff. 24 May 2005), **used for the 2–4-back recall in M1** |
| C07 c1 N001–N009 (unreviewed draft) | warm-up asks "A ten-crore bond has modified duration four point five. Yield rises ten basis points. How much does price fall?" → "Four point five lakh"; opening "By noon, dealer Arjun's open position has lost two crore … Who stops Arjun, and at what number? Some think the dealer decides. Others think Reserve Bank sets it." (plan §C07 opening: "loses Rs 2 crore by noon"). C06's homework and "twenty lakh" preview do not match (M11). C07 also says "Phones on silent" and makes **Meera** a Mid-Office officer at Deccan Bank (note for C07's review) |

## Sums (basic calculator, twice)
| Sum | Way 1 (keys) | Way 2 (keys) | Result |
|---|---|---|---|
| C05 homework (N002–N003) · 7.20 % G-sec, clean 101.20, 90 days, 30/360 | 7.2 × 90 ÷ 360 = 1.8; 101.2 + 1.8 = | 7.2 ÷ 4 = 1.8 (90/360 is a quarter); 101.2 + 1.8 = | **₹103.00** ✓ (AI ₹1.80) |
| Num 1 · Bond A, 3-y, 8 % annual, YTM 8 % (N020–N027) | 8 ÷ 1.08 = 7.40740741; 8 ÷ 1.08 ÷ 1.08 = 6.85871056 × 2 = 13.7174211; 108 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 85.7338820 × 3 = 257.201646; PVs + = 100.000000; t×PV + = 278.326475 ÷ 100 = | 1 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 0.79383224; 1 − that = 0.20616776; 1.08 ÷ 0.08 = 13.5 × 0.20616776 = (par-bond closed form) | **D = 2.7833 y** ✓. Rounding: 85.7339 × 3 = **257.2017**, not 257.2016 as N025 says (L1) |
| Bond B · 3-y zero, 8 % | one cash flow at year 3 | price 100 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 79.3832 (note: **not ₹100**, M7) | **D = 3.0000 y** ✓ |
| Num 2 · MD and %ΔP, Bond A (N038–N039) | 2.7833 ÷ 1.08 = 2.57713; 100 − 2.5771 = 97.4229 | 0.20616776 ÷ 0.08 = 2.57709 (par-bond MD = annuity factor) | **MD 2.5771; est. ₹97.42** ✓. Actual at 9 %: 8 ÷ 1.09 + 8 ÷ 1.09 ÷ 1.09 + 108 ÷ 1.09 ÷ 1.09 ÷ 1.09 = **₹97.47** (fall 2.53 % < 2.58 %, convexity; L7) |
| Bond B MD (N040–N041) | 3 ÷ 1.08 = 2.77778 | price at 9 %: 100 ÷ 1.09 ÷ 1.09 ÷ 1.09 = 77.2183; 77.2183 ÷ 79.3832 = 0.97273 → −2.73 % | **MD 2.7778, −2.78 % est.** ✓; but rupee fall per bond: B 79.38 × 2.78 % = ₹2.21 < A ₹2.58 (M7) |
| Num 3 · semi-annual, D 4.20, YTM 7 %, +40 bps (N043–N047) | 7 ÷ 2 = 3.5 → 1.035; 4.2 ÷ 1.035 = 4.05797; × 0.4 = 1.62319 | 4.2 × 2 = 8.4; 8.4 ÷ 2.07 = 4.05797; 4.2 × 0.4 = 1.68 ÷ 1.035 = 1.62319 | **MD 4.0580; −1.6232 %** ✓; trap 4.2 ÷ 1.07 = **3.9252** ✓ |
| Ch 2 pause Q1 (N050–N051) · MD 5, −50 bps | 5 × 0.5 = 2.5 (sign: minus × minus) | 5 ÷ 2 = 2.5 | **+2.50 %** ✓ |
| Ch 2 pause Q2 (N052–N053) · semi-annual, 8 % | 8 ÷ 2 = 4 → 1.04 | — | **1.04** ✓ |
| Num 4 · your turn, ₹1 cr, MD 4.50, +25 bps (N059–N061) | 10000000 × 4.5 × 0.0001 = 4500; × 25 = 112500 | 10000000 × 4.5 % = 450000 ÷ 100 = 4500; 1000 × 4.5 = 4500 (per-crore shortcut) | **BPV ₹4,500; loss ₹1,12,500** ✓ |
| N062 trap · × 0.001 | 10000000 × 4.5 × 0.001 = 45000 | — | ten times too big ✓ |
| Ch 4 recall (N068–N069) · ₹1 cr, MD 6 | 1000 × 6 = | 10000000 × 6 × 0.0001 = | **₹6,000** ✓ |
| Num 5 · case Q1–Q2 (N072–N076a) | 5 ÷ 10 = 0.5, 3 ÷ 10 = 0.3, 2 ÷ 10 = 0.2; 0.5 × 2.4 = 1.2, 0.3 × 5 = 1.5, 0.2 × 8 = 1.6; + + = | 5 × 2.4 = 12; 3 × 5 = 15; 2 × 8 = 16; 43 ÷ 10 = | **MD 4.30** ✓ |
| Case Q3 (N077–N078) | 100000000 × 4.3 × 0.0001 = 43000 | 50000000 × 2.4 × 0.0001 = 12000; 30000000 × 5 × 0.0001 = 15000; 20000000 × 8 × 0.0001 = 16000; + + = | **₹43,000 per bp** ✓ |
| Case Q4 (N079–N080) · +30 bps | 43000 × 30 = | 100000000 × 1.29 % (4.3 × 0.3 = 1.29) = | **₹12,90,000** ✓ |
| Case Q5 (N081–N082) · Z → 91-d T-Bill, MD 0.25 | 1.2 + 1.5 + 0.2 × 0.25 = 0.05 → 2.75 | 8 − 0.25 = 7.75 × 0.2 = 1.55; 4.3 − 1.55 = | **2.75** ✓ (a 91-day bill's MD is about 0.25: 91 ÷ 365 = 0.2493 ÷ 1.014 ≈ 0.246) |
| Mixed check (N084–N085) · semi-annual D 6, YTM 10 % | 10 ÷ 2 = 5 → 1.05 | (6 ÷ 1.05 = 5.7143, not asked) | **1.05** ✓ |
| C06 homework as drafted (N088) · ₹20 cr, MD 5, +20 bps | 200000000 × 5 × 0.0001 = 100000; × 20 = 2000000 | 1000 × 5 × 20 crore = 100000; 5 × 0.2 = 1 % of 20 crore | **₹1,00,000 per bp; ₹20,00,000** ✓ (replaced in M11) |
| **New homework (M11)** · ₹10 cr, MD 4.5, +10 bps (= C07 N003–N004) | 100000000 × 4.5 × 0.0001 = 45000; × 10 = 450000 | 1000 × 4.5 × 10 crore = 45000; 4.5 × 0.1 = 0.45 % of 10 crore = 450000 | **BPV ₹45,000; loss ₹4,50,000** ✓ |
| Practice Q3 · 2-y 10 % annual at 10 % | 10 ÷ 1.1 = 9.0909; 110 ÷ 1.1 ÷ 1.1 = 90.9091 × 2 = 181.8182; 9.0909 + 181.8182 = 190.9091 ÷ 100 = | 1.1 ÷ 0.1 = 11; 1 ÷ 1.1 ÷ 1.1 = 0.826446; 1 − that = 0.173554 × 11 = | **1.9091 y** ✓ |
| Practice Q4 · semi-annual D 5.20, YTM 8 %, ₹102, −50 bps | 5.2 ÷ 1.04 = 5; 5 × 0.5 = 2.5; 102 × 2.5 % = 2.55; 102 + 2.55 = | 10.4 ÷ 2.08 = 5; 102 × 1.025 = | **MD 5.0000; ₹104.55** ✓ |
| Practice Q5 · ₹5 cr, MD 6.40, +15 bps | 50000000 × 6.4 × 0.0001 = 32000; × 15 = 480000 | 6.4 × 0.15 = 0.96; 50000000 × 0.96 % = | **₹32,000; ₹4,80,000** ✓ |
| Practice Q8 · = case Q5 | as case Q5 | as case Q5 | **2.7500** ✓ |
| **New practice Q9 (L5)** · 1-y 8 % semi-annual at 8 %, ₹100 | 4 ÷ 1.04 = 3.846154; 104 ÷ 1.04 ÷ 1.04 = 96.153846 × 2 = 192.307692; + 3.846154 = 196.153846 ÷ 100 = 1.961538 half-years ÷ 2 = 0.980769 | 1 ÷ 1.04 ÷ 1.04 = 0.924556; 1 − that = 0.075444; 1.04 ÷ 0.04 = 26 × 0.075444 = 1.961538 ÷ 2 = ; MD 0.980769 ÷ 1.04 = 0.943047 | **D 0.9808 y; MD 0.9430** |

All fit 12 digits (largest entry 200,000,000). **None needs a scientific calculator**: discounting is repeated ÷
(N021 says so), and the closed-form checks in `numericals.md` use only ÷, × and −. No convexity sum is set (correct:
the plan has none and the Primer gives no formula).

## Findings
1. **Medium · warm-up: a physical cue, the homework card gives the answer away, and the "few classes back" recall is
   last class's (N002–N005; checklist #2; PLAYBOOK §5b).** "Put your phone on silent" is a physical-room cue
   ("notifications on silent" is the rule). The N002 card shows "Accrued interest ₹1.80", which was the work C05 set
   (C05 N114: clean 101.20, 90 days after the coupon). N003 skips the accrued-interest step. N004–N005 ("What
   day-count convention do Indian dated G-secs use?") is the C05 mixed check (C05 N109–N110), not a recall from two to
   four lessons back. Replace:
   - N002 · "Notifications on silent, pen ready. First, last class's homework: the seven point two per cent G-sec at one-oh-one twenty, ninety days on." Card "Homework: 7.20 % G-sec · clean ₹101.20 · 90 days (30/360) → dirty price?" · H: 5 s
   - N003 · "Accrued interest is seven point two, times ninety, over three-sixty: one rupee eighty. Add it on, and the dirty price is one hundred and three." (25) Card keys "7.2 × 90 ÷ 360 = 1.80 · 101.20 + 1.80 = 103.00 ✓"
   - N004 · "Now reach back two classes, to the settlement pipes. When Meera buys a G-sec outright, on which day does it settle?" Card "Outright G-sec trade settles on T + ?" · H: 3 s
   - N005 · "T plus one, the next working day, through C-C-I-L. Keep Meera in mind; she's back today." Card "Outright G-sec: T+1 (RBI, 24 May 2005) ✓ (C04b)"
   - Header "Holds": N002 hold 8 s → 5 s.
2. **Medium · the story leaves Meera, and C05's preview is not named as last class's question (N008, N055, N059,
   N072, N081; header "Story"; numericals; practice).** C04b and C05 (locked) run on "Meera, South Bank's illustrative
   G-sec dealer in Chennai"; C05 N115 ends "two three-year bonds both yield eight per cent, one with coupons, one with
   none. Rates jump one per cent: which falls more?" C06 opens the same two bonds with a new dealer, Ananya, and never
   says "remember". There is no reason to switch. Replace:
   - N008 · "Remember last class's question? Back to Meera's desk at South Bank. Two three-year bonds sit on her screen, all numbers illustrative." Card "Meera · South Bank treasury, Chennai (illustrative)"
   - N055 · "One hundred basis points, or one per cent. But on a trading desk Meera doesn't lose percentages; she loses rupees."
   - N059 · "Your turn on the calculator. Meera holds one crore market value of a bond with M-D four point five."
   - N072 · "Now a five-question case on Meera's ten-crore G-sec desk. Bond X: five crore, M-D two point four."
   - N081 · "Question five, the twist. Meera swaps Bond Z for a ninety-one-day Treasury Bill with M-D about zero point two five. New portfolio M-D?"
   - Header "Story": "Meera, South Bank's illustrative G-sec dealer in Chennai (continues from C04b–C05) …"; `numericals.md` Num 5 "Ananya's ₹10 crore G-sec desk" → "Meera's".
   - Note for C07's review (not this file): C07 c1 makes Meera a Mid-Office officer at "Deccan Commercial Bank"; rename one of them there.
3. **Medium · exam-signal line credits the whole market-risk cluster to duration (N006; checklist #25).** "Duration and
   B-P-V appeared in six of the last seven exam cycles, with twenty-seven mentions" — 6/7 and 27 are the C-MKTRISK
   cluster, which also holds VaR, stop loss and bond price / yield. Duration, MD or BPV alone: Jun 2023, Jul 2024,
   Jun 2025, Dec 2025, Jun 2026 = five of seven, with case studies in June 2026. Replace:
   - N006 · "Good start. Duration or B-P-V came up in five of the last seven exam cycles, with three case studies in June twenty twenty-six."
   - Card "Recalled: MD / duration Jun 2023 (incl. 5-mark sum), Jun 2025, Jun 2026 (3 cases) · BPV Jul 2024, Jun 2025 ×2, Dec 2025"
4. **Medium · greeting and goodbye echo the register (N001, N090; header; `greetings.md` C06 row; checklist #29).**
   "Hello everyone, glad you could make it…" echoes A22 ("Hello everyone, glad to have you with me") and D07; "Keep
   your calculator close; today we…" repeats the D07b / D05 / D06 frame ("Keep your basic calculator close, because
   today we…"). "Step away from the screen for a bit, and I'll see you in the next class" repeats A22 ("Step away from
   the screen, rest well, and I'll see you…"). Replace (both checked: not in the register):
   - N001 · "[warmly] Lovely to have you here, everyone. Last class we priced a bond; today we find out how far that price can swing."
   - N090 · "[warmly] That's bond risk, measured in years and in rupees. Enjoy a quiet break, and we'll meet the people who set the limits next class."
   - Update the header and `greetings.md` (Module C row C06).
5. **Medium · four-decimal figures read aloud (N022–N027, N038, N040, N046, N047; checklist #28; C03–C05 lesson).**
   "seven point four zero seven four", "eighty-five point seven three three nine", "two hundred and fifty-seven point
   two zero one six", "two seventy-eight point three two six five", "four point zero five eight zero" are hard to hear
   and slow. Say two decimals; the four-decimal keys stay on the cards (as they are). Replace:
   - N022 · "Year one pays eight rupees. Eight divided by one point zero eight: about seven point four one." (card adds "no power key: ÷ 1.08 again and again", see M6)
   - N023 · "Year two pays eight again. Divide by one point zero eight twice: about six point eight six."
   - N023a · "Weight it by two years: about thirteen point seven two."
   - N024 · "Year three pays coupon plus principal, one hundred and eight. Divide by one point zero eight three times: about eighty-five point seven three."
   - N025 · "Weight it by three years: about two hundred fifty-seven point two zero."
   - N026 · "The present values add to one hundred, the price. The weighted column adds to about two seventy-eight point three three; divide by the price."
   - N027 · "Duration: about two point seven eight years. Bond A's coupons pulled its pivot in from three years." (card keeps "2.7833 vs 3.0000")
   - N038 · "Bond A pays once a year, so divide its duration by one point zero eight. Its M-D is about two point five eight."
   - N040 · "And Bond B? Three divided by one point zero eight gives an M-D of about two point seven eight."
   - N046 · "About four point zero six. Watch the trap: divide by one point zero seven instead, and you get three point nine three, which is wrong."
   - N047 · "Yield rises forty basis points. Multiply M-D by zero point four: the price falls about one point six two per cent."
6. **Medium · runs about 16.3 minutes (header; checklist "12–15 min").** 1,982 words ÷ 140 + 126 s holds. Cut, moving
   each fact to a card:
   - Drop N014 (its card "D = balance point (years)" moves to N013) and N021 (its card moves to N022, M5).
   - PV01 block (plan: "one line"): drop N063 and N065; replace N063a / N064 with
     - N063a · "Older notes say R-B-I caps gross P-V-zero-one on rupee derivatives at zero point two five per cent of net worth." Card "OLD: gross PV01 of non-option rupee derivatives ≤ 0.25 % of net worth (2005) ✗"
     - N064 · "That cap was deleted on nineteen October twenty twenty-six. P-V-zero-one stays, but under the bank's Board-approved limits." Card "Misc. Directions 2025 para 37 deleted · RBI/2026-27/294 (19 Oct 2026, immediate) · internal Board limits stay ✓"
   - N071 · "And portfolio B-P-V is simply the sum of each bond's B-P-V, a quick double-check."
   - N073 · "Bond Y: three crore, M-D five. Bond Z: two crore, M-D eight. The weights are half, three-tenths and one-fifth." Drop N074 (card "Weights 0.50 · 0.30 · 0.20"; the question was arithmetic, not duration).
   - Case holds: N075 10 s → 8 s, N077 8 s → 5 s, N079 8 s → 5 s, N081 10 s → 8 s.
   - Header length line: give the spoken count after the fixes, at 140 wpm, with holds.
7. **Medium · the opening is settled in percentage terms only, but the bonds do not cost the same (N009–N011,
   N041; header "Story").** Bond B, a three-year zero at 8 %, costs ₹79.38, not ₹100. Per rupee invested it falls more
   (−2.78 % vs −2.58 %), but per bond held it falls *less* (₹2.21 vs ₹2.58). An officer who compares rupee prices gets
   the "wrong" answer and is told it is right. Say the basis:
   - N010 · "Suddenly, market yields jump one full percentage point. Some of you think both fall by the same per cent, because both mature in three years."
   - N041 · "Remember my opening question? Per rupee invested, Bond B falls more: about two point seven eight per cent, against Bond A's two point five eight." (24) Card "Opening settled: per ₹ invested, zero falls more ✓ (B costs ₹79.38, A ₹100)"
   - Header "Story": "Two three-year bonds, face value ₹100 …" (not "₹100 bonds").
8. **Medium · pause question says PV01 measures interest-rate volatility (N066, N067).** "Does higher P-V-zero-one mean
   higher or lower interest-rate volatility?" PV01 is a position's *price sensitivity* to rates (Primer Q27.3: the price
   change for one basis point); it says nothing about how volatile rates are. A learner who carries "PV01 = rate
   volatility" into a VaR question is misled. Replace:
   - N066 · "Pause check for chapter three. First: two desks, B-P-V twenty thousand and forty thousand. Rates rise ten basis points. Which loses more?" (24) Card "Ch 3 Check · Q1: BPV ₹20,000 vs ₹40,000, +10 bps → who loses more?"
   - N067 · "The forty-thousand desk: it loses four lakh against two lakh, because higher B-P-V means more rupees per basis point." Card "Q1: ₹4,00,000 vs ₹2,00,000 ✓ · higher PV01 = more price sensitivity"
9. **Medium · what lengthens duration is taught only for the coupon (N018–N019, Ch 1; depth: book §23.3.2 "longer
   duration, greater sensitivity").** The classic MCQ asks which bond has the *highest* duration across maturity,
   coupon and yield. The lesson has coupon only; yield (higher YTM → shorter duration, the far cash flows shrink most)
   and maturity (longer → longer, for an ordinary bond) are missing, and "longer duration means a bigger price swing" is
   never said. Add after N019:
   - N019a · "Two more levers: a longer maturity lengthens duration, and a higher yield shortens it. And the longer the duration, the bigger the price swing." (25) Card "D ↑ when: maturity ↑ · coupon ↓ · yield ↓ · Longer D → bigger price change" [F4, F5 + a new fact row, M13] · B: arrows
   - Practice Q2 may stay; add an option-free stem to the mixed check or practice: "Which has the longest duration? 10-y zero at 8 % / 10-y 8 % coupon at 8 % / 10-y 8 % coupon at 10 % / 5-y zero" (answer: 10-y zero).
10. **Medium · immunisation missing (Ch 4; book §23.3.2; fact sheet F26 "holding for a horizon equal to Macaulay
    Duration balances price and reinvestment risk").** The book teaches that a treasurer with a target holding period
    keeps the portfolio's duration equal to it, and rebalances as duration drifts with time. An MCQ on "to immunise a
    two-year holding, the portfolio duration should be…" is unanswerable from the lesson. Add after N082:
    - N082a · "One more use. To protect a two-year holding, keep the portfolio's duration at two years, and rebalance as time shortens it." (22) Card "Immunisation: portfolio D = holding period · price loss ↔ reinvestment gain offset · rebalance as D drifts" [F26]
11. **Medium · the close does not hand over to C07 (N088, N089).** C07's warm-up answers "A ten-crore bond has modified
    duration four point five. Yield rises ten basis points" (₹4.5 lakh) and opens "By noon … lost two crore … Who
    stops Arjun, and at what number? Some think the dealer decides. Others think Reserve Bank" (plan §C07: "loses Rs 2
    crore by noon"). C06 sets a ₹20 crore / MD 5 / 20 bps homework and asks about "twenty lakh". Make C06 set what C07
    answers:
    - N088 · "Tonight's homework: a ten-crore bond has M-D four point five. Yields rise ten basis points. Find its B-P-V and the rupee loss." Card "Homework: ₹10 cr · MD 4.50 · +10 bps → BPV? loss?" (answer ₹45,000 per bp; ₹4,50,000; `numericals.md`: replace the homework block with the keys in the sums table)
    - N089 · "And a question for next class: a dealer's position is two crore down by noon. Who stops him, and at what number?" Card "Next class: ₹2 crore loss by noon · who stops the dealer? the dealer · RBI · the Board?"
    - If C07's review changes its warm-up or opening, re-align these two lines then.
12. **Medium · rule-version card cites texts the lesson does not use, and a stale version (header, N001 card).** It
    lists "RBI Investment Portfolio Directions, 2023 (updated Apr 2025)" (current: Commercial Banks – Investment
    Portfolio Directions 2025, updated 1 Oct 2026, and nothing in C06 rests on it), "RBI IRRBB Guidelines (Feb 2023)"
    (not taught; whether RBI's BCBS-style IRRBB text is final is an open check, `book_check` D-S2) and "BIS SRP98"
    (not taught), and omits the Miscellaneous Directions that para 37 sat in. Replace:
    - Card: "RBI G-Sec Primer (1 Apr 2020), Q25–Q27 · RBI (Commercial Banks – Miscellaneous) Directions 2025, para 37 deleted by Second Amendment Directions 2026 (RBI/2026-27/294, 19 Oct 2026) · Capital Adequacy Directions 2025, Ch IV Sec D (market risk, today) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027; duration method paras 47–50) · as at 31 December 2026"
13. **Medium · fact sheet broken and unchecked (`research/bfm/facts/C5.3_C06.md`).** As in C03–C05: the "#" column
    holds the *next* row's number, so every row is shifted by one (the "time to recover" row is labelled F2 though the
    script cites it as [F1]; the coupon-effect row carries "Points: Modified Duration…" as its id; the PV01-cap-deleted
    row is labelled "Points: Portfolio duration…"; the last row says "Worked items"). The sources table has **no Id
    column**: its "Read" column holds the next source's id ("S2" against the Primer, which the rows cite as S1), and the
    last source's "Read" cell is "Points: Macaulay Duration (C5.3)". The script's [F1]–[F26] are right **once the rows
    are renumbered** (checked all 34 pointers: e.g. N005 [F24] day count, N017 [F4, F25], N042 [F7, F23], N063a
    [F17, F18], N070 [F19], N083 [F20, F21]). Also: F6's MD definition cites the *Payments Banks* ALM Directions
    (cite Primer Q27.2 instead); F22's "ΔEVE > 15 % of Tier 1 = outlier" is not taught and is not verified (drop it or
    mark "not taught, unverified"); "Status: not yet checked". Rebuild with ids matching the script, an Id column
    S1–S12, the primary texts above (para 37 "[Deleted]" with its footnote; Market Risk Directions paras 39, 47–50, 102;
    Primer Q25, Q27–Q27.4, Box IV), new rows for the duration levers (M9), immunisation as taught (M10, book-led, cite
    F26's Primer Q29 for the ALM link), the C05 homework answer and the C04b T+1 recall, and status "checked c1".
14. **Low · N025, N026, `numericals.md` Num 1** · 85.7339 × 3 on the calculator gives **257.2017**, and 7.4074 + 13.7174 + 257.2017 = **278.3265**; the table shows 257.2016 / 278.3264 "(unrounded 278.3265)". Card N025 "85.7339 × 3 = 257.2017"; table row 3 "257.2017", total "278.3265".
15. **Low · map recap counts three nodes but the lesson adds four (N082 "M: map node Portfolio duration", N086, N087, `map_nodes.md`).** N086 · "One basis point. Now the blank map for our bond branch. Say the four nodes aloud from memory before they appear." N087 · "Macaulay duration, modified duration, B-P-V, and portfolio duration. You can now measure a bond's risk in years, in per cent, and in rupees." Card "Bonds: duration · MD · BPV · portfolio MD".
16. **Low · no scope line in the close (checklist #21).** Add N087a · "Value at Risk waits for the risk module, and duration gap for the whole balance sheet comes in Module D." (19)
17. **Low · N083 card** · "Link: RBI duration method for market-risk capital: 15 time bands (3 zones), yield shifts 0.6–1.0 pp, 5 % vertical disallowance · today Capital Adequacy Directions 2025 Ch IV Sec D; from 1 Apr 2027 Market Risk Directions 2026 paras 47–50 · details next class"; N083 · "That's how desks cut risk before a rate hike. R-B-I's market-risk capital uses the same modified-duration idea, which we meet next class."
18. **Low · practice** · add Q9 (semi-annual Macaulay table, the Primer Box IV kind, our numbers): "A 1-year 8 % G-sec with half-yearly coupons yields 8 % (price ₹100). Find Macaulay duration in years and MD." Answer **0.9808 years; MD 0.9430** — "4 ÷ 1.04 = 3.8462; 104 ÷ 1.04 ÷ 1.04 = 96.1538 × 2 = 192.3077; (3.8462 + 192.3077) ÷ 100 = 1.9615 half-years ÷ 2 = 0.9808; 0.9808 ÷ 1.04 = 0.9430". Q7 option D is the only long option and gives itself away: shorten to "D) No regulatory cap; it was deleted in October 2026" and lengthen A–C to match.
19. **Low · N048 card and book's "price in bps"** · add "MD = first-order measure; convexity = second-order correction (book §23.3.2)"; and on N047's card "a price change of 0.12 % may be written '12 bps of price'", so a learner who meets the book's style in an option is not thrown.
20. **Low · N039 card** · add "actual price at 9 %: ₹97.47 (duration says ₹97.42; the curve, convexity, softens the fall)". It makes N048–N049 concrete at no spoken cost.
21. **Low · MD said "in years" (N076, N082; practice Q8 options; `numericals.md`)** · MD is a percentage change per 1 % of yield; the Primer reads it as an elasticity. N076 · "Four point three. Point five times two point four gives one point two; point three times five gives one point five." N082 · "Two point seven five. One point two plus one point five plus zero point zero five." Practice Q8 options "4.30 / 3.55 / 2.75 / 2.55" without "years".
22. **Low · spoken style** · N083 "That is how" → "That's how" (done in L17); N030 and N031 start with the answer only — add a reaction once in Ch 1 ("Five years. Got it? Good, because a zero has one cash flow, at maturity.").
23. **Low · header and files** · "Facts: C06_fact_sheet" → `research/bfm/facts/C5.3_C06.md`; "Sums: … dual-verified in Python" → "every sum solved two ways on the basic calculator"; "Say it right": drop "S-T-R-I-P-S as strips" contradiction (say "strips"), add "M-D", "P-V-zero-one", "B-P-V" as letters ✓; status line; `numericals.md` and `practice.md` are glued Docs-export tables (one cell per line): rebuild as Markdown tables; `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft: rebuild only after the fixes; `review_pending.md` can go at the lock; rule-version card keeps "as at 31 December 2026" (present ✓).

(Lows 14–23 = 10.)

## Examiner: 10 hard MCQs
| # | Question (short) | Answerable? |
|---|---|---|
| 1 | MD of a semi-annual G-sec given Macaulay D and YTM (FP1 Q13 kind) | yes (N042–N046, N052–N053, N084) |
| 2 | Which bond has the longest duration: 10-y zero / 10-y 8 % coupon at 8 % / same at 10 % / 5-y zero | **partly** (coupon and zero yes; yield lever missing) (fix 9) |
| 3 | Portfolio BPV and rupee loss for a +x bps parallel shift (FP1 Q14 kind) | yes (N070–N080) |
| 4 | Macaulay duration of a 7-year STRIP / zero | yes (N016–N017, N029–N030) |
| 5 | Estimated price after a 50-bps fall given MD and price | yes (N050–N051, practice Q4) |
| 6 | For a 200-bps rise, actual fall vs duration estimate (option-free) | yes (N048–N049, practice Q6) |
| 7 | To immunise a 3-year holding period, the portfolio duration should be… | **no** (fix 10) |
| 8 | RBI's regulatory cap on gross PV01 of rupee derivatives as at 31 Dec 2026 | yes (N063–N067a, practice Q7) |
| 9 | Which method does RBI prescribe for general market risk on interest-rate positions; vertical disallowance % | **partly** (N083 card only; taught in C07) (L17) |
| 10 | Macaulay duration in years of a 2-year semi-annual bond from a table (Primer Box IV kind) | **partly** (N028 rule only; no worked semi-annual table) (L18) |

6 yes, 3 partly, 1 no; after fixes 9, 10, L17, L18: 10/10 (Q9 fully with C07).

## Depth coverage
- Plan §C06: four chapters as planned ✓; numericals 4 + case ✓; traps MD = D ÷ (1 + y/n) ✓ (N042), sign ✓ (N037,
  N051), BPV per crore ✓ (N058), PV01 cap gone ✓ (longer than "one line": trimmed in M6); misconceptions "Macaulay used
  for price change" ✓ (N034) and "forget y/2" ✓ (N042, N046); practice 8 (plan 3, no options) ✓; map nodes ✓ (+ portfolio
  node, L15). Plan opening "two bonds, same price" vs the draft's coupon vs zero at the same yield: the draft follows C05's
  locked preview, which is right; fix the per-rupee basis (M7).
- `depth/C.md` C5.3: teachers define duration in one line and solve no sums; "Add to our plan" items are all for B09 (VaR)
  ✓. Our C06 goes beyond ✓.
- `regulatory_updates.md`: PV01 cap removal (row 123) ✓; market-risk Directions "issued, coming" (rows 66, 106) ✓ on the
  card; no policy rate or CRR figure in the lesson, so the 4 Dec 2026 MPC and the 90 % CRR floor do not apply.
- Book check (Unit 23 §23.3.2): YTM recap **covered elsewhere** (C05) ✓; Macaulay as PV-weighted life ✓; in years ✓;
  longer duration → greater sensitivity **missing** (M9); zero-coupon D = maturity ✓; portfolio duration weighted ✓ (the
  book weights by market price as % of face; we weight by market value, which is right); **immunisation missing** (M10);
  MD = D / (1 + Y) ✓ and semi-annual (1 + y/2) ✓ (beyond the book); book's "price change in bps" style (L19); limitations
  (small changes, curve not linear) ✓ (N048–N049); convexity second-order **card** (L19); duration gap **scope line**
  (L16, D06). Book worked kinds: YTM / current yield (C05) and MD × Δy ✓ with our numbers. No stale book point in this
  unit (C-S1–C-S5 belong to other lessons). Book MCQ "yield and price move inversely" ✓ (N037).
- Teaching-method checklist: #1 rule version ✓ after M12, "why it matters" true only after M3, goal ✓ (N007); #2 previous
  lesson ✓ (homework, after M1), 2–4 back **no** (M1); #3 early win ✓ (N003); #4 chapters one idea, about 3–4 min ✓;
  #5 recall openers ✓ (N033, N054, N068); #6 pre-question answered ✓ (N041; "remember" in N008 after M2; basis M7); #7
  names-first cards ✓ (N013, N035, N056); #8 rule in ≤ 25 words before example ✓; #10 misconceptions named and broken ✓
  (N015, N034, N042, N063a); #11 pause checks per chapter ✓ (Ch 3 Q1 wrong concept, M8); #12 mixed check ✓ (N084–N085);
  #13 full → faded → your turn ✓, keys spoken, error lines ✓ (N046, N062); #14 "why" only where the fact sheet gives a
  reason ✓; #17 every spoken number on a card ✓; #20 analogy limit stated ✓ (N048 for the see-saw; the plank's limit is
  the same curve); #21 blank map ✓, scope line **no** (L16), node count (L15); #22 preview after close ✓ but mismatched
  (M11); #24 fact-sheet ids **no** (M13); #25 exam signal **no** (M3); #26 "you / I", no human claim, no "Sir" ✓; #28
  read-aloud: no line over 25 ✓, but four-decimal readouts (M5); #29 greeting / goodbye **no** (M4); #30 confidence
  earned after M9, M10. No lesson code spoken ✓. No stale rate ✓.

## Could not verify
- The deleted text of para 37 of the Miscellaneous Directions 2025 (the page shows "[Deleted]" only); the 0.25 %-of-net-
  worth gross PV01 wording rests on RBI/2005-06/267 as recorded in the fact sheet and `regulatory_updates.md` row 123
  (the 2005 circular was not reopened).
- Market Risk Directions Table 4 horizontal-disallowance percentages (page extraction poor); not taught in C06.
- RBI's IRRBB outlier test (fact sheet F22): not taught; open check D-S2.
