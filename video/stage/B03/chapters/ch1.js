// CAIIB BFM B03 - Chapter 1
(function (root) {
  const SCREENS = [{"ch": 1, "lid": "N001", "start": 0.5, "end": 13.3, "hold": null, "kind": "two_spread", "data": {"title": "Two Branches · Same Average", "a_vals": [4, 6, 5, 3, 7], "b_vals": [], "reveal_a": 5, "reveal_b": 0}, "t0": 0.0, "t1": 14.1, "sents": [0.5, 8.88]}, {"ch": 1, "lid": "N002", "start": 14.1, "end": 26.49, "hold": {"start": 26.93, "dur": 4.0, "end": 30.93}, "kind": "two_spread_q", "data": {"title": "Same Mean ₹5,000 · Which Is Riskier?", "a_vals": [4, 6, 5, 3, 7], "b_vals": [1, 9, 2, 10, 3], "prompt": "Branch A or Branch B?"}, "t0": 14.1, "t1": 31.37, "sents": [14.1, 19.28, 21.48]}, {"ch": 1, "lid": "N003", "start": 31.37, "end": 54.58, "hold": null, "kind": "two_cards", "data": {"title": "Branch B Swings Wider", "left": {"title": "Branch B Is Riskier", "body": ["Wider daily swings", "Basic calculator"], "tone": "teal"}, "right": {"title": "Exam Weight", "body": ["7 of 8 exam cycles", "5-mark case studies"], "tone": "gold"}}, "t0": 31.37, "t1": 55.26, "sents": [31.37, 44.14]}, {"ch": 1, "lid": "N004", "start": 55.26, "end": 68.18, "hold": {"start": 68.58, "dur": 2.0, "end": 70.58}, "kind": "single_card", "data": {"title": "Get Ready", "card_title": "Pen + 12-Digit Calculator", "body": ["Pause and press the keys", "Watching is not pressing"], "tone": "gold"}, "t0": 55.26, "t1": 70.98, "sents": [55.26, 61.32]}, {"ch": 1, "lid": "N005", "start": 70.98, "end": 79.52, "hold": {"start": 79.89, "dur": 4.0, "end": 83.89}, "kind": "choice_q", "data": {"title": "Quick Check · 1 of 2", "q": "Only interest rates move.", "opts": ["Sensitivity", "Scenario"], "reveal": -1}, "t0": 70.98, "t1": 84.26, "sents": [70.98, 74.28, 78.18]}, {"ch": 1, "lid": "N006", "start": 84.26, "end": 90.06, "hold": {"start": 90.53, "dur": 4.0, "end": 94.53}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "q": "What covers unexpected loss?", "opts": ["Provisions", "Capital"], "reveal": -1, "prev_ans": "1: Sensitivity (one variable)"}, "t0": 84.26, "t1": 95.0, "sents": [84.26, 86.3]}, {"ch": 1, "lid": "N007", "start": 95.0, "end": 102.02, "hold": null, "kind": "single_card", "data": {"title": "Why Today Matters", "card_title": "Capital Covers Unexpected Loss", "body": ["Size the unexpected", "Measure how much things swing"], "tone": "teal"}, "t0": 95.0, "t1": 102.5, "sents": [96.72]}, {"ch": 1, "lid": "N008", "start": 102.5, "end": 111.54, "hold": {"start": 111.78, "dur": 4.0, "end": 115.78}, "kind": "single_card", "data": {"title": "Warm-Up", "card_title": "Shortfalls: ₹4,000 and ₹6,000", "body": ["Two days", "What is the average?"], "tone": "dark"}, "t0": 102.5, "t1": 116.02, "sents": [102.5, 106.34]}, {"ch": 1, "lid": "N009", "start": 116.02, "end": 126.36, "hold": null, "kind": "steps", "data": {"title": "Warm-Up · Average", "steps": [{"text": "4 + 6 = 10", "tone": "dark"}, {"text": "10 ÷ 2 = ₹5,000", "tone": "teal"}], "active": 1}, "t0": 116.02, "t1": 126.36, "sents": [116.984]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.B03UI;
    const d = sc.data;
    const hold = sc.hold;
    const sents = sc.sents || [];
    const rawSi = getSentStep(t, sc);
    // If the first sentence starts >0.15s after sc.start, rawSi is -1 during the short intro,
    // then shifts to 0 at sents[0]! Otherwise shift starts at 0.
    const hasPreIntro = Boolean(sents.length > 0 && sents[0] > sc.start + 0.15);
    const si = hasPreIntro ? (rawSi + 1) : Math.max(0, rawSi);
    const nSteps = Math.max(1, sents.length + (hasPreIntro ? 1 : 0));
    const inHold = Boolean(hold && t >= hold.start - 0.05);
    const p = U.ease(U.lin(t, sc.start, sc.start + 0.25));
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

    if (sc.kind === "two_spread") {
      out += U.heading(d.title, U.C.gold);
      const revA = Math.min(d.a_vals.length, Math.max(2, Math.ceil(((si + 1) / nSteps) * d.a_vals.length)));
      out += U.spreadChart(90, 130, 530, 390, "Branch A (₹k)", d.a_vals, 5, U.C.gold, revA);
      const rTone = si % 2 === 1 ? "gold" : "dark";
      out += U.card(660, 130, 530, 390, "5 Days · Same Mean", ["Average = ₹5,000", "Compare the spread"], { tone: rTone, bodySize: 40, highlightLine: si >= 2 ? 1 : -1 });
      out += stepDots(si, nSteps);
    } else if (sc.kind === "two_spread_q") {
      out += U.heading(d.title, U.C.gold);
      const revB = inHold ? d.b_vals.length : Math.min(d.b_vals.length, Math.max(2, Math.ceil(((si + 1) / nSteps) * d.b_vals.length)));
      out += U.spreadChart(90, 125, 530, 360, "Branch A (₹k)", d.a_vals, 5, U.C.gold, 5);
      out += U.spreadChart(660, 125, 530, 360, "Branch B (₹k)", d.b_vals, 5, U.C.teal, revB);
      const pTone = (si >= nSteps - 1 || inHold) ? "gold" : "dark";
      out += U.card(90, 515, 1100, 112, "", [d.prompt], { tone: pTone, bodySize: 42, align: "center" });
    } else if (sc.kind === "single_card") {
      out += U.heading(d.title, U.C.gold);
      const baseTone = d.tone || "dark";
      const altTone = baseTone === "dark" ? "gold" : "dark";
      const curTone = (nSteps > 1 && si % 2 === 1) ? altTone : baseTone;
      const bodyShow = (d.body && d.body.length >= 2 && si === 0 && !inHold) ? [d.body[0]] : d.body;
      const hiLine = (nSteps > 1 && si >= 1 && bodyShow && bodyShow.length > 0) ? (si % bodyShow.length) : -1;
      out += U.card(140, 150, 1000, 380, d.card_title, bodyShow, {
        tone: curTone, titleSize: 46, bodySize: 42, align: "center", lines: (d.body || []).length,
        strokeW: (si % 2 === 1) ? 4.5 : 2.5,
        highlightLine: hiLine,
      });
      out += stepDots(si, nSteps);
    } else if (sc.kind === "two_cards") {
      out += U.heading(d.title, U.C.gold);
      const showRight = (nSteps === 1 || si >= 1 || inHold);
      const leftOp = (nSteps >= 3 && si === 2 && !inHold) ? 0.52 : 1.0;
      const rightHi = (nSteps >= 2 && si >= 2) ? (si % 2) : -1;
      const leftHi = (nSteps >= 2 && si === 1) ? 0 : -1;
      out += U.card(90, 150, 530, 395, d.left.title, d.left.body, {
        tone: d.left.tone, strike: d.left.strike, titleSize: 40, bodySize: 38,
        opacity: leftOp, highlightLine: leftHi,
      });
      if (showRight) {
        out += U.card(660, 150, 530, 395, d.right.title, d.right.body, {
          tone: d.right.tone, strike: d.right.strike, titleSize: 40, bodySize: 38,
          strokeW: (si >= 2) ? 4.5 : 2.5, highlightLine: rightHi,
        });
      }
      out += stepDots(si, nSteps);
    } else if (sc.kind === "choice_q") {
      out += U.heading(d.title, U.C.gold);
      if (d.prev_ans) {
        out += U.card(90, 118, 1100, 88, "", [d.prev_ans], { tone: "teal", bodySize: 36 });
      }
      const qy = d.prev_ans ? 230 : 145;
      const qTone = (nSteps >= 2 && si % 2 === 1 && !inHold) ? "gold" : "dark";
      out += U.card(90, qy, 1100, 126, "", [d.q], { tone: qTone, bodySize: 42, align: "center" });
      const showOpts = (nSteps === 1 || si >= 1 || inHold);
      if (showOpts) {
        const oy = qy + 158;
        out += U.card(90, oy, 530, 146, "", [d.opts[0]], { tone: "dark", bodySize: 40, align: "center" });
        out += U.card(660, oy, 530, 146, "", [d.opts[1]], { tone: "dark", bodySize: 40, align: "center" });
      }
    } else if (sc.kind === "four_opts") {
      // Keep ALL options 100% identical; advance reveal + subtle heading accent on non-reveal sentences
      const headCol = (si % 2 === 1 && !inHold) ? U.C.teal : U.C.gold;
      out += U.heading(d.title, headCol);
      const bh = d.opts.length === 3 ? 130 : 108;
      const gap = 20;
      const showCount = inHold ? d.opts.length : Math.min(d.opts.length, Math.max(1, si + 1));
      for (let idx = 0; idx < showCount; idx++) {
        out += U.card(110, 135 + idx * (bh + gap), 1060, bh, "", [d.opts[idx]], { tone: "dark", bodySize: 38 });
      }
      if (nSteps > d.opts.length && !inHold && si >= d.opts.length) {
        const barTone = (si % 2 === 0) ? "gold" : "teal";
        out += U.card(110, 585, 1060, 78, "", ["Read all statements · Pick one"], { tone: barTone, bodySize: 34, align: "center" });
      }
    } else if (sc.kind === "table") {
      out += U.heading(d.title, U.C.gold);
      const totalR = d.rows.length;
      let visRows = d.rows;
      let foot = d.footer;
      let hiRow = -1;
      let hiFooter = false;
      if (nSteps >= 2 && !inHold) {
        if (si === 0) {
          visRows = d.rows.slice(0, Math.max(2, Math.ceil(totalR / 2)));
          foot = "";
        } else if (si === 1 && nSteps >= 3) {
          visRows = d.rows;
          foot = "";
          hiRow = totalR - 1;
        } else {
          visRows = d.rows;
          foot = d.footer;
          hiRow = (si % 2 === 0) ? (si % totalR) : -1;
          hiFooter = (si % 2 === 1);
        }
      }
      out += U.calcTable(140, 125, 1000, visRows, d.show_col, foot, hiRow, hiFooter);
    } else if (sc.kind === "steps") {
      out += U.heading(d.title, U.C.gold);
      const totalSt = d.steps.length;
      const actIdx = (nSteps === 1 || inHold)
        ? d.active
        : Math.min(totalSt - 1, si);
      const showSteps = d.steps.map((st, idx) => {
        if (!inHold && idx === actIdx && si >= totalSt) {
          const flip = (st.tone === "teal") ? "gold" : "teal"; const alt = ((si - totalSt) % 2 === 0) ? flip : st.tone;
          return { text: st.text, tone: alt };
        }
        return st;
      });
      out += U.stepStack(110, 150, 1060, showSteps, actIdx);
      out += stepDots(si, nSteps);
    } else if (sc.kind === "bell") {
      out += U.heading(d.title, U.C.gold);
      const curMode = (d.mode > 0 && d.mode < 4 && nSteps >= 2 && !inHold)
        ? Math.min(d.mode, Math.max(0, d.mode - (nSteps - 1 - si)))
        : d.mode;
      out += U.bellCurve(90, 125, 1100, 520, curMode, si);
      out += stepDots(si, nSteps, 682);
    } else if (sc.kind === "mindmap") {
      const focusIdx = (d.active > 0 && si >= 1) ? ((d.active - 1 + (si % 2)) % d.active) : -1;
      out += U.mindMap(d.active, focusIdx);
      if (d.prompt) {
        const pTone = inHold ? "gold" : (si % 2 === 1 ? "gold" : (si >= 2 ? "teal" : "dark"));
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

  root.B03_CHAPTERS = root.B03_CHAPTERS || {};
  root.B03_CHAPTERS[1] = {
    t0: 0.0,
    t1: 126.36,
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
