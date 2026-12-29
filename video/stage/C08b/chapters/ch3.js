// CAIIB BFM C08b - Chapter 3
(function (root) {
  const SCREENS = [{"ch": 3, "lid": "N030", "start": 287.7, "end": 295.18, "hold": null, "kind": "single_card", "data": {"title": "Basis Swap", "card_title": "Floating vs Floating", "body": ["Two different benchmarks", "Same currency"], "tone": "gold"}, "t0": 287.7, "t1": 295.56, "sents": [287.7]}, {"ch": 3, "lid": "N031", "start": 295.56, "end": 310.66, "hold": null, "kind": "steps", "data": {"title": "Overnight Indexed Swap (OIS)", "step_ts": [295.56, 303.06, 307.14], "steps": [{"text": "Fixed vs daily compounded overnight rate", "tone": "gold"}, {"text": "Overnight MIBOR · Mumbai Interbank", "tone": "teal"}, {"text": "SORR · Secured Overnight Rupee Rate", "tone": "teal"}]}, "t0": 295.56, "t1": 311.12, "sents": [295.56, 303.06]}, {"ch": 3, "lid": "N032", "start": 311.12, "end": 318.6, "hold": null, "kind": "single_card", "data": {"title": "Benchmark Administrator", "card_title": "FBIL", "body": ["Financial Benchmarks India", "Authorised by RBI"], "tone": "gold"}, "t0": 311.12, "t1": 319.14, "sents": [311.12]}, {"ch": 3, "lid": "N033", "start": 319.14, "end": 327.76, "hold": null, "kind": "single_card", "data": {"title": "Overnight MIBOR · New Rule", "card_title": "From 4 Aug 2025", "body": ["First 3 hours of call trades", "Published at 12:45 PM"], "tone": "teal"}, "t0": 319.14, "t1": 328.12, "sents": [319.14]}, {"ch": 3, "lid": "N033a", "start": 328.12, "end": 338.04, "hold": null, "kind": "two_cards", "data": {"title": "Outdated Textbook Traps", "left": {"title": "NSE 9:50 AM Poll", "body": ["Gone"], "tone": "coral", "strike": true}, "right": {"title": "9–10 AM 1-Hr Window", "body": ["Gone"], "tone": "coral", "strike": true}}, "t0": 328.12, "t1": 338.46, "sents": [328.12]}, {"ch": 3, "lid": "N033b", "start": 338.46, "end": 349.42, "hold": null, "kind": "two_cards", "data": {"title": "MIFOR Transition", "left": {"title": "Old MIFOR (LIBOR)", "body": ["Ended 30 Jun 2023"], "tone": "coral", "strike": true}, "right": {"title": "Modified MIFOR", "body": ["Only live version"], "tone": "teal"}}, "t0": 338.46, "t1": 349.96, "sents": [338.46, 347.02]}, {"ch": 3, "lid": "N034", "start": 349.96, "end": 356.54, "hold": null, "kind": "single_card", "data": {"title": "Secured Benchmark", "card_title": "SORR OIS", "body": ["Built from repo trades", "Published by FBIL"], "tone": "teal"}, "t0": 349.96, "t1": 357.0, "sents": [349.96]}, {"ch": 3, "lid": "N035", "start": 357.0, "end": 365.36, "hold": null, "kind": "four_opts", "data": {"title": "RBI-Approved Market-Makers", "opts": ["1. Scheduled Commercial Banks", "2. Primary Dealers (PDs)", "3. Upper-Layer NBFCs", "4. Five All India Financial Institutions"], "opt_ts": [358.96, 360.16, 361.34, 363.0]}, "t0": 357.0, "t1": 365.84, "sents": [357.0]}, {"ch": 3, "lid": "N036", "start": 365.84, "end": 374.42, "hold": null, "kind": "single_card", "data": {"title": "Warehousing Swaps", "card_title": "No Underlying Needed", "body": ["Market-makers hold swaps", "on their own book"], "tone": "gold"}, "t0": 365.84, "t1": 374.84, "sents": [365.84]}, {"ch": 3, "lid": "N037", "start": 374.84, "end": 381.88, "hold": {"start": 382.26, "dur": 4.0, "end": 386.26}, "kind": "choice_q", "data": {"title": "Myth Check · MIBOR Swaps", "q": "Only banks can use MIBOR swaps, never corporates?", "opts": ["True", "False"]}, "t0": 374.84, "t1": 386.64, "sents": [374.84]}, {"ch": 3, "lid": "N038", "start": 386.64, "end": 395.32, "hold": null, "kind": "two_cards", "data": {"title": "Myth Cleared · FALSE", "left": {"title": "Any Resident", "body": ["Corporates can use", "MIBOR or SORR swaps"], "tone": "teal"}, "right": {"title": "Retail Users", "body": ["Hedging only"], "tone": "gold"}}, "t0": 386.64, "t1": 395.32, "sents": [387.52, 392.98]}, {"ch": 3, "lid": "N038a", "start": 395.32, "end": 421.08, "hold": null, "kind": "steps", "data": {"title": "Non-Retail & CCIL Rules", "step_ts": [395.32, 403.28, 411.58, 415.22], "steps": [{"text": "≥ ₹500 Cr NW: no purpose limit", "tone": "gold"}, {"text": "Mod-MIFOR = USD + FX premium", "tone": "teal"}, {"text": "Mod-MIFOR: hedging only", "tone": "coral"}, {"text": "Report to CCIL in 30 min", "tone": "teal"}]}, "t0": 395.32, "t1": 421.08, "sents": [395.32, 403.28, 414.42]}, {"ch": 3, "lid": "N040", "start": 421.08, "end": 426.68, "hold": {"start": 426.93, "dur": 4.0, "end": 430.93}, "kind": "choice_q", "data": {"title": "Quick Check 1 · FRA", "q": "Why do we discount an FRA payoff?", "opts": ["Settles at start", "Settles at end"]}, "t0": 421.08, "t1": 431.18, "sents": [421.08, 424.24]}, {"ch": 3, "lid": "N041", "start": 431.18, "end": 439.08, "hold": {"start": 439.31, "dur": 4.0, "end": 443.31}, "kind": "choice_q", "data": {"title": "Quick Check 2 · OIS", "prev_ans": "✓ Upfront settlement at period start", "q": "Can a manufacturer hedge with MIBOR OIS?", "opts": ["Yes · Resident", "No · Banks Only"]}, "t0": 431.18, "t1": 443.54, "sents": [431.18, 434.82]}, {"ch": 3, "lid": "N043", "start": 443.54, "end": 448.58, "hold": null, "kind": "single_card", "data": {"title": "Answer · Yes", "card_title": "Any Resident Can Hedge", "body": ["Retail users allowed", "for hedging with MIBOR OIS"], "tone": "teal"}, "t0": 443.54, "t1": 449.04, "sents": [444.4]}, {"ch": 3, "lid": "N043a", "start": 449.04, "end": 459.5, "hold": null, "kind": "two_cards", "data": {"title": "FRA vs IRS Recap", "left": {"title": "FRA", "body": ["1 period", "Paid at start · Discounted"], "tone": "gold"}, "right": {"title": "IRS", "body": ["Many net periods", "Principal never moves"], "tone": "teal"}}, "t0": 449.04, "t1": 460.16, "sents": [449.04, 454.24]}];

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
  root.C08b_CHAPTERS[3] = {
    t0: 287.7,
    t1: 460.16,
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
