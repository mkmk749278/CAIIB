# B05 · "The capital stack: layers, buffers and the leverage ratio" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**
* Past-question lines: 2026-12-23, Gemini pqB8 (PR #222) rewritten into the class voice and checked by Claude (facts in RBI text or the fact sheet, sums worked twice). **LOCKED.**

- **c1 (2026-12-14)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a case just before the round, a past-exam round of eight). Module B batch 3.
- **LOCKED c1.1 (2026-12-14)**: `_batches/review_B3.md` (1 H / 7 M / 10 L) fixed: H1 the 2026 Dividend Directions allow no dividend at CET1 ≤ 8 + z (N040, N081–N082, N089–N090, N093: the CCB table caps all payouts); M1 old-figure answering rule (N030); M2 exactly 8 % still in the 40 % band (N090); M3 bank 2's split (N004); M4 D-S-I-B charge as % of RWA (N066); M5 Tier 1 + CCB 9.5 (N032, N105); M6 FY 2026-27 (N081); M7 round opener, score line and check openers varied; L1–L10 applied.

- **Syllabus**: B3.13, B3.14, B3.15, B3.16; D2.1, D2.2 (with B04, B06–B08). **Facts**:
  `research/bfm/facts/B3.13-B3.16-D2.1-D2.2_B05.md`; rows cited as [F12]. B04 facts as [B04 F#], B04b as [B04b F#].
- **Rule version (opening card)**: "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025, paras
  9–28 and 250–270 (as updated 7 Oct 2026; amendments to 23 Oct 2026) · D-SIB list 23 Nov 2026 · Dividend Directions
  10 Mar 2026 · BCBS Basel III (2011) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (a stack of bricks: common equity at the bottom, then
  the other layers, buffer bricks on top; a tap on the dividend pipe; a plain ruler for the leverage ratio); answer before
  and after every idea; four chapters with a recall opener and a check; a case just before the round; past-exam round;
  map from memory; "you can now".
- **Money**: rupees in crore, illustrative and labelled so.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √). Key presses spoken and shown, one operation at a time.
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–20 s; chapter ends 1 s.
- **Say it right**: "Tier One / Two"; numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Hi everyone, good to see you. Two banks, the
  same capital ratio, and only one of them can pay its shareholders freely. Let's find out why." / "That's the whole
  stack, brick by brick, with the ruler beside it. Give your mind a rest, and next class we weigh the loans themselves."
- **Picture**: a stack of bricks built live: C-E-T one (wide, dark), A-T one, Tier Two; then the conservation buffer brick
  on top of the common equity, a dotted countercyclical brick, a D-S-I-B brick for three named banks; a tap on a pipe
  "dividends" that closes step by step; a plain ruler "Tier 1 ÷ exposure". The Module B map grows branch 3 "The rulebook:
  Basel" with "capital stack · buffers · leverage · D-SIBs".
- **Music bed**: low under the warm-up; out for the sums, the case and the round.
- **Past-exam mentions (4)**: revaluation reserves 55 % (Dec 2026, N020); C-E-T one + C-C-B (Jul 2024, Jun 2026, N034);
  D-S-I-B names (Dec 2023, Dec 2026, N064); leverage minimums (Jun 2023, Dec 2023, Dec 2024, Jun 2026, N076).

---

## Warm-up

N001 · Picture two Indian banks with the exact same twelve per cent capital ratio and healthy profits, yet RBI lets only one of them pay out freely to its shareholders. By the middle of this class, you'll calculate why.
> 1 S: notebook page opens; the rule-version card · 2 S: two bank buildings side by side, each with "C-R-A-R 12 %" on the door · 3 N: "Module B · class 6"

N002 · That starts with last class's closing prompt: Basel One's Tier One mixed equity, preference shares and disclosed reserves. Which single piece does Basel Three value most?
> 1 S: homework card "Tier 1 under Basel One → which part does Basel Three want most?" · H: 4 s

N003 · Common equity: paid-up equity shares and the reserves kept back from profits. It comes first because it absorbs losses immediately on any ordinary day, and the bank never has to repay it.
> 1 S: answer box "common equity = paid-up shares + reserves" [F3, F6] · 2 B: underline "takes a loss first · never repaid"

N004 · Now look at our two twelve-per-cent banks. Bank One holds ten per cent in common equity. Bank Two holds only seven and a half per cent in common equity, filling the remaining four and a half per cent with preference shares and bonds, enough to fill their own share of the minimum.
> 1 S: door signs; inside bank 1 a tall dark brick "10", inside bank 2 a short dark brick "7.5" with lighter bricks on top "A-T 1 ≥ 1.5 · Tier 2 ≥ 2" · H: 1 s

N005 · Both earn good profits. Which one will RBI let pay out less, and how much less? Keep your guess; you'll work it out yourself in chapter two.
> 1 S: a pipe "dividends" from each bank, both taps open, a question mark on bank 2 · 2 C: goal card "the layers · the minimums · the buffers · the leverage ruler" · H: 4 s

## Chapter 1 · What counts as capital

N006 · Picture regulatory capital as a three-layer stack of bricks. At the bottom sits the strongest layer: Common Equity Tier One, CET one for short.
> 1 S: the first brick, wide and dark, "C-E-T 1 = Common Equity Tier 1" [F1, F3]

