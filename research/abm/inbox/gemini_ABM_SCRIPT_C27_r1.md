# C27 · "Which Door, Which Clock: Recovery Options, Restructuring, and RBI's Stressed Assets Framework" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (incl. Pace section) + model_script_B05.md + model_script_A02.md + story_C.md + abm_plan_c_part3.md §C27

- Plan: abm_plan_c_part3.md §C27 + C_status.md + bank.csv C8.4–C8.6 (69 rows audited; cross-tagged PPIRP/IBC/MSME/NBFC rows noted cleanly). Course order: C26 → C27 → C28.

- Syllabus: C8.4 (Recovery Options — Lok Adalat ₹20 lakh ceiling, DRT ₹20 lakh floor under S.O. 4312(E) & DRAT 30-day appeal, SARFAESI Act 2002 Section 31 exemptions: >₹1 lakh, ≥20% due, no agricultural land [recall C19 possession steps], Compromise Settlement & 12-month cooling period / >3 months = restructuring, Technical Write-Off & Gross/Net NPA check), C8.5 & C8.6 (RBI Commercial Banks – Resolution of Stressed Assets Directions, 2025, id=13145 updated Oct 2026: 30-day Review Period, ICA 75% by value & 60% by number + liquidation value floor, ICE RP4 rating for ₹100 cr [1 ICE] & ₹500 cr [2 ICEs], ₹1,500 crore aggregate exposure threshold for Chapter IV additional provisioning, 180-day +20% and 365-day +15% = +35% timeline & sums, restructuring downgrade & upgrade monitoring period, fraud/wilful defaulter bar, MSME Revival & Rehabilitation Framework up to ₹25 crore per 17 March 2016 circular).

- Facts & Proof: from_gemini_ABM_SCRIPT_C27_r1_part2.md, rows cited as [F1]–[F14], verified verbatim from rbi.org.in id=13145 (updated Oct 1, 2026), rbi.org.in Id=10304 (17 Mar 2016), IndiaCode SARFAESI Section 31, and Ministry of Finance Notification S.O. 4312(E) (6 Sep 2018) on 23 Dec 2026. Sums: both date-and-provision sums + write-off check verified by two independent methods in Python with basic 8-function exam calculator key presses.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Stressed Assets: Recovery, Restructuring & RBI Directions, 2025 (id=13145, updated Oct 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative) — Vaishali (Branch Manager), Omkar (Credit Officer), Faizan (Field Officer). Never Sarang Pumps for trouble; three fresh borrower files (Anil ₹12L unsecured, Rekha ₹45L house mortgage, Deccan Alloy Works ₹1,800 cr consortium). Fresh 5-question exam case: Koyna Bank, Karad branch (Suhasini, Amol, Shrikant, Wagh Steels).

## Warm-up

N001 · Welcome back, officers. Today we open three very different recovery files on the same desk.

> S01 · Title card: "C27 · Stressed Assets: Recovery Options, Restructuring & RBI Framework" · Subtitle: "RBI Resolution of Stressed Assets Directions, 2025 (id=13145, updated Oct 2026) · CAIIB ABM Module C · May / June 2027" · H: 2 s

N002 · First, let us answer the question left at the end of our last class. When a stressed borrower is still viable, banks can restructure under RBI's Resolution of Stressed Assets Directions; when it is not, banks choose the legal recovery door that fits its loan size and security.

> S02 · Homework bridge card: "Last class question → Viable: Restructuring (id=13145) · Non-viable: Lok Adalat / DRT / SARFAESI / Compromise" · H: 2 s

N003 · Step into Bhima Bank, Kolhapur branch. Branch Manager Vaishali places three non-performing files in front of Omkar and field officer Faizan. None of these three borrowers can pay today, yet each file walks through a completely different door.

> S03 · Three-file desk card: "Bhima Bank, Kolhapur — 3 Defaulted Files" · File 1: Anil (₹12L, Unsecured) · File 2: Rekha (₹45L, House Mortgage) · File 3: Deccan Alloy Works (₹1,800 cr across banks) · H: 3 s

