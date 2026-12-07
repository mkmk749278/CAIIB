# D05 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **126 spoken lines, 1,875 spoken words**, **21 holds = 90 s**. Longest line 23 words; **0 lines
    over 25** ✓. No exclamation marks ✓. No lesson codes spoken ✓. **Spoken digits in 44 lines** (N007, N009, N010,
    N014, N015, N020, N027, N032, N034, N044, N046, N048–N056, N061, N062, N066, N071–N074, N076, N077, N079, N084–N091,
    N093, N094, N107, N109, N110, N124). **Dashes in 15 lines** (N006, N033, N044, N055, N061, N064, N068, N076, N089,
    N094, N098, N106, N110, N116, N122). **Symbols spoken**: "ΔNII" (N075), "≥" (N046), "−₹800", "%", "bps", "+₹4.50".
    The header's "0 digits / 150 wpm / 14.9 min" line is wrong on digits and on the rate.
  - Other files: `numericals.md` (sums 1, 2A, 2B, 3, homework, practice checks), `practice.md` (3 numericals, 1 MCQ,
    4 "which risk?"), `map_nodes.md`, `review_pending.md`. `voice_class.md` / `voice_page_class.html` were built from
    this unreviewed draft: rebuild after the fixes. No `claims.csv`.
  - Fact sheet `research/bfm/facts/D5.1-D5.2_D05.md` (32 rows; export defect below).
  - Plan `plans_D.md` §D05 (8 v3 additions; IRRBB and sound practices moved to D06b). `syllabus_official.md` D5.1–D5.5;
    `coverage.csv` D5.1 → D05, D5.2 → D05;D06, **D5.5 → D05** (plan says D06b: L5).
  - `depth/D.md` D1.2 (NIM sum with unrealised interest; denominator conflict), D5.1, D5.2, D5.5, item 10 (NIM
    denominator), item 7 (IRRBB mandatory?); `book_check_B-C-D.md` (D05 **basis-risk NII sum**; **D-S2** IRRBB);
    `iibf_book.md`; book Unit 30 via `book_unit.py D5` and a grep of the book text for "Net Interest Margin".
  - `importance_map.md` (D-IRR 4/7 cycles, 9 items: gap / RSA-RSL, duration gap, NII / NIM, MCLR).
  - `greetings.md` (all modules); neighbours D03 c3 (locked), D04 c1 + `D04/review_c1.md` hand-over (D04 c2 in
    progress: homework ₹600 crore NARCL → ₹90 crore cash / ₹510 crore SRs; preview "rates rise one per cent…"; goodbye
    names Mr. Venkat), D06 draft warm-up (N003–N006), D01b c3 (Mr. Venkat, treasury head, Bengaluru; "IRS two meanings").
  - CLAUDE.md (2026-12-07 rules), `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template"),
    `teaching_method.md` §7.
- **Tool runs:**
  - `plain_check.py` → **0 to fix, a false clean**: the draft writes short forms unhyphenated (IRR, RSA, RSL, NII, NIM,
    ALM, IRS, TGA, DGA, EaR, MVE, IRRBB, SNFA, NPA, IRACP, FD, RBI, MCLR, EBLR), which the tool does not see. By eye,
    none of IRR, RSA, RSL, NII, ALM, IRS, TGA, DGA, MVE, IRRBB, SNFA, MCLR, EBLR is expanded in plain words before use
    (H1).
  - `template_lines.py` → **15 lines**: N001, N002 ("Silence your phone"), N012–N013 ("Some of you think… Others"),
    N031, N039, N060, N068, N098 ("Chapter X check / recall"), N057 ("many of you think"), N067, N097, N118 ("One thing
    to remember"), N092, N113 ("Pause check for Chapter…"). Also N024 "Many think" (not flagged, same slot).
  - `sameness.py --lesson D05` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py --fresh`: not run (voice files must be rebuilt after the fixes).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The content skeleton is right and close to the plan.** All eight v3 additions are present (six sources + net
    interest position risk, "which risk?" set, history line, gap blind spots, EaR, techniques ladder, NIM with NPA
    reversal, denominator trap). Every sum solves twice (table below). The IRACP income-recognition lines (N083, N096)
    match paras 124, 125, 128, 132–133 word for word. TGA + DGA operative, 200 bps / 20 % of MVE outlier, IRRBB
    "issued, coming" agree with what could be confirmed.
  - **What stops it locking:** plain words (H1: about 15 short forms and 30 terms unexplained, no confusion points);
    the warm-up ignores D04's homework and repeats D04 content (M1); story at "Kaveri Commercial Bank" with Meera, both
    taken (M2); no basis-risk sum, which the book check asked for (M3); the NIM trap misdescribes the book (M4); a
    current-deposit contradiction (M5); a vague bucket question (M6); an off-topic, slightly misstated SNFA line (M7);
    template lines (M8); a reused greeting / goodbye (M9); digits, symbols and dashes spoken (M10); fact-sheet export
    defect (M11); length and header (M12).
