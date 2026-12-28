# STUDENT_ABM_A_7: the whole subject as a student · A09 to A09

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_7.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 7 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A09: What Are the Odds? Probability Rules, Conditional Probability, and Bayes' Theorem

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Credit Officer Dheeraj closes the skewness and kurtosis sheet from our last class.
N002: Before we start today's topic, let us quickly check the kurtosis homework from our last class: squaring the variance of twenty-five gives six hundred twenty-five, and dividing one thousand eight hundred seventy-five by that gives three. Exactly three, so the excess is zero: mesokurtic, the normal shape.
N003: Just as Dheeraj shuts that folder, Branch Manager Alka walks in with a fresh note from Regional Credit Head Kalpana: Lucknow's retail book is growing through both the Branch Desk and Direct Selling Agents, or DSAs, and Kalpana wants hard odds — not gut feelings — on default risk, document errors, and which channel is really driving Non-Performing Assets, or NPAs.
N004: Step into Lucknow's morning huddle with us, and let us measure the one thing every banker worries about before signing a file: the chance of what happens next.
N005: By the time we finish, you will calculate single-event, combined, conditional, and updated loan-risk probabilities on a basic calculator and sidestep every classic exam trap.

**Classical and Empirical Probability**
N006: Alka starts simple. Operations Officer Farooq sets a tray of twenty newly sanctioned loan folders on the table: three housing loans, seven vehicle loans, and ten gold loans.
N007: If an internal auditor walks in blindfolded and pulls one folder at random, what is the chance it turns out to be a gold loan?
N008: Notice the three building blocks already sitting in that tray. Picking one folder blind is the random experiment; all twenty possible folders form the sample space; and pulling a gold loan is the event we care about.
N009: Because every folder has the same chance of being picked and no folder can be two loan types at once, we use classical probability: divide the number of favorable outcomes by the total number of equally likely outcomes.
N010: On a basic calculator, press ten, divided by, twenty, equals. You get zero point five, or one-half. Half the tray is gold loans.
N011: Every probability lives inside one fence: it can never be below zero and never above one. Zero means impossible; one means completely certain; and if you add up the probabilities of every single mutually exclusive outcome in the sample space, the sum must equal exactly one.
N012: Check our tray: three over twenty is zero point one five, seven over twenty is zero point three five, and ten over twenty is zero point five zero. Add them: zero point one five plus zero point three five plus zero point five zero equals exactly one.
N013: What if you cannot list equally likely outcomes ahead of time — say, you want the chance that a walk-in customer defaults within twelve months? Then you look at past branch records and divide the observed count of defaults by the total number of past loans. That is the empirical, or relative frequency, approach.
N013a: And when there is no count and no record at all, say, the chance that a brand-new scheme works in its first year, an experienced officer gives his own estimate. That is subjective probability. So three kinds: classical, empirical and subjective.
N014: In exams, classical probability often shows up with a standard deck of fifty-two playing cards. There are four aces in the deck, so the chance of drawing an ace on one pick is four divided by fifty-two, which simplifies to one over thirteen, or about zero point zero seven six nine.
N015: Now try a classic dice problem from past exams. Two fair six-sided dice are thrown together, giving thirty-six equally likely pairs. What is the probability that the sum of the two numbers is a prime number? Count the pairs that add to two, three, five, seven or eleven; then divide by thirty-six and reduce the fraction. Stop the video if you need longer.
(pause 25 seconds)
N016: Let us count carefully. A sum of two happens one way; three happens two ways; five happens four ways; seven happens six ways; and eleven happens two ways. Remember that one is not prime, and nine is not prime.
N017: Add those counts: one plus two plus four plus six plus two gives fifteen favorable pairs. Press fifteen, divided by, thirty-six, equals: zero point four one six seven, which simplifies to five over twelve.
N018: For Alka's branch, the lesson behind classical probability is simple: list every favorable case without missing one, or you will systematically understate the true risk sitting in your book.

