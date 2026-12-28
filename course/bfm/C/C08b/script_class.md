# C08b · "Swapping the risk: FRAs, IRS and currency swaps" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (13 Dec 2026, batch 8)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch8.md`), every edit checked (MIBOR = Mumbai Interbank Outright Rate; recall lines varied); content review `course/bfm/_batches/review_batch8.md` 0 H / 0 M / 3 L fixed. Previous version kept as `script_class_c3.md`. Earlier: **c3 (2026-12-07): reviews c1, c2 (ADOPT WITH FIXES), fixes applied; LOCKED.**
- **pq8 (2026-12-14) LOCKED: past-question pass, batch 8** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq8.md` 0 H / 5 M / 11 L fixed).
* Plan: course/bfm/C/plans_C.md §C08b (v4 split from C08: FRAs, IRS, currency swaps, swaps in ALM, USD/INR FX swap funding; all 7 v3 additions covered). Course order v4: C08 → C08b → C09.
* Syllabus: C6.3 (FRA), C6.4 (interest rate and currency swaps; FBIL benchmarks), C5.4 (use of derivatives in risk management: decision grid, bond-book hedge), C7.2 (derivatives in ALM), C2.1 (FX swap used to fund a rupee need).
* Facts: `research/bfm/facts/C6.3-C7.2_C08b.md`, rows cited as [F1]–[F41]. Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Rupee Interest Rate Derivatives Directions, 2025 (effective 1 Mar 2026, updated 22 Sep 2026) · RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · RBI Commercial Banks – ALM Directions, 2025 (28 Nov 2025) · RBI Financial Benchmark Administrators Directions, 2023 · FBIL Overnight MIBOR (from 4 Aug 2025) and SORR (from 7 Jul 2025) · FIMMDA SORR-OIS conventions (18 Dec 2025) · MPC 4 Dec 2026: repo 6.00 % · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "There you are, everyone. Last class closed with three words, swap the risk, and that's today's whole job."; goodbye "Pay or receive, that grid is yours now. Give it one calm look; next class, we buy the right to say no."
* Story: South Bank, Chennai (illustrative; continues from C04b–C08): Meera's treasury desk holds ten-year fixed home loans funded by six-month floating deposits after the MPC's December hike; client Marina Motors has a five-year dollar loan; Meera raises ninety-day rupees with an FX swap and Farhan (Mid-Office) annualises the cost. All names, rates and amounts are illustrative.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node.
* Say it right: "F-R-A" (letter by letter); "I-R-S"; "O-I-S"; "MY-bor" for MIBOR; "S-O-R-R"; "Modified MIFOR" ('MY-for'); "M-P-C"; "F-X swap"; "Marina Motors"; "F-B-I-L"; "A-L-M"; "I-R-F"; "three by six F-R-A" for 3×6 FRA; "eighty-five forty-five" for ₹85.45.; "P-O-S"; "C-O-S"; "N-B-F-Cs"; "R-B-I"
* Not in this video: Options (next class, C09); RBI derivative rulebook — FERR 20 %, no rebooking, suitability, ISDA precedence, LEI/UTI, novation, PV01 cap removal (C09b; the USD 5 m no-proof limit was taught in C08); full ALM gap buckets and duration gap numericals (D05–D06b); credit derivatives (B11b).
* Length (c2): 97 spoken lines, 1,742 spoken words ÷ 140 wpm + 99 s holds ≈ 14.09 min (≈ 14.9 read aloud); 0 lines > 25 words.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: Module C trading desk; Chapter 1 two crossing arrows between two banks (fixed one way, floating the other) with an FBIL benchmark clock; Chapter 2 a 2×2 decision grid (position × rate view) beside a two-bucket ALM balance sheet; Chapter 3 three currency-swap boxes (POS, COS, CCS) and a near-leg / far-leg FX swap bridge; Chapter 4 branch case board.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 16 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · At South Bank in Chennai, Meera's desk holds ten-year fixed-rate home loans funded by six-month floating deposits, and the Monetary Policy Committee is hinting at more rate hikes. She wants an Interest Rate Swap to protect her margin.
> 0 C: rule-version card · 1 S: trading desk notebook page; title "Derivatives 2: FRAs and swaps"

N002 · Should Meera pay fixed and receive floating, or receive fixed and pay floating?
> 1 S: homework card "Short 20 lots @ ₹84.8000 → DSP ₹84.9500 → ?" · H: 4 s

N003 · Hold your side in mind while we clear last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. Credit or debit, and how much?
> 1 N: "84.95 − 84.80 = 0.15 × 20000 = 3000 · debit ✓" · H: 5 s

N003a · A debit of three thousand rupees: fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
> 1 N: "A debit of three thousand"

N004 · And reaching back to monetary policy: after December's policy meeting, where does the repo rate stand?
> 1 S: recall card "Repo after the MPC of 4 Dec 2026?" · H: 4 s

N005 · Six percent, up half a percent. Rising rates are exactly what worries Meera's desk tonight.
> 1 N: "Repo 6.00 % (+50 bps, 4 Dec 2026) · SDF 5.75 % · MSF / Bank Rate 6.25 % ✓"

N009 · A recent paper asked how derivatives hedge a bank's asset-liability mismatch, so we'll build the pay-or-receive rule alongside three worked sums.
> 1 N: "Dec 2025 memory-based paper (FP1 Q96): derivatives to hedge the ALM mismatch · 3 worked sums today"

## Chapter 1 · FRAs, Interest Rate Swaps, and FBIL

N010 · Start with the Forward Rate Agreement, or FRA.
> 1 S: chapter title "1 · FRAs, IRS and FBIL" · 2 C: names-first card "Forward Rate Agreement (FRA)" [F2]

N011 · An FRA is a cash-settled over-the-counter contract locking an interest rate on a notional principal for one future period.
> 1 N: "FRA = OTC · cash-settled · 1 future period · notional principal" [F2]

N012 · Say a bank buys a three by six FRA. That locks a three-month rate starting three months from today.
> 1 S: timeline 0 → 3m (start/settlement) → 6m (end); bracket "3×6 FRA = 91 days" [F3]

N014 · For many periods in a row, say ten half-years, you use an Interest Rate Swap, or IRS.
> 1 C: names-first card "Interest Rate Swap (IRS) = many periods · FRA = one period · both allowed in India since Jul 1999 (RBI MPD.BC.187) [F4, F5, F41]" · then 1 S: timeline stretches to 5 years with 10 reset dots

N015 · In a fifty-crore swap, do both banks wire fifty crore rupees to each other on day one?
> 1 N: thought bubble "exchange ₹50 crore principal?" · H: 3 s

N016 · No. In an Interest Rate Swap, the notional principal is never exchanged; only the net interest difference changes hands.
> 1 B: strike through thought bubble · 2 C: trap card "IRS = NO principal exchange · net interest only" [F4]

N016a · One naming convention to lock in: the fixed-rate payer is the swap's buyer, and the fixed-rate receiver is its seller. An FRA buyer pays fixed too.
> 1 C: card "Swap BUYER = pays fixed · SELLER = receives fixed · FRA buyer pays the FRA rate (market convention) [F40]"

N016b · Swaps keep coming. June twenty twenty-six asked what an interest rate swap is for, and December twenty twenty-six set a five-mark case on its fixed and floating legs.
> 1 C: card "Jun 2026: IRS purpose · Dec 2026: 5-mark case, fixed + floating legs"

N017 · Work our first sum. Bank A enters a fifty-crore rupee IRS, paying six point four zero percent fixed.
> 1 S: two crossing arrows between Bank A and Bank B; "Notional ₹50 cr · Fixed 6.40% · 182/365 · Act/365 · illustrative" [F4, F7]

N018 · For this one-hundred-eighty-two-day period, the floating benchmark resets at seven point one zero percent. Who pays whom?
> 1 N: "Floating 7.10% > Fixed 6.40%" · H: 4 s

N019 · Floating is higher, so Bank B pays Bank A the zero point seven zero percent difference.
> 1 S: net arrow from Bank B to Bank A "0.70% diff"

N020 · Key fifty crore times zero point seven zero percent, times one hundred eighty-two, divided by three hundred sixty-five.
> 1 S: calculator keys "500000000 × 0.70 % × 182 ÷ 365 =" · H: 5 s

N021 · Seventeen lakh forty-five thousand two hundred five rupees forty-eight paise. The commonest slip is forgetting the day count.
> 1 B: box "₹17,45,205.48" · 2 N: "trap: full-year ₹35 lakh is wrong" [F7]

N022 · Your turn. Forty crore notional, Bank A pays six point six zero percent fixed, floating resets at six point one zero percent, for one hundred eighty-two days. Pause the video to key it in: who pays, and how much?
> 1 C: card "Your turn: ₹40 cr · Pay 6.60% fixed · Rec 6.10% floating · 182/365" · H: 12 s

N023 · Fixed is higher by half a percent, so Bank A pays nine lakh ninety-seven thousand two hundred sixty rupees twenty-seven paise.
> 1 S: keys "400000000 × 0.50 % × 182 ÷ 365 =" · 2 B: box "Bank A pays ₹9,97,260.27"

N024 · Now one detail that catches people in an FRA sum: an FRA settles at the start of the forward period, not at the end.
> 1 S: timeline glows at month 3 "settled UPFRONT" [F3]

N025 · Because you receive the cash upfront, we discount the gap back to the start. A bank buys a twenty-crore three by six FRA for ninety-one days.
> 1 C: card "₹20 cr · Buy 3×6 FRA @ 6.50% · Ref fixes @ 7.30% · 91/365 · illustrative [F3]"

N026 · Fixed rate is six point five zero percent; the reference rate fixes at seven point three zero percent.
> 1 N: "diff = 7.30% − 6.50% = 0.80%"

N026a · First, gross difference: twenty crore times zero point eight zero percent, times ninety-one, divided by three hundred sixty-five.
> 1 S: keys "200000000 × 0.80 % × 91 ÷ 365 = 398904.11"

N027 · Three lakh ninety-eight thousand nine hundred four rupees. Next, the discount factor: seven point three percent times ninety-one, divided by three hundred sixty-five, plus one, giving about one point zero one eight two.
> 1 S: keys "0.073 × 91 ÷ 365 = 0.0182 · + 1 = 1.0182"

N028 · Divide the first answer by that factor.
> 1 S: keys "398904.11 ÷ 1.0182 = 391773.83" · H: 8 s

N029 · Three lakh ninety-one thousand seven hundred seventy-three rupees eighty-three paise, seller to buyer. Forgetting to discount is the classic FRA trap.
> 1 B: box "₹3,91,773.83 (seller → buyer)" · 2 N: "trap: ₹3,98,904.11 is undiscounted" [F3]

N030 · Beyond plain fixed-for-floating, a basis swap exchanges one floating rate for another floating rate in the same currency.
> 1 C: names-first card "Basis swap = floating vs floating" [F6]

N031 · An Overnight Indexed Swap, or OIS, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MIBOR, the Mumbai Interbank Outright Rate, or SORR, the Secured Overnight Rupee Rate.
> 1 C: names-first card "OIS = fixed vs compounded overnight rate (MIBOR / SORR)" [F7]

N032 · These benchmarks are published by FBIL, Financial Benchmarks India, authorised by RBI as a benchmark administrator.
> 1 C: names-first card "FBIL · RBI-authorised FBA (FBA Directions 2023; significant-benchmark FBA net worth ≥ ₹5 cr) [F15, F16]"

N033 · Since fourth August twenty twenty-five, Overnight MIBOR uses the first three hours of call trades and publishes at twelve forty-five in the afternoon.
> 1 C: card "Overnight MIBOR (FBIL, from 4 Aug 2025): NDS-CALL trades 9 AM–12 Noon · published by 12:45 PM (old: 9–10 AM, 10:45 AM) · trap: 'polled rate announced by NSE ~9:50 AM' ✗ old [F18]"

N033a · Two older book lines are now traps: MIBOR polled by the stock exchange around nine fifty, and the old one-hour window from nine to ten. Both are gone.
> 1 C: trap card "MIBOR polled by NSE ~9:50 ✗ · 9–10 AM window ✗ · today: NDS-CALL 9–12, out 12:45" [F18]

N033b · And the old MIFOR, the Mumbai Interbank Forward Outright Rate, linked to LIBOR stopped after thirtieth June twenty twenty-three. Only Modified MIFOR is live today.
> 1 N: "LIBOR-MIFOR ended after 30 Jun 2023 · Modified MIFOR live" [F17]

N034 · SORR, FBIL's secured overnight rate built from repo trades, now has its own OIS too.
> 1 N: "SORR (FBIL, since 7 Jul 2025): Basket Repo + TREPS · SORR-OIS (FIMMDA, 18 Dec 2025): T+1, Act/365, compounded daily [F19, F7]"

N035 · Market-makers quoting these swaps are scheduled banks, primary dealers, upper-layer NBFCs, and five All India Financial Institutions.
> 1 C: card "Market-makers (Rupee IRD Directions 2025, eff. 1 Mar 2026, para 5.1): Scheduled Banks · SPDs · NBFC-UL · EXIM, NABARD, NHB, SIDBI, NaBFID [F1, F8]"

N036 · Market-makers need no underlying risk, so banks can warehouse swaps, meaning hold them on their own book without waiting for a matching client.
> 1 N: "Market-makers need no underlying (para 2.1(xxi)) → warehousing · OTC IRD reported to CCIL TR within 30 min · settled bilaterally or via approved clearing [F8, F12]"

N037 · One myth to clear: some classes say only banks can use MIBOR swaps, never corporates. True or false?
> 1 C: trap card "MIBOR is interbank-only?" · H: 4 s

N038 · False. Any resident, including corporates, can enter MIBOR or SORR swaps. Retail users may transact for hedging only.
> 1 B: strike through myth · 2 N: "Any resident may use MIBOR/SORR · Retail = hedge only" [F11]

N038a · Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is built from the dollar overnight rate and dollar-rupee forward premium, so because it carries foreign-exchange risk, swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Clearing Corporation of India, within thirty minutes.
> 1 N: "Non-retail (₹500 cr NW or ₹1,000 cr turnover): no purpose limit · retail: hedging only · Modified MIFOR: SCBs / AD SPDs only, hedging only · traps: 'MIFOR = LIBOR-based, interbank-only' ✗ (ceased 30 Jun 2023) · 'corporates hedge only / plain vanilla only' ✗ old [F10, F11, F17]"

N040 · Quick check on FRAs and swaps. First: why do we discount an FRA payoff?
> 1 S: pause card "Ch 1 Check · Q1" · H: 4 s

N041 · Because it settles upfront at the start of the forward period. Second: can a mid-sized manufacturer use a MIBOR OIS to hedge?
> 1 N: "1: Upfront settlement → discounted ✓" · S: "Q2 (twist)" · H: 4 s

N043 · Yes. Any resident, even a retail user, can hedge with a MIBOR OIS.
> 1 N: "2: Yes, for hedging ✓ [F11]"

N043a · So an FRA covers one period and is paid at the start of it, discounted. An IRS runs over many periods, net, and the principal never moves.
> 1 M: map adds "FRA" and "IRS" [F4, F5]

## Chapter 2 · The Decision Grid and Swaps in ALM

N044 · Swaps now go to work in Asset Liability Management. But first, which body publishes the floating benchmarks required for Indian rupee swaps?
> 1 S: chapter title "2 · Decision Grid and Swaps in ALM" · H: 4 s

N045 · FBIL. Now let us answer Meera's opening dilemma at South Bank.
> 1 N: "FBIL ✓" · 2 S: two-bucket ALM shelf returns (6m floating deposits vs 10y fixed home loans)

N046 · Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets, creating a negative repricing gap.
> 1 C: card "Negative gap (RSA < RSL): deposits reprice faster than loans" [F23, F24]

N047 · When RBI raises rates, deposit costs jump while home-loan income stays flat, squeezing Net Interest Income.
> 1 G: left shelf (deposits) turns amber, NII gauge dips [F24]

N048 · It is tempting to guess that when rates rise you should receive fixed to play safe. Test that.
> 1 N: thought bubble "rates rising → receive fixed?"

N049 · If Meera receives fixed and pays floating, she pays even more floating on top of her floating deposits. That doubles her pain.
> 1 B: strike through thought bubble

N050 · Instead, Meera must pay fixed and receive floating. The floating stream she receives covers her rising deposit cost, locking her spread.
> 1 S: swap arrows added: Bank pays FIXED, receives FLOATING → cancels floating deposits [F25]

N051 · Hold this decision rule: position times rate view gives your swap side every time.
> 1 S: 2×2 Decision Grid appears [F25]

N052 · If rising rates hurt you, pay fixed and receive floating, whether you hold a floating liability, a negative gap, or a fixed-rate bond book.
> 1 N: "Rates RISING (floating liability / neg gap / bond book) → PAY FIXED, REC FLOATING" [F25]

N053 · For a fixed-rate bond book, rising yields cut bond prices, so paying fixed in a swap, or shorting an Interest Rate Future, IRF, offsets that loss.
> 1 S: bond-book hedge card "Bond book + rising yields → Pay Fixed IRS OR Short IRF" [F25]

N054 · If falling rates hurt you, flip it: receive fixed and pay floating to lock yields on a floating asset, a positive gap, or a fixed liability.
> 1 N: "Rates FALLING (floating asset / pos gap / fixed liability) → REC FIXED, PAY FLOATING" [F25]

N056 · Match the tool to the gap: use an IRS for many repricing periods, and an FRA or IRF for one single future gap.
> 1 C: card "ALM Directions 2025 (paras 254, 263): RSA, RSL and rate-sensitive OBS (swaps, FRAs) in the same buckets · multi-period gap → IRS · single future gap → FRA / IRF [F22, F23, F26]"

N057 · For a foreign-currency mismatch, use a currency swap, under a Top Management policy, never exceeding the underlying value or maturity.
> 1 N: "FC mismatch → Currency swap (policy + ≤ underlying)" [F26, F27]

N058 · Quick check on ALM swaps. First: a bank has floating corporate loans funded by fixed deposits, expecting rate cuts. Which side of an IRS should it take?
> 1 S: pause card "Ch 2 Check · Q1" · H: 4 s

N059 · Receive fixed and pay floating, locking the asset yield. Second: to hedge a bond book against rising yields using futures, do you buy or sell IRF?
> 1 N: "1: Receive fixed ✓" · 2 S: "Q2" · H: 4 s

N060 · Sell, or short, the IRF, which gains as bond prices fall.
> 1 N: "2: Short IRF ✓"

N060a · Fear rising rates, pay fixed. Fear falling rates, receive fixed.
> 1 M: map adds "Swaps in ALM" [F25, F26]

## Chapter 3 · Currency Swaps, Five Swap Types, and FX Swap Funding

N061 · Currency swaps next. One question before we leave the rupee: which derivative closes a multi-period rupee repricing gap?
> 1 S: chapter title "3 · Currency Swaps and FX Swap Funding" · H: 4 s

N062 · An interest rate swap. Now a South Bank client, Marina Motors, has a five-year dollar loan and earns only rupees.
> 1 N: "IRS ✓" · S: Marina Motors card "USD 5-year ECB · INR revenues · illustrative"

N063 · They need a currency swap, an over-the-counter contract exchanging interest, principal, or both in two currencies at a pre-agreed exchange rate.
> 1 C: names-first card "Currency swap (RMIBD 1(i)(6)): interest and/or principal, two currencies, pre-agreed rate [F29]"

N064 · Spot the contrast: an IRS never exchanges principal, whereas a full currency swap usually does, at the start and at maturity.
> 1 C: trap card "IRS = no principal exchange · Full Currency Swap = principal exchanged" [F30]

N065 · Notice RBI's wording: interest, principal, or both. That creates three currency-swap types, each removing a different risk.
> 1 S: three boxes appear side by side [F31]

N066 · One: Principal-Only Swap, or POS. Only final principal is swapped, removing principal currency risk while leaving coupon risk open.
> 1 N: "POS = principal only → removes principal FX risk" [F31]

N067 · Two: Coupon-Only Swap, or COS. Only periodic interest is swapped, removing interest and coupon currency risk while leaving principal risk open.
> 1 N: "COS = coupons only → removes interest & coupon FX risk" [F31]

N068 · Three: Principal plus Interest, the full cross-currency swap, removing both currency and interest-rate risk.
> 1 N: "Full CCS = principal + coupons → removes BOTH risks" [F31]

N069 · Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
> 1 C: card "INR → FCY liability swap: residents other than individuals; retail needs a natural hedge (RMIBD 2.3(vi)) · banks: no swap of Innovative Tier I / Tier II rupee bonds into floating FCY (§III 3(b)(2)) [F32, F33]"

N071 · Note the five swap types in finance: Interest Rate, Currency, Basis, Zero-Coupon with one fixed lump sum at maturity, and Equity swaps.
> 1 C: 5-swap card "1 IRS · 2 Currency · 3 Basis · 4 Zero-Coupon · 5 Equity · trap: risk-free swap arbitrage between major currencies ✗ (swap cost = rate gap) [F34, F38]"

N072a · December twenty twenty-six asked about the first and second legs of a forex swap. The first leg, the near one, settles now; the second, the far one, reverses it on a fixed future date.
> 1 C: card "Dec 2026: FX swap legs · first (near) = now · second (far) = reversal"

N072b · Name the swap by what happens to the dollar first. In the example coming right up, Meera does a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
> 1 N: "Sell-buy: sell $ now, buy back later (raise ₹) · buy-sell: the opposite (spare ₹)"

N072 · Third sum: raising short-term rupees with an FX swap, which exchanges principal only by selling dollars today and buying them back forward.
> 1 C: names-first card "FX swap = principal only: near leg (spot) + reverse far leg (forward) · no coupons · RMIBD 1(i)(18) · recall A06: early delivery = sell spot, buy forward [F35]"

N073 · Meera's desk has one million dollars borrowed abroad at four point five zero percent, and needs rupees for ninety days.
> 1 S: FX swap bridge "USD 1,000,000 borrowed @ 4.50% · Spot ₹85.0000 · 90d Fwd ₹85.4500 · 90/365 · illustrative [F36]"

N074 · She sells the dollars spot at eighty-five, raising eight crore fifty lakh rupees, and buys dollars back at eighty-five forty-five.
> 1 N: "Near leg: +₹8,50,00,000 · Far leg rate: ₹85.4500" [F36]

N075 · At day ninety she owes the lender principal plus interest: one million, times four point five zero per cent, times ninety over three sixty-five.
> 1 S: keys "1000000 × 4.50 % × 90 ÷ 365 = 11095.89 · + 1000000 = USD 1,011,095.89" · N: "far leg covers principal + interest (strictly: a USD 1 m swap + a forward for the interest)"

N076 · That interest comes to eleven thousand ninety-six dollars, so she buys one million eleven thousand ninety-six dollars forward at eighty-five point four five. Pause if you want to key that in, or follow the rupee outflow.
> 1 S: keys "1011095.89 × 85.45 = 86398143.80" · H: 10 s

N077 · That outflow is about eight crore sixty-three lakh ninety-eight thousand rupees. Subtract the eight crore fifty lakh raised: the rupee cost is about thirteen lakh ninety-eight thousand rupees.
> 1 S: keys "86398143.80 − 85000000 = ₹13,98,143.80"

N078 · Farhan in Mid-Office annualises it: divide by eight crore fifty lakh, times three sixty-five, divided by ninety, times a hundred.
> 1 S: keys "1398143.80 ÷ 85000000 × 365 ÷ 90 × 100 =" · H: 8 s

N079 · About six point six seven percent a year.
> 1 B: box "6.6709 % p.a." [F36]

N079a · Quick check: four point five zero dollar cost plus two point one five annualised premium equals roughly six point six five.
> 1 N: "approx: 4.50% + 2.15% = 6.65%"

N080 · Quick check on currency swaps. First: which currency swap hedges only the final principal repayment of a foreign-currency loan?
> 1 S: pause card "Ch 3 Check · Q1" · H: 4 s

N081 · A Principal-Only Swap. Second: does a ninety-day dollar-rupee FX swap exchange interim interest coupons?
> 1 N: "1: POS ✓" · 2 S: "Q2" · H: 4 s

N082 · No, an FX swap exchanges principal only on its near and far legs.
> 1 N: "2: No, principal only ✓" [F35]

N082a · Pick POS, COS, or a full cross-currency swap depending on whether principal, coupons, or both are exposed.
> 1 M: map adds "Currency swaps" [F31]

N082b · Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
> 1 S: case board "Coastal Bank · ₹150 cr fixed loans @ 9.20% · floating 6-month deposits" [F24]

N082c · Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero percent fixed against that benchmark, on an Actual over three sixty-five basis.
> 1 N: "IRS ₹150 cr · 7.10% fixed vs benchmark · Act/365" [F25]

N082d · Step one: which side of the swap does Coastal Bank take?
> 1 N: "Side?" [F25] · H: 4 s

N082e · It pays fixed and receives floating. Its gap is negative, so rising rates hurt, and the floating it receives covers its deposit cost.
> 1 N: "Pay fixed, receive floating ✓ (negative gap, rates up)" [F24, F25]

N082f · Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. That is fifty basis points on one hundred fifty crore, for one hundred eighty days over three sixty-five. Who pays whom, and how much?
> 1 N: "Benchmark 7.60% · 180 days · who pays? how much?" · H: 8 s

N082g · The other side pays Coastal Bank thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
> 1 N: "150 cr × 0.50% × 180 ÷ 365 = ₹36,98,630.14 to Coastal ✓"

N082h · Step three: what net spread has Coastal Bank locked in, and does the one hundred fifty crore principal ever change hands?
> 1 N: "Spread locked? notional moves?" · H: 5 s

N082i · Two point one zero percent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.
> 1 N: "9.20 − 7.10 = 2.10% ✓ · notional never moves"

## Chapter 4 · Mixed Case Check

N083 · Before the closing five questions, two quick one-line calls from Meera's desk.
> 1 S: chapter title "4 · Mixed Case Check"

N084 · Call one: a bank borrows for six months starting three months from now and fears a hike. Which tool, and which side?
> 1 C: card "Case 1: one future 6-month period, rates may rise → ?" · H: 5 s

N085 · A three by nine FRA, bought: the buyer pays the fixed rate, so it gains if rates rise.
> 1 N: "One period → FRA · 3×9 · BUY (pays fixed) ✓ [F2, F3, F40]"

N086 · Call two: a company with six hundred crore net worth wants a Modified MIFOR swap for trading, not hedging. Allowed?
> 1 C: card "Case 2: NW ₹600 cr · Modified MIFOR swap for trading?" · H: 4 s

N087 · No. It is non-retail, so MIBOR swaps are open for any purpose, but Modified MIFOR is hedging only for everyone.
> 1 N: "Non-retail ✓ · MIBOR: any purpose ✓ · MMIFOR: hedging only ✗ trading [F10, F11]"

N087a · Five exam-style questions to close. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an OIS settles against a daily compounded overnight rate. Three: any resident company may use a MIBOR OIS to hedge. Which are correct?
> 1 S: board "Past-exam forms" · 2 N: "1 notional exchanged · 2 OIS vs daily compounded overnight · 3 any resident firm, MIBOR OIS hedge" [F11] · H: 6 s

N087b · Two and three. The notional never moves.
> 1 N: "2 and 3 ✓" [F11]

N087c · Question two, no options, using the same swap-points idea: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. What is its net annual gain, to two decimals?
> 1 N: "₹ lend 5% · or $ spot 80, invest 2.80%, sell 15 days fwd 80.12 · gain p.a.?" · H: 10 s

N087d · One point four five percent. Twelve paise over eighty, times three sixty-five over fifteen, times one hundred, is three point six five percent. Add two point eight zero, subtract five. A sum just like this came in July twenty twenty-four.
> 1 N: "0.12 ÷ 80 × 365 ÷ 15 × 100 = 3.65 + 2.80 − 5.00 = 1.45% ✓ (Jul 2024)"

N087e · Question three: in a ninety-day sell-buy dollar-rupee swap, what happens on each leg?
> 1 N: "90-day sell-buy swap: each leg?" · H: 5 s

N087f · The first leg sells dollars now for rupees; the second buys the dollars back on day ninety.
> 1 N: "Leg 1 sell $ now · leg 2 buy $ back day 90 ✓"

N087g · Question four, no options: Bank X is the swap seller at six point eight zero percent fixed on twenty-five crore rupees, for one hundred eighty-two days. Floating resets at seven point two zero percent. Who pays, and how much?
> 1 N: "Seller @ 6.80% · ₹25 cr · 182 days · floating 7.20% · who pays, how much?" [F25] · H: 12 s

N087h · Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise. The seller receives fixed and pays floating, and floating is forty basis points higher.
> 1 N: "Bank X pays 25 cr × 0.40% × 182 ÷ 365 = ₹4,98,630.14 ✓"

N087i · Question five: spot the false statement among these three. One: RBI bars banks from swapping Tier Two rupee bonds into floating foreign-currency liabilities. Two: standard rupee rate swaps are reported to CCIL within thirty minutes. Three: a retail firm may swap a rupee loan into foreign currency without a natural hedge. Which one is false?
> 1 N: "False? Tier 2 swap barred · CCIL report in 30 min · Tier 2 swaps free" [F33, F12] · H: 6 s

N087j · The last. A retail firm needs a natural hedge for that, dollar income for example.
> 1 N: "'Tier 2 swaps free' ✗" [F12]

## Close

N090 · Four parts today. How many can you name before I do?
> 1 S: blank Module C mind map (Derivatives branch) · H: 5 s

N091 · One: FRA, one discounted period. Two: IRS, many net periods with no principal exchange, plus basis swaps and OIS.
> 1 M: "FRA" and "IRS" light up · H: 3 s

N092 · Three: swaps in ALM using the pay-or-receive grid. Four: currency swaps in three kinds, plus FX swap funding.
> 1 M: "Swaps in ALM" and "Currency swaps" light up · H: 3 s

N093 · You can now price swaps, FRAs, and FX swap funding, and pick the right side of a swap.
> 1 C: "You can now" card (C6.3 · C6.4 · C5.4 · C7.2 · C2.1) · scope: options next (C09); derivative rulebook (C09b); gap and duration sums (D05–D06b)

N094 · One practice sum before next time: a bank buys a ten-crore six by nine FRA for ninety-two days at six point two zero percent.
> 1 C: homework card "₹10 cr · Buy 6×9 FRA (92 days) @ 6.20% · Ref 5.80% · Act/365"

N094a · The reference rate fixes at five point eight zero percent. Work out who pays whom, and how much, and bring that figure next time.
> 1 G: homework card pulses

N095 · Next class looks at how you lock protection when rates move against you while keeping the freedom to walk away when they move your way.
> 1 S: preview card "Protection without obligation?" · then 1 G: preview card glows

N096 · If you can say who pays fixed and why, this class has done its work. Next time, we buy the right to say no.
> 1 S: desk dims; closing card
