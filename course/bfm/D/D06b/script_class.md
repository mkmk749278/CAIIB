# D06b · "Interest rate risk 3: strategies, controls and IRRBB" · CLASS EDITION (script c2, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_D.md`, all fixes applied. **LOCKED (craft).**
* Status: c2, 2026-12-14: rewritten by Claude from the c1 Gemini draft (2026-11-24, never reviewed; kept as `script_class_c1.md`) with the past-question pass (pastq10: Gemini audit + edits checked by Claude). Content review: `course/bfm/_batches/review_pastq10.md`.
- **pq10 (2026-12-14) LOCKED: past-question pass, batch 10** (Gemini audit + edits checked by Claude; c2 full rewrite of the unreviewed c1 draft, whole script reviewed; `course/bfm/_batches/review_pastq10.md` 1 H / 7 M / 17 L fixed).
* Plan: course/bfm/D/plans_D.md §D06b (v4 split from D05 / D06). Course order v4: D05 → D06 → D06b → D07.
* Syllabus: D5.3 (strategies for controlling interest rate risk), D5.4 (controls and supervision; sound practices), D5.5 (RBI guidelines on IRRBB).
* Facts: research/bfm/facts/D5.3-D5.5_D06b.md, rows [F1]–[F29] (ids repaired at c2). D06's homework cites D06's fact sheet F5–F6; the HTM five per cent rule is taught in C07b (recalled here).
* Rule version (opening card): "RBI (Commercial Banks – Asset Liability Management) Directions, 2025 (28 Nov 2025; TGA + DGA in force) · Miscellaneous Directions, 2025 (PV01 cap para 37 deleted 19 Oct 2026, RBI/2026-27/294) · Rupee Interest Rate Derivatives Directions, 2025 (eff. 1 Mar 2026) · Investment Portfolio Directions, 2025 (updated 1 Oct 2026) · Forthcoming Instructions Directions, 2025, Ch. V IRRBB: issued, coming · as at 31 December 2026".
* Greeting / goodbye (new, checked against greetings.md): greeting "Hello again, everyone. Last class put a price on South Bank's gap; today the Board asks what we do about it." goodbye "Reshape, hedge, control, report: that is how a bank tames its rate risk. Next, we see whether the profit it earns was worth the risk."
* Story: South Bank's treasury floor, Bengaluru (illustrative; continues D05–D06). Mr. Venkat (treasury head) takes D06's result to the ALCO; Sahana (new officer) asks the plain questions. Godavari Bank (illustrative) for the closing case. All names, amounts and durations are illustrative.
* Confusion points (spoon-fed): (a) which way to move each side to cut liability sensitivity, and the "inappropriate tactic" question (N017–N027); (b) which swap for which gap (N031–N036); (c) the PV01 cap is gone, the HTM five per cent rule stays (N037–N042); (d) who does what: Board / RMC limits, ALCO executes, independent risk unit measures, ACB vets the auditor (N045–N058); (e) today's rules (11 buckets, 200 bps, 20 % of MVE) against the coming IRRBB (19 buckets, six shocks, 250 bps parallel for rupees, 15 % of Tier 1) (N061–N078).
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: short forms written hyphenated (A-L-C-O is written ALCO and said "al-co"; H-T-M, A-F-S, M-V-E, E-V-E, N-I-I, I-R-R-B-B, P-V-zero-one, R-S-A, R-S-L, M-D-G, A-C-B, R-M-C); say_it_right.py writes them plain. "Delta" spoken as "the change in".
* Not in this video: six sources, repricing gap, NIM (D05); duration gap and change in equity derivation, MCLR, EBLR (D06); swap, FRA and futures mechanics (C08–C09); HTM categories and the five per cent rule in full (C07b); ICAAP (Module B).
* Cue sheet: S scene · N note · G glow · B board mark · M map · C card · H hold. Picture: the ALCO table with two lever cards ("Reshape" and "Hedge"); a governance ladder (Board → RMC → ALCO → ALM Support Group); a two-column card "In force today | Issued, coming".


