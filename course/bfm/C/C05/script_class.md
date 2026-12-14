# C05 · "Bonds: the family, price and yield" · CLASS EDITION (script c4, with cue sheet)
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

N001 · [warmly] Back again, everyone, and right on time. Today a loan you can sell turns into a price, and your calculator does the work.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Bonds: The Family, Price and Yield"

N002 · First, last class's homework: the four-node map and four launch years.
> 1 S: warm-up desk icon + 8-function calculator icon · 2 S: homework card "4-node map · launch years of NDS, RTGS, NDS-OM, NEFT"

N003 · Did your map have the rupee pipes, the G-sec screen, the central guarantor, and the law? Now the years: N-D-S, R-T-G-S, N-D-S-O-M, N-E-F-T?
> 1 S: blank map + four blank year boxes · H: 5 s

N004 · N-D-S in February two thousand two, R-T-G-S in March two thousand four, N-D-S-O-M in August two thousand five, and N-E-F-T in November two thousand five.
> 1 N: "NDS 15 Feb 2002 · RTGS 26 Mar 2004 · NDS-OM 1 Aug 2005 · NEFT Nov 2005 ✓ (C04b facts F3, F9, F18, F19)"

N005 · Reach back two classes to reserves: what percentage of N-D-T-L must commercial banks hold as S-L-R today?
> 1 S: recall card "Current SLR % of NDTL?" · H: 3 s

N006 · Eighteen per cent of N-D-T-L, in cash, bullion, excess C-R-R, S-D-F balances, or unencumbered approved securities.
> 1 N: "SLR = 18% of NDTL ✓" [F14]

N007 · Bonds keep coming back: bond case studies in December twenty twenty-three, current-yield sums in July twenty twenty-four, and whole blocks on T-Bills, G-secs and STRIPS in June and December twenty twenty-six.
> 1 C: exam-signal badge "Recalled: bond case (Dec 2023) · yield curve (Jul 2024) · bond & yield (Jun 2025) · Dec 2025 paper: 8 Qs on duration / VaR / bonds"

N008 · Today: the bond family, its price on a basic calculator, and its yield and curve.
> 1 N: goal bar "Family → Price → Yield → Curve"

N008a · Last class ended on this: when R-B-I raises rates, why do bond prices drop at once? Back to Meera's desk at South Bank.
> 1 S: preview card from last class "RBI raises rates → why do bond prices drop at once?"

## Opening Branch Moment

N009 · This afternoon R-B-I raises the repo rate. Meera, South Bank's illustrative dealer in Chennai, watches her government bonds on the screen.
> 1 S: trading desk screen (illustrative) showing G-Sec portfolio value turning red · 2 N: "MPC 4 Dec 2026: repo +50 bps → 6.00 % (SDF 5.75 %, MSF / Bank Rate 6.25 %)" [F37]

N010 · Her bond portfolio just lost market value, though every bond still pays the same coupon.
> 2 G: "lost market value" · N: "Rates ↑ → Portfolio value ↓" [F26]

N011 · Think for three seconds. Some think value stays flat since coupons are fixed. Others say higher rates cut bond prices.
> 1 C: split card "A: Flat (fixed coupon) vs B: Price falls (rates rose)" · H: 3 s · then 1 S: price–yield see-saw silhouette (amber Price left, purple Yield right)

## Chapter 1 · The Bond Family, Varieties, SLR, and Categories

N013 · A bond is a tradable loan where the investor is a creditor, not an owner, earning interest and principal.
> 1 N: "Bond = tradable debt (creditor, not owner)" [F1]

N014 · Sovereign Government Securities, or G-Secs, carry virtually zero default risk and are called gilt-edged securities.
> 1 N: "G-Sec = sovereign, zero default risk (gilt-edged)" [F2]

N015 · The Centre issues Treasury Bills of ninety-one, one hundred eighty-two and three hundred sixty-four days, Cash Management Bills of under ninety-one days, and dated securities, today from three up to fifty years.
> 1 N: "Centre: T-Bills (91 / 182 / 364 d) · CMBs (< 91 d) · Dated: 3, 5, 7, 10, 15, 30, 40, 50 y (calendar Oct 2026–Mar 2027) · 30-y Sovereign Green Bonds" [F2, F3, F4, F36]

