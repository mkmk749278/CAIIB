# C07b c2 · independent content review (review_c2)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT (facts, sums, diff against c1 and against the capital chapter taken from C07 c5, coverage, earlier findings, spec, story). The listener half is separate (`listener_C07b_c2.md` and the owner's Gemini run).
Read: `script_class.md` (c2), `script_class_c1.md`, `review_c1.md`, `listener_C07b_c1.md`, `listener_gemini_c1.md`, `../C07/script_class.md` (c6) and `../C07/script_class_c5.md` (old capital chapter N122–N146), `../C07/review_c5.md`, `research/bfm/facts/C5.1-C5.3_C07.md` (F11, F15, F20, F22–F34), `plans_C.md` §C07b, syllabus C2.3 / C5.2, `depth/C.md`, `course/spec/lesson_spec.md`, `research/pedagogy/teaching_method.md` §7, C08 warm-up, `greetings.md`.
Note: the working-tree copy changed during the review (blank lines added between split lines); no spoken text changed.

## Verdict: **ADOPT WITH FIXES** (0 High · 3 Medium · 10 Low)

Every c1 finding is fixed (share-in-AFS contradiction, trading-book link, rule-date line, current-before-old, both dates of the framework, HTM profit route, four speeds, InvIT / REIT bucket, listed vs NAV vs ₹1, 2 % IFR trap, subsidiaries card, greeting), and the capital chapter arrives intact from C07 c5 with review_c5 M1, M4 and H1 handled correctly. Facts and the four sums check out. The Mediums: two chapters now ask the learner nothing (c1's two checks were cut), the AFS debt-vs-share contrast on sale is half-taught, and the lesson has no `numericals.md` / `practice.md` / `map_nodes.md` although its header points to them.

## Tool checks
- `plain_check.py`: 0 to fix. `template_lines.py`: nothing. `sameness.py --lesson C07b`: 0 phrases. No spoken sentence over 25 words.
- Counts match: "two ground rules" (N010–N011), three buckets + drawer (N012–N017), "two things" (N008a), "four speeds" (N042: four items), "four parts" (N071: four items).
- One rule-date line (N073), the coming rules after it (N074). One exam-signal phrase only (N073 "candidates often worry" is not a claim). Good.
- Voice: `voice_lint.py --fresh` fails for the C07 file today (stale); rebuild both lessons' voice files and re-lint before lock (the author is fixing line ids leaking into speech).

## Sums (each redone two ways)
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N004–N005 | ₹4,000 cr × 5 % | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ✓ answers C07 N155 |
| N029–N030 | ₹12,000 cr × 5 % | 12000 × 5 % = 600 | 12000 ÷ 20 = 600 | ✓ |
| N061–N062 | same box L 100 / S 60 | matched 60 × 5 % = 3 | 60 ÷ 20 = 3 | ✓ ₹3 cr |
| N069–N070 | Z1 L 20 / Z2 nil / Z3 S 10 | matched 10 × 100 % = 10 | zones 1–2 and 2–3 have nothing to match, so all matching is Z1–Z3 | ✓ ₹10 cr (horizontal only; the card greys the unmatched ₹10 cr) |
| N088–N089 → C08 | BPV ₹3 lakh, SL ₹1.5 cr | 1,50,00,000 ÷ 3,00,000 = 50 | 3 lakh × 50 = 1.5 cr | ✓ 50 bps (C08 N002–N003 answers it) |

## Fact check (against F-rows; primary texts as cited there)
All correct: demat only, bucket at purchase by plan (F27); SPPI, share and convertible fail, share never HTM (F28); AFS election irrevocable, AFS equity reserve to Capital Reserve on sale (F30); HTM at cost, no 25 % cap, 5 % of opening carrying value without prior RBI approval, exclusions card, profit to P&L then net of tax and statutory reserve to Capital Reserve (F28–F29); AFS at least quarterly into AFS-Reserve; FVTPL at least quarterly into P&L; HFT daily (F30–F31); InvIT / REIT in FVTPL, listed at exchange price, unlisted at disclosed NAV, ₹1 if NAV not disclosed or infrequently traded, from 22 Sep 2026 (F31, F33); reclassification Board + prior RBI, rare (F32); trading book HFT only since 1 Apr 2024 (F26, RBI/2023-24/128); charge for bonds / shares on the trading book, forex / gold bank-wide (card; F26 as corrected after review_c5 H1); Standardised Duration Method, not the Maturity Method; 15 bands, 3 zones (≤ 1 y, 1–3.6 y, > 3.6 y), assumed rise 1.00 → 0.60 % (F22); four components (F23); vertical 5 % (F24); horizontal 40 / 30 / 30 / 40 / 100 (F25); Market Risk Directions 2026 issued 21 Sep 2026, in force 1 Apr 2027, duration method carries on (F22, F26); IFR discontinued 18 May 2026 for commercial banks and LABs, moved below the line to Statutory / General Reserve / P&L balance, still kept by SFBs, PBs, co-operative banks, RRBs (F34).

## Findings

### Medium

**M1 · Chapters 1 and 4 ask the learner nothing; c1's two checks were cut.** c1 had a quick check after the buckets (N041–N043: "AFS bonds fall this quarter, where does the fall go? And an HFT bond?") and an IFR date check (N055–N056: "On 31 Dec 2026, does a commercial bank build IFR?"). c2 drops both. Now chapter 1 (buckets, SPPI, the share exception) has no question at all, and chapter 4 (IFR) is told straight through. lesson_spec Standard style: "One pause check per chapter"; "Each chapter (after the first) opens with one recall question"; teaching_method checklist items 5, 11, 12. The bucket / SPPI choice is confusion point (1) and the IFR old-vs-new is confusion point (5): exactly where the learner should be made to answer.
Fix:
> End of ch 1 (after N024): N024a · "Your turn. The bank buys a convertible bond and plans to keep it till maturity. Which bucket?" [H 3 s] N024b · "F-V-T-P-L. The plan says keep, but a convertible can turn into shares, so it fails S-P-P-I."
> Start of ch 2 or after N042: restore c1's check: "A-F-S bonds fall this quarter. Where does the fall go? And a fall in an H-F-T bond?" → "The A-F-S Reserve; profit is untouched. The H-F-T fall goes straight to profit, the same day."
> End of ch 4 (after N082): N082a · "So, on thirty-one December twenty twenty-six, must a commercial bank build I-F-R? And a Small Finance Bank?" [H 3 s] N082b · "The commercial bank, no. The Small Finance Bank, yes; it still keeps it." (Then N083 can be cut or kept as the trap line.)

**M2 · N024 · AFS on sale taught only for shares.** "When such a share is finally sold, its gain does not go to profit. It goes to the Capital Reserve." The lesson never says what happens when an AFS **bond** is sold: its AFS-Reserve moves to profit and loss (F30, INV25 paras 50–55). Heard alone, N024 invites "AFS sold → Capital Reserve" for every AFS security, and the debt-vs-equity contrast is a natural MCQ. Also "its gain": the whole reserve balance moves, gain or loss.
Fix:
> N024 · "When an A-F-S bond is sold, its reserve moves into profit. But when such a share is sold, its reserve, gain or loss, goes to the Capital Reserve instead."
Card: "AFS bond sold → reserve to P&L · AFS share sold → reserve to Capital Reserve [F30]".

**M3 · No `numericals.md`, `practice.md` or `map_nodes.md` in `course/bfm/C/C07b/`.** The header says "Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`", but the folder has only the script, voice files and reviews; the HTM 5 %, vertical and horizontal sums still sit in C07's c2 `numericals.md` with old line ids. lesson_spec gate: every sum with key presses in `numericals.md`, 5–8 practice questions traced to sources, map nodes matching the module map.
Fix: create the three files for C07b (sums N004–N005, N029–N030, N061–N062, N069–N070, homework N088–N089 with key presses; practice incl. an HTM-exclusion sum, the AFS share vs bond sale, InvIT ₹1, IFR who keeps it, vertical vs horizontal; map nodes "three buckets · SPPI test · four speeds · trading book & capital · IFR removed"), and remove those sums from C07's files (C07 review_c6 L12).

### Low

**L1 · N045 · "Last class ended with a question."** C07 ended on the books / buckets question (C07 N156); the capital question came at the end of its chapter 5 (N146a). Fix: "Near the end of last class, I asked a question. Even with every limit in place…" (pairs with C07 review_c6 L4).

**L2 · N033, N024, N080 · reserves named without meaning.** "Capital Reserve" (said three times), "statutory reserve" and "General Reserve" get no plain line (lesson_spec "No word before its meaning"). The c1 listener also asked why HTM profit goes to the Capital Reserve.
Fix: at N024 first use: "The Capital Reserve is a reserve the bank cannot pay out as dividend." At N033a: "…moved to the Capital Reserve, so a bank cannot sell its keep-bonds just to pay a bigger dividend." "Statutory reserve" can stay on the card ("the share of profit the law makes banks set aside").

**L3 · N031 · exclusions wording.** "when RBI or the government buys back its bonds" mixes two items: RBI buys G-secs in its open market operations (it does not buy back "its" bonds), and the government buys back its own bonds; the downgrade exclusion is for non-SLR (company) bonds only (F29).
Fix: "For example, when the bank sells to RBI in its market operations, when the government buys back its bonds, or when a company bond's rating is cut and the bank sells."

**L4 · N026 · HTM premium / discount.** F28: HTM is carried at cost with any premium or discount spread over the remaining life. Not voiced or carded; a plain MCQ point. Card: "HTM: at cost · premium / discount amortised over remaining life [F28]".

**L5 · N015 / N016 · FVTPL items.** F31 also lists AIFs among FVTPL items; card only: "FVTPL: shares, MF units, AIF units, InvIT / REIT units, anything failing SPPI".

**L6 · N048 · charge scope said only on the card.** Spoken: "For the bonds and shares in that drawer…". The bank-wide forex and gold charge (the corrected fact behind review_c5 H1) is card-only, so a listener never hears it. Optional spoken line: N048b · "Forex and gold are different: their charge already covers the whole bank, not only the drawer."

**L7 · N055 · reason for the bigger short-end shock.** "Short-term yields jump around more" is not in F22; it is the standard reading of the Basel table, so keep it, but add it to F22 as "reason: standard Basel rationale (higher short-rate volatility), not RBI text".

**L8 · N051 · "You may remember that Basel lets banks use their own V-a-R for capital."** Matches C07 N139; same note as C07 review_c6 L7 (Basel 2.5 VaR rule; FRTB uses expected shortfall). No change to the line needed.

**L9 · Greeting · "Welcome back, everyone. Last class we…"** is word for word the opening of B11's greeting (`greetings.md` row B11) and "Welcome back, everyone" also opens A11 and B14. The rest is unique. Consider "Good evening, all. Last class we watched Meera's trading desk; today we open the cupboard…" (check the table).

**L10 · Rule-version card · "Capital Adequacy Directions 2025, Ch IV Sec D (market risk)".** The fact sheet never opened the CA25 PDF (paragraph numbers unverified; "Verify at the freeze" item 1). Leave as is, but the freeze re-stamp must confirm the section reference before the card is drawn.

## Earlier findings: status
| Finding | Status in c2 |
|---|---|
| review_c1 M1 (share fails SPPI yet enters AFS; irrevocable; reserve to Capital Reserve) | Fixed (N019–N024); see M2 for the bond half |
| M2 (trading-book "link back" to nothing) | Fixed: trading book taught here (N045–N047), C07 no longer needs it |
| M3 (no spoken rule date) | Fixed (N073) |
| L1 old 25 % cap before current rule | Fixed (5 % first, N027; cap N032) |
| L2 two dates for one framework | Fixed (N009) |
| L3 HTM profit route | Fixed (N033 and card); reason still missing: L2 |
| L4 non-HFT FVTPL speed | Fixed (N036, N042) |
| L5 InvIT / REIT bucket | Fixed (N037) |
| L6 listed / NAV / ₹1 heard as contradictory | Fixed (N039–N040) |
| L7 2 % IFR trap card | Fixed (N079 card) |
| L8 subsidiaries outside buckets | Fixed (N007 card) |
| L9 greeting / map | "Hello again" gone (but see L9); close twigs now match the five nodes |
| C07 review_c5 M1 (Basel VaR vs India's method) | Fixed (N051–N052) |
| C07 review_c5 M4 (trading book before the charge) | Fixed (N046–N048) |
| C07 review_c5 H1 (forex / gold capital "coming") | Fixed: shown as today's bank-wide rule (card N048); see L6 |
| C07 review_c5 L6 (Maturity Method meaning) | Fixed (N052a) |
| C07 review_c5 L9 ("the charge?") | Fixed (N069a) |
| Listener c1: double opening | Fixed (N003 greeting once, N006 bridge) |
| Listener: "the list is on screen" | Fixed (N031 gives examples; see L3) |
| Listener: why HTM profit to Capital Reserve | Not yet: L2 |
| Listener: "below the line" jargon | Fixed (N081a explains it) |
| Listener: trading-book link jump; InvIT / IFR "news items" jump | Fixed (InvIT inside FVTPL valuation; IFR chapter tied to the buckets, N077) |
| Listener: share in AFS contradiction | Fixed |
| C07 c5 listeners: horizontal "across zones" vs "inside zone one"; "rates on your screen"; zone sum needing the table; options unexplained | Fixed (N063–N068 say "across boxes", same / neighbouring / far zones; nothing read from the screen; N069 data spoken in two lines; N072 explains options) |

## Diff: anything testable lost?
From c1: nothing in content; lost only the two learner checks (M1) and the closing date check (folded into M1). From C07 c5's capital chapter (N122–N146): all carried (capital charge, specific + general, India's method vs Maturity Method, 15 bands, 3 zones and their limits, 1.00–0.60 %, four components, vertical 5 % with sum, horizontal rates with the further-apart logic and sum, rule date, 2027 Directions). The old wrong N146 line is correctly not carried. Card-only items kept: exclusions list, repo not a sale, unrealised AFS gains cannot fund dividends, subsidiaries outside.

## Coverage and question kinds
C2.3 (as placed by the plan): define the buckets and SPPI; who / how much (5 % HTM sales, ₹1 InvIT, Board + RBI for shifts); exception (share into AFS; IFR still kept by SFBs etc.); compare the four speeds; old-vs-new traps (25 % cap, HFT + AFS, 2 % IFR, April shifting). C5.2 capital: method, zones, vertical vs horizontal, calculate both disallowances, "which method for market-risk capital". Depth checklist C.md §C2.3 items for this lesson (demat-only, old-vs-new split) covered. Exam evidence in the plan (disallowances Dec 2025; "which method" Dec 2023) answered.

## Story and chain
- South Bank; Meera's bonds in the HFT drawer (N017a, N041a); homework back on Meera's desk (N088). Consistent with C07 and C08.
- C07 → C07b: homework ₹200 cr with PDs outside the cap (N004–N005); greeting picks up C07's goodbye ("buckets", "cupboard"); capital hand-off wording: L1.
- C07b → C08: homework 50 bps answered at C08 N002–N003 ("Farhan in Mid-Office, not Meera, watches that trigger"); preview N090 (exporter and bank, same rupee, opposite sides) matches C08 N008–N009; goodbye "next class, the bank starts using derivatives" matches C08 N001.

## Examiner (8 questions; can C07b answer them?)
1. Is there a ceiling on HTM as a share of investments today? → Yes (N032).
2. Opening HTM ₹8,000 cr; sales ₹350 cr, of which ₹100 cr to RBI in OMO. Prior approval needed? (counted ₹250 cr < ₹400 cr → no) → Yes (N027–N031).
3. Where does the valuation gain on an AFS bond go each quarter, and where does its reserve go when the bond is sold? → First half yes (N034); second half **no** (M2).
4. A non-trading share designated AFS is sold: where does its reserve go? → Yes (N024).
5. Valuation frequency of non-HFT FVTPL? → Yes (N036).
6. Unlisted InvIT units with no NAV declared are valued at? → Yes (N040).
7. Which method do Indian banks use for market-risk capital, and what is the horizontal disallowance between zones 1 and 3? → Yes (N052, N067).
8. After 18 May 2026, which banks still keep IFR? → Yes (N082).
