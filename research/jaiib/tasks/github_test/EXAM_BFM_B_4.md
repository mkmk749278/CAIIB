# EXAM_BFM_B_4: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_4.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **CAIIB Bank Financial Management (BFM)**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes

### Class B04

**Warm-up**
N001: Picture Cologne, Germany, on June twenty-sixth, nineteen seventy-four. A small bank called Bankhaus Herstatt traded heavily in foreign exchange. That morning, other banks paid it Deutsche marks in Germany, expecting Herstatt to pay them US dollars later the same day in New York.
N002: At half past three in Frankfurt, half past ten in the morning in New York, the German supervisor shut Herstatt down. What happened to those dollars?
(pause 4 seconds)
N003: They never came. Herstatt's New York bank froze its dollar payments, so counterparties who had paid in full got nothing back in the other time zone. That foreign exchange settlement failure still carries the bank's name, Herstatt risk, and by the end of nineteen seventy-four it pushed the Group of Ten central bank governors to set up the Basel Committee on Banking Supervision, BCBS.
N004: That also answers last class's closing question about why bank regulators from many countries meet in a small Swiss town: the Bank for International Settlements, BIS, the central banks' own bank, has its head office in Basel, Switzerland, and the committee meets there, so its rules carry the town's name.
(pause 4 seconds)
N005: First, your two quick sums from last class. The standard deviation of eight, ten and twelve: what did you get?
(pause 5 seconds)
N005a: One point six three. The mean is ten, the squared deviations four, zero and four add to eight, divide by three for two point six six six seven, and the square root is one point six three.
N006: And half a per cent a day, over two hundred and fifty trading days?
(pause 5 seconds)
N006a: About seven point nine one per cent a year: the square root of two hundred and fifty is fifteen point eight one, times zero point five.
N007: Keep that root-of-time step handy, because you'll see it again when we reach market risk.
N008: By the end of this class you'll know why banks are regulated at all, what each Basel accord added, when each reached India, and how to work two capital sums on your basic calculator.

**The bank that closed at half past three**
N015: Hold one pattern as we walk those fifty years: a failure, then a rule. Every Basel accord is the answer to a failure, so watch for the failure each time.
(pause 1 seconds)

**Chapter 1 · Why banks are regulated, and who writes the rules**
N016: First, why regulate banks at all? A shop that fails hurts its owner. Why is a bank different?
(pause 4 seconds)
N017: Three reasons. One, a bank runs mostly on other people's money: deposits. Its own capital is a thin slice. So the first aim of supervision is to protect depositors.
N018: Two, contagion. One bank's failure makes people doubt the next one, and a run can spread. Herstatt showed it can cross borders in hours.
N019: Three, the payment system runs through banks. If the pipes stop, salaries, trade and markets stop. That's systemic risk, from our first class.
N020: Now, the old way of regulating was fixed rules. Fixed ratios, directed lending, controlled rates. As markets were freed, that stopped working. A fixed rule can't tell a safe loan from a risky one.
N021: So regulators moved to risk-based rules: the more risk a bank takes, the more capital it must hold. That single idea sits beneath all of Basel.
(pause 3 seconds)
N022: Now the rule-writers. The committee sits at the BIS in Basel, Switzerland. Its aim is to strengthen banking supervision worldwide so the financial system stays stable. It began with ten countries and today has forty-five member institutions from twenty-eight jurisdictions.
N022a: The BIS itself is much older, from nineteen thirty. And India sits at the committee's table too. Our member is the Reserve Bank of India.
N023: Basel, Switzerland. Link the committee's name to the Swiss town once, and that mark is yours.
N024: Now a common misconception among officers. When the Basel Committee announces a rule, does it become law in India from that day?
(pause 4 seconds)
N025: No. The committee has no power of law. Its standards are minimums that member jurisdictions agree to write into their own rules. A Basel standard binds an Indian bank only when RBI writes it into its directions, and RBI may set stricter norms.
N026: Two more names. In nineteen seventy-five came the Basel Concordat. It settles how the home supervisor, where a bank's head office is, and the host supervisor, where its branch abroad is, share the job of supervising it.
N027: And in nineteen ninety-seven, the Core Principles for Effective Banking Supervision: twenty-five principles then, and twenty-nine since the twenty twelve revision, a number the April twenty twenty-four update kept. These are the rules for supervisors, not for banks.
N027a: One of those twenty-nine is worth a name, because it brings back our nineteen seventy-five story of who watches a foreign branch. Principle Thirteen: home and host relationships.
N027b: Don't mix it up with number ten. Principle Ten is about the reports that a bank sends to its supervisor.
N028: Check yourself on one detail: if a new Basel standard comes out today, does it bind your bank tomorrow?
(pause 4 seconds)
N029: Not until RBI adopts it. And how many Core Principles guide supervisors today?
(pause 4 seconds)
N030: Twenty-nine. So the whole foundation is plain: more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it.
[MIND MAP ON SCREEN: lesson-map node 1 "why regulate · B-C-B-S"]
(pause 1 seconds)

