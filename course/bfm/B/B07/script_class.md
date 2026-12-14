# B07 · "Market-risk capital: the duration method" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26 (drafted, linted, and self-checked against teaching_method.md §7, lesson_spec.md, greetings.md, module_B.md §B07, and B07_fact_sheet; ready for independent audit).
* Plan: course/bfm/B/plans_B.md §B07 (v4 split: B07 = market-risk capital, duration method; B07b = operational-risk capital and full CRAR; covers v3 additions 1–6 and 9). Course order v4: B06 → B07 → B07b → B08.
* Syllabus: B3.9 (Capital charge for market risk), D2.2 (Capital adequacy — market risk part).
* Facts: B07_fact_sheet, rows cited as [F1]–[F28]. Sums: B07_numericals (all sums verified two independent ways in Python Decimal). Practice: B07_practice. Map nodes: B07_map_nodes.
* Rule version (opening card): "RBI Commercial Banks – Prudential Norms on Capital Adequacy Directions, 2025 (updated 7 Oct 2026) · RBI Sixth Amendment (18 May 2026, IFR removed) · RBI A.P. (DIR) Circular No. 24 (27 Mar 2026, NOP-INR USD 100M cap) · Issued, coming 1 Apr 2027: MR Directions 2026 (21 Sep 2026), Tenth Amendment NOP (24 Jun 2026), CR-SA Directions 2026 (27 Apr 2026), CVA Directions 2026 (7 Oct 2026), OR SA Second Amendment (23 Oct 2026) · BCBS MAR40 & 1996 Market Risk Amendment · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md): greeting "Good to have you with us, everyone. Keep your basic calculator beside you, because today we step onto the trading desk."; goodbye "That is market-risk capital and the duration ladder complete. Rest well tonight, and I will meet you in the next class for operational risk."
* Story: Priya at the treasury desk of South Bank (illustrative) holds a ₹500 crore long bond and a ₹300 crore short Central Government bond in the same maturity band, and asks whether opposite positions cancel to zero market risk and whether to multiply the capital charge by 12.5 or 100/9. All bank names, bonds, limits, and figures are illustrative.
* Holds: recall and pause-check questions 3–5 s; one-step sums 8 s; "your turn" numericals 15 s; blank mind map 5 s.
* Say it right: "R-W-A" for RWA; "C-R-A-R" for CRAR; "H-F-T" for HFT; "H-T-M" for HTM; "A-F-S" for AFS; "I-M-A" for IMA; "N-O-P" for NOP; "I-F-R" for IFR; "S-S-A" for SSA; "C-V-A" for CVA; "twelve point five" for 12.5; "eleven point two five percent" for 11.25%; "zero point eight zero percent" for 0.80%; "point two five percent" for 0.25%.
* Not in this video: Operational-risk capital charge (gross income, BIA, TSA, BIC × ILM) and full CRAR check (next class); full capital adequacy case study (after next class); Value-at-Risk, backtesting, and stress testing sums (later market-risk sums class); bond duration formula derivation (Module C bonds class).
* Length: 1,915 spoken words across 117 lines (N001–N117) + ~2.4 min of holds ≈ 15.1 min at 150 wpm (exact count verified by linter; max 24 words/line; 0 lines > 25 words; 0 exclamation marks; 0 spoken lesson codes).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: three RWA buckets (credit, market, operational) pouring into one jar, and the time-band duration shelf with long and short bonds sitting in three zones with a disallowed slice cut off each match.


---

## Warm-up

N001 · Good to have you with us, everyone. Today we step onto the trading desk, where prices move every minute.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Market-Risk Capital: The Duration Method"


N002 · First, last class's sum. A B-B-B corporate, so a hundred per cent weight. A sixty crore performance bond, and a forty crore loan backed by a twenty crore rupee F-D.
> 1 S: recall card "₹80 cr loan (50% RW) + ₹40 cr perf. bond (50% CCF × 50% RW)"


N003 · What's the total credit R-W-A? Say it aloud.
> 1 S: "Credit RWA = ?" · H: 4 s


N004 · Fifty crore. The bond first goes through its fifty per cent C-C-F, so thirty crore. The F-D has no haircut, so the loan's exposure falls to twenty crore. Thirty plus twenty, at a hundred per cent, is fifty.
> 1 N: "₹40 cr + ₹10 cr = ₹50.00 cr Credit RWA ✓"


N005 · Reach back earlier: what separates the trading book from the banking book?
> 1 S: recall card "Trading book vs Banking book?" · H: 3 s


