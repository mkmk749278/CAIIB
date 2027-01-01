# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D02 · 2027-01-01 21:09 IST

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
 "id": "D02",
 "title": "When a loan turns NPA: SMA, rules & ageing",
 "line": "Classify any loan, date SMA and NPA flags, and apply income rules.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "From missed payment to NPA", "arms": [ [ "90-day & income", [ "Overdue > 90 days; borrower-wise", "NPA income on cash basis only", "SNFA: no old interest from 1 Oct 2026" ] ], [ "SMA & CRILC", [ "Count exact 30-day blocks at day-end", "CC/OD skips SMA-0; starts at SMA-1", "CRILC ≥ ₹5 crore monthly & Fridays" ] ], [ "Special cases", [ "Short crop 2 seasons; long crop 1", "CC out of order: 3 daily tests", "Card > 90 days; full arrears for upgrade" ] ], [ "Ageing & erosion", [ "Sub-standard ≤ 12m, then D1, D2, D3", "< 50% security → Doubtful; < 10% loan → Loss", "ECL starts 1 April 2027" ] ] ] }
    }
   ]
  },
  {
   "t": "90-day & borrower-wise rule",
   "at": 123,
   "b": [
    { "p": "Following the **Narasimham Committee (1991)** (replacing the 8-grade Health Code), bad loans follow **record of recovery**, never security or guarantor wealth. An **NPA** (Non-Performing Asset, including leased assets) stops generating income."
    },
    { "p": "Term loans, discounted bills, and unpaid derivative receivables turn NPA when principal or interest stays overdue **> 90 days** from due date (under a sanctioned moratorium, interest falls due when moratorium ends). Classification is **borrower-wise**: all loans and bonds of that borrower turn NPA."
    },
    { "trap": "There is no old quarter-end test anymore; count overdue days straight from the due date."
    }
   ]
  },
  {
   "t": "Exemptions & guarantees",
   "at": 219,
   "b": [
    { "head": [ "Facility / Case", "Rule" ], "row": [ [ "Bills discounted under LC", "Facility-wise if issuing bank assures payment" ], [ "Village societies (re-lending)", "Facility-wise (not borrower-wise)" ], [ "Loans vs TD, NSC, KVP, LIC", "Exempt from NPA if adequate margin exists" ], [ "Central Govt guarantee", "Out of NPA until Govt refuses; State guarantee = normal 90 days" ], [ "Consortium loans", "Each bank goes by money it actually received" ] ]
    },
    { "trap": "Loans against **gold ornaments** or **Government bonds** are **not** exempt, even with full margin."
    }
   ]
  },
  {
   "t": "Income recognition & SNFA",
   "at": 293,
   "b": [
    { "p": "Standard loans book interest on **accrual**; NPAs (and Central Govt-guaranteed loans past 90 days) book interest only on **cash receipt**. On turning NPA, reverse **all** booked uncollected interest (not just last year’s) and fees; exception: capitalised moratorium interest need not be reversed."
    },
    { "p": "Note future NPA interest in a **Memorandum account** (outside income and advances). Paying interest via a fresh loan (**evergreening**) never counts."
    },
    { "key": "From 1 Oct 2026, SNFA (land/building taken in settlement): cannot book old unpaid interest; reverse earlier booked interest by 30 Sep 2027; cash goes to other income."
    }
   ]
  },
  {
   "t": "SMA buckets & day-end count",
   "at": 454,
   "b": [
    { "p": "Special Mention Account (**SMA**) flags trigger automatically at **day-end** for all loan sizes (except crop-season farm loans). Count exact 30-day blocks, never calendar months."
    },
    { "head": [ "Bucket", "Term loan", "CC / OD" ], "row": [ [ "SMA-0", "Up to 30 days", "None (skipped)" ], [ "SMA-1", "31 to 60 days", "> 30 days above limit/DP" ], [ "SMA-2", "61 to 90 days", "> 60 days above limit/DP" ] ]
    },
    { "p": "Example (due 31 Mar): SMA-1 on **30 Apr** (30d), SMA-2 on **30 May** (60d), NPA on **29 Jun** (90d)."
    },
    { "trap": "Adding 3 calendar months gives 30 June (91 days), which is 1 day late."
    }
   ]
  },
  {
   "t": "CRILC reporting rules",
   "at": 599,
   "b": [
    { "p": "**CRILC** (Central Repository of Information on Large Credits) is RBI’s shared database of large borrowers."
    },
    { "head": [ "Report", "Threshold & timing" ], "row": [ [ "Monthly SMA report", "Every borrower with ≥ ₹5 crore total exposure" ], [ "Weekly default report", "Every Friday (or preceding working day if holiday)" ] ]
    },
    { "trap": "A ₹3 crore loan is still SMA-2 in the bank’s books; only CRILC reporting starts at ₹5 crore."
    }
   ]
  },
  {
   "t": "Farm loans: crop-season clock",
   "at": 676,
   "b": [
    { "p": "A crop season (time up to harvest) is fixed by **SLBC** (State Level Bankers’ Committee). Count from the **harvest due date**, never from the loan date."
    },
    { "sides": [ [ "Season ≤ 1 year (e.g. paddy)", "Short-duration crop", "NPA after **2 crop seasons** overdue (due 1 Jun 2024 → NPA 1 Jun 2026)." ], [ "Season > 1 year (e.g. sugarcane)", "Long-duration crop", "NPA after **1 crop season** overdue (e.g. 18 months after due date)." ] ]
    },
    { "key": "Applies to individual farmers, SHGs, JLGs, and corporate/FPO farmers up to ₹4 crore; others follow 90 days."
    }
   ]
  },
  {
   "t": "Cash credit: out of order tests",
   "at": 768,
   "b": [
    { "p": "Real ceiling = lower of limit and drawing power (**DP**). Checked at **every day-end** looking back 90 days (not balance-sheet date), for all CC/OD (even personal OD). **Out of order** if any one of 3 tests hits:"
    },
    { "head": [ "Test / Trigger", "NPA condition" ], "row": [ [ "Test 1: Excess", "Balance continuously above limit/DP for 90 days" ], [ "Test 2: No credits", "Zero credits for 90 consecutive days" ], [ "Test 3: Low credits", "90-day credits < interest debited in those 90 days" ], [ "Stock statement", "> 3 months old = irregular; 90 days on it → NPA" ], [ "Unreviewed limit", "Annual or ad hoc limit unreviewed > 180 days → NPA" ] ]
    },
    { "key": "A brief temporary excess or short delay alone does not make an account NPA."
    }
   ]
  },
  {
   "t": "Credit cards & NPA upgrades",
   "at": 876,
   "b": [
    { "p": "**Credit card**: turns NPA if minimum amount due stays unpaid **> 90 days** from due date. Bureau reporting and late fees wait until **> 3 days** overdue, but the 90-day clock still starts on the due date."
    },
    { "p": "**Upgrade to standard**: borrower must clear **all** overdue interest and principal across **every** facility. Once every rupee is paid, upgrade is **immediate** (no waiting period)."
    },
    { "trap": "Partial payment or a technical write-off never upgrades the remaining balance."
    }
   ]
  },
  {
   "t": "NPA ageing, erosion & ECL",
   "at": 1017,
   "b": [
    { "p": "Shelves: **Sub-standard** (≤ 12 months NPA), **Doubtful** (D1 ≤ 1 yr, D2 1 to 3 yrs, D3 > 3 yrs), **Loss** (loss identified, not written off). **ECL** (Expected Credit Loss, issued 27 Apr 2026) starts **1 April 2027** (3 stages: healthy, > 30d risk up, NPA)."
    },
    { "calc": { "t": "Security erosion: ₹100L NPA, last assessed ₹80L, now ₹35L", "keys": [ "35", "÷", "80", "=" ], "a": "0.4375 (43.75%)", "note": "< 50% of last assessed → straight to Doubtful. If ₹4L on ₹50L loan (8% < 10%) → straight to Loss." }
    },
    { "trap": "Check the denominator: **50%** divides by last assessed value; **10%** divides by loan outstanding."
    }
   ]
  },
  {
   "t": "Worked case: Guntur branch",
   "at": 1260,
   "b": [
    { "p": "Review date: 31 Dec 2026. Three accounts at South Bank:"
    },
    { "steps": [ [ "₹4 cr term loan (due 30 Jun)", "SMA-1 **30 Jul**, SMA-2 **29 Aug**, NPA **28 Sep** (Jul/Aug have 31d). Under ₹5 cr, so no CRILC unless total exposure ≥ ₹5 cr." ], [ "Trader CC (DP ₹35L, bal ₹32L)", "90d interest ₹96,000 vs credits ₹78,000 (shortfall ₹18,000) → **NPA** (test 3)." ], [ "Same trader’s other facilities", "Regular ₹15L car loan turns **NPA** (borrower-wise); ₹25L LC-backed bill (issuing bank assured) stays **standard**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1392,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Fill in the blank: SMA-2 runs from day ___ to day 90.", "Three statements: (1) LC bills stay standard if any reputable bank confirms them; (2) Central Govt guarantee delays NPA until refused, but income is cash-only past 90d; (3) in a consortium, if lead bank withholds a member’s share, that member marks NPA. Which are true?", "Odd one out (judged facility-wise, not borrower-wise): car loan, village society farm re-lending loan, gold loan, or cash credit?", "A project loan has an 18-month interest moratorium with capitalised interest. When does interest fall due, and is capitalised interest reversed if it later turns NPA?", "An NPA owes ₹12L principal + ₹3L interest, pays ₹10L, and ₹5L is technically written off. Can it upgrade? And can a bank book ₹2L old unpaid interest when taking over an SNFA?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1392,
   "b": [
    { "ask": [ "**61.** SMA-1 is 31 to 60; SMA-2 starts on day 61.", "**2 and 3 only.** LC shelter requires the **issuing bank’s** assurance, not any bank’s.", "**Village society loan.** Loans to village societies for re-lending to farmers are classified facility-wise.", "**When the moratorium ends; no.** Capitalised moratorium interest is not reversed on turning NPA.", "**No to both.** Upgrade needs all arrears paid (write-off does not count); from 1 Oct 2026, old unpaid interest is never booked on SNFA takeover." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1542,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "NPA basis & classification level?", "Record of recovery; borrower-wise" ], [ "Exempt vs non-exempt collaterals?", "TD/NSC/KVP/LIC exempt; gold & G-secs NOT" ], [ "SMA-0 for cash credit / OD?", "None; starts at SMA-1 (> 30 days)" ], [ "CRILC threshold & weekly day?", "≥ ₹5 crore; every Friday" ], [ "Short vs long crop NPA seasons?", "Short: 2 seasons; Long: 1 season" ], [ "Stock statement & unreviewed limit?", "Stock > 3m (+90d); unreviewed > 180d" ], [ "Security erosion jump thresholds?", "< 50% assessed → Doubtful; < 10% loan → Loss" ], [ "SNFA effective date & reversal?", "1 Oct 2026; reverse prior interest by 30 Sep 2027" ], [ "ECL effective date?", "1 April 2027 (after 31 Dec 2026 cut-off)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[1] Thirty-first March, year-end at South Bank's Guntur branch. Officer Prakash lays three unpaid files in front of Divya and Sahana: farmer Subba Rao's sugarcane loan unpaid for seven months, Krishna Hardware's cash credit above drawing power for one hundred one days, and Mr. Ravi's credit card unpaid one hundred six days past due. Which of these three are non-performing assets?
[32] Keep your count; Sahana guessed all three and Prakash said two, and we settle it in chapter three. First, a quick warm-up from last class on transfer pricing: deposit at six per cent, loan at nine point eight, three-year transfer price seven, five-year seven point five. Pause if you want to jot it down: what are your three slices?
[62] Deposit side keeps seven minus six, one per cent. Lending side keeps nine point eight minus seven point five, two point three per cent.
[70] Treasury keeps seven point five minus seven, half a per cent. Together three point eight: exactly nine point eight minus six.
[79] But that two point three per cent comes only if the borrower pays.
[83] Today we put exact dates on when a missed instalment makes a loan an SMA, a special mention account, and then an NPA, a non-performing asset.
[94] The exact day a loan changes its shelf, and the exact day its interest stops counting: that is today's work.
[102] Easy check to warm up. A term loan's EMI, equated monthly instalment, is sixty days overdue. Is it already a non-performing asset?
[114] No. A term loan turns NPA only after more than ninety days overdue. At sixty it is still standard, a healthy loan, but flagged.
## Chapter 1 · The ninety-day idea, income recognition, and SNFA
[123] Why objective rules matter: in nineteen ninety-one, the Narasimham Committee said bad loans must be judged by repayment record, not by a manager's feeling.
[134] Before that, banks graded loans by a Health Code of eight grades, set by judgement.
[140] So in exam words: an NPA, a non-performing asset, is an asset, including a leased asset, that has stopped earning income for the bank.
[149] Sahana asks what overdue means. Divya: not paid on the due date the bank fixed. One rupee short, one day late, the clock starts.
[159] Term loans, and bills the bank has discounted, turn NPA when principal or interest stays overdue for more than ninety days.
[167] One case needs care: a project loan with a sanctioned moratorium, or gestation period, on interest. The interest falls due only when that period ends, so it cannot be overdue before then. This was asked in December twenty twenty-four.
[182] Watch one old-book trap: some books still say NPA if a quarter's interest stays unpaid ninety days from the quarter end. Today's rule has no quarter test; it counts overdue days from the due date.
[196] Your branch instinct says a rich guarantor keeps a loan safe. The rule ignores him.
[202] Only the record of recovery counts: what was actually repaid. Security and the borrower's wealth do not.
[210] And it is borrower-wise. If one loan turns NPA, every loan to that borrower, and any bonds of his the bank holds, turn NPA.
[219] A few narrow exceptions stand alone: bills discounted under a letter of credit, loans to village societies for re-lending to farmers, and Central Government-guaranteed loans.
[230] The letter of credit shelter has a condition: payment must be assured by the bank that issued the letter of credit. If that bank does not pay and the borrower does not make good at once, the bill turns NPA too. December twenty twenty-four asked exactly when this shelter holds.
[248] Also loans against term deposits, National Savings Certificates, Kisan Vikas Patras and Life Insurance Corporation policies, with enough margin.
[257] Margin means the security is worth more than the loan, so the bank simply cashes it.
[262] Two traps here. Loans against gold ornaments or Government bonds are not exempt, even with full margin.
[269] A Central Government guarantee keeps a loan out of NPA until the Government refuses to pay when called. A State guarantee follows the normal ninety days.
[279] When several banks lend together, a consortium, each goes by the money it actually received. If the lead bank collects the borrower's money but holds back another bank's share, that other bank marks the loan NPA in its own books.
[293] Now income. On a standard loan, interest is booked as it falls due, called accrual. On an NPA, only when cash actually arrives.
[303] But past ninety days overdue, even that guaranteed loan earns interest only in cash. The guarantee shelters the shelf, not the income.
[312] The day a loan turns NPA, interest booked earlier but never received is taken back out of the profit and loss account.
[320] Further interest is only noted in a side register, the Memorandum account. It never enters income or the advances total.
[328] Older books reverse only last year's interest. Today's rule: every rupee booked and never received.
[334] Uncollected fees and commission go back out the same way. One exception: interest capitalised during a sanctioned moratorium need not be reversed.
[343] And interest paid with a fresh loan from the same bank does not count. That is evergreening, keeping a dead loan looking alive.
[352] From first October twenty twenty-six, one new term: SNFA, a specified non-financial asset.
[360] It means land or a building the bank takes over to settle a borrower's dues.
[365] The bank cannot book the old unpaid interest when it takes one over. Any booked earlier is reversed by thirtieth September twenty twenty-seven.
[374] Money actually received from it goes to other income, in the year it arrives.
[381] Before Prakash opens the next file, two for you. A borrower's housing loan is standard; his car loan is NPA. What is the status of both?
[394] Both NPA. Classification goes borrower by borrower, not loan by loan.
[400] Next: a loan against gold ornaments is ninety-five days overdue, with plenty of margin. Is it safe from NPA?
[411] No. Gold is not on the list; only deposits, those certificates and insurance policies are.
[417] And a forward or another derivative? If the customer owes the bank money on it and doesn't pay for ninety days after the due date, that is an NPA too. A paper offered two months. Two months is not enough.
[431] So the repayment record decides, the borrower is classified as a whole, and an NPA's interest counts only when the cash arrives.
## Chapter 2 · SMA, the day-end rule, and CRILC
[440] Prakash's next worry is loans not yet at ninety days. First: where does an NPA's unpaid interest go?
[450] The Memorandum account, outside income and the advances total.
[454] Before ninety days comes an early flag. SMA, special mention account, means watch this one; it starts the day a payment is missed.
[463] For a term loan: SMA zero is up to thirty days; SMA one, over thirty up to sixty; SMA two, over sixty up to ninety.
[474] These buckets have been asked again and again, right up to the latest papers.
[478] Once it was a fill-in-the-blank with no options, so know the exact first day of each bucket, not just the range.
[485] Now a cash credit, or an overdraft, which lets a current account go below zero. Does it have an SMA zero?
[495] No. SMA one starts when the balance stays above the lower of limit and drawing power for over thirty days.
[502] SMA covers every loan of every size, retail too. Only crop-season farm loans stay outside.
[510] The flag is set in the bank's automatic day-end run, and dated that calendar day.
[515] Let us count RBI's own example. An EMI due thirty-first March stays unpaid at day-end.
[521] Count exact days, thirty at a time, never calendar months.
[525] April has thirty days. At day-end on thirtieth April, thirty full days of being overdue are complete: SMA one.
[534] Thirty plus thirty is sixty. May has thirty-one days, so day-end on thirtieth May makes it SMA two.
[543] Sixty plus thirty is ninety. One day left in May, plus twenty-nine in June: when the bank closes on the twenty-ninth of June, the ninety days are full, and the account is NPA. That is how RBI itself counts, day-end by day-end.
[560] Add three months and you get thirtieth June. That is ninety-one days: one day late, and the wrong option.
[568] Your turn. An EMI due thirtieth June stays unpaid, and July has thirty-one days. Which date is SMA one?
[591] Thirtieth July. Thirty exact days from thirtieth June end at day-end on thirtieth July.
[599] Large borrowers get one more watch. CRILC, the Central Repository of Information on Large Credits, is RBI's shared database of big borrowers.
[609] Banks report every borrower with five crore rupees or more of exposure, with its SMA status, monthly.
[616] And every Friday, a weekly report of defaults.
[619] Sahana tests herself. A three-crore loan is SMA two. Does it go to CRILC?
[629] No. It is still SMA two in the bank's own books; only the CRILC report starts at five crore.
[636] And a cash credit has stayed above its drawing power for twenty days. Which flag?
[644] None yet. A cash credit has no SMA zero, so SMA one waits for more than thirty days.
[651] So for SMA: flags trigger at day-end by exact days, cash credit skips SMA zero, and exposures of five crore and up go to CRILC.
## Chapter 3 · Special cases: crops, OD/CC, working capital, credit cards, and upgrades
[661] Back in Guntur. Quickly first: which weekday does the weekly CRILC default report go?
[672] Friday, or the working day before if Friday is a holiday.
[676] Prakash opens the first file. Subba Rao's sugarcane loan, unpaid seven months.
[682] Count ninety days here and you mark a healthy farmer as a defaulter.
[686] Farm loans run on the farmer's calendar. A crop season is the time up to harvest, fixed by the SLBC, the State Level Bankers' Committee.
[695] Short-duration crops, season up to one year, like paddy: NPA after two crop seasons overdue.
[702] Crop seasons keep coming up. One paper gave dates: a paddy loan given on first June twenty twenty-three, falling due at harvest on first June twenty twenty-four.
[713] With the one-year season that paper set, two seasons overdue after that is first June twenty twenty-six: NPA thirty-six months after the loan was given. Count from the due date, never from the day of the loan.
[726] Long-duration crops, season over one year, like sugarcane: NPA after one crop season overdue.
[734] Sugarcane's season here is eighteen months. Unpaid seven months, Subba Rao's loan is still standard.
[741] Seven months before thirty-first March was thirty-first August. Count one full long-duration crop season after that due date: it turns NPA only if still unpaid eighteen months after thirty-first August.
[754] This crop calendar covers individual farmers, their self-help groups and joint liability groups, plus company or producer-organisation farmers up to four crore rupees.
[765] Every other farm loan follows the normal ninety days.
[768] Next, Krishna Hardware's cash credit, a running account the shop draws and repays daily. The limit is the ceiling the bank sanctioned.
[776] Drawing power is what it may actually draw today: its stock's value minus a safety margin. The lower of the two is the real ceiling.
[785] The official word for a bad cash credit is out of order. Any one of three things is enough.
[791] Test one: the balance stays above the lower of limit and drawing power, without a break, for ninety days.
[798] Krishna Hardware sat at nineteen lakh against drawing power of eighteen, for one hundred one days. Test one fails: NPA.
[806] "Under the limit, so it's fine," says Sahana. Tests two and three say otherwise.
[812] Test two: the balance is within the ceiling, but no money at all comes in for ninety days in a row.
[818] Test three: money comes in, but over the last ninety days, counting today, it is less than the interest charged.
[825] Another old-book line: "out of order is checked on the balance-sheet date". Today it is checked at every day-end, looking back ninety days.
[834] This applies to every overdraft, even a personal one.
[838] Drawing power comes from the stock statement, the borrower's monthly list of stock. Over three months old, and drawings on it are irregular.
[846] If drawings on such an old statement go on for ninety days in a row, the account is NPA, even if the business thrives.
[854] But a short slip alone, a brief excess, a late statement, a renewal a few days overdue, does not make it NPA.
[863] Every limit is reviewed each year, and a temporary extra, called an ad hoc limit, is reviewed too.
[869] Do it within three months of the due date. Left unreviewed for one hundred eighty days, the account is NPA.
[876] Mr. Ravi's card. His statement shows a minimum amount due, the least he must pay. Unpaid ninety days after the due date: NPA.
[886] This card rule was asked in shift after shift of one exam, and has come back since.
[891] Reporting him late to the credit bureaus, or charging a late fee, must wait until he is more than three days overdue.
[898] Credit bureaus keep everyone's loan record. Still, the ninety days count from the due date itself.
[904] So Prakash was right: two. Krishna Hardware and Mr. Ravi are NPAs on thirty-first March; Subba Rao's cane loan is still standard.
[916] To climb back to standard, an NPA must clear all overdue interest and principal, on every loan the borrower has.
[924] Once every rupee of arrears is paid, the upgrade is at once; there is no waiting period. A partial or technical write-off never makes the rest standard.
[934] Restructured loans, whose repayment terms were changed, upgrade by different rules, in a later class.
[940] Three for you. A cash credit is under its limit, but ninety days of credits cover only half the interest. What is its status?
[952] NPA, by test three, even though it is under the limit.
[956] Next: an ad hoc limit sanctioned on first October is still unreviewed on tenth April. What is its status?
[966] NPA. First October to tenth April is one hundred ninety-one days, past one hundred eighty, with no review.
[974] Last one: an NPA borrower pays all overdue interest but leaves one principal instalment unpaid. Is it back to standard?
[985] No. Every overdue rupee, on every loan, must be cleared first.
[990] To sum up the special cases: farm loans count crop seasons, cash credit has three out-of-order tests, unreviewed limits turn NPA at one hundred eighty days, and only full payment of all arrears upgrades an account.
## Chapter 4 · NPA classes, security erosion, and ECL coming
[1004] Bad loans also grow older. First: how old can a stock statement be before drawing power turns irregular?
[1016] Three months.
[1017] An NPA grows older through three shelves: sub-standard, doubtful, and loss.
[1022] Sub-standard means it has been an NPA for twelve months or less.
[1027] After twelve months in sub-standard, it is doubtful, in three bands: D-one, up to one year as doubtful; D-two, one to three; D-three, beyond.
[1038] Dates, as the exam asks them. A loan turned NPA on thirty-first March twenty twenty-five. On thirty-first December that year, which shelf?
[1053] Nine months as an NPA, under twelve: sub-standard. It stays sub-standard up to thirty-first March twenty twenty-six, then becomes doubtful.
[1063] On thirtieth April twenty twenty-six, it is doubtful, D-one.
[1068] Loss means the bank, its auditors or RBI have found a loss not yet fully written off.
[1074] An NPA normally walks down one step at a time. If its security collapses, it jumps steps. Only an NPA jumps.
[1082] Realisable value is what the security would fetch if sold now. Below half its last assessed value, the NPA goes straight to doubtful.
[1092] If it is below ten per cent of the loan outstanding, the security is ignored: straight to loss.
[1098] Quick sum: a sub-standard NPA of one hundred lakh. Its security was last assessed at eighty lakh; a fresh valuation says thirty-five lakh.
[1108] Press thirty-five divided by eighty equals: zero point four three seven five. That is forty-three point seven five per cent, below half: straight to doubtful.
[1119] Against the loan, thirty-five per cent: above ten, so not loss.
[1123] The trap is the bottom number. Fifty per cent divides by the last assessed value; ten per cent divides by the loan.
[1131] Your turn: a sub-standard NPA of fifty lakh, security last assessed at forty lakh, now worth four lakh. Doubtful or loss?
[1155] Press four divided by fifty equals: zero point zero eight. Eight per cent of the loan, under ten: straight to loss.
[1163] One more rule is already issued and coming soon. RBI's Expected Credit Loss Directions, ECL, were issued on twenty-seventh April twenty twenty-six; they start on first April twenty twenty-seven.
[1176] ECL sorts loans into three stages: healthy; risk gone up, presumed once past thirty days overdue; and NPAs. The NPA rules stay.
[1187] Two to close the chapter. An NPA is fourteen months old, security intact. Which shelf?
[1196] Doubtful, D-one: past twelve months in sub-standard, first year as doubtful.
[1202] And on what date do RBI's Expected Credit Loss Directions take effect?
[1209] First April twenty twenty-seven. That is after your cut-off, thirty-first December twenty twenty-six, so a May or June paper still wants today's classification.
[1220] Keep the ageing rules straight: twelve months sub-standard before doubtful, severe security erosion skips steps, and Expected Credit Loss starts on first April twenty twenty-seven.
## Close
[1232] Mixed check: a paddy loan one season overdue; a card unpaid ninety-five days; an NPA whose security is worth seven per cent of the loan. Classify all three.
[1250] Paddy is standard: it needs two seasons. The card is NPA. And security under ten per cent sends that NPA straight to loss.
[1260] Now a full case, with no options, the way June twenty twenty-six set two of them. South Bank's Guntur branch, review date thirty-first December twenty twenty-six.
[1271] Account one: a four-crore term loan with an instalment due on thirtieth June twenty twenty-six, still unpaid. Remember July and August both have thirty-one days. Give the SMA one, SMA two, and NPA dates, and say whether it goes to CRILC.
[1304] SMA one on thirtieth July, SMA two on twenty-ninth August, NPA on twenty-eighth September. Count thirty, sixty, and ninety days from the due date. And four crore is under the five-crore CRILC line, so it is not reported there, unless the borrower owes the bank five crore or more in all.
[1325] Account two: a trader's cash credit, limit forty lakh, drawing power thirty-five lakh, balance steady at thirty-two lakh. In the ninety days to thirty-first December, interest debited is ninety-six thousand and credits total seventy-eight thousand. What is its status?
[1350] NPA. Ninety-six thousand minus seventy-eight thousand leaves an eighteen-thousand shortfall: the credits do not cover the interest, so the account is out of order, even though the balance stays under both ceilings.
[1364] Account three: the same trader also has a regular fifteen-lakh car loan and a twenty-five-lakh bill discounted under a letter of credit, payment assured by the issuing bank. Which turns NPA?
[1383] The car loan turns NPA with him, borrower-wise. The bill under the letter of credit stays standard, because its issuing bank has assured payment.
[1392] Five quick ones in exam forms before the map.
[1395] One, fill the blank: SMA two runs from day blank to day ninety.
[1405] Sixty-one.
[1406] Two, three statements. One: bills under a letter of credit stay out of NPA if any reputable bank confirms them. Two: a Central Government guarantee delays the NPA label until the guarantee is refused, but income is still booked only when received. Three: in a consortium, if the bank receiving the money holds back a member's share, that member marks the account NPA. Which are true?
[1443] Two and three. For bills, it is the issuing bank's assurance that counts, not any bank's confirmation.
[1450] Three, the odd one out: which one is judged loan by loan, not borrower-wise: a car loan, a loan to a village society for re-lending to farmers, a gold loan, or a cash credit?
[1468] The village society loan. Loans to such societies for re-lending to farmers go facility by facility.
[1475] Four: a project loan has an eighteen-month interest moratorium, with interest capitalised. When does interest first fall due, and if the loan later turns NPA, is that capitalised interest reversed?
[1493] It falls due when the moratorium ends, and the capitalised moratorium interest is not reversed.
[1499] Five, two quick checks in one: an NPA borrower owes twelve lakh principal and three lakh interest, pays ten lakh, and the bank technically writes off five. Can it be upgraded? And if the bank takes another borrower's building in settlement with two lakh of uncollected interest, can it book that two lakh as income?
[1528] No to both. The upgrade needs every rupee of arrears paid, and a write-off does not count. And from first October twenty twenty-six, old unrealised interest is never booked when a bank takes such an asset.
[1542] Sahana's year-end notes need three headings. Which three would you write?
[1551] Income recognition with SNFA; SMA with CRILC; and the NPA shelves, special cases, and the erosion jump.
[1560] You can now shelve any loan, date its flags, and say when its interest counts.
[1565] Provision rates come next class; restructured loans in the case-study class.
[1570] Before next class, write those three headings from memory, and take an instalment due thirty-first May: find its SMA one, SMA two, and NPA dates.
[1581] Next class asks what happens once Krishna Hardware turns sub-standard: how much South Bank must set aside as a provision on day one.
[1590] That is the calendar every loan lives by, from the first missed day to the loss shelf. Next class, we put rupees against every one of these loans.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
