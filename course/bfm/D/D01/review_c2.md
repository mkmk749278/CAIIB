# D01 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07): `script_class.md` c2 (137 spoken lines, **2,514 spoken words**, 106 s of holds),
  `numericals.md`, `practice.md`, `map_nodes.md`, `voice_class.md` / `voice_page_class.html`, fact sheet
  `research/bfm/facts/D1.1_D01.md` (ids repaired, F10a / F22a / F24a added), `greetings.md` (Module D rows),
  `review_c1.md` (every finding), C09b c3 N108–N113, the D01b draft (header, N001–N012), CLAUDE.md (2026-12-07 plain
  words and 18–20 min; voice and sameness), `lesson_spec.md`, `teaching_method.md` §7.
- **Primary text re-read:** RBI (Commercial Banks – Financial Statements: Presentation and Disclosures) Directions 2025,
  updated 1 Jul 2026, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13143 (Sch 5(III), 5(IV), Sch 7, Sch 9
  Notes 5, 6, 10, Sch 11(III), Sch 16(XI), Provisions and Contingencies); BR Act ss. 9, 17, 26A, 29–31 as quoted in
  review_c1 and the fact sheet. Fetched text treated as data.

## Verdict: **ADOPT WITH FIXES** (0 High · 2 Medium · 6 Low)
Every c1 High and Medium is fixed. The two Medium items below are small, exact line replacements; apply them, rebuild
the voice page, and lock as c3 without a further review round.

## Checks run
| Check | Result |
|---|---|
| `plain_check.py course/bfm/D/D01/script_class.md` | **0 to fix** (now meaningful: short forms are hyphenated) ✓ |
| `template_lines.py course/bfm/D/D01/script_class.md` | **nothing listed** (c1: 15) ✓ |
| `sameness.py --lesson D01` | 41 lessons; 0 phrases in ≥ 25 % ✓ |
| Words per line | max ≤ 25, 0 over ✓ |
| Spoken digits / lesson codes | 0 / 0 ✓ |
| Length | 2,514 ÷ 140 = 17.96 min + 106 s = **19.7 min** (inside 18–20, near the top; see L6) |
| `voice_class.md` freshness | rebuilt to scratch and diffed: identical ✓; `voice_lint.py` on it: 0 failing; parts 9,228 + 6,640 characters ✓ |

## Sums, solved twice (IIBF basic calculator)
- **46,000 (N066a–d):** `500 + 1500 + 40000 + 3000 + 1000 =` → 46000. Running check: 2,000 → 42,000 → 45,000 → 46,000.
  Right shelf: `2000 + 1500 + 12000 + 28000 + 800 + 1700 =` → 46000 (3,500 → 15,500 → 43,500 → 44,300 → 46,000) ✓.
  Trap `46000 + 9000 = 55000` ✗. Practice Q11 distractors (48,000 with bills for collection; 57,000 with both) ✓.
- **₹2.61 crore (N002–N002a):** `1500000 × 87 =` 130500000 `× 20 %` → 26100000; check `1500000 × 20 %` → 300000
  `× 87 =` → 26100000 ✓ (9 digits, inside 12). FERR on any size after 3 Dec 2026, MSEs exempt: matches C09b c3 ✓.

## c1 findings: status
| c1 | Status |
|---|---|
| H1 plain words / confusion points | **Fixed.** Every listed term glossed at first use; five confusion points in the header, each spoon-fed (N011/N047; N091a–c; N073/N073a; N053a–b; N030a–b + N066a–d). Two gaps remain (M2, L2) |
| M1 warm-up | Fixed: answers C09b homework, phone line and three-books recall gone, "gold" for bullion ✓ |
| M2 story | Fixed with a deliberate change: **South Bank** instead of Kaveri Bank (see below) ✓ |
| M3 goodbye / "tonight" | Fixed; `greetings.md` D01 row updated; "shelf by shelf", "harder question waiting" unique ✓ |
| M4 rule card | Fixed (2026 Call/Notice/Term Directions; CRR/SLR as amended 27 Nov 2026) ✓ |
| M5 s. 29 last working day | Fixed (N017, card, map_nodes) ✓. Fact sheet intro paragraph still says "as on 31 March" (L5) |
| M6 Sch 17 / 18 | Fixed (N031a, N036, N028 card, F10a, practice Q14) ✓ |
| M7 add-up sum | Fixed (N066a–d, numericals, practice Q11) ✓ |
| M8 sameness | Fixed (template_lines empty) ✓ |
| M9 placements | Fixed (N073a, N053a–b, N030b; F22a, F24a). N053a's wording overreaches: M1 below |
| L1–L9 | All applied (N007, N113, header, practice table + Q10 2026 + three items, map_nodes, trims N013 / N028 / N039 / N048 / N114) ✓; title line still says "c1" (L4) |

