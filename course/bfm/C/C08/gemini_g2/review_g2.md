# C08 · Gemini draft g2 · independent content review (review_g2)

Reviewer: fresh agent session, 2026-12-08. Content only: facts, sums, coverage, chain, spec, g1 fixes, and a content diff
against our locked C08 c3.1. Flow and clarity are judged separately by the blind listeners.
Base: the **repaired** `gemini_g2/script_class.md` (143 spoken lines, N001–N143, 2,824 spoken words; our c3.1 has 96
lines, 1,743 words). All line ids below refer to the repaired file.
Files read: g2 `script_class.md`, `numericals.md`, `practice.md`, `map_nodes.md`, `self_check.md`; fact sheet
`research/bfm/facts/C6.1-C6.3_C08.md` (F1–F30); `gemini_g1/review_g1.md`; our `C08/script_class.md` c3.1;
`course/spec/lesson_spec.md`; `tools/gemini/skills/caiib-lesson-narration/SKILL.md`; C07b close (N101–N110); C08b
warm-up (N001–N008); `course/bfm/greetings.md`; `research/bfm/depth/iibf_book.md` and `book_check_*` (unit 24).

## Verdict: ADOPT WITH FIXES (0 High · 3 Medium · 12 Low)

No spoken rule, number or date contradicts its fact-sheet row, and every sum is right (each solved twice below). The
g1 High (hedge outcome) and six of the seven g1 Mediums are fixed. What is left: one check that repeats lines said
seconds before (g1 M6, still open in Chapter 2), a handful of desk terms still spoken before their meaning (owner rule
"no word before its meaning": net long, open position limit, capital conservation buffer, net N-P-A, A-L-M, F-P-I), and
companion files (`numericals.md`, `map_nodes.md`) that no longer match the script. Nothing testable in our c3.1 is lost
except small cue-card items (listed below, all Low).

## 1. Facts (spoken lines against the sheet)
Correct unless a finding says otherwise.
- Warm-up N002–N004: opening HTM ₹8,000 cr × 5 % = ₹400 cr, less ₹300 cr = ₹100 cr; matches C07b N107–N109 and our c3.1 N003 ✓.
- N014–N019 definition, underlying, no stand-alone value, credit rating / commodity underlyings, RBI Act s. 45U(a), SC(R)A s. 2(ac) [F1, F2] ✓ (wording "sub-clause": L2).
- N020 hedgers / speculators / arbitrageurs [F3] ✓. N021–N023 three treasury purposes [F4] ✓. N024–N026 market risk only; operational → internal controls, legal → standard agreements [F5] ✓.
- N027–N031 market-maker needs no underlying [F6]; IRD makers: Scheduled Banks, SPDs, NBFC-UL, five AIFIs; FX makers AD Cat-I and AD Cat-III SPDs; RBI neither [F7] ✓ ("neither" is our inference, as in c3.1).
- N032–N039 retail / non-retail; ₹500 cr net worth OR ₹1,000 cr turnover; opt-down / opt-up; resident retail hedge-only; non-retail no purpose limit in rupee IRD; deliverable INR FX needs exposure for all [F8, F9] ✓.
- N043–N052 OTC = off-exchange incl. ETPs [F10]; custom amount/date, bilateral risk, markup, mostly delivery/hedging; exchange standard lots/expiry, screen prices, easy exit, CCP novation, mostly cash/trading [F11] ✓ (N045 reason: L1).
- N053–N058 IM + ELM, daily M2M in cash on T+1, no loss pile-up vs funding for margin calls [F12] ✓ ("closing price": L3).
- N076–N086 FX forward > 2 business days, binding [F17]; FX swap near + far leg [F18]; futures binding, linear [F19]; NSE 29 Aug 2008 [F20]; 7 pairs, futures and options ≤ 12 months [F21]; lot USD 1,000, tick ₹0.0025, cash in INR, last trading day two working days before the month's last business day, FBIL Reference Rate, M2M T+1, final T+2 [F22, F23]; basis = spot − futures, convergence to zero [F23] ✓; "last Wednesday ✗ old" on the cue (book trap) ✓.
- N096–N101 see-saw; IRF on notional bond; money-market futures on 91-day T-Bill and overnight interbank rate; Jun 2003, Jan 2014, Jun 2015; lot ₹2 lakh = 2,000 × ₹100 [F26–F28] ✓.
- N102–N111 short IRF to hedge [F30] ✓. N112–N117 bond forwards eff. 2 May 2025, dated G-secs only, no T-Bills, SCBs (excl. SFB/PB/LAB/RRB) and SPDs, non-retail only, covered short for hedging, CCIL / approved clearer or cash, cover bonds keep SLR and repo [F24, F25] ✓.
- Exam cards N120–N129: rule date once ✓; USD 5 m from 10 Oct 2026, separate limit across all ADs and across all exchanges, exposure must exist, old USD 100 m [F15] ✓; no rebooking, rollover allowed [F16] ✓; ETCD offset vs OTC within NOPL [F13] ✓; membership four norms, CCB replaces 10 % CRAR, else client, prop / client separate [F14] ✓; IRD MD 2025 eff. 1 Mar 2026, FPI aggregate net long ₹5,000 cr, gross short ≤ long G-sec + IRF [F29] ✓.
- Audit N130–N134 [F14, F16, F30] ✓. Recall N135–N138 ✓.
- Nothing spoken from outside the sheet except framing (wedding caterer, bazaar, shirts) and N006 (exam frequency, same claim and source as c3.1 N006).

