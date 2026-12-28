# TWIN_10: Recovery laws: SARFAESI, DRT, IBC, Lok Adalat, ARC, CERSAI, limitation: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_10.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A15b
N039: Before some steps, the bank needs ECGC's approval: packing credit beyond three hundred sixty days, a compromise, restructuring, or a sale to an ARC, an Asset Reconstruction Company.

### bfm/A19
N012: Firms under insolvency or restructuring may borrow if their plan permits. Pending FEMA investigations do not bar borrowing once disclosed in Form ECB One.

### bfm/A20
N055: Since July twenty twenty-three, a bank may open an IBU branch or an IBC, IFSC Banking Company, subsidiary.
N056: Write this down: minimum regulatory capital is twenty million dollars for an IBU at parent level, and fifty million for an IBC.
N078: Twenty million dollars at parent level for an IBU, and fifty million for an IBC.
N081: Say it in one short line: twenty million dollars for an IBU, fifty million for an IBC, three percent RDRR on individuals, cashless and ring-fenced.
N099g: An IBC needs fifty million: fifty minus twenty-four is twenty-six million dollars more. And as a subsidiary it loses the IBU's CRR and SLR exemption: statutory reserves apply under the Banking Regulation Act and the RBI Act.

### bfm/AR
N066: IFSCA gives the licence. It took over the work of four regulators in October twenty twenty. And the capital is twenty million dollars.  [IFSCA (RBI + SEBI + IRDAI + PFRDA merged) · Capital: USD 20M (IBU) / USD 50M (IBC)]

### bfm/B07
N024: Add one quick line for foreign sovereigns and bad-loan paper: foreign governments rated triple A or double A take zero, double B to single B take nine percent, and below B or unrated take thirteen and a half percent. Security receipts, the paper an asset reconstruction company issues when it buys bad loans from a bank, also carr

### bfm/B11b
N032: MHP is three months for loans up to two years tenor and six months for loans over two years, counted from registration with CERSAI, the central registry of security interests.

### bfm/D04
N076: When restructuring fails, road two is the Insolvency and Bankruptcy Code, twenty sixteen, the law for companies that cannot pay their debts.
N078b: SARFAESI, the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act of two thousand two, lets a bank recover a secured loan that is an NPA without going to court.
N082a: NARCL, the National Asset Reconstruction Company Limited, is one such ARC, set up for very large old loans, above five hundred crore each.

### abm/A01
N017: Those three traps bring us straight to the formal limitations of statistics — a favourite exam area for true-or-false questions. Here are four statements.

### abm/A03
N043: One quick boundary rule before you try a grouped sum yourself: what if a table has an open-ended class, like fifty lakh and above, with no upper limit? You cannot fix a midpoint for an open-ended class without guessing, so the exact arithmetic mean cannot be computed for open-ended distributions.  [Limitation: Arithmetic Mean cannot be computed cleanly for open-ended classes (no midpoint)]

### abm/A06
N039: Its one limitation is the flip side of that shield: because it ignores the bottom twenty-five per cent and the top twenty-five per cent, it does not use every observation in the dataset.

### abm/B14
N064: The borrower's total dues stand at ten crore rupees. Srinivas opens the meeting with an offer of six crore rupees. Meanwhile, Narmada Bank's independent valuation shows that a SARFAESI auction, after legal and sale costs, will net seven point five crore rupees.
N077: Here are the illustrative figures. Chandra opens with an offer of three point five crore rupees. Pennar Bank's SARFAESI auction estimate, net of costs, is four crore rupees. Privately, Chandra can arrange up to five point two crore rupees to keep his mill operating.  [Illustrative OTS data: Opening offer ₹3.5 cr · Bank SARFAESI net BATNA ₹4.0 cr · Borrower max ₹5.2 cr]

### abm/C01
N045: Finally, strong lending needed strong recovery laws, so India strengthened legal enforcement through Debt Recovery Tribunals in nineteen ninety-three and the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act of two thousand two, known as SARFAESI.
N046: And in May two thousand sixteen, India enacted the Insolvency and Bankruptcy Code, with a fixed clock. Before it, the owner who had defaulted kept running the company; now the lenders take control. The papers call it the move from debtor-in-possession to creditor-in-control.
N110: The Insolvency and Bankruptcy Code of two thousand sixteen.

