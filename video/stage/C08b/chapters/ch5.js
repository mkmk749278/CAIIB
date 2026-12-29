// CAIIB BFM C08b - Chapter 5
(function (root) {
  const SCREENS = [{"ch": 5, "lid": "N061", "start": 612.74, "end": 620.16, "hold": {"start": 620.36, "dur": 4.0, "end": 624.36}, "kind": "choice_q", "data": {"title": "Bridge Check · Rupee Gap", "q": "Which closes a multi-period rupee repricing gap?", "opts": ["FRA", "Interest Rate Swap"]}, "t0": 612.74, "t1": 624.56, "sents": [614.06]}, {"ch": 5, "lid": "N062", "start": 624.56, "end": 632.48, "hold": null, "kind": "single_card", "data": {"title": "IRS · Now Marina Motors", "card_title": "5-Year USD Loan · INR Earnings", "body": ["Needs a Currency Swap"], "tone": "gold"}, "t0": 624.56, "t1": 632.82, "sents": [624.56, 626.28]}, {"ch": 5, "lid": "N063", "start": 632.82, "end": 642.16, "hold": null, "kind": "single_card", "data": {"title": "Currency Swap · Definition", "card_title": "Two Currencies · Pre-Agreed Rate", "body": ["Exchanges interest, principal,", "or both (OTC)"], "tone": "gold"}, "t0": 632.82, "t1": 642.46, "sents": [632.82]}, {"ch": 5, "lid": "N064", "start": 642.46, "end": 651.7, "hold": null, "kind": "two_cards", "data": {"title": "Principal Exchange Contrast", "left": {"title": "IRS", "body": ["Never exchanges principal"], "tone": "dark"}, "right": {"title": "Full Currency Swap", "body": ["Exchanges at start", "& at maturity"], "tone": "teal"}}, "t0": 642.46, "t1": 651.7, "sents": [642.46]}, {"ch": 5, "lid": "N065", "start": 651.7, "end": 660.36, "hold": null, "kind": "three_cards", "data": {"title": "RBI's Three Currency-Swap Types", "footer": "Pick by risk exposed", "items": [{"title": "POS", "body": ["Principal only"], "tone": "gold"}, {"title": "COS", "body": ["Coupons only"], "tone": "teal"}, {"title": "Full CCS", "body": ["Both swapped"], "tone": "gold"}]}, "t0": 651.7, "t1": 660.36, "sents": [651.7, 655.92]}, {"ch": 5, "lid": "N066", "start": 660.36, "end": 670.0, "hold": null, "kind": "single_card", "data": {"title": "Type 1 · Principal-Only Swap", "card_title": "POS", "body": ["Swaps final principal only", "Coupon FX risk stays open"], "tone": "gold"}, "t0": 660.36, "t1": 670.58, "sents": [660.36, 663.5]}, {"ch": 5, "lid": "N067", "start": 670.58, "end": 680.18, "hold": null, "kind": "single_card", "data": {"title": "Type 2 · Coupon-Only Swap", "card_title": "COS", "body": ["Swaps periodic interest only", "Principal FX risk stays open"], "tone": "teal"}, "t0": 670.58, "t1": 680.58, "sents": [670.58, 672.98]}, {"ch": 5, "lid": "N068", "start": 680.58, "end": 687.54, "hold": null, "kind": "single_card", "data": {"title": "Type 3 · Full Cross-Currency Swap", "card_title": "Principal + Interest", "body": ["Removes both FX & rate risk"], "tone": "gold"}, "t0": 680.58, "t1": 688.02, "sents": [680.58]}, {"ch": 5, "lid": "N069", "start": 688.02, "end": 700.2, "hold": null, "kind": "steps", "data": {"title": "Two RBI Guardrails", "step_ts": [688.02, 694.56], "steps": [{"text": "Retail INR→FX loan swap needs natural hedge", "tone": "gold"}, {"text": "Banks cannot swap Tier 1/2 INR bonds to floating FX", "tone": "coral"}]}, "t0": 688.02, "t1": 700.8, "sents": [688.019, 694.559]}, {"ch": 5, "lid": "N071", "start": 700.8, "end": 710.78, "hold": null, "kind": "table", "data": {"title": "Five Swap Types", "headers": ["Swap", "Feature"], "rows": [["IRS", "Fixed / floating"], ["Currency", "2 currencies"], ["Basis", "Float / float"], ["Zero-Coupon", "Maturity lump"], ["Equity", "Equity / rate"]]}, "t0": 700.8, "t1": 711.56, "sents": [700.799]}, {"ch": 5, "lid": "N072a", "start": 711.56, "end": 723.84, "hold": null, "kind": "steps", "data": {"title": "Dec 2026 Exam · FX Swap Legs", "step_ts": [711.56, 716.56, 719.74], "steps": [{"text": "Two legs in every FX swap", "tone": "gold"}, {"text": "Near leg (1st): settles now", "tone": "teal"}, {"text": "Far leg (2nd): reverses on fixed date", "tone": "gold"}]}, "t0": 711.56, "t1": 724.38, "sents": [711.559, 716.559]}, {"ch": 5, "lid": "N072b", "start": 724.38, "end": 739.16, "hold": null, "kind": "steps", "data": {"title": "Naming · Follow USD First", "step_ts": [724.38, 729.5, 735.16], "steps": [{"text": "Name by USD first leg", "tone": "gold"}, {"text": "Sell-Buy: sell $ now, buy later", "tone": "teal"}, {"text": "Buy-Sell: buy $ now, sell later", "tone": "dark"}]}, "t0": 724.38, "t1": 739.16, "sents": [724.379, 727.559, 735.159]}, {"ch": 5, "lid": "N072", "start": 739.16, "end": 748.8, "hold": null, "kind": "single_card", "data": {"title": "Sum 3 · FX Swap Funding", "card_title": "Principal Only · Near & Far", "body": ["Sell $ today · Buy $ forward"], "tone": "gold"}, "t0": 739.16, "t1": 748.8, "sents": [739.159]}, {"ch": 5, "lid": "N073", "start": 748.8, "end": 756.22, "hold": null, "kind": "single_card", "data": {"title": "Sum 3 · Setup", "card_title": "$1M @ 4.50% · 90 Days", "body": ["Borrowed abroad · Needs INR"], "tone": "gold"}, "t0": 748.8, "t1": 756.8, "sents": [748.799]}, {"ch": 5, "lid": "N074", "start": 756.8, "end": 764.34, "hold": null, "kind": "two_cards", "data": {"title": "Sum 3 · Spot & Forward", "left": {"title": "Sell Spot @ 85.00", "body": ["Raises ₹8.50 Cr"], "tone": "gold"}, "right": {"title": "Buy Forward @ 85.45", "body": ["90-day reversal"], "tone": "teal"}}, "t0": 756.8, "t1": 764.74, "sents": [756.799]}, {"ch": 5, "lid": "N075", "start": 764.74, "end": 773.72, "hold": null, "kind": "single_card", "data": {"title": "Day 90 Dollar Obligation", "card_title": "$1M × 4.50% × 90 / 365", "body": ["Principal + foreign interest owed"], "tone": "gold"}, "t0": 764.74, "t1": 774.44, "sents": [764.739]}, {"ch": 5, "lid": "N076", "start": 774.44, "end": 787.66, "hold": {"start": 787.869, "dur": 10.0, "end": 797.869}, "kind": "steps", "data": {"title": "Compute Rupee Outflow", "step_ts": [774.44, 778.14, 784.52], "steps": [{"text": "USD interest = $11,096", "tone": "teal"}, {"text": "Buy $1,011,096 forward @ ₹85.45", "tone": "gold"}, {"text": "Pause: key in INR outflow", "tone": "gold"}]}, "t0": 774.44, "t1": 798.08, "sents": [774.439, 784.519]}, {"ch": 5, "lid": "N077", "start": 798.08, "end": 808.92, "hold": null, "kind": "steps", "data": {"title": "Rupee Cost for 90 Days", "steps": [{"text": "Outflow ≈ ₹8,63,98,000", "tone": "gold"}, {"text": "Raised = ₹8,50,00,000", "tone": "dark"}, {"text": "90-day INR cost ≈ ₹13,98,000", "tone": "teal"}]}, "t0": 798.08, "t1": 809.56, "sents": [798.079, 802.919]}, {"ch": 5, "lid": "N078", "start": 809.56, "end": 817.91, "hold": {"start": 818.109, "dur": 8.0, "end": 826.109}, "kind": "single_card", "data": {"title": "Annualise the Rupee Cost", "card_title": "(₹13.98L ÷ ₹8.50 Cr) × (365 / 90) × 100", "body": ["Compute effective INR % p.a."], "tone": "gold"}, "t0": 809.56, "t1": 826.3, "sents": [809.559]}, {"ch": 5, "lid": "N079", "start": 826.3, "end": 828.8, "hold": null, "kind": "single_card", "data": {"title": "Effective Rupee Cost", "card_title": "≈ 6.67% p.a.", "body": ["All-in annualised INR funding cost"], "tone": "teal"}, "t0": 826.3, "t1": 829.12, "sents": [826.304]}, {"ch": 5, "lid": "N079a", "start": 829.12, "end": 836.74, "hold": null, "kind": "single_card", "data": {"title": "Sanity Check · Parity", "card_title": "4.50% + 2.15% ≈ 6.65%", "body": ["USD rate + annualised forward premium"], "tone": "teal"}, "t0": 829.12, "t1": 837.4, "sents": [829.119]}, {"ch": 5, "lid": "N080", "start": 837.4, "end": 845.22, "hold": {"start": 845.519, "dur": 4.0, "end": 849.519}, "kind": "choice_q", "data": {"title": "FX Check 1 · Principal Only", "q": "Hedges only final principal of an FX loan?", "opts": ["POS", "COS"]}, "t0": 837.4, "t1": 849.82, "sents": [837.399, 839.539]}, {"ch": 5, "lid": "N081", "start": 849.82, "end": 856.92, "hold": {"start": 857.219, "dur": 4.0, "end": 861.219}, "kind": "choice_q", "data": {"title": "FX Check 2 · Interim Coupons", "prev_ans": "✓ Principal-Only Swap (POS)", "q": "Does a 90-day USD-INR FX swap exchange coupons?", "opts": ["Yes", "No · Principal Only"]}, "t0": 849.82, "t1": 861.52, "sents": [849.819, 851.639]}, {"ch": 5, "lid": "N082", "start": 861.52, "end": 866.56, "hold": null, "kind": "single_card", "data": {"title": "Answer · No", "card_title": "Principal Only", "body": ["FX swaps exchange principal", "on near & far legs only"], "tone": "teal"}, "t0": 861.52, "t1": 867.14, "sents": [861.519]}, {"ch": 5, "lid": "N082a", "start": 867.14, "end": 874.54, "hold": null, "kind": "three_cards", "data": {"title": "Currency Swap Cheat Sheet", "footer": "Match to your exposure", "items": [{"title": "POS", "body": ["Principal"], "tone": "gold"}, {"title": "COS", "body": ["Coupons"], "tone": "teal"}, {"title": "Full CCS", "body": ["Both"], "tone": "gold"}]}, "t0": 867.14, "t1": 875.02, "sents": [867.139]}];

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
  root.C08b_CHAPTERS[5] = {
    t0: 612.74,
    t1: 875.02,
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
