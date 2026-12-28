# B03 · "Statistics on a basic calculator" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**

- **c2 (2026-12-14)**: file renamed `script_class.md`; sameness pass (template slots rewritten as lesson transitions, no fact or number changed). Never reviewed before: the Module B batch-1 content review covers the whole script; then the past-question pass.
- **c3 (2026-12-14)**: past-question pass pastqB1 (Gemini audit, every edit checked by Claude): probability-weighted mean and variance N045a–i [F19], C-V and scaling exam mentions and traps (N055a–b, N085a–b), variance-vs-S-D trap N032a–b, volatility defined N071a–b, a branch case N092a–l just before the round, seven recent-paper questions N098a–n (twelve in all). Dropped: an unsourced "sensitivity × instability" definition of volatility and a round statement that repeated the N090 check. Case and round sums checked by hand twice (Alpha 20/25/5, Beta 25/49/7, Gamma 12, C-V 0.25/0.28/0.30; 3 % → 9 %; 10 % / 24; 0.8 %; 14 %; 0.33 vs 0.40; 93.2).
- **LOCKED c3.1 (2026-12-14)**: `_batches/review_pastqB1.md` (0 H / 3 M / 6 L) fixed: N098f keys one product at a time (basic calculator works left to right); N003 "seven of the last eight cycles", December 2026 five-mark cases; round Q4 (68 % range) and Q11 (same mean, compare S-D) replaced; L1–L6 done (`check_b03.py` now covers every c3 sum; template "some of you / others" lines rewritten; C-V short form; Basel 1996 past tense; N085b wording; N012 no longer gives the answers).

- **Syllabus**: B4.3 (the measurement part; VaR itself in B09 and B09b); prepares C5.3. **Facts**:
  `research/bfm/facts/B4.3_B03.md`; rows cited as [F12]. Every sum is in `numericals.md` and checked two ways by
  `check_b03.py` (N1–N8).
- **Rule version (opening card)**: "Standard statistics · Basel market-risk amendment 1996, B.4 (square root of time)
  · RBI Guidance Note on Market Risk Management (2025)".
- **Method**: `research/pedagogy/teaching_method.md`: worked example, then faded, then the learner's own try; key
  presses spoken and shown; an error-analysis line for the commonest wrong answer; four chapters with recall
  openers; mixed round; map from memory.
- **Money**: rupees (the branch cash story, in thousands of rupees) and percentages (returns, volatility). All data
  illustrative and labelled so.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √, 12 digits). No memory keys are assumed: running
  totals are written in the notebook table. Squares are keyed as "d × d =".
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–25 s; chapter ends 1 s.
- **Say it right**: "sigma" for σ; "root" for √; numbers in words; "point" for decimals.
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Hi everyone. Pen, notebook and calculator,
  please. This one is a working class." / "That's the numbers class done. Two more sums on your own tonight, and we meet again next
  class."
- **Picture**: the on-screen basic calculator pressing real keys; a notebook table (value · deviation · square);
  dots scattered round a mean line; a bell curve with 1, 2, 3 SD bands; a "√ stairs" picture for volatility over
  time. The Module B map grows branch 5 "Statistics".
- **Music bed out** for the whole of chapters 1–4 and the mixed round (numericals): N012–N118.

---

## Warm-up

N001 · Picture two bank branches over five days, both with the exact same average daily cash shortfall of five thousand rupees. Branch A's days are four, six, five, three and seven thousand.
> 1 S: notebook page opens; the rule-version card · 2 S: the basic calculator slides in at the right and stays · 3 N: "Module B · class 3"

N002 · Branch B's days are one, nine, two, ten and three thousand. Same average, five thousand. So is their risk the same, or is one branch riskier? Make your call.
> 1 C: goal card "today: SD on a basic calculator · volatility over time, both ways" · 2 B: underline "both ways" · H: 4 s

N003 · If you picked Branch B because it swings wider, you're right, and in ten minutes you'll put an exact number on it using just a basic calculator, which also answers last class's closing question. Mean, variance, standard deviation and volatility have appeared in seven of the last eight exam cycles, including five-mark case studies in December twenty twenty-six.
> 1 S: exam chips "Statistics · 7 of 8 cycles" · "Dec 2026: 5-mark cases" [fact sheet, exam evidence]

N004 · Keep a pen handy, and your basic twelve-digit calculator, the only kind the exam allows. Whenever I ask you to try a step, pause the video and work it yourself, because watching isn't the same as pressing the keys.
> 1 S: the pause icon "your turn = pause and press" · 2 N: "watching ≠ doing" · H: 2 s

N005 · First, two quick checks from earlier in Module B. A stress test moves only interest rates, nothing else. Sensitivity or scenario?
> 1 S: a single lever "rates" · H: 4 s

N006 · Sensitivity, one variable. And what covers an unexpected loss, provisions or capital?
> 1 S: answer "✓ sensitivity" · 2 S: the cushion from B01, small · H: 4 s

N007 · Capital. Hold on to that. To size the unexpected, a bank needs to know how much things swing. That's today.
> 1 S: answer "✓ capital" · 2 N: "how much things swing = today"

