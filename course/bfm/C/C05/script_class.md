# C05 · "Bonds: the family, price and yield" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c2** (2026-12-06): review c1 fixes applied (warm-up answers C04b homework; Meera's desk continues from C04b; tenors 3–50 y; numbers spoken in words; FBIL-not-FIMMDA trap; new greeting / goodbye; hand-over to C06; IFR / SPPI left to C07). Re-review c2 ADOPT WITH FIXES (0 H · 1 M · 8 L), all fixed: **c3 LOCKED** (2026-12-06).
- **pq7 (2026-12-14) LOCKED: past-question pass, batch 7** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq7.md` 0 H / 6 M / 14 L fixed).
* Plan: course/bfm/C/plans_C.md §C05 (v3 depth pass: all 5 v3 additions folded into Chapter 1; 4 numericals + 1 your-turn sum). Course order v4: C04b → C05 → C06.
* Syllabus: C2.3 (Securities market products — bond varieties, STRIPS, SLR vs non-SLR, primary auctions recall, demat-only holding, investment categories) and C5.3 groundwork (bond pricing, current yield, YTM approximation, clean vs dirty price, accrued interest, credit spread, yield curve shapes, bond risks).
* Facts: `research/bfm/facts/C2.3-C5.3_C05.md`, rows cited as [F1]–[F37]. Sums: `numericals.md` (every sum solved two ways on the basic calculator). Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "Banking Regulation Act 1949 s. 24 · Government Securities Act 2006 · RBI Commercial Banks – CRR and SLR Directions 2025 (updated 27 Nov 2026) · RBI Commercial Banks – Investment Portfolio Directions 2025 (updated 1 Oct 2026) & Second Amendment Directions 2026 (18 May 2026, IFR discontinued) · RBI STRIPS Guidelines (3 May 2018) & STRIPS in SGS (12 Jun 2025) · RBI auction PR 23 Nov 2026 (prid=64029) & Primer · RBI issuance calendar Oct 2026–Mar 2027 (25 Sep 2026) · FBIL valuation of G-secs / SDLs (RBI/2017-18/146, from 31 Mar 2018) · MPC resolution 4 Dec 2026 · SEBI NCS Regulations 2021 (amended Jan 2026) · FIMMDA Market Practices · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Back again, everyone, and right on time. Today a loan you can sell turns into a price, and your calculator does the work."; goodbye "From coupon to curve, the bond book is open. Get some fresh air, and we'll measure its risk in the next class."
* Story: Meera, South Bank's illustrative G-sec dealer in Chennai (continuing from C04b), watches her Government securities portfolio fall in market value on the afternoon RBI raises the repo rate, though every bond still pays the same coupon. All bank names, securities, dates, prices and amounts are illustrative.
* Holds: recall and check questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "G-Sec" as "GEE-sek"; "SGS", "T-Bill", "CMB", "FRB", "ZCB", "STRIPS" as a word; "S-L-R", "H-T-M", "A-F-S", "F-V-T-P-L", "H-F-T"; "Y-T-M", "F-BIL", "FIMMDA" as "FIM-da"; "seven point two per cent" for 7.20 %, "one-oh-one forty" for ₹101.40, "one-oh-two eighty" for ₹102.80.
* Not in this video: Macaulay duration, modified duration, convexity, and BPV/PV01 (next class); detailed T-Bill discount yield and LAF/money-market instruments (earlier in this module); full MTM journal entries, AFS-Reserve, and VaR (later in this module and risk management).
* Length (c3): 110 spoken lines, 1,922 spoken words ÷ 140 wpm = 13.7 min + 79 s holds ≈ 15.05 min; 0 lines > 25 words (longest N004, 25).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: the price–yield see-saw (amber price on the left, purple yield on the right — always moving opposite) and the yield curve hill.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 13 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · This afternoon RBI raises the policy repo rate. Meera, South Bank's bond dealer in Chennai, watches her government bonds on screen drop in market value even though every bond still pays the exact same coupon.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Bonds: The Family, Price and Yield"

N002 · Does a fixed coupon keep a bond's value flat, or do higher interest rates push bond prices straight down?
> 1 S: warm-up desk icon + 8-function calculator icon · 2 S: homework card "4-node map · launch years of NDS, RTGS, NDS-OM, NEFT" · H: 4 s

N003 · Keep that guess. First, last class's homework: the launch years of NDS, RTGS, NDS-OM and NEFT. Say all four before I do.
> 1 S: blank map + four blank year boxes · H: 5 s

N003a · NDS in February two thousand two, RTGS in March two thousand four, NDS-OM in August two thousand five, and NEFT in November two thousand five.
> 1 N: "NDS in February two thousand"

N004 · And reaching back two classes to reserves: what percentage of NDTL must commercial banks hold as SLR today?
> 1 N: "NDS 15 Feb 2002 · RTGS 26 Mar 2004 · NDS-OM 1 Aug 2005 · NEFT Nov 2005 ✓ (C04b facts F3, F9, F18, F19)" · H: 4 s

N005 · Eighteen percent of NDTL, in cash, gold, excess CRR, Standing Deposit Facility or SDF balances parked overnight with RBI, or unencumbered approved securities.
> 1 S: recall card "Current SLR % of NDTL?" · H: 3 s

N007 · Bonds keep returning across exam cycles: bond cases in December twenty twenty-three, current-yield sums in July twenty twenty-four, and full blocks on G-secs and STRIPS in June and December twenty twenty-six.
> 1 C: exam-signal badge "Recalled: bond case (Dec 2023) · yield curve (Jul 2024) · bond & yield (Jun 2025) · Dec 2025 paper: 8 Qs on duration / VaR / bonds"

N008 · Tonight we cover the types of bonds, price them on a basic calculator, and work through current yield, YTM, dirty price, and the yield curve.
> 1 N: goal bar "Family → Price → Yield → Curve"

## Opening Branch Moment

## Chapter 1 · The Bond Family, Varieties, SLR, and Categories

N013 · Start with the basics. A bond is a tradable loan where the investor is a creditor, not an owner, earning periodic interest and principal at maturity.
> 1 N: "Bond = tradable debt (creditor, not owner)" [F1]

N014 · Sovereign Government Securities, or G-secs, carry virtually zero default risk and are called gilt-edged securities.
> 1 N: "G-Sec = sovereign, zero default risk (gilt-edged)" [F2]

N015 · The Central Government issues Treasury Bills of ninety-one, one hundred eighty-two, and three hundred sixty-four days, Cash Management Bills under ninety-one days, and dated securities from three up to fifty years.
> 1 N: "Centre: T-Bills (91 / 182 / 364 d) · CMBs (< 91 d) · Dated: 3, 5, 7, 10, 15, 30, 40, 50 y (calendar Oct 2026–Mar 2027) · 30-y Sovereign Green Bonds" [F2, F3, F4, F36]

N015a · Older guides still print five to forty years for dated G-secs; go by today's calendar of three to fifty years. RBI's Public Debt Office keeps the register.
> 1 C: trap card "Dated G-secs 5–40 y = old books ✗ · today 3–50 y ✓ · registry: RBI's PDO" [F3, F36]

N016 · State Governments issue only dated bonds: State Government Securities, formerly called State Development Loans. They also pay half-yearly coupons on a face value of one hundred rupees.
> 1 N: "States: only dated — State Government Securities (SGS / old SDL)" [F2]

N016a · December twenty twenty-five set these as three statements to judge together, so keep every distinction crisp.
> 1 C: card "Dec 2025: SDLs in 3 statements · judge each" [F2]

N016b · RBI sells them in auctions on e-Kuber, RBI's core banking platform. Small investors may bid non-competitively up to five percent of a Central issue and ten percent of a State issue, allotted at the weighted average price.
> 1 N: "e-Kuber auctions · non-competitive: up to 5% Central · 10% State · at average price" [F17]

N016c · Banks hold gilt-edged paper beyond their SLR minimum because it keeps the book safe and liquid, earns a steady coupon, and can be sold any day. June twenty twenty-six asked that directly.
> 1 N: "Why gilts beyond SLR? safe + liquid · steady coupon · sellable any day (Jun 2026)" [F2]

N017 · Note the holiday rule: a coupon falling on a holiday is paid on the next working day, while a maturity redemption is paid on the previous working day.
> 1 N: "Coupon on holiday → NEXT working day" [F3] · then 1 N: "Maturity on holiday → PREVIOUS working day" [F3]

N019 · Now walk through all seven bond varieties in two clean groups.
> 1 S: 7-item Bond Varieties Card · N: "Also: Inflation-Indexed Bonds · Sovereign Green Bonds (30 y)" [F13, F36]

N020 · First, fixed-rate bonds pay a constant coupon. Second, floating-rate bonds reset periodically to a Treasury Bill benchmark plus a fixed spread.
> 1 N: "1. Fixed-rate · 2. Floating-rate (FRB = benchmark + spread)" [F5]

N021 · Third, zero-coupon bonds pay no periodic interest; they are issued at a discount and redeemed at par, removing reinvestment risk completely.
> 1 N: "3. Zero-coupon (ZCB): discount → par, zero reinvestment risk" [F6] · then 1 C: rule note "No long-term corporate ZCBs unless liquid sinking fund" [F6]

N023 · Fourth, STRIPS, Separate Trading of Registered Interest and Principal of Securities, splits each half-yearly coupon and final principal into standalone zero-coupon G-secs.
> 1 N: "4. STRIPS: coupons + principal split into sovereign ZCBs" [F7]

N024 · STRIPS no longer cover only Central G-secs, since twelfth June twenty twenty-five.
> 1 C: trap card "Old: Central G-Secs only vs New (12 Jun 2025): Central + eligible SGS" [F8]

N025 · All transferable SLR Central G-secs qualify, plus fixed-coupon State Government Securities with up to fourteen years left and at least one thousand crore rupees outstanding.
> 1 N: "STRIPS: Centre (any tenor) + SGS (≤14y, ≥₹1,000 cr)" [F8]

N025a · The reverse step is reconstitution: reassembling the stripped pieces back into the original G-sec on e-Kuber. STRIPS and reconstitution appeared repeatedly in December twenty twenty-six.
> 1 N: "Reconstitution = STRIPS put back into the original G-sec (e-Kuber) · Dec 2026, many times" [F7]

N025c · How many pieces do you get? A five-year bond pays ten half-yearly coupons. So ten coupon pieces, and one more for the principal. Eleven. And RBI does not auction them. They are only cut out of a bond that already exists.
> 1 B: one bond cut into ten small blocks and one big block, "10 coupon STRIPS + 1 principal STRIP = 11" · 2 C: "Not auctioned: made from an existing bond" [G-Sec Primer 1.2 viii]

N025b · A bank may strip eligible G-secs held in its available-for-sale or trading portfolios, the AFS and FVTPL of our first class, and stripping itself books no profit or loss.
> 1 N: "Strip from AFS or FVTPL (incl. HFT) · no P&L on stripping" [F8]

N026 · Now the last three varieties, which add special features. Fifth, callable bonds let the issuer redeem early when rates fall, while putable bonds let the investor exit early when rates rise.
> 1 N: "5. Callable (issuer right, caps upside) · Putable (investor floor)" [F9] · then 1 N: "Listed corp debt: 1-yr lock-in, 21-day notice" [F9, F10]

N028 · Sixth, step-up bonds raise coupons on preset triggers. Seventh, convertible debentures turn debt into equity shares, lowering the issuer's debt burden.
> 1 N: "6. Step-up/down · 7. Convertible (FCD/PCD/OCD → equity)" [F11, F12]

N029 · Now separate SLR from non-SLR. Approved SLR securities are unencumbered Central dated G-secs, T-Bills, CMBs, State Government Securities, and STRIPS.
> 1 N: "SLR securities: GoI dated, T-Bills, CMBs, SGS, STRIPS" [F7, F14]

N030 · Corporate bonds, debentures, and special securities such as oil or fertiliser bonds are non-SLR.
> 1 B: strike "Corporate / Special bonds = SLR" → "Non-SLR only" [F13, F15] · then 1 N: "G-Secs = SLR compliance + trading & liquidity income" [F16] · then 1 N: "e-Kuber: yield (new), price (re-issue), 5% NCB (10% SGS)" [F17]

N033 · Banks must hold every security in electronic form, whether G-sec or corporate debt, listed or privately placed. G-secs sit in RBI's SGL account, corporate debt in a demat account.
> 1 N: "Mandatory demat-only holding (SGL / CSGL / NSDL / CDSL)" [F18]

N034 · Break one major outdated trap: old books still teach three equal buckets of HTM, AFS, and HFT.
> 1 C: trap card "OLD: HTM / AFS / HFT vs NEW: HTM / AFS / FVTPL (HFT inside)" [F20]

N035 · Under RBI's consolidated twenty twenty-five Directions, the three investment categories are Held to Maturity, HTM; Available for Sale, AFS; and Fair Value Through Profit and Loss, FVTPL, with Held for Trading, HFT, sitting as a sub-category inside FVTPL.
> 1 N: "Current: HTM · AFS · FVTPL (HFT = sub-category) · 'IFR 2 %' ✗ discontinued 18 May 2026 (detail in C07)" [F20, F23]

N038 · Quick check on bonds and SLR. First: do corporate bonds ever count toward a bank's SLR?
> 1 S: pause check card (Q1) · H: 4 s

N039 · No, corporate bonds are non-SLR. Second: can a bank hold privately placed corporate debentures in physical certificate form?
> 1 S: pause check card (Q2) · H: 4 s

N040 · No, banks must hold all investments strictly in demat form. Third: can a fixed-coupon State Government Security with ten years left and two thousand crore rupees outstanding be stripped today?
> 1 S: pause check card (Q3) · H: 4 s

N041 · Yes, since twelfth June twenty twenty-five, fixed-coupon State Government Securities up to fourteen years and at least one thousand crore rupees qualify.
> 1 N: "1. No (non-SLR) · 2. No (demat-only)" [F15, F18]

N043 · G-secs count for SLR, corporate and special bonds do not. Everything sits in demat, and HFT lives inside FVTPL.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Varieties" [F18, F20, F21]

## Chapter 2 · Bond Price: Present Value of Cash Flows

N044 · Now let us solve Meera's opening puzzle. Quick bridge: what are today's three investment categories?
> 1 S: recall card "Today's three investment categories?" · H: 4 s

N045 · HTM, AFS, and FVTPL, with HFT inside FVTPL.
> 1 N: "HTM · AFS · FVTPL (HFT inside FVTPL) ✓" [F20, F21]

N046 · A bond's fair price equals the present value of all future cash flows, discounted at its Yield to Maturity, or YTM. That is the yearly return you get if you buy today and keep the bond to the end.
> 1 N: "Price = Sum of PV of coupons + PV of face value (at YTM)" [F24]

N047 · To discount on an ordinary basic calculator without a power key, simply divide repeatedly by one plus the periodic rate.
> 1 S: 8-function calculator diagram "÷ (1 + r) once per period" [F24]

N048 · When market yields rise, the denominator grows, every discounted cash flow shrinks, and the bond price falls. When yields fall, prices rise, but incoming coupons must be reinvested at lower rates.
> 1 G: "bond price falls" · S: see-saw tilts (purple Yield ↑, amber Price ↓) [F26]

N048a · Never assume a one-for-one shortcut: a one percent rate hike does not cut every bond price by one percent; the exact drop depends on maturity and duration, which we measure next class.
> 1 C: trap card "Rates +1% → every price −1%? ✗ · depends on maturity / duration (next class)" [F34]

N049 · That settles Meera's screen: her coupon stayed fixed, while RBI's rate hike raised the discount rate and pushed bond prices down.
> 1 N: "Meera's answer: fixed coupon discounted at higher yield = lower price ✓" [F26]

N050 · First worked sum: a three-year annual-coupon bond, face value one thousand rupees, coupon eight percent, YTM nine percent.
> 1 S: Sum 1 data card "FV ₹1,000 · C 8% (₹80) · n = 3 · YTM 9%" [F24]

N051 · Because YTM nine percent is above the eight percent coupon, you already know the price sits below one thousand.
> 1 N: "YTM (9%) > Coupon (8%) → Discount bond (< ₹1,000)" [F26]

N052 · Year one pays eighty rupees. Divide eighty by one point zero nine: seventy-three point three nine.
> 1 N: "Y1: 80 ÷ 1.09 = ₹73.3945" [F24] · keys "80 ÷ 1.09 = 73.3945"

N053 · Year two pays eighty again. Divide by one point zero nine twice: sixty-seven point three three.
> 1 N: "Y2: 80 ÷ 1.09 ÷ 1.09 = ₹67.3344" [F24] · keys "80 ÷ 1.09 ÷ 1.09 = 67.3344"

N054 · Year three pays one thousand eighty. Divide by one point zero nine three times: eight hundred thirty-three point nine six.
> 1 N: "Y3: 1080 ÷ 1.09 ÷ 1.09 ÷ 1.09 = ₹833.9582" [F24] · keys "1080 ÷ 1.09 ÷ 1.09 ÷ 1.09 = 833.9582"

N055 · Add all three keeping full decimals: nine hundred seventy-four rupees sixty-nine paise.
> 1 B: box "₹974.69" [F24] · N: "73.3945 + 67.3344 + 833.9582 = 974.69 · PVAF check ₹974.6871 ✓"

N057 · Now the classic exam trap: Indian dated G-secs pay coupons half-yearly, not annually.
> 1 C: trap card "Semi-annual rule: C ÷ 2 · YTM ÷ 2 · n × 2" [F3, F25]

N058 · Work a two-year G-sec: face value one hundred rupees, seven percent coupon paid half-yearly, YTM eight percent.
> 1 S: Sum 2 data card "FV ₹100 · C 7% → ₹3.50 · YTM 8% → 4% · 2y → 4 periods" [F25]

N059 · Halve the coupon to three rupees fifty paise, halve the yield to four percent, and double two years into four half-year periods.
> 1 N: "Half-yr C = ₹3.50 · r = 0.04 (1.04) · periods = 4" [F25]

N060 · Divide three point five zero by one point zero four once, twice, and three times.
> 1 N: "P1 ₹3.3654 · P2 ₹3.2359 · P3 ₹3.1115" [F25]

N060a · That gives three point three seven, three point two four, and three point one one.
> 1 N: "3.5 ÷ 1.04 = 3.3654 · ÷ 1.04 = 3.2359 · ÷ 1.04 = 3.1115"

N061 · Period four pays one hundred three rupees fifty paise. Divide by one point zero four four times: eighty-eight point four seven.
> 1 N: "P4: 103.5 ÷ 1.04 ÷ 1.04 ÷ 1.04 ÷ 1.04 = ₹88.4722" [F25]

N062 · Add all four: ninety-eight rupees nineteen paise. Forget to halve, and you get ninety-eight rupees twenty-two paise, the commonest wrong choice.
> 1 B: box "₹98.19" · C: error note "Wrong (annual): ₹98.22" [F25]

N063 · Your turn. A one-year bond, face value one hundred, pays an eight per cent coupon in two half-yearly parts, and the yield to maturity is ten per cent. Find its price.
> 1 S: Your Turn card "FV ₹100 · C 8% (₹4/half-yr) · YTM 10% (5%/half-yr) · 2 periods" · H: 15 s

N064 · Period one: four divided by one point zero five is three point eight one. Period two: one hundred four divided by one point zero five twice is ninety-four point three three.
> 1 N: "P1 ₹3.8095 + P2 ₹94.3311 = ₹98.1406" [F25] · keys "4 ÷ 1.05 = 3.8095 · 104 ÷ 1.05 ÷ 1.05 = 94.3311"

N065 · Add them: ninety-eight rupees fourteen paise. If you matched that, your calculator rhythm is solid.
> 1 B: box "₹98.14 ✓" [F25]

N066 · Quick check on price and yield. First: if market yield equals coupon rate, does the bond trade at discount, par, or premium?
> 1 S: pause check card (Q1) · H: 4 s

N067 · At par. Second: for a five-year semi-annual bond yielding nine percent, what periodic rate and period count do you use?
> 1 S: pause check card (Q2) · H: 4 s

N068 · Four point five percent across ten half-yearly periods.
> 1 N: "1. Par · 2. 4.5% for 10 periods" [F25, F26]

N069 · Price and yield sit on a see-saw. And semi-annual means halve the rate and double the periods. Most wrong answers come from forgetting one of the two.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Price" [F25, F26]

## Chapter 3 · Yields, Accrued Interest, Clean vs Dirty Price, and Spreads

N070 · Now yield measures and dirty price. Quick bridge: for a premium bond, is YTM higher or lower than its coupon?
> 1 S: recall card "Premium bond: YTM vs Coupon?" · H: 4 s

N071 · Lower, because paying above par creates a redemption loss at maturity that pulls total return below coupon.
> 1 N: "Premium → YTM < Current Yield < Coupon ✓" [F26, F28]

N072 · Now three yields that people mix up.
> 1 S: Three Yields Card (Coupon · Current · YTM) [F27, F28]

N073 · Coupon yield is annual coupon over face value. Current yield is annual coupon over market price, ignoring any capital gain or loss at maturity.
> 1 N: "Coupon = C / FV · Current Yield = C / Market Price" [F27]

N074 · Yield to Maturity, YTM, is the bond's internal rate of return if held to maturity, assuming coupons are reinvested at YTM.
> 1 N: "YTM = IRR (coupon + capital gain/loss + reinvestment)" [F28]

N075 · On a basic calculator, use the YTM approximation: annual coupon plus annualised capital gain, divided by the average of face value and market price.
> 1 N: "YTM approx = [C + (FV − P) ÷ n] ÷ [(FV + P) ÷ 2]" [F28]

N076 · Work a four-year bond: face value one thousand rupees, annual coupon eighty-four rupees, trading at nine hundred sixty rupees.
> 1 S: Sum 4 data card "FV ₹1,000 · C ₹84 (8.40%) · P ₹960 · n = 4" [F27, F28]

N077 · Current yield: eighty-four divided by nine hundred sixty, times one hundred, equals eight point seven five percent.
> 1 N: "Current Yield: 84 ÷ 960 × 100 = 8.75%" [F27]

N078 · For YTM, the yearly capital gain is forty divided by four, ten rupees. Add eighty-four to get ninety-four.
> 1 N: "Numerator: 84 + (1000 − 960) ÷ 4 = 94" [F28]

N079 · Average price is nine hundred eighty. Ninety-four divided by nine hundred eighty, times one hundred, gives nine point five nine percent.
> 1 B: box "YTM approx = 9.59%" · N: "Order: 8.40% < 8.75% < 9.59% ✓" [F28] · N: "approximation; exact YTM by trial ≈ 9.65 %"

N079a · Watch the semi-annual trap in YTM: for a half-yearly bond, use the half-year coupon over half-year periods to get the half-year yield, then double it.
> 1 C: card "Semi-annual YTM: half coupon · double periods · half-year yield × 2" [F28]

N079b · Try it: a three-year G-sec, face value one hundred rupees, eight percent paid half-yearly, priced at ninety-six. Pause if you need a calculator: what is its approximate annual YTM?
> 1 N: "3-yr G-sec · 8% half-yearly · price 96 · annual YTM?" [F28] · H: 14 s

N079c · Half-year coupon is four rupees. Gain to par is four rupees over six half-years, zero point six six six seven. Add them: four point six six six seven.
> 1 N: "4 + (4 ÷ 6 = 0.6667) = 4.6667" [F28]

N079d · Average price is ninety-eight. Divide to get four point seven six percent per half-year, then double it to nine point five two percent a year. Stopping at four point seven six is the trap.
> 1 N: "4.6667 ÷ 98 × 100 = 4.76% half-year × 2 = 9.52% ✓ · 4.76 = trap ✗" [F28]

N079e · Sometimes the options sit so close together that the approximation cannot choose. Then the paper usually gives you two prices. A three-year bond with a seven percent coupon is worth ninety-seven point four two at a yield of eight percent, and ninety-four point nine four at nine percent. It trades at ninety-six. Where is its yield?
> 1 S: line from 8 % (97.42) to 9 % (94.94), a mark at price 96 "yield = ?"

N079f · Between eight and nine. From eight to nine, the price falls by two point four eight. We need a fall of only one point four two. How far along the way is that?
> 1 C: "1.42 ÷ 2.48 = ?" · H: 8 s

N079g · Zero point five seven. So the yield is eight point five seven percent.
> 1 B: calculator "97.42 − 96 = 1.42 · 97.42 − 94.94 = 2.48 · 1.42 ÷ 2.48 = 0.57 · YTM 8.57 %"

N080 · Now step to secondary trading between coupon dates. The price quoted on screen is the clean price.
> 1 N: "Clean Price = quoted price (excludes accrued interest)" [F29]

N081 · Because the seller held the bond after the last coupon, the buyer adds accrued, or broken-period, interest.
> 1 N: "Dirty Price = Clean Price + Accrued Interest" [F29] · N: "accrued from the last coupon date to the day before settlement"

N082 · Clean price plus accrued interest equals dirty price, which sets the actual cash settled.
> 1 G: "dirty price" · N: "Consideration = FV × (Dirty Price ÷ 100)" [F29]

N083 · Watch the day-count trap: Indian dated G-secs use thirty over three hundred sixty, treating every month as thirty days.
> 1 C: Day-Count Card "G-Secs: 30/360 · T-Bills: Actual/365 · Listed Corp Bonds: Actual/Actual" [F30]

N084 · By contrast, T-Bills use Actual over three hundred sixty-five, and listed corporate bonds use Actual over Actual.
> 1 G: "Actual/Actual" [F30]

N085 · Work a trade: five crore rupees of a seven point two percent G-sec at a clean price of one hundred one rupees forty paise, seventy days after its last coupon.
> 1 S: Sum 5 data card "FV ₹5 cr · 7.20% · Clean ₹101.40 · 70 days (30/360)" [F29, F30]

N086 · Accrued interest per hundred: seven point two times seventy, divided by three hundred sixty, equals one rupee forty paise.
> 1 N: "AI = 7.20 × 70 ÷ 360 = ₹1.4000" [F29, F30]

N087 · Add it to clean price: one hundred one point four zero plus one point four zero gives a dirty price of one hundred two rupees eighty paise.
> 1 N: "Dirty Price = 101.40 + 1.40 = ₹102.8000" [F29]

N088 · Five crore times one hundred two point eight zero, divided by one hundred: Meera pays five crore fourteen lakh rupees. Out of that, seven lakh rupees is broken-period interest.
> 1 B: box "₹5,14,00,000 (₹5.07 cr clean + ₹7 lakh AI)" [F29]

N089 · RBI's accounting rule: charge that seven lakh rupees of broken-period interest to Profit and Loss, never capitalise it into acquisition cost.
> 1 C: accounting rule "Broken-period interest paid → P&L expense (never capitalised)" [F31]

N090 · Corporate bonds yield more than equivalent G-secs; that extra gap is the credit spread for default and liquidity risk.
> 1 N: "Credit Spread = Corporate Yield − Equivalent G-Sec Yield" [F32]

N091 · RBI also sets a floor for corporate bonds that nobody quotes: if they are rated, at least fifty basis points over the equivalent G-sec yield. And remember: FBIL, Financial Benchmarks India Private Limited, publishes G-sec valuation prices today, not FIMMDA, the fixed-income market association.
> 1 N: "Unquoted rated corp bond: ≥ 50 bps over G-sec YTM (INV25 para 78) · G-sec / SDL valuation: FBIL since 31 Mar 2018 ✓ · 'FIMMDA publishes G-sec prices' ✗ (book, pre-2018)" [F32, F35]

N092 · Quick check on clean and dirty price. First: which price is quoted on NDS-OM, clean or dirty?
> 1 S: pause check card (Q1) · H: 4 s

N093 · Clean price. Second: which day-count convention applies to accrued interest on an Indian dated G-sec?
> 1 S: pause check card (Q2) · H: 4 s

N094 · Thirty over three hundred sixty. Third: should a bank capitalise broken-period interest into the bond's purchase cost?
> 1 S: pause check card (Q3) · H: 4 s

N095 · No, RBI requires broken-period interest to be expensed to Profit and Loss.
> 1 N: "1. Clean · 2. 30/360 · 3. No (expense to P&L)" [F29, F30, F31]

N096 · So on G-secs, quote the clean price, settle at the dirty price using thirty over three sixty, and charge broken-period interest to Profit and Loss.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Yield (CY, YTM, Clean/Dirty, Spread)" [F29, F30, F31]

## Chapter 4 · Yield Curve Shapes and Bond Risks

N097 · Last piece: the yield curve and bond risks. Quick bridge: what is the extra yield on a corporate bond over an equivalent G-sec called?
> 1 S: recall card "Corporate yield minus G-Sec yield = ?" · H: 4 s

N098 · Credit spread, or quality spread, which widens as credit quality weakens.
> 1 N: "Credit spread (quality spread) ✓" [F32]

N099 · Plot yields across maturities for the same credit quality, and you get the yield curve.
> 1 S: yield curve axes (X: Maturity, Y: Yield) [F33]

N100 · Three shapes: a normal curve slopes upward because investors demand higher yields for longer maturities.
> 1 S: upward curve "Normal / Positive (Long > Short)" [F33]

N101 · A flat curve shows similar yields across tenors, while an inverted curve slopes downward with short yields above long yields.
> 1 S: flat line + downward curve "Flat · Inverted (Short > Long)" [F33]

N102 · Desks also read a zero-coupon yield curve, built from pure discount bonds with no interim coupons, which avoids YTM's constant-reinvestment-rate assumption.
> 1 N: "ZCYC (Spot Curve): zero-coupon yields, no constant-reinvestment assumption" [F7, F33]

N103 · Even default-free G-secs carry three risks: interest-rate risk, larger for longer maturities; reinvestment risk on coupons when rates fall; and liquidity risk in thinly traded papers.
> 1 N: "G-Sec risks: Interest-rate · Reinvestment · Liquidity" [F34]

N104 · Corporate bonds add credit risk, and callable bonds add call risk when falling rates trigger early redemption.
> 1 N: "Corp adds Credit risk · Callable adds Call risk" [F9, F34]

N105 · Quick check on the curve. First: on an inverted yield curve, are ten-year yields higher or lower than one-year yields?
> 1 S: pause check card (Q1) · H: 4 s

N106 · Lower, because an inverted curve slopes downward. Second: which sovereign bond variety eliminates reinvestment risk completely?
> 1 S: pause check card (Q2) · H: 4 s

N107 · Zero-coupon bonds or STRIPS, because they pay no interim coupons.
> 1 N: "1. Lower · 2. Zero-coupon / STRIPS ✓" [F6, F7, F33, F34]

N108 · So even sovereign bonds carry rate, reinvestment, and liquidity risk, and the curve maps yields across time.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Yield Curve & Risks" [F33, F34]

N108a · Now give Meera one linked trade where every number feeds the next. She buys ten crore rupees face value of an eight point one zero percent G-sec, paid half-yearly, two years left, at a clean price of ninety-eight, forty days after its last coupon.
> 1 S: case board "Meera · ₹10 cr FV · 8.10% G-sec · half-yearly · 2 y left · clean 98.00 · 40 days after coupon" [F28, F30]

N108b · Step one: what is its current yield?
> 1 N: "Step 1: current yield?" [F27] · H: 8 s

N108c · Eight point one zero divided by ninety-eight, times one hundred: eight point two seven percent, above the coupon because it trades at a discount.
> 1 N: "8.10 ÷ 98 × 100 = 8.27% ✓" [F27]

N108d · Step two, pause if you need a calculator: what is its approximate annual YTM using the semi-annual method?
> 1 N: "Step 2: approx. annual YTM?" [F28] · H: 14 s

N108e · Four point zero five per half-year, plus a gain of two rupees over four half-years, zero point five zero, equals four point five five. Divide by average price ninety-nine to get four point five nine six percent, then double to nine point one nine percent.
> 1 N: "4.05 + (2 ÷ 4 = 0.50) = 4.55 · ÷ 99 = 4.596% × 2 ≈ 9.19% ✓" [F28]

N108f · Notice the clean order for a discount bond: YTM nine point one nine, above current yield eight point two seven, above coupon eight point one zero.
> 1 N: "Discount bond: YTM 9.19 > CY 8.27 > coupon 8.10" [F28]

N108g · Step three: find accrued interest and dirty price per hundred. Give the keys a go yourself before I go on.
> 1 N: "Step 3: accrued + dirty per 100?" [F30] · H: 12 s

N108h · Thirty over three sixty: eight point one zero times forty, divided by three hundred sixty, equals ninety paise. Dirty price is ninety-eight rupees ninety paise.
> 1 N: "8.10 × 40 ÷ 360 = 0.90 · dirty 98.90 ✓" [F30]

N108i · Step four: how much cash does South Bank pay, and where does the broken-period interest go?
> 1 N: "Step 4: cash paid? BPI where?" [F30, F31] · H: 6 s

N108j · Nine crore eighty-nine lakh rupees in total. Nine lakh rupees of that is broken-period interest, charged to Profit and Loss, never added to cost.
> 1 N: "₹9.89 cr paid · ₹9 lakh BPI → P&L, not cost ✓" [F31]

N108k · Six questions from past papers, rebuilt with our own numbers. Question one: which of these is not an approved SLR security: Central dated G-secs, Cash Management Bills, STRIPS, or Government oil and fertiliser special bonds?
> 1 S: board "Past-exam round" · 2 N: "Not SLR? dated G-secs · CMBs · STRIPS · oil / fertiliser bonds" [F14] · H: 5 s

N108l · The oil and fertiliser special bonds. Special securities, like corporate bonds, are non-SLR.
> 1 N: "Oil / fertiliser special bonds ✓ (non-SLR)" [F14]

N108m · Question two, no options, to two decimals: a bond has a six point four zero percent coupon on face value one hundred and trades at ninety-six. What is its current yield? Try it on the calculator; stop the video if you need longer.
> 1 N: "6.40% coupon · price 96 · CY = ?" [F27] · H: 12 s

N108n · Six point six seven percent: six point four zero divided by ninety-six, times one hundred.
> 1 N: "6.40 ÷ 96 × 100 = 6.67% ✓" [F27]

N108o · Question three: market rates fall sharply while a bank holds fixed-coupon G-secs. What happens to their prices, and to reinvestment risk?
> 1 N: "Rates fall: price? reinvestment risk?" [F34] · H: 5 s

N108p · Both rise: lower discount rates lift bond prices, while coupons must be reinvested at lower yields.
> 1 N: "Price ↑ · reinvestment risk ↑ ✓" [F34]

N108q · Question four: in State Government Security auctions, up to what share may go to non-competitive bidders?
> 1 N: "SGS auction: non-competitive share?" [F17] · H: 4 s

N108r · Ten percent. Five percent is the Central G-sec figure, which is the trap.
> 1 N: "10% ✓ · 5% = Central ✗" [F17]

N108s · Question five: what is reconstitution in G-secs?
> 1 N: "Reconstitution = ?" [F7] · H: 4 s

N108t · Reassembling stripped coupons and principal back into the original bond on e-Kuber.
> 1 N: "STRIPS → back into the original bond (e-Kuber) ✓" [F7]

N108u · Question six, no options: a nine percent G-sec quotes a clean price of one hundred two rupees fifty paise, sixty days after its coupon. What is its dirty price per hundred?
> 1 N: "9% G-sec · clean 102.50 · 60 days · dirty = ?" [F30] · H: 12 s

N108v · One hundred four rupees. Nine times sixty divided by three hundred sixty is one rupee fifty paise of accrued interest, added to clean price.
> 1 N: "9 × 60 ÷ 360 = 1.50 · dirty 104.00 ✓" [F30]

## Close

N111 · Back to Meera's rate-hike afternoon: higher yields push prices down, semi-annual bonds halve rates and double periods, and G-secs quote clean but settle dirty on thirty over three sixty.
> 1 M: blank 6 o'clock branch of Mind Map C · H: 8 s

N112 · That covers all three parts: the seven bond varieties and SLR rules, present-value and dirty-price calculations, and current yield, YTM, and the yield curve.
> 1 M: completed 6 o'clock branch (Bonds: Varieties, Price, Yield) [F1–F37]

N113a · Duration and Basis Point Value, BPV, which measure exactly how far a price swings, come next.
> 1 C: scope card "Next class: duration · BPV"

N114 · One practice sum before next time: a seven point two percent G-sec quotes a clean price of one hundred one rupees twenty paise, ninety days after its coupon. Find its dirty price.
> 1 N: "Homework: 7.20 % G-sec · clean ₹101.20 · 90 days (30/360) → dirty? · draw 3 curve shapes"

N115 · And carry this teaser into next class: two three-year bonds both yield eight percent, one with annual coupons and one with zero coupons. When rates jump one percent, we will see which one falls more.
> 1 S: preview card "3-y 8 % coupon bond vs 3-y zero, both at 8 % · rates +1 % → which falls more?"

N116 · You can price a bond now with a basic calculator. Do that dirty price before the next class; we begin with it.
> 1 S: closing notebook card · H: 2 s

