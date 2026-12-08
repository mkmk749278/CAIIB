# Review y1: 00 "CAIIB BFM syllabus" class edition (script_class.md y1)

* Reviewer: independent content review (fresh session), 2026-12-08. Content half only; the listener half is still due
  (`course/spec/listener_review_prompt.md`).
* Sources read: IIBF *CAIIB Rules & Syllabus 2026*, the PDF linked in `claims.csv` (downloaded and read in full
  2026-12-08, 29 pages; "Passing criteria", "Pattern of examination", "Duration", "Cut-off date", "Rules / penalties
  for misconduct" s. 2–3); `research/bfm/syllabus_official.md`; `research/bfm/importance_map.md`;
  `research/bfm/items_tagged.csv` and `research/bfm/fullpaper_tagged.csv` (recounted); `course/spec/lesson_spec.md`;
  `course/bfm/greetings.md`; `course/bfm/A/A00/script_class.md` (opening).
* 2027 booklet: none on iibf.org.in yet (search 2026-12-08). A search index shows a later 2026 revision of the same
  booklet, `60_CAIIB_23_2_26_Change_Final Website_12_03_2026.pdf` (12 Mar 2026); its URL now returns an HTML page, so
  it could not be read. Re-check both at the fact freeze.

## Verdict: **ADOPT WITH FIXES**

| High | Medium | Low |
|---|---|---|
| 1 | 3 | 14 |

Every IIBF exam fact in the script matches the 2026 booklet (100 MCQs / 100 marks incl. case studies; some
numericals with no options, keyed in; online only; no negative marking; 2 hours; pass 50, or 45 each with 50 %
aggregate in a single attempt; cut-offs 31 Dec for Mar–Aug and 30 Jun for Sep–Feb; battery calculator, up to 8
functions incl. Tax+ / Tax−, 12 digits, other types = unfair means, scientific not allowed). BFM is **Compulsory
Paper II** of four compulsory papers plus one elective. The syllabus count "4 modules · 31 units · 195 topics" is
exact (A 10 + B 8 + C 7 + D 6 = 31 units; 195 sub-topic rows). The calculator figures are right: 1.05⁴ =
1.21550625; −0.15 % → × 0.9985; +0.1 % → × 1.001. The spoken Tier A list (N056–N058) is exactly the map's 12
clusters, none missing, none extra. The one wrong fact is the "7 / 7" line (H1).

---

## High

**H1 · N059: "Two of them came in all seven exams" is false by our own data.** In `items_tagged.csv`, five clusters
appear in all 7 cycles: A-FXNUM, B-CAPCALC, **B-BASEL, A-EXIMP, A-LRS** (the map's own Tier A table also shows 7/7
for these). Only the two *sum* clusters are 7/7 among the sums, and that is the true and useful point.
Replace with:
> N059 · Two of them are sums, and both came in all seven exams we checked: forex sums and capital adequacy sums. If you are short of time, start there.

Card: `"Sums seen in 7 / 7 exams: forex · capital adequacy"`.
(Alternative if the owner wants the full fact: "Five of them came in all seven exams we checked: forex sums, capital
adequacy sums, the Basel rules, export and import finance, and the remittance scheme." Accurate, but a five-item
list is hard on the ear.)

## Medium

**M1 · N015–N016: the second pass route is worded loosely.** IIBF: "at least 45 marks in each subject with an
aggregate of 50 % marks in **all subjects of examination in a single attempt**". "All subjects of examination" =
the four compulsory papers **and** the elective (five papers). Two problems with "If you clear all your papers in one
sitting": (a) "clear" is circular (under this route you have not cleared each paper at 50); (b) "sitting" sounds like
one session, while the five papers are written on different days of the same exam cycle ("attempt"). Replace with:
> N015 · There is a second route. It works only if you write all five CAIIB papers, the four compulsory ones and your elective, in the same attempt.
>
> N016 · Then forty-five in each paper is enough, as long as your total across all five comes to fifty per cent.

Card: `"Or: ≥ 45 in every paper + 50 % aggregate, all 5 papers (4 compulsory + elective) in one attempt"`.
Header confusion point (2) should read "45 each with 50 % aggregate, all five papers in one attempt".

**M2 · N052: "one full paper from December twenty twenty-five, all hundred questions" sounds like an official
paper.** IIBF papers are not published; ours is a memory-based reconstruction (`fullpaper_tagged.csv`: "Oliveboard
memory-based paper Dec 2025"). On a public video this must be said plainly (it also keeps the "leads, not sources"
hard line honest). Replace with:
> N052 · So we checked one full paper from December twenty twenty-five, rebuilt from candidates' memories, all hundred questions. Treasury had twenty-seven of them, mostly plain theory.

Card: `"Dec 2025 paper (memory-based): Treasury 27 / 100"`. (Recount confirmed: C 27, of which 23 theory.)

**M3 · N036: C3 is misdescribed as "foreign borrowing products".** Syllabus unit C3 is *International Equity and
Debt Products*: GDRs and IDRs are equity, not borrowing (ECB, trade credit and rupee bonds are the debt side). The
card is right ("international debt and equity"); the spoken line is not. Replace with:
> N036 · It covers what a treasury does, its products like Treasury Bills, government bonds and money-market loans, and ways to raise money abroad, as shares or as loans.

## Low

**L1 · N060–N061: the theory / sums mix is reported, not measured.** The 60–70 / 30–40 split comes from candidates'
shift reports; our one full memory paper (Dec 2025) was 79 theory / 21 sums-or-cases. Say whose figure it is:
> N060 · And the mix? Candidates usually report about sixty to seventy per cent theory, and thirty to forty per cent sums.

**L2 · N054: "three groups" but only one is named in speech** (lesson_spec "Counts match"; the other two are only on
the card). Replace with:
> N054 · Next, the topics themselves. We sorted them into three groups by how often they come: must master, know well, and know the basics.

**L3 · N033: operational risk is narrower than its definition** (Basel / RBI: inadequate or failed internal processes,
people and systems, or external events). Replace with:
> N033 · And operational risk, from mistakes, failed systems, fraud, and outside events like a flood.

**L4 · N026: LRS is a scheme with a yearly limit, not "the yearly limit".** Replace with:
> N026 · Then money sent abroad by residents, under the Liberalised Remittance Scheme, which lets a person send money out of India up to a yearly limit.

**L5 · N028: an LC is a promise to pay against the right documents** (UCP 600 art. 2, "complying presentation"); the
condition is the heart of every LC question. Replace with:
> N028 · Then trade: letters of credit, the bank's promise to pay an exporter once the right documents arrive, and the help a bank gives exporters and importers.

**L6 · N029: "the regulators" for A8.** EXIM Bank is a lender, FEMA is a law, FEDAI an association; only RBI regulates.
Suggest "the bodies and laws behind it all" in place of "the regulators" (card unchanged).

**L7 · N037–N038: Module C description leaves out LAF / payment systems (C4.2–C4.3) and treasury's role in ALM,
including transfer pricing (C7).** Optional replacement for N038:
> N038 · Then derivatives, the contracts that fix a price in advance, and how the treasury helps manage the whole balance sheet.

(B's summary similarly omits integrated risk management, securitisation and credit derivatives; acceptable for an
overview, since N043 promises every topic a home.)

**L8 · N011: "three to five questions" is our observation, not an IIBF rule** (the booklet only says "case studies /
case lets"). Suggest "followed by a few questions, often three to five, on that one story".

**L9 · N012: "has to be exact"**: suggest "has to be exact, to the decimals the question asks", which is how keyed-in
answers are marked in practice and avoids a learner worrying about the 12th digit.

**L10 · N067: add the phone rule** (booklet, Rules s. 2: mere possession of a mobile phone in the hall, even switched
off, is unfair means). One short line after N067 would help a first-timer: "And leave your phone outside the hall:
even carrying one, switched off, counts as unfair means."

**L11 · N004: "an officer you may know"** can be heard as a real person (the "illustrative" label is screen-only).
Suggest "Let me start with an officer like many of us. Call him Ravi, a scale two officer at a Madurai branch, who sat
this paper last year." Also note "Mr. Ravi" is an account holder in D02; a different name avoids a clash
(e.g. "Karthik").

**L12 · N090: "so each new lesson reaches you on the day it comes out"** promises more than subscribing does
(delivery depends on the bell / notification setting). Suggest "If this helped, subscribe, so you don't miss the next
lesson."

**L13 · N074 "Every lesson is free here"**: consistent with the owner's 2026-12-08 line ("BFM remains public"), but
CLAUDE.md "Product" still says "a paid course with free sample lessons". Not a script fault; the Module A session
should record the decision there before upload, and decide whether the 00 video, revisions, U01 and X01 sit in the
four module playlists or a fifth.

**L14 · Goodbye N091 "Keep your calculator close"** is close to A03's goodbye "Keep that calculator close". It is
registered as 00's own in `greetings.md` and is not a repeat, so optional: "Keep your exam calculator beside your
notes; next class, the money starts crossing the counter." (also ties to the homework N088).

### Process notes (no score)
* Header points to `youtube.md`, which does not exist in the folder yet.
* YouTube title says "Syllabus 2027"; the booklet in force is the 2026 one. Fine for the May/June 2027 exam, but
  re-check when IIBF publishes the 2027 booklet.
* YouTube suitability: nothing against YouTube policies (educational, own material, no medical / financial advice,
  no impersonation, no misleading guarantee). No human-teacher claim, no AI-voice line, no copied material (the Ravi
  story, wording and figures are ours; recalled-question counts are our own tallies). Before upload the owner sets
  YouTube's "altered or synthetic content" question in Studio: a generic AI narrator voice that imitates no real
  person is, on YouTube's current help page, not among the cases that require the label, but CLAUDE.md asks for that
  check at publish time.
* Spec gates run: `plain_check.py` 0 to fix; `template_lines.py` nothing; `sameness.py --lesson 00` no template
  phrase; no spoken line over 25 words (longest N076, 25).
* Preview: N089 ("the market behind every forex counter: who trades in it, and why a rate moves") leads straight into
  A00 c5 (N003 "Last time we talked about the paper. Today we finally start the subject."; N004 how the rupee's rate
  is set). Good.
* Syllabus coverage of Chapter 2: every unit A1–A10, B1–B8, C1–C7, D1–D6 has a plain description except the C4 / C7
  gaps in L7. Capital adequacy is placed in both B (N031) and D (N040), matching the syllabus (B3 / D2).
* Our-data recount: 453 items, 7 cycles (2023-06, 2023-12, 2024-07, 2024-12, 2025-06, 2025-12, 2026-06; one cycle is
  July, "June 2023 to June 2026" is a fair range). Module shares of the 445 tagged items: A 39.3, B 34.6, C 15.5, D 10.6
  (8 items untagged), so 39 / 35 / 16 / 11 holds. Dec 2025 paper: A 28, B 30, C 27, D 15. Tier A clusters all 6/7 or
  7/7, so "almost every exam" (N055) holds.

## claims.csv updates (line ids are stale: they point to the old `script.md` N07–N28)

| claim | new line | change |
|---|---|---|
| 100 objective questions, 100 marks, 2 hours, online; case studies | N010–N011 | Re-read 2026-12-08: confirmed. Add "3–5 questions per case = our observation, not IIBF". |
| Numericals without options, keyed in | N012 | Confirmed 2026-12-08. |
| No negative marking | N013, N085 | Confirmed 2026-12-08. |
| Pass rule | N014–N016 | Exact wording: "at least 45 marks in each subject with an aggregate of 50 % marks in all subjects of examination in a single attempt"; all subjects = 4 compulsory + elective. Confirmed 2026-12-08. |
| Cut-off dates | N019–N021, N081 | Confirmed 2026-12-08. |
| Calculator | N064–N066, N083 | Confirmed 2026-12-08 (Rules s. 3a–b); add phone rule s. 2 if L10 adopted. |
| BFM is a compulsory paper (new row) | N009 | Compulsory Paper II of 4 compulsory + 1 elective; booklet "Subjects of examination". |
| Syllabus 4 modules · 31 units · 195 topics (new row) | N043 | `research/bfm/syllabus_official.md`. |
| 453 items, 7 cycles, shares 39/35/16/11 | N047–N050 | Note: shares of 445 tagged items (8 untagged). |
| Dec 2025 paper: Module C 27 / 100 | N052 | Say "memory-based (Oliveboard), 23 of 27 theory". |
| 12 Tier A clusters; 7/7 | N055–N059 | **Correct:** 7/7 = A-FXNUM, B-CAPCALC, B-BASEL, A-EXIMP, A-LRS; the two sum clusters are FXNUM and CAPCALC. |
| Theory / sums mix | N060–N061 | Mark "candidates' reports"; Dec 2025 memory paper 79 / 21. |
| Calculator arithmetic (new row) | N068, N071 | 1.05⁴ = 1.21550625; 1 − 0.0015 = 0.9985; 1 + 0.001 = 1.001; checked. |
| Source URL | all IIBF rows | Keep the 23.02.2026 PDF (read); add the 12.03.2026 revision as "to read at freeze" and the 2027 booklet when published. |
