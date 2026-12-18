# Content review: live-lecture craft pass, Module B lessons B01–B08 (batch B1)

Reviewer: independent content review (fresh agent), 2026-12-18. Input: `diff_B1.md` (OLD / NEW / ADDED / DELETED per lesson), the current `script_class.md` of each lesson, the fact sheets named in each header, B09 / B09b for forward links. Every sum in a NEW or ADDED line was redone on a basic calculator (results below each lesson).

## 1. Verdicts

| Lesson | Verdict | H | M | L |
|---|---|---|---|---|
| B01 | ADOPT WITH FIXES | 0 | 1 | 2 |
| B02 | ADOPT WITH FIXES | 1 | 0 | 2 |
| B03 | ADOPT WITH FIXES | 0 | 1 | 1 |
| B04 | ADOPT WITH FIXES | 0 | 3 | 1 |
| B04b | ADOPT WITH FIXES | 0 | 2 | 0 |
| B05 | ADOPT WITH FIXES | 1 | 4 | 4 |
| B06 | ADOPT WITH FIXES | 0 | 3 | 2 |
| B07 | ADOPT WITH FIXES | 0 | 1 | 3 |
| B07b | ADOPT WITH FIXES | 0 | 1 | 2 |
| B08 | ADOPT WITH FIXES | 0 | 1 | 2 |
| **Total** | | **2** | **17** | **19** |

One problem shows up again and again. In B04, B04b, B05, B06, B07, B07b and B08 the craft pass turned the closing map into a narration ("let the whole road settle in one calm sweep"). Before, the learner said each branch from memory before the teacher said it. The teaching method requires the map to be filled from memory first (CLAUDE.md "Teaching method"; lesson_spec). B01, B02 and B03 kept the recall form ("Say each one out loud before I draw it"). The fix edits below put the prompt questions back and keep Gemini's new wording for the answers.

## 2. Findings

### B01

**M1 · N065c**: "both the hold-to-maturity banking book and the trading book" is misleading. The banking book is not only HTM: AFS and the rest of FVTPL sit there too (N133 of this same lesson; fact sheet B01, trading book = HFT only since 1 Apr 2024). A learner who hears this could answer "banking book = HTM" in a statement question. Fix: drop "hold-to-maturity".

**L1 · N119a (ADDED)**: "Take a quick breath and stretch your shoulders…" is a filler line. N120 already turns to "Now inside the house". Delete the line (no replacement).
**L2 · N152 cue**: the cue still shows "Mixed round · 5" / "Q1", but N152–N153 are now a single trap item before the six-question round (N157a). Claude should fix the cue. No spoken change.

Sums checked: 200 × 0.015 = 3; 300 × 0.02 = 6; 1,000 × 0.012 = 12; 27 − 12 = 15; 3 + 15 = 18. All correct. Deleted round items (N154–N157: call risk, strategic outside op risk, AFS loss to AFS reserve) are all still taught (N073f, N113, N129 / N151e), so nothing is lost. The cold open (N001–N004) keeps the four-events question that N109–N112 answer.

### B02

**H1 · N135a**: Gemini added "which restricts a weak bank's lending or dividends when capital or NPA triggers breach". That is a new rule. Fact sheet B02 F37 says, word for word: "Its triggers and actions are not taught here (no primary text read; freeze: RBI PCA framework for SCBs, 2 Nov 2021)". The added clause is also incomplete: leverage is a PCA trigger too, and the mandatory actions are dividend, branch-expansion and capex limits, not lending. Fix: go back to the name only.

**L1 · N116**: tolerance is now "the maximum deviation from risk appetite the Board will accept". RBI's words (F5) are "the variation around the prescribed risk appetite that the RE is willing to tolerate", and N031 / N149 say "how far you may drift". Use RBI's wording so the three lines agree.
**L2 · N150**: the line joins the summary and the tree into one run-on ("The Board sets … : Board, then RMCB…"). Split it back into the tree.

