# STUDENT_ABM_A_4: the whole subject as a student · A05 to A06

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_4.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 4 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A05: When One Giant Loan Spoils the Average: Median, Quartiles, and Mode

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Dheeraj closes his notebook on last class's cash van: out at thirty kilometres per hour, back over the same road at sixty. He checks that sum once more. Two times thirty times sixty is three thousand six hundred; divided by ninety, that is forty kilometres per hour, not forty-five.
N002: Now let us see what happens at the same Lucknow desk when one giant loan breaks the arithmetic mean.
N003: Alka walks out of her cabin holding a one-page sanction sheet from this week: eleven home loans, ten of them sitting quietly between eighteen lakh and twenty-eight lakh rupees, and one four-crore bungalow loan right at the bottom.
N004: When Farooq ran the plain arithmetic mean across all eleven accounts, the sheet printed fifty-six lakh rupees — more than double what ten out of eleven borrowers actually took.
N005: Remember that single corporate trust account in our very first class that pulled the branch savings average sky-high? That same distortion has hit Alka's home-loan desk today.
N006: By the end of this class, you will be able to find the median, the quartiles and the mode of any raw or grouped banking table, even when one frequency is missing. You will also estimate a missing average from the other two.
[MIND MAP ON SCREEN: Lesson compass — "Median · Quartiles · Mode · Missing Frequency · Empirical Estimate"]

**Raw Median, Quartiles, and Raw Mode**
N007: Alka asks Dheeraj a plain question: if the arithmetic mean is fooled by one giant bungalow loan, how do we quote the typical loan of a regular Lucknow borrower without throwing that file away?
N008: Dheeraj picks up five fresh small-business files from the tray and reads their amounts in lakh rupees just as they landed: eighteen, forty-two, twenty-one, twenty-five, and nineteen.
N009: Before touching any formula, Dheeraj lines the five files up from smallest to largest: eighteen, nineteen, twenty-one, twenty-five, forty-two.
N010: The value sitting dead in the middle — the third file out of five — is twenty-one lakh rupees, and that middle value of an ordered list is called the median.
N011: Notice why the four-crore bungalow loan cannot spoil the median: even if forty-two lakh became four hundred lakh, the middle file in the sorted line would still be twenty-one lakh.
N012: That is why the median is called a positional average — it depends on where an item stands in the sorted line, not on how extreme the top or bottom figure gets.
N013: Now Farooq walks in with a sixth small-business file for thirty lakh rupees, so Dheeraj has an even count of six files.
N014: Dheeraj sorts all six from smallest to largest: eighteen, nineteen, twenty-one, twenty-five, thirty, forty-two.
N015: With six items, there is no single middle file — instead, the third and fourth items, twenty-one and twenty-five, share the centre.
N016: Whenever the count is even, add the two middle values after sorting and divide by two: twenty-one plus twenty-five equals forty-six, divided by two gives twenty-three lakh rupees.
N017: On your basic calculator, type twenty-one, plus, twenty-five, equals, divide by two, equals — twenty-three.
N018: Never pick the middle number before sorting: exam papers print the figures in jumbled order, and whoever skips the sort loses the mark.
N019: Let us check that right now with four unsorted loan amounts in lakh rupees: thirty-two, fourteen, twenty-six, and twenty. What is the median?
(pause 16 seconds)
N020: Sort them first — fourteen, twenty, twenty-six, thirty-two; average the two middle figures twenty and twenty-six to get twenty-three lakh rupees. Keep this line in mind: sort first, cut the centre, ignore the giant at the gate.
N021: Alka now asks Dheeraj: the median splits our sorted loans into two equal halves, fifty per cent below and fifty per cent above — what if Regional Office wants the book split into four equal quarters?
N022: That brings us to quartiles, which simply means quarter-cutters: points that divide an ordered set of observations into four equal parts, each holding twenty-five per cent of the data.
[MIND MAP ON SCREEN: Sorted Loan Ladder divided into 4 equal 25% segments]
N023: Picture slicing a loaf of bread into four equal pieces: you do not make four cuts — you make three cuts.
N024: In the same way, there are three quartiles. The first quartile marks the twenty-fifth percentile, the second quartile marks the fiftieth percentile and always equals the median, and the third quartile marks the seventy-fifth percentile.
N025: Three cuts make four slices — three quartiles divide a dataset into four equal parts, never four quartiles.
N025a: When your data is just a plain list of numbers rather than a grouped table, you find quartiles by counting their position in the sorted list. Arrange it from small to large, count how many items you have, call that total n, and the first quartile stands at the place n plus one, divided by four. The third quartile is at three times that place.
N025b: Write down these eleven customer waiting times as I read them. They are already sorted. First two, three and five. Then six, eight and nine. Then ten, twelve and fifteen. And last eighteen and twenty. What are the first and third quartiles?
(pause 25 seconds)
N025c: Eleven plus one is twelve, and a quarter of that is three, so the third value is five minutes. Three times three is nine, so the ninth value is fifteen minutes.
N026: Farooq then asks a third practical question from the counter: forget the middle for a moment — which single loan amount or product did customers ask for most often this week?
N027: The value that occurs most frequently in a dataset is called the mode, and unlike the mean or median, the mode also works cleanly on non-numerical categories — such as finding the most popular loan scheme among housing, gold, vehicle, and education loans.
N028: Now watch one sharp trap with raw mode: suppose six teller counts show fifteen lakh twice and twenty lakh twice, while every other amount appears only once.
N029: Because fifteen and twenty tie for the highest frequency, the series has two modes — both fifteen and twenty — and a dataset with two modes is called bimodal.
N030: Never average tied modes into seventeen point five: the mode must be an actual peak value that repeats, never a made-up midpoint between two peaks.

