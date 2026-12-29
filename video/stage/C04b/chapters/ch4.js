// CAIIB BFM C04b - Chapter 4
(function (root) {
  const SCREENS = [{"ch": 4, "lid": "N051", "start": 557.18, "end": 567.7, "hold": null, "kind": "steps", "data": {"title": "Step 1 · Bond Trading Screen", "steps": [{"text": "Bridge answer: SFMS", "tone": "teal"}, {"text": "Bond bought on NDS-OM (Order Matching)", "tone": "gold"}]}, "t0": 557.18, "t1": 568.12, "sents": [558.52, 561.88]}, {"ch": 4, "lid": "N052", "start": 568.12, "end": 578.02, "hold": null, "kind": "two_cards", "data": {"title": "Famous Date Trap", "left": {"title": "NDS", "body": ["15 Feb 2002"], "tone": "gold"}, "right": {"title": "NDS-OM", "body": ["1 Aug 2005"], "tone": "teal"}}, "t0": 568.12, "t1": 578.3, "sents": [568.12]}, {"ch": 4, "lid": "N054", "start": 578.3, "end": 590.66, "hold": null, "kind": "steps", "data": {"title": "NDS-OM · Structure", "steps": [{"text": "Owned by RBI · Managed by Clearcorp (CCIL sub)", "tone": "gold"}, {"text": "Screen-based · Anonymous · Order-driven", "tone": "teal"}], "step_ts": [578.3, 583.9]}, "t0": 578.3, "t1": 591.14, "sents": [578.3, 583.9]}, {"ch": 4, "lid": "N054a", "start": 591.14, "end": 598.14, "hold": null, "kind": "single_card", "data": {"title": "Exam Recall · June 2023", "card_title": "Clearcorp Operates NDS for RBI", "body": ["Tested as a direct one-liner"], "tone": "teal"}, "t0": 591.14, "t1": 599.22, "sents": [591.14]}, {"ch": 4, "lid": "N055", "start": 599.22, "end": 607.06, "hold": null, "kind": "single_card", "data": {"title": "Order Matching Rule", "card_title": "Strict Price-Time Priority", "body": ["Best price first · Earliest time tie-break"], "tone": "gold"}, "t0": 599.22, "t1": 607.62, "sents": [599.22]}, {"ch": 4, "lid": "N056", "start": 607.62, "end": 612.36, "hold": null, "kind": "single_card", "data": {"title": "NDS-OM Access", "card_title": "Three Access Routes Today", "body": ["Direct · Indirect · Stock Broker Connect"], "tone": "gold"}, "t0": 607.62, "t1": 612.94, "sents": [607.62]}, {"ch": 4, "lid": "N057", "start": 612.94, "end": 629.68, "hold": null, "kind": "steps", "data": {"title": "Route 1 · Direct Access", "steps": [{"text": "Banks, PDs, NBFCs, AIFIs, MFs, Insurers, PFs", "tone": "gold"}, {"text": "Need RBI SGL account + CCIL membership", "tone": "teal"}], "step_ts": [612.94, 626.16]}, "t0": 612.94, "t1": 630.26, "sents": [612.94, 620.52]}, {"ch": 4, "lid": "N058", "start": 630.26, "end": 639.26, "hold": null, "kind": "two_cards", "data": {"title": "Routes 2 & 3 · Indirect & Retail", "left": {"title": "Indirect Access", "body": ["Through a direct", "NDS-OM member"], "tone": "gold"}, "right": {"title": "Broker Connect", "body": ["Retail demat via", "SEBI stock broker"], "tone": "teal"}}, "t0": 630.26, "t1": 639.78, "sents": [630.26]}, {"ch": 4, "lid": "N059", "start": 639.78, "end": 648.52, "hold": null, "kind": "single_card", "data": {"title": "Straight Through Processing (STP)", "card_title": "NDS-OM → CCIL Automatically", "body": ["Zero manual re-keying"], "tone": "teal"}, "t0": 639.78, "t1": 648.94, "sents": [639.78]}, {"ch": 4, "lid": "N060", "start": 648.94, "end": 652.3, "hold": {"start": 652.49, "dur": 4.0, "end": 656.49}, "kind": "single_card", "data": {"title": "Pause & Answer", "card_title": "Is CCIL a Regulator (Like RBI/SEBI)?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 648.94, "t1": 656.68, "sents": [648.94]}, {"ch": 4, "lid": "N061", "start": 656.68, "end": 667.02, "hold": null, "kind": "single_card", "data": {"title": "No · Regulated Central Counterparty", "card_title": "Authorised Payment System (CCP)", "body": ["Regulated by RBI under PSS Act"], "tone": "teal"}, "t0": 656.68, "t1": 667.42, "sents": [656.96]}, {"ch": 4, "lid": "N062", "start": 667.42, "end": 674.72, "hold": null, "kind": "single_card", "data": {"title": "Novation", "card_title": "CCIL Steps Into the Middle", "body": ["Buyer to every seller · Seller to every buyer"], "tone": "gold"}, "t0": 667.42, "t1": 675.16, "sents": [667.42]}, {"ch": 4, "lid": "N063", "start": 675.16, "end": 686.24, "hold": null, "kind": "single_card", "data": {"title": "How CCIL Guarantees Settlement", "card_title": "4-Layer Defence", "body": ["SGF · Initial & MTM margins", "Committed bank credit lines"], "tone": "teal"}, "t0": 675.16, "t1": 686.24, "sents": [675.16]}, {"ch": 4, "lid": "N064", "start": 686.24, "end": 708.9, "hold": null, "kind": "two_cards", "data": {"title": "Clearcorp's 6 Platforms", "left": {"title": "Bonds & Money", "body": ["NDS-OM · NDS Call", "TREPS · CROMS"], "tone": "gold"}, "right": {"title": "Forex & Swaps", "body": ["FX-Clear (USD/INR)", "ASTROID (OIS)"], "tone": "teal"}}, "t0": 686.24, "t1": 708.9, "sents": [686.24, 689.98, 701.16]}, {"ch": 4, "lid": "N064a", "start": 708.9, "end": 715.22, "hold": null, "kind": "single_card", "data": {"title": "Exam Favourite · FX-Clear", "card_title": "Launched by CCIL · Run by Clearcorp", "body": ["Interbank USD/INR trading platform"], "tone": "teal"}, "t0": 708.9, "t1": 715.52, "sents": [708.9]}, {"ch": 4, "lid": "N065", "start": 715.52, "end": 726.42, "hold": null, "kind": "single_card", "data": {"title": "Delivery versus Payment (DvP)", "card_title": "Cash & Bonds Move Together", "body": ["Prevents paying without receiving"], "tone": "gold"}, "t0": 715.52, "t1": 727.2, "sents": [715.519]}, {"ch": 4, "lid": "N066", "start": 727.2, "end": 740.08, "hold": null, "kind": "three_cards", "data": {"title": "Three DvP Models", "items": [{"title": "DvP I", "body": ["Gross / Gross"], "tone": "dark"}, {"title": "DvP II", "body": ["Gross / Net"], "tone": "gold"}, {"title": "DvP III", "body": ["Net / Net"], "tone": "teal"}], "card_ts": [727.2, 732.04, 737.48], "footer": "Bonds / Funds"}, "t0": 727.2, "t1": 740.84, "sents": [727.199, 732.039]}, {"ch": 4, "lid": "N067", "start": 740.84, "end": 749.06, "hold": null, "kind": "single_card", "data": {"title": "CCIL G-Sec Standard", "card_title": "DvP III Since 2 April 2004", "body": ["Nets both bonds & cash daily"], "tone": "teal"}, "t0": 740.84, "t1": 749.06, "sents": [740.839]}, {"ch": 4, "lid": "N067a", "start": 749.06, "end": 756.3, "hold": null, "kind": "single_card", "data": {"title": "Settlement Cycle", "card_title": "Outright G-Secs = T + 1", "body": ["4:55 PM trade settles next working day"], "tone": "gold"}, "t0": 749.06, "t1": 757.08, "sents": [749.059]}, {"ch": 4, "lid": "N068", "start": 757.08, "end": 770.3, "hold": null, "kind": "steps", "data": {"title": "DvP III Worked Example", "steps": [{"text": "Buy ₹300 cr face value @ ₹100", "tone": "gold"}, {"text": "Sell ₹180 cr face value @ ₹101", "tone": "teal"}], "step_ts": [757.08, 766.28]}, "t0": 757.08, "t1": 770.96, "sents": [757.079, 760.639, 763.439]}, {"ch": 4, "lid": "N069", "start": 770.96, "end": 777.96, "hold": null, "kind": "single_card", "data": {"title": "Step 1 · Net Bonds", "card_title": "₹300 cr − ₹180 cr = ₹120 cr", "body": ["Net bonds received"], "tone": "gold"}, "t0": 770.96, "t1": 778.64, "sents": [770.959]}, {"ch": 4, "lid": "N070", "start": 778.64, "end": 788.92, "hold": null, "kind": "single_card", "data": {"title": "Step 2 · Sell Cash Inflow", "card_title": "₹180 cr × 101 ÷ 100 = ₹181.80 cr", "body": ["Cash coming in from sale"], "tone": "gold"}, "t0": 778.64, "t1": 788.92, "sents": [778.639]}, {"ch": 4, "lid": "N071", "start": 788.92, "end": 797.95, "hold": {"start": 798.229, "dur": 2.0, "end": 800.229}, "kind": "single_card", "data": {"title": "Step 3 · Net Cash Paid", "card_title": "₹300 − ₹181.80 = ₹118.20 Crore", "body": ["Net cash moved (not ₹300 cr gross)"], "tone": "teal"}, "t0": 788.92, "t1": 800.51, "sents": [788.919]}, {"ch": 4, "lid": "N072", "start": 800.51, "end": 817.68, "hold": null, "kind": "two_cards", "data": {"title": "Domestic DvP vs Cross-Border Herstatt", "left": {"title": "G-Secs (1 Zone)", "body": ["DvP III works cleanly"], "tone": "teal"}, "right": {"title": "Cross-Border FX", "body": ["Mumbai vs NY hours", "Herstatt principal risk"], "tone": "coral"}}, "t0": 800.51, "t1": 817.68, "sents": [800.509, 805.399, 815.799]}, {"ch": 4, "lid": "N073", "start": 817.68, "end": 822.92, "hold": null, "kind": "single_card", "data": {"title": "After Settlement", "card_title": "Electronic Vaults", "body": ["Each security has its own home"], "tone": "dark"}, "t0": 817.68, "t1": 823.74, "sents": [817.679]}, {"ch": 4, "lid": "N074", "start": 823.74, "end": 835.44, "hold": null, "kind": "two_cards", "data": {"title": "Where Securities Sit", "left": {"title": "RBI SGL Account", "body": ["Government securities"], "tone": "gold"}, "right": {"title": "NSDL / CDSL Demat", "body": ["Equities · Corp bonds", "CP · CD (under SEBI)"], "tone": "teal"}}, "t0": 823.74, "t1": 836.24, "sents": [823.739, 827.319]}, {"ch": 4, "lid": "N075", "start": 836.24, "end": 841.94, "hold": {"start": 842.319, "dur": 4.0, "end": 846.319}, "kind": "single_card", "data": {"title": "CCIL Check 1 · Pause", "card_title": "How Are NDS-OM Orders Matched?", "body": ["Think before the answer"], "tone": "gold"}, "t0": 836.24, "t1": 846.7, "sents": [836.239, 838.199]}, {"ch": 4, "lid": "N076", "start": 846.7, "end": 853.38, "hold": {"start": 853.639, "dur": 4.0, "end": 857.639}, "kind": "steps", "data": {"title": "Check 1 Answer · Check 2 (Pause)", "steps": [{"text": "Answer 1: Strict price-time priority", "tone": "teal"}, {"text": "Q2: Under DvP III, bonds settle gross or net?", "tone": "gold"}]}, "t0": 846.7, "t1": 857.9, "sents": [846.699, 848.519]}, {"ch": 4, "lid": "N077", "start": 857.9, "end": 865.87, "hold": {"start": 866.099, "dur": 4.0, "end": 870.099}, "kind": "steps", "data": {"title": "Check 2 Answer · Check 3 (Pause)", "steps": [{"text": "Answer 2: Net (both legs netted)", "tone": "teal"}, {"text": "Q3: Which Clearcorp platform runs USD/INR?", "tone": "gold"}]}, "t0": 857.9, "t1": 870.33, "sents": [857.899, 860.739]}, {"ch": 4, "lid": "N078", "start": 870.33, "end": 882.94, "hold": null, "kind": "steps", "data": {"title": "Check 3 Answer · Bond Chain Recap", "steps": [{"text": "Answer 3: FX-Clear", "tone": "teal"}, {"text": "NDS-OM → STP → CCIL DvP III (T+1)", "tone": "gold"}], "step_ts": [870.33, 873.18]}, "t0": 870.33, "t1": 882.94, "sents": [870.329, 871.599]}];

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
  root.C04b_CHAPTERS[4] = {
    t0: 557.18,
    t1: 882.94,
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
