# B16 · "How Likely Is a Loss? Hillier, Simulation, Decision Tree" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 4 r1: 8 / 9 / 8 / 9 · Gemini 3 r3: 8 / 9 / 9 / 9 · Gemini 5 r4: 8.5 / 9 / 9.5 / 9; their points mended
- Syllabus: B5.4 to B5.6 — Hillier's model; simulation; decision tree.
- Rule / Edition note (opening card): "CAIIB ABFM · Module B · May / June 2027 · rules up to 31 December 2026".
- Story: Varada Tools, Haveri: Shailaja (managing director, she), Dattatreya (finance head, he), Tejas of Mandovi Bank (he); see `story_B.md`. From B15: expected NPV ₹1.5 crore, standard deviation ₹2.26 crore. Case: Meruthi Mills, Balehonnur (Shabnam, Edwin).
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## The table at the back of the book

N001 · Zero point two five four six. Dattatreya's finger has stopped on the page. This is the number she wanted. Shailaja bends over it. And what does it say?
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module B · May / June 2027 · rules up to 31 December 2026"

N002 · That you lose money in one case out of four.
> 1 S: a page of tiny figures and a finger

N003 · She's silent for a while. And then she says something clever. So in three out of four I don't. How did he get this number? There are three ways to it. One man calculated. One let dice fall. And one drew a tree.
> 1 C: "HILLIER: a formula · SIMULATION: thousands of trials · DECISION TREE: step by step"


## How far away is zero?

N004 · We know from the last class what she can expect, one crore fifty. And how much it swings, two crore twenty-six.
> 2 C: "Expected NPV 1.5 · SD 2.26 (₹ crore)"

N005 · A loss begins at zero. Divide zero minus the expected value by the standard deviation—how many swings is zero away from the expectation?
> 2 C: "Z = ( 0 − 1.5 ) ÷ 2.26 = ?" · H: 14 s

N006 · Zero point six six, to the left. So minus.
> 2 B: "Z = −1.5 ÷ 2.26 = −0.66"

N007 · And now one looks into the table of the normal curve, the one that looks like a bell. For minus zero point six six it says, twenty-five per cent.
> 2 C: "NORMAL TABLE: Z = −0.66 → 25% = probability of a LOSS"

N008 · In the exam they give you the table value. You only need the first step. Zero, minus the expected value, divided by the standard deviation. If the minus gets bigger, is a loss more likely then, or less?
> 2 C: "Z = −0.66 or Z = −2 → where is a loss LESS likely?" · H: 7 s

N009 · Less. With minus two, zero is far away from the middle. Only two chances in a hundred.
> 2 C: "Z = −2 → about 2%"


## Hillier's short cut

N010 · Earlier we got that swing from three scenarios. But a project runs for years, and each year swings by itself. In nineteen sixty-three, Frederick Hillier thought about how to add these swings up.
> 3 C: "FREDERICK S. HILLIER, 1963: expected NPV and its SD from each YEAR's mean and SD"

N011 · First question. At what rate does he discount? With the high one, that has the risk in it already?
> 3 C: "Hillier discounts at: risk-adjusted rate or RISK-FREE rate?" · H: 6 s

N012 · At the risk-free rate. Because the risk is measured separately, by the swing. Otherwise one would count it twice.
> 3 C: "RISK-FREE rate · ✗ double counting"

N013 · Let's take a small project over two years. Nine crore out. The safe rate is ten per cent, so that the sum stays easy. The first year brings five and a half on average. The second, six point zero five.
> 3 C: "Outlay 9 · year 1: mean 5.5 · year 2: mean 6.05 · 10%"

N014 · What are the two worth today?
> 3 C: "5.5 ÷ 1.10 = ? · 6.05 ÷ 1.21 = ?" · H: 12 s

N015 · Five each. Ten in all. Minus nine, there's one crore left.
> 3 B: "5 + 5 − 9 = ₹1 crore = EXPECTED NPV"

N016 · Now the swings. The first year, one point one. The second, one point two one. Bring them to today as well. How much is each one worth today?
> 3 C: "SD year 1: 1.1 ÷ 1.10 · SD year 2: 1.21 ÷ 1.21" · H: 9 s

