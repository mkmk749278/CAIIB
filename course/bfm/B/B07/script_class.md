# B07 · "Market-risk capital: the duration method" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26 (drafted, linted, and self-checked against teaching_method.md §7, lesson_spec.md, greetings.md, module_B.md §B07, and B07_fact_sheet; ready for independent audit).
* Plan: course/bfm/B/plans_B.md §B07 (v4 split: B07 = market-risk capital, duration method; B07b = operational-risk capital and full CRAR; covers v3 additions 1–6 and 9). Course order v4: B06 → B07 → B07b → B08.
* Syllabus: B3.9 (Capital charge for market risk), D2.2 (Capital adequacy — market risk part).
* Facts: B07_fact_sheet, rows cited as [F1]–[F28]. Sums: B07_numericals (all sums verified two independent ways in Python Decimal). Practice: B07_practice. Map nodes: B07_map_nodes.
* Rule version (opening card): "RBI Commercial Banks – Prudential Norms on Capital Adequacy Directions, 2025 (updated 7 Oct 2026) · RBI Sixth Amendment (18 May 2026, IFR removed) · RBI A.P. (DIR) Circular No. 24 (27 Mar 2026, NOP-INR USD 100M cap) · Issued, coming 1 Apr 2027: MR Directions 2026 (21 Sep 2026), Tenth Amendment NOP (24 Jun 2026), CR-SA Directions 2026 (27 Apr 2026), CVA Directions 2026 (7 Oct 2026), OR SA Second Amendment (23 Oct 2026) · BCBS MAR40 & 1996 Market Risk Amendment · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md): greeting "Good to have you with us, everyone. Keep your basic calculator beside you, because today we step onto the trading desk."; goodbye "That is market-risk capital and the duration ladder complete. Rest well tonight, and I will meet you in the next class for operational risk."
* Story: Officer Priya at the treasury desk of Deccan Commercial Bank (illustrative) holds a ₹500 crore long bond and a ₹300 crore short Central Government bond in the same maturity band, and asks whether opposite positions cancel to zero market risk and whether to multiply the capital charge by 12.5 or 100/9. All bank names, bonds, limits, and figures are illustrative.
* Holds: recall and pause-check questions 3–5 s; one-step sums 8 s; "your turn" numericals 15 s; blank mind map 5 s.
* Say it right: "R-W-A" for RWA; "C-R-A-R" for CRAR; "H-F-T" for HFT; "H-T-M" for HTM; "A-F-S" for AFS; "I-M-A" for IMA; "N-O-P" for NOP; "I-F-R" for IFR; "S-S-A" for SSA; "C-V-A" for CVA; "twelve point five" for 12.5; "eleven point two five percent" for 11.25%; "zero point eight zero percent" for 0.80%; "point two five percent" for 0.25%.
* Not in this video: Operational-risk capital charge (gross income, BIA, TSA, BIC × ILM) and full CRAR check (next class); full capital adequacy case study (after next class); Value-at-Risk, backtesting, and stress testing sums (later market-risk sums class); bond duration formula derivation (Module C bonds class).
* Length: 1,915 spoken words across 117 lines (N001–N117) + ~2.4 min of holds ≈ 15.1 min at 150 wpm (exact count verified by linter; max 24 words/line; 0 lines > 25 words; 0 exclamation marks; 0 spoken lesson codes).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: three RWA buckets (credit, market, operational) pouring into one jar, and the time-band duration shelf with long and short bonds sitting in three zones with a disallowed slice cut off each match.


---

## Warm-up

N001 · [warmly] Good to have you with us, everyone. Keep your basic calculator beside you, because today we step onto the trading desk.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Market-Risk Capital: The Duration Method"


N002 · Phone on silent. First, last class homework: ₹80 crore A-rated loan (50% weight) plus ₹40 crore performance guarantee (50% CCF).
> 1 S: recall card "₹80 cr loan (50% RW) + ₹40 cr perf. bond (50% CCF × 50% RW)"


