# C23 · "Credit Ratings: Inside the Bank and Outside It" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 1 draft from ABM_SCRIPT_C23/to_gemini.md + gemini_ABM_PLAN_C_r1_part3.md §C23 + C_status.md + story_C.md + ABM_SCRIPT_RULES.md (incl. 23 Dec Pace rules) + opened RBI 13159 (Capital Adequacy Directions, 2025, updated Oct 7, 2026), 12863 (June 9, 2025), and 12880 (July 10, 2025) + bank.csv C7.4–C7.6.

- Plan: gemini_ABM_PLAN_C_r1_part3.md §C23. Course order: C22 → C23 → C24.

- Syllabus: C7.4 (Credit Rating — Concept & Uses), C7.5 (Internal vs. External Credit Ratings), C7.6 (Methodology of Credit Rating; Loan Review Mechanism noted in one line since taught in C21).

- Facts & Proof: from_gemini_ABM_SCRIPT_C23_r1_part2.md, rows cited as [F1]–[F14]. Sums: three weighted credit rating score sums (Teacher sum 74.5, Learner sum 69.0, Case Study sum 74.0), each worked twice on the basic eight-function calculator.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Credit Ratings: Internal & External · RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (13159, updated Oct 7, 2026), RBI 12863 (Jun 9, 2025) & RBI 12880 (Jul 10, 2025) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (per story_C.md) — Vaishali (Branch Manager, twenty years in credit), Omkar (new credit officer, three months at the desk), Faizan (field officer), and Sarang Pumps Private Limited (small private company, sales twenty crore rupees, run by Mr. Mohite with daughter Tejal keeping accounts). Separate larger corporate proposal on the committee table: Karad Forgings Limited (one hundred twenty crore rupee term loan, rated A plus externally, weak internally). Case study near the end uses fresh faces at Wardha Mercantile Bank, Dhule branch: Charulata (Chief Manager), Dattatray (Credit Officer), and Vilas (promoter of Khandesh Textiles Limited). All names and situations illustrative.

- Confusion points (spoon-fed): (a) The interest rate charged on a loan is a result (output) of the credit rating, never an input parameter into it (N036–N038); (b) An external agency rating supplements — never replaces — the bank's own mandatory internal credit rating (N014–N016, N081–N082); (c) Obligor Rating (borrower's probability of default, PD) vs Facility Rating (loss given default, LGD, shaped by collateral and structure) (N042–N046); (d) Unrated corporate risk weights under RBI 13159: standard 100%, jumping to 150% when aggregate banking exposure exceeds ₹200 crore, or exceeds ₹100 crore if previously rated and now unrated (N069–N074).

- Memory hooks (4, original to this lesson): (1) "Rate of interest comes out of the rating, never goes into it" (N038); (2) "Obligor grades the borrower, Facility grades the loan" (N045); (3) "Plus sits a step higher, minus sits a step lower, triple-B minus is the investment floor" (N061); (4) "Over one hundred crore dropped, or over two hundred crore unrated, jumps to one hundred fifty" (N073).

- Holds: single-item checks 5 s; two-item checks 7 s; 3-step calculator sum 12–15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, SEBI, ECAI, CRISIL, ICRA, CARE, MCLR, EBLR, PD, LGD, DSCR, LRM, IFSC, NBFC, CIC, CAMELS, PCE); every short form expanded on first spoken use. All numbers, years, percentages, and rupee amounts written in words in spoken lines (zero spoken digits).

- Not in this video: Credit derivatives, Credit Default Swaps, and Credit Information Companies (taught next class, C24); full Loan Review Mechanism procedures (taught in C21; one line here).

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Two-Column Internal vs External Rating Grid · Four-Pillar Weighted Score Sheet · Two-Dimensional Rating Split (Obligor vs Facility) · External Rating Ladder & Risk Weights · Rating Migration Matrix.

## Warm-up

N001 · A thick corporate file sits open at Bhima Bank's Kolhapur branch, and Omkar is staring at two letters that flatly disagree.

> 1 S: title card "Credit Ratings: Inside the Bank and Outside It" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · On the left page, a respected outside rating agency has graded Karad Forgings Limited at A plus for its one hundred twenty crore rupee term loan proposal.

> 1 S: Bhima Bank, Kolhapur branch · Omkar's desk with Karad Forgings Limited ₹120 crore file · external rating letter "A+"