N004 · File one is Anil, with twelve lakh rupees overdue and no security. File two is Rekha, with forty-five lakh rupees overdue against her mortgaged house in Kolhapur. File three is Deccan Alloy Works, a large company owing several banks together one thousand eight hundred crore rupees.

> S03 · Highlight amounts & security tags under all 3 files · H: 2 s

N005 · Omkar asks, can we send all three straight to the Debt Recovery Tribunal? No — one wrong door wastes months and gets your application thrown out. Let us sort every door cleanly by amount and security first.

> S04 · Sorting prompt: "Match each file to its legal door by AMOUNT and SECURITY" · H: 2 s

## Part 1 · Which Door for Which Loan: Lok Adalat, DRT, and SARFAESI

N006 · Start with Anil's twelve lakh rupee unsecured loan. Because it is twenty lakh rupees or below, the fastest peaceful door is a Lok Adalat — a people's settlement forum organised by Civil Courts with no court fee, where a settlement award is final and binding.

> S05 · Door 1 card: "Lok Adalat (Civil Courts) — Ceiling: UP TO ₹20 lakh (id=13145 Para 102(1)) · Non-adversarial, settlement award final" · H: 2 s

N007 · Under RBI's two thousand twenty-five Directions, the monetary ceiling for cases referred to Civil Court Lok Adalats is twenty lakh rupees. Banks are also encouraged to use Lok Adalats for personal, credit card, or housing loans below ten lakh rupees, and may join tribunal Lok Adalats for ten lakh rupees and above.

> S05 · Sub-lines: "Personal/card/housing < ₹10L encouraged · DRT/DRAT Lok Adalats: ≥ ₹10L (Para 102(2)–(3))" · H: 3 s

N008 · Can Vaishali file Anil's twelve lakh rupee case in the Debt Recovery Tribunal instead? No. Under Ministry of Finance Notification dated six September two thousand eighteen, the minimum debt required to file in a Debt Recovery Tribunal is twenty lakh rupees and above.

> S06 · Door 2 card: "Debt Recovery Tribunal (DRT — RDB Act, 1993, S.O. 4312(E) dated 6 Sep 2018) — Minimum debt: ₹20 LAKH AND ABOVE" · H: 3 s

N009 · Below twenty lakh rupees, the bank uses a Lok Adalat or an ordinary civil court — never the Debt Recovery Tribunal. At twenty lakh rupees and above, the Debt Recovery Tribunal opens, and any appeal against its order goes to the Debt Recovery Appellate Tribunal within thirty days.

> S06 · Split bar: "< ₹20L → Lok Adalat (≤ ₹20L) or Civil Court · ≥ ₹20L → DRT (Appeal to DRAT within 30 days, Sec 20 RDB Act)" · H: 3 s

N010 · Now pick up Rekha's forty-five lakh rupee loan backed by her mortgaged house. Because it exceeds twenty lakh rupees, the bank can approach the Debt Recovery Tribunal. Even better, because it is secured by a house, the bank can use the SARFAESI Act, two thousand two, to enforce its security without going to court.

> S07 · Door 3 card: "SARFAESI Act, 2002 — Out-of-court enforcement of security interest (Recall C19: 60-day notice & possession steps)" · H: 3 s

N011 · You already learned the sixty-day demand notice and possession steps in our earlier documentation class, so we only recall them here. What exams test heavily in this lesson are the three statutory gates under Section thirty-one of the SARFAESI Act where SARFAESI does not apply.

> S07 · Red gate box: "Section 31 Exemptions — SARFAESI CANNOT be used when:" · H: 2 s

N012 · First, SARFAESI does not apply to a financial asset not exceeding one lakh rupees — the debt must be more than one lakh rupees. Second, it does not apply to any security interest created in agricultural land. Third, it does not apply where the amount remaining due is less than twenty per cent of the principal and interest.

> S07 · 3 bullets: "1. Debt ≤ ₹1 lakh (s. 31(h)) · 2. Agricultural land (s. 31(i)) · 3. Remaining due < 20% of principal + interest (s. 31(j))" · H: 3 s