N006 · The trading book holds short-term Held for Trading instruments; the banking book holds everything else.
> 1 N: "Trading book = HFT · Banking book = rest ✓" [F2]


N007 · Market-risk capital sums come up regularly in recent exam cycles and full papers.
> 1 C: exam-signal badge "Tested across recent exam cycles & full papers"


N008 · By the end, you'll separate specific from general risk, work out the two disallowances, and turn a charge into R-W-A.
> 1 N: goal bar "Scope → Specific Risk → Duration Disallowances → Equity/FX & RWA"

## Opening Branch Moment

N009 · Picture Priya, an officer on South Bank's treasury desk. Illustrative, as always. She's reviewing her bond book before close.
> 1 S: treasury desk screen (illustrative) with three RWA buckets pouring into one jar


N010 · She holds a five hundred crore long bond and a three hundred crore short Central Government bond in the same maturity band.
> 1 N: "Long ₹500 cr · Short ₹300 cr (same band)"


N011 · Her junior asks two questions: first, do the matched three hundred crore cancel to zero market risk?
> 1 S: time-band shelf; two choices: "Yes — zero risk" · "No — basis risk remains" · H: 3 s


N012 · Second. Once the total market-risk charge is ready, do we multiply by twelve point five, or by a hundred over nine?
> 1 G: two choices pulse: "× 12.5" · "× 100/9 (11.11)"


N013 · Keep both answers in mind. By the end of class, you'll prove both on your calculator.
> 1 S: notebook page clears to Chapter 1 header

## Chapter 1 · Scope, trading book, and which approach India uses

N014 · Let's start with what market-risk capital covers, and which Pillar one approach Indian banks use.
> 1 S: chapter title "1 · Scope & Approach in India"


N015 · Market risk is the risk of loss in on-balance and off-balance sheet positions from market price movements.
> 1 N: "Market risk = loss from market price moves (on & off B/S)" [F1]


N016 · Boundary rule: interest-rate instruments and equities attract market-risk capital only in the trading book.
> 1 N: "Trading book (HFT): Interest rate & Equity" [F2, F3]


N017 · Under RBI's twenty twenty-five Directions, the trading book means all instruments classified as Held for Trading under the Investment Portfolio Directions.
> 1 B: underline "Held for Trading" [F2]


N018 · HTM, AFS, and non-HFT fair-value items stay in the banking book for credit risk.
> 1 N: "Banking book: HTM · AFS · non-HFT FVTPL → credit risk" [F2]


N019 · Watch the boundary exception: foreign exchange and bullion open positions attract market-risk capital across the entire bank.
> 1 C: boundary card "FX & Bullion (Gold): BOTH banking & trading books" [F3]


N020 · Does currency exposure on a banking-book loan escape market-risk capital? Many officers assume it does.
> 1 S: misconception banner "FX only in trading book?"


N021 · It does not. Exchange-rate risk hits the whole balance sheet, so RBI charges FX and bullion across both books.
> 1 B: strike misconception; glow "Entire bank ✓" [F3]


N022 · Banks must hold market-risk capital continuously at each day's close, at both standalone and consolidated levels.
> 1 N: "Continuous (daily close) · Solo & Consolidated" [F4]


N023 · Matured unpaid securities and non-performing investments are excluded from market risk and attract credit-risk capital only.
> 1 N: "Matured unpaid / NPA securities → Credit risk ONLY" [F4]


N024 · Which Pillar one approach does India use? Basel's nineteen ninety-six amendment offered two: Standardised Method and Internal Models Approach.
> 1 S: Basel 1996 split card "Standardised Method vs IMA (VaR)" [F5]


N025 · Do large Indian commercial banks use the internal models approach, I-M-A, for Pillar one market-risk capital? Many assume they do.
> 1 S: trap card "Do Indian commercial banks use IMA for Pillar 1?" · H: 3 s


N026 · They do not. Commercial banks in India use only the Standardised Duration Method for Pillar one interest-rate risk.
> 1 B: box "India Pillar 1 Market Risk: Standardised Duration Method ONLY (No IMA)" [F6]

N026a · Which approach RBI prescribes for market-risk capital has come up repeatedly in past exams, including December twenty twenty-three.
> 1 C: badge "Asked: Dec 2023 (which approach)"

N026b · The exam often calls this the Standardised Duration Approach rather than Method, and plants Standardised Maturity Method or Internal Models Approach as distractors.
> 1 C: trap card "Duration ✓ · Maturity ✗ · Internal Models ✗"