**Chapter 2 · Basel One: capital against credit risk**
N031: Now let's put a number on more risk, more capital. Through the nineteen eighties, big international banks let their capital run thin while their lending grew, so Basel One was the answer.
(pause 3 seconds)
N033: Basel One came in July nineteen eighty-eight. Capital had to be at least eight per cent of risk-weighted assets, with core Tier One at least four per cent, and banks had until the end of nineteen ninety-two to meet it.
N034: Notice what it measured: credit risk only, the risk that a borrower doesn't pay. Market risk and operational risk weren't in it.
N035: Now, risk-weighted simply means that a rupee lent to the government and a rupee lent to a company do not carry the same risk, so each asset sits on a shelf with its own weight.
(pause 2 seconds)
N036: Cash, and claims on central governments and central banks, zero per cent. Claims on other banks, at least the short-term ones, twenty per cent. Home loans fully secured by a mortgage, fifty per cent. Loans to companies and everything else, one hundred per cent.
N037: The ratio is capital divided by risk-weighted assets. You know it as CRAR, the capital to risk-weighted assets ratio, also called the Cooke ratio after the committee's chairman at the time. Always keep capital on top.
N038: Let's work one together with simple figures. Government securities fifty crore, home loans fully secured by mortgage eighty crore, company loans one hundred crore, and capital fourteen crore.
N039: Weight each asset. Fifty at zero per cent is zero. Eighty at fifty per cent is forty. One hundred at one hundred per cent is one hundred. Total risk-weighted assets come to one hundred and forty crore.
N040: Now divide capital by risk-weighted assets: fourteen divided by one hundred and forty is zero point one, or ten per cent, comfortably above the eight per cent minimum.
N041: Capital itself sits in two layers. Tier One is the core cushion: paid-up equity, disclosed reserves, and perpetual non-cumulative preference shares, meaning preference capital with no maturity date whose skipped dividends do not pile up for later.
N042: Tier Two is the softer supplement: general provisions, hybrid instruments that mix debt and equity, revaluation reserves, and subordinated debt, which is long-term borrowing repaid only after depositors are paid in full.
N042a: Because Tier Two is softer, Basel One put four caps on it: total Tier Two could not exceed Tier One; subordinated debt could not exceed half of Tier One; general provisions could not exceed one point two five percentage points of risk-weighted assets; and latent revaluation reserves, meaning unrealised paper gains on securities held at old cost, counted only after a fifty-five per cent discount, a figure you'll meet again in today's Indian rules.
N043: Your turn. Same bank, risk-weighted assets one hundred and forty crore, but now Tier One is six crore and Tier Two is eight crore. What is the CRAR? Pause the video and work it out.
(pause 10 seconds)
N044: If you got ten per cent from fourteen over one hundred and forty, watch that slip: Tier Two cannot exceed Tier One, so only six of the eight crore counts, giving total eligible capital of twelve crore.
N045: Twelve divided by one hundred and forty gives about eight point five seven per cent. Cap Tier Two first, then divide.
N046: Basel One worked, but it was blunt. A loan to the best-rated company and to the weakest company both carried one hundred percent. It saw only credit risk. It gave little credit for spreading risk or for most security. And banks could move good assets off the books to look better.
N047: Before we move on, under Basel One, what risk weight does a loan to a top-rated blue-chip company carry?
(pause 4 seconds)
N048: One hundred per cent, the same as any company. And what is the cap on subordinated debt as a share of Tier One?
(pause 4 seconds)
N049: Half. That is Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One.
[MIND MAP ON SCREEN: lesson-map node 2 "Basel One · 8% · weights · tiers"]
(pause 1 seconds)

**Chapter 3 · Nineteen ninety-six: market risk joins**
N050: Now look at what Basel One left out: which two risks had no capital charge in nineteen eighty-eight?
(pause 4 seconds)
N051: Market and operational. Through the early nineties, banks traded far more: bonds, currencies, shares. Losses on prices, market risk, had no capital against them. So in January nineteen ninety-six the committee amended the accord.
N052: The amendment added a capital charge for market risk, effective from the end of nineteen ninety-seven. In the July twenty twenty-four paper, which risk the nineteen ninety-six amendment added was a straight one-mark question.
N053: And for the first time, banks could use their own internal models to measure the risk: value at risk, VaR, the worst loss they are ninety-nine per cent sure not to exceed. The standardised method stayed for banks without approved models.
N054: The internal model had to meet fixed standards: computed daily, at ninety-nine per cent one-tailed, meaning looking only at the loss side, over a ten-trading-day holding period, using at least one year of past data updated at least every three months.
N055: Ten trading days, though a bank may compute one-day VaR and scale it up. How do you scale from one day to ten days?
(pause 4 seconds)
N056: Multiply by the square root of ten, the root-of-time rule from last class.
N057: Now the daily capital charge itself. Each day the bank holds the higher of two numbers: yesterday's VaR, or the average of the last sixty business days times a multiplication factor.
N058: The supervisor sets that factor at a minimum of three, and adds a plus of up to one if back-testing, checking past VaR forecasts against actual daily losses, shows the model has missed too often. So the factor is never below three.
N059: Then multiply that market-risk charge by twelve point five, because one divided by eight per cent is twelve point five, reversing the eight per cent ratio to turn a capital charge back into risk-weighted assets that sit alongside credit risk.
N060: Let's work one together. Yesterday's VaR is six crore, the sixty-day average is five crore, and the factor is three. First, five times three gives what?
(pause 4 seconds)
N061: Fifteen crore. Higher of six and fifteen is fifteen crore, so the market-risk charge is fifteen crore. Multiply by twelve point five and you get one hundred and eighty-seven point five crore of risk-weighted assets.
N062: Now your turn on a bad trading day. Yesterday's VaR is twenty crore, the sixty-day average is five crore, and the factor is three point four. What is the market-risk charge? Pause the video and work it out.
(pause 10 seconds)
N063: Twenty crore. Five times three point four is seventeen. Higher of twenty and seventeen, twenty. Yesterday wins when a single day is that bad.
N064: One more piece from nineteen ninety-six: Tier Three capital. It was short-term subordinated debt of at least two years' original maturity, unsecured and fully paid, allowed to cover market risk only, up to two hundred and fifty per cent of the Tier One used for market risk.
N065: Watch out for one classic slip: Tier Three no longer exists because Basel Three removed it. Any option claiming Tier Three covers credit risk, or that banks still hold it today, is wrong.
N066: One quick pause before Basel Two: what is the lowest multiplication factor a supervisor can set, and which risk could Tier Three cover?
(pause 5 seconds)
N068: Three, and market risk only. So nineteen ninety-six adds market risk at the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets.
[MIND MAP ON SCREEN: lesson-map node 3 "1996 · market risk · models"]
(pause 1 seconds)

