# B06 · "Credit risk-weighted assets" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26. Standard style (lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain words; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B06 (Credit risk-weighted assets; v3 additions (1)–(5)). Course order v4: B05 → B06 → B07.
* Syllabus: B2.4 (Off-balance sheet exposures, with B01), B3.7 (Capital charge for credit risk), B3.8 (Credit risk mitigation), B5.7 (Credit risk mitigation, with B11b), D2.2 (Pillar 1 minimum capital requirements: credit part).
* Facts: B06_fact_sheet.md, rows cited as [F1]–[F49]. Sums: B06_numericals.md, checked by check_b06.py. Practice: B06_practice.md.
* Rule version (opening card): "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (28 Nov 2025, updated 7 Oct 2026) · NBFC RW Review (25 Feb 2025, eff. 1 Apr 2025) · BRIPL ECAI Circular (9 Jun 2025) · Second Amendment Revised [IPCs] (30 Mar 2026) · Ninth Amendment [ECLGS 5.0] (16 Jun 2026) · Twelfth Amendment [QCCP] (7 Oct 2026) · CR-SA Directions, 2026 (27 Apr 2026, issued, coming 1 Apr 2027) · as at 31 December 2026".
* Greeting / goodbye:
   * Greeting (new, checked against greetings.md): "Hello everyone, good to have you with me. Keep your calculator handy; today we weigh a bank's loan book."
   * Goodbye (new, checked against greetings.md): "That's credit risk weights, from loan to collateral. Put the pen down, rest well, and I'll see you in the next class."
* Story: One corporate customer, Kaveri Cables (illustrative, rated A), with a ₹100 crore term loan, a ₹50 crore documentary trade LC, and a ₹40 crore financial guarantee, plus a branch housing loan and a small 2026 bank book. All names and numbers illustrative.
* Holds: Short recall holds 3 s; pause-check holds 3–5 s; "your turn" calculator holds 15 s.
* Say it right: RWA = "R-W-A"; CCF = "C-C-F"; CEA = "C-E-A"; CRM = "C-R-M"; LTV = "L-T-V"; NBFC = "N-B-F-C"; CIC = "C-I-C"; QCCP = "Q-C-C-P"; IPC = "I-P-C"; CME = "C-M-E"; ECLGS 5.0 = "E-C-L-G-S five point zero"; ECAI = "E-C-A-I"; BRIPL = "Brickwork Ratings"; CR-SA = "Credit Risk Standardised Approach".
* Not in this video: Capital stack and buffers (previous class); market-risk duration method, operational-risk capital, and full CRAR (next classes); IRB internals and credit derivatives (later classes).
* Length estimate: 1948 spoken words (strictly within 1,600–2,000 gate; at ~140 wpm plus holds ≈ 13.5–14.5 minutes).
* Cue-sheet legend & stable pictures: S scene · N note · G glow · B board mark · M map node · C card · H hold. Stable picture: three trays on a weighing scale — Tray 1 On-balance (Exposure × RW), Tray 2 Off-balance (Exposure × CCF × RW), Tray 3 Collateral (Haircut, then subtract).


---

## Warm-up

N001 · [warmly] Hello everyone, good to have you with me. Keep your calculator handy; today we weigh a bank's loan book.
> 1 S: notebook page; rule-version card "RBI Capital Adequacy Directions, 2025 (updated 7 Oct 2026) · as at 31 December 2026" [F1] · 2 N: title "Credit risk-weighted assets"


N002 · Last class, we stacked the capital bricks. Quick check: what is minimum CET1 plus CCB, and minimum total capital plus CCB?
> 1 N: margin check "CET1 + CCB = ? · Total + CCB = ?" · H: 3 s


N003 · 8.0%, and 11.5%. Minimum CET1 is 5.5%, total capital is 9%, and CCB adds 2.5%.
> 1 N: "5.5 + 2.5 = 8.0% ✓ · 9.0 + 2.5 = 11.5% ✓" [F1]


N004 · Quick recall from earlier in Basel: Pillar 1 capital covers which three risk buckets?
> 1 N: "Pillar 1 = ? + ? + ?" · H: 3 s


