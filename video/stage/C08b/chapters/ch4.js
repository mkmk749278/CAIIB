// CAIIB BFM C08b - Chapter 4
(function (root) {
  const SCREENS = [{"ch": 4, "lid": "N044", "start": 460.16, "end": 468.44, "hold": {"start": 468.91, "dur": 4.0, "end": 472.91}, "kind": "choice_q", "data": {"title": "Warm-Up · Benchmarks", "q": "Who publishes Indian rupee swap benchmarks?", "opts": ["FBIL", "CCIL"]}, "t0": 460.16, "t1": 473.38, "sents": [460.16, 463.44]}, {"ch": 4, "lid": "N045", "start": 473.38, "end": 477.76, "hold": null, "kind": "single_card", "data": {"title": "FBIL · Back to South Bank", "card_title": "Solving Meera's Dilemma", "body": ["Fixed loans vs floating deposits"], "tone": "teal"}, "t0": 473.38, "t1": 478.4, "sents": [474.74]}, {"ch": 4, "lid": "N046", "start": 478.4, "end": 488.7, "hold": null, "kind": "single_card", "data": {"title": "Meera's Balance Sheet", "card_title": "Negative Repricing Gap", "body": ["Short bucket: RSL > RSA", "Floating deposits > fixed loans"], "tone": "coral"}, "t0": 478.4, "t1": 489.1, "sents": [478.4, 481.44]}, {"ch": 4, "lid": "N047", "start": 489.1, "end": 496.4, "hold": null, "kind": "single_card", "data": {"title": "When RBI Raises Rates", "card_title": "NII Gets Squeezed", "body": ["Deposit cost jumps", "Home-loan income stays flat"], "tone": "coral"}, "t0": 489.1, "t1": 496.72, "sents": [489.1]}, {"ch": 4, "lid": "N048", "start": 496.72, "end": 502.14, "hold": null, "kind": "single_card", "data": {"title": "Testing the Wrong Guess", "card_title": "Receive Fixed?", "body": ["Sounds safe when rates rise — test it"], "tone": "dark"}, "t0": 496.72, "t1": 502.52, "sents": [496.72]}, {"ch": 4, "lid": "N049", "start": 502.52, "end": 510.38, "hold": null, "kind": "single_card", "data": {"title": "Why Receive Fixed Fails", "card_title": "Doubles Her Pain", "body": ["Pays floating on swap", "+ floating on deposits"], "tone": "coral"}, "t0": 502.52, "t1": 510.84, "sents": [502.52, 509.16]}, {"ch": 4, "lid": "N050", "start": 510.84, "end": 519.3, "hold": null, "kind": "single_card", "data": {"title": "Meera's Right Side", "card_title": "Pay Fixed · Receive Floating", "body": ["Floating inflow offsets deposit cost", "Locks her spread"], "tone": "teal"}, "t0": 510.84, "t1": 519.82, "sents": [510.84, 514.08]}, {"ch": 4, "lid": "N051", "start": 519.82, "end": 525.04, "hold": null, "kind": "single_card", "data": {"title": "Universal Decision Rule", "card_title": "Position × Rate View", "body": ["Gives your swap side every time"], "tone": "gold"}, "t0": 519.82, "t1": 525.48, "sents": [519.82]}, {"ch": 4, "lid": "N052", "start": 525.48, "end": 533.8, "hold": null, "kind": "single_card", "data": {"title": "If Rising Rates Hurt You", "card_title": "Pay Fixed · Receive Floating", "body": ["Floating liability · Negative gap", "Fixed-rate bond book"], "tone": "gold"}, "t0": 525.48, "t1": 534.22, "sents": [525.48]}, {"ch": 4, "lid": "N053", "start": 534.22, "end": 543.86, "hold": null, "kind": "two_cards", "data": {"title": "Hedging a Fixed-Rate Bond Book", "left": {"title": "Swap Hedge", "body": ["Pay fixed in IRS"], "tone": "gold"}, "right": {"title": "Futures Hedge", "body": ["Short (sell) IRF"], "tone": "teal"}}, "t0": 534.22, "t1": 544.24, "sents": [534.22]}, {"ch": 4, "lid": "N054", "start": 544.24, "end": 553.84, "hold": null, "kind": "single_card", "data": {"title": "If Falling Rates Hurt You", "card_title": "Receive Fixed · Pay Floating", "body": ["Floating asset · Positive gap", "Fixed liability"], "tone": "teal"}, "t0": 544.24, "t1": 554.42, "sents": [544.24]}, {"ch": 4, "lid": "N056", "start": 554.42, "end": 563.06, "hold": null, "kind": "two_cards", "data": {"title": "Match Tool to the Gap", "left": {"title": "Multi-Period Gap", "body": ["Use IRS"], "tone": "gold"}, "right": {"title": "Single Future Gap", "body": ["Use FRA or IRF"], "tone": "teal"}}, "t0": 554.42, "t1": 563.4, "sents": [554.42]}, {"ch": 4, "lid": "N057", "start": 563.4, "end": 571.8, "hold": null, "kind": "single_card", "data": {"title": "Foreign-Currency Mismatch", "card_title": "Currency Swap", "body": ["Top Management policy", "≤ underlying value & maturity"], "tone": "gold"}, "t0": 563.4, "t1": 572.4, "sents": [563.4]}, {"ch": 4, "lid": "N058", "start": 572.4, "end": 582.72, "hold": {"start": 582.98, "dur": 4.0, "end": 586.98}, "kind": "choice_q", "data": {"title": "ALM Check 1 · Rate Cuts Expected", "q": "Floating loans + fixed deposits. Swap side?", "opts": ["Pay Fixed", "Receive Fixed"]}, "t0": 572.4, "t1": 587.24, "sents": [572.4, 574.92, 580.78]}, {"ch": 4, "lid": "N059", "start": 587.24, "end": 597.68, "hold": {"start": 597.96, "dur": 4.0, "end": 601.96}, "kind": "choice_q", "data": {"title": "ALM Check 2 · Bond Hedge", "prev_ans": "✓ Receive fixed, pay floating", "q": "Hedge bonds vs rising yields via IRF?", "opts": ["Buy IRF", "Sell (Short) IRF"]}, "t0": 587.24, "t1": 602.24, "sents": [587.24, 591.38]}, {"ch": 4, "lid": "N060", "start": 602.24, "end": 606.76, "hold": null, "kind": "single_card", "data": {"title": "Answer · Short IRF", "card_title": "Sell (Short) the IRF", "body": ["Gains when bond prices fall"], "tone": "teal"}, "t0": 602.24, "t1": 607.48, "sents": [602.24]}, {"ch": 4, "lid": "N060a", "start": 607.48, "end": 612.02, "hold": null, "kind": "two_cards", "data": {"title": "Memory Hook · Swap Side", "left": {"title": "Fear Rising Rates", "body": ["Pay Fixed"], "tone": "gold"}, "right": {"title": "Fear Falling Rates", "body": ["Receive Fixed"], "tone": "teal"}}, "t0": 607.48, "t1": 612.74, "sents": [607.48, 609.88]}];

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
  root.C08b_CHAPTERS[4] = {
    t0: 460.16,
    t1: 612.74,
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