N003 · On the right page, Bhima Bank's own internal rating sheet scores Karad Forgings as weak, because its receivables have stretched past six months.

> 1 N: "Karad Forgings Ltd. (₹120 cr): External CRA = A+ · Bank Internal Sheet = Weak"

N004 · Omkar has to write one clear line for the credit committee before lunch. Branch Manager Vaishali stops by his desk and asks the exact question we carried from our last class.

> 1 S: Vaishali standing beside Omkar's desk looking at the two conflicting sheets

N005 · Once you know credit risk exists, how do banks score a borrower from triple-A down to D, and what is the real difference between an internal rating and an external rating?

> 1 C: "Core question: How do banks score borrowers from AAA to D — internal rating vs external rating?"

N006 · Welcome to class. By the end of our time together, you will know what each rating does, how a bank builds its own weighted score, and why an outside A plus can never silence a weak internal sheet.

> 1 M: Two-Column Internal vs External Rating Grid outline

## Chapter 1 · What a Credit Rating Is and Who Uses Which Rating

N007 · Start with plain English. A credit rating is a standardised letter grade — like triple-A, single-A, or triple-B — giving an independent opinion on how likely a borrower is to repay interest and principal on time.

> 1 N: "Credit Rating = standardised alphanumeric opinion on timely debt repayment" [F1]

N008 · Be clear on what a credit rating is not. It is never a guarantee that a borrower will not default, and it is never advice to buy, sell, or hold the company's shares.

> 1 G: "Not a guarantee against default · Not an equity buy/sell/hold recommendation" [F1]

N009 · Now ask why a bank bothers with two separate ratings for Karad Forgings. Because each rating drives a different banking decision.

> 1 S: Two-Column Internal vs External Rating Grid opens

N010 · First, look at what the bank's own internal rating controls. Every bank builds an internal rating model for its borrowers, and uses that internal grade for three daily jobs.

> 1 N: "Internal Rating (bank-built): drives Sanction Power · Pricing · Monitoring" [F2]

N011 · Job one is delegation of sanctioning power: a top-rated borrower can be cleared at a lower committee, while a weaker internal grade pushes the file up to a senior committee.

> 1 N: "Use 1: Delegation of sanctioning power" [F2]

N012 · Job two is risk-based pricing: a stronger internal grade earns a smaller credit spread over the bank's benchmark lending rate, while a weaker grade pays a higher spread to cover expected loss.

> 1 N: "Use 2: Risk-based pricing (spread over MCLR / EBLR)" [F2]

N013 · Job three is ongoing portfolio monitoring and early warning, including independent post-sanction checking by the Loan Review Mechanism we saw in an earlier class.

> 1 N: "Use 3: Portfolio monitoring + independent Loan Review Mechanism (LRM)" [F2]

N014 · Now look at the outside rating issued by an external credit rating agency. Under the Reserve Bank of India's Basel Three Standardised Approach, banks use accredited external ratings to assign regulatory risk weights and calculate how much capital they must set aside.

> 1 N: "External Rating (RBI-accredited ECAI): drives Basel III Standardised Risk Weights & capital" [F3]

N015 · Omkar looks up from Karad Forgings' file and asks Vaishali a very natural question: if the outside agency already did the hard work and gave A plus, can I just skip our internal rating and recommend approval?

> 1 S: Omkar pointing to external A+ certificate · Vaishali shaking her head calmly

N016 · Vaishali answers in one calm sentence: an outside rating supplements our view, it never replaces the bank's own internal appraisal and rating.

> 1 G: "Rule: External rating NEVER replaces the bank's own internal rating" [F3]

N017 · Let us check that right now. When Karad Forgings' external A plus clashes with Bhima Bank's weak internal grade, which rating decides how much capital the bank holds under the Standardised Approach, and which rating decides the interest spread and sanction committee?

> 1 H: 7 s · C: "Check: External A+ vs Weak Internal — which drives Basel capital, which drives spread & sanction power?"

N018 · The external A plus drives the Basel Three Standardised risk weight for regulatory capital, while the bank's own internal grade drives the interest spread and which committee must sanction the loan.

> 1 G: "External → Basel Standardised capital · Internal → pricing spread & sanction authority"

## Chapter 2 · How the Bank Builds Its Own Internal Rating