**Sums (each re-done two ways, basic calculator):**
| Sum | Way 1 | Way 2 | Script |
|---|---|---|---|
| HTM room (N002–N004) | 8000 × 5 % = 400; 400 − 300 = 100 | 300 ÷ 8000 = 3.75 %; 5 − 3.75 = 1.25 %; 8000 × 1.25 % = 100 | ₹100 cr ✓ |
| Short 50 lots M2M (N060–N072) | (84.50 − 84.20) × 50,000 = +15,000; (84.20 − 84.65) × 50,000 = −22,500; net −7,500 | (84.50 − 84.65) × 50,000 = −7,500; receivable +0.15 × 50,000 = +7,500 | ✓ |
| Long 20 lots final (N087–N093) | (85.15 − 84.40) × 20,000 = 15,000 | 0.75 × 1,000 = 750 × 20 = 15,000 | ✓ |
| IRF hedge (N106–N111) | 10 cr ÷ 2 lakh = 500 lots; 10 cr × 1.25 % = 12,50,000 | 1.25 × 2,000 = 2,500 × 500 = 12,50,000; net 0 | ✓ |
| Homework (N139–N140) | (84.80 − 84.95) × 20,000 = −3,000 | 150 per lot × 20 = 3,000 debit | debit ₹3,000 ✓ |
| Practice 7 | (84.80 − 84.35) × 30,000 = 13,500 | 450 × 30 = 13,500 | ✓ |
| Practice 8 | 0.70 × 2,000 × 100 = 1,40,000 | 1,400 × 100 | ✓ |
All within 12 digits, + − × ÷ % only. Practice 1–6 answers correct against F5, F7, F15, F14, F24, F20/F22.

## 2. Chain, greeting, book check
- Greeting N001 picks up C07b's goodbye "next class, the bank starts using derivatives" ✓. Warm-up answers C07b's homework with the reason ✓.
- Homework N139–N140 = C08b N002 exactly (20 lots short at 84.80, next day 84.95; C08b N003 answers debit ₹3,000) ✓.
- Goodbye N143 ends "we swap the risk" → C08b N001 "Last class closed with three words, swap the risk" ✓. Preview N142 (floating stream for fixed) leads into C08b N008 ✓.
- Greeting "Ready to begin, everyone?…" and goodbye "…Rest the calculator for tonight…" are not in `greetings.md` ✓ (if g2 is adopted, the C08 row there must be replaced).
- Book unit 24 (C08 / C09): OTC vs exchange rows ✓, "last Wednesday" old trap ✓ (cue), no LIBOR (book_check C-S3) ✓; swap types (G6) belong to C08b ✓.

## 3. Findings

### High
None.

### Medium
**M1 · N073–N074 · check repeats lines said seconds earlier (g1 M6 still open for Chapter 2).** "If the dollar rises
tomorrow, does a short exporter pay or receive?" is answered by N062 ("If it rises, the future loses") and N066 ("The
rate rose… so the seller pays"), both under a minute earlier. It tests nothing new, and the lesson never shows a buyer
losing (our c3.1 N072–N073 did). Fix: replace with a long-side loss check:
- N073 · "Check yourself. An importer bought futures at eighty-four point five zero, and the next day settles at eighty-four point three zero. Does it pay or receive, and how much per lot?"
  > `1 S: check card "Long @ ₹84.5000 → DSP ₹84.3000: pay or receive? ₹ per lot?" · H: 5 s`
- N074 · "It pays two hundred rupees a lot: the rate fell twenty paise below its buying price, times one thousand dollars."
  > `1 S: keys "84.5000 − 84.3000 = 0.2000" · "0.2000 × 1000 = 200" · 2 N: "Buyer pays ₹200 per lot (rate ↓) ✓" [F12, F23]`
Add the sum to `numericals.md`, two ways (0.20 × 1,000 = 200; 84,500 − 84,300 = 200).