**Adding Probabilities: Either Or, With and Without Overlap**
N019: Next, Dheeraj spreads twenty fresh loan applications across his desk. Eight belong to salaried borrowers, five belong to self-employed borrowers, and seven are pensioner loans. No borrower sits in two buckets at once.
N020: Alka asks: if I pick one file at random, what is the probability it is either salaried or self-employed?
N021: Notice the trigger word: or. Whenever two events cannot happen at the same time — we call them mutually exclusive — the word or means simple addition.
N022: Press eight plus five, equals thirteen; divided by twenty, equals zero point six five. Sixty-five per cent of the desk is either salaried or self-employed.
N023: Now Alka changes the test, and this is where officers lose marks. Dheeraj pulls one hundred active loan files to audit documentation. Thirty files have a late Know Your Customer, or KYC, update. Twenty files have a missing income proof. And ten files have both problems at the same time.
N024: Farooq jumps in quickly: "Thirty plus twenty is fifty, so half the files have a defect." Alka shakes her head right away.
N025: Look closely at those ten files that have both late KYC and missing income proof. Farooq counted them once inside the thirty, and counted those same ten files a second time inside the twenty.
N026: Whenever two events can happen together — meaning they are not mutually exclusive — you must subtract the overlap once. That is the general addition rule: probability of A or B equals probability of A, plus probability of B, minus probability of A and B.
N027: Let us key it in on our basic calculator. Press thirty, plus twenty, minus ten, equals forty. Now press divided by one hundred, equals zero point four zero. Forty per cent of the files have at least one defect, not fifty per cent.
N028: Your turn on the calculator. At Lucknow branch, out of fifty small-business loans, twenty have delayed Goods and Services Tax, or GST, filings, fifteen have high credit-card utilization, and five have both flags. What is the probability a randomly picked loan has at least one of these two flags?
(pause 10 seconds)
N029: Key it in: twenty plus fifteen minus five equals thirty. Then thirty divided by fifty equals zero point six zero, or sixty per cent. If you forgot to subtract the five overlapping loans, you would get zero point seven zero — overstated by ten full percentage points.
N030: For a branch manager, subtracting the overlap prevents double-counting troubled borrowers and keeps compliance reports accurate.

