# C07b c1 · independent content review (review_c1)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT only (facts, coverage, chain, spec, examiner). A separate reviewer does the listener (flow) pass.
Read: `script_class.md` (c1), `../C07/script_class.md` (c5), `../C07/script_class_c4.md` (old Chapter 4, N077–N098, and N072), `research/bfm/facts/C5.1-C5.3_C07.md` (F26–F34), `course/spec/lesson_spec.md`, C08 warm-up, `research/bfm/depth/C.md` §C2.3, IIBF book Unit 23, `course/bfm/greetings.md`.
Primary texts re-opened today: RBI/2023-24/128 (trading book "clearly identifiable … under HFT", from 1 Apr 2024: confirmed); Third Amendment Directions 2026 paras 84A–84B (InvIT / REIT: quoted as quoted securities; unquoted at disclosed NAV; ₹1 if NAV not computed / disclosed per SEBI, and the same ₹1 for units classified as infrequently traded: confirmed, N047–N049 are right).

## Verdict: **ADOPT WITH FIXES** (0 High · 3 Medium · 9 Low)

Every testable point of old C07 Chapter 4 (and the old N072 trading-book trap) is carried, the facts check out, and the one sum is right. The fixes are about a self-contradiction on who may enter AFS, the "link back" to a term C07 never taught, and the missing rule-date line.

## Tool and length checks
- `plain_check.py`: 0 to fix. `template_lines.py`: nothing listed. `sameness.py course/bfm/A course/bfm/C --lesson C07b`: 0 phrases.
- 64 spoken lines, 1,215 words ÷ 140 wpm + 43 s holds ≈ **9.4 min**. No line over 25 words.
- Counts match: "three buckets" N011/N013/N014 (+ drawer N015), "four speeds" N036 (four items), "two recent changes" N045/N050.
- One "exam" line (N044). No spoken rule-date line (M3).

## Sums
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N005 | ₹4,000 cr × 5 % | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ✓ |
| N028–N029 | ₹12,000 cr × 5 % | 12000 × 5 % = 600 | 12000 ÷ 20 = 600 | ✓ |
| N061 → C08 | BPV ₹3 lakh, SL ₹1.5 cr | 1,50,00,000 ÷ 3,00,000 = 50 | 3 lakh × 50 = 1.5 cr | ✓ 50 bps (C08 N002–N003 answers it) |

## Findings

### Medium

**M1 · N017 + N022 · "One test decides what may enter the first two buckets. It is called S-P-P-I" … "A bank may also choose, on the day it buys, to put a share it means to keep into A-F-S."**
Contradiction: a share fails SPPI (N019) yet may enter AFS. Also N017 hides the second test (the plan, N010–N013): SPPI alone does not decide. And the equity election is **irrevocable**, and on sale its AFS-Reserve goes to the Capital Reserve, not profit (F30, INV25 paras 38–39, 55) — a natural MCQ that neither lesson can answer.
Fix:
> N017 · "For a bond, one test decides whether it may enter the first two buckets. It is called S-P-P-I, Solely Payments of Principal and Interest."
> N022 · "Never. Usually into F-V-T-P-L. The one exception: on the day it buys, a bank may choose A-F-S for a share it means to keep."
> N022a · "That choice cannot be undone. When such a share is sold, its reserve goes to the Capital Reserve, not to profit."
Card: "Share: never HTM · usually FVTPL · AFS by irrevocable choice at purchase · on sale, reserve → Capital Reserve [F30]".