---

## Warm-up

N001 · Bengaluru, South Bank's treasury floor. Mr. Venkat is printing last class's duration gap number for tomorrow's meeting of ALCO, the Asset Liability Management Committee, where the Board has one blunt question: whether to reshape the balance sheet, or hedge it.
> 0 C: rule-version card (ALM Directions 2025 · PV01 cap deleted 19 Oct 2026 · Rupee IRD Directions 2025 · Investment Directions 2025 · IRRBB: issued, coming · as at 31 Dec 2026) [F10, F20, F24] · 1 S: treasury floor, printer, Mr. Venkat


N002 · First, a quick warm-up from last class's practice sum, remembering asset duration minus weighted liability duration: rate-sensitive assets, RSA, five thousand crore, asset duration MDA three years; rate-sensitive liabilities, RSL, four thousand crore, liability duration MDL one year. Pause if you want to key it in: what is the duration gap?
> 1 C: homework card "RSA 5,000 · MDA 3 · RSL 4,000 · MDL 1 · Δi +1 % → MDG? ΔE?" · 2 H: 8 s · H: 10 s


N003 · Two point two years. Four thousand over five thousand is zero point eight; times one year, zero point eight; three minus that.
> 1 C: keys "4000 ÷ 5000 = 0.8 × 1 = 0.8 · 3 − 0.8 = 2.2" (D06 fact sheet F5)


N004 · And the change in equity at plus one per cent: two point two, times five thousand, times one per cent, a hundred ten crore. With the minus sign, a fall.
> 1 C: keys "2.2 × 5000 × 1 % = 110" · 2 N: "ΔE = −₹110 cr" (D06 fact sheet F6)


N005 · Now look at South Bank's own figure: a duration gap of one point eight five, where the standard two-hundred-basis-point shock took thirty-seven per cent off net worth.
> 1 N: "South Bank: MDG 1.85 · 200 bps → MVE −37 % (D06)"


N006 · So the Board asks ALCO whether to reshape the balance sheet or hedge it with derivatives.
> 1 S: ALCO table, two lever cards "Reshape" and "Hedge"


N007 · Sahana adds a sharp question of her own: why not just bring the gap to zero and stop worrying?
> 1 C: card "Gap = 0 → no rate risk at all?" · 2 H: 3 s · H: 5 s


## Chapter 1 · Two levers: reshape and hedge

N008 · Because no bank can remove both kinds of rate risk at once. Lock everything in long fixed bonds, and earnings stay steady, but value swings.
> 1 S: see-saw "long fixed bonds → earnings steady · value at risk" [F1]


N009 · Keep everything overnight, and value stays steady, but earnings jump with every rate move. So a bank chooses its risk, inside Board limits.
> 1 S: see-saw "overnight → value steady · earnings swing" · 2 B: underline "a chosen trade-off inside Board limits" [F1]


N010 · Lever one: reshape the balance sheet. ALCO changes the periods and the mix of the new loans, deposits and investments it takes on.
> 1 C: lever card "Reshape: maturity and mix of new assets and liabilities" · 2 M: node "Strategies → on the balance sheet" [F2]


N011 · It can shorten or lengthen investments, change deposit periods, fixed or floating, and change how often loan rates reset.
> 1 N: "Investments shorter / longer · deposits fixed / floating, retail / wholesale · loan reset terms" [F2]


N012 · South Bank's problem is long assets sitting against short liabilities. Which way should each side move?
> 1 C: card "Long assets, short liabilities: move assets ? move liabilities ?" · 2 H: 4 s · H: 5 s


N013 · Shorten the assets, or make them floating, and lengthen the liabilities. The two sides come closer, and the gap narrows.
> 1 S: see-saw levels out: asset pan shorter, liability pan longer [F2, F6]


N014 · The same logic for a liability-sensitive bank, one whose deposits reprice faster than its loans. Rates are expected to rise.
> 1 N: "Liability-sensitive (negative repricing gap) · rates expected ↑" [F6]