**Multiplying Probabilities: Independent, Dependent, and the Classic Trap**
N031: Now Farooq moves from the word or to the word and. Before a retail loan is cleared at Lucknow, it passes two completely separate digital checks: an automated Permanent Account Number, or PAN, verification with a ninety per cent pass rate, and an independent credit bureau score check with an eighty per cent pass rate.
N032: Because whether the PAN server clears a file has zero effect on whether the bureau score clears it, these two events are independent.
N033: Hold this memory hook close: Or adds and trims the overlap; And multiplies. For two independent events, the probability of A and B happening together is simply probability of A times probability of B.
N034: On your basic calculator, press zero point nine zero, times, zero point eight zero, equals zero point seven two. Seventy-two per cent of applications pass both checks cleanly.
N035: The same rule solves a classic dice question: throw two fair dice, what is the chance of getting a three on both? The first die does not influence the second, so multiply one-sixth times one-sixth to get one over thirty-six.
N036: Now watch what changes when we remove the safety net of replacement. Farooq opens a storeroom box of ten branch inspection bulbs: four are working and six are defective. He picks three bulbs one after another to fit into three lamps, without putting any bulb back. This exact setup has come up in past exams.
N037: Think step by step. On the first pick, four out of ten bulbs work, so the chance is four over ten.
N038: Because Farooq keeps that working bulb in his hand and does not replace it, only nine bulbs remain in the box, and only three of them are working. So the second pick has a chance of three over nine.
N039: For the third pick, only eight bulbs remain, and only two of them are working. So the third pick has a chance of two over eight. These draws are dependent because each pick changes the pool for the next pick.
N040: Let us multiply on a basic calculator without brackets. First multiply the numerators: four times three times two equals twenty-four. Jot down twenty-four. Now multiply the denominators: ten times nine times eight equals seven hundred and twenty. Finally press twenty-four, divided by, seven hundred and twenty, equals zero point zero three three three, which is one over thirty.
N041: Keep that second memory hook handy: No replacement shrinks the pot on every pull.
N042: Now try a past-exam card sum yourself. Two cards are drawn one after another without replacement from a standard deck of fifty-two cards. Remember there are four aces in the deck. What is the probability that both cards are aces?
(pause 15 seconds)
N043: Check your key presses. First ace: four over fifty-two. Second ace without replacement: three over fifty-one. Multiply the tops: four times three equals twelve. Multiply the bottoms: fifty-two times fifty-one equals two thousand six hundred and fifty-two. Divide twelve by two thousand six hundred and fifty-two: zero point zero zero four five, which simplifies to one over two hundred and twenty-one.
N044: For Lucknow's audit team, sampling without replacement matters whenever a batch is small: every clean file you pull out leaves a slightly higher share of defective files behind in the remaining pile.
N045: Before we move on from the multiplication rule, let us defuse one notorious mix-up. Many officers assume that mutually exclusive events and independent events mean the same thing. They are exact opposites.
N046: Picture a single loan account at Lucknow. It cannot be classified as Standard and Loss at the same moment — those two classifications are mutually exclusive.
N047: Now ask yourself: if I tell you that a loan is already classified as Standard, what just happened to the probability that it is a Loss asset? It dropped straight to zero. Knowing one happened completely changed the probability of the other.
N048: That means two mutually exclusive events with non-zero probabilities can never be independent — they are strongly dependent. Keep that distinction sharp with our third hook: Mutually exclusive blocks the other; independent ignores the other.

**The At-Least-One Shortcut: Complement Rule**
N049: Around noon, Farooq raises a fresh operations headache. Lucknow relies on three independent server alerts during the week, and each alert has a twenty per cent chance of firing on its own. Alka asks: what is the probability that at least one alert fires this week?
N050: If Dheeraj tries to add up "only the first fires, or only the second, or only the third, or two of them, or all three," that is seven separate combinations — slow and begging for an arithmetic slip.
N051: Instead, flip the question upside down using the complement rule. The exact opposite of "at least one fires" is "none of them fire." Since an event and its complement always add up to one, probability of at least one equals one minus probability of none.
N052: Watch how fast this is on a basic calculator. If an alert has a zero point two zero chance of firing, it has a zero point eight zero chance of staying silent. Since the three alerts are independent, the chance that all three stay silent is zero point eight zero times zero point eight zero times zero point eight zero. That is zero point five one two.
N053: Now subtract from one: press one, minus, zero point five one two, equals zero point four eight eight. There is a forty-eight point eight per cent chance that at least one alert fires.
N054: Try one yourself. Two independent credit-scoring gateways each have a ten per cent chance of going offline during peak afternoon hours. What is the probability that at least one gateway goes offline?
(pause 10 seconds)
N055: Each gateway stays online with probability zero point nine zero. Both stay online with probability zero point nine zero times zero point nine zero, which is zero point eight one. Subtract from one: one minus zero point eight one equals zero point one nine, or nineteen per cent.
N056: Notice the practical branch lesson: even a modest ten per cent failure rate on individual systems nearly doubles to nineteen per cent across just two gateways — which is why banks build redundancy.

