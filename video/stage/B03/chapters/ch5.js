// CAIIB BFM B03 - Chapter 5
(function (root) {
  const SCREENS = [{"ch": 5, "lid": "N071", "start": 930.14, "end": 935.9, "hold": null, "kind": "single_card", "data": {"title": "What Is Volatility?", "card_title": "SD of Returns Over a Period", "body": ["Day · Month · Year"], "tone": "gold"}, "t0": 930.14, "t1": 936.38, "sents": [930.136]}, {"ch": 5, "lid": "N071a", "start": 936.38, "end": 944.86, "hold": null, "kind": "single_card", "data": {"title": "In Risk Management", "card_title": "Width of Swing Around Average", "body": ["Measured by Standard Deviation"], "tone": "teal"}, "t0": 936.38, "t1": 945.48, "sents": [936.376]}, {"ch": 5, "lid": "N071b", "start": 945.48, "end": 959.44, "hold": null, "kind": "two_cards", "data": {"title": "More Volatile vs Less Volatile", "left": {"title": "More Volatile", "body": ["500 · 550 · 460", "Far from mean"], "tone": "coral"}, "right": {"title": "Less Volatile", "body": ["500 · 505 · 498", "Close to mean"], "tone": "teal"}}, "t0": 945.48, "t1": 959.88, "sents": [945.476, 957.296]}, {"ch": 5, "lid": "N071c", "start": 959.88, "end": 971.12, "hold": null, "kind": "two_cards", "data": {"title": "Two Halves of Volatility", "left": {"title": "Sensitivity", "body": ["How strongly position reacts"], "tone": "gold"}, "right": {"title": "Market Move", "body": ["How restless the rate is"], "tone": "teal"}}, "t0": 959.88, "t1": 971.12, "sents": [959.876, 962.416, 965.396, 968.456]}, {"ch": 5, "lid": "N071d", "start": 971.12, "end": 982.56, "hold": null, "kind": "two_cards", "data": {"title": "Bank's Dollar Position", "left": {"title": "Restless Rupee", "body": ["Rate jumps on news"], "tone": "teal"}, "right": {"title": "Dollars Held", "body": ["Size of bank's position"], "tone": "gold"}}, "t0": 971.12, "t1": 983.0, "sents": [971.116, 973.216, 977.396, 979.896]}, {"ch": 5, "lid": "N072", "start": 983.0, "end": 995.9, "hold": {"start": 996.086, "dur": 4.0, "end": 1000.086}, "kind": "choice_q", "data": {"title": "Daily 1% · 250 Trading Days", "q": "What is the annual volatility?", "opts": ["250%", "Much smaller"], "reveal": -1}, "t0": 983.0, "t1": 1000.28, "sents": [984.636, 987.156]}, {"ch": 5, "lid": "N073", "start": 1000.28, "end": 1006.6, "hold": null, "kind": "single_card", "data": {"title": "The Square-Root-of-Time Rule", "card_title": "Grows with √Time", "body": ["NOT with Time"], "tone": "gold"}, "t0": 1000.28, "t1": 1006.96, "sents": [1001.936, 1004.656]}, {"ch": 5, "lid": "N074", "start": 1006.96, "end": 1018.4, "hold": null, "kind": "two_cards", "data": {"title": "Why √Time? (Independent Days)", "left": {"title": "Variance", "body": ["Adds day by day (× T)"], "tone": "gold"}, "right": {"title": "SD / Volatility", "body": ["Grows with √T"], "tone": "teal"}}, "t0": 1006.96, "t1": 1018.64, "sents": [1006.956, 1011.876]}, {"ch": 5, "lid": "N075", "start": 1018.64, "end": 1028.48, "hold": null, "kind": "steps", "data": {"title": "1% Daily → Annual (250 Days)", "steps": [{"text": "√250 = 15.81", "tone": "gold"}, {"text": "15.81 × 1% = 15.8% (Not 250%!)", "tone": "teal"}], "active": 1}, "t0": 1018.64, "t1": 1029.12, "sents": [1018.636, 1023.576, 1025.116]}, {"ch": 5, "lid": "N076", "start": 1029.12, "end": 1033.3, "hold": null, "kind": "single_card", "data": {"title": "Remember", "card_title": "Multiply by √Days", "body": ["Take the square root first"], "tone": "gold"}, "t0": 1029.12, "t1": 1033.82, "sents": [1029.116]}, {"ch": 5, "lid": "N077", "start": 1033.82, "end": 1038.26, "hold": {"start": 1038.526, "dur": 4.0, "end": 1042.526}, "kind": "choice_q", "data": {"title": "Quick Test · 4 Days", "q": "Over 4 days, volatility goes up:", "opts": ["2 times (doubles)", "4 times"], "reveal": -1}, "t0": 1033.82, "t1": 1042.8, "sents": [1034.656]}, {"ch": 5, "lid": "N078", "start": 1042.8, "end": 1045.72, "hold": null, "kind": "single_card", "data": {"title": "Answer", "card_title": "It Doubles (× 2)", "body": ["√4 = 2"], "tone": "teal"}, "t0": 1042.8, "t1": 1046.18, "sents": [1043.936]}, {"ch": 5, "lid": "N079", "start": 1046.18, "end": 1062.38, "hold": null, "kind": "steps", "data": {"title": "Worked Example · 1.2% Daily", "steps": [{"text": "√250 ≈ 15.81", "tone": "dark"}, {"text": "15.81 × 1.2% ≈ 18.97% / year", "tone": "teal"}], "active": 1}, "t0": 1046.18, "t1": 1062.38, "sents": [1046.176, 1052.996]}, {"ch": 5, "lid": "N080", "start": 1062.38, "end": 1072.06, "hold": {"start": 1072.366, "dur": 2.0, "end": 1074.366}, "kind": "single_card", "data": {"title": "Now Backwards · Year to 10 Days", "card_title": "Annual 20% · 250 Days", "body": ["Find 10-day volatility"], "tone": "gold"}, "t0": 1062.38, "t1": 1074.68, "sents": [1062.376, 1070.776]}, {"ch": 5, "lid": "N081", "start": 1074.68, "end": 1087.46, "hold": {"start": 1087.636, "dur": 10.0, "end": 1097.636}, "kind": "steps", "data": {"title": "Your Turn · Finish It", "steps": [{"text": "10 ÷ 250 = 0.04", "tone": "dark"}, {"text": "Press √0.04, then × 20  (Pause if needed)", "tone": "gold"}], "active": 1}, "t0": 1074.68, "t1": 1097.81, "sents": [1074.676, 1078.216, 1082.396]}, {"ch": 5, "lid": "N082", "start": 1097.81, "end": 1112.1, "hold": null, "kind": "steps", "data": {"title": "Check · Two Ways, Same Answer", "steps": [{"text": "√0.04 = 0.2  →  0.2 × 20 = 4%", "tone": "teal"}, {"text": "Or: 250 ÷ 10 = 25 → √25 = 5 → 20 ÷ 5 = 4%", "tone": "gold"}], "active": 0}, "t0": 1097.81, "t1": 1112.52, "sents": [1097.811, 1100.856, 1103.016]}, {"ch": 5, "lid": "N083", "start": 1112.52, "end": 1121.76, "hold": null, "kind": "single_card", "data": {"title": "Watch the Slip", "card_title": "0.8% = Divided by 25, Not √25", "body": ["Always take the root first"], "tone": "coral"}, "t0": 1112.52, "t1": 1122.32, "sents": [1112.516, 1116.756, 1120.116]}, {"ch": 5, "lid": "N084", "start": 1122.32, "end": 1133.46, "hold": {"start": 1133.666, "dur": 8.0, "end": 1141.666}, "kind": "single_card", "data": {"title": "Many Days → 1 Day", "card_title": "49-Day Volatility = 35%", "body": ["What is 1-day volatility?"], "tone": "dark"}, "t0": 1122.32, "t1": 1141.88, "sents": [1122.316, 1127.236, 1130.476]}, {"ch": 5, "lid": "N085", "start": 1141.88, "end": 1149.5, "hold": null, "kind": "steps", "data": {"title": "Check · 49 Days to 1 Day", "steps": [{"text": "√49 = 7", "tone": "gold"}, {"text": "35% ÷ 7 = 5%  (Not 35 ÷ 49)", "tone": "teal"}], "active": 1}, "t0": 1141.88, "t1": 1150.04, "sents": [1141.876, 1143.628, 1146.996]}, {"ch": 5, "lid": "N085a", "start": 1150.04, "end": 1160.26, "hold": null, "kind": "single_card", "data": {"title": "Exam Frequency", "card_title": "Tested Through Dec 2026", "body": ["Down to 1 day · Up to multi-day"], "tone": "gold"}, "t0": 1150.04, "t1": 1160.72, "sents": [1150.036]}, {"ch": 5, "lid": "N085b", "start": 1160.72, "end": 1176.18, "hold": null, "kind": "single_card", "data": {"title": "Typed-Answer Trap", "card_title": "Watch the Two Scaling Traps", "body": ["Never divide by days directly", "64 → 1 day: use √64 (not 252)"], "tone": "coral"}, "t0": 1160.72, "t1": 1176.7, "sents": [1160.716, 1166.916]}, {"ch": 5, "lid": "N086", "start": 1176.7, "end": 1189.0, "hold": null, "kind": "steps", "data": {"title": "The Three Scaling Moves", "steps": [{"text": "Short → Long:  × √Days", "tone": "gold"}, {"text": "Long → Short:  ÷ √Days", "tone": "teal"}, {"text": "Year → n Days: × √(n ÷ Year Days)", "tone": "gold"}], "active": 2}, "t0": 1176.7, "t1": 1189.0, "sents": [1177.716, 1181.136, 1183.596]}, {"ch": 5, "lid": "N087", "start": 1189.0, "end": 1200.56, "hold": null, "kind": "single_card", "data": {"title": "Trading Days in a Year", "card_title": "250 · 252 · 365", "body": ["Always use what the question gives"], "tone": "gold"}, "t0": 1189.0, "t1": 1200.88, "sents": [1188.996]}, {"ch": 5, "lid": "N088", "start": 1200.88, "end": 1211.96, "hold": null, "kind": "single_card", "data": {"title": "Real Banking Use", "card_title": "Basel 1996 Market Risk", "body": ["Scale short-period VaR to 10 days × √10"], "tone": "teal"}, "t0": 1200.88, "t1": 1212.46, "sents": [1200.876, 1203.476]}, {"ch": 5, "lid": "N089", "start": 1212.46, "end": 1218.6, "hold": {"start": 1218.926, "dur": 6.0, "end": 1224.926}, "kind": "single_card", "data": {"title": "Quick Check · 1 of 2", "card_title": "Daily Vol = 0.8%", "body": ["What is 16-day volatility?"], "tone": "dark"}, "t0": 1212.46, "t1": 1225.26, "sents": [1214.116, 1216.796]}, {"ch": 5, "lid": "N090", "start": 1225.26, "end": 1238.26, "hold": {"start": 1238.556, "dur": 4.0, "end": 1242.556}, "kind": "choice_q", "data": {"title": "Quick Check · 2 of 2", "q": "Variance grows with T; SD grows with √T.", "opts": ["True", "False"], "reveal": -1, "prev_ans": "1: √16 = 4 → 4 × 0.8 = 3.2%"}, "t0": 1225.26, "t1": 1242.86, "sents": [1225.256, 1231.656]}, {"ch": 5, "lid": "N091", "start": 1242.86, "end": 1245.16, "hold": null, "kind": "single_card", "data": {"title": "Answer", "card_title": "True", "body": ["When days move independently"], "tone": "teal"}, "t0": 1242.86, "t1": 1245.78, "sents": [1242.856]}, {"ch": 5, "lid": "N092", "start": 1245.78, "end": 1254.19, "hold": {"start": 1254.346, "dur": 1.0, "end": 1255.346}, "kind": "single_card", "data": {"title": "Chapter 4 Anchor", "card_title": "Root First, Then × or ÷", "body": ["Volatility scales with √Time"], "tone": "gold"}, "t0": 1245.78, "t1": 1255.51, "sents": [1245.776]}];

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
        tone: curTone, titleSize: 46, bodySize: 42, align: "center",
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
      const actIdx = (nSteps === 1 || inHold || si >= nSteps - 1)
        ? (totalSt - 1)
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
  root.B03_CHAPTERS[5] = {
    t0: 930.14,
    t1: 1255.51,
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