N015 · Its deposit costs would climb faster than its loan income. To cut that sensitivity, it moves the two sides the same way South Bank did.
> 1 N: "Rates ↑ → deposit costs rise first → NII ↓" [F6]


N016 · Loans turn floating, so income resets sooner. Fixed deposits get longer, so costs stay locked.
> 1 S: two arrows "Loans → floating (income resets sooner) · deposits → 5-year fixed (cost locked)" [F6]


N017 · One paper asked the reverse: which tactic is not appropriate for lowering liability sensitivity? Always read the word not twice.
> 1 C: past-exam badge "Dec 2023: inappropriate tactic for lowering liability sensitivity"


N018 · The wrong ones go the other way: lengthening fixed-rate loans, buying long fixed bonds, or moving long deposits into short money. Each widens the gap.
> 1 C: trap card "Longer fixed loans ✗ · long fixed bonds ✗ · short funding ✗ → gap widens" [F6]


N019 · Lengthening fixed-rate assets helps the opposite bank: an asset-sensitive one, when rates are expected to fall.
> 1 N: "Longer fixed assets → protects asset-sensitive bank when rates ↓" [F6]


N020 · Can treasury simply sell its long held-to-maturity bonds to shorten the book?
> 1 C: card "Sell HTM bonds to cut duration?" · 2 H: 3 s · H: 5 s


N021 · Only a little. From the investment class: sales out of HTM, held to maturity, are capped at five per cent of the opening carrying value a year, unless RBI approves.
> 1 C: card "HTM sales ≤ 5 % of opening carrying value a year (else prior RBI approval)" [F3]


N022 · Bonds a bank expects to sell for rate management belong in AFS, available for sale, from the start. Moving between categories needs the Board and RBI.
> 1 N: "ALM bonds to sell → AFS · reclassification: Board + RBI approval" [F4]


N023 · Reshaping is slow, so there is lever two: hedging off the balance sheet with rupee rate derivatives.
> 1 C: lever card "Hedge: rupee interest rate derivatives" · 2 M: node "Strategies → off the balance sheet" [F7]


N024 · RBI's derivatives directions, in force from March twenty twenty-six, allow a hedge for the whole balance sheet, a portfolio, or a single item.
> 1 N: "Hedge level: balance sheet · portfolio · single asset or liability" [F7]


N025 · The tools you met in the treasury classes include interest rate swaps, forward rate agreements, and interest rate futures. They also include caps and floors, which set rate ceilings and floors, collars, which combine both into a band, and swaptions, which are options to enter a swap.
> 1 C: card "IRS · FRA · IRF · caps · floors · collars · swaptions" [F8]


N026 · And a swap that hedges an HTM bond does not spoil its HTM label. The swap is a separate deal.
> 1 N: "IRS hedging an HTM bond → bond stays HTM" [F9]


N027 · To pick the right swap when rates are expected up and the bank is liability-sensitive, the bank wants to pay a fixed rate and receive a floating one.
> 1 B: box "Liability-sensitive + rates ↑ → pay fixed, receive floating" [F6]


N028 · If rates rise, the floating it receives climbs with its deposit costs, while what it pays stays fixed.
> 1 S: swap arrows "pays fixed → · ← receives floating ↑" [F6]


N029 · Now flip it: a positive gap, and rates expected to fall. Which swap fits?
> 1 C: card "+Gap · rates ↓ expected → which swap?" · 2 H: 4 s · H: 5 s


N030 · Receive fixed, pay floating. The fixed receipts hold up while floating income falls.
> 1 N: "Receive fixed, pay floating ✓" [F6]


N031 · Two styles of using these levers. A defensive bank keeps its gap near zero, so net interest income, NII, stays steady whichever way rates go.
> 1 C: card "Defensive: gap ≈ 0 · NII steady" [F5]


N032 · An aggressive bank takes a view. Expecting a rise, it widens a positive gap; expecting a fall, it widens a negative one.
> 1 C: card "Aggressive: rates ↑ → widen +gap · rates ↓ → widen −gap" [F5]


