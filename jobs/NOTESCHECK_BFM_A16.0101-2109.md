# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A16 · 2027-01-01 21:09 IST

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
 "id": "A16",
 "title": "LRS and TCS: USD 2,50,000 limit and sums",
 "line": "Sort FEMA lanes, check LRS limits, and compute TCS at the counter.",
 "video": "muQA6Omb1vw",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Money leaving India (LRS & TCS)", "arms": [ [ "FEMA lanes", [ "Capital changes assets abroad", "Current is everything else", "1 bans, 2 ministry, 3 individuals" ] ], [ "LRS jar", [ "USD 2,50,000 per FY per person", "Resident individuals and minors only", "Refills never restore the jar" ] ], [ "Counter rules", [ "PAN always, Form A2, one branch", "No bank loans for capital uses", "Family clubs; co-owners for capital" ] ], [ "TCS at counter", [ "First ₹10 lakh free (not tours)", "2% edu/med, 20% rest, nil on loan", "Advance tax credit, not a fee" ] ] ] }
    }
   ]
  },
  {
   "t": "Current vs capital account",
   "at": 88,
   "b": [
    { "p": "**FEMA** (Foreign Exchange Management Act) sorts every payment abroad into two lanes:"
    },
    { "sides": [ [ "Capital account", "Assets or liabilities", "Changes a resident’s assets or liabilities (including contingent ones) abroad, or a non-resident’s in India: shares, foreign bank account, Dubai flat. Allowed only where rules permit." ], [ "Current account", "Everything else", "Fees, travel, medical bills, gifts, interest. Free unless Central Government rules restrict it." ] ]
    },
    { "key": "Does it leave you owning or owing something abroad? Yes, capital. No, current."
    }
   ]
  },
  {
   "t": "The three FEMA schedules",
   "at": 159,
   "b": [
    { "head": [ "Schedule", "Rule", "Examples" ], "row": [ [ "Schedule 1", "Prohibited (banned)", "Lottery winnings/tickets, racing income, call-back phone services, banned magazines, football pools, sweepstakes, NRSR (Non-Resident Special Rupee) interest, dividend-balancing dividends, some export commissions" ], [ "Schedule 2", "Central ministry approval", "Sports prize money above USD 1,00,000" ], [ "Schedule 3", "Individuals (LRS)", "Travel, studies, medical, gifts, maintenance" ] ]
    },
    { "p": "Separately, **no foreign exchange at all** is allowed for travel to **Nepal or Bhutan**."
    },
    { "key": "One bans, two needs a ministry, three is for individuals."
    },
    { "trap": "“Schedule 1 is the permitted list.” Wrong. Schedule 1 is strictly prohibited; LRS works under Schedule 3."
    }
   ]
  },
  {
   "t": "LRS: one jar of USD 2,50,000",
   "at": 259,
   "b": [
    { "p": "**LRS** (Liberalised Remittance Scheme) allows **USD 2,50,000 per financial year (April to March)** per person, not per transaction, trip, or course. Current, capital, and overseas investments share this **one jar**."
    },
    { "p": "Who can use it: **resident individuals** (minors too, countersigned by natural guardian). Not companies, partnerships, **HUFs** (Hindu Undivided Families), trusts, or NRIs. A sole proprietor shares his own personal jar."
    },
    { "calc": { "t": "Sent USD 1,80,000 this FY; left?", "keys": [ "250000", "−", "180000", "=" ], "a": "USD 70,000" }
    },
    { "key": "One jar of USD 2,50,000 a year; money brought back never refills it."
    },
    { "trap": "“A sole proprietorship gets a second LRS jar.” Wrong. Owner and proprietorship are one person in law, so only one jar."
    }
   ]
  },
  {
   "t": "Gifts, medical, and bars",
   "at": 335,
   "b": [
    { "p": "Allowed: travel, studies, medical (including an attendant), and **gifts to anyone abroad** (the relative rule is for maintenance, not gifts). A rupee gift to an NRI or **PIO** (Person of Indian Origin) relative (Companies Act list: spouse, parents, children, son’s wife, daughter’s husband, siblings, HUF members) counts in the donor’s jar, goes by crossed cheque or electronic transfer, and credits **NRO, never NRE**."
    },
    { "head": [ "Barred even inside LRS", "Why" ], "row": [ [ "Dollars to another resident’s foreign account", "Resident-to-resident forex gift barred" ], [ "Margin money / forex trading abroad", "Speculative margin calls barred" ], [ "Indian companies’ FCCBs abroad", "Secondary-market purchase barred" ], [ "FATF non-co-operative / terror lists", "Capital transfers or terror-listed persons barred" ] ]
    }
   ]
  },
  {
   "t": "Going above USD 2,50,000",
   "at": 463,
   "b": [
    { "p": "Up to USD 2,50,000, no estimate is needed. Above it, **three cases** can go higher **without RBI approval**:"
    },
    { "head": [ "Purpose", "Basis to release" ], "row": [ [ "Medical treatment", "Hospital or doctor’s estimate (even if fallen sick abroad)" ], [ "Studies abroad", "University estimate" ], [ "Emigration", "Only what the new country prescribes plus incidental expenses" ] ]
    },
    { "p": "Any other purpose above USD 2,50,000 needs RBI approval. **Credit card** spends abroad do not count against the LRS jar; **debit and forex cards** do."
    },
    { "trap": "“Release extra funds above the country’s emigration rule to earn immigration points.” Wrong. Never allowed without RBI."
    }
   ]
  },
  {
   "t": "Counter rules and clubbing",
   "at": 550,
   "b": [
    { "steps": [ [ "PAN always", "Mandatory for every LRS remittance, whatever the amount (no old USD 25,000 exemption)." ], [ "Form A2", "States purpose and declares own funds for an allowed use (paper or online)." ], [ "Designated branch", "Use one branch; capital remittances require a 1-year bank relationship." ], [ "Clubbing", "Family members can club jars; for capital uses (like a joint account abroad), only co-owners can club." ] ]
    },
    { "key": "PAN always, Form A2, no bank loans for capital account remittances."
    },
    { "trap": "“Banks cannot lend for any LRS remittance.” Wrong. Credit is barred for capital uses like US shares, but an education loan for current fees is allowed."
    }
   ]
  },
  {
   "t": "TCS rates at the counter",
   "at": 673,
   "b": [
    { "p": "**TCS** (Tax Collected at Source) is an advance income-tax credit, not a lost fee. It applies only to LRS (individuals, not company imports). All LRS remittances from April add up; the first **₹10 lakh** is free."
    },
    { "head": [ "Purpose (FY 2026 to 27)", "TCS rate" ], "row": [ [ "Education or medical (own funds)", "2% above ₹10 lakh" ], [ "Education from bank education loan", "Nil" ], [ "Other LRS (gifts, travel, investment)", "20% above ₹10 lakh" ], [ "Overseas tour package (tour operator)", "2% from first rupee (no double collection by bank)" ] ]
    },
    { "p": "Without PAN, TCS is higher of 2× rate or 5%, capped at 20% (though LRS itself requires PAN)."
    },
    { "key": "₹10 lakh free, then 2% study/health, 20% rest, nil on a loan; tour packages pay 2% from rupee one."
    }
   ]
  },
  {
   "t": "Old TCS dates and FX quote trap",
   "at": 773,
   "b": [
    { "head": [ "Period", "Older TCS rule (if a question names the year)" ], "row": [ [ "From 1 Oct 2023", "Other LRS raised from 5% to 20% (2023 amendment)" ], [ "Until March 2025", "Threshold was ₹7 lakh; loan-funded education paid 0.5% above ₹7 lakh" ], [ "FY 2025 to 26", "Edu/med own funds 5% above ₹10 lakh; tour 5% up to ₹10 lakh, 20% above" ], [ "From April 2026", "Edu/med dropped to 2% above ₹10 lakh; tour flat 2%" ] ]
    },
    { "trap": "“Compare dollars directly or use the lower bid rate.” Wrong. Money leaves India, so convert using the **higher (selling) rate** first, then compare with ₹10 lakh."
    }
   ]
  },
  {
   "t": "Quick TCS sums on ₹15 lakh",
   "at": 832,
   "b": [
    { "p": "Mrs Lakshmi sends ₹10 lakh total (₹6 lakh fees, ₹3 lakh rent, ₹1 lakh gift): does not exceed ₹10 lakh, so TCS is **nil**."
    },
    { "calc": { "t": "₹15 lakh fees from savings (2%)", "keys": [ "1500000", "−", "1000000", "=", "×", "0.02", "=" ], "a": "₹10,000" }
    },
    { "calc": { "t": "₹15 lakh as a gift (20%)", "keys": [ "1500000", "−", "1000000", "=", "×", "0.20", "=" ], "a": "₹1,00,000", "note": "₹3,00,000 wrongly taxes the free first ₹10 lakh." }
    },
    { "key": "The ₹10 lakh line is income-tax law; USD 2,50,000 is FEMA."
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 933,
   "b": [
    { "p": "FY 2026 to 27. Mr Rao (resident, PAN on file). USD/INR quote: **84.40 / 84.50**."
    },
    { "steps": [ [ "June: USD 10,000 tuition (savings)", "Money leaves India, so sell at **84.50**: 10,000 × 84.50 = **₹8,45,000**. Under ₹10 lakh: **TCS nil**." ], [ "Sept: USD 10,000 gift (savings)", "₹8,45,000. Cumulative: **₹16,90,000**; excess **₹6,90,000** × 20% = **₹1,38,000**." ], [ "Jan: USD 5,000 tuition (edu loan)", "Bank education loan: **TCS nil**." ], [ "Jan: ₹4,00,000 tour package", "2% from rupee one: 4,00,000 × 0.02 = **₹8,000** (collected by tour operator)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1066,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "An NRI visiting Pune asks to remit USD 50,000 from his NRE account under LRS. Allow it?", "Two parents and one minor child have made no remittances this year. What is their combined LRS limit?", "A resident remits USD 1,90,000 for foreign shares, sells them, and brings USD 60,000 back. How much LRS limit is left?", "She sends ₹6 lakh for fees in May, then an ₹8 lakh gift in August of the same FY. What is the TCS on the August gift?", "A resident emigrating to Canada asks for USD 3,00,000 extra to buy land and earn immigration points. Can the bank release it?", "A resident needs USD 3,15,000 for US surgery, backed by a doctor’s estimate. Does it need RBI approval?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1066,
   "b": [
    { "ask": [ "**No.** LRS is only for resident individuals, never NRIs.", "**USD 7,50,000.** Three resident individuals (minor included) × USD 2,50,000 each.", "**USD 60,000.** Money brought back does not refill the jar: 2,50,000 − 1,90,000 = 60,000.", "**₹80,000.** Total is ₹14 lakh (₹4 lakh above ₹10 lakh). The gift crosses the line at 20%: 4,00,000 × 0.20.", "**No.** Only what the destination country prescribes plus incidental expenses; never extra funds for immigration points.", "**No.** Medical treatment is one of the three exceptions; the bank releases on the doctor’s estimate." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1247,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Schedules 1, 2, 3?", "1 bans, 2 ministry, 3 individuals (LRS)" ], [ "Forex for Nepal or Bhutan?", "Not allowed at all" ], [ "LRS limit & who qualifies?", "USD 2,50,000/FY; resident individuals & minors" ], [ "Rupee gift to NRI relative goes to?", "NRO account, never NRE" ], [ "Three cases above USD 2,50,000?", "Medical, studies, emigration (on estimate)" ], [ "Credit card vs debit card abroad?", "Credit card outside jar; debit/forex inside" ], [ "PAN & loans under LRS?", "PAN always; no loans for capital uses" ], [ "TCS > ₹10L (edu/med, loan, rest)?", "2%, Nil, 20% (FY 2026 to 27)" ], [ "Overseas tour package TCS?", "2% from first rupee (by tour operator)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Mrs Lakshmi, a teacher in Coimbatore, walks up to your forex counter wanting to send ten lakh rupees to the US for her son's fees, his rent, and a gift to his friend. Tonight money leaves India, and we stand at the counter that lets it go.
[16] First, last class's homework. The standard policy paid ninety per cent of a forty thousand dollar loss. Ten thousand came back. How much goes to ECGC?
[32] Nine thousand dollars. Recoveries are shared in the ratio of the loss: ninety-ten.
[38] And from two classes back. A bank's net funded exposure to a C-two country is above one per cent of its assets. Provision?
[50] One hundred per cent. Good. Today, no exporters. A family.
[55] Put Mrs Lakshmi's request on the board: her son studies in the US, and she wants to send ten lakh rupees.
[61] She wants to send ten lakh rupees: six for his fees, three for his rent, one as a gift for his friend's wedding.
[69] All ten lakh allowed, or not the gift since his friend isn't family? Keep your answer.
[79] LRS came up in every one of the last seven exams. The limit, the gift, the TCS chart. Worth every minute today.
## Chapter 1 · Current or capital: the first sorting
[88] FEMA, the foreign exchange law, sorts every payment abroad into two lanes. Current account, and capital account.
[95] Capital account: it changes a resident's assets or liabilities, contingent ones included, outside India, or a non-resident's in India. Like buying shares abroad.
[106] Or opening a bank account abroad. Both leave her owning something outside India.
[111] Current account: everything else. Fees, travel, medical bills, gifts, interest.
[118] One quick test: does it leave her owning or owing something abroad? Yes, capital. No, current.
[126] Your turn. Sort four quick ones into current or capital: her son's fees, shares of a US company, the gift to his friend, and an account in a US bank.
[143] Fees: current. Shares: capital. Gift: current. Bank account abroad: capital.
[149] Who rules each lane? Current account is free, except where the Central Government's rules say no. Capital account: only what the rules allow.
[159] Those rules have three lists, called schedules. Schedule one, schedule two, schedule three. Which one is the banned list?
[170] Schedule one. It's easy to think one means permitted. No: one is prohibited.
[177] On it: lottery winnings, lottery tickets, racing income, and call-back phone services.
[182] Also on it: banned magazines, football pools, sweepstakes, interest on Non-Resident Special Rupee, NRSR, accounts, dividends under dividend balancing, and some export commissions.
[194] In statement questions the examiner swaps the schedules. Schedule one bans; Schedule three is the list LRS works under.
[204] Schedule two needs a Government ministry's approval. Like sports prize money above a hundred thousand dollars.
[210] And schedule three is for individuals, within a yearly limit you'll meet shortly.
[215] Separately, the rules allow no foreign exchange at all for travel to Nepal or Bhutan.
[221] Sort these into lanes. One. Buying a flat in Dubai: current or capital?
[230] Capital: an asset abroad. Two, a banned one. Paying abroad for lottery tickets: which schedule?
[241] Schedule one: prohibited. Take this rule with you: one bans, two needs a ministry, three is for individuals.
## Chapter 2 · LRS: who, how much, what for
[249] Now the famous limit. First: is a gift to a friend abroad current or capital?
[259] Current. Now, the scheme itself. The Liberalised Remittance Scheme, LRS. How much can one person send in a year?
[271] Two lakh fifty thousand dollars per financial year, April to March. Per person, not per transaction.
[278] One jar for both lanes. Current and capital purposes share the same two lakh fifty thousand.
[284] So if she has already sent one lakh eighty thousand dollars this financial year, what's left? Two lakh fifty thousand minus one lakh eighty thousand: seventy thousand dollars.
[295] And it is per financial year, not per trip or per course. The jar fills again each April. Investment abroad under LRS sits in this same jar too.
[306] Who can use it? Resident individuals, minors too. For a minor, the natural guardian countersigns the form.
[314] Not companies, partnership firms, HUFs, Hindu Undivided Families, or trusts. A sole proprietor sending from his firm's account? That's his own jar.
[324] December twenty twenty-three put it as a statement: a sole proprietorship gets its own second jar. False. Owner and proprietorship are one person in law, so one jar.
[335] What can she send it for? Almost any current purpose: travel, studies, medical treatment, gifts, and support for relatives abroad.
[344] Medical travel includes an attendant who goes with the patient, up to two lakh fifty thousand dollars a financial year. December twenty twenty-three asked exactly this, against a distractor about a company's expenses for a branch abroad, which is a company's business, never LRS.
[361] Now our opening. Can she gift her son's friend a lakh of rupees?
[369] Yes. A gift under LRS can go to any person abroad. The relative rule is for maintenance, not for gifts.
[376] One gift that can't go. Her sister lives in Chennai, so she's a resident, and she holds a US bank account. Mrs Lakshmi can't use LRS to gift dollars into another resident's account abroad.
[390] Now the reverse: a rupee gift from a resident to an NRI or Person of Indian Origin, PIO, relative. That's allowed inside the donor's two lakh fifty thousand dollars, by crossed cheque or electronic transfer, and it goes to the relative's NRO account, never NRE.
[411] Relative here means the Companies Act list: spouse, parents, children, son's wife, daughter's husband, brothers and sisters, and HUF members.
[422] Money I bring back frees up the limit again. Does it?
[429] No. What's sent is counted. Bring it back, and the jar stays used for that year.
[435] What's barred even inside the limit? Margin money or margin calls to exchanges abroad, forex trading abroad, and Schedule one items.
[448] Also barred: buying Indian companies' FCCBs in the overseas secondary market, capital remittances to countries the Financial Action Task Force, FATF, calls non-co-operative, and anything to persons on terror lists.
[463] And above two lakh fifty thousand? Three cases go higher, without RBI: medical treatment, studies, and emigration.
[471] The bank releases on an estimate: from the hospital, or the university. For emigration, only what the new country asks for, plus incidental expenses there; never extra money to earn immigration points. Falls sick while abroad? The bank can still release.
[480] Up to two lakh fifty thousand dollars, no estimate is needed. Above it, the estimate does the work. December twenty twenty-five asked about a resident needing three lakh fifteen thousand dollars for surgery in the US, on a doctor's estimate: the bank can release it all, without RBI.
[498] Any other purpose above the limit needs RBI.
[501] Credit card spends while she visits him abroad? They don't count against her jar. Her debit or forex card does.
[509] The jar, tested. One. The LRS limit, per person per year?
[516] Two lakh fifty thousand dollars. Two, a big hospital bill. Surgery abroad estimated at three lakh dollars. Can her bank release it without RBI?
[531] Yes, on the hospital's estimate. Medical is one of the three. Hold that line again: one jar of two lakh fifty thousand dollars a year, refills never count.
## Chapter 3 · How: the counter rules
[542] Who may use it, and how. First: can a partnership firm use LRS?
[550] No. Only individuals. Now, at the counter. What does the bank ask Mrs Lakshmi for first?
[561] Her PAN. Every LRS remittance needs PAN, whatever the amount.
[566] Old books say: no PAN up to twenty-five thousand dollars. That was before twenty eighteen. Today, always.
[573] Then Form A-two: purpose, a declaration that the money is hers, and not for a banned purpose. Paper or online.
[583] She uses one designated branch for her LRS remittances. For capital ones, like shares, the bank wants a year's relationship.
[591] Can her bank lend her the money to send?
[598] It depends on the lane. For capital uses, like US shares, no bank credit at all. For current ones, like fees, a loan is fine.
[607] A short fact question may simply say: banks cannot give credit for LRS remittances. That's the capital-use bar; an education loan for fees stays allowed.
[618] And family? Each member has a jar. They can club them, add jars together: Mrs Lakshmi and her husband, for his fees.
[627] For a capital use, like a joint account abroad, only co-owners can club.
[634] The paperwork, tested. One. A remittance of five hundred dollars: is PAN needed?
[641] Yes: every LRS remittance. Two, a loan offer. Her bank offers a loan for her to buy US shares under LRS. Allowed?
[654] No. No credit for capital account remittances. Hold one simple rule here: PAN always, Form A-two, no loans for capital.
## Chapter 4 · TCS: tax collected at the counter
[664] Now the tax at the counter. First: money brought back, does it refill the jar?
[673] No. Now a second law: the income-tax law. When she sends money, the bank may collect tax at source, TCS.
[682] TCS feels like a fee she loses. It isn't. It's an advance on her income tax; it comes back as credit.
[690] The meter starts only after ten lakh rupees in the year. That's the tax law's line, not FEMA's dollar limit.
[698] All her remittances in the year add up, from April, whatever the purpose. The one that crosses the line pays its own rate above it.
[706] Above ten lakh, the rate depends on purpose. For education or medical treatment, two per cent.
[712] For everything else, gifts, travel, investment, twenty per cent. And if the fees come from a bank education loan? Nil. Keep one short line on the board: ten lakh free, then two for study or health, twenty for the rest, nil on a loan; tour packages are the odd one out.
[731] And this TCS is only on LRS, so only on individuals. A company paying for imports? Not this TCS.
[743] A tour package bought from a tour operator is separate: two per cent from the first rupee, collected by the tour operator.
[750] No PAN? The rate becomes twice the normal rate or five per cent, whichever is higher, capped at twenty per cent. So two per cent becomes five, and twenty stays twenty. In practice, an LRS remittance can't go without PAN anyway.
[765] And no double collection: if the tour operator has already collected on the package, the bank does not collect on that amount again.
[773] Careful with dates. TCS came up in June twenty twenty-five and December twenty twenty-six and old and new rates can both sit in the options. In twenty twenty-five to twenty-six, education or medical from own funds was five per cent above ten lakh. Until March twenty twenty-five, the line was seven lakh, and loan-funded education paid half a per cent above it. And for other purposes, five per cent became twenty from the first of October twenty twenty-three. Papers called it the twenty twenty-three amendment.
[797] In that same year, twenty twenty-five to twenty-six, a tour package was five per cent up to ten lakh and twenty per cent above. From April twenty twenty-six, education or medical dropped to two per cent above ten lakh, and a tour package to a flat two per cent.
[813] One more trap. When the remittance is in dollars with a two-way quote, convert to rupees first, then compare with ten lakh. Money is going out, so the bank sells dollars: use the higher, selling rate.
[827] So answer by the year the question names. If none, use today's rates.
[832] Back to Mrs Lakshmi. Ten lakh in total: six fees, three rent, one gift. What is the TCS?
[844] Nil. Ten lakh doesn't exceed ten lakh. The meter hasn't started.
[849] Now suppose instead she sends fifteen lakh this year, all for fees, from her savings. What is the TCS?
[862] Only the five lakh above the line is taxed, at two per cent: ten thousand rupees.
[868] Your turn. Same fifteen lakh, but as a gift to her son. What is the TCS?
[880] One lakh rupees. Five lakh above the line, at twenty per cent.
[884] If you got three lakh, that's twenty per cent of the full fifteen. The first ten lakh is free.
[890] The chart, tested. One. TCS on fees paid from a bank education loan?
[899] Nil. Two, two lines that get mixed up. Is the ten lakh rupee line the same as the LRS limit?
[910] No. Ten lakh is the tax line; the dollar limit is FEMA's. And TCS is tax credit, not a loss.
## Close
[918] Back to our opening. Can she send all ten lakh, gift included?
[927] Yes, all of it. Gifts can go to anyone abroad, within her jar. And at ten lakh, no TCS.
[933] Now a three-step case in today's style, where you work out every figure yourself. The year is twenty twenty-six to twenty-seven. Mr Rao, a resident with PAN on file, comes to South Bank's forex branch. Dollar-rupee is eighty-four point four zero, eighty-four point five zero.
[952] Step one. In June, he sends ten thousand dollars from his savings for his daughter's tuition abroad. Which side of the counter are you on, what is the rupee value, and what is the TCS?
[972] Money is going out, so you sell dollars at the higher rate, eighty-four fifty. Ten thousand, times eighty-four point five: eight lakh forty-five thousand rupees. Under ten lakh, so TCS is nil.
[986] Step two. In September, he sends another ten thousand dollars from savings, a gift to his brother in Singapore, at the same quote. Pause if you need a moment on your calculator: what is the TCS on this gift?
[1009] Again eight lakh forty-five thousand. The year's total: eight lakh forty-five thousand plus eight lakh forty-five thousand, sixteen lakh ninety thousand. Minus ten lakh: six lakh ninety thousand above the line. A gift is an other purpose, at twenty per cent: one lakh thirty-eight thousand rupees.
[1029] Step three. In January, his daughter needs five thousand dollars more for tuition, paid from a bank education loan, and Mr Rao buys a four lakh rupee overseas tour package from a tour operator. What is the TCS on each?
[1051] On the loan-funded tuition, nil. On the tour package, two per cent from the first rupee: two per cent of four lakh is eight thousand rupees, collected by the tour operator.
[1062] Now the past-exam round: six, in mixed forms.
[1066] One, a branch scenario. An NRI visiting Pune asks your branch to send fifty thousand dollars from his NRE account to Europe under LRS. Allow it?
[1080] No. LRS is only for resident individuals.
[1084] Two, a not-correct question. A resident's rupee gift to an NRI relative: one, it counts within the donor's two lakh fifty thousand dollars; two, it goes by crossed cheque or electronic transfer; three, it is credited to the NRE account. Which is not correct?
[1107] Three. It goes to the NRO account.
[1110] Three, which is correct? One: buying a flat in London is a current account deal. Two: travel to Bhutan is allowed within the LRS limit. Three: lottery tickets and call-back phone services are on Schedule one.
[1129] Only three. A flat abroad is capital account, and travel to Nepal or Bhutan gets no foreign exchange at all.
[1137] Four, a short case. A resident emigrating to Canada asks for three lakh dollars more than Canada prescribes, to buy land there and earn immigration points. Can the bank release it?
[1153] No. Only what the country of emigration prescribes, plus incidental expenses there; never money to earn immigration points.
[1161] Five, no options. Two parents and one minor child, no remittances yet this year. Their combined LRS limit, in dollars?
[1175] Seven lakh fifty thousand dollars. Three residents, the minor included, each two lakh fifty thousand.
[1181] Six, no options. A resident sent one lakh ninety thousand dollars this year for foreign shares, then sold them and brought sixty thousand back. How much limit is left?
[1202] Sixty thousand dollars. Money brought back doesn't refill the jar: two lakh fifty thousand minus one lakh ninety thousand.
[1209] And three quick ones of our own. One. Buying shares abroad: which lane?
[1217] Capital. Two. Schedule two: what's needed?
[1223] A ministry's approval. Three. Her only remittance this year: fifteen lakh for medical treatment, own funds. TCS?
[1236] Ten thousand: two per cent of five lakh. Now trace the whole scheme yourself. First node: two lanes?
[1247] Capital changes assets abroad, current is the rest; one bans, two needs a ministry, three is for individuals. Second node: LRS?
[1260] Two lakh fifty thousand dollars a year, refills never count; individuals only; medical, studies, emigration can go higher. Third node: counter rules?
[1274] PAN always, Form A-two, no loans for capital; one branch; family can club. Fourth node: TCS?
[1286] Above ten lakh: two per cent for education and medical, twenty per cent for the rest, nil on a loan; credit, not cost. That's the full scheme.
[1296] Homework. This year she sends six lakh for fees in May, then an eight lakh gift in August: add up first and work out the TCS on the gift.
[1306] Next class, her son wants to buy shares abroad and borrow from his mother, and we see what FEMA says.
[1313] That's money out of India, by the rules. Switch off, rest up; the jar will still be there tomorrow, and so will the next OfficerOS class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