N026c · Watch the date trap too: on the thirty-first of December, twenty twenty-six India still uses the Standardised Duration Approach, not the Simplified Standardised Approach taking effect from the first of April, twenty twenty-seven.
> 1 C: trap card "31 Dec 2026: duration method · SSA from 1 Apr 2027"


N027 · Keep all three Pillar one approaches on one card as at the thirty-first of December, twenty twenty-six.
> 1 S: "India Pillar 1 Approaches (31 Dec 2026)" card [F7]


N028 · Credit uses Standardised Approach, market uses Standardised Duration Method, and operational uses Basic Indicator Approach.
> 1 N: "Credit: SA · Market: Duration Method · Operational: BIA" [F7]


N029 · Since the first of April, twenty twenty-four, RBI has also applied intermediate transition scalars toward the revised Basel framework.
> 1 N: "Intermediate transition scalars active since 1 Apr 2024" [F8]


N030 · Three quick ones on scope. One. Which investment category defines the trading book?
> 1 S: pause card "Chapter 1 Check" · H: 3 s


N031 · Held for Trading, because HTM and AFS sit in the banking book.
> 1 N: "Held for Trading (HFT) ✓" [F2]


N032 · Two: does FX risk apply only to the trading book, or to both books?
> 1 N: "Q2: FX risk scope?" · H: 3 s


N033 · Both books. Currency moves hit the entire bank.
> 1 N: "Entire bank (banking + trading) ✓" [F3]


N034 · Three: can Indian commercial banks use IMA for Pillar one market-risk capital?
> 1 N: "Q3: IMA allowed in India?" · H: 3 s


N035 · No. Only the Standardised Duration Method is permitted.
> 1 N: "No — Standardised Duration Method only ✓" [F6]


N036 · So: the trading book for debt and equity, the whole bank for F-X, and the duration method only.
> 1 M: Mind Map B node added — "Scope & Duration Method" [F3, F6]

## Chapter 2 · Specific risk versus general market risk

N037 · Now we split interest-rate risk into two parts, specific risk and general market risk.
> 1 S: chapter title "2 · Specific Risk vs General Market Risk"


N038 · But first. Which capital charge applies to a matured, unpaid corporate bond?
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


N046 · Can two bonds from the same company offset each other for specific risk? It feels like they should.
> 1 S: misconception banner "Offset two bonds of same issuer?" · H: 3 s


N047 · They cannot. Different coupons, maturities, or call features cause short-run price divergence even for one issuer.
> 1 B: strike misconception; glow "Same issue, coupon & maturity only ✓" [F10]


N048 · Headline specific-risk rates: Central Government, State Government, and Central Government-backed securities carry zero per cent specific risk.
> 1 N: "Central Govt / State Govt / Central Govt-guaranteed = 0%" [F11]


N049 · Investment-grade corporate bonds, B-B-B and above, carry charges that step up with residual maturity: up to six months, six to twenty-four months, and over twenty-four months.
> 1 N: "IG Corporate: ≤6m · >6–24m · >24m (graduated)" [F12]


N050 · Under Basel and India's coming twenty twenty-seven rules, those bands are point two five per cent, one point zero zero per cent, and one point six zero per cent; BB and unrated eight per cent, below BB twelve per cent.
> 1 N: "Basel / 2027 SSA: 0.25% · 1.00% · 1.60% | BB 8% · <BB 12% · Unrated 8%" [F12]


N051 · Under India's nine per cent-scaled legacy table, those three investment-grade bands were scaled up by nine over eight, to point two eight per cent, one point one four per cent, and one point eight zero per cent.
> 1 N: "Pre-2027 9%-scaled: 0.28% · 1.14% · 1.80%" [F12]


N052 · Derivative exception: interest-rate swaps, FRAs, forward FX, and interest-rate index futures carry no specific-risk charge.
> 1 N: "IRS · FRA · Forward FX · IR index futures → NO specific risk" [F13]


N053 · Corporate bond futures or forwards, however, carry specific risk based on the underlying issuer.
> 1 N: "Corporate bond futures/forwards → Specific risk applies" [F13]


N054 · Two questions on specific risk. One. What is the specific-risk charge on Central and State Government securities?
> 1 S: pause card "Chapter 2 Check" · H: 3 s


N055 · Zero percent, because domestic sovereign securities carry no issuer-specific charge.
> 1 N: "0% ✓" [F11]


N056 · Two: can a bank offset a five-year and ten-year bond of the same company for specific risk?
> 1 N: "Q2: Offset 5y & 10y of same issuer?" · H: 3 s


N057 · No. Specific-risk offsetting applies strictly to the identical issue.
> 1 N: "No — identical issue only ✓" [F10]


