# Content review: live-lecture craft pass, Module B batch 2 (B09–B14b)

Reviewer: independent content review (fresh agent), 2026-12-18. Input: `diff_B2.md` (changed / added / deleted spoken lines), the
current scripts, fact sheets `B4.1-B4.5_B09`, `B4.3-C5.3_B09b`, `B5.1-B5.2_B10`, `B5.3-B5.6_B11`, `B5.7-B5.9-C7.3_B11b`,
`B6.1-B6.5_B12`, `B7.1-B7.3-B7.5_B13`, `B7.4-B7.6-B7.8_B13b`, `B8.1_B14`, `B8.2-B8.3_B14b`, `course_plan.md`, `greetings.md`.

**Every sum in the NEW and ADDED lines was redone** (VaR scaling, zed ratios, portfolio VaR, the mean, variance and VaR chain, EL by facility,
Altman Zed, LEF case, MRR case and headroom, maturity-ladder and SLS percentages, inter-bank cap, LCR caps and denominator,
NSFR ASF and RSF on both cases). **All of them are correct.** I found no wrong figure anywhere in the batch. Gemini's new facts
(RiskMetrics 0.94, EVT, "greater of" exception count, ₹150 cr / 60 % WCL, REIT 10 % / CME 40 % / 20 %, ICA 75 / 60 and ₹1,500 cr,
BI and ILM, non-IMB 5 / 10 %, PB / RRB / LAB exclusions, trade-only 3 % OBS RSF, CIMS) are all in the fact sheets. The one
exception is B10 N024 (H1).

## Verdicts

| Lesson | Verdict | H | M | L |
|---|---|---|---|---|
| B09 | ADOPT WITH FIXES | 0 | 3 | 2 |
| B09b | ADOPT WITH FIXES | 0 | 1 | 3 |
| B10 | ADOPT WITH FIXES | 1 | 2 | 1 |
| B11 | ADOPT WITH FIXES | 0 | 3 | 1 |
| B11b | ADOPT WITH FIXES | 0 | 4 | 2 |
| B12 | ADOPT WITH FIXES | 0 | 2 | 3 |
| B13 | ADOPT WITH FIXES | 0 | 2 | 2 |
| B13b | ADOPT WITH FIXES | 0 | 3 | 1 |
| B14 | ADOPT WITH FIXES | 0 | 2 | 0 |
| B14b | ADOPT WITH FIXES | 0 | 2 | 1 |
| **Total** | | **1** | **24** | **16** |

Faults that run across the whole batch:
- **Closing map with no recall** (M, all ten lessons). The old closes asked the learner to name the map branches before they
  were revealed ("Say the four branches before I reveal them", "From memory: …"). Gemini's closes now read the map out with no
  prompt (`land the four big ideas calmly`, `let our four chants settle`). The teaching method needs the map **filled from
  memory first** (CLAUDE.md "Teaching method"). In B09b the bridge line was deleted outright, so N110 starts with "First, VaR is…"
  straight after the round. Each lesson has a fix below, with a recall line and a hold.
- **One goodbye in seven lessons** (M). "Rest up tonight, and next time we open …" now ends B10 (close variant), B11, B11b, B12,
  B13, B13b and B14. That breaks the rule of a different goodbye per video (sameness gate). Each lesson gets a new goodbye below.
  `greetings.md` Module B should then be updated by the Module A session.
- **One exam-round hook in six lessons** (L). "Take a quick breath; now …" appears in B09, B09b, B10 and B11, and "Take a breath;
  now seven fresh exam-style questions across tonight's rules" appears word for word in B11b, B12 and B13. B09 keeps its line;
  the others get a varied one. Smaller repeats, not edited: the homework check opens "First, check the … from last class" in
  B09, B09b and B10, and "Pause the video if you want a moment with your calculator" recurs in B09b, B11, B14 and B14b.
- **Spoken key presses turned into spoken arithmetic** in the worked cases (B09b N066d–l, B10 N073e–o, B11 N077d–j, B11b N037f–k,
  B13 N050e–k, B14 N047d–i, B14b N035g–m). The cue cards still show each operation (for example B09b N066j `40 lakh × 2 % × 2.33`),
  and the short sums keep "press …". This is acceptable. Note only: if the owner wants keys *spoken* in every case (Hard line
  "Show the key presses"), these lines need a pass.

