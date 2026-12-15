# B06 · "Weighing one customer: credit risk-weighted assets" · CLASS EDITION (script c1, with cue sheet)

- **c1 (2026-12-14)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a case just before the round, a past-exam round of eight). Module B batch 4.
- **LOCKED c1.1 (2026-12-14)**: `_batches/review_B4.md` (0 H / 9 M / 13 L) fixed: M1 gold personal loans at 125 % on E* (N027); M2 SA26 commitment phase-in (N081); M3 homework names HFT bonds (N108); M4 short-term rating ladder and cash credit → long-term (N014a); M5 the Oct 2020 – Mar 2023 housing window (N029a); M6 P and Pa in words (N078); M7 round Q1, Q2, Q5 replaced; M8 slot openers varied; M9 round opener and score line; L1–L13 applied (currency-haircut mention moved to N072).

- **Syllabus**: B3.7, B3.8; B2.4 (with B01), B5.7 (with B11b), D2.2 (credit part). **Facts**:
  `research/bfm/facts/B2.4-B3.7-B3.8-B5.7-D2.2_B06.md`; rows cited as [F12]. B05 facts as [B05 F#].
- **Rule version (opening card)**: "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025,
  Chapter IV (as updated 7 Oct 2026; amendments to 7 Oct 2026) · Credit Risk Standardised Approach Directions 2026
  (from 1 Apr 2027, issued, coming) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (a weighing scale: the customer's exposures on one
  pan, weights on the other; three trays: on-balance, off-balance, collateral); answer before and after every idea; four
  chapters with a recall opener and a check; a case just before the round; past-exam round; map from memory; "you can now".
- **Money**: rupees in crore and lakh, illustrative and labelled so.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √). Key presses spoken and shown, one operation at a time.
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–30 s; chapter ends 1 s.
- **Say it right**: numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Good evening, everyone. One customer walks into
  our branch today, and by the end of class you'll know exactly how much of the bank's capital they use." / "That's one
  customer weighed, line by line. Put the calculator down, and next class we look at the risk sitting in the bank's own
  bonds."
- **Picture**: a weighing scale; the customer's file "Godavari Steels" with three papers (loan, LC, guarantee); three
  trays "on-balance · off-balance · collateral"; risk-weight tags on each borrower; a conversion funnel for CCFs; a
  haircut pair of scissors trimming collateral. The Module B map grows branch 4 "Capital sums" with "credit RWA".
- **Music bed**: low under the warm-up; out for the sums, the case and the round.
- **Past-exam mentions (4)**: AAA 20 % capital sum (Jun 2026, N015); domestic vs international agencies (Jul 2024,
  N020); bid bond 50 % (Dec 2025, Jun 2026, N060); currency-mismatch haircut 8 % (Dec 2023, Jul 2024, N072).

---

## Warm-up

N001 · Good evening, everyone. One customer walks into our branch today, and by the end of class you'll know exactly how much of the bank's capital they use.
> 1 S: notebook page opens; the rule-version card · 2 S: a branch door; a customer file "Godavari Steels (illustrative)" · 3 N: "Module B · class 7"

N002 · First, the homework. A loan of one hundred crore, capital eleven and a half percent of its risk-weighted amount. With a hundred percent risk weight, how much capital? And with fifty?
> 1 S: homework card "₹100 cr · 11.5 % · RW 100 % → ? · RW 50 % → ?" · H: 5 s

N003 · At a hundred percent, the risk-weighted amount is the full hundred crore, so capital is eleven and a half crore. At fifty percent, the risk-weighted amount is fifty crore, and capital is five point seven five crore. Same loan, half the capital.
> 1 S: the calculator "100 × 100 % = 100 · 100 × 11.5 % = 11.5" · 2 S: "100 × 50 % = 50 · 50 × 11.5 % = 5.75" · 3 S: answer box "₹11.5 cr · ₹5.75 cr" [F2, B05 F13]

N004 · So the risk weight decides how much capital a loan eats. Today: where those weights come from. Our customer, Godavari Steels, has three papers with us: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. How much capital do they use? Keep the question; we answer it just before the round.
> 1 S: the file opens, three papers "term loan ₹100 cr · LC ₹50 cr · guarantee ₹20 cr" · 2 S: a weighing scale, empty · 3 C: goal card "weights · conversion for off-balance items · collateral · one customer's capital"

## Chapter 1 · Who is the borrower?

N005 · The first rule is simple. Risk-weighted assets, R-W-A, equal the exposure times its risk weight. And the weight depends first on who the borrower is.
> 1 C: formula card "R-W-A = exposure × risk weight" [F2] · 2 S: the scale; a tag "who is the borrower?"

N005a · That covers loans on the balance sheet, and items off it, like guarantees, once they're turned into a loan-like amount. We'll do that conversion in chapter three.
> 1 S: two trays "on balance sheet · off balance sheet → converted" [F2, F20]

N006 · India uses the standardised approach. That means R-B-I gives the weights, mostly by the borrower's credit rating from an approved agency.
> 1 C: card "standardised approach · weights from R-B-I · by approved ratings" [F1]

