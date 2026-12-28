# STUDENT_ABM_A_1: the whole subject as a student · A01 to A02

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_1.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 1 of 18 of Module A. Do the parts in order.** You start fresh.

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

### Class A01: What Statistics Is For, and Where It Misleads

**Warm-up**
N001: Welcome to Advanced Bank Management, ABM for short. This is our first class, so let us begin with what the paper holds.
N002: The ABM paper has four modules: Statistics in Module A and Human Resource Management in Module B, followed by Credit Management in Module C and Compliance and Corporate Governance in Module D. Credit Management and Human Resource Management carry the largest shares of recent recalled questions. Statistics sits right beside them with steady numerical caselets, and Compliance rounds out the paper. In Module A, a calm method earns the marks.
N003: Here is our promise for Module A. We start from zero. Even if you have not touched mathematics since school, you will not be left behind. Every sum we solve uses only the six basic keys on the plain twelve-digit exam calculator. Plus and minus, multiply and divide, equals and square root. There are no brackets and no square key. Whenever we pick up the calculator, I will call out every key in order, one step at a time.

**Chapter 1 · One page of figures**
N004: Let us step into the Gomti Bank branch in Lucknow on a Monday morning. Alka, the branch manager, places a single sheet of paper in front of two officers — Dheeraj from credit and Farooq from operations. On that page sit four branch items from last week: new savings balances, gold-loan sanctions, customer ages, and a quick survey on mobile banking.
N005: What is statistics doing on that desk? The word itself comes from the state: the Latin word status. It first meant the facts a government kept about its land and people. Today statistics is the science of collecting, analysing, interpreting, and presenting data. Notice the goal: statistics is not about punching endless formulas for their own sake. Its real job is to help a banker understand what the figures actually mean before taking a decision.
N006: Look at the four practical functions statistics performs for Alka that morning. First, it simplifies a messy heap of raw vouchers and loan files into one readable summary. Second, it lets Alka compare this week against last month, or Lucknow against Kanpur. Third, it helps test relationships and forecast trends — for instance, whether deposit growth is keeping pace with credit demand. Fourth, it guides branch policy under uncertainty.
N006a: One quick note on the word itself, because exams use it in two ways. Statistics can mean the figures themselves, like the deposit statistics of a bank. And it can mean the method. You collect the figures and arrange them. You present and analyse them. And then you draw a conclusion. Both meanings show up in exam questions, so keep both in mind.
N007: Now come back to Alka's fourth job: guiding branch policy under uncertainty. That job splits statistics into two halves you will meet throughout Module A. When you organise and summarise the data already on your desk — through tables, charts, or averages — you are doing descriptive statistics. When you inspect fifty loan files out of five thousand and use them to judge the health of the whole branch book, you are doing inferential statistics.

**Chapter 2 · Three ways a true figure misleads**
N008: Before we learn a single formula, Alka teaches Dheeraj and Farooq where statistics stops working, and how honest numbers still mislead. Let us look at three figures from that Lucknow branch sheet. Do not rush — see if each headline convinces you first.

**Trap One — The average that hides a tail**
N009: Farooq reads the first headline aloud with a big smile. Last week the branch opened five new savings accounts, and the average opening balance is two lakh rupees. Pause for a moment and picture that branch. Two lakh rupees per new account sounds like a very wealthy neighbourhood, does it not? What would you ask Farooq?
(pause 6 seconds)
N010: Now Alka turns the page over and shows the five actual accounts. Four ordinary salaried depositors put in twenty thousand, twenty-five thousand, twenty-two thousand, and twenty-eight thousand rupees. The fifth account was a local temple trust that deposited nine lakh five thousand rupees.
N011: Check the arithmetic on your basic calculator. Key in twenty thousand plus twenty-five thousand plus twenty-two thousand plus twenty-eight thousand plus nine lakh five thousand and press equals — you see ten lakh. Now press divide five equals — you get two lakh rupees. Farooq's arithmetic was completely right, yet the average told a misleading story because one extreme figure pulled the entire mean upward.
N012: In statistics, that extreme value sitting far away from the rest of the group is called an outlier. One outlier can make an ordinary average look ten times richer than the typical customer.

**Trap Two — The percentage without its base**
N013: Now Dheeraj reads the second headline. Our gold-loan sanctions jumped one hundred per cent this week. If you heard that in a regional review meeting, what would you assume?
(pause 6 seconds)
N014: Alka asks one quiet question: one hundred per cent of what? Dheeraj flips to the register. Last week the branch sanctioned one gold loan. This week it sanctioned two. On your calculator: two minus one equals one; divide by one equals one; multiply by one hundred equals one hundred per cent. Without the base figure, a percentage turns one extra file into a headline boom.

