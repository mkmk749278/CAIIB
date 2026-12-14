# B03 · "Statistics on a basic calculator" · CLASS EDITION (script c3, with cue sheet)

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

N001 · Hi everyone. Pen, notebook and calculator, please. This one is a working class.
> 1 S: notebook page opens; the rule-version card · 2 S: the basic calculator slides in at the right and stays · 3 N: "Module B · class 3"

N002 · Last two classes were words. Today is numbers. By the end, you'll find a standard deviation with just these keys, and you'll scale volatility from one day to a year, and back.
> 1 C: goal card "today: SD on a basic calculator · volatility over time, both ways" · 2 B: underline "both ways"

N003 · Mean, variance, standard deviation and volatility have come up in seven of the last eight exam cycles, and in December twenty twenty-six as five-mark case studies.
> 1 S: exam chips "Statistics · 7 of 8 cycles" · "Dec 2026: 5-mark cases" [fact sheet, exam evidence]

N004 · Keep the calculator next to you, and a pen. When I say try it, pause the video and press the keys yourself. Watching isn't the same as doing.
> 1 S: the pause icon "your turn = pause and press" · 2 N: "watching ≠ doing" · H: 2 s

N005 · Two quick ones from last class. A test moves only interest rates, nothing else. Sensitivity or scenario?
> 1 S: a single lever "rates" · H: 3 s

N006 · Sensitivity. One variable. And from two classes back. What covers the unexpected loss, provisions or capital?
> 1 S: answer "✓ sensitivity" · 2 S: the cushion from B01, small · H: 3 s

N007 · Capital. Hold on to that. To size the unexpected, a bank needs to know how much things swing. That's today.
> 1 S: answer "✓ capital" · 2 N: "how much things swing = today"

N008 · An easy one to start. Your branch had cash shortfalls of four and six thousand rupees on two days. Average?
> 1 S: two bars "4" "6" (₹ thousand, illustrative) · H: 3 s

N009 · Five thousand. Four plus six is ten, divided by two is five. You've just done the first step of everything today.
> 1 N: "4 + 6 = 10 ÷ 2 = 5" on the calculator

## Opening

N010 · Now picture two branches over five days. Same average shortfall, five thousand rupees a day, in both. Branch A's days are four, six, five, three and seven thousand.
> 1 S: Branch A: five dots "4 6 5 3 7" round a line at 5; "illustrative · ₹ thousand"

N011 · Branch B's days are one, nine, two, ten and three thousand. Same average, five. So which branch is riskier? Same average, so same risk?
> 1 S: Branch B: dots "1 9 2 10 3", far from the line · 2 S: cloud "Some of you": "same average = same risk" · 3 S: cloud "Others": "B swings more" · H: 4 s

N012 · If you said Branch B, because it swings more, you're right, and in ten minutes you'll put a number on it. Branch B's number will come out more than twice as big as A's.
> 1 S: the "B swings more" cloud gets a small tick · 2 N: "a number for the swing: coming in chapter 2"

## Chapter 1 · Mean and deviation

N013 · The first step is the mean, and how far each value sits from it. What is the mean of four, six, five, three and seven?
> 1 S: chapter title "1 · Mean and deviation" · 2 S: the Branch A dots · H: 5 s

N014 · Five. Watch the keys. Four, plus six, plus five, plus three, plus seven, equals twenty-five. Divide by five, equals five.
> 1 S: the calculator presses "4 + 6 + 5 + 3 + 7 = 25 ÷ 5 = 5" as each key is said [F1] · 2 B: box around "5"

N015 · The mean is just the sum divided by how many values there are. We call that count n. Here, n is five.
> 1 C: rule card "mean = sum ÷ n" [F1]

N016 · Now, each value's distance from the mean is its deviation. Value minus mean. Let's build a table in your notebook. Three columns. Value, deviation, square.
> 1 S: a notebook table draws: "value · deviation · square" [F2] · 2 B: underline "value minus mean"

N017 · Four minus five is minus one. Six minus five, plus one. Five minus five, zero. Three minus five, minus two. Seven minus five, plus two.
> 1 S: the deviation column fills "−1 · +1 · 0 · −2 · +2" as each is said · 2 S: each dot gets an arrow to the line

N018 · Now a question. Add up those deviations. What do you get?
> 1 S: the deviation column, a sum line below · H: 4 s

N019 · Zero. Minus one, plus one, zero, minus two, plus two. Always zero. The pluses and minuses cancel. That's true for every set of numbers.
> 1 S: the sum line writes "0" [F2] · 2 B: circle "always 0"

N020 · So we can't just average the deviations to measure the swing. We'd always get zero. The fix is to square them. A square is never negative.
> 1 N: "average of deviations = 0 always → square them"