N015a · Older guides still print five to forty years for dated G-secs; go by today's calendar of three to fifty. R-B-I's Public Debt Office keeps the register.
> 1 C: trap card "Dated G-secs 5–40 y = old books ✗ · today 3–50 y ✓ · registry: RBI's PDO" [F3, F36]

N016 · States issue only dated bonds: State Government Securities, once called State Development Loans. They too pay half-yearly coupons on a face value of one hundred rupees.
> 1 N: "States: only dated — State Government Securities (SGS / old SDL)" [F2]

N016a · A December twenty twenty-five paper put these in three statements and asked which were correct. Know the basics well enough to judge each one.
> 1 C: card "Dec 2025: SDLs in 3 statements · judge each" [F2]

N016b · R-B-I sells them all in auctions on e-Kuber, its own platform. Small investors may bid non-competitively: up to five per cent of a Central issue, ten per cent of a State issue, at the average price.
> 1 N: "e-Kuber auctions · non-competitive: up to 5% Central · 10% State · at average price" [F17]

N016c · Why does a bank hold gilt-edged paper beyond its S-L-R? It keeps the book safe and liquid, earns a steady coupon, and can be sold any day. A June twenty twenty-six paper asked exactly this.
> 1 N: "Why gilts beyond SLR? safe + liquid · steady coupon · sellable any day (Jun 2026)" [F2]

N017 · Holiday rule: a coupon falling on a holiday is paid the next working day; a redemption, the previous working day.
> 1 N: "Coupon on holiday → NEXT working day" [F3] · then 1 N: "Maturity on holiday → PREVIOUS working day" [F3]

N019 · Let's put all seven bond varieties on one card so you spot any structure instantly.
> 1 S: 7-item Bond Varieties Card · N: "Also: Inflation-Indexed Bonds · Sovereign Green Bonds (30 y)" [F13, F36]

N020 · First, fixed-rate bonds pay a constant coupon; second, floating-rate bonds reset to a T-Bill benchmark plus a fixed spread.
> 1 N: "1. Fixed-rate · 2. Floating-rate (FRB = benchmark + spread)" [F5]

N021 · Third, zero-coupon bonds pay no periodic interest; issued at a discount, redeemed at par, removing reinvestment risk.
> 1 N: "3. Zero-coupon (ZCB): discount → par, zero reinvestment risk" [F6] · then 1 C: rule note "No long-term corporate ZCBs unless liquid sinking fund" [F6]

N023 · Fourth, STRIPS means Separate Trading of Registered Interest and Principal of Securities: coupons and principal split into zero-coupon G-Secs.
> 1 N: "4. STRIPS: coupons + principal split into sovereign ZCBs" [F7]

N024 · Do STRIPS cover only Central G-Secs? Not any more. That rule expanded on twelfth June twenty twenty-five.
> 1 C: trap card "Old: Central G-Secs only vs New (12 Jun 2025): Central + eligible SGS" [F8]

N025 · All transferable S-L-R Central G-Secs qualify, plus fixed-coupon State Government Securities up to fourteen years left, with a thousand crore outstanding.
> 1 N: "STRIPS: Centre (any tenor) + SGS (≤14y, ≥₹1,000 cr)" [F8]

N025a · The reverse step is reconstitution: the stripped pieces are put back together into the original G-sec, again on e-Kuber. STRIPS and reconstitution came up again and again in December twenty twenty-six.
> 1 N: "Reconstitution = STRIPS put back into the original G-sec (e-Kuber) · Dec 2026, many times" [F7]

N025b · A bank may strip eligible G-secs it holds in A-F-S or F-V-T-P-L, and stripping itself books no profit or loss.
> 1 N: "Strip from AFS or FVTPL (incl. HFT) · no P&L on stripping" [F8]

N026 · Fifth, callable bonds let the issuer redeem early when rates fall; putable bonds let the investor exit when rates rise.
> 1 N: "5. Callable (issuer right, caps upside) · Putable (investor floor)" [F9] · then 1 N: "Listed corp debt: 1-yr lock-in, 21-day notice" [F9, F10]

N028 · Sixth, step-up bonds raise coupons on set triggers; seventh, convertible debentures turn debt into equity, lowering issuer debt.
> 1 N: "6. Step-up/down · 7. Convertible (FCD/PCD/OCD → equity)" [F11, F12]

