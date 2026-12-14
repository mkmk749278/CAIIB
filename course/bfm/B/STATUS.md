# Module B · status (session on the owner's second account)

Scripts first (CLAUDE.md "NOW"): fact sheet → script with cue sheet → three independent reviews → fix until ADOPT →
voice page. This session edits only `course/bfm/B/**`, `research/bfm/facts/B*`, the Module B rows of
`research/bfm/coverage.csv` and the `## Module B` section of `course/bfm/greetings.md`.

## Progress per lesson
| Video | Fact sheet | Script | Reviews | Voice page | PR |
|---|---|---|---|---|---|
| B01 | done (`research/bfm/facts/B1.1-B2.5_B01.md`) | v3 locked | v1 ×3, v2, v3, v4: all ADOPT | `B01/voice_page.html` (3 parts: 8,580 · 8,891 · 8,723 chars; 4,424 words) | this PR |
| B02 | | | | | |
| B03 | | | | | |
| B04 | | | | | |
| B04b | | | | | |
| B05 | | | | | |
| B06 | | | | | |
| B07 | | | | | |
| B07b | | | | | |
| B08 | | | | | |
| B09 | | | | | |
| B09b | | | | | |
| B10 | | | | | |
| B11 | c3 (`research/bfm/facts/B5.3-B5.6_B11.md`, 9 primary URLs; key facts re-checked by Claude) | **c3 locked** (2026-12-02; Gemini c2 + Claude fixes; 1,885 words, 104 lines) | review c1 ADOPT WITH FIXES (H1 rejected: GN 2002 para 8.4.4 exists), re-review c2 ADOPT | `B11/voice_page.html` (2 parts: 8,936 · 3,169 chars) https://claude.ai/artifact/W19XPsbcsqRrHsqf6Q3mJ9 | PR (2026-12-02) |
| B11b | Gemini draft (`research/bfm/facts/B5.7-B5.9-C7.3_B11b.md`) | c1 draft, NOT locked | pending (`B11b/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |
| B12 | Gemini draft (`research/bfm/facts/B6.1-B6.5_B12.md`) | c1 draft, NOT locked | pending (`B12/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |
| B13 | Gemini draft (`research/bfm/facts/B7.1-B7.3-B7.5_B13.md`) | c1 draft, NOT locked | pending (`B13/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |
| B13b | Gemini draft (`research/bfm/facts/B7.4-B7.6-B7.8_B13b.md`) | c1 draft, NOT locked | pending (`B13b/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |
| B14 | Gemini draft (`research/bfm/facts/B8.1_B14.md`) | c1 draft, NOT locked | pending (`B14/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |
| B14b | Gemini draft (`research/bfm/facts/B8.2-B8.3_B14b.md`) | c1 draft, NOT locked | pending (`B14b/review_pending.md`) | not built (do not voice until reviewed) | PR (2026-12-02) |

## Gemini batch B11–B14b (imported 2026-12-02)
Drafts from Drive `_inbox/gemini/` (Gemini's handoff said each passed three Gemini-run reviews). Found at import, so **not
locked**: six of seven had review fixes pasted after the goodbye (8–28 spoken lines; B11 is clean), six opened with "I am your
AI tutor" (removed), four fact sheets are under the gate's 1,200 words (B13, B13b, B14, B14b), URLs survive only in the Docs'
HTML export, one meaningless "aggregate NFR" sum (B13). Arithmetic in all seven numericals re-computed: correct. Each folder's
`review_pending.md` lists what to verify. Next: per lesson, integrate the tails, verify key rows in the primary text, fresh-agent
review with the IIBF-book check, fix until ADOPT, lock, then voice page. **Gemini fix task written (2026-12-02):**
`B/gemini_fix_B11-B14b.md`, copy in Drive `_gemini/FIX_B11-B14b.md`; owner runs "Read FIX_B11-B14b and fix <ID>", one
lesson per turn; c2 Docs replace c1 (old ones moved to `<ID>/_c1/`), plus `<ID>_fix_report`. B04–B10 Gemini folders also sit in the Drive inbox, not
pulled yet.


## 2026-12-14: Module B joins the past-question pipeline (main session; Module B is now done in the main session)
- B04–B10 Gemini drafts (2026-11-26, never reviewed) imported from Drive `_inbox/gemini/` into their folders; fact sheets
  `research/bfm/facts/B3.1-B3.6-D2.1_B04.md` … `B5.1-B5.2_B10.md`.
- B01–B03 `script.md` renamed `script_class.md` (batch tools read that name); old B01 / B11 voice pages replaced by
  `voice_class.md` / `voice_page_class.html`.
- Claude cleanup pass on all 20 scripts: template lines rewritten, homework chain B03 → B14b repaired (every warm-up now
  answers the previous homework), illustrative names (South Bank / Coastal Bank / Godavari Bank; Priya, Rohan, Farhan;
  no Kaveri / Deccan / Narmada), digits and symbols spoken as words (`tools/voice/spell_numbers.py`), review tails after
  the goodbye in B11b–B14b folded into their chapters or dropped, goodbyes varied.
- Gemini past-question batches pushed: pqB1 (B01 B02 B03 B04 B04b), pqB2 (B05 B06 B07 B07b B08), pqB3 (B09 B09b B10
  B11 B11b), pqB4 (B12 B13 B13b B14 B14b). Then per batch: apply, cues, one full content review (B02–B14b never had a
  full review), fix, lock, voice pages into the combined artifact.

## Changes wanted in shared files (for the Module A session to apply)
- `research/bfm/coverage.csv` row C7.3 (Module C row) still names B11; the credit-derivatives comparison is taught in B11b.
  D4.2 names B13;B14 (B14b also touches it). Module A/C/D sessions please update.
- `tools/gemini/gate.py` reads the Docs .txt export, which drops hyperlinks, so "primary links 0" for B11–B14b although the
  Docs hold 8–11 each. Suggest counting links from an HTML export. Gemini's scripts came in three cue layouts (glued, cue-first
  `N001 · [S | …] line`, and a tab table); `unglue.py`/`import_lesson.py` read only the first.
- `course/bfm/B/plans_B.md` is Module B's own file, so the plan lines are corrected here, not in a shared file. Done or
  noted: B01 "basis risk 5 cycles" is right only when the Dec 2025 full paper (FP1 Q60) is counted (topic lists: 4).
- `research/bfm/course_plan.md` v4: lesson lengths. Class-edition lessons run longer than the plan's ~14.5 min:
  B01 is about 35 min (six chapters), B02 about 28 min. Owner's rule "longer lessons are fine" (CLAUDE.md "Teaching
  method") is followed; the plan's minute figures for Module B can be updated when convenient.
- Shared tools: none needed so far. B03's numerical checker lives in its lesson folder
  (`course/bfm/B/B03/check_b03.py`) instead of `tools/check/`; move it there if the Module A session prefers.

## Notes for other Module B lessons
- B10: its homework must be the Z-score set B11's warm-up checks: X1 0.05 · X2 0.10 · X3 0.05 · X4 0.50 · X5 0.90 (Z = 1.565, distress).

## Fact-freeze items (January 2027)
- B01: open Annex 1 of RBI circular DOR.MRG.REC.80 (28 Feb 2024) or the CA Directions 2025 paragraph that defines
  the trading book (HFT); the rbidocs PDFs are behind RBI's bot check from the cloud.
- B01: model risk guidance (RBI draft, June 2026) and the climate-risk disclosure framework (draft, Feb 2024): still
  drafts on 31 Dec 2026?
- B02: annex of RBI stress testing guidelines (2 Dec 2013); an RBI text for the start year of risk-based supervision.

## Open questions
- (none for the owner yet)

- 2026-12-14 (from the Module D past-question pass, review_pastq9 M5): D01b now teaches the SLS negative-mismatch caps (5 / 10 / 15 / 20 % of cumulative outflows). The Module B liquidity lesson should recall them, not re-teach them as new.

- **pqB1 LOCKED 2026-12-14 (B01 B02 B03 B04 B04b):** Gemini past-question pass (all PASS 9/9) curated by Claude
  (other-lesson topics and unsupported cycles dropped; ÷0.09 conversion replaced by ×12.5; "Basel three" home-host
  claim corrected to Basel two), cues written, `course/bfm/_batches/review_pastqB1.md` 1 H / 10 M / 20 L fixed (the
  High: Herstatt risk in currency deals is cured by P-v-P, D-v-P is for securities). 22 Altman rows remapped B03 → B10
  in `bank_mapped.csv`; coverage B3.11, B3.12, D2.3, D2.4 → B04b. Module B voice files: bare section headings and a
  glued draft line fixed (B09b, B11b–B14b); `voice_lint.py --fresh course/bfm/B` 0 failing.
- **pqB2–pqB4 APPLIED, NOT LOCKED (2026-12-14, session closed mid-review; PR #214, branch `claude/module-b-1797260192`).**
  All 20 B scripts have the past-question pass applied (Gemini edits curated, cues written, template_lines clean, voices
  rebuilt, `voice_lint.py --fresh course/bfm/B` 0 failing). pqB2 and pqB3 reviews written
  (`_batches/review_pastqB2.md` 9 H / 23 M / 22 L; `review_pastqB3.md` 3 H / 19 M / 23 L): fix them. pqB4 (B12–B14b): curated (÷0.09 → ×12.5 in B12,
  unsupported cycles cut, B13 N033a ALCO without credit risk, B14 LCR disclosed annually, covered bonds dropped, old
  short rounds deleted in B14 / B14b so one seven-question round each), review not yet written: run it. Prompt:
  `course/bfm/_batches/review_prompt_pastqB.md`; helpers `tools/gemini/pq_helpers/`.