**Chapter 4 · Basel Two: three pillars and a menu**
N069: In nineteen ninety-six, what could banks use for the first time to measure risk?
(pause 4 seconds)
N070: Their own internal models. Basel Two carried that idea to credit risk too, issued in June two thousand four with a comprehensive version in June two thousand six, answering Basel One's bluntness of one weight for every company.
N071: Basel Two stands on three pillars. Pillar One, minimum capital. Pillar Two, supervisory review: the bank assesses its own capital, and the supervisor checks it. Pillar Three, disclosure, so the market can judge the bank.
N072: Capital, review, disclosure: learn them in that order. The three pillars came up in December twenty twenty-four and again in June twenty twenty-six.
N073: Pillar One now covers three risks. Credit risk, market risk from nineteen ninety-six, and a new one: operational risk, the risk from failed processes, people, systems or outside events, which, as you saw in our first class, leaves out strategic and reputational risk.
N074: For each risk there is a menu, from simple to sophisticated. Credit risk first: the Standardised Approach uses external credit ratings, while the Internal Ratings Based approach, IRB, uses the bank's own rating system with supervisory approval.
N075: IRB comes in two forms built around four plain banking inputs: PD is probability of default, the chance a borrower misses payment; LGD is loss given default, the share lost after recovery; EAD is exposure at default, the amount outstanding when default hits; and M is effective maturity.
N076: Under Foundation IRB, the bank estimates only PD itself and the supervisor gives the rest. Under Advanced IRB, the bank estimates PD, LGD and EAD, and works out M too. December twenty twenty-six tested exactly which inputs belong to which.
N077: Operational risk has its own menu. Basic Indicator Approach, the simplest. Then the Standardised Approach. Then the Advanced Measurement Approaches, the bank's own model. Market risk keeps the nineteen ninety-six choice: standardised or internal model.
N078: Basel Two also pushed home and host supervisors to cooperate much more closely, with the home supervisor taking the lead, a detail that came up directly in the December twenty twenty-three paper.
N078a: Some answer keys on the internet say Basel Three here. The committee's own history says it about Basel Two. So stay with Basel Two.
N079: As for scope, it applies to a banking group on a consolidated basis, taking the bank and its financial group together so the same capital isn't counted twice, while also testing each bank stand-alone. Investments in insurance subsidiaries are, in principle, deducted from capital.
N080: India adopted Basel Two in two steps. Foreign banks here, and Indian banks with branches abroad, from the thirty-first of March, two thousand eight. All other commercial banks by the thirty-first of March, two thousand nine. Local area banks and regional rural banks were left out.
N081: Indian banks started at the simple end: Standardised Approach for credit risk and Basic Indicator for operational risk. And RBI kept its minimum CRAR at nine per cent, one percentage point above Basel's eight.
N082: Pause on Basel Two for a moment: which pillar handles public disclosure, and under Advanced IRB, which inputs does the bank estimate itself?
(pause 5 seconds)
N084: Pillar Three for disclosure, and all of them under Advanced IRB: PD, LGD, EAD, plus working out M. Three pillars, a menu for each risk, and India starting in two thousand eight and nine at nine per cent.
[MIND MAP ON SCREEN: lesson-map node 4 "Basel Two · 3 pillars · menus · India 2008/09"]
(pause 1 seconds)

**Chapter 5 · Basel Three, and where India stands**
N085: Every accord answers a failure. Which crisis pushed regulators to write Basel Three?
(pause 4 seconds)
N086: The global financial crisis of two thousand seven to two thousand nine. Banks that met the capital rules of the day still failed. Their capital was too thin and too weak in quality, and they ran out of cash.
N087: So Basel Three, issued in two thousand ten and finalised in two thousand seventeen, fixed both: higher-quality capital that absorbs losses while the bank is still running, more of it, and a leverage ratio as a simple cap on borrowing regardless of risk weights.
N087a: The Committee says its aim in one line: to strengthen the regulation, supervision and risk management of banks.
N088: It added buffers built up in good times and drawn down in bad ones, an extra buffer for systemically important banks, a large-exposures limit, and two liquidity ratios: LCR, the liquidity coverage ratio, requiring enough liquid assets to survive thirty days of stress, and NSFR, the net stable funding ratio, requiring stable long-term funding for long-term loans.
N089: Notice that Basel Three did not replace the pillars; it built on them. Basel Two built three pillars and added operational risk; Basel Three kept the pillars and added stronger capital, leverage, buffers, and liquidity.
N090: In India, Basel Three applies from the first of April, twenty thirteen, phased in over the years after. It started with all scheduled commercial banks except local area banks and regional rural banks, and today small finance banks and payments banks follow their own capital rules too.
N091: And RBI applies capital rules at two levels: solo, the bank on its own, and consolidated, the bank with its financial subsidiaries. As in Basel, insurance and non-financial subsidiaries are kept out of the consolidated capital sum.
N092: One final milestone on the road. The final Basel Three reforms, bringing a new standardised approach for credit risk, new market-risk rules and a new operational-risk approach, have been issued and reach India from April twenty twenty-seven. Each gets its own class later in this module.
N093: Check one India detail before our case study: are regional rural banks covered under Basel Three?
(pause 4 seconds)
N095: No, regional rural banks and local area banks were kept out, and today small finance banks and payments banks have their own rules too.
[MIND MAP ON SCREEN: lesson-map node 5 "Basel Three · India 2013 · solo + consolidated"]
(pause 1 seconds)

**A branch case**
N096: Before the practice round, let's work one exam-style case that combines the Basel One risk weights and the nineteen ninety-six market-risk charge. Grab a scrap of paper or hold the figures in two easy pairs.
(pause 1 seconds)
N097: Coastal Bank has two low-weight items: cash twenty crore, and short-term claims on other banks fifty crore. Then two bigger loan books: home loans fully secured by mortgage sixty crore, and company loans one hundred and sixty crore.
N098: Step one: what are Coastal Bank's credit risk-weighted assets? Pause the video and add them up.
(pause 10 seconds)
N099: Cash twenty at zero per cent is zero. Bank claims fifty at twenty per cent is ten. Home loans sixty at fifty per cent is thirty. Company loans one hundred and sixty at one hundred per cent is one hundred and sixty. Ten plus thirty plus one hundred and sixty gives two hundred crore.
N100: Step two: its trading book has yesterday's VaR of two crore, a sixty-day average of one point five crore, and a factor of three. What are the market-risk charge and its risk-weighted assets? Pause and work it out.
(pause 10 seconds)
N101: One point five times three is four point five crore, which is higher than two crore, so the charge is four point five crore. Multiply by twelve point five for fifty-six point two five crore of market risk-weighted assets.
N102: Step three: Tier One capital is fourteen crore and Tier Two is sixteen crore. What is the CRAR on total risk-weighted assets? Pause and calculate.
(pause 10 seconds)
N103: Total risk-weighted assets are two hundred plus fifty-six point two five, giving two hundred and fifty-six point two five crore. Tier Two is capped at Tier One, fourteen crore, so eligible capital is twenty-eight crore. Twenty-eight divided by two hundred and fifty-six point two five gives about ten point nine three per cent, safely above the eight per cent minimum.
N104: Notice the two slips that cost marks in this case: counting all sixteen crore of Tier Two instead of capping it at fourteen, and forgetting to multiply the market-risk charge by twelve point five before adding it to credit risk-weighted assets.

