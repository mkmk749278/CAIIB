# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B08 · 2027-01-01 21:07 IST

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
 "id": "B08",
 "title": "Full Capital Adequacy Case: CRAR to Dividend",
 "line": "Build clean capital layers, test shortfalls, leverage, and dividend caps.",
 "video": "URE2zz-VFQY",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Capital sheet: CRAR to dividend", "arms": [ [ "Four upfront checks", [ "Sort capital layers; deduct goodwill", "Multiply only charges by 12.5, never RWA", "Check bar: minimum, CCB, Pillar 2, D-SIB" ] ], [ "Clean Tier 2 & ratios", [ "Specific provisions 0%; general cap 1.25% credit RWA", "Last-5y Tier 2 bond: −20% discount per year", "Extra AT1/T2 count, but T2 never fixes T1" ] ], [ "Pushes & dividends", [ "Largest rupee gap governs; CCB needs CET1", "Adjusted PAT = PAT − 50% of Net NPA", "D-SIB zed: SBI 0.8%, HDFC 0.4%, ICICI 0.2%" ] ], [ "Leverage & Pillar 2", [ "Leverage = Tier 1 ÷ unweighted exposure", "Floors: 4% D-SIB, 3.5% others", "Pillar 1: credit, market, operational only" ] ] ] }
    }
   ]
  },
  {
   "t": "Four checks before any key",
   "at": 91,
   "b": [
    { "steps": [ [ "1. Layers", "Sort capital into CET1, AT1, Tier 2; deduct goodwill/intangibles/losses from CET1." ], [ "2. Labels", "Ready RWA enters as is; only **capital charges** multiply by **12.5** (never old 11.11)." ], [ "3. Bar", "Check whether plain minimums, +2.5% CCB, Pillar 2 add-on, or D-SIB zed applies." ], [ "4. Ask", "Read exact ask; ignore decoys like Total Assets." ] ]
    },
    { "key": "Multiply only a capital charge by 12.5, never ready RWA."
    }
   ]
  },
  {
   "t": "Godavari Bank: clean layers",
   "at": 147,
   "b": [
    { "p": "Credit RWA **₹10,000 cr**; market charge **₹80 cr**; op charge **₹120 cr** -> Total RWA = 10,000 + 12.5 × 200 = **₹12,500 cr**."
    },
    { "head": [ "Layer", "Items counted (Godavari Bank)", "₹ crore" ], "row": [ [ "CET1", "Equity 300 + premium 250 + statutory 280 + free 245 − goodwill 50", "1,025" ], [ "AT1", "Perpetual non-cumulative preference shares (Tier 1 = 1,275)", "250" ], [ "Tier 2", "General prov. 150 capped at 1.25% of 10k credit RWA = 125; specific prov. 90 = 0; 3.5y bond 250 × 60% = 150", "275" ] ]
    },
    { "p": "Ratios on ₹12,500 cr: CET1 **8.2%**, Tier 1 **10.2%**, Total **12.4%** (all clear 8 / 9.5 / 11.5%)."
    }
   ]
  },
  {
   "t": "Tier 2 traps & layer slots",
   "at": 413,
   "b": [
    { "p": "**General provisions** (standard/floating/unhedged FX/country) cap at **1.25% of credit RWA**; **specific provisions** = **0**."
    },
    { "p": "Last-5y Tier 2 bonds take **20% discount/year** (3.5y left = 40% off, **60%** counts)."
    },
    { "p": "Inside 9% minimum, max AT1 slot is **1.5%** of RWA. Extra AT1/T2 count, but **Tier 2 never plugs Tier 1**. Zero AT1 forces CET1 to plug Tier 1, shrinking CCB."
    },
    { "trap": "“Count the 40% discount or apply 1.25% to total RWA.” Wrong. 60% counts, and 1.25% is on **credit RWA**."
    }
   ]
  },
  {
   "t": "2026 Dividend Directions",
   "at": 752,
   "b": [
    { "p": "**Adjusted PAT** = PAT − **50% of Net NPA**. Godavari: PAT ₹200 cr − half of ₹120 cr Net NPA = **₹140 cr**."
    },
    { "p": "First dividend band: CET1 **above 8% + zed** up to **10% + zed** -> max **20% of Adjusted PAT** (overall cap: **75% of PAT**). Godavari (non-D-SIB, zed = 0, CET1 8.2%): 20% × ₹140 cr = **₹28 crore**."
    },
    { "p": "**D-SIB surcharges (zed)**: **SBI 0.8%**, **HDFC Bank 0.4%**, **ICICI Bank 0.2%** (all CET1). If Godavari were bucket 2 (zed 0.4%), floor shifts to **8.4%**, cutting dividend to **zero**."
    }
   ]
  },
  {
   "t": "Worked push: 20% RWA growth",
   "at": 892,
   "b": [
    { "p": "RWA grows 20% to **₹15,000 cr** (CET1 1,025; T1 1,275; Total 1,550)."
    },
    { "steps": [ [ "Ratios", "CET1 **6.83%**, T1 **8.5%**, CRAR **10.33%** (breaks CCB)." ], [ "Gaps", "CET1 short **175**; T1 short **150**; CRAR short **175**. Largest gap (**₹175 cr**) governs, in **CET1** only." ], [ "Conserve", "6.83% sits in 3rd CCB quarter (6.75 to 7.375%): retain **60%**; equity dividend **0**." ] ]
    }
   ]
  },
  {
   "t": "Pillar 2 add-on & D-SIB push",
   "at": 1127,
   "b": [
    { "p": "At ₹12,500 cr RWA (CET1 8.2%, CRAR 12.4%):"
    },
    { "sides": [ [ "+1% Pillar 2 add-on", "₹12.5 cr", "Bar rises to 12.5%; 0.1% gap = ₹12.5 cr. Includes stress tests." ], [ "D-SIB Bucket 2 (+0.4%)", "₹25 cr CET1", "CET1 bar rises to 8.4%; 0.2% gap = ₹25 cr; dividend = 0." ] ]
    },
    { "trap": "“AT1 bonds fix a CCB breach.” Wrong. Only **CET1** cures a CCB shortfall."
    }
   ]
  },
  {
   "t": "Leverage ratio & Pillar 1 vs 2",
   "at": 1376,
   "b": [
    { "p": "**Leverage Ratio** = **Tier 1 Capital ÷ Unweighted Exposure** (never total capital, never RWA). Floors: **4%** for **D-SIBs**, **3.5%** for **non-D-SIBs**."
    },
    { "calc": { "t": "Godavari: Tier 1 ₹1,275 cr ÷ ₹34,000 cr exposure", "keys": [ "1275", "÷", "34000", "×", "100", "=" ], "a": "3.75%", "note": "Passes non-D-SIB (3.5%); fails D-SIB (4%, needs ₹1,360 cr T1, short ₹85 cr)." }
    },
    { "p": "**Pillar 1** captures only **credit, market, operational** risk. **Pillar 2** covers IRRBB, credit concentration, liquidity, **settlement**, reputational, and **strategic** risk."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1660,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "CET1 ₹520 cr on ₹8,000 cr RWA. Ratio and minimum earnings conservation %?", "₹200 cr Tier 2 bond with 1.5 years left. Amount in Tier 2?", "Credit RWA ₹9,000 cr, market RWA ₹1,500 cr, operational charge ₹100 cr. Total RWA?", "Bucket-1 D-SIB (zed 0.2%) has 10.1% CET1. Max dividend % of Adjusted PAT?", "Tier 1 ₹1,350 cr (AT1 ₹270 cr), T1 ratio 9%, total assets ₹22,000 cr. CET1 and RWA?", "Between settlement, credit, operational, and strategic risk, which two are Pillar 1?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1660,
   "b": [
    { "ask": [ "**6.5%; retain 80%.** Sits in 2nd CCB quarter (above 6.125% to 6.75%).", "**₹40 crore.** 1 to 2 years left = 80% discount, so 20% counts.", "**₹11,750 crore.** Market ₹1,500 is ready RWA; only op charge ₹100 × 12.5 = 1,250.", "**Up to 20%.** Band shifts to >8.2% up to 10.2%; 10.1% sits inside.", "**CET1 ₹1,080 cr; RWA ₹15,000 cr.** 1,350 − 270; 1,350 ÷ 0.09 (ignore total assets).", "**Credit and operational.** Settlement and strategic sit in Pillar 2." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1920,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "RWA vs capital charge?", "Ready RWA enters as is; charges × 12.5" ], [ "General provisions Tier 2 cap?", "1.25% of credit RWA (specific prov. = 0)" ], [ "Tier 2 bond last-5y rule?", "20% discount/year (3.5y -> 60% counts)" ], [ "Adjusted PAT for dividends?", "PAT minus 50% of Net NPA" ], [ "D-SIB surcharges (zed)?", "SBI 0.8%, HDFC 0.4%, ICICI 0.2% (CET1)" ], [ "Multiple ratio shortfalls?", "Largest rupee gap governs; CCB needs CET1" ], [ "Leverage ratio formula & floor?", "Tier 1 ÷ unweighted exposure; 4% D-SIB, 3.5% others" ], [ "Pillar 1 vs settlement risk?", "Pillar 1: credit, market, op; settlement is Pillar 2" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] In the exam, the screen opens on one bank's full capital sheet with a dozen numbers, and then five linked questions, where a single slip in step one spoils the rest. Take a pen and your calculator. Tonight we work that page from top to bottom.
[17] First, check the bank you carried home from last class: total capital of one thousand one hundred crore on risk-weighted assets, RWA, of ten thousand crore. If RWA grows by twenty-five percent while capital stands still, what is the new total capital ratio?
[48] Ten thousand plus twenty-five percent is twelve thousand five hundred crore. One thousand one hundred divided by twelve thousand five hundred gives eight point eight percent, breaking even the bare nine percent minimum.
[61] In rupees, nine percent of twelve thousand five hundred is one thousand one hundred and twenty-five crore, leaving the bank twenty-five crore short. Notice the bank suffered no loss at all; rapid loan growth alone eats capital ratios.
[77] We have built four tools so far: the capital stack, credit RWA, the market-risk charge, and the operational-risk charge. Tonight all four meet on one page, Godavari Bank's year-end sheet.
## Chapter 1 · Reading the page before any sum
[91] Picture Godavari Bank's capital page in front of you. Before touching a single calculator key, what four checks should you make first?
[104] Sort the page with four quick checks. First, every capital item and which layer it belongs to. Second, every risk figure, checking whether it is already RWA or still a capital charge. Third, which bar applies, plain minimums, with the conservation buffer, or with an add-on. Fourth, what exact question is being asked.
[126] That second check, RWA versus capital charge, saves the most marks in the exam. A figure labelled RWA enters the total as it stands. A figure labelled a capital charge gets multiplied by twelve point five first. Same rupees, different label, and the paper deliberately mixes both.
[147] Read Godavari Bank's risk side first: credit RWA is ten thousand crore, the final market-risk capital charge is eighty crore, and the operational-risk capital charge is one hundred and twenty crore. What is Godavari's total RWA?
[173] Add the two charges first: eighty plus one hundred and twenty is two hundred crore. Multiply two hundred by twelve point five to get two thousand five hundred crore. Add credit RWA of ten thousand, and total RWA is twelve thousand five hundred crore. June twenty twenty-six set this exact style of case, combining credit RWA, a market charge, and three years of gross income on one page.
[200] Whenever the operational charge is not printed directly, the page gives three years of gross income instead: average only the positive years and take fifteen percent, just as we practised in the operational-risk class.
[213] If an older answer key shows a smaller total RWA, it divided the charges by nine percent using RBI's outdated Basel One rule. Today's RBI text multiplies by twelve point five, so always pick twelve point five when both appear. And read every row label carefully so you multiply only the charges, never ready RWA.
[236] Now scan the equity side of Godavari Bank's sheet: equity share capital three hundred crore and share premium two hundred and fifty; statutory reserves two hundred and eighty and other free reserves two hundred and forty-five; plus goodwill of fifty crore. Which one of those five items is not capital at all?
[260] Goodwill. Goodwill is an accounting figure on paper that vanishes if a bank fails, so it is deducted straight from common equity along with accumulated losses and other intangibles.
[271] Further down the sheet sit four more lines that we will sort with their exact rupee figures in a moment: perpetual non-cumulative preference shares, general provisions on standard assets, a Tier Two bond with three and a half years left, and specific provisions on bad loans.
[288] Finally, check the bar and the ask: we are testing both the minimums and the capital conservation buffer, and we need all three capital ratios plus the maximum equity dividend allowed.
[299] So before you touch a key in any case, read four things: capital and its layer, RWA or charge, which bar applies, and what is asked. And multiply only a charge by twelve point five.
## Chapter 2 · Five answers, one after another
[314] Now let us work Godavari Bank's five exam questions in order, holding total RWA at twelve thousand five hundred crore.
[327] Question one: calculate Godavari's common equity Tier One after the goodwill deduction. Take equity shares three hundred and share premium two hundred and fifty; add statutory reserves two hundred and eighty and free reserves two hundred and forty-five; then deduct goodwill of fifty. Pause if you need a second.
[361] Add the four equity items: three hundred plus two hundred and fifty is five hundred and fifty; plus two hundred and eighty is eight hundred and thirty; plus two hundred and forty-five is one thousand and seventy-five crore. Subtract goodwill of fifty crore, and common equity is one thousand and twenty-five crore.
[380] Question two: Additional Tier One, and total Tier One. Those perpetual non-cumulative preference shares of two hundred and fifty crore are the classic Additional Tier One instrument. Adding two hundred and fifty to common equity of one thousand and twenty-five, what is Tier One?
[404] One thousand and twenty-five plus two hundred and fifty equals one thousand two hundred and seventy-five crore of Tier One capital.
[413] Question three is where most papers plant their trap: Tier Two capital. Three items sit waiting: general provisions of one hundred and fifty crore, a Tier Two bond of two hundred and fifty crore with three and a half years left, and specific provisions on bad loans of ninety crore. Which items count, and for how much?
[445] Start with specific provisions of ninety crore: they are already earmarked for loans that have turned bad, so they are not free to absorb future shocks. Zero of that ninety crore counts.
[457] Next, general provisions count only up to one point two five percent of credit RWA, not total RWA. One point two five percent of ten thousand crore credit RWA is one hundred and twenty-five crore, so the one hundred and fifty crore of general provisions is capped down to one hundred and twenty-five crore.
[478] The exam may label this line general provisions and loss reserves. It covers standard-asset provisions, floating provisions, and provisions for unhedged foreign currency and country exposures, all under that same one point two five percent cap.
[493] Third, the Tier Two bond of two hundred and fifty crore. In its last five years it takes a twenty percent discount per year: with three to four years remaining, the discount is forty percent, so sixty percent counts. What is sixty percent of two hundred and fifty crore?
[517] Two hundred and fifty times zero point six is one hundred and fifty crore. Add capped general provisions of one hundred and twenty-five crore plus one hundred and fifty crore for the bond, and Tier Two capital is two hundred and seventy-five crore.
[532] Watch that wording trap: RBI's table lists the rate of discount. With three and a half years left, forty percent is the part knocked off, leaving sixty percent that counts; counting the forty percent by mistake costs the mark.
[546] Question four: compute all three ratios on twelve thousand five hundred crore of total RWA, using common equity one thousand and twenty-five, Tier One one thousand two hundred and seventy-five, and Tier Two two hundred and seventy-five. Feel free to pause while you run the three divisions.
[584] Check your three percentages. Common equity: one thousand and twenty-five divided by twelve thousand five hundred is eight point two percent. Tier One: one thousand two hundred and seventy-five over twelve thousand five hundred is ten point two percent. Total capital is one thousand two hundred and seventy-five plus two hundred and seventy-five, or one thousand five hundred and fifty crore, which over twelve thousand five hundred gives twelve point four percent.
[612] Lay all three against the buffer bars: eight point two clears eight, ten point two clears nine and a half, and twelve point four clears eleven and a half. Every bar is met.
[625] Notice the exam sometimes runs this backwards: it gives Tier One, Additional Tier One, and the Tier One ratio, and asks for common equity and total RWA. Common equity is simply Tier One minus Additional Tier One, and total RWA is Tier One divided by its ratio. If total assets are printed as a decoy, ignore them, because total assets never enter CRAR.
[651] Look one level deeper at Godavari's layers. Inside the nine percent minimum, common equity takes five and a half percent, Additional Tier One takes up to one point five, and Tier Two takes up to two percent. Godavari holds two percent Additional Tier One and two point two percent Tier Two, both slightly above those slots. Does that extra Additional Tier One and Tier Two still count in the reported ratios?
[682] Yes, both stay in once the minimum Tier One is met: extra Additional Tier One counts in Tier One, and extra Tier Two adds to total capital. What extra Tier Two can never do is fill a shortfall in Tier One, because the seven percent Tier One bar catches that.
[700] Remember where the capital conservation buffer comes from: only common equity left over after the minimums are met. Godavari's eight point two minus five point five leaves two point seven percent, and its Additional Tier One and Tier Two already fill their own slots, so two point seven comfortably clears the two point five percent buffer.
[721] If Godavari had zero Additional Tier One, its common equity would first have to plug that one point five percent Tier One gap, shrinking its leftover buffer from two point seven down to one point two percent: same eight point two common equity, yet a broken buffer.
[738] That exact slot came up in December twenty twenty-three, giving three RWA figures and asking for the maximum Additional Tier One admitted inside minimum Tier One: one point five percent of total RWA.
[752] Question five: equity dividend under RBI's twenty twenty-six Dividend Directions. Godavari's profit after tax is two hundred crore, and its net non-performing assets, net NPA, are one hundred and twenty crore. Start with adjusted profit after tax: what is it?
[778] Adjusted profit is profit after tax minus half of net NPA. Half of one hundred and twenty is sixty, and two hundred minus sixty gives one hundred and forty crore of adjusted profit.
[791] Now find the dividend payout band. Under the twenty twenty-six rules, the first paying band starts above eight percent common equity plus any D-SIB surcharge zed, up to ten percent plus zed, and allows up to twenty percent of adjusted profit. Godavari's common equity is eight point two percent and it is not a domestic systemically important bank, a D-SIB, so zed is zero. What is twenty percent of one hundred and forty crore?
[831] Twenty-eight crore. The overall ceiling of seventy-five percent of profit after tax is one hundred and fifty crore, well above twenty-eight, so twenty-eight crore is the maximum dividend Godavari can declare.
[844] Keep the two payout tables cleanly apart: the conservation buffer restriction bites at eight percent common equity or below, whereas the twenty twenty-six dividend bands start above eight plus zed and step upward.
[858] Quick sanity check before we stress-test Godavari: can extra Tier Two capital rescue a bank that is short on Tier One?
[870] No, because the seven percent Tier One bar requires common equity and Additional Tier One. Look back at how we built the layers: goodwill out of common equity, specific provisions out of Tier Two, general provisions capped at one point two five percent of credit RWA, and last-five-year bonds discounted twenty percent per year.
## Chapter 3 · The same bank, pushed
[892] Now comes the examiner's favourite twist: keep Godavari Bank's exact capital of one thousand and twenty-five common equity, one thousand two hundred and seventy-five Tier One, and one thousand five hundred and fifty total, then push one variable at a time.
[913] First push: next year Godavari's RWA grows twenty percent from twelve thousand five hundred crore while its capital does not move. Pause the video if you need a moment: what is the new RWA, and what are the three new ratios?
[943] Twelve thousand five hundred plus twenty percent is fifteen thousand crore. Divide each layer by fifteen thousand: common equity drops to six point eight three percent, Tier One to eight point five percent, and total capital to ten point three three percent.
[959] All three minimums of five and a half, seven, and nine are still met, yet the conservation buffer is broken, so the exam next asks how many crore of fresh capital Godavari needs, and of which kind.
[977] Work all three rupee gaps against fifteen thousand crore of RWA: eight percent for common equity, nine and a half percent for Tier One, and eleven and a half percent for total capital, subtracting what Godavari already holds. Pause the video to run all three gaps.
[1009] Start with common equity: eight percent of fifteen thousand is one thousand two hundred, minus one thousand and twenty-five gives a one hundred and seventy-five crore shortfall. For Tier One, nine and a half percent is one thousand four hundred and twenty-five, minus one thousand two hundred and seventy-five gives one hundred and fifty crore.
[1029] And for total capital, eleven and a half percent of fifteen thousand is one thousand seven hundred and twenty-five, minus one thousand five hundred and fifty gives one hundred and seventy-five crore.
[1041] When gaps differ, the largest gap decides, and it must be raised in common equity because the buffer accepts only common equity. Raising one hundred and seventy-five crore of common equity lifts all three ratios back to the bar at once, since common equity counts inside Tier One and total capital too.
[1060] Until Godavari raises that equity, check which quarter of the two point five percent conservation buffer six point eight three percent falls into. Each quarter steps up by zero point six two five percent from five and a half, so six point eight three sits in the third quarter, above six point seven five and up to seven point three seven five percent.
[1086] In that conservation band, the bank must retain at least sixty percent of its earnings, capping all distributions at forty percent. As for an equity dividend, because common equity is at or below eight percent, no equity dividend is allowed under the dividend bands.
[1104] Quick trap check: would issuing one hundred and fifty crore of fresh Additional Tier One bonds fix this buffer shortfall?
[1115] No. Tier One would climb to nine and a half percent, yet common equity would stay stuck at six point eight three, still short of eight. Only common equity fixes a buffer breach.
[1127] Second push: return to this year's Godavari Bank at twelve thousand five hundred crore RWA and twelve point four percent total capital. Suppose RBI prescribes a one percent Pillar Two add-on on top of the usual total-capital bar. Is twelve point four percent still enough?
[1150] No. The total-capital bar rises from eleven and a half to twelve point five percent, leaving twelve point four short by zero point one percent. Zero point one percent of twelve thousand five hundred crore is twelve point five crore.
[1165] That is Pillar Two in action: RBI judges each bank's own risk profile and raises that individual bank's bar above the standard minimum.
[1175] Under Pillar Two, banks also run stress tests to see whether capital still holds in a severe but plausible year, such as bad loans doubling, so they raise capital before a breach rather than after.
[1187] Third push: suppose Godavari were a D-SIB in bucket two. How much extra capital is added, and to which layer?
[1200] Zero point four percent extra common equity on top of the conservation buffer, raising the common-equity bar from eight to eight point four percent.
[1208] Godavari holds eight point two percent common equity on twelve thousand five hundred crore of RWA. What is its shortfall in rupees?
[1223] Zero point two percent of twelve thousand five hundred crore: twenty-five crore of common equity.
[1229] Notice what that same D-SIB bucket does to Godavari's dividend: with zed equal to zero point four, the zero-dividend floor rises from eight to eight point four percent, and eight point two now falls inside it.
[1246] Zero dividend allowed. Exact same bank, exact same profit, yet being a bucket-two D-SIB closes the dividend tap.
[1255] Recall the three Indian banks carrying that surcharge today: State Bank of India at zero point eight percent, HDFC Bank at zero point four percent, and ICICI Bank at zero point two percent.
[1267] December twenty twenty-six set D-SIB surcharges in the same exam as an RWA and capital-ratio case, so be ready to combine both on one sheet.
[1278] One quick audit check. A colleague's worksheet for Godavari shows total RWA of twelve thousand two hundred and twenty-two crore, Tier Two of four hundred and ninety crore, and a row labelled Tier Three capital nil. What three slips did your colleague make?
[1307] First, twelve thousand two hundred and twenty-two came from dividing the charges by nine percent instead of multiplying by twelve point five, which gives twelve thousand five hundred. Second, four hundred and ninety counted all three Tier Two items at face value instead of two hundred and seventy-five. Third, Tier Three was abolished under Basel Three and has no place on the sheet.
[1330] Step back and compare our three pushes, twenty percent growth, the one percent Pillar Two add-on, and the bucket-two D-SIB surcharge: which one demanded the most fresh capital, and how much?
[1353] Growth by far: one hundred and seventy-five crore of common equity, against twelve point five crore for Pillar Two and twenty-five crore for the D-SIB bucket. When RWA grows or a Pillar Two or D-SIB bar rises, price every shortfall in rupees; the largest gap governs, and a buffer gap takes only common equity.
## Chapter 4 · The second ruler, and what neither ruler sees
[1376] Now turn to the final line on Godavari Bank's sheet, the second capital ruler: the leverage ratio.
[1387] Godavari's Tier One capital is one thousand two hundred and seventy-five crore, and its unweighted exposure measure for the leverage ratio is thirty-four thousand crore. What is its leverage ratio?
[1407] Tier One divided by exposure: one thousand two hundred and seventy-five over thirty-four thousand gives three point seven five percent.
[1416] Watch how the floor changes by bank type: for a non-D-SIB the floor is three point five percent, so Godavari passes; as a D-SIB the floor is four percent, so Godavari fails with the exact same Tier One.
[1431] Read negative wording carefully in the exam: banks other than D-SIBs means three point five percent, not four.
[1439] Now run the leverage ratio in reverse. As a D-SIB facing a four percent floor, what is the maximum exposure Godavari can carry on one thousand two hundred and seventy-five crore of Tier One?
[1460] One thousand two hundred and seventy-five divided by zero point zero four gives thirty-one thousand eight hundred and seventy-five crore. Godavari is carrying thirty-four thousand crore, over two thousand crore above what its Tier One supports.
[1475] And to support thirty-four thousand crore of exposure at four percent, Godavari needs four percent of thirty-four thousand, which is one thousand three hundred and sixty crore of Tier One, leaving it eighty-five crore short.
[1488] Keep two leverage traps out of your way: the numerator is always Tier One, never total capital; and the denominator is always the unweighted exposure measure, never RWA. Dividing by twelve thousand five hundred RWA gives ten point two percent, which is the Tier One ratio, not leverage.
[1508] Banks need both rulers because CRAR trusts risk weights while the leverage ratio trusts no weights at all, counting every rupee of exposure equally. A bank can look healthy at twelve point four percent total capital and still breach a four percent leverage floor.
[1524] There is a second blind spot in CRAR, beyond weights: Pillar One counts only three risks. Which three?
[1536] Credit risk, market risk, and operational risk: RBI's three specified Pillar One risks.
[1542] Everything else moves to Pillar Two. RBI's list of risks not captured or not fully captured under Pillar One includes interest rate risk in the banking book, credit concentration risk, liquidity risk, settlement risk, reputational risk, and strategic risk.
[1559] Settlement risk trips up many candidates. A failed securities or forex trade does draw a small counterparty credit charge after five working days, yet settlement risk is still not one of the three named Pillar One risks and stays firmly on RBI's Pillar Two list.
[1577] Test yourself on an exam-style list: strategic, operational, settlement, and market risk. Which two are not specifically captured by Pillar One?
[1592] Strategic risk and settlement risk, because operational and market are two of the three Pillar One risks.
[1599] Now flip the question: among settlement, credit, operational, and systemic risk, which two are well captured by Pillar One?
[1613] Credit risk and operational risk. December twenty twenty-five asked that exact concept both ways in two separate questions.
[1622] Read the polarity word twice, whether it asks well captured or not captured, because settlement risk is the planted distractor both ways.
[1632] Final check before the exam round: in the leverage ratio, which capital sits on top and what sits below?
[1643] Tier One on top, unweighted exposure below. That is leverage: four percent for D-SIBs and three and a half for others. And Pillar One covers only credit, market, and operational, leaving settlement and strategic in Pillar Two.
## Past-exam round
[1660] Now an eight-question exam round with fresh figures across every trap on this page. Keep a rough tally. Question one: common equity is five hundred and twenty crore on RWA of eight thousand crore. What is the ratio, and what percentage of earnings must the bank conserve?
[1688] Six point five percent, which sits in the second buffer quarter, above six point one two five and up to six point seven five, so the bank must conserve eighty percent of earnings. Next, question two: a Tier Two bond of two hundred crore has one and a half years left to maturity. How many crore count in Tier Two?
[1715] Forty crore: with one to two years left, eighty percent is discounted, so twenty percent counts. Next, question three: general provisions are three hundred crore and credit RWA is sixteen thousand crore. How much enters Tier Two?
[1739] Two hundred crore, capped at one point two five percent of sixteen thousand crore credit RWA. Next, question four: credit RWA is nine thousand crore, market-risk RWA is one thousand five hundred crore, and the operational-risk charge is one hundred crore. What is total RWA?
[1768] Eleven thousand seven hundred and fifty crore: one thousand five hundred is already labelled RWA so it enters as is, while only the one hundred crore charge multiplies by twelve point five to one thousand two hundred and fifty. Next, question five: a non-D-SIB has Tier One of seven hundred crore and exposure of twenty thousand crore. Does it meet the leverage floor?
[1801] Yes, right on the line at three point five percent. Next, question six: a D-SIB in bucket one has common equity of ten point one percent. What is its maximum dividend percentage of adjusted profit?
[1824] Up to twenty percent of adjusted profit: bucket one sets zed at zero point two, shifting the first paying band to above eight point two up to ten point two, and ten point one sits inside it. Next, question seven, working backwards: Tier One is one thousand three hundred and fifty crore, Additional Tier One inside it is two hundred and seventy crore, the Tier One ratio is nine percent, and total assets are twenty-two thousand crore. Find common equity and total RWA.
[1870] Common equity is one thousand three hundred and fifty minus two hundred and seventy, which is one thousand and eighty crore; total RWA is one thousand three hundred and fifty divided by zero point zero nine, or fifteen thousand crore, ignoring the total-assets decoy. Last one, question eight: total capital is one thousand one hundred and fifty crore. What is the maximum RWA the bank can carry while holding eleven and a half percent?
[1908] Ten thousand crore, from one thousand one hundred and fifty divided by zero point one one five. If a question went wrong, replay only its step: Tier Two caps, shortfall gaps, or leverage.
## The page from memory
[1920] Without looking at the sheet now: before you calculate, what four things do you read on it?
[1930] Every capital line and its layer, ready RWA versus capital charges, which bar applies, and what is asked; then multiply only the charges by twelve point five. What keeps the layers clean?
[1946] Goodwill out of common equity, specific provisions out of Tier Two, general provisions capped at one point two five percent of credit RWA, and Tier Two bonds discounted twenty percent each year in their last five years. When a bank is pushed?
[1965] Price every layer's shortfall in rupees, let the largest gap govern, and fill any buffer shortfall only with common equity; a Pillar Two add-on or a D-SIB bucket raises the bar, and zed moves the dividend bands. And the second ruler and the blind spots?
[1986] Leverage is Tier One over unweighted exposure, four percent for D-SIBs and three and a half for others, and Pillar One covers only credit, market and operational risk, leaving settlement and strategic risk in Pillar Two.
## Close
[2001] Do those four checks in that order, and a full capital case becomes routine: clean layers, shortfalls in rupees, the leverage ratio, and the dividend bands.
[2011] One number for the way home. A bank holds a bond portfolio worth five hundred crore with a daily volatility of one percent. If a bad day sits two point three three standard deviations away, roughly how many crore could it lose on that single bad day?
[2028] Next class we step inside the dealing room: how Value at Risk measures that bad day, who watches the dealers, and the limits that stop one bad session turning into a disaster.
[2039] That was one full capital page with five linked answers. Sleep on it. Tomorrow's scene is the dealing room.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