N003 · What is the total Credit RWA for that customer? Say it aloud.
> 1 S: "Credit RWA = ?" · H: 4 s


N004 · ₹50 crore — ₹40 crore on the loan plus ₹10 crore on the guarantee, applying CCF before risk weight.
> 1 N: "₹40 cr + ₹10 cr = ₹50.00 cr Credit RWA ✓"


N005 · Reach back earlier: what separates the trading book from the banking book?
> 1 S: recall card "Trading book vs Banking book?" · H: 3 s


N006 · The trading book holds short-term Held for Trading instruments; the banking book holds everything else.
> 1 N: "Trading book = HFT · Banking book = rest ✓" [F2]


N007 · Market-risk capital charges and RWA conversions appear regularly across recent exam cycles and full papers.
> 1 C: exam-signal badge "Tested across recent exam cycles & full papers"


N008 · Today you will separate specific from general risk, compute vertical and horizontal disallowances, and convert charge to RWA.
> 1 N: goal bar "Scope → Specific Risk → Duration Disallowances → Equity/FX & RWA"

## Opening Branch Moment

N009 · Picture Officer Priya at Deccan Commercial Bank, an illustrative treasury desk, reviewing her bond book before close.
> 1 S: treasury desk screen (illustrative) with three RWA buckets pouring into one jar


N010 · She holds a ₹500 crore long bond and a ₹300 crore short Central Government bond in the same maturity band.
> 1 N: "Long ₹500 cr · Short ₹300 cr (same band)"


N011 · Her junior asks two questions: first, do the matched ₹300 crore cancel to zero market risk?
> 1 S: time-band shelf; two choices: "Yes — zero risk" · "No — basis risk remains" · H: 3 s


N012 · Second, once total market-risk charge is ready, do we multiply by 12.5 or by 100/9?
> 1 G: two choices pulse: "× 12.5" · "× 100/9 (11.11)"


N013 · Hold both answers. By close of class, you will prove both on your calculator.
> 1 S: notebook page clears to Chapter 1 header

## Chapter 1 · Scope, trading book, and which approach India uses

N014 · Chapter one: what market-risk capital covers, and which Pillar 1 approach Indian banks use.
> 1 S: chapter title "1 · Scope & Approach in India"


N015 · Market risk is the risk of loss in on-balance and off-balance sheet positions from market price movements.
> 1 N: "Market risk = loss from market price moves (on & off B/S)" [F1]


N016 · Boundary rule: interest-rate instruments and equities attract market-risk capital only in the trading book.
> 1 N: "Trading book (HFT): Interest rate & Equity" [F2, F3]


N017 · Under RBI's 2025 Directions, the trading book means all instruments classified as Held for Trading under the Investment Portfolio Directions.
> 1 B: underline "Held for Trading" [F2]


N018 · HTM, AFS, and non-HFT fair-value items stay in the banking book for credit risk.
> 1 N: "Banking book: HTM · AFS · non-HFT FVTPL → credit risk" [F2]


N019 · Watch the boundary exception: foreign exchange and bullion open positions attract market-risk capital across the entire bank.
> 1 C: boundary card "FX & Bullion (Gold): BOTH banking & trading books" [F3]


N020 · Many of you think currency exposure on a banking-book loan escapes market-risk capital.
> 1 S: misconception banner "FX only in trading book?"


N021 · It does not — exchange-rate risk hits the whole balance sheet, so RBI charges FX and bullion across both books.
> 1 B: strike misconception; glow "Entire bank ✓" [F3]


N022 · Banks must hold market-risk capital continuously at each day's close, at both standalone and consolidated levels.
> 1 N: "Continuous (daily close) · Solo & Consolidated" [F4]


N023 · Matured unpaid securities and non-performing investments are excluded from market risk and attract credit-risk capital only.
> 1 N: "Matured unpaid / NPA securities → Credit risk ONLY" [F4]