N005 · Credit, market, and operational risk. Together, those three give a bank's total risk-weighted assets.
> 1 N: "RWAs = Credit + Market + Operational ✓" [F2]


N006 · Today we cover the biggest bucket: credit RWA. It appeared in all seven recent exam cycles, with nineteen sums recalled.
> 1 C: signal card "7/7 cycles · 19 sums recalled" · 2 G: "credit RWA"


N007 · No heavy theory today. Stay with me, and you will turn any loan book into credit RWA calmly.
> 1 S: three trays appear on a weighing scale: "On-balance · Off-balance · Collateral"

## Opening

N008 · Picture a corporate customer at your branch, Kaveri Cables, rated A. All names and numbers here are illustrative.
> 1 S: customer folder "Kaveri Cables (illustrative) · Rated A"


N009 · They hold a ₹100 crore term loan, a ₹50 crore documentary trade LC, and a ₹40 crore financial guarantee.
> 1 N: "Term loan: ₹100 cr · Trade LC: ₹50 cr · Financial BG: ₹40 cr"


N010 · Quick gut check: do you add all three to ₹190 crore and apply one flat risk weight?
> 1 N: "₹190 cr × one weight?" · H: 3 s


N011 · No. A funded loan, a trade LC, and a guarantee carry different risks. Let's weigh each tray properly.
> 1 B: strike through "₹190 cr × one weight?" · 2 S: scale balances with three trays

## Chapter 1 · Risk weights by counterparty

N012 · Chapter one: risk weights on the first tray, on-balance-sheet loans and investments.
> 1 S: chapter header "1 · Risk weights by counterparty" · 2 G: Tray 1 "On-balance: Exposure × RW"


N013 · Commercial banks in India use the Standardised Approach. RWA equals exposure, net of specific provisions, times the risk weight.
> 1 C: rule card "RWA = Exposure (net of specific provisions) × Risk Weight" [F1, F2] · 2 M: "Capital sums: credit RWA"


N014 · Start with the safest borrower: the Central Government. Both direct loans and Central Government guarantees, in rupees, carry 0%.
> 1 N: "Central Govt (direct & guaranteed): 0%" [F3]


N015 · Watch the State Government trap. Direct loans or State bonds carry 0%. What about a loan guaranteed by a State Government?
> 1 N: "State Govt direct: 0% · State Govt guaranteed: ?" · H: 3 s


N016 · 20%. Direct State debt is 0%; a State guarantee is 20%. RBI, DICGC, CGTMSE, and NCGTC schemes are 0%; ECGC is 20%.
> 1 N: "State Govt guaranteed: 20% · RBI/DICGC/CGTMSE/NCGTC: 0% · ECGC: 20%" [F4, F5, F6]


N017 · Next, claims on banks in India. If a scheduled bank meets minimum CET1 plus CCB, normal claims on it carry 20%.
> 1 N: "Scheduled bank (CET1 + CCB met): 20%" [F10]


N018 · A compliant non-scheduled bank carries 100%. If any bank breaches its buffer or CET1, risk weights jump up to 625%.
> 1 N: "Non-scheduled bank (compliant): 100% · Breach: 50% to 625%" [F10]


N019 · Foreign sovereigns and foreign banks use international ratings. BIS, IMF, and thirteen eligible multilateral banks carry 20%.
> 1 N: "BIS / IMF / 13 MDBs: 20% · Foreign sovereigns: 0–150%" [F8, F9, F11]


N020 · Now the corporate ladder, tested constantly. Domestic corporates and non-CIC NBFCs follow their external credit rating.
> 1 S: corporate rating ladder card [F12]


N021 · AAA is 20%. AA is 30%. A is 50%. BBB is 100%. BB and below is 150%.
> 1 N: "AAA 20% · AA 30% · A 50% · BBB 100% · BB & below 150%" [F12]


N022 · Unrated corporates normally carry 100%. Watch the large-unrated trap: above ₹200 crore banking-system exposure, unrated jumps to 150%.
> 1 C: trap card "Unrated: 100% · >₹200 cr system exposure: 150% · Earlier rated >₹100 cr: 150%" [F14]