**Grouped Median and Grouped Quartiles**
N031: Next morning, Regional Credit Head Kalpana sends over the full quarter's sheet for Lucknow: eighty personal loans grouped into five equal exclusive brackets in lakh rupees — where each bracket meets the next with no gap — and that five-row table now stands on the board.
N032: Let us read the five brackets and their loan counts together: zero to ten has five loans, ten to twenty has thirteen, twenty to thirty has twenty-seven, thirty to forty has twenty, and forty to fifty has fifteen — eighty loans in total.
N033: Just as Dheeraj learned when unpacking cumulative tables earlier in the course, the very first step for a grouped median is to build the less-than cumulative frequency column by adding down the rows: five, eighteen, forty-five, sixty-five, and eighty.
N034: Now locate the median class. For a continuous grouped series, take total count divided by two — not total plus one divided by two. Here eighty divided by two is forty.
N035: Follow the cumulative column for the first running total that reaches or crosses forty: five is too small, eighteen is too small, and forty-five is the first row to cross forty, so twenty to thirty lakh is our median class.
N036: Here is the grouped median formula in two clean parts: start at the lower boundary of the median class, then add a fraction multiplied by the class width. The top of that fraction is half the total count, minus the preceding cumulative frequency. The bottom is the median class frequency.
N037: Every symbol has one exact job on our Lucknow table: lower boundary is twenty, total divided by two is forty, median class frequency is twenty-seven, and class width is ten.
N038: Now pause on the single place where bank officers lose marks: what is the preceding cumulative frequency?
N039: It is eighteen — the cumulative frequency of the class just before the median class, never forty-five.
N040: If you accidentally put forty-five, forty minus forty-five turns negative and drags your median backward out of the median class — a built-in alarm bell that you picked the wrong row.
N041: Let us punch the clean numbers on a basic calculator: forty minus eighteen equals twenty-two; divide by twenty-seven equals zero point eight one four eight; multiply by ten equals eight point one four eight; plus twenty equals twenty-eight point one five lakh rupees.
N042: Let us double-check from the top of the twenty to thirty bracket. Forty-five minus forty leaves five loans above the median inside that bracket. Five divided by twenty-seven times ten is one point eight five, and thirty minus one point eight five gives twenty-eight point one five again. Remember, preceding cumulative frequency sits one rung below the median class.
N043: One quick boundary warning before we move to quartiles: Lucknow's brackets — zero to ten, ten to twenty, twenty to thirty — are exclusive, so twenty is already the true lower boundary.
N044: If an exam gives inclusive brackets with a gap — say eleven to twenty, then twenty-one to thirty — remember our boundary rule from the start of the course: subtract zero point five from twenty-one to get twenty point five as the true lower boundary, and keep the true width as ten, before you plug anything into the median or mode formula.
N045: Now Dheeraj finds the first quartile on that same eighty-loan Lucknow table. Simply replace total divided by two with total divided by four.
N046: Eighty divided by four is twenty. The first cumulative frequency reaching twenty is still forty-five in the twenty to thirty bracket, so lower boundary is twenty, preceding cumulative frequency is eighteen, frequency is twenty-seven, and width is ten.
N047: On the basic calculator: twenty minus eighteen equals two; divide by twenty-seven equals zero point zero seven four one; multiply by ten equals zero point seven four; plus twenty equals twenty point seven four lakh rupees.
N048: For the third quartile, replace total divided by four with three times total divided by four — here three times eighty divided by four is sixty.
N049: Now your turn on that same eighty-loan Lucknow table: find the third quartile in lakh rupees. Stop the video if you need longer.
(pause 30 seconds)
N050: The first cumulative frequency crossing sixty is sixty-five, which puts us in the thirty to forty bracket: lower boundary thirty, preceding cumulative frequency forty-five, frequency twenty, width ten.
N051: On the calculator: sixty minus forty-five equals fifteen; divide by twenty equals zero point seven five; multiply by ten equals seven point five; plus thirty equals thirty-seven point five zero lakh rupees.
N052: Double-check from the top of thirty to forty: sixty-five minus sixty leaves five loans, five divided by twenty times ten is two point five, and forty minus two point five is thirty-seven point five zero — spot on.

