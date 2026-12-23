# C06 · "Duration, modified duration, and BPV" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M / 1 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c2** (2026-12-06): review c1 fixes applied (warm-up answers C05 homework without giving it away; Meera's desk continues; per-rupee framing of Bond B; duration drivers; immunisation; PV01 cap deletion trimmed; new greeting / goodbye; hand-over to C07; numbers to two decimals). Re-review c2 ADOPT WITH FIXES (0 H · 1 M · 8 L), all fixed: **c3 LOCKED** (2026-12-06). **c3.1** (2026-12-07): template lines reworded for the owner's anti-sameness rule (lesson_spec "Natural, not a template"); 21 transition lines, no fact, number or line id changed.
- **pq7 (2026-12-14) LOCKED: past-question pass, batch 7** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq7.md` 0 H / 6 M / 14 L fixed).
* Plan: course/bfm/C/plans_C.md §C06 (C5.3 duration part; 4 chapters: Macaulay duration as balance point, Modified duration & % price change, BPV/PV01, Portfolio duration & 5-question case; v3 addition: RBI/2026-27/294 PV01 cap removal trap). Course order v4: C05 → C06 → C07.
* Syllabus: C5.3 Risk measures: VaR and duration (duration, modified duration, BPV/PV01, portfolio duration; VaR part is in B09).
* Facts: `research/bfm/facts/C5.3_C06.md`, rows cited as [F1]–[F30]. Sums: `numericals.md` (every sum solved two ways on the basic calculator). Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI G-Sec Primer (1 Apr 2020), Q25–Q27 · RBI (Commercial Banks – Miscellaneous) Directions 2025, para 37 deleted by Second Amendment Directions 2026 (RBI/2026-27/294, 19 Oct 2026) · Capital Adequacy Directions 2025, Ch IV Sec D (market risk, today) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027; duration method paras 47–50) · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Lovely to see you all. Last class we priced a bond; today we find out how far that price can swing."; goodbye "That's bond risk, measured in years and in rupees. Enjoy a quiet break, and we'll meet the people who set the limits next class."
* Story: Meera, South Bank's illustrative G-sec dealer in Chennai (continuing from C04b–C05). Two three-year bonds, face value ₹100, sit on her screen: Bond A pays an 8 % annual coupon (price ₹100); Bond B is a three-year zero-coupon bond (price ₹79.38). Both yield 8 %. Market yields jump one percentage point: per rupee invested, which falls more? All names, rates and amounts illustrative.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node.
* Say it right: "Macaulay" as "muh-KAW-lee"; "M-D" for Modified Duration; "B-P-V" for Basis Point Value; "P-V-zero-one" for PV01; "G-sec" for Government Security; "Y-T-M" for Yield to Maturity; "bips" or "basis points" for bps; "STRIPS" as "strips".
* Not in this video: VaR methods and scaling (B09); treasury stop-loss limits, horizontal/vertical disallowance sums, and investment classification rules (C07); full balance-sheet Duration Gap Analysis (D06/D06b); derivatives hedging and full rupee derivative rules (C08/C09b).
* Length (c3): 95 spoken lines, 1,837 spoken words ÷ 140 wpm + 108 s holds ≈ 14.92 min; 0 lines > 25 words.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: the price-yield see-saw with a moving pivot (duration = where the pivot sits); weighted cash-flow blocks on a timeline.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 2 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Two three-year bonds sit side by side on Meera's desk at South Bank, both yielding eight percent. Bond A pays an eight percent annual coupon, while Bond B is a zero-coupon bond.
> 0 C: rule-version card · 1 S: notebook page; title "Duration, modified duration, and BPV"

N002 · Suddenly, market yields jump one full percentage point. Same maturity, same yield: do both bonds fall by the same percentage, or does the zero-coupon bond drop more?
> 1 S: previous-class homework card "7.20 % G-sec · clean ₹101.20 · 90 days (30/360) · dirty price?" · H: 4 s

N003 · Keep your choice in mind. First, last class's practice sum: a seven point two percent G-sec quoted at one hundred one rupees twenty paise, ninety days after its coupon. What is its dirty price?
> 1 S: keys "7.2 × 90 ÷ 360 = 1.8 · 101.20 + 1.80 = 103.00" · 2 N: "Dirty price = ₹103.00 ✓" [F27] · H: 5 s

N003a · Accrued interest is seven point two times ninety over three hundred sixty, one rupee eighty paise, so the dirty price is one hundred three rupees.
> 1 N: "Accrued interest is seven point"

N004 · And reaching back two classes to payment plumbing: when Meera buys a G-sec outright, on which day does it settle?
> 1 S: recall card "Outright G-sec trade settles on…?" · H: 4 s

N005 · T plus one, the next working day, through CCIL.
> 1 N: "Outright G-sec: T+1 via CCIL ✓" [F28]

N006 · Duration or Basis Point Value came up in seven of the last nine exam cycles through December twenty twenty-six, often as a linked case study.
> 1 C: exam-signal card "Duration / MD / BPV: 7 of the last 9 recalled cycles · cases Jun 2023, Dec 2025, Jun 2026"

N007 · Tonight we measure bond risk in years, in percentages, and in rupees on an ordinary basic calculator.
> 1 N: goal line "Goal: D → MD → %ΔP → BPV → Portfolio"

## Chapter 1 · Macaulay duration as a balance point

N012 · Picture a wooden plank balanced on a pivot, with cash-flow blocks placed along a three-year timeline. That balance point is Macaulay duration.
> 1 S: chapter title "1 · Macaulay duration" · 2 S: timeline plank Years 1, 2, 3 with pivot underneath

N013 · Macaulay duration is the present-value-weighted average time, in years, taken to recover a bond's purchase price.
> 1 C: names-first card "Macaulay Duration (D): PV-weighted payback time in years" [F1, F2] · 2 B: underline "in years" · then 1 N: "D = balance point (years)" [F1] · 2 G: glow on "years"

N015 · Many officers hear duration and think maturity. Our two three-year bonds settle that confusion immediately.
> 1 S: Bond A (blocks at Yr 1, Yr 2, Yr 3) beside Bond B (single block at Yr 3)

N016 · Bond B pays nothing until year three. All its present value sits at year three, so its balance point is exactly three years.
> 1 N: "Zero-coupon bond: D = Maturity = 3.0000 yrs" [F4]

N017 · Keep this core rule close: duration is always less than or equal to maturity, and equals maturity only for a zero-coupon bond.
> 1 C: rule card "D ≤ Maturity · D = Maturity ONLY for zero-coupon (incl. STRIPS)" [F4, F25]

N018 · If maturity stays the same, does a higher coupon make duration longer or shorter?
> 1 S: question card "Higher coupon → D longer or shorter?" · H: 4 s

N019 · Shorter. Higher coupons send more cash back earlier, pulling the balance point closer to today.
> 1 N: "Higher coupon → shorter D" [F5] · 2 S: pivot slides left on the plank

N019a · Two more levers: a longer maturity lengthens duration, while a higher yield shortens it. And the longer the duration, the bigger the price swing.
> 1 C: card "D ↑ when: maturity ↑ · coupon ↓ · yield ↓ · longer D → bigger price swing" [F29]

N020 · Now compute Bond A's exact duration by the table method: face value one hundred rupees, annual coupon and yield both eight percent.
> 1 S: 4-column table "Year | Cash Flow | PV at 8% | t × PV" · 2 N: "Bond A: FV ₹100, c = 8%, y = 8%, Price = ₹100" · then 1 S: calculator keypad showing "÷ 1.08"

N022 · Year one pays eight rupees. Eight divided by one point zero eight is seven point four one. Weighted by year one, it stays seven point four one.
> 1 S: keys "8 ÷ 1.08 = 7.4074" · 2 N: row 1 "1 | 8 | 7.4074 | 7.4074"

N023 · Year two pays eight again. Divide by one point zero eight twice: six point eight six.
> 1 S: keys "8 ÷ 1.08 ÷ 1.08 = 6.8587" · 2 N: row 2 PV "6.8587"

N023a · Weight it by year two: thirteen point seven two.
> 1 S: keys "6.8587 × 2 = 13.7174" · 2 N: row 2 t×PV "13.7174"

N024 · Year three pays coupon plus principal, one hundred eight rupees. Divide by one point zero eight three times: eighty-five point seven three.
> 1 S: keys "108 ÷ 1.08 ÷ 1.08 ÷ 1.08 = 85.7339" · 2 N: row 3 PV "85.7339"

N025 · Weight it by year three: two hundred fifty-seven point two zero.
> 1 S: keys "85.7339 × 3 = 257.2017" · 2 N: row 3 t×PV "257.2017"

N026 · The present values add to one hundred, the bond price. Adding the three weighted numbers, seven point four one plus thirteen point seven two plus two hundred fifty-seven point two zero, gives two hundred seventy-eight point three three; divide by one hundred.
> 1 S: keys "278.3265 ÷ 100 = 2.7833" · 2 N: "D = 2.7833 years" [F2] · 3 M: map node "Macaulay duration"

N027 · Macaulay duration is two point seven eight years. Bond A's early coupons pulled its pivot in from three years.
> 1 S: pivot at 2.7833 on Bond A plank vs 3.0000 on Bond B plank · then 1 N: "Semi-annual table: divide period duration by 2 → years" [F3, F23]

N027a · Indian dated G-secs pay half-yearly, and exam papers set the table that way too: halve the coupon, halve the yield, and number the half-year periods one, two, three, four.
> 1 C: card "Half-yearly table: coupon ÷ 2 · yield ÷ 2 · periods 1, 2, 3, 4…" [F3, F23]

N027b · Discount and weight each half-year cash flow the same way, divide by price to get duration in half-years, then divide by two for years.
> 1 N: "Σ(t × PV) ÷ price = D in half-years → ÷ 2 = years" [F3]

N027c · That half-yearly table was a five-mark sum in June twenty twenty-three and returned as a case in December twenty twenty-five. We will build one in full shortly.
> 1 C: card "Jun 2023: 5-mark half-yearly table · Dec 2025: case" [F3]


N029 · Two quick checks before we leave the plank. First: what is the Macaulay duration of a five-year zero-coupon STRIP, a stripped government bond with no interim coupons?
> 1 S: pause card "Ch 1 Check · Q1: 5-yr zero-coupon STRIP → D = ?" · H: 4 s

N030 · Five years, because a zero-coupon bond has only one cash flow right at maturity.
> 1 N: "Q1: 5 years ✓" [F4, F25]

N030a · Second: between two five-year bonds paying six percent and nine percent coupons, which has the longer duration?
> 1 S: "Q2: 5-yr 6% vs 5-yr 9% → longer D?" · H: 4 s

N031 · The six percent bond, because a lower coupon pays less cash early and pushes the balance point further out.
> 1 N: "Q2: 6% bond ✓" [F5]

N032 · Hold the plank rule in one line: Macaulay duration is the present-value-weighted balance point in years, always at or below maturity.
> 1 C: summary strip "Ch 1: D = PV-weighted years ≤ Maturity"

## Chapter 2 · Modified duration and percentage price change

N033 · Years are helpful, but Meera's boss asks for risk in percent. Quick check: what was Bond A's Macaulay duration?
> 1 S: chapter title "2 · Modified duration & % price change" · 2 S: blank recall box "Bond A D = ?" · H: 4 s

N034 · Two point seven eight years. The tempting shortcut is to multiply two point seven eight straight by the yield change.
> 1 N: "Bond A D = 2.7833 yrs ✓" · 2 C: misconception card "Wrong: %ΔP = −D × Δy"

N035 · Not quite. First divide Macaulay duration by one plus the periodic yield to get Modified Duration, or MD.
> 1 C: names-first card "Modified Duration: MD = D ÷ (1 + y/n)" [F6, F7] · 2 B: circle "y/n"

N036 · Modified Duration is the approximate percentage change in bond price for a one percent, or one hundred basis point, shift in yield.
> 1 N: "MD ≈ % price change per 1% (100 bps) yield move" [F6, F9]

N037 · Because price and yield sit on opposite ends of a see-saw, percentage price change equals minus Modified Duration times the yield change.
> 1 S: see-saw diagram; formula "%ΔP ≈ −MD × Δy" [F8] · 2 B: box around minus sign

N038 · Bond A pays annually, so divide two point seven eight three three by one point zero eight: Modified Duration is two point five eight.
> 1 S: keys "2.7833 ÷ 1.08 = 2.5771" · 2 N: "Bond A MD = 2.5771" [F7]

N039 · If yield rises one percent, Bond A falls about two point five eight percent, to ninety-seven rupees forty-two paise.
> 1 S: keys "100 − 2.5771 = 97.42" · 2 N: "+100 bps → −2.5771% (≈ ₹97.42)" [F8] · N: "actual price at 9 %: ₹97.47 (duration says ₹97.42; convexity softens the fall)"

N040 · For Bond B, three divided by one point zero eight gives a Modified Duration of two point seven eight.
> 1 S: keys "3 ÷ 1.08 = 2.7778" · 2 N: "Bond B MD = 2.7778 → −2.7778%" · 3 G: glow on "Bond B falls more"

N041 · That settles Meera's opening question: per rupee invested, zero-coupon Bond B falls more, two point seven eight percent versus Bond A's two point five eight percent.
> 1 N: "Opening settled: per ₹ invested, the zero falls more ✓ (−2.78 % vs −2.58 %) · per bond held: B ₹79.38 × 2.78 % ≈ ₹2.21 < A ₹2.58" [F7, F8]

N041a · Watch one distractor: papers often print the coupon right beside the YTM. Only YTM enters Modified Duration; the coupon is bait.
> 1 C: trap card "MD = D ÷ (1 + YTM), never ÷ (1 + coupon)" [F7]

N042 · Now the favourite exam trap: for half-yearly G-secs, always divide the yield by two inside the denominator bracket.
> 1 C: trap card "Wrong: D ÷ (1 + y) | Right: D ÷ (1 + y/2)" [F7, F23]

N043 · Work a guided sum together: a semi-annual G-sec has Macaulay duration four point two years and seven percent YTM.
> 1 S: data card "Semi-annual G-sec · D = 4.20 yrs · YTM = 7.00% · Yield rises 40 bps"

N044 · Half of seven percent is three point five percent, so the denominator is one point zero three five.
> 1 S: keys "0.07 ÷ 2 = 0.035 → 1.035" · 2 N: "1 + y/2 = 1.035"

N045 · Key four point two divided by one point zero three five on your calculator.
> 1 S: keys "4.2 ÷ 1.035 = ?" · H: 8 s

N046 · Four point zero six. Divide by one point zero seven by mistake and you land on three point nine three, the classic trap.
> 1 S: keys "4.2 ÷ 1.035 = 4.0580" · 2 N: "MD = 4.0580 ✓ (not 3.9252)" [F7] · 3 M: map node "Modified duration"

N047 · If yields rise forty basis points, multiply four point zero six by zero point four zero: price falls about one point six two percent.
> 1 S: keys "4.0580 × 0.40 = 1.6232" · 2 N: "%ΔP = −1.6232% (price falls)" [F8] · N: "−1.62 % of price may be written '162 bps of price' (book style)"

N048 · One quick check on our straight see-saw: the real price-yield line curves, a shape called convexity.
> 1 C: card "Convexity: price-yield is curved, not straight" [F10, F11] · N: "MD = first-order measure; convexity = second-order correction"

N049 · Duration works best for small, parallel yield shifts; on large hikes, actual price falls are slightly smaller than duration predicts.
> 1 N: "Small parallel shifts only; convexity softens large drops" [F10, F11]

N049a · And when yields drop sharply, actual price gains are slightly larger than duration predicts. Also remember duration assumes the entire yield curve shifts in parallel, meaning short-term and long-term rates move by the exact same amount.
> 1 N: "Big fall in yield: actual gain > duration estimate · assumes a parallel shift" [F10, F11]

N049b · If the paper gives you a number for convexity, use it. A bond has Modified Duration four point five and convexity thirty, and yields rise one percent. Duration alone says a fall of four and a half percent. Convexity gives a little back: half, times thirty, times zero point zero one, times zero point zero one. That is zero point one five percent. So the fall is four point three five.
> 1 B: calculator "0.5 × 30 × 0.01 × 0.01 = 0.0015 = 0.15 %" · 2 C: "−4.50 % + 0.15 % = −4.35 %"

N049c · The convexity part is always added, whether rates go up or down. It is a friend to the holder of an ordinary bond.
> 1 C: "Convexity: added both ways"

N049d · And one more name, effective duration. Some bonds let the company pay back early. Their cash flows change when rates change, so the plank does not work. There you test the bond: what is the price if yields fall a little, and what is it if they rise a little?
> 1 C: "Bond with a call or put option: use effective duration"

N049e · The price today is a hundred. If yields fall half a percent, it is a hundred and two point one. If they rise half a percent, ninety-eight point one. Take the gap, and divide it by twice the price times the change in yield. What do you get?
> 1 C: "(102.1 − 98.1) ÷ (2 × 100 × 0.005) = ?" · H: 10 s

N049f · Four divided by one. Effective duration is four.
> 1 B: "4.0 ÷ 1.0 = 4"

N050 · Two quick checks. First: Modified Duration is five, and yield falls fifty basis points. Does price rise or fall, and by how much?
> 1 S: pause card "Ch 2 Check · Q1: MD = 5, Δy = −50 bps → %ΔP?" · H: 5 s

N051 · Price rises two point five percent: minus five times minus zero point five equals plus two point five.
> 1 N: "Q1: +2.50% (price rises) ✓" [F8]

N052 · Second: for a semi-annual bond yielding eight percent, what number goes in the denominator of Modified Duration?
> 1 S: "Q2: semi-annual, YTM 8% → denominator?" · H: 4 s

N053 · One point zero four, because half of eight percent is four percent.
> 1 N: "Q2: 1.04 ✓" [F7]

N053a · Keep this habit locked in: always match the Modified Duration denominator to the coupon frequency.
> 1 C: summary strip "Ch 2: MD = D ÷ (1 + y/n); %ΔP ≈ −MD × Δy"

N053b · This one saves you minutes. In June twenty twenty-five the paper gave five-year and six-year bonds at par, paying half-yearly. That is ten or twelve rows of a table. When a bond trades at par, there is a short way.
> 1 S: a long table of ten rows crossed out, beside one short line "At par: a short way"

N053c · Take a five-year bond at par, eight percent, paid half-yearly. Each half-year is four percent. Key in one, and divide by one point zero four, ten times. You get zero point six seven five six.
> 1 B: calculator "1 ÷ 1.04, ten times = 0.6756"

N053d · Take that away from one, and divide by zero point zero four. Eight point one one. Those are half-years, so what is it in years?
> 1 B: calculator "1 − 0.6756 = 0.3244 · ÷ 0.04 = 8.11 half-years" · 2 C: "In years = ?" · H: 6 s

N053e · Four point zero six. And look at what you have. This is already the Modified Duration, with no table and no second division.
> 1 C: "Modified Duration 4.06" · 2 C: "Bond at par: MD = (1 − discount factor) ÷ half-year yield ÷ 2"

N053f · Use it only when the coupon and the yield are the same, because only then is the bond at par.
> 1 N: "Only at par: coupon = yield"

## Chapter 3 · BPV and PV01

N054 · Now translate percentages into rupees. Quick bridge: Modified Duration measures price change for a move of how many basis points?
> 1 S: chapter title "3 · BPV / PV01" · 2 S: blank recall box "MD = % change per ? bps" · H: 4 s

N055 · One hundred basis points, or one percent. On a trading desk, however, Meera loses rupees, not percentages.
> 1 N: "100 bps = 1% ✓" [F6]

N056 · So desks use Basis Point Value, BPV, also called PV zero one: the rupee change in bond or portfolio value for a one basis point move in yield.
> 1 C: names-first card "BPV / PV01: rupee value change for 1 bps (0.01%) yield move" [F12, F13]

N057 · Because one basis point is one hundredth of one percent, BPV equals market value times Modified Duration times zero point zero zero zero one.
> 1 N: "BPV = Market Value × MD × 0.0001" [F14] · 2 B: underline "0.0001"

N058 · Handy desk shortcut: for every one crore rupees of market value, BPV is simply one thousand rupees times Modified Duration.
> 1 N: "Per ₹1 crore: BPV = ₹1,000 × MD" [F14]

N058a · For a single bond, always multiply the bond's market price, never its face value, by Modified Duration and zero point zero zero zero one.
> 1 N: "One bond: BPV = market price × MD × 0.0001 (not face value)" [F14]

N059 · Your turn. Hit Think it through; the pause button is yours. Meera holds one crore rupees market value of a bond with Modified Duration four point five.
> 1 S: your-turn card "MV = ₹1 crore · MD = 4.50"

N059a · Find its BPV and the rupee loss if yields rise twenty-five basis points.
> 1 S: add "Δy = +25 bps · Find BPV & loss" · H: 15 s

N060 · One crore times four point five times zero point zero zero zero one gives four thousand five hundred rupees per basis point.
> 1 S: keys "10000000 × 4.5 × 0.0001 = 4500" · 2 N: "BPV = ₹4,500.00 ✓" [F14]

N061 · Multiply four thousand five hundred by twenty-five basis points: one lakh twelve thousand five hundred rupees lost.
> 1 S: keys "4500 × 25 = 112500" · 2 N: "Loss (+25 bps) = ₹1,12,500.00 ✓" [F14] · 3 M: map node "BPV / PV01"

N061a · Papers also reverse this. In June twenty twenty-five, a book lost twenty-five thousand rupees when yields rose zero point two five percent. What was its BPV?
> 1 C: card "Jun 2025: loss ₹25,000 · yield +0.25% · BPV = ?" [F14] · H: 6 s

N061b · Zero point two five percent is twenty-five basis points, not zero point two five. Divide twenty-five thousand by twenty-five: one thousand rupees per basis point.
> 1 N: "0.25% = 25 bps · 25,000 ÷ 25 = ₹1,000 per bp ✓" [F14]

N062 · Watch the commonest slip: dropping one zero and multiplying by zero point zero zero one makes your answer ten times too large.
> 1 C: error-analysis note "0.0001 = 0.01% (1 bps), not 0.001 (10 bps)" [F12]

N063a · Older notes still cite RBI's old regulatory cap limiting gross PV zero one on rupee derivatives to zero point two five percent of net worth.
> 1 C: trap card "Rule update · 19 Oct 2026: gross PV01 ≤ 0.25 % of net worth (non-option rupee derivatives) ✗ deleted" [F17]

N064 · RBI deleted that cap on nineteenth October twenty twenty-six. PV zero one stays a core risk metric, now governed by each bank's Board-approved limits.
> 1 N: "RBI/2026-27/294 (19 Oct 2026): para 37 deleted" [F18] · then 1 N: "Internal Board limits stay; 0.25% cap gone" [F16, F18]

N066 · Quick check on BPV. Two desks have BPVs of twenty thousand and forty thousand rupees, and rates rise ten basis points. Which desk loses more?
> 1 S: pause card "Ch 3 Check · Q1: Desk BPV ₹20,000 vs ₹40,000 · rates +10 bps → which loses more?" · H: 4 s

N066a · The forty-thousand desk loses four lakh rupees against two lakh. Now, does RBI's zero point two five percent PV zero one cap still apply on thirty-first December twenty twenty-six?
> 1 S: add "Q2: 0.25% cap on 31 Dec 2026?" · H: 4 s

N067 · No. RBI deleted that cap on nineteenth October twenty twenty-six.
> 1 N: "Q1: ₹40,000 desk loses ₹4,00,000 vs ₹2,00,000 ✓ · higher BPV = more rupees per bp" [F14, F15]

## Chapter 4 · Portfolio duration and desk case

N068 · Now scale up from one bond to a whole portfolio. Quick warm-up: a one-crore bond with Modified Duration six has what BPV?
> 1 S: chapter title "4 · Portfolio duration & case" · 2 S: recall box "₹1 cr, MD 6 → BPV = ?" · H: 4 s

N069 · Six thousand rupees. Now scale up to the Modified Duration of an entire bond portfolio.
> 1 N: "₹6,000 ✓" · 2 S: portfolio box with 3 bonds

N070 · Portfolio Modified Duration is the market-value-weighted average of each bond's Modified Duration, never a plain average.
> 1 C: rule card "Portfolio MD = Σ (weight × MD) · weighted by Market Value" [F19] · 2 B: underline "Market Value"

N071 · And portfolio BPV is simply the sum of each individual bond's BPV, which doubles as a built-in check.
> 1 N: "Portfolio BPV = Σ individual BPVs" [F14, F19]

N072 · Walk through a five-part exam case on Meera's ten-crore G-sec desk. Bond X is five crore with MD two point four.
> 1 S: case table "Desk total ₹10 cr · X: ₹5 cr, MD 2.40 · Y: ₹3 cr, MD 5.00 · Z: ₹2 cr, MD 8.00"

N073 · Bond Y is three crore with MD five, and Bond Z is two crore with MD eight. Step one is already on the board: their weights out of ten crore are zero point five, zero point three, and zero point two.
> 1 S: "Case Q1: weights" · N: "Q1: weights 0.50 · 0.30 · 0.20 ✓"

N075 · Step two: compute portfolio Modified Duration by multiplying each weight by its MD and adding. Press it through yourself first, and pause me if you're mid-way.
> 1 S: "Case Q2: Portfolio MD = ?" · H: 12 s

N076 · Four point three. Zero point five times two point four is one point two, and zero point three times five is one point five.
> 1 S: keys "0.5 × 2.4 = 1.20 · 0.3 × 5 = 1.50"

N076a · Add zero point two times eight, one point six, and total portfolio Modified Duration is four point three.
> 1 S: keys "1.20 + 1.50 + 1.60 = 4.30" · 2 N: "Q2: Portfolio MD = 4.3000 ✓" [F19]

N077 · Step three: compute ten crore times four point three times zero point zero zero zero one. What is portfolio BPV?
> 1 S: "Case Q3: Portfolio BPV = ?" · H: 10 s

N078 · Forty-three thousand rupees per basis point. Double-check by summing each bond's BPV: twelve thousand plus fifteen thousand plus sixteen thousand also equals forty-three thousand.
> 1 S: keys "12000 + 15000 + 16000 = 43000" · 2 N: "Q3: Portfolio BPV = ₹43,000.00 ✓" [F14, F19]

N079 · Step four: if yields jump thirty basis points across the curve, what is the approximate rupee loss?
> 1 S: "Case Q4: Loss for +30 bps?" · H: 5 s

N080 · Twelve lakh ninety thousand rupees: forty-three thousand times thirty.
> 1 S: keys "43000 × 30 = 1290000" · 2 N: "Q4: Loss = ₹12,90,000.00 ✓" [F14]

N081 · Step five has a twist in the portfolio: Meera swaps Bond Z for a ninety-one-day Treasury Bill with MD zero point two five. What is the new portfolio Modified Duration?
> 1 S: "Case Q5: Swap Z (MD 8.00) → T-bill (MD 0.25) · New MD?" · H: 8 s

N082 · Two point seven five: Bond X keeps one point two, Bond Y keeps one point five, and the new Treasury Bill adds zero point two times zero point two five, which is zero point zero five.
> 1 S: keys "1.20 + 1.50 + 0.05 = 2.75" · 2 N: "Q5: New MD = 2.7500 ✓" [F19] · 3 M: map node "Portfolio duration"

N082a · One practical use: to immunise a two-year holding period, meaning shield your return against rate swings over those two years, keep portfolio duration matched at two years and rebalance as time passes.
> 1 C: card "Immunisation: portfolio duration = holding period · rebalance as time passes" [F26, F30]

N083 · That is how desks trim risk ahead of a rate hike. RBI's market-risk capital framework builds on this exact Modified Duration logic, which we cover in our investment-buckets class ahead.
> 1 N: "Duration method: 15 time bands · 3 zones · yield shifts 0.6–1.0 pp · 5 % vertical disallowance · today Capital Adequacy Directions 2025 Ch IV Sec D · from 1 Apr 2027 Market Risk Directions 2026 paras 47–50" [F21]

N083a · Now build that promised half-yearly table. Meera holds five crore rupees face value of a two-year G-sec, eight percent coupon paid half-yearly, priced to yield six percent.
> 1 S: case board "Meera · ₹5 cr FV · 2-yr G-sec · 8% half-yearly · YTM 6%" [F3, F23]

N083b · Step one: per hundred, the half-year coupon is four rupees, the half-year yield is three percent, and there are four periods. Discount each cash flow by one point zero three. Pause if you need a calculator: what is the bond price?
> 1 N: "Per 100: coupon 4 · y 3% · 4 periods · keys 4 ÷ 1.03 = (÷ 1.03 again…) · price?" [F3] · H: 15 s

N083c · Three point eight eight, three point seven seven, three point six six, and ninety-two point four zero for the final one hundred four. Total price is one hundred three rupees seventy-two paise.
> 1 N: "3.88 + 3.77 + 3.66 + 92.40 = 103.72 ✓" [F3]

N083d · Step two: multiply those four present values by one, two, three, and four, add them, divide by price, then divide by two. What is Macaulay duration in years? Run the keys once on your own; I can wait if you pause.
> 1 N: "× 1, 2, 3, 4 · add · ÷ price · ÷ 2 = ?" [F3] · H: 15 s

N083e · The four weighted pieces are three point eight eight, seven point five four, ten point nine eight, and three hundred sixty-nine point six one, adding to three hundred ninety-two. Divided by one hundred three point seven two gives three point seven eight half-years, or one point eight nine years.
> 1 N: "≈ 392 ÷ 103.72 = 3.78 half-years = 1.89 y ✓" [F3]

N083f · Step three: for Modified Duration, which number divides one point eight nine?
> 1 N: "MD = 1.89 ÷ ?" [F7] · H: 4 s

N083g · One point zero three, half the annual yield, giving Modified Duration one point eight three. Dividing by one point zero six gives one point seven eight, the trap answer.
> 1 N: "÷ 1.03 = 1.83 ✓ · ÷ 1.06 = 1.78 ✗" [F7]

N083h · Step four: find BPV on her five-crore lot and the loss for a forty-basis-point hike, using market value rather than face value. Stop the video here if you'd like to press the keys yourself.
> 1 N: "BPV on the lot? loss at +40 bps?" [F14] · H: 12 s

N083i · Five crore times one hundred three point seven two over one hundred gives a market value of about five crore nineteen lakh rupees. Multiply by one point eight three and zero point zero zero zero one: about nine thousand five hundred rupees per basis point, so forty basis points cost about three lakh eighty thousand rupees.
> 1 N: "MV ≈ ₹5.19 cr × 1.83 × 0.0001 ≈ ₹9,500 per bp · × 40 ≈ ₹3.8 lakh" [F14]

N083j · Six questions shaped like the ones IIBF has set. Question one, no options: a bond book drops thirty-six thousand rupees when yields rise zero point two zero percent. What is its BPV?
> 1 S: board "Past-exam round" · 2 N: "Loss ₹36,000 · yield +0.20% · BPV = ?" [F14] · H: 8 s

N083k · One thousand eight hundred rupees: zero point two zero percent is twenty basis points, and thirty-six thousand divided by twenty is one thousand eight hundred.
> 1 N: "20 bps · 36,000 ÷ 20 = ₹1,800 ✓" [F14]

N083l · Question two, no options: an annual bond has a nine percent coupon, ten percent YTM, and Macaulay duration four point four years. What is its Modified Duration?
> 1 N: "Annual · coupon 9% · YTM 10% · D 4.4 · MD = ?" [F7] · H: 8 s

N083m · Four. Four point four divided by one point one zero, ignoring the nine percent coupon distractor.
> 1 N: "4.4 ÷ 1.10 = 4 ✓ (coupon = distractor)" [F7]

N083n · Question three, three statements. One: a zero-coupon bond's duration equals its maturity. Two: a higher coupon gives a longer duration. Three: a coupon bond's duration can exceed its maturity. Which statements are correct?
> 1 N: "1 zero: D = maturity · 2 higher coupon → longer D · 3 coupon bond D > maturity" [F4, F5] · H: 6 s

N083o · Only statement one. A higher coupon shortens duration, and a coupon bond's duration always stays below maturity.
> 1 N: "Only 1 ✓" [F4, F5]

N083p · Question four, no options: a single bond has face value one thousand rupees, market price nine hundred fifty rupees, and Modified Duration four. What is its BPV?
> 1 N: "FV 1,000 · price 950 · MD 4 · BPV = ?" [F14] · H: 10 s

N083q · Thirty-eight paise: nine hundred fifty market price times four times zero point zero zero zero one.
> 1 N: "950 × 4 × 0.0001 = ₹0.38 ✓" [F14]

N083r · Question five, mini-case: a half-yearly G-sec has Macaulay duration five point two zero years and yields eight percent. If yields fall twenty-five basis points, what is the approximate percentage price change? Take the time you need on the calculator, and pause me if it helps.
> 1 N: "Half-yearly · D 5.20 · YTM 8% · yield −25 bps · price?" [F7] · H: 12 s

N083s · A rise of one point two five percent: five point two zero divided by one point zero four is five, times zero point two five percent.
> 1 N: "5.20 ÷ 1.04 = 5 × 0.25% = +1.25% ✓" [F7]

N083t · Question six: a desk holds six crore rupees of a bond with MD three and four crore rupees with MD five point five. What is portfolio Modified Duration? Work it on your own first; the pause button is yours.
> 1 N: "₹6 cr @ MD 3 · ₹4 cr @ MD 5.5 · portfolio MD?" [F19] · H: 10 s

N083u · Four. Zero point six times three is one point eight, plus zero point four times five point five, two point two. The plain average four point two five is the trap.
> 1 N: "0.6 × 3 + 0.4 × 5.5 = 4 ✓ · plain average 4.25 ✗" [F19]

## Close

N087 · All four risk tools now sit together: Macaulay duration in years, Modified Duration in percent with frequency matched, BPV in rupees on market value, and weighted portfolio duration.
> 1 S: full branch 6 revealed "Bonds: duration · MD · BPV · portfolio MD" · 2 C: "You can now (C5.3): D, MD, %ΔP, BPV, Portfolio MD, immunisation"

N087a · Value at Risk belongs to the risk module, and full balance-sheet duration gap waits for Module D.
> 1 C: scope card "VaR: done in the risk module (B09) · duration gap → Module D (D06)"

N088 · One practice sum before next time: a ten-crore bond has Modified Duration four point five, and yields rise ten basis points. Find its BPV and rupee loss.
> 1 C: homework card "Homework: ₹10 cr bond, MD 4.5, +10 bps → BPV & loss?"

N089 · And carry this teaser into next class: a dealer's position is two crore rupees down by noon, and we will see who stops him and at what limit.
> 1 S: preview card "Next class: ₹2 cr down by noon · who stops the dealer, at what number?"

N090 · That measures bond risk in years, percent, and rupees. Take a quiet break, and bring that BPV and rupee loss to the next class on OfficerOS.
> 1 S: closing card; map holds 3 s · H: 3 s
