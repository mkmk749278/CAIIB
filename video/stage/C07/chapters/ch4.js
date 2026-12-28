// CAIIB BFM C07 - Chapter 4
(function (root) {
  const SCREENS = [{"ch": 4, "lid": "N133", "start": 794.42, "end": 800.08, "hold": null, "kind": "single_card", "data": {"title": "Limit of Stop-Loss", "card_title": "Acted AFTER ₹2 cr Loss", "body": ["Stop-loss is reactive"], "tone": "coral"}, "t0": 794.42, "t1": 800.6, "sents": [794.424, 796.644]}, {"ch": 4, "lid": "N133a", "start": 800.6, "end": 806.66, "hold": null, "kind": "single_card", "data": {"title": "What's Missing?", "card_title": "No Tomorrow Estimate", "body": ["Caps size, not tomorrow's bad-day loss"], "tone": "dark"}, "t0": 800.6, "t1": 807.3, "sents": [800.604]}, {"ch": 4, "lid": "N134", "start": 807.3, "end": 809.6, "hold": null, "kind": "single_card", "data": {"title": "What ALCO Wants", "card_title": "Warning in Advance", "body": ["Before losses happen"], "tone": "gold"}, "t0": 807.3, "t1": 810.14, "sents": [807.304]}, {"ch": 4, "lid": "N135", "start": 810.14, "end": 817.3, "hold": {"start": 817.474, "dur": 3.0, "end": 820.474}, "kind": "single_card", "data": {"title": "Pause & Name It", "card_title": "Tomorrow's Bad-Day Loss?", "body": ["What forward-looking number goes to ALCO?"], "tone": "gold"}, "t0": 810.14, "t1": 820.64, "sents": [810.144]}, {"ch": 4, "lid": "N136", "start": 820.64, "end": 824.88, "hold": null, "kind": "single_card", "data": {"title": "Forward-Looking Measure", "card_title": "Value at Risk (VaR)", "body": ["Advance estimate of bad-day loss"], "tone": "teal"}, "t0": 820.64, "t1": 825.36, "sents": [820.644]}, {"ch": 4, "lid": "N137", "start": 825.36, "end": 830.66, "hold": null, "kind": "single_card", "data": {"title": "VaR Example", "card_title": "1-Day 99% VaR = ₹1 Crore", "body": ["What does this actually mean?"], "tone": "gold"}, "t0": 825.36, "t1": 830.96, "sents": [825.364]}, {"ch": 4, "lid": "N138", "start": 830.96, "end": 838.44, "hold": null, "kind": "single_card", "data": {"title": "99 Out of 100 Days", "card_title": "Loss ≤ ₹1 Crore", "body": ["In normal market conditions"], "tone": "teal"}, "t0": 830.96, "t1": 838.78, "sents": [832.124]}, {"ch": 4, "lid": "N139", "start": 838.78, "end": 844.9, "hold": null, "kind": "single_card", "data": {"title": "The 1 Tail Day in 100", "card_title": "Loss Can Exceed ₹1 Crore", "body": ["VaR does NOT say by how much"], "tone": "coral"}, "t0": 838.78, "t1": 845.2, "sents": [838.784, 842.004]}, {"ch": 4, "lid": "N140", "start": 845.2, "end": 849.94, "hold": null, "kind": "single_card", "data": {"title": "Exam Trap Alert", "card_title": "VaR ≠ Worst Possible Loss", "body": ["Favourite wrong exam option"], "tone": "coral"}, "t0": 845.2, "t1": 849.94, "sents": [845.204, 848.224]}, {"ch": 4, "lid": "N141", "start": 849.94, "end": 859.0, "hold": null, "kind": "two_cards", "data": {"title": "VaR vs Stop-Loss", "left": {"title": "VaR", "body": ["Warns BEFORE a loss"], "tone": "gold"}, "right": {"title": "Stop-Loss", "body": ["Acts AFTER a loss"], "tone": "teal"}}, "t0": 849.94, "t1": 859.6, "sents": [849.944, 853.204]}, {"ch": 4, "lid": "N142", "start": 859.6, "end": 861.94, "hold": null, "kind": "single_card", "data": {"title": "Used Together", "card_title": "VaR + Stop-Loss + BPV", "body": ["Complementary, never substitutes"], "tone": "teal"}, "t0": 859.6, "t1": 862.76, "sents": [859.604]}, {"ch": 4, "lid": "N143", "start": 862.76, "end": 871.12, "hold": null, "kind": "single_card", "data": {"title": "VaR's Big Weakness", "card_title": "Built on Normal Days", "body": ["Can miss a rare market crash", "Checked in 2 ways"], "tone": "coral"}, "t0": 862.76, "t1": 871.74, "sents": [862.764, 865.124, 869.624]}, {"ch": 4, "lid": "N144", "start": 871.74, "end": 877.82, "hold": null, "kind": "single_card", "data": {"title": "Check 1 · Back-Testing", "card_title": "Looks BACK", "body": ["Compares daily VaR vs actual loss"], "tone": "gold"}, "t0": 871.74, "t1": 877.82, "sents": [871.744, 873.484]}, {"ch": 4, "lid": "N145", "start": 877.82, "end": 884.84, "hold": null, "kind": "single_card", "data": {"title": "Check 2 · Stress Testing", "card_title": "Looks AHEAD", "body": ["What-if shocks (e.g. yields +2%)"], "tone": "teal"}, "t0": 877.82, "t1": 885.36, "sents": [877.824, 880.184]}, {"ch": 4, "lid": "N146", "start": 885.36, "end": 891.42, "hold": {"start": 891.754, "dur": 4.0, "end": 895.754}, "kind": "single_card", "data": {"title": "Opening Question · Pause", "card_title": "Once Stopped, Fully Safe?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 885.36, "t1": 896.08, "sents": [885.364]}, {"ch": 4, "lid": "N147", "start": 896.08, "end": 904.6, "hold": null, "kind": "single_card", "data": {"title": "Safer · Not Completely Safe", "card_title": "Extreme Losses Can Slip Through", "body": ["Limits cut · VaR warns", "Rare shocks still hit"], "tone": "coral"}, "t0": 896.08, "t1": 904.92, "sents": [896.084, 898.644]}, {"ch": 4, "lid": "N148", "start": 904.92, "end": 910.94, "hold": null, "kind": "single_card", "data": {"title": "Final Cushion", "card_title": "Bank's Own Capital Absorbs Shocks", "body": ["Unpacked in the next class"], "tone": "teal"}, "t0": 904.92, "t1": 910.94, "sents": [904.924]}];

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
  root.C07_CHAPTERS[4] = {
    t0: 794.42,
    t1: 910.94,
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
