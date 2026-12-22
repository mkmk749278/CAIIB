# A09 · "What Are the Odds? Probability Rules, Conditional Probability, and Bayes' Theorem" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1_part2.md §A09

- Plan: gemini_ABM_PLAN_A_r1_part2.md §A09 + A_status.md + bank.csv A6.1–A6.2 (Rows 749–800). Course order: A08 → A09 → A10.

- Syllabus: A6.1 (Probability: classical and empirical/relative frequency approaches, sample space, events, bounds 0 to 1, addition rule for mutually exclusive and overlapping events, multiplication rule for independent and dependent events with and without replacement, complement rule for "at least one", mutually exclusive vs. independent trap, combinations nCr inside probability sums, one card on permutations nPr), A6.2 (Conditional Probability from a two-way table, Bayes' Theorem taught via a tree of 1,000 accounts first and formula second, prior vs. posterior probability).

- Facts & Proof: from_gemini_ABM_SCRIPT_A09_r1_part2.md, rows cited as [F1]–[F8]. Sums: all 14 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no factorial key).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Probability Rules, Conditional Probability & Bayes' Theorem (IGNOU eGyanKosh Unit 13 & Unit 1 · OpenStax Introductory Statistics 2e §3.2) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing from A08's skewness and kurtosis sheet. Alka (Branch Manager, she) faces a credit risk audit from Regional Credit Head Kalpana (she) as Lucknow expands retail lending through both its own Branch Desk and Direct Selling Agents (DSAs). Dheeraj (Credit Officer, he) works through overlap flags, two-way tables, and the thousand-account Bayes tree; Farooq (Operations Officer, he) handles folder sampling, bulb checks, system alerts, and committee counting. Case study near the end uses fresh faces at Shipra Bank's Gwalior branch: Mukesh (Branch Manager, he), Vandana (Credit Officer, she), and Tarun (Audit Officer, he). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Adding overlapping events without subtracting the overlap P(A and B) — double-counting risk flags (N026–N034); (b) Sampling without replacement shrinking both numerator and denominator on every draw, vs. independent draws with replacement (N040–N048); (c) Mutually exclusive mistaken for independent — opposite in truth: mutually exclusive non-zero events are strongly dependent (N049–N054, tested in Gwalior Case Q2); (d) Flipping the "given" in conditional probability — P(Overdue | Salaried) vs. P(Salaried | Overdue) (N063–N072); (e) Jumping straight into Bayes' formula instead of building a thousand-account tree first (N073–N085); (f) Using permutations when order does not matter, or forgetting how to press nCr on a basic calculator (N086–N098).

- Memory hooks (4, all original to this lesson): (1) "Or adds and trims the twin; And multiplies" (N033); (2) "No replacement shrinks the pot on every pull" (N045); (3) "Mutually exclusive blocks the other; independent ignores the other" (N053); (4) "Given shrinks the room; Bayes builds a thousand-loan tree" (N081).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; board-table sums 15 s; closing recall 8 s.

- Say it right: short forms expanded on first spoken use (DSA = Direct Selling Agent, NPA = Non-Performing Asset, KYC = Know Your Customer, GST = Goods and Services Tax, PAN = Permanent Account Number, ATM = Automated Teller Machine). Zero digits and zero years in spoken lines (all numbers written in words).

- Not in this video: random variables, expected value, Binomial, Poisson, and Normal distributions (taught next in A10–A12).

- Length: ~4,600 spoken words, 122 lines, ~33 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A09_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table (Rows 749–800), double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Lucknow 20-Folder Tray · Overlap Venn & Subtraction Strip · 10-Bulb Shrinking Pot · Lucknow 200-Loan Two-Way Table · 1,000-Account Bayes Tree · Basic Calculator nCr Key Strip.

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Credit Officer Dheeraj closes the skewness and kurtosis sheet from our last class.

> 1 S: title card "What Are the Odds?" · subtitle "CAIIB Advanced Bank Management · Module A · May / June 2027"

N002 · Before filing it away, he checks the homework sum from last time: with a standard deviation of two and a fourth central moment of sixty-four, beta two is sixty-four divided by sixteen, which equals four — higher than three, so that return curve is leptokurtic, tall in the middle with heavy tails.

> 1 N: "Last class check: σ = 2 → σ⁴ = 16 · β₂ = 64 ÷ 16 = 4 (> 3, leptokurtic)"

N003 · Just as Dheeraj shuts that folder, Branch Manager Alka walks in with a fresh note from Regional Credit Head Kalpana: Lucknow's retail book is growing through both the Branch Desk and Direct Selling Agents, or DSAs, and Kalpana wants hard odds — not gut feelings — on default risk, document errors, and which channel is really driving Non-Performing Assets, or NPAs.

> 1 S: Lucknow branch morning huddle · Alka holding Kalpana's credit risk memo

N004 · Step into Lucknow's morning huddle with us, and let us measure the one thing every banker worries about before signing a file: the chance of what happens next.

> 1 C: "Allowed exam calculator: + − × ÷ % √ · 12 digits · no brackets · no factorial key"

N005 · By the time we finish, you will calculate single-event, combined, conditional, and updated loan-risk probabilities on a basic calculator and sidestep every classic exam trap.

