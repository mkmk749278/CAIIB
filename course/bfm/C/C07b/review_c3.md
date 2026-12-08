# C07b c8 · independent content review (review_c3)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT (facts, sums, diff against c5.1, coverage, spec, the wording the restructure introduced, support files). The listener half is separate.
Read: `script_class.md` (c8), `script_class_c5.md` (c5.1), `review_c2.md`, `research/bfm/facts/C5.1-C5.3_C07.md` (F11, F15, F20, F22–F34), `course/spec/lesson_spec.md` ("Plain words", "Heard, not read" incl. "Exam-cards segment"), `plans_C.md` §C07b, `C08/script_class.md` N001–N011, `numericals.md`, `practice.md`, `map_nodes.md`, `narration_C07b_c8.txt`, `voice_class.md`, `coverage.csv` (C2.3, C5.2), `course_plan.md` (B07 row), `greetings.md`, C07 c11.1 (Primary Dealers card).
Primary text checked on the web this time: the 22 Sep 2026 InvIT / REIT amendment (Commercial Banks Third Amendment Directions 2026, inserting INV25 paras 84A–84B; same text for LABs, SFBs, PBs, AIFIs).

## Verdict: **ADOPT WITH FIXES** (0 High · 3 Medium · 9 Low)

The restructure keeps every fact correct and every sum right, and the story now runs cleanly: arrival (broker homework) → three buckets and SPPI → speeds and destinations, with the HTM limit, the HTM profit route and the long-term AFS share each sitting with their own bucket → the April answer with its reason → trading book and capital → four labelled exam cards → recall → homework. The exam-cards segment follows the spec (labelled, standalone, rule date opens it). Nothing testable from c5.1 is lost except the spoken meaning of the two disallowances (M2). The Mediums: the new "pushed, rather than choosing" framing of excluded HTM sales is a wrong rule of thumb (M1); vertical / horizontal reach the learner only as figures on a card with no meaning (M2); and the three support files carry c5 line ids, and practice still tests figures the script no longer speaks (M3).

## Tool checks
- `plain_check.py script_class.md`: 0 to fix. `template_lines.py`: nothing. `sameness.py --lesson C07b`: 0 phrases.
- No spoken line over 25 words (N001 is 26 only with the `[warmly]` tag; 25 without).
- Counts match: "two things" (N012), three buckets + drawer (N017–N023), "two parts" (N088), Card one–four (N082, N085, N087, N093), "three things" in the recall (N101 → N103–N106).
- `narration_C07b_c8.txt` and `voice_class.md` parse every line (N089 and N090 present despite the blank line before the N089 cue; see L5). Greeting / goodbye unique in `greetings.md`; C08 N001 picks up the goodbye.