**M2 · N021, N123, N125, N127–N129 · desk terms spoken before their meaning** (lesson_spec "No word before its meaning";
plain words for a non-banker; g1 L9 only half fixed). Fixes:
- N021: "One: hedging and Asset Liability Management, matching what the bank owns with what it owes, for its own balance sheet."
- N123: split into two lines: "Also, a cancelled rupee forex deal cannot be booked again, though it may be rolled over at maturity." / "And banks may set exchange trades against O-T-C deals, within their open position limit: the most foreign currency they may leave uncovered."
- N125: "…Net Non-Performing Assets, bad loans after provisions, up to three per cent… and minimum capital including the Capital Conservation Buffer, an extra layer of capital kept for bad years."
- N127: "Card three: Foreign Portfolio Investors, foreign funds buying Indian securities, can also hedge…"
- N128: "Together, all of them may not be net long, holding more bought than sold, beyond five thousand crore rupees of I-R-Fs."

**M3 · companion files out of sync with the script.**
- `numericals.md`: line ids are from an older round (Sum 1 "N064–N078" → N059–N072; Sum 2 "N096–N101" → N087–N093; Sum 3 "N118–N123" → N106–N111; homework "N153–N155" → N139–N141); "Quick Sizing Check · ₹20 crore (N124–N125)" is not in the script (drop it, or replace it with the M1 sum); source names "C08_fact_sheet.md" / "C08_neighbours.md" → `research/bfm/facts/C6.1-C6.3_C08.md`, C07b / C08b.
- `map_nodes.md`: twig notes claim content the script does not teach ("initial and variation margin", forwards "delivery or cancellation, no interim MTM"); trigger ids: purposes N037 → the cue sits on N037 ✓, OTC vs exchange N072 ✓, forwards N077 ✓, futures N094 ✓, IRF N111 ✓; fix the notes to match the spoken text (initial + extreme loss margin; forward = one exchange, binding, settled at maturity).
- `practice.md` and script header: "Facts: C08_fact_sheet.md" → the real path.
- `voice_class.md` / `voice_page_class.html` were built from the corrupted file: rebuild after fixes (`voice_blocks.py`, `voice_lint.py --fresh`).

### Low
**L1 · N045 · wrong reason for "ETP deal = OTC".** OTC is defined by venue (not on a recognised stock exchange), not by
the absence of a clearing house; many OTC deals are centrally cleared at C-C-I-L (F11 "unless centrally cleared"). Fix:
"Even a deal on an Electronic Trading Platform, an online screen, stays O-T-C, because it is not on a recognised stock exchange." And N047: "The catch is counterparty risk: unless a clearing house steps in, both sides depend directly on each other to pay."

**L2 · N018–N019 · "sub-clause a", "sub-clause a-c".** The Acts number them as clauses: "section forty-five U, clause a" and "section two, clause a c". Check the voice page reads "a c" as two letters, not "A-C".

**L3 · N055 · "that day's closing price".** Exchanges use the daily settlement price (cue already says DSP). Fix: "…at that day's settlement price…".

**L4 · N029 · "top-tier Upper-Layer".** NBFC-UL is the category; "top-tier" adds nothing. Fix: "…Upper-Layer Non-Banking Financial Companies, the largest finance companies…".

**L5 · N126 · "the old ten per cent wording".** Name it: "That replaces the old rule of a ten per cent capital ratio."

**L6 · N134 · audit answer omits the client route.** Fix: "…membership needs three straight profitable years, though the sister bank may still trade as a client…" (F14; practice Q4 tests exactly this).

**L7 · N009 / N012 · plan opening "exporter and bank on opposite sides; one forward locks both" (g1 L6) still not said.** Optional, after N077: "So one forward between Kaveri Cottons and South Bank locks both of them, from opposite sides." [F17]

**L8 · `plain_check.py` lists 3 (N050 C-C-P, N083 F-B-I-L, N099 I-R-Fs): all false positives.** N050 says "central counterparty, or C-C-P"; N083 gives "Financial Benchmarks India Private Limited" in the same line; N097 gives "Interest Rate Future, or I-R-F" (plural not matched). The gate must exit 0: add FULL entries for CCP / FBIL and the plural IRFs to `plain_terms.json` (Module A session), or reword N050 "a central counterparty, called C-C-P for short".

**L9 · N087 · `template_lines.py` flags "Keep a calculator ready…".** Fix: "South Bank's importer client, Deccan Tools, has the opposite worry. It buys twenty lots…".

**L10 · N121 · "Card one is about Kaveri Cottons' paperwork"** but Kaveri's USD 50,000 never comes near the limit; the card reads as if Kaveri needs it. Fix: "Card one is about paperwork for any client hedging with Imran."

