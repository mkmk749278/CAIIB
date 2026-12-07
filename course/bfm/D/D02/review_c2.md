# D02 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07):
  - `script_class.md` c2: **139 spoken lines, 2,551 spoken words, 21 holds = 98 s**.
  - Other lesson files: `numericals.md` (Sums 0–9), `practice.md` (Q1–Q10), `map_nodes.md`, `voice_class.md` /
    `voice_page_class.html` (2 parts: 8,999 + 5,894 characters).
  - Fact sheet `research/bfm/facts/D3.1_D02.md` (repaired; F1–F39 plus a-rows).
  - `greetings.md`.
  - Neighbours:
    - D01 c3 (Divya manages a **Bengaluru** branch; Sahana);
    - D01b c3 (homework N096–N096a, preview N097, goodbye "…we meet again over loan accounts");
    - D03 draft header and warm-up (not edited; another agent is reviewing it).
  - Rules: CLAUDE.md (plain words, 18–20 min, voice, sameness), `lesson_spec.md`, `teaching_method.md` §7,
    `review_c1.md` (every finding).
- **Tool runs** (all clean):
  - `plain_check.py` → **0 to fix**. This time the 0 is real: short forms are hyphenated in house style, and each is
    expanded at first use.
  - `template_lines.py` → **nothing**.
  - `sameness.py --lesson D02` → 41 lessons, **0 phrases** in ≥ 25 %.
  - `voice_lint.py course/bfm/D/D02 --fresh` → **0 failing, exit 0**.
  - Script checks: **0 lines over 25 words**; **0 digits in spoken lines**; no lesson codes spoken.
- **Length:** 2,551 ÷ 140 = 18.22 min + 98 s = **19.85 min** (≤ 20.0 ✓; the header says 19.9).
  - The fixes below are net −2 words, so the length stays ≤ 20.
- **Verdict: ADOPT.**
  - Every High and Medium finding from c1 is fixed, and so are all eight Lows.
  - Every new or changed rule line holds against the primary text.
  - Every sum solves twice.
  - Five Low polish items remain (two of them in the fact sheet only). Apply them at lock; none needs another
    review round.
- **Counts: 0 H · 0 M · 7 L** (L6–L7 are notes; no script change).

## Primary texts re-read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| RBI IRACP Directions 2025, updated 1 Oct 2026, https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13146 | **Para 5(7)(i):** "the outstanding balance remains continuously in excess of the sanctioned limit / drawing power for 90 days" (no "whichever is lower" in this test: L6). **57(2)(ii):** corporate farmers / FPOs / FPCs / partnerships / co-ops "up to an aggregate limit of ₹4 crore per borrower" ✓ (N069). **42(10), 61(1)–(2):** card NPA at 90 days from the payment due date; reporting / late fee only when overdue "more than three days"; days counted from the due date ✓ (N083–N084a). **139C–139D:** SNFA legacy income reversed "latest by September 30, 2027"; receipts are "non-interest / other income" in the year realised; in force 1 Oct 2026 ✓ (N030–N032). **54:** PACS / FSS: only the facility in default ✓ (N022). **63, 67, 68 verbatim:** para 67 sits under "F. Categories of non-performing assets"; 68(1) "Such NPAs may be straightaway classified under doubtful category"; 68(2) < 10 % of outstanding → loss ✓ (N101–N109, F36a) |
| RBI circular RBI/2021-22/125 (12 Nov 2021), https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12194&Mode=0 | **Para 3, revolving SMA table:** "in excess of the sanctioned limit or drawing power, whichever is lower" ✓ (N043). **Para 6, out of order:** "sanctioned limit/drawing power", with no "lower" qualifier (L6) |
| Resolution of Stressed Assets Directions 2025, Id=13145 | Not re-fetched. c1 read it in full; c2 changed no line drawn from it beyond what c1 specified (N043, N054–N057) |
| RBI speech, Dr Y.V. Reddy, 20 Nov 1998, https://rbi.org.in/scripts/BS_SpeechesView.aspx?Id=7 (S11) | Reform "began in 1992 … based on the recommendations of Committee on Financial System (CFS or Narasimham Committee)". Before reform: "health code system under which advances were categorised into eight categories … not objective" ✓ (N015a) |
| Report of the Committee on the Financial System (RBI-hosted PDF), https://website.rbi.org.in/documents/87730/39711208/CR212_1991d7922889fe4042c4bfe3f52a9d293f23.pdf | The cover letter is dated **8 November 1991**, so **N015 "In nineteen ninety-one, the Narasimham Committee said…" is correct as worded**. It is the year of the recommendation; RBI brought the norms in from 1992. Add this source to F1 (L5) |