N033 · Put together, that gives four clear combinations of the gap's sign against the expected rate move. Positive gap with rising rates gains automatically, while positive gap with falling rates needs protection; negative gap with falling rates gains automatically, while negative gap with rising rates must defend.
> 1 B: 2 × 2 table "+gap & ↑: gain · +gap & ↓: defend · −gap & ↑: defend · −gap & ↓: gain" [F6]


N034 · One old limit has gone. Older books cap the PV zero one of rupee derivatives at zero point two five per cent of net worth, where PV zero one is the rupee change in value for a one-basis-point rate move.
> 1 C: trap card "PV01 ≤ 0.25 % of net worth" [F10]


N035 · RBI deleted that cap on the nineteenth of October twenty twenty-six. The five per cent HTM sale rule stays.
> 1 C: trap card "PV01 cap: deleted 19 Oct 2026 ✗ · HTM 5 % rule: stays ✓" [F3, F10]


N036 · Examiners plant the deleted cap as if it still stood.
> 1 N: "Exam trap: deleted PV01 cap offered as valid ✗" [F10]


## Chapter 2 · Who decides, and who checks

N037 · Tomorrow's ALCO meeting has a place in a ladder of four steps.
> 1 S: governance ladder, four empty rungs [F11]


N038 · At the top, the Board: it owns the strategy, the policies, the risk appetite and the limits.
> 1 S: rung 1 "Board: strategy · policy · appetite · limits" [F11]


N039 · Next, the Risk Management Committee, which reports to the Board. It looks at each risk and how risks feed each other.
> 1 S: rung 2 "Risk Management Committee (of the Board)" [F11]


N040 · Then ALCO, headed by the chief executive or an executive director. It carries out the strategy and keeps the bank within the limits.
> 1 S: rung 3 "ALCO (CEO / CMD / ED): executes · keeps limits" [F11]


N041 · At the bottom sits the ALM Support Group, ALM meaning asset liability management: the staff who analyse, simulate, and report to ALCO.
> 1 S: rung 4 "ALM Support Group: analyse · simulate · report" [F11]


N042 · Limits on earnings at risk, and on swings in the market value of equity, are set with the Board or its Risk Management Committee.
> 1 N: "Limits on EaR and MVE volatility: Board / RMC" [F12]


N043 · ALCO gives prior approval to the yields, assumptions, buckets and behaviour studies used in the duration gap.
> 1 N: "ALCO pre-approves DGA yields · assumptions · bucketing · behavioural studies" [F13]


N044 · Should the dealers who take rate positions also measure and report their own risk?
> 1 C: card "Dealers measure their own risk?" · 2 H: 3 s · H: 5 s


N045 · No. That is marking your own exam paper. The unit that measures and controls rate risk stays independent and reports straight to senior management and the Board.
> 1 C: card "Position-takers ≠ risk measurers · independent unit → senior management / Board" [F14]


N046 · A new product gets a careful review and a test phase before it goes out. A major hedge is approved in advance, with its own limits.
> 1 N: "New product: pre-acquisition review + test phase · major hedges: prior approval + limits" [F15]


N047 · Any position over a Board limit, or about to cross one, goes up the ladder at once, with a set rule for what happens next.
> 1 N: "Breach or near-breach → escalate at once · clear corrective rules" [F16]


N048 · Reports to the Board carry the summary and the detail behind it: exposures, limits, key assumptions, stress tests and audit findings.
> 1 N: "Board reports: summary + detail (limits, assumptions, stress tests, audit)" [F17]


N049 · Policies and key assumptions are reviewed at least once a year. Models are checked independently, and the Audit Committee of the Board vets the auditor.
> 1 N: "Review ≥ yearly · independent validation · auditor vetted by the Audit Committee of the Board" [F18]


N050 · In the exam, governance comes as three statements to judge, or a which-is-not that swaps the roles. Keep the ladder in order.
> 1 C: card "Board / RMC: strategy, limits · ALCO: executes, approves DGA inputs · independent unit: measures · ACB: vets the auditor" [F11–F18]


