// CAIIB BFM B03 - Chapter 4
(function (root) {
  const SCREENS = [{"ch": 4, "lid": "N051", "start": 668.46, "end": 672.74, "hold": {"start": 672.946, "dur": 3.0, "end": 675.946}, "kind": "single_card", "data": {"title": "Chapter 3 · Choosing Portfolios", "card_title": "Mean + SD Together", "body": ["Comparing two portfolios"], "tone": "gold"}, "t0": 668.46, "t1": 676.15, "sents": [668.456]}, {"ch": 4, "lid": "N052", "start": 676.15, "end": 690.28, "hold": {"start": 690.576, "dur": 8.0, "end": 698.576}, "kind": "choice_q", "data": {"title": "Less Risk Per Unit of Return?", "q": "Compare Portfolio P vs Portfolio Q", "opts": ["P: Mean 10% · SD 5", "Q: Mean 15% · SD 9"], "reveal": -1}, "t0": 676.15, "t1": 698.88, "sents": [676.151, 678.316, 682.956, 687.356]}, {"ch": 4, "lid": "N053", "start": 698.88, "end": 707.26, "hold": null, "kind": "two_cards", "data": {"title": "Both Mean & SD Differ", "left": {"title": "Portfolio P", "body": ["Swings less (SD 5)"], "tone": "gold"}, "right": {"title": "Portfolio Q", "body": ["Earns more (15%)"], "tone": "teal"}}, "t0": 698.88, "t1": 707.26, "sents": [698.876, 702.096]}, {"ch": 4, "lid": "N054", "start": 707.26, "end": 722.82, "hold": null, "kind": "steps", "data": {"title": "Coefficient of Variation (CV)", "steps": [{"text": "CV = SD ÷ Mean", "tone": "gold"}, {"text": "P: 5 ÷ 10 = 0.50", "tone": "teal"}, {"text": "Q: 9 ÷ 15 = 0.60", "tone": "dark"}], "active": 2}, "t0": 707.26, "t1": 723.44, "sents": [707.256, 715.596, 719.156]}, {"ch": 4, "lid": "N055", "start": 723.44, "end": 737.3, "hold": null, "kind": "steps", "data": {"title": "Three Decision Rules", "steps": [{"text": "Same Mean → Pick Lower SD", "tone": "dark"}, {"text": "Same SD → Pick Higher Mean", "tone": "dark"}, {"text": "Both Differ → Pick Lower CV (P wins)", "tone": "teal"}], "active": 2}, "t0": 723.44, "t1": 737.98, "sents": [723.44, 732.8, 734.9]}, {"ch": 4, "lid": "N055a", "start": 737.98, "end": 742.66, "hold": null, "kind": "single_card", "data": {"title": "Exam Note", "card_title": "Asked in June 2026", "body": ["Choosing a portfolio using CV"], "tone": "gold"}, "t0": 737.98, "t1": 743.18, "sents": [737.976]}, {"ch": 4, "lid": "N055b", "start": 743.18, "end": 754.0, "hold": null, "kind": "two_cards", "data": {"title": "Don't Flip the Fraction", "left": {"title": "Wrong", "body": ["Mean ÷ SD", "Pick higher"], "tone": "coral", "strike": true}, "right": {"title": "Right", "body": ["SD ÷ Mean", "Pick lower CV"], "tone": "teal"}}, "t0": 743.18, "t1": 754.52, "sents": [743.176, 749.116]}, {"ch": 4, "lid": "N056", "start": 754.52, "end": 761.5, "hold": {"start": 761.766, "dur": 4.0, "end": 765.766}, "kind": "choice_q", "data": {"title": "Quick Check", "q": "Both funds have SD = 6. Which do you pick?", "opts": ["Return 8%", "Return 12%"], "reveal": -1}, "t0": 754.52, "t1": 766.04, "sents": [755.316]}, {"ch": 4, "lid": "N057", "start": 766.04, "end": 768.36, "hold": null, "kind": "single_card", "data": {"title": "Answer", "card_title": "Pick 12%", "body": ["Same risk · Higher return"], "tone": "teal"}, "t0": 766.04, "t1": 768.36, "sents": [766.856]}, {"ch": 4, "lid": "N058", "start": 768.36, "end": 779.46, "hold": null, "kind": "bell", "data": {"title": "The Normal Bell Curve", "mode": 0}, "t0": 768.36, "t1": 780.02, "sents": [768.356, 771.016, 774.496]}, {"ch": 4, "lid": "N059", "start": 780.02, "end": 791.36, "hold": null, "kind": "bell", "data": {"title": "Three Numbers to Remember", "mode": 3}, "t0": 780.02, "t1": 791.72, "sents": [780.016, 782.016]}, {"ch": 4, "lid": "N060", "start": 791.72, "end": 798.5, "hold": null, "kind": "bell", "data": {"title": "1 → 68% · 2 → 95% · 3 → 99.7%", "mode": 3}, "t0": 791.72, "t1": 799.02, "sents": [793.116, 794.551, 795.985]}, {"ch": 4, "lid": "N061", "start": 799.02, "end": 810.14, "hold": {"start": 810.316, "dur": 6.0, "end": 816.316}, "kind": "single_card", "data": {"title": "Try It · Branch C", "card_title": "Mean ₹5,000 · SD ₹2,000", "body": ["95% of days lie between what two amounts?"], "tone": "dark"}, "t0": 799.02, "t1": 816.5, "sents": [799.436, 805.236]}, {"ch": 4, "lid": "N062", "start": 816.5, "end": 827.67, "hold": null, "kind": "steps", "data": {"title": "Branch C · 95% Range (±2 SD)", "steps": [{"text": "2 SD = 2 × ₹2,000 = ₹4,000", "tone": "dark"}, {"text": "5,000 − 4,000 = ₹1,000", "tone": "gold"}, {"text": "5,000 + 4,000 = ₹9,000  (₹1k to ₹9k)", "tone": "teal"}], "active": 2}, "t0": 816.5, "t1": 827.67, "sents": [816.5, 818.46, 819.9]}, {"ch": 4, "lid": "N063", "start": 827.67, "end": 836.48, "hold": null, "kind": "bell", "data": {"title": "Risk Managers Watch One Tail", "mode": 4}, "t0": 827.67, "t1": 836.9, "sents": [827.669, 831.916]}, {"ch": 4, "lid": "N063a", "start": 836.9, "end": 854.16, "hold": null, "kind": "single_card", "data": {"title": "Downside Potential", "card_title": "Losses Only (One Tail)", "body": ["Sensitivity + Volatility inside it", "Says the most about risk"], "tone": "coral"}, "t0": 836.9, "t1": 854.36, "sents": [836.896, 840.916, 844.796]}, {"ch": 4, "lid": "N064", "start": 854.36, "end": 870.62, "hold": null, "kind": "two_cards", "data": {"title": "One-Tail Multipliers (Given in Exam)", "left": {"title": "95% One-Tail", "body": ["1.65 SDs"], "tone": "gold"}, "right": {"title": "99% One-Tail", "body": ["2.33 SDs", "Basel 1996 VaR"], "tone": "teal"}}, "t0": 854.36, "t1": 871.14, "sents": [854.356, 864.856]}, {"ch": 4, "lid": "N065", "start": 871.14, "end": 877.98, "hold": {"start": 878.156, "dur": 4.0, "end": 882.156}, "kind": "single_card", "data": {"title": "Quick Check · 1 of 2", "card_title": "Within 1 SD of Mean", "body": ["What share of outcomes?"], "tone": "dark"}, "t0": 871.14, "t1": 882.33, "sents": [871.136, 874.216]}, {"ch": 4, "lid": "N066", "start": 882.33, "end": 895.6, "hold": {"start": 895.866, "dur": 6.0, "end": 901.866}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "q": "Less risk per unit of return?", "opts": ["Fund X: Mean 20 · SD 8", "Fund Y: Mean 10 · SD 5"], "reveal": -1, "prev_ans": "1: About 68%"}, "t0": 882.33, "t1": 902.14, "sents": [882.331, 885.496, 892.916]}, {"ch": 4, "lid": "N067", "start": 902.14, "end": 911.12, "hold": null, "kind": "steps", "data": {"title": "Fund X or Fund Y?", "steps": [{"text": "Fund X: 8 ÷ 20 = 0.40", "tone": "dark"}, {"text": "Fund Y: 5 ÷ 10 = 0.50", "tone": "dark"}, {"text": "0.40 is lower  →  Fund X", "tone": "teal"}], "active": 2}, "t0": 902.14, "t1": 911.76, "sents": [902.14, 906.2, 909.0]}, {"ch": 4, "lid": "N068", "start": 911.76, "end": 920.78, "hold": {"start": 921.066, "dur": 1.0, "end": 922.066}, "kind": "single_card", "data": {"title": "Chapter 3 Anchor", "card_title": "CV = SD ÷ Mean", "body": ["Same mean → lower SD", "Both differ → lower CV wins"], "tone": "gold"}, "t0": 911.76, "t1": 922.36, "sents": [911.756]}, {"ch": 4, "lid": "N069", "start": 922.36, "end": 926.58, "hold": {"start": 926.856, "dur": 3.0, "end": 929.856}, "kind": "single_card", "data": {"title": "Chapter 4 · Volatility Over Time", "card_title": "The Most Asked Sum", "body": ["Scaling across time periods"], "tone": "gold"}, "t0": 922.36, "t1": 930.14, "sents": [922.356]}];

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
  root.B03_CHAPTERS[4] = {
    t0: 668.46,
    t1: 930.14,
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