- **Counts: 1 H · 12 M · 10 L.**
- **Length:**
  - **Draft:** 1,875 ÷ 140 = 13.4 min + 90 s = **14.9 min**. Chapters: warm-up 0.8 · opening 0.5 · 1 sources 2.8 · 2 gap
    3.3 · 3 ΔNII / NIM 3.8 · 4 blind spots / ladder 2.6 · close 1.2 (all < 6 ✓).
  - **After fixes** (about +520 words added, −95 cut; about +15 s holds): ≈ 2,300 ÷ 140 = 16.4 min + 105 s ≈ **18.2
    min**, inside 18–20. Chapter 3 grows to about 4.6 min, Chapter 4 to about 3.8 min. If it passes 20, cut N025
    (automatic vs behavioural, card only) and N065–N066 (five per cent currency rule, card only) first.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025**, RBI/DOR/2025-26/164, "Updated as on October 01, 2026" (copy fetched earlier this session for D04, scratchpad `rbi/iracp.txt`; master page https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13146) | **124** accrual only for standard ✓ (N083). **125** others, "including those guaranteed by Government", cash basis ✓ (N096). **128** NPA, "including … a Government guaranteed account": entire interest accrued and credited in past periods reversed if not realised ✓ (N087, N096). **132–133** reverse by debiting P&L, stop applying, Memorandum account ✓. **58(1)–(2)** Central Government guarantee delays NPA status only until repudiation, "not for the purpose of recognition of income" (a good trap for N095). **139C** SNFA: unrealised interest "from the extinguished exposure pertaining to periods prior to acquisition" not income; reverse by 30 Sep 2027. **139D** realised SNFA income is **non-interest / other income**: it never enters NII, so N084 does not belong in an NII lesson (M7). |
| **RBI ALM Directions 2025** (RBI/DOR/2025-26/163) master page id=13147 and the commercial-bank draft (RE-wise draft id=169) | **Could not open**: the RBI site refused this session's fetches ("Unauthorised Access" / HTTP 418), and the session's permission rules then blocked further attempts; not worked around. Search snippets confirm the structure only (Chapter VII: TGA earnings perspective, DGA economic value perspective; Annex III Return on Interest Rate Sensitivity; Gap = RSA − RSL per bucket). **Not confirmed from the text:** the 11 buckets (F14), "at least three years of data, reviewed in Q1 with ALCO approval" (F16), EaR limit wording (F21). The bucket list matches the 2010 DGA framework as I know it; the three-year rule I cannot place (M5). Re-open at c2 or at the freeze. |
| **RBI DGA circular** DBOD.No.BP.BC.59/21.04.098/2010-11, 4 Nov 2010 (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=6081; via search extract, page itself blocked) | DGA in addition to TGA ✓; residual maturity / repricing buckets, modified duration ✓; **separate per currency where ≥ 5 % of global assets or liabilities** ✓ (N065–N066); Pillar 2: banks whose **banking-book economic value falls by more than 20 % of MVE under a standard 200 bp shock are outliers** ✓ (N109); no such calibration for the whole balance sheet. |
| **RBI IRRBB** (Master Direction id=12456, RBI/2022-23/180) and **Forthcoming Instructions Directions 2025** (id=13137; search extracts only) | Implementation date "will be communicated in due course" / "communicated separately" ✓; no 2026 notification found ✓ ("issued, coming", N110). The DGA circular is to be phased out after IRRBB starts ✓. **15 % of Tier 1** outlier and six shocks: BCBS SRP31 standard; RBI text not re-opened. |
| **BCBS SRP31** (bis.org chapter page; paragraph text not served) | From the standard as known: gap risk (parallel / non-parallel), basis risk, option risk (automatic / behavioural) ✓ (N025); ΔEVE > 15 % of Tier 1 outlier ✓ (N110 card). |
| **IIBF book** (depth only, never a source): Unit 30 via `book_unit.py D5`; grep of the book text | Sources list matches ours incl. net interest position risk ✓. **NIM: the book contradicts itself**: Unit 26.5.2 and its keywords "NIM = Net Interest Income / Average total Assets"; Unit 30.2 "NII divided by Earning Assets"; another unit (line 16621) "average interest earning assets". The draft says "IIBF's standard formula" is total assets and "international texts" use earning assets (M4). Book's **basis-risk sum** (negative gap, unequal rate falls, NII worsens) is the kind the book check asked for: missing (M3). **Stale**: 30.10.4 "draft 2 Feb 2017 … implement from April 1, 2019": becomes a trap card (L3). Book 30.4 "embedded losses" (a cheap old loan now funded dearer): one optional line (L9). |
| RBI Annual Report 2011-12 (savings deposit rate deregulated 25 Oct 2011) | Not re-opened; widely known and consistent ✓ (N015). |

## Numericals (solved twice: basic 8-function calculator keys and a second route)
| Sum | Method 1 (keys) | Method 2 | Result |
|---|---|---|---|
| Sum 1 gap (N048–N055) | `4200 + 1100 + 500 =` 5800; `3600 + 900 + 700 =` 5200; `5800 − 5200 =` 600 | pairs: 600 + 200 − 200 = 600 | ✓ +₹600 cr |
| Trap: current deposits in RSL (N056) | `5200 + 600 =` 5800 → gap 0 | — | ✓ 0 |
| Sum 2A (N071–N073) | `600 × 0.75 % =` 4.5 | 600 × 0.0075 = 4.5 | ✓ +₹4.50 cr |
| Your turn 2B (N074–N076) | `4100 − 4900 =` −800; `800 × 0.5 % =` 4 → −4 | 4100 × 0.5 % − 4900 × 0.5 % = 20.5 − 24.5 = −4 | ✓ −₹4.00 cr |
| Pause Q1 (N093–N094) | `1000 × 0.25 % =` 2.5 → −2.5 | 1000 × −0.0025 | ✓ −₹2.50 cr |
| Sum 3 NIM (N085–N091) | `6000 × 9.5 % =` 570; `2500 × 7.2 % =` 180; `570 + 180 − 30 =` 720; `7500 × 5.4 % =` 405; `1000 × 6.5 % =` 65; `720 − 405 − 65 =` 250; `250 ÷ 10000 × 100 =` 2.5 | 7.20 % − 4.70 % = 2.50 % | ✓ 2.50 % |
| Traps (N091) | `280 ÷ 10000 × 100 =` 2.8; `250 ÷ 8500 × 100 =` 2.9411… | — | ✓ 2.80 % · 2.94 % |
| Homework (N124) | `3200 − 4000 =` −800; `800 × 1 % =` 8 → (−)(−) = +8 | −32 − (−40) = +8 | ✓ +₹8.00 cr |
| Practice Q1 / Q2 / Q3 | `1200 × 0.4 % =` 4.8 → −4.80; (11500 + 12500) ÷ 2 = 12000, 1020 − 45 − 675 = 300, 2.50 %; −450 + 650 = 200 | second routes in numericals.md ✓ | ✓ |
| **New (M1)** D04 homework | `600 × 15 % =` 90; `600 − 90 =` 510 | `600 × 85 % =` 510 | ₹90 cr cash · ₹510 cr SRs |
| **New (M3)** basis sum | gap `500 − 600 =` −100; gap view `100 × 1 % =` 1 → +1; actual `500 × 1 % =` 5, `600 × 0.5 % =` 3, `3 − 5 =` −2 | income −5, expense −3 → NII −2 | NII **falls ₹2 cr** (gap says +₹1 cr) |