N007 · Inside CET one go two familiar buckets: first, paid-up equity shares and share premium; second, disclosed reserves, including statutory reserves, capital reserves from selling assets, other free reserves, last year's profit and loss balance, and the AFS reserve on available-for-sale bonds, where a negative balance comes off.
> 1 S: the brick fills with labels "equity · share premium · statutory reserve · capital reserve · free reserves · last year's P&L · AFS reserve (minus if negative)" [F3]

N008 · Current-year profit can also count every quarter if the quarterly accounts are audited or under limited review, after setting aside a pro-rata share for expected dividends.
> 1 S: a calendar with four quarter marks, each adding a thin slice to the brick [F5]

N009 · The next layer up is Additional Tier One, AT one, made of perpetual instruments with no maturity date: perpetual non-cumulative preference shares, PNCPS, and perpetual debt instruments, PDI.
> 1 S: the second brick "A-T 1" · 2 C: card "P-N-C-P-S · P-D-I · perpetual" [F7]

N010 · Non-cumulative is the crucial word: if the bank skips a coupon or dividend, it is gone forever and does not pile up. The bank can call these instruments back only after at least five years, and only with RBI's prior approval.
> 1 C: card "non-cumulative: a skipped payment is never owed · call after 5 years, with RBI approval" [F7] · 2 B: circle "non-cumulative"

N010w · AT one bonds carry a tripwire. If common equity falls to six point one two five per cent of risk-weighted assets, these bonds are written down or turned into shares, so their holders take the loss while the bank is still open.
> 1 S: a tripwire at "CET1 6.125 %"; the AT1 brick crumbles or turns into the CET1 colour [CA25: AT1 loss absorption, pre-specified trigger]

N011 · CET one and AT one together form Tier One. On top sits Tier Two, with two main pieces: general provisions kept as an unallocated cushion for standard assets, capped at one point two five per cent of credit risk-weighted assets, and subordinated bonds with at least five years' original maturity.
> 1 S: the third brick "Tier 2" · 2 C: card "general provisions ≤ 1.25 % of credit R-W-A · bonds, min. 5 years" [F8, F9]

N012 · Watch one classic slip: a specific provision against a loan that has already turned bad, a non-performing asset or NPA, is not capital. It is already spoken for; only the general cushion counts.
> 1 C: trap card "specific provision on an N-P-A as Tier 2 ✗ · general provisions ✓" [F8]

N012a · And one more thing eats capital. When RBI inspects the bank and finds that provisions on bad loans were too low, the missing amount must be booked. It eats the profit, and so it eats the capital, and the ratio falls.
> 1 C: card "Provision shortfall found by RBI → less profit → less capital"

N013 · These layers sit in that order for one clear reason: Tier One is going-concern capital that absorbs losses while the bank keeps operating, while Tier Two is gone-concern capital that absorbs losses only in liquidation. Which layer do depositors want more of?
> 1 S: the stack split by a line "Tier 1: going concern · Tier 2: gone concern" [F1, F2] · H: 4 s

N014 · Going-concern capital, of course. A bank that has to be wound up before its cushion works has already failed them.
> 1 B: glow on "going concern" [F2]

N015 · Tier Two subordinated bonds follow a simple five-year countdown: once a bond enters its last five years, it loses twenty per cent of its capital value every year. So four to five years left knocks off twenty per cent, three to four knocks off forty, two to three sixty, one to two eighty, and under one year nothing counts.
> 1 S: a bond on a road with five milestones "4–5: −20 % · 3–4: −40 % · 2–3: −60 % · 1–2: −80 % · <1: −100 %" [F9]

N016 · Try one quickly: a Tier Two bond of five hundred crore rupees has two and a half years left to maturity. How much counts as capital?
> 1 S: try card "₹500 cr bond · 2.5 years left · counts?" · H: 10 s

N017 · Two hundred crore. Two and a half years sits in the two-to-three-year band, so sixty per cent is knocked off and forty per cent of five hundred crore counts.
> 1 S: the calculator "500 × 40 % = 200" · 2 S: answer box "₹200 cr counts" [F9]

N018 · Next come deductions, items that look like capital on paper but cannot absorb real losses: goodwill and other intangibles, current and brought-forward losses, deferred tax assets arising from past losses, and any investments in the bank's own shares. All of these are deducted straight from common equity.
> 1 S: a hand pulling bricks out "goodwill · intangibles · losses · tax assets from losses · own shares" [F10] · 2 B: arrow "out of C-E-T 1"

N018a · Two smaller ones to know. If two banks buy each other's capital, no new money has come in, so that cross holding is deducted. And tax assets that come only from timing differences are allowed, but only up to ten per cent of common equity.
> 1 S: two more bricks "cross holdings: out in full · timing-difference tax assets: only the part above 10 % out (15 % together with significant investments)" [F10]

N019 · Revaluation reserves on bank premises are another favourite question: upward gains on a building can count, but after a fifty-five per cent discount, so forty-five per cent counts, provided two independent valuers assess the property at least once every three years. The bank may place the qualifying portion in common equity or Tier Two.
> 1 S: a branch building with a price tag rising · 2 C: rule card "property revaluation: 55 % discount → 45 % counts · 2 valuers, every 3 years · C-E-T 1 or Tier 2, bank's choice" [F4] · 3 B: circle "discount"

N019a · One small brother of it: a bank with branches abroad keeps a Foreign Currency Translation Reserve, FCTR, for the rate differences in their accounts. It counts as common equity after a twenty-five percent discount, so seventy-five percent counts.
> 1 C: "Revaluation reserve 55 % off · FCTR 25 % off" [CA25: CET1 elements]