Sums checked: 1,200 ÷ 8,000 = 15 %; 15 − 1 = 14; 4 × 2 = 8 %; 2,500 × 0.08 = 200; 1,200 − 200 = 1,000; 1,000 ÷ 8,000 = 12.5 %. All correct. Checked deletions: N051d (the RMCB chair trap) is now in N051b. N057e is now N057d. The deleted round item on the internal auditor running a process is still taught at N076 and N086–N087. Bank X vs Y is in N133 and N139, CRO as CFO in N060, COSO "not a component" in N108a, the hypothetical scenario in N125. Nothing is lost. The chairman thread holds: N001 asks, N027 and N078 answer.

### B03

**M1 · N098m**: "what is the maximum one-day loss?" is wrong. A 99 % loss line is crossed on about one day in a hundred, so it is not a maximum. B09 N004 ("can lose more than eleven point six five crore") and B09b ("VaR … is only an exceedance threshold, never the maximum possible loss") teach the opposite, and "VaR = maximum loss" is a standard exam trap. The OLD text said "loss line". Fix below.

**L1 · N004**: "basic twelve-digit calculator nearby" is a template phrase ("calculator nearby").

Sums checked:
- Branch A: mean 5, squares sum 10, ÷ 5 = 2, √2 = 1.41. Branch B: squares 70, ÷ 5 = 14, √14 = 3.74.
- Bond returns: Σx² = 31, ÷ 5 = 6.2, minus 1 = 5.2, √ = 2.28. Probability example: 12.8 + 3.2 = 16, √ = 4.
- CV: 0.5 / 0.6; Fund X 0.4 vs Y 0.5.
- Bell: 5 ± 4 → 1 to 9 thousand. Volatility: √250 = 15.811 × 1.2 = 18.97; √0.04 = 0.2 × 20 = 4; 16-day: 4 × 0.8 = 3.2.
- Case: Alpha 80 ÷ 4 = 20, squares 100, ÷ 4 = 25, SD 5. Beta 100 ÷ 4 = 25, squares 196, ÷ 4 = 49, SD 7. Gamma √144 = 12. CVs 0.25 / 0.28 / 0.30. Shares: 15 ÷ √25 = 3, × √9 = 9.
- Round: 8 ± 3 → 5 to 11; 14 × 0.6 + 4 × 0.4 = 10; 16 × 0.6 + 36 × 0.4 = 24; 2.33 × 40 = 93.2.

All correct. The round is now eight items (N093, N098a, c, e, g, i, k, m), and the closing line says "out of eight". The count matches. The deleted round items (sample variance of 2, 4, 6 and the "25 rupees squared" trap) are still taught in N032 and N101. N032b now teaches early that SD can exceed a variance below one. That is teaching, not a give-away of Q3.

### B04

**M1 · N005–N006**: the homework check is gone. Both homework answers (1.63 and 7.91 %) are read out with no pause ("recall your two quick sums … before I read them back: … comes out to one point six three"). The learner never answers first, and the working (divide by three, √250) has been cut. "First, recall" is also a template phrase. Fix: two questions, each followed by its answer.

**M2 · N109**: statement one is now "Basel One covered credit risk only". The OLD text said "as issued". Without that qualifier the statement is arguable, because the 1996 amendment added market risk to Basel One (N051–N052), and the answer "one and two only" depends on it. Fix: put "as issued in nineteen eighty-eight" back.

**M3 · N114–N117**: the closing map is now a narration (see the note above the findings). Fix: put the prompt questions back. N118 can stay as the answer line.

**L1 · N041**: "no overdue dividend obligation" is a loose gloss of non-cumulative. The point is that skipped dividends do not pile up (as B05 N010 says).