> 1 C: "Goal: Classical & Empirical → Or / And / At Least One → Two-Way Table → Bayes Tree → nCr"

## Classical and Empirical Probability

N006 · Alka starts simple. Operations Officer Farooq sets a tray of twenty newly sanctioned loan folders on the table: three housing loans, seven vehicle loans, and ten gold loans.

> 1 S: Lucknow desk tray with 20 loan folders (3 housing, 7 vehicle, 10 gold)

N007 · If an internal auditor walks in blindfolded and pulls one folder at random, what is the chance it turns out to be a gold loan?

> 1 N: "Tray = 20 folders · 3 housing · 7 vehicle · 10 gold"

N008 · Notice the three building blocks already sitting in that tray. Picking one folder blind is the random experiment; all twenty possible folders form the sample space; and pulling a gold loan is the event we care about.

> 1 C: "Experiment = action · Sample space (S) = all outcomes · Event (E) = target outcomes"

N009 · Because every folder has the exact same chance of being picked and no folder can be two loan types at once, we use classical probability: divide the number of favorable outcomes by the total number of equally likely outcomes.

> 1 C: "Classical Probability: P(E) = Favorable outcomes ÷ Total equally likely outcomes"

N010 · On a basic calculator, press ten, divided by, twenty, equals. You get zero point five, or one-half. Half the tray is gold loans.

> 1 B: "10 ÷ 20 = 0.50 (1/2)"

N011 · Every probability lives inside one unbreakable fence: it can never be below zero and never above one. Zero means impossible; one means completely certain; and if you add up the probabilities of every single mutually exclusive outcome in the sample space, the sum must equal exactly one.

> 1 C: "Bounds: 0 ≤ P(E) ≤ 1 · Sum of all simple probabilities = 1"

N012 · Check our tray: three over twenty is zero point one five, seven over twenty is zero point three five, and ten over twenty is zero point five zero. Add them: zero point one five plus zero point three five plus zero point five zero equals exactly one.

> 1 B: "0.15 + 0.35 + 0.50 = 1.00"

N013 · What if you cannot list equally likely outcomes ahead of time — say, you want the chance that a walk-in customer defaults within twelve months? Then you look at past branch records and divide the observed count of defaults by the total number of past loans. That is the empirical, or relative frequency, approach.

> 1 C: "Empirical / Relative Frequency: Observed count ÷ Total trials (from stable past data)"

N014 · In exams, classical probability often shows up with a standard deck of fifty-two playing cards. There are four aces in the deck, so the chance of drawing an ace on one pick is four divided by fifty-two, which simplifies to one over thirteen, or about zero point zero seven six nine.

> 1 B: "Single Ace: 4 ÷ 52 = 1/13 ≈ 0.0769"

N015 · Now try a classic dice problem that has come up in past exams. Two fair six-sided dice are thrown together, giving thirty-six equally likely pairs. What is the probability that the sum of the two numbers is a prime number? Count the pairs that add to two, three, five, seven, or eleven, divide by thirty-six, and reduce the fraction.

> 1 C: "Two dice (36 pairs) · Prime sums: 2, 3, 5, 7, 11 · Find P(prime sum)" · H: 10 s

N016 · Let us count carefully. A sum of two happens one way; three happens two ways; five happens four ways; seven happens six ways; and eleven happens two ways. Remember that one is not prime, and nine is not prime.

> 1 B: "Prime sums: 2(1) + 3(2) + 5(4) + 7(6) + 11(2) = 15 favorable pairs"

N017 · Add those counts: one plus two plus four plus six plus two gives fifteen favorable pairs. Press fifteen, divided by, thirty-six, equals: zero point four one six seven, which simplifies to five over twelve.

> 1 B: "15 ÷ 36 = 5/12 ≈ 0.4167"

N018 · For Alka's branch, the lesson behind classical probability is simple: list every favorable case without missing one, or you will systematically understate the true risk sitting in your book.

> 1 N: "Branch takeaway: Missing even one favorable case distorts risk estimates"

## Adding Probabilities: Either Or, With and Without Overlap

N019 · Next, Dheeraj spreads twenty fresh loan applications across his desk. Eight belong to salaried borrowers, five belong to self-employed borrowers, and seven are pensioner loans. No borrower sits in two buckets at once.

> 1 S: Dheeraj's desk with 20 applications (8 salaried, 5 self-employed, 7 pensioner)

N020 · Alka asks: if I pick one file at random, what is the probability it is either salaried or self-employed?

> 1 N: "P(Salaried or Self-Employed) · No overlap"

N021 · Notice the trigger word: or. Whenever two events cannot happen at the same time — we call them mutually exclusive — the word or means simple addition.

> 1 C: "Mutually exclusive (no overlap): P(A or B) = P(A) + P(B)"

N022 · Press eight plus five, equals thirteen; divided by twenty, equals zero point six five. Sixty-five percent of the desk is either salaried or self-employed.

> 1 B: "(8 + 5) ÷ 20 = 13 ÷ 20 = 0.65"