N007 · Start with the safest borrower, the Government of India. Loans to it, its bonds, and anything it guarantees: zero percent. The same for R-B-I.
> 1 S: a tag "Government of India · 0 %" on a bond and a guarantee [F4]

N008 · State Governments. Loans to them and State Government securities: zero. But a loan that a State Government only guarantees: twenty percent. Why the difference? Think for a second.
> 1 S: two tags "State loan / State securities · 0 %" and "State-guaranteed · 20 %" [F4] · H: 3 s

N009 · A guarantee has to be invoked and paid, and that takes time and has its own risk. So the guarantee is weighted a notch above the State's own debt.
> 1 B: underline "guaranteed · 20 %" [F4] · 2 N: "concept: a guarantee is one step removed"

N010 · Two more from the same family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, C-G-T-M-S-E: zero percent on the part it guarantees. And the Export Credit Guarantee Corporation, E-C-G-C, the export credit insurer: twenty percent.
> 1 C: card "C-G-T-M-S-E guaranteed portion · 0 % · rest at the borrower's weight · E-C-G-C · 20 %" [F4, F5]

N011 · Now other banks. Here's a surprise. A loan to another Indian bank is not weighted by its rating. It's weighted by that bank's own capital. A scheduled bank meeting its common equity minimum and its full conservation buffer: twenty percent. The weaker its capital, the higher the weight. A foreign bank goes by its rating, and an unrated one is fifty.
> 1 C: card "Indian bank: by its C-E-T 1 + buffer · full buffer → 20 % · weaker → 50 / 100 / 150 / 625 % · foreign bank: by rating · unrated 50 %" [F7]

N012 · Now companies, the biggest part of most loan books. The table goes by long-term rating. Triple A, twenty percent. Double A, thirty. Single A, fifty. Triple B, a hundred. Double B and below, a hundred and fifty. Unrated, a hundred.
> 1 S: a ladder "AAA 20 · AA 30 · A 50 · BBB 100 · BB and below 150 · unrated 100" [F8] · 2 B: circle "unrated 100"

N013 · Look at that last pair. A company rated double B gets a hundred and fifty, worse than an unrated company at a hundred. Doesn't that reward staying unrated? R-B-I closes that door for big borrowers. An unrated company that borrows more than two hundred crore from the banking system gets a hundred and fifty. And one that was rated before and dropped its rating, above a hundred crore, also a hundred and fifty.
> 1 C: rule card "unrated, > ₹200 cr from banks → 150 % · was rated, now unrated, > ₹100 cr → 150 %" [F9] · 2 B: a door closing on "stay unrated"

N014 · A plus or a minus doesn't change the grade. A plus and A minus are both single A, fifty percent. And if two agencies give different ratings, take the higher weight. If three, take the second lowest weight.
> 1 C: card "+ / − → main grade · 2 ratings → higher weight · 3 ratings → second lowest weight" [F10]

N014a · Facilities of a year or less use short-term ratings, on their own ladder: A one plus, twenty; A one, thirty; A two, fifty; A three, a hundred; below that, a hundred and fifty. One exception: cash credit always uses the long-term rating, even though it's renewed every year.
> 1 S: a second ladder "A1+ 20 · A1 30 · A2 50 · A3 100 · A4 & D 150 · unrated 100" · 2 C: card "cash credit → long-term rating" [F8, F10]

N015 · Your turn: a loan of two hundred crore to a company rated double A. Its risk-weighted assets, and the capital at the nine percent minimum? This exact kind of sum, a top-rated exposure turned into capital, was asked in June twenty twenty-six.
> 1 S: try card "₹200 cr · AA · R-W-A? · capital at 9 %?" · 2 C: past-exam tag "Jun 2026 · AAA 20 % → capital" · H: 15 s

N016 · Double A is thirty percent. Two hundred times thirty percent, sixty crore of risk-weighted assets. Sixty times nine percent, five point four crore of capital.
> 1 S: the calculator "200 × 30 % = 60" · 2 S: "60 × 9 % = 5.4" · 3 S: answer box "R-W-A ₹60 cr · capital ₹5.4 cr" [F8]

N017 · Non-banking financial companies, N-B-F-C for short, now follow the same rating table. In November twenty twenty-three R-B-I had added twenty-five points to their weights; from April twenty twenty-five that extra was taken back. So an option with the old add-on is out of date.
> 1 C: card "N-B-F-Cs: same rating table · +25 points (Nov 2023, only where the rating weight < 100 %) reversed from 1 Apr 2025 · CICs 100 %" [F12] · 2 C: trap card "N-B-F-C add-on still applies ✗"

N018 · Which agencies count? R-B-I accredits seven Indian agencies: Acuité, Brickwork, CARE, CRISIL, I-C-R-A, India Ratings, and INFOMERICS. And four international ones: CareEdge Global, Fitch, Moody's, and Standard and Poor's.
> 1 S: two shelves "Indian (7): Acuité · Brickwork · CARE · CRISIL · ICRA · India Ratings · INFOMERICS" and "international (4): CareEdge Global · Fitch · Moody's · S&P" [F11]

N019 · And what are they accredited for? For capital adequacy: their ratings decide the risk weights.
> 1 C: card "accredited for: capital adequacy · ratings → risk weights" [F11]