N029 · Separate S-L-R from non-S-L-R. Approved S-L-R securities are unencumbered Central dated G-Secs, T-Bills, CMBs, State Government Securities, and STRIPS.
> 1 N: "SLR securities: GoI dated, T-Bills, CMBs, SGS, STRIPS" [F7, F14]

N030 · Corporate bonds, debentures, and special securities like oil or fertiliser bonds are non-S-L-R.
> 1 B: strike "Corporate / Special bonds = SLR" → "Non-SLR only" [F13, F15] · then 1 N: "G-Secs = SLR compliance + trading & liquidity income" [F16] · then 1 N: "e-Kuber: yield (new), price (re-issue), 5% NCB (10% SGS)" [F17]

N033 · Banks must hold all securities — G-Secs or corporate debt, listed or privately placed — strictly in dematerialised form.
> 1 N: "Mandatory demat-only holding (SGL / CSGL / NSDL / CDSL)" [F18]

N034 · Now break a major trap. Outdated books still teach three equal buckets: Held to Maturity, or H-T-M; Available for Sale, or A-F-S; and Held for Trading, or H-F-T.
> 1 C: trap card "OLD: HTM / AFS / HFT vs NEW: HTM / AFS / FVTPL (HFT inside)" [F20]

N035 · Under R-B-I's consolidated twenty twenty-five directions, the three categories are H-T-M, A-F-S, and Fair Value Through Profit and Loss, or F-V-T-P-L, with H-F-T inside F-V-T-P-L.
> 1 N: "Current: HTM · AFS · FVTPL (HFT = sub-category) · 'IFR 2 %' ✗ discontinued 18 May 2026 (detail in C07)" [F20, F23]

N038 · Bonds and S-L-R, tested. First: do corporate bonds ever count toward a bank's S-L-R?
> 1 S: pause check card (Q1) · H: 3 s

N039 · Second: can a bank hold privately placed corporate debentures in physical certificate form?
> 1 S: pause check card (Q2) · H: 3 s

N040 · Third, a State bond: can a fixed-coupon State Government Security with ten years left and two thousand crore outstanding be stripped today?
> 1 S: pause check card (Q3) · H: 4 s

N041 · Answers: one, no, corporate bonds are non-S-L-R; two, no, banks must hold all investments in demat form only.
> 1 N: "1. No (non-SLR) · 2. No (demat-only)" [F15, F18]

N042 · Three: yes. Since twelfth June twenty twenty-five, eligible fixed-coupon S-G-S up to fourteen years and a thousand crore qualify.
> 1 N: "3. Yes (SGS ≤14y, ≥₹1,000 cr eligible since 12 Jun 2025)" [F8]

N043 · So G-secs count for S-L-R, corporate bonds don't, everything sits in demat, and H-F-T now lives inside F-V-T-P-L.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Varieties" [F18, F20, F21]

## Chapter 2 · Bond Price: Present Value of Cash Flows

N044 · Recall from chapter one: what are today's three investment categories?
> 1 S: recall card "Today's three investment categories?" · H: 3 s

N045 · H-T-M, A-F-S and F-V-T-P-L, with H-F-T as a sub-category inside F-V-T-P-L.
> 1 N: "HTM · AFS · FVTPL (HFT inside FVTPL) ✓" [F20, F21]

N046 · Now we solve Meera's puzzle. A bond's fair price equals the present value of all future cash flows, discounted at Yield to Maturity, or Y-T-M.
> 1 N: "Price = Sum of PV of coupons + PV of face value (at YTM)" [F24]

N047 · Quick JAIIB refresher: to discount without a power key, divide repeatedly by one plus the rate.
> 1 S: 8-function calculator diagram "÷ (1 + r) once per period" [F24]

N048 · Write this down: when yields rise, the denominator grows, every cash flow shrinks, and the bond price falls. When yields fall, prices rise, but the coupons that come in must now be reinvested at lower rates.
> 1 G: "bond price falls" · S: see-saw tilts (purple Yield ↑, amber Price ↓) [F26]

N048a · Do not take a one-for-one shortcut. A one per cent rise in rates does not cut every price by one per cent; how much a price falls depends on its maturity and duration, which we measure next class.
> 1 C: trap card "Rates +1% → every price −1%? ✗ · depends on maturity / duration (next class)" [F34]

