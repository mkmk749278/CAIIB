# C09 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07): `script_class.md` c1 (116 spoken lines, **1,891 spoken words** without the [warmly] tags;
  **≈ 1,934 when read aloud** with every letter string spelled (U-S-D I-N-R = 6, S-P-A-N = 4, I-T-M = 3 …);
  **no digits** in any N-line; **no 4-decimal figure spoken** (largest "one point two zero", "zero point six zero");
  **2 lines over 25 words read aloud** (N028 = 26, N101 = 26); **no lesson code spoken**), `numericals.md` (5 sums +
  homework), `practice.md` (8 items), `map_nodes.md`, `review_pending.md`, `voice_class.md` / `voice_page_class.html`
  (built from this unreviewed draft: rebuild after the fixes), fact sheet `research/bfm/facts/C6.3_C09.md`, plan §C09
  (`plans_C.md` line 484) and §C09b (line 511), `depth/C.md` C5.4 and C6.3 (+ the "Add to our plan" table),
  `depth/A.md` A1.5 (option items 3–7), `book_check_B-C-D.md` (Module C), `iibf_book.md` + book Unit 24 §24.3.2 and
  §24.5 (via `book_unit.py C6`), `items_tagged.csv` and `fullpaper_tagged.csv` (C-DERIV rows), `importance_map.md`
  (C-DERIV 4/7), `greetings.md` (all modules), C08b c3 (locked) N094–N096 and `review_c2.md` "Hand-over to C09",
  C09b c1 (draft) header and N001–N014, Module A option content (A05, A06: none beyond the FEDAI *option-period
  forward*; A19 ECB call/put line), PLAYBOOK §5b / §5e, `lesson_spec.md`, `teaching_method.md` §7.
