# TWIN_24: NBFCs, housing finance companies, asset reconstruction, microfinance, and their numbers: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_24.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/A14
N017: An NBFC factor must earn at least half its income from factoring, and keep at least half its assets in it.

### bfm/A21
N058: AD Category-Two covers banks, NBFCs, or two-year FFMCs and Forex Correspondents averaging fifty crore annual forex turnover.

### bfm/B06
N017: Non-banking financial companies, NBFCs, follow the same corporate rating table today. In November twenty twenty-three RBI had added twenty-five percentage points to their weights, and from April twenty twenty-five that add-on was rolled back. So any exam option still using the old extra twenty-five points is out of date.

### bfm/B11
N066c: And a finance company, an NBFC? It is inside, and RBI holds one company to twenty percent. A gold loan company is much tighter: seven point five percent of capital funds.  [One NBFC: 20 % · gold loan NBFC: 7.5 % of capital funds]

### bfm/B11b
N028a: Under RBI's Securitisation Directions, these exact five percent and ten percent MRR slabs apply equally to NBFCs and other regulated lending institutions acting as originators, not just commercial banks.
N028c: Watch how questions frame this: some papers ask for the MRR as a typed figure with no options, and an RMBS question may name an NBFC originator to tempt you into picking ten percent instead of five.
N077a: Seven exam-style questions now, with fresh numbers. Question one, no options: an NBFC securitises seven hundred and forty crore of twenty-five-year residential home loans as RMBS. Find the exact minimum MRR in crore.
N077b: Thirty-seven crore: RMBS always carries five percent MRR regardless of maturity, and the same RBI slab applies to NBFCs, so seven hundred and forty times five percent equals thirty-seven.

### bfm/B14b
N026a: Put one more item in that one hundred percent RSF bucket: all loans granted to other financial institutions with residual maturity of one year or more, such as an eighteen-month inter-bank or NBFC term loan, because long-term financial-sector lending is treated as illiquid structural exposure.
N035i: One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point 

### bfm/C02
N013: Term Money opened wider on thirty November twenty twenty-six: All India Financial Institutions, or AIFIs like NABARD and SIDBI, and most Non-Banking Financial Companies, or NBFCs, may now both borrow and lend there.
N023b: And eligible NBFCs may borrow in Term Money up to two hundred percent of their NOF.
N095: The discount is collected up-front. Bills discounted by NBFCs qualify for rediscounting only if they arise from sales of commercial vehicles and two- or three-wheelers.

### bfm/C02b
N096: False. Under RBI's twenty twenty-five Rupee Interest Rate Derivatives Directions, mutual funds, NBFCs, insurers, corporates, and non-residents all use MIBOR Overnight Index Swaps, MIBOR-OIS, contracts swapping a fixed rate for floating overnight MIBOR.

### bfm/C09b
N017a: Credit derivatives have four groups of market-makers: scheduled commercial banks, leaving out small finance, payments, local area, and regional rural banks; standalone primary dealers; upper and middle layer NBFCs, the larger RBI-categorised non-bank lenders, including housing finance companies; and five All India Financial Inst

### abm/C03
N040b: Second, can Bhima Bank also reach a small borrower through a finance company, an NBFC? Yes. The bank lends to the NBFC, and the NBFC lends on to the borrower. For a farmer, his term loan counts up to ten lakh. For a small business, up to twenty lakh. And all such NBFC on-lending loans together can make up at most five per cent o  [Through an NBFC (on-lending): agriculture term loan ₹10 lakh · MSE ₹20 lakh per borrower · overall cap 5 % of total PSL]

### abm/C03b
N030: Ignore the two hundred fifty crore rupees of Tier Two capital. Five hundred multiplied by twenty per cent gives one hundred crore rupees for a single borrower, and five hundred multiplied by twenty-five per cent gives one hundred twenty-five crore rupees for a connected group.  [Answer: Single = ₹100 cr (500 × 20 %) · Group = ₹125 cr (500 × 25 %) · C Reference Card (not read in full): NBFC limits — Single non-gold NBFC 20% Tie]
N030a: What if the borrower is itself a finance company, an NBFC? For a single NBFC, the ceiling is twenty per cent of Tier One. Old papers say fifteen, but that has changed. For a group with NBFCs in it, the ceiling is twenty-five per cent.  [Single NBFC: 20 % of Tier 1 (old 15 %) · Group with NBFCs: 25 % of Tier 1]
N030b: But for an NBFC that lends mostly against gold jewellery, the ceiling is much lower: seven and a half per cent — and notice the base here — of total capital, meaning Tier One plus Tier Two. If that gold-loan NBFC lends the extra money onward to infrastructure, the ceiling rises by five per cent to twelve and a half per cent.  [Gold-loan NBFC (gold loans ≥ 50 % of assets): 7.5 % of Tier 1 + Tier 2 · up to 12.5 % if on-lent to infrastructure]

### abm/C04b
N077: Second, a company that is not listed, if its net worth is two hundred fifty crore rupees or more. NBFCs have the same limit. And if a company must follow Ind AS, the other companies of its group follow it too.  [Ind AS Mandatory — Group 2: Unlisted companies & NBFCs with Net Worth ≥ ₹250 crore (+ group entities)]

### abm/C12
N048a: And who may issue Commercial Paper? Companies and finance companies can issue it without the old four-crore net worth rule, which is gone; today only other eligible bodies, like a co-operative society or a Limited Liability Partnership, need a net worth of one hundred crore rupees.  [CP issuers: companies, NBFCs, AIFIs, REITs / InvITs · other body corporate, co-operative society, LLP: net worth ≥ ₹100 crore · old ₹4 crore rule ✗]
N050: Fourth, because Commercial Paper is completely unsecured, how does an investor know the company can repay? The Reserve Bank sets a strict quality floor: all fund-based facilities of the issuer from banks, financial institutions, and NBFCs must be classified as Standard, and the minimum credit rating from a SEBI-registered Credit  [CP Eligibility: Standard asset status + minimum credit rating A3 (SEBI)]

