// CAIIB BFM C08b - Chapter 1
(function (root) {
  const SCREENS = [{"ch": 1, "lid": "N001", "start": 0.5, "end": 14.98, "hold": null, "kind": "steps", "data": {"title": "South Bank · Chennai Desk", "step_ts": [0.5, 5.3, 8.3, 12.08], "steps": [{"text": "Assets: 10-yr fixed home loans", "tone": "gold"}, {"text": "Funding: 6-month floating deposits", "tone": "teal"}, {"text": "MPC hinting at more rate hikes", "tone": "coral"}, {"text": "Goal: IRS to protect margin", "tone": "gold"}]}, "t0": 0.0, "t1": 15.72, "sents": [0.5, 12.08]}, {"ch": 1, "lid": "N002", "start": 15.72, "end": 20.66, "hold": {"start": 20.94, "dur": 4.0, "end": 24.94}, "kind": "choice_q", "data": {"title": "Meera's Opening Dilemma", "q": "Which IRS side protects her margin?", "opts": ["Pay Fixed · Receive Floating", "Receive Fixed · Pay Floating"]}, "t0": 15.72, "t1": 25.22, "sents": [15.72]}, {"ch": 1, "lid": "N003", "start": 25.22, "end": 36.56, "hold": {"start": 36.86, "dur": 5.0, "end": 41.86}, "kind": "single_card", "data": {"title": "Warm-Up · Futures MTM", "card_title": "20 Lots Sold @ ₹84.80", "body": ["Next-day settlement: ₹84.95", "Credit or debit — how much?"], "tone": "gold"}, "t0": 25.22, "t1": 42.16, "sents": [25.22, 34.36]}, {"ch": 1, "lid": "N003a", "start": 42.16, "end": 49.78, "hold": null, "kind": "single_card", "data": {"title": "Futures MTM Answer", "card_title": "Debit ₹3,000", "body": ["₹0.15 × $20,000 = ₹3,000", "Short loses when rate rises"], "tone": "teal"}, "t0": 42.16, "t1": 50.46, "sents": [42.16]}, {"ch": 1, "lid": "N004", "start": 50.46, "end": 55.76, "hold": {"start": 56.08, "dur": 4.0, "end": 60.08}, "kind": "single_card", "data": {"title": "Monetary Policy Recall", "card_title": "Post-December MPC", "body": ["Where does the Repo Rate stand?"], "tone": "gold"}, "t0": 50.46, "t1": 60.4, "sents": [50.46]}, {"ch": 1, "lid": "N005", "start": 60.4, "end": 66.28, "hold": null, "kind": "single_card", "data": {"title": "Current Repo Rate", "card_title": "6.00%  (+0.50%)", "body": ["Rising rates threaten Meera's desk"], "tone": "teal"}, "t0": 60.4, "t1": 66.28, "sents": [60.4, 63.14]}, {"ch": 1, "lid": "N009", "start": 66.28, "end": 75.78, "hold": null, "kind": "two_cards", "data": {"title": "Today's Roadmap", "left": {"title": "Pay vs Receive Rule", "body": ["Hedge ALM mismatch"], "tone": "gold"}, "right": {"title": "3 Worked Sums", "body": ["IRS · FRA · FX Swap"], "tone": "teal"}}, "t0": 66.28, "t1": 76.42, "sents": [66.28]}, {"ch": 1, "lid": "N010", "start": 76.42, "end": 79.18, "hold": null, "kind": "single_card", "data": {"title": "Part 1 · Interest Rate Derivatives", "card_title": "Forward Rate Agreement", "body": ["FRA"], "tone": "gold"}, "t0": 76.42, "t1": 79.7, "sents": [76.42]}, {"ch": 1, "lid": "N011", "start": 79.7, "end": 87.06, "hold": null, "kind": "single_card", "data": {"title": "What Is an FRA?", "card_title": "OTC · Cash-Settled", "body": ["Locks rate on notional", "For one future period"], "tone": "gold"}, "t0": 79.7, "t1": 87.5, "sents": [79.7]}, {"ch": 1, "lid": "N012", "start": 87.5, "end": 93.86, "hold": null, "kind": "single_card", "data": {"title": "Reading a 3 × 6 FRA", "card_title": "Starts Month 3 → Ends Month 6", "body": ["Locks a 3-month rate", "3 months from today"], "tone": "teal"}, "t0": 87.5, "t1": 93.86, "sents": [87.5, 90.56]}, {"ch": 1, "lid": "N014", "start": 93.86, "end": 100.38, "hold": null, "kind": "two_cards", "data": {"title": "One Period vs Many", "left": {"title": "FRA", "body": ["1 future period"], "tone": "dark"}, "right": {"title": "IRS", "body": ["Many periods", "e.g., 10 half-years"], "tone": "gold"}}, "t0": 93.86, "t1": 101.0, "sents": [93.86]}, {"ch": 1, "lid": "N015", "start": 101.0, "end": 106.02, "hold": {"start": 106.28, "dur": 3.0, "end": 109.28}, "kind": "choice_q", "data": {"title": "Quick Check · Notional", "q": "In a ₹50 Cr swap, wire ₹50 Cr on Day 1?", "opts": ["Yes · Exchange Principal", "No · Notional Only"]}, "t0": 101.0, "t1": 109.54, "sents": [101.0]}, {"ch": 1, "lid": "N016", "start": 109.54, "end": 117.08, "hold": null, "kind": "single_card", "data": {"title": "Core IRS Rule", "card_title": "Notional Never Moves", "body": ["Only net interest difference", "changes hands"], "tone": "teal"}, "t0": 109.54, "t1": 117.64, "sents": [110.28]}, {"ch": 1, "lid": "N016a", "start": 117.64, "end": 127.38, "hold": null, "kind": "two_cards", "data": {"title": "Swap & FRA Naming Rule", "left": {"title": "Buyer = Pays Fixed", "body": ["IRS buyer & FRA buyer"], "tone": "gold"}, "right": {"title": "Seller = Receives Fixed", "body": ["Pays floating leg"], "tone": "teal"}}, "t0": 117.64, "t1": 128.04, "sents": [117.64, 125.0]}, {"ch": 1, "lid": "N016b", "start": 128.04, "end": 138.18, "hold": null, "kind": "two_cards", "data": {"title": "Exam Weight · Swaps", "left": {"title": "June 2026", "body": ["Purpose of an IRS"], "tone": "gold"}, "right": {"title": "December 2026", "body": ["5-mark fixed vs floating case"], "tone": "teal"}}, "t0": 128.04, "t1": 138.7, "sents": [129.62]}];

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
  root.C08b_CHAPTERS[1] = {
    t0: 0.0,
    t1: 138.7,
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