N021 · Two quick ones before we square anything. Mean of ten, twenty and thirty?
> 1 C: check card "Chapter 1 · 2 questions" · 2 S: Q1 · H: 5 s

N022 · Twenty. Sixty divided by three. Second. The deviations of any set of values add up to what?
> 1 S: answer "✓ 20" · 2 S: Q2 · H: 3 s

N023 · Zero. Always.
> 1 S: answer "✓ 0"

N024 · Deviation is value minus mean, and the deviations always add to zero. That zero is why we need the next step.
> 1 B: the deviation column pulses · 2 M: lesson-map node 1 "mean and deviation" · H: 1 s

## Chapter 2 · Variance and standard deviation, on the calculator

N025 · So, squaring. First, remind me: why can't we just average the deviations?
> 1 S: chapter title "2 · Variance and SD" · H: 3 s

N026 · Because they always add to zero. So now we square. Back to Branch A's table. Minus one squared?
> 1 S: the table, square column empty · H: 3 s

N027 · One. On the calculator, one times one equals one. Even for minus one, you square it as one times one. The sign goes away.
> 1 S: the calculator "1 × 1 = 1"; square column fills "1" · 2 N: "square: sign goes away"

N028 · Next, one times one, one. Zero. Two times two, four. And two times two again, four. Now add the squares. One plus one plus zero plus four plus four?
> 1 S: square column fills "1 · 1 · 0 · 4 · 4" as each is said · H: 3 s

N029 · Ten. Write it at the bottom of the column. Now the key idea. Variance is the average of the squared deviations. So ten divided by n, five, equals two.
> 1 S: sum "10"; the calculator "10 ÷ 5 = 2" · 2 C: rule card "variance = Σ(deviation²) ÷ n" [F3] · 3 B: box around "2"

N030 · Once more, slower. Variance… is the average… of the squared deviations.
> 1 G: the rule card on its words

N031 · And as a question. If the shortfalls are in thousands of rupees, what's the unit of this variance, two?
> 1 S: "variance = 2 ___" with a blank · H: 4 s

N032 · Thousands of rupees, squared. Rupees squared means nothing at the branch. Some of you were about to say "two thousand rupees". That's the trap. Variance is in squared units.
> 1 S: blank fills "(₹ thousand)²" [F3] · 2 B: strike on "₹2,000" · 3 N: "variance = squared units"

N032a · Watch how the examiner frames this: one favourite trap is asking for the definition of variance and slipping the words "square root" into an option, or asking for the typical swing in rupees when only variance is given.
> 1 C: trap card "Variance = ? · options slip in 'square root'" · 2 B: underline "square root"

N032b · Remember: variance has no square root and sits in squared units; standard deviation takes the square root and comes back to rupees or percent.
> 1 S: two-column card "Variance: no root · squared units" | "S-D: root · ₹ or %" · 2 B: box "S-D"

N033 · So we take the square root to come back to rupees. That's the standard deviation, S-D, also called sigma. Two, then press root.
> 1 C: rule card "SD (σ) = √variance" [F4] · 2 S: the calculator "2 √ = 1.41421356…"

N034 · One point four one four two. So Branch A's shortfall typically swings about one point four thousand rupees from its average.
> 1 S: answer box "Branch A: σ = 1.4142 (₹ thousand)" · 2 N: "back in ₹"

N035 · Now Branch B, and I'll go faster. Mean is five. Deviations: minus four, plus four, minus three, plus five, minus two.
> 1 S: a second table: values "1 9 2 10 3", deviations "−4 +4 −3 +5 −2"

N036 · Squares: sixteen, sixteen, nine, twenty-five, four. You finish it. Add them, divide by five, then press root. Pause and press.
> 1 S: square column "16 16 9 25 4"; sum and answer blank · H: 20 s

N037 · The squares add to seventy. Seventy divided by five is fourteen, the variance. Fourteen, root, three point seven four one seven.
> 1 S: the calculator "16 + 16 + 9 + 25 + 4 = 70 ÷ 5 = 14 √ = 3.7417" · 2 S: answer box "Branch B: σ = 3.7417"

N038 · Now, remember my question? Same average, five. Which branch is riskier? Branch B's S-D is three point seven four, Branch A's one point four one. B swings more than twice as much.
> 1 S: both branch dot-plots return; the "Others" cloud ticked, "Some of you" crossed · 2 B: circle "3.7417"

N039 · That's why S-D measures risk. It's the typical size of the swing around the average.
> 1 N: "SD = typical swing = risk" [F4]

N040 · Now your turn, alone. A bond's returns over five months, in percent. Three, minus two, four, one, minus one. Find the mean, the variance and the S-D. Pause, and use the table.
> 1 S: a blank table with values "3 · −2 · 4 · 1 · −1 (%)" · H: 25 s

