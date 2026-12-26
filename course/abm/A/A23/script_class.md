# Lesson A23 · Simulation

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A23_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7 / 8 / 9 / 8, fixed; r2: 9 / 9 / 9 / 9, fixed
- Syllabus: A9.1, A9.2 (simulation). Facts with opened sources: `gemini_ABM_SCRIPT_A23_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Musi Commercial Bank, Warangal: Srinath, Padmaja, Raghuram.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Farooq is standing beside the strongroom register at Gomti Bank in Lucknow, counting out cash packets for the morning counters, and he looks up with a tired smile. Welcome to the last class of Module A. By the end you will simulate a week at his counter by hand, on your basic calculator, and test a plan before it costs a rupee.

> 1 N: "Gomti Bank, Lucknow · Final Class of Module A · Simulation"

N002 · First, the simplex homework. The entering column had minus two against forty in the first row, and plus five against one hundred in the second. We never divide by a negative number, so the first row drops out. One hundred divided by five is twenty: the second row leaves, with a ratio of twenty.

> 2 S: A22b Homework Check · Ignore a₁ = −2 · Row 2: 100 ÷ 5 = 20 → Row 2 leaves (min ratio = 20)

## Why Simulation Exists

N003 · Now look at Farooq's morning headache. Every weekday at nine thirty he has to requisition wrapped cash packets from the currency chest for the teller counters. Over the past one hundred working days, daily demand has bounced randomly between ten and forty packets in steps of ten with no neat pattern. If he orders too few, counters run dry before lunch. If he orders too many, idle cash sits in the branch vault earning nothing.

> 3 S: Gomti Bank Cash-Packet Demand · 10, 20, 30, or 40 packets/day (random)

N004 · Alka steps over and asks why Dheeraj cannot simply run linear programming like he did last week. Dheeraj shakes his head: linear programming is a deterministic model, meaning every input is fixed and known with certainty, so algebra hands you one exact best answer. Here, customer demand changes by chance every single day; you need a stochastic model, meaning a model where inputs follow probabilities rather than fixed numbers.

> 4 S: Deterministic Model (fixed inputs → exact optimum, e.g. LP) vs Stochastic Model (random inputs → "what-if" outcomes)

N005 · That is what simulation does. In plain words, simulation means imitating a real banking system through a mathematical model so you can test what-if plans safely on paper or on a computer without disrupting live counters. It is used when a problem is too complex for a direct formula: a teller queue, the cash in an ATM, a stress test on the loan book. Outside banking, air-traffic control uses it too.

> 5 S: Simulation = imitating a real system via a model to test "what-if" plans · Uses: teller queues, ATM cash, inventory, air traffic, facility layout

N006 · One quick thought before we touch any numbers. Simulation imitates a real system. So can a bank use it to look back at an old bottleneck, or only to plan ahead?

> 6 N: "Past causes + future effects? Alongside traditional tools?" · H: 5 s

N007 · Both. It helps trace why a past queue built up, and it forecasts how a new plan will behave tomorrow. And managers use it along with their other statistical tools, not in place of them.

> 7 S: Check Answer · Both past causes & future effects · Used WITH statistical & management techniques

## The Five Steps and Random-Number Tags

N008 · To rehearse Farooq's mornings without moving real cash, we use Monte Carlo simulation—a method that feeds random numbers into a probability table to generate artificial days of demand. Here are the five steps. Do not learn them now; we will do each one with Farooq's numbers right after.

> 8 N: "Monte Carlo Simulation · 5 Steps"

N009 · Step one: define the uncertain variable—here, daily demand for cash packets. Step two: turn past counts into probabilities by dividing each frequency by the total number of days, and add them down to build cumulative probabilities ending at one.

> 9 S: Step 1: Define uncertain variable · Step 2: P(x) = Freq ÷ Total, then Cumulative P(x) → 1.00

N010 · Step three: assign non-overlapping two-digit random-number tags to each demand level, matching its exact share of the hundred numbers from zero zero to nine nine. Step four: read each given random number and match it to its demand bucket across your simulated days. Step five: compute the simulated average demand, and any profit or cost the branch wants to check.

> 10 S: Step 3: Assign non-overlapping 00–99 tags · Step 4: Map random numbers to days · Step 5: Compute simulated average (and profit/cost)

N011 · Here is Farooq's table, built from his last one hundred working days. Follow the first row. Ten packets were needed on twenty days out of one hundred, so the probability is zero point two zero. Twenty packets were needed on thirty-five days: zero point three five. Add the two, and the cumulative probability is zero point five five. Thirty packets on thirty days is zero point three zero, and the total climbs to zero point eight five. Forty packets on fifteen days is zero point one five, and the total ends at one.

> 11 S: Lucknow Cash Packets (100 days) · 10: P=0.20, Cum=0.20 | 20: P=0.35, Cum=0.55 | 30: P=0.30, Cum=0.85 | 40: P=0.15, Cum=1.00

N012 · Now step three, slowly, because easy marks go missing here. We have one hundred two-digit random numbers running from zero zero up to nine nine. Because zero zero itself counts as the first number, a twenty-per cent share takes the twenty numbers from zero zero to one nine—not zero zero to two zero.

> 12 S: TRAP · 00–19 = 20 numbers (correct) · 00–20 = 21 numbers (WRONG! Double-counts 20)

N013 · Count it on your fingers if you ever doubt it: zero zero to zero nine is ten numbers, and one zero to one nine is another ten numbers, making exactly twenty. If you wrote zero zero to two zero, you would have twenty-one numbers, and twenty would overlap with the next row.

> 13 S: Rule for 00–99 Tags · Row ends at (Cum P × 100) − 1 · Next row starts at previous Cum P × 100

N014 · So on Farooq's board, ten packets gets zero zero to one nine. Twenty packets takes the next thirty-five numbers, starting right at two zero and ending at five four—one less than fifty-five. Thirty packets takes five five to eight four—one less than eighty-five. And forty packets takes eight five to nine nine, which is fifteen numbers, closing the full hundred with zero gaps and zero overlaps.

> 14 S: Complete Lucknow Table · 10: 00–19 | 20: 20–54 | 30: 55–84 | 40: 85–99

N015 · One small caution on exam tables: occasionally an exam paper numbers its hundred tags from zero one to one hundred, using zero zero to stand for one hundred. Under that convention, twenty per cent gets zero one to two zero and the next thirty-five per cent gets two one to five five—still exactly twenty and thirty-five numbers. Always check whether the question starts at zero zero or zero one, and never mix the two.

> 15 S: Convention Check · 00–99 starts at 00 (00–19) · 01–100 starts at 01 (01–20) · Never mix!

## Five Days by Me, Five Days by You

N016 · Now let us run Step four and Step five together on that table. First, I will simulate five days using five two-digit random numbers drawn from a table: fourteen, sixty-two, forty-five, ninety-one, and twenty-eight.

> 16 S: Narrator 5-Day Run · Random numbers: 14, 62, 45, 91, 28

N017 · Day one: fourteen sits inside zero zero to one nine, so demand is ten packets. Day two: sixty-two sits inside five five to eight four, so demand is thirty packets. Day three: forty-five sits inside two zero to five four, so demand is twenty packets. Day four: ninety-one sits inside eight five to nine nine, so demand is forty packets. Day five: twenty-eight sits inside two zero to five four, so demand is twenty packets.

> 17 S: Mapped Demands · 14→10 | 62→30 | 45→20 | 91→40 | 28→20

N018 · Now pick up your basic exam calculator and add the five demands: ten, thirty, twenty, forty and twenty. The screen shows one hundred twenty packets. Divide by five: twenty-four packets a day.

> 18 S: Basic Calculator · 10 + 30 + 20 + 40 + 20 = 120 → ÷ 5 = 24.00 packets/day

N019 · Now it is your turn on the same Lucknow table in front of you. Simulate the next five days using the five random numbers on the board: zero five, eighty-nine, sixty-four, ninety-two, and fifty-eight. Map each number to its packet demand, add the five demands, and divide by five to get your simulated average.

> 19 S: Your Turn (Lucknow Table: 10: 00–19 | 20: 20–54 | 30: 55–84 | 40: 85–99) · RNs: 05, 89, 64, 92, 58 · Find 5-day average · H: 40 s

N020 · Let us check every day together. Zero five falls in zero zero to one nine, giving ten packets. Eighty-nine falls in eight five to nine nine, giving forty packets. Sixty-four falls in five five to eight four, giving thirty packets. Ninety-two falls in eight five to nine nine, giving forty packets. Fifty-eight falls in five five to eight four, giving thirty packets.

> 20 S: Learner Run Mapped · 05→10 | 89→40 | 64→30 | 92→40 | 58→30

N021 · On your basic calculator: press ten, plus forty, plus thirty, plus forty, plus thirty, equals—one hundred fifty packets. Press divide by five, equals—thirty packets per day.

> 21 S: Basic Calculator · 10 + 40 + 30 + 40 + 30 = 150 → ÷ 5 = 30.00 packets/day

## Simulated Average Against Expected Value

N022 · Hold on, says Farooq, looking puzzled. My five-day run gave twenty-four packets a day, and your five-day run on the same table gave thirty packets a day. Which one is the true long-run average?

> 22 N: "Run 1 = 24 packets/day · Run 2 = 30 packets/day · Why did they differ?"

N023 · Let us compute the theoretical expected value from our probability lesson, where you multiply each demand by its probability and add the products. On your basic calculator, because there are no brackets, work one product at a time and jot each figure down.

> 23 S: Expected Value E(X) = Σ x · P(x)

N024 · Ten times zero point two zero equals two. Twenty times zero point three five equals seven. Thirty times zero point three zero equals nine. Forty times zero point one five equals six. Now add them: two plus seven plus nine plus six equals twenty-four packets per day.

> 24 S: Basic Calculator · 10×0.20=2 | 20×0.35=7 | 30×0.30=9 | 40×0.15=6 → 2+7+9+6 = 24.00 packets/day

N025 · Look at what just happened. The true long-run expected value is twenty-four packets a day. In my five-day draw, luck happened to land right on twenty-four; in your five-day draw, three high random numbers pulled the average up to thirty. So a short simulation run wanders randomly around the true expected value, and only when you simulate a large number of days does the sample mean settle close to twenty-four.

> 25 S: TRAP · A short run wanders! Simulated average approaches E(X) only as N grows large

N026 · Why does this matter to a branch manager? If Farooq trusts a five-day trial that happened to run hot at thirty, he will over-order cash every morning and lock up idle vault money. In practice, banks run hundreds or thousands of simulated days on a computer before setting branch cash limits.

> 26 N: "Why bankers care: never set cash limits from a tiny 5-day run"

## What Simulation Can and Cannot Do

N027 · Kalpana joins the desk from the regional office and asks the sharpest question of the morning: once Farooq runs a thousand simulated days, will simulation hand him the mathematically best number of packets to order? Think for a moment before answering.

> 27 N: "Does simulation find the guaranteed optimal stocking level?" · H: 5 s

N028 · No. Simulation does not find the best answer on its own, and papers ask this. Linear programming optimises; simulation only tests the specific plan you give it. If Farooq asks what happens if he stocks twenty-five packets, simulation estimates his average sales and shortage; if he wants to compare stocking thirty packets, he runs the simulation again and compares the two outcomes.

> 28 S: TRAP · Simulation ≠ Optimisation · It evaluates the policy you test ("what-if" tool)

N028a · What else goes against it? It takes time, money, and people who know computers. Every run is only an estimate. And if the probabilities you feed into the table are wrong, the simulated answer will be wrong too.


> 1 C: "Limits: needs computer skill · costs time and money · only an estimate · wrong inputs → wrong answer"

N028b · A paper may give you three statements. One, it studies a real system through a model. Two, it needs computer knowledge. Three, it imitates the real system. Which are true?


> 1 B: "1 studies through a model · 2 needs computer knowledge · 3 imitates the real system" · H: 8 s

N028c · All three. And if they ask where it is not used, look for the job where a plain formula gives the exact answer, like simple interest. Queues, stock, traffic and weather are all uncertain, so simulation helps there.


> 1 C: "Fits: queues · stock · traffic · weather · Not needed: exact formula, e.g. simple interest"

N029 · Three terms from Farooq's own set-up also come up in past papers.

> 29 N: "Three Methodology Building Blocks"

N030 · First, every simulation separates controllable inputs, the ones Farooq decides, such as how many packets to stock, from uncontrollable inputs, such as how many customers walk in.

> 30 S: Controllable Inputs (decision levers: servers, stock) vs Uncontrollable Inputs (random demand, weather)

N030a · Right alongside those inputs, watch out for two look-alike model checks that come up in exams. Verification asks: did we build the model correctly, with no mistakes in the program? Validation asks: does it behave like the real branch?


> 1 C: "Verification = model built correctly · Validation = model matches the real world"

N031 · Second, a simulation clock can advance in two ways. With fixed time steps, we check the counter at equal gaps, say every five minutes, and we may miss exactly when something happened. With next-event steps, the clock jumps straight from one customer to the next and skips the quiet minutes.

> 31 S: Time Advance · Fixed-increment (equal ticks; accuracy tradeoff) vs Next-event / variable (jumps event to event)

N032 · Third, you must set a clear stopping rule: stop after a fixed simulated period such as an eight-hour banking day, stop after a fixed count of customers or trials, or run until the average stops moving much, which is called a steady state.

> 32 S: Stopping Rules · Fixed time period (e.g. 8 hrs) · Fixed event/trial count (n) · Steady-state equilibrium

## Case Study: Musi Commercial Bank, Warangal

N033 · Time to put all of this to work in a five-question exam-style case at a fresh branch. Srinath, Padmaja and Raghuram work at Musi Commercial Bank in Warangal. Their forex desk stocks thirty prepaid travel cards every morning; each card sold earns eighty rupees of net fee income, while each unsold card at day-end costs twenty rupees in holding and expiry loss.

> 33 S: Case · Musi Commercial Bank, Warangal · Stock = 30 cards/day · Profit/sold = ₹80 · Loss/unsold = ₹20

N034 · Over the past fifty working days, daily demand for travel cards across the four rows on the board was twenty cards on fifteen days, thirty cards on twenty days, forty cards on ten days, and fifty cards on five days. That table stays on the board for all five questions, along with four random numbers for a four-day trial — starting with eighteen and ending with ninety-five, which I will read out in full when we need them.

> 34 S: Warangal Demand (50 days) · 20: 15d | 30: 20d | 40: 10d | 50: 5d · 4-Day RNs: 18, 74, 42, 95

N035 · Question one. Using the zero zero to nine nine convention, what is the probability for a demand of thirty cards, and what exact two-digit random-number tag interval does Padmaja assign to that row?

> 35 S: Q1 · Find P(30 cards) and its 00–99 tag interval · H: 20 s

N036 · Twenty days divided by fifty total days equals zero point four zero. The first row, twenty cards, took fifteen divided by fifty, or zero point three zero—tags zero zero to two nine. Adding zero point four zero brings cumulative probability to zero point seven zero, so thirty cards gets tags three zero to six nine. The near miss is writing three zero to seven zero, which sneaks in forty-one numbers instead of forty.

> 36 S: Q1 Answer · P(30) = 20 ÷ 50 = 0.40 · Cum: 0.30 → 0.70 · Tags: 30–69 (40 numbers)

N037 · Let us finish the remaining two tag rows on the board before Question two: forty cards has probability zero point two zero, cumulative zero point nine zero, tags seven zero to eight nine; fifty cards has probability zero point one zero, cumulative one point zero zero, tags nine zero to nine nine.

> 37 S: Warangal Tags · 20: 00–29 | 30: 30–69 | 40: 70–89 | 50: 90–99

N038 · Question two. Using the four random numbers on the board—eighteen, seventy-four, forty-two, and ninety-five—compute the average simulated daily demand over those four days.

> 38 S: Q2 · RNs: 18, 74, 42, 95 → Find 4-day average simulated demand · H: 20 s

N039 · Map each random number: eighteen gives twenty cards, seventy-four gives forty cards, forty-two gives thirty cards, and ninety-five gives fifty cards. On your basic calculator: twenty plus forty plus thirty plus fifty equals one hundred forty; divide by four equals thirty-five cards per day. Do not mix it up with twenty-seven point five—that happens if you cap demand at the stock of thirty before averaging, which gives average sales rather than average demand.

> 39 S: Q2 Answer · 18→20, 74→40, 42→30, 95→50 · (20+40+30+50) ÷ 4 = 140 ÷ 4 = 35.00 cards/day

N040 · Question three. Remember that Warangal stocks exactly thirty cards each morning, earns eighty rupees per card sold, and loses twenty rupees per unsold card. What is the branch's net profit across all four simulated days combined?

> 40 S: Q3 · Stock = 30/day · Demands: 20, 40, 30, 50 · Profit ₹80/sold, Loss ₹20/unsold · Find 4-day net profit · H: 25 s

N041 · Go day by day. On day one only twenty are asked for: twenty sold, ten left over. On the other three days, demand reaches or passes thirty, so all thirty cards are sold each day — ninety cards in all. That makes one hundred ten cards sold and ten left. One hundred ten times eighty is eight thousand eight hundred. Ten times twenty is two hundred. The profit is eight thousand six hundred rupees. Whoever answers eight thousand eight hundred forgot the ten cards nobody bought.

> 41 S: Q3 Answer · Sold = 110 (×₹80 = ₹8,800) · Unsold = 10 (×₹20 = ₹200) · Net Profit = ₹8,600

N042 · Question four. Suppose on day five, Padmaja tests a dynamic stocking rule: order whatever number of cards was demanded the previous day. Day four's demand was fifty cards, so she stocks fifty cards on day five, and day five's random number is twelve. What is day five's net profit?

> 42 S: Q4 · Day 5 stock = Day 4 demand (50) · Day 5 RN = 12 · Profit ₹80/sold, Loss ₹20/unsold · Find Day 5 net profit · H: 20 s

N043 · Random number twelve sits in zero zero to two nine, so day five demand is twenty cards. Having stocked fifty cards, Padmaja sells twenty cards and is left with thirty unsold cards. On your basic calculator: twenty times eighty equals one thousand six hundred rupees; thirty times twenty equals six hundred rupees; one thousand six hundred minus six hundred equals one thousand rupees net profit. Watch out for one thousand six hundred rupees—that ignores the steep six hundred rupee loss from over-ordering based on yesterday's spike.

> 43 S: Q4 Answer · RN 12 → demand 20 · Sold 20 (₹1,600) − Unsold 30 (₹600) = ₹1,000

N044 · Question five. Srinath looks at the four-day net profit of eight thousand six hundred rupees and asks Raghuram: does this run prove that stocking thirty cards is the mathematically best policy for Warangal? Give the two reasons why Raghuram should say no.

> 44 S: Q5 · Does a 4-day run prove stock = 30 is mathematically optimal? Give 2 reasons · H: 10 s

N045 · First, simulation is a what-if testing tool, not an optimisation tool—it only measures the policy you feed into it, so we have not even tested stocking thirty-five or forty cards. Second, four days is far too short a run; random luck makes small samples wander wildly, so Raghuram needs many more simulated days before recommending a permanent branch policy. Another common slip is blaming the random-number table itself, when the real flaw is treating a tiny what-if trial as an exact optimum.

> 45 S: Q5 Answer · (1) Simulation tests policies, does not optimise · (2) 4 days is too short (wanders)

## Closing Recall and Homework

N046 · Before we close Module A, pause and say four things from memory: the two-digit tag end rule, what a short run does, what simulation cannot guarantee, and the two ways a simulation clock can advance.

> 46 N: "Recall 4 pillars: tag end rule · short run · no optimum · clock advance" · H: 20 s

N047 · Here they are: for zero zero to nine nine tags, each row ends one below the cumulative percentage so zero zero to one nine holds twenty numbers; a short run wanders around the true expected value; simulation tests a policy rather than finding a guaranteed mathematical optimum; and a simulation clock advances either in fixed time ticks or by jumping from one event to the next.

> 47 S: 4 Pillars · 00–19 = 20 nums · Short run wanders · Tests policy (no optimum) · Fixed vs next-event clock

> 1 M: centre "Monte Carlo Simulation" · "Deterministic vs Stochastic: Linear programming is deterministic, optimises; Simulation is stochastic, tests what-if plans; Simulation never guarantees mathematical optimum (trap)" · "Monte Carlo Steps: List outcomes and past probabilities; Build cumulative probability column; Assign random-number tag intervals; Draw random numbers and simulate days" · "Random Number Tags: 00-99 table ends 1 below cumulative; 20% gets 00-19, not 00-20 (trap); Next row starts at prior cumulative" · "Run Length and Inputs: Short runs wander from expected value; Long runs settle near true mean; Controllable inputs = stock we decide; Uncontrollable inputs = random customer demand" · "Clock and Stopping: Fixed-time clock steps at equal gaps; Next-event clock jumps event to event; Stop by period, trials, or steady state"

N048 · Here is one quick homework problem for your Module A revision. In a zero zero to nine nine random-number table, if an event has a probability of zero point one five and the previous cumulative probability was zero point four zero, what exact two-digit random-number interval do you assign to this event?

> 48 S: A23 Homework · 00–99 table · Prior Cum P = 0.40, Event P = 0.15 · Find exact 2-digit interval

N049 · Back in Lucknow, Farooq closes his strongroom register, Dheeraj stacks his last set of sheets, and Alka switches off the desk lamp as Kalpana waves from the doorway—our Gomti Bank team has walked with us through every corner of quantitative banking, and we leave them ready for Monday morning. Take a quiet breath, be proud of finishing Module A, and I will meet you fresh when people management begins in Module B.

> 49 N: "End of Module A · Gomti Bank, Lucknow"
