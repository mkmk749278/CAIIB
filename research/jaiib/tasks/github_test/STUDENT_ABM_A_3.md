# STUDENT_ABM_A_3: the whole subject as a student · A04 to A04

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_3.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 3 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

## The classes

### Class A04: When Numbers Multiply or Flip: Geometric Mean, Harmonic Mean, and the Three-Mean Ladder

**Warm-up**
N001: Back at Gomti Bank's Lucknow branch, Regional Credit Head Kalpana drops a glossy mutual-fund brochure on Alka's desk and smiles: last week you gave me one clean average for loan amounts that add up, so now tell me what happens when branch numbers do not add up at all — when returns multiply year after year, or when unit prices flip every month.
N002: Before Alka opens the brochure, let us quickly check our practice sum from the last class: fifteen branch accounts had a wrong mean of twenty lakh because one forty-five lakh account was read as fifteen lakh. Subtract fifteen from three hundred, add forty-five to get three hundred thirty, and divide by fifteen — Farooq confirms the right mean is twenty-two lakh.
N003: Welcome back to the Lucknow desk — pull up a chair and keep your basic calculator within reach. Today you will learn the two averages that step in whenever the arithmetic mean misleads a banker — one for compounding growth, one for fixed-rupee investments and equal-distance trips — and how all three averages line up together.
[MIND MAP ON SCREEN: 4-branch lesson map — "GM & CAGR" · "12-Press Any Root" · "Harmonic Mean" · "AM ≥ GM ≥ HM & GM² = AM × HM"]

**Part 1: Why Arithmetic Mean Fails on Growth — Geometric Mean and CAGR**
N004: Alka opens Kalpana's brochure to page one. A wealth distributor is pitching a two-year equity scheme to Lucknow's priority clients. In year one, the fund jumped by plus twenty-five per cent. In year two, it fell by minus twenty per cent.
N005: The distributor added plus twenty-five and minus twenty, got plus five, divided by two, and printed an average annual return of plus two point five per cent right on the cover. Dheeraj frowns and tests that claim on a single one lakh rupee deposit.
N006: Start with one lakh rupees. After a twenty-five per cent jump in year one, the balance grows to one lakh twenty-five thousand. Now apply a twenty per cent drop to one lakh twenty-five thousand: twenty per cent of one lakh twenty-five thousand is twenty-five thousand, so the balance falls right back to one lakh rupees.
N007: The customer made zero profit over two years, yet the arithmetic mean promised plus two point five per cent every year. Why did the arithmetic mean lie? Because year two's drop acted on the swollen year-one balance, not on the original one lakh — growth rates multiply, they never add.
N008: That is the exact job of the geometric mean. Whenever quantities compound or multiply across periods — portfolio returns, deposit growth, population growth, or index ratios — the true average rate is the geometric mean, defined as the nth root of the product of all n positive observations.
N009: Watch how the geometric mean handles the distributor's brochure. First convert each percentage return into a growth factor by adding one. Plus twenty-five per cent becomes one point two five. Minus twenty per cent becomes zero point eight zero.
N010: Multiply the two growth factors: one point two five times zero point eight zero equals one point zero zero. Since there are two years, press the square-root key once: the square root of one is one. Subtract one to get back to a percentage rate, and you land on zero per cent — the exact truth the customer experienced.
N011: Notice a clean rule right away. For two observations, taking the square root once gives the geometric mean. For four observations, taking the square root twice — square root, then square root again — gives the fourth root directly on your basic eight-function calculator, with no fancy keys needed at all.
N012: Let us work a full four-year branch sum together. Kalpana hands Dheeraj the four-year annual deposit growth rates of Lucknow's NRI desk: plus twenty per cent in year one, minus ten per cent in year two, plus twenty-five per cent in year three, and plus twelve per cent in year four. Find the compound annual growth rate, or CAGR.
N013: Step one: turn every rate into a growth factor by adding one. Plus twenty per cent is one point two zero. Minus ten per cent is zero point nine zero. Plus twenty-five per cent is one point two five. Plus twelve per cent is one point one two.
N014: Step two: multiply all four growth factors straight across on your basic calculator. One point two zero times zero point nine zero gives one point zero eight. Times one point two five gives one point three five. Times one point one two gives one point five one two.
N015: Step three: there are four years, so press the square-root key twice. First square root of one point five one two displays one point two two nine six three four. Press square root a second time and the screen shows one point one zero eight eight eight nine.
N016: Step four: subtract one to peel off the base and multiply by one hundred for the percentage. One point one zero eight eight eight nine minus one is zero point one zero eight eight eight nine, which rounds cleanly to ten point eight nine per cent per year.
N017: Let us check that answer a second way, just as Dheeraj does before signing Kalpana's memo. Start with one lakh rupees. Multiply by one point five one two and you end at one lakh fifty-one thousand two hundred. Now multiply one lakh by one point one zero eight eight eight nine four times in a row — you land right back at one lakh fifty-one thousand two hundred.
N018: Look at what the arithmetic mean would have told Kalpana: twenty minus ten plus twenty-five plus twelve is forty-seven, divided by four is eleven point seven five per cent — nearly a full percentage point too high.
N019: Two traps here. First, never multiply the raw percentages directly — if you multiply twenty by negative ten, you get a negative product and a broken root. Second, after taking the root of the growth-factor product, always subtract one before turning the decimal into a per cent.
N020: Keep this first line in mind: growth multiplies — add one, multiply, take the root, then drop one.
N021: Your turn at the calculator. A corporate bond desk earned plus twenty-five per cent in year one and plus eighty per cent in year two. Find the compound annual growth rate for the two years.
(pause 15 seconds)
N022: Let us check your screen. Growth factors are one point two five and one point eight zero. Multiply them: one point two five times one point eight zero equals two point two five. Press square root once: the square root of two point two five is one point five zero. Drop one, and your CAGR is fifty per cent per year — well below the misleading arithmetic mean of fifty-two point five per cent.