N020 · That fifty-five per cent discount came up in December twenty twenty-six. Watch the wording closely: a fifty-five per cent discount means forty-five per cent counts.
> 1 C: past-exam tag "Dec 2026 · revaluation · 55 % discount" · 2 C: trap card "55 % counts ✗ · 45 % counts ✓"

N021 · And one leftover from nineteen ninety-six: Tier Three short-term bonds for market risk no longer exist. Basel Three eliminated Tier Three completely.
> 1 S: a faded brick "Tier 3" crossed out [F12, B04 F18]

N024 · So hold the stack in one line: Tier One is going-concern capital while the bank runs; Tier Two is gone-concern capital in liquidation; goodwill and losses come out of common equity, and property revaluation counts at forty-five per cent.
> 1 S: answer "✓ deducted" · 2 M: lesson-map node 1 "layers: C-E-T 1 · A-T 1 · Tier 2 · deductions" · H: 1 s

N024a · Two old textbook words, so they don't surprise you. Undisclosed reserves were a Tier Two item in the first Basel rules; under today's RBI rules you do not count them. And risk-weighted assets divided by total assets is called risk-weight density: it tells you how risky the average rupee of the bank is.
> 1 C: card "Undisclosed reserves: old Basel Tier 2 only · RWA ÷ total assets = risk-weight density"

## Chapter 2 · The minimums and the conservation buffer

N025 · Now let's put RBI's exact percentages on those three layers, all measured against risk-weighted assets.
> 1 S: the three-brick stack, unlabelled · H: 3 s

N027 · Minimum CET one is five point five per cent. Minimum Tier One is seven per cent. Minimum total capital, CRAR, is nine per cent.
> 1 C: rule card "C-E-T 1 ≥ 5.5 · Tier 1 ≥ 7 · C-R-A-R ≥ 9" [F13] · 2 S: marks on the ruler at 5.5, 7, 9

N028 · Subtract those minimums and the caps fall right out: seven minus five point five means AT one can fill at most one point five per cent of the minimum, and nine minus seven means Tier Two can fill at most two per cent.
> 1 S: the gaps on the ruler "7 − 5.5 = 1.5 (A-T 1 max) · 9 − 7 = 2 (Tier 2 max)" [F13, F14]

N028a · Put rupees on it. Say risk-weighted assets are forty thousand crore. One and a half per cent of that is six hundred crore, the most AT one can fill. Two per cent is eight hundred crore, the most Tier Two can fill.
> 1 C: keys "40000 × 1.5 ÷ 100 = 600 (AT 1 room)" · "40000 × 2 ÷ 100 = 800 (Tier 2 room)" [F13, F14]

N028b · Papers also ask it backwards. Tier One is three thousand six hundred crore and the Tier One ratio is nine per cent. So what were the risk-weighted assets? Three thousand six hundred, divided by nine, times one hundred: forty thousand crore.
> 1 C: keys "3600 ÷ 9 × 100 = 40,000" · 2 B: arrow "ratio → RWA" [F15]

N029 · Extra common equity can always step up to fill Tier One or total capital gaps, and extra AT one can fill a Tier Two gap, but nothing lower can ever stand in for common equity.
> 1 B: an arrow from the bottom brick up into the gaps [F14]

N030 · Two older Basel One and Two limits still appear in some textbooks: Tier Two up to one hundred per cent of Tier One, and perpetual debt up to fifteen per cent of Tier One. Neither exists in today's RBI rules, where the caps are one point five and two per cent of risk-weighted assets; pick a hundred or fifteen only if an exam question names the old rule and offers only the old figure.
> 1 C: trap card "Tier 2 ≤ 100 % of Tier 1 · perpetual debt ≤ 15 % of Tier 1 = old rules (asked Dec 2024, Jun 2026) · today: A-T 1 ≤ 1.5 · Tier 2 ≤ 2 ✓" [F11] · 2 N: "only the old figure in the options → pick it"

N031 · Now add the first buffer: the capital conservation buffer, CCB, equal to two point five per cent of risk-weighted assets, held entirely in common equity. Does it sit inside the nine per cent minimum, or on top of it?
> 1 S: a new brick sliding onto the common-equity side "C-C-B 2.5 %" · H: 4 s

N032 · On top. The nine per cent is the floor and the buffer sits above it. Add two point five to each step: CET one plus buffer is eight per cent, Tier One plus buffer is nine point five per cent, and total capital plus buffer is eleven point five per cent.
> 1 C: rule card "C-C-B 2.5 % in C-E-T 1, above the 9 % · C-E-T 1 + C-C-B = 8 · Tier 1 + C-C-B = 9.5 · C-R-A-R + C-C-B = 11.5" [F13, F17] · 2 C: trap card "C-C-B inside the 9 % ✗"

N032a · So when the paper shows a table of banks, test each line by itself. A bank can clear nine per cent in total and still fail Tier One at seven, or miss the eleven point five with the buffer.
> 1 S: a three-row table, ticks and crosses per column "CET 1 · Tier 1 · total · total + CCB" [F13, F17]

N033 · Basel's global minimums are one percentage point lower at every step: four point five, six, and eight, plus the same two point five buffer, giving ten point five per cent in all. India keeps its bar one full point higher.
> 1 S: two rulers side by side "Basel: 4.5 · 6 · 8 · +2.5 = 10.5 | India: 5.5 · 7 · 9 · +2.5 = 11.5" [F40]

N034 · That eight per cent figure for common equity plus buffer came up in July twenty twenty-four and again in June twenty twenty-six.
> 1 C: past-exam tag "Jul 2024 · Jun 2026 · C-E-T 1 + C-C-B = 8"