## [F] citation check and the fact-sheet defect (M11)
- The script's [F#] match the sheet's row order and each cited row supports its line (N014–N015 [F1], N016 [F2], N017
  [F3], N019–N030 [F4]–[F10], N025 [F6, F11], N042–N046 [F12]–[F16], N047–N064 [F17]–[F18], N066 [F19], N070–N077
  [F20], N078–N081 [F22]–[F24], N083 [F25], N084 [F26], N100–N104 [F27], N105–N108 [F21, F28], N109 [F31], N110 [F32],
  N111 [F29], N112 [F30]) ✓. Not cited anywhere: F11 alone, fine.
- **Defects in the sheet:**
  1. The Sources table's last row swallows the heading "Points — Part 1…" as a table row.
  2. **Part 1 (F1–F11) is not a table**: tab-indented loose lines (id, text, source on three lines each).
  3. **Part 3 (F20–F26) is shifted one cell**: its header row reads "| Points — Part 3 … | # | Testable point |", the
     next row "| Source |  | F20 |", and every following row holds a point and its source, then the **next** row's id
     in the last cell. So the id printed at the end of a row belongs to the row below (the "Change in NII" text is F20,
     not F21). The F26 (SNFA) row swallows the heading "Points — Part 4…".
  4. "Not in this video" sits inside the Part 4 table as a row.
  5. F5's SRP31 link reads `www.bis.org.in` (should be `www.bis.org`).
  6. Header says "Deep Research (D05_deep_research_report)": no such file in the repo; drop or name the Drive path.
- **Repair:**
  1. Rebuild Part 1 as `| # | Testable point | Source |` rows F1–F11.
  2. In Part 3, put each id in the first cell of its own row (F20 "Change in NII" … F26 "SNFA"), delete the stray
     "| Source |  | F20 |" row, and restore the header `| # | Testable point | Source |`.
  3. Move the "Points — Part 1", "Points — Part 4" headings and "Not in this video" out of the tables.
  4. Fix the bis.org link; script header "Facts: D05_fact_sheet" → `research/bfm/facts/D5.1-D5.2_D05.md`, "D05_numericals
     / practice / map_nodes" → `numericals.md` / `practice.md` / `map_nodes.md`.
  5. Re-verify and record in the Read column: F14 (11 buckets) and F16 (three years of data, Q1 review, ALCO) from the
     ALM Directions 2025 text; if F16's figure cannot be found, delete it from F16 (M5).
  6. Add rows: **F33** IRACP 58(1)–(2) (Central Government guarantee delays NPA status, not income recognition);
     **F34** IRACP 139D (realised SNFA income is other income, outside NII) if any SNFA line survives (M7); **F35** DGA10
     outlier wording "economic value of the banking book declines by more than 20 % of the MVE … 200 basis points";
     **F36 (depth note, not a source)** book conflict on NIM: Unit 26.5.2 total assets vs Unit 30.2 earning assets (M4);
     **F37 (trap)** book 30.10.4 "IRRBB from 1 April 2019" ✗, still not in force at 31 Dec 2026 (L3).

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken before any full form** (unhyphenated, so `plain_check.py` missed them): IRR (N014 card only;
  spoken first N016 as "Interest rate risk is…" without saying IRR stands for it, then "IRR" throughout), RBI, NII
  (N007, never expanded), NIM (N007; expanded only at N078), RSA / RSL (N047 expands, but N041–N046 use them first),
  ALM (N009), IRS (N044; and in D01b "IRS" also meant interest rate swap), TGA (N109), DGA (N108–N109), EaR (N106 before
  N107), MVE (N108), IRRBB (N110), SNFA (N084), NPA (N082), IRACP (N083), FD (N020), T-Bill (N022), MCLR, EBLR (N125),
  bps (N071).
- **Terms with no plain line:** reprice / repricing; rate sensitive; administered rate; deregulation; benchmark / index;
  yield curve (steepen, flatten); coupon; prepay; caps and floors; banking book vs trading book; call money; residual
  maturity; time bucket; behavioural study; asset-sensitive / liability-sensitive; basis point; accrued / unrealised
  interest; average total assets (opening + closing ÷ 2); earning assets; economic value, market value of equity /
  net worth; Pillar 2; outlier; shock; Tier 1; simulation (static / dynamic); Board-approved limit.
- **Header:** no confusion points; say-it-right list asks for "I-R-R", "R-S-A" etc. while the script writes plain
  letters; "E-a-R as earnings at risk".