N041 · Check. Sum is five, mean one. Deviations: two, minus three, three, zero, minus two. Squares: four, nine, nine, zero, four.
> 1 S: the table fills as each is said

N042 · Sum twenty-six. Divide by five, variance five point two. Root, S-D two point two eight zero four percent. Got two point two eight? Well done.
> 1 S: the calculator "26 ÷ 5 = 5.2 √ = 2.2804" · 2 S: answer box "σ = 2.2804%"

N043 · If you got two point five five, you divided by four, not five. That's the sample formula, n minus one. It's used when your numbers are only a sample. The exam usually gives the full set and expects n. Divide by n minus one only if the question says sample.
> 1 S: a side note "÷ (n − 1) = 6.5 → √ = 2.5495 · only if 'sample'" [F5] · 2 B: underline "only if the question says sample"

N044 · A shortcut, for when the mean isn't a round number. Variance equals the mean of the squares, minus the square of the mean.
> 1 C: rule card "variance = mean of squares − (mean)²" [F6]

N045 · Try it on the bond. Squares of the values: nine, four, sixteen, one, one. They add to thirty-one. Divide by five, six point two. Minus the mean squared, one. Five point two. Same answer.
> 1 S: the calculator "9 + 4 + 16 + 1 + 1 = 31 ÷ 5 = 6.2 − 1 = 5.2" · 2 B: box "5.2 ✓ same"

N045a · One more form, because it came up in June twenty twenty-six: returns with probabilities, instead of equal-weight observations.
> 1 C: past-exam tag "June 2026" · 2 S: title card "Returns with probabilities"

N045b · When outcomes have probabilities that add up to one, expected return is the sum of each return multiplied by its probability, and variance is the sum of each squared deviation multiplied by its probability.
> 1 S: formula card "E(R) = Σ p × R" · 2 S: "Variance = Σ p × (R − E)²" · 3 B: underline "p"

N045c · Why? A likely scenario should pull the average and the spread more than a rare one, so we weight by probability instead of dividing by n.
> 1 S: two scenario bars, a tall "likely" and a short "rare" · 2 B: strike "÷ n"

N045d · Example: an investment earns eighteen percent in a boom with probability zero point two, and eight percent in a slowdown with probability zero point eight.
> 1 S: table "Boom 18% · p 0.2" / "Slowdown 8% · p 0.8"

N045e · Expected return: eighteen times zero point two is three point six, plus eight times zero point eight is six point four, total ten percent.
> 1 S: the calculator "18 × 0.2 = 3.6 · 8 × 0.8 = 6.4" · 2 S: answer box "E(R) = 10%"

N045f · Deviations from ten are plus eight and minus two; their squares are sixty-four and four.
> 1 S: table column "R − E: +8, −2" · 2 S: "squares: 64, 4"

N045g · Variance: sixty-four times zero point two is twelve point eight, plus four times zero point eight is three point two, giving sixteen percent squared; press root for an S-D of four percent.
> 1 S: the calculator "64 × 0.2 = 12.8 · 4 × 0.8 = 3.2 · sum 16 √ = 4" · 2 S: answer box "Variance 16 · S-D 4%"

N045h · Watch the trap: do not divide by two after multiplying by probabilities, because the probabilities already sum to one.
> 1 C: trap card "÷ 2 after weighting ✗" · 2 B: "0.2 + 0.8 = 1" circled

N045i · The same table method works whether the exam gives monthly bond returns, yearly cash inflows, or a table of daily stock prices.
> 1 S: three small tables "monthly bond returns · yearly inflows · daily prices" · 2 B: one tick over all three

N046 · Try two on your own. A set has a variance of nine percent squared. What's the S-D?
> 1 C: check card "Chapter 2 · 2 questions" · 2 S: Q1 · H: 4 s

N047 · Three percent. Nine, root, three. Second. Two portfolios have the same average return. One has an S-D of four, the other six. Which is less risky?
> 1 S: answer "✓ 3%" · 2 S: Q2 · H: 3 s

N048 · The one with an S-D of four. Same return, smaller swing.
> 1 S: answer "✓ SD 4"

N049 · Variance is the average of squared deviations, and S-D is its root, back in the real units.
> 1 B: the two rule cards pulse · 2 M: lesson-map node 2 "variance and SD" · H: 1 s

N050 · Stretch your fingers. Halfway.
> 1 N: "halfway" · H: 1 s

## Chapter 3 · Choosing on mean and variance, and the bell curve

N051 · Now, choosing between two portfolios. Warm-up: variance is sixteen. S-D?
> 1 S: chapter title "3 · Mean, variance, and the bell" · H: 3 s

