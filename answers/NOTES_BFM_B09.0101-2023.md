{"id": "B09", "title": "Market risk, treasury rooms and limits", "line": "Place every treasury role, set desk limits, and match every market-risk tool.", "video": "HVv5ecwU78E", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Market risk and guardrails", "arms": [
      ["What moves prices", ["Four Basel factors: rates, FX, equity, commodities", "Alternate name is price risk", "Trading book HFT vs banking book"]],
      ["Who runs the floor", ["Board, RMC, ALCO, and middle office", "Front trades, middle watches, back settles", "Strict space, system, and reporting split"]],
      ["Limits and checks", ["Daily sensitivity, VaR, and stop-loss limits", "Independent model checks and quarterly stress tests", "Five daily report qualities, unranked"]],
      ["Liquidity and hedges", ["Market liquidity exits; funding pays cash", "Asset-specific vs market-wide freeze", "Match hedge to factor; hedges cost upside"]]]}}]},
  {"t": "Price risk and four factors", "at": 83, "b": [
    {"p": "Market risk is the risk of loss from movements and **volatility** in market prices, on and off the balance sheet (including forwards and swaps)."},
    {"head": ["Standard", "Market-risk factors"], "row": [
      ["Basel", "Interest rates, exchange rates, equity prices, commodity prices"],
      ["RBI", "Interest rates, security prices, foreign exchange rates, equity prices"],
      ["Trading book", "Held for Trading (HFT) only; marked to market daily"]]},
    {"key": "Market risk’s shorter name is **price risk**. Banking book focuses on steady income and economic value."},
    {"trap": "Calling it basis risk or credit risk is wrong. The exact alternate name is **price risk**."}]},
  {"t": "Credit risk on the desk", "at": 209, "b": [
    {"p": "Credit risk still hits the trading desk in two ways. A rating downgrade (say AA to A) raises yield and drops bond prices even when market rates stay flat, so policies set minimum ratings."},
    {"p": "On derivatives like swaps, current credit exposure equals the sum of **positive** mark-to-market values only. Positive +₹2 crore means the other bank owes you."},
    {"trap": "“Derivative credit risk arises when mark-to-market value is negative.” No. Negative value means you owe them; add only **positive** values."}]},
  {"t": "Four tiers of governance", "at": 347, "b": [
    {"p": "RBI’s 28 November 2025 Guidance Note applies to all commercial, small finance, payments, and local area banks (repealing the 2002 note)."},
    {"rungs": [
      ["Board", "Overall limits", "Policy, overall limits (liquidity, rate, FX, equity), review and audit standards"],
      ["RMC", "Working limits", "Board sub-committee (CEO, CRO, risk heads); approves triggers, stop-losses, models"],
      ["ALCO", "Balance sheet", "Asset Liability Management Committee; pricing, maturity mix, funding, transfer pricing"],
      ["Middle office", "Daily watch", "Market risk group; independent monitoring, measurement, and simulations"]]},
    {"trap": "Under 2025 liquidity directions, tier four is the **ALM support group**, not market risk group."}]},
  {"t": "Three segregated rooms", "at": 476, "b": [
    {"head": ["Room", "Core duties"], "row": [
      ["Front office", "Deals inside FEDAI and FIMMDA codes, dealing hours, and overnight cut-offs; proprietary trades need RMC limit"],
      ["Middle office", "Independent risk watch, daily Price Value of a Basis Point (PVBP), what-if runs; reports to ALCO"],
      ["Back office", "Primary control: trade confirmations, nostro/vostro reconciliation, independent rates, dual-control payments"]]},
    {"key": "Back office has separate reporting, space, and system access; it also checks limit usage from settlements."},
    {"trap": "“Dealer confirms trades, or middle office reports to treasury head.” No. Back office confirms; middle office reports to **ALCO**."}]},
  {"t": "Brokers, leave and products", "at": 571, "b": [
    {"head": ["Rule area", "What must happen"], "row": [
      ["Brokers", "RMC-approved only, no gifts; intermediary only, never principal"],
      ["Brokerage", "Broker notes reach back office same day; paid only by back office"],
      ["Leave & rotation", "Mandatory dealer leave and staff rotation surface hidden losses"],
      ["New product", "Needs approved Market Risk Product Programme, or temporary Product Transaction Memorandum (PTM)"]]},
    {"trap": "“Dealers must take at least 14 continuous days of leave.” That was the repealed 2002 note; the 2025 note drops the 14-day figure."}]},
  {"t": "Limits, triggers and models", "at": 813, "b": [
    {"head": ["Control", "Who sets or checks it"], "row": [
      ["Overall & working limits", "Board sets overall; RMC approves working limits yearly (capacity, controls, audit, revenue)"],
      ["VaR & stop-losses", "Top management sets one bank-wide VaR (95% to 99%, forex/gold/derivatives) and desk triggers"],
      ["Mandatory daily limits", "Daily sensitivity (basis point value) and VaR limits for every marked-to-market desk"],
      ["Models & rates", "RMC policy; documented, independently validated, yearly assumption review; rate reasonability check"]]},
    {"key": "Middle office escalates stop-loss breaches independently above the desk; the dealer never sits quietly."}]},
  {"t": "Stress tests and risk reports", "at": 973, "b": [
    {"p": "Value at Risk (VaR) is back-tested against actual outcomes. **Stress testing** supplements (never replaces) VaR on both trading and banking books, preferably **quarterly** or sooner when ALCO decides."},
    {"p": "Every daily middle-office risk report must have five qualities: **timely**, **reasonably accurate**, highlighting **risk concentrations**, carrying **written commentary**, and **concise**."},
    {"key": "A flawless report that arrives late cannot stop a loss."},
    {"trap": "“The five report qualities are ranked in order of importance.” Older 2002 books ranked them; the 2025 note lists all five unranked."}]},
  {"t": "Market vs funding liquidity", "at": 1110, "b": [
    {"sides": [
      ["Exit a position", "Market liquidity", "Cannot offset or exit at market price. Asset-specific (one bond) or market-wide (whole market freezes)."],
      ["Pay cash outflows", "Funding liquidity", "Cannot meet expected or unexpected cash outflows and collateral needs."]]},
    {"p": "Desks avoid large shares of one issue, thinly traded bonds, unusual maturities, and one-way markets. VaR may adjust for liquidity."},
    {"key": "Sort by cause: price drop = market risk; borrower fails = credit risk; no cash = funding liquidity."}]},
  {"t": "Matching hedges to the risk", "at": 1242, "b": [
    {"head": ["Risk factor", "Mitigation tools"], "row": [
      ["Interest rates rise", "Reduce or close position, shorten duration, interest rate swap, bond future"],
      ["Currency exposure", "Forward, future, money-market hedge, or option"],
      ["Desk-wide defence", "Negatively correlated positions plus firm limits"]]},
    {"p": "Every hedge has a cost: it cuts upside with downside, options cost a premium, and over-the-counter (OTC) hedges add **counterparty credit risk** (lower via central counterparty)."}]},
  {"t": "One full case: risk report", "at": 1339, "b": [
    {"p": "Four lines from Godavari Bank’s month-end risk report:"},
    {"steps": [
      ["Forex VaR breach", "Head of forex self-reports: wrong. Middle office must report independently."],
      ["Oil jumps 20%", "Hits interest rates (yields up, bonds down) and FX (rupee weakens). Shorten duration, hedge FX, diversify."],
      ["New structured product", "Programme takes 3 months: trade temporarily under a Product Transaction Memorandum (PTM)."],
      ["40% of one small bond", "Asset-specific market liquidity risk: selling pushes the price against you."]]}]},
  {"t": "Your turn: six questions", "at": 1483, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A ₹500 crore bond book has 1% daily volatility. What is the loss at 2.33 standard deviations?",
      "Three swaps have mark-to-market values of +₹4 crore, -₹3 crore, and +₹1 crore. What is current credit exposure?",
      "Who grants a discretionary proprietary trading limit to the dealing room?",
      "Who pays brokerage, and when must broker notes reach them?",
      "A dealer’s colleague who coded a pricing model tests it thoroughly. Is that valid?",
      "One old bond has not traded for a month while others trade smoothly. Which liquidity risk?"]}]},
  {"t": "The answers, with the reason", "at": 1483, "b": [
    {"ask": [
      "**₹11.65 crore.** 1% of 500 is 5 crore; 5 × 2.33 = 11.65 crore.",
      "**₹5 crore.** Add only positive values (4 + 1); negative values put credit risk on the counterparty.",
      "**Risk Management Committee (RMC).** Proprietary desk positions require an RMC discretionary limit.",
      "**Back office; same day.** Broker notes go to the back office the same day, and only it pays.",
      "**No.** Model validation must be independent of the people who built it.",
      "**Asset-specific market liquidity risk.** Only one thinly traded bond is stuck, not the whole market."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1615, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Alternate name for market risk?", "Price risk"],
      ["Four Basel market-risk factors?", "Interest rates, exchange rates, equity, commodities"],
      ["Derivative credit exposure?", "Sum of positive mark-to-market values only"],
      ["Four governance tiers, top down?", "Board, RMC, ALCO, market risk group (middle office)"],
      ["Who confirms trades and pays?", "Back office, under at least dual control"],
      ["Middle office reports to?", "ALCO, independently of treasury"],
      ["Dealers sign which two codes?", "FEDAI and FIMMDA"],
      ["Bank-wide VaR limit set by?", "Top management (95% to 99% confidence)"],
      ["Stress-test frequency?", "Preferably quarterly (or sooner as ALCO decides)"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