**Trap Three — A sample of the wrong people**
N015: Here is the third headline. Farooq stood near the cash counter between ten and eleven in the morning, asked thirty walk-in customers whether they wanted mobile banking, and twenty-four said no. Eighty per cent against mobile banking. Should Alka cancel the digital helpdesk?
(pause 6 seconds)
N016: Look at who walks up to a bank counter at ten on a weekday morning: mostly retired pensioners, cash depositors, and people who specifically prefer counter service. Customers who already love mobile banking had no reason to walk through the door that morning. Farooq took a convenience sample — the easiest people to reach — instead of a representative sample of the whole branch.

**Limitations of statistics — four true-or-false checks (A1.3)**
N017: Those three traps bring us straight to the formal limitations of statistics — a favourite exam area for true-or-false questions. Here are four statements.
N018: Statement one: statistics studies a single isolated customer account on its own. True or false?
(pause 6 seconds)
N019: False. Statistics deals with aggregates — groups of observations — never a single isolated case. One borrower's income is just a fact; the incomes of five hundred borrowers form statistical data.
N020: Statement two: statistics can directly analyse qualities like honesty or politeness without converting them into numbers. True or false?
(pause 6 seconds)
N021: False. Statistics works only with quantitative, numerically expressed facts. Qualitative traits like honesty, health, or customer satisfaction enter statistics only after we code them into counts or scores.
N022: Statement three: statistical laws hold true on average and in the long run, not with certainty for every single case. True or false?
(pause 6 seconds)
N023: True. A statistical law describes the group, not one account. Knowing that branch default rates average two per cent does not tell you with certainty whether the very next borrower will default.
N024: Statement four: statistical figures are self-explanatory and cannot mislead once the arithmetic is checked. True or false?
(pause 6 seconds)
N025: False. Every single calculation on Alka's desk was arithmetically correct, and all three still misled until she checked the outlier, the base, and the sample.

**Chapter 3 · The words the paper uses**
N026: Now that we know what statistics does and where it breaks, let us get the basic words right. First pair: population and sample. The population is the complete set of every item under study — all five thousand savings accounts at Gomti Bank Lucknow. A numerical measure computed from the entire population is called a parameter. Remember P for population, P for parameter. A sample is a subset drawn from that population — say, fifty accounts. A numerical measure computed from that sample is called a statistic. Remember S for sample, S for statistic.
N027: Second pair: primary and secondary data. When Dheeraj and his field officers visit forty small-business borrowers and record their turnover directly for this study, that is primary data — fresh, first-hand, collected for your own purpose. When Alka pulls state deposit growth from a published Reserve Bank of India bulletin or a census report, that is secondary data — already collected by someone else for another purpose.
N028: Third pair, which past papers have asked directly: attribute versus variate. A non-numerical characteristic that varies from individual to individual — such as a customer's occupation, gender, or district — is called an attribute. When a characteristic is expressed as a number — such as account balance, age, or number of visits — it is called a variate or quantitative variable.
N028a: Here is one exam tip: some old papers dropped the word non-numerical and simply asked what we call a characteristic that varies from person to person. If the word variable is not among the options, choose attribute.
N029: Now split that numerical variate into two kinds. A discrete variable takes countable whole-number jumps with gaps between values, like the number of customers entering Gomti Bank today, cheques bounced this month, or — as a past exam put it — how many students in a group of one hundred become doctors. You cannot have three point four customers walk through the door. A continuous variable is measured on a scale and can take any whole or fractional value within an interval — such as percentage of marks, income, or time taken to finish a test.
N030: Now four items for you: customers visiting the branch, time taken to clear a cheque, percentage of marks, and a borrower's district. Which is discrete, which are continuous, and which is an attribute?
(pause 16 seconds)
N031: Check your list. Customers visiting the branch is discrete — you count whole people. Time taken to clear a cheque and percentage of marks are both continuous — they can take decimals and fractions inside a range. And a borrower's district is an attribute. It is a quality, not a measured number.