**Grouped Mode and Missing Frequencies**
N053: Farooq now leans over the same eighty-loan Lucknow table and asks: twenty-eight point one five lakh is our middle loan, but where is the single biggest crowd of borrowers sitting?
N054: To find the grouped mode, first spot the modal class — the class interval with the largest frequency. On Lucknow's table, twenty to thirty lakh has twenty-seven loans, clearly the largest count.
[MIND MAP ON SCREEN: Peak Mountain diagram — tallest peak f1 = 27 (20–30), flanked by f0 = 13 (10–20) and f2 = 20 (30–40)]
N055: Picture that largest group as a mountain peak with two neighbours: the peak frequency itself is f-one, the neighbour just before it is f-zero, and the neighbour just after it is f-two.
N056: Notice how the neighbour after the peak is twenty while the neighbour before it is only thirteen — so the true mode gets pulled slightly toward the heavier upper neighbour above twenty-five lakh.
N057: The grouped mode formula captures that pull: start at the lower boundary of the modal class, and add a fraction of the class width. On top of the fraction stands f-one minus f-zero. At the bottom stands two times f-one, minus f-zero, minus f-two.
N058: Keep two quiet textbook rules beside this formula. The class intervals must have equal width, and they must be in exclusive form. And just like the median, the mode ignores extreme outliers, and it still works when the first or last bracket is open-ended.
N059: Let us work Lucknow's mode cleanly: lower boundary is twenty, f-one is twenty-seven, f-zero is thirteen, f-two is twenty, and width is ten.
N060: Find the numerator first: twenty-seven minus thirteen equals fourteen. Find the denominator next: two times twenty-seven is fifty-four, minus thirteen is forty-one, minus twenty is twenty-one.
N061: On the basic calculator: fourteen, divide by twenty-one, equals zero point six six six seven; multiply by ten equals six point six six seven; plus twenty equals twenty-six point six seven lakh rupees.
N062: Double-check using the two step-downs from the peak. The drop to the preceding class is twenty-seven minus thirteen, which is fourteen, and the drop to the next class is twenty-seven minus twenty, which is seven. Fourteen divided by fourteen plus seven is fourteen over twenty-one; multiply by ten and add twenty to get twenty-six point six seven lakh again.
N063: Now a twist that officers met in the June twenty twenty-six paper: rain smudges one frequency off Kalpana's printout, while the printed mode at the bottom is still readable.
N064: The smudged figures now stand on the board: the printed mode is one hundred sixteen, the modal class is one hundred ten to one hundred twenty with width ten, the frequency just before is twelve, and the frequency just after is sixteen — find the missing modal frequency f-one.
N065: Always peel off the lower boundary and the width first so the algebra stays tiny: one hundred sixteen minus one hundred ten equals six, and six divided by ten equals zero point six.
N066: That means our fraction equals zero point six. On top we have f-one minus twelve, and on the bottom two f-one minus twelve minus sixteen simplifies cleanly to two f-one minus twenty-eight.
N067: Take your pen for one short equation. On the left, f-one minus twelve. On the right, zero point six times the bracket, two f-one minus twenty-eight. Then open the bracket: zero point six times two f-one is one point two f-one, and zero point six times twenty-eight is sixteen point eight, giving one point two f-one minus sixteen point eight.
N068: Now bring minus sixteen point eight to the left, where it becomes plus. Sixteen point eight minus twelve gives four point eight. Then move the one f-one to the right. One point two f-one minus one f-one leaves zero point two f-one.
N069: On the basic calculator, four point eight divided by zero point two equals twenty-four. Plug twenty-four back in to check: the numerator twenty-four minus twelve is twelve, and the denominator forty-eight minus twenty-eight is twenty. Twelve divided by twenty is zero point six, times ten is six, and plus one hundred ten gives one hundred sixteen again.
N070: Now you try the partner version — where the succeeding frequency f-two is the smudged number. The figures stand on the board: printed mode is twenty-four, modal class is twenty to thirty with width ten, modal frequency f-one is twenty, and preceding frequency f-zero is twelve. Find the missing succeeding frequency f-two. Stop the video if you want a full minute for it.
(pause 25 seconds)
N071: Peel off the boundary and width first: twenty-four minus twenty is four, divided by ten is zero point four.
N072: The numerator is twenty minus twelve, which is eight, and the denominator is two times twenty minus twelve minus f-two, which simplifies to twenty-eight minus f-two.
N073: Since eight divided by twenty-eight minus f-two equals zero point four, twenty-eight minus f-two equals eight divided by zero point four, which is twenty — so f-two equals twenty-eight minus twenty, giving eight.
N074: Plug eight back in to verify: forty minus twelve minus eight is twenty; eight divided by twenty is zero point four, times ten is four, plus twenty gives twenty-four — confirmed.
N075: What if the rain smudge hits a median table instead of a mode table? Suppose Kalpana's gold-loan sheet has total count sixty, printed median twenty-six, median class twenty to thirty with width ten, and preceding cumulative frequency eighteen — find the missing median class frequency.
N076: Use that same peel-off habit. Twenty-six minus twenty is six. Total divided by two is thirty, minus eighteen is twelve. So twelve divided by the missing frequency, times width ten, must equal six. Multiply twelve by ten to get one hundred twenty, divide by six, and the median class frequency is twenty.
N077: Plug twenty back in: twelve divided by twenty is zero point six, times ten is six, plus twenty equals twenty-six — verified straight away.
N078: Now try one quick check on a smudged median table: total count is eighty, printed median is thirty-five in the thirty to forty bracket of width ten, and the median class frequency is twenty-four. Find the missing preceding cumulative frequency, and stop the video if you need longer.
(pause 25 seconds)
N079: Thirty-five minus thirty is five; five divided by width ten is zero point five; zero point five times frequency twenty-four is twelve; so forty minus preceding cumulative frequency equals twelve, which gives twenty-eight. Plug twenty-eight back in: forty minus twenty-eight is twelve, divided by twenty-four is zero point five, times ten is five, plus thirty equals thirty-five.