## c1 findings: status
| c1 | Status in c2 |
|---|---|
| **H1** plain words | **Fixed.** Every short form is expanded at first use: N-P-A (N006, N013, N016), S-M-A (N006, N040), E-M-I (N009), C-R-I-L-C (N054), S-L-B-C (N065), S-N-F-A (N030–N030a), E-C-L (N110). Other terms each get one plain line: drawing power N071a; out of order N072; accrual N026; Memorandum account N028a; evergreening N029; margin N022b; consortium N025; stock statement N079; ad hoc limit N082; minimum amount due N083; credit bureau N084a; realisable value N102; D-one / D-two / D-three N099; ECL stages N111. "drawing power", "cash credit" and "overdraft" are always spoken in full. The header lists five confusion points, each spoon-fed (see the checklist below) |
| **M1** warm-up | **Fixed.** N002–N004 answer D01b's homework: 1.00 / 2.30 / 0.50, total 3.80 = 9.80 − 6.00 ✓. N005–N006 pick up the preview (missed instalment → SMA → NPA). The phone line and the ALM recall are gone |
| **M2** story | **Fixed.** South Bank's Guntur branch; Divya, Sahana, officer Prakash; Subba Rao, Krishna Hardware, Mr. Ravi. No Raghav or Arjun. Prakash's "two" is settled at N085 ✓. Minor continuity point: L4 |
| **M3** erosion only for an NPA | **Fixed.** Covered in N101 ("Only an N-P-A jumps"), N104, N108, N118, practice Q7, numericals Sums 4–5, map node 3 and F36a |
| **M4** cane NPA date; ageing by dates | **Fixed.** N068a; N099a–N099c (31 Mar 2025 → sub-standard on 31 Dec 2025 → sub-standard to 31 Mar 2026 → D-one on 30 Apr 2026); practice Q10; Sums 7 and 9 |
| **M5** "whichever is lower" | **Fixed.** N043, N071a, N073, F17. For the wording of 5(7) itself, see L6 |
| **M6** borrower-wise | **Fixed.** N021 now reads "…and any bonds of his the bank holds" |
| **M7** guarantee / CRILC | **Fixed.** N027 now reads "…shelters the shelf, not the income" (F13a). N057 says the account is still S-M-A two in the bank's own books |
| **M8** sameness | **Fixed.** `template_lines` lists nothing. The misconception lead-ins are fresh (N019, N064, N075, N107) |
| **M9** greeting / goodbye / homework | **Fixed.** New greeting picks up "loan accounts"; new goodbye ends "provisions are waiting"; there is no "tonight"; the N125 preview now asks about a provision. The greeting tail is a near-echo of another lesson: see L1 |
| **M10** fact sheet | **Fixed.** F-ids are in the first column, the stray headings are back above their tables, Sources is a table again, and F6a / F13a / F14a / F15a / F36a / F39 are added. The F1 and F17 wording needs work: see L5 and L6 |
| L1–L8 | **All done.** L1: N028b plus the F39 card. L2: card at N045. L3: no spoken digits. L4: rule card named in full; no dashes in N111. L5: leased-asset card at N028a. L6: card at N081. L7: homework due 31 May; practice Q9–Q10 added. L8: header and `map_nodes.md` |

