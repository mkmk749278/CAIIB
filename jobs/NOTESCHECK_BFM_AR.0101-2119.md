# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class AR · 2027-01-01 21:19 IST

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
 "id": "AR",
 "title": "Module A revision: 10-branch clock",
 "line": "Walk all 10 Module A branches, solve 4 forex sums, check 2026 updates.",
 "video": "gfPcxsac2JI",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Module A: 10-Branch Clock", "arms": [ [ "12 to 1: Rates & LRS", [ "Bank buys low, sells high", "LRS USD 2,50,000; TCS 2% / 20%" ] ], [ "2: People abroad", [ "NRE tax-free; NRO Indian income", "FEMA checks intent; IT checks days" ] ], [ "3: Trade docs", [ "CIF risk passes on board", "DPU replaced DAT; seller unloads" ] ], [ "4 to 6: Trade & loans", [ "Export 9m (12m INR); e-BRC to DGFT", "Oct 2026: self-write-off up to ₹10L", "ECB: USD 1B or 300% net worth" ] ], [ "7 to 8: ECGC & refs", [ "Policy (exporter) vs ECIB (bank)", "Forex Correspondents replace franchisees" ] ], [ "9 to 11: GIFT & pipes", [ "IBU: IFSCA, USD 20M, 3% retail", "Nostro/Vostro/Loro; no shell banks" ] ] ] }
    }
   ]
  },
  {
   "t": "12 o’clock: Rates & cross math",
   "at": 77,
   "b": [
    { "p": "Stand on the **bank’s side**: it buys at the lower rate, sells at the higher. **TT buying** means dollars are in Nostro; **bill buying** (lowest) waits for dollars; **bill selling** is highest."
    },
    { "calc": { "t": "Bank buys EUR (1.0920/25 & 86.20/24)", "keys": [ "1.0920", "×", "86.20", "=" ], "a": "94.1304", "note": "Both lower rates." }
    },
    { "p": "**Compound arbitrage** (3 currencies): ₹93,50,000 ÷ 85 = 1,10,000 dollars ÷ 1.1 = 1,00,000 euros × 94 = ₹94,00,000 (**₹50,000 gain**)."
    }
   ]
  },
  {
   "t": "Forwards & Oct 2026 cancel",
   "at": 227,
   "b": [
    { "p": "Since **10 October 2026**, a cancelled rupee forward **cannot be rebooked** with any bank. Rollover is allowed on or before maturity. If silent, the bank cancels within **3 working days** (loss to customer; gain stays with bank)."
    },
    { "p": "Meena sold 60,000 dollars forward at 86.30; buyer cancels at maturity. Spot 86.40/86.45, TT selling margin 0.10%: bank sells at **86.5365** (86.45 × 1.001), gap **0.2365**."
    },
    { "calc": { "t": "Meena’s cancellation charge", "keys": [ "0.2365", "×", "60000", "=" ], "a": "₹14,190" }
    }
   ]
  },
  {
   "t": "1 o’clock: LRS & April 2026",
   "at": 334,
   "b": [
    { "p": "**LRS** (Liberalised Remittance Scheme): **USD 2,50,000** per FY for resident individuals (incl. minors; not companies/firms/trusts). Returned money never refills the limit; higher allowed on estimate for medical, studies, or emigration. **PAN mandatory every time**."
    },
    { "p": "**TCS** (April 2026): first ₹10 lakh free; above ₹10L: **2%** medical/education (was 5%), **20%** gifts/investments, **nil** on bank education loan; **2% from rupee 1** on overseas tour packages (creditable against tax). Example: ₹18L medical -> 2% of ₹8L = **₹16,000**."
    },
    { "p": "Unused LRS overseas income: reinvest or repatriate in **180 days**. Corporate consultancy (no RBI): **USD 10M** infra, **USD 1M** others. Rupee loan to NRI son: no chit fund, Nidhi, farming, or real estate."
    }
   ]
  },
  {
   "t": "2 o’clock: NRI accounts",
   "at": 519,
   "b": [
    { "head": [ "Account", "Key rule" ], "row": [ [ "NRE", "Foreign income, INR, freely repatriable, tax-free interest" ], [ "NRO", "Indian income (rent), taxed; balances up to USD 1M/yr (rent after tax outside limit)" ], [ "FCNR(B) & SNRR", "FCNR(B): forex FD 1 to 5 yrs. SNRR (June 2026): no 7-yr cap, zero interest, NRO->SNRR in USD 1M" ], [ "RFC Domestic", "Convert to INR by last day of next month; may move to NRE/FCNR(B) on leaving" ] ]
    },
    { "p": "**FEMA** checks >182 days + intent (returning for good = resident Day 1); **Income Tax** checks days only (**tax year** from April 2026). Rupee loan to NRI: credit **NRO only**. PoA: local bills & remit to NRI self only. **CDF**: notes >USD 5,000 or total >USD 10,000. RBI nod: Pakistan person/firm & Bangladesh firm. **NRD-CSR** replaced STAT 5 (FCNR B) & STAT 8 (NRE/NRO); BAL = nostro/vostro."
    }
   ]
  },
  {
   "t": "3 o’clock: Incoterms & UCP 600",
   "at": 751,
   "b": [
    { "p": "Under **CIF**, risk passes **on board** at loading port; banks check documents, not goods. **Incoterms 2020**: 11 rules (7 any mode, 4 sea-only); **DPU** (Delivered at Place Unloaded) replaced DAT; FCA allows on-board BL instruction; own trucks allowed in FCA & D rules."
    },
    { "p": "**UCP 600**: **39 articles** (UCP 500 had 49); all LCs irrevocable; **5 banking days** to check; one refusal notice; original transport docs in **21 days** of shipment (UCP 222 of 1962 first used “on their face”)."
    },
    { "key": "Bill of Lading: receipt, contract of carriage, document of title (separate on-board date = shipment date; full set of originals)."
    }
   ]
  },
  {
   "t": "4 to 6 o’clock: Exports & Oct 26",
   "at": 914,
   "b": [
    { "p": "Export realisation: **9 months** from shipment (**12 months** for INR invoice); tracked in **EDPMS** (imports in **IDPMS**); bank issues **e-BRC** to **DGFT**. Trade fair abroad: close foreign account within **1 month** of fair closing."
    },
    { "head": [ "Oct 2026 change", "New rule (vs old)" ], "row": [ [ "Export doc submission", "Each bank’s own policy (was 21 days)" ], [ "Overseas warehouse", "9 months from sale (was 15m from shipment)" ], [ "Self-write-off", "Own declaration up to ₹10 lakh/SB (old 5%/10% gone)" ], [ "Import payment", "Per contract (was 6 months)" ] ]
    }
   ]
  },
  {
   "t": "One full case: Packing credit",
   "at": 1023,
   "b": [
    { "p": "CIF order **95,000 dollars** (freight & insurance 5,000), rate ₹85, cost ₹74 lakh, margin 10%."
    },
    { "steps": [ [ "FOB value", "95,000 − 5,000 = 90,000 dollars × 85 = **₹76,50,000**." ], [ "Cap at cost", "Cost ₹74,00,000 is lower than FOB value -> take **₹74,00,000**." ], [ "Less 10% margin", "74,00,000 × 0.9 = **₹66,60,000** packing credit." ] ]
    },
    { "calc": { "t": "Packing credit limit", "keys": [ "7400000", "×", "0.9", "=" ], "a": "₹66,60,000" }
    },
    { "p": "Unpaid export bill crystallises at **TT selling**; late dollars settle at **TT buying**."
    }
   ]
  },
  {
   "t": "7 to 8 o’clock: ECB, FDI & ECGC",
   "at": 1102,
   "b": [
    { "p": "**ECB** (loan): **USD 1 billion** outstanding or **300% of net worth**, whichever is higher (old USD 750M/yr & 7:1 gone); manufacturers’ 1 to 3 yr cap raised to **USD 150 million**. **FDI** (ownership): report in **Form FC-GPR within 30 days**. **FPI**: short or long term."
    },
    { "p": "**ECGC**: policy covers exporter (buyer fails); **ECIB** cover protects bank (exporter fails). **Export Turnover Policy**: min annual premium **₹20 lakh** (was ₹10L). IT services: **SITES** (single) & **MITES** (multi), **80% cover, 12 months**. **SAL** (Specific Approval List) needs prior ECGC approval."
    }
   ]
  },
  {
   "t": "9 to 10 o’clock: Referees & GIFT",
   "at": 1243,
   "b": [
    { "p": "**Bank** fixes its own forex margin; **FEDAI** sets market rate rules (never supervises); **RBI** supervises; **ED** probes FEMA breaches. From **May 2026**, buy-only franchisees must close by **May 2028**; **Forex Correspondents** (buy & sell) replace them."
    },
    { "p": "**GIFT City IBU** (old name OBU): licensed by **IFSCA** (took over 4 regulators in Oct 2020); parent capital **USD 20 million**; 1-IBU cap removed July 2023. Keeps **no CRR or SLR**, but holds **3% daily** on individual deposits."
    }
   ]
  },
  {
   "t": "11 o’clock: Pipes & reporting",
   "at": 1338,
   "b": [
    { "p": "**Nostro** (ours with you), **Vostro** (yours with us), **Loro** (third bank’s), **Mirror** (our books). **No shell banks** even with Board approval; **SRVA** must always be opened new. **SWIFT** carries ISO 20022 messages (since Nov 2025); accounts move money."
    },
    { "p": "**FETERS** (fortnightly, purpose codes on bop.rbi.org.in; **FETERS Cards** monthly in 7 working days); **IBS** (quarterly). **IFSC**: GIFT City OR 11-char code (4 bank + 0 + 6 branch). **SFB for AD Cat-I**: 2 yrs Cat-II, CRAR >=15%, Net NPA <=6% (vs <=3% for currency exchange). **IBBIC** (now **IBDIC**) puts inland LCs on blockchain."
    }
   ]
  },
  {
   "t": "Three classic Module A traps",
   "at": 1483,
   "b": [
    { "trap": "“Under DDP, the seller unloads the goods.” Wrong. DDP is the seller’s maximum duty, yet the **buyer** unloads; **only DPU** requires the seller to unload."
    },
    { "trap": "“UCP 600 applies automatically to every letter of credit.” Wrong. UCP 600 is not a law; it applies **only when the credit says so**."
    },
    { "trap": "“STAT 6 was the old FCNR(B) return, and an NRE account stays open until March after returning for good.” Wrong. FCNR(B) was **STAT 5**, and returning for good makes you a FEMA resident on **Day 1**."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1483,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A London bank draws a draft on an Indian bank, payable in rupees. Under FEMA, is it foreign exchange?", "A spot forex deal is struck on Friday. On which day does it settle?", "Among Fedwire, CHIPS, CHAPS, and Europe’s T2, which one is private and settles net?", "What are the maximum periods for packing credit and for a post-shipment usance bill?", "Can an ordinary trader pay in advance to import gold? Who can, and how far ahead?", "An export bill was sent only on collection (no bank finance). The buyer defaults. Does the bank crystallise it?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1483,
   "b": [
    { "ask": [ "**Yes.** Even though payable in rupees, it was drawn outside India.", "**Tuesday.** Spot settles in two working days; Saturday and Sunday do not count.", "**CHIPS.** Fedwire, CHAPS, and T2 settle every payment gross, one by one.", "**360 days** for packing credit; **365 days** from shipment for a usance bill.", "**No.** Only a qualified jeweller buying through **IIBX** in GIFT City, up to **11 days** ahead.", "**No.** The bank gave no money on a collection bill, so there is nothing to crystallise." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1653,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Cancelled rupee forward (Oct 2026)?", "Cannot be rebooked with any bank" ], [ "TCS above ₹10L: medical vs gifts?", "2% medical/education; 20% gifts; tour 2% from ₹1" ], [ "Which Incoterm has seller unloading?", "Only DPU (replaced DAT)" ], [ "Oct 2026 export self-write-off?", "Own declaration up to ₹10 lakh/SB" ], [ "ECB overall limit (2026)?", "USD 1B or 300% net worth (higher)" ], [ "ECGC Export Turnover Policy floor?", "₹20 lakh annual premium (was ₹10L)" ], [ "Money-changing franchisees close by?", "May 2028 (Forex Correspondents replace)" ], [ "GIFT City IBU capital & retail reserve?", "USD 20 million; 3% daily on individual deposits" ], [ "FDI valuation cert max age & data storage?", "90 days max; payment data only in India" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Twenty-eight classes, one clock face. Come behind the forex counter one more time, and let us walk round it together.
[7] First, the homework from the last class. You had to put Meena's six blockchain steps beside a paper letter of credit, and pick three rule changes that surprised you.
[18] The six steps. The buyer and Meena put the terms into a smart contract. The buyer's bank approves it, and Meena and her bank see it at once.
[28] She ships the garments and uploads the documents. Customs and the inspectors sign them digitally. Then the smart contract checks them and shows any mistake straight away.
[39] When everything matches, it sends the payment instruction. And the last step surprises many: the ledger does not move the money. The banks still settle through Nostro accounts, as always.
[51] For the three rule changes, here are mine. A cancelled rupee forward cannot be booked again. The old yearly limit of seven hundred fifty million dollars on foreign borrowing is gone. And the tax collected on money sent abroad changed in April twenty twenty-six.
[68] Now round the clock with Meena's order. At every stop I ask first, and you answer before I do. Keep your calculator near; there are four sums on the way.
## Branch One (Twelve O'Clock) · Rates
[77] Twelve o'clock is rates. A father sends dollars abroad for his son's college fees. Is the bank buying dollars or selling them?
[90] Selling. The dollars leave the bank. Always stand on the bank's side: it buys at the lower rate and sells at the higher one.
[99] Two words get mixed up here. In TT buying, the dollars are already in the bank's Nostro account. In bill buying, the bank pays rupees today and waits for the dollars.
[111] The bank waits, so it pays less. That is why bill buying is the lowest rate on the board, and bill selling is the highest.
[119] First sum. Meena's German buyer pays in euros, and your screen has no direct euro-rupee rate.
[126] Euro-dollar is one point zero nine two zero and one point zero nine two five. Dollar-rupee is eighty-six point two zero and eighty-six point two four. At what rate does the bank buy her euros?
[164] The bank buys, so take the lower rate from both pairs. One point zero nine two zero times eighty-six point two zero is ninety-four point one three zero four.
[175] Keep these two pairs in mind for one more kind of sum, a profit from three currencies. A dealer starts with ninety-three lakh fifty thousand rupees. The market gives him one dollar for eighty-five rupees, one euro for one point one dollars, and ninety-four rupees for one euro.
[192] He goes round once: rupee, dollar, euro, and back to rupee. How much more does he have?
[211] Divide by eighty-five: one lakh ten thousand dollars. Divide by one point one: one lakh euros. Times ninety-four: ninety-four lakh rupees. He gains fifty thousand. It is compound arbitrage, because three currencies are in it.
[227] Now forwards. Until October twenty twenty-six, a customer could cancel a forward contract and book it again. Since the tenth of October, a cancelled rupee forward cannot be booked again, with any bank.
[240] A rollover is still allowed, on or before the maturity date. And if the customer stays silent, the bank cancels within three working days. A loss is his; a gain stays with the bank.
[253] Second sum. Meena had sold sixty thousand dollars forward to the bank at eighty-six point three zero. On the maturity date her buyer cancels, and no dollars come.
[264] That day, spot is eighty-six point four zero and eighty-six point four five, and the TT selling margin is zero point one zero per cent. At what rate does the bank cancel, and how much does Meena pay?
[307] The bank had bought dollars, so to cancel, it sells. It adds its margin of zero point one zero per cent. On the calculator, that is eighty-six point four five times one point zero zero one, eighty-six point five three six five.
[322] Take away eighty-six point three zero. The gap is zero point two three six five on every dollar. On sixty thousand dollars, Meena pays fourteen thousand one hundred ninety rupees.
## Branch Two (One O'Clock) · People Who Send Money
[334] One o'clock is people who send money abroad. How much can one resident send in a year under the Liberalised Remittance Scheme, LRS for short? And if some of it comes back the same year, can he send that part again?
[355] Two lakh fifty thousand dollars in a financial year, for everything together. And no. Money that comes back does not refill the limit.
[364] LRS is for individuals, even a minor. Not for a company, a firm or a trust. For medical treatment, studies abroad and emigration, the amount can go higher on an estimate from the hospital, the college or the country.
[378] Back to Mrs. Lakshmi's counter in Coimbatore. Old books say no PAN is needed up to twenty-five thousand dollars. Today PAN is needed every time.
[388] Then the tax collected at source, TCS. The first ten lakh rupees of the year are free. Above that, for education and medical treatment it is two per cent now. It was five.
[399] For gifts and investments it stays at twenty per cent. On a bank's education loan it is nil. And on an overseas tour package it is two per cent, from the first rupee.
[410] Third sum. Her neighbour sends eighteen lakh rupees this year, from his own savings, for his daughter's treatment abroad. How much TCS?
[439] Ten lakh are free, so eight lakh are left. Two per cent of eight lakh is sixteen thousand rupees.
[446] And it is not a cost. He gets it back against his income tax.
[451] Not every bill abroad is LRS. A company pays a foreign consultant. Without asking RBI, it can pay up to ten million dollars for an infrastructure project, and one million for any other. LRS is only for persons.
[466] Two payments. A daughter travels with her father for his operation abroad, and needs money for her stay. And a businessman wants to pay the first costs of opening his company's branch abroad. Which one fits under LRS?
[486] The daughter's. The branch is the company's own business.
[490] And if a man invests abroad under LRS, and the income lies there unused? He can invest it again. If he does not, he must bring it back within one hundred eighty days.
[501] One more from this table. A man lends rupees to his son, who is an NRI. The son may use the money in India, but not for everything. No chit fund and no Nidhi company. No farming or plantation. And no business in real estate, farm houses or development rights.
## Branch Three (Two O'Clock) · People Abroad
[519] Two o'clock is people abroad. Meera works as a nurse in Dubai and gets rent from her flat in Kochi. Where does the rent go: her NRE account or her NRO account?
[535] NRO, because it is Indian income. NRE is for income earned abroad. It is in rupees, it can go back out freely, and its interest is tax-free in India.
[547] On NRO, the interest is taxed. Balances and sale money can go abroad up to one million dollars a year. Current income such as rent, after tax, goes outside that limit.
[558] Two more accounts. FCNR B is a fixed deposit in foreign currency, for one to five years, and never a savings account. The Special Non-Resident Rupee account, SNRR, is for any non-resident, since June twenty twenty-six even without business in India, and it pays no interest.
[575] SNRR once had a limit of seven years. That is gone. And since June twenty twenty-six, money can move from NRO to SNRR, inside the one million dollars.
[586] Vikram comes home from London to Pune for good. Two laws ask whether he is a resident. FEMA looks at last year's stay, more than one hundred eighty-two days, but it looks at his purpose too. He came back to stay, so he is a resident from the first day.
[601] Income tax counts only the days he is in India, and does not ask why. And since April twenty twenty-six, the law says tax year, not previous year.
[612] A few more questions from this counter. Meera wants a rupee loan in India. Into which account can the bank pay the money, NRE or NRO? And can she buy farm land with it?
[630] Only NRO. And no farm land, no plantation, no real estate business. For personal needs, or her own business here, yes.
[640] Her brother in Kochi holds her Power of Attorney. He can pay her local bills, and send money abroad to Meera herself. To nobody else abroad. He can't make a gift from the account, and he can't open a new NRE or FCNR B account in her name.
[657] She lands with twenty thousand dollars in her bag. When does she need the Currency Declaration Form? Above five thousand dollars in notes, or above ten thousand in all, with traveller's cheques. So here, yes. With that form, the dollars can go into her NRE account.
[674] Who must ask RBI before opening an account here? A person or company from Pakistan, and a company from Bangladesh. A person from Bangladesh does not need to ask, if the visa and the residence permit are valid.
[688] Vikram is home now, with dollars in his RFC Domestic account. Next year he moves abroad again. That balance can go back into an NRE or an FCNR B account.
[700] What is this RFC Domestic account? A resident comes back from a trip with some dollars left, or he gets a gift in dollars from abroad. He can keep them in this account, as foreign money. But not for long. What comes in during one month must be changed into rupees by the last day of the next month, except what he needs for an allowed payment.
[722] And two old report names. STAT five was the return for FCNR B deposits. STAT eight was for NRE and NRO. Today one monthly return, NRD-CSR, covers non-resident deposits.
[736] A paper gave the pairs and asked which one is wrong. It had STAT six for FCNR B. Wrong, that is STAT five. And BAL was the statement of balances in the bank's nostro and vostro accounts.
## Branch Four (Three O'Clock) · Trade Documents
[751] Three o'clock is trade documents. Meena sells CIF Rotterdam. The ship leaves Chennai, and two days later a storm sinks her container. Whose loss is it?
[768] The buyer's. Under CIF, the risk passes when the goods are on board at Chennai, even though Meena pays the freight and the insurance. If her documents are clean, she still gets paid, because banks look at documents, not at goods.
[783] Incoterms twenty twenty has eleven rules: seven for any transport, and four only for sea. The new name to know is DPU, Delivered at Place Unloaded. It replaced DAT.
[798] Two more changes came in twenty twenty. Under FCA, the buyer can tell his carrier to give the seller an on-board bill of lading, because many letters of credit ask for one. And in FCA and the three D rules, the seller or buyer may use his own truck.
[815] And one trap. DDP is the most the seller can do, but he does not unload. The buyer does. Only in DPU does the seller unload.
[826] UCP six hundred has thirty-nine articles. The old one, UCP five hundred, had forty-nine. And today every letter of credit is irrevocable, unlike the old days.
[838] Three numbers from the same class. The bank gets five banking days to check. It sends one refusal notice, with all the faults in it. And original transport documents must come within twenty-one days of shipment.
[852] The bill of lading comes back in paper after paper, for its three jobs. It is a receipt: the goods are on the ship. It shows the contract of carriage. And it is a document of title: whoever holds it can claim the goods.
[866] Must its date and the date of shipment be the same?
[874] Not always. If there is a separate on-board note with its own date, that date is the shipment date.
[881] And what is written on it? The goods, the ship, and the signature of the carrier or his agent. If the letter of credit asks, its number and the issuing bank's name too. The seller hands over the full set of originals. The non-negotiable copies are only for information; nobody can claim goods with them.
[900] A paper also asked history. Banks look at documents on their face. Which edition of the rules first used those words? The answer given was UCP two hundred twenty-two, the edition of nineteen sixty-two.
## Branch Five (Four to Six O'Clock) · Exporters and Importers
[914] Four, five and six o'clock belong together: exporters, importers, and the loan before the ship leaves. Meena ships to Hamburg on the twentieth of January, twenty twenty-seven. How many months does she have to bring the money in? And if the invoice is in rupees?
[937] Nine months from shipment. With a rupee invoice, twelve. The bank follows her bill in EDPMS. For an importer's payment it is IDPMS. E for export, I for import.
[952] And when Meena's money has come, the bank sends an electronic certificate to the foreign trade office, DGFT. It is called e-BRC, the bank realisation certificate. She needs it for her export benefits.
[966] Suppose Meena takes her goods to a trade fair in Paris and sells them there. She may open a foreign currency account abroad for that money. After the fair closes, how long can she keep it there?
[983] One month from the day the fair closes. Then the balance must come home to India.
[988] October twenty twenty-six changed this branch the most. The old twenty-one days to give the export documents to the bank? Now each bank decides, in its own policy.
[998] Goods sold from a warehouse abroad once had fifteen months from shipment. Now it is nine months from the sale.
[1005] An exporter once wrote off five per cent by himself, and a status holder ten. That table is gone. Now his own declaration is enough for a shipping bill up to ten lakh rupees.
[1016] And the Madurai hospital that imports its machine once had six months to pay. Now it follows its contract.
[1023] The last sum. Meena has a new CIF order for ninety-five thousand dollars. Five thousand of it is freight and insurance.
[1031] The rate is eighty-five rupees. Making the goods costs seventy-four lakh rupees, and the margin is ten per cent. How much packing credit can she get?
[1070] Take out the freight and insurance: ninety thousand dollars FOB. Times eighty-five, that is seventy-six lakh fifty thousand rupees. Her cost is lower, seventy-four lakh, so we take the cost.
[1083] Ten per cent less is sixty-six lakh sixty thousand rupees.
[1086] When she ships, the bank buys her bill, and that closes the packing credit. If the buyer never pays, the bank turns the dollars into rupees at TT selling. That is crystallisation. If the dollars come later, they come in at TT buying.
## Branch Six (Seven O'Clock) · Borrowing and Investment from Abroad
[1102] Seven o'clock is borrowing and investment from abroad. Deccan Precision in Hyderabad wants a foreign loan, an External Commercial Borrowing, ECB for short. What is the limit today?
[1118] One billion dollars outstanding, or three hundred per cent of its net worth, whichever is higher. The old seven hundred fifty million a year is gone, and so is the seven-to-one ratio.
[1129] A manufacturer may borrow for a short time too, one to three years. That limit went up from fifty million to one hundred fifty million dollars.
[1137] Do not mix up ECB with foreign direct investment, FDI. An ECB is a loan, and it must be repaid. With FDI, the investor owns a part of the company. The company reports it in Form FC-GPR within thirty days.
[1155] And the third kind, the portfolio investor, FPI. It buys shares and bonds in the market, and may hold them for a short time or a long time. Both are allowed.
## Branch Seven (Eight O'Clock) · Insurance and Risk
[1166] Eight o'clock is insurance and risk. ECGC protects Meena with a policy. What does it give to the bank that lends to her?
[1179] A cover, called ECIB. Old books call it a guarantee. The policy protects the exporter if the buyer fails. The cover protects the bank if the exporter fails.
[1192] Very large exporters have their own policy, the Export Turnover Policy. Who can take it? One who pays a premium of twenty lakh rupees or more in a year. An older paper had ten lakh. Today it is twenty.
[1207] ECGC also covers exporters who sell IT services, not goods. There are two policies. One for a specific customer, one for many customers. The papers call them SITES and MITES. S for single, M for multi.
[1222] Both pay eighty per cent, and both run for twelve months. They cover commercial and political risk.
[1228] And three letters: SAL. Specific Approval List. These are exporters with whom ECGC has had trouble. If a bank wants cover on a loan to one of them, it must first ask ECGC.
## Branch Eight (Nine O'Clock) · Referees
[1243] Nine o'clock is the referees. Mr. Ramesh changes money in Bengaluru and does not like the bank's margin. Who fixed that margin: RBI, FEDAI, or the bank?
[1260] The bank. FEDAI writes the market's rules on which rate is used for which deal. But it does not supervise any bank. RBI does. And if FEMA is broken, the Enforcement Directorate investigates.
[1274] One change from May twenty twenty-six. The old money-changing franchisees could only buy. They must close by May twenty twenty-eight. Forex Correspondents take their place, and they can buy and sell.
## Branch Nine (Ten O'Clock) · Special Zone
[1288] Ten o'clock is the special zone, GIFT City. Who gives the licence to a bank's unit there, called an IBU? And how much capital must the parent bank keep for it?
[1305] IFSCA gives the licence. It took over the work of four regulators in October twenty twenty. And the capital is twenty million dollars.
[1315] Two traps here. A bank could once open only one IBU. That limit went away in July twenty twenty-three. And an IBU keeps no CRR or SLR, but on deposits of individuals it keeps three per cent, every day.
[1331] Some papers still use the old name, Offshore Banking Unit, OBU. Read it as IBU.
## Branch Ten (Eleven O'Clock) · Pipes and Plumbing
[1338] Eleven o'clock, the last stop: accounts abroad and payment systems. An Indian bank talks about its own dollar account in New York. Is it Nostro, Vostro or Loro?
[1356] Nostro, our account with you. Vostro is your account with us. Loro is their account, a third bank's. And the copy that we keep in our own books is the mirror account.
[1369] Two strict rules. No bank may keep an account relation with a shell bank, even if the Board agrees. And a Special Rupee Vostro Account is always opened new. An old Vostro cannot be turned into one.
[1383] And remember what SWIFT does. It carries the message; the accounts move the money. Since November twenty twenty-five, those messages use a new format, ISO two zero zero two two.
[1396] Banks also report. FETERS, every fortnight, on forex transactions. And IBS, International Banking Statistics, every quarter, on what the bank owes and is owed abroad.
[1411] In FETERS every transaction carries a purpose code: why did this money move? The bank uploads it on RBI's portal, bop dot rbi dot org dot in. Payments abroad by card and UPI go in a separate one, FETERS Cards, every month, within seven working days.
[1431] I-F-S-C has two meanings. One is the International Financial Services Centre, our ten o'clock. The other is on every cheque book: the Indian Financial System Code. Eleven characters. Four letters for the bank, then a zero, then six for the branch.
[1448] And a small finance bank that wants a full forex licence, AD Category One? First it must work two years as Category Two. And its capital must be at least fifteen per cent, its net NPA not above six. The rest is on the card. Do not mix it with the list for joining a currency exchange. There the net NPA is three.
[1470] And for blockchain, one company name: IBBIC, now called IBDIC. A group of Indian banks owns it, in equal shares. It puts inland letters of credit on a blockchain.
## Final Mixed Round
[1483] That is the whole clock. Now ten questions from anywhere on it. Say your answer aloud before mine.
[1490] One. A bank in London draws a draft on an Indian bank, payable in rupees. Under FEMA, is it foreign exchange?
[1503] Yes. It is payable in rupees, but it was drawn outside India.
[1508] Two. A spot deal is made on a Friday. On which day does it settle?
[1518] Tuesday. Two working days, and Saturday and Sunday do not count.
[1523] Three. Fedwire, CHIPS, CHAPS and Europe's T two. Which one is private, and settles net?
[1535] CHIPS. The other three settle every payment one by one.
[1539] Four. A letter of credit does not mention UCP six hundred. Does UCP apply?
[1550] No. It is not a law. It applies only when the credit says so.
[1555] Five. What is the longest period for packing credit? And for a usance bill after shipment?
[1568] Three hundred sixty days for packing credit. Three hundred sixty-five days from shipment for the bill.
[1574] Six. A bill was sent only for collection, and the bank gave no money on it. The buyer does not pay. Does the bank crystallise it?
[1588] No. The bank gave nothing, so there is nothing to recover.
[1592] Seven. Can an ordinary trader pay in advance to import gold?
[1601] No. Only a qualified jeweller who buys through IIBX, the bullion exchange in GIFT City, and only eleven days ahead.
[1610] Eight. Vikram came home for good on the first of November. Can he keep his NRE account until March?
[1621] No. He is a resident from the first day, so the account must be changed at once.
[1626] Nine. A company reports FDI. How old can the valuation certificate be on the day of the investment: ninety days or one hundred eighty?
[1641] Ninety days at most.
[1642] Ten. Where must a payment company in India keep its payment data?
[1652] Only in India.
## Close
[1653] Close your notes. Start at twelve o'clock and name the ten branches, all the way round to eleven.
[1684] Rates. People who send money. People abroad. Trade documents. Exporters and importers. Borrowing and investment from abroad. Insurance and risk. Referees. The special zone. And accounts and payment systems.
[1699] Was one of them slow to come? Watch only that class again. You do not need the whole book.
[1704] Module A is behind you now. Take a day of rest, and I will meet you in Module B, where we take up risk.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
