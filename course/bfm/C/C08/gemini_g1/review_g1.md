# C08 · Gemini draft g1 · independent content review (review_g1)

Reviewer: fresh agent session, 2026-12-08. Content only (facts, coverage, chain, spec, content diff with our locked C08 c3.1).
Flow and clarity are judged separately by the blind listener review.
Files read: `gemini_g1/script_class.md` (150 spoken lines, 2,926 spoken words), `numericals.md`, `practice.md`,
`map_nodes.md`, `self_check.md`; fact sheet `research/bfm/facts/C6.1-C6.3_C08.md` (F1–F30); `plans_C.md` §C08;
`tools/gemini/skills/caiib-lesson-narration/SKILL.md`; `course/spec/lesson_spec.md`; our `C08/script_class.md` c3.1;
C07b close and C08b warm-up; `course/bfm/greetings.md`.

## Verdict: ADOPT WITH FIXES (1 High · 7 Medium · 12 Low)

No spoken rule, number or date contradicts its fact-sheet row. Every sum is right, checked two ways. The chain to C07b and
C08b holds. The one High is a teaching gap, not a wrong fact: the exporter's futures hedge ends on "a net loss of
₹7,500" and the lesson never says the receivable gained the same amount. A learner could get a hedge-outcome case
question wrong because of it. The Mediums are spec items (short / long never explained, a named character makes the
mistake, the goodbye echoes three old goodbyes, checks that repeat lines said seconds earlier) and two book-check items
our c3 has and this draft lacks (basis by name; OTC vs exchange "bank margin / mostly delivery-hedging vs mostly
cash-trading").

## 1. Facts (spoken lines against the sheet)

All checked against the cited row; correct unless listed below.
- N012–N017 definition, no stand-alone value, underlyings incl. credit rating and commodities, RBI Act s. 45U(a), SC(R)A
  s. 2(ac) [F1, F2] ✓. N018–N021 three purposes [F4] ✓. N022–N024 market risk only; legal → standard agreements,
  operational → internal controls [F5] ✓.
- N025–N033 market-maker vs user; IRD makers incl. five AIFIs; FX makers AD Cat-I and AD Cat-III SPDs; RBI neither;
  non-retail ₹500 cr net worth OR ₹1,000 cr turnover; resident retail = hedging only [F6–F9] ✓. ("Neither" is our
  inference on the sheet too; our c3 says the same.)
- N040 OTC includes ETP deals [F10] ✓. N041–N045 OTC customised, bilateral risk; exchange standard, CCP novation [F11] ✓.
  N047–N051 IM + ELM, daily M2M in cash T+1, funding cost [F12] ✓.
- N067–N078 FX forward > 2 business days, binding [F17]; FX swap near + reverse far leg [F18]; FX future binding,
  linear [F19]; NSE 29 Aug 2008 [F20]; 7 pairs (4 INR + 3 cross), up to 12 months [F21]; lot USD 1,000, tick ₹0.0025,
  cash in INR, FBIL Reference Rate, final cash T+2 [F22]; convergence [F23] ✓.
- N091–N095 IRF incl. money-market futures; Jun 2003; Jan 2014 cash-settled 10-yr; Jun 2015 6-yr and 13-yr; lot ₹2 lakh =
  2,000 × ₹100 [F26–F28] ✓. N098–N101 short IRF to hedge [F30] ✓.
- Exam cards: N115 ETCD for hedging, offset vs OTC within NOPL [F13] ✓; N116–N119 USD 5 m from 10 Oct 2026, separately
  across all ADs (OTC) and across all exchanges (ETCD), valid exposure must exist, old USD 100 m [F15] ✓; N120 no
  rebooking, rollover allowed [F16] ✓; N121–N126 membership four norms, CCB replacing 10 % CRAR, else client, prop /
  client separate [F14] ✓; N127–N130 bond forwards eff. 2 May 2025, dated G-secs, no T-Bills, non-retail users, covered
  short, CCIL or other approved clearer or cash, SLR [F24, F25] ✓; N131–N133 IRD MD 2025 eff. 1 Mar 2026, FPI net long
  ₹5,000 cr, gross short ≤ long G-sec + IRF [F29] ✓; N134 hedgers / speculators / arbitrageurs [F3] ✓.
- Warm-up N002–N004: HTM 5 % of the opening ₹8,000 cr = ₹400 cr; ₹100 cr left. Matches C07b homework and our c3.1 N003 ✓.

Not on the sheet (spoken from Gemini's memory; see L-findings): "MIBOR = Mumbai Interbank Offered Rate" (N092), "monthly
expiries" (N065), "board limits" (N021), "a November twenty twenty-six bulletin misprinted it" (N119). None of them makes
an exam answer wrong, but the sheet rule ("a fact not on the sheet is not taught") is broken.

**Sums (each re-done two ways, basic calculator):**
| Sum | Way 1 | Way 2 | Script |
|---|---|---|---|
| HTM room | 8000 × 5 % = 400; 400 − 300 = 100 | 8000 × 1.25 % = 100 (5 − 3.75) | ₹100 cr ✓ |
| Short 50 lots, M2M | Day 1 (84.50 − 84.20) × 50,000 = +15,000; Day 2 (84.20 − 84.65) × 50,000 = −22,500; net −7,500 | (84.50 − 84.65) × 50,000 = −7,500; contract values 42,25,000 / 42,10,000 / 42,32,500 | ✓ |
| Long 20 lots, final | (85.15 − 84.40) × 20,000 = 15,000 | 0.75 × 1,000 = 750 per lot × 20 = 15,000 | ✓ |
| IRF hedge | 10 cr ÷ 100 × 1.25 = 12,50,000; 1.25 × 2,000 × 500 = 12,50,000 | 10 cr × 1.25 % = 12,50,000; 2,500 per lot × 500 | net 0 ✓ |
| Homework | (84.80 − 84.95) × 20,000 = −3,000 | 150 per lot × 20 = 3,000 debit | debit ₹3,000 ✓ |
| Practice 7 | (84.80 − 84.35) × 30,000 = 13,500 | 450 × 30 | ✓ |
| Practice 8 | 0.70 × 2,000 × 100 = 1,40,000 | 1,400 per lot × 100 | ✓ |
All within 12 digits, no function beyond + − × ÷ %. Practice answers 1–6 correct against F5, F7, F15, F14, F24, F20/F22.

## 2. Coverage (plan §C08)
- Ch 1: definition, no stand-alone value, underlyings beyond finance, three purposes, maker vs user, retail / non-retail,
  RBI neither: all spoken ✓.
- Ch 2: customised vs standard, counterparty risk vs CCP, margin + daily M2M with a worked sum, transparency ✓;
  **liquidity / easy exit only on the cue card** (L7); exchange products can hedge too (card 1) ✓; bank membership
  (card 2) ✓; USD 5 m both facilities (card 1) ✓.
- Ch 3: obligation on both sides, futures standardised / margined / cash-settled, payoff direction, bond forwards
  (card 3) ✓.
- Ch 4: IRF underlying, contract basics, bond-book hedge, quiz ✓.
- Traps: start date ✓ (no wrong-year trap card; L), who may be a market-maker ✓, USD 5 m vs 100 m ✓, market risk only ✓.
- Misconceptions: "future = forward with another name" N050 ✓; "derivatives manage every risk" N022–N023 ✓.
- v3 additions: all six + depth/A A1.5 item 1 ✓.
- **Plan opening not followed**: plan says "an exporter and a bank worried about the same rupee, on opposite sides";
  the draft pairs the exporter with Meera's bond worry instead, so "one forward locks both sides" is never said (L6).

## 3. Chain
- Warm-up answers C07b's homework (₹8,000 cr, ₹300 cr sold → ₹100 cr) with the reason ✓. Greeting picks up C07b's
  "the bank starts using derivatives" ✓.
- Homework N145–N146 = C08b N002 exactly (20 lots short at 84.80, next day 84.95; C08b answers debit ₹3,000) ✓.
- Goodbye N150 ends "next time we swap the risk" ✓ (C08b N001: "Last class closed with three words, swap the risk").
- Preview N148–N149 (fixed vs floating stream) leads into swaps ✓.

## 4. Spec
- 0 lines over 25 words ✓. Rule-date line once, N114 ✓. No lesson codes ✓. Counts match (three purposes, four norms,
  five cards, three audit items) ✓. Exam-cards segment opened as the skill asks ✓. Bridges at every chapter join
  (N038, N066, N088, N112) ✓. Full forms given for every short form (better than our c3, which `plain_check.py` fails
  on 10 forms). `plain_check.py` lists 3 for this draft (N039 O-T-C, N044 C-C-P, N077 F-B-I-L): all false positives
  (hyphenated "Over-the-Counter"; "central counterparty"; "Financial Benchmarks India Private Limited"), see L12.
  `template_lines.py` lists nothing.
- Problems: short / long undefined (M2), false recall "last week's desk" (M3), names rule (M4), goodbye echo (M5),
  checks repeating lines said seconds earlier (M6), several "exam" lines (M7).

## 5. Content diff with our locked C08 c3.1
**Ours has, Gemini lacks (testable or conceptual):**
1. Hedge outcome: futures −₹7,500 offset by receivable +₹7,500, rate locked near ₹84.50 (ours N045a) → H1.
2. Book comparison rows: the bank's OTC price includes its margin; OTC mostly delivery and mostly hedging; exchange
   mostly cash-settled and mostly trading (ours N035–N038) → M1.
3. "Basis" by name: spot minus futures, shrinks to zero at expiry (ours N065); and lot rounding + basis = a futures
   hedge is never exact (ours N068a) → M1.
4. One forward locks the exporter and the bank from opposite sides; futures make each face the CCP (ours N059a) → L6.
5. A loss-making payoff check (buy at 84, settle 83.50 → buyer pays; ours N072–N073); the draft only shows a buyer gaining → part of M6.
6. "Same USD 5 m you met for bank forwards" link to the forex module (ours N052) → L.
7. "Last Wednesday" old last-trading-day trap (ours, cue only) → L8.

**Gemini has, ours lacks in the spoken text (ours has some on cards only):** SC(R)A s. 2(ac) spoken; resident retail =
hedging only [F9] (ours does not carry F9 at all); IM + ELM named; tick, last trading day, final cash T+2; 4 INR + 3
cross pairs; June 2015 6-yr / 13-yr IRF; FPI ₹5,000 cr cap and gross-short rule; hedgers / speculators / arbitrageurs;
ETCD offset against OTC within NOPL [F13]; member banks keep prop and client positions separate [F14]; covered-short
bond forwards; no-rebooking in an audit case. On spoken coverage of the fact sheet the draft is broader than ours.

## Findings

### High
**H1 · N062 (after) · hedge outcome missing.** The exporter's futures leg ends on "a net loss of seven thousand five
hundred rupees" and nothing follows. A learner concludes the hedge failed; a case question ("exporter sold futures,
rupee weakened, what is the effective rate?") would be answered wrongly. Fix: insert after N062:
- N062a · "Is Kaveri Cottons worse off? No. The dollar rose, so its real fifty thousand dollars now fetch more rupees."
  > `1 N: "Receivable: (84.65 − 84.50) × 50,000 = +₹7,500"`
- N062b · "Seven thousand five hundred lost on futures, seven thousand five hundred gained on the receivable. The rate stays locked near eighty-four fifty."
  > `1 C: card "Futures −₹7,500 · receivable +₹7,500 · locked ≈ ₹84.50 (illustrative)" [F12, F23]`
Add the same pairing to numericals Sum 1 as a "hedge check" line.

### Medium
**M1 · N042–N045 and N078 · book comparison rows and "basis" missing.** Fix: (a) after N042 add "The bank's quoted rate
also carries its own margin, and most O-T-C deals end in real delivery, to hedge a real exposure." (b) after N045 add
"Exchange deals mostly settle in cash, and most players there are traders, not hedgers." [F11, depth row]. (c) In N078
name the term: "The gap between spot and futures is called the basis. As expiry arrives, the basis shrinks to zero." [F23].
(d) Optional, after N085: "Lots come in thousands, so an odd amount cannot be matched exactly; that leftover, plus basis,
keeps a futures hedge from being perfect."

**M2 · N054, N080, N100, N132 · "short" and "long" never explained.** The skill names them as desk words that need a
plain line. Fix N054: "Kaveri Cottons sells fifty lots at eighty-four point five zero. Selling a future you do not
hold is called going short: you promise to deliver later." Add to N080: "Buying a future is called going long." Keep
N100 as is.

**M3 · N055 · false recall.** "Remember from last week's desk" points to nothing taught (last class was HTM / AFS).
Fix: "A seller gains when the rate falls, because it can buy cheaper what it has promised to sell, and loses when the
rate rises."

**M4 · N138–N139 · names rule.** Meera, a named character, proposes the wrong hedge (buy IRF). Lesson spec: whoever
breaks a rule is unnamed or a company. Fix N138: "Three: a new trainee dealer proposes buying Interest Rate Futures to
hedge the bank's bonds against rising yields. How many should Farhan stop?" (N139 unchanged). Also L10 on item two.

**M5 · N150 · goodbye echoes used goodbyes.** "Close the notebook, take a breather" repeats A18 ("Close the notebook
and take a breather"), C03 and D06b ("…take a breather…"). Fix, e.g.: "Forwards, futures and bond hedges are all on
your page now. Rest the calculator for tonight; next time, we swap the risk." (check against greetings.md; A16b owns
"Rest your eyes tonight", so avoid "rest your eyes"). Must keep the last three words "swap the risk".

**M6 · N034–N035, N086–N087, N110–N111 · checks that repeat lines said seconds earlier.** N034 repeats N022–N024; N086
repeats N075 / N077; N110 repeats N095 / N103 / N108. Skill: "never a check that repeats a line said seconds earlier".
Fix: N034–N035 → "First: is R-B-I a market-maker, a user, or neither?" / "Neither: R-B-I is the regulator." N086–N087 →
"You bought dollar-rupee futures at eighty-four; the reference rate settles at eighty-three fifty. Do you receive or
pay?" / "You pay: the rate fell below your buying price, fifty paise on every dollar." N110–N111 → "Meera's book
doubles to twenty crore. How many lots now?" / "One thousand: twenty crore divided by two lakh per lot." (add the sum
to numericals.md, two ways).

**M7 · N016, N071, N096 · exam-importance lines.** Skill: at most one "this comes in the exam" line (N005 already plays
that role). Fix N016: "Two Indian laws define a derivative: Section forty-five U…"; N071: "Write down this date:
currency futures began…" (keeps the one "write this down"); N096: "Now the question that trips people up."

### Low
**L1 · N092 · MIBOR full form not on the sheet.** FBIL today calls it the Mumbai Inter-Bank Outright Rate; "Offered" is
the older name. Fix: "…and futures on MIBOR, an overnight interbank rate benchmark." (C08b teaches MIBOR.)

**L2 · N119 · "a November twenty twenty-six bulletin misprinted it".** "Bulletin" can be heard as the RBI Bulletin.
Fix: "Watch the trap: the old limit was one hundred million dollars, and some study notes still print it. The rule is five million."

**L3 · N065 · "standard monthly expiries"** not on the sheet. Fix: "Exchanges offer only fixed expiry dates."

**L4 · N021 · "within board limits"** → "within limits" [F4].

**L5 · N128 · covered short wording.** "covered by bonds held for hedging" conflates two conditions. Fix: "…and a user may
sell forward only to hedge, and only if it already holds the bonds." [F24]

**L6 · N006–N010 · plan opening.** Add one line after N007: "Across the desk, South Bank worries about the opposite move;
one forward between them locks both." Gives the forward a reason before Chapter 3.

**L7 · N043 · liquidity / easy exit only on the card.** Add to N043: "…and you can exit any day by an opposite trade." [F11]

**L8 · N076 · last trading day.** F23: two working days before the last business day of the month. Fix: "…two working
days before the month's last business day." Add cue trap "'last Wednesday' ✗ old" [F23].

**L9 · N047, N115 · "extreme loss margin" and "open position limits" spoken without a plain meaning.** Fix N047: "…an
initial margin, plus an extra cushion for very bad days called the extreme loss margin." N115: "…within the limit on the
foreign currency a bank may leave uncovered, its open position limit."

**L10 · N137 · role logic.** Farhan (South Bank Mid-Office) auditing another bank's membership application is odd. Fix:
"Two: South Bank's small sister bank, which posted a loss two years ago, asks to become a clearing member."

**L11 · N017 · "clause a-c"** may be voiced as "A-C". Fix: "Section two, clause a c" or "section two, sub-clause a-c"
with a say-it-right entry; check the voice page.

**L12 · N039, N044, N077 · `plain_check.py` false positives.** Write "over the counter, or O-T-C" (unhyphenated) or add
FULL entries for CCP ("central counterparty") and FBIL ("financial benchmarks india") to `plain_terms.json`, so the
gate passes.

## 6. Effort estimate
- To ADOPT: 1 High + 7 Medium + 12 Low ≈ 20 edits; about 8 new lines and 15–18 lines reworded, i.e. roughly 15 % of the
  150 spoken lines touched. No restructuring needed; the exam-cards layout, bridges and full forms already meet the
  8 Dec 2026 standard. One re-review (c2) should reach ADOPT.
- Our own C08 c3.1 under the same standard: `plain_check.py` lists 10 unexplained short forms; many lines pack 3–4
  numbers or facts (N036, N038, N048, N051, N063–N065); USD 5 m, membership, bond forwards and FPI sit inside the story
  chapters where the skill now wants exam cards; template-like cues ("Faded sum", "Many of you want to buy" ≈ banned
  "Many of you think"); F9 not taught; several F-rows only on cards. A plain-words / heard-not-read rewrite would touch
  roughly 50–70 % of its 96 lines and add an exam-cards segment, then three reviews again.
- On content alone, fixing the Gemini draft is the smaller job, provided H1 and M1 bring across the two conceptual
  points our c3 earned at its reviews (hedge outcome; basis and the book rows). The flow verdict waits for the blind
  listener scores (P = Gemini, Q = ours).
