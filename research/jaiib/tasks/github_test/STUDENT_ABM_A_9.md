# STUDENT_ABM_A_9: the whole subject as a student · A12 to A12

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_9.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 9 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A12: Reading the Bell: The Normal Curve and the Z Table

**Warm-up**
N001: Welcome back to Gomti Bank's Lucknow branch — before we start today's topic, Dheeraj closes last class's Poisson homework: with a variance of sixteen, the mean is also sixteen because mean equals variance, and the standard deviation is the square root of sixteen, which is four.
N002: Just as he slides that register aside, a fresh message from Regional Credit Head Kalpana lands on Branch Manager Alka's desk.
N003: Kalpana writes that personal loans across the region take eighteen days on average to clear, with a standard deviation of four days, following a smooth normal curve.
N004: She wants two numbers from Alka before the afternoon review: what share of files pass the bank's twenty-four-day promise, and which day marks the slowest five per cent of loans?
N005: Glad to have you alongside us in Lucknow for this class — settle in with a quiet desk and a simple calculator, and let us trace how a single bell-shaped curve answers both of Kalpana's questions.
N006: By the end of this class, you will be able to turn any normal figure into a z-score, read upper tails, lower tails, and middle slices from a centre-based table without slipping on subtraction, and work backwards from a percentage to an exact branch cut-off.
[MIND MAP ON SCREEN: Lesson compass — "Bell & Bands · Z-Score · Tails & Slices · Reverse Cut-Off"]

**The Bell Curve and Its Three Bands**
N007: Farooq pulls out last quarter's dispatch register and notices something right away: most personal loans cluster near eighteen days, fewer finish in twelve or twenty-four days, and almost none take under six or over thirty days.
N008: When a measured quantity like loan processing time bunches around its average and tapers off smoothly and evenly on both sides, it forms the normal distribution — a smooth, symmetric, bell-shaped continuous curve.
N009: This has come up in past exams as a straight recognition question: the normal curve is bell-shaped, and because turnaround time can take fractional days like eighteen point four days, it is a continuous probability distribution, never a discrete one.
N010: Picture the peak right in the middle: because both halves are mirror images, the mean, the median, and the mode all sit at that one centre point of eighteen days.
N011: The total area under the entire bell curve equals one — or one hundred per cent — split into zero point five zero on the left of the mean and zero point five zero on the right.
N012: Both tails stretch out on either side getting closer and closer to the bottom line without ever touching it, and two numbers alone fix the entire curve: the mean, written with the Greek letter mu, which sets the centre, and the standard deviation, written with sigma, which sets the width.
N013: Before opening any table, Dheeraj tells Alka there is a quick mental ruler built right into every normal bell, known as the empirical rule, built around one, two, and three steps of standard deviation from the centre.
N014: Take one standard deviation on each side of the mean: for Lucknow, eighteen minus four is fourteen days, and eighteen plus four is twenty-two days.
N015: Inside that plus-or-minus one standard deviation band sit sixty-eight point two six per cent of all observations — roughly sixty-eight per cent.
N016: Now step out two standard deviations on each side: two times four is eight, so eighteen minus eight is ten days, and eighteen plus eight is twenty-six days.
N017: Inside plus-or-minus two standard deviations sit ninety-five point four four per cent of all files — roughly ninety-five per cent, and on exam day often rounded to ninety-five point five per cent.
N018: Step out three standard deviations on each side: three times four is twelve, so eighteen minus twelve is six days, and eighteen plus twelve is thirty days, holding ninety-nine point seven three per cent — almost every file the branch touches.
N019: Right here is a subtle number that catches many officers off guard: plus-or-minus two standard deviations holds ninety-five point four four per cent, not ninety-five point zero zero per cent.
N020: If a question asks for the exact middle ninety-five per cent, you step out one point nine six standard deviations on each side — not two — and for an exact ninety-nine per cent, you step out two point five eight standard deviations.
N020a: And for the exact middle ninety per cent, you step out one point six four five standard deviations on each side. Keep all three exact pairs together: ninety per cent uses one point six four five, ninety-five per cent uses one point nine six, and ninety-nine per cent uses two point five eight.
N021: Now let us find that middle ninety-five per cent band on Lucknow's desk. Press one point nine six times four to get seven point eight four; then eighteen minus seven point eight four is ten point one six days, and eighteen plus seven point eight four is twenty-five point eight four days. Remember the three bands — sixty-eight, ninety-five, and ninety-nine point seven — and use one point nine six for an exact ninety-five.
N022: Your turn for a quick check on the bands: suppose a branch's account-opening time follows a normal curve with a mean of twenty minutes and a standard deviation of three minutes. Between which two minute marks do ninety-five point four four per cent of accounts fall?
(pause 10 seconds)
N023: Ninety-five point four four per cent is the plus-or-minus two standard deviation band: two times three is six, so twenty minus six is fourteen minutes, and twenty plus six is twenty-six minutes.
N024: Notice why a branch manager cares: Alka now knows at a glance that nearly all regular files clear between six and thirty days, so any file sitting past thirty days is a genuine red flag, not normal daily noise.