**Conditional Probability from a Two-Way Table**
N057: Now Kalpana's review email arrives with Lucknow's quarterly loan-review table — two hundred active retail loans split into two borrower types and two payment statuses. Listen to the four numbers from that table.
N058: Read the totals calmly: one hundred and twenty loans are salaried — one hundred and eight on-time and twelve overdue. Eighty loans are self-employed — sixty-two on-time and eighteen overdue. Overall, thirty out of two hundred loans are overdue, which is fifteen per cent.
N059: Now Kalpana asks a narrower question: given that a borrower is self-employed, what is the probability the loan is overdue?
N060: That single word — given — changes everything. In conditional probability, written as probability of B given A, the sample space shrinks down to event A alone. You throw away every row that does not match the condition.
N061: Because we are given that the borrower is self-employed, our universe shrinks from two hundred loans down to just the eighty self-employed loans. Out of those eighty, eighteen are overdue.
N062: Press eighteen, divided by, eighty, equals zero point two two five, or twenty-two point five per cent. Notice how much higher that is than the fifteen per cent branch average.
N062a: As a formula it is short. Both together, divided by the condition. That is eighteen out of two hundred for being both self-employed and overdue, divided by eighty out of two hundred for being self-employed — both denominators of two hundred cancel out, leaving you with eighteen divided by eighty.
N062b: Turn that formula round, and you get the multiplication rule for dependent events: the chance of A times the chance of B given A. Here eighty over two hundred is zero point four, and zero point four times zero point two two five gives zero point zero nine, which is eighteen over two hundred, the chance of being both self-employed and overdue.
N063: Now watch the reverse question, and do not flip the given. Stay with those same Lucknow numbers. Out of the thirty overdue loans in total, twelve are salaried and eighteen are self-employed. Given that a loan is already overdue, what is the probability it belongs to a salaried borrower?
(pause 10 seconds)
N064: Here the given condition is Overdue, so your universe shrinks to the thirty overdue loans — not the one hundred and twenty salaried loans. Press twelve, divided by, thirty, equals zero point four zero, or forty per cent.
N065: Pause and compare two numbers that officers constantly confuse. The chance a salaried loan turns overdue is twelve divided by one hundred and twenty, which is ten per cent. The chance an overdue loan belongs to a salaried borrower is twelve divided by thirty, which is forty per cent. Flipping the given changes the denominator completely.
N066: For Dheeraj's recovery team, conditional probability tells them where to spend their phone calls first: self-employed loans carry more than double the overdue rate of salaried loans.

**Bayes' Theorem: Build a Thousand-Account Tree First**
N067: Now comes Kalpana's headline question for Lucknow, and this is the heart of conditional probability in banking. Sixty per cent of Lucknow's personal loans are sourced by the Branch Desk, where two per cent turn into Non-Performing Assets. The other forty per cent are sourced by Direct Selling Agents, where five per cent turn into Non-Performing Assets.
N068: A random personal loan at Lucknow has just turned NPA. Kalpana asks Alka: what is the probability that this bad loan came from a Direct Selling Agent?
N069: No wall of symbols. Pretend Lucknow has exactly one thousand personal loans, and draw a simple two-branch tree.
[MIND MAP ON SCREEN: "Tree of 1,000 Loans: Root = 1,000"]
N070: First split by channel. Sixty per cent of one thousand is six hundred loans from the Branch Desk. Forty per cent of one thousand is four hundred loans from Direct Selling Agents.
[MIND MAP ON SCREEN: "Branch Desk: 600 loans · DSA: 400 loans"]
N071: Now apply each channel's NPA rate. On the Branch Desk side, two per cent of six hundred loans turn NPA: press six hundred, times, zero point zero two, equals twelve NPAs.
N072: On the Direct Selling Agent side, five per cent of four hundred loans turn NPA: press four hundred, times, zero point zero five, equals twenty NPAs.
N073: Now put all the bad loans into one basket. Total NPAs across Lucknow equal twelve plus twenty, which is thirty-two bad loans.
N074: Out of those thirty-two bad loans, twenty came from Direct Selling Agents. Press twenty, divided by, thirty-two, equals zero point six two five — sixty-two point five per cent.
N075: Look at what just happened, and not one Greek letter in it. You just applied Bayes' Theorem, named after Thomas Bayes. Before you saw the NPA flag, your prior probability that a random loan came from a DSA was forty per cent. After seeing the new evidence — that the loan turned NPA — Bayes' Theorem updated your estimate to a posterior probability of sixty-two point five per cent.
N075a: Some papers print it only as a formula, so know its face. On top, one branch of the tree: the prior, times the chance of the evidence on that branch. Below, the same product for every branch, added together.
N076: In our Lucknow numbers, that formula is the same arithmetic in decimals. On top goes zero point four zero times zero point zero five. On the bottom, add zero point six zero times zero point zero two, plus zero point four zero times zero point zero five. Both routes give zero point six two five.
N077: Remember our fourth memory hook: Given shrinks the room; Bayes builds a thousand-loan tree.
N078: Your turn with the thousand-loan tree — listen carefully to the four numbers. Next quarter, suppose Branch Desk originates fifty per cent of loans with a four per cent NPA rate, and Direct Selling Agents originate fifty per cent with a six per cent NPA rate. If a loan turns NPA, what is the probability it came from a Direct Selling Agent?
(pause 20 seconds)
N079: Walk the tree. Branch Desk has five hundred loans; four per cent of five hundred is twenty NPAs. Direct Selling Agents have five hundred loans; six per cent of five hundred is thirty NPAs. Total NPAs equal twenty plus thirty, which is fifty. Now press thirty, divided by, fifty, equals zero point six zero — sixty per cent.
N080: Notice the management takeaway for Alka: even when Direct Selling Agents bring in fewer loans than the Branch Desk, a higher default rate makes them the biggest source of NPAs — so tightening DSA underwriting pays off faster than tightening branch walk-ins.

