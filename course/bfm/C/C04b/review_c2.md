# C04b c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-06): `script_class.md` c3, `review_c1.md` (1 H · 6 M · 11 L), `numericals.md`, `practice.md`,
  `map_nodes.md`, `voice_class.md` and `voice_page_class.html`, fact sheet `research/bfm/facts/C4.3_C04b.md` (repaired
  ids, new F34–F35), `greetings.md` C04b row, `coverage.csv` row C4.3, and
  `git diff origin/main` for all of these.
- **Verdict: ADOPT** (0 H · 0 M · 6 L). The High and all six Mediums are fixed in the script, and the rules re-read below
  match. The Lows are one expansion lost in the trims (IFTAS), a few [F] pointers and fact rows, the T+1 source line,
  and housekeeping in numericals, practice and the header. Fix them with the lock; no re-review needed.
- **Length:** 103 spoken lines, **1,897 spoken words** ÷ 140 wpm = 13.55 min + **89 s holds** (23 holds: 19 × 3 s, 4 s,
  5 s, 8 s, 15 s) ≈ **15.0 min**. That is at the top of 12–15, down from c1's 15.1 min even with the warm-up, T+1 and
  N091a added. **0 lines over 25 words** (longest N100, 24). **No lesson code spoken** ("C4.3" is on the N100 card
  only). **No cue text spoken:** `voice_class.md` (2 parts, 9,089 + 3,034 chars) is the script's 103 N-lines in order,
  identical character for character (12,124 chars, checked by script). The voice page's PARTS JSON matches it, and it
  has no [F] tags, ">" cue lines, S:/N:/H: marks or card text. The Lows below add no spoken words.

## Primary texts re-read (2026-12-06)
| Text | Result |
|---|---|
| RBI circular RBI/2005/459, IDMD.PDRS./4783/10.02.01/2004-05, **11 May 2005**, "Government Securities Transactions – T+1 Settlement", https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=2250&Mode=0 | "standardised settlement on T+1 basis of all outright [secondary market transactions in G-secs] … **effective May 24, 2005**"; first leg of repo T+0 or T+1 at the participants' choice. **Matches** N067a, N096, F34. The circular is dated 11 May, not 24 May (L3) |
| RBI circular index Id=9608 (2015): T+2 for outright secondary-market G-sec trades by FPIs reported on NDS-OM | FPI trades may settle T+2; all others stay T+1. Not on the F34 row (L3) |
| RBI PR prid=63019, **25 Jun 2026**: draft Master Direction on Secondary Market Transactions in Government Securities, 2026 | **Still a draft.** Comments were due by 17 Jul 2026, and no final Direction was found as at 6 Dec 2026. Secondary write-ups of the draft (taxguru, legal-wires; leads only) say it keeps **T+1 through DvP** as the norm. So **T+1 holds at 31 Dec 2026** on the 2005 circular. Re-check at the freeze, as F34 already says |
| RBI PR prid=55180 (8 Feb 2023): market hours | G-sec trading **9:00 a.m.–5:00 p.m.** from 13 Feb 2023, so Meera's 4:55 p.m. order on NDS-OM is inside market hours. Closes c1's "could not verify" |
| RBI FAQs, RTGS System, **updated 14 Oct 2026**, https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=275 | FAQ 19: compensation at "**current repo rate plus 2%**"; FAQ 21: credited **automatically**, no request needed; FAQ 18: return "within one hour of receipt… or before the end of the RTGS Business Day, **whichever is earlier**". **Matches** N027, N028, N032 trap card, F6 |
| MPC resolution 2–4 Dec 2026 (64th meeting), https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116 | Repo +50 bps to **6.00 %**; SDF 5.75 %; MSF / Bank Rate 6.25 %; announced **4 Dec 2026**. **Matches** N029 card, N030, numericals Sum 2. No fact row holds it (L2) |
| RBI PR 2025-2026/1202, **30 Sep 2025**, https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61318 | PRB: Governor (Chair); DG in charge of PSS; ED in charge of PSS; **Secretary, DFS; Secretary, MeitY; Smt. Aruna Sundararajan, IAS (Retd.)**; RBI's Principal Legal Adviser a **permanent invitee**. **Matches** N090, N091 ("Financial Services Secretary, the Electronics and I-T Secretary, and one expert"), N091a, F33 |