**The Z-Score: Putting Every Bell on One Ruler**
N025: Now Alka points back to Kalpana's twenty-four-day promise: twenty-four is not one, two, or three whole steps of four days above eighteen — it lands halfway between one and two steps.
N026: Because every bank metric has its own unit — days, rupees, or marks — we cannot print a separate table for every branch. Instead, we convert any raw value x into a universal ruler called the z-score, also called the standard normal variate.
N027: A z-score simply counts how many standard deviations a value sits above or below the mean, turning any bell into the standard normal curve with mean zero and standard deviation one.
N028: The formula is two short operations: take your raw value x, subtract the mean mu, and divide that gap by the standard deviation sigma.
N029: Let us press the keys on a basic exam calculator for Alka's twenty-four-day promise, where x is twenty-four, the mean is eighteen, and the standard deviation is four.
N030: Press twenty-four, minus, eighteen, equals — the screen shows six. Now press divide, four, equals — the screen shows one point five.
N031: That equals key after the subtraction is a good habit. On a phone or scientific calculator, typing it in one line makes eighteen divided by four run first and spoil the answer, so always finish the top line, hit equals, and then divide.
N032: What if Farooq picks up a speedy file that cleared in twelve days? Press twelve, minus, eighteen, equals — you get minus six. Press divide, four, equals — you get minus one point five.
N033: Do not flinch at that minus sign: minus z means left of average, never below zero chance. A z of minus one point five simply says twelve days sits one and a half standard deviations faster than the eighteen-day average.
N034: Your turn with the calculator: suppose a slow file at the same Lucknow desk — mean eighteen days, standard deviation four days — takes twenty-eight days to clear. What is its z-score?
(pause 10 seconds)
N035: Press twenty-eight minus eighteen equals ten, then divide by four equals two point five. That file sits two and a half standard deviations slower than the branch average.
N036: For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.

