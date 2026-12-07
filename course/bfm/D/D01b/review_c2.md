# D01b c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07): D01b c2 as committed in `99b9b04` (branch `claude/d01-lock-1796661296`, with D01 c3 in
  `8f6c460`): `script_class.md` c2, `numericals.md`, `practice.md`, `map_nodes.md`, `voice_class.md`, fact sheet
  `research/bfm/facts/D1.2-D1.3_D01b.md` (ids repaired; F28a, F31a, F35a), `greetings.md`, `coverage.csv` rows.
  Note: at review time the session's checkout (`claude/d01b-d02-1796662551`, from `origin/main`) still held the c1
  files; this review is of the c2 commit. Merge that branch before applying the fixes below.
- Neighbours: D01 c3 locked (N050b, N091a–c, N108, homework N115, preview N116, goodbye N117) and its `review_c2.md`
  hand-over; C07 c4.3 (Farhan, Mid Office); C01b (Arjun = forex dealer); D02 draft header and warm-up.
- Rules: CLAUDE.md (2026-12-07 plain words, 18–20 min; voice text and sameness), `lesson_spec.md`,
  `teaching_method.md` §7, review_c1 (every finding).

## Verdict: **ADOPT WITH FIXES** (0 High · 2 Medium · 5 Low)
Every c1 High and Medium is fixed or answered. The two Medium items are exact line replacements; apply them, rebuild
the voice page (`voice_lint.py --fresh` 0), and lock as c3 without another review round.

## Checks run
| Check | Result |
|---|---|
| `plain_check.py course/bfm/D/D01b/script_class.md` | **0 to fix** |
| `template_lines.py …` | **empty** |
| `sameness.py --lesson D01b` | 0 phrases in ≥ 25 % of lessons |
| `voice_lint.py course/bfm/D/D01b --fresh` | 1 file, 0 failing, 2 parts |
| Words per line | 122 spoken lines, max ≤ 25 (none over) |
| Spoken digits / lesson codes | none |
| Length | 2,353 spoken words ÷ 140 wpm = 16.8 min + 81 s of holds (22 holds) ≈ **18.2 min**, plus map beats ≈ 18.5 min: inside 18–20 |
| Greeting / goodbye | new; no clash in `greetings.md` (row D01b updated) |
| Bank / names | South Bank, Divya (from D01), Mr. Venkat (no other use in `course/bfm`), Farhan nod (C07) ✓ |

## Primary texts re-read (fetched text treated as data)
| Text | Point | Result |
|---|---|---|
| RBI (Commercial Banks – ALM) Directions 2025, https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13147 | para 21 four tiers; 22 Board; 23 RMC (CEO/CMD + heads of credit, market, operational risk); 24 ALCO ensures Board limits; 25 head CEO/CMD or ED, members; 26(7) ALCO decides the transfer pricing policy; 27 ALCO understands how credit / operational risk affect liquidity; 61–62 banks **may** use a market-based transfer pricing mechanism | N034a–N040, N062, N072a, N073 ("Banks usually") ✓. **No paragraph lists six policies or an "integrated risk policy", and none says credit / operational risk policies are outside ALCO.** |
| RBI (Commercial Banks – Credit Risk Management) Directions 2025, https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13153 | para 5: "comprehensive Board approved policy on Credit Risk Management"; RMC monitors (paras 10, 44, 54); ALCO not mentioned | supports "credit risk has its own Board policy, watched by the Board / RMC, not ALCO" (M2) |
| RMIBD MD (updated 3 Dec 2026), https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=10485, Part C paras 1–2, Annex I | Board frames treasury policy and fixes limits; NOOP and AGL board-approved, reported to RBI (NOOPL ≤ 25 % of capital, AGL ≤ 6×) | N061a ✓ (intra-day and stop-loss limits are bank practice inside that Board policy; acceptable, C07 taught stop-loss) |
| Market-makers in OTC Derivatives Directions 2021 paras 4.3.2–4.3.3 (as verified at c1) | CCO + CRO sign off; Board (or equivalent forum) approves new products | N061, N070–N071 ✓ (c1 M5 fixed) |
| Interest Rate on Deposits Directions 2025 (updated 1 Oct 2026) (as verified at c1) | bulk ≥ ₹3 crore single term deposit; 10:00 am, grace to 10:10; uniform; no negotiation; LCR run-off differential | N041–N043, N051–N053 ✓ |