**Problem:** `lesson_spec.md` "Plain words for a non-banker" (owner, 2026-12-07): the full form with every short form
and one plain line with every term, the first time; 3–5 confusion points in the header, each spoon-fed. Sahana is the
natural voice for these questions (D01b–D04).

**Fix:**
1. Write short forms hyphenated in N-lines (I-R-R, R-S-A, R-S-L, N-I-I, N-I-M, A-L-M, T-G-A, D-G-A, M-V-E, N-P-A,
   R-B-I, I-R-R-B-B) so the tool sees them; EaR spoken as "earnings at risk" every time; drop IRACP and SNFA from
   speech; "fixed deposits", "Treasury Bills" in full. Re-run `plain_check.py` until 0 and check by eye.
2. **Header confusion points** (each spoon-fed with a picture, steps, one example, the usual wrong answer, a second
   example):
   - (a) **A positive gap is not "good"**: it wins only when rates rise (2 × 2 sign matrix N058; examples N059, N069,
     N093).
   - (b) **What goes into the gap**: only what reprices inside the period; cash, current deposits, capital, fixed
     assets stay out; place by the earlier of maturity or next reset (N043–N056, N061–N062).
   - (c) **Signs and per cent keys in ΔN-I-I**: two minuses make a plus; fifty basis points is zero point five per
     cent, not fifty (N072–N077, homework).
   - (d) **N-I-M**: reverse the unrealised N-P-A interest first; divide by average total assets, not earning assets
     (N082–N091).
   - (e) **Gap vs basis risk**: the same gap can lose money when rates move by unequal amounts (new M3 sum).
3. **Replacement / added lines** (each ≤ 25 words; numbers in words; cards may keep IRR, NII, ΔNII):

| Line | Replace with / add |
|---|---|
| N014 | "Until the early nineteen-nineties, R-B-I fixed most interest rates itself. Banks had little rate risk, because rates hardly moved." [F1] |
| N015 | "Then rates were freed step by step, mostly by nineteen ninety-seven; the savings deposit rate, last of all, in October twenty eleven." [F1] · card keeps "25 Oct 2011" |
| N016 | "So a new risk arrived. I-R-R, interest rate risk, is the chance that a change in market rates hurts a bank's profit or net worth." [F2] |
| N016a (new) | "Profit here means N-I-I, net interest income: interest earned on loans and investments, minus interest paid on deposits and borrowings." [F22] |
| N016b (new) | "Sahana asks what repricing means. It is the day a loan's or deposit's rate changes: at maturity, or at a reset date in the contract." [F13] |
| N017 | "The trading book holds bonds bought to sell soon, so price matters most. The banking book holds loans and deposits kept to maturity." [F3] |
| N017a (new) | "For the banking book, two things matter: this year's interest income, and the long-run value of the bank's net worth." [F3, F28] |
| N021 | "Second, basis risk. Two items of the same period follow different outside rates, called benchmarks, and those benchmarks move by different amounts." [F5] |
| N022 | "Say loans follow the Treasury Bill rate and deposits follow R-B-I's repo rate. Bill rates rise a little, repo much more: the margin shrinks." [F5] · card "Loans: T-Bill +0.40 % · Deposits: repo +0.70 % → margin −0.30 %" |
| N023 | "Third, embedded option risk. Customers hold hidden choices: borrowers repay early when rates fall; depositors break fixed deposits when rates rise." [F6] |
| N024 | "And they use those choices only when it suits them, so every time, it costs the bank." [F6] (replaces "Many think…") |
| N025 | "Basel's rules call caps and floors written into a contract automatic options, and customer habits like early repayment behavioural options." [F6, F11] · card "cap = rate ceiling · floor = rate minimum" |
| N026 | "Fourth, yield curve risk. The yield curve is the line of rates by period: overnight, three months, one year, five years and longer." [F7] |
| N026a (new) | "When short and long rates move differently, the curve flattens or steepens, and a bank that borrows short and lends long feels it." [F7] |
| N028 | "Fifth, price risk. A bond's price falls when market yields rise, so selling a bond early after a rise locks in a loss." [F8] |
| N029 | "Sixth, reinvestment risk. When a loan or a bond's yearly interest, its coupon, comes back, the bank may have to lend it again at a lower rate." [F9] · 25 words; split after "back" if the count tool says 26 |
| N041 | "Now we measure the first source, the mismatch. R-B-I's main tool for this year's profit is traditional gap analysis, T-G-A." [F13, F28] |
| N042 | "An asset or liability is rate sensitive in a period if it matures, pays back principal, resets its rate, or can be withdrawn early in that period." [F12] · 27 words: split after "principal" |
| N044 | "Banks sort them into R-B-I's interest rate sensitivity statement: ten time buckets from one day to over fifteen years, plus a non-sensitive column." [F14] |
| N044a (new) | "Careful: here I-R-S means interest rate sensitivity, not the interest rate swap from Mr. Venkat's earlier class." [F14] |
| N047 | "Write this down. R-S-A, rate sensitive assets; R-S-L, rate sensitive liabilities. The repricing gap is R-S-A minus R-S-L." [F17] |
| N058a (new) | "A positive gap is called asset-sensitive: assets reprice first. A negative gap is liability-sensitive: deposits and borrowings reprice first." [F17] |
| N070 | "Now turn the gap into rupees. The change in N-I-I equals the gap times the change in rate." [F20] |
| N071 | "A basis point is one hundredth of a per cent. South Bank's gap is plus six hundred crore; rates rise seventy-five basis points." [F20] |
| N078 | "Next, N-I-M, net interest margin: N-I-I as a percentage of the bank's average total assets." [F22, F23] |
| N078a (new) | "Average total assets means this year's opening total plus closing total, divided by two." [F23] |
| N082 | "Now the exam's favourite twist. When a loan becomes an N-P-A, a non-performing asset, interest booked but never received must come back out." [F25] |
| N083 | "Accrual means interest booked as earned before the cash arrives. It is allowed only on standard loans; on an N-P-A, income counts only when paid." [F25] |
| N106 | "The earnings view watches this year's N-I-I and N-I-M, using gap analysis and earnings at risk." [F21, F28] |
| N107 | "Earnings at risk is how much N-I-I could fall over a year if rates move against the bank. The Board sets a limit on it." [F21] |
| N108 | "The economic value view watches M-V-E, the market value of equity: what the bank's net worth is worth at today's rates. Its tool is duration gap analysis, D-G-A." [F28] · 29 words: split after "rates" |
| N112 | "Simulation means computer models of future rates. Static simulation uses today's balance sheet; dynamic adds future rate paths, curve shapes and new business." [F30] |
| N125 | see M9 |