N013 · Quick check before we move on: suppose a farmer defaults on a thirty lakh rupee loan secured solely by mortgaged agricultural land. Can the bank seize that farmland under SARFAESI, or must it use the Debt Recovery Tribunal? Pause and decide.

> S08 · Quick check: "₹30L NPA backed by agricultural land → SARFAESI or DRT?" · H: 5 s

N014 · It must use the Debt Recovery Tribunal, never SARFAESI. Section thirty-one expressly bars agricultural land from SARFAESI, while thirty lakh rupees easily clears the twenty lakh rupee tribunal floor.

> S08 · Answer reveal: "DRT (≥ ₹20L) — SARFAESI barred on agricultural land (s. 31(i))" · H: 2 s

## Part 2 · Compromise Settlements and Technical Write-Offs

N015 · Suppose Rekha offers to settle her forty-five lakh rupee house loan for thirty-six lakh rupees in cash within two months. That negotiated full cash settlement — where the bank accepts a sacrifice and waives the remaining claim — is called a compromise settlement, or one-time settlement.

> S09 · Compromise Settlement card (id=13145 Para 6(2), 87–96): "Negotiated full cash settlement · Commercial discretion, NOT a borrower's right" · H: 2 s

N016 · Watch three sharp RBI rules on compromise settlements. First, if the borrower is given more than three months to pay the settlement amount — or if it is only a part settlement — RBI treats the arrangement as restructuring, not a compromise.

> S09 · Rule 1: "Payment time > 3 months OR part settlement → treated as RESTRUCTURING (Para 90–91)" · H: 2 s

N017 · Second, any officer who helped sanction the original loan cannot be part of approving its compromise settlement; approval must sit at least one level higher. Third, after a compromise settlement, RBI mandates a minimum cooling period of twelve months for non-farm loans before the bank can grant fresh credit to that borrower.

> S09 · Rules 2 & 3: "Sanctioning officer barred from approving · Minimum 12-month cooling period for non-farm credit (Para 12(5), 96)" · H: 3 s

N018 · Now suppose Anil's twelve lakh rupee unsecured loan is fully provided for and looks unrecoverable, so the bank does a technical write-off. Omkar asks, does writing off Anil's loan forgive his debt?

> S10 · Question card: "Technical Write-Off of ₹12L NPA → Does it forgive Anil's debt?" · H: 5 s

N019 · Never. A technical write-off is strictly an accounting entry to clean the balance sheet. It involves zero waiver of claims, leaves the borrower's legal obligation untouched, and the bank's legal recovery continues in full.

> S10 · Answer reveal (Para 6(18), 92): "NO — Accounting only · ZERO waiver · Legal recovery continues in full" · H: 2 s

N020 · And check the balance-sheet sum exams love to ask: suppose a bank has two hundred crore rupees of gross non-performing assets and one hundred twenty crore rupees of provisions, so net non-performing assets are eighty crore rupees. If it technically writes off forty crore rupees against full provision held, what happens to net non-performing assets?

> S11 · Write-off sum card: "Gross NPA ₹200 cr − Provision ₹120 cr = Net NPA ₹80 cr · Technical write-off ₹40 cr → New Net NPA?" · H: 5 s

N021 · Gross non-performing assets drop by forty to one hundred sixty crore rupees. Provisions drop by forty to eighty crore rupees. Subtract eighty from one hundred sixty: net non-performing assets stay at eighty crore rupees — zero change.

> S11 · Reveal: "Gross NPA: 200 − 40 = ₹160 cr · Provision: 120 − 40 = ₹80 cr · Net NPA: 160 − 80 = ₹80 cr (UNCHANGED)" · H: 3 s

## Part 3 · The Large Borrower: Thirty Days, ICA, ICE, and the Provision Clock

N022 · Now open file three: Deccan Alloy Works, which owes a consortium of banks one thousand eight hundred crore rupees in total. For large stressed borrowers, RBI's Resolution of Stressed Assets Directions, two thousand twenty-five — carrying forward the famous seven June two thousand nineteen framework — set one clear timeline.

