// CAIIB BFM B06 - Chapter 2
(function (root) {
  const SCREENS = [{"ch": 2, "lid": "N026", "start": 556.88, "end": 586.06, "hold": null, "kind": "steps", "data": {"title": "Regulatory Retail · 75% (4 Tests)", "steps": [{"text": "Weight 75% · must pass all 4 tests", "tone": "gold"}, {"text": "1. Individual or small firm < ₹50 cr", "tone": "dark"}, {"text": "2. Ordinary product (TL, OD, lease)", "tone": "dark"}, {"text": "3. Granularity ≤ 0.2% of retail book", "tone": "gold"}, {"text": "4. Max exposure ≤ ₹7.5 crore", "tone": "teal"}], "step_ts": [558.9, 564.02, 570.92, 576.08, 581.68]}, "t0": 556.88, "t1": 586.06, "sents": [556.88, 560.8, 564.02, 570.92, 576.08, 581.68]}, {"ch": 2, "lid": "N027", "start": 586.06, "end": 612.78, "hold": null, "kind": "two_cards", "data": {"title": "Consumer Credit Hike (Nov 2023)", "left": {"title": "Hiked Weights", "body": ["Personal loans: 125%", "Credit cards: 150%"], "tone": "coral"}, "right": {"title": "Outside Hike", "body": ["Housing · Education · Vehicle", "Gold PL: uncovered slice"], "tone": "teal"}}, "t0": 586.06, "t1": 613.32, "sents": [586.06, 588.38, 599.04, 604.36]}, {"ch": 2, "lid": "N028", "start": 613.32, "end": 624.74, "hold": null, "kind": "two_cards", "data": {"title": "Individual Housing Loans", "left": {"title": "Driver 1", "body": ["Size of the loan"], "tone": "gold"}, "right": {"title": "Driver 2", "body": ["LTV = Loan ÷ Property Value"], "tone": "teal"}}, "t0": 613.32, "t1": 625.2, "sents": [613.32, 615.96]}, {"ch": 2, "lid": "N029", "start": 625.2, "end": 648.18, "hold": null, "kind": "table", "data": {"title": "Housing Loans · Size & LTV", "headers": ["Loan Size", "LTV Ratio", "Weight"], "rows": [["Up to ₹30 lakh", "≤ 80%", "35%"], ["Up to ₹30 lakh", ">80–90%", "50%"], ["₹30 – ₹75 lakh", "≤ 80%", "35%"], ["Above ₹75 lakh", "≤ 75%", "50%"]], "footer": "Fresh loans follow Size + LTV"}, "t0": 625.2, "t1": 648.52, "sents": [625.2, 627.28, 635.14, 642.08]}, {"ch": 2, "lid": "N029a", "start": 648.52, "end": 667.78, "hold": null, "kind": "two_cards", "data": {"title": "Housing Loans · Date Rule", "left": {"title": "Oct 2020 – Mar 2023", "body": ["35% or 50% by LTV only", "Keep old weight"], "tone": "teal"}, "right": {"title": "Sanctioned Today", "body": ["Follow Size + LTV table"], "tone": "gold"}}, "t0": 648.52, "t1": 668.32, "sents": [648.521, 651.001, 657.321, 663.621]}, {"ch": 2, "lid": "N030", "start": 668.32, "end": 677.58, "hold": {"start": 677.881, "dur": 10.0, "end": 687.881}, "kind": "single_card", "data": {"title": "Calculator Practice · Housing", "card_title": "₹60 lakh Loan · 78% LTV", "body": ["Find Risk Weight", "Find Credit RWA"], "tone": "dark"}, "t0": 668.32, "t1": 688.18, "sents": [669.601, 673.741]}, {"ch": 2, "lid": "N031", "start": 688.18, "end": 701.58, "hold": null, "kind": "steps", "data": {"keys": {"t": 696.6, "k": ["60", "×", "0.35", "=", "21"]}, "title": "Worked Answer · Housing Loan", "steps": [{"text": "₹60 lakh band (₹30–75L) · 78% ≤ 80%", "tone": "dark"}, {"text": "Risk Weight = 35%", "tone": "gold"}, {"text": "RWA = 60 × 0.35 = ₹21 lakh", "tone": "teal"}]}, "t0": 688.18, "t1": 702.56, "sents": [688.181, 696.561]}, {"ch": 2, "lid": "N032", "start": 702.56, "end": 734.12, "hold": null, "kind": "steps", "data": {"title": "Commercial Real Estate (CRE)", "steps": [{"text": "CRE (rent / resale profit) → 100%", "tone": "gold"}, {"text": "CRE-RH (residential projects) → 75%", "tone": "teal"}, {"text": "3rd house onward → treated as CRE (100%)", "tone": "gold"}, {"text": "REITs (since Oct 2026) → CRE at 100%", "tone": "coral"}], "step_ts": [702.56, 712.78, 717.58, 722.54]}, "t0": 702.56, "t1": 734.12, "sents": [702.561, 704.701, 712.781, 717.581, 722.541, 728.581]}, {"ch": 2, "lid": "N033", "start": 734.12, "end": 761.32, "hold": null, "kind": "table", "data": {"title": "Unsecured NPAs · Net of Provisions", "headers": ["Specific Provision", "Risk Weight"], "rows": [["Below 20%", "150%"], ["20% to < 50%", "100%"], ["50% and above", "50%"]], "footer": "Applied to net balance after provision"}, "t0": 734.12, "t1": 761.32, "sents": [734.121, 739.881, 749.741, 754.721, 758.101]}, {"ch": 2, "lid": "N034", "start": 761.32, "end": 776.14, "hold": null, "kind": "single_card", "data": {"title": "Why NPA Weight Drops", "card_title": "Expected Loss Already Absorbed", "body": ["Provision covers expected loss", "Net balance carries smaller risk"], "tone": "teal"}, "t0": 761.32, "t1": 776.72, "sents": [761.321, 766.541]}, {"ch": 2, "lid": "N035", "start": 776.72, "end": 797.68, "hold": null, "kind": "steps", "data": {"title": "Worked Example · Unsecured NPA", "steps": [{"text": "NPA ₹10 cr · Provision ₹3 cr = 30%", "tone": "dark"}, {"text": "30% ≥ 20% → Risk Weight = 100%", "tone": "gold"}, {"text": "Net ₹7 cr × 100% = ₹7 crore RWA", "tone": "teal"}], "step_ts": [776.72, 782.42, 788.58]}, "t0": 776.72, "t1": 797.68, "sents": [778.361, 782.421, 788.581]}, {"ch": 2, "lid": "N035a", "start": 797.68, "end": 808.54, "hold": null, "kind": "table", "data": {"title": "Housing NPAs · Gentler Weights", "headers": ["Specific Provision", "Risk Weight"], "rows": [["Below 20%", "100%"], ["20% to < 50%", "75%"], ["50% and above", "50%"]], "footer": "House still stands behind the loan"}, "t0": 797.68, "t1": 809.26, "sents": [797.681, 801.861]}, {"ch": 2, "lid": "N036", "start": 809.26, "end": 838.6, "hold": null, "kind": "table", "data": {"title": "Four Smaller Lines", "headers": ["Asset", "Weight"], "rows": [["AIFs", "150%"], ["Capital market", "125%"], ["Staff loans", "20% / 75%"], ["Other assets", "100%"]], "footer": "CME: 125% or higher rating"}, "t0": 809.26, "t1": 838.6, "sents": [809.261, 812.121, 817.321, 827.961, 835.541]}, {"ch": 2, "lid": "N037", "start": 838.6, "end": 845.86, "hold": {"start": 846.171, "dur": 4.0, "end": 850.171}, "kind": "choice_q", "data": {"title": "Quick Check · 1 of 2", "q": "Unsecured NPA · 55% provided.", "opts": ["100%", "50%"]}, "t0": 838.6, "t1": 850.48, "sents": [840.341]}, {"ch": 2, "lid": "N038", "start": 850.48, "end": 862.84, "hold": {"start": 863.351, "dur": 5.0, "end": 868.351}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "prev_ans": "1: 50% (provisions crossed 50%)", "q": "₹2 cr WC loan · ₹12 cr shop turnover.", "opts": ["75%", "100%"]}, "t0": 850.48, "t1": 868.86, "sents": [850.481, 854.141]}, {"ch": 2, "lid": "N039", "start": 868.86, "end": 888.44, "hold": {"start": 888.661, "dur": 1.0, "end": 889.661}, "kind": "single_card", "data": {"title": "Answer & Recap · Loan Types", "card_title": "75% (Regulatory Retail)", "body": ["Retail 75% → Personal 125% → Cards 150%", "NPA weight drops as provisions rise"], "tone": "teal"}, "t0": 868.86, "t1": 889.88, "sents": [868.861, 877.481, 885.506]}];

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
  root.B06_CHAPTERS[2] = {
    t0: 556.88,
    t1: 889.88,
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
