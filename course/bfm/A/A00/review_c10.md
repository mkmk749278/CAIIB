# A00 class edition · content review of c10

Reviewer: independent agent, fresh context, 2026-12-12. Read: `script_class.md` (c10), `script_class_c9.md`,
`script_class_c6.md`, `review_c6.md`, fact sheet `research/bfm/facts/A1.1-A1.3_A00.md`, FEDAI notes
`research/bfm/sources/fedai_rules_cutoff.md`, `course/spec/lesson_spec.md` ("Plain words for a non-banker",
"Exam-cards segment", "Heard, not read"). Ran `tools/voice/template_lines.py` (0 lines), `tools/voice/sameness.py
--lesson A00` (0 phrases), `tools/voice/plain_check.py` (only the long-line hint list, which is not a gate; no short-form
or term finding).

## Verdict: ADOPT WITH FIXES

0 High, 1 Medium, 6 Low. Every spoken fact and number in c10 matches the fact sheet. Every date drill counts correctly.
The exam-cards move keeps all four side facts (Saturday, interest rate parity, Aug 1994 Article VIII, FBIL) word for
word from c9, in the place the spec asks for (after the story, before the close). Nothing testable has been lost against
c9 or c6. The Medium is a short form never expanded, and it hides a common exam pair. The Lows are wording and practice
balance.

## 1. Claims and numbers against the fact sheet

