// CAIIB BFM B06 - Chapter 6
(function (root) {
  const SCREENS = [{"ch": 6, "lid": "N093", "start": 1969.84, "end": 1984.9, "hold": {"start": 1985.242, "dur": 8.0, "end": 1993.242}, "kind": "choice_q", "data": {"title": "Exam Round · Q1 of 10", "q": "3 ratings: AA (30%), A (50%), BBB (100%).", "opts": ["50%", "100%"]}, "t0": 1969.84, "t1": 1993.58, "sents": [1969.842, 1974.542, 1976.822, 1983.602]}, {"ch": 6, "lid": "N094", "start": 1993.58, "end": 2007.63, "hold": {"start": 2007.822, "dur": 6.0, "end": 2013.822}, "kind": "choice_q", "data": {"title": "Exam Round · Q2 of 10", "prev_ans": "Q1: 50% (2nd lowest of 3 ratings)", "q": "Why does RBI accredit ECAIs?", "opts": ["Capital adequacy", "Loan pricing"]}, "t0": 1993.58, "t1": 2014.02, "sents": [1994.282, 2001.382]}, {"ch": 6, "lid": "N095", "start": 2014.02, "end": 2023.64, "hold": {"start": 2023.852, "dur": 6.0, "end": 2029.852}, "kind": "choice_q", "data": {"title": "Exam Round · Q3 of 10", "prev_ans": "Q2: Capital adequacy (risk weights)", "q": "CCF for Deferred Payment Guarantee?", "opts": ["50%", "100%"]}, "t0": 2014.02, "t1": 2030.01, "sents": [2014.017, 2018.542]}, {"ch": 6, "lid": "N096", "start": 2030.01, "end": 2041.64, "hold": {"start": 2041.922, "dur": 8.0, "end": 2049.922}, "kind": "choice_q", "data": {"title": "Exam Round · Q4 of 10", "prev_ans": "Q3: 100% (acts as financial guarantee)", "q": "Housing loan ₹25 lakh · 85% LTV.", "opts": ["35%", "50%"]}, "t0": 2030.01, "t1": 2050.2, "sents": [2030.007, 2034.302, 2040.222]}, {"ch": 6, "lid": "N097", "start": 2050.2, "end": 2069.69, "hold": {"start": 2069.862, "dur": 7.0, "end": 2076.862}, "kind": "choice_q", "data": {"title": "Exam Round · Q5 of 10", "prev_ans": "Q4: 50% (≤₹30L, >80–90% LTV)", "q": "₹200 cr system WC · undrawn CC CCF?", "opts": ["0%", "20%"]}, "t0": 2050.2, "t1": 2077.04, "sents": [2050.202, 2057.062, 2063.642]}, {"ch": 6, "lid": "N098", "start": 2077.04, "end": 2094.4, "hold": {"start": 2094.692, "dur": 10.0, "end": 2104.692}, "kind": "choice_q", "data": {"title": "Exam Round · Q6 of 10", "prev_ans": "Q5: 20% (system WC ≥ ₹150 cr)", "q": "₹80 lakh qualifying regulatory retail. RWA?", "opts": ["₹60 lakh", "₹80 lakh"]}, "t0": 2077.04, "t1": 2104.98, "sents": [2078.002, 2085.562, 2092.882]}, {"ch": 6, "lid": "N099", "start": 2104.98, "end": 2116.18, "hold": {"start": 2116.492, "dur": 6.0, "end": 2122.492}, "kind": "choice_q", "data": {"title": "Exam Round · Q7 of 10", "prev_ans": "Q6: ₹60 lakh (80 × 75%)", "q": "Clearing-member QCCP trade exposure RW?", "opts": ["2%", "20%"]}, "t0": 2104.98, "t1": 2122.8, "sents": [2104.982, 2108.802]}, {"ch": 6, "lid": "N100", "start": 2122.8, "end": 2138.14, "hold": {"start": 2138.462, "dur": 12.0, "end": 2150.462}, "kind": "single_card", "data": {"title": "Exam Round · Q8 of 10", "card_title": "Q7: 2% · Now Sum Total RWA", "body": ["Corp ₹120L (100%) · Home ₹80L (50%)", "GoI ₹50L (0%) → Total RWA = ?"], "tone": "dark"}, "t0": 2122.8, "t1": 2150.78, "sents": [2123.522, 2129.442, 2136.102]}, {"ch": 6, "lid": "N101", "start": 2150.78, "end": 2173.92, "hold": {"start": 2174.212, "dur": 8.0, "end": 2182.212}, "kind": "four_opts", "data": {"title": "Q8: ₹160L · Q9: Which Are Correct?", "opts": ["1. Plain loan exposure haircut = 0%", "2. Currency mismatch adds 8%", "3. 9-month guarantee counts scaled"], "opt_ts": [2158.38, 2162.27, 2167.16]}, "t0": 2150.78, "t1": 2182.5, "sents": [2150.782, 2156.022, 2158.382, 2162.271, 2167.162, 2172.662]}, {"ch": 6, "lid": "N101a", "start": 2182.5, "end": 2204.14, "hold": {"start": 2204.322, "dur": 30.0, "end": 2234.322}, "kind": "single_card", "data": {"title": "Q9: 1 & 2 Only · Q10 Final Sum", "card_title": "Unrated (₹80 cr) · ₹50 cr 4-yr Loan", "body": ["₹30 cr 2-yr GoI bond collateral", "Find Credit RWA (pause to type)"], "tone": "dark"}, "t0": 2182.5, "t1": 2234.5, "sents": [2182.502, 2187.762, 2190.442, 2197.722, 2202.082]}, {"ch": 6, "lid": "N101b", "start": 2234.5, "end": 2264.68, "hold": null, "kind": "steps", "data": {"keys": {"t": 2243.1, "k": ["29.4", "×", "1.75", "÷", "3.75", "=", "13.72"]}, "title": "Q10 Answer · ₹36.28 Crore", "steps": [{"text": "2-yr GoI (−2%): 30 × 0.98 = ₹29.4 cr", "tone": "dark"}, {"text": "Time: 29.4 × 1.75 ÷ 3.75 = ₹13.72 cr", "tone": "gold"}, {"text": "E* = 50 − 13.72 = ₹36.28 cr (×100%)", "tone": "teal"}, {"text": "Check errors: weights · CCF · haircuts", "tone": "dark"}], "step_ts": [2234.5, 2243.08, 2251.38, 2259.9]}, "t0": 2234.5, "t1": 2265.1, "sents": [2234.502, 2236.894, 2243.082, 2251.382, 2256.042]}];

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
  root.B06_CHAPTERS[6] = {
    t0: 1969.84,
    t1: 2265.1,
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