N058 · So specific risk is issuer risk, netted only within the identical issue. General risk is yield-curve risk.
> 1 M: Mind Map B node added — "Specific vs General Risk" [F9, F10]

## Chapter 3 · General market risk: the duration method and disallowances

N059 · Now the core of today: general market risk under the standardised duration method.
> 1 S: chapter title "3 · Duration Method & Disallowances"


N060 · But first. Do interest-rate swaps carry specific risk, general market risk, or both?
> 1 S: recall card "IRS: Specific, General, or Both?" · H: 3 s


N061 · General market risk only. Swaps carry no specific-risk charge.
> 1 N: "General market risk only ✓" [F13]


N062 · Quick JAIIB refresher: bond prices move opposite to yields, and modified duration measures sensitivity to a one per cent yield shift.
> 1 N: "Price ↔ Yield · Modified Duration = % price move per 1% Δy"


N063 · General market risk sums four parts: net open position, vertical disallowance, horizontal disallowance, and any net options charge.
> 1 N: "GMR = Net Position + Vertical + Horizontal + Options" [F14]


N064 · RBI mandated the Duration Method over Basel's Maturity Method because duration measures true rate sensitivity more accurately.
> 1 N: "Duration Method = more accurate than Maturity Method" [F6]


N065 · Step one: compute each bond's weighted position as Market Value times Modified Duration times assumed yield change.
> 1 B: box "Weighted Position = MV × Modified Duration × Δy" [F15]

N065a · Notice the textbook price-sensitivity formula behind this step: percentage price sensitivity equals minus Modified Duration times assumed change in yield.
> 1 S: formula board "% price change = − MD × Δy"

N065b · The minus sign is there because bond prices move opposite to yields. When yields rise, bond price falls.
> 1 N: "Yield ↑ → price ↓"

N065c · Take a quick example: a bond with Modified Duration three point zero and an assumed yield rise of point seven zero per cent has price sensitivity of minus two point one zero per cent; on a one hundred crore bond, that is a two point one zero crore weighted position.
> 1 S: "3.0 × 0.70 = 2.10 % → ₹2.10 cr on ₹100 cr"

N065d · Examiners check whether you spot that minus sign in the formula, and often plant positive-sign or face-value distractors.
> 1 C: trap card "Plus sign ✗ · face value ✗"


N066 · Step two: slot positions into three zones and fifteen time bands, with assumed yield shifts from point six zero per cent to one point zero zero per cent.
> 1 S: 3 Zones / 15 Time Bands shelf appears [F16]


N067 · Zone one has four bands up to one year, at one per cent; Zone two has three bands from one point zero to three point six years.
> 1 N: "Zone 1: 4 bands (≤1y, 1.00%) · Zone 2: 3 bands (1.0–3.6y, 0.90/0.80/0.75%)" [F16]


N068 · Zone three has eight bands beyond three point six years, stepping down from point seven five per cent to point six zero per cent.
> 1 N: "Zone 3: 8 bands (>3.6y, 0.75/0.70/0.65/0.60%)" [F16]


N069 · Remember Priya's first question? Do a long and short bond in the same band cancel to zero?
> 1 S: return to Priya's opening shelf · H: 3 s


N070 · No. Basis risk remains inside each band, so RBI charges a five per cent vertical disallowance on the smaller matched amount.
> 1 B: box "Vertical Disallowance = 5% of matched (Duration Method)" [F17]

N070a · The definition of vertical disallowance as a small proportion of matched positions in each time band has come up in past exams, including December twenty twenty-four.
> 1 C: badge "Asked: Dec 2024"

N070b · Expect examiners to ask for that exact phrasing under the four components of general market risk, while trying to bait you with the ten per cent Maturity Method rate or horizontal disallowance.
> 1 N: "Vertical = small share of matched positions in a band"


N071 · Watch the neighbour trap: Basel's Maturity Method charges ten per cent vertical disallowance, whereas India's Duration Method charges five per cent.
> 1 C: trap card "Duration Method = 5% | Maturity Method = 10%" [F17]


N072 · Lock in the sequence: vertical offsetting inside each band ALWAYS comes before horizontal offsetting across bands and zones.
> 1 N: "Order: Vertical FIRST → carry net unmatched → Horizontal" [F18]


N073 · Sum one in full for Priya's Zone two band, where assumed yield change is point eight zero per cent.
> 1 S: calculator card "Sum 1 · Vertical Disallowance (illustrative)" [F16, F17]