**Close**
N032: Before we close our very first class, three quick questions.
N033: Question one: Alka picks two hundred accounts out of the five thousand and works out their average balance. Is that number a parameter or a statistic?
(pause 6 seconds)
N034: A statistic. S for sample, S for statistic. If she had taken all five thousand, it would be a parameter.
N035: Question two: a dataset reads five, seven, three, four, and ninety-eight. What is ninety-eight called?
(pause 6 seconds)
N036: An outlier.
N037: Question three: Farooq takes the number of small shops in Lucknow from last year's census report. Is that primary or secondary data?
(pause 6 seconds)
N038: Secondary data. Somebody else had already collected and published it.
N039: So you know what statistics is for, three ways a true figure can fool you, and the words the paper uses. Next class, Alka opens a drawer of loan files, and we turn that pile into one clean table.
[MIND MAP ON SCREEN: centre "Statistics and Data" · "What Statistics Does: Latin status means state facts; Collect, organise, present, analyse, interpret; Descriptive summarises observed sample data; Inferential predicts the whole population" · "Three Data Traps: Outlier pulls average off centre; Percentage without base misleads (trap); Convenience sample hides quiet customers" · "Four Limitations: Studies aggregates, never one case; Needs numbers, misses pure feelings; True on average, not always; Never self-explanatory, easily misused" · "Population vs Sample: Population = whole group, gives Parameter; Sample = part, gives Statistic (trap); P for Population and Parameter; S for Sample and Statistic" · "Data Sources: Primary = collected fresh first-hand; Secondary = already collected and published" · "Attribute vs Variate: Attribute = non-numeric quality or label; Discrete variate = counted whole numbers; Continuous variate = measured any fraction"]

### Class A02: From a Drawer of Files to One Table: Collecting Data, Tabulation, and Frequency Distributions

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Branch Manager Alka pulls open the steel drawer we spoke of last class, and forty-two loan files spill out in no order at all.
N002: Remember the puzzle from our previous class: one big trust account pulled the branch's average balance way above what most customers actually held.
N003: Today, Regional Credit Head Kalpana sends a short message: stop giving me one misleading average, and send me one clean table of your loans before Friday's review.
N004: Good to have you back at the desk. Pull your basic calculator within reach, because today we turn one messy drawer of loan files into a single table any banker can read in ten seconds.
N005: By the time we finish, you will know how to gather and sort branch data, turn it into a clean frequency table on your basic calculator, and read frequency charts without getting tripped up by a less-than table.
N006: Alka calls Credit Officer Dheeraj and Farooq from operations to her table. Before Dheeraj can even draw a single line, they have to decide where the missing details on these borrowers should come from.

**Chapter 1 · Collecting Data, Sorting the Drawer, and Parts of a Table**
N007: Almost all the small-business files in the drawer are missing the borrower's current monthly turnover. Alka asks Farooq to visit forty shopkeepers and small-workshop owners across Lucknow and record their fresh figures directly.
N008: Because Farooq is gathering these figures first-hand for this exact branch review, they are called primary data. Primary simply means collected fresh from the source for the first time.
N009: Meanwhile, Dheeraj needs district-wide small-business credit totals and local population numbers to compare Lucknow against the rest of the district. He does not knock on every door in the district; he downloads the published reports of the Reserve Bank of India and the Census of India.
N010: Data already collected, checked, and tabulated by another agency are called secondary data. Secondary data save time and cost, but a banker must always check whether the older figures are reliable and actually fit today's question.
N011: One sharp distinction to keep in your head: the very same report is primary data for the agency that collected it first, and secondary data for everyone who uses it afterwards.
N012: Now Farooq has forty borrowers to reach, and he pauses to choose how to collect that primary data. In statistics, five everyday modes show up on a banker's desk, and each trades cost against accuracy.
N013: First, Farooq sits face to face with a borrower in the shop. That is a direct personal interview. It gives the highest response rate, lets Farooq clear up any doubt on the spot, and lets him read the borrower's reactions, though it is slow and costs the most.
N014: Second, suppose one borrower has travelled out of town or feels shy answering sensitive questions about overdue dues. Farooq speaks to a knowledgeable third party, such as the local trade association secretary or a witness. That is indirect oral investigation.
N015: Third, for borrowers in far-off villages, Farooq can send a short form by post or online and ask them to fill it in and send it back. That is a mailed questionnaire. It is the cheapest way to reach distant places and removes interviewer influence, yet response rates are often low, doubts go unanswered, and it cannot be used by people who cannot read the form.
N016: Before any form is printed in bulk, Dheeraj suggests testing the questions on ten borrowers first to catch confusing wording. That small try-out is called a pilot survey, or pre-testing.
N017: Fourth, Farooq can ring borrowers up for a telephone interview: cheaper and faster than visiting, and he can still clarify a question, though he cannot see expressions and misses anyone without a phone. Fifth, if Alka simply watches how many customers queue at the cash counter every hour without asking anyone a question, that is observation.
N018: By Wednesday afternoon, all forty-two loan files are complete. Now Dheeraj faces raw data — forty-two scattered numbers that tell Kalpana nothing at a glance. To bring order to raw data, we classify them into groups based on one clear criterion.
N019: Dheeraj tests four ways to sort those forty-two files. Each way is one of the four classic bases of classification.
N020: First, he sorts the files by tehsil — Lucknow city, Malihabad, Mohanlalganj, and Bakshi Ka Talab. Grouping by place, district, or state is geographical classification. Exams also call it spatial classification.
N021: Second, he sorts the files by the year each loan was sanctioned — from two thousand twenty-two to twenty-five. Grouping by time — years, quarters, or months — is chronological classification. Exams also call it temporal classification.
N022: Third, he sorts the files by loan purpose — retail shop, dairy, or textile — or by borrower gender. These are attributes or qualities that cannot be measured on a number scale, so this is qualitative classification.
N023: Fourth, he sorts the files by loan size in lakh rupees. Because loan amount is measured in numbers, grouping by numerical size is quantitative classification.
N024: Dheeraj types a first rough table and walks it over to Alka. She frowns. There is no title, no unit telling her whether the figures are in thousands or lakhs, and no note explaining where the numbers came from.
N025: To make a table stand on its own on Kalpana's desk, Dheeraj adds the eight essential parts of a good statistical table, in two simple layers: the frame around the table, and the grid inside it.
N026: At the top sit three items: the table number to identify it, a short clear title stating what the table shows, and the headnote — the unit of measurement, such as rupees in lakh, placed right below the title.
N027: Inside the grid sit three items: the stub, which is the row headings running down the left side; the caption, which is the column headings running across the top; and the body, which is the main grid of actual numbers.
N028: At the bottom sit two items: the footnote, which explains any special exception or rounding that is not obvious from the grid, and the source note, which states where the data came from.
N029: Officers often swap stub and caption under exam pressure. Anchor them with one tiny line: Stub starts the row, Caption crowns the column.
N030: One quick detail Dheeraj notes in the margin before we move on: a table showing loans by just one trait, like loan size, is a one-way table; splitting by two traits, like loan size and gender, makes a two-way table; and splitting by three or more traits — say loan size, gender, and urban or rural — makes a many-way table.
N031: Quick check before Dheeraj builds the numbers. Suppose an analyst compiles five years of branch deposit totals from the Reserve Bank of India's published annual handbook, arranged year by year from two thousand twenty-one to two thousand twenty-five. Two short parts: is this primary or secondary data, and which of the four bases of classification is used?
(pause 7 seconds)
N032: Secondary data, because the Reserve Bank of India already collected and published those figures, and chronological — or temporal — classification, because the rows are arranged by year.