N052 · Four. Now a case, the kind the exam likes. Portfolio P earns ten percent on average, with an S-D of five. Portfolio Q earns fifteen, with an S-D of nine. Which one gives less risk for each unit of return?
> 1 S: two cards "P: mean 10% · σ 5%" · "Q: mean 15% · σ 9%" (illustrative) · H: 4 s

N053 · Q earns more, P swings less. Here neither rule is enough, since both mean and S-D differ. So we divide.
> 1 S: clouds "Q: earns more" · "P: swings less" · 2 N: "both differ → divide"

N054 · The coefficient of variation, C-V for short, is S-D divided by mean. Risk per unit of return. For P, five divided by ten, point five. For Q, nine divided by fifteen, point six.
> 1 C: rule card "CV = σ ÷ mean" [F7] · 2 S: the calculator "5 ÷ 10 = 0.5" · "9 ÷ 15 = 0.6"

N055 · Lower is better. P carries less risk for each unit of return. So, the rules. Same mean, pick the lower S-D. Same S-D, pick the higher mean. Both different, compare the C-V.
> 1 S: answer "✓ P (0.5 < 0.6)" · 2 C: rule card "same mean → lower σ · same σ → higher mean · both differ → lower CV" [F8]

N055a · Choosing the best portfolio by the coefficient of variation came up in June twenty twenty-six.
> 1 C: past-exam tag "June 2026" · 2 S: "pick by C-V"

N055b · Examiner trap: some candidates flip the fraction to mean divided by S-D and pick the higher number; always keep S-D on top, mean on the bottom, and pick the lower C-V.
> 1 C: trap card "mean ÷ S-D ✗" · 2 S: "C-V = S-D ÷ mean · lower wins" · 3 B: box "S-D on top"

N056 · Quick one. Two funds, both with an S-D of six. One earns eight percent, the other twelve. Which do you pick?
> 1 S: two small cards "σ 6 · 8%" "σ 6 · 12%" · H: 3 s

N057 · Twelve. Same risk, higher return.
> 1 S: answer "✓ 12%"

N058 · Now the picture behind all of this. Many returns follow a bell shape, the normal curve. Most values sit near the mean, fewer far out, and it's the same on both sides.
> 1 S: a bell curve draws live round a mean line [F9] · 2 B: underline "same on both sides"

N059 · Here are three numbers to remember. About sixty-eight percent of outcomes fall within one S-D of the mean. About ninety-five percent within two. About ninety-nine point seven within three.
> 1 S: bands shade: "±1σ ≈ 68%" · "±2σ ≈ 95%" · "±3σ ≈ 99.7%" [F9] · 2 B: box around the three

N060 · Say them with me. One, sixty-eight. Two, ninety-five. Three, ninety-nine point seven.
> 1 G: each band on its words

N061 · Try it. Branch C's daily shortfall averages five thousand rupees with an S-D of two. In about ninety-five percent of days, the shortfall lies between what and what?
> 1 S: the curve with "mean 5 · σ 2" · H: 6 s

N062 · Two S-Ds is four. Five minus four, one. Five plus four, nine. So between one and nine thousand rupees, on about ninety-five days in a hundred.
> 1 S: the calculator "2 × 2 = 4 · 5 − 4 = 1 · 5 + 4 = 9" · 2 S: the ±2σ band labelled "1 to 9"

N063 · One more idea, and we'll use it fully later in Module B. Risk managers care about one side only, the losses. That's one tail.
> 1 S: the left tail of the curve shades red, "one tail = losses"

N064 · In the exam you'll be given the number of S-Ds for one tail. About one point six five for ninety-five percent, and two point three three for ninety-nine percent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine percent, one-tailed.
> 1 S: two tags on the left tail "1.65σ · 95% one-tailed" · "2.33σ · 99% one-tailed" [F10, F11] · 2 N: "VaR: B09"

N065 · Two on the bell and the choice. About what share of outcomes lies within one S-D of the mean?
> 1 C: check card "Chapter 3 · 2 questions" · 2 S: Q1 · H: 3 s

N066 · About sixty-eight percent. Second. Fund X: mean twenty, S-D eight. Fund Y: mean ten, S-D five. Which has less risk per unit of return?
> 1 S: answer "✓ ≈ 68%" · 2 S: Q2 · H: 15 s

N067 · Fund X. Eight divided by twenty is point four. Five divided by ten is point five. Point four is lower.
> 1 S: the calculator "8 ÷ 20 = 0.4 · 5 ÷ 10 = 0.5" · 2 S: answer "✓ X"

N068 · When both mean and S-D differ, compare S-D divided by mean, and the lower one wins.
> 1 B: the CV card pulses · 2 M: lesson-map node 3 "mean–variance and the bell" · H: 1 s