N023 · Now Alka changes the test, and this is where officers lose marks. Dheeraj pulls one hundred active loan files to audit documentation. Thirty files have a late Know Your Customer, or KYC, update. Twenty files have a missing income proof. And ten files have both problems at the same time.

> 1 S: Audit tray of 100 files · 30 late KYC · 20 missing income · 10 have both

N024 · Farooq jumps in quickly: "Thirty plus twenty is fifty, so half the files have a defect." Alka shakes her head right away.

> 1 N: "Farooq's trap: 30 + 20 = 50 (counts the 10 shared files twice!)"

N025 · Look closely at those ten files that have both late KYC and missing income proof. Farooq counted them once inside the thirty, and counted the exact same ten files a second time inside the twenty.

> 1 G: Venn diagram · Two overlapping circles · Center overlap = 10 glowing

N026 · Whenever two events can happen together — meaning they are not mutually exclusive — you must subtract the overlap once. That is the general addition rule: probability of A or B equals probability of A, plus probability of B, minus probability of A and B.

> 1 C: "General Addition Rule: P(A or B) = P(A) + P(B) − P(A and B)"

N027 · Let us key it in on our basic calculator. Press thirty, plus twenty, minus ten, equals forty. Now press divided by one hundred, equals zero point four zero. Forty percent of the files have at least one defect, not fifty percent.

> 1 B: "30 + 20 − 10 = 40 · 40 ÷ 100 = 0.40 (40%)"

N028 · Your turn on the calculator. At Lucknow branch, out of fifty small-business loans, twenty have delayed Goods and Services Tax, or GST, filings, fifteen have high credit-card utilization, and five have both flags. What is the probability a randomly picked loan has at least one of these two flags?

> 1 C: "50 loans · 20 delayed GST · 15 high card use · 5 both · Find P(GST or Card)" · H: 10 s

N029 · Key it in: twenty plus fifteen minus five equals thirty. Then thirty divided by fifty equals zero point six zero, or sixty percent. If you forgot to subtract the five overlapping loans, you would get zero point seven zero — overstated by ten full percentage points.

> 1 B: "(20 + 15 − 5) ÷ 50 = 30 ÷ 50 = 0.60"

N030 · For a branch manager, subtracting the overlap prevents double-counting troubled borrowers and keeps compliance reports accurate.

> 1 N: "Branch takeaway: Subtract overlap so you never double-count risky accounts"

## Multiplying Probabilities: Independent, Dependent, and the Classic Trap

N031 · Now Farooq moves from the word or to the word and. Before a retail loan is cleared at Lucknow, it passes two completely separate digital checks: an automated Permanent Account Number, or PAN, verification with a ninety percent pass rate, and an independent credit bureau score check with an eighty percent pass rate.

> 1 S: Two separate check lanes · PAN check 90% · Bureau check 80%

N032 · Because whether the PAN server clears a file has zero effect on whether the bureau score clears it, these two events are independent.

> 1 C: "Independent events: Knowing A occurred does not change P(B)"

N033 · Hold this memory hook close: Or adds and trims the twin; And multiplies. For two independent events, the probability of A and B happening together is simply probability of A times probability of B.

> 1 C: "Hook: Or adds and trims the twin; And multiplies · P(A and B) = P(A) × P(B)"

N034 · On your basic calculator, press zero point nine zero, times, zero point eight zero, equals zero point seven two. Seventy-two percent of applications pass both checks cleanly.

> 1 B: "0.90 × 0.80 = 0.72 (72%)"

N035 · The exact same rule solves a classic dice question: throw two fair dice, what is the chance of getting a three on both? The first die does not influence the second, so multiply one-sixth times one-sixth to get one over thirty-six.

> 1 B: "Both dice show 3: (1/6) × (1/6) = 1/36"

N036 · Now watch what changes when we remove the safety net of replacement. Farooq opens a storeroom box of ten branch inspection bulbs: four are working and six are defective. He picks three bulbs one after another to fit into three lamps, without putting any bulb back. This exact setup has come up in past exams.

> 1 S: Box of 10 bulbs (4 working, 6 defective) · Picking 3 without replacement

N037 · Think step by step. On the first pick, four out of ten bulbs work, so the chance is four over ten.

> 1 B: "1st bulb working: 4 / 10"

N038 · Because Farooq keeps that working bulb in his hand and does not replace it, only nine bulbs remain in the box, and only three of them are working. So the second pick has a chance of three over nine.

> 1 B: "2nd bulb working: 3 / 9 (pot shrank!)"

N039 · For the third pick, only eight bulbs remain, and only two of them are working. So the third pick has a chance of two over eight. These draws are dependent because each pick changes the pool for the next pick.

> 1 C: "Without replacement = Dependent events · Both top and bottom shrink"

N040 · Let us multiply on a basic calculator without brackets. First multiply the numerators: four times three times two equals twenty-four. Jot down twenty-four. Now multiply the denominators: ten times nine times eight equals seven hundred and twenty. Finally press twenty-four, divided by, seven hundred and twenty, equals zero point zero three three three, which is one over thirty.

> 1 B: "(4 × 3 × 2) ÷ (10 × 9 × 8) = 24 ÷ 720 = 1/30 ≈ 0.0333"

