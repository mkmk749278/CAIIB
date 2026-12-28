// CAIIB BFM B06 - Chapter 3
(function (root) {
  const SCREENS = [{"ch": 3, "lid": "N040", "start": 889.88, "end": 896.44, "hold": {"start": 896.771, "dur": 3.0, "end": 899.771}, "kind": "two_cards", "data": {"title": "Off the Balance Sheet · Godavari Steels", "left": {"title": "Letter of Credit", "body": ["₹50 crore limit"], "tone": "teal"}, "right": {"title": "Bank Guarantee", "body": ["₹20 crore"], "tone": "gold"}}, "t0": 889.88, "t1": 900.1, "sents": [889.881]}, {"ch": 3, "lid": "N041", "start": 900.1, "end": 905.6, "hold": {"start": 905.901, "dur": 4.0, "end": 909.901}, "kind": "choice_q", "data": {"title": "Off-Balance Sheet Risk", "q": "No cash left yet. Zero capital risk?", "opts": ["Yes · zero risk", "No · real risk"]}, "t0": 900.1, "t1": 910.2, "sents": [900.101, 903.161]}, {"ch": 3, "lid": "N042", "start": 910.2, "end": 931.56, "hold": null, "kind": "funnel", "data": {"title": "Two-Step Off-Balance Funnel", "stages": [{"title": "1. Promise", "body": ["Face amount"], "tone": "dark"}, {"title": "2. × CCF", "body": ["Loan-like CEA"], "tone": "gold"}, {"title": "3. × Weight", "body": ["Credit RWA"], "tone": "teal"}], "note": "Default turns a promise into a funded loan"}, "t0": 910.2, "t1": 932.14, "sents": [910.201, 915.401, 919.721, 926.361]}, {"ch": 3, "lid": "N043", "start": 932.14, "end": 945.56, "hold": null, "kind": "single_card", "data": {"title": "Two Multipliers · Never Skip CCF", "card_title": "RWA = Amount × CCF × RW", "body": ["Common slip: skipping the CCF"], "tone": "gold"}, "t0": 932.14, "t1": 946.12, "sents": [932.141, 940.421]}, {"ch": 3, "lid": "N044", "start": 946.12, "end": 966.96, "hold": null, "kind": "single_card", "data": {"title": "100% CCF · Loan in Disguise", "card_title": "Credit Substitutes = 100%", "body": ["Financial guarantees · Acceptances", "Deferred payment · Tax / customs BG"], "tone": "coral"}, "t0": 946.12, "t1": 967.54, "sents": [946.121, 948.041, 956.281]}, {"ch": 3, "lid": "N045", "start": 967.54, "end": 979.72, "hold": null, "kind": "single_card", "data": {"title": "50% CCF · Completing a Job", "card_title": "Performance Promises = 50%", "body": ["Performance BG · Bid bonds · EMD", "Retention money · Warranties"], "tone": "gold"}, "t0": 967.54, "t1": 980.46, "sents": [967.541, 973.201]}, {"ch": 3, "lid": "N046", "start": 980.46, "end": 986.58, "hold": null, "kind": "single_card", "data": {"title": "20% CCF · Trade Letter of Credit", "card_title": "Short-Term Trade LC = 20%", "body": ["Self-liquidating · Backed by goods"], "tone": "teal"}, "t0": 980.46, "t1": 986.8, "sents": [980.461]}, {"ch": 3, "lid": "N047", "start": 986.8, "end": 996.2, "hold": null, "kind": "single_card", "data": {"title": "Why Trade LC Is Only 20%", "card_title": "Shipped Goods Back It", "body": ["Settles within weeks on documents"], "tone": "teal"}, "t0": 986.8, "t1": 996.84, "sents": [986.801]}, {"ch": 3, "lid": "N048", "start": 996.84, "end": 1012.2, "hold": {"start": 1012.461, "dur": 3.0, "end": 1015.461}, "kind": "two_cards", "data": {"title": "Undrawn Sanctioned Limit", "left": {"title": "Drawn: ₹35 cr", "body": ["Funded loan already"], "tone": "gold"}, "right": {"title": "Undrawn: ₹15 cr", "body": ["Needs CCF first"], "tone": "teal"}}, "t0": 996.84, "t1": 1015.72, "sents": [996.841, 1000.141, 1005.741]}, {"ch": 3, "lid": "N049", "start": 1015.72, "end": 1045.5, "hold": null, "kind": "table", "data": {"title": "Undrawn Commitments · CCF", "headers": ["Commitment Type", "CCF"], "rows": [["Up to 1 year", "20%"], ["Over 1 year", "50%"], ["Unconditionally cancellable", "0%"], ["System WC ≥ ₹150 cr", "20%"]], "footer": "Large borrower exception: 20% even if cancellable"}, "t0": 1015.72, "t1": 1046.14, "sents": [1015.721, 1021.441, 1026.381, 1032.641, 1040.821]}, {"ch": 3, "lid": "N050", "start": 1046.14, "end": 1065.78, "hold": null, "kind": "steps", "data": {"title": "Worked Example · ₹15 cr Undrawn CC", "steps": [{"text": "Annual review → 20% CCF", "tone": "dark"}, {"text": "CEA = 15 × 0.20 = ₹3 crore", "tone": "gold"}, {"text": "Single A (50%): 3 × 0.50 = ₹1.5 cr", "tone": "teal"}]}, "t0": 1046.14, "t1": 1066.18, "sents": [1046.141, 1048.821, 1057.241]}, {"ch": 3, "lid": "N051", "start": 1066.18, "end": 1073.64, "hold": {"start": 1074.011, "dur": 10.0, "end": 1084.011}, "kind": "single_card", "data": {"title": "Calculator Practice · Performance BG", "card_title": "₹40 cr Perf. BG · Unrated Firm", "body": ["Find Credit RWA"], "tone": "dark"}, "t0": 1066.18, "t1": 1084.38, "sents": [1066.181, 1068.181, 1072.021]}, {"ch": 3, "lid": "N052", "start": 1084.38, "end": 1103.02, "hold": null, "kind": "steps", "data": {"title": "Worked Answer · Performance BG", "steps": [{"text": "50% CCF: 40 × 0.50 = ₹20 cr CEA", "tone": "gold"}, {"text": "Unrated (100%): 20 × 1 = ₹20 cr RWA", "tone": "teal"}, {"text": "Trap: ₹40 cr skips the CCF step", "tone": "coral"}]}, "t0": 1084.38, "t1": 1103.02, "sents": [1084.381, 1090.621, 1098.661]}, {"ch": 3, "lid": "N053", "start": 1103.02, "end": 1125.36, "hold": null, "kind": "single_card", "data": {"title": "July 2026 Update · IPCs", "card_title": "Irrevocable Payment Commitment", "body": ["100% CCF (financial guarantee)", "CME portion weighted at 125%"], "tone": "gold"}, "t0": 1103.02, "t1": 1125.36, "sents": [1103.021, 1105.661, 1115.881]}, {"ch": 3, "lid": "N054", "start": 1125.36, "end": 1139.18, "hold": null, "kind": "single_card", "data": {"title": "OTC Derivatives · Forwards", "card_title": "Current Exposure Method", "body": ["Positive MTM + Potential Move Add-on"], "tone": "teal"}, "t0": 1125.36, "t1": 1139.18, "sents": [1125.361, 1135.681]}, {"ch": 3, "lid": "N055", "start": 1139.18, "end": 1144.46, "hold": {"start": 1144.821, "dur": 4.0, "end": 1148.821}, "kind": "choice_q", "data": {"title": "Quick Check · 1 of 2", "q": "CCF for short-term trade LC?", "opts": ["20%", "50%"]}, "t0": 1139.18, "t1": 1149.18, "sents": [1139.181, 1141.261]}, {"ch": 3, "lid": "N056", "start": 1149.18, "end": 1154.14, "hold": {"start": 1154.451, "dur": 4.0, "end": 1158.451}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "prev_ans": "1: 20% (backed by shipped goods)", "q": "Unconditionally cancellable · small firm?", "opts": ["0%", "20%"]}, "t0": 1149.18, "t1": 1158.76, "sents": [1149.781]}, {"ch": 3, "lid": "N057", "start": 1158.76, "end": 1173.78, "hold": {"start": 1174.051, "dur": 1.0, "end": 1175.051}, "kind": "single_card", "data": {"title": "Answer & Recap · Off-Balance", "card_title": "0% · Always Multiply Twice", "body": ["Financial 100% · Perf/Bid 50%", "Trade LC 20% · Then × RW"], "tone": "teal"}, "t0": 1158.76, "t1": 1175.32, "sents": [1159.901, 1167.441]}, {"ch": 3, "lid": "N058", "start": 1175.32, "end": 1184.86, "hold": {"start": 1184.861, "dur": 3.0, "end": 1187.861}, "kind": "two_cards", "data": {"title": "Exam Favourite Pair", "left": {"title": "Financial BG", "body": ["100% CCF"], "tone": "coral"}, "right": {"title": "Perf. BG & Bid Bond", "body": ["50% CCF"], "tone": "teal"}}, "t0": 1175.32, "t1": 1187.86, "sents": [1175.321]}, {"ch": 3, "lid": "N060", "start": 1187.86, "end": 1201.0, "hold": null, "kind": "two_cards", "data": {"title": "Bid Bonds · Dec 2025 & Jun 2026", "left": {"title": "Money Guarantee", "body": ["100% CCF"], "tone": "coral"}, "right": {"title": "Job Guarantee", "body": ["50% CCF"], "tone": "teal"}}, "t0": 1187.86, "t1": 1201.58, "sents": [1187.861, 1193.821]}];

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
  root.B06_CHAPTERS[3] = {
    t0: 889.88,
    t1: 1201.58,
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
