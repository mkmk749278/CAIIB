# D04 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **99 spoken lines, 1,923 spoken words**, **16 holds = 68 s**. Longest line 25 words; **0 lines
    over 25** ✓. No exclamation marks ✓. **0 spoken digits** ✓ ("Doubtful-two" etc. are written in words). **Em dashes
    in 11 lines** (N014, N034, N036, N060, N062, N073, N076, N078, N079, N093, N095). No lesson codes spoken ✓.
  - Other files: `numericals.md` (case 1, cases 2A / 2B, your-turn case 3, homework), `practice.md` (8 items),
    `map_nodes.md`, `review_pending.md`. `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft:
    rebuild after the fixes. No `claims.csv`.
  - Fact sheet `research/bfm/facts/D3.1-D3.2_D04.md` (35 rows; export defect below).
  - Plan `plans_D.md` §D04 (line 206; v3 additions (1)–(5); "no LGD in an IRACP sum").
  - `syllabus_official.md` D3.1, D3.2; `coverage.csv` D3.1 → D02 only, D3.2 → D03;D04 (L-item).
  - `depth/D.md` D3.1 + D3.2 ("Add to our plan (D04)": three-borrower total; loss-asset sum with ECGC / CGTMSE, haircut,
    legal costs, interest suspense; "after NPA" box: IBC CIRP basics, NARCL), list item 11 (NARCL terms) and 12 (LGD);
    `book_check_B-C-D.md` (D-S1); book Unit 28 via `book_unit.py D3` (upgrade, restructuring gist, RSA additional
    provisions, CRILC / accelerated table, IBC section); `iibf_book.md` index.
  - `importance_map.md` (D-NPA 6/7 cycles, Tier A); `items_tagged.csv` D-NPA case rows ("NPA Case Study" Jun 2023,
    "Case Study On Provision and PCR" and "NPA Provisioning-2 Case Study" Dec 2023); `regulatory_updates.md` (no 2026 row
    on IBC / NARCL / ARC).
  - `greetings.md` (all modules).
  - Neighbours: D01, D01b, D02 c3 (locked; D02 N123 promises "restructured loans in the case-study class" ✓ D04 covers
    it); **D03 c2** (`script_class.md`, under re-review: homework N096, preview N097–N097a, goodbye N098; N047a–N047c
    two-10 % lines; N058a interest suspense; N046a ECGC) and `D03/review_c1.md` hand-over to D04.
  - CLAUDE.md (2026-12-07 items), `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template"),
    `teaching_method.md` §7, PLAYBOOK §4a, §5b, §5e.
