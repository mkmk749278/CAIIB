# Content review: past-question pass, batch pastq1 (A00, A01, A02, A03, A04, A05, A06)

Reviewer: independent agent, fresh context, 2026-12-14. Scope: every added or changed spoken line in
`git diff 82b7edb 6e9d0f9 -- course/bfm/A research/bfm/facts`, checked against the cited fact sheets
(A1.1-A1.3_A00, A1.6-A1.7_A01, A3.1-A3.3_A02, A1.6-A1.7_A03, A1.3-A1.7_A04, A1.5-A1.7_A05, A1.5-A1.7_A06),
`research/bfm/recalls/bank_mapped.csv` (lesson or lesson2), `research/bfm/recalls/pattern_r1.md` for the
"how the examiner asks now" claims, and primary knowledge (FEDAI 5.2 / 5.5 / 2.3 / 6.3 / 6.4, RBI 10 Oct 2026
directions as recorded in the A06 sheet, SWIFT, ACU, Bundesbank, FBIL methodology).

## Verdict: ADOPT WITH FIXES

**2 High · 13 Medium · 14 Low.**

What was checked and is right:
- **Every number recomputed in Python**: all 60-odd sums, roundings and key sequences are correct. Examples:
  1 ÷ 84.40 = 0.011848 → 0.0118; 84.64 × 1.0015 × 1.002 = 84.93649 → 84.9365, ₹21,23,412.50; RTGS
  3,364,632 × 8 % × 3 ÷ 365 = ₹2,212.36; 84.44 × 1.001 × 1.0015 = 84.651227 → 84.6512 (one-step 84.6511);
  1.2212 × 82.5445 = 100.80334 → 100.8033; 83.26 ÷ 154.40 × 100 = 53.92487 → 53.9249, × 1.001 = 53.9788,
  ₹8,09,682; SAR 22.90 × 1.014375 ÷ 1.01625 = 22.85775 → 22.8577; 85.85 × 1.0625 ÷ 1.0225 − 85.85 = 3.358 → 3.36;
  (90.67 − 90) ÷ 90 × 4 × 100 = 2.978 → 2.98 (left-to-right on a basic calculator gives the same); 86.16 × 1.0015 =
  86.28924; 0.1108 × 1,50,000 = ₹16,620; 86.30 × 0.999 = 86.2137; 85.46 × 1.002 = 85.63092. All within 12 digits,
  only + − × ÷ %.
- **Calendar**: 13 Mar 2026 and 27 Mar 2026 are Fridays, 16 and 30 Mar 2026 Mondays; 4 May 2023 Thursday;
  1 Feb 2023 Wednesday. Tom / spot logic in A00 N082a, N082b, N088c, N159h, N159l correct.
- **Side of counter**: correct in every case and round question (A01 N076f/N076s, A02 N059c, A03 N053e–k / N053t /
  N053v, A04 N046p–u / R013 / R015, A05 N059e / N059i / N059l / N059t, A06 N058g–j / N058m / R005).
- **Facts confirmed**: ACU 1974, Tehran, nine members incl. Iran (the coaching "Iran is not a member" answer was
  correctly not followed); RTGSplus = Bundesbank hybrid euro RTGS (2001) → TARGET2 → T2 Mar 2023; SWIFT 1973,
  La Hulpe; MT/ISO coexistence end 22 Nov 2025, MT103 → pacs.008, MT202 → pacs.009 (A02 F27); FBIL ~1:30 pm,
  JPY per 100 to 2 decimals (A04 F5); FEDAI NTP 25 / 20 / 3-7-20 / 120 days (A05 F15); known/sudden holiday also for
  the last date of an option period (A05 F5); option period not beyond one month, so A05 N059o option A is true and
  C is the only false one (A05 F6); NDDC exception (A05 F7); auto-cancellation within 3 working days, no gain unless
  delay beyond control (A06 F11, F12); loss in uniform at-least-quarterly instalments is permitted, so A06 N058r has
  one answer (A06 F9); no rebooking after 10 Oct 2026, rollover on maturity allowed (A06 F6); USD 5 m (A06 F14);
  CEM/SA-CCR replacement cost + PFE (A06 F31).
