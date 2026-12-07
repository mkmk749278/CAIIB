# D06 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **98 spoken lines, 1,867 spoken words**, **holds 71 s**. Longest line 23 words; **0 lines over
    25** ✓. No exclamation marks ✓. No lesson codes spoken ✓. **Spoken digit**: N060 ("CET1"). **Dashes in 16 lines**
    (N021, N029, N038, N044, N056, N058, N060, N064, N065, N076, N080, N085, N088, N091, N092, N093). Spoken symbols: none
    in N-lines, but "delta E", "delta i" are read as Greek names (N039, N040, N053, N091): say "the change in equity",
    "the rate change". The header's "150 wpm / 14.8 min" uses the wrong rate.
  - Other files: `numericals.md` (warm-up, Q1–Q4, homework, practice Q7), `practice.md` (6 MCQs + 2 numericals),
    `map_nodes.md`, `review_pending.md` (Gemini note: not checked). `voice_class.md` / `voice_page_class.html` were built
    from this unreviewed draft: **rebuild after the fixes; do not voice them**.
  - Fact sheet `research/bfm/facts/D5.2_D06.md` (F1–F30; export defect, M10).
  - Plan `plans_D.md` §D06 (goal, question kinds incl. **compare** base rate vs MCLR vs EBLR, misconceptions "MCLR changes
    with every repo change" / "EBLR resets daily", 1 v3 addition: the lending-rate rationalisation watch line).
    `syllabus_official.md` D5.2; `coverage.csv` D5.2 → D05;D06 ✓ (D5.3–D5.5 → D06b ✓).
  - `depth/D.md` D5.2 ("ΔEVE ≈ −duration gap × Δy" → D06 ✓) and "Also in D06: MCLR, EBLR, duration gap sums";
    `book_check_B-C-D.md` B-G1 (lending-rate history; **book says EBLR from 1 Apr 2020, RBI 1 Oct 2019: check**) and
    D-S2; `iibf_book.md` row 30; book Unit 30 via `book_unit.py D5` (30.6.3 duration, supplementary "Methodology for
    computing Modified Duration Gaps" and the MDOE illustration).
  - `importance_map.md` (D-IRR: gap, duration gap, NII / NIM, MCLR); `regulatory_updates.md` rows 112 (rationalisation
    watch), 117 (repo 5.50 % from 7 Oct 2026, superseded), and the **MPC 2–4 Dec 2026 row: repo 6.00 %, SDF 5.75 %,
    MSF / Bank Rate 6.25 %** (prid=64116; RBI/2026-27/322); CRR 3 %, daily minimum 90 % from 1 Dec 2026.
  - `greetings.md` (all modules); neighbours **D05 c2** (homework N124, preview N125, goodbye N126; MVE N108, DGA N108a,
    outlier N109–N109b, IRRBB N110–N110a already taught) and the D06b draft (N001–N008); `D05/review_c1.md`,
    `D04/review_c1.md` as models.
  - CLAUDE.md (2026-12-07 rules: plain words, 18–20 min, sameness), `lesson_spec.md`, `teaching_method.md`.
- **Tool runs:**
  - `plain_check.py` → **0 to fix, a false clean**: the draft writes every short form unhyphenated (RBI, ALM, TGA, DGA,
    MD, MDA, MDL, MDG, MDOE, MVE, RSA, RSL, NII, CRR, BPLR, MCLR, EBLR, MSME, CET1, FBIL, EMI, bps), which the tool does
    not see. By eye, **none** is expanded in plain words on first speech except Modified Duration, MCLR (N058) and EBLR
    (N065), and those two only after several uses (N008, N011) (H1).
  - `template_lines.py` → **16 lines**: N001, N002 ("Phone on silent"), N013 ("Hold your guess"), N014, N036, N054,
    N077 ("Chapter one / two…"), N020 ("Many of you think"), N033, N051, N073, N087 ("Pause check for chapter…"), N035,
    N053 ("One thing to remember"), N075, N098 ("see you in the next class", "tonight"). Also N068 "Many think" (same slot).
  - `sameness.py --lesson D06` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py --fresh`: not run (voice files must be rebuilt after the fixes).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The skeleton is right.** All four planned chapters are present; every sum solves twice (table below); the MDG
    formula, ΔE = −MDG × RSA × Δi, MDOE = MDG × leverage, the MCLR build (92 / 8, negative carry formula, five tenors,
    monthly review), the EBLR rules (four benchmarks, uniform per category, reset at least once in three months, spread
    rules) and the **1 Oct 2025 amendment** (other spread components may be **reduced** earlier than three years for
    customer retention; fixed-rate switch at EMI reset optional) agree with what could be confirmed.
  - **What stops it locking:** plain words (H1); a stale policy rate spoken as current, and a story built on a cut when
    the latest move (4 Dec 2026) was a **hike** (H2); warm-up ignores D05's homework and preview (M1); story names taken
    (Meera, Ramesh) and generic Bank A / B instead of South Bank / Coastal Bank (M2); a wrong reason for the W weight
    (M3); D05 content re-taught instead of recalled (M4); the plan's **compare** question kind and one planned
    misconception missing, and the "reviewed monthly ≠ reset monthly" confusion not spoon-fed (M5); MCLR reset wording
    not confirmable (M6); a crowded, jargon-heavy EMI line (M7); template lines (M8); greeting / goodbye reuse a pattern
    (M9); fact-sheet export defect and stale rows (M10); digits / dashes / Greek letters spoken and header (M11).
- **Counts: 2 H · 11 M · 8 L.**
- **Length:**
  - **Draft:** 1,867 ÷ 140 = 13.3 min + 71 s = **14.5 min**. Chapters: warm-up 1.3 · opening 0.6 · 1 duration gap 3.2 ·
    2 equity value 2.6 · 3 benchmarks 3.3 · 4 case 2.0 · close 1.4 (all < 6 ✓).
  - **After fixes** (about +620 words added, −170 cut; holds about +20 s): ≈ 2,320 ÷ 140 = 16.6 min + 91 s ≈ **18.1 min**,
    inside 18–20. Chapter 3 grows to about 4.8 min (still < 6). If it passes 20: cut N016 (five per cent currency rule,
    card only; D05 already carried it), N050 (limits of duration, card only), N071 (EMI reset rules, card only) first.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Interest Rates on Advances) Directions, 2025**, RBI/DOR/2025-26/161 (master page id=13149) | **Could not open**: `www.rbi.org.in` returned **HTTP 418** to WebFetch, and `rbidocs.rbi.org.in` served a CAPTCHA page; not worked around. Search extracts confirm only: the Directions exist (28 Nov 2025, in force on issue, commercial banks); floating loans = benchmark + spread; external benchmark includes the policy repo rate; **"a bank shall review the Base Rate at least once in a quarter"** ✓ (N057). **Not confirmed from the text:** MCLR reset "corresponds to the tenor" and "date of first disbursement" (F22, M6); spread never negative (F21); exemption list (F28). The rest (four MCLR components, 92 / 8 MCF weights, negative carry = CRR × MCF ÷ (1 − CRR), five tenors published monthly, EBLR four benchmarks, uniform per category, reset at least once in three months, credit risk premium only on substantial change, other components once in three years, MCLR spread raised only on credit deterioration after a full review) matches the 2016 Master Direction and the 2019 / 2020 EBLR circulars as known ✓. |
| **Interest Rate on Advances (Amendment) Directions, 2025**, RBI/2025-26/83, 29 Sep 2025, w.e.f. 1 Oct 2025 (id=12902; via search extract and PR 2025-2026/1197) | Proviso: "other spread components may be **reduced** by banks for a loan category earlier than three years for customer retention, on justifiable grounds, in a non-discriminatory manner, and in terms of the bank's policy" ✓ (N070, N076). EMI reset circular: fixed-rate switch at reset now at the lender's option under Board policy, which may cap the number of switches ✓ (N071). FAQs 4–5 deleted. |
| **Draft RBI (Interest Rates on Loans and Advances) Directions, 2026** (Public Consultation C2R/2026-27/504; via search) | Still a **draft** in what search shows; proposed effective **1 Apr 2027**; would cover all REs incl. NBFCs / HFCs, MCF as a trailing three-month moving average, external benchmarks as FBIL rates. Not final ⇒ **not taught** (plan v3 addition: correct to leave out). **Re-check at the freeze**: if issued by 31 Dec 2026, add one "issued, coming" card in Chapter 3. |
| **RBI DGA circular** DBOD.No.BP.BC.59/21.04.098/2010-11, 4 Nov 2010 (Id=6081) | Not re-opened (same 418 block). D05's review read it through search extracts: DGA in addition to TGA; separate per currency ≥ 5 %; banking-book economic value falling > 20 % of MVE under 200 bps = outlier ✓. Formula MDG = MDA − W × MDL, W = RSL ÷ RSA, ΔE = −MDG × RSA × Δi, Equity = net worth, MDOE = MDG × RSA ÷ Equity: as known and as reproduced in the IIBF book's supplementary pages ✓. |
| **MPC 2–4 Dec 2026** (repo row in `regulatory_updates.md`, RBI verified there: prid=64116; RBI/2026-27/322) | **Repo 6.00 %** (+50 bps), SDF 5.75 %, MSF / Bank Rate 6.25 %, stance "calibrated tightening". The draft says 5.50 % (H2). |
| **IIBF book** (depth only, never a source): Unit 30 (`book_unit.py D5`), B unit 11.4.4 via `book_check_B-C-D.md` | Duration section and DGAP = DA − W × DL ✓. **Illustration: RSA 18,251, RSL 18,590, W = 1.02** (RSL above RSA) — so the draft's reason for W ("liabilities are smaller than assets") is wrong (M3). Book's MDOE note: "Equity … refers to capital funds", Leverage = RSA ÷ (Tier 1 + Tier 2); RBI's ΔE uses net worth: one card (L5). Book: EBLR "1 Apr 2020" (that is the medium-enterprise date; retail and MSE began 1 Oct 2019): trap card (L4). Book: BPLR from 2003: optional history word. Book's duration limits (repricing only, average duration per bucket, options poorly captured) agree with N050 ✓. |

## Numericals (solved twice: basic 8-function calculator keys and a second route)
| Sum | Method 1 (keys) | Method 2 | Result |
|---|---|---|---|
| D05 homework (new, M1) | `3200 − 4000 =` −800; `800 × 1 %` 8 → (−)(−) = +8 | −32 − (−40) = +8 | gap −₹800 cr; NII **+₹8 cr** |
| South Bank MDG (N025–N029) | `9000 ÷ 10000 × 1.5 =` 1.35; `3.2 − 1.35 =` 1.85 | (32,000 − 13,500) ÷ 10,000 = 1.85 | ✓ 1.85 yr (trap 1.70) |
| Coastal Bank MDG (N030–N032) | `7200 ÷ 8000 × 1.2 =` 1.08; `2.8 − 1.08 =` 1.72 | (22,400 − 8,640) ÷ 8,000 = 1.72 | ✓ 1.72 yr (trap 1.60) |
| ΔE +200 bps (N041–N043) | `1.85 × 10000 × 2 %` 370 → −370; `370 ÷ 1000 × 100 =` 37 | leverage 10, MDOE 18.5, `18.5 × 2 =` 37 % of 1,000 = 370 | ✓ −₹370 cr, 37 % (> 20 %: outlier) |
| EBLR, **today's hike** (replaces N078–N080, H2) | `6 + 2.65 =` 8.65 | 8.15 + 0.50 = 8.65 | 8.15 % → **8.65 %** within three months |
| MCLR build (N081–N084) | `0.92 × 6.2 =` 5.704; `0.08 × 12 =` 0.96; sum 6.664; `3 × 6.664 ÷ 97 =` 0.20610; `6.664 + 0.2061 + 0.55 + 0.3 =` 7.7201 | (92 × 6.2 + 8 × 12) ÷ 100 = 6.664; 0.03 × 6.664 ÷ 0.97 = 0.2061 | ✓ 7.72 %; loan 7.72 + 1.28 = 9.00 % |
| Optional (L7) ΔE for today's +50 bps | `1.85 × 10000 × 0.5 %` 92.5 → −92.5 | 18.5 × 0.5 = 9.25 % of 1,000 | −₹92.50 cr (9.25 %) |
| Homework (N096) | `4000 ÷ 5000 × 1 =` 0.8; `3 − 0.8 =` 2.2 | (15,000 − 4,000) ÷ 5,000 = 2.2 | ✓ 2.20 yr |
| Practice Q7 / Q8 | 3.24 ÷ 1.08 = 3; 1.62 ÷ 1.08 = 1.5; 3 − 0.9 × 1.5 = 1.65; `1.65 × 5000 × 1 %` 82.5 → −82.5; Q8 = MCLR build | Macaulay gap 1.782 ÷ 1.08 = 1.65 | ✓ |

Sign convention checked: with Δi positive for a rise, positive MDG gives a negative ΔE (equity falls); a fall (Δi negative) gives a positive ΔE. The script's statements N038, N052, N088–N089 are consistent ✓. Key-press note: on most basic calculators `a × b × 2 %` shows the result without `=`; pressing `=` after `%` can repeat the operation on some models. Say "times two, then the per cent key" (N041; L2).

## [F] citation check and the fact-sheet defect (M10)
- The script's [F#] match the sheet's **row order** (see the shift below) and each cited row supports its line: N015 [F1,
  F2], N016 [F2], N017 [F3], N018–N019 [F4], N022–N035 [F5], N038–N042 [F6], N044–N046 [F7], N048 [F9], N049 [F10],
  N050 [F12], N055 [F13], N056 [F14], N057 [F15], N058–N059 [F16], N060 [F17], N061 [F18], N062 [F19, F20], N063 [F22],
  N064 [F21], N065 [F23], N066 [F24], N067 [F24, F25], N069–N070 [F26], N071 [F29], N072 [F28] ✓. Not cited: F8, F11,
  F27 (switchover: an examiner question, see Q9), F30.
- **Defects in the sheet:**
  1. **Every table is shifted one cell.** Sources: col 1 holds the source title, col 2 the URL, col 3 the read note, col 4
     the **next** source's short id (so the first source's id "IRA25" is missing and the last id "BIS-SRP98"… is printed
     against the BCBS row's predecessor). Points: col 1 the point, col 2 its source, col 3 the **next** row's number; the
     first row of each part has no id. Positional ids: Part 1 two perspectives F1 … 11 buckets F11, limitations F12; Part
     2 general framework F13, BPLR F14, Base Rate F15, MCLR components F16, MCF F17, negative carry F18, op cost / tenor
     F19, tenors / monthly F20, MCLR spread F21, MCLR reset F22; Part 3 EBLR categories F23, benchmarks F24, reset F25,
     spread F26, switchover F27, exemptions F28, EMI F29, Aug 2026 draft F30.
  2. The part headings ("Points: Loan Pricing Benchmarks…", "Points: External Benchmark…") and "Not in this video" sit in
     the last cell of the row above.
  3. Source short ids are mismatched with the citations in the Source column (e.g. "ALM25 para 251" for TGA / DGA is
     right, but the ALM row's id cell reads "IRA-AMD25").
  4. F24 says "Repo Rate (5.50% w.e.f. 7 Oct 2026)"; "Verify at the freeze" item 1 is now answered (6.00 %, 4 Dec 2026).
  5. F17 "CET1 + CCB (5.5 % + 2.5 %)" is fine, but the script drops the buffer (N060, L3).
  6. F22 "date of first disbursement" and "must correspond to the tenor of the linked MCLR" could not be confirmed (M6).
- **Repair:**
  1. Rebuild each table: Sources `| Id | Source | URL | Read |` with ids IRA25, ALM25, IRA-AMD25, PR-AMD25, EMI23,
     EBLR19, EBLR20, MCLR15, DGA10, DGA06, POLICY-AUG26, DRAFT26, REPO-OCT26, BIS-SRP98 in the first cell of their own
     rows; Points `| # | Testable point | Source |` with F1–F30 in the first cell as listed above.
  2. Move the part headings and "Not in this video" out of the tables.
  3. F24: repo **6.00 % w.e.f. 4 Dec 2026** (cite the MPC row below); close freeze item 1.
  4. F22: re-read IRA25 paras 34–37 at c2 or the freeze; record the exact wording (sanction / first disbursement /
     review date; whether the reset must match the MCLR tenor) in the Read column; until then the script uses the safe
     wording in M6.
  5. Add rows: **F31** MPC 2–4 Dec 2026: repo 6.00 %, SDF 5.75 %, MSF / Bank Rate 6.25 % (prid=64116; RBI/2026-27/322);
     **F32** CRR 3 %, used in the MCLR sum (current CRR Directions; daily minimum 90 % from 1 Dec 2026 is not needed
     here); **F33 (depth, trap)** IIBF book "EBLR from 1 Apr 2020" ✗: 1 Oct 2019 retail and MSE, 1 Apr 2020 medium
     enterprises; **F34 (depth)** book illustration W = RSL ÷ RSA = 1.02, so W can exceed one; book's leverage uses
     capital funds, RBI's ΔE uses net worth; **F35** Draft Interest Rates on Loans and Advances Directions 2026: still a
     draft at review (proposed 1 Apr 2027), not taught; **F36** amendment text: fixed-rate switch at the lender's option,
     policy may cap the number of switches.
  6. Script header: "Facts: D06_fact_sheet" → `research/bfm/facts/D5.2_D06.md`; "D06_numericals / D06_practice" →
     `numericals.md` / `practice.md`.

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken without a full form** (unhyphenated, so `plain_check.py` missed them): RBI (N010), NII (N004–N005),
  MCLR / EBLR (N008, N011; expanded only at N058 / N065), ALM (N015), TGA / DGA (N014–N015), MDA / MDL / MDG (N018–N023;
  "Modified Duration Gap" said only at N023), RSA / RSL (N003, N022), MVE (N049), MDOE (N044, expanded on the card only),
  CRR (N059), BPLR (N056), MSME (N066), CET1 (N060), FBIL (card), EMI (N071), bps (N010 "basis points" once, never
  explained).
- **Terms with no plain line:** policy repo rate; basis point; benchmark; spread; reset; rate-sensitive; weighted
  average; off-balance-sheet items; net worth / market value of equity (recall from D05); leverage; banking book; marked
  to market; Pillar Two; outlier (recall); parallel shift; convexity; prepayment option; marginal cost; return on net
  worth; negative carry; tenor premium; operating costs; business strategy component; credit risk premium; legacy;
  T-Bill yield; uniform benchmark; negative amortisation; customer retention.
- **Header:** no confusion points; the say-it-right list asks for "M-D-G", "R-S-A", etc. while the N-lines write plain
  letters.

**Fix:**
1. Write short forms hyphenated in N-lines (R-B-I, N-I-I, R-S-A, R-S-L, M-D-A, M-D-L, M-D-G, M-V-E, D-G-A, M-C-L-R,
   E-B-L-R, C-R-R, B-P-L-R, E-M-I, M-S-M-E); drop T-G-A, A-L-M, M-D-O-E, C-E-T-1 and F-B-I-L from speech (cards may keep
   them); say "basis points" in full every time. Re-run `plain_check.py` until 0 and check by eye.
2. **Header confusion points** (each spoon-fed: picture, steps, one example, the usual wrong answer, a second example):
   - (a) **Why W = R-S-L ÷ R-S-A**: each duration counts only as much as the rupees behind it; W can be above one
     (N020–N032).
   - (b) **The minus sign in the change in equity**: positive gap and rising rates give a fall; rates falling give a
     rise; per cent key for two hundred basis points (N037–N046, N051–N052).
   - (c) **A fall in M-V-E is not a loss in the profit and loss account** (N047–N048).
   - (d) **Reviewed monthly is not reset monthly**: M-C-L-R is published every month, but a loan's rate changes only on
     its reset date; E-B-L-R loans reset at least every three months (N062–N067, case).
   - (e) **Benchmark vs spread**: the credit risk premium sits in the spread, not inside M-C-L-R; the external-benchmark
     spread can be cut early to keep a customer, never raised early (N064, N069–N070, practice Q3).
3. **Replacement / added lines** (each ≤ 25 words; numbers in words; Sahana asks the plain questions):

| Line | Replace with / add |
|---|---|
| N017 | "First, one idea from the bond class. Modified duration answers this: if rates move one per cent, roughly what per cent does the value move?" |
| N017a (new) | "Duration four means a one per cent rate rise cuts the value by about four per cent." |
| N018 | "Now put South Bank's balance sheet on our see-saw. On the asset shelf sits M-D-A, the average modified duration of its rate-sensitive assets." |
| N018a (new) | Sahana: "Rate-sensitive?" "Items whose interest rate, or value, changes when market rates move: loans, bonds, term deposits. Cash and buildings stay out." |
| N019 | "On the other shelf sits M-D-L, the same average for rate-sensitive liabilities. Swaps and other off-balance-sheet deals join the side they behave like." |
| N023 | "So the modified duration gap, M-D-G, is M-D-A minus W times M-D-L, where W is R-S-L divided by R-S-A." |
| N040 | "Equity here means net worth, the owners' money in the bank. Write the rate change as a decimal: one per cent is zero point zero one." |
| N044 | "Second route. Leverage means how many rupees of rate-sensitive assets each rupee of net worth carries. Here, ten." |
| N045 | "Modified duration of equity is M-D-G times leverage. One point eight five times ten is eighteen point five." |
| N048 | "No. Loans and deposits are not revalued at market prices every day, so this is a fall in economic value, not a book loss." |
| N050 | "One limit. Duration works for small moves of the whole rate curve together; big jumps, twisting curves and early repayments need more." |
| N054a (new) | "Two words first. The benchmark is the base rate a loan is priced on. The spread is the bank's add-on above it." |
| N054b (new) | "Reset is the date the loan's rate is worked out again from the benchmark. Between resets, the rate stays put." |
| N059 | "M-C-L-R, the marginal cost of funds based lending rate, has four parts. Marginal means the cost of the newest money, not the average." |
| N059a (new) | "Part one, the marginal cost of funds. Part two, the cost of C-R-R. Part three, operating costs. Part four, a tenor premium." |
| N060 | "The marginal cost of funds weighs new borrowings at ninety-two per cent and the owners' expected return at eight per cent." (card: "8 % = CET1 5.5 % + conservation buffer 2.5 %") |
| N061 | "C-R-R, the cash reserve ratio, is money banks must park with R-B-I at no interest. The interest lost is called negative carry." |
| N061a (new) | "Its cost is C-R-R times the marginal cost of funds, divided by one minus C-R-R." |
| N062 | "The tenor premium is extra for lending longer, the same for every kind of loan. Banks publish five M-C-L-R rates every month." (card: overnight, 1M, 3M, 6M, 1Y) |
| N064 | "The spread over M-C-L-R has two parts: business strategy, and a credit risk premium for the borrower's risk. Neither can be negative." |
| N064a (new) | "For an existing borrower, the spread can rise only if that borrower's credit profile worsens, after a full review." |
| N065 | "But M-C-L-R follows the bank's own funding cost, so rate cuts passed slowly. So came E-B-L-R, the external benchmark based lending rate." |
| N066 | "Since October two thousand nineteen, new floating-rate retail loans and loans to small firms must use one. Medium firms joined in April twenty twenty." |
| N066a (new) | "The benchmark must be one of four outside rates: R-B-I's repo rate, the three-month or six-month Treasury Bill yield, or another published market rate." |
| N071 | Cut from speech; card only: "EMI personal loans (1 Oct 2025): fixed-rate switch at reset at the bank's option · no loan that grows because the EMI is too small · quarterly statement" (M7) |

### H2 · Stale policy rate spoken as current; story built on a cut after a hike (High)
**Lines:** rule-version line ("Policy Repo Rate 5.50% (7 Oct 2026)"), N010 ("RBI has just cut the policy repo rate by
twenty-five basis points"), N013, N066 card ("RBI Repo (5.50%)"), N077, N078 ("Policy repo rate is five point five zero
percent"), N079–N080, N086; `numericals.md` Q3; fact sheet F24.
**Problem:** the MPC of 2–4 Dec 2026 raised the repo rate **50 bps to 6.00 %** (SDF 5.75 %, MSF / Bank Rate 6.25 %).
Five point five per cent is no longer the repo rate, and a lesson recorded for the May / June 2027 exam would voice a
wrong current figure. A cut story also sits oddly beside "calibrated tightening".
**Fix:** use the real move. Rule-version card: "… · Policy repo rate 6.00 % (MPC 4 Dec 2026) · as at 31 December 2026".

| Line | Replace with |
|---|---|
| N010 | "Picture Mr. Venkat's desk the morning after R-B-I, the Reserve Bank of India, raised its repo rate by half a per cent, to six per cent." |
| N010a (new) | "The repo rate is what R-B-I charges banks for overnight money. When it moves, loan rates follow, but at different speeds." |
| N011 | "Two South Bank borrowers ring Sahana's old branch. Mrs. Nalini's home loan runs on an external benchmark. Shanthi Textiles has a term loan on one-year M-C-L-R." |
| N012 | "Mrs. Nalini's rate goes up within three months. Shanthi Textiles' rate will not move until next April." |
| N013 | "The same R-B-I move, two speeds. Why? Keep your answer ready; chapter four checks it." |
| N078 | "Start with Mrs. Nalini. Her loan is linked to repo. Repo was five point five per cent and her spread is two point six five." |
| N079 | "Repo is now six per cent. Press six, plus two point six five, equals." (card: `6 + 2.65 = 8.65`; check `8.15 + 0.50 = 8.65`) |
| N080 | "Eight point six five per cent, from her next reset, within three months. Her E-M-I, or her loan's length, goes up." |
| N086 | "Even if South Bank raises its M-C-L-R in January, Shanthi Textiles stays at nine per cent until its yearly reset next April." |

`numericals.md` Q3: data "repo 5.50 % → 6.00 % (MPC 4 Dec 2026)", Method 1 `6 + 2.65 = 8.65`, Method 2 `8.15 + 0.50 = 8.65`.
The MCLR sum (MCB 6.20 %, CRR 3 %) still fits a 6 % repo world: keep it.

### M1 · Warm-up does not answer D05's homework or pick up its preview (Medium)
**Lines:** N002–N005 set a new gap sum (₹6,000 / 4,800 cr) instead of D05's homework; D05's preview (N125: "when rates
move, what happens to net worth, and how fast do lending rates follow?") is never answered as a question.
**Fix:** replace N002–N005 and add two lines before N006 (keep N006–N007, the bond see-saw recall, a good prerequisite):

| Line | Replace with / add |
|---|---|
| N002 | "First, the homework. R-S-A three thousand two hundred crore, R-S-L four thousand crore, and rates fall one per cent." |
| N003 | "Say the gap, then the change in N-I-I, net interest income." (H: 8 s) |
| N004 | "The gap is minus eight hundred crore. Minus eight hundred times minus one per cent is plus eight crore." (card: `3200 − 4000 = −800 · 800 × 1 % = 8 → +₹8 cr`) |
| N005 | "Two minuses make a plus. A negative gap gains when rates fall, because deposits get cheaper sooner than loans." |
| N005a (new) | "Last class ended on a question. When rates move, what happens to net worth, and how fast do lending rates follow?" |
| N005b (new) | "Today, both halves. Net worth first, with duration. Then the lending rates your borrowers actually pay." |
| N008–N009 | Cut from speech; exam-signal badge and goal strip on N005b's card. |

### M2 · Story names taken; generic banks instead of South Bank and Coastal Bank (Medium)
**Lines:** header "Story", N010–N013, N077, N087 (Meera: South Bank's dealer since C04b; banned in new roles); Ramesh
(A21's traveller; C09b already renamed one); Priya (unused, but replace with the pair below for one consistent cast);
"Bank A" / "Bank B" (N025–N046).
**Fix:** South Bank's treasury floor, Bengaluru (continues D05). Mr. Venkat (treasury head) runs the duration sums for
**South Bank** (Bank A's figures); **Coastal Bank** (D05's rival) is the "your turn" (Bank B's figures). Sahana asks the
plain questions. Borrowers: **Mrs. Nalini** (home loan, external benchmark) and **Shanthi Textiles** (term loan, one-year
MCLR); both names are unused in the course (grep 2026-12-07). Rename in `numericals.md`, `practice.md` (if named),
`map_nodes.md`, header. N077: "Back to the two phone calls. Mrs. Nalini's rate moves within three months; Shanthi
Textiles waits. Now we can say why." N087: "Can the branch raise Shanthi Textiles' spread next month just because market
rates went up?"

### M3 · Wrong reason for the W weight (Medium)
**Lines:** N021 ("Because a bank's liabilities are smaller than its assets—equity fills the rest"), N035.
**Problem:** W = RSL ÷ RSA weights each side's duration by its rupees, because the gap is expressed per rupee of
rate-sensitive assets. RSA and RSL are only the rate-sensitive parts; RSL can exceed RSA (the IIBF book's own
illustration has W = 1.02). The draft's reason invites the wrong belief that W is always below one. (The D06b draft's
N003 repeats the same wrong reason: hand-over.)
**Fix:**

| Line | Replace with |
|---|---|
| N021 | "That is the commonest exam slip. A duration counts only as much as the rupees behind it." |
| N021a (new) | "The gap is measured per rupee of rate-sensitive assets, so liability duration is scaled by R-S-L over R-S-A." |
| N021b (new) | "Usually W is below one. But if rate-sensitive liabilities exceed rate-sensitive assets, W is above one. The formula still holds." |
| N035 | "M-D-L, because W is R-S-L over R-S-A. Weight the liability side by its rupees, every time." |

### M4 · D05 content re-taught instead of recalled (Medium)
**Lines:** N014–N016 (two perspectives, both analyses, five per cent currency rule), N049 + N052–N053 (outlier test as
new), N014 card "TGA → NII · DGA → MVE".
**Problem:** D05 c2 already taught M-V-E (N108), D-G-A (N108a), the outlier test (N109–N109b: two hundred basis points,
more than twenty per cent, "a bank singled out for a closer look") and IRRBB "issued, coming" (N110–N110a). Re-teaching
costs time and sounds repetitive; recall is the teaching method's move.
**Fix:**

| Line | Replace with |
|---|---|
| N014 | "Last class gave R-B-I's two views of rate risk: this year's N-I-I, and the value of net worth. Which tool watched net worth?" (H: 3 s) |
| N015 | "Duration gap analysis, D-G-A. R-B-I wants every bank to run it on its whole balance sheet, with gap analysis beside it." |
| N016 | Cut from speech; keep the card "Separate D-G-A for any currency ≥ 5 % of global assets or liabilities". |
| N049 | "Now recall last class's outlier test. A two hundred basis point jump: what fall in net worth makes R-B-I look closer?" (H: 3 s) |
| N049a (new) | "More than twenty per cent of M-V-E, measured on the banking book. South Bank's thirty-seven per cent fails that test." |
| N052–N053 | Second pause question becomes: "If South Bank's gap were zero, what would a rate jump do to its net worth?" Answer: "Almost nothing. Matched durations move together." |

### M5 · Plan's compare question kind and one misconception missing; monthly review vs reset not spoon-fed (Medium)
**Lines:** Chapter 3 (N054–N076); plan §D06 misconceptions ("some think MCLR changes with every repo change"); question
kinds "compare (base rate vs MCLR vs EBLR)".
**Problem:** the three benchmarks are taught in sequence but never compared side by side, and the most common branch
confusion (a bank "revised MCLR this month", so why didn't my rate change?) is not addressed. The draft's N068 covers only
the EBLR half of the plan's misconception pair.
**Fix:** add after N067 (cards may hold the table):

| Line | Add |
|---|---|
| N067a | "Now the comparison the exam likes. Base Rate: one rate per bank, reviewed at least every quarter, for loans from July twenty ten to March twenty sixteen." |
| N067b | "M-C-L-R: the bank's own newest cost of money, published every month, for loans from April twenty sixteen." |
| N067c | "E-B-L-R: an outside rate the bank does not control, reset at least every three months." |
| N068 | "A common mix-up: M-C-L-R is published every month, so every loan changes every month. No. A loan changes only on its own reset date." |
| N068a | "A second one: M-C-L-R moves with every repo change. No. It moves only as the bank's own cost of funds moves, and that lags." |
| N068b | "And a third: E-B-L-R loans change daily. No. At least once in three months, on the dates in the loan agreement." |
Compare card: three columns (Base Rate · MCLR · EBLR) × rows (who sets it · what drives it · review / reset · which loans · from when).

### M6 · MCLR reset wording not confirmable (Medium)
**Lines:** N063 ("Reset period is one year or lower, matching the linked MCLR tenor, anchored to first disbursement"),
N092 ("anchored to first disbursement"), F22.
**Problem:** the IRA25 text could not be opened. The 2016 Master Direction as known says the reset periodicity is one year
or lower and is written into the loan contract, and reset dates may be linked to the date of sanction or to the MCLR
review date; the MCLR "prevailing on the day the loan is sanctioned" applies till the next reset. "First disbursement"
and "must match the tenor" may come from a later text, but neither is confirmed.
**Fix:** until F22 is re-verified, speak only what holds either way: N063 "The reset period is one year or less, written
in the loan agreement. A loan on one-year M-C-L-R usually resets once a year." N063a "Between resets, the rate fixed at
the start stays, whatever the monthly M-C-L-R does." N092 "…four parts, published monthly, reset at most a year apart."
If the re-read confirms "first disbursement", restore it on the card only.

### M7 · EMI line crowded and off the core (Medium)
**Line:** N071 ("fixed-rate switch on EMI personal loans is optional; no negative amortisation stays mandatory").
**Problem:** three unexplained terms (EMI, fixed-rate switch, negative amortisation) in one line, about a separate
circular; it costs a confusion and adds little to the lesson's question kinds.
**Fix:** card only (text in H1 table). Practice Q5 stays (the card carries it).

### M8 · Template lines (Medium)
**Lines** (from `template_lines.py`): N001, N002 ("Phone on silent"), N013 ("Hold your guess"), N014, N036, N054, N077
("Chapter one / two / three / four."), N020 and N068 ("Many (of you) think"), N033, N051, N073, N087 ("Pause check for
chapter…"), N035, N053 ("One thing to remember"), N075 ("Three, the twist"), N098.
**Fix:** N001 / N098 see M9; N002, N013, N014, N035, N049, N068 see M1, H2, M4, M3, M5. Others:

| Line | Replace with |
|---|---|
| N020 | "Here is where most answers go wrong. Is duration gap just M-D-A minus M-D-L?" (H: 3 s) |
| N033 | "Quick check before we put rupees on it. What does modified duration tell you about a one per cent rate move?" |
| N036 | "South Bank's gap is plus one point eight five years. Mr. Venkat's real question: what does that do to net worth?" |
| N051 | "Your check. South Bank's gap is positive and rates fall instead. Does M-V-E rise or fall?" |
| N053 | "Almost nothing; matched durations move together. Remember the order: gap, times R-S-A, times the rate change, then the minus sign." |
| N054 | "Net worth is measured. Now Mr. Venkat's second question: how fast does a repo move reach a borrower?" |
| N073 | "Try these on the treasury floor. How often must an E-B-L-R loan be reset?" |
| N075 | "The four parts of M-C-L-R I just named. Now a harder one: can a bank cut an E-B-L-R spread after eighteen months?" |
| N076 | "Yes, but only cut, and only to keep customers, fairly across a loan category. That has been allowed since October twenty twenty-five." |
| N087 | (M2 text) |

### M9 · Greeting and goodbye reuse a pattern; "tonight", "next class" (Medium)
**Lines:** N001 (A18 "Good to see you back at the desk…"; C02b "Keep your pen and calculator handy"), N098 (A18 / A22
"That wraps up…", C02b "Close the notebook for tonight, and I'll meet you in the next class", B02).
**Fix (checked against greetings.md, unused; picks up D05's goodbye "Next, Mr. Venkat puts a number on net worth
itself"):**
- N001: "[warmly] Back on the treasury floor, everyone. Mr. Venkat has his number for net worth ready, and Sahana has her calculator out."
- N098: "[warmly] Net worth has a number now, and every loan rate has a route. Mr. Venkat's next question: reshape the book, or hedge it?"
  (N097's teaser then merges into N098; delete N097 or keep it as the card only.)
Update the D06 row in `greetings.md` (replace "(draft)").

### M10 · Fact-sheet export defect and stale rows (Medium)
See the section above: every table shifted one cell, headings inside tables, F24 repo 5.50 %, F22 unconfirmed; add F31–F36;
fix header file names.

### M11 · Digits, dashes and Greek names spoken; header (Medium)
**Lines:** digit N060 ("CET1"); dashes in 16 lines (list above); "delta E" / "delta i" (N039, N040, N042, N053, N091).
Header: "1,867 words … ≈ 14.8 min at 150 wpm" (rule is 140 wpm); "12–15 min" (now 18–20); say-it-right block in the old
spelled style; "Facts: D06_fact_sheet".
**Fix:** no digits or dashes in N-lines (split or use commas); say "the change in equity, E" once, then "the change in
equity"; "the rate change" for Δi. N039: "R-B-I's formula: the change in equity equals minus M-D-G, times R-S-A, times the
rate change." N091: "Node one: the duration gap, M-D-A minus W times M-D-L, and the change in equity, minus M-D-G times
R-S-A times the rate change." Rewrite the header in D05 c2's form (status, plan, syllabus, facts path, rule version with
6.00 %, greeting / goodbye, story, **confusion points (a)–(e)**, holds, say it right (hyphenated in script; spoken in full:
basis points, the change in equity, Treasury Bills), not in this video, cue sheet, length at 140 wpm with chapter
minutes).

### L1 · Exam signal and scope lines (Low)
N008 (exam signal) and N095 ("This lesson fully covered… replay that chapter tonight") → badge / card only; "tonight"
goes. N094: keep as the self-check, plain.

### L2 · Key-press wording (Low)
N041: "Press one point eight five, times ten thousand, times two, then the per cent key: three hundred seventy." (no
"equals" after %). N046: "Both routes give thirty-seven per cent." ("to the last rupee" is loose for crore figures.)

### L3 · Eight per cent weight (Low)
N060 card: "8 % = CET1 5.5 % + capital conservation buffer 2.5 %" (the draft's "eight percent CET1 requirement" drops
the buffer; CET1 minimum alone is 5.5 %).

### L4 · Book trap: EBLR date (Low)
Add a trap card on N066: "Some books: EBLR from 1 Apr 2020 ✗ · retail and small firms 1 Oct 2019; medium firms 1 Apr
2020" (F33).

### L5 · Book note: equity in MDOE (Low)
Card on N044: "RBI's change in equity uses net worth. Some books compute leverage on capital funds (Tier 1 + Tier 2): use
what the question gives." (F34)

### L6 · Switchover not taught (Low; examiner Q9)
Add one line or card in Chapter 3: "An old M-C-L-R or Base Rate borrower can switch to E-B-L-R; if they could prepay free,
the switch carries no fee beyond reasonable costs." (F27; re-check wording with IRA25 para 41.)

### L7 · Optional tie-in: today's hike on South Bank's net worth (Low)
If length allows, after N046: "And the real half per cent from December? One point eight five times ten thousand times
zero point five per cent: ninety-two and a half crore." (Numericals row above.) Skip if the lesson passes 19.5 min.

### L8 · Practice, numericals, map (Low)
- `practice.md`: Q7 needs Macaulay → modified (MD = D ÷ (1 + y)); C06 teaches it, so add "(recall from the bond class)"
  to the question; add one **compare** MCQ (Base Rate vs MCLR vs EBLR: which is reviewed monthly / reset at least
  quarterly / one per bank) and one **sign** MCQ (negative MDG, rates rise: MVE?). Rename banks / borrowers (M2).
- `numericals.md`: add the D05 homework answer, the 6.00 % EBLR sum (H2), the optional +50 bps ΔE (L7); rename banks.
- `map_nodes.md`: node 4 card "Repo 6.00 % (4 Dec 2026)" if the rate appears; add the compare card under nodes 3–4.
- Delete `review_pending.md` at lock; rebuild voice files; `voice_lint.py --fresh` exit 0; `sync_narration.sh D06`.

## Examiner: ten hard questions (from the syllabus, fact sheet and recalled items)
| # | Question | Answerable from D06 c1? | After fixes |
|---|---|---|---|
| 1 | RSA 12,000, RSL 10,800, MDA 2.5, MDL 1.0: MDG? (Trap 1.5) | ✓ (2.5 − 0.9 = 1.6) | ✓ |
| 2 | Same bank, equity 900, +200 bps: % fall in MVE; outlier? | ✓ (1.6 × 12,000 × 2 % = 384; 42.7 %; yes) | ✓ |
| 3 | RSL exceeds RSA: is W above or below one, and does the formula change? | ✗ (draft implies W < 1) | ✓ (M3) |
| 4 | Negative MDG and rates rise: does MVE rise or fall? | Partly (sign never shown for a negative gap) | ✓ (practice sign MCQ, L8) |
| 5 | Which is not part of MCLR: tenor premium / negative carry / credit risk premium / operating cost? | ✓ | ✓ |
| 6 | MCB 7 %, RoNW 14 %, CRR 3 %: marginal cost of funds and negative carry? | ✓ (7.56 %; 0.2338 %) | ✓ |
| 7 | Repo +25 bps; EBLR loan at repo + 2.75: new rate and latest date it must apply? | ✓ (within three months) | ✓ (with today's 6.00 %) |
| 8 | Bank revised one-year MCLR this month; a borrower's reset is in five months: when does his rate change? | ✗ (not spoon-fed) | ✓ (M5) |
| 9 | Can an MCLR borrower move to EBLR without charges? | ✗ (F27 not taught) | ✓ (L6) |
| 10 | Can a bank raise the other spread components of an EBLR loan after eighteen months? Reduce them? | Partly (reduce ✓; raise not stated) | ✓ (M8 N076) |
Draft: 6 of 10 fully; after fixes: 10 of 10.

## Hand-over for D06b
- **Warm-up must answer D06's homework**: R-S-A five thousand, R-S-L four thousand, M-D-A three, M-D-L one → W = 0.8,
  **M-D-G = 2.20 years** (`4000 ÷ 5000 × 1 = 0.8; 3 − 0.8 = 2.2`). Pick up D06's teaser "reshape the book, or hedge it?"
  (now in D06's goodbye, M9).
- **D06b draft N003 repeats D06's wrong W reason** ("liabilities are usually smaller than assets"): use "each duration
  counts by its rupees; W can exceed one" (M3).
- D06b draft: greeting "Last class we measured the duration gap…" and N002 "phone silent" need replacing; story "Apex
  Bank" with an unnamed woman treasury head → **South Bank, Mr. Venkat, Sahana, Coastal Bank**.
- Policy rate 6.00 % (SDF 5.75 %, MSF / Bank Rate 6.25 %) if any rate appears; PV01 cap removed 19 Oct 2026 (trap);
  IRRBB "issued, coming" (D05 N110) with the full six-shock framework and sound-practices card taught there; the
  rationalisation draft (proposed 1 Apr 2027) still not taught unless issued by 31 Dec 2026.
- D06 used the names Mrs. Nalini and Shanthi Textiles; do not reuse them in new roles.
