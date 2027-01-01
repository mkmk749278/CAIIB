# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D04 · 2027-01-01 21:09 IST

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
 "id": "D04",
 "title": "NPA provisioning, restructuring, IBC & NARCL",
 "line": "Compute NPA provisions with suspense and guarantees, and trace recovery roads.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Provisions & recovery roads", "arms": [ [ "NPA provisions", [ "Use realisable value, never book value", "Split doubtful: 100% unsecured + secured %", "Exclude standard provisions from PCR" ] ], [ "Suspense & covers", [ "Order: suspense, then security, then cover", "ECGC works only in Doubtful", "CGTMSE works at any NPA stage" ] ], [ "Restructuring watch", [ "Upgrade needs ≥ 10% repaid & ≥ 1 yr clean", "Specified period runs until 20% repaid", "≥ ₹100 cr needs BBB−; ≥ ₹500 cr needs 2" ] ], [ "IBC, SARFAESI & NARCL", [ "IBC Sec 7 bank; Sec 12 max 330 days", "SARFAESI: 60-day notice, no court", "NARCL: 15% cash + 85% Govt-backed SRs" ] ] ] }
    }
   ]
  },
  {
   "t": "Realisable value & 3-loan split",
   "at": 108,
   "b": [
    { "p": "Use **realisable value** (what a sale fetches now), never book value. The doubtful clock starts when the loan turns **doubtful**, not NPA. (ECL starts 1 April 2027.)"
    },
    { "head": [ "Loan (balance, age, security)", "Class & rate", "Provision" ], "row": [ [ "Aruna: ₹80L, 6m NPA, ₹60L", "Sub-std secured (15% whole; unsecured 25%)", "₹12L" ], [ "Bala: ₹120L, 2.5y NPA (18m D), ₹50L", "D-2: ₹70L×100% + ₹50L×40%", "₹90L" ], [ "Chitra: ₹40L, auditor loss", "Loss (100% if still in books)", "₹40L" ] ]
    },
    { "trap": "Taking 40% of ₹120L (₹48L) is the classic trap: always split doubtful loans (D-1 25%, D-2 40%, D-3 100% on secured; 100% on unsecured)."
    }
   ]
  },
  {
   "t": "Gross NPA, Net NPA & PCR",
   "at": 360,
   "b": [
    { "p": "From the three loans: Gross NPA = ₹240L, Specific Provisions = ₹142L, Net NPA = `240 − 142 = **₹98 lakh**`. Provisioning Coverage Ratio (**PCR**) = `142 ÷ 240 × 100 = **59.17%**`."
    },
    { "calc": { "t": "Net NPA % (Gross advances ₹8,000L − ₹142L = ₹7,858L)", "keys": [ "98", "÷", "7858", "×", "100", "=" ], "a": "1.25%" }
    },
    { "trap": "Standard provisions sit in Schedule 5 and **never** enter Net NPA or PCR. Also, RBI has **no** 70% minimum PCR today (70% was a one-time Sep 2010 target)."
    }
   ]
  },
  {
   "t": "ECGC vs CGTMSE: timing trap",
   "at": 496,
   "b": [
    { "sides": [ [ "Export Credit Guarantee Corp", "ECGC cover", "Counts **only in Doubtful**. Ignored in Sub-standard and Loss assets." ], [ "Credit Guarantee Fund (MSE)", "CGTMSE cover", "Counts at **any NPA stage** (Sub-standard, Doubtful, or Loss)." ] ]
    },
    { "p": "Example: ₹40L sub-standard MSE loan with ₹24L CGTMSE cover needs `16 × 15% = **₹2.4 lakh**`. **LGD** (Loss Given Default) never enters today’s sums (belongs to ECL from April 2027)."
    }
   ]
  },
  {
   "t": "Order: suspense, security, cover",
   "at": 560,
   "b": [
    { "p": "Chilakaluripet Castings (MSME, D-2, 75% CGTMSE): ₹60L balance, ₹4L interest suspense; security ₹20L book less 25% haircut (₹15L) less ₹1L costs = ₹14L realisable."
    },
    { "steps": [ [ "Deduct suspense", "60 − 4 = ₹56L net balance." ], [ "Deduct security", "56 − 14 = ₹42L unsecured." ], [ "Apply 75% cover", "42 × 0.75 = ₹31.5L covered; ₹10.5L uncovered at 100%." ], [ "Add secured 40%", "14 × 0.40 = ₹5.6L; Total = **₹16.1 lakh**." ] ]
    },
    { "p": "If realisable security falls to ₹4L (< 10% of ₹60L), ignore security (Loss): 75% CGTMSE covers ₹42L of ₹56L, leaving **₹14 lakh**."
    },
    { "trap": "Interest suspense is **never** a provision; deduct it first, then security, then cover."
    }
   ]
  },
  {
   "t": "Restructuring & upgrade watch",
   "at": 789,
   "b": [
    { "p": "A standard loan restructured drops to **Sub-standard** at once; a restructured NPA keeps its class and keeps ageing."
    },
    { "head": [ "Rule", "Requirement" ], "row": [ [ "Monitoring period (upgrade)", "≥ 10% repaid (incl. capitalised interest) AND ≥ 1 clean year" ], [ "MSME < ₹25 crore", "1 year clean payment from first instalment" ], [ "CC / OD clean test", "Balance not above limit/DP > 30 consecutive days" ], [ "Rating (large loans)", "≥ ₹100 cr: 1 agency ≥ BBB−; ≥ ₹500 cr: 2 agencies" ], [ "Specified period & default", "Watch runs to 20% repaid; default adds 15% extra provision after 30d review" ] ]
    }
   ]
  },
  {
   "t": "IBC 2016 & SARFAESI Act 2002",
   "at": 928,
   "b": [
    { "p": "Insolvency and Bankruptcy Code (**IBC**, 2016; amended May 2026) starts CIRP at **NCLT** (National Company Law Tribunal; decides in 14 days). Promoters lose control to an Insolvency Professional; Committee of Creditors decides."
    },
    { "head": [ "Section / Law", "What it does" ], "row": [ [ "IBC Sec 7 / 9 / 10", "Filing by Financial creditor (bank) / Operational creditor / Corporate debtor" ], [ "IBC Sec 14", "Moratorium freezes suits, asset sales, and SARFAESI recovery" ], [ "IBC Sec 12", "180 days for plan, max **330 days** incl. court time (old 270d trap), else liquidation" ], [ "SARFAESI Act, 2002", "Recover secured NPA without court after a **60-day notice**" ] ]
    }
   ]
  },
  {
   "t": "ARCs, NARCL and IDRCL",
   "at": 1040,
   "b": [
    { "p": "Every Asset Reconstruction Company (**ARC**) registers with RBI, needs **₹300 crore** own funds, and must recover in **5 years** (max **8 years**)."
    },
    { "head": [ "Feature", "NARCL / IDRCL rule" ], "row": [ [ "Target loans & ownership", "Large bad loans > ₹500 crore; PSBs hold 51% in NARCL" ], [ "IDRCL (recovery agent)", "PSBs/FIs hold ≤ 49%; private lenders hold the rest" ], [ "Payment structure", "15% cash + 85% Security Receipts (SRs)" ], [ "Govt of India guarantee", "Up to ₹30,600 crore on NARCL SRs for 5 years" ] ]
    },
    { "key": "NARCL follows all RBI ARC rules; only the Government guarantee on its SRs sets it apart."
    }
   ]
  },
  {
   "t": "Worked case: branch portfolio",
   "at": 1193,
   "b": [
    { "p": "Guntur branch, 31 Mar 2026 (₹ crore). Standard: Farm/housing 200 (0.25%), Small/micro 100 (0.25%), Medium 50 (0.40%), CRE-RH 40 (0.75%), CRE 60 (1%)."
    },
    { "steps": [ [ "Standard provision", "0.50 + 0.25 + 0.20 + 0.30 + 0.60 = **₹1.85 crore** (stays out of PCR)." ], [ "NPA 1: ₹20 cr (Sep 2025, unsec)", "6m Sub-std unsecured (25%) = ₹5 cr." ], [ "NPA 2: ₹40 cr (Mar 2023, ₹15 cr sec)", "D-2: 25×100% + 15×40% = ₹31 cr." ], [ "NPA 3: ₹10 cr (Mar 2021, ₹6 cr sec)", "D-3 (4y doubtful): 100% = ₹10 cr. Total = **₹46 cr**." ], [ "Gross, Net & PCR", "Gross ₹70 cr; Net **₹24 cr**; PCR = 46 ÷ 70 = **65.71%**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1401,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Export loan ₹90L, interest suspense ₹6L, doubtful 9 months, realisable security ₹34L, ECGC cover 60%. Find total provision.", "MSME loan ₹40L, interest suspense ₹4L, CGTMSE cover 75%, realisable security ₹3L. Find total provision.", "A loan turned NPA on 31 December 2022. Which asset class is it in on 31 March 2026?", "Gross NPAs ₹250 crore, specific provisions ₹150 crore, standard provisions ₹20 crore. Find PCR.", "A ₹150 crore restructured loan repays 12% in 14 clean months; one agency rates it BB+. Can it be upgraded?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1401,
   "b": [
    { "ask": [ "**₹28.5 lakh.** Net ₹84L − ₹34L = ₹50L unsecured; 60% ECGC leaves ₹20L at 100%; plus 25% (D-1) of ₹34L (₹8.5L).", "**₹9 lakh.** ₹3L < 10% of ₹40L → Loss, ignore security. Net ₹36L; 75% CGTMSE covers ₹27L, leaving ₹9L at 100%.", "**D-2.** Sub-standard to Dec 2023, then 2 years 3 months in doubtful.", "**60%.** 150 ÷ 250 × 100 = 60%; exclude ₹20 crore standard provisions.", "**No.** Loans ≥ ₹100 crore require investment grade (BBB− or better); BB+ is below that." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1556,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Deduction order in NPA sums?", "Interest suspense → realisable security → guarantee" ], [ "Secured rates: D-1, D-2, D-3?", "25%, 40%, 100% (unsecured always 100%)" ], [ "ECGC vs CGTMSE stage rule?", "ECGC: Doubtful only; CGTMSE: any NPA stage" ], [ "Standard provisions in Net NPA/PCR?", "Never included (sit in Schedule 5)" ], [ "Restructured upgrade & watch end?", "Upgrade: ≥ 10% & 1 yr; watch ends at 20%" ], [ "IBC bank filing & outer cap?", "Section 7; 330 days incl. court time" ], [ "SARFAESI notice period?", "60 days" ], [ "ARC min funds & recovery cap?", "₹300 crore; 5 years (max 8)" ], [ "NARCL payment & Govt guarantee?", "15% cash + 85% SRs; ₹30,600 cr for 5 yrs" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[1] Thirty-first March at Prakash's desk in Guntur. Divya opens Bala Logistics: one hundred twenty lakh overdue for two and a half years, with security worth ninety lakh on paper but only fifty lakh in a sale today. Do we simply take forty per cent of one hundred twenty lakh, or split the balance into secured and unsecured first?
[27] Keep your pick ready; we prove it in chapter one. First, last class's provision sum: a fifty crore standard CRE loan, commercial real estate, with a possible currency loss of forty per cent of EBID.
[40] EBID means earnings before interest and depreciation. What is the total provision?
[55] Commercial real estate takes one per cent while standard: fifty lakh. And on unhedged foreign currency exposure, forty per cent of EBID falls in the forty-basis-point band.
[65] A basis point is one hundredth of one per cent, so forty basis points on fifty crore adds twenty lakh.
[73] Key in fifty, times, one point four, per cent: zero point seven. Seventy lakh, on a loan that is still healthy.
[82] And last class's closing question: a bad loan has both security and a guarantee. Which comes off first?
[92] The security. The guarantee covers only the part the security cannot. In chapter three we prove it with real figures.
[99] We work a full three-loan case today, then a guarantee with interest suspense, and then we follow a bad loan down the roads out of the bank.
## Chapter 1 · Read the branch case
[108] Notice the two security numbers in Bala Logistics: book value is what the security was worth on paper when the loan was given, while realisable value is what a sale would actually fetch now.
[120] Before you pick up the calculator, check three details in the file: how long it's been NPA, what the security would actually fetch, and any deductions.
[130] Which rules do we use today? The ones in force on thirty-first December, twenty twenty-six, because that is the cut-off for a May or June paper: RBI's provisioning directions of twenty twenty-five.
[142] A new system, ECL, expected credit loss, is already issued, but it starts only on first April twenty twenty-seven.
[150] So every sum today uses the present rules: a fixed percentage for each class of bad loan.
[156] Sahana reads Bala's file aloud: ninety lakh book value, fifty lakh realisable. Which figure goes into the sum?
[167] Fifty lakh, the realisable value, estimated realistically. Book value shows what the bank hoped for; realisable value shows what it can actually recover.
## Chapter 2 · Three borrowers, one total
[177] Now line up all three borrowers on Divya's list.
[180] Borrower A, Aruna Textiles: balance eighty lakh, an NPA for six months, realisable security sixty lakh.
[188] Borrower B, Bala Logistics: one hundred twenty lakh, an NPA for two and a half years, realisable security fifty lakh.
[197] Borrower C, Chitra Agro Traders: forty lakh. The stock is missing, and the auditor has marked the loan as not recoverable.
[206] It is still sitting in the books.
[208] First question: classify all three. Name A, B, and C before I do.
[218] A is sub-standard: an NPA for twelve months or less. If a sub-standard loan is unsecured from the start, it takes twenty-five per cent; here the security is well above ten per cent, so it counts as secured.
[232] B spent its first year as sub-standard, then eighteen months in doubtful. That puts it in D-two, one to three years in doubtful.
[241] Keep the clock straight: the doubtful age counts from the day the loan became doubtful, not from the day it became an NPA.
[249] C is a loss asset: the auditor has found the loss, but the bank has not yet written it off.
[255] Second question: Aruna's provision. Sub-standard takes fifteen per cent of the whole balance; the security does not lower it.
[263] Key in eighty, times, fifteen, per cent: twelve lakh.
[268] Third question: Bala. Our opening guess was forty per cent of one hundred twenty, forty-eight lakh. That is the classic wrong answer.
[277] A doubtful loan is always split in two. The part the security cannot cover is the unsecured part, and it takes one hundred per cent.
[286] One hundred twenty minus fifty is seventy lakh unsecured. At one hundred per cent, that is seventy lakh.
[293] The fifty lakh secured part takes the D-two rate, forty per cent. Key in fifty, times, forty, per cent: twenty lakh.
[301] Seventy plus twenty: Bala needs ninety lakh. That is almost double the forty-eight lakh trap.
[308] A quick second one: a D-one loan of ninety lakh with fifty lakh security, what is the provision?
[322] Forty lakh unsecured in full, plus fifty times twenty-five per cent, twelve point five. Fifty-two point five lakh, not twenty-two point five.
[331] This split into secured and unsecured parts is asked again and again.
[337] One paper gave the date a loan turned NPA, not its asset class, so working out the age was part of the sum.
[344] Fourth question: Chitra, the forty lakh loss asset still in the books. What rate?
[352] One hundred per cent. A loss asset should be written off; if it stays in the books, the whole forty lakh is provided.
[360] Fifth question: the total. Twelve, plus ninety, plus forty: one hundred forty-two lakh.
[366] Gross NPA means all bad loans before provisions: two hundred forty lakh here. Net NPA is what is left after provisions: ninety-eight lakh.
[377] PCR, the provisioning coverage ratio, is provisions divided by gross NPA. One forty-two over two forty: about fifty-nine per cent.
[387] One boundary to guard: provisions on standard loans sit in Schedule five, under other liabilities and provisions. They are never taken off gross NPA for net NPA, and never added to the top of PCR.
[400] Gross NPA, net NPA and PCR usually come together, as three questions on one table.
[408] Papers also want net NPA as a percentage. Take care with the lower number. It is net advances: all the loans, minus the provisions held for bad loans.
[419] Say all the loans of this branch are eighty crore rupees, which is eight thousand lakh. The provisions are one hundred forty-two lakh. What is its net NPA ratio?
[441] Net advances are seven thousand eight hundred fifty-eight. Ninety-eight divided by that is one point two five percent.
[448] Two for you now, answers aloud.
[450] If Bala had been doubtful for four years, what rate would its fifty lakh secured part take?
[460] One hundred per cent. Beyond three years in doubtful is D-three, and D-three takes everything.
[467] And does RBI demand a minimum PCR of seventy per cent today?
[475] No. There is no minimum now; each bank decides its own coverage. Seventy per cent was a one-time target for September twenty ten, so in the options it is a trap. Now the guarantees, and three habits go with us: realisable value, a split for every doubtful loan, and no standard provisions in PCR.
## Chapter 3 · Suspense, security, then cover
[496] Divya pulls out an export loan, now sub-standard. It carries cover from ECGC, the Export Credit Guarantee Corporation of India.
[504] ECGC insures banks' export loans: if the exporter fails, it pays part of the loss. Does that cover cut the provision now?
[516] No. Sub-standard takes fifteen per cent of the whole balance, with security and cover both ignored. ECGC cover counts only once the loan is doubtful.
[527] CGTMSE cover works differently. That is the Credit Guarantee Fund Trust for Micro and Small Enterprises, a guarantee for small firms' loans.
[536] Once such a loan is an NPA, at any stage, the guaranteed part needs no provision. Only the rest is provided.
[543] So a forty lakh sub-standard loan with twenty-four lakh guaranteed: sixteen lakh, times fifteen per cent, two point four lakh.
[552] Mix them up and you lose the mark: ECGC counts in doubtful only, while CGTMSE counts at any NPA stage.
[560] Now a harder file: Chilakaluripet Castings, an MSME, a micro, small and medium enterprise.
[568] It is in D-two, with seventy-five per cent CGTMSE cover.
[572] The balance is sixty lakh, and four lakh of it sits in interest suspense.
[577] Sahana asks what interest suspense is. It is interest charged on paper but never received, so the bank keeps it out of income.
[586] The security's book value is twenty lakh. The valuer cuts a quarter for a quick sale, and legal and selling costs take one lakh.
[595] Sahana's instinct: the four lakh in suspense is already set aside, so count it as provision. That is the trap.
[603] Interest suspense is never a provision. Take it off the balance first. Sixty minus four: fifty-six lakh.
[610] Next, the realisable value. Twenty lakh less a quarter is fifteen; less one lakh of costs, fourteen lakh.
[617] That quarter cut, the haircut, is this valuer's estimate for this case. RBI sets no haircut rate; it asks only for a realistic value.
[627] Now the order. Security comes off before the cover. Fifty-six minus fourteen leaves forty-two lakh unsecured.
[635] Never put the cover on the full sixty lakh. Cover works only on the part the security cannot reach.
[642] Seventy-five per cent of forty-two is thirty-one point five lakh. The guaranteed part needs no provision.
[648] Forty-two minus thirty-one point five leaves ten point five lakh, unsecured and uncovered. That takes one hundred per cent.
[656] The fourteen lakh secured part takes the D-two rate. Fourteen, times forty, per cent: five point six lakh.
[663] Ten point five plus five point six: sixteen point one lakh in all.
[668] Now change one fact. Suppose the security, after the cut and costs, would fetch only four lakh.
[674] The rule compares that with the amount outstanding in the account, sixty lakh. Ten per cent of sixty is six lakh, and four is below it; even on the net fifty-six, the line is five point six, so the answer is the same.
[690] So the rules ignore the security completely, and the account goes straight to loss.
[695] With security ignored, all fifty-six lakh is unsecured. Seventy-five per cent cover takes forty-two lakh; the other fourteen lakh is provided in full.
[706] ECGC would not help a loss asset: the rules allow its deduction only for doubtful loans. Then the whole balance is provided.
[715] One more warning. LGD, loss given default, never enters today's provisioning sums.
[721] LGD belongs to the ECL system that starts in April twenty twenty-seven. Under the rules your paper follows, a provisioning sum never uses it.
[731] Your turn. Eastern Spices: fifty lakh, two lakh in interest suspense, D-one, realisable security eighteen lakh, fifty per cent ECGC cover. Work out the provision.
[759] Fifty minus two, forty-eight. Minus eighteen, thirty lakh unsecured. Cover takes half, so fifteen lakh is uncovered, at one hundred per cent.
[769] Eighteen lakh secured at the D-one rate, twenty-five per cent: four point five. Total, nineteen point five lakh.
[777] If you got twenty point five lakh, you left the interest suspense in. Always follow the same order: deduct suspense first, then realisable security, then apply guarantee cover.
## Chapter 4 · Fix the loan: restructuring
[789] Krishna Hardware pays half its overdue interest. Can Prakash call it standard again?
[797] No. A plain NPA goes back to standard only when every rupee overdue, on every facility of that borrower, is paid.
[806] Now suppose a borrower cannot pay everything. The bank restructures: it changes the loan's terms, a longer period or smaller instalments.
[815] A standard loan that is restructured drops to sub-standard at once. An NPA that is restructured keeps its class and keeps ageing.
[824] It cannot climb back on the first payment; it must get through a watch with no default.
[829] That watch, the monitoring period, lasts until at least ten per cent is repaid, counting interest added to the loan, and at least one year.
[838] For loans of one hundred crore or more, a credit rating agency must also grade it triple B minus or better.
[845] That is the lowest investment grade, meaning reasonably safe. From five hundred crore, two agencies must give that grade.
[853] Small firms, MSME loans below twenty-five crore, follow a simpler test: one year of clean payment from the first instalment.
[861] And what is clean for a cash credit or an overdraft? It has no instalments. There, the balance must not stay above the limit, or the drawing power if that is lower, for more than thirty days in a row.
[874] The watch does not stop at the upgrade. It runs on as the specified period, until twenty per cent is repaid.
[881] A default during either watch means a fresh plan. Fifteen per cent extra provision follows when the review period ends, thirty days after the default. This is not the twenty per cent for a late plan on very large borrowers from last class; that one is about time lost, this one about a new default.
[901] Two numbers to watch, and they do different jobs: ten per cent repaid plus one clean year lifts the loan, while twenty per cent repaid ends the watch.
[910] Quick check. A restructured loan has repaid twelve per cent in its first eight months. Can it be upgraded?
[921] Not yet. Ten per cent is done, but one year from the first payment is not. Four more clean months first.
## Chapter 5 · Court or sale: the code and NARCL
[928] When restructuring fails, road two is the Insolvency and Bankruptcy Code, twenty sixteen, the law for companies that cannot pay their debts.
[937] Three can start CIRP, the corporate insolvency resolution process, at the NCLT, the National Company Law Tribunal.
[946] A financial creditor, a lender like a bank, section seven; a supplier owed money, section nine; or the company itself, section ten.
[955] Under the Code, that supplier is an operational creditor, and the company that owes is the corporate debtor.
[962] The tribunal should decide within fourteen days. Once it admits the case, section fourteen declares a moratorium: a freeze on recovery.
[970] No new suits, no sale of the company's assets, and no recovery action under SARFAESI either.
[976] SARFAESI, the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act of two thousand two, lets a bank recover a secured loan that is an NPA without going to court.
[989] First a sixty-day notice to pay. If the borrower does not, the bank takes the security and sells it.
[996] An insolvency professional takes over running the company. The committee of creditors, the lenders of money, decides its future. Promoters, the owners, lose control.
[1006] Section twelve gives one hundred eighty days for a plan, and three hundred thirty days at most, court time included.
[1013] With no plan approved, the company is liquidated: its assets are sold and the money shared among creditors.
[1020] Old notes say one hundred eighty plus ninety, two hundred seventy days. Since twenty nineteen, the outer limit is three hundred thirty.
[1028] The code was amended again in twenty twenty-six, and most of that has been in force since the twenty-sixth of May. The basics you just heard stay the same.
[1040] Road three: sell the bad loan. An ARC, an asset reconstruction company, buys bad loans from banks and works to recover them.
[1049] NARCL, the National Asset Reconstruction Company Limited, is one such ARC, set up for very large old loans, above five hundred crore each.
[1061] Public sector banks own fifty-one per cent of it. A partner, IDRCL, the India Debt Resolution Company Limited, does the recovery work.
[1070] In IDRCL, public sector banks and institutions hold forty-nine per cent at most; private lenders hold the rest.
[1077] NARCL pays a bank fifteen per cent in cash and eighty-five per cent in security receipts.
[1084] A security receipt is a paper that pays the bank later, only as and when the loan is actually recovered.
[1091] Those receipts carry a Government of India guarantee, up to thirty thousand six hundred crore, valid for five years.
[1097] If recovery falls short of a receipt's face value, the guarantee pays the gap, once the loan is resolved or liquidated.
[1105] Every ARC, NARCL included, is registered with RBI, needs three hundred crore of its own funds, and must recover within five years, eight at most.
[1116] The difference is the guarantee. Only NARCL's receipts carry the government's promise; an ordinary ARC's receipts carry none.
[1124] Two quick ones on the roads after an NPA.
[1127] Under which section does a bank file for insolvency, and what is the outer time limit?
[1137] Section seven, as a financial creditor. And three hundred thirty days, court time included.
[1142] Is NARCL outside the ARC rules because the government backs it?
[1151] No. It is an ARC like any other, registered with RBI; only the government guarantee on its receipts sets it apart. Those are the three roads after an NPA: restructure with a watch, file under section seven with a three-hundred-thirty-day cap, or sell to an ARC.
## Close
[1168] One mixed question. A D-two loan has interest suspense, security, and ECGC cover. What comes off first, and can one instalment upgrade it?
[1182] Suspense first, then security, then cover. And no: a plain NPA needs every overdue rupee paid; a restructured one needs its watch.
[1193] Now Divya's last file, the kind the papers love most: standard and bad loans in one table. South Bank's Guntur branch, thirty-first March twenty twenty-six, in crore.
[1205] Standard loans: farm credit and individual housing, two hundred; small and micro enterprises, one hundred; medium enterprises, fifty; CRE residential housing, forty; ordinary CRE, sixty.
[1219] Step one: pause if you want to jot those five standard-loan amounts down and multiply by each category's rate, minding the medium enterprises. What is the total standard provision?
[1246] One point eight five crore. Farm and housing, two hundred times zero point two five per cent, zero point five zero. Small and micro, one hundred times zero point two five, zero point two five. Medium, fifty times zero point four zero, zero point two zero. CRE residential, forty times zero point seven five, zero point three zero. CRE, sixty times one per cent, zero point six zero.
[1273] Now the bad loans, given by dates, not labels. Loan one: twenty crore, NPA since thirtieth September twenty twenty-five, with no security from the start. Loan two: forty crore, NPA since thirty-first March twenty twenty-three, security fifteen crore. Loan three: ten crore, NPA since thirty-first March twenty twenty-one, security six crore.
[1298] Step two: place each loan in its asset class before calculating any rupee.
[1312] Loan one, six months: sub-standard, unsecured from the start, twenty-five per cent. Loan two: one year sub-standard to March twenty twenty-four, then two years doubtful: D-two. Loan three: four years doubtful: D-three.
[1328] Step three: work out the provision on each, and the total. Give the keys a go yourself before I go on.
[1349] Forty-six crore. Loan one: twenty times twenty-five per cent, five. Loan two: twenty-five unsecured in full, plus fifteen times forty per cent, six; thirty-one. Loan three: D-three takes all of it, ten.
[1364] Step four: find gross NPA, net NPA, and PCR. Try it on the calculator; stop the video if you need longer.
[1385] Gross seventy crore. Net, seventy minus forty-six, twenty-four crore; the one point eight five of standard provision stays out. PCR: forty-six, divide, seventy, times one hundred, sixty-five point seven one per cent.
[1401] Then five, all from Divya's kind of files. First, no options: an export loan of ninety lakh, interest suspense six lakh, doubtful for nine months, security thirty-four lakh, ECGC cover sixty per cent. What is the total provision?
[1432] Twenty-eight and a half lakh. Suspense off: eighty-four. Security off: fifty unsecured. Cover takes sixty per cent, thirty, leaving twenty at one hundred per cent. Plus thirty-four times twenty-five per cent, eight and a half.
[1446] Two, no options: an MSME loan of forty lakh, interest suspense four lakh, CGTMSE cover seventy-five per cent, security now worth three lakh. What is the provision?
[1474] Nine lakh. Three lakh is under ten per cent of the loan, so it is a loss asset and the security is ignored. Thirty-six after suspense; the cover takes twenty-seven; nine is provided in full.
[1487] Third: a loan turned NPA on thirty-first December twenty twenty-two. On thirty-first March twenty twenty-six, which asset class is it in?
[1501] D-two. Sub-standard to December twenty twenty-three, then two years and three months in doubtful.
[1507] Four, no options: gross NPAs two hundred fifty crore, specific provisions one hundred fifty, standard provisions twenty. What is PCR?
[1524] Sixty per cent. One fifty over two fifty; the twenty of standard provisions stays out.
[1529] Five: a one-hundred-fifty-crore loan was restructured. Fourteen months after the first repayment began, twelve per cent of it is repaid, no default, and one agency rates it double B plus. Can it be upgraded?
[1548] No. From one hundred crore, the rating must be investment grade, triple B minus or better. Double B plus is below that.
[1556] Tell Sahana what she missed today, aloud: the case steps, then the three roads.
[1566] Three classes, the doubtful split, suspense then security then cover; and three roads: restructure, tribunal, sale.
[1575] One practice sum before next class: NARCL buys a pool of bad loans for six hundred crore. Work out how much comes as cash, and how much as security receipts.
[1586] And one puzzle to bring with you: when interest rates rise one per cent, why does one bank's profit climb while another bank of the exact same size loses?
[1596] Three files, two guarantees and three roads out. That finishes the bad loans. Next class, Mr. Venkat from treasury picks up the interest-rate question.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