- **Cycles named in "came up in" lines**: all present in the lesson's rows except A02 N032b (M3).
- No "(cue to write" left; no duplicate ids.

## High

**H1 · A06 N058g · give-away before the hold.** The question asks "which interbank spot rate applies, and what is
the cancellation rate", then answers the first half in the same line ("an exporter's forward sale is the bank's
purchase contract, so you settle at T-T selling from the ask") and gives the keys. The side of the counter is the
whole test (it is the Dec 2025 recall, rows 0/4).
Fix: end the line at the question; move the method into N058h.
- N058g → "Step two. To settle the maturing contract before the rollover, which rate applies, and what is the
  cancellation rate to four decimal places?" (cue: `1 S: Q2 "which rate? cancellation rate?" · H: 8 s`)
- N058h → "T-T selling. Her forward sale is the bank's purchase, so the bank undoes it by selling, from the ask:
  eighty-six point one six, times one point zero zero one five, equals eighty-six point two eight nine two four.
  Rounded, eighty-six point two eight nine two. Key that four-decimal figure in fresh." (cue: `1 S: "bank's purchase →
  undo by selling · 86.16 × 1.0015 = 86.28924 → 86.2892"`)

**H2 · A06 N058v · round question gives away its answer.** A "no options, four decimal places" round question on an
exporter's cancellation dictates "Press eighty-five point four six, times one point zero zero two, equals", which
states the side (ask, margin added) that the question tests.
Fix: N058v → "Question four, no options, four decimal places. An exporter cancels a forward sale on maturity when
interbank spot is eighty-five point four zero, eighty-five point four six, and the bank's T-T margin is zero point two
zero percent. What is the cancellation rate?" (cue: `1 S: Q4 "85.40 / 85.46 · margin 0.20% · exporter cancels → rate?" · H: 8 s`).
N058w → "Eighty-five point six three zero nine. The bank undoes its purchase by selling: the ask, eighty-five point four
six, times one point zero zero two, gives eighty-five point six three zero nine two." (cue as now plus keys
`85.46 × 1.002 = 85.63092`).

## Medium

**M1 · A03 N053b–c · wrong current fact as distractor.** "The R-B-I repo rate is six point five zero percent" is spoken as
a fact; the repo rate at the 31 Dec 2026 cut-off is 6.00 % (MPC 4 Dec 2026, CLAUDE.md / C02b). A learner may carry
6.50 % into a repo question.
Fix N053b: "…eighty-four point four four zero zero. The case also gives the R-B-I repo rate, six percent. For clean
T-T remittances…"; cue `repo 6.00%`; N053c: "Notice that repo rate? Pure distractor data. Ignore it completely."

**M2 · A03 N053b, N053j–k · two different T-T selling rates on one desk.** Remittances use T-T selling = ask + 25 paise
(84.6900, N053g) while the returned export bill flips to "the branch's percentage T-T selling margin of point one zero
percent" (84.5244, N053k). A01 teaches a returned / crystallised bill as "a plain conversion, T-T selling", so a
careful learner will use 84.6900 and be marked wrong. One bank has one T-T selling rate.
Fix: one margin set. Simplest: in N053b say "For every T-T rate the branch applies a flat margin of twenty-five
paise; for bills, a bill selling margin of point one five percent on T-T selling, and a bill buying margin of point
one five percent on the spot bid." Then N053i: 84.6900 × 1.0015 = 84.817035 → 84.8170, ₹8,48,170 (one-step trap
becomes a different number: recompute); N053j–k: "flip → T-T selling eighty-four point six nine zero zero, times eight
thousand, equals six lakh, seventy-seven thousand, five hundred twenty rupees" (84.69 × 8000 = 677,520). Update the
cues. (Alternative: keep % margins for everything and drop the flat 25 paise from this case; flat paise already
has its own drill in N010a–f.)