N074 · Long bond: five hundred crore, modified duration two point five. Press five hundred times two point five times point eight per cent equals ten point zero zero crore weighted long.
> 1 N: "Long: 500 × 2.5 × 0.8% = ₹10.00 cr"


N075 · Short Central Government bond: three hundred crore, modified duration two point five. Press three hundred times two point five times point eight per cent equals six point zero zero crore weighted short.
> 1 N: "Short: 300 × 2.5 × 0.8% = ₹6.00 cr"


N076 · Remember, short cash bond positions in India are permitted only in Central Government securities and permitted derivatives.
> 1 N: "Short allowed only in Central Govt securities & derivatives" [F15]


N077 · The matched amount is six crore. Press six, times five per cent: point three crore of vertical disallowance. And plus four crore carries forward.
> 1 B: box "Vertical Disallowance = ₹0.30 cr ✓ · Net unmatched = +₹4.00 cr" [F17, F18]


N078 · Commonest wrong answer: using ten per cent, point six zero crore, or netting to four crore with zero disallowance.
> 1 C: error-analysis card "Trap: 10% (₹0.60 cr) or 0% — use 5% (₹0.30 cr)" [F17]


N079 · Next, horizontal disallowances. Because yield curves twist rather than shifting in parallel.
> 1 S: horizontal disallowance table appears [F19]


N080 · Write this down: within Zone one is forty per cent, within Zone two is thirty per cent, within Zone three is thirty per cent.
> 1 N: "Within zone: Z1 = 40% · Z2 = 30% · Z3 = 30%" [F19]


N081 · Adjacent zones, one with two, or two with three, carry forty per cent. The far zones, one with three, carry a hundred per cent, because short bills barely hedge long bonds.
> 1 B: box "Adjacent (1–2, 2–3) = 40% · Far (1–3) = 100%" [F19]

N081a · Horizontal disallowance calculations under the duration ladder have come up in past exams as full case studies, including June twenty twenty-three.
> 1 C: badge "Asked: Jun 2023 (full case)"

N081b · In multi-step cases, examiners hand you band-level figures so you must clear vertical and within-zone disallowances first before offsetting across zones, and may omit options in typed-answer numericals.
> 1 N: "Order: vertical → within zone → across zones"


N082 · Each significant currency uses a separate duration ladder, with no offsetting across different currencies.
> 1 N: "Separate ladder per currency — NO cross-currency offset" [F20]


N083 · Sum two, and you do more of it this time. Net zone positions are Zone one plus twenty crore, Zone two minus twelve crore, Zone three minus ten crore.
> 1 S: calculator card "Sum 2 · Z1 +₹20 cr · Z2 −₹12 cr · Z3 −₹10 cr" [F19]


N084 · Step one. Offset the adjacent Zones one and two. Twelve crore is matched. Press twelve, times forty per cent. Say it aloud.
> 1 N: "Adjacent Z1–Z2: 12 × 40% = ?" · H: 8 s


N085 · Four point eight zero crore. Zone two clears to zero, leaving plus eight crore in Zone one.
> 1 N: "Z1–Z2 = ₹4.80 cr ✓ · Z1 residual = +₹8.00 cr" [F19]


N086 · Step two. Offset the plus eight crore in Zone one against the minus ten crore in Zone three, at a hundred per cent. That's eight crore.
> 1 N: "Far Z1–Z3: 8 × 100% = ₹8.00 cr ✓" [F19]


N087 · Total horizontal disallowance is twelve point eight crore. Add the net open position, two crore, and general market risk is fourteen point eight crore, before any vertical charge.
> 1 B: box "Horizontal = ₹12.80 cr · Net Open = ₹2.00 cr · Total GMR (ex-vert) = ₹14.80 cr" [F14, F19]


N088 · Trap: using forty per cent instead of one hundred per cent on Zones one and three understates the charge by four point eight zero crore.
> 1 C: error-analysis card "Trap: Z1–Z3 is 100%, NOT 40%" [F19]

N088a · Now work a full treasury branch case from band level to final charge, deriving every intermediate figure yourself.
> 1 C: title card "Case: South Bank's duration ladder"

N088b · South Bank's treasury desk holds rupee bonds across three zones: in Zone one Band one, where assumed yield change is one point zero zero per cent, it has a one thousand crore long bond and a four hundred crore short Central Government bond, both with Modified Duration point five zero; in Zone one Band two, its net weighted position is minus one point zero zero crore; Zone two's net position is minus five point zero zero crore; Zone three's net position is plus four point zero zero crore.
> 1 N: "Zone 1 Band 1: long 1,000 · short 400 · MD 0.50 · Δy 1 %"