N020 · "Which of these is not an Indian agency", with Standard and Poor's hidden among CRISIL, CARE and I-C-R-A, was asked in July twenty twenty-four.
> 1 C: past-exam tag "Jul 2024 · not domestic: S&P"

N021 · An unrated company owes the banking system two hundred and fifty crore. Its risk weight?
> 1 S: question card "unrated · ₹250 cr from banks · RW?" · H: 4 s

N022 · A hundred and fifty percent, because it's above two hundred crore. And a loan to a scheduled Indian bank with its full buffer?
> 1 S: answer "✓ 150 %" · H: 3 s

N023 · Twenty percent, set by that bank's capital, not its rating. Sovereign, banks, companies: the first tray is filling.
> 1 S: answer "✓ 20 %" · 2 M: lesson-map node 1 "by borrower: Govt 0 · State-guaranteed 20 · banks by capital · companies by rating · unrated big 150" · H: 1 s

## Chapter 2 · What kind of loan is it?

N024 · Before people and small firms: a company rated single A. Its weight?
> 1 S: the rating ladder, figures hidden · H: 3 s

N025 · Fifty percent. Now loans to people and small firms, where the type of loan matters more than any rating.
> 1 S: the scale tips; a second tag "what kind of loan?"

N026 · First, regulatory retail: seventy-five percent. A loan qualifies only if it passes four tests. It's to a person or a small business, one with average turnover below fifty crore. It's an ordinary product, like a term loan, an overdraft or a lease. No single borrower is more than zero point two percent of the bank's retail book. And no borrower owes more than seven and a half crore.
> 1 C: rule card "regulatory retail · 75 % · person or small business (turnover < ₹50 cr) · ordinary product · ≤ 0.2 % of the retail book · ≤ ₹7.5 cr each" [F13]

N027 · Personal loans are kept out of that. Consumer credit, including personal loans, carries a hundred and twenty-five percent, and credit card dues a hundred and fifty, both since November twenty twenty-three. Housing, education and vehicle loans are not in that group. A personal loan against gold is, but only on the part the gold doesn't cover after its haircut.
> 1 C: card "consumer credit incl. personal loans · 125 % · credit cards · 150 % · not: housing, education, vehicle · gold personal loan: E* after gold (haircut 15 %) × 125 %" [F14] · 2 B: circle "125 · 150"

N028 · Now housing loans to individuals. Two things decide the weight: the size of the loan, and the loan to value ratio, L-T-V, how much of the house's value the loan covers.
> 1 S: a house with a bar "loan ÷ value = L-T-V" · 2 N: "L-T-V = total outstanding (incl. interest, charges) ÷ realisable value" [F15]

N029 · Up to thirty lakh: L-T-V up to eighty percent, thirty-five percent weight; above eighty up to ninety, fifty. Above thirty lakh, up to seventy-five lakh, with L-T-V up to eighty: thirty-five; these bigger loans can't go above eighty. Above seventy-five lakh, L-T-V up to seventy-five: fifty.
> 1 S: a table "≤ ₹30 lakh: L-T-V ≤ 80 → 35 % · 80–90 → 50 % | ₹30–75 lakh: ≤ 80 → 35 % | > ₹75 lakh: ≤ 75 → 50 %" [F15]

N029a · One date to watch. Loans sanctioned between October twenty twenty and March twenty twenty-three took thirty-five or fifty by L-T-V alone, whatever the size, and they keep it. A new loan today goes by the size table.
> 1 C: card "16 Oct 2020 – 31 Mar 2023 sanctions: L-T-V ≤ 80 → 35 %, 80–90 → 50 %, any size · sanctioned from 1 Apr 2023 → the size table" · 2 C: trap card "'35 % for any size' for a new loan ✗" [F15]

N030 · Sixty lakh now: a housing loan with L-T-V seventy-eight percent. Its weight and its risk-weighted amount?
> 1 S: try card "₹60 lakh · L-T-V 78 % · RW? · R-W-A?" · H: 15 s

N031 · Sixty lakh is in the thirty-to-seventy-five band, and seventy-eight is within eighty. Thirty-five percent. Sixty times thirty-five percent: twenty-one lakh.
> 1 S: the calculator "60 × 35 % = 21" · 2 S: answer box "35 % · R-W-A ₹21 lakh" [F15]

N032 · Two property cousins. Commercial real estate, C-R-E: a hundred percent. And C-R-E for residential housing projects: seventy-five. A person's third house onward is treated as commercial real estate too. And since October twenty twenty-six, loans to real estate investment trusts, R-E-I-Ts, count as C-R-E, at a hundred percent.
> 1 C: card "C-R-E 100 % · C-R-E residential housing 75 % · 3rd house onward → C-R-E · R-E-I-Ts 100 % (125 % if capital market) from 1 Oct 2026" [F15, F16]

N033 · Next, loans that have already gone bad, N-P-As, non-performing assets. Here the weight depends on how much the bank has already provided. Take the unsecured part, net of provisions. Provisions below twenty percent of the N-P-A: a hundred and fifty. At least twenty: a hundred. At least fifty: fifty.
> 1 C: rule card "N-P-A, net of provisions · provision < 20 % → 150 % · ≥ 20 % → 100 % · ≥ 50 % → 50 % · housing N-P-A: 100 · ≥ 20 % → 75 · ≥ 50 % → 50" [F17] · 2 B: arrow "more provided → less weight"