N051 · Quick check. Who gives prior approval to the buckets and behaviour studies in the duration gap?
> 1 C: card "Who pre-approves DGA buckets and behavioural studies?" · 2 H: 3 s · H: 5 s


N052 · ALCO.
> 1 N: "ALCO ✓" [F13] · 2 M: node "Controls → 4 steps, one independent check"


## Chapter 3 · R-B-I's rules: in force today, and coming

N053 · Interest rate risk in the banking book, IRRBB, is the risk to a bank's capital and earnings from rate moves hitting everything outside the trading book.
> 1 C: names-first card "IRRBB: risk to capital and earnings · banking book" [F19]


N054 · Its three main kinds you already know: gap risk, basis risk and option risk.
> 1 N: "Gap · basis · option risk" [F19]


N055 · Sahana has read two different rulebooks on this. Which one is actually in force today?
> 1 S: two-column card "In force today | Issued, coming" · H: 5 s


N056 · In force today is chapter seven of the ALM Directions, twenty twenty-five: both the repricing gap and the duration gap, on the whole balance sheet.
> 1 N: left column "ALM Directions 2025, Ch. VII: TGA + DGA · global" [F20]


N057 · Eleven time buckets. For deposits with no fixed maturity, like savings, banks study at least three years of behaviour, revised once a year in the first quarter.
> 1 N: left column "11 buckets · behavioural studies ≥ 3 years of data · revised yearly in Q1" [F23]


N058 · The shock is two hundred basis points, and the outlier line is a fall of more than twenty per cent of the market value of equity.
> 1 N: left column "200 bps · outlier > 20 % of MVE (banking book)" [F21, F22]


N059 · Issued and coming next are the Basel-style IRRBB rules, issued in February twenty twenty-three and now in the Forthcoming Instructions Directions. The start date is not yet notified.
> 1 N: right column "IRRBB: issued 17 Feb 2023 · Forthcoming Instructions Directions 2025, Ch. V · start date: not notified" [F24]


N060 · Only after it starts will the old gap and duration methods be phased out. Meanwhile, banks already send RBI quarterly figures on the change in economic value and in NII.
> 1 N: right column "TGA / DGA phase out only after start · quarterly ΔEVE and ΔNII returns now" [F24, F25]


N061 · When it starts, there are nineteen time buckets. For economic value, banks run six shock tests: parallel up and down, steeper, flatter, short rates up, and short rates down. For NII, they run two parallel shocks.
> 1 N: right column "19 buckets · 6 shocks: parallel ↑ ↓ · steepener · flattener · short ↑ · short ↓" [F26]


N062 · For rupees, RBI sets three shock sizes: two hundred fifty basis points parallel, three hundred for short rates, and two hundred for long rates.
> 1 N: right column "INR: parallel 250 · short 300 · long 200 bps" [F26]


N063 · The change in economic value assumes a run-off balance sheet: today's positions simply mature, nothing is replaced, and the bank's own equity is left out.
> 1 N: "ΔEVE: run-off balance sheet · own equity excluded" [F27]


N064 · The change in NII assumes a constant balance sheet: whatever matures is replaced like for like, over a rolling twelve months.
> 1 N: "ΔNII: constant balance sheet · rolling 12 months" [F27]


N065 · Deposits with no fixed maturity are split into core and non-core using ten years of data. Non-core goes overnight.
> 1 N: "NMDs: core / non-core from 10 years of data · non-core → overnight" [F28]


N066 · Core deposits are capped in three tiers: retail transactional accounts, like active salary accounts, at ninety per cent and five years; retail non-transactional, like idle savings, at seventy per cent and four and a half years; and wholesale at fifty per cent and four years.
> 1 C: card "Core caps: retail transactional 90 % · 5 y · retail non-transactional 70 % · 4.5 y · wholesale 50 % · 4 y" [F28]


N067 · The outlier line tightens: a fall in economic value of more than fifteen per cent of Tier one capital, under any of the six shocks.
> 1 N: right column "Outlier: ΔEVE fall > 15 % of Tier 1 · any of 6 shocks" [F29]


