// CAIIB BFM C08b - Chapter 2
(function (root) {
  const SCREENS = [{"ch": 2, "lid": "N017", "start": 138.7, "end": 145.66, "hold": null, "kind": "single_card", "data": {"title": "Sum 1 · Rupee IRS", "card_title": "Notional: ₹50 Crore", "body": ["Bank A pays 6.40% fixed"], "tone": "gold"}, "t0": 138.7, "t1": 146.06, "sents": [140.44]}, {"ch": 2, "lid": "N018", "start": 146.06, "end": 153.22, "hold": {"start": 153.51, "dur": 4.0, "end": 157.51}, "kind": "choice_q", "data": {"title": "Sum 1 · 182-Day Reset", "q": "Fixed 6.40% vs Floating 7.10% — who pays?", "opts": ["Bank A pays Bank B", "Bank B pays Bank A"]}, "t0": 146.06, "t1": 157.8, "sents": [146.06]}, {"ch": 2, "lid": "N019", "start": 157.8, "end": 163.4, "hold": null, "kind": "single_card", "data": {"title": "Direction of Cash Flow", "card_title": "Bank B → Bank A", "body": ["7.10% − 6.40% = 0.70% net"], "tone": "teal"}, "t0": 157.8, "t1": 163.9, "sents": [157.8]}, {"ch": 2, "lid": "N020", "start": 163.9, "end": 171.19, "hold": {"start": 171.186, "dur": 5.0, "end": 176.186}, "kind": "single_card", "data": {"title": "Key It In · Sum 1", "card_title": "₹50 Cr × 0.70% × 182 / 365", "body": ["Calculate net settlement"], "tone": "gold"}, "t0": 163.9, "t1": 176.19, "sents": [163.9]}, {"ch": 2, "lid": "N021", "start": 176.19, "end": 183.78, "hold": null, "kind": "single_card", "data": {"title": "Sum 1 · Settlement", "card_title": "₹17,45,205.48", "body": ["Never drop 182 / 365 day count"], "tone": "teal"}, "t0": 176.19, "t1": 183.78, "sents": [176.186, 181.24]}, {"ch": 2, "lid": "N022", "start": 183.78, "end": 199.06, "hold": {"start": 199.36, "dur": 12.0, "end": 211.36}, "kind": "steps", "data": {"title": "Your Turn · IRS Practice", "step_ts": [185.2, 187.0, 190.76, 196.06], "steps": [{"text": "Notional: ₹40 Cr · 182 / 365 days", "tone": "gold"}, {"text": "Bank A pays 6.60% fixed", "tone": "dark"}, {"text": "Floating resets at 6.10%", "tone": "teal"}, {"text": "Pause: Who pays, and how much?", "tone": "gold"}]}, "t0": 183.78, "t1": 211.66, "sents": [185.2, 196.06]}, {"ch": 2, "lid": "N023", "start": 211.66, "end": 219.84, "hold": null, "kind": "single_card", "data": {"title": "Practice IRS · Answer", "card_title": "Bank A Pays ₹9,97,260.27", "body": ["Fixed higher by 0.50%", "₹40 Cr × 0.50% × 182 / 365"], "tone": "teal"}, "t0": 211.66, "t1": 220.2, "sents": [211.66]}, {"ch": 2, "lid": "N024", "start": 220.2, "end": 228.0, "hold": null, "kind": "two_cards", "data": {"title": "FRA Timing Trap", "left": {"title": "IRS", "body": ["Settles at period END"], "tone": "dark"}, "right": {"title": "FRA", "body": ["Settles at period START"], "tone": "coral"}}, "t0": 220.2, "t1": 228.4, "sents": [220.2]}, {"ch": 2, "lid": "N025", "start": 228.4, "end": 237.32, "hold": null, "kind": "single_card", "data": {"title": "Sum 2 · Discounted FRA", "card_title": "Buy ₹20 Cr · 3×6 FRA (91d)", "body": ["Upfront cash → discount to start"], "tone": "gold"}, "t0": 228.4, "t1": 237.86, "sents": [228.4, 233.04]}, {"ch": 2, "lid": "N026", "start": 237.86, "end": 244.04, "hold": null, "kind": "two_cards", "data": {"title": "Sum 2 · Rates", "left": {"title": "Fixed Rate", "body": ["6.50%"], "tone": "gold"}, "right": {"title": "Reference Rate", "body": ["7.30% (+0.80%)"], "tone": "teal"}}, "t0": 237.86, "t1": 244.04, "sents": [237.86]}, {"ch": 2, "lid": "N026a", "start": 244.04, "end": 252.84, "hold": null, "kind": "single_card", "data": {"title": "Step 1 · Gross Difference", "card_title": "₹20 Cr × 0.80% × 91 / 365", "body": ["Before discounting"], "tone": "gold"}, "t0": 244.04, "t1": 252.84, "sents": [244.04]}, {"ch": 2, "lid": "N027", "start": 252.84, "end": 266.94, "hold": null, "kind": "steps", "data": {"title": "Step 2 · Discount Factor", "step_ts": [252.84, 257.32, 263.6], "steps": [{"text": "Gross gap = ₹3,98,904", "tone": "gold"}, {"text": "Factor = 1 + (7.30% × 91 / 365)", "tone": "teal"}, {"text": "Discount factor ≈ 1.0182", "tone": "teal"}]}, "t0": 252.84, "t1": 267.44, "sents": [252.844, 256.76]}, {"ch": 2, "lid": "N028", "start": 267.44, "end": 269.48, "hold": {"start": 269.69, "dur": 8.0, "end": 277.69}, "kind": "single_card", "data": {"title": "Step 3 · Discount Upfront", "card_title": "₹3,98,904 ÷ 1.0182", "body": ["Compute exact FRA payoff"], "tone": "gold"}, "t0": 267.44, "t1": 277.9, "sents": [267.44]}, {"ch": 2, "lid": "N029", "start": 277.9, "end": 287.18, "hold": null, "kind": "single_card", "data": {"title": "Sum 2 · FRA Answer", "card_title": "₹3,91,773.83", "body": ["Seller → Buyer", "Trap: forgetting to discount"], "tone": "teal"}, "t0": 277.9, "t1": 287.7, "sents": [277.9, 284.18]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.C08bUI;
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
      const late = nSteps === 1 && t >= sc.start + (sc.end - sc.start) * 0.45;  // one sentence: the second line comes half-way
      const bodyShow = (d.body && d.body.length >= 2 && si === 0 && !inHold && !late) ? [d.body[0]] : d.body;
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

  root.C08b_CHAPTERS = root.C08b_CHAPTERS || {};
  root.C08b_CHAPTERS[2] = {
    t0: 138.7,
    t1: 287.7,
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
