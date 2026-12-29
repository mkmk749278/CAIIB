// CAIIB BFM C04b - Chapter 6
(function (root) {
  const SCREENS = [{"ch": 6, "lid": "N095", "start": 1036.48, "end": 1043.56, "hold": {"start": 1043.769, "dur": 4.0, "end": 1047.769}, "kind": "single_card", "data": {"title": "Settle Opening Desk · Pause", "card_title": "How Does ₹300 cr G-Sec Settle?", "body": ["Pipe, model, and settlement day?"], "tone": "gold"}, "t0": 1036.48, "t1": 1047.98, "sents": [1036.479, 1040.119]}, {"ch": 6, "lid": "N096", "start": 1047.98, "end": 1057.25, "hold": {"start": 1057.449, "dur": 3.0, "end": 1060.449}, "kind": "single_card", "data": {"title": "Net View Was Right", "card_title": "STP → CCIL · DvP III · T+1", "body": ["Final under Section 23"], "tone": "teal"}, "t0": 1047.98, "t1": 1060.65, "sents": [1047.979, 1055.619]}, {"ch": 6, "lid": "N096a", "start": 1060.65, "end": 1066.52, "hold": {"start": 1066.789, "dur": 4.0, "end": 1070.789}, "kind": "single_card", "data": {"title": "Mixed Check 2 · Pause", "card_title": "Walk-In Customer · ₹40,000 Cash", "body": ["Which pipe handles it?"], "tone": "gold"}, "t0": 1060.65, "t1": 1071.06, "sents": [1060.649]}, {"ch": 6, "lid": "N097", "start": 1071.06, "end": 1079.66, "hold": {"start": 1079.859, "dur": 4.0, "end": 1083.859}, "kind": "steps", "data": {"title": "Answer 2 · Mixed Check 3 (Pause)", "steps": [{"text": "Answer 2: NEFT (cash up to ₹50,000)", "tone": "teal"}, {"text": "Q3: ₹60 cr corporate RTGS needs what code?", "tone": "gold"}]}, "t0": 1071.06, "t1": 1084.06, "sents": [1071.059, 1074.999]}, {"ch": 6, "lid": "N098", "start": 1084.06, "end": 1088.8, "hold": null, "kind": "single_card", "data": {"title": "Answer · 20-Character LEI", "card_title": "Mandatory ≥ ₹50 Crore", "body": ["For non-individual RTGS & NEFT"], "tone": "teal"}, "t0": 1084.06, "t1": 1089.26, "sents": [1084.059]}, {"ch": 6, "lid": "N098a", "start": 1089.26, "end": 1098.78, "hold": null, "kind": "single_card", "data": {"title": "Your Turn · Full DvP III Trade", "card_title": "Monday · 2 Outright G-Sec Trades", "body": ["Same bond on NDS-OM"], "tone": "gold"}, "t0": 1089.26, "t1": 1098.78, "sents": [1089.259, 1092.299]}, {"ch": 6, "lid": "N098b", "start": 1098.78, "end": 1112.42, "hold": null, "kind": "steps", "data": {"title": "Monday Trade Details", "steps": [{"text": "Buy ₹240 cr face value @ ₹98.50", "tone": "gold"}, {"text": "Sell ₹150 cr face value @ ₹99.20", "tone": "teal"}], "step_ts": [1098.78, 1107.22]}, "t0": 1098.78, "t1": 1112.42, "sents": [1098.777, 1105.739]}, {"ch": 6, "lid": "N098c", "start": 1112.42, "end": 1119.44, "hold": {"start": 1119.439, "dur": 6.0, "end": 1125.439}, "kind": "single_card", "data": {"title": "Step 1 · Pause & Compute", "card_title": "Buy ₹240 cr · Sell ₹150 cr", "body": ["Monday trade · Net bonds & settlement day?"], "tone": "gold"}, "t0": 1112.42, "t1": 1125.44, "sents": [1112.419]}, {"ch": 6, "lid": "N098d", "start": 1125.44, "end": 1133.22, "hold": null, "kind": "single_card", "data": {"title": "Step 1 Answer · ₹90 cr on Tuesday", "card_title": "₹240 cr − ₹150 cr = ₹90 Crore", "body": ["Settles Tuesday (T + 1)"], "tone": "teal"}, "t0": 1125.44, "t1": 1133.62, "sents": [1125.439]}, {"ch": 6, "lid": "N098e", "start": 1133.62, "end": 1150.92, "hold": {"start": 1151.099, "dur": 15.0, "end": 1166.099}, "kind": "steps", "data": {"title": "Step 2 · Pause & Compute Net Cash", "steps": [{"text": "Buy: ₹240 × 98.50 ÷ 100 = ?", "tone": "plain"}, {"text": "Sell: ₹150 × 99.20 ÷ 100 = ?", "tone": "plain"}, {"text": "Net cash paid on Tuesday = ?", "tone": "plain"}], "step_ts": [1133.62, 1142.56, 1148.22]}, "t0": 1133.62, "t1": 1166.28, "sents": [1133.619, 1142.559]}, {"ch": 6, "lid": "N098f", "start": 1166.28, "end": 1178.52, "hold": null, "kind": "steps", "data": {"title": "Step 2 Answer · ₹87.60 Crore Net", "steps": [{"text": "Buy outflow = ₹236.40 crore", "tone": "gold"}, {"text": "Sell inflow = ₹148.80 crore", "tone": "dark"}, {"text": "Net cash paid = ₹87.60 crore", "tone": "teal"}], "step_ts": [1166.28, 1173.62, 1176.5]}, "t0": 1166.28, "t1": 1179.18, "sents": [1166.279, 1168.539]}, {"ch": 6, "lid": "N098g", "start": 1179.18, "end": 1197.73, "hold": {"start": 1197.939, "dur": 6.0, "end": 1203.939}, "kind": "steps", "data": {"title": "Exam Q1 · RTGS Statements (Pause)", "steps": [{"text": "1. Settles on a day-end net basis", "tone": "plain"}, {"text": "2. Interbank & customer instant", "tone": "plain"}, {"text": "3. Min ₹2 lakh · No upper ceiling", "tone": "plain"}], "step_ts": [1184.38, 1187.86, 1192.14]}, "t0": 1179.18, "t1": 1204.15, "sents": [1179.179, 1181.699, 1184.379, 1187.859, 1192.139]}, {"ch": 6, "lid": "N098h", "start": 1204.15, "end": 1209.78, "hold": null, "kind": "single_card", "data": {"title": "Q1 Answer · 2 and 3 Only", "card_title": "Day-End Net = NEFT, Never RTGS", "body": ["RTGS is real-time gross"], "tone": "teal"}, "t0": 1204.15, "t1": 1210.32, "sents": [1204.149, 1205.819]}, {"ch": 6, "lid": "N098i", "start": 1210.32, "end": 1219.06, "hold": {"start": 1219.379, "dur": 4.0, "end": 1223.379}, "kind": "single_card", "data": {"title": "Exam Q2 · Pause", "card_title": "Who Built INFINET, SFMS & RTGS?", "body": ["Hyderabad technology institute?"], "tone": "gold"}, "t0": 1210.32, "t1": 1223.7, "sents": [1210.319]}, {"ch": 6, "lid": "N098j", "start": 1223.7, "end": 1231.18, "hold": null, "kind": "single_card", "data": {"title": "Q2 Answer · IDRBT", "card_title": "Built by IDRBT", "body": ["IFTAS runs wires · RBI owns RTGS"], "tone": "teal"}, "t0": 1223.7, "t1": 1231.18, "sents": [1223.699]}, {"ch": 6, "lid": "N098k", "start": 1231.18, "end": 1238.92, "hold": {"start": 1239.219, "dur": 4.0, "end": 1243.219}, "kind": "steps", "data": {"title": "Exam Q3 · All Except One? (Pause)", "steps": [{"text": "A. FX-Clear", "tone": "plain"}, {"text": "B. TREPS", "tone": "plain"}, {"text": "C. ASTROID", "tone": "plain"}, {"text": "D. SWIFT", "tone": "plain"}], "step_ts": [1235.66, 1237.14, 1237.5, 1238.6]}, "t0": 1231.18, "t1": 1243.52, "sents": [1231.179, 1235.659]}, {"ch": 6, "lid": "N098l", "start": 1243.52, "end": 1247.9, "hold": null, "kind": "single_card", "data": {"title": "Q3 Answer · SWIFT", "card_title": "Global Messaging Network", "body": ["FX-Clear, TREPS & ASTROID = Clearcorp"], "tone": "teal"}, "t0": 1243.52, "t1": 1248.58, "sents": [1243.519]}, {"ch": 6, "lid": "N098m", "start": 1248.58, "end": 1257.24, "hold": {"start": 1257.439, "dur": 5.0, "end": 1262.439}, "kind": "single_card", "data": {"title": "Exam Q4 · Pause", "card_title": "Launched Without RBI Authorisation", "body": ["Claims clearing corps are outside the Act · Right?"], "tone": "gold"}, "t0": 1248.58, "t1": 1262.64, "sents": [1248.579]}, {"ch": 6, "lid": "N098n", "start": 1262.64, "end": 1273.14, "hold": null, "kind": "single_card", "data": {"title": "Q4 Answer · No (Illegal)", "card_title": "Sec 4 Requires RBI Authorisation", "body": ["Sec 34 exempts stock exchanges only"], "tone": "teal"}, "t0": 1262.64, "t1": 1273.54, "sents": [1263.499]}, {"ch": 6, "lid": "N098o", "start": 1273.54, "end": 1283.48, "hold": {"start": 1283.599, "dur": 4.0, "end": 1287.599}, "kind": "single_card", "data": {"title": "Exam Q5 · Pause", "card_title": "NOT Held in NSDL / CDSL Demat?", "body": ["Equities · Corp bonds · CP · G-secs"], "tone": "gold"}, "t0": 1273.54, "t1": 1287.72, "sents": [1273.539, 1279.039]}, {"ch": 6, "lid": "N098p", "start": 1287.72, "end": 1294.02, "hold": null, "kind": "single_card", "data": {"title": "Q5 Answer · G-Secs", "card_title": "Held in RBI's SGL Account", "body": ["Other three sit in SEBI demat"], "tone": "teal"}, "t0": 1287.72, "t1": 1294.42, "sents": [1287.719]}, {"ch": 6, "lid": "N098q", "start": 1294.42, "end": 1307.06, "hold": {"start": 1307.239, "dur": 14.0, "end": 1321.239}, "kind": "steps", "data": {"title": "Exam Q6 · Pause & Compute", "steps": [{"text": "RTGS ₹36.50 lakh · 4 days late", "tone": "gold"}, {"text": "Repo rate 6%", "tone": "plain"}, {"text": "Compensation due = ?", "tone": "plain"}], "step_ts": [1294.42, 1303.98, 1305.5]}, "t0": 1294.42, "t1": 1321.42, "sents": [1294.419, 1303.979, 1305.459]}, {"ch": 6, "lid": "N098r", "start": 1321.42, "end": 1333.9, "hold": null, "kind": "steps", "data": {"title": "Q6 Answer · ₹3,200 Exactly", "steps": [{"text": "Rate = 6% + 2% = 8% p.a.", "tone": "gold"}, {"text": "₹36,50,000 × 0.08 × 4 ÷ 365 = ₹3,200", "tone": "teal"}], "step_ts": [1321.42, 1326.9]}, "t0": 1321.42, "t1": 1335.04, "sents": [1321.419, 1324.339]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.C04bUI;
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
        if (st.tone === "plain") return st;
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

  root.C04b_CHAPTERS = root.C04b_CHAPTERS || {};
  root.C04b_CHAPTERS[6] = {
    t0: 1036.48,
    t1: 1335.04,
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
