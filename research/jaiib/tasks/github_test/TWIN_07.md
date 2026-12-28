# TWIN_07: MSME: sizes, delayed payment, guarantee, schemes: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_07.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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
N028: An MSME. Now Coimbatore. Two million dollars in ten promissory notes, the buyer's written promises to pay: two hundred thousand each, every six months.

### bfm/A22
N042: RBI's June twenty twenty-six TReDS Directions need an operator net worth of twenty-five crore, and admit sellers, buyers, financiers, insurers, and the credit guarantee trust.

### bfm/B06
N010: Two more from the guarantee family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, CGTMSE, which backs small business loans, carries zero percent on the portion it guarantees. The Export Credit Guarantee Corporation, ECGC, the export credit insurer, carries twenty percent.

### bfm/D03
N092b: Account one: a standard Medium Enterprise term loan of fifty lakh. Account two: an unsecured loan of twenty lakh, NPA for eight months, to a company whose director appears twice on the wilful defaulters' list.
N092e: Zero point two zero lakh. Medium Enterprise takes zero point four zero per cent: fifty, times, zero point four zero, per cent.

### bfm/D04
N046a: It is in D-two, with seventy-five per cent CGTMSE cover.
N074: Small firms, MSME loans below twenty-five crore, follow a simpler test: one year of clean payment from the first instalment.
N093b: Standard loans: farm credit and individual housing, two hundred; small and micro enterprises, one hundred; medium enterprises, fifty; CRE residential housing, forty; ordinary CRE, sixty.
N093o: Two, no options: an MSME loan of forty lakh, interest suspense four lakh, CGTMSE cover seventy-five per cent, security now worth three lakh. What is the provision? Press it through yourself first, and pause me if you're mid-way.

### bfm/D06
N072: All floating personal and retail loans, and floating loans to micro and small enterprises, from October twenty nineteen; medium enterprises from April twenty twenty.
N102: The floating loan to the medium enterprise, on an external benchmark since April twenty twenty. The other three are exempt.

### bfm/DR
N022: Farming, home loans, and small and micro enterprises. A medium enterprise is not in the family. It pays zero point four.

### abm/A06
N064: The Jhansi summary stands on the board: the retail desk clears loans in five to forty-five days because of one court-stuck file, with first quartile ten days and third quartile eighteen days; the micro, small, and medium enterprises desk runs eight to thirty-two days, with first quartile twelve days and third quartile twenty-six
N066: Retail range is forty-five minus five, which is forty days, while the small-enterprise range is thirty-two minus eight, which is twenty-four days — so by range alone, the retail desk looks far more scattered. The near miss is picking the small-enterprise desk by glancing only at its higher starting figure of eight instead of sub  [Q1 Ans: Retail Range = 40 days vs MSME = 24 days → Retail looks wider]
N070: For retail, eight divided by twenty-eight equals zero point two eight five seven. For small enterprises, fourteen divided by thirty-eight equals zero point three six eight four. Because zero point two eight five seven is smaller, the retail desk is actually far more consistent once that single court-stuck outlier is set aside. M  [Q3 Ans: Retail 8 ÷ 28 = 0.2857 < MSME 14 ÷ 38 = 0.3684 → Retail is more consistent]

### abm/A08
N017: Let us work one Lucknow MSME loan sheet together on our basic calculator. Dheeraj gives us three clean figures: arithmetic mean is thirty-six lakh, mode is thirty lakh, and standard deviation is eight lakh. Find Karl Pearson's coefficient of skewness.
N018: Press the keys one step at a time: type thirty-six, minus, thirty, equals — the screen shows six. Now press divide by eight, equals — the screen reads zero point seven five. Because it is plus zero point seven five, Lucknow's MSME book is positively skewed with a right tail of larger loans.

### abm/A14
N036: There are one thousand one hundred Retail loans, six hundred Micro, Small and Medium Enterprises—or MSME—loans, and only three hundred Agriculture loans.  [Board table (4 rows): Retail 1,100 | MSME 600 | Agriculture 300 | Total N = 2,000 | Planned n = 100]
N042: Now multiply each stratum size by zero point zero five. Retail: one thousand one hundred times zero point zero five equals fifty-five files. MSME: six hundred times zero point zero five equals thirty files. Agriculture: three hundred times zero point zero five equals fifteen files.

### abm/A15
N075: Write down these four facts on your rough sheet. Palar Bank's Vellore branch has exactly four hundred active MSME working-capital accounts, so capital N equals four hundred.
N088: Individual MSME loans stay right-skewed forever — sampling never reshapes a single borrower's balance. What becomes approximately normal under the Central Limit Theorem is the sampling distribution of the sample mean x-bar, because our sample size of one hundred is well above thirty.