N068 · It sits in Pillar two, the supervisor's review. An outlier may be told to raise capital, cut the exposure, tighten its assumptions or improve its controls. Pillar three adds yearly disclosures.
> 1 N: "Pillar 2 (SREP): raise capital · reduce / hedge · constrain parameters · improve controls · Pillar 3: annual disclosure" [F29]


N069 · Examiners swap the two columns: eleven buckets with nineteen, two hundred basis points with two hundred fifty, twenty per cent of equity value with fifteen per cent of Tier one.
> 1 C: trap card "Today: 11 · 200 bps · 20 % MVE · 3 years data | Coming: 19 · 250 bps · 15 % Tier 1 · 10 years" [F23, F26, F28, F29]


N070 · Under the coming rules, which balance sheet does the change in economic value assume?
> 1 C: card "ΔEVE: run-off or constant balance sheet?" · 2 H: 3 s · H: 5 s


N071 · Run-off, without the bank's own equity. The constant balance sheet is for NII.
> 1 N: "Run-off ✓ · constant = ΔNII" [F27] · 2 M: node "IRRBB → today 11 buckets · coming 19"


## Close

N072 · Let's test the outlier line on Godavari Bank's figures, with no options to lean on.
> 1 S: case folder "Godavari Bank (illustrative)"


N072a · RSA eight thousand crore, duration three point two zero years; RSL six thousand crore, duration two point zero zero; equity twelve hundred crore; and a shock of plus two hundred basis points.
> 1 N: "RSA 8,000 · MDA 3.20 · RSL 6,000 · MDL 2.00 · equity 1,200 · +200 bps" [F20]


N072b · Step one: pause if you want to jot those figures down, then find the duration gap.
> 1 C: step card "1. MDG?" · 2 H: 8 s · H: 12 s


N072c · Six thousand over eight thousand: zero point seven five. Times two: one point five. Three point two zero minus one point five: one point seven zero years.
> 1 C: keys "6000 ÷ 8000 = 0.75 × 2 = 1.5 · 3.20 − 1.5 = 1.70" [F20]


N072d · Step two: find the change in equity, and say whether Godavari Bank is an outlier today.
> 1 C: step card "2. ΔE? Outlier?" · 2 H: 10 s · H: 12 s


N072e · One point seven times eight thousand, times two per cent, is two hundred seventy-two crore down. Divided by twelve hundred, that is twenty-two point six seven per cent. Past twenty, so it is an outlier.
> 1 C: keys "1.7 × 8000 × 2 % = 272 · 272 ÷ 1200 × 100 = 22.67" · 2 N: "−22.67 % > 20 % → outlier" [F22]


N072f · Step three: a pay-fixed swap brings the gap down to one point two zero. What is the new percentage fall?
> 1 C: step card "3. MDG 1.20 → % fall?" · 2 H: 10 s · H: 10 s


N072g · One point two times eight thousand, times two per cent, is one hundred ninety-two crore. Divided by twelve hundred, that is sixteen per cent, safely inside the line.
> 1 C: keys "1.2 × 8000 × 2 % = 192 · 192 ÷ 1200 × 100 = 16" · 2 N: "−16 % < 20 % ✓" [F22]


N072h · Two slips cost marks: dividing by assets instead of equity, and keying two hundred basis points as twenty per cent instead of two.
> 1 C: trap card "÷ equity ✓ · ÷ assets ✗ · 200 bps = 2 % ✓" [F22]


N073 · Now six questions to finish: a which-is-not, statements to judge, and a sum with no options.
> 1 C: round card "Past-paper round · 6 questions" · H: 3 s


N074 · First. A bank wants to lower its liability sensitivity before rates rise. Which is not appropriate: floating-rate loans, five-year fixed deposits, replacing two-year fixed loans with seven-year fixed loans, or shorter AFS bonds?
> 1 C: card "NOT appropriate: (a) floating loans (b) 5-year FDs (c) 2-year → 7-year fixed loans (d) shorter AFS bonds" · 2 H: 6 s · H: 8 s