Sums checked: 50 × 0 + 80 × 0.5 + 100 × 1 = 140; 14 ÷ 140 = 10 %; Tier 2 capped at 6, so 12 ÷ 140 = 8.57 %; 5 × 3 = 15 vs 6 → 15 × 12.5 = 187.5. Coastal Bank: 10 + 30 + 160 = 200; 1.5 × 3 = 4.5 × 12.5 = 56.25; 256.25 total; 28 ÷ 256.25 = 10.93 %; 4 × 3.2 = 12.8 × 12.5 = 160. All correct. The Herstatt story (N001–N003) and the Basel-town answer (N004) keep every fact of the deleted N009–N014. N066–N068 now ask both deleted checks (factor 3, Tier Three market risk only) and answer them.

### B04b

**M1 · Chapter checks deleted (N038–N039, N048–N049, N063–N064)**: the ICAAP, SREP and Pillar Three chapters now end on a summary with no recall question. The SREP chapter has no question at all apart from its opening line. That breaks "each chapter ends with a recall check" (teaching method). Fix: put the three checks back after N037, N047 and N062. The new summaries N040, N050 and N065 still read well after them.

**M2 · N083–N086**: the closing map is now a narration. Put the prompts back.

Sums checked: 2,000 bn = ₹2 lakh crore; 500 bn = ₹50,000 crore (B04b F-row on groups); 1,80,000 ÷ 100 = 1,800 bn → Group B; 22,500 ÷ 1,80,000 = 12.5 %; headroom 1 % × 1,80,000 = 1,800 crore; after a 1-point add-on, none left. All correct.

### B05

**H1 · N018**: Gemini added "tax credits that only help if the bank earns future profits" to the list of items "deducted straight from common equity". That rule is not in the fact sheet. F10 lists DTAs from accumulated losses (in full) and timing-difference DTAs only above 10 % / 15 % of CET1. As spoken, it also suggests that every DTA relying on future profits is deducted in full, which is wrong for timing-difference DTAs. Fix: drop the clause.

**M1 · N004**: Gemini cut "enough to fill their own share of the minimum" from Bank Two's 4.5 % of preference shares and bonds. The answer at N040 (7.5 % sits straight in the 40 % band) is only correct because AT1 and Tier 2 fill their 1.5 + 2 slots, so the CET1 is not used to fill gaps (the rule N041–N042 then teaches). Without that clause the puzzle is not sound. Restore it.

**M2 · N005**: "yet RBI restricts Bank Two's payouts sharply" gives away the opening puzzle (which bank) before the learner guesses. The OLD text asked "which one … and how much less?". Fix below.

**M3 · N037**: the new memory hook says "dropping retention by twenty percentage points each step". It does not hold for the last step. The bands go 100 → 80 → 60 → 40 and then 0 above 8 % (F19, Table 46), so the last drop is forty points. A learner who follows the hook will say "twenty per cent above eight". Fix: reword it.

**M4 · N103–N107**: the closing map is now a narration. Put the prompts back.

**L1 · N043**: "annual internal capital plan, the ICAAP" glosses the name wrongly. ICAAP is the Internal Capital Adequacy Assessment Process (B04b). F21 itself is fine: the replenishment plan does go in the ICAAP.
**L2 · N077**: the same minimums are said twice in one line.
**L3 · N068**: "repo-style transactions, short-term cash borrowing backed by securities" sounds like two separate items. Make the second an explanation of the first.
**L4 · N089**: the step-two question no longer asks how much more CET1 would fill the buffer, but N090 answers that. Ask it.

Sums checked: 500 × 0.4 = 200; 600 × 0.45 = 270; Harbour 3,500 ÷ 50,000 = 7 %, 4,250 ÷ 50,000 = 8.5 %, 5,250 ÷ 50,000 = 10.5 %; 1 % × 50,000 = 500; 4,250 ÷ 1,15,000 = 3.70 %; 6,300 ÷ 1,50,000 = 4.2 %; 4,200 ÷ 0.035 = 1,20,000; 4,200 ÷ 0.04 = 1,05,000; 9,000 ÷ 0.05 = 1,80,000; 200 × 0.2 = 40; 5.5 + 2.5 + 0.8 = 8.8 (HDFC 8.4, ICICI 8.2). All correct. Facts checked: 8 May 2026 quarterly-profit test removed (F5, A5) and "four-quarter average" (F5); IFR 18 May 2026 (F39); CCB replenishment plan in the ICAAP (F21); G-SIB branch in proportion to India RWA (F35).