**L11 · N099 · Aug 2009 relaunch dropped.** Our c3.1 spoke "relaunched them in two thousand nine"; F27 flags that date as unconfirmed by its sources, so dropping it is defensible. Keep it off the voice; add "Aug 2009 (physically settled relaunch; confirm at freeze)" to the cue card only if F27 is confirmed at the freeze.

**L12 · N006 · exam-frequency line.** Fine as the one "this comes in the exam" line; the source note ("Dec 2025 memory-based paper, FP1 Q11, 12, 89, 90, 92, 93, 96, 97") from c3.1's cue should be carried to g2's card so it stays traceable.

## 4. g1 findings status
| g1 | Item | g2 status |
|---|---|---|
| H1 | Hedge outcome (futures −7,500 vs receivable +7,500) | Fixed N070–N072; numericals hedge check ✓ |
| M1 | Book rows, basis, lot rounding | Fixed N048, N052, N085–N086, N094 |
| M2 | Short / long explained | Fixed N061, N088 |
| M3 | False recall "last week's desk" | Fixed N062 |
| M4 | Named character makes the mistake | Fixed N133 (trainee) |
| M5 | Goodbye echo | Fixed N143 (new, unused, keeps "swap the risk") |
| M6 | Checks repeating lines seconds earlier | Ch1 (N038) and Ch3 (N089) fixed; **Ch2 N073 still repeats → M1** |
| M7 | Exam-importance lines | Fixed (only N006 remains) |
| L1 | MIBOR full form | Fixed N098 ("overnight interbank benchmarks") |
| L2 | "Bulletin misprinted" | Fixed N122 |
| L3 | "Monthly expiries" | Fixed N049 |
| L4 | "Board limits" | Fixed N023 |
| L5 | Covered-short wording | Fixed N115 |
| L6 | One forward locks both sides | Partly (importer added N009; line not said) → L7 |
| L7 | Easy exit spoken | Fixed N049 |
| L8 | Last trading day + old trap | Fixed N083 + cue |
| L9 | ELM / open position limit meaning | ELM fixed N053–N054; open position limit open → M2 |
| L10 | Farhan auditing another bank | Fixed N132 (sister bank) |
| L11 | "clause a-c" voicing | Open → L2 |
| L12 | plain_check false positives | Open (different ids) → L8 |

## 5. Lost vs c3.1
Nothing testable in the spoken text is lost. Small items only:
1. Loss-making buyer check (buy at 84, settle 83.50 → pays; c3.1 N072–N073): gone; M1 restores it.
2. "It's the same five million you met for bank forwards" (c3.1 N052, link to the forex module): not said (Low; add to N122 if wanted).
3. Aug 2009 IRF relaunch (c3.1 N078): dropped; see L11.
4. Cue-only items from c3.1 cards: "above USD 5 m: designated AD monitors, fully backed"; lot-rounding example "USD 560,700 → 561 lots"; "big market-maker banks lay off residual positions here"; "security at the bank's discretion". Carry the first two to g2's cards (N122, N094) (Low).
5. "One forward between them locks both" (c3.1 N059a): see L7.

**g2 has, c3.1 lacks in speech:** F9 purpose rules (resident retail hedge-only), opt-down / opt-up, SC(R)A s. 2(ac),
three market roles, IM + ELM by name, tick, last trading day, M2M T+1 vs final T+2, convergence, 4 INR + 3 cross pairs,
Jun 2015 6-yr / 13-yr IRF, money-market futures, ETCD offset within NOPL [F13], prop / client separation [F14], covered
short and SLR / repo for bond forwards, FPI ₹5,000 cr cap and gross-short rule [F29], a no-rebooking audit case, full
forms of every short form.

## 6. Length (content angle)
2,824 spoken words vs 1,743 in c3.1 (the "~4,900" count was the corrupted file). The extra words are mostly new testable
rows (above) and plain meanings, not padding. Mild repetition only: hedge cancels said in N072, N111 and N118 (N118 can
go: "Both Kaveri Cottons and Meera now have their hedges locked in…" adds nothing before the exam cards' own opener
N119); N041–N042 / N057 officer dispute is a story device, keep. Nothing to cut for length alone.

## 7. Is g2 a better content base than c3.1?
Yes. On content g2 carries everything testable in c3.1 except a few cue-card details, adds about a dozen fact rows c3.1
never speaks (F9, F13, F29 in full, the futures calendar and cash clock), gives full forms and plain meanings far more
consistently, and has the exam-cards segment the skill now requires. Fixing g2 is about 15 edits (3 Medium, 12 Low, plus
companion-file sync); bringing c3.1 to the 8 Dec standard would be a rewrite. Adopt g2 as the base, apply M1–M3, rebuild
the voice page, then re-listen.