N023 · Above ₹100 crore, 150% also applies if the borrower was rated earlier and dropped it. Core Investment Companies stay at 100%.
> 1 N: "CICs (rated or unrated): always 100%" [F12]


N024 · Many of you are thinking: didn't RBI add 25 percentage points on bank loans to NBFCs?
> 1 N: thought bubble "NBFC = rating RW + 25%?"


N025 · RBI reversed that November 2023 add-on from 1 April 2025. NBFCs carry plain rating weights again.
> 1 B: strike through "+25%" · 2 C: trap card "Old: +25 pp (Nov 2023) · Current: reversed 1 Apr 2025" [F15]


N026 · Which rating agencies count? Write this down once: RBI accredits seven domestic agencies and four international agencies.
> 1 C: names-first card "7 Domestic ECAIs · 4 International ECAIs" [F23, F25]


N027 · Domestic: Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, and INFOMERICS. Brickwork restrictions ended in June 2025.
> 1 N: "Acuité · Brickwork (restored Jun 2025) · CARE · CRISIL · ICRA · India Ratings · INFOMERICS" [F23, F24]


N028 · International: CareEdge Global IFSC for non-resident corporates, Fitch, Moody's, and S&P. No cherry-picking; cash credit is always long-term.
> 1 N: "CareEdge Global IFSC · Fitch · Moody's · S&P · No cherry-picking · CC = long-term" [F25, F26]


N029 · Next, Regulatory Retail Portfolio. Qualifying retail loans carry 75% if they pass four criteria.
> 1 N: "Regulatory Retail Portfolio (RRP): 75%" [F16]


N030 · Orientation: individuals or small businesses under ₹50 crore turnover. Product: eligible loans. Granularity: 0.2%. Low value: ₹7.5 crore.
> 1 N: "4 tests: <₹50 cr turnover · Product · ≤0.2% · ≤₹7.5 cr" [F16]


N031 · Personal loans and capital market exposures sit outside retail at 125%; credit cards at 150%; covered staff loans at 20%.
> 1 N: "Personal loans & CME: 125% · Credit cards: 150% · Staff (covered): 20%" [F17]


N032 · Finally, post-June 2017 individual housing loans. Up to ₹75 lakh with LTV up to 80% carries 35%.
> 1 N: "Housing (post-Jun 2017): ≤₹75L & LTV ≤80% → 35%" [F18]


N033 · Up to ₹30 lakh with LTV 80% to 90%, or above ₹75 lakh with LTV up to 75%, carries 50%.
> 1 N: "≤₹30L (LTV 80–90%) or >₹75L (LTV ≤75%) → 50%" [F18]


N034 · A third home loan onward becomes Commercial Real Estate at 100%. Commercial residential housing, CRE-RH, carries 75%.
> 1 N: "3rd home+ & CRE: 100% · CRE-RH: 75%" [F19, F20]


N035 · Pause check for chapter one. One: direct loan to a State Government versus State-guaranteed loan. Risk weights?
> 1 C: pause card "Q1: State direct vs State guaranteed?" · H: 3 s


N036 · 0% direct, 20% guaranteed. Two: risk weight on an AA-rated non-CIC NBFC in December 2026?
> 1 N: "0% / 20% ✓" [F4] · 2 C: "Q2: AA-rated NBFC (Dec 2026)?" · H: 3 s


N037 · 30%, because the 25-point add-on ended in April 2025. Three, the twist: how many domestic rating agencies are accredited today?
> 1 N: "30% ✓" [F12, F15] · 2 C: "Q3: Domestic ECAIs count?" · H: 3 s


N038 · Seven, because Brickwork Ratings restrictions were removed in June 2025.
> 1 N: "7 domestic ECAIs ✓" [F23, F24]


N039 · One thing to remember from chapter one: match the counterparty first, and remember NBFCs are back on plain rating weights.
> 1 S: chapter 1 card fills; finished items dim to grey

## Chapter 2 · Off-balance sheet: Credit Conversion Factors

N040 · Chapter two: off-balance-sheet items on Tray two. Quick recall from chapter one: what risk weight does an A-rated corporate carry?
> 1 S: chapter header "2 · Off-balance sheet: CCFs" · 2 G: Tray 2 · H: 3 s