### abm/C13
N038: First, a bank can rediscount only usance bills held by other banks; it must not rediscount bills earlier discounted by NBFCs, except bills arising from the sale of light commercial vehicles and two or three wheelers.  [N: 'No rediscounting of NBFC bills EXCEPT LCVs & 2/3-wheelers']
N051: The original three participants are MSME Sellers, Buyers, and Financiers — meaning banks and NBFC-Factors permitted under the Factoring Regulation Act, two thousand eleven.  [N: 'Core 3: (1) MSME Sellers · (2) Buyers · (3) Financiers (Banks & NBFC-Factors)']

### abm/C19
N050: Two limits are about money. For a bank, the debt must be more than one lakh rupees, and for a non-banking finance company, at least twenty lakh. And the unpaid amount must be at least twenty per cent of the principal and interest.  [C: 'Smallest-Loan Rules (s. 31h & 31j): Debt must EXCEED ₹1 lakh AND amount due >= 20% of principal + interest (NBFCs: ₹20 lakh)']

### abm/C20
N069: Who can join? Three groups. Commercial banks, but not Small Finance Banks, Local Area Banks or Regional Rural Banks. Then the All-India financial institutions. And the non-banking finance companies, NBFCs for short, with housing finance companies among them.
N090: And the bank has its own plan: co-lending with an NBFC. The bank gives ninety per cent at nine per cent interest, and the NBFC ten per cent at fifteen. The NBFC starts the loan. It offers to cover eight per cent of the losses, and it will pass on the bank's share on day twenty.

