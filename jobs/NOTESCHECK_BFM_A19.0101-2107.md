# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A19 · 2027-01-01 21:07 IST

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
 "id": "A19",
 "title": "2026 ECB Rules, ADR, GDR, FCCB & Masala Bonds",
 "line": "Apply 2026 ECB rules and distinguish ADR, GDR, IDR, FCCB, and RDB.",
 "video": "NnytaOUCUt0",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Borrowing abroad & DRs", "arms": [ [ "2026 ECB rules", [ "Limit: higher of USD 1B or 300% net worth", "3-yr MAMP; market cost; no RBI guarantee", "Working capital allowed; NPA payoff barred" ] ], [ "Reporting & LSF", [ "LRN before drawdown; event-based ECB 2", "7 calendar days from month-end", "LSF: ₹7,500 + 0.025%×A×n, round up ₹100" ] ], [ "ADR, GDR & FCCB", [ "ADR/GDR: Form DRR in 30 days by custodian", "FCCB: ECB until conversion, outside FDI cap", "Equity conversion is MAMP exempt" ] ], [ "IDR & Masala Bonds", [ "IDR in INR only; 1-yr lock, 30-day sale", "Masala Bonds shift FX risk to investor", "Bank overseas AT1 PDIs cap 1.5% RWAs" ] ] ] }
    }
   ]
  },
  {
   "t": "2026 ECB: borrowers & lenders",
   "at": 98,
   "b": [
    { "p": "From **16 February 2026**, External Commercial Borrowings (**ECB**) sit in Schedule I of RBI’s Borrowing and Lending Regulations (pre-16 Feb 2026 LRN loans keep old rules except reporting)."
    },
    { "head": [ "Booth", "2026 rule" ], "row": [ [ "Eligible borrowers", "Any non-individual Indian entity under a Central/State Act permitting ECB (insolvency if plan permits; FEMA probes allowed if disclosed in ECB 1)" ], [ "Recognised lenders", "Any non-resident, overseas branch of RBI-regulated lender, or IFSC financial institution" ] ]
    },
    { "trap": "Old shortlist limits and the FATF/IOSCO lender-country requirement are both gone."
    }
   ]
  },
  {
   "t": "New ECB limit: higher of two",
   "at": 185,
   "b": [
    { "p": "Limit = **higher** of **USD 1 billion** outstanding ECB, or **300% of net worth** (total external + domestic debt on last audited standalone balance sheet). Regulated financial borrowers are exempt. (A bank’s own overseas borrowing cap is higher of 100% unimpaired Tier 1 or USD 10M; Tier 2 is a distractor.)"
    },
    { "calc": { "t": "Net worth USD 450M, domestic debt USD 250M", "keys": [ "450", "×", "3", "−", "250", "=" ], "a": "USD 1,100M", "note": "Exceeds USD 1,000M, so limit is USD 1,100M. For NW 250M & debt 150M (600M vs 1B), limit is USD 1B." }
    },
    { "trap": "Old USD 750M/FY cap and 7:1 equity ratio are gone; never pick the lower limb."
    }
   ]
  },
  {
   "t": "MAMP, cost & barred end-uses",
   "at": 347,
   "b": [
    { "p": "Standard Minimum Average Maturity Period (**MAMP**) is **3 years** (no earlier call/put; old 5/7/10-yr tiers are gone). Fixed all-in-cost ceilings are removed for 3-yr+ ECBs (market cost; related-party arm’s length; commitment fees and Indian taxes excluded). Two-way FX↔INR conversion is allowed."
    },
    { "head": [ "Rule", "Detail" ], "row": [ [ "Manufacturing 1 to 3 yr", "Up to USD 150M outstanding (was 50M/yr); Trade Credit cap (+300 bps FX / +250 bps INR)" ], [ "Now permitted (3-yr)", "Working capital and general corporate purposes" ], [ "Barred (Reg 3A)", "Chit/Nidhi, real estate/farmhouses, restricted agri, TDR, non-strategic securities, NPA rupee-loan payoff, restricted on-lending" ], [ "RBI guarantee bar", "Banks, AIFIs, NBFCs cannot issue any guarantee, SBLC, LoU, or LoC" ] ]
    }
   ]
  },
  {
   "t": "LRN, event ECB 2 & late fees",
   "at": 529,
   "b": [
    { "p": "File **Form ECB 1** via AD bank for Loan Registration Number (**LRN**); **never** draw before LRN. Revised ECB 1 & **event-based Form ECB 2** (no nil returns): **7 calendar days** from month-end (AD forwards in 7d; AD change needs NOC). Missing 4 quarters + unreachable = untraceable (RBI & ED)."
    },
    { "p": "From 1 Apr 2026, Late Submission Fee (**LSF**): ECB 1 = flat **₹7,500**; ECB 2 = `₹7,500 + (0.025% × A × n)`, max 100% of A, **rounded up** to next ₹100, paid via NEFT/RTGS in 30 days."
    },
    { "calc": { "t": "₹16 crore ECB 2 delayed 6 months (n = 0.5)", "keys": [ "160000000", "×", "0.00025", "×", "0.5", "+", "7500", "=" ], "a": "₹27,500" }
    }
   ]
  },
  {
   "t": "Parking, security & conversion",
   "at": 677,
   "b": [
    { "head": [ "Operation", "Rule" ], "row": [ [ "Parking (INR use)", "Bring to AD bank by next month-end; park in unencumbered FDs max 1 year" ], [ "Parking (FX use)", "Park abroad in deposits or short debt instruments max 1 year" ], [ "Hedging & security", "Old 70% infra hedge rule gone; security on any asset with lender NOC" ], [ "Equity conversion", "Allowed (even matured unpaid ECB) under NDI Rules; MAMP exempt; rate of agreement date or lower liability" ] ]
    }
   ]
  },
  {
   "t": "ADR, GDR and FCCB rules",
   "at": 780,
   "b": [
    { "sides": [ [ "ADR (US) / GDR (global)", "Depository Receipts (2014)", "Indian firm deposits shares with Domestic Custodian; Foreign Depository issues DRs (sponsored or unsponsored). Custodian files **Form DRR** in **30 days** & tracks 2-way fungibility." ], [ "Foreign Currency Convertible Bond", "FCCB (1993 Scheme)", "Hybrid debt with equity option; regulated as **ECB** until conversion. Stays **outside FDI sectoral cap** until converted; conversion is **MAMP exempt**." ] ]
    }
   ]
  },
  {
   "t": "IDR & Masala Bonds (RDBs)",
   "at": 874,
   "b": [
    { "p": "**Indian Depository Receipts (IDRs)**: foreign company issues in India via Domestic Depository in **INR only** (USD 5B market cap; immediate repatriation; foreign banks with Indian branch/sub need regulator nod). Buyers: residents, FPIs, NRIs. **1-year lock-in**, partial 2-way fungibility up to **25%/yr**; resident individual redeeming to foreign shares must sell within **30 days**."
    },
    { "p": "**Masala Bonds (RDBs)**: foreign investor bears currency risk. Indian banks may issue for AT1 PDIs, Tier 2, or infra/affordable housing. From **1 Oct 2025**, bank overseas AT1 PDIs cap at **1.5% of RWAs** (replacing 49%)."
    },
    { "trap": "“IDRs are issued in US dollars.” False. IDRs are denominated in Indian Rupees only."
    }
   ]
  },
  {
   "t": "Worked case: Godavari Forgings",
   "at": 1085,
   "b": [
    { "p": "Paid-up equity USD 120M, free reserves USD 180M, domestic loans USD 140M. Wants USD 120M for 2 yrs + SBLC; files ECB 2 on ₹25 cr 3 months (0.25 yr) late."
    },
    { "steps": [ [ "ECB limit", "Net worth = USD 300M; 300×3 − 140 = 760M vs 1,000M → **USD 1 billion**." ], [ "Maturity & SBLC", "2-yr USD 120M fits 1 to 3 yr manufacturing cap (USD 150M, Trade Credit cost cap), but **SBLC barred**." ], [ "Late Submission Fee", "25 cr × 0.00025 × 0.25 + 7,500 = ₹23,125 → round **up** to **₹23,200**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1225,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Does the USD 750 million per financial year automatic ECB cap still apply to a new ECB?", "ECB statements after 16 Feb 2026: (1) any non-individual Indian entity under a Central/State Act permitting ECB is eligible; (2) lender must be FATF/IOSCO compliant; (3) working capital is permitted. Which are correct?", "Which is NOT a permitted use of a 3-year ECB: working capital, general corporate purposes, capex, or repaying an NPA domestic rupee loan?", "A borrower has no drawdown, servicing, or balance change in June. Must it file Form ECB 2 for June?", "Statements: (1) GDR lets an Indian firm raise FX abroad without listing shares there; (2) IDRs are issued in USD; (3) foreign firms issue IDRs via a Domestic Depository in India. Which are true?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1225,
   "b": [
    { "ask": [ "**No.** Replaced by the higher of USD 1 billion outstanding or 300% of net worth.", "**1 and 3 only.** The FATF/IOSCO lender-country rule was removed in Feb 2026.", "**Repaying an NPA domestic rupee loan.** Still barred under Regulation 3A.", "**No.** Form ECB 2 is event-based; no nil returns are required.", "**1 and 3 only.** IDRs are issued in Indian Rupees only." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1352,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "2026 ECB borrowing limit?", "Higher of USD 1B outstanding or 300% net worth" ], [ "Standard MAMP & mfg exception?", "3 yrs; mfg 1 to 3 yrs up to USD 150M outstanding" ], [ "Can Indian banks issue ECB SBLC?", "No, blanket RBI guarantee bar" ], [ "Form ECB 2 trigger & deadline?", "Event-based; 7 calendar days from month-end" ], [ "LSF rounding rule?", "Always round UP to nearest ₹100" ], [ "ECB parking limit (INR or FX)?", "Maximum 1 year" ], [ "Form DRR filer & deadline?", "Domestic Custodian within 30 days of close" ], [ "IDR currency, lock-in & sale rule?", "INR only; 1-yr lock; resident sells shares in 30d" ], [ "Bank overseas AT1 PDI cap?", "1.5% of RWAs (from 1 Oct 2025)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Deccan Precision Limited in Hyderabad wants to borrow twenty million dollars from abroad for a new plant, and asks your branch whether the old seven-fifty-million cap applies and whether you can back it with a standby LC. Tonight we build the bridge for Indian companies borrowing from abroad.
[19] First, last class's homework: a twenty-eight-lakh flat in the ninety per cent LTV slab. Loan and margin?
[32] Loan twenty-five lakh twenty thousand rupees; margin two lakh eighty thousand rupees. And from two classes back: who bears FCNR B currency risk?
[45] The bank bears it, since repayment is in foreign currency. This topic appeared in four of seven exam cycles, and ECB changed in twenty twenty-six.
[56] By the end, you will apply the twenty twenty-six ECB rules and tell ADR, GDR, IDR, FCCB, and Masala Bonds apart.
## Opening
[66] Put Deccan Precision's file on the board: an auto-component manufacturer in Hyderabad looking to borrow twenty million dollars from abroad for a new plant.
[75] Their finance head asks your branch two things: whether the old seven-fifty-million annual cap applies, and whether our bank can issue a standby LC guarantee.
[89] Keep your answer. Exam guides still teach the pre-twenty-twenty-six ECB rules, so let's cross the bridge booth by booth to see the current law.
## Chapter 1 · ECB after February 2026
[98] External Commercial Borrowings after sixteen February twenty twenty-six. RBI consolidated ECB into Schedule One of the Borrowing and Lending Regulations.
[109] Old loans with a Loan Registration Number, LRN, before sixteen February twenty twenty-six stay on old rules, except reporting. First booth: who is an eligible borrower?
[124] Any non-individual Indian entity formed or registered under a Central or State Act, if its Act permits ECB. So Deccan Precision easily qualifies.
[135] Older papers asked this as an all-three statement: FDI-eligible entities, Port Trusts and recognised startups. Today's rule is wider, so treat that old shortlist as history, not a limit.
[149] Firms under insolvency or restructuring may borrow if their plan permits. Pending FEMA investigations do not bar borrowing once disclosed in Form ECB One.
[160] Second booth: recognised lenders. Old notes say the lender must be from an FATF or IOSCO compliant country, the global anti-money-laundering and securities bodies.
[172] Not anymore. From sixteen February twenty twenty-six, recognised lenders are any person resident outside India, overseas branches of RBI-regulated lenders, and IFSC financial institutions.
[185] Third booth: borrowing limit. Write this down: the limit is the higher of one billion dollars outstanding ECB, or three hundred percent of net worth.
[196] Three hundred percent covers total external plus domestic debt on the last audited standalone balance sheet. Financial-sector regulated borrowers are exempt from this cap.
[207] If a question gives a bank's Tier One and Tier Two capital, it is most likely asking the bank's own overseas borrowing limit which the money-market lessons teach: one hundred percent of unimpaired Tier One, or ten million dollars, whichever is higher. Tier Two is only a distractor.
[227] Notice the trap: the old seven-fifty-million per financial year cap and seven-to-one equity ratio are gone. Let's work a limit sum together.
[237] Both caps are old-paper favourites. The borrowing limit was asked in July twenty twenty-four, and an option of seven-fifty-million was still on offer in June twenty twenty-six; the seven-to-one ratio, which applied to loans from a foreign equity holder, came up in July twenty twenty-four. So read every limit question against today's rule.
[259] A manufacturer has audited standalone net worth of four hundred fifty million dollars, and existing domestic loans of two hundred fifty million. Maximum ECB? Take the time you need on the calculator, and pause me if it helps.
[283] Three hundred percent means times three: press four-five-zero times three, equals one thousand three hundred fifty million total debt. Minus two-five-zero domestic debt gives one thousand one hundred million.
[297] Compare Limb A, one thousand million, against Limb B, one thousand one hundred million. Take the higher figure: one thousand one hundred million dollars.
[307] Your turn. Net worth two hundred fifty million dollars; existing domestic loans one hundred fifty million. What is the maximum ECB? Pause and work it out.
[329] Three hundred percent of two-five-zero is seven-fifty; minus one-fifty equals six hundred million. Compare with one billion: higher is one billion dollars.
[339] The commonest wrong answer is six hundred million, picking the lower limb instead of the higher limb. Never fall for that.
[347] Fourth booth: Minimum Average Maturity Period, called MAMP. Standard MAMP is three years, and call or put options cannot be exercised earlier.
[358] One key exception: manufacturing companies may borrow for one to three years, capped at one hundred fifty million dollars outstanding, replacing the old fifty-million annual cap.
[372] The old maturity table was asked as a case in July twenty twenty-four: five, seven or ten years by purpose, and one year for a manufacturer up to fifty million dollars a year. Those purpose tiers have gone: three years is now the rule for all, with the manufacturing carve-out.
[391] Fifth booth: cost of borrowing. Many think the old fixed all-in-cost ceiling still applies. Wrong: RBI removed fixed ceilings for three-year-plus ECBs.
[403] Cost must match prevailing market conditions, and related-party loans must be at arm's length. Commitment fees and Indian statutory taxes stay outside borrowing cost.
[414] Only sub-three-year manufacturing ECBs face a ceiling: the Trade Credit cap, benchmark plus three hundred basis points for foreign currency or two-fifty for rupees.
[425] Currency conversion is now two-way: foreign currency to rupee, and rupee back to foreign currency. Now, sixth booth: barred end-uses under Regulation three-A.
[436] Barred: chit funds, Nidhi, real estate business and farmhouses, restricted agriculture and plantations, TDR trading, non-strategic securities, NPA rupee-loan repayment, and restricted on-lending.
[450] Notice what moved off the negative list: ordinary working capital and general corporate purposes are now allowed at three-year MAMP. And the guarantee bar?
[463] Entities regulated by RBI, including banks, All-India Financial Institutions or AIFIs, and NBFCs, cannot issue any guarantee, standby LC, Letter of Undertaking, or Letter of Comfort for ECBs. So Deccan Precision's standby LC request fails.
[482] Two at the first booth. One: can a regulated NBFC exceed the three-hundred-percent net-worth ECB cap? Two: can an Indian bank issue an ECB guarantee?
[498] One: yes, regulated financial borrowers are exempt. Two: no, RBI entities face a blanket guarantee bar. Remember this clean rule: higher of one billion or three hundred percent of net worth, three-year MAMP, no RBI guarantee.
[515] When a question mixes ECB with a Letter of Credit, as one did in December twenty twenty-five, ask what the LC does. A standby LC that backs the foreign loan is a guarantee, so an Indian bank cannot issue it.
## Chapter 2 · Reporting, late fees, operations, and conversion
[529] After the loan is signed: reporting, late fees, parking, and equity conversion. Warm-up: what is the outstanding cap for one-to-three-year manufacturing ECBs?
[543] One hundred fifty million dollars outstanding. Now follow reporting: first, file Form ECB One through your designated AD bank for a Loan Registration Number.
[553] Rule: never allow drawdown before the LRN is allotted. If no drawdown happens, the AD bank may ask RBI to cancel the LRN.
[563] If loan terms change after LRN, with lender consent, file Revised Form ECB One within seven calendar days from month-end. Changing AD banks requires a no-objection certificate.
[576] Many think Form ECB Two is filed every month, even with zero activity. That rule ended. From twenty twenty-six, Form ECB Two is event-based.
[587] File Form ECB Two within seven calendar days of month-end when proceeds arrive, servicing occurs, or balances change. AD banks forward it in seven days.
[597] What if a borrower vanishes? Missing specified returns for four consecutive quarters, unreachable, and inoperative at registered office triggers untraceable status, reported to RBI and ED, the Enforcement Directorate.
[612] From one April twenty twenty-six, Late Submission Fee for a delayed Form ECB One or Revised One is a flat seven thousand five hundred rupees.
[622] Each delayed Form ECB Two counts separately: seven thousand five hundred rupees plus zero point zero two five percent of amount A times years n.
[632] Capped at one hundred percent of A, rounded up to the nearest hundred, paid via NEFT or RTGS within thirty days. Let's calculate one.
[642] Say a sixteen-crore Form ECB Two drawdown return is six months late, so n equals zero point five zero.
[649] Quick sanity check: zero point zero two five percent is two thousand five hundred rupees per crore a year, or times zero point zero zero zero two five on your calculator. Press sixteen crore, times zero point zero zero zero two five, times zero point five.
[666] That gives twenty thousand rupees. Add seven thousand five hundred fixed: total LSF is twenty-seven thousand five hundred rupees. Already a multiple of one hundred.
[677] Operational rules: rupee proceeds reach the AD bank by next month-end and park in unencumbered fixed deposits up to one year. Same one-year cap abroad.
[687] Examiners like this as a scene: ECB drawn in June, money needed only in December. Rupee use: bring it to the AD bank by next month-end and park it in unencumbered fixed deposits. Foreign-currency use: park it abroad in deposits or short debt instruments. Either way, at most one year.
[709] The old seventy-percent mandatory hedging rule for infrastructure borrowers is gone. Security may cover immovable, movable, financial, or intangible assets with domestic lender NOC.
[722] Finally, converting ECB into equity. Even matured unpaid ECB may convert under Non-Debt Instruments, NDI, Rules, with lender consent, no extra cost, other-lender notice, and MAMP exempt.
[738] Which exchange rate fixes the rupee liability on conversion? The rate prevailing on the conversion agreement date, or a rate that gives no higher liability.
[748] The paperwork, tested. One: how many calendar days does a borrower get to file Form ECB Two? Two: does MAMP block equity conversion?
[764] One: seven calendar days from month-end. Two: no, equity conversion is MAMP exempt. Put one crisp line on the board: LRN before drawdown, event-based ECB Two in seven calendar days.
## Chapter 3 · ADR, GDR, FCCB, IDR, and overseas rupee bonds
[780] The second lane on our bridge: depository receipts and overseas bonds. A fee to recall first: the flat LSF for a delayed Form ECB One?
[793] Seven thousand five hundred rupees. Now look at American and Global Depository Receipts, ADR in the US and GDR globally, under the Depository Receipts Scheme twenty fourteen.
[805] An Indian company deposits shares with a Domestic Custodian in India; a Foreign Depository issues receipts abroad. Both sponsored and unsponsored DRs are permitted.
[816] In plain words, a GDR lets an Indian company raise foreign currency, usually dollars or euros, from overseas investors through an international depository bank, without listing its own shares abroad. GDR questions came up in June twenty twenty-three and in several June twenty twenty-six shifts.
[836] The Domestic Custodian files Form DRR, the Depository Receipt Return, within thirty days of issue close and monitors two-way fungibility, re-issuing DRs within headroom without breaching sectoral caps.
[850] Next: Foreign Currency Convertible Bonds, or FCCBs. They are hybrid debt with an equity option, still under the nineteen ninety-three scheme, regulated as ECB until conversion.
[862] FCCBs stay outside the FDI sectoral cap until converted, and conversion is MAMP exempt. Now flip our bridge around for Indian Depository Receipts.
[874] Many candidates think IDRs are issued in US dollars. Wrong. A foreign company issues IDRs in India through a Domestic Depository in Indian Rupees only.
[886] Proceeds are immediately repatriated abroad, under a five-billion-dollar market cap. Foreign banks with an Indian branch or subsidiary need prior sectoral regulator approval.
[897] Residents, Foreign Portfolio Investors, or FPIs, and NRIs may buy IDRs. Redemption has a one-year lock-in and no automatic fungibility, only partial two-way fungibility up to twenty-five percent yearly.
[913] Crucial resident rule: if an Indian individual redeems IDRs into foreign shares, they may hold those shares only to sell within thirty days of conversion. Hold one simple rule here: ADR and GDR go out with thirty-day DRR, IDR comes in rupees with one-year lock and thirty-day sale.
[938] Last instrument: Rupee-Denominated Bonds overseas, or RDBs, called Masala Bonds. Because principal and coupon are fixed in rupees, who bears the exchange rate risk?
[953] The foreign investor bears the exchange rate risk, not the Indian borrower. Indian banks may issue overseas rupee bonds for three specific purposes.
[962] Additional Tier One Perpetual Debt Instruments, Tier Two capital, and long-term infrastructure or affordable housing bonds. Watch the October twenty twenty-five rule change on Additional Tier One.
[974] From one October twenty twenty-five, overseas foreign-currency or rupee-bond Additional Tier One PDIs cap at one point five percent of Risk Weighted Assets, replacing forty-nine percent. Keep one short line on the board: Masala Bonds shift currency risk abroad, bank overseas Additional Tier One caps at one point five percent of RWAs.
[998] Second lane, tested. One: in which currency are IDRs denominated? Two: what is the current cap on a bank's overseas Additional Tier One PDIs?
[1014] One: Indian Rupees only. Two: one point five percent of Risk Weighted Assets. Remember: ADR and GDR go abroad; IDR comes to India in rupees.
## Close
[1027] Back to Deccan Precision: their twenty-million-dollar ECB fits the new cap easily, but our Indian bank cannot issue a Standby Letter of Credit, SBLC, guarantee.
[1038] Mixed check, three quick questions. One: can an ECB be converted from rupees into dollars under twenty twenty-six rules?
[1049] Yes, two-way conversion is permitted. Two: who files Form DRR, and within how many days?
[1059] The Domestic Custodian, within thirty days of close. Three: does an Indian company's FCCB count inside the FDI sectoral cap before conversion?
[1073] No: outside the sectoral cap until converted into equity.
[1078] Before the round, one branch case built the way recent papers build them: you derive a figure first, then use it.
[1085] Godavari Forgings Limited, an auto-axle maker in Pune, banks with South Bank. Its last audited standalone balance sheet shows paid-up equity of one hundred twenty million dollars, free reserves of one hundred eighty million, and domestic term loans of one hundred forty million. No ECB yet.
[1103] Step one: find its net worth, then its maximum ECB. Work it on your own first; the pause button is yours.
[1123] Net worth: one-two-zero plus one-eight-zero equals three hundred million dollars. Three hundred percent of three hundred million equals nine hundred million total debt; minus one-four-zero leaves seven hundred sixty million. The other limb is one billion, so the higher figure, one billion dollars, is the limit.
[1142] Step two: Godavari wants one hundred twenty million dollars for two years to buy machinery, and asks your branch for a standby LC in favour of the foreign lender. Does the maturity work, and can you issue the standby?
[1160] The maturity works: a manufacturer may borrow for one to three years up to one hundred fifty million dollars outstanding, within the Trade Credit cost ceiling. The standby, no: the guarantee bar covers every RBI-regulated bank.
[1175] Step three: Godavari files a Form ECB Two three months late, on a flow of twenty-five crore rupees. Pause the video to press it out: what is the Late Submission Fee?
[1198] Three months is three divided by twelve, zero point two five of a year. Twenty-five crore at zero point zero two five percent times zero point two five gives fifteen thousand six hundred twenty-five rupees; plus seven thousand five hundred makes twenty-three thousand one hundred twenty-five.
[1215] And the last trap: the fee is rounded up to the next hundred, never down. So South Bank's advice to Godavari reads twenty-three thousand two hundred rupees.
[1225] Now the past-exam round: five questions in today's forms.
[1229] Question one: an option says seven hundred fifty million dollars per financial year under the automatic route. For a new ECB today, do you pick it?
[1241] No. That is the pre-twenty-twenty-six cap. Today it is the higher of one billion dollars outstanding or three hundred percent of net worth.
[1251] Question two, three statements on ECBs after sixteen February twenty twenty-six. One: any non-individual Indian entity under a Central or State Act that permits ECB is eligible. Two: the lender must be from an FATF or IOSCO compliant country. Three: working capital is now a permitted use. Which are correct?
[1280] One and three. The lender-country rule went with the old framework.
[1284] Question three, the negative form: which one is not a permitted use of a three-year ECB today: working capital, general corporate purposes, capital expenditure, or repaying a domestic rupee loan that has turned NPA?
[1304] Repaying the NPA rupee loan. Regulation three-A still bars it.
[1309] Question four: a borrower had no drawdown, no repayment and no change in balance in June. Must it file Form ECB Two for June?
[1320] No. ECB Two is event-based now, so there are no nil returns.
[1325] Question five, three statements. One: a GDR lets an Indian company raise foreign currency abroad without listing its shares there. Two: IDRs are issued in US dollars. Three: IDRs are issued by foreign companies through a Domestic Depository in India. Which are true?
[1349] One and three. IDRs are in rupees only.
[1352] Now say this bridge back to me, lane by lane. First: ECB?
[1361] Higher of one billion or three hundred percent net worth, three-year MAMP, market cost, guarantee bar, seven-day event ECB Two. Second: ADR, GDR, IDR?
[1376] ADR and GDR file Form DRR in thirty days; IDR is foreign shares in rupees, one-year lock-in, thirty-day sale. Next: FCCB and RDB?
[1391] FCCB is ECB until conversion; Masala Bonds shift currency risk abroad; bank overseas Additional Tier One PDIs cap at one point five percent of RWAs.
[1402] Foreign equity investment comes next class. Homework: calculate LSF for a thirty-two-crore Form ECB Two return delayed by nine months.
[1412] Next class, we cross the equity lane of this bridge: telling FDI from FPI when a Singapore investor funds an Indian startup.
[1420] That finishes our bridge for overseas borrowing and receipts. Put the notebook away, rest well, and join me again on OfficerOS.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