**The Empirical Relation**
N080: That wraps up frequency tables — now for our fourth tool, when you do not have a table at all: just before lunch, Kalpana rings Alka about a sister branch whose deposit file is moderately lopsided, with only the mean and the median on her screen, and asks for a quick estimate of the mode.
N081: Statisticians observed across moderately skewed distributions — distributions that lean gently to one side rather than being perfectly symmetric — that the gap between mean and mode is roughly three times the gap between mean and median.
[MIND MAP ON SCREEN: Empirical Estimate Line — "Mean − Mode ≈ 3 (Mean − Median)"]
N082: Rearranging that one line gives the famous empirical relation: mode equals three times median minus two times mean.
N083: Hear this warning plainly and keep it with you: mode equals three median minus two mean is only an estimate for a moderately skewed distribution, never an exact mathematical law.
N084: Take our own eighty-loan Lucknow table: if you compute its arithmetic mean, it comes to twenty-eight point three eight lakh, and we already found its median as twenty-eight point one five lakh, so three median minus two mean gives twenty-seven point six nine lakh, while the true grouped mode we worked was twenty-six point six seven lakh. Close, useful, and not identical.
N085: Still, this has come up in past exams again and again — often without printing the formula — so hold the exact order: three median minus two mean, an estimate, never a law. Never swap the weights into two median minus three mean.
N086: Often the exam gives you the mean and the mode and asks you to solve backwards for the median. Suppose a branch's mean is thirty and its mode is twenty-four: move minus two mean to the other side, so three median equals mode plus two mean — twenty-four plus sixty equals eighty-four, divided by three gives a median of twenty-eight.
N087: Quick sanity check on that answer: when mean is thirty and mode is twenty-four, the median always sits between them, closer to the mean than to the mode — and twenty-eight is two steps from thirty and four steps from twenty-four, exactly a one-to-two split.
N088: Your turn with two clean numbers: in a moderately skewed series, the arithmetic mean is eighteen and the mode is twelve. Using the empirical relation, find the median.
(pause 15 seconds)
N089: Three median equals mode plus two mean: twelve plus thirty-six equals forty-eight, and forty-eight divided by three gives a median of sixteen. Check the split: sixteen sits two steps from eighteen and four steps from twelve — exact one-to-two ratio.

**Case Study**
N090: Let us leave Lucknow for a five-question branch case at Chambal Bank's Kota branch, where Sangeeta, Pankaj, and Manish are reviewing sixty small-business overdraft accounts before a zonal audit.
N091: Kota's five-row overdraft table stands on the card in inclusive lakh brackets with sixty accounts in total: one to ten has four accounts, eleven to twenty has twelve, twenty-one to thirty has twenty, thirty-one to forty has eighteen, and forty-one to fifty has six, so the cumulative column climbs from four up to sixty.
N092: Question one for Pankaj: total divided by two is thirty, which lands in the twenty-one to thirty bracket — what exact lower boundary must Pankaj enter into the grouped median formula?
(pause 5 seconds)
N093: Twenty point five lakh. Because Kota's brackets are inclusive with a gap between twenty and twenty-one, Pankaj must subtract zero point five to reach the true lower boundary twenty point five. The near miss is twenty-one, which forgets that zero point five boundary adjustment and pushes every answer half a lakh too high.
N094: Question two: take that same sixty-account Kota table. The true lower boundary is twenty point five, and the width is ten. The count before the median class is sixteen, and the median class itself has twenty accounts. Calculate the grouped median overdraft limit in lakh rupees.
(pause 40 seconds)
N095: Thirty minus preceding cumulative frequency sixteen equals fourteen; fourteen divided by twenty equals zero point seven; multiply by width ten equals seven; plus twenty point five gives twenty-seven point five lakh rupees. Do not mix it up with twenty-eight point zero, which comes from plugging raw twenty-one instead of twenty point five, or with a negative number from using thirty-six as the preceding cumulative frequency.
N096: Question three: on that same Kota table, the twenty-one to thirty bracket also holds the highest count, twenty accounts. There are twelve just before it, and eighteen just after it. Find the grouped mode in lakh rupees.
(pause 40 seconds)
N097: Numerator twenty minus twelve equals eight; denominator two times twenty minus twelve minus eighteen equals ten; eight divided by ten times ten equals eight; plus twenty point five gives twenty-eight point five lakh rupees. Many pick twenty-nine point zero by forgetting the true lower boundary, or misread the denominator by adding twelve and eighteen instead of subtracting both from forty.
N098: Question four: Manish pulls a separate moderately skewed retail desk in Kota where the arithmetic mean is thirty-two lakh and the median is twenty-nine lakh. Estimate the mode using the empirical relation.
(pause 15 seconds)
N099: Mode equals three times twenty-nine minus two times thirty-two: eighty-seven minus sixty-four gives twenty-three lakh rupees. Watch out for two traps. Swap mean and median, and you get thirty-eight lakh. Swap the weights into two median minus three mean, and you get minus thirty-eight lakh.
N100: Question five: Sangeeta's final branch report adds an open-ended top slab reading above fifty lakh, holding one giant two-crore factory overdraft. Between the arithmetic mean and the median, which single average can still be computed cleanly without guessing an upper limit?
(pause 5 seconds)
N101: The median. Because the median depends only on the middle position and cumulative count, an open-ended top bracket or a two-crore outlier never blocks it. Avoid choosing the arithmetic mean, which requires a finite midpoint for every single bracket and gets pulled off course by the two-crore loan.

