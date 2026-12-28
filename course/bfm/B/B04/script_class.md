# B04 · "Why banks are regulated: Basel One to Basel Three" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**
* Past-question lines: 2026-12-23, Gemini pqB8 (PR #222) rewritten into the class voice and checked by Claude (facts in RBI text or the fact sheet, sums worked twice). **LOCKED.**

- **c1 (2026-12-14)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a case just before the round, a past-exam round of eight). Module B batch 2.
- **LOCKED c1.1 (2026-12-14)**: `_batches/review_B2.md` (0 H / 6 M / 8 L) fixed: Core Principles 29 since 2012 (N027, F8); Basel III scope as 2013 history + today SFBs / payments banks on their own rules (N090, F29); Q5 no longer gives away Q8; latent revaluation reserves 55 % (N042) and round Q1 asks it; N023 exam framing dropped (four mentions); round wording made the lesson's own (N105, N113); L1–L8 done (factor never below three; RBI kept 9 %; "rules of the day"; op-risk callback N073).

- **Syllabus**: B3.1, B3.2, B3.3, B3.4, B3.5, B3.6 (with B05), D2.1 (with B05). Pillars 2 and 3 in depth: B04b.
  Today's Indian capital stack and buffers: B05. **Facts**: `research/bfm/facts/B3.1-B3.6-D2.1_B04.md`; rows cited
  as [F12]. B01 facts cited as [B01 F#], B03 as [B03 F#].
- **Rule version (opening card)**: "BCBS: Basel I (1988), market-risk amendment (1996), Basel II (2004/2006), Basel III
  (2010, finalised 2017) · RBI Basel III Master Circular (2015) and Capital Adequacy Directions (2025) · as at 31 December
  2026".
- **Method**: `research/pedagogy/teaching_method.md`: each accord told as the answer to a failure; answer before and
  after every idea; five chapters with a recall opener and a check; one worked sum and one learner try in chapters 2
  and 3; a branch case just before the round; past-exam round; map from memory; "you can now".
- **Money**: rupees in crore, all figures illustrative and labelled so.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √). Key presses spoken and shown.
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–25 s; chapter ends 1 s.
- **Say it right**: "Basel One / Two / Three"; numbers in words; acronyms hyphenated in this file (say_it_right writes
  them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Hello again, everyone. Today we travel fifty
  years, from one small bank in Germany to the capital your own bank holds today." / "That's fifty years of Basel on one
  road. Let the timeline settle, and next class we open Pillars Two and Three."
- **Picture**: the Basel road, a timeline with milestones 1974 · 1975 · 1988 · 1996 · 2004 · 2008 · 2010 · 2013 · 2017 ·
  2027; a weights shelf (0 · 20 · 50 · 100 %); three pillars holding a roof "safe bank"; the Module B map grows branch 3
  "The rulebook: Basel".
- **Music bed**: low under the opening story; out for chapters 2 and 3 sums and the case.

---

## Warm-up

N001 · Picture Cologne, Germany, on June twenty-sixth, nineteen seventy-four. A small bank called Bankhaus Herstatt traded heavily in foreign exchange. That morning, other banks paid it Deutsche marks in Germany, expecting Herstatt to pay them US dollars later the same day in New York.
> 1 S: notebook page opens; the rule-version card · 2 N: "Module B · class 4"

N002 · At half past three in Frankfurt, half past ten in the morning in New York, the German supervisor shut Herstatt down. What happened to those dollars?
> 1 S: homework card "1) σ of 8, 10, 12" · H: 4 s

N003 · They never came. Herstatt's New York bank froze its dollar payments, so counterparties who had paid in full got nothing back in the other time zone. That foreign exchange settlement failure still carries the bank's name, Herstatt risk, and by the end of nineteen seventy-four it pushed the Group of Ten central bank governors to set up the Basel Committee on Banking Supervision, BCBS.
> 1 S: the calculator "8 ÷ 3 = 2.6667 √ = 1.633" · 2 S: answer box "σ ≈ 1.63" [B03 F]

N004 · That also answers last class's closing question about why bank regulators from many countries meet in a small Swiss town: the Bank for International Settlements, BIS, the central banks' own bank, has its head office in Basel, Switzerland, and the committee meets there, so its rules carry the town's name.
> 1 S: homework card "2) 0.5% a day · 250 days" · H: 4 s

N005 · First, your two quick sums from last class. The standard deviation of eight, ten and twelve: what did you get?
> 1 S: the calculator "250 √ = 15.8114 × 0.5 = 7.9057" · 2 S: answer box "≈ 7.91% a year" · H: 5 s

N005a · One point six three. The mean is ten, the squared deviations four, zero and four add to eight, divide by three for two point six six six seven, and the square root is one point six three.
> 1 B: underline "root of time"  (moved from the question line: check)

N006 · And half a per cent a day, over two hundred and fifty trading days?
> 1 S: the question written large; a small map of Switzerland · H: 5 s

N006a · About seven point nine one per cent a year: the square root of two hundred and fifty is fifteen point eight one, times zero point five.
> 1 N: "About seven point nine one"

N007 · Keep that root-of-time step handy, because you'll see it again when we reach market risk.
> 1 S: map pin "Basel, Switzerland" · 2 S: building "B-I-S · Bank for International Settlements" · 3 N: "the committee meets here" [F5]

N008 · By the end of this class you'll know why banks are regulated at all, what each Basel accord added, when each reached India, and how to work two capital sums on your basic calculator.
> 1 C: goal card "why regulate · what each accord added · when India adopted · two capital sums" · 2 B: underline "what each accord added"

## The bank that closed at half past three

N015 · Hold one pattern as we walk those fifty years: a failure, then a rule. Every Basel accord is the answer to a failure, so watch for the failure each time.
> 1 B: the road's milestones each get a small "failure → rule" tag · H: 1 s

## Chapter 1 · Why banks are regulated, and who writes the rules

N016 · First, why regulate banks at all? A shop that fails hurts its owner. Why is a bank different?
> 1 S: a shop and a bank side by side · H: 4 s

N017 · Three reasons. One, a bank runs mostly on other people's money: deposits. Its own capital is a thin slice. So the first aim of supervision is to protect depositors.
> 1 S: a bank's balance sheet bar, a thin "capital" slice on top of a tall "deposits" block · 2 C: rule card "aim 1: protect depositors" [F1, F2]

N018 · Two, contagion. One bank's failure makes people doubt the next one, and a run can spread. Herstatt showed it can cross borders in hours.
> 1 S: dominoes of bank buildings · 2 B: circle the first domino "Herstatt" [F2]

N019 · Three, the payment system runs through banks. If the pipes stop, salaries, trade and markets stop. That's systemic risk, from our first class.
> 1 S: pipes from B01's house · 2 C: term card "systemic risk = the whole system" [F2]

N020 · Now, the old way of regulating was fixed rules. Fixed ratios, directed lending, controlled rates. As markets were freed, that stopped working. A fixed rule can't tell a safe loan from a risky one.
> 1 S: a rigid ruler "fixed ratios" · 2 S: a free market arrow "deregulation" · 3 B: question mark between "safe loan" and "risky loan" [F3]

N021 · So regulators moved to risk-based rules: the more risk a bank takes, the more capital it must hold. That single idea sits beneath all of Basel.
> 1 C: rule card "more risk → more capital = risk-based regulation" · 2 B: box the card · H: 3 s

N022 · Now the rule-writers. The committee sits at the BIS in Basel, Switzerland. Its aim is to strengthen banking supervision worldwide so the financial system stays stable. It began with ten countries and today has forty-five member institutions from twenty-eight jurisdictions.
> 1 S: building "B-I-S · Basel" · 2 S: membership count "G10 → 45 institutions · 28 jurisdictions" [F5]

N022a · The BIS itself is much older, from nineteen thirty. And India sits at the committee's table too. Our member is the Reserve Bank of India.
> 1 N: "BIS: 1930 · India's member in the Basel Committee: RBI (since 2009)"

N023 · Basel, Switzerland. Link the committee's name to the Swiss town once, and that mark is yours.
> 1 S: map pin "Basel" pulses · 2 N: "B-I-S → Basel"

N024 · Now a common misconception among officers. When the Basel Committee announces a rule, does it become law in India from that day?
> 1 S: two clouds "law everywhere at once?" · "only when adopted?" · H: 4 s

N025 · No. The committee has no power of law. Its standards are minimums that member jurisdictions agree to write into their own rules. A Basel standard binds an Indian bank only when RBI writes it into its directions, and RBI may set stricter norms.
> 1 B: strike "law everywhere at once" · 2 C: rule card "B-C-B-S standards = minimums · bind only when the regulator adopts them (R-B-I)" [F7]

N026 · Two more names. In nineteen seventy-five came the Basel Concordat. It settles how the home supervisor, where a bank's head office is, and the host supervisor, where its branch abroad is, share the job of supervising it.
> 1 S: milestone "1975 · Concordat" · 2 S: two flags joined by a bridge "home ⇄ host" [F6]

N027 · And in nineteen ninety-seven, the Core Principles for Effective Banking Supervision: twenty-five principles then, and twenty-nine since the twenty twelve revision, a number the April twenty twenty-four update kept. These are the rules for supervisors, not for banks.
> 1 C: card "Core Principles · 1997: 25 · 2012: 29 · Apr 2024 update: still 29" · 2 B: underline "for supervisors" [F8]

N027a · One of those twenty-nine is worth a name, because it brings back our nineteen seventy-five story of who watches a foreign branch. Principle Thirteen: home and host relationships.
> 1 S: under "29 principles" a tag "No. 13 · home–host" linked by a line to the 1975 Concordat [F33]

N027b · Don't mix it up with number ten. Principle Ten is about the reports that a bank sends to its supervisor.
> 1 N: "Principle 10: supervisory reporting · Principle 13: home–host"

N028 · Check yourself on one detail: if a new Basel standard comes out today, does it bind your bank tomorrow?
> 1 S: question card · H: 4 s

N029 · Not until RBI adopts it. And how many Core Principles guide supervisors today?
> 1 S: answer "✓ only once R-B-I adopts it" · H: 4 s

N030 · Twenty-nine. So the whole foundation is plain: more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it.
> 1 S: answer "✓ 29" · 2 M: lesson-map node 1 "why regulate · B-C-B-S" · H: 1 s

## Chapter 2 · Basel One: capital against credit risk

N031 · Now let's put a number on more risk, more capital. Through the nineteen eighties, big international banks let their capital run thin while their lending grew, so Basel One was the answer.
> 1 S: blank rule card · H: 3 s

N033 · Basel One came in July nineteen eighty-eight. Capital had to be at least eight per cent of risk-weighted assets, with core Tier One at least four per cent, and banks had until the end of nineteen ninety-two to meet it.
> 1 C: rule card "Basel One · capital ≥ 8% of R-W-A · Tier 1 ≥ 4% · by end-1992" · 2 B: circle "8%" [F9]

N034 · Notice what it measured: credit risk only, the risk that a borrower doesn't pay. Market risk and operational risk weren't in it.
> 1 S: three boxes "credit ✓ · market ✗ · operational ✗" [F9]

N035 · Now, risk-weighted simply means that a rupee lent to the government and a rupee lent to a company do not carry the same risk, so each asset sits on a shelf with its own weight.
> 1 S: the weights shelf appears, four empty slots · H: 2 s

N036 · Cash, and claims on central governments and central banks, zero per cent. Claims on other banks, at least the short-term ones, twenty per cent. Home loans fully secured by a mortgage, fifty per cent. Loans to companies and everything else, one hundred per cent.
> 1 S: shelf fills "0% cash, governments, central banks · 20% banks (short claims) · 50% home mortgages · 100% companies, others" · 2 N: "Basel One weights, simplified" [F10]

N037 · The ratio is capital divided by risk-weighted assets. You know it as CRAR, the capital to risk-weighted assets ratio, also called the Cooke ratio after the committee's chairman at the time. Always keep capital on top.
> 1 C: formula card "C-R-A-R = capital ÷ risk-weighted assets" · 2 N: "also: Cooke ratio" · 3 B: underline "capital on top" [F12]

N038 · Let's work one together with simple figures. Government securities fifty crore, home loans fully secured by mortgage eighty crore, company loans one hundred crore, and capital fourteen crore.
> 1 S: data card "G-secs 50 · home loans 80 · company loans 100 · capital 14 (₹ crore, illustrative)"

N039 · Weight each asset. Fifty at zero per cent is zero. Eighty at fifty per cent is forty. One hundred at one hundred per cent is one hundred. Total risk-weighted assets come to one hundred and forty crore.
> 1 S: the calculator "80 × 50 % = 40" · 2 S: table "0 + 40 + 100 = 140" · 3 S: answer box "R-W-A = ₹140 cr"

N040 · Now divide capital by risk-weighted assets: fourteen divided by one hundred and forty is zero point one, or ten per cent, comfortably above the eight per cent minimum.
> 1 S: the calculator "14 ÷ 140 = 0.1" · 2 S: answer box "C-R-A-R = 10% ✓ (≥ 8%)"

N041 · Capital itself sits in two layers. Tier One is the core cushion: paid-up equity, disclosed reserves, and perpetual non-cumulative preference shares, meaning preference capital with no maturity date whose skipped dividends do not pile up for later.
> 1 S: two stacked blocks "Tier 1: equity · perpetual non-cumulative preference · disclosed reserves" / "Tier 2: revaluation reserves · general provisions · hybrids · subordinated debt" [F11]

N042 · Tier Two is the softer supplement: general provisions, hybrid instruments that mix debt and equity, revaluation reserves, and subordinated debt, which is long-term borrowing repaid only after depositors are paid in full.
> 1 C: limits card "Tier 2 ≤ Tier 1 · sub debt ≤ 50% of Tier 1 · general provisions ≤ 1.25 points · latent revaluation reserves −55%"

N042a · Because Tier Two is softer, Basel One put four caps on it: total Tier Two could not exceed Tier One; subordinated debt could not exceed half of Tier One; general provisions could not exceed one point two five percentage points of risk-weighted assets; and latent revaluation reserves, meaning unrealised paper gains on securities held at old cost, counted only after a fifty-five per cent discount, a figure you'll meet again in today's Indian rules.
> 1 B: box "Tier 2 ≤ Tier 1" [F11]  (moved from the question line: check)

N043 · Your turn. Same bank, risk-weighted assets one hundred and forty crore, but now Tier One is six crore and Tier Two is eight crore. What is the CRAR? Pause the video and work it out.
> 1 S: data card "R-W-A 140 · Tier 1 = 6 · Tier 2 = 8" · H: 10 s

N044 · If you got ten per cent from fourteen over one hundred and forty, watch that slip: Tier Two cannot exceed Tier One, so only six of the eight crore counts, giving total eligible capital of twelve crore.
> 1 S: the "8" in Tier 2 cut to "6" · 2 B: strike "14" · 3 S: "6 + 6 = 12"

N045 · Twelve divided by one hundred and forty gives about eight point five seven per cent. Cap Tier Two first, then divide.
> 1 S: the calculator "12 ÷ 140 = 0.0857" · 2 S: answer box "≈ 8.57%" · 3 N: "cap Tier 2 first"

N046 · Basel One worked, but it was blunt. A loan to the best-rated company and to the weakest company both carried one hundred percent. It saw only credit risk. It gave little credit for spreading risk or for most security. And banks could move good assets off the books to look better.
> 1 S: two company loans "AAA" and "weak", both on the 100% slot · 2 C: card "weaknesses: blunt weights · credit only · no diversification · off-book games" [F13]

N047 · Before we move on, under Basel One, what risk weight does a loan to a top-rated blue-chip company carry?
> 1 S: question card · H: 4 s

N048 · One hundred per cent, the same as any company. And what is the cap on subordinated debt as a share of Tier One?
> 1 S: answer "✓ 100%" · H: 4 s

N049 · Half. That is Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One.
> 1 S: answer "✓ 50% of Tier 1" · 2 M: lesson-map node 2 "Basel One · 8% · weights · tiers" · H: 1 s

## Chapter 3 · Nineteen ninety-six: market risk joins

N050 · Now look at what Basel One left out: which two risks had no capital charge in nineteen eighty-eight?
> 1 S: the three boxes, ticks hidden · H: 4 s

N051 · Market and operational. Through the early nineties, banks traded far more: bonds, currencies, shares. Losses on prices, market risk, had no capital against them. So in January nineteen ninety-six the committee amended the accord.
> 1 S: answer "✓ market · operational" · 2 S: milestone "1996 · market-risk amendment" [F14]

N052 · The amendment added a capital charge for market risk, effective from the end of nineteen ninety-seven. In the July twenty twenty-four paper, which risk the nineteen ninety-six amendment added was a straight one-mark question.
> 1 C: rule card "1996 amendment · capital for market risk · from end-1997" · 2 C: past-exam tag "Jul 2024" [F14]

N053 · And for the first time, banks could use their own internal models to measure the risk: value at risk, VaR, the worst loss they are ninety-nine per cent sure not to exceed. The standardised method stayed for banks without approved models.
> 1 S: two doors "own model (value at risk)" · "standardised method" · 2 B: underline "for the first time" [F14]

N054 · The internal model had to meet fixed standards: computed daily, at ninety-nine per cent one-tailed, meaning looking only at the loss side, over a ten-trading-day holding period, using at least one year of past data updated at least every three months.
> 1 C: standards card "daily · 99% one-tailed · 10 days · ≥ 1 year data · update ≥ every 3 months" [F15]

N055 · Ten trading days, though a bank may compute one-day VaR and scale it up. How do you scale from one day to ten days?
> 1 S: question card "1-day → 10-day?" · H: 4 s

N056 · Multiply by the square root of ten, the root-of-time rule from last class.
> 1 S: answer "✓ × √10" · 2 S: callback card "B03 · √T" [F15; B03 F16]

N057 · Now the daily capital charge itself. Each day the bank holds the higher of two numbers: yesterday's VaR, or the average of the last sixty business days times a multiplication factor.
> 1 C: formula card "charge = higher of (yesterday's VaR, 60-day average × factor)" · 2 B: box "higher of" [F16]

N058 · The supervisor sets that factor at a minimum of three, and adds a plus of up to one if back-testing, checking past VaR forecasts against actual daily losses, shows the model has missed too often. So the factor is never below three.
> 1 C: card "factor ≥ 3 (supervisor) + plus 0 to 1 (back-testing)" [F16]

N059 · Then multiply that market-risk charge by twelve point five, because one divided by eight per cent is twelve point five, reversing the eight per cent ratio to turn a capital charge back into risk-weighted assets that sit alongside credit risk.
> 1 S: the calculator "1 ÷ 0.08 = 12.5" · 2 N: "charge × 12.5 = notional R-W-A" [F17]

N060 · Let's work one together. Yesterday's VaR is six crore, the sixty-day average is five crore, and the factor is three. First, five times three gives what?
> 1 S: data card "yesterday 6 · 60-day average 5 · factor 3 (₹ crore, illustrative)" · H: 4 s

N061 · Fifteen crore. Higher of six and fifteen is fifteen crore, so the market-risk charge is fifteen crore. Multiply by twelve point five and you get one hundred and eighty-seven point five crore of risk-weighted assets.
> 1 S: the calculator "5 × 3 = 15 · 15 × 12.5 = 187.5" · 2 S: answer box "charge ₹15 cr · R-W-A ₹187.5 cr"

N062 · Now your turn on a bad trading day. Yesterday's VaR is twenty crore, the sixty-day average is five crore, and the factor is three point four. What is the market-risk charge? Pause the video and work it out.
> 1 S: data card "yesterday 20 · average 5 · factor 3.4" · H: 10 s

N063 · Twenty crore. Five times three point four is seventeen. Higher of twenty and seventeen, twenty. Yesterday wins when a single day is that bad.
> 1 S: the calculator "5 × 3.4 = 17" · 2 S: answer box "higher of 20, 17 = ₹20 cr" · 3 B: circle "yesterday"

N064 · One more piece from nineteen ninety-six: Tier Three capital. It was short-term subordinated debt of at least two years' original maturity, unsecured and fully paid, allowed to cover market risk only, up to two hundred and fifty per cent of the Tier One used for market risk.
> 1 C: card "Tier 3 · sub debt ≥ 2 years · market risk only · ≤ 250% of Tier 1 for market risk" [F18]

N065 · Watch out for one classic slip: Tier Three no longer exists because Basel Three removed it. Any option claiming Tier Three covers credit risk, or that banks still hold it today, is wrong.
> 1 C: trap card "Tier 3 for credit risk ✗ · Tier 3 today ✗ (gone in Basel Three)" [F18]

N066 · One quick pause before Basel Two: what is the lowest multiplication factor a supervisor can set, and which risk could Tier Three cover?
> 1 S: question card · H: 5 s

N068 · Three, and market risk only. So nineteen ninety-six adds market risk at the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets.
> 1 S: answer "✓ market risk only" · 2 M: lesson-map node 3 "1996 · market risk · models" · H: 1 s

## Chapter 4 · Basel Two: three pillars and a menu

N069 · In nineteen ninety-six, what could banks use for the first time to measure risk?
> 1 S: question card · H: 4 s

N070 · Their own internal models. Basel Two carried that idea to credit risk too, issued in June two thousand four with a comprehensive version in June two thousand six, answering Basel One's bluntness of one weight for every company.
> 1 S: answer "✓ own models" · 2 S: milestone "2004 · Basel Two" · 3 B: strike "one weight for every company" [F19, F13]

N071 · Basel Two stands on three pillars. Pillar One, minimum capital. Pillar Two, supervisory review: the bank assesses its own capital, and the supervisor checks it. Pillar Three, disclosure, so the market can judge the bank.
> 1 S: three pillars holding a roof "safe bank" · 2 S: labels "1 minimum capital · 2 supervisory review · 3 disclosure, market discipline" [F19]

N072 · Capital, review, disclosure: learn them in that order. The three pillars came up in December twenty twenty-four and again in June twenty twenty-six.
> 1 C: past-exam tags "Dec 2024 · Jun 2026" · 2 B: number the pillars 1 · 2 · 3

N073 · Pillar One now covers three risks. Credit risk, market risk from nineteen ninety-six, and a new one: operational risk, the risk from failed processes, people, systems or outside events, which, as you saw in our first class, leaves out strategic and reputational risk.
> 1 S: three boxes "credit ✓ · market ✓ · operational ✓ (new)" [F22]

N074 · For each risk there is a menu, from simple to sophisticated. Credit risk first: the Standardised Approach uses external credit ratings, while the Internal Ratings Based approach, IRB, uses the bank's own rating system with supervisory approval.
> 1 S: menu card "Credit: Standardised (external ratings) → I-R-B (own ratings, supervisor approves)" [F20]

N075 · IRB comes in two forms built around four plain banking inputs: PD is probability of default, the chance a borrower misses payment; LGD is loss given default, the share lost after recovery; EAD is exposure at default, the amount outstanding when default hits; and M is effective maturity.
> 1 C: four input cards "P-D probability of default · L-G-D loss given default · E-A-D exposure at default · M maturity" [F21]

N076 · Under Foundation IRB, the bank estimates only PD itself and the supervisor gives the rest. Under Advanced IRB, the bank estimates PD, LGD and EAD, and works out M too. December twenty twenty-six tested exactly which inputs belong to which.
> 1 S: two columns "Foundation: bank P-D · supervisor L-G-D, E-A-D, M" / "Advanced: bank P-D, L-G-D, E-A-D, M" · 2 C: past-exam tag "Dec 2026" [F21]

N077 · Operational risk has its own menu. Basic Indicator Approach, the simplest. Then the Standardised Approach. Then the Advanced Measurement Approaches, the bank's own model. Market risk keeps the nineteen ninety-six choice: standardised or internal model.
> 1 S: menu card "Operational: Basic Indicator → Standardised → Advanced Measurement · Market: standardised or internal model" [F22]

N078 · Basel Two also pushed home and host supervisors to cooperate much more closely, with the home supervisor taking the lead, a detail that came up directly in the December twenty twenty-three paper.
> 1 S: the home ⇄ host bridge from chapter 1, now thicker · 2 C: past-exam tag "Dec 2023" · 3 B: circle "Basel Two" [F23]

N078a · Some answer keys on the internet say Basel Three here. The committee's own history says it about Basel Two. So stay with Basel Two.
> 1 C: "Home–host cooperation 'even greater degree' → Basel II · key 'Basel III' ✗" [BIS, History of the Basel Committee]

N079 · As for scope, it applies to a banking group on a consolidated basis, taking the bank and its financial group together so the same capital isn't counted twice, while also testing each bank stand-alone. Investments in insurance subsidiaries are, in principle, deducted from capital.
> 1 S: a group tree "parent bank · finance subsidiaries" in one box "consolidated" · 2 S: one bank alone "stand-alone" · 3 B: strike the insurance branch "deducted" [F24]

N080 · India adopted Basel Two in two steps. Foreign banks here, and Indian banks with branches abroad, from the thirty-first of March, two thousand eight. All other commercial banks by the thirty-first of March, two thousand nine. Local area banks and regional rural banks were left out.
> 1 S: milestone "2008 · 2009 India" · 2 C: card "31 Mar 2008: foreign banks, Indian banks abroad · 31 Mar 2009: all other commercial banks · not L-A-Bs, R-R-Bs" [F27]

N081 · Indian banks started at the simple end: Standardised Approach for credit risk and Basic Indicator for operational risk. And RBI kept its minimum CRAR at nine per cent, one percentage point above Basel's eight. Which multiplier goes with that, twelve point five or another one, we settle in the market-risk class.
> 1 C: card "India start: Standardised (credit) · Basic Indicator (operational) · C-R-A-R ≥ 9%" · 2 B: circle "9%" [F27, F28]

N082 · Pause on Basel Two for a moment: which pillar handles public disclosure, and under Advanced IRB, which inputs does the bank estimate itself?
> 1 S: question card · H: 5 s

N084 · Pillar Three for disclosure, and all of them under Advanced IRB: PD, LGD, EAD, plus working out M. Three pillars, a menu for each risk, and India starting in two thousand eight and nine at nine per cent.
> 1 S: answer "✓ P-D, L-G-D, E-A-D, M" · 2 M: lesson-map node 4 "Basel Two · 3 pillars · menus · India 2008/09" · H: 1 s

## Chapter 5 · Basel Three, and where India stands

N085 · Every accord answers a failure. Which crisis pushed regulators to write Basel Three?
> 1 S: milestone "2010 · Basel Three", its failure tag blank · H: 4 s

N086 · The global financial crisis of two thousand seven to two thousand nine. Banks that met the capital rules of the day still failed. Their capital was too thin and too weak in quality, and they ran out of cash.
> 1 S: the tag fills "crisis 2007–09" · 2 S: a bank "met the rules of the day" with a crack [F25]

N087 · So Basel Three, issued in two thousand ten and finalised in two thousand seventeen, fixed both: higher-quality capital that absorbs losses while the bank is still running, more of it, and a leverage ratio as a simple cap on borrowing regardless of risk weights.
> 1 S: milestones "2010" and "2017 · finalised" · 2 C: list "better quality · more capital · leverage ratio" [F25, F26]

N087a · The Committee says its aim in one line: to strengthen the regulation, supervision and risk management of banks.
> 1 C: banner over the Basel III list "aim: strengthen regulation · supervision · risk management" [F25]

N088 · It added buffers built up in good times and drawn down in bad ones, an extra buffer for systemically important banks, a large-exposures limit, and two liquidity ratios: LCR, the liquidity coverage ratio, requiring enough liquid assets to survive thirty days of stress, and NSFR, the net stable funding ratio, requiring stable long-term funding for long-term loans.
> 1 C: list adds "buffers (good times → bad times) · extra for systemically important banks · large exposures · L-C-R · N-S-F-R" [F26]

N089 · Notice that Basel Three did not replace the pillars; it built on them. Basel Two built three pillars and added operational risk; Basel Three kept the pillars and added stronger capital, leverage, buffers, and liquidity.
> 1 S: the three pillars from chapter 4, a thicker roof added · 2 B: strike "Basel Three replaced the pillars" [F26]

N090 · In India, Basel Three applies from the first of April, twenty thirteen, phased in over the years after. It started with all scheduled commercial banks except local area banks and regional rural banks, and today small finance banks and payments banks follow their own capital rules too.
> 1 S: milestone "1 Apr 2013 · India" · 2 C: card "from 1 Apr 2013, phased · 2013: all SCBs except L-A-Bs, R-R-Bs · today: SFBs, payments banks under their own rules" [F29]

N091 · And RBI applies capital rules at two levels: solo, the bank on its own, and consolidated, the bank with its financial subsidiaries. As in Basel, insurance and non-financial subsidiaries are kept out of the consolidated capital sum.
> 1 S: two boxes "solo: bank alone" · "consolidated: bank + financial group" · 2 B: strike "insurance, non-financial subsidiaries" [F30]

N092 · One final milestone on the road. The final Basel Three reforms, bringing a new standardised approach for credit risk, new market-risk rules and a new operational-risk approach, have been issued and reach India from April twenty twenty-seven. Each gets its own class later in this module.
> 1 S: milestone "Apr 2027 · issued, coming" · 2 N: "B06–B07b" [F31]

N093 · Check one India detail before our case study: are regional rural banks covered under Basel Three?
> 1 S: question card · H: 4 s

N095 · No, regional rural banks and local area banks were kept out, and today small finance banks and payments banks have their own rules too.
> 1 S: answer "✓ no, R-R-Bs excluded" · 2 M: lesson-map node 5 "Basel Three · India 2013 · solo + consolidated" · H: 1 s

## A branch case

N096 · Before the practice round, let's work one exam-style case that combines the Basel One risk weights and the nineteen ninety-six market-risk charge. Grab a scrap of paper or hold the figures in two easy pairs.
> 1 C: case card "Coastal Bank · Basel One + 1996 (₹ crore, illustrative)" · H: 1 s

N097 · Coastal Bank has two low-weight items: cash twenty crore, and short-term claims on other banks fifty crore. Then two bigger loan books: home loans fully secured by mortgage sixty crore, and company loans one hundred and sixty crore.
> 1 S: table "cash 20 · claims on banks 50 · home loans 60 · company loans 160"

N098 · Step one: what are Coastal Bank's credit risk-weighted assets? Pause the video and add them up.
> 1 S: step card "1 · credit R-W-A" · H: 10 s

N099 · Cash twenty at zero per cent is zero. Bank claims fifty at twenty per cent is ten. Home loans sixty at fifty per cent is thirty. Company loans one hundred and sixty at one hundred per cent is one hundred and sixty. Ten plus thirty plus one hundred and sixty gives two hundred crore.
> 1 S: the calculator "50 × 20 % = 10 · 60 × 50 % = 30" · 2 S: "0 + 10 + 30 + 160 = 200" · 3 S: answer box "credit R-W-A ₹200 cr"

N100 · Step two: its trading book has yesterday's VaR of two crore, a sixty-day average of one point five crore, and a factor of three. What are the market-risk charge and its risk-weighted assets? Pause and work it out.
> 1 S: step card "2 · yesterday 2 · average 1.5 · factor 3" · H: 10 s

N101 · One point five times three is four point five crore, which is higher than two crore, so the charge is four point five crore. Multiply by twelve point five for fifty-six point two five crore of market risk-weighted assets.
> 1 S: the calculator "1.5 × 3 = 4.5 · 4.5 × 12.5 = 56.25" · 2 S: answer box "charge ₹4.5 cr · R-W-A ₹56.25 cr"

N102 · Step three: Tier One capital is fourteen crore and Tier Two is sixteen crore. What is the CRAR on total risk-weighted assets? Pause and calculate.
> 1 S: step card "3 · Tier 1 = 14 · Tier 2 = 16 · C-R-A-R?" · H: 10 s

N103 · Total risk-weighted assets are two hundred plus fifty-six point two five, giving two hundred and fifty-six point two five crore. Tier Two is capped at Tier One, fourteen crore, so eligible capital is twenty-eight crore. Twenty-eight divided by two hundred and fifty-six point two five gives about ten point nine three per cent, safely above the eight per cent minimum.
> 1 S: the calculator "200 + 56.25 = 256.25 · 28 ÷ 256.25 = 0.1093" · 2 B: the "16" cut to "14" · 3 S: answer box "C-R-A-R ≈ 10.93% ✓"

N104 · Notice the two slips that cost marks in this case: counting all sixteen crore of Tier Two instead of capping it at fourteen, and forgetting to multiply the market-risk charge by twelve point five before adding it to credit risk-weighted assets.
> 1 C: trap card "Tier 2 uncapped ✗ · market charge added without × 12.5 ✗"

## Past-exam round

N105 · Now let's test how much stayed with you across nine exam-style questions. Tally your score as you go. One: under Basel One, at what discount did latent revaluation reserves count in Tier Two?
> 1 C: practice card "Past-exam round · 9" · 2 S: Q1 · H: 4 s

N106 · Fifty-five per cent. Two: which risk did the nineteen ninety-six amendment bring into the accord?
> 1 S: ✓ Q1 "55%" · 2 S: Q2 · H: 4 s

N107 · Market risk. Three: under Foundation IRB, which input does the bank estimate itself?
> 1 S: ✓ Q2 "market risk" · 2 S: Q3 · H: 4 s

N108 · PD, probability of default, alone; the supervisor supplies the rest. Four: which Basel accord demanded an even greater degree of cooperation between home and host supervisors?
> 1 S: ✓ Q3 "P-D only" · 2 S: Q4 · H: 4 s

N109 · Basel Two. Five, three short statements. One: Basel One, as issued in nineteen eighty-eight, covered credit risk only. Two: Basel Two added operational risk. Three: Tier Three covered credit risk. Which are true?
> 1 S: ✓ Q4 "Basel Two" · 2 S: Q5, three statements · H: 8 s

N110 · One and two only; Tier Three was for market risk alone. Six: from which date did Basel Three apply in India?
> 1 S: ✓ Q5 "1 and 2" · 2 S: Q6 · H: 4 s

N111 · The first of April, twenty thirteen, phased in. Seven, a calculation with no options: yesterday's VaR is nine crore, the sixty-day average is four crore, and the factor is three point two. What are the market-risk charge and its risk-weighted assets? Pause and calculate.
> 1 S: ✓ Q6 "1 Apr 2013" · 2 S: Q7 "yesterday 9 · average 4 · factor 3.2" · H: 10 s

N112 · Four times three point two is twelve point eight crore, higher than nine, so the charge is twelve point eight crore; times twelve point five gives one hundred and sixty crore of risk-weighted assets. Eight: which of these is not part of Basel Three? A, a leverage ratio. B, the liquidity coverage ratio. C, Tier Three capital. D, a buffer built in good times.
> 1 S: the calculator "4 × 3.2 = 12.8 · 12.8 × 12.5 = 160" · 2 S: ✓ Q7 "₹12.8 cr · ₹160 cr" · 3 S: Q8, options A to D · H: 6 s

N113 · C, because Basel Three removed Tier Three. Last, question nine, and read the word except. The Basel definition of operational risk covers all of these except two: failed internal processes, outside events, strategic risk, reputational risk. Which two are left out?
> 1 S: ✓ Q8 "C" · 2 S: Q9 "op risk leaves out: ?" · H: 6 s

N113a · Strategic risk and reputational risk. If you got seven or more right, you have the Basel timeline down; otherwise replay the chapter you missed.
> 1 S: "strategic · reputational" ticked as left out · 2 N: "7–9: the road is yours · fewer: replay that chapter" [F22]

## The map, from memory

N114 · Now the whole fifty-year road from memory. Say each milestone out loud before I say it. Nineteen seventy-four?
> 1 M: the Basel road, empty milestones · H: 4 s

N115 · Herstatt fails, and the Group of Ten set up BCBS at the BIS in Basel; more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it. Nineteen eighty-eight?
> 1 M: milestone 1974 fills · H: 4 s

N116 · Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One. Nineteen ninety-six?
> 1 M: milestone 1988 fills · H: 4 s

N117 · Market risk joins: the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets. Two thousand four, and then two thousand ten?
> 1 M: milestone 1996 fills · H: 4 s

N118 · Two thousand four brings Basel Two with three pillars and operational risk, reaching India in two thousand eight and nine at nine per cent; and two thousand ten brings Basel Three after the crisis, keeping the pillars while adding stronger capital, leverage, buffers, and liquidity, reaching India from twenty thirteen.
> 1 M: milestone 2004 fills on "Two thousand four", milestone 2010 on "two thousand ten" · 2 M: the whole road glows once; the Module B map gets branch 3 "The rulebook: Basel 1 · 2 · 3" · H: 1 s

## Close

N120 · So now you know why banks are regulated, what each Basel accord added and when it reached India, and how to work a Basel One CRAR and a nineteen ninety-six market-risk charge on a basic calculator.
> 1 C: "you can now" list "why regulate · each accord and its failure · India's dates · C-R-A-R with the Tier 2 cap · the 1996 charge" (B3.1–B3.6, D2.1)

N121 · One thinking exercise before next class: Pillar One holds capital for three risks. Name them, then name one risk your own branch faces that none of the three covers.
> 1 S: homework card "1) Pillar One's three risks · 2) one risk none of them covers" · 2 N: "answers next class"

N122 · And carry one question with you until then: if the bank assesses its own capital, who checks the bank's check?
> 1 S: two mirrors facing each other · 2 S: the question written large · H: 4 s

N123 · That's fifty years of Basel in one stretch. Let the timeline settle, and in the next class we'll open Pillars Two and Three.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3 and 5 lit