**M2 · N039 · "One link back to last class. For market-risk capital, the trading book is the H-F-T drawer alone, since April twenty twenty-four."**
C07 c5 never speaks or explains "trading book" (it appears only in C07's preview, N159). The "link back" points at nothing, and "trading book" is used before its meaning (lesson_spec). Fix here, and in C07 (review_c5 M4):
> N039 · "Last class, capital was kept for losses on bonds held to trade. That group is called the trading book. Since April twenty twenty-four, it is the H-F-T drawer alone."

**M3 · No spoken rule-date line** (lesson_spec "One rule date per lesson, said once, plainly"). The lesson rests on three dated changes (April 2024, 18 May 2026, 22 Sep 2026); N055 uses 31 Dec 2026 only inside a question.
Fix (before N044 or at N009):
> N008a · "Your exam follows the rules in force on thirty-one December twenty twenty-six, and today's rules are those."

### Low

**L1 · N025 · old 25 % HTM cap said before the current rule** (lesson_spec: "An old rule is called old only after the current one has been taught"). Swap N025 and N026: say the 5 % sales limit first, then "Older books also say H-T-M is capped at twenty-five per cent of investments. That cap is gone."

**L2 · N009 vs N025 · "Investment Portfolio Directions of twenty twenty-five" vs "the new rules of April twenty twenty-four".** A listener hears two different dates for the same framework. Fix N009: "These rules began in April twenty twenty-four; RBI's Investment Portfolio Directions of twenty twenty-five now hold them."

**L3 · N031 · HTM profit route** simplified: profit goes to P&L, then, net of tax and the statutory-reserve share, below the line to the Capital Reserve (F29). Card text: "HTM sale profit → P&L → (net of tax & statutory reserve) → Capital Reserve". Optional line: "A loss on such a sale simply stays in profit and loss."

**L4 · N034 / N036 · non-HFT FVTPL speed missing.** F31: non-HFT FVTPL is valued at least quarterly; only HFT is daily. "F-V-T-P-L into profit" is a destination, not a speed. Fix N036: "Four speeds, then. H-T-M at cost. A-F-S quarterly, into a reserve. F-V-T-P-L at least quarterly, into profit. H-F-T daily, into profit."

**L5 · N046 · InvIT / REIT units: bucket not said.** F31 places them in FVTPL (they fail SPPI). Fix: "Both own things like toll roads or office buildings, and sell units. Banks can buy those units; they sit in F-V-T-P-L."

**L6 · N048 vs N049 · "If they do not [trade on a stock exchange] → NAV" then "hardly ever trade → ₹1".** Correct per paras 84A–84B, but heard back to back it sounds contradictory. Fix N048: "If the units are not listed on an exchange, the bank values them at the net asset value the trust declares…" and N049: "If the trust does not declare that value as SEBI requires, or the units are classed as hardly ever traded, each unit counts as one rupee."

**L7 · N051 card · old figure for the trap.** The old trap wording "IFR at least 2 % of HFT + AFS" (c4 card: "'Commercial banks must hold 2 % IFR' ✗") is gone; the 2 % is what old books print and what the option will show. Card: "'Commercial banks must keep 2 % IFR' ✗ · discontinued from 18 May 2026 ✓ [F34]".

**L8 · N007 · scope.** Own subsidiaries, joint ventures and associates sit outside the three buckets (F27). Card only: "Not in the buckets: own subsidiaries, JVs, associates".

**L9 · Greeting / map.** "Hello again, everyone." also opens A04's greeting (`greetings.md` line 14); the rest is unique. Consider "Welcome back, everyone." Close: N057 shows "three blank twigs" but N058–N060 light four (three buckets, SPPI test, four speeds, recent changes); align.

## Coverage diff (old c4 Chapter 4 + N072 → C07b)
Carried: demat only; bucket fixed at purchase by plan; HTM / AFS / FVTPL / HFT; SPPI with share and convertible failing; HTM at cost; no 25 % cap (trap); 5 % HTM sales limit with sum and exclusions; carrying value; HTM profit to Capital Reserve; AFS quarterly to AFS-Reserve; FVTPL to profit; HFT daily; reclassification needs Board + prior RBI (trap); trading book = HFT only since 1 Apr 2024 (trap); InvIT / REIT NAV and ₹1 (now with listed vs unlisted and the date); IFR discontinued 18 May 2026, below the line, who still keeps it; date check. Added beyond c4: share into AFS by election (needs M1), "repo is not a sale" card kept. Dropped from c4 cards: AFS-Reserve counts in CET1 / no dividend from unrealised gains (now "card only" note — make sure it is on the card), "2 % IFR" (L7), FVTPL residual list incl. AIFs / InvITs / REITs (L5). Depth checklist C.md §C2.3 items for this lesson (demat-only, old-vs-new split trap) are covered.

## Chain
- C07 → C07b: homework ₹200 cr answered at N005 with "Primary Dealers are outside that cap" (but C07 N076's card shows the answer: review_c5 M5). Greeting picks up C07's goodbye ("we fenced Meera's trading desk"; "cupboard where all the bank's bonds are kept"). Trading-book link: M2.
- C07b → C08: homework (BPV ₹3 lakh, SL ₹1.5 cr) matches C08 N002–N003 (50 bps, Farhan watches). Goodbye "next class, the bank starts using derivatives" matches C08 N001 "Last class ended on a promise: today the bank starts using derivatives." Preview N062 (exporter and bank, same rupee, opposite sides) matches C08 N008–N009. Consistent.

## Examiner (8 questions; can C07 + C07b answer?)
1. Under the current norms, is there a ceiling on HTM as % of investments? → Yes (N025).
2. Opening HTM ₹8,000 cr; sales ₹350 cr, of which ₹100 cr to RBI under OMO. Prior approval needed? (counted ₹250 cr < ₹400 cr → no) → Yes (N026–N030).
3. Valuation gain on AFS debt goes to? → Yes (N032).
4. A bank designated a non-trading equity share as AFS; on sale, where does its AFS-Reserve go? → **No** (M1).
5. Who must approve a reclassification from AFS to HTM? → Yes (N038).
6. Unquoted InvIT units whose NAV is not disclosed are valued at? → Yes (N049).
7. Which banks still maintain IFR after 18 May 2026? → Yes (N054).
8. Valuation frequency of non-HFT FVTPL securities? → **No** (L4).
Also: trading book for market-risk capital since 1 Apr 2024? → Yes (N039–N040).