**Counting with Combinations Inside Probability, Plus Permutations**
N081: Before the meeting ends, Alka has one practical staffing task: she must pick a three-officer credit committee out of seven eligible officers at Lucknow. Order does not matter — picking Alka, Dheeraj, and Farooq creates the same committee as picking Farooq, Alka, and Dheeraj. This exact group-selection question has come up in past exams.
N082: Whenever you pick a group and order does not matter, you use combinations, written n C r. Your basic exam calculator has no factorial key, so use the simple step-down shortcut.
N083: For seven C three, the top multiplies three steps down from seven: seven times six times five equals two hundred and ten. The bottom multiplies three steps down from three: three times two times one equals six. Press two hundred and ten, divided by, six, equals thirty-five distinct committees.
N084: What if order actually mattered — say, Alka is appointing a Chair, a Secretary, and a Treasurer from those same seven officers? Now swapping two names creates a different result. That is a permutation, written n P r, and you stop after multiplying the top — no dividing out the order. Seven times six times five equals two hundred and ten arrangements.
N085: In probability exams, combinations shine when you pick two or more items at once without replacement. Here is a favorite past-exam question: two cards are drawn at random from a standard deck of fifty-two cards. What is the probability that exactly one card is an ace?
N086: Do it cleanly in three basic-calculator steps. First, total ways to pick any two cards from fifty-two is fifty-two C two: press fifty-two, times fifty-one, divided by two, equals one thousand three hundred and twenty-six.
N087: Second, favorable ways to pick one ace from four aces and one non-ace from forty-eight non-aces: four C one is four, and forty-eight C one is forty-eight. Multiply four times forty-eight to get one hundred and ninety-two.
N088: Third, divide favorable by total: press one hundred and ninety-two, divided by, one thousand three hundred and twenty-six, equals zero point one four four eight. Divide top and bottom by six and you get the exact fraction thirty-two over two hundred and twenty-one.
N088a: Now change one word. Not exactly one ace, but at least one ace. Two aces are also allowed now. Which shortcut will you use?
(pause 10 seconds)
N088b: Go through none. Pairs with no ace: forty-eight times forty-seven divided by two gives one thousand one hundred and twenty-eight. Take that from one thousand three hundred and twenty-six, and one hundred and ninety-eight pairs remain. Divide one hundred and ninety-eight by one thousand three hundred and twenty-six, and you get zero point one four nine three.
N089: Try a short branch combination sum yourself. From a folder of six loan files — two gold loans and four housing loans — an auditor picks two files at random. Using combinations on your calculator, what is the probability that both picked files are gold loans?
(pause 15 seconds)
N090: Total pairs is six C two: six times five divided by two equals fifteen. Favorable pairs is two C two: there is only one way to pick both gold loans. Divide one by fifteen: zero point zero six six seven, or one over fifteen. Notice that multiplying without replacement — two over six times one over five — gives two over thirty, which is the same one over fifteen.
N091: For Alka's branch, combinations keep committee selection and multi-file audit sampling honest without needing any advanced calculator keys.