**Part 2: Any Root on a Basic Calculator — The Twelve-Press Method**
N023: Farooq leans over Dheeraj's desk and asks: square root once handles two years, and square root twice handles four years — what if the question gives three years, five years, or six years, and all we have is a basic eight-function calculator with no power key and no logarithm button?
N024: There is a standard basic-calculator approximation that finds any nth root using only the square-root key, minus, divide, plus, and multiply-equals. Let us learn it slowly, key by key, and test it on a number whose answer we already know by heart.
N025: Why does it work? Pressing square root twelve times shrinks any number right down near one, where dividing the tiny extra bit by n safely splits the power; pressing multiply-equals twelve times then builds the answer right back up.
N026: Let us warm up on the cube root of twenty-seven, where we already know the exact answer is three. Pick up your basic calculator and press every key with me.
N027: Type twenty-seven. Now press the square-root key twelve times, counting steadily from one up to twelve as shown on the card. Your screen shows roughly one point zero zero zero eight zero five.
N028: Now subtract one and press equals: you see zero point zero zero zero eight zero five. Since we want the cube root, n is three, so press divide by three equals: you see zero point zero zero zero two six eight. Now press plus one equals: back to one point zero zero zero two six eight.
N029: Final step: square it twelve times by pressing multiply, equals — that counts as one — multiply, equals — two — keep going cleanly to twelve. On the twelfth equals, your screen reads three point zero zero zero nine, which rounds to three point zero zero. Check it the other way: three times three times three equals twenty-seven.
N030: One tiny calculator habit to check before exam day: on most Indian basic calculators, pressing multiply followed by equals squares the number on screen. Test that once right now with three, multiply, equals — if you see nine, your calculator uses multiply-equals to square.
N031: Now let us use the twelve-press method on a real three-year CAGR from Lucknow's housing-loan book. Annual disbursements grew by plus ten per cent in year one, plus twenty per cent in year two, and plus fifteen per cent in year three. Find the three-year CAGR.
N032: First build the product of growth factors: one point one zero times one point two zero times one point one five equals one point five one eight. Now run the five calculator steps for n equals three: twelve square roots, minus one, divide by three, plus one, and twelve multiply-equals presses. Your screen lands on one point one four nine two eight. Drop one and multiply by one hundred to get fourteen point nine three per cent, which matches the true cube root to two decimal places.
N033: Keep this second memory line in rhythm: twelve roots, minus one, divide by n, add one, twelve squares.
N034: Your turn to run the twelve-press method by hand. Find the geometric mean of three numbers: three, nine, and twenty-seven. Multiply them first, run the twelve-press cube root, and check your answer by cubing it back. Stop the video here, and give yourself a full minute.
(pause 15 seconds)
N035: Let us check. Three times nine times twenty-seven equals seven hundred twenty-nine. Run the twelve-press steps on seven hundred twenty-nine for n equals three. Your screen lands at nine point zero one, pointing straight to nine. Check it the other way: nine times nine is eighty-one, and eighty-one times nine is seven hundred twenty-nine.