N024 · Which Pillar 1 approach does India use? Basel's 1996 amendment offered two: Standardised Method and Internal Models Approach.
> 1 S: Basel 1996 split card "Standardised Method vs IMA (VaR)" [F5]


N025 · Many assume large Indian commercial banks use the Internal Models Approach, or IMA, for Pillar 1 market-risk capital.
> 1 S: trap card "Do Indian commercial banks use IMA for Pillar 1?" · H: 3 s


N026 · They do not. Commercial banks in India use only the Standardised Duration Method for Pillar 1 interest-rate risk.
> 1 B: box "India Pillar 1 Market Risk: Standardised Duration Method ONLY (No IMA)" [F6]


N027 · Keep all three Pillar 1 approaches on one card as at 31 December 2026.
> 1 S: "India Pillar 1 Approaches (31 Dec 2026)" card [F7]


N028 · Credit uses Standardised Approach, market uses Standardised Duration Method, and operational uses Basic Indicator Approach.
> 1 N: "Credit: SA · Market: Duration Method · Operational: BIA" [F7]


N029 · Since 1 April 2024, RBI has also applied intermediate transition scalars toward the revised Basel framework.
> 1 N: "Intermediate transition scalars active since 1 Apr 2024" [F8]


N030 · Chapter one pause check. One: which investment category defines the trading book?
> 1 S: pause card "Chapter 1 Check" · H: 3 s


N031 · Held for Trading, because HTM and AFS sit in the banking book.
> 1 N: "Held for Trading (HFT) ✓" [F2]


N032 · Two: does FX risk apply only to the trading book, or to both books?
> 1 N: "Q2: FX risk scope?" · H: 3 s


N033 · Both books — currency moves hit the entire bank.
> 1 N: "Entire bank (banking + trading) ✓" [F3]


N034 · Three: can Indian commercial banks use IMA for Pillar 1 market-risk capital?
> 1 N: "Q3: IMA allowed in India?" · H: 3 s


N035 · No — only the Standardised Duration Method is permitted.
> 1 N: "No — Standardised Duration Method only ✓" [F6]


N036 · One thing to remember: trading book for debt and equity, entire bank for FX, Duration Method only.
> 1 M: Mind Map B node added — "Scope & Duration Method" [F3, F6]

## Chapter 2 · Specific risk versus general market risk

N037 · Chapter two: splitting interest-rate risk into specific risk and general market risk.
> 1 S: chapter title "2 · Specific Risk vs General Market Risk"


N038 · Quick recall from Chapter one: which capital charge applies to a matured, unpaid corporate bond?
> 1 S: recall card "Matured unpaid bond → which charge?" · H: 3 s


N039 · Credit-risk capital only, because matured unpaid securities leave the market-risk book.
> 1 N: "Credit risk only ✓" [F4]


N040 · For every trading-book debt security, banks compute two separate charges and add them.
> 1 S: split diagram "Interest-Rate Capital = Specific Risk + General Market Risk" [F9]


N041 · Specific risk covers adverse price moves caused by factors tied to the individual issuer.
> 1 N: "Specific risk = issuer-specific credit/spread risk" [F9]


N042 · General market risk covers price losses from broad market interest-rate shifts across the yield curve.
> 1 N: "General market risk = broad interest-rate / yield-curve shifts" [F9]


N043 · Picture a bond as a boat: a hull leak is specific risk; a storm lifting every wave is general risk.
> 1 S: boat analogy card (limit noted: regulatory charges still add both strictly)


N044 · The analogy stops at the formula: regulators compute specific risk and general risk separately, then sum them.
> 1 N: "Limit: compute separately, then sum" [F9]


N045 · Strict netting rule for specific risk: offset long and short positions only in the identical issue.
> 1 B: box "Specific risk netting: IDENTICAL issue only" [F10]


N046 · Many of you think two bonds from the same company can offset each other for specific risk.
> 1 S: misconception banner "Offset two bonds of same issuer?" · H: 3 s