N041 · Keep that second memory hook handy: No replacement shrinks the pot on every pull.

> 1 C: "Hook: No replacement shrinks the pot on every pull"

N042 · Now try a past-exam card sum yourself. Two cards are drawn one after another without replacement from a standard deck of fifty-two cards. Remember there are four aces in the deck. What is the probability that both cards are aces?

> 1 C: "52 cards · 4 aces · Draw 2 without replacement · Find P(both aces)" · H: 10 s

N043 · Check your key presses. First ace: four over fifty-two. Second ace without replacement: three over fifty-one. Multiply the tops: four times three equals twelve. Multiply the bottoms: fifty-two times fifty-one equals two thousand six hundred and fifty-two. Divide twelve by two thousand six hundred and fifty-two: zero point zero zero four five, which simplifies to one over two hundred and twenty-one.

> 1 B: "(4 × 3) ÷ (52 × 51) = 12 ÷ 2652 = 1/221 ≈ 0.0045"

N044 · For Lucknow's audit team, sampling without replacement matters whenever a batch is small: every clean file you pull out leaves a slightly higher share of defective files behind in the remaining pile.

> 1 N: "Branch takeaway: In small audit batches, each draw alters the odds of the next"

N045 · Before we leave this chapter, let us defuse one notorious mix-up. Many officers assume that mutually exclusive events and independent events mean the same thing. They are exact opposites.

> 1 C: "Trap Alert: Mutually Exclusive ≠ Independent"

N046 · Picture a single loan account at Lucknow. It cannot be classified as Standard and Loss at the exact same moment — those two classifications are mutually exclusive.

> 1 N: "Same loan: Standard vs. Loss → Cannot happen together (Mutually Exclusive)"

N047 · Now ask yourself: if I tell you that a loan is already classified as Standard, what just happened to the probability that it is a Loss asset? It dropped straight to zero! Knowing one happened completely changed the probability of the other.

> 1 G: "If P(A) > 0 and P(B) > 0 and mutually exclusive → P(B | A) = 0 ≠ P(B) → DEPENDENT!"

N048 · That means two mutually exclusive events with non-zero probabilities can never be independent — they are strongly dependent. Keep that distinction sharp with our third hook: Mutually exclusive blocks the other; independent ignores the other.

> 1 C: "Hook: Mutually exclusive blocks the other; independent ignores the other"

## The At-Least-One Shortcut: Complement Rule

N049 · Around noon, Farooq raises a fresh operations headache. Lucknow relies on three independent server alerts during the week, and each alert has a twenty percent chance of firing on its own. Alka asks: what is the probability that at least one alert fires this week?

> 1 S: Three independent server alert lights · Each has 20% chance of firing

N050 · If Dheeraj tries to add up "only the first fires, or only the second, or only the third, or two of them, or all three," that is seven separate combinations — slow and begging for an arithmetic slip.

> 1 N: "Direct way = 7 cases (slow) · Shortcut = 1 − P(none)"

N051 · Instead, flip the question upside down using the complement rule. The exact opposite of "at least one fires" is "none of them fire." Since an event and its complement always add up to one, probability of at least one equals one minus probability of none.

> 1 C: "Complement Rule: P(at least one) = 1 − P(none)"

N052 · Watch how fast this is on a basic calculator. If an alert has a zero point two zero chance of firing, it has a zero point eight zero chance of staying silent. Since the three alerts are independent, the chance that all three stay silent is zero point eight zero times zero point eight zero times zero point eight zero.

> 1 B: "P(none) = 0.80 × 0.80 × 0.80 = 0.512"

N053 · Now subtract from one: press one, minus, zero point five one two, equals zero point four eight eight. There is a forty-eight point eight percent chance that at least one alert fires.

> 1 B: "P(at least one) = 1 − 0.512 = 0.488 (48.8%)"

N054 · Try one yourself. Two independent credit-scoring gateways each have a ten percent chance of going offline during peak afternoon hours. What is the probability that at least one gateway goes offline?

> 1 C: "2 independent gateways · 10% offline each · Find P(at least one offline)" · H: 10 s

N055 · Each gateway stays online with probability zero point nine zero. Both stay online with probability zero point nine zero times zero point nine zero, which is zero point eight one. Subtract from one: one minus zero point eight one equals zero point one nine, or nineteen percent.

> 1 B: "1 − (0.90 × 0.90) = 1 − 0.81 = 0.19 (19%)"

N056 · Notice the practical branch lesson: even a modest ten percent failure rate on individual systems nearly doubles to nineteen percent across just two gateways — which is why banks build redundancy.

> 1 N: "Branch takeaway: Small individual failure odds compound fast across systems"

## Conditional Probability from a Two-Way Table

N057 · Now Kalpana's review email arrives with Lucknow's quarterly loan-review table — two hundred active retail loans split into two borrower types and two payment statuses. The table is up on the board now.

> 1 S: Lucknow 200-Loan Two-Way Table on board: Salaried (108 On-Time, 12 Overdue, Total 120) · Self-Employed (62 On-Time, 18 Overdue, Total 80) · Totals (170 On-Time, 30 Overdue, Grand Total 200)