**South Bank instead of Kaveri Bank: it works, and is the better choice.** C01 and C01b use "Kaveri Commercial Bank"
with Arjun as its forex dealer, so a "Kaveri Bank" in Module D would read as the same bank with a new cast. South Bank
is the bank the learner has just spent C04b–C09b in; Divya runs a Bengaluru branch of it while its treasury desk
(Meera, Farhan) sits in Chennai, which is realistic and lets D-module stories visit the treasury later. No clash:
Divya and Sahana appear in no A, B or C script. **Knock-on for other D drafts:** D01b, D03, D04, D05 and D07b still
use Kaveri Bank, and D01b's treasury head is "Arjun" (C01b's Kaveri dealer; D03 also has an "Arjun's credit card").
Settle those at each review (hand-over below).

## Findings

### M1 · N053 / N053a: the 14-day limit is for Money at Call and Short Notice, not all of Schedule seven (Medium)
**Lines:** N053, N053a, N053b card; map_nodes "Sch 7 … (≤ 14 days)".

**Problem:** FSD25 Sch 7(I)(i)(a): "Includes all balances with banks in India … **except** Money at Call and Short
Notice" (current and other deposit accounts, with no tenor limit); Sch 7(I)(ii) Money at call and short notice
"if they are for original tenors up to and inclusive of 14 days". N053 says the whole schedule is "for tenors up to
fourteen days", and N053a "Past fourteen days, money leaves this schedule" is false for a term deposit the bank keeps
with another bank (it stays in Sch 7 as "Other Deposit Accounts"). Only lending at call / short notice and reverse
repo leave once the original tenor is over 14 days (reverse repo → Sch 9, Note 10; advances to other banks → Sch 9,
Note 5). An examiner option "a 1-year deposit placed with another bank is shown under Advances" would trap our
learner.

**Fix (exact text):**
| Line | Replace with |
|---|---|
| N053 | "Schedule seven is Balances with Banks, its current and deposit accounts with other banks, plus Money at Call and Short Notice: lending for up to fourteen days." (25 words) |
| N053 card | `N: "Sch 7: balances with banks (current, deposit a/cs) · money at call & short notice = original period ≤ 14 days" [F19]` |
| N053a | "Past fourteen days, such lending leaves the call money line. A reverse repo, a short loan against bonds, with a bank for over fourteen days," |
| N053b card | `N: "Call / short notice ≤ 14 days original period · reverse repo > 14 days → Sch 9 (Sch 9 Note 10) · deposits with banks stay in Sch 7"` [F19, F22a] |
| header confusion point (d) | "(d) past 14 days, lending at call / short notice leaves Sch 7 (reverse repo > 14 days → Sch 9); deposits kept with other banks stay in Sch 7" |
| map_nodes Uses, Sch 7 | "Sch 7 Balances with Banks (current / deposit a/cs) & Money at Call/Short Notice (≤ 14 days original period)" |

### M2 · Net credit / net debit inter-office: used twice, never explained (Medium)
**Lines:** N076, N087–N088 (also F29, practice none).

**Problem:** N050a explains inter-office adjustments, but "net credit" (N076) and "net debit" (N087–N088) are banking
words a non-banker cannot decode, and the pause check asks for exactly this placement (FSD25 Sch 5(II) net credit,
Sch 11(I) net debit). Owner rule 2026-12-07: every term in plain words the first time.

**Fix:** add two lines after N077 (each ≤ 25 words):
- N077a · "Inter-office entries are netted: after all branches' entries cancel out, one balance is left."
- N077b · "If the books owe money, that net credit is a liability here. If money is due, that net debit is an asset in Schedule eleven."
- Card: `C: "Inter-office: net credit → Sch 5(II) · net debit → Sch 11(I) · never in Sch 4 or Sch 7" [F29]`

### L1 · N050a grammar (Low)
"Accrued interest is interest depositors have earned but are not yet due." → "Accrued interest is interest that
depositors and lenders have earned but that is not yet due for payment." (FSD25 Sch 5(III): "on deposits and
borrowings".)

### L2 · Small plain-word gaps (Low)
- N075 "the underlying loans stay gross" → "while the loans it refinanced stay at their full amount in Schedule nine,
  never reduced."
