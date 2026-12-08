# C07 c6 · independent content review (review_c6)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT (facts, sums, diff against c5, coverage, earlier findings, spec, story). The listener (flow) half is separate (`listener_C07_c6.md` and the owner's Gemini run).
Read: `script_class.md` (c6), `script_class_c5.md`, `review_c5.md`, `listener_C07_c5.md`, `listener_gemini_c5.md`, `../C07b/script_class.md` (c2, where the capital chapter went), `research/bfm/facts/C5.1-C5.3_C07.md`, `plans_C.md` §C07 / §C07b, `syllabus_official.md` C5.1–C5.3, `depth/C.md` §C5.1–C5.3, `depth/iibf_book.md` + `book_check_A1.md` G1, `course/spec/lesson_spec.md`, `research/pedagogy/teaching_method.md` §7, C06 close, C08 warm-up, `greetings.md`.
Note: the working-tree copy changed during the review (blank lines added between split lines, `voice_lint.py` gained an id check); no spoken text changed.

## Verdict: **ADOPT WITH FIXES** (0 High · 1 Medium · 13 Low)

The split cures what review_c5 and both listeners objected to: every topic now has a bridge and a reason, the capital chapter is gone to C07b after the trading book is taught, "fence" and "on your screen" are gone, specific risk is no longer contradicted by the sort case, the deal-size limit is in, and every fact checks against the fact sheet. Nothing testable from c5 was lost (it is here or in C07b c2). The one Medium is the spoken rule-date line, which left with the capital chapter.

## Tool checks
- `plain_check.py`: 0 to fix. `template_lines.py`: nothing. `sameness.py --lesson C07`: 0 phrases. No spoken sentence over 25 words.
- Counts match: "three things" (N019 → One/Two/Three N020–N023), "Three things" (N025/N028/N029), "two sides" (N030–N031), "three desk words" (position, long, short), "three kinds" of control (N041–N042), "two limits" (N083), "three kinds" of exposure (N087–N089), "two moments" (N103/N107), "two kinds of reason" (N120–N121), "two ways" (N144–N145), "three things" in the audit.
- `voice_lint.py --fresh` FAILS today ("stale: rebuild"), and the committed `narration_C07_c6.txt` carries "N008a ·" style ids glued into the speech (the c6 listener noticed). The author is fixing this (uncommitted lint change); see L13.
- "fence": 1 hit, in the header only. "screen": only N085 ("dealers are at their screens"), which is fine.

## Sums (each redone two ways, basic 8-function calculator)
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N013–N016 | ₹10 cr, MD 4.5, +10 bps | 1000 × 4.5 × 10 = 45,000; × 10 = 4,50,000 | 10,00,00,000 × 4.5 % = 45,00,000 per 100 bp ÷ 100 = 45,000; × 10 = 4,50,000 | ✓ (answers C06 N088) |
| N063–N066 | ₹100 cr, MD 5, SL ₹2 cr | 1000 × 5 × 100 = 5,00,000; 2,00,00,000 ÷ 5,00,000 = 40 | ₹100 cr × 5 % = ₹5 cr per 100 bp → ₹5 lakh per bp; 5 lakh × 40 = 2 cr | ✓ 40 bps |
| N067 | the "4" slip | bp taken as 0.1 %: 100 cr × 5 × 0.001 = 50 lakh; 2 cr ÷ 50 lakh = 4 | 40 ÷ 10 = 4 | ✓ the error line explains the real cause |
| N068–N069 | BPV 4 lakh, SL 1 cr | 1,00,00,000 ÷ 4,00,000 = 25 | 4 lakh × 25 = 1 cr | ✓ |
| N095 card | ₹6,000 cr × 5 % | 6000 × 5 % = 300 | 6000 ÷ 20 = 300 | ✓ (homework stays at ₹4,000 cr: review_c5 M5 fixed) |
| N104–N106 | USD 1 m, 85 → 86 | 10,00,000 × 1 = 10,00,000 | 8,60,00,000 − 8,50,00,000 = 10,00,000 | ✓ ₹10 lakh |
| N107–N108 | USD 1 m × 85 | 8,50,00,000 | 85 × 10 lakh = 850 lakh | ✓ ₹8.5 cr |
| N140–N142 | √10 × ₹1 cr | 10 √ = 3.16227766 | 3.1623 × 3.1623 = 10.0001 | ✓ ≈ ₹3.16 cr |
| N155 → C07b N005 | ₹4,000 cr × 5 % | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ✓ answered in C07b |