**Past-exam round**
N105: Now let's test how much stayed with you across nine exam-style questions. Tally your score as you go. One: under Basel One, at what discount did latent revaluation reserves count in Tier Two?
(pause 4 seconds)
N106: Fifty-five per cent. Two: which risk did the nineteen ninety-six amendment bring into the accord?
(pause 4 seconds)
N107: Market risk. Three: under Foundation IRB, which input does the bank estimate itself?
(pause 4 seconds)
N108: PD, probability of default, alone; the supervisor supplies the rest. Four: which Basel accord demanded an even greater degree of cooperation between home and host supervisors?
(pause 4 seconds)
N109: Basel Two. Five, three short statements. One: Basel One, as issued in nineteen eighty-eight, covered credit risk only. Two: Basel Two added operational risk. Three: Tier Three covered credit risk. Which are true?
(pause 8 seconds)
N110: One and two only; Tier Three was for market risk alone. Six: from which date did Basel Three apply in India?
(pause 4 seconds)
N111: The first of April, twenty thirteen, phased in. Seven, a calculation with no options: yesterday's VaR is nine crore, the sixty-day average is four crore, and the factor is three point two. What are the market-risk charge and its risk-weighted assets? Pause and calculate.
(pause 10 seconds)
N112: Four times three point two is twelve point eight crore, higher than nine, so the charge is twelve point eight crore; times twelve point five gives one hundred and sixty crore of risk-weighted assets. Eight: which of these is not part of Basel Three? A, a leverage ratio. B, the liquidity coverage ratio. C, Tier Three capital. D, a buffer built in good times.
(pause 6 seconds)
N113: C, because Basel Three removed Tier Three. Last, question nine, and read the word except. The Basel definition of operational risk covers all of these except two: failed internal processes, outside events, strategic risk, reputational risk. Which two are left out?
(pause 6 seconds)
N113a: Strategic risk and reputational risk. If you got seven or more right, you have the Basel timeline down; otherwise replay the chapter you missed.

**The map, from memory**
N114: Now the whole fifty-year road from memory. Say each milestone out loud before I say it. Nineteen seventy-four?
[MIND MAP ON SCREEN: the Basel road, empty milestones]
(pause 4 seconds)
N115: Herstatt fails, and the Group of Ten set up BCBS at the BIS in Basel; more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it. Nineteen eighty-eight?
[MIND MAP ON SCREEN: milestone 1974 fills]
(pause 4 seconds)
N116: Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One. Nineteen ninety-six?
[MIND MAP ON SCREEN: milestone 1988 fills]
(pause 4 seconds)
N117: Market risk joins: the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets. Two thousand four, and then two thousand ten?
[MIND MAP ON SCREEN: milestone 1996 fills]
(pause 4 seconds)
N118: Two thousand four brings Basel Two with three pillars and operational risk, reaching India in two thousand eight and nine at nine per cent; and two thousand ten brings Basel Three after the crisis, keeping the pillars while adding stronger capital, leverage, buffers, and liquidity, reaching India from twenty thirteen.
[MIND MAP ON SCREEN: milestone 2004 fills on "Two thousand four", milestone 2010 on "two thousand ten"]
(pause 1 seconds)

**Close**
N120: That covers why banks are regulated, what each Basel accord added and why, when each reached India, and how to work a Basel One CRAR and a nineteen ninety-six market-risk charge on a basic calculator.
N121: One thinking exercise before next class: Pillar One holds capital for three risks. Name them, then name one risk your own branch faces that none of the three covers.
N122: And carry one question with you until then: if the bank assesses its own capital, who checks the bank's check?
(pause 4 seconds)
N123: That's fifty years of Basel in one stretch. Let the timeline settle, and in the next class we'll open Pillars Two and Three.

### Class B04b

**Warm-up**
N001: Picture a branch that meets every Pillar One ratio, yet half its loans sit in one struggling industry and interest rates jump overnight against its fixed deposits. Neither of those risks carries a Pillar One capital charge.
N002: That takes us straight to last class's thinking exercise: Pillar One holds capital for three risks. Which three?
(pause 4 seconds)
N003: Credit risk, market risk and operational risk. Now think of one real risk your own branch faces that none of those three covers.
(pause 4 seconds)
N004: Good answers include too many loans to one borrower or industry, called concentration risk; interest rates moving against the bank's loans and deposits, called interest rate risk in the banking book; running short of cash; a poor strategic decision; or a hit to the bank's reputation. Every one is real, and none has a Pillar One charge.
N005: That also answers last class's closing question about who checks the bank's own check: Pillar Two puts two mirrors facing each other, the bank checking itself and the regulator checking the bank, while Pillar Three opens a shop window so the market can see it all. Today we cover both.