**Chapter 2 · Building the Frequency Table: Outliers, Class Width, Inclusive vs Exclusive Classes, and Class Mark**
N033: Now Dheeraj opens the quantitative file of forty-two loans to group them by loan amount. The very first thing he notices is one strange file: forty-one loans sit neatly between twelve lakh and forty-eight lakh, and one single file sits way out at ninety lakh.
N034: A value that sits far away from the rest of the observations — like ninety lakh sitting way past forty-eight lakh — is called an outlier. In a small exam list, it could even be ninety sitting beside three, seven, and nine. This has come up in past exams: an outlier is an unusual data point far removed from the rest of the dataset, and spotting it early stops it from distorting your whole table.
N035: Alka sets that single ninety-lakh corporate exception aside in a footnote and tells Dheeraj: group the remaining core small-business loans, which run from a lowest value of twelve lakh to a highest value of forty-eight lakh, into six equal classes.
N036: How wide should each class be? The formula for class width is plain: take the highest value minus the lowest value — that difference is called the range — and divide by the number of classes.
N037: Let us work this on our basic exam calculator together, one key press per step. Highest is forty-eight, lowest is twelve. Press four eight, minus, one two, equals. Your screen shows thirty-six — that is the range.
N038: Now divide by the six classes. Press divide, six, equals. Your screen shows six. So the class width is six lakh rupees.
N039: Let us double-check that answer a second way: start at twelve and add six steps of six — twelve plus thirty-six lands right on forty-eight. What does six lakh mean for Alka? Six tidy slabs of six lakh each cover every core loan without crowding the page.
N040: Your turn on the basic calculator. Suppose a branch's savings account opening balances run from a lowest value of twenty-two thousand to a highest value of forty-six thousand, and the manager wants six equal classes. Find the class width.
(pause 10 seconds)
N041: Working in thousands, press four six minus two two equals — running figure twenty-four. Now press divide six equals — four. The class width is four thousand rupees. Checking the other way, twenty-two plus six times four lands right back on forty-six.
N042: Notice the flip side of that formula: if the exam gives you the lowest value, the highest value, and the class width, and asks for the number of classes, you simply divide the range by the class width.
N043: Next, Dheeraj starts writing down the class limits — the lower limit where each class starts and the upper limit where it ends. Right away, Farooq asks the question that trips up many candidates.
N044: Farooq holds up a borrower file where the borrower's age is exactly fifty years. Consider two ways Dheeraj could write the age classes.
N045: In the first style — thirty to forty, forty to fifty, fifty to sixty — the upper limit of one class repeats as the lower limit of the next class. That is the exclusive method. Why is it called exclusive? Because the upper limit is excluded from that class and pushed up into the next class.
N045a: Keep one tiny side note for the very highest value in the whole table: if it sits exactly on the last upper limit, nobody opens a new class for one value, so the last class keeps both ends with a small note underneath. Now, back to our fifty-year-old borrower.
N046: Now back to our borrower. Under exclusive classes forty to fifty and fifty to sixty, where does a borrower aged exactly fifty go? Fifty is kicked out of forty to fifty and counted inside fifty to sixty.
N047: Now compare the second style: thirty-one to forty, forty-one to fifty, fifty-one to sixty. Here, the upper limit of one class does not repeat as the lower limit of the next. Both the lower limit and the upper limit stay inside that same class. That is the inclusive method.
N048: Watch out for one classic trap here. Suppose you see classes written as zero to four, five to nine, ten to fourteen. Four does not repeat as the next lower limit — there is a gap of one between four and five. So zero to four, five to nine, ten to fourteen is always inclusive, never exclusive.
N049: Remember that difference simply: Exclusive kicks the upper limit up to the next class; Inclusive keeps both ends inside.
N050: Now Dheeraj spots a small problem with inclusive classes like thirty-one to forty and forty-one to fifty: what if a borrower's age or loan tenure is forty point four years? It falls inside the gap between forty and forty-one.
N051: To close that gap and turn inclusive classes into continuous true class boundaries, we compute an adjustment factor. Take the lower limit of the second class minus the upper limit of the first class — forty-one minus forty equals one — and divide by two: one divided by two equals zero point five.
N052: Subtract zero point five from every lower limit, and add zero point five to every upper limit. Thirty-one to forty becomes thirty point five to forty point five, and forty-one to fifty becomes forty point five to fifty point five. The gap vanishes.
N053: And check the true class width of thirty-one to forty now: forty point five minus thirty point five equals ten, not nine. You can verify that by counting whole numbers from thirty-one through forty — thirty-one, thirty-two, all the way to forty is ten whole numbers, which is also forty-one minus thirty-one.
N053a: One exam name to keep in mind for these true class boundaries: past papers also call them the actual class limits.
N054: One last number for each row before Dheeraj puts the drawer away: the class mark, also called the class midpoint. Once forty-two individual files are grouped into classes, we lose the exact figure of each file — statistics calls that loss of information — and every later calculation uses the middle value of the class to represent the whole row.
N055: Let us find the class mark of the exclusive class forty to fifty lakh on the basic calculator. Press four zero, plus, five zero, equals — running figure ninety. Now press divide, two, equals — forty-five. The class mark is forty-five lakh. Checking a second way: half the width of ten is five, and forty plus five is forty-five.
N056: Your turn on the basic calculator. Take the inclusive age class twenty-one to thirty years. Find its class mark.
(pause 10 seconds)
N057: Press two one plus three zero equals — running figure fifty-one. Press divide two equals — twenty-five point five years. Checking with the true boundaries twenty point five and thirty point five gives the same sum of fifty-one divided by two: twenty-five point five.
N058: Quick check. Suppose a branch groups loan values into exclusive classes twenty to thirty, thirty to forty, and forty to fifty. Five observations arrive: twenty, twenty-four, twenty-nine, thirty, and thirty. How many of those five values are counted inside the twenty-to-thirty class?
(pause 7 seconds)
N059: Three values: twenty, twenty-four, and twenty-nine. Both thirties are excluded from twenty to thirty and move up into thirty to forty.

