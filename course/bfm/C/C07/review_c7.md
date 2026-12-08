# C07 c11.1 · independent content review (review_c7)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT (facts, sums, diff against c9, spec, companion files, restructure side-effects). The listener half is separate.
Read: `script_class.md` (c11.1), `script_class_c9.md`, `review_c6.md`, `research/bfm/facts/C5.1-C5.3_C07.md` (F1–F39), `course/spec/lesson_spec.md` ("Heard, not read" incl. "Exam-cards segment"), `plans_C.md` §C07, `numericals.md`, `practice.md`, C07b c8 warm-up (homework hand-off).

## Verdict: **ADOPT WITH FIXES** (0 High · 7 Medium · 12 Low)

The story plus exam-cards shape is sound and every number checks. No High: nothing spoken is a wrong rule. The Mediums are one inaccurate contrast (N133), one count clash (N109), a market-hours claim, a desk word used before its meaning, one lost "which risk is this loss" check, one doubtful reason for the 6× gap limit, and companion files that no longer match (the 25 bps sum is NOT in `practice.md`, although the header says it moved there).

## Tool checks
- `plain_check.py`: 0 to fix. `template_lines.py`: nothing. `sameness.py --lesson C07`: 0 phrases. `voice_lint.py --fresh`: 0 failing.
- Longest spoken line 25 words (N004, N011, N030, N041, N046, N089, N098, N102, N103, N155, N158, N164, N178): none over 25.
- Counts: "three things" N018 → One / Two / Three ✓; "two things" N024–N025 ✓; three offices ✓; "two committees" N045 ✓; "two different moments" N113 ✓; "two ways" N143 ✓; "three names" N159 ✓; "three kinds" N166–N170 ✓; "two risks" N174 ✓; audit "three things" ✓; recall "three things" ✓; card one "two more rules" ✓. **Clash: N109 "second danger"** (M2).
- One rule-date line (N150), opening the cards, as the spec allows ✓.

## Sums (each redone two ways, basic 8-function calculator)
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N052–N056 | ₹100 cr, MD 5 → BPV | 100 cr × 5 % = ₹5 cr per 1 % ÷ 100 = ₹5,00,000 | 1000 × 5 × 100 = 5,00,000 (screen shortcut) | ✓ |
| N058–N061 | C06 homework ₹10 cr, MD 4.5, +10 bp | 10 cr × 4.5 % = 45,00,000 ÷ 100 = 45,000; × 10 = 4,50,000 | 1000 × 4.5 × 10 = 45,000 | ✓ BPV ₹45,000, loss ₹4,50,000 |
| N062–N063 | ₹2 cr ÷ ₹5 lakh | 20000000 ÷ 500000 = 40 | 2 % of book ÷ MD 5 = 0.40 % = 40 bp | ✓ 40 bps |
| N066–N068 | the "4" slip | 0.1 % per bp → BPV 50 lakh; 2 cr ÷ 50 lakh = 4 | 40 ÷ 10 = 4 | ✓ |
| N101–N102 | capital ₹1,000 cr | 1000 × 25 % = 250 | 1000 × 6 = 6,000 | ✓ ₹250 cr / ₹6,000 cr |
| N116–N117 | USD 1 m, 85 → 86 | 1000000 × 1 = 10,00,000 | 8,60,00,000 − 8,50,00,000 | ✓ ₹10 lakh |
| N120–N122 | USD 1 m × 85 | 8,50,00,000 | 85 × 10 lakh = 850 lakh | ✓ ₹8.5 cr |
| N156 card | ₹6,000 cr × 5 % | 300 | 6000 ÷ 20 = 300 | ✓ |
| N186–N190 | √10 × ₹1 cr | 10 √ = 3.16227766 | 3.1623² = 10.0001 | ✓ ≈ ₹3.16 cr |
| N200–N201 | homework ₹4,000 cr × 5 % | 200 | 4000 ÷ 20 = 200 | ✓ answered in C07b N003–N004 |
| practice Q5 | ₹60 cr, MD 4, ₹96 lakh | BPV 2,40,000; 9600000 ÷ 240000 = 40 | 1.6 % ÷ 4 = 0.40 % | ✓ |
| numericals 1c | BPV ₹4 lakh, SL ₹1 cr | 10000000 ÷ 400000 = 25 | 4 lakh × 25 = 1 cr | ✓ (but not in practice: M6) |

Story numbers agree: 40 bps × ₹5 lakh = ₹2 cr = the noon loss (N004, N063–N065).

## Findings

### Medium

