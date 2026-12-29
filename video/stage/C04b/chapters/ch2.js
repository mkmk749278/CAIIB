// CAIIB BFM C04b - Chapter 2
(function (root) {
  const SCREENS = [{"ch": 2, "lid": "N011", "start": 86.18, "end": 96.7, "hold": null, "kind": "two_cards", "data": {"title": "Two Centralised Payment Systems", "left": {"title": "RTGS", "body": ["Owned & run by RBI"], "tone": "gold"}, "right": {"title": "NEFT", "body": ["Owned & run by RBI"], "tone": "teal"}}, "t0": 86.18, "t1": 96.7, "sents": [86.18, 90.62]}, {"ch": 2, "lid": "N012", "start": 96.7, "end": 105.0, "hold": null, "kind": "single_card", "data": {"title": "RTGS · Real Time Gross Settlement", "card_title": "Continuous · One by One", "body": ["Zero netting"], "tone": "gold"}, "t0": 96.7, "t1": 105.62, "sents": [96.7, 100.34]}, {"ch": 2, "lid": "N013", "start": 105.62, "end": 113.74, "hold": null, "kind": "single_card", "data": {"title": "Direct in RBI's Books", "card_title": "Final & Irrevocable", "body": ["The moment it posts"], "tone": "teal"}, "t0": 105.62, "t1": 114.42, "sents": [105.62]}, {"ch": 2, "lid": "N014", "start": 114.42, "end": 121.02, "hold": null, "kind": "two_cards", "data": {"title": "RTGS Amount Limits", "left": {"title": "Minimum", "body": ["₹2 Lakh"], "tone": "gold"}, "right": {"title": "Maximum", "body": ["No RBI ceiling"], "tone": "teal"}}, "t0": 114.42, "t1": 121.56, "sents": [114.42]}, {"ch": 2, "lid": "N014a", "start": 121.56, "end": 127.88, "hold": null, "kind": "single_card", "data": {"title": "Who Uses RTGS?", "card_title": "Interbank + Customer Transfers", "body": ["Real time · Zero netting all day"], "tone": "dark"}, "t0": 121.56, "t1": 128.56, "sents": [121.56]}, {"ch": 2, "lid": "N014b", "start": 128.56, "end": 140.1, "hold": null, "kind": "single_card", "data": {"title": "Exam Trap · July 2024", "card_title": "RTGS Is NEVER Day-End Net", "body": ["Planted false statement in exam"], "tone": "coral"}, "t0": 128.56, "t1": 140.78, "sents": [128.56, 137.32]}, {"ch": 2, "lid": "N015", "start": 140.78, "end": 149.12, "hold": null, "kind": "two_cards", "data": {"title": "RTGS Key Dates", "left": {"title": "Began Live", "body": ["26 Mar 2004"], "tone": "gold"}, "right": {"title": "24 × 7 Since", "body": ["14 Dec 2020"], "tone": "teal"}}, "t0": 140.78, "t1": 149.12, "sents": [140.78]}, {"ch": 2, "lid": "N015a", "start": 149.12, "end": 171.0, "hold": null, "kind": "steps", "data": {"title": "RTGS Date Trap", "steps": [{"text": "Began live: 26 Mar 2004 (cust: 29 Apr)", "tone": "gold"}, {"text": "IIBF 'fully activated': Oct 2004", "tone": "coral"}, {"text": "Match the exact wording asked", "tone": "teal"}], "step_ts": [149.12, 161.56, 162.98]}, "t0": 149.12, "t1": 171.0, "sents": [149.12, 155.3, 162.98]}, {"ch": 2, "lid": "N015b", "start": 171.0, "end": 189.28, "hold": null, "kind": "two_cards", "data": {"title": "Owner vs Developer (Jul 2024)", "left": {"title": "RBI", "body": ["Owns & operates RTGS"], "tone": "gold"}, "right": {"title": "IDRBT", "body": ["Developed RTGS wires", "(Hyderabad)"], "tone": "teal"}}, "t0": 171.0, "t1": 189.66, "sents": [171.0, 175.92, 178.8]}, {"ch": 2, "lid": "N016", "start": 189.66, "end": 197.0, "hold": {"start": 197.23, "dur": 4.0, "end": 201.23}, "kind": "single_card", "data": {"title": "NEFT · Pause & Answer", "card_title": "National Electronic Funds Transfer", "body": ["Does NEFT settle one by one?"], "tone": "gold"}, "t0": 189.66, "t1": 201.46, "sents": [189.66, 193.94]}, {"ch": 2, "lid": "N017", "start": 201.46, "end": 209.52, "hold": null, "kind": "single_card", "data": {"title": "No · Deferred Net Settlement (DNS)", "card_title": "48 Half-Hourly Batches / Day", "body": ["Grouped and settled net"], "tone": "teal"}, "t0": 201.46, "t1": 210.06, "sents": [202.56]}, {"ch": 2, "lid": "N018", "start": 210.06, "end": 218.06, "hold": null, "kind": "two_cards", "data": {"title": "NEFT Schedule & Launch", "left": {"title": "24 × 7 Batches", "body": ["00:30 to 24:00", "All days"], "tone": "gold"}, "right": {"title": "Launched", "body": ["November 2005"], "tone": "teal"}}, "t0": 210.06, "t1": 218.72, "sents": [210.06, 215.62]}, {"ch": 2, "lid": "N019", "start": 218.72, "end": 223.0, "hold": {"start": 223.34, "dur": 4.0, "end": 227.34}, "kind": "single_card", "data": {"title": "NEFT Limits · Pause", "card_title": "RBI Min & Max for NEFT?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 218.72, "t1": 227.68, "sents": [218.72]}, {"ch": 2, "lid": "N020", "start": 227.68, "end": 234.92, "hold": null, "kind": "single_card", "data": {"title": "Answer · None Set by RBI", "card_title": "No Min · No Max", "body": ["Bank's Board may set own cap"], "tone": "teal"}, "t0": 227.68, "t1": 235.38, "sents": [228.28]}, {"ch": 2, "lid": "N021", "start": 235.38, "end": 243.92, "hold": null, "kind": "single_card", "data": {"title": "Walk-In Cash Exception", "card_title": "Max ₹50,000 per Transfer", "body": ["Non-account cash remittance via NEFT"], "tone": "coral"}, "t0": 235.38, "t1": 244.32, "sents": [235.38]}, {"ch": 2, "lid": "N022", "start": 244.32, "end": 252.24, "hold": null, "kind": "single_card", "data": {"title": "Credit-Push Only", "card_title": "Sender Pushes Funds Out", "body": ["Neither RTGS nor NEFT can pull"], "tone": "gold"}, "t0": 244.32, "t1": 252.68, "sents": [244.32]}, {"ch": 2, "lid": "N023", "start": 252.68, "end": 262.68, "hold": null, "kind": "steps", "data": {"title": "Shared Features · Name Lookup & IFSC", "steps": [{"text": "Free beneficiary name lookup", "tone": "gold"}, {"text": "11-char IFSC: 4 bank + 0 + 6 branch", "tone": "teal"}]}, "t0": 252.68, "t1": 263.22, "sents": [252.68]}, {"ch": 2, "lid": "N023a", "start": 263.22, "end": 268.94, "hold": null, "kind": "single_card", "data": {"title": "NEFT Credit Timeline", "card_title": "Within 2 Hours of Batch", "body": ["Must reach beneficiary account"], "tone": "teal"}, "t0": 263.22, "t1": 269.4, "sents": [263.22, 266.46]}, {"ch": 2, "lid": "N024", "start": 269.4, "end": 276.98, "hold": {"start": 277.21, "dur": 2.0, "end": 279.21}, "kind": "single_card", "data": {"title": "Processing Fees", "card_title": "RBI Waived Fees (Jul 2019)", "body": ["Online NEFT free for savings A/Cs"], "tone": "teal"}, "t0": 269.4, "t1": 279.44, "sents": [269.4]}, {"ch": 2, "lid": "N025", "start": 279.44, "end": 290.7, "hold": null, "kind": "single_card", "data": {"title": "Large Non-Individual Transfers", "card_title": "≥ ₹50 Crore → 20-Char LEI", "body": ["Applies to both RTGS & NEFT"], "tone": "gold"}, "t0": 279.44, "t1": 291.1, "sents": [279.44]}, {"ch": 2, "lid": "N026", "start": 291.1, "end": 306.36, "hold": null, "kind": "two_cards", "data": {"title": "LEIL & RTGS UTR Code", "left": {"title": "LEIL", "body": ["Issues LEI in India", "(CCIL subsidiary)"], "tone": "gold"}, "right": {"title": "RTGS UTR", "body": ["22-character", "transaction code"], "tone": "teal"}}, "t0": 291.1, "t1": 306.82, "sents": [291.1, 299.56]}, {"ch": 2, "lid": "N027", "start": 306.82, "end": 316.68, "hold": null, "kind": "two_cards", "data": {"title": "RTGS Service Timelines", "left": {"title": "Credit", "body": ["Within 30 minutes"], "tone": "teal"}, "right": {"title": "Return", "body": ["Within 1 hour or EOD", "(whichever earlier)"], "tone": "coral"}}, "t0": 306.82, "t1": 317.14, "sents": [306.82]}, {"ch": 2, "lid": "N028", "start": 317.14, "end": 324.68, "hold": null, "kind": "single_card", "data": {"title": "Delayed RTGS Return Penalty", "card_title": "Automatic: Repo Rate + 2%", "body": ["Paid automatically to customer"], "tone": "coral"}, "t0": 317.14, "t1": 324.68, "sents": [317.14]}, {"ch": 2, "lid": "N029", "start": 324.68, "end": 333.04, "hold": null, "kind": "single_card", "data": {"title": "Worked Compensation Sum", "card_title": "₹50 Lakh · 2 Days Late", "body": ["Closed account · RTGS return"], "tone": "gold"}, "t0": 324.68, "t1": 333.74, "sents": [324.68, 326.92]}, {"ch": 2, "lid": "N030", "start": 333.74, "end": 339.44, "hold": null, "kind": "single_card", "data": {"title": "Rate Calculation", "card_title": "6% Repo + 2% = 8% p.a.", "body": ["After December policy"], "tone": "gold"}, "t0": 333.74, "t1": 339.44, "sents": [333.74, 337.0]}, {"ch": 2, "lid": "N031", "start": 339.44, "end": 346.17, "hold": {"start": 346.416, "dur": 10.0, "end": 356.416}, "kind": "single_card", "data": {"title": "Your Turn · Pause & Key In", "card_title": "₹50,00,000 × 0.08 × 2 ÷ 365", "body": ["Compute exact compensation"], "tone": "gold"}, "t0": 339.44, "t1": 356.66, "sents": [340.6]}, {"ch": 2, "lid": "N032", "start": 356.66, "end": 366.72, "hold": null, "kind": "steps", "data": {"title": "Answer & Trap Check", "steps": [{"text": "Compensation = ₹2,191.78", "tone": "teal"}, {"text": "Trap: Bank Rate + 3% is for CRR, NOT RTGS", "tone": "coral"}]}, "t0": 356.66, "t1": 367.28, "sents": [356.661, 360.5]}, {"ch": 2, "lid": "N033", "start": 367.28, "end": 375.02, "hold": {"start": 375.31, "dur": 4.0, "end": 379.31}, "kind": "single_card", "data": {"title": "Quick Check 1 · Pause", "card_title": "Customer Sends ₹1.50 Lakh", "body": ["RTGS  or  NEFT ?"], "tone": "gold"}, "t0": 367.28, "t1": 379.6, "sents": [367.28, 369.14, 373.22]}, {"ch": 2, "lid": "N034", "start": 379.6, "end": 387.2, "hold": {"start": 387.73, "dur": 4.0, "end": 391.73}, "kind": "steps", "data": {"title": "Check 1 Answer · Check 2 (Pause)", "steps": [{"text": "Answer 1: NEFT (RTGS min is ₹2 lakh)", "tone": "teal"}, {"text": "Q2: How many NEFT batches daily?", "tone": "gold"}]}, "t0": 379.6, "t1": 392.26, "sents": [379.6, 383.92]}, {"ch": 2, "lid": "N035", "start": 392.26, "end": 399.58, "hold": {"start": 399.86, "dur": 4.0, "end": 403.86}, "kind": "steps", "data": {"title": "Check 2 Answer · Check 3 (Pause)", "steps": [{"text": "Answer 2: 48 half-hourly batches", "tone": "teal"}, {"text": "Q3: Company sends ₹60 cr via NEFT — LEI needed?", "tone": "gold"}]}, "t0": 392.26, "t1": 404.14, "sents": [393.92]}, {"ch": 2, "lid": "N036", "start": 404.14, "end": 418.78, "hold": null, "kind": "steps", "data": {"title": "Check 3 Answer · Rupee Pipes Recap", "steps": [{"text": "Yes · LEI mandatory ≥ ₹50 cr (RTGS & NEFT)", "tone": "teal"}, {"text": "RTGS: gross ≥ ₹2 L · NEFT: 48 net batches", "tone": "gold"}], "step_ts": [404.14, 410.88]}, "t0": 404.14, "t1": 419.32, "sents": [404.14, 410.88]}];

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
  root.C04b_CHAPTERS[2] = {
    t0: 86.18,
    t1: 419.32,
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