**Quick Six-Question Exam Round**
N102: Now six quick questions, in the style of past papers.
[MIND MAP ON SCREEN: "Quick Six-Question Exam Round"]
N103: Question one: how many quartiles are needed to divide a sorted dataset into four equal parts?
(pause 5 seconds)
N104: Three quartiles — first, second, and third — because three cuts create four equal quarters.
N105: Question two: which quartile is always equal to the median?
(pause 5 seconds)
N106: The second quartile, marking the fiftieth percentile right in the centre of the ordered data.
N107: Question three: over six days, a clearing desk logs daily cheque returns as nine, eleven, twelve, eleven, fifteen, and twelve. What is the mode of this series?
(pause 10 seconds)
N108: Both eleven and twelve — the series is bimodal because both appear twice, and you must never average them into eleven point five.
N109: Question four: a branch records which loan category each walk-in asks for — housing, gold, vehicle, or education. Which measure of central tendency can be computed on these unordered qualitative labels?
(pause 5 seconds)
N110: The mode, because you can always count which category occurs most often even when labels cannot be averaged or ordered.
N111: Question five: five unsorted branch deposit balances in lakh rupees are forty-five, twelve, thirty, eighteen, and twenty-five. What is the median?
(pause 12 seconds)
N112: Twenty-five lakh rupees: sort them first as twelve, eighteen, twenty-five, thirty, forty-five, and pick the third value — not thirty, which only sat in the middle before sorting.
N113: Question six: in a moderately skewed distribution, the median is twenty and the mode is fourteen. Using the empirical relation, find the estimated arithmetic mean.
(pause 25 seconds)
N114: Two mean equals three median minus mode: three times twenty is sixty, minus fourteen equals forty-six, divided by two gives an estimated mean of twenty-three.

**Close**
N115: Before we close today's notebook, name the four tools we built today.
[MIND MAP ON SCREEN: Four-item closing recall prompt]
(pause 12 seconds)
N116: They are the raw and grouped median, the three quartiles, the raw and grouped mode — including solving a smudged missing frequency — and the empirical estimate linking mode, median, and mean.
[MIND MAP ON SCREEN: centre "Median Quartiles and Mode" · "Raw Median: Sort data in order first (trap); Middle value, or average of two middle; Positional average, ignores extreme outliers" · "Three Quartiles: Three cuts split data into four parts; Q1 at 25%, Q2 median, Q3 75%; Raw positions: (n+1)/4 and 3(n+1)/4" · "Raw Mode: Most frequent value, works on categories; Bimodal has two modes, never average (trap)" · "Grouped Median Quartiles: L + ((N/2-cf)/f)*h, use preceding cf; Subtract 0.5 for inclusive class boundaries; Works cleanly on open-ended class tables; Q1 uses N/4, Q3 uses 3N/4" · "Grouped Mode Empirical: Mode = L + ((f1-f0)/(2f1-f0-f2))*h; Needs equal exclusive classes, peel L, h; Mode = 3 Median - 2 Mean; Empirical rule fits moderately skewed data only"]
N117: One quick homework sum for your own notebook before next class: in a moderately skewed branch deposit book, the arithmetic mean is forty-two thousand rupees and the median is thirty-nine thousand rupees — estimate the mode using the empirical relation.
N118: Next time, two branches post the same average loan size, yet one branch stays steady while the other swings wildly from month to month, so we turn to dispersion. Close your Lucknow notebook for today, and I will meet you back at the desk when we measure spread.

### Class A06: Same Average, Wildly Different Risk: Range, Quartile Deviation, and Mean Deviation

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note using three median minus two mean. Take a mean of forty-two thousand rupees and a median of thirty-nine thousand. Three times thirty-nine thousand is one lakh seventeen thousand, and two times forty-two thousand is eighty-four thousand; subtract them, and you get an estimated mode of thirty-three thousand rupees.
N002: Open a fresh page beside Dheeraj today — we have spent three classes finding the centre of a loan book, and now we ask how wildly the numbers scatter around that centre.
N003: Regional Credit Head Kalpana sends Alka a two-line branch comparison: Lucknow Main and Kanpur Road both report the same average small-business loan of twenty-five lakh rupees.
N004: Yet when Farooq opens the individual ledgers, every loan at Lucknow Main sits calmly between twenty lakh and thirty lakh, while Kanpur Road's loans swing wildly from two lakh all the way to ninety-five lakh.
[MIND MAP ON SCREEN: Two-Branch Spread Comparison — tight cluster (₹20L–₹30L) vs wide scatter (₹2L–₹95L), same ₹25L centre]
N005: Same average, completely different credit risk — and that scatter or spread of individual values around an average is called dispersion.
N006: By the end of this class, you will be able to measure spread with the range, the quartile deviation, and the mean deviation — plus their unit-free coefficients — and know exactly when each one helps or misleads a banker.
[MIND MAP ON SCREEN: Lesson compass — "Absolute vs Relative · Range · Quartile Deviation · Mean Deviation"]