### M1 · Warm-up ignores D04's homework and preview; its recalls repeat D04 (Medium)
**Lines:** N002–N008.

**Problem:** D04 ends with homework N097 (NARCL buys a ₹600 crore pool: cash and security receipts?) and preview N098
("rates rise one per cent tomorrow. Why does one bank's profit jump while an identical-sized bank's profit falls?").
D05 answers neither. N003–N004 re-teach D04's interest suspense; N005–N006 ask whether deposits are a liability (not a
real retrieval for this lesson). Teaching method §7 #2. D04 c2's goodbye hands over to Mr. Venkat.

**Fix (confirm D04 c2's final homework and preview wording before writing):**
- N002: "First, last class's homework. N-A-R-C-L buys a pool of bad loans for six hundred crore. How much arrives as cash?" · H: 3 s
- N003: "Fifteen per cent in cash. Key in six hundred, times, fifteen, per cent: ninety crore." · card "600 × 15 % = 90" [D04 F33]
- N004: "The other eighty-five per cent comes as security receipts: six hundred minus ninety, five hundred ten crore, paid only as the loans recover." · card "600 − 90 = 510 · or 600 × 85 % = 510"
- N005: "And last class's question: rates rise one per cent. Why does one bank's profit jump while a bank of the same size loses?" · H: 3 s
- N006: "Hold your guess. Mr. Venkat settles it with two banks on one screen."
- Cut N007 (exam signal → badge on the N008 card).
- N008: "By the end, you will name the source of a rate problem, build a gap, and turn it into rupees and a margin."

### M2 · Story: wrong bank, a reused name, and the treasury head missing (Medium)
**Lines:** header "Story"; N009–N011, N048, N059, N071, N074, N082, N085; numericals; practice; map_nodes.

**Problem:** Module D's bank is South Bank (Divya, Sahana, Prakash; Mr. Venkat, treasury head, D01b, named in D04 c2's
goodbye as taking "the rate question"). "Kaveri Commercial Bank" is C01 / C01b's Kaveri Bank; "Meera" is the South Bank
dealer of Module C, so she cannot run an ALM desk at another bank. "Godavari" is already C02's company (Godavari
Textiles).

**Fix:** Mr. Venkat at South Bank's treasury, Bengaluru (as D01b), with Sahana asking; the rival is **Coastal Bank**
(illustrative; unused in the repo). Apply to `numericals.md`, `practice.md`, `map_nodes.md`.
- N000 (new hook, before the greeting): "Bengaluru, South Bank's treasury floor. Mr. Venkat has two banks' results on one screen, and they disagree."
- N009: "R-B-I has just raised its policy rate by one per cent. South Bank and Coastal Bank are the same size: ten thousand crore each." [illustrative]
- N010: cut (merged into N009).
- N011: "A year later, South Bank's interest income has grown, and Coastal Bank's has shrunk. Same size, same rate move."
- N048: "Sum one. Mr. Venkat adds up everything at South Bank that reprices within one year: all the buckets up to one year, together." (also fixes M6)
- N059: "So the opening puzzle: South Bank ran a positive gap and gained; Coastal Bank ran a negative gap and lost." [F18]
- N074: "Your turn, with Coastal Bank: rate sensitive assets four thousand one hundred crore, liabilities four thousand nine hundred, rates up fifty basis points."
- N082, N085: "South Bank" for "Kaveri Bank".

### M3 · No basis-risk sum, so the gap's biggest blind spot stays abstract (Medium)
**Lines:** Chapter 4 after N102; numericals; practice.

**Problem:** `book_check_B-C-D.md` (D reviews follow-up 3): D05's NII sums must include **one basis-risk case with
unequal rate changes**, with our own numbers. The book's classic (negative gap, rates fall, NII worsens) is exactly
what examiners set. Our draft names basis risk but never shows that a gap can predict the wrong sign. It is also
confusion point (e).

**Fix (own numbers; keys on the IIBF calculator):**
- N102a: "See that blind spot in rupees. Rate sensitive assets, five hundred crore; liabilities, six hundred crore. The gap is minus one hundred."
- N102b: "Rates fall one per cent. The gap says N-I-I rises: minus one hundred times minus one per cent, plus one crore." · H: 3 s before the answer
- N102c: "But loan rates fall the full one per cent, while deposit rates fall only half a per cent."
- N102d: "Interest earned falls five crore; interest paid falls only three. N-I-I falls two crore instead of rising." · keys "500 × 1 % = 5 · 600 × 0.5 % = 3 · 5 − 3 = 2 (fall)"
- N102e: "Same gap, unequal moves. That is basis risk, and a gap table cannot see it." · trap card "Gap view +₹1 cr ✗ · actual −₹2 cr ✓" [F5, F27]
- Add it to `numericals.md` (two routes as above) and as practice item A4.

