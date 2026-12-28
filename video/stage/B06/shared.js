(function (root) {
  const C = {
    bg: "#0F0D0B",
    panel: "#1B1814",
    panelSoft: "#24201B",
    stroke: "#3E372D",
    ink: "#F6F1E7",
    inkSoft: "#CFC7B8",
    muted: "#958C7D",
    gold: "#F2B84B",
    goldDeep: "#3A2B12",
    teal: "#4DD0B1",
    tealDeep: "#123A32",
    coral: "#E86A58",
    coralDeep: "#421A15",
    brass: "#D8A648",
  };

  function clamp(v, lo = 0, hi = 1) { return Math.max(lo, Math.min(hi, v)); }
  function lin(t, t0, t1) { return t1 <= t0 ? (t >= t1 ? 1 : 0) : clamp((t - t0) / (t1 - t0)); }
  function ease(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function backdrop(t, duration) {
    const pw = (clamp(t / duration) * 1280).toFixed(1);
    return `
      <rect x="0" y="0" width="1280" height="720" fill="${C.bg}"/>
      <rect x="0" y="714" width="1280" height="6" fill="#231F1A"/>
      <rect x="0" y="714" width="${pw}" height="6" fill="${C.brass}" opacity="0.85"/>
    `;
  }

  function heading(title, accentColor = C.gold, y = 78) {
    return `<text x="90" y="${y}" fill="${accentColor}" font-size="42" font-weight="800">${esc(title)}</text>`;
  }

  function card(x, y, w, h, title, bodyLines, opts = {}) {
    const tone = opts.tone || "dark";
    const fill = tone === "gold" ? C.goldDeep : tone === "teal" ? C.tealDeep : tone === "coral" ? C.coralDeep : C.panel;
    const stroke = tone === "gold" ? C.gold : tone === "teal" ? C.teal : tone === "coral" ? C.coral : C.stroke;
    const titleColor = tone === "gold" ? C.gold : tone === "teal" ? C.teal : tone === "coral" ? C.coral : C.gold;
    const op = opts.opacity !== undefined ? opts.opacity : 1;
    const bodySize = opts.bodySize || 38;
    const bodyColor = opts.bodyColor || C.ink;
    const titleSize = opts.titleSize || 34;
    const strike = opts.strike || false;
    const align = opts.align || "left";
    const strokeW = opts.strokeW || 2.5;
    const highlightLine = opts.highlightLine !== undefined ? opts.highlightLine : -1;
    const tx = align === "center" ? x + w / 2 : x + 28;
    const anchor = align === "center" ? "middle" : "start";

    let inner = "";
    const hasTitle = Boolean(title && String(title).trim().length > 0);
    if (hasTitle) {
      inner += `<text x="${tx}" y="${y + 56}" text-anchor="${anchor}" fill="${titleColor}" font-size="${titleSize}" font-weight="800">${esc(title)}</text>`;
    }
    const linesArr = bodyLines || [];
    const lineH = Math.round(bodySize * 1.38);
    const startY = hasTitle
      ? Math.max(y + 124, y + Math.round(h * 0.48))
      : Math.round(y + h / 2 - ((linesArr.length - 1) * lineH) / 2 + bodySize * 0.34);

    linesArr.forEach((ln, idx) => {
      const ly = startY + idx * lineH;
      const col = (typeof ln === "object" && ln.color) ? ln.color : bodyColor;
      const sz = (typeof ln === "object" && ln.size) ? ln.size : bodySize;
      const txt = typeof ln === "object" ? ln.text : ln;
      const fw = (typeof ln === "object" && ln.bold) ? 800 : 700;
      if (highlightLine === idx) {
        const hlFill = tone === "teal" ? "#1B5247" : tone === "coral" ? "#5A241E" : "#4A3717";
        inner += `<rect x="${x + 22}" y="${ly - sz - 4}" width="${w - 44}" height="${sz + 22}" rx="12" fill="${hlFill}" opacity="0.9"/>`;
      }
      inner += `<text x="${tx}" y="${ly}" text-anchor="${anchor}" fill="${col}" font-size="${sz}" font-weight="${fw}">${esc(txt)}</text>`;
    });
    if (strike) {
      inner += `<line x1="${x + 24}" y1="${y + h - 24}" x2="${x + w - 24}" y2="${y + 24}" stroke="${C.coral}" stroke-width="6" stroke-linecap="round"/>`;
    }
    const cardAttr = hasTitle ? ' data-card="1"' : '';
    return `
      <g${cardAttr} opacity="${op.toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"/>
        ${inner}
      </g>
    `;
  }

  function tableGrid(x, y, w, headers, rows, revealRows, hiRow = -1, footerText = "", hiFooter = false) {
    const nCols = headers.length;
    const colW = w / nCols;
    const headerH = 58;
    const rowH = rows.length >= 5 ? 64 : 74;
    const fontSz = rows.length >= 5 ? 32 : 34;
    const totalH = headerH + rows.length * rowH + (footerText ? 66 : 16);
    let out = `<g data-card="1">`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${totalH}" rx="20" fill="${C.panel}" stroke="${C.stroke}" stroke-width="2.5"/>`;
    for (let c = 0; c < nCols; c++) {
      const cx = x + colW * c + colW / 2;
      const col = c === 0 ? C.ink : (c === nCols - 1 ? C.gold : C.teal);
      out += `<text x="${cx.toFixed(1)}" y="${y + 42}" text-anchor="middle" fill="${col}" font-size="33" font-weight="800">${esc(headers[c])}</text>`;
    }
    out += `<line x1="${x + 20}" y1="${y + headerH}" x2="${x + w - 20}" y2="${y + headerH}" stroke="${C.stroke}" stroke-width="2"/>`;
    const lim = Math.min(rows.length, Math.max(1, revealRows));
    for (let idx = 0; idx < lim; idx++) {
      const r = rows[idx];
      const rowTop = y + headerH + idx * rowH;
      const ry = rowTop + Math.round(rowH * 0.68);
      if (hiRow === idx) {
        out += `<rect x="${x + 16}" y="${rowTop + 4}" width="${w - 32}" height="${rowH - 8}" rx="10" fill="${C.goldDeep}" opacity="0.88"/>`;
      }
      if (idx > 0) {
        out += `<line x1="${x + 20}" y1="${rowTop}" x2="${x + w - 20}" y2="${rowTop}" stroke="#2A251F" stroke-width="1.5"/>`;
      }
      for (let c = 0; c < nCols; c++) {
        const cx = x + colW * c + colW / 2;
        const val = r[c] || "";
        const col = c === 0 ? C.ink : (c === nCols - 1 ? C.gold : C.teal);
        out += `<text x="${cx.toFixed(1)}" y="${ry}" text-anchor="middle" fill="${col}" font-size="${fontSz}" font-weight="700">${esc(val)}</text>`;
      }
    }
    if (footerText) {
      const fTop = y + headerH + rows.length * rowH;
      const fy = fTop + 46;
      if (hiFooter) {
        out += `<rect x="${x + 16}" y="${fTop + 6}" width="${w - 32}" height="54" rx="12" fill="${C.tealDeep}" opacity="0.95"/>`;
      }
      out += `<line x1="${x + 20}" y1="${fTop}" x2="${x + w - 20}" y2="${fTop}" stroke="${C.gold}" stroke-width="2.5"/>`;
      out += `<text x="${(x + w / 2).toFixed(1)}" y="${fy}" text-anchor="middle" fill="${hiFooter ? C.teal : C.gold}" font-size="33" font-weight="800">${esc(footerText)}</text>`;
    }
    out += `</g>`;
    return out;
  }

  function stepStack(x, y, w, steps, activeIdx) {
    let out = "";
    const n = steps.length;
    const stepH = n >= 4 ? 92 : 108;
    const gap = n >= 4 ? 14 : 18;
    const fsz = n >= 4 ? 36 : 40;
    const textOff = n >= 4 ? 58 : 68;
    for (let i = 0; i <= Math.min(activeIdx, n - 1); i++) {
      const st = steps[i];
      const sy = y + i * (stepH + gap);
      const isCur = i === activeIdx;
      const tone = st.tone || (isCur ? "gold" : "dark");
      const fill = tone === "coral" ? C.coralDeep : tone === "teal" ? C.tealDeep : isCur ? C.goldDeep : C.panel;
      const stroke = tone === "coral" ? C.coral : tone === "teal" ? C.teal : isCur ? C.gold : C.stroke;
      const op = isCur ? 1 : 0.78;
      const tc = tone === "coral" ? C.coral : tone === "teal" ? C.teal : isCur ? C.gold : C.ink;
      out += `
        <g opacity="${op.toFixed(2)}">
          <rect x="${x}" y="${sy}" width="${w}" height="${stepH}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <text x="${x + 28}" y="${sy + textOff}" fill="${tc}" font-size="${fsz}" font-weight="800">${esc(st.text)}</text>
        </g>
      `;
    }
    return out;
  }

  // the keys typed on the basic calculator, one cap each, left to right
  function keyStrip(t, ks, y = 574) {
    if (!ks || t < ks.t) return "";
    const p = ease(lin(t, ks.t, ks.t + 0.25));
    const ws = ks.k.map((k) => 40 + String(k).length * 21);
    const total = ws.reduce((a, b) => a + b, 0) + (ws.length - 1) * 12;
    let x = 640 - total / 2, s = "";
    ks.k.forEach((k, i) => {
      const last = i === ks.k.length - 1;
      const op = /^[^0-9]$/.test(k);
      s += `<rect x="${x.toFixed(1)}" y="${y}" width="${ws[i]}" height="66" rx="12" fill="${last ? C.tealDeep : op ? C.goldDeep : C.panel}" stroke="${last ? C.teal : op ? C.gold : C.stroke}" stroke-width="2.5"/>`;
      s += `<text x="${(x + ws[i] / 2).toFixed(1)}" y="${y + 46}" text-anchor="middle" fill="${last ? C.teal : op ? C.gold : C.ink}" font-size="36" font-weight="800">${esc(k)}</text>`;
      x += ws[i] + 12;
    });
    return `<g opacity="${p.toFixed(2)}">${s}</g>`;
  }

  function threeCards(items, activeIdx) {
    // 3 equal cards side-by-side: x = 80, 465, 850 (width 350, gap 35)
    let out = "";
    const xs = [80, 465, 850];
    for (let i = 0; i < items.length; i++) {
      if (i > activeIdx) continue;
      const it = items[i];
      const isHi = (i === activeIdx);
      out += card(xs[i], 160, 350, 360, it.title, it.body, {
        tone: it.tone || (isHi ? "gold" : "dark"),
        titleSize: 34,
        bodySize: 36,
        align: "center",
        strokeW: isHi ? 4.5 : 2.5,
        highlightLine: isHi && it.body.length > 0 ? 0 : -1,
      });
    }
    return out;
  }

  function funnelFlow(stages, activeIdx, noteText = "") {
    // 3 connected horizontal boxes: 80..390 -> 485..795 -> 890..1200
    const xs = [80, 485, 890];
    let out = "";
    for (let i = 0; i < stages.length; i++) {
      if (i > activeIdx) continue;
      const st = stages[i];
      const isHi = (i === activeIdx);
      out += card(xs[i], 185, 310, 260, st.title, st.body, {
        tone: st.tone || (isHi ? "gold" : "dark"),
        titleSize: 34,
        bodySize: 36,
        align: "center",
        strokeW: isHi ? 4.5 : 2.5,
      });
      if (i > 0) {
        const ax1 = xs[i - 1] + 322;
        const ax2 = xs[i] - 12;
        out += `<line x1="${ax1}" y1="315" x2="${ax2}" y2="315" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`;
        out += `<polygon points="${ax2},315 ${ax2 - 16},305 ${ax2 - 16},325" fill="${C.gold}"/>`;
      }
    }
    if (noteText) {
      out += card(80, 495, 1120, 108, "", [noteText], { tone: activeIdx >= 2 ? "teal" : "dark", bodySize: 36, align: "center" });
    }
    return out;
  }

  function pauseRing(t, hold) {
    if (!hold) return "";
    if (t < hold.start - 0.05 || t > hold.end + 0.05) return "";
    if (root.RoomCountdown && root.RoomCountdown.svg) {
      return root.RoomCountdown.svg(t, { start: hold.start, end: hold.end, cx: 1140, cy: 112, r: 46 });
    }
    return "";
  }

  function fourBoxes(filledCount, focusIdx = -1) {
    const boxes = [
      { x: 90,  y: 120, title: "1. Borrowers",   body: ["Centre 0% · State BG 20%", "Big unrated 150%"], tone: "gold" },
      { x: 660, y: 120, title: "2. Loan Types",  body: ["Retail 75% · Personal 125%", "Cards 150% · Housing by LTV"], tone: "teal" },
      { x: 90,  y: 375, title: "3. Off-Balance", body: ["Financial 100% · Bid 50%", "Trade LC 20% · then × RW"], tone: "gold" },
      { x: 660, y: 375, title: "4. Security",    body: ["Collateral: after haircut", "Guarantee: swaps weight"], tone: "teal" },
    ];
    let out = heading("Four Pieces · Credit RWA", C.gold, 78);
    boxes.forEach((b, i) => {
      const isFilled = i < filledCount;
      const isHi = (focusIdx === i);
      out += card(b.x, b.y, 530, 215, b.title, isFilled ? b.body : ["?"], {
        tone: isFilled ? b.tone : "dark",
        bodySize: isFilled ? 34 : 52,
        align: isFilled ? "left" : "center",
        strokeW: isHi ? 5 : 2.5,
        highlightLine: (isFilled && isHi) ? 0 : -1,
      });
    });
    return out;
  }

  function endCard(t, showEndLine, stepIdx = 0) {
    const sub = showEndLine ? "See you in the next class" : "Next: Market Risk & Trading Book";
    const fill = (stepIdx % 2 === 1) ? C.goldDeep : C.panel;
    const subCol = (stepIdx % 2 === 1) ? C.gold : C.ink;
    return `
      <g data-card="1">
        <rect x="315" y="74" width="650" height="260" rx="22" fill="${fill}" stroke="${C.gold}" stroke-width="3.5"/>
        <text x="640" y="168" text-anchor="middle" fill="${C.gold}" font-size="60" font-weight="800">OfficerOS</text>
        <text x="640" y="254" text-anchor="middle" fill="${subCol}" font-size="36" font-weight="700">${esc(sub)}</text>
      </g>
    `;
  }

  root.B06UI = {
    C, clamp, lin, ease, esc,
    backdrop, heading, card, tableGrid, stepStack, keyStrip, threeCards, funnelFlow, pauseRing, fourBoxes, endCard,
  };
})(window);
