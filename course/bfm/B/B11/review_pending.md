# B11 · review pending (Gemini draft c1, imported 2026-12-02, NOT locked)

Source: Drive `_inbox/gemini/B11/` (7 Docs), pulled with `tools/gemini/pull_inbox.py`, imported with `tools/gemini/import_lesson.py`.
Quick gate (spoken words, '!' count) passes; primary links pass in the Docs' HTML export.

## Common to all seven (found at import, 2026-12-02)
- **Gemini's "3 reviews passed" do not count as our independent reviews.** CLAUDE.md needs: Claude checks every key fact-sheet
  row in the primary text, then a fresh-agent review (`review_c1.md`) with the IIBF-book check (`research/bfm/depth/iibf_book.md`,
  Module B checklist), fix until ADOPT, then lock. **Do not voice until then** (no voice page built yet on purpose).
- **Fixed at import (High):** "I am your AI tutor" removed from N001 (owner rule 2026-11-21: no AI-voice disclosure in lessons).
- **Fixed at import:** three different cue layouts normalised to `N### · spoken` + `> cue` (local normaliser; Docs export).
- **Primary-source URLs are hyperlinks only:** the .txt export dropped them, so the repo fact sheet has no links. The Drive Docs
  hold 8–11 primary links each (HTML export, all rbi.org.in / bis.org). Add the URLs to the fact sheet's Sources at review.
- Numericals and fact-sheet tables came through as flattened tab rows: re-table at review.

## B11 specific
- No tail after the goodbye (N098 is the last line). Good.
- Verify in the primary text before lock: **RFA threshold ₹3 crore, CRILC within 7 days, 180-day closure** (Fraud Risk
  Management Directions 2026 as cited: confirm the document exists in this form and the figures); EWS TAT ≤ 30 days; LEI
  ≥ ₹5 crore (Credit Risk Mgmt Directions 2025 paras 64–65); CC/OD no SMA-0; LEF 20 % (+5 % Board, exceptional) / 25 % group;
  LRM coverage 30–40 % a year (bank practice or RBI text?); ECL Directions 2026 "issued, coming 1 Apr 2027".
- Numericals re-computed: Altman Z 1.565, LEF ₹1,600 / ₹2,000 cr, homework 21 %: all correct.

## c2 check (Claude, 2026-12-02)
Gemini c2 (Drive `_inbox/gemini/B11/`, .docx; c1 moved to `_c1/`) gate PASS: 9 primary links, fact sheet 1,880 w, spoken
1,771 w, 0 '!'. Structure: N001–N098 in order, goodbye last, four chapters + close, no AI line, no codes spoken.
Re-checked in the primary text (rbi.org.in, opened 2026-12-02):
- RFA ≥ ₹3 crore, CRILC within 7 days, closure within 180 days: Fraud Risk Management Directions 2026 (RBI/DoS/2026-27/412,
  31 Jul 2026) paras 22, 29, 31 ✓ (the fix report cites paras 14–16: para 14 is the EWS TAT). EWS TAT "preferably not more
  than 30 days", RMCB approves EWS indicators: para 14 ✓.
- LEI 20 digits, non-individuals ≥ ₹5 crore, no new / renewal / enhancement: Credit Risk Management Directions 2025 paras 63–65 ✓.
- CC/OD: SMA-1 (> 30–60 days) and SMA-2 (> 60–90 days) only, no SMA-0: Resolution of Stressed Assets Directions 2025 para 15 ✓.
- LEF 20 % of eligible capital base (+5 % Board-approved, exceptional) and 25 % group: Concentration Risk Directions 2025
  paras 15–16 ✓.
- LRM: at least 30–40 % of the portfolio a year; high-value loans reviewed within 3 months of sanction: RMS in Banks
  (21 Oct 1999) 3.2.7 ✓ (an RBI figure, not bank practice).
- ECL / Asset Classification Directions 2026 (RBI/DOR/2026-27/398, 27 Apr 2026) para 2: in force 1 Apr 2027 ✓.
c1's post-goodbye lines N099–N104 were deleted by Gemini (glossary and an LRM-independence check), not moved: the review
checks that LRM independence is still taught in Ch4.

## Locked (2026-12-02)
Review c1 ADOPT WITH FIXES → c3 fixes → re-review c2 ADOPT. This file is history now.