## Numericals (solved twice: basic-calculator keys and Python `datetime`)
| Sum | Keys / count | Calendar check | Result |
|---|---|---|---|
| Warm-up split (N002–N004) | 7 − 6 = 1 · 9.8 − 7.5 = 2.3 · 7.5 − 7 = 0.5 · 1 + 2.3 + 0.5 = 3.8 | 9.8 − 6 = 3.8 | ✓ |
| Due 31 Mar (N046–N051) | 30 + 30 = 60 · 60 + 30 = 90 · 31 − 30 = 1 · 30 − 1 = 29 | +30 / 60 / 90 days = 30 Apr / 30 May / 29 Jun; 30 Jun = 91 | ✓ (RBI Illustration I) |
| Due 30 Jun (N052–N053; practice Q2) | 31 − 30 = 1 · 30 − 1 = 29 | 30 Jul / 29 Aug / 28 Sep | ✓ |
| **Homework, due 31 May (N124)** | June has 30 → 30 Jun; July has 31 → 30 Jul; 31 − 30 = 1 · 30 − 1 = 29 → 29 Aug | 31 May + 30 / 60 / 90 = 2026-06-30 / 07-30 / 08-29 | **SMA-1 30 Jun · SMA-2 30 Jul · NPA 29 Aug** ✓. It does not overlap practice Q2 |
| Opening case | 11 + 31 + 28 + 31 = 101 · 16 + 31 + 28 + 31 = 106 · cane 212 days | 2026-03-31 − 2025-12-20 = 101; − 2025-12-15 = 106; − 2025-08-31 = 212 | ✓ |
| N068a cane | 31 Aug 2025 + 18 months | end Feb 2027 | ✓ |
| N090–N091 ad hoc | 30 + 30 + 31 + 31 + 28 + 31 + 10 = 191 | 2027-04-10 − 2026-10-01 = 191 | ✓ (192 in a leap year, still over 180) |
| **N099a–N099c ageing** | 9 months ≤ 12 | 2025-12-31 − 2025-03-31 = 275 days (< 365) → sub-standard; 30 Apr 2026 falls after 31 Mar 2026 → D-one | ✓ |
| Erosion (N104–N109; Q7) | 35 ÷ 80 = 0.4375 · 35 ÷ 100 = 0.35 · 4 ÷ 50 = 0.08 · 24 ÷ 60 = 0.4 · 24 ÷ 80 = 0.3 | 80 × 50 % = 40 > 35 · 50 × 10 % = 5 > 4 | doubtful / loss / doubtful ✓ |

**Day-count note.** The script follows RBI Illustration I's own words: SMA-1 on 30 April "upon completion of 30 days".
It counts from the due date as day 0, so 30 June is "ninety-one days" (N051). Keep it that way. Adding a "due date =
day one" count would contradict RBI's wording.

## Author's flagged points
1. **N015 "nineteen ninety-one".** Verified: the Committee on the Financial System's report is dated 8 Nov 1991 (RBI-hosted
   PDF above). The norms themselves came in from 1992 (S11). The line attributes 1991 to the Committee's
   recommendation, which is right. Keep the line, and fix the fact-sheet citation (L5).
2. **Part 1 ends at N074, mid-Chapter 3.** Acceptable.
   - The tool's default (`--target 9000 --max 10000`) prefers a chapter break only within 1,000 characters of the
     target. Chapter 3 begins at N061, so a cut there would give part 1 about 7,800 characters.
   - The cut falls between N074 and N075, which is a natural pause (Krishna Hardware's verdict → Sahana's
     objection).
   - Part 1 is 8,999 characters, inside the size rule, and lint passes. Do not hand-edit the voice file.
3. **Greeting.** It picks up D01b's goodbye well. But its tail "Glad you are here, everyone." almost repeats A15b's
   opening "Glad you're here, everyone." Drop it (L1).