- **Verdict: ADOPT WITH FIXES.** The skeleton is the plan's (four chapters, hockey sticks, two-colour premium bar, the
  covered-call opening answered in chapter four), and every sum is right to the rupee. The fixes are the usual Gemini
  set plus two content points:
  - **Warm-up:** it doesn't answer C08b's homework (₹99,369.22), and it doesn't pick up C08b's "right to say no".
    It also says "Phone on silent".
  - **Story:** "Investor Meera" and "Deccan Infra" (Meera is South Bank's dealer).
  - **Rule card:** stale (RMIBD "updated 1 Oct 2026").
  - **Short put loss spoken as "open-ended"** (N068): wrong; it stops at strike minus premium.
  - **"Forward premium is not a driver"** is taught as a hard fact. No source holds it, and for currency options the
    two interest rates (the forward premium's own inputs) are pricing inputs. Reframe it as the book's forward-vs-option
    contrast.
  - **No currency-option hedge at all** (C5.4 and book §24.3.2: an exporter buys a dollar put, an importer a dollar
    call). Book points are also missing: time value is highest At-the-Money, and the "seller's loss is always
    unlimited" trap.
  - **Fact sheet:** id and source-id columns shifted by one row.
  - **Length:** ≈ 15.0 min (15.3 read aloud).

  No High findings. After the fixes below: **14.5 min written, ≈ 14.6 read aloud**.
- **Counts: 0 H · 8 M · 9 L.**
- **Length:** 116 spoken lines, **1,891 words** ÷ 140 wpm = 13.51 min, plus **90 s of holds** (23 holds: N003 3,
  N005 3, N011 3, N019 3, N027 3, N030 3, N032 3, N035 3, N037 3, N052 3, N054 3, N056 3, N058 3, N061 3, N077 8,
  N079 15, N082 3, N084 3, N087 3, N103 3, N105 3, N108 5, N110 5 = 90 s), ≈ **15.01 min**.
  - Read aloud: 1,934 words ≈ **15.32 min**, which is over the 12–15 window. The header's "≈ 15.0 min at 150 wpm" uses
    the wrong rate; at 140 wpm the written figure is 15.0 and read aloud is 15.3.
  - Lines over 25 read aloud: N028 (26), N101 (26). No digits. No lesson code spoken ("C6.3 & C5.4" only on the N111
    card).
  - **Spoken initialisms to change:** "U-S-D I-N-R" (N032, N070, N107) → "dollar-rupee" (house rule). "I-T-M / O-T-M"
    in a question (N054, N108) → the full words, which the lesson teaches.
  - **After all fixes (M1–M8 applied mechanically to a copy and counted):** 110 lines, **1,818 words** ÷ 140 = 12.99 min
    + 89 s holds = **14.47 min**; read aloud ≈ 1,840 → **≈ 14.6 min**. 0 lines over 25 (longest N003 at 25 read aloud).

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| RBI MD – Risk Management and Inter-Bank Dealings, **"Updated as on December 03, 2026"**, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10485 | **1(i)(3)/(4):** covered FX call (put) option = a written OTC FX call (put) where the writer holds a long (short) position in the underlying. **1(i)(27):** leveraged derivative = payout can exceed the notional, or multiplier > 1.0. **2.1(ii):** non-retail = AIFIs, NBFCs, insurers, pension funds, MFs, AIFs, residents with net worth ≥ ₹500 cr or turnover ≥ ₹1,000 cr, non-individual non-residents; opt-in / opt-out (2.1(iv)–(v)). **2.2(ii):** retail users may **purchase** European FX call and put options and call / put spreads only. **2.2(iii):** non-retail may also write **covered** FX calls / puts and use "any other" FX derivative except leveraged derivatives. Every OTC option named is European. **3.2:** exchange-traded currency options are European, up to 12 months, on **seven pairs** (USD-INR, EUR-INR, GBP-INR, JPY-INR, EUR-USD, GBP-USD, USD-JPY). **3.4(iii)–(iv):** cash-settled in INR; INR pairs settle at the **FBIL Reference Rate**; premium in INR. **3.4(i)(a):** USD 5 m without underlying across all INR pairs and exchanges (not voiced here; C08 taught it). "Structured derivative" is not defined here: Part E points to the 2021 Market-makers Directions. **No "Annex XXII" exists.** The fact sheet cites "RMIB26 Annex XXII(b), (d), (e), (h), (m)–(o)" five times (M7) |
| RBI MD – Rupee Interest Rate Derivatives Directions, 2025, **"Updated as on September 22, 2026"**, https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13214&Mode=0 | **2.1(v):** European option = exercisable only on expiry. **2.1(x)–(xiii), (xvi), (xxix):** IR call / put option, cap (series of caplets, calls), floor (series of puts), collar (buy cap + sell floor), swaption (option on an IRS), reverse collar. **2.1(xx):** leveraged derivative. **5.3(i):** retail may be offered FRAs, swaps, European options, caps, floors, collars and reverse collars. They "shall only buy" options, caps and floors, and collars are allowed only with no net receipt of premium. **5.3(ii):** non-retail may also use **swaptions** and "any other IRD product" except leveraged derivatives and derivatives on derivatives. **Matches** N100 (retail buy-only) and F28 / F29; supports the cap / floor / collar / swaption card in L5 |
| RBI MD – Market-makers in OTC Derivatives Directions, 2021, **"Updated as on February 21, 2025"** (not repealed), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12163 | **2.1(xxiii):** generic derivative = FRA, FX forward, IRS, FX swap, currency swap, CDS, European IR call / put, European cap, European floor, European FX call / put, bond forward. A structured derivative is "an OTC derivative other than a generic derivative". **5.1.3(iv):** enhanced due diligence before offering a structured derivative. **No retail ban or leveraged ban in this text:** those sit in RMIBD 2.2 and RIRD 5.3 (N100–N102 cards should cite them; M3 / L5) |
| NSE currency derivatives contract specification (INR pairs), https://www.nseindia.com/products/content/derivatives/curr_der/cd_contract_specifications.htm (search snippet; full table not opened) | USD-INR unit of trading **USD 1,000**; European calls and puts; premium quoted in INR ✓ (N029). The fact sheet's NSE URL `nseindia.in` is wrong (M7) |
| SEBI Circular CIR/DNPD/6/2010 (27 Oct 2010), European-style stock options | Not re-opened. Standard and long-settled: stock options on Indian exchanges have been European since 2011. Fine as cited |
| IIBF book §24.3.2, §24.5 (depth only, never a source) | Points the lesson lacks: (1) **time value is highest for an ATM option**; (2) ITM options cost more than OTM, and a longer expiry costs more; (3) an **exporter buys a USD put, an importer a USD call**; (4) a USD put is also an INR (yen) call; (5) the forward-vs-option table, where the forward premium is the interest differential and the option premium depends on strike, volatility and rates (this is where the "forward premium is not a driver" class claim comes from); (6) moneyness as "strike better / worse than the market"; (7) IR options from 31 Jan 2017 (European options, caps, floors, collars). **Stale or loose book lines:** "after 2008 American options are prohibited… in India we use only European"; "option seller's potential loss is unlimited" (wrong for a short put); "exporters and importers can book, cancel and rebook options" (rebooking barred from Oct 2026: C09b's topic). See M4, M6, L3 |
| C08b c3 (locked) N094–N096 and `review_c2.md` "Hand-over to C09" | Homework 6×9 FRA → **₹99,369.22, buyer → seller** (re-solved below). Preview: "protection when rates move against you, but freedom to walk away". Goodbye: "next class, we buy the right to say no". **C09 c1 answers none of it** (M1) |
| C09b c1 (draft) N001–N014 | Greeting "Tonight we open the rulebook behind every derivative deal". The opening has the exporter Mr. Ramesh cancel a **forward** in Nov 2026 and ask to rebook. C09's N113 preview fits this (keep "forward", M1). C09b's N003–N005 answer a made-up call sum, **not** C09's homework (₹1,200 net loss): a note for C09b's review is at the end |
| `items_tagged.csv`, `fullpaper_tagged.csv` | Call (Jun 2023, Jun 2025), ATM / ITM / OTM (Dec 2023), put (Jun 2025), call and put + derivative case (Dec 2025); FP1 Q12 (call right), Q92 (put ITM if…); undated set Q6–Q9 (put, call, covered call on 100 shares). N007's "four recent exam cycles, including case sets" ✓ |
| `greetings.md` | Draft greeting "Keep a pen and your basic calculator close; tonight…" sits close to D07b ("Keep your basic calculator close"). The goodbye's "rest well, and I'll meet you in the next class" is A19's / A20's / D01's / D05's / D07b's wording. Neither picks up C08b or hands over to C09b (M1). "Nice and settled", "what that right costs", "Every right has its price" and "the rulebook behind it" appear nowhere in the register |

## Sums (basic calculator, twice)
| Line | Keys (way 1) | Check (way 2) | Result |
|---|---|---|---|
| **Warm-up (new)** · C08b homework: buy 6×9 FRA, ₹10 cr, FRA 6.20 %, ref 5.80 %, 92 d | 100000000 × 0.4 % = 400000 × 92 = 36800000 ÷ 365 = 100821.92; 0.058 × 92 = 5.336 ÷ 365 = 0.01461918 + 1 = 1.01461918; 100821.92 ÷ 1.01461918 = 99369.22 | legs 100000000 × 6.2 % × 92 ÷ 365 = 1562739.73; × 5.8 % … = 1461917.81; difference 100821.92 ÷ 1.01461918 = 99369.22; 99369.22 × 1.01461918 = 100821.92 | **₹99,369.22, buyer → seller** (ref < FRA rate) ✓ = C08b numericals |
| **Sum 1** · N047–N048 (S 525, K 510, prem 22) | 525 − 510 = 15; 22 − 15 = 7 | 15 + 7 = 22 | IV ₹15, TV ₹7 ✓ |
| **Sum 2** · N070–N076 (10 lots = USD 10,000, K 84, prem 0.60, S_T 85.20) | 85.2 − 84 = 1.2 − 0.6 = 0.6 × 10000 = 6000 | BE 84 + 0.6 = 84.6; 85.2 − 84.6 = 0.6 × 10000 = 6000; gross 1.2 × 10000 = 12000 | **+₹6,000 buyer, −₹6,000 seller**; wrong answer ₹12,000 ✓ |
| **Sum 3** · N077–N078 (put, 100 sh, K 500, prem 18, S_T 465) | 500 − 465 = 35 − 18 = 17 × 100 = 1700 | BE 500 − 18 = 482; 482 − 465 = 17 × 100 = 1700 | **+₹1,700** ✓ |
| **Sum 4** · N079–N080 (call, 100 sh, K 520, prem 14, S_T 505) | lapses; 14 × 100 = 1400 | max loss = premium paid = 1400 | **−₹1,400** ✓ (traps −₹1,500 / −₹2,900) |
| **Sum 5A** · N094–N097 (100 sh @ 500, short call K 520, prem 15, S_T 540) | 540 − 500 = 40 × 100 = 4000; 540 − 520 = 20; 15 − 20 = −5 × 100 = −500; 4000 − 500 = 3500 | cap (520 − 500 + 15) × 100 = 3500 | **+₹3,500** ✓ (trap ₹5,500) |
| **Sum 5B** · N098–N098a (S_T 490) | 490 − 500 = −10 × 100 = −1000; 15 × 100 = 1500; 1500 − 1000 = 500 | BE 500 − 15 = 485; 490 − 485 = 5 × 100 = 500 | **+₹500**, BE ₹485 ✓ |
| **Ch 2 check** · N054–N057 | put S 480 K 500: 500 − 480 = 20 | — | ITM, IV ₹20 ✓; OTM call ₹9 → IV 0, TV 9 ✓ |
| **Ch 3 check** · N082–N083 | 90 − 4 = 86 | — | put BE ₹86 ✓ |
| **Mixed check** · N107–N109 (put K 85, prem 1, S_T 84) | 85 − 84 = 1 − 1 = 0 | BE 85 − 1 = 84 = S_T | ITM, net ₹0, no early exercise ✓ |
| **Homework** · N112 (100 sh @ 500 + put K 500, prem 12, S_T 450) | 450 − 500 = −50 × 100 = −5000; 500 − 450 = 50 × 100 = 5000; 12 × 100 = 1200; −5000 + 5000 − 1200 = −1200 | floor (500 − 500 − 12) × 100 = −1200 | **−₹1,200** ✓ (C09b must answer it) |
| Practice Q2 | call OTM: IV 0, TV 11; put 500 − 480 = 20, 26 − 20 = 6 | — | (c) ✓ |
| Practice Q6 (5 lots, K 85, prem 0.45, S_T 86.10) | 86.1 − 85 = 1.1 − 0.45 = 0.65 × 5000 = 3250 | BE 85.45; 86.1 − 85.45 = 0.65 × 5000 = 3250 | **+₹3,250** ✓ |
| Practice Q7 (write put K 600, prem 20, S_T 565) | 600 − 565 = 35; 20 − 35 = −15 × 100 = −1500 | BE 580; 565 − 580 = −15 × 100 | **−₹1,500** ✓ |
| Practice Q8 (100 sh @ 400, short call K 420, prem 12, S_T 445) | 445 − 400 = 45 × 100 = 4500; 445 − 420 = 25; 12 − 25 = −13 × 100 = −1300; 3200 | cap (420 − 400 + 12) × 100 = 3200 | **+₹3,200** ✓ |

The largest entry is 100,000,000, so everything fits in 12 digits. No √ is used. "A × B %" gives A × B ÷ 100 on a basic
calculator. **No Black-Scholes or other formula is computed** (it is only named), so nothing needs ln or e^x. The plan
asks for no put-call parity, cap / floor / collar or Greeks sum, and none is in the lesson. The `numericals.md` calculator
list omits Tax+ / Tax− (L7).

## [F] citation check
The script's [Fn] are **by position** in the fact sheet's Points tables and all point to the right row: N014–N016 [F1,
F4] · N017 [F2, F5] · N018 [F3, F5] · N021–N022 [F4] · N023–N026 [F6] · N028–N029, N033 [F6, F7, F8] · N038 [F9] ·
N039–N041 [F10] · N042, N046 [F11, F13] · N043–N045 [F12] · N049 [F13, F31] · N050–N053 [F14, F15, F16] · N062–N064 [F17]
· N066 [F18] · N067 [F19] · N068 [F20–F22] · N069 [F32] · N089 [F23] · N090–N091 [F24] · N092–N098a [F25] · N099–N102,
N106 [F26–F30]. **The sheet's own id column is shifted one row down.** Each row's last cell carries the *next* row's id:
"Option definition" shows F2, and the last row of each table shows the next table's heading. The Sources table is
shifted the same way: RMIBD's row ends "IRD25", and the BIS row ends "Points: option basics…". So no row can be read by
its printed id (M7).

Whether each source holds its point:
- **Hold:** RMIBD 2.2 / 3.2 / 3.4 (F7, F26, F28), RIRD 2.1 / 5.3 (F6, F8, F28, F29), MMOTC21 2.1(xxiii) / 5.1.3(iv)
  (F27). SEBIIE (SEBI investor-education MCQs) is acceptable for standard option theory (F1–F5, F9–F13, F17–F25).
- **Do not hold:**
  - F15 ("forward premium is not a driver": no cited text says it).
  - F30's SPPI clause (INV25 FAQ numbers not verifiable; C07 already dropped an unverified SPPI claim).
  - F32's "ELM 1.5 %" (BSE master circular URL not opened; unverified).
  - The five "Annex XXII" pointers.
  - BISMAR21, which is not a source for option payoffs at all.

## Findings

1. **Medium · Warm-up: no homework answer, no pick-up of C08b, physical-room cue (N001–N006; checklist 2, 29).**
   - C08b set the 6×9 FRA homework and ended "next class, we buy the right to say no". C09's N001 is a generic
     greeting, and N003–N004 recall C08b's *opening* (pay fixed), not its homework.
   - N005–N006 reach back to C01b (more than ten lessons back) for a daylight-limit fact unrelated to today.
   - N002 "Phone on silent" is a physical-room cue (§5b).
   - The goodbye repeats the "rest well, and I'll meet you in the next class" frame and does not hand over to C09b's
     "rulebook" opening.

   Replace (the recall of C08's futures obligation sets up today's "right without obligation"):
   - N001 · "[warmly] Nice and settled, everyone? Last class promised the right to say no; today we find out what that right costs."
     Card `C: rule-version card (finding 3) · S: notebook page; title "Options: choice, premium, and payoff"`
   - N002 · "Notifications on silent, calculator out, and homework first."
     Card `S: desk + 8-function calculator icon`
   - N003 · "A ten-crore six by nine F-R-A, bought at six point two zero; the reference fixed at five point eight zero. Who pays whom?"
     Card `S: homework card "Bought 6×9 FRA · ₹10 cr · FRA 6.20 % · reference 5.80 % · 92 days · who pays?"` · H: 5 s
   - N004 · "The buyer pays the seller ninety-nine thousand, three hundred sixty-nine rupees, twenty-two paise, because rates fell below the F-R-A rate."
     Card `N: "100000000 × 0.40 % × 92 ÷ 365 = 100821.92 · 0.058 × 92 ÷ 365 + 1 = 1.01461918 · 100821.92 ÷ 1.01461918 = ₹99,369.22 · buyer → seller ✓"`
   - N005 · "And from two classes back: does a futures buyer hold a right, or an obligation?"
     Card `S: recall card "Futures buyer: right or obligation?"` · H: 3 s
   - N006 · "An obligation, and the seller has one too. Today's tool gives one side a right instead."
     Card `N: "Futures: both sides obliged (daily margin) · Option: buyer's right ✓"`
   - N114 · "[warmly] Every right has its price, and you can count it now. Keep that thought; next class, we open the rulebook behind it."
     Card `S: end card "See you in the next class"` (drop "C09 complete": no lesson code on screen at the end card either)
   - Header "Greeting / goodbye" and the `greetings.md` C09 row → the N001 and N114 text above.

2. **Medium · Story: "Investor Meera" and "Deccan Infra" (header, N009–N012, N047, N077, N092–N098, N112;
   numericals, practice, map).** Meera is South Bank's G-sec dealer in C04b–C08b (Farhan in Mid-Office). Making her a
   shareholder in the next video confuses the running story. The sums don't need a company name. Rename the investor to
   a South Bank customer, Mr. Iqbal (the name is used nowhere else in `course/bfm/`), and drop "Deccan Infra" everywhere.
   Sum 2 becomes the bank's importer client, which also serves finding 6.
   - N009 · "Picture Mr. Iqbal, a South Bank customer, holding one hundred shares bought at five hundred rupees each."
     Card `S: portfolio card "Mr. Iqbal (illustrative) · 100 shares @ ₹500"`
   - N010 · "He expects the price to stay flat for a month, and wants extra income without selling."
   - N011 · "Should he buy a put, or sell a call? Pick one." · H: 3 s
   - N012 · "Hold that choice. In chapter four, we work out his exact rupees."
     Card `G: Mr. Iqbal's card pulses once`
   - N047 · "Quick sum one. An illustrative call: spot five twenty-five, strike five ten, premium twenty-two rupees."
   - N077 · "Sum three, faded: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four sixty-five."
     (card unchanged) · H: 8 s
   - N092 · "Second, a covered call: hold the asset and sell a call. Remember Mr. Iqbal from the start?"
   - N093 · "If you picked "sell a call", you got it. Writing a call against shares he owns is a covered call."
     Card `G: Mr. Iqbal's card returns · N: "His choice: Covered Call ✓" [F25]`
   - N094 · "Sum five, his numbers: one hundred shares bought at five hundred, and one hundred calls sold at strike five twenty, premium fifteen."
   - N096 · "On the short call, he pays twenty payoff against fifteen premium, losing five per share, five hundred rupees."
   - N097 · "Combined net profit: four thousand minus five hundred, three thousand five hundred rupees. His upside caps at strike minus cost, plus premium."
   - N098 · "Scenario B: shares slip to four ninety. The stock loses one thousand rupees, the call lapses, and he keeps the fifteen hundred premium."
   - N112 · "Homework: Mr. Iqbal holds one hundred shares at five hundred and buys one hundred puts at strike five hundred, premium twelve."
   - N112a · "Find his net result if the shares fall to four fifty at expiry."
   - Header Story → "Mr. Iqbal (illustrative), a South Bank customer, holds 100 shares bought at ₹500 and wants extra income without selling (covered call, ch 4; protective put homework). Sum 2: a South Bank importer client buys exchange USD-INR calls. All names, prices and amounts illustrative."
   - `numericals.md`, `practice.md`, `map_nodes.md`: replace "Meera" → "Mr. Iqbal", "she / her" → "he / his", and delete "of Deccan Infra" / "on Deccan Infra shares" (Sum 1, 3, 5 and Homework data lines; numericals line 16 "Meera's 100 Shares" → "Mr. Iqbal's 100 Shares").

3. **Medium · Rule-version card stale and over-cited (header line 6, N001 card, practice Q4).** RMIBD is "updated 3 Dec
   2026" (re-read today), not 1 Oct. Once the SPPI clause goes (finding 6 / L5), the Investment Portfolio Directions
   back nothing spoken. "BSE/NSE Exchange Contract Specs (2025–26)" is vague. Replace:
   - N001 card → `C: rule-version card "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · RBI MD – Rupee Interest Rate Derivatives Directions 2025 (updated 22 Sep 2026) · RBI MD – Market-makers in OTC Derivatives Directions 2021 (updated 21 Feb 2025) · SEBI Circular CIR/DNPD/6/2010 (European stock options) · NSE currency options contract specification · as at 31 December 2026"`
   - Header "Rule version" → the same text.
   - Practice Q4 stem: "(updated 1 October 2026) and Master Direction – Market-makers in OTC Derivatives (2021)" → "(updated 3 December 2026)".

4. **Medium · The short put's loss is spoken as "open-ended" (N068), and the book's "seller's loss is unlimited" is
   not trapped (checklist 10, 24).** N068 says "Short Call and Short Put … seller losses are open-ended". The card and
   F21 say a short put's loss stops at strike minus premium, so the spoken line contradicts its own card. The 2023 IIBF
   book says flatly "the option-seller's potential loss is therefore unlimited", which is exactly the wrong option an
   examiner can set. Replace and add:
   - N068 · "Short Call and Short Put flip below the line: the writer's gain caps at the premium."
     Card `G: Short Call & Short Put hockey sticks · N: "Writer: max gain = premium" [F20, F21]`
   - after N068 add N068a · "A short call's loss is unlimited. A short put's loss is large, but it stops at strike minus premium."
     Card `C: trap card "'An option seller's loss is always unlimited' ✗ · short call: unlimited · short put: max loss K − P (price can't go below zero)" [F20, F21]` · B: underline "stops"
   - Pause check N084–N085 stays (naked short call) ✓.
   - `map_nodes.md` Short Put row: "Max Loss = Open-ended downside up to K − P" → "Max Loss = K − P (large, but bounded)".

5. **Medium · "Forward premium is not a driver" taught as a hard fact (N050, N052–N053, practice Q3, F14–F16, map).**
   - **No source holds it.** No cited text says it. F16 itself admits that for currency options the domestic and
     foreign interest rates enter the model, and those two rates make the forward premium. The plan says "verify the
     statement".
   - **Where it comes from:** the book's forward-vs-option table (forward premium = interest differential; option
     premium = strike, volatility, rates), which is what the class claim garbles.
   - **"Black-Scholes used by Indian exchanges":** rests on an unopened NSE page, and "Black-Sholz" is mispronounced.

   Teach the safe, sourced contrast and keep the model name on the card only:
   - N050 · "Five things drive the premium: spot, strike, time to expiry, volatility, and interest rates."
     Card `C: 5-driver card "Spot · Strike · Time · Volatility (σ) · Interest rates (for FX options, both currencies' rates) · models such as Black-Scholes use these" [F14]`
   - N052 · "Now a trap: is an option premium worked out like a forward premium, from the interest difference alone?"
     Card `C: trap card "Option premium = forward premium? ✗"` · H: 3 s
   - N053 · "No. A forward premium is just the interest-rate gap; an option premium also prices strike, time and, above all, volatility."
     Card `N: "Forward premium = interest differential only · Option premium = spot, strike, time, volatility, rates" [F14, F15]`
   - Practice Q3 → "(Compare — Option premium) Which statement about option premium is CORRECT? (a) An option's premium equals the forward premium of the currency pair. (b) Higher volatility raises the premium of both calls and puts. (c) An Out-of-the-Money call has negative intrinsic value. (d) Time value is highest for a deep In-the-Money option." Answer 3 → "b — Volatility lifts both calls and puts; option premium is not the forward premium (that is only the interest differential); intrinsic value is never negative; time value peaks At-the-Money [F12, F13, F14, F15]."
   - Header "Say it right": delete "'Black-Scholes' as 'Black-Sholz'" (no longer spoken; if kept anywhere, "Black-Shoals").
   - F15 (the sheet's "Forward premium is not a separate…" row) → "Option premium vs forward premium: a forward premium is the interest differential of the two currencies; an option premium depends on spot, strike, time, volatility and interest rates (both currencies' rates for FX options). 'Forward premium is not a driver' is a class claim with no primary text: teach the contrast, not the claim."
   - `map_nodes.md` Moneyness & Premium, last bullet → "Five drivers: spot, strike, time, volatility (lifts calls and puts), interest rates (both currencies' for FX) · trap: option premium ≠ forward premium [F14, F15, F16]".

6. **Medium · No currency-option hedge, and book points missing (C5.4; depth A1.5 item 6; book §24.3.2;
   checklist 24, 30).**
   - **No dollar hedge:** this is a bank treasury course, yet every hedge in the lesson is on shares. The exam's
     C5.4 line ("options hedge FX exposure and keep the upside") and the book's worked logic (an exporter buys a USD
     put, an importer a USD call; a USD put is also an INR call) are never said.
   - **Missing:** "time value is highest At-the-Money" (book and F13 territory).
   - **Unverified:** the bond line's SPPI tag, which also drags in a third directions title.

   Sum 2 becomes the importer's hedge, at the same cost in words:
   - N070 · "Sum two, full worked. An importer client of South Bank buys an exchange dollar-rupee call: ten lots, ten thousand dollars."
     Card `S: Sum 2 data card "Importer hedge (illustrative): Long USD-INR call · 10 lots = USD 10,000 · K = ₹84.0000 · Prem = ₹0.6000 · S_T (FBIL) = ₹85.2000"`
   - after N076 add N076a · "That's the importer's hedge: a dollar call caps his rupee cost. An exporter does the mirror and buys a dollar put."
     Card `C: card "Importer (pays USD) → buys USD call · Exporter (receives USD) → buys USD put · a USD put is also an INR call · upside kept, premium paid" [F2, F3, F23]` · B: circle "call" / "put"
   - N049 · "As expiry nears, time value melts away, and it's zero on expiry day. It's highest when the option is At-the-Money."
     Card `N: "Time decay → TV = 0 at expiry · TV highest at ATM · ITM costs more than OTM · longer expiry costs more" [F13, F31]`
   - N102 card → `N: "Leveraged (payout > notional or multiplier > 1.0) = not offered to users (RMIBD 1(i)(27), 2.2(iii); RIRD 2.1(xx), 5.3(ii)) · callable = issuer's right · putable = investor's right (embedded options) [F28, F30]"` (SPPI tag deleted)
   - Practice Q5 option (c) → "(c) The bond is a putable bond, because the issuer holds the early-redemption right." Answer 5: delete "(and hybrid bonds with embedded derivatives are tested as a whole for SPPI)".
   - F30 (embedded options row): delete the SPPI / INV25 sentence (unverified; C07 dropped the same claim), or mark it "not voiced: verify INV25 at the freeze".

7. **Medium · Fact sheet shifted and partly unsourced (`research/bfm/facts/C6.3_C09.md`).** Same defect as every
   Gemini sheet.
   - **Points tables:** give each row its own id by position: option basics F1–F8, moneyness / premium F9–F16,
     payoff F17–F22, hedging / structures F23–F32. The script already cites these. Delete the shifted last-column ids
     and the table headings stuck into the last cells ("Points: …", "Not in this lesson").
   - **Sources table:** make the columns Id | Source | Where | Read, with ids:
     - RMIBD (rename from RMIB26 / "IRD25" mis-slot): "updated 3 Dec 2026".
     - RIRD25 (was mis-labelled "MMOTC21").
     - MMOTC21.
     - INV25: drop if the SPPI clause goes.
     - RBIFX03 (A.P. (DIR) 108, 2003: history only).
     - RBIWGRD, PRIMER, SEBIOPT10, SEBIIE.
     - NSEEQ: URL → `https://www.nseindia.com/…`. Add NSECD: https://www.nseindia.com/products/content/derivatives/curr_der/cd_contract_specifications.htm.
     - BSECD26: mark "URL not opened at review c1".
     - BISMAR21: delete; it holds no option-basics point.
   - **Pointers:** replace every "RMIB26 Annex XXII(…)" pointer:
     - covered call / put → RMIBD 1(i)(3)/(4);
     - call / put / cap / floor / collar / swaption definitions → RIRD25 2.1(x)–(xiii), (xvi), (xxix);
     - retail / non-retail → RMIBD 2.2(ii)–(iii);
     - exchange options → RMIBD 3.2, 3.4.
   - F32: delete "1.5 % of notional … on BSE" (unverified). F15: as in finding 5.
   - Opening paragraph: "RBI-permitted retail OTC FX and rupee interest rate options are European style" ✓, but add
     "retail users may only buy options (RMIBD 2.2(ii), RIRD 5.3(i))".
   - Status → "2026-12-07: checked at review c1 (`course/bfm/C/C09/review_c1.md`): RMIBD 1(i), 2.1–2.2, 3.2, 3.4;
     RIRD25 2.1, 5.3; MMOTC21 2.1(xxiii), 5.1.3(iv) re-read; ids realigned."

8. **Medium · Length 15.0 / 15.3 min, two lines over 25, spoken "U-S-D I-N-R" (whole script).** Findings 1–6 add
   about 70 words. The trims below take out about 140, with nothing testable lost (each dropped fact stays on a card
   or is said elsewhere: table after the Drops).
   - N021 · "Remember this asymmetry: the buyer can lose at most the premium; the seller can gain at most that same premium."
     Card `N: "Buyer max loss = premium paid · Seller max gain = premium received" [F4] · B: box "premium"`
   - N025 · "A European option is exercised only on expiry day; an American one on any day up to expiry."
     Card `C: compare card "European: expiry day only · American: any day up to expiry · Bermudan: set dates only" [F6]`
   - N028 · "European. Exchange currency and equity options in India are European, and so are R-B-I's plain-vanilla O-T-C options for users."
     Card `N: "India: exchange currency (7 pairs) & stock options (CE/PE) = European · RBI OTC options for users = European (RMIBD 2.2, 3.2(i))" [F7, F8]`
   - N029 · "Seven currency pairs trade there, in one-thousand-dollar lots, with premium and settlement in rupees."
     Card `N: "USD-INR, EUR-INR, GBP-INR, JPY-INR, EUR-USD, GBP-USD, USD-JPY · ≤ 12 months · cash-settled in INR · INR pairs at FBIL Reference Rate · premium in INR · lot USD 1,000 (NSE spec)" [F7]`
   - N032 · "Second: can you exercise an Indian exchange dollar-rupee call ten days before expiry?"
   - N043 · "Intrinsic value is what exercising now would give: spot minus strike for a call, strike minus spot for a put, never below zero."
     Card `N: "Call IV = max(S − K, 0) · Put IV = max(K − S, 0) · IV ≥ 0 always" [F12]`
   - N054 · "Pause check, chapter two. First: spot is four eighty, strike five hundred. Is a put In-the-Money or Out-of-the-Money?"
     Card `S: pause-check banner "Ch 2 Check (1/2)"` · H: 3 s
   - N056 card → `S: pause-check banner "Ch 2 Check (2/2)"` · H: 3 s
   - N060 · "One thing to remember: puts flip moneyness, intrinsic value stops at zero, volatility lifts both."
   - N086 · "One thing to remember: profit always counts the premium, and a naked call writer's risk has no ceiling."
   - N080 card → `N: "Lapses (OTM) · Payoff = ₹0 · Profit = −14 × 100 = −₹1,400.00 ✓ · trap: −₹1,500 or −₹2,900 ✗ (a buyer never pays more than the premium)" [F4, F17, F18]`
   - N074 card → `N: "Buyer = 0.6 × 10000 = +₹6,000.00 · Seller = −₹6,000.00 · check: BE 84.60; (85.20 − 84.60) × 10000 = ₹6,000.00 ✓" [F18, F20, F22]`
   - N068a card (finding 4) also carries the old N069 card: append `· exchanges: buyer pays premium (T+1), writer posts margin [F32]`.
   - N091 · "Like insurance, the put caps the worst loss and keeps the upside; unlike insurance, it covers only the price."
   - N099 · "Now one regulatory line from R-B-I: plain-vanilla versus structured options."
     Card `C: compare card "Generic (plain-vanilla) vs structured derivatives (Market-makers in OTC Derivatives Directions 2021, 2.1(xxiii))" [F27]`
   - N100 · "Plain-vanilla European calls and puts, and interest rate caps and floors, are generic. Retail users may only buy options."
     Card `N: "Generic: European FX & IR calls/puts, caps, floors (+ forwards, swaps, FRAs, CDS, bond forwards) · Retail: buy only (FX calls, puts, call/put spreads, RMIBD 2.2(ii); IR options, caps, floors; collars only with no net premium received, RIRD 5.3(i))" [F27, F28, F29]`
   - N101 · "Anything else, like barriers or digitals, is structured: only for non-retail users, after enhanced due diligence."
     Card `N: "Structured = any OTC derivative other than generic · enhanced due diligence first (MM-OTC 5.1.3(iv)) · non-retail only: RMIBD 2.2(iii), RIRD 5.3(ii) (incl. swaptions)" [F26, F27, F28]`
   - N102 · "Leveraged derivatives, paying more than the notional, are barred for users. And callable or putable bonds carry options inside the debt."
   - N105 · "Second: can a retail user write a covered dollar call option with an Indian bank?"
   - N106 · "No. Writing covered options is for non-retail users only; a retail user may only buy options."
     Card `N: "2. No: retail = buy only (RMIBD 2.2(ii)); covered call/put writing = non-retail (2.2(iii)) ✓" [F26, F28]`
   - N107 · "Mixed check: an exchange dollar-rupee put, strike eighty-five, premium one rupee, expiry spot eighty-four."
   - N108 · "Is it In-the-Money, what is net profit per dollar, and could the buyer exercise a week early?" · H: 5 s
   - N110 · "Blank map on screen. Five seconds: name our four branches before they appear."
     Card `M: blank Options branch · H: 5 s · M: full branch reveals "Styles · Moneyness & premium · Four payoffs · Hedging & structures"`
   - N111 · "You can now read calls and puts, split a premium, solve payoffs and covered calls, and tell vanilla from structured."
   - N113 · "And next class opens R-B-I's derivative rulebook: an exporter cancels a forward in November twenty twenty-six. Can the bank rebook it?"
     Card `C: next-class teaser "Forward cancelled, Nov 2026: rebook allowed or barred?"`
   - N008 · "Today: read calls and puts, split a premium, work out payoff and profit, and hedge but keep the upside."
   - Header "Length" → "1,818 spoken words (110 lines; 0 > 25 words) ÷ 140 wpm = 12.99 min + 89 s holds ≈ 14.5 min (≈ 14.6 read aloud)". Header "Holds": add "homework 5 s".

   **Drops:** N022, N026, N044, N058, N059, N069, N075, N081.

   | Dropped | Where its content goes | Lost? |
   |---|---|---|
   | N022 seller's max gain | N021 (merged) | no |
   | N026 Bermudan | N025 card | no (spoken only on the card) |
   | N044 IV formulas | N043 (merged) + card | no |
   | N058–N059 Ch 2 check item 3 (volatility) | N051 already says it; Practice Q3 (b) | no; check becomes 2 items, as Ch 1 and 3 |
   | N069 exchange margin / T+1 | N068a card | no |
   | N075 spoken cross-check | N074 card (solved twice on screen) | no |
   | N081 wrong-answer line | N080 card | no |

### Lows
1. **Low · `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft.** Rebuild both after
   the fixes (`voice_blocks.py --target 9000 --max 10000`), check the word count = 1,818, and run
   `tools/drive/sync_narration.sh C09` at the lock.
2. **Low · "tonight" time cues (N001 old, N008 old, N112 old).** Gone with findings 1, 2 and 8 (the new N008 and N112
   say "Today" / "Homework"). Nothing more to do.
3. **Low · A05 link: the FEDAI "option forward" is not an option.** Learners met an option-period forward in A05,
   where delivery is compulsory. N014 card → `N: "Option = buyer's right, NO obligation · not to be confused with an option-period forward (A05: delivery is compulsory, only the date is chosen)" [F1]` · B: underline "right". (Card only.)
4. **Low · Moneyness in the book's words.** The book phrases ITM as "strike better than the market price". N041
   card → `C: mirror card "Put: S < K (ITM) · S = K (ATM) · S > K (OTM) · ITM = strike better than market" [F10]` ·
   B: box "Put ITM: S < K".
5. **Low · IR option building blocks are only half said.** Caps and floors are named in N100, but what they are (and
   collars, swaptions) is not. Examiners ask "a cap is a series of …". Add a card only:
   - N100 second card → `C: card "Cap = series of IR call options (caplets) · Floor = series of IR puts · Collar = buy cap + sell floor · Swaption = option on an IRS (non-retail only) (RIRD 2.1(xi)–(xiii), (xvi), 5.3(ii))" [F29]`
6. **Low · Spoken "S-P-A-N" and "T plus one"** disappear with the drop of N069. Header "Say it right": delete "S-P-A-N"
   (it isn't listed; nothing to do) and "U-S-D I-N-R"; add "dollar-rupee", "Mr. Iqbal".
7. **Low · `numericals.md` housekeeping.**
   - Line 2: "(+ − × ÷ % √, 12 digits, no scientific keys), verified two independent ways in Python Decimal" → "(+ − × ÷ % √ Tax+ Tax−, 12 digits, no scientific keys), each solved two independent ways".
   - "Rules used (from C09_fact_sheet)" → "(from `research/bfm/facts/C6.3_C09.md`)".
   - Sum 2 data: "Indian exchange USD-INR European Call option" → "South Bank importer client (illustrative) buys exchange USD-INR European calls".
8. **Low · `map_nodes.md` broken and over-claimed.**
   - The Long Put row is replaced by "|---|". Restore "Long Put: BE = K − P | Max Loss = P | Max Gain = K − P [F19]".
   - Delete "(1.5% on BSE currency options)" and ", IRD OPTIRD" (unverified).
   - Embedded bullet: delete "tested as a whole for SPPI compliance under RBI Investment Portfolio Directions 2025".
   - Hedging branch: add "Importer buys USD call · exporter buys USD put (N076a)" and "TV highest at ATM (N049)".
9. **Low · Header and lock housekeeping, plus the hand-over note for C09b.**
   - Header "Facts" → "`research/bfm/facts/C6.3_C09.md`, rows [F1]–[F32] by position".
   - Header "Not in this video" → "RBI's derivative rulebook — suitability, user classes, ISDA, FERR 20 %, no rebooking, novation, LEI / UTI, PV01 cap removal (next class); the USD 5 m no-proof limit (taught in C08); forwards and futures (C08), FRAs and swaps (C08b); option Greeks beyond Theta / Vega names; option pricing formulas (named only)".
   - At the lock: Status → "c3 (date): review c1 (+ re-review), fixes applied; locked"; delete `review_pending.md`;
     `greetings.md` "C09 (draft)" → "C09".
   - **Note for C09b's review (not a C09 fix):**
     - C09b's N003–N005 answer a made-up call sum. They must answer C09's homework: "protective put: shares −₹5,000,
       put +₹5,000, premium −₹1,200 → net loss ₹1,200, the most he can lose", keys `−5000 + 5000 − 1200 = −1200 ·
       floor (500 − 500 − 12) × 100 = −1200`.
     - Its greeting should pick up C09's "the rulebook behind it". Its N002 "Put your phone on silent" and its goodbye
       ("Rest your eyes tonight", already A16b's) need changing.
     - Its opening uses a forward, which matches C09's N113 as fixed ✓.

## Examiner block (10 hard questions from the syllabus and fact sheet; answerable after the fixes?)
| # | Question (our words) | Answer | Where | Answerable? |
|---|---|---|---|---|
| 1 | A put option is In-the-Money when: (a) spot > strike (b) spot < strike (c) spot = strike (d) premium > intrinsic value | b | N039–N041 (+ L4 card) | yes |
| 2 | Spot 525, strike 510, call premium 22: time value? | ₹7 | N047–N048 | yes |
| 3 | A short put, strike 90, premium 4: maximum loss per unit? | ₹86 | N068a (finding 4) | yes after fix (draft said "open-ended") |
| 4 | Time value of an option is highest when it is: ITM / ATM / OTM / at expiry | ATM | N049 (finding 6) | yes after fix |
| 5 | An exporter expecting dollar receipts hedges and keeps the upside by: buying a USD call / buying a USD put / selling a USD put / a forward sale | buy a USD put | N076a (finding 6) | yes after fix |
| 6 | Under RBI directions a retail user may: write a covered call / buy a European FX put / take a structured barrier option / take a leveraged derivative | buy a European FX put | N100, N105–N106 | yes |
| 7 | Exchange-traded currency options in India are: American, cash-settled in USD / European, cash-settled in INR / European, delivered / Bermudan | European, cash in INR | N028–N029, N033 | yes |
| 8 | 100 shares at ₹500, covered call strike 520 premium 15; maximum profit? | ₹3,500 | N094–N097 | yes |
| 9 | An interest rate cap is a series of: put options / call options / swaps / forwards | call options | N100 card (L5) | yes on screen only (card) |
| 10 | Which does NOT determine an option's premium? (a) volatility (b) time to expiry (c) strike (d) the bank's credit rating / or a variant listing "forward premium" | (d); for the "forward premium" variant, the class answer is "forward premium" | N050–N053 (finding 5) | yes for (d). The "forward premium" variant is answerable from the new N052–N053 contrast ("option premium is not the forward premium"), so a learner picks it |

9 of 10 are answerable from what is spoken after the fixes, and Q9 from a card. In the draft as written, Q3, Q4 and Q5
fail and Q10 is shaky.

## Depth, book and teaching-method checks
**Depth (`depth/C.md` C5.4, C6.3; `depth/A.md` A1.5 items 3–7):**
- Right without obligation, premium to the seller, call / put, strike vs spot ✓.
- Premium = intrinsic + time value and drivers ✓ (reframed, finding 5).
- European vs American, seller's open-ended risk ✓ (short-put precision, finding 4).
- Structured vs vanilla, embedded options ✓.
- Moneyness for calls and puts separately ✓.
- Option payoff case set ✓.
- "Options hedge FX exposure and keep the upside": **missing in the draft** → finding 6.
- Outdated class statements (`depth/C.md` §3): none repeated.

**Book (Unit 24 §24.3.2, §24.5; `iibf_book.md` method):**
- (1) **Add:**
  - time value max ATM; exporter put / importer call; USD put = INR call (findings 6);
  - "seller's loss unlimited" trap (finding 4);
  - "strike better than market" wording (L4);
  - caps / floors / collars (L5).
- **Covered elsewhere:**
  - bank membership of exchange currency options (₹500 cr net worth etc.) → C08;
  - book's "book, cancel and rebook options" (stale) → C09b trap;
  - Board-approved risk policy / suitability (2007 guidelines) → C09b.
- **Leave out:**
  - "In India we use only European options / American prohibited after 2008". It is loose, but its exam-safe core
    ("Indian exchange and RBI OTC user options are European") is in N028. "Prohibited worldwide" is not a testable
    rule.
  - "USD-INR options from June 2003": history; optional card, verify A.P. (DIR) 108 at the freeze.
- (2) **Stale book statements:** seller's loss always unlimited (trap, finding 4); rebooking (C09b).
- (3) **Book worked kinds:** a currency put net-settled at expiry (Sum 2 kind, now an importer call, plus the mixed-check
  put ✓) and a stock put (Sum 3 ✓).

**Teaching-method checklist (`teaching_method.md` §7):**
| # | Result |
|---|---|
| 1 | N.A. for the AI line (owner removed it); rule version ✓ (after finding 3); why-it-matters ✓ N007; goal ✓ N008 |
| 2 | **No** in the draft (recall of C08b's opening, then a C01b fact) → finding 1 (homework + C08 futures recall) |
| 3 | ✓ N019–N020 (call or put?) |
| 4 | ✓ four chapters, idea-bounded, ~3 min each |
| 5 | ✓ N035, N061, N087 |
| 6 | ✓ opening question answered at N093 |
| 7 | ✓ names-first cards; "writer" alias introduced once (N015) |
| 8 | ✓ |
| 9 | ✓ (N042 premium split) |
| 10 | ✓ European = geography (N023–N024), put moneyness (N039–N041), payoff ≠ profit (N063); short-put precision → finding 4 |
| 11 | ✓ (Ch 2 trimmed to two items) |
| 12 | ✓ N107–N109 |
| 13 | ✓ full (Sum 2), faded (Sum 3), try (Sum 4), error lines (N076, N080 card); keys are subtractions, spoken |
| 14 | ✓ (volatility "why" is standard theory) |
| 15–19 | ✓ on paper (cue per line; build checks later) |
| 20 | ✓ insurance analogy with its limit (N091) |
| 21 | ✓ blank map then "you can now" with C6.3 / C5.4 card |
| 22 | ✓ N113 after everything is answered |
| 23 | ✓ premium, moneyness, intrinsic, covered call each ≥ 5 uses, half as questions |
| 24 | **No** in the draft (forward-premium claim, SPPI, ELM 1.5 %, short put) → findings 4–7 |
| 25 | ✓ N007 backed by `items_tagged.csv` |
| 26 | ✓ |
| 27 | ✓ (own sums; the book's Maruti / yen examples not reused) |
| 28 | **No** in the draft (N028, N101 at 26; "U-S-D I-N-R") → finding 8 |
| 29 | **No** in the draft (generic greeting; goodbye repeats a register frame) → finding 1 |
| 30 | ✓ after the fixes (examiner block) |

## Flow check (after fixes)
- **Warm-up:** new greeting picking up "the right to say no"; notifications on silent; C08b homework (₹99,369.22, keys
  on the card); C08 recall (futures = obligation both sides) → "today one side gets a right"; exam signal; goal;
  Mr. Iqbal's question (buy a put or sell a call?).
- **Chapter 1:** right vs obligation; premium; call / put; bullish → call; asymmetry; European / American (Bermudan
  card); India's exchange and OTC user options European; seven pairs, USD 1,000 lots; two-item check.
- **Chapter 2:** recall; call moneyness; put mirror (trap); premium = IV + TV; IV formulas; ATM / OTM all time value;
  Sum 1; time decay, TV highest ATM; five drivers; volatility; option premium ≠ forward premium (trap); two-item check.
- **Chapter 3:** recall; payoff ≠ profit; four hockey sticks; writer's gain capped, short call unlimited / short put
  bounded (trap); Sum 2 importer call (full, cross-check on card), importer call / exporter put; Sum 3 faded; Sum 4 your
  turn; two-item check.
- **Chapter 4:** recall; option vs forward; protective put (insurance, limit); covered call answers the opening; Sum 5
  A and B; generic vs structured, retail buy-only, enhanced due diligence, leveraged barred, embedded options (cap /
  floor card); two-item check.
- **Close:** mixed check (dollar-rupee put); blank map; you can now; protective-put homework (for C09b); rebooking
  preview (C09b's opening); new goodbye leading into C09b's "rulebook".

Every spoken figure matches its card, `numericals.md` and `practice.md` after finding 2's renames. After the fixes the
lesson runs about 14.5 minutes written, 14.6 read aloud.