N008 · An easy warm-up before we score Branch A and Branch B. A branch has cash shortfalls of four and six thousand rupees on two days. Average?
> 1 S: two bars "4" "6" (₹ thousand, illustrative) · H: 4 s

N009 · Five thousand. Four plus six is ten, divided by two is five. You've just done the first step of everything today.
> 1 N: "4 + 6 = 10 ÷ 2 = 5" on the calculator

## Opening

## Chapter 1 · Mean and deviation

N013 · Start with Branch A's five days: four, six, five, three and seven thousand. First step is the mean. What is the mean of four, six, five, three and seven?
> 1 S: chapter title "1 · Mean and deviation" · 2 S: the Branch A dots · H: 4 s

N014 · Five. Watch the keys. Four, plus six, plus five, plus three, plus seven, equals twenty-five. Divide by five, equals five.
> 1 S: the calculator presses "4 + 6 + 5 + 3 + 7 = 25 ÷ 5 = 5" as each key is said [F1] · 2 B: box around "5"

N015 · The mean is just the sum divided by how many values there are. We call that count n. Here, n is five.
> 1 C: rule card "mean = sum ÷ n" [F1]

N016 · Now, each value's distance from the mean is its deviation. Value minus mean. Let's build a table in your notebook. Three columns. Value, deviation, square.
> 1 S: a notebook table draws: "value · deviation · square" [F2] · 2 B: underline "value minus mean"

N017 · Four minus five is minus one. Six minus five, plus one. Five minus five, zero. Three minus five, minus two. Seven minus five, plus two.
> 1 S: the deviation column fills "−1 · +1 · 0 · −2 · +2" as each is said · 2 S: each dot gets an arrow to the line

N018 · Now add up those five deviations. What do you get?
> 1 S: the deviation column, a sum line below · H: 4 s

N019 · Zero. Minus one, plus one, zero, minus two, plus two. Always zero. The pluses and minuses cancel. That's true for every set of numbers.
> 1 S: the sum line writes "0" [F2] · 2 B: circle "always 0"

N020 · So we can't just average the deviations to measure the swing. We'd always get zero. The fix is to square them. A square is never negative.
> 1 N: "average of deviations = 0 always → square them"

N021 · Two quick checks before we square anything. Mean of ten, twenty and thirty?
> 1 C: check card "Chapter 1 · 2 questions" · 2 S: Q1 · H: 4 s

N022 · Twenty, sixty divided by three. Second. The deviations of any set of values add up to what?
> 1 S: answer "✓ 20" · 2 S: Q2 · H: 4 s

N023 · Zero. Always.
> 1 S: answer "✓ 0"

N024 · Deviation is value minus mean, and the deviations always add to zero. That zero is why we need the next step.
> 1 B: the deviation column pulses · 2 M: lesson-map node 1 "mean and deviation" · H: 1 s

## Chapter 2 · Variance and standard deviation, on the calculator

N025 · Since deviations always add to zero, we move to squaring.
> 1 S: chapter title "2 · Variance and SD" · H: 3 s

N026 · Back to Branch A's table: what is minus one squared?
> 1 S: the table, square column empty · H: 3 s

N027 · One. On the calculator, one times one equals one. Even for minus one, you square it as one times one. The sign goes away.
> 1 S: the calculator "1 × 1 = 1"; square column fills "1" · 2 N: "square: sign goes away"

N028 · Next, one times one is one; zero squared is zero; two times two is four; and two times two again is four. Add those five squares: one plus one plus zero plus four plus four gives what?
> 1 S: square column fills "1 · 1 · 0 · 4 · 4" as each is said · H: 4 s

N029 · Ten. Write it at the bottom of the column. Now the key idea. Variance is the average of the squared deviations. So ten divided by n, five, equals two.
> 1 S: sum "10"; the calculator "10 ÷ 5 = 2" · 2 C: rule card "variance = Σ(deviation²) ÷ n" [F3] · 3 B: box around "2"

N030 · Once more, slower: variance is the average of the squared deviations.
> 1 G: the rule card on its words

N031 · Now watch the unit. If the shortfalls are in thousands of rupees, what is the unit of this variance, two?
> 1 S: "variance = 2 ___" with a blank · H: 4 s

N032 · Thousands of rupees, squared. Rupees squared means nothing at the branch, so watch the classic slip of calling it two thousand rupees. Variance always sits in squared units.
> 1 S: blank fills "(₹ thousand)²" [F3] · 2 B: strike on "₹2,000" · 3 N: "variance = squared units"

N032a · Watch how the examiner frames this: one favourite trap is asking for the definition of variance and slipping the words "square root" into an option, or asking for the typical swing in rupees when only variance is given.
> 1 C: trap card "Variance = ? · options slip in 'square root'" · 2 B: underline "square root"

N032b · Keep the contrast sharp: variance has no square root and sits in squared units; standard deviation takes the square root and brings you back to rupees or per cent. And note one quirk: when a variance is a fraction below one, its square root is actually larger than the variance.
> 1 S: two-column card "Variance: no root · squared units" | "S-D: root · ₹ or %" · 2 B: box "S-D"