N017 · One each. And now comes the question on which everything hangs. How do you add two swings?
> 3 B: "1.0 and 1.0"

N018 · If the years know nothing of each other, a bad first year may be followed by a good second one. They partly cancel out. So one squares each, adds, and takes the root. What's that?
> 3 C: "INDEPENDENT years: √ ( 1² + 1² )" · H: 8 s

N019 · One point four one.
> 3 B: "√2 = 1.41"

N020 · But what if they are perfectly correlated, and the second year always does what the first one did? A bad one, and then surely a bad one again. Nothing cancels out. What do two swings of one make then?
> 3 C: "PERFECTLY CORRELATED years: 1 + 1 = ?" · H: 5 s

N021 · Two. One simply adds.
> 3 B: "1 + 1 = 2.0"

N022 · Which case is more dangerous?
> 3 C: "Independent 1.41 · correlated 2.0 → riskier?" · H: 5 s

N023 · The one in which everything hangs together.
> 3 C: "PERFECT CORRELATION = highest SD"

N024 · And real life lies in between. A part goes together, a part doesn't. Hillier has a mixed case for that, and its swing also lies in between.
> 3 C: "MIXED: INDEPENDENT < MIXED < PERFECTLY CORRELATED"

N025 · Nine past exam questions asked about Hillier, and nearly always about the same point. By what does his model measure the risk? The average? The payback? Or?
> 3 C: "Hillier measures RISK by?" · H: 6 s

N026 · By the standard deviation.
> 3 C: "STANDARD DEVIATION of the cash flows / NPV"


## Ten thousand times

N027 · Now to the one with the dice. Its name comes from a casino town, Monte Carlo simulation. In nineteen sixty-four, David Hertz said, let's not calculate, let's try it out. On a computer, ten thousand times.
> 4 C: "MONTE CARLO SIMULATION · DAVID B. HERTZ, 1964"

N028 · Tejas wants to see that at once. He writes prices on small papers, and the numbers of pumps, and costs. Three hats. From each hat he draws one paper.
> 4 S: three hats with small papers

N029 · A price, a number, a cost. From that he works out one result. He writes it down, puts the papers back, and draws again. After ten rounds he's tired. The computer isn't.
> 4 C: "One TRIAL = one random value for EACH input → one NPV"

N030 · Let's put his steps in order. First build the model of how the profit comes about. Second, give each number its distribution, so how likely each value is. Third, draw at random. Fourth, calculate. And fifth, do it all again thousands of times.
> 4 C: "1 MODEL · 2 DISTRIBUTIONS and correlations · 3 RANDOM draw · 4 NPV of the trial · 5 REPEAT thousands of times"

N031 · What comes straight after the model?
> 4 C: "Step 2?" · H: 5 s

N032 · The distributions.
> 4 C: "PROBABILITY DISTRIBUTIONS of the inputs"

N033 · What does one have in the end? Not one number, but a whole mountain of numbers. In the middle the average. On the left the bad ones.
> 4 C: "OUTPUT: expected NPV · SD · minimum, maximum · PROBABILITY of NPV < 0"

N034 · Does the simulation tell her then, do it, or leave it?
> 4 C: "Gives an accept / reject decision?" · H: 5 s

N035 · No. It only shows the picture. The decision is still hers.
> 4 C: "✗ only a RISK PROFILE"

N036 · And here too one discounts at the safe rate. For the same reason.
> 4 C: "RISK-FREE rate again"

N037 · And where does it go wrong? Tejas drew a very high price, and at the same time a very high number of pumps. Does that happen in real life?
> 4 C: "High price + high quantity in the same trial → realistic?" · H: 6 s

N038 · Hardly. If something becomes expensive, fewer people buy it. He forgot that the hats belong together. Whoever puts nonsense in gets nonsense out, ten thousand times.
> 4 C: "WEAKNESS: distributions and CORRELATIONS hard to know · GARBAGE IN, GARBAGE OUT · costly"


## Scenario or simulation?

N039 · The scenario has three pictures. The simulation has thousands. Does Hillier need a computer?
> 5 C: "Hillier: computer trials needed?" · H: 5 s