**Chapter 3 · Unpacking a Less-Than Table: Cumulative Frequency, Relative Frequency, and Frequency Density**
N060: Thursday morning, Regional Credit Head Kalpana sends back a five-row sheet for Lucknow's sixty housing loans. Instead of normal class intervals, every row says "less than": less than twenty lakh has six loans, less than thirty lakh has fifteen, less than forty lakh has thirty, less than sixty lakh has fifty-four, and less than eighty lakh has sixty.
N061: Kalpana writes one sharp question at the bottom: how many housing loans actually sit in the forty-to-sixty lakh slab, what share of the branch is that, and is that slab more crowded per lakh than the thirty-to-forty lakh slab?
N062: Pause and notice what is happening to the counts down Kalpana's column: six, fifteen, thirty, fifty-four, sixty. They keep climbing until they hit the grand total of sixty. Those are not individual class counts; they are running totals, called less-than cumulative frequencies.
N063: This has come up in past exams, and it catches officers who rush: if you read fifty-four as the number of loans in forty to sixty lakh, you have counted all thirty loans below forty lakh twice.
N064: To unpack the actual class frequency of forty to sixty lakh, subtract the previous cumulative count from fifty-four. On your basic calculator: press five four, minus, three zero, equals — twenty-four loans.
N065: Do the same for thirty to forty lakh: thirty minus fifteen equals fifteen loans. Let us double-check the whole unpacked table by adding every slab back up: six plus nine plus fifteen plus twenty-four plus six equals sixty. That matches the total.
N066: What if Alka asks the opposite question: how many housing loans are forty lakh or more? That running total from the top down is called a more-than cumulative frequency.
N067: Two quick ways to get more-than forty lakh: take the total sixty minus the thirty loans below forty lakh, which gives thirty loans. Or add the slabs from forty lakh upward: twenty-four plus six equals thirty loans. Both methods agree.
N068: Now answer Kalpana's second question: what share of Lucknow's sixty housing loans sits in forty to sixty lakh? Dividing a class's frequency by the total number of observations gives its relative frequency — a proportion out of one, or a percentage when multiplied by one hundred.
N069: On your basic calculator, press two four divide six zero equals — zero point four zero, which is forty per cent of the branch's housing book. Checking a second way, when you work out the relative frequency for all five slabs, they always add cleanly to one point zero zero.
N070: Now comes Kalpana's third question, and this has come up in past exams repeatedly: is forty to sixty lakh more crowded per lakh than thirty to forty lakh?
N071: Compare the widths of those two slabs. Thirty to forty lakh is ten lakh wide. Forty to sixty lakh is twenty lakh wide — twice as wide. Comparing raw counts of twenty-four against fifteen is unfair, just like comparing the crowd in a two-room hall against a one-room office.
N072: To compare unequal-width classes fairly, we calculate frequency density: class frequency divided by class width. That tells a banker how many loans sit in each single lakh of that slab.
N073: On your basic calculator, check thirty to forty lakh first: frequency fifteen, width ten. Press one five, divide, one zero, equals — one point five loans per lakh.
N074: Now check forty to sixty lakh: frequency twenty-four, width twenty. Press two four, divide, two zero, equals — one point two loans per lakh.
N075: Double-check both with the area test: one point five times width ten equals fifteen loans, and one point two times width twenty equals twenty-four loans. What does this mean for Alka? Thirty to forty lakh is actually more crowded per lakh than forty to sixty lakh, even though its raw count is smaller.
N076: Never mix up relative frequency and frequency density. Hold this one line: Divide by total for share, divide by width for density.
N076a: Exam papers also use two quick alternate names here: relative frequency multiplied by one hundred is called percentage frequency, and frequency density is also called class density.
N076b: Eighteen loans out of sixty fall in one class, and the class is six lakh wide. What is the percentage frequency, and what is the class density?
(pause 16 seconds)
N076c: Eighteen divided by sixty times one hundred gives thirty per cent for percentage frequency, and eighteen divided by six gives three loans per lakh for class density.
N077: Your turn on the basic calculator with that sixty-loan table. Less than twenty lakh has six loans, and less than thirty lakh has fifteen loans. For the twenty-to-thirty lakh slab, find three numbers: its class frequency, its relative frequency, and its frequency density.
(pause 20 seconds)
N078: Step one, class frequency: press one five minus six equals — nine loans. Step two, relative frequency: press nine divide six zero equals — zero point one five, or fifteen per cent. Step three, clear the screen for frequency density: width is thirty minus twenty, which is ten. Press nine divide one zero equals — zero point nine loans per lakh.
N079: For the branch, that means fifteen per cent of Lucknow's housing loans sit in twenty to thirty lakh, at a lighter crowding of zero point nine loans per lakh.

