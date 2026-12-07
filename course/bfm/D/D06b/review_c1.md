# D06b c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **106 spoken lines, 1,887 spoken words, holds 82 s**. Longest line 25 words; **0 lines over
    25** ✓. No digits spoken ✓. No lesson codes spoken ✓. **Dashes in 4 lines** (N024, N050, N076, N097). **Greek
    names spoken** ("delta-E-V-E", "delta-N-I-I": N082, N083, N085, N088, N092, N093). **"bps" spoken** (N096, N102).
    Header says "1,887 words … ≈ 14.8 min at 150 wpm" and "12–15 min" (rules now: 140 wpm, 18–20 min).
  - Other files: `numericals.md` (Q1 worked, Q2 your turn, homework), `practice.md` (8 MCQs), `map_nodes.md`,
    `review_pending.md` (Gemini note). `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft:
    **rebuild after the fixes; do not voice them**.
  - Fact sheet `research/bfm/facts/D5.3-D5.5_D06b.md` (F1–F29; export defect, M9).
  - Plan `plans_D.md` §D06b (goal, question kinds, opening "change the book, or hedge it?", misconceptions "perfect zero
    gap" / "PV01 cap still applies", 2×2 matrix, governance ladder, eight v3 additions, verification flag (8)).
  - `syllabus_official.md` D5.3–D5.5; `coverage.csv` rows D5.3, D5.4, D5.5 → D06b ✓ (D5.5 note: D05 one line N110).
  - `depth/D.md` D5.3–D5.5; `iibf_book.md` row 30 and the book's Unit 30 sections 30.7–30.10 (`book_unit.py D5`);
    `book_check_B-C-D.md` D-S2; `importance_map.md` (D-IRR 4/7 cycles; IRRBB named); `regulatory_updates.md` rows 66 /
    106 (Market Risk Directions 2026, effective 1 Apr 2027), 80 (rupee IRD), 123 (PV01 cap deleted), MPC 2–4 Dec 2026
    (repo 6.00 %, SDF 5.75 %, MSF / Bank Rate 6.25 %).
  - Neighbours: **D05 c3** (outlier test N109–N109b, IRRBB "issued, coming" N110, trap "April 2019 ✗" N110a, NMD study
    without the three-year figure); **D06 review_c1** hand-over (homework MDG 2.20, teaser "reshape the book, or hedge
    it?", W reason); D06 draft N096–N098 (being fixed now); D07 draft greeting (greetings.md). Models `D06/review_c1.md`,
    `D05/review_c1.md`, `D05/review_c2.md`. CLAUDE.md (2026-12-07 rules), `lesson_spec.md`, `teaching_method.md`.
- **Tool runs:**
  - `plain_check.py` → **13 to fix**: I-R-R-B-B N006, A-L-C-O N015, H-T-M N018, A-L-M N019, C-M-D N042, M-V-E N053,
    I-R-R N057, R-S-A N071, R-S-L N072, T-G-A N081, D-G-A N081, S-R-E-P N089, N-M-D N098. By eye, more (H1).
  - `template_lines.py` → **14 lines**: N002 ("phone silent"), N010 / N037 / N060 ("Chapter one / two / three."),
    N011 ("Many of you think"), N030 / N053 / N090 ("Pause check. One:"), N034 / N057 / N094 ("Three, the twist"),
    N036 / N059 / N096 ("One thing to remember").
  - `sameness.py --lesson D06b` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py --fresh`: not run (voice files must be rebuilt after the fixes).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The skeleton is right and the facts mostly hold.** Every forthcoming-IRRBB figure I could reach in the primary
    text checks out (INR 250 / 300 / 200 basis points, six named shocks, nineteen buckets, ten years of NMD data, caps
    90 % / 5 y, 70 % / 4.5 y, 50 % / 4 y, ₹7.5 crore small-business line, 15 % of Tier 1 outlier, four SREP actions,
    run-off ΔEVE without own equity, constant balance sheet over rolling twelve months for ΔNII, Board told at least
    semi-annually, quarterly interim returns to RBI DoR from March 2023 for D-SIBs and June 2023 for others,
    implementation date "in due course"). BCBS SRP31 (2024 recalibration, in force 1 Jan 2026): INR 325 / 475 / 225,
    15 % of Tier 1, nineteen buckets ✓. Swap directions and the 2×2 matrix are right. Both sums solve twice.
  - **What stops it locking:** plain words (H1); warm-up does not answer D06's homework and repeats D06's wrong W reason
    (H2); story names and greeting / goodbye (M1); two unconfirmed "in force" figures spoken, one against D05's decision
    (M2); D05 re-taught instead of recalled (M3); the IIBF book's two most examinable lists missing (M4); scenario
    types beyond the six shocks and the Pillar 1 / Pillar 2 split missing (M5); how a pay-fixed swap cuts the gap never
    explained (M6); Chapter 3 at 5.75 min will pass 6 after fixes (M7); template lines (M8); fact-sheet export defect
    (M9); dashes, Greek names, "bps", header (M10).
- **Counts: 2 H · 10 M · 7 L.**

## Length
- **Draft:** 1,887 ÷ 140 = 13.48 min + 82 s = **14.85 min**. Warm-up 1.24 · Ch 1 3.34 · Ch 2 2.96 · Ch 3 5.75 · Close
  1.56 (all < 6, but Ch 3 is at the edge).
