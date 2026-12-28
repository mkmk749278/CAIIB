// CAIIB BFM C07 - Chapter 5
(function (root) {
  const SCREENS = [{"ch": 5, "lid": "N149", "start": 910.94, "end": 917.88, "hold": null, "kind": "single_card", "data": {"title": "Seven Short Desk Rules", "card_title": "High-Frequency Exam Facts", "body": ["Before our closing case"], "tone": "gold"}, "t0": 910.94, "t1": 918.18, "sents": [910.944, 913.224]}, {"ch": 5, "lid": "N150", "start": 918.18, "end": 923.92, "hold": null, "kind": "single_card", "data": {"title": "Rule Cut-Off Date", "card_title": "As on 31 December 2026", "body": ["Current exam reference date"], "tone": "teal"}, "t0": 918.18, "t1": 924.48, "sents": [918.184]}, {"ch": 5, "lid": "N151", "start": 924.48, "end": 936.78, "hold": null, "kind": "two_cards", "data": {"title": "Card 1 · Desk Safeguards", "left": {"title": "2-Week Leave", "body": ["Continuous every year", "Fresh eyes check book"], "tone": "gold"}, "right": {"title": "Deal-Size Cap", "body": ["Stops one huge ticket", "from blowing the fuse"], "tone": "teal"}}, "t0": 924.48, "t1": 936.78, "sents": [924.484, 931.024]}, {"ch": 5, "lid": "N156", "start": 936.78, "end": 957.26, "hold": null, "kind": "steps", "data": {"title": "Card 2 · Broker Cap & PDs", "steps": [{"text": "Ordinary broker: ≤ 5% yearly cap", "tone": "gold"}, {"text": "Breach: record & report to Board", "tone": "coral"}, {"text": "Primary Dealers: EXEMPT", "tone": "teal"}], "step_ts": [936.78, 944.5, 949.14]}, "t0": 936.78, "t1": 957.9, "sents": [936.784, 942.664, 949.144]}, {"ch": 5, "lid": "N159", "start": 957.9, "end": 960.98, "hold": null, "kind": "single_card", "data": {"title": "Card 3 · Exam Control Names", "card_title": "Three Official Categories", "body": ["Know the exact exam labels"], "tone": "gold"}, "t0": 957.9, "t1": 961.5, "sents": [957.904]}, {"ch": 5, "lid": "N160", "start": 961.5, "end": 965.22, "hold": null, "kind": "single_card", "data": {"title": "Category 1 · Organisational Controls", "card_title": "Three-Office Walls", "body": ["Front · Mid · Back separation"], "tone": "gold"}, "t0": 961.5, "t1": 965.8, "sents": [961.504]}, {"ch": 5, "lid": "N161", "start": 965.8, "end": 973.74, "hold": null, "kind": "single_card", "data": {"title": "Category 2 · Position & Stop-Loss", "card_title": "Limits on the Desk Itself", "body": ["Stop-loss · Deal-size · Overnight"], "tone": "teal"}, "t0": 965.8, "t1": 974.16, "sents": [965.804]}, {"ch": 5, "lid": "N162", "start": 974.16, "end": 981.64, "hold": null, "kind": "single_card", "data": {"title": "Category 3 · Exposure Ceilings", "card_title": "Limits on Outsiders", "body": ["Counterparty limits · 5% Broker cap"], "tone": "gold"}, "t0": 974.16, "t1": 982.26, "sents": [974.164]}, {"ch": 5, "lid": "N163", "start": 982.26, "end": 990.3, "hold": null, "kind": "single_card", "data": {"title": "Card 4 · Market Liquidity Risk", "card_title": "Asset Side", "body": ["Finding a buyer at a fair price"], "tone": "gold"}, "t0": 982.26, "t1": 990.88, "sents": [982.264, 986.204]}, {"ch": 5, "lid": "N164", "start": 990.88, "end": 999.46, "hold": null, "kind": "single_card", "data": {"title": "Funding Liquidity Risk", "card_title": "Bank Cash-Flow Side", "body": ["Borrowed short to hold long", "Cannot repay cash on time"], "tone": "coral"}, "t0": 990.88, "t1": 999.76, "sents": [990.884, 994.864]}, {"ch": 5, "lid": "N165", "start": 999.76, "end": 1006.08, "hold": null, "kind": "single_card", "data": {"title": "Who Watches Funding Liquidity?", "card_title": "ALCO · Bank-Wide", "body": ["Covered in full in Module D"], "tone": "teal"}, "t0": 999.76, "t1": 1006.56, "sents": [999.764]}, {"ch": 5, "lid": "N166", "start": 1006.56, "end": 1009.64, "hold": null, "kind": "single_card", "data": {"title": "Card 5 · Currency Exposure", "card_title": "Three Kinds of Forex Exposure", "body": ["Transaction · Translation · Economic"], "tone": "gold"}, "t0": 1006.56, "t1": 1009.64, "sents": [1006.564]}, {"ch": 5, "lid": "N166a", "start": 1009.64, "end": 1017.68, "hold": null, "kind": "single_card", "data": {"title": "1. Transaction Exposure", "card_title": "Agreed Deals Not Yet Settled", "body": ["Open dollar contracts on desk"], "tone": "gold"}, "t0": 1009.64, "t1": 1018.0, "sents": [1009.644]}, {"ch": 5, "lid": "N167", "start": 1018.0, "end": 1026.86, "hold": null, "kind": "single_card", "data": {"title": "2. Translation Exposure", "card_title": "Shows Up in Accounts", "body": ["Foreign branch books in GBP"], "tone": "teal"}, "t0": 1018.0, "t1": 1027.34, "sents": [1018.004, 1021.064, 1024.204]}, {"ch": 5, "lid": "N168", "start": 1027.34, "end": 1032.82, "hold": null, "kind": "single_card", "data": {"title": "Translation Impact", "card_title": "GBP Falls → Fewer ₹ in Books", "body": ["Accounting conversion impact"], "tone": "dark"}, "t0": 1027.34, "t1": 1033.34, "sents": [1027.344]}, {"ch": 5, "lid": "N169", "start": 1033.34, "end": 1035.88, "hold": null, "kind": "single_card", "data": {"title": "3. Economic Exposure", "card_title": "Future Business Impact", "body": ["Long-run cash flows shift"], "tone": "gold"}, "t0": 1033.34, "t1": 1036.26, "sents": [1033.344]}, {"ch": 5, "lid": "N170", "start": 1036.26, "end": 1043.26, "hold": null, "kind": "single_card", "data": {"title": "Economic Exposure Example", "card_title": "Strong Rupee for Years", "body": ["Exporters earn less → bank earns less"], "tone": "dark"}, "t0": 1036.26, "t1": 1043.62, "sents": [1036.264]}, {"ch": 5, "lid": "N171", "start": 1043.62, "end": 1047.34, "hold": null, "kind": "single_card", "data": {"title": "Which Kind Do Desk Limits Cover?", "card_title": "Transaction Exposure", "body": ["Open, unsettled currency deals"], "tone": "teal"}, "t0": 1043.62, "t1": 1047.92, "sents": [1043.624]}, {"ch": 5, "lid": "N172", "start": 1047.92, "end": 1052.62, "hold": null, "kind": "single_card", "data": {"title": "Card 6 · G-Sec vs Corporate Bond", "card_title": "G-Sec Fell With Whole Market", "body": ["Pure interest-rate move"], "tone": "gold"}, "t0": 1047.92, "t1": 1052.94, "sents": [1048.624]}, {"ch": 5, "lid": "N173", "start": 1052.94, "end": 1058.08, "hold": null, "kind": "single_card", "data": {"title": "Corporate Bond Difference", "card_title": "Can Fall on Its Own", "body": ["Even with zero missed payment"], "tone": "coral"}, "t0": 1052.94, "t1": 1058.54, "sents": [1052.944]}, {"ch": 5, "lid": "N174", "start": 1058.54, "end": 1060.52, "hold": null, "kind": "single_card", "data": {"title": "Corporate Bond Risks", "card_title": "Carries Two Risks", "body": ["Market risk + Credit risk"], "tone": "gold"}, "t0": 1058.54, "t1": 1060.96, "sents": [1058.544]}, {"ch": 5, "lid": "N175", "start": 1060.96, "end": 1067.48, "hold": null, "kind": "two_cards", "data": {"title": "Two Risks in a Company Bond", "left": {"title": "Market Risk", "body": ["Moves with market rates"], "tone": "gold"}, "right": {"title": "Credit Risk", "body": ["Company may not pay"], "tone": "coral"}}, "t0": 1060.96, "t1": 1068.1, "sents": [1060.964]}, {"ch": 5, "lid": "N176", "start": 1068.1, "end": 1070.64, "hold": null, "kind": "single_card", "data": {"title": "Investor Demand", "card_title": "Extra Return Required", "body": ["Compensation for credit risk"], "tone": "dark"}, "t0": 1068.1, "t1": 1070.94, "sents": [1068.104]}, {"ch": 5, "lid": "N177", "start": 1070.94, "end": 1076.86, "hold": null, "kind": "single_card", "data": {"title": "Credit Spread", "card_title": "Corp Yield = G-Sec + Spread", "body": ["Extra margin over government yield"], "tone": "teal"}, "t0": 1070.94, "t1": 1077.26, "sents": [1070.944]}, {"ch": 5, "lid": "N178", "start": 1077.26, "end": 1086.06, "hold": null, "kind": "steps", "data": {"title": "Rating Downgrade Chain", "steps": [{"text": "Rating cut → buyers want bigger spread", "tone": "gold"}, {"text": "Yield rises → bond price falls", "tone": "coral"}]}, "t0": 1077.26, "t1": 1086.58, "sents": [1077.264, 1081.944]}, {"ch": 5, "lid": "N179", "start": 1086.58, "end": 1094.34, "hold": null, "kind": "single_card", "data": {"title": "Specific Risk", "card_title": "One Company's Own Trouble", "body": ["Also called Unsystematic Risk"], "tone": "coral"}, "t0": 1086.58, "t1": 1094.64, "sents": [1086.584]}, {"ch": 5, "lid": "N180", "start": 1094.64, "end": 1101.98, "hold": null, "kind": "single_card", "data": {"title": "General Market Risk", "card_title": "Whole Market Falls Together", "body": ["Also called Systematic Risk"], "tone": "gold"}, "t0": 1094.64, "t1": 1102.66, "sents": [1094.644]}, {"ch": 5, "lid": "N180a", "start": 1102.66, "end": 1109.34, "hold": {"start": 1109.634, "dur": 4.0, "end": 1113.634}, "kind": "single_card", "data": {"title": "Quick Check · Pause", "card_title": "Open Dollars Lose as Rupee Moves", "body": ["Market risk  or  Credit risk?"], "tone": "gold"}, "t0": 1102.66, "t1": 1113.92, "sents": [1102.664, 1107.084]}, {"ch": 5, "lid": "N180b", "start": 1113.92, "end": 1120.92, "hold": null, "kind": "single_card", "data": {"title": "Answer · Market Risk", "card_title": "Price Moved · Nobody Defaulted", "body": ["Credit risk = other side fails to pay"], "tone": "teal"}, "t0": 1113.92, "t1": 1121.66, "sents": [1114.944, 1117.764]}, {"ch": 5, "lid": "N181", "start": 1121.66, "end": 1124.7, "hold": null, "kind": "single_card", "data": {"title": "Card 7 · Regulatory VaR", "card_title": "VaR for Capital", "body": ["Stricter than internal desk VaR"], "tone": "gold"}, "t0": 1121.66, "t1": 1125.26, "sents": [1121.664]}, {"ch": 5, "lid": "N182", "start": 1125.26, "end": 1131.4, "hold": null, "kind": "single_card", "data": {"title": "Internal Bank VaR", "card_title": "95% to 99% Confidence", "body": ["Chosen by the bank's own policy"], "tone": "dark"}, "t0": 1125.26, "t1": 1131.4, "sents": [1125.264]}, {"ch": 5, "lid": "N183", "start": 1131.4, "end": 1139.9, "hold": null, "kind": "single_card", "data": {"title": "Basel Capital Rules", "card_title": "International Bank Standards", "body": ["Agreed by regulators in Basel"], "tone": "gold"}, "t0": 1131.4, "t1": 1140.3, "sents": [1131.404]}, {"ch": 5, "lid": "N184", "start": 1140.3, "end": 1145.82, "hold": null, "kind": "single_card", "data": {"title": "Fixed Basel VaR Parameters", "card_title": "99% Confidence · 10-Day Period", "body": ["Fixed for regulatory capital"], "tone": "teal"}, "t0": 1140.3, "t1": 1146.04, "sents": [1140.304]}, {"ch": 5, "lid": "N185", "start": 1146.04, "end": 1150.82, "hold": null, "kind": "single_card", "data": {"title": "Scaling 1-Day VaR to 10 Days", "card_title": "Do NOT Multiply by 10", "body": ["Common exam mistake"], "tone": "coral"}, "t0": 1146.04, "t1": 1151.36, "sents": [1146.044]}, {"ch": 5, "lid": "N186", "start": 1151.36, "end": 1155.3, "hold": null, "kind": "single_card", "data": {"title": "Square-Root-of-Time Rule", "card_title": "10-Day VaR = 1-Day VaR × √10", "body": ["√10 ≈ 3.16"], "tone": "teal"}, "t0": 1151.36, "t1": 1155.9, "sents": [1151.364]}, {"ch": 5, "lid": "N187", "start": 1155.9, "end": 1159.76, "hold": null, "kind": "steps", "data": {"title": "Calculator Keys", "steps": [{"text": "Press:  10  →  √", "tone": "gold"}, {"text": "Display:  3.162", "tone": "teal"}]}, "t0": 1155.9, "t1": 1159.76, "sents": [1155.904]}, {"ch": 5, "lid": "N188", "start": 1159.76, "end": 1163.22, "hold": {"start": 1163.524, "dur": 4.0, "end": 1167.524}, "kind": "single_card", "data": {"title": "Pause & Think", "card_title": "Why × √10 Instead of × 10?", "body": ["What happens over 10 trading days?"], "tone": "gold"}, "t0": 1159.76, "t1": 1167.82, "sents": [1159.764]}, {"ch": 5, "lid": "N189", "start": 1167.82, "end": 1176.28, "hold": null, "kind": "single_card", "data": {"title": "Why √10 Works", "card_title": "Good & Bad Days Partly Offset", "body": ["Loss grows slower than day count"], "tone": "teal"}, "t0": 1167.82, "t1": 1176.86, "sents": [1167.824]}, {"ch": 5, "lid": "N190", "start": 1176.86, "end": 1181.84, "hold": null, "kind": "single_card", "data": {"title": "10-Day VaR Result", "card_title": "₹1 cr × 3.16 = ₹3.16 Crore", "body": ["1-day VaR stretched to 10 days"], "tone": "teal"}, "t0": 1176.86, "t1": 1182.42, "sents": [1176.864]}];

  function getSentStep(t, sc) {
    const sents = sc.sents || [];
    let idx = -1;
    for (let i = 0; i < sents.length; i++) {
      if (t >= sents[i]) idx = i;
    }
    return idx;
  }

  function renderScreen(t, sc) {
    const U = root.C07UI;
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

  root.C07_CHAPTERS = root.C07_CHAPTERS || {};
  root.C07_CHAPTERS[5] = {
    t0: 910.94,
    t1: 1182.42,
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