**M3 · A02 N032b · cycle not in the rows, and an invented pattern.** "SWIFT's full form and M-T seven hundred came up …
June 2023, December 2023, July 2024, and June 2026": the July 2024 row (18) asks where SWIFT originated, not the full
form or MT700. "…where the examiner slips in one false line claiming SWIFT settles the funds or that M-T seven
hundred handles amendments" has no recall support (row 10 says only "statement-based question on MT 700").
Fix N032b second sentence: "SWIFT's full form and M-T seven hundred came up in June 2023, December 2023 and June 2026,
once as a statement one, two, three question." Cue chip: "past exams: Jun 2023 · Dec 2023 · Jun 2026". (The July 2024
origin question is already served by N029a.) Also drop the first sentence's repeat of N031 ("M-T seven-oh-seven…")
or shorten it to "M-T seven hundred goes from the issuing bank to the advising bank with the full terms of the
credit; a change goes as M-T seven-oh-seven."

**M4 · A02 N029 / N029a · cue left with a working note; N029a has no cue of its own.** N029a's cue is the "messages,
NOT money" box moved from N029 with "(moved from the question line: check)". That box belongs to N029, where "SWIFT
carries messages" is spoken.
Fix: N029 cue → `1 C: card "SWIFT: members' cooperative, La Hulpe, Belgium, since 1973" [F26] · 2 B: box "messages, NOT money"`;
N029a cue → `1 C: trap card "SWIFT: Belgium ✓ · Basel, Switzerland = BIS ✗" [F42]`.

**M5 · A02 N055a–b · aside breaks a two-part explanation.** N055 ends "the days of waiting are charged as interest"
and N056 continues "So time in the Nostro costs money". The inserted exam aside sits between them, so N056's "So"
now follows an exam tip. N055a also repeats what N059a–c then teaches as a case.
Fix: delete N055a; move a shortened N055b to just before N059a: "That inward-remittance rule came up in June 2025.
The direction trap: the bank buys, so start from the lower buying quote and take the margin off." (Drop the long
"especially now that recent papers…" clause; N059a already says "today's exam style".)

**M6 · A02 N040c–d · inserted between the four foreign systems and their recall check.** N040d's trap card
("CHAPS net ✗ · CHIPS = Fed ✗") half-answers N040a's "which one is private, and net?" and mentions India's RTGS
before N040b "Now let's come home, to India's own systems". Its "In recent exams, … usually single-word swaps" has no
pattern-file support.
Fix: keep N040c where it is; move N040d to after the India summary table line (current cue "summary table system · who
runs it · gross/net"), reworded: "Payment-system traps are often one-word swaps inside a statement: calling CHAPS a net
system, tying CHIPS to the Federal Reserve, or slipping day-end net settlement into an R-T-G-S statement."

**M7 · A04 N021d · unsupported, partly contradicted trend claim.** "Earlier exams gave neat two-decimal quotes with
well-spaced options; recent shifts give four-decimal quotes … or no options." The rows show the reverse order too:
Dec 2024 had the four-decimal pound-rupee bid with no options (rows 5, 6, 23), Dec 2025 used neat 1.2800 / 83.00
(row 2), Jun 2026 used 90 and 1.25 (rows 1, 17).
Fix: "Notice how the examiner asks it. In December 2024 the pound-rupee bid came with four-decimal quotes and no
options at all: you typed the rate. Other papers use round figures with close options. Either way, the side decides
the mark." Cue: `"Dec 2024: 4 decimals · no options · typed"`.

**M8 · A06 N018a · invented examiner detail.** "…call it an exporter's forward sale to bait you into picking the buying
rate, and even print a one-month forward premium as a distractor when the cancellation is on maturity." In the Dec 2025
case (rows 0–7) the one-month premium was used for the rebooking question (85.57), not as a distractor; "bait" is not
recorded anywhere.
Fix: "Notice how the examiner asks this now. In June 2023 it was a one-liner: which rate cancels a forward? In December
2025 it was a five-question case: the spot rate, the cancellation rate with margin, the loss per dollar, the total,
and a rebooking rate. And with fifteen to twenty typed-answer questions in recent papers, you must compute the
four-decimal rate cleanly without leaning on choices." Cue to match.

**M9 · A05 N031h · claim contradicted by the rows; line far too long.** "Earlier papers stuck mostly to dollar-rupee
premiums, but recent shifts also use a non-dollar pair like Saudi Riyal": the riyal parity sum is in Feb 2022 (row 24,
"repeated in 2022 and 2020") as well as Jun 2025 (row 7). The line also carries two full sums (riyal, then a twelve-
month rupee premium) in ~190 words, inserted between the trap card N031 and the annual-% formula N031a.
Fix: split into three lines placed after N031b (or the end of the annual-% part):
- "Parity sums came up in February 2022 and again in June 2025, and both times one used a non-dollar pair, the Saudi
  riyal, where the foreign currency pays more interest."