N035 · It is called a buffer rather than a minimum because a bank is allowed to dip into it during genuine stress. What it cannot do while the buffer is thin is keep distributing profits freely.
> 1 S: a storm cloud; the C-C-B brick wears down; the bank still open [F16, F18]

N036 · So RBI puts a conservation tap on all distributions: dividends, share buybacks, discretionary staff bonuses, and AT one coupons. The deeper common equity falls inside the buffer, the larger the share of earnings the bank must retain.
> 1 S: the pipe "dividends · buybacks · staff bonuses · A-T 1 payments" with a tap [F18]

N037 · Here is the easy way to remember the five bands: start at five point five and step up by zero point six two five each time, to six point one two five, six point seven five, seven point three seven five, and eight. Retention starts at one hundred per cent and drops twenty points a band down to forty, then falls to zero above eight. So from five point five to six point one two five, retain one hundred per cent; up to six point seven five, eighty; up to seven point three seven five, sixty; up to eight, forty; and above eight, no restriction.
> 1 S: the payout table on a card "5.5–6.125: keep 100 % · –6.75: 80 % · –7.375: 60 % · –8.0: 40 % · above 8: 0 %" [F19] · 2 S: the tap closes a notch at each band

N039 · Now solve our opening puzzle. Bank Two has common equity of seven and a half per cent. Which band is it in, and what share of earnings must it keep back?
> 1 S: bank 2's short brick "7.5" beside the table · H: 6 s

N040 · Seven point five sits between seven point three seven five and eight, so it must retain forty per cent, capping all payouts together at sixty per cent of earnings. Bank One, at ten per cent common equity, has no buffer cap. Same twelve per cent total ratio, very different freedom, and dividends themselves face an even tighter rule that we'll see shortly.
> 1 S: answer box "7.5 → keep 40 % → all payouts ≤ 60 %" [F19] · 2 S: bank 1's tap wide open, bank 2's tap partly closed · 3 N: "dividend rule: chapter 4"

N041 · Watch one subtle RBI example: a bank holds nine per cent common equity, with zero AT one and zero Tier Two. Is its conservation buffer full?
> 1 S: a stack of one tall dark brick "C-E-T 1 9 % · A-T 1 0 · Tier 2 0" · H: 5 s

N042 · Empty. Common equity must first fill the one point five per cent AT one slot and the two per cent Tier Two slot inside the nine per cent floor, leaving zero for the buffer and forcing one hundred per cent retention.
> 1 S: the brick split "5.5 + 1.5 + 2 = 9 · buffer 0" [F20] · 2 C: card "buffer counts only after the 7 % and 9 % are met"

N043 · Three quick rules on using the buffer: draw it down only under genuine stress rather than to chase market share; put a plan to rebuild it into the bank's ICAAP, its own capital assessment from our Pillar Two class; and when the standalone bank ratio and the consolidated group ratio differ, follow the lower one for payout limits.
> 1 C: card "draw only under stress · plan to rebuild · solo vs group: the lower decides" [F21, F22]

N044a · Past papers take this one step further and let two or three years pass. The bank's loans grow, a little profit is added every year, and you must say if common equity still reaches eight per cent. It is only slow work, so let's do one together.
> 1 S: a small case box "RWA grows · profit added · is CET1 + CCB still met?"

N044b · Risk-weighted assets are eighty thousand crore, and they grow by twenty-five per cent every year. Common equity is seven thousand crore. Each year the bank keeps profits equal to one per cent of that year's closing risk-weighted assets. We want the position after two years.
> 1 S: Given box "RWA 80,000 · +25 % a year · CET1 7,000 · retained 1 % of closing RWA · 2 years" (stays until N044f)

N044c · Year one. Eighty thousand times one point two five is one lakh. One per cent of that is one thousand, so common equity becomes eight thousand.
> 1 S: row "Year 1 · RWA 1,00,000 · + 1,000 · CET1 8,000"

N044d · Your turn for year two. Grow the assets first, then add the profit. What is common equity now, and is it eight per cent?
> 1 S: row "Year 2 · RWA ? · + ? · CET1 ?" · H: 12 s

N044e · One lakh times one point two five is one lakh twenty-five thousand. One per cent is one thousand two hundred and fifty, so common equity is nine thousand two hundred and fifty. Eight per cent of one lakh twenty-five thousand is ten thousand.
> 1 S: row "Year 2 · RWA 1,25,000 · + 1,250 · CET1 9,250" · 2 S: "needed 8 % = 10,000"

N044f · So the bank is short by seven hundred and fifty crore. It earned a profit in both years, and still it fell behind, because its loans grew faster than its capital.
> 1 S: answer box "short by 750 crore" · 2 S: a tall loan tower running away from a short capital brick

N044g · Two slips to avoid. Do not add twenty-five and twenty-five and call it fifty per cent; growth sits on growth. And read the profit rate slowly: a recalled question had zero point zero one per cent, and that is one rupee in every ten thousand, not one in a hundred.
> 1 C: trap card "+25 % twice = +56.25 %, not +50 % · 0.01 % = 1 in 10,000"

N045 · Hold those minimums together: India's floor is five point five, seven, and nine, plus two point five of conservation buffer in common equity on top, taking the totals to eight, nine and a half, and eleven point five.
> 1 S: answer "✓ 80 %" · 2 M: lesson-map node 2 "5.5 · 7 · 9 · C-C-B 2.5 → 8 · 11.5 · payout tap" · H: 1 s

