# B06 · "Weighing one customer: credit risk-weighted assets" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**
* Past-question lines: 2026-12-23, Gemini pqB8 (PR #222) rewritten into the class voice and checked by Claude (facts in RBI text or the fact sheet, sums worked twice). **LOCKED.**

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

N001 · A corporate customer sits across your credit desk with three facilities in one file: a term loan, a letter of credit, and a bank guarantee. By the end of this class, you will be able to look at that file and tell your branch head how much of the bank's capital that customer uses.
> 1 S: notebook page opens; the rule-version card · 2 S: a branch door; a customer file "Godavari Steels (illustrative)" · 3 N: "Module B · class 7"

N002 · First, let us close last class's homework. A loan of one hundred crore, with the bank holding eleven and a half percent capital against its risk-weighted amount. At a hundred percent risk weight, how much capital is needed, and how much at fifty percent?
> 1 S: homework card "₹100 cr · 11.5 % · RW 100 % → ? · RW 50 % → ?" · H: 10 s

N003 · At a hundred percent, the risk-weighted amount is the full one hundred crore, so capital is eleven and a half crore. At fifty percent, the risk-weighted amount drops to fifty crore, and capital is five point seven five crore. Same loan, half the capital.
> 1 S: the calculator "100 × 100 % = 100 · 100 × 11.5 % = 11.5" · 2 S: "100 × 50 % = 50 · 50 × 11.5 % = 5.75" · 3 S: answer box "₹11.5 cr · ₹5.75 cr" [F2, B05 F13]

N004 · So the risk weight decides how much capital a loan eats. Today we trace where those weights come from using one customer file, Godavari Steels: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. Keep those three figures on the corner of the board; we will work out their capital together just before the exam round.
> 1 S: the file opens, three papers "term loan ₹100 cr · LC ₹50 cr · guarantee ₹20 cr" · 2 S: a weighing scale, empty · 3 C: goal card "weights · conversion for off-balance items · collateral · one customer's capital"

## Chapter 1 · Who is the borrower?

N005 · The starting rule is simple. Risk-weighted assets, RWA, equal the exposure times its risk weight. And that weight depends first on who the borrower is.
> 1 C: formula card "R-W-A = exposure × risk weight" [F2] · 2 S: the scale; a tag "who is the borrower?"

N005a · That works straight away for a loan. A guarantee is not a loan yet, so first we turn it into a loan-like amount. That is chapter three.
> 1 S: two trays "on the balance sheet · off it → converted first" [F2, F20]

N006 · India uses the standardised approach for credit risk. That means RBI prescribes the risk weights, mostly from the borrower's external credit rating given by an approved agency.
> 1 C: card "standardised approach · weights from R-B-I · by approved ratings" [F1]

N007 · Start with the safest borrower on the books, the Government of India. Loans to the Centre, its bonds, and anything it guarantees carry zero percent. The same zero percent applies to RBI.
> 1 S: a tag "Government of India · 0 %" on a bond and a guarantee [F4]

N008 · Now State Governments. Loans to a State Government and State Government securities carry zero percent. A loan that a State Government only guarantees carries twenty percent. Take a second: why is the State guarantee weighted higher than the State's own debt?
> 1 S: two tags "State loan / State securities · 0 %" and "State-guaranteed · 20 %" [F4] · H: 4 s

N009 · Because a guarantee has to be invoked and honoured, and that takes time and brings legal and settlement risk. So RBI puts a State guarantee one notch above the State's own borrowing.
> 1 B: underline "guaranteed · 20 %" [F4] · 2 N: "concept: a guarantee is one step removed"

N010 · Two more from the guarantee family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, CGTMSE, which backs small business loans, carries zero percent on the portion it guarantees. The Export Credit Guarantee Corporation, ECGC, the export credit insurer, carries twenty percent.
> 1 C: card "C-G-T-M-S-E guaranteed portion · 0 % · rest at the borrower's weight · E-C-G-C · 20 %" [F4, F5]

N010a · And foreign governments? Here the rating counts. Triple A down to double A is zero percent. Single A is twenty, triple B is fifty, double B and single B are one hundred, and anything below single B is one hundred and fifty. Unrated is one hundred. So India's own Government bonds need no rating, but a foreign government's bonds do.
> 1 C: ladder card "Foreign government: AAA–AA 0 · A 20 · BBB 50 · BB–B 100 · below B 150 · unrated 100" [CA25 para 37, Table 5]

N010b · One surprise in this family. The World Bank, the Asian Development Bank and the IMF look as safe as anything, so many officers write zero. RBI's text says twenty percent.
> 1 C: trap card "World Bank · ADB · IMF · BIS = 20 % (not 0)" [CA25 para 41]

N011 · Now loans to other banks, and here is a quiet surprise. A loan to another Indian bank is not weighted by its credit rating. It is weighted by that bank's own capital position. A scheduled Indian bank meeting its minimum common equity and its full conservation buffer gets twenty percent; weaker capital means a higher weight. A foreign bank goes by its rating, and an unrated foreign bank takes fifty percent.
> 1 C: card "Indian bank: by its C-E-T 1 + buffer · full buffer → 20 % · weaker → 50 / 100 / 150 / 625 % · foreign bank: by rating · unrated 50 %" [F7]

N012 · Now companies, the biggest slice of most loan books. Hear the long-term rating ladder in two clean halves. The safer half: triple A is twenty percent, double A is thirty, single A is fifty. The heavier half: triple B is one hundred, double B and below is one hundred and fifty, and unrated is one hundred.
> 1 S: a ladder "AAA 20 · AA 30 · A 50 · BBB 100 · BB and below 150 · unrated 100" [F8] · 2 B: circle "unrated 100"

N013 · Look closely at that last pair. A company rated double B gets one hundred and fifty percent, worse than an unrated company at one hundred. At first glance that looks as if staying unrated pays off, so RBI closes that door for big borrowers. An unrated company borrowing more than two hundred crore from the banking system gets one hundred and fifty percent. And a company that was rated earlier and dropped its rating, if its exposure is above one hundred crore, also gets one hundred and fifty percent.
> 1 C: rule card "unrated, > ₹200 cr from banks → 150 % · was rated, now unrated, > ₹100 cr → 150 %" [F9] · 2 B: a door closing on "stay unrated"

N014 · Two quick tie-break rules on ratings. A plus or a minus does not change the long-term grade: A plus and A minus are both single A, fifty percent. If two agencies give different ratings, take the higher risk weight; if three or more, take the second lowest risk weight.
> 1 C: card "+ / − → main grade · 2 ratings → higher weight · 3 ratings → second lowest weight" [F10]

N014a · For short-term facilities of one year or less, you do not have to learn new numbers: the short-term ladder uses the exact same five weights, twenty, thirty, fifty, one hundred, and one hundred and fifty, mapped to A one plus, A one, A two, A three, and below A three. One exam favourite: cash credit always uses the long-term rating, even though it is renewed every year.
> 1 S: a second ladder "A1+ 20 · A1 30 · A2 50 · A3 100 · A4 & D 150 · unrated 100" · 2 C: card "cash credit → long-term rating" [F8, F10]

N015 · Try one on your calculator, and run the keys once on your own; I can wait if you pause. A loan of two hundred crore to a company rated double A. Work out its risk-weighted assets, and the capital needed at the nine percent minimum. This kind of sum, turning a top-rated corporate loan into capital, appeared in June twenty twenty-six.
> 1 S: try card "₹200 cr · AA · R-W-A? · capital at 9 %?" · 2 C: past-exam tag "Jun 2026 · AAA 20 % → capital" · H: 12 s

N016 · Check your figure. Double A carries thirty percent, so two hundred times zero point three gives sixty crore of risk-weighted assets. Then sixty times nine percent, zero point zero nine, gives five point four crore of capital.
> 1 S: the calculator "200 × 30 % = 60" · 2 S: "60 × 9 % = 5.4" · 3 S: answer box "R-W-A ₹60 cr · capital ₹5.4 cr" [F8]

N016a · One more use of the same calculator. Papers like to say that risk-weighted assets grow by a fixed percentage every year, and ask for the figure after three years. Let's take sixty thousand crore today, growing twenty percent a year. What will it be after three years?
> 1 S: Given box "RWA 60,000 crore · +20 % a year · 3 years" · H: 10 s

N016b · Multiply by one point two, three times. Seventy-two thousand, then eighty-six thousand four hundred, then one lakh three thousand six hundred and eighty crore.
> 1 S: three rising bars "72,000 · 86,400 · 1,03,680" · 2 C: keys "60000 × 1.2 × 1.2 × 1.2"

N016c · The quick wrong answer is twenty times three, sixty percent, which gives ninety-six thousand. It forgets that the second year grows on the first year's growth.
> 1 C: trap card "3 × 20 % = 60 % ✗ · 96,000 ✗"

N017 · Non-banking financial companies, NBFCs, follow the same corporate rating table today. In November twenty twenty-three RBI had added twenty-five percentage points to their weights, and from April twenty twenty-five that add-on was rolled back. So any exam option still using the old extra twenty-five points is out of date.
> 1 C: card "N-B-F-Cs: same rating table · +25 points (Nov 2023, only where the rating weight < 100 %) reversed from 1 Apr 2025 · CICs 100 %" [F12] · 2 C: trap card "N-B-F-C add-on still applies ✗"

N018 · Now look at which rating agencies count. RBI accredits seven Indian agencies: Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, and INFOMERICS. And four international agencies: CareEdge Global, Fitch, Moody's, and Standard and Poor's.
> 1 S: two shelves "Indian (7): Acuité · Brickwork · CARE · CRISIL · ICRA · India Ratings · INFOMERICS" and "international (4): CareEdge Global · Fitch · Moody's · S&P" [F11]

N019 · Notice what they are accredited for: capital adequacy, meaning their ratings determine the bank's risk weights.
> 1 C: card "accredited for: capital adequacy · ratings → risk weights" [F11]

N020 · In July twenty twenty-four, the paper asked which agency was not an Indian one, hiding Standard and Poor's among CRISIL, CARE, and ICRA.
> 1 C: past-exam tag "Jul 2024 · not domestic: S&P"

N020b · And one older paper asked which Indian agency RBI does not accept. The answer then was Brickwork. That was only for a time. Today it is back on the list.
> 1 C: "Brickwork: not accepted for a time (asked December 2023) → today on the list ✓"

N021 · Quick check before we move on. An unrated company owes the banking system two hundred and fifty crore. What is its risk weight?
> 1 S: question card "unrated · ₹250 cr from banks · RW?" · H: 4 s

N022 · One hundred and fifty percent, because its banking-system exposure crosses two hundred crore. If you said one hundred, remember that two-hundred-crore cap for unrated borrowers. Next, a loan to a scheduled Indian bank holding its full conservation buffer: what weight?
> 1 S: answer "✓ 150 %" · H: 4 s

N023 · Twenty percent, set by that bank's own capital rather than a rating. Keep one plain line for this whole first tray: Centre zero, State guarantee twenty, Indian banks by capital, big unrated firms one hundred and fifty.
> 1 S: answer "✓ 20 %" · 2 M: lesson-map node 1 "by borrower: Govt 0 · State-guaranteed 20 · banks by capital · companies by rating · unrated big 150" · H: 1 s

## Chapter 2 · What kind of loan is it?

N024 · Now we move from big institutions to individuals and small firms, where the type of loan matters more than an external rating.
> 1 S: the rating ladder, figures hidden · H: 3 s

N026 · Start with regulatory retail, which carries seventy-five percent. A loan qualifies only if it passes four tests. First, the borrower is an individual or a small business with average turnover below fifty crore. Second, it is an ordinary product like a term loan, overdraft, or lease. Third, no single borrower exceeds zero point two percent of the bank's retail book. Fourth, no borrower owes more than seven and a half crore.
> 1 C: rule card "regulatory retail · 75 % · person or small business (turnover < ₹50 cr) · ordinary product · ≤ 0.2 % of the retail book · ≤ ₹7.5 cr each" [F13]

N027 · Personal loans are kept out of regulatory retail. Since November twenty twenty-three, consumer credit including personal loans carries one hundred and twenty-five percent, and credit card dues carry one hundred and fifty percent. Housing, education, and vehicle loans sit outside that consumer-credit hike. A personal loan against gold is included, though only on the portion the gold does not cover after its haircut, meaning its safety markdown.
> 1 C: card "consumer credit incl. personal loans · 125 % · credit cards · 150 % · not: housing, education, vehicle · gold personal loan: E* after gold (haircut 15 %) × 125 %" [F14] · 2 B: circle "125 · 150"

N028 · Next, housing loans to individuals. Two things decide the weight: the size of the loan, and the loan-to-value ratio, LTV, which is simply the share of the house's value that the loan funds.
> 1 S: a house with a bar "loan ÷ value = L-T-V" · 2 N: "L-T-V = total outstanding (incl. interest, charges) ÷ realisable value" [F15]

N029 · Keep the housing shortcut first: a home loan up to seventy-five lakh with LTV within eighty sits at thirty-five percent; only a small loan up to thirty lakh may go above eighty, up to ninety, at fifty percent, because loans above thirty lakh cannot go past eighty at all; and above seventy-five lakh the LTV ceiling is seventy-five, at fifty percent. In exact bands: up to thirty lakh, LTV up to eighty gets thirty-five percent, and above eighty up to ninety gets fifty; above thirty up to seventy-five lakh, LTV up to eighty gets thirty-five percent, never above eighty; above seventy-five lakh, LTV up to seventy-five gets fifty percent.
> 1 S: a table "≤ ₹30 lakh: L-T-V ≤ 80 → 35 % · 80–90 → 50 % | ₹30–75 lakh: ≤ 80 → 35 % | > ₹75 lakh: ≤ 75 → 50 %" [F15]

N029a · One date rule to keep clear. Housing loans sanctioned between October twenty twenty and March twenty twenty-three took thirty-five or fifty percent by LTV alone, regardless of loan size, and they keep that weight. A fresh loan sanctioned today follows the size table we just walked through.
> 1 C: card "16 Oct 2020 – 31 Mar 2023 sanctions: L-T-V ≤ 80 → 35 %, 80–90 → 50 %, any size · sanctioned from 1 Apr 2023 → the size table" · 2 C: trap card "'35 % for any size' for a new loan ✗" [F15]

N030 · Try one number. A housing loan of sixty lakh with an LTV of seventy-eight percent. What is its risk weight, and what is its risk-weighted amount?
> 1 S: try card "₹60 lakh · L-T-V 78 % · RW? · R-W-A?" · H: 10 s

N031 · Sixty lakh falls in the thirty-to-seventy-five lakh band, and seventy-eight percent is within eighty, so the weight is thirty-five percent. Sixty times zero point three five gives twenty-one lakh of risk-weighted assets.
> 1 S: the calculator "60 × 35 % = 21" · 2 S: answer box "35 % · R-W-A ₹21 lakh" [F15]

N032 · Now two property cousins. Commercial real estate, CRE, meaning property built or held for rent or resale profit, carries one hundred percent. Commercial real estate for residential housing projects carries seventy-five percent. A person's third house onward is also treated as commercial real estate. And since October twenty twenty-six, loans to real estate investment trusts, REITs, pooled trusts that own income-earning property, count as CRE at one hundred percent.
> 1 C: card "C-R-E 100 % · C-R-E residential housing 75 % · 3rd house onward → C-R-E · R-E-I-Ts 100 % (125 % if capital market) from 1 Oct 2026" [F15, F16]

N033 · Next, loans that have already turned bad, non-performing assets, or NPAs. Here the risk weight depends on how much specific provision the bank has already set aside, applied to the unsecured portion net of provisions. Provisions below twenty percent of the NPA: one hundred and fifty percent weight. At least twenty percent provided: one hundred percent. At least fifty percent provided: fifty percent.
> 1 C: rule card "N-P-A, net of provisions · provision < 20 % → 150 % · ≥ 20 % → 100 % · ≥ 50 % → 50 % · housing N-P-A: 100 · ≥ 20 % → 75 · ≥ 50 % → 50" [F17] · 2 B: arrow "more provided → less weight"

N034 · It can feel backwards that a bad loan needs less capital once it is provided for. The reason is simple: the expected loss is already absorbed inside the provision, so what remains on the net balance is a smaller, better-covered risk.
> 1 N: "provision already absorbs the loss" [F17]

N035 · Walk through an example. An unsecured NPA of ten crore with three crore provided. Three out of ten is thirty percent, which is at least twenty, so the weight is one hundred percent. The net balance is seven crore, and seven times one hundred percent gives seven crore of risk-weighted assets.
> 1 S: the calculator "3 ÷ 10 = 0.3 → 30 %" · 2 S: "10 − 3 = 7 · 7 × 100 % = 7" · 3 S: answer box "R-W-A ₹7 cr" [F17]

N035a · Home loans that turn bad are treated more gently, because the house still stands behind them. One hundred percent at first, seventy-five once provisions reach twenty percent, and fifty once they reach half.
> 1 C: two columns "Unsecured NPA: 150 · 100 · 50 | Home-loan NPA: 100 · 75 · 50" with the provision steps "below 20 % · 20 % · 50 %" [CA25 paras 63, 68]

N036 · Four smaller lines you will meet on the sheet. Alternative investment funds, privately pooled funds, carry one hundred and fifty percent. Capital market exposure, such as loans against shares or equity investments, carries one hundred and twenty-five percent, or the rating's weight if higher. Staff loans backed by retirement benefits or a house mortgage carry twenty percent, while other staff loans carry seventy-five. Anything else on the books takes one hundred percent.
> 1 C: card "AIFs 150 % · capital market 125 % or rating if higher · staff loans 20 % / 75 % · other assets 100 %" [F18]

N037 · Check two from this tray. First, an unsecured NPA with fifty-five percent already provided: what risk weight?
> 1 S: question card · H: 4 s

N038 · Fifty percent, because provisions have crossed fifty percent. Second, a working-capital loan of two crore to a small shop with twelve crore turnover, inside a well-spread retail book: what weight?
> 1 S: answer "✓ 50 %" · H: 5 s

N039 · Seventy-five percent, regulatory retail: small business under fifty crore turnover, ordinary product, well under seven and a half crore. Hold one line for this whole second tray: retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, and NPAs drop as provisions rise.
> 1 S: answer "✓ 75 %" · 2 M: lesson-map node 2 "by loan type: retail 75 · personal 125 · cards 150 · housing by size and L-T-V · C-R-E 100 · N-P-A by provision" · H: 1 s

## Chapter 3 · Items that never touch the balance sheet

N040 · Now step off the balance sheet, back to Godavari Steels' other two papers: a letter of credit and a bank guarantee.
> 1 S: the loan-type card, figures hidden · H: 3 s

N041 · No money has left the bank yet on either paper. Does that mean there is no risk to the bank's capital?
> 1 S: the LC and the guarantee from the file, set aside · H: 4 s

N042 · There is real risk, because if the customer defaults, the bank has to pay. Yet not every promise is equally likely to turn into a funded loan. So RBI uses a two-step funnel: first multiply the promise by a credit conversion factor, CCF, to turn it into a loan-like amount, and then apply the borrower's risk weight.
> 1 S: a funnel "C-C-F" turning a paper into a smaller coin pile [F3]

N043 · Write the formula cleanly: RWA equals amount, times CCF, times risk weight. Two multipliers. The most common slip in the exam is skipping the conversion factor and weighting the full face amount.
> 1 C: formula card "off-balance R-W-A = amount × C-C-F × risk weight" [F3] · 2 C: trap card "skip the C-C-F ✗"

N044 · Walk down the three conversion factors. First, one hundred percent for anything that acts like a loan in disguise: a financial guarantee backing someone's borrowing, an acceptance where the bank signs to pay a bill on its due date, a deferred payment guarantee covering instalments for equipment bought on credit, or a guarantee for tax or customs dues.
> 1 C: card "C-C-F 100 % · financial guarantees · acceptances · deferred payment guarantees · tax and customs guarantees" [F20]

N045 · Second, fifty percent for guarantees tied to completing a job: performance guarantees, bid bonds, earnest money for a tender, retention money held back until a contract finishes, and warranties.
> 1 C: card "C-C-F 50 % · performance · bid bond · earnest money · retention money · warranties" [F21]

N046 · Third, twenty percent for a short-term self-liquidating trade letter of credit backed by goods being shipped.
> 1 C: card "C-C-F 20 % · short-term trade L-C · goods as backing" [F22]

N047 · The trade letter of credit sits that low because the shipped goods themselves stand behind it, and it normally settles within weeks once the trade documents arrive.
> 1 N: "self-liquidating: the shipment pays it off" [F22]

N048 · Now look at the unused part of a sanctioned limit. Suppose a customer has a cash credit limit of fifty crore and has drawn thirty-five crore. The thirty-five is a funded loan already, and now we have to weigh the fifteen crore not yet drawn.
> 1 S: a C-C limit bar "₹50 cr · drawn ₹35 · undrawn ₹15" · H: 3 s

N049 · Because the borrower can draw that unused limit any day, it carries a conversion factor. Commitments up to one year take twenty percent; over one year take fifty percent. A limit the bank can cancel unconditionally at any time without notice takes zero percent. One sharp exception: for a large borrower with working-capital limits of one hundred and fifty crore or more from the banking system, the undrawn cash credit carries twenty percent anyway, cancellable or not.
> 1 C: rule card "undrawn: ≤ 1 year 20 % · > 1 year 50 % · cancellable any time 0 % · but ₹150 cr+ working-capital borrowers: 20 %" [F23] · 2 B: circle "₹150 cr"

N050 · Apply that to our fifty-crore cash credit. Cash credit is reviewed every year, so the undrawn fifteen crore takes twenty percent, zero point two, giving three crore of credit equivalent. If the borrower is rated single A at fifty percent, three times zero point five gives one and a half crore of risk-weighted assets.
> 1 S: the calculator "15 × 20 % = 3" · 2 S: "3 × 50 % = 1.5" · 3 S: answer box "R-W-A ₹1.5 cr" [F23, F8]

N051 · Your turn on the calculator. A performance guarantee of forty crore for an unrated company. Work out its risk-weighted assets.
> 1 S: try card "performance guarantee ₹40 cr · unrated · R-W-A?" · H: 10 s

N052 · Performance guarantee means a fifty percent conversion factor, so forty times zero point five is twenty crore. An unrated company takes one hundred percent weight, so twenty times one gives twenty crore of risk-weighted assets. If you got forty crore, check that you did not skip the conversion step.
> 1 S: the calculator "40 × 50 % = 20" · 2 S: "20 × 100 % = 20" · 3 S: answer box "R-W-A ₹20 cr" [F21, F8]

N053 · One update from July twenty twenty-six. When a bank issues an irrevocable payment commitment, which is a binding promise to a stock exchange's clearing house that the bank will pay for a client's share trades come what may, that counts as a financial guarantee with a hundred percent factor, and capital is held only on the capital-market portion at one hundred and twenty-five percent.
> 1 C: card "payment commitment to a clearing corporation · C-C-F 100 % · capital on the capital-market part at 125 % · from 1 Jul 2026" [F24]

N054 · And over-the-counter derivatives, such as forward contracts, use the current exposure method: today's positive market value plus an add-on for how much the value could move. The exam rarely goes past that name and those two parts.
> 1 C: card "derivatives: current exposure = positive market value + notional × add-on" [F25]

N055 · Quick check on the funnel. What is the conversion factor for a short-term trade letter of credit?
> 1 S: question card · H: 4 s

N056 · Twenty percent. And for an undrawn limit the bank can cancel any time, for a small borrower?
> 1 S: answer "✓ 20 %" · H: 4 s

N057 · Zero percent. Keep one clean line for off-balance-sheet items: off the books, multiply twice; financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty.
> 1 S: answer "✓ 0 %" · 2 M: lesson-map node 3 "off-balance: amount × C-C-F × RW · 100 financial · 50 performance, bid · 20 trade L-C · undrawn 20 / 50 / 0" · H: 1 s

## Chapter 4 · Collateral and guarantees that cut the weight

N058 · Notice one pair the exam keeps testing: financial guarantee at one hundred percent, versus performance guarantee and bid bond at fifty percent.
> 1 S: the C-C-F cards, figures hidden · H: 3 s

N060 · The conversion factor for a bid bond was asked in December twenty twenty-five and again in June twenty twenty-six. Keep financial guarantees at one hundred and job-linked guarantees at fifty cleanly apart.
> 1 C: past-exam tag "Dec 2025 · Jun 2026 · bid bond 50 %"

N061 · Now the third tray: security. Banks hold collateral on many loans, and under RBI rules only certain approved collateral cuts capital, and only after a haircut, which is a safety markdown in case the security's price falls before the bank can sell it.
> 1 S: the third tray "collateral"; a pair of scissors [F26]

N062 · RBI calls this credit risk mitigation, and Indian banks must use the comprehensive approach. It always works account by account, never across a whole portfolio at once.
> 1 C: card "credit risk mitigation · comprehensive approach · account by account" [F26]

N063 · Start with what counts as eligible financial collateral. Cash and the bank's own fixed deposits. Gold. Central and State Government securities. Kisan Vikas Patra and National Savings Certificates, once any lock-in period is over. The surrender value of a life insurance policy. Rated bonds of at least triple B minus. And mutual fund units with a daily net asset value, NAV, that invest only in these eligible assets.
> 1 S: a shelf of eligible items "cash, own FD · gold · Govt securities · KVP, NSC · policy surrender value · bonds ≥ BBB− · MF units (daily N-A-V)" [F27]

N064 · Now note what does not count for capital relief: land, buildings, machinery, and inventory stock. They still protect recovery in the branch, of course, yet they do not reduce credit risk capital. Equity shares are not on RBI's eligible list either.
> 1 C: trap card "land · building · machinery · stock · equity shares → not eligible for capital relief" [F27]

N065 · One more test on eligibility. A company pledges its own bonds as security for its own loan. Does that collateral count?
> 1 S: a company handing its own bond back to the bank · H: 4 s

N066 · No. If the company defaults, its own bonds lose value at the exact same moment. Any collateral whose value moves with the borrower's own credit health is ineligible.
> 1 C: rule card "collateral tied to the borrower (own or group securities) → not eligible" [F26] · 2 B: circle "moves with the borrower"

N067 · Now the full formula, in plain words. What we want is the loan amount left open after the security, and Basel calls it E star. Start with the loan. If the loan itself has a haircut, add it. Then take the security, and cut it down: first by its own haircut, then by the currency haircut, if there is one. Loan, minus the cut-down security. If the answer is below zero, take zero.
> 1 C: formula card "E* = max { 0, E × (1 + He) − C × (1 − Hc − Hfx) }" [F28]

N068 · Unpack the three haircuts simply. On an ordinary loan, the exposure haircut is zero, because a loan is not re-priced in the market every day like a traded bond. The collateral haircut cushions a drop in the security's price. And the currency haircut is eight percent whenever the loan and the collateral are in different currencies.
> 1 C: card "He = 0 for loans · Hc: collateral's price risk · Hfx = 8 % if currencies differ" [F28, F29]

N069 · How big is each haircut? Watch the table fill, one row at a time. Two flat ones first. Cash and the bank's own deposits lose nothing. Gold loses fifteen percent. Bonds are different, because a longer bond can fall more. So they get three maturity bands: up to one year, one to five years, and above five years. Now the Government securities row. Half a percent, then two percent, then four percent.
> 1 S: a haircut table "Govt 0.5 / 2 / 4 · AAA–AA 1 / 4 / 8 · A–BBB 2 / 6 / 12 · cash 0 · gold 15" [F29]

N069a · Corporate bonds use the same three bands, and you can build their rows from the Government one. For triple A and double A, just double it: one, four, and eight percent. For single A down to triple B, it is two, six, and twelve percent.
> 1 N: "Corporate bonds: same three bands"

N069b · And four kinds of security lose nothing at all: the bank's own deposits, National Savings Certificates, Kisan Vikas Patras, and the surrender value of a life policy.
> 1 C: haircut table adds a row "0 %: own deposits · NSC · KVP · policy surrender value" [F29]

N070 · Put this on your calculator. A loan of one hundred crore to a triple B company, secured by Government securities worth sixty crore with three years left. Find the exposure after mitigation and the risk-weighted assets. Stop the video here if you'd like to press the keys yourself.
> 1 S: try card "loan ₹100 cr · BBB · Govt securities ₹60 cr, 3 years · E*? · R-W-A?" · H: 12 s

N071 · Three years sits in the one-to-five year band, so the Government security haircut is two percent. Sixty times zero point zero two is one point two crore, leaving fifty-eight point eight crore of usable collateral. One hundred minus fifty-eight point eight leaves forty-one point two crore. Triple B carries one hundred percent weight, so risk-weighted assets drop from one hundred crore down to forty-one point two crore.
> 1 S: the calculator "60 × 2 % = 1.2 · 60 − 1.2 = 58.8" · 2 S: "100 − 58.8 = 41.2" · 3 S: answer box "E* ₹41.2 cr · R-W-A ₹41.2 cr" [F28, F29]

N072 · Now change just one detail: the sixty-crore collateral is a top-rated US dollar bond with three years left. Its own haircut is four percent, and because the loan is in rupees and the bond is in dollars, add the eight percent currency haircut for twelve percent in all. Sixty times zero point one two is seven point two, leaving fifty-two point eight crore. One hundred minus fifty-two point eight gives forty-seven point two crore of risk-weighted assets, six crore higher than with the rupee Government security. That eight percent currency haircut was tested in December twenty twenty-three and July twenty twenty-four.
> 1 S: the calculator "4 + 8 = 12 · 60 × 12 % = 7.2 · 60 − 7.2 = 52.8" · 2 S: "100 − 52.8 = 47.2" · 3 S: answer box "E* ₹47.2 cr · R-W-A ₹47.2 cr" [F28, F29] · 4 C: past-exam tag "Dec 2023 · Jul 2024 · currency haircut 8 %"

N073 · When a single loan has two kinds of collateral, trim each one by its own haircut and add them together. Say a fifty-crore loan to a single A company is backed by our own fixed deposit of ten crore and gold of twenty crore. The deposit has zero haircut, keeping the full ten crore. Twenty crore of gold loses fifteen percent, which is three crore, leaving seventeen crore. Ten plus seventeen is twenty-seven crore of cover, leaving twenty-three crore uncovered. At single A's fifty percent weight, half of twenty-three is eleven and a half crore of risk-weighted assets.
> 1 S: the calculator "20 × 15 % = 3 · 20 − 3 = 17 · 10 + 17 = 27" · 2 S: "50 − 27 = 23 · 23 × 50 % = 11.5" · 3 S: answer box "E* ₹23 cr · R-W-A ₹11.5 cr" [F28, F29]

N074 · Now guarantees as mitigation. A guarantee works by substitution: you swap the borrower's weight for the guarantor's weight on the guaranteed slice, while the uncovered slice keeps the borrower's weight. Naturally, that helps only when the guarantor carries a lower weight than the borrower.
> 1 C: rule card "guarantee: substitution · covered part → guarantor's weight · rest → borrower's weight · only a lower-weight guarantor helps" [F31]

N075 · Try a substitution sum. A fifty-crore loan to a double B company, which carries one hundred and fifty percent weight, with thirty crore guaranteed by a State Government. What are the risk-weighted assets? Take the time you need on the calculator, and pause me if it helps.
> 1 S: try card "₹50 cr · BB 150 % · ₹30 cr State-guaranteed · R-W-A?" · H: 12 s

N076 · Split the loan into two slices. The guaranteed thirty crore takes the State Government guarantee weight of twenty percent: thirty times zero point two is six crore. The uncovered twenty crore keeps double B's one hundred and fifty percent: twenty times one point five is thirty crore. Six plus thirty equals thirty-six crore, down from seventy-five crore without the guarantee.
> 1 S: the calculator "30 × 20 % = 6 · 50 − 30 = 20 · 20 × 150 % = 30 · 6 + 30 = 36" · 2 S: answer box "R-W-A ₹36 cr (₹75 cr unguaranteed)" [F31, F4]

N077 · Two guarantee rules the exam checks often: the guarantee must be direct, explicit, irrevocable, and unconditional, and once the loan becomes an NPA, the guarantee stops counting as mitigation. Keep one plain line for this third tray: eligible collateral cuts exposure after its haircut, plus eight percent for a currency mismatch; a guarantee simply swaps the weight.
> 1 C: card "direct · explicit · irrevocable · unconditional · loan turns N-P-A → no more relief" [F31]

N078 · One last thing. What if the guarantee ends before the loan does? This is called a maturity mismatch. First, two cases where the protection does not count at all: its original maturity was under one year, or it has three months or less left today.
> 1 C: card "protection ends before the loan = maturity mismatch · original maturity < 1 year → ignored · ≤ 3 months left → ignored" [F32]

N078a · In every other case, it counts in part. Three steps. Step one, take the years left on the guarantee, and take away zero point two five, which is three months. Step two, do the same with the years left on the loan, but never count the loan as more than five years. Step three, divide the first by the second, and multiply by the guarantee amount. That is the protection you may use.
> 1 C: formula card "maturity mismatch · ≤ 3 months left → ignored · original maturity < 1 year → ignored · Pa = P × (t − 0.25) ÷ (T − 0.25) · T ≤ 5" [F32]

N079 · Run one quick number on your calculator: a forty-crore guarantee with two years left, covering a loan with four years left. Shave zero point two five off both: two becomes one point seven five, and four becomes three point seven five. Multiply forty by one point seven five to get seventy, then divide seventy by three point seven five: about eighteen point six seven crore of protection counts.
> 1 S: the calculator "2 − 0.25 = 1.75 · 4 − 0.25 = 3.75" · 2 S: "40 × 1.75 = 70 · 70 ÷ 3.75 = 18.666…" · 3 S: answer box "Pa ≈ ₹18.67 cr" [F32]

N080 · Two recent updates from twenty twenty-five and twenty twenty-six to keep on one mental card. Under the Emergency Credit Line Guarantee Scheme, ECLGS, version five, from June twenty twenty-six, the risk weight is zero percent on seventy-five percent of the guaranteed portion. And a clearing-member bank's trade exposure to a qualifying central counterparty, a regulated clearing house that stands in the middle of market trades so neither party faces the other directly, carries two percent.
> 1 C: card "E-C-L-G-S 5.0 · 0 % on 75 % of the guaranteed part (16 Jun 2026) · qualifying central counterparty trade exposure · 2 %" [F6, F19]

N081 · And one quick future footnote to park in the margin and keep strictly separate from today's exam numbers. RBI has issued a revised standardised approach taking effect from April twenty twenty-seven: double A moves to twenty percent, triple B to seventy-five, and housing moves to LTV bands from twenty to forty percent.
> 1 C: card "issued, coming 1 Apr 2027: AA 20 · BBB 75 · housing by L-T-V 20–40 % · commitments 40 % (≤ 1 year: 30 % first 3 years) · cancellable 10 % (5 % first 3 years) · gold haircut 20 % · exams on rules to 31 Dec 2026 → today's table" [F33] · 2 C: trap card "new table as today's ✗"

N081a · Under that same April twenty twenty-seven framework, most undrawn commitments move to forty percent, starting at thirty for one-year limits in the first three years, and the gold haircut rises to twenty percent. Park that future list aside for now: for any exam up to December twenty twenty-six, and for Godavari Steels next, use only today's table.
> 1 N: "Under that same April twenty"

N082 · Quick eligibility check before our full branch case. Can equity shares reduce a loan's capital charge under RBI's rules?
> 1 S: question card · H: 4 s

N083 · No, equity shares are not on RBI's eligible collateral list. All three trays are now set, so let us bring back Godavari Steels.
> 1 S: answer "✓ no" · H: 3 s

## A branch case

N085 · Here is the full Godavari Steels file from the start of class. The company is rated single A, fifty percent weight. It has a term loan of one hundred crore backed by our own fixed deposit of thirty crore under lien, a short-term trade letter of credit of fifty crore, and a financial guarantee of twenty crore. Let us work it in three steps.
> 1 C: case card "Godavari Steels (illustrative) · rated A · term loan ₹100 cr, own FD ₹30 cr under lien · trade L-C ₹50 cr · financial guarantee ₹20 cr" · H: 1 s

N086 · Step one: work out the term loan's risk-weighted assets after the thirty-crore fixed deposit.
> 1 S: step card "1 · loan: E* → R-W-A" · H: 10 s

N087 · Our own rupee fixed deposit has zero haircut and zero currency mismatch. So one hundred minus thirty leaves seventy crore of net exposure. Multiply seventy by single A's fifty percent, zero point five, and you get thirty-five crore.
> 1 S: the calculator "100 − 30 = 70 · 70 × 50 % = 35" · 2 S: answer box "loan R-W-A ₹35 cr" [F28, F29, F8]

N088 · Step two: calculate the risk-weighted assets for the fifty-crore trade letter of credit and the twenty-crore financial guarantee. Work it on your own first; the pause button is yours.
> 1 S: step card "2 · L-C and guarantee: × C-C-F × RW" · H: 12 s

N089 · For the trade letter of credit, fifty times a twenty percent factor, zero point two, gives ten crore, and ten times fifty percent gives five crore. For the financial guarantee, twenty times a hundred percent factor gives twenty crore, and twenty times fifty percent gives ten crore.
> 1 S: the calculator "50 × 20 % = 10 · 10 × 50 % = 5" · 2 S: "20 × 100 % = 20 · 20 × 50 % = 10" · 3 S: answer box "L-C ₹5 cr · guarantee ₹10 cr" [F20, F22]

N090 · Step three: add all three to get Godavari Steels' total risk-weighted assets, then calculate the capital needed at nine percent and at eleven and a half percent with the buffer. Give the keys a go yourself before I go on.
> 1 S: step card "3 · total R-W-A · capital at 9 % · at 11.5 %" · H: 12 s

N091 · Thirty-five plus five plus ten equals fifty crore of total risk-weighted assets. At nine percent, fifty times zero point zero nine is four and a half crore. At eleven and a half percent, fifty times zero point one one five is five point seven five crore. That is the exact capital Godavari Steels uses.
> 1 S: the calculator "35 + 5 + 10 = 50 · 50 × 9 % = 4.5 · 50 × 11.5 % = 5.75" · 2 S: the scale settles · 3 S: answer box "R-W-A ₹50 cr · capital ₹4.5 cr (9 %) · ₹5.75 cr (11.5 %)"

N092 · Notice the two classic traps you just avoided: giving the trade letter of credit a hundred percent factor as if it were a financial guarantee, and deducting a haircut on the bank's own rupee deposit.
> 1 C: trap card "trade L-C at 100 % ✗ · haircut on own deposit ✗"

## Past-exam round

N093 · Now for a ten-question exam round built in the style of recent papers. Keep a rough tally as we go. Question one: a company has three external ratings, double A, single A, and triple B. What is its risk weight?
> 1 C: practice card "Past-exam round · 10" · 2 S: Q1, three ratings "AA · A · BBB" · H: 8 s

N094 · Fifty percent. The three weights are thirty, fifty, and one hundred, and with three ratings you take the second lowest. Next, question two: for what purpose has RBI accredited external credit rating agencies?
> 1 S: ✓ Q1 "30 · 50 · 100 → second lowest = 50 %" · 2 S: Q2 · H: 6 s

N095 · For capital adequacy, so their ratings determine risk weights. Next, question three: what is the credit conversion factor for a deferred payment guarantee?
> 1 S: ✓ Q2 "capital adequacy: ratings set risk weights" · 2 S: Q3 · H: 6 s

N096 · One hundred percent, because it acts as a financial guarantee. Next, question four: a housing loan of twenty-five lakh with an LTV of eighty-five percent. What is its risk weight?
> 1 S: ✓ Q3 "100 %" · 2 S: Q4 · H: 8 s

N097 · Fifty percent, because for loans up to thirty lakh, LTV above eighty up to ninety takes fifty percent. Next, question five: a borrower has working-capital limits of two hundred crore from the banking system. What is the conversion factor on the undrawn part of its cash credit, even if the bank can cancel it any time?
> 1 S: ✓ Q4 "50 %" · 2 S: Q5 "₹200 cr working-capital limits · undrawn CC, cancellable" · H: 7 s

N098 · Twenty percent. Once working-capital limits reach one hundred and fifty crore, undrawn cash credit takes twenty percent whether cancellable or not. Next, question six: a retail loan of eighty lakh that meets all four regulatory retail tests. What are its risk-weighted assets?
> 1 S: ✓ Q5 "20 % (₹150 cr+ borrowers)" · 2 S: Q6 · H: 10 s

N099 · Sixty lakh, from eighty times zero point seven five. Next, question seven: what is the risk weight on a clearing-member bank's trade exposure to a qualifying central counterparty?
> 1 S: ✓ Q6 "80 × 75 % = 60" · 2 S: Q7 · H: 6 s

N100 · Two percent. Question eight: a bank holds corporate loans of one hundred and twenty lakh at one hundred percent, housing loans of eighty lakh at fifty percent, and Government securities of fifty lakh at zero percent. What are the total risk-weighted assets?
> 1 S: ✓ Q7 "2 %" · 2 S: Q8 · H: 12 s

N101 · One hundred and twenty, plus forty, plus zero: one hundred and sixty lakh. Question nine, with three statements. One: on a plain loan, the haircut on the exposure is zero. Two: a currency mismatch between loan and security adds eight percent. Three: a guarantee that was only ever nine months long still counts, scaled down. Which are correct?
> 1 S: ✓ Q8 "120 + 40 + 0 = 160" · 2 S: Q9 three statements · H: 8 s [F29, F32]

N101a · One and two only; protection that was under a year from the start does not count. Last, question ten, a sum to type. An unrated company, whose bank loans together are eighty crore, has a term loan of fifty crore with four years left. Its security is thirty crore of Government bonds with two years left. What are the risk-weighted assets of that loan?
> 1 S: ✓ Q9 "1 and 2" · 2 C: Q10 "loan 50 · 4 y · G-sec 30 · 2 y · unrated" · H: 30 s [F29, F32]

N101b · Thirty-six point two eight crore. Two years falls in the middle band, so two percent comes off the thirty: twenty-nine point four. Then the time: multiply by one point seven five, divide by three point seven five, and thirteen point seven two is left. Fifty minus that is thirty-six point two eight, at one hundred percent. Check your score; any miss points straight to the tray worth revising: borrower weights, conversion factors, or collateral haircuts.
> 1 C: keys "30 × 2 ÷ 100 = 0.6 → 29.4 · 29.4 × 1.75 ÷ 3.75 = 13.72 · 50 − 13.72 = 36.28" · 2 N: "each miss → weights, conversion or collateral → replay that part" [F29, F32]

## Putting it on the scale

N102 · Let's rebuild the scale from memory. Say each line before I say it. First, the borrower weights?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N103 · Centre zero, State guarantee twenty, Indian banks by their capital, companies by rating, big unrated firms one hundred and fifty. Second, the loan types?
> 1 M: node 1 fills · H: 4 s

N104 · Retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, housing by size and LTV, and NPAs drop as provisions rise. Third, promises off the books?
> 1 M: node 2 fills · H: 4 s

N105 · Multiply twice: financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty. And fourth, security?
> 1 M: node 3 fills · H: 4 s

N106 · And fourth, security: eligible collateral cuts exposure after its haircut, plus eight percent for a currency mismatch; a guarantee simply swaps the weight.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 4 adds "credit RWA"

## Close

N107 · With those four lines, you can weigh any corporate file like Godavari Steels from top to bottom and compute its capital charge cleanly.
> 1 C: "you can now" list "weights by borrower and type · C-C-F · collateral and haircuts · guarantees · one customer's capital" (B3.7, B3.8, D2.2)

N108 · One thought to carry into next class. Suppose your bank's trading desk holds one hundred crore of Government of India bonds held for trading. Their credit risk weight is zero. Think about whether that means they need no capital at all, and what happens to their market value if interest rates rise.
> 1 S: homework card "₹100 cr G-secs in HFT · credit RW 0 % → no capital at all? · rates rise → price?" · 2 N: "answers next class"

N109 · Next class we move into market risk: bonds and currency positions whose price can move against the bank in a single day, and how RBI turns that movement into a capital charge.
> 1 S: a bond price chart dipping; a currency board

N110 · That is one full customer file weighed, line by line. Put the calculator down for tonight; next time on OfficerOS, we open the bank's trading book.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3, 4 and 5 lit