### B06

**M1 · N029**: the 80 % LTV ceiling for loans above ₹30 lakh is gone. OLD: "these bigger loans can't go above eighty". The new shortcut also implies that a ₹30–75 lakh loan above 80 % LTV stays at 35 %, because it says the weight "steps up to fifty percent only when the loan crosses seventy-five lakh, or when a small loan up to thirty lakh pushes LTV past eighty". F15 gives only LTV ≤ 80 for that band, and the ceiling is a common question ("maximum LTV for a ₹50 lakh home loan"). Fix: rewrite the shortcut and restore the ceiling.

**M2 · N067**: the E* formula is no longer spoken ("The exact symbol formula sits right there on the board"). A learner listening on a phone gets only the words. The formula is testable (F28: E* = max{0, E(1+He) − C(1−Hc−Hfx)}). Speak it again after the plain-words version.

**M3 · N102–N106**: the closing map is now a narration. Put the prompts back. N104 has also lost "housing by size and LTV".

**L1 · N060a (ADDED) and the start of N073**: two "take a breath" filler lines in one chapter. Delete N060a. In N073, start at "When a single loan has two kinds of collateral…".
**L2 · N110**: "Rest up tonight, and next time…" is the same goodbye in B06, B07, B07b and B08 (sameness rule). Varied goodbyes are in the edits below.

Sums checked: 200 × 0.3 = 60, × 0.09 = 5.4; 60 × 0.35 = 21 lakh; 7 net NPA × 1 = 7; 15 × 0.2 = 3 × 0.5 = 1.5; 40 × 0.5 = 20 × 1 = 20; 60 × 0.02 = 1.2 → 58.8 → 41.2; 60 × 0.12 = 7.2 → 52.8 → 47.2 (+6); 20 × 0.85 = 17, 10 + 17 = 27, 23 × 0.5 = 11.5; 30 × 0.2 = 6, 20 × 1.5 = 30, 36 vs 75; 40 × 1.75 ÷ 3.75 = 18.67; Godavari 70 × 0.5 = 35, 50 × 0.2 × 0.5 = 5, 20 × 1 × 0.5 = 10, 50 × 0.09 = 4.5, 50 × 0.115 = 5.75; Q4 50 %; Q6 80 × 0.75 = 60; Q8 120 + 40 = 160. All correct. Facts checked: IPC from 1 Jul 2026 (F24); original maturity under one year not recognised (F32); haircut ladder, where corporate AAA–AA is double the government line (1 / 4 / 8) and A–BBB is 2 / 6 / 12; short-term ladder uses the same five weights (A1+ 20 … below A3 150); 2027 figures (F33).

### B07

**M1 · N093–N097**: the closing map is now a narration. Put the prompts back.

**L1 · N060**: "N O O P L" is spelled out letter by letter, which reads badly in the voice. Drop the short form. No other spoken line uses it.
**L2 · N010**: "continuously at the close of every business day" contradicts itself. Drop "continuously".
**L3 · N101**: the "Rest up tonight" goodbye is shared with B06, B07b and B08.

Sums checked: 50 × 0.018 = 0.9; 100 × 4 × 0.007 = 2.8; 3 × 0.05 = 0.15; 0.6 × 0.4 = 0.24; far zones 0.2; net 0.2; total 0.79 (≈ 3.95 × 0.2); 0.3 × 0.3 = 0.09; 40 × 0.1125 = 4.5, 40 × 0.09 = 3.6, 8.1; 80 × 0.09 = 7.2; 1.2 + 1 + 2.2 = 4.4 × 12.5 = 55; desk 2.5 / 4.05 / 9 → 3 + 8.1 + 9.9 = 21 × 12.5 = 262.5; Q6 100; Q7 6.75; bands 4 + 3 + 8 = 15. All correct. The specific-risk ladder and the maturity method's 10 % are unchanged.