**Part 3: Geometric Mean with Frequencies and When GM Cannot Be Used**
N036: Now suppose the exam does not hand you a flat list of three numbers, but a small frequency table — grouped geometric mean has come up in a past exam. How do frequencies enter the geometric mean?
N037: Think back to what a frequency means: it simply tells you how many times that value appears in the dataset. So if a value x appears f times, it multiplies into the product f times — meaning you raise each x to the power of its frequency f, multiply those powers together, and take the Nth root, where N is the sum of all frequencies.
N038: In textbooks with large numbers, you take logarithms, sum f times log x, divide by N, and take the antilog. Inside a CAIIB exam hall without log tables, small-frequency tables solve cleanly by multiplying out the powers directly and using either repeated square roots or the twelve-press method.
N039: Let us work a grouped geometric mean together. Take a small three-row table: value two appears twice, value four appears three times, and value eight appears once. Find the geometric mean.
N040: Step one: find total frequency N by adding the frequencies: two plus three plus one equals six. Step two: multiply out each value repeated by its frequency. Two appears twice: two times two is four. Four appears three times: four times four times four is sixty-four. Eight appears once: eight.
N041: Step three: multiply those pieces together: four times sixty-four is two hundred fifty-six, times eight is two thousand forty-eight. Now take the sixth root of two thousand forty-eight using the twelve-press method with n equals six: type two thousand forty-eight, twelve square roots, minus one, divide by six, plus one, twelve multiply-equals presses.
N042: Your calculator shows three point five seven, while the exact sixth root is three point five six — a tiny rounding gap of less than half a per cent, well inside exam option spacing. Check that it makes sense: three point five six sits right between two and eight, pulled slightly below the arithmetic mean of four because the geometric mean gives less pull to large numbers.
N042a: And if the table has classes, ten to twenty and so on? Then the midpoint takes the place of the value, exactly as in the last class. Everything else stays.
N042b: And if a question prints logarithm values for you, use the log method we noted earlier. Multiply every log by its frequency, add them up, divide by the total frequency, and take the antilog.
N043: Before you try one yourself, note the one absolute wall where geometric mean stops working — another concept tested in a past exam. If even a single observation in the dataset is zero, the entire product collapses to zero and the geometric mean drops to zero, losing all information about the other values. And if any observation is negative, an even root does not exist in real numbers — so geometric mean cannot be computed when data contain zero or negative values.
N044: Note the subtle difference between raw numbers and percentage returns: a negative percentage return like minus ten per cent is fine for CAGR only because we add one first, turning minus ten per cent into a positive growth factor of zero point nine zero. Only a loss of minus one hundred per cent or worse makes the growth factor zero or negative.
N045: Your turn on a grouped frequency table on the board. Value one has frequency one, value four has frequency two, and value sixteen has frequency one. Find the geometric mean — watch total frequency N, because this one does not even need the twelve-press trick.
(pause 15 seconds)
N046: Let us check. Total frequency N is one plus two plus one equals four. Multiply the powers: one to the power one is one; four squared is sixteen; sixteen to the power one is sixteen. One times sixteen times sixteen equals two hundred fifty-six. Since N is four, press square root twice: square root of two hundred fifty-six is sixteen, and square root of sixteen is four. Clean, exact four.

