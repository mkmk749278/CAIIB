# Content review: live-lecture craft pass, lessons C05 to C09b

Reviewer: independent content agent, 2026-12-18. Input: `diff_C2.md` (OLD / NEW / ADDED / DELETED), the full current scripts, and the fact sheets. I redid every sum in the NEW and ADDED lines on a basic calculator: **all of them check** (C05 prices 974.69 / 98.19 / 98.22 / 98.14, YTMs 9.59 / 9.52 / 9.19, dirty prices 102.80 / 98.90 / 104.00 / 103.00; C06 durations 2.7833 / 2.58 / 2.78 / 4.06 / 1.89 / 1.83, the half-year table 103.72 and 392.01, BPV 4,500 / 43,000 / about 9,490; C07 2.4 lakh BPV, 50 bp, 140 / 160 / 12.60 cr, 200 / 300 / 18 cr, 25 bp; C08 HTM room 100 cr; C08b 17,45,205.48 / 9,97,260.27 / 3,91,773.83 / 13.98 lakh, 6.67 %, 1.45 %; C09b 3.74 cr, 5.19 cr). No High findings.

## 1. Verdicts

| Lesson | Verdict | H | M | L |
|---|---|---|---|---|
| C05 | ADOPT WITH FIXES | 0 | 1 | 4 |
| C06 | ADOPT WITH FIXES | 0 | 2 | 3 |
| C07 | ADOPT WITH FIXES | 0 | 4 | 6 |
| C07b | ADOPT | 0 | 0 | 2 |
| C08 | ADOPT WITH FIXES | 0 | 1 | 2 |
| C08b | ADOPT WITH FIXES | 0 | 1 | 3 |
| C09 | ADOPT WITH FIXES | 0 | 1 | 2 |
| C09b | ADOPT WITH FIXES | 0 | 0 | 3 |
| **Total** | | **0** | **10** | **25** |

**A pattern across the batch (M, four lessons):** the new cold opens moved the homework answer into the same line as the homework question (C05 N003, C06 N003, C08 N003, C08b N003). In C05 and C06 the homework is not even asked any more: the answer is simply read out. The learner gets no moment to try last class's sum. The fix splits each one into a question line ending in a hold, plus an answer line. C07b, C09 and C09b kept the split and are fine.

**A pattern across the batch (L):** the craft pass took out the "past papers / the way IIBF sets them" wording from the closing rounds ("Six questions from past papers, rebuilt with our numbers" became "Six exam-style questions"; C08b N082b lost "like the five-mark one in December twenty twenty-six"). The owner asked for these lines because they earn trust (CLAUDE.md, r7 viewer feedback). I give fixes for C05, C06 and C08b. The same restore applies to C07 N195a, C08 N169a, C09 N109k and C09b N106a if wanted. The pass also added new stock phrases that now repeat in every lesson: "Quick check on …", "Quick bridge:", "Hold the … rule in one line", "One practice sum before next time", "bring that … next time", "Pause the video if you want a moment with your calculator", and "Take a breather" (C05, C07, C09 goodbyes). Run `sameness.py` / `template_lines.py` on the batch and vary these before lock. I do not list each one below.

## 2. Findings

### C05
- **M1, N003.** The homework is no longer asked: "Hold your answer. First, last class's four launch years: NDS in February…" reads all four years out straight away. The 5 s hold that follows comes after the answer. "Hold your answer" is also a template phrase. Fix: ask, hold, then answer (edits).
- L1, N091: "Financial Benchmarks India Limited". The fact sheets say Financial Benchmarks India Pvt. Ltd. (C08b facts row 49, C09b facts row 66). This wording was already in the old line, but fix it now while the line is open.
- L2, N108k: "Six exam-style questions with fresh numbers" drops the past-paper framing that was there before (see the batch note).
- L3, N008 "Tonight we map…" right after N001 "This afternoon RBI raises…" feels like a slight time jump. Acceptable. Owner notes elsewhere ask to drop "tonight": your call.
- L4, N116 "Take a breather" is the same goodbye as C07 N204 and C09 N114.
- Checked and fine: N005 SLR 18 % with SDF balances (fact F14). N016b e-Kuber and non-competitive bids at the weighted average price. N024–N025 STRIPS on SGS from 12 Jun 2025, up to 14 years and ₹1,000 cr. N025b "which we unpack in a moment" is answered at N035. The quiz answers now sit at the start of the next question line, but every question still has its 4 s hold. The deleted N109–N110 mixed check is not a loss (both facts stay taught).