### B07b

**M1 · N085–N089**: the closing map is now a narration. Put the prompts back.

**L1 · N012**: the label "asset sales" also covers "earlier years' provisions written back", which is not an asset sale. Relabel it.
**L2 · N093**: the "Rest up tonight" goodbye again.

Sums checked: 1,080 ÷ 3 = 360; 120 + 90 + 250 = 460 − 50 = 410; 360 × 0.15 = 54 × 12.5 = 675; (60 + 75) ÷ 2 = 67.5, wrong options 45 and 0.15 × 860 ÷ 3 = 43; 45 ÷ 300 = 0.15; 60 + 60 + 18 = 138; added TSA example (100 + 0 + 80) ÷ 3 = 60, which matches the Basel rule that a negative year counts as zero and stays in the divisor; 8,000 × 0.12 = 960, 2,000 × 0.15 = 300, 1,260; 60 × 12.5 + 5,000 = 5,750; 100 × 12.5 + 8,750 = 10,000; 7.5 / 9 / 11 %; 0.5 % × 10,000 = 50; Q1 37.5; Q2 36. All correct.

### B08

**M1 · N099–N103**: the closing map is now a narration. Put the prompts back.

**L1 · N043a, N089a (ADDED)**: breather filler lines ("Take a five-second breather…", "One quick breather…"). Delete both.
**L2 · N107**: the "Rest up tonight" goodbye again.

Sums checked: 10,000 × 1.25 = 12,500; 1,100 ÷ 12,500 = 8.8 %; 9 % × 12,500 = 1,125 (25 short); 200 × 12.5 + 10,000 = 12,500; CET1 1,075 − 50 = 1,025; Tier 1 1,275; GP cap 125, bond 250 × 0.6 = 150, Tier 2 275; 8.2 / 10.2 / 12.4 %; AT1 2 %, Tier 2 2.2 %; 8.2 − 5.5 = 2.7, without AT1 1.2; 200 − 60 = 140 × 0.2 = 28, 75 % × 200 = 150; growth 15,000 → 6.83 / 8.5 / 10.33; gaps 175 / 150 / 175; AT1 +150 → 9.5 %; Pillar Two 0.1 % × 12,500 = 12.5; D-SIB 0.2 % × 12,500 = 25; colleague's sheet 200 ÷ 0.09 + 10,000 = 12,222; 150 + 250 + 90 = 490; 1,275 ÷ 34,000 = 3.75 %; 1,275 ÷ 0.04 = 31,875 (2,125 over); 0.04 × 34,000 = 1,360 (85 short); round 6.5 % (80 %), 40, 200, 11,750, 3.5 %, 20 % band 8.2–10.2, 1,080 and 15,000, 1,150 ÷ 0.115 = 10,000. All correct. The new "after five working days" in N083 is in F19 (DvP unsettled 5–15 working days → 9 %). The third-quarter band in N052 is correct (6.75–7.375, conserve 60 %). The forward link in N106 ("how Value at Risk measures that bad day") is all right, because B09 N004 names VaR and B09b builds it.

## Fix edits

### B01
```edits
N065c | Watch a favourite statement trap. In Basel's market-risk rules, the charges for interest rate and equity risk apply to the trading book, securities held for short-term trading, while foreign exchange risk and commodity risk are charged across the whole bank, both the banking book and the trading book, which we unpack in detail shortly.
```
(B01: also delete N119a, and fix the N152 cue card to a single trap item.)