**Part 4: Harmonic Mean — Equal Rupees, Equal Distance, and Grouped HM**
N047: Now Kalpana flips to her second Lucknow sheet and hands it to Farooq. A branch customer runs a systematic investment plan — an SIP — investing a fixed ten thousand rupees every month for four months into a mutual fund whose net asset value, or NAV, moves through twenty-five, forty, fifty, and one hundred rupees.
N048: Farooq's junior officer added twenty-five, forty, fifty, and one hundred, got two hundred fifteen, divided by four, and told the customer his average purchase cost per unit was fifty-three rupees seventy-five paise. Alka shakes her head: check the actual units bought.
N049: When the NAV was twenty-five, ten thousand rupees bought four hundred units. At forty, it bought two hundred fifty units. At fifty, two hundred units. At one hundred, only one hundred units. Add the units: four hundred plus two hundred fifty plus two hundred plus one hundred equals nine hundred fifty units total.
N050: The customer spent forty thousand rupees in total across four months and owns nine hundred fifty units. Divide forty thousand by nine hundred fifty on your calculator. The true average cost per unit is forty-two rupees eleven paise, which is more than eleven rupees lower than the arithmetic mean.
N051: Why was the true cost so much lower? Because when you spend a fixed rupee amount each month, you automatically buy far more units when the price is low and far fewer units when the price is high. That exact mechanism — rupee-cost averaging — is measured by the harmonic mean.
N052: To compute the harmonic mean, flip each number into one over x, add those reciprocals up, and divide the count n by that total — in formal books, that is called the reciprocal of the arithmetic mean of the reciprocals. Let us verify it on the four NAVs right now without even knowing the monthly rupee amount.
N053: Find each reciprocal on your basic calculator. One divided by twenty-five is zero point zero four. One divided by forty is zero point zero two five. One divided by fifty is zero point zero two. One divided by one hundred is zero point zero one.
N054: Add the four reciprocals: zero point zero four plus zero point zero two five plus zero point zero two plus zero point zero one equals zero point zero nine five. Now divide count four by zero point zero nine five: four divided by zero point zero nine five equals forty-two point one zero five, which rounds to forty-two rupees eleven paise — identical to dividing forty thousand by nine hundred fifty.
N055: Now look at the mirror image, because many students trip here. What if the customer did not invest a fixed ten thousand rupees each month, and instead bought a fixed two hundred units every month at those same NAVs? Then every NAV carries an equal weight of two hundred units, so the average cost per unit goes right back to the arithmetic mean of fifty-three rupees seventy-five paise.
N056: This same split applies to speed, distance, and time. Suppose Gomti Bank's cash van drives from Lucknow to Barabanki and returns along the same road, covering an equal distance each way, going out at one speed and coming back at another. Because the van spends more hours at the slower speed, the true average speed is the harmonic mean.
N057: For just two positive values a and b — like an outward speed and a return speed — the harmonic mean simplifies to one quick shortcut: two times a times b, divided by a plus b.
N058: And if instead the cash van drove for equal time — say two hours at the first speed and two hours at the second speed — then time is fixed, not distance, so the average speed flips back to the simple arithmetic mean.
N059: Your turn at the desk. Gomti Bank's cash van travels from Lucknow to Barabanki at forty kilometres per hour and returns the same distance at sixty kilometres per hour. Find the average speed for the round trip, and check it using both the reciprocal formula and the two-value shortcut.
(pause 22 seconds)
N060: Match your screen with mine. Two times forty times sixty is four thousand eight hundred; divide by forty plus sixty, which is one hundred, giving forty-eight kilometres per hour. Check with reciprocals: one over forty is zero point zero two five, one over sixty is zero point zero one six six seven; sum is zero point zero four one six seven; two divided by that sum is forty-eight kilometres per hour — always below the arithmetic mean of fifty.
N060a: Be careful here. That shortcut works only when both distances are equal. Suppose instead the van drives one hundred twenty kilometres at forty kilometres per hour, and then one hundred eighty kilometres at sixty.
N060b: Go back to what average speed really is: total distance divided by total time. The first leg takes three hours, the second leg takes three hours, and the total distance is three hundred kilometres. So divide three hundred by six.
N060c: That gives fifty kilometres per hour, whereas the shortcut would have given forty-eight. Books call this the weighted harmonic mean, though it is simply total distance divided by total time.
N061: Now let us add frequencies to the harmonic mean, because grouped harmonic mean has also turned up in a past exam. When each value x occurs f times, instead of adding one over x, you add frequency divided by x for every row, and divide total frequency N by that sum.
N062: Let us solve one together on the board. Value ten appears twice, value twenty appears four times, and value forty appears four times. Find the grouped harmonic mean.
N063: Step one: total frequency N is two plus four plus four equals ten. Step two: compute frequency divided by x for each row. Two divided by ten is zero point two zero. Four divided by twenty is zero point two zero. Four divided by forty is zero point one zero.
N064: Step three: add the f-over-x column: zero point two zero plus zero point two zero plus zero point one zero equals zero point five zero. Step four: divide N by that sum: ten divided by zero point five zero equals twenty.
N065: Just like the geometric mean, harmonic mean hits a hard wall if any value is zero: one divided by zero is undefined, so harmonic mean cannot be computed when any observation is zero, nor when a series mixes positive and negative values. And notice its bias: taking reciprocals gives the heaviest weight to the smallest values, pulling harmonic mean below both geometric and arithmetic mean.
N066: Hold onto this third memory line: fixed rupees or fixed distance means harmonic; fixed units or fixed time means arithmetic.
N067: Your turn on a grouped harmonic mean table on the board. Value two has frequency two, value four has frequency four, and value eight has frequency four. Compute the grouped harmonic mean.
(pause 20 seconds)
N068: Let us check row by row. Total frequency N is two plus four plus four equals ten. Now compute f divided by x: two divided by two is one point zero; four divided by four is one point zero; four divided by eight is zero point five. Add them: one plus one plus zero point five equals two point five. Divide ten by two point five, and you get an exact harmonic mean of four.
N068a: Before we leave the harmonic mean, one more exam question: what if one of the numbers was copied wrongly, and you find out later? The harmonic mean of four numbers was given as twenty, but somebody wrote forty where it should be ten.
N068b: Go back one step to the sum of the reciprocals. Four divided by twenty is zero point two. Subtract the wrong reciprocal: one by forty is zero point zero two five. Add the right one: one by ten is zero point one. You get zero point two seven five.
N068c: Now divide four by zero point two seven five, which gives about fourteen point five five. The idea is the same as with the ordinary mean: repair the sum first, then divide again.
N068d: One last quick rule before we put all three averages side by side: under a change of scale, if every number doubles, the geometric mean and harmonic mean double too. But under a change of origin, if you add ten to every number, they do not simply rise by ten — that shift works only for the arithmetic mean.

