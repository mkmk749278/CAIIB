# C07 c5 · independent content review (review_c5)
Reviewer: fresh-context content reviewer, 2026-12-08. Scope: CONTENT only (facts, coverage, chain, spec, examiner). A separate reviewer does the listener (flow) pass.
Read: `script_class.md` (c5), `../C07b/script_class.md` (c1), `script_class_c4.md`, `research/bfm/facts/C5.1-C5.3_C07.md`, `course/spec/lesson_spec.md`, C06 close, C08 warm-up, `research/bfm/depth/C.md` §C5.1–C5.3, IIBF book Unit 23 (`tools/research/book_unit.py C5`), `course/bfm/greetings.md`.

## Verdict: **ADOPT WITH FIXES** (1 High · 5 Medium · 12 Low)

The split works for content: every testable C5.1–C5.3 point that c4 taught is still here or in C07b, the sums are right, the trading-book point is correctly moved after the buckets, and the tools are clean. One spoken claim is wrong (N146, forex and gold capital "across the whole bank" as a coming change) and must go before voicing.

## Tool and length checks
- `plain_check.py`: 0 to fix. `template_lines.py`: nothing listed. `sameness.py course/bfm/A course/bfm/C --lesson C07`: 0 phrases.
- 152 spoken lines, 2,580 words ÷ 140 wpm + 82 s holds ≈ **19.8 min** (the voice text collapses the letter strings, so a little shorter). Within the 18–20 min rule. No line over 25 words.
- Counts match: "three reasons" N019–N021, "three dangers" N023/N026/N027, "three desk words" N030–N032, "three controls" N036, "three kinds" N068–N071, "two moments" N086/N089, "two ways" N120–N121, "four parts" N131, "three things" N151–N152.
- Rule date said once, plainly (N144), with the coming rules after it (N145). Good.
- "This comes in the exam" line: N051 is the one. N037, N068 and N102 give exam words (allowed by "Plain words"). N124 is a second exam claim (L10).

## Sums (each redone two ways, basic 8-function calculator)
| Line | Sum | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| N013–N014 | ₹10 cr, MD 4.5, +10 bps | 1000 × 4.5 × 10 = 45,000; × 10 = 4,50,000 | 10,00,00,000 × 4.5 % = 45,00,000 per 100 bp → ÷ 100 = 45,000; × 10 = 4,50,000 | ✓ |
| N053–N055 | ₹100 cr, MD 5, SL ₹2 cr | 1000 × 5 × 100 = 5,00,000; 2,00,00,000 ÷ 5,00,000 = 40 | ₹100 cr × 5 % = ₹5 cr per 100 bp → ₹5 lakh per bp; 200 ÷ 5 = 40 | ✓ |
| N057–N058 | BPV 4 lakh, SL 1 cr | 1,00,00,000 ÷ 4,00,000 = 25 | 4 lakh × 25 = 1 cr | ✓ |
| N088 | USD 1 m, 85 → 86 | 10,00,000 × 1 = 10,00,000 | 8,60,00,000 − 8,50,00,000 = 10,00,000 | ✓ |
| N089 | USD 1 m × 85 | 8,50,00,000 = ₹8.5 cr | 85 × 10 lakh = 850 lakh | ✓ |
| N117–N118 | √10 × ₹1 cr | 10 √ = 3.1622776 | 3.1623² = 10.0001 | ✓ ≈ ₹3.16 cr |
| N136 | same box L 100 / S 60 | 60 × 5 % = 3 | 60 ÷ 20 = 3 | ✓ |
| N143 | Z1 L 20 / Z3 S 10 | 10 × 100 % = 10 | zones 1–2, 2–3 empty, so all matching is Z1–Z3 | ✓ |
| N076 card / N158 | ₹4,000 cr × 5 % | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ✓ (but see M5) |

## Findings

### High

**H1 · N146 · "One change to know as coming: forex and gold risk will need capital across the whole bank, not only the desk."**
Wrong as a "change". India's market-risk capital rules (Basel 1996 amendment as adopted by RBI, Basel II / III Master Circulars, market-risk section) already charge capital for foreign-exchange risk, open positions in gold and precious metals included, **throughout the bank, banking and trading books**; only the interest-rate and equity charges are limited to the trading book. The 2026 Directions restate this; they do not introduce it. As voiced, a learner will answer "Today FX capital covers only the trading desk" — wrong today and at the cut-off. The fact sheet row F26 ("FX risk … applies to both trading and banking books" listed as a "key shift") carries the same misreading and should be corrected too. (RBI pages refused direct fetches today; the reviewer could not re-open the CA25 PDF. The "throughout the bank" scope is the long-standing Basel / RBI wording; the author should confirm it in CA25 Ch IV and fix F26.)
Fix: delete N146, or replace it with a true, safe line:
> N146 · "The duration method you just learned carries on into those new rules, so nothing you learned today goes out of date."
Card: "Coming 1 Apr 2027: new rulebook · duration method and its rates carry on [F22, F26 MR26 para 49]". If the author wants a scope line, put it where capital is introduced (see M4): "Forex and gold positions already need capital across the whole bank."

