# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B02 · 2027-01-01 22:12 IST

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
 "id": "B02",
 "title": "Risk appetite, CRO, COSO, stress tests, PCA",
 "line": "Set risk limits, map committees, apply COSO, run stress tests and PCA.",
 "video": "C1YwGZ8nwnI",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bank risk framework", "arms": [ [ "Process and dial", [ "Identify, control, mitigate, report", "Avoid, reduce, share, accept", "Capacity, appetite, tolerance" ] ], [ "Committees and CRO", [ "Board approves; RMCB non-exec", "RMC, CRMC, MRMC, ORMC, ALCO", "Independent CRO; no 2027 vote" ] ], [ "Lines and COSO", [ "Business, risk/compliance, audit", "COSO 2004: 4 obj, 8 parts", "COSO 2017: 5 parts, 20 principles" ] ], [ "Tests and PCA", [ "Sensitivity: 1; scenario: many", "RBS: failure chance and impact", "PCA: capital, net NPA, leverage" ] ] ] }
    }
   ]
  },
  {
   "t": "The chain and four responses",
   "at": 128,
   "b": [
    { "p": "Risk management follows one chain: identify, measure and assess, monitor and control, mitigate, and report to the Board. Mitigate means reduce harm. Measurement also drives risk-based loan pricing."
    },
    { "head": [ "Response", "Action" ], "row": [ [ "Avoid", "Refuse business you do not understand" ], [ "Reduce", "Take collateral, lower limits, add controls" ], [ "Share (transfer)", "Use insurance or a stronger guarantee" ], [ "Accept (retention)", "Self-bear small expected losses via provisions" ] ]
    },
    { "p": "Credit’s 2002 building blocks are policy and strategy, organisation, and operations and systems."
    }
   ]
  },
  {
   "t": "Capacity, appetite, tolerance",
   "at": 293,
   "b": [
    { "rungs": [ [ "Risk capacity", "Red line", "Most risk before breaching capital or liquidity rules" ], [ "Risk appetite", "Target", "Total level and types of risk the Board chooses" ], [ "Risk tolerance", "Wiggle room", "Allowed drift from appetite before alarms ring" ] ]
    },
    { "key": "Appetite sits inside capacity and splits into risk limits in a risk appetite statement."
    },
    { "trap": "“The risk department sets risk appetite.” No. The Board sets appetite and approves material changes."
    }
   ]
  },
  {
   "t": "The Board and its RMCB",
   "at": 458,
   "b": [
    { "p": "The Board of Directors approves the risk policy; senior management carries it out. Below sits RMCB (Risk Management Committee of the Board), covering public and private banks."
    },
    { "head": [ "RMCB rule", "Requirement" ], "row": [ [ "Members", "Majority non-executive directors" ], [ "Meetings", "At least once a quarter; quorum of three" ], [ "Attendance", "Half independent directors; one knows risk" ], [ "Chair", "Independent director; chairs no other committee" ] ]
    },
    { "trap": "“The CEO or CRO approves the risk policy.” No. Only the Board approves it."
    }
   ]
  },
  {
   "t": "Executive committees and ALCO",
   "at": 573,
   "b": [
    { "p": "RMC (Risk Management Committee) is executives led by the CEO with heads of CRMC (credit), MRMC (market), and ORMC (operational), beside ALCO (Asset Liability Committee)."
    },
    { "head": [ "Body", "Role" ], "row": [ [ "CRMC", "Chair, CEO or ED; credit policy, sanction powers, big limits" ], [ "ALCO", "CEO, CMD or ED; deposit-loan mix, funding; ALM group supports" ], [ "Treasury", "Front deals, independent middle tracks risk, back settles" ] ]
    },
    { "trap": "“RMC and RMCB are the same.” No. RMC is executives; RMCB is mostly non-executive directors."
    }
   ]
  },
  {
   "t": "The CRO stays independent",
   "at": 779,
   "b": [
    { "p": "The CRO (Chief Risk Officer) gets no business targets and no dual hatting (not CEO, CFO, COO, or audit head). Early removal needs Board approval and RBI notice."
    },
    { "sides": [ [ "To 31 Mar 2027", "Current rule", "Reports to MD/CEO (solo quarterly RMCB meet) or RMCB. Loan panel: voter or adviser." ], [ "From 1 Apr 2027", "New RBI rule", "Reports to Board/RMCB (MD admin only). Adviser only, no vote. At least 3-year tenure." ] ]
    }
   ]
  },
  {
   "t": "Three lines of defence",
   "at": 971,
   "b": [
    { "rungs": [ [ "First line", "Business", "Branches, loan desk, treasury own and manage risk" ], [ "Second line", "Risk and compliance", "CRO sets methods and challenges first-line numbers" ], [ "Third line", "Internal audit", "Independent Board assurance; includes concurrent audit" ] ]
    },
    { "key": "Business owns risk, risk challenges, audit assures. One unit cannot hold two lines."
    },
    { "trap": "“The risk department owns loan risk.” No. Business owns risk; risk is the second line."
    }
   ]
  },
  {
   "t": "Integrated risk and ERM",
   "at": 1210,
   "b": [
    { "p": "Risks spill across units, so banks use ERM (Enterprise Risk Management). RMC devises the integrated policy; centralising reveals total exposure."
    },
    { "rungs": [ [ "Strategy and policy", "Board and RMC", "Sets direction" ], [ "Organisation", "Committees and CRO", "Independent roles" ], [ "Process", "The chain", "Identify, measure, monitor, control" ], [ "Systems", "Data and reports", "Single bank-wide view" ] ]
    },
    { "p": "Hurdles: unifying data, resisting business pressure on limits, building risk culture."
    }
   ]
  },
  {
   "t": "COSO 2004 vs COSO 2017",
   "at": 1299,
   "b": [
    { "p": "COSO (Committee of Sponsoring Organizations of the Treadway Commission) is a private body, not Basel. ERM runs all year."
    },
    { "sides": [ [ "COSO 2004", "4 objectives, 8 parts", "Objectives: strategic, operations, reporting, compliance. Parts: environment, goals, events, assessment, response, controls, info/comm, monitoring." ], [ "COSO 2017", "5 parts, 20 rules", "Governance/culture; strategy/goals; performance; review/revision; info, comm, reporting." ] ]
    },
    { "trap": "“Reporting is a COSO 2004 component.” No. Reporting is an objective; info and comm is the component."
    }
   ]
  },
  {
   "t": "Sensitivity vs scenario tests",
   "at": 1580,
   "b": [
    { "p": "Measures: sensitivity (small one-factor move), volatility (swing), downside potential (VaR). Stress tests check unlikely, plausible shocks."
    },
    { "sides": [ [ "One lever", "Sensitivity test", "Moves one big variable, like a 2% yield jump or rupee fall." ], [ "Many levers", "Scenario test", "Moves many variables as one story: historical or hypothetical." ] ]
    },
    { "trap": "“Stress testing is just a formality.” No. Weaknesses go to the Board for immediate action."
    }
   ]
  },
  {
   "t": "Risk-based supervision (RBS)",
   "at": 1800,
   "b": [
    { "sides": [ [ "Old way (CAMELS)", "Stock snapshot", "Compliance on one date: capital, assets, management, earnings, liquidity, systems." ], [ "RBS (since 2012)", "Forward flow", "Inspects by failure chance and impact, not bank size." ] ]
    },
    { "p": "Low-risk, low-impact banks may face inspection once in 2 to 3 years. RBI rates inherent risk, controls, and capital, then gives a confidential risk mitigation plan."
    }
   ]
  },
  {
   "t": "Prompt Corrective Action (PCA)",
   "at": 1875,
   "b": [
    { "p": "RBI tracks capital (11.5% with buffer, or CET1), net NPA, and leverage ratio. Profit was dropped in January 2022."
    },
    { "head": [ "Level", "Triggers", "Curbs" ], "row": [ [ "Threshold 1", "Net NPA 6%, cap <=2.5% short, lev 0.5%", "Dividend curb; owners bring capital" ], [ "Threshold 2", "Net NPA 9%, cap <=4% short, lev 1.0%", "Restrictions on new branches" ], [ "Threshold 3", "Net NPA 12%, cap >4% short, lev 1.5%", "Curbs on big spending" ] ]
    },
    { "key": "Exit PCA: four clean quarters in a row (one audited annual) plus RBI comfort."
    }
   ]
  },
  {
   "t": "Stress-test case: Apex Bank",
   "at": 2058,
   "b": [
    { "p": "Capital ₹1,200 crore, RWA ₹8,000 crore. Capacity 11.5%, appetite 15%, tolerance ±1%. Bond book ₹2,500 crore; yields jump 2% (4% drop per 1%)."
    },
    { "calc": { "t": "Current ratio and alarm", "keys": [ "1200", "÷", "8000", "×", "100", "=" ], "a": "15%", "note": "Lower alarm: 15 − 1 = 14%." }
    },
    { "calc": { "t": "Bond loss (4 × 2 = 8%)", "keys": [ "2500", "×", "0.08", "=" ], "a": "₹200 crore" }
    },
    { "calc": { "t": "Stressed ratio", "keys": [ "1000", "÷", "8000", "×", "100", "=" ], "a": "12.5%", "note": "Above 11.5% capacity, breaches 14% alarm. Board acts." }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 2232,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A branch spots fraud in its accounts and tightens checks. Which line acts?", "A bank covers ATM shortages via provisions. Name this response and its other name.", "Capital is 8% against 11.5% minimum. Which PCA threshold and new curb apply?", "A test replays a past crash across shares, rates, and liquidity. Name type and subtype.", "A dealer books, values, and settles a forex deal alone. Which office is missing?", "From 1 April 2027, what is the CRO’s minimum tenure, and can the CRO vote?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 2232,
   "b": [
    { "ask": [ "First line. The business unit is managing its own operational risk.", "Accept, or risk retention. Small frequent losses are borne via provisions.", "Threshold 2. Shortfall is 3.5 points (<=4); branch expansion is restricted.", "Historical scenario test. Many variables move together from a past event.", "Independent middle office. It tracks market risk in real time apart from dealers.", "Three years; no vote. From April 2027 the CRO sits only as an adviser." ]
    },
    { "p": "Missed one? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 2411,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Capacity, appetite, tolerance?", "Can carry, choose, allowed drift" ], [ "Who approves risk policy?", "Board of Directors" ], [ "RMCB vs RMC?", "Board (non-exec) vs Executives (CEO)" ], [ "CRO dual hatting or targets?", "Neither allowed" ], [ "Three lines of defence?", "Business, Risk/Compliance, Audit" ], [ "COSO 2004 vs 2017?", "4 obj + 8 parts vs 5 parts + 20 rules" ], [ "Sensitivity vs scenario?", "One lever vs many levers" ], [ "RBS inspection trigger?", "Failure chance and impact, not size" ], [ "Three PCA triggers?", "Capital/CET1, net NPA, leverage (no profit)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture a bank's board meeting at the start of the year. The chairman looks around the table and asks how much risk the bank is willing to take this year.
[9] Who should answer him: the risk department, because risk is their job, or the people who sanction the loans, because they take the risk every day? What would you tell the chairman?
[25] Today we build the full risk management framework: who sets the limits, who challenges them, the three lines of defence, and the stress tests. On the way you'll find the chairman's answer.
[38] Committees, enterprise risk management, and stress tests turn up in almost every paper, and if you joined us from last class, remember our closing question about who manages risk inside a bank.
[51] Keep a notebook handy and answer out loud whenever I pause.
[59] First, three quick checks from our risk-types class. One. Rates on two different benchmarks move by different amounts. Which risk?
[72] Basis risk. Two. By Basel's definition, is reputational risk part of operational risk?
[84] No. Legal is in, strategic and reputational are out. Three. Under today's rules, which category makes up the trading book for capital?
[98] HFT, held for trading. Good. And one from your own branch: who sanctions a big loan at your bank, the branch manager alone, or a committee?
[114] Above a limit, a committee. So you already work inside a risk framework. Today we see the rest of it: how much risk the bank wants, who decides, who checks whom, and how the bank tests itself for a bad day.
## Opening
## Chapter 1 · The process, the responses, and the dial
[128] Start with what managing risk actually means. Last class, we met RBI's four verbs for it. Can you say them out loud?
[141] Identify, measure, monitor and control. RBI's newer operational-risk note spells out the full chain: identify, measure and assess, monitor and control, mitigate, and report to the Board.
[156] Mitigate just means reduce the harm.
[159] Measurement also feeds the price of a loan. A riskier borrower pays a higher rate, so the extra margin covers the loss you expect from such loans. You'll meet risk-based pricing properly in the credit risk classes.
[172] Now look at what RBI's nineteen ninety-nine guidance says a strong risk set-up needs: a clear organisation, Board-approved policies that match strategy and capital, prudential limits, strong information systems, a risk function independent of operating departments, and regular review.
[192] For credit, RBI's two thousand two note calls them building blocks, three of them: policy and strategy, organisation, and operations and systems. Keep the chain as the process; these bricks are what hold it up.
[207] And remember who approves the credit policy and strategy: the Board approves it, and senior management carries it out.
[214] Quick check on the chain. After monitor and control, what comes next?
[223] Mitigate, which means reduce the harm, and then report to the Board.
[228] Now, once a bank sees a risk, it can respond in four ways. Let me give you a branch case for each.
[235] Avoid. Don't do the business at all. The bank refuses to lend to a sector it doesn't understand.
[241] Reduce. Do it, but cut the risk. Take collateral, set a lower limit, add controls.
[247] Share, also called transfer. Pass part of it to someone else. Insurance on the bank's cash, or a guarantee from someone stronger.
[256] Accept. Keep the risk, because it's small or well paid for. Every bank accepts some.
[262] Accept is also called risk retention. The bank bears small, frequent losses itself, through its provisions, instead of paying an insurer more than the loss is worth.
[272] For example, a bank keeps a small provision for routine ATM cash shortages rather than insuring every minor rupee.
[280] Quick check. A bank insures its cash in transit. Avoid, reduce, share or accept?
[291] Share. The insurer carries part of the loss.
[293] Now come back to the chairman's question: how much risk. Picture a dial, where the needle shows how much risk the bank is taking.
[302] Risk appetite is where the Board wants the needle. In RBI's words, it is the total level and types of risk the bank is willing to take, decided in advance, to meet its goals.
[313] Risk tolerance is the wiggle room around it. How far the needle may move from the appetite before alarms ring.
[320] And risk capacity is the red line. The most risk the bank can carry before it breaks the capital and liquidity rules it must meet. Appetite always sits inside capacity.
[331] So the dial has three marks: the most you can carry, what you choose to carry, and how far you may drift.
[341] Test that line. The most risk a bank can take before breaching its capital needs: appetite or capacity?
[352] Capacity. And then the appetite is cut into pieces for each business and each risk. Those pieces are risk limits. It's all written down in a risk appetite statement.
[363] The Board sets the appetite. And RBI's operational-risk note adds that the Board or its committee reviews the appetite statement, while the Board approves material changes.
[374] Three cases on the dial. The bank stops lending to a risky sector altogether. Which response?
[385] Avoid. Second. The variation around the appetite that the bank is willing to live with. What is it called?
[396] Risk tolerance. Third. Who sets the risk appetite, the risk department, or the Board?
[407] The Board. If you said the risk department, hold that thought; the three lines will show what the risk department actually does.
[414] Read the dial once more: capacity is what you can carry, appetite is what you choose, tolerance is how far you may drift.
[424] Now let's look at the people and committees who run this framework.
## Chapter 2 · Who does what: the committee tree
[428] Now the people who run all this. First, name the four ways a bank responds to a risk.
[438] Avoid, reduce, share, accept. Good. Now a question to start: is the Board's own risk committee made up mostly of the bank's executives, or of outsiders?
[454] Most people guess executives. Let's check what RBI's rules actually say.
[458] Let's build the tree. At the top sits the Board. RBI says the Board carries the primary responsibility: it understands the risks and sets the limits by looking at how much risk the bank can bear.
[471] They've asked who approves the bank's risk policy repeatedly, including December twenty twenty-three and December twenty twenty-six.
[479] Watch the trap here. The options will name a Board committee, the chief risk officer, or the managing director as the one who approves. It is always the Board of Directors that approves the policy, and senior management that carries it out.
[494] A quick refresher from JAIIB, because the next rules use these words. Executive directors work full time in the bank, like the managing director and chief executive officer, the MD and CEO.
[506] Non-executive directors don't work in the bank day to day. And an independent director is a non-executive with no ties to the bank. Every independent director is non-executive, but not every non-executive is independent.
[520] Under the Board sits its risk committee, RMCB, the Risk Management Committee of the Board.
[526] Now check your guess. RBI's Governance Directions say the RMCB has a majority of non-executive directors, so mostly outsiders, not executives.
[537] A few more rules, and the exam likes them. It meets at least once a quarter, with a quorum of three. At least half of those attending are independent directors, and one of them must know risk management.
[549] It's chaired by an independent director, who doesn't chair the Board or any other Board committee. The Board's own chair can be a member only with risk-management expertise. These rules apply to public and private sector banks alike.
[564] Quick check. How often must the RMCB meet, at least?
[573] Once a quarter. Below the Board's committee, the bank runs committees of executives. The top one is the Risk Management Committee, RMC: executives led by the CEO, not directors, tying the others together for an integrated view of all risks.
[590] Under it work the committees for credit risk, market risk and operational risk, alongside ALCO, the Asset Liability Committee, for the balance sheet. RBI says the RMC's members include the CEO and the heads of the credit, market and operational risk committees.
[609] The three short names are simple: CRMC for credit risk, MRMC for market risk, and ORMC for operational risk, all working alongside ALCO under the RMC.
[624] Watch the two names people mix up. A committee whose members include the CEO and the heads of the risk committees: RMCB or RMC?
[638] The RMC, the executives' committee. The RMCB is the Board's own, mostly non-executive directors and never chaired by the Board chair; watch that one-letter trap in statement questions.
[650] The credit one is the CRMC, the Credit Risk Management Committee. It is headed by the chairman, CEO or an executive director, puts the Board's credit policy into practice, and watches credit risk across the bank.
[665] It also decides who can sanction how much, and the limits on big exposures. And under it sits the Credit Risk Management Department, independent of the people who run the loans day to day.
[676] Now the balance-sheet committee, ALCO. It is headed by the CEO, the chairman and managing director, or an executive director.
[686] Its members can include the heads of treasury, credit, investment, international banking, risk and economic research. ALCO decides the mix of deposits and loans and the funding plan, within the Board's limits.
[700] When treasury plans for interest rate risk, it looks at three things together: how much risk the Board wants, where assets and liabilities stand today, and how strongly income moves when rates move.
[715] And it has a support group of operating staff. The ALM support group, where ALM means asset liability management, prepares the reports and simulations for ALCO.
[726] In the treasury itself, control rests on a three-way split: the front office strikes the deals, an independent middle office tracks market risk and limits in real time apart from the dealers, and the back office settles, reconciles and accounts for them.
[742] RBI's guidance calls for that independent middle office so the dealer who strikes a trade never values or settles it alone, and any unauthorised deal gets caught early.
[753] That's the tree so far. Two quick checks on it. Who heads the CRMC, the credit risk committee?
[764] The chairman, the CEO or an executive director. And which committee has a majority of non-executive directors, the RMCB or the RMC?
[777] The RMCB, the Board's committee.
[779] Now the key person: the Chief Risk Officer, the CRO, a senior official with risk qualifications whose role is set by a Board-approved policy. Should the CRO report to the head of business to stay close to the deals, or to the very top, away from business?
[801] The top. The CRO reports directly to the MD and CEO, or to the RMCB. And if it is to the MD and CEO, the RMCB must meet the CRO alone, without the MD, at least once a quarter.
[815] The reason is independence. The CRO has no reporting line to any business department, and gets no business targets. And no dual hatting: the CRO cannot also be the CEO, the chief financial officer, the chief operating officer, the head of internal audit, or anything else.
[834] The CRO is appointed for a fixed tenure, with the Board's approval. Early transfer or removal needs the Board's approval too, and must be reported to RBI's Department of Supervision.
[845] One more classic rule. Credit risk management is kept separate from credit sanction. So can the CRO sit in the committee that sanctions loans?
[858] Yes, in one of two roles fixed in advance: either a full member with a vote, answering for the decision like every other member, or an invited adviser with no vote.
[870] And where the bank doesn't sanction big loans by committee, the CRO can only be an adviser, with no sanctioning power at all.
[879] Now one new rule that RBI issued on the twenty-second of December, twenty twenty-six. It starts only on the first of April, twenty twenty-seven, so read the date in the question.
[890] Three things change for the CRO. First, no more choice about the boss. For his work he reports to the Board or its committee, and only for office matters to the MD and CEO.
[903] Second, he no longer has a vote on any loan. He can sit there, but only as an adviser. And third, the fixed tenure must be at least three years. The heads of compliance and of internal audit get the same boss and the same three years.
[920] Let's test the family tree. Who heads ALCO?
[928] The CEO, the chairman and managing director, or an executive director. Second. Can a CRO be given a deposit-growth target?
[941] No, no business targets. Third. The CRO reports to the MD and CEO. Who must still meet the CRO alone every quarter?
[956] The RMCB, the Board's committee, without the MD present.
[959] So the Board sets, the committees run, and the CRO stays independent of business.
[969] Next comes the answer to the chairman's question.
## Chapter 3 · Three lines of defence
[971] Now, who checks whom inside the bank? One quick check from the committees first: does the RMCB have a majority of executives or non-executives?
[985] Non-executives. And from chapter one: what sits inside risk capacity?
[994] Risk appetite. RBI's operational-risk note describes three groups of people who protect the bank, one behind the other: the three lines of defence.
[1003] The first line is business unit management. The branch, the loan desk, the treasury. They are responsible for finding and managing the risks in their own products and processes.
[1015] The second line is an independent risk management function, led by the CRO. It gives its own view, sets the methods, and challenges the first line by questioning its numbers. The compliance function usually sits here too.
[1029] The third line is audit. It gives the Board independent assurance that the whole system works. And its staff don't run any of the risk processes themselves. The lines are roles, not buildings: one department can't stand in two lines.
[1045] Audit here means internal audit, and under it concurrent audit, which RBI's directions require commercial banks to run. It examines transactions soon after they happen, in areas like loans, treasury and foreign exchange, as an early warning. Above them sits RBI's own inspection.
[1063] And RBI's operational-risk note takes a principle-based and proportionate approach: banks of different size, complexity and risk profile apply the same principles to different depths.
[1075] Say them with me. Business. Risk and compliance. Audit.
[1080] Now come back to our year-start board meeting. Who owns the risk: the risk department, or the business?
[1091] The business. The first line. The officer who sanctions the loan owns its risk. The risk department oversees and challenges. Audit checks both.
[1101] So if you thought the risk department owns risk, that's a natural guess. It's the one with "risk" in its name. But it's the second line, not the owner.
[1109] Quick check. Your branch spots a new fraud pattern in its own accounts and tightens its checks. Which line is acting?
[1121] The first line, because the business is managing its own risk. It's tempting to pick the second line because fraud sounds like a risk-department job, yet here the branch is fixing its own check.
[1132] And one more check: where does the compliance function usually sit?
[1141] The second line, with the risk function.
[1143] Two checks on the three lines. Which line gives the Board independent assurance?
[1152] The third line, audit. Second. Can an auditor help design the bank's risk process and then audit it?
[1163] No. Audit staff stay out of running the risk processes. Otherwise they'd be checking their own work.
[1168] The business owns the risk, the risk function challenges, audit assures.
## Chapter 4 · Integrated risk management and COSO
[1177] Now from one risk to the whole bank. Two warm-ups first. Which line is the business?
[1186] The first. And from chapter two: can the CRO vote in a sanction committee, and what changes in April twenty twenty-seven?
[1195] Until the thirty-first of March twenty twenty-seven, only as a full voting member, answering for the decision; otherwise, an adviser with no vote. From the first of April he has no vote at all. Now think about this: why not just manage each risk in its own room?
[1210] Because, as RBI says, risks are highly interdependent, and a problem in one spills into the others, just like a bad news story turning into a run on deposits.
[1220] So banks manage all risks together. That is integrated risk management, also called enterprise risk management, ERM, or enterprise-wide risk management, EWRM. RBI says the RMC, the executives' committee, devises the policy for integrated risk management across all exposures.
[1240] The trend is to centralise it, RBI says. Then the bank sees its total exposure, lets one risk offset another, and reports cleanly to the top.
[1249] Banks put this in place through four pillars: strategy and policy, set by the Board and the RMC; organisation, meaning the committees and an independent CRO; process, which is identify, measure, monitor, control; and systems, meaning data and reports.
[1268] Keep those four pillars in order from top to bottom: strategy, organisation, process, and systems.
[1274] That sounds neat on paper, yet it faces three real challenges: bringing data from every business into one place, resisting business pressure to stretch limits, and building a risk culture across the whole bank.
[1289] RBI itself noted back in nineteen ninety-nine that banks' information systems needed substantial upgrading. Without good data, there is no single view.
[1299] Now, the exam asks about one famous framework. COSO. It stands for the Committee of Sponsoring Organizations of the Treadway Commission, a private-sector body. It isn't the Basel Committee.
[1310] COSO defined ERM in two thousand four as a process, run by the board, management and staff, applied in setting strategy and across the business. It spots events that may affect the firm and keeps risk within its appetite.
[1325] Why does COSO exist? To give organisations practical frameworks for internal control, risk management, governance, and fraud prevention.
[1335] Notice the word process. ERM runs all year, not once a year.
[1340] So when a big sector slows down in the middle of the year, management updates its risk view and limits at once, instead of waiting for the annual review.
[1348] Before we list them, take a guess: how many parts do you think COSO's framework has?
[1357] There are two lists, and they're different kinds of thing. Objectives are what the firm wants to achieve. Components are the parts of the risk process that get it there. First, four kinds of objectives. Strategic. Operations. Reporting. Compliance.
[1373] Say them with me. Strategic. Operations. Reporting. Compliance.
[1379] Then eight components. Let's walk through them as one story. First, the internal environment, the tone at the top. Then objective setting, because you can't spot risks to goals you haven't set.
[1393] Three, event identification, finding the events that could hit those goals. Four, risk assessment, judging likelihood and impact.
[1402] Five, risk response, our four from the start: avoid, reduce, share, accept. COSO is where those four come from. Six, control activities, the policies that make the responses happen.
[1416] Seven, information and communication. Eight, monitoring.
[1420] Those eight components are internal environment, objective setting, event identification, risk assessment, risk response, control activities, information and communication, and monitoring. Pause if you want to write them down.
[1444] COSO's four objectives and eight components are tested very often, right through June twenty twenty-five.
[1453] Pause there and draw a line under two thousand four. Thirteen years later, in twenty seventeen, COSO refreshed the framework into five components and twenty principles.
[1464] The five. Governance and culture. Strategy and objective setting. Performance. Review and revision. Information, communication and reporting.
[1473] So the trap. Eight components belong to two thousand four. Five components belong to twenty seventeen. If a question says eight, it means the older one.
[1483] A favourite exam format is a not or except question: three real COSO two thousand four components mixed with one business-sounding item that isn't on the list, or the four objectives swapped with the eight components.
[1497] Three checks on COSO, the part people mix up most. Under COSO two thousand four, is reporting an objective or a component?
[1510] An objective, one of the four: strategic, operations, reporting, compliance. In two thousand four, the matching component is information and communication. Second. How many components are in COSO twenty seventeen?
[1527] Five, with twenty principles. Third. Integrated risk management is built in four parts. Name them.
[1539] Strategy and policy, organisation, process, systems. And its challenges: data in one place, business pressure, and a risk culture across the bank.
[1549] So ERM means seeing all risks together, and COSO two thousand four has four objectives and eight components.
## Chapter 5 · What if? Testing, and how R-B-I supervises
[1558] Now let's move to stress testing and RBI supervision. First, name COSO's four objectives.
[1569] Strategic, operations, reporting, compliance. And from chapter one: what is risk tolerance?
[1580] The variation around the appetite that the bank is willing to tolerate. Before the what-if tests, keep three quick names in your pocket for the next few classes, where we actually calculate them: sensitivity, volatility, and downside potential.
[1596] Sensitivity is how much a value changes for a small move in one factor. Volatility is how much it swings around its average. Downside potential is the worst likely loss, which is value at risk.
[1610] Now the what-if tests. Stress testing and scenario analysis: two names for the same thing, or two different things?
[1623] Here is RBI's split. Stress tests check how the bank would stand up to unlikely but plausible events, and RBI groups them into two broad kinds: sensitivity tests and scenario tests.
[1636] Put in exam language, stress testing looks forward. It asks how the bank's capital and liquidity would stand up to unlikely but plausible shocks, to find weak spots before they hit.
[1648] And it isn't a box-ticking exercise: RBI expects the findings to drive action, as you'll see in a minute.
[1655] So a scenario test, also called scenario analysis, is one kind of stress test. Not the same thing, not a separate thing. One family, two members. Banks may run them separately or together.
[1669] A sensitivity test moves one variable only. For example, a big parallel shift in the yield curve, which means all rates up by the same amount, or a sharp fall in the rupee.
[1681] It's the same idea as the sensitivity measure from a minute ago, one factor at a time. But in a stress test the move is big and unlikely.
[1690] Picture it: interest rates jump two per cent overnight. Bond prices fall on that rate rise, while nothing else changes in the test. That's a sensitivity test.
[1700] A scenario test moves many variables together, as one story. Shares, oil, the rupee, rates and liquidity, all at once.
[1710] And the story can be historical, something that happened, like a market crash or a natural disaster. Or hypothetical, something plausible that hasn't happened yet, like a region-wide collapse of communications.
[1722] Sensitivity moves one lever; a scenario moves many levers in one story. Historical means it happened; hypothetical means it could.
[1735] Expect questions on sensitivity versus scenario analysis; they showed up from July twenty twenty-four right through June twenty twenty-six.
[1745] In statement questions, watch for two traps: a false line calling stress testing merely a regulatory formality, or a swap that calls a multi-variable story a sensitivity test.
[1758] Quick check. A test replays a past stock market crash, with shares, rates and liquidity all moving together. Sensitivity or scenario, and which kind?
[1774] Scenario, historical. Many variables, from a past event.
[1779] And these tests aren't run and forgotten. RBI's ALM Directions say any weakness found goes to the Board, which makes sure there is a plan of action at once.
[1789] RBI updated its stress-testing guidelines in twenty thirteen to align with Basel's principles, and every bank must at least run the shocks RBI prescribes.
[1800] One more idea, from RBI's side of the table. How does RBI decide how often to inspect a bank: by its size?
[1811] Not by size. RBI moved to risk-based supervision after a high-level committee recommended it in twenty twelve. The older compliance-based approach used the CAMELS rating: capital, asset quality, management, earnings, liquidity and systems.
[1828] The old way looked at a bank's position on one date, a snapshot. The committee called that a stock. Risk-based supervision is a flow. It looks forward, at the risks the bank will face as it carries out its plans.
[1841] Under risk-based supervision, how often and how deep RBI inspects depends on the bank's probability of failure and the likely impact of that failure, not on its volume of business.
[1853] So a bank with low risk and low impact may be inspected only once in two to three years.
[1859] The rating looks at the bank's inherent risks, meaning risks before controls, then its controls and capital, to judge its chance of failure. Then the bank gets a risk mitigation plan, and what passes between RBI and the bank stays confidential.
[1875] Catching trouble early lets RBI take prompt corrective action, and RBI runs a framework by that exact name: PCA, Prompt Corrective Action.
[1886] Prompt Corrective Action, PCA, was asked in both June and December twenty twenty-three.
[1893] So what does RBI look at before it steps in? Three things. The capital. The bad loans, by the net N-P-A ratio. And the leverage ratio. Profit used to be on this list too. Since January twenty twenty-two it is not.
[1908] For each of them RBI sets three risk thresholds, like three steps on a staircase, and the third is the worst. Take the net N-P-As. From six per cent the bank stands on threshold one. From nine, on threshold two. From twelve, on threshold three.
[1922] For capital, RBI measures how far the bank has fallen. The minimum with the buffer is eleven and a half per cent; we build that number in the Basel classes. Up to two and a half points below it is threshold one. Up to four points below is threshold two. More than four, threshold three.
[1936] So a bank at eight per cent is three and a half points short: threshold two. The leverage ratio works the same way, with half a point for each threshold. And common equity tier one, C-E-T one, the bank's purest capital, has its own limits too. A fall in either one, total capital or C-E-T one, is enough.
[1956] And what happens there? On the first threshold, no free hand with dividends, and the owners must bring capital. On the second, no new branches as the bank likes. On the third, limits on big spending also.
[1970] How does the bank come down again? Four quarters in a row with no breach, and one of these results must be the audited one for the year. And RBI itself must feel sure.
[1980] Try one. A bank has net N-P-As of nine and a half per cent. Which risk threshold, and may it open branches as it likes?
[1993] Threshold two. And no, branch expansion is restricted from there.
[1998] Risk-based supervision depends on reliable data from the bank, so that RBI's off-site checks, done from its own office, can be trusted.
[2005] Three checks on stress tests and supervision. A test moves only the exchange rate, nothing else. Sensitivity or scenario?
[2018] Sensitivity, one variable. Second. Under risk-based supervision, what decides how often a bank is inspected?
[2030] Its probability of failure and the impact of failure, not its size. Third. Does compliance-based supervision look at a stock or a flow?
[2044] A stock, the position on one date. Risk-based is the flow.
[2049] Sensitivity moves one lever, scenario moves many, and RBI supervises by risk and impact, not by size.
[2058] Now let's work through a bank-level stress-test case in the exam's multi-step style. Pause if you need extra time on the calculator.
[2068] Start with the bank's capital base. Apex Bank holds one thousand two hundred crore rupees of regulatory capital against eight thousand crore rupees of risk-weighted assets, that is, its loans and other assets counted by how risky each one is.
[2079] Next, jot down its three dial markers: a risk capacity floor of eleven point five per cent, the regulator's minimum with its buffer; a Board-set risk appetite of fifteen per cent; and a tolerance band of plus or minus one per cent.
[2094] Now the stress shock. The ALM support group runs a single-variable sensitivity test on the bank's two thousand five hundred crore rupee government-bond book: yields jump by two hundred basis points, which is two per cent, and bond values drop four per cent for every one per cent rise in yields.
[2113] Step one: find Apex Bank's current capital ratio and its lower tolerance alarm percentage.
[2129] One thousand two hundred divided by eight thousand, times one hundred, gives a fifteen per cent current capital ratio. For the lower tolerance alarm, fifteen minus one gives fourteen per cent.
[2141] Step two: find the rupee stress loss on the two thousand five hundred crore rupee bond portfolio.
[2157] First scale the sensitivity: four times two gives an eight per cent price drop. Eight per cent of two thousand five hundred crore, so on your calculator two thousand five hundred times zero point zero eight gives a two hundred crore rupee loss.
[2172] Step three: find the stressed capital and the stressed capital ratio on the same eight thousand crore rupee risk-weighted assets.
[2190] One thousand two hundred minus two hundred gives one thousand crore rupees of stressed capital. Then one thousand divided by eight thousand, times one hundred, gives a twelve point five per cent stressed capital ratio.
[2203] Step four: has Apex Bank breached its risk capacity or its risk tolerance, and who must get this finding at once?
[2217] At twelve point five per cent, it stays above the eleven point five per cent capacity floor, yet it breaches the fourteen per cent tolerance alarm. Under RBI rules, the weakness goes to the Board for an immediate action plan, while ALCO reviews the limits.
## Mixed practice
[2232] Now six questions in the way recent papers ask them. First, three statements. One: stress testing looks forward, at unlikely but plausible shocks. Two: it is run only as a regulatory formality. Three: a sensitivity test moves several variables together. Which are correct?
[2261] Statement one only. Stress testing uncovers real weaknesses for the Board to act on, and a sensitivity test moves one variable; several together is a scenario.
[2272] Question two, except form. All of these are COSO two thousand four objective categories except one: strategic, operations, monitoring, compliance. Which is the odd one out?
[2291] Monitoring. It is one of the eight components. The fourth objective is reporting.
[2296] Question three, a treasury case. A dealer books a foreign-exchange deal, and the same desk also values it at the end of the day and settles it. Which control is broken, and which office should track the risk on its own?
[2316] Front, middle, and back office separation is broken. An independent middle office must track market risk in real time apart from treasury dealers.
[2326] Question four, statement form. Statement one: the Board of Directors approves the bank's risk management policy. Statement two: the RMCB has a majority of executive directors. Statement three: moving the CRO out before the end of the tenure needs the Board's approval and is reported to RBI. Which statements are correct?
[2355] Statements one and three only. Statement two is false because the RMCB must have a majority of non-executive directors.
[2363] Question five, a case. A bank pays for the small, frequent losses from counterfeit notes at its counters out of its own provisions, and buys no cover for them. Name the response, and its other name.
[2382] Accept, also called risk retention. The bank self-bears small, predictable expected losses through reserves or provisions.
[2391] Question six, no options. Give the full form of PCA. Then name the audit that examines transactions soon after they happen, as an early warning.
[2406] Prompt Corrective Action. And that's concurrent audit, part of the third line.
## The map, from memory
[2411] Five parts to rebuild, and you go first each time. Capacity, appetite, tolerance: what is each?
[2426] Capacity is what you can carry, appetite is what you choose, set by the Board, and tolerance is how far you may drift. Four responses: avoid, reduce, share, accept. Branch two: the committee tree?
[2447] Board, then the RMCB, mostly non-executives, meeting every quarter; below it the executives' RMC, with the credit, market and operational risk committees and ALCO; and a CRO with no business targets and no dual hatting. Branch three: the three lines?
[2470] The business owns the risk, the risk function and compliance challenge, audit assures. Branch four: all risks together?
[2484] ERM, built in four parts: strategy, organisation, process, systems. COSO two thousand four has four objectives and eight components; COSO twenty seventeen has five components and twenty principles. Branch five: what if, and how RBI supervises?
[2508] Sensitivity moves one lever, scenario moves many levers in one story, historical or hypothetical. And RBI supervises by chance of failure and impact, not size. That's the whole map.
## Close
[2522] So that gives you the full risk framework: the process, the four responses, the capacity-appetite-tolerance dial, and the committee tree with the CRO rules.
[2532] You can name the three lines, the four parts of integrated risk management, COSO's lists, the stress test and its two kinds, and how risk-based supervision works. That covers the risk management framework in the syllabus.
[2545] If one of them slipped, that chapter is worth ten more minutes. Then sketch the committees and the three lines on a blank page. Two minutes.
[2554] Next class, we pick up the one tool every risk number needs: the calculator. Think about whether a basic calculator can find a standard deviation before we meet again.
[2565] That's the framework done. Bring your calculator to the next class; we'll need it from the first minute.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
