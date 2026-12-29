// CAIIB BFM C08b - Chapter 6
(function (root) {
  const SCREENS = [{"ch": 6, "lid": "N082b", "start": 875.02, "end": 890.24, "hold": null, "kind": "steps", "data": {"title": "5-Mark Case · Coastal Bank", "step_ts": [875.02, 879.9, 886.44], "steps": [{"text": "Exam-style case (like Dec 2026)", "tone": "gold"}, {"text": "Assets: ₹150 Cr · 5-yr fixed @ 9.20%", "tone": "gold"}, {"text": "Funding: 6-month floating deposits", "tone": "teal"}]}, "t0": 875.02, "t1": 891.02, "sents": [875.019, 879.899]}, {"ch": 6, "lid": "N082c", "start": 891.02, "end": 902.18, "hold": null, "kind": "single_card", "data": {"title": "Coastal Bank · Swap Terms", "card_title": "₹150 Cr @ 7.10% Fixed", "body": ["Rates expected to rise", "Day count: Actual / 365"], "tone": "gold"}, "t0": 891.02, "t1": 903.02, "sents": [891.019, 892.919]}, {"ch": 6, "lid": "N082d", "start": 903.02, "end": 906.22, "hold": {"start": 906.479, "dur": 4.0, "end": 910.479}, "kind": "choice_q", "data": {"title": "Case Step 1 · Swap Side", "q": "Which side does Coastal Bank take?", "opts": ["Pay Fixed · Receive Floating", "Receive Fixed · Pay Floating"]}, "t0": 903.02, "t1": 910.74, "sents": [903.019]}, {"ch": 6, "lid": "N082e", "start": 910.74, "end": 919.7, "hold": null, "kind": "single_card", "data": {"title": "Step 1 · Answer", "card_title": "Pay Fixed · Receive Floating", "body": ["Negative gap → rising rates hurt", "Floating covers deposit cost"], "tone": "teal"}, "t0": 910.74, "t1": 920.26, "sents": [910.739, 913.379]}, {"ch": 6, "lid": "N082f", "start": 920.26, "end": 935.4, "hold": {"start": 935.599, "dur": 8.0, "end": 943.599}, "kind": "steps", "data": {"title": "Case Step 2 · 180-Day Reset", "step_ts": [920.26, 926.48, 933.58], "steps": [{"text": "Benchmark fixes at 7.60% (vs 7.10%)", "tone": "teal"}, {"text": "50 bps × ₹150 Cr × 180 / 365", "tone": "gold"}, {"text": "Who pays whom, and how much?", "tone": "gold"}]}, "t0": 920.26, "t1": 943.8, "sents": [920.259, 926.479, 933.579]}, {"ch": 6, "lid": "N082g", "start": 943.8, "end": 950.4, "hold": null, "kind": "single_card", "data": {"title": "Step 2 · Answer", "card_title": "Counterparty → Coastal Bank", "body": ["₹36,98,630.14"], "tone": "teal"}, "t0": 943.8, "t1": 951.0, "sents": [943.799]}, {"ch": 6, "lid": "N082h", "start": 951.0, "end": 958.58, "hold": {"start": 958.849, "dur": 5.0, "end": 963.849}, "kind": "two_cards", "data": {"title": "Case Step 3 · Spread & Principal", "left": {"title": "Net Spread Locked?", "body": ["9.20% loan vs 7.10% swap"], "tone": "gold"}, "right": {"title": "₹150 Cr Principal?", "body": ["Does it change hands?"], "tone": "teal"}}, "t0": 951.0, "t1": 964.12, "sents": [950.999]}, {"ch": 6, "lid": "N082i", "start": 964.12, "end": 972.98, "hold": null, "kind": "two_cards", "data": {"title": "Step 3 · Answer", "left": {"title": "2.10% Spread", "body": ["9.20% − 7.10%"], "tone": "teal"}, "right": {"title": "No Principal Exchange", "body": ["Net interest only"], "tone": "teal"}}, "t0": 964.12, "t1": 973.58, "sents": [964.119, 969.199]}, {"ch": 6, "lid": "N083", "start": 973.58, "end": 978.1, "hold": null, "kind": "single_card", "data": {"title": "Meera's Desk · Rapid Fire", "card_title": "Two One-Line Calls", "body": ["Before the closing 5 exam questions"], "tone": "gold"}, "t0": 973.58, "t1": 978.72, "sents": [973.579]}, {"ch": 6, "lid": "N084", "start": 978.72, "end": 985.96, "hold": {"start": 986.169, "dur": 5.0, "end": 991.169}, "kind": "single_card", "data": {"title": "Desk Call 1 · Future Borrowing", "card_title": "6-Month Loan in 3 Months", "body": ["Fears rate hike", "Which tool & which side?"], "tone": "gold"}, "t0": 978.72, "t1": 991.38, "sents": [978.719, 984.479]}, {"ch": 6, "lid": "N085", "start": 991.38, "end": 997.62, "hold": null, "kind": "single_card", "data": {"title": "Call 1 · Answer", "card_title": "Buy a 3 × 9 FRA", "body": ["Buyer pays fixed", "Gains if rates rise"], "tone": "teal"}, "t0": 991.38, "t1": 998.32, "sents": [991.379]}, {"ch": 6, "lid": "N086", "start": 998.32, "end": 1005.92, "hold": {"start": 1006.129, "dur": 4.0, "end": 1010.129}, "kind": "choice_q", "data": {"title": "Desk Call 2 · Modified MIFOR", "q": "₹600 Cr NW firm wants Modified MIFOR for trading?", "opts": ["Allowed (Non-Retail)", "Not Allowed (Hedging Only)"]}, "t0": 998.32, "t1": 1010.34, "sents": [998.319]}, {"ch": 6, "lid": "N087", "start": 1010.34, "end": 1018.54, "hold": null, "kind": "single_card", "data": {"title": "Call 2 · Answer: NO", "card_title": "Hedging Only for Everyone", "body": ["MIBOR open for non-retail", "Modified MIFOR = hedging only"], "tone": "coral"}, "t0": 1010.34, "t1": 1019.0, "sents": [1010.919]}];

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
  root.C08b_CHAPTERS[6] = {
    t0: 875.02,
    t1: 1019.0,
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