**Chapter 1 · Pillar Two: the four principles**
N006: Start with the purpose. Pillar One is a minimum, for three risks. Pillar Two's job, in Basel's words, is to make sure banks have enough capital for all the risks in their business, and to push them to manage risk better.
N007: In India, RBI calls Pillar Two the Supervisory Review and Evaluation Process, SREP. Hold on to that name, because we come back to it in full shortly.
N008: Pillar Two closes three kinds of gap: risks Pillar One counts only partly, like credit concentration; risks Pillar One does not count at all, like interest rate risk in the banking book or strategic risk; and forces outside the bank, like the business cycle.
N008a: Pillar Two has one more job. Some banks use their own models under Pillar One, and somebody must keep checking that those models still deserve it.
N009: Watch a common coaching-key slip: some notes say Pillar Two asks for capital against credit, market and operational risk. That is Pillar One's list. Pillar Two's answer is all material risks, meaning those three plus everything Pillar One misses.
N010: And one more idea people miss. More capital is not the only answer to more risk. Basel says a bank can also tighten limits, raise provisions, and fix its controls. Capital can't stand in for a broken process.
N011: Basel laid down four key principles for supervisory review. Think of the first one: who should assess the bank's capital first, before anyone else steps in?
(pause 4 seconds)
N012: The bank itself. Principle one: a bank should have a process for judging its overall capital against its risk profile, and a strategy for keeping its capital there.
N013: Principle two: the supervisor reviews and evaluates that process, and acts if it is not satisfied. Principle three: the supervisor expects banks to operate above the minimum ratios, and can require more than the minimum.
N014: Principle four: the supervisor should step in early, before capital falls below the minimum, and demand quick repair if it does.
N015: Here is a clean way to remember them, using RBI's own split: Principles One and Three are what is expected of the bank, while Principles Two and Four are the supervisor's job.
N016: In June twenty twenty-three the paper asked which option is not one of these four principles. In December twenty twenty-three it simply asked how many there are.
N017: Under Principle Three, banks run above the minimum because ratios move as business moves, raising fresh capital in a hurry is costly, and dropping below the line is serious. A cushion is simply practical sense.
N018: And under Principle Four, early intervention lets the supervisor watch the bank more closely, restrict its dividends, ask for a capital restoration plan, or demand fresh capital right away.
N019: Pause on those four principles: which two describe the supervisor's job?
(pause 4 seconds)
N020: Two and four.
(pause 3 seconds)
N021: So hold Pillar Two cleanly: Pillar Two covers all material risks, not just Pillar One's three, with Principles One and Three on the bank and Principles Two and Four on the supervisor.
[MIND MAP ON SCREEN: lesson-map node 1 "Pillar 2 · 4 principles · all risks"]
(pause 1 seconds)

**Chapter 2 · The bank's own mirror: ICAAP**
N022: Principle One asks every bank to run an internal capital assessment process. What is that process called?
(pause 4 seconds)
N023: The Internal Capital Adequacy Assessment Process, ICAAP. Say the full form slowly once, because it is asked directly: Internal, Capital, Adequacy, Assessment, Process.
N024: Under it, the bank makes its own assessment of all its risks and holds enough capital for them, on top of its Pillar One calculation.
N025: ICAAP was asked in every shift of July twenty twenty-four, and again in December twenty twenty-six, mostly who approves it and what goes into the document.
N026: Every bank must maintain an ICAAP at two levels: solo, for each banking entity in the group, and consolidated, for the group as a whole. Even a foreign bank operating in branch mode here must prepare one for its Indian business.
N027: Now pause on ownership: who bears ultimate responsibility for the ICAAP, the risk department or someone higher?
(pause 4 seconds)
N028: The Board of Directors. Ultimate responsibility for designing and running the ICAAP belongs to the Board, or to the chief executive officer for a foreign bank in branch mode. The Board approves its structure, and at least once a year checks and documents whether it is meeting its objectives.
N029: Beneath the Board sit the risk function and the Chief Risk Officer, CRO, independent of business lines and reporting straight to the top. The Board also needs a management information system, MIS, that delivers the full risk picture on time, including off-balance-sheet exposures.
N030: Every material risk goes into the ICAAP. RBI's illustrative list has fifteen items; you don't need all fifteen by heart, just know the major ones: interest rate risk in the banking book, concentration, liquidity, settlement risk when a trade fails to settle, reputational, strategic, model risk when a bank's own formula misreads risk, and the newer ones, cyber and outsourcing.
N030a: So what does a serious ICAAP look like? Basel looks for five things. The Board watches. Capital is properly assessed. Every risk is counted, not only the easy ones. Results are reported. And someone inside the bank checks the whole process.
N031: RBI also names one risk specifically for Indian borrowers: currency-induced credit risk. When a borrower holds an unhedged foreign currency loan and the rupee falls, their repayment trouble turns into the bank's credit loss, so the ICAAP must quantify it.
N032: A small bank does not need a complex mathematical model. The rule is proportionality, meaning the sophistication matches the bank's size and complexity; a simple bank can start from its biggest losses over the last three to five years and a short list of its main risks.
N033: Still, every ICAAP must look forward rather than just backward, be reviewed independently, and include stress tests, the what-if tests from our second class.
N034: Stress-testing depth scales by bank size, measured by total risk-weighted assets, where one billion equals one hundred crore. Group A, above two thousand billion rupees or two lakh crore, runs the full programme including regular reverse stress tests. Group B sits between five hundred billion and two thousand billion, or fifty thousand crore to two lakh crore. Group C, below five hundred billion or fifty thousand crore, runs at least simple sensitivity tests that shock one variable at a time.
N035: Reverse stress test: start from the result, the bank's capital wiped out, and ask what would have to happen to get there. The big banks must do it regularly.
N036: Then comes the paper itself. The Board-approved ICAAP document goes to RBI's Department of Supervision every year, by the end of the first quarter of the financial year, meaning the end of June. It also looks ahead: how much capital the bank will need in the coming year, and how it plans to get there.
N037: It has eight sections, running from the executive summary to how the bank uses the ICAAP inside daily decisions. RBI expects it to drive real capital allocation, pricing and budgets, not sit unread in a file.
N037c: It reads like a story. A summary, and the background of the bank. Where it stands today and where it wants to go. How much capital that needs. What could go wrong, and how the risks add up. Who has tested it. And how the bank really uses it.
N037d: The last one has a name of its own, the use test. If nobody opens the paper before giving a big loan, the bank has failed the use test.
N037a: Check. Who bears the ultimate responsibility for a bank's ICAAP, and at what levels must it be prepared?
(pause 4 seconds)
N037b: The Board of Directors, and at two levels, solo and consolidated.
N040: So ICAAP is the bank's own forward-looking mirror, solo and consolidated, owned by the Board, and sent to RBI by the end of June.
[MIND MAP ON SCREEN: lesson-map node 2 "ICAAP · Board · all risks · document by end-June"]
(pause 1 seconds)

