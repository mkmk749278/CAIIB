// CAIIB BFM C07 - Chapter 2
(function (root) {
  const SCREENS = [{"ch": 2, "lid": "N077", "start": 407.2, "end": 413.42, "hold": null, "kind": "single_card", "data": {"title": "Bond Desk Closed Out", "card_title": "Bank Still Not Safe Yet", "body": ["Next risk sits next door"], "tone": "dark"}, "t0": 407.2, "t1": 413.88, "sents": [407.2, 409.62]}, {"ch": 2, "lid": "N078", "start": 413.88, "end": 419.78, "hold": null, "kind": "single_card", "data": {"title": "4:30 PM · Forex Desk", "card_title": "Currency Trading Book", "body": ["Buys and sells foreign exchange"], "tone": "gold"}, "t0": 413.88, "t1": 420.26, "sents": [413.88]}, {"ch": 2, "lid": "N079", "start": 420.26, "end": 433.12, "hold": null, "kind": "steps", "data": {"title": "Overnight Open Position", "steps": [{"text": "Bought $2 million · unsold", "tone": "gold"}, {"text": "Long open position overnight", "tone": "coral"}], "step_ts": [420.26, 426.5]}, "t0": 420.26, "t1": 433.58, "sents": [420.26, 422.16]}, {"ch": 2, "lid": "N091", "start": 433.58, "end": 446.72, "hold": null, "kind": "steps", "data": {"title": "Forex Ceiling 1 · NOOPL", "steps": [{"text": "Net Overnight Open Position Limit", "tone": "gold"}, {"text": "RBI cap: ≤ 25% of total capital", "tone": "teal"}], "step_ts": [433.58, 440.92]}, "t0": 433.58, "t1": 447.02, "sents": [433.58, 438.52]}, {"ch": 2, "lid": "N094a", "start": 447.02, "end": 457.02, "hold": null, "kind": "steps", "data": {"title": "Multi-Currency Open Position", "steps": [{"text": "1. Convert each currency to ₹", "tone": "dark"}, {"text": "2. Sum all net longs · sum all net shorts", "tone": "gold"}, {"text": "3. Take the HIGHER of the two", "tone": "teal"}]}, "t0": 447.02, "t1": 457.44, "sents": [447.02]}, {"ch": 2, "lid": "N094b", "start": 457.44, "end": 472.3, "hold": null, "kind": "two_cards", "data": {"title": "NOOPL Rule & Capital (Dec 2026)", "left": {"title": "Never Do This", "body": ["Never subtract", "Never add both"], "tone": "coral", "strike": true}, "right": {"title": "Capital Charge", "body": ["9% on open position", "Same as RWA rule"], "tone": "teal"}}, "t0": 457.44, "t1": 472.76, "sents": [457.44, 461.32, 465.02]}, {"ch": 2, "lid": "N098", "start": 472.76, "end": 491.66, "hold": null, "kind": "steps", "data": {"title": "Forex Ceiling 2 · AGL (6× Capital)", "steps": [{"text": "Aggregate Gap Limit = 6× total capital", "tone": "gold"}, {"text": "Example: ₹1,000 cr capital", "tone": "dark"}, {"text": "NOOPL ≤ ₹250 cr · AGL ≤ ₹6,000 cr", "tone": "teal"}], "step_ts": [472.76, 483.4, 486.36]}, "t0": 472.76, "t1": 491.96, "sents": [472.76, 483.4]}, {"ch": 2, "lid": "N098a", "start": 491.96, "end": 502.88, "hold": null, "kind": "two_cards", "data": {"title": "Who Approves Forex Limits?", "left": {"title": "Board Fixes", "body": ["Inside RBI outer caps", "Informs RBI right away"], "tone": "teal"}, "right": {"title": "No Prior RBI OK", "body": ["Prior approval NOT needed"], "tone": "coral", "strike": true}}, "t0": 491.96, "t1": 503.18, "sents": [491.96, 494.56]}, {"ch": 2, "lid": "N102c", "start": 503.18, "end": 521.64, "hold": null, "kind": "steps", "data": {"title": "Advanced Systems · Bucket Limits", "steps": [{"text": "May replace AGL with PV01 + VaR limits", "tone": "gold"}, {"text": "PV01 = another name for BPV", "tone": "dark"}, {"text": "Dec 2026 exam: maturity-bucket case", "tone": "teal"}], "step_ts": [503.18, 508.35, 515.2]}, "t0": 503.18, "t1": 522.06, "sents": [503.18, 508.66, 515.2]}, {"ch": 2, "lid": "N102d", "start": 522.06, "end": 538.64, "hold": {"start": 539.01, "dur": 10.0, "end": 549.01}, "kind": "steps", "data": {"title": "Worked Gap Case · Pause & Compute", "steps": [{"text": "Month 1: In $30m · Out $22m → Gap ?", "tone": "gold"}, {"text": "Month 2: In $15m · Out $25m → Gap ?", "tone": "teal"}], "step_ts": [522.06, 531.46]}, "t0": 522.06, "t1": 549.38, "sents": [523.86, 526.76, 531.46, 536.28]}, {"ch": 2, "lid": "N102e", "start": 549.38, "end": 558.78, "hold": null, "kind": "steps", "data": {"title": "Monthly Gaps · Formula", "steps": [{"text": "Month 1: $30m − $22m = +$8 million", "tone": "teal"}, {"text": "Month 2: $15m − $25m = −$10 million", "tone": "coral"}, {"text": "Gap = Inflow − Outflow", "tone": "gold"}]}, "t0": 549.38, "t1": 559.46, "sents": [549.38, 553.7]}, {"ch": 2, "lid": "N102f", "start": 559.46, "end": 567.36, "hold": {"start": 567.61, "dur": 5.0, "end": 572.61}, "kind": "single_card", "data": {"title": "Individual Gap Limit (IGL) · Pause", "card_title": "Board IGL = $9m per Month", "body": ["Month 1: +$8m · Month 2: −$10m", "Which month breaks IGL?"], "tone": "gold"}, "t0": 559.46, "t1": 572.86, "sents": [559.46, 563.18, 566.16]}, {"ch": 2, "lid": "N102g", "start": 572.86, "end": 578.54, "hold": null, "kind": "single_card", "data": {"title": "IGL Breach · Month 2", "card_title": "|−$10m| > $9m Limit", "body": ["Sign ignored · Magnitude breaches"], "tone": "coral"}, "t0": 572.86, "t1": 578.9, "sents": [574.08]}, {"ch": 2, "lid": "N102h", "start": 578.9, "end": 592.8, "hold": null, "kind": "steps", "data": {"title": "Aggregate Gap Across Months", "steps": [{"text": "Check bank policy stated in question", "tone": "dark"}, {"text": "Ignoring signs: $8m + $10m = $18m", "tone": "teal"}], "step_ts": [578.9, 587.76]}, "t0": 578.9, "t1": 593.46, "sents": [578.9, 582.64, 587.76]}, {"ch": 2, "lid": "N102a", "start": 593.46, "end": 601.46, "hold": null, "kind": "two_cards", "data": {"title": "Dealer Sub-Limits", "left": {"title": "Overnight Share", "body": ["Slice of bank NOOPL"], "tone": "dark"}, "right": {"title": "Daylight Limit", "body": ["Intraday working cap"], "tone": "gold"}}, "t0": 593.46, "t1": 601.94, "sents": [593.46, 596.96]}, {"ch": 2, "lid": "N105", "start": 601.94, "end": 605.86, "hold": {"start": 606.06, "dur": 4.0, "end": 610.06}, "kind": "single_card", "data": {"title": "Pause & Choose", "card_title": "Which Limit Should Be Larger?", "body": ["Daylight limit  vs  Overnight limit"], "tone": "gold"}, "t0": 601.94, "t1": 610.26, "sents": [601.94]}, {"ch": 2, "lid": "N106", "start": 610.26, "end": 618.54, "hold": null, "kind": "two_cards", "data": {"title": "Daylight > Overnight", "left": {"title": "Daylight (Larger)", "body": ["Dealer at screen", "Can close in minutes"], "tone": "teal"}, "right": {"title": "Overnight (Smaller)", "body": ["No one at screen", "Markets move asleep"], "tone": "coral"}}, "t0": 610.26, "t1": 619.04, "sents": [611.94, 616.88]}, {"ch": 2, "lid": "N106a", "start": 619.04, "end": 630.7, "hold": null, "kind": "single_card", "data": {"title": "Exam Signal · Dec 2025", "card_title": "Daylight Limit ≠ Loss Cap", "body": ["Big intraday limit still builds loss", "Stop-loss is what cuts it off"], "tone": "gold"}, "t0": 619.04, "t1": 631.0, "sents": [619.04, 624.46]}];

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
  root.C07_CHAPTERS[2] = {
    t0: 407.2,
    t1: 631.0,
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
