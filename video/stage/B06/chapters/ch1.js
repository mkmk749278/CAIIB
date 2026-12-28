// CAIIB BFM B06 - Chapter 1
(function (root) {
  const SCREENS = [{"ch": 1, "lid": "N001", "start": 0.5, "end": 17.26, "hold": null, "kind": "three_cards", "data": {"title": "One Corporate File · Three Facilities", "items": [{"title": "Term Loan", "body": ["Funded loan"], "tone": "gold"}, {"title": "Letter of Credit", "body": ["Trade promise"], "tone": "teal"}, {"title": "Bank Guarantee", "body": ["Credit promise"], "tone": "gold"}]}, "t0": 0.0, "t1": 17.94, "sents": [0.5, 9.76]}, {"ch": 1, "lid": "N002", "start": 17.94, "end": 33.48, "hold": {"start": 33.58, "dur": 10.0, "end": 43.58}, "kind": "single_card", "data": {"title": "Homework Check · Capital Used", "card_title": "₹100 cr Loan · 11.5% Capital", "body": ["At 100% RW → Capital = ?", "At 50% RW → Capital = ?"], "tone": "dark"}, "t0": 17.94, "t1": 43.68, "sents": [17.94, 21.1, 27.44]}, {"ch": 1, "lid": "N003", "start": 43.68, "end": 60.18, "hold": null, "kind": "steps", "data": {"title": "Homework Answer · Half the Capital", "steps": [{"text": "100% RW: ₹100 cr × 11.5% = ₹11.5 cr", "tone": "dark"}, {"text": "50% RW: ₹50 cr × 11.5% = ₹5.75 cr", "tone": "teal"}]}, "t0": 43.68, "t1": 60.6, "sents": [43.68, 51.28, 58.5]}, {"ch": 1, "lid": "N004", "start": 60.6, "end": 81.86, "hold": null, "kind": "three_cards", "data": {"title": "Godavari Steels · Customer File", "items": [{"title": "Term Loan", "body": ["₹100 crore"], "tone": "gold"}, {"title": "LC Limit", "body": ["₹50 crore"], "tone": "teal"}, {"title": "Guarantee", "body": ["₹20 crore"], "tone": "gold"}]}, "t0": 60.6, "t1": 82.28, "sents": [60.6, 64.7, 70.94, 78.22]}, {"ch": 1, "lid": "N005", "start": 82.28, "end": 93.22, "hold": null, "kind": "single_card", "data": {"title": "Starting Formula", "card_title": "RWA = Exposure × Risk Weight", "body": ["Depends first on the borrower"], "tone": "gold"}, "t0": 82.28, "t1": 93.22, "sents": [82.28, 84.52, 89.88]}, {"ch": 1, "lid": "N005a", "start": 93.22, "end": 102.56, "hold": null, "kind": "two_cards", "data": {"title": "Loans vs Guarantees", "left": {"title": "Funded Loan", "body": ["Weight directly"], "tone": "gold"}, "right": {"title": "Guarantee", "body": ["Convert to loan-like", "Then apply weight"], "tone": "teal"}}, "t0": 93.22, "t1": 103.46, "sents": [93.22, 95.7, 101.1]}, {"ch": 1, "lid": "N006", "start": 103.46, "end": 113.84, "hold": null, "kind": "single_card", "data": {"title": "Standardised Approach", "card_title": "RBI Prescribes Risk Weights", "body": ["Mostly from external credit rating"], "tone": "dark"}, "t0": 103.46, "t1": 114.44, "sents": [103.46, 106.4]}, {"ch": 1, "lid": "N007", "start": 114.44, "end": 125.98, "hold": null, "kind": "single_card", "data": {"title": "Safest Borrower · Central Govt", "card_title": "Government of India & RBI", "body": ["Loans, bonds, guarantees = 0%"], "tone": "teal"}, "t0": 114.44, "t1": 126.74, "sents": [114.44, 117.92, 123.34]}, {"ch": 1, "lid": "N008", "start": 126.74, "end": 142.1, "hold": {"start": 142.34, "dur": 4.0, "end": 146.34}, "kind": "two_cards", "data": {"title": "State Governments · Why Higher?", "left": {"title": "State Own Debt", "body": ["Loans & bonds: 0%"], "tone": "teal"}, "right": {"title": "State Guarantee", "body": ["Risk weight: 20%", "Why higher?"], "tone": "gold"}}, "t0": 126.74, "t1": 146.58, "sents": [128.46, 132.68, 137.14]}, {"ch": 1, "lid": "N009", "start": 146.58, "end": 158.04, "hold": null, "kind": "single_card", "data": {"title": "Why State Guarantee Is 20%", "card_title": "Invocation Takes Time", "body": ["Legal and settlement risk", "One notch above State debt"], "tone": "teal"}, "t0": 146.58, "t1": 158.56, "sents": [146.58, 153.04]}, {"ch": 1, "lid": "N010", "start": 158.56, "end": 179.3, "hold": null, "kind": "two_cards", "data": {"title": "Guarantee Family", "left": {"title": "CGTMSE", "body": ["Small business loans", "Guaranteed slice: 0%"], "tone": "teal"}, "right": {"title": "ECGC", "body": ["Export credit insurer", "Risk weight: 20%"], "tone": "gold"}}, "t0": 158.56, "t1": 179.3, "sents": [158.56, 160.7, 170.68]}, {"ch": 1, "lid": "N010a", "start": 179.3, "end": 200.98, "hold": null, "kind": "table", "data": {"title": "Foreign Governments · By Rating", "headers": ["Rating", "Risk Weight"], "rows": [["AAA to AA", "0%"], ["Single A", "20%"], ["BBB", "50%"], ["BB, B & Unrated", "100%"], ["Below B", "150%"]], "footer": "India GoI needs no rating · Foreign does"}, "t0": 179.3, "t1": 201.48, "sents": [179.3, 180.92, 186.263, 194.06, 196.04]}, {"ch": 1, "lid": "N010b", "start": 201.48, "end": 215.78, "hold": null, "kind": "two_cards", "data": {"title": "Multilateral Bodies · RBI Rule", "left": {"title": "Old Myth", "body": ["World Bank, ADB, IMF", "0% weight"], "tone": "coral", "strike": true}, "right": {"title": "RBI Rule", "body": ["World Bank, ADB, IMF", "20% weight"], "tone": "teal"}}, "t0": 201.48, "t1": 216.4, "sents": [201.48, 203.3, 210.5]}, {"ch": 1, "lid": "N011", "start": 216.4, "end": 241.88, "hold": null, "kind": "two_cards", "data": {"title": "Loans to Other Banks", "left": {"title": "Indian Banks", "body": ["By capital, not rating", "Full CET1 + CCB = 20%"], "tone": "gold"}, "right": {"title": "Foreign Banks", "body": ["By external rating", "Unrated = 50%"], "tone": "teal"}}, "t0": 216.4, "t1": 241.88, "sents": [216.4, 220.68, 224.74, 228.02, 236.48]}, {"ch": 1, "lid": "N012", "start": 241.88, "end": 263.86, "hold": null, "kind": "two_cards", "data": {"title": "Corporate Rating Ladder", "left": {"title": "Safer Half", "body": ["AAA: 20% · AA: 30%", "Single A: 50%"], "tone": "teal"}, "right": {"title": "Heavier Half", "body": ["BBB & Unrated: 100%", "BB & below: 150%"], "tone": "gold"}}, "t0": 241.88, "t1": 263.86, "sents": [241.88, 245.94, 249.84, 256.12]}, {"ch": 1, "lid": "N013", "start": 263.86, "end": 294.9, "hold": null, "kind": "steps", "data": {"title": "Unrated Big Borrowers · 150%", "steps": [{"text": "BB = 150% vs Unrated = 100%", "tone": "dark"}, {"text": "RBI closes the unrated loophole", "tone": "gold"}, {"text": "Unrated > ₹200 cr system → 150%", "tone": "coral"}, {"text": "Dropped rating > ₹100 cr → 150%", "tone": "coral"}], "step_ts": [263.86, 273.44, 280.42, 286.6]}, "t0": 263.86, "t1": 294.9, "sents": [263.86, 266.52, 273.44, 280.42, 286.6]}, {"ch": 1, "lid": "N014", "start": 294.9, "end": 312.54, "hold": null, "kind": "steps", "data": {"title": "Rating Tie-Break Rules", "steps": [{"text": "+ / − ignored: A+ and A− = 50%", "tone": "dark"}, {"text": "2 ratings → take higher risk weight", "tone": "gold"}, {"text": "3+ ratings → take 2nd lowest weight", "tone": "teal"}]}, "t0": 294.9, "t1": 312.88, "sents": [294.9, 297.82, 305.26]}, {"ch": 1, "lid": "N014a", "start": 312.88, "end": 337.6, "hold": null, "kind": "table", "data": {"title": "Short-Term Ratings (≤ 1 Year)", "headers": ["Short-Term", "Risk Weight"], "rows": [["A1+", "20%"], ["A1", "30%"], ["A2", "50%"], ["A3", "100%"], ["Below A3", "150%"]], "footer": "Cash Credit always uses Long-Term rating"}, "t0": 312.88, "t1": 338.22, "sents": [312.88, 321.68, 330.827]}, {"ch": 1, "lid": "N015", "start": 338.22, "end": 354.26, "hold": {"start": 354.49, "dur": 12.0, "end": 366.49}, "kind": "single_card", "data": {"title": "Calculator Practice · Jun 2026 Style", "card_title": "₹200 cr Loan · AA Corporate", "body": ["Find Credit RWA", "Find Capital at 9% minimum"], "tone": "dark"}, "t0": 338.22, "t1": 366.72, "sents": [338.22, 342.16, 351.06]}, {"ch": 1, "lid": "N016", "start": 366.72, "end": 381.62, "hold": null, "kind": "steps", "data": {"keys": {"t": 375.8, "k": ["200", "×", "0.3", "×", "0.09", "=", "5.4"]}, "title": "Worked Answer · AA Corporate", "steps": [{"text": "AA weight = 30%", "tone": "dark"}, {"text": "RWA = 200 × 0.30 = ₹60 crore", "tone": "gold"}, {"text": "Capital = 60 × 9% = ₹5.4 crore", "tone": "teal"}]}, "t0": 366.72, "t1": 382.24, "sents": [368.0, 375.7]}, {"ch": 1, "lid": "N016a", "start": 382.24, "end": 398.02, "hold": {"start": 398.4, "dur": 10.0, "end": 408.4}, "kind": "single_card", "data": {"title": "Calculator Practice · RWA Growth", "card_title": "₹60,000 cr · +20% / Year", "body": ["Compounded for 3 years", "What is Year 3 RWA?"], "tone": "dark"}, "t0": 382.24, "t1": 408.78, "sents": [382.24, 384.7, 392.34, 396.44]}, {"ch": 1, "lid": "N016b", "start": 408.78, "end": 418.54, "hold": null, "kind": "steps", "data": {"keys": {"t": 411.4, "k": ["60000", "×", "1.2", "×", "1.2", "×", "1.2", "=", "103680"]}, "title": "Worked Answer · × 1.2 Three Times", "steps": [{"text": "Year 1: 60,000 × 1.2 = 72,000", "tone": "dark"}, {"text": "Year 2: 72,000 × 1.2 = 86,400", "tone": "gold"}, {"text": "Year 3: 86,400 × 1.2 = ₹1,03,680 cr", "tone": "teal"}]}, "t0": 408.78, "t1": 419.04, "sents": [408.78, 411.38]}, {"ch": 1, "lid": "N016c", "start": 419.04, "end": 428.56, "hold": null, "kind": "two_cards", "data": {"title": "Avoid the Linear Trap", "left": {"title": "Wrong: +60%", "body": ["20% × 3 = ₹96,000 cr", "Ignores compounding"], "tone": "coral", "strike": true}, "right": {"title": "Right: × 1.2³", "body": ["₹1,03,680 crore", "Growth on growth"], "tone": "teal"}}, "t0": 419.04, "t1": 429.2, "sents": [419.04, 424.96]}, {"ch": 1, "lid": "N017", "start": 429.2, "end": 450.14, "hold": null, "kind": "two_cards", "data": {"title": "NBFC Risk Weights · Rolled Back", "left": {"title": "Nov 2023 Add-on", "body": ["+25 pp extra weight", "Rolled back Apr 2025"], "tone": "coral", "strike": true}, "right": {"title": "Current Rule", "body": ["Same corporate rating table"], "tone": "teal"}}, "t0": 429.2, "t1": 450.66, "sents": [429.2, 435.04, 444.98]}, {"ch": 1, "lid": "N018", "start": 450.66, "end": 469.42, "hold": null, "kind": "two_cards", "data": {"title": "RBI Accredited Rating Agencies", "left": {"title": "7 Indian", "body": ["Acuité · Brickwork · CARE", "CRISIL · ICRA", "Ind-Ra · INFOMERICS"], "tone": "gold"}, "right": {"title": "4 International", "body": ["CareEdge Global · Fitch", "Moody's · S&P"], "tone": "teal"}}, "t0": 450.66, "t1": 469.82, "sents": [450.66, 453.38, 462.98]}, {"ch": 1, "lid": "N019", "start": 469.82, "end": 476.8, "hold": null, "kind": "single_card", "data": {"title": "Accreditation Purpose", "card_title": "Capital Adequacy", "body": ["Ratings determine bank risk weights"], "tone": "gold"}, "t0": 469.82, "t1": 476.8, "sents": [469.82]}, {"ch": 1, "lid": "N020", "start": 476.8, "end": 486.8, "hold": null, "kind": "single_card", "data": {"title": "Exam Trap · July 2024", "card_title": "Which One Is NOT Indian?", "body": ["CRISIL · CARE · ICRA → Indian", "Standard & Poor's → International"], "tone": "coral"}, "t0": 476.8, "t1": 487.32, "sents": [476.8]}, {"ch": 1, "lid": "N020b", "start": 487.32, "end": 497.82, "hold": null, "kind": "single_card", "data": {"title": "Brickwork Ratings · Updated", "card_title": "Back on RBI's List Today", "body": ["Old restriction was temporary", "Now 7 Indian agencies"], "tone": "teal"}, "t0": 487.32, "t1": 498.4, "sents": [487.32, 492.32, 494.5, 496.2]}, {"ch": 1, "lid": "N021", "start": 498.4, "end": 505.7, "hold": {"start": 505.92, "dur": 4.0, "end": 509.92}, "kind": "choice_q", "data": {"title": "Quick Check · 1 of 2", "q": "Unrated firm owes system ₹250 crore.", "opts": ["100%", "150%"]}, "t0": 498.4, "t1": 510.14, "sents": [498.4, 500.32]}, {"ch": 1, "lid": "N022", "start": 510.14, "end": 526.68, "hold": {"start": 526.96, "dur": 4.0, "end": 530.96}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "prev_ans": "1: 150% (crosses ₹200 cr unrated cap)", "q": "Scheduled Indian bank · full CCB.", "opts": ["20%", "50%"]}, "t0": 510.14, "t1": 531.24, "sents": [510.14, 515.5, 520.9]}, {"ch": 1, "lid": "N023", "start": 531.24, "end": 544.0, "hold": {"start": 544.45, "dur": 1.0, "end": 545.45}, "kind": "single_card", "data": {"title": "Answer & Recap · Borrowers", "card_title": "20% (By Bank's Capital)", "body": ["Centre 0% · State BG 20%", "Indian banks capital · Big unrated 150%"], "tone": "teal"}, "t0": 531.24, "t1": 545.9, "sents": [531.24, 535.24]}, {"ch": 1, "lid": "N024", "start": 545.9, "end": 553.38, "hold": {"start": 553.63, "dur": 3.0, "end": 556.63}, "kind": "single_card", "data": {"title": "Next Part · Individuals & SMEs", "card_title": "Loan Type Decides Weight", "body": ["No external rating needed"], "tone": "gold"}, "t0": 545.9, "t1": 556.88, "sents": [545.9]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.B06UI;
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
        if (!inHold && d.card_ts && idx === actIdx && si % 2 === 1) {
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
      out += U.keyStrip(t, d.keys);
      out += stepDots(si, nSteps);
    } else if (sc.kind === "four_boxes") {
      const focusIdx = (d.filled > 0 && si >= 1) ? ((d.filled - 1 + (si % 2)) % d.filled) : -1;
      out += U.fourBoxes(d.filled, focusIdx);
      if (d.prompt) {
        const pTone = inHold ? "gold" : (si % 2 === 1 ? "gold" : "dark");
        out += U.card(90, 608, 1100, 84, "", [d.prompt], { tone: pTone, bodySize: 36, align: "center" });
      }
    } else if (sc.kind === "endcard") {
      out += U.endCard(t, d.show_end, si);
    }

    if (hold) {
      out += U.pauseRing(t, hold);
    }
    return `<g opacity="${p.toFixed(3)}">${out}</g>`;
  }

  root.B06_CHAPTERS = root.B06_CHAPTERS || {};
  root.B06_CHAPTERS[1] = {
    t0: 0.0,
    t1: 556.88,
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
