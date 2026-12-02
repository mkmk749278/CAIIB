# B11 · "Credit risk controlled" · independent re-review c2

- **Lesson:** B11, class edition, script **c3** (`script_class.md`, N001–N104), with `practice.md`, `numericals.md`,
  `map_nodes.md`, fact sheet `research/bfm/facts/B5.3-B5.6_B11.md`
- **Date:** 2026-12-02 · **Reviewer:** independent agent (fresh context) · rule cut-off 31 Dec 2026
- **Scope:** check every review c1 finding against c3 (matched by content, since the lines were renumbered), check new
  lines for new errors, and check that the side files agree with the script.
- **Primary texts opened today (rbi.org.in, curl, tags stripped):** Guidance Note on Credit Risk Management 2002
  (Id 906), Risk Management Systems in Banks 1999 (Id 85), IRACP Directions 2025 (Id 13146). IIBF book Unit 15 was
  read with `tools/research/book_unit.py B5` as a checklist only.

## Verdict: **ADOPT**

Every c1 finding the author fixed is in the script and is correct against the primary text. The rejection of Finding 1
is **correct**. GN 2002 (Id 906) does have **para 8.4.4 "Frequency of Review"**, which reads: *"The frequency of review
should vary depending on the magnitude of risk (say, for the high risk accounts - 3 months, for the average risk
accounts- 6 months, for the low risk accounts- 1 year)."* Review c1 was wrong to say this para does not exist. The
script's wording, "R-B-I's own example", matches the "say" in the text.

There are no High or Medium findings. The Lows below are optional polish, mostly stale line numbers in the side files.

## c1 findings: status

| # | Sev (c1) | Status | Evidence in c3 / check against source |
|---|---|---|---|
| 1 | High | **rejected correctly** | GN 2002 para 8.4.4 exists, with the quote above (Id 906). N088–N089 now say "After that, frequency follows risk" and then "R-B-I's own example: …". The fact sheet F27 calls it "RBI's illustration ('say')". Practice Q7 (b) is now supported. (Low 21 adds a small wording point for the pause-check twist.) |
| 2 | Medium | **fixed** | N088: "Fresh and renewed loans are reviewed within three to six months of sanction; high-value loans usually within three." This matches GN 8.4.2 ("all fresh proposals and proposals for renewal of limits (within 3 - 6 months from date of sanction)") and RMS §3.2.7 ("Reviews of high value loans should be undertaken usually within three months of sanction/renewal"). c1 examiner Q3 is now answerable. |
| 3 | Medium | **fixed** | N038: "Limits must be reviewed within three months of the due date. Left unreviewed for one hundred eighty days, the account turns N-P-A." This matches IRACP para 16 ("not later than three months from the due date / date of ad hoc sanction") and para 42(5) ("not been reviewed / renewed within 180 days"). The cue and F10 are corrected. c1 examiner Q10 is now answerable. |
| 4 | Medium | **fixed** | N020–N021 and a card add benchmark ratios (current, debt-equity, DSCR, profitability), single/group, industry, sensitive-sector and maturity limits, and deviations only as the Loan Policy allows, by the named authority. All of this is in RMS §3.2.2. c1 examiner Q6 is now answerable. |
| 5 | Medium | **fixed** | N070–N072 name three pressures (disintermediation, capital mobility, thinner returns) and three tools (secondary loan sales, securitisation, credit derivatives), and say the last two come next class. This matches book 15.9. See Low 23 on F23's citation. |
| 6 | Medium | **fixed** | N064 and a trap card: "15 % / 40 % of capital funds ✗ (pre-2019) → 20 % (+5 %) / 25 % of Tier 1 ✓". This is correct: the LEF replaced the old norms from 1 Apr 2019. |
| 7 | Medium | **fixed** | N099–N100: blank map with four boxes, filled as "Transaction controls · Monitoring & SMA · Portfolio · LRM". This matches the four M cues and the four nodes in `map_nodes.md`. |
| 8 | Medium | **fixed** | First uses are now explained: C-R-M-D (N023), R-A-R-O-C "risk-adjusted return on capital" (N027), "the Board's risk committee" in place of R-M-C-B (N040), and C-R-I-L-C as "R-B-I's large-credit database" (N043). C-B-S is no longer spoken. |
| 9 | Low | not fixed (optional) | No Credit VaR caveat. Acceptable, since "typically" stays. |
| 10 | Low | not fixed (optional) | No card on external vs internal causes. Acceptable. |
| 11 | Low | **fixed** | N084: "Board-approved Loan Review Policy, which the Board reviews every year" (RMS §3.2.7 "reviewed annually by the Board"). c1 examiner Q4 is now answerable. |
| 12 | Low | **fixed** | N022: "at least three or four officers" (RMS §3.2.1). |
| 13 | Low | **fixed** | N090: "at the branch that appraised the loan" (GN 8.5). |
| 14 | Low | not fixed (optional) | F17 still cites "IRACP25 (repeal note)" rather than ECL Directions 2026 (Id 13400). Harmless. |
| 15 | Low | not fixed (optional) | No "except crop loans" on the SMA card. |
| 16 | Low | **fixed** | F16 now ties the 180-day plan and the 20 %/15 % extra provisions to ₹1,500 crore and above (RSA paras 42–43). |
| 17 | Low | **fixed** | The N014 cue now reads "CRM Directions 2025 para 6". |
| 18 | Low | **fixed** (recorded) | `B/STATUS.md` line 57 records B10's homework ratios. |
| 19 | Low | **fixed** in speech | N102 now asks "Within the normal limit? If not, what allows it?". The card and the numericals answer still use the old wording (Low 22). |
| 20 | Low | **fixed** | N007: "classic exam points". |

