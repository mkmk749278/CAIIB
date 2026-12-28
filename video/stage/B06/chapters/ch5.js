// CAIIB BFM B06 - Chapter 5
(function (root) {
  const SCREENS = [{"ch": 5, "lid": "N085", "start": 1816.76, "end": 1838.98, "hold": {"start": 1839.348, "dur": 1.0, "end": 1840.348}, "kind": "three_cards", "data": {"title": "Godavari Steels · Rated A (50%)", "items": [{"title": "Term Loan", "body": ["₹100 cr", "₹30 cr FD"], "tone": "gold"}, {"title": "Trade LC", "body": ["₹50 cr"], "tone": "teal"}, {"title": "Financial BG", "body": ["₹20 cr"], "tone": "gold"}], "card_ts": [1816.76, 1828.5, 1834.56], "footer": "Work in 3 steps"}, "t0": 1816.76, "t1": 1840.72, "sents": [1816.758, 1820.698, 1824.558, 1831.158, 1837.298]}, {"ch": 5, "lid": "N086", "start": 1840.72, "end": 1846.05, "hold": {"start": 1846.348, "dur": 10.0, "end": 1856.348}, "kind": "single_card", "data": {"title": "Step 1 · Term Loan RWA", "card_title": "₹100 cr Loan − ₹30 cr Own FD", "body": ["Rated A (50% RW)", "Calculate Loan RWA"], "tone": "dark"}, "t0": 1840.72, "t1": 1856.64, "sents": [1840.718]}, {"ch": 5, "lid": "N087", "start": 1856.64, "end": 1872.56, "hold": null, "kind": "steps", "data": {"title": "Step 1 Answer · Term Loan", "steps": [{"text": "Own INR FD → 0% haircut", "tone": "dark"}, {"text": "Net E* = 100 − 30 = ₹70 crore", "tone": "gold"}, {"text": "Loan RWA = 70 × 50% = ₹35 crore", "tone": "teal"}]}, "t0": 1856.64, "t1": 1873.22, "sents": [1856.643, 1861.738, 1866.618]}, {"ch": 5, "lid": "N088", "start": 1873.22, "end": 1880.34, "hold": {"start": 1880.338, "dur": 12.0, "end": 1892.338}, "kind": "single_card", "data": {"title": "Step 2 · Off-Balance RWA", "card_title": "₹50 cr Trade LC · ₹20 cr Fin. BG", "body": ["Rated A (50% RW)", "Find RWA for both"], "tone": "dark"}, "t0": 1873.22, "t1": 1892.34, "sents": [1873.218]}, {"ch": 5, "lid": "N089", "start": 1892.34, "end": 1910.42, "hold": null, "kind": "steps", "data": {"title": "Step 2 Answer · LC & Guarantee", "steps": [{"text": "Trade LC: 50 × 20% = 10 → × 50% = ₹5 cr", "tone": "gold"}, {"text": "Fin. BG: 20 × 100% = 20 → × 50% = ₹10 cr", "tone": "teal"}]}, "t0": 1892.34, "t1": 1911.12, "sents": [1892.338, 1902.538]}, {"ch": 5, "lid": "N090", "start": 1911.12, "end": 1925.04, "hold": {"start": 1925.228, "dur": 12.0, "end": 1937.228}, "kind": "single_card", "data": {"title": "Step 3 · Total RWA & Capital", "card_title": "₹35 cr + ₹5 cr + ₹10 cr", "body": ["Total RWA = ?", "Capital at 9% and 11.5% = ?"], "tone": "dark"}, "t0": 1911.12, "t1": 1937.42, "sents": [1911.118, 1922.738]}, {"ch": 5, "lid": "N091", "start": 1937.42, "end": 1958.3, "hold": null, "kind": "steps", "data": {"keys": {"t": 1948.5, "k": ["50", "×", "0.115", "=", "5.75"]}, "title": "Step 3 Answer · Godavari Steels", "steps": [{"text": "Total RWA = 35 + 5 + 10 = ₹50 crore", "tone": "gold"}, {"text": "At 9%: 50 × 0.09 = ₹4.5 crore", "tone": "teal"}, {"text": "At 11.5%: 50 × 0.115 = ₹5.75 crore", "tone": "teal"}]}, "t0": 1937.42, "t1": 1958.94, "sents": [1937.418, 1943.378, 1948.418, 1954.598]}, {"ch": 5, "lid": "N092", "start": 1958.94, "end": 1969.46, "hold": null, "kind": "two_cards", "data": {"title": "Two Traps Avoided", "left": {"title": "Trap 1 · Trade LC", "body": ["20% CCF, not 100%"], "tone": "coral"}, "right": {"title": "Trap 2 · Own FD", "body": ["0% haircut in INR"], "tone": "teal"}}, "t0": 1958.94, "t1": 1969.84, "sents": [1958.938]}];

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
  root.B06_CHAPTERS[5] = {
    t0: 1816.76,
    t1: 1969.84,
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