N058 · Read the totals calmly: one hundred and twenty loans are salaried — one hundred and eight on-time and twelve overdue. Eighty loans are self-employed — sixty-two on-time and eighteen overdue. Overall, thirty out of two hundred loans are overdue, which is fifteen percent.

> 1 B: "Overall overdue rate: 30 ÷ 200 = 0.15 (15%)"

N059 · Now Kalpana asks a narrower question: given that a borrower is self-employed, what is the probability the loan is overdue?

> 1 N: "Find P(Overdue | Self-Employed)"

N060 · That single word — given — changes everything. In conditional probability, written as probability of B given A, the sample space shrinks down to event A alone. You throw away every row that does not match the condition.

> 1 C: "Conditional Probability: P(B | A) = P(A and B) ÷ P(A) · Sample space shrinks to A"

N061 · Because we are given that the borrower is self-employed, our universe shrinks from two hundred loans down to just the eighty self-employed loans. Out of those eighty, eighteen are overdue.

> 1 G: Self-Employed row highlighted · 18 overdue out of 80 total

N062 · Press eighteen, divided by, eighty, equals zero point two two five, or twenty-two point five percent. Notice how much higher that is than the fifteen percent branch average!

> 1 B: "P(Overdue | Self-Employed) = 18 ÷ 80 = 0.225 (22.5%)"

N063 · Now watch the reverse question, and do not flip the given! The table is still on the board. Out of the thirty overdue loans in total, twelve are salaried and eighteen are self-employed. Given that a loan is already overdue, what is the probability it belongs to a salaried borrower?

> 1 C: "Board table: 30 Overdue total (12 Salaried, 18 Self-Employed) · Find P(Salaried | Overdue)" · H: 10 s

N064 · Here the given condition is Overdue, so your universe shrinks to the thirty overdue loans — not the one hundred and twenty salaried loans. Press twelve, divided by, thirty, equals zero point four zero, or forty percent.

> 1 B: "P(Salaried | Overdue) = 12 ÷ 30 = 0.40 (40%)"

N065 · Pause and compare two numbers that officers constantly confuse. The chance a salaried loan turns overdue is twelve divided by one hundred and twenty, which is ten percent. The chance an overdue loan belongs to a salaried borrower is twelve divided by thirty, which is forty percent. Flipping the given changes the denominator completely.

> 1 C: "Never flip the given: P(Overdue | Salaried) = 12/120 = 10% ≠ P(Salaried | Overdue) = 12/30 = 40%"

N066 · For Dheeraj's recovery team, conditional probability tells them where to spend their phone calls first: self-employed loans carry more than double the overdue rate of salaried loans.

> 1 N: "Branch takeaway: Conditional rates expose hidden pockets of high risk"

## Bayes' Theorem: Build a Thousand-Account Tree First

N067 · Now comes Kalpana's headline question for Lucknow, and this is the heart of conditional probability in banking. Sixty percent of Lucknow's personal loans are sourced by the Branch Desk, where two percent turn into Non-Performing Assets. The other forty percent are sourced by Direct Selling Agents, where five percent turn into Non-Performing Assets.

> 1 S: Lucknow sourcing split · Branch Desk 60% (2% NPA) · DSA 40% (5% NPA)

N068 · A random personal loan at Lucknow has just turned NPA. Kalpana asks Alka: what is the probability that this bad loan came from a Direct Selling Agent?

> 1 N: "Given NPA → Find P(DSA | NPA)"

N069 · Do not panic and reach for a scary wall of symbols! Instead, pretend Lucknow has exactly one thousand personal loans, and draw a simple two-branch tree.

> 1 M: "Tree of 1,000 Loans: Root = 1,000"

N070 · First split by channel. Sixty percent of one thousand is six hundred loans from the Branch Desk. Forty percent of one thousand is four hundred loans from Direct Selling Agents.

> 1 M: "Branch Desk: 600 loans · DSA: 400 loans"

N071 · Now apply each channel's NPA rate. On the Branch Desk side, two percent of six hundred loans turn NPA: press six hundred, times, zero point zero two, equals twelve NPAs.

> 1 B: "Branch Desk NPAs: 600 × 0.02 = 12"

N072 · On the Direct Selling Agent side, five percent of four hundred loans turn NPA: press four hundred, times, zero point zero five, equals twenty NPAs.

> 1 B: "DSA NPAs: 400 × 0.05 = 20"

N073 · Now put all the bad loans into one basket. Total NPAs across Lucknow equal twelve plus twenty, which is thirty-two bad loans.

> 1 B: "Total NPAs = 12 + 20 = 32"

N074 · Out of those thirty-two bad loans, twenty came from Direct Selling Agents. Press twenty, divided by, thirty-two, equals zero point six two five — sixty-two point five percent!

> 1 B: "P(DSA | NPA) = 20 ÷ 32 = 0.625 (62.5%)"

N075 · Look at what just happened without memorizing a single Greek letter. You just applied Bayes' Theorem, named after Thomas Bayes. Before you saw the NPA flag, your prior probability that a random loan came from a DSA was forty percent. After seeing the new evidence — that the loan turned NPA — Bayes' Theorem updated your estimate to a posterior probability of sixty-two point five percent.