N041 · 50%. Now let's look at guarantees, letters of credit, and undrawn limits—contingent items sitting off the balance sheet.
> 1 N: "A-rated corporate = 50% ✓" [F12] · 2 M: "Off-balance-sheet CCF"


N042 · Why do they need capital? Because an invoked guarantee or drawn LC turns into a funded loan overnight.
> 1 S: off-balance sheet folder slides onto Tray 2


N043 · Many of you are thinking: multiply the LC by the borrower's risk weight, and undrawn limits carry zero weight.
> 1 N: thought bubble "LC × RW directly? · Undrawn = 0%?"


N044 · Both lose marks. Two steps: first multiply notional by the Credit Conversion Factor, then apply the risk weight.
> 1 B: strike through thought bubble · 2 C: rule card "Step 1: Notional × CCF = CEA · Step 2: CEA × RW = RWA" [F27]


N045 · A Credit Conversion Factor, or CCF, converts an off-balance-sheet amount into its Credit Equivalent Amount, or CEA.
> 1 N: "CCF → Credit Equivalent Amount (CEA)" [F27]


N046 · Three headline CCFs. Financial guarantees—direct credit substitutes like loan guarantees and acceptances—carry 100%.
> 1 N: "Financial guarantee / direct credit substitute: 100% CCF" [F28]


N047 · Performance guarantees—bid bonds, performance bonds, and earnest-money guarantees—carry 50%.
> 1 N: "Performance guarantee / bid bond: 50% CCF" [F29]


N048 · Short-term self-liquidating trade LCs, backed by goods, carry 20% for both issuing and confirming banks.
> 1 N: "Short-term trade LC (goods): 20% CCF" [F30]


N049 · Classic exam trap: trade LC is 20%, performance guarantee is 50%, and financial guarantee is 100%.
> 1 C: trap card "Trade LC 20% · Performance BG 50% · Financial BG 100%" [F28, F29, F30]


N050 · Undrawn commitments: original maturity up to one year is 20%; over one year is 50%; unconditionally cancellable is 0%.
> 1 N: "Commitments: ≤1 yr 20% · >1 yr 50% · UCC 0%" [F31]


N051 · Now the big exception. Suppose a borrower has ₹150 crore or more in system fund-based working capital limits. What happens?
> 1 N: "System fund-based WC ≥ ₹150 cr → undrawn CC/OD CCF = ?" · H: 3 s


N052 · Its undrawn cash credit or overdraft attracts 20% CCF, even if unconditionally cancellable.
> 1 B: box "≥₹150 cr WC → 20% CCF even if UCC" [F32]


N053 · Two 2026 rules to lock in. First, an Irrevocable Payment Commitment, or IPC, to a clearing corporation carries 100% CCF.
> 1 N: "IPC (Mar 2026 rev.): 100% CCF · capital on CME only · 125% RW" [F35]


N054 · Capital applies only on its Capital Market Exposure—30% on T+1 intraday, 50% on T+2 overnight—at 125% risk weight.
> 1 N: "CME = 30% (T+1) / 50% (T+2) × 125% RW" [F35]


N055 · Second, clearing-member trade exposures to a Qualifying Central Counterparty, or QCCP, carry 2% risk weight.
> 1 N: "QCCP trade exposure (Oct 2026): 2% RW" [F36]


N056 · Pause check for chapter two. One: CCF on a documentary trade LC backed by goods?
> 1 C: pause card "Q1: Trade LC CCF?" · H: 3 s


N057 · 20%. Two: CCF on a mobilisation-advance financial guarantee?
> 1 N: "20% ✓" [F30] · 2 C: "Q2: Financial guarantee CCF?" · H: 3 s


N058 · 100%. Three, the twist: a borrower has ₹200 crore system working capital; its undrawn CC is unconditionally cancellable. CCF?
> 1 N: "100% ✓" [F28] · 2 C: "Q3: ≥₹150 cr system WC, undrawn UCC?" · H: 3 s


N059 · 20%, because the ₹150 crore rule overrides unconditional cancellation.
> 1 N: "20% ✓" [F32]