**Absolute vs Relative Dispersion, Range, and Coefficient of Range**
N007: Alka asks Dheeraj a practical question first: if Lucknow's deposit book is measured in lakh rupees and its loan turnaround time is measured in days, how can we compare which desk is more erratic?
N008: That splits every measure of dispersion into two families: absolute measures and relative measures.
N009: An absolute measure of dispersion is expressed in the original unit of the data — rupees, days, or percentage points — such as Range, Quartile Deviation, Mean Deviation, and Standard Deviation.
N010: A relative measure of dispersion divides that spread by an appropriate average or sum to create a pure number free of any unit, also called a coefficient of dispersion.
N011: Whenever two datasets have different units — rupees versus days — or very different averages, you must compare them with a relative measure, where a smaller coefficient always signals greater consistency.
N012: Hold this plain rule: absolute keeps the unit; relative drops the unit to compare.
N013: Now start with the fastest measure of spread on any desk: the range, which is simply the largest value minus the smallest value in the dataset.
N014: Suppose Lucknow's loan-processing turnaround times run from a smallest value of twelve days to a largest value of sixty-eight days.
N015: On your basic calculator, type sixty-eight, minus, twelve, equals — fifty-six days. That is the absolute range.
N016: To turn range into a unit-free relative measure, compute the coefficient of range: largest minus smallest, divided by largest plus smallest.
N017: First find the sum on your calculator: sixty-eight plus twelve equals eighty. Then divide the difference by the sum: fifty-six, divide by eighty, equals zero point seven zero.
N018: Let us double-check that by halving both numbers. Half the range is twenty-eight, and the mid-range, which is half of their sum, is forty. Twenty-eight divided by forty gives zero point seven zero again.
N019: Now your turn with two clean numbers: Kanpur Road's small-business loans run from a smallest loan of ten lakh rupees to a largest loan of ninety lakh rupees. Find both the range and the coefficient of range.
(pause 10 seconds)
N020: Range is ninety minus ten, which equals eighty lakh rupees. For the coefficient of range, add ninety plus ten to get one hundred, then divide eighty by one hundred to get zero point eight zero. Half-range forty divided by mid-range fifty also gives zero point eight zero.
N021: Why do bankers still glance at range on a treasury screen? Because for daily share prices, bond yields, or foreign exchange swings, the day's high minus low takes a moment to spot.
N022: Yet range has two serious flaws that exam questions test often: first, it uses only the two extreme values, so a single outlier — one extreme figure far from the rest — wrecks it completely; second, it cannot be calculated at all if a table has an open-ended top or bottom bracket such as above fifty lakh.
N023: One quick grouped-table tip before we move on: for a closed continuous frequency table running from thirty to forty up to eighty to ninety, range is approximated as the upper limit of the highest class minus the lower limit of the lowest class — ninety minus thirty equals sixty — ignoring the frequencies completely.

**Interquartile Range, Quartile Deviation, and Its Coefficient**
N024: Farooq now points out the obvious problem with Lucknow's sixty-eight-day turnaround figure: sixty-eight days happened on just one loan stuck in a civil court title dispute — almost every other file cleared far faster.
N025: To ignore the erratic bottom twenty-five per cent and the erratic top twenty-five per cent, Alka turns to the middle fifty per cent of the sorted loans — the stretch between the first quartile and the third quartile that we built in our previous class.
[MIND MAP ON SCREEN: Box Ladder — bottom 25% faded, middle 50% (Q1 to Q3) bright, top 25% faded]
N026: The full distance from the first quartile to the third quartile — third quartile minus first quartile — is called the interquartile range, or simply the quartile range.
N027: Half of that distance — third quartile minus first quartile, divided by two — is called the quartile deviation, also known as the semi-interquartile range, where semi simply means half.
N028: Here is a trap that catches many officers: the quartile range is third quartile minus first quartile, while the quartile deviation is half of it.
N029: It has come up in past exams. So never report third quartile minus first quartile when the question asks for quartile deviation, and never divide by two when the question asks for interquartile range.
N030: Take Lucknow's same turnaround book once the extreme quarters are trimmed: the first quartile is twenty-four days and the third quartile is forty-four days.
N031: On your basic calculator: forty-four, minus, twenty-four, equals twenty days — that is the interquartile range. Now press divide by two, equals — ten days, which is the quartile deviation.
N032: Keep this picture clear: quartile range is the whole middle box; quartile deviation cuts the box in half.
N033: Now compute the unit-free relative measure, the coefficient of quartile deviation: third quartile minus first quartile, divided by third quartile plus first quartile.
N034: On the calculator: forty-four plus twenty-four equals sixty-eight. Now divide the difference twenty by the sum sixty-eight: twenty, divide by sixty-eight, equals zero point two nine four one, or twenty-nine point four one per cent.
N035: Double-check using the mid-quartile, which is half of their sum: quartile deviation ten divided by mid-quartile thirty-four also equals zero point two nine four one. Notice the twin pattern: difference over sum builds both range and quartile coefficients.
N036: Now your turn with two clean numbers from Lucknow Main's steady loan book: the first quartile is twenty lakh rupees and the third quartile is thirty lakh rupees. Find the quartile deviation and the coefficient of quartile deviation.
(pause 10 seconds)
N037: Thirty minus twenty equals ten lakh for the interquartile range; divide by two to get a quartile deviation of five lakh rupees. For the coefficient, add thirty plus twenty to get fifty, then divide ten by fifty to get zero point two zero. Mid-quartile check: five divided by twenty-five is also zero point two zero.
N038: Why does a credit manager value quartile deviation so highly? Two textbook strengths: first, extreme outliers at either end cannot budge it; second, it is the only standard measure of dispersion that still works cleanly on an open-ended frequency table.
N039: Its one limitation is the flip side of that shield: because it ignores the bottom twenty-five per cent and the top twenty-five per cent, it does not use every observation in the dataset.

