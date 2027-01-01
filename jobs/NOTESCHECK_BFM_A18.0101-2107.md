# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A18 · 2027-01-01 21:07 IST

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
 "id": "A18",
 "title": "FEMA vs Income-tax 2025, NRI loans & property",
 "line": "Classify residency under both laws, price NRI loans, and check property rules.",
 "video": "bMtpzm9maJI",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Residency, NRI loans, property", "arms": [ [ "Door 1: FEMA", [ "Looks back >182 days last FY", "Job/study/return flips Day 1", "Tourists stay NR even >182 days" ] ], [ "Door 2: IT Act 2025", [ "Current tax-year physical days", "Deemed Resident Sec 6(7) > ₹15L", "RNOR Sec 6(13): 4 ways with OR" ] ], [ "NRI loans", [ "Deposit loans: no cap, no break", "No overseas loan against NRO", "Housing: resident LTV, rent repays" ] ], [ "Property & assets", [ "No buying farmland or TDR trading", "Inherit anything; max 2 homes out", "No 10-year lock-in; no new PPF" ] ] ] }
    }
   ]
  },
  {
   "t": "Door 1: FEMA residency",
   "at": 97,
   "b": [
    { "p": "Under **FEMA Sec 2(v)**, the base test looks backwards: **more than 182 days** in India in the **preceding financial year**. Two intention limbs override day counts on **Day 1**:"
    },
    { "sides": [ [ "Going abroad: Sec 2(v)(i)(A)", "Non-resident Day 1", "Leave for employment, business, or an uncertain period (includes students going abroad to study)." ], [ "Returning: Sec 2(v)(i)(B)", "Resident Day 1", "Return permanently for job, business, or uncertain period; NRE and NRO redesignate immediately." ] ]
    },
    { "key": "FEMA looks back and reads intention; permanent leave or return flips Day 1."
    },
    { "trap": "“A foreign tourist staying 200 days in India becomes a FEMA resident.” Wrong. Without uncertain-period intention, he stays non-resident; onus of proof is on the individual."
    }
   ]
  },
  {
   "t": "Door 2: Income-tax Act, 2025",
   "at": 242,
   "b": [
    { "p": "From 1 April 2026, **“tax year”** (Sec 3(1)) replaced “previous year”. Income-tax ignores intention and counts **current tax-year physical days**. Under **Sec 6(2)**, meeting **either** test makes you resident:"
    },
    { "head": [ "Test / Exception", "Rule" ], "row": [ [ "Basic Test A (Sec 6(2))", "182 days or more in current tax year" ], [ "Basic Test B (Sec 6(2))", "60 days this year + 365 days in 4 prior tax years" ], [ "Sec 6(3) & 6(4) exceptions", "Only 182-day test for Indian citizen leaving for job / ship crew, or Indian citizen/PIO visiting India" ], [ "High-income visitor (Sec 6(5))", "Non-foreign income > **₹15 lakh**: **120 days** replaces 60 (+ 365 in 4 prior years)" ] ]
    },
    { "trap": "“Both Test A and Test B must be met.” Wrong. Meeting **either** one makes you resident."
    }
   ]
  },
  {
   "t": "Deemed Resident and RNOR",
   "at": 340,
   "b": [
    { "p": "**Deemed Resident (Sec 6(7))**: Indian citizen, Indian income **> ₹15 lakh**, not liable to tax elsewhere, **0 days in India needed** (Sec 6(8): does not apply if already resident normally)."
    },
    { "p": "**RNOR (Sec 6(13))** if **any one** holds: non-resident 9 of 10 prior years; <=729 days in 7 prior years; high-income visitor staying 120 to 181 days (Sec 6(5)); or Deemed Resident (Sec 6(7), automatically RNOR under Sec 6(13)(c))."
    },
    { "head": [ "Status (Sec 5)", "Income taxed in India" ], "row": [ [ "ROR", "Global income" ], [ "RNOR", "Indian income + foreign income only from business controlled / profession set up in India" ], [ "NR", "Indian income only" ] ]
    },
    { "trap": "“Deemed Residents pay tax on all global income, or staying outside India >182 days is an RNOR rule.” Wrong. Deemed Residents are automatically **RNOR**, and cite **2025 sections** (6(2), 6(5), 6(7), 6(13)), not repealed 1961 ones."
    }
   ]
  },
  {
   "t": "Loans against NRE & FCNR(B)",
   "at": 531,
   "b": [
    { "p": "Loans in India against **NRE and FCNR(B)** (fund and non-fund, including overdrafts) have **no regulatory ceiling**, subject to usual margin. Two lien bars: **never mark a lien on NRE savings**, and **never lend against another bank’s term deposits**."
    },
    { "steps": [ [ "No repatriation", "Domestic loan proceeds can never be remitted abroad." ], [ "Barred end-uses", "No relending, real-estate business, farming/plantations; from **Feb 2026 (Reg 3A)**: no **TDR** (Transferable Development Rights) trading, chit funds, Nidhis, or farmhouses." ], [ "Third-party loans", "No direct or indirect forex consideration to the non-resident depositor." ], [ "Repay & lock", "Repay via deposit adjustment, inward remittance, or NRO; **no premature withdrawal** while loan runs." ] ]
    }
   ]
  },
  {
   "t": "Overseas loans & loan pricing",
   "at": 602,
   "b": [
    { "sides": [ [ "Overseas branches", "NRE / FCNR(B) only", "May lend abroad against NRE or FCNR(B) deposits in India, **never against NRO**." ], [ "Pricing (MCLR / EBLR)", "Own vs third-party", "Own-deposit loans exempt from **MCLR** (Marginal Cost of Funds-based Lending Rate) and **EBLR** (External Benchmark Lending Rate); **third-party INR loans against FCNR(B)** must follow MCLR/EBLR." ] ]
    },
    { "p": "If a resident borrower becomes an NRI, the bank may continue the loan till maturity, repaid via inward remittance, NRE, FCNR(B), or NRO."
    },
    { "key": "Deposit loans stay in India with no early break; overseas loans never on NRO."
    }
   ]
  },
  {
   "t": "NRI housing loans and LTV",
   "at": 641,
   "b": [
    { "p": "NRIs/OCIs get **resident parity** on quantum, margin, and tenor. **LTV** (Loan-to-Value) slabs: up to ₹30L = **90%**, ₹30L, ₹75L = **80%**, above ₹75L = **75%** (**stamp duty excluded** above ₹10L)."
    },
    { "calc": { "t": "₹80 lakh flat (+ ₹5.6L stamp duty), 75% LTV", "keys": [ "80", "×", "0.75", "=" ], "a": "₹60 lakh", "note": "Margin ₹20 lakh. Adding stamp duty gives ₹64.2 lakh (barred)." }
    },
    { "p": "Disbursal: **never credit to NRE or FCNR(B)**; construction-linked; equitable mortgage. Repay via inward remittance, NRE/FCNR(B)/NRO, **rent from that flat**, or close relative’s Indian account. (NRI staff housing loans credit to NRO; repay via remittance/NRE/NRO/FCNR(B).)"
    }
   ]
  },
  {
   "t": "NRI property & other doors",
   "at": 773,
   "b": [
    { "p": "Buy any property **except** agricultural land, plantations, or farmhouses (via remittance/NRI account, never TCs/notes). Gift: same list, **relative only**. **Inherit anything**, even farmland."
    },
    { "head": [ "Rule", "Limit / Condition" ], "row": [ [ "Forex-funded sale repatriation", "Up to forex paid (incl. NRE/FCNR(B) EMIs), **max 2 homes**, **no 10-year lock-in**" ], [ "NRO / inherited / 3rd home", "NRO route, up to USD 1M/FY" ], [ "11 listed countries (Pak, Bang, China...)", "Need RBI approval to buy/sell (except lease <=5 yrs; OCIs exempt)" ], [ "Other assets", "G-Secs, T-bills, debt MFs, listed debentures (repatriable); firm capital non-repatriation only (no farming/print media/real estate)" ] ]
    },
    { "key": "Three don’ts: no new PPF account, no buying farmland, no trading in TDRs."
    }
   ]
  },
  {
   "t": "Case 1: Vikram returns home",
   "at": 921,
   "b": [
    { "p": "Vikram (Indian citizen, 6 yrs London) returns permanently **1 Nov 2026** (151 days in India: 30+31+31+28+31), 120 days in 4 prior yrs, ₹20L Indian consulting income."
    },
    { "steps": [ [ "FEMA on 1 Nov", "**Resident Day 1** (Sec 2(v)(i)(B)); NRE converts to resident rupee or RFC immediately." ], [ "IT Act (UK tax paid)", "**Non-Resident** (151 < 182; 120 < 365; liable to UK tax, so not Deemed Resident)." ], [ "If tax-free Dubai (0 days)", "**Deemed Resident (Sec 6(7)) -> RNOR (Sec 6(13)(c))**; Dubai salary untaxed." ], [ "FCNR(B) loan to brother", "No forex benefit to Vikram, no repatriation, no early break, MCLR/EBLR pricing." ] ]
    }
   ]
  },
  {
   "t": "Case 2: Farida & Rahul, in steps",
   "at": 1080,
   "b": [
    { "steps": [ [ "Farida (Dubai, 0d, no foreign tax)", "Indian income: ₹9.5L Bengaluru rent + ₹11.5L India-controlled consulting = **₹21 lakh** (>₹15L) -> **Deemed Resident (Sec 6(7)) -> RNOR**. India taxes ₹21L, not ₹45L Dubai salary." ], [ "Rahul (Singapore)", "This year: 45+50+40 = **135 days**. Prior 4 yrs: 95+110+85+105 = **395 days** (>=365). Indian income ₹17.5L (>₹15L) -> 120-day test met -> **Resident & RNOR**." ], [ "Farida’s ₹68L flat (+ ₹4.76L stamp)", "80% LTV on ₹68L = **₹54.4 lakh** loan; margin **₹13.6 lakh**; cash outlay = 13.6 + 4.76 = **₹18.36 lakh**. NRE-funded sale repatriable (up to 2 homes, no lock-in)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1276,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Calculate the max housing loan and margin on a ₹28 lakh flat in the 90% LTV slab.", "Calculate the max housing loan and margin on a ₹60 lakh flat in the 80% LTV slab.", "Rohan (Indian citizen) stays 195 days this tax year, was NR in 9 of last 10 years, and stayed 780 days in last 7 years. ROR, RNOR, or NR?", "Priya leaves for Toronto on a 1-year diploma course. What is her FEMA status on the day she leaves?", "Vikram sells 3 flats all bought with NRE funds. Proceeds of how many can go abroad via the forex route?", "Can a bank’s London branch lend pounds against an NRO deposit in Mumbai?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1276,
   "b": [
    { "ask": [ "**₹25.2 lakh loan, ₹2.8 lakh margin.** 28 × 0.90 = 25.2; 28 − 25.2 = 2.8.", "**₹48 lakh loan, ₹12 lakh margin.** 60 × 0.80 = 48; 60 − 48 = 12.", "**RNOR.** RNOR conditions use **OR**: being NR in 9 of 10 years is enough, even with 780 days (>729).", "**Non-resident.** Under FEMA Sec 2(v)(i)(A), students going abroad are non-resident from departure day.", "**Two.** Forex-funded repatriation caps at 2 homes; the 3rd goes via NRO within USD 1M/FY.", "**No.** Overseas branches may lend against NRE and FCNR(B) deposits, never against NRO." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1378,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "FEMA vs IT Act 2025 year?", "FEMA: preceding FY + intent. IT: current tax year" ], [ "Deemed Resident section & income?", "Sec 6(7); Indian income > ₹15L, no tax elsewhere" ], [ "Deemed Resident & 120-day status?", "Automatically RNOR (Sec 6(13))" ], [ "RNOR day & year thresholds?", "NR 9 of 10 yrs OR <=729 days in 7 yrs" ], [ "Deposit loan lien bars?", "No lien on NRE savings; no other-bank FD" ], [ "Feb 2026 Reg 3A barred uses?", "TDR trading, chit funds, Nidhis, farmhouses" ], [ "Third-party INR loan vs FCNR(B)?", "Must follow MCLR/EBLR; no forex benefit" ], [ "Housing loan LTV slabs?", "<=30L: 90%; 30 to 75L: 80%; >75L: 75% (no stamp duty)" ], [ "Forex-funded home repatriation?", "Max 2 homes, up to forex paid, no lock-in" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Vikram, an Indian engineer in London for six years, resigns and returns permanently to Pune on one November twenty twenty-six, asking whether his NRE deposit can wait until March. Today we open two doors, FEMA and Income-tax, and settle NRI loans.
[19] Homework first: twenty-five thousand dollars in FCNR B for three-sixty-five days at four percent. Total interest?
[33] One thousand twenty-four dollars and forty-five cents, maturity twenty-six thousand twenty-four point four five. And from two classes back: the LRS limit for a year?
[47] Two hundred fifty thousand dollars per financial year. Today matters: papers from twenty twenty-three to twenty twenty-six asked these loans, and several NRI cases.
[58] By the end, you will classify any returning NRI under both laws and answer every deposit-loan and housing-loan trap.
## Opening
[67] Put Vikram's file on the board: Indian engineer in London for six years, returning permanently to Pune on one November twenty twenty-six.
[75] He walks into your branch with an NRE deposit and asks whether he is resident today, and whether he can keep his NRE account till March.
[86] Do FEMA and Income-tax give the same verdict? Keep your answer; let's open Door one and Door two to see why they don't.
## Chapter 1 · Door one: FEMA residency
[97] Door one, FEMA section two-v. The base rule looks backwards: more than one-eighty-two days in India during the preceding financial year.
[107] Many think "one-eighty-two days" settles FEMA residency. Wrong. Two intention limbs override the day count immediately, going out and coming in.
[117] Going abroad under section two, clause v, sub-clause one-A: leave for employment, business, or an uncertain period, and you become non-resident on Day one.
[128] That uncertain-period limb also covers Indian students going abroad to study: under FEMA, they are non-resident from the day they leave.
[137] December twenty twenty-six set a case on exactly this: a son working in the US and a daughter going there to study.
[145] Returning to India under section two, clause v, sub-clause one-B: come back for employment, business, or an uncertain period, and you become resident on Day one.
[156] Quick check: Vikram returns permanently on one November. Is he a FEMA resident on one November?
[165] Yes, immediately. So his NRE account cannot wait till March; it must convert to resident rupee or RFC right away.
[173] Now the tourist trap. A non-resident visits India for two hundred days on a family holiday or tourist visa. FEMA resident or non-resident?
[186] Still non-resident. Without intention to stay for an uncertain period, even two hundred days keeps you non-resident under FEMA. The onus of proof is yours.
[197] Door one, tested. One: which year does FEMA's base one-eighty-two-day count examine, current or preceding?
[208] Preceding financial year. Two: does a foreign national staying two hundred days on a tourist visa become a FEMA resident?
[219] No, no uncertain-period intention. Three, the return date: Vikram returns permanently on one November. When must his NRO redesignate?
[233] Immediately on return. Hold this one line: FEMA looks back and reads intention, permanent leave or return flips day one.
## Chapter 2 · Door two: Income-tax Act, 2025 residency
[242] Door two, the Income-tax Act, twenty twenty-five. A FEMA warm-up first: who carries the onus of proving residential status?
[255] The individual. From one April twenty twenty-six, the Income-tax Act, twenty twenty-five replaced "previous year" with one clean term: "tax year", section three, sub-section one.
[267] Unlike FEMA, Income-tax ignores intention and counts current tax-year physical days. Under section six, sub-section two, you are resident if you meet either basic test.
[279] Test A: one-eighty-two days in that tax year. Test B: sixty days plus three-sixty-five days in four preceding tax years.
[288] Watch how newer papers frame it: not a straight definition, but "Test A or Test B" against "both A and B". Meeting either one makes you resident.
[299] And don't mix the two doors. FEMA counts more than one-eighty-two days in the preceding financial year. Income-tax counts one-eighty-two days or more in the current tax year.
[309] Two exceptions drop the sixty-day test, leaving only one-eighty-two days: an Indian citizen leaving for employment or Indian ship crew, section six, sub-section three.
[320] And an Indian citizen or PIO visiting India, section six, sub-section four. Wait, there is a high-income twist under section six, sub-section five.
[331] If that visitor has non-foreign income above fifteen lakh, one-twenty days replaces sixty, plus three-sixty-five in four prior years.
[340] Meet Deemed Resident, section six, sub-section seven, formerly six-one-A: Indian citizen, Indian income above fifteen lakh, not liable to tax elsewhere.
[351] One carve-out, section six, sub-section eight: a person already resident under the normal tests is not called deemed resident.
[360] Deemed Resident came up again and again in June twenty twenty-five.
[364] The examiner now splits the income: Indian rent, profit from a business controlled in India, and a foreign salary. You add only the Indian streams yourself, and compare with fifteen lakh.
[376] Zero days in India required. And remember the trap: never cite the repealed nineteen-sixty-one section numbers; cite six-two, six-five, six-seven, and six-thirteen.
[391] Next: RNOR, section six, sub-section thirteen. Four ways in: non-resident nine of ten prior years, or up to seven-twenty-nine days in seven.
[403] Ways three and four: a high-income visitor staying one-twenty to one-eighty-one days under six-five, or a Deemed Resident under six-seven. Both are automatically RNOR.
[415] RNOR conditions came up in December twenty twenty-four and June twenty twenty-five.
[420] Two favourite traps in not or except questions. Stayed outside India more than one-eighty-two days is not an RNOR condition at all. Read each condition word by word.
[433] Why does RNOR matter? Under section five, an ROR pays tax on global income; an NR pays only on Indian income.
[442] An RNOR pays on Indian income, plus foreign income only if from a business controlled in or profession set up in India.
[451] Count Vikram's days from one November to thirty-one March: thirty plus thirty-one plus thirty-one plus twenty-eight plus thirty-one equals one-fifty-one days.
[461] One-fifty-one is below one-eighty-two, and Vikram stayed only one-twenty days in four prior years. Under Income-tax he is Non-Resident, while FEMA resident.
[473] Door two, tested. One: new section number for Deemed Resident under the Income-tax Act, twenty twenty-five?
[483] Section six, sub-section seven. Two: what Indian-source income threshold triggers Deemed Resident?
[493] Exceeding fifteen lakh rupees. Three, the one that fools most: is a Deemed Resident taxed on all global income as an ROR?
[505] No, automatically RNOR under section six, sub-section thirteen, clause c. Write one clean rule beside it: Income-tax counts this year's days; Deemed Resident and high-income one-twenty are RNOR.
## Chapter 3 · Loans to NRIs: against deposits and for housing
[520] Now loans to NRIs. But first: how many days in seven preceding years keeps a returning NRI in RNOR?
[531] Seven-twenty-nine days or less. Loans against NRE and FCNR B in India carry no regulatory ceiling, covering fund and non-fund facilities with usual margin.
[543] Loans against FCNR B deposits, overdrafts included, were asked in December twenty twenty-three.
[549] Two deposit-lien bars: never mark a lien on NRE savings deposits, and never lend against term deposits held at another bank.
[558] Write this down, five hard rules on deposit loans. One: domestic loan proceeds can never be repatriated outside India.
[567] Two: barred end-uses, including relending, real estate business, most farming and plantations. Since February twenty twenty-six, Regulation three-A adds TDR trading, Transferable Development Rights, chit funds, Nidhis, and farmhouses.
[583] Three: on third-party loans in India, there must be no direct or indirect foreign exchange consideration to the non-resident depositor.
[592] Four: repay by adjusting the deposit, inward remittance, or NRO. Five: premature withdrawal of the pledged deposit is barred while the loan runs.
[602] What about loans outside India? Overseas branches may lend abroad against NRE or FCNR B deposits in India, never against NRO deposits.
[612] Pricing: own-deposit loans are exempt from MCLR and EBLR, Marginal Cost of Funds-based Lending Rate and External Benchmark Lending Rate; third-party rupee loans against FCNR B must follow MCLR or EBLR.
[627] Resident borrower becomes NRI? The bank may continue the loan till maturity, repaid via inward remittance or NRE, FCNR B, or NRO.
[641] Housing loans to NRIs and OCIs. Many think NRIs can't borrow. Wrong: same quantum, margin, and tenor as residents.
[651] Resident-parity Loan-to-Value, LTV, slabs: up to thirty lakh, ninety per cent; thirty to seventy-five, eighty percent; above seventy-five, seventy-five percent. Stamp duty excluded above ten lakh.
[663] Worked sum: eighty-lakh Pune flat, plus five point six lakh stamp duty. Above seventy-five lakh, LTV is seventy-five percent. Press eighty lakh times zero point seven five.
[675] Sixty lakh max loan, twenty lakh margin. Adding stamp duty gives sixty-four point two lakh, which is barred. Your turn: sixty-lakh flat, eighty percent LTV?
[694] Forty-eight lakh loan, twelve lakh margin. Disbursal rule: never credit the housing loan to an NRE or FCNR B account, and disburse linked to construction stages.
[704] Security is equitable mortgage of the property. Four repayment sources: inward remittance, NRE, FCNR B or NRO, rent from that acquired flat, or a close relative's Indian bank account.
[718] Employer staff housing loans to NRI staff credit to NRO and allow repayment only via inward remittance or NRE, NRO, or FCNR B.
[728] Loans, tested. One: can a pledged FCNR B deposit be broken early while the loan is active?
[738] No, premature withdrawal is barred. Two: can an NRI pay housing loan EMIs from rent earned on that flat?
[748] Yes, expressly permitted. Three, across borders: can a bank's London branch lend pounds against an NRO deposit in Mumbai?
[760] Never against NRO. Say it in one short line: deposit loans stay in India with no early break, overseas never on NRO, housing matches resident LTV.
## Chapter 4 · Property and other N-R-I doors
[773] Property next. Can an NRI buy a farm house?
[780] No. He may buy any property except agricultural land, plantations and farm houses, from a resident or another NRI or OCI. Paid by inward remittance or a non-resident account; never traveller's cheques or currency notes.
[798] By gift, the same list, but only from a relative. By inheritance, anything, even farmland.
[806] Now the sale. Vikram bought his Pune flat with NRE money. Can the sale proceeds go abroad?
[816] Yes, because he paid in foreign exchange: inward remittance, NRE or FCNR B. Loan EMIs paid from these count too. For homes, two at most. Banks, and the exam, allow back the amount so paid.
[832] Bought from NRO money, or inherited? Then the NRO route: up to one million dollars a financial year. Some notes add a ten-year lock-in. There's none.
[843] Citizens of eleven listed countries, like Pakistan, Bangladesh and China, need RBI's approval to buy or sell, except on a lease up to five years. OCIs are exempt.
[856] Beyond property and shares: government securities, treasury bills, debt mutual funds and listed debentures. All allowed, even on repatriation basis.
[866] Capital in a firm or proprietorship? Non-repatriation only, and never in farming, plantations, print media or real estate business.
[876] And three don'ts: no new PPF account, no buying farmland, no trading in TDRs.
[884] Property, tested. One: can an OCI inherit a coffee plantation?
[892] Yes; inheritance has no list. Two, counting flats: Vikram sells three flats, all bought with NRE money. Proceeds of how many can go abroad this way?
[907] Two. The third goes through NRO, within one million dollars. Keep this line with you: buy anything but farmland, inherit anything, repatriate two forex-funded homes with no lock-in.
## Chapter 5 · Case study: Vikram returns from London (5 questions)
[921] Now a five-question exam case on Vikram. Warm-up: can housing loan proceeds be credited into an NRE account?
[932] Never. Vikram's profile: Indian citizen, abroad six years, returns one November twenty twenty-six, one-fifty-one days in India this tax year, one-twenty days in the four preceding years, and twenty lakh Indian consulting income.
[948] Question one: what is Vikram's FEMA status on one November twenty twenty-six, and what happens to his NRE account?
[961] FEMA resident on day one under section two, clause v, sub-clause one-B; his NRE must immediately become resident rupee or move to RFC.
[971] Question two: Vikram pays UK tax for twenty twenty-six to twenty-seven. What is his Income-tax status for Tax Year twenty twenty-six to twenty-seven?
[987] Non-Resident. One-fifty-one days is under one-eighty-two, and one-twenty prior days is under three-sixty-five. Since he is liable to UK tax, Deemed Resident does not trigger.
[999] Question three changes his story: suppose he moved from tax-free Dubai with twenty lakh Indian income and zero days in India. Status now?
[1013] Deemed Resident under section six, sub-section seven, and therefore automatically RNOR under section six, sub-section thirteen, clause c. His Dubai salary stays untaxed in India.
[1026] Question four: before returning, Vikram pledged his FCNR B for a rupee loan to his brother's Pune factory. What rules must the branch enforce?
[1041] No direct or indirect foreign exchange benefit to Vikram, no repatriation, no early withdrawal of the deposit, and MCLR or EBLR pricing.
[1051] Question five: Vikram takes an eighty-lakh-flat housing loan while NRI, then rents the flat out. Can that rent pay his EMIs?
[1065] Yes. Rent from the acquired property is an expressly permitted repayment source, up to his sixty-lakh maximum loan at seventy-five percent LTV.
[1074] Now a second branch case, in today's style, where you work out every figure yourself.
[1080] Meet Mrs Farida, an Indian citizen living in Dubai, with no days in India this tax year and no tax to pay anywhere else. She earns nine point five lakh rent from a Bengaluru house, eleven point five lakh profit from a consulting firm controlled from India, and forty-five lakh salary in Dubai.
[1098] Step one. What is her Indian-source income, her Income-tax status, and the income India taxes?
[1115] Nine point five plus eleven point five: twenty-one lakh. Above fifteen lakh, and she isn't resident under the normal tests, so she is a Deemed Resident under section six, sub-section seven, and so RNOR. India taxes the twenty-one lakh; the Dubai salary stays outside.
[1133] Step two. Her brother Rahul, an Indian citizen working in Singapore, visits India for forty-five days, then fifty, then forty, all in this tax year. In the four years before, he spent ninety-five, one hundred and ten, eighty-five and one hundred and five days here. His Indian income is seventeen point five lakh. Pause the video to total his days: what is his status?
[1167] This year: forty-five plus fifty plus forty, one hundred and thirty-five days. Four years before: ninety-five plus one-ten plus eighty-five plus one-oh-five, three hundred and ninety-five, which clears three hundred and sixty-five. His Indian income is above fifteen lakh, so the one-twenty-day test applies, and he meets it: resident. And with under one-eighty-two days, he is RNOR.
[1194] Step three. Mrs Farida buys a Bengaluru flat for sixty-eight lakh, plus four point seven six lakh stamp duty and registration. At South Bank's lending desk, work out all three: the largest housing loan, the margin, and her total cash outlay.
[1220] Stamp duty stays out. Sixty-eight lakh is in the eighty per cent slab: eighty per cent of sixty-eight lakh is fifty-four point four lakh. Margin: sixty-eight minus fifty-four point four, thirteen point six lakh. Add the stamp duty she pays herself: eighteen point three six lakh in cash.
[1238] Step four. She pays her share and the EMIs from her NRE account, and later sells this, her first flat. Can the sale money go abroad, and is there a ten-year lock-in?
[1254] Yes, up to the foreign exchange she paid, EMIs from NRE included, for up to two homes. And no lock-in.
## Close
[1262] Back to our opening question: Vikram is resident under FEMA on one November, not automatically under Income-tax, so his NRE converts immediately.
[1272] Before we recall the whole class, a past-exam round of four.
[1276] One, a mini-case. Priya, an Indian citizen, leaves for Toronto on a one-year diploma course. Her status under FEMA the day she leaves?
[1288] Non-resident. A student going abroad to study is non-resident from the day of departure.
[1294] Two. An Indian working in Dubai comes back for good to take up a job in Chennai. Under FEMA, from when is he resident?
[1304] From the day he arrives. Coming back for a job makes him resident on day one, whatever his days last year.
[1311] Three, a mini-case. Rohan, an Indian citizen, stays one hundred and ninety-five days in India this tax year. He was non-resident in nine of the last ten years, but spent seven hundred and eighty days here in the last seven. ROR, RNOR, or non-resident?
[1333] RNOR. The ways in are joined by or: nine of ten years non-resident is enough, even though seven-eighty is above seven-twenty-nine.
[1342] Four, a statement check. One: there is no regulatory ceiling on loans in India against FCNR B deposits. Two: a bank's branch abroad may lend there against an NRO deposit in Mumbai. Three: an NRI housing loan may be credited to the borrower's NRE account. Which hold true?
[1366] Only one. Loans abroad are allowed against NRE and FCNR B deposits, never against NRO; and a loan to an NRI is never credited to NRE or FCNR B.
[1378] Now recall today's three topics from memory. First: Residency?
[1387] FEMA: prior-year one-eighty-two days plus intention; Income-tax twenty twenty-five: current tax-year days, Deemed Resident six-seven, RNOR six-thirteen. Second: NRI loans?
[1405] Deposit loans: no cap, barred end-uses, no repatriation, no early break, no overseas NRO loan. Housing: resident LTV, no NRE credit, rent repays. Third: property?
[1424] Buy anything but farmland; repatriate forex-funded sales, two homes at most.
[1430] Homework: calculate the max housing loan and margin on a twenty-eight-lakh flat in the ninety-percent LTV slab.
[1437] Next class: how Indian companies raise money abroad, through External Commercial Borrowings, depository receipts, and Masala Bonds.
[1445] That wraps up residency and NRI loans. Close the notebook and take a breather; two doors, one person, you've got it. OfficerOS picks up overseas borrowing next.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