> 1 C: "Bayes' Theorem: Prior P(DSA) = 40% + Evidence (NPA) → Posterior P(DSA | NPA) = 62.5%"

N076 · If you ever want the formal equation, it is the exact same arithmetic written in decimals: numerator zero point four zero times zero point zero five, divided by the sum of zero point six zero times zero point zero two plus zero point four zero times zero point zero five. Both routes give zero point six two five.

> 1 C: "Bayes Formula: P(D|NPA) = [P(D)·P(NPA|D)] ÷ [P(B)·P(NPA|B) + P(D)·P(NPA|D)]"

N077 · Remember our fourth memory hook: Given shrinks the room; Bayes builds a thousand-loan tree.

> 1 C: "Hook: Given shrinks the room; Bayes builds a thousand-loan tree"

N078 · Your turn with the thousand-loan tree, and the four numbers are on the board. Next quarter, suppose Branch Desk originates fifty percent of loans with a four percent NPA rate, and Direct Selling Agents originate fifty percent with a six percent NPA rate. If a loan turns NPA, what is the probability it came from a Direct Selling Agent?

> 1 C: "Board: 1,000 loans · Branch 50% (4% NPA) · DSA 50% (6% NPA) · Find P(DSA | NPA)" · H: 15 s

N079 · Walk the tree. Branch Desk has five hundred loans; four percent of five hundred is twenty NPAs. Direct Selling Agents have five hundred loans; six percent of five hundred is thirty NPAs. Total NPAs equal twenty plus thirty, which is fifty. Now press thirty, divided by, fifty, equals zero point six zero — sixty percent.

> 1 B: "Branch = 20 · DSA = 30 · Total = 50 · 30 ÷ 50 = 0.60 (60%)"

N080 · Notice the management takeaway for Alka: even when Direct Selling Agents bring in fewer loans than the Branch Desk, a higher default rate makes them the biggest source of NPAs — so tightening DSA underwriting pays off faster than tightening branch walk-ins.

> 1 N: "Branch takeaway: High default rates turn a smaller channel into the main NPA source"

## Counting with Combinations Inside Probability, Plus Permutations

N081 · Before the meeting ends, Alka has one practical staffing task: she must pick a three-officer credit committee out of seven eligible officers at Lucknow. Order does not matter — picking Alka, Dheeraj, and Farooq creates the exact same committee as picking Farooq, Alka, and Dheeraj. This exact group-selection question has come up in past exams.

> 1 S: 7 eligible officers · Picking a 3-officer committee (order does not matter)

N082 · Whenever you pick a group and order does not matter, you use combinations, written n C r. Your basic exam calculator has no factorial key, so use the simple step-down shortcut.

> 1 C: "Combinations (order ignored): nCr = (r steps down from n) ÷ (r steps down to 1)"

N083 · For seven C three, the top multiplies three steps down from seven: seven times six times five equals two hundred and ten. The bottom multiplies three steps down from three: three times two times one equals six. Press two hundred and ten, divided by, six, equals thirty-five distinct committees.

> 1 B: "7C3 = (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = 35 ways"

N084 · What if order actually mattered — say, Alka is appointing a Chair, a Secretary, and a Treasurer from those same seven officers? Now swapping two names creates a different result. That is a permutation, written n P r, and you stop after multiplying the top — no dividing out the order. Seven times six times five equals two hundred and ten arrangements.

> 1 C: "Permutations (order matters): nPr = r steps down from n · 7P3 = 7 × 6 × 5 = 210"

N085 · In probability exams, combinations shine when you pick two or more items at once without replacement. Here is a favorite past-exam question: two cards are drawn at random from a standard deck of fifty-two cards. What is the probability that exactly one card is an ace?

> 1 C: "52 cards (4 aces, 48 non-aces) · Draw 2 · Find P(exactly 1 ace)"

N086 · Do it cleanly in three basic-calculator steps. First, total ways to pick any two cards from fifty-two is fifty-two C two: press fifty-two, times fifty-one, divided by two, equals one thousand three hundred and twenty-six.

> 1 B: "Total pairs (52C2): 52 × 51 ÷ 2 = 1,326"

N087 · Second, favorable ways to pick one ace from four aces and one non-ace from forty-eight non-aces: four C one is four, and forty-eight C one is forty-eight. Multiply four times forty-eight to get one hundred and ninety-two.

> 1 B: "Favorable (4C1 × 48C1): 4 × 48 = 192"

N088 · Third, divide favorable by total: press one hundred and ninety-two, divided by, one thousand three hundred and twenty-six, equals zero point one four four eight. Divide top and bottom by six and you get the exact fraction thirty-two over two hundred and twenty-one.

> 1 B: "192 ÷ 1326 = 32/221 ≈ 0.1448"

N089 · Try a short branch combination sum yourself. From a folder of six loan files — two gold loans and four housing loans — an auditor picks two files at random. Using combinations on your calculator, what is the probability that both picked files are gold loans?

> 1 C: "6 files (2 gold, 4 housing) · Pick 2 · Find P(both gold)" · H: 10 s