### B02
```edits
N135a | Catching trouble early lets RBI take prompt corrective action, and RBI runs a framework by that exact name: PCA, Prompt Corrective Action.
N116 | The variation around the appetite that the bank is willing to tolerate. Before the what-if tests, keep three quick names in your pocket for the next few classes, where we actually calculate them: sensitivity, volatility, and downside potential.
N150 | Board, then the RMCB, mostly non-executives, meeting every quarter; below it the executives' RMC, with the credit, market and operational risk committees and ALCO; and a CRO with no business targets and no dual hatting. Branch three: the three lines?
```

### B03
```edits
N098m | Eight, a desk case. A trading desk's daily profit and loss averages zero, with a daily SD of forty lakh rupees. At ninety-nine per cent, one tail, using two point three three SDs, what is the one-day loss line, the loss the desk crosses on only about one day in a hundred?
N004 | Keep a pen handy, and your basic twelve-digit calculator, the only kind the exam allows. Whenever I ask you to try a step, pause the video and work it yourself, because watching isn't the same as pressing the keys.
```

### B04
```edits
N005 | First, your two quick sums from last class. The standard deviation of eight, ten and twelve: what did you get? [hold 5s]
N005 + | One point six three. The mean is ten, the squared deviations four, zero and four add to eight, divide by three for two point six six six seven, and the square root is one point six three.
N006 | And half a per cent a day, over two hundred and fifty trading days? [hold 5s]
N006 + | About seven point nine one per cent a year: the square root of two hundred and fifty is fifteen point eight one, times zero point five.
N041 | Capital itself sits in two layers. Tier One is the core cushion: paid-up equity, disclosed reserves, and perpetual non-cumulative preference shares, meaning preference capital with no maturity date whose skipped dividends do not pile up for later.
N109 | Basel Two. Five, three short statements. One: Basel One, as issued in nineteen eighty-eight, covered credit risk only. Two: Basel Two added operational risk. Three: Tier Three covered credit risk. Which are true?
N114 | Now the whole fifty-year road from memory. Say each milestone out loud before I say it. Nineteen seventy-four? [hold 4s]
N115 | Herstatt fails, and the Group of Ten set up BCBS at the BIS in Basel; more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it. Nineteen eighty-eight? [hold 4s]
N116 | Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One. Nineteen ninety-six? [hold 4s]
N117 | Market risk joins: the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets. Two thousand four, and then two thousand ten? [hold 4s]
```

### B04b
```edits
N037 + | Check. Who bears the ultimate responsibility for a bank's ICAAP, and at what levels must it be prepared? [hold 4s]
N037 + | The Board of Directors, and at two levels, solo and consolidated.
N047 + | Check. Who conducts the SREP, and can RBI ask one bank to hold more than the minimum ratio? [hold 4s]
N047 + | RBI conducts it, and yes, it can, under Pillar Two.
N062 + | Check. Which Pillar Three tables go out every quarter, and how many guiding principles does Basel set? [hold 4s]
N062 + | DF two, three and four, the capital adequacy table and the two credit risk tables. And five guiding principles.
N083 | Let's rebuild the two mirrors and the shop window from memory. Say each part before I say it. Pillar Two: why does it exist, and whose job is each principle? [hold 4s]
N084 | Pillar Two reaches beyond Pillar One to cover every material risk: principles one and three for the bank, two and four for the supervisor. The bank's mirror, and RBI's? [hold 4s]
N085 | Through ICAAP, the Board steers a forward-looking self-assessment at solo and consolidated levels and sends the document to RBI by the end of June; through SREP, RBI examines that work and can require an extra capital add-on. And the shop window? [hold 4s]
N086 | Pillar Three: market discipline through disclosure under five guiding principles, at least every half year, with tables DF two, three and four every quarter. That's the map.
```