## Sums (each redone two ways)
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N003–N004 | ₹4,000 cr × 5 % | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ✓ ₹200 cr (answers C07's homework) |
| N039–N040 | ₹12,000 cr × 5 % | 12000 × 5 % = 600 | 12000 ÷ 20 = 600 | ✓ ₹600 cr |
| N107–N109 → C08 | ₹8,000 cr × 5 % − ₹300 cr | 8000 × 5 % = 400; 400 − 300 = 100 | 8000 ÷ 20 = 400; − 300 = 100 | ✓ ₹100 cr; C08 N002–N003 states the same question and answer |
| N046–N049 | ₹10 cr HTM gain route | no figure split is spoken (tax, then Statutory Reserve, rest to Capital Reserve) | — | ✓ no arithmetic to go wrong |

## Fact check of the points the brief named
- **HTM profit route (N045–N050):** "counts in this year's profit, taxed, part to the Statutory Reserve, rest to the Capital Reserve, kept from dividends" matches F29 (INV25 paras 69–72, FAQ 25: P&L, then below the line, net of tax and statutory reserve, to Capital Reserve). Correct. "The law makes every bank set aside a share of its profit" is fine for a commercial-bank audience (BR Act s. 17; RBI's 25 % transfer).
- **Long-term AFS share (N055–N059):** "RBI lets it choose AFS on the day it buys … can never be undone … gain or loss to the Capital Reserve, not profit" matches F30 (INV25 paras 38–39, 50–55: irrevocable election at initial recognition for equity not held for trading; AFS equity reserve to Capital Reserve on sale; AFS debt reserve to P&L, N054). Correct; one wording nuance in L3.
- **Excluded HTM sales (N043–N044):** examples are on the F29 list, but the "pushed, rather than choosing" framing is not the rule: see M1.
- **Forex and gold (N085–N086):** bank-wide charge is today's rule (F26, CA25; already so before MR26). Correct; "against every position" slightly overstates: L4.
- **InvIT / REIT (N082–N084):** confirmed against the primary text (para 84A/84B): quoted units valued as quoted securities; unquoted at the NAV the trust discloses; ₹1 where the trust fails to compute and disclose NAV as SEBI's 2014 Regulations require, and "such treatment shall also apply to units classified as infrequently traded" under those Regulations; in force from the date of issue (22 Sep 2026). N083–N084 and the card are correct. Units sit in FVTPL (F31). Correct.
- **IFR (N093–N100):** discontinued from 18 May 2026 for commercial banks and Local Area Banks; balance moves below the line to Statutory Reserve / General Reserve / P&L balance; SFBs, PBs, UCBs, RCBs, RRBs keep it (F34). N095–N097 and N099–N100 correct. One base wording issue: L6.
- **2027 Market Risk Directions (N091–N092):** issued 21 Sep 2026, effective 1 Apr 2027, duration method carries on (F22, F26; MR26 para 49, Tables 3–4; CA25 repealed only from 1 Apr 2027). Correct, said after the current rule. N092 repeats the cut-off date: L1.
- Everything else: demat only and bucket at purchase by plan (F27); SPPI, share and convertible fail, share never HTM, most shares FVTPL (F28, F31); HTM at cost, 5 % of opening carrying value without prior RBI approval, no 25 % cap today (F28–F29); AFS at least quarterly to AFS Reserve, FVTPL at least quarterly to profit, HFT daily (F30–F31); reclassification Board + prior RBI, rare (F32); trading book = HFT only since 1 Apr 2024, "HFT + AFS" old (F26, RBI/2023-24/128); specific + general (F15, F23); Standardised Duration Method, not the Maturity Method (F22). All correct.

## Findings

### Medium

**M1 · N043–N044 · "pushed, rather than choosing" is a wrong rule of thumb for the excluded sales.** Of F29's seven exclusions, sales to RBI in its open market operations and into government buybacks / switches are voluntary tenders (the bank chooses to offer), and an issuer call is the issuer's choice, not a push on the bank. Meanwhile the one sale a learner will most naturally call "pushed", selling HTM bonds because the bank is short of cash, **is counted** in the 5 %. A learner applying "pushed = not counted" gets the liquidity-sale MCQ wrong. Also "RBI … buying bonds back" repeats review_c2 L3: RBI does not buy back; it buys in the market. And the downgrade / default exclusion is for non-SLR (company) bonds only (F29; INV25 paras 69–72).
Fix (two lines, still plain):
> N043 · "A few sales are not counted in the five per cent. They are sales that answer RBI, the government or the bond's issuer, or that follow real trouble with a company bond."
> N044 · "For example, selling to RBI when it buys in the market, a government buyback, or a sale after a company bond's rating is cut. A sale because the bank needs cash still counts."
Card unchanged (it already lists all seven and "repo is not a sale").

**M2 · N087–N090 · the meaning of vertical and horizontal disallowance is no longer taught anywhere in C07b; the card shows the words bare.** c5.1 spoke the skeleton (c5 N081–N082: where a long and a short cancel, a slice of capital is still kept; inside one band 5 %, the vertical disallowance; across bands the horizontal, growing with distance). c8 speaks only "fifteen time bands in three zones, with their figures, are in … Module B and in your notes" (N090), and the N090 card reads "vertical 5 % · horizontal 40 / 30 / 30 / 40 / 100" with no "same band" label (c5's card had it), and no zone limits (c5's "≤ 1 yr · 1–3.6 yrs · > 3.6 yrs" card is gone).
Coverage judgement: leaving the **figures and sums** to a screen card and to B07 is acceptable for C5.2, because `coverage.csv` maps C5.2 to C07; C07b; B07 with the note "duration-method sums in B07", `course_plan.md`'s B07 row commits to the full method (15 bands, 3 zones, vertical 5 %, horizontal 40 / 30 / 30 / 40 / 100, net position), and B07 comes before C07b in course order, so the card is a recall. Two conditions: (a) B07 is not written yet, so C5.2 coverage stays conditional until B07 locks with those items (keep the note in `coverage.csv`; the Module A session should add it to the B07 hand-off in `course/bfm/B/STATUS.md` if not already there); (b) C07b must not put terms on screen whose meaning the learner never hears ("No word before its meaning"), and "which disallowance applies within one time band?" is a one-line exam fact (Dec 2025 evidence in the plan).
Fix (card three gets one plain spoken line; figures stay on screen):
> after N090 · N090a · "One idea to carry: where a long and a short cancel, a little capital is still kept, five per cent inside one band, and more across bands, the further apart they are."
> N090 card: "15 bands · 3 zones (≤ 1 yr · 1–3.6 yrs · > 3.6 yrs) · vertical 5 % (same band) · horizontal 40 / 30 / 30 / 40 / 100 (across bands / zones)" [F22, F24, F25].
If the author judges "long and short" too heavy for a card segment (the listener reviews flagged it), the minimum is the card labels "(same band)" / "(across bands)" plus N090a without the word "long": "where buying and selling in the same band cancel, five per cent of capital is still kept; across bands, more."

**M3 · `numericals.md`, `practice.md`, `map_nodes.md` do not match c8.**
- `numericals.md`: header still says "c5 … recalls the method's skeleton only (N077–N082)" (c8 has no such lines); Sum 1 cites N006–N007 (now N003–N004), Sum 2 N038–N039 (now N039–N040), Sum 6 N098–N100 (now N107–N109). Values are all right.
- `practice.md`: Q4 (vertical 5 %, basis risk) and Q5 (three-zone horizontal sum) test material c8 does not speak; "basis risk" is never taught in C07b. Q1–Q3, Q6–Q7 match.
- `map_nodes.md`: every N-id is a c5 id (N011, N022, N030, N057, N058, N082, N089); node 7 "IFR removed" and node 4/5 are never placed with an `M:` cue in c8 (only the root, "SPPI test" at N030 and "trading book & capital" at N089 are), yet the close lights "speeds", "destinations".
Fix: re-id all three files to c8; in `practice.md` mark Q4–Q5 "recall of B07" (or move them to B07's practice when it is written) and add one c8 question on excluded sales after M1 ("Which HTM sale counts in the 5 %? (a) to RBI in OMO (b) GoI buyback (c) sale to raise cash (d) company bond after a downgrade" → c) and one on the HTM profit route; in `map_nodes.md` cite c8 ids and add `M:` node cues in the script at N016 ("three buckets"), N062 ("speeds"), N071 ("destinations"), N100 ("IFR removed").

### Low

**L1 · N092 · rule date said twice.** N081 gives 31 Dec 2026; N092 repeats "your exam's cut-off of thirty-one December twenty twenty-six" (spec: one rule date, said once). Fix: "They start after your exam's cut-off, and they keep this same method anyway."

**L2 · N088 · "general market risk" not glossed in speech.** Specific gets "one issuer's own trouble"; general gets nothing (c5.1 said "or a whole-market move"). Fix: "…one for specific risk, one issuer's own trouble, and one for general market risk, a move in the whole market."

**L3 · N056 · "means to keep a share for years".** The election is for equity "not held for trading" (F30); "for years" adds a holding-period idea the rule does not have. Fix: "But if the bank does not mean to trade a share, RBI lets it choose A-F-S on the day it buys."

**L4 · N086 · "capital against every position in the whole bank".** The forex / gold charge is on the bank's net open position (F26: 9 % of overall NOP under MR26; today's CA25 likewise on the open position), not on each gross position. Fix: "So for forex and gold, RBI asks for capital on the open positions of the whole bank, not just the trading drawer."

**L5 · N089–N090 cues out of order.** The cue under N089 (after a blank line) shows the horizontal card, which belongs with N090's combined card; the c5 card "India: Standardised Duration Method ✓ · Maturity Method ✗" [F22] is gone. Fix: N089 cue → `> 1 C: card "India: Standardised Duration Method ✓ · Maturity Method ✗" [F22]`, no blank line before it; drop the separate horizontal card (it is inside N090's card, as revised in M2); keep `2 M: node "trading book & capital"`.

**L6 · N094 · IFR base.** "a cushion for falls in A-F-S and H-F-T bonds" is the 2018 wording; under the 2024 framework IFR was built on the AFS and FVTPL (including HFT) portfolio. Fix: "…as a cushion for falls in A-F-S and F-V-T-P-L investments." (or "in the bonds whose prices it checks").

**L7 · N074 · "capital" without a plain meaning.** Spec "No word before its meaning" names capital explicitly. Fix: "The bank's own capital, the owners' money that stands behind every loss."

**L8 · Lost card-only items (cue sheet).** c8 drops c5's cards for: N004 keys "4000 × 5 % = 200" and "Primary Dealers outside the cap" (taught in C07 N158, so only the keys matter); N047–N049 "→ (net of tax & Statutory Reserve) → Capital Reserve" [F29]; N097 "Still keep IFR: Small Finance, Payments, co-operative, Regional Rural Banks" [F34]. Restore the three cues (no spoken change).

**L9 · Close cue mismatch (N104–N106).** N105 (destinations) lights "trading book & capital"; N106 (trading book) lights "destinations". Swap: N104 → "three buckets · speeds", N105 → "destinations", N106 → "trading book & capital".

## Diff: every testable point in c5.1, and where it is in c8
| c5.1 point | c8 |
|---|---|
| April shifting trap; April = start of FY | N007–N009, N066–N071 ✓ (now with the reason, N067–N069) |
| Broker 5 % cap sum | N003–N004 ✓ (PD exemption in C07; keys card lost, L8) |
| Investments = bonds, shares, MF units; subsidiaries outside | N010–N011 + card ✓ |
| Framework since 1 Apr 2024; Investment Portfolio Directions 2025 | N013 ✓ |
| Demat only; bucket recorded at purchase, by plan | N014–N016 ✓ |
| HTM / AFS / FVTPL / HFT drawer, meanings | N017–N023 ✓ ("through profit and loss" now explained, N021) |
| SPPI full form and question; bond passes, share fails; share never HTM, usually FVTPL | N024–N028 ✓ |
| Convertible fails → FVTPL | N029–N030 ✓ |
| HTM at cost, changes not booked | N032–N033 ✓ |
| HTM 5 % of opening carrying value, without RBI approval; sum ₹600 cr | N034–N040 ✓ |
| No cap today; 25 % old | N041–N042 ✓ |
| Excluded sales (examples; full list on card) | N043–N044 ✓, wording M1 |
| HTM profit → P&L, tax, Statutory Reserve, Capital Reserve | N045–N050 ✓ (with ₹10 cr example and "kept from dividends") |
| AFS quarterly → AFS Reserve; bond sold → profit | N051–N054 ✓ |
| Long-term share into AFS, irrevocable, reserve → Capital Reserve | N055–N059 ✓ (L3) |
| FVTPL at least quarterly → profit; HFT daily → profit | N060–N063 ✓ |
| AFS vs HFT fall check | N064–N065 ✓ |
| Reclassification: Board + prior RBI, rare | N071 ✓ |
| InvIT / REIT: FVTPL; listed / NAV / ₹1; Sep 2026 | N082–N084 ✓ (verified in primary text) |
| Trading book = HFT only since 1 Apr 2024; HFT + AFS old | N076–N077 ✓ |
| Capital charge for market risk | N078 ✓ |
| Forex and gold bank-wide | N085–N086 ✓ (now spoken; L4) |
| Specific + general, two parts | N088 ✓ (L2) |
| Standardised Duration Method; Maturity Method not used | N089 ✓ |
| 15 bands, 3 zones | N090 ✓ spoken; zone limits lost from the card (M2) |
| Long / short cancel → slice kept; vertical 5 % inside a band; horizontal across bands, grows with distance | **spoken meaning lost**; figures card-only (M2) |
| IFR built from profits; discontinued 18 May 2026, commercial banks and LABs; moved below the line; SFB / PB / co-op / RRB keep it; check | N093–N100 ✓ |
| Rule date 31 Dec 2026; MR26 coming 1 Apr 2027, method kept | N081, N091–N092 ✓ (L1) |
| Homework ₹100 cr headroom | N107–N109 ✓; C08 N002–N003 answers it |

## Coverage and question kinds
C2.3 (as placed): define buckets and SPPI; who / how much (5 % HTM sales and its base, ₹1 InvIT, Board + RBI for moves); exceptions (share into AFS; excluded sales; IFR still kept by SFBs etc.); compare speeds and destinations; old-vs-new traps (25 % cap, April shifting, HFT + AFS, IFR for commercial banks). All answerable. C5.2: method name, trading book scope, forex / gold scope, specific vs general: answerable; vertical vs horizontal: answerable only from the screen card until M2 is fixed; disallowance sums: B07 (conditional, M2).

## Story and chain
- C07 → C07b: greeting picks up C07's "bond cupboard" goodbye; homework ₹200 cr; Meera's noon loss (N063) matches C07's story; capital turn (N072–N075) no longer leans on C07's closing question.
- C07b → C08: homework ₹100 cr answered at C08 N002–N003 with the same figures; goodbye "next class, the bank starts using derivatives" matches C08 N001.
