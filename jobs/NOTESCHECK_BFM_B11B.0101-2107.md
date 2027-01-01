# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B11b · 2027-01-01 21:07 IST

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
 "id": "B11b",
 "title": "Credit risk mitigation and derivatives",
 "line": "Pass credit risk via securitisation or derivatives, and check India’s 2026 rules.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Passing credit risk on", "arms": [ [ "CRM & residual risks", [ "Transaction vs portfolio level mitigation", "Haircuts plus 8% currency mismatch", "Leaves legal, operational, liquidity, market risk" ] ], [ "Securitisation rules", [ "Bankruptcy-remote SPE slices tranches", "MRR: 5% (≤24m or RMBS), 10% (>24m/bullet)", "MHP: 3m or 6m; 20% originator cap" ] ], [ "Four derivatives", [ "CDS: credit risk only, unfunded", "TRS: credit + market risk, unfunded", "CLN: funded, double risk; CSO: spread" ] ], [ "India’s 2026 rules", [ "CDS and TRS allowed; individuals barred", "SFB, PB, LAB, RRB barred as market-makers", "Report OTC trades to CCIL in 30 min" ] ] ] }
    }
   ]
  },
  {
   "t": "Two levels and residual risks",
   "at": 63,
   "b": [
    { "sides": [ [ "Single loan", "Transaction level", "Eligible financial collateral (after haircuts + extra 8% currency mismatch), on-balance-sheet netting, or guarantees (direct, explicit, irrevocable, unconditional)." ], [ "Loan pool", "Portfolio level", "Direct loan transfers, securitisation, or credit derivatives." ] ]
    },
    { "key": "CRM cuts credit risk but leaves four Pillar 2 residual risks: **legal**, **operational**, **liquidity**, and **market** risk."
    },
    { "trap": "“Subtract the haircut from the loan exposure, or skip the 8% FX mismatch.” No. Haircuts reduce **collateral value**, never the loan."
    }
   ]
  },
  {
   "t": "Securitisation & barred loans",
   "at": 213,
   "b": [
    { "p": "The originator sells performing loans to a bankruptcy-remote **Special Purpose Entity (SPE)**, which slices cash flows into at least two tranches (senior, mezzanine, first-loss equity) and issues Asset-Backed or Mortgage-Backed Securities."
    },
    { "p": "In a **Collateralised Mortgage Obligation (CMO)**, home-loan tranches stand in a queue for principal: the first tranche is repaid first, the last waits longest."
    },
    { "key": "Barred by RBI: re-securitisation, synthetic deals, revolving lines (credit cards, cash credit), restructured loans in cooling period, residual maturity < 365 days, and bullet principal-plus-interest loans."
    }
   ]
  },
  {
   "t": "MRR, MHP and exposure limits",
   "at": 298,
   "b": [
    { "head": [ "Rule", "RBI limit" ], "row": [ [ "MRR: original maturity ≤ 24 months", "5% of book value" ], [ "MRR: > 24 months or bullet principal", "10% of book value" ], [ "MRR: RMBS (housing-loan pools)", "5% regardless of maturity (banks & NBFCs)" ], [ "Total originator exposure cap", "20% of deal exposures (interest-only strip excluded)" ], [ "Liquidity facility drawn > 90 days", "Turns NPA with 100% provision" ], [ "Minimum Holding Period (MHP)", "3 months (≤ 2 yr tenor) or 6 months (> 2 yr), from CERSAI registration" ] ]
    },
    { "trap": "“20-year RMBS or an NBFC originator needs 10% MRR.” No. RMBS is always **5%**, for banks and NBFCs alike."
    }
   ]
  },
  {
   "t": "Quick MRR sums on calculator",
   "at": 430,
   "b": [
    { "p": "Check original maturity and the RMBS exception before multiplying:"
    },
    { "calc": { "t": "₹400 cr of 36-month auto loans (> 24m -> 10%)", "keys": [ "400", "×", "10", "%", "=" ], "a": "₹40 crore" }
    },
    { "calc": { "t": "₹600 cr of 20-year housing loans as RMBS (5%)", "keys": [ "600", "×", "5", "%", "=" ], "a": "₹30 crore", "note": "Housing gets the 5% break even at 20 years." }
    }
   ]
  },
  {
   "t": "One full case: four loan pools",
   "at": 490,
   "b": [
    { "p": "Desk proposes ₹1,500 cr: Pool A ₹450 cr (30m bullet-principal), B ₹520 cr (15-yr RMBS), C ₹330 cr (18m vehicle), D ₹200 cr (credit cards)."
    },
    { "steps": [ [ "Filter barred", "Drop Pool D (revolving credit cards). Eligible total = 450 + 520 + 330 = **₹1,300 crore**." ], [ "Pool MRRs", "A: 10% × 450 = ₹45 cr · B (RMBS): 5% × 520 = ₹26 cr · C (≤24m): 5% × 330 = ₹16.5 cr. Total = **₹87.5 crore**." ], [ "Originator cap", "20% of ₹1,300 cr = **₹260 crore** maximum exposure." ], [ "Headroom", "₹260 cr − ₹87.5 cr = **₹172.5 crore** left for credit enhancement or liquidity facility." ] ]
    }
   ]
  },
  {
   "t": "Four credit derivatives",
   "at": 740,
   "b": [
    { "head": [ "Instrument", "Funded? & risk transferred" ], "row": [ [ "Credit Default Swap (CDS)", "Unfunded; bps fee; **credit risk only** (bond stays on books); physical, cash, or FIMMDA auction" ], [ "Total Return Swap (TRS)", "Unfunded; receiver gets coupons/gains, pays floating + spread, absorbs **credit + market risk**" ], [ "Credit Linked Note (CLN)", "**Funded** (bond + CDS); investor pays upfront, bears **double risk** (issuer + reference)" ], [ "Credit Spread Option (CSO)", "Pays if credit spread widens past strike, **even without default**" ] ]
    },
    { "p": "Standardised, exitable by **novation**; non-retail users need not own the bond (unlike insurance or bank guarantees)."
    },
    { "trap": "“CDS transfers market price risk or sells the bond.” No. Only **TRS** shifts market price risk; CDS keeps the bond on books."
    }
   ]
  },
  {
   "t": "India’s 2026 rules: who deals",
   "at": 966,
   "b": [
    { "p": "RBI’s Credit Derivatives Directions 2026 (updated Sept 2026) allow **both CDS and TRS** plus exchange-traded contracts."
    },
    { "head": [ "Category", "Who qualifies / limit" ], "row": [ [ "Market-makers", "Scheduled commercial banks, standalone primary dealers, upper/middle NBFCs (incl. HFCs), AIFIs" ], [ "Barred market-makers", "**Small Finance Banks, Payments Banks, Local Area Banks, Regional Rural Banks**" ], [ "Non-retail users", "NBFCs, insurers, pension/mutual funds, AIFs, FPIs, resident firms with **₹500 cr net worth** or **₹1,000 cr turnover** (any purpose)" ], [ "Retail & individuals", "Resident retail: **hedging only** on held asset. **Individuals completely barred**, even to hedge" ] ]
    },
    { "key": "Insurers, pension/mutual funds, AIFs, and FPIs may sell CDS (FPI sales capped at **5%** of India’s corporate bond stock)."
    }
   ]
  },
  {
   "t": "Eligible assets & 30-min rule",
   "at": 1075,
   "b": [
    { "sides": [ [ "Eligible reference assets", "Allowed", "Money market instruments, rated rupee corporate bonds, unrated infra SPV bonds (**callable and puttable bonds ARE eligible**)." ], [ "Strictly excluded", "Barred", "**ABS, MBS, structured or guaranteed bonds, and convertible bonds**." ] ]
    },
    { "key": "Market-makers must report all over-the-counter (OTC) credit derivative trades to **CCIL**’s trade repository within **30 minutes**."
    },
    { "trap": "“Callable bonds are excluded, or SFBs can be market-makers.” Reversed! Callable/puttable bonds are eligible; convertibles, ABS/MBS, and SFBs are barred."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1227,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "An NBFC securitises ₹740 crore of 25-year home loans as RMBS. Find minimum MRR in crore.", "A bank securitises ₹280 crore of 36-month bullet-principal loans and ₹360 crore of 15-month vehicle loans. Find total MRR.", "A corporate bond’s credit spread widens sharply with no default. Which pays: CDS or Credit Spread Option?", "A resident firm with ₹600 crore net worth wants to buy CDS without owning the bond. Allowed?", "A securitisation liquidity facility stays drawn for 95 days. What happens to it?", "Can a Small Finance Bank act as a CDS market-maker under the 2026 Directions?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1227,
   "b": [
    { "ask": [ "**₹37 crore.** RMBS always carries 5% MRR regardless of maturity, for NBFCs too: 740 × 5% = 37.", "**₹46 crore.** Bullet-principal takes 10% (₹28 cr); 15-month takes 5% (₹18 cr); 28 + 18 = ₹46 crore.", "**Credit Spread Option.** A CDS pays only on a credit event; spread widening alone is not one.", "**Yes.** Above ₹500 crore net worth it is non-retail and needs no underlying bond.", "**Turns NPA with 100% provision.** A liquidity facility drawn beyond 90 days becomes NPA with 100% provisioning.", "**No.** SFBs, Payments Banks, Local Area Banks, and RRBs are explicitly excluded as market-makers." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1459,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Four Pillar 2 residual risks of CRM?", "Legal, operational, liquidity, market risk" ], [ "Currency-mismatch collateral haircut?", "Extra 8%, deducted from collateral value" ], [ "MRR slabs (≤24m, >24m, RMBS)?", "5%, 10% (also bullet principal), 5% for RMBS" ], [ "MHP for ≤2 yr and >2 yr loans?", "3 months and 6 months from CERSAI registration" ], [ "Originator total exposure cap?", "20% of deal exposures (interest-only strip excluded)" ], [ "CDS vs TRS risk transfer?", "CDS: credit only; TRS: credit plus market risk" ], [ "Why is CLN double risk?", "Funded upfront: reference entity plus note issuer risk" ], [ "Non-retail corporate thresholds (2026)?", "₹500 crore net worth or ₹1,000 crore turnover" ], [ "OTC trade reporting window?", "Within 30 minutes to CCIL trade repository" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Opening
[0] Last class we controlled loans inside the branch. Tonight we look at how a bank passes credit risk on to someone else.
[8] First, the Large Exposures question from last class: a bank has ten thousand crore of Tier One capital and lends two thousand one hundred crore to one borrower. Is it allowed?
[26] Two thousand one hundred divided by ten thousand is twenty-one percent. That crosses the normal twenty percent ceiling, so only the Board's exceptional approval, up to twenty-five percent, allows it.
[38] Securitisation calculations and credit derivative rules appear in almost every recent paper, so tonight's rules pay off directly on exam day.
[47] Picture a bank holding a huge housing-loan portfolio, while a mutual fund is hunting for steady housing returns.
[54] Can the bank sell that credit risk, walk away completely clean, and forget those loans?
## Chapter 1 · CRM at two levels and the risks it leaves behind
[63] Hold that thought, because it leads straight into a common branch myth: once I take collateral or a guarantee, credit risk drops to zero.
[72] Collateral and guarantees cut credit risk, yes, yet they never leave zero risk behind.
[78] Credit risk mitigation, CRM, works at two levels. At the transaction level, the bank offsets a single loan using eligible financial collateral or on-balance-sheet netting of deposits against loans.
[92] You can also take a guarantee for that single exposure, provided it is direct, explicit, irrevocable, and unconditional.
[100] Remember from capital adequacy: collateral counts only after haircuts, with an extra eight percent deducted whenever the loan and the collateral sit in different currencies.
[111] December twenty twenty-three and July twenty twenty-four both tested collateral haircut adjustments.
[117] Watch the usual slip: candidates forget the extra eight percent currency-mismatch haircut when a rupee loan is backed by dollar collateral, or subtract the haircut from the loan exposure instead of reducing the collateral value.
[130] At the portfolio level, the bank passes pool risk on to others through direct loan transfers, securitisation, or credit derivatives.
[139] Here is the catch: when you push credit risk out the front door, four residual risks walk in through operational gaps and must be assessed under Pillar Two.
[149] First, legal risk: guarantee wording fails in court. Second, operational risk: staff miss a margin call or delay seizing the asset.
[158] Third, liquidity risk: nobody buys your pledged asset quickly during a market freeze. Fourth, market risk: collateral value drops below the loan balance.
[169] Quick two-part check before we open securitisation. First, what are the two levels of credit risk mitigation?
[181] Transaction level and portfolio level. Second, a borrower defaults and the bonds he pledged fall forty percent before sale. Which residual risk just hit?
[195] Market risk, along with liquidity risk if the bank cannot sell quickly.
[200] So credit risk mitigation works at transaction and portfolio levels. It cuts credit risk, and leaves four Pillar Two residual risks behind: legal, operational, liquidity, and market risk.
## Chapter 2 · Securitisation, MRR, MHP, and two sums
[213] Now shift from single-loan collateral to securitisation, and return to that bank packed with home loans.
[223] In securitisation, the originating bank sells a pool of performing loans to a bankruptcy-remote Special Purpose Entity, SPE.
[232] The SPE slices those pool cash flows into at least two tranches, such as senior, middle-tier mezzanine, and first-loss equity, and sells Asset-Backed or Mortgage-Backed Securities to investors.
[245] One special kind is the CMO, the collateralised mortgage obligation. It is made from home loans too, but the tranches stand in a queue for the principal. The first tranche is repaid first, so its holders get their money early, and the last ones wait the longest.
[262] Not every loan can enter that pool. RBI bars re-securitisation, synthetic deals that pass risk through derivatives without selling the loans, revolving lines such as credit-card pools or cash credit, and restructured loans still in their cooling period.
[279] Loans with residual maturity under three hundred and sixty-five days are also barred from securitisation.
[285] Loans with a bullet repayment of both principal and interest cannot be securitised at all, whereas loans where only the principal is a bullet are permitted at ten percent Minimum Retention Requirement, MRR.
[298] That Minimum Retention Requirement, MRR, ensures the originating bank cannot walk away empty-handed and keeps skin in the game.
[307] Note the slabs carefully, because exams test them repeatedly: MRR is five percent of book value for loans with original maturity up to twenty-four months.
[318] It rises to ten percent for original maturity over twenty-four months, and ten percent where principal is repaid as a bullet.
[325] Here is the classic exception: Residential Mortgage-Backed Securities, RMBS, meaning home-loan pools, need only five percent MRR regardless of maturity.
[336] Under RBI's Securitisation Directions, these exact five percent and ten percent MRR slabs apply equally to NBFCs and other regulated lending institutions acting as originators, not just commercial banks.
[352] All three were asked, short pools, long pools and RMBS, in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five.
[364] Watch how questions frame this: some papers ask for the MRR as a typed figure with no options, and an RMBS question may name an NBFC originator to tempt you into picking ten percent instead of five.
[379] One more exposure cap: total originator exposure cannot exceed twenty percent of the deal's total securitisation exposures, and an interest-only strip, a slice carrying only surplus interest cash flows, never counts toward MRR.
[394] A bank may also provide a short-term liquidity facility strictly for timing mismatches; if drawn for more than ninety days, it turns NPA with one hundred percent provision.
[406] A bank can't sell a loan the day after giving it. It must hold the loan first, for the Minimum Holding Period, MHP, whether it securitises standard loans or assigns them directly.
[418] MHP is three months for loans up to two years tenor and six months for loans over two years, counted from registration with CERSAI, the central registry of security interests.
[430] Try two quick MRR calculations. First: a bank securitises four hundred crore of thirty-six-month auto loans. What is the minimum MRR?
[447] Thirty-six months exceeds twenty-four months, so MRR is ten percent: four hundred times ten percent equals forty crore.
[455] Second: the same bank securitises six hundred crore of twenty-year housing loans as RMBS. What is the minimum MRR now?
[471] Even though twenty years exceeds twenty-four months, RMBS takes the five percent exception: six hundred times five percent equals thirty crore.
[480] Notice how thirty crore on six hundred crore is smaller than forty crore on four hundred crore: residential housing gets the five percent break.
[490] This one needs a pen: a three-step securitisation case where you filter out an ineligible pool first and bring in numbers as you need them.
[499] A bank's treasury desk proposes securitising one thousand five hundred crore across four pools. Pool A has four hundred and fifty crore of thirty-month bullet-principal corporate loans, and Pool B has five hundred and twenty crore of fifteen-year housing loans as RMBS.
[516] Pool C has three hundred and thirty crore of eighteen-month commercial vehicle loans, and Pool D has two hundred crore of credit-card receivables.
[526] Step one: spot which pool RBI bars and add the remaining three eligible pools from four hundred and fifty, five hundred and twenty, three hundred and thirty, and two hundred crore. What is the eligible book value?
[552] Drop Pool D because credit-card pools are revolving lines barred by RBI. Adding four hundred and fifty plus five hundred and twenty plus three hundred and thirty gives one thousand three hundred crore of eligible loans.
[566] Step two: pick the right MRR percentage for each eligible pool: Pool A thirty-month bullet loans, Pool B fifteen-year RMBS, and Pool C eighteen-month vehicle loans.
[586] Pool A is over twenty-four months and bullet-principal, so ten percent of four hundred and fifty gives forty-five crore.
[594] Pool B is RMBS, so despite the fifteen-year tenor it takes five percent: five percent of five hundred and twenty gives twenty-six crore.
[604] Pool C has an eighteen-month original maturity, within twenty-four months, so five percent of three hundred and thirty gives sixteen point five crore.
[613] Adding forty-five plus twenty-six plus sixteen point five gives eighty-seven point five crore as total minimum MRR.
[620] Step three: take twenty percent of the one thousand three hundred crore eligible pool as the originator cap, then subtract the eighty-seven point five crore MRR. How much headroom remains?
[648] Twenty percent of one thousand three hundred is two hundred and sixty crore maximum exposure. Subtracting eighty-seven point five leaves one hundred and seventy-two point five crore of remaining headroom for credit enhancement or a liquidity facility. Missing Pool D in step one would have thrown off every figure that followed.
[667] Two quick checks on securitisation before we shift gears. First, a bank securitises two hundred crore of eighteen-month tractor loans. What is the MRR?
[683] Ten crore, which is five percent because eighteen months is within twenty-four months. Second, how long is the Minimum Holding Period for a three-year loan before direct assignment?
[698] Six months. Now both rules together. Minimum Retention Requirement is five percent up to twenty-four months or for any residential mortgage pool, ten percent above twenty-four months or for bullet-principal loans, with total originator exposure capped at twenty percent. Minimum Holding Period is three or six months.
## Chapter 3 · CDS, TRS, CLN, and Credit Spread Options
[718] Before we open credit derivatives, check one securitisation red flag: if a liquidity facility stays drawn beyond ninety days, what happens to it?
[732] It turns NPA with one hundred percent provision. Now look at the third way to pass credit risk on: credit derivatives.
[740] Picture a Credit Default Swap, CDS, as an umbrella held over a corporate bond: the protection buyer pays a regular fee in basis points.
[750] If a credit event hits, such as bankruptcy or payment default, the protection seller pays up through physical settlement, cash settlement, or an auction run by FIMMDA, the Fixed Income Money Market and Derivatives Association.
[765] Many officers assume a CDS transfers market price risk too, yet a CDS transfers credit risk only, and the bond stays on the buyer's books.
[776] Compare that with a Total Return Swap, TRS: here, the payer passes all coupons and bond price gains to the receiver.
[784] In return, the receiver pays a floating benchmark rate plus a spread, and absorbs any bond price drop or default loss.
[793] December twenty twenty-three tested both CDS versus TRS and why a protection buyer enters a CDS in the first place.
[801] Watch the phrasing trap: a CDS buyer's aim is to shift credit risk while keeping the underlying loan and client relationship on the balance sheet, not to sell the asset or pass on market price risk.
[814] Third is a Credit Linked Note, CLN: essentially a bond with a CDS built inside it.
[821] Because the investor pays principal upfront, a CLN is funded, and that investor is the protection seller, carrying double risk: the reference borrower can default, and the bank that issued the note can default too.
[835] Know the CLN structure for the exam even though it is less common in Indian markets. Fourth is a Credit Spread Option, CSO.
[843] June twenty nineteen and December twenty twenty-six both asked how a Credit Linked Note differs from an unfunded CDS.
[851] See the difference: an unfunded CDS uses periodic basis-point fees and exposes the seller only to the reference entity, whereas a funded CLN takes cash upfront and exposes the investor to both the note issuer and the reference entity.
[867] A Credit Spread Option pays out whenever a borrower's credit spread widens beyond a set strike, even if no default has happened.
[876] Compare credit derivatives with insurance, bank guarantees, and Letters of Credit. Insurance requires insurable interest and cannot be traded.
[885] Bank guarantees and LCs back a specific borrower's trade or payment promise. By contrast, credit derivatives are standardised, can be exited by novation, meaning swapping in a replacement counterparty, and non-retail users need not own the underlying bond.
[902] Check these four instruments briefly. First, which one transfers both credit risk and market risk: a CDS, or a TRS?
[916] TRS. Second, why does a Credit Linked Note investor carry more risk than a protection seller in an unfunded CDS?
[928] Because the note investor faces the issuer's default on top of the reference entity's default. So, four instruments. A Credit Default Swap transfers credit risk alone while keeping the bond on the books. A Total Return Swap transfers both credit and market risk. A Credit Linked Note adds issuer risk upfront. And a Credit Spread Option pays on spread widening without default.
## Chapter 4 · Who may deal under the 2026 rules
[954] Before we open India's twenty twenty-six rulebook, check one TRS detail: who absorbs a fall in the bond's market price?
[966] The total-return receiver. Now look at RBI's Credit Derivatives Directions twenty twenty-six, updated in September twenty twenty-six.
[975] First big shift: earlier rules permitted only single-name CDS, whereas the twenty twenty-six rules allow both CDS and TRS, along with exchange-traded contracts.
[987] Second, who can act as market-makers? Scheduled commercial banks, standalone primary dealers, upper and middle layer NBFCs including housing finance companies, and all-India financial institutions.
[1000] Watch the favourite exclusion trap: Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot act as market-makers.
[1011] Third, non-retail users include NBFCs, insurers, pension funds, mutual funds, alternative investment funds, foreign portfolio investors, and qualifying resident companies.
[1023] A resident company qualifies as non-retail with five hundred crore net worth, or one thousand crore turnover, with that turnover route added in twenty twenty-six.
[1033] Every other entity counts as retail.
[1036] Quick pulse check right there: can an individual buy CDS protection to hedge a corporate bond she owns?
[1046] No. Individuals are completely barred from both CDS and TRS, even for hedging.
[1052] Resident retail entities may buy protection strictly to hedge an asset they already hold, whereas resident non-retail users may buy CDS or TRS for any purpose.
[1063] Insurers, pension funds, mutual funds, AIFs, and FPIs may also sell CDS protection, with FPI sales capped at five percent of India's outstanding corporate bond stock.
[1075] Eligible reference assets include money market instruments, rated rupee corporate bonds, and unrated infrastructure Special Purpose Vehicle, SPV, bonds, even when they carry call or put options allowing early redemption.
[1090] Strictly excluded as reference assets are asset-backed securities, mortgage-backed securities, structured or guaranteed bonds, and convertible bonds that can turn into equity shares.
[1102] And on trade reporting, market-makers must report all over-the-counter credit derivative trades to the trade repository of CCIL, the Clearing Corporation of India, within thirty minutes.
[1114] Watch two common question traps on India's twenty twenty-six rules: not-or-except questions slip Small Finance Banks, Payment Banks, or convertible bonds into permitted lists, and outdated traps ignore that TRS and the one thousand crore corporate turnover route are now permitted.
[1133] Always check whether a corporate bond in the question is callable or convertible: callable and puttable corporate bonds are eligible, while convertible bonds, Asset-Backed Securities, ABS, and Mortgage-Backed Securities, MBS, are strictly barred.
[1148] Thirty minutes. The deal must reach CCIL almost before the dealer finishes his tea.
[1154] Under India's twenty twenty-six credit derivatives rules, individuals are barred. Small Finance Banks, Payment Banks, Local Area Banks, and Regional Rural Banks cannot be market-makers. Asset-backed and convertible bonds are excluded as reference assets. And OTC trades report to CCIL within thirty minutes.
## Trap Cards & Practice
[1174] Two quick trap checks before our practice round. First trap: twenty-year housing loans packaged into RMBS.
[1182] Many pick ten percent MRR because twenty years exceeds twenty-four months, yet RMBS always stays at five percent.
[1189] Second trap: Small Finance Banks acting as CDS market-makers. Even though they are scheduled banks, SFBs, Payment Banks, Local Area Banks, and RRBs are explicitly excluded.
[1202] One quick warm-up before the exam round: a bank securitises three hundred crore of thirty-month SME term loans. What is the MRR?
[1217] Thirty months exceeds twenty-four months, so MRR is ten percent, or thirty crore.
## Map Recap & Close
[1227] Seven exam-style questions now, with fresh numbers. Question one, no options: an NBFC securitises seven hundred and forty crore of twenty-five-year residential home loans as RMBS. Find the exact minimum MRR in crore.
[1251] Thirty-seven crore: RMBS always carries five percent MRR regardless of maturity, and the same RBI slab applies to NBFCs, so seven hundred and forty times five percent equals thirty-seven.
[1266] Question two, no options: a bank securitises two hundred and eighty crore of thirty-six-month bullet-principal loans and three hundred and sixty crore of fifteen-month two-wheeler loan pools. Find the total minimum MRR in crore.
[1297] Forty-six crore: bullet-principal loans take ten percent, giving twenty-eight crore, and fifteen-month loans take five percent, giving eighteen crore, totalling forty-six crore.
[1309] Question three, three brief statements. One: a CDS transfers credit risk while the bond stays on the buyer's books. Two: a TRS transfers both credit risk and market price risk. Three: a CDS also passes coupon gains to the protection seller. Which statements are right?
[1341] Statements one and two only: a CDS transfers credit risk alone without passing coupons or price changes, whereas a TRS transfers both credit and market risk.
[1353] Question four: which user may buy CDS protection only to hedge an asset it already holds: a retail resident company, an insurer, a mutual fund, or a standalone primary dealer?
[1371] The retail resident company, because resident retail users may buy protection only for hedging while the other three are non-retail.
[1379] Question five: a corporate bond's credit spread widens sharply, yet the issuer has not defaulted. Which instrument pays out: a CDS, or a Credit Spread Option?
[1394] The Credit Spread Option, because a CDS pays only on a credit event and spread widening alone is not one.
[1402] Question six: a resident company with six hundred crore net worth wants to buy CDS protection without owning the underlying bond. Is that allowed?
[1415] Yes: above five hundred crore net worth it qualifies as a non-retail user, and non-retail users need no underlying bond.
[1424] Question seven, spot the one false statement among three. One: re-securitisation is prohibited. Two: a cash-credit line can be securitised. Three: RMBS takes five percent MRR. Which statement is false?
[1452] Statement two is false: revolving lines such as cash credit and credit-card pools are strictly barred from securitisation.
[1459] Four boxes on the board: mitigation, securitisation, the four instruments, and India's rules. Start with the first two. What does each one leave with the bank?
[1479] CRM works at transaction and portfolio levels yet always leaves legal, operational, liquidity, and market risk for Pillar Two.
[1488] Securitisation runs through a bankruptcy-remote SPE with five percent MRR up to twenty-four months or for RMBS, ten percent above or for bullet principal, a twenty percent originator cap, and three or six months MHP. And the four instruments?
[1511] CDS moves credit risk alone, TRS moves credit plus market risk, CLN adds issuer risk upfront, and a Credit Spread Option pays on spread widening. Last box: who may deal, and in what?
[1530] Both CDS and TRS are permitted, individuals are barred, SFBs and Payment Banks cannot be market-makers, ABS and convertibles are excluded as reference assets, and OTC trades report to CCIL within thirty minutes.
[1547] Draw a small table for next time, four rows: CDS, TRS, CLN, and Credit Spread Options. Beside each, what risk it transfers and whether it is funded.
[1559] Next class we shift from credit risk to operational risk, from a forged cheque to an ATM outage, and how Basel classifies all seven loss-event types.
[1570] The bank can pass its credit risk on, but never all of it. Let those four instruments settle. Next class starts with a forged cheque.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