**Chapter 4 · Turning the Table into Pictures: Histogram, Frequency Polygon, and Ogive Curves**
N080: Alka loves the clean numbers, and asks Dheeraj for one clear picture on page one of the regional deck. Dheeraj puts three frequency diagrams on the table so she picks the right chart for the right job.
N081: First is the histogram: a row of touching rectangles drawn on continuous class boundaries, with zero gap between adjacent bars. Remember how it differs from an ordinary bar chart: a bar chart for categories like branches or loan types leaves gaps between bars, whereas a histogram's bars touch because the number scale is continuous.
N082: When all classes have equal width, each rectangle's height is simply its frequency. When class widths are unequal — like Lucknow's ten-lakh and twenty-lakh slabs — each rectangle's height must be its frequency density, so the area of every bar stays proportional to its frequency. And the tallest peak of a histogram lets you locate the mode graphically.
N083: Second is the frequency polygon. Take the midpoint — the class mark — at the top of each histogram bar, join those dots with straight line segments, and close both ends down to the horizontal axis at the midpoints of the zero-frequency classes on either side.
N084: Why would a banker draw a frequency polygon instead of a histogram? Whenever you want to compare two or more distributions on the same axes — say Lucknow branch against neighbouring Kanpur branch — two sets of bars would collide and hide each other, while two clean lines read effortlessly.
N085: Third is the ogive — pronounced oh-jive — which is simply a cumulative frequency curve. Because there are two kinds of cumulative frequency, there are two ogives.
N086: The less-than ogive plots less-than cumulative frequencies against the upper class boundaries, so it always climbs upward — it never decreases. The more-than ogive plots more-than cumulative frequencies against the lower class boundaries, so it always slopes downward — it never increases.
N087: Now picture what happens when Dheeraj draws both ogives on the same graph. They cross at one single point, right at half the total observations. Drop a vertical line straight down from that crossing point to the horizontal axis: the value you read is the median — never the arithmetic mean.
N088: Remember all three curves with one simple rule: Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median.
N089: Quick check. Alka wants to compare the housing-loan size distributions of Lucknow branch and Kanpur branch on one single graph without overlapping bars hiding each other. Which frequency diagram should Dheeraj choose, and what goes on the horizontal axis?
(pause 7 seconds)
N090: A frequency polygon, plotting the class marks — or midpoints — on the horizontal axis.