### B05
```edits
N004 | Now look at our two twelve-per-cent banks. Bank One holds ten per cent in common equity. Bank Two holds only seven and a half per cent in common equity, filling the remaining four and a half per cent with preference shares and bonds, enough to fill their own share of the minimum.
N005 | Both earn good profits. Which one will RBI let pay out less, and how much less? Keep your guess; you'll work it out yourself in chapter two.
N018 | Next come deductions, items that look like capital on paper but cannot absorb real losses: goodwill and other intangibles, current and brought-forward losses, deferred tax assets arising from past losses, and any investments in the bank's own shares. All of these are deducted straight from common equity.
N037 | Here is the easy way to remember the five bands: start at five point five and step up by zero point six two five each time, to six point one two five, six point seven five, seven point three seven five, and eight. Retention starts at one hundred per cent and drops twenty points a band down to forty, then falls to zero above eight. So from five point five to six point one two five, retain one hundred per cent; up to six point seven five, eighty; up to seven point three seven five, sixty; up to eight, forty; and above eight, no restriction.
N043 | Three quick rules on using the buffer: draw it down only under genuine stress rather than to chase market share; put a plan to rebuild it into the bank's ICAAP, its own capital assessment from our Pillar Two class; and when the standalone bank ratio and the consolidated group ratio differ, follow the lower one for payout limits.
N068 | Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commitments.
N077 | From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
N089 | Step two: Harbour Bank wants to pay a dividend and staff bonuses. At seven per cent common equity, what share of earnings must it conserve under the buffer, can it pay any dividend under the twenty twenty-six rules, and how much more common equity would fill the buffer?
N103 | Now put the whole stack back up from memory. Say each part before I say it. The layers, bottom to top, and what comes out? [hold 4s]
N104 | At the base sits going-concern Tier One, led by common equity and backed by AT one, with gone-concern Tier Two on top; goodwill and losses come straight out of common equity, while qualifying property revaluation counts at forty-five per cent. The minimums and the buffer? [hold 4s]
N105 | India sets its floor at five point five, seven, and nine, with two point five per cent of conservation buffer in common equity on top, taking the bars to eight, nine and a half, and eleven point five, and payouts tighten whenever common equity is at or below eight. The switch-on buffer and the big banks? [hold 4s]
N106 | The countercyclical buffer, zero to two point five per cent in common equity and zero today, plus the D-SIB surcharges of zero point eight for State Bank, zero point four for HDFC Bank, and zero point two for ICICI Bank. And the second ruler? [hold 4s]
```

### B06
```edits
N029 | Keep the housing shortcut first: a home loan up to seventy-five lakh with LTV within eighty sits at thirty-five percent; only a small loan up to thirty lakh may go above eighty, up to ninety, at fifty percent, because loans above thirty lakh cannot go past eighty at all; and above seventy-five lakh the LTV ceiling is seventy-five, at fifty percent. In exact bands: up to thirty lakh, LTV up to eighty gets thirty-five percent, and above eighty up to ninety gets fifty; above thirty up to seventy-five lakh, LTV up to eighty gets thirty-five percent, never above eighty; above seventy-five lakh, LTV up to seventy-five gets fifty percent.
N067 | Now the comprehensive formula, in plain words first. The net exposure left after mitigation, called E star, is your loan adjusted up for any exposure haircut, minus your collateral trimmed down by its own haircut and any currency haircut. In symbols, E star equals the exposure times one plus its haircut, minus the collateral times one minus its haircut minus the currency haircut, and if that comes out negative, it is zero.
N073 | When a single loan has two kinds of collateral, trim each one by its own haircut and add them together. Say a fifty-crore loan to a single A company is backed by our own fixed deposit of ten crore and gold of twenty crore. The deposit has zero haircut, keeping the full ten crore. Twenty crore of gold loses fifteen percent, which is three crore, leaving seventeen crore. Ten plus seventeen is twenty-seven crore of cover, leaving twenty-three crore uncovered. At single A's fifty percent weight, half of twenty-three is eleven and a half crore of risk-weighted assets.
N102 | Let's rebuild the scale from memory. Say each line before I say it. First, the borrower weights? [hold 4s]
N103 | Centre zero, State guarantee twenty, Indian banks by their capital, companies by rating, big unrated firms one hundred and fifty. Second, the loan types? [hold 4s]
N104 | Retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, housing by size and LTV, and NPAs drop as provisions rise. Third, promises off the books? [hold 4s]
N105 | Multiply twice: financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty. And fourth, security? [hold 4s]
N110 | That is one full customer file weighed, line by line. Put the calculator down for tonight; next time we open the bank's trading book.
```
(B06: also delete N060a.)