## Changed sums re-solved (basic calculator, 8-function, 12 digits)
| Line | Keys (way 1) | Check (way 2) | Result |
|---|---|---|---|
| N003–N004a warm-up (C04 homework) | 50000 × 3 % = 1500; 1500 × 90 % = 1350; 50000 × 18 % = 9000 | 1500 − 150 = 1350; 50000 ÷ 100 × 18 = 9000 | **₹1,500 / 1,350 / 9,000 cr** ✓ (matches C04 N104) |
| N030 rate | 6 + 2 = 8 | n/a | **8.00 % p.a.** ✓ |
| N031–N032 RTGS compensation | 5000000 × 8 % = 400000; × 2 = 800000; ÷ 365 = 2191.7808 | 8 ÷ 365 = 0.0219178082; × 2 = 0.0438356164; × 5000000 = 219178.082; ÷ 100 = 2191.78 | **₹2,191.78** ✓ |
| Numericals dated trap (repo 5.50 %) | 5.5 + 2 = 7.5; 5000000 × 7.5 % = 375000; × 2 ÷ 365 = 2054.79 | 7.5 ÷ 365 × 2 × 5000000 ÷ 100 = 2054.79 | **₹2,054.79** ✓ |
| N068–N071 DvP III (unchanged, re-run) | 300 − 180 = 120; 180 × 101 ÷ 100 = 181.8; 300 − 181.8 = 118.2 | 180 × 1 ÷ 100 = 1.8; 120 − 1.8 = 118.2 | **120 cr bonds in · ₹118.20 cr paid** ✓ |
| Practice Q8 (unchanged, re-run) | 150 × 102 ÷ 100 = 153; 250 − 153 = 97 | 150 × 2 ÷ 100 = 3; 100 − 3 = 97 | **₹97.00 cr** ✓ |

The largest entry is 5,000,000 and the largest intermediate 800,000 (way 1) or 219,178.082 (way 2). Everything fits in 12 digits.

## c1 findings → status
| c1 | Status |
|---|---|
| H1 warm-up / C04 homework | **Fixed**: N002 ("Notifications on silent"), N003, N004, N004a + trap card "99 % only 16 Oct–30 Nov 2026 ✗ · 90 % from 1 Dec 2026 ✓", N007 ("Last class I left you a question"), N008 ("on which day does the money move?"). The header and the fact sheet's "Not in this video" now say 90 %. The numericals warm-up block was added but sits in the wrong place (L5) |
| M2 T+1 | **Fixed**: N067a + card "Outright G-sec: T+1 (RBI, 24 May 2005)" + glow, N096 "on T plus one", N096a split, map node 2 "outright trades settle T+1", F34, rule-version line. The N096 card lacks T+1 (L4). The optional practice item was not added (L5) |
| M3 repo 6.00 % | **Fixed**: N029 card, N030–N032, numericals Sum 2 (both ways, plus a dated 5.50 % trap), F-sheet "Verify" item closed. No fact row for the rate (L2) |
| M4 PRB nominees | **Fixed**: N091 / N091a as c1 worded them, and the N088 card "members notified 30 Sep 2025 · first meeting Jan 2026". These match prid=61318. The "first meeting" has no fact row (L2) |
| M5 goodbye | **Fixed**: N103, the header and `greetings.md` all now read "Every rupee and every bond now has its pipe. Pour yourself some tea, and I'll catch you in the next class." It is unique across the register: "has its pipe", "Pour yourself", "some tea" and "catch you" appear nowhere else in `greetings.md` (checked by grep) |
| M6 book "Oct 2004" | **Fixed on the card** (N015), the minimum c1 asked for. The optional spoken N015a was left out for length, which is acceptable. F35 was added but N015 does not cite it (L2) |
| M7 fact sheet | **Fixed in substance**: ids F1–F33 are in column 1 and match the script, "Points:" headers are now section headings, source ids are realigned (RTGS-FAQ, LEI-CIR, PRB-PR…), F34 (T+1) and F35 (RTGS dates, book trap) are new, repo 5.50 % and 99 % are gone, and status reads "checked c1". Leftovers: the four new sources have no full URLs, the TPLUS1 date is wrong and the FPI T+2 exception is missing (L3) |
| L8 greeting frame | **Not applied** (optional). The greeting is unique as text; leave it |
| L9 N064 acronyms | **Fixed** (TREPS, CROMS, ASTROID as words) |
| L10 N061 card | **Fixed** ("operations from 15 Feb 2002") |
| L11 trims | **Applied in part**: N040 cut (highway picture moved to the N039 cue), N052's "public classes" words cut (its card still says "Wrong years in classes": harmless), N058 kept. The author made more trims for length: N010, N042, N089 cut; N056, N072–N073, N087, N090 shortened. **Testable-content check:** N010 (goal line) and N089 (3 + 3 seats, now carried by N090 "Of its six members, three are from R-B-I" and N091 "The Government nominates three") lost nothing. The N056 dates are on its card, and N072 still carries the time-zone principal risk. **N042 lost the IFTAS expansion** ("Indian Financial Technology and Allied Services"), which is now neither spoken nor on any card (L1) |
| L12 N027 wording | **Fixed** ("whichever is earlier"), matching FAQ 18 |
| L13 IDL | **Fixed** on the N013 card ("intra-day liquidity from RBI keeps it flowing"). The card cites [F2] only; IDL is F7 (L2) |
| L14 FX-CLEAR settlement | **Fixed** (N077 card "CCIL also settles interbank USD-INR net as CCP") |
| L15 why-it-matters number | **Not applied** (N010 was cut for length). Optional card-only fix: add "RTGS asked in the Jul 2024 paper" to N009's goal card |
| L16 N100 overclaim | **Fixed** ("You can now put every payment and bond trade on its right pipe.") |
| L17 header / ledger | **Fixed**: facts path, rule-version card (MPC 4 Dec 2026, T+1 2005, as at 31 Dec 2026), and `coverage.csv` C4.3 → C04b. The header length line says "see review_c2.md" and the facts range says [F1]–[F33] (L6) |
| L18 N096 "net view was right" | **Fixed** ("So the net view was right.") |