N034 · Why should a bad loan need less capital once it's provided for? Because the loss is already sitting in the provision. What's left is a smaller, better-covered risk.
> 1 N: "provision already absorbs the loss" [F17]

N035 · An unsecured N-P-A of ten crore with three crore provided. Three is thirty percent of ten, so the weight is a hundred. The net, seven crore, times a hundred percent: seven crore of risk-weighted assets.
> 1 S: the calculator "3 ÷ 10 = 0.3 → 30 %" · 2 S: "10 − 3 = 7 · 7 × 100 % = 7" · 3 S: answer box "R-W-A ₹7 cr" [F17]

N036 · A few more you'll meet. Alternative investment funds: a hundred and fifty. Capital market exposure: a hundred and twenty-five, or the rating's weight if higher. Staff loans backed by their retirement benefits or a house mortgage: twenty; other staff loans: seventy-five. And anything else on the books: a hundred.
> 1 C: card "AIFs 150 % · capital market 125 % or rating if higher · staff loans 20 % / 75 % · other assets 100 %" [F18]

N037 · Back to the bad loans. An N-P-A with fifty-five percent provided. Its weight?
> 1 S: question card · H: 3 s

N038 · Fifty percent. And a working-capital loan of two crore to a small shop with a turnover of twelve crore, in a large, spread-out retail book?
> 1 S: answer "✓ 50 %" · H: 4 s

N039 · Seventy-five percent, regulatory retail: small business, ordinary product, under seven and a half crore. Two trays down: who the borrower is, and what the loan is.
> 1 S: answer "✓ 75 %" · 2 M: lesson-map node 2 "by loan type: retail 75 · personal 125 · cards 150 · housing by size and L-T-V · C-R-E 100 · N-P-A by provision" · H: 1 s

## Chapter 3 · Items that never touch the balance sheet

N040 · Before the papers that never touch the books: a personal loan's weight?
> 1 S: the loan-type card, figures hidden · H: 3 s

N041 · A hundred and twenty-five percent. Now Godavari Steels' other two papers. A letter of credit and a guarantee. No money has left the bank yet. Is there any risk?
> 1 S: the LC and the guarantee from the file, set aside · H: 3 s

N042 · Yes. If the customer fails, the bank must pay. But not every promise is equally likely to turn into a loan. So first we convert the promise into a loan-like amount, with a credit conversion factor, C-C-F. Then we apply the borrower's weight.
> 1 S: a funnel "C-C-F" turning a paper into a smaller coin pile [F3]

N043 · R-W-A equals the amount, times the C-C-F, times the risk weight. Two multipliers. The common slip is to forget the conversion and weight the full amount.
> 1 C: formula card "off-balance R-W-A = amount × C-C-F × risk weight" [F3] · 2 C: trap card "skip the C-C-F ✗"

N044 · Now the factors. A hundred percent for anything that is really a loan in disguise: a financial guarantee for someone's borrowing, an acceptance, where the bank signs to pay a bill on its due date, a deferred payment guarantee, where it guarantees instalments for equipment bought on credit, or a guarantee for tax or customs dues.
> 1 C: card "C-C-F 100 % · financial guarantees · acceptances · deferred payment guarantees · tax and customs guarantees" [F20]

N045 · Fifty percent for guarantees tied to a particular job: performance guarantees, bid bonds, earnest money for a tender, money held back till a job is finished, warranties.
> 1 C: card "C-C-F 50 % · performance · bid bond · earnest money · retention money · warranties" [F21]

N046 · And twenty percent for a short-term trade letter of credit, backed by the goods being shipped.
> 1 C: card "C-C-F 20 % · short-term trade L-C · goods as backing" [F22]

N047 · Why is the trade letter of credit so low? The goods themselves stand behind it, and it pays off in a few weeks when the documents come in.
> 1 N: "self-liquidating: the shipment pays it off" [F22]

N048 · Then the unused part of limits. A cash credit limit of fifty crore, with thirty-five drawn. The thirty-five is a loan already. What about the fifteen not yet drawn?
> 1 S: a C-C limit bar "₹50 cr · drawn ₹35 · undrawn ₹15" · H: 3 s

N049 · The customer can draw it any day, so it carries a factor. Limits up to one year: twenty percent. Over a year: fifty. A limit the bank can cancel at any time, without notice: zero. But for a big borrower, with working-capital limits of a hundred and fifty crore or more from the banking system, the undrawn cash credit carries twenty percent anyway.
> 1 C: rule card "undrawn: ≤ 1 year 20 % · > 1 year 50 % · cancellable any time 0 % · but ₹150 cr+ working-capital borrowers: 20 %" [F23] · 2 B: circle "₹150 cr"

N050 · Cash credit is reviewed every year, so the fifteen crore takes twenty percent: three crore. If the borrower is rated single A, three times fifty percent: one and a half crore of risk-weighted assets.
> 1 S: the calculator "15 × 20 % = 3" · 2 S: "3 × 50 % = 1.5" · 3 S: answer box "R-W-A ₹1.5 cr" [F23, F8]

