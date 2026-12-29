// CAIIB BFM C04b - Chapter 3
(function (root) {
  const SCREENS = [{"ch": 3, "lid": "N037", "start": 419.32, "end": 426.64, "hold": {"start": 426.8, "dur": 4.0, "end": 430.8}, "kind": "single_card", "data": {"title": "Quick Bridge · Pause", "card_title": "Why Is RTGS Final & Irrevocable?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 419.32, "t1": 430.96, "sents": [419.32, 422.64]}, {"ch": 3, "lid": "N038", "start": 430.96, "end": 438.94, "hold": null, "kind": "single_card", "data": {"title": "Direct in RBI's Books", "card_title": "Now Trace the Wires Underneath", "body": ["Branch → Secure Highway → RBI"], "tone": "teal"}, "t0": 430.96, "t1": 439.28, "sents": [430.96, 434.54]}, {"ch": 3, "lid": "N039", "start": 439.28, "end": 450.68, "hold": null, "kind": "single_card", "data": {"title": "INFINET · Indian Financial Network", "card_title": "Private Closed User Group (MPLS)", "body": ["Bank-only highway · Off public internet"], "tone": "gold"}, "t0": 439.28, "t1": 450.68, "sents": [439.28]}, {"ch": 3, "lid": "N041", "start": 450.68, "end": 468.22, "hold": null, "kind": "two_cards", "data": {"title": "INFINET · Builder vs Operator", "left": {"title": "Built (1999)", "body": ["IDRBT", "(Hyderabad)"], "tone": "gold"}, "right": {"title": "Operates 24×7", "body": ["IFTAS", "(RBI subsidiary)"], "tone": "teal"}}, "t0": 450.68, "t1": 468.88, "sents": [450.68, 459.68]}, {"ch": 3, "lid": "N041a", "start": 468.88, "end": 476.14, "hold": null, "kind": "three_cards", "data": {"title": "Three Names · Three Jobs", "items": [{"title": "IDRBT", "body": ["Built wires"], "tone": "gold"}, {"title": "IFTAS", "body": ["Runs wires 24×7"], "tone": "teal"}, {"title": "RBI", "body": ["Owns RTGS"], "tone": "dark"}]}, "t0": 468.88, "t1": 476.66, "sents": [468.88]}, {"ch": 3, "lid": "N043", "start": 476.66, "end": 484.2, "hold": null, "kind": "two_cards", "data": {"title": "Road vs Envelope", "left": {"title": "INFINET", "body": ["The private road"], "tone": "gold"}, "right": {"title": "SFMS", "body": ["Locked envelopes"], "tone": "teal"}}, "t0": 476.66, "t1": 484.56, "sents": [476.66]}, {"ch": 3, "lid": "N044", "start": 484.56, "end": 494.28, "hold": null, "kind": "single_card", "data": {"title": "SFMS · Structured Financial Messaging", "card_title": "Built by IDRBT · Run by IFTAS", "body": ["Carries RTGS, NEFT & Govt messages"], "tone": "gold"}, "t0": 484.56, "t1": 494.68, "sents": [484.56]}, {"ch": 3, "lid": "N045", "start": 494.68, "end": 502.14, "hold": null, "kind": "two_cards", "data": {"title": "Domestic vs Global Messaging", "left": {"title": "SFMS", "body": ["Domestic India"], "tone": "gold"}, "right": {"title": "SWIFT", "body": ["Cross-border global"], "tone": "teal"}}, "t0": 494.68, "t1": 502.84, "sents": [494.68]}, {"ch": 3, "lid": "N046", "start": 502.84, "end": 510.96, "hold": null, "kind": "single_card", "data": {"title": "Critical Rule", "card_title": "Neither SFMS Nor SWIFT Settles Cash", "body": ["Messages only · Bank/RBI books settle"], "tone": "coral"}, "t0": 502.84, "t1": 510.96, "sents": [502.84, 505.9]}, {"ch": 3, "lid": "N047", "start": 510.96, "end": 517.38, "hold": {"start": 517.68, "dur": 4.0, "end": 521.68}, "kind": "single_card", "data": {"title": "Quick Check · Pause", "card_title": "Who Runs INFINET & SFMS 24×7 Today?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 510.96, "t1": 521.98, "sents": [510.96, 512.96]}, {"ch": 3, "lid": "N048", "start": 521.98, "end": 530.42, "hold": {"start": 530.71, "dur": 4.0, "end": 534.71}, "kind": "steps", "data": {"title": "Answer & Second Check (Pause)", "steps": [{"text": "Answer: IFTAS (IDRBT built them)", "tone": "teal"}, {"text": "Q2: Does SFMS settle funds between banks?", "tone": "gold"}]}, "t0": 521.98, "t1": 535.0, "sents": [521.98, 527.92]}, {"ch": 3, "lid": "N049", "start": 535.0, "end": 545.8, "hold": null, "kind": "steps", "data": {"title": "No · Messaging Only", "steps": [{"text": "Settlement happens in RBI's books", "tone": "teal"}, {"text": "INFINET = road · SFMS = envelope · IFTAS = operator", "tone": "gold"}]}, "t0": 535.0, "t1": 546.24, "sents": [535.0, 539.58]}, {"ch": 3, "lid": "N050", "start": 546.24, "end": 552.62, "hold": {"start": 552.9, "dur": 4.0, "end": 556.9}, "kind": "single_card", "data": {"title": "Back to ₹300 cr Bond Trade · Pause", "card_title": "India's Domestic Twin of SWIFT?", "body": ["Quick bridge question"], "tone": "gold"}, "t0": 546.24, "t1": 557.18, "sents": [546.24, 548.92]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.C04bUI;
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
        if (st.tone === "plain") return st;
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

  root.C04b_CHAPTERS = root.C04b_CHAPTERS || {};
  root.C04b_CHAPTERS[3] = {
    t0: 419.32,
    t1: 557.18,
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