## Findings

### Medium

**M1 · No spoken rule-date line (whole lesson).** lesson_spec "Heard, not read": "One rule date per lesson, said once, plainly: 'Your exam follows the rules in force on 31 December 2026.'" c5 said it at N144; it left with the capital chapter and nothing replaced it. The opening card carries the date, but the card does not reach the ear, and this lesson rests on figures (25 %, 6 ×, 5 %, Board-not-RBI from the 1 Oct 2026 substitution, F5) that a learner must know are current.
Fix (after N006, before the toolbox):
> N006a · "One word on dates: your exam follows the rules in force on thirty-one December twenty twenty-six, and every limit today is as on that date."
(C07b keeps its own line at N073; both lessons need one each.)

### Low

**L1 · N022a · "Then a small price fall can wipe out more than all of that money."** With ten times leverage, a 10 % fall wipes out all the own money; only a bigger fall loses more than all of it, and 10 % is not "small" for a bond. The cue (N022 card: "a 10 % fall wipes out the whole own-money block") is right; the line overstates. Source F1 ("losses can exceed the initial outlay").
Fix: "Then a ten per cent fall wipes out all of it, and a bigger fall loses more than the desk ever had."

**L2 · N050, N062, N135 · three exam-signal lines.** lesson_spec: "At most one 'this comes in the exam' line per lesson." N062 ("the sum this lesson is most often examined on") is backed by the plan's evidence (stop-loss Dec 2025 ×3); keep it. N043, N086, N119, N122 give exam words (allowed).
Fix: N050 → "The same logic explains a rule about confirmations. Can a dealer confirm his own deal with the other bank?"; N135 → "So V-a-R is not the worst possible loss, however often an option says so." or simply "So V-a-R is not the worst possible loss."

**L3 · Chapters 2–5 open without a recall question; chapter 1 has no learner check.** lesson_spec Standard style ("Each chapter (after the first) opens with one recall question from an earlier chapter") and teaching_method checklist items 5 and 11. The bridges are good, but none asks the learner anything; chapter 1's only question (N024) is answered at once. Chapters 2–5 do have checks (N038, N050, N057, N068, N084, N098, N124–N129, N136).
Fix (examples, one line each, folded into the bridge): N033 "Quick one first: Meera's loss today, which of the three risks is it?" (market risk); N053 "Before the limits: who in the treasury confirms a deal with the other bank?" (Back Office); N100 "First, from the limits: which is larger, daylight or overnight?"; N130 "Before the warning: on settlement day, what can South Bank lose?" (the full principal).

**L4 · N146a vs N156–N157, and C07b N045 · two different "next class" promises.** N146a: "What absorbs those? The bank's own capital, and that is next class." Then N156–N157 promise the bank's books / buckets. C07b opens with the buckets and only reaches capital in its chapter 3, where N045 says "Last class ended with a question… What absorbs them?", which is not how C07 ended (it ended on the books question).
Fix: N146a "Even so, some losses get through. What absorbs those? The bank's own capital, and we reach it next class, once we know which bonds it covers." And C07b N045: "Near the end of last class, I asked a question…".

**L5 · N101–N103 · "settled", "settlement day" never given a plain meaning; N121 "rating" likewise.** lesson_spec "No word before its meaning". Settlement is the core of confusion point (5).
Fix: N101 add "Settled means the day both banks actually hand over the money." N121 "…like that company's credit rating, the grade an agency gives for how safely it repays, being cut."

**L6 · N073 · "Markets in London and New York trade while India sleeps."** London trades through the Indian afternoon and evening; only New York runs through the Indian night.
Fix: "London trades into our evening, and New York while India sleeps."

**L7 · N139 · "Where it lets banks use their own V-a-R, it asks for ninety-nine per cent over ten days."** True of the Basel internal-models rule that the books and F20 cite (MAR30 as in force 15 Dec 2019); Basel's revised internal-models approach (FRTB) measures expected shortfall at 97.5 % instead. The exam's answer is 99 % / 10 days, so keep the line; add a note to F20 ("Basel 2.5 VaR standard; FRTB IMA uses ES 97.5 %; IIBF tests 99 % / 10 days") so a later reviewer does not "correct" it.
Fix (optional wording): "Basel's rule for banks that use their own V-a-R models asks for ninety-nine per cent over ten days."