### M4 · NIM denominator: the trap card misdescribes the sources (Medium)
**Lines:** N079–N081, N091, N098–N099; numericals rules; practice Q2 stem.

**Problem:** N079 says "RBI's Statistical Tables and IIBF's standard formula" use average total assets and N080 says
"international texts" use earning assets. The IIBF book uses **both**: Unit 26.5.2 (and its keywords) NII ÷ average
total assets; Unit 30.2 NII ÷ earning assets; another unit "average interest earning assets". A learner who reads the
book will meet the "other" formula in an IIBF text, not in an "international" one. The choice of total assets is still
right (RBI statistics, book Unit 26, both public classes), so keep it, but describe the trap honestly and never name
the book in speech.

**Fix:**
- N079: "R-B-I's own bank statistics divide N-I-I by average total assets, times one hundred. That is the formula we use." · box "NIM = NII ÷ Average Total Assets × 100" [F23]
- N080: "Some books, even some exam books, divide by average earning assets instead, leaving out cash and buildings. A smaller base gives a higher margin." [F24, F36]
- N081: "So use average total assets, unless the question says earning assets or gives you only earning assets." [F23, F24]
- N086: "Non-earning assets, like cash and buildings, are fifteen hundred crore. Average total assets: ten thousand crore. Earning assets: eight thousand five hundred." (add opening and closing figures to the card, or say "take this as the year's average")
- Fact sheet F23 / F24: replace "IIBF's standard CAIIB formula" with "IIBF book Unit 26.5.2 (Unit 30.2 uses earning assets)".

### M5 · Current deposits: non-sensitive in N045, "behavioural study" in N046; an unconfirmed three-year figure (Medium)
**Lines:** N045–N046, N052; map_nodes node 3.

**Problem:** N045 rightly puts current deposits in non-sensitive (no interest; ALM99 Appendix II). N046 then says
"Savings, current deposits, and mortgages need behavioural studies on ≥ 3 years data", which a non-banker reads as a
contradiction. The three-year / annual-review / ALCO figure (F16, "ALM25 paras 268, 275") could not be confirmed this
session; the book says only that banks estimate behavioural patterns of non-maturity deposits. N052's "rate-sensitive
savings ₹700 crore" is never explained.

**Fix:**
- N045: "Cash, buildings, capital and reserves never reprice. Current deposits pay no interest at all. All of them sit in non-sensitive." [F15]
- N046: "Savings deposits have no maturity date, so banks study past customer behaviour to decide how much really moves with rates." [F16]
- N046a (new): "Home loans need the same study, because borrowers repay early. A bank without a good study follows R-B-I's standard placement." [F16]
- N052: "…and seven hundred crore of savings: the part the bank's study treats as moving with rates." (keep the rest)
- Keep "at least three years of data, reviewed yearly" only if re-confirmed in the ALM Directions 2025 text; otherwise
  delete it from N046's card, F16 and map_nodes.

### M6 · Bucket question and "1-year bucket" are imprecise (Medium)
**Lines:** N048, N061–N062; numericals Sum 1 title.

**Problem:** N061 asks for a five-year floating loan "resetting every six months" and answers "over three to six
months". The bucket depends on when the **next** reset falls: if the last reset was four months ago, the next is in two
months (29 days–3 months). An examiner can set exactly that. N048 calls a cumulative 0–1 year total "the 1-year bucket",
while N044 has just said one-year is one of ten buckets.

**Fix:**
- N048: see M2 ("all the buckets up to one year, together"). Numericals Sum 1 title: "cumulative gap up to one year".
- N061: "First: a five-year floating loan whose next rate reset is five months away. Which bucket?" · H: 3 s
- N062: "Over three to six months. The next reset comes before the maturity, and the earlier date decides." [F13]
- N062a (new): "If that reset were two months away, it would sit in twenty-nine days to three months. Always count to the next reset." [F13]

### M7 · SNFA line: off-topic and slightly misstated (Medium)
**Lines:** N084; rule card "incl. SNFA unrealised interest rule"; map_nodes node 4; fact sheet F26.

**Problem:** N084 says "accrued unrealised interest on acquired SNFAs also cannot be booked as income". IRACP 139C is
about unrealised interest **of the extinguished loan, for periods before the asset was taken over**; and 139D books
realised SNFA income as **other income**, so it never touches N-I-I or N-I-M. D02 already teaches SNFA income. The term
is unexplained and adds load at the hardest point of the lesson.

**Fix:** cut N084 and the SNFA words from the rule card and map node 4. If kept for any reason, use: "Property a bank
takes over to settle a loan follows the same idea: the old loan's unpaid interest is never booked as income." [F26]

### M8 · Template lines and slot wording (Medium)
**Lines:** the 15 lines `template_lines.py` lists, plus N024 (M3/H1 table) and board notes "One thing to remember".

| Line | Replace with |
|---|---|
| N001 | (M9 greeting) |
| N002 | (M1 line; "Silence your phone" deleted) |
| N012 | "Sahana asks the obvious thing: don't higher rates help every bank? Write yes or no, and one reason." · H: 3 s |
| N013 | "Mr. Venkat smiles: it depends on which side reprices first. That idea is the repricing gap, and we build it today." |
| N031 | "Three situations from Mr. Venkat's desk. Name the risk in each." |
| N039 | "A quick look back: a bank sells a bond early after yields rise. What hit it?" |
| N057 | "Sahana says a positive gap must be the safe side to be on. Is it?" · H: 3 s |
| N060 | "Mr. Venkat tests Sahana with three questions. Answer along with her." |
| N067 | "So count only what reprices, and remember: a positive gap wins only when rates rise." |
| N068 | "A negative gap, and rates are cut. Does N-I-I rise or fall?" |
| N092 | "Two for you before the next idea." |
| N097 | "Two habits for every N-I-M sum: take out the unrealised interest first, then check which assets the question divides by." |
| N098 | "Which base gives the higher N-I-M, total assets or earning assets?" |
| N113 | "Two quick ones on what the gap table misses." |
| N118 | "Gap for this year's profit, duration for net worth, simulation for twists and options: three tools, three jobs." |