> S12 · Header card: "Large Borrower Resolution — RBI Directions, 2025 (id=13145) · Deccan Alloy Works (₹1,800 cr across banks)" · H: 2 s

N023 · Let us draw the timeline slowly, one milestone at a time. Day zero is the date of first default with any specified lender. Immediately a thirty-day Review Period begins during which lenders review the account and decide whether to restructure or pursue legal recovery.

> S13 · Timeline Step 1: "Day 0: Default → 30-DAY REVIEW PERIOD (Para 6(13), 23–24) · Decide resolution strategy" · H: 3 s

N024 · When more than one specified lender is involved, all lenders sign an Inter-Creditor Agreement during that thirty-day Review Period. Any decision approved by lenders holding seventy-five per cent by value of total credit facilities and sixty per cent by number of lenders binds every signatory.

> S13 · Step 2: "Inter-Creditor Agreement (ICA) — Binding at ≥ 75% by VALUE AND ≥ 60% by NUMBER (Para 27–28)" · H: 3 s

N025 · What protects a minority bank that votes against the plan? Under the Inter-Creditor Agreement, a resolution plan must pay dissenting lenders not less than the liquidation value due to them.

> S13 · Dissenting floor: "Dissenting signatories → paid NOT LESS THAN LIQUIDATION VALUE (Para 28(2))" · H: 2 s

N026 · Before a restructuring or ownership-change plan can be implemented for large exposures, RBI requires an Independent Credit Evaluation from authorised credit rating agencies. Aggregate exposure of one hundred crore rupees and above needs one evaluation; five hundred crore rupees and above needs two. Every rating must be RP four or better.

> S14 · ICE Card (Para 32–36): "≥ ₹100 cr → 1 ICE · ≥ ₹500 cr → 2 ICEs · Minimum grade: RP4 or better (by RBI-authorised CRAs)" · H: 3 s

N027 · Now watch the critical threshold before we calculate extra provisions. Under Paragraphs forty-one to forty-three of RBI's Directions, mandatory additional provisioning for delayed implementation applies only when the borrower's aggregate exposure to all specified lenders together is one thousand five hundred crore rupees and above. Below that line, those extra provisions do not apply.

> S15 · Critical Gate Card (Para 41–43): "Chapter IV Additional Provisioning applies ONLY if aggregate exposure across all lenders ≥ ₹1,500 CRORE" · H: 3 s

N028 · Now complete our timeline slowly for any borrower at one thousand five hundred crore rupees and above. After the thirty-day Review Period ends, lenders get one hundred eighty days to implement the resolution plan. If they miss that mark, every bank must set aside twenty per cent additional specific provision on its total outstanding.

> S13 · Step 3: "+180 days from END of Review Period → If RP not implemented: +20% additional provision (Para 47)" · H: 3 s

N029 · And watch the second milestone carefully, because candidates often misread its starting point. If the plan is still not implemented within three hundred sixty-five days from the commencement of the Review Period, banks must set aside a further fifteen per cent — making thirty-five per cent total additional provision.

> S13 · Step 4: "365 days from COMMENCEMENT of Review Period → +15% MORE (Total +35% additional provision, Para 47)" · H: 3 s

N030 · That additional provision sits over and above the higher of provisions already held or provisions required by asset classification, and total provision is capped at one hundred per cent of total outstanding.

> S13 · Cap note: "Over & above higher of (already held, IRAC required) · Capped at 100% of total outstanding (Para 48)" · H: 2 s

N031 · Let us work one date-and-provision sum together on your basic exam calculator. Deccan Alloy Works owes all banks one thousand eight hundred crore rupees — above the one thousand five hundred crore rupee gate. Bhima Bank's share is four hundred crore rupees, and provision already held is given as one hundred crore rupees.

> S16 · Teacher Sum 1 card: "Deccan Alloy Works: All lenders ₹1,800 cr (≥ ₹1,500 cr) · Bhima Bank share: ₹400 cr · Already held: ₹100 cr · Default: 1 Apr 2026" · H: 2 s