N047 · They cannot — different coupons, maturities, or call features cause short-run price divergence even for one issuer.
> 1 B: strike misconception; glow "Same issue, coupon & maturity only ✓" [F10]


N048 · Headline specific-risk rates: Central Government, State Government, and Central Government-backed securities carry 0% specific risk.
> 1 N: "Central Govt / State Govt / Central Govt-guaranteed = 0%" [F11]


N049 · Investment-grade corporate bonds (BBB and above) carry graduated charges by residual maturity: ≤6 months, 6–24 months, and >24 months.
> 1 N: "IG Corporate: ≤6m · >6–24m · >24m (graduated)" [F12]


N050 · Under Basel and India's coming 2027 rules, those bands are 0.25%, 1.00%, and 1.60%; BB and unrated 8%, below BB 12%.
> 1 N: "Basel / 2027 SSA: 0.25% · 1.00% · 1.60% | BB 8% · <BB 12% · Unrated 8%" [F12]


N051 · Under India's 9%-scaled legacy table, those three investment-grade bands were scaled by 9/8 to 0.28%, 1.14%, and 1.80%.
> 1 N: "Pre-2027 9%-scaled: 0.28% · 1.14% · 1.80%" [F12]


N052 · Derivative exception: interest-rate swaps, FRAs, forward FX, and interest-rate index futures carry no specific-risk charge.
> 1 N: "IRS · FRA · Forward FX · IR index futures → NO specific risk" [F13]


N053 · Corporate bond futures or forwards, however, carry specific risk based on the underlying issuer.
> 1 N: "Corporate bond futures/forwards → Specific risk applies" [F13]


N054 · Chapter two pause check. One: what is the specific-risk charge on Central and State Government securities?
> 1 S: pause card "Chapter 2 Check" · H: 3 s


N055 · Zero percent, because domestic sovereign securities carry no issuer-specific charge.
> 1 N: "0% ✓" [F11]


N056 · Two: can a bank offset a 5-year and 10-year bond of the same company for specific risk?
> 1 N: "Q2: Offset 5y & 10y of same issuer?" · H: 3 s


N057 · No — specific-risk offsetting applies strictly to the identical issue.
> 1 N: "No — identical issue only ✓" [F10]


N058 · One thing to remember: specific risk is issuer risk with identical-issue netting; general risk is yield-curve risk.
> 1 M: Mind Map B node added — "Specific vs General Risk" [F9, F10]

## Chapter 3 · General market risk: the duration method and disallowances

N059 · Chapter three is today's core: general market risk under the Standardised Duration Method.
> 1 S: chapter title "3 · Duration Method & Disallowances"


N060 · Recall from Chapter two: do interest-rate swaps carry specific risk, general market risk, or both?
> 1 S: recall card "IRS: Specific, General, or Both?" · H: 3 s


N061 · General market risk only — swaps carry no specific-risk charge.
> 1 N: "General market risk only ✓" [F13]


N062 · Quick JAIIB refresher: bond prices move opposite to yields, and modified duration measures sensitivity to a 1% yield shift.
> 1 N: "Price ↔ Yield · Modified Duration = % price move per 1% Δy"


N063 · General market risk sums four parts: net open position, vertical disallowance, horizontal disallowance, and any net options charge.
> 1 N: "GMR = Net Position + Vertical + Horizontal + Options" [F14]


N064 · RBI mandated the Duration Method over Basel's Maturity Method because duration measures true rate sensitivity more accurately.
> 1 N: "Duration Method = more accurate than Maturity Method" [F6]


N065 · Step one: compute each bond's weighted position as Market Value × Modified Duration × assumed yield change.
> 1 B: box "Weighted Position = MV × Modified Duration × Δy" [F15]


N066 · Step two: slot positions into 3 zones and 15 time bands, with assumed yield shifts from 0.60% to 1.00%.
> 1 S: 3 Zones / 15 Time Bands shelf appears [F16]