N090 · Total pairs is six C two: six times five divided by two equals fifteen. Favorable pairs is two C two: there is only one way to pick both gold loans. Divide one by fifteen: zero point zero six six seven, or one over fifteen. Notice that multiplying without replacement — two over six times one over five — gives two over thirty, which is the exact same one over fifteen!

> 1 B: "Total 6C2 = 15 · Favorable 2C2 = 1 · P = 1/15 ≈ 0.0667"

N091 · For Alka's branch, combinations keep committee selection and multi-file audit sampling honest without needing any advanced calculator keys.

> 1 N: "Branch takeaway: Basic calculator step-down handles every nCr audit sum"

## Case Study: Shipra Bank, Gwalior Branch

N092 · Now let us leave Lucknow for a moment and test every tool on a fresh branch. Welcome to Shipra Bank's Gwalior branch, where Branch Manager Mukesh, Credit Officer Vandana, and Audit Officer Tarun are preparing for a regional risk inspection.

> 1 S: Shipra Bank, Gwalior branch · Mukesh, Vandana and Tarun reviewing inspection sheets

N093 · All figures for Gwalior sit cleanly on the board. First, out of one thousand retail loans at Gwalior, the Branch Counter originated seven hundred loans, of which fourteen turned NPA, a two percent rate. The Digital App originated three hundred loans, of which twenty-one turned NPA, a seven percent rate.

> 1 C: "Gwalior 1,000 Loans: Branch Counter 700 (14 NPA, 2%) · Digital App 300 (21 NPA, 7%) · Total NPA = 35"

N094 · Second, Vandana audited one hundred new files: twenty-five have an address mismatch, fifteen have missing nominee details, and five have both errors. Third, Tarun is picking a two-officer inspection pair from five officers — two senior and three junior. Let us walk through five exam-style questions.

> 1 C: "100 Audit Files: 25 address · 15 nominee · 5 both | Team: 5 officers (2 senior, 3 junior)"

N095 · Question one. From Vandana's one hundred audited files — twenty-five with address mismatch, fifteen with missing nominee, and five with both — what is the probability a randomly chosen file has at least one of these two errors?

> 1 C: "Case Q1: 100 files · 25 address · 15 nominee · 5 both · Find P(address or nominee)" · H: 10 s

N096 · Add twenty-five plus fifteen to get forty, then subtract the five overlapping files to get thirty-five. Divide by one hundred: zero point three five, or thirty-five percent. Do not mix it up with zero point four zero, which forgets to subtract the five files counted twice.

> 1 B: "Q1 Answer: (25 + 15 − 5) ÷ 100 = 0.35 · Avoid 0.40 (double-counted overlap)"

N097 · Question two. Mukesh looks at Gwalior's two channels and says: "Because a loan cannot be originated by both the Branch Counter and the Digital App at the same time, those two channel events must be independent." Is Mukesh right or wrong, and why?

> 1 C: "Case Q2: Branch Counter vs. Digital App (cannot occur together) · Independent? Right or Wrong?" · H: 7 s

N098 · Mukesh is wrong. Because a loan cannot come from both channels, the two events are mutually exclusive — which makes them strongly dependent, since knowing a loan came from the Branch Counter forces its Digital App probability straight to zero. The near miss is agreeing with Mukesh by confusing "mutually exclusive" with "independent."

> 1 B: "Q2 Answer: Wrong — Mutually exclusive non-zero events are DEPENDENT"

N099 · Question three. A randomly selected Gwalior loan has turned NPA. Using the board's thousand-loan counts — fourteen NPAs from Branch Counter and twenty-one NPAs from the Digital App — what is the probability this NPA came from the Digital App?

> 1 C: "Case Q3: Board NPAs = 14 Branch + 21 App = 35 · Find P(Digital App | NPA)" · H: 10 s

N100 · Total NPAs equal fourteen plus twenty-one, which is thirty-five. Press twenty-one, divided by, thirty-five, equals zero point six zero, or sixty percent. Many pick zero point zero seven, which is the forward rate of NPA given the App, or zero point three zero, which is only the App's prior share of all loans.

> 1 B: "Q3 Answer: 21 ÷ 35 = 0.60 (60%) · Not 0.07 (forward rate) or 0.30 (prior)"

N101 · Question four. Shipra Bank runs three independent Automated Teller Machines, or ATMs, in Gwalior. On salary day, each machine has a ten percent chance of going down and a ninety percent chance of staying up. What is the probability that at least one ATM goes down?

> 1 C: "Case Q4: 3 independent ATMs · 10% down (90% up) each · Find P(at least one down)" · H: 10 s

N102 · Use the complement rule. The chance all three stay up is zero point nine zero times zero point nine zero times zero point nine zero, which equals zero point seven two nine. Subtract from one: one minus zero point seven two nine equals zero point two seven one, or twenty-seven point one percent. Watch out for zero point three zero — adding ten percent three times ignores the overlap when multiple machines fail together.

> 1 B: "Q4 Answer: 1 − (0.90 × 0.90 × 0.90) = 1 − 0.729 = 0.271 (27.1%)"

N103 · Question five. Tarun randomly picks two officers from his five-officer team — two senior and three junior — to inspect a vault. Using combinations, what is the probability the pair has one senior and one junior officer?