N049 · That explains Meera's screen: her coupon stayed fixed, while R-B-I's hike raised the discount rate and lowered bond prices.
> 1 N: "Meera's answer: fixed coupon discounted at higher yield = lower price ✓" [F26]

N050 · First full numerical: an illustrative three-year bond, annual coupon. Face value one thousand rupees, coupon eight per cent, Y-T-M nine per cent.
> 1 S: Sum 1 data card "FV ₹1,000 · C 8% (₹80) · n = 3 · YTM 9%" [F24]

N051 · Y-T-M nine per cent is above the eight per cent coupon, so you already know the price sits below one thousand.
> 1 N: "YTM (9%) > Coupon (8%) → Discount bond (< ₹1,000)" [F26]

N052 · Year one: eighty divided by one point zero nine. About seventy-three point three nine.
> 1 N: "Y1: 80 ÷ 1.09 = ₹73.3945" [F24] · keys "80 ÷ 1.09 = 73.3945"

N053 · Year two: divide by one point zero nine twice. About sixty-seven point three three.
> 1 N: "Y2: 80 ÷ 1.09 ÷ 1.09 = ₹67.3344" [F24] · keys "80 ÷ 1.09 ÷ 1.09 = 67.3344"

N054 · Year three pays one thousand and eighty. Divide by one point zero nine three times: about eight hundred thirty-three point nine six.
> 1 N: "Y3: 1080 ÷ 1.09 ÷ 1.09 ÷ 1.09 = ₹833.9582" [F24] · keys "1080 ÷ 1.09 ÷ 1.09 ÷ 1.09 = 833.9582"

N055 · Add the three on your calculator, keeping full decimals: the price is nine hundred seventy-four rupees, sixty-nine paise.
> 1 B: box "₹974.69" [F24] · N: "73.3945 + 67.3344 + 833.9582 = 974.69 · PVAF check ₹974.6871 ✓"

N057 · Now the classic exam trap: Indian dated G-Secs pay coupons half-yearly, not annually.
> 1 C: trap card "Semi-annual rule: C ÷ 2 · YTM ÷ 2 · n × 2" [F3, F25]

N058 · Illustrative two-year G-sec: face value one hundred, seven per cent coupon paid half-yearly, Y-T-M eight per cent.
> 1 S: Sum 2 data card "FV ₹100 · C 7% → ₹3.50 · YTM 8% → 4% · 2y → 4 periods" [F25]

N059 · Halve the coupon to three fifty, halve the yield to four per cent, and two years become four half-years.
> 1 N: "Half-yr C = ₹3.50 · r = 0.04 (1.04) · periods = 4" [F25]

N060 · Divide three fifty by one point zero four, once, twice and three times.
> 1 N: "P1 ₹3.3654 · P2 ₹3.2359 · P3 ₹3.1115" [F25]

N060a · That gives about three point three seven, three point two four, and three point one one.
> 1 N: "3.5 ÷ 1.04 = 3.3654 · ÷ 1.04 = 3.2359 · ÷ 1.04 = 3.1115"

N061 · Period four pays one hundred three fifty. Divide by one point zero four, four times: about eighty-eight point four seven.
> 1 N: "P4: 103.5 ÷ 1.04 ÷ 1.04 ÷ 1.04 ÷ 1.04 = ₹88.4722" [F25]

N062 · Add all four: ninety-eight rupees nineteen paise. Forget to halve, and you get ninety-eight twenty-two, the commonest wrong answer.
> 1 B: box "₹98.19" · C: error note "Wrong (annual): ₹98.22" [F25]

N063 · Your turn, fifteen seconds: a one-year bond, face value one hundred, eight per cent coupon half-yearly, Y-T-M ten per cent.
> 1 S: Your Turn card "FV ₹100 · C 8% (₹4/half-yr) · YTM 10% (5%/half-yr) · 2 periods" · H: 15 s

N064 · Period one: four divided by one point zero five is about three point eight one. Period two: one hundred four, divided by one point zero five twice, is about ninety-four point three three.
> 1 N: "P1 ₹3.8095 + P2 ₹94.3311 = ₹98.1406" [F25] · keys "4 ÷ 1.05 = 3.8095 · 104 ÷ 1.05 ÷ 1.05 = 94.3311"

N065 · Add them: ninety-eight rupees fourteen paise. If you matched that, your calculator rhythm is solid.
> 1 B: box "₹98.14 ✓" [F25]