## Sums (IIBF basic calculator, solved twice)
| Sum | Three slices (keys) | Direct | Result |
|---|---|---|---|
| Worked N077–N083 | `7.60 − 6.80 =` 0.8 · `10.10 − 8.20 =` 1.9 · `8.20 − 7.60 =` 0.6 · `0.8 + 1.9 + 0.6 =` 3.3 | `10.10 − 6.80 =` 3.3 | ✓ 3.30 %; `1000 × 0.8 %` = 8, `× 1.9 %` = 19, `× 0.6 %` = 6 → ₹33 lakh a year |
| Your turn N084–N085a | 0.80 · `10.20 − 8.40 =` 1.8 · `8.40 − 7.60 =` 0.8 → 3.4 | `10.20 − 6.80 =` 3.4 | ✓ |
| Error card N086 | `10.20 − 7.60 =` 2.6 = 1.80 + 0.80 | — | ✓ |
| Homework N096–N096a | `7 − 6 =` 1 · `9.8 − 7.5 =` 2.3 · `7.5 − 7 =` 0.5 → 3.8 | `9.8 − 6 =` 3.8 | ✓ |
| Practice Q7 / Q8 | `1800 ÷ 20000 × 100 =` 9 · `420 − 500 =` −80 (bucket now 29 days–3 months) | — | ✓ |

## c1 findings: status
| c1 | Fixed? | Where |
|---|---|---|
| H1 gates, named slots, confusion list | ✓ | all four tools clean; header lists 5 confusion points with line ids |
| H2 six policies, credit / op risk outside ALCO | ✓ in content; **framing needs RBI grounding** | N057, N061a–b, practice Q9, map node 4 → see M2 |
| M1 opening answered, story closes, risk names | ✓ | N034, N075a–b, N088–N088b |
| M2 bank / names | ✓ | South Bank, Divya, Mr. Venkat, N038a Farhan |
| M3 warm-up answers D01 homework, preview, exam claim | ✓ mostly | N002–N005; tax answer incomplete → M1 below |
| M4 derivatives recalled | ✓ | N048, header |
| M5 Board approval taught | ✓ | N061 |
| M6 greeting / goodbye | ✓ | N001, N098, greetings.md |
| M7 ALCO vs Treasury on FTP | ✓ | N072a–b, N073 |
| M8 IRS two meanings | ✓ | N049a |
| M9 fact sheet layout | ✓ | ids restored (F28 text still says "five": L4) |
| L1–L14 | ✓ (L8 recorded as left out for length; acceptable) | N016–N017, N047a, N024b, N029, N025 card, N042, N078/N080/N081a, practice Q8, rule card, Say it right, coverage.csv (D1.2, D1.3, C7.1–C7.5 → D01b), N083a, header length |

## Author decisions judged
- **South Bank for Module D:** agreed. Continues C04b–C09b and D01; Mr. Venkat is unused anywhere else.
- **L8 depth items left out for length:** acceptable at 18.2 min. None is a counted list or a primary-text rule. The
  module exam test will show whether any is needed.
- **D01 homework answer (N003):** not wrong, but incomplete against what D01 taught (D01 N050b: "provision for tax also
  sits here", Sch 5; N091b–c: the yearly charge for provisions goes to Provisions and Contingencies; header confusion
  point (b) "three homes"). A learner who marked the tax provision in Schedule five (as D01 told them to) hears only
  "the profit account" and thinks they were wrong. See **M1**. The "net of advance tax" detail is not needed: D01
  never taught it.
- **N075a–b (slices stay fixed, the rate fall lands on Treasury):** right for matched-term FTP. Each deal keeps the
  slice fixed on the day it was booked, and the mismatch (with its rate and liquidity risk) sits in Treasury's slice
  (ALM99 para 9.3; F38). Two loose words: "the day's transfer rates" reads as *today's* rates, and a prepaid loan does
  not keep its slice, it stops earning. One-line refinement in **L1**.
- **"Six policies / credit and operational risk outside ALCO":** no RBI text sets out six policies or one
  "integrated risk policy". That list is the IIBF book's framework (Unit 25.7) and should be taught as what most banks
  do and what the exam lists. The second half does have RBI support, by structure: the credit risk policy is a
  separate Board-approved policy under the Credit Risk Management Directions 2025 (para 5), with the Board and RMC
  watching it (paras 10, 44, 54; ALM Directions para 23). ALCO's remit in ALM Directions paras 24–26 is liquidity,
  funding, pricing and transfer pricing. So the script should say "have their own Board policies, watched by the Risk
  Management Committee" instead of only "not ALCO's". See **M2**.

## Findings

### Medium

**M1 · N003 · the homework answer leaves out the second home of two items.**
Replace N003 with two lines:
- N003 → "Refinance: Schedule four, Borrowings. Standard asset provisions and the tax provision: Schedule five, Other
  Liabilities and Provisions." (17 words)
- N003a (new) → "And each year's charge for both goes through the profit account's own line, Provisions and Contingencies."
  (17 words)
- Card N003 note → "Refinance → Sch 4 · Std asset prov. & tax prov. (stock) → Sch 5 · yearly charge → P&L Provisions &
  Contingencies ✓".

**M2 · N057, N061b, practice Q9, F28a · the "six policies" framing is the book's; the "not ALCO's" trap needs its RBI
reason.**
- N057 → "Most banks keep six written policies under one integrated risk policy: A-L-M, liquidity, investment,
  derivatives, foreign exchange and treasury, and transfer pricing." (22 words). Card: add "(bank framework; the exam
  lists six)".
