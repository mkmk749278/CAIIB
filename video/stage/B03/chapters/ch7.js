// CAIIB BFM B03 - Chapter 7
(function (root) {
  const SCREENS = [{"ch": 7, "lid": "N093", "start": 1479.84, "end": 1495.64, "hold": {"start": 1495.902, "dur": 5.0, "end": 1500.902}, "kind": "single_card", "data": {"title": "Exam Sprint · Q1 of 8", "card_title": "Mean 8% · SD 3%", "body": ["68% of outcomes lie between?"], "tone": "dark"}, "t0": 1479.84, "t1": 1501.16, "sents": [1479.842, 1484.942, 1491.582]}, {"ch": 7, "lid": "N094", "start": 1501.16, "end": 1505.48, "hold": {"start": 1505.478, "dur": 1.0, "end": 1506.478}, "kind": "single_card", "data": {"title": "Q1 Answer", "card_title": "5% to 11%", "body": ["8 − 3 = 5  and  8 + 3 = 11"], "tone": "teal"}, "t0": 1501.16, "t1": 1506.48, "sents": [1501.162]}, {"ch": 7, "lid": "N098a", "start": 1506.48, "end": 1524.42, "hold": {"start": 1524.752, "dur": 6.0, "end": 1530.752}, "kind": "four_opts", "data": {"title": "Q2 of 8 · Which Are Correct?", "opts": ["1. Volatility = SD", "2. SD in same units", "3. CV = Mean ÷ SD"]}, "t0": 1506.48, "t1": 1531.08, "sents": [1506.478, 1508.662, 1513.162, 1517.702, 1523.182]}, {"ch": 7, "lid": "N098b", "start": 1531.08, "end": 1537.76, "hold": null, "kind": "single_card", "data": {"title": "Q2 Answer", "card_title": "1 and 2 Only", "body": ["CV is SD ÷ Mean (not Mean ÷ SD)"], "tone": "teal"}, "t0": 1531.08, "t1": 1538.24, "sents": [1532.682]}, {"ch": 7, "lid": "N098c", "start": 1538.24, "end": 1555.96, "hold": {"start": 1556.312, "dur": 6.0, "end": 1562.312}, "kind": "four_opts", "data": {"title": "Q3 of 8 · Which Is NOT True?", "opts": ["A. Deviations sum to zero", "B. Variance in squared units", "C. SD always < Variance", "D. Sample divides by n − 1"]}, "t0": 1538.24, "t1": 1562.66, "sents": [1538.242, 1544.322, 1548.202, 1552.262]}, {"ch": 7, "lid": "N098d", "start": 1562.66, "end": 1571.72, "hold": null, "kind": "single_card", "data": {"title": "Q3 Answer", "card_title": "C Is NOT True", "body": ["Var = 0.25 → SD = √0.25 = 0.50 > Var"], "tone": "teal"}, "t0": 1562.66, "t1": 1572.4, "sents": [1562.662, 1564.302]}, {"ch": 7, "lid": "N098e", "start": 1572.4, "end": 1588.32, "hold": {"start": 1588.602, "dur": 15.0, "end": 1603.602}, "kind": "single_card", "data": {"title": "Q4 of 8 · Typed Answer", "card_title": "14% (p = 0.6) · 4% (p = 0.4)", "body": ["Find Expected Return & Variance", "Pause video if needed"], "tone": "dark"}, "t0": 1572.4, "t1": 1603.88, "sents": [1572.402, 1577.662, 1585.582]}, {"ch": 7, "lid": "N098f", "start": 1603.88, "end": 1613.58, "hold": null, "kind": "steps", "data": {"title": "Q4 · Expected Return", "steps": [{"text": "14 × 0.6 = 8.4", "tone": "dark"}, {"text": "4 × 0.4 = 1.6  →  Expected = 10%", "tone": "teal"}], "active": 1}, "t0": 1603.88, "t1": 1613.58, "sents": [1603.9, 1608.7]}, {"ch": 7, "lid": "N098o", "start": 1613.58, "end": 1630.67, "hold": null, "kind": "steps", "data": {"title": "Q4 · Variance", "steps": [{"text": "Devs: +4, −6 → Squares: 16, 36", "tone": "dark"}, {"text": "16 × 0.6 + 36 × 0.4 = 9.6 + 14.4", "tone": "dark"}, {"text": "Variance = 24 (%²)", "tone": "teal"}], "active": 2}, "t0": 1613.58, "t1": 1630.67, "sents": [1613.58, 1621.92, 1629.2]}, {"ch": 7, "lid": "N098g", "start": 1630.67, "end": 1641.36, "hold": {"start": 1641.582, "dur": 8.0, "end": 1649.582}, "kind": "single_card", "data": {"title": "Q5 of 8 · Typed Answer", "card_title": "Annual 12% · 225 Trading Days", "body": ["Find daily volatility"], "tone": "dark"}, "t0": 1630.67, "t1": 1649.8, "sents": [1630.668, 1632.402, 1639.522]}, {"ch": 7, "lid": "N098h", "start": 1649.8, "end": 1657.78, "hold": null, "kind": "steps", "data": {"title": "Q5 Answer", "steps": [{"text": "√225 = 15", "tone": "gold"}, {"text": "12% ÷ 15 = 0.8%", "tone": "teal"}], "active": 1}, "t0": 1649.8, "t1": 1657.78, "sents": [1649.802, 1651.262, 1654.253]}, {"ch": 7, "lid": "N098i", "start": 1657.78, "end": 1665.96, "hold": {"start": 1666.272, "dur": 8.0, "end": 1674.272}, "kind": "single_card", "data": {"title": "Q6 of 8 · Typed Answer", "card_title": "Daily Vol = 1.4%", "body": ["Find 100-day volatility"], "tone": "dark"}, "t0": 1657.78, "t1": 1674.58, "sents": [1658.762, 1663.362]}, {"ch": 7, "lid": "N098j", "start": 1674.58, "end": 1680.4, "hold": null, "kind": "steps", "data": {"title": "Q6 Answer", "steps": [{"text": "√100 = 10", "tone": "gold"}, {"text": "1.4% × 10 = 14%", "tone": "teal"}], "active": 1}, "t0": 1674.58, "t1": 1680.4, "sents": [1675.342, 1677.017]}, {"ch": 7, "lid": "N098k", "start": 1680.4, "end": 1692.6, "hold": {"start": 1692.912, "dur": 6.0, "end": 1698.912}, "kind": "choice_q", "data": {"title": "Q7 of 8 · Less Risky? Need CV?", "q": "Both average 12%.", "opts": ["Fund M: SD = 3", "Fund N: Variance = 16"], "reveal": -1}, "t0": 1680.4, "t1": 1699.22, "sents": [1682.182, 1690.202]}, {"ch": 7, "lid": "N098l", "start": 1699.22, "end": 1707.18, "hold": null, "kind": "single_card", "data": {"title": "Q7 Answer", "card_title": "Fund M · No CV Needed", "body": ["Same mean · SD 3 vs √16 = 4"], "tone": "teal"}, "t0": 1699.22, "t1": 1707.66, "sents": [1699.802]}, {"ch": 7, "lid": "N098m", "start": 1707.66, "end": 1725.78, "hold": {"start": 1725.782, "dur": 8.0, "end": 1733.782}, "kind": "single_card", "data": {"title": "Q8 of 8 · Desk Case", "card_title": "Mean 0 · Daily SD ₹40 Lakh", "body": ["99% one-tail (2.33 SD)", "Find 1-day loss line"], "tone": "dark"}, "t0": 1707.66, "t1": 1733.78, "sents": [1707.662, 1709.482, 1715.602]}, {"ch": 7, "lid": "N098n", "start": 1733.78, "end": 1745.06, "hold": null, "kind": "steps", "data": {"title": "Q8 Answer", "steps": [{"text": "2.33 × ₹40 lakh = ₹93.2 lakh", "tone": "teal"}, {"text": "6+ / 8: Calculator hand is set", "tone": "gold"}], "active": 0}, "t0": 1733.78, "t1": 1745.66, "sents": [1733.782, 1738.195]}, {"ch": 7, "lid": "N099", "start": 1745.66, "end": 1752.62, "hold": {"start": 1752.942, "dur": 5.0, "end": 1757.942}, "kind": "mindmap", "data": {"active": 0, "prompt": "Branch 1: Mean & Deviation?"}, "t0": 1745.66, "t1": 1758.26, "sents": [1745.662, 1748.162, 1750.802]}, {"ch": 7, "lid": "N100", "start": 1758.26, "end": 1767.38, "hold": {"start": 1767.712, "dur": 5.0, "end": 1772.712}, "kind": "mindmap", "data": {"active": 1, "prompt": "Branch 2: Variance & SD?"}, "t0": 1758.26, "t1": 1773.04, "sents": [1758.262, 1765.562]}, {"ch": 7, "lid": "N101", "start": 1773.04, "end": 1786.48, "hold": {"start": 1786.662, "dur": 6.0, "end": 1792.662}, "kind": "mindmap", "data": {"active": 2, "prompt": "Branch 3: CV & Bell Curve?"}, "t0": 1773.04, "t1": 1792.84, "sents": [1773.042, 1783.202]}, {"ch": 7, "lid": "N102", "start": 1792.84, "end": 1807.3, "hold": {"start": 1807.522, "dur": 5.0, "end": 1812.522}, "kind": "mindmap", "data": {"active": 3, "prompt": "Branch 4: Volatility over time?"}, "t0": 1792.84, "t1": 1812.74, "sents": [1792.842, 1799.722, 1805.042]}, {"ch": 7, "lid": "N103", "start": 1812.74, "end": 1823.54, "hold": null, "kind": "mindmap", "data": {"active": 4, "prompt": ""}, "t0": 1812.74, "t1": 1823.86, "sents": [1812.742]}, {"ch": 7, "lid": "N104", "start": 1823.86, "end": 1832.76, "hold": null, "kind": "single_card", "data": {"title": "One Picture to Remember", "card_title": "Spread → Square → Root", "body": ["Variance (units²) → SD (real) → CV"], "tone": "gold"}, "t0": 1823.86, "t1": 1833.34, "sents": [1823.862]}, {"ch": 7, "lid": "N105", "start": 1833.34, "end": 1845.38, "hold": null, "kind": "single_card", "data": {"title": "Ready for Market Risk", "card_title": "Volatility Scales with √Time", "body": ["Value at Risk builds right on this"], "tone": "teal"}, "t0": 1833.34, "t1": 1845.86, "sents": [1833.342, 1837.922]}, {"ch": 7, "lid": "N106", "start": 1845.86, "end": 1859.36, "hold": null, "kind": "single_card", "data": {"title": "Tonight's Two Sums", "card_title": "Try on Your Own", "body": ["1. SD of 8, 10, 12", "2. 0.5% daily × √250 days"], "tone": "gold"}, "t0": 1845.86, "t1": 1859.98, "sents": [1845.862, 1849.282]}, {"ch": 7, "lid": "N107", "start": 1859.98, "end": 1874.84, "hold": null, "kind": "endcard", "data": {"show_end": false}, "t0": 1859.98, "t1": 1875.42, "sents": [1859.982, 1868.102]}, {"ch": 7, "lid": "N108", "start": 1875.42, "end": 1881.06, "hold": null, "kind": "endcard", "data": {"show_end": true}, "t0": 1875.42, "t1": 1885.009, "sents": [1875.422, 1877.462]}];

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
  root.B03_CHAPTERS[7] = {
    t0: 1479.84,
    t1: 1885.009,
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
