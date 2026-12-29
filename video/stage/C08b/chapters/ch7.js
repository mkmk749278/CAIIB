// CAIIB BFM C08b - Chapter 7
(function (root) {
  const SCREENS = [{"ch": 7, "lid": "N087a", "start": 1019.0, "end": 1039.09, "hold": {"start": 1039.319, "dur": 6.0, "end": 1045.319}, "kind": "four_opts", "data": {"title": "Q1 · Which Are Correct?", "opt_ts": [1024.2, 1028.4, 1033.36], "opts": ["1. IRS exchanges notional at maturity", "2. OIS uses daily compounded rate", "3. Resident firms may hedge MIBOR OIS"]}, "t0": 1019.0, "t1": 1045.54, "sents": [1018.999, 1021.719, 1024.199, 1028.399, 1033.359]}, {"ch": 7, "lid": "N087b", "start": 1045.54, "end": 1048.44, "hold": null, "kind": "single_card", "data": {"title": "Q1 · Answer", "card_title": "2 and 3 Only", "body": ["Notional never moves in an IRS"], "tone": "teal"}, "t0": 1045.54, "t1": 1049.14, "sents": [1046.799]}, {"ch": 7, "lid": "N087c", "start": 1049.14, "end": 1070.12, "hold": {"start": 1070.399, "dur": 10.0, "end": 1080.399}, "kind": "steps", "data": {"title": "Q2 · Swap-Points Arbitrage", "step_ts": [1053.22, 1058.64, 1063.78, 1067.24], "steps": [{"text": "Spare INR (15d) · Domestic lend: 5.00%", "tone": "gold"}, {"text": "Buy $ spot @ 80 · Invest @ 2.80%", "tone": "teal"}, {"text": "Sell 15d forward @ 80.12", "tone": "teal"}, {"text": "Net annual gain (to 2 decimals)?", "tone": "gold"}]}, "t0": 1049.14, "t1": 1080.68, "sents": [1049.139, 1057.599, 1067.239]}, {"ch": 7, "lid": "N087d", "start": 1080.68, "end": 1095.84, "hold": null, "kind": "steps", "data": {"title": "Q2 · Answer (July 2024 Pattern)", "step_ts": [1080.68, 1082.16, 1089.28], "steps": [{"text": "Net annual gain = 1.45%", "tone": "teal"}, {"text": "Premium: (0.12 / 80) × (365 / 15) × 100 = 3.65%", "tone": "gold"}, {"text": "3.65% + 2.80% − 5.00% = 1.45%", "tone": "teal"}]}, "t0": 1080.68, "t1": 1096.58, "sents": [1080.679, 1082.159, 1089.279, 1092.359]}, {"ch": 7, "lid": "N087e", "start": 1096.58, "end": 1102.4, "hold": {"start": 1102.629, "dur": 5.0, "end": 1107.629}, "kind": "single_card", "data": {"title": "Q3 · 90-Day Sell-Buy USD/INR", "card_title": "What Happens on Each Leg?", "body": ["Near leg (today) vs Far leg (day 90)"], "tone": "gold"}, "t0": 1096.58, "t1": 1107.86, "sents": [1096.579]}, {"ch": 7, "lid": "N087f", "start": 1107.86, "end": 1114.5, "hold": null, "kind": "two_cards", "data": {"title": "Q3 · Answer", "left": {"title": "Near Leg (Now)", "body": ["Sell $ for ₹"], "tone": "gold"}, "right": {"title": "Far Leg (Day 90)", "body": ["Buy $ back"], "tone": "teal"}}, "t0": 1107.86, "t1": 1114.84, "sents": [1107.859]}, {"ch": 7, "lid": "N087g", "start": 1114.84, "end": 1130.62, "hold": {"start": 1130.879, "dur": 12.0, "end": 1142.879}, "kind": "steps", "data": {"title": "Q4 · Swap Seller Settlement", "step_ts": [1117.24, 1121.36, 1125.76, 1128.8], "steps": [{"text": "Bank X = Swap Seller @ 6.80% fixed", "tone": "gold"}, {"text": "Notional: ₹25 Cr · 182 days", "tone": "dark"}, {"text": "Floating resets at 7.20%", "tone": "teal"}, {"text": "Who pays, and how much?", "tone": "gold"}]}, "t0": 1114.84, "t1": 1143.14, "sents": [1114.839, 1125.759, 1128.799]}, {"ch": 7, "lid": "N087h", "start": 1143.14, "end": 1154.86, "hold": null, "kind": "steps", "data": {"title": "Q4 · Answer", "step_ts": [1143.14, 1148.32], "steps": [{"text": "Bank X pays ₹4,98,630.14", "tone": "teal"}, {"text": "Seller pays floating (+40 bps higher)", "tone": "gold"}]}, "t0": 1143.14, "t1": 1155.14, "sents": [1143.139, 1148.319]}, {"ch": 7, "lid": "N087i", "start": 1155.14, "end": 1179.06, "hold": {"start": 1179.269, "dur": 6.0, "end": 1185.269}, "kind": "four_opts", "data": {"title": "Q5 · Spot FALSE Statement", "opt_ts": [1158.89, 1165.82, 1171.32], "opts": ["1. Tier 2 INR→FX swap barred", "2. Rupee swaps → CCIL in 30 min", "3. Retail FX swap needs no hedge"]}, "t0": 1155.14, "t1": 1185.48, "sents": [1155.139, 1158.895, 1165.819, 1171.319, 1177.359]}, {"ch": 7, "lid": "N087j", "start": 1185.48, "end": 1190.72, "hold": null, "kind": "single_card", "data": {"title": "Q5 · Answer: Statement 3", "card_title": "Natural Hedge Required", "body": ["Retail firms need FX income", "e.g., USD export receivables"], "tone": "coral"}, "t0": 1185.48, "t1": 1190.72, "sents": [1186.019]}, {"ch": 7, "lid": "N090", "start": 1190.72, "end": 1194.36, "hold": {"start": 1194.359, "dur": 5.0, "end": 1199.359}, "kind": "four_boxes", "data": {"filled": 0, "prompt": "Name all 4 parts before they appear"}, "t0": 1190.72, "t1": 1199.36, "sents": [1190.719, 1192.039]}, {"ch": 7, "lid": "N091", "start": 1199.36, "end": 1210.36, "hold": {"start": 1210.579, "dur": 3.0, "end": 1213.579}, "kind": "four_boxes", "data": {"filled": 2}, "t0": 1199.36, "t1": 1213.79, "sents": [1199.359, 1202.979]}, {"ch": 7, "lid": "N092", "start": 1213.79, "end": 1222.46, "hold": {"start": 1222.729, "dur": 3.0, "end": 1225.729}, "kind": "four_boxes", "data": {"filled": 4}, "t0": 1213.79, "t1": 1226.0, "sents": [1213.794, 1218.159]}, {"ch": 7, "lid": "N093", "start": 1226.0, "end": 1231.78, "hold": null, "kind": "single_card", "data": {"title": "What You Now Own", "card_title": "Price & Pick the Right Side", "body": ["IRS · FRA · FX Swap Funding"], "tone": "teal"}, "t0": 1226.0, "t1": 1232.2, "sents": [1225.999]}, {"ch": 7, "lid": "N094", "start": 1232.2, "end": 1240.56, "hold": null, "kind": "single_card", "data": {"title": "Homework · FRA Practice", "card_title": "Buy ₹10 Cr · 6×9 FRA (92d)", "body": ["Fixed rate: 6.20%"], "tone": "gold"}, "t0": 1232.2, "t1": 1240.56, "sents": [1232.199]}, {"ch": 7, "lid": "N094a", "start": 1240.56, "end": 1249.18, "hold": null, "kind": "endcard", "data": {"show_end": false, "sub": "Ref 5.80% · Bring Your Answer", "alt": false}, "t0": 1240.56, "t1": 1249.18, "sents": [1240.559, 1244.619]}, {"ch": 7, "lid": "N095", "start": 1249.18, "end": 1257.04, "hold": null, "kind": "endcard", "data": {"show_end": false, "sub": "Next: Options", "alt": true}, "t0": 1249.18, "t1": 1257.58, "sents": [1249.179]}, {"ch": 7, "lid": "N096", "start": 1257.58, "end": 1264.86, "hold": null, "kind": "endcard", "data": {"show_end": true, "alt": false}, "t0": 1257.58, "t1": 1267.174, "sents": [1257.579, 1262.399]}];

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
  root.C08b_CHAPTERS[7] = {
    t0: 1019.0,
    t1: 1267.174,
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