**Case Study · Tunga Bank, Tirupati Branch**
N091: Let us test every skill in a fresh branch. Step into Tunga Bank's Tirupati branch, where Branch Operations Manager Gopalan, Audit Officer Radhika, and Deposit Desk Officer Vinay are reviewing eighty retail fixed deposits before a regional inspection.
N092: Vinay has handed Radhika a five-row less-than table with unequal deposit slabs: less than two lakh has twelve deposits, less than five lakh has twenty-seven, less than ten lakh has fifty-two, less than twenty lakh has seventy-two, and less than forty lakh has eighty.
N093: Five questions on this table — pick up your basic calculator. Question one: fifty-two deposits are below ten lakh, and seventy-two below twenty lakh. How many fixed deposits sit in the ten-to-twenty lakh slab, and what is the frequency density of that slab?
(pause 12 seconds)
N094: Unpack the frequency first: press seven two minus five two equals — twenty deposits. Width is twenty minus ten, which is ten lakh. Press two zero divide one zero equals — two point zero deposits per lakh. Notice why the two near misses fail: reading seventy-two directly forgets it is cumulative and gives seven point two, while dividing twenty by eighty gives zero point two five — relative frequency, not frequency density.
N095: Question two: twenty-seven deposits are below five lakh, and fifty-two below ten lakh. Compare the five-to-ten lakh slab against the ten-to-twenty lakh slab. On a properly drawn histogram, which bar stands taller, and how many times taller is it?
(pause 26 seconds)
N096: First find the five-to-ten lakh frequency: press five two minus two seven equals — twenty-five deposits. Width is ten minus five, which is five lakh. Press two five divide five equals — frequency density five point zero. Now press five divide two equals — two point five. So the five-to-ten lakh bar stands two point five times taller. The near miss is comparing raw counts twenty-five against twenty — that falsely looks like one point two five times because it ignores that ten to twenty lakh is twice as wide.
N097: Question three: out of eighty deposits, fifty-two are below ten lakh. How many are ten lakh or more? That is the more-than cumulative frequency at ten lakh.
(pause 10 seconds)
N098: Twenty-eight deposits. Take total eighty minus fifty-two below ten lakh — press eight zero, minus, five two, equals twenty-eight. Checking the second way: twenty deposits in ten to twenty lakh plus eight deposits in twenty to forty lakh also equals twenty-eight. The near miss of fifty-two counts deposits below ten lakh instead of ten lakh and above, while taking only twenty leaves out the eight deposits in twenty to forty lakh.
N099: Question four: remember twenty-seven deposits are below five lakh and fifty-two are below ten lakh. If Radhika plots both the less-than ogive and the more-than ogive for these eighty deposits, which slab contains the crossing point, and which average does that crossing give?
(pause 10 seconds)
N100: Five to ten lakh, and it gives the median. Half of eighty is forty; the less-than cumulative count is twenty-seven at five lakh and crosses forty inside five to ten lakh, where it reaches fifty-two. Picking ten to twenty lakh just because it looks near the middle ignores the actual counts, and calling the crossing the arithmetic mean confuses the median with the mean.
N101: Question five: Gopalan wants to add a short note at the bottom of the table clarifying that corporate bulk deposits were excluded from this count. Which named part of a statistical table holds that note?
(pause 5 seconds)
N102: The footnote. A source note only tells the reader where the data came from — not an exception inside the figures — and the headnote sits at the top to state the unit of measurement like rupees in lakh.