**Reading Tails from a Centre-to-Z Table**
N037: With z equals one point five in hand for the twenty-four-day promise, Dheeraj opens the standard normal table. In Indian banking exams, you do not carry a full book of tables — the question itself prints the exact table value you need.
N038: Almost every exam table in this paper gives the area from the centre, z equals zero, up to your positive z value. I will read out each exact table value you need for Lucknow's work today, just as the exam prints it.
N039: Read the row for z equals one point five zero: the table gives zero point four three three two.
N039a: One caution about the table itself. Some papers print another kind, which starts from the far left. How do you know which one you have? Look at the row for z equals zero. If it says zero, the table starts from the centre, like ours. If it says zero point five, it starts from the far left.
N039b: In that second table, one point five zero shows zero point nine three three two. It has already added the left half. So for the upper tail, take it from one, not from half. We stay with our own table, the one from the centre.
N040: Now pause before pressing a single key on our centre-to-z table. This is the commonest slip in the whole lesson, and past papers test it again and again.
N041: Many officers see zero point four three three two next to one point five zero and write down forty-three point three two per cent as the share of loans breaching twenty-four days. That answer is wrong.
N042: Always draw a rough bell curve before any subtraction. Mark eighteen in the middle as z equals zero, and mark twenty-four to the right as z equals plus one point five.
N043: The table value zero point four three three two is the middle slice sitting between eighteen days and twenty-four days. Kalpana did not ask for files between eighteen and twenty-four days — she asked for files passing twenty-four days, which is the tiny upper tail to the right of twenty-four.
N044: Because the entire right half of the bell from the centre onward equals zero point five zero zero zero, the upper tail is what remains after you take away that centre slice.
N045: Press zero point five, minus, zero point four three three two, equals — the screen shows zero point zero six six eight.
N046: Multiply by one hundred to read it as a percentage: six point six eight per cent of personal loans pass the twenty-four-day promise. Out of one thousand files in a quarter, press one thousand times zero point zero six six eight equals sixty-six point eight — about sixty-seven files breach the promise.
N047: Let us double-check that another way: the full cumulative area to the left of z equals one point five is the left half zero point five zero zero zero plus the centre slice zero point four three three two, which is zero point nine three three two; subtracting from one gives one minus zero point nine three three two equals zero point zero six six eight — the same answer.
N048: Now Farooq asks about the lower tail: what share of Lucknow loans finish faster than twelve days, where we found z equals minus one point five?
N049: Because the normal bell is a perfect mirror image, the slice from the centre down to minus one point five has the same area as the slice from the centre up to plus one point five: zero point four three three two.
N050: And because the entire left half equals zero point five zero zero zero, the lower tail below twelve days is again zero point five minus zero point four three three two, which equals zero point zero six six eight — six point six eight per cent.
N051: Notice again: a negative z-score never gives a negative probability. You look up the positive magnitude in the table, sketch the left half, and subtract from zero point five zero zero zero.
N052: Your turn to solve a lower-tail sum on your calculator: at the same Lucknow desk, where mean is eighteen days and standard deviation is four days, what share of files clear in fewer than thirteen days? The question gives you the centre-to-z table value for one point two five as zero point three nine four four.
(pause 15 seconds)
N053: First find z: press thirteen minus eighteen equals minus five, divide by four equals minus one point two five. Sketch the left tail below minus one point two five: press zero point five minus zero point three nine four four equals zero point one zero five six, or ten point five six per cent of files.
N054: That tells Farooq roughly one in ten borrowers gets a super-fast sanction in under thirteen days — useful proof when a borrower asks how quick a clean digital file can move.

**Between Two Values: Add Across Zero, Subtract on One Side**
N055: Next, Alka asks Dheeraj a practical staffing question: what share of loans finish between fourteen days and twenty-four days?
N056: First turn both ends into z-scores. For fourteen days, press fourteen minus eighteen equals minus four, divide by four equals minus one point zero zero; the table gives zero point three four one three.
N057: For twenty-four days, we already know z equals plus one point five zero, and the table gives zero point four three three two.
N058: Sketch the bell: fourteen sits to the left of the eighteen-day mean, and twenty-four sits to the right. Because the two values straddle the centre on opposite sides of zero, you simply add their two centre slices together.
N059: Press zero point three four one three, plus, zero point four three three two, equals zero point seven seven four five — seventy-seven point four five per cent of all loans land in that ten-day window.
N060: Now watch what happens when both values sit on the same side of the mean. Alka asks for the share of loans landing in the watch-list zone between twenty days and twenty-four days — both above eighteen.
N061: For twenty days, press twenty minus eighteen equals two, divide by four equals plus zero point five zero; the table gives zero point one nine one five. For twenty-four days, z is plus one point five zero with area zero point four three three two.
N062: Sketch the bell: the slice from eighteen to twenty-four holds zero point four three three two, and the slice from eighteen to twenty sits inside it holding zero point one nine one five. To leave only the strip between twenty and twenty-four, subtract the smaller area from the larger area.
N063: Press zero point four three three two, minus, zero point one nine one five, equals zero point two four one seven — twenty-four point one seven per cent of files sit in that four-day watch-list strip.
N064: Quick second check by adding the left half zero point five zero zero zero to each slice: zero point nine three three two minus zero point six nine one five still gives zero point two four one seven.
N065: Hold all four area recipes in one line: sketch the bell first — half minus centre for a tail, add across zero, subtract on one side.
N066: Your turn for a full two-end sum. This takes more than three calculator presses, so feel free to pause the video if you want an extra moment. At the Lucknow desk — mean eighteen days, standard deviation four days — what share of loans finish between thirteen days and twenty-two days? The table gives zero point three nine four four for one point two five, and zero point three four one three for one point zero zero.
(pause 15 seconds)
N067: First, for thirteen days: thirteen minus eighteen equals minus five, divide by four equals minus one point two five, giving area zero point three nine four four. Second, for twenty-two days: twenty-two minus eighteen equals four, divide by four equals plus one point zero zero, giving area zero point three four one three.
N068: Because thirteen is below eighteen and twenty-two is above eighteen, they sit on opposite sides of the mean — so add them: press zero point three nine four four plus zero point three four one three equals zero point seven three five seven, or seventy-three point five seven per cent of files.
N069: That tells Alka nearly three out of every four loans clear cleanly inside the thirteen-to-twenty-two-day band, which helps her plan weekly sanction-letter dispatches.