**Chapter 3 · R-B-I's mirror: SREP**
N041: Now step to the second mirror: what does RBI call Pillar Two in India?
(pause 4 seconds)
N042: SREP, the Supervisory Review and Evaluation Process. The bank inspects itself through the ICAAP, and RBI inspects that self-assessment through the SREP.
N043: Keep that favourite exam pair sharp: ICAAP is done by the bank, while SREP is done by RBI. Any option saying the bank conducts the SREP is wrong.
N044: RBI runs the SREP as part of its risk-based supervision, using the bank's off-site returns and its annual ICAAP document.
N045: During SREP, RBI checks whether the ICAAP fits the bank's size and risks and whether the capital it arrives at is enough. RBI does not try to force the Pillar One ratio and the ICAAP number to match, because they cover different risks.
N046: If RBI is not satisfied, it can require capital above the minimum and set a higher ratio for that bank. That Pillar Two add-on sits on top of the capital buffers you'll meet next class.
N047: RBI can also hold direct dialogue with top management and bring in independent external experts to review the ICAAP.
N047a: Check. Who conducts the SREP, and can RBI ask one bank to hold more than the minimum ratio?
(pause 4 seconds)
N047b: RBI conducts it, and yes, it can, under Pillar Two.
N050: Hold both mirrors side by side: ICAAP is done by the bank, SREP is done by RBI, and RBI can require a Pillar Two capital add-on above the minimum.
[MIND MAP ON SCREEN: lesson-map node 3 "SREP · R-B-I · add-on"]
(pause 1 seconds)

**Chapter 4 · Pillar Three: the shop window**
N051: Now open the shop window: what is Pillar Three built around?
(pause 4 seconds)
N052: Disclosure. The idea is market discipline. If depositors, investors and analysts can see a bank's capital and risks, they reward the careful bank and punish the careless one. So the bank behaves better.
N053: It complements the other two pillars; it doesn't replace them. And it isn't marketing or a way to raise capital. It's information, in fixed formats.
N054: What counts as material, worth disclosing, follows a user test rather than a fixed rupee threshold: if leaving an item out could change a reader's economic decision, it is material.
N055: The Board approves a formal disclosure policy. Disclosures must be checked and consistent with audited accounts, though they do not need to be audited by an external auditor unless RBI specifically requires it.
N056: Now the frequency rule that comes up often: Pillar Three disclosures go out at least half-yearly. Three disclosure format tables go out at least every quarter: capital adequacy, general credit risk, and credit risk under the standardised approach, numbered DF two, DF three and DF four.
N056a: And the written summaries that go with the numbers? Under the Basel base rule, once a year is enough.
N056b: Four more tables describe the capital itself, DF eleven to DF fourteen. Remember one: DF thirteen, the main features of each capital instrument. It does not wait for the half-year. The day the bank issues, repays or changes an instrument, that table is updated.
N056c: The leverage ratio comes with it. Its tables, DF seventeen and DF eighteen, go out every half-year like the rest. But three numbers can't wait so long. Every quarter the bank shows its Tier One capital, its exposure, and the ratio itself.
N057: Disclosure frequency, with exactly those three tables, was asked in December twenty twenty-six.
N058: Banks publish them with their financial results, or at least on their website in a Regulatory Disclosures Section linked prominently from the home page, keeping at least three years of archive. Unlisted banks must disclose too.
N059: As for level, Pillar Three applies at the top consolidated level of the banking group; a bank that is not the top entity discloses stand-alone.
N060: If a bank fails to disclose, RBI can impose penalties, including a financial penalty.
N061: Basel sets five guiding principles for Pillar Three disclosures: clear, comprehensive, meaningful to users, consistent over time, and comparable across banks. The number five itself came up in December twenty twenty-three.
N062: Basel allows one narrow exception: if a detail is genuinely proprietary or confidential, meaning commercially sensitive, a bank may withhold it, provided it gives the general picture and states that it withheld something and why.
N062a: Check. Which Pillar Three tables go out every quarter, and how many guiding principles does Basel set?
(pause 4 seconds)
N062b: DF two, three and four, the capital adequacy table and the two credit risk tables. And five guiding principles.
N065: That is the shop window: Pillar Three is market discipline through disclosure, at least half-yearly, with DF two, three and four every quarter, and five guiding principles.
[MIND MAP ON SCREEN: lesson-map node 4 "Pillar 3 · half-yearly · D-F 2–4 quarterly · 5 principles"]
(pause 1 seconds)

**A branch case**
N066: Before the practice round, let's work one exam-style case together. Two figures for your notepad or basic calculator: a bank has risk-weighted assets of one lakh eighty thousand crore rupees, and total capital of twenty-two thousand five hundred crore rupees.
(pause 1 seconds)
N067: Step one: which RBI stress-testing group is this bank in, using one billion equals one hundred crore? Pause and convert.
(pause 6 seconds)
N068: One lakh eighty thousand crore divided by one hundred gives one thousand eight hundred billion rupees. Since that sits between five hundred and two thousand billion, it is in Group B.
N068a: Newer papers write big numbers in millions. One crore is ten million. So one lakh eighty thousand crore becomes eighteen lakh million. One zero more, not one less.
N069: Step two: find its capital ratio, and its headroom above eleven point five per cent, India's combined minimum with the capital conservation buffer that we'll unpack next class. Pause with your calculator or follow along.
(pause 10 seconds)
N070: Twenty-two thousand five hundred divided by one lakh eighty thousand is zero point one two five, or twelve point five per cent. That leaves one percentage point of headroom, and one per cent of one lakh eighty thousand crore is one thousand eight hundred crore rupees.
N071: Step three: the bank's ICAAP flags heavy concentration in one industry with no Pillar One charge, and during SREP, RBI sets a capital ratio one percentage point higher. How much headroom is left now?
(pause 5 seconds)
N072: None. The Pillar Two add-on absorbs the entire one percentage point, leaving the bank right on its required line. To grow its loan book from here, it needs fresh capital or lower risk. Notice who did what: the bank flagged the risk in its ICAAP, and RBI set the add-on in SREP.
N073: Watch the two slips in that case: dividing by one thousand instead of one hundred when converting crore to billions, and crediting the bank instead of RBI with setting the supervisory add-on.

