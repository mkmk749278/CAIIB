// CAIIB BFM B06 - Chapter 4
(function (root) {
  const SCREENS = [{"ch": 4, "lid": "N061", "start": 1201.58, "end": 1218.82, "hold": null, "kind": "single_card", "data": {"title": "Piece 4 · Security & Haircuts", "card_title": "Approved Collateral Cuts Capital", "body": ["Haircut = safety markdown for price drop"], "tone": "gold"}, "t0": 1201.58, "t1": 1219.12, "sents": [1201.581, 1204.421, 1211.381]}, {"ch": 4, "lid": "N062", "start": 1219.12, "end": 1231.0, "hold": null, "kind": "two_cards", "data": {"title": "Credit Risk Mitigation (CRM)", "left": {"title": "Comprehensive Approach", "body": ["Mandatory in India"], "tone": "gold"}, "right": {"title": "Account by Account", "body": ["Never portfolio-wide"], "tone": "teal"}}, "t0": 1219.12, "t1": 1231.48, "sents": [1219.121, 1225.281]}, {"ch": 4, "lid": "N063", "start": 1231.48, "end": 1259.76, "hold": null, "kind": "steps", "data": {"title": "Eligible Financial Collateral", "steps": [{"text": "Cash, own FDs, Gold, GoI/State bonds", "tone": "teal"}, {"text": "KVP & NSC (no lock-in) · LIC surrender", "tone": "teal"}, {"text": "Bonds ≥ BBB− · Daily-NAV eligible MFs", "tone": "gold"}]}, "t0": 1231.48, "t1": 1260.4, "sents": [1231.481, 1235.161, 1238.901, 1241.461, 1246.861, 1249.781, 1253.001]}, {"ch": 4, "lid": "N064", "start": 1260.4, "end": 1276.62, "hold": null, "kind": "single_card", "data": {"title": "Ineligible for Capital Relief", "card_title": "Do NOT Cut Credit RWA", "body": ["Land · Buildings · Machinery · Stock", "Equity shares are also ineligible"], "tone": "coral"}, "t0": 1260.4, "t1": 1277.18, "sents": [1260.401, 1267.481, 1273.401]}, {"ch": 4, "lid": "N065", "start": 1277.18, "end": 1284.96, "hold": {"start": 1285.338, "dur": 4.0, "end": 1289.338}, "kind": "choice_q", "data": {"title": "Eligibility Check", "q": "Firm pledges its own bonds for its loan.", "opts": ["Counts", "Ineligible"]}, "t0": 1277.18, "t1": 1289.34, "sents": [1277.181, 1279.381]}, {"ch": 4, "lid": "N066", "start": 1289.34, "end": 1300.48, "hold": null, "kind": "single_card", "data": {"title": "Answer · Positive Correlation", "card_title": "Ineligible", "body": ["Own bonds lose value right on default"], "tone": "coral"}, "t0": 1289.34, "t1": 1301.4, "sents": [1290.078, 1295.798]}, {"ch": 4, "lid": "N067", "start": 1301.4, "end": 1330.08, "hold": null, "kind": "single_card", "data": {"title": "Comprehensive Formula", "card_title": "E* = max(0, E(1+He) − C(1−Hc−Hfx))", "body": ["Adjusted loan minus cut-down security"], "tone": "gold"}, "t0": 1301.4, "t1": 1330.96, "sents": [1301.398, 1304.378, 1310.998, 1312.918, 1316.378, 1324.738, 1327.318]}, {"ch": 4, "lid": "N068", "start": 1330.96, "end": 1352.0, "hold": null, "kind": "steps", "data": {"title": "Three Haircuts Unpacked", "steps": [{"text": "He = 0% on a plain bank loan", "tone": "dark"}, {"text": "Hc = collateral price-drop cushion", "tone": "gold"}, {"text": "Hfx = 8% for currency mismatch", "tone": "coral"}]}, "t0": 1330.96, "t1": 1352.94, "sents": [1330.958, 1333.498, 1342.038, 1345.798]}, {"ch": 4, "lid": "N069", "start": 1352.94, "end": 1381.54, "hold": null, "kind": "table", "data": {"title": "Supervisory Haircuts · Part 1", "headers": ["Collateral", "Haircut"], "rows": [["Cash & own bank FDs", "0%"], ["Gold", "15%"], ["GoI / State ≤ 1 yr", "0.5%"], ["GoI / State 1–5 yrs", "2%"], ["GoI / State > 5 yrs", "4%"]], "footer": "Longer maturity = higher haircut"}, "t0": 1352.94, "t1": 1382.54, "sents": [1352.938, 1355.098, 1358.038, 1359.838, 1363.478, 1365.558, 1369.438, 1375.438, 1378.318]}, {"ch": 4, "lid": "N069a", "start": 1382.54, "end": 1397.56, "hold": null, "kind": "table", "data": {"title": "Corporate Bond Haircuts", "headers": ["Rating", "≤1y / 1–5y / >5y"], "rows": [["GoI / State", "0.5% / 2% / 4%"], ["AAA & AA", "1% / 4% / 8%"], ["A to BBB", "2% / 6% / 12%"]], "footer": "AAA–AA is exactly double GoI"}, "t0": 1382.54, "t1": 1398.32, "sents": [1382.538, 1387.558, 1392.938]}, {"ch": 4, "lid": "N069b", "start": 1398.32, "end": 1407.48, "hold": null, "kind": "single_card", "data": {"title": "Zero-Haircut Family", "card_title": "0% Haircut", "body": ["NSC · KVP · LIC surrender value", "Same as cash and own FDs"], "tone": "teal"}, "t0": 1398.32, "t1": 1408.26, "sents": [1398.318]}, {"ch": 4, "lid": "N070", "start": 1408.26, "end": 1425.08, "hold": {"start": 1425.448, "dur": 12.0, "end": 1437.448}, "kind": "single_card", "data": {"title": "Calculator Practice · GoI Collateral", "card_title": "₹100 cr BBB Loan · ₹60 cr 3-yr GoI", "body": ["Find Net Exposure E*", "Find Credit RWA"], "tone": "dark"}, "t0": 1408.26, "t1": 1437.82, "sents": [1408.258, 1410.278, 1418.218, 1422.218]}, {"ch": 4, "lid": "N071", "start": 1437.82, "end": 1464.1, "hold": null, "kind": "steps", "data": {"title": "Worked Answer · 3-Year GoI Bond", "steps": [{"text": "3-yr GoI Hc = 2%: 60 × 0.02 = 1.2 cr", "tone": "dark"}, {"text": "Usable cover = 60 − 1.2 = ₹58.8 cr", "tone": "gold"}, {"text": "E* = 100 − 58.8 = ₹41.2 cr (100% RW)", "tone": "teal"}]}, "t0": 1437.82, "t1": 1464.66, "sents": [1437.818, 1443.478, 1451.478, 1456.018]}, {"ch": 4, "lid": "N072", "start": 1464.66, "end": 1504.16, "hold": null, "kind": "steps", "data": {"title": "Twist · USD 3-Year AAA Bond", "steps": [{"text": "Hc 4% + Hfx 8% = 12% total haircut", "tone": "coral"}, {"text": "60 × 12% = 7.2 → ₹52.8 cr cover", "tone": "gold"}, {"text": "E* = 100 − 52.8 = ₹47.2 cr (+₹6 cr)", "tone": "teal"}, {"text": "8% Hfx tested: Dec 2023 & Jul 2024", "tone": "coral"}], "step_ts": [1464.66, 1476.5, 1488.43, 1498.28]}, "t0": 1464.66, "t1": 1504.8, "sents": [1464.658, 1472.318, 1482.538, 1488.432, 1498.278]}, {"ch": 4, "lid": "N073", "start": 1504.8, "end": 1542.02, "hold": null, "kind": "steps", "data": {"title": "Two Collaterals · ₹50 cr Loan (A · 50%)", "steps": [{"text": "Trim each collateral, then add", "tone": "dark"}, {"text": "FD ₹10 cr (0%) = ₹10 cr cover", "tone": "gold"}, {"text": "Gold ₹20 cr (−15%) = ₹17 cr cover", "tone": "gold"}, {"text": "E* = ₹23 cr → RWA (50%) = ₹11.5 cr", "tone": "teal"}], "step_ts": [1504.8, 1515.5, 1523.27, 1533.0]}, "t0": 1504.8, "t1": 1542.76, "sents": [1504.798, 1511.398, 1519.778, 1523.265, 1529.528, 1535.618]}, {"ch": 4, "lid": "N074", "start": 1542.76, "end": 1560.26, "hold": null, "kind": "two_cards", "data": {"title": "Guarantees · Substitution Approach", "left": {"title": "Guaranteed Slice", "body": ["Swap to guarantor RW", "Only if lower"], "tone": "teal"}, "right": {"title": "Uncovered Slice", "body": ["Keeps borrower RW"], "tone": "gold"}}, "t0": 1542.76, "t1": 1560.78, "sents": [1542.758, 1545.358, 1555.678]}, {"ch": 4, "lid": "N075", "start": 1560.78, "end": 1572.54, "hold": {"start": 1572.888, "dur": 12.0, "end": 1584.888}, "kind": "single_card", "data": {"title": "Calculator Practice · Substitution", "card_title": "₹50 cr BB Loan (150%) · ₹30 cr State BG", "body": ["Find Total Credit RWA"], "tone": "dark"}, "t0": 1560.78, "t1": 1585.24, "sents": [1560.778, 1562.538, 1571.058]}, {"ch": 4, "lid": "N076", "start": 1585.24, "end": 1609.0, "hold": null, "kind": "steps", "data": {"title": "Worked Answer · Split Two Slices", "steps": [{"text": "Guaranteed: 30 × 20% = ₹6 crore", "tone": "teal"}, {"text": "Uncovered: 20 × 150% = ₹30 crore", "tone": "gold"}, {"text": "Total = ₹36 cr (down from ₹75 cr)", "tone": "teal"}], "step_ts": [1585.24, 1595.32, 1603.16]}, "t0": 1585.24, "t1": 1609.38, "sents": [1585.238, 1587.298, 1595.318, 1603.158]}, {"ch": 4, "lid": "N077", "start": 1609.38, "end": 1634.82, "hold": null, "kind": "two_cards", "data": {"title": "Guarantee Eligibility Rules", "left": {"title": "4 Must-Haves", "body": ["Direct · Explicit", "Irrevocable · Unconditional"], "tone": "gold"}, "right": {"title": "NPA Rule", "body": ["Stops counting once", "the loan turns NPA"], "tone": "coral"}}, "t0": 1609.38, "t1": 1635.26, "sents": [1609.378, 1616.058, 1623.158, 1628.238]}, {"ch": 4, "lid": "N078", "start": 1635.26, "end": 1654.16, "hold": null, "kind": "two_cards", "data": {"title": "Maturity Mismatch · Disqualified", "left": {"title": "Original < 1 Year", "body": ["Counts as ZERO"], "tone": "coral"}, "right": {"title": "Residual ≤ 3 Months", "body": ["Counts as ZERO"], "tone": "coral"}}, "t0": 1635.26, "t1": 1654.64, "sents": [1636.458, 1641.418, 1644.018]}, {"ch": 4, "lid": "N078a", "start": 1654.64, "end": 1683.82, "hold": null, "kind": "steps", "data": {"title": "Maturity Mismatch · Scaling Steps", "steps": [{"text": "Bond? Take its haircut first", "tone": "dark"}, {"text": "1. Protection: t − 0.25 years", "tone": "dark"}, {"text": "2. Loan: T − 0.25 (cap T at 5 yrs)", "tone": "gold"}, {"text": "3. Usable = P × (t − 0.25) ÷ (T − 0.25)", "tone": "teal"}], "step_ts": [1654.64, 1662.96, 1669.8, 1676.86]}, "t0": 1654.64, "t1": 1684.46, "sents": [1654.638, 1657.998, 1662.958, 1669.798, 1676.858, 1681.878]}, {"ch": 4, "lid": "N079", "start": 1684.46, "end": 1709.5, "hold": null, "kind": "steps", "data": {"keys": {"t": 1699.9, "k": ["40", "×", "1.75", "÷", "3.75", "=", "18.67"]}, "title": "Worked Mismatch · ₹40 cr BG (2y / 4y)", "steps": [{"text": "Shave 0.25: 1.75 yrs and 3.75 yrs", "tone": "dark"}, {"text": "40 × 1.75 = 70", "tone": "gold"}, {"text": "70 ÷ 3.75 = ₹18.67 crore counts", "tone": "teal"}]}, "t0": 1684.46, "t1": 1710.2, "sents": [1684.458, 1692.198, 1699.838]}, {"ch": 4, "lid": "N080", "start": 1710.2, "end": 1737.56, "hold": null, "kind": "two_cards", "data": {"title": "Two 2026 RBI Updates", "left": {"title": "ECLGS 5.0 (Jun 2026)", "body": ["0% RW on 75% of", "guaranteed portion"], "tone": "teal"}, "right": {"title": "QCCP Trade Exposure", "body": ["Clearing-member bank", "2% Risk Weight"], "tone": "gold"}}, "t0": 1710.2, "t1": 1737.56, "sents": [1710.198, 1712.798, 1718.018, 1724.958, 1729.878]}, {"ch": 4, "lid": "N081", "start": 1737.56, "end": 1759.22, "hold": null, "kind": "single_card", "data": {"title": "Margin Note · Coming Apr 2027", "card_title": "NOT in Force on 31 Dec 2026", "body": ["AA → 20% · BBB → 75%", "Housing LTV → 20% to 40%"], "tone": "coral"}, "t0": 1737.56, "t1": 1759.22, "sents": [1737.558, 1744.418, 1752.718]}, {"ch": 4, "lid": "N081a", "start": 1759.22, "end": 1788.84, "hold": null, "kind": "two_cards", "data": {"title": "Apr 2027 vs May/Jun 2027 Exam", "left": {"title": "Apr 2027 Changes", "body": ["Undrawn 40% (30% 3y)", "Gold haircut → 20%"], "tone": "coral"}, "right": {"title": "Your Exam Table", "body": ["31 Dec 2026 rules", "Use today's table!"], "tone": "teal"}}, "t0": 1759.22, "t1": 1789.24, "sents": [1759.218, 1765.658, 1772.438, 1777.698, 1783.518]}, {"ch": 4, "lid": "N082", "start": 1789.24, "end": 1796.6, "hold": {"start": 1796.988, "dur": 4.0, "end": 1800.988}, "kind": "choice_q", "data": {"title": "Quick Eligibility Check", "q": "Can equity shares reduce capital charge?", "opts": ["Yes", "No"]}, "t0": 1789.24, "t1": 1801.38, "sents": [1789.238, 1792.598]}, {"ch": 4, "lid": "N083", "start": 1801.38, "end": 1815.52, "hold": {"start": 1815.638, "dur": 1.0, "end": 1816.638}, "kind": "single_card", "data": {"title": "Answer · Ready for Full Case", "card_title": "No · Equity Shares Ineligible", "body": ["Collateral cuts exposure", "Guarantee swaps weight"], "tone": "teal"}, "t0": 1801.38, "t1": 1816.76, "sents": [1801.378, 1805.898, 1811.358]}];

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
  root.B06_CHAPTERS[4] = {
    t0: 1201.58,
    t1: 1816.76,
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