### abm/C22
N074d: Who can get this help? Companies and special-purpose vehicles for projects, municipal corporations, and finance companies, NBFCs, which take no deposits and have assets of one thousand crore or more.  [PCE for: companies / SPVs · municipal corporations · non-deposit NBFCs, assets ≥ ₹1,000 cr]
N088: A finance company also stands at twenty per cent, and another bank at twenty-five. The one trap is a finance company whose main business is gold loans. For it the limit is much smaller, seven and a half per cent, and it is taken on the total capital.  [NBFC 20 % (group 25 %) · bank 25 % of Tier 1 · NBFC with 50 % or more in gold loans: 7.5 % of TOTAL capital (12.5 % if the extra is on-lent for infras]

### abm/C23
N057: Now the capital. For each loan RBI gives a risk weight. The higher the weight, the more capital the bank keeps. For a company, triple A is twenty per cent, double A thirty, single A fifty, triple B one hundred. Double B and below is one hundred fifty.  [Long-term Corporate & NBFC (excl. CIC) Risk Weights: AAA 20% · AA 30% · A 50% · BBB 100% · BB & below 150%]

### abm/C28
N009: Another bank can also buy, or a finance company, or an institution such as NABARD. But the old owner cannot come back through another door. Those whom the insolvency law bars, under section twenty-nine A, cannot buy.  [Also: banks, small finance banks, AIFIs, NBFCs, HFCs · NOT: persons barred by Section 29A of the insolvency code]

### abm/D08
N028a: Is it the same for a finance company, an NBFC? No. It does not ask first. It only informs RBI, within one month, on Form A.  [NBFC: no prior approval · informs RBI within 1 month · Form A]
N028b: And how many banks may one audit firm take in a year? Four commercial banks, and among them only one from the public sector. On top of that, eight urban cooperative banks and eight NBFCs. Four, eight, eight.  [One firm in a year: 4 commercial banks (at most 1 PSB) · 8 UCBs · 8 NBFCs]

### abm/D10
N070a: For listed companies SEBI says the same in its own rules, in Regulation twenty-two. And the finance companies, the NBFCs? From the Middle Layer upwards, RBI wants a whistle-blower system for directors and staff.  [Listed: SEBI LODR reg. 22 · NBFC Middle and Upper Layer: RBI]

### abm/D11
N012: One floor up is the Middle Layer. Here are those with one thousand crore and more. And every company that may take fixed deposits from the public, even if it is tiny.  [Middle Layer: ₹1,000 crore and above · every deposit-taking NBFC, any size]
N014: Some companies always live on the same floor, however big they are. The lending platforms where people lend to people, P-two-P, and the account aggregators, who only carry your bank data to a lender when you say yes, always stay in the Base Layer.  [Always Base: P2P · Account Aggregator · NOFHC · Type I NBFC]
N013a: Two more that you will always meet on the first floor are the primary dealers, who deal in Government bonds, and the infrastructure debt funds. And two more live downstairs for ever. One is the Non-Operative Financial Holding Company, which only holds the shares of a bank's group. The other is the company that takes no public mo  [Always Middle: SPD · IDF-NBFC · all deposit takers // Always Base: P2P · AA · NOFHC · Type I (no public funds, no customers)]
N013b: And the companies of the Government? For years they had an easier life. Since June twenty twenty-six they go to their floor by size, like everybody else.  [Government NBFCs: old exemptions withdrawn, June 2026]
N020: Back to the three small companies. RBI has seen this trick before. You cut a big company into three pieces, and every piece is small. So for the Middle Layer RBI adds up all finance companies of one group.  [Same group: total assets of all its NBFCs are added]
N039x: The normal loan company has a name in the papers, Investment and Credit Company, ICC. So for ICC, MFI and factor it is ten.  [NBFC-ICC · NBFC-MFI · NBFC-Factor: ₹10 crore · P2P, Account Aggregator: ₹2 crore]
N041a: The people at the top may not be everywhere at the same time. From the Middle Layer upwards, a top manager holds no post in a second big finance company. And an independent director sits at three such tables at most.  [Middle / Upper: top managers in one NBFC only (subsidiary allowed) · independent director: at most 3]
N058a: There is one special guest, the gold loan company. It needs Tier One of twelve per cent, wherever it lives.  [Gold-loan NBFC: Tier 1 12 % · total 15 %]
N058b: And a microfinance company, which gives very small loans to poor families? Its name must be true. At least sixty per cent of its assets have to be microfinance loans. Old books say seventy-five.  [NBFC-MFI: at least 60 % of total assets (net of intangible assets) in microfinance loans · old: 75 %]

### abm/D12
N006: For a bank he is right. But here he is wrong on two points. The rules for finance companies open two small doors.  [NBFC: two small doors]
N040a: Now the new rule. From the first of April, twenty twenty-seven, every finance company needs a compliance head and an audit head. The ground floor too. Only there, a suitable senior person is enough.  [From 1 April 2027: CCO and Head of Internal Audit in EVERY NBFC · Base Layer: 'suitably senior']

### abfm/A04
N035: Two, the others. Finance companies and fintechs lower their price, and our margin gets thin. Three, the digital wave. It makes every payment cheaper for us. But does it take our risk away? No. It only brings another kind: hackers, and outside firms that we depend on.  [Banking macro link 2 & 3: Fintech/NBFC rivalry squeezes NIMs · Digital cuts cost but adds cyber/ops risk]

### abfm/B02b
N017: And must the company save up for the day when it pays back? It was like that for all once, with a debenture redemption reserve. Today a listed company, a bank, or a registered finance company doesn't need one. Other companies still set aside ten per cent.  [DEBENTURE REDEMPTION RESERVE (DRR): listed companies, banks, NBFCs: 0% · unlisted companies: 10% of outstanding debentures]

### abfm/D07
N027: Three of them are allowed in India. For the third one the platform needs a licence from R-B-I as a non-banking company. And the fourth one, shares to anybody through a website? SEBI says no. That would be a public issue without any of its protection.  [P2P: platform = NBFC-P2P, regulated by RBI · EQUITY crowdfunding from the public: ✗ not permitted ( SEBI )]

### abfm/D10
N027: It may, but only a little. Since January twenty twenty-six, one bank may hold ten percent of a scheme at most. And all banks and financial companies together, twenty.  [RBI, from 1 JANUARY 2026: one bank or NBFC ≤ 10% of a scheme · all together ≤ 20%]

### brbl/A02
N044b: Two questions, two answers. Appointing the chairman of a bank belongs to the other law, the Banking Regulation Act. Replacing the board of a troubled non-banking finance company is in this Act. Since twenty nineteen the RBI may do that.  [Scheduled bank chairman → BR Act (NOT RBI Act) · NBFC board supersession → s. 45-IE RBI Act (2019)]
N084: Only the first, since twenty nineteen. Bank chairmen belong to the Banking Regulation Act.  [True: (2) s. 45-IE NBFC supersession & (4) s. 19 prohibited · s. 49 Bank Rate ≠ Repo Rate]

### brbl/A03b
N015: Now your folder, Anasuya. You are right in one thing. The red book is for banks, and this is no bank. But go back to the brown one, to the RBI Act. There is a whole chapter in it that was written for you, Chapter Three B.  [Finance company (NBFC) → RBI Act, Chapter IIIB]
N017: A finance company, NBFC for short, needs two things before it gives its first loan. A certificate of registration from the RBI. And enough money of its own, which is called the Net Owned Fund.  [s. 45-IA · RBI Certificate of Registration + statutory NOF]
N020: We did well last year, says Anasuya, five crore of profit. I promised the family that all of it goes to them. Mubina only looks at her.  [Anasuya: 'Can our NBFC pay out 100% of profit as dividend?']
N022: Can the RBI also give us orders, asks Anasuya, in the middle of the year? It can. To all finance companies together, or to yours alone. The law gives it that power in section forty-five JA.  [s. 45JA(1) · RBI binding directions (general or to one NBFC)]
N023: Vikrant knows this from the other side. In my bank it is always section thirty-five A, he says. The RBI writes, and we obey. That is the twin of it, says Mubina. Thirty-five A for a bank, forty-five JA for a finance company.  [Parallel: s. 45JA (NBFCs) ↔ BR Act s. 35A (banks)]
N027: It goes like a doctor, says Mubina. First a bandage, then a small operation, then a big one. Much of it is new since twenty nineteen, after some large finance companies had fallen.  [RBI's 5-step NBFC enforcement ladder (sharpened in 2019)]
N030: He gets no compensation for the lost chair. And there is one company where the RBI cannot do this: the finance company that the Government owns.  [s. 45-ID: excludes Govt NBFCs · No compensation]
N031: And the big operation takes away the whole Board. An Administrator comes and runs the company, for up to five years. Again, not in a Government company.  [Step 3 · s. 45-IE: supersede non-Govt NBFC board up to 5 years + Administrator]
N032: Five years, asks Vikrant? For the Board of a bank I have learnt six months, and twelve months in all. Both are right. With a bank, it must go fast, because the whole town has its salary there. With a finance company, the law gives more time.  [Compare: NBFC s. 45-IE = up to 5 yrs · Bank s. 36ACA = 6 months (max 12 months)]
N033: If you meet a size of five hundred crore rupees in such a question, do not fall for it. That number comes from the insolvency law. The RBI can replace the Board of a small company as well.  [Note: ₹500 crore belongs to IBC NBFC notification, NOT s. 45-IE]
N034: The Administrator is not left alone. The RBI can give him a committee of at least three people with experience. And who pays them all? Not the RBI. The company pays its own doctors.  [s. 45-IE(5)-(9) · Advisory committee ≥ 3 members · Paid by NBFC (not RBI) · No compensation]
N035: And if the company cannot be healed as it is? Then the RBI may draw up a plan for it, a scheme of resolution. That is section forty-five M-B-A. It keeps the damage away from everybody else.  [Step 4 · s. 45MBA (2019): statutory resolution schemes for NBFCs]
N036a: And it may look at the whole family of the company. By section forty-five N double A, it can ask for the papers of the other companies in the group, and it can send inspectors there too.  [s. 45NAA: papers, inspection and audit of GROUP COMPANIES of the NBFC]
N037: And then there is the punishment. The worst is for the man who never asked for a certificate at all, and simply opened his shop. He goes to prison for one year at the least and five at the most, and pays a fine from one lakh up to twenty-five lakh.  [Step 5a · s. 58B(4A) unregistered NBFC: 1–5 yrs jail + ₹1 lakh–₹25 lakh fine (old fine: ₹1–5 lakh)]
N042: Up to five years, and the company pays.  [NBFC (non-Government): up to 5 years · advisers paid by the company]
N043: Anasuya wants to see such a file from inside. So come down to Palakkad in Kerala, to Bharathapuzha FinServe. It is a private company. Its Board has had two letters from the RBI, and both went into a drawer.  [5-Mark Case · Bharathapuzha FinServe Ltd, Palakkad, Kerala (non-Govt NBFC)]

### brbl/A04
N041: In twenty twenty the teacher got a longer stick. Some co-operative banks had failed, and people stood in front of closed doors for months. Now the RBI can join a sick co-operative bank with a healthy one, and it need not freeze the accounts first.  [2020 amendment, s. 45: scheme of amalgamation or reconstruction WITHOUT a moratorium first]

### brbl/A05
N025: For a full bank, a universal bank as they call it, the RBI knows two kinds of founders. One is a person who has worked for ten years high up in a bank or in finance. The other is a finance company in Indian hands, which has done well for at least ten years.  [Universal Bank promoters: resident professionals, 10 years' senior experience · resident-controlled private NBFC, 10+ years' good record]
N028: We have no factory, says Anasuya. Then look at the money, says Mubina. One thousand crore of its own, and not only on the first day. If the group has other companies as well, a holding company must stand between them and the bank. And for the old branches of the finance company, it must ask the RBI first.  [NBFC conversion: Rs 1,000 cr net worth (old 2016: Rs 500 cr) · NOFHC if group entities · prior RBI ok for branches]
N036: There a finance company needs only five good years, and so does a microfinance company, or a local area bank. But a single person still needs his ten years high up in banking. In both forms, ten for the person.  [SFB promoters: individuals 10 years' senior experience · companies, societies, NBFCs, MFIs, LABs 5 years' record]
N052: Who cannot be one? Another commercial bank, except a payments bank. Nor a co-operative bank. And no finance company or farm society that takes deposits. There was also a Business Facilitator, who only brought the customers. He disappears in April twenty twenty-seven.  [Barred as BC: Commercial banks (PBs allowed) · Co-op banks · Deposit-taking NBFCs & PACS]
N057: Now a five-mark case in Kurnool, with two worried people. Deepika works for Kabini Finserve, a finance company in Indian hands. It has made a profit for twelve years. Sanjay is the secretary of the Board of Tamirabarani Commercial Bank, and he has not slept.  [Case · Kurnool · Deepika, Kabini Finserve (NBFC, 12 years) · Sanjay, Tamirabarani Commercial Bank]

### brbl/A09
N011: And what if a finance company which may take deposits does not pay back at the end? There is a tribunal for company matters, the National Company Law Tribunal, or NCLT. It can order the company to pay, even if nobody has complained.  [s. 45QA: NBFC does not repay a matured deposit → NCLT orders repayment, on application or on its own]

### brbl/A10
N038: No. This stands in another law, the RBI Act, and that one was not changed here. So with a finance company it is still one person. Section forty-five QB. For the rest it is the same. A child can be named, with an adult who receives it. And when the nominee is paid, the company is discharged.  [NBFC deposits: s. 45QB, RBI Act: ONE nominee (not changed in 2025) · BANK deposits: up to 4]

### brbl/A12
N053: A small urban co-operative that is not scheduled comes in once it has fifty crore of deposits. And finance companies once they have one hundred crore of assets.  [Commercial banks, RRBs, State and Central co-operative banks, scheduled UCBs · non-scheduled UCB: deposits ≥ ₹50 crore · covered NBFCs: assets ≥ ₹100 ]

### brbl/A14b
N020: For finance companies this stands in the RBI Act itself, in section forty-five M double A. The auditor does not do what the RBI told him, and then he is out for up to three years. And out everywhere, with every institution that the RBI looks after.  [s. 45MAA, RBI ACT (since 2019): auditor of an NBFC → debarred up to 3 YEARS, from ALL RBI-regulated entities]
N021: Two old answer keys say that this section is for the auditors of banks. That is not exact. It is for finance companies. For banks, the RBI has its own framework, and the number is the same. Three.  [s. 45MAA = NBFC auditors · banks: RBI's enforcement framework · both: max 3 years]
N033: One small extra point on finance companies: their auditor must do one thing without being asked. He looks whether the company has sent its papers on the deposits to the RBI. If not, he tells the RBI himself.  [s. 45MA: NBFC auditor must check the deposit returns, and REPORT to RBI if they were not sent]

### brbl/A15b
N029: For finance companies it is another law, the RBI Act, section forty-five N. And since two thousand nineteen the RBI may also ask about the other companies of the group.  [NBFC: s. 45N, RBI ACT · GROUP COMPANIES: s. 45NAA (since 2019)]

### brbl/A16b
N013: Who must follow the RBI's amalgamation rules of twenty twenty-five? The normal commercial banks. A foreign bank isn't among them.  [RBI Directions 2025: commercial banks (✗ foreign banks); partner may be SFB, LAB, payments bank or NBFC]

### brbl/A17
N021: With finance companies it looks similar. There the RBI can go to the court too. Their clock runs for five working days, and that rule is in the RBI Act.  [NBFC: s. 45MC, RBI ACT: RBI petition · demand not met in 5 working days + RBI certificate]

### brbl/A18
N033: Whoever runs a finance company without being registered goes to prison for at least one year, and at most five. And he pays between one lakh and twenty-five lakh.  [s. 58B(4A): NBFC WITHOUT REGISTRATION: 1 to 5 YEARS + ₹1 lakh to ₹25 lakh]
N034: And if a finance company takes deposits that it isn't allowed to take? Three years, and up to twice the deposits.  [s. 58B(5): unauthorised NBFC deposits: up to 3 YEARS + up to TWICE the deposit]
N036: And the RBI can punish finance companies itself, under fifty-eight G. For small things twenty-five thousand. For large things ten lakh, or twice the sum. And here they have thirty days to pay, not fourteen.  [s. 58G: RBI penalty on NBFC: ₹25,000 · or ₹10 LAKH / TWICE the amount + ₹1 lakh a day · pay in 30 DAYS]

### brbl/A23
N023: And who may promote one? A mobile phone company, a chain of supermarkets, a finance company, somebody who already runs a wallet. But he must have a clean record for five years. And residents of India must own and control the promoter.  [Who may apply: mobile company, supermarket chain, NBFC, wallet issuer, BC · 5-year clean record · owned and controlled by RESIDENTS]
N082: That isn't a bank at all, says Vikrant. But it lends like one, says Mubina. And who watches it? Then it's quiet for a moment, and one only hears the paper rustle.  [Next time: finance companies, the NBFCs]

### brbl/A24
N004: There is one thing that you can never do at the lion. Put in money today and take it out tomorrow with a cheque. Demand deposits are only for banks.  [NBFCs CANNOT accept DEMAND DEPOSITS]
N006: Then why do we need them? Because they go where no bank goes. The truck with one owner, the woman with a loom. The law speaks of credit to the last mile. Of all loans to small firms, nearly twelve in a hundred come from them.  [Role: LAST-MILE CREDIT, unbanked and underserved · 11.7% of bank + NBFC credit to MSMEs]
N007: And measured against the G-D-P, everything the country produces in a year, their loans were thirteen point six per cent, in the year up to March twenty twenty-four.  [NBFC credit = 13.6% of GDP (2023-24)]
N016: More than half of what you own must be loans, shares and such things. And more than half of what you earn must come from them. Both at once. Then you are an N-B-F-C.  [1. FINANCIAL ASSETS > 50% of total assets AND 2. income from them > 50% of gross income]
N022: There is a new exception, and it came up already. Some companies only move the money of one family. They take no money from the public, and they have no customers. The rule book calls it an N-B-F-C without public funds and customer interface. If their group stays below one thousand crore, they need no certificate.  [TYPE I NBFC: no PUBLIC FUNDS + no CUSTOMER INTERFACE + group assets below ₹1,000 CRORE → no registration needed]
N027: Today there are three amounts, ten crore, two crore and three hundred crore. Ten crore is for the usual ones. Those who lend, the micro lenders, and those who buy unpaid bills, the factors.  [₹10 CRORE: NBFC-ICC (investment and credit) · NBFC-MFI (micro finance) · NBFC-FACTOR]
N030: And three hundred crore for the very large tasks, for roads, ports and power. The infrastructure finance company, and the infrastructure debt fund.  [₹300 CRORE: NBFC-IFC (infrastructure finance) · IDF-NBFC (infrastructure debt fund)]
N035: One floor up, the middle layer. From one thousand crore on. And a company that takes deposits always lives here, even if it is tiny. Remember this sentence, it alone has decided many questions.  [MIDDLE LAYER (ML): ₹1,000 CRORE and above · + EVERY DEPOSIT-TAKING NBFC, whatever its size]
N052: Four of these companies are asked by name. First, the micro lender. He gives small loans without security, to families that earn up to three lakh rupees a year.  [NBFC-MFI: loans WITHOUT COLLATERAL · household income up to ₹3 LAKH a year]
N054: Second, the infrastructure finance company. Again seventy-five per cent of its assets, here in things like roads and power. It needs a rating of at least A. And its capital must be fifteen per cent, ten of that in Tier one.  [NBFC-IFC: ≥ 75% infrastructure loans · NOF ₹300 crore · rating at least 'A' · CAPITAL 15%, Tier 1 10%]
N058: And one more to remember. The factor, who buys unpaid bills, has a fifty-fifty rule of his own. Half of the assets and half of the income must come from factoring.  [NBFC-FACTOR: at least 50% of assets AND 50% of income from factoring]

### brbl/A25
N008: Where does the twelve come from then? From the gold loan companies. Their Tier one alone must be twelve. The total is fifteen for them too.  [GOLD LOAN NBFC: Tier 1 = 12% · total still 15%]
N013: And one who takes deposits must keep a part of them in safe Government paper. The law says between five and twenty-five per cent, and the RBI decides how much.  [DEPOSIT-TAKING NBFC: s. 45-IB: approved securities 5% to 25% of deposits · shortfall: Bank Rate + 3%, later + 5%]
N025: Then there is a rule about shares. If somebody wants a loan to buy shares of a new company, in an I-P-O, he gets at most one crore. That holds on each floor.  [Loan for IPO subscription: max ₹1 CRORE per borrower (all NBFCs, since April 2022)]
N027: Now, bad loans. At our bank, a loan is bad if nothing has been paid for more than ninety days. The finance companies had more time, one hundred and eighty. It was unfair, and it is over.  [NPA: overdue MORE THAN 90 DAYS: all NBFCs]
N040: An independent director may sit in the Boards of three such companies at the most. And a top manager cannot hold office in another finance company, except in a subsidiary.  [INDEPENDENT DIRECTOR: max 3 NBFCs (middle + upper) · KEY MANAGER: no office in another one (except subsidiary)]
N091: We may talk, says Mubina. But there are things for which a bank may never give money to a finance company. And if we do it together, then we don't do it as you think. Then ten rupees of every hundred must stay with each of us.  [Next time: bank finance to NBFCs, and co-lending]

### brbl/A25b
N002: So today's class has three parts. First, what may a bank give to a finance company, and what never? Second, co-lending, where the two give one loan together. That's new, and in December it was asked several times. And third, what such loans do for our priority sector target.  [1. BANK FINANCE TO NBFCs · 2. CO-LENDING (new rules from 1 January 2026) · 3. PRIORITY SECTOR targets]
N004: But there is a list of things for which we never lend to it. And it has one thought behind it. Our money is not to go to the stock market by a side door.  [NOT ELIGIBLE for bank finance to NBFCs:]
N008: And bills? If the company has bought bills and wants to sell them on to us, that is a no, too. But here sits the one exception, and the exam went straight for it. Bills from the sale of trucks, three-wheelers and two-wheelers.  [✗ rediscounting bills of the NBFC · ✓ EXCEPT bills from sale of COMMERCIAL VEHICLES, two- and three-wheelers]
N011: And how much to one single company? At most twenty per cent of our Tier one capital. And for a group of them, twenty-five.  [Bank's exposure: ONE NBFC ≤ 20% of TIER 1 · GROUP of NBFCs ≤ 25%]
N012: But Narasimha lends against gold. There it is much less, seven and a half per cent. And notice, it's counted from something else, from all our capital funds, not only from Tier one. If the price of gold falls, everything he has falls with it.  [GOLD LOAN NBFC (gold loans ≥ 50% of its financial assets): ≤ 7.5% of CAPITAL FUNDS]
N018: There were old rules, from November twenty twenty, only for the priority sector. In these the finance company had to keep twenty per cent. Forget them, except as a trap.  [OLD (5 Nov 2020): only PRIORITY SECTOR · NBFC keeps 20%]
N044: Five marks from the weavers' town. Hamida leads the Makalidurga Bank, a commercial bank. With Prasanna's finance company she wants to give loans to silk weavers. Together, one hundred crore.  [Case · Makalidurga Bank, Doddaballapur · Hamida · Prasanna's NBFC · weaver loans ₹100 crore, together]
N045: Prasanna writes a paper. I keep five crore, you ninety-five. You want nine, I want eighteen per cent. If something goes wrong, I pay up to ten crore.  [Prasanna's draft: NBFC 5%, bank 95% · bank 9%, NBFC 18% · guarantee ₹10 crore]

### brbl/C01
N013: For a finance company, it depends on its size, on its assets. It must take deposits, or deal with customers. And be how big? A hundred crore.  [NBFC ( deposits or customer interface ): assets ≥ ₹100 CRORE]

### brbl/C05
N028: No. Only those which the government has named. And they need a certain size. A hundred crore of assets.  [✗ only NOTIFIED NBFCs · assets ≥ ₹100 CRORE]
N029: And even then not for each small loan. For a bank, the threshold is over one lakh. For such a finance company the loan must be larger. Since twenty twenty-one, at least twenty lakh. In the old books it's fifty.  [NBFC: loan ≥ ₹20 LAKH, since February 2021 ( old: 50 ) · bank: above ₹1 lakh]
N037: Five marks from Gangavathi. Rachappa has a spinning mill and debts with two lenders. One is Gangavathi Paddy Bank, a co-operative bank. The other one is a finance company, notified, with one hundred thirty crore of assets. He owes it eighteen lakh. Sangeetha looks after his file at the bank.  [Case · Gangavathi Paddy Bank ( co-operative ) · a notified NBFC, assets ₹130 crore, loan ₹18 lakh · Rachappa, Sangeetha]

### brbl/C30b
N033: Now the bank itself, for it's a taxpayer too. At two points it's treated differently. First, it may take something off its profit for loans that will probably go bad. Eight and a half per cent of its income, and ten per cent of what its rural branches have lent. For a foreign bank or a finance company, only five per cent of the   [PROVISION for bad debts, s. 31: Indian bank 8.5% of income + 10% of RURAL advances · foreign bank, NBFC: 5%]

### brbl/C31
N027: But a bank mostly earns interest, and there's no tax on that. So it can't get back everything that it paid. How much of it belongs to the interest? Nobody wants to work that out each month. So the Act offers a simple way. The bank takes half of it, and the other half is gone.  [BANK, NBFC, s. 17(4): may simply take 50% of the ITC each month · other half LAPSES]

### brbl/D17b
N055: After two. But banks, insurers, big finance companies and Government companies may have more.  [2 · except BANKS, insurers, large NBFCs, GOVERNMENT companies]

### ppb/A21b
N008: Once there were three of them. One for banks, one for finance companies, and one for digital payments. A customer had to find out which of the three was the right one for him.  [Before Nov 2021: 3 schemes (banks 2006 · NBFCs 2018 · digital 2019)]

### ppb/B01c
N042: Who can get this help? Housing finance companies, and larger finance companies that take no deposits from the public. And only for their bonds, not for their other loans.  [PCE: BONDS of HFCs and non-deposit-taking NBFCs (Rs 1,000 crore +) · NOT for deposits, inter-corporate deposits, trust loans]

### ppb/B07b
N043: That is for banks. A non-banking financial company, an N-B-F-C, may lend up to one crore to one borrower for an I-P-O.  [NBFC for IPO: max Rs 1 CRORE per borrower]

### ppb/B12
N032: Not only banks. Finance companies, housing finance companies, card companies, and those who buy bad loans. All who lend.  [Members: all CREDIT INSTITUTIONS: banks, NBFCs, HFCs, card companies, ARCs]

### ppb/B17b
N018: Now look at it from the other side, when another institution comes to us with its bills. What may we take? Only time bills, and only from another bank. From a finance company we take none, with one exception: bills from the sale of small lorries and of two- and three-wheelers.  [Only USANCE bills held by other BANKS · not NBFC bills, except for light commercial vehicles and two / three-wheelers]

### ppb/B18
N019: And a finance company, an N-B-F-C? Only with the permission of RBI. One hundred crore alone is not enough.  [NBFC: net worth Rs 100 crore AND PRIOR APPROVAL of RBI]

### ppb/B20b
N017: In an older paper the answer is, always the finance company. Since January twenty twenty-six the contract decides. And if that changes, he must be informed in advance.  [Old: always the NBFC · since 1 Jan 2026: the one named in the AGREEMENT, changes told in advance]
N058: Three. Who is the single point of interface for the customer in co-lending? A: always the bank. B: always the finance company. C: the one named in the agreement.  [3. Co-lending: single point of interface: A bank · B NBFC · C named in the agreement?]

### ppb/B22
N021: On the first floor, the middle layer, are all who take deposits, no matter how small. And the others from one thousand crore up.  [MIDDLE LAYER: ALL deposit-taking NBFCs + others with Rs 1,000 CRORE and more]

### ppb/B22b
N014: For one finance company, twenty per cent of it.  [SINGLE NBFC: max 20 % of the bank's TIER 1]
N016: For a whole family of such companies, twenty-five.  [GROUP of connected NBFCs: 25 % of Tier 1]
N017: For a company that mostly gives gold loans, the limit is much lower. Seven and a half per cent. And please notice, here we measure with all the capital of the bank. That is tier one, and also tier two, the second-best part, like long bonds.  [GOLD LOAN NBFC: 7.5 % of the bank's CAPITAL FUNDS (Tier 1 + Tier 2)]
N026: But only for larger companies, with assets of one thousand crore or more, that take no deposits. And only for bonds of three years or more.  [Only NBFCs without deposits, assets Rs 1,000 CRORE or more · bonds of at least 3 YEARS]
N027: And for each company not more than one per cent of the bank's capital.  [Max 1 % of the bank's CAPITAL FUNDS per NBFC]
N031: There are two more kinds of such companies, and the paper asks for both. The first one buys unpaid bills. A factory has sold goods and waits for its money. This company takes over the unpaid bills, and pays the factory at once. It is a factor.  [FACTOR (NBFC-Factor): buys RECEIVABLES]

### ppb/B22c
N026: The old rule was twenty for the finance company and eighty for the bank. If a paper gives you fifty and fifty as the rule, it was wrong then, and it is not the rule today either.  [Old (2020): NBFC at least 20 %, bank up to 80 % · ]

### ppb/B26
N009: Small loans alone are called micro-credit. And who may give them? Banks, small finance banks, N-B-F-Cs. But not a payments bank. You know why. It may not lend at all.  [Micro-credit: NOT by a PAYMENTS BANK (no lending)]

### ppb/C09b
N010: He is not a bank. He is a Non-Banking Financial Company, an N-B-F-C, and RBI has given him a certificate.  [AA = NBFC, regulated by RBI (Account Aggregator Directions 2025)]
N011: He needs at least two crore rupees of his own funds. RBI sorts all N-B-F-Cs into four layers by size and risk, and because he lends no money himself, he is always in the lowest one, the base layer.  [Net owned fund: Rs 2 CRORE · always in the BASE LAYER]

### rbwm/A01b
N067: And we have new rivals who are not even banks. A fintech is a technology company that offers money services. It gives a loan on the phone in ten minutes.  [FINTECHS · NBFCs · payment platforms]

### rbwm/B08c
N059: Also from regional rural banks, small finance banks, and co-operative banks. In one exam question, an option says only big banks and housing finance companies can give it, and that is wrong.  [Commercial banks · HFCs · RRBs · SMALL FINANCE banks · CO-OPERATIVE banks (]

### rbwm/B10b
N035: So much for Suresh's rate. But must one bank give the whole loan alone? No, two lenders can also share it. At eleven, Mr D'Costa comes in. He works for a finance company, an N-B-F-C, a non-banking financial company. He knows every village within a hundred kilometres. But he has no cheap money.  [Mr D'Costa: a finance company (NBFC)]
N045: By the old rule, the finance company had to keep twenty, and the bank took up to eighty.  [Old (2020): NBFC at least 20 %, bank up to 80 %]

### rbwm/B16b
N004: RBI permits certain companies to do only this. If you say yes, they fetch your data from one place and bring it to another. Such a company is called an account aggregator.  [ACCOUNT AGGREGATOR (AA): an NBFC licensed by RBI]

### rbwm/C06
N019: Why integrated? Because earlier there were three separate schemes. One for banks from two thousand six, one for finance companies from twenty eighteen, and one for digital transactions from twenty nineteen.  [Three old schemes: BANKS 2006 · NBFCs 2018 · DIGITAL transactions 2019]

### rbwm/D11
N013: Before we look at the loan numbers, note one quick exam point: housing finance companies also give home loans, and most of their loans are for homes. RBI has regulated them, like the other finance companies, since twenty nineteen. Before that it was the National Housing Bank.  [HOUSING FINANCE COMPANY: a kind of NBFC, mainly home loans · regulator RBI since 2019 (before: NHB)]

### ieifs/B04
N074: L two adds the longer-term funds of big financial institutions, and L three adds the public deposits of finance companies.  [L2 = L1 + term money of financial institutions · L3 = L2 + public deposits of NBFCs]

### ieifs/C09
N040: In the nineties many of these took the savings of the people and vanished. So in nineteen ninety-seven a whole chapter was made sharper. It is chapter three B.  [CHAPTER III-B, sharpened in 1997: NBFCs]
N042: Then, under section forty-five MA, an auditor must check the company's books to see whether it has sent the Reserve Bank every required report, and if not, he must report the lapse.  [SECTION 45MA: duties of the AUDITOR of an NBFC]
N043: And if a big NBFC runs into trouble? Under section forty-five MBA, the Reserve Bank can resolve or split it, letting the healthy part continue while separating the bad part, and no, it has nothing to do with a college degree.  [SECTION 45MBA: RBI can RESOLVE or SPLIT an NBFC in the public interest]

### ieifs/C15
N015: In twenty ten there was trouble with these firms. A committee under Mr Malegam looked into it, and since the end of twenty eleven they have rules of their own.  [MALEGAM COMMITTEE (January 2011) → NBFC-MFI rules from 2 December 2011]

### ieifs/C16
N038: And the other finance companies, which are not made for this? For them it is a ceiling. At most twenty-five per cent, and it was ten before.  [OTHER NBFCs: at most 25% · old: 10%]
N051: Small finance banks have one extra limit: for their loan to qualify, the microfinance company's total loan book can be at most five hundred crore.  [SMALL FINANCE BANKS: only if the MFI's loans are up to Rs 500 CRORE]

### ieifs/C17
N006: The law is the Reserve Bank of India Act. First of all, it must be a company. A partnership or a co-operative society cannot be one.  [RBI ACT, 1934: an NBFC is a COMPANY]
N044: And one more kind has its own law, the factor. It buys unpaid bills from firms. It registers with the Reserve Bank too, under the Factoring Regulation Act.  [NBFC-FACTOR: RBI, under the FACTORING REGULATION ACT, 2011]
N051: Then comes the middle layer, from a thousand crore upwards. And every company that takes deposits sits here at minimum, even a tiny one.  [MIDDLE LAYER: Rs 1,000 crore and more · ALL DEPOSIT-TAKING NBFCs]
N063: The factor needs half and half. Half of the assets and half of the income must come from buying bills.  [NBFC-FACTOR: 50% of assets + 50% of income from factoring]
N064: The infrastructure finance company needs more: three quarters of its assets must be infrastructure loans like roads and power, and it needs three hundred crore of its own money, called net owned funds.  [INFRASTRUCTURE FINANCE COMPANY (NBFC-IFC): at least 75% in infrastructure · NOF Rs 300 CRORE]
N066: The infrastructure debt fund comes later. It takes over the loan when the road is ready and has worked for a year.  [INFRASTRUCTURE DEBT FUND (IDF-NBFC): projects READY and running for 1 YEAR · NOF Rs 300 crore]
N079: Thirty-six of eighty is forty-five per cent. No. So it is not an NBFC.  [36 ÷ 80 = 45% → NO → not an NBFC]
N098: Salma's uncle has put three lakh into this company for four years, at thirteen per cent. He is proud of the rate.  [Deposit with an NBFC: 4 years, 13%]

### ieifs/C18
N004: Somebody who promises more than the law allows is either careless or in trouble. So today we cover five parts of the NBFC rule book: deposit limits, RBI Act sections and net owned fund, bank lending rules, customer rights and the ombudsman, and the four layers.  [1. Deposits 2. Profit and own money 3. Our bank and them 4. The customer 5. Complaints 6. The layers again]
N026: Then look at what the company has lent to its sister companies and to other finance companies. What is more than ten per cent of the owned fund is deducted as well.  [− money in GROUP COMPANIES and other NBFCs above 10% of owned fund = NET OWNED FUND]
N030: And three hundred crore for the two infrastructure finance NBFCs, the Infrastructure Finance Company or IFC, and the Infrastructure Debt Fund or IDF, that fund roads and power.  [Rs 300 CRORE: INFRASTRUCTURE FINANCE COMPANY, INFRASTRUCTURE DEBT FUND]
N057: And if the company still refuses to listen, first she complains to the company itself, and if it does not answer in thirty days or says no, she can go to the Reserve Bank's ombudsman free of cost.  [1. Complain to the NBFC · 30 DAYS → 2. RBI OMBUDSMAN]
N060: It covers companies that take deposits, and also non-deposit companies that deal directly with customers and have at least a hundred crore of assets.  [NBFCs covered: DEPOSIT-TAKING, or with customers and assets of Rs 100 CRORE and more]

### ieifs/C21
N005: The Reserve Bank regulates banks, finance companies and the money market. It began on the first of April, nineteen thirty-five.  [RBI: banks, NBFCs, money market · since 1 APRIL 1935]

### ieifs/C22
N043: Narasimham is banks, twice, in ninety-one and in ninety-eight. And A. C. Shah is finance companies.  [NARASIMHAM (1991, 1998): BANKS · A. C. SHAH (1992): NBFCs]

### ieifs/D02
N020: A finance company may not, for one night or fourteen days. Nor a mutual fund, nor a factory.  [NOT in call and notice: NBFCs · mutual funds · companies]
N022: But since the thirtieth of November, twenty twenty-six, there are new directions. In term money the larger finance companies may now borrow and lend.  [NEW, 30 November 2026: TERM MONEY open to larger NBFCs and to all India financial institutions]
N031: And a finance company in term money, up to two hundred per cent of its net owned fund.  [NBFC in term money: 200% of NET OWNED FUND]
N084: In April there was a second round for finance companies. At least half of it had to go to the small and middle ones, and to microfinance.  [TLTRO 2.0 (April 2020): for NBFCs · at least 50% to SMALL and MID-SIZED ones and MFIs]

### ieifs/D03
N051: Not only a factory may do it. Finance companies and housing finance companies too, the trusts for roads and buildings, called InvITs and REITs, and the all-India institutions.  [CP ISSUERS: companies, NBFCs, HFCs, InvITs, REITs, ALL-INDIA INSTITUTIONS]
N075: And if a finance company has discounted the bill before? Only if it was for a small truck, or a vehicle with two or three wheels.  [Bills discounted by NBFCs: only light trucks, two- and three-wheelers]

### ieifs/D06
N076: And what about deposits from you and me? Only certain companies under the Companies Act, and finance companies with special permission, may take them, never a primary dealer.  [Deposits from the PUBLIC: eligible companies (Companies Act, 2013), deposit-taking NBFCs]

### ieifs/D10
N062: Category two covers smaller dealers, such as some co-operative banks and money changers. Category three is a limited licence held by primary dealers. And for currency futures, the exchanges and their clearing houses are allowed too.  [PRIMARY DEALERS: category III · exchanges, clearing corporations: currency derivatives]

### ieifs/D20
N024: Main business means half. At least half of its assets and half of its income must come from factoring.  [NBFC-FACTOR: at least 50% of ASSETS and 50% of INCOME from factoring]

### ieifs/D22
N022: And the financiers who provide the money: both banks and factoring companies, not only banks.  [FINANCIERS: BANKS · NBFC-FACTORS and others RBI permits]

### afm/A07
N010: Finance companies, the N-B-F-Cs, followed in twenty eighteen and twenty nineteen, with the same two figures.  [NBFCs: 1 April 2018 (Rs 500 crore) · 1 April 2019 (listed, or Rs 250 crore)]

### afm/C26
N019: Now let us look at the special institutions of the country, such as SIDBI for the small firms and EXIM Bank for exports. They do not only give long loans.  [SIDBI, EXIM BANK, NABARD and NBFCs: also SHORT-TERM loans]