N088c · Step one: compute Band one's weighted long, weighted short, vertical disallowance at five per cent, and net position carried forward.
> 1 C: card "Step 1: Band 1" · H: 8 s

N088d · Press one thousand times point five zero times one per cent equals plus five point zero zero crore long, and four hundred times point five zero times one per cent equals minus two point zero zero crore short; the matched two point zero zero crore times five per cent equals point one zero crore vertical disallowance, and five point zero zero minus two point zero zero leaves plus three point zero zero crore in Band one.
> 1 S: "+5.00 · −2.00 · vertical 0.10 · net +3.00"

N088e · Step two: now clear within-Zone one horizontal disallowance between Band one's plus three point zero zero crore and Band two's minus one point zero zero crore at forty per cent, and find Zone one's net position.
> 1 C: card "Step 2: within Zone 1" · H: 6 s

N088f · Matched within Zone one is one point zero zero crore; press one times forty per cent equals point four zero crore within-zone disallowance, and three point zero zero minus one point zero zero leaves plus two point zero zero crore for Zone one.
> 1 S: "1.00 × 40 % = 0.40 · Zone 1 +2.00"

N088g · Step three: offset adjacent Zones one and two, then offset whatever remains in Zone two against Zone three, both at forty per cent, and find the remaining net open position.
> 1 C: card "Step 3: across zones" · H: 8 s

N088h · Zones one and two match two point zero zero crore. Press two times forty per cent equals point eight zero crore, clearing Zone one and leaving minus three point zero zero crore in Zone two; Zones two and three match three point zero zero crore. Press three times forty per cent equals one point two zero crore, clearing Zone two and leaving plus one point zero zero crore in Zone three.
> 1 S: "2 × 40 % = 0.80 · 3 × 40 % = 1.20 · net +1.00"

N088i · Step four: add the net open position, vertical disallowance, and all three horizontal disallowances to get the total general market risk capital charge.
> 1 C: card "Step 4: total charge" · H: 6 s

N088j · Horizontal disallowance totals point four zero plus point eight zero plus one point two zero equals two point four zero crore; add one point zero zero crore net open position plus point one zero crore vertical disallowance plus two point four zero crore horizontal disallowance equals three point five zero crore total charge.
> 1 S: "1.00 + 0.10 + 2.40 = 3.50"

N088k · Classic exam trap on this case: jumping straight to cross-zone offsets without charging within-zone disallowance, or forgetting to add the final one point zero zero crore net open position.
> 1 C: trap card "Skip within-zone ✗ · forget net position ✗"


N089 · Two questions on the ladder. One. What is India's vertical disallowance rate under the duration method?
> 1 S: pause card "Chapter 3 Check" · H: 3 s


N090 · Five percent of matched positions, versus ten per cent under the Maturity Method.
> 1 N: "5% (Duration) vs 10% (Maturity) ✓" [F17]


N091 · Two: what are the horizontal disallowances for adjacent zones and for far zones one and three?
> 1 N: "Q2: Adjacent vs Far zones?" · H: 3 s


N092 · Forty percent for adjacent zones, and one hundred per cent between Zones one and three.
> 1 N: "Adjacent 40% · Far (1–3) 100% ✓" [F19]


N093 · So vertical five per cent comes first. Then horizontal: forty, thirty and thirty within zones, forty per cent for adjacent zones, and a hundred per cent for the far ones.
> 1 M: Mind Map B node added — "Duration Ladder & Disallowances" [F17, F19]

## Chapter 4 · Equity, forex, converting to RWA, and what comes next

N094 · Now equity and forex charges, turning a charge into R-W-A, and what changes in twenty twenty-seven.
> 1 S: chapter title "4 · Equity, FX, RWA & Coming 2027"


N095 · But first. Which comes first, vertical offsetting or horizontal?
> 1 S: recall card "Vertical or Horizontal first?" · H: 3 s


N096 · Vertical offsetting inside each band always comes first.
> 1 N: "Vertical FIRST ✓" [F18]


N097 · Put equity and forex side by side as at the thirty-first of December, twenty twenty-six.
> 1 S: two-column card "Equity vs Forex/Gold (31 Dec 2026)" [F21, F22]


N098 · Trading-book equities attract eleven point two five per cent floor for specific risk plus nine per cent for general market risk on gross positions, twenty point two five per cent in all.
> 1 N: "Equity (gross): 11.25% specific + 9% general = 20.25% base" [F21]