**Working Backwards: From a Percentage to a Cut-Off**
N070: Now only Kalpana's second question remains: which exact day-mark separates the slowest five per cent of personal loans from the rest?
N071: Notice the direction has flipped: earlier we knew the day and hunted for a percentage; now we know the percentage — five per cent in the upper tail — and we need the day cut-off x.
N072: Draw the bell first. The slowest five per cent sits in the upper right tail with area zero point zero five zero zero.
N073: Since the whole right half is zero point five zero zero zero, the centre slice up to our cut-off is zero point five zero zero zero minus zero point zero five zero zero, which equals zero point four five zero zero.
N074: Look up zero point four five zero zero in the table — or read the value printed in the exam question — and you get z equals plus one point six four five. This has come up in past exams repeatedly, especially for top five per cent cut-offs and ninety-five per cent one-tailed risk limits.
N075: Now reverse the z-score formula: since z counts how many standard deviations you are from the mean, your cut-off x equals the mean mu plus z times sigma.
N076: Watch your basic calculator order here. Never type eighteen plus one point six four five times four, because a simple left-to-right calculator will add eighteen and one point six four five first and spoil the sum.
N077: Instead, multiply z by the standard deviation first and then add the mean: press one point six four five times four and hit equals to see six point five eight, then press plus eighteen and hit equals to get twenty-four point five eight days.
N078: Let us verify by plugging twenty-four point five eight back into the forward z formula: twenty-four point five eight minus eighteen equals six point five eight, divided by four equals one point six four five — confirmed. Keep the keystroke order simple: multiply z by spread first, then add to the mean.
N079: Alka now has both numbers for Kalpana: six point six eight per cent of loans pass the twenty-four-day promise, and twenty-four point five eight days is the exact line where the slowest five per cent begin — so any file crossing day twenty-five gets automatic regional escalation.
N080: Your turn to work backwards on your calculator: flip the question to the fastest five per cent of Lucknow loans — the bottom five per cent cut-off in the lower tail, where z is minus one point six four five. With mean eighteen days and standard deviation four days, below which day-mark do the fastest five per cent finish?
(pause 10 seconds)
N081: Multiply first: press one point six four five times four equals six point five eight. Because the cut-off is below the mean, subtract it from eighteen: press eighteen minus six point five eight equals eleven point four two days.
N082: Any loan cleared under eleven point four two days sits in Lucknow's fastest five per cent — the best-practice files Farooq wants to study to speed up the rest of the desk.

