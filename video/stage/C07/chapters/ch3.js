// CAIIB BFM C07 - Chapter 3
(function (root) {
  const SCREENS = [{"ch": 3, "lid": "N108", "start": 631.0, "end": 636.84, "hold": null, "kind": "single_card", "data": {"title": "End of Day · Forex Desk", "card_title": "Dollars Sold Down", "body": ["Inside overnight share by close"], "tone": "teal"}, "t0": 631.0, "t1": 637.5, "sents": [631.004]}, {"ch": 3, "lid": "N108a", "start": 637.5, "end": 644.34, "hold": null, "kind": "single_card", "data": {"title": "5:00 PM Alert", "card_title": "Counterparty Bank in Trouble", "body": ["New risk reaches Mid-Office"], "tone": "coral"}, "t0": 637.5, "t1": 644.94, "sents": [637.504]}, {"ch": 3, "lid": "N109", "start": 644.94, "end": 653.0, "hold": null, "kind": "single_card", "data": {"title": "Third Danger · Credit Risk", "card_title": "Other Side Fails to Pay", "body": ["Not price moves — default risk"], "tone": "coral"}, "t0": 644.94, "t1": 653.44, "sents": [644.944, 647.464, 651.284]}, {"ch": 3, "lid": "N110", "start": 653.44, "end": 656.64, "hold": null, "kind": "single_card", "data": {"title": "Key Term", "card_title": "Counterparty", "body": ["The bank on the other side of a deal"], "tone": "gold"}, "t0": 653.44, "t1": 656.64, "sents": [653.444]}, {"ch": 3, "lid": "N111", "start": 656.64, "end": 662.96, "hold": null, "kind": "single_card", "data": {"title": "The Contracted Deal", "card_title": "Buy $1 Million @ ₹85", "body": ["Agreed last week with troubled bank"], "tone": "gold"}, "t0": 656.64, "t1": 663.42, "sents": [656.644]}, {"ch": 3, "lid": "N112", "start": 663.42, "end": 667.14, "hold": null, "kind": "single_card", "data": {"title": "Settlement Timeline", "card_title": "Settlement Day = 1 Month Away", "body": ["Both sides exchange cash then"], "tone": "dark"}, "t0": 663.42, "t1": 667.72, "sents": [663.424]}, {"ch": 3, "lid": "N113", "start": 667.72, "end": 674.58, "hold": null, "kind": "two_cards", "data": {"title": "Two Very Different Failure Moments", "left": {"title": "Before Settlement", "body": ["Pre-settlement risk"], "tone": "gold"}, "right": {"title": "On Settlement Day", "body": ["Settlement risk"], "tone": "coral"}}, "t0": 667.72, "t1": 675.16, "sents": [667.724, 673.244]}, {"ch": 3, "lid": "N114", "start": 675.16, "end": 682.8, "hold": null, "kind": "single_card", "data": {"title": "Moment 1 · Pre-Settlement Risk", "card_title": "Fails Before Settlement Day", "body": ["Nobody has paid anything yet"], "tone": "gold"}, "t0": 675.16, "t1": 683.22, "sents": [675.164, 680.604]}, {"ch": 3, "lid": "N115", "start": 683.22, "end": 685.22, "hold": null, "kind": "single_card", "data": {"title": "Cash Paid So Far", "card_title": "₹0 Paid Out Yet", "body": ["Principal is still safe"], "tone": "teal"}, "t0": 683.22, "t1": 685.72, "sents": [683.224]}, {"ch": 3, "lid": "N116", "start": 685.72, "end": 691.4, "hold": null, "kind": "single_card", "data": {"title": "Replacing the Deal", "card_title": "New Market Rate = ₹86", "body": ["Must buy $1m from another bank"], "tone": "gold"}, "t0": 685.72, "t1": 691.94, "sents": [685.724, 689.664]}, {"ch": 3, "lid": "N117", "start": 691.94, "end": 697.58, "hold": null, "kind": "single_card", "data": {"title": "Extra Cost Paid", "card_title": "+₹1 × $1m = ₹10 Lakh", "body": ["Only the rate difference is lost"], "tone": "coral"}, "t0": 691.94, "t1": 697.98, "sents": [691.944, 694.404]}, {"ch": 3, "lid": "N118", "start": 697.98, "end": 704.92, "hold": null, "kind": "single_card", "data": {"title": "Pre-Settlement Loss", "card_title": "Replacement Cost = ₹10 Lakh", "body": ["Loss = extra cost to replace deal"], "tone": "teal"}, "t0": 697.98, "t1": 705.48, "sents": [697.984, 702.384]}, {"ch": 3, "lid": "N119", "start": 705.48, "end": 708.86, "hold": {"start": 709.034, "dur": 4.0, "end": 713.034}, "kind": "single_card", "data": {"title": "Pause & Think", "card_title": "What If Rate Fell to ₹84?", "body": ["Contract ₹85 · Market now ₹84", "What is the credit loss?"], "tone": "gold"}, "t0": 705.48, "t1": 713.2, "sents": [705.484]}, {"ch": 3, "lid": "N119a", "start": 713.2, "end": 717.16, "hold": null, "kind": "single_card", "data": {"title": "Favourable Move · Zero Credit Loss", "card_title": "Credit Loss = ₹0", "body": ["Replacing costs less than ₹85"], "tone": "teal"}, "t0": 713.2, "t1": 717.88, "sents": [713.204]}, {"ch": 3, "lid": "N120", "start": 717.88, "end": 725.88, "hold": null, "kind": "single_card", "data": {"title": "Moment 2 · Settlement Day", "card_title": "$1m × ₹85 = ₹8.50 Crore", "body": ["Full principal changes hands"], "tone": "coral"}, "t0": 717.88, "t1": 726.4, "sents": [717.884, 721.644]}, {"ch": 3, "lid": "N121", "start": 726.4, "end": 731.54, "hold": null, "kind": "single_card", "data": {"title": "Settlement Risk", "card_title": "Rupees Paid · Dollars Never Arrive", "body": ["One-way payment trapped"], "tone": "coral"}, "t0": 726.4, "t1": 732.0, "sents": [726.404, 729.604]}, {"ch": 3, "lid": "N122", "start": 732.0, "end": 736.06, "hold": null, "kind": "single_card", "data": {"title": "Full Principal Loss", "card_title": "Loss = Whole ₹8.50 Crore", "body": ["Entire amount paid is at risk"], "tone": "coral"}, "t0": 732.0, "t1": 736.7, "sents": [732.004]}, {"ch": 3, "lid": "N123", "start": 736.7, "end": 744.5, "hold": null, "kind": "two_cards", "data": {"title": "Same $1m Deal · Two Losses", "left": {"title": "Pre-Settlement", "body": ["₹10 Lakh", "(Replacement cost)"], "tone": "gold"}, "right": {"title": "Settlement Day", "body": ["₹8.50 Crore", "(Full principal)"], "tone": "coral"}}, "t0": 736.7, "t1": 745.06, "sents": [736.704, 739.404]}, {"ch": 3, "lid": "N124", "start": 745.06, "end": 775.76, "hold": null, "kind": "steps", "data": {"title": "Herstatt Risk · CLS & CCIL", "steps": [{"text": "Herstatt (1974): time-zone gap", "tone": "coral"}, {"text": "Forex: CLS · PvP", "tone": "gold"}, {"text": "Bonds: CCIL · DvP", "tone": "teal"}, {"text": "I: Gross · II: G/N · III: Net", "tone": "dark"}], "step_ts": [745.06, 759.96, 763.92, 769.52]}, "t0": 745.06, "t1": 776.26, "sents": [745.064, 748.304, 752.884, 759.964, 763.924, 769.524, 771.884, 774.484]}, {"ch": 3, "lid": "N130", "start": 776.26, "end": 779.6, "hold": {"start": 779.884, "dur": 4.0, "end": 783.884}, "kind": "single_card", "data": {"title": "Pause & Recall", "card_title": "How to Keep One Failure Small?", "body": ["Which control limits counterparty exposure?"], "tone": "gold"}, "t0": 776.26, "t1": 784.16, "sents": [776.264]}, {"ch": 3, "lid": "N131", "start": 784.16, "end": 788.72, "hold": null, "kind": "single_card", "data": {"title": "Counterparty Limits", "card_title": "Cap per Counterparty", "body": ["Limits live business with any one bank"], "tone": "teal"}, "t0": 784.16, "t1": 789.08, "sents": [784.164]}, {"ch": 3, "lid": "N132", "start": 789.08, "end": 794.42, "hold": null, "kind": "two_cards", "data": {"title": "Match the Limit to the Risk", "left": {"title": "Desk Limits", "body": ["Guard Market Risk"], "tone": "gold"}, "right": {"title": "Counterparty Limits", "body": ["Guard Credit Risk"], "tone": "teal"}}, "t0": 789.08, "t1": 794.42, "sents": [789.084]}];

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
  root.C07_CHAPTERS[3] = {
    t0: 631.0,
    t1: 794.42,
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