Board notes: replace "One thing to remember" slots with plain summaries. Then `template_lines.py` must list nothing
and `sameness.py --lesson D05` must stay clean.

### M9 · Greeting and goodbye reused; "tonight"; no pick-up from D04 (Medium)
**Lines:** N001, N124, N125, N126.

**Problem:** "Good to have you here" ≈ A02 ("Good to have you here again") and D06b ("Good to have you with me");
the goodbye "Rest well tonight, and I will meet you in the next class" is A19b's almost word for word ("rest well"
also in A19, A20, A22). "Homework tonight" (Module C / D reviews drop "tonight"). The greeting ignores D04 c2's
hand-over to Mr. Venkat. N125's preview speaks MCLR and EBLR unexplained.

**Fix (checked against `greetings.md`; no repeat):**
- Greeting N001: "Right, class, we move upstairs today. Mr. Venkat promised to take the rate question, and the treasury floor is ours."
- N124: "For homework: rate sensitive assets three thousand two hundred crore, liabilities four thousand crore, rates fall one per cent. Find the gap and the change in N-I-I."
- N125: "Next class, the second rung: what a rate move does to the bank's net worth, and how lending rates follow their benchmarks."
- Goodbye N126: "From six sources to one margin figure, the rate story now adds up. Next, Mr. Venkat weighs what it does to net worth."
- Update the header and `greetings.md` (Module D row D05).

### M10 · Digits, symbols and dashes spoken (Medium)
**Lines:** the 44 digit lines and 15 dash lines listed above; "ΔNII" (N075), "≥" (N046), signed rupee figures, "%",
"bps".

**Problem:** D-module house style (D03 c3 header: "0 spoken digits, dashes or lesson codes"; lesson_spec) writes every
number in words in N-lines and keeps figures on cards. The voice tools will not read "ΔNII", "≥" or "−₹800" naturally,
and "bps" is read as letters.