N019 · To see how an internal rating is actually built, Vaishali pulls out Omkar's everyday file: Sarang Pumps Private Limited, a small farm-pump maker in Shiroli with twenty crore rupees in annual sales, run by Mister Mohite with his daughter Tejal keeping the accounts.

> 1 S: Four-Pillar Weighted Score Sheet opens for Sarang Pumps Pvt. Ltd. (Sales ₹20 cr)

N020 · Small borrowers like Sarang Pumps rarely pay an outside agency for a rating. So the bank's own internal scoring sheet is the only grade the branch has.

> 1 N: "Sarang Pumps (₹20 cr sales, externally unrated) → scored on bank's internal model"

N021 · Why does a bank split its internal model into four separate pillars instead of looking only at profit? Because a company with strong profits can still collapse if its industry shrinks or its promoter cuts corners.

> 1 S: Four pillars light up — Financial · Business/Industry · Management · Facility/Security

N022 · Pillar one is Financial Risk, usually carrying the heaviest weight: it checks debt-to-equity leverage, debt service coverage ratio, interest cover, liquidity, and profitability.

> 1 N: "Pillar 1 · Financial Risk: leverage, DSCR, interest cover, liquidity, profitability" [F4]

N023 · Pillar two is Business and Industry Risk: how steady demand is, how tough the competition is, and whether the firm depends on a single buyer or cyclical sector.

> 1 N: "Pillar 2 · Business / Industry Risk: cyclicality, competition, buyer concentration" [F4]

N024 · Pillar three is Management Risk: promoter integrity, past repayment track record, experience, and whether there is a clear succession plan — like Tejal learning the accounts alongside Mister Mohite.

> 1 N: "Pillar 3 · Management Risk: integrity, track record, succession" [F4]

N025 · Pillar four is Facility or Security Risk: the quality of collateral, guarantees, and loan structure that protect the bank if repayment falters.

> 1 N: "Pillar 4 · Facility / Security Risk: collateral quality, margin, structure" [F4]

N026 · Now let us build Sarang Pumps' weighted internal score step by step on a basic eight-function calculator.

> 1 S: basic 8-function calculator overlay + Sarang Pumps' 4-pillar score table on board

N027 · Suppose Bhima Bank's model sets these four weights: forty-five percent for Financial Risk, twenty-five percent for Business Risk, twenty percent for Management Risk, and ten percent for Facility Risk. Notice those four weights add up to one hundred percent.

> 1 N: "Weights: Financial 45% · Business 25% · Management 20% · Facility 10% (Total = 100%)" [F5]

N028 · Out of one hundred on each pillar, Omkar scores Sarang Pumps eighty on Financial, seventy on Business, sixty on Management, and ninety on Facility. Let us compute the weighted score one line at a time.

> 1 N: "Sarang Pumps scores: Financial 80 · Business 70 · Management 60 · Facility 90" [F5]

N029 · Step one, Financial: key in eighty times zero point four five equals thirty-six. Keep thirty-six on your sheet.

> 1 N: "Step 1: 80 × 0.45 = 36.0 (Running total: 36.0)"

N030 · Step two, Business: key in seventy times zero point two five equals seventeen point five. Add that to thirty-six, giving a running total of fifty-three point five.

> 1 N: "Step 2: 70 × 0.25 = 17.5 (Running total: 53.5)"

N031 · Step three, Management: key in sixty times zero point two zero equals twelve. Add twelve to fifty-three point five, giving sixty-five point five.

> 1 N: "Step 3: 60 × 0.20 = 12.0 (Running total: 65.5)"

N032 · Step four, Facility: key in ninety times zero point one zero equals nine. Add nine to sixty-five point five, giving a final score of seventy-four point five out of one hundred.

> 1 G: "Step 4: 90 × 0.10 = 9.0 · Final Weighted Score = 74.5 / 100" [F5]

N033 · Now your turn on the basic calculator, using a cleaner three-pillar model shown on the board. A borrower scores seventy on Financial with a fifty percent weight, sixty on Business with a thirty percent weight, and eighty on Management with a twenty percent weight. What is the weighted score? Stop the video if you need a few extra seconds.

> 1 H: 15 s · C: "Your turn: Financial 70 (50%) · Business 60 (30%) · Management 80 (20%) · Find weighted score"