N032 · Suppose default occurs on one April two thousand twenty-six. Thirty days brings the Review Period end to one May two thousand twenty-six. One hundred eighty days after one May takes us to twenty-eight October two thousand twenty-six. And three hundred sixty-five days from the start date of one April lands on one April two thousand twenty-seven.

> S16 · Dates: "Default/RP start: 1 Apr 2026 → RP end (+30d): 1 May 2026 → +180d: 28 Oct 2026 → +365d from start: 1 Apr 2027" · H: 3 s

N033 · Now compute Bhima Bank's total provision if the plan is not implemented at twenty-eight October two thousand twenty-six. On your calculator, press four hundred multiplied by twenty per cent equals eighty crore rupees of extra provision. Add the one hundred crore rupees already held: one hundred plus eighty equals one hundred eighty crore rupees.

> S16 · Step 1 calculator: "400 × 20% = 80 cr · 100 + 80 = ₹180 cr total provision at Day 180" · H: 3 s

N034 · Now suppose it is still unimplemented at one April two thousand twenty-seven, three hundred sixty-five days from the start of the Review Period. Press four hundred multiplied by fifteen per cent equals sixty crore rupees more. Add sixty to one hundred eighty: total provision rises to two hundred forty crore rupees.

> S16 · Step 2 calculator: "400 × 15% = 60 cr · 180 + 60 = ₹240 cr total provision at Day 365 (Check: 100 + 400 × 35% = 240)" · H: 3 s

N035 · Now your turn with your basic calculator. A borrower owes all lenders two thousand two hundred crore rupees, with default on ten June two thousand twenty-six. Our bank's share is three hundred crore rupees, and provision already held is ninety crore rupees. Find the three hundred sixty-five day date, plus total provision at one hundred eighty days and at three hundred sixty-five days. Work all three out before I reveal.

> S17 · Learner Sum 2 card: "All lenders ₹2,200 cr · Our bank: ₹300 cr · Already held: ₹90 cr · Default: 10 Jun 2026 · Find: (1) 365-day date · (2) Total prov at 180d · (3) Total prov at 365d" · H: 8 s

N036 · Let us check your calculator. First, three hundred sixty-five days from ten June two thousand twenty-six is ten June two thousand twenty-seven. Second, at one hundred eighty days, press three hundred multiplied by twenty per cent equals sixty; ninety plus sixty equals one hundred fifty crore rupees.

> S17 · Reveal (1) & (2): "(1) 10 Jun 2027 · (2) 300 × 20% = 60; 90 + 60 = ₹150 cr" · H: 2 s

N037 · Third, at three hundred sixty-five days, press three hundred multiplied by fifteen per cent equals forty-five; one hundred fifty plus forty-five equals one hundred ninety-five crore rupees. Double check with thirty-five per cent directly: three hundred multiplied by thirty-five per cent equals one hundred five, plus ninety equals one hundred ninety-five crore rupees.

> S17 · Reveal (3): "(3) 300 × 15% = 45; 150 + 45 = ₹195 cr (Check: 90 + 300 × 35% = 195)" · H: 3 s

## Part 4 · Restructuring Rules and the Small-Firm Carve-Out

N038 · Before we leave restructuring, keep four clear rules handy. First, when a standard account is restructured, it is immediately downgraded to substandard. Second, upgradation requires satisfactory performance during the monitoring period — repaying at least ten per cent of principal plus capitalised interest, and never before one year from the first due payment.

> S18 · Restructuring Rules 1 & 2 (Para 52, 58, 6(8)): "Standard → downgraded to Substandard · Upgrade only after satisfactory performance (≥10% repaid & ≥1 yr from first payment)" · H: 3 s

N039 · Third, borrowers classified as fraud or wilful defaulters are ineligible for restructuring, unless existing promoters are replaced and completely delinked.

> S18 · Rule 3 (Para 84–85): "Fraud / malfeasance / wilful defaulters barred from restructuring (unless promoter replaced & delinked)" · H: 2 s

N040 · Fourth, when an insolvency application is filed under the Insolvency and Bankruptcy Code, half of the delayed-implementation additional provision may be reversed on filing, and the remaining half upon admission into insolvency.