## Chapter 3 · Buffers that switch on, and the biggest banks

N046 · Now meet the conservation buffer's cousin: the countercyclical capital buffer, which moves against the credit cycle, building up during a lending boom and releasing during a downturn.
> 1 S: the C-C-B brick, label hidden · H: 3 s

N048 · Regulators use it for two jobs: slowing down excessive credit growth during a boom, and releasing capital in a slump so banks keep lending to the real economy.
> 1 C: card "boom: restrain excess credit · slump: keep credit flowing" [F23]

N049 · It ranges from zero to two point five per cent of risk-weighted assets, held entirely in common equity.
> 1 C: rule card "countercyclical buffer: 0–2.5 % of R-W-A · C-E-T 1 only" [F24] · 2 B: circle "C-E-T 1 only"

N050 · RBI's main trigger is the credit-to-GDP gap, meaning how far total bank credit as a share of gross domestic product has climbed above its long-term trend, read alongside gross NPA growth.
> 1 S: a line chart "credit ÷ G-D-P" with a trend line; the gap shaded [F26] · 2 C: card "main signal: credit to G-D-P gap · read with gross N-P-A growth"

N051 · The buffer activates once that gap crosses three percentage points and reaches the full two point five per cent at fifteen percentage points. Banks normally receive four quarters' advance notice, often in the year's first bi-monthly monetary policy statement.
> 1 C: card "starts at a gap of 3 points · full at 15 · notice: 4 quarters · with the first policy statement" [F25, F27]

N052 · Today India's countercyclical buffer stands at zero: the framework is in place, and in its May twenty twenty-six review RBI confirmed there is no need to activate it.
> 1 S: the dotted brick stays dotted, a label "not activated · RBI, 18 May 2026" [F29] · 2 C: trap card "India's countercyclical buffer is active ✗"

N053 · Now the biggest banks. Some banks are so large and so tied to everyone else that their fall would shake the whole system. Too big to fail, people say. Basel's answer: make them hold more common equity.
> 1 S: one large bank with threads running to many small banks, firms and people [F30]

N054 · There are two labels to separate: a G-SIB is a global systemically important bank named globally, while a D-SIB is a domestic systemically important bank named by the home regulator, RBI in India.
> 1 C: card "G-S-I-B: global, named worldwide · D-S-I-B: domestic, named by RBI" [F30, F35]

N055 · RBI scores banks each year on four factors: size, interconnectedness, substitutability, meaning how hard it is to replace their services, and complexity. The framework began in twenty fourteen.
> 1 C: card "4 indicators: size · interconnectedness · substitutability · complexity · framework 2014 · list every year" [F30]

N056 · The extra common equity surcharge runs in five buckets of zero point two zero per cent each, from bucket one at zero point two zero up to bucket five at one per cent, with bucket five kept empty as a deterrent against growing even more systemic.
> 1 S: five steps "1: 0.20 · 2: 0.40 · 3: 0.60 · 4: 0.80 · 5: 1.00 (empty)" [F31]

N057 · Can you name India's three D-SIBs and their current buckets?
> 1 S: three blank name cards on the steps · H: 5 s

N058 · State Bank of India in bucket four at zero point eight zero per cent, HDFC Bank in bucket two at zero point four zero per cent, and ICICI Bank in bucket one at zero point two zero per cent, confirmed in RBI's November twenty twenty-six list.
> 1 S: the cards fill "S-B-I · bucket 4 · 0.80 % | H-D-F-C Bank · bucket 2 · 0.40 % | I-C-I-C-I Bank · bucket 1 · 0.20 %" [F32]

N059 · Watch older study notes that list SBI at zero point six zero and HDFC Bank at zero point two zero: those applied only until March twenty twenty-five, before the move to buckets four and two took effect on the first of April, twenty twenty-five.
> 1 C: trap card "S-B-I 0.60 %, H-D-F-C 0.20 % = up to 31 Mar 2025 · from 1 Apr 2025: 0.80 %, 0.40 %" [F33]

N060 · Because the D-SIB surcharge sits on top of the conservation buffer in common equity, just add it to eight per cent: State Bank of India needs eight point eight per cent common equity to clear all buffer limits, HDFC Bank needs eight point four, and ICICI Bank needs eight point two.
> 1 S: the stack: C-E-T 1 5.5 + C-C-B 2.5 + D-S-I-B brick · try card "S-B-I: C-E-T 1 needed?" · H: 12 s

N062 · Now for a foreign global bank working in India: if it runs as branches here, it carries its home global surcharge in proportion to its Indian risk-weighted assets, or the higher figure if RBI also names it a D-SIB. If it incorporates here as a wholly owned subsidiary, RBI treats it like a domestic Indian bank with no global surcharge.
> 1 C: card "G-S-I-B branch: home surcharge × India's share of R-W-A · also a D-S-I-B → the higher · wholly owned subsidiary → no G-S-I-B surcharge" [F35]

N064 · Both D-SIB names and buckets came up in December twenty twenty-three and December twenty twenty-six. So remember: countercyclical buffer runs from zero to two point five in common equity and sits at zero today; D-SIBs hold extra common equity, State Bank zero point eight, HDFC Bank zero point four, ICICI Bank zero point two.
> 1 S: answer "✓ C-E-T 1 · 0–2.5 %" · 2 C: past-exam tag "Dec 2023 · Dec 2026 · D-S-I-B list" · 3 M: lesson-map node 3 "countercyclical 0–2.5, not active · D-S-I-B buckets · S-B-I 4 · H-D-F-C 2 · I-C-I-C-I 1" · H: 1 s