## Chapter 4 · Volatility over time: the square root

N069 · Now the most asked sum of the lesson: volatility over time. First, two from the bell. Within two S-Ds of the mean lie about what share of outcomes?
> 1 S: chapter title "4 · Volatility over time" · 2 N: "most asked" · H: 3 s

N070 · Ninety-five percent. And variance is in what kind of units?
> 1 S: the bell, small · H: 3 s

N071 · Squared units. Now, volatility is simply the S-D of returns over a period. A day, a month, a year.
> 1 C: rule card "volatility = σ of returns over a period" [F12]

N071a · In risk management, volatility means how widely a value swings around its average, and statistically we measure it by the standard deviation.
> 1 S: a line swinging around a dashed average · 2 S: label "volatility → measured by S-D"

N071b · So a share that moves between five hundred, five hundred and fifty and four hundred and sixty is more volatile than one that moves between five hundred, five hundred and five and four hundred and ninety-eight. Its values sit farther from the mean.
> 1 S: two price strips "500 · 550 · 460" and "500 · 505 · 498" · 2 B: wider band around the first

N072 · Here's the question. A share's daily volatility is one percent. Over a year of two hundred and fifty trading days, is it two hundred and fifty percent, or something smaller? Lock it.
> 1 S: two answer cards "1% × 250 = 250%?" · "smaller?" · 2 C: pause card · H: 4 s

N073 · Smaller. Much smaller. Volatility doesn't grow with time. It grows with the square root of time.
> 1 S: the "250%" card crossed · 2 C: rule card "σ(T) = σ(1 day) × √T" [F13] · 3 B: circle "√T"

N074 · Why? Good days and bad days partly cancel. So the swings don't simply pile up. If the days move independently, the variance adds up day by day, and the S-D grows with the root.
> 1 S: the "√ stairs": steps that rise more slowly each time · 2 N: "variance adds up · σ grows with √T (if days are independent)" [F13]

N075 · So for one percent a day: two hundred and fifty, root, fifteen point eight one. Times one. About fifteen point eight percent a year. Not two hundred and fifty.
> 1 S: the calculator "250 √ = 15.8114 × 1 = 15.8114" · 2 B: strike on "250%"

N076 · Once more, slower. Multiply by the square root… of the number of days.
> 1 G: the √T card on its words

N077 · And as a question. Over four days, does volatility double, or go up four times?
> 1 S: "4 days" tag · H: 4 s

N078 · It doubles. The root of four is two.
> 1 S: answer "✓ × 2 (√4 = 2)"

N079 · Worked example. Daily volatility one point two percent. Two hundred and fifty trading days. Annual volatility? Watch. Two hundred and fifty, root, fifteen point eight one one four. Times one point two, equals eighteen point nine seven three seven.
> 1 S: data card "daily σ 1.2% · 250 days" · 2 S: the calculator "250 √ = 15.8114 × 1.2 = 18.9737" [N4] · 3 S: answer box "≈ 18.97% a year"

N080 · Now backwards. Annual volatility twenty percent, two hundred and fifty days. What's the ten-day volatility? I'll start, you finish.
> 1 S: data card "annual σ 20% · 250 days · find 10-day" · H: 2 s

N081 · Ten days is ten out of two hundred and fifty of the year. Ten divided by two hundred and fifty is point zero four. Now press root, then times twenty. Pause and press.
> 1 S: the calculator "10 ÷ 250 = 0.04" then blank · H: 15 s

N082 · Point zero four, root, point two. Times twenty, four percent. Another way: two hundred and fifty divided by ten is twenty-five, root five, and twenty divided by five is four. Same.
> 1 S: "0.04 √ = 0.2 × 20 = 4" · 2 S: "250 ÷ 10 = 25 √ = 5 · 20 ÷ 5 = 4" [N5] · 3 S: answer box "10-day σ = 4%"

N083 · If you got zero point eight, you divided twenty by twenty-five. That's dividing by the days, not by their root. Always take the root first.
> 1 N: "0.8 = forgot the root" · 2 B: underline "root first"

N084 · And the one the exam has asked: from many days down to one. A forty-nine-day volatility of thirty-five percent. What's the one-day volatility? Your turn, alone.
> 1 S: data card "49-day σ 35% · find 1-day" · H: 15 s

N085 · Forty-nine, root, seven. Thirty-five divided by seven, five percent. Not thirty-five divided by forty-nine.
> 1 S: the calculator "49 √ = 7 · 35 ÷ 7 = 5" [N6] · 2 S: answer box "1-day σ = 5%"