N040 · No. He has a formula. He calculates it directly.
> 5 C: "✗ ANALYTICAL"

N041 · And if the exam says, thousands of random trials, which one is it?
> 5 C: "Thousands of RANDOM trials → ?" · H: 4 s

N042 · Simulation.
> 5 C: "SIMULATION"


## The tree

N043 · And now Shailaja herself has an idea. Why must I decide everything today? Can't I first try it out in one taluk, and then we'll see?
> 6 S: a hand drawing a branch

N044 · That's how a business woman thinks, and for that there's the decision tree. It's for everything that goes in stages.
> 6 C: "DECISION TREE: decisions in STAGES, over TIME"

N045 · It has two signs. A square, there I decide. A circle, there fate decides.
> 6 C: "SQUARE = DECISION · CIRCLE = CHANCE"

N046 · Will people buy the pump in the trial? Square or circle?
> 6 C: "Will the trial succeed? → ?" · H: 4 s

N047 · Circle.
> 6 C: "CIRCLE"

N048 · Shall we build the big factory? What does she draw?
> 6 C: "Build the big plant? → ?" · H: 4 s

N049 · A square.
> 6 C: "SQUARE"

N050 · So let's draw it. The trial costs one crore. Six chances in ten that it goes well.
> 6 B: "Trial −1 · good 0.6 · bad 0.4"

N051 · If it goes well, she can build big. Then, seven in ten, plus ten crore, three in ten, minus two. Or she stays small, that brings a sure two.
> 6 B: "Good → BIG: 0.7: +10, 0.3: −2 · or SMALL: +2"

N052 · If it goes badly, she can build all the same, that's minus three. Or stop. Then it's zero.
> 6 B: "Bad → BUILD: −3 · or STOP: 0"


## From the back to the front

N053 · Where does one begin to calculate? At the trunk or at the tips?
> 7 C: "Start from the LEFT (today) or the RIGHT (the end)?" · H: 5 s

N054 · At the tips. From the back to the front. That's why it's called rollback.
> 7 C: "ROLLBACK = BACKWARD INDUCTION: right → left"

N055 · The big factory after a good trial. Seven tenths of ten, minus three tenths of two. How much?
> 7 C: "0.7 × 10 + 0.3 × ( −2 ) = ?" · H: 11 s

N056 · Six point four.
> 7 B: "7.0 − 0.6 = 6.4"

N057 · Six point four, or a sure two. What does she choose?
> 7 C: "Big 6.4 or small 2 → ?" · H: 4 s

N058 · Big. The other branch is cut off.
> 7 C: "BIG ✓ · small ✂"

N059 · And after a bad trial, minus three or zero?
> 7 C: "Build −3 or stop 0 → ?" · H: 4 s

N060 · Stop.
> 7 C: "STOP ✓"

N061 · Now back to the first circle. Six tenths of six point four, plus four tenths of zero, minus the one crore cost of the trial. How much is that?
> 7 C: "0.6 × 6.4 + 0.4 × 0 − 1 = ?" · H: 13 s

N062 · Two crore eighty-four lakh.
> 7 B: "3.84 − 1 = ₹2.84 crore"

N063 · How likely is the best path, a good trial and then a good factory? You multiply the two chances.
> 7 C: "0.6 × 0.7 = ?" · H: 9 s

N064 · Forty-two per cent. This is the joint probability. All paths together make one.
> 7 B: "0.42 = JOINT PROBABILITY · all paths add to 1"

N065 · And what was it worth that she was allowed to stop? Without the right to stop, that four-tenths chance of losing three crore would stay in the calculation.
> 7 C: "Without the right to stop: 0.4 × ( −3 ) = ?" · H: 7 s

N066 · One crore twenty less. That's what the freedom to change one's mind is worth. It's called a real option.
> 7 C: "₹1.2 crore = value of the option to ABANDON · REAL OPTIONS: expand, abandon, defer"

N067 · A usual net present value doesn't see that. It acts as if she had to march to the end with closed eyes.
> 7 C: "Static NPV ignores flexibility"

N068 · And the weakness of the tree? Too many branches. After five years with three possible outcomes each year, it turns into an unmanageable bush.
> 7 C: "WEAKNESS: a BUSHY MESS · subjective probabilities"


