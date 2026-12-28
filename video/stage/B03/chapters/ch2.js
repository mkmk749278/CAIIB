// CAIIB BFM B03 - Chapter 2
(function (root) {
  const SCREENS = [{"ch": 2, "lid": "N013", "start": 126.36, "end": 135.49, "hold": {"start": 135.489, "dur": 4.0, "end": 139.489}, "kind": "single_card", "data": {"title": "Chapter 1 · Mean", "card_title": "Branch A: 4, 6, 5, 3, 7", "body": ["Five days (₹ thousand)", "What is the mean?"], "tone": "dark"}, "t0": 126.36, "t1": 139.49, "sents": [126.36, 130.06, 131.98]}, {"ch": 2, "lid": "N014", "start": 139.49, "end": 148.9, "hold": null, "kind": "steps", "data": {"title": "Branch A · Mean on Calculator", "steps": [{"text": "4 + 6 + 5 + 3 + 7 = 25", "tone": "dark"}, {"text": "25 ÷ 5 = 5", "tone": "teal"}], "active": 1}, "t0": 139.49, "t1": 149.48, "sents": [141.9, 147.06]}, {"ch": 2, "lid": "N015", "start": 149.48, "end": 156.8, "hold": null, "kind": "single_card", "data": {"title": "The Mean Formula", "card_title": "Mean = Sum ÷ n", "body": ["n = count of values", "Here n = 5"], "tone": "gold"}, "t0": 149.48, "t1": 156.8, "sents": [149.48, 153.5, 155.36]}, {"ch": 2, "lid": "N016", "start": 156.8, "end": 167.78, "hold": null, "kind": "table", "data": {"title": "Deviation = Value − Mean", "rows": [["4", "", ""], ["6", "", ""], ["5", "", ""], ["3", "", ""], ["7", "", ""]], "show_col": 1, "footer": "Three columns: Value · Deviation · Square"}, "t0": 156.8, "t1": 168.62, "sents": [156.8, 161.36, 163.0, 166.32]}, {"ch": 2, "lid": "N017", "start": 168.62, "end": 178.9, "hold": null, "kind": "table", "data": {"title": "Branch A · Deviations (Mean = 5)", "rows": [["4", "−1", ""], ["6", "+1", ""], ["5", "0", ""], ["3", "−2", ""], ["7", "+2", ""]], "show_col": 2, "footer": "Value − 5"}, "t0": 168.62, "t1": 179.34, "sents": [168.62, 170.606, 172.66, 174.553, 176.756]}, {"ch": 2, "lid": "N018", "start": 179.34, "end": 182.22, "hold": {"start": 182.54, "dur": 4.0, "end": 186.54}, "kind": "table", "data": {"title": "Add the Five Deviations", "rows": [["4", "−1", ""], ["6", "+1", ""], ["5", "0", ""], ["3", "−2", ""], ["7", "+2", ""]], "show_col": 2, "footer": "Sum of deviations = ?"}, "t0": 179.34, "t1": 186.86, "sents": [179.34]}, {"ch": 2, "lid": "N019", "start": 186.86, "end": 197.2, "hold": null, "kind": "table", "data": {"title": "Deviations Always Cancel", "rows": [["4", "−1", ""], ["6", "+1", ""], ["5", "0", ""], ["3", "−2", ""], ["7", "+2", ""]], "show_col": 2, "footer": "Sum = 0 (Always)"}, "t0": 186.86, "t1": 197.2, "sents": [187.08, 192.5, 194.82]}, {"ch": 2, "lid": "N020", "start": 197.2, "end": 206.98, "hold": null, "kind": "two_cards", "data": {"title": "Why We Square Deviations", "left": {"title": "Average Deviations", "body": ["Always 0", "Signs cancel"], "tone": "coral", "strike": true}, "right": {"title": "Square Them", "body": ["Never negative", "Keeps every swing"], "tone": "teal"}}, "t0": 197.2, "t1": 206.98, "sents": [197.2, 200.78, 202.38, 204.8]}, {"ch": 2, "lid": "N021", "start": 206.98, "end": 212.16, "hold": {"start": 212.155, "dur": 4.0, "end": 216.155}, "kind": "single_card", "data": {"title": "Quick Check · 1 of 2", "card_title": "Values: 10, 20, 30", "body": ["What is the mean?"], "tone": "dark"}, "t0": 206.98, "t1": 216.16, "sents": [206.98, 209.52]}, {"ch": 2, "lid": "N022", "start": 216.16, "end": 222.74, "hold": {"start": 223.06, "dur": 4.0, "end": 227.06}, "kind": "single_card", "data": {"title": "Quick Check · 2 of 2", "card_title": "Mean = 60 ÷ 3 = 20", "body": ["Deviations of any set add to what?"], "tone": "dark"}, "t0": 216.16, "t1": 227.38, "sents": [216.155, 219.68]}, {"ch": 2, "lid": "N023", "start": 227.38, "end": 228.5, "hold": null, "kind": "single_card", "data": {"title": "Always Zero", "card_title": "Sum of Deviations = 0", "body": ["True for every set of numbers"], "tone": "teal"}, "t0": 227.38, "t1": 229.02, "sents": []}, {"ch": 2, "lid": "N024", "start": 229.02, "end": 236.9, "hold": {"start": 237.12, "dur": 1.0, "end": 238.12}, "kind": "single_card", "data": {"title": "Chapter 1 Anchor", "card_title": "Deviation = Value − Mean", "body": ["Sum = 0 → Square next"], "tone": "gold"}, "t0": 229.02, "t1": 238.34, "sents": [229.02, 234.52]}, {"ch": 2, "lid": "N025", "start": 238.34, "end": 241.82, "hold": {"start": 242.04, "dur": 3.0, "end": 245.04}, "kind": "single_card", "data": {"title": "Chapter 2 · Variance & SD", "card_title": "Move to Squaring", "body": ["Squaring removes minus signs"], "tone": "gold"}, "t0": 238.34, "t1": 245.26, "sents": [238.34]}];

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
  root.B03_CHAPTERS[2] = {
    t0: 126.36,
    t1: 245.26,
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
