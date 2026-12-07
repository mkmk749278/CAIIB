# D01b c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1 (Gemini draft, 2026-11-24): 104 spoken lines, **1,945 spoken words**. No line over 25
    words. No digit or lesson code in a spoken line (the "C-zero-…" type problem is absent). Holds about 2.4 min.
    **Length now ≈ 15.5 min** (1,945 ÷ 150 = 13.0 min + holds). After the fixes below (plain-word glosses, the sixth
    policy, the payoff lines) expect about 2,300–2,450 words ≈ **17.5–19 min**: inside the 18–20 min ceiling, no
    split needed.
  - Other files read: `numericals.md` (Q1, V1, homework, P1, P2), `practice.md` (8 items), `map_nodes.md`,
    `review_pending.md`; `voice_class.md` / `voice_page_class.html` exist but were built from this unreviewed draft
    (rebuild after the fixes; do not voice).
  - Fact sheet `research/bfm/facts/D1.2-D1.3_D01b.md` (F1–F39); plan `plans_D.md` §D01b (19 v3 additions);
    `syllabus_official.md` D1.2, D1.3, C7.1–C7.5; `coverage.csv` rows C7.1–C7.5, D1.2, D1.3;
    `depth/D.md` D1.2–D1.3 and `depth/C.md` C7.1–C7.5 with their "Add to our plan" lists; `iibf_book.md`,
    `book_check_B-C-D.md`, and **book Unit 25 §25.6–25.7 in full** (`book_unit.py C7`); `regulatory_updates.md`
    (rows 67, 111 and the Dec 2026 rows); `items_tagged.csv` D-ALM rows; `greetings.md` (all modules).
  - Neighbours: the D01 draft (header, N001–N020, N071, N085–N086, N110–N117: its homework and preview), C01 (N021,
    Kaveri Commercial Bank story), C01b (dealer **Arjun** at Kaveri Commercial Bank), C07 c4.3 (ALCO card N015a, Mid
    Office → ALCO), C09b c3 (end of Module C, South Bank: Meera dealer, Farhan Mid-Office); the D02, D04, D05, D07b
    drafts for bank / character names.
  - Rules: CLAUDE.md (2026-12-07 plain words and length; voice text and sameness; hard lines; coverage layers),
    `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template"), `teaching_method.md` §7, PLAYBOOK
    §4a, §5b, §5e.

- **Verdict: ADOPT WITH FIXES** (bordering on REWORK for style only; the content skeleton is sound). Every RBI rule
  I could check in the primary text is right: ALCO head and members, RMC, Board annual review, ALCO decides the
  transfer pricing policy, the 11-row IRS ladder and residual-maturity slotting, the 1 Oct 2026 deposit-rate rules
  (₹3 crore, 10:00 am, grace to 10:10 am, uniform, no negotiation, LCR run-off differential), CCO + CRO sign-off and
  Board approval of new derivative products, front / back office separation. The FTP sums are right two ways. What
  must change before it locks:
  - **It fails all three 2026-12-07 gates**: `plain_check.py` lists 15 short forms spoken without their full form;
    `template_lines.py` lists 18 lines ("Put your phone on silent", "Pause check", "One thing to remember from
    chapter N", "Many of you are thinking", "Chapter two. First, recall from chapter one", "tonight"); no
    confusion-point list in the header.
  - **The policy environment (C7.5, sole home) teaches "five core policies"**: the IIBF book (Unit 25.7) lists six
    inside an Integrated Risk Management Policy (the sixth is the **Composite Risk Policy for Foreign Exchange and
    Treasury**) and says credit and operational risk policies are **outside ALCO's purview**. A counted list taught
    one short is a direct exam risk.
  - Story continuity: Arjun is the **forex dealer** at Kaveri Commercial Bank in C01b; here he is a **Treasury Head**
    at "Kaveri Bank". Module C ended at South Bank (Meera, Farhan).
  - The opening question ("whose job was it?") is never answered in words, and the FTP chapter never closes the loop
    on Divya's squeeze.
  - The warm-up does not answer D01's homework, and the greeting / goodbye reuse other lessons' shapes.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | What was checked | Result |
|---|---|---|
| RBI (Commercial Banks – Asset Liability Management) Directions, 2025, RBI/DOR/2025-26/163, 28 Nov 2025 — https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13147 | para 10 and 30 (liquidity policies reviewed "at least annually"); para 23 (RMC: CEO/CMD + heads of credit, market, operational risk; reports to Board); para 24 (ALCO ensures adherence to Board limits); para 25 (ALCO "headed by the CEO / CMD or the Executive Director"; may include heads of Investment, Credit and Strategy, Treasury, International Banking, Risk Management, Economic Research); para 26 (eight ALCO functions incl. maturity profile, funding mix, stress tests / CFP, 26(7) "Decide the transfer pricing policy of the bank"); para 28 (ALM Support Group); para 43 (SLS 5/10/15/20 %); paras 61–62 (bank **may** implement a scientifically designed internal transfer pricing mechanism at market rates; liquidity costs into pricing); para 130 (the function managing liquidity, "e.g., the Treasurer", controls the HQLA stock); para 254–255 (gap report by residual maturity or next repricing, whichever earlier); para 266 (IRS buckets: 1–28 days … over 15 years + non-sensitive = 11 rows); para 275 (ALCO approval for DGA yields) | all script rules on governance, buckets, slotting **confirmed**. Product pricing by ALCO is **not** in para 26's list (it is in the 1999 guidelines para 5.2 and the book): fine to teach, cite ALM99 |
| RBI (Commercial Banks – Interest Rate on Deposits) Directions, 2025, updated as on 1 Oct 2026 — https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13157 | para 6(2) bulk = single rupee term deposit of ₹3 crore and above; para 7(2) uniform across branches and customers; para 7(3) schedule disclosed in advance; bulk rates on the website at 10:00 am, grace 10 minutes, latest 10:10 am; para 7(5) no negotiation; para 10(4) differential bulk rates by LCR run-off; footnotes: from 1 Oct 2026 | N041–N043, N051–N053 **confirmed** (the regulatory_updates row 111 lead was Vision; now verified in the RBI text) |
| Master Direction – RBI (Market-makers in OTC Derivatives) Directions, 2021 — https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12163 | para 3.2 (Board-approved framework: risk appetite, permitted products and limits, new products, due diligence, reports); para 4.3.2 CCO and CRO "shall sign off before approval of new products"; para 4.3.3 "All new products shall be approved by the Board of Directors (or equivalent forum)"; para 7.2 front / back office separated functionally and physically | N061 right but incomplete (Board approval not said; N070 then asks for it: see M5) |
| IIBF book (1st ed. 2023) Unit 25 §25.6–25.7 (lead, never a fact source) | FTP "in the domain of bank's treasury"; treasury buys / sells at market rate + hedging cost + cost of reserve assets; after FTP treasury carries liquidity and rate risk, credit department only credit risk; **six** policies in an Integrated Risk Management Policy incl. Composite Risk Policy for FX and Treasury; PMLA and customer-hedging policies supplement; credit and operational risk policies outside ALCO's purview; Board or Board committee approves; monitoring committee; annual review; copy filed with RBI | see H2, M7, L-items |

## Sums (IIBF basic calculator, solved twice)
| Sum | Method 1 (three slices) | Method 2 (direct) | Result |
|---|---|---|---|
| Worked N076–N083 | `7.60 − 6.80 =` 0.8 · `10.10 − 8.20 =` 1.9 · `8.20 − 7.60 =` 0.6 · `0.8 + 1.9 + 0.6 =` 3.3 | `10.10 − 6.80 =` 3.3 | ✓ 3.30 %; on ₹1,000 lakh: `1000 × 3.3 %` = 33 → ₹33 lakh a year |
| Your turn N084–N085a | 0.80 · `10.20 − 8.40 =` 1.8 · `8.40 − 7.60 =` 0.8 · sum 3.4 | `10.20 − 6.80 =` 3.4 | ✓ 3.40 % (₹34 lakh) |
| Error card N086 | `10.20 − 7.60 =` 2.6 = lending 1.80 + treasury 0.80 | — | ✓ explanation right |
| Homework N096 | `7 − 6 =` 1.00 · `9.80 − 7.50 =` 2.30 · `7.50 − 7 =` 0.50 · sum 3.80 | `9.80 − 6 =` 3.80 | ✓ (D02's warm-up must answer this: 1.00 / 2.30 / 0.50, total 3.80 %) |
| Practice Q7 | `1800 ÷ 20000 × 100 =` 9 | `1800 ÷ 200 =` 9 | ✓ 9.00 % |
| Practice Q8 | `420 − 500 =` −80 | — | ✓ arithmetic; bucket label wrong (L9) |

## [F] citation check
The fact sheet's tables are garbled by the Docs export: the "#" column is gone and each row's last cell carries the
**next** row's id (e.g. the ALM-definition row ends "| 2 |"). Read that way, the cue tags are consistent: F1 ALM
definition (N013), F2 pillars (N015), F3 why now (N016), F11 gap sign (N024), F12 slotting (N026), F16 four tiers
(N034), F19 ALCO head (N037), F23–F24 deposit rules (N041–N043), F35 FTP mechanism (N072), F36 components (N073),
F38 risk after FTP (N075). Spot-checked about 20 tags; none wrong. **Repair the table layout** (restore
"| F<n> | point | source |" per row, as was done for C04 and C04b) so the next reviewer can read it without
decoding; not a spoken problem.

## Findings

### High

**H1 · Whole script · fails the 2026-12-07 plain-words and sameness gates.**
- `python3 tools/voice/plain_check.py course/bfm/D/D01b/script_class.md` → **15 to fix**: N012 A-L-M, N028 R-S-A /
  R-S-L, N037 C-M-D, N043 L-C-R, N045 H-Q-L-A, N061 C-C-O / C-R-O, N067 N-D-S-O-M, N068 F-X, N070 O-T-C, N073 C-R-R /
  S-L-R, N097 S-M-A / N-P-A. Also not flagged but needing a gloss for a non-banker: ALCO (N037 gives it, good), NII
  (N011, give "interest earned minus interest paid"), NIM (N018, N088a: never explained), MVE / net worth (N018),
  FIMMDA and FEDAI (N065: full forms), HQLA, CFP (N059 "Contingency Funding Plan": add "the bank's written plan for a
  cash crunch"), "term premium" (N047), "embedded option" (N017), "residual maturity" (N026), "repricing date"
  (N026), "maturity transformation" (N047), "notionally" (N072).
- `python3 tools/voice/template_lines.py …` → **18 lines**: N002, N010, N011, N012, N027, N029, N031, N032, N050,
  N052, N054, N055, N066, N069, N070, N089, N093, N098. (`sameness.py --lesson D01b`: 0 phrases in ≥ 25 % of lessons;
  the per-script tool is the binding one.)
- Header has no **3–5 confusion points** list.
- **Fix:** add the confusion points to the header (suggested: (1) Board approves vs ALCO decides vs Treasury
  executes; (2) "IRS" means two things: the Interest Rate Sensitivity statement and an Interest Rate Swap;
  (3) where a fixed-rate vs a floating-rate item sits in the ladder; (4) after FTP, who carries which risk, and why
  Divya's spread no longer moves with rates; (5) the FTP split: which rate is subtracted from which). Give each
  short form its full form on first speaking, e.g. N012: "Many think A-L-M, asset liability management, is only about
  keeping enough cash." Remove every named slot. Suggested replacements:
  - N002 → "Calculator beside you? We need it in the last part. First, the shelves from last class."
  - N010 → "Keep your answer. We come back to Divya once we know who runs the whole balance sheet."
  - N011 → (chapter card carries the number) "A quick refresher first. A bank takes short deposits and gives long
    loans. Interest earned minus interest paid is its net interest income, N-I-I."
  - N012–N013 → "It is easy to think A-L-M, asset liability management, means only keeping enough cash. Half the
    exam hall ticks that option. It is wider: cash, interest rates, foreign exchange and market prices, together."
  - N027 → "Before Divya's problem gets its answer, three quick ones for you. One: does A-L-M look at only the
    deposit side, or both sides?"
  - N031 → "If this part leaves you with one line: A-L-M runs both shelves together to protect earnings and net
    worth, not just cash."
  - N032 → "Hold on. A short deposit matures and must be replaced. What does its liquidity risk turn into?"
  - N050 → "Two quick ones before we look at the policies. Who heads ALCO?"
  - N054 → "So the Board draws the walls, ALCO steers inside them, and Treasury does the work and hedges what is left."
  - N055 → "Before the policy folders open: which tool hedges a foreign-currency mismatch on the balance sheet?"
  - N066 → "Quick one on the folders: how often must the Board look at the liquidity policy and the cash-crunch plan?"
  - N069 → "Six folders, approved at the top, read again every year, and two market codes beside them."
  - N070 → "Hold on. A new derivative product: two officers sign off first. Who gives the final approval?"
  - N089 → "So the margin is cut into three slices: the branch keeps credit risk, Treasury keeps rate and cash risk."
  - N093 → drop "Now fill the blank mind map from memory"; use a different close shape (spec: quick-fire, fill the
    gap, story retold, or explain to a new colleague), e.g. "Now tell Divya, in five words each, what the five parts
    of today's map do."
  - N096 "Small homework tonight" → "For homework, split this one three ways."
  - N098 → new goodbye (see M6).
- Rebuild the voice page only after `voice_lint.py --fresh` exits 0.

**H2 · N056–N065, N069, N094–N095, map node 4, practice · "five core policies" is one short; two exam points missing.**
- The draft says ALM, Liquidity, Investment, Derivatives, FTP. The IIBF book (Unit 25.7, the scope check for C7.5,
  which has its **only** home here) lists **six** components of an **Integrated Risk Management Policy**: ALM,
  Liquidity, Derivatives, Investment, **Composite Risk Policy for Foreign Exchange and Treasury** (merchant and
  trading positions, intra-day and overnight position limits, stop-loss limits, periodic valuation), and Transfer
  Pricing. It adds that credit risk and operational risk policies are **not under ALCO**, and that PMLA and
  customer-hedging policies supplement the set. The fact sheet already has the FX policy row (F32: Board fixes FX
  treasury limits, NOOPL, AGL per RMIBD Part C) but the script dropped it. This is a countable list: "Which of the
  following is NOT part of the integrated risk policy under ALCO?" (answer: credit risk policy) or "five / six".
- Source: RBI MD Risk Management and Inter-Bank Dealings, Part C paras 1–2 (Board-approved FX policy and limits),
  https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=10485; book Unit 25.7 (lead).
- **Fix (exact text):**
  - N057 → "Six written policies sit under one integrated risk policy: A-L-M, liquidity, investment, derivatives,
    foreign exchange and treasury, and transfer pricing."
  - New N061a → "The foreign exchange and treasury policy sets dealers' limits: positions held during the day and
    overnight, and the stop-loss, the loss at which a deal must be cut."
    Card: "FX & Treasury policy: intra-day / overnight limits · stop-loss · valuation (Board-fixed; recall C01b, C07)".
  - New N061b (trap) → "Careful here. The credit risk and operational risk policies are not ALCO's. ALCO looks after
    market risk: cash and rates."
    Card: "Outside ALCO: credit risk policy ✗ · operational risk policy ✗".
  - N069, N094, N095, map node 4, `map_nodes.md`, plan line, and practice: change "five" to "six"; add one practice
    item on "which policy is outside ALCO's purview".

### Medium

**M1 · N007–N010, N033–N034, N071–N089 · the opening question is never answered, and the story does not close.**
N033 says "Now let us answer Divya's opening question" and goes straight to the four tiers; the answer ("not the
branch manager: Head Office") is never spoken. Chapter 4 then says FTP measures Divya "fairly" but never says what
FTP does to her squeeze. Also, as written, the case (N087–N088a) muddles the risks: with rates falling, prepayment
brings cash **back early** (reinvestment, not refinancing, is the live risk); refinancing risk is the rising-rate
side. **Fix:**
- N034 → "So whose job was it? Not Divya's. Watching rate moves for the whole bank is Head Office's job. Four layers
  do it, under RBI's A-L-M Directions of twenty twenty-five."
- New N075a (after the risk trap) → "Now Divya's squeeze. Her deposit and loan were priced against the day's transfer
  rates, so her slices stay the same. The rate fall lands on Treasury's slice, where the rate risk belongs."
- N088 → "Three risks hit together. First, the loan money comes back years early and must be lent again at lower
  rates: that is the borrower's option, and reinvestment risk."
  N088-new-b → "Second, the cash ladder Treasury planned on is now wrong: that is liquidity risk. Third, old costly
  deposits against cheaper new loans squeeze the margin: that is interest rate risk."
  Card: "1. Embedded option → reinvestment risk · 2. Cash ladder changes → liquidity risk · 3. NIM squeeze → interest
  rate risk". Keep "refinancing" only as the rising-rate mirror ("when rates rise, it is the deposit side that bites").

**M2 · Header, N007, N044, N046, N071, N076 · character and bank clash.**
In C01b (locked) **Arjun is the forex dealer** at **Kaveri Commercial Bank** whose manager signed his confirmations;
here Arjun is the **Treasury Head** of "Kaveri Bank". Module C closed at **South Bank** (Meera dealer, Farhan Mid
Office, C04b–C09b). The D drafts are themselves mixed (D01: "Meera at Deccan Commercial Bank", a clash already noted;
D02: Arjun; D04: Kaveri Bank; D05 and D07b: Kaveri Commercial Bank). **Fix:** pick one bank for Module D at the D01
review and use it here. Recommended: **South Bank**, so the class continues from C09b: Divya is a South Bank branch
manager; the Treasury Head gets a new name not used elsewhere (e.g. "Mr. Venkat, South Bank's treasury head"); a
one-line nod "Farhan's Mid-Office numbers go straight to this table" at N038 ties to C07. If the module keeps Kaveri
Commercial Bank instead, rename Arjun here anyway (he is a dealer, not the head).

**M3 · N003–N005, N001 · warm-up does not answer D01's homework; exam note overstated.**
D01's draft homework (N115) is "draw the sixteen-schedule map and mark NABARD refinance, standard asset provisions
and income tax"; its preview (N116) is "short deposits, long loans: who manages the mismatch?". D01b asks a fresh
overdue-deposit question and an LCR figure instead. D01 is under review in parallel, so **D01b's warm-up must
answer whatever D01's final homework is** (with the draft homework: refinance → Schedule 4 Borrowings; standard asset
provisions → Schedule 5 Other liabilities and provisions; income tax → the P&L, under provisions and contingencies:
check against D01's final fact sheet), and its hook should pick up D01's preview ("Last class ended on a question:
who manages the mismatch? Today, the answer has a name."). N005 "appeared in three recent exam cycles": the tagged
items show **two** (Jun 2023 three questions; Jul 2024 three items), plus a full paper. Replace with "ALCO questions
come up in this exam again and again." Also vary the opening shape from D01 (spec: never the same in consecutive
lessons): D01 opens greeting-first, so D01b could open with the trap question at 0:00 or Divya's moment, greeting
after.

**M4 · N048, header "Not in this video" · derivatives are behind the learner, not ahead.**
N048 says "you will study their full mechanics in our derivatives classes", and the header says "upcoming". Module C
(C08 futures, C08b FRA / swaps, C09 options) comes **before** Module D and is locked. **Fix:** N048 → "To hedge what
is left beyond the limits, Treasury uses the tools from our derivatives classes. One line each." Header: "derivative
products (taught in C08–C09b)". Same for the IRRBB / gap items: "later in Module D (D05–D06b)".

**M5 · N061, N070–N071 · recall question asks for a fact never taught.**
N070 asks who approves a new OTC derivative product after CCO and CRO sign-off; the answer "the Board" (N071) was
never said in N061. Market-makers in OTC Derivatives Directions 2021 para 4.3.2 (CCO and CRO sign off) and 4.3.3
("All new products shall be approved by the Board of Directors (or equivalent forum)"). **Fix:** N061 → "The
derivative policy sets risk appetite and permitted products. A new product needs sign-off from the C-C-O and C-R-O,
the chief compliance and chief risk officers, then the Board's approval." (Split if over 25 words.) Also gloss O-T-C
("over the counter, a deal made directly between two parties, not on an exchange") at N070.

**M6 · N001, N098, greetings.md · greeting and goodbye shapes reused.**
"Welcome back to class, everyone" sits next to D04's "Welcome back, everyone"; "That wraps up …" opens the goodbyes
of A18, A22, D04, D06 and D06b; the goodbye also says "tonight" and "I'll see you next class" (spec: never "see you
in the next class"). **Fix (checked against greetings.md):** greeting "Good evening, and thanks for staying with me.
Last class we stocked the two shelves; today we meet the people who steer them." Goodbye "So now you know who steers
the shelves and how the margin is shared. Draw the three slices once from memory, and we meet again with loan
accounts." Update the D01b row in `greetings.md` (Module D section).

**M7 · N072, N062, N040 · who runs FTP: ALCO or Treasury? (book vs RBI; a confusion point).**
The book says transfer pricing is "in the domain of bank's treasury"; RBI ALM Directions 2025 para 26(7) says ALCO
decides the transfer pricing policy. Both are true at different levels, and options will use either phrase. The
script says each once, never side by side. **Fix:** after N072 add "Who owns this? ALCO decides the transfer pricing
policy. Treasury runs it every day and sets the rates. In exam options you may see either: both are right at their
level." Card: "FTP policy → ALCO (RBI para 26(7)) · FTP rates and daily running → Treasury". Also say in N073 that
the ingredients are **bank practice** (RBI para 61 only says "may" use a market-based mechanism): "Banks usually
build it from three parts…"

**M8 · N025, N049, header "Say it right" · "IRS" means two things in one lesson.**
N025 says "Interest Rate Sensitivity statement" and N049 "Interest Rate Swap"; the cue cards use "IRS" for the swap
and the fact sheet uses "IRS" for the statement. A non-banker will mix them; an exam option may too. **Fix:** in
N049 add "Careful: I-R-S here is the swap. The I-R-S statement from chapter one is the ladder of buckets." Card
"IRS = Interest Rate Swap (tool) · IRS statement = Interest Rate Sensitivity (ladder)".

**M9 · Fact sheet table layout garbled (see "[F] citation check").** Restore the id column before lock (tags are
right, the table is hard to audit).

### Low

- **L1 · N016–N017 · spoken list vs card.** N016 speaks "new products" as the fourth force; the card shows
  "embedded options" instead, and N017 then "adds" embedded options as a sixth. Make spoken and card match: five
  forces "deregulated rates · competition · volatility · new products with customer options · tighter rules", then
  N017 explains the option in plain words ("a customer's right to change the timing: a borrower repays early when
  rates fall, a depositor breaks an FD when rates rise").
- **L2 · N047 · jargon.** "removing equity risk raises earnings volatility" → "Earning on long loans from short
  deposits is how a bank makes money. And if you lock the bank's net worth against every rate move, yearly earnings
  start to swing instead. So the bank chooses a balance."
- **L3 · N024 · gap sign without its effect.** Add one line (D05 teaches the sums): "A positive gap gains when rates
  rise; a negative gap gains when rates fall." It is in F11 and is a common one-mark item.
- **L4 · N029–N030 · edge case.** "three years left" sits exactly on the 1–3 year edge (correct, para 266 "over 1
  year and up to 3 years") but invites a doubt. Use "two and a half years left" or keep three years and say "up to
  three years includes three".
- **L5 · N025 cue · "11-bucket ladder (1–28 days to >15 years)".** Para 266: ten time buckets **plus** non-sensitive
  = 11 rows. Card: "10 time buckets + non-sensitive".
- **L6 · N042 · plain words.** "go up by ten a-m" → "must be on the bank's website by ten in the morning, with ten
  minutes' grace." Gloss "bulk deposit" ("one deposit of three crore rupees or more").
- **L7 · N078, N080, N081a · "a year".** Say "eight lakh rupees a year on ten crore", so the learner knows the slice
  is annual.
- **L8 · Depth items not in the draft (one line each, optional for length):** C7.1 "very long deposits are
  discouraged for rate risk, not credit risk"; C7.2 "replacing loans with marketable paper improves liquidity";
  C7.5 "a monitoring committee of senior executives checks compliance; a copy of the policy is filed with RBI"
  (book); C7.1 "committed credit lines count in liquidity". Record in the c2 header which were left out and why.
- **L9 · practice Q8 · "15–30 days bucket" is an SLS (liquidity) bucket, not an IRS bucket.** RSA / RSL live in the
  IRS statement (para 266: 1–28 days, 29 days–3 months…). Change to "29 days to 3 months bucket". Also answer (b)
  says "liquidity/refinancing": align with M1 ("liquidity, reinvestment and interest rate risk").
- **L10 · Rule-version card.** Trim to what the lesson teaches: ALM Directions 2025 (28 Nov 2025); Interest Rate on
  Deposits Directions 2025 (updated 1 Oct 2026); Investment Portfolio Directions 2025 (updated 1 Oct 2026);
  Market-makers in OTC Derivatives Directions 2021; RMIBD (**updated 3 Dec 2026**, as the C lessons now cite); FEDAI
  Code (8 May 2025); "as at 31 December 2026". Drop BCBS SRP98 (not RBI text) and the Rupee IRD line unless N049
  cites it.
- **L11 · Header "Say it right".** Under the 2026-12-07 rule acronyms are written plain and `say_it_right.py`
  handles them; drop "AL-co", "FIM-da", "FED-eye" hints unless they are in `say_it_right.json`. Check that FIMMDA
  and FEDAI read as words there (else add to `keep_spelled` notes in the Module A session's shared-file list).
- **L12 · coverage.csv.** D1.2, D1.3, C7.1 and C7.4 still say **D01**; the plan and this script make D01b their home.
  Module D session: change D1.2 and D1.3; list C7.1 and C7.4 in `D/STATUS.md` for the Module A session to apply.
- **L13 · Book's FTP example shows a negative deposit slice** (deposit at 7 %, bought by treasury at 6 %: the branch
  bears the 1 %). One line helps: "A slice can be negative: if a branch pays more for a deposit than its transfer
  rate, that branch loses on it."
- **L14 · Header status / length lines** still say "12–15 min" and "c1, 2026-11-24": update to the 18–20 min rule
  and the c2 date.

## Examiner block (10 hard IIBF-style questions; does the lesson answer them?)
| # | Question | c1 answers? | After fixes |
|---|---|---|---|
| 1 | As per RBI, ALCO is headed by: (a) CRO (b) Treasury Head (c) CEO/CMD or ED (d) Chairman of the Audit Committee | yes (N037) | yes |
| 2 | Which body approves the bank's liquidity risk tolerance and reviews the liquidity policy at least annually? | yes (N035, N064) | yes |
| 3 | Under RBI's ALM Directions, the transfer pricing policy of a bank is decided by: (a) Board (b) ALCO (c) Treasury (d) RMC | yes (N040, N091), but the book's "domain of treasury" wording is not reconciled | yes (M7) |
| 4 | After FTP, the profit of a lending branch reflects: (a) interest rate risk (b) liquidity risk (c) credit risk only (d) all market risks | yes (N075) | yes |
| 5 | Which of the following is NOT within ALCO's purview? (a) liquidity policy (b) transfer pricing (c) credit risk policy (d) derivatives policy | **no** | yes (H2) |
| 6 | Limits on intra-day and overnight positions and stop-loss are prescribed in which policy? | **no** | yes (H2) |
| 7 | A 7-year fixed-rate loan given 5 years ago, and a floating-rate loan repricing in 2 months: buckets in the IRS statement? | partly (fixed-rate yes; floating-rate only on a card) | yes if N026 speaks both (it does; add a two-line example) |
| 8 | Deposit 6.5 %, 3-yr FTP 7.2 %, 5-yr FTP 7.9 %, loan 10.4 %: Treasury's mismatch spread? (0.70 %) | yes (method N081) | yes |
| 9 | Liquidity risk becomes interest rate risk because: (a) deposits must be refinanced at market rates … | yes (N021, N032–N033) | yes |
| 10 | Economic equity ratio is: (a) Tier 1 ÷ RWA (b) owners' funds ÷ total assets … ; a fall indicates? | yes (N022–N023) | yes |
| (11) | A bank with a positive gap in a bucket: effect on NII when rates rise? | partly (sign only) | yes (L3) |

Score c1: 7 yes, 2 partly, 2 no of 11 → after fixes all yes.

## Depth, book and teaching-method checks
- Plan's 19 v3 additions: all present except that (16) "five policies" must become six (H2); (6) case needs M1;
  (10) treasury role present; (19) deposit-rate rule present and verified.
- depth/D.md D1.2–D1.3 "Add to our plan": all present. depth/C.md C7.1–C7.5: present except L8 items and the
  integrated-risk-policy framing (H2).
- Book check (Unit 25): no stale figure in the draft; scope gaps H2 and M7.
- Teaching-method §7 (30 items), main misses: named slots instead of story-bound moves (H1); confusion points not
  spoon-fed with a second example (H1 list; the FTP split does have a "your turn" and an error card: good); opening
  question unanswered (M1); close uses the same "fill the mind map" shape (H1 N093). Good: one question per idea,
  pause before answers, wrong belief named and broken (N012–N013, N046–N047), sum shown with keys and checked two
  ways, homework feeds the next lesson.
- Facts: no stale RBI figure; no CRR / repo number spoken (so the 1 Dec 2026 CRR 90 % and 4 Dec 2026 repo 6.00 %
  changes do not touch this lesson); illustrative rates (6.80–10.20 %) are plausible against repo 6.00 %.

## Hand-over
- **For the D01b c2 author:** fix H1–H2 and M1–M9 as worded; L-items where length allows (record skips). Then
  `plain_check.py` 0, `template_lines.py` empty, `sameness.py --lesson D01b` clean, `voice_lint.py --fresh` 0, then
  re-review (c2).
- **D01 ↔ D01b:** D01b's warm-up must answer **whatever D01's final homework is** and pick up D01's final preview;
  settle the Module D bank and names at D01's review (recommended South Bank; Meera stays South Bank's dealer, so
  "Meera at Deccan Commercial Bank" in D01 must change) and carry them here.
- **For D02:** its warm-up answers D01b's homework: deposit slice 7.00 − 6.00 = **1.00 %**, lending slice
  9.80 − 7.50 = **2.30 %**, Treasury 7.50 − 7.00 = **0.50 %**, total **3.80 %** = 9.80 − 6.00. Its hook picks up
  D01b's preview ("when does a missed instalment move a borrower from Standard to SMA and NPA?"): SMA, special
  mention account, and NPA, non-performing asset, must get their full forms there (plain_check). Keep the same bank
  and branch manager as D01b; D02's draft uses "Arjun", which clashes with C01b's dealer (rename). New greeting,
  not "Welcome back" or "That wraps up". Book check D-S1: IRACP Directions 2025, old Master Circular figures as
  traps.