N051 · A performance guarantee of forty crore for an unrated company. Work out its risk-weighted assets.
> 1 S: try card "performance guarantee ₹40 cr · unrated · R-W-A?" · H: 15 s

N052 · Performance, so fifty percent: twenty crore. Unrated company, a hundred percent: twenty crore of risk-weighted assets.
> 1 S: the calculator "40 × 50 % = 20" · 2 S: "20 × 100 % = 20" · 3 S: answer box "R-W-A ₹20 cr" [F21, F8]

N053 · One new item from twenty twenty-six. When a bank gives a stock exchange's clearing corporation an irrevocable promise to pay for a client's trades, that's a financial guarantee, factor a hundred. But capital is kept only on the capital-market part, at a hundred and twenty-five percent.
> 1 C: card "payment commitment to a clearing corporation · C-C-F 100 % · capital on the capital-market part at 125 % · from 1 Jul 2026" [F24]

N054 · And derivatives, like forward contracts, have their own method: today's positive market value plus an add-on for how the value could move. That's the current exposure method; the exam rarely goes past its name and its two parts.
> 1 C: card "derivatives: current exposure = positive market value + notional × add-on" [F25]

N055 · Quick one on the funnel. The factor for a short-term trade letter of credit?
> 1 S: question card · H: 3 s

N056 · Twenty percent. And for an undrawn limit the bank can cancel any time, for a small borrower?
> 1 S: answer "✓ 20 %" · H: 3 s

N057 · Zero. Promises converted, then weighted: the second tray is full.
> 1 S: answer "✓ 0 %" · 2 M: lesson-map node 3 "off-balance: amount × C-C-F × RW · 100 financial · 50 performance, bid · 20 trade L-C · undrawn 20 / 50 / 0" · H: 1 s

## Chapter 4 · Collateral and guarantees that cut the weight

N058 · Before the collateral: the factor for a performance guarantee?
> 1 S: the C-C-F cards, figures hidden · H: 3 s

N059 · Fifty percent. And a bid bond is in the same family, fifty.
> 1 S: answer "50 %" on the performance card, "bid bond" added [F21]

N060 · The factor for a bid bond was asked in December twenty twenty-five and again in June twenty twenty-six. Financial guarantee a hundred, bid bond and performance fifty: keep that pair apart.
> 1 C: past-exam tag "Dec 2025 · Jun 2026 · bid bond 50 %"

N061 · Now the third tray. A bank often holds security. Does that cut the capital? Only some security, and only after a haircut.
> 1 S: the third tray "collateral"; a pair of scissors [F26]

N062 · R-B-I calls this credit risk mitigation, and Indian banks must use the comprehensive approach. It works loan by loan, never for a whole portfolio at once.
> 1 C: card "credit risk mitigation · comprehensive approach · account by account" [F26]

N063 · What can count? Cash and the bank's own fixed deposits. Gold. Central and State Government securities. Kisan Vikas Patra and National Savings Certificates, once no lock-in is running. The surrender value of a life policy. Rated bonds of at least triple B minus. And mutual fund units with a daily N-A-V, net asset value, that invest only in such things.
> 1 S: a shelf of eligible items "cash, own FD · gold · Govt securities · KVP, NSC · policy surrender value · bonds ≥ BBB− · MF units (daily N-A-V)" [F27]

N064 · And what can't? Land, buildings, machinery, stock. Those protect the loan in other ways, but they don't cut the capital. Equity shares aren't on R-B-I's list either.
> 1 C: trap card "land · building · machinery · stock · equity shares → not eligible for capital relief" [F27]

N065 · One more rule. A company pledges its own bonds as security for its loan. Eligible?
> 1 S: a company handing its own bond back to the bank · H: 4 s

N066 · No. If the company fails, its own bonds fail with it. Collateral whose value moves with the borrower gives little protection, so it doesn't count.
> 1 C: rule card "collateral tied to the borrower (own or group securities) → not eligible" [F26] · 2 B: circle "moves with the borrower"

N067 · Now the formula. E star, the exposure after mitigation, equals the exposure times one plus its haircut, minus the collateral times one minus its haircut minus the currency haircut. If that comes out negative, it's zero.
> 1 C: formula card "E* = max { 0, E × (1 + He) − C × (1 − Hc − Hfx) }" [F28]

N068 · Three haircuts. On a plain loan, the exposure haircut is zero, because a loan isn't re-priced every day like a bond. The collateral haircut allows for its price falling. The currency haircut, eight percent, applies when the collateral and the loan are in different currencies.
> 1 C: card "He = 0 for loans · Hc: collateral's price risk · Hfx = 8 % if currencies differ" [F28, F29]

N069 · The collateral haircuts. Government securities: half a percent up to a year, two percent up to five years, four beyond. Top-rated corporate bonds: one, four and eight. Single A to triple B: two, six and twelve. Cash: zero. Gold: fifteen.
> 1 S: a haircut table "Govt 0.5 / 2 / 4 · AAA–AA 1 / 4 / 8 · A–BBB 2 / 6 / 12 · cash 0 · gold 15" [F29]