**Mean Deviation and Coefficient of Mean Deviation**
N040: Kalpana now pushes Alka one step further: range used only two numbers, and quartile deviation ignored half the branch — give me a spread measure that listens to every single observation in the book.
N041: That brings us to mean deviation — also called average deviation — which takes the arithmetic mean of the absolute deviations of every item from an average, usually the mean or the median.
N042: Why must we drop the minus signs and take absolute values? Remember from our arithmetic mean class that plain deviations above and below the mean always cancel out to exact zero, hiding the spread completely.
N043: Let us work Dheeraj's five weekly automated teller machine cash-refill gaps in lakh rupees, now standing on the board: ten, twelve, fourteen, eighteen, and twenty-six.
N044: First compute the arithmetic mean: ten plus twelve plus fourteen plus eighteen plus twenty-six equals eighty; eighty divided by five gives a mean of sixteen lakh rupees.
N045: Next find how far each of the five figures sits from sixteen, ignoring minus signs: ten is six away, twelve is four away, fourteen is two away, eighteen is two away, and twenty-six is ten away.
N046: Add those five positive gaps on your calculator: six plus four plus two plus two plus ten equals twenty-four. Divide twenty-four by five — mean deviation from the mean is four point eight lakh rupees.
N047: Double-check by splitting below and above the mean: the three items below sixteen total twelve below, and the two items above sixteen total twelve above; twelve plus twelve equals twenty-four, divided by five gives four point eight — confirmed.
N048: Now compute the unit-free coefficient of mean deviation: divide the mean deviation by the exact average you used — here four point eight divided by the mean sixteen equals zero point three zero.
N049: Now watch one property that has come up in past exams. What happens if we measure the mean deviation of those same five numbers from their median instead of their mean?
N050: The five numbers are already sorted, so the middle value — the median — is fourteen. Measure the positive gaps from fourteen: ten is four away, twelve is two away, fourteen is zero away, eighteen is four away, and twenty-six is twelve away.
N051: Add those five gaps: four plus two plus zero plus four plus twelve equals twenty-two. Divide twenty-two by five — mean deviation from the median is four point four lakh rupees, strictly smaller than four point eight from the mean.
N052: Remember both rules together: mean deviation is always least when measured from the median, and to find its coefficient, divide by the exact average you started from. Here, four point four divided by median fourteen gives zero point three one four three.
N053: Now your turn with four numbers: daily cheque-clearing counts at Lucknow's counter over four days are twelve, sixteen, twenty, and thirty-two. Find the mean deviation from the mean and its coefficient.
(pause 25 seconds)
N054: First find the mean: twelve plus sixteen plus twenty plus thirty-two equals eighty, divided by four gives twenty.
N055: Now take the positive gaps from twenty: eight, four, zero, and twelve. Add them up — twenty-four. Divide twenty-four by four to get a mean deviation of six, and divide six by the mean twenty to get a coefficient of zero point three zero.
N056: Balance check on your answer: twelve and sixteen sit twelve units below twenty, while thirty-two sits twelve units above twenty. Twelve plus twelve equals twenty-four, and divided by four that gives six again.
N057: What if the exam hands you a small grouped frequency table and asks for mean deviation or its coefficient? A four-row Lucknow table of twenty accounts in lakh rupees now stands on the board: ten to twenty has four accounts, twenty to thirty has six, thirty to forty has six, and forty to fifty has four.
N058: The class midpoints are fifteen, twenty-five, thirty-five, and forty-five. Because the frequencies are perfectly symmetric around thirty, the grouped arithmetic mean is thirty lakh rupees.
N059: First take each midpoint's positive gap from thirty — fifteen, five, five, and fifteen — then multiply each gap by its class frequency. Four times fifteen equals sixty, and that comes twice. Six times five equals thirty, and that comes twice as well. So we get a total of one hundred eighty.
N060: On the calculator: one hundred eighty, divide by total count twenty, equals nine lakh rupees for grouped mean deviation; then nine divided by mean thirty equals zero point three zero for the coefficient of mean deviation.
N061: Mean deviation uses every single item, which beats both range and quartile deviation — yet dropping minus signs artificially creates a mathematical roadblock: mean deviation cannot be combined algebraically across two branches, and it fails on open-ended tables.
N062: That exact flaw is why our very next class stops dropping minus signs and squares every deviation instead — giving us variance and standard deviation.

**Case Study**
N063: Now step out of Lucknow into a five-question branch case at Betwa Bank's Jhansi branch, where Branch Manager Brijesh, Credit Officer Priyanka, and Operations Officer Nilesh are auditing turnaround consistency across two lending desks.
N064: The Jhansi summary stands on the board: the retail desk clears loans in five to forty-five days because of one court-stuck file, with first quartile ten days and third quartile eighteen days; the micro, small, and medium enterprises desk runs eight to thirty-two days, with first quartile twelve days and third quartile twenty-six days.
N065: Question one for Priyanka: using strictly the absolute range, compute the range for both desks and state which desk appears more widely scattered.
(pause 10 seconds)
N066: Retail range is forty-five minus five, which is forty days, while the small-enterprise range is thirty-two minus eight, which is twenty-four days — so by range alone, the retail desk looks far more scattered. The near miss is picking the small-enterprise desk by glancing only at its higher starting figure of eight instead of subtracting largest minus smallest.
N067: Question two: now ignore the extreme ends and calculate the quartile deviation of Jhansi's retail desk, where first quartile is ten days and third quartile is eighteen days.
(pause 7 seconds)
N068: Eighteen minus ten equals eight days, divided by two gives a quartile deviation of four days. Do not mix it up with eight days — eight is the interquartile range, which forgets the mandatory division by two.
N069: Question three: on the Jhansi figures standing on the board, compute the coefficient of quartile deviation for both desks — retail has quartiles ten and eighteen, while small enterprises have quartiles twelve and twenty-six — and state which desk is actually more consistent for typical borrowers.
(pause 25 seconds)
N070: For retail, eight divided by twenty-eight equals zero point two eight five seven. For small enterprises, fourteen divided by thirty-eight equals zero point three six eight four. Because zero point two eight five seven is smaller, the retail desk is actually far more consistent once that single court-stuck outlier is set aside. Many pick the small-enterprise desk after being fooled by retail's wide forty-day range.
N071: Question four: Nilesh checks four small gold-loan processing times in hours — four, six, eight, and fourteen — whose median is seven hours. Compute the mean deviation from the median in hours.
(pause 15 seconds)
N072: Take the positive gaps from seven: three, one, one, and seven. Add them — three plus one plus one plus seven equals twelve; divide twelve by four to get a mean deviation of three hours. Watch out for dividing by the median seven instead of the count four — dividing by the median belongs to the coefficient step, not mean deviation — or forgetting to drop the minus signs on four and six, which would drag the total down to four.
N073: Question five: Brijesh now wants to compare the spread of Jhansi's deposit book in lakh rupees against the spread of its loan turnaround times in days. Must he use an absolute measure or a relative measure of dispersion?
(pause 5 seconds)
N074: A relative measure of dispersion, because dividing out the scale leaves a pure unit-free ratio that allows fair comparison across rupees and days. Avoid picking an absolute measure, which stays locked in rupees or days and cannot be compared across different units.