N067 · Zone 1 has 4 bands up to 1 year (1.00%); Zone 2 has 3 bands from 1.0 to 3.6 years.
> 1 N: "Zone 1: 4 bands (≤1y, 1.00%) · Zone 2: 3 bands (1.0–3.6y, 0.90/0.80/0.75%)" [F16]


N068 · Zone 3 has 8 bands beyond 3.6 years, stepping down from 0.75% to 0.60%.
> 1 N: "Zone 3: 8 bands (>3.6y, 0.75/0.70/0.65/0.60%)" [F16]


N069 · Remember Officer Priya's first question? Do a long and short bond in the same band cancel to zero?
> 1 S: return to Priya's opening shelf · H: 3 s


N070 · No — basis risk remains inside each band, so RBI charges a 5% vertical disallowance on the smaller matched amount.
> 1 B: box "Vertical Disallowance = 5% of matched (Duration Method)" [F17]


N071 · Watch the neighbour trap: Basel's Maturity Method charges 10% vertical disallowance, whereas India's Duration Method charges 5%.
> 1 C: trap card "Duration Method = 5% | Maturity Method = 10%" [F17]


N072 · Lock in the sequence: vertical offsetting inside each band ALWAYS comes before horizontal offsetting across bands and zones.
> 1 N: "Order: Vertical FIRST → carry net unmatched → Horizontal" [F18]


N073 · Sum 1 in full for Priya's Zone 2 band, where assumed yield change is 0.80%.
> 1 S: calculator card "Sum 1 · Vertical Disallowance (illustrative)" [F16, F17]


N074 · Long bond: ₹500 crore, modified duration 2.5. Press 500 × 2.5 × 0.8% = ₹10.00 crore weighted long.
> 1 N: "Long: 500 × 2.5 × 0.8% = ₹10.00 cr"


N075 · Short Central Government bond: ₹300 crore, modified duration 2.5. Press 300 × 2.5 × 0.8% = ₹6.00 crore weighted short.
> 1 N: "Short: 300 × 2.5 × 0.8% = ₹6.00 cr"


N076 · Remember, short cash bond positions in India are permitted only in Central Government securities and permitted derivatives.
> 1 N: "Short allowed only in Central Govt securities & derivatives" [F15]


N077 · Matched amount is ₹6.00 crore. Press 6 × 5% = ₹0.30 crore vertical disallowance; +₹4.00 crore carries forward.
> 1 B: box "Vertical Disallowance = ₹0.30 cr ✓ · Net unmatched = +₹4.00 cr" [F17, F18]


N078 · Commonest wrong answer: using 10% (₹0.60 crore) or netting to ₹4 crore with zero disallowance.
> 1 C: error-analysis card "Trap: 10% (₹0.60 cr) or 0% — use 5% (₹0.30 cr)" [F17]


N079 · Next, horizontal disallowances — because yield curves twist rather than shifting in parallel.
> 1 S: horizontal disallowance table appears [F19]


N080 · Write this down: within Zone 1 is 40%, within Zone 2 is 30%, within Zone 3 is 30%.
> 1 N: "Within zone: Z1 = 40% · Z2 = 30% · Z3 = 30%" [F19]


N081 · Adjacent zones (1–2 or 2–3) carry 40%; far zones (1–3) carry 100%, because short bills barely hedge long bonds.
> 1 B: box "Adjacent (1–2, 2–3) = 40% · Far (1–3) = 100%" [F19]


N082 · Each significant currency uses a separate duration ladder, with no offsetting across different currencies.
> 1 N: "Separate ladder per currency — NO cross-currency offset" [F20]


N083 · Sum 2, faded style: net zone positions are Zone 1 +₹20 crore, Zone 2 −₹12 crore, Zone 3 −₹10 crore.
> 1 S: calculator card "Sum 2 · Z1 +₹20 cr · Z2 −₹12 cr · Z3 −₹10 cr" [F19]