N034 · Let us check your steps. Seventy times zero point five zero is thirty-five. Sixty times zero point three zero is eighteen, bringing the running total to fifty-three. Eighty times zero point two zero is sixteen, bringing the final score to sixty-nine out of one hundred.

> 1 G: "Answer: 35 + 18 + 16 = 69.0 / 100" [F5]

N035 · Now watch Omkar make a mistake that has come up in past exams. Looking at Sarang Pumps' sheet, Omkar asks Vaishali where he should type in the interest rate currently charged on the account so the model can score it.

> 1 S: Omkar hovering pen over input sheet · Vaishali taps the bottom "Output" box

N036 · Careful here. Vaishali tells him to put the pen down: the rate of interest charged on a loan is never an input factor in a credit rating model.

> 1 G: "Exam pitfall: Rate of interest charged is NEVER an input to credit rating" [F6]

N037 · Why not? Because the rating comes first to measure the borrower's risk, and the bank decides the interest rate afterwards based on that rating. Putting the interest rate inside the inputs would be circular.

> 1 N: "Cause → Effect: Risk parameters → Credit Rating → Interest Rate (output)" [F6]

N038 · Keep one short sentence in mind: rate of interest comes out of the rating, never goes into it.

> 1 B: "Hook 1: Rate of interest comes out of the rating, never goes into it"

N038a · Two quick related scoring names also appear in past papers. First, Altman's Z-score is a classic statistical distress model for manufacturing firms: below one point eight one signals distress, between one point eight one and two point nine nine is the grey zone, and above two point nine nine is safe.

> 1 N: "Altman Z-score: < 1.81 Distress · 1.81–2.99 Grey · > 2.99 Safe" [F14]

N038b · Second, when regulators rate a bank itself under India's CAMELS supervisory framework, the model grades a bank across six core pillars — and remember that the letter S in India stands for Systems and controls.

> 1 N: "India's CAMELS: Capital · Asset quality · Management · Earnings · Liquidity · Systems & controls" [F14]

## Chapter 3 · Two Dimensions: Rating the Borrower vs Rating the Loan

N039 · Field Officer Faizan walks in from a site visit at Shiroli with a sharp question. Suppose Mister Mohite pledges a prime plot of land worth twice his loan amount. Does that extra collateral make Sarang Pumps any less likely to miss an instalment?

> 1 S: Two-Dimensional Rating Split appears · Left: Obligor Rating (PD) · Right: Facility Rating (LGD)

N040 · Think about that for a second. A plot of land sits quietly in a file cabinet; it does not pay monthly interest. Only the borrower's cash flow pays monthly interest.

> 1 N: "Cash flow prevents default · Collateral softens loss after default"

N041 · That is why modern banks use a two-dimensional internal rating system, separating the rating of the borrower from the rating of the specific loan facility.

> 1 N: "Two-Dimensional Rating = Dimension 1 (Obligor) + Dimension 2 (Facility)" [F7]

N042 · Dimension one is the Obligor Rating — also called the Borrower Rating. It measures the borrower's own Probability of Default, or PD: how likely this company is to fail to pay on time, based on its financials, industry, and management.

> 1 N: "Obligor Rating = Borrower's Probability of Default (PD)" [F7]

N043 · Dimension two is the Facility Rating. It measures Loss Given Default, or LGD: if the borrower does default, how much money the bank actually loses after selling collateral, calling guarantees, and counting loan seniority.

> 1 N: "Facility Rating = Loan's Loss Given Default (LGD) — collateral, guarantees, structure" [F7]

N044 · Notice why this split matters so much: the same borrower has only one Obligor Rating across the bank, yet can have two different Facility Ratings — a stronger one on a fully secured term loan and a weaker one on an unsecured overdraft.

> 1 G: "Same borrower = 1 Obligor Rating · Different loans = different Facility Ratings" [F7]

N045 · Hold that split cleanly: Obligor grades the borrower, Facility grades the loan.

> 1 B: "Hook 2: Obligor grades the borrower, Facility grades the loan"

N046 · Quick check on this split. A borrower's cash flow weakens sharply, yet the promoter adds extra immovable property as security. Which rating should be downgraded, and which rating can improve?

> 1 H: 7 s · C: "Check: Weaker cash flow + extra property collateral — what happens to Obligor Rating vs Facility Rating?"