### B07
```edits
N010 | Notice how often the bank must meet this charge: not just once a quarter, but at the close of every business day, with trading positions marked to market every single day.
N060 | Now foreign exchange and gold. The net open position is what the bank is left holding in each foreign currency at day's end, bought minus sold, which the treasury module builds in full. The Board sets a ceiling on how much can stay open overnight, called the net overnight open position limit.
N093 | Now the whole desk, from your memory first. Say each line before I say it. Scope: what is charged, and where? [hold 4s]
N094 | Bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach. Second, issuer risk? [hold 4s]
N095 | Specific risk is zero for Government, three life steps for good bonds, nine for unrated, and thirteen and a half for the weakest and security receipts. Third, rate risk? [hold 4s]
N096 | Duration times yield move times value, into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across the far ends, plus the net position in full. And fourth, shares, forex and the road to RWA? [hold 4s]
N097 | Shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
N101 | That is the bank's entire trading desk weighed, band by band. Keep that three-year average handy; next time it turns into capital.
```

### B07b
```edits
N012 | Group those one-off exclusions in two quick threes. First, one-off gains on the books: profit from selling bank property like an old branch building, realised profit from selling banking-book securities such as held-to-maturity bonds, and earlier years' provisions written back. Second, windfalls: money won in a legal settlement, insurance payouts or claims, and any other extraordinary item.
N085 | From your memory first. Say each line before I say it. What is operational risk, and how is gross income built? [hold 4s]
N086 | People, processes, systems, and outside events; legal stays in, strategic and reputational stay out; and gross income adds back provisions and expenses while stripping out one-offs. India's charge today? [hold 4s]
N087 | The Basic Indicator Approach: fifteen percent of positive three-year gross income, dropping any zero or negative year from both sum and count, then times twelve point five. The other rulebooks? [hold 4s]
N088 | TSA splits eight lines in a three, two, three pattern at eighteen, fifteen, and twelve; AMA runs a ninety-nine point nine percent model; and from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs. And all three buckets together? [hold 4s]
N089 | Credit is RWA already; multiply only the market and operational charges by twelve point five, then measure against five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
N093 | Three risk buckets, one ratio ruler, and a bank fifty crore short of its buffer. Bring that bank with you; next time it sits a full exam paper.
```

### B08
```edits
N099 | From memory first. Say each rule before I say it. Before you calculate, what four things do you read on the sheet? [hold 4s]
N100 | Every capital line and its layer, ready RWA versus capital charges, which bar applies, and what is asked; then multiply only the charges by twelve point five. What keeps the layers clean? [hold 4s]
N101 | Goodwill out of common equity, specific provisions out of Tier Two, general provisions capped at one point two five percent of credit RWA, and Tier Two bonds discounted twenty percent each year in their last five years. When a bank is pushed? [hold 4s]
N102 | Price every layer's shortfall in rupees, let the largest gap govern, and fill any buffer shortfall only with common equity; a Pillar Two add-on or a D-SIB bucket raises the bar, and zed moves the dividend bands. And the second ruler and the blind spots? [hold 4s]
N103 | Leverage is Tier One over unweighted exposure, four percent for D-SIBs and three and a half for others, and Pillar One covers only credit, market and operational risk, leaving settlement and strategic risk in Pillar Two.
N107 | One full capital page rehearsed, five linked answers locked in, and every trap spotted. Sleep on it; next time the dealing room opens.
```
(B08: also delete N043a and N089a.)