N033 · So we take the square root to come back to rupees. That is the standard deviation, SD, also called sigma. Enter two, then press root.
> 1 C: rule card "SD (σ) = √variance" [F4] · 2 S: the calculator "2 √ = 1.41421356…"

N034 · About one point four one. So Branch A's shortfall typically swings about one point four thousand rupees from its average.
> 1 S: answer box "Branch A: σ = 1.4142 (₹ thousand)" · 2 N: "back in ₹"

N035 · Now Branch B, and I'll go faster. Mean is five. Deviations: minus four, plus four, minus three, plus five, minus two.
> 1 S: a second table: values "1 9 2 10 3", deviations "−4 +4 −3 +5 −2"

N036 · Squares: sixteen, sixteen, nine, twenty-five, four. You finish it: add them, divide by five, then press root. Try it on the calculator; stop the video if you need longer.
> 1 S: square column "16 16 9 25 4"; sum and answer blank · H: 12 s

N037 · The squares add to seventy. Seventy divided by five is fourteen, the variance. Take the square root of fourteen for an SD of about three point seven four.
> 1 S: the calculator "16 + 16 + 9 + 25 + 4 = 70 ÷ 5 = 14 √ = 3.7417" · 2 S: answer box "Branch B: σ = 3.7417"

N038 · Now come back to our opening branch puzzle, where both branches averaged five thousand. Branch B's SD is three point seven four thousand, while Branch A's is one point four one thousand, so Branch B swings more than twice as much.
> 1 S: both branch dot-plots return; the "Others" cloud ticked, "Some of you" crossed · 2 B: circle "3.7417"

N039 · That is why SD measures risk: it is the typical size of the swing around the average.
> 1 N: "SD = typical swing = risk" [F4]

N040 · Now your turn alone. A bond's returns over five months, in per cent, are three, minus two, four, one, and minus one. Find the mean, the variance and the SD; pause the video and use the three-column table.
> 1 S: a blank table with values "3 · −2 · 4 · 1 · −1 (%)" · H: 15 s

N041 · Check. Sum is five, mean one. Deviations: two, minus three, three, zero, minus two. Squares: four, nine, nine, zero, four.
> 1 S: the table fills as each is said

N042 · Sum twenty-six. Divide by five for a variance of five point two. Press root for an SD of about two point two eight per cent. If you got two point two eight, well done.
> 1 S: the calculator "26 ÷ 5 = 5.2 √ = 2.2804" · 2 S: answer box "σ = 2.2804%"

N043 · If you got two point five five, you divided by four, not five. That's the sample formula, n minus one. It's used when your numbers are only a sample. The exam usually gives the full set and expects n. Divide by n minus one only if the question says sample.
> 1 S: a side note "÷ (n − 1) = 6.5 → √ = 2.5495 · only if 'sample'" [F5] · 2 B: underline "only if the question says sample"

N044 · A shortcut, for when the mean isn't a round number. Variance equals the mean of the squares, minus the square of the mean.
> 1 C: rule card "variance = mean of squares − (mean)²" [F6]

N045 · Try it on those same five bond returns: three, minus two, four, one, and minus one. Their squares are nine, four, sixteen, one and one, adding to thirty-one. Divide by five for six point two, minus the mean squared, one, giving five point two. Same answer.
> 1 S: the calculator "9 + 4 + 16 + 1 + 1 = 31 ÷ 5 = 6.2 − 1 = 5.2" · 2 B: box "5.2 ✓ same"

N045a · One more form that appeared in June twenty twenty-six: returns with probabilities, instead of equal-weight observations.
> 1 C: past-exam tag "June 2026" · 2 S: title card "Returns with probabilities"

N045b · When outcomes come with probabilities that add to one, multiply each return by its probability and add them for the expected return; then multiply each squared deviation by its probability and add them for the variance.
> 1 S: formula card "E(R) = Σ p × R" · 2 S: "Variance = Σ p × (R − E)²" · 3 B: underline "p"

N045c · The reason is simple: a likely scenario should pull the average and the spread more than a rare one, so we weight by probability instead of dividing by n.
> 1 S: two scenario bars, a tall "likely" and a short "rare" · 2 B: strike "÷ n"

N045d · Example: an investment earns eighteen percent in a boom with probability zero point two, and eight percent in a slowdown with probability zero point eight.
> 1 S: table "Boom 18% · p 0.2" / "Slowdown 8% · p 0.8"

N045e · Expected return: eighteen times zero point two is three point six, plus eight times zero point eight is six point four, total ten percent.
> 1 S: the calculator "18 × 0.2 = 3.6 · 8 × 0.8 = 6.4" · 2 S: answer box "E(R) = 10%"

N045f · Deviations from ten are plus eight and minus two; their squares are sixty-four and four.
> 1 S: table column "R − E: +8, −2" · 2 S: "squares: 64, 4"