N069a · And four with no haircut at all: National Savings Certificates, Kisan Vikas Patra, a life policy's surrender value, and the bank's own deposits.
> 1 C: haircut table adds a row "0 %: NSC · KVP · policy surrender value · own deposits" [F29]

N070 · Put numbers on it. A loan of one hundred crore to a triple B company, against Government securities worth sixty crore, with three years left. The exposure after mitigation, and the risk-weighted assets?
> 1 S: try card "loan ₹100 cr · BBB · Govt securities ₹60 cr, 3 years · E*? · R-W-A?" · H: 25 s

N071 · Three years is the up-to-five band: two percent. Sixty times two percent, one point two; sixty minus one point two, fifty-eight point eight. One hundred minus fifty-eight point eight, forty-one point two crore. Triple B is a hundred percent, so forty-one point two crore of risk-weighted assets, instead of a hundred.
> 1 S: the calculator "60 × 2 % = 1.2 · 60 − 1.2 = 58.8" · 2 S: "100 − 58.8 = 41.2" · 3 S: answer box "E* ₹41.2 cr · R-W-A ₹41.2 cr" [F28, F29]

N072 · Same loan, but now the security is a top-rated dollar bond worth sixty crore, three years left. Its own haircut is four percent, and the currencies differ, so add eight. Twelve percent in all. Sixty times twelve percent, seven point two; sixty minus seven point two, fifty-two point eight. One hundred minus fifty-two point eight: forty-seven point two crore. Triple B, a hundred percent: forty-seven point two crore of risk-weighted assets, six crore more than with the Government security. That eight percent currency haircut was asked in December twenty twenty-three and July twenty twenty-four.
> 1 S: the calculator "4 + 8 = 12 · 60 × 12 % = 7.2 · 60 − 7.2 = 52.8" · 2 S: "100 − 52.8 = 47.2" · 3 S: answer box "E* ₹47.2 cr · R-W-A ₹47.2 cr" [F28, F29] · 4 C: past-exam tag "Dec 2023 · Jul 2024 · currency haircut 8 %"

N073 · Two kinds of security on one loan? Trim each one, then add. A fifty crore loan to a single A company, against a fixed deposit of ten crore and gold of twenty. The deposit loses nothing: ten. Gold loses fifteen percent: seventeen. Twenty-seven in all. Fifty minus twenty-seven, twenty-three. At fifty percent, eleven and a half crore of risk-weighted assets.
> 1 S: the calculator "20 × 15 % = 3 · 20 − 3 = 17 · 10 + 17 = 27" · 2 S: "50 − 27 = 23 · 23 × 50 % = 11.5" · 3 S: answer box "E* ₹23 cr · R-W-A ₹11.5 cr" [F28, F29]

N074 · Now guarantees. A guarantee works by substitution. The part that's guaranteed takes the guarantor's weight; the rest keeps the borrower's. So only a guarantor with a lower weight helps.
> 1 C: rule card "guarantee: substitution · covered part → guarantor's weight · rest → borrower's weight · only a lower-weight guarantor helps" [F31]

N075 · A fifty crore loan to a double B company, a hundred and fifty percent. Thirty crore of it is guaranteed by a State Government. Risk-weighted assets?
> 1 S: try card "₹50 cr · BB 150 % · ₹30 cr State-guaranteed · R-W-A?" · H: 20 s

N076 · The guaranteed thirty at twenty percent: six. The other twenty, fifty minus thirty, at a hundred and fifty: thirty. Six plus thirty, thirty-six crore, against seventy-five without the guarantee.
> 1 S: the calculator "30 × 20 % = 6 · 50 − 30 = 20 · 20 × 150 % = 30 · 6 + 30 = 36" · 2 S: answer box "R-W-A ₹36 cr (₹75 cr unguaranteed)" [F31, F4]

N077 · Two guarantee rules the exam likes. The guarantee must be direct, explicit, irrevocable and unconditional. And once the loan becomes an N-P-A, the guarantee no longer counts as mitigation.
> 1 C: card "direct · explicit · irrevocable · unconditional · loan turns N-P-A → no more relief" [F31]

N078 · Last, a timing problem. What if the security or guarantee runs out before the loan does? If it ran for less than a year to begin with, or has three months or less left, it doesn't count at all. Otherwise, scale it down, after any haircut. P a equals P, times t minus a quarter, divided by T minus a quarter. P is the protection, the security or guarantee amount; P a is the part we can count. Small t is the protection's years left; capital T is the loan's, up to five.
> 1 C: formula card "maturity mismatch · ≤ 3 months left → ignored · original maturity < 1 year → ignored · Pa = P × (t − 0.25) ÷ (T − 0.25) · T ≤ 5" [F32]

N079 · A guarantee of forty crore with two years left, on a loan with four years left. On your calculator: two minus point two five, one point seven five. Four minus point two five, three point seven five. Forty times one point seven five, seventy. Seventy divided by three point seven five: about eighteen point six seven crore of protection counts.
> 1 S: the calculator "2 − 0.25 = 1.75 · 4 − 0.25 = 3.75" · 2 S: "40 × 1.75 = 70 · 70 ÷ 3.75 = 18.666…" · 3 S: answer box "Pa ≈ ₹18.67 cr" [F32]