## Chapter 4 · The leverage ruler, and what changed in twenty twenty-six

N065 · Now step back from risk weights altogether. Every ratio so far divides by risk-weighted assets, which leaves one big danger if those weights underestimate risk.
> 1 S: the S-B-I card, figure hidden · H: 3 s

N067 · Before the crisis of two thousand eight, some banks looked well capitalised on risk weights, yet had piled up huge assets on little capital. So Basel Three added a second ruler, with no weights at all. The leverage ratio.
> 1 S: a second, plain ruler beside the first "no risk weights" [F36]

N068 · Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commitments.
> 1 C: formula card "Leverage ratio = Tier 1 ÷ exposure measure" [F36] · 2 S: the exposure as one long bar "on-balance sheet + derivatives + repo-type deals + off-balance sheet"

N069 · No risk weights, no netting a loan against a deposit, no collateral taken off. That's the point. It's a simple backstop behind the risk-based ratios.
> 1 C: card "no risk weights · no netting · no collateral relief · a backstop" [F36] · 2 C: trap card "leverage ratio uses risk-weighted assets ✗"

N070 · India's minimums are four per cent for D-SIBs and three and a half per cent for all other banks. Banks disclose it at each quarter end, yet must comply every single day.
> 1 C: rule card "leverage ratio: D-S-I-B ≥ 4 % · others ≥ 3.5 % · disclosed quarterly · met at all times" [F37] · 2 B: circle "4 · 3.5"

N071 · Try it forward first: a bank has Tier One of six thousand three hundred crore and an exposure measure of one lakh fifty thousand crore. What is its leverage ratio? Your calculator, your pace; pause whenever you need to.
> 1 S: try card "Tier 1 ₹6,300 cr · exposure ₹1,50,000 cr · leverage ratio?" · H: 10 s

N072 · Six thousand three hundred divided by one lakh fifty thousand is zero point zero four two, or four point two per cent, comfortably above both minimums.
> 1 S: the calculator "6300 ÷ 150000 = 0.042" · 2 S: answer box "4.2 % · above 4 and 3.5"

N073 · Now work it backward, the shape exams favour: a non-D-SIB bank has Tier One of four thousand two hundred crore. What is the maximum exposure it can carry at three and a half per cent? Pause or follow along.
> 1 S: try card "not a D-S-I-B · Tier 1 ₹4,200 cr · max exposure?" · H: 8 s

N074 · Divide Tier One by zero point zero three five: four thousand two hundred divided by three point five gives one thousand two hundred, times one hundred gives one lakh twenty thousand crore.
> 1 S: the calculator "4200 ÷ 3.5 = 1200" · 2 S: "1200 × 100 = 120000" · 3 S: answer box "max exposure ₹1,20,000 cr"

N075 · If that same bank were a D-SIB at four per cent, its cap would be tighter: four thousand two hundred divided by four, times one hundred, gives one lakh five thousand crore.
> 1 S: the calculator "4200 ÷ 4 = 1050 · × 100 = 105000" · 2 S: answer box "D-S-I-B: ₹1,05,000 cr"

N076 · The leverage ratio minimums are the most frequently asked item in this lesson, appearing in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-six, often working backward from Tier One to maximum exposure.
> 1 C: past-exam tag "Jun 2023 · Dec 2023 · Dec 2024 · Jun 2026 · leverage 4 / 3.5 · exposure from Tier 1"

N077 · From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
> 1 C: card "issued 23 Oct 2026, from 1 Apr 2027: Basel 2017 exposure measure, gross values · minimums unchanged · G-S-I-B branch + leverage buffer" [F38]

N078 · Before our case study, note four twenty twenty-six RBI changes that can show up on the paper. First, quarterly profits: the old rule checking whether quarterly bad-loan provisions deviated more than twenty-five per cent from their four-quarter average was removed on the eighth of May, twenty twenty-six.
> 1 C: card "1 · quarterly profits in C-E-T 1: the 25 % provision test removed, 8 May 2026" [F5]

N079 · Second, the investment fluctuation reserve, IFR, a reserve banks once built from bond profits against falling bond prices, was discontinued from the eighteenth of May, twenty twenty-six, with its balance shifted into ordinary reserves. Any option claiming IFR still counts in Tier Two is outdated.
> 1 C: card "2 · I-F-R discontinued 18 May 2026 → balance to statutory / general reserve or P&L" [F39] · 2 C: trap card "I-F-R in Tier 2 ✗"

N080 · Third, from the first of April, twenty twenty-seven, general provisions in Tier Two become provisions for expected future losses on loans that are still performing, called Stage One and Stage Two expected credit loss provisions, keeping the same one point two five per cent cap on credit risk-weighted assets.
> 1 C: card "3 · from 1 Apr 2027: Tier 2 provisions = stage 1 and 2 expected-loss provisions · cap 1.25 % stays" [F41]

N081 · Fourth, new dividend rules apply from financial year twenty twenty-six to twenty-seven: dividend eligibility depends on common equity in bands from eight per cent up to twenty, plus zed for the bank's D-SIB surcharge, zero for non-D-SIBs. At eight per cent plus zed or below, no dividend is allowed at all.
> 1 C: card "4 · Dividend Directions 2026 (from FY 2026-27): bands by C-E-T 1 · up to (8 + z) %: no dividend · up to (20 + z) % and above: rising share · z = D-S-I-B charge · % of adjusted profit · cap 75 % of profit" [F42]