N060 · One thing to remember from chapter two: convert with the CCF first, then multiply by the risk weight.
> 1 S: chapter 2 card fills; finished items dim to grey

## Chapter 3 · Credit risk mitigation

N061 · Chapter three: Tray three, Credit Risk Mitigation, or CRM. Recall from chapter two: what risk weight applies to QCCP trade exposures?
> 1 S: chapter header "3 · Credit risk mitigation" · 2 G: Tray 3 · H: 3 s


N062 · 2%. Now, when a borrower pledges cash, gold, or bonds, how much does that shrink credit RWA?
> 1 N: "QCCP = 2% ✓" [F36] · 2 M: "Credit Risk Mitigation (CRM)"


N063 · India mandates the Comprehensive Approach for collateral, using standard supervisory haircuts only.
> 1 C: rule card "India: Comprehensive Approach + Standard Supervisory Haircuts only" [F37]


N064 · Check two strict eligibility rules first. One: CRM works only account by account, never across a whole portfolio.
> 1 N: "Eligibility 1: Account-by-account only (never portfolio)" [F38]


N065 · Two: collateral must not have material positive correlation with the borrower's credit quality. Can a company pledge its subsidiary's bonds?
> 1 N: "Eligibility 2: No material positive correlation" · H: 3 s


N066 · No. Group bonds fall with the borrower, so they are ineligible. Documents must be enforceable, and residual risks controlled.
> 1 B: box "Own/group securities = INELIGIBLE" [F39] · 2 N: "Residual risks: legal, operational, liquidity, market" [F40]


N067 · Now the Comprehensive Approach formula. E-star equals exposure scaled up by He, minus collateral scaled down by Hc and Hfx, floored at zero.
> 1 C: formula card "E* = max { 0, [ E(1 + He) − C(1 − Hc − Hfx) ] }" [F41]


N068 · Think of the three haircuts as cushions. He pushes volatile exposure up; Hc pulls collateral down; Hfx adds 8% for currency mismatch.
> 1 N: "He = exposure up · Hc = collateral down · Hfx = 8% currency mismatch" [F41]


N069 · For a normal cash loan, He is 0% because principal is not marked to market. For repo securities lending, He applies.
> 1 N: "Cash loan: He = 0% · Securities lent (repo): He > 0%" [F42]


N070 · Ten-day haircuts: cash, own FDs, NSC, KVP, and LIC surrender value are 0%. Government securities: 0.5%, 2%, 4%.
> 1 N: "Cash/FD/NSC/KVP/LIC: 0% · GoI/State secs: 0.5% / 2% / 4%" [F43]


N071 · Domestic AAA to AA debt is 1%, 4%, and 8% by maturity; gold is 15%. Equities are not eligible in India.
> 1 N: "AAA–AA debt: 1% / 4% / 8% · Gold: 15% · Equities: not eligible" [F43]


N072 · With two collaterals, adjust each for Hc and Hfx separately, then add them—same as a weighted basket.
> 1 N: "Multiple collaterals: adjust each (Hc + Hfx), then sum" [F44]


N073 · For eligible guarantees, use substitution: the covered slice takes the guarantor's lower risk weight; the uncovered slice keeps the borrower's weight.
> 1 N: "Guarantee CRM: Substitution Approach (ceases on NPA)" [F45]


N074 · Pause check for chapter three. One: what is the supervisory currency-mismatch haircut Hfx?
> 1 C: pause card "Q1: Currency-mismatch haircut Hfx?" · H: 3 s


N075 · 8%. Two: a corporate pledges its own rupee FD with your bank against a rupee loan. What is Hc?
> 1 N: "8% ✓" [F41] · 2 C: "Q2: Own bank INR FD haircut?" · H: 3 s


N076 · 0%. Three, the twist: can a bank use excess collateral from one retail loan to cover another borrower's unsecured loan?
> 1 N: "0% ✓" [F43] · 2 C: "Q3: Portfolio-level collateral pooling?" · H: 3 s


N077 · No—CRM is strictly account by account. One thing to remember: exposure rises by He, collateral falls by Hc plus Hfx.
> 1 N: "Account-by-account only ✓" [F38] · 2 S: chapter 3 card fills