- N081 add after "tangible assets": "things you can touch, like land, stock or machinery".
- N065 "Tenor:" → "The period:".
- N042 "if a bank winds up" → "if a bank is closed down".

### L3 · N100 precision (Low)
"…must also say the premium was paid on time." → "…must also say whether the premium was paid on time." (FSD25 para
10(14)(vii) / Fifth Amendment: disclose whether paid within the timelines, and any arrears.)

### L4 · Header (Low)
Title line still reads "(script c1, with cue sheet)": make it c3 at the lock, and add the M1/M2 changes to the Status
line. Delete `review_pending.md` if one exists at lock (none in D01 now ✓).

### L5 · Fact sheet / numericals (Low)
- Fact sheet intro paragraph: "as on 31 March" → "as on the last working day of the year (year ends 31 March)", to
  match F1.
- `numericals.md` Check 1 also calls its bank "South Bank" but with a ₹1,40,000 crore total; call it "a larger
  illustrative bank" so the learner does not see two South Bank totals.

### L6 · Length after fixes (Low)
M1 and M2 add about 30 words (≈ 13 s): ≈ 19.9 min. To keep a margin under 20, cut **N014** ("Every bank's financial
statements follow a fixed statutory format…", 13 words): N036 makes the same point at the end of the chapter, and the
chapter title card opens it. Net ≈ 19.8 min.

## Flow, continuity, teaching method
- Greeting picks up C09b's "a fresh module is waiting" ✓; warm-up answers C09b's homework ✓; N011–N012 answer C09b's
  preview (deposits: asset or liability?) ✓.
- Divya (branch manager) asks the two plain questions; Sahana (non-banker) carries the beginner doubts and the add-up
  (N037, N062, N066a) ✓. One stable picture (two shelves + dotted shelf) ✓; board marks now on N029, N047, N066c,
  N070, N098 ✓; recall at each chapter start, one two-question check per chapter, mixed check, map from memory,
  homework, preview into D01b ✓. No light line (allowed: at most one).
- Examiner's 10 questions from review_c1: all answerable now; #7 (reverse repo 30 days) ✓, plus the new trap in M1
  once fixed.

## Hand-over to D01b (for its review)
- **D01 closes with:** homework N115 "sketch both shelves and the profit account with every schedule number; mark NABARD
  refinance, standard asset provisions, and the income tax provision"; preview N116 "if deposits are short-term and
  loans are long-term, how does a bank manage that mismatch?"; goodbye "…Keep your sketch close; Divya has a harder
  question waiting."
- **D01b warm-up must answer N115** (and use the three-homes idea, since two of the three items have two homes):
  - "Homework first: where did NABARD refinance, standard asset provisions and the income tax provision go?" (H 5 s)
  - "Refinance is Schedule four, Borrowings. Standard asset provisions sit in Schedule five; their yearly charge goes in
    Provisions and Contingencies."
  - "Income tax works the same way: the year's charge is in Provisions and Contingencies; the unpaid balance, after
    advance tax, sits in Schedule five." (FSD25 Sch 5(IV) "net provision for income tax … less advance payment"; Sch
    11(III) if advance tax is larger.)
  - Drop N002 "Put your phone on silent"; drop or re-word the N003–N004 overdue-deposit recall; the LCR recall (N004–N005)
    can stay if worded "from our liquidity classes" and the "three recent exam cycles" claim is checked.
- **Pick up preview N116:** D01b's opening squeeze (rates fall, borrowers prepay, depositors locked in) is the mismatch:
  open with "Last class ended on a question: short deposits, long loans. Who manages that mismatch?" and answer it with
  ALM / ALCO.
- **Story:** move D01b from Kaveri Bank to **South Bank**; N007 continues rather than introduces: "Divya again, at her
  South Bank branch in Bengaluru. Market rates drop one full percentage point." **Rename D01b's treasury head "Arjun"**
  (C01b's Kaveri dealer) to a name unused in A–C (check with grep); Meera / Farhan can appear as South Bank's treasury
  if useful. Sahana can ask the beginner questions.
- **Goodbye:** D01b's "Sketch the hub … once tonight, and I'll see you next class" carries "tonight" and the template
  phrase: replace at its review. Header: "12–15 min" and the hyphenated "Say it right" list are stale; run
  `plain_check.py`, `template_lines.py`, `sameness.py` there.
- **Other D drafts:** D03, D04, D05, D07b also use Kaveri Bank; move them to South Bank (or another name not used in A–C)
  at their reviews, and keep Divya's story consistent.