N081a · Above eight per cent plus zed, banks may pay a rising share of adjusted profit after deducting half of net NPAs, capped at seventy-five per cent of profit.
> 1 N: "Above eight per cent plus"

N082 · Keep the two payout tables separate: the conservation buffer table runs from five point five to eight per cent and caps all distributions together; the dividend table starts right where it ends, allowing zero dividend at eight per cent plus zed or below.
> 1 S: two tables side by side "C-C-B table: 5.5 → 8, keep back (all payouts)" and "dividend bands: ≤ 8 + z → nil · above → pay a share" [F19, F42] · 2 C: trap card "the two tables are the same ✗"

N085 · With those four updates clear, let's put the entire capital stack and leverage ratio to work in one realistic case.
> 1 S: answer "✓ discontinued" · 2 M: lesson-map node 4 "leverage = Tier 1 ÷ exposure · 4 / 3.5 · 2026: quarterly profits, I-F-R gone, ECL provisions 2027, dividend bands" · H: 1 s

## A branch case

N086 · Meet Harbour Bank, not a D-SIB, with risk-weighted assets of fifty thousand crore. Its capital layers are easy to hold: common equity three thousand five hundred crore, AT one seven hundred and fifty crore, and Tier Two one thousand crore.
> 1 C: case card "Harbour Bank (illustrative, not a D-S-I-B) · R-W-A ₹50,000 cr · C-E-T 1 ₹3,500 · A-T 1 ₹750 · Tier 2 ₹1,000 · exposure ₹1,15,000 cr" · H: 1 s

N087 · Step one: calculate Harbour Bank's CET one, Tier One, and total capital ratios. Pause if you have a calculator, or follow along.
> 1 S: step card "1 · C-E-T 1 % · Tier 1 % · C-R-A-R %" · H: 15 s

N088 · Three thousand five hundred divided by fifty thousand is seven per cent for CET one. Add seven hundred and fifty of AT one to get four thousand two hundred and fifty, giving eight point five per cent for Tier One. Add one thousand of Tier Two to get five thousand two hundred and fifty, giving ten point five per cent for total capital.
> 1 S: the calculator "3500 ÷ 50000 = 0.07 · 4250 ÷ 50000 = 0.085 · 5250 ÷ 50000 = 0.105" · 2 S: answer box "C-E-T 1 7 % · Tier 1 8.5 % · C-R-A-R 10.5 %"

N089 · Step two: Harbour Bank wants to pay a dividend and staff bonuses. At seven per cent common equity, what share of earnings must it conserve under the buffer, can it pay any dividend under the twenty twenty-six rules, and how much more common equity would fill the buffer?
> 1 S: step card "2 · keep back? · dividend allowed? · extra C-E-T 1 to reach 8 %?" · H: 8 s

N090 · AT one is one point five per cent and Tier Two is two per cent, so common equity fills no gaps. At seven per cent CET one, between six point seven five and seven point three seven five, it must retain sixty per cent, capping all distributions at forty per cent. For the dividend itself, since seven is at or below eight per cent, the twenty twenty-six rules allow zero dividend. To reach eight per cent and clear the buffer, it needs one per cent more of fifty thousand crore, which is five hundred crore.
> 1 S: the bank's stack against the payout table, the tap at "keep 60 %" [F19, F20, F42] · 2 S: the calculator "50000 × 1 % = 500" · 3 S: answer box "keep 60 % · payouts ≤ 40 % · dividend: nil (C-E-T 1 ≤ 8 %) · ₹500 cr more C-E-T 1 fills the buffer"

N091 · Step three: now bring in its unweighted exposure measure of one lakh fifteen thousand crore. With Tier One of four thousand two hundred and fifty crore, does Harbour Bank pass the leverage ratio today, and would it pass as a D-SIB? Press it through yourself first, and pause me if you're mid-way.
> 1 S: step card "3 · leverage ratio? · as a D-S-I-B?" · H: 10 s

N092 · Four thousand two hundred and fifty divided by one lakh fifteen thousand is about three point seven zero per cent. That passes the three and a half per cent non-D-SIB minimum, though it would fail the four per cent D-SIB bar.
> 1 S: the calculator "4250 ÷ 115000 = 0.03695…" · 2 S: answer box "≈ 3.7 % · passes 3.5 · fails 4"

N093 · Watch the two slips in that case: using total capital instead of Tier One for the leverage ratio, and assuming a ten point five per cent total ratio permits a dividend when common equity still sits inside the buffer.
> 1 C: trap card "leverage with total capital ✗ · C-R-A-R above 9 % = no payout limit ✗"

## Past-exam round

N094 · Now ten short exam-style questions on the capital stack. Tally your score as you go. Question one: a bank revalues its premises and creates a reserve of six hundred crore. How much counts as capital?
> 1 C: practice card "Past-exam round · 10" · 2 S: Q1 · H: 5 s

N095 · Two hundred and seventy crore, because forty-five per cent of six hundred counts after the fifty-five per cent discount. Next, question two, spot the one false statement. First: minimum CET one is five point five per cent. Second: the conservation buffer is two point five per cent. Third: minimum Tier One is nine per cent. Which statement is false?
> 1 S: ✓ Q1 "600 × 45 % = 270" · 2 S: Q2, four statements · H: 6 s

N096 · The third statement, because minimum Tier One is seven per cent. Next, question three: what is India's minimum total capital including the conservation buffer, and what is Basel's global figure?
> 1 S: ✓ Q2 "Tier 1 = 7" · 2 S: Q3 · H: 5 s