## Chapter 4 · Drill and the coming 2027 regime

N078 · Chapter four: four exam sums on your calculator, plus a 2027 preview card. Recall: what is the haircut on gold today?
> 1 S: chapter header "4 · Drill and 2027 preview" · H: 3 s


N079 · 15%. Now let's solve our opening question for Kaveri Cables, rated A, 50% risk weight.
> 1 N: "Gold = 15% ✓" [F43] · 2 S: Sum 1 board "Kaveri Cables (A = 50% RW)"


N080 · Tray one, ₹100 crore loan: press 100, times, 50, per cent, equals. ₹50 crore RWA.
> 1 N: "Loan: 100 × 50% = ₹50 cr" [F12]


N081 · Tray two, ₹50 crore trade LC, 20% CCF: press 50, times, 20, per cent, equals 10. Times 50, per cent, equals ₹5 crore.
> 1 N: "Trade LC: 50 × 20% = 10; × 50% = ₹5 cr" [F27, F30]


N082 · ₹40 crore financial guarantee, 100% CCF: 40 times 100% is 40; times 50% equals ₹20 crore.
> 1 N: "Fin. BG: 40 × 100% = 40; × 50% = ₹20 cr" [F28]


N083 · Total RWA: 50 plus 5 plus 20 equals ₹75 crore. At 9% CRAR, minimum capital is ₹6.75 crore.
> 1 B: box "Total RWA = ₹75 cr · Min capital (9%) = ₹6.75 cr" [F1]


N084 · Watch the commonest error: skipping the 20% CCF on the LC gives ₹95 crore RWA—₹20 crore too high.
> 1 C: trap card "Error: 50 × 50% = ₹25 cr (forgot 20% CCF)"


N085 · Sum two, faded. A 2025 housing loan of ₹45 lakh on a ₹60 lakh flat. First, compute LTV.
> 1 S: Sum 2 board "Housing loan ₹45L · Property ₹60L" · H: 3 s


N086 · Press 45, divide, 60, times, 100: 75%. Under ₹75 lakh and LTV up to 80% gives 35% risk weight.
> 1 N: "LTV = 75% (≤80%) → 35% RW" [F18]


N087 · Press 45, times, 35, per cent: ₹15.75 lakh RWA. An ₹80 lakh loan on a ₹110 lakh flat takes 50%: ₹40 lakh.
> 1 B: box "45 × 35% = ₹15.75L · (>₹75L: 80 × 50% = ₹40L)" [F18]


N088 · Sum three: two collaterals, all three haircuts. Your bank lends ₹100 crore of 3-year GoI bonds to a BBB corporate, 100% risk weight.
> 1 S: Sum 3 board "E = ₹100 cr GoI (3y, He 2%) · BBB (100% RW)" [F12, F43]


N089 · Exposure haircut He on 3-year GoI bonds is 2%. Press 100, times, 1.02: ₹102 crore adjusted exposure.
> 1 N: "E(1+He) = 100 × 1.02 = ₹102 cr" [F41, F43]


N090 · Two collaterals: ₹40 crore INR cash at 0%, and ₹50 crore of USD 4-year AAA foreign corporate bonds.
> 1 N: "C1 = ₹40 cr INR cash (0%) · C2 = ₹50 cr USD AAA bond (Hc 4%, Hfx 8%)" [F41, F43]


N091 · Pause fifteen seconds. Combine Hc 4% plus Hfx 8% on C2, total the collateral, and compute E-star and RWA.
> 1 C: your-turn card "Find adjusted C1 + C2, E*, and RWA" · H: 15 s


N092 · Check your screen. C1 stays ₹40 crore. C2 loses 12%, so 50 times 0.88 equals ₹44 crore. Total collateral: ₹84 crore.
> 1 N: "40 + (50 × 0.88) = 40 + 44 = ₹84 cr" [F44]


N093 · 102 minus 84 equals ₹18 crore E-star, times 100% gives ₹18 crore RWA. Forgetting Hfx 8% wrongly gives ₹14 crore.
> 1 B: box "E* = 102 − 84 = ₹18 cr · RWA = ₹18 cr" [F41]