N066 · Price and yield, tested. First: if market yield equals coupon rate, does the bond trade at discount, par, or premium?
> 1 S: pause check card (Q1) · H: 3 s

N067 · Second: for a five-year semi-annual bond yielding nine per cent, what periodic rate and period count do you use?
> 1 S: pause check card (Q2) · H: 4 s

N068 · Answers: one, par, since yield equals coupon; two, four point five per cent across ten half-yearly periods.
> 1 N: "1. Par · 2. 4.5% for 10 periods" [F25, F26]

N069 · Price and yield sit on a see-saw, and semi-annual means halve rates, double periods.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Price" [F25, F26]

## Chapter 3 · Yields, Accrued Interest, Clean vs Dirty Price, and Spreads

N070 · Recall from Chapter Two: for a premium bond, is Y-T-M higher or lower than its coupon?
> 1 S: recall card "Premium bond: YTM vs Coupon?" · H: 3 s

N071 · Lower, because paying above par creates a redemption loss that pulls total return below coupon.
> 1 N: "Premium → YTM < Current Yield < Coupon ✓" [F26, F28]

N072 · Coupon is not yield. Let's separate all three yield measures cleanly.
> 1 S: Three Yields Card (Coupon · Current · YTM) [F27, F28]

N073 · Coupon yield is coupon over face value; current yield is coupon over market price, ignoring capital gain or loss.
> 1 N: "Coupon = C / FV · Current Yield = C / Market Price" [F27]

N074 · Yield to Maturity, or Y-T-M, is the bond's internal rate of return if held to maturity, reinvesting coupons at Y-T-M.
> 1 N: "YTM = IRR (coupon + capital gain/loss + reinvestment)" [F28]

N075 · On a basic calculator, use the Y-T-M approximation: coupon plus annual capital gain, divided by average price.
> 1 N: "YTM approx = [C + (FV − P) ÷ n] ÷ [(FV + P) ÷ 2]" [F28]

N076 · Illustrative four-year bond: face value one thousand, coupon eighty-four rupees, trading at nine hundred sixty.
> 1 S: Sum 4 data card "FV ₹1,000 · C ₹84 (8.40%) · P ₹960 · n = 4" [F27, F28]

N077 · Current yield: eighty-four divided by nine sixty, times hundred. Eight point seven five per cent.
> 1 N: "Current Yield: 84 ÷ 960 × 100 = 8.75%" [F27]

N078 · For Y-T-M, the yearly gain is forty divided by four, ten rupees. Add the coupon: ninety-four.
> 1 N: "Numerator: 84 + (1000 − 960) ÷ 4 = 94" [F28]

N079 · Average price is nine eighty. Ninety-four divided by nine eighty, times hundred: about nine point five nine per cent.
> 1 B: box "YTM approx = 9.59%" · N: "Order: 8.40% < 8.75% < 9.59% ✓" [F28] · N: "approximation; exact YTM by trial ≈ 9.65 %"

N079a · Now the semi-annual trap in Y-T-M. For a half-yearly bond, use the half-year coupon over half-year periods, find the half-year yield, then double it.
> 1 C: card "Semi-annual YTM: half coupon · double periods · half-year yield × 2" [F28]

N079b · Try it: a three-year G-sec, face value one hundred, eight per cent paid half-yearly, priced at ninety-six. What is its approximate annual Y-T-M?
> 1 N: "3-yr G-sec · 8% half-yearly · price 96 · annual YTM?" · H: 10 s [F28]

N079c · Coupon per half-year is four. Gain to par is four rupees over six half-years: zero point six six six seven. Add them: four point six six six seven.
> 1 N: "4 + (4 ÷ 6 = 0.6667) = 4.6667" [F28]

N079d · Average price is ninety-eight. Divide: four point seven six per cent a half-year. Double it: nine point five two per cent a year. Stopping at four point seven six is the trap.
> 1 N: "4.6667 ÷ 98 × 100 = 4.76% half-year × 2 = 9.52% ✓ · 4.76 = trap ✗" [F28]

N080 · Now step to secondary trading between coupon dates. The quoted screen price is the clean price.
> 1 N: "Clean Price = quoted price (excludes accrued interest)" [F29]

