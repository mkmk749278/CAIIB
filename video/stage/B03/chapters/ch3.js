// CAIIB BFM B03 - Chapter 3
(function (root) {
  const SCREENS = [{"ch": 3, "lid": "N026", "start": 245.26, "end": 248.54, "hold": {"start": 248.79, "dur": 3.0, "end": 251.79}, "kind": "table", "data": {"title": "Branch A · Square the Deviations", "rows": [["4", "−1", "?"], ["6", "+1", ""], ["5", "0", ""], ["3", "−2", ""], ["7", "+2", ""]], "show_col": 3, "footer": "What is (−1)² ?"}, "t0": 245.26, "t1": 252.04, "sents": [245.26]}, {"ch": 3, "lid": "N027", "start": 252.04, "end": 260.86, "hold": null, "kind": "table", "data": {"title": "Sign Goes Away", "rows": [["4", "−1", "1"], ["6", "+1", ""], ["5", "0", ""], ["3", "−2", ""], ["7", "+2", ""]], "show_col": 3, "footer": "1 × 1 = 1"}, "t0": 252.04, "t1": 261.34, "sents": [252.72, 256.12]}, {"ch": 3, "lid": "N028", "start": 261.34, "end": 275.34, "hold": {"start": 275.56, "dur": 4.0, "end": 279.56}, "kind": "table", "data": {"title": "Add the Five Squares", "rows": [["4", "−1", "1"], ["6", "+1", "1"], ["5", "0", "0"], ["3", "−2", "4"], ["7", "+2", "4"]], "show_col": 3, "footer": "1 + 1 + 0 + 4 + 4 = ?"}, "t0": 261.34, "t1": 279.78, "sents": [261.34, 269.68]}, {"ch": 3, "lid": "N029", "start": 279.78, "end": 290.98, "hold": null, "kind": "steps", "data": {"title": "Branch A · Variance", "steps": [{"text": "Sum of squares = 10", "tone": "dark"}, {"text": "Variance = 10 ÷ 5 = 2", "tone": "gold"}], "active": 1}, "t0": 279.78, "t1": 291.32, "sents": [280.48, 282.08, 284.42, 287.82]}, {"ch": 3, "lid": "N030", "start": 291.32, "end": 296.06, "hold": null, "kind": "single_card", "data": {"title": "Key Definition", "card_title": "Variance", "body": ["Average of squared deviations"], "tone": "gold"}, "t0": 291.32, "t1": 296.56, "sents": [291.32]}, {"ch": 3, "lid": "N031", "start": 296.56, "end": 302.68, "hold": {"start": 303.09, "dur": 4.0, "end": 307.09}, "kind": "single_card", "data": {"title": "Watch the Unit", "card_title": "Shortfalls in ₹ thousand", "body": ["Variance = 2", "What is the unit?"], "tone": "dark"}, "t0": 296.56, "t1": 307.5, "sents": [297.94]}, {"ch": 3, "lid": "N032", "start": 307.5, "end": 318.34, "hold": null, "kind": "two_cards", "data": {"title": "Variance Sits in Squared Units", "left": {"title": "Classic Slip", "body": ["₹2,000", "Wrong unit"], "tone": "coral", "strike": true}, "right": {"title": "True Unit", "body": ["(₹ thousand)²", "Squared units"], "tone": "gold"}}, "t0": 307.5, "t1": 318.8, "sents": [307.5, 309.46, 315.9]}, {"ch": 3, "lid": "N032a", "start": 318.8, "end": 331.42, "hold": null, "kind": "single_card", "data": {"title": "Exam Trap", "card_title": "Watch the Options", "body": ["Variance has NO square root", "Don't read variance as rupees"], "tone": "coral"}, "t0": 318.8, "t1": 331.8, "sents": [318.8, 327.3]}, {"ch": 3, "lid": "N032b", "start": 331.8, "end": 348.76, "hold": null, "kind": "two_cards", "data": {"title": "Variance vs Standard Deviation", "left": {"title": "Variance", "body": ["No square root", "Squared units"], "tone": "gold"}, "right": {"title": "Standard Deviation", "body": ["Takes √", "Real units · √(<1) > Var"], "tone": "teal"}}, "t0": 331.8, "t1": 349.04, "sents": [331.8, 342.1]}, {"ch": 3, "lid": "N033", "start": 349.04, "end": 357.84, "hold": null, "kind": "steps", "data": {"title": "Standard Deviation (SD / σ)", "steps": [{"text": "SD (σ) = √Variance", "tone": "dark"}, {"text": "Press: 2  then  √", "tone": "gold"}], "active": 1}, "t0": 349.04, "t1": 358.26, "sents": [349.04, 352.02, 356.24]}, {"ch": 3, "lid": "N034", "start": 358.26, "end": 365.16, "hold": null, "kind": "steps", "data": {"title": "Branch A · Standard Deviation", "steps": [{"text": "Variance = 2 (₹k)²", "tone": "dark"}, {"text": "SD = √2 ≈ ₹1.41 thousand", "tone": "teal"}], "active": 1}, "t0": 358.26, "t1": 365.54, "sents": [359.98]}, {"ch": 3, "lid": "N035", "start": 365.54, "end": 374.04, "hold": null, "kind": "table", "data": {"title": "Branch B · Mean = 5", "rows": [["1", "−4", ""], ["9", "+4", ""], ["2", "−3", ""], ["10", "+5", ""], ["3", "−2", ""]], "show_col": 2, "footer": "Deviations ready"}, "t0": 365.54, "t1": 374.54, "sents": [365.54, 369.2]}, {"ch": 3, "lid": "N036", "start": 374.54, "end": 385.52, "hold": {"start": 385.64, "dur": 12.0, "end": 397.64}, "kind": "table", "data": {"title": "Your Turn · Finish Branch B", "rows": [["1", "−4", "16"], ["9", "+4", "16"], ["2", "−3", "9"], ["10", "+5", "25"], ["3", "−2", "4"]], "show_col": 3, "footer": "Add · ÷ 5 · √  (Pause if needed)"}, "t0": 374.54, "t1": 397.76, "sents": [374.54, 378.82, 382.64]}, {"ch": 3, "lid": "N037", "start": 397.76, "end": 407.08, "hold": null, "kind": "steps", "data": {"title": "Branch B · Check", "steps": [{"text": "Sum of squares = 70", "tone": "dark"}, {"text": "Variance = 70 ÷ 5 = 14", "tone": "gold"}, {"text": "SD = √14 ≈ 3.74", "tone": "teal"}], "active": 2}, "t0": 397.76, "t1": 407.7, "sents": [397.76, 399.533, 403.18]}, {"ch": 3, "lid": "N038", "start": 407.7, "end": 422.56, "hold": null, "kind": "two_cards", "data": {"title": "Opening Puzzle Solved", "left": {"title": "Branch A", "body": ["Mean ₹5k", "SD ₹1.41k"], "tone": "gold"}, "right": {"title": "Branch B", "body": ["Mean ₹5k", "SD ₹3.74k · 2×+ swing"], "tone": "teal"}}, "t0": 407.7, "t1": 423.02, "sents": [407.7, 412.46]}, {"ch": 3, "lid": "N039", "start": 423.02, "end": 428.8, "hold": null, "kind": "single_card", "data": {"title": "Why SD Measures Risk", "card_title": "Typical Swing Around Mean", "body": ["Larger SD = Wider swing"], "tone": "teal"}, "t0": 423.02, "t1": 429.38, "sents": [423.02]}, {"ch": 3, "lid": "N040", "start": 429.38, "end": 444.98, "hold": {"start": 445.24, "dur": 15.0, "end": 460.24}, "kind": "single_card", "data": {"title": "Your Turn · Bond Returns (%)", "card_title": "3, −2, 4, 1, −1", "body": ["Find Mean, Variance & SD", "Pause video · 3-column table"], "tone": "dark"}, "t0": 429.38, "t1": 460.5, "sents": [429.38, 430.66, 439.12]}, {"ch": 3, "lid": "N041", "start": 460.5, "end": 474.22, "hold": null, "kind": "table", "data": {"title": "Bond Returns · Check (Mean = 1)", "rows": [["3", "+2", "4"], ["−2", "−3", "9"], ["4", "+3", "9"], ["1", "0", "0"], ["−1", "−2", "4"]], "show_col": 3, "footer": "Sum of values = 5 → Mean = 1"}, "t0": 460.5, "t1": 474.22, "sents": [461.6, 464.44, 470.2]}, {"ch": 3, "lid": "N042", "start": 474.22, "end": 486.66, "hold": null, "kind": "steps", "data": {"title": "Bond Returns · Variance & SD", "steps": [{"text": "Sum of squares = 26", "tone": "dark"}, {"text": "Variance = 26 ÷ 5 = 5.2", "tone": "gold"}, {"text": "SD = √5.2 ≈ 2.28%", "tone": "teal"}], "active": 2}, "t0": 474.22, "t1": 487.12, "sents": [474.22, 476.68, 480.36, 484.1]}, {"ch": 3, "lid": "N043", "start": 487.12, "end": 505.34, "hold": null, "kind": "two_cards", "data": {"title": "Population (n) vs Sample (n − 1)", "left": {"title": "Full Set (Default)", "body": ["Divide by n (5)", "SD = 2.28%"], "tone": "teal"}, "right": {"title": "Only If 'Sample'", "body": ["Divide by n − 1 (4)", "SD = 2.55%"], "tone": "gold"}}, "t0": 487.12, "t1": 505.74, "sents": [487.12, 491.64, 494.82, 497.88, 502.04]}, {"ch": 3, "lid": "N044", "start": 505.74, "end": 513.12, "hold": null, "kind": "single_card", "data": {"title": "Shortcut Formula", "card_title": "Var = Mean(x²) − (Mean)²", "body": ["Great when mean is not round"], "tone": "gold"}, "t0": 505.74, "t1": 513.58, "sents": [505.74, 509.56]}, {"ch": 3, "lid": "N045", "start": 513.58, "end": 533.52, "hold": null, "kind": "steps", "data": {"title": "Shortcut on Bond Returns", "steps": [{"text": "Squares: 9, 4, 16, 1, 1 → Sum 31", "tone": "dark"}, {"text": "31 ÷ 5 = 6.2", "tone": "dark"}, {"text": "6.2 − 1² = 5.2 (Same!)", "tone": "teal"}], "active": 2}, "t0": 513.58, "t1": 533.94, "sents": [513.58, 520.2, 526.86]}, {"ch": 3, "lid": "N045a", "start": 533.94, "end": 540.8, "hold": null, "kind": "single_card", "data": {"title": "Exam Form · June 2026", "card_title": "Returns with Probabilities", "body": ["Not equal weights", "Probabilities add to 1"], "tone": "gold"}, "t0": 533.94, "t1": 541.42, "sents": [533.9, 539.1]}, {"ch": 3, "lid": "N045b", "start": 541.42, "end": 554.92, "hold": null, "kind": "steps", "data": {"title": "Probability-Weighted Formula", "steps": [{"text": "Expected Return = Σ (Return × p)", "tone": "gold"}, {"text": "Variance = Σ (Deviation² × p)", "tone": "teal"}], "active": 1}, "t0": 541.42, "t1": 554.92, "sents": [541.4, 549.7]}, {"ch": 3, "lid": "N045c", "start": 554.92, "end": 565.1, "hold": null, "kind": "single_card", "data": {"title": "Why Weight by Probability?", "card_title": "Likely Beats Rare", "body": ["Weight by p instead of ÷ n"], "tone": "gold"}, "t0": 554.92, "t1": 566.02, "sents": [554.92]}, {"ch": 3, "lid": "N045d", "start": 566.02, "end": 575.16, "hold": null, "kind": "two_cards", "data": {"title": "Worked Example · Probabilities", "left": {"title": "Boom", "body": ["Return: 18%", "Prob: 0.2"], "tone": "gold"}, "right": {"title": "Slowdown", "body": ["Return: 8%", "Prob: 0.8"], "tone": "teal"}}, "t0": 566.02, "t1": 575.56, "sents": [566.02]}, {"ch": 3, "lid": "N045e", "start": 575.56, "end": 584.84, "hold": null, "kind": "steps", "data": {"title": "Step 1 · Expected Return", "steps": [{"text": "18 × 0.2 = 3.6", "tone": "dark"}, {"text": "8 × 0.8 = 6.4", "tone": "dark"}, {"text": "Total = 10%", "tone": "teal"}], "active": 2}, "t0": 575.56, "t1": 584.84, "sents": [575.6, 579.8, 583.0]}, {"ch": 3, "lid": "N045f", "start": 584.84, "end": 590.96, "hold": null, "kind": "two_cards", "data": {"title": "Step 2 · Deviations from 10%", "left": {"title": "Boom (18%)", "body": ["Dev: +8", "Square: 64"], "tone": "gold"}, "right": {"title": "Slowdown (8%)", "body": ["Dev: −2", "Square: 4"], "tone": "teal"}}, "t0": 584.84, "t1": 591.4, "sents": [584.84]}, {"ch": 3, "lid": "N045g", "start": 591.4, "end": 607.28, "hold": null, "kind": "steps", "data": {"title": "Step 3 · Weighted Variance & SD", "steps": [{"text": "64 × 0.2 = 12.8", "tone": "dark"}, {"text": "4 × 0.8 = 3.2", "tone": "dark"}, {"text": "Variance = 12.8 + 3.2 = 16 (%²)", "tone": "gold"}, {"text": "SD = √16 = 4%", "tone": "teal"}], "active": 3}, "t0": 591.4, "t1": 607.28, "sents": [591.4, 597.3, 600.7, 604.2]}, {"ch": 3, "lid": "N045h", "start": 607.28, "end": 615.46, "hold": null, "kind": "single_card", "data": {"title": "Watch the Trap", "card_title": "Do NOT Divide by 2", "body": ["Probabilities already sum to 1"], "tone": "coral"}, "t0": 607.28, "t1": 615.88, "sents": [607.28]}, {"ch": 3, "lid": "N045i", "start": 615.88, "end": 623.36, "hold": null, "kind": "single_card", "data": {"title": "Same Table Works Everywhere", "card_title": "One Method", "body": ["Bond returns · Cash inflows · Stock prices"], "tone": "gold"}, "t0": 615.88, "t1": 623.94, "sents": [615.88]}, {"ch": 3, "lid": "N046", "start": 623.94, "end": 629.28, "hold": {"start": 629.7, "dur": 4.0, "end": 633.7}, "kind": "single_card", "data": {"title": "Quick Check · 1 of 2", "card_title": "Variance = 9 (%²)", "body": ["What is the SD?"], "tone": "dark"}, "t0": 623.94, "t1": 634.12, "sents": [623.94, 625.66]}, {"ch": 3, "lid": "N047", "start": 634.12, "end": 644.68, "hold": {"start": 644.91, "dur": 4.0, "end": 648.91}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "q": "Same mean return. Which is less risky?", "opts": ["SD = 4", "SD = 6"], "reveal": -1, "prev_ans": "1: SD = √9 = 3%"}, "t0": 634.12, "t1": 649.14, "sents": [634.12, 637.56, 643.46]}, {"ch": 3, "lid": "N048", "start": 649.14, "end": 653.24, "hold": null, "kind": "single_card", "data": {"title": "Answer", "card_title": "SD = 4 Is Less Risky", "body": ["Same return · Smaller swing"], "tone": "teal"}, "t0": 649.14, "t1": 653.64, "sents": [649.14]}, {"ch": 3, "lid": "N049", "start": 653.64, "end": 663.56, "hold": {"start": 663.94, "dur": 1.0, "end": 664.94}, "kind": "two_cards", "data": {"title": "Chapter 2 Anchor", "left": {"title": "Variance", "body": ["Avg squared dev", "Squared units"], "tone": "gold"}, "right": {"title": "SD (σ)", "body": ["√Variance", "Real units"], "tone": "teal"}}, "t0": 653.64, "t1": 665.32, "sents": [653.64]}, {"ch": 3, "lid": "N050", "start": 665.32, "end": 666.88, "hold": {"start": 667.456, "dur": 1.0, "end": 668.456}, "kind": "single_card", "data": {"title": "Halfway", "card_title": "Stretch Your Fingers", "body": ["Chapters 1 & 2 complete"], "tone": "gold"}, "t0": 665.32, "t1": 668.46, "sents": []}];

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
  root.B03_CHAPTERS[3] = {
    t0: 245.26,
    t1: 668.46,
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