N094 · Sum four, your turn—a 2026 book. ₹50 crore to an AA NBFC; ₹20 crore retail MSME loan under ECLGS 5.0.
> 1 S: Sum 4 board "1) ₹50 cr AA NBFC · 2) ₹20 cr ECLGS 5.0 MSME (75% RW)" [F7, F15]


N095 · Plus ₹100 crore QCCP trade exposure, and ₹10 crore CME portion of a clearing-corporation IPC. Pause fifteen seconds and total RWA.
> 1 N: "3) ₹100 cr QCCP · 4) ₹10 cr IPC (CME)" [F35, F36] · H: 15 s


N096 · AA NBFC: 50 times 30% is ₹15 crore. ECLGS 5.0: 75% at 0%; ₹5 crore times 75% is ₹3.75 crore.
> 1 N: "NBFC: ₹15 cr · ECLGS 5.0: 0 + (5×75%) = ₹3.75 cr" [F7, F15]


N097 · QCCP: 100 times 2% is ₹2 crore. IPC CME: 10 times 100% times 125% is ₹12.50 crore. Total: ₹33.25 crore.
> 1 B: box "15 + 3.75 + 2 + 12.50 = ₹33.25 cr ✓" [F35, F36] · 2 M: "2026 updates & 1 Apr 2027 coming"


N098 · One vital card before closing: RBI issued new Credit Risk Standardised Approach Directions in April 2026, taking effect on 1 April 2027.
> 1 C: coming card "ISSUED, COMING 1 APR 2027 — NOT in force on 31 Dec 2026" [F46]


N099 · Coming headlines: unrated 150% threshold rises to ₹500 crore, retail cap to ₹10 crore, housing to 20–40% LTV slabs.
> 1 N: "Coming 1 Apr 2027: >₹500 cr unrated · ₹10 cr retail · 20–40% housing · UCC CCF 5%→10%" [F47, F48, F49]


N100 · For our 31 December 2026 exam cut-off, always calculate using today's 2025 Directions tables.
> 1 G: "Rule cut-off: 31 Dec 2026" [F46]

## Close

N101 · Mixed check, two rapid ones. One: a corporate pledges its own parent's AAA bonds against a rupee loan. Eligible CRM?
> 1 C: mixed-check card "Q1: Parent's AAA bonds as CRM?" · H: 3 s


N102 · No—positive correlation disqualifies group securities. Two: State-guaranteed loan versus Central-guaranteed loan, both standard in rupees. Risk weights?
> 1 N: "Ineligible (correlation) ✓" [F39] · 2 C: "Q2: State vs Central guarantee RW?" · H: 3 s


N103 · 20% for State, 0% for Central.
> 1 N: "20% vs 0% ✓" [F3, F4]


N104 · Blank map on screen. Pause three seconds and name the three trays we weighed today.
> 1 S: blank Module B credit-RWA map · H: 3 s


N105 · On-balance-sheet risk weights, off-balance-sheet CCFs, and Credit Risk Mitigation with haircuts—plus our 2026 updates and the 2027 coming card.
> 1 S: full credit-RWA map fills in: 4 branches glow [M]


N106 · You can now turn any loan book, off-balance-sheet limit, and collateral into credit RWA—covering all Pillar 1 credit-risk syllabus topics.
> 1 C: checklist card "B2.4 · B3.7 · B3.8 · B5.7 · D2.2 (credit) ✓"


N107 · Homework tonight: BBB corporate, ₹60 crore performance bond, ₹40 crore loan with ₹20 crore rupee FD. Find total credit RWA.
> 1 N: homework card "BBB (100%): ₹60 cr perf. BG + ₹40 cr loan (₹20 cr INR FD)"


N108 · Next class, we move to the trading desk: when yields move on your bank's bonds, how do you turn bond duration into market-risk capital?
> 1 N: next-class preview "Trading book: duration → market-risk capital?"


N109 · [warmly] That's credit risk weights, from loan to collateral. Put the pen down, rest well, and I'll see you in the next class.
> 1 S: notebook closes gently