### Medium

**M1 · N116 + N125 · "For capital, banks follow Basel… Basel uses ninety-nine per cent over ten days." … "India uses the Standardised Duration Method."**
Heard together, these say "capital uses 10-day 99 % VaR" and then "India uses the duration method", with no link. The 99 % / 10-day standard is for banks allowed to use their own VaR models (internal models approach, MAR30); Indian banks' market-risk charge today is the standardised duration method, not VaR. A learner may answer "Indian banks compute market-risk capital from 10-day 99 % VaR".
Fix:
> N116 · "Where a regulator lets banks use their own V-a-R for capital, Basel, the international rulebook, sets ninety-nine per cent over ten days."
> N125 · "Indian banks do not use their own V-a-R for this charge. RBI prescribes one method: the Standardised Duration Method."
(Keep the Maturity Method on the card only, or explain it: see L6.)

**M2 · N100–N105 · "Market risk itself splits in two… Specific risk hits one issuer… like its credit rating being cut." then N105 "Credit risk, specific: one issuer, its credit spread widens."**
Specific risk is introduced as a part of market risk (N100–N101, F15), then the same event is answered as "credit risk, specific". The two labels clash, and the book (Unit 23) and F15 treat systematic / unsystematic as kinds of market (price) risk. A listener cannot tell which label to tick.
Fix:
> N105 · "Specific risk: one issuer's rating is cut, its credit spread widens, and its bond price falls. The cause is credit; the loss is in price."
Card: "2. Specific (issuer) risk ✓ · cause: credit worsens · loss: bond price falls".

**M3 · Coverage (missing in c4, c5 and C07b) · deal-size limit.**
The IIBF book (Unit 23.1, "Internal Controls": "trading limits … of three kinds: (i) limits on deal size (ii) limits on open positions and (iii) stop-loss limits") and depth checklist C.md §C5.1 ("deal-size limit … [both]") list it; F2 names it. Neither script teaches it, so the examiner question "Which limit caps the value of a single buy or sell deal?" cannot be answered.
Fix (after N045):
> N045a · "The smallest limit is the deal-size limit: the most one single deal may be worth."
Card: "Dealer limits: deal size · open position (daylight / overnight) · stop-loss [F2]".

**M4 · N123 / N159 · "trading book" is never taught in C07, but C07b N039 says "One link back to last class… the trading book is the H-F-T drawer".**
C07 first speaks "trading book" in the preview (N159), unexplained, and never says what the market-risk charge applies to. C07b's "link back" then points at nothing.
Fix:
> N123 · "So RBI makes banks keep capital aside for losses on bonds and shares held to trade, the trading book: the capital charge for market risk."
Card: "Capital charge for market risk: interest-rate & equity risk → trading book · forex & gold → whole bank [F22, F26]".

**M5 · N076 card · bar "₹4,000 cr brokered → ₹200 cr per broker".**
The homework (N158) asks exactly ₹4,000 crore → one broker at most; the answer is on screen twenty minutes earlier. Change the card example.
Card: "₹6,000 cr brokered → ₹300 cr per broker [F11]" (keep the homework at ₹4,000 cr, answered in C07b N005).

### Low

**L1 · N018 · "A trading desk has no such limit, for three reasons."** The three reasons (few dealers, leverage, quick losses) are why treasury risk worries management (F1, book 23.1); they are not why there is no cap (a plain long bond can lose at most its price; leverage and derivatives remove the cap). Fix: "A trading loss has no such natural limit. And three things make treasury risk worrying."

**L2 · N023 · market risk list** omits commodity (F13 summary, book: "liquidity, interest rate, exchange rate, equity and commodity"). Card: add "· commodity (gold)".

**L3 · N028 · funding liquidity** lacks the book's / checklist's example (funding long assets with short borrowings, F14). Fix: "Funding liquidity risk: the bank borrowed short to hold long bonds, and cannot raise cash to repay today."

**L4 · N040 / N042 card (coverage from c4):** Back Office's independent MTM check and dual control over payments (F3); concurrent audit "to the Chief Executive" and the annual system audit (F4) were on c4's cards. Card: "Back Office: confirms · settles · accounts · checks rates · dual control on payments"; "concurrent audit monthly to CEO · annual system audit".

**L5 · N061 / N063 cards (coverage from c4):** NOOPL "(Tier I + Tier II)" and AGL "or tenor-wise PV01 / VaR limits instead" (F8, F9) dropped. Card text: "NOOPL ≤ 25 % of total capital (Tier I + Tier II)"; "AGL ≤ 6 × total capital · or PV01 / VaR limits instead".