**Case Study: Vamsadhara Bank's Visakhapatnam ATM**
N083: Let us step away from Lucknow and test every piece on a fresh five-question case study — a five-mark block of the kind officers meet on exam day for the normal curve.
N084: At Vamsadhara Bank's Visakhapatnam main ATM, daily cash withdrawals follow a normal distribution with a mean of twelve lakh rupees and a standard deviation of two point five lakh rupees.
N085: Cash Officer Murali tracks two hundred operating days, Branch Head Aruna wants stockout risk controlled, and Operations Auditor Venkatesh checks the numbers. The question prints three centre-to-z table values: zero point two eight eight one for z equals zero point eight zero, zero point three eight four nine for z equals one point two zero, and zero point four five zero zero for z equals one point six four five.
N086: Question one: Murali loads fifteen lakh rupees into the ATM for the day. With mean twelve lakh, standard deviation two point five lakh, and table value zero point three eight four nine for one point two zero, what is the probability that daily withdrawals exceed fifteen lakh rupees and the machine runs dry?
(pause 15 seconds)
N087: Press fifteen minus twelve equals three, divide by two point five equals plus one point two zero. Sketch the upper tail above fifteen lakh: press zero point five minus zero point three eight four nine equals zero point one one five one, or eleven point five one per cent.
N088: The near miss is stopping at zero point three eight four nine, or thirty-eight point four nine per cent — that is the centre slice from twelve lakh to fifteen lakh, not the stockout tail above fifteen lakh.
N089: Question two: over two hundred operating days, on about how many days do withdrawals sit between ten lakh rupees and the twelve-lakh average? Use mean twelve lakh, standard deviation two point five lakh, and table value zero point two eight eight one for zero point eight zero.
(pause 15 seconds)
N090: Press ten minus twelve equals minus two, divide by two point five equals minus zero point eight zero. Now picture the bell: the window asked is from ten lakh right up to the twelve-lakh mean — that window IS the centre-to-z slice itself, zero point two eight eight one, with no subtraction from zero point five.
N091: Press two hundred times zero point two eight eight one equals fifty-seven point six two — about fifty-eight days out of two hundred.
N092: Many pick forty-two days by subtracting zero point two eight eight one from zero point five to get zero point two one one nine — that gives days below ten lakh, not days between ten lakh and twelve lakh.
N093: Question three: what share of days see withdrawals between fourteen lakh rupees and fifteen lakh rupees? Remember mean is twelve lakh, standard deviation is two point five lakh, table area for zero point eight zero is zero point two eight eight one, and for one point two zero is zero point three eight four nine.
(pause 15 seconds)
N094: For fourteen lakh, press fourteen minus twelve equals two, divide by two point five equals plus zero point eight zero, giving area zero point two eight eight one. For fifteen lakh, we know z is plus one point two zero with area zero point three eight four nine. Both lie above twelve lakh on the same side of the mean, so subtract: zero point three eight four nine minus zero point two eight eight one equals zero point zero nine six eight, or nine point six eight per cent.
N095: Do not mix it up with adding the two areas to get sixty-seven point three zero per cent — adding works only when one value lies below the mean and the other lies above it.
N096: Question four: Branch Head Aruna tells Murali to load enough cash so stockout risk stays at or below five per cent. Using mean twelve lakh, standard deviation two point five lakh, and one-tailed five per cent z of one point six four five, how many lakh rupees must Murali load?
(pause 15 seconds)
N097: Multiply first: press one point six four five times two point five equals four point one one two five. Then press plus twelve equals sixteen point one one two five lakh rupees — about sixteen lakh eleven thousand two hundred fifty rupees.
N098: Watch out for using one point nine six here — that gives sixteen point nine zero lakh, which leaves only two point five per cent in the upper tail rather than five per cent, because one point nine six splits five per cent across both tails.
N099: Question five: Auditor Venkatesh asks Murali for the exact probability that withdrawals tomorrow equal precisely fourteen point zero zero lakh rupees down to the last paisa. What is the right answer?
(pause 5 seconds)
N100: Zero. Because the normal distribution is continuous, a single exact point has zero width and therefore zero probability — only an interval between two points carries a positive area.
N101: Another common slip is plugging fourteen into the z-table and answering zero point two eight eight one — that is the area across the entire interval from twelve lakh to fourteen lakh, never the probability of hitting fourteen lakh on the dot.