N047 · The Obligor Rating must be downgraded because the borrower's chance of default has risen, while the Facility Rating can improve because extra collateral reduces the bank's loss if default happens.

> 1 G: "Obligor Rating ↓ (higher PD) · Facility Rating ↑ (lower LGD)"

## Chapter 4 · External Agencies, the Rating Scale, and Rating Changes Over Time

N048 · Now return to that A plus letter on Karad Forgings' file. Who is legally allowed to issue external ratings that Indian banks can use for regulatory capital?

> 1 S: External Rating Ladder & Accredited ECAI Card appears

N049 · Under the Reserve Bank of India's Commercial Banks Prudential Norms on Capital Adequacy Directions, two thousand twenty-five, updated in October two thousand twenty-six, banks may use ratings only from agencies that are both registered with the Securities and Exchange Board of India and specifically accredited by the Reserve Bank as External Credit Assessment Institutions, or ECAIs.

> 1 N: "RBI Capital Adequacy Directions, 2025 (updated Oct 7, 2026): SEBI-registered + RBI-accredited ECAIs" [F8]

N050 · Today, seven domestic rating agencies stand on the Reserve Bank's accredited list — including familiar names like CRISIL, ICRA, and CARE, along with Brickwork whose earlier restrictions were lifted in June two thousand twenty-five.

> 1 C: "7 Accredited Domestic ECAIs: CARE · CRISIL · India Ratings · ICRA · Brickwork (restrictions lifted Jun 2025) · Acuite · INFOMERICS" [F8]

N051 · For foreign entities and non-resident corporates, banks use three global agencies — Fitch, Moody's, and Standard and Poor's — plus CareEdge Global IFSC Limited, which the Reserve Bank added in July two thousand twenty-five for International Financial Services Centre exposures.

> 1 N: "International ECAIs: Fitch · Moody's · S&P · plus CareEdge Global IFSC Ltd. (Jul 2025)" [F9]

N052 · Now read the agency's letter scale from top to bottom. On long-term domestic ratings, triple-A signals the highest safety, stepping down through double-A, single-A, and triple-B.

> 1 S: External Rating Ladder highlights AAA → AA → A → BBB (Investment Grade)

N053 · Right below triple-B minus sits the dividing line that has come up in past exams: triple-B minus and above is Investment Grade, while double-B plus and below is Speculative or Non-Investment Grade, ending at D for Default.

> 1 G: "Investment Grade floor = BBB− and above · BB+ & below = Non-Investment · D = Default" [F10]

N054 · Omkar asks Vaishali what the plus sign in Karad Forgings' A plus actually means. Why not just call it A?

> 1 S: zoom on "A+" · "A" · "A−" notches inside the A category

N055 · Vaishali explains that plus and minus are modifiers showing where the borrower sits inside that letter band: A plus is slightly stronger than plain A, while A minus sits slightly lower, closer to triple-B plus.

> 1 N: "Modifiers (+ / −): show relative standing within a category (A+ > A > A−)" [F10]

N056 · On short-term instruments, domestic agencies use a clean A-one-plus down to A-four and D scale, where A-one-plus carries the lowest risk weight of twenty percent.

> 1 N: "Short-term scale: A1+ (20%) · A1 (30%) · A2 (50%) · A3 (100%) · A4 & D (150%)" [F11]

N057 · Look at how those long-term corporate ratings translate directly into Basel Three risk weights on a bank's capital sheet: triple-A attracts twenty percent, double-A thirty percent, single-A fifty percent, triple-B one hundred percent, and double-B or below jumps to one hundred fifty percent.

> 1 C: "Long-term Corporate & NBFC (excl. CIC) Risk Weights: AAA 20% · AA 30% · A 50% · BBB 100% · BB & below 150%" [F11]

N058 · Keep one memory line for the scale: plus sits a step higher, minus sits a step lower, triple-B minus is the investment floor.

> 1 B: "Hook 3: Plus sits a step higher, minus sits a step lower, triple-B minus is the investment floor"

N059 · Now ask what happens when a large corporate borrower refuses to get rated, or quietly drops its rating after a bad year so the bank does not see a downgrade.

> 1 S: Unrated Corporate Rule Card opens with ₹100 cr and ₹200 cr gates

N060 · Normally, an unrated corporate claim attracts a one hundred percent risk weight. Why did the Reserve Bank add two tough penalty gates on top of that? To stop large borrowers from hiding behind "unrated" status to save capital.

