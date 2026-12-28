# TWIN_06: Priority sector, farm loans, Kisan Credit Card, self-help groups: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_06.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/B06
N063: Start with what counts as eligible financial collateral. Cash and the bank's own fixed deposits. Gold. Central and State Government securities. Kisan Vikas Patra and National Savings Certificates, once any lock-in period is over. The surrender value of a life insurance policy. Rated bonds of at least triple B minus. And mutual f

### bfm/D02
N069: This crop calendar covers individual farmers, their self-help groups and joint liability groups, plus company or producer-organisation farmers up to four crore rupees.

### bfm/D07
N028: From twenty twenty-five twenty-six, its priority sector target fell from seventy-five per cent to sixty per cent of ANBC, adjusted net bank credit, or the off-balance-sheet equivalent, whichever is higher.

### abm/A22b
N056: This is Nagavali Bank in Srikakulam. Branch manager Srinivas, credit officer Kavitha, and audit officer Ramesh are allocating weekly hours between crop loan batches X one, earning sixty thousand rupees each, and farm equipment loan batches X two, earning forty four thousand rupees each.  [Srikakulam Case: Max Z = 60x1 + 45x2 (₹ thousand).]
N061: Minus sixty is the most negative entry in Z minus C, so X one — crop loan batches — enters the basis.