> S18 · Rule 4 (Para 50(3)): "IBC reversal: 50% of additional provision on filing + 50% on admission" · H: 2 s

N041 · And what about small firms? Paragraph four of RBI's Directions carves out Micro, Small, and Medium Enterprises with loan limits up to twenty-five crore rupees. They follow RBI's seventeen March two thousand sixteen Framework for Revival and Rehabilitation of MSMEs, where a Committee for Stressed MSMEs handles accounts above ten lakh rupees through rectification, restructuring, or recovery.

> S19 · MSME Carve-Out Card (id=13145 Para 4 + Circular dated 17 Mar 2016): "MSME loan limits UP TO ₹25 CRORE → Framework for Revival & Rehabilitation of MSMEs (CAP: Rectification / Restructuring / Recovery)" · H: 3 s

## Part 5 · Fresh Five-Question Exam Case — Koyna Bank, Karad

N042 · Now test every rule on a fresh five-question exam case at Koyna Bank, Karad branch. Branch Manager Suhasini and credit officer Amol are handling two files: trader Shrikant with an eighteen lakh rupee unsecured overdue loan, and a steel consortium borrower called Wagh Steels.

> S20 · Case header: "Koyna Bank, Karad — Suhasini & Amol · File A: Shrikant (₹18L unsecured) · File B: Wagh Steels (₹2,000 cr consortium)" · H: 2 s

N043 · Wagh Steels owes five banks together two thousand crore rupees, including Koyna Bank's two hundred crore rupee share with fifty crore rupees provision already held. Four of the five banks holding eighty per cent by value approve an Inter-Creditor Agreement plan; one bank holding twenty per cent dissents.

> S20 · Case data: "Wagh Steels: ₹2,000 cr total (Koyna ₹200 cr, held ₹50 cr) · 4 of 5 banks (80% value) approve ICA · 1 bank (20%) dissents" · H: 3 s

N044 · Question one: can Suhasini file Shrikant's eighteen lakh rupee unsecured loan in the Debt Recovery Tribunal, or which peaceful forum fits it? Pause and answer.

> S21 · Q1: "Shrikant's ₹18L unsecured loan → DRT or which forum?" · H: 5 s

N045 · Not the Debt Recovery Tribunal, because eighteen lakh rupees is below the twenty lakh rupee floor. It fits a Civil Court Lok Adalat, which covers dues up to twenty lakh rupees.

> S21 · A1: "Civil Court Lok Adalat (≤ ₹20L) — NOT DRT (< ₹20L)" · H: 2 s

N046 · Question two: suppose Koyna Bank obtains a recovery order from the Debt Recovery Tribunal on another forty lakh rupee account, and the borrower wishes to challenge it. Which appellate forum hears the appeal, and within how many days? Pause and answer.

> S21 · Q2: "DRT order appeal → Which appellate forum & how many days?" · H: 5 s

N047 · The Debt Recovery Appellate Tribunal, within thirty days of the order.

> S21 · A2: "Debt Recovery Appellate Tribunal (DRAT) · Within 30 days (Sec 20 RDB Act)" · H: 2 s

N048 · Question three: on Wagh Steels, four of five banks represent eighty per cent by value and eighty per cent by number. Does that bind the fifth dissenting bank under the Inter-Creditor Agreement, and what minimum payout protects that dissenting bank? Pause and answer.

> S21 · Q3: "4/5 banks (80% value, 80% number) → Binds dissenting bank? Minimum protection?" · H: 5 s

N049 · Yes, it binds all signatories because it clears both seventy-five per cent by value and sixty per cent by number. The dissenting bank must receive at least its liquidation value.

> S21 · A3: "YES (≥ 75% value & ≥ 60% number) · Dissenting floor: Liquidation Value" · H: 2 s

N050 · Question four: how many Independent Credit Evaluations must the consortium obtain for Wagh Steels, and what minimum grade is required? Pause and answer.

> S21 · Q4: "Wagh Steels (₹2,000 cr) → How many ICEs and minimum grade?" · H: 5 s

N051 · Two Independent Credit Evaluations, because aggregate exposure is five hundred crore rupees and above, and both must be rated RP four or better.

