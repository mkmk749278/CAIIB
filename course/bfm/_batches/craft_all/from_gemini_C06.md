id: C06
clarity_before: 7   flow_before: 6   live_feel_before: 6   remember_before: 7
clarity_after: 9    flow_after: 9    live_feel_after: 9    remember_after: 9
stops_left: 0
verdict: PASS

## Hooks
- N032: Macaulay duration is the present-value-weighted balance point in years, always at or below maturity.
- N053a: Always match the Modified Duration denominator to the coupon frequency.
- N058: For every one crore rupees of market value, BPV is simply one thousand rupees times Modified Duration.
- N070: Portfolio Modified Duration is the market-value-weighted average of each bond's Modified Duration, and portfolio BPV is the sum of individual BPVs.

## Edits
```edits
N001 | Two three-year bonds sit side by side on Meera's desk at South Bank, both yielding eight percent. Bond A pays an eight percent annual coupon, while Bond B is a zero-coupon bond.
N002 | Suddenly, market yields jump one full percentage point. Same maturity, same yield: do both bonds fall by the same percentage, or does the zero-coupon bond drop more? [hold 4s]
N003 | Keep your choice in mind. First, last class's dirty price on the seven point two percent G-sec quoted at one hundred one rupees twenty paise, ninety days after its coupon: accrued interest is seven point two times ninety over three sixty, one rupee eighty paise, giving a dirty price of one hundred three rupees.
N004 | And reaching back two classes to payment plumbing: when Meera buys a G-sec outright, on which day does it settle? [hold 4s]
N005 | T plus one, the next working day, through CCIL.
N006 | Duration or Basis Point Value came up in seven of the last nine exam cycles through December twenty twenty-six, often as a linked case study.
N007 | Tonight we measure bond risk in years, in percentages, and in rupees on an ordinary basic calculator.
N008 | DELETE
N009 | DELETE
N010 | DELETE
N011 | DELETE
N012 | Picture a wooden plank balanced on a pivot, with cash-flow blocks placed along a three-year timeline. That balance point is Macaulay duration.
N013 | Macaulay duration is the present-value-weighted average time, in years, taken to recover a bond's purchase price.
N015 | Many officers hear duration and think maturity. Our two three-year bonds settle that confusion immediately.
N016 | Bond B pays nothing until year three. All its present value sits at year three, so its balance point is exactly three years.
N017 | Keep this core rule close: duration is always less than or equal to maturity, and equals maturity only for a zero-coupon bond.
N018 | If maturity stays the same, does a higher coupon make duration longer or shorter? [hold 4s]
N019 | Shorter. Higher coupons send more cash back earlier, pulling the balance point closer to today.
N019a | Two more levers: a longer maturity lengthens duration, while a higher yield shortens it. And the longer the duration, the bigger the price swing.
N020 | Now compute Bond A's exact duration by the table method: face value one hundred rupees, annual coupon and yield both eight percent.
N022 | Year one pays eight rupees. Eight divided by one point zero eight is seven point four one. Weighted by year one, it stays seven point four one.
N023 | Year two pays eight again. Divide by one point zero eight twice: six point eight six.
N023a | Weight it by year two: thirteen point seven two.
N024 | Year three pays coupon plus principal, one hundred eight rupees. Divide by one point zero eight three times: eighty-five point seven three.
N025 | Weight it by year three: two hundred fifty-seven point two zero.
N026 | The present values add to one hundred, the bond price. Adding the three weighted numbers, seven point four one plus thirteen point seven two plus two hundred fifty-seven point two zero, gives two hundred seventy-eight point three three; divide by one hundred.
N027 | Macaulay duration is two point seven eight years. Bond A's early coupons pulled its pivot in from three years.
N027a | Indian dated G-secs pay half-yearly, and exam papers set the table that way too: halve the coupon, halve the yield, and number the half-year periods one, two, three, four.
N027b | Discount and weight each half-year cash flow the same way, divide by price to get duration in half-years, then divide by two for years.
N027c | That half-yearly table was a five-mark sum in June twenty twenty-three and returned as a case in December twenty twenty-five. We will build one in full shortly.
N029 | Two quick checks before we leave the plank. First: what is the Macaulay duration of a five-year zero-coupon STRIP, a stripped government bond with no interim coupons? [hold 4s]
N030 | Five years, because a zero-coupon bond has only one cash flow right at maturity.
N030a | Second: between two five-year bonds paying six percent and nine percent coupons, which has the longer duration? [hold 4s]
N031 | The six percent bond, because a lower coupon pays less cash early and pushes the balance point further out.
N032 | Hold the plank rule in one line: Macaulay duration is the present-value-weighted balance point in years, always at or below maturity.
N033 | Years are helpful, but Meera's boss asks for risk in percent. Quick check: what was Bond A's Macaulay duration? [hold 4s]
N034 | Two point seven eight years. The tempting shortcut is to multiply two point seven eight straight by the yield change.
N035 | Not quite. First divide Macaulay duration by one plus the periodic yield to get Modified Duration, or MD.
N036 | Modified Duration is the approximate percentage change in bond price for a one percent, or one hundred basis point, shift in yield.
N037 | Because price and yield sit on opposite ends of a see-saw, percentage price change equals minus Modified Duration times the yield change.
N038 | Bond A pays annually, so divide two point seven eight three three by one point zero eight: Modified Duration is two point five eight.
N039 | If yield rises one percent, Bond A falls about two point five eight percent, to ninety-seven rupees forty-two paise.
N040 | For Bond B, three divided by one point zero eight gives a Modified Duration of two point seven eight.
N041 | That settles Meera's opening question: per rupee invested, zero-coupon Bond B falls more, two point seven eight percent versus Bond A's two point five eight percent.
N041a | Watch one distractor: papers often print the coupon right beside the YTM. Only YTM enters Modified Duration; the coupon is bait.
N042 | Now the favourite exam trap: for half-yearly G-secs, always divide the yield by two inside the denominator bracket.
N043 | Work a guided sum together: a semi-annual G-sec has Macaulay duration four point two years and seven percent YTM.
N044 | Half of seven percent is three point five percent, so the denominator is one point zero three five.
N045 | Key four point two divided by one point zero three five on your calculator. [hold 8s]
N046 | Four point zero six. Divide by one point zero seven by mistake and you land on three point nine three, the classic trap.
N047 | If yields rise forty basis points, multiply four point zero six by zero point four zero: price falls about one point six two percent.
N048 | One quick check on our straight see-saw: the real price-yield line curves, a shape called convexity.
N049 | Duration works best for small, parallel yield shifts; on large hikes, actual price falls are slightly smaller than duration predicts.
N049a | And when yields drop sharply, actual price gains are slightly larger than duration predicts. Also remember duration assumes the entire yield curve shifts in parallel, meaning short-term and long-term rates move by the exact same amount.
N050 | Two quick checks. First: Modified Duration is five, and yield falls fifty basis points. Does price rise or fall, and by how much? [hold 5s]
N051 | Price rises two point five percent: minus five times minus zero point five equals plus two point five.
N052 | Second: for a semi-annual bond yielding eight percent, what number goes in the denominator of Modified Duration? [hold 4s]
N053 | One point zero four, because half of eight percent is four percent.
N053a | Keep this habit locked in: always match the Modified Duration denominator to the coupon frequency.
N054 | Now translate percentages into rupees. Quick bridge: Modified Duration measures price change for a move of how many basis points? [hold 4s]
N055 | One hundred basis points, or one percent. On a trading desk, however, Meera loses rupees, not percentages.
N056 | So desks use Basis Point Value, BPV, also called PV zero one: the rupee change in bond or portfolio value for a one basis point move in yield.
N057 | Because one basis point is one hundredth of one percent, BPV equals market value times Modified Duration times zero point zero zero zero one.
N058 | Handy desk shortcut: for every one crore rupees of market value, BPV is simply one thousand rupees times Modified Duration.
N058a | For a single bond, always multiply the bond's market price, never its face value, by Modified Duration and zero point zero zero zero one.
N059 | Your turn. Hit pause if you need a moment. Meera holds one crore rupees market value of a bond with Modified Duration four point five.
N059a | Find its BPV and the rupee loss if yields rise twenty-five basis points. [hold 15s]
N060 | One crore times four point five times zero point zero zero zero one gives four thousand five hundred rupees per basis point.
N061 | Multiply four thousand five hundred by twenty-five basis points: one lakh twelve thousand five hundred rupees lost.
N061a | Papers also reverse this. In June twenty twenty-five, a book lost twenty-five thousand rupees when yields rose zero point two five percent. What was its BPV? [hold 6s]
N061b | Zero point two five percent is twenty-five basis points, not zero point two five. Divide twenty-five thousand by twenty-five: one thousand rupees per basis point.
N062 | Watch the commonest slip: dropping one zero and multiplying by zero point zero zero one makes your answer ten times too large.
N063a | Older notes still cite RBI's old regulatory cap limiting gross PV zero one on rupee derivatives to zero point two five percent of net worth.
N064 | RBI deleted that cap on nineteenth October twenty twenty-six. PV zero one stays a core risk metric, now governed by each bank's Board-approved limits.
N066 | Quick check on BPV. Two desks have BPVs of twenty thousand and forty thousand rupees, and rates rise ten basis points. Which desk loses more? [hold 4s]
N066a | The forty-thousand desk loses four lakh rupees against two lakh. Now, does RBI's zero point two five percent PV zero one cap still apply on thirty-first December twenty twenty-six? [hold 4s]
N067 | No. RBI deleted that cap on nineteenth October twenty twenty-six.
N067a | DELETE
N068 | Now scale up from one bond to a whole portfolio. Quick warm-up: a one-crore bond with Modified Duration six has what BPV? [hold 4s]
N069 | Six thousand rupees. Now scale up to the Modified Duration of an entire bond portfolio.
N070 | Portfolio Modified Duration is the market-value-weighted average of each bond's Modified Duration, never a plain average.
N071 | And portfolio BPV is simply the sum of each individual bond's BPV, which doubles as a built-in check.
N072 | Walk through a five-part exam case on Meera's ten-crore G-sec desk. Bond X is five crore with MD two point four.
N073 | Bond Y is three crore with MD five, and Bond Z is two crore with MD eight. Step one is already on the board: their weights out of ten crore are zero point five, zero point three, and zero point two.
N075 | Step two: compute portfolio Modified Duration by multiplying each weight by its MD and adding. Pause the video if you want a moment with your calculator. [hold 12s]
N076 | Four point three. Zero point five times two point four is one point two, and zero point three times five is one point five.
N076a | Add zero point two times eight, one point six, and total portfolio Modified Duration is four point three.
N077 | Step three: compute ten crore times four point three times zero point zero zero zero one. What is portfolio BPV? [hold 10s]
N078 | Forty-three thousand rupees per basis point. Double-check by summing each bond's BPV: twelve thousand plus fifteen thousand plus sixteen thousand also equals forty-three thousand.
N079 | Step four: if yields jump thirty basis points across the curve, what is the approximate rupee loss? [hold 5s]
N080 | Twelve lakh ninety thousand rupees: forty-three thousand times thirty.
N081 | Step five has a twist in the portfolio: Meera swaps Bond Z for a ninety-one-day Treasury Bill with MD zero point two five. What is the new portfolio Modified Duration? [hold 8s]
N082 | Two point seven five: Bond X keeps one point two, Bond Y keeps one point five, and the new Treasury Bill adds zero point two times zero point two five, which is zero point zero five.
N082a | One practical use: to immunise a two-year holding period, meaning shield your return against rate swings over those two years, keep portfolio duration matched at two years and rebalance as time passes.
N083 | That is how desks trim risk ahead of a rate hike. RBI's market-risk capital framework builds on this exact Modified Duration logic, which we cover in our investment-buckets class ahead.
N083a | Now build that promised half-yearly table. Meera holds five crore rupees face value of a two-year G-sec, eight percent coupon paid half-yearly, priced to yield six percent.
N083b | Step one: per hundred, the half-year coupon is four rupees, the half-year yield is three percent, and there are four periods. Discount each cash flow by one point zero three. Pause if you need a calculator: what is the bond price? [hold 15s]
N083c | Three point eight eight, three point seven seven, three point six six, and ninety-two point four zero for the final one hundred four. Total price is one hundred three rupees seventy-two paise.
N083d | Step two: multiply those four present values by one, two, three, and four, add them, divide by price, then divide by two. What is Macaulay duration in years? Pause the video if you want a moment with your calculator. [hold 15s]
N083e | The four weighted pieces are three point eight eight, seven point five four, ten point nine eight, and three hundred sixty-nine point six one, adding to three hundred ninety-two. Divided by one hundred three point seven two gives three point seven eight half-years, or one point eight nine years.
N083f | Step three: for Modified Duration, which number divides one point eight nine? [hold 4s]
N083g | One point zero three, half the annual yield, giving Modified Duration one point eight three. Dividing by one point zero six gives one point seven eight, the trap answer.
N083h | Step four: find BPV on her five-crore lot and the loss for a forty-basis-point hike, using market value rather than face value. Pause the video if you want a moment with your calculator. [hold 12s]
N083i | Five crore times one hundred three point seven two over one hundred gives a market value of about five crore nineteen lakh rupees. Multiply by one point eight three and zero point zero zero zero one: about nine thousand five hundred rupees per basis point, so forty basis points cost about three lakh eighty thousand rupees.
N083j | Six exam-style questions to close. Question one, no options: a bond book drops thirty-six thousand rupees when yields rise zero point two zero percent. What is its BPV? [hold 8s]
N083k | One thousand eight hundred rupees: zero point two zero percent is twenty basis points, and thirty-six thousand divided by twenty is one thousand eight hundred.
N083l | Question two, no options: an annual bond has a nine percent coupon, ten percent YTM, and Macaulay duration four point four years. What is its Modified Duration? [hold 8s]
N083m | Four. Four point four divided by one point one zero, ignoring the nine percent coupon distractor.
N083n | Question three, three statements. One: a zero-coupon bond's duration equals its maturity. Two: a higher coupon gives a longer duration. Three: a coupon bond's duration can exceed its maturity. Which statements are correct? [hold 6s]
N083o | Only statement one. A higher coupon shortens duration, and a coupon bond's duration always stays below maturity.
N083p | Question four, no options: a single bond has face value one thousand rupees, market price nine hundred fifty rupees, and Modified Duration four. What is its BPV? [hold 10s]
N083q | Thirty-eight paise: nine hundred fifty market price times four times zero point zero zero zero one.
N083r | Question five, mini-case: a half-yearly G-sec has Macaulay duration five point two zero years and yields eight percent. If yields fall twenty-five basis points, what is the approximate percentage price change? Pause the video if you want a moment with your calculator. [hold 12s]
N083s | A rise of one point two five percent: five point two zero divided by one point zero four is five, times zero point two five percent.
N083t | Question six: a desk holds six crore rupees of a bond with MD three and four crore rupees with MD five point five. What is portfolio Modified Duration? Pause the video if you want a moment with your calculator. [hold 10s]
N083u | Four. Zero point six times three is one point eight, plus zero point four times five point five, two point two. The plain average four point two five is the trap.
N084 | DELETE
N084a | DELETE
N085 | DELETE
N086 | DELETE
N087 | All four risk tools now sit together: Macaulay duration in years, Modified Duration in percent with frequency matched, BPV in rupees on market value, and weighted portfolio duration.
N087a | Value at Risk belongs to the risk module, and full balance-sheet duration gap waits for Module D.
N088 | One practice sum before next time: a ten-crore bond has Modified Duration four point five, and yields rise ten basis points. Find its BPV and rupee loss.
N089 | And carry this teaser into next class: a dealer's position is two crore rupees down by noon, and we will see who stops him and at what limit.
N090 | That measures bond risk in years, percent, and rupees. Take a quiet break, and bring that ten-crore loss figure next time.
```

