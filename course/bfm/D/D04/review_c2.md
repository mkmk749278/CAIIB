# D04 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07): `script_class.md` c2, `numericals.md`, `practice.md`, `map_nodes.md`, `voice_class.md`,
  fact sheet `research/bfm/facts/D3.1-D3.2_D04.md` (F1–F43), `course/bfm/greetings.md`; `review_c1.md` (every finding);
  neighbours D03 c3 (locked: homework N096, preview N097–N097a, goodbye N098; fact sheet `D3.2_D03.md` F5, F15) and the
  D05 hand-over (homework, preview, Mr. Venkat); CLAUDE.md (2026-12-07 plain words, 18–20 min, voice and sameness),
  `lesson_spec.md`, `teaching_method.md` §7; model `D03/review_c2.md`.
- **Tool runs:**
  - `plain_check.py` → 0 to fix ✓.
  - `template_lines.py` → nothing ✓.
  - `sameness.py --lesson D04` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py course/bfm/D/D04 --fresh` → 1 file, 0 failing, 2 parts (9,185 + 5,608 characters) ✓.
  - My own count: **133 spoken lines, 2,539 words, 85 s holds → 18.14 + 1.42 = 19.55 min** ✓ (≤ 20.0; header's 19.6 ✓).
    Longest line 25 words (N011a), none over ✓. **0 digits, 0 dashes, 0 lesson codes spoken** ✓.
  - Chapters: warm-up 1.50 · Ch 1 1.96 · Ch 2 4.08 · Ch 3 4.75 · Ch 4 2.14 · Ch 5 3.85 · close 1.26 min; all under 6 ✓.
  - Every N-line's spoken text checked by eye against its cue and [F] rows (below).
- **Verdict: ADOPT.** Every High and Medium of c1 is fixed; every rule I could check and every sum is right. Seven Lows
  below (net **+23 words → 19.72 min**, Chapter 5 → 4.0 min). Apply them at the lock, rebuild the voice page, re-run the
  four tools, and lock as c3: **no further re-review needed.**
- **Counts: 0 H · 0 M · 7 L.**

## What I actually read (fetched text treated as data)
| Text | Result |
|---|---|
| rbi.org.in IRACP 2025 (id=13146), RSA 2025 (id=13145) via WebFetch | **Blocked** (HTTP 418; m.rbi.org.in redirects to the home page). Not worked around. IRACP paras 68(2), 85, 90, 91, 95, 108, 110–111 + Illustrations II / III, 121 and RSA 6(8), 6(13), 6(14), 6(16), 52–54, 58–62, 64 **rest on review_c1's reading** of the RBI pages (2026-12-07). Every script line matches that reading: ECGC only for doubtful (N045, N045d, N060a); CGTMSE at any NPA stage (N045b); cover = least of % of outstanding / % of unsecured / cap (N053 card, N060); suspense first and never a provision (N049); 10 % test on the outstanding (N058); no PCR minimum (N043); loss written off or 100 % (N036). |
| pib.gov.in PRID 1755466 / 1755511, and two mirrors of the FAQ | **Blocked** (403). Web search (Business Standard, Business Today, Free Press Journal, The Hans India, Sep–Oct 2021) agrees: GoI guarantee up to ₹30,600 crore, five years, invoked on resolution or liquidation for the shortfall to SR face value; 15 % cash / 85 % SRs; ~₹2 lakh crore in phases; PSBs 51 % of NARCL; IDRCL PSBs / public FIs ≤ 49 %. **NARCL got its RBI certificate of registration under SARFAESI s. 3 on 4 Oct 2021** (Business Today 6 Oct 2021; Business Standard 4 Oct 2021, quoting the IBA CEO): supports F41 / N082a, N086, N091 (secondary; primary at the freeze, as F41 already says). |
| **SARFAESI Act s. 13(1), (2), (3), (3-A), (4)**, as reproduced verbatim in the Supreme Court judgment, Civil Appeal 7145 of 2018, 1 Nov 2018, https://api.sci.gov.in/supremecourt/2018/7145/7145_2018_Judgement_01-Nov-2018.pdf (PDF read in full text) | **s. 13(1)**: security interest "may be enforced, **without the intervention of the court or tribunal**, by such creditor"; **s. 13(2)**: on default, where the account "is classified by the secured creditor as **non-performing asset**", notice to discharge "within sixty days"; **s. 13(4)(a)**: "take possession of the secured assets … including the right to transfer by way of lease, assignment or **sale** for realising the secured asset". **N078b ("take and sell security without going to court") is right in substance**; the "without court" words are s. 13(1), not 13(4); the NPA precondition is missing (L1). |
| IBC ss. 7(4), 12(3), 14, 21; threshold S.O. 1205(E) | indiacode not opened by me; rests on review_c1 (IBC 2019 Amendment Act PDF). Script lines N077–N080b match: s. 7 / 9 / 10, 14 days, s. 14 moratorium incl. SARFAESI, CoC of financial creditors, 180 / 330 days incl. litigation, 270 days as a trap. N081 speaks the 2026 Amendment only as "parts start in stages" ✓ (PLAYBOOK §4a). |
| ARC Directions 2025 | rests on review_c1 / F35: NOF ₹300 crore (by 31 Mar 2026, so in force at the cut-off), realise in 5 years, Board may extend to 8 ✓ (N086). |

## c1 findings: fixed or justified
| c1 | Status |
|---|---|
| H1 plain words | **Fixed.** Every short form with its full form at first use (N-P-A N010, C-R-E N002, E-B-I-D N002a, E-C-L N016, P-C-R N038a, E-C-G-C N044, C-G-T-M-S-E N045a, M-S-M-E N046, L-G-D N061, C-I-R-P / N-C-L-T N077, A-R-C N082, N-A-R-C-L N082a, I-D-R-C-L N083); I-R-A-C-P gone from speech; SARFAESI explained (N078b); committee of creditors in words; book vs realisable (N011a), interest suspense (N047a), haircut (N050a), basis point (N003a), gross / net N-P-A (N038), restructuring (N069), monitoring / specified period, capitalised interest, investment grade, operational creditor / corporate debtor, moratorium, liquidation, security receipt all get a plain line. Five confusion points in the header, each spoon-fed with a second example ✓. Small gaps: "promoters", "collateral", "review period" (L3–L5). |
| M1 warm-up | **Fixed.** D03 c3 homework answered exactly as worded (₹50 cr CRE standard 1 % = ₹0.50 cr + UFCE 40 % of EBID in the >30–50 % band = 40 bps = ₹0.20 cr → ₹0.70 cr; D03 F5, F15 ✓); D03's preview "security or guarantee first?" answered (N005–N006) ✓. |
| M2 story | **Fixed.** South Bank Guntur, Divya / Prakash / Sahana; Chilakaluripet Castings, Krishna Hardware ✓. No Kaveri, Deccan, Arjun, Meera ✓. |
| M3 ECGC / CGTMSE | **Fixed** (N044–N045d; practice Q3, Q5) ✓. |
| M4 loss twist | **Fixed** (N058 on the outstanding; N060 reason; N060a) ✓. |
| M5 haircut | **Fixed** (N050a card; numericals; practice Q2) ✓. |
| M6 NARCL is an ARC | **Fixed** (N082–N086a, N090–N091; practice Q9) ✓; now also backed by the 4 Oct 2021 registration reports. |
| M7 IBC 2026 / 270 days / specified period | **Fixed** (N081 + card, N080b, N075–N075d; practice Q7, Q8) ✓. |
| M8 sameness | **Fixed**; tools clean ✓. |
| M9 greeting / goodbye | **Fixed**; picks up D03's "Divya brings the full case file next"; "tonight" gone; `greetings.md` row D04 updated; no repeat anywhere in the repo ✓. |
| M10 length | **Fixed**: 19.55 min, Chapter 4 split into 4 / 5 ✓. |
| M11 fact sheet | **Fixed** (ids F1–F43 in order, sources rebuilt, headings above tables). L7 below adds the s. 13(1) citation. |
| L1–L9 | Done ✓. L5 coverage.csv left to the Module D coverage pass (accepted). L8 claims.csv skipped with reason, as D01–D03 c3 (accepted). |

## Numericals (solved twice on the basic calculator)
| Sum | Keys | Second route | Result |
|---|---|---|---|
| Warm-up (N002–N004) | `50 × 1 % =` 0.5; `50 × 0.4 % =` 0.2; `+` 0.7 | `50 × 1.4 % =` 0.7 | ✓ ₹0.70 cr |
| A (N029) | `80 × 15 % =` 12 | 8 + 4 | ✓ ₹12.00 L |
| B (N032–N034) | `120 − 50 =` 70; `50 × 40 % =` 20; 90 | 120 − 50 × 60 % = 90; trap 48 | ✓ ₹90.00 L |
| D-one second example (N034b) | `60 − 40 =` 20; `40 × 25 % =` 10; 30 | 60 − 40 × 75 % = 30; trap 15 | ✓ ₹30.00 L |
| C, total, GNPA, NNPA, PCR (N036–N038a) | 40; `12 + 90 + 40 =` 142; 240; `240 − 142 =` 98; `142 ÷ 240 × 100 =` 59.1666 | 1 − 98 ÷ 240 = 0.59167 | ✓ |
| Q1 D-three (N040–N041) | `50 × 100 % =` 50 | whole balance | ✓ |
| CGTMSE sub-standard (N045c) | `40 − 24 =` 16; `16 × 15 % =` 2.4 | 6 − 3.6 | ✓ ₹2.40 L (ECGC: ₹6.00 L) |
| Chilakaluripet (N049–N056) | 56; `20 − 25 % =` 15, 14; 42; `42 × 75 % =` 31.5; 10.5; `14 × 40 % =` 5.6; 16.1 | 42 × 25 % + 5.6; cover least of 42 / 31.5 | ✓ ₹16.10 L |
| Loss twist (N058–N060a) | `60 × 10 % =` 6 > 4; `56 × 75 % =` 42; 14 | `56 × 25 % =` 14; ECGC / no cover 56 | ✓ ₹14.00 L |
| Your turn (N063–N066) | 48; 30; `30 × 50 % =` 15; `18 × 25 % =` 4.5; 19.5 | slip (50 − 18) × 50 % + 4.5 = 20.5 | ✓ ₹19.50 L |
| Restructuring check (N075c–d) | 12 % ≥ 10 % ✓; 8 < 12 months → 4 more | — | ✓ not yet |
| Homework (N097) → D05 | `600 × 15 % =` 90; `600 − 90 =` 510 | `600 × 85 % =` 510 | ✓ ₹90 cr / ₹510 cr |
| Practice Q1–Q9 | 110; 12.5 (cover least of 37.5 / 24); 2.4; (c) 8 > 6; (b) 15; (b); (b); (b); (c) | — | ✓ all keys right |

## Voice text: short-form clusters
`voice_class.md` writes CGTMSE ×6, CIRP ×2, EBID ×4, NARCL ×13, IDRCL ×4, NCLT, MSME, ECGC, PCR, LGD, ECL plain; A-R-C stays
spelled (keep_spelled "ARC") ✓. Most will be read as letters (no vowel to make a word). **Risk:** **CIRP** ("serp"),
**EBID** ("ee-bid"; same in locked D03) and **NARCL** ("nar-kul") may be read as words. See L6.

## Findings (all Low; exact text, word deltas)

### L1 · N078b: SARFAESI's NPA precondition missing; "without court" is s. 13(1) (+16 words)
Replace N078b and add N078c (move the names-first card to N078b, the section card to N078c):
- N078b · "SARFAESI, a law of two thousand two, lets a bank recover a secured loan that is an N-P-A without going to court." (22 words) · card "SARFAESI = Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 · s. 13(1) no court or tribunal" [F40]
- N078c · "First a sixty-day notice to pay; if the borrower does not, the bank takes the security and sells it." (19 words) · card "s. 13(2): account NPA → 60-day notice · s. 13(4)(a): possession, incl. sale" [F40]
- (old N078b, 25 words, goes.) Reason: s. 13(2) applies only once the account "is classified … as non-performing asset" (an exam point); the "without intervention of the court" words are s. 13(1).

### L2 · N010: "nothing paid for over ninety days" is not the rule (+1 word)
- N010 · "Start with the second file, Bala Logistics. It is an N-P-A, a non-performing asset: dues unpaid for more than ninety days." (21 words). A part-payment does not stop an account being overdue (D02's rule).

### L3 · N079: "promoters" unexplained (+2 words)
- Last sentence: "Promoters, the owners, lose control." (line 25 words).

### L4 · N047b / N057: "collateral" unexplained (0 words)
- N047b: "The collateral's book value" → "The security's book value". N057: "Suppose the collateral, after the cut and costs," → "Suppose the security, after the cut and costs,". (Lesson uses "security" everywhere else.)

### L5 · N075a: "thirty-day review period" unexplained (+4 words)
- N075a · "A default during either watch means a fresh plan. Fifteen per cent extra provision follows when the review period ends, thirty days after the default." (25 words) [F25, F39; RSA 6(13), 64]

### L6 · Voice clusters (0 words; shared tool, not a script edit)
Write in `course/bfm/D/STATUS.md` (shared-file request for the Module A session): add **CIRP, EBID, NARCL** to
`keep_spelled` in `tools/voice/say_it_right.json` so they stay spelled (C-I-R-P, E-B-I-D, N-A-R-C-L); then rebuild D03
and D04 voice pages. Until then, the owner's ear on the first take decides; no change to the script.

### L7 · Fact sheet F40 / F41 (0 words)
- F40: cite **s. 13(1)** for "without the intervention of the court or tribunal"; add "s. 13(2) applies once the account is classified NPA"; record "s. 13(1), (2), (4)(a) read verbatim as reproduced in SC CA 7145/2018 (1 Nov 2018), review_c2".
- F41: add the lead "RBI certificate of registration under SARFAESI s. 3, 4 Oct 2021 (Business Today 6 Oct 2021, Business Standard 4 Oct 2021; secondary)"; primary still at the freeze.
- Optional: the summary paragraph's "whereas regular ARCs … have no sovereign guarantee" → "whereas other ARCs …".

**Length after L1–L5:** 2,562 words ÷ 140 = 18.30 + 1.42 = **19.72 min** ✓; Chapter 5 ≈ 4.0 min ✓. Re-run the four tools.

## Examiner: ten hard questions (c2)
| # | Question | Answered? |
|---|---|---|
| 1 | Three NPAs (sub-standard ₹60 L; D-two ₹100 L, realisable ₹40 L; loss ₹25 L): total? (₹110 L) | **Yes** (Ch 2; practice Q1) |
| 2 | CGTMSE loan, sub-standard, ₹40 L, ₹24 L guaranteed: provision? (₹2.40 L) | **Yes** (N045c) |
| 3 | Loss asset with ECGC cover: deduct the cover? (No; 100 %) | **Yes** (N060a) |
| 4 | Loss on erosion with CGTMSE 75 %, net ₹56 L: provision? (₹14 L) | **Yes** (N060) |
| 5 | Does interest suspense count towards provisions? (No; deduct first) | **Yes** (N048–N049) |
| 6 | Restructured, ₹300 crore: upgrade conditions? (monitoring period, 10 %, 1 year, one BBB- rating) | **Yes** (N072–N073a) |
| 7 | Default after upgrade at 15 % repaid: consequence? (fresh plan + 15 % at end of review period) | **Yes** (N075–N075b; Q7) |
| 8 | CIRP outer limit incl. litigation; 270 or 330? | **Yes** (N080, N080b) |
| 9 | Precondition for a SARFAESI s. 13(2) notice, and its period? (account NPA; 60 days) | **Partly** (60 days yes; NPA precondition no) → **Yes after L1** |
| 10 | NARCL: is it an ARC; how does it pay; what backs its SRs? | **Yes** (N082a–N086a, N091) |

Score 9 yes, 1 partly; 10 / 10 after L1.

## Teaching-method checklist (§7)
All items Yes: retrieval of D03's homework and preview (#2); a recall check in every chapter (Ch 1 N012–N013 / N017,
Ch 2 N024 / N039–N043, Ch 3 N044a / N063, Ch 4 N067 / N075c, Ch 5 N087–N091); wrong beliefs named and broken (48 lakh,
15 lakh, suspense-as-provision, cover on gross, ECGC timing, 10 % vs 20 %, 270 days, NARCL outside ARC rules); map filled
from memory first (N094); greeting / goodbye new (#29). #1 N.A.

## Hand-over
- **Lock (c3):** apply L1–L5 and L7 in place, write the L6 request in `D/STATUS.md`, rebuild `voice_class.md` /
  `voice_page_class.html` (`voice_blocks.py`, no option), run `plain_check`, `template_lines`, `sameness --lesson D04`,
  `voice_lint --fresh` (all clean), `sync_narration.sh D04`, update the header status line. No re-review needed.
- **D05:** warm-up answers ₹90 crore cash / ₹510 crore SRs; picks up "rates rise one per cent: one bank gains, a same-size
  bank loses" (repricing gap); Mr. Venkat (treasury head) takes the class; do not reuse D02–D04's names.
