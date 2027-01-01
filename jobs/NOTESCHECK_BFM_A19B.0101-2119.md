# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A19b · 2027-01-01 21:19 IST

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
 "id": "A19b",
 "title": "FDI, FPI, startups & barred sectors",
 "line": "Classify FDI or FPI, check investor rules, pick instruments, spot barred sectors.",
 "video": "m6gJFRKyeHQ",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "India’s Equity Lane (NDI)", "arms": [ [ "FDI vs FPI", [ "Unlisted equity is always FDI", "Listed: 10% fully diluted line", "Once FDI, always FDI" ] ], [ "Who & into what", [ "Land-border BO needs Govt route", "Startups: ₹200 cr (Deep Tech ₹300)", "Downstream: no domestic loans" ] ], [ "Instruments", [ "Partly paid 12m, warrants 18m", "Convertible notes: ₹25L, 10 yrs", "Optionality: 1-yr lock-in" ] ], [ "Barred sectors", [ "Eight prohibited sectors", "NRI chit funds & broking allowed", "Rail infrastructure 100% auto" ] ] ] }
    }
   ]
  },
  {
   "t": "Non-debt vs debt under NDI",
   "at": 118,
   "b": [
    { "p": "Under FEMA section 6(2A), the **Central Government** notifies the **NDI** (Non-Debt Instruments) Rules 2019 (updated to Sept 2026); **RBI** administers them and regulates debt."
    },
    { "sides": [ [ "Non-debt (9 classes)", "NDI Rules", "Company equity, LLP capital, REITs, InvITs, AIFs, property, equity receipts, and MF/ETFs with >50% equity." ], [ "Debt", "RBI rules", "G-Secs, corporate bonds, commercial paper, and MF/ETFs with 50% or less equity." ] ]
    },
    { "key": "Foreign investment is repatriable non-resident equity/LLP capital, including resident shares with declared non-resident beneficial interest."
    }
   ]
  },
  {
   "t": "FDI vs FPI and the 10% rule",
   "at": 186,
   "b": [
    { "p": "Any repatriable equity stake in an **unlisted** company is **FDI** (Foreign Direct Investment), even 1% (so Meridian’s 8% in unlisted Sahyadri Sensors is FDI)."
    },
    { "p": "The **10% line** applies only to **listed** companies, tested on a **fully diluted basis** (all convertibles, warrants, and options included): 10% or more is FDI; below 10% is **FPI** (Foreign Portfolio Investment). **Once FDI, always FDI**, even if it later drops below 10%."
    },
    { "p": "On a 10% FPI breach (Nov 2024 RBI circular): **5 trading days** from settlement to divest excess or reclassify the whole stake (needs prior Govt approval if applicable and company concurrence beforehand; never in barred sectors)."
    }
   ]
  },
  {
   "t": "Fully diluted math, with keys",
   "at": 234,
   "b": [
    { "p": "Apex Auto has 80 lakh shares + 20 lakh 1:1 **CCDs** (Compulsorily Convertible Debentures) = 100 lakh diluted. An FPI with 9 lakh shares holds **9%** (FPI). With 10 lakh 1:1 warrants instead (90 lakh base), 9 lakh is **10%** (FDI)."
    },
    { "calc": { "t": "60L shares + 15L CCPS; FPI buys 8L", "keys": [ "8", "÷", "75", "×", "100", "=" ], "a": "10.67%", "note": "10% or more: FDI." }
    },
    { "trap": "“Divide 9 lakh by 80 lakh equity shares = 11.25% FDI.” Wrong. Always build the fully diluted base first by adding all convertibles and warrants."
    }
   ]
  },
  {
   "t": "Routes, caps, and fair value",
   "at": 359,
   "b": [
    { "p": "Entry is **Automatic** (no prior approval) or **Government route** via **FIFP** (Foreign Investment Facilitation Portal). Unlisted non-prohibited sectors default to **100% automatic**, except unlisted financial services."
    },
    { "p": "**2026 update**: Indian insurance companies moved to **100% automatic route**."
    },
    { "key": "Pricing rule: floor on entry, ceiling on exit, and never an assured exit price for a foreign investor."
    },
    { "p": "Unlisted fair value needs a certificate from a **CA**, **SEBI Merchant Banker**, or **Cost Accountant**, valid for **90 days**."
    }
   ]
  },
  {
   "t": "Who may invest: five rules",
   "at": 455,
   "b": [
    { "head": [ "Rule", "Key requirement" ], "row": [ [ "Press Note 3 (land border)", "Govt route for citizen/entity or PMLA beneficial owner; Multilateral Banks (India member) exempt from May 2026" ], [ "Pakistan & Bangladesh", "Pak: Govt route & barred from defence/space/atomic. Both barred from LLPs, inv. vehicles, convertible notes; ESOPs need approval" ], [ "Nepal & Bhutan", "Citizens and NRIs there must remit free forex for repatriable FDI" ], [ "OCBs", "Derecognised 16 Sept 2003; cleared ones invest as ordinary foreign companies" ], [ "Schedule 3 (12 June 2026)", "Any individual non-resident may buy listed shares repatriably: <10% each, 24% aggregate" ] ]
    },
    { "p": "**Schedule 4** NRI/OCI non-repatriation: no limit, deemed domestic. FPIs follow SEBI 2019 rules; **FVCIs** (SEBI 2000) invest in 10 sectors, any startup, and Cat-I AIFs at mutually agreed prices."
    }
   ]
  },
  {
   "t": "Eligible entities and startups",
   "at": 576,
   "b": [
    { "p": "Four eligible investees: **Indian companies**, **LLPs** (only 100% automatic sectors with no performance conditions; no FPIs or FVCIs), **startups**, and **investment vehicles** (REITs, InvITs, AIFs; not old 1996 VCFs). Partnerships and proprietorships take only NRI/OCI non-repatriation funds."
    },
    { "p": "**Startups (Feb 2026 update)**: private company recognised by **DPIIT** (Department for Promotion of Industry and Internal Trade). Turnover cap doubled to **₹200 crore in 10 years**; **Deep Tech** gets **20 years and ₹300 crore**."
    }
   ]
  },
  {
   "t": "Downstream investment rules",
   "at": 635,
   "b": [
    { "p": "**Downstream investment** is an Indian entity with foreign investment putting money into another Indian entity. If **foreign owned** (>50% equity, or LLP >50% capital + majority profit share) or **controlled** (majority directors or policy), it is **indirect foreign investment**."
    },
    { "p": "Same rule if an Investment Vehicle’s sponsor or manager is foreign owned or controlled. It must obey sector route, cap, and pricing, using **overseas funds or internal accruals** (never domestic loans)."
    },
    { "key": "Exempt: Schedule 4 NRI/OCI non-repatriation money, and bank shares from loan restructuring or defaults (only strategic subsidiaries/JVs count)."
    }
   ]
  },
  {
   "t": "Equity instruments & timelines",
   "at": 803,
   "b": [
    { "p": "Rule 2(k) names four equity instruments: **equity shares**, **CCDs**, **CCPS** (Compulsorily Convertible Preference Shares), and **share warrants**."
    },
    { "head": [ "Instrument", "Upfront", "Balance due" ], "row": [ [ "Partly paid shares", "25% (incl. premium)", "12 months" ], [ "Share warrants", "25% (price fixed upfront)", "18 months" ], [ "Optionality clause", "1-year lock-in", "No assured exit price" ] ]
    },
    { "trap": "“Optionally, partially, or non-convertible debentures and preference shares are NDI equity.” Wrong. They are **debt** under ECB rules."
    }
   ]
  },
  {
   "t": "Convertible notes & 4 issues",
   "at": 849,
   "b": [
    { "p": "**Convertible notes**: only **DPIIT startups**, at least **₹25 lakh** in a single tranche, convertible or repayable within **10 years** (raised from 5 years in April 2022). Pakistan and Bangladesh investors are barred."
    },
    { "p": "**Four other modes**: (1) **Bonus/rights** to existing holders (not warrants; unlisted rights cannot undercut resident price; since June 2025, prohibited-sector firms may issue bonus if foreign % stays unchanged); (2) **ESOPs/sweat equity** (count upfront diluted; Pak/Bang need Govt approval); (3) **Rule 9A equity swaps** (Merchant Banker valuation)."
    }
   ]
  },
  {
   "t": "Eight barred sectors & traps",
   "at": 969,
   "b": [
    { "head": [ "Bucket", "Prohibited sectors" ], "row": [ [ "Bucket 1", "Lottery, gambling/betting (incl. casinos), chit funds, Nidhi companies" ], [ "Bucket 2", "Trading in Transferable Development Rights (TDRs), real estate business/farm houses" ], [ "Bucket 3", "Tobacco cigars/cigarettes, atomic energy, railway operations" ] ]
    },
    { "p": "**Foreign technology collaboration** (franchise, trademark, brand-name, management-contract licensing) is also barred for lottery and gambling. From **Sept 2026**, inventory e-commerce is allowed exclusively for exporting India-made goods."
    },
    { "trap": "“NRIs cannot join chit funds; real estate broking and rail infrastructure are barred.” Wrong. NRIs/OCIs may join State-authorised chit funds non-repatriably without limit; townships, construction, roads, broking, REITs, rent, and railway infrastructure are **100% automatic**."
    }
   ]
  },
  {
   "t": "One full case: Deccan Mobility",
   "at": 1146,
   "b": [
    { "p": "Listed auto-parts firm (100% auto): 40L shares + 10L 1:1 CCDs = 50L diluted."
    },
    { "steps": [ [ "FPI breach", "Orchid holds 4.5L + buys 1L = 5.5L ÷ 50L = **11%** -> crosses into **FDI**." ], [ "Reclassify?", "No prior company concurrence -> **cannot** reclassify; must divest excess within **5 trading days** of settlement." ], [ "Share warrants", "4L warrants × ₹200 = ₹8 cr -> **25% (₹2 crore)** upfront; **₹6 crore** in **18 months**." ], [ "Domestic loan", "At 55% foreign-owned, subsidiary investment is indirect FDI -> **no domestic loan** allowed." ] ]
    },
    { "calc": { "t": "Orchid diluted stake", "keys": [ "5.5", "÷", "50", "×", "100", "=" ], "a": "11%" }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1289,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Three statements on downstream investment: (1) foreign-invested Indian entity invests in another Indian entity; (2) >50% foreign owned/controlled makes it indirect FDI; (3) Schedule 4 NRI non-repatriation money counts as indirect FDI. Which are right?", "Which is NOT an NDI equity instrument: partly paid shares, CCDs, share warrants, or optionally convertible preference shares?", "A Bangladesh citizen wants to invest ₹40 lakh in a DPIIT startup’s convertible note. Allowed?", "A Singapore FPI holds 9.9% of a listed company’s fully diluted capital. Is it FDI?", "True or false: since Feb 2026 regular startup turnover cap is ₹100 crore, and Indian insurance allows 100% automatic FDI.", "A listed company has 50 lakh shares + 10 lakh 1:1 CCDs. An FPI holds 5.5 lakh shares. Find the % and classify as FDI or FPI." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1289,
   "b": [
    { "ask": [ "**1 and 2 only.** Schedule 4 NRI/OCI non-repatriation money is deemed domestic, not indirect FDI.", "**Optionally convertible preference shares.** Optionally or partly convertible instruments are debt under ECB rules.", "**No.** Bangladesh and Pakistan investors are barred from convertible notes regardless of amount.", "**No, FPI.** Below 10% diluted stays FPI; 10% or more is the FDI line.", "**First false, second true.** Regular startup cap doubled to ₹200 crore in Feb 2026; insurance is 100% automatic.", "**9.17%, FPI.** Diluted base = 50 + 10 = 60 lakh; 5.5 ÷ 60 × 100 = 9.17% (<10%)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1441,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Unlisted equity vs listed equity?", "Unlisted: always FDI. Listed: >=10% diluted" ], [ "FPI breaches 10% without prior nod?", "Divest excess in 5 trading days of settlement" ], [ "Unlisted valuation certificate validity?", "90 days (CA, Merchant Banker, Cost Accountant)" ], [ "Startup turnover caps (Feb 2026)?", "Regular ₹200 cr (10 yrs); Deep Tech ₹300 cr (20 yrs)" ], [ "Schedule 3 individual listed caps?", "<10% each, 24% aggregate (from 12 June 2026)" ], [ "Partly paid vs warrants timelines?", "Both 25% upfront; shares 12m, warrants 18m" ], [ "Convertible note floor & tenor?", "₹25 lakh single tranche; 10 years (DPIIT only)" ], [ "Foreign-owned downstream funding?", "Overseas funds or internal accruals (no local loans)" ], [ "NRI chit funds & rail infrastructure?", "Chit funds: non-rep no limit; rail infra: 100% auto" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Opening
[0] A Singapore venture fund wants to buy an eight per cent equity stake plus convertible notes in an unlisted Pune startup, and asks whether that counts as Foreign Direct Investment, FDI, or Foreign Portfolio Investment, FPI. Last class we crossed the borrowing bridge; today we take the equity lane.
[22] Before we dive in, check your homework number from last class: what Late Submission Fee did you get for a thirty-two crore rupee Form ECB Two delayed nine months?
[38] Sixty-seven thousand five hundred rupees: thirty-two crore at zero point zero two five per cent for three quarters of a year is sixty thousand, plus the flat seven thousand five hundred. And from the same class: under the twenty twenty-six ECB overhaul, what is the standard minimum average maturity?
[60] Three years, and a ceiling of one billion dollars or three hundred per cent of net worth.
[67] Earlier, under FEMA section six two-A, who makes rules for non-debt capital deals?
[75] The Central Government notifies Non-Debt Instruments Rules; RBI administers them and regulates debt.
[83] Today's case: Meridian Ventures of Singapore wants to invest in Sahyadri Sensors, an unlisted Pune startup.
[91] Meridian puts five crore into equity for eight per cent, plus thirty lakh in convertible notes.
[97] Your branch gets the funds. Some say eight per cent is below ten, so FPI.
[103] Or is unlisted always FDI? Which side are you on, and what else matters?
[113] Keep that answer. Today we clear every toll booth on India's equity lane.
## Chapter 1 · The equity lane: FDI, FPI, and the NDI snapshot
[118] Foreign investment follows the Non-Debt Instruments Rules, twenty nineteen, updated to September twenty twenty-six.
[126] Non-debt covers nine classes, including company equity, Limited Liability Partnership or LLP capital, real-estate and infrastructure investment trusts, REITs and InvITs, Alternative Investment Funds or AIFs, property, and equity receipts.
[142] Mutual funds or Exchange-Traded Funds, ETFs, over fifty per cent equity are non-debt; fifty per cent or less, debt.
[151] Government securities, or G-Secs, corporate bonds, and commercial paper sit under RBI's debt regulations.
[159] Quick check: an Indian mutual fund holds sixty-five per cent equity. Non-debt or debt?
[168] Non-debt, because equity exceeds fifty per cent. Now define foreign investment.
[173] Foreign investment is repatriable non-resident investment in Indian company equity or LLP capital.
[181] Resident-held shares with declared non-resident beneficial interest also count.
[186] Now the classic trap: FDI versus FPI. Many think ten per cent separates them in every company.
[194] Not in unlisted companies. Any repatriable equity stake in an unlisted company is FDI, even one per cent.
[202] So, Meridian's eight per cent stake from the start? Sahyadri is unlisted, so it is FDI.
[209] The ten per cent line applies only to listed companies, tested on a fully diluted basis.
[216] Ten per cent or more is FDI; less than ten is FPI. What does fully diluted mean?
[226] Count every share outstanding if all convertible debentures, preference shares, warrants, and options converted today.
[234] Let's calculate. Listed Apex Auto has eighty lakh equity shares and twenty lakh one-for-one compulsorily convertible debentures, CCDs.
[244] An FPI holds nine lakh shares. Dividing nine by eighty gives eleven point two five per cent, which is wrong.
[251] Add diluted shares: eighty plus twenty is one hundred lakh. Nine over one hundred is nine per cent: FPI.
[260] Try another: eighty lakh shares plus ten lakh warrants converting one-for-one. FPI holds nine lakh shares.
[273] Diluted total is ninety lakh. Nine divided by ninety is ten per cent: that crosses into FDI.
[281] Your turn. Sixty lakh equity shares plus fifteen lakh compulsorily convertible preference shares, CCPS, converting one-for-one. FPI buys eight lakh shares. Pause the video if you want a moment on the percentage: FDI or FPI?
[305] Sixty plus fifteen is seventy-five lakh. Eight divided by seventy-five times one hundred is ten point six seven per cent: FDI.
[314] Recent papers ask this with no options: you type the percentage yourself. So build the fully diluted base first. The classic slip is dividing by today's equity shares alone and forgetting the convertibles or warrants.
[330] Once an investment is FDI, it stays FDI forever, even if it later drops below ten per cent.
[335] If an FPI breaches ten per cent, RBI's November twenty twenty-four circular gives five trading days from settlement.
[343] It divests the excess or reclassifies its entire stake as FDI, though never in prohibited sectors.
[350] Reclassification needs prior Government approval if applicable and company concurrence beforehand; otherwise divestment is compulsory.
[359] Now the NDI snapshot: routes, caps, and pricing. Entry is automatic, with no prior approval, or Government route via FIFP, the Foreign Investment Facilitation Portal.
[372] Unlisted non-prohibited sectors default to one hundred per cent automatic, except unlisted financial services.
[380] Twenty twenty-six update: Indian insurance companies moved to one hundred per cent, automatic route.
[386] Pricing rule: floor on entry, ceiling on exit, and never an assured exit price for a foreign investor.
[393] Unlisted fair value needs a CA, SEBI Merchant Banker, or Cost Accountant certificate, valid ninety days.
[400] Sort these at the first booth. First: five per cent equity in an unlisted company, FDI or FPI?
[411] FDI, because unlisted equity is always FDI. Second: a twelve per cent FDI stake drops to seven. What now?
[422] Still FDI. Third: how many trading days to divest an unapproved FPI breach?
[432] Five trading days from settlement. Hold this one line: unlisted is always FDI; listed uses ten per cent diluted, once FDI always FDI.
## Chapter 2 · Who may invest, and into what entity
[443] Next booth: who can invest, and in what. A number from the first booth: how many days is an unlisted-share valuation certificate valid?
[455] Ninety days. Now step up to toll booth one: who may invest under the NDI Rules?
[464] Any non-resident may invest under Schedule One, subject to five country and investor rules.
[469] One: under Press Note Three, an entity or citizen of a country sharing a land border with India needs Government approval, and so does any investor whose beneficial owner, as the Prevention of Money Laundering Act, PMLA, defines it, is from such a country.
[485] Even a Singapore firm triggers this if beneficially owned from a land-border country, so check Meridian.
[491] May twenty twenty-six carve-out: Multilateral Banks where India is a member are exempt.
[497] Two: Pakistan investors need Government approval and are barred from defence, space, atomic energy, and prohibited sectors.
[505] Pakistan and Bangladesh investors are barred from LLPs, investment vehicles, and convertible notes; employee stock options, or ESOPs, need approval.
[515] Three: Nepal and Bhutan citizens, and NRIs there, must remit free foreign exchange for repatriable FDI.
[522] Four: OCBs were derecognised sixteen September two thousand three; cleared ones invest as ordinary foreign companies.
[530] Five: a June twenty twenty-six Schedule Three overhaul for individual portfolio investors.
[535] Since twelve June twenty twenty-six, any individual non-resident may buy listed shares repatriably: below ten individually, twenty-four aggregate.
[545] NRI and OCI non-repatriation investments under Schedule Four have no limit and count as deemed domestic.
[553] Institutions: FPIs under SEBI's twenty nineteen regulations, not twenty fourteen, and Foreign Venture Capital Investors, FVCIs, under SEBI's two thousand rules.
[566] FVCIs invest in ten specified sectors, startups in any sector, and Category-One AIFs, at mutually agreed prices.
[576] Now toll booth two: four eligible investee entities: Indian companies, LLPs, startups, and SEBI-regulated investment vehicles.
[586] Partnerships and proprietorships can receive money only from NRIs or OCIs on a non-repatriation basis.
[593] LLPs allow FDI only in one hundred per cent automatic sectors without performance conditions, with no FPIs or FVCIs.
[603] Investment vehicles mean REITs, InvITs, and AIFs; old nineteen ninety-six venture capital funds do not qualify.
[611] Now startups, with a big February twenty twenty-six update. Under NDI Rules, a startup company is a private company recognised by DPIIT, the Department for Promotion of Industry and Internal Trade.
[626] From February twenty twenty-six, startup turnover doubled to two hundred crore in ten years; Deep Tech: twenty years, three hundred crore.
[635] Downstream investment is when a foreign-invested Indian entity invests in another Indian entity.
[640] Downstream investment came up in June twenty twenty-three and again in June twenty twenty-six. Keep the direction straight, because options love to flip it: the money goes out from an Indian entity that has foreign investment, into another Indian entity.
[656] If foreign owned or controlled, that stake is indirect foreign investment, with no domestic borrowings allowed.
[663] Owned means more than fifty per cent of the equity, or for an LLP more than fifty per cent of the capital with a majority profit share. Controlled means the right to appoint a majority of directors, or to control management or policy.
[677] The same rule applies when an Investment Vehicle's sponsor or manager is foreign owned or controlled. The idea behind it: what cannot be done directly shall not be done indirectly. So downstream investment meets the sector's route, cap and pricing, and Schedule Four non-repatriation money from NRIs and OCIs stays outside it.
[701] Bank shares acquired through loan restructuring or defaults are exempt; only strategic subsidiaries or joint ventures count.
[710] Older papers asked a one-line definition here. Newer ones give three statements with one wrong detail planted, so read each statement against the rule, word by word.
[722] Also note foreign technology collaboration: it means foreign technology transfer, including franchise, trademark, brand-name, or management-contract licensing.
[732] The second booth, tested. First: can an FPI invest in an LLP in a one hundred per cent automatic sector?
[745] No, FPIs are barred from LLPs. Second: the twenty twenty-six regular startup turnover cap?
[756] Two hundred crore, and three hundred for Deep Tech. Third: can foreign-owned firms use domestic loans downstream?
[766] No, only overseas funds or internal accruals. Write one clean rule beside it: country and beneficial owner first, then sector; downstream from foreign-owned never borrows domestically.
## Chapter 3 · Through which instrument
[781] Now caps and instruments. Warm-up: how are Schedule Four NRI non-repatriation investments treated for sectoral caps?
[793] As deemed domestic investment, outside sectoral caps. Now toll booth three: eligible investment instruments.
[803] Rule two-K names four equity instruments: equity shares, compulsorily convertible debentures, compulsorily convertible preference shares, and share warrants.
[812] Trap: optionally, partially, or non-convertible debentures and preference shares are debt under ECB rules, not NDI.
[821] Write this down once, because exams constantly swap these two timelines.
[826] Partly paid shares need twenty-five per cent upfront, including premium, and balance in twelve months.
[833] Share warrants also need twenty-five per cent upfront, price fixed upfront, balance in eighteen months.
[840] Shares call in twelve months; warrants wait eighteen. Any optionality clause needs a one-year lock-in and no assured exit price.
[849] Now check Meridian's thirty lakh in convertible notes for Sahyadri. Who may issue them, and what are the two numbers?
[860] Only a DPIIT startup, for at least twenty-five lakh single tranche, convertible or repayable within ten years.
[868] Thirty lakh clears the twenty-five lakh floor, and remember, Pakistan and Bangladesh investors are barred from convertible notes.
[876] Papers also plant an old figure next to the new one. For convertible notes, the old tenor was five years; since April twenty twenty-two it is ten. Anchor to the current figure.
[888] Four other issue modes: bonus, rights, employee stock options, and equity swaps.
[894] Existing foreign holders get bonus or rights, not warrants, within caps; unlisted rights cannot undercut resident prices.
[903] Since June twenty twenty-five, prohibited-sector firms may issue bonus shares if foreign shareholding percentages stay unchanged.
[911] ESOPs, sweat equity, and employee share schemes count upfront diluted; Pakistan or Bangladesh citizens need Government approval.
[920] Under Rule nine-A, Indian equity swaps against Indian or foreign equity capital, valued by a Merchant Banker.
[928] Instruments, tested. First: upfront share and balance period for share warrants?
[936] Twenty-five per cent upfront and eighteen months. Second: can a startup issue a twenty lakh rupee convertible note abroad?
[947] No, the single-tranche floor is twenty-five lakh. Third: are optionally convertible debentures NDI equity instruments?
[958] No, they are debt under ECB rules. Say it in one short line: partly paid twelve, warrants eighteen, convertible notes twenty-five lakh and ten years.
## Chapter 4 · Where not: prohibited sectors and the trap card
[969] Last, the red stop sign. Can a prohibited-sector firm issue bonus shares to existing foreign holders?
[979] Yes, if shareholding percentages stay unchanged. Now learn the eight prohibited sectors in three buckets.
[986] Bucket one: lottery business, gambling and betting including casinos, chit funds, and Nidhi companies.
[993] Bucket two: trading in Transferable Development Rights, and real estate business or farm houses.
[999] Bucket three: tobacco cigars and cigarettes, plus atomic energy and railway operations.
[1005] Foreign technology collaboration, meaning franchises, trademarks, brand names, and management contracts, is also barred for lottery and gambling.
[1014] Now three traps inside the red list. Trap one: many think an NRI can never join a chit fund.
[1021] Wrong. Under RBI's debt rules, NRIs and OCIs may join State-authorised chit funds non-repatriably, without limit.
[1030] Trap two: townships, construction, roads, real estate broking, REITs, and rent are not prohibited: one hundred per cent automatic.
[1039] Trap three: railway infrastructure, such as high-speed trains and freight terminals, is one hundred per cent automatic; only core railway operations are barred.
[1050] From September twenty twenty-six, inventory e-commerce, though barred domestically, is allowed exclusively for exporting India-made goods.
[1059] Stop signs, tested. First: is one hundred per cent FDI allowed in real estate broking?
[1068] Yes, broking is excluded from real estate business. Second: can a foreign casino sign a trademark licence in India without equity?
[1081] No, foreign technology collaboration is barred for gambling and betting. Third: can an OCI join a State-authorised chit fund non-repatriably?
[1094] Yes, non-repatriably without limit. Keep this line with you: eight red sectors, with carve-outs for NRI chit funds, construction, broking, and rail infrastructure.
## Close
[1105] Let's settle our opening case. Meridian of Singapore puts eight per cent equity and thirty lakh convertible notes into Sahyadri Sensors.
[1114] Four checks: unlisted means FDI; clear land-border beneficial ownership; verify DPIIT startup; thirty lakh clears twenty-five lakh.
[1125] Mixed check. A land-border investor buys fifteen per cent of a listed company's diluted capital via share warrants. Name two rules.
[1138] Fifteen per cent is FDI under Government route; warrants need twenty-five per cent upfront, balance in eighteen months.
[1146] Before the round, one branch case in today's style, four steps. Deccan Mobility Limited is a listed auto-parts company in a one-hundred-per-cent automatic sector. It has forty lakh equity shares and ten lakh compulsorily convertible debentures, converting one for one.
[1163] Step one. Orchid Global Fund, a Mauritius FPI, holds four point five lakh shares and buys one lakh more on the exchange. On a fully diluted basis, what is its holding, and is it still FPI? Give the keys a go yourself before I go on.
[1189] Forty plus ten is fifty lakh. Five point five divided by fifty times one hundred is eleven per cent. Ten per cent or more, so it has crossed into FDI territory.
[1200] Step two. Orchid never took Deccan Mobility's concurrence before the trade. Can it now reclassify the whole eleven per cent as FDI within the five-trading-day window?
[1214] No. Under RBI's November twenty twenty-four framework, the investee's concurrence, and Government approval where needed, must come before the ten per cent line is crossed. Without them, Orchid must sell the excess within five trading days of settlement.
[1230] Step three. Deccan Mobility issues four lakh share warrants to a UK investor at two hundred rupees each. How much must reach the company upfront, and by when must the rest arrive?
[1251] Four lakh times two hundred is eight crore rupees. Twenty-five per cent of that, two crore, upfront; the other six crore within eighteen months.
[1260] Step four. Years later Deccan Mobility is fifty-five per cent foreign owned, and asks South Bank for a ten crore term loan to put into a new Indian subsidiary. Can the branch lend for that?
[1278] No. A foreign-owned company's investment in the subsidiary is indirect foreign investment, and that must come from overseas funds or internal accruals, never a domestic loan.
[1289] Now the past-exam round: five questions in today's forms.
[1294] Question one. Three statements on downstream investment. One: it is investment by an Indian entity that has foreign investment into another Indian entity. Two: if the investing entity is more than fifty per cent foreign owned, or foreign controlled, the stake is indirect foreign investment. Three: Schedule Four non-repatriation money from NRIs counts as indirect foreign investment. Which are correct?
[1326] One and two only. Schedule Four money is treated as domestic, so statement three is the planted error.
[1333] Question two, the negative form. Which is not an equity instrument under the NDI Rules: partly paid equity shares, compulsorily convertible debentures, share warrants, or optionally convertible preference shares?
[1352] Optionally convertible preference shares. Anything optionally or partly convertible is a debt instrument.
[1359] Question three. A Bangladesh citizen wants to put forty lakh rupees into a startup's convertible note. Forty lakh clears the twenty-five lakh minimum. Is it allowed?
[1374] No. Bangladesh and Pakistan investors are barred from convertible notes, whatever the amount.
[1380] Question four. A Singapore FPI wants to know: does a holding of nine point nine per cent of a listed company's diluted capital make it an FDI investor?
[1394] No. Below ten per cent it stays portfolio investment. Ten per cent or more is the line.
[1401] Question five, three statements. One: since June twenty twenty-six, any individual non-resident may buy listed shares on a repatriation basis, below ten per cent each and twenty-four per cent in all. Two: the regular startup turnover cap is one hundred crore rupees. Three: Indian insurance companies allow one hundred per cent foreign investment under the automatic route. Which are correct?
[1433] One and three. One hundred crore is the old cap; since February twenty twenty-six it is two hundred crore.
[1441] Now recall the four branches from memory: concepts, who and into what, instruments, and prohibited sectors.
[1457] Here is the full recap: ten per cent diluted, investor and entity rules, four equity instruments plus convertible notes, and eight prohibited sectors.
[1468] Homework: a listed company has fifty lakh shares plus ten lakh one-for-one CCDs, and an FPI holds five point five lakh. Work out whether that is FDI or FPI.
[1480] Next class: once Sahyadri allots shares, which FIRMS form is due, and how share pledges work.
[1487] That's the equity lane mapped out. Rest well tonight, and on OfficerOS we follow the paper trail next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
