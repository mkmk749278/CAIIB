# A15 · "Lopsided Loans, Smooth Averages: Central Limit Theorem and Small Populations" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (through 23 Dec 2026) + model_script_B05.md + model_script_A02.md + model_script_A05.md + A_status.md + gemini_ABM_PLAN_A_r1_part2.md §A15

- Plan: gemini_ABM_PLAN_A_r1_part2.md §A15 + A_status.md + bank.csv A2.3–A2.6 (and mis-tagged A1.4, A2.2, A3.4, A4.2, A4.4, A7.1 CLT/FPC rows). Course order: A14 → A15 → A16.

- Syllabus: A2.3 (Sampling from Normal Populations — sampling distribution of the sample mean is exact normal for any sample size n), A2.4 (Sampling from Non-Normal Populations — skewed populations need large samples), A2.5 (Central Limit Theorem — for n ≥ 30, distribution of sample means is approximately normal with mean μ and Standard Error σ ÷ √n regardless of population shape), A2.6 (Finite Population Multiplier — √((N − n) ÷ (N − 1)), applied only when sampling without replacement from a finite population and n ÷ N > 5%).

- Facts & Proof: from_gemini_ABM_SCRIPT_A15_r1_part2.md, rows cited as [F1]–[F6]. Sums: every numerical problem verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, twelve digits, no brackets, no x² key).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Central Limit Theorem & Finite Population Multiplier (OpenStax Introductory Business Statistics 2e §7.1 · Univ. of Richmond BS L6 · UCLA OARC Survey Stats) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing from A14. Alka (Branch Manager, she), Dheeraj (Credit Officer, he), Farooq (Operations Officer, he), and Regional Credit Head Kalpana (she) examine a right-skewed personal-loan portfolio (mean ₹18 lakh, SD ₹12 lakh): why may the officer still use the bell curve for the average of 36 files, and what changes when Farooq audits a small finite corporate desk of 100 accounts? Case study near the end uses fresh faces at Palar Bank, Vellore: Senthil (Branch Manager), Malathi (Credit Analyst), and Kannan (Audit Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Thinking large n turns individual skewed loans into a bell curve — single loans stay lopsided forever; only the distribution of sample averages turns into a bell (N014–N017, Case Q4); (b) Thinking n ≥ 30 applies even when the population is already normal, or falling for the past-exam decoy claiming the threshold is 50 instead of 30 (N018–N022, Exam Round Q1, Exam Round Q3); (c) Forgetting the square root on the Finite Population Multiplier — (N − n) ÷ (N − 1) adjusts variance, while Standard Error needs √((N − n) ÷ (N − 1)) (N050–N054); (d) Applying FPC when sampling with replacement or when n ÷ N ≤ 5% (N055–N058, Case Q5).

- Memory hooks (4, all original to this lesson): (1) "Single loans stay lopsided; only their averages grow a bell" (N016); (2) "Normal parent, any size; skewed parent, thirty or more — never fifty" (N022); (3) "Root the ratio, shrink the error" (N053); (4) "Without replacement and over five per cent — both keys must turn" (N058).

- Holds: single-item checks 5 s; two-part checks 7 s; standard sums 10 s; multi-step sums (>3 calculator steps) 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (CLT, FPC, SE, MSME); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: Point and interval estimation (A16–A17); t-distribution for unknown population standard deviation (A17); hypothesis testing (A18–A19).

- Length: ~4,020 spoken words, 109 lines, ~31 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A15_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, every sum worked twice, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Lopsided Loan Book vs Smooth Sample-Mean Bell · Normal vs Non-Normal Decision Card · Finite Population Multiplier Formula & Two-Key Gate · Six-Row Summary Board.

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj closes last class's notebook with a quick check on the homework: when a sample of twenty-five accounts gives a Standard Error of six lakh rupees, cutting that Standard Error down to two lakh means dividing it by three, so we multiply the sample size by three squared, which is nine.

> 1 S: Lucknow credit desk; Dheeraj closes A14 notebook · N: "A14 HW: SE 6L → 2L (÷ 3) ⇒ n = 25 × 3² = 225"

N002 · Twenty-five times nine gives two hundred twenty-five accounts, and you can verify it in two seconds: population standard deviation was six times five, or thirty lakh, and thirty divided by the square root of two hundred twenty-five is thirty divided by fifteen, which lands cleanly back on two lakh.

> 1 N: "Check: σ = 6 × √25 = 30L · 30 ÷ √225 = 30 ÷ 15 = 2L"

N003 · Good to have your pen and basic calculator ready beside Lucknow's credit ledger today.

> 1 C: "CAIIB Advanced Bank Management · Module A · Central Limit Theorem & Finite Population Multiplier (OpenStax Introductory Business Statistics 2e §7.1 · Univ. of Richmond BS L6 · UCLA OARC Survey Stats) · May / June 2027"

N004 · Right as Dheeraj shuts that sheet, Branch Manager Alka spreads a printed histogram of the branch's personal-loan book across the table, and it looks nothing like a tidy bell curve.

> 1 S: Alka lays a right-skewed personal-loan chart on the desk; Dheeraj and Farooq lean in

N005 · Hundreds of small two-lakh and five-lakh loans crowd the left side, while a long, thin tail of big forty-lakh and sixty-lakh loans stretches far out to the right.

> 1 M: Lopsided Loan Book (right-skewed histogram peaking left, long right tail)

N006 · Yet Regional Credit Head Kalpana has just asked Alka to pull thirty-six random loans from the regional pool and use the standard normal table to judge whether the sample average looks unusually high.

> 1 N: "Kalpana's ask: sample n = 36 loans → use normal Z-table on the sample average"

N007 · Dheeraj frowns and asks the exact question that opens today's class: the loan book is visibly lopsided, so why on earth may an officer still use the bell curve for the average of thirty-six files?

> 1 G: "The loan book is lopsided. Why may we still use the bell curve for the average of 36 files?"

N008 · And right behind Dheeraj's question sits a second one from Operations Officer Farooq: what happens when you are not pulling from a huge regional pool at all, but inspecting a big slice of a small hundred-account desk without putting files back?

> 1 S: Farooq holds up a slim folder of 100 corporate accounts · N: "Q1: Lopsided book → CLT · Q2: Small finite pool → FPC"

N009 · Those two questions are the entire heart of today's lesson: the Central Limit Theorem for sample averages, and the Finite Population Multiplier for small finite populations.

> 1 C: "Today's 2 Pillars: 1. Central Limit Theorem (CLT) · 2. Finite Population Multiplier (FPC)"

## Pillar 1: Sampling from Normal vs Non-Normal Populations & the Central Limit Theorem

N010 · Let us start by clearing the deck on the symbols we will speak and write for the next half hour, so every letter feels like an old friend.

> 1 B: Symbol key on board: μ = population mean · σ = population SD · x̄ = sample mean · n = sample size · N = population size · SE = Standard Error

N011 · Small Greek letter mu stands for the true population mean, small Greek letter sigma stands for the population standard deviation, x-bar stands for the sample mean, small n is the sample size, capital N is the total population size, and SE stands for Standard Error — the standard deviation of sample means.

> 1 G: Highlight each symbol as spoken: μ, σ, x̄, n, N, SE

N012 · Now watch what happens inside Gomti Bank's lopsided personal-loan book when we look at individual loans versus averages of thirty-six loans.

> 1 M: Split screen — Left: Right-skewed population of single loans (μ = ₹18L, σ = ₹12L) · Right: Blank sampling axis for x̄

N013 · Suppose across the whole regional pool of four thousand personal loans, the true average loan is eighteen lakh rupees, and the population standard deviation is twelve lakh rupees, even though the individual loans are heavily skewed to the right.

> 1 N: "Regional pool: N = 4,000 · μ = ₹18L · σ = ₹12L (right-skewed)"

N014 · If you pick one single loan at random, that single loan still comes from the lopsided pile; pulling thirty-six loans does not magically smooth out the individual loan sizes sitting in the branch files.

> 1 G: Left panel stays right-skewed · N: "Single loans NEVER turn normal!"

N015 · What turns smooth is the average of each batch of thirty-six loans: one officer pulls thirty-six files and gets an average of nineteen lakh, another pulls thirty-six files and gets seventeen point five lakh, a third gets eighteen point two lakh, because each batch blends many small loans with an occasional big one.

> 1 M: Right panel builds a smooth, symmetric bell curve of sample means x̄ centred at ₹18L

N016 · Lock this first memory hook into your head right now: single loans stay lopsided; only their averages grow a bell.

> 1 C: "Hook 1: Single loans stay lopsided; only their averages grow a bell."

N017 · That smoothing miracle has a formal name in statistics: the Central Limit Theorem, or CLT for short.

> 1 N: "Central Limit Theorem (CLT)"

N018 · The Central Limit Theorem says that regardless of the shape of the underlying population — right-skewed, left-skewed, flat, or jagged — as long as the sample size small n is large enough, the sampling distribution of the sample mean x-bar will be approximately normal.

> 1 N: "CLT: Any population shape + large enough n ⇒ sampling distribution of x̄ ≈ Normal"

N019 · Its centre is the exact population mean mu, and its spread is the Standard Error, which equals population standard deviation sigma divided by the square root of sample size n.

> 1 B: "μ(x̄) = μ | SE = σ ÷ √n"

N020 · Now hold on, because here is where two famous exam traps sit side by side, and we want both of them crystal clear before you ever touch a question paper.

> 1 C: "Normal vs Non-Normal Decision Card"

N021 · First, what if the population is already normal to begin with — say, standardized branch processing times that already follow a bell curve? Then the sampling distribution of the sample mean x-bar is exact normal for any sample size n, even a tiny sample of five, nine, or twelve.

> 1 B: "Population already Normal ⇒ x̄ is Normal for ANY n (even n < 30)"

N022 · Second, what if the population is non-normal or skewed, like Gomti Bank's lopsided personal-loan book? Then the standard rule for the Central Limit Theorem is a sample size of thirty or more — never fifty. Remember this second hook: normal parent, any size; skewed parent, thirty or more — never fifty.

> 1 C: "Hook 2: Normal parent, any size; skewed parent, n ≥ 30 — never 50."

N023 · Why did I stress never fifty? Because in past exams, a favourite trick question asks you to spot the incorrect statement about the Central Limit Theorem, and slips in a decoy claiming the normal approximation only starts at sample size fifty. The textbook cut-off is thirty.

> 1 G: Highlight decoy warning: "n ≥ 30 (CORRECT) vs n ≥ 50 (DECOY!)"

N024 · And watch one more subtle trap from past exams: the average of all possible sample means does equal the population mean mu, yes, but the standard deviation of the sample means does not equal the population standard deviation sigma.

> 1 N: "Mean of x̄ = μ (TRUE) · SD of x̄ = σ (FALSE — it is SE = σ ÷ √n)"

N025 · The spread of sample means is the Standard Error, sigma divided by the square root of n, which is always smaller than sigma whenever n is greater than one, and shrinks further as sample size grows.

> 1 B: "As n ↑, SE = σ ÷ √n ↓ (sample means cluster tighter around μ)"

N026 · Let us do a quick five-second check before we calculate. Suppose a skewed deposit portfolio has population standard deviation twelve lakh, and you take a sample of twenty-five accounts. Does the thirty-or-more CLT rule guarantee an approximate normal distribution for the sample mean? Think for five seconds.

> 1 N: "Quick check: Skewed population, n = 25. Does CLT n ≥ 30 rule apply?" · H: 5 s

N027 · No — because the population is skewed and twenty-five is below thirty. If the population were already normal, twenty-five would work with zero trouble; because it is skewed, you need thirty or more.

> 1 G: "Answer: No — skewed + n = 25 < 30 (would work only if population were already Normal)"

## Worked Sum 1 (Teacher) & Practice Sum 1 (Learner): CLT Probability via Z-Score

N028 · Now let us put the Central Limit Theorem to work on Dheeraj's actual numbers at Gomti Bank, using our basic eight-function exam calculator.

> 1 S: Dheeraj at desk with 8-function calculator and Z-table card

N029 · Gomti Bank's lopsided personal-loan book has population mean mu equal to eighteen lakh rupees and population standard deviation sigma equal to twelve lakh rupees, drawn from a regional pool of four thousand loans.

> 1 B: "Given: μ = ₹18L · σ = ₹12L · N = 4,000 (skewed) · n = 36"

N030 · Dheeraj picks a random sample of thirty-six loans. Notice two checks right away: thirty-six is at least thirty, so CLT lets us use the normal bell curve for the sample mean; and thirty-six out of four thousand is under one per cent, well below five per cent, so no small-population adjustment is needed.

> 1 N: "Check 1: n = 36 ≥ 30 ⇒ CLT applies · Check 2: 36 ÷ 4,000 = 0.9% ≤ 5% ⇒ no FPC"

N031 · Kalpana asks: what is the probability that Dheeraj's sample average exceeds twenty-one lakh rupees? Assume the exam paper gives you the centre-to-z table area between zero and one point five as zero point four three three two.

> 1 B: "Find: P(x̄ > ₹21L) | Given table area (0 to 1.50) = 0.4332"

N032 · Step one is always to compute the Standard Error before you touch z. Never divide by raw population standard deviation sigma when the question asks about a sample average.

> 1 G: "Step 1: SE = σ ÷ √n (NOT raw σ!)"

N033 · On your basic calculator, press thirty-six and hit the square root key to get six. Now press twelve divided by six equals, and you get two lakh rupees. That is our Standard Error.

> 1 B: "Keys: 36 [√] → 6 · 12 [÷] 6 [=] → SE = ₹2L"

N034 · Step two is the z-score for the sample mean: sample mean x-bar minus population mean mu, divided by the Standard Error.

> 1 B: "Step 2: z = (x̄ − μ) ÷ SE = (21 − 18) ÷ 2 = +1.50"

N035 · Press twenty-one minus eighteen equals three, then press divided by two equals one point five. Our sample average of twenty-one lakh sits one point five Standard Errors above the mean.

> 1 M: Bell curve of x̄ centred at ₹18L, vertical mark at ₹21L (z = +1.50), right tail shaded

N036 · Step three is reading the bell curve: the right half of the bell has total area zero point five, and the slice from the centre zero to one point five is zero point four three three two.

> 1 N: "Right half = 0.5000 · Centre slice (0 to 1.50) = 0.4332"

N037 · Since we want the tail strictly above twenty-one lakh, press zero point five minus zero point four three three two equals zero point zero six six eight — that is six point six eight per cent.

> 1 B: "Step 3: 0.5000 − 0.4332 = 0.0668 = 6.68%"

N038 · So even though the branch loan book is skewed, there is only about a six point six eight per cent chance that a random batch of thirty-six loans averages above twenty-one lakh rupees.

> 1 S: Alka nods and notes 6.68% on Kalpana's memo

N039 · Your turn now with a ten-second pause. Keep the exact same Gomti Bank loan book — mean eighteen lakh rupees, population standard deviation twelve lakh rupees, large regional pool — but now Alka pulls a bigger sample of sixty-four loans.

> 1 B: "Your turn: μ = ₹18L · σ = ₹12L · n = 64 · Find P(x̄ < ₹15L)"

N040 · What is the probability that Alka's sample average falls below fifteen lakh rupees? The exam paper gives you the centre-to-z table area from zero to two point zero as zero point four seven seven two. Work out Standard Error, z-score, and the tail probability in ten seconds.

> 1 N: "Given: table area (0 to 2.00) = 0.4772 · Find SE, z, and P(x̄ < ₹15L)" · H: 10 s

N041 · Let us check your calculator line by line. First, Standard Error: press sixty-four square root to get eight, then twelve divided by eight equals one point five lakh rupees. Notice how raising the sample size from thirty-six to sixty-four shrank the Standard Error from two lakh down to one point five lakh.

> 1 B: "Step 1: SE = 12 ÷ √64 = 12 ÷ 8 = ₹1.5L"

N042 · Second, the z-score: fifteen minus eighteen equals minus three, divided by one point five equals minus two point zero. That minus sign simply tells us fifteen lakh sits two Standard Errors to the left of the mean.

> 1 B: "Step 2: z = (15 − 18) ÷ 1.5 = −3 ÷ 1.5 = −2.00"

N043 · Third, the left tail below minus two point zero: press zero point five minus zero point four seven seven two equals zero point zero two two eight, or two point two eight per cent.

> 1 B: "Step 3: 0.5000 − 0.4772 = 0.0228 = 2.28%" · G: Highlight 2.28%

N044 · If you reached two point two eight per cent, you just nailed the full Central Limit Theorem calculation end to end.

> 1 S: Dheeraj gives a thumbs-up across the desk

## Pillar 2: The Finite Population Multiplier (FPC)

N045 · Now Farooq leans across the desk with his slim corporate folder and raises the second big question of the day.

> 1 S: Farooq opens the 100-account corporate folder at Lucknow branch

N046 · Farooq says: that four-thousand-loan regional pool was practically endless, so pulling thirty-six files barely dented it. But our corporate credit desk has only one hundred accounts in total, and I am pulling twenty-five files without putting any file back. Surely my sample average is more accurate than if I were drawing from an infinite ocean?

> 1 N: "Small corporate desk: N = 100 · n = 25 · WITHOUT replacement (25% of the whole desk!)"

N047 · Farooq's instinct is spot on. When you draw a large chunk of a small finite population without replacement, every file you inspect shrinks the pool of unknown files left behind.

> 1 M: Visual of 100 folders on a shelf; 25 pulled out leaving 75 remaining

N048 · Less unknown left behind means your sample average wobbles less around the true branch mean, so the usual infinite-population Standard Error is too big and must be scaled down.

> 1 N: "More of the pool inspected ⇒ less sampling wobble ⇒ smaller Standard Error"

N049 · The scale-down factor is called the Finite Population Multiplier, or Finite Population Correction, written FPC for short.

> 1 B: "Finite Population Multiplier (FPC) = √( (N − n) ÷ (N − 1) )"

N050 · Look closely at the formula on the board: capital N minus small n, divided by capital N minus one, and then — do not miss this — take the square root of the whole fraction.

> 1 G: Glow around the square root sign √ in √((N − n) ÷ (N − 1))

N051 · Let me pause on that square root, because forgetting it is the single most common numerical blunder on exam day.

> 1 N: "Trap alert: (N − n) ÷ (N − 1) adjusts VARIANCE · √((N − n) ÷ (N − 1)) adjusts STANDARD ERROR"

N052 · The bare ratio capital N minus small n divided by capital N minus one adjusts the variance; Standard Error is a standard deviation, so you must press the square root key to get the Finite Population Multiplier.

> 1 B: "SE(finite) = (σ ÷ √n) × √( (N − n) ÷ (N − 1) )"

N053 · Lock in our third memory hook: root the ratio, shrink the error. Notice also that because small n is at least one, capital N minus small n can never exceed capital N minus one, so the multiplier is always less than or equal to one and always shrinks the Standard Error.

> 1 C: "Hook 3: Root the ratio, shrink the error. (FPC is always ≤ 1)"

N054 · Think about the extreme edge case to prove why this makes complete sense: what if you inspect every single account in the branch — a full census where small n equals capital N? Then capital N minus small n is zero, the multiplier becomes zero, and Standard Error becomes zero, because when you measure everyone, there is zero sampling error left.

> 1 B: "Full census (n = N): √((N − N) ÷ (N − 1)) = 0 ⇒ SE = 0"

N055 · Now here is the gatekeeper rule that saves you from overusing this formula. You apply the Finite Population Multiplier only when two strict keys both turn together.

> 1 C: "Two-Key Gate for FPC: Key 1 = WITHOUT replacement · Key 2 = n ÷ N > 5%"

N056 · Key one: you must be sampling without replacement from a finite population. If you sample with replacement — putting each file back before the next draw — the pool never shrinks, it behaves like an infinite population, and you do not use the multiplier at all.

> 1 N: "With replacement ⇒ infinite-pool behaviour ⇒ NO FPC"

N057 · Key two: your sampling fraction, small n divided by capital N, must be strictly greater than five per cent, or zero point zero five. When you sample five per cent or less of a population, the multiplier sits so close to one — around zero point nine seven five or higher — that textbooks and exams skip it.

> 1 N: "If n ÷ N ≤ 5% ⇒ FPC ≈ 1 ⇒ skip FPC, use plain σ ÷ √n"

N058 · Remember our fourth memory hook: without replacement and over five per cent — both keys must turn.

> 1 C: "Hook 4: Without replacement and over five per cent — both keys must turn."

## Worked Sum 2 (Teacher) & Practice Sum 2 (Learner): FPC and Finite SE

N059 · Let us work Farooq's corporate desk sum step by step on a basic eight-function calculator, because this exact finite-population structure appears repeatedly in past exams.

> 1 S: Farooq and Dheeraj working the corporate desk numbers

N060 · Gomti Bank's corporate desk has capital N equal to one hundred accounts, with population standard deviation sigma equal to fifteen lakh rupees. Farooq draws small n equal to twenty-five accounts without replacement. Find the Finite Population Multiplier and the finite-population Standard Error.

> 1 B: "Given: N = 100 · n = 25 · σ = ₹15L · without replacement"

N061 · First, turn the two keys: it is without replacement, and twenty-five divided by one hundred is twenty-five per cent, which is far above five per cent. Both keys turn, so we must apply the multiplier.

> 1 N: "Gate check: without replacement (✓) · 25 ÷ 100 = 25% > 5% (✓) ⇒ Use FPC"

N062 · Second, compute the Finite Population Multiplier on your basic calculator without needing any bracket keys. Press one hundred minus twenty-five equals seventy-five. Now press divided by ninety-nine equals — because capital N minus one is ninety-nine — and your screen shows zero point seven five seven five seven six.

> 1 B: "Keys: 100 [−] 25 [=] 75 · [÷] 99 [=] 0.757576"

N063 · Now press the square root key once. Your display reads zero point eight seven zero four — about zero point eight seven. Notice we rooted the ratio, and the multiplier is cleanly below one.

> 1 B: "Keys: [√] → FPC = 0.8704 (≈ 0.87)"

N064 · Third, compute the plain infinite-population Standard Error: population standard deviation fifteen divided by the square root of twenty-five, which is fifteen divided by five, giving three lakh rupees.

> 1 B: "Infinite SE = 15 ÷ √25 = 15 ÷ 5 = ₹3.00L"

N065 · Finally, multiply that three lakh by zero point eight seven zero four: press three times zero point eight seven zero four equals two point six one one two — which rounds to two point six one lakh rupees.

> 1 B: "Finite SE = 3.00 × 0.8704 = ₹2.61L" · G: Highlight ₹2.61L vs ₹3.00L

N066 · See what happened? Ignoring the small population would have overstated Standard Error at three lakh rupees; applying the Finite Population Multiplier pulled it cleanly down to two point six one lakh rupees.

> 1 S: Farooq writes ₹2.61L beside the corporate audit summary

N067 · Now your turn with a ten-second pause — a classic branch-audit calculation drawn straight from the style of past exams.

> 1 B: "Your turn: N = 2,200 P-segment accounts · n = 200 without replacement · Find n/N and FPC (2 dp)"

N068 · Kalpana reviews a large city branch with two thousand two hundred personal-segment loan accounts and draws two hundred accounts without replacement. First check the sampling fraction small n divided by capital N, and then compute the Finite Population Multiplier to two decimal places. Take ten seconds.

> 1 N: "Find: 1) n ÷ N in % · 2) FPC = √((2200 − 200) ÷ (2200 − 1))" · H: 10 s

N069 · Let us check your steps. First, two hundred divided by two thousand two hundred equals zero point zero nine zero nine, or nine point zero nine per cent. Since that is above five per cent and the draw is without replacement, we use the multiplier.

> 1 B: "Check: 200 ÷ 2,200 = 9.09% > 5% · without replacement ⇒ Use FPC"

N070 · Second, on your calculator, press two thousand two hundred minus two hundred equals two thousand. Press divided by two thousand one hundred ninety-nine equals zero point nine zero nine five. Now press the square root key once: you get zero point nine five three seven, which rounds to zero point nine five.

> 1 B: "Keys: 2200 [−] 200 [=] 2000 [÷] 2199 [=] 0.9095 [√] → 0.9537 ≈ 0.95"

N071 · Zero point nine five — clean, fast, and zero brackets needed on a basic exam calculator.

> 1 G: Highlight 0.95

## Summary Board Before the Case Study

N072 · Before we step out of Lucknow into a brand-new branch for our five-question case study, glance at our six-row pocket board to anchor every rule in one frame.

> 1 B: Six-Row Summary Board: Row 1: Normal population → x̄ is Normal for ANY n Row 2: Non-normal / skewed → CLT needs n ≥ 30 (NOT 50) Row 3: Infinite / n÷N ≤ 5% → SE = σ ÷ √n Row 4: Finite, without repl., n÷N > 5% → FPC = √((N−n)÷(N−1)) Row 5: Finite SE → (σ ÷ √n) × FPC (always smaller) Row 6: Z-score for sample mean → z = (x̄ − μ) ÷ SE

N073 · Normal parent means any n; skewed parent means thirty or more; plain Standard Error is sigma over root n; when both finite keys turn, multiply by root of N minus n over N minus one; and always use Standard Error in the denominator of your z-score.

> 1 G: Sweep highlight down rows 1 to 6 of the Summary Board

## Case Study: Palar Bank, Vellore (Five Exam-Style Questions)

N074 · Let us leave Lucknow for a fresh branch desk: welcome to Palar Bank's Vellore branch, where Branch Manager Senthil is preparing a quarterly review of his Micro, Small, and Medium Enterprises — MSME — working-capital portfolio.

> 1 S: Palar Bank, Vellore branch; Senthil, Malathi, and Kannan around a conference table

N075 · Write down these four facts on your rough sheet. Palar Bank's Vellore branch has exactly four hundred active MSME working-capital accounts, so capital N equals four hundred.

> 1 B: "Palar Bank, Vellore (MSME): N = 400 · μ = ₹50L · σ = ₹20L (right-skewed) · n = 100 without replacement"

N076 · The individual loan balances are heavily right-skewed, with a true population mean mu of fifty lakh rupees and a population standard deviation sigma of twenty lakh rupees.

> 1 N: "Population: skewed right · μ = ₹50L · σ = ₹20L"

N077 · Senthil asks Credit Analyst Malathi and Audit Officer Kannan to pull a random sample of one hundred accounts without replacement. Five crisp questions follow, just like a five-mark exam caselet.

> 1 N: "Sample: n = 100 without replacement · 5 Questions"

N078 · Question one: what is the sampling fraction small n divided by capital N in per cent, and should Malathi apply the Finite Population Multiplier? Take seven seconds.

> 1 B: "Case Q1: Find n ÷ N (%) and state whether FPC is required." · H: 7 s

N079 · One hundred divided by four hundred equals zero point two five, or twenty-five per cent. Because twenty-five per cent is well above five per cent and the sample is drawn without replacement from a finite pool of four hundred accounts, yes — Malathi must apply the Finite Population Multiplier.

> 1 B: "Q1 Answer: 100 ÷ 400 = 25% > 5% + without replacement ⇒ YES, apply FPC"

N080 · Question two: calculate the Finite Population Multiplier for Malathi's sample to four decimal places, and state it to two decimal places as well. Take ten seconds on your calculator.

> 1 B: "Case Q2: Compute FPC = √((400 − 100) ÷ (400 − 1))" · H: 10 s

N081 · On your calculator: press four hundred minus one hundred equals three hundred. Press divided by three hundred ninety-nine equals zero point seven five one eight eight. Now press the square root key once: you get zero point eight six seven one, which rounds to zero point eight seven.

> 1 B: "Q2 Keys: 400 [−] 100 [=] 300 [÷] 399 [=] 0.75188 [√] → 0.8671 (≈ 0.87)"

N082 · Question three: first find the plain infinite-population Standard Error, and then compute the finite-population Standard Error of the sample mean in lakh rupees. Take ten seconds.

> 1 B: "Case Q3: Find Infinite SE and Finite SE (σ = ₹20L, n = 100, FPC = 0.8671)" · H: 10 s

N083 · First, the plain Standard Error: twenty divided by the square root of one hundred is twenty divided by ten, which is exactly two lakh rupees.

> 1 B: "Infinite SE = 20 ÷ √100 = 20 ÷ 10 = ₹2.00L"

N084 · Next, multiply two lakh by our multiplier zero point eight six seven one: two times zero point eight six seven one equals one point seven three four two lakh rupees, or one point seven three lakh rupees to two decimal places.

> 1 B: "Finite SE = 2.00 × 0.8671 = ₹1.7342L (≈ ₹1.73L)" · G: Highlight ₹1.73L

N085 · Now listen carefully to Question four — this is where a classic confusion pops up at the audit table.

> 1 S: Kannan points skeptically at the skewed MSME loan chart

N086 · Audit Officer Kannan objects: our MSME loans are heavily right-skewed, so Malathi cannot use the normal bell curve for the sample mean — and even if a large sample helped, it would mean the individual loans themselves have become normal. Is Kannan right? Take seven seconds.

> 1 B: "Case Q4: Kannan says skewed MSME loans block the normal curve (or turn individual loans normal). Is he right?" · H: 7 s

N087 · Careful of a near miss here: a tired candidate might agree with Kannan's first half, or might say yes, one hundred loans is big enough to make the individual loans normal. Both halves of Kannan's claim are wrong.

> 1 G: "Near miss cleared: Individual loans stay skewed; sample means x̄ turn Normal!"

N088 · Individual MSME loans stay right-skewed forever — sampling never reshapes a single borrower's balance. What becomes approximately normal under the Central Limit Theorem is the sampling distribution of the sample mean x-bar, because our sample size of one hundred is well above thirty.

> 1 B: "Q4 Answer: Kannan is WRONG on both counts (n = 100 ≥ 30 ⇒ x̄ ≈ Normal; single loans stay skewed)"

N089 · Now Question five — the what-if twist that tests whether you truly understand the two keys. Suppose Senthil changes the plan in two separate ways: first, what happens to the multiplier and Standard Error if he audits all four hundred accounts as a full census; and second, what happens to the Standard Error if Malathi samples one hundred accounts with replacement instead? Take seven seconds.

> 1 B: "Case Q5: (a) Full census n = 400 ⇒ FPC & SE? · (b) n = 100 WITH replacement ⇒ SE?" · H: 7 s

N090 · Part a: in a full census where small n equals four hundred, four hundred minus four hundred is zero, so the Finite Population Multiplier drops to zero and the Standard Error drops to zero — zero sampling error when every account is counted.

> 1 B: "Q5(a): n = N = 400 ⇒ FPC = 0, SE = ₹0 (no sampling error)"

N091 · Part b: if Malathi samples one hundred accounts with replacement, the first key fails — the pool never shrinks — so we drop the Finite Population Multiplier completely and the Standard Error stays at the plain two lakh rupees.

> 1 B: "Q5(b): With replacement ⇒ NO FPC ⇒ SE stays ₹2.00L"

N092 · Five out of five at Palar Bank, Vellore — and notice how every single trap in this syllabus unit showed up naturally inside one realistic branch audit.

> 1 S: Senthil, Malathi, and Kannan sign off the Vellore MSME review

## Past-Exam Style Rapid Round

N093 · Let us close our practice with three rapid questions built in the exact mould of real exam papers, covering the three remaining angles that pop up every cycle.

> 1 C: "Exam-Style Rapid Round · 3 Questions"

N094 · Rapid question one: which of the following statements about the Central Limit Theorem is incorrect? Statement A: the normal approximation for the sample mean applies when sample size is at least fifty. Statement B: it allows inference about the population mean even when the population shape is unknown. Statement C: the sampling distribution of the mean approaches normal as sample size increases. Take five seconds.

> 1 B: "Rapid Q1 (Find INCORRECT): A) n ≥ 50 · B) works without knowing pop shape · C) x̄ approaches normal as n grows" · H: 5 s

N095 · Statement A is incorrect! The Central Limit Theorem threshold for a non-normal population is thirty or more, not fifty. Statements B and C are both true.

> 1 G: "Q1 Answer: A is INCORRECT (threshold is n ≥ 30, not 50)"

N096 · Rapid question two: a regional portfolio has six thousand two hundred fifty accounts, and an audit team draws nine hundred accounts without replacement. Calculate the Finite Population Multiplier to four decimal places. Take fifteen seconds on your basic calculator.

> 1 B: "Rapid Q2: N = 6,250 · n = 900 (without replacement) · Find FPC (4 dp)" · H: 15 s

N097 · Let us verify the keys together. First, nine hundred divided by six thousand two hundred fifty is fourteen point four per cent, well above five per cent, so the multiplier applies.

> 1 N: "Check: 900 ÷ 6,250 = 14.4% > 5% ⇒ Use FPC"

N098 · Now press six thousand two hundred fifty minus nine hundred equals five thousand three hundred fifty. Press divided by six thousand two hundred forty-nine equals zero point eight five six one three seven. Press the square root key once: you get zero point nine two five three — or zero point nine two five two if you truncated the fraction at four decimals before taking the root. On your exam screen, pick the closest four-decimal option right there at zero point nine two five.

> 1 B: "Keys: 6250 [−] 900 [=] 5350 [÷] 6249 [=] 0.856137 [√] → 0.9253 (0.9252 if truncated)"

N099 · Rapid question three: a bank's gold-loan ticket sizes are already normally distributed with a mean of ten lakh rupees and a standard deviation of three lakh rupees. A manager pulls a tiny sample of nine loans from a regional pool of five thousand loans. Can she use the normal distribution for the sample mean, and what is the Standard Error? Take seven seconds.

> 1 B: "Rapid Q3: Already Normal pop (μ = ₹10L, σ = ₹3L) · N = 5,000 · n = 9 · Normal valid? SE?" · H: 7 s

N100 · Yes, she can! Because the population is already normal, the sampling distribution of the sample mean is exact normal for any sample size — even nine, well below thirty.

> 1 B: "Q3 Answer (Part 1): YES — Normal parent works for ANY n (even n = 9)"

N101 · And since nine out of five thousand is zero point one eight per cent — far below five per cent — no Finite Population Multiplier is needed. Standard Error is simply three divided by the square root of nine, which is three divided by three, giving exactly one lakh rupees.

> 1 B: "Q3 Answer (Part 2): 9 ÷ 5,000 = 0.18% ≤ 5% ⇒ SE = 3 ÷ √9 = ₹1.00L"

## Closing Recall, Homework & Bridge to Next Class

N102 · Now set your pen down for eight quiet seconds and say all four memory hooks back to yourself from memory: what happens to single loans versus averages, the size rule for normal versus skewed populations, how the Finite Population Multiplier works, and the two keys required to turn it on.

> 1 C: "8-Second Active Recall: 1. Single vs averages · 2. Normal vs skewed n · 3. FPC action · 4. Two keys" · H: 8 s

N103 · Let us check your four hooks aloud. One: single loans stay lopsided; only their averages grow a bell. Two: normal parent, any size; skewed parent, thirty or more — never fifty.

> 1 B: "1. Single loans stay lopsided; averages grow a bell · 2. Normal = any n; Skewed = n ≥ 30 (not 50)"

N104 · Three: root the ratio, shrink the error — Finite Population Multiplier equals the square root of capital N minus small n over capital N minus one, always less than or equal to one. Four: without replacement and over five per cent — both keys must turn.

> 1 B: "3. Root the ratio, shrink the error: √((N−n)÷(N−1)) ≤ 1 · 4. Without replacement AND n÷N > 5%"

N105 · Now let us circle right back to Dheeraj's opening puzzle at Gomti Bank, Lucknow: even though the personal-loan book is visibly right-skewed, Kalpana can safely use the bell curve on the average of thirty-six files because thirty-six clears the thirty-file Central Limit Theorem bar — and whenever Farooq moves to a small finite desk, he simply checks both keys and roots the ratio.

> 1 S: Alka, Dheeraj, and Farooq wrap up at Lucknow desk with both sheets reconciled

N106 · Here is your one-line homework to bring into next class — jot it down cleanly before you close your notebook.

> 1 C: "Homework for A16: If you sample n = 50 accounts without replacement from a branch of N = 2,000 accounts, what is n/N in %, and do you need the Finite Population Multiplier?"

N107 · If you sample fifty accounts without replacement from a branch of two thousand accounts, what is small n divided by capital N in per cent, and do you need the Finite Population Multiplier?

> 1 N: "Solve before next class — we open A16 with the answer!"

N108 · Next class, we step from knowing how sample averages behave into using a single sample to estimate an unknown population number — point estimates, unbiasedness, and the start of statistical estimation.

> 1 N: "Next class (A16): Point Estimation & Properties of a Good Estimator"

N109 · Tuck those two finite-population keys and that thirty-file bell rule into the front of your notebook, and I will meet you back at the desk when we turn samples into estimates.

> 1 S: Lucknow credit desk fades out cleanly · C: "End of A15 · Central Limit Theorem & Small Populations"