## New findings (c3)

| # | Sev | Location | Finding | Fix | Source |
|---|---|---|---|---|---|
| 21 | Low | N093–N094 pause twist; practice Q7 | The twist asks "how often should a high-risk account undergo L-R-M review? Every three months" as if it were a hard rule. In RBI's text this is only an example ("say"). The exam answer is the same, so this is wording only. | Optional: "In R-B-I's example, how often is a high-risk account reviewed?" Label the N088 frequency-table cue "RBI example (GN 2002 8.4.4)". | GN 2002 para 8.4.4 https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=906 |
| 22 | Low | `numericals.md` homework; N102 cue | The conclusion begins "Yes, 21 % exceeds…", which answers the old question "Does it breach LEF?". The N102 card still reads "→ LEF breach?". | Card: "Within normal LEF limit? If not, what allows it?" Numericals: "No: 21 % is above the normal 20 % ceiling; allowed only with the Board's exceptional +5 % (up to 25 % / ₹2,500 cr)." | Concentration Risk Directions 2025 para 15 (Id 13152) |
| 23 | Low | F23 | The three pressures (disintermediation, capital mobility, thinner returns) are worded from book 15.9. The cited GN 2002 paras do not use those words. These are concepts, not figures, so the risk is low. | Note "book 15.9 (checklist)" in F23, or cite the BCBS text that supports them. | GN 2002 (Id 906) 4.3 |
| 24 | Low | F27 | The row reads "Fresh and renewal high-value loans … 3 months (Guidance Note: 3–6 months)". This blurs two scopes again: GN 8.4.2 covers *all* fresh and renewal proposals, and RMS §3.2.7 covers *high-value* loans. The script itself (N088) gets this right. | Reword F27: "All fresh/renewal proposals within 3–6 months (GN 8.4.2); high-value loans usually within 3 months (RMS 3.2.7)." | Id 906 8.4.2; Id 85 §3.2.7 |
| 25 | Low | `map_nodes.md`, `numericals.md` headings | The line references are stale after renumbering. The map nodes are now at N027, N049, N072 and N090 (the file still says N025, N046, N067 and N084). The LEF sum is at N065–N066 (file says N061–N062). The homework is at N102 (file says N096). | Update the references. | — |
| 26 | Low | `practice.md` | None of the seven MCQs tests the new c3 content: prudential limits, limit review within 3 months / NPA at 180 days, or the pre-2019 trap. | Optional: add one MCQ, for example the IRACP 3 months / 180 days item. | IRACP paras 16, 42(5) (Id 13146) |

New lines checked and correct: N016 (sensitivity tests, parent debt), N020–N021 (RMS §3.2.2), N022 ("at least 3 or 4
officers", RMS §3.2.1), N036–N038 (IRACP paras 15(3)–(4), 16, 42(5)), N043, N064, N070–N072, N084, N088–N089, N090
(GN 8.5: "on site … at the branch which has appraised the advance … not required to visit borrowers' factory").

## Spec and teaching-method checks

| Check | Result |
|---|---|
| Spoken words 1,600–2,000 | **1,885** (our count, matches header) ✓ |
| Spoken lines / lines over 25 words | 104 / 0 ✓ |
| Lesson codes spoken | none ✓ |
| AI-voice or tutor disclosure, human persona | none ✓ |
| One goodbye, last line | N104 only ✓ |
| Per chapter: ≤ 1 pause check, recall at the next chapter's start, "remember one thing" | Ch1–Ch4 each ✓ |
| At most one light line per chapter | ✓ (N090 only) |
| Close order | mixed check → blank map (4) → you can now → homework → teaser → goodbye ✓ |
| Numericals | Z = 1.565 ✓; 8000 × 20 % = 1,600, 25 % = 2,000 ✓; 2100 ÷ 10000 = 21 % ✓ |
| Old figures as trap cards | ✓ (N064) |
| Map consistency | 4 M cues = 4 nodes = 4 blank boxes ✓ (only the file's line references are stale) |
| Practice vs script | all 7 answers match the script ✓ |

## Counts
- c1 findings: 1 rejected correctly · 15 fixed (incl. 18 recorded in STATUS) · 4 not fixed (Lows 9, 10, 14, 15; optional)
- New findings: **0 High · 0 Medium · 6 Low** (21–26)
- c1 examiner questions answerable now: 10 of 10 (Q3, Q4, Q5, Q6, Q10 closed by the fixes)