### abm/C18
N033: Because of the Limitation Act. After many years, witnesses are gone and records are lost. So the law gives everyone a fixed time to go to court.  [Limitation Act, 1963 · Bars stale suits]
N035: Now the three clocks. For a promissory note payable on demand, it is three years. And the count starts from the date on the note, not from the first missed instalment.  [Limitation Clocks · Money lent / DPN → 3 years from date of loan or note (Arts. 19, 21, 35)]
N036: For a loan with a mortgage on land or a building, it is twelve years against that property, counted from the day the money becomes due.  [Limitation Clocks · Mortgage suit → 12 years from when money becomes due (Art. 62)]
N038: For a guarantee payable on demand, it is three years again. But here the clock starts later: when the bank asks the guarantor to pay and he does not.  [Limitation Clocks · Continuing guarantee → 3 years from demand & refusal while debt is live (Art. 55)]
N043: There are two ways to restart the clock before it stops. After it stops, there is only one.  [Before Expiry (Limitation Act) vs After Expiry (Contract Act)]
N044: The first way: the borrower signs a letter saying that he owes the money. Banks call it an Acknowledgement of Debt, AOD for short. A fresh three years starts from the day he signs. This is section eighteen of the Limitation Act.  [Before expiry · Limitation Act s. 18 · Written signed AOD → fresh 3 years from signing date]
N045: The second way: he pays part of the loan or the interest. But the payment must show his own handwriting or signature, such as his cheque or a slip he signed. A fresh three years starts from the date of payment. This is section nineteen.  [Before expiry · Limitation Act s. 19 · Part-payment + payer's signed writing → fresh 3 years from payment date]
N095: Section twenty-five, sub-section three of the Contract Act. Section eighteen of the Limitation Act cannot help, because the three years were already over.

### abm/C19
N001: Five things lie on Vaishali's table this morning: the title file of a factory shed, a stock statement, a list of debtors, a life insurance policy, and Tejal's gold chain in a velvet box.  [S: title card 'Charges Over Securities, CERSAI, and Taking Possession' · subtitle 'CAIIB Advanced Bank Management · Module C · May / June 2027']
N004: The answer is a charge, and each of these five things needs its own kind. After that we register the charges, and then we open the file of a borrower who stopped paying.  [M: 4-stop roadmap — 1. Five Charges (Who holds it?) · 2. RoC & CERSAI · 3. SARFAESI Timeline & Date Sums · 4. Latur Case Study]
N014a: One quick exam detail on those two, because December twenty twenty-six asked them by their exact law. Pledge is in the Indian Contract Act, section one hundred seventy-two. Hypothecation is in the SARFAESI Act, section two.  [Pledge: Contract Act, s. 172, lender holds · Hypothecation: SARFAESI Act, s. 2(1)(n), borrower holds]
N040a: One exam question asks only the law behind it: section twenty of the SARFAESI Act. The body that runs it is a company of the not-for-profit kind, a section eight company under the Companies Act.  [CERSAI: registry under SARFAESI Act, s. 20 · run by a Section 8 (not-for-profit) company]
N041: CERSAI has real power. If the bank's charge is not registered there, the bank cannot use SARFAESI at all. That is section twenty-six D.  [B: 'SARFAESI s. 26D TRAP: No CERSAI registration -> NO SARFAESI enforcement']
N042: If it is registered, the bank is paid before all other debts, even before government taxes. That is section twenty-six E. One exception: if an insolvency case is running, the insolvency law decides who is paid first.  [C: 'SARFAESI s. 26E: Registered secured creditor gets PRIORITY over other debts & Govt taxes (subject to IBC)']
N046: Only CERSAI. RoC is for companies, and a partnership firm is not a company.  [G: 'Answer: CERSAI only (RoC applies only to companies)']
N047: Now Vaishali closes this healthy file and opens a red one. Shirala Cold Storage has stopped paying. Its loan of one crore twenty lakh rupees is a Non-Performing Asset, NPA for short.  [S: Red NPA folder opened — 'Shirala Cold Storage · ₹1.20 crore · CERSAI-registered Equitable Mortgage']
N048: The bank has a mortgage on its building, registered with CERSAI. So it can use the SARFAESI Act: take the property and sell it, without waiting years for a court.  [C: 'SARFAESI s. 13(1): Enforce security interest WITHOUT intervention of civil court or tribunal']
N048a: SARFAESI is a law of two thousand two. And not every officer may take the property. The bank names an Authorised Officer. In a public sector bank he must be a Chief Manager or higher.  [SARFAESI Act, 2002 · Authorised Officer: Chief Manager or above (public sector bank), or equal rank named by the Board]
N049: But Omkar must first check section thirty-one. It is the list of cases where SARFAESI does not apply.  [C: 'SARFAESI s. 31 Gatekeeper: When the Act does NOT apply']
N053: Now the steps. First, a written demand notice under section thirteen, sub-section two. It gives the borrower sixty days to pay everything.  [M: 'SARFAESI Timeline: Step 1 -> s. 13(2) Demand Notice (60 days to pay in full)']
N063: What if several banks have lent to the same borrower, and one of them wants to use SARFAESI? Then lenders with at least sixty per cent of the amount outstanding must agree. Old notes say seventy-five; that is gone.  [B: 'TRAP 2 (s. 13(9)): Consortium SARFAESI needs >= 60% by value (NO LONGER 75%)']
N064: The borrower can fight back too. If the bank has taken possession, or any other step under SARFAESI, he has forty-five days. In that time he can apply to the Debts Recovery Tribunal, DRT for short, under section seventeen.  [M: 'Step 6 -> s. 17 DRT Application: Within 45 days of s. 13(4) measure']
N067: If either side does not accept the DRT's order, it can go to the appellate tribunal, called DRAT, within thirty days of receiving the order. That is section eighteen.  [M: 'Step 7 -> s. 18 DRAT Appeal: Within 30 days of DRT order']
N068: But the borrower must first deposit fifty per cent of the debt, as claimed by the bank or as decided by the DRT, whichever is less. DRAT can bring this down, with written reasons, but never below twenty-five per cent.  [C: 's. 18 Pre-Deposit: 50% of debt (reducible by DRAT for recorded reasons to NOT LESS THAN 25%)']
N069: So four time limits in a row: sixty days to pay, fifteen to reply, forty-five for the DRT, thirty for the DRAT.  [G: 'Sixty to pay, fifteen to reply, forty-five to DRT, thirty to DRAT']
N074: The first is a loan of eighty lakh rupees from three banks together, secured by a godown registered with CERSAI. Udgir Bank's share is fifty lakh. The other two have twenty lakh and ten lakh.  [C: 'Account 1: ₹80 lakh Consortium Godown Loan (Udgir Bank 50L · Bank B 20L · Bank C 10L · CERSAI registered)']
N081: Eight divided by fifty, times one hundred, is sixteen per cent. Below twenty, SARFAESI does not apply. The bank must recover it another way.  [G: 'Answer: No — 8 / 50 = 16% < 20% (barred under s. 31(j))']
N085: No. RoC alone is not enough. Without CERSAI, there is no SARFAESI.  [G: 'Answer: No — CERSAI registration is mandatory under s. 26D']
N086: Four things from memory. The charge for gold in the vault, and for stock in the factory. What the bank holds in an equitable mortgage. The days for RoC. And the four time limits of SARFAESI.  [C: 'Final Recall: Pledge/Hypo · Equitable Mortgage · RoC & CERSAI · SARFAESI Days']
N088: Thirty days for RoC. And under SARFAESI: sixty to pay, fifteen to reply, forty-five for the DRT, thirty for the DRAT.  [G: '']

### abm/C22
N060: And the charge goes to CERSAI, the central registry of securities, so that two banks do not lend on the same property without knowing it.

### abm/C27
N007: A bank can send cases up to twenty lakh rupees to the Lok Adalats of the civil courts. So Bhimrao's twelve lakh fits.  [Civil court Lok Adalat: up to ₹20 lakh]
N007a: For ten lakh rupees and above there is another kind of Lok Adalat. It is held by a tribunal, and that is our next door.  [Lok Adalat of the DRT / DRAT: ₹10 lakh and above]
N008: Now the Debts Recovery Tribunal, DRT. It is a special court only for the dues of banks and financial institutions. It takes a case only if the debt is twenty lakh rupees or more. So Bhimrao cannot go there.  [Debts Recovery Tribunal (DRT): ₹20 lakh and above]
N009: If somebody is not happy with the DRT's order, he appeals to the Appellate Tribunal, DRAT, within thirty days.  [Appeal: Debts Recovery Appellate Tribunal (DRAT), within 30 days]
N009a: And an appeal is not free. The borrower must first deposit half of the money that the DRT says he owes. The appellate tribunal can bring it down, but never below one fourth.  [Deposit before appeal: 50 % of the debt · can be reduced, not below 25 %]
N009b: The law also gives them a clock. The DRT should finish a case in one hundred eighty days, and the DRAT an appeal in six months. Real cases often take longer, but the paper asks what the law says.  [DRT: 180 days · DRAT: 6 months]
N012: We studied SARFAESI in the class on documents. You remember that it does not work for farm land, for debts up to one lakh rupees, or when less than twenty per cent of the dues is left.  [SARFAESI not for: farm land · debt up to ₹1 lakh · less than 20 % of dues left]
N014: To the DRT. SARFAESI is closed because of the farm land, and the amount is above twenty lakh.  [DRT: farm land is outside SARFAESI, amount above ₹20 lakh]
N040: If the lenders go to the insolvency court, the NCLT, they can take back half of this extra provision on the day they file. They take back the other half when the case is admitted.  [Insolvency: half of the extra provision reversed on filing, half on admission]
N045: No, it is below twenty lakh. The Lok Adalat is the right place, or an ordinary civil court.  [No · Lok Adalat or civil court]

### abm/C28
N008b: If it wants to buy a whole company in an insolvency case, as a resolution applicant, it needs one thousand crore.  [As resolution applicant under IBC: net owned fund ₹1,000 crore]
N009: Another bank can also buy, or a finance company, or an institution such as NABARD. But the old owner cannot come back through another door. Those whom the insolvency law bars, under section twenty-nine A, cannot buy.  [Also: banks, small finance banks, AIFIs, NBFCs, HFCs · NOT: persons barred by Section 29A of the insolvency code]

### abm/C29
N007: There are three words here, and people mix them every day.  [Insolvency · Bankruptcy · Liquidation]
N014: One law in India handles all this, the Insolvency and Bankruptcy Code of twenty sixteen. We say IBC.  [Insolvency and Bankruptcy Code, 2016 (IBC)]
N023: No, it is below one crore. The bank has its other ways, the DRT and SARFAESI.  [Below ₹1 crore → DRT / SARFAESI]
N033: Above all of them sits the regulator, the Insolvency and Bankruptcy Board of India, IBBI. It has ten members. It makes the rules, and it can punish a professional who breaks them.  [Regulator: Insolvency and Bankruptcy Board of India (IBBI), 10 members]
N047: Not now. On the day the NCLT admits the case, the board of directors is suspended. The Insolvency Professional runs the mill. And the big decisions are made by the lenders, sitting in a Committee of Creditors.  [On admission: board suspended · professional runs the company · Committee of Creditors decides]
N053: Second, the old trick. A guarantor filed his own insolvency case, and from that day everything stopped by itself. The bank could not touch his house. This stop is called an interim moratorium.  [Old trick: file → automatic interim moratorium → bank must stop]
N056: To round off the May twenty twenty-six changes, the same law closed the fast-track process for small companies. It also brings some new things, such as group insolvency, one case for a whole group of companies, and cross-border insolvency, for assets abroad. But those parts have not started yet.  [Fast-track process: removed · group, cross-border and creditor-initiated insolvency: passed, not yet in force (December 2026)]
N060: It defaulted on one and a half crore rupees, and the NCLT admitted the case on fifth October. Tryambak is its managing director, and he has given a personal guarantee. At once he files his own insolvency case in the DRT. He says, now you cannot touch my house. Five questions.  [Default ₹1.5 crore · admitted 5 October · guarantor Tryambak files in the DRT: 'You cannot touch my house']

### abm/C30
N018: Our case is admitted. Omkar writes day one on the paper. The law calls it the insolvency commencement date.  [Day 1 = insolvency commencement date]

### abm/C31
N003: The company is Bhudargad Foundry Limited. Its insolvency case ran for three hundred thirty days, and nobody came with a good plan.  [Bhudargad Foundry Ltd · 330 days, no plan]
N009: For the foundry nobody asked. So now comes the liquidator, the person who sells everything. The professional who ran the case until now cannot take this job. The Insolvency and Bankruptcy Board of India, IBBI, sends a new name within ten days, and the committee keeps an eye on him.  [Liquidator: NOT the earlier Resolution Professional · name from IBBI in 10 days · supervised by the CoC (new)]
N049: It is only for MSMEs, the micro, small and medium enterprises. The default must be at least ten lakh rupees. And the company must not have used this way, or finished an insolvency case, in the last three years.  [MSME corporate debtors only · default ₹10 lakh or more · no pre-pack / completed insolvency process in the last 3 years · eligible under Section 29A]
N051b: And if somebody has already filed an ordinary insolvency case against the same company? If the Pre-Pack comes within fourteen days after that, the tribunal looks at the Pre-Pack first. After fourteen days, the ordinary case goes first.

### abfm/A05
N047: The last page has the bill. Eleven people, six months, two experts and their fees. So it was costly, and it ate time. Every hour that goes into the plan is missing in the daily work.  [Limitation 4: Huge costs (money + executive time) · Limitation 5: Time-consuming]
N050: Now put the troubles into two heaps, says Ketan. Some we make ourselves. The stiff rules, the cost, our own wrong assumptions, and people who do not like anything new. These are internal limitations.  [Internal limitations: rigidity, high cost, conservative resistance, flawed assumptions]

### abfm/C20
N033: Since April twenty twenty-six they also count for valuations in insolvency.  [IVS 2025: 7 general + 8 asset standards · insolvency valuations from 1 April 2026]

### brbl/A01
N029: Vikrant wants to add a third, the SARFAESI Act of two thousand two. Mubina shakes her head. That Act helps a bank to recover a loan from its security. It does not govern banking as such.  [SARFAESI Act, 2002 = security enforcement & recovery (not general banking governance)]
N092: The Banking Regulation Act of nineteen forty-nine and the Reserve Bank of India Act of nineteen thirty-four. SARFAESI is only for recovery. And KYC is there to keep out money laundering and terrorist financing, not to open zero-balance accounts.  [BR Act 1949 & RBI Act 1934 · SARFAESI = recovery · KYC = AML/CFT · Zero-balance = BSBDA]

### brbl/A03b
N033: If you meet a size of five hundred crore rupees in such a question, do not fall for it. That number comes from the insolvency law. The RBI can replace the Board of a small company as well.  [Note: ₹500 crore belongs to IBC NBFC notification, NOT s. 45-IE]

### brbl/A04
N020: You remember the big loan that nobody pays back. The RBI can tell a bank, take this borrower to the insolvency court. But it can do so only when the Central Government has authorised it by an order.  [BR Act s. 35AA: RBI directs IBC resolution ONLY after CG authorisation order]

### brbl/A05
N019: One more company has the same clock, the one that buys up bad loans, an Asset Reconstruction Company. If it loses its registration, it also goes to the Central Government within thirty days. So the two help each other in your memory.  [Same pair: ARC registration cancelled (SARFAESI) → Central Government, 30 days]

### brbl/A09
N062: And two newer sections stand beside it, and they look like twins. A big borrower does not pay for years. Can the RBI tell the bank, take him to the insolvency court? Yes, but only if the Central Government has given it the power. Thirty-five double A.  [s. 35AA: Central Government AUTHORISES RBI → direct banks to start INSOLVENCY (IBC) against a defaulter]

### brbl/A26
N014: The tribunals in the first. The three floors in the second.  [DRT: I (1991) · 3 tiers: II (1998)]

### brbl/B05
N039: One more thing about appeals. If somebody dies in the middle of one, his heirs may go on with it.  [s. 72: death or insolvency → legal representatives or official assignee continue]

### brbl/B09b
N038: Yes, both. The Debts Recovery Tribunal takes claims of twenty lakh rupees and above.  [✓ both · DRT: ₹20 LAKH and above]
N040: No. Each part payment made in time starts three new years. So they run again from September twenty twenty-two.  [✗ LIMITATION ACT, s. 19: PART PAYMENT within time → fresh 3 YEARS]

### brbl/B16
N031: First written notice, and three months without payment. Or five hundred rupees of interest overdue for three months. The banks today have another Act for this, SARFAESI. That comes later.  [After NOTICE + 3 MONTHS unpaid · or interest of ₹500+ unpaid for 3 months · banks: SARFAESI]

### brbl/B17
N039: And where is it defined? You won't find it in the Contract Act. The only definition is in the SARFAESI Act, section two, one, n.  [Defined ONLY in SARFAESI ACT, 2002, s. 2(1)(n) · ✗ not in the Contract Act]
N047: If Jacinta doesn't pay, the bank doesn't have the fish in its hand. So first it writes. Sixty days it gives her.  [SARFAESI s. 13(2): NOTICE, 60 DAYS]
N077: Pledge, the bank, the Contract Act, reasonable notice. Hypothecation, the borrower, SARFAESI, sixty days.

### brbl/B20
N046: Besides the Registrar there's another register, for all borrowers and not only for companies. The central registry, called CERSAI. Old books say thirty days there too. This time limit was removed in January twenty twenty.  [CERSAI (SARFAESI, s. 23): ✗ old 30-day limit removed since 24 JANUARY 2020]

### brbl/C01
N044: No. The Lok Adalat has no such rule. Thirty days, that's ours.  [✗ · 30 DAYS = Ombudsman scheme]

### brbl/C04b
N069: On the same Friday Imran looks through the list of the large loans. One line has turned yellow. Krishna Rice Mills, instalment not received. He looks at it for a long time. He gave it to her, he says softly.  [Next time: the mill's loan, and an Act with a long name: SARFAESI]

### brbl/C05
N002: With what, asks Savitri. With a padlock, says Imran. She pushes a thin book across to him. With this, or not at all. It has a long name, and we say it like a word. SARFAESI. In some papers there were ten to fifteen questions about it. We'll need six classes for it, one after another.  [SARFAESI ACT, 2002 · 10 to 15 questions in some papers]

### brbl/C07
N017: No, that one's from two thousand two. The law that built them is called the Recovery of Debts Act. In it, the first room is in section three, the upper one in section eight.  [✗ RECOVERY OF DEBTS ACT, 1993 · DRT s. 3 · DRAT s. 8]
N031: There's a Debts Recovery Tribunal in Bengaluru, and one in Hyderabad. The mill's in Raichur. The law gives him three places to choose from. The tribunal for the place where the bank took its step. The one for the place where the property is. And the third one? Think of his account.  [DRT of: 1 cause of action · 2 the secured ASSET · 3 the ? that keeps the account]

### brbl/C07b
N003: Seven. So it's our mistake, he says. Yes, says Savitri. And now we'll go there, and see what a tribunal does with a bank's mistake. You'll need four time limits for this, and there are people who mix them up every single time.  [TODAY: what the DRT checks · how fast · one floor higher · when the BANK was wrong]
N006: The deposit of seventy-five per cent. The old sentence was thrown out, and the new one put in its place. If the question is, does section seventeen, two still exist? Yes, but with a different rule inside it.  [old: 75% deposit ( struck down 2004 ) → new: DRT checks the measures]

### brbl/C08b
N005: And if such a company doesn't only buy loans, but wants to take over a whole sick firm in an insolvency? Then it needs much more, a thousand crore. You'll meet insolvency again in a few classes.  [To be a RESOLUTION APPLICANT in insolvency: ≥ ₹1,000 CRORE]
N064: Three hundred crore, and a thousand for insolvency. Fifteen per cent capital. The higher of fifteen and two and a half in receipts. Ask first about management, office and name. And if it's cancelled, thirty days to the Central Government.

### brbl/C09
N038: No. He goes to the Debts Recovery Tribunal, as you know. Section eleven is only for quarrels between banks, A-R-Cs and qualified buyers.  [BORROWER → DRT, s. 17 · s. 11 only: bank, ARC, qualified buyer]

### brbl/C10
N006: The SARFAESI Act, section twenty.  [SARFAESI ACT, s. 20 · CENTRAL GOVERNMENT]
N021: What does it cost? Very little. For a new security, on a loan up to five lakh, fifty rupees, and above that, a hundred. If loans are sold to a reconstruction company, five hundred. And when everything's been repaid and the entry goes out, nothing.  [Form I: loan up to ₹5 LAKH ₹50, above ₹100 · Form III, securitisation or reconstruction ₹500 · Form II, SATISFACTION: NIL]

### brbl/C11
N002: Who did something wrong here, and who may punish whom? With this Act, most people guess that a borrower goes to prison. The truth is different. Its penalties look first at the companies that buy loans, and at the people in their offices. Three amounts, one year, and one question about who's allowed to complain at all.  [PENALTIES under the SARFAESI Act: who · how much · who may complain]
N003: First two amounts out of the past, because they still sit in the options. If a bank didn't file something in the register, it once cost up to five thousand rupees a day. For the bank, and for each officer who was responsible as well.  [OLD, s. 27: no filing with CERSAI → up to ₹5,000 a DAY, bank and officers]
N006: The second old amount was for a reconstruction company that didn't obey the RBI. Five lakh, and ten thousand a day. That's gone too. So if both old amounts stand in the options, cross them out.  [OLD, s. 28: ₹5 lakh + ₹10,000 a day → ✗ omitted, replaced by s. 30A]
N008: And this is the new one, it's been asked seven times. A reconstruction company, or anybody else, doesn't obey a direction of the RBI. Then it can cost up to one crore rupees, or double the amount it was about, whichever is higher.  [s. 30A: up to ₹1 CRORE or 2 × the amount, whichever is HIGHER]
N038: Five marks from Kanakagiri. The Kanakagiri Asset Reconstruction Company hasn't obeyed a direction of the RBI. It was about eighty lakh, and it went on for nine days. Tasneem's in charge of the business, Mahadevappa is a director.  [Case · Kanakagiri Asset Reconstruction · amount ₹80 lakh · 9 days · Tasneem in charge, Mahadevappa director]

### brbl/C12
N063: Outside are the field, pledge and lien, ships and aircraft, and the unpaid seller. Then loans up to one lakh, and whoever has less than a fifth open. No civil court can stop it. The tribunal can, the High Court, and an insolvency.

### brbl/C13
N007: No. The name is new, the year behind it stayed.  [RECOVERY OF DEBTS AND BANKRUPTCY ACT, 1993 ( RDB ACT ) · renamed by the Insolvency Code, 2016]
N065: Because the courts were full, and two committees wanted it. From twenty lakh with interest. For banks, multi-State co-operative ones, reconstruction companies, and debenture trustees. And for debts with and without security, so long as it isn't too late.

### brbl/C14
N008: No. Some have several, others share one. In October twenty twenty-six there were thirty-nine of them in the country, and only five appellate tribunals above them.  [39 DRTs · 5 DRATs ( October 2026 )]

### brbl/C16
N008: Yes, if the reason's good. And there's no upper limit written down for it here. If somebody says fifteen days more at most, then that's from another law, from the insolvency code.  [may be allowed, no fixed cap · ✗ 15 days = insolvency code]
N026: Neither. It's nearly the same time, only in other words. The exam likes to swap the words.  [DRT: 180 DAYS · DRAT: 6 MONTHS]

### brbl/C18
N002: If a firm can no longer pay anyone, it does no good if every creditor pulls at its assets separately. The first one gets the tables, the second one the lorry, and the rest get nothing. So since twenty sixteen there's one law for all of them together, the Insolvency and Bankruptcy Code. Up to fifteen questions in one paper have c  [INSOLVENCY AND BANKRUPTCY CODE, 2016 ( IBC ) · today: whom it covers, and its words]

### brbl/C18b
N011: No. Not in either of the two houses. And not against the Board either, that's the authority that watches over all of this.  [✗ ss. 63, 180, 231 · also not against the INSOLVENCY BOARD ( IBBI )]
N015: No. The Limitation Act counts here as well. For an ordinary debt, three years.  [✗ LIMITATION ACT applies, s. 238A]
N016: And it repealed two very old insolvency laws for individuals—one for the presidency towns from nineteen hundred nine, and one for the provinces from nineteen twenty.  [REPEALED: Presidency-Towns Insolvency Act, 1909 · Provincial Insolvency Act, 1920]
N028: Thirty. And here the upper tribunal can really give fifteen extra days, for a good reason. From the tall house, there's one floor up as well, the National Company Law Appellate Tribunal, N-C-L-A-T. There it's the same, thirty days, and fifteen at most.  [DRT → DRAT · NCLT → NCLAT: 30 DAYS + at most 15]

### brbl/C19
N002: What are the four pillars of the insolvency code? That came in the paper again and again, and nearly always with one in the row that doesn't belong there. Today each one gets a name, a job, and a boss. And after that, the way of the appeal, that was asked fourteen times.  [FOUR PILLARS of the IBC · one wrong option in every list · appeals]
N042: Five marks from Byadgi. Byadgi Chilli Exports Limited is in insolvency. Kasturi would like to run the process. She's a member of an agency, but she isn't registered with the Board yet. Moinuddin, who's run it so far, has caused a loss of twelve lakh, and gained fifteen lakh himself. The owner appeals against an order of the comp  [Case · Byadgi Chilli Exports Limited · Kasturi: member of an agency, not registered with the IBBI · Moinuddin: loss ₹12 lakh, gain ₹15 lakh · appeal o]

### brbl/C20
N002: Not everybody comes through this door in the same way. The bank can knock at once. The supplier has to write first. And the firm itself can knock from the inside. So who may, from how much, and what must they bring along? And in May twenty twenty-six, something important changed there.  [CORPORATE INSOLVENCY RESOLUTION PROCESS ( CIRP ): from how much · who · how]

### brbl/C21
N042: Now let's test five marks with a case study from Savanur. Savanur Cold Store Private Limited is a small firm in insolvency. Neelima runs the process. On day a hundred seventy, the committee wants ninety days more. The first call for offers has gone out, and then the owner makes peace with ninety-two per cent of the lenders. Ther  [Case · Savanur Cold Store Private Limited, MSME · Neelima · day 170 · peace with 92% after the invitation · Yusuf: WILFUL DEFAULTER · supplier 40 / 55]

### brbl/C21b
N022: Somebody starts an insolvency only to destroy a rival. That's fraud. The tribunal can make him pay from one lakh up to one crore.  [FRAUDULENT start of a process: ₹1 LAKH to ₹1 CRORE]

### brbl/C22
N045: Five marks from Hangal. Hangal Rice Bran Limited is in insolvency. Three have lent it money. One bank thirty-three crore, another one twenty-one, and the director's brother six crore. The whole debt is eighty crore, and the suppliers are owed eight crore of it. Sumangala's the interim professional. Lawrence stood guarantor for t  [Case · Hangal Rice Bran Limited · bank A ₹33 crore, bank B ₹21 crore, director's brother ₹6 crore · whole debt ₹80 crore, suppliers ₹8 crore · Sumanga]

### brbl/C25
N040: Five marks from Hampasagara. Hampasagara Bank has sued Lucas for eighteen lakh, before the civil court. Kalavathi, the bank's officer, asks for a Lok Adalat of the district. Lucas is heard, and he agrees. At the table, they settle for fifteen lakh. A month later Lucas is sorry about it.  [Case · Hampasagara Bank v. Lucas · ₹18 lakh, pending in the civil court · DISTRICT LOK ADALAT · Kalavathi · settled at ₹15 lakh]

### brbl/C28
N041: A trustee. Whoever keeps trust money must give it back after fifty years too. Only if somebody honestly bought it from him, for money, that buyer is protected.  [TRUSTEE, s. 10: NO LIMITATION · honest buyer for value: protected]
N043: The Indian one.  [INDIAN Limitation Act, s. 11]

### brbl/C30b
N047: The tribunal. And above everything, the Supreme Court. In the options, they put the Debt Recovery Appellate Tribunal, or D-R-A-T, and the Board of Direct Taxes. Neither hears income tax appeals; the Board only writes circulars.  [ITAT · 4 SUPREME COURT · ✗ DRAT · ✗ CBDT ( circulars, no appeals )]

### brbl/D03
N032: Until March twenty twenty-seven.  [MARCH 2027 ( Limitation Act, article 113 )]

### brbl/D07
N046: You won't find this word in the Contract Act. It's defined in the SARFAESI Act of two thousand two, the law on bad loans.  [defined in SARFAESI ACT, 2002, section 2 ( 1 )( n ) · not in the Contract Act]

### brbl/D15
N016: And the third way. Something happens, and nobody decided it. The time's up. The single venture, like building one bridge, is finished. A partner dies. Or a partner becomes insolvent.  [3. EVENTS ( section 42 ): TERM over · the one JOB done · DEATH · INSOLVENCY of a partner]

### brbl/D17
N065: The members get nothing. It goes to another section eight company with a similar aim, or into the Insolvency and Bankruptcy Fund.  [another SECTION 8 company · or the INSOLVENCY fund · ✗ members]

### ppb/A02
N016: The bank may lend that money freely. Because the customer decides when to withdraw, the legal time limit to go to court for a demand deposit runs from the day of demand, not the day of deposit.  [Bank uses funds freely · limitation runs from date of DEMAND, not deposit]

### ppb/A04b
N049: You should not have to, says Gowri. The papers of all customers go to one central place, the Central KYC Records Registry. In short, CKYCR. And who runs it? CERSAI. The Government of India has authorised it.  [CKYCR = Central KYC Records Registry · operated by CERSAI (authorised by GoI)]
N050: CERSAI was set up as the register of loans against property, so that nobody mortgages the same house to two banks. Then it got the KYC registry too. So not RBI, but CERSAI. Past exams have asked for this name again and again.  [Operator of CKYCR = CERSAI · Central Registry of Securitisation Asset Reconstruction and Security Interest of India]
N091: CERSAI, and ten days.  [CERSAI · 10 days]

### ppb/A08b
N009: And who can send us such an order? Only a civil court. Not an income tax officer, not a Debts Recovery Tribunal, and not another bank. This has come up again and again in past exams.  [Garnishee order: ONLY a civil court · not ITO, not DRT, not a bank]

### ppb/A10
N013: And it ends by itself, if one of the two dies. Or if he loses his mind, or becomes insolvent. A dead man cannot lend his hand, and nobody can sign for a dead man.  [Ends: death · unsound mind · insolvency of either]

### ppb/A22b
N039: But he must not wait until his beard is grey. He has two years, from the day when it happened.  [LIMITATION: 2 YEARS from the cause of action]
N051: The two-year limit is over. Only with a very good reason.  [Limitation: 2 years]

### ppb/B06
N026: Usually it covers the last twelve or thirteen years, and for a full search up to thirty. We also check CERSAI, the central register of loan charges.  [Period: usually 12–13 years, up to 30 · also check CERSAI]

### ppb/B08b
N037: The other clock runs quietly in our cupboard. After three years the paper is too old, and no court will listen to us. That is the limitation.  [LIMITATION: 3 YEARS from the date of the DPN]
N038: How do we stop it? He signs one more line: yes, I still owe you this money. That is an acknowledgement of debt. From that day three new years begin.  [ACKNOWLEDGEMENT OF DEBT (AOD), signed → fresh 3 years (Limitation Act s. 18)]

### ppb/B09
N025: Where is it written? Most people say, in the Contract Act, because the pledge is there. No. It is in the SARFAESI Act of two thousand and two, Section two, sub-section one, clause n.  [Defined in the SARFAESI ACT 2002, s. 2(1)(n) (exam: ]
N043: Five from the paper. One. In which Act is hypothecation defined? A: the Contract Act. B: the SARFAESI Act. C: the Transfer of Property Act.  [1. Hypothecation defined in: A Contract Act · B SARFAESI Act · C Transfer of Property Act]

### ppb/B09b
N046: Five from the paper. One. Which Act governs the assignment of a debt? A: the SARFAESI Act. B: the Transfer of Property Act. C: the Sale of Goods Act.  [1. Assignment of a debt: A SARFAESI · B Transfer of Property · C Sale of Goods]

### ppb/B09c
N018: And if he does not pay, and we have no power to sell? Then it is like the simple one. The bank files a suit, and the court orders the sale. For that we have twelve years.  [Default: SUIT FOR SALE → court decree · limitation 12 YEARS]

### ppb/B09d
N005: Why was it made? Exactly because of such folders. One man, one house, five banks. The registry was set up under the SARFAESI Act, Section twenty, and it has worked since twenty eleven.  [SARFAESI Act s. 20 · working since 2011 · purpose: stop MULTIPLE FINANCING on one property]
N042: Five from the paper. One. Why was CERSAI set up? A: to fix interest rates. B: to stop several loans on one property.  [1. Purpose of CERSAI: A interest rates · B stop multiple loans on one asset]

### ppb/B12b
N021: It is founded like every company, under the Companies Act. But it may only work if RBI has registered it, under the SARFAESI Act, Section three.  [Company under the Companies Act · REGISTERED WITH RBI, SARFAESI Act s. 3]

### ppb/B12c
N004: For a very long time banks had to wait for the court, ten years, fifteen years. So in two thousand and two Parliament made the SARFAESI Act.  [SARFAESI ACT 2002]
N018: Thimmaiah wipes the glue from his fingers. This glue does not stick everywhere, he says, and neither does the Act.  [SARFAESI does NOT apply to (s. 31):]
N025: You also met this Act with the big public book, CERSAI, Section twenty. Whoever is in it, is paid first.  [CERSAI: s. 20]
N026: But suppose the showroom sells for only forty lakh, and twenty lakh is still unpaid. Then we need somebody who can say, you must pay. That is the same D-R-T, and now we go there ourselves.  [DEBTS RECOVERY TRIBUNAL (DRT)]
N030: Below that we go to the ordinary civil court, or to a Lok Adalat. And one odd case from a past paper: a bank credited a cheque to the wrong customer, and he spent the money. That is not an unpaid loan, so the answer there is a civil suit.  [Below Rs 20 lakh: CIVIL COURT, Lok Adalat · money credited by mistake to a wrong customer: civil suit]
N048: To the D-R-T, within forty-five days.  [DRT · 45 days]

### ppb/B13
N003: Not the strongest one. One tribunal decides for all, and one law says how. That is the Insolvency and Bankruptcy Code of twenty sixteen, the I-B-C.  [INSOLVENCY AND BANKRUPTCY CODE (IBC), 2016]
N012: Latha's company is late with two crore. We go to the tribunal, and it says yes. From this day a silence falls over the hall.  [Tribunal admits the case → insolvency commencement date]
N013: Nobody can sue her now. Nobody can take a machine out, not even us, with our SARFAESI notice. The word for it is moratorium.  [MORATORIUM, s. 14: no suits, no transfer of assets, no SARFAESI action]
N021: And how long may all this take? One hundred and eighty days. If it is hard, ninety more, but only once.  [CIRP (corporate insolvency resolution process): 180 DAYS + one extension of 90]
N026: For micro, small, and medium companies there is a shorter way, where they bring a ready plan like a packed lunch box. It is called pre-packaged insolvency, and it must finish in one hundred and twenty days.  [PRE-PACKAGED process (PPIRP), for MSMEs: 120 DAYS · plan within 90 days]
N028: And a new one came in with the same Act, a creditor-initiated process that lenders can start. If you see that phrase in the paper, it is not a printing mistake.  [NEW 2026: CREDITOR-INITIATED Insolvency Resolution Process (CIIRP)]
N042: Five from the paper. One. Who decides about the insolvency of a single person? A: N-C-L-T. B: D-R-T. C: the High Court.  [1. Individual: A NCLT · B DRT · C High Court]
N058: One of the women has sat down at her machine again, only to try it. It runs. Everybody looks at her.  [Next: Lok Adalat, and how old a claim may be]

### ppb/B13b
N002: Eranna, an old potter, owes Kadamba Bank four lakh. He would give three today, if we stop writing letters. You were asked for a place where both sides can make peace. You are sitting in it. This is a Lok Adalat, a people's court.  [Homework → LOK ADALAT, people's court]
N012: There is also a Lok Adalat that does not go home on Sunday evening. The permanent one, for buses, post, water, power, and other public services.  [PERMANENT LOK ADALAT: PUBLIC UTILITY services]
N016: You know this clock from the loan papers. It is the limitation period, and for an ordinary loan it runs three years.  [Ordinary loan, promissory note: 3 YEARS]

### ppb/BR
N043: At CERSAI. A charge of a company also goes to the Registrar, within thirty days.  [CERSAI · companies: ROC within 30 DAYS]
N063: The SARFAESI Act, sixty days.  [SARFAESI ACT 2002, s. 13(2): 60 DAYS]
N066: To the Debts Recovery Tribunal, within forty-five.  [DRT, 45 DAYS]
N070: The Insolvency and Bankruptcy Code. One crore.  [IBC 2016, NCLT: default of Rs 1 CRORE]

### rbwm/B05b
N049: Who runs this register? An institution with a long name, short C-E-R-S-A-I, CERSAI. It has been asked sixteen times.  [Run by CERSAI, since 26 NOVEMBER 2015 (asked 16 times)]

### rbwm/B19
N009: And only then legal action, Lok Adalat, the tribunal, or enforcing the security.  [4. LAW: Lok Adalat · Debts Recovery Tribunal · SARFAESI]

### rbwm/B19b
N015: There is also a permanent Lok Adalat for public utility services like water, electricity, and transport; it goes up to one crore, and unlike the regular Lok Adalat, if the two sides do not agree, it decides on its own.  [PERMANENT Lok Adalat: public utility services · up to Rs 1 CRORE · can decide]
N018: And the one of twenty-six? For that there is a court which does only this, the money owed to banks. The debts recovery tribunal, D-R-T.  [DEBTS RECOVERY TRIBUNAL (DRT)]
N041: Now the case from the paper. A company owes the bank five crore. The bank goes to the tribunal.  [Case from the paper: bank claims Rs 5 crore, at the DRT]
N046: Put them side by side. The people's court, up to twenty lakh, by agreement, no appeal.  [LOK ADALAT: up to 20 lakh · agreement · NO appeal]
N047: The tribunal, from twenty lakh, by judgment, with an appeal in thirty days.  [DRT: from 20 lakh · judgment · appeal in 30 days]
N075: At table seven the next name is called. Nobody gets up, and then, slowly, two people do.  [Next: SARFAESI]

### rbwm/B20
N047: So forty-five down below, and thirty above.  [DRT 45 · DRAT 30]
N052: Forty-five, he defends himself. Thirty, he goes higher. And half the debt he deposits.  [45 to DRT · 30 to DRAT · 50 % deposit]

### rbwm/B20b
N005: This law has four fences. Behind each one, the bank must go another way.  [SARFAESI does not apply to:]
N052: Now some practice. In Navalgund, Aishwarya of Bennihalla Commercial Bank must say of four loans, SARFAESI or not.  [Case: Bennihalla Commercial Bank, Navalgund · Aishwarya]

### rbwm/B22
N054: For a home loan the time counts from the day when all the money has been paid out, or from the day when the mortgage is entered in the central register, whichever is later.  [Mortgage: from FULL DISBURSEMENT or CERSAI registration, the LATER]

### rbwm/D12
N048: And how long can the bank wait before going to court? To claim the money or ask for a sale of the house, the limit is twelve years.  [LIMITATION: money or sale: 12 YEARS]

### rbwm/D12b
N005: It was set up under the SARFAESI Act of two thousand two, and it is a government company.  [Under the SARFAESI ACT, 2002 (Section 20) · a GOVERNMENT company]
N026: But if a director mortgages his private house for the company's loan, it does not go to the Registrar of Companies. It is not the company's house.  [DIRECTOR's private house: sub-registrar + CERSAI, NOT the Registrar of Companies (asked)]

### ieifs/A16
N058: These are steps of supervision. A Lok Adalat, where a bank and a borrower settle a small case, is not one. That is a way to get money back, not a way to watch banks.  [LOK ADALAT = recovery, NOT supervision]

### ieifs/B01
N036: So what is right for one need not be right for all. That is the limit of the small view.  [Limitation of MICRO: it cannot explain the whole · it often assumes perfect competition and rational people]

### ieifs/C02
N028: Bad loans should go to companies that do only this. Out of that came the asset reconstruction companies, and the SARFAESI Act of two thousand two, which helps banks recover security from bad loans faster.  [ASSET RECONSTRUCTION COMPANIES → SARFAESI ACT, 2002]
N045: Debt recovery tribunals come from the first visit, not the second.  [TRIBUNALS ← 1991]

### ieifs/C03
N019: In ninety-three come the special courts for bank debts, the debt recovery tribunals.  [1993: DEBT RECOVERY TRIBUNALS]
N022: In two thousand two came the SARFAESI Act, which lets a bank take the security of a bad borrower without going to court.  [2002: SARFAESI ACT, security WITHOUT a court]
N027: And much later, in twenty sixteen, India added the Insolvency and Bankruptcy Code to resolve failing borrowers, covering companies as well, not just individuals.  [INSOLVENCY AND BANKRUPTCY CODE, 2016: companies too, not only individuals]

### ieifs/C11
N033: Add one more letter, section thirty-five AA, and we are at bad loans. If the government authorises it, the Reserve Bank can direct a bank to take a borrower to the insolvency court.  [SECTION 35AA: RBI, authorised by the Central Government, directs a bank to start INSOLVENCY against a defaulter]
N034: And under section thirty-five AB, the Reserve Bank can issue directions to resolve any other stressed assets, even outside insolvency court.  [SECTION 35AB: directions on STRESSED ASSETS]

### ieifs/C23
N005: Begin with the older idea. In ninety-eight the second Narasimham committee said, let there be companies that buy bad loans.  [NARASIMHAM COMMITTEE II, 1998 → ASSET RECONSTRUCTION COMPANIES (ARCs)]
N006: They are called asset reconstruction companies, and since the SARFAESI Act of two thousand two they exist.  [SARFAESI ACT, 2002]
N007: The first committee of the same man, in ninety-one, brought the special courts for loans. Do not swap them.  [NARASIMHAM I, 1991 → Debt Recovery Tribunals]
N009: The National Asset Reconstruction Company Limited. It collects the large bad loans, those of five hundred crore and more.  [Takes stressed loans of Rs 500 CRORE and more each · about Rs 2 LAKH CRORE in all]

### afm/A11
N021: Does double entry have any limitations? Yes, two. It needs trained people and more books. And it does not find every mistake.  [DOUBLE ENTRY, weak points: more COST and work · does NOT find every error]

### afm/C22
N059: Keep one small limitation in mind before we move on: the simple textbook NPV does not adjust for inflation separately.  [basic NPV: INFLATION not directly included]