- the riyal sum as now (22.8577 → 22.86, "a forward discount, because the riyal carries the higher rate");
- the twelve-month rupee-premium sum as now (3.36), as its own line.

**M10 · A05 N029d · a second worked sum dropped into the middle of the first.** N029a–b set up the three-month rates
(1.01625 / 1.01125), N029c gives the formula, N030 presses them. N029d inserts a different six-month example
(85.85, 87.55) between setup and keys.
Fix: move N029d after N030a (the 86.0232 answer), opening "Now the same habit for six months:".

**M11 · A05 N040a · restates the answer right before the hold.** N040a says "Selling at a premium, use the last date"
immediately before N041 asks "Premium, so which date? Pause." for a bank sale.
Fix: move N040a after N042 (the importer's answer) and open it with "Now all four cases, so no option-period question
can trip you." Optionally trim "in every merchant contract except non-deliverable derivative contracts" to "in every
merchant forward contract" (the NDDC detail is FEDAI 5.5 but not needed here).

**M12 · A00 N033d · contradicts the lesson's own definition.** N033a defines a direct quote as home currency per unit of
foreign. N033d then calls "US dollars for one pound" an indirect quote without saying from whose side; from the US
side that is direct by N033a's rule.
Fix N033d: "One more exam favourite. Four currencies are quoted the other way round against the US dollar: the
British pound, the euro, the Australian dollar and the New Zealand dollar. The market quotes US dollars for one pound,
one euro, one Australian or one New Zealand dollar. Seen from Britain or Europe, that is foreign money for one unit of
home money, so the exam calls these indirect quotes." Cue: add "from the UK / euro side: indirect".

**M13 · Coverage gaps (A00, A03, A04).**
(a) **A00, "ready" rate** (rows 9 [Jun 2025] and 35): the word "ready" never appears in A00. FEDAI 5.2 (A05 F1): ready
= cash = same day (the coaching answer "spot" in row 35 is wrong). Fix N075a: "Cash, also called ready, same day, or
T plus zero."
(b) Rows mapped to these lessons that the lessons do not and should not teach; remap so they are not lost:
A00 rows 6, 21, 26, 34 (foreign currency notes per trip USD 3,000, keep USD 2,000, surrender in 180 days) → A16b;
A00 row 28 (P/L on selling USD futures/forward) → C08; A03 rows 16, 18, 23 (Hajj, returning resident, Iraq USD 5,000)
→ A16b; A03 row 17 (sold USD forward/put at 77, spot 79) → C08/C09; A03 row 19 (364-day vs 182-day T-Bill basis risk)
→ D05; A03 row 24 (interest arbitrage 1.37 %) → C01 (only C01 / C01b teach interest arbitrage); A03 rows 4–6
(forward cancellation 85.40 / ₹20,000) → A06 (covered there); A04 row 12 (GBP/INR option strike 95.75, typed) → C09.
Check that each target lesson answers its row at its pastq pass.

## Low

- **L1 · A00 N089 cue**: spoken cycles add July 2024; the stamp still reads "Jun 2023 · Dec 2024 · Jun 2026". Add
  "Jul 2024".
- **L2 · A00 mention count**: five "came up" lines (N005, N033a, N048, N063, N089) against the 2–4 target. Drop the
  N048 clause or the N033a clause (keep the cards).
- **L3 · A00 N053a, N055a placement**: N053a sits between the hedging / speculation definitions and the question that
  tests them; N055a interrupts the five motives before "The last motive is arbitrage". Move both after N057a (or into
  the "Exam cards" segment), N053a first.
- **L4 · A00 N112g–h placement**: they sit between N112d (rupee at a discount) and N112e ("So does a higher rupee
  interest rate make the rupee stronger"), which follows N112d. Move both after N112f.
- **L5 · A00 N033b**: "you get zero point zero one one seven six" — a 12-digit display shows 0.0117647058. Say "you get
  zero point zero one one seven six four seven, which rounds to zero point zero one one eight".
- **L6 · A00 N088a, N088c, N159k**: "TOM" in capitals; the rest of the lesson writes "Tom". Use "Tom" so the voice does
  not spell it.
- **L7 · A00 N159 cue**: spoken "Four or five, you're doing well" but the cue says "4–5: ready". Match it.
- **L8 · Round questions that repeat an earlier line nearly word for word** (retrieval at a distance is fine, but vary
  the wording or a distractor): A00 N159a/N112g, N159c/N112h, N159e/N033d; A02 N071e uses the same Iran / Afghanistan
  pair that N062g just named (swap Afghanistan for another non-member, e.g. "Thailand", and say so in N071f); A04
  R004–R005 repeat N037a–b's four statements.
- **L9 · A00 N058a**: id sits after N062 although numbered 58a; renumber to N062a for the next editor (ids are free text).
- **L10 · A01 N042b**: "again and again" with one cycle named; say "Sums like this one … came up in June 2026: about
  eight forex sums in one paper."
- **L11 · A02 N071 cue**: the line now ends at "The Board, after." but its cue still opens the map ("map branch …
  node 1 empty · H: 5 s"). Cut cue item 2 and the hold to 2 s; N071k already brings the map back.
- **L12 · A03 N029a**: "overrides the card rate in every case" overclaims; say "that booked rate applies, not the card"
  (A01 N061 wording).
- **L13 · A04 N030c placement**: between N030a ("check: bid below ask") and N030b ("Same side works on the right too").
  Move after N030b.
- **L14 · A06 N047b**: "The same five-million-dollar limit applies to exchange-traded…" reads as one shared limit; the
  rule is a separate USD 5 m across all exchanges (A06 F14, C08). Say "A separate limit of five million dollars applies
  to exchange-traded currency derivatives, across all exchanges." Also A06 N058t gives the keys in a "no options"
  question; trivial, but drop the "Press …" clause for consistency with H2.

Other notes (no change needed): pattern claims in A00 N033c, A03 N052, A02 N055b ("15–20 option-less", "four decimals")
are backed by `pattern_r1.md` (Dec 2026 Shifts 1–2; Jun 2026 forex to 4 decimals). A02 N059f compensation to the
beneficiary at repo + 2 % matches A02 F32 and the RBI TAT rule. Spoken em dashes are stripped by `say_it_right.py`.

## Coverage per lesson (rows where lesson or lesson2 = the lesson)

| Lesson | Rows | Covered | Partly | Not covered here (fix or remap) |
|---|---|---|---|---|
| A00 | 64 | 53 (incl. vague "forex question" rows 5, 8, 18, 19, 22, 25, 52, 58, 59) | 3: row 3 (areas forex relates to: implied, not listed), rows 9 / 35 ready rate (M13a) | 6 + remap: rows 6, 21, 26, 34 → A16b; row 28 → C08; row 20 cross-rate sum → A04 (A00 N033e previews only) |
| A01 | 2 | 2 (row 1 spread case N025a; row 0 ask + margin sums N042b / N076c–l) | 0 | 0 |
| A02 | 24 | 23 | 1: row 5 (SWIFT full form covered; RAROC, PCR, PCA, RADIX, market risk belong to B/D) | 0 |
| A03 | 36 | 23 | 3: rows 20, 21, 22 forward TT / bill rates with margin (A03 N018b bridge only; sums in A05 N042–N043, N059) | 10 remap: rows 4–6 → A06; 16, 18, 23 → A16b; 17 → C08/C09; 19 → D05; 24 → C01 |
| A04 | 36 | 34 | 0 | row 12 → C09; row 8 is garbage ("05 / 800") |
| A05 | 25 | 22 | 0 | rows 0, 3, 4 (cancellation / rebooking) are A06 material, covered there (A06 N045a trap, N058) |
| A06 | 15 | 15 | 0 | 0 |
