// CAIIB BFM C07 - Chapter 1
(function (root) {
  const SCREENS = [{"ch": 1, "lid": "N001", "start": 0.5, "end": 12.48, "hold": null, "kind": "steps", "data": {"title": "Treasury Desk · Noon Loss", "steps": [{"text": "Morning book: ₹100 cr G-secs", "tone": "dark"}, {"text": "By noon: ₹2 cr value vanished", "tone": "coral"}], "step_ts": [0.5, 8.86]}, "t0": 0.0, "t1": 13.2, "sents": [0.5, 3.94, 8.86]}, {"ch": 1, "lid": "N002", "start": 13.2, "end": 23.08, "hold": null, "kind": "two_cards", "data": {"title": "Why Did Value Fall?", "left": {"title": "Not Credit", "body": ["No fraud", "No default"], "tone": "dark"}, "right": {"title": "Rate Move", "body": ["New bonds pay more", "Old bond prices fall"], "tone": "gold"}}, "t0": 13.2, "t1": 23.76, "sents": [13.2, 16.64]}, {"ch": 1, "lid": "N003", "start": 23.76, "end": 30.32, "hold": {"start": 30.69, "dur": 4.0, "end": 34.69}, "kind": "single_card", "data": {"title": "Two Questions · Pause & Think", "card_title": "Who Stops the Desk?", "body": ["1. Who has the authority?", "2. At what exact number?"], "tone": "gold"}, "t0": 23.76, "t1": 35.06, "sents": [23.76]}, {"ch": 1, "lid": "N004", "start": 35.06, "end": 41.4, "hold": {"start": 41.79, "dur": 3.0, "end": 44.79}, "kind": "single_card", "data": {"title": "One More Question", "card_title": "After Cutting the Position...", "body": ["Is the bank fully safe", "for the rest of the day?"], "tone": "teal"}, "t0": 35.06, "t1": 45.18, "sents": [35.06]}, {"ch": 1, "lid": "N006", "start": 45.18, "end": 54.88, "hold": null, "kind": "two_cards", "data": {"title": "The Bond Seesaw (Recall)", "left": {"title": "Market Yields ↑", "body": ["New rates climb"], "tone": "coral"}, "right": {"title": "Bond Prices ↓", "body": ["₹2 cr loss by noon"], "tone": "gold"}}, "t0": 45.18, "t1": 55.36, "sents": [45.18]}, {"ch": 1, "lid": "N010", "start": 55.36, "end": 64.54, "hold": null, "kind": "single_card", "data": {"title": "Market Risk", "card_title": "Loss From Price Moves", "body": ["Interest rates · Forex", "Bonds · Shares · Gold"], "tone": "gold"}, "t0": 55.36, "t1": 65.14, "sents": [55.36, 59.58]}, {"ch": 1, "lid": "N011", "start": 65.14, "end": 73.02, "hold": null, "kind": "single_card", "data": {"title": "Biggest Desk Risk", "card_title": "Held to Trade", "body": ["Prices change all day", "Exposure stays live"], "tone": "dark"}, "t0": 65.14, "t1": 73.78, "sents": [65.14]}, {"ch": 1, "lid": "N015", "start": 73.78, "end": 78.38, "hold": null, "kind": "two_cards", "data": {"title": "Tighter Brakes Needed", "left": {"title": "Branch Loan", "body": ["Slow-moving credit"], "tone": "dark"}, "right": {"title": "Trading Desk", "body": ["Needs tighter brakes"], "tone": "gold"}}, "t0": 73.78, "t1": 78.92, "sents": [73.78]}, {"ch": 1, "lid": "N016", "start": 78.92, "end": 82.06, "hold": null, "kind": "single_card", "data": {"title": "Branch Loan Worst Case", "card_title": "₹10 Lakh Loan", "body": ["Worst-case loss is clear"], "tone": "dark"}, "t0": 78.92, "t1": 82.42, "sents": [78.92]}, {"ch": 1, "lid": "N017", "start": 82.42, "end": 87.2, "hold": null, "kind": "single_card", "data": {"title": "Natural Loss Cap", "card_title": "Max Loss = ₹10 L + Interest", "body": ["Borrower defaults → loss stops there"], "tone": "teal"}, "t0": 82.42, "t1": 87.2, "sents": [82.42]}, {"ch": 1, "lid": "N018", "start": 87.2, "end": 94.66, "hold": null, "kind": "single_card", "data": {"title": "Trading Desk Is Different", "card_title": "No Natural Cap", "body": ["3 dangers make losses fast"], "tone": "coral"}, "t0": 87.2, "t1": 94.66, "sents": [87.2, 90.0]}, {"ch": 1, "lid": "N019", "start": 94.66, "end": 102.38, "hold": null, "kind": "single_card", "data": {"title": "Danger 1 · Huge Deal Size", "card_title": "Few Dealers · Huge Tickets", "body": ["One deal = hundreds of crores"], "tone": "gold"}, "t0": 94.66, "t1": 102.38, "sents": [94.66, 99.18]}, {"ch": 1, "lid": "N020", "start": 102.38, "end": 107.02, "hold": null, "kind": "single_card", "data": {"title": "Danger 2 · Leverage", "card_title": "Borrowed Money", "body": ["Magnifies every price move"], "tone": "coral"}, "t0": 102.38, "t1": 107.7, "sents": [102.376, 105.8]}, {"ch": 1, "lid": "N021", "start": 107.7, "end": 113.6, "hold": null, "kind": "single_card", "data": {"title": "How Leverage Works", "card_title": "10× Borrowed Position", "body": ["Bonds = 10× own capital"], "tone": "gold"}, "t0": 107.7, "t1": 113.6, "sents": [107.7, 110.04]}, {"ch": 1, "lid": "N022", "start": 113.6, "end": 118.74, "hold": null, "kind": "single_card", "data": {"title": "Leverage Wipeout", "card_title": "10% Price Fall = 100% Loss", "body": ["All own money wiped out"], "tone": "coral"}, "t0": 113.6, "t1": 119.28, "sents": [113.6]}, {"ch": 1, "lid": "N023", "start": 119.28, "end": 124.68, "hold": null, "kind": "single_card", "data": {"title": "Danger 3 · Speed", "card_title": "Minutes · Irreversible", "body": ["Prices move fast", "Taken loss cannot be undone"], "tone": "coral"}, "t0": 119.28, "t1": 125.42, "sents": [119.28]}, {"ch": 1, "lid": "N024", "start": 125.42, "end": 128.34, "hold": null, "kind": "single_card", "data": {"title": "What a Desk Needs", "card_title": "Two Essential Controls", "body": ["Beyond branch loan rules"], "tone": "gold"}, "t0": 125.42, "t1": 128.72, "sents": [125.42]}, {"ch": 1, "lid": "N025", "start": 128.72, "end": 135.04, "hold": null, "kind": "two_cards", "data": {"title": "Two Desk Safeguards", "left": {"title": "1. All-Day Watch", "body": ["Independent monitor"], "tone": "gold"}, "right": {"title": "2. Fixed Loss Cap", "body": ["Set before loss starts"], "tone": "teal"}}, "t0": 128.72, "t1": 135.66, "sents": [128.72]}, {"ch": 1, "lid": "N026", "start": 135.66, "end": 137.68, "hold": null, "kind": "single_card", "data": {"title": "Question 1", "card_title": "Who Watches the Book?", "body": ["Independent of the dealer"], "tone": "gold"}, "t0": 135.66, "t1": 138.24, "sents": [135.66]}, {"ch": 1, "lid": "N027", "start": 138.24, "end": 153.5, "hold": null, "kind": "three_cards", "data": {"title": "Three-Office Walls (Recall)", "items": [{"title": "Front Office", "body": ["Executes trades"], "tone": "gold"}, {"title": "Back Office", "body": ["Settles & confirms"], "tone": "dark"}, {"title": "Mid-Office", "body": ["Measures risk daily"], "tone": "teal"}], "card_ts": [138.24, 144.36, 151.12], "footer": "No dealer ever confirms her own trade"}, "t0": 138.24, "t1": 154.24, "sents": [138.24, 144.28]}, {"ch": 1, "lid": "N036", "start": 154.24, "end": 164.72, "hold": null, "kind": "single_card", "data": {"title": "Independent Reporting", "card_title": "Mid-Office → ALCO", "body": ["Reports outside treasury head", "Can stop desk same day"], "tone": "teal"}, "t0": 154.24, "t1": 165.42, "sents": [154.24]}, {"ch": 1, "lid": "N037", "start": 165.42, "end": 171.58, "hold": null, "kind": "single_card", "data": {"title": "Watching Alone Isn't Enough", "card_title": "Need a Clear Rupee Cap", "body": ["Fixed before any loss starts"], "tone": "gold"}, "t0": 165.42, "t1": 171.92, "sents": [165.42, 166.9]}, {"ch": 1, "lid": "N038", "start": 171.92, "end": 177.14, "hold": null, "kind": "single_card", "data": {"title": "Stop-Loss Limit", "card_title": "Loss Cap Fixed in Advance", "body": ["Hard rupee ceiling per desk"], "tone": "gold"}, "t0": 171.92, "t1": 177.8, "sents": [171.92, 174.26]}, {"ch": 1, "lid": "N039", "start": 177.8, "end": 182.76, "hold": null, "kind": "single_card", "data": {"title": "When Stop-Loss Is Hit", "card_title": "Position Must Be Cut", "body": ["Close the bonds immediately"], "tone": "coral"}, "t0": 177.8, "t1": 183.28, "sents": [177.8]}, {"ch": 1, "lid": "N039a", "start": 183.28, "end": 186.7, "hold": null, "kind": "single_card", "data": {"title": "Mental Picture", "card_title": "Works Like a Fuse", "body": ["Blows when current is too high"], "tone": "teal"}, "t0": 183.28, "t1": 187.2, "sents": [183.28]}, {"ch": 1, "lid": "N040", "start": 187.2, "end": 192.8, "hold": {"start": 193.13, "dur": 4.0, "end": 197.13}, "kind": "steps", "data": {"title": "Pause & Choose · Who Fixes Stop-Loss?", "steps": [{"text": "A. The dealer herself", "tone": "plain"}, {"text": "B. Reserve Bank of India", "tone": "plain"}, {"text": "C. The bank's own Board", "tone": "plain"}]}, "t0": 187.2, "t1": 197.46, "sents": [187.2]}, {"ch": 1, "lid": "N041", "start": 197.46, "end": 205.7, "hold": null, "kind": "two_cards", "data": {"title": "Not Dealer · Not RBI", "left": {"title": "Not Dealer", "body": ["Losing dealer wants room"], "tone": "coral", "strike": true}, "right": {"title": "Not RBI", "body": ["Risk appetite varies"], "tone": "coral", "strike": true}}, "t0": 197.46, "t1": 206.22, "sents": [197.46, 199.08]}, {"ch": 1, "lid": "N042", "start": 206.22, "end": 213.62, "hold": null, "kind": "single_card", "data": {"title": "Who Sets Limits", "card_title": "Board of Directors", "body": ["Via Risk Management Committee (RMC)"], "tone": "teal"}, "t0": 206.22, "t1": 214.06, "sents": [206.22]}, {"ch": 1, "lid": "N043", "start": 214.06, "end": 217.14, "hold": null, "kind": "single_card", "data": {"title": "Annual Approval", "card_title": "RMC Approves Every Year", "body": ["Sets risk policy & stop-loss caps"], "tone": "gold"}, "t0": 214.06, "t1": 217.68, "sents": [214.06]}, {"ch": 1, "lid": "N044", "start": 217.68, "end": 223.48, "hold": null, "kind": "single_card", "data": {"title": "Who Enforces Limits", "card_title": "ALCO (Senior Managers)", "body": ["Mid-Office reports to ALCO", "Ensures limits are kept"], "tone": "teal"}, "t0": 217.68, "t1": 223.94, "sents": [217.68]}, {"ch": 1, "lid": "N045", "start": 223.94, "end": 232.5, "hold": null, "kind": "two_cards", "data": {"title": "Don't Mix Up the Two Committees", "left": {"title": "Board RMC", "body": ["SETS the limits"], "tone": "gold"}, "right": {"title": "ALCO", "body": ["WATCHES they are kept"], "tone": "teal"}}, "t0": 223.94, "t1": 233.12, "sents": [223.94]}, {"ch": 1, "lid": "N046", "start": 233.12, "end": 241.62, "hold": null, "kind": "single_card", "data": {"title": "Escalation Rule", "card_title": "Hit Limit → Cut or Escalate", "body": ["Cut position immediately", "Or escalate straight to ALCO"], "tone": "coral"}, "t0": 233.12, "t1": 242.28, "sents": [233.12, 234.92]}, {"ch": 1, "lid": "N047", "start": 242.28, "end": 247.48, "hold": null, "kind": "single_card", "data": {"title": "Now the Exact Number", "card_title": "One Daily Dealer Measure", "body": ["Converts yield move into rupees"], "tone": "gold"}, "t0": 242.28, "t1": 247.94, "sents": [242.28, 244.02]}, {"ch": 1, "lid": "N048", "start": 247.94, "end": 266.36, "hold": null, "kind": "steps", "data": {"title": "Bond Book · BPV Calculation", "steps": [{"text": "Book: ₹100 cr · Modified Duration = 5", "tone": "dark"}, {"text": "+1% yield → −5% price = −₹5 crore", "tone": "gold"}, {"text": "1 bp = 0.01% → BPV = ₹5 lakh / bp", "tone": "teal"}], "step_ts": [247.94, 253.94, 258.44]}, "t0": 247.94, "t1": 266.86, "sents": [247.94, 258.44]}, {"ch": 1, "lid": "N057", "start": 266.86, "end": 275.7, "hold": null, "kind": "single_card", "data": {"title": "Practice Recall · Last Class", "card_title": "₹10 cr Bond · MD = 4.5", "body": ["Yields rise +10 basis points"], "tone": "gold"}, "t0": 266.86, "t1": 276.08, "sents": [266.86]}, {"ch": 1, "lid": "N059", "start": 276.08, "end": 278.54, "hold": {"start": 278.78, "dur": 8.0, "end": 286.78}, "kind": "single_card", "data": {"title": "Your Turn · Pause & Calculate", "card_title": "₹10 cr · MD 4.5 · +10 bps", "body": ["Find: 1. BPV", "2. Rupee loss"], "tone": "gold"}, "t0": 276.08, "t1": 287.02, "sents": [276.08]}, {"ch": 1, "lid": "N060", "start": 287.02, "end": 293.16, "hold": null, "kind": "single_card", "data": {"title": "Step 1 · Full 1% Move", "card_title": "4.5% of ₹10 cr = ₹45 Lakh", "body": ["Price drop for +100 bps"], "tone": "gold"}, "t0": 287.02, "t1": 293.52, "sents": [287.02]}, {"ch": 1, "lid": "N061", "start": 293.52, "end": 300.82, "hold": null, "kind": "steps", "data": {"title": "Step 2 · BPV & 10-bp Loss", "steps": [{"text": "BPV = ₹45 lakh ÷ 100 = ₹45,000", "tone": "gold"}, {"text": "10 bps loss = 10 × ₹45,000 = ₹4.50 lakh", "tone": "teal"}]}, "t0": 293.52, "t1": 301.18, "sents": [293.52, 297.74]}, {"ch": 1, "lid": "N062", "start": 301.18, "end": 306.8, "hold": null, "kind": "single_card", "data": {"title": "Back to the ₹100 cr Desk", "card_title": "Stop-Loss = ₹2 cr · BPV = ₹5 L", "body": ["Every +1 bp costs ₹5 lakh"], "tone": "gold"}, "t0": 301.18, "t1": 307.24, "sents": [302.36]}, {"ch": 1, "lid": "N063", "start": 307.24, "end": 311.6, "hold": {"start": 311.82, "dur": 5.0, "end": 316.82}, "kind": "single_card", "data": {"title": "Pause & Calculate Trigger", "card_title": "Stop-Loss ₹2 cr · BPV ₹5 Lakh", "body": ["How many bps trigger the stop-loss?"], "tone": "gold"}, "t0": 307.24, "t1": 317.04, "sents": [307.24]}, {"ch": 1, "lid": "N063a", "start": 317.04, "end": 320.64, "hold": null, "kind": "single_card", "data": {"title": "Stop-Loss Trigger", "card_title": "₹2 cr ÷ ₹5 lakh = 40 bps", "body": ["Trigger = 40 basis points"], "tone": "teal"}, "t0": 317.04, "t1": 321.0, "sents": [317.04]}, {"ch": 1, "lid": "N064", "start": 321.0, "end": 323.4, "hold": null, "kind": "single_card", "data": {"title": "This Morning's Move", "card_title": "Exactly +40 bps", "body": ["Matched the noon loss"], "tone": "gold"}, "t0": 321.0, "t1": 324.02, "sents": [321.0]}, {"ch": 1, "lid": "N065", "start": 324.02, "end": 330.2, "hold": null, "kind": "steps", "data": {"title": "Fuse Blown at Noon", "steps": [{"text": "Yields rose +40 bps → ₹2 cr loss", "tone": "coral"}, {"text": "Mid-Office stepped in to cut", "tone": "teal"}]}, "t0": 324.02, "t1": 330.6, "sents": [324.02]}, {"ch": 1, "lid": "N066", "start": 330.6, "end": 333.24, "hold": null, "kind": "single_card", "data": {"title": "Common Exam Trap", "card_title": "4 bps vs 40 bps", "body": ["A 10× slip loses easy marks"], "tone": "coral"}, "t0": 330.6, "t1": 333.54, "sents": [330.6]}, {"ch": 1, "lid": "N067", "start": 333.54, "end": 339.46, "hold": null, "kind": "two_cards", "data": {"title": "Where the 10× Slip Happens", "left": {"title": "Wrong (0.1%)", "body": ["10× too large"], "tone": "coral", "strike": true}, "right": {"title": "Right (0.01%)", "body": ["1 bp = 1/100 of 1%"], "tone": "teal"}}, "t0": 333.54, "t1": 339.46, "sents": [333.54]}, {"ch": 1, "lid": "N068", "start": 339.46, "end": 346.28, "hold": null, "kind": "single_card", "data": {"title": "Effect of the Slip", "card_title": "Wrong BPV = ₹50 Lakh", "body": ["₹2 cr ÷ ₹50 L = 4 bps (wrong!)"], "tone": "coral"}, "t0": 339.46, "t1": 346.64, "sents": [339.46]}, {"ch": 1, "lid": "N069", "start": 346.64, "end": 350.4, "hold": null, "kind": "single_card", "data": {"title": "Lock This Fact", "card_title": "1 Basis Point = 0.01%", "body": ["Divide 1% move by 100"], "tone": "teal"}, "t0": 346.64, "t1": 350.4, "sents": [346.64]}, {"ch": 1, "lid": "N070", "start": 350.4, "end": 356.42, "hold": null, "kind": "single_card", "data": {"title": "Inverse Link", "card_title": "Bigger BPV → Fewer bps", "body": ["Hits stop-loss much faster"], "tone": "gold"}, "t0": 350.4, "t1": 357.08, "sents": [350.4]}, {"ch": 1, "lid": "N070a", "start": 357.08, "end": 366.6, "hold": null, "kind": "steps", "data": {"title": "Exam Formula · Dec 2025 (5 Marks)", "steps": [{"text": "Step 1: Find BPV (1% loss ÷ 100)", "tone": "gold"}, {"text": "Step 2: Trigger bps = Stop-Loss ÷ BPV", "tone": "teal"}]}, "t0": 357.08, "t1": 367.02, "sents": [357.08, 361.14]}, {"ch": 1, "lid": "N071", "start": 367.02, "end": 369.36, "hold": null, "kind": "single_card", "data": {"title": "First Question Answered", "card_title": "Stop-Loss Governance & Math", "body": ["Clear owner · Clear trigger"], "tone": "teal"}, "t0": 367.02, "t1": 369.72, "sents": [367.02]}, {"ch": 1, "lid": "N072", "start": 369.72, "end": 376.48, "hold": null, "kind": "three_cards", "data": {"title": "Recap · Bond Desk Fuse", "items": [{"title": "Board RMC", "body": ["Sets stop-loss"], "tone": "gold"}, {"title": "Mid-Office", "body": ["Watches live"], "tone": "dark"}, {"title": "40 bps", "body": ["Exact trigger"], "tone": "teal"}]}, "t0": 369.72, "t1": 376.86, "sents": [369.72]}, {"ch": 1, "lid": "N073", "start": 376.86, "end": 383.96, "hold": null, "kind": "single_card", "data": {"title": "Next Danger When Selling", "card_title": "Liquidity Risk", "body": ["Fuse blows → desk must sell"], "tone": "coral"}, "t0": 376.86, "t1": 384.44, "sents": [376.86, 380.04]}, {"ch": 1, "lid": "N074", "start": 384.44, "end": 388.52, "hold": null, "kind": "single_card", "data": {"title": "What Liquidity Means", "card_title": "Asset → Cash Easily", "body": ["Speed without losing value"], "tone": "gold"}, "t0": 384.44, "t1": 388.96, "sents": [384.44]}, {"ch": 1, "lid": "N075", "start": 388.96, "end": 391.94, "hold": {"start": 392.1, "dur": 3.0, "end": 395.1}, "kind": "single_card", "data": {"title": "Pause & Think", "card_title": "No Buyers at Fair Price?", "body": ["What risk hits the desk now?"], "tone": "coral"}, "t0": 388.96, "t1": 395.26, "sents": [388.96]}, {"ch": 1, "lid": "N076", "start": 395.26, "end": 406.62, "hold": null, "kind": "single_card", "data": {"title": "Market Liquidity Risk", "card_title": "Hard to Exit Without Discount", "body": ["Steep discount to sell fast", "Second liquidity kind comes later"], "tone": "teal"}, "t0": 395.26, "t1": 407.2, "sents": [395.26, 401.78]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.C07UI;
    const d = sc.data;
    const hold = sc.hold;
    const sents = sc.sents || [];
    const rawSi = getSentStep(t, sc);
    const hasPreIntro = Boolean(sents.length > 0 && sents[0] > sc.start + 0.15);
    const si = hasPreIntro ? (rawSi + 1) : Math.max(0, rawSi);
    const nSteps = Math.max(1, sents.length + (hasPreIntro ? 1 : 0));
    const inHold = Boolean(hold && t >= hold.start - 0.05);
    const p = U.ease(U.lin(t, sc.start, sc.start + 0.22));
    let out = "";

    function stepDots(active, total, yPos = 668) {
      if (total <= 1) return "";
      let s = "";
      const gap = 24;
      const startX = 640 - ((total - 1) * gap) / 2;
      for (let i = 0; i < total; i++) {
        const col = i <= active ? U.C.gold : "#3E372D";
        const r = i === active ? 7 : 5;
        s += `<circle cx="${(startX + i * gap).toFixed(1)}" cy="${yPos}" r="${r}" fill="${col}"/>`;
      }
      return s;
    }

    if (sc.kind === "single_card") {
      out += U.heading(d.title, U.C.gold);
      const baseTone = d.tone || "dark";
      const altTone = baseTone === "dark" ? "gold" : "dark";
      const curTone = (nSteps > 1 && si % 2 === 1 && !inHold) ? altTone : baseTone;
      const bodyShow = (d.body && d.body.length >= 2 && si === 0 && !inHold) ? [d.body[0]] : d.body;
      const hiLine = (nSteps > 1 && si >= 1 && bodyShow && bodyShow.length > 0 && !inHold) ? (si % bodyShow.length) : -1;
      out += U.card(120, 150, 1040, 380, d.card_title, bodyShow, {
        tone: curTone, titleSize: 44, bodySize: 40, align: "center",
        strokeW: (si % 2 === 1 && !inHold) ? 4.5 : 2.5,
        highlightLine: hiLine,
      });
      out += stepDots(si, nSteps);
    } else if (sc.kind === "two_cards") {
      out += U.heading(d.title, U.C.gold);
      const showRight = (nSteps === 1 || si >= 1 || inHold);
      const leftOp = (nSteps >= 3 && si === 2 && !inHold) ? 0.58 : 1.0;
      const leftHi = (nSteps >= 2 && si === 1 && !inHold) ? 0 : -1;
      const rightHi = (nSteps >= 2 && si >= 2 && !inHold) ? (si % Math.max(1, d.right.body.length)) : -1;
      out += U.card(90, 150, 530, 395, d.left.title, d.left.body, {
        tone: d.left.tone, strike: d.left.strike, titleSize: 38, bodySize: 36,
        opacity: leftOp, highlightLine: leftHi,
      });
      if (showRight) {
        out += U.card(660, 150, 530, 395, d.right.title, d.right.body, {
          tone: d.right.tone, strike: d.right.strike, titleSize: 38, bodySize: 36,
          strokeW: (si >= 2 && !inHold) ? 4.5 : 2.5, highlightLine: rightHi,
        });
      }
      out += stepDots(si, nSteps);
    } else if (sc.kind === "three_cards") {
      out += U.heading(d.title, U.C.gold);
      let actIdx;
      if (d.card_ts && d.card_ts.length > 0 && !inHold) {
        actIdx = 0;
        for (let k = 0; k < d.card_ts.length; k++) { if (t >= d.card_ts[k] - 0.05) actIdx = k; }
      } else {
        actIdx = (nSteps === 1 || inHold || si >= nSteps - 1) ? (d.items.length - 1) : Math.min(d.items.length - 1, si);
      }
      const tcItems = d.items.map((it, idx) => {
        if (!inHold && d.card_ts && idx === actIdx && (Math.abs(si - actIdx) % 2 === 1)) {
          return Object.assign({}, it, { tone: it.tone === "teal" ? "gold" : "teal" });
        }
        return it;
      });
      out += U.threeCards(tcItems, actIdx);
      if ((d.card_ts ? (t >= d.card_ts[d.card_ts.length - 1] + 2.2) : (si >= d.items.length)) && !inHold) {
        const bTone = (si % 2 === 1) ? "teal" : "gold";
        out += U.card(80, 545, 1120, 86, "", [d.footer || "Weigh all three step by step"], { tone: bTone, bodySize: 36, align: "center" });
      }
      out += stepDots(si, nSteps);
    } else if (sc.kind === "funnel") {
      out += U.heading(d.title, U.C.gold);
      const actIdx = (nSteps === 1 || inHold || si >= nSteps - 1) ? (d.stages.length - 1) : Math.min(d.stages.length - 1, si);
      out += U.funnelFlow(d.stages, actIdx, d.note || "");
      out += stepDots(si, nSteps);
    } else if (sc.kind === "choice_q") {
      out += U.heading(d.title, U.C.gold);
      if (d.prev_ans) {
        out += U.card(90, 118, 1100, 88, "", [d.prev_ans], { tone: "teal", bodySize: 35 });
      }
      const qy = d.prev_ans ? 230 : 145;
      const qTone = (nSteps >= 2 && si % 2 === 1 && !inHold) ? "gold" : "dark";
      out += U.card(90, qy, 1100, 126, "", [d.q], { tone: qTone, bodySize: 40, align: "center" });
      const showOpts = (nSteps === 1 || si >= 1 || inHold);
      if (showOpts) {
        const oy = qy + 158;
        out += U.card(90, oy, 530, 146, "", [d.opts[0]], { tone: "dark", bodySize: 38, align: "center" });
        out += U.card(660, oy, 530, 146, "", [d.opts[1]], { tone: "dark", bodySize: 38, align: "center" });
      }
    } else if (sc.kind === "four_opts") {
      const headCol = (si % 2 === 1 && !inHold) ? U.C.teal : U.C.gold;
      out += U.heading(d.title, headCol);
      const bh = d.opts.length === 3 ? 130 : 108;
      const gap = 20;
      let showCount;
      if (inHold) {
        showCount = d.opts.length;
      } else if (d.opt_ts && d.opt_ts.length > 0) {
        showCount = 0;
        for (let k = 0; k < d.opt_ts.length; k++) { if (t >= d.opt_ts[k] - 0.05) showCount = k + 1; }
        showCount = Math.max(1, showCount);
      } else {
        showCount = Math.min(d.opts.length, Math.max(1, si + 1));
      }
      for (let idx = 0; idx < showCount; idx++) {
        out += U.card(110, 135 + idx * (bh + gap), 1060, bh, "", [d.opts[idx]], { tone: "dark", bodySize: 36 });
      }
      if (nSteps > d.opts.length && !inHold && si >= d.opts.length) {
        const barTone = (si % 2 === 0) ? "gold" : "teal";
        out += U.card(110, 585, 1060, 78, "", ["Check each statement · Pick correct"], { tone: barTone, bodySize: 34, align: "center" });
      }
    } else if (sc.kind === "table") {
      out += U.heading(d.title, U.C.gold);
      const totalR = d.rows.length;
      const revRows = (nSteps === 1 || inHold || si >= nSteps - 1) ? totalR : Math.min(totalR, Math.max(2, Math.ceil(((si + 1) / nSteps) * totalR)));
      const showFoot = (nSteps === 1 || inHold || si >= nSteps - 1) ? (d.footer || "") : "";
      const hiRow = (!inHold && nSteps > 1) ? (si % revRows) : -1;
      const hiFoot = (!inHold && Boolean(showFoot) && si >= nSteps - 1);
      out += U.tableGrid(110, 120, 1060, d.headers, d.rows, revRows, hiRow, showFoot, hiFoot);
    } else if (sc.kind === "steps") {
      out += U.heading(d.title, U.C.gold);
      const totalSt = d.steps.length;
      let actIdx;
      if (d.step_ts && d.step_ts.length > 0 && !inHold) {
        actIdx = 0;
        for (let k = 0; k < d.step_ts.length; k++) { if (t >= d.step_ts[k] - 0.05) actIdx = k; }
        if (si >= nSteps - 1) actIdx = totalSt - 1;
      } else {
        actIdx = (nSteps === 1 || inHold || si >= nSteps - 1) ? (totalSt - 1) : Math.min(totalSt - 1, si);
      }
      const showSteps = d.steps.map((st, idx) => {
        if (!inHold && idx === actIdx && (si >= totalSt || d.step_ts)) {
          const flip = (st.tone === "teal") ? "gold" : "teal";
          const alt = (Math.abs(si - actIdx) % 2 === 1) ? flip : st.tone;
          return { text: st.text, tone: alt };
        }
        return st;
      });
      out += U.stepStack(110, 140, 1060, showSteps, actIdx);
      out += stepDots(si, nSteps);
    } else if (sc.kind === "four_boxes") {
      const focusIdx = (d.filled > 0 && si >= 1) ? ((d.filled - 1 + (si % 2)) % d.filled) : -1;
      out += U.fourBoxes(d.filled, focusIdx);
      if (d.prompt) {
        const pTone = inHold ? "gold" : (si % 2 === 1 ? "gold" : "dark");
        out += U.card(90, 608, 1100, 84, "", [d.prompt], { tone: pTone, bodySize: 36, align: "center" });
      }
    } else if (sc.kind === "endcard") {
      out += U.endCard(t, d.show_end, si + (d.alt ? 1 : 0), d.sub || "");
    }

    if (hold) {
      out += U.pauseRing(t, hold);
    }
    return `<g opacity="${p.toFixed(3)}">${out}</g>`;
  }

  root.C07_CHAPTERS = root.C07_CHAPTERS || {};
  root.C07_CHAPTERS[1] = {
    t0: 0.0,
    t1: 407.2,
    render(t) {
      for (let i = 0; i < SCREENS.length; i++) {
        const sc = SCREENS[i];
        if (t >= sc.t0 && t < sc.t1) {
          return renderScreen(t, sc);
        }
      }
      return renderScreen(t, SCREENS[SCREENS.length - 1]);
    }
  };
})(window);