N081 · Since the seller held the bond after the last coupon, the buyer adds accrued, or broken-period, interest.
> 1 N: "Dirty Price = Clean Price + Accrued Interest" [F29] · N: "accrued from the last coupon date to the day before settlement"

N082 · Clean price plus accrued interest equals dirty price, which sets the actual cash consideration settled.
> 1 G: "dirty price" · N: "Consideration = FV × (Dirty Price ÷ 100)" [F29]

N083 · Watch the day-count trap: Indian dated G-secs use thirty by three-sixty, treating every month as thirty days.
> 1 C: Day-Count Card "G-Secs: 30/360 · T-Bills: Actual/365 · Listed Corp Bonds: Actual/Actual" [F30]

N084 · By contrast, T-Bills use actual by three sixty-five, and listed corporate bonds use actual by actual.
> 1 G: "Actual/Actual" [F30]

N085 · Illustrative trade: five crore of a seven point two per cent G-sec at a clean price of one-oh-one forty, seventy days after its coupon.
> 1 S: Sum 5 data card "FV ₹5 cr · 7.20% · Clean ₹101.40 · 70 days (30/360)" [F29, F30]

N086 · Accrued interest per hundred: seven point two, times seventy, divided by three-sixty. One rupee forty paise.
> 1 N: "AI = 7.20 × 70 ÷ 360 = ₹1.4000" [F29, F30]

N087 · Add it to the clean price: one-oh-one forty plus one forty is a dirty price of one-oh-two eighty.
> 1 N: "Dirty Price = 101.40 + 1.40 = ₹102.8000" [F29]

N088 · Five crore times one-oh-two eighty, divided by hundred: Meera pays five crore fourteen lakh. Out of that, one rupee forty per hundred on five crore is seven lakh of broken-period interest.
> 1 B: box "₹5,14,00,000 (₹5.07 cr clean + ₹7 lakh AI)" [F29]

N089 · R-B-I's accounting rule: charge that seven lakh of broken-period interest to Profit and Loss, never capitalise it into cost.
> 1 C: accounting rule "Broken-period interest paid → P&L expense (never capitalised)" [F31]

N090 · Corporate bonds yield more than equivalent G-Secs; that extra gap is the credit spread for default and liquidity risk.
> 1 N: "Credit Spread = Corporate Yield − Equivalent G-Sec Yield" [F32]

N091 · Unquoted rated corporate bonds take at least fifty basis points over the G-sec yield. And G-sec valuation prices come from Financial Benchmarks India Limited, or F-BIL, not FIMMDA, the Fixed Income Money Market and Derivatives Association of India.
> 1 N: "Unquoted rated corp bond: ≥ 50 bps over G-sec YTM (INV25 para 78) · G-sec / SDL valuation: FBIL since 31 Mar 2018 ✓ · 'FIMMDA publishes G-sec prices' ✗ (book, pre-2018)" [F32, F35]

N092 · Clean and dirty, tested. First: which price is quoted on N-D-S-O-M, clean or dirty?
> 1 S: pause check card (Q1) · H: 3 s

N093 · Second: which day-count convention applies to accrued interest on an Indian dated G-Sec?
> 1 S: pause check card (Q2) · H: 3 s

N094 · Third, an accounting one: should a bank capitalise broken-period interest paid into the bond's purchase cost?
> 1 S: pause check card (Q3) · H: 4 s

N095 · Answers: one, clean price; two, thirty by three-sixty; three, no, R-B-I requires broken-period interest to go to Profit and Loss.
> 1 N: "1. Clean · 2. 30/360 · 3. No (expense to P&L)" [F29, F30, F31]

N096 · Quote clean, settle dirty on thirty by three-sixty for G-Secs, and expense broken-period interest.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Yield (CY, YTM, Clean/Dirty, Spread)" [F29, F30, F31]

## Chapter 4 · Yield Curve Shapes and Bond Risks

N097 · Recall from Chapter Three: what is the extra yield on a corporate bond over an equivalent G-Sec called?
> 1 S: recall card "Corporate yield minus G-Sec yield = ?" · H: 3 s

N098 · Credit spread, or quality spread, which widens as credit quality weakens.
> 1 N: "Credit spread (quality spread) ✓" [F32]

N099 · Plot yields across maturities for one credit quality, and you get the yield curve.
> 1 S: yield curve axes (X: Maturity, Y: Yield) [F33]