**Part 5: The Three-Mean Ladder — AM ≥ GM ≥ HM and GM² = AM × HM**
N069: Alka puts all three averages from Lucknow's sheets side by side on the whiteboard and draws a vertical three-step ladder. For any set of positive numbers, arithmetic mean sits at the top, geometric mean sits in the middle, and harmonic mean sits at the base.
N070: Look back at the numbers we just worked out and see the ladder hold every time. On the four-year NRI growth factors, the arithmetic mean sat above the geometric mean. On the four SIP NAVs shown on the card, the arithmetic mean was fifty-three point seven five, the geometric mean is forty-seven point two nine, and the harmonic mean was forty-two point one one.
N071: Notice the greater-than-or-equal-to sign on the ladder. When do all three rungs collapse into one single point so that arithmetic mean equals geometric mean equals harmonic mean?
(pause 5 seconds)
N072: Only when every observation in the dataset is identical. If all four months share the same NAV of fifty, then the arithmetic mean is fifty, the geometric mean is fifty, and the harmonic mean is fifty. The moment even two values differ, the strict order takes over: arithmetic mean is strictly greater than geometric mean, which is strictly greater than harmonic mean.
N073: Now one identity that has come up in past exams again and again. When you have exactly two positive numbers a and b, multiplying their arithmetic mean by their harmonic mean gives the exact square of their geometric mean.
N074: Watch how cleanly that algebra works in one breath. Arithmetic mean is a plus b over two. Harmonic mean is two times a times b over a plus b. Multiply them: the two cancels the two, the a plus b cancels the a plus b, and all that remains is a times b — which is geometric mean squared.
N075: That one equation answers three kinds of question. Given arithmetic mean and harmonic mean, multiply them and press square root to find geometric mean. Given arithmetic mean and geometric mean, square geometric mean and divide by arithmetic mean to find harmonic mean. Given geometric mean and harmonic mean, square geometric mean and divide by harmonic mean to find arithmetic mean.
N076: Let us work a teacher sum together. For two positive numbers, the arithmetic mean is thirty-two and the harmonic mean is eighteen. Find the geometric mean.
N077: Multiply thirty-two by eighteen on your basic calculator: you get five hundred seventy-six. Press the square-root key once: the square root of five hundred seventy-six is twenty-four. Quick ladder check: thirty-two is greater than twenty-four, which is greater than eighteen — arithmetic mean, geometric mean, harmonic mean sit in exact order.
N078: And just to see the real numbers sitting behind that clean identity, the two positive numbers whose arithmetic mean is thirty-two and harmonic mean is eighteen are ten point eight three and fifty-three point one seven. Check them: add ten point eight three and fifty-three point one seven to get sixty-four, divide by two for thirty-two; multiply them for five hundred seventy-six, square root for twenty-four.
N079: One caution before your practice sum: the exact identity geometric mean squared equals arithmetic mean times harmonic mean holds strictly for two positive numbers. For three or more numbers, the ladder arithmetic mean greater than or equal to geometric mean greater than or equal to harmonic mean still holds always, but geometric mean squared is no longer guaranteed to equal arithmetic mean times harmonic mean.
N080: Your turn on the reverse direction. For two positive numbers, the arithmetic mean is thirty and the geometric mean is twenty-four. Find the harmonic mean on your basic calculator — remember, no x-squared key needed, just multiply twenty-four by twenty-four.
(pause 10 seconds)
N081: Let us check. Twenty-four times twenty-four equals five hundred seventy-six. Divide five hundred seventy-six by thirty: you get nineteen point two zero. Ladder check: thirty is greater than twenty-four, which is greater than nineteen point two zero — and the two underlying numbers happen to be exact whole numbers, twelve and forty-eight.
N082: Carry this fourth memory line with you: arithmetic mean at the top, geometric mean in the middle, harmonic mean at the base — and for two positive numbers, geometric mean squared equals arithmetic mean times harmonic mean.

