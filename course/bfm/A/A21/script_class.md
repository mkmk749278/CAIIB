# A21 · "Who sets the rules: RBI, FEMA, AD categories, FEDAI" · CLASS EDITION (script c5, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c5 locked (2026-12-13, batch 5)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch5.md`), every edit checked; content review `course/bfm/_batches/review_batch5.md` 0 H / 0 M / 3 L, fixed (N072 asks its question; Claude moved Gemini's inline holds into the cues, checks hold 8 s). Previous version kept as `script_class_c4.md`. Earlier: **c4 (2026-12-06): FEDAI Rule 4.6 added (Vostro-to-Vostro Form A3: 5 working days, ₹1,000 a day, ₹10,000 cap on late claims; N088f–j, one sum); N085 folded into N084 for time; voice page rebuilt, 2 parts 8,374 · 4,703 chars (artifact below is still c3: re-publish); `c4_changes.md`.** Before: **c3 LOCKED (2026-12-06)**: review c1 (ADOPT WITH FIXES) → c2 author pass → re-review c2 (ADOPT WITH FIXES, 0 H, 1 M, 5 L) → c3 applies all six; the reviewer cleared c3 to lock without another round. Voice page: `voice_page_class.html` (2 parts: 8,374 · 4,100 chars) https://claude.ai/artifact/H5RFFdcYiH6FaT6ChtWZpK
- **pq5 (2026-12-14) LOCKED: past-question pass, batch 5** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq5.md` 0 H / 7 M / 12 L fixed).
* Plan: course/bfm/A/plans_A.md §A21 (v3 depth pass; all 6 v3 additions covered; technology moved to A22). Course order v4: A20 → A21 → A22.
* Syllabus: A1.6 (RBI / FEDAI guidelines — with A01, A03, A06), A8.2 (RBI: role and exchange control regulations in India), A8.3 (FEMA 1999), A8.4 (Role of FEDAI and FEDAI rules).
* Facts: A21_fact_sheet, rows cited as [F1]–[F45]. Sums: A21_numericals (verified two independent ways in Python Decimal). Practice: A21_practice.
* Rule version (opening card): "FEMA, 1999 (Act 42 of 1999) · Income-tax Act, 2025 (s. 6, eff. 1 Apr 2026) · Foreign Exchange (Compounding Proceedings) Rules, 2024 & RBI MD Compounding (Updated 23 Oct 2026) · FEM (Authorised Persons) Regulations, 2026 (FEMA 401/2026-RB, eff. 6 May 2026) · RBI MD Money Changing Activities (Updated 29 Sep 2026) · FEDAI Rules 10th Edition (Updated 20 Aug 2026) & RBI SRO Recognition (14 Jan 2026) · BIS, ICC, SWIFT, World Bank · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md, A19b, A19c): greeting "Good evening, everyone. Tonight we leave the counter and meet the referees who write its rules."; goodbye "Every referee now has a clear job on your map. Give the notebook a rest tonight, and I will see you next class."
* Story: Mr. Ramesh (illustrative) is flying from Bengaluru to Singapore for a conference. Three counters offer him US dollars: an airport money-changer, his local Bengaluru bank branch, and his neighbourhood travel agent. Who allowed each counter, and which one is breaking the law? All names and amounts are illustrative.
* Holds: questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "FEMA" as "FAY-ma"; "FERA" as "FAY-ra"; "F-E-D-A-I" or "FED-eye"; "F-B-I-L"; "R-B-I"; "E-D"; "A-D Category One / Two / Three"; "F-F-M-C"; "F-x-C"; "P-R-A-V-A-A-H"; "O-D-I"; "U-I-N"; "A-P-R"; "F-L-A"; "B-I-S"; "B-C-B-S"; "I-C-C"; "SWIFT" as a word; "Section ten, sub-section five" on first use, then "ten-five".
* Not in this video: Overseas Direct Investment limits and forms (taught in the LRS capital lesson); detailed FEDAI forex arithmetic and cancellation sums (earlier in Module A); LRS schedules and TCS (earlier in Module A); FDI pledge, FIRMS/SMF forms, and LSF (earlier in Module A); IFSC, GIFT City, and IBUs (last class); international banking technology and blockchain (next class); dealing room organisation (Module C).
* Length (c4): 1998 spoken words in 113 lines (0 over 25 words) + 89 s of holds ≈ 14.8 min at 150 wpm. (c3: 1900 words, 83 s, 14.0 min.) Chapters: warm-up · opening · Ch 1 RBI & FEMA · Ch 2 Authorised Persons 2026 · Ch 3 FEDAI & international bodies · close.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: five referees standing around the forex counter (RBI, Central Government, Authorised Persons, FEDAI, Global Bodies) with a 1939–2000 timeline ribbon underneath.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 11 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Mr Ramesh in Bengaluru needs US dollars for a conference in Singapore, and three counters offer them: an airport money-changer, his bank branch, and his neighbourhood travel agent. Tonight we leave the counter and meet the referees who write its rules.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Who Sets the Rules"

N001a · Your homework from the GIFT City class first: the reserve at three per cent on six point two million dollars of individual deposits?
> 1 N: "Your homework from the GIFT" · H: 5 s


N002 · One hundred eighty-six thousand dollars: three per cent of six point two million. And from the same class: who regulates an IBU inside GIFT City?
> 1 S: recall card "Last class: Who regulates IBUs at GIFT City?" · H: 3 s


N003 · IFSCA regulates it, not RBI, and under FEMA an IBU is treated as a non-resident.
> 1 N: "IBU regulator = IFSCA (since 2020) · non-resident under FEMA ✓"


N004 · One more from a couple of classes back: within how many days must an Indian company allot FDI shares?
> 1 S: recall card "Earlier recall: FDI share allotment deadline?" · H: 3 s


N005 · Sixty days from receiving the money, with fifteen more days to refund if shares are not allotted.
> 1 N: "FDI allotment: 60 days (+ 15 days refund) ✓"


N007 · By the end, you will place every forex referee without guessing.
> 1 S: five referees standing around the forex counter: "RBI · Govt · APs · FEDAI · Global Bodies"

## Opening

N008 · Put Mr Ramesh's day on the board: Bengaluru, US dollars for a conference in Singapore next week.
> 1 S: Bengaluru street scene; card "Mr. Ramesh · Singapore trip (illustrative)"


N009 · Three counters offer him dollars: an airport money-changer, his bank branch, and his neighbourhood travel agent.
> 1 S: three counters side by side: "Airport Money-Changer · Bank Branch · Travel Agent"


N010 · Who allowed these counters to sell dollars, and which one might be breaking the law? Keep your answer.
> 1 C: split card "A: All three allowed | B: Only RBI-authorised counters" · H: 4 s


## Chapter 1 · RBI, Exchange Control History, FEMA Structure & Compounding

N012 · First referee: the Reserve Bank of India and Parliament's law, FEMA, nineteen ninety-nine.
> 1 S: Referee 1 & 2 glow "RBI + Central Government (FEMA 1999)" · M: Referees → RBI & FEMA


N013 · Exchange control in India began after independence in nineteen forty-seven? It's older than that.
> 1 C: misconception card "Exchange control began in 1947?" · H: 3 s


N014 · Actually, exchange control started earlier, on three September nineteen thirty-nine, under the wartime Defence of India Rules.
> 1 B: strike "1947?" · 2 N: "3 Sep 1939 · Defence of India Rules (wartime)" [F1] · 3 S: timeline ribbon starts at "1939"


N016 · Statutory backing arrived with FERA, the Foreign Exchange Regulation Act, nineteen forty-seven, then the strict FERA nineteen seventy-three, a criminal law, from one January nineteen seventy-four.
> 1 N: "1947: FERA 1947 → 1 Jan 1974: FERA 1973 (conserve forex; criminal)" [F2, F3] · 2 G: "conserve · criminal" on timeline


N018 · Then came FEMA nineteen ninety-nine, enacted twenty-nine December nineteen ninety-nine and effective from one June two thousand.
> 1 N: "1 Jun 2000: FEMA 1999 (civil law · facilitate trade)" [F4]


N019 · Quick check: what shifted from FERA to FEMA? Conservation or facilitation, criminal or civil?
> 1 C: compare card "FERA 1973 vs FEMA 1999" · H: 3 s


N020 · FEMA is a civil law built to facilitate external trade and develop an orderly forex market.
> 1 N: "FEMA = civil law · facilitate external trade & forex market ✓" [F4]


N021 · Reflecting that shift, RBI renamed its Exchange Control Department to Foreign Exchange Department on thirty-one January two thousand four.
> 1 N: "31 Jan 2004: ECD → Foreign Exchange Department (FED)" [F5]

N021a · Today RBI runs exchange control through its Regulations, Master Directions and circulars to banks.
> 1 N: "RBI today: Regulations · Master Directions · A.P. (DIR) circulars" [F43]


N021b · It also manages India's forex reserves and steps into the market to curb wild swings in the rupee.
> 1 N: "RBI: manages reserves · curbs excess rupee volatility" [F43]


N022 · FEMA's scope: all of India, plus overseas branches controlled by Indian residents.
> 1 S: FEMA Structure Card (5 blocks) · 2 N: "s. 1(2)–(3): Whole of India + overseas PRI branches" [F6]


N023 · Notice residency too: FEMA checks over one hundred eighty-two days in the preceding year plus intention.
> 1 N: "s. 2(v): >182 days in preceding FY + intention test" [F8]


N024 · Do not mix this with the Income-tax Act twenty twenty-five, effective one April twenty twenty-six.
> 1 C: trap card "FEMA (preceding FY + intention) vs Income-tax Act 2025 (current tax year, 60/120d, RNOR, POEM)" [F9]


N026 · Sections three to eight cover dealing, holding, current and capital accounts, and exports.
> 1 N: "ss. 3–8: Dealing (3) · Holding (4) · Current (5) · Capital (6) · Exports (7–8)" [F10]


N027 · Remember section six's split: RBI regulates debt capital instruments, while the Central Government regulates non-debt equity instruments.
> 1 B: box "s. 6(2) RBI = debt | s. 6(2A) Govt = non-debt" [F10]


N028 · Sections ten to twelve cover Authorised Persons: RBI licenses them, issues directions, and inspects their books.
> 1 N: "ss. 10–12: AP licence (10) · Directions & AP fine (11) · Inspection (12)" [F11]

N028a · Two duties sit on every Authorised Person. Section ten, sub-section four: follow RBI's directions and never step outside its authorisation. Section ten, sub-section five: before a customer's deal, take a declaration that it will not break FEMA. If the customer won't give it, the bank refuses in writing and, if it suspects a breach, reports to RBI.
> 1 N: 's. 10(4): follow RBI directions, stay inside authorisation · s. 10(5): customer declaration → refuse in writing + report' [F11]

N028b · December twenty twenty-three asked about exactly these compliance duties of AD Category-One banks. Keep the order clear: the bank's authorisation comes first. A customer's declaration never lets a bank do a deal outside it.
> 1 N: 'Asked Dec 2023: AD Cat-I compliance' · 2 C: trap card 'declaration ≠ permission to go outside authorisation' [F11]


N029 · Under section eleven, sub-section three, RBI can fine a non-compliant Authorised Person ten thousand rupees plus two thousand daily.
> 1 N: "s. 11(3) AP penalty: up to ₹10,000 + ₹2,000/day" [F11]

N029a · The same fine applies if it fails to file a return, such as the daily LRS return or the ECB Two form.
> 1 C: card "LRS daily return (next working day) · ECB 2 within 7 days of month-end, only in a month with a drawdown or repayment · ODI APR by 31 Dec (filed by the investor)" [F11]


N030 · Sections thirteen to fifteen cover penalties and compounding, while sections thirty-six to thirty-seven-A empower the Enforcement Directorate.
> 1 N: "ss. 13–15: Penalties & Compounding · ss. 36–37A: ED & asset seizure" [F12, F13]


N031 · Under section thirteen, sub-section one, maximum penalty is three times a quantifiable sum, or two lakh rupees otherwise.
> 1 N: "s. 13(1): up to 3× quantifiable OR ₹2L + ₹5,000/day" [F12]


N032 · Continuing contraventions add five thousand rupees per day, and undisclosed foreign assets under thirteen-one-A carry up to five years' prison.
> 1 N: "s. 13(1A)–(1C): undisclosed foreign assets → up to 5 yrs prison" [F12]


N033 · A penalty unpaid for ninety days invites civil imprisonment under section fourteen.
> 1 N: "s. 14: 90d unpaid → civil prison" [F12, F13]


N034 · Who makes FEMA Rules and who makes Regulations? Say both section numbers.
> 1 S: split card "s. 46 Rules = ? | s. 47 Regulations = ?" · H: 4 s


N035 · Section forty-six gives the Central Government power to make Rules; section forty-seven gives RBI power to make Regulations.
> 1 N: "s. 46 Central Govt = Rules · s. 47 RBI = Regulations ✓" [F13] · H: 3 s


N036 · Now compounding under the twenty twenty-four Rules and RBI's October twenty twenty-six Master Direction.
> 1 S: Compounding card "Rules 2024 + MD Oct 2026" [F14]


N037 · Application fee is ten thousand rupees plus eighteen percent GST, filed physically or on RBI's online applications portal, PRAVAAH.
> 1 N: "Fee: ₹10,000 + 18% GST · PRAVAAH or physical" [F14]


N038 · Authorities must pass the order within one hundred eighty days, and the applicant must pay within fifteen days.
> 1 N: "Order ≤ 180 days · Payment ≤ 15 days" [F14]


N039 · RBI compounds all contraventions except section three-a, unauthorised forex dealing, with raised ceilings: AGM sixty lakh, DGM two point five crore.
> 1 N: "RBI ceilings: AGM ≤₹60L · DGM ≤₹2.5Cr · GM ≤₹5Cr · CGM >₹5Cr" [F15]


N040 · GM covers up to five crore, CGM above five crore, while the Enforcement Directorate compounds section three-a cases.
> 1 N: "s. 3(a) compounding → ED only (DD ≤₹5L to Dir+SD ≥₹1Cr)" [F15]


N041 · Watch one big trap: some notes claim every compounding penalty is capped at two lakh rupees.
> 1 C: trap card "Wrong: flat ₹2L cap on all compounding | Right: 300% cap" [F16]


N042 · False. The ceiling is three hundred percent of the sum involved. The two-lakh cap is only an optional relief for some late-reporting cases.
> 1 B: strike "flat ₹2L cap" · 2 N: "Cap = 300% · ₹2 L per regulation, discretionary, reporting delays" [F16]


N043 · Not compoundable: a repeat within three years, an unquantifiable amount, a section thirty-seven-A case, or suspected money laundering.
> 1 N: "Non-compoundable: repeat <3 yrs · s. 37A · unquantifiable · AML" [F16]


N048 · Three quick ones on the history. One: what exact year did exchange control begin in India?
> 1 S: Pause Check 1 card (Q1–Q3) · H: 3 s


N049 · Two: who makes FEMA Regulations, and under which section? Three: who compounds a section three-a contravention?
> 1 C: "Q1 Year? | Q2 Regulations section? | Q3 s. 3(a) compounding?" · H: 4 s


N050 · Answers: nineteen thirty-nine under Defence of India Rules; RBI under section forty-seven; Enforcement Directorate for section three-a.
> 1 N: "1: 1939 ✓ · 2: RBI, s. 47 ✓ · 3: ED ✓" [F1, F13, F15]


N051 · Take this rule with you: thirty-nine wartime, seventy-three criminal, ninety-nine civil; Government makes rules, RBI writes regulations.
> 1 B: box "FEMA = civil · s. 46 Govt Rules · s. 47 RBI Regs"

## Chapter 2 · Authorised Persons under the 2026 Regulations & Money Changing

N052 · Who actually gets licensed to deal in forex? And which FEMA section empowers RBI to license them?
> 1 S: Referee 3 glows "Authorised Persons (2026)" · H: 3 s


N053 · Section ten, sub-section one. Now let us look at RBI's new Authorised Persons Regulations from six May twenty twenty-six.
> 1 N: "FEMA s. 10(1) → FEM (Authorised Persons) Regs, 2026 (eff. 6 May 2026)" [F11, F19]


N054 · Older books put regional rural and co-operative banks under AD Two, with no trade and short licences. That is history now.
> 1 C: trap card "2006 AD-II list ✗ · 2026 eligibility ✓ · no trade ✗ · 1–5 yr renewal ✗" [F22, F25, F44]


N055 · From six May twenty twenty-six, fresh authorisations via PRAVAAH come in three categories, and stay valid until revoked or surrendered.
> 1 B: strike "1–5 yr renewal" · 2 N: "Valid until revoked or surrendered · 3 fresh categories via PRAVAAH" [F19, F25] · M: Referees → AD categories


N056 · No fresh money-changer licences, but existing Full-Fledged Money Changers, FFMCs, stay as a fourth category and can renew.
> 1 N: "No fresh FFMC licences · existing FFMCs renewable" [F19, F24]


N057 · Let us walk the four categories. AD Category-One is an RBI-licensed bank handling all permissible current and capital transactions.
> 1 N: "AD Cat-I: RBI-licensed bank → all permissible current & capital" [F20]

N057a · The AD categories came up in July twenty twenty-four, and December twenty twenty-four asked what an AD Category-One bank needs to become a trading and clearing member on an exchange's currency segment.
> 1 N: 'Asked: AD categories Jul 2024 · exchange membership Dec 2024'

N057b · Four things: net worth of at least five hundred crore rupees, the minimum prescribed capital, net NPA of three per cent or less, and a net profit in each of the last three years. Older lists say CRAR of ten per cent; today's text asks for the minimum prescribed capital, buffer included.
> 1 C: card 'Exchange TCM: NW ≥ ₹500 cr · minimum prescribed capital (incl. CCB) · net NPA ≤ 3% · profit 3 yrs' · 2 C: trap card 'OLD wording: CRAR 10%' [C08 fact sheet, para 64]


N058 · AD Category-Two covers banks, NBFCs, or two-year FFMCs and Forex Correspondents averaging fifty crore annual forex turnover.
> 1 N: "AD Cat-II: min net worth ₹10 Cr · ₹50 Cr turnover (2 yrs)" [F21]


N059 · AD Two also needs a positive net worth of ten crore rupees.
> 1 G: "₹10 Cr net worth · ₹50 Cr turnover" [F21]


N060 · Here is the big exam update: write this down. AD Category-Two can now handle trade transactions up to twenty-five lakh rupees.
> 1 B: circle "AD Cat-II: trade ≤ ₹25 lakh/txn" · 2 N: "AD Cat-II: non-trade CA (excl. gift/donation) + trade ≤ ₹25L/txn" [F22]


N061 · For non-trade current account transactions, AD Category-Two can handle every permissible item except gifts and donations.
> 1 G: "except gift and donation" [F22]


N062 · AD Category-Three needs two crore net worth and handles forex incidental to its business or innovative forex products.
> 1 N: "AD Cat-III: min net worth ₹2 Cr · incidental/innovative forex" [F23]


N063 · Existing FFMCs renew with twenty-five lakh net worth, or fifty lakh with many branches, and must reach ten crore turnover.
> 1 N: "Existing FFMC: ₹25L single / ₹50L multi · ₹10 Cr turnover · travel FX & MTSS" [F24]


N064 · Now look at money-changing franchisees. From six May twenty twenty-six, no fresh franchisees are permitted.
> 1 C: status card "Issued, in progress: Franchisee wind-down by 6 May 2028" [F26]


N065 · Existing franchisees must wind down within two years, by six May twenty twenty-eight, replaced by Forex Correspondents.
> 1 N: "No fresh franchisees · wind down ≤ 2 yrs (6 May 2028)" [F26]


N066 · Only AD One or Two can appoint Forex Correspondents, as their agents, and they can both buy and sell travel forex.
> 1 N: "FxC: appointed by AD-I/II (not FFMC) · buy & sell travel FX + MTSS" [F27]


N067 · Old franchisees could only buy forex, not sell it; Forex Correspondents can do both, recorded in the principal's books.
> 1 C: compare card "Old Franchisee (buy only) vs FxC (buy & sell)" [F26, F27] · H: 3 s


N068 · Let us run three quick sums on our basic calculator. Worked example: a firm contravenes FEMA by forty lakh rupees.
> 1 S: Calculator panel "Worked Q1: FEMA s. 13(1) max penalty (illustrative)"


N069 · The breach continues for ten extra days. Press forty lakh times three equals one crore twenty lakh rupees.
> 1 N: "4000000 × 3 = ₹1,20,00,000" [F12]


N070 · Then ten times five thousand equals fifty thousand. Add them: one crore twenty lakh fifty thousand rupees maximum penalty.
> 1 N: "10 × 5000 = ₹50,000 → Total = ₹1,20,50,000" [F12]


N071 · Common mistake: applying the two-lakh cap instead of three times when the amount is clearly quantifiable.
> 1 C: error card "Trap: ₹2L applies ONLY when amount is NOT quantifiable" [F12]


N072 · Try another: an Authorised Person ignores an RBI direction for fifteen extra days under section eleven, sub-section three. What is the maximum penalty?
> 1 S: Calculator panel "Faded Q2: s. 11(3) AP penalty (15 extra days)" · H: 8 s


N073 · Key fifteen times two thousand equals thirty thousand, plus ten thousand fixed equals forty thousand rupees maximum.
> 1 N: "15 × 2000 = 30000 + 10000 = ₹40,000 ✓" [F11]


N074 · Your turn, fifteen seconds. A three-year-old FFMC turned over forty-four and fifty-eight crore in the last two financial years. AD Two?
> 1 S: "Your Turn Q3: previous two FYs ₹44 Cr, ₹58 Cr → AD-II eligible?" · H: 15 s


N075 · Forty-four plus fifty-eight equals one hundred two; divided by two is fifty-one crore, above fifty crore, so yes if net worth hits ten crore.
> 1 N: "(44 + 58) ÷ 2 = ₹51 Cr ≥ ₹50 Cr → Eligible (with ₹10 Cr net worth) ✓" [F21]


N076 · The licence ladder, tested. One: what is AD Category-Two's per-transaction trade limit?
> 1 S: Pause Check 2 card (Q1–Q3) · H: 3 s


N077 · Two: can an FFMC appoint a Forex Correspondent? Three: by when must existing franchisees wind down?
> 1 C: "Q1 AD-II trade cap? | Q2 FFMC appoint FxC? | Q3 Franchisee end?" · H: 4 s


N078 · Answers: twenty-five lakh rupees; no, only AD One or Two can; six May twenty twenty-eight.
> 1 N: "1: ₹25 lakh ✓ · 2: No, only AD-I/II ✓ · 3: 6 May 2028 ✓" [F22, F26, F27]


N079 · What twenty twenty-six changed, in one line: perpetual licences in three AD lanes; AD Two trades up to twenty-five lakh, correspondents replace franchisees.
> 1 B: box "2026 AP Regs: Open-ended · AD-II ₹25L trade · FxCs replace franchisees"

## Chapter 3 · FEDAI, Month-End Revaluation & International Bodies

N080 · Now FEDAI and the global referees. Warm-up: which FEMA section lets RBI inspect an Authorised Person's books?
> 1 S: Referee 4 & 5 glow "FEDAI & International Bodies" · H: 3 s


N081 · Section twelve. Keep that in mind because many bankers confuse FEDAI with a banking supervisor.
> 1 N: "RBI inspects under FEMA s. 12 ✓" [F11] · M: Referees → FEDAI


N082 · FEDAI, the Foreign Exchange Dealers' Association of India, began in nineteen fifty-eight as an association of banks dealing in forex; today it is a not-for-profit company.
> 1 N: "FEDAI: 1958 association · now a not-for-profit company · members: ADs" [F29]

N082a · The full form of FEDAI was itself a June twenty twenty-three question. Expect it next to the roles it does not have: bank supervisor, or the daily reference rate, which is FBIL's.
> 1 N: 'Asked Jun 2023: FEDAI full form' · 2 C: trap card 'FEDAI ≠ supervisor · daily reference rate = FBIL' [F32, F34]


N083 · On fourteen January twenty twenty-six, RBI recognised FEDAI as the self-regulatory body for all Authorised Dealers.
> 1 N: "14 Jan 2026: RBI recognised FEDAI as SRO for all ADs" [F29]


N084 · Even as an SRO, FEDAI supervises no bank; RBI does. And ICC India represents India at the International Chamber of Commerce.
> 1 C: trap card "FEDAI ≠ Supervisor (RBI does) · FEDAI ≠ India at ICC (ICC India / FICCI does)" [F32] · 2 B: underline "RBI supervises · ICC India represents at ICC" (c4: N085 folded into N084 for time)


N086 · So what does FEDAI do? Five jobs: forex rules, month-end revaluation rates, voice broker accreditation, staff training, and advising RBI.
> 1 N: "FEDAI 5 jobs: Rules · Revaluation · Voice brokers · Training · Advise RBI" [F31]

N086a · Members follow FEDAI's Code of Conduct, and each April confirm their dealers signed it; FEDAI also lists banks under the global FX Code.
> 1 N: "FEDAI Code of Conduct: dealers sign · member confirms each April · public FX Global Code register" [F42]


N087 · Its tenth edition, updated twenty August twenty twenty-six, has five general guidelines and eight rules, and lets banks set their own charges.
> 1 N: "FEDAI Rules 10th Ed (20 Aug 2026): 5 guidelines · 8 Rules · banks set charges" [F33]


N088 · Key rules: hours nine to five, overdue forwards cancelled within three working days, inward remittances credited within two working days.
> 1 N: "Hours 9–5 · Overdue cancel ≤3 wd · Inward credit ≤2 wd" [F33, F39]


N088a · Credit late, and the bank pays the savings rate plus two percent.
> 1 G: "late credit → SB rate + 2%" [F39]


N088b · Rule seven: dealers use only brokers accredited by FEDAI or platforms authorised by RBI, never dealing with a broker as principal.
> 1 N: "Rule 7: FEDAI-accredited voice brokers · RBI-authorised platforms · no broker as principal" [F40]


N088c · Every deal confirmation carries the clause subject to FEDAI rules.
> 1 G: "Subject to the Rules & Regulations of FEDAI" [F40]


N088d · Rule eight: a bank that delivers interbank funds late pays two percent over that currency's overnight benchmark, such as SOFR, the Secured Overnight Financing Rate for US dollars.
> 1 N: "Rule 8: late interbank delivery → overnight ARR + 2%" · 2 C: trap card "Old benchmarks (Barclays base, Citibank prime) ✗ · overnight ARRs ✓" [F41]


N088e · Some notes say remittances up to ten thousand dollars must be converted at once. Today each bank sets that amount in its own policy.
> 1 C: trap card "USD 10,000 auto-conversion ✗ · each bank's uniform policy ✓" [F39]


N088f · Rule four point six: when funds move between Vostro accounts at two banks in India, the remitting bank sends Form A-three separately.
> 1 C: card "Rule 4.6 (since 1 Apr 2013): Vostro → Vostro transfer at two banks (RTGS) · remark 'We undertake to send form A3 separately'" [F45] · M: FEDAI → Rule 4.6

N088g · The form must reach the beneficiary bank within five working days. After that, the remitting bank pays one thousand rupees a day.
> 1 N: "Form A3 due ≤ 5 working days · penalty ₹1,000/day beyond 5 days from transfer, till A3 arrives" [F45]

N088h · The beneficiary bank should claim within fifteen days of the transfer. A claim lodged later is capped at ten thousand rupees.
> 1 N: "Claim ≤ 15 days from transfer · claim after 15 days → capped at ₹10,000" [F45] · 2 B: underline "after 15 days → cap ₹10,000"

N088i · Quick sum: Form A-three arrives twelve days after the transfer, and the claim came in time. What does the remitting bank pay?
> 1 S: Calculator panel "Quick sum: A3 arrives day 12 · claim in time · penalty?" · H: 5 s

N088j · Press twelve, minus five, equals seven; times one thousand, equals seven thousand rupees. Claimed after fifteen days, it could never pass ten thousand.
> 1 N: "12 − 5 = 7 × 1000 = ₹7,000 ✓ · late claim: penalty ≤ ₹10,000" [F45] · 2 C: card "Example: A3 day 20, claim day 18 → 15 × 1,000 = 15,000 → capped ₹10,000"


N089 · On the last working day of each month, FEDAI publishes revaluation rates, so all banks value their positions the same way.
> 1 N: "Month-end Revaluation Rates → uniform closing rate for all banks" [F34]


N090 · Do not mix it up: FBIL, Financial Benchmarks India Limited, not FEDAI, has published the daily reference rate since twenty eighteen.
> 1 C: split card "FBIL: daily reference rate (2018) | FEDAI: month-end revaluation" [F34]


N091 · Finally, four global referees. One: BIS, the Bank for International Settlements, in Basel, Switzerland, opened nineteen thirty.
> 1 S: Global Bodies card (4 pins on world map) · 2 N: "BIS: Basel (1930) · bank for central banks · hosts BCBS (1974)" [F35] · M: Referees → international bodies


N092 · BIS is the bank for central banks and hosts the Basel Committee on Banking Supervision, set up in nineteen seventy-four.
> 1 G: "Basel · BCBS (1974)" [F35]


N093 · Two: ICC in Paris, France, founded nineteen nineteen. Its Banking Commission writes UCP six hundred; ICC also publishes Incoterms.
> 1 N: "ICC: Paris (1919) · Banking Commission: UCP 600, URR 725 · ICC also: Incoterms" [F36]


N094 · Three: SWIFT in La Hulpe, Belgium, founded nineteen seventy-three, a secure messaging cooperative, never a bank or settlement system.
> 1 N: "SWIFT: La Hulpe, Belgium (1973) · messaging only" [F37]


N095 · Four: the World Bank in Washington, DC, conceived in nineteen forty-four, with five group institutions led by its main lending arms, IBRD, the International Bank for Reconstruction and Development, and IDA, the International Development Association.
> 1 N: "World Bank: Washington, D.C. (1944) · 5 institutions (IBRD, IDA, IFC, MIGA, ICSID)" [F38]


N096 · The referees, tested. One: who represents India at the ICC? Two: how many rules are in FEDAI's tenth edition?
> 1 S: Pause Check 3 card (Q1–Q3) · H: 4 s


N097 · Three: where is the Basel Committee on Banking Supervision headquartered?
> 1 C: "Q1 India at ICC? | Q2 FEDAI 10th Ed rule count? | Q3 BCBS HQ?" · H: 3 s


N098 · Answers: ICC India; eight rules; at the BIS in Basel, Switzerland. Put one crisp line on the board: Basel at BIS, rules in Paris, messages in Belgium, lenders in Washington.
> 1 N: "1: ICC India ✓ · 2: 8 Rules ✓ · 3: BIS, Basel ✓" [F32, F33, F35]


N099 · Hold one simple rule here: FEDAI writes rules and month-end rates, FBIL sets daily reference, RBI alone supervises.
> 1 B: box "FEDAI = SRO (rules & reval) · RBI = statutory supervisor"

## Close

N100 · Back to Mr Ramesh in Bengaluru. The airport FFMC and his AD bank branch can legally sell him dollars.
> 1 S: three counters resolved: "Airport FFMC ✓ · Bank Branch (AD-I) ✓ · Unlicensed Travel Agent ✗" [F20, F24, F28]


N101 · His neighbourhood travel agent can sell dollars only if appointed as a Forex Correspondent; otherwise it breaches FEMA section three-a.
> 1 N: "Unlicensed travel agent → FEMA s. 3(a) breach (unless FxC) ✓" [F10, F27, F28]


N102 · Mixed check before we map. One: a non-bank AD Two wants to settle a thirty-lakh import bill. Allowed?
> 1 S: Mixed Check card · H: 3 s


N103 · Two: an Indian firm wants to compound a section three-a breach. Does it apply to RBI or ED?
> 1 C: "Mix 1: AD-II ₹30L import? | Mix 2: s. 3(a) compounding?" · H: 3 s


N104 · Answers: no, AD Two's trade cap is twenty-five lakh per transaction; and section three-a goes only to ED.
> 1 N: "1: No (>₹25L cap) ✓ · 2: ED only ✓" [F15, F22]

N104a · Before the round, one branch file in today's style. A customer at a South Bank branch in Mysuru wants to send money abroad, but refuses to sign the section ten, sub-section five declaration. What must the branch do?
> 1 S: case card 'South Bank, Mysuru · customer refuses s. 10(5) declaration (illustrative)' · 2 S: 'Step 1 · what now?' · H: 4 s

N104b · Refuse the deal in writing, and report to RBI if it suspects a breach. No declaration, no deal.
> 1 N: 'Refuse in writing · report to RBI if a breach is suspected' [F11]

N104c · Step two: an audit at the same bank finds a late-reporting contravention of one crore twenty lakh rupees, its first. Who can compound it, and at what level?
> 1 S: 'Step 2 · first contravention ₹1.2 cr · who compounds?' · H: 4 s

N104d · RBI, because it is not a section three-a case. One crore twenty lakh is above sixty lakh and within two point five crore, so a Deputy General Manager.
> 1 N: 'RBI (not s. 3(a)) · > ₹60 L, ≤ ₹2.5 cr → DGM' [F15]

N104e · Step three: what does the application cost, and how fast must the money be paid once the order comes?
> 1 S: 'Step 3 · fee and timelines?' · H: 4 s

N104f · Ten thousand rupees plus eighteen per cent GST: eleven thousand eight hundred. The order comes within one hundred eighty days, and the sum must be paid within fifteen days of it.
> 1 S: keys '10000 + 18 % = 11800' · 2 N: 'Order ≤ 180 days · pay ≤ 15 days' [F14]

N104g · Step four: two years later, the same kind of breach happens again. Can it be compounded?
> 1 S: 'Step 4 · same breach again in 2 years?' · H: 3 s

N104h · No. A similar contravention repeated within three years cannot be compounded again.
> 1 N: 'Repeat within 3 years: not compoundable' [F16]

N104i · Now the past-exam round: four questions in today's forms.
> 1 S: 'Past-exam round · 4 questions'

N104j · Question one, three statements on a bank becoming a trading and clearing member in the exchange currency segment. One: net worth of at least five hundred crore rupees. Two: net NPA up to five per cent. Three: a net profit in each of the last three years. Which are correct?
> 1 S: Q1 statements '1 NW ≥ ₹500 cr · 2 net NPA ≤ 5% · 3 profit 3 years' · H: 5 s

N104k · One and three. Net NPA must be three per cent or less.
> 1 N: '1 and 3 ✓ · net NPA ≤ 3%'

N104l · Question two, the negative form. Which is not valid conduct for an AD Category-One bank: taking the section ten, sub-section five declaration, refusing a doubtful deal and reporting it, putting through a deal outside its authorisation on an exporter's promise, or filing its returns on time?
> 1 S: Q2 'NOT valid: s. 10(5) declaration · refuse + report · deal outside authorisation · returns on time' · H: 5 s

N104m · The deal outside its authorisation. Section ten, sub-section four never allows that.
> 1 N: 'Outside authorisation ✗ (s. 10(4))' [F11]

N104n · Question three: under the twenty twenty-six regulations, a non-bank AD Category-Two with twelve crore rupees of net worth is asked to settle a twenty-two lakh rupee import bill, and wants to appoint a travel agency as its Forex Correspondent. Are both allowed?
> 1 S: Q3 'AD-II, NW ₹12 cr · ₹22 L import bill · appoint FxC?' · H: 4 s

N104o · Yes, both. Twenty-two lakh is within the twenty-five lakh limit per trade transaction, and AD Two may appoint Forex Correspondents.
> 1 N: 'Both ✓ · ≤ ₹25 L per trade txn · AD-II may appoint FxCs' [F21, F22, F27]

N104p · Question four, three statements. One: FEDAI is the Foreign Exchange Dealers' Association of India. Two: since its recognition as an SRO, FEDAI supervises banks alongside RBI. Three: FEDAI publishes month-end revaluation rates, while FBIL publishes the daily reference rate. Which are correct?
> 1 S: Q4 statements '1 FEDAI full form · 2 FEDAI supervises banks · 3 FEDAI revaluation, FBIL reference' · H: 5 s

N104q · One and three. Supervision stays with RBI.
> 1 N: '1 and 3 ✓ · supervision = RBI' [F29, F32, F34]


N105 · Our map has five referee branches. Say them aloud before the recap.
> 1 S: blank mind map "Referees" (5 empty branches) · H: 8 s


N106 · Here is the full branch: RBI, FEMA, FEDAI, AD categories, and international bodies.
> 1 M: fill all 5 nodes: "Referees: RBI · FEMA · FEDAI · AD categories · international bodies"


N108 · Homework: a quantifiable breach of twenty-five lakh rupees continues six more days. Work out the maximum penalty.
> 1 C: Homework card "Breach ₹25 L (quantifiable) · continues 6 days · max s. 13(1) penalty = ?" [F12]


N109 · Next class, we look at how international banking moved from paper and telex to ISO two-zero-zero-two-two and blockchain.
> 1 S: preview card "Next class: Technology in international banking"


N110 · Every referee now has a clear job on your map. Give the notebook a rest; the players will feel familiar from here on, class by class on OfficerOS.
> 1 S: closing notebook screen