**Case Study: Shipra Bank, Gwalior Branch**
N092: Now let us leave Lucknow for a moment and test every tool on a fresh branch. Welcome to Shipra Bank's Gwalior branch, where Branch Manager Mukesh, Credit Officer Vandana, and Audit Officer Tarun are preparing for a regional risk inspection.
N093: Listen to the three sets of figures for Gwalior. First, out of one thousand retail loans at Gwalior, the Branch Counter originated seven hundred loans, of which fourteen turned NPA, a two per cent rate. The Digital App originated three hundred loans, of which twenty-one turned NPA, a seven per cent rate.
N094: Second, Vandana audited one hundred new files: twenty-five have an address mismatch, fifteen have missing nominee details, and five have both errors. Third, Tarun is picking a two-officer inspection pair from five officers — two senior and three junior. Let us walk through five exam-style questions.
N095: Question one. From Vandana's one hundred audited files — twenty-five with address mismatch, fifteen with missing nominee, and five with both — what is the probability a randomly chosen file has at least one of these two errors?
(pause 10 seconds)
N096: Add twenty-five plus fifteen to get forty, then subtract the five overlapping files to get thirty-five. Divide by one hundred: zero point three five, or thirty-five per cent. Do not mix it up with zero point four zero, which forgets to subtract the five files counted twice.
N097: Question two. Mukesh looks at Gwalior's two channels and says: "Because a loan cannot be originated by both the Branch Counter and the Digital App at the same time, those two channel events must be independent." Is Mukesh right or wrong, and why?
(pause 7 seconds)
N098: Mukesh is wrong. Because a loan cannot come from both channels, the two events are mutually exclusive — which makes them strongly dependent, since knowing a loan came from the Branch Counter forces its Digital App probability straight to zero. The near miss is agreeing with Mukesh by confusing "mutually exclusive" with "independent."
N099: Question three. A randomly selected Gwalior loan has turned NPA. Using the board's thousand-loan counts — fourteen NPAs from Branch Counter and twenty-one NPAs from the Digital App — what is the probability this NPA came from the Digital App?
(pause 10 seconds)
N100: Total NPAs equal fourteen plus twenty-one, which is thirty-five. Press twenty-one divided by thirty-five to get zero point six zero or sixty per cent. Many pick zero point zero seven, which is the forward rate of NPA given the App, or zero point three zero for the App's prior share of all loans.
N101: Question four. Shipra Bank runs three independent Automated Teller Machines, or ATMs, in Gwalior. On salary day, each machine has a ten per cent chance of going down and a ninety per cent chance of staying up. What is the probability that at least one ATM goes down?
(pause 15 seconds)
N102: Use the complement rule. The chance all three stay up is zero point nine zero times zero point nine zero times zero point nine zero, which equals zero point seven two nine. Subtract from one: one minus zero point seven two nine equals zero point two seven one, or twenty-seven point one per cent. Watch out for zero point three zero — adding ten per cent three times ignores the overlap when multiple machines fail together.
N103: Question five. Tarun randomly picks two officers from his five-officer team — two senior and three junior — to inspect a vault. Using combinations, what is the probability the pair has one senior and one junior officer?
(pause 16 seconds)
N104: Total pairs is five C two: five times four divided by two equals ten. Favorable pairs is two C one times three C one: two times three equals six. Divide six by ten: zero point six zero, or sixty per cent. A common slip is dividing six by twenty — using permutations five P two when committee order does not matter.