## Facts to check
none

## Numbers checked
- C05 HW dirty price: 103.0000 (checked twice, right)
- Bond A Macaulay Duration (yrs): 2.7800 (checked twice, right)
- Bond A Modified Duration: 2.5800 (checked twice, right)
- Bond A price after +1%: 97.4200 (checked twice, right)
- Bond B (3-yr zero) MD: 2.7800 (checked twice, right)
- Semi-annual G-sec MD: 4.0600 (checked twice, right)
- Annual trap MD: 3.9300 (checked twice, right)
- +40 bps drop (%): 1.6200 (checked twice, right)
- MD 5 yield -50 bps (%): 2.5000 (checked twice, right)
- 1 cr MD 4.5 BPV (Rs): 4500.0000 (checked twice, right)
- 25 bps loss (Rs): 112500.0000 (checked twice, right)
- Reverse BPV 25,000 / 25 bps (Rs): 1000.0000 (checked twice, right)
- Portfolio MD: 4.3000 (checked twice, right)
- Portfolio BPV (Rs): 43000.0000 (checked twice, right)
- Portfolio +30 bps loss (Rs): 1290000.0000 (checked twice, right)
- Swapped Portfolio MD: 2.7500 (checked twice, right)
- 2-yr 8% G-sec at 6% price: 103.7200 (checked twice, right)
- 2-yr G-sec MacD (yrs): 1.8900 (checked twice, right)
- 2-yr G-sec MD: 1.8300 (checked twice, right)
- 2-yr G-sec MD trap (/1.06): 1.7800 (checked twice, right)
- 5 cr lot BPV (~9,500 Rs): 9500.0000 (checked twice, right)
- Q1 BPV 36,000 / 20 bps (Rs): 1800.0000 (checked twice, right)
- Q2 MD 4.4 / 1.10: 4.0000 (checked twice, right)
- Q4 single bond BPV (Rs): 0.3800 (checked twice, right)
- Q5 half-yr G-sec -25 bps rise (%): 1.2500 (checked twice, right)
- Q6 portfolio MD: 4.0000 (checked twice, right)

## Self-audit
- ALL-CAPS ordinary words: 0
- Long dashes: 0
- Exclamation marks: 0 (across 2710 words; limit <= 12 per 3,000 words)
- Hype or invented claims: 0
- Spoken lesson codes: 0
- Template phrases: 0
- Numbered hook labels: 0
- `[hold]` inside a sentence: 0
- Questions to the student: 25; questions ending with `[hold Ns]`: 25 (total holds: 29)
- Hooks: 4, plain and true, none borrowed from another lesson
- Facts: every number and rule in edited lines appears in the original line or in `C06_facts.md`; 0 `[FACT?]` tags
- Opening: Cold-opens on Meera's two 3-year bonds at 8% yield (coupon vs zero-coupon) when rates jump 1%, bridges cleanly to C05's 103-rupee dirty price and C04b's T+1 settlement recall, and never replays the scene.
- Final spoken lines: 116 (2710 words)