### abm/C03
N006: Vaishali smiles and taps her pen on the ledger. Deposits are not the base, she tells him, and before the day is out five borrowers will walk up to this counter and teach you the whole rulebook.  [Today's question: How is a bank's Priority Sector target calculated, which loans count, and what happens if a bank falls short?]
N009: So RBI directs every commercial bank to channel a fixed share of its credit book into eight broad priority categories, spanning farms and micro businesses through to education, modest housing, social infrastructure, and renewable energy.  [8 Priority Sector Categories (Para 5): Agriculture · MSME · Export Credit · Education · Housing · Social Infrastructure · Renewable Energy · Others]
N014: In plain words, what is ANBC? Start with the bank's total loans in India, and subtract the bills rediscounted with RBI and approved institutions. That gives Net Bank Credit. Then make six adjustments: three things are added, and three are taken away. In an exam sum, ANBC is usually given to you.  [ANBC Formula (Para 6.1): Bank Credit in India (I) − Bills rediscounted with RBI/approved FIs (II) = Net Bank Credit (III) + Outstanding RIDF/eligible ]
N014a: In the newer papers you must do these adjustments yourself, so let us give them a meaning. Three things are added, because they already work like priority sector money. One, the deposits that the bank had to place with NABARD and similar institutions when it missed a target. Two, investments that count as priority sector. And th  [ADD: deposits with NABARD / SIDBI / NHB / MUDRA for shortfall + net PSLCs · investments that count as priority sector · non-SLR bonds held to maturity]
N016: Keep one short line in your pocket for every priority sector sum: higher of ANBC or CEOBSE, from last year's same date.
N017: For a domestic commercial bank like Bhima Bank—and for any foreign bank with twenty or more branches—the overall priority sector target is forty per cent of that base.
N021: That is Bhima Bank's overall priority sector goal for the year: eight hundred crore rupees.
N023: Which base do you pick, and what is its forty per cent overall priority sector target? Take a moment with your basic calculator.
N027: Just then, the first borrower of the morning walks in: Bhausaheb Patil, a sugarcane grower from a village outside Kolhapur. He owns one and a half hectares of land and asks for a three lakh rupee crop loan.
N030: Inside that eighteen per cent for Agriculture, RBI carves out fourteen per cent for Non-Corporate Farmers, or NCFs—individual farmers, farmer proprietorships, and farmer self-help or joint liability groups.
N033: Bhausaheb Patil owns one and a half hectares, so he is a Small Farmer. His three lakh rupee crop loan goes straight into Agriculture, into Non-Corporate Farmers, and into Small and Marginal Farmers.
N034: Wait, says Vaishali, we are not done with Bhausaheb yet. Look at the fourth sub-target: Advances to Weaker Sections must be at least twelve per cent of the base.
N035: Weaker Sections is an overlapping umbrella. It covers Small and Marginal Farmers along with Scheduled Castes and Scheduled Tribes, individual women and artisans up to two lakh rupees, persons with disabilities, transgenders, notified minorities, and self-help groups.  [Weaker Sections (Para 17 — overlapping 12% for SCBs/SFBs/UCBs, 15% for RRBs): SMFs · Artisans/village/cottage ≤₹2 lakh · SC/ST · NRLM/SRMS/DRI · SHGs/]
N036: Notice one more thing in that list: persons with disabilities qualify with no minimum loan threshold. And notice what just happened to Bhausaheb Patil's single three lakh rupee crop loan.
N037: Under RBI's reporting rules, every loan is classified in only one of the eight main categories—here, Agriculture. Yet that same single loan counts simultaneously toward Agriculture, Non-Corporate Farmers, Small and Marginal Farmers, and Weaker Sections.
N039: All bank loans to Micro, Small, and Medium Enterprises, or MSMEs, qualify as priority sector. Within that, RBI sets a dedicated sub-target of seven point five per cent for Micro Enterprises.
N040: Shobha's workshop is a micro enterprise, so her forty thousand rupee loan counts toward Micro Enterprises—and because she is an individual woman borrower well under two lakh rupees, it also counts toward Weaker Sections.
N040b: Second, can Bhima Bank also reach a small borrower through a finance company, an NBFC? Yes. The bank lends to the NBFC, and the NBFC lends on to the borrower. For a farmer, his term loan counts up to ten lakh. For a small business, up to twenty lakh. And all such NBFC on-lending loans together can make up at most five per cent o  [Through an NBFC (on-lending): agriculture term loan ₹10 lakh · MSE ₹20 lakh per borrower · overall cap 5 % of total PSL]
N041: Put the domestic bank targets together before we move on: forty per cent overall, eighteen per cent Agriculture, seven point five per cent Micro, and twelve per cent Weaker Sections. And inside the eighteen: fourteen for non-corporate farmers, ten for small and marginal farmers.  [Domestic SCB & Foreign ≥20 Branches Targets: Total 40% · Agriculture 18% (NCF 14%, SMF 10%) · Micro 7.5% · Weaker Sections 12%]
N043: Twelve per cent of two thousand crore is two hundred forty crore rupees for Weaker Sections. And seven point five per cent of two thousand crore is one hundred fifty crore rupees for Micro Enterprises.
N047: Vaishali stops him. Under RBI's twenty twenty-five Master Directions, loans to individuals for education—including vocational courses—qualify as priority sector up to twenty-five lakh rupees.
N048: So Aniket's twenty-two lakh rupee loan counts. Had he asked for twenty-eight lakh rupees, it would cross twenty-five lakh and fall outside priority sector.
N051: No. Education under priority sector is only for loans to individuals studying, up to twenty-five lakh rupees.
N054: Housing under priority sector is built like a three-step ladder based on the population of the city or town—and a loan must pass two tests at once: the loan ceiling and the maximum cost of the dwelling unit.
N065: Vaishali catches his hand right away. Under RBI's common guidelines, no loan-related charges, credit guarantee fees, ad hoc service charges, or inspection charges may be levied on priority sector loans up to fifty thousand rupees.
N066: For self-help groups and joint liability groups, that fifty thousand rupee free zone applies per member, not to the whole group.
N071: First, Domestic Commercial Banks and Foreign Banks with twenty or more branches—the group to remember first: forty per cent total, eighteen per cent Agriculture, seven point five per cent Micro, and twelve per cent Weaker Sections.
N073: Instead, up to thirty-two per cent of their target can come from Export Credit, and at least eight per cent must go to any other priority sector.
N074: Row three is Regional Rural Banks, or RRBs. Because they were created specifically for rural India, their overall target jumps to seventy-five per cent, and Weaker Sections rises to fifteen per cent.
N077: Their sub-targets stay familiar: eighteen per cent Agriculture, seven point five per cent Micro, and twelve per cent Weaker Sections—giving them room to diversify while keeping small borrowers at the core.
N079: Because UCBs serve urban members, they have no Agriculture sub-target—just seven point five per cent Micro Enterprises and twelve per cent Weaker Sections.
N084: Think of a PSLC like buying surplus priority credit from a bank that lent more than its target, traded on RBI's e-Kuber portal in standard lots of twenty-five lakh rupees.
N085: There are four kinds of PSLCs: PSLC Agriculture, PSLC Small and Marginal Farmers, PSLC Micro Enterprises, and PSLC General.  [4 Types of PSLCs (Annex IIIA): 1. PSLC-Agriculture (Agri + Overall) · 2. PSLC-SF/MF (SMF + Weaker + NCF + Agri + Overall) · 3. PSLC-Micro Enterprises ]
N090: And when does a PSLC expire? Every single PSLC expires on thirty-first March of that financial year, whether you bought it in July or on thirtieth March.
N097: And what if you met the overall forty per cent target, but missed only a sub-target such as Micro Enterprises or Weaker Sections? Then Bank Rate minus two percentage points applies.
N098: Now let us put real rupees on that penalty—your turn with the calculator. Suppose a bank's base is ten thousand crore rupees, and it achieves thirty-six per cent overall priority sector instead of forty per cent.
N109: Forty per cent of five thousand four hundred crore is two thousand one hundred sixty crore rupees overall. Eighteen per cent for Agriculture is nine hundred seventy-two crore rupees. Twelve per cent for Weaker Sections is six hundred forty-eight crore rupees.
N111: Its one main category is Agriculture. Because zero point eight hectares is up to one hectare, the borrower is a Marginal Farmer—so this single four lakh rupee loan counts toward Agriculture, Non-Corporate Farmers, Small and Marginal Farmers, Weaker Sections, and overall priority sector.
N113: Neither counts. First, even though thirty lakh and thirty-eight lakh sit comfortably inside Nizamabad's thirty-five lakh and forty-four lakh housing ceilings, housing loans to a bank's own employees are strictly barred from priority sector.
N121: Credit risk and loan assets do not move—they stay with the selling bank; only the priority sector obligation transfers. PSLC Small and Marginal Farmers helps SMF, Weaker Sections, Non-Corporate Farmers, Agriculture, and overall priority sector—and it expires on thirty-first March.
N122: To close out this class, pull back four things from memory: the base rule, the domestic percentages, the housing and charge ceilings, and the two PSLC truths.
N124: Education up to twenty-five lakh, housing fifty-forty-five-thirty-five on both loan and cost, zero charges up to fifty thousand, and on PSLCs the risk stays with the seller while the certificate expires on thirty-first March.  [Anchor 3 & 4: Education ≤₹25L · Housing 50/45/35 (both loan & cost; no staff) · Zero charges ≤₹50,000 · PSLC: risk stays with seller, expires 31 March]