**Rapid-Fire Past-Exam Round**
N105: Six quick points to sharpen before we close.
N106: One. A junior clerk calculates a loan-recovery probability of one point two five on a spreadsheet. Can that number ever be valid?
(pause 5 seconds)
N107: No — every probability must lie between zero and one inclusive, so any figure above one or below zero signals an arithmetic error.
N108: Two. Out of ten spare lamps in a branch storeroom, three are ready to use. Pick one lamp at random — what is the probability it works?
(pause 5 seconds)
N109: Three divided by ten equals zero point three zero.
N110: Three. During a training drill, an auditor rolls a die thirty times and sees the number four appear six times. What is the empirical relative frequency of rolling a four?
(pause 5 seconds)
N111: Six divided by thirty equals zero point two zero, or one-fifth.
N112: Four. A regional office appoints a President and a Vice President from six managers, so order matters. Should you use permutations or combinations, and how many ways are possible?
(pause 7 seconds)
N113: Permutations, because the two posts are distinct; six times five equals thirty arrangements.
N114: Five, a quick counting check—not a probability fraction—that past papers often pair with our earlier ten-bulb problem. A box holds ten bulbs: four working and six defective. Each day three bulbs are tested, any defective ones found are replaced with working bulbs, and all are returned. Under the best case, how many bulbs are working after four consecutive days?
(pause 18 seconds)
N115: All ten bulbs. In the best case, day one catches three defective bulbs and replaces them, bringing working bulbs to seven; day two replaces the remaining three defective bulbs, reaching ten; and days three and four stay at ten.
N116: Six. Before checking any default alert, a bank starts with a forty per cent estimate that a file came from an agent. After observing an NPA flag, Bayes' Theorem updates that estimate to sixty-two point five per cent. What are the two technical names for forty per cent and sixty-two point five percent?
(pause 7 seconds)
N117: Prior probability before the new evidence, and posterior probability after updating with the new evidence.

**Close**
N118: Before we close today's notebook, take a quiet breath and recall the four core rules we put to work today.
(pause 12 seconds)
N119: Those four rules are the Addition Rule for either-or, the Multiplication Rule for and, the Complement Rule for at least one, and Bayes' Theorem for updating odds with a thousand-account tree.
[MIND MAP ON SCREEN: centre "Probability and Bayes" · "Probability Foundations: Classical favorable/total, Empirical frequency, Subjective estimate; Every probability lies between 0 and 1; Sample space outcomes always sum to 1" · "Addition Rule: OR adds: mutually exclusive P(A)+P(B); Overlapping subtracts P(A and B) once" · "Multiplication Rule: AND multiplies: independent P(A)*P(B); Without replacement shrinks denominator each draw; Mutually exclusive does not mean independent (trap)" · "Complement Rule: P(at least one) = 1 - P(none); Faster than adding multiple success cases" · "Conditional and Bayes: P(B|A) = P(AB)/P(A), never flip given (trap); Thomas Bayes updates prior to posterior; 1,000-account tree: branch / sum of branches" · "Counting Rules: Combinations nCr: order does not matter; Permutations nPr: order matters"]
N120: Here is one small habit to try at your desk this week: the next time a monthly NPA report splits bad loans across two channels, sketch a quick thousand-account tree on scrap paper before assuming the biggest volume channel is the real culprit.
N121: Today we measured the chance of one event at a time; next class, Alka asks what Gomti Bank can expect on average across hundreds of loans — moving from single chances into random variables, expected value, and probability distributions.
N122: Fold away Lucknow's thousand-account tree, and I will meet you back at the desk when single chances turn into expected rupees.