N045g · Now weight each square by its probability: sixty-four times zero point two is twelve point eight, and four times zero point eight is three point two. Together they give a variance of sixteen per cent squared, and its square root is an SD of four per cent.
> 1 S: the calculator "64 × 0.2 = 12.8 · 4 × 0.8 = 3.2 · sum 16 √ = 4" · 2 S: answer box "Variance 16 · S-D 4%"

N045h · Watch the trap: do not divide by two after multiplying by probabilities, because the probabilities already sum to one.
> 1 C: trap card "÷ 2 after weighting ✗" · 2 B: "0.2 + 0.8 = 1" circled

N045i · The same table method works whether the exam gives monthly bond returns, yearly cash inflows, or a table of daily stock prices.
> 1 S: three small tables "monthly bond returns · yearly inflows · daily prices" · 2 B: one tick over all three

N046 · Try two on your own. A set has a variance of nine per cent squared. What is the SD?
> 1 C: check card "Chapter 2 · 2 questions" · 2 S: Q1 · H: 4 s

N047 · Three per cent, the square root of nine. Second. Two portfolios have the same average return, one with an SD of four and the other six. Which is less risky?
> 1 S: answer "✓ 3%" · 2 S: Q2 · H: 4 s

N048 · The one with an SD of four: same return, smaller swing.
> 1 S: answer "✓ SD 4"

N049 · Hold that pair in one line: variance is the average of squared deviations in squared units, and SD is its square root, back in real units.
> 1 B: the two rule cards pulse · 2 M: lesson-map node 2 "variance and SD" · H: 1 s

N050 · Stretch your fingers. Halfway.
> 1 N: "halfway" · H: 1 s

## Chapter 3 · Choosing on mean and variance, and the bell curve

N051 · Now let's use mean and SD to choose between two portfolios.
> 1 S: chapter title "3 · Mean, variance, and the bell" · H: 3 s

N052 · Here is a case the exam likes. Portfolio P earns ten per cent on average, with an SD of five. Portfolio Q earns fifteen per cent, with an SD of nine. Which one gives less risk for each unit of return?
> 1 S: two cards "P: mean 10% · σ 5%" · "Q: mean 15% · σ 9%" (illustrative) · H: 8 s

N053 · Q earns more, while P swings less. Neither simple rule settles it because both mean and SD differ, so we divide.
> 1 S: clouds "Q: earns more" · "P: swings less" · 2 N: "both differ → divide"

N054 · The coefficient of variation, CV for short, is SD divided by mean, meaning risk per unit of return. For P, five divided by ten is zero point five. For Q, nine divided by fifteen is zero point six.
> 1 C: rule card "CV = σ ÷ mean" [F7] · 2 S: the calculator "5 ÷ 10 = 0.5" · "9 ÷ 15 = 0.6"

N055 · Lower is better, so P carries less risk for each unit of return. Keep the three decision rules together: same mean, pick the lower SD; same SD, pick the higher mean; both different, compare CV.
> 1 S: answer "✓ P (0.5 < 0.6)" · 2 C: rule card "same mean → lower σ · same σ → higher mean · both differ → lower CV" [F8]

N055a · Choosing a portfolio using the coefficient of variation came up in June twenty twenty-six.
> 1 C: past-exam tag "June 2026" · 2 S: "pick by C-V"

N055b · Watch a common slip: flipping the fraction to mean divided by SD and picking the higher number. Always keep SD on top, mean on the bottom, and pick the lower CV.
> 1 C: trap card "mean ÷ S-D ✗" · 2 S: "C-V = S-D ÷ mean · lower wins" · 3 B: box "S-D on top"

N056 · Quick check. Two funds both have an SD of six; one earns eight per cent, the other twelve per cent. Which do you pick?
> 1 S: two small cards "σ 6 · 8%" "σ 6 · 12%" · H: 4 s

N057 · Twelve. Same risk, higher return.
> 1 S: answer "✓ 12%"

N058 · Now the picture behind all of this. Many returns follow a bell shape, the normal curve. Most values sit near the mean, fewer far out, and it's the same on both sides.
> 1 S: a bell curve draws live round a mean line [F9] · 2 B: underline "same on both sides"

N059 · Here are three numbers to remember. About sixty-eight per cent of outcomes fall within one SD of the mean, about ninety-five per cent within two, and about ninety-nine point seven per cent within three.
> 1 S: bands shade: "±1σ ≈ 68%" · "±2σ ≈ 95%" · "±3σ ≈ 99.7%" [F9] · 2 B: box around the three

N060 · Say them with me. One, sixty-eight. Two, ninety-five. Three, ninety-nine point seven.
> 1 G: each band on its words

N061 · Try it. Branch C's daily shortfall averages five thousand rupees with an SD of two thousand. On about ninety-five per cent of days, the shortfall lies between what two amounts?
> 1 S: the curve with "mean 5 · σ 2" · H: 6 s

N062 · Two SDs is four thousand. Five minus four is one, and five plus four is nine, so between one thousand and nine thousand rupees on about ninety-five days in a hundred.
> 1 S: the calculator "2 × 2 = 4 · 5 − 4 = 1 · 5 + 4 = 9" · 2 S: the ±2σ band labelled "1 to 9"