**Past-exam round**
N074: Now twelve exam-style questions on Pillars Two and Three. Question one: what is the full form of ICAAP?
(pause 4 seconds)
N075: Internal Capital Adequacy Assessment Process. Question two: how many key principles did Basel set for the supervisory review process?
(pause 4 seconds)
N076: Four. Question three, spot the true statements. First: Pillar Two covers credit, market and operational risk only. Second: Principle Three lets supervisors require capital above the minimum. Third: better controls also answer Pillar Two, not capital alone. Which two are true?
(pause 8 seconds)
N077: Second and third only, because Pillar Two covers all material risks. Question four: a bank posts its Pillar Three report online with no home-page link and keeps only last year's file. Which two rules did it break?
(pause 6 seconds)
N078: The prominent home-page link to the Regulatory Disclosures Section, and the three-year archive. Question five: name any four risks RBI lists for ICAAP that Pillar One misses or only partly covers.
(pause 6 seconds)
N079: Any four of interest rate risk in the banking book, concentration, liquidity, settlement, reputational, strategic, model, cyber, or outsourcing risk. Question six: by when must the annual ICAAP document reach RBI?
(pause 4 seconds)
N080: By the end of the first quarter of the financial year, the end of June. Question seven, spot the true statements. First: external auditors must audit Pillar Three disclosures. Second: unlisted banks must also disclose under Pillar Three. Third: Pillar Three applies at the top consolidated level. Which two are true?
(pause 8 seconds)
N081: Second and third only, because external audit is not required unless specified. Question eight: which stress test must the largest banks, Group A, run regularly that small banks need not?
(pause 5 seconds)
N082: The reverse stress test, starting from capital wiped out and working backward to see what could cause it. Question nine: one of these is not a Basel principle of supervisory review. A, a bank should have a process to judge its own capital. B, supervisors should expect banks to stay above the minimum. C, supervisors should step in early. D, the supervisor must make the bank's own capital figure match its Pillar One figure.
(pause 8 seconds)
N082a: D. The two figures cover different risks, so nobody forces them to match. Question ten: which of these is not among the five things Basel looks for in a serious ICAAP? Board oversight, sound capital assessment, a complex mathematical model, or internal control review?
(pause 6 seconds)
N082b: The complex model. A small bank can have a serious ICAAP without one. Question eleven: a bank issues a new Tier Two bond in August, between two half-yearly reports. Which disclosure table must it update, and when?
(pause 6 seconds)
N082c: DF thirteen, and at once. Last, question twelve, a sum to type without options. Risk-weighted assets are sixty thousand crore and total capital is seven thousand eight hundred crore. After its review, RBI asks for two percentage points over the usual eleven point five per cent. What is the ratio now, and how much more capital does the bank need?
(pause 25 seconds)
N082d: Seven thousand eight hundred divided by sixty thousand is thirteen per cent. The new line is thirteen point five, so half a per cent is missing. Half a per cent of sixty thousand is three hundred crore. If you got nine or more right, Pillars Two and Three are ready for the exam; if not, replay the chapter that slipped.