---

## B09

**M1. N021: the answer is given away in the question.** "Which tier **at the top** sets the bank's overall risk limits?" The
Board is the top tier, so the words name the answer. Fix: drop "at the top".

**M2. N029a: the count does not match.** "Watch **two** broker rules…" is followed by three rules (intermediary only, notes the same day,
brokerage paid by the back office). The content is right: F12 has all three, and dropping the old "or exceptionally first thing next
day" agrees with F12, which says only "same day". Fix: "three broker rules".

**M3. N090: closing map with no recall.** Old N090 was "From memory: the four factors…". New N090 is "walk calmly back over the four
anchors", so the learner is never asked to retrieve. Fix: a recall prompt with a hold.

**L1. N043 is clumsy:** "measured daily on systems that compute sensitivities daily". Reworded below.

**L2. N017 uses a template phrase:** "Pause and check yourself". Reworded below.

Checked and fine: N011 (HFT only, F3); N013 rating standards (F4); N020 scope and date (F1); N028 / N028a (F13); N042 basis-risk limits
in the product programme (F15); N045 95–99 % (F19); N050 "as ALCO decides" (F16); N059 funding-liquidity definition (F20); N046
"ten lakh past the stop-loss" (1.10 − 1.00 cr); N096 homework (2 × √10 = 6.32 cr, answered in B09b N003).

## B09b