N100 · Three shapes: a normal curve slopes upward because investors demand higher yields for longer maturities.
> 1 S: upward curve "Normal / Positive (Long > Short)" [F33]

N101 · A flat curve shows similar yields across tenors; an inverted curve slopes downward, with short yields above long yields.
> 1 S: flat line + downward curve "Flat · Inverted (Short > Long)" [F33]

N102 · Desks also read a zero coupon yield curve, which avoids Y-T-M's same-rate reinvestment assumption.
> 1 N: "ZCYC (Spot Curve): zero-coupon yields, no constant-reinvestment assumption" [F7, F33]

N103 · Even default-free G-secs carry interest-rate risk, larger for longer maturities; reinvestment risk on coupons when rates fall; and liquidity risk in thin papers.
> 1 N: "G-Sec risks: Interest-rate · Reinvestment · Liquidity" [F34]

N104 · Corporate bonds add credit risk, while callable bonds add call risk when falling rates trigger early redemption.
> 1 N: "Corp adds Credit risk · Callable adds Call risk" [F9, F34]

N105 · The curve, tested. First: on an inverted yield curve, are ten-year yields higher or lower than one-year yields?
> 1 S: pause check card (Q1) · H: 3 s

N106 · Second: which sovereign bond variety eliminates reinvestment risk completely?
> 1 S: pause check card (Q2) · H: 3 s

N107 · Answers: one, lower, because an inverted curve slopes downward; two, zero-coupon bonds or STRIPS, having no interim coupons.
> 1 N: "1. Lower · 2. Zero-coupon / STRIPS ✓" [F6, F7, F33, F34]