### abm/A16
N102: Here is your question: a branch's point estimate of average Small and Medium Enterprises—or SME—loan size is forty-five lakh rupees from a sample of sixty-four loans, with population standard deviation sixteen lakh rupees. Why is forty-five lakh rupees alone risky to report to the Credit Committee without a plus-or-minus margin 

### abm/A17
N003: You had a branch sample of sixty-four Small and Medium Enterprise loans with a sample mean of forty-five lakh rupees and a population standard deviation of sixteen lakh rupees, and I asked why reporting forty-five lakh rupees alone to the Credit Committee is risky.
N007: First, for those sixty-four Small and Medium Enterprise loans averaging forty-five lakh rupees, she wants both a ninety-five per cent and a ninety-nine per cent Confidence Interval for the true average loan size.  [Request 1: 95% & 99% CI for Mean (n = 64, x̄ = ₹45L, σ = ₹16L)]
N036: Now let us sit beside Dheeraj and solve Kalpana's first request for Gomti Bank's sixty-four Small and Medium Enterprise loans.
N066: Let us solve the mean version first: Kalpana wants a ninety-five per cent Confidence Interval for Small and Medium Enterprise loans, where population Standard Deviation is sixteen lakh rupees, with a Margin of Error no larger than two point five zero lakh rupees.

### abm/A22
N006: Alka's branch can process two loan products. Housing loans earn fifty thousand rupees per file after direct costs — which the papers call its contribution. Micro, small, and medium enterprise loans — or MSME loans — earn forty thousand rupees per file.  [Product card: Housing Loan (x) = ₹50,000 net | MSME Loan (y) = ₹40,000 net.]
N014: For credit hours, two hours per housing loan plus one hour per MSME loan cannot exceed one hundred. So two X plus Y is less than or equal to one hundred.
N015: For audit hours, one hour per housing loan plus two hours per MSME loan cannot exceed one hundred ten. So X plus two Y is less than or equal to one hundred ten.
N033: Plug X equals thirty back into line one: two times thirty is sixty. Subtract sixty from one hundred, and Y equals forty MSME loans. Let us check line two as a double check: thirty plus two times forty is thirty plus eighty, which equals one hundred ten.
N038: Both hour limits are used completely, and Alka reports to Kalpana that thirty housing loans and forty MSME loans earn the maximum thirty one lakh rupees.

### abm/A22b
N006: Remember the numbers: housing loans X earn fifty thousand rupees each, MSME loans Y earn forty thousand rupees each, credit officer hours are capped at one hundred, and audit hours are capped at one hundred ten.  [Keep recap card compact on top strip.]
N012: Step two is setting up the first table. Where does simplex always start? Right at the origin corner, where Alka sanctions zero housing loans and zero MSME loans.  [Table 0 (Origin corner: x = 0, y = 0, Z = 0). Highlight Basic column: s1 = 100, s2 = 110.]
N036: Can we stop? No, because column Y still shows minus fifteen. That means every MSME loan we bring in still adds fifteen thousand rupees of net extra profit after freeing up credit hours.
N045: Read Alka's final answer straight off the right hand side: X equals thirty housing loans, Y equals forty MSME loans, and both S one and S two are zero. Now the total profit Z. Fifty times thirty is one thousand five hundred. Forty times forty is one thousand six hundred. Together that is three thousand one hundred. We count in t

### abm/B03
N057: Horizon two is Education. In Nadler's definition, Education is learning to prepare a person for an identified future job. Suppose Narmada Bank selects Imran to move onto the Small and Medium Enterprise credit desk next year and sponsors him for a formal credit appraisal certification — that is Education, because a specific next 

### abm/B12
N004: The first is Harshad, who runs the Vadodara branch. Look at Prerna, his Scale Two credit officer. For four years her Small and Medium Enterprise loan files were spotless. This quarter, her sanction turnaround doubled and two Know Your Customer checks came back incomplete. The appraisal score flags the drop, yet the score cannot 

### abm/B16
N051: Now a new bank and five questions. Move east to Mahanadi Bank in Raipur. Pradeep is Vice President of HR, Nivedita leads Digital Learning and Knowledge Management, Rakesh is a Senior Branch Manager in Bilaspur retiring next month after twenty-eight years in MSME lending, and Shruti is a newly joined Probationary Officer in Bilas
N052: Here is Question One. Before Rakesh retires, Shruti accompanies him on factory inspections for ten days; next, Rakesh documents his unwritten borrower red flags into a written MSME playbook; finally, Nivedita merges that playbook with bank credit circulars onto the intranet. Name all three SECI moves in order.