**L8 · N094 / N095 · broker reason and period.** N094's reason ("his word would carry too much weight") is not in the fact sheet (teaching_method checklist 14); concentration / dependence is a fair reading, keep it short. N095 "in a year": F11 says a financial year (INV25 para 92).
Fix: N094 "If one broker got most of the bank's business, the desk would come to depend on him." N095 "…brokered deals in a financial year, April to March."

**L9 · N087a · transaction exposure example.** "South Bank must pay a customer's dollars next month" is hard to picture (whose dollars, why does South Bank lose?).
Fix: "South Bank has agreed to pay a customer one million dollars next month, and has not bought them yet; the rate can move before then."

**L10 · Close map (N152–N154).** The chapters build ten nodes (why watch, three risks, three words, three controls, three offices, stop-loss, forex limits, outsiders, other side fails, VaR); the close lights nine and misses "three controls". Add it to N153's cue.

**L11 · Rule-version card · "RBI MD – Risk Management & Inter-Bank Dealings (updated 1 Oct 2026)".** C01b, C08 and C09b cite the same MD "updated 3 Dec 2026" (A.P. (DIR) 30 amended Sec III para 8, `regulatory_updates.md` row 92). Align the card to "updated 3 Dec 2026" (Annex I itself is unchanged).

**L12 · Companion files stale.** `numericals.md`, `practice.md`, `map_nodes.md` are still c2 (2026-12-06): old line ids, and they still hold the vertical / horizontal disallowance and HTM 5 % sums that now belong to C07b, and the old ₹4,000 cr broker card. lesson_spec gate: every sum in the lesson in `numericals.md`. Refresh to c6 (sums: N013–N016, N063–N069, N095 card, N104–N108, N140–N142, homework N155) and move the capital and HTM sums to C07b.

**L13 · Voice files.** `voice_lint.py --fresh` fails (stale), and the committed narration file has line ids glued into speech. Rebuild (`voice_blocks.py`), re-run lint to 0, regenerate `narration_C07_c6.txt` before any further listener run. Also check how the voice reads "NOOPL" written plain (it may be read as a word; c5 spelled N-O-O-P-L): consider `keep_spelled`.

**Optional coverage (book 23.1, depth C.md §C5.1):** "open-position limits, currency-wise and aggregate" is still not on any card (review_c5 coverage note). One card phrase at N083 would close it: "Daylight / overnight · per currency and in total".