N084 · Step one: offset adjacent Zones 1 and 2 (matched ₹12 crore). Press 12 × 40% = — say it aloud.
> 1 N: "Adjacent Z1–Z2: 12 × 40% = ?" · H: 8 s


N085 · ₹4.80 crore. Zone 2 clears to zero, leaving +₹8.00 crore in Zone 1.
> 1 N: "Z1–Z2 = ₹4.80 cr ✓ · Z1 residual = +₹8.00 cr" [F19]


N086 · Step two: offset +₹8 crore in Zone 1 against −₹10 crore in Zone 3 at 100%, giving ₹8.00 crore.
> 1 N: "Far Z1–Z3: 8 × 100% = ₹8.00 cr ✓" [F19]


N087 · Total horizontal disallowance is ₹12.80 crore, plus ₹2.00 crore net open equals ₹14.80 crore general market risk before vertical.
> 1 B: box "Horizontal = ₹12.80 cr · Net Open = ₹2.00 cr · Total GMR (ex-vert) = ₹14.80 cr" [F14, F19]


N088 · Trap: using 40% instead of 100% on Zones 1 and 3 understates the charge by ₹4.80 crore.
> 1 C: error-analysis card "Trap: Z1–Z3 is 100%, NOT 40%" [F19]


N089 · Chapter three pause check. One: what is India's vertical disallowance rate under the Duration Method?
> 1 S: pause card "Chapter 3 Check" · H: 3 s


N090 · Five percent of matched positions, versus 10% under the Maturity Method.
> 1 N: "5% (Duration) vs 10% (Maturity) ✓" [F17]


N091 · Two: what are the horizontal disallowances for adjacent zones and for far zones 1 and 3?
> 1 N: "Q2: Adjacent vs Far zones?" · H: 3 s


N092 · Forty percent for adjacent zones, and 100% between Zones 1 and 3.
> 1 N: "Adjacent 40% · Far (1–3) 100% ✓" [F19]


N093 · One thing to remember: vertical 5% first, then horizontal 40-30-30 within zones, 40% adjacent, and 100% far.
> 1 M: Mind Map B node added — "Duration Ladder & Disallowances" [F17, F19]

## Chapter 4 · Equity, forex, converting to RWA, and what comes next

N094 · Chapter four: equity and forex charges, converting charge to RWA, and the 2027 reforms.
> 1 S: chapter title "4 · Equity, FX, RWA & Coming 2027"


N095 · Recall from Chapter three: which comes first — vertical offsetting or horizontal offsetting?
> 1 S: recall card "Vertical or Horizontal first?" · H: 3 s


N096 · Vertical offsetting inside each band always comes first.
> 1 N: "Vertical FIRST ✓" [F18]


N097 · Put equity and forex side by side as at 31 December 2026.
> 1 S: two-column card "Equity vs Forex/Gold (31 Dec 2026)" [F21, F22]


N098 · Trading-book equities attract 11.25% floor for specific risk plus 9% for general market risk on gross positions (20.25% base).
> 1 N: "Equity (gross): 11.25% specific + 9% general = 20.25% base" [F21]


N099 · Forex and bullion across both books attract 9% on the Net Open Position limit or actual, whichever is higher.
> 1 N: "FX & Gold (both books): 9% on max(NOP limit, actual NOP)" [F22]


N100 · Active 2026 FEMA rule: since 10 April 2026, RBI caps onshore deliverable NOP-INR at USD 100 million.
> 1 N: "Active FEMA cap (27 Mar 2026): Onshore NOP-INR ≤ USD 100M" [F23]


N101 · Now answer Priya's second opening question: how do we convert total Market Risk Capital Charge into Market Risk RWA?
> 1 S: return to Priya's × 12.5 vs × 100/9 card · H: 3 s