N063 · One more idea, and we'll use it fully later in Module B. Risk managers care about one side only, the losses. That's one tail.
> 1 S: the left tail of the curve shades red, "one tail = losses"

N063a · This one side has a name in the exam, downside potential. It looks only at how much we can lose, not at the good days. Of the three ways to measure market risk, sensitivity, volatility and downside potential, it says the most, because the other two are already inside it.
> 1 C: "Sensitivity → Volatility → Downside potential (most complete; VaR is built on it)" [recalls 19, 56, 111]

N064 · In the exam you'll be given the number of SDs for one tail: about one point six five for ninety-five per cent, and two point three three for ninety-nine per cent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine per cent, one-tailed.
> 1 S: two tags on the left tail "1.65σ · 95% one-tailed" · "2.33σ · 99% one-tailed" [F10, F11] · 2 N: "VaR: B09"

N065 · Two checks on the bell and portfolio choice. About what share of outcomes lies within one SD of the mean?
> 1 C: check card "Chapter 3 · 2 questions" · 2 S: Q1 · H: 4 s

N066 · About sixty-eight per cent. Second. Fund X has a mean of twenty and an SD of eight; Fund Y has a mean of ten and an SD of five. Which has less risk per unit of return?
> 1 S: answer "✓ ≈ 68%" · 2 S: Q2 · H: 6 s

N067 · Fund X: eight divided by twenty is zero point four, while five divided by ten is zero point five, and zero point four is lower.
> 1 S: the calculator "8 ÷ 20 = 0.4 · 5 ÷ 10 = 0.5" · 2 S: answer "✓ X"

N068 · Keep the choice rule tight: same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins.
> 1 B: the CV card pulses · 2 M: lesson-map node 3 "mean–variance and the bell" · H: 1 s

## Chapter 4 · Volatility over time: the square root

N069 · Now the most asked sum of the lesson: volatility over time.
> 1 S: chapter title "4 · Volatility over time" · 2 N: "most asked" · H: 3 s

N071 · Volatility is simply the SD of returns over a period, whether a day, a month, or a year.
> 1 C: rule card "volatility = σ of returns over a period" [F12]

N071a · In risk management, volatility means how widely a value swings around its average, and statistically we measure it by the standard deviation.
> 1 S: a line swinging around a dashed average · 2 S: label "volatility → measured by S-D"

N071b · So a share that moves between five hundred, five hundred and fifty and four hundred and sixty is more volatile than one that moves between five hundred, five hundred and five and four hundred and ninety-eight. Its values sit farther from the mean.
> 1 S: two price strips "500 · 550 · 460" and "500 · 505 · 498" · 2 B: wider band around the first

N071c · Some papers describe it with other words. They say volatility joins two things. How strongly your position reacts when something moves. And how restless that something itself is.
> 1 C: "In exam words: volatility = sensitivity of the target variable + instability of the underlying parameters" [recalls 80, 90]

N071d · Think of the bank's dollars. A war begins somewhere, and the rupee jumps up and down for days. The restless rupee is one half. How many dollars the bank holds is the other half.
> 1 S: a map with a small flash, a jumping USD/INR line · 2 N: "geopolitical shock → exchange rate volatility → forex portfolio"

N072 · Think about this first. A share's daily volatility is one per cent. Over a year of two hundred and fifty trading days, is its annual volatility two hundred and fifty per cent, or something much smaller? Make your call.
> 1 S: two answer cards "1% × 250 = 250%?" · "smaller?" · 2 C: pause card · H: 4 s

N073 · Smaller. Much smaller. Volatility doesn't grow with time. It grows with the square root of time.
> 1 S: the "250%" card crossed · 2 C: rule card "σ(T) = σ(1 day) × √T" [F13] · 3 B: circle "√T"

N074 · Good days and bad days partly cancel, so the swings don't simply pile up. When daily moves are independent, variance adds up day by day, while SD grows with the square root of time.
> 1 S: the "√ stairs": steps that rise more slowly each time · 2 N: "variance adds up · σ grows with √T (if days are independent)" [F13]

N075 · So for one percent a day: two hundred and fifty, root, fifteen point eight one. Times one. About fifteen point eight percent a year. Not two hundred and fifty.
> 1 S: the calculator "250 √ = 15.8114 × 1 = 15.8114" · 2 B: strike on "250%"

N076 · Once more, slower: multiply by the square root of the number of days.
> 1 G: the √T card on its words

N077 · Quick test. Over four days, does volatility double, or go up four times?
> 1 S: "4 days" tag · H: 4 s

N078 · It doubles. The root of four is two.
> 1 S: answer "✓ × 2 (√4 = 2)"

N079 · Worked example: daily volatility is one point two per cent over two hundred and fifty trading days. Take the square root of two hundred and fifty, about fifteen point eight one, then multiply by one point two to get about eighteen point nine seven per cent.
> 1 S: data card "daily σ 1.2% · 250 days" · 2 S: the calculator "250 √ = 15.8114 × 1.2 = 18.9737" [N4] · 3 S: answer box "≈ 18.97% a year"