> S21 · A4: "2 ICEs (≥ ₹500 cr), both rated RP4 or better" · H: 2 s

N052 · Question five: if Wagh Steels' resolution plan is not implemented within one hundred eighty days from the end of the Review Period, what is Koyna Bank's total provision on its two hundred crore rupee share? Remember fifty crore rupees is already held. Pause and calculate.

> S21 · Q5: "Koyna share ₹200 cr · Held ₹50 cr · RP delayed >180d → Total provision?" · H: 5 s

N053 · Because total lender exposure is two thousand crore rupees — above one thousand five hundred crore rupees — twenty per cent extra provision applies. Twenty per cent of two hundred is forty crore rupees; add fifty already held, giving ninety crore rupees total provision.

> S21 · A5: "200 × 20% = ₹40 cr extra · 50 + 40 = ₹90 cr total provision" · H: 3 s

## Part 6 · Five Quick-Fire Checks and Next-Class Homework

N054 · Before we close, five fresh rapid checks — answer each before I reveal. Check one: under SARFAESI Section thirty-one, besides agricultural land, what are the two numeric cut-offs where SARFAESI does not apply?

> S22 · Quick Check 1: "2 numeric exclusions under SARFAESI s. 31?" · H: 5 s

N055 · Debt not exceeding one lakh rupees, and any case where the remaining amount due is less than twenty per cent of principal and interest.

> S22 · Reveal 1: "Debt ≤ ₹1 lakh (s. 31(h)) · Remaining due < 20% of principal + interest (s. 31(j))" · H: 2 s

N056 · Check two: if a borrower is given four months to pay an agreed compromise settlement, how does RBI classify that arrangement?

> S22 · Quick Check 2: "Compromise settlement paid over 4 months → How classified?" · H: 5 s

N057 · As restructuring, because any compromise settlement whose payment period exceeds three months is treated as restructuring.

> S22 · Reveal 2: "Restructuring (payment time > 3 months, Para 90)" · H: 2 s

N058 · Check three: what is the minimum cooling period before a bank can extend fresh non-farm credit to a borrower after a compromise settlement?

> S22 · Quick Check 3: "Minimum cooling period after compromise settlement (non-farm)?" · H: 5 s

N059 · Twelve months — and a bank's Board policy may set a longer cooling period.

> S22 · Reveal 3: "Minimum 12 months (Para 96)" · H: 2 s

N060 · Check four: if a corporate borrower's aggregate exposure across all lenders is nine hundred crore rupees and its resolution plan is delayed past one hundred eighty days, does the twenty per cent additional provision apply?

> S22 · Quick Check 4: "Aggregate exposure ₹900 cr · RP delayed >180d → +20% extra provision?" · H: 5 s

N061 · No. Chapter four additional provisioning applies only when aggregate exposure across specified lenders is one thousand five hundred crore rupees and above.

> S22 · Reveal 4: "NO — Chapter IV applies only at ≥ ₹1,500 crore (Para 42–43)" · H: 2 s

N062 · Check five: what is the exposure ceiling for stressed small firms covered by RBI's seventeen March two thousand sixteen Framework for Revival and Rehabilitation of MSMEs?

> S22 · Quick Check 5: "Exposure limit for MSME Revival & Rehabilitation Framework (2016)?" · H: 5 s

N063 · Up to twenty-five crore rupees.

> S22 · Reveal 5: "Loan limits up to ₹25 crore (Circular dated 17 Mar 2016)" · H: 2 s

N064 · Here is your question to think about before our next class: instead of restructuring or fighting in the tribunal for years, what if a bank wants to sell its stressed loan outright for cash or Security Receipts to an Asset Reconstruction Company or another bank?

> S23 · Homework card: "Next Class (C28): Selling Stressed Loans — RBI Transfer of Loan Exposures, ARCs, Security Receipts & Swiss Challenge" · H: 3 s

N065 · We will trace every step of selling stressed loans next time. Steady hands win recovery, and I will see you in the next class.

> S23 · Closing card: "CAIIB ABM · Lesson C27 Complete" · H: 2 s