N102 · Multiply by 12.5 — never 100/9. That old 11.11 factor is from an outdated circular and is a classic trap.
> 1 B: box "Market Risk RWA = Market Risk Capital Charge × 12.5 (NOT 100/9)" [F24]


N103 · Two capital traps retired: Tier 3 is gone under Basel III, and commercial-bank IFR was removed on 18 May 2026.
> 1 C: trap card "Tier 3 GONE · Commercial-bank IFR REMOVED (18 May 2026)" [F25]


N104 · Your turn — Sum 3, 15 seconds: IRR charge ₹10.50 cr, gross equity ₹40 cr, FX limit ₹60 cr, actual ₹50 cr. Find RWA.
> 1 S: "Your Turn · Sum 3" card (IRR ₹10.50 cr · Equity ₹40 cr · FX Limit ₹60 cr vs Actual ₹50 cr) · H: 15 s


N105 · Check your keys: equity is 40 × 20.25% = ₹8.10 cr; forex takes the higher ₹60 cr × 9% = ₹5.40 cr.
> 1 N: "Eq: 40 × 20.25% = ₹8.10 cr · FX: 60 × 9% = ₹5.40 cr" [F21, F22]


N106 · Add 10.50 + 8.10 + 5.40 = ₹24.00 crore charge; press 24 × 12.5 = ₹300.00 crore Market Risk RWA.
> 1 B: box "Total Charge = ₹24.00 cr × 12.5 = ₹300.00 cr RWA ✓" [F24]


N107 · Multiplying 24 by 100 ÷ 9 gives ₹266.67 crore — the exact outdated trap we just broke.
> 1 C: error-analysis card "Trap: 24 × 100 ÷ 9 = ₹266.67 cr (WRONG)" [F24]


N108 · Finally, our "issued, coming 1 April 2027" card — issued before cut-off, not yet in force on 31 December 2026.
> 1 S: amber "Issued, Coming 1 Apr 2027" roadmap card [F26, F27, F28]


N109 · From 1 April 2027, Market Risk Directions adopt Basel's Simplified Standardised Approach with scaling factors 1.30, 3.50, and 1.20.
> 1 N: "MR Dir 2026 (1 Apr 2027): SSA scalars 1.30 IRR · 3.50 EQ · 1.20 FX" [F26]


N110 · On the same date, the Tenth Amendment adopts actual-NOP shorthand alongside new credit, CVA, and operational-risk frameworks.
> 1 N: "1 Apr 2027: Actual NOP shorthand · CR-SA · BA-CVA · OR SA (BIC × ILM)" [F27, F28]

## Close

N111 · Mixed check: vertical rate in India, charge-to-RWA multiplier, and whether Simplified Standardised Approach is live on 31 December 2026?
> 1 S: mixed-check card "3 Rapid Questions" · H: 5 s


N112 · Five percent, multiply by 12.5, and no — Simplified Standardised Approach is issued and coming on 1 April 2027.
> 1 N: "5% · × 12.5 · Issued, coming 1 Apr 2027 ✓" [F17, F24, F26]


N113 · Look at the blank mind map for five seconds and recall all three nodes added to our capital-sums branch.
> 1 M: blank Mind Map B branch 4 · H: 5 s


N114 · Scope and Duration Method, Specific versus General Risk, and Duration Ladder, Equity, Forex, and the 12.5 multiplier.
> 1 M: full branch 4 filled; "You can now" checklist (B3.9, D2.2 market part)


N115 · Small homework: total Market Risk Capital Charge is ₹36 crore — compute Market Risk RWA for next class.
> 1 C: homework card "MR Charge ₹36.00 cr × 12.5 = ? (checked next class)"


N116 · Next class, we pour the third bucket — operational risk — into the same RWA jar and check full CRAR.
> 1 S: preview card "Next class: Operational Risk & Full CRAR"


N117 · That is market-risk capital and the duration ladder complete. Rest well tonight, and I will meet you in the next class for operational risk.
> 1 S: end card; calm fade out