## Earlier findings: status
| Finding | Status in c6 / C07b c2 |
|---|---|
| review_c5 H1 (forex and gold capital "coming") | Fixed: line deleted; C07b N048 card states the bank-wide scope as today's rule; F26 corrected |
| M1 (Basel VaR vs India's method) | Fixed in C07b N051–N052 |
| M2 (specific risk vs "credit risk, specific") | Fixed: N119–N127 (cause = credit, loss = price = specific risk) |
| M3 (deal-size limit) | Fixed: N054 |
| M4 (trading book never taught) | Fixed: taught in C07b N046–N047 before the charge |
| M5 (homework answer on a card) | Fixed: card now ₹6,000 cr → ₹300 cr |
| L1 three reasons vs no cap | Fixed (N019) |
| L2 commodity | Fixed (N025 "even gold") |
| L3 funding liquidity example | Fixed (N031) |
| L4 Back Office / audit cards | Fixed (N046, N052 cards) |
| L5 Tier I + II, PV01 / VaR alternative | Fixed (N076, N080 cards) |
| L6 Maturity Method meaning | Fixed in C07b N052a |
| L7 exposure ceilings scope | Fixed (N043 card) |
| L8 netting / DvP | Fixed (N115 card) |
| L9 "the charge?" | Fixed in C07b N069 |
| L10 second exam claim | Moved, but new ones appeared: L2 |
| L11 chain wording | Fixed (N002, N006) |
| L12 header ids / map | Header ids correct; map: L10 |
| Listener c5: jumps (forex dealer, exposures, outsiders, Herstatt, bonds, VaR, capital, dates) | Fixed: a bridge at each (N071, N086, N090, N100, N116, N119, N130); capital and dates moved to C07b |
| Listener: leverage without reason | Fixed (N022), but see L1 |
| Listener: "if you got four" | Fixed (N067–N067a gives the cause) |
| Listener: why 25 % of capital | Fixed (N076–N077) |
| Listener: broker value vs number, why PDs exempt | Fixed (N095 "value"; N097 reason) |
| Listener: ALCO, why reporting there helps | Fixed (N049–N049a) |
| Listener: why √10 | Fixed (N141) |
| Listener: "on your screen", "fence", clipped quiz cues | Fixed |
| Listener: why price falls when yield rises | Fixed (N008–N009) |

## Diff c5 → c6 (+ C07b c2): anything testable lost?
Nothing. Carried in C07: three reasons, loan vs trading loss, market / credit / liquidity (both kinds), position / long / short / open, three controls with exam names, three offices, Mid-Office → ALCO, no self-confirmation, two weeks' leave, tapes, concurrent and system audit (card), stop-loss who and sum and error line, NOOPL 25 %, AGL 6 ×, Board fixes / RBI informed, daylight > overnight, three exposure kinds, counterparty limits, market vs credit control mapping, broker 5 % / reasons / Board / PDs, pre-settlement vs settlement with ₹10 lakh / ₹8.5 cr, Herstatt, CLS, credit spread, general vs specific with exam words, sort case, VaR meaning / not worst / not a stop-loss replacement / 95–99 % / Basel 99 % 10-day / √10 / back-testing / stress testing, audit case. Moved to C07b and present there: capital charge, specific + general charges, Basel own-model vs India, Standardised Duration Method, Maturity Method, 15 bands, 3 zones, 1.00–0.60 %, four components, 5 % vertical with sum, horizontal 40/30/30/40/100 with sum, rule date, 2027 Directions. Card-only "50 bps mark-up" stays fact-sheet only (acceptable, as review_c5 said). Added: deal-size limit; capital as cushion (reason for NOOPL); reasons for Board-not-RBI.

## Coverage and question kinds (C5.1–C5.3)
C5.1: purpose (N017–N023), who sets limits (N057–N061, N082), compare daylight vs overnight (N083–N085), case of breaches (N147–N150), control types, offices, broker and counterparty ceilings: all present. C5.2: define market / credit / liquidity, compare pre-settlement vs settlement, credit spread, general vs specific, "which risk is this loss" (N124–N129): all present. C5.3: VaR meaning, confidence, horizon, √t, limits of VaR, back / stress testing (duration in C06; methods in B09): present. Depth checklist C.md "Add to our plan" items 1–4 (C5.1) and 1–3 (C5.2) all covered. Book check G1 (exposure kinds in full): covered N086–N089.

## Story and chain
- South Bank, Chennai; Meera the G-sec dealer (Front Office), Farhan in Mid-Office: consistent with C04b–C06 and C08 (N003, N010–N011).
- C06 → C07: C06 N088 homework answered N015–N016; C06 N089 "a dealer two crore down… who stops him, and at what number?" carried as N002–N005 (now named Meera) and answered at N070.
- C07 → C07b: homework ₹200 cr answered in C07b N005 with the PD exception; preview N156 ("which books, and why") matches C07b chapter 1; goodbye matches C07b's greeting. Capital hand-off: L4.
- Greeting and goodbye unique in `greetings.md` (row C07).

## Examiner (8 questions; can C07 answer them?)
1. Who approves stop-loss limits, and who monitors them? → Yes (N060–N061).
2. NOOPL and AGL caps, and is prior RBI approval needed? → Yes (N077, N080, N082).
3. Book ₹50 cr, MD 4, stop-loss ₹1 cr: bps to trigger? (BPV ₹2 lakh → 50) → Yes (N063–N069).
4. Which limit caps the value of one deal? → Yes (N054).
5. USD 2 m at 84 for one month; counterparty fails before settlement, replacement at 84.50: loss and risk name? (₹10 lakh, pre-settlement) → Yes (N103–N106).
6. One-day 99 % VaR ₹2 cr; ten-day? (≈ ₹6.32 cr) → Yes (N140–N142).
7. A rating downgrade lowers one bond's price: general or specific risk? → Yes (N121–N127).
8. An individual broker may handle at most what share of brokered deals, and who is exempt? → Yes (N095–N097).
