# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A17 · 2027-01-01 21:07 IST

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
 "id": "A17",
 "title": "NRE, NRO, FCNR(B), SNRR and RFC accounts",
 "line": "Sort NRI accounts, apply tax and POA rules, and compute FCNR(B) interest.",
 "video": "k9VpPnJZyho",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "The five NRI drawers", "arms": [ [ "Who qualifies", [ "Leave for job/study: NRI at once", "NRI Indian passport; OCI foreign national", "OCB derecognised 16 Sept 2003" ] ], [ "Four NRI drawers", [ "NRE & FCNR(B): NRIs/PIOs/OCIs only", "NRO & SNRR: any non-resident", "POA never gifts or pays third parties" ] ], [ "Tax & FCNR(B) math", [ "NRO TDS 31.2% (30% + 4% cess)", "NRE depositor risk; FCNR(B) bank risk", "360-day year, 180-day compounding" ] ], [ "Coming home", [ "RFC earns, tax-free while RNOR", "RFC(D) zero interest, clears next month", "No buying farms; max 2 flats repatriated" ] ] ] }
    }
   ]
  },
  {
   "t": "Who is NRI, PIO, OCI, or OCB?",
   "at": 82,
   "b": [
    { "p": "Under FEMA Sec 2(v), a resident stayed **over 182 days** last FY. Leaving for a job, business, or uncertain stay (including **students abroad**) makes you non-resident **immediately** (Sec 2(w))."
    },
    { "head": [ "Status", "Who they are" ], "row": [ [ "NRI", "Non-resident Indian citizen holding an Indian passport" ], [ "PIO (Person of Indian Origin)", "Non-resident foreign citizen (not Pakistan/Bangladesh) with Indian lineage or spouse" ], [ "OCI (Overseas Citizen of India)", "Foreign national under Citizenship Act Sec 7A (not Indian citizen; foreign spouse needs 2-yr marriage; 9 Jan 2015 PIO cards deemed OCI)" ], [ "OCB (Overseas Corporate Body)", "60%+ NRI-owned firm; derecognised **16 Sept 2003**; no fresh accounts (erstwhile OCBs only via FDI with RBI nod)" ] ]
    },
    { "key": "NRI holds an Indian passport, OCI is a foreign national, OCB closed in 2003."
    }
   ]
  },
  {
   "t": "The four NRI drawers compared",
   "at": 242,
   "b": [
    { "head": [ "Drawer", "Who / Currency / Type", "Repatriation & key rule" ], "row": [ [ "NRE (Non-Resident External)", "NRI/PIO/OCI; INR; SB/CA/RD/FD (min 1 yr)", "Freely repatriable; SB overdraw up to ₹50,000 for 2 weeks" ], [ "NRO (Non-Resident Ordinary)", "Any non-resident; INR; SB/CA/RD/FD (min 7 days)", "Current income free; balances capped at USD 1M/FY" ], [ "FCNR(B) (Foreign Currency NR Bank)", "NRI/PIO/OCI; freely convertible forex; **FD only 1 to 5 yrs**", "Freely repatriable; no savings account" ], [ "SNRR (Special Non-Resident Rupee)", "Any non-resident; INR; **non-interest-bearing**", "Freely repatriable; 7-yr cap gone Jan 2025; NRO-to-SNRR within USD 1M from June 2026" ] ]
    },
    { "trap": "“FCNR(B) can be a dollar savings account, and SNRR has a 7-year cap.” Wrong. FCNR(B) is FD-only (1 to 5 years), and SNRR’s 7-year and business-interest rules are gone."
    }
   ]
  },
  {
   "t": "Joint holding, nominee, & POA",
   "at": 265,
   "b": [
    { "sides": [ [ "Joint holding", "Former or Survivor", "NRE & FCNR(B): joint with NRIs, or with a **resident relative** only on **Former or Survivor** (NRI as former, never Either or Survivor). NRO allows **any resident** on Former or Survivor." ], [ "Power of Attorney (POA)", "Strict limits", "NRE POA holder can pay local bills and remit to the **account holder himself**. **Never** gift, pay third parties abroad, or transfer between NRE accounts." ] ]
    },
    { "p": "Nomination is allowed: a bank may remit a deceased holder’s NRE balance to a non-resident nominee. Rupee loans against NRE deposits cannot be repatriated abroad."
    },
    { "trap": "“An NRI can add his resident father to NRE on Either-or-Survivor basis.” Wrong. With a resident it is **Former or Survivor** only."
    }
   ]
  },
  {
   "t": "What goes into NRE vs NRO",
   "at": 357,
   "b": [
    { "sides": [ [ "NRE credits", "Foreign money", "Foreign salary, forex notes brought on visit (with Currency Declaration Form if required), or local current income only if verified and tax-paid." ], [ "NRO credits", "Indian money", "Rent, pension, LRS rupee gifts, inherited Indian flat sale proceeds, and existing resident accounts on moving abroad." ] ]
    },
    { "p": "NRO repatriation: current income is free after tax; balances and asset sales cap at **USD 1 million/FY**. Example: USD 6,00,000 flat sale + USD 2,00,000 rent leaves **USD 4,00,000** cap (rent is outside the cap)."
    },
    { "p": "Under Income-tax Rules 2026, **Rule 220** replaced Rule 37BB: **Form 145** replaced 15CA, and **Form 146** replaced 15CB (CA certificate above ₹5 lakh)."
    }
   ]
  },
  {
   "t": "Exchange risk and rate ceilings",
   "at": 595,
   "b": [
    { "sides": [ [ "NRE (rupee receipt)", "Depositor bears FX risk", "If the rupee weakens before converting back, the depositor loses." ], [ "FCNR(B) (forex receipt)", "Bank bears FX risk", "Bank returns exact dollars; remitting dollars involves no conversion (ignore rupee rates)." ] ]
    },
    { "head": [ "Deposit", "Interest rate ceiling (as at 31 Dec 2026)" ], "row": [ [ "NRE and NRO", "Not higher than bank’s comparable domestic INR term deposits" ], [ "FCNR(B) 1 to <3 years", "Overnight ARR (Alternative Reference Rate) or Swap + **250 bps**" ], [ "FCNR(B) 3 to 5 years", "Overnight ARR or Swap + **350 bps** (LIBOR ended)" ] ]
    },
    { "p": "Temporary June 2026 relief (3-yr ceilings, CRR/SLR/swap) ended **31 Aug 2026** (Dec 2024 hike ended March 2025)."
    }
   ]
  },
  {
   "t": "Tax and NRO TDS sums",
   "at": 685,
   "b": [
    { "p": "Under Income-tax Act 2025: **NRE** interest is exempt while FEMA non-resident; **FCNR(B)** is exempt for non-residents and **RNORs** (Resident but Not Ordinarily Resident). **NRO** interest is taxable."
    },
    { "p": "NRO TDS: **30% + surcharge + 4% cess** (= **31.2%** without surcharge, unless a tax treaty lowers it)."
    },
    { "calc": { "t": "TDS on ₹1,00,000 NRO interest", "keys": [ "100000", "×", "0.312", "=" ], "a": "₹31,200", "note": "Net credited: ₹68,800." }
    },
    { "trap": "“NRO TDS is flat 30% (₹30,000).” Wrong. Always add the **4% cess** on top of 30%, giving 31.2%."
    }
   ]
  },
  {
   "t": "FCNR(B) interest math",
   "at": 740,
   "b": [
    { "p": "Rules: **360-day year**, compounded every **180 days** plus remaining actual days, 6-month floating reset, rounded to 2 decimals. Breaking before **1 year pays zero interest**; overdue renewed in 14 days earns the lower rate."
    },
    { "p": "Worked sum: **USD 20,000** for **365 days** at **5%**:"
    },
    { "calc": { "t": "First 180 days", "keys": [ "20000", "×", "0.05", "×", "180", "÷", "360", "=" ], "a": "USD 500", "note": "New principal: USD 20,500." }
    },
    { "calc": { "t": "Next 180 days", "keys": [ "20500", "×", "0.05", "×", "180", "÷", "360", "=" ], "a": "USD 512.50", "note": "New principal: USD 21,012.50." }
    },
    { "calc": { "t": "Last 5 days", "keys": [ "21012.50", "×", "0.05", "×", "5", "÷", "360", "=" ], "a": "USD 14.59", "note": "Maturity: USD 21,027.09 (interest USD 1,027.09, not USD 1,000)." }
    }
   ]
  },
  {
   "t": "Coming home: RFC vs RFC(D)",
   "at": 921,
   "b": [
    { "p": "On permanent return: NRO becomes resident rupee; NRE becomes resident rupee or **RFC** (Resident Foreign Currency) immediately with zero penalty; FCNR(B) may **run to maturity at contracted rate**, then move to resident rupee or RFC."
    },
    { "sides": [ [ "RFC (returning NRIs)", "Earns interest", "SB/CA/FD in forex, freely repatriable, bank sets rates. **Tax-free while RNOR**; taxable once ROR." ], [ "RFC(D) (any resident)", "Zero interest", "Resident Foreign Currency Domestic for unspent travel notes/gifts. Current account only; convert inflows by last day of next month." ] ]
    },
    { "p": "Under Sec 6(13), you are **RNOR** if non-resident 9 of 10 years, or in India <=729 days in 7 years. NRE tax exemption stops on day 1."
    }
   ]
  },
  {
   "t": "NRI share and property rules",
   "at": 1002,
   "b": [
    { "head": [ "Asset", "Rule (as at 31 Dec 2026)" ], "row": [ [ "Shares (repatriation basis)", "From June 2026: each NRI **< 10%**, all NRIs together **<= 24%** (old: 5% / 10%)" ], [ "Shares (non-repatriation)", "Treated as domestic; barred in Nidhi companies, agriculture, real-estate business, farm houses" ], [ "Residential / commercial property", "NRIs/OCIs may buy via banking channels/NRI accounts (never TCs/notes); repatriation capped at **2 forex-funded residential properties**" ], [ "Agricultural land / farm / plantation", "Cannot buy or receive by gift; can **only inherit**" ] ]
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 1109,
   "b": [
    { "p": "Mr Suresh (Indian citizen, 8 yrs in London) returns permanently next month. NRO FD interest: **₹2,50,000** (no surcharge/treaty). Also holds 1-yr FCNR(B) **USD 40,000** at **4.5%** (365 days), maturing in 3 months."
    },
    { "steps": [ [ "NRO TDS (31.2%)", "30% = ₹75,000; 4% cess = ₹3,000. Total TDS = **₹78,000**; net credited = **₹1,72,000**." ], [ "FCNR(B) on return", "No need to break; runs to maturity at contracted rate." ], [ "First 180 days", "40,000 × 0.045 × 180 ÷ 360 = USD 900 -> principal **USD 40,900**." ], [ "Next 180 days", "40,900 × 0.045 × 180 ÷ 360 = USD 920.25 -> principal **USD 41,820.25**." ], [ "Last 5 days", "41,820.25 × 0.045 × 5 ÷ 360 = USD 26.14 -> maturity **USD 41,846.39**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1230,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Work out maturity value for USD 10,000 in FCNR(B) for 365 days at 4%.", "Work out maturity value for USD 25,000 in FCNR(B) for 365 days at 4%.", "Kavita leaves Bengaluru for a 2-year master’s in Munich; her Muscat-based brother visits Bengaluru for 2 months. What happens to her savings account and his NRE account?", "Can an OCI buy a coffee plantation in Coorg using NRE funds?", "An FCNR(B) deposit is broken after 9 months. How much interest is paid?", "On 31 Dec 2026, is the 3-to-5-year FCNR(B) ceiling ARR/Swap + 500 bps or + 350 bps?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1230,
   "b": [
    { "ask": [ "**USD 10,409.78.** 180d: +200 (10,200); 180d: +204 (10,404); 5d: +5.78.", "**USD 26,024.45.** 180d: +500 (25,500); 180d: +510 (26,010); 5d: +14.45.", "**Kavita’s becomes NRO; brother’s NRE continues.** Students abroad are non-residents under FEMA; a short visit changes nothing.", "**No.** Agricultural land, farm houses, and plantations can only be inherited, never bought or gifted.", "**Zero.** Breaking an FCNR(B) deposit before 1 year pays no interest.", "**+ 350 bps.** Temporary June 2026 relief ended on 31 August 2026; normal ceilings apply." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1356,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Resident joint holder on NRE?", "Relative only, Former or Survivor" ], [ "NRE POA holder cannot?", "Gift, pay third parties, transfer NRE-to-NRE" ], [ "FCNR(B) type & tenure?", "Fixed deposit only, 1 to 5 years" ], [ "SNRR interest & June 2026 change?", "Zero interest; NRO-to-SNRR within USD 1M" ], [ "NRO repatriation cap & 2026 forms?", "USD 1M/FY; Forms 145 & 146 (Rule 220)" ], [ "NRO TDS rate (no surcharge)?", "31.2% (30% + 4% cess)" ], [ "FCNR(B) compounding & <1 yr break?", "180 days on 360-day year; zero interest <1 yr" ], [ "Tax-free while RNOR?", "FCNR(B) and RFC (NRE stops day 1)" ], [ "NRI share limits (June 2026)?", "<10% individual, <=24% aggregate" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Meera, a nurse in Dubai, sends her salary to Kochi and collects rent from her Kochi flat, and she wants to put both into one NRE account. Today money comes home from abroad, sorted into four neat drawers.
[15] Last class's homework first: sixty thousand fees, forty thousand ODI, fifty thousand loan. What's left in her jar?
[28] One hundred thousand dollars. One more from last class: maximum cash allowed when buying travel forex?
[38] Below fifty thousand rupees per journey. Today matters: NRI accounts have come up in almost every recent paper, December twenty twenty-six most of all.
[48] By the end, you'll fill the whole four-account table from memory. No heavy jargon, just one cabinet.
## Opening
[55] Back to Meera at your Kochi branch. She sends salary from Dubai and collects rent from her Kochi flat.
[61] She asks your counter whether she can put both her salary and her flat rent into one NRE account.
[71] Rent into NRE, yes or no? Or does rent belong in NRO? Keep your answer; you'll have the exact rule shortly.
## Chapter 1 · Who the accounts are for: NRI, PIO, OCI, and OCBs
[82] Who can open these drawers? Under FEMA section two-v, a resident stayed over one-eighty-two days last financial year.
[90] Many think you stay resident until a hundred and eighty-two days pass. Wrong. Leave for a job, business, or an uncertain stay: non-resident at once.
[100] What about Indian students going abroad to study? RBI treats them as NRIs under FEMA on stay and uncertain-period grounds.
[109] Anyone not resident is a person resident outside India under section two-w. Quick check: is Meera an NRI on day one?
[120] Yes. Under the Deposit Regulations, an NRI is a non-resident Indian citizen. Non-resident plus Indian passport equals NRI.
[131] Next: PIO, Person of Indian Origin. A non-resident foreign citizen, excluding Pakistan and Bangladesh, with Indian lineage or an Indian spouse.
[141] OCI, Overseas Citizen of India, under Citizenship Act section seven-A sits inside PIO. A foreign spouse needs two years' registered marriage.
[152] Remember nine January twenty-fifteen: the old PIO card scheme ended, and all PIO cardholders were deemed OCI cardholders.
[161] Careful: an OCI is a foreign national, not an Indian citizen. One last acronym: OCB, Overseas Corporate Body.
[170] OCBs were overseas firms owned sixty percent plus by NRIs. On sixteen September two thousand three, RBI derecognised them.
[179] No OCB can open fresh accounts today. Incorporated erstwhile OCBs invest fresh funds only via FDI with RBI clearance.
[189] Who counts as an NRI? One: Meera leaves for a Dubai job today. When does she become non-resident under FEMA?
[200] Immediately, on departure. Two: is an OCI cardholder an Indian citizen?
[208] No, a foreign national. Three, a relic from the past: can a newly formed OCB open an NRO account today?
[220] No, derecognised in two thousand three. Hold this short rule: NRI holds an Indian passport, OCI is a foreign national, OCB closed in two thousand three.
## Chapter 2 · The four drawers: money in, money out, and the POA limit
[232] Now open the four drawers. A date to start: which year did RBI derecognise OCBs?
[242] Two thousand three. Meet the cabinet: NRE, Non-Resident External; NRO, Non-Resident Ordinary; FCNR B, Foreign Currency Non-Resident Bank; and SNRR.
[256] NRE and FCNR B are only for NRIs and PIOs or OCIs. NRO and SNRR accept any non-resident.
[265] Joint holding: NRE and FCNR B may be joint with other NRIs. A resident joins only if a relative, on former-or-survivor basis.
[276] Watch the exact words. With a resident joint holder, it is former-or-survivor, the NRI as the former. Never either-or-survivor. If the resident later moves abroad and becomes an NRI too, the two can hold it jointly as NRIs.
[292] That relative operates only via Power of Attorney during the holder's life. NRO allows any resident on former-or-survivor basis.
[301] Nomination is allowed too. If the nominee lives abroad, the bank may send the balance of a deceased holder's NRE account to that non-resident nominee.
[310] NRE and NRO are rupees: savings, current, recurring, or fixed deposits. Minimum fixed deposit: one year NRE, seven days NRO.
[320] Many think FCNR B can be a dollar savings account. Wrong. FCNR B is freely convertible currency, fixed deposit only, one to five years.
[331] Drawer four: SNRR, Special Non-Resident Rupee account. Rupees only, freely repatriable, and strictly non-interest-bearing.
[341] Write this down: older books are outdated on SNRR. The old seven-year cap ended in January twenty twenty-five.
[348] From June twenty twenty-six, RBI dropped the business-interest and tenure rules, and allowed NRO to SNRR transfers within one million dollars.
[357] Back to Meera's salary and rent. Foreign salary goes straight into NRE, fully repatriable. What about her Kochi flat rent?
[369] Her Kochi flat rent goes into NRO, because it is Indian income. And what about dollar notes she brings in person on a visit? Those can go into NRE, with a Currency Declaration Form where customs needs one.
[381] Any Indian income, such as rent, pension, or LRS rupee gifts, enters NRO. And on moving abroad, your existing resident account becomes NRO.
[393] Sale money from an inherited flat in India also goes into NRO, never straight into NRE. From there it goes out within the yearly one-million-dollar cap.
[404] This NRE versus NRO split has come up again and again: June twenty twenty-three, December twenty twenty-three, June twenty twenty-six and December twenty twenty-six.
[415] The exception: local current income, such as rent, dividend, or pension, may enter NRE if verified and tax is paid.
[424] One small NRE rule that got asked in June twenty twenty-six: a bank may let an NRE savings account run short by up to fifty thousand rupees, for at most two weeks, cleared by money from abroad or another NRE or FCNR B account.
[440] What leaves NRO abroad? Current income is freely repatriable after tax. Balances and asset sales cap at one million dollars per financial year.
[450] Quick check. Meera remits six hundred thousand dollars from an inherited flat sale, plus two hundred thousand dollars rent. What cap remains?
[463] Four hundred thousand dollars. Rent is current income, outside the cap. Only the six hundred thousand sale uses the one-million limit.
[473] Watch the tax-form trap on NRO repatriation. Under Income-tax Rules twenty twenty-six, Rule two-twenty replaced Rule thirty-seven BB.
[483] Form one-forty-five replaces fifteen CA; Form one-forty-six replaces fifteen CB, the CA certificate needed above five lakh rupees.
[496] One more trap: Power of Attorney holders. Meera's brother holds her NRE POA. He can pay local bills and remit to Meera herself.
[505] Can he gift five lakh or remit to a friend? Never. POA holders cannot gift, pay third parties abroad, or transfer between NRE accounts.
[515] Notice how the asking has changed. Earlier papers asked a one-line definition. Now joint holding and Power of Attorney sit inside a branch story or a three-statement check.
[526] Note one loan line: rupee loans against NRE deposits cannot be repatriated abroad. All NRI loans come next class.
[536] Drawer by drawer. One: tenure band of an FCNR B deposit?
[544] One to five years, fixed deposit only. Two: can an NRE POA holder gift rupees to a resident?
[554] No, gifting is barred. Three, a new door since June twenty twenty-six: can an NRI transfer NRO funds to SNRR?
[566] Yes, within one million. Put one crisp line on the board: FCNR B is term-only one to five, NRO caps at one million with Forms one-forty-five and one-forty-six, and POA never gifts.
## Chapter 3 · Tax, exchange risk, and FCNR(B) interest sums
[581] Tax, exchange risk, and FCNR B math next. Warm-up: which account lets a non-relative resident join on former-or-survivor basis?
[595] NRO. Now, who carries exchange risk? Look at the currency on the deposit receipt.
[602] NRE is in rupees. If the rupee weakens before Meera converts back, she loses. So in NRE, the depositor bears exchange risk.
[611] FCNR B is in dollars. The bank must return exact dollars whatever the rupee does. So in FCNR B, the bank bears exchange risk.
[622] A classic trap: dollars sent abroad from a dollar FCNR B deposit involve no conversion at all, so ignore any rupee rates planted in the question.
[633] Rate ceilings today: NRE and NRO rates cannot be higher than the bank's comparable domestic rupee term deposits.
[641] FCNR B ceilings: Overnight Alternative Reference Rate, ARR, or Swap plus two-fifty basis points for one to under three years, plus three-fifty for three to five.
[654] Older books quote LIBOR-based ceilings here. LIBOR has ended; today it is the overnight ARR or swap rate, plus two-fifty or three-fifty basis points.
[664] Watch the date trap. In June twenty twenty-six, RBI briefly lifted three-year NRE and FCNR B ceilings with CRR, SLR, and swap relief.
[675] That window ended thirty-one August twenty twenty-six; December twenty twenty-four's hike ended March twenty twenty-five. Normal ceilings apply today.
[685] Tax under the Income-tax Act, twenty twenty-five: NRE interest is exempt, as long as you are a FEMA non-resident.
[693] FCNR B interest is exempt for non-residents, and for RNORs, people who are Resident but Not Ordinarily Resident; we meet them later in this class. Many think NRO interest is tax-free too. Wrong.
[707] NRO interest suffers TDS: thirty percent, plus surcharge, plus four percent cess, unless a tax treaty gives a lower rate.
[716] Quick sum: one lakh interest, no surcharge. Thirty percent is thirty thousand; four percent cess is twelve hundred. Total TDS?
[730] Thirty-one thousand two hundred rupees; net sixty-eight thousand eight hundred. Common mistake: stopping at thirty thousand and forgetting the four percent cess.
[740] Now FCNR B interest rules: three-sixty days a year, compounded every one-eighty days plus remaining actual days, and six-month floating reset.
[751] Breaking FCNR B before one year pays zero interest. Overdue deposits renewed within fourteen days earn the lower rate. Interest rounds to two decimals.
[764] The one-to-five-year band, and no interest below one year, came up in December twenty twenty-four, December twenty twenty-five, June twenty twenty-six and December twenty twenty-six.
[775] Worked sum. Meera deposits twenty thousand dollars in FCNR B for one year, three-sixty-five days, at five percent.
[782] First one-eighty days. On the calculator: twenty thousand, times zero point zero five, times one-eighty, divided by three-sixty: five hundred. New principal: twenty thousand five hundred.
[795] Next one-eighty days at five percent: twenty thousand five hundred times zero point zero five times one-eighty divided by three-sixty equals five hundred twelve point five zero.
[806] Principal is twenty-one thousand twelve point five zero. Five extra days at five percent: times zero point zero five times five divided by three-sixty equals fourteen point five nine.
[818] Add fourteen point five nine: maturity is twenty-one thousand twenty-seven point zero nine. Total interest: one thousand twenty-seven dollars and nine cents.
[827] Simple five percent gives one thousand flat, twenty-seven dollars short. Your turn: ten thousand dollars, three-sixty-five days, at four percent. Pause and work it out.
[849] First one-eighty days: two hundred. Next one-eighty: two hundred four. Last five days on ten thousand four hundred four: five point seven eight.
[858] Total interest: four hundred nine point seven eight; maturity: ten thousand four hundred nine point seven eight. Not four hundred flat.
[867] Who carries what. One: who bears exchange risk in an NRE account?
[875] The depositor. Two: an FCNR B deposit breaks after nine months. How much interest is paid?
[885] Zero. Three: on thirty-one December twenty twenty-six, is the three-to-five-year FCNR B ceiling plus five hundred or plus three-fifty?
[897] Plus three-fifty. Hold one simple rule here: NRE risk stays with the depositor, FCNR B risk sits with the bank, compounded every one-eighty days on a three-sixty-day year.
## Chapter 4 · Coming home: RFC, RFC(D), and NRI facilities
[911] Meera comes home for good. Before she does: what is the base TDS rate on NRO interest before cess?
[921] Thirty percent. When Meera returns permanently, her NRO becomes a normal resident rupee account.
[928] Her NRE immediately becomes resident rupee, or moves into a fifth drawer, Resident Foreign Currency, RFC, with zero penalty.
[937] Her FCNR B fixed deposit may run to maturity at the contracted rate, then convert to resident rupee or RFC.
[946] RFC is for returning NRIs, in foreign currency, as savings, current, or fixed deposit. Freely repatriable, and banks set their own rates.
[956] Do not confuse RFC with RFC D, Resident Foreign Currency Domestic. Any resident individual opens RFC D for unspent travel notes or foreign gifts.
[968] RFC D is strictly a non-interest-bearing current account. Monthly inflows must convert to rupees by the last day of the next calendar month.
[977] Tax shield: under section six, sub-section thirteen, you are RNOR if non-resident nine of ten years, or in India up to seven-twenty-nine days in seven.
[989] While RNOR, FCNR B and RFC interest stay tax-free. NRE exemption stops on day one. Once ROR, Resident and Ordinarily Resident, RFC is taxable.
[1002] Facility headlines. Shares on repatriation basis: since June twenty twenty-six, each NRI holds under ten percent; all together, at most twenty-four.
[1014] Old books say five and ten percent. Non-repatriation investment counts as domestic, but not in Nidhi companies, the mutual-benefit kind, nor in agriculture, real estate business, or farm houses.
[1027] Property: NRIs and OCIs may buy residential or commercial property via banking channels or NRI accounts, never traveller's cheques or notes.
[1037] They cannot buy or receive by gift agricultural land, farm houses, or plantations; they can only inherit them. Repatriation caps at two forex-funded residential properties.
[1049] Coming home, tested. One: can a returning NRI let FCNR B run to maturity at the contracted rate?
[1060] Yes. Two: does an RFC D account earn interest?
[1067] No, non-interest-bearing current account only. Three, land with a catch: can an OCI buy a coffee plantation in Coorg using NRE funds?
[1080] No, plantations can only be inherited. Keep one short line on the board: RFC earns and stays tax-free while RNOR, RFC D pays nothing and clears next month.
## Close
[1093] Back to Meera: salary enters NRE; rent enters NRO, and enters NRE only when verified and tax-paid.
[1104] Now a branch case in today's style, where you work out each figure yourself.
[1109] Mr Suresh, an Indian citizen, has worked in London for eight years. Next month he returns home for good. He walks into South Bank's Pune branch.
[1118] First, his NRO fixed deposit matures today with two lakh fifty thousand rupees of interest. No surcharge, no treaty certificate. Total TDS, and the net interest credited? Stop the video here if you'd like to press the keys yourself.
[1144] Thirty per cent: seventy-five thousand. Four per cent cess on that: three thousand. Total TDS seventy-eight thousand rupees, thirty-one point two per cent. Net credited: one lakh seventy-two thousand.
[1157] Second, he holds a one-year FCNR B deposit of forty thousand dollars at four point five per cent, three hundred and sixty-five days, maturing in three months. Pause the video to work it out: must he break it on return, and what will it pay at maturity?
[1185] No need to break it. An FCNR B deposit may run to maturity at the contracted rate, even after he returns.
[1192] The sum. First one hundred and eighty days: forty thousand at four point five per cent times one-eighty divided by three-sixty, nine hundred. Principal forty thousand nine hundred. Next one-eighty days: nine hundred and twenty point two five. Principal forty-one thousand eight hundred and twenty point two five.
[1211] Last five days: forty-one thousand eight hundred and twenty point two five, at four point five per cent, times five divided by three-sixty: twenty-six point one four. Maturity: forty-one thousand eight hundred and forty-six dollars and thirty-nine cents.
[1227] Before the mixed check, a past-exam round of four.
[1230] One, a three-statement check. One: an NRI can add his resident father to an NRE account on either-or-survivor basis. Two: a resident Power of Attorney holder on an NRE account can pay the holder's local bills. Three: that holder can remit money abroad to the account holder himself. Which hold true?
[1257] Two and three. With a resident, it is former-or-survivor only.
[1261] Two, a mini-case. Kavita leaves Bengaluru for a two-year master's in Munich. Her elder brother, who works in Muscat, visits Bengaluru for two months. What happens to Kavita's savings account, and to her brother's NRE account?
[1280] Kavita's becomes NRO: a student going abroad is a non-resident under FEMA. Her brother's NRE carries on: a short visit changes nothing; only a permanent return does.
[1293] Three. How much may a bank let an NRE savings account run short, and for how long?
[1302] Up to fifty thousand rupees, for at most two weeks.
[1306] Four. An NRI sells a flat he inherited in Chennai. Which account takes the sale money: NRE or NRO?
[1318] NRO. From there it can go abroad within one million dollars a financial year.
[1324] Mixed check. One: which account pays zero interest and allows NRO transfers within one million dollars since June twenty twenty-six?
[1336] SNRR. Two: which account allows any resident as a joint holder on former-or-survivor basis?
[1346] NRO. Three: which accounts stay tax-free while RNOR after permanent return?
[1356] FCNR B and RFC. Now recall the five drawers from memory. First: NRE?
[1366] Rupees, all forms, repatriable, tax-free for FEMA non-resident, depositor bears FX risk. Second: NRO?
[1379] Rupees, Indian income, thirty-one point two percent TDS, one-million cap with Forms one-forty-five and one-forty-six. Third: FCNR B?
[1393] Foreign currency, fixed deposit only, one to five years, bank bears FX risk, three-sixty-day year, one-eighty-day compounding. Fourth: SNRR?
[1408] Rupees, non-interest-bearing, repatriable, no seven-year cap, NRO transfers allowed within one million. Fifth: RFC?
[1421] Returning NRI's foreign currency drawer, freely repatriable, tax-free while RNOR. That's the full five-drawer picture; loans come next class.
[1431] Homework: draw the five drawers from memory, and solve twenty-five thousand dollars FCNR B for three-sixty-five days at four percent.
[1439] Next class: what happens when an NRI pledges these deposits for a loan, or takes a housing loan in India.
[1446] That's the four drawers and the homecoming drawer sorted. Put your notes away, rest up, and I'll meet you in the next class here on OfficerOS.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
