# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A19c · 2027-01-01 21:19 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "A19c",
 "title": "FDI Pledges, FIRMS, FLAIR, LSF & Refunds",
 "line": "Clear share pledges, file FIRMS/FLAIR forms, compute LSF, and handle refunds.",
 "video": "ygUYlfR3Qg4",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "FDI paperwork at the AD desk", "arms": [ [ "Share pledges", [ "4 routes clear at AD without RBI nod", "Sec 19(2) bank cap: lower of 30% / 30%", "Invocation follows creation-date rules" ] ], [ "FIRMS & FLAIR", [ "30 days to issue; 60 days to transfer", "AD verifies eKYC 3d, SMF in 5 working days", "Annual FLA Return due 15 July" ] ], [ "Late Submission Fee", [ "Non-flow flat ₹7,500; flow adds 0.025%×A×n", "Round months UP and fee UP to ₹100", "Beyond 3 years goes to compounding" ] ], [ "Documents & refunds", [ "FIRC, KYC, valuation ≤ 90 days old", "60 days to allot; +15 days to refund", "Companies Act interest never cures FEMA" ] ] ] }
    }
   ]
  },
  {
   "t": "Four AD-cleared pledge routes",
   "at": 91,
   "b": [
    { "p": "Under **Rule 9(8)** of NDI Rules, 4 unencumbered share-pledge routes clear at the AD bank **without RBI approval** (existing lenders’ NOC required; other pledges need RBI approval):"
    },
    { "head": [ "Route", "Purpose & key checks" ], "row": [ [ "1. ECB promoter", "Co-terminus with ECB; Statutory Auditor end-use cert; prior AD NOC" ], [ "2. To Indian bank", "Investee credit; auditor cert, SEBI disclosures; BR Act Sec 19(2) cap (lower of 30% company capital or 30% bank capital + reserves)" ], [ "3. To overseas bank", "Genuine business **abroad only** (never India investment); yearly CA cert" ], [ "4. To RBI NBFC", "Investee credit; prior Board resolution, post-use auditor cert, SEBI disclosures; cure concentration breach in **30 days** of invocation" ] ]
    },
    { "trap": "On invocation, sectoral caps, entry routes, and pricing lock at **creation date**, never invocation date."
    }
   ]
  },
  {
   "t": "FIRMS portal & 30-day forms",
   "at": 318,
   "b": [
    { "p": "Single Master Form (**SMF**) on RBI’s **FIRMS** portal covers 9 forms. Entity Master (1 Entity User) → Business User (AD verifies eKYC in **3 working days**). Since 4 Jan 2023, SMF auto-acknowledges; AD verifies in **5 working days**."
    },
    { "head": [ "30-day form", "Who files & trigger" ], "row": [ [ "FC-GPR / ESOP", "Company from FDI equity issue (merged old ARF) / ESOP grant" ], [ "DRR", "Domestic Custodian within 30 days of DR issue close" ], [ "LLP-I / InVI", "LLP from receipt of consideration / Investment vehicle from unit issue" ], [ "CN / DI", "Startup on CN issue (resident on CN transfer); DI: DPIIT 30d + Form DI 30d" ] ]
    }
   ]
  },
  {
   "t": "60-day transfer forms & FLAIR",
   "at": 410,
   "b": [
    { "head": [ "Form", "Window, filer & exception" ], "row": [ [ "FC-TRS", "**60 days** of transfer or payment (earlier); **resident party** files (every tranche if deferred). Non-repatriable NR ↔ resident is **exempt**" ], [ "LLP-II", "Resident transferor/transferee within **60 days** of funds" ], [ "LEC (FII) / LEC (IFI)", "AD banks for exchange FPIs / individual foreign investors (since June 2026)" ], [ "FLA Return (FLAIR)", "Annual by **15 July** (companies, LLPs, AIFs with FDI/ODI; unaudited → provisional + revise with RBI nod; no balance sheet). Skip if only share application money or non-repatriable shares; IFSC files with IFSCA" ] ]
    },
    { "key": "Thirty days to issue, sixty days to transfer, fifteen July for annual FLA."
    }
   ]
  },
  {
   "t": "Uniform Late Submission Fee",
   "at": 544,
   "b": [
    { "p": "Since **30 Sep 2022**, uniform **LSF** applies up to **3 years** (> 3 yrs → FEMA compounding; pay in 30 days; cap 100% of A): non-flow (FLA) = flat **₹7,500**; flow = `₹7,500 + (0.025% × A × n)` where `n` rounds **up** to nearest month (2 decimals) and fee rounds **up** to next ₹100."
    },
    { "calc": { "t": "₹5 crore FC-GPR delayed 6 months (n = 0.50)", "keys": [ "50000000", "×", "0.00025", "×", "0.50", "+", "7500", "=" ], "a": "₹13,750 → ₹13,800", "note": "₹2 cr delayed 3m 10d → 4m (0.33) → ₹9,150 → ₹9,200. ₹5,000 filing caps at ₹5,000." }
    },
    { "trap": "Not rounding partial months up, or not rounding the fee up to the next ₹100, costs the mark."
    }
   ]
  },
  {
   "t": "Receipt documents & channels",
   "at": 795,
   "b": [
    { "p": "From **Jan 2025**, FDI funds may arrive via any repatriable FX/INR account or a **Special Rupee Vostro Account (SRVA)**."
    },
    { "head": [ "Checklist item", "Requirement" ], "row": [ [ "Onboarding & proof", "Authority Letter + user PAN; FIRC + overseas bank KYC (or debit statement), 60d allotment declaration, MOA" ], [ "Valuation Certificate", "CA, SEBI Merchant Banker, or practicing Cost Accountant; **≤ 90 days old** on investment date" ], [ "Compliance & FC-TRS", "Declaration + CS cert (+ Govt nod if needed); FC-TRS adds transfer extract & consents" ], [ "WOS pre-incorp shares", "Lower of 5% authorised capital or USD 5 lakh; Statutory Auditor cert; report 30d (≤ 1 yr)" ] ]
    }
   ]
  },
  {
   "t": "60-day allotment & 15-day refund",
   "at": 904,
   "b": [
    { "p": "Allot shares within **60 days** of receiving money (partly paid: 60 days from each call). If unallotted, refund within **15 days** after (by **Day 75**)."
    },
    { "p": "Before refund, the AD bank checks bonafides, permitted receipt mode, and Companies Act interest (collecting reason letter, Board resolution, original FIRC, and interest note). On exit, AD remits sale proceeds net of taxes if held repatriably within pricing rules."
    },
    { "trap": "“Paying Companies Act delayed-refund interest cures a late refund under FEMA.” False. Missing Day 60/75 remains a FEMA contravention."
    }
   ]
  },
  {
   "t": "Worked case: Nilgiri Precision",
   "at": 1048,
   "b": [
    { "p": "Unlisted Nilgiri receives ₹3 crore FDI equity from Kestrel (Singapore), allots on Day 49, and files FC-GPR 4 months and 5 days late."
    },
    { "steps": [ [ "Allotment", "Day 49 is within **60 days** → compliant." ], [ "LSF calculation", "4m 5d rounds up to 5m (5 ÷ 12 = 0.42). 3 cr × 0.00025 × 0.42 + 7,500 = ₹10,650 → round up to **₹10,700**." ], [ "Later sale to resident", "**Form FC-TRS** by the **resident party** within **60 days** of transfer or payment (earlier)." ], [ "Annual FLA Return", "**Yes**, due **15 July** (holds repatriable FDI shares)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1163,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Statements: (1) promoter may pledge borrower shares for ECB; (2) pledge may run beyond ECB maturity; (3) BR Act Sec 19(2) caps bank pledgee holding at lower of 30% company capital or 30% bank capital + reserves. Which are correct?", "All are 30-day forms except one: Form FC-GPR, Form LLP-I, Form CN (on transfer), Form LLP-II. Which one?", "A non-resident holding Indian shares on a non-repatriable basis sells them to a resident. Who files Form FC-TRS?", "Statements: (1) AD verifies SMF in 5 working days; (2) Valuation Certificate may be up to 180 days old; (3) unaudited companies file provisional FLA by 15 July and revise with RBI approval. Which are correct?", "A company allots ₹8 crore of equity shares and files FC-GPR 9 months late. Calculate the LSF." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1163,
   "b": [
    { "ask": [ "**1 and 3 only.** An ECB promoter pledge must be co-terminus with ECB maturity.", "**Form LLP-II.** Like FC-TRS, it is a 60-day transfer form.", "**Nobody.** Sales between a non-repatriable non-resident and a resident are exempt from FC-TRS.", "**1 and 3 only.** A Valuation Certificate can be at most **90 days** old.", "**₹22,500.** 8 cr × 0.00025 × 0.75 = ₹15,000; plus ₹7,500 fixed = ₹22,500." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1277,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Pledge invocation rules lock on?", "Creation date, never invocation date" ], [ "NBFC concentration breach cure?", "30 days from invocation" ], [ "AD verify eKYC vs SMF form?", "3 working days vs 5 working days" ], [ "FC-GPR vs FC-TRS filing windows?", "30 days vs 60 days (resident files FC-TRS)" ], [ "FLA Return due date & skips?", "15 July; skip if only application money or non-repatriable" ], [ "LSF limit & rounding?", "Up to 3 yrs (> 3 yrs compounding); round months & ₹100 UP" ], [ "Valuation Certificate max age?", "90 days on investment date" ], [ "Allotment & refund windows?", "60 days to allot; +15 days to refund (Day 75)" ], [ "SRVA allowed for FDI receipts?", "Yes, since January 2025" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Opening
[0] Foreign investment funds for shares and convertible notes have just landed at your Pune AD bank desk, and the investor now wants to pledge those shares to an Indian bank. Today we clear the paperwork at the bank desk.
[14] Homework first: fifty lakh shares plus ten lakh convertible debentures, FPI holds five point five lakh. FDI or FPI?
[29] Diluted total is sixty lakh. Five point five over sixty is nine point one seven per cent: below ten, so FPI.
[38] And from two classes back: under the twenty twenty-six rules, which return reports ECB drawdowns and repayments, and by when?
[51] Form ECB Two, event-based, within seven calendar days of month-end. Now back to our Pune AD bank desk.
[58] Meridian's five crore for shares and thirty lakh for notes have landed. No shares allotted yet.
[65] Meridian also wants to pledge its shares to an Indian bank for Sahyadri's working capital loan.
[71] Some officers say every non-resident share pledge needs RBI approval. Others say the AD bank clears it. Your view?
[83] Keep that answer handy. Today, three trays: pledges, reporting with late fees, and documents for inflows and refunds.
## Chapter 1 · Pledge of shares: who, to whom, why, and invocation
[91] First tray: pledge of shares. The common belief: every such pledge needs RBI's prior approval.
[98] Wrong. Under Rule nine, sub-rule eight of the NDI Rules, four pledge routes run without RBI approval, verified by the AD bank.
[108] Route one: a promoter of an Indian ECB borrower may pledge shares of the borrower or associate resident companies.
[115] Three rules: co-terminus with ECB maturity, Statutory Auditor end-use certificate, and prior AD bank NOC.
[123] Now three routes for a non-resident holding Indian equity instruments or investment-vehicle units.
[129] Route two: pledge to an Indian bank for bona-fide credit facilities to that Indian investee company.
[137] It needs a Statutory Auditor utilisation certificate, SEBI disclosures, and Banking Regulation Act section nineteen compliance.
[145] Section nineteen-two caps a bank's holding, even as pledgee, at thirty per cent of the company's paid-up capital,
[152] or thirty per cent of the bank's own paid-up capital and reserves, whichever is less.
[157] So our opening question: Meridian's pledge to an Indian bank is route two. The AD bank clears it.
[165] Route three: pledge to an overseas bank for credit to the investor, its non-resident promoter, or an overseas group company.
[173] Strict fence: the loan is for genuine business abroad only, never for investment in India, with a yearly CA certificate.
[181] Route four: pledge to an RBI-registered NBFC for bona-fide credit to the Indian investee company.
[189] Three checks for NBFCs: a Board resolution before the loan, an auditor's certificate after use, and SEBI disclosures.
[196] If invocation makes an NBFC breach credit concentration norms, how many days does it get to sell and cure the breach?
[208] Thirty days from invocation. Across all four routes, shares must be unencumbered, with existing lenders' NOC and AD verification.
[217] Big invocation trap. If a pledge is invoked two years later, which date's sectoral cap and pricing apply?
[228] The rules in force at creation of the pledge, not the invocation date. Entry routes, caps, and pricing lock at creation.
[235] Any other pledge needs RBI's prior approval.
[239] The pledge tray, tested. First: can a non-resident pledge Indian shares to an overseas bank to fund an Indian subsidiary?
[250] No: overseas-bank pledge loans cannot fund any Indian investment. Second: days for an NBFC to cure a concentration breach?
[262] Thirty days from invocation. Third: on invocation, do sectoral caps apply as at creation or invocation?
[273] As at creation of the pledge. Keep this one-liner in mind: four pledge routes clear at the AD desk, invocation follows creation-date rules.
## Chapter 2 · Reporting on FIRMS and FLAIR
[282] Second tray: reporting and late fees. From the first tray: what is a bank's section nineteen-two share-pledge cap?
[293] The lower of thirty per cent of the company's paid-up capital, and thirty per cent of the bank's own capital and reserves.
[300] Examiners test pledges with statements or an except question. Three favourite flips: an overseas-bank pledge said to fund an Indian subsidiary, whichever is less in section nineteen-two turned into whichever is higher, and invocation-date rules put in place of creation-date rules.
[318] Transactional foreign investment returns sit inside the Single Master Form, SMF, on RBI's FIRMS portal, the Foreign Investment Reporting and Management System, covering nine forms.
[330] First, the company registers its Entity Master, with one Entity User per entity.
[336] Next, a Business User registers; the AD bank verifies the Business User's eKYC within three working days.
[343] Since four January twenty twenty-three, SMF forms are auto-acknowledged on submission, and the AD bank verifies within five working days.
[352] Now split the reporting table into two buckets: thirty-day forms and sixty-day forms.
[357] Start with the company thirty-day forms: Form FC-GPR, Foreign Currency Gross Provisional Return, by the Indian company from issue of FDI equity instruments, merging the old Advance Reporting Form.
[372] Still in the company thirty-day tray: Form ESOP on grant, and Form DRR by the domestic custodian from close of a DR issue.
[381] Then the LLP and fund thirty-day pair: Form LLP One from receipt of consideration, and Form InVI by an investment vehicle from unit issue.
[392] Also thirty days: Form CN by a startup on issue, and by the resident party on a convertible-note transfer.
[400] And Form DI for downstream investment: notify DPIIT in thirty days of investment, and file Form DI in thirty days of allotment.
[410] Sixty days: Form FC-TRS, Foreign Currency Transfer of Shares, for transfers between a repatriable non-resident and a resident, or a non-repatriable non-resident.
[422] File FC-TRS within sixty days of transfer or payment, whichever is earlier; onus sits on the resident party.
[430] Two FC-TRS traps: a sale between a non-repatriable non-resident and a resident is exempt; deferred deals file on every tranche.
[439] Second sixty-day form: Form LLP Two, filed by the resident transferor or transferee within sixty days of receiving funds.
[451] On stock exchanges, AD banks file Form LEC FII, the foreign institutional investment return, for FPIs, and, since June twenty twenty-six, Form LEC IFI for individual foreign investors.
[465] Annually, companies, LLPs, and Alternative Investment Funds, AIFs, with FDI or ODI file the Foreign Liabilities and Assets Return on RBI's FLAIR, Foreign Liabilities and Assets Information Reporting, portal by fifteen July.
[482] Unaudited accounts? File provisional figures by fifteen July and revise after audit with RBI approval. No balance sheet is attached.
[491] Entities holding only share application money or only non-repatriable shares skip FLA; IFSC entities file with IFSCA, the International Financial Services Centres Authority.
[504] In reporting statements, watch three flips: the FC-TRS duty put on the non-resident instead of the resident party, a non-repatriable seller's sale to a resident called reportable, and an entity with only share application money dragged into the FLA Return.
[521] Forms and windows, tested. Window for FC-GPR versus FC-TRS? And who files Form DRR?
[534] Thirty days and sixty days. The domestic custodian files DRR. Put one crisp line on the board: thirty days to issue, sixty days to transfer.
## Chapter 3 · The late fee
[544] Now the late fee itself. By what date is the FLA Return due?
[552] Fifteenth July. Now, what happens when a form is late?
[559] The Late Submission Fee, LSF. Many recall an old slab where the percentage doubled every year of delay.
[568] Gone. Since thirty September twenty twenty-two, RBI applies one uniform LSF matrix. Write this down once.
[576] Non-flow returns like FLA pay a flat seven thousand five hundred rupees per return.
[583] Flow returns use the ECB Two formula: seven thousand five hundred plus zero point zero two five per cent times A times n.
[592] A is the rupee amount; n is years of delay rounded upwards to the nearest month, to two decimals.
[599] LSF caps at one hundred per cent of A, rounds upwards to the nearest hundred, and must be paid within thirty days.
[607] LSF works up to three years from the due date. Beyond three years, delays go to FEMA compounding.
[614] Late-fee sums now often come with no options, so you cannot work back from the choices. The marks go on three slips: not rounding the months up, not rounding the fee up to the next hundred, and a zero lost between crore and lakh.
[630] Worked sum: suppose a company files FC-GPR for five crore rupees six months late, so n is zero point five zero.
[638] Remember the mental anchor: zero point zero two five per cent is two thousand five hundred rupees per crore a year, or times zero point zero zero zero two five on your calculator. Press five crore times zero point zero zero zero two five: twelve thousand five hundred. Times zero point five zero: six thousand two hundred fifty.
[660] Add seven thousand five hundred: thirteen thousand seven hundred fifty. Don't stop there. Round up to the hundred: thirteen thousand eight hundred rupees.
[673] Try another: an LLP files LLP One for two crore rupees three months and ten days late. What is n?
[684] Round up to four months: four over twelve is zero point three three. Now two crore times zero point zero zero zero two five: what do you get?
[699] Five thousand. Times zero point three three gives sixteen fifty; add seven thousand five hundred for nine thousand one fifty, rounded up to nine thousand two hundred.
[710] Your turn. A startup files Form CN for forty lakh rupees one year and six months late. Pause the video and compute LSF.
[730] Forty lakh at zero point zero two five per cent, times zero point zero zero zero two five on your calculator, is one thousand; times one point five zero is one thousand five hundred.
[742] Add seven thousand five hundred: nine thousand rupees exact. A five-thousand-rupee filing caps at five thousand.
[749] Work out the late fee's n. A form is seven months and three days late. What is n?
[759] Eight months: eight over twelve, zero point six seven. Second: flat LSF for a delayed FLA Return?
[771] Seven thousand five hundred rupees. Third: what happens if a form is filed four years late?
[780] Compounding: LSF stops at three years. Hold one simple rule here: seven thousand five hundred, plus the formula for flow returns; round the months up and the fee up to the next hundred; past three years, compounding.
## Chapter 4 · Documents for receiving investment and for refunds
[795] Third tray: documents. How many working days does the AD bank get to verify an SMF form?
[805] Five working days. First, check RBI's January twenty twenty-five update on how investment money may arrive.
[813] Now any repatriable foreign currency or rupee account works, plus Special Rupee Vostro Accounts.
[819] Now open the document checklist for obtaining foreign investment and filing FC-GPR.
[825] One, portal onboarding: an Authority Letter on company letterhead, plus the user's own PAN.
[832] Two, payment proof: FIRC, Foreign Inward Remittance Certificate, and investor KYC from the overseas remitting bank, or a debit statement for repatriable accounts.
[843] At the counter, the bank usually also takes the company's declaration that shares will be issued within sixty days, and a copy of its Memorandum of Association, MOA.
[854] Three, Valuation Certificate from a CA, SEBI Merchant Banker, or practicing Cost Accountant, at most ninety days old on the investment date.
[864] Four, signed Declaration and Company Secretary certificate confirming Companies Act and FEMA compliance, plus Government approval where required.
[872] Special case: a wholly owned subsidiary's shares for pre-incorporation expenses, up to five per cent of authorised capital or five lakh dollars, whichever is less.
[883] It needs a Statutory Auditor certificate, and reporting within thirty days, no later than one year from incorporation.
[890] FC-TRS adds transfer-agreement extracts and buyer-seller consent letters; excess inflow needs a note stating prior use, future use, or refund.
[904] Now refunds. Shares must be allotted within sixty days of receiving the money.
[909] For partly paid shares, sixty days runs from each call payment. If not allotted in sixty days, refund within fifteen days after, by Day seventy-five.
[919] Before a refund, the AD bank checks three things: the applicant's bonafides, a permitted mode of receipt, and Companies Act interest.
[928] So for a refund the bank usually asks for the company's letter giving the reason, a Board resolution, the original FIRC, and an interest note.
[938] Final trap. Many think paying delayed-refund interest under the Companies Act cures a late refund under FEMA.
[946] False. Missing sixty-day allotment or fifteen-day refund remains a FEMA contravention even if Companies Act interest is paid.
[954] On exit later, the AD bank remits sale proceeds net of taxes if held repatriably and sold within pricing rules.
[963] Documents, tested. First: days to allot equity and days to refund?
[971] Sixty days to allot, fifteen days after to refund. Second: is a Special Rupee Vostro Account an allowed payment channel?
[982] Yes, since January twenty twenty-five. Third: if Sahyadri refunds on Day ninety with Companies Act interest, is FEMA compliance clean?
[994] No: still a FEMA contravention. Keep one short line on the board: FIRC, KYC, ninety-day valuation, sixty to allot plus fifteen to refund.
## Close
[1006] Let's close Sahyadri and Meridian's file at our Pune desk.
[1009] Sahyadri allots the five crore shares within sixty days, or refunds in fifteen, then files FC-GPR and Form CN within thirty days each.
[1019] Meridian's pledge to an Indian bank clears with an auditor's certificate, SEBI norms, and the thirty per cent cap.
[1025] Mixed check. A company refunds on Day eighty with interest, and files FC-TRS four years late. Name both consequences.
[1039] Day eighty is a FEMA contravention despite interest, and a four-year reporting delay exceeds three years, so it needs compounding.
[1048] Before the round, one branch file in today's style. Nilgiri Precision Limited, an unlisted company, banks with South Bank in Bengaluru. It receives three crore rupees of FDI equity money from Kestrel Holdings of Singapore.
[1062] Step one: Nilgiri allots the shares on day forty-nine. In time?
[1069] Yes. Allotment is due within sixty days of receiving the money, so day forty-nine is inside.
[1076] Step two: Nilgiri files Form FC-GPR four months and five days after its due date. Pause the video and find the Late Submission Fee, no options given.
[1099] Four months and five days rounds up to five months: five divided by twelve is zero point four two, to two decimals. Three crore at zero point zero two five per cent is seven thousand five hundred; times zero point four two is three thousand one hundred fifty; plus seven thousand five hundred is ten thousand six hundred fifty. Rounded up to the next hundred: ten thousand seven hundred rupees.
[1124] Step three: two years later Kestrel sells some shares to a resident buyer in India. Which form, who files, and within how many days?
[1138] Form FC-TRS, filed by the resident party, within sixty days of the transfer or the payment, whichever is earlier.
[1146] Step four: must Nilgiri file the FLA Return by fifteen July?
[1154] Yes. It holds repatriable FDI shares. Only entities with just share application money, or just non-repatriable shares, skip it.
[1163] Now the past-exam round: four questions in today's forms.
[1167] Question one, three statements. One: a promoter may pledge shares of the borrowing company to secure its ECB. Two: that pledge may run beyond the ECB's maturity. Three: under section nineteen-two of the Banking Regulation Act, a bank's holding, even as pledgee, is capped at thirty per cent of the company's paid-up capital or thirty per cent of its own paid-up capital and reserves, whichever is less. Which are correct?
[1199] One and three. A promoter's ECB pledge must be co-terminus with the ECB's maturity.
[1205] Question two, the except form. All of these are thirty-day forms except one: Form FC-GPR, Form LLP One, Form CN on a convertible-note transfer, Form LLP Two. Which one?
[1224] Form LLP Two. Like FC-TRS, it is a sixty-day transfer form.
[1229] Question three: a non-resident who holds Indian shares on a non-repatriable basis sells them to a resident. Who files Form FC-TRS?
[1241] Nobody. That sale is exempt from FC-TRS.
[1244] Question four, three statements. One: the AD bank verifies an SMF form within five working days. Two: a Valuation Certificate may be up to one hundred eighty days old on the investment date. Three: a company with unaudited accounts on fifteen July files provisional FLA figures and revises them after audit with RBI approval. Which are correct?
[1272] One and three. The Valuation Certificate can be at most ninety days old.
[1277] Now pause. From memory, name the three trays we filled today, and one rule from each.
[1289] Here is the full recap: pledge routes; thirty- and sixty-day forms, fifteen July FLA, uniform LSF; and receipt and refund documents.
[1300] Homework: a company allots eight crore rupees of equity shares and files FC-GPR nine months late. Calculate the LSF.
[1311] Next class, we visit a special zone on Indian soil, GIFT City, where banks deal in foreign currency under their own regulator.
[1319] That's the paper trail cleared, form by form. Stretch your legs, sleep well, and OfficerOS takes you to GIFT City next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
