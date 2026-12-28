// CAIIB BFM B03 - Chapter 6
(function (root) {
  const SCREENS = [{"ch": 6, "lid": "N092a", "start": 1255.51, "end": 1264.82, "hold": {"start": 1265.116, "dur": 1.0, "end": 1266.116}, "kind": "single_card", "data": {"title": "Full Branch Case Study", "card_title": "Exam-Style 4-Step Case", "body": ["Pause anytime for calculator work"], "tone": "gold"}, "t0": 1255.51, "t1": 1266.42, "sents": [1255.506]}, {"ch": 6, "lid": "N092b", "start": 1266.42, "end": 1274.04, "hold": null, "kind": "single_card", "data": {"title": "Case Setup", "card_title": "Three Borrower Units (₹ Lakh)", "body": ["4-quarter inflows: Alpha & Beta", "Summary data: Gamma"], "tone": "dark"}, "t0": 1266.42, "t1": 1274.46, "sents": [1266.42, 1271.8]}, {"ch": 6, "lid": "N092c", "start": 1274.46, "end": 1279.92, "hold": null, "kind": "single_card", "data": {"title": "One Unit at a Time", "card_title": "Jot Each Set Cleanly", "body": ["Alpha → Beta → Gamma → Shares"], "tone": "gold"}, "t0": 1274.46, "t1": 1279.92, "sents": [1274.456]}, {"ch": 6, "lid": "N092d", "start": 1279.92, "end": 1291.89, "hold": {"start": 1292.056, "dur": 15.0, "end": 1307.056}, "kind": "single_card", "data": {"title": "Case · Step 1: Unit Alpha", "card_title": "13, 19, 21, 27  (₹ lakh)", "body": ["Find Mean, Variance & SD", "Pause video if needed"], "tone": "dark"}, "t0": 1279.92, "t1": 1307.23, "sents": [1279.916, 1289.036]}, {"ch": 6, "lid": "N092e", "start": 1307.23, "end": 1329.48, "hold": null, "kind": "steps", "data": {"title": "Unit Alpha · Check", "steps": [{"text": "Sum 80 ÷ 4 = Mean ₹20 lakh", "tone": "dark"}, {"text": "Squares: 49, 1, 1, 49 → Sum 100", "tone": "dark"}, {"text": "Var = 25 · SD = √25 = ₹5 lakh", "tone": "teal"}], "active": 2}, "t0": 1307.23, "t1": 1329.48, "sents": [1307.226, 1311.976, 1322.596]}, {"ch": 6, "lid": "N092f", "start": 1329.48, "end": 1340.09, "hold": {"start": 1340.266, "dur": 15.0, "end": 1355.266}, "kind": "single_card", "data": {"title": "Case · Step 2: Unit Beta", "card_title": "14, 24, 30, 32  (₹ lakh)", "body": ["Find Mean, Variance & SD", "Pause video if needed"], "tone": "dark"}, "t0": 1329.48, "t1": 1355.44, "sents": [1329.476, 1337.456]}, {"ch": 6, "lid": "N092g", "start": 1355.44, "end": 1378.88, "hold": null, "kind": "steps", "data": {"title": "Unit Beta · Check", "steps": [{"text": "Sum 100 ÷ 4 = Mean ₹25 lakh", "tone": "dark"}, {"text": "Squares: 121, 1, 25, 49 → Sum 196", "tone": "dark"}, {"text": "Var = 49 · SD = √49 = ₹7 lakh", "tone": "teal"}], "active": 2}, "t0": 1355.44, "t1": 1379.26, "sents": [1355.441, 1360.056, 1372.996]}, {"ch": 6, "lid": "N092h", "start": 1379.26, "end": 1396.18, "hold": {"start": 1396.402, "dur": 12.0, "end": 1408.402}, "kind": "single_card", "data": {"title": "Case · Step 3: Unit Gamma & CV", "card_title": "Gamma: Mean ₹40L · Var 144 L²", "body": ["Alpha (20, SD 5) · Beta (25, SD 7)", "Find Gamma SD, all CVs & winner"], "tone": "dark"}, "t0": 1379.26, "t1": 1408.62, "sents": [1379.262, 1388.422]}, {"ch": 6, "lid": "N092i", "start": 1408.62, "end": 1433.04, "hold": null, "kind": "steps", "data": {"title": "CV Comparison · Alpha Wins", "steps": [{"text": "Gamma SD = √144 = ₹12 lakh", "tone": "dark"}, {"text": "Alpha CV = 5 ÷ 20 = 0.25 (Lowest)", "tone": "teal"}, {"text": "Beta CV = 7 ÷ 25 = 0.28", "tone": "dark"}, {"text": "Gamma CV = 12 ÷ 40 = 0.30", "tone": "gold"}], "active": 3}, "t0": 1408.62, "t1": 1433.74, "sents": [1408.622, 1414.122, 1420.542, 1425.102, 1429.082]}, {"ch": 6, "lid": "N092j", "start": 1433.74, "end": 1443.8, "hold": {"start": 1444.082, "dur": 10.0, "end": 1454.082}, "kind": "single_card", "data": {"title": "Case · Step 4: Pledged Shares", "card_title": "25-Day Volatility = 15%", "body": ["Find 1-day vol, then 9-day vol"], "tone": "dark"}, "t0": 1433.74, "t1": 1454.36, "sents": [1433.742, 1439.702]}, {"ch": 6, "lid": "N092k", "start": 1454.36, "end": 1466.66, "hold": null, "kind": "steps", "data": {"title": "Pledged Shares · Check", "steps": [{"text": "√25 = 5  →  1-day = 15 ÷ 5 = 3%", "tone": "gold"}, {"text": "√9 = 3   →  9-day = 3 × 3 = 9%", "tone": "teal"}], "active": 1}, "t0": 1454.36, "t1": 1466.66, "sents": [1454.362, 1461.002]}, {"ch": 6, "lid": "N092l", "start": 1466.66, "end": 1479.84, "hold": null, "kind": "single_card", "data": {"title": "Case Trap Recap", "card_title": "Gamma Gave Variance (144)", "body": ["Take √ first before dividing by Mean"], "tone": "coral"}, "t0": 1466.66, "t1": 1479.84, "sents": [1466.662]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.B03UI;
    const d = sc.data;
    const hold = sc.hold;
    const sents = sc.sents || [];
    const rawSi = getSentStep(t, sc);
    // If the first sentence starts >0.15s after sc.start, rawSi is -1 during the short intro,
    // then shifts to 0 at sents[0]! Otherwise shift starts at 0.
    const hasPreIntro = Boolean(sents.length > 0 && sents[0] > sc.start + 0.15);
    const si = hasPreIntro ? (rawSi + 1) : Math.max(0, rawSi);
    const nSteps = Math.max(1, sents.length + (hasPreIntro ? 1 : 0));
    const inHold = Boolean(hold && t >= hold.start - 0.05);
    const p = U.ease(U.lin(t, sc.start, sc.start + 0.25));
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

    if (sc.kind === "two_spread") {
      out += U.heading(d.title, U.C.gold);
      const revA = Math.min(d.a_vals.length, Math.max(2, Math.ceil(((si + 1) / nSteps) * d.a_vals.length)));
      out += U.spreadChart(90, 130, 530, 390, "Branch A (₹k)", d.a_vals, 5, U.C.gold, revA);
      const rTone = si % 2 === 1 ? "gold" : "dark";
      out += U.card(660, 130, 530, 390, "5 Days · Same Mean", ["Average = ₹5,000", "Compare the spread"], { tone: rTone, bodySize: 40, highlightLine: si >= 2 ? 1 : -1 });
      out += stepDots(si, nSteps);
    } else if (sc.kind === "two_spread_q") {
      out += U.heading(d.title, U.C.gold);
      const revB = inHold ? d.b_vals.length : Math.min(d.b_vals.length, Math.max(2, Math.ceil(((si + 1) / nSteps) * d.b_vals.length)));
      out += U.spreadChart(90, 125, 530, 360, "Branch A (₹k)", d.a_vals, 5, U.C.gold, 5);
      out += U.spreadChart(660, 125, 530, 360, "Branch B (₹k)", d.b_vals, 5, U.C.teal, revB);
      const pTone = (si >= nSteps - 1 || inHold) ? "gold" : "dark";
      out += U.card(90, 515, 1100, 112, "", [d.prompt], { tone: pTone, bodySize: 42, align: "center" });
    } else if (sc.kind === "single_card") {
      out += U.heading(d.title, U.C.gold);
      const baseTone = d.tone || "dark";
      const altTone = baseTone === "dark" ? "gold" : "dark";
      const curTone = (nSteps > 1 && si % 2 === 1) ? altTone : baseTone;
      const bodyShow = (d.body && d.body.length >= 2 && si === 0 && !inHold) ? [d.body[0]] : d.body;
      const hiLine = (nSteps > 1 && si >= 1 && bodyShow && bodyShow.length > 0) ? (si % bodyShow.length) : -1;
      out += U.card(140, 150, 1000, 380, d.card_title, bodyShow, {
        tone: curTone, titleSize: 46, bodySize: 42, align: "center", lines: (d.body || []).length,
        strokeW: (si % 2 === 1) ? 4.5 : 2.5,
        highlightLine: hiLine,
      });
      out += stepDots(si, nSteps);
    } else if (sc.kind === "two_cards") {
      out += U.heading(d.title, U.C.gold);
      const showRight = (nSteps === 1 || si >= 1 || inHold);
      const leftOp = (nSteps >= 3 && si === 2 && !inHold) ? 0.52 : 1.0;
      const rightHi = (nSteps >= 2 && si >= 2) ? (si % 2) : -1;
      const leftHi = (nSteps >= 2 && si === 1) ? 0 : -1;
      out += U.card(90, 150, 530, 395, d.left.title, d.left.body, {
        tone: d.left.tone, strike: d.left.strike, titleSize: 40, bodySize: 38,
        opacity: leftOp, highlightLine: leftHi,
      });
      if (showRight) {
        out += U.card(660, 150, 530, 395, d.right.title, d.right.body, {
          tone: d.right.tone, strike: d.right.strike, titleSize: 40, bodySize: 38,
          strokeW: (si >= 2) ? 4.5 : 2.5, highlightLine: rightHi,
        });
      }
      out += stepDots(si, nSteps);
    } else if (sc.kind === "choice_q") {
      out += U.heading(d.title, U.C.gold);
      if (d.prev_ans) {
        out += U.card(90, 118, 1100, 88, "", [d.prev_ans], { tone: "teal", bodySize: 36 });
      }
      const qy = d.prev_ans ? 230 : 145;
      const qTone = (nSteps >= 2 && si % 2 === 1 && !inHold) ? "gold" : "dark";
      out += U.card(90, qy, 1100, 126, "", [d.q], { tone: qTone, bodySize: 42, align: "center" });
      const showOpts = (nSteps === 1 || si >= 1 || inHold);
      if (showOpts) {
        const oy = qy + 158;
        out += U.card(90, oy, 530, 146, "", [d.opts[0]], { tone: "dark", bodySize: 40, align: "center" });
        out += U.card(660, oy, 530, 146, "", [d.opts[1]], { tone: "dark", bodySize: 40, align: "center" });
      }
    } else if (sc.kind === "four_opts") {
      // Keep ALL options 100% identical; advance reveal + subtle heading accent on non-reveal sentences
      const headCol = (si % 2 === 1 && !inHold) ? U.C.teal : U.C.gold;
      out += U.heading(d.title, headCol);
      const bh = d.opts.length === 3 ? 130 : 108;
      const gap = 20;
      const showCount = inHold ? d.opts.length : Math.min(d.opts.length, Math.max(1, si + 1));
      for (let idx = 0; idx < showCount; idx++) {
        out += U.card(110, 135 + idx * (bh + gap), 1060, bh, "", [d.opts[idx]], { tone: "dark", bodySize: 38 });
      }
      if (nSteps > d.opts.length && !inHold && si >= d.opts.length) {
        const barTone = (si % 2 === 0) ? "gold" : "teal";
        out += U.card(110, 585, 1060, 78, "", ["Read all statements · Pick one"], { tone: barTone, bodySize: 34, align: "center" });
      }
    } else if (sc.kind === "table") {
      out += U.heading(d.title, U.C.gold);
      const totalR = d.rows.length;
      let visRows = d.rows;
      let foot = d.footer;
      let hiRow = -1;
      let hiFooter = false;
      if (nSteps >= 2 && !inHold) {
        if (si === 0) {
          visRows = d.rows.slice(0, Math.max(2, Math.ceil(totalR / 2)));
          foot = "";
        } else if (si === 1 && nSteps >= 3) {
          visRows = d.rows;
          foot = "";
          hiRow = totalR - 1;
        } else {
          visRows = d.rows;
          foot = d.footer;
          hiRow = (si % 2 === 0) ? (si % totalR) : -1;
          hiFooter = (si % 2 === 1);
        }
      }
      out += U.calcTable(140, 125, 1000, visRows, d.show_col, foot, hiRow, hiFooter);
    } else if (sc.kind === "steps") {
      out += U.heading(d.title, U.C.gold);
      const totalSt = d.steps.length;
      const actIdx = (nSteps === 1 || inHold)
        ? d.active
        : Math.min(totalSt - 1, si);
      const showSteps = d.steps.map((st, idx) => {
        if (!inHold && idx === actIdx && si >= totalSt) {
          const flip = (st.tone === "teal") ? "gold" : "teal"; const alt = ((si - totalSt) % 2 === 0) ? flip : st.tone;
          return { text: st.text, tone: alt };
        }
        return st;
      });
      out += U.stepStack(110, 150, 1060, showSteps, actIdx);
      out += stepDots(si, nSteps);
    } else if (sc.kind === "bell") {
      out += U.heading(d.title, U.C.gold);
      const curMode = (d.mode > 0 && d.mode < 4 && nSteps >= 2 && !inHold)
        ? Math.min(d.mode, Math.max(0, d.mode - (nSteps - 1 - si)))
        : d.mode;
      out += U.bellCurve(90, 125, 1100, 520, curMode, si);
      out += stepDots(si, nSteps, 682);
    } else if (sc.kind === "mindmap") {
      const focusIdx = (d.active > 0 && si >= 1) ? ((d.active - 1 + (si % 2)) % d.active) : -1;
      out += U.mindMap(d.active, focusIdx);
      if (d.prompt) {
        const pTone = inHold ? "gold" : (si % 2 === 1 ? "gold" : (si >= 2 ? "teal" : "dark"));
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

  root.B03_CHAPTERS = root.B03_CHAPTERS || {};
  root.B03_CHAPTERS[6] = {
    t0: 1255.51,
    t1: 1479.84,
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