### abm/C03d
N019: And the grocery shop next door? He makes nothing, he only buys and sells. He may register as well. But only the loan counts as priority sector, the other benefits are not for him.  [Retail and wholesale trade: MSME only for priority sector lending]

### abm/C21
N047a: Keep one quick exception in mind before the next question: crop loans are never on this CRILC list, though other farm loans still are.  [CRILC exempt: crop loans · other agricultural loans of ₹5 crore and above are reported]

### abm/D11
N028: Together one thousand and fifty crore, so the line is crossed. The loan company and the microfinance company go up to the Middle Layer.  [450 + 390 + 210 = 1,050 → loan company, microfinance: Middle]
N039: Two crore for the platforms and the aggregators. Ten crore for the normal companies, that is loans, microfinance and factoring, which means buying the unpaid bills of a business. Three hundred crore for infrastructure finance.  [₹2 crore: P2P, AA, Type I · ₹10 crore: ICC, MFI, Factor · ₹300 crore: IFC, IDF]
N058b: And a microfinance company, which gives very small loans to poor families? Its name must be true. At least sixty per cent of its assets have to be microfinance loans. Old books say seventy-five.  [NBFC-MFI: at least 60 % of total assets (net of intangible assets) in microfinance loans · old: 75 %]

### abfm/A02
N041: Harsha tries. By the kind of work, home loans here and crop loans there: that is purpose. By the skill or the machine, like one centre that does all the clearing: that is process. By the customer, like farmers in one and pensioners in another: that is persons. And by the district: that is place.  [Gulick's 4Ps: Purpose | Process | Persons | Place]

### abfm/A03
N057: Sulochana's note opens with one broad sentence: to be the most trusted financial companion of every farming household in Rayalaseema. The bank has three units. There is a crop-loan arm, a merchant-payments desk, and a mobile van that goes to the villages and loses money every month.  ['Most trusted financial companion of every farming household' · crop loans · merchant desk · mobile van]
N058: A new payments company has just begun free transfers across Anantapur, and Maheshwar notes it under Internal Weaknesses. The van gets a new route and a smaller fuel bill, and after a year it earns money. And the crop loan, which has done well at home, now goes to two new districts.  [Free-transfer rival → under Weaknesses? · Van: new route, less fuel, now earns · Crop loan → 2 new districts]
N060: Vision. It shows where the bank wants to stand one day, and it names no product. As a mission it would have to say how, with crop loans, or savings, or something else.  [1. Vision statement (broad long-run aspiration, not specific 'how')]

### abfm/A06
N026: If it is something big, with many tasks and many people and its own money, it is called a programme. Think of Kisan Credit Cards for the whole district. A smaller piece of it, with one clear end, is a project. The one camp in Navalgund, for example.  [PROGRAMME: big, one-time, brings goals, tasks, people and money together · PROJECT: smaller, one clear end]

### brbl/A05
N036: There a finance company needs only five good years, and so does a microfinance company, or a local area bank. But a single person still needs his ten years high up in banking. In both forms, ten for the person.  [SFB promoters: individuals 10 years' senior experience · companies, societies, NBFCs, MFIs, LABs 5 years' record]

### brbl/A06
N009: A small bank is riskier, so it needs a thicker cushion, fifteen per cent. And sixty out of every hundred rupees of its lending go to farmers, small firms and the like. That is priority sector lending. It was seventy-five before.  [SFB: CRAR 15% · priority sector lending 60% (old: 75%)]

### brbl/A20
N007: And whom are they for? The small farmer, the farm worker, the potter, the small shop. Of every hundred rupees of loans, seventy-five must go to the priority sector. With a normal bank it's forty.  [PRIORITY SECTOR target: 75% (normal bank 40%) · small farmers, labourers, artisans, small entrepreneurs]

### brbl/A22
N042: Of a hundred rupees of loans, forty go to the priority sector.  [PRIORITY SECTOR: 40%]

### brbl/A23
N028: And sixty per cent must go to the priority sector. Until twenty twenty-five it was seventy-five, so be careful with old books.  [PRIORITY SECTOR: 60% (75% before 2025)]
N044: One shareholder can vote with twenty-six per cent at the most, as in other banks. It must hold nine per cent capital. And twelve per cent of its loans must go to the weaker sections.  [Votes: max 26% · CAPITAL RATIO: 9% · WEAKER SECTIONS: 12%]

### brbl/A24
N053: And all the instalments of this family together may not eat up more than half of its income. If it pays back early, there is no penalty. Of the lender's assets, seventy-five per cent must be such loans.  [All repayments ≤ 50% of monthly income · NO prepayment penalty · ≥ 75% of assets = microfinance loans]

### brbl/A25
N053: And when may they call you, if you are behind? Not before eight in the morning, and not after seven in the evening. For micro loans it is narrower, from nine to six.  [Recovery calls: 8 AM to 7 PM · MICROFINANCE: 9 AM to 6 PM]

### brbl/A25b
N002: So today's class has three parts. First, what may a bank give to a finance company, and what never? Second, co-lending, where the two give one loan together. That's new, and in December it was asked several times. And third, what such loans do for our priority sector target.  [1. BANK FINANCE TO NBFCs · 2. CO-LENDING (new rules from 1 January 2026) · 3. PRIORITY SECTOR targets]
N018: There were old rules, from November twenty twenty, only for the priority sector. In these the finance company had to keep twenty per cent. Forget them, except as a trap.  [OLD (5 Nov 2020): only PRIORITY SECTOR · NBFC keeps 20%]
N036: Eight fields count. Farms, small firms, and exports. Education, and housing. Then social infrastructure, renewable energy. And the eighth is simply called Others.  [PRIORITY SECTOR, 8 categories: agriculture · MSME · export credit · education · housing · social infrastructure · renewable energy · others]
N038: And inside the forty there are smaller targets. Slowly, one by one. Farming, eighteen per cent. Ten of these eighteen must go to small and marginal farmers. Micro firms, seven and a half per cent. And weaker sections, twelve.  [AGRICULTURE 18% (small, marginal farmers 10% · non-corporate farmers 14%) · MICRO enterprises 7.5% · WEAKER SECTIONS 12%]
N039: That was us. Now the rural banks, the R-R-Bs. For them it is much more, seventy-five per cent. And there the weaker sections get fifteen.  [RRB: 75% · weaker sections 15%]

### ppb/A06
N013: For the group, only the office bearers. For the tailor, his own KYC and his one licence. And somebody must visit the shop.  [SHG: office bearers only · Tailor: individual CDD + 1 proof + contact point verification]
N094: Two, or one with a visit to the shop.  [2 proofs (or 1 + CPV) · SHG: office bearers only]

### ppb/B06b
N026: How much can he borrow? Under special farmer lending rules, the limit is ninety lakh on negotiable warehouse receipts, and sixty lakh on other receipts.  [PRIORITY SECTOR limit per borrower: Rs 90 LAKH (NWR / e-NWR) · Rs 60 lakh (other receipts), up to 12 months]

### ppb/B08
N035: Banks must lend a part of their money to farmers and other groups, which is called priority sector lending. A loan against such a receipt counts for that too. If the receipt is negotiable, so that it can be passed on to a buyer, it counts up to ninety lakh rupees. If it is an ordinary receipt, up to sixty lakh.  [Priority sector: up to Rs 90 lakh against NWR / e-NWR · Rs 60 lakh against others · max 12 months]

### ppb/B10
N024: Kotreshi comes in with a jowar stalk in his hand. My harvest comes when it comes, he says, not after ninety days. He is right, and RBI knows it.  [FARM LOANS: the 90-day rule does NOT apply to crop loans]

### ppb/B18b
N031: My daughter will study in Mysuru. An education loan. Up to twenty-five lakh rupees it even counts for the priority sector.  [EDUCATION LOAN: priority sector up to Rs 25 LAKH per person]
N067: Thimmaiah has repaired the tap with a rubber band. Now it is worth twenty-three lakh, he says.  [Next: the priority sector]

### ppb/B19
N028: And last the weaker sections, twelve. Those are, for example, small farmers, artisans, scheduled castes and tribes, self help groups.  [WEAKER SECTIONS: 12 % (small and marginal farmers, artisans, SC / ST, self help groups …)]
N029: The Small Finance Banks and the Urban Cooperative Banks have these same two, seven and a half and twelve. Only for a Regional Rural Bank the weaker sections sub-target is higher, fifteen per cent.  [RRB: weaker sections 15 %]
N032: And a foreign bank with fewer than twenty branches, say nineteen? It has none of these smaller circles.  [Foreign bank, fewer than 20 branches: NO agriculture or weaker section sub-target]

### ppb/B20
N001: Eight sheets of paper hang on a string across the hall of Kadamba Bank in Hosapete, like clothes on a line. Duck your head. They are the eight groups of the priority sector. Two of them, export and others, we leave alone today. Under each of the other six we put its number.  [JAIIB Principles & Practices of Banking · Module B · May / June 2027]
N009: And what if somebody only borrows to repair his house? Then the priority sector limit is much smaller: fifteen, twelve, and ten lakh.  [REPAIR loans: Rs 15 · 12 · 10 lakh]

### ppb/B20b
N022: And we may not do everything like that. All on-lending together may be five per cent of our priority loans.  [All on-lending: max 5 % of the bank's priority sector lending]
N047: Those for agriculture, and forty-eight pieces.  [PSLC Agriculture · 1,200 lakh ÷ 25 = 48]
N070: Mister Bhandari buys three kilos of onions. For the office, he says. So that they see one.  [Next: farm loans and the Kisan Credit Card]

### ppb/B21
N005: For that he takes a crop loan. It runs as long as the crop, from sowing until he has sold it, at most twelve months.  [CROP LOAN (short-term): from sowing to marketing, up to 12 MONTHS]
N025: For a crop loan up to three lakh rupees he pays seven per cent.  [Short-term loan up to Rs 3 LAKH: farmer pays 7 %]
N030: It works only through the Kisan Credit Card, the farmer's card, and only with his Aadhaar.  [Through the KISAN CREDIT CARD · AADHAAR authentication compulsory]

### ppb/B21b
N034: Now three rules about the card itself. How long is it valid, how much security, and who gets a smaller one? Under today's rules, it is valid for five years, and the term loan inside it is too.  [Rules in force on 31 Dec 2026: KCC valid 5 YEARS, term loan 5 years]
N038: And the third. For a very small farmer, with a small piece of land, there is a flexible card. From ten to fifty thousand rupees, without asking what his land is worth.  [MARGINAL farmers: FLEXI KCC Rs 10,000 to Rs 50,000, not linked to land value]

### ppb/B21c
N016: In older papers a farmer with a loan was forced into it. That is over since the monsoon of twenty twenty. Today it is a free choice for everybody, with a loan or without.  [VOLUNTARY for ALL farmers since Kharif 2020 (old: compulsory with a crop loan)]

### ppb/B22c
N024: This is co-lending. You heard the word with the priority sector. Now the rules. Since January twenty twenty-six they apply to every kind of loan, not only to the priority sector.  [Since 1 JANUARY 2026: all loans, not only priority sector]

### ppb/B23
N049: And a man who only buys and sells, a shop, a wholesaler? He may register too, but for one thing only, the priority sector. The other benefits of the law are not for him.  [RETAIL and WHOLESALE TRADE: only for priority sector lending]

### ppb/B26
N052: It began small. In nineteen ninety-one, ninety-two, NABARD tried it with five hundred groups. This is the S-H-G Bank Linkage Programme.  [SHG-BANK LINKAGE PROGRAMME: NABARD pilot 1991-92, about 500 groups]

### ppb/B26b
N046: So do not mix them up. In a self help group they save first, and the group borrows. In a joint liability group they borrow at once, each for himself.  [SHG: 10-20, saves first, group borrows · JLG: 4-10, borrows individually]

### rbwm/A01b
N006: That was not pride, says Poornima, our manager. In those days banks were there to build industry. They lent to factories, and to groups that the government had put first, like farmers. That second part is called priority sector lending.  [BEFORE 1991: corporate · industrial · PRIORITY SECTOR lending]

### rbwm/B03
N036: A person can, a Hindu undivided family can, that is, a joint family which the tax law treats as one. And so can a self-help group.  [ALLOWED: individuals · HUF · self-help groups · registered societies · Section 8 (non-profit) companies]

### rbwm/B03b
N055: There is one more reason why banks like some of these loans. Because the government wants banks to support these loans, they count toward our priority sector lending targets. But only up to certain limits.  [PRIORITY SECTOR: loans that count towards the target]

### rbwm/B06
N017: Yellamma's neighbours have a self-help group, twelve women who save together. May they have one? Yes. For the opening we check only the office bearers.  [SELF-HELP GROUP ✓ · KYC of the OFFICE BEARERS is enough to open]

### rbwm/B08
N056: But remember one exception. A home loan to our own staff does not count for the priority sector target.  [Loans to the bank's own employees ✗]

### rbwm/B08b
N052: This too can count as priority sector, up to ten lakh in a small town, and up to fifteen in a very large one.  [PRIORITY SECTOR, repairs: Rs 15 / 12 / 10 LAKH by size of town]

### rbwm/B08c
N021: Up to three lakh, the economically weaker section, E-W-S.  [EWS: up to Rs 3 LAKH]

### rbwm/B09b
N008: And up to twenty-five lakh, it counts under priority sector lending, the essential areas banks are required to fund. In old books that is twenty. This was asked fifteen times.  [PRIORITY SECTOR: up to Rs 25 LAKH per person (old: Rs 20 lakh)]

### ieifs/A04
N014: That is PM-KISAN. A farmer family that owns land gets six thousand rupees a year from the central government.  [PM-KISAN: Rs 6,000 a year for a landholding farmer family (since 24 February 2019)]
N043: So a bank helps with special loans for farming that saves water and earns more. And the bank has a duty here too. Eighteen rupees of every hundred that it lends must go to agriculture. We will look at that rule closely in a later class.  [Special products for sustainable farming · agriculture target 18% under priority sector lending]

### ieifs/A07
N041: Then, seven and a half for micro enterprises, the smallest businesses. And twelve for the weaker sections. The twelve were ten in older books.  [MICRO ENTERPRISES 7.5% · WEAKER SECTIONS 12% (old: 10%)]
N045: Its farming targets are like ours, eighteen, fourteen and ten. But for the weaker sections it has fifteen, and not twelve.  [RRB: agriculture 18 / 14 / 10 · micro 7.5% · WEAKER SECTIONS 15%]
N050: Urban co-operative banks have sixty as well. And both of them have the same smaller targets that we know, seven and a half for micro, and twelve for the weaker sections.  [URBAN CO-OPERATIVE BANKS (UCB): 60% · micro 7.5% · weaker sections 12%]
N051: One kind of urban co-operative bank is free from all this, the salary earners' bank. Its members all have a salary, and it lends only to them.  [SALARY EARNERS' BANKS: priority sector targets do not apply]
N053: So up to thirty-two may be export credit, and at least eight must be something else. It has no target for farmers at all.  [up to 32% export credit · at least 8% other priority sectors · no sub-targets]
N061: Alongside them, women's self-help groups have been linked with banks since nineteen ninety-two under a programme started by NABARD.  [SHG-BANK LINKAGE: NABARD, 1992]

### ieifs/A08
N044: This paper is a priority sector lending certificate, a PSLC. It is as if your brother has run ten rounds of the field, and you have run six. He sells you two of his rounds for the school report. He still has the sore legs.  [PSLC = PRIORITY SECTOR LENDING CERTIFICATE]
N060: And if the total is reached, but only one smaller target is missed, for example the weaker sections, it is always two points.  [Only a SUB-TARGET missed: Bank Rate −2]
N077: Fourth. Which statement about the certificates is wrong? They are traded on e-Kuber. There are four kinds. The buyer takes over the risk of the loans.  [4. PSLC: which statement is wrong?]

### ieifs/A09
N039: Only for priority sector lending. His loan can get the green slip. The other help for MSMEs, such as subsidies, is not meant for him.  [... ONLY for PRIORITY SECTOR LENDING]

### ieifs/A19
N058: Guaranteed work in the villages in the lean months. Money that goes straight into the account. And loans for women's groups, now up to twenty lakh rupees without security.  [Guaranteed rural work · DIRECT BENEFIT TRANSFER · self-help groups: up to Rs 20 LAKH without collateral]

### ieifs/C02
N010: Third, less lending by order. The share for the priority sectors should fall to ten per cent. This one the government did not accept.  [PRIORITY SECTOR → 10%: NOT ACCEPTED]
N022: Ten per cent for the priority sectors.  [PRIORITY SECTOR at 10%]
N090: Ten per cent for the priority sectors, and thirty-three per cent for the government.  [PRIORITY 10% · GOVERNMENT 33%]

### ieifs/C05
N041: If it has twenty branches or more, it must lend as much to the priority sectors as our banks, forty per cent.  [20 or more branches → PRIORITY SECTOR 40%]

### ieifs/C06
N023: And sixty per cent must go to the priority sectors. Here is a trap. Until last year it was seventy-five, and old questions still say so.  [PRIORITY SECTOR: 60% (old: 75%)]

### ieifs/C12
N015: And here is something you will need in the branch. If a bank does not lend enough to farmers and small firms, it must put the shortfall into a fund with one of these institutions. For farmers, that is the Rural Infrastructure Development Fund, RIDF, with NABARD.  [SHORTFALL in PRIORITY SECTOR lending → funds such as RIDF, with NABARD, SIDBI, NHB]

### ieifs/C13
N045: And two things that every village knows were thought of here. In ninety-two it brought women's savings groups together with banks. And it drew the plan for the Kisan Credit Card.  [SHG-BANK LINKAGE (1992) · model of the KISAN CREDIT CARD]

### ieifs/C15
N005: Today we hear who had this idea, what a self-help group is, what a joint liability group is, and what you may never ask from them.  [1. Microfinance 2. Grameen 3. Self-help group (SHG) 4. Joint liability group (JLG)]
N007: Microfinance means small loans without security, for families with a low income. For such a loan the family may earn at most three lakh rupees in a year.  [MICROFINANCE: small loans, NO COLLATERAL, for LOW-INCOME households (up to Rs 3 LAKH a year)]
N011: In India this grew in three steps. First came co-operatives and rural branches, then self-help groups in the nineties, and after two thousand came companies built just for microfinance.  [1. CO-OPERATIVES, social banking → 2. SHGs in the 1990s → 3. Companies, then apps]
N031: India went its own way. Our women had begun to save in larger groups. In February nineteen ninety-two NABARD asked the banks to try something, to give a loan to the whole group.  [NABARD, FEBRUARY 1992: SHG-BANK LINKAGE PROGRAMME]
N044: Now we count. How many sit on this mat? Fourteen. A self-help group, SHG, has normally ten to twenty members.  [SELF-HELP GROUP (SHG): 10 to 20 members]
N104: The self-help group has ten to twenty members and saves first. The joint liability group has four to ten, and only borrows.  [SHG 10 to 20, SAVES · JLG 4 to 10, BORROWS]

### ieifs/C16
N002: She is Parvati Bai's sister, and we are in her kitchen. Four microfinance companies have lent to her, and on four days a man comes for his money. Yesterday a fifth one stood outside.  [4 loans · 4 days · a fifth man at the door]
N018: Two things make a loan a microfinance loan. There is no security. And the household earns at most three lakh rupees in a year, in the village and in the town.  [MICROFINANCE LOAN = NO COLLATERAL + household income up to Rs 3 LAKH a year (village and town)]
N037: First, it must really do microfinance. At least sixty per cent of its assets must be such loans. Until June twenty twenty-five it was seventy-five.  [QUALIFYING ASSETS: at least 60% of total assets (since 6 June 2025) · old: 75%]
N051: Small finance banks have one extra limit: for their loan to qualify, the microfinance company's total loan book can be at most five hundred crore.  [SMALL FINANCE BANKS: only if the MFI's loans are up to Rs 500 CRORE]
N053: Under weaker sections, a normal commercial bank must lend twelve per cent of its adjusted net bank credit, roughly its main lending base, and a regional rural bank fifteen per cent.  [WEAKER SECTIONS: 12% of ANBC (Regional Rural Banks 15%)]
N057: For a microfinance loan nobody may call or come before nine in the morning, and not after six in the evening.  [MICROFINANCE: only 9 A.M. to 6 P.M.]

### ieifs/C18
N028: And what is the minimum? Ten crore for an investment and credit company, a microfinance company, and a factor, which is a firm that buys unpaid trade bills.  [Rs 10 CRORE: ICC, MFI, FACTOR (old ones by 31 March 2027)]
N053: And they may call her between eight in the morning and seven in the evening. For microfinance it was nine to six.  [CALLS: 8 A.M. to 7 P.M. · microfinance 9 to 6]

### ieifs/D02
N084: In April there was a second round for finance companies. At least half of it had to go to the small and middle ones, and to microfinance.  [TLTRO 2.0 (April 2020): for NBFCs · at least 50% to SMALL and MID-SIZED ones and MFIs]

### ieifs/D29
N037: This format has three versions: form one for people, form two for firms, and form three for microfinance.  [FORM 1: consumer · FORM 2: commercial · FORM 3: microfinance]

### afm/B12
N091: Ponnusamy wipes his glasses. When I was young, he says, we did not have this statement. We had another one, on yellow paper. And with it I once caught a man who had bought a cinema with our crop loan.  [an older sheet, on YELLOW paper]

### afm/B13
N002: A farmer had taken a crop loan from us, for one season, and in the balance sheet everything looked fine. Only this sheet showed the cinema.  [a short CROP LOAN → a CINEMA?]
N025: On the farmer's sheet stood a source, crop loan, for eight months. And a use, building and projector. Long.  [source: CROP LOAN, short · use: BUILDING, long]