**Case Study: Yamuna Grameen Bank, Dehradun**
N083: Let us step away from Lucknow and test every tool in a fresh branch setting. At Yamuna Grameen Bank's Dehradun branch, Branch Manager Naveen sits down with Treasury Officer Shilpa, Wealth Officer Jitendra, and Credit Officer Rekha for a five-question quarterly numbers audit.
N084: Question one comes from Shilpa's bond desk. The geometric mean of two positive yield-spread figures is twelve, and one of the two figures is thirty-six. Find the missing second figure.
(pause 10 seconds)
N085: Since the geometric mean of two numbers is the square root of their product, square the geometric mean first: twelve times twelve equals one hundred forty-four. Divide one hundred forty-four by thirty-six, and the missing second figure is four. Check: square root of thirty-six times four is square root of one hundred forty-four, which is twelve.
N086: Question two moves to Jitendra's wealth desk. A Dehradun depositor invests a fixed twelve thousand rupees every month for three months into a balanced fund at NAVs of thirty rupees, forty rupees, and one hundred twenty rupees. Find the depositor's true average purchase cost per unit.
(pause 25 seconds)
N087: Equal rupees each month means harmonic mean. Compute the three reciprocals and keep five decimal places so rounding does not drift: one over thirty is zero point zero three three three three, one over forty is zero point zero two five, and one over one hundred twenty is zero point zero zero eight three three. Add them to get zero point zero six six six seven, divide three by zero point zero six six six seven, and you get forty-five rupees per unit. Check by units: four hundred plus three hundred plus one hundred equals eight hundred units for thirty-six thousand rupees — thirty-six thousand divided by eight hundred is forty-five rupees.
N088: Question three is Jitendra's twist on those same three NAVs: thirty, forty, and one hundred twenty rupees. Suppose a second Dehradun client instead buys a fixed two hundred units every month regardless of price. What is this second client's average cost per unit?
(pause 10 seconds)
N089: Fixed units each month flips you straight to the arithmetic mean. Add thirty plus forty plus one hundred twenty to get one hundred ninety, divide by three, and the average cost is sixty-three rupees thirty-three paise per unit. The near miss is reaching for forty-five rupees again out of habit — always check whether the customer fixed the rupees or fixed the units.
N090: Question four comes from Rekha's credit portfolio. A borrower's business revenue grew by plus ten per cent in year one, plus ten per cent in year two, and fell by minus ten per cent in year three. Starting from one lakh rupees, what is the revenue at the end of year three — and why is it not one lakh ten thousand?
(pause 15 seconds)
N091: Multiply the growth factors: one point one zero times one point one zero times zero point nine zero equals one point zero eight nine. Multiply by one lakh rupees, and the business ends at one lakh eight thousand nine hundred rupees — not one lakh ten thousand, because the ten per cent drop in year three hit the larger one lakh twenty-one thousand balance. That is a true CAGR of two point eight eight per cent, not the arithmetic mean of three point three three per cent.
N092: Question five closes Naveen's audit. For two positive branch efficiency ratios, the geometric mean is eighteen and the harmonic mean is twelve. Find the arithmetic mean.
(pause 10 seconds)
N093: Use geometric mean squared equals arithmetic mean times harmonic mean. Square eighteen: eighteen times eighteen equals three hundred twenty-four. Divide three hundred twenty-four by twelve, and you land on an exact arithmetic mean of twenty-seven. Ladder check: twenty-seven is greater than eighteen, which is greater than twelve.