N080 · Now backwards: annual volatility is twenty per cent over two hundred and fifty days, and we want the ten-day volatility. I'll start, you finish.
> 1 S: data card "annual σ 20% · 250 days · find 10-day" · H: 2 s

N081 · Ten days is ten out of two hundred and fifty of the year. Ten divided by two hundred and fifty is zero point zero four. Take the square root, then multiply by twenty; Give it a few seconds; pause if it helps.
> 1 S: the calculator "10 ÷ 250 = 0.04" then blank · H: 10 s

N082 · Point zero four, root, point two. Times twenty, four percent. Another way: two hundred and fifty divided by ten is twenty-five, root five, and twenty divided by five is four. Same.
> 1 S: "0.04 √ = 0.2 × 20 = 4" · 2 S: "250 ÷ 10 = 25 √ = 5 · 20 ÷ 5 = 4" [N5] · 3 S: answer box "10-day σ = 4%"

N083 · If you got zero point eight, you divided twenty by twenty-five. That's dividing by the days, not by their root. Always take the root first.
> 1 N: "0.8 = forgot the root" · 2 B: underline "root first"

N084 · Now the move exams ask often: scaling many days down to one day. A forty-nine-day volatility is thirty-five per cent. What is the one-day volatility? Try it on your own.
> 1 S: data card "49-day σ 35% · find 1-day" · H: 8 s

N085 · Forty-nine, root, seven. Thirty-five divided by seven, five percent. Not thirty-five divided by forty-nine.
> 1 S: the calculator "49 √ = 7 · 35 ÷ 7 = 5" [N6] · 2 S: answer box "1-day σ = 5%"

N085a · Scaling volatility down to one day and scaling daily volatility up to multi-day periods have appeared repeatedly across recent exams, right through December twenty twenty-six.
> 1 C: past-exam tags "Jun 2023 · Dec 2024 · Dec 2026" and "Dec 2025 · Jun 2026" · 2 S: arrows "down ÷ √T" · "up × √T"

N085b · Watch how these typed, no-options questions catch people: never divide by the days themselves, and never drag in two hundred and fifty-two trading days when the question only asks you to go from sixty-four days to one day, where you only need the root of sixty-four.
> 1 C: trap card "typed answer, no options" · 2 B: strike "÷ days" · 3 B: strike "always 252"

N086 · So the three moves. Short to long, multiply by the root of the days. Long to short, divide by the root. And one year to n days, multiply by the root of n over the days in the year.
> 1 C: card "short → long: × √T · long → short: ÷ √T · year → n days: × √(n ÷ days in year)" [F14]

N087 · For the number of trading days in a year, always use the figure the question gives, often two hundred and fifty or two hundred and fifty-two, and sometimes three hundred and sixty-five. Never guess it.
> 1 N: "days in the year = what the question says" [F15]

N088 · And this rule isn't just for the exam. Basel's nineteen ninety-six market-risk rules let banks work out a short-period value at risk and scale it up to ten days by the square root of time.
> 1 S: a tag "Basel 1996 B.4: shorter holding period → 10 days by √time" [F16] · 2 N: "VaR: B09"

N089 · Two checks on scaling. Daily volatility is zero point eight per cent. What is the sixteen-day volatility?
> 1 C: check card "Chapter 4 · 2 questions" · 2 S: Q1 · H: 6 s

N090 · Three point two per cent, since the root of sixteen is four, and four times zero point eight is three point two. Second, true or false: variance grows with time, and SD grows with the square root of time.
> 1 S: the calculator "16 √ = 4 × 0.8 = 3.2" [N7] · 2 S: answer "✓ 3.2%" · 3 S: Q2 · H: 4 s

N091 · True, when the days move independently.
> 1 S: answer "✓ true"

N092 · Hold the scaling rule in one line: volatility scales with the square root of time, so take the root first, then multiply or divide.
> 1 B: the √T card pulses · 2 M: lesson-map node 4 "volatility over time" · H: 1 s

N092a · Before our final practice round, let's work through a full branch case in today's exam style; pause the video whenever you want extra time on your calculator.
> 1 C: case card "Branch case · today's style" · H: 1 s

N092b · A borrower at your branch submits four-quarter cash inflows in lakh rupees for two units, plus summary data for a third.
> 1 S: borrower file "Units Alpha, Beta, Gamma · inflows ₹ lakh"

N092c · We'll take the three units one by one so you can jot each set down cleanly without rushing.
> 1 S: table "Alpha 13 · 19 · 21 · 27" / "Beta 14 · 24 · 30 · 32" / "Gamma mean 40 · variance 144"

N092d · Step one, Unit Alpha: its four-quarter cash inflows are thirteen, nineteen, twenty-one, and twenty-seven lakh rupees. Find Alpha's mean, variance, and SD.
> 1 S: step card "1 · Alpha: mean, variance, S-D" · H: 15 s