N075 · The seven-year fixed loans. Longer fixed assets widen the negative gap.
> 1 N: "(c) ✓" [F6]


N076 · Second, three statements. One: ALCO approves the bank's risk appetite and earnings limits. Two: dealers must not measure their own risk. Three: the Audit Committee of the Board vets the model auditor. Which are correct?
> 1 C: card "(i) ALCO approves appetite / EaR limits (ii) dealers don't measure own risk (iii) ACB vets auditor" · 2 H: 7 s · H: 10 s


N077 · Two and three. The Board, or its Risk Management Committee, sets appetite and limits; ALCO carries them out.
> 1 N: "(ii) ✓ (iii) ✓ · (i) ✗" [F11, F12, F14, F18]


N078 · Third, no options. An HTM book opened the year at eighteen thousand crore and closed at twenty thousand. What is the most it may sell without RBI's approval?
> 1 C: card "HTM opening 18,000 · closing 20,000 → max sale without RBI approval?" · 2 H: 8 s · H: 8 s


N079 · Nine hundred crore: five per cent of the opening eighteen thousand. The closing figure is the distractor.
> 1 C: keys "18000 × 5 % = 900 · trap: 5 % of closing 20,000 ✗" [F3]


N080 · Fourth, three statements. One: a swap on an HTM bond keeps it HTM. Two: rupee derivatives are capped at a PV zero one of zero point two five per cent of net worth. Three: hedges can cover a portfolio. Which one is not correct today?
> 1 C: card "NOT correct: (a) IRS keeps HTM (b) PV01 ≤ 0.25 % of net worth (c) portfolio-level hedge" · 2 H: 6 s · H: 10 s


N081 · The PV zero one cap. It was deleted in October twenty twenty-six.
> 1 N: "(b) ✓ not correct" [F10]


N082 · Fifth. How many time buckets in today's gap statement, and how many under the coming IRRBB rules?
> 1 C: card "Time buckets: today? coming?" · 2 H: 4 s · H: 6 s


N083 · Eleven today; nineteen when the new rules start.
> 1 N: "11 today · 19 coming ✓" [F23, F26]


N084 · Sixth, three statements on the coming framework. One: economic value uses a run-off balance sheet. Two: the rupee parallel shock is two hundred basis points. Three: the outlier line is fifteen per cent of Tier one. Which are correct?
> 1 C: card "(i) ΔEVE run-off (ii) INR parallel 200 bps (iii) outlier 15 % of Tier 1" · 2 H: 7 s · H: 10 s


N085 · One and three. The coming rupee parallel shock is two hundred fifty; two hundred is today's.
> 1 N: "(i) ✓ (iii) ✓ · (ii) ✗ (250 bps)" [F26, F27, F29]


N086 · Three pillars hold up today's class. Say them in order, with one line each, before the board does.
> 1 M: branch "Strategies · Controls · IRRBB" with 3 empty boxes · 2 H: 5 s · H: 5 s


N087 · Strategies: reshape or hedge, the four-box table, and no PV zero one cap. Controls: the four-step ladder and an independent check. IRRBB: today's eleven-bucket rules against the coming nineteen-bucket ones.
> 1 M: fill the three boxes · 2 C: card "You can now: pick the right lever · name who decides · tell today's rules from the coming ones"


N088 · Before next class, try this practice sum: a duration gap of one point five, RSA six thousand crore, equity six hundred crore. At plus two hundred basis points, find the per cent fall and whether it is an outlier.
> 1 C: homework card "MDG 1.5 · RSA 6,000 · equity 600 · +200 bps → % fall? outlier?" [F22]


N089 · And for next class: two branches report the same profit, but one made it on treasury gains in a year of falling rates. Which profit would you plan on?
> 1 C: preview card "Same profit · one from treasury gains → which to plan on?" · H: 4 s


N090 · Reshape, hedge, control, report: that is how a bank tames its rate risk. But was the profit it earned worth the risk? That is next class.
> 1 S: notebook closes