| Line | Claim | Fact sheet | OK |
|---|---|---|---|
| N018 | FEMA 1999, in force June 2000, replaced FERA | F5 | Yes (FERA not expanded: M1) |
| N019–N021, N041 | foreign currency = any currency other than Indian; "currency" wide (cheques, drafts, TCs, LCs, bills, cards); "currency notes" = notes and coins | F1 (s. 2(h), 2(i), 2(m)) | Yes |
| N022–N029 | foreign exchange = foreign currency + three pockets; pocket three payable in ₹, drawn outside India | F2, F3 (s. 2(n)) | Yes |
| N033–N033a, N101–N102 | direct quote ₹ per 1 unit; indirect named; more ₹ per $ = weaker ₹ | F6, F15a | Yes |
| N035 | importer wants strong ₹, exporter likes weak ₹ | F7 | Yes |
| N045, N047 | OTC, no building, round the clock on weekdays | F8 | Yes |
| N048 | 9 a.m. to 5 p.m., Monday to Friday; Saturday never counts | F9 (FEDAI 1.1, 1.3) | Yes |
| N049, N052–N057 | six players; five motives; hedging vs speculation; simple (2) vs compound (3+) arbitrage | F11, F14 | Yes |
| N058–N059 | interbank (wholesale) vs merchant (any customer), merchant = interbank + margin | F10 | Yes |
| N069–N075 | cash/ready same day, tom next working day, spot second working day, forward beyond spot, counted from spot | F12, F13a (FEDAI 5.2) | Yes |
| N078 | default quote = spot | F13a | Yes |
| N082, N090–N092 | holidays skipped in the spot count | F13 | Yes |
| N085–N088, N163 | merchant forward delivery date on a holiday: known ≥ 3 working days before → preceding working day; sudden → next | F13 (FEDAI 1.4, 5.2) | Yes (L5 on "before the delivery date") |
| N097–N100 | see-saw; direction, not size | F15 | Yes |
| N103–N104 | balance of payments: current (trade, services, income, remittances) and capital (investment, loans); not the branch CA | F15b | Yes |
| N105–N109 | fundamental / technical / speculative, with examples | F16–F18 | Yes |
| N110–N112 | higher home inflation → weaker; PPP as the idea | F19, F21 | Yes |
| N126–N128 | fixed / floating / managed float (no target); devaluation / depreciation / appreciation | F21a, F22 | Yes |
| N130–N137 | par value (Bretton Woods); 1971 sterling; Sep 1975 basket; Jul 1991 two steps ≈ 18 %; Mar 1992 LERMS, 40 % at RBI's official rate, 60 % at market; Mar 1993 unified | F23–F28 | Yes |
| N142–N143 | RBI: orderly market, contain excessive volatility; sells / buys dollars from reserves; no target | F30, F31 | Yes |
| N153b | Saturday not a forex working day; a few individual deals only | F9 (FEDAI 1.3) | Yes (L3 on wording) |
| N153c–N153f | higher-interest currency at a forward discount; the other side at a premium; forward shows more ₹ per $; "higher rates lift today" and "forward discount" answer two questions | F20, F21 | Yes (L4 on the reason's first step) |
| N153g–N153h | Aug 1994 current account convertibility, IMF Article VIII; a few items banned / need approval / capped; capital limits stay | F29, F29a | Yes |
| N153i–N153k | FBIL since July 2018 (cue 10 Jul 2018); real deals, random 15-minute slice 11.30–12.30, published ≈ 1.30 p.m.; a benchmark, not imposed | F32, F33, F35 | Yes |

Only F34 (more trading-partner currencies from 5 Jan 2026) is not voiced. It was not voiced in c6 or c9 either, and it
is not in the question blueprint. No change needed.

### Date drills, recounted

| Line | Deal | Count | Script says | OK |
|---|---|---|---|---|
| N073–N074 | Mon, spot | Tue 1, Wed 2 | Wednesday | Yes |
| N075 | Mon, 1-month forward | spot Wed, then one month after Wed | as said | Yes |
| N079–N081 | Fri, spot | Sat, Sun skip; Mon 1, Tue 2 | Tuesday | Yes |
| N082 | Mon, spot, Wed holiday | Tue 1, Wed skip, Thu 2 | Thursday | Yes |
| N083–N084 | Thu, spot | Fri 1, Sat, Sun skip, Mon 2 | Monday | Yes |
| N087–N088 | merchant forward due on a holiday announced a month ago | known early → preceding working day | Before | Yes |
| N089–N090 | Tue, tom | Wed | Wednesday | Yes |
| N090–N092 | Wed, spot, Thu holiday | Thu skip, Fri 1, Sat, Sun skip, Mon 2 | Monday | Yes |
| N155–N156 | Fri, tom | Sat, Sun skip, Mon | Monday | Yes |

All correct. The new N090 drill keeps the "holiday plus weekend" case that c9's Thursday / Monday-holiday drill taught,
so no counting skill is lost.

## 2. Diff against c9 and c6: anything testable lost?

| Item | c6 | c9 | c10 | Lost? |
|---|---|---|---|---|
| Saturday not a working day, individual-deal exception | N048 | N048 | N048 ("Monday to Friday · Saturday never counts") + card N153b (exception) | No |
| Interest rate parity, premium / discount, reason, "two different questions" | N113–N116 | N113–N116 | N153c–N153f, mixed Q5 | No |
| Aug 1994, Article VIII, what current-account convertibility means, CAT limits | N138–N139 | N138–N139 | N153g–N153h | No |
| FBIL since 2018, random 15-minute slot 11.30–12.30, ≈ 1.30 p.m., benchmark not imposed | N144–N148 | N144–N146 | N153i–N153k | No |
| FBIL in the map recap | — | N165 (branch 5) | N165 (cards beside the map) | No |
| Forward-discount trap in the map recap | — | N164 | N165 (card list) | No |
| Holiday on day one, then a weekend (spot) | N090–N092 | N090–N092 | N090–N092 (new case, same skill) | No |
| Spot with a holiday in the mixed round | N155–N156 | N155–N156 | replaced by Friday tom | Practice moved, not lost (L2) |
| Notebook moment for pocket names (N032) | yes | spoken "say them again" | dropped | No (not testable; N029 names stay) |
| Interleaved recalls (N065, N095–N096, N125), FBIL question N147–N148 | yes | cut in c7 (accepted by the c7 pass) | cut | No |

The four moved blocks are the c9 text with small rewordings. The only content change inside them is N153d, the parity
reason (see L4). Against c6, every item flagged in `review_c6.md` M1–M3 remains fixed: pocket two is practised (mixed
Q1), the FBIL slot is spoken (N153j), and the parity reason has no "dear".

## 3. Spec compliance

- **Counts.** "four things" (N014) is matched by first / second / third / last at N015, N033, N064 and N094. N044 no
  longer says "second", so the count is not doubled. "Four exam cards" (N153a) matches Saturday, parity, 1994 and FBIL,
  and N165 lists the same four. "Five questions" (N154) matches Q1–Q5, and the score line "four or five" fits.
  "Five branches" (N160, N168) = the four things + the answer. "Two more" (N089) = two questions. Six players, five
  motives and six posts all count right.
- **Mixed-round answers vs teaching.** Q1 is pocket two (N024). Q2 Friday tom → Monday (N071, N079 and N153b). Q3 is
  LERMS 1992 (N136). Q4 is speculative (N109). Q5 is the discount, which still lifts today (N153d–N153f). All five are
  consistent.
- **Term before meaning.** Value date, spot, tom, forward rate, forward premium / discount, current account, reserves,
  par value, Bretton Woods, LERMS, IMF and FBIL are all defined where first used. FERA is the exception (M1).
- **Bridges.** Ch 5 → cards (N153a), card → card (N153c "goes back to the forward rate", N153g "just after our road
  ends", N153i "a question your customer might ask"), cards → mixed round (N154 "Last stretch"). There is no bare jump.
- **Exam-cards rule.** The segment is labelled, each card stands alone, and it comes after the story and before the
  close. This is the shape the spec asks for.
- **Template / sameness.** Both gates are clean.

## Findings

### Medium

- **M1 · N018: "FERA" is spoken with no full form.** The plain-words rule says every short form, the first time it is
  spoken, gets its full form. `plain_check.py` does not catch it, because FERA is in neither list of
  `plain_terms.json`. The pair matters for the exam: "Regulation → Management" and "FERA 1973 → FEMA 1999" is a common
  define / compare item, and 1973 appears only on the cue card.
  **Fix (N018):** "…It came into force in June two thousand, and it replaced the older law, FERA, the Foreign Exchange
  Regulation Act of nineteen seventy-three. Regulation became management." Optional: add `FERA` to the check list in
  `tools/voice/plain_terms.json` so the gate catches it in other lessons. That file is shared, so leave the change as a
  note for the Module A session.

### Low

- **L1 · N153a: "They sit beside our customer's story rather than inside it" is meta-talk.** N153i then ties card four
  back to the customer, which half-contradicts it. **Fix:** "Before the mixed round, four exam cards: four facts the
  exam asks, one at a time."
- **L2 · N155–N156: the mixed round no longer has a spot question.** Spot is the most-asked date item (Jun 2023,
  Jul 2024 recalls), and the mixed round is the only interleaved check. Chapter 3 drills spot five times, so nothing is
  lost. Still, a spot item would test the heavier skill than tom. **Optional fix (keeps the "no third Thursday"
  aim):** "Two. A deal on Friday, spot, and Monday is a holiday. Which day?" / N156: "Wednesday. Saturday, Sunday and
  the Monday holiday don't count. Tuesday is day one, Wednesday is day two." If the owner prefers the Friday tom, leave
  it. It is correct and it practises card one.
- **L3 · N153b: "no value date is ever counted on one" follows "a few deals … may still happen on a Saturday".** Heard
  aloud, it can sound like a contradiction, or like "nothing settles on a Saturday". **Fix:** "…but when you count
  working days for a value date, Saturday is never one of them."
- **L4 · N153d: the parity reason drops the change-in step** that c7 added for `review_c6.md` M3. "Hold rupees … and
  still change them back" assumes the listener started in dollars. **Fix:** "Here's the reason. Rupees earn more
  interest. So if the rupee's forward price were not lower, you could change dollars into rupees today, earn that extra
  interest, and fix today a price to change them back later at almost the same rate: a sure gain for nothing. The lower
  forward price takes that gain away."
- **L5 · N085: "three working days before the delivery date".** This is the natural reading of FEDAI 1.4, but fact
  sheet row 13 says only "known at least 3 working days before", with no reference point. **Fix (fact sheet, not
  script):** confirm the 10th-edition wording of Rule 1.4 at the freeze and write the reference point into row 13. If
  the rule counts from another day, change N085 and N163 to match.
- **L6 · N108: "how many buyers and sellers happen to be in the market that day".** The fact sheet's term is "the
  market's demand and supply position at the time". This is about the balance between buyers and sellers, not how many
  there are. **Fix:** "…and whether buyers or sellers happen to outnumber the other on that day, like a big oil
  company that suddenly needs dollars before noon."

## What not to change

The exam-cards segment, the new N090 drill, the c9 → c10 trims (N032, "Three questions. First.", the repeated "RBI
only calms wild swings" in N150; N143 and N152 still carry it), and the N165 card list all work. Keep them.
