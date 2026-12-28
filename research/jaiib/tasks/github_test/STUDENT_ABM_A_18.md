# STUDENT_ABM_A_18: the whole subject as a student · A23 to A23

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_18.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 18 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Advanced Bank Management (ABM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```
Repair faults first: a question without its answer, a broken promise between classes, a word used before it is explained, a rule that contradicts another class, a sentence nobody would say. NEW is the whole line, as a warm teacher says it: full sentences, no lists of bare figures, no slashes or symbols, no instruction to us. Leave a line alone if it is only a matter of taste. The pictures' maps are not to be repaired here.

### 8. The whole module (this is its last part)
Look at your answers to all parts. Then: my satisfaction with the module (1 to 10) and why; would I pay, and how much for the whole paper; do I trust this teacher; the best and the weakest three classes; the three habits of the teacher that tire me most; what is missing that other courses have; do the maps of the classes join into one picture of the module; do I feel ready for the past questions of this module, and on which topics not; the five changes that would do most.

## The classes

### Class A23

**Warm-up**
N001: Farooq is standing beside the strongroom register at Gomti Bank in Lucknow, counting out cash packets for the morning counters, and he looks up with a tired smile. Welcome to the last class of Module A. By the end you will simulate a week at his counter by hand, on your basic calculator, and test a plan before it costs a rupee.
N002: First, the simplex homework. The entering column had minus two against forty in the first row, and plus five against one hundred in the second. We never divide by a negative number, so the first row drops out. One hundred divided by five is twenty: the second row leaves, with a ratio of twenty.

**Why Simulation Exists**
N003: Now look at Farooq's morning headache. Every weekday at nine thirty he has to requisition wrapped cash packets from the currency chest for the teller counters. Over the past one hundred working days, daily demand has bounced randomly between ten and forty packets in steps of ten with no neat pattern. If he orders too few, counters run dry before lunch. If he orders too many, idle cash sits in the branch vault earning nothing.
N004: Alka steps over and asks why Dheeraj cannot simply run linear programming like he did last week. Dheeraj shakes his head: linear programming is a deterministic model, meaning every input is fixed and known with certainty, so algebra hands you one exact best answer. Here, customer demand changes by chance every single day; you need a stochastic model, meaning a model where inputs follow probabilities rather than fixed numbers.
N005: That is what simulation does. In plain words, simulation means imitating a real banking system through a mathematical model so you can test what-if plans safely on paper or on a computer without disrupting live counters. It is used when a problem is too complex for a direct formula: a teller queue, the cash in an ATM, a stress test on the loan book. Outside banking, air-traffic control uses it too.
N006: One quick thought before we touch any numbers. Simulation imitates a real system. So can a bank use it to look back at an old bottleneck, or only to plan ahead?
(pause 5 seconds)
N007: Both. It helps trace why a past queue built up, and it forecasts how a new plan will behave tomorrow. And managers use it along with their other statistical tools, not in place of them.

**The Five Steps and Random-Number Tags**
N008: To rehearse Farooq's mornings without moving real cash, we use Monte Carlo simulation—a method that feeds random numbers into a probability table to generate artificial days of demand. Here are the five steps. Do not learn them now; we will do each one with Farooq's numbers right after.
N009: Step one: define the uncertain variable—here, daily demand for cash packets. Step two: turn past counts into probabilities by dividing each frequency by the total number of days, and add them down to build cumulative probabilities ending at one.
N010: Step three: assign non-overlapping two-digit random-number tags to each demand level, matching its exact share of the hundred numbers from zero zero to nine nine. Step four: read each given random number and match it to its demand bucket across your simulated days. Step five: compute the simulated average demand, and any profit or cost the branch wants to check.
N011: Here is Farooq's table, built from his last one hundred working days. Follow the first row. Ten packets were needed on twenty days out of one hundred, so the probability is zero point two zero. Twenty packets were needed on thirty-five days: zero point three five. Add the two, and the cumulative probability is zero point five five. Thirty packets on thirty days is zero point three zero, and the total climbs to zero point eight five. Forty packets on fifteen days is zero point one five, and the total ends at one.
N012: Now step three, slowly, because easy marks go missing here. We have one hundred two-digit random numbers running from zero zero up to nine nine. Because zero zero itself counts as the first number, a twenty-per cent share takes the twenty numbers from zero zero to one nine—not zero zero to two zero.
N013: Count it on your fingers if you ever doubt it: zero zero to zero nine is ten numbers, and one zero to one nine is another ten numbers, making exactly twenty. If you wrote zero zero to two zero, you would have twenty-one numbers, and twenty would overlap with the next row.
N014: So on Farooq's board, ten packets gets zero zero to one nine. Twenty packets takes the next thirty-five numbers, starting right at two zero and ending at five four—one less than fifty-five. Thirty packets takes five five to eight four—one less than eighty-five. And forty packets takes eight five to nine nine, which is fifteen numbers, closing the full hundred with zero gaps and zero overlaps.
N015: One small caution on exam tables: occasionally an exam paper numbers its hundred tags from zero one to one hundred, using zero zero to stand for one hundred. Under that convention, twenty per cent gets zero one to two zero and the next thirty-five per cent gets two one to five five—still exactly twenty and thirty-five numbers. Always check whether the question starts at zero zero or zero one, and never mix the two.

**Five Days by Me, Five Days by You**
N016: Now let us run Step four and Step five together on that table. First, I will simulate five days using five two-digit random numbers drawn from a table: fourteen, sixty-two, forty-five, ninety-one, and twenty-eight.
N017: Day one: fourteen sits inside zero zero to one nine, so demand is ten packets. Day two: sixty-two sits inside five five to eight four, so demand is thirty packets. Day three: forty-five sits inside two zero to five four, so demand is twenty packets. Day four: ninety-one sits inside eight five to nine nine, so demand is forty packets. Day five: twenty-eight sits inside two zero to five four, so demand is twenty packets.
N018: Now pick up your basic exam calculator and add the five demands: ten, thirty, twenty, forty and twenty. The screen shows one hundred twenty packets. Divide by five: twenty-four packets a day.
N019: Now it is your turn on the same Lucknow table in front of you. Simulate the next five days using the five random numbers on the board: zero five, eighty-nine, sixty-four, ninety-two, and fifty-eight. Map each number to its packet demand, add the five demands, and divide by five to get your simulated average.
(pause 40 seconds)
N020: Let us check every day together. Zero five falls in zero zero to one nine, giving ten packets. Eighty-nine falls in eight five to nine nine, giving forty packets. Sixty-four falls in five five to eight four, giving thirty packets. Ninety-two falls in eight five to nine nine, giving forty packets. Fifty-eight falls in five five to eight four, giving thirty packets.
N021: On your basic calculator: press ten, plus forty, plus thirty, plus forty, plus thirty, equals—one hundred fifty packets. Press divide by five, equals—thirty packets per day.

**Simulated Average Against Expected Value**
N022: Hold on, says Farooq, looking puzzled. My five-day run gave twenty-four packets a day, and your five-day run on the same table gave thirty packets a day. Which one is the true long-run average?
N023: Let us compute the theoretical expected value from our probability lesson, where you multiply each demand by its probability and add the products. On your basic calculator, because there are no brackets, work one product at a time and jot each figure down.
N024: Ten times zero point two zero equals two. Twenty times zero point three five equals seven. Thirty times zero point three zero equals nine. Forty times zero point one five equals six. Now add them: two plus seven plus nine plus six equals twenty-four packets per day.
N025: Look at what just happened. The true long-run expected value is twenty-four packets a day. In my five-day draw, luck happened to land right on twenty-four; in your five-day draw, three high random numbers pulled the average up to thirty. So a short simulation run wanders randomly around the true expected value, and only when you simulate a large number of days does the sample mean settle close to twenty-four.
N026: Why does this matter to a branch manager? If Farooq trusts a five-day trial that happened to run hot at thirty, he will over-order cash every morning and lock up idle vault money. In practice, banks run hundreds or thousands of simulated days on a computer before setting branch cash limits.

**What Simulation Can and Cannot Do**
N027: Kalpana joins the desk from the regional office and asks the sharpest question of the morning: once Farooq runs a thousand simulated days, will simulation hand him the mathematically best number of packets to order? Think for a moment before answering.
(pause 5 seconds)
N028: No. Simulation does not find the best answer on its own, and papers ask this. Linear programming optimises; simulation only tests the specific plan you give it. If Farooq asks what happens if he stocks twenty-five packets, simulation estimates his average sales and shortage; if he wants to compare stocking thirty packets, he runs the simulation again and compares the two outcomes.
N028a: What else goes against it? It takes time, money, and people who know computers. Every run is only an estimate. And if the probabilities you feed into the table are wrong, the simulated answer will be wrong too.
N028b: A paper may give you three statements. One, it studies a real system through a model. Two, it needs computer knowledge. Three, it imitates the real system. Which are true?
(pause 8 seconds)
N028c: All three. And if they ask where it is not used, look for the job where a plain formula gives the exact answer, like simple interest. Queues, stock, traffic and weather are all uncertain, so simulation helps there.
N029: Three terms from Farooq's own set-up also come up in past papers.
N030: First, every simulation separates controllable inputs, the ones Farooq decides, such as how many packets to stock, from uncontrollable inputs, such as how many customers walk in.
N030a: Right alongside those inputs, watch out for two look-alike model checks that come up in exams. Verification asks: did we build the model correctly, with no mistakes in the program? Validation asks: does it behave like the real branch?
N031: Second, a simulation clock can advance in two ways. With fixed time steps, we check the counter at equal gaps, say every five minutes, and we may miss exactly when something happened. With next-event steps, the clock jumps straight from one customer to the next and skips the quiet minutes.
N032: Third, you must set a clear stopping rule: stop after a fixed simulated period such as an eight-hour banking day, stop after a fixed count of customers or trials, or run until the average stops moving much, which is called a steady state.

**Case Study: Musi Commercial Bank, Warangal**
N033: Time to put all of this to work in a five-question exam-style case at a fresh branch. Srinath, Padmaja and Raghuram work at Musi Commercial Bank in Warangal. Their forex desk stocks thirty prepaid travel cards every morning; each card sold earns eighty rupees of net fee income, while each unsold card at day-end costs twenty rupees in holding and expiry loss.
N034: Over the past fifty working days, daily demand for travel cards across the four rows on the board was twenty cards on fifteen days, thirty cards on twenty days, forty cards on ten days, and fifty cards on five days. That table stays on the board for all five questions, along with four random numbers for a four-day trial — starting with eighteen and ending with ninety-five, which I will read out in full when we need them.
N035: Question one. Using the zero zero to nine nine convention, what is the probability for a demand of thirty cards, and what exact two-digit random-number tag interval does Padmaja assign to that row?
(pause 20 seconds)
N036: Twenty days divided by fifty total days equals zero point four zero. The first row, twenty cards, took fifteen divided by fifty, or zero point three zero—tags zero zero to two nine. Adding zero point four zero brings cumulative probability to zero point seven zero, so thirty cards gets tags three zero to six nine. The near miss is writing three zero to seven zero, which sneaks in forty-one numbers instead of forty.
N037: Let us finish the remaining two tag rows on the board before Question two: forty cards has probability zero point two zero, cumulative zero point nine zero, tags seven zero to eight nine; fifty cards has probability zero point one zero, cumulative one point zero zero, tags nine zero to nine nine.
N038: Question two. Using the four random numbers on the board—eighteen, seventy-four, forty-two, and ninety-five—compute the average simulated daily demand over those four days.
(pause 20 seconds)
N039: Map each random number: eighteen gives twenty cards, seventy-four gives forty cards, forty-two gives thirty cards, and ninety-five gives fifty cards. On your basic calculator: twenty plus forty plus thirty plus fifty equals one hundred forty; divide by four equals thirty-five cards per day. Do not mix it up with twenty-seven point five—that happens if you cap demand at the stock of thirty before averaging, which gives average sales rather than average demand.
N040: Question three. Remember that Warangal stocks exactly thirty cards each morning, earns eighty rupees per card sold, and loses twenty rupees per unsold card. What is the branch's net profit across all four simulated days combined?
(pause 25 seconds)
N041: Go day by day. On day one only twenty are asked for: twenty sold, ten left over. On the other three days, demand reaches or passes thirty, so all thirty cards are sold each day — ninety cards in all. That makes one hundred ten cards sold and ten left. One hundred ten times eighty is eight thousand eight hundred. Ten times twenty is two hundred. The profit is eight thousand six hundred rupees. Whoever answers eight thousand eight hundred forgot the ten cards nobody bought.
N042: Question four. Suppose on day five, Padmaja tests a dynamic stocking rule: order whatever number of cards was demanded the previous day. Day four's demand was fifty cards, so she stocks fifty cards on day five, and day five's random number is twelve. What is day five's net profit?
(pause 20 seconds)
N043: Random number twelve sits in zero zero to two nine, so day five demand is twenty cards. Having stocked fifty cards, Padmaja sells twenty cards and is left with thirty unsold cards. On your basic calculator: twenty times eighty equals one thousand six hundred rupees; thirty times twenty equals six hundred rupees; one thousand six hundred minus six hundred equals one thousand rupees net profit. Watch out for one thousand six hundred rupees—that ignores the steep six hundred rupee loss from over-ordering based on yesterday's spike.
N044: Question five. Srinath looks at the four-day net profit of eight thousand six hundred rupees and asks Raghuram: does this run prove that stocking thirty cards is the mathematically best policy for Warangal? Give the two reasons why Raghuram should say no.
(pause 10 seconds)
N045: First, simulation is a what-if testing tool, not an optimisation tool—it only measures the policy you feed into it, so we have not even tested stocking thirty-five or forty cards. Second, four days is far too short a run; random luck makes small samples wander wildly, so Raghuram needs many more simulated days before recommending a permanent branch policy. Another common slip is blaming the random-number table itself, when the real flaw is treating a tiny what-if trial as an exact optimum.

**Closing Recall and Homework**
N046: Before we close Module A, pause and say four things from memory: the two-digit tag end rule, what a short run does, what simulation cannot guarantee, and the two ways a simulation clock can advance.
(pause 20 seconds)
N047: Here they are: for zero zero to nine nine tags, each row ends one below the cumulative percentage so zero zero to one nine holds twenty numbers; a short run wanders around the true expected value; simulation tests a policy rather than finding a guaranteed mathematical optimum; and a simulation clock advances either in fixed time ticks or by jumping from one event to the next.
[MIND MAP ON SCREEN: centre "Monte Carlo Simulation" · "Deterministic vs Stochastic: Linear programming is deterministic, optimises; Simulation is stochastic, tests what-if plans; Simulation never guarantees mathematical optimum (trap)" · "Monte Carlo Steps: List outcomes and past probabilities; Build cumulative probability column; Assign random-number tag intervals; Draw random numbers and simulate days" · "Random Number Tags: 00-99 table ends 1 below cumulative; 20% gets 00-19, not 00-20 (trap); Next row starts at prior cumulative" · "Run Length and Inputs: Short runs wander from expected value; Long runs settle near true mean; Controllable inputs = stock we decide; Uncontrollable inputs = random customer demand" · "Clock and Stopping: Fixed-time clock steps at equal gaps; Next-event clock jumps event to event; Stop by period, trials, or steady state"]
N048: Here is one quick homework problem for your Module A revision. In a zero zero to nine nine random-number table, if an event has a probability of zero point one five and the previous cumulative probability was zero point four zero, what exact two-digit random-number interval do you assign to this event?
N049: Back in Lucknow, Farooq closes his strongroom register, Dheeraj stacks his last set of sheets, and Alka switches off the desk lamp as Kalpana waves from the doorway—our Gomti Bank team has walked with us through every corner of quantitative banking, and we leave them ready for Monday morning. Take a quiet breath, be proud of finishing Module A, and I will meet you fresh when people management begins in Module B.