**M1 · N133 · "The stop-loss, the overnight limit, the counterparty limit: each one acts after something has happened."** Only the stop-loss acts after a loss (F6). The overnight limit and counterparty limit are caps fixed in advance on how big a position or exposure may get (F8, F12); Imran cut his dollars *before* leaving (N107). The line misstates two controls to set up VaR's contrast. c9 N161 was accurate ("The stop-loss only acts once Meera has already lost two crore").
Fix: N133 → "Look back at Farhan's afternoon. The stop-loss acted only after Meera had lost two crore." N133a (new paragraph) → "The other limits cap how big a position can get, but none says what the desk could lose tomorrow."

**M2 · N109 · "This is the second danger of the day."** Liquidity risk was already introduced as "a danger of its own" (N073), and the board cue shows credit as the *third* dot joining "market · liquidity". Counts-match rule; a listener who counted hears a contradiction.
Fix: "This is the third danger of the day. Not prices moving, not a missing buyer, but the other side failing to pay. That is called credit risk." (split if over 25 words: "This is the third danger of the day." / "Not prices moving, but the other side failing to pay. That is called credit risk.")

**M3 · N078, N088, chapter 4 title · "At half past three… the Indian market is about to close".** RBI restored onshore FCY/INR and G-sec market hours to 9:00 AM – 5:00 PM from 12 Dec 2022 (RBI press release, Dec 2022; RBI's 2025 Working Group on trading and settlement timings reviewed them, no change to a 3:30 close found). 3:30 PM was the 2020–22 COVID-era close. A bank officer will notice; and N108 "By five o'clock, Imran is within his limit" then has him still trading at the real close. Not in the fact sheet.
Fix: move the scene to "half past four" (title "4 · Half past four", clock 4:30 PM) and N088 → "Because the Indian market will soon close for the day, but London trades into our evening and New York through our night." (also fixes review_c6 L6's London point). N108: "By the close, Imran is within his limit. Then, at five, a message reaches Farhan…" Add the market-hours source to the fact sheet or keep the time unstated ("Late in the afternoon").

**M4 · N039, N046, N086 · "position" spoken before its meaning.** lesson_spec "No word before its meaning" names *position* explicitly. c9 N043 said "A position is simply whatever the desk is holding right now"; c11.1 has that only as an on-screen card (N080 cue), while the ear hears "the position must be cut" at N039.
Fix: N039 → "When the loss reaches it, her position, meaning the bonds she holds, must be cut, like a fuse that blows when the current is too high." (24 words)

**M5 · Lost check: "which risk is this loss?" (c9 N155–N160).** plans_C §C07 lists the sorting card as a C5.2 apply-to-case item and the trap "an FX loss is market risk, not credit risk". c11.1 names the risks but never asks the learner to sort one; the c10 diff list does not record the drop; practice.md has no such item (Q4 is settlement only).
Fix: after N180 (card six), a 5 s check: N180a "Quick sort. Imran's open dollars lose money when the rupee moves. Market risk or credit risk?" · H: 5 s · N180b "Market risk. A price moved; nobody failed to pay." And add a practice item: "Which risk: (i) FX open position loses on a rate move; (ii) one issuer downgraded, its bond falls; (iii) counterparty fails on settlement day after we paid" → market (general) / specific / settlement (Herstatt) [F13, F15, F17].

**M6 · Companion files out of step.** (a) Header (and the task brief) say the try-one sum "BPV ₹4 lakh, stop-loss ₹1 cr → 25 bps" moved to `practice.md` only; **it is not in `practice.md`** (Q1–Q6; Q5 is the 40 bps ₹60 cr sum). It sits only in `numericals.md` Sum 1c, cited to c9's N083–N084. (b) `numericals.md` cites c9 line ids throughout (N018–N021, N076–N082, N122, N128–N136, N176, N190–N191); c11.1 ids are N057–N061 (homework), N052–N069 (stop-loss), N156 (card), N111–N123 (settlement), N186–N190 (√10), N200–N201 (homework); it also lacks the new ₹1,000 cr capital example (N101–N102: 25 % → ₹250 cr; 6× → ₹6,000 cr). (c) `practice.md` header still says c6.
Fix: add practice Q7 "(Calculate) A book has BPV ₹4 lakh and a stop-loss of ₹1 crore. How many basis points can yields rise before it trips?" Answer "25 bps: 10000000 ÷ 400000 = 25; bigger BPV → fewer bps [F37]"; re-key `numericals.md` to c11.1 ids, add the ₹1,000 cr capital sum (two ways: 1000 × 25 % = 250, 1000 ÷ 4 = 250; 1000 × 6 = 6000), mark Sum 1c "practice Q7"; bump both headers to c11.1.

**M7 · N102 · "…because they are spread out and can be closed over time."** This reason for the 6× gap ceiling is not in the fact sheet (F9 says only that AGL controls maturity-mismatch risk) and is misleading: a gap is matched receipts and payments at different dates, so what it risks is mainly the change in forward margins (the interest difference between dates), far smaller than a fully open amount. "Can be closed over time" would equally describe an overnight position. Pair with N097 "and the rate can move in between", which suggests full exchange-rate exposure.
Fix: N102 → "But the gaps across the coming months may add up to six thousand crore, because a gap is a smaller risk." N102a → "The bank both receives and pays those dollars; only the dates differ, so only the cost of bridging the dates can change." (Or drop the reason clause altogether and keep the contrast.)

### Low

**L1 · N031 · "Why can Farhan stop her, when her own boss cannot?"** The treasury head certainly can stop a dealer; the point is independence (F3). Fix: "Why is Farhan the one who watches her, and not her own boss? Because Farhan does not report to the treasury head, who is Meera's boss."

**L2 · N076 · "which we will meet on the cards."** "The cards" means nothing yet (the segment starts at N149). Fix: "…which we meet near the end of the class."

**L3 · N092 · "total capital, which is all the bank's own money".** Total capital = Tier I + Tier II (F8); Tier II includes long-term subordinated debt, not own money. Fix: "…total capital: the bank's own money plus a few long-term loans that count as capital, its cushion against losses." (or "mainly the bank's own money").

**L4 · N034, N140 · two exam-signal lines** ("a rule the exam likes"; "a favourite wrong option"). Spec: at most one. Fix: N034 → "The same walls explain a rule about confirmations. Can a dealer phone the other bank and confirm his own deal?"

**L5 · Checks per chapter.** Chapter 1, chapter 5 and chapter 6 have no learner check; chapter 4 has two (N084, N105). Standard style: one pause check per chapter. Suggested: ch5 before N120 "Now moment two: it fails on settlement day itself. What could South Bank lose then?" · H: 5 s; ch6 after N139 "So is one crore the most she can lose? No…" folded into N140. Optional for ch1.

**L6 · N151, N156, N103 · small words lost from c9 / fact sheet.** Leave is "two weeks or longer, continuous" (F4; c9 "at least two weeks"); the broker cap is per *financial* year (F11; review_c6 L8 still open); the Board informs RBI *immediately* (F5, F8, F9; c9 "straight away"). Fix: N151 "…go on leave for at least two weeks at a stretch, every year."; N156 "…brokered deals in a financial year, April to March."; N103 "…fixes its actual figures, and informs RBI at once."

**L7 · N182 · "at a level the desk picks".** The confidence level is set by the bank's risk policy (GNMR; F20), not the dealers. Fix: "…at a level the bank chooses, from ninety-five to ninety-nine per cent."

**L8 · N119 · "replacing the deal would cost less, so there would be no loss."** Correct (no replacement-cost loss), but "cost less" invites "so the bank gains ₹10 lakh"; on a close-out the bank would normally owe that difference to the failed bank. Optional fix: "…replacing the deal would cost less, so there would be no credit loss at all."

**L9 · N166 · "Imran's open dollars are the first kind, transaction exposure: deals already agreed but not yet settled."** An open position and transaction exposure overlap but are not the same (F39: transaction = unsettled deals). Fix: "Imran's dollar purchases from exporters, agreed but not yet settled, are the first kind: transaction exposure."

**L10 · N007, N065 · "Yields rose forty basis points" in one morning.** Arithmetic fine and illustrative, but 40 bps in a morning is an extreme G-sec move; a banker listener may find it odd. Optional: "This morning, yields jumped sharply…" or say "over the last two days" and keep "by noon" for the loss.

**L11 · Cue citations / formatting.** N195 audit cue cites [F3, F7, F11]; the overnight-limit breach is F8 (F7 is daylight vs overnight). N091 has a blank line between the spoken line and its cue (lint passes, but check `voice_blocks.py` still attaches the cue to N091 in the cue sheet tools).

**L12 · N153 · deal-size limit "so that no single ticket can blow the fuse alone"; "the Board caps".** Acceptable gloss; F2/F5 put limits with the Board / RMC. Optional: "And the bank caps the size of any one deal…".

## Restructure checks asked for
- **"Yields rose forty basis points this morning" / noon stop**: consistent with N004, N007 and the 40 bps sum ✓ (see L10 for realism only).
- **₹1,000 cr example of 25 % / 6×**: figures right ✓; the reason given is M7.
- **Pre-settlement "no loss if the rate moves our way" (N119)**: correct (F16) ✓; wording L8.
- **ALCO vs Risk Management Committee (N032, N042–N046)**: matches F5 (Board frames policy, RMC approves limits and stop-loss yearly, ALCO ensures adherence) and F3 (Mid-Office reports to ALCO) ✓.
- **"Senior management" wording (N046 "ALCO and the bank's top managers")**: fits F6 (escalate per Board procedure) and F12 (excess reported to senior management) ✓.
- **Primary Dealers reason (N158)**: deals with PDs are principal-to-principal, so outside the broker cap (F11 "PDs exempt") ✓.
- **Herstatt (N125–N127)**: 26 Jun 1974, closed 15:30 Frankfurt = 10:30 New York; "barely opened" acceptable ✓. CLS ✓ (F18).
- **VaR (N137–N145, N182–N190)**: matches F20, F21 ✓ (Basel 99 % / 10 days as IIBF tests it; FRTB note from review_c6 L7 still worth adding to F20).

## Diff c9 → c11.1: every testable point
| c9 point | c11.1 |
|---|---|
| treasury; yield / price see-saw; bp = 0.01 %; MD; BPV | N003, N006–N009, N048–N056 ✓ |
| ₹1,000 × MD × crores shortcut | on screen only (N056 cue) + numericals; spoken derivation instead. Acceptable (header records it) |
| C06 homework ₹45,000 / ₹4,50,000 | N057–N061 ✓ |
| loan vs desk; three reasons; leverage 10× / 10 % | N015–N023 ✓ |
| market risk (kinds, gold), main desk risk | N010–N011 ✓ |
| credit risk | N109 ✓ (count: M2) |
| liquidity two sides; ALCO watches funding | N073–N076, N163–N165 ✓ |
| position, long, short, open | N080–N086 ✓; spoken meaning of "position" lost (M4) |
| three control names | N159–N162 ✓ |
| three offices; Back Office confirms; Mid-Office → ALCO; no self-confirmation | N027–N035 ✓ |
| two weeks' leave | N151–N152 ✓ ("at least" lost: L6) |
| deal-size limit | N153 ✓ |
| stop-loss = fuse; not dealer, not RBI; Board / RMC yearly; Mid-Office watches, cut or escalate | N038–N046 ✓ |
| 40 bps sum; 4-bps slip; bigger BPV → sooner | N062–N070 ✓ |
| try-one 25 bps | **not in practice.md** (M6) |
| three exposure kinds | N166–N171 ✓ |
| NOOPL ≤ 25 %; AGL ≤ 6 ×; Board fixes, informs RBI (immediately) | N091–N103 ✓ ("immediately" lost: L6) |
| daylight > overnight, reason | N104–N106 ✓ |
| counterparty limits; market vs credit control mapping | N131–N132 ✓ |
| broker 5 %, written reasons, Board; PDs outside | N154–N158 ✓ |
| quick check "who approves stop-loss / RBI approve gap limit?" (c9 N125–N126) | content kept (N072, N103 trap card); check dropped. Acceptable |
| pre-settlement = replacement cost; settlement = principal; pair | N113–N123 ✓ |
| Herstatt 1974; CLS | N124–N129 ✓ |
| company bond two risks; credit spread; rating cut | N172–N178 ✓ |
| specific / general = unsystematic / systematic | N179–N180 ✓ |
| sort cases (FX loss = market; downgrade = specific; settlement) | **lost** (M5) |
| VaR 99 % meaning; not worst loss; not a stop-loss replacement; with BPV limits | N136–N142 ✓ |
| desk 95–99 %; Basel 99 % 10 days; √10 and why | N181–N190 ✓ |
| back-testing; stress testing | N143–N145 ✓ |
| capital absorbs → next class | N146–N148 ✓ |
| audit (three failures) | N191–N195 ✓ |
| recall; homework ₹4,000 cr; preview books | N196–N203 ✓ |

New in c11.1: two-part question with answers (N012–N014, N072, N147); ₹1,000 cr capital example; Imran's forex desk scene; card intros.

## Examiner spot check (can C07 answer?)
1. Who approves stop-loss limits; who monitors? → N042–N046 ✓
2. NOOPL / AGL caps; prior RBI approval? → N094, N098, N103 ✓
3. Book ₹50 cr, MD 4, stop-loss ₹1 cr → 50 bps → N052–N063 ✓
4. Daylight vs overnight, which larger, why → N105–N106 ✓
5. USD 2 m at 84, counterparty fails pre-settlement, replace at 84.50 → ₹10 lakh replacement cost → N114–N118 ✓
6. One-day 99 % VaR ₹2 cr → 10-day ≈ ₹6.32 cr → N185–N190 ✓
7. An FX open position loses on a rate move: market or credit risk? → only implicit (M5)
8. One broker's share cap; who exempt → N156–N158 ✓