N108 · Sovereign bonds still carry rate, reinvestment and liquidity risk, and the curve maps rates across time.
> 1 M: Mind Map C (6 o'clock) → "Bonds → Yield Curve & Risks" [F33, F34]

N108a · Let's give Meera one more purchase, where each number feeds the next. Meera buys ten crore face value of an eight point one zero per cent G-sec, half-yearly, two years left, at a clean price of ninety-eight, forty days after its last coupon.
> 1 S: case board "Meera · ₹10 cr FV · 8.10% G-sec · half-yearly · 2 y left · clean 98.00 · 40 days after coupon" [F28, F30]

N108b · Step one: its current yield?
> 1 N: "Step 1: current yield?" · H: 8 s [F27]

N108c · Eight point one zero divided by ninety-eight, times hundred: eight point two seven per cent. Above the coupon, because the price is below par.
> 1 N: "8.10 ÷ 98 × 100 = 8.27% ✓" [F27]

N108d · Step two: its approximate annual Y-T-M, the semi-annual way?
> 1 N: "Step 2: approx. annual YTM?" · H: 10 s [F28]

N108e · Four point zero five a half-year, plus a gain of two rupees over four half-years, zero point five zero: four point five five. Divide by the average price, ninety-nine: four point five nine six per cent. Double it: about nine point one nine per cent.
> 1 N: "4.05 + (2 ÷ 4 = 0.50) = 4.55 · ÷ 99 = 4.596% × 2 ≈ 9.19% ✓" [F28]

N108f · See the order for a discount bond: Y-T-M nine point one nine, above current yield eight point two seven, above the coupon eight point one zero.
> 1 N: "Discount bond: YTM 9.19 > CY 8.27 > coupon 8.10" [F28]

N108g · Step three: accrued interest and dirty price per hundred?
> 1 N: "Step 3: accrued + dirty per 100?" · H: 8 s [F30]

N108h · Thirty by three-sixty: eight point one zero times forty, divided by three sixty, is ninety paise. Dirty price: ninety-eight rupees ninety paise.
> 1 N: "8.10 × 40 ÷ 360 = 0.90 · dirty 98.90 ✓" [F30]

N108i · Step four: what does South Bank pay, and where does the broken-period interest go?
> 1 N: "Step 4: cash paid? BPI where?" · H: 8 s [F30, F31]

N108j · Nine crore eighty-nine lakh in all. Nine lakh of it is broken-period interest, charged to Profit and Loss, never added to cost.
> 1 N: "₹9.89 cr paid · ₹9 lakh BPI → P&L, not cost ✓" [F31]

N108k · Six questions from past papers, rebuilt with our numbers. Question one: which of these is not an approved S-L-R security: Central dated G-secs, Cash Management Bills, STRIPS, or the Government's oil and fertiliser special bonds?
> 1 S: board "Past-exam round" · 2 N: "Not SLR? dated G-secs · CMBs · STRIPS · oil / fertiliser bonds" · H: 5 s [F14]

N108l · The oil and fertiliser bonds. Special securities, like corporate bonds, are non-S-L-R.
> 1 N: "Oil / fertiliser special bonds ✓ (non-SLR)" [F14]

N108m · Question two, no options, type the answer. A bond has a six point four zero per cent coupon on face value one hundred and trades at ninety-six. Its current yield to two decimals?
> 1 N: "6.40% coupon · price 96 · CY = ?" · H: 8 s [F27]

N108n · Six point six seven per cent: six point four zero divided by ninety-six, times hundred.
> 1 N: "6.40 ÷ 96 × 100 = 6.67% ✓" [F27]

N108o · Question three: market rates fall sharply while a bank holds fixed-coupon G-secs. What happens to their prices, and to reinvestment risk?
> 1 N: "Rates fall: price? reinvestment risk?" · H: 5 s [F34]

N108p · Both go up. Lower discount rates lift prices, and coupons must be reinvested at lower yields.
> 1 N: "Price ↑ · reinvestment risk ↑ ✓" [F34]

N108q · Question four: in State Government Security auctions, up to what share may go to non-competitive bidders?
> 1 N: "SGS auction: non-competitive share?" · H: 4 s [F17]

N108r · Ten per cent. Five per cent is the Central figure; that is the trap.
> 1 N: "10% ✓ · 5% = Central ✗" [F17]

N108s · Question five: what is reconstitution in G-secs?
> 1 N: "Reconstitution = ?" · H: 4 s [F7]

N108t · Putting stripped coupons and principal back together into the original bond, on e-Kuber.
> 1 N: "STRIPS → back into the original bond (e-Kuber) ✓" [F7]

N108u · Question six, type the answer. A nine per cent G-sec quotes a clean price of one hundred two fifty, sixty days after its coupon. Its dirty price per hundred?
> 1 N: "9% G-sec · clean 102.50 · 60 days · dirty = ?" · H: 8 s [F30]

N108v · One hundred four rupees. Nine times sixty, divided by three sixty, is one rupee fifty of accrued interest, added to the clean price.
> 1 N: "9 × 60 ÷ 360 = 1.50 · dirty 104.00 ✓" [F30]

## Close

N109 · Mixed final check: a discount G-Sec has a seven per cent coupon. Is Y-T-M above or below seven, and which day count applies?
> 1 S: mixed check card · H: 4 s

N110 · Above seven per cent for a discount bond, and thirty by three-sixty for G-Sec accrued interest.
> 1 N: "YTM > 7% · Day count 30/360 ✓" [F26, F28, F30]

N111 · Three pillars held up today's bond class. Name each, and one rule under it, before we check.
> 1 M: blank 6 o'clock branch of Mind Map C · H: 8 s

N112 · Check your list: the seven bond varieties and S-L-R rules; present-value pricing and dirty price on a calculator; and current yield, Y-T-M and the yield curve.
> 1 M: completed 6 o'clock branch (Bonds: Varieties, Price, Yield) [F1–F37]

N113 · You can now sort the main treasury bonds, price cash flows on a basic calculator, and find current yield, Y-T-M and dirty price.
> 1 C: "You can now" card (C2.3 complete; C5.3 groundwork complete)

N113a · Duration and Basis Point Value, or B-P-V — how much a price moves — wait for next class.
> 1 C: scope card "Next class: duration · BPV"

N114 · Homework: a seven point two per cent G-sec quotes one-oh-one twenty, ninety days after its coupon. Find its dirty price.
> 1 N: "Homework: 7.20 % G-sec · clean ₹101.20 · 90 days (30/360) → dirty? · draw 3 curve shapes"

N115 · Next class: two three-year bonds both yield eight per cent, one with coupons, one with none. Rates jump one per cent: which falls more?
> 1 S: preview card "3-y 8 % coupon bond vs 3-y zero, both at 8 % · rates +1 % → which falls more?"

N116 · [warmly] From coupon to curve, the bond book is open. Get some fresh air, and we'll measure its risk in the next class.
> 1 S: closing notebook card · H: 2 s