**L6 · N125 · "Some books mention a Maturity Method"** — a method named without its meaning (lesson_spec "No word before its meaning" lists exactly this). Either drop it from speech (card only) or add: "the Maturity Method slots bonds by time left alone, without duration."

**L7 · N072 · "limits on outside parties: other banks and brokers."** Exposure ceilings also cover issuers and countries (F2) and are set by net worth / rating, vary with tenor, reviewed at least yearly (book 23.1). Card: "Exposure ceilings: counterparty · issuer · country · broker · reviewed yearly".

**L8 · N096 card** drops c4's "pre-settlement netting" (F18) and the book's DvP point (G-secs settle delivery-versus-payment through SGL; FX cannot, because of time zones). Card: "Netting cuts it · CLS (payment-versus-payment) removes it · G-secs already DvP".

**L9 · N142 · "The charge?"** The answer (₹10 cr) is the horizontal disallowance only; the unmatched ₹10 cr still sits in the net position. Fix: "Zone one long twenty crore, zone three short ten crore, zone two empty. The horizontal disallowance?"

**L10 · N124 · "The exam's sums are on general market risk for bonds."** A second exam claim (spec: at most one). Fix: "Specific risk has its own charge. Today's sums are on general market risk for bonds."

**L11 · N002 / N005 chain wording.** C06's preview spoke of "a dealer… who stops him", not Meera, and yield (N005, "one tool from last class") is from C05. Fix: N002 "Last class ended with a dealer two crore down. Her name is Meera, a dealer in South Bank's treasury…"; N005 "First, a few tools from earlier classes."

**L12 · Header and cue housekeeping.** Confusion-point line ids in the header are stale (VaR is N109–N118, disallowances N132–N143, rule date N144–N145). Close: N154 promises five twigs but the chapters built ten map nodes; N157 lights "warning and cushion" while the nodes were "VaR" and "capital". Align the map names.

## Coverage diff (c4 → c5 + C07b)
Everything c4 voiced is still voiced in C07 c5 or C07b c1 (stop-loss who / sum / error, NOOPL, AGL, Board-not-RBI, daylight > overnight, exposure kinds, broker 5 % / PDs / reasons recorded, three offices, ALCO, market / credit / liquidity, general / specific, pre-settlement vs settlement with ₹10 lakh vs ₹8.5 crore, Herstatt, CLS, credit spread, VaR meaning / not worst loss / not a stop-loss replacement / 95–99 % / 99 % 10-day / √10 / back- and stress-testing, capital charge, duration method, 15 bands / 3 zones / 0.6–1.0 %, four components, 5 % vertical, 40/30/30/40/100 horizontal, 2027 rules, mixed audit check). Card-only items dropped: L4, L5, L8 above, and the "≥ 50 bps" credit-spread mark-up (now "fact sheet, not voiced"; acceptable). Missing in both old and new, from the book / checklist: deal-size limit (M3); currency-wise vs aggregate position limits (book 23.1; optional card line); exposure-limit basis and yearly review (L7).

## Chain
- C06 → C07: homework (₹10 cr, MD 4.5, +10 bps) answered correctly in N012–N014; C06's question "who stops him, and at what number?" carried as N004 and answered at N055. Wording nit L11.
- C07 → C07b: goodbye "next class, we sort the bank's bonds into buckets" and preview N159 match C07b's greeting and Chapter 1. Homework ₹200 cr answered in C07b N005 (but see M5). "Trading book" link: M4.
- Greeting unchanged from c2 and unique; goodbye unique in `greetings.md`.

## Examiner (8 questions; can C07 + C07b answer?)
1. NOOPL and AGL: who fixes them, and is prior RBI approval needed? → Yes (N064).
2. NOOPL cap and AGL cap as multiples of total capital? → Yes (N061, N063).
3. Book ₹50 cr, MD 4, stop-loss ₹1 cr: basis points to trigger? (BPV ₹2 lakh → 50 bps) → Yes (N052–N058).
4. USD 2 m bought at 84 for one month; counterparty fails before settlement, replacement at 84.50. Loss and risk name? (₹10 lakh, pre-settlement) → Yes (N086–N091).
5. One-day 99 % VaR ₹2 cr; ten-day? (≈ ₹6.32 cr) → Yes (N117–N118).
6. Horizontal disallowance between zones 2 and 3? (40 %) → Yes (N140).
7. Which limit fixes the maximum value of a single deal? → **No** (M3).
8. Capital charge for forex and gold open positions applies to: (a) trading book only (b) whole bank? → **Answered wrongly** by N146 (H1).
Also checked: "Market risk capital in Indian banks is computed by: 10-day VaR / Standardised Duration Method" → at risk of a wrong answer until M1 is fixed.