N085a · Scaling multi-day volatility down to one-day volatility has come up in June twenty twenty-three, December twenty twenty-four, and December twenty twenty-six, and scaling daily volatility up to multi-day volatility came up in December twenty twenty-five and June twenty twenty-six.
> 1 C: past-exam tags "Jun 2023 · Dec 2024 · Dec 2026" and "Dec 2025 · Jun 2026" · 2 S: arrows "down ÷ √T" · "up × √T"

N085b · Examiner trap: these sums now appear without options, where you type the answer yourself. So never divide by the days themselves, and never bring in two hundred and fifty-two trading days when the question only asks you to go from sixty-four days to one day: you need just the root of sixty-four.
> 1 C: trap card "typed answer, no options" · 2 B: strike "÷ days" · 3 B: strike "always 252"

N086 · So the three moves. Short to long, multiply by the root of the days. Long to short, divide by the root. And one year to n days, multiply by the root of n over the days in the year.
> 1 C: card "short → long: × √T · long → short: ÷ √T · year → n days: × √(n ÷ days in year)" [F14]

N087 · Which number of days? The one the question gives. Often two hundred and fifty, or two hundred and fifty-two, sometimes three hundred and sixty-five. Never guess it.
> 1 N: "days in the year = what the question says" [F15]

N088 · And this rule isn't just for the exam. Basel's nineteen ninety-six market-risk rules let banks work out a short-period value at risk and scale it up to ten days by the square root of time.
> 1 S: a tag "Basel 1996 B.4: shorter holding period → 10 days by √time" [F16] · 2 N: "VaR: B09"

N089 · Two on scaling. Daily volatility point eight percent. Sixteen-day volatility?
> 1 C: check card "Chapter 4 · 2 questions" · 2 S: Q1 · H: 15 s

N090 · Three point two percent. Sixteen, root, four. Four times point eight. Second. True or false: variance grows with time, and S-D with the root of time.
> 1 S: the calculator "16 √ = 4 × 0.8 = 3.2" [N7] · 2 S: answer "✓ 3.2%" · 3 S: Q2 · H: 4 s

N091 · True, when the days move independently.
> 1 S: answer "✓ true"

N092 · Volatility scales with the square root of time. Root first, then multiply or divide.
> 1 B: the √T card pulses · 2 M: lesson-map node 4 "volatility over time" · H: 1 s

N092a · Before the mixed round, a full case in today's exam style. You work out each figure yourself.
> 1 C: case card "Branch case · today's style" · H: 1 s

N092b · A borrower at your branch submits four-quarter cash inflows in lakh rupees for two units, plus summary data for a third.
> 1 S: borrower file "Units Alpha, Beta, Gamma · inflows ₹ lakh"

N092c · Unit Alpha's inflows are thirteen, nineteen, twenty-one, and twenty-seven lakh. Unit Beta's are fourteen, twenty-four, thirty, and thirty-two lakh. Unit Gamma has a mean inflow of forty lakh and a variance of one hundred and forty-four lakh squared.
> 1 S: table "Alpha 13 · 19 · 21 · 27" / "Beta 14 · 24 · 30 · 32" / "Gamma mean 40 · variance 144"

N092d · Step one: find Unit Alpha's mean, variance, and S-D.
> 1 S: step card "1 · Alpha: mean, variance, S-D" · H: 15 s

N092e · Press thirteen plus nineteen plus twenty-one plus twenty-seven equals eighty; divide by four equals twenty lakh mean. Deviations are minus seven, minus one, plus one, plus seven; squares are forty-nine, one, one, forty-nine, adding to one hundred. One hundred divided by four is twenty-five lakh squared variance; press root for five lakh S-D.
> 1 S: the calculator "13 + 19 + 21 + 27 = 80 ÷ 4 = 20" · 2 S: "squares 49, 1, 1, 49 = 100 ÷ 4 = 25 √ = 5" · 3 S: answer box "Alpha: 20 · 25 · 5"

N092f · Step two: find Unit Beta's mean, variance, and S-D.
> 1 S: step card "2 · Beta: mean, variance, S-D" · H: 15 s

N092g · Fourteen plus twenty-four plus thirty plus thirty-two equals one hundred; divide by four equals twenty-five lakh mean. Deviations are minus eleven, minus one, plus five, plus seven; squares are one hundred and twenty-one, one, twenty-five, forty-nine, adding to one hundred and ninety-six. Divide by four equals forty-nine lakh squared variance; press root for seven lakh S-D.
> 1 S: the calculator "14 + 24 + 30 + 32 = 100 ÷ 4 = 25" · 2 S: "squares 121, 1, 25, 49 = 196 ÷ 4 = 49 √ = 7" · 3 S: answer box "Beta: 25 · 49 · 7"