### abm/C03
N009: So RBI directs every commercial bank to channel a fixed share of its credit book into eight broad priority categories, spanning farms and micro businesses through to education, modest housing, social infrastructure, and renewable energy.  [8 Priority Sector Categories (Para 5): Agriculture · MSME · Export Credit · Education · Housing · Social Infrastructure · Renewable Energy · Others]
N014a: In the newer papers you must do these adjustments yourself, so let us give them a meaning. Three things are added, because they already work like priority sector money. One, the deposits that the bank had to place with NABARD and similar institutions when it missed a target. Two, investments that count as priority sector. And th  [ADD: deposits with NABARD / SIDBI / NHB / MUDRA for shortfall + net PSLCs · investments that count as priority sector · non-SLR bonds held to maturity]
N039: All bank loans to Micro, Small, and Medium Enterprises, or MSMEs, qualify as priority sector. Within that, RBI sets a dedicated sub-target of seven point five per cent for Micro Enterprises.
N075: To make sure RRBs stay rooted in farms and tiny businesses, RBI caps their combined lending to Medium Enterprises, Social Infrastructure, and Renewable Energy at fifteen per cent of ANBC.

### abm/C03d
N003: Vaishali smiles. One law answers both of you, she says. The MSMED Act of two thousand and six.  [MSMED Act, 2006 · Micro, Small and Medium Enterprises Development Act]
N019: And the grocery shop next door? He makes nothing, he only buys and sells. He may register as well. But only the loan counts as priority sector, the other benefits are not for him.  [Retail and wholesale trade: MSME only for priority sector lending]
N025: There is one scheme that papers always ask together with it. The Prime Minister's Employment Generation Programme, PMEGP. It helps people to start their first small unit. Here too, no collateral up to twenty lakh.  [PMEGP: collateral-free up to ₹20 lakh]
N026: And who runs it? Not NABARD, not SIDBI. It is KVIC, the Khadi and Village Industries Commission.  [PMEGP → KVIC (not NABARD, not SIDBI)]
N026a: How big can such a unit be? A factory, up to fifty lakh rupees. A shop or a service, up to twenty lakh. And part of it is a gift from the Government, a subsidy. In a town fifteen per cent, in a village twenty-five. For women, SC and ST people and other special groups it is ten more: twenty-five in a town, thirty-five in a villag  [PMEGP project: manufacturing ₹50 lakh · service / business ₹20 lakh · Subsidy: general 15 % urban, 25 % rural · special 25 % urban, 35 % rural]
N028: Omkar is worried. Fifteen lakh, and nothing in my hand? For this there is a guarantee trust called CGTMSE, the Credit Guarantee Fund Trust for Micro and Small Enterprises. The bank pays a fee every year, and if the loan goes bad, the trust pays a large part of the loss.  [CGTMSE = Credit Guarantee Fund Trust for Micro and Small Enterprises · pays a part of the bank's loss]
N029: How large may such a loan be? The ceiling went from five crore to ten crore rupees in April twenty twenty-five.  [CGTMSE ceiling: ₹10 crore from 1 April 2025 · before: ₹5 crore]
N029a: And how much of the loss does the trust pay? Between seventy-five and ninety per cent. The usual share is seventy-five. The smallest loans, women, and SC and ST owners get more. For them one paper's answer was eighty-five; for women it is ninety now.  [CGTMSE pays 75–90 % of the amount in default · usual 75 % · micro loans to ₹5 lakh, women, SC / ST: 85 % (asked in 2025) · women now 90 % · bank pays ]
N032a: Some notes say one crore for MSMEs and twenty-five crore for companies. The one-crore composite loan ceiling is the actual RBI rule. In RBI's MSME rules there is no composite loan of twenty five crore, because twenty five crore is actually the limit for the stressed MSME revival framework we are about to meet.  [Composite loan: ₹1 crore (MSME, RBI) · ₹25 crore = the revival framework, not a composite loan]
N032c: And some small firms don't need a loan at all. They need a partner who puts in capital. For this there is the Self-Reliant India Fund. The Government gives ten thousand crore, private funds add forty thousand, and together they buy shares in growing MSMEs. It is called a fund of funds, because it puts its money into other funds.  [Self-Reliant India Fund = Fund of Funds for MSMEs · ₹10,000 crore Government + ₹40,000 crore private = ₹50,000 crore equity]
N051: She takes the red pen. Up to twenty lakh no collateral. But the bank may ask for the cover of CGTMSE.  [3 → no collateral up to ₹20 lakh · CGTMSE cover possible]
N056: Now make one page with Shobha in the middle. Above her the two rulers. On the left what the bank must do for her. On the right what the buyer must do for her. And below her, the key names to remember together: Udyam, PMEGP with KVIC, CGTMSE, and the Facilitation Council.

### abm/C04b
N076: Two main corporate groups must follow Ind AS: first, all listed companies in India, other than those listed on the Small and Medium Enterprises exchange.  [Ind AS Mandatory — Group 1: Listed companies (excluding SME exchange)]

### abm/C11
N009: Under RBI's guidelines for Micro and Small Enterprises, MSE for short, banks follow the Nayak Committee Turnover Method for fund-based working capital limits up to five crore rupees from the banking system.  [RBI MSME Master Direction (id=11060, para 6.1) & RBI MSME FAQs (Q.7): Nayak Committee Turnover Method for MSE limits up to ₹5 crore]
N021: Twenty per cent is the Nayak floor, and RBI asked every commercial bank to follow the Nayak Committee norms. The Indian Banks' Association, IBA for short, and many banks' own policies go a step further to reward digital receipts.  [Digital Turnover Enhancement (IBA advisory / Bank MSME Policies — not in RBI Master Direction 11060): up to 30% bank finance on digital portion of pro]

### abm/C13
N001: At Bhima Bank's Kolhapur branch, Tejal slides a fresh ten-lakh-rupee invoice across Omkar's desk: Western Agro Tractors will pay in seventy-three days, yet her copper supplier wants cash on Monday morning.  [S: title card 'Bills, Discounting Rules & TReDS' · subtitle 'CAIIB Advanced Bank Management · Module C · May / June 2027']
N004: Today we follow Tejal's ten-lakh-rupee invoice from a traditional bank bill counter all the way onto TReDS, so you can separate bill purchase from bill discounting, spot a fake friendly bill, and know who bears the loss on TReDS.  [N: 'Today: Bill Purchase vs. Discounting · RBI Bill Rules · TReDS 2026']
N044: Vaishali smiles and opens the Reserve Bank of India's Trade Receivables Discounting System — TReDS — governed by the RBI Trade Receivables Discounting System Directions, two thousand twenty-six, issued on twenty-third June, two thousand twenty-six under the Payment and Settlement Systems Act, two thousand seven.  [N: 'TReDS = Electronic platform under RBI TReDS Directions, 2026 (23 June 2026)']
N047: Only Micro, Small, and Medium Enterprises — MSMEs defined under the MSMED Act, two thousand six — can participate as Sellers on TReDS; a large non-MSME company can only be a Buyer, never a Seller.  [N: 'Sellers = MSMEs ONLY (MSMED Act, 2006) | Large companies = Buyers only']
N048: And by Ministry of MSME Notification dated seventh November, two thousand twenty-four, the mandatory onboarding threshold for corporate buyers was cut from five hundred crore rupees down to turnover above two hundred fifty crore rupees, alongside all Central Public Sector Enterprises.  [N: 'Mandatory Buyer Onboarding (Nov 2024): Turnover > ₹250 crore + all CPSEs (down from ₹500 cr)']
N049: Because Western Agro Tractors has a turnover of four hundred twenty crore rupees — well above two hundred fifty crore rupees — it must be registered on TReDS.  [N: 'Western Agro Tractors (₹420 cr turnover > ₹250 cr) → Must be on TReDS']
N050: Second, who are the permitted participants on TReDS? Past papers asked for the fourth participant; the Directions of twenty twenty-six list five.  [N: 'TReDS Participants (RBI 2026 Directions, Para 12): 5 Categories']
N051: The original three participants are MSME Sellers, Buyers, and Financiers — meaning banks and NBFC-Factors permitted under the Factoring Regulation Act, two thousand eleven.  [N: 'Core 3: (1) MSME Sellers · (2) Buyers · (3) Financiers (Banks & NBFC-Factors)']
N054: Step one: Tejal uploads her ten-lakh-rupee invoice onto the TReDS platform, which turns the invoice into a digital instrument called a Factoring Unit, or FU.  [N: 'Step 1: MSME Seller uploads invoice → creates Factoring Unit (FU)']
N060: Step four: the winning financier sends the discounted cash directly into Tejal's own bank account — the Directions require funds due to the seller to be credited in the seller's bank account only.  [N: 'Step 4: Winning financier credits cash directly into MSME Seller's bank account only']
N063: Under RBI's TReDS Directions of two thousand twenty-six, every Factoring Unit discounted on TReDS is strictly without recourse to the seller — nobody can come back to Sarang Pumps for a single rupee.  [N: 'Para 20: Strictly WITHOUT RECOURSE to MSME Seller — Financier bears buyer default']
N066: Before we leave TReDS for our practice case, note three quick two thousand twenty-six rules: first, every TReDS operator must maintain a minimum net worth of twenty-five crore rupees on an ongoing basis, with existing operators given until thirty-first March, two thousand twenty-eight to comply.  [N: '2026 Rule 1 (Paras 9–11): TReDS operator minimum net-worth = ₹25 crore (existing by 31 Mar 2028)']
N068: Third, if a financier buys credit insurance on TReDS, the insurance premium can never be charged to the MSME seller, and credit insurance does not count as a Credit Risk Mitigant. In plain words, the financier must still keep the same capital for this loan.  [N: '2026 Rule 3 (Para 21): Insurance premium NEVER on seller; NOT a Credit Risk Mitigant (CRM)']
N075: First, Coromandel's accounts head tells Sivakumar that his company does not have to register on TReDS because its three-hundred-forty-crore-rupee turnover is below five hundred crore rupees.  [N: 'Case Q1 Data: Buyer turnover ₹340 crore — claims ₹500 crore threshold']
N077: No — the Ministry of MSME lowered the mandatory TReDS onboarding threshold from five hundred crore rupees to turnover above two hundred fifty crore rupees in November two thousand twenty-four, so Coromandel must onboard.  [N: 'Answer Q1: No — Mandatory onboarding threshold is turnover > ₹250 crore (Nov 2024)']
N079: Second, once Coromandel accepts the twenty-lakh-rupee, seventy-three-day Factoring Unit on TReDS, Sivakumar accepts a financier's bid at nine per cent per annum on a three-hundred-sixty-five-day year.  [N: 'Case Q2 Data: ₹20,00,000 | 73 days | 9% p.a. | 365-day year']
N091: Fifth, outside TReDS, Sivakumar's brother-in-law offers to draw a ten-lakh-rupee friendly bill between their two firms with no goods shipped, asking Kalaivani to discount it at Pennaiyar Bank for quick festival cash.  [N: 'Case Q5 Data: ₹10L friendly bill between relatives, zero goods shipped']
N097: No — only MSMEs under the MSMED Act, two thousand six are eligible to participate as Sellers on TReDS.  [N: 'Answer: No — Sellers must be MSMEs only']
N107: Check yourself: demand bills are purchased and usance bills are discounted; accommodation bills with no goods are strictly banned; corporates above two hundred fifty crore rupees turnover and all CPSEs must join TReDS; and TReDS is strictly without recourse to the MSME seller.  [N: '1. Demand=Purchase, Usance=Discount · 2. No Accommodation Bills · 3. >₹250 cr TReDS · 4. Without Recourse']

### abm/C25
N040b: No. It is a secured loan, so fifteen per cent on all of it. In the sub-standard year there is no splitting, and no guarantee is subtracted either.  [Sub-standard: no split · no deduction for ECGC or CGTMSE]
N066a: CGTMSE works in the same order. Security first, then the cover, on what is left. RBI's own example sets a cap: seventy-five per cent of the loan, seventy-five per cent of the uncovered part, or a fixed rupee cap if one is given, whichever is the least.  [CGTMSE cover in RBI's example: least of 75 % of the loan · 75 % of the uncovered part · the fixed limit (₹37.50 lakh)]

### abm/C27
N021f: Now back to Sadanand's restructured loan: when does a restructured account become standard again? For a small firm like his, with loans below twenty-five crore rupees, after one year of clean payment counted from the first instalment — and he must never be late by more than thirty days.  [MSME below ₹25 crore: 1 year of satisfactory performance from the first payment due · never more than 30 days late]
N021h: Before we move to big corporate loans, remember that small firms, the MSMEs, have their own restructuring scheme. It was issued on seventeenth March twenty sixteen. In it, a committee looks at each sick firm with loans up to twenty-five crore. It can correct the account, restructure it, or recover the money.  [MSME revival framework (17 March 2016): loans up to ₹25 crore · committee · rectification, restructuring, recovery]

### abm/C30
N073: For small companies, MSMEs, this rule is softer. If the owner is not a wilful defaulter, he may bid.  [MSME: relaxed for owners who are not wilful defaulters (Section 240A)]

### abm/C31
N049: It is only for MSMEs, the micro, small and medium enterprises. The default must be at least ten lakh rupees. And the company must not have used this way, or finished an insolvency case, in the last three years.  [MSME corporate debtors only · default ₹10 lakh or more · no pre-pack / completed insolvency process in the last 3 years · eligible under Section 29A]

### abfm/D08
N048: The fourth window is in Swathi's own branch. Stand-Up India. Mind the first word, stand, not start. This one is really only for some. Every bank branch should give a loan to at least one woman, and to at least one person from a Scheduled Caste or Tribe.  [STAND-UP INDIA ( 5 April 2016 ): each BRANCH → at least 1 WOMAN + 1 SC / ST borrower]

### brbl/A24
N006: Then why do we need them? Because they go where no bank goes. The truck with one owner, the woman with a loom. The law speaks of credit to the last mile. Of all loans to small firms, nearly twelve in a hundred come from them.  [Role: LAST-MILE CREDIT, unbanked and underserved · 11.7% of bank + NBFC credit to MSMEs]

### brbl/A25b
N036: Eight fields count. Farms, small firms, and exports. Education, and housing. Then social infrastructure, renewable energy. And the eighth is simply called Others.  [PRIORITY SECTOR, 8 categories: agriculture · MSME · export credit · education · housing · social infrastructure · renewable energy · others]

### brbl/C03
N004: The law's from two thousand six. In short everybody says M-S-M-E Act. It has six chapters, and the papers have asked which one contains what. The first has the definitions. The second is about the National Board in Delhi. The third has the sizes. The fourth is about help from the State.  [MSMED ACT, 2006 · I words · II National Board · ? sizes and registration]
N006: Three, five and two. If you keep only one of them, keep the five.  [V DELAYED PAYMENTS, ss. 15 to 25]
N082: Only one thing's missing. A piece of paper that proves it. Does it cost anything, asks Rukmini. And reaches for her purse already.  [Next time: UDYAM registration, and who helps the small ones]

### brbl/C03b
N002: It costs nothing. It never has. Today she gets her number, in ten minutes, on Imran's computer. And after that we'll see what the State and the banks have to do for somebody who has such a number.  [UDYAM REGISTRATION · help for small enterprises · targets for the BANKS]
N020: But voluntary doesn't mean that it doesn't matter. Whoever wants the late-payment protection of chapter five must have an Udyam number beforehand. Without that number, the law does not treat you as a protected supplier.  [but: no registration → no SUPPLIER protection]

### brbl/C04
N002: And when does it allow it, he asks. Nobody in the room knows. But the law knows it to the day. Today you'll learn to count these days, to charge the interest, and to find the right door.  [DELAYED PAYMENT: the clock · the interest · the council]

### brbl/C04b
N008: All of this runs by a law that you'll meet more often. The Arbitration and Conciliation Act of nineteen ninety-six. And how do you file a reference with the council today? Online — the old portal for this was called Samadhaan.  [ARBITRATION AND CONCILIATION ACT, 1996 · filing: MSME ODR PORTAL ( old: Samadhaan )]
N024: The Development Commissioner. Whoever doesn't agree goes to the Secretary of the ministry, within thirty days.  [DEVELOPMENT COMMISSIONER · appeal: SECRETARY, MSME, 30 days · decided in 60]

### brbl/C21
N042: Now let's test five marks with a case study from Savanur. Savanur Cold Store Private Limited is a small firm in insolvency. Neelima runs the process. On day a hundred seventy, the committee wants ninety days more. The first call for offers has gone out, and then the owner makes peace with ninety-two per cent of the lenders. Ther  [Case · Savanur Cold Store Private Limited, MSME · Neelima · day 170 · peace with 92% after the invitation · Yusuf: WILFUL DEFAULTER · supplier 40 / 55]

### brbl/C21b
N037: Five marks from Kalghatgi. Kalghatgi Oil Mills Private Limited is a small company with a default of twenty-five lakh. Bhavani's the director, and she's got a plan ready. Of the unrelated lenders, fifty-eight per cent are for it. Ghouse, a rival, files one nonsense application after another. In the end the plan's approved, it's t  [Case · Kalghatgi Oil Mills Private Limited, MSME · default ₹25 lakh · lenders 58% · Bhavani, director · Ghouse files nonsense · plan pays ₹12 crore, b]

### ppb/A09b
N028: For an ordinary savings account ten thousand. The same for a credit card with a limit up to five lakh.  [Other savings, prepaid, MSME CC / OD, credit card up to Rs 5 lakh: max Rs 10,000]
N041: It is a must for every new term loan to a person or a small business, since first October twenty twenty-four. Only the credit card has none.  [KFS: retail + MSME term loans from 1 Oct 2024 · credit card receivables exempt]

### ppb/B04
N029: Now Rudresh's own loan. He is small, and his rate floats. For him the bank may not take its own rate. It must take one from outside, that everybody can read in the newspaper. This is the external benchmark.  [FLOATING loans to RETAIL and MSME: EXTERNAL BENCHMARK compulsory]

### ppb/B11
N009: For medium enterprises, and for most others, point four.  [0.40 %: MEDIUM enterprises + most other loans]

### ppb/B11b
N010: He owes four lakh. The security is worth one and a half. The fund covers half of what is left. And he is on the second doubtful shelf, where security needs forty per cent. How much do we put aside? Take your time.  [Loan 4 lakh · security 1.5 lakh · CGTMSE 50 % · D2 → provision?]

### ppb/B13
N026: For micro, small, and medium companies there is a shorter way, where they bring a ready plan like a packed lunch box. It is called pre-packaged insolvency, and it must finish in one hundred and twenty days.  [PRE-PACKAGED process (PPIRP), for MSMEs: 120 DAYS · plan within 90 days]

### ppb/B19
N008: There are eight groups. Farmers. Micro, small and medium enterprises. Exporters. Students. Small houses.  [8 CATEGORIES: 1. AGRICULTURE · 2. MSME · 3. EXPORT CREDIT · 4. EDUCATION · 5. HOUSING]
N017: With one small limit. For Regional Rural Banks, loans to medium enterprises, social infrastructure, and renewable energy together count only up to fifteen per cent.  [RRB: medium enterprises + social infrastructure + renewable energy count only up to 15 %]

### ppb/B20
N022: The next sheet is for micro, small and medium enterprises. If they are registered as such, every loan counts. Only for a start-up there is a line, fifty crore.  [MSME: all loans count · START-UP: up to Rs 50 CRORE]

### ppb/B23
N006: So in two thousand six Parliament made a law for them, the Micro, Small and Medium Enterprises Development Act. We just call it the M-S-M-E-D Act.  [MSMED ACT, 2006: promote, develop, make competitive]

### ppb/B23b
N003: It may not. And ten weeks is far too long. Today we find out by how many days, and what it will cost them.  [Law: MSMED Act, 2006 · DELAYED PAYMENT]
N046: And over all this there is a National Board, with the Minister at its head. It must meet at least once in three months.  [NATIONAL BOARD FOR MSME: at least once in 3 MONTHS]

### ppb/B24
N006: Three kinds of participants meet there. First the sellers, and they must be micro, small or medium enterprises. Nobody else may sell.  [1. SELLERS: ONLY MSMEs]
N018: On this market there is only this one way. With recourse does not exist there.  [TReDS: ONLY without recourse]

### ppb/B24b
N003: He can go to every bank, to ours too. The scheme for him is more than ten years old, and people just call it a MUDRA loan.  [MUDRA LOAN]
N004: Its full name is Pradhan Mantri Mudra Yojana. It started on the eighth of April twenty fifteen.  [PRADHAN MANTRI MUDRA YOJANA (PMMY): 8 APRIL 2015]

### ppb/B25
N020: From ten to twenty lakh still no collateral, and a guarantee fund stands behind it for us, the same one as for the small MUDRA loans.  [Above 10 up to Rs 20 LAKH: no collateral · CGFMU guarantee]

### ppb/B26b
N048: And if one woman wants more than the others, for her own shop? One in each group may get a MUDRA loan of up to one lakh.  [One woman per group: MUDRA loan up to Rs 1 LAKH]

### ppb/BR
N104: Ninety per cent. In general seventy-five.  [CGTMSE: women 90 · general 75 % · up to Rs 10 CRORE]

### rbwm/B16b
N050: RBI has permitted TReDS as a payment system, under the Payment and Settlement Systems Act of two thousand seven.  [Authorised by RBI under the PAYMENT AND SETTLEMENT SYSTEMS ACT, 2007]

### rbwm/B18c
N010: For most other healthy loans, cars, personal loans, and medium firms, it is zero point four per cent.  [0.40 %: ALL OTHERS (car, personal, MEDIUM enterprises)]

### rbwm/C03
N036: For a normal savings account, ten thousand. The same for a wallet, for a small firm, and for a credit card up to five lakh.  [Rs 10,000: other SAVINGS · wallets · MSME overdraft, cash credit · individual current / overdraft up to Rs 25 lakh · credit card up to Rs 5 LAKH]

### ieifs/A07
N046: And it must not reach its seventy-five with the comfortable things. Medium companies, social infrastructure and renewable energy together count only up to fifteen.  [RRB: medium enterprises + social infrastructure + renewable energy: at most 15%]
N059: For small shops she has a loan that looks at the money going in and out each day, and not at a thick balance sheet that nobody there has.  [MSME: loans based on cash flow · guarantee cover · bill discounting]

### ieifs/A09
N005: There is a law about small business, from two thousand and six. It is called the MSMED Act, and it defines three sizes: micro, small and medium.  [MSMED ACT, 2006: MICRO · SMALL · MEDIUM enterprises]
N038: For a long time the answer was no, and later it changed. Since July twenty twenty-one, shops and wholesalers count as MSMEs. But only for one purpose.  [RETAIL and WHOLESALE TRADE: MSME since 2 July 2021 ...]
N039: Only for priority sector lending. His loan can get the green slip. The other help for MSMEs, such as subsidies, is not meant for him.  [... ONLY for PRIORITY SECTOR LENDING]
N047: They also earn dollars for the country. Almost half of what India exports comes from them, carpets, leather, medicines, parts.  [EXPORTS: 48.58% from MSMEs (Economic Survey 2025-26)]
N069: For small firms there was also something new, the Self Reliant India Fund. It does not lend. It buys a share in the business. If the business does well, the fund earns with it, and if not, nobody has to pay back.  [SELF-RELIANT INDIA (SRI) FUND: EQUITY for MSMEs, not a loan]
N085: The MSMED Act of two thousand and six.  [MSMED ACT, 2006]

### ieifs/A10
N014: Look at the last three letters, because they answer an exam question. M, S, E. Micro and small enterprises. Medium is missing, and that is not a mistake. Medium enterprises are outside.  [Only MICRO and SMALL. MEDIUM enterprises are NOT covered]
N020: It is not possible. The amount would be fine, but medium enterprises are not covered.  [No: only micro and small]
N026: And now two figures. For micro, small and medium enterprises the government covers everything, a hundred per cent. For other businesses, such as an airline, ninety.  [Cover: 100% for MSMEs · 90% for non-MSMEs, including airlines · no guarantee fee]
N028: The small airline, because it is not an MSME. Ninety per cent is covered, and ten per cent stays with the bank.  [Non-MSME borrowers]
N039: For people like her there is PM SVANidhi. It is for street vendors in towns, and it began in the summer of twenty twenty.  [PM SVANIDHI: STREET VENDORS in towns, since June 2020]
N049: The artisan also gets a certificate and an identity card. And on each day of training he gets five hundred rupees.  [PM VISHWAKARMA certificate and ID CARD · STIPEND Rs 500 a day in training]
N062: Under PMEGP, the project cost can go up to fifty lakh for manufacturing and twenty lakh for services, double the limits you will see in older books.  [PMEGP: project up to Rs 50 LAKH (manufacturing) · Rs 20 LAKH (services) · old: 25 and 10]

### ieifs/A11
N016: For her there is Stand-Up India. Here it does not matter how new the idea is. It matters who stands behind it. Women, and people from scheduled castes and tribes.  [STAND-UP INDIA (5 April 2016): WOMEN and SC / ST entrepreneurs]
N020: Stand-Up India began on the fifth of April twenty sixteen. The new firm may make things, offer a service, trade, or do work close to farming.  [STAND-UP INDIA: 5 APRIL 2016 · manufacturing, services, trading, activities allied to agriculture]
N028: No, the loan is too small. It begins at ten lakh. He could look at Mudra.  [Below Rs 10 lakh: too small]

### ieifs/B14
N009: New floating loans to people and to small firms must be of this kind. And the rate is adjusted at least every three months.  [NEW floating RETAIL and MSME loans · reset at least every 3 MONTHS]

### ieifs/C21
N080: DICGC is one of five wholly owned subsidiaries of the Reserve Bank; the second is the Note Mudran company, which prints currency notes.  [RBI's 5 SUBSIDIARIES: DICGC · BRBNMPL (prints notes)]

### ieifs/D22
N004: Before lunch she had five bids. The place is called TReDS, and more than a hundred past questions have been asked about it.  [TReDS]
N009: Now everything is in one set of rules from June twenty twenty-six.  [RBI (TReDS) DIRECTIONS, 23 JUNE 2026]
N024: And with the new rules a fifth one came, the government's guarantee fund for small firms.  [FIFTH, since 2026: CREDIT GUARANTEE FUND TRUST (CGTMSE)]

### afm/C26
N003: For a mere paper, but not for everybody. Today we see six ways to get short money without a cash credit. The paper asks mostly about this one, and about factoring.  [1. PUBLIC DEPOSITS · 2. INTER-CORPORATE DEPOSITS · 3. INSTITUTIONS, DEBENTURES · 4. COMMERCIAL PAPER · 5. FACTORING · 6. FORFAITING, TREDS]
N073: On TReDS each accepted bill becomes one factoring unit. And if the big buyer starts the process and not the seller, it is called reverse factoring.  [BILL on TReDS = FACTORING UNIT · started by the BUYER = REVERSE FACTORING]