4. **N099c** (30 Apr 2026 → D-one). Correct, and it gives the second quick example that the spoon-feed pattern needs.
5. **Homework due 31 May.** Correct (table above). D03's warm-up answers it.

## Teaching-method / plain-words checklist (§7 and lesson_spec)
- **Confusion points**, each spoon-fed with a picture, steps, a worked example, the usual wrong answer and a second
  example:
  - (a) day-end dates: N046–N053, error card N051;
  - (b) cash credit / overdraft: N042–N043, N058–N059, N071–N078, N088–N089;
  - (c) crop seasons: N063–N070, trap N064, N068a, N118–N119;
  - (d) erosion denominators: N101–N109, trap N107;
  - (e) ageing by dates: N097–N099c, N113–N114.
- For (e), the "usual wrong answer" (counting D-one from the NPA date) is only implied in N114: "past twelve months in
  sub-standard, first year as doubtful". That is acceptable at this length.
- **Other checklist items:**
  - Retrieval from the previous lesson: yes (homework answer).
  - One question per idea: yes.
  - One recall check per chapter: yes, and none of them uses a named slot.
  - Closing map filled from memory: N120–N121.
  - New goodbye: yes.
- **Examiner's ten questions from c1:** 10 / 10 answerable now. The leased-asset finance charge (Q8) is on a card only
  (N028a), which is enough for a recall MCQ.

## Remaining findings (all Low; apply at lock; net −2 words, so the length stays ≤ 20 min)
### L1 · Greeting tail echoes A15b (N001; header; `greetings.md` row D02)
- **Problem:** "Glad you are here, everyone." is A15b's opening, "Glad you're here, everyone.", in different contractions.
- **Replacement:**
  - N001: "[warmly] Loan accounts, as promised, and today the calendar decides which shelf each one sits on."
  - Update the header line and the `greetings.md` row the same way. **−5 words.**

### L2 · N118 omits the denominator, which is the very trap N107 teaches
- **Problem:** "security is now seven per cent" never says seven per cent of what.
- **Replacement:**
  - N118: "Mixed check: a paddy loan one season overdue; a card unpaid ninety-five days; an N-P-A whose security is worth
    seven per cent of the loan." (25 words; **+3**)
  - The card and N119 stay as they are.

### L3 · N084a: "But" contrasts with the wrong sentence
- **Problem:** the plain-words definition sits between the three-day rule (N084) and its contrast.
- **Replacement:**
  - N084a: "Credit bureaus keep everyone's loan record. Still, the ninety days count from the due date itself." (16 words;
    **0**)

### L4 · Why is Divya at Guntur? (N011)
- **Problem:** D01 makes Divya the manager of a **Bengaluru** branch. At year-end, the line needs a reason for her to be
  in Guntur.
- **Replacement** (the "illustrative" note moves to the cue card, which already says "Illustrative"):
  - N011: "Thirty-first March, year-end. Divya, helping with the year-end review, takes Sahana to South Bank's Guntur
    branch, where officer Prakash has three unpaid accounts." (23 words; **−1**)
  - Header "Story": add "(Divya helps with the Guntur year-end review)".

### L5 · Fact sheet F1: the 1991 date cites a source that does not give it
- **Problem:** F1 cites "S1 Intro" for "report submitted 1991", but the IRACP introduction gives no year.
- **Fix:**
  - Add S13: Report of the Committee on the Financial System (cover letter 8 Nov 1991),
    https://website.rbi.org.in/documents/87730/39711208/CR212_1991d7922889fe4042c4bfe3f52a9d293f23.pdf.
  - Re-cite F1 as: "S1 Intro; S13 cover letter (8 Nov 1991); S11 (reform began 1992; Health Code eight categories)".
  - Delete "the year the script speaks; review_c1 H1" from the row.
- **Script:** no change.

