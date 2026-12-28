// CAIIB BFM C07 - Chapter 6
(function (root) {
  const SCREENS = [{"ch": 6, "lid": "N190a", "start": 1182.42, "end": 1192.68, "hold": null, "kind": "single_card", "data": {"title": "Full Desk Case · Exam Style", "card_title": "Total Capital = ₹800 Crore", "body": ["Board NOOPL = 20% of capital"], "tone": "gold"}, "t0": 1182.42, "t1": 1192.68, "sents": [1182.424, 1185.824]}, {"ch": 6, "lid": "N190b", "start": 1192.68, "end": 1206.04, "hold": {"start": 1206.254, "dur": 12.0, "end": 1218.254}, "kind": "steps", "data": {"title": "Case Step 1 · Pause & Compute BPV", "steps": [{"text": "Bond book: ₹60 cr · MD = 4", "tone": "gold"}, {"text": "Stop-loss: ₹1.20 cr · Find BPV ?", "tone": "teal"}], "step_ts": [1192.68, 1199.86]}, "t0": 1192.68, "t1": 1218.46, "sents": [1192.684, 1203.764]}, {"ch": 6, "lid": "N190c", "start": 1218.46, "end": 1226.16, "hold": null, "kind": "steps", "data": {"title": "Step 1 Answer · BPV", "steps": [{"text": "4% of ₹60 cr = ₹2.40 crore", "tone": "gold"}, {"text": "÷ 100 → BPV = ₹2.40 lakh / bp", "tone": "teal"}]}, "t0": 1218.46, "t1": 1226.68, "sents": [1218.464]}, {"ch": 6, "lid": "N190d", "start": 1226.68, "end": 1231.44, "hold": {"start": 1231.674, "dur": 8.0, "end": 1239.674}, "kind": "single_card", "data": {"title": "Case Step 2 · Pause & Compute", "card_title": "Stop-Loss ₹1.20 cr · BPV ₹2.40 L", "body": ["How many bps blow the stop-loss?"], "tone": "gold"}, "t0": 1226.68, "t1": 1239.9, "sents": [1226.684]}, {"ch": 6, "lid": "N190e", "start": 1239.9, "end": 1244.88, "hold": null, "kind": "single_card", "data": {"title": "Step 2 Answer · Trigger", "card_title": "₹1.20 cr ÷ ₹2.40 L = 50 bps", "body": ["Stop-loss blows at +50 bps"], "tone": "teal"}, "t0": 1239.9, "t1": 1245.54, "sents": [1239.904]}, {"ch": 6, "lid": "N190f", "start": 1245.54, "end": 1262.36, "hold": {"start": 1262.734, "dur": 14.0, "end": 1276.734}, "kind": "steps", "data": {"title": "Case Step 3 · Pause & Compute NOOPL", "steps": [{"text": "Longs: USD ₹95 cr + GBP ₹45 cr", "tone": "gold"}, {"text": "Shorts: EUR ₹60 cr + JPY ₹50 cr", "tone": "dark"}, {"text": "Net open position? Within 20% of ₹800 cr?", "tone": "teal"}], "step_ts": [1245.54, 1254.52, 1258.72]}, "t0": 1245.54, "t1": 1277.1, "sents": [1245.544, 1251.204, 1258.724]}, {"ch": 6, "lid": "N190g", "start": 1277.1, "end": 1289.82, "hold": null, "kind": "steps", "data": {"title": "Step 3 Answer · Net Open & Limit", "steps": [{"text": "Longs = ₹140 cr · Shorts = ₹110 cr", "tone": "gold"}, {"text": "Higher = ₹140 cr (Net Open Position)", "tone": "teal"}, {"text": "20% of ₹800 cr = ₹160 cr → WITHIN limit", "tone": "teal"}], "step_ts": [1277.1, 1281.76, 1284.28]}, "t0": 1277.1, "t1": 1290.52, "sents": [1277.104, 1284.284]}, {"ch": 6, "lid": "N190h", "start": 1290.52, "end": 1294.4, "hold": {"start": 1294.714, "dur": 8.0, "end": 1302.714}, "kind": "single_card", "data": {"title": "Case Step 4 · Pause & Compute", "card_title": "Open Position = ₹140 Crore", "body": ["What is the capital charge at 9%?"], "tone": "gold"}, "t0": 1290.52, "t1": 1303.02, "sents": [1290.524]}, {"ch": 6, "lid": "N190i", "start": 1303.02, "end": 1307.22, "hold": null, "kind": "single_card", "data": {"title": "Step 4 Answer · Capital Charge", "card_title": "₹140 cr × 9% = ₹12.60 Crore", "body": ["Required market-risk capital"], "tone": "teal"}, "t0": 1303.02, "t1": 1307.55, "sents": [1303.024]}, {"ch": 6, "lid": "N191", "start": 1307.55, "end": 1312.92, "hold": null, "kind": "single_card", "data": {"title": "Monthly Desk Audit", "card_title": "3 Events This Month", "body": ["Spot every control failure"], "tone": "gold"}, "t0": 1307.55, "t1": 1313.33, "sents": [1307.545, 1310.865]}, {"ch": 6, "lid": "N192", "start": 1313.33, "end": 1315.53, "hold": null, "kind": "single_card", "data": {"title": "Audit Event 1", "card_title": "Overnight Limit Broken", "body": ["Forex desk exceeded NOOPL"], "tone": "coral"}, "t0": 1313.33, "t1": 1316.01, "sents": [1313.325]}, {"ch": 6, "lid": "N193", "start": 1316.01, "end": 1324.61, "hold": null, "kind": "two_cards", "data": {"title": "Audit Events 2 & 3", "left": {"title": "Event 2 · Broker", "body": ["1 broker got 8%", "No reason recorded"], "tone": "coral"}, "right": {"title": "Event 3 · Confirm", "body": ["Dealer confirmed", "his own deal"], "tone": "coral"}}, "t0": 1316.01, "t1": 1325.2, "sents": [1316.005, 1322.085]}, {"ch": 6, "lid": "N194", "start": 1325.2, "end": 1327.42, "hold": {"start": 1327.835, "dur": 4.0, "end": 1331.835}, "kind": "single_card", "data": {"title": "Pause & Count", "card_title": "How Many Are Control Failures?", "body": ["1. NOOPL breach · 2. 8% broker · 3. Self-confirm"], "tone": "gold"}, "t0": 1325.2, "t1": 1332.24, "sents": [1325.205]}, {"ch": 6, "lid": "N195", "start": 1332.24, "end": 1339.59, "hold": null, "kind": "steps", "data": {"title": "Audit Verdict · All Three Failed", "steps": [{"text": "1. Position limit broken (NOOPL)", "tone": "coral"}, {"text": "2. 5% broker cap breached without record", "tone": "coral"}, {"text": "3. Back Office bypassed (self-confirm)", "tone": "coral"}]}, "t0": 1332.24, "t1": 1339.59, "sents": [1333.325]}, {"ch": 6, "lid": "N195a", "start": 1339.59, "end": 1364.24, "hold": {"start": 1364.495, "dur": 6.0, "end": 1370.495}, "kind": "steps", "data": {"title": "Exam Q1 · Which Are Correct?", "steps": [{"text": "1. NOOPL & AGL need prior RBI OK", "tone": "plain"}, {"text": "2. Board RMC approves; ALCO enforces", "tone": "plain"}, {"text": "3. Mid-Office reports to ALCO, not treasury", "tone": "plain"}], "step_ts": [1345.81, 1350.16, 1356.98]}, "t0": 1339.59, "t1": 1370.74, "sents": [1339.585, 1343.405, 1345.805, 1350.165, 1356.985]}, {"ch": 6, "lid": "N195b", "start": 1370.74, "end": 1377.55, "hold": null, "kind": "single_card", "data": {"title": "Q1 Answer · 2 and 3 Only", "card_title": "Board Fixes & Informs RBI", "body": ["Prior RBI approval is NOT needed"], "tone": "teal"}, "t0": 1370.74, "t1": 1378.2, "sents": [1370.745, 1372.085]}, {"ch": 6, "lid": "N195c", "start": 1378.2, "end": 1399.02, "hold": {"start": 1399.295, "dur": 15.0, "end": 1414.295}, "kind": "steps", "data": {"title": "Exam Q2 · Pause & Compute (No Options)", "steps": [{"text": "Total Capital = ₹1,200 crore", "tone": "dark"}, {"text": "Longs: USD ₹110 cr + GBP ₹70 cr", "tone": "gold"}, {"text": "Shorts: EUR ₹135 cr + CHF ₹65 cr", "tone": "gold"}, {"text": "Find: Open position & 9% capital ?", "tone": "teal"}], "step_ts": [1378.2, 1385.98, 1390.42, 1395.68]}, "t0": 1378.2, "t1": 1414.57, "sents": [1378.205, 1384.765, 1395.685]}, {"ch": 6, "lid": "N195d", "start": 1414.57, "end": 1427.92, "hold": null, "kind": "steps", "data": {"title": "Q2 Answer · ₹200 cr & ₹18 cr", "steps": [{"text": "Longs = ₹180 cr · Shorts = ₹200 cr → Open = ₹200 cr", "tone": "gold"}, {"text": "Within 25% ceiling (₹300 cr)", "tone": "dark"}, {"text": "Capital at 9% = ₹200 cr × 9% = ₹18 crore", "tone": "teal"}], "step_ts": [1414.57, 1421.0, 1425.12]}, "t0": 1414.57, "t1": 1428.48, "sents": [1414.57, 1425.125]}, {"ch": 6, "lid": "N195e", "start": 1428.48, "end": 1440.53, "hold": {"start": 1440.795, "dur": 12.0, "end": 1452.795}, "kind": "steps", "data": {"title": "Exam Q3 · Pause & Compute Trigger", "steps": [{"text": "Bond book: ₹50 cr · MD = 6", "tone": "gold"}, {"text": "Stop-loss: ₹75 lakh · Trigger in bps ?", "tone": "teal"}], "step_ts": [1428.48, 1435.0]}, "t0": 1428.48, "t1": 1453.07, "sents": [1428.485, 1436.825]}, {"ch": 6, "lid": "N195f", "start": 1453.07, "end": 1464.57, "hold": null, "kind": "steps", "data": {"title": "Q3 Answer · 25 Basis Points", "steps": [{"text": "6% of ₹50 cr = ₹3 cr → BPV = ₹3 lakh", "tone": "gold"}, {"text": "₹75 lakh ÷ ₹3 lakh = 25 bps", "tone": "teal"}], "step_ts": [1453.07, 1460.07]}, "t0": 1453.07, "t1": 1465.29, "sents": [1453.065, 1454.525]}, {"ch": 6, "lid": "N195g", "start": 1465.29, "end": 1479.87, "hold": {"start": 1480.145, "dur": 6.0, "end": 1486.145}, "kind": "steps", "data": {"title": "Exam Q4 · Which Are Correct?", "steps": [{"text": "1. CLS uses Payment vs Payment", "tone": "plain"}, {"text": "2. DvP I: bonds gross, money net", "tone": "plain"}, {"text": "3. DvP III: both settle net", "tone": "plain"}], "step_ts": [1467.3, 1470.42, 1475.14]}, "t0": 1465.29, "t1": 1486.42, "sents": [1465.285, 1467.295, 1470.425, 1475.145]}, {"ch": 6, "lid": "N195h", "start": 1486.42, "end": 1493.24, "hold": null, "kind": "single_card", "data": {"title": "Q4 Answer · 1 and 3 Only", "card_title": "DvP I = Both Gross", "body": ["Bonds gross + Money net is DvP II"], "tone": "teal"}, "t0": 1486.42, "t1": 1493.72, "sents": [1486.425, 1487.685]}];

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
  root.C07_CHAPTERS[6] = {
    t0: 1182.42,
    t1: 1493.72,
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
