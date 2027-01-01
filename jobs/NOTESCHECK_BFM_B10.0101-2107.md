# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B10 · 2027-01-01 21:07 IST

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
 "id": "B10",
 "title": "Expected Loss, Altman Z-Score, CreditMetrics",
 "line": "Govern credit risk, compute Expected Loss, and apply three classic credit models.",
 "video": "02VzyxCZU60",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Credit risk measurement", "arms": [ [ "Sources & governance", [ "Five sources; default vs downgrade risk", "Board, RMCB, CRMC, CRMD pyramid", "Independent CRO with zero business targets" ] ], [ "Appraisal & rating", [ "Five pre-sanction identification tools", "Rate all exposures; separate assign and approve", "Corporate 4 families vs retail scoring" ] ], [ "Expected Loss (EL)", [ "EL = PD × LGD × EAD", "LGD = 1 − recovery; EAD uses CCF", "Pricing & provisions cover EL; capital covers UL" ] ], [ "Three classic models", [ "CreditMetrics: JP Morgan transition matrix", "KMV: equity as call option, EDF", "Altman Z-score: 5 ratios, higher is safer" ] ] ] }
    }
   ]
  },
  {
   "t": "Five sources and two parts",
   "at": 116,
   "b": [
    { "p": "Credit risk is loss when a borrower’s or counterparty’s credit quality weakens. Under RBI’s 12 Oct 2002 Guidance Note (strictly followed under 2025 Directions, updated 1 Oct 2026), it arises in **five places**: direct loans, crystallised guarantees/LCs, treasury counterparty default, securities settlement failure, and cross-border sovereign transfer curbs."
    },
    { "sides": [ [ "Cannot or will not pay", "Default risk", "Includes overdue or delayed instalments well before NPA status." ], [ "Quality weakens", "Downgrade / spread risk", "Bond or portfolio value drops without outright default." ] ]
    },
    { "trap": "“Delayed borrower instalments are liquidity or operational risk.” No. Link payment delays straight to **credit risk**."
    }
   ]
  },
  {
   "t": "Four tiers and independent CRO",
   "at": 248,
   "b": [
    { "p": "Four stages (identify, measure, monitor/control, mitigate) rest on Policy, Structure, and Systems."
    },
    { "rungs": [ [ "Board", "Risk appetite", "Approves strategy, policy, and aggregate limits" ], [ "RMCB", "Board committee", "Independent director chairs; majority non-executive; quarterly (quorum 3)" ], [ "CRMC", "Prudential limits", "Executive committee; sets large-exposure limits and sanction delegation" ], [ "CRMD", "Independent staff", "Measures risk, enforces limits, designs ratings, runs loan reviews" ] ]
    },
    { "key": "Chief Risk Officer (CRO): fixed tenure, **zero business targets**, no dual hatting; RMCB meets CRO quarterly alone if reporting to MD & CEO."
    },
    { "trap": "“Credit Department sets prudential limits.” No. **CRMC** (Committee) sets them; **CRMD** (Department) enforces them."
    }
   ]
  },
  {
   "t": "Appraisal, rating and scoring",
   "at": 488,
   "b": [
    { "p": "Five pre-sanction tools: bank’s own appraisal, KYC, audited financials (promoter equity), credit bureau reports (score cut-offs like 700/750 are bank-internal, not RBI floors), and concentration checks."
    },
    { "sides": [ [ "Large corporates", "Credit rating", "Weighs 4 families: financial (debt-to-equity, DSCR), business, industry, management. Separate models for real estate, finance, projects." ], [ "Retail & small business", "Credit scoring", "Statistical scorecards used standalone for high-volume loans." ] ]
    },
    { "key": "Rate **all exposures** on an internal scale distinct from external grades (e.g. 1 to 9), separate assign from approve, and track **rating migration**."
    }
   ]
  },
  {
   "t": "Expected vs Unexpected Loss",
   "at": 755,
   "b": [
    { "sides": [ [ "Average forecast loss", "Expected Loss (EL)", "Normal cost of business; absorbed by **loan pricing (spread) and provisions**." ], [ "Peak tail spikes", "Unexpected Loss (UL)", "Rare severe losses; absorbed by **bank capital** (RAROC prices capital vs hurdle rate)." ] ]
    },
    { "key": "**EL = PD × LGD × EAD**. LGD = 1 − recovery rate. EAD = drawn + (undrawn × Credit Conversion Factor, CCF)."
    },
    { "p": "Portfolio EL is the simple sum of individual ELs (correlation matters for UL, never EL)."
    },
    { "trap": "“Bank capital covers Expected Loss.” No. Pricing and provisions cover EL; **bank capital covers UL**."
    }
   ]
  },
  {
   "t": "Expected Loss on a calculator",
   "at": 843,
   "b": [
    { "calc": { "t": "Hosur Precision: EAD ₹20 cr, PD 1%, LGD 40%", "keys": [ "20", "×", "1", "%", "×", "40", "%", "=" ], "a": "₹0.08 crore", "note": "Equals ₹8 lakh." }
    },
    { "calc": { "t": "Krishnapatnam: EAD ₹20 cr, PD 5%, LGD 60%", "keys": [ "20", "×", "5", "%", "×", "60", "%", "=" ], "a": "₹0.60 crore", "note": "Equals ₹60 lakh (7.5× higher on same loan)." }
    },
    { "calc": { "t": "EAD ₹50 cr, PD 2%, recovery 65% (LGD = 35%)", "keys": [ "50", "×", "2", "%", "×", "35", "%", "=" ], "a": "₹0.35 crore", "note": "Equals ₹35 lakh." }
    },
    { "trap": "Multiplying by 65% recovery directly gives ₹65 lakh (wrong). Always compute **LGD = 100% − recovery** first."
    }
   ]
  },
  {
   "t": "Case: Krishna Polymers EL",
   "at": 951,
   "b": [
    { "p": "Three facilities for one borrower, PD = 2%. Find total Expected Loss:"
    },
    { "steps": [ [ "Term loan", "₹40 cr drawn, 60% recovery (LGD 40%): 40 × 2% × 40% = **₹32 lakh**." ], [ "Cash credit EAD", "₹15 cr drawn + (₹25 cr undrawn × 20% CCF) = ₹20 cr." ], [ "Cash credit EL", "₹20 cr × 2% × 40% LGD = **₹16 lakh**." ], [ "Guarantee", "₹30 cr × 50% CCF = ₹15 cr EAD; 50% recovery (LGD 50%): 15 × 2% × 50% = **₹15 lakh**." ], [ "Total EL", "₹32 lakh + ₹16 lakh + ₹15 lakh = **₹63 lakh** (₹0.63 crore)." ] ]
    }
   ]
  },
  {
   "t": "Pricing rule and ECL timeline",
   "at": 1114,
   "b": [
    { "p": "Under RBI’s Interest Rate on Advances Directions, the credit risk premium reflects borrower rating, Expected Loss, and collateral."
    },
    { "key": "A bank may raise an existing borrower’s credit risk premium **only** if that borrower’s credit risk profile deteriorates, backed by a full review (never just because funding costs rose)."
    },
    { "p": "On **27 April 2026**, RBI issued three-stage Expected Credit Loss (ECL) provisioning Directions and revised Basel III Credit Risk Standardised Directions, both effective **1 April 2027**. Current asset-classification and capital rules govern as at 31 December 2026."
    }
   ]
  },
  {
   "t": "CreditMetrics and KMV models",
   "at": 1275,
   "b": [
    { "head": [ "Model & creator", "Core mechanism" ], "row": [ [ "CreditMetrics (JP Morgan, 1997)", "Mark-to-market; 1-year **transition matrix** (upgrades, downgrades, default), forward credit spreads, migration correlations" ], [ "KMV (Moody’s, Merton 1974)", "Structural model; treats **equity as a call option** on assets; computes Distance to Default and Expected Default Frequency (EDF)" ], [ "CreditRisk+ (Credit Suisse, 1997)", "Actuarial/insurance model; counts **default only** and ignores downgrades" ] ]
    },
    { "trap": "“CreditMetrics treats equity as a call option or ignores downgrades.” No. Call option is **KMV**; CreditMetrics tracks full rating migration."
    }
   ]
  },
  {
   "t": "Altman Z-Score formula & zones",
   "at": 1369,
   "b": [
    { "p": "Edward Altman (1968): multiple discriminant analysis for **listed manufacturers** (never retail borrowers; ~95% accurate 1 year prior, ~72% 2 years prior)."
    },
    { "p": "**Z = 1.2X₁ + 1.4X₂ + 3.3X₃ + 0.6X₄ + 1.0X₅** (decimals): X₁ working capital/assets, X₂ retained earnings/assets, X₃ **EBIT/assets (top weight 3.3)**, X₄ market equity/book liabilities, X₅ sales/assets."
    },
    { "key": "Zones: **> 2.99 Safe** · **1.81 to 2.99 Grey** · **< 1.81 Distress**. Variants: Z’ (private, book equity) and Z’’ (non-manufacturers, drops X₅)."
    },
    { "trap": "“Higher Z-score means higher default risk.” Wrong! Every weight is positive, so **higher Z-score always means safer**."
    }
   ]
  },
  {
   "t": "Scoring Southern Gears Ltd",
   "at": 1479,
   "b": [
    { "p": "Listed manufacturer, ₹100 cr assets: X₁ = 0.15, X₂ = 0.20, X₃ = 0.10, X₄ = 60 ÷ 50 = 1.20, X₅ = 1.10."
    },
    { "steps": [ [ "First three", "1.2 × 0.15 = 0.18 · 1.4 × 0.20 = 0.28 · 3.3 × 0.10 = 0.33" ], [ "Last two", "0.6 × 1.20 = 0.72 · 1.0 × 1.10 = 1.10" ] ]
    },
    { "calc": { "t": "Add all five weighted terms", "keys": [ "0.18", "+", "0.28", "+", "0.33", "+", "0.72", "+", "1.10", "=" ], "a": "2.61", "note": "Grey Zone (1.81 to 2.99): monitor closely." }
    },
    { "trap": "Entering 15 instead of 0.15 inflates the score wildly. Always enter X₁ to X₅ as **decimals**."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1634,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A term loan has EAD ₹80 crore, PD 4%, and recovery rate 75%. Find Expected Loss in lakh.", "A cash credit limit has ₹30 crore drawn, ₹20 crore undrawn at 50% CCF, PD 3%, LGD 50%. Find EL in lakh.", "Can a bank’s Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?", "A bank’s funding costs rise. May it raise an existing borrower’s credit risk premium for that?", "A listed manufacturer has X₁ 0.05, X₂ 0.10, X₃ 0.05, X₄ 0.50, X₅ 0.90. Find its Z-score and zone.", "Which of PD, LGD, or EAD does a Credit Conversion Factor (CCF) change?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1634,
   "b": [
    { "ask": [ "**₹80 lakh.** LGD = 100% − 75% = 25%; 80 × 4% × 25% = ₹0.80 crore = ₹80 lakh.", "**₹60 lakh.** EAD = 30 + (20 × 50%) = 40 crore; 40 × 3% × 50% = ₹0.60 crore = ₹60 lakh.", "**No.** RBI strictly prohibits dual hatting for the Chief Risk Officer.", "**No.** Credit risk premium rises only if the borrower’s own credit profile deteriorates, backed by a full review.", "**1.565, Distress Zone.** 0.06 + 0.14 + 0.165 + 0.30 + 0.90 = 1.565, which is below 1.81.", "**EAD.** CCF converts undrawn commitments and guarantees into Exposure at Default." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1857,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "CRMC vs CRMD?", "CRMC (Committee) sets prudential limits; CRMD (Department) enforces them" ], [ "Four corporate rating families?", "Financial, business, industry, management" ], [ "What absorbs EL vs UL?", "EL: pricing and provisions; UL: bank capital" ], [ "Formula for Expected Loss?", "EL = PD × LGD × EAD (LGD = 1 − recovery)" ], [ "Does correlation affect portfolio EL?", "No, portfolio EL is the simple sum of ELs" ], [ "Who developed CreditMetrics?", "JP Morgan (1997), using a transition matrix" ], [ "Which model treats equity as call option?", "Moody’s KMV (Merton 1974)" ], [ "Heaviest weight in Altman Z-score?", "X₃ (EBIT ÷ Total assets) at 3.3" ], [ "Altman Z-score zones?", "> 2.99 Safe, 1.81 to 2.99 Grey, < 1.81 Distress" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
[9] First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR.
[33] One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
[47] One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD?
[61] The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
[68] Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
[77] Tonight we see who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower. For the second half you will want a pen.
## Opening
[88] Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
[94] Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
[101] Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions?
## Chapter 1 · What credit risk is, where it lives, and who runs it
[116] Keep that answer in mind; we test it once the numbers are on the board. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
[127] It is tempting to think credit risk lives only inside loans, yet that is incomplete.
[133] Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
[141] Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
[150] Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
[163] Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
[172] In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
[187] For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
[199] One recent paper, June twenty twenty-six, described repayment delays by borrowers and asked which risk that is. Credit risk.
[208] In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
[221] The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
[232] Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
[248] That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
[263] Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
[270] The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
[281] Tier two is the Risk Management Committee of the Board, RMCB, the same committee you met in the market risk class. The CEO and the risk heads may sit there, but the majority must be non-executive directors. It meets at least quarterly, with a quorum of three members.
[298] An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
[307] Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
[321] Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC?
[334] The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
[347] Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
[374] RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
[391] The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
[405] Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk?
[417] Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that?
[433] Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?
[447] No. RBI strictly prohibits dual hatting for the CRO.
[451] Credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade. And from top to bottom: the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.
## Chapter 2 · Identifying and rating the borrower
[473] Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC?
[488] The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
[498] Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
[512] Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
[532] Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
[548] RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
[562] Quick check on scope: should a bank rate only large corporate loans, or all credit exposures?
[572] All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
[586] For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
[595] Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
[610] Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans?
[622] Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
[635] Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
[650] Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
[666] Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families.
[679] Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time?
[693] Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating?
[705] No, assigning and approving ratings must always be segregated.
[710] So rate all exposures on an internal scale, distinct from external agency grades, and separate who assigns a rating from who approves it. For corporates, weigh financial, business, industry, and management risk. For retail, use credit scoring standalone. And track migration.
## Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing
[730] Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model?
[744] No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
[755] If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
[763] Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
[772] Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
[779] Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
[788] Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
[800] PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
[811] The full forms of PD, LGD, and EAD, and an Expected Loss sum with them, were in June twenty twenty-three and again in June twenty twenty-six.
[821] Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
[833] EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
[843] Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
[851] Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
[859] Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
[869] Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
[882] Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss.
[901] Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
[912] If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
[921] Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
[932] Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
[941] Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
[951] Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
[964] Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
[976] Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent.
[998] Zero point three two crore, or thirty-two lakh rupees.
[1002] Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD?
[1020] Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
[1026] Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent.
[1039] Zero point one six crore, or sixteen lakh rupees.
[1044] Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD?
[1057] Fifteen crore.
[1058] With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent.
[1078] Zero point one five crore, or fifteen lakh rupees.
[1082] Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss.
[1097] Zero point six three crore, or sixty-three lakh rupees.
[1101] Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
[1114] Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
[1125] Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
[1142] Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
[1155] Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
[1170] Both take effect on first April twenty twenty-seven. A May or June twenty twenty-seven paper follows the rules of the thirty-first of December twenty twenty-six, so these are issued and coming, while current asset-classification and capital rules still govern.
[1186] Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital?
[1198] Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh?
[1216] Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up?
[1228] No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
[1236] Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF. Pricing and provisions absorb Expected Loss; bank capital absorbs Unexpected Loss.
## Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score
[1253] Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD?
[1267] Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
[1275] First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
[1283] Keep JP Morgan linked to CreditMetrics, both June twenty twenty-three and June twenty twenty-six asked who developed it.
[1291] Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
[1300] CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
[1312] It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
[1327] Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
[1338] Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
[1355] A fourth name sometimes stands in the options: CreditRisk Plus, from Credit Suisse, in nineteen ninety-seven. It looks only at default, like an insurance company counts accidents. Downgrades do not interest it.
[1369] Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
[1379] It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
[1395] Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
[1402] Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
[1410] Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
[1423] Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
[1432] Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
[1446] Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
[1454] Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
[1468] Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
[1479] Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
[1486] Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
[1496] X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
[1507] Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
[1524] Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
[1535] Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into?
[1547] The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
[1556] Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
[1570] Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default?
[1584] CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score?
[1594] X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in?
[1608] The Distress Zone, since one point six zero is below one point eight one.
[1613] Three models, three ideas. CreditMetrics tracks rating migration through a transition matrix. KMV treats equity as a call option for Distance to Default. And Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
[1634] Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
[1662] Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
[1675] Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right?
[1703] Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
[1713] Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
[1733] A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
[1741] Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers?
[1753] Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
[1760] Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. What is the expected loss, in lakh rupees?
[1790] Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
[1803] Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false?
[1829] Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
## Close
[1838] One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD?
[1850] EAD, by turning undrawn commitments into exposure.
[1857] The credit desk in four boxes. You start: who governs credit risk, from the top down?
[1869] Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
[1885] In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
[1902] Four pieces, one picture: who governs credit risk, rating against scoring, Expected Loss across facilities, and Altman's Zed-score.
[1912] Your turn at home: find Altman's Zed-score and its zone for these five decimal ratios. X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
[1932] Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
[1943] Now you can measure a borrower before he defaults. Leave that Zed-score sum on your desk for the morning. Next class we open the files after the loan is given.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