N080 · Now a few items from twenty twenty-five and twenty twenty-six, on one card. The Emergency Credit Line Guarantee Scheme, E-C-L-G-S, version five: zero percent on seventy-five percent of the guaranteed part, from June twenty twenty-six. A bank's trades with a qualifying central counterparty, like a clearing corporation: two percent.
> 1 C: card "E-C-L-G-S 5.0 · 0 % on 75 % of the guaranteed part (16 Jun 2026) · qualifying central counterparty trade exposure · 2 %" [F6, F19]

N081 · And a card for the future. R-B-I has issued a new standardised approach, from April twenty twenty-seven. Double A goes to twenty, triple B to seventy-five, housing goes by L-T-V bands from twenty to forty percent, most undrawn limits to forty, starting at thirty for one-year limits in the first three years, and the gold haircut to twenty. For an exam on rules up to December twenty twenty-six, answer from today's table.
> 1 C: card "issued, coming 1 Apr 2027: AA 20 · BBB 75 · housing by L-T-V 20–40 % · commitments 40 % (≤ 1 year: 30 % first 3 years) · cancellable 10 % (5 % first 3 years) · gold haircut 20 % · exams on rules to 31 Dec 2026 → today's table" [F33] · 2 C: trap card "new table as today's ✗"

N082 · So, can equity shares cut a loan's capital under R-B-I's rules?
> 1 S: question card · H: 3 s

N083 · No, they're not on the eligible list. And a loan secured by the borrower's own bonds: does that collateral count?
> 1 S: answer "✓ no" · H: 3 s

N084 · No. Its value falls with the borrower. Three trays, and the scale is ready.
> 1 S: answer "✓ no" · 2 M: lesson-map node 4 "collateral: eligible list · E* formula · haircuts · substitution · maturity mismatch" · H: 1 s

## A branch case

N085 · Now Godavari Steels, the customer from the start. Rated single A. A term loan of one hundred crore, with the bank's own fixed deposit of thirty crore under lien. A trade letter of credit of fifty crore. A financial guarantee of twenty crore. Work each step yourself.
> 1 C: case card "Godavari Steels (illustrative) · rated A · term loan ₹100 cr, own FD ₹30 cr under lien · trade L-C ₹50 cr · financial guarantee ₹20 cr" · H: 1 s

N086 · Step one. The loan's risk-weighted assets, after the deposit.
> 1 S: step card "1 · loan: E* → R-W-A" · H: 15 s

N087 · A deposit with the bank itself has no haircut, and no currency haircut since both are in rupees. So, one hundred minus thirty, seventy. Times fifty percent: thirty-five crore.
> 1 S: the calculator "100 − 30 = 70 · 70 × 50 % = 35" · 2 S: answer box "loan R-W-A ₹35 cr" [F28, F29, F8]

N088 · Step two. The letter of credit and the guarantee.
> 1 S: step card "2 · L-C and guarantee: × C-C-F × RW" · H: 20 s

N089 · Letter of credit: fifty times twenty percent, ten; times fifty percent, five crore. Guarantee: twenty times a hundred percent, twenty; times fifty percent, ten crore.
> 1 S: the calculator "50 × 20 % = 10 · 10 × 50 % = 5" · 2 S: "20 × 100 % = 20 · 20 × 50 % = 10" · 3 S: answer box "L-C ₹5 cr · guarantee ₹10 cr" [F20, F22]

N090 · Step three. The customer's total risk-weighted assets, and the capital at nine percent, and at eleven and a half with the buffer.
> 1 S: step card "3 · total R-W-A · capital at 9 % · at 11.5 %" · H: 20 s

N091 · Thirty-five plus five plus ten: fifty crore. At nine percent, four and a half crore. At eleven and a half percent, five point seven five crore. That's what Godavari Steels uses of the bank's capital.
> 1 S: the calculator "35 + 5 + 10 = 50 · 50 × 9 % = 4.5 · 50 × 11.5 % = 5.75" · 2 S: the scale settles · 3 S: answer box "R-W-A ₹50 cr · capital ₹4.5 cr (9 %) · ₹5.75 cr (11.5 %)"

N092 · Two traps in that case. Giving the letter of credit a hundred percent factor, as if it were a financial guarantee. And taking a haircut on the bank's own deposit.
> 1 C: trap card "trade L-C at 100 % ✗ · haircut on own deposit ✗"

## Past-exam round

N093 · Now the paper's turn: ten questions built the way recent exams build them. Jot each answer. One. A company has three ratings: double A, single A and triple B. Its risk weight?
> 1 C: practice card "Past-exam round · 10" · 2 S: Q1, three ratings "AA · A · BBB" · H: 6 s

N094 · Fifty percent: the weights are thirty, fifty and a hundred; take the second lowest. Two. For what purpose has R-B-I accredited the rating agencies?
> 1 S: ✓ Q1 "30 · 50 · 100 → second lowest = 50 %" · 2 S: Q2 · H: 4 s