### L6 · Fact sheet F17 overstates the 5(7) wording
- **Problem:** "the out-of-order test (i) in para 5(7) uses the same pair" is not what the texts say. IRACP 5(7)(i) and
  the 12 Nov 2021 circular para 6 both read "sanctioned limit / drawing power", with no "whichever is lower". Only the
  SMA table (para 15 / circular para 3) says "whichever is lower".
- **Fix (fact sheet only):** reword F17's last clause to: "Out-of-order test (i) (para 5(7)) reads 'sanctioned limit
  / drawing power'. A balance above either line is in excess, so the lower line bites first. The lesson teaches it as
  'the lower of the two', consistent with the SMA table."
- **Script:** N073 and N074 stay. The exam answer is the same (limit ₹20 L, DP ₹18 L, balance ₹19 L for over 90 days →
  NPA).

### L7 · Notes, no change
- **N025:** "If the lead bank holds back its share: N-P-A" leaves it unclear whose books the N-P-A is in. If a word is
  spare, use: "Several banks lending together form a consortium; each judges by money it actually received. Lead bank
  withholding a member's share? N-P-A in that member's books." (25 words, +1). Otherwise leave it: F11 and the card
  carry the point.
- **Voice text:** "D-one / D-two / D-three" stays hyphenated after `say_it_right`. ElevenLabs reads it as "D one", which
  is fine. Listen once at the first take.

**After L1–L4:**
1. Rebuild with `tools/video/voice_blocks.py course/bfm/D/D02/script_class.md voice_class.md voice_page_class.html`
   (no option).
2. Run `voice_lint.py --fresh` (must exit 0), `template_lines.py` and `sameness.py --lesson D02`.
3. Run `tools/drive/sync_narration.sh D02`.
4. Lock as c3.
5. Delete `review_pending.md` if present.

## Hand-over for D03 (warm-up and preview)
- **Warm-up answers D02's homework:** an instalment due 31 May → **SMA-1 30 June, SMA-2 30 July, NPA 29 August**.
  - Spoken keys: "June has thirty days: thirtieth June. July has thirty-one: thirtieth July. One day left in July plus
    twenty-nine: twenty-ninth August."
  - Also ask for the three map boxes from memory (income recognition with S-N-F-A; S-M-A with C-R-I-L-C; the N-P-A
    shelves).
  - The current D03 draft's warm-up (N004: cash credit 92 days; N006: "two classes back") does not do this. Replace it.
- **Picks up D02's preview (N125):** "once Krishna Hardware turns sub-standard, how much must South Bank set aside as a
  provision on day one?"
  - Krishna Hardware's balance is **₹19 lakh**.
  - At the current sub-standard rate of 15 % (verify in the D03 fact sheet against IRACP Directions 2025 Part B), that
    is 19 × 15 % = **₹2.85 lakh**.
  - If the exposure is unsecured, use the higher unsecured rate. That needs the IRACP 5(13) definition (security ≤ 10 %
    ab initio).
  - Make it one of D03's confusion points: it is a different test from D02's < 10 %-of-outstanding loss jump.
- **Greeting:** a new one, not "Welcome back" (the current draft's N001). Pick up D02's goodbye ("Keep your dates
  exact; provisions are waiting").
- **Other D03 lines to change:**
  - Drop "Put your phone on silent" (N002).
  - Drop or keep the exam-signal line N003 as length allows.
  - Header: move from 12–15 to 18–20 min.
- **Story:** keep South Bank, Divya, Sahana, and Prakash's Guntur files. The Divya-at-Guntur reason is from L4. Do not
  reuse Raghav (C02b) or Arjun (C01b).
- **Ageing link:** D02 taught D-one / D-two / D-three as age bands counted from the date the loan became doubtful.
  D03's provision table should reuse D02's dated example (NPA 31 Mar 2025 → D-one from 1 Apr 2026) rather than
  inventing a new one.
- **Book check D-S1:** the old Master Circular provisioning figures become trap cards.
- **Sameness:** run `template_lines.py` and `sameness.py --lesson D03` before D03 locks.