N092h · Step three: derive Unit Gamma's S-D, compute the C-V for all three units, and pick the unit with the lowest risk per rupee of inflow.
> 1 S: step card "3 · Gamma S-D, then C-V for all three" · H: 15 s

N092i · For Gamma, one hundred and forty-four, press root, equals twelve lakh S-D. Now divide S-D by mean: Alpha is five divided by twenty equals zero point two five; Beta is seven divided by twenty-five equals zero point two eight; Gamma is twelve divided by forty equals zero point three zero. Unit Alpha wins with the lowest C-V, zero point two five.
> 1 S: the calculator "144 √ = 12" · 2 S: C-V row "Alpha 0.25 · Beta 0.28 · Gamma 0.30" · 3 B: circle "Alpha"

N092j · Step four: the borrower also pledges shares with a twenty-five-day volatility of fifteen percent. Find the one-day volatility, then scale it to a nine-day period.
> 1 S: step card "4 · shares: 25-day σ 15% → 1-day → 9-day" · H: 12 s

N092k · Press twenty-five, then root, equals five; fifteen divided by five equals three percent one-day volatility. For nine days, press nine, then root, equals three; three times three equals nine percent.
> 1 S: the calculator "25 √ = 5 · 15 ÷ 5 = 3" · 2 S: "9 √ = 3 · 3 × 3 = 9" · 3 S: answer box "1-day 3% · 9-day 9%"

N092l · Notice the exam trap in step three: Gamma has the highest mean at forty lakh, but its variance is given in lakh squared, so you must take the square root before dividing by the mean.
> 1 C: trap card "highest mean ≠ least risk" · 2 B: underline "variance 144 → root first"

## Mixed practice

N093 · Last stretch. Five mixed ones, then the map. Use your calculator. One. Values two, four, six. Mean?
> 1 C: practice card "Mixed round · 5" · 2 S: Q1 · H: 4 s

N094 · Four. Two. Their variance? Deviations minus two, zero, plus two.
> 1 S: ✓ Q1 · 2 S: Q2 · H: 15 s

N095 · Squares four, zero, four. Sum eight. Divide by three, two point six six six seven. Three. And the S-D, to two decimals?
> 1 S: ✓ Q2 "8 ÷ 3 = 2.6667" · 2 S: Q3 · H: 8 s

N096 · Two point six six six seven, root, one point six three. Four. Mean return eight percent, S-D three. Between what returns do about sixty-eight percent of outcomes lie?
> 1 S: ✓ Q3 "√2.6667 = 1.63" · 2 S: Q4 "mean 8 · S-D 3 · 68%?" · H: 8 s

N097 · Five to eleven percent. Eight minus three, eight plus three. Five, the trap one. A set of values in rupees has a variance of twenty-five. Is the typical swing twenty-five rupees?
> 1 S: ✓ Q4 "8 − 3 = 5 · 8 + 3 = 11" · 2 S: Q5 · H: 4 s

N098 · No. Twenty-five is in rupees squared. The typical swing is the S-D, five rupees. Keep your score. Seven more are coming, in the forms recent papers use.
> 1 S: ✓ Q5 "σ = √25 = 5" · 2 N: "score so far · 7 more"

N098a · Six, statement form. Statement one: volatility is measured by the standard deviation. Statement two: standard deviation is in the same units as the data. Statement three: the coefficient of variation is the mean divided by the standard deviation. Which statements are correct?
> 1 C: practice card "Recent-paper forms · 7" · 2 S: Q6, three statements · H: 10 s

N098b · One and two only. The coefficient of variation is the other way up: standard deviation divided by the mean.
> 1 S: ✓ Q6 "1 and 2" · 2 B: strike statement 3 "C-V = S-D ÷ mean"

N098c · Seven, which of these is NOT true? A, deviations from the mean always add to zero. B, variance is in squared units. C, the standard deviation is always smaller than the variance. D, dividing by n minus one gives the sample variance.
> 1 S: Q7, options A to D · H: 10 s

N098d · C is not true. When the variance is between zero and one, say zero point two five, its root, zero point five, is larger than the variance.
> 1 S: ✓ Q7 "C" · 2 S: the calculator "0.25 √ = 0.5"

N098e · Eight, a typed answer with no options. A treasury bond earns fourteen percent with probability zero point six and four percent with probability zero point four. Type its expected return and its variance.
> 1 S: Q8 table "14% · p 0.6" / "4% · p 0.4" · 2 N: "type both" · H: 15 s