**Past-Exam Style Round**
N102: Before we close, six quick questions, in the style of past papers.
[MIND MAP ON SCREEN: Past-Exam Style Round — 6 fresh questions]
N103: Question one: for the standard normal distribution, what are its exact mean and its exact standard deviation?
(pause 5 seconds)
N104: Mean zero and standard deviation one.
N105: Question two: which pair of z-values captures exactly ninety-five per cent of the middle area, and which pair captures ninety-nine per cent?
(pause 7 seconds)
N106: Plus and minus one point nine six for ninety-five per cent, and plus and minus two point five eight for ninety-nine per cent.
N107: Question three: a population mean is fifty, a sample mean is fifty-three, and the standard error — which works just like the standard deviation here — is two. Using the same standardisation idea, what is the z-value?
(pause 7 seconds)
N108: Press fifty-three minus fifty equals three, divided by two equals one point five. This has come up in past exams as a bridge straight into sampling and confidence intervals.
N109: Question four: a clearing cell checks four hundred cheques where half are local, so the count of cheques, n, is four hundred and the local-cheque chance, p, is zero point five. When you use a normal bell to approximate that binomial count, what mean and standard deviation do you feed into the curve using last class's binomial formulas?
(pause 22 seconds)
N110: Mean is n times p: four hundred times zero point five equals two hundred. From our binomial formula, variance is n times p times one minus p — so two hundred times zero point five equals one hundred — and pressing the square root key gives a standard deviation of ten.
N111: Question five: if a borrower's score produces a z-value of minus two, can the probability of scoring below that mark ever be negative?
(pause 5 seconds)
N112: Never — probability always stays between zero and one. Minus two simply tells you the value sits two standard deviations to the left of the mean.
N113: Question six: why do the mean, the median, and the mode always coincide on a normal distribution?
(pause 5 seconds)
N114: Because the normal bell is perfectly symmetric around its single central peak, so half the area lies on each side and the highest point sits right at the mean.

**Close**
N115: Pause for a moment and pull back the four core ideas from today's desk before I name them.
(pause 12 seconds)
N116: Here are those four core ideas together: the bell curve and its three bands; turning any figure into a z-score; sketching before you read a centre-to-z table; and working backwards by multiplying z by spread before adding the mean.
[MIND MAP ON SCREEN: reveal 4 nodes — "Bell & Bands" · "Z-Score" · "Tails & Slices" · "Reverse Cut-Off"]
[MIND MAP ON SCREEN: centre "Normal Distribution" · "Bell Curve Shape: Continuous symmetric bell curve; Mean = median = mode at centre; Total area 1, each half 0.50; Fixed by mean mu and SD sigma" · "Empirical Rule Bands: Plus-minus 1 SD holds 68.26%; Plus-minus 2 SD holds 95.44%; Plus-minus 3 SD holds 99.73%; Exact 95%=1.96, 99%=2.58 (trap)" · "Z-Score Standardisation: z = (x - mu) / sigma; Standard normal mean 0, SD 1; Negative z means left of mean; Single exact point has probability zero" · "Reading Centre-to-Z Table: Sketch bell before subtracting; Tail = 0.50 minus table area (trap); Opposite sides of mean add areas; Same side of mean subtract areas" · "Working Backwards: Cut-off x = mu + z×sigma; Multiply z by sigma before adding; Top or bottom 5% uses z=1.645; Normal approximates Binomial: np, root(npq)"]
N117: Try this small homework on your own desk before we meet again: if exam scores follow a normal distribution with a mean of sixty and a standard deviation of ten, what z-score corresponds to a score of seventy-five, and what percentage of candidates fall between fifty and seventy?
N118: Keep that sketch-before-you-subtract habit beside your calculator, and next time we put this exact bell curve to work measuring how much money a bank's loan book and trading desk can lose on a bad day.