**Exam Round**
N094: Five quick questions to finish, in the style of past papers.
N095: Question one: a colleague claims that for three positive numbers, geometric mean squared is still guaranteed to equal arithmetic mean times harmonic mean — is that true or false, and which ladder rule still holds?
(pause 7 seconds)
N096: False. That equation belongs to two numbers only. For three or more, only the ladder is sure: arithmetic mean at the top, geometric in the middle, harmonic at the base.
N097: Question two: a branch data sheet lists four figures — ten, zero, twenty-five, and forty. Can you compute the geometric mean and the harmonic mean of this series? Explain why or why not in one line each.
(pause 10 seconds)
N098: Neither works meaningfully. Geometric mean collapses to zero because multiplying by zero wipes out the product, and harmonic mean is undefined because one divided by zero cannot be computed.
N099: Question three: find the geometric mean of four numbers — two, four, eight, and sixteen — using only the square-root key on your basic calculator.
(pause 15 seconds)
N100: Multiply all four: two times four is eight, times eight is sixty-four, times sixteen is one thousand twenty-four. Since there are four numbers, press square root twice: square root of one thousand twenty-four is thirty-two, and square root of thirty-two is five point six six.
N101: Question four: for two positive numbers, the arithmetic mean is fifty and the harmonic mean is eighteen. Find their geometric mean.
(pause 10 seconds)
N102: Multiply fifty by eighteen to get nine hundred. Press square root once: the square root of nine hundred is exactly thirty. Ladder check: fifty is greater than thirty, which is greater than eighteen.
N103: Question five — a quick sanity check that saves marks in multiple-choice questions. A student claims that the harmonic mean of twelve, sixteen, twenty, and twenty-four is twenty-five. Without touching your calculator, spot why twenty-five is impossible.
(pause 5 seconds)
N104: Two reasons. First, every average must lie inside the data range, and twenty-five sits above the highest value of twenty-four. Second, the arithmetic mean of those four numbers is eighteen, and the harmonic mean can never exceed the arithmetic mean. The true harmonic mean is sixteen point eight four.

**Close**
N105: Before we close today's desk, four big tools carried this whole class. Pull all four names back from memory first.
(pause 12 seconds)
N106: All four tools from today sit together on the card. You now have the geometric mean with CAGR and the twelve-press root method for compounding growth. You also have the harmonic mean for fixed-rupee purchases and equal-distance speeds, plus the three-mean ladder and its two-number square identity.
[MIND MAP ON SCREEN: reveal 4 nodes "GM & CAGR" · "12-Press Any Root" · "Harmonic Mean" · "AM ≥ GM ≥ HM & GM² = AM × HM"]
[MIND MAP ON SCREEN: centre "Geometric and Harmonic Mean" · "Geometric Mean: nth root of product, best for compounding; Add 1, multiply, root, drop 1 (trap); Root once for 2, twice for 4; Fails on zero or negative raw values" · "Calculator Any-Root: Press square root 12 times, subtract 1; Divide by n, add 1, multiply-equals 12; Grouped GM uses antilog of sum f*logx/N" · "Harmonic Mean: HM = n / sum of reciprocals; Two equal distances: 2ab/(a+b); Weighted HM = total distance/total time; Fails on zero, scales, ignores origin shift" · "AM vs HM Choice: Fixed rupees or distance uses HM (trap); Fixed units or time uses Arithmetic Mean; Grouped HM = N / sum(f/x); Repair wrong entry using reciprocals first" · "Three-Mean Ladder: AM >= GM >= HM always holds; All three equal only if values identical; GM² = AM*HM for two positive numbers"]
N107: Keep those four one-liners handy in your margin notes whenever you practice sums.
N108: One quick desk sum before we meet again: Gomti Bank's cash van drives an equal distance out at thirty kilometres per hour and back at sixty kilometres per hour. Work out the round-trip average speed on your basic calculator.
N109: Kalpana folds her brochure and nods. Then she asks one more thing: what if a single ultra-wealthy depositor walks into the branch and drags the arithmetic mean sky-high, and what you really want is the middle customer in the queue or the most common deposit slab at the counter?
N110: Keep that grow-with-geometric, fixed-rupee-with-harmonic habit at your desk, and I will see you at Lucknow next time for the middle customer and the busiest counter.