**Fix:** write all numbers in words ("five thousand eight hundred crore", "zero point seven five per cent", "seventy-five
basis points", "minus eight hundred crore"); "the change in N-I-I" for ΔNII; "at least" for ≥; replace dashes with a
comma or full stop. Keys stay on cards, and lines say them as in D03 ("key in six hundred, times, zero point seven
five, per cent"). Re-count after the change; the lines above already follow it.

### M11 · Fact sheet: Gemini export defect (Medium)
See "[F] citation check" above for the repair steps and rows F33–F37. Until it is repaired the claims audit cannot run.

### M12 · Length, header and confusion points (Medium)
**Problem:** the draft runs 14.9 min against a stale "12–15 min, 150 wpm" header; the owner's 2026-12-07 rule allows
18–20 min so the confusion points can be spoon-fed. Chapter 3 (ΔNII + NIM + NPA reversal) is the densest for a
non-banker.

**Fix:** spend the room on H1's five confusion points and the M1–M6 lines; header length "≈ 18 min at 140 wpm + holds";
status c2; story (M2); confusion points (H1); fact-sheet path (M11); say-it-right list in house style (hyphenated short
forms; "earnings at risk" spoken in full). Keep chapters under 6 min.

### Low
- **L1 · N007 / exam signal**: spoken "four of seven recent cycles" → badge on the N008 card only (as D03).
- **L2 · Rule-version card**: drop "Risk Management Systems Guidelines (1999)" (and do not add the 1999 ALM circular):
  many pre-2025 circulars were repealed by the November 2025 consolidation; keep them as background in the fact sheet,
  not as rules in force, unless the repeal schedule shows they survive. Drop "incl. SNFA" (M7). Card: "ALM Directions 2025
  (TGA + DGA) · IRACP Directions 2025 (updated 1 Oct 2026) · IRRBB in Forthcoming Instructions Directions 2025: issued,
  coming · as at 31 Dec 2026".
- **L3 · Book trap (D-S2)**: N110 card adds "Old notes: IRRBB from 1 April 2019 ✗ · still issued, coming at 31 Dec 2026
  ✓". Spoken: "Old notes say this newer framework began in April twenty nineteen. It still has no start date." [F32, F37]
- **L4 · N109 wording** (25-word limit and plain words): "Today, R-B-I wants both views. Imagine all rates jump two
  percentage points." / "If that would cut the market value of net worth by over twenty per cent, R-B-I treats the bank
  as an outlier." [F31, F35]
- **L5 · `coverage.csv`**: D5.5 row says D05; plan §D05 moved IRRBB to D06b. Change D5.5 to "D06b" (D05 one line).
  Module D session's own row.
- **L6 · `practice.md`**: Part B MCQ options are numbered as items 2–5 (export glue): reformat as (a)–(d). Situation A
  "1-year wholesale deposits linked to the policy repo rate" is an odd product; use "repo-linked loans funded by
  Treasury-Bill-linked deposits" or keep but say "illustrative". Add the M3 basis item and the M6 next-reset item.
- **L7 · `numericals.md`**: rename banks (M2); Sum 1 "cumulative up to one year" (M6); add M1 and M3 sums; NIM rule
  line per M4.
- **L8 · `map_nodes.md`**: drop SNFA; "behavioural study (≥ 3 yrs)" only if confirmed (M5); add "Gap vs basis: same gap,
  unequal moves"; "IRS = interest rate sensitivity (not swap)".
- **L9 · Embedded losses** (book 30.4, optional, if time): "Some losses are already baked in: an old cheap loan now
  funded by dearer deposits drains income for years."
- **L10 · Files**: `claims.csv` missing (add with repaired F-ids, or record the skip as D01–D04 c3 do); delete
  `review_pending.md` at lock; rebuild `voice_class.md` / `voice_page_class.html` after the fixes (`voice_blocks.py`
  with no option; `voice_lint.py --fresh` exit 0); `sync_narration.sh D05`.

## Examiner: ten hard IIBF-style questions on D5.1 / D5.2 (gap and earnings part)
| # | Question | Can the lesson (c1) answer it? |
|---|---|---|
| 1 | RSA ₹500 cr, RSL ₹700 cr, rates rise 1 %: ΔNII? (−₹2 cr) | **Yes** (N070–N077) |
| 2 | Which is non-sensitive in the IRS statement: (a) call money (b) current deposits (c) CDs (d) T-Bills? (b) | **Yes** (N045) |
| 3 | A bank has a negative gap; rates fall, yet NII falls. Why? (basis risk: assets fall more than liabilities) | **Partly**: named (N021, N119) but no sum (M3) |
| 4 | Opening total assets ₹11,500 cr, closing ₹12,500 cr, NII ₹300 cr: NIM? (2.50 %) | **Partly**: the lesson never says how to average (practice only) (H1 N078a) |
| 5 | NIM denominator per RBI: average total assets or earning assets? And which gives the higher figure? | **Yes** (N079–N081, N099) |
| 6 | Under RBI's operative framework, when is a bank an outlier for IRR? (200 bp shock cuts banking-book EV by > 20 % of MVE) | **Yes** (N109) |
| 7 | More interest-earning assets than interest-bearing liabilities; rates fall: which risk? (net interest position risk) | **Yes** (N030) |
| 8 | A 7-year floating loan, next reset in 2 months: bucket? (29 days–3 months) | **Partly**: N061–N062 teach the rule loosely (M6) |
| 9 | A Government-guaranteed loan becomes NPA: may unrealised interest stay in income? (No, reverse) | **Yes** (N095–N096) |
| 10 | Which does gap analysis capture: (a) basis risk (b) prepayment (c) repricing mismatch (d) non-parallel shifts? (c) | **Yes** (N100–N104) |

Score: 7 yes, 3 partly. After H1, M3, M6: 10 / 10. (Extra probes: static vs dynamic simulation, **Yes**; EaR
definition, **Yes**; "IRRBB in force from April 2019?", **No** until L3.)

## Teaching-method checklist (§7): items marked No
- #2: retrieval is not the previous lesson's homework or preview (M1).
- #11: pause blocks use template signposts (M8).
- #18: terms not written / explained as first spoken (H1).
- #22: the gap-vs-basis wrong belief (the gap always predicts the sign) is not broken with numbers (M3).
- #29: greeting and goodbye reused (M9).
- #30: earned confidence short of 10 / 10 until H1, M3, M6 land.
- #1 (AI-voice statement) N.A. (owner removed it, 2026-11-21). All other items Yes.

## Hand-over
- **For the D05 c2 author:**
  - Fix H1 and M1–M12 as worded; do the L-items where length allows and record any skips.
  - Confirm D04 c2's final homework, preview and goodbye wording before writing N002–N006 and the greeting (text above
    uses D04 c1's ₹600 crore NARCL homework and its "rates rise one per cent" preview).
  - Re-open the ALM Directions 2025 text (id=13147) for F14 and F16 (this session could not); delete "three years of
    data" if it is not there.
  - Then `plain_check.py` (0, with hyphenated short forms), `template_lines.py` (empty), `sameness.py --lesson D05`
    (clean), `voice_lint.py --fresh` (0); rebuild the voice page; re-review (c2).
- **For D06:**
  - Its warm-up must answer D05's homework: gap `3200 − 4000 =` **−₹800 crore**; ΔNII = −800 × −1 % = **+₹8 crore**
    (NII rises; a negative gap gains when rates fall). The D06 draft's N003–N005 recall (RSA 6,000 / RSL 4,800, +0.5 %)
    is not D05's homework: replace it.
  - Pick up D05's preview: "what a rate move does to the bank's net worth, and how lending rates follow their
    benchmarks" (duration gap, ΔMVE; MCLR / EBLR explained in plain words first time).
  - Keep South Bank and Mr. Venkat (Sahana asks); the draft's greeting "Keep your calculator beside you, because today
    we measure what rate moves do to a bank's net worth" fits D05's new goodbye but drop "Phone on silent" (N002) and
    the "two quick recalls" slot; D06's goodbye "Close the notebook for tonight, and I'll see you in the next class"
    must change ("tonight", "see you in the next class").
  - Reuse D05's definitions rather than re-teaching: M-V-E, D-G-A, outlier test (200 bp / 20 % of MVE), IRRBB "issued,
    coming" (D06b carries the six shocks and 15 % of Tier 1). Check D06's duration-gap formula (DG = DA − (L/A) × DL)
    and the ΔMVE sign convention against the DGA circular (4 Nov 2010) at its review.
  - Names already used in D02–D05: Subba Rao, Krishna Hardware, Mr. Ravi, Ongole Granites, Tenali Paper Mills,
    Mangalagiri Tools, Aruna Textiles, Bala Logistics, Chitra Agro Traders, Chilakaluripet Castings, Eastern Spices,
    Coastal Bank. Do not reuse Arjun, Raghav, Meera, Farhan, Kaveri Bank or any "Deccan" name.