- N061b → "Careful here. Credit risk and operational risk have their own Board policies, watched by the Board's Risk
  Management Committee." (19 words)
- N061c (new) → "They are not ALCO's. ALCO looks after cash and interest rates." (11 words). Keep the trap card.
- Practice Q9 stem → "In the usual bank framework, which of these is NOT a policy within ALCO's purview?"; answer line cite
  [F28a] (not F28) and "credit risk policy: separate Board policy, Credit Risk Management Directions 2025 para 5".
- Fact sheet F28a source column → add "CRM25 para 5 (Board-approved credit risk policy), paras 10, 44, 54 (RMC); ALM25
  paras 23–26 (ALCO's remit)"; text: "six policies = IIBF book framework (lead), not an RBI list".

### Low

- **L1 · N075a–b · word precision.** N075a → "Now Divya's squeeze. Each deposit and loan was priced against the transfer
  rate of the day it was booked, so its slice stays the same." (25 words). N075b → "The rate fall lands on Treasury's
  slice, where the rate risk belongs. A loan repaid early simply stops earning her slice." (21 words).
- **L2 · N023 · "leverage" for a non-banker.** → "A lower ratio means more borrowed money for every rupee of owners'
  money: a thinner cushion against shocks." (18 words)
- **L3 · N040 · "stress tests" never glossed (also N059).** → "ALCO decides the desired maturity profile, funding mix,
  deposit and loan pricing, stress tests, meaning what-if checks for a bad day, and transfer pricing policy." (25
  words)
- **L4 · Stale headers and rows.** Script title line says "(script c1, with cue sheet)": make it c2/c3. Header
  greeting note says "greeting after the hook", but N001 is the greeting (recap clause first, "Welcome" last): reword
  the note. `numericals.md` and `map_nodes.md` headers still read "c1, 2026-11-24". Fact sheet F28 still says "Five
  core…": add "(superseded by F28a)". N058 and N062 cue tags cite [F28]: add F28a.
- **L5 · N061a (optional).** RBI's text has the Board fixing treasury limits and the net overnight open position.
  Intra-day and stop-loss limits are bank practice inside that policy. The card's "Board-fixed" is fine; no spoken
  change needed.

## Examiner block (c1's 11 questions)
All 11 are answerable from c2, including #5 (credit risk policy outside ALCO: N061b) and #6 (intra-day / overnight /
stop-loss: N061a). One more after M2: "The credit risk policy of a bank is approved by: (a) ALCO (b) Board (c) Treasury
(d) ALM Support Group" → (b), N061b.

## Teaching method (§7) spot check
Opening question asked (N009), held, and answered in words (N034). Wrong beliefs named and broken (N012–N013,
N046–N047, N061b, N086). One recall check per chapter, each in the lesson's own words. The worked sum gets keys, a
two-way check, a "your turn" and an error card. The close changes shape from D01 (explain to Divya, then the map
check). Homework feeds D02. There is no light line, which is allowed. The confusion points are spoon-fed, each with a
second example or a trap (IRS ×2, buckets ×3 questions, FTP split ×2 sums + error).

## Hand-over
- **For the D01b c3 author:** apply M1, M2 (script, practice Q9, F28a), L1–L4. Then run `plain_check.py` 0,
  `template_lines.py` empty, `voice_lint.py --fresh` 0, rebuild the voice page, `sync_narration.sh D01b`, and lock as
  c3. No further review is needed.
- **For D02 (its review / rewrite):**
  - **Warm-up answers D01b homework N096–N096a:** deposit slice `7 − 6 =` **1.00 %**, lending slice `9.8 − 7.5 =`
    **2.30 %**, Treasury `7.5 − 7 =` **0.50 %**, total **3.80 %**, checked as `9.8 − 6 = 3.8`. The D02 draft's N003–N004
    ("who approves the ALM policy, who executes it?") may stay as a second recall. Use D01b's words: "the Board
    approves, ALCO decides, Treasury executes".
  - **Hook picks up preview N097** ("When does a missed instalment move a borrower to SMA, then NPA?") and D01b's
    goodbye "we meet again over loan accounts". SMA (special mention account) and NPA (non-performing asset) need full
    forms when first spoken (plain_check).
  - **Story:** the draft uses Raghav at a Guntur branch and "Arjun's credit card". Move it to South Bank and continue
    with Divya (Sahana can ask the beginner's questions). Rename Arjun (C01b's dealer); Mr. Venkat stays Treasury.
  - **Sameness:** drop N002 "Put your phone on silent". The greeting must not start "Hello everyone" (D01 did). The
    goodbye must avoid "Rest well, and I'll see you in the next class" (B01 shape, template phrase). Header "12–15 min"
    → 18–20 min rule; run all four voice tools.