N097 · Eleven point five per cent in India, and ten point five per cent under Basel. Next, question four: which of these is not a D-SIB: State Bank of India, Axis Bank, HDFC Bank, or ICICI Bank?
> 1 S: ✓ Q3 "11.5 · 10.5" · 2 S: Q4, four names · H: 4 s

N098 · Axis Bank. Next, question five: a bank's leverage ratio is five per cent and its Tier One is nine thousand crore. What is its exposure measure? Pause or follow along.
> 1 S: ✓ Q4 "Axis Bank" · 2 S: Q5 · H: 8 s

N099 · One lakh eighty thousand crore: nine thousand divided by five is one thousand eight hundred, times one hundred. Next, question six: what is the primary indicator RBI uses for the countercyclical capital buffer?
> 1 S: ✓ Q5, the calculator "9000 ÷ 5 = 1800 · × 100 = 180000" · 2 S: Q6 · H: 4 s

N100 · The credit-to-GDP gap, read alongside gross NPA growth. Next, question seven: a Tier Two bond of two hundred crore has one and a half years remaining. How much counts as capital?
> 1 S: ✓ Q6 "credit to G-D-P gap" · 2 S: Q7 · H: 10 s

N101 · Forty crore, because the one-to-two-year band knocks off eighty per cent, leaving twenty per cent of two hundred. Question eight: in the twenty twenty-six dividend rules, what does the letter zed stand for?
> 1 S: ✓ Q7 "200 × 20 % = 40" · 2 S: Q8 · H: 4 s

N102 · The bank's D-SIB surcharge, zero if it is not a D-SIB. Question nine, to type without options. Corporate loans of six hundred crore at one hundred per cent, housing loans of six hundred crore at fifty per cent, and common equity of forty-two crore. How much is missing against the five point five per cent minimum?
> 1 S: ✓ Q8 "z = D-S-I-B charge" · 2 C: Q9 "600 @ 100 % · 600 @ 50 % · CET 1 42" · H: 20 s [F13]

N102a · Seven and a half crore. The risk-weighted assets are six hundred plus three hundred, nine hundred. Five point five per cent of nine hundred is forty-nine and a half, and the bank has forty-two. Last, question ten: Tier One is two thousand eight hundred crore and the Tier One ratio is eight per cent. Find the risk-weighted assets, and the most AT one can fill inside the minimum.
> 1 C: keys "600 + 300 = 900 · 900 × 5.5 ÷ 100 = 49.5 · − 42 = 7.5" · 2 C: Q10 "Tier 1 2,800 · ratio 8 %" · H: 20 s [F13, F15]

N102b · Two thousand eight hundred, divided by eight, times one hundred: thirty-five thousand crore. One and a half per cent of that is five hundred and twenty-five crore. If most of these came easily, the capital stack is solid; if leverage or payout bands slowed you down, replay those two sections.
> 1 C: keys "2800 ÷ 8 × 100 = 35,000 · 35000 × 1.5 ÷ 100 = 525" · 2 N: "most right: built · sums tripped you: chapters 2 and 4 again" [F13, F14]

## Building it back

N103 · Now put the whole stack back up from memory. Say each part before I say it. The layers, bottom to top, and what comes out?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N104 · At the base sits going-concern Tier One, led by common equity and backed by AT one, with gone-concern Tier Two on top; goodwill and losses come straight out of common equity, while qualifying property revaluation counts at forty-five per cent. The minimums and the buffer?
> 1 M: node 1 fills · H: 4 s

N105 · India sets its floor at five point five, seven, and nine, with two point five per cent of conservation buffer in common equity on top, taking the bars to eight, nine and a half, and eleven point five, and payouts tighten whenever common equity is at or below eight. The switch-on buffer and the big banks?
> 1 M: node 2 fills · H: 4 s

N106 · The countercyclical buffer, zero to two point five per cent in common equity and zero today, plus the D-SIB surcharges of zero point eight for State Bank, zero point four for HDFC Bank, and zero point two for ICICI Bank. And the second ruler?
> 1 M: node 3 fills · H: 4 s

N107 · Beside the whole stack stands the unweighted leverage ratio, Tier One over total exposure: four per cent for D-SIBs and three and a half for every other bank.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 3 adds "capital stack · buffers · leverage · D-SIBs"

## Close

N108 · You can now name every layer of capital and what is deducted from it, state India's minimums and buffers, work out a payout limit, name the D-SIBs with their charges, and calculate the leverage ratio both ways.
> 1 C: "you can now" list "layers + deductions · 5.5 / 7 / 9 / 8 / 11.5 · payout band · D-S-I-Bs · leverage both ways" (B3.13–B3.16, D2.1–D2.2)

N109 · One quick calculation to carry into next class: a loan of one hundred crore requires eleven and a half per cent capital on its risk-weighted amount. Work out how much capital it needs at a one hundred per cent risk weight, and how much at a fifty per cent risk weight.
> 1 S: homework card "₹100 cr loan · 11.5 % · risk weight 100 % → capital? · 50 % → capital?" · 2 N: "answers next class"

N110 · Coming up: where those risk weights come from, loan by loan, and the items that never sit on the balance sheet at all.
> 1 S: a scale with loans on one pan and weights on the other

N111 · That's the whole stack, brick by brick, with the ruler beside it. Give your mind a rest; the next OfficerOS class weighs the loans themselves.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3 and 5 lit