- **Tool runs:**
  - `plain_check.py` → **14 to fix**: N-P-A (N005), I-R-A-C-P (N015), P-C-R (N038), E-C-G-C (N044), M-S-M-E and
    C-G-T-M-S-E (N046), E-C-L (N062), C-I-R-P and N-C-L-T (N077), N-P-As and N-A-R-C-L (N082), I-D-R-C-L (N083), A-R-C
    (N085), A-R-Cs (N086). The draft is already in house style (hyphenated), so this list is complete for hyphenated
    forms. **Not seen by the tool** but also unexplained: "C-o-C" (N081; lower-case "o" escapes the pattern, though
    N079 says "Committee of Creditors" first), **SARFAESI** (N078, never explained), "triple-B-minus" (N073),
    "Doubtful-one / -two" (fine in words, but say "D-one" consistently with D03 c2).
  - `template_lines.py` → **15 lines**: N001 "Welcome back, everyone"; N002 "Put your phone on silent"; N007 "Good
    start"; N009, N019, N044, N067 "Chapter X. First, (quick) recall"; N012–N013 "Many of you are thinking… Others
    say"; N017, N039, N087 "Pause check"; N048 "Many of you are thinking"; N066 "One thing to remember"; N099 "see you
    next class". The cue notes also carry the slot "One thing to remember" (N018, N043, N091 board text).
  - `sameness.py --lesson D04` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py --fresh`: not run (voice files must be rebuilt after the fixes anyway).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The provisioning maths is right and the case shapes are exactly what the plan and depth checklist asked for.**
    Every sum solves twice (table below), and the waterfall (suspense → security → cover) matches IRACP 108 and 110–111
    and RBI's own Illustrations II and III. The restructuring rules match the Resolution of Stressed Assets Directions
    2025 word for word (paras 6(8), 6(14), 6(16), 52–54, 58–64). IBC sections 7 / 9 / 10 / 12(3) / 14 and the NARCL
    numbers (₹30,600 crore, five years, 15 / 85, PSBs 51 %, IDRCL PSBs ≤ 49 %) are right.
  - **What stops it locking:**
    - It fails the owner's 2026-12-07 plain-words rule: 14 short forms and about 30 terms unexplained, SARFAESI never
      explained, no confusion points in the header (H1).
    - One rule is stated wrongly: N045 says guarantee cover "enters once the account is doubtful or loss". ECGC counts
      **only for doubtful** (IRACP 110(1)); CGTMSE counts at **any NPA stage** (111(1)) (M3). The loss twist then
      applies CGTMSE to the whole balance without saying why (M4).
    - The warm-up ignores D03 c2's homework and preview and repeats D03's own recalls (M1); the story is Kaveri Bank,
      Vijayawada, not South Bank (M2).
    - "NARCL vs regular ARC" (N086) implies NARCL is outside the ARC rules; NARCL is itself an RBI-registered ARC (M6).
  - Further: haircut presented as if it were a rule (M5), IBC Amendment Act 2026 status and the old 270-day trap (M7),
    restructuring default wording (M7), sameness (M8), greeting / goodbye (M9), length and confusion points (M10),
    fact-sheet export defect (M11).
- **Counts: 1 H · 11 M · 9 L.**
- **Length:**
  - **Draft:** 1,923 ÷ 140 = 13.7 min + 68 s ≈ **14.9 min**. The header's "15.3 min at 150 wpm" uses the wrong rate, and
    its "12–15 min" target is superseded (owner, 2026-12-07: up to 18–20).
  - **After fixes** (lines below add about +560 words; cuts in M8 / L-items take about −90): ≈ 2,390 ÷ 140 = 17.1 min +
    about 95 s of holds ≈ **18.7 min**. Inside 18–20. If it runs over 20, shorten the N038 bonus (PCR) to a card first.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025**, RBI/DOR/2025-26/164, 28 Nov 2025, "Updated as on October 01, 2026", https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13146 | **5(2), 5(5), 5(12)** doubtful / loss / sub-standard ✓ (N025–N027). **5(9)** PCR ✓. **68(2)** loss jump when realisable value is "less than ten per cent of the **outstanding** in the borrowal accounts" (M4: test it on the outstanding). **69, 71** upgrade only on entire arrears, all facilities ✓ (N068). **70** restructured upgrades follow RSA ✓. **85** 15 % "without making any allowance for ECGC guarantee cover and securities" ✓. **86–87** 25 % / 20 % ✓. **90** 100 % of the part not covered by realisable value "estimated on a realistic basis" ✓ (no haircut rate is prescribed: M5). **91** 25 / 40 / 100 by period **in doubtful** ✓. **94–95** loss: write off or 100 % ✓. **108(1)–(2)** interest suspense not a provision; deduct first ✓. **110(1)** "advances classified as **doubtful** and guaranteed by ECGC": provision only on the excess; **110(2)** security first, then ECGC; Illustration II (₹4 L, 50 %, security ₹1.5 L → ₹1.85 L) ✓. **111(1)** CGTMSE / CRGFTLIH / NCGTC: "becomes non-performing, no provision need be made towards the guaranteed portion"; **111(2)** excess provided per NPA norms; Illustration III: cover = "75 % of the amount outstanding or 75 % of the unsecured amount or ₹37.50 lakh, whichever is the least" (M3, M4). **121** no minimum PCR ✓. |
| **RBI (Commercial Banks – Resolution of Stressed Assets) Directions, 2025**, updated 1 Oct 2026, https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13145&Mode=0 | **6(8)** monitoring period = till at least 10 % of outstanding principal + capitalised interest repaid ✓. **6(13)** review period 30 days. **6(14)** satisfactory performance; MSME < ₹25 crore: nothing overdue > 30 days, CC / OD within lower of limit / DP ✓. **6(16)** specified period = till 20 % repaid; MSME < ₹25 crore: one year from first payment ✓. **52–54** standard → sub-standard; NPA keeps its class; ageing continues ✓ (N070). **58** upgrade after monitoring period, never before one year from first payment ✓. **59** MSME rule ✓. **60** ≥ ₹100 crore: investment grade (BBB- or better); ≥ ₹500 crore two ratings, below one; normal ratings, not ICE ✓. **61** failure in the monitoring period → fresh restructuring / change of ownership / IBC. **62** default **after upgrade, before the end of the specified period** → fresh plan. **64** 15 % additional specific provision for paras 61 and 62 **at the end of the Review Period** (M7 wording). |
| **ECL Directions** (RBI (Commercial Banks – Asset Classification, Provisioning and Income Recognition) Directions, 2026, RBI/DOR/2026-27/398, 27 Apr 2026), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13400 | **1–3** in force 1 Apr 2027; IRACP 2025 governs until then ✓ (N016). Chapters P (regulatory LGD) ✓: LGD belongs to ECL, never to an IRACP sum ✓ (N061–N062). |
| IBC 2016 as amended (2019 Amendment Act, Act 26 of 2019, https://www.indiacode.nic.in/repealedfileopen?rfilename=A2019-26.pdf); threshold S.O. 1205(E) of 24 Mar 2020 | s. 7 / 9 / 10 filers ✓; s. 7(4) 14 days ✓; s. 12(3) 330 days incl. extension and legal proceedings ✓; s. 14 moratorium incl. SARFAESI enforcement ✓; s. 21 CoC of financial creditors ✓; default ≥ ₹1 crore ✓. |
| **IBC (Amendment) Act, 2026** (secondary only: Taxmann, SCC Online 7 Apr 2026, Mondaq, iPleaders, Bar & Bench; gazette PDF not opened, as in the fact sheet) | Act No. 6 of 2026, assent **6 Apr 2026**; commencement **in stages**; sources conflict on whether the creditor-initiated process (new Chapter IV-A, ss. 58A–58K) is notified. N081 speaks it as in force (M7). |
| PIB 15 Sep 2021 (PRID 1755511) and 16 Sep 2021 FAQs (PRID 1755466) | NARCL: accounts > ₹500 crore, ~₹2 lakh crore; 15 % cash / 85 % SRs; GoI guarantee ₹30,600 crore, five years, invoked on resolution / liquidation; PSBs 51 %; IDRCL PSBs / public FIs ≤ 49 % ✓. **NARCL is an ARC registered with RBI** (fact sheet F32 records it; confirm the FAQ wording for F41): so the ARC rules apply to it (M6). |
| RBI (Asset Reconstruction Companies) Directions, 2025 (fact sheet row; SARFAESI s. 3 registration) | NOF ₹300 crore; realisation within five years, Board may extend to eight ✓; applies to **every** ARC, NARCL included (M6). |
| IIBF book Unit 28 (depth only, never a source) | Upgrade, MSME < ₹25 crore, monitoring period text match ours ✓. IBC: "180 days … extended to 90 … amended in 2019 to 330 days" ✓; old learners still answer **270 days**: trap card (M7). The book's accelerated-provisioning / CRILC table is D03's trap (already there). No ECGC / CGTMSE wording in the unit: nothing stale to trap. |

## Numericals (solved twice: basic 8-function calculator keys and a second route)
| Sum | Method 1 (keys) | Method 2 | Result |
|---|---|---|---|
| A Aruna, sub-standard secured ₹80 L (N028–N029) | `80 × 15 % =` 12 | 8 + 4 = 12 (10 % + 5 %) | ✓ ₹12.00 L |
| B Bala, D-two, ₹120 L, realisable ₹50 L (N030–N034) | `120 − 50 =` 70; `50 × 40 % =` 20; `70 + 20 =` 90 | 120 − 50 × 60 % = 120 − 30 = 90; trap `120 × 40 % =` 48 | ✓ ₹90.00 L |
| C Chitra, loss ₹40 L (N035–N036) | `40 × 100 % =` 40 | whole balance | ✓ ₹40.00 L |
| Total, GNPA, NNPA, PCR (N037–N038) | `12 + 90 + 40 =` 142; `240 − 142 =` 98; `142 ÷ 240 × 100 =` 59.1666… | 1 − 98 ÷ 240 = 0.59166 | ✓ ₹142 L · ₹98 L · 59.17 % |
| Pause: B in D-three (N040–N041) | `50 × 100 % =` 50 → total 120 | whole balance | ✓ 100 % |
| Deccan D-two, CGTMSE 75 % (N046–N056) | `60 − 4 =` 56; `20 − 25 % =` 15, `− 1 =` 14; `56 − 14 =` 42; `42 × 75 % =` 31.5; `42 − 31.5 =` 10.5; `14 × 40 % =` 5.6; `10.5 + 5.6 =` 16.1 | 42 × 25 % = 10.5; cover cap check (Illustration III): least of 56 × 75 % = 42 and 42 × 75 % = 31.5 → 31.5 ✓ | ✓ ₹16.10 L |
| Loss twist, security ₹4 L (N057–N060) | 10 % test `60 × 10 % =` 6 (or 56 → 5.6): 4 < either → loss; cover `56 × 75 % =` 42; `56 − 42 =` 14 | `56 × 25 % =` 14; without cover 56 | ✓ ₹14.00 L (₹56 L without) |
| Your turn, Eastern Spices D-one, ECGC 50 % (N063–N066) | `50 − 2 =` 48; `48 − 18 =` 30; `30 × 50 % =` 15; `18 × 25 % =` 4.5; `15 + 4.5 =` 19.5 | 30 × 0.5 + 18 × 0.25 = 19.5; error with suspense left in: (50 − 18) × 0.5 + 4.5 = 20.5 ✓ | ✓ ₹19.50 L |
| Homework, NARCL ₹600 cr (N097) | `600 × 15 % =` 90; `600 − 90 =` 510 | `600 × 85 % =` 510 | ✓ ₹90 cr cash · ₹510 cr SRs |
| Practice Q1 | 9 + (60 + 16) + 25 | 100 − 40 × 60 % = 76 | ✓ ₹110 L |
| Practice Q2 | `54 − 4 =` 50; `25 − 20 % =` 20, `− 2 =` 18; 32; `32 × 75 % =` 24; 8 + 4.5 | cap: least of 37.5 and 24 → 24 ✓ | ✓ ₹12.50 L |
| Practice Q3 / Q4 | 80 × 10 % = 8 > 6 → loss; 100 × 15 % = 15 | — | ✓ (c) / (b) ₹15 L |
| **New (M1)** D03 c2 homework: ₹50 cr standard CRE, UFCE 40 % of EBID | `50 × 1 % =` 0.5; `50 × 0.4 % =` 0.2; `0.5 + 0.2 =` 0.7 | `50 × 1.4 % =` 0.7 | ₹0.70 cr (₹70 L) |
| **New (M3)** sub-standard CGTMSE: ₹40 L, guaranteed portion ₹24 L | `40 − 24 =` 16; `16 × 15 % =` 2.4 | 40 × 15 % = 6 without cover; 6 − 24 × 15 % = 6 − 3.6 = 2.4 | ₹2.40 L |

## [F] citation check and the fact-sheet defect (M11)
- **The script's [F#] count rows by position**, and every cited row says what the line claims: N004 [F9] infra 20 %,
  N006 [F8], N016 [F1, F19], N018 [F10], N025 [F2, F6], N026 [F3, F11], N027 [F4], N028 [F9], N031 [F10], N036 [F12],
  N038 / N043 [F13], N049 [F15], N050 [F18], N051–N054 [F16, F17], N061–N062 [F19], N068 [F20], N069–N075 [F21–F25],
  N077–N081 [F27–F31], N082–N086 [F32–F35] ✓.
- **The sheet has the Gemini export defect** (as in D01–D03):
  - The "#" column holds the testable point; each row's **last cell carries the next row's id**. So the printed id is
    one too high: the row printing "2" (governing rulebook) is F1; the row printing "10" (sub-standard 15 / 25 / 20) is F9.
  - The last row of each table swallows the next heading: the borrower-wise row (F14) ends "Points: Interest Suspense,
    guarantee cover…"; the ECL row (F19) ends "Points: After NPA — restructured…"; the ICA row (F26) ends "Points: After
    NPA — IBC…"; the ARC row (F35) ends "Not in this video".
  - The Sources table is shifted the same way: each row's "Read" cell holds the **next** source's short name (row 1,
    IRACP 2025, shows "RSA25"; the RSA row shows "ECL26"…), IRACP25's own short name is lost, and the last source row
    swallows "Points: NPA classification…". Two URLs are not the master-direction pages (IRACP row uses
    NotificationUser Id=13146; use https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13146).
- **Repair:**
  1. Write F1–F35 in the first column in order (true id = printed id − 1; first row F1; last row, Regular ARC vs NARCL,
     F35), so ids match the script. Move the four headings above their tables and "Not in this video" above its list.
  2. Rebuild Sources as `Id | source | URL | read` with IRACP25 first and each short name on its own row.
  3. Add rows: **F36** IRACP 110(1) ECGC deduction only for **doubtful** advances; **F37** IRACP 111 Illustration III
     cover = least of 75 % of outstanding / 75 % of unsecured amount / cap; **F38** IRACP 68(2) "outstanding in the
     borrowal accounts"; **F39** RSA 61, 62, 64 (failure in monitoring period; default after upgrade before end of
     specified period; 15 % at the end of the Review Period); **F40** SARFAESI Act 2002 s. 3 (ARC registration) and
     s. 13(2) / 13(4) (sixty-day notice, then possession / sale without court), read from
     https://www.indiacode.nic.in (verify); **F41** NARCL is an ARC registered with RBI (PIB FAQ 16 Sep 2021); **F42**
     IBC (Amendment) Act, 2026: Act 6 of 2026, assent 6 Apr 2026, commencement in stages (gazette to be read at the
     freeze); **F43 (trap)** old CIRP limit 180 + 90 = 270 days (pre-2019; book Unit 28 narrates it).
  4. Fix the script header: "Facts: D04_fact_sheet" → `research/bfm/facts/D3.1-D3.2_D04.md`; "Sums: D04_numericals" /
     "Practice: D04_practice" → `numericals.md` / `practice.md`.

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken before any full form:** N-P-A N005 (never expanded); I-R-A-C-P N015, N017, N020, N059, N061–N062;
  P-C-R N038; E-C-G-C N044; M-S-M-E, C-G-T-M-S-E N046; E-C-L N062; C-I-R-P, N-C-L-T N077; N-A-R-C-L N082; I-D-R-C-L
  N083; A-R-C N085–N086; SARFAESI N078; C-o-C N081.
- **Terms with no plain line:** interest suspense (N047, the case's key word); realisable value vs book value (N018 says
  "realistic basis" only); haircut, legal / realisation cost; guarantee cover (what ECGC / CGTMSE actually do); gross
  N-P-A, net N-P-A; provision coverage; restructuring; monitoring period, specified period; capitalised interest; credit
  rating, investment grade, "triple-B-minus"; insolvency; financial vs operational creditor; corporate debtor;
  admission; moratorium; Insolvency Professional; Committee of Creditors; liquidation; bad bank; security receipts;
  net owned fund; sovereign guarantee.
- **Header:** no confusion points; say-it-right list still says "eye-rack-pee" and spells letters, while the voice
  table writes acronyms plain (CLAUDE.md "Voice text").

**Problem:** `lesson_spec.md` "Plain words for a non-banker" (owner, 2026-12-07): full form with every short form and
one plain line with every term, the first time in the lesson; 3–5 confusion points in the header, each spoon-fed
(picture, steps, one worked example, the usual wrong answer, a second quick example). Sahana, who has never worked in a
bank, is the natural voice for these questions (D02–D03).

**Fix:**
1. Keep short forms hyphenated in N-lines; drop I-R-A-C-P from speech ("today's provisioning rules"); "D-one / D-two /
   D-three" as in D03 c2. Re-run `plain_check.py` until it lists 0, and check SARFAESI / C-o-C by eye.
2. **Header confusion points** (each spoon-fed):
   - (a) **Interest suspense comes off first; it is never a provision** (N047–N049, N066; second example = your turn).
   - (b) **Security first, then cover; cover only on the unsecured part; ECGC only when doubtful, CGTMSE at any N-P-A
     stage** (N051–N053, M3 lines, M4 lines).
   - (c) **The doubtful split** (recall from D03: unsecured 100 %, secured by time in doubtful; trap 40 % of the whole)
     (N030–N034).
   - (d) **Three upgrade rules side by side**: plain N-P-A (all arrears, all facilities) vs restructured (monitoring
     period: 10 % repaid and at least one year; ratings ≥ ₹100 crore) vs specified period (20 % repaid; default inside
     it → fresh plan + 15 %). Usual wrong answer: "10 % ends the watch" (N068–N075 + M7 lines).
   - (e) **NARCL is an A-R-C, with a government guarantee**: 15 % cash / 85 % receipts; IBC 180 / 330 days, old 270
     (M6, M7).
3. **Replacement / added lines** (each ≤ 25 words; cards may keep NPA, PCR, ECGC, IRACP):

| Line | Replace with / add |
|---|---|
| N010 | "Look at the second file, Bala Logistics, an N-P-A, a non-performing asset: no payment for over ninety days. Balance, one hundred twenty lakh." |
| N011a (new) | "Book value is what the security cost when the loan was given. Realisable value is what a sale would actually fetch today." [F10] |
| N015 | "And our rule date: thirty-first December, twenty twenty-six. Today's provisioning rules are R-B-I's directions of twenty twenty-five." [F1] |
| N016 | "A new system, E-C-L, expected credit loss, is already issued but starts only on first April, twenty twenty-seven." [F1, F19] |
| N038 | "Gross N-P-A means all three bad loans together: two hundred forty lakh. Net N-P-A is what is left after provisions: ninety-eight lakh." [F13] |
| N038a (new) | "P-C-R, the provision coverage ratio, is provisions over gross N-P-A. One forty-two divided by two forty: about fifty-nine per cent." [F13] |
| N044 / N045 | see M3 |
| N046 | "Now a harder file: Chilakaluripet Castings, an M-S-M-E, a micro, small or medium enterprise, in D-two, with seventy-five per cent C-G-T-M-S-E cover." |
| N046a (new) | "C-G-T-M-S-E is the Credit Guarantee Fund Trust for Micro and Small Enterprises. It promises to pay part of a small firm's loan if it fails." [F17] |
| N047a (new) | "Sahana asks what interest suspense is. It is interest charged on paper but never received, so the bank parks it aside, not in income." [F15] |
| N050a (new) | see M5 |
| N062 | "L-G-D belongs to the coming E-C-L system from April twenty twenty-seven. Today's exam sums never use it." [F19] |
| N069 | "Now suppose the borrower cannot pay everything. The bank restructures: it changes the loan's terms, a longer period or smaller instalments." [F21] |
| N072 | "That watch, the monitoring period, lasts until at least ten per cent of the loan is repaid, including interest added to it, and at least one year." [F22] |
| N073 | "For loans of one hundred crore or more, a credit rating agency must also grade it triple-B-minus or better: the lowest safe grade." [F24] |
| N076 | "And if restructuring fails? Road two is the Insolvency and Bankruptcy Code, twenty sixteen, the law for companies that cannot pay their debts." [F27] |
| N077 | "Three can start C-I-R-P, the corporate insolvency resolution process, at the N-C-L-T, the National Company Law Tribunal." [F27] |
| N077a (new) | "A financial creditor, a lender of money like a bank, under section seven; a supplier owed money, section nine; or the company itself, section ten." [F27] |
| N078 | "The tribunal decides within fourteen days. Then section fourteen declares a moratorium, a freeze: no suits, no asset sales, no recovery action." [F28, F30] |
| N078a (new) | "That freeze stops SARFAESI too: the twenty-oh-two Act that lets a secured bank, after a sixty-day notice, take and sell security without a court." [F40] · write "two thousand two" in the line if the voice table does not handle "twenty-oh-two" |
| N079 | "An insolvency professional runs the company, and the Committee of Creditors, the lenders of money, decides its future. Promoters lose control." [F30] |
| N080 | "Section twelve gives one hundred eighty days, and three hundred thirty at most, court time included. With no plan, the company is liquidated: its assets sold and shared." [F29] · 25 words: split after "included" if needed |
| N084a (new) | see M6 |

### M1 · Warm-up ignores D03 c2's homework and preview; its recalls repeat D03 (Medium)
**Lines:** N002–N008.

**Problem:** D03 c2 ends with homework N096 ("a fifty crore standard C-R-E loan, borrower's possible currency loss forty
per cent of E-B-I-D. Total provision?") and preview N097–N097a ("Which comes off first, the security or the
guarantee?"). D04 answers neither. Its recalls (infra 20 %, loss jump below 10 %) are lines D03 c2 itself now teaches
(N047a–N047c), so they are not retrieval from a gap. Teaching method §7 #2.

**Fix (answer D03 c2's homework (currently ₹0.70 crore) and its preview; confirm D03 c2's final wording after its
re-review):**
- N002: "First, last class's homework: a fifty crore standard C-R-E loan, and the borrower's possible currency loss is forty per cent of E-B-I-D."
- N003: "Commercial real estate takes one per cent: fifty lakh. Forty per cent of E-B-I-D falls in the forty-basis-point band: twenty lakh more." · H: 3 s before it
- N004: "Key in fifty, times, one point four, per cent: zero point seven. Seventy lakh, on a loan that is still healthy." · keys "50 × 1.4 % = 0.7" [D03 F-rows]
- N005: "And last class's question: a doubtful loan has security and a guarantee. Which comes off first?" · H: 3 s
- N006: "The security. The guarantee covers only the part the security cannot. Chapter three proves it with real figures." [F16, F17]
- Cut N007 (exam signal → badge on N008 card); keep N008 reworded in M8.

### M2 · Story: wrong bank and branch; a reused company name (Medium)
**Lines:** header "Story"; N009, N020, N046, numericals, practice, map_nodes.

**Problem:** Module D's bank is South Bank, Guntur branch (Divya, Sahana, Prakash; D02–D03). "Kaveri Bank" is C01 /
C01b's bank; "Vijayawada" breaks the continuous class; "Deccan Precision Works" is A19's company (Deccan appears in
five scripts). D03 c2's goodbye hands over: "Divya brings the full case file next". D02 N123 promised restructured loans
"in the case-study class".

**Fix:** South Bank, Guntur (illustrative); Divya brings the case file, Prakash keys the sums, Sahana asks. Keep Aruna
Textiles, Bala Logistics, Chitra Agro Traders, Eastern Spices (unique in the repo). Rename Deccan Precision Works →
**Chilakaluripet Castings** (unique). N009: "Picture Prakash's desk at Guntur on thirty-first March: Divya's case file
holds three overdue loans, each needing a provision today." Use Krishna Hardware (D02–D03) in the upgrade hook (M8
N067). Do not reuse Arjun, Raghav, Meera or Farhan. Apply to `numericals.md`, `practice.md`, `map_nodes.md`.

### M3 · Guarantee cover stated wrongly: ECGC only doubtful; CGTMSE any NPA stage (Medium)
**Lines:** N044–N045 (and card), `numericals.md` rules list, practice (no CGTMSE sub-standard item).

**Problem:** N045 says "Cover enters once the account is doubtful or loss." IRACP 110(1): ECGC relief applies to
"advances classified as doubtful". IRACP 111(1): for CGTMSE / CRGFTLIH / NCGTC, once the advance "becomes non-performing,
no provision need be made towards the guaranteed portion": sub-standard included. Para 85's "no allowance" speaks of
ECGC and security only. https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13146 paras 85, 110, 111.

**Fix:**
- N044: "An export loan turns sub-standard, with fifty per cent E-C-G-C cover: the Export Credit Guarantee Corporation insures banks' export loans. Does the cover cut the provision?" · H: 3 s
- N045: "No. Sub-standard takes fifteen per cent of the whole balance, security or cover ignored. E-C-G-C cover counts only once the loan is doubtful." [F9, F36]
- N045a (new): "C-G-T-M-S-E cover works differently: at any N-P-A stage, the guaranteed part needs no provision. Only the rest is provided." [F17]
- N045b (new): "So a forty lakh sub-standard loan with twenty-four lakh guaranteed: sixteen lakh times fifteen per cent, two point four lakh." · keys "40 − 24 = 16; 16 × 15 % = 2.4" · card "ECGC: doubtful only (para 110) · CGTMSE / CRGFTLIH / NCGTC: any NPA stage (para 111)"
- Add a practice item on the CGTMSE sub-standard case (answer ₹2.40 lakh) and change the numericals rules line.

### M4 · Loss twist: the 10 % test base and why cover now applies to the whole balance (Medium)
**Lines:** N057–N060.

**Problem:** (1) Para 68(2) tests realisable value against "the outstanding in the borrowal accounts"; N058 uses the net
₹56 lakh. Both give loss here, but the script should use the rule's base. (2) N052 just said "never apply cover to the
gross balance"; N060 then applies 75 % to all ₹56 lakh with no reason. The reason is that security is ignored, so the
whole balance is unsecured, and Illustration III caps cover at the least of 75 % of outstanding and 75 % of the
unsecured amount. (3) It never says what happens with ECGC on a loss asset; para 110 gives ECGC relief only to doubtful
advances, so a learner who carries the CGTMSE result to ECGC gets it wrong.

**Fix:**
- N058: "The loan shows sixty lakh outstanding; ten per cent is six lakh. Four lakh is below that line." · keys "60 × 10 % = 6" [F8, F38]
- N059: "So the rules ignore the security completely, and the account goes straight to loss." [F8]
- N060: "With the security ignored, all fifty-six lakh is unsecured. Seventy-five per cent cover takes forty-two lakh; the other fourteen lakh is provided in full." [F12, F17, F37]
- N060a (new): "E-C-G-C would not help here: the rules allow its deduction only for doubtful loans. A loss asset with E-C-G-C cover is provided in full." [F36] · (re-check this wording against para 110 at c2)

### M5 · Haircut and legal cost presented as if R-B-I fixed them (Medium)
**Lines:** N047, N050; numericals case 2A; practice Q2.

**Problem:** IRACP para 90 only asks for realisable value "estimated on a realistic basis". There is no R-B-I haircut
rate. A non-banker hearing "twenty-five per cent haircut" next to fifteen / forty per cent rule rates will memorise it as
a rule.

**Fix:** N050a (new): "That twenty-five per cent cut is the valuer's estimate for a quick sale in this case. R-B-I sets no haircut rate; it asks for a realistic value." [F18] · card "Haircut % = case data, not a rule". Same note in numericals 2A and practice Q2.

### M6 · NARCL vs "regular ARC" is misleading; SARFAESI and security receipts unexplained (Medium)
**Lines:** N082–N086; practice Q8 option (c); map_nodes.

**Problem:** N086 "Regular A-R-Cs … need three hundred crore net owned fund, five to eight years to realise, and no
government guarantee" implies NARCL is outside those rules. NARCL is itself an ARC registered with R-B-I (fact sheet F32; PIB FAQ, 16 Sep
2021, https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1755466, to confirm for F41), so the ARC Directions 2025 (NOF ₹300 crore,
realisation five years extendable to eight) apply to it too. The real differences: the GoI guarantee on its security
receipts, PSB majority ownership, and the large (> ₹500 crore) legacy accounts. "Security receipts" and "A-R-C" are never
explained; SARFAESI is not (plan prerequisite: "SARFAESI / ARC basics").

**Fix:**
- N082: "Road three: sell the bad loan. An A-R-C, an asset reconstruction company, buys bad loans from banks and works to recover them." [F35]
- N082a (new): "N-A-R-C-L, the National Asset Reconstruction Company, is one such A-R-C, set up for very large old loans, above five hundred crore each." [F32, F41]
- N083: "Public sector banks own fifty-one per cent of it. A partner, I-D-R-C-L, the India Debt Resolution Company, does the recovery work." [F34] · card "IDRCL: PSBs / public FIs ≤ 49 % (at set-up, 2021)"
- N084a (new): "A security receipt is a paper that pays the bank later, only as and when the loan is actually recovered." [F32]
- N086: "Every A-R-C, N-A-R-C-L included, is registered with R-B-I, needs three hundred crore of its own capital, and must recover within five years, eight at most." [F35]
- N086a (new): "The difference is the guarantee. Only N-A-R-C-L's receipts carry the government's promise; an ordinary A-R-C's receipts carry none." [F33]
- N078a (H1) explains SARFAESI. Practice Q8 (c): keep, but distractor (d) wording fine; key adds "NARCL is itself an RBI-registered ARC".

### M7 · IBC 2026 status, the 270-day trap, and restructuring default wording (Medium)
**Lines:** N075, N081; card N080; practice Q5–Q7 keys.

**Problem:**
- N081 speaks the IBC (Amendment) Act, 2026 as if every part is in force. It is Act No. 6 of 2026 (assent 6 Apr 2026),
  brought into force in stages; secondary sources (SCC Online 7 Apr 2026, Mondaq, iPleaders) conflict on whether the
  creditor-initiated process is notified, and the fact sheet could not open the gazette. PLAYBOOK §4a: issued-but-not-
  in-force items are "issued, coming", and unverified details are not voiced.
- The book narrates "180 days, extended by 90"; old notes still answer **270 days**. No trap card.
- N075 "Default before twenty per cent triggers a fresh plan and fifteen per cent extra provision" drops "after the
  upgrade" (RSA para 62) and when the 15 % is made (para 64: at the end of the Review Period). The 10 % vs 20 % pair is
  the classic confusion and is not contrasted.

**Fix:**
- N081: "The code was amended again in April twenty twenty-six. Its parts start in stages, so keep to the basics above for the exam." · card "IBC (Amendment) Act, 2026 (Act 6 of 2026): commencement in stages · re-check at the freeze" [F42]
- N080a (new): "Old notes say one hundred eighty plus ninety, two hundred seventy days. Since twenty nineteen, the outer limit is three hundred thirty." · trap card "270 days ✗ (pre-2019) · 330 days incl. litigation ✓" [F29, F43]
- N075: "After the upgrade, a longer watch runs: the specified period, until twenty per cent is repaid. A default inside it means a fresh plan." [F25, F39]
- N075a (new): "And fifteen per cent extra provision, made at the end of the thirty-day review period." [F39]
- N075b (new): "So ten per cent repaid lets the loan go up; twenty per cent repaid ends the watch. Don't swap them." · board "10 % → upgrade · 20 % → watch ends"

### M8 · Template lines and slot wording (Medium)
**Lines:** the 15 lines `template_lines.py` lists, plus the "One thing to remember" board notes on N018, N043, N091.

**Fix (replacement lines; board notes become plain summaries, e.g. "Scan: age · realisable value · deductions"):**

| Line | Replace with |
|---|---|
| N002 | (M1 line; "Put your phone on silent" deleted) |
| N007 | cut (M1) |
| N008 | "By the end, you will total a three-loan case, handle a guarantee with interest suspense, and know where a bad loan goes next." |
| N009 | (M2 line) |
| N012 | "Before any sum, a guess. Is Bala's provision simply forty per cent of one hundred twenty lakh?" |
| N013 | "Or do we split the balance into a secured part and an unsecured part first? Keep your answer; we settle it shortly." |
| N017 | "Sahana reads the file: ninety lakh book value, fifty lakh realisable. Which figure goes into the sum?" |
| N019 | "Why did we set aside Bala's ninety lakh book figure?" |
| N039 | "Two for you now, answers aloud." |
| N044 | (M3 line) |
| N048 | "Sahana's instinct: the four lakh in suspense is already set aside, so count it as provision. That is the trap." |
| N066 | "If you got twenty point five lakh, the suspense was left in. The order never changes: suspense, then security, then cover." |
| N067 | "Krishna Hardware pays half its overdue interest. Can Prakash call it standard again?" |
| N068 | "No. A plain N-P-A goes back to standard only when every rupee overdue, on every facility, is paid." [F20] |
| N087 | "Two quick ones on the roads after an N-P-A." |
| N099 | (M9 goodbye) |

Then `template_lines.py` must list nothing and `sameness.py --lesson D04` stays clean.

### M9 · Greeting and goodbye reused; "tonight"; no link to D03 (Medium)
**Lines:** N001, N097, N099.

**Problem:** "Welcome back, everyone" opens A11, B11 and B14; "That wraps up" ends A22 and D06b; "rest well" ends A19,
A20, A22; "Close your notebook" ≈ D06b / D07; "see you next class" is a template slot. N097 "Small homework tonight" (C
and D reviews drop "tonight"). The greeting does not pick up D03 c2's goodbye ("Divya brings the full case file next").

**Fix (checked against `greetings.md`; no repeat):**
- Hook N000 (new, before the greeting): "Guntur, the year-end review. Divya drops a thick file on Prakash's desk: three bad loans, one total to find."
- Greeting N001: "Right, the full case file is open. Divya promised it last class; today we work it the way the exam does."
- N097: "For homework: N-A-R-C-L buys a pool of bad loans for six hundred crore. How much comes as cash, and how much as receipts?"
- Goodbye N099: "From the first rupee set aside to the tribunal and the bad bank, every bad loan now has a road. Mr. Venkat takes the rate question next."
- Update the header and `greetings.md` (Module D row D04).

### M10 · Length and confusion points (Medium)
**Problem:** the draft runs ≈ 14.9 min with the 12–15 min target in its header; the owner's 2026-12-07 rule allows 18–20
min so that each confusion point is spoon-fed. Chapter 4 (restructuring + IBC + NARCL, ~3.5 min) is the most compressed
and the least familiar to a non-banker.

**Fix:** spend the extra time on H1's five confusion points (above) and the M3–M7 lines; header length line "≈ 18–19
min at 140 wpm + holds"; keep chapters under 6 min (Chapter 4 grows to about 5.5; if over 6, split it into "4 · Fix
the loan: restructuring" and "5 · Court or sale: IBC and NARCL").

### M11 · Fact sheet: Gemini export defect (Medium)
See "[F] citation check" above for the repair and rows F36–F43. Until it is repaired the claims audit cannot run.

### Low
- **L1 · Em dashes** in N014, N034, N036, N060, N062, N073, N076, N078, N079, N093, N095: replace with a comma or a full
  stop (most are already rewritten above).
- **L2 · Header**: status c2; length at 140 wpm (delete "12–15 min", "150 wpm"); confusion points (H1); story (M2); fact
  sheet path (M11); ECL by its full title as in D03 c2's rule card; say-it-right list in house style (no "eye-rack-pee";
  SARFAESI "sar-FAY-see").
- **L3 · N038 density**: three figures in one line; split as in H1 (N038 / N038a).
- **L4 · N095** reads like a list of headings; replace with "Fill it in: three classes, the split, suspense then security
  then cover; and the three roads: restructure, tribunal, sale."
- **L5 · `coverage.csv`**: D3.1 row lists D02 only; add D04 (case form, upgrade of restructured accounts). Module D
  session's own row.
- **L6 · `map_nodes.md`**: add "ECGC doubtful only · CGTMSE any NPA", "10 % → upgrade · 20 % → watch ends", "NARCL = an
  ARC + GoI guarantee", "270 days ✗"; drop "IBC 2026 Amendment" as a fact node (card only).
- **L7 · `numericals.md` / `practice.md`**: rename the bank and company (M2); add the M1 and M3 sums; haircut note (M5);
  practice key Q7 says "330-day outer cap" ✓, add the 270-day distractor to one option.
- **L8 · `claims.csv`** missing (lesson_spec files); add with the repaired F-ids, or record the skip as D03 c2 did.
- **L9 · `review_pending.md`**: delete at lock. Rebuild `voice_class.md` / `voice_page_class.html` only after the fixes
  (`voice_blocks.py` with no option; `voice_lint.py --fresh` exit 0).

## Examiner: ten hard IIBF-style questions on D3.1 / D3.2 (case form)
| # | Question | Can the lesson (c1) answer it? |
|---|---|---|
| 1 | Three NPAs: sub-standard secured ₹60 L; D-two ₹100 L, realisable ₹40 L; loss ₹25 L. Total provision? (₹110 L) | **Yes** (N021–N037) |
| 2 | D-one ₹50 L, interest suspense ₹2 L, security ₹18 L, ECGC 50 %: provision? (₹19.50 L) | **Yes** (N063–N066) |
| 3 | A CGTMSE-covered loan, sub-standard, ₹40 L, guaranteed ₹24 L: provision? (₹2.40 L) | **No**: N045 says cover enters only at doubtful (M3) |
| 4 | A loss asset with ECGC cover: may the cover be deducted? (No: para 110 is doubtful only) | **No**: N045 says "doubtful or loss" (M3, M4) |
| 5 | Realisable security ₹6 L on ₹80 L outstanding: classification? (loss, security ignored) | **Yes** (N057–N059) |
| 6 | A standard account is restructured: its classification? (sub-standard; ageing continues) | **Yes** (N070) |
| 7 | Monitoring period vs specified period: which needs 10 % and which 20 % repaid? | **Partly**: both said, not contrasted (M7) |
| 8 | Restructured account, exposure ₹600 crore: upgrade conditions? (monitoring period + one year + two BBB- ratings) | **Yes** (N071–N074) |
| 9 | Under s. 14, which action is barred: (a) SARFAESI possession (b) …? And what is SARFAESI? | **Partly**: SARFAESI named, never explained (H1, M6) |
| 10 | True of NARCL: (a) it is not an ARC (b) its SRs carry a GoI guarantee of ₹30,600 crore for five years (c) it pays 100 % cash | **Partly**: N086 implies (a) (M6) |

Score: 5 yes, 3 partly, 2 no. After M3, M4, M6, M7: 10 / 10. (Extra probes: CIRP outer limit 270 vs 330 days,
**Partly** (M7 trap card); who files under s. 9, **Yes**.)

## Teaching-method checklist (§7): items marked No
- #2: retrieval from the previous lesson is not its homework or preview (M1).
- #11: pause blocks use template signposts (M8).
- #18: terms not written / explained as first spoken (H1).
- #22: the common wrong belief on ECGC timing is not named; worse, N045 plants one (M3).
- #29: greeting and goodbye reused (M9).
- #30: the examiner score above (5 / 10) is short of earned confidence until M3, M4, M6, M7 land.
- #1 (AI-voice statement) is N.A. (owner removed it, 2026-11-21).
- All other items Yes. Chapters run about 1.3 / 1.1 / 3.8 / 4.0 / 3.5 / 1.3 min; after the fixes Chapter 4 grows to about
  5.5 min (see M10 for the split if it passes 6).

## Hand-over
- **For the D04 c2 author:**
  - Fix H1 and M1–M11 as worded; do the L-items where length allows, and record any skips.
  - Confirm D03 c2's final homework, preview and goodbye after its re-review before writing N002–N006 and the greeting
    (the text above uses D03 c2's current wording: ₹50 crore CRE + UFCE 40 % of EBID → ₹0.70 crore; "Which comes off
    first, the security or the guarantee?"; "Divya brings the full case file next").
  - Re-check M4's ECGC-on-loss line against IRACP para 110 wording, and read the SARFAESI s. 13(2) / 13(4) text for F40
    before voicing N078a.
  - Then run `plain_check.py` (0), `template_lines.py` (empty), `sameness.py --lesson D04` (clean), `voice_lint.py
    --fresh` (0); rebuild the voice page; re-review (c2).
- **For D05:**
  - Its warm-up answers D04's homework: NARCL ₹600 crore → **₹90 crore cash** (`600 × 15 % =` 90) and **₹510 crore
    security receipts** (`600 − 90 =` 510).
  - It picks up D04's preview: rates rise one per cent; one bank's profit rises, an identical-sized bank's falls. The
    answer is the repricing gap (positive gap gains, negative gap loses), which is D05's own opening (plans_D §D05).
  - Mr. Venkat (treasury head, D01b) is named in D04's new goodbye as the one who takes the rate question: keep him in
    D05; story stays at South Bank (Divya, Sahana); do not reuse Arjun, Raghav, Meera, Farhan, or D02–D04's account and
    company names (Subba Rao, Krishna Hardware, Mr. Ravi, Ongole Granites, Tenali Paper Mills, Mangalagiri Tools, Aruna
    Textiles, Bala Logistics, Chitra Agro Traders, Chilakaluripet Castings, Eastern Spices).
  - Book check D-S2 (IRRBB: gap / duration only) and the NIM-denominator trap (`depth/D.md` item 10) at D05's review.