N099 · Forex and bullion across both books attract nine per cent on the Net Open Position limit or actual, whichever is higher.
> 1 N: "FX & Gold (both books): 9% on max(NOP limit, actual NOP)" [F22]


N100 · Active twenty twenty-six FEMA rule: since the tenth of April, twenty twenty-six, RBI caps onshore deliverable NOP-INR at USD one hundred million.
> 1 N: "Active FEMA cap (27 Mar 2026): Onshore NOP-INR ≤ USD 100M" [F23]


N101 · Now answer Priya's second opening question: how do we convert total Market Risk Capital Charge into Market Risk RWA?
> 1 S: return to Priya's × 12.5 vs × 100/9 card · H: 3 s


N102 · Multiply by twelve point five. Never a hundred over nine. That old eleven point one one factor comes from an outdated circular, and it's a classic trap.
> 1 B: box "Market Risk RWA = Market Risk Capital Charge × 12.5 (NOT 100/9)" [F24]

N102a · Examiners routinely plant both the twelve point five multiplier answer and the outdated one hundred over nine answer side by side, or ask for Market Risk RWA as a no-options numerical where you must remember twelve point five without a hint.
> 1 C: trap card "12.5 ✓ · 100/9 ✗"


N103 · Two capital traps retired: Tier three is gone under Basel III, and commercial-bank IFR was removed on the eighteenth of May, twenty twenty-six.
> 1 C: trap card "Tier 3 GONE · Commercial-bank IFR REMOVED (18 May 2026)" [F25]


N104 · Your turn. Sum three, fifteen seconds: IRR charge ten point five zero crore, gross equity forty crore, FX limit sixty crore, actual fifty crore. Find RWA.
> 1 S: "Your Turn · Sum 3" card (IRR ₹10.50 cr · Equity ₹40 cr · FX Limit ₹60 cr vs Actual ₹50 cr) · H: 15 s


N105 · Check your keys: equity is forty times twenty point two five per cent equals eight point one zero crore; forex takes the higher sixty crore times nine per cent equals five point four zero crore.
> 1 N: "Eq: 40 × 20.25% = ₹8.10 cr · FX: 60 × 9% = ₹5.40 cr" [F21, F22]


N106 · Add ten point five zero plus eight point one zero plus five point four zero equals twenty-four point zero zero crore charge; press twenty-four times twelve point five equals three hundred point zero zero crore Market Risk RWA.
> 1 B: box "Total Charge = ₹24.00 cr × 12.5 = ₹300.00 cr RWA ✓" [F24]


N107 · Multiplying twenty-four by a hundred over nine gives two hundred and sixty-six point six seven crore. That's the outdated trap we just broke.
> 1 C: error-analysis card "Trap: 24 × 100 ÷ 9 = ₹266.67 cr (WRONG)" [F24]


N108 · Finally, our "issued, coming the first of April, twenty twenty-seven" card. Issued before cut-off, not yet in force on the thirty-first of December, twenty twenty-six.
> 1 S: amber "Issued, Coming 1 Apr 2027" roadmap card [F26, F27, F28]


N109 · From the first of April, twenty twenty-seven, Market Risk Directions adopt Basel's Simplified Standardised Approach with scaling factors one point three zero, three point five zero, and one point two zero.
> 1 N: "MR Dir 2026 (1 Apr 2027): SSA scalars 1.30 IRR · 3.50 EQ · 1.20 FX" [F26]


N110 · On the same date, the Tenth Amendment adopts actual-NOP shorthand alongside new credit, CVA, and operational-risk frameworks.
> 1 N: "1 Apr 2027: Actual NOP shorthand · CR-SA · BA-CVA · OR SA (BIC × ILM)" [F27, F28]

## Close

N111 · Mixed check: vertical rate in India, charge-to-RWA multiplier, and whether Simplified Standardised Approach is live on the thirty-first of December, twenty twenty-six?
> 1 S: mixed-check card "3 Rapid Questions" · H: 5 s


N112 · Five percent, multiply by twelve point five, and no. Simplified Standardised Approach is issued and coming on the first of April, twenty twenty-seven.
> 1 N: "5% · × 12.5 · Issued, coming 1 Apr 2027 ✓" [F17, F24, F26]

N112a · Past-exam round, seven questions across today's exam patterns. One: as at the thirty-first of December, twenty twenty-six, which Pillar one approach does RBI prescribe for market-risk capital adequacy in Indian commercial banks. Standardised Maturity Method, Standardised Duration Approach, Internal Models Approach, or Simplified Standardised Approach?
> 1 C: title card "Past-exam round · 7 questions" · 2 C: "Q1: approach on 31 Dec 2026?" · H: 5 s