## Case: Meruthi Mills

N069 · Five marks from the coffee hills. Shabnam wants to buy a new coffee mill. The expected present value is thirty lakh, the standard deviation twenty.
> 8 C: "Case · Meruthi Mills · Shabnam, Edwin · expected NPV ₹30 lakh · SD ₹20 lakh"

N070 · Question one. How many swings is zero away?
> 8 C: "1. Z = ( 0 − 30 ) ÷ 20 = ?" · H: 7 s

N071 · Minus one and a half.
> 8 B: "Z = −1.5"

N072 · Question two. The table says six point seven per cent for it. What is this?
> 8 C: "2. 6.7% = ?" · H: 5 s

N073 · The chance of a loss.
> 8 C: "P ( NPV < 0 )"

N074 · Question three. Two years with a swing of three and four lakh, already in today's money. Independent of each other. Together?
> 8 C: "3. SDs 3 and 4, INDEPENDENT → ?" · H: 11 s

N075 · Five.
> 8 B: "√ ( 9 + 16 ) = √25 = 5"

N076 · Question four. And if they're perfectly correlated?
> 8 C: "4. PERFECTLY CORRELATED → ?" · H: 5 s

N077 · Seven.
> 8 B: "3 + 4 = 7"

N078 · Question five. Edwin draws a chance circle with a fifty-fifty chance of plus forty or minus ten. What is the expected value of this circle?
> 8 C: "5. 0.5 × 40 + 0.5 × ( −10 ) = ?" · H: 9 s

N079 · Fifteen.
> 8 B: "20 − 5 = 15"


## Six papers from the hat

N080 · Six papers from Tejas's hat.
> 9 S: a hat with six papers

N081 · One. Hillier's rate?
> 9 C: "Q1. Hillier's discount rate?" · H: 4 s

N082 · Risk-free.
> 9 C: "RISK-FREE"

N083 · Two. He measures risk by?
> 9 C: "Q2. Hillier: risk = ?" · H: 4 s

N084 · The standard deviation.
> 9 C: "STANDARD DEVIATION"

N085 · Three. Who brought the simulation into finance?
> 9 C: "Q3. Simulation: who?" · H: 5 s

N086 · David Hertz.
> 9 C: "DAVID HERTZ, 1964"

N087 · Four. A circle in the tree?
> 9 C: "Q4. Circle = ?" · H: 4 s

N088 · Chance.
> 9 C: "CHANCE"

N089 · Five. One solves the tree from where?
> 9 C: "Q5. Solve from?" · H: 4 s

N090 · From the right to the left.
> 9 C: "RIGHT → LEFT, rollback"

N091 · Six. The years are perfectly correlated. Root, or simply add?
> 9 C: "Q6. Perfect correlation → SDs?" · H: 5 s

N092 · Simply add.
> 9 C: "ADD"


## Formula, hats, tree

N093 · Close your eyes for a moment. The three ways. What's special about each?
> 10 C: "Hillier? · simulation? · tree?" · H: 13 s

N094 · Hillier, a formula with means and swings. Simulation, thousands of random trials. The tree, decisions in stages, solved from the back.
> 10 M: "Z = (0 − E) ÷ SD → P(loss) | Hillier 1963: risk-free rate; SD: independent √Σ, correlated Σ, mixed between | Monte Carlo, Hertz 1964: model, distributions, random draw, NPV, repeat; profile, no decision; garbage in, garbage out | tree: □ decision, ○ chance; rollback; joint p; real options: expand, abandon, defer; bushy"

N095 · Draw a tree with only one square and one circle. Umbrella or not, rain or not.
> 10 C: "Your task: the umbrella tree"

N096 · Shailaja tears the page with her tree out of the pad, folds it, and puts it in her purse.
> 10 S: a folded paper going into a purse

N097 · Dattatreya lays a coin on the table. Heads, you get a hundred rupees, he says. Tails, you get nothing. Or I give you forty at once, for sure. Shailaja looks at the coin. Then at him. Then she holds out her hand.
> 10 C: "Next time: what is a sure forty worth? Certainty equivalent"
