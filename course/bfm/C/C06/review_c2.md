# C06 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-06): `script_class.md` c2, `review_c1.md` (0 H · 13 M · 10 L), `numericals.md`, `practice.md`,
  `map_nodes.md`, `voice_class.md` and `voice_page_class.html`, fact sheet `research/bfm/facts/C5.3_C06.md` (repaired ids
  F1–F26 and S1–S14, new F27–F30, F22 marked not taught), the `greetings.md` C06 row (and the whole register), C05 c3
  (locked) N113–N116, C04b c3 (locked) N067a and fact row F34, C05 fact rows F29–F30, C07 c1 N001–N009 and N061–N067,
  `course_plan.md` (B09 before C01/C07), and `git diff origin/main` for all of these.
- **Verdict: ADOPT WITH FIXES** (0 H · 1 M · 8 L). All thirteen c1 Mediums are fixed in what the learner *hears*. Every
  sum re-solves on the basic calculator. The warm-up answers C05's homework (₹103.00) without giving it away and recalls
  C04b's T+1. N008 picks up C05's N115 by name. N088 and N089 hand over exactly to C07's N003–N004 and N007–N008. The
  six dropped and nine shortened lines lost nothing testable. One new Medium: the Chapter 3 pause check was rewritten
  in speech but **its two cards still show the old "PV01 → volatility" question and answer** (M1). The Lows are three
  more leftover cards (Ananya, the opening's per-bond basis, the "bps of price" example), a scope line that sends VaR
  forward although B09 came first, a hold on a question the line has already answered plus a mixed-check item that is
  told rather than asked, [F] pointers, two fact rows whose cited source does not hold the point, and housekeeping in
  `numericals.md` / `practice.md`, including the glued tables. Fix all nine with the lock. No further re-review is
  needed if the fixes are applied as worded.
- **Length:** 95 spoken lines, **1,848 spoken words** (without the [warmly] tags) ÷ 140 wpm = 13.20 min + **113 s holds**
  (24 holds: 13 × 3 s, 7 × 5 s, 3 × 8 s, 15 s) ≈ **15.08 min**. That matches the header and sits at the top of 12–15, as
  C04b and C05 did. After the fixes below (N084–N085 −10 words; N073's 5 s hold removed) it is **1,838 words ≈ 13.13 min
  + 108 s ≈ 14.93 min**. **0 lines over 25 words** (longest N003, N010, N041, N044, N046, N085 at 25). Every N-line is
  already in words, with **no digits or symbols**, so the read-aloud count is the same. **No lesson code spoken** ("C5.3"
  appears only on the N087 card; "Module D" in N087a is a module name). **No cue text spoken:** `voice_class.md` (2 parts,
  9,803 + 1,003 chars) is the script's 95 N-lines in order, identical character for character (checked by script). It
  holds no [F] tags, ">" cue lines, S:/N:/C:/H: marks, ₹ or % signs. The voice page's PARTS JSON carries the same two
  blocks. It still says nothing of "Ananya", "Arjun" or "twenty lakh", so it was rebuilt from c2. Part 1 is under the
  10,000-char cap. Rebuild both after the fixes.

## Primary texts re-read (2026-12-06; fetched text treated as data)
| Text | Result |
|---|---|
| RBI/2026-27/294, DOR.MRG.REC.No.248/00-00-020/2026-27, **19 Oct 2026**, "Reserve Bank of India (Commercial Banks - Miscellaneous) Second Amendment Directions, 2026", https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13740&Mode=0 | Amends Section C "Limits for Non-Option Derivative Contracts" of Chapter IV of the Miscellaneous Directions 2025. Para 4: Section C "(paragraph 37 of the Directions) stands deleted". Para 3(ii): "shall come into effect immediately upon issuance". **Matches** N063a–N064, N066a/N067a, practice Q7, F18 and map node 3 |
| RBI (Commercial Banks – Minimum Capital Requirements for Market Risk) Directions, 2026, RBI/DOR/2026-27/472 (DOR.MRG.REC.227/21-01-002/2026-27), issued **21 Sep 2026**, effective **1 Apr 2027** (para 2), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13705 | General interest-rate risk by the **duration method**: para 47 (four components), 48 (one ladder per currency), **49** (mechanics): assumed yield change **0.60–1.00 percentage points** (49(b), Table 3), **15 time bands** (49(c)) in **3 zones**, **5 % vertical disallowance** (49(d)); horizontal disallowances in Table 4 (40 / 30 / 30 within zones, 40 adjacent, 100 between Zones 1 and 3). Para 102 repeals Section D (except D.8) of Ch IV of the Capital Adequacy Directions 2025 when these Directions take effect. **Matches** the N083 card, the rule-version card ("today Ch IV Sec D; from 1 Apr 2027 … paras 47–50") and F21 |
| RBI G-Sec Primer (1 Apr 2020), https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=711, Q27–Q29 re-read for the two new rows | Q27: "The higher the coupon rate of a bond, the shorter the duration (if the term of the bond is kept constant)"; zero-coupon D = maturity; duration "is the elasticity of the bond's price with respect to interest rates" (D 7 → about 7 % for 1 %). Q27.2 MD (example 1.86 / (1 + 0.09/2) = 1.78). Q27.3 "PV01 describes the actual change in price of a bond if the yield changes by one basis point". Q27.4 convexity. Q29.2 reinvestment risk. Q29.4 "ALM could also be undertaken by matching the duration of the assets and liabilities". **The Primer does not say that a longer maturity lengthens duration or that a higher yield shortens it, and it has no immunisation or "horizon = duration" text** (F29, F30 and F26 cite it for these points: L5) |
| FIMMDA FAQ (S11), https://www.fimmda.org/PageContent.aspx?Iid=NTg= | Never mentions duration or immunisation. The nearest line is about a horizon matching the *term* of the security. F26 cites it for "horizon equal to Macaulay Duration balances the two risks", but the FAQ does not say that (L5) |
| C05 c3 (locked) N113a–N116 and C05 fact rows F29 (clean/dirty, accrued), F30 (30/360) | Homework "seven point two per cent G-sec quotes one-oh-one twenty, ninety days after its coupon. Find its dirty price". Preview "two three-year bonds both yield eight per cent, one with coupons, one with none. Rates jump one per cent: which falls more?" **Matched** by N002–N003 (answer ₹103.00; the card shows no accrued figure until N003) and N008–N011 ("Remember last class's question?"). F27 cites "C05 F30, F31", but F31 is broken-period *accounting*; the rows are F29 and F30 (L4) |
| C04b c3 (locked) N067a and fact row F34 | "Outright G-sec trades settle T plus one" (RBI/2005/459, eff. 24 May 2005). **Matched** by N004–N005 + F28 |
| C07 c1 N002–N008, N061–N067 (unreviewed draft) | Warm-up: "A ten-crore bond has modified duration four point five. Yield rises ten basis points. How much does price fall?" → "Four point five lakh". Story: "By noon, dealer Arjun's open position has lost two crore rupees. Who stops Arjun, and at what number?" Ch 3 teaches the Standardised Duration Method (15 bands, 0.60–1.00 %, 5 % vertical). **Matched** by N088 (₹10 cr, MD 4.5, +10 bps), N089 ("two crore down by noon. Who stops him, and at what number?") and N083 ("which we meet next class"). Notes for C07's review, not this file: C07 N004 should also state the BPV (₹45,000), since C06 asks for it; C07 still says "Phones on silent"; C07 makes Meera a Mid-Office officer at Deccan Bank; C07 N005 calls VaR "our market-risk class earlier", which is right (B09 precedes Module C) |
| `course_plan.md` v4 | B09 (VaR) is a prerequisite of C01 and C07, so learners meet VaR **before** C06. N087a says VaR "waits for the risk module" (L2) |

## Sums re-solved (basic calculator, 8-function, 12 digits)
| Line | Keys (way 1) | Check (way 2) | Result |
|---|---|---|---|
| Warm-up · N002–N003 (C05 homework) | 7.2 × 90 ÷ 360 = 1.8; 101.2 + 1.8 = 103 | 7.2 ÷ 4 = 1.8 (90/360 = a quarter); 101.2 + 1.8 = 103 | **₹103.00** ✓ ("one rupee eighty", "one hundred and three" ✓) |
| Recall · N068–N069 | 1000 × 6 = 6000 | 10000000 × 6 × 0.0001 = 6000 | **₹6,000** ✓ |
| Num 1 · Bond A D · N020–N027 | 8 ÷ 1.08 = 7.40740741; 8 ÷ 1.08 ÷ 1.08 = 6.85871056 × 2 = 13.7174211; 108 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 85.7338820 × 3 = 257.201646; PVs add to 100.000000; t×PV add to 278.326475 ÷ 100 = 2.78326475 | 1 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 0.79383224; 1 − that = 0.20616776; 1.08 ÷ 0.08 = 13.5 × 0.20616776 = 2.78326476 | **D 2.7833 y** ✓ (spoken 7.41 / 6.86 / 13.72 / 85.73 / 257.20 / 278.33 / 2.78 ✓; card 85.7339 × 3 = 257.2017 from the rounded entry ✓) |
| Bond B · N016, N009 card | one cash flow at year 3; price 100 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 79.3832241 | 1 ÷ 1.08 ÷ 1.08 ÷ 1.08 × 100 = 79.383224 | **D 3.0000 y; price ₹79.38** ✓ |
| Num 2 · MD Bond A · N038–N039 | 2.7833 ÷ 1.08 = 2.57712963; 100 − 2.5771 = 97.4229 | 0.20616776 ÷ 0.08 = 2.577097 (par-bond annuity factor) | **MD 2.5771; est. ₹97.42** ✓. Actual at 9 %: 8 ÷ 1.09 + 8 ÷ 1.09 ÷ 1.09 + 108 ÷ 1.09 ÷ 1.09 ÷ 1.09 = **₹97.47** ✓ (N039 card) |
| Bond B MD · N040–N041 | 3 ÷ 1.08 = 2.77777778 | price at 9 %: 100 ÷ 1.09 ÷ 1.09 ÷ 1.09 = 77.2183480 ÷ 79.3832241 = 0.97272880 → −2.73 % actual | **MD 2.7778, est. −2.78 %** ✓ ("two point seven eight … against two point five eight" ✓) |
| **Per-bond point** (opening basis) | B: 79.3832 × 2.7778 % = 2.20509 → **₹2.21**; A: 100 × 2.5771 % = **₹2.58** | actual: B 79.3832 − 77.2183 = ₹2.16; A 100 − 97.4687 = ₹2.53 | per ₹ invested B falls more; **per bond held B falls less** (₹2.21 < ₹2.58). N010 and N041 now say "per cent" and "per rupee invested" ✓; the N041 card does not show this (L1) |
| Num 3 · semi-annual · N043–N047 | 7 ÷ 2 = 3.5 → 1.035; 4.2 ÷ 1.035 = 4.05797101; × 0.4 = 1.62318840 | 4.2 × 2 = 8.4 ÷ 2.07 = 4.05797101; 4.2 × 0.4 = 1.68 ÷ 1.035 = 1.62318841 | **MD 4.0580; −1.6232 %** ✓ (spoken 4.06 / 1.62 ✓); trap 4.2 ÷ 1.07 = 3.92523364 → "three point nine three" ✓ |
| Ch 2 pause Q1 · N050–N051 | 5 × 0.5 = 2.5 (minus × minus) | 5 ÷ 2 = 2.5 | **+2.50 %** ✓ |
| Ch 2 pause Q2 · N052–N053 | 8 ÷ 2 = 4 → 1.04 | n/a | **1.04** ✓ |
| Num 4 · your turn · N059–N061 | 10000000 × 4.5 × 0.0001 = 4500; 4500 × 25 = 112500 | 10000000 × 4.5 % = 450000 ÷ 100 = 4500; 1000 × 4.5 = 4500 (per crore) | **BPV ₹4,500; loss ₹1,12,500** ✓ ("one lakh twelve thousand five hundred" ✓) |
| N062 trap | 10000000 × 4.5 × 0.001 = 45000 | n/a | ten times too big ✓ |
| Ch 3 pause Q1 · N066–N067 | 20000 × 10 = 200000; 40000 × 10 = 400000 | n/a | **₹4,00,000 vs ₹2,00,000** ✓ ("four lakh against two lakh" ✓; cards still old, M1) |
| Num 5 · case Q1–Q2 · N072–N076a | 5 ÷ 10 = 0.5; 3 ÷ 10 = 0.3; 2 ÷ 10 = 0.2; 0.5 × 2.4 = 1.2; 0.3 × 5 = 1.5; 0.2 × 8 = 1.6; + + = 4.3 | 5 × 2.4 = 12; 3 × 5 = 15; 2 × 8 = 16; 43 ÷ 10 = 4.3 | **MD 4.30** ✓ |
| Case Q3 · N077–N078 | 100000000 × 4.3 × 0.0001 = 43000 | 50000000 × 2.4 × 0.0001 = 12000; 30000000 × 5 × 0.0001 = 15000; 20000000 × 8 × 0.0001 = 16000; + + = 43000 | **₹43,000 per bp** ✓ |
| Case Q4 · N079–N080 | 43000 × 30 = 1290000 | 4.3 × 0.3 = 1.29; 100000000 × 1.29 % = 1290000 | **₹12,90,000** ✓ ("twelve lakh ninety thousand" ✓) |
| Case Q5 · N081–N082 | 1.2 + 1.5 + 0.2 × 0.25 (= 0.05) = 2.75 | 8 − 0.25 = 7.75 × 0.2 = 1.55; 4.3 − 1.55 = 2.75 | **2.75** ✓ (a 91-day bill: 91 ÷ 365 ÷ 1.07 ≈ 0.23, "about zero point two five" is fair) |
| Mixed check · N084–N085 | 10 ÷ 2 = 5 → 1.05 | n/a | **1.05** ✓; zero D = 4 y ✓; 1 bp ✓ |
| **Homework · N088** (= C07 N003–N004) | 100000000 × 4.5 × 0.0001 = 45000; 45000 × 10 = 450000 | 1000 × 4.5 × 10 (crore) = 45000; 4.5 × 0.1 = 0.45; 100000000 × 0.45 % = 450000 | **BPV ₹45,000; loss ₹4,50,000** ✓ (C07 N004: "Four point five lakh" ✓) |
| Practice Q1, Q2, Q6, Q7 (no sum) | Q1 (B) zero = maturity [F4]; Q2 (B) 6 % bond longer [F5]; Q6 (B) actual fall smaller [F11]; Q7 (D) cap deleted [F18] | n/a | ✓ |
| Practice Q3 · 2-y 10 % at 10 % | 10 ÷ 1.1 = 9.09090909; 110 ÷ 1.1 ÷ 1.1 = 90.9090909 × 2 = 181.818182; + 9.0909091 = 190.909091 ÷ 100 | 1 ÷ 1.1 ÷ 1.1 = 0.82644628; 1 − that = 0.17355372 × 11 (1.1 ÷ 0.1) = 1.90909092 | **1.9091 y** ✓ |
| Practice Q4 · semi-annual D 5.20, 8 %, ₹102, −50 bps | 5.2 ÷ 1.04 = 5; 5 × 0.5 = 2.5; 102 × 2.5 % = 2.55; 102 + 2.55 = 104.55 | 10.4 ÷ 2.08 = 5; 102 × 1.025 = 104.55 | **MD 5.0000; ₹104.55** ✓ |
| Practice Q5 · ₹5 cr, MD 6.40, +15 bps | 50000000 × 6.4 × 0.0001 = 32000; × 15 = 480000 | 6.4 × 0.15 = 0.96; 50000000 × 0.96 % = 480000 | **₹32,000; ₹4,80,000** ✓ |
| Practice Q8 | as case Q5 | as case Q5 | **(C) 2.75** ✓ |
| **Practice Q9 (new)** · 1-y 8 % semi-annual at 8 % | 4 ÷ 1.04 = 3.84615385; 104 ÷ 1.04 ÷ 1.04 = 96.1538462 × 2 = 192.307692; + 3.8461538 = 196.153846 ÷ 100 = 1.96153846 half-years ÷ 2 = 0.98076923; ÷ 1.04 = 0.94304734 | 1 ÷ 1.04 ÷ 1.04 = 0.92455621; 1 − that = 0.07544379; 1.04 ÷ 0.04 = 26 × 0.07544379 = 1.96153854 ÷ 2 = 0.98076927 | **D 0.9808 y; MD 0.9430** ✓ (practice answer 9 and `numericals.md` P5 ✓) |
| Duration levers (N019a), our own check for F29 (L5) | **Yield**: Bond A at 10 %: 8 ÷ 1.1 = 7.27272727; 8 ÷ 1.1 ÷ 1.1 = 6.61157025 × 2 = 13.2231405; 108 ÷ 1.1 ÷ 1.1 ÷ 1.1 = 81.1419985 × 3 = 243.425996; price 95.0262960; Σ t×PV 263.921863 ÷ 95.026296 = **2.7774** < 2.7833 | **Maturity**: 2-y 8 % at 8 %: 8 ÷ 1.08 = 7.4074074; 108 ÷ 1.08 ÷ 1.08 = 92.5925926 × 2 = 185.185185; (7.4074074 + 185.185185) ÷ 100 = **1.9259** < 2.7833 | higher yield → shorter D ✓; longer maturity → longer D ✓ |

The largest entry is 100,000,000 and the largest result 12,90,000. Everything fits in 12 digits. No step needs a power key:
every discount is a repeated ÷, and the closed-form checks use only ÷, × and −.

## c1 findings → status
| c1 | Status |
|---|---|
| M1 warm-up | **Fixed**: N002 ("Notifications on silent, pen ready…"; 5 s hold; the card asks "dirty price?" and shows no accrued figure), N003 (accrued 1.80, dirty 103 in words, 25 words, [F27]), N004–N005 (C04b T+1, "Keep Meera in mind; she's back today", [F28]). F27 points to the wrong C05 rows (L4) |
| M2 Meera / "last class's question" | **Fixed in speech**: N008 "Remember last class's question? Back to Meera's desk at South Bank", N055, N059, N072, N081; header Story; `numericals.md` Num 5. **The N008 card still reads "Ananya · Chennai · illustrative"** (L1) |
| M3 exam signal | **Fixed** as c1 worded it (N006 + card) |
| M4 greeting / goodbye | **Fixed** as c1 worded it, in the script, the header and `greetings.md` (row "C06 (draft)"). "Lovely", "price can swing", "quiet break", "set the limits" and "measured in years and in rupees" appear nowhere else in the register. "to have you here, everyone" repeats D05's draft greeting "Good to have you here, everyone" (L8, optional) |
| M5 two-decimal readouts | **Fixed**: N022–N027, N038, N040, N046, N047 as c1 worded them; the four-decimal keys stay on the cards |
| M6 length | **Fixed**: N014 and N021 dropped (cards moved to N013 and N020), N063 and N065 dropped, N063a/N064 as worded, N071 and N073 as worded, N074 dropped, holds N075 8 s, N077 5 s, N079 5 s, N081 8 s; header length line on the spoken count with holds. 15.08 min. **N073 still holds 5 s on "Case Q1: weights?" right after saying the weights, and N075 says "Take ten seconds" over an 8 s hold** (L3) |
| M7 per-rupee basis | **Fixed in speech**: N010 "both fall by the same per cent", N041 "Per rupee invested, Bond B falls more…"; the N009 card shows both prices; header "face value ₹100". **The N041 card still reads "Opening settled: Bond B hurts more ✓"** without the basis (L1) |
| M8 PV01 ≠ rate volatility | **Fixed in speech only**: N066 and N067 as c1 worded them. **The N066 card still asks "Higher PV01 → ? volatility" and the N067 card answers "Q1: Higher ✓"** (new M1) |
| M9 duration levers | **Fixed**: N019a (24 words) + card [F29]; map node 1 carries the levers. F29's source does not hold two of the levers (L5). The optional "longest duration" practice stem was not added (L7) |
| M10 immunisation | **Fixed**: N082a (22 words) + card [F30]; map node 4. F30 rests on the IIBF book, which is never a fact source (L5) |
| M11 hand-over to C07 | **Fixed**: N088 / N089 + cards as worded; `numericals.md` homework block with both ways. Both match C07 c1 N003–N004 and N007–N008 |
| M12 rule-version card | **Fixed** as worded; the texts it cites are the ones re-read above |
| M13 fact sheet | **Fixed in substance**: ids F1–F26 in column 1 now match the script; Id column S1–S12; F22 marked "Not taught (unverified)"; F27–F30 added; status "checked c1". Leftovers: header still "[F1]–[F26]"; S13 and S14 duplicate S4 and S2 and have no URL; F6 still leads with the Payments Banks ALM Directions (the Primer Q27.2 is now added beside it: acceptable); F20 cites the superseded Investment Portfolio MD 2023; the worked-items heading still says "dual-verified in Python"; no c2 status line (L4, L5) |
| L1 (c1 #14) 257.2017 | **Fixed** (N025 card, `numericals.md` table 257.2017 / 278.3265) |
| L2 (#15) four nodes | **Fixed** (N086 "the four nodes", N087 names all four; card "Bonds: duration · MD · BPV · portfolio MD") |
| L3 (#16) scope line | **Added** as c1 worded it, but c1's wording sends VaR forward although B09 precedes Module C (new L2) |
| L4 (#17) N083 | **Fixed** (spoken and card as worded). The card cites [F20, F21]; F20 is duration-wise *investment* limits, not the capital method (L4) |
| L5 (#18) practice Q9 / Q7 | **Fixed** (Q9 with answer and `numericals.md` P5; Q7 option D shortened, now the same length as A) |
| L6 (#19) convexity / "bps of price" | **Fixed** (N048 card "MD = first-order measure; convexity = second-order correction"; N047 card adds the book style). The example on N047's card is 0.16 % while the line's answer is 1.62 % (L1) |
| L7 (#20) N039 card | **Fixed** ("actual price at 9 %: ₹97.47 …") |
| L8 (#21) MD not "in years" | **Fixed in the script** (N076, N082, practice Q8 options). `numericals.md` still writes "MD = 2.5771 years", "4.0580 years", "4.3000 years", "2.7500 years", "5.0000 years", and practice Q4/Q5 and answers 4/8 say "years" for MD (L6) |
| L9 (#22) spoken style | **Fixed** ("That's how" in N083; N030 "Five years. Got it? Good, because…") |
| L10 (#23) header and files | **Applied in part**: facts path ✓, "solved two ways on the basic calculator" ✓, "Say it right" ("STRIPS" as "strips"; M-D, P-V-zero-one, B-P-V) ✓, status line ✓, voice files rebuilt from c2 ✓. **Not done: the glued Docs-export tables in `numericals.md` (Num 1, Num 5) and `map_nodes.md` (metadata)**; `practice.md` has no table and reads fine. `review_pending.md` still present (delete at the lock). Judgement and exact fix in L6 |

## Dropped and shortened lines: testable-content check
| Line | What happened | Lost? |
|---|---|---|
| N014 "balance point in years, not a percentage, not a rupee amount" | card "D = balance point (years)" + glow on "years" moved to N013 | no ("in years" is underlined and glowed; MD and BPV units are taught in Ch 2–3) |
| N021 "no power key; divide repeatedly" | keypad "÷ 1.08" moved to the N020 card; N023/N024 say "divide by one point zero eight twice / three times" | no |
| N028 "G-secs pay half-yearly; divide period duration by two" | card on N027 "Semi-annual table: divide period duration by 2 → years" [F3, F23]; practice Q9 and `numericals.md` P5 work a semi-annual table end to end | no (C05 taught the halving of coupon and yield, Sum 2 at 1.04; the ÷ 2 for duration in periods is on a card and drilled in Q9) |
| N063 "a key 2026 rule update" | folded into the N063a card ("Rule update · 19 Oct 2026") | no |
| N065 "PV01 still vital internally; 0.25 % cap gone" | merged into N064 ("P-V-zero-one stays, but under the bank's Board-approved limits") | no |
| N074 weights | stated in N073 ("half, three-tenths and one-fifth") | no (but the Q1 hold is now on an answered question, L3) |
| N007 goal line | "Today: duration, modified duration and B-P-V, all on your basic calculator" | no (goal card keeps D → MD → %ΔP → BPV → Portfolio) |
| N011 "let's build the exact tool…" | cut to "Hold your pick" | no |
| N020 table method | shortened, same data | no |
| N036 MD definition | "approximate per cent price change for a one per cent shift in yield" | no (card keeps "100 bps") |
| N042 semi-annual trap | "for half-yearly G-secs, divide the yield by two inside the bracket" | no |
| N049 convexity limit | "option-free" dropped from speech | no (F11; practice Q6 keeps "option-free"; it does not change the answer to any item) |
| N070 portfolio MD rule | "never a plain average" kept | no |
| N078 BPV check | "twelve, fifteen and sixteen thousand also add to forty-three thousand" | no |
| N080 "notice how fast BPV makes the loss" | cut | no (a comment, not a fact) |

C07 teaches the market-risk duration method in full (C07 c1 N061–N067: Standardised Duration Method, 15 bands, 0.60–1.00 %, 5 % vertical, horizontal), so N083's one-line link is enough here.

## [F] citation check
Every [Fn] in the script was checked against the repaired sheet. The pointers are right:
N003 [F27] · N005 [F28] · N013 [F1, F2] / [F1] · N016 [F4] · N017 [F4, F25] · N019 [F5] · N019a [F29] · N026 [F2] ·
N027 [F3, F23] · N030 [F4, F25] · N031 [F5] · N035 [F6, F7] · N036 [F6, F9] · N037 [F8] · N038 [F7] · N039 [F8] ·
N042 [F7, F23] · N046 [F7] · N047 [F8] · N048–N049 [F10, F11] · N051 [F8] · N053 [F7] · N055 [F6] · N056 [F12, F13] ·
N057–N061 [F14] · N062 [F12] · N064 [F18] / [F16, F18] · N067 [F15] · N067a [F18] · N070 [F19] · N071 [F14, F19] ·
N076a [F19] · N078 [F14, F19] · N080 [F14] · N082 [F19] · N085 [F7] / [F4]. F22 is cited nowhere (correct: not taught).
Wrong or thin pointers (L4):
- N063a card (the *old* 0.25 % cap) cites [F16, F17]; F16 is internal limits. → [F17].
- N083 card (capital duration method) cites [F20, F21]; F20 is duration-wise investment limits. → [F21].
- N082a cites [F30] only; the price-vs-reinvestment balance is F26. → [F26, F30].
- F24 (day count) is now cited nowhere since the old N005 recall was replaced. Leave it as a sister-sheet row, or mark it "C05 row; not cited in C06".
- F27 cites "C05 fact sheet F30, F31"; the rows are F29 (accrued interest, dirty = clean + AI) and F30 (30/360).

## New findings
1. **Medium · Chapter 3 pause cards still carry the old wrong question (N066, N067).** The spoken check was fixed (c1
   M8), but the screen still shows "Ch 3 Check · Q1: Higher PV01 → ? volatility" while the voice asks "two desks, B-P-V
   twenty thousand and forty thousand… Which loses more?". The answer card then shows "Q1: Higher ✓" while the voice
   says "The forty-thousand desk: it loses four lakh against two lakh". The learner reads one question and hears
   another, and the screen still teaches "PV01 = rate volatility", the error c1 M8 removed. Cards only, no words:
   - N066 card: `"Ch 3 Check · Q1: Higher PV01 → ? volatility"` → `"Ch 3 Check · Q1: Desk BPV ₹20,000 vs ₹40,000 · rates +10 bps → which loses more?"`
   - N067 card: `"Q1: Higher ✓" [F15]` → `"Q1: ₹40,000 desk loses ₹4,00,000 vs ₹2,00,000 ✓ · higher BPV = more rupees per bp" [F14, F15]`
2. **Low · three more leftover cards (N008, N041, N047) and one cue typo (N020).**
   - N008 card: `label "Ananya · Chennai · illustrative"` → `label "Meera · South Bank treasury, Chennai · illustrative"`.
   - N041 card: `"Opening settled: Bond B hurts more ✓"` → `"Opening settled: per ₹ invested, the zero falls more ✓ (−2.78 % vs −2.58 %) · per bond held: B ₹79.38 × 2.78 % ≈ ₹2.21 < A ₹2.58"` [F7, F8]. The officer who compares rupee prices then sees why both readings exist.
   - N047 card: `"a 0.16 % price change may be written '16 bps of price' (book style)"` → `"−1.62 % of price may be written '162 bps of price' (book style)"`. It uses the line's own answer, so 0.16 % is not mistaken for it.
   - N020 cue: `1 SS:` → `1 S:`.
3. **Low · scope line sends VaR forward, but learners met it in B09 (N087a).** `course_plan.md` v4 has B09 (VaR) before
   Module C (it is a prerequisite of C01 and C07), and C07 N005 recalls it as "our market-risk class earlier". Same 20 words:
   - N087a → "Value at Risk you met in the risk module; duration gap for the whole balance sheet comes in Module D."
   - Card: `"VaR → risk module · duration gap → Module D"` → `"VaR: done in the risk module (B09) · duration gap → Module D (D06)"`.
4. **Low · holds and the mixed check (N073, N075, N084–N085).**
   - N073: the line says the weights, then the card asks "Case Q1: weights of X, Y, Z?" and holds 5 s. Card → `1 N: "Q1: weights 0.50 · 0.30 · 0.20 ✓"` with **no hold** (−5 s).
   - N075: "Take ten seconds." but `H: 8 s` → "Take eight seconds." (same word count).
   - N084–N085: item two is told, not asked ("a four-year zero-coupon bond has Macaulay duration of four years"). Ask both under the existing 5 s hold (−10 words):
     - N084 → "Mixed check before we close. One: semi-annual, D six, Y-T-M ten per cent. What divides six? Two: a four-year zero's duration?" (21)
     - N085 → "One point zero five, and four years. Three: B-P-V measures a move of how many basis points?" (17)
     - Keep the N084 card; N085 card stays `"1) 1.05 ✓ [F7] · 2) 4 years ✓ [F4]" · "3) BPV = ? bps" · H: 3 s`.
   - Header length line → "Length (c2 fixed): 95 spoken lines, 1,838 spoken words ÷ 140 wpm + 108 s holds ≈ 14.93 min; 0 lines > 25 words."
5. **Low · [F] pointers (script) and fact-sheet ids.**
   - N063a card `[F16, F17]` → `[F17]`; N083 card `[F20, F21]` → `[F21]`; N082a card `[F30]` → `[F26, F30]`.
   - Fact-sheet header "Rows cited as [F1]–[F26]" → "Rows cited as [F1]–[F30] (F22 not taught; F24 a C05 row, not cited in C06)".
   - F27 source "C05 fact sheet F30, F31" → "C05 fact sheet F29, F30".
   - Sources: delete S13 and S14 (they duplicate S4 and S2, which have full URLs and are the ids F21 and F18 cite). In S4's "Read" cell write "FULL; 2026-12-06 re-read c2 (paras 2, 47–49, Tables 3–4, 102)"; in S2's write "FULL; 2026-12-06 re-read c2 (paras 3(ii), 4)".
   - F20: append "**Not taught in C06** (S9 is the superseded 2023 MD; current text is the Commercial Banks – Investment Portfolio Directions 2025, for C07)".
   - Worked-items heading "(our numbers; dual-verified in Python, IIBF 8-function calculator ready)" → "(our numbers; each solved two ways on the IIBF basic calculator, see `course/bfm/C/C06/numericals.md`)".
   - Status: add "2026-12-06: re-checked c2 (`course/bfm/C/C06/review_c2.md`): RBI/2026-27/294 and Market Risk Directions 2026 re-read; F29, F30, F26 re-sourced (the Primer and FIMMDA FAQ do not hold the yield / maturity levers or immunisation); S13, S14 removed as duplicates."
6. **Low · F29, F30 and F26 cite texts that do not hold the point.** The Primer (Q27) gives the coupon lever and
   "duration is the elasticity of the bond's price"; it says nothing on maturity or yield as levers and has no
   immunisation. The FIMMDA FAQ never mentions duration. The IIBF book is never a fact source (CLAUDE.md layer 4). The
   spoken lines are sound finance, so this is a sourcing fix, not a script change:
   - F29 → "Drivers of duration: a higher coupon shortens duration (S1 Q27); duration is the price elasticity to yield, so a longer duration means a bigger price change for the same yield move (S1 Q27, 'a … bond with a duration of 7 years would fall approximately 7 %'). A longer maturity lengthens and a higher yield shortens the duration of an ordinary coupon bond: shown by our own sums in `numericals.md` 'Duration levers check' (Bond A at 10 %: D 2.7774 < 2.7833; 2-year 8 % bond at 8 %: D 1.9259 < 2.7833)."
   - Add to `numericals.md`, after Num 1: "**Duration levers check (N019a, F29).** Yield: Bond A at 10 %: 8 ÷ 1.1 = 7.2727; 8 ÷ 1.1 ÷ 1.1 = 6.6116 × 2 = 13.2231; 108 ÷ 1.1 ÷ 1.1 ÷ 1.1 = 81.1420 × 3 = 243.4260; price 7.2727 + 6.6116 + 81.1420 = 95.0263; Σ t×PV 7.2727 + 13.2231 + 243.4260 = 263.9218 ÷ 95.0263 = **2.7774 y** (< 2.7833 at 8 %). Maturity: 2-year 8 % bond at 8 %: 8 ÷ 1.08 = 7.4074; 108 ÷ 1.08 ÷ 1.08 = 92.5926 × 2 = 185.1852; (7.4074 + 185.1852) ÷ 100 = **1.9259 y** (< 2.7833 for 3 years)."
   - F30 → "Immunisation (a portfolio concept, not an RBI rule; syllabus C5.3, IIBF book §23.3.2 for scope only): hold the portfolio's duration equal to the holding period, so that for a small parallel shift the price change and the change in reinvestment income offset; rebalance as duration drifts with time and yields. Nearest RBI text: S1 Q29.2 (reinvestment risk) and Q29.4 ('ALM could also be undertaken by matching the duration of the assets and liabilities'). No number in this row."
   - F26: source "S1 para 29.1–29.4; S11 FAQs" → "S1 Q29.1–29.2 (price and reinvestment risk); the 'horizon = duration' balance is the concept in F30 (no RBI or FIMMDA text says it)".
7. **Low · `numericals.md` and `map_nodes.md` housekeeping, including the glued tables (c1 L10).** Judgement on the
   tables: they do not touch the video (every figure a learner sees is on a script card), but `numericals.md` is the
   source for the next-gen PDF formula sheet and for the module exam test, and as exported each table cell sits on its
   own line with tab indents. In GitHub's renderer that reads as a loose list of 30 numbers, and the Num 5 BPV column
   cannot be followed. Fix at the lock; the cost is small:
   - Num 1: replace the glued block (from "Year (t)" to the last tab-indented "278.3265") with:
     ```
     | Year (t) | Cash flow (₹) | Keys | PV (₹) | t × PV |
     |---|---|---|---|---|
     | 1 | 8.00 | 8 ÷ 1.08 | 7.4074 | 7.4074 |
     | 2 | 8.00 | 8 ÷ 1.08 ÷ 1.08 | 6.8587 | 13.7174 |
     | 3 | 108.00 | 108 ÷ 1.08 ÷ 1.08 ÷ 1.08 | 85.7339 | 257.2017 |
     | Total | | | 100.0000 | 278.3265 |
     ```
   - Num 5: replace the glued block (from "Asset" to the last "43,000.00") with:
     ```
     | Bond | Market value (₹) | Weight | MD | Weight × MD | BPV (₹) |
     |---|---|---|---|---|---|
     | X | 5,00,00,000 | 0.50 | 2.40 | 1.20 | 12,000 |
     | Y | 3,00,00,000 | 0.30 | 5.00 | 1.50 | 15,000 |
     | Z | 2,00,00,000 | 0.20 | 8.00 | 1.60 | 16,000 |
     | Desk | 10,00,00,000 | 1.00 | | 4.30 | 43,000 |
     ```
   - `map_nodes.md`: replace the glued "Metadata Element / Details" block with:
     ```
     | Item | Details |
     |---|---|
     | Module map | Mind Map C — "The bank's trading desk" |
     | Branch | Branch 6 — Bonds (6 o'clock; shared with C05) |
     | Plan match | Bonds: duration, MD, BPV (`course/bfm/C/plans_C.md` §C06) |
     | Colour code | gold = price · purple = yield/rate (inverse see-saw) |
     ```
   - MD is not in years: in `numericals.md` delete "years" after every MD figure ("2.5771 years" ×2, "2.7778 years", "4.0580 years" ×2, Num 4 "Modified Duration = 4.5000 years", "4.3000 years" ×2, "2.7500 years" ×2, P2 "5.0000 years") and write "MD = 2.5771" etc.; keep "years" after Macaulay D only. In `practice.md`: Q5 stem "Modified Duration is 6.4000 years" → "Modified Duration is 6.40"; answer 4 "(a) MD = 5.0000 years" → "(a) MD = 5.0000"; answer 8 "= 2.7500 years" → "= 2.75".
   - `numericals.md` heading "(c1, 2026-11-24) (c2, 2026-12-06)" → "(c2, 2026-12-06)". Delete the first warm-up block ("Warm-up · Previous class homework recall", whose "Method 2" only subtracts back) and keep the later "Warm-up (N002–N003) · C05 homework" block, moved to the top. "Practice Sums (in C06_practice)" → "Practice sums (`practice.md`)". Renumber P5 → P4 (there is no P4), and in `practice.md` answer 9 "numericals.md P5" → "numericals.md P4".
   - Delete `review_pending.md` at the lock.
8. **Low (optional) · practice has no "longest duration" item although N019a now teaches all three levers.** Add:
   "Q10 · Compare (MCQ). Which bond has the longest Macaulay duration? A) 10-year zero-coupon bond at 8 % B) 10-year 8 % coupon bond at 8 % C) 10-year 8 % coupon bond at 10 % D) 5-year zero-coupon bond."
   Answer: "10. A — a zero's duration equals its maturity (10 years); the coupon bonds are below 10 years, and the one at the higher yield is shorter still; the 5-year zero is 5 years [F4, F5, F29]."
9. **Low (optional) · greeting frame echoes D05's draft.** "Lovely to have you here, everyone" and D05's "Good to have you here, everyone" (and A02's "Good to have you here again") share the frame. C06 comes first, so D05's review can change D05. If it is changed here instead:
   N001 → "[warmly] Lovely to see you all. Last class we priced a bond; today we find out how far that price can swing." ("see you all" appears in C04 as "Nice to see you all again"; "Lovely" is unique.) Update the header and `greetings.md` if applied. At the lock, change the row label "C06 (draft)" → "C06".

## Flow check
The warm-up clears C05's homework (the card asks and the next line answers), reaches back two classes to C04b's T+1,
gives an exam signal that is true for duration and BPV alone, then reopens C05's preview by name at Meera's desk. The
opening vote ("same per cent" vs "zero falls more") is settled at N041 on a stated per-rupee basis. Each chapter opens
with a recall that the next line answers, has a two-item pause check (fix the Ch 3 cards, M1) and ends on a "one thing to
remember" strip. The case runs Q1–Q5 on Meera's desk, and immunisation and the RBI capital link follow. The close runs
mixed check → blank map (four nodes) → reveal and "you can now" → scope → homework → preview → goodbye. The homework and
preview hand over exactly to C07's warm-up and story. Every spoken figure matches its card to two decimals. After the
fixes the lesson runs about 14.9 minutes.