**Rebuilding it**
N083: Let's rebuild the two mirrors and the shop window from memory. Say each part before I say it. Pillar Two: why does it exist, and whose job is each principle?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N084: Pillar Two reaches beyond Pillar One to cover every material risk: principles one and three for the bank, two and four for the supervisor. The bank's mirror, and RBI's?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N085: Through ICAAP, the Board steers a forward-looking self-assessment at solo and consolidated levels and sends the document to RBI by the end of June; through SREP, RBI examines that work and can require an extra capital add-on. And the shop window?
[MIND MAP ON SCREEN: node 2 "ICAAP" fills, then node 3 "SREP" on its word]
(pause 4 seconds)
N086: Pillar Three: market discipline through disclosure under five guiding principles, at least every half year, with tables DF two, three and four every quarter. That's the map.
[MIND MAP ON SCREEN: node 4 "Pillar Three" fills; the whole map glows once; the Module B map's branch 3 adds "ICAAP · SREP · disclosure"]
(pause 1 seconds)

**Close**
N088: You can now explain why Pillar Two exists, separate ICAAP from SREP cleanly, and state what a bank must disclose under Pillar Three, how often, and where.
N089: One thinking prompt before next class: last class you saw Basel One's Tier One mix of paid-up equity, preference shares and disclosed reserves. Think about which part of that stack Basel Three values most, and why.
N090: Next class we open the capital stack itself, see which layers count most, and place the buffers on top.
N091: That's the bank's mirror, the regulator's mirror and the shop window. Rest now; on OfficerOS next, we build the capital stack itself.

## The questions
20. (B04) Question on Net Overnight Open Position Limit (NOOPL) authority, components, and Basel III FX capital charge
220. (B04) Which Basel accord recommended a greater degree of cooperation between home and host supervisors
229. (B04) Which Credit Rating Agency (CRA) is NOT accredited by RBI under Basel III capital adequacy rules
310. (B04) Case study on Basel III
454. (B04) Basel Accord that demanded greater cooperation between home and host supervisors
478. (B04) Headquarters of BIS and who developed RTGS (IDRBT)
564. (B04) Case study on Basel III.
609. (B04) Theory case studies on Basel III.
652. (B04) One-liner questions on Basel III.
712. (B04) Question on Basel III IRB risk parameters (PD, LGD, EAD, M) under FIRB vs AIRB.
733. (B04) Questions on Basel III.
908. (B04) Question on the pillars of Basel III
932. (B04) Discount applied to Revaluation Reserves under Basel III capital norms
1251. (B04) Which risk is NOT included in the Basel Committee's definition of Operational Risk?
1391. (B04) What is the primary objective of the Basel III framework?
1403. (B04) Under Basel III / Core Principles for Effective Banking Supervision, what does the 10th principle relate to?
1429. (B04) Where is the headquarters of the Bank for International Settlements (BIS) located?
1437. (B04) Which two risks are excluded from the BCBS definition of operational risk?
1483. (B04) Which risk is NOT included in the BCBS definition of operational risk?
1517. (B04) What is the formula for Capital to Risk-Weighted Assets Ratio (CRAR / Cooke Ratio)?
1558. (B04) Which Basel accord recommended and demanded an even greater degree of cooperation between home and host supervisors?
1635. (B04) Which Basel framework calls for greater cooperation between home and host supervisors?
1837. (B04) Question on bond face value and Basel III norms
1895. (B04) Headquarters of Bank for International Settlements (BIS)
1924. (B04) Members of the Basel Committee on Banking Supervision (BCBS)
1957. (B04) Without-options (typed numerical) questions on Basel III and Capital Charge calculation
1980. (B04) Location of headquarters of Bank for International Settlements (BIS) [figures: Established 1930]
2039. (B04) In which country is the Bank for International Settlements (BIS) headquartered?
2051. (B04) Where is the Bank for International Settlements (BIS) headquartered?
2116. (B04) Basel III norms case study/questions
2117. (B04) Headquarters of BIS (repeated from Shift 1)
2152. (B04) Which risk was added to Basel I via the 1996 amendment? [figures: 1996 amendment]
2221. (B04) Question on the three pillars of Basel norms
2236. (B04) What is the origin of the principles adopted in the updated RBI Guidance Note on Operational Risk Management?
2267. (B04) Which credit rating agency is NOT accredited by RBI under Basel III capital rules for risk-weighting claims?
2327. (B04) Questions on NPA provisioning (including standard assets and secured/unsecured tiers at [21:44]), Trading Book & Equity risk (1 mark), Basel II principles, and 1-mark questions each on systemic risk, concentration risk, interest rate risk, and yield curve risk ([19:24]). [figures: 1 mark each]
2334. (B04) From which date was Basel III implemented in India?
36. (B04b) Question on ICAAP (Internal Capital Adequacy Assessment Process)
128. (B04b) Purpose of ICAAP guidelines in banks
140. (B04b) Which statement is not one of the principles/pillars of Supervisory Review Process (SRP)
230. (B04b) Primary goal of Basel III Pillar 2 (Supervisory Review Process) regarding capital
253. (B04b) Purpose of capital maintenance under Basel Pillar 2
280. (B04b) Internal Capital Adequacy Assessment Process (ICAAP)
287. (B04b) ICAAP-related questions
305. (B04b) CCF case study, ICAAP, VaR theory, Balance sheet RWA case study
430. (B04b) Purpose of Pillar 2 capital maintenance and RBI-appointed credit rating agencies for capital adequacy
439. (B04b) Pillar 3 requirements under Basel III, 7 categories of operational risk, commercial beta factor, CDS vs TRS, three risk categories of ICAAP (Shift 2 & 3)
455. (B04b) Risks for which Pillar 2 requires capital maintenance
458. (B04b) What Pillar III of Basel represents
571. (B04b) Question on Pillar 2 capital adequacy.
588. (B04b) Question on ICAAP under Basel Pillar 2 (SREP).
608. (B04b) Question on Basel Pillar 2.
681. (B04b) Question on ICAAP.
707. (B04b) Question on ICAAP under Pillar 2 and the Board of Directors' ultimate responsibility for approval and annual review.
727. (B04b) Questions on the ICAAP document.
752. (B04b) Question on Pillar 3 disclosure frequency.
795. (B04b) Question on ICAAP (Internal Capital Adequacy Assessment Process) under Basel Pillar 2.
799. (B04b) Question on Basel III Pillar 3 disclosure forms DF2, DF3, and DF4 and their publishing frequency.
1428. (B04b) Which of the following are the pillars of the Basel II framework?
1554. (B04b) What does Pillar 3 of the Basel framework represent?
1576. (B04b) Question on Pillar 2 of Basel.
1608. (B04b) Pillar 2 of Basel requires capital maintenance for which purpose?
1614. (B04b) What does Pillar 3 of Basel represent?
1628. (B04b) What does Pillar 3 of Basel cover?
1629. (B04b) What does Pillar 2 of Basel cover?
1639. (B04b) Pillar 2 is needed for which types of risks?
1655. (B04b) Questions on Basel III Pillar 2 (needed for which risks) and Pillar 3.
1710. (B04b) Question on Basel Pillar 2 (which type of risk) and CMO / variation.
1722. (B04b) Question on Basel Pillar 3 (Market Discipline) and Risk Management Policy/Framework.
1728. (B04b) How many guiding principles has BCBS agreed upon for Pillar 3 disclosures?
1732. (B04b) How many principles has BCBS laid down for the Supervisory Review Process under Pillar 2?
1745. (B04b) Pillar 2 capital maintenance is required for which risks?
1796. (B04b) Supervisory Review Process (SRP) under Basel II Pillar 2 guidelines
1842. (B04b) Full form of ICAAP
1863. (B04b) Number of principles laid down by BCBS for Supervisory Review Process under Basel II Pillar 2
1880. (B04b) Three pillars of Basel norms (Minimum Capital, Supervisory Review Process, Market Discipline)
1979. (B04b) Identify the three pillars of Basel II norms (Minimum Capital Requirements, Supervisory Review, Market Discipline)
2012. (B04b) Question on Basel II ICAAP principles [figures: Basel II]
2047. (B04b) Question on ICAAP under Basel Pillar 2 [figures: Pillar 2]
2097. (B04b) Identify Pillar 2 of Basel III
2099. (B04b) Question on ICAAP (principles / full form)
2121. (B04b) Three pillars of Basel II
2144. (B04b) Question on ICAAP (repeated across all three shifts)
2170. (B04b) Question on ICAAP
2266. (B04b) What do Basel III Pillar 3 requirements relate to?
2268. (B04b) What is the primary goal of Basel III Pillar 2 regarding maintaining sufficient capital?