N092e · Sum is eighty, divided by four gives a twenty lakh rupee mean. Deviations are minus seven, minus one, plus one and plus seven; their squares are forty-nine, one, one and forty-nine, adding to one hundred. Divide by four for a twenty-five lakh squared variance, then take the square root for a five lakh rupee SD.
> 1 S: the calculator "13 + 19 + 21 + 27 = 80 ÷ 4 = 20" · 2 S: "squares 49, 1, 1, 49 = 100 ÷ 4 = 25 √ = 5" · 3 S: answer box "Alpha: 20 · 25 · 5"

N092f · Step two, Unit Beta: its four-quarter inflows are fourteen, twenty-four, thirty, and thirty-two lakh rupees. Find Beta's mean, variance, and SD.
> 1 S: step card "2 · Beta: mean, variance, S-D" · H: 15 s

N092g · Sum is one hundred, divided by four gives a twenty-five lakh rupee mean. Deviations are minus eleven, minus one, plus five and plus seven; their squares are one hundred and twenty-one, one, twenty-five and forty-nine, adding to one hundred and ninety-six. Divide by four for a forty-nine lakh squared variance, and the square root gives a seven lakh rupee SD.
> 1 S: the calculator "14 + 24 + 30 + 32 = 100 ÷ 4 = 25" · 2 S: "squares 121, 1, 25, 49 = 196 ÷ 4 = 49 √ = 7" · 3 S: answer box "Beta: 25 · 49 · 7"

N092h · Step three, Unit Gamma: it has a mean inflow of forty lakh rupees and a variance of one hundred and forty-four lakh squared. Derive Gamma's SD, compute the CV for all three units, and pick the unit with the lowest risk per rupee of inflow.
> 1 S: step card "3 · Gamma S-D, then C-V for all three" · H: 12 s

N092i · For Gamma, the square root of one hundred and forty-four gives a twelve lakh rupee SD. Now divide SD by mean: Alpha is five divided by twenty, zero point two five; Beta is seven divided by twenty-five, zero point two eight; Gamma is twelve divided by forty, zero point three zero. Unit Alpha wins with the lowest CV of zero point two five.
> 1 S: the calculator "144 √ = 12" · 2 S: C-V row "Alpha 0.25 · Beta 0.28 · Gamma 0.30" · 3 B: circle "Alpha"

N092j · Step four: the borrower also pledges shares with a twenty-five-day volatility of fifteen per cent. Find the one-day volatility, then scale it to a nine-day period.
> 1 S: step card "4 · shares: 25-day σ 15% → 1-day → 9-day" · H: 10 s

N092k · The square root of twenty-five is five, so fifteen divided by five gives three per cent one-day volatility. For nine days, the square root of nine is three, and three times three gives nine per cent.
> 1 S: the calculator "25 √ = 5 · 15 ÷ 5 = 3" · 2 S: "9 √ = 3 · 3 × 3 = 9" · 3 S: answer box "1-day 3% · 9-day 9%"

N092l · Notice the slip that step three tests: Gamma has the highest mean at forty lakh rupees, yet its spread was given as variance in lakh squared, so you must take the square root before dividing by the mean.
> 1 C: trap card "highest mean ≠ least risk" · 2 B: underline "variance 144 → root first"

## Mixed practice

N093 · Now a tight eight-question exam round to lock in your speed. One, the bell curve: a portfolio has a mean return of eight per cent and an SD of three per cent. Between what two returns do about sixty-eight per cent of outcomes lie?
> 1 C: practice card "Mixed round · 5" · 2 S: Q1 · H: 5 s

N094 · Five to eleven per cent, eight minus three and eight plus three.
> 1 S: ✓ Q1 · H: 1 s

N098a · Two, statement form. Statement one: volatility is measured by the standard deviation. Statement two: standard deviation is in the same units as the data. Statement three: the coefficient of variation is the mean divided by the standard deviation. Which statements are correct?
> 1 C: practice card "Recent-paper forms · 7" · 2 S: Q6, three statements · H: 6 s

N098b · One and two only. The coefficient of variation is the other way up: standard deviation divided by the mean.
> 1 S: ✓ Q6 "1 and 2" · 2 B: strike statement 3 "C-V = S-D ÷ mean"

N098c · Three, which of these is not true: A, deviations from the mean always add to zero; B, variance is in squared units; C, the standard deviation is always smaller than the variance; or D, dividing by n minus one gives the sample variance?
> 1 S: Q7, options A to D · H: 6 s

N098d · C is not true. When the variance is between zero and one, say zero point two five, its root, zero point five, is larger than the variance.
> 1 S: ✓ Q7 "C" · 2 S: the calculator "0.25 √ = 0.5"

N098e · Four, a typed answer with no options; Stay on it a moment; stop me if you need longer. A treasury bond earns fourteen per cent with probability zero point six and four per cent with probability zero point four. Work out its expected return and its variance.
> 1 S: Q8 table "14% · p 0.6" / "4% · p 0.4" · 2 N: "type both" · H: 15 s