N112b · Standardised Duration Approach, also called Standardised Duration Method, because IMA is not permitted for Pillar one in India and Simplified Standardised Approach starts on the first of April, twenty twenty-seven.
> 1 S: answer "✓ Standardised Duration"

N112c · Two, an EXCEPT question: all of the following attract market-risk capital in an Indian bank EXCEPT which one. Held for Trading corporate bonds, banking-book foreign exchange open positions, trading-book equities, or Held to Maturity government bonds?
> 1 C: card "Q2: EXCEPT" · H: 6 s

N112d · Held to Maturity government bonds, because interest-rate instruments attract market-risk capital only in the trading book, whereas foreign exchange attracts it across the entire bank.
> 1 S: answer "✓ HTM government bonds"

N112e · Three, check statements one, two, and three on specific risk: statement one, Central and State Government securities carry zero specific risk; statement two, two bonds of the same company with different maturities can offset each other; statement three, interest-rate swaps carry no specific-risk charge. Which statements are correct?
> 1 C: card "Q3: specific-risk statements" · H: 7 s

N112f · Statements one and three only, because specific-risk offsetting is permitted strictly within the identical issue, not across different maturities of the same issuer.
> 1 S: answer "✓ 1 and 3"

N112g · Four: under the four components of general market risk capital charge, what does vertical disallowance represent, and what percentage applies in India?
> 1 C: card "Q4: vertical disallowance?" · H: 5 s

N112h · A small proportion, five per cent, of matched long and short positions within each time band, charged to cover basis risk before any horizontal offsetting.
> 1 S: answer "✓ 5 % of matched, per band"

N112i · Five: under the Standardised Duration Method, a trading-book bond has Modified Duration of four point zero and an assumed yield increase of point seven five per cent. Using the price-sensitivity formula, what is the percentage price change, and why does the formula carry a minus sign?
> 1 C: card "Q5: MD 4.0 · Δy 0.75 %" · H: 6 s

N112j · Minus three point zero zero per cent. Press four times point seven five per cent equals three point zero zero per cent with a minus sign, because bond prices fall when market yields rise.
> 1 S: answer "✓ −3.00 %"

N112k · Six, a no-options numerical: after vertical offsetting, a bank has net zone positions of plus fifteen crore in Zone one, zero in Zone two, and minus nine crore in Zone three. Type the total general market risk capital charge in crore, ignoring vertical disallowance.
> 1 C: card "Q6: zones +15 · 0 · −9" · H: 8 s

N112l · Fifteen crore: Zones one and three match nine crore at one hundred per cent horizontal disallowance, giving nine crore, plus the remaining six crore net open position equals fifteen crore.
> 1 S: answer "✓ 9 + 6 = 15"

N112m · Seven, a short treasury case without options: a bank's interest-rate market-risk charge is twelve crore, gross trading-book equities are twenty crore, actual FX net open position is forty-five crore, and the approved FX limit is thirty-five crore. Compute the total Market Risk RWA in crore.
> 1 C: card "Q7: IRR 12 · equity 20 · FX 45 vs limit 35" · H: 10 s

N112n · Two hundred and fifty-one point two five crore: equity charge is twenty times twenty point two five per cent equals four point zero five crore, FX takes the higher actual forty-five times nine per cent equals four point zero five crore, total charge is twelve plus four point zero five plus four point zero five equals twenty point one zero crore, and twenty point one zero times twelve point five equals two hundred and fifty-one point two five crore.
> 1 S: answer "✓ 20.10 × 12.5 = 251.25"


N113 · Now the mind map. Say the three nodes we added to the capital-sums branch before I reveal them.
> 1 M: blank Mind Map B branch 4 · H: 5 s


N114 · Scope and Duration Method, Specific versus General Risk, and Duration Ladder, Equity, Forex, and the twelve point five multiplier.
> 1 M: full branch 4 filled; "You can now" checklist (B3.9, D2.2 market part)


N115 · Homework for tonight. The total market-risk capital charge is thirty-six crore. Work out the market-risk R-W-A.
> 1 C: homework card "MR Charge ₹36.00 cr × 12.5 = ? (checked next class)"


N116 · Next class, we pour the third bucket, operational risk, into the same R-W-A jar, and check the full C-R-A-R.
> 1 S: preview card "Next class: Operational Risk & Full CRAR"


N117 · That's market-risk capital and the duration ladder complete. Stretch your shoulders, and we'll take on operational risk next class.
> 1 S: end card; calm fade out