## [F] citation check
I checked every [Fn] in the script against the repaired sheet. Almost every pointer is right:
N011 [F1, F9] · N012 [F1] · N014 [F4] · N016–N018 [F9, F10] · N020 [F11] · N021 [F11, F13] · N022–N023 [F7, F13] ·
N024 [F5, F12] · N025 [F14] · N026 [F7, F13, F14] · N027 [F6, F13] · N028–N032 [F6] · N039 [F15] · N041 [F15, F16] ·
N043–N044 [F16] · N045–N046 [F17] · N049 [F15–F17] · N052–N053 [F18, F19] · N054–N055 [F19] · N056–N058 [F20] ·
N059 [F19, F25] · N060–N063 [F21] · N064 [F22] · N065–N071 [F23] · **N067a [F34]** ✓ · N072 [F24] · N073–N074 [F26] ·
N078 [F19, F21–F23, F25] · N080 [F27] · N081 [F27, F28, F30, F31] · N082 [F27, F28] · N083 [F28] · N084 [F29] ·
N085 [F30] · N086 [F30, F31] · N087–N088 [F32] · N090–N091a [F33] · N094 [F29, F30, F32, F33].
There are no wrong pointers, but some are incomplete (L2): N013 card (IDL) needs F7. N015 card (29 Apr 2004, book "Oct 2004")
needs F35, and **F35 is cited nowhere**. N029–N030 (repo 6.00 %) and N088 card ("first meeting Jan 2026") have no row.

## New findings
1. **Low · IFTAS expansion lost in the N042 trim (N041 card).** "Indian Financial Technology and Allied Services" is a
   plausible expansion MCQ and F15 holds it, but after the trim no spoken line or card carries it. Card-only fix (no words):
   N041 second card → "IFTAS = Indian Financial Technology & Allied Services · wholly owned RBI subsidiary · runs INFINET & SFMS 24x7" [F15, F16].
2. **Low · incomplete pointers and two missing rows.**
   - N013 card: `[F2]` → `[F2, F7]`.
   - N015 card: `[F3]` → `[F3, F35]`.
   - Fact sheet: new row **F36** · "Policy repo rate 6.00 % from 4 Dec 2026 (MPC 2–4 Dec 2026; SDF 5.75 %, MSF / Bank Rate
     6.25 %). Used in the RTGS compensation sum: 6 + 2 = 8 % p.a. Dated: 5.50 % before 4 Dec 2026." Source MPC1225.
     N029–N031 cue tags: `[F6]` → `[F6, F36]`.
   - F33: append "First PRB meeting held January 2026 under Governor Sanjay Malhotra (RBI press release, Jan 2026)" and
     add that release to the sources (or drop "first meeting Jan 2026" from the N088 card).
   - Script header: "rows cited as [F1]–[F33]" → "rows cited as [F1]–[F36]".