N098f · First, expected return: fourteen times zero point six is eight point four, and four times zero point four is one point six, giving ten per cent.
> 1 S: the calculator "14 × 0.6 = 8.4 · 4 × 0.4 = 1.6 · 8.4 + 1.6 = 10" · 2 S: "16 × 0.6 = 9.6 · 36 × 0.4 = 14.4 · 9.6 + 14.4 = 24" · 3 S: ✓ Q8 "10% · 24"

N098o · Next, variance: deviations from ten are plus four and minus six, so the squares are sixteen and thirty-six. Sixteen times zero point six is nine point six, plus thirty-six times zero point four is fourteen point four, giving twenty-four.
> 1 N: "Next variance deviations from ten"

N098g · Five, typed. A bond's yearly volatility is twelve per cent, and the question sets the year at two hundred and twenty-five trading days. Work out its daily volatility.
> 1 S: Q9 "annual σ 12% · 225 days → 1-day" · H: 8 s

N098h · Zero point eight percent. Two hundred and twenty-five, root, fifteen. Twelve divided by fifteen, zero point eight.
> 1 S: the calculator "225 √ = 15 · 12 ÷ 15 = 0.8" · 2 S: ✓ Q9 "0.8%"

N098i · Six, typed. An equity index has a daily volatility of one point four per cent. Work out its one-hundred-day volatility.
> 1 S: Q10 "daily σ 1.4% → 100-day" · H: 8 s

N098j · Fourteen percent. One hundred, root, ten. One point four times ten, fourteen.
> 1 S: the calculator "100 √ = 10 × 1.4 = 14" · 2 S: ✓ Q10 "14%"

N098k · Seven, two funds. Fund M averages twelve per cent with an SD of three; Fund N averages twelve per cent with a variance of sixteen. Which is less risky, and do you need the CV?
> 1 S: Q11 "M: mean 12 · S-D 3" / "N: mean 12 · variance 16" · H: 6 s

N098l · Fund M. Same mean, so compare the SDs: three against the square root of sixteen, which is four. No CV needed.
> 1 S: the calculator "16 √ = 4 · 3 < 4" · 2 S: ✓ Q11 "Fund M"

N098m · Eight, a desk case. A trading desk's daily profit and loss averages zero, with a daily SD of forty lakh rupees. At ninety-nine per cent, one tail, using two point three three SDs, what is the one-day loss line, the loss the desk crosses on only about one day in a hundred?
> 1 S: Q12 "mean 0 · S-D ₹40 lakh · 99% one tail · 2.33" · H: 8 s

N098n · Ninety-three point two lakh rupees, two point three three times forty. Six or more right out of eight, and your calculator hand is set; fewer, and redo the sums in that chapter.
> 1 S: the calculator "2.33 × 40 = 93.2" · 2 S: ✓ Q12 "₹93.2 lakh" · 3 N: "9–12: ready · fewer: redo that chapter's sums"

## The map, from memory

N099 · Now the closing map, four branches. Say each out loud before I draw it. Branch one: mean and deviation?
> 1 M: the lesson-map skeleton, four empty branches · H: 5 s

N100 · Mean is sum over n; deviation is value minus mean, and deviations always add to zero. Branch two: variance and SD?
> 1 M: branch 1 fills · H: 5 s

N101 · Variance is the average of squared deviations in squared units, and SD is its square root, back in real units; divide by n unless it says sample. Branch three: choosing between portfolios, and the bell curve?
> 1 M: branch 2 fills · H: 6 s

N102 · Same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins. And the bell holds sixty-eight, ninety-five, ninety-nine point seven per cent. Branch four: volatility over time?
> 1 M: branch 3 fills · H: 5 s

N103 · Volatility scales with the square root of time: take the root first, then multiply to go longer or divide to go shorter, using the trading days the question gives. That's the whole map.
> 1 M: branch 4 fills; the whole map glows once; the Module B map gets a small tool box at its corner "Calculator tools: mean · variance · SD · CV · √time"

## Close

N104 · So now you can find a mean, a variance and an SD with just the basic keys, and choose between two portfolios on mean and SD.
> 1 C: "you can now" list: "mean · variance · SD on the basic calculator · mean–variance choice" (B4.3)

N105 · And you can scale volatility from a day to a year and back. That is the statistics this syllabus needs for market risk, and value at risk builds right on it in our value-at-risk class.
> 1 C: list adds "volatility × or ÷ √T" · 2 N: "VaR: B09, B09b"

N106 · If any sum went wrong, redo it from the table. Tonight, try two quick sums on your own: the SD of eight, ten and twelve, and the yearly volatility of half a per cent a day over two hundred and fifty days.
> 1 S: homework card "1) σ of 8, 10, 12 · 2) 0.5% a day, 250 days → a year" · 2 N: "answers in the next class"

N107 · Next class, a big story: how banks ended up needing capital for every risk, starting with Basel one. Think about why bank regulators from many countries chose to meet in a small Swiss town before we meet again.
> 1 S: a timeline stub "1988 →" · 2 S: the question written large

N108 · That's the numbers class done. Two more sums on your own tonight, and we meet again here on OfficerOS.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2 and 5 lit