### C06
- **M1, N003.** Same fault: "Keep your choice in mind. First, last class's dirty price… giving a dirty price of one hundred three rupees". The answer is read out with no question and no pause. Fix in edits.
- **M2, N090.** "bring that ten-crore loss figure next time" is misleading. The homework is a ten-crore bond losing ₹4.5 lakh, and the line sounds like a ten-crore loss. Fix in edits.
- L1, N015 "Many officers hear duration and think maturity" is a close variant of the banned "many of you think". Acceptable as a turn line, but vary it if `sameness.py` flags it.
- L2, N083j: past-paper framing dropped (old: "shaped like the ones IIBF has set").
- L3, N083 now says "which we cover in our investment-buckets class ahead". This is true: C07b N090 treats the duration method and its bands. It is better than the old "next class", which pointed at C07.
- Checked and fine: the cold open N001–N002 is answered at N041. N066a keeps the hold before Q2. The deleted N084–N086 mixed check and N067a are not losses. The teaser N089 matches C07 N001–N003.

### C07 (special attention: 62 deletions)
**Story check.** The two-part question survives: N003 "who has the authority to stop Meera, and at what exact number?" and N004 "once she is stopped, is the bank safe for the rest of the day?". The deleted N012–N014 were a restatement of it. Part one is answered at N036 (Farhan, Mid-Office), N071–N072 (Board's committee, Farhan, 40 bp) and N065. Part two is answered at N146–N148. N149 "Farhan's afternoon" still holds. The thread is intact.

**Syllabus check, against C01b, C04b and C06.**
- Three offices and the no-self-confirmation rule: N027 is a one-line recall of C01b N027–N034. The audit at N191–N195 still works.
- Long, short, open position, daylight and overnight: C01b N050, N058–N064a teach these. The C07 recalls are fine, except for the daylight-limit thread (M2).
- NOOPL 25 %, AGL 6×, shorthand method: kept (N091, N094a–b, N098).
- BPV: C06 teaches it. N048 is the recall.
- Herstatt, CLS and PvP: C01b N082–N083. DvP's three models: C04b N065–N066. N124 is the recall, but see M3.
- Broker 5 % and Primary Dealers exempt: N156, with C01b N070 behind it.
- Two-week leave and deal-size caps: N151.

Nothing testable for C07's own sub-topics (C5.1–C5.3: control types, stop-loss, market and liquidity risk, credit risk, VaR, exposure kinds, specific vs general risk) has been lost. Four links broke:

- **M1, N036, a new reporting line that is not in the fact sheet.** "Farhan reports independently through the Chief Risk Officer to ALCO". F3 says the Mid-Office sends "MIS reporting to ALCO independently of treasury". The CRO reports to the MD and CEO or the Board Risk Committee (C01b N033), not "to ALCO". The testable point (independent of the treasury head) survives, but the chain is invented. Fix: drop the CRO (edits).
- **M2, N105 and N108, a term and a thread that are no longer introduced.** The deletions took out N104 ("The Board's figure is then shared out among the dealers. Imran gets an overnight share, and also a daylight limit, for the working day") and N107 ("Imran sells enough dollars to bring his open position within his overnight share"). N105 now asks "his daylight limit or his overnight limit?" with no "his" limits in C07, and N108 "By the close, Imran is within his limit" refers to a step that is gone. Fix: restore N104 as an add after N102c, and reword N108.
- **M3, N124, a dangling reference and the wrong class named.** The old N124 set up the time-zone point: "money goes out and nothing comes back … each currency is paid in its own country, during that country's working hours". That setup is gone. The new line opens with "that time-zone gap", but nothing before it mentions a time zone (N123 is about the two loss sizes). It also says "As you saw in our payment-systems class", but Herstatt and CLS were taught in C01b, the treasury organisation class. C04b, the payments class, teaches DvP and never mentions Herstatt or CLS. Fix in edits. The fix also names C04b for the DvP models, because N195g tests them.
- **M4, N091 and N098, "informs RBI" is lost though the round still tests it.** The deleted N103 / N103a ("Inside them, the bank's own Board fixes its actual figures, and informs RBI straight away. RBI's prior approval is not needed") applied to both limits. Now N091 says "without needing RBI's prior approval" for NOOPL only, N098 says nothing about who fixes the AGL, and N195b answers "only informs RBI". The source is F8: "fixed by the Board and communicated to RBI immediately". N098 also has no main verb ("Second, …, the Aggregate Gap Limit, AGL, capped at six times total capital, so a bank …"). Fix: rewrite N091 and N098, and add one line after N098.
- L1, N091 "N O O P L" is a letter-spaced token (a TTS fault, lint will flag it). Drop it: the full name is already spoken.
- L2, N048 "one basis point is one-hundredth of a percent, so Meera's … book … moves five percent" is a non sequitur, because the "so" does not follow. Reworded in edits.
- L3, N151 "quick recall" is a template phrase. Reworded.
- L4, N156: Primary Dealers are left as "trade as principals", which is unexplained for a non-banker. The old N158 line said who they are. Reworded.
- L5, N063 (cue, noted only): now that the answer moved to N063a, the N063 cue still shows the keys "20000000 ÷ 500000 = 40" during the hold. Move that key card to N063a.
- L6, N204 "Take a breather" repeats C05 and C09. Also, N201 "Bring next time the maximum amount…" reads stiffly. It is acceptable, but vary it.

### C07b
- L1, N005 "Tonight we follow…" (the owner's earlier note was to drop "tonight").
- L2, N109 "Bring next time the exact rupee amount…" is the same stock close as C07, C08, C08b and C09.
- Checked and fine: N044b seven exclusions = four official + three issuer or stress. N059a AFS Reserve in CET1 (F30). N083 22 Sep 2026, NAV for unquoted units, ₹1 fallback (F33). N090b vertical disallowance 5 % (F24). Case N100d gives 230 cr and N100f gives 19 cr. The cold open N001 is answered at N066–N071a.

### C08
- **M1, N003.** "First, last class's HTM room sum: … Five percent of eight thousand is four hundred crore, so one hundred crore of room remains." The question and its answer are in one line, with no hold between them. Fix in edits.
- L1, N018 "section two, sub-clause A C". It is clause (ac) of section 2 of the SC(R)A (fact sheet: s. 2(ac)). The old line was right. Revert.
- L2, N169a: past-paper framing dropped (old: "cut the way IIBF cuts them").
- Checked and fine: N068 and N098 use T+1 for mark-to-market and T+2 for final settlement (F12, F22). N074 "eighty-four point five zero rate Kaveri locked" matches N065. N077 lot USD 1,000. N163d and N169e are unchanged sums.

### C08b
- **M1, N003.** The homework answer, "a debit of three thousand rupees …", sits in the same line as the homework question, with no pause. Fix in edits.
- L1, N082b lost "like the five-mark one in December twenty twenty-six", which was a sourced past-exam mention. Restore it.
- L2, N082f "Key fifty basis points … divided by three sixty-five: pause the video if you need a moment: who pays whom" has three colons in a row and is clumsy. The method-before-pause was in the old line too, so it is not a new give-away.
- L3, N087c "linking back to our forex-swap arbitrage formula": no earlier C lesson names such a formula. Say "the same swap-points idea" or drop the phrase.
- Checked and fine: N033 4 Aug 2025 and the 12:45 PM publish time. N035 five AIFIs. N038a non-retail at ₹500 cr net worth ("such as": the fact sheet also allows ₹1,000 cr turnover, which C08 N043 teaches). N031 / N033b names (MIBOR = Mumbai Interbank Outright Rate). N076 interest $11,096 (1,000,000 × 4.5 % × 90 ⁄ 365 = 11,095.89). N072b sits before N072, so "the example coming right up" is correct.

### C09
- **M1, N029, a lot size that is now wrong.** "standard lots of one thousand units of the base currency, such as one thousand dollars". The fact sheet (C6.3_C09 row 33) gives USD 1,000 / EUR 1,000 / GBP 1,000 / **JPY 1,00,000**, so the JPY-INR lot is one lakh yen, not one thousand. Fix in edits.
- L1, N114 "Take a breather" repeats the C05 and C07 goodbyes. Revert to the old line.
- L2, N109k: past-paper framing dropped (old: "each shaped like a real paper's").
- Checked and fine: N068 "losses can run deep" does not reopen the old "unlimited short-put loss" trap. N109g restates the case data but not the answer. Sums N077 (₹1,700) and N109s (₹1,800) are unchanged.

### C09b
- L1, N052 "Financial Benchmarks India Limited". The old line said "Private Limited", which is right (fact sheet row 66: Pvt. Ltd.). Revert.
- L2, N092 "Try twenty percent first, then times eighty-five fifty" is clumsy, and it tells the learner the method for the "your turn" sum. Simplify.
- L3, N106a: past-paper framing dropped ("in the shapes the examiner likes").
- Checked and fine: N016 s. 45V wording (fact: "market-maker or RBI-regulated entity / CCP"). N055 IRF June 2003 and relaunch 2009 (fact row 89). N071 NDDC gloss. N081 / N084 FERR. N099 "any size except MSEs" (A.P. (DIR) 30). The deleted N100–N106 mixed check is not a loss: exporter outside FERR is taught at N093 and N106e, Confirmation-wins at N045, and the UTI date at N076.

## Fix edits

```edits
C05
N003 | Keep that guess. First, last class's homework: the launch years of NDS, RTGS, NDS-OM and NEFT. Say all four before I do. [hold 5s]
N003 + | NDS in February two thousand two, RTGS in March two thousand four, NDS-OM in August two thousand five, and NEFT in November two thousand five.
N091 | Unquoted rated corporate bonds take at least fifty basis points over the equivalent G-sec yield. And remember: FBIL, Financial Benchmarks India Private Limited, publishes G-sec valuation prices today, not FIMMDA, the fixed-income market association.
N108k | Six questions from past papers, rebuilt with our own numbers. Question one: which of these is not an approved SLR security: Central dated G-secs, Cash Management Bills, STRIPS, or Government oil and fertiliser special bonds?
N116 | From coupon to curve, the bond book is open. Stretch your legs, and bring that dirty price with you.
```

```edits
C06
N003 | Keep your choice in mind. First, last class's practice sum: a seven point two percent G-sec quoted at one hundred one rupees twenty paise, ninety days after its coupon. What is its dirty price? [hold 5s]
N003 + | Accrued interest is seven point two times ninety over three hundred sixty, one rupee eighty paise, so the dirty price is one hundred three rupees.
N083j | Six questions shaped like the ones IIBF has set. Question one, no options: a bond book drops thirty-six thousand rupees when yields rise zero point two zero percent. What is its BPV?
N090 | That measures bond risk in years, percent, and rupees. Take a quiet break, and bring that BPV and rupee loss with you next time.
```

```edits
C07
N036 | Because Farhan's Mid-Office reports to ALCO, the Asset Liability Committee, independently of the treasury, and not to Meera's treasury head, he can stop her the same day.
N048 | From last class: Meera's one-hundred-crore bond book has a Modified Duration of five, so a one percent rise in yields cuts it by five percent, five crore. A basis point is one-hundredth of a percent, so her Basis Point Value, BPV, is five lakh rupees per basis point.
N091 | Recall the two forex open-position ceilings from our treasury organisation class. First, the Net Overnight Open Position Limit, the most the bank may leave open overnight, capped at twenty-five percent of total capital.
N098 | Second, the Aggregate Gap Limit, or AGL, which caps the mismatched dates of dollars received and paid over the coming months, at six times total capital. So a bank with one thousand crore of capital may leave two hundred fifty crore open overnight, while its gaps may add up to six thousand crore.
N098 + | These are RBI's outer ceilings. Inside them, the bank's own Board fixes its actual limits and informs RBI straight away; RBI's prior approval is not needed.
N102c + | The Board's figure is then shared out among the dealers. Imran gets an overnight share, and also a daylight limit for the working day.
N108 | By the close, Imran has sold enough dollars to bring his open position within his overnight share.
N124 | But how can money go out and nothing come back? Each currency is paid in its own country, in that country's working hours. You met this in our treasury organisation class as Herstatt risk, after a German bank was shut in nineteen seventy-four. For forex, CLS cures it with Payment versus Payment, and for Indian bonds, CCIL uses Delivery versus Payment, whose three models you met in the payment-systems class.
N151 | Card one, desk safeguards: every dealer must take a continuous two-week leave each year, so another pair of eyes runs the book, and deal-size caps stop any single ticket from blowing the fuse.
N156 | Card two, brokers: one ordinary broker may get at most five percent of the bank's yearly brokered deal value, and any breach is recorded in writing and reported to the Board. Primary Dealers, the large government-bond dealers approved by RBI, trade for themselves, not as middlemen, so the cap does not apply to them.
N204 | That is the trading desk, its risks, and the walls that watch it. Step away from the screen for a while, and bring that broker cap figure along.
```

```edits
C07b
N005 | Brokers bring the bonds in. Now we follow every investment after it arrives: which shelf it goes on, how losses hit profit, and why the trading drawer carries capital behind it.
```

```edits
C08
N003 | First, last class's practice sum: South Bank's HTM book opened at eight thousand crore rupees, and three hundred crore is already sold. How much more can it sell this year without RBI's approval? [hold 5s]
N003 + | Five percent of eight thousand is four hundred crore, so one hundred crore of room remains.
N018 | Two laws define a derivative: the RBI Act, in section forty-five U, and the Securities Contracts Regulation Act, in section two, clause A C.
```

```edits
C08b
N003 | Hold your side in mind while we clear last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. Credit or debit, and how much? [hold 5s]
N003 + | A debit of three thousand rupees: fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
N082b | Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
N082f | Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. That is fifty basis points on one hundred fifty crore, for one hundred eighty days over three sixty-five. Who pays whom, and how much? [hold 8s]
N087c | Question two, no options, using the same swap-points idea: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. What is its net annual gain, to two decimals? [hold 10s]
```

```edits
C09
N029 | Seven currency pairs trade there, in lots of one thousand dollars, euros or pounds, or one lakh yen for the yen-rupee pair, with premium and settlement in rupees.
N114 | Every right has its price, and you can count it now. Keep that thought; next class, we open the rulebook behind it.
```

```edits
C09b
N052 | FBIL, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI, and the Indian Banks' Association to run benchmarks independently.
N092 | Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. What is the FERR reserve? Pause the video if you want a moment with your calculator.
```

Notes for the person applying: in C08b N082f and N087c I put the hold in the spoken line. If those lines already carry an `H:` in their cues, drop my `[hold Ns]` and keep the cue. Write new cue lines for every `+` line (C05 N003a, C06 N003a, C07 after N098 and N102c, C08 N003a, C08b N003a), and move the N063 key card in C07 to N063a.