3. **Low · T+1 source row and F34 (fact sheet).**
   - Sources row TPLUS1 → "RBI circular RBI/2005/459, IDMD.PDRS./4783/10.02.01/2004-05 (11 May 2005): Government Securities
     Transactions – T+1 Settlement | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=2250&Mode=0 | 2026-12-06: in full".
   - Add a source row SMT-DRAFT26 · "RBI PR (25 Jun 2026): draft Master Direction on Secondary Market Transactions in Government
     Securities, 2026 (comments to 17 Jul 2026; not final as at 6 Dec 2026) | https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63019".
   - F34 → "Outright secondary-market G-sec trades settle **T+1**, effective 24 May 2005 (RBI/2005/459 of 11 May 2005); the
     first leg of a repo may settle T+0 or T+1. FPI outright trades reported on NDS-OM may settle T+2 (RBI, 2015). A 4:55 p.m.
     deal (inside the 9 a.m.–5 p.m. market hours, PR 8 Feb 2023) settles on the next working day. The June 2026 draft
     Master Direction on secondary-market G-sec trades (not final as at 6 Dec 2026) also keeps T+1: re-check at the freeze."
   - Give MPC1225, RTGS-04 and PRB-GAZ their full https:// URLs (prid=64116; prid=9910; the PRB Regulations Gazette link), as
     the sheet's header promises.
   - Status: add "2026-12-06: re-checked c2 (`review_c2.md`)".
   - N067a card (optional, no words): "Outright G-sec: T+1 (RBI, eff. 24 May 2005) · FPI may be T+2".
4. **Low · N096 card lacks the new facts.** Card → "1. NDS-OM → STP → CCIL · DvP-III · T+1 · s. 23 ✓".
5. **Low · numericals.md and practice.md housekeeping.**
   - numericals.md: the "Warm-up · C04 homework (N002–N004a)" paragraph sits between Sum 2's check and Sum 2's
     "Commonest wrong answer" line, so that trap line now reads as if it belonged to the warm-up. Move the warm-up paragraph
     above Sum 1 under its own heading "Warm-up · C04 homework (N002–N004a)". Also add "Tax+ Tax−" to the calculator list
     in the intro ("+ − × ÷ % √ Tax+ Tax−, 12 digits").
   - practice.md: header "(c1, 2026-11-24)… written from C04b_fact_sheet" → "(c3, 2026-12-06) · written from
     `research/bfm/facts/C4.3_C04b.md`". Add c1's T+1 item as Q9, because the settlement cycle is now taught and the set
     has no question on it:
     "9. (Who/When — settlement cycle) An outright secondary-market trade in a Government security done by a bank on NDS-OM at 4:55 p.m. settles on:
     (a) T+0, the same day (b) T+1, the next working day (c) T+2 for all participants (d) in the next NEFT batch."
     Answer: "9. (b) Outright secondary-market G-sec trades settle T+1 (RBI, effective 24 May 2005), net on DvP III through CCIL; only FPI trades may use T+2 [F34]."
6. **Low · script header.** "Length (c3): see review_c2.md" → "Length (c3): 103 lines, 1,897 spoken words ÷ 140 wpm = 13.6 min
   + 89 s holds ≈ 15.0 min; 0 lines > 25 words". Status line at lock: "Re-review c2 ADOPT (0 H · 0 M · 6 L), Lows fixed;
   locked." Keep "(draft)" on the `greetings.md` row until the lock, then drop it.

## Flow check
The warm-up now answers C04's homework at 90 %, then recalls SWIFT, then the preview question C04 left ("which pipe, which
day?"). Both halves are answered: the pipe in Ch 3 (NDS-OM → STP → CCIL, DvP III) and the day in N067a (T+1). Both come back
in the mixed check (N096). The vote "CCIL nets" is confirmed right. The trims left no orphan questions: every pause and recall
question is still answered on the next line. N090 still opens with the "six members" frame and N091 with "three from the
Government", so the six-seat picture lands. The length is back to about 15.0 min with nothing testable lost except the IFTAS
expansion (L1, card fix). The close is unchanged: blank map before the reveal, homework years match the cards, and the
preview leads into C05 bonds.