**Quick Six-Question Exam Round**
N075: Let us finish with six quick checks, in the style of past papers.
[MIND MAP ON SCREEN: "Quick Six-Question Exam Round"]
N076: Question one: among range, quartile deviation, and mean deviation, which measure of dispersion is most severely affected by extreme values?
(pause 5 seconds)
N077: The range, because it relies exclusively on the single highest and single lowest values in the entire series.
N077a: Before we move to question two, note one quick exam twist: if range is not in the options, choose variance — which we will cover next class — because it squares every distance, making one far value very large.
N077b: We called such a far value an outlier, one figure very different from all the others.
N077c: There is a simple rule to spot one. Take the gap from the first quartile to the third quartile, and multiply it by one point five. Go that far below the first quartile, and that far above the third. Anything outside those fences is an outlier.
N077d: The first quartile is ten days, and the third is eighteen. One file took thirty-five days. Is it an outlier?
(pause 15 seconds)
N077e: Eighteen minus ten is eight, and eight times one point five is twelve. Eighteen plus twelve gives an upper fence of thirty. Thirty-five sits outside thirty, so yes, it is an outlier.
N078: Back to our quick checks. Question two: in statistics, what is the exact name of the formula third quartile minus first quartile, without dividing by two?
(pause 5 seconds)
N079: The interquartile range, also called the quartile range — remember, quartile deviation is half of it.
N080: Question three: mean deviation achieves its smallest possible value when deviations are measured from which average — the arithmetic mean, the median, or the mode?
(pause 5 seconds)
N081: The median — mean deviation about the median is always the minimum.
N082: Question four: a branch deposit table ends with an open-ended bracket reading above fifty lakh. Among range, quartile deviation, and mean deviation, which single measure can still be calculated?
(pause 5 seconds)
N083: Quartile deviation, because it needs only the twenty-fifth and seventy-fifth percentile classes and never touches the open ends.
N084: Question five: a closed continuous branch table runs from the lowest bracket ten to twenty up to the highest bracket seventy to eighty. Find its approximate range and coefficient of range.
(pause 15 seconds)
N085: Upper limit eighty minus lower limit ten gives a range of seventy; eighty plus ten equals ninety, and seventy divided by ninety gives a coefficient of range of zero point seven eight.
N086: Question six: why is mean deviation considered unsuitable for advanced algebraic treatment such as combining two branches' dispersion?
(pause 5 seconds)
N087: Because it artificially ignores plus and minus signs by taking absolute values, which prevents clean algebraic manipulation.

**Close**
N088: Before we close Lucknow's spread ledger, pause and name the four dispersion tools we practiced today.
[MIND MAP ON SCREEN: Four-item closing recall prompt]
(pause 8 seconds)
N089: They are the range, the interquartile range and quartile deviation, the mean deviation — from both mean and median — and their unit-free relative coefficients.
[MIND MAP ON SCREEN: centre "Range Quartile Mean Deviation" · "Absolute vs Relative: Absolute keeps units, relative is unit-free; Smaller relative measure means steadier consistency" · "Range: Range = Largest minus Smallest; Coefficient = (L-S)/(L+S); Wrecked by outliers, fails on open-ended tables" · "IQR and Quartile Deviation: IQR = Q3-Q1, QD halves it (trap); Coefficient of QD = (Q3-Q1)/(Q3+Q1); Only spread working on open-ended tables; Outlier fences sit 1.5*IQR beyond Q1, Q3" · "Mean Deviation: MD = sum |x-avg|/N, grouped uses f*m; Least when measured from Median (trap); Coefficient = MD divided by average used; Ignores minus signs, cannot combine algebraically"]
N090: One quick homework thought for your notebook before next class: if a branch loan-turnaround table has an open-ended top class reading above sixty days, explain in one sentence why you can still compute quartile deviation even though you cannot compute range.
N091: Next time, we stop ignoring minus signs and square every deviation instead, stepping into the measure of spread that papers ask most: variance, standard deviation, and coefficient of variation. Keep that difference-over-sum habit warm, and I will meet you when we square the deviations.
