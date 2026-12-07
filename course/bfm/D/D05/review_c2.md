# D05 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07): `script_class.md` c2, `numericals.md`, `practice.md`, `map_nodes.md`, `voice_class.md`,
  fact sheet `research/bfm/facts/D5.1-D5.2_D05.md` (F1–F39), `course/bfm/greetings.md` (row D05), `research/bfm/coverage.csv`
  (D5.1–D5.5); `review_c1.md` (every finding); neighbours D04 c3 (homework N097, preview N098, goodbye N099), D01b c3
  (N018a), the D06 draft warm-up (hand-over only; D06 is under its own review); CLAUDE.md (2026-12-07 rules),
  `lesson_spec.md`, `teaching_method.md` §7; models `D04/review_c2.md`, `D03/review_c2.md`.
- **Tool runs:**
  - `plain_check.py course/bfm/D/D05/script_class.md` → 0 to fix ✓ (and by eye: every short form has its full form at
    first use; two small term gaps, L3).
  - `template_lines.py` (same file) → nothing ✓.
  - `sameness.py --lesson D05` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py course/bfm/D/D05 --fresh` → 1 file, 0 failing, 2 parts ✓.
  - My own count: **141 spoken lines, 2,572 words, 87 s holds → 18.37 + 1.45 = 19.82 min** ✓ (≤ 20.0; header's 19.8 ✓).
    Longest line 25 words (N124), **none over 25** ✓. **0 digits, 0 dashes, 0 symbols, 0 lesson codes spoken** ✓.
  - Chapters: warm-up 1.23 · opening 0.62 · Ch 1 3.63 · Ch 2 4.59 · Ch 3 5.07 · Ch 4 3.53 · close 1.16 min; all under 6 ✓.
- **Verdict: ADOPT WITH FIXES.** Every High and Medium of c1 is fixed, every sum is right, and every rule I could check
  holds. One new Medium is a **cross-lesson clash**: locked D01b N018a teaches N-I-M over *earning assets*, while D05
  teaches *average total assets* as "the formula we use" and earning assets as the trap. The fix is a one-line D01b c4
  edit (exact text below). Plus six Lows in D05 (net **+5 words → 19.86 min**; +16 → 19.94 with the optional L3 / L4 lines).
  Apply M1 and the Lows at the lock, rebuild the D05 and D01b voice pages, re-run the four tools, lock D05 as c3:
  **no further re-review needed.**
- **Counts: 0 H · 1 M · 6 L.**

## What I actually read (fetched text treated as data)
| Text | Result |
|---|---|
| rbi.org.in DGA circular (NotificationUser Id=6081) via WebFetch | **Blocked** (HTTP 418). `website.rbi.org.in/documents/…/COVER41110.pdf` and `…/41110ANN_1.pdf` redirect (301) to the RBI home page; `rbidocs.rbi.org.in/rdocs/notification/PDFs/41110ANN_1.pdf` serves a CAPTCHA page. Stopped there; not worked around. |
| Web search (standard) on the 2010 DGA circular and RBI PDFs | Search extracts from RBI PDFs (website.rbi.org.in) quote: DGA required "vide circular dated November 4, 2010" in addition to TGA; buckets by "residual maturity / re-pricing dates"; a revised bucket list that includes "over 10 years and up to 15 years" and "over 15 years"; "a drop of more than 20% of the MVE as a result of a standardised interest rate shock of 200 basis points are considered outlier from supervisory perspective". **Supports N044's spoken range "one day to over fifteen years", N109–N109a and F35** (secondary extracts of primary text; full table still "check at the freeze", as the card says). |
| Web search on ALM Directions 2025 (commercial banks id=13147; AIFI / LAB / RCB siblings) | Snippets only: Board / ALCO approve the classification of items into buckets "based on estimates of behavioural patterns … from past data or empirical studies"; demand deposits split into core and volatile parts. **No "three years of data" wording found** → F16's figure stays unspoken ✓ (N046–N046a say only "study past customer behaviour"). F14 bucket list, F21 EaR-limit wording: not seen in the 2025 text; script speaks only "the Board approves a limit" (also old ALM99/RMS99 practice) — acceptable, re-check at the freeze. |
| Web search on IRRBB status (Forthcoming Instructions Directions 2025, id=13137) | "effective date shall be communicated separately"; "implementation dates … have not yet been notified"; no 2026 notification found ✓ (N110, N110a). |
| IRACP 2025 paras 58, 124–125, 128, 132–133, 139C–D | Not re-opened by me (rbi.org.in blocked); rest on review_c1's reading. N082–N083a, N095–N096 match it; N095's framing is slightly muddled (L2). S-N-F-A is gone from speech ✓ (F34 records why). |
| BCBS SRP31 | Not re-opened; only on cards (automatic vs behavioural options N023 card; ΔEVE > 15 % of Tier 1 on the N110 badge). |

## c1 findings: fixed or justified
| c1 | Status |
|---|---|
| H1 plain words | **Fixed.** Full forms at first use: N-A-R-C-L N002, I-R-R N016, N-I-I N016a, T-G-A N041, I-R-S N044a (with the swap warning), R-S-A / R-S-L N047, N-I-M N078, N-P-A N082, M-V-E N108, D-G-A N108a, I-R-R-B-B N110; R-B-I as ever. Plain lines for repricing (N016c), net worth (N016b), benchmark (N021), repo (N022), yield (N028), coupon (N029), rate sensitive (N042–N042a), floating and call money (N049a), basis point (N071), asset- / liability-sensitive (N058b), average total assets (N078a), accrual (N083), reversal (N083a), earnings at risk (N107), outlier (N109b), simulation (N112). Five confusion points in the header, each with a second example ✓. Small gaps: Treasury Bill and principal spoken without a plain line (L3). |
| M1 warm-up | **Fixed.** D04 c3 homework answered (₹90 cr cash, ₹510 cr security receipts; D04 F33) and its preview repeated word for word (N005) and settled at N059 ✓. |
| M2 story | **Fixed.** South Bank treasury, Bengaluru; Mr. Venkat, Sahana; rival Coastal Bank. No Kaveri, Meera, Godavari in any D05 file ✓. |
| M3 basis-risk sum | **Fixed** (N102a–N102f, F38, numericals, practice A4) ✓. |
| M4 NIM denominator | **Fixed** in D05 (N079–N081, F23, F24, F36). But see new M1: D01b still teaches the other base. |
| M5 current deposits / three years | **Fixed** (N045–N046a, N052a); the unconfirmed figure is off speech, cards and map ✓. |
| M6 next reset | **Fixed** (N061–N062a; practice B2) ✓. |
| M7 S-N-F-A | **Fixed** (cut; F26 / F34 explain) ✓. |
| M8 template lines | **Fixed**; tools clean ✓. One leftover from the cut: N031 still says "Three situations" (L1). |
| M9 greeting / goodbye | **Fixed**; picks up D04's goodbye; "tonight" gone; `greetings.md` row D05 updated; no repeat found ✓. |
| M10 digits / symbols | **Fixed** (0 in speech) ✓. |
| M11 fact sheet | **Fixed** (F1–F39 in tables, headings outside tables, bis.org link right). Small header slips (L5). |
| M12 length / header | **Fixed**: 19.82 min, chapters < 6 ✓. |
| L1–L10 | Done ✓ (L5 coverage D5.5 → D06b applied; L9 embedded losses carried by practice C5 only, see L6; L10 claims.csv skipped as D01–D04). |

## Numericals (solved twice on the basic calculator)
| Sum | Keys | Second route | Result |
|---|---|---|---|
| Warm-up (N002–N004) | `600 × 15 % =` 90; `600 − 90 =` 510 | `600 × 85 % =` 510; 90 + 510 = 600 | ✓ ₹90 cr / ₹510 cr |
| Sum 1 gap (N048–N055) | `4200 + 1100 + 500 =` 5800; `3600 + 900 + 700 =` 5200; `5800 − 5200 =` 600 | pairs 600 + 200 − 200 | ✓ +₹600 cr |
| Trap N056 | `5200 + 600 =` 5800 → 0 | — | ✓ |
| Bucket N061–N062a | next reset 5 m → over 3–6 m; 2 m → 29 d–3 m | maturity later both times | ✓ |
| Sum 2A (N070–N073) | `600 × 0.75 % =` 4.5 | 600 × 0.0075 | ✓ +₹4.50 cr |
| Sum 2B (N074–N077) | `4100 − 4900 =` −800; `800 × 0.5 % =` 4 → −4 | 20.5 − 24.5 | ✓ −₹4.00 cr; slip `800 × 50 % =` 400 ✓ |
| N077a | (−)(−) = + | — | ✓ |
| Sum 3 NIM (N085–N091) | `6000 × 9.5 % =` 570; `2500 × 7.2 % =` 180; 750; `750 − 30 =` 720; `7500 × 5.4 % =` 405; `1000 × 6.5 % =` 65; 470; `720 − 470 =` 250; `250 ÷ 10000 × 100 =` 2.5 | 7.2 % − 4.7 % = 2.5 % | ✓ 2.50 %; traps `280 ÷ 10000 × 100 =` 2.8, `250 ÷ 8500 × 100 =` 2.9411 ✓ |
| N093–N094 | `1000 × 0.25 % =` 2.5 → −2.5 | 1000 × 0.0025 | ✓ −₹2.50 cr |
| **Basis N102a–N102f** | gap `500 − 600 =` −100; `100 × 1 % =` 1 → (−)(−) +1; actual `500 × 1 % =` 5, `600 × 0.5 % =` 3, `5 − 3 =` 2 (fall) | (−5) − (−3) = −2 | ✓ gap +₹1 cr ✗, actual −₹2 cr ✓ |
| Homework N124 → D06 | `3200 − 4000 =` −800; `800 × 1 % =` 8 → (−)(−) +8 | −32 − (−40) = +8 | ✓ gap −₹800 cr, ΔNII +₹8 cr |
| Practice A1 | `1200 × 0.4 % =` 4.8 → −4.80 | 1200 × 0.004 | ✓ |
| Practice A2 | `11500 + 12500 =` 24000, `÷ 2 =` 12000; `1020 − 45 =` 975; `975 − 675 =` 300; `300 ÷ 12000 × 100 =` 2.5 | 8.125 − 5.625 | ✓ 2.50 % |
| Practice A3 | −450 + 650 = 200 | 3750 − 3550 | ✓ +₹200 cr |
| Practice A4 (basis) | gap +100 → +1; `800 × 0.5 % =` 4; `700 × 1 % =` 7; 4 − 7 = −3 | (+4) − (+7) | ✓ −₹3.00 cr |
| Practice B2 | 6 − 4 = 2 months to next reset → (c) | — | ✓ |

## Continuity
- **From D04 c3:** homework (N097: cash and receipts) answered at N002–N004 ✓; preview (N098) repeated at N005 and settled
  at N059 ✓; greeting N001a picks up D04's goodbye ("Mr. Venkat from treasury picks up the rate question") ✓.
- **To D06:** homework N124 (gap −₹800 cr → ΔN-I-I +₹8 cr) and preview N125 (net worth; how fast lending rates follow
  = duration gap, then MCLR / EBLR) are clean hand-overs; goodbye N126 names Mr. Venkat and net worth. **The D06 draft
  warm-up still asks a different recall (₹6,000 / ₹4,800 cr, +0.5 %) and opens with "Good to see you here today… Phone on
  silent"; its story is "branch manager Meera". That is for the D06 review to fix**: warm-up answers +₹8 cr, greeting
  picks up "puts a number on net worth", South Bank / Mr. Venkat (not Meera). Noted, not a D05 finding.

## Voice text: short forms written plain
`voice_class.md` writes NII ×40, RBI ×20, RSA ×12, RSL ×12, NIM ×10, NPA ×9, MVE, IRS, IRRBB, IRR, DGA ×2, TGA ×1 plain
(NARCL already in `keep_spelled`). Most have no vowel pattern that makes a word. **Risk: "NIM" ("nim") and "IRR"
("ear" / "irr")** could be read as words; NII and NIM are also plain in locked D01b–D04, so this is shared (L6).

## Findings

### M1 · D01b teaches NIM over earning assets; D05 teaches average total assets (Medium; 0 words in D05, +1 in D01b)
**Lines:** D01b c3 N018a "Net interest margin, N-I-M, is that net interest income as a share of the bank's earning
assets." · card "NIM = NII ÷ earning assets". D05 N079–N081, N091, N098–N099.

**Problem:** a learner who watched D01b meets D05 saying "R-B-I's own bank statistics divide by average total assets…
That is the formula we use", and "divide by earning assets … both wrong" (N091). Two lessons of one course give two
answers to the exam's favourite N-I-M trap. D05 is right (F23: RBI Statistical Tables and Bulletin; F36 book conflict).

**Fix (D01b c4, one line; same Module D session):**
- D01b N018a → "Net interest margin, N-I-M, is that net interest income as a share of the bank's average total assets."
  (18 words, +1) · card "NIM = NII ÷ average total assets (D05 shows the earning-assets variant)" [D01b fact row for NIM,
  or cite D05 F23].
- Add a line to D01b's status "c4 (2026-12-07): N018a base aligned with D05 (review D05 c2 M1)"; rebuild D01b's voice
  page, `voice_lint.py --fresh`, `sync_narration.sh D01b`, re-publish at the same link. D01b length +0.01 min.

### L1 · N031 says "Three situations" but only two are asked (0 words)
N036–N037 were cut for length (the third situation is a card on N035).
- N031 → "Two situations from Mr. Venkat's desk. Name the risk in each." · cue "two folders on the desk".

### L2 · N095–N096: "turns N-P-A" fights the answer "the guarantee delays the N-P-A label" (−1 word)
IRACP para 58: a Central Government guaranteed loan is not classed N-P-A until the Government repudiates, but that
exemption is "not for the purpose of recognition of income".
- N095 → "A loan with a Central Government guarantee is over ninety days overdue. May the bank keep booking its interest?"
  (19 words, +3) · card "Govt-guaranteed loan, > 90 days overdue: keep accruing?"
- N096 → "No. The guarantee keeps it out of N-P-A until the Government refuses to pay, but income still waits for cash."
  (20 words, −4) · card unchanged "guarantee delays NPA status only, not income recognition · reverse, cash basis" [F25, F33].
- Header confusion point (d) and map node 5 already say this; no change there.

### L3 · Two terms spoken without a plain line (+6 words; +5 optional)
- N022 → "Say loans follow the Treasury Bill rate, the rate on short government borrowing, and deposits follow the repo rate,
  R-B-I's lending rate to banks." (24 words, +6). Card unchanged.
- Optional, N042 → "An asset or liability is rate sensitive in a period if it matures, or pays back part of the loan amount, in that
  period." (24 words, +5) — only if room; "principal" is common to officers.

### L4 · N088: borrowings' amount and rate only on the card (optional, +6 words)
- N088 → "Deposits cost four hundred five: seven thousand five hundred crore at five point four per cent. Borrowings, one
  thousand crore at six point five: sixty-five." (25 words, +6). Take it only if the total stays ≤ 20.0 (it does:
  19.94 min with L1–L4 and the optional L3 line all taken).

### L5 · Fact sheet header slips (0 words)
- Line 2: "Rows cited as [F1]–[F37]" → "[F1]–[F39]".
- "Verify at the freeze": renumber 1, 2, 3, 4 in order (now 1, 3, 4, 2). Add to item 3: "review_c2 (2026-12-07): RBI PDF
  search extracts show buckets 'over 10 years and up to 15 years' and 'over 15 years', and the 200 bp / 20 % of MVE
  outlier wording; full ALM25 text still to read." Same note on F35's Source cell.

### L6 · Practice and voice clusters (0 words)
- `practice.md` A2: "including ₹45 crore accrued on accounts that have turned NPA and is still unpaid" → "…that have turned
  NPA, still unpaid".
- `practice.md` C5 (embedded loss) tests a card the video cut: label it "(stretch: book depth, not in the video)" or drop it.
- Voice: write in `course/bfm/D/STATUS.md` (shared-file request for the Module A session): consider adding **NIM** and
  **IRR** to `keep_spelled` in `tools/voice/say_it_right.json`; if added, rebuild D01b–D05 voice pages. Until then the
  owner's ear on the first take decides; no script change.

### Optional (not a finding)
The greeting "we move upstairs today" reads oddly after D02–D04 at the Guntur branch (the treasury is in Bengaluru).
If wanted: N001a "Right, class, we move to Head Office today. Mr. Venkat promised to take the rate question, and the
treasury floor is ours." (+2 words; update `greetings.md` row D05). Fine to leave.

**Length after M1 (D01b only) and L1–L3 (required parts):** 2,577 words ÷ 140 = 18.41 + 1.45 = **19.86 min** ✓
(Ch 1 3.67, Ch 3 5.07 min). With the optional L3 and L4 lines: 2,588 → **19.94 min** ✓. Re-run the four tools.

## Examiner: ten hard questions (c2)
| # | Question | Answered? |
|---|---|---|
| 1 | Which of cash, current deposits, savings deposits, capital is placed by a behavioural study rather than non-sensitive? (savings) | **Yes** (N045–N046) |
| 2 | RSA ₹2,000 cr, RSL ₹2,500 cr, rates +100 bps: ΔNII? (−₹5 cr) | **Yes** (N074–N077, sign card) |
| 3 | Negative gap, rate cut: NII? (rises) | **Yes** (N068–N069, N077a) |
| 4 | Three-year floating loan, next reset in 40 days: bucket? (29 days–3 months) | **Yes** (N062a, practice B2) |
| 5 | NIM from opening / closing total assets with ₹45 cr unrealised NPA interest | **Yes** (N078a, N082–N091, practice A2) |
| 6 | Which view uses DGA, and what does it protect? (economic value; MVE / net worth) | **Yes** (N108–N108a) |
| 7 | Operative outlier test at 31 Dec 2026? (200 bp shock, MVE fall > 20 %) | **Yes** (N109–N109b) |
| 8 | Is the six-shock IRRBB framework in force; was it from 1 Apr 2019? (no; issued, coming) | **Yes** (N110–N110a) |
| 9 | Gap says NII rises, but deposit rates fall less than loan rates: which risk, and the rupee effect? | **Yes** (N102a–N102f, practice A4) |
| 10 | When is a separate gap statement needed for a foreign currency? (≥ 5 % of global assets or liabilities) | **Partly** (card on N064 only; cut for length, accepted) |

Score 9 yes, 1 partly (card).

## Teaching-method checklist (§7)
All items Yes: retrieval of D04's homework and preview (#2); a recall check in every chapter (Ch 1 N031–N035 / N038,
Ch 2 N039–N040 / N057 / N061–N064, Ch 3 N068 / N093 / N095, Ch 4 N098 / N102b / N114); wrong beliefs named and broken
(positive gap = safe N057–N058, current deposits in the gap N056, keying seventy-five N071a, dropped sign N077, earning
assets N091, gap blind to basis N102f); board marks on the spoken word; one question per idea; map filled from memory
first (N121–N122); one light moment per chapter at most (Mr. Venkat's smile, Sahana's questions); no template slots.