N095 · For capital adequacy: their ratings set the risk weights. Three. The credit conversion factor for a deferred payment guarantee?
> 1 S: ✓ Q2 "capital adequacy: ratings set risk weights" · 2 S: Q3 · H: 3 s

N096 · A hundred percent; it's a financial guarantee. Four. A housing loan of twenty-five lakh, L-T-V eighty-five percent. Its risk weight?
> 1 S: ✓ Q3 "100 %" · 2 S: Q4 · H: 4 s

N097 · Fifty percent: up to thirty lakh, L-T-V above eighty up to ninety. Five. A borrower has working-capital limits of two hundred crore from banks. The undrawn part of its cash credit, which the bank can cancel any time: the conversion factor?
> 1 S: ✓ Q4 "50 %" · 2 S: Q5 "₹200 cr working-capital limits · undrawn CC, cancellable" · H: 5 s

N098 · Twenty percent. Above a hundred and fifty crore, cancellable or not. Six. A retail loan of eighty lakh, meeting all four tests. Its risk-weighted assets?
> 1 S: ✓ Q5 "20 % (₹150 cr+ borrowers)" · 2 S: Q6 · H: 8 s

N099 · Sixty lakh: eighty times seventy-five percent. Seven. The risk weight on a bank's trade exposure to a qualifying central counterparty?
> 1 S: ✓ Q6 "80 × 75 % = 60" · 2 S: Q7 · H: 3 s

N100 · Two percent. Eight. Corporate loans one hundred and twenty lakh at a hundred percent, housing loans eighty lakh at fifty, Government securities fifty lakh at zero. Total risk-weighted assets?
> 1 S: ✓ Q7 "2 %" · 2 S: Q8 · H: 15 s

N101 · One hundred and twenty, plus forty, plus nothing: one hundred and sixty lakh. Nine, statement form. One: on a plain loan, the exposure haircut is zero. Two: a currency mismatch between loan and security adds eight percent. Three: a guarantee that ran for nine months to begin with still counts, scaled down. Which are correct?
> 1 S: ✓ Q8 "120 + 40 + 0 = 160" · 2 S: Q9 three statements · H: 6 s

N101a · One and two only. Protection that ran under a year from the start doesn't count. Ten, a typed answer. An unrated company, total bank exposure eighty crore, has a term loan of fifty crore with four years left, secured by thirty crore of rupee Government securities with two years left. Type the loan's risk-weighted assets.
> 1 S: ✓ Q9 "1 and 2" · 2 C: Q10 "loan 50 · 4 y · G-sec 30 · 2 y · unrated" · H: 15 s [F29, F32]

N101b · Thirty-six point two eight crore. Two years is the up-to-five band: two percent off, twenty-nine point four. Then the timing: twenty-nine point four times one point seven five, divided by three point seven five, thirteen point seven two. Fifty minus that, thirty-six point two eight, at a hundred percent. Count your right ones. A miss tells you which tray to go back to: the weights, the conversion or the collateral.
> 1 C: keys "30 × 2 % = 0.6 → 29.4 · 29.4 × 1.75 ÷ 3.75 = 13.72 · 50 − 13.72 = 36.28" · 2 N: "each miss → weights, conversion or collateral → replay that part" · H: 2 s [F29, F32]

## Putting it on the scale

N102 · Let's rebuild the lesson from memory. Say each part before I draw it. The first question about any loan?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N103 · Who is the borrower. Government zero, State-guaranteed twenty, Indian banks by their capital, companies by rating, big unrated ones a hundred and fifty. The second question?
> 1 M: node 1 fills · H: 4 s

N104 · What kind of loan. Retail seventy-five, personal a hundred and twenty-five, cards a hundred and fifty, housing by size and L-T-V, N-P-As by how much is provided. Items off the balance sheet?
> 1 M: node 2 fills · H: 4 s

N105 · Amount times conversion factor times weight: a hundred for financial guarantees, fifty for performance and bid bonds, twenty for trade letters of credit. And security?
> 1 M: node 3 fills · H: 4 s

N106 · Only eligible collateral, trimmed by its haircut, plus eight for a currency mismatch; guarantees by substitution. That's the scale.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 4 adds "credit RWA"

## Close

N107 · So now you can weigh any loan by its borrower and its type, convert guarantees, letters of credit and undrawn limits, cut the weight with eligible collateral and guarantees, and work out one customer's capital.
> 1 C: "you can now" list "weights by borrower and type · C-C-F · collateral and haircuts · guarantees · one customer's capital" (B3.7, B3.8, D2.2)

N108 · Homework. Your bank's trading desk holds a hundred crore of Government of India bonds, held for trading. Their credit risk weight is zero. Does that mean they need no capital at all? Think about what happens to their price if interest rates rise.
> 1 S: homework card "₹100 cr G-secs in HFT · credit RW 0 % → no capital at all? · rates rise → price?" · 2 N: "answers next class"

N109 · Coming up: bonds and currency positions whose price can move against the bank in a single day, and how R-B-I turns that into capital.
> 1 S: a bond price chart dipping; a currency board

N110 · That's one customer weighed, line by line. Put the calculator down, and next class we look at the risk sitting in the bank's own bonds.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3, 4 and 5 lit