> 1 C: "Case Q5: 5 officers (2 senior, 3 junior) · Pick 2 · Find P(1 senior and 1 junior)" · H: 10 s

N104 · Total pairs is five C two: five times four divided by two equals ten. Favorable pairs is two C one times three C one: two times three equals six. Divide six by ten: zero point six zero, or sixty percent. A common slip is dividing six by twenty — using permutations five P two when committee order does not matter.

> 1 B: "Q5 Answer: (2 × 3) ÷ (5 × 4 ÷ 2) = 6 ÷ 10 = 0.60 (60%)"

## Rapid-Fire Past-Exam Round

N105 · Let us sharpen six quick points we have not quizzed yet — all straight from exam patterns.

> 1 C: "Rapid-Fire Round · 6 Quick Exam Checks"

N106 · One. A junior clerk calculates a loan-recovery probability of one point two five on a spreadsheet. Can that number ever be valid?

> 1 C: "RF 1: Can P(E) = 1.25 ever be valid?" · H: 5 s

N107 · No — every probability must lie between zero and one inclusive, so any figure above one or below zero signals an arithmetic error.

> 1 B: "RF 1 Answer: No · 0 ≤ P(E) ≤ 1 always"

N108 · Two. Out of ten spare lamps in a branch storeroom, three are ready to use. Pick one lamp at random — what is the probability it works?

> 1 C: "RF 2: 10 lamps · 3 working · Pick 1 · Find P(working)" · H: 5 s

N109 · Three divided by ten equals zero point three zero.

> 1 B: "RF 2 Answer: 3 ÷ 10 = 0.30"

N110 · Three. During a training drill, an auditor rolls a die thirty times and sees the number four appear six times. What is the empirical relative frequency of rolling a four?

> 1 C: "RF 3: 30 rolls · Four appears 6 times · Find relative frequency" · H: 5 s

N111 · Six divided by thirty equals zero point two zero, or one-fifth.

> 1 B: "RF 3 Answer: 6 ÷ 30 = 0.20 (1/5)"

N112 · Four. A regional office appoints a President and a Vice President from six managers, so order matters. Should you use permutations or combinations, and how many ways are possible?

> 1 C: "RF 4: President & Vice President from 6 managers · Permutations or Combinations? How many?" · H: 7 s

N113 · Permutations, because the two posts are distinct; six times five equals thirty arrangements.

> 1 B: "RF 4 Answer: Permutations · 6P2 = 6 × 5 = 30 ways"

N114 · Five. A box holds ten bulbs: four working and six defective. Each day three bulbs are tested, any defective ones found are replaced with working bulbs, and all are returned. Under the best case, how many bulbs are working after four consecutive days?

> 1 C: "RF 5: 10 bulbs (4 working, 6 defective) · Test 3/day & replace defective · Best case after 4 days?" · H: 7 s

N115 · All ten bulbs. In the best case, day one catches three defective bulbs and replaces them, bringing working bulbs to seven; day two replaces the remaining three defective bulbs, reaching ten; and days three and four stay at ten.

> 1 B: "RF 5 Answer: 10 working bulbs (Day 1 → 7, Day 2 → 10, Days 3–4 → 10)"

N116 · Six. Before checking any default alert, a bank starts with a forty percent estimate that a file came from an agent. After observing an NPA flag, Bayes' Theorem updates that estimate to sixty-two point five percent. What are the two technical names for forty percent and sixty-two point five percent?

> 1 C: "RF 6: 40% (before evidence) vs. 62.5% (after evidence) · Name both probabilities" · H: 7 s

N117 · Prior probability before the new evidence, and posterior probability after updating with the new evidence.

> 1 B: "RF 6 Answer: Prior probability (40%) · Posterior probability (62.5%)"

## Close

N118 · Before we close Lucknow's audit file, take a quiet breath and recall the four core rules we put to work today.

> 1 C: "Final Recall: Name the 4 core rules from today's class" · H: 8 s

N119 · Those four rules are the Addition Rule for either-or, the Multiplication Rule for and, the Complement Rule for at least one, and Bayes' Theorem for updating odds with a thousand-account tree.

> 1 B: "1. Addition Rule · 2. Multiplication Rule · 3. Complement Rule · 4. Bayes' Theorem"

N120 · Here is one small habit to try at your desk this week: the next time a monthly NPA report splits bad loans across two channels, sketch a quick thousand-account tree on scrap paper before assuming the biggest volume channel is the real culprit.

> 1 N: "Desk habit: Sketch a 1,000-account tree on your next channel-wise NPA sheet"

N121 · Today we measured the chance of one event at a time; next class, Alka asks what Gomti Bank can expect on average across hundreds of loans — moving from single chances into random variables, expected value, and probability distributions.

> 1 C: "Next class (A10): Random Variables, Expected Value & Probability Distributions"

N122 · Fold away Lucknow's thousand-account tree, and I will meet you back at the desk when single chances turn into expected rupees.

> 1 S: Closing card · "CAIIB ABM · Module A · Probability Rules, Conditional Probability & Bayes' Theorem"