> 1 N: "Standard unrated corporate risk weight = 100% (subject to two 150% penalty gates)" [F12]

N061 · Penalty gate one: if a corporate or non-banking finance company, other than a Core Investment Company, has total banking-system exposure of more than two hundred crore rupees and stays unrated, it attracts a punitive one hundred fifty percent risk weight.

> 1 N: "Gate 1: Unrated corporate / NBFC (excl. CIC) with banking exposure > ₹200 crore → 150% RW" [F12]

N062 · Penalty gate two catches rating dropouts: if a corporate or non-banking finance company has total banking exposure of more than one hundred crore rupees, was rated earlier, and subsequently becomes unrated, it also jumps to a one hundred fifty percent risk weight.

> 1 N: "Gate 2: Exposure > ₹100 crore, previously rated, now unrated → 150% RW" [F12]

N063 · Add one neat exception: exposures to Core Investment Companies, whether rated or unrated, stay at a flat one hundred percent risk weight, and no unrated corporate may get a risk weight better than its own home sovereign.

> 1 N: "Exception: Core Investment Companies (CICs) = 100% (rated or unrated)" [F12]

N064 · Hold the two penalty thresholds in one breath: over one hundred crore dropped, or over two hundred crore unrated, jumps to one hundred fifty.

> 1 B: "Hook 4: Over ₹100 cr dropped, or over ₹200 cr unrated → 150% RW"

N065 · One last idea before our case: ratings are not carved in stone; they change over time. Why did Karad Forgings still hold an external A plus while Bhima Bank's internal sheet already turned weak?

> 1 S: Rating Migration Matrix appears alongside Point-in-Time vs Through-the-Cycle comparison

N066 · Because external agencies usually rate Through-the-Cycle — looking across a full multi-year economic cycle so grades stay stable and only move when stress looks lasting.

> 1 N: "External Rating = Through-the-Cycle (TTC) · stable across business cycles" [F13]

N067 · A bank's internal rating, by contrast, is usually Point-in-Time — reacting quickly to this quarter's stretched receivables, bounced cheques, or cash-flow dip.

> 1 N: "Internal Rating = Point-in-Time (PiT) · reacts quickly to current stress" [F13]

N068 · When a borrower's rating moves up or down over a year — say from single-A down to triple-B — banks track those shifts in a Rating Migration or Transition Matrix to see how fast credit quality is drifting and whether capital or pricing must be adjusted.

> 1 N: "Rating Migration / Transition Matrix tracks upgrades, downgrades, and default shifts over time" [F13]

N069 · So what one line does Omkar write for Bhima Bank's credit committee on Karad Forgings? External A plus reflects a Through-the-Cycle agency view for risk weighting, while our Point-in-Time internal rating flags current receivable stress — recommend senior committee review and risk-adjusted pricing before sanction.

> 1 G: "Omkar's committee line: External A+ ≠ green light · Escalate on weak internal PiT rating"

N070 · Quick check before we leave Kolhapur. A corporate borrower with one hundred forty crore rupees of total banking exposure was rated single-A last year, and this year refuses to renew its rating so it becomes unrated. What risk weight applies?

> 1 H: 5 s · C: "Check: ₹140 cr exposure, previously rated A, now unrated — what risk weight?"

N071 · One hundred fifty percent. Because its aggregate banking exposure exceeds one hundred crore rupees and it was rated earlier before becoming unrated, the dropout penalty applies immediately.

> 1 G: "Answer: 150% RW (> ₹100 cr previously rated → now unrated)"

## Chapter 5 · Case Study: Wardha Mercantile Bank, Dhule Branch

N072 · Let us step into a fresh branch to test everything together. At Wardha Mercantile Bank's Dhule branch, Chief Manager Charulata and Credit Officer Dattatray are reviewing the annual renewal of Khandesh Textiles Limited, run by promoter Vilas.

> 1 S: Wardha Mercantile Bank, Dhule branch · Charulata and Dattatray reviewing Khandesh Textiles Ltd. file

N073 · Khandesh Textiles has aggregate banking-system exposure of two hundred forty crore rupees. Last year it never obtained an external rating, and Vilas says he prefers to stay unrated this year too.

