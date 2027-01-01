# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D07 · 2027-01-01 21:19 IST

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
 "id": "D07",
 "title": "Economic capital, RAROC & risk aggregation",
 "line": "Plan sustainable profit, separate EL from UL, and aggregate economic capital.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Profit, bank models & capital", "arms": [ [ "Profit levers", [ "Form B (Sec 29): 3 income, 3 cost levers", "Bond sale loss deducts in Schedule 14", "RBI statutory reserve: ≥ 25% net profit" ] ], [ "Bank models", [ "SFB: ₹300 cr equity, 15% CRAR, 60% PSL", "Payments Bank: ₹100 cr, ₹2L CASA, no loans", "NaBFID: ₹1L cr cap, no public deposits" ] ], [ "EL, UL & RAROC", [ "EL = PD × EAD × LGD (pricing & provisions)", "Capital absorbs Unexpected Loss (UL) only", "RAROC = (Return − EL) ÷ Economic Capital" ] ], [ "Risk aggregation", [ "Aggregate via √(C1² + C2² + 2ρC1C2)", "Benefit shrinks to zero as ρ → +1", "ICAAP sits under Pillar 2, yearly review" ] ] ] }
    }
   ]
  },
  {
   "t": "Six levers of bank profit",
   "at": 73,
   "b": [
    { "p": "Under **Section 29** of the Banking Regulation Act, P&L is **Form B**: 3 income levers (**Sch 13** interest earned; **Sch 14** fees & treasury gains) and 3 cost levers (**Sch 15** interest paid; **Sch 16** staff & operating costs). Core plans rely on steady interest and fees, not one-off bond gains."
    },
    { "p": "A net loss on selling investments is a **deduction in Schedule 14**; provisions sit before net profit. Extra G-secs carry 0% credit risk weight (thin yield); unsecured NPAs after provisions can carry up to **150%** risk weight."
    },
    { "trap": "BR Act sets a 20% reserve floor, but **RBI asks commercial banks for ≥ 25%** of net profit to the statutory reserve."
    }
   ]
  },
  {
   "t": "Small Finance & Payments Banks",
   "at": 220,
   "b": [
    { "p": "Narasimham Committees (1991, 1998) cut SLR from 38.5% and CRR from 15%. On 1 Apr 2020, 10 PSBs merged into 4, leaving **12 PSBs**."
    },
    { "head": [ "Feature", "Small Finance Bank (SFB)", "Payments Bank" ], "row": [ [ "Min equity & CRAR", "₹300 cr (UCB ₹150→300 in 5y); 15%", "₹100 cr; 15% CRAR; ≥ 3% leverage" ], [ "Deposits & lending", "Lends; ≥ 50% loans ≤ ₹25 lakh", "CASA max ₹2 lakh; NO loans or cards" ], [ "PSL / G-sec rule", "60% of ANBC/CEOBE (from 2025 to 26)", "≥ 75% of deposits (post-CRR) in ≤ 1y G-secs" ] ]
    },
    { "p": "SFB → Universal Bank (3 Dec 2026 rules): 5 yrs scheduled, profit last 2 yrs, GNPA ≤ 3%, NNPA ≤ 1%, listed, net worth ₹1,000 cr, avg assets ₹50,000 cr (4 quarters)."
    },
    { "trap": "SFB priority sector target is **60%** today, not the old 75%."
    }
   ]
  },
  {
   "t": "Priority sector caps & NaBFID",
   "at": 292,
   "b": [
    { "head": [ "Priority sector / Institution", "Current limit or rule" ], "row": [ [ "School / small-town hospital", "School up to ₹8 cr (was ₹5 cr); hospital ₹12 cr" ], [ "Education loan / solar power", "Education ₹25 lakh (was ₹20L); solar ₹10L home / ₹35 cr firm" ], [ "PSL shortfall (RIDF)", "Deposited with NABARD in Rural Infrastructure **Development** Fund" ], [ "NaBFID (2021 Act)", "1 of 5 RBI AIFIs (with EXIM, NABARD, NHB, SIDBI); ₹1 lakh cr cap; bonds/loans only, **no public FDs**" ] ]
    },
    { "trap": "In RIDF, D stands for **Development**, never Deployment."
    }
   ]
  },
  {
   "t": "Expected loss vs unexpected loss",
   "at": 465,
   "b": [
    { "p": "Expected Loss (**EL**) = Probability of Default (**PD**) × Exposure at Default (**EAD**) × Loss Given Default (**LGD**)."
    },
    { "calc": { "t": "₹200 crore book, 1% PD, 40% LGD", "keys": [ "200", "×", "0.01", "×", "0.40", "=" ], "a": "₹0.80 cr (₹80 lakh)" }
    },
    { "sides": [ [ "Average yearly loss", "Expected Loss (EL)", "Covered by **loan pricing and provisions**, never capital." ], [ "Bad-year tail spike", "Unexpected Loss (UL)", "Absorbed by **capital** up to a chosen confidence level." ] ]
    },
    { "trap": "“Capital covers expected loss.” False. Pricing and provisions cover EL; capital covers UL."
    }
   ]
  },
  {
   "t": "Regulatory vs economic & RAROC",
   "at": 552,
   "b": [
    { "p": "**Regulatory capital** is RBI’s floor: 9% CRAR + 2.5% CCB = **11.5%**. **Economic capital** is the bank’s own estimate for UL across all material risks under Pillar 2 **ICAAP** (Board-approved, reviewed yearly)."
    },
    { "p": "ROA (15 ÷ 1500 = 1%) and ROE (15 ÷ 150 = 10% at 10× leverage) ignore risk. Under **RAPM** (Risk-Adjusted Performance Measurement):"
    },
    { "sides": [ [ "Risk-Adjusted Return on Capital", "RAROC", "`(Return − EL) ÷ Economic Capital`. Puts all lines on equal footing; matches revenue, cost, and risk." ], [ "Return on Risk-Adjusted Capital", "RORAC", "`Ordinary Return ÷ Risk-Adjusted Capital` (does not deduct EL first)." ] ]
    }
   ]
  },
  {
   "t": "Risk aggregation: square root",
   "at": 683,
   "b": [
    { "p": "Combine economic capital at the same horizon and confidence: `√(C1² + C2² + 2 × ρ × C1 × C2)`. Corporate ₹60 cr, Retail ₹80 cr: at `ρ = +1`, total is ₹140 cr (stress tests drop the benefit). At `ρ = 0.5`: `√(10000 + 4800) = **₹121.66 cr**`."
    },
    { "calc": { "t": "Total capital at ρ = 0 (3600 + 6400 = 10000)", "keys": [ "10000", "√" ], "a": "₹100 crore", "note": "Diversification benefit = 140 − 100 = ₹40 crore saved." }
    },
    { "trap": "Never forget the square root key or average 60 and 80 to get 70. As ρ → +1, diversification benefit shrinks to zero."
    }
   ]
  },
  {
   "t": "Worked case: zonal office",
   "at": 861,
   "b": [
    { "p": "Desk A (corporate): ₹500 cr, PD 2%, LGD 50%, capital ₹45 cr. Desk B (retail): ₹400 cr, PD 1.5%, LGD 40%, capital ₹60 cr. Plus ₹100 cr G-secs (0% default risk: leave out)."
    },
    { "steps": [ [ "Total EL", "A (500×2%×50% = 5) + B (400×1.5%×40% = 2.4) = **₹7.4 crore**." ], [ "Capital at ρ = 0", "√(45² + 60²) = √(2025 + 3600) = √5625 = **₹75 cr** (₹30 cr saved)." ], [ "Capital at ρ = 0.5", "√(5625 + 2×0.5×45×60) = √8325 = **₹91.24 cr** (**+₹16.24 cr** more)." ], [ "Fair comparison", "Use **RAROC** to compare desks against risk capital." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1011,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Which full form is wrong: RAROC (Risk-Adjusted Return on Capital), RORAC (Return on Risk-Adjusted Capital), or RAPM (Risk-Adjusted Pricing Model)?", "RAROC statements: (1) puts all lines on equal footing; (2) matches revenue, cost, and risk over one period; (3) higher RAROC with lower rupee profit can be better. Which are correct?", "Not permitted for a Payments Bank: demand deposits up to ₹2 lakh, 75% in short G-secs, or credit cards for salaried customers?", "Exposure ₹50 crore, PD 2%, LGD 60%. Find Expected Loss in lakh.", "Desk X needs ₹50 crore capital, Desk Y ₹120 crore, ρ = 0. Find total capital.", "A borrower turns NPA mid-year. Does interest keep accruing, and where does a net loss on bond sales show?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1011,
   "b": [
    { "ask": [ "**RAPM.** It stands for Risk-Adjusted **Performance Measurement**.", "**All three.** Return is judged against the capital its risk requires.", "**Credit cards.** A Payments Bank cannot lend.", "**₹60 lakh.** 50 × 0.02 × 0.60 = ₹0.60 crore = ₹60 lakh.", "**₹130 crore.** √(2500 + 14400) = √16900 = ₹130 crore (saves ₹40 crore).", "**No accrual on NPA; bond sale loss deducts in Schedule 14 (other income).**" ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1190,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Statutory reserve transfer (RBI)?", "≥ 25% of net profit (BR Act min 20%)" ], [ "SFB equity, CRAR & PSL target?", "₹300 cr, 15% CRAR, 60% of ANBC/CEOBE" ], [ "Payments Bank deposit cap & loans?", "₹2 lakh CASA; no loans or credit cards" ], [ "NaBFID public fixed deposits?", "Not allowed (bonds & institutional loans)" ], [ "What covers EL vs UL?", "EL: pricing & provisions; UL: capital" ], [ "Regulatory capital floor in India?", "11.5% (9% CRAR + 2.5% CCB)" ], [ "RAROC vs RORAC?", "RAROC deducts EL first; RORAC does not" ], [ "Economic capital aggregation formula?", "√(C1² + C2² + 2 × ρ × C1 × C2)" ], [ "Where does ICAAP sit?", "Pillar 2 (Board-approved, yearly review)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Bengaluru, South Bank's planning room. The year's results are on the table, two regional heads are waiting their turn, and both regions report the exact same profit: forty crore each.
[13] Before we open those two folders, one quick warm-up from last class: a duration gap of one point five, rate-sensitive assets, RSA, six thousand crore, equity six hundred crore, and the standard two-hundred-basis-point shock. What is the per cent fall in equity?
[39] One point five times six thousand, times two per cent, is one hundred eighty crore. Divided by six hundred, that is thirty per cent. Past twenty, so an outlier.
[50] Now look at those two forty-crore regions. Guntur earned its forty crore on steady interest and fees. Vizag made half of its profit selling bonds when yields fell.
[61] Which forty crore would you put in next year's plan?
[68] Keep that thought. The profit and loss account shows what a bank actually plans.
## Chapter 1 · The six levers of profit
[73] Under section twenty-nine of the Banking Regulation Act, every bank prepares its profit and loss account in Form B, which you built in the first class of this module.
[83] Six levers sit on it. Three to grow: interest earned, schedule thirteen; fees and commission; and treasury gains. Both of the last two sit in schedule fourteen, other income.
[94] Three to control: interest paid, schedule fifteen; staff costs; and other operating expenses, both in schedule sixteen.
[103] Is profit planning just pushing income up and cutting every cost?
[110] No. The levers pull against each other, and chasing yield blindly adds risk. Profit planning means profit that lasts, at a level of risk the Board accepts.
[121] So, Vizag. Treasury gains move with interest rates. When yields rise, the same line turns into a loss on sale, shown as a deduction in schedule fourteen.
[131] That is why Guntur's steady interest and fees go in the core plan, and Vizag's bond gain does not.
[138] A bank could play safe: lend little and hold extra Government securities beyond its SLR, the statutory liquidity ratio. What happens to profit?
[150] Government securities carry zero credit risk weight, so they are safe and easy to sell. But they yield less than loans, so profit stays thin.
[159] Now the opposite: lend recklessly, and the bad loans hit twice.
[163] First, interest on an NPA, a non-performing asset, stops being booked. Second, provisions are charged before net profit, cutting profit and Tier one capital.
[174] And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
[181] One rule builds capital from profit. The Banking Regulation Act asks for twenty per cent of net profit to the reserve fund; RBI asks commercial banks for at least twenty-five per cent to the statutory reserve.
[195] Examiners offer twenty as the RBI figure. Twenty is the Act's minimum; twenty-five is what RBI asks of commercial banks.
[204] Quick check. A net loss on selling investments: where does it show in Form B?
[213] As a deduction in schedule fourteen, other income. And provisions sit above the line, before net profit.
## Chapter 2 · Who competes for that profit
[220] To see how Indian banks got here, look back to the Narasimham Committee reforms, the first in nineteen ninety-one and the second in nineteen ninety-eight.
[229] They cut the money locked away: SLR came down from thirty-eight and a half per cent, and CRR, the cash reserve ratio, from fifteen. Interest rates were freed, and prudential norms came in.
[243] Today, universal banks share the field with differentiated banks: small finance banks and payments banks.
[249] A small finance bank, an SFB, serves small businesses, small and marginal farmers, and micro units. It must keep a capital ratio of at least fifteen per cent.
[260] Its minimum paid-up equity is now three hundred crore, up from two hundred. An urban co-operative bank converting starts at one hundred fifty and reaches three hundred within five years.
[271] From twenty twenty-five twenty-six, its priority sector target fell from seventy-five per cent to sixty per cent of ANBC, adjusted net bank credit, or the off-balance-sheet equivalent, whichever is higher.
[285] Old and new figures sit side by side in the options. Seventy-five is the old one; sixty is today's.
[292] One minute for the priority sector itself, because papers like its amounts, and they were raised. A school building, up to eight crore; it was five. A hospital in a smaller town, twelve crore. An education loan, twenty-five lakh; it was twenty.
[308] Solar power: ten lakh for one household, thirty-five crore for a company that makes it.
[314] And a bank that misses its target puts the missing money into a fund with NABARD, the RIDF. Is the D for Development, or for Deployment?
[328] Development. Rural Infrastructure Development Fund. Deployment is the wrong option they plant.
[333] And at least half its loan book must be loans of up to twenty-five lakh per borrower.
[339] Can a small finance bank become a universal bank? Yes, if it applies. RBI wrote the conditions again on the third of December, twenty twenty-six.
[349] Five good years as a scheduled bank. Profit in the last two years. In both of them, gross NPA not above three per cent, and net NPA not above one. Its shares are listed.
[362] And size: a net worth of one thousand crore, and average total assets of fifty thousand crore over the last four quarters.
[370] A payments bank needs one hundred crore of equity, a fifteen per cent capital ratio, and a leverage ratio of at least three per cent. For this bank, that means net worth divided by what it owes to outsiders.
[384] It takes only current and savings deposits, up to two lakh per customer. It cannot lend, and it cannot issue credit cards.
[392] After CRR, at least seventy-five per cent of its deposits go into Government securities of up to one year.
[399] Which of these may a payments bank do: give a gold loan, issue a credit card, or open a savings account?
[410] Only the savings account. The other two are lending.
[414] That covers small finance and payments banks. Next, for long-term infrastructure, Parliament set up Nab-fid, the National Bank for Financing Infrastructure and Development, under a twenty twenty-one Act.
[427] It is one of five all-India financial institutions regulated by RBI, alongside EXIM Bank, NABARD, the National Housing Bank, and SIDBI, the Small Industries Development Bank of India. Its authorised capital is one lakh crore.
[442] Does Nab-fid take fixed deposits from the public, like a commercial bank?
[449] No. It raises money through bonds and loans from Government, banks and institutions, never deposits from the public.
[457] And for scale, on the first of April twenty twenty, ten public sector banks merged into four, leaving twelve.
## Chapter 3 · Expected loss, unexpected loss, and capital
[465] Now step back to South Bank's loan book and its risk. Every loan book loses something on average each year, and that average is the expected loss, EL.
[475] Expected loss equals PD, the probability of default, times EAD, the exposure at default, times LGD, the loss given default.
[485] Take a book of two hundred crore, a one per cent chance of default, and forty per cent lost if it defaults.
[492] Two hundred times one per cent is two. Times forty per cent gives zero point eight crore, which is eighty lakh.
[499] Is bank capital kept to absorb expected loss?
[506] No. Expected loss is a cost of doing business. Loan pricing and provisions cover it, never capital.
[513] In a bad year, losses spike far above the average. That tail is the unexpected loss, UL, and capital exists to absorb it, up to a chosen confidence level.
[524] Examiners swap the two in statement questions, or say capital covers expected loss. Remember: pricing and provisions cover EL; capital covers UL.
[536] Risk is the spread of losses around EL. Two books with the same EL can need very different capital.
[543] Large corporate loans tied to one business cycle fall together; many small retail loans do not. The corporate book has the wider tail.
[552] Two capital numbers are easy to mix up. Regulatory capital is RBI's floor: nine per cent CRAR, the capital to risk-weighted assets ratio, plus the two and a half per cent capital conservation buffer, eleven and a half in all.
[567] Economic capital is the bank's own estimate of what it needs to absorb unexpected losses across all its material risks. The two are not the same number.
[577] Return on assets, ROA, and return on equity, ROE, ignore this link between risk and capital.
[584] Both are quick sums. Net profit fifteen crore, total assets fifteen hundred, equity one hundred fifty. What are ROA and ROE?
[602] Fifteen by fifteen hundred is one per cent. Fifteen by one hundred fifty is ten per cent.
[608] Assets are ten times equity here, so ROE is ten times ROA. That is leverage at work.
[615] That is why banks use RAROC, risk-adjusted return on capital: a return measured against the capital that the risk needs.
[623] Do not mix it with RORAC, return on risk-adjusted capital. RAROC takes expected loss off the return, then divides by economic capital. RORAC divides an ordinary return by risk-adjusted capital. The family name for such measures is RAPM, risk-adjusted performance measurement.
[644] Papers ask the full forms and that difference.
[646] Two statements about RAROC came in several shifts of one exam. It puts every business line on an equal footing, and it matches revenue, cost and risk over one period.
[657] And more than once they asked why RAROC beats ROA, ROE, or return on capital: because it accounts for the risk taken to earn the return.
[667] A quick picture. Corporate earns twelve crore on one hundred crore of capital; retail earns nine crore on fifty. Profit favours corporate; per rupee of capital, retail earns eighteen paise to corporate's twelve.
[681] The full RAROC sums come next class.
## Chapter 4 · Capital that adds up by its square root
[683] South Bank measures economic capital separately for corporate lending and retail lending. Can it just add the two?
[694] Only if both always hit their worst losses together: a correlation, rho, of plus one. Otherwise the total is smaller.
[703] To combine them properly, the bank first uses the same horizon and confidence level for both, then allows for the correlation between them.
[711] Think of it like a right-angled triangle when risks are unrelated: square each capital, add them, add two times rho times the first times the second for the overlap, and take the square root.
[723] Corporate needs sixty crore, retail eighty. With rho plus one, sixty plus eighty: one hundred forty crore.
[731] Now rho zero; the last term drops out. Sixty times sixty, three thousand six hundred. Eighty times eighty, six thousand four hundred.
[741] Add them to get ten thousand. Take the square root: one hundred crore.
[745] One hundred forty minus one hundred: forty crore saved. That is the diversification benefit.
[753] Two slips: forgetting the square root key, and averaging sixty and eighty to get seventy.
[759] Now the two books overlap in the same sectors, and rho rises to zero point five. Profit stays the same.
[765] Two times zero point five times sixty times eighty is four thousand eight hundred. Add that to ten thousand for fourteen thousand eight hundred. Take the square root: one hundred twenty-one point six six crore.
[778] Same profit, yet concentration pushed capital from one hundred to one hundred twenty-one point six six.
[785] And in a stress test, banks often drop the benefit altogether and simply add, because in a crisis correlations jump.
[793] Your turn. Agriculture needs thirty crore, MSME lending, to micro, small and medium enterprises, needs forty crore, with rho zero. What is total capital?
[820] Fifty crore. Nine hundred plus sixteen hundred is two thousand five hundred, and its square root is fifty. Twenty crore saved.
[828] In the rules, this sits in Pillar two, the supervisory review: every bank keeps a Board-approved eye-cap, its internal capital adequacy assessment process, reviewed at least once a year. It covers risks beyond Pillar one's minimum capital and allocates capital by each line's risk, not its size.
[848] Quick check. As rho moves towards plus one, does the diversification benefit grow or shrink?
[857] It shrinks to nothing, because the losses arrive together.
## Close
[861] Now a zonal office with two lending desks, and one figure that has no business being there. Find it.
[867] Desk A, corporate: exposure five hundred crore, PD two per cent, LGD fifty per cent, economic capital forty-five crore. Desk B, retail: four hundred crore, PD one and a half per cent, LGD forty per cent, capital sixty crore. Plus one hundred crore in Government securities.
[888] Step one: find total expected loss.
[903] Leave the Government securities out, as their default risk is zero. Desk A: five hundred times two per cent times fifty per cent is five crore. Desk B: four hundred times one and a half per cent times forty per cent is two point four. Total: seven point four crore.
[920] Step two: pause the video to key in the square root: find total capital at rho zero, and the diversification benefit.
[940] Forty-five squared is two thousand twenty-five; sixty squared is three thousand six hundred. Sum: five thousand six hundred twenty-five; square root: seventy-five crore. One hundred five minus seventy-five gives thirty crore saved.
[954] Step three: a slowdown lifts rho to zero point five. Pause if you want to key in the square root: how much more capital does the zonal office need?
[978] Two times zero point five times forty-five times sixty is two thousand seven hundred. Add to five thousand six hundred twenty-five for eight thousand three hundred twenty-five; square root: ninety-one point two four crore. That is sixteen point two four crore more.
[995] Step four: to compare the two desks fairly once capital is allocated, should you use ROA, ROE, or RAROC?
[1007] RAROC: each desk's return against the capital its risk needs.
[1011] Seven questions before the map. Have the calculator ready for the sums.
[1018] First, a full-form check. Which full form is wrong: RAROC as risk-adjusted return on capital, RORAC as return on risk-adjusted capital, or RAPM as risk-adjusted pricing model?
[1037] RAPM. It stands for risk-adjusted performance measurement, and you will work it with numbers next class.
[1043] Second, three statements about RAROC. One: it treats all business lines on an equal footing. Two: it matches revenue, cost, and risk over a period. Three: a desk with higher RAROC but lower rupee profit can still be the better desk. Which are correct?
[1065] All three. Return is judged against the capital its risk needs, not by rupee size.
[1071] Third. Which is not permitted for a payments bank: demand deposits up to two lakh, seventy-five per cent in short Government securities, or credit cards for salaried customers?
[1086] The credit cards. A payments bank cannot lend.
[1089] Fourth, no options. Exposure fifty crore, PD two per cent, LGD sixty per cent. What is the expected loss, in lakh?
[1110] Sixty lakh. Fifty times two per cent is one crore; times sixty per cent is zero point six crore, which is sixty lakh.
[1119] Fifth, no options. Desk X needs fifty crore of capital, desk Y one hundred twenty, rho zero. What is total capital?
[1143] One hundred thirty crore. Two thousand five hundred plus fourteen thousand four hundred is sixteen thousand nine hundred; its square root, one hundred thirty. Forty saved.
[1152] Sixth. What is a small finance bank's priority sector target today?
[1161] Sixty per cent of ANBC or the off-balance-sheet equivalent, whichever is higher. Seventy-five was the old figure.
[1169] Seventh. A borrower turns NPA mid-year. Does interest keep being booked, and where does a net loss on bond sales go?
[1184] Booking stops on the NPA. The bond loss is a deduction in schedule fourteen, other income.
[1190] Four ideas went up on today's board. Say all four out loud before they light up.
[1201] Six levers and sustainable profit; the bank models and their limits; expected loss against unexpected loss; and capital that adds up by its square root.
[1211] Before next class, try this practice sum: desk capitals of thirty and forty crore, with rho zero point five. Find total capital.
[1220] And for next class: once capital is allocated to a business line, how do we test whether its profit beats the hurdle?
[1232] Profit you can repeat, a loss curve with two halves, and capital that adds up by its square root. Next class, every rupee of that capital has to earn a return.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