- **After fixes** (about +520 words added, −90 cut; holds +20 s): ≈ 2,320 ÷ 140 = 16.57 + 1.70 = **≈ 18.3 min**, inside
  18–20. With M7's split: Ch 3 "Today's rule" ≈ 4.2 min, Ch 4 "What is coming" ≈ 3.4 min. If it passes 20: move N047–N048
  (new-product pre-approval) and N086–N087 (NMD caps, keep the card) to cards first.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **BCBS SRP31** (bis.org, in force 1 Jan 2026, published 16 Jul 2024), full chapter via WebFetch (two passes) | SRP31.12 Board informed "at least semiannually" ✓ (F17); SRP31.15 measurement "sufficiently independent from risk-taking functions" ✓ (F14); SRP31.82 outlier = ΔEVE vs **15 % of Tier 1** ✓; SRP31.90 six shocks named ✓, **INR 325 / 475 / 225** ✓ (F26 reference); SRP31.96 **19 time buckets** ✓; SRP31.109 NMD **past 10 years** ✓; SRP31.112 caps 90 / 5, 70 / 4.5, 50 / 4 ✓. |
| **RBI Final IRRBB Guidelines**, RBI/2022-23/180, 17 Feb 2023 (rbi.org.in returned **HTTP 418**; not worked around). Read as the RBI PDF **re-hosted unchanged on a third-party site** (rvks.in, file "Governance-measurement-and-management-of-Interest-Rate-Risk-in-Banking-Book.pdf", text extracted with pdftotext) and a taxguru reproduction | Para (a): implementation date "will be communicated in due course" ✓; para (b): quarterly Table B disclosures to RBI DoR within two months, **D-SIBs from quarter ended March 2023, other banks June 2023** ✓ (F25); excludes RRBs, SFBs, PBs, LABs ✓; 3.2 Board-approved **risk appetite statement** (not in script, L3); 4 measurement on (a) **internally selected shocks per ICAAP**, (b) **historical and hypothetical stress scenarios**, (c) the six prescribed shocks (M5); 7.5 outlier **> 15 % of Tier 1 under any one of six shocks**, SREP actions (a)–(d) ✓ (F29); 8.2 Board **at least semi-annually** ✓; 8.4 ΔEVE excludes own equity, run-off; ΔNII constant balance sheet, rolling twelve months ✓ (F27); Appendix 1 six shocks and **INR Parallel 250, Short 300, Long 200** ✓ (F26); Appendix 2: 19 buckets ✓, NMD caps **90 / 5, 70 / 4.5, 50 / 4** ✓, small business **up to ₹7.5 crore** treated as retail ✓, **past 10 years** ✓ (F28). FI25 Ch. V (id=13137) itself not opened (418); search extracts say "implementation dates … have not yet been notified" ✓. |
| **ALM Directions 2025** Ch. VII (id=13147) and the 2010 DGA circular (Id=6081) | **Could not open** (HTTP 418). Search extracts (D05 c2's and mine): DGA on top of TGA; per currency ≥ 5 %; banking-book MVE drop > 20 % under 200 bps = outlier ✓ (N067, N069). **Not found in any extract:** "at least three years of data, reviewed in Q1" (F23) and "eleven time buckets" (F23). D05 c2 kept the three-year figure off speech for exactly this reason (M2). |
| **Investment Portfolio framework** (2023 Directions; 2025 consolidation id=13148 not opened, 418) | Search extracts (Business Standard on the 12 Sep 2023 framework; RBI notice pages): HTM sales in a year **> 5 % of opening carrying value need RBI approval** ✓ (F3); reclassification needs **Board plus RBI approval** ✓ (F4). "Department of Supervision" as the approving wing not seen in extracts (card only; fine). |
| **PV01 deletion** RBI/2026-27/294, 19 Oct 2026 | Not re-opened; `regulatory_updates.md` row 123 marks it **RBI verified**; locked C06 teaches it the same way ✓ (N024–N025, N034–N035). |
| **Rupee IRD Directions 2025** (8 Dec 2025, effective 1 Mar 2026, updated 22 Sep 2026) | Not re-opened; same dates in locked C08 / C08b / C09 fact sheets ✓ (N021). |
| **IIBF book** Unit 30 (depth only, never a source): 30.7–30.10 | See "Book check" below: two lists missing (M4), one old date to trap (L4). |

## Numericals (solved twice: basic 8-function calculator keys and a second route)
| Sum | Method 1 (keys) | Method 2 | Result |
|---|---|---|---|
| D06 homework (new, H2) | `4000 ÷ 5000 × 1 =` 0.8; `3 − 0.8 =` 2.2 | (3 × 5,000 − 1 × 4,000) ÷ 5,000 = 11,000 ÷ 5,000 = 2.2 | ✓ **2.20 years** |
| N073–N076 South Bank outlier | `9000 ÷ 10000 × 1.5 =` 1.35; `2.5 − 1.35 =` 1.15; `1.15 × 10000 × 2 %` 230 → −230; `230 ÷ 1000 × 100 =` 23 | ΔRSA `2.5 × 10000 × 2 %` 500, ΔRSL `1.5 × 9000 × 2 %` 270, 500 − 270 = 230 | ✓ −₹230 cr, **23 %** > 20 % → outlier |
| N077 trap | `2.5 − 1.5 =` 1; `1 × 10000 × 2 %` 200; 20 % | — | ✓ 20 % is **not more than** 20 %: the slip hides the outlier ✓ |
| N078–N079 your turn | `0.75 × 10000 × 2 %` 150; `150 ÷ 1000 × 100 =` 15 | 0.75 × 2 % = 1.5 % of 10,000 = 150 | ✓ 15 %, not an outlier |
| Homework N104 → D07 | `24000 × 5 %` 1200; 1,400 > 1,200 | `1400 ÷ 24000 × 100 =` 5.8333 > 5 | ✓ approval needed (₹200 cr over) |
| Practice Q6 | = N073–N076 | — | ✓ (b) |

Sign: with a positive gap and rates up, the change in equity is negative ✓. Key-press note: on most basic calculators
`a × b × 2 %` shows the answer without `=`; N075 says "equals minus two hundred thirty" (the calculator shows 230, the
minus is the reasoning): L1.

## [F] citation check and the fact-sheet defect (M9)
- The script's [F#] follow the sheet's **row order** and each cited row supports its line: N012 [F1], N015 [F2],
  N017–N018 [F3], N019 [F4], N026 [F5], N027–N029 [F5, F6], N021 [F7], N022 [F8], N023 [F9], N024–N025 [F10], N039 [F11],
  N040–N041 [F11, F12], N043 [F13], N045–N046 [F14], N047–N048 [F15], N049 [F16], N050 [F17], N051 [F18], N062 [F19],
  N066–N067 [F20], N070 [F21], N069 [F22], N068 [F23], N080–N081 [F24], N082 [F25], N083–N084 [F26], N085 [F27],
  N086–N087 [F28], N088–N089 [F29] ✓. N003 cites F20 for a reason F20 does not give (H2).
- **Defects in the sheet:**
  1. **Points tables are shifted one cell**: col 1 the point, col 2 its source, col 3 the **next** row's number; the first
     row of each part has no id, so F1 / F11 / F19 are unnumbered and every printed number is one row late.
  2. Part headings ("Points: Controls…", "Points: RBI guidelines…") and "Not in this video" sit in the last cell of F10,
     F18 and F29.
  3. The Sources block is a flat run of cells (one per line), not a table.
  4. F23 "3 years of data, reviewed in Q1" and "11 time buckets" are not confirmed in any text I could reach (M2).
  5. F25 email address: the 2023 circular says cgmicdor@rbi.org.in (sheet: mrgdor@…; FI25 may have changed it; card-free,
     so record only).
  6. Header: "Rows cited as [F1]–[F29]" fine; "Verify at the freeze" item 2 now has an answer for the BCBS side (325 / 475 /
     225 confirmed on bis.org).
- **Repair:**
  1. Rebuild each part as `| # | Testable point | Source |` with F1–F29 in the first cell in the present order (Part 1
     F1–F10, Part 2 F11–F18, Part 3 F19–F29); move the part headings and "Not in this video" out of the tables.
  2. Rebuild Sources as `| Id | Source | URL | Read |`, ids ALM25, FI25, IRRBB23, DGA10, MISC25, PV01DEL, IRD25, INV25,
     SRP31, SRP98, BCBS16, BCBS04 in the first cell of their own rows. IRRBB23 Read column: "2026-12-07 review_c1: RBI
     PDF read via unchanged re-host (rbi.org.in 418): Appendix 1 INR 250/300/200, Appendix 2 caps and ₹7.5 cr, paras 4,
     7.5, 8.2, 8.4, (a)–(b)".
  3. F23: mark "3 years · Q1 · 11 buckets: **not confirmed** (ALM25 not readable, 2026-12-07); not spoken; re-read at the
     freeze".
  4. Add rows: **F30** IRRBB23 para 4 / FI25: internal ICAAP shocks + historical and hypothetical stress + six prescribed
     (M5); **F31** IRRBB23 para 3.2: Board-approved risk appetite statement (L3); **F32 (depth)** book 30.7 reduce-asset /
     reduce-liability sensitivity lists, tolerance limits smaller at the short end (M4); **F33 (depth)** book 30.9 four
     elements of sound IRR management, senior management duties; 30.8 internal-control elements (M4); **F34 (depth,
     trap)** book 30.10.4 "IRRBB from 1 April 2019" ✗ (L4; D05 F-row for N110a); **F35** trading-book interest rate risk
     carries Pillar 1 capital (Capital Adequacy Directions today; Market Risk Directions 2026, issued 21 Sep 2026,
     effective 1 Apr 2027, issued, coming), banking book in Pillar 2 (M5; regulatory_updates rows 66 / 106); **F36** MPC
     2–4 Dec 2026: repo 6.00 %, SDF 5.75 %, MSF / Bank Rate 6.25 % (story card only); **F37 (depth)** W = RSL ÷ RSA can
     exceed one (D06 F34; H2).
  5. Script header: "Facts: D06b_fact_sheet" → `research/bfm/facts/D5.3-D5.5_D06b.md`; "Sums: D06b_numericals /
     Practice: D06b_practice" → `numericals.md` / `practice.md`.

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken before (or without) a full form:** I-R-R-B-B (N006, full form only at N060), A-L-C-O (N015;
  never expanded), H-T-M (N018; "Held-to-maturity" said in N017 but not tied to the letters), A-L-M (N019), A-F-S (card;
  "Available for Sale" spoken ✓), P-V-zero-one (N024; **never explained**), C-E-O / C-M-D (N042), E-a-R / M-V-E (N053;
  N041 says them in full ✓ but not tied to letters), I-R-R (N057), R-S-A / R-S-L (N071–N072), T-G-A / D-G-A (N081),
  S-R-E-P (N089), N-M-D (N098), R-M-C / A-C-B (cards ✓; A-C-B spoken N058 after the full form ✓), "bps" (N096, N102).
  Also unhyphenated letters a voice may read as words: "delta-E-V-E" (H1 + M10).
- **Terms with no plain line:** interest rate swap (plan's prerequisite: "one line on what a swap is"), forward rate
  agreement, interest rate futures, caps / floors / collars / swaptions, basis point, P-V-zero-one, net worth, carrying
  value, marked to market, banking book (vs trading book), liability-sensitive, economic value, Pillar Two / Pillar
  Three, Tier One capital, run-off balance sheet, constant balance sheet, core / non-core deposits, outlier (recall),
  pre-acquisition review, escalation.
- **Header:** no confusion points; the say-it-right block uses the old spelled style ("E-a-R", "AL-co").

**Fix:**
1. Hyphenate short forms in N-lines with the full form at first use (I-R-R-B-B, A-L-C-O, H-T-M, A-F-S, A-L-M, I-R-R,
   R-S-A, R-S-L, M-V-E, E-V-E, N-I-I, D-G-A, N-M-D, S-R-E-P); drop T-G-A, C-E-O, C-M-D, E-a-R, F-R-A, I-R-F and A-C-B from
   speech (say them in words; cards keep letters). "basis points" in full every time. Re-run `plain_check.py` to 0, then
   check by eye.
2. **Header confusion points** (each spoon-fed: picture, steps, one example, the usual wrong answer, a second example):
   - (a) **Earnings view vs value view, and why "zero gap" is impossible**: locking long protects this year's income but
     exposes net worth; staying short does the reverse (N011–N013, N063).
   - (b) **Which swap?** Pay fixed when rates are expected to rise and you are liability-sensitive; receive fixed when
     they are expected to fall and you are asset-sensitive; why a pay-fixed swap shrinks the duration gap (N029–N031,
     N078, N097; M6).
   - (c) **H-T-M can be hedged but not traded**: the five per cent sales line vs the swap that does not taint (N016–N023,
     homework).
   - (d) **In force vs coming**: today two hundred basis points and more than twenty per cent of M-V-E; coming six
     shocks and more than fifteen per cent of Tier One; T-G-A / D-G-A stay until the start date (N064–N069, N080–N096).
   - (e) **Run-off vs constant balance sheet; core vs non-core deposits** (N085–N087, N092–N095).
3. **Replacement / added lines** (each ≤ 25 words; Sahana asks the plain questions):

| Line | Replace with / add |
|---|---|
| N015 | "On the balance sheet, A-L-C-O, the Asset Liability Management Committee, changes the maturity and repricing mix of loans, deposits and investments." |
| N016 | "Sahana asks: can treasury simply sell bonds every month to fix the gap?" (H: 3 s) |
| N017 | "Not from H-T-M, the held-to-maturity basket. Those bonds are kept to collect their interest, carried at amortised cost, not revalued at market prices." |
| N019 | "Bonds the bank may need to sell for asset liability management, A-L-M, go into A-F-S, available for sale. Moving bonds between baskets needs Board and R-B-I approval." (25) |
| N020a (new) | "A swap is a contract to exchange interest on the same notional amount: one side pays a fixed rate, the other a floating rate." |
| N022 | "The tools: swaps, forward rate agreements, interest rate futures on the exchange, and options such as caps, floors, collars and swaptions." (card keeps IRS · FRA · IRF) |
| N022a (new) | "A cap pays you when rates rise above a level; a floor pays when they fall below one. A collar is both together." |
| N024 | "Write this down. Older notes teach a P-V-zero-one cap. P-V-zero-one is the rupee change in value for a one basis point rate move." |
| N024a (new) | "A basis point is one hundredth of one per cent. The old cap kept that figure within a quarter of one per cent of net worth." |
| N041 | "The Board, or its Risk Management Committee, sets limits on earnings at risk, the possible fall in this year's income, and on swings in M-V-E, the market value of equity." (card) — if over 25 words split after "income". |
| N042 | "A-L-C-O, headed by the chief executive or an executive director, runs the strategy day to day and checks that limits are kept." |
| N060 | "R-B-I's rules on I-R-R-B-B, interest rate risk in the banking book. Banking book means loans, deposits and bonds held, not traded." |
| N062 | "I-R-R-B-B is the risk to capital and earnings when rates move against the bank's banking book." |
| N063 | "Two lenses. N-I-I, net interest income, shows this year's earnings. E-V-E, the economic value of equity, shows what net worth is worth at today's rates." |
| N071 | "Let's test it at South Bank. Net worth one thousand crore; rate-sensitive assets, R-S-A, ten thousand crore, average duration two point five years." |
| N072 | "Rate-sensitive liabilities, R-S-L, nine thousand crore, duration one point five years. The shock is two hundred basis points, zero point zero two." |
| N085 | "Two different pictures. For the value change, the book runs off: loans and deposits mature and are not replaced. Own equity stays out." |
| N085a (new) | "For the income change, the book stays the same size: whatever matures is replaced like for like, over a rolling twelve months." |
| N086 | "Savings and current deposits have no maturity. Using ten years of history, the bank splits them into core, the steady part, and non-core." |
| N086a (new) | "Non-core goes into the overnight bucket. Core can be placed longer, but within caps: retail transactional at most ninety per cent, average five years." |
| N088 | "The outlier test tightens: a fall in economic value of more than fifteen per cent of Tier One capital, the bank's core capital, under any of the six shocks." (split if > 25) |
| N089 | "Then, in its yearly supervisory review, S-R-E-P, R-B-I can make the bank raise capital, hedge, tighten its internal limits or improve its controls." |
| N089a (new) | "Pillar Two is that supervisor's review; Pillar Three is what the bank must publish every year." |

### H2 · Warm-up does not answer D06's homework, and repeats D06's wrong reason for the weight (High)
**Lines:** N002–N003 (new recall question; "Because liabilities are usually smaller than assets, so liability duration
must be weighted to the asset base"), N004–N005, N006 (exam signal), N009.
**Problem:** D06 sets homework (R-S-A five thousand, R-S-L four thousand, durations three and one: **M-D-G 2.20 years**)
and ends on "reshape the book, or hedge it?". D06b never answers the homework, so the learner never checks it. The W
reason is wrong: W = RSL ÷ RSA weights each side's duration by its rupees because the gap is per rupee of rate-sensitive
assets; RSL can exceed RSA (the IIBF book's own illustration has W = 1.02), so "liabilities are smaller" teaches a false
rule. D06 review_c1 M3 fixes the same slip there.
**Fix** (keep N004–N005 on the gap sign: a good recall; N006 to a badge):

| Line | Replace with / add |
|---|---|
| N002 | "First, last class's homework. Rate-sensitive assets five thousand crore, liabilities four thousand crore; durations three years and one year." |
| N002a (new) | "What is the modified duration gap?" (H: 8 s) |
| N003 | "Four thousand divided by five thousand is zero point eight. Three minus zero point eight times one: two point two years." (card `4000 ÷ 5000 × 1 = 0.8 · 3 − 0.8 = 2.2` [F37]) |
| N003a (new) | "The weight is there because each duration counts only as much as the rupees behind it. If liabilities were larger, the weight would pass one." |
| N004 | "And from two classes back: if rate-sensitive liabilities exceed rate-sensitive assets, is the one-year gap positive or negative?" (H: 3 s) |
| N005 | keep (with "net interest income" in full) |
| N006 | Cut from speech; exam-signal badge "IRRBB · strategies · controls · PV01 change Oct 2026". |
| N009 | "Hold that choice. By the end you will know both levers, who controls them, and exactly what R-B-I asks today." (no "Hold your view" slot wording) |

Practice / numericals: add the homework answer to `numericals.md` (two routes, table above).

### M1 · Story names, greeting and goodbye (Medium)
**Lines:** header "Story" (Apex Bank, an unnamed woman treasury head), N007–N008, N028–N029, N071, N078; N001; N002
("phone silent"); N106. `numericals.md` Q1–Q2, `practice.md` (illustrative bank: fine), `map_nodes.md`.
**Problem:** Module D's cast is South Bank (treasury floor, Bengaluru), Mr. Venkat (treasury head), Sahana (new officer,
non-banker), rival Coastal Bank. The greeting reuses "Good to have you with me today" (C02b) and the goodbye "That wraps
up…" / "take a breather" (A18, A22, B11, C03); "next class" is a template slot.
**Fix** (checked against `greetings.md`, unused; picks up D06's new goodbye "…Mr. Venkat's next question: reshape the
book, or hedge it?"):
- N001: "[warmly] Hello again, everyone. Mr. Venkat has written two words on the whiteboard, reshape or hedge, and Sahana has already circled both."
- N007: "Back at South Bank. R-B-I raised its repo rate half a per cent in December, to six per cent, and Mr. Venkat expects more." (card: repo 6.00 % · SDF 5.75 % · MSF / Bank Rate 6.25 % (MPC 4 Dec 2026) [F36])
- N007a (new): "South Bank is liability-sensitive: its deposits reprice sooner than its loans. So every rise squeezes its net interest income."
- N008: "He asks the room: do we reshape the balance sheet, or hedge it with derivatives?"
- N028: "Back to South Bank: deposits reprice first, and rates are expected up. Doing nothing cuts net interest income."
- N029: "So Mr. Venkat can use both levers: lengthen fixed deposits, move loans to floating rates, or pay fixed in a swap."
- N106 (goodbye): "[warmly] Reshape or hedge, you can argue both sides now. Mr. Venkat's next puzzle: which profits can a bank really plan on?"
- Rename Apex Bank → South Bank in header, N071, N078, `numericals.md`, `map_nodes.md`; Coastal Bank may appear in a
  practice item. Never reuse Mrs. Nalini, Shanthi Textiles, Meera, Ramesh, Arjun, Raghav, Farhan, Kaveri, Godavari,
  Deccan. Update the D06b row of `greetings.md` (replace "(draft)").

### M2 · Two unconfirmed "in force" figures spoken; one against D05's decision (Medium)
**Lines:** N068 ("eleven time buckets … at least three years of data, reviewed in quarter one"), N098–N099 (mixed check on
the three years), practice Q7, map node 3, F23.
**Problem:** neither figure appears in any extract of ALM25 or the 2010 circular I could reach (rbi.org.in 418); D05 c2
dropped the three-year figure from speech for the same reason. A wrong spoken number costs more than a missing one.
**Fix:**
- N068 → "Savings and current deposits have no fixed maturity, so each bank studies how its customers behave and places them by that study, approved by A-L-C-O."
- N098 → "Pay fixed, receive floating. Two: under today's rules, how does a bank bucket savings deposits that have no maturity?" · N099 → "By its own study of customer behaviour. Now picture our blank mind map: strategies, controls and I-R-R-B-B."
- Practice Q7: rewrite as "who approves the behavioural bucketing" (ALCO / Board) or drop. Map node 3: delete "11 buckets ·
  3-yr NMD study (Q1 review)". If ALM25 paras 266 / 268 are read and confirm, restore on cards only.

### M3 · D05 re-taught instead of recalled (Medium)
**Lines:** N066–N070 (TGA + DGA, 200 basis points, more than twenty per cent, "not an accounting loss": all taught in
D05 N108–N109b), N063.
**Fix:** recall, then add only what is new (the currency rule, banking book):

| Line | Replace with |
|---|---|
| N066 | "You met today's rule two classes back. Rates jump two hundred basis points: what fall in net worth makes R-B-I look closer?" (H: 3 s) |
| N067 | "More than twenty per cent of M-V-E. The test is run on the banking book, and separately for any currency that is five per cent or more of the book." |
| N069 | Cut (folded into N066–N067; keep the card "IN FORCE: 200 bps · banking-book MVE fall > 20 %" [F22]). |
| N070 | keep, shortened: "And that fall is economic, not a loss in the profit and loss account, because these items are not revalued daily." |

### M4 · Book check: the two most examinable lists are missing (Medium)
**Lines:** Chapter 1 (N014–N029), Chapter 2 (N039–N051).
**Problem:** IIBF book 30.7 lists the moves that **reduce asset sensitivity** and **reduce liability sensitivity**; 30.9
lists the **four elements of sound IRR management**. Both turn directly into "which of the following" questions. The
draft has two of the liability moves (N029) and a four-tier ladder, not the four elements. Senior management, the book's
second actor, is folded into A-L-C-O without a line.
**Fix** (our own words; card holds the lists):

| Line | Add |
|---|---|
| N015a | "To cut liability sensitivity: shorten investment maturities, lend more at floating rates and for shorter terms, and take longer deposits." |
| N015b | "To cut asset sensitivity, the mirror: lengthen investments, lend fixed and long, take floating-rate deposits and more short borrowing." (card two columns [F32]) |
| N015c | "And keep gap limits tightest in the nearest time bands, where a mismatch bites first." [F32] |
| N039a | "Sound practice has four elements: Board and senior management oversight, clear policies and limits, measurement and control, and internal controls with independent audit." [F33] |
| N042a | "Senior management keeps the limits, the measuring systems, the reports and the internal controls working, and reviews the policies regularly." [F33] |
Practice: one MCQ "which of these reduces liability sensitivity?" (answer: increase long-term deposits) and one "which is
not one of the four elements?".

### M5 · Scenario types and the Pillar 1 / Pillar 2 split missing (Medium; examiner Q9–Q10)
**Lines:** Chapter 3 / 4 (N080–N089).
**Problem:** RBI's IRRBB text (para 4) asks for **internal shocks under the bank's ICAAP, historical and hypothetical
stress scenarios, and the six prescribed shocks**; the book (30.10.3) and the depth checklist both carry it. The draft
names only the six. The plan's trap "BCBS six shocks vs what RBI requires" also needs the capital split: interest rate
risk in the **trading** book carries Pillar 1 capital; the **banking** book sits in Pillar 2 (book 30.10.2).
**Fix:**
- N083a (new): "Besides the six standard shocks, each bank must run its own shocks under its capital plan, and historical and imagined stress scenarios." [F30]
- N089b (new): "Why Pillar Two? Rate risk in the trading book already carries a capital charge under Pillar One; banking-book rate risk is judged bank by bank." [F35] (card: "Trading book: Pillar 1 market-risk capital · new Market Risk Directions 2026 from 1 Apr 2027 (issued, coming) · Banking book: Pillar 2")

### M6 · How a pay-fixed swap cuts the gap is never explained (Medium)
**Lines:** N029, N078 ("hedges with a pay-fixed swap, cutting modified duration gap to zero point seven five").
**Problem:** a non-banker cannot see why paying fixed helps either the earnings view or the value view; the "your turn"
then rests on faith. This is confusion point (b).
**Fix:**
- N029a (new): "Why pay fixed? South Bank pays a fixed rate and receives a floating one. When rates rise, the floating money coming in rises too."
- N029b (new): "In value terms, paying fixed is like taking a long fixed-rate deposit: it adds liability duration and shrinks the duration gap."
- N078 → "Your turn. Mr. Venkat's pay-fixed swap cuts the modified duration gap to zero point seven five. Find the new fall in M-V-E." (H: 15 s)

### M7 · Chapter 3 will pass six minutes after the fixes (Medium)
**Lines:** N060–N096 (draft 5.75 min; + M3/M5/H1 lines ≈ 7.6 min).
**Fix:** split at N080. **Chapter 3 · "Today's rule, and South Bank's test"** (N060–N079, ≈ 4.2 min) ends with its own
check (use N090–N091 recast, see M8). **Chapter 4 · "The Basel-style rules: issued, coming"** (N080–N096, ≈ 3.4 min)
opens with a recall question and ends with N092–N095. Update the header's chapter list, stable pictures and map node
order.

### M8 · Template lines (Medium)
**Lines** (from `template_lines.py`): N002, N010, N011, N030, N034, N036, N037, N053, N057, N059, N060, N090, N094, N096.
**Fix:** N002 see H2; N060 see H1. Others:

| Line | Replace with |
|---|---|
| N010 | "Start with the levers themselves. What can a bank actually do about a gap?" (title on the card) |
| N011 | "A tempting answer: push the gap to exactly zero and sleep well. Is that possible?" (H: 3 s) |
| N030 | "Try one. A bank whose loans reprice first expects rates to fall. Which side of a swap protects it?" (H: 3 s) |
| N034 | "A harder one. A dealer quotes the quarter-per-cent P-V-zero-one cap as today's rule. Right or wrong?" (H: 3 s) |
| N036 | "So: no bank gets to zero risk; it chooses a trade-off within limits, and the old P-V-zero-one cap is gone." |
| N037 | "Now, who decides all this? Quick recall first: can treasury trade H-T-M bonds to fix its duration?" (H: 3 s) |
| N053 | "Over to you. Who approves the strategy and the limits on earnings at risk and M-V-E?" (H: 3 s) |
| N057 | "A trickier one. Who checks that the auditor reviewing the rate-risk models is fit for the job?" (H: 3 s) |
| N059 | "Board sets strategy and limits, A-L-C-O runs it, an independent team measures, and audit checks the whole system." |
| N090 | "Check yourself. Under the rule in force on thirty-one December twenty twenty-six, when is a bank an outlier?" (H: 3 s) |
| N094 | "Last one, and examiners love it. What are the caps for wholesale deposits with no maturity?" (H: 3 s) |
| N096 | "Today: two hundred basis points and twenty per cent of M-V-E. Coming: six shocks and fifteen per cent of Tier One." |

### M9 · Fact-sheet export defect (Medium)
See the section above: shifted point tables, headings inside cells, flat Sources block, unconfirmed F23 figures; add
F30–F37; fix header file names.

### M10 · Dashes, Greek names, "bps" and header (Medium)
**Lines:** dashes N024, N050, N076, N097; "delta-E-V-E" / "delta-N-I-I" N082, N083, N085, N088, N092, N093; "bps" N096,
N102. Header: 150 wpm / 14.8 min / 12–15 min; old say-it-right style; "Not in this video" lists TGA / NIM "two classes
back" (fine).
**Fix:** no dashes in N-lines (comma or full stop); say "the change in economic value, E-V-E" once, then "the value
change" / "the income change"; "basis points" in full. N082 → "Meanwhile, banks already send R-B-I a quarterly return of
the value change and the income change under these shocks." N076 → "Step four: two hundred thirty divided by one thousand,
times one hundred, is twenty-three per cent. Above twenty: an outlier." N097 → "A mixed check. Deposits reprice first and
rates are expected up: pay fixed or receive fixed?" Rewrite the header in D05 c3's form (status, plan, syllabus, facts
path, rule version, greeting / goodbye, story, confusion points (a)–(e), holds, say it right, not in this video, cue
legend, length at 140 wpm with chapter minutes).

### L1 · Key-press wording (Low)
N075 → "Step three: one point one five, times ten thousand, times two, then the per cent key: two hundred thirty. Equity
falls that much." N079 similarly ("times two, then the per cent key: one hundred fifty").

### L2 · N047 jargon (Low)
N047 → "Three more controls. First, nothing new goes live untested: a new product gets a review and a trial run first."

### L3 · Risk appetite statement (Low)
Card on N040: "Board-approved IRRBB risk appetite statement" [F31] (RBI 2023 para 3.2; book 30.10.3(A)(i)).

### L4 · Book trap: IRRBB start date (Low)
Card on N080: "Some books: IRRBB from 1 Apr 2019 ✗ · still no start date (31 Dec 2026)" [F34]. D05 N110a speaks it; a
card is enough here.

### L5 · Exam-signal line and scope line (Low)
N006 → badge (H2). N103 ("You can now answer questions on…") → card only or shorten to "You can now handle strategy,
control and I-R-R-B-B questions." (no syllabus list spoken).

### L6 · Monthly IRS return (Low)
N050 card "monthly IRS to RBI": frequency not confirmed in any text read (DGA10 / ALM25 blocked). Drop from the card or
mark "check at the freeze"; keep "Board at least semi-annually (forthcoming)" ✓ (RBI 2023 para 8.2).

### L7 · Practice, numericals, map (Low)
- `practice.md`: add the M4 MCQs and one M5 item ("which scenarios besides the six prescribed shocks?"); recast Q7 (M2);
  Q6 option (c) "15 % of MVE" is a fair distractor, keep. Add one apply-to-a-case item: "asset-sensitive bank, rates
  expected to fall: which two actions?" (lengthen investments / receive fixed).
- `numericals.md`: add the D06 homework answer (H2); rename Apex → South Bank; keep both sums.
- `map_nodes.md`: node 1 add the reduce-sensitivity lists; node 2 add the four elements; node 3 split into "today" and
  "coming" (M7), drop the unconfirmed figures (M2), add scenario types and the Pillar 1 / 2 split (M5).
- Delete `review_pending.md` at lock; rebuild voice files; `voice_lint.py --fresh` exit 0; `sync_narration.sh D06b`.

## Book check (IIBF book Unit 30, sections 30.7–30.10; our words only)
| Book sub-point | Decision |
|---|---|
| 30.7 matched book vs aggressive gap widening; full match "neither feasible nor prudent" | Covered (N011–N013, N026–N027) ✓ |
| 30.7 reduce asset / liability sensitivity lists | **Add** (M4) |
| 30.7 tolerance limits smaller in near time bands | **Add** card line (M4 N015c) |
| 30.7 match long assets with non-interest-bearing liabilities; NPAs worsen mismatch | Leave out (minor; one card optional) |
| 30.7 derivatives to build synthetic positions | Covered (N020–N023) ✓ |
| 30.8 internal-control elements (environment, risk identification, control activities, information systems, review); reviews by independent people | Card under N049–N051 (M4 card; optional line) |
| 30.9 four elements of sound practice; Board / senior management roles; reports aggregate + detail; separation of duties | Four elements and senior management **add** (M4); rest covered (N044–N051) ✓ |
| 30.10 NMD behavioural bucketing, standardised approach if not estimated | Covered after M2 (N068) ✓ |
| 30.10.1 IRRBB definition; no trading of banking-book securities | Covered (N062, N016–N018) ✓ |
| 30.10.2 trading-book IRR in Pillar 1 RWA; banking book in Pillar 2; Board decides IRRBB appetite | **Add** (M5, L3) |
| 30.10.3 governance list; measurement on internal, historical / hypothetical and six shocks | Governance covered ✓; scenarios **add** (M5) |
| 30.10.4 "implement from 1 April 2019" | **Trap** card (L4) |
| Book worked examples for these sections | None in 30.7–30.10 (the unit's sums are gap / duration, taught in D05 / D06) ✓ |

## Examiner: ten hard questions (from the syllabus, fact sheet, book and recalled items)
| # | Question | Answerable from D06b c1? | After fixes |
|---|---|---|---|
| 1 | Which reduces liability sensitivity: extend investment maturities / increase long-term deposits / increase fixed-rate lending / increase short-term borrowings? | Partly (N029 has lengthen deposits only) | ✓ (M4) |
| 2 | Which is not one of the four elements of sound IRR management? | ✗ | ✓ (M4) |
| 3 | A bank sells 6 % of opening HTM carrying value in a year, none exempt: allowed without approval? | ✓ | ✓ |
| 4 | Asset-sensitive bank, rates expected to fall: which swap? Does an IRS on an HTM bond change its category? | ✓ | ✓ |
| 5 | MDG 1.6, RSA ₹12,000 cr, net worth ₹900 cr, +200 bps: outlier under today's rule? (1.6 × 12,000 × 2 % = 384; 42.7 %: yes) | ✓ | ✓ |
| 6 | Under RBI's forthcoming IRRBB, the INR parallel / short / long shocks? | ✓ (250 / 300 / 200) | ✓ |
| 7 | Forthcoming outlier test and the SREP actions? | ✓ | ✓ |
| 8 | Wholesale NMD caps; what goes to the overnight bucket? | ✓ | ✓ |
| 9 | Under which Pillar is IRRBB assessed, and how does trading-book rate risk differ? | Partly (Pillar 2 only) | ✓ (M5) |
| 10 | Besides the six prescribed shocks, which scenarios must banks run? | ✗ | ✓ (M5) |
Draft: 6 of 10 fully, 2 partly; after fixes: 10 of 10.

## Hand-over for D07
- **Warm-up must answer D06b's homework**: opening HTM ₹24,000 cr, non-exempt sales ₹1,400 cr → five per cent line
  **₹1,200 cr**, so **RBI approval needed** (₹200 cr over; `24000 × 5 %` 1200, or `1400 ÷ 24000 × 100 =` 5.83 %).
- **Pick up D06b's goodbye**: "which profits can a bank really plan on?" (and N105's teaser: equal profits, one from
  treasury gains in a falling-rate year → core vs one-off income).
- D07 draft greeting "Hello everyone, good to have you with me…" and goodbye "Close the notebook, get some rest, and I
  will see you next class" reuse slots: replace (check `greetings.md`; avoid "tonight", "next class", "That wraps up").
- Cast: South Bank, Mr. Venkat, Sahana, Coastal Bank; Divya (branch manager) and Prakash (Guntur officer) exist from
  D01–D02. Do not reuse Mrs. Nalini, Shanthi Textiles (D06), Meera, Ramesh, Arjun, Raghav, Farhan, Kaveri, Godavari, Deccan.
- If any rate appears: repo 6.00 %, SDF 5.75 %, MSF / Bank Rate 6.25 % (MPC 4 Dec 2026). Pillar 2 / ICAAP is named in
  D06b (M5): D07's economic capital can recall it rather than re-define it.
- Check D07's draft for the same defects found here: plain words (hyphenated short forms with full forms), Greek
  letters spoken, template slots, fact-sheet table shift, 150 wpm header.