**M1. N110: the map has no bridge and no recall.** N109 is deleted ("Now the mind map. Say the four branches before I reveal
them."), so the lesson jumps from round answer N105n straight to "First, VaR is an exceedance cut-off…". The listener gets no signal
that the close has started, and there is no retrieval. Fix: add a line after N105n.

**L1. N100 is cryptic:** "except a specialist tail-statistics tool called Extreme Value Theory" is wedged inside the sentence. The fact
(F35: EVT is the only technique that attaches probabilities) is right. Reworded below.

**L2. N105a uses the shared round hook** ("Take a quick breath; now"). Varied below.

**L3. Repeated pause phrase:** "Pause the video if you want a moment with your calculator" appears in N047, N058 and N105c (three times in one
lesson). Not edited; vary it at the next pass if you wish.

Sums redone: N003 √10 = 3.1623 × 2 = 6.3246; N048 100 × 0.8 % × 2.33 = 1.864 (slip 186.4); N050b 0.30 × 2.33 = 0.699, 98.50 − 0.699 =
97.80; N054 3.1623 × 1.864 = 5.894 (ratio to 18.64 = 0.316 < ⅓); N059 3.3 ÷ 1.65 × 2.33 = 4.66, 3.30 × 99/95 = 3.44; N066 case 40 lakh,
mean 1, variance 20/5 = 4, σ 2, 80,000 × 2.33 = 1,86,400, × 5 = 9,32,000; N073–N078 √37 = 6.083, saving 0.92, ρ 0 → 5, ρ −1 → 1;
N089 2.5 exceptions; N091 plus factors 0.40 / 0.50 / 0.65 / 0.75 / 0.85 (F30); N105b 1,11,840; N105d 120 lakh. All correct. New facts
N031 λ 0.94 (F19), N088 "higher exception count governs" (F28), N093 integrity most serious (F31) and N024 21 Sep 2026 (F14) are in the
sheet. N112 homework: 1.165 cr and 2.33 cr, answered in B10 N003.

## B10

**H1. N024: a new rule that is not in the fact sheet.** "If the Board ever rejects an RMCB recommendation, it must record its reasons
in writing for auditors." F9 (RMCB: GOV25 paras 21, 58) has no such line, and I could not verify it. The lesson would teach an
unsourced governance rule. Fix: drop the sentence, or add it only after it is found in the Governance Directions with its paragraph.

**M1. N112: closing map with no recall** ("land the four big ideas calmly"; old: "Name the four credit-risk nodes before I reveal them").

**M2. N117: shared goodbye** ("Rest up tonight, try that short Zed-score sum, and next class…").

**L1. N108a uses the shared round hook.**

Sums redone: N003 1.165 / 2.33; N065 0.08 cr; N067 0.60 cr, 60 ÷ 8 = 7.5×; N069 0.35 cr (slip 0.65); N072 1.05; case 0.32 + (25 × 20 % + 15 =
20 → 0.16) + (30 × 50 % = 15 → 0.15) = 0.63 cr. The case data deleted with N073c–d is restored inside each step (N073g, N073i, N073k,
N073m). Also N080 15 lakh; Zed 0.18 + 0.28 + 0.33 + 0.72 + 1.10 = 2.61 (Grey); N108b 0.80 cr; N108j 0.60 cr; homework 1.565 (Distress),
answered in B11. All correct. N023 quorum 3 (F9), N025 CRMC members (F11), N029–N030 CRO (F13), N039 700 / 750 (F16), N043 (F19),
N077 27 Apr 2026, N089 Merton 1974 and N097 Z′ / Z″ (F39) are all in the sheet.

## B11

**M1. N002 gives the homework answer before any recall, and the working is gone.** N002 now says "multiplying those five ratios… gives a
Zed-score of one point five six five", and N003 (the term-by-term products) is deleted. A learner who got the homework wrong cannot see
where. Fix: ask, then restore the products.

**M2. N099: closing map with no recall.**

**M3. N104: shared goodbye.**

**L1. N095a uses the shared round hook.**

Sums redone: N066 1,600 / 2,000; LEF case 4,200 + 2,800 = 7,000, 20 % = 1,400, 1,100 + 450 = 1,550 (+150), 25 % = 1,750, group 1,850 (+100),
1,850 ÷ 7,000 = 26.43 %, 10 % = 700; N095g 1,300; N095m 150. All correct. New lines N035 quarterly reviews (F9), N039a ₹150 cr / 60 % (F12),
N048c ICA 75 / 60 and ₹1,500 cr / 180 days (F16), N059a REIT 10 % and CME 40 % / 20 % (F19), N063 ≥ 50 % receipts (F20), N081 / N083 /
N085 / N088 (F24–F28) are all in the sheet. Homework N102 (21 %, Board's exceptional approval) is answered in B11b N003.

## B11b

**M1. N064a: the answer is given away by the line just before it.** N064 says "individuals are completely barred from both CDS and TRS"
and the very next line asks "can an individual buy CDS protection…?" N064b then repeats N064. Fix: N064 keeps only the retail line, and
the bar is revealed in N064b.

**M2. N077c: "fifteen-month gold-loan pools" invites a trap the lesson never resolves.** Gold loans are typically bullet repayment of
principal *and* interest, which the lesson says (N024a) cannot be securitised. The fact sheet's only exceptions are agri ≤ 24 months and
trade receivables ≤ 12 months. A sharp learner would answer "ineligible". Fix: use two-wheeler loans. The answer (46 crore) is unchanged.

**M3. N078: closing map with no recall.** It also frames the map as "four ways credit risk moves off a bank's books", but the four lines are CRM,
securitisation, derivatives and India's rules. Reworded with the fix.

**M4. N083: shared goodbye.**

**L1. N049 loses "that investor is the protection seller"** (old N049). It is a small CLN identity point that the round's contrast (N050b) leans on.
Restored below.

**L2. N077a uses the shared round hook** (word for word as in B12 and B13).

Sums redone: N034 40; N036 30; case 450 + 520 + 330 = 1,300, MRR 45 + 26 + 16.5 = 87.5, 20 % = 260, headroom 172.5; N039 10; N075 30;
N077b 37; N077d 28 + 18 = 46. All correct. Dropping the old N029 clause "IO strips and swaps with the SPE outside the cap" is fine: it was
not in the fact sheet. N066 FPI 5 % (fact row) is fine.

## B12

**M1. N065: closing map with no recall.**

**M2. N071: shared goodbye.**

**L1. N048 doubles itself:** "Hold the five-tool toolkit in order: five tools catch operational risk before losses pile up: …".

**L2. N013b says "trade entry or order execution"** for N013a's duplicate *customer transfer* (not a trade). Reworded.

**L3. N064a uses the shared round hook.**

Sums redone: N060f (240 + 300) ÷ 2 = 270 × 15 % = 40.5; N060h × 12.5 = 506.25 (12.5 = 1 ÷ 8 %); N016c 18 − 15 = 3. All correct. N053 BI = ILDC
+ SC + FC and ILM on 10-year losses, N054 AMA inputs, N016a underwriting = Corporate Finance, N016b paying agent = Agency (fact rows 74–78,
129) are fine. The deleted trap cards N059 / N060 and checks N063 / N064 remain taught (N017, N051, N058j, N064m).

## B13

**M1. N076: closing map with no recall** (old N076 was a map line; Gemini's N076–N076b only read it out). Fix: a recall line after N075n,
and N076 without its own bridge.

**M2. N079: shared goodbye.**

**L1. N051 "a three-hundred-crore hole":** the gaps just quoted are 330 and 280 crore. Say "a hole that size".

**L2. N075a uses the shared round hook.**

Sums redone: N048–N050 60 / −330 / −280; N073 260; case 800 × 35 % = 280 → 520; 420 × 80 % = 336, 390 × 125 % = 487.5, deficit 151.5, cushion
8.5; N075h 360; N075j 425 / 506 / 81. All correct. The deleted checks N067a–d remain taught (N060, N067, N067g).

## B13b

**M1. N010 / N011: new plain-word glosses are not in the fact sheet and may mislead.** "Volatile liabilities are short-term **bulk**
deposits and market borrowings", "temporary assets are ready cash, excess government securities and short-term liquid placements" and
"core deposits, the sticky **retail** base" have no row in the fact sheet. RBI's stock-ratio definitions classify by residual maturity, so
"bulk" and "retail" are glosses that could be wrong in an option. Fix: neutral wording (below), and add the Directions' exact definitions
to the fact sheet at the next check.

**M2. N073: closing map with no recall** (the "four chants" are read out). Fix: a recall line after N072i, and N073 without its bridge.

**M3. N076: shared goodbye.**

**L1. N020 "as of the previous thirty-first of March":** not in the fact sheet. RBI's inter-bank liability rule does use Net Worth as on
31 March of the previous year, so it is probably right. Verify in the ALM Directions; no edit.

Sums redone: N019 60 % / 0.80; N034 340 ÷ 2,000 = 17 % (+2 pp); N039b 96 ÷ 1,200 = 8 %; case −20 (4 %), cumulative 180 ÷ 1,500 = 12 %, 330 ÷
2,400 = 13.75 %, standalone 150 ÷ 900 = 16.67 %; N069 45 %; N070 0.90; N072e 110 ÷ 1,000 = 11 %; N072g 300 % × 500 = 1,500. All correct. N035
/ N036 tenors (fact row 95) are fine.

## B14

**M1. N069: closing map with no recall** (also "four chants" read in three lines). Fix: a recall line after N062t.

**M2. N072: shared goodbye.**

Sums redone: N015b 690; N015d 95 % / 30 cr; N018b 250; N030–N031 ⅔ × 600 = 400, 450 − 50, adjusted 1,000; N043 / N043a 75 + 100 = 175, cap
131.25, net 55; case L1 4,000, 2A 1,700, 2B 300 (caps 2,666.67 / 900), HQLA 6,000; outflows 3,000 + 5,000 + 4,000 + 13,000 = 25,000, cap 18,750,
net 6,250, LCR 96 %, shortfall 250; N060b 5 %; N062h 120 %; N062p 4,420 → 110.5 %; N062r 182.5; N062t 5.5 %. All correct. N038 SBC ₹7.5 cr,
N039 non-IMB 5 / 10 %, N040 AoPs, N051 annual statements, N060 PB / RRB / LAB excluded and daily, N061 dedicated control (fact rows 83–125)
are all in the sheet. The N039 gloss "insured… salary account" for stable deposits is the Basel idea; no edit.

## B14b

**M1. N070 / N072: the preview now skips the Module B revision.** Old N070 / N072 led into "our Module B rapid revision… in the revision
class". New N072 says "next time we move into Module C on Treasury Management", and N070 drops the revision. `course_plan.md` places
**BR (Module B revision)** right after B14b. Fix: restore the revision preview in both lines (N072 also gets a goodbye that is not shared).

**M2. N069: closing map with no recall.**

**L1. N024a is answered two lines earlier.** N023 already says "total CRR including both mandatory and excess balances… zero percent", and
N062e asks the same again later. Acceptable as an immediate check; for a real retrieval, move it or ask about a different item. No edit.

Sums redone: N029 825; N032 610, 825 ÷ 610 = 135.25 %; Coastal ASF 450 + 1,080 + 150 = 1,680; RSF 20 + 850 + 500 + 9 = 1,379; NSFR 121.83 %;
twist 1,320 ÷ 1,379 = 95.72 %, shortfall 59; N068d 120; N068h 115 %; N068l 640 ÷ 700 = 91.43 %. All correct. N027's narrowing to *trade-finance*
guarantees and LCs at 3 % matches fact row 87 (the old "trade or not" was the error). N010 deferral dates, N011 exclusions, N016 net derivative
liabilities, N026 non-HQLA securities 85 %, N058 BLR-6 items and N062 CIMS are all in the sheet.

---

## Fix edits

### B09

```edits
N021 | The ideal governance structure runs four tiers from top to bottom: the Board, the Risk Management Committee, the Asset Liability Management Committee, ALCO, and the market risk group, or middle office. Which of these four tiers sets the bank's overall risk limits?
N029a | Watch three broker rules that exam statements like to twist: a broker acts only as an intermediary and never deals as a principal, broker notes must reach the back office the same day, and brokerage is paid only by the back office.
N017 | Check yourself: what are the four market-risk factors in the Basel definition?
N043 | RBI's twenty twenty-five note makes sensitivity limits and VaR limits mandatory for every marked-to-market trading activity, with trades booked on systems that compute sensitivities every day, along with operational stop-loss or action triggers approved by top management within the Risk Management Committee's overall policy limits.
N090 | Before we leave the dealing floor, four boxes sit empty on tonight's map. What goes in each one? Say all four to yourself before I fill them in. [hold 6s]
```

### B09b

```edits
N105n + | That closes the round, and four branches of tonight's map are still empty. Which four ideas belong there? Name them to yourself before I fill them in. [hold 6s]
N100 | Its main limitation is clear: unlike VaR, stress tests attach no probabilities to outcomes, the one exception being a specialist tail-statistics method called Extreme Value Theory; shock choices also stay subjective, and pulling the data together demands heavy IT work.
N105a | Now an exam-style practice round with seven fresh questions. Question one, no-options numerical: two thousand shares at four hundred rupees each; daily volatility one point five percent; ninety-nine percent confidence with zed two point three three. Pause if needed and find the sixteen-day VaR in rupees.
```

### B10

```edits
N024 | An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
N112 | Before we close the credit desk, four boxes wait on tonight's map. Can you name all four before I fill them in? [hold 6s]
N117 | That wraps up credit governance, Expected Loss, and credit models. Leave that Zed-score sum on your desk for the morning, and next class we open the post-sanction loan files.
N108a | Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
```

### B11

```edits
N002 | First, the Altman Zed-score from last class. Multiply each of those five ratios by its weight and add them up. What total do you get? [hold 6s]
N002 + | The five products are zero point zero six, zero point one four, zero point one six five, zero point three, and zero point nine, and together they make one point five six five.
N099 | Before we close the file, four layers of credit control wait on tonight's map. Can you name them in order before I fill them in? [hold 6s]
N104 | That completes credit risk control from a single branch file to the whole portfolio. Close the file for now, and next class we hand some of that risk to others.
N095a | Now seven fresh questions across tonight's rules, mixed the way the paper mixes them.
```

### B11b

```edits
N064 | Every other entity counts as retail.
N064b | No. Individuals are completely barred from both CDS and TRS, even for hedging.
N077c | Question two, no options: a bank securitises two hundred and eighty crore of thirty-six-month bullet-principal loans and three hundred and sixty crore of fifteen-month two-wheeler loan pools. Find the total minimum MRR in crore.
N078 | Before we wrap up, four branches of tonight's map are still empty: mitigation, securitisation, the four instruments, and India's rulebook. Can you fill each one from memory before I do? [hold 8s]
N083 | That completes credit risk passed on and the residual pieces that stay behind. Let those four instruments settle, and next class a forged cheque opens the door to operational risk.
N049 | Because the investor pays principal upfront, a CLN is funded, and that investor is the protection seller, carrying double risk: the reference borrower can default, and the bank that issued the note can default too.
N077a | Seven exam-style questions now, with fresh numbers. Question one, no options: an NBFC securitises seven hundred and forty crore of twenty-five-year residential home loans as RMBS. Find the exact minimum MRR in crore.
```

### B12

```edits
N065 | Before we close, four layers of operational risk wait on tonight's map. Can you name all four before I walk through them? [hold 6s]
N071 | That completes operational risk from cause and event to resilience. Step away from the screen for a while, and next class we meet a bank that is profitable yet runs short of cash.
N048 | To capture rare, severe tail events that have not yet occurred in internal history. Hold the toolkit in order: process mapping, periodic Risk and Control Self-Assessment, frequency-versus-severity loss databases, live Key Risk Indicators, and forward-looking scenario analysis for rare tail shocks.
N013b | Because the slip happens while entering and executing the transaction, it is an execution error, not external fraud or market risk.
N064a | Six questions in the paper's own style now. Question one: a forex dealer instructed to sell two lakh fifty thousand euros accidentally enters a buy order in the system. Name the error type and Basel event category.
```

### B13

```edits
N075n + | Before we close, four layers of liquidity risk wait on tonight's map. Can you name them before I fill them in? [hold 6s]
N076 | Solvency differs from liquidity, with funding, time, and call risk alongside Basel's funding, market, and intraday split.
N079 | That completes liquidity fundamentals from branch queues to contingency funding plans. Give the ladders a rest, and next class RBI's liquidity rulebook opens.
N051 | No treasury desk can patch a hole that size by improvising on Monday morning.
N075a | Seven exam-style questions now, starting with statements. Question one, three brief statements. One: the ALM Support Group heads ALCO. Two: ALCO implements the Board-approved liquidity strategy. Three: behavioural assumptions are checked at least once in six months. Which statements are right?
```

### B13b

```edits
N010 | First, two quick meanings before the formulas: volatile liabilities are funds that can leave the bank at short notice, such as short-term deposits and market borrowings, while temporary assets are liquid assets the bank can turn into cash quickly, such as cash, excess government securities, and short-term placements.
N011 | Ratio two divides core deposits, the stable deposits that stay with the bank even under mild stress, by total assets. Here, higher is safer because stable deposits anchor the book.
N072i + | Before we close, try the chants from memory first: the stock ratios, the ladder, the cross-border rules, and the returns. Can you say each one before I do? [hold 8s]
N073 | Stock ratios: core and temporary assets up, volatile and illiquid down; cover below one flashes red; inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR.
N076 | That wraps up RBI's quantitative liquidity rulebook from stock snapshots to supervisory returns. Put the ratios away for the evening, and next class we face the thirty-day survival test.
```

### B14

```edits
N062t + | Before we close, say tonight's chants to yourself first: the LCR frame, the tiers and run-offs, and the governance rules. Can you get each one out before I do? [hold 8s]
N069 | Frame: thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows.
N072 | Check the seventy-five percent inflow cap before you divide, every single time. Let the run-off table sink in, and next class Module B reaches its last page.
```

### B14b

```edits
N068n + | Before we close Module B, four anchors go on the board: NSFR with its ASF steps, the RSF ladder, the returns calendar, and the two pairs to keep apart. Can you say each one before I do? [hold 8s]
N069 | First, NSFR runs over one year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year.
N070 | Every single topic of Module B is now complete, from risk fundamentals and Basel capital stacks through market, credit, operational, and liquidity risk, and our Module B revision class comes next to pull the whole map together with the high-yield traps.
N072 | That completes Module B from start to finish. Be genuinely proud of getting through it. Take a well-earned evening off, and next time we pull the whole module together in the revision class.
```