**Quick Six-Question Exam Round**
N103: Now six quick exam-style questions across the rest of today's ground. Question one, with your calculator: a branch's daily clearing cheque counts run from a lowest value of one hundred twenty to a highest value of two hundred twenty-five, and each class interval has a width of fifteen. How many class intervals will the table have?
(pause 12 seconds)
N104: Seven classes. Press two two five, minus, one two zero, equals — one hundred five. Press divide, one five, equals — seven. Checking the second way: one hundred twenty plus seven times fifteen lands right on two hundred twenty-five.
N105: Question two: a frequency table uses the classes zero to four, five to nine, ten to fourteen, and fifteen to nineteen. Is this an inclusive or an exclusive classification, and what is the true class width of each class?
(pause 7 seconds)
N106: Inclusive, and the true class width is five — not four. Four does not repeat as the next lower limit, and applying the standard zero point five adjustment gives true boundaries of minus zero point five to four point five, whose width is five.
N107: Question three: in an inclusive table with classes sixty to sixty-nine, seventy to seventy-nine, and eighty to eighty-nine, which class holds an observation of seventy, and what are the true boundaries of that class?
(pause 7 seconds)
N108: Seventy is included inside seventy to seventy-nine, and subtracting and adding zero point five gives true boundaries of sixty-nine point five to seventy-nine point five.
N109: Question four: a bank wants to survey two thousand rural borrowers across remote villages, many of whom cannot read English forms easily, and needs high response rates with room to explain questions. Between a mailed questionnaire and direct personal interviews, which mode fits?
(pause 5 seconds)
N110: Direct personal interviews. A mailed questionnaire suffers low response rates and cannot be completed by respondents who cannot read the form.
N111: Question five: in a statistical table showing branch loans by state down the left side and by quarter across the top, what is the technical name for the row headings on the left, and what is the name for the column headings across the top?
(pause 5 seconds)
N112: Stub for the row headings, and caption for the column headings.
N113: Question six: when drawing a less-than ogive and a more-than ogive on the same chart, which class boundary goes on the horizontal axis for each curve?
(pause 8 seconds)
N114: Upper class boundaries for the less-than ogive, and lower class boundaries for the more-than ogive.

**Close**
N115: Before we wrap up, four steps took us from a messy drawer to a finished chart. Say all four to yourself first.
(pause 12 seconds)
N116: Let us review the four steps together. First comes gathering and sorting your data. Second comes building the frequency table with proper limits and class marks. Third comes unpacking cumulative tables into relative frequency and frequency density. Fourth comes turning that table into histograms, polygons, and ogives that meet at the median.
[MIND MAP ON SCREEN: reveal all 4 nodes "Collect & Classify" · "Width, Limits & Midpoint" · "CF, RF & Density" · "Histogram, Polygon & Ogive"]
[MIND MAP ON SCREEN: centre "Data and Frequency Tables" · "Data Collection: Primary = fresh, Secondary = already collected; Direct personal, indirect oral, telephone, observation; Mailed questionnaire starts with pilot survey" · "Classification Bases: Geographical by place, chronological by time; Qualitative by attribute, quantitative by number" · "Table Parts: Number, title, headnote, body, footnote, source; Stub = row heading, Caption = column; One-way, two-way, and many-way tables" · "Frequency Table: Class width = range divided by classes; Exclusive kicks upper limit to next class; Inclusive adds 0.5 for actual class limits; Class mark = midpoint, spot extreme outliers" · "Cumulative and Density: Less-than table: subtract previous row (trap); More-than sums down, relative = f/N; Frequency density = f/width (trap)" · "Statistical Charts: Histogram touches, uses density, shows mode; Frequency polygon joins midpoints to compare; Less-than and more-than ogives meet at median"]
N117: Carry these four lines in your pocket. Stub starts the row, Caption crowns the column. Exclusive kicks the upper limit up; Inclusive keeps both ends inside. Divide by total for share, divide by width for density. Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median.
N118: One small sum to try on your own desk before our next class: in a table of fifty accounts, less than ten lakh has fourteen accounts and less than thirty lakh has thirty-eight accounts. On your basic calculator, work out the class frequency, relative frequency, and frequency density of the ten-to-thirty lakh slab.
N119: Alka's drawer is now one clean table on Kalpana's desk — and right away she asks the next question: if she can carry only one single representative number out of this whole table into the boardroom, which average should she pick?
N120: Keep that subtraction habit sharp whenever a table says less than, and I will meet you at the same desk next time to hunt for that one representative number.