> 1 N: "Khandesh Textiles Ltd. (Vilas) · Aggregate banking exposure: ₹240 crore · Never rated"

N074 · Inside Wardha Mercantile Bank, Dattatray runs the three-pillar internal model on Khandesh Textiles: Financial carries forty percent weight and scores sixty-five, Business carries thirty-five percent and scores eighty, and Management carries twenty-five percent and scores eighty.

> 1 N: "Internal model: Financial 65 (40%) · Business 80 (35%) · Management 80 (25%)"

N075 · Meanwhile, Vilas argues that because the branch is charging him ten percent interest today, that lower interest rate should give him extra points inside his credit rating score. And he offers an extra warehouse as collateral hoping to lift his borrower rating.

> 1 N: "Vilas's two claims: (1) count 10% interest rate as rating input · (2) extra warehouse lifts Obligor Rating"

N076 · Let us work through five exam-style questions for Charulata and Dattatray, one at a time. Question one: compute Khandesh Textiles' weighted internal score on your basic calculator using the three pillars on the board. Stop the video if you need longer.

> 1 H: 15 s · C: "Case Q1: Financial 65 (40%) · Business 80 (35%) · Management 80 (25%) · Compute score"

N077 · Check your three steps. Sixty-five times zero point four zero equals twenty-six. Eighty times zero point three five equals twenty-eight, giving a running total of fifty-four. Eighty times zero point two five equals twenty, bringing the final score to seventy-four out of one hundred.

> 1 G: "A1: 26 + 28 + 20 = 74.0 / 100 (Check: (2600 + 2800 + 2000) ÷ 100 = 74.0)"

N078 · Do not mix up weighted averaging with a simple average: a plain average of sixty-five, eighty, and eighty would give seventy-five, wrongly ignoring that weaker Financial Risk carries the heaviest forty percent weight.

> 1 N: "Near-miss check: simple average (75) ignores heavier 40% Financial weight"

N079 · Question two. How should Dattatray respond to Vilas's demand to include his ten percent interest rate as a positive input inside the internal credit rating model?

> 1 H: 5 s · C: "Case Q2: Should the 10% interest rate be added as an input to the credit rating model?"

N080 · Reject it cleanly. The interest rate charged on an account is an outcome decided after the rating is finalised, never an input into calculating the rating. The near miss is treating interest coverage ratio the same way: interest coverage is a valid financial input, whereas the bank's lending rate itself is not.

> 1 G: "A2: No — lending rate is an output, never an input (ICR is a valid input, lending rate is not)"

N081 · Question three. Because Khandesh Textiles has aggregate banking exposure of two hundred forty crore rupees and stays unrated, what Basel Three risk weight must Wardha Mercantile Bank apply?

> 1 H: 5 s · C: "Case Q3: ₹240 cr banking exposure, unrated — what Basel III risk weight?"

N082 · One hundred fifty percent. Because total exposure from the banking system exceeds two hundred crore rupees, an unrated corporate loses the standard one hundred percent weight and jumps to one hundred fifty percent. Many officers mistakenly pick one hundred percent here, forgetting the two hundred crore rupee ceiling for unrated exposures.

> 1 G: "A3: 150% RW (unrated corporate with banking exposure > ₹200 crore, not 100%)"

N083 · Question four. Vilas pledges an extra warehouse hoping to raise his company's Obligor Rating. Will that extra warehouse lift the Obligor Rating, or does it improve a different rating?

> 1 H: 5 s · C: "Case Q4: Extra warehouse pledged — lifts Obligor Rating or Facility Rating?"

N084 · It improves the Facility Rating by lowering Loss Given Default, not the Obligor Rating. Do not confuse collateral comfort with repayment capacity: the Obligor Rating depends strictly on the borrower's own Probability of Default.

> 1 G: "A4: Improves Facility Rating (LGD), NOT Obligor Rating (PD)"

N085 · Question five. Suppose six months later Khandesh Textiles finally obtains an external rating of single-A, while its internal score at Wardha Mercantile Bank drops by two notches because yarn prices fell. Why is the external rating slower to move than the bank's internal score?

> 1 H: 6 s · C: "Case Q5: Why does external rating move slower than internal rating?"

N086 · Because external agencies rate Through-the-Cycle to filter out short-term bumps, whereas a bank's internal rating is Point-in-Time and captures immediate operating stress. Avoid assuming the agency missed the data: the two systems deliberately measure across different time horizons.