N098f · Expected return ten percent, variance twenty-four. Fourteen times zero point six is eight point four; four times zero point four is one point six; together, ten. Deviations plus four and minus six, squares sixteen and thirty-six. Sixteen times zero point six is nine point six, thirty-six times zero point four is fourteen point four; together, twenty-four.
> 1 S: the calculator "14 × 0.6 = 8.4 · 4 × 0.4 = 1.6 · 8.4 + 1.6 = 10" · 2 S: "16 × 0.6 = 9.6 · 36 × 0.4 = 14.4 · 9.6 + 14.4 = 24" · 3 S: ✓ Q8 "10% · 24"

N098g · Nine, typed. A bond's yearly volatility is twelve percent, and the question sets the year at two hundred and twenty-five trading days. Type its daily volatility.
> 1 S: Q9 "annual σ 12% · 225 days → 1-day" · H: 12 s

N098h · Zero point eight percent. Two hundred and twenty-five, root, fifteen. Twelve divided by fifteen, zero point eight.
> 1 S: the calculator "225 √ = 15 · 12 ÷ 15 = 0.8" · 2 S: ✓ Q9 "0.8%"

N098i · Ten, typed. An equity index has a daily volatility of one point four percent. Type its one-hundred-day volatility.
> 1 S: Q10 "daily σ 1.4% → 100-day" · H: 10 s

N098j · Fourteen percent. One hundred, root, ten. One point four times ten, fourteen.
> 1 S: the calculator "100 √ = 10 × 1.4 = 14" · 2 S: ✓ Q10 "14%"

N098k · Eleven, two funds. Fund M averages twelve percent with an S-D of three. Fund N averages twelve percent with a variance of sixteen. Which is less risky, and do you need the C-V?
> 1 S: Q11 "M: mean 12 · S-D 3" / "N: mean 12 · variance 16" · H: 10 s

N098l · Fund M. Same mean, so compare the S-Ds: three against root sixteen, four. No C-V needed.
> 1 S: the calculator "16 √ = 4 · 3 < 4" · 2 S: ✓ Q11 "Fund M"

N098m · Twelve, a desk case. A trading desk's daily profit and loss averages zero, with a daily S-D of forty lakh rupees. At ninety-nine percent, one tail, using two point three three S-Ds, what is the one-day loss line?
> 1 S: Q12 "mean 0 · S-D ₹40 lakh · 99% one tail · 2.33" · H: 10 s

N098n · Ninety-three point two lakh rupees. Two point three three times forty. Now add up all twelve. Nine or more, and your calculator hand is set. Fewer, and the sums in that chapter are the ones to redo.
> 1 S: the calculator "2.33 × 40 = 93.2" · 2 S: ✓ Q12 "₹93.2 lakh" · 3 N: "9–12: ready · fewer: redo that chapter's sums"

## The map, from memory

N099 · Now the map. You fill it first. Four branches. Say each before I draw it. Branch one. Mean and deviation?
> 1 M: the lesson-map skeleton, four empty branches · H: 5 s

N100 · Mean is sum over n. Deviation is value minus mean, and deviations add to zero. Branch two. Variance and S-D?
> 1 M: branch 1 fills · H: 5 s

N101 · Variance is the average of squared deviations, in squared units. S-D is its root. Divide by n, unless it says sample. Branch three. Choosing, and the bell?
> 1 M: branch 2 fills · H: 5 s

N102 · Same mean, lower S-D. Both differ, lower C-V, S-D over mean. Sixty-eight, ninety-five, ninety-nine point seven. Branch four. Volatility over time?
> 1 M: branch 3 fills · H: 5 s

N103 · Times root T to go longer, divide by root T to go shorter, root first. And use the days the question gives. That's the whole map.
> 1 M: branch 4 fills; the whole map glows once; the Module B map gets branch 5 "Statistics"

## Close

N104 · So now you can find a mean, a variance and an S-D with just the basic keys. You can choose between two portfolios on mean and S-D.
> 1 C: "you can now" list: "mean · variance · SD on the basic calculator · mean–variance choice" (B4.3)

N105 · And you can scale volatility from a day to a year and back. That's the statistics this syllabus needs for market risk. Value at risk builds on it in B-zero-nine.
> 1 C: list adds "volatility × or ÷ √T" · 2 N: "VaR: B09, B09b"

N106 · If any sum went wrong, redo it from the table. Homework. Two sums, tonight. The S-D of eight, ten and twelve. And the yearly volatility of half a percent a day, over two hundred and fifty days.
> 1 S: homework card "1) σ of 8, 10, 12 · 2) 0.5% a day, 250 days → a year" · 2 N: "answers in the next class"

N107 · Next class, a big story. How did banks end up needing capital for every risk? We start with Basel one. Here's a question. Why would bank regulators from many countries meet in a small Swiss town?
> 1 S: a timeline stub "1988 →" · 2 S: the question written large

N108 · That's the numbers class done. Two more sums on your own tonight, and we meet again next class.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2 and 5 lit