> 1 G: "A5: External = Through-the-Cycle (stable) · Internal = Point-in-Time (fast reaction)"

## Chapter 6 · Quick-Fire Past-Exam Checks & Closing

N087 · Before we wrap up, let us run five quick past-exam checks on rating details our case did not touch. First: in India's CAMELS supervisory rating framework for banks, what does the letter S stand for?

> 1 H: 5 s · C: "Quick-fire 1: What does 'S' stand for in India's CAMELS framework?"

N088 · Systems and controls. Under Indian banking supervision, CAMELS stands for Capital adequacy, Asset quality, Management, Earnings, Liquidity, and Systems and controls — do not confuse it with Sensitivity alone.

> 1 G: "QF1: Systems and controls (India's CAMELS)" [F14]

N089 · Second: in Altman's Z-score bankruptcy prediction model for manufacturing firms, a score of one point five places the borrower in which zone — Safe, Grey, or Distress?

> 1 H: 5 s · C: "Quick-fire 2: Altman Z-score = 1.5 — Safe, Grey, or Distress zone?"

N090 · Distress zone. Any Z-score below one point eight one signals financial distress, between one point eight one and two point nine nine is the grey zone, and above two point nine nine is the safe zone.

> 1 G: "QF2: Distress zone (< 1.81 distress · 1.81–2.99 grey · > 2.99 safe)" [F14]

N091 · Third: under the Reserve Bank's Capital Adequacy Directions, what risk weight applies to a long-term corporate claim rated triple-A by an accredited domestic agency?

> 1 H: 5 s · C: "Quick-fire 3: Long-term corporate rated AAA — what risk weight?"

N092 · Twenty percent. Triple-A attracts twenty percent, double-A thirty percent, single-A fifty percent, triple-B one hundred percent, and double-B or below one hundred fifty percent.

> 1 G: "QF3: 20% risk weight for AAA long-term corporate claims" [F11]

N093 · Fourth: for a corporate bond to qualify for Partial Credit Enhancement from banks, what is the minimum standalone credit rating required — and what is the investment-grade cut-off?

> 1 H: 5 s · C: "Quick-fire 4: Minimum rating for investment grade / Partial Credit Enhancement?"

N094 · Triple-B minus or better. Triple-B minus is the floor of investment grade on domestic long-term rating scales and the benchmark threshold for Partial Credit Enhancement.

> 1 G: "QF4: BBB− (triple-B minus) and above" [F10]

N095 · Fifth: besides Fitch, Moody's, and Standard and Poor's, which agency based at India's International Financial Services Centre did the Reserve Bank permit in July two thousand twenty-five for rating non-resident corporates?

> 1 H: 5 s · C: "Quick-fire 5: Which IFSC agency was added by RBI in July 2025?"

N096 · CareEdge Global IFSC Limited, following the same twenty to one hundred fifty percent risk-weight ladder from triple-A down to double-B and below.

> 1 G: "QF5: CareEdge Global IFSC Limited (RBI circular Jul 10, 2025)" [F9]

N097 · Now pause for a quiet moment and pull four names from memory without looking back: what are the four core pillars a bank weighs inside an internal credit rating model?

> 1 H: 8 s · C: "Closing recall: Name the 4 pillars of an internal credit rating model"

N098 · Financial Risk, Business or Industry Risk, Management Risk, and Facility or Security Risk.

> 1 G: "4 Pillars: Financial · Business/Industry · Management · Facility/Security"

N099 · Next time you open a corporate credit note at your branch, glance at both ratings side by side and ask yourself which one is Point-in-Time and which one is Through-the-Cycle.

> 1 S: Kolhapur desk · Omkar neatly signs his one-line committee note on Karad Forgings

N100 · Carry this homework question into our next class: if a bank wants to transfer credit risk to another market participant without selling the loan — or check a borrower's credit bureau history across all banks — what instruments and institutions does the Reserve Bank of India provide?

> 1 H: 8 s · C: "Homework for C24: Transferring credit risk without selling the loan & credit bureau checks"

N101 · Hold that clear line between the borrower's score and the loan's score, and I will meet you back at the Kolhapur desk when we open credit derivatives and credit bureaus next time.

> 1 S: closing card "Next Class: Credit Derivatives and Credit Information Companies" · fade out
