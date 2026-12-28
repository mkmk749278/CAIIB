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
  function lerp(a, b, p) { return a + (b - a) * p; }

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
    return `<text x="90" y="${y}" fill="${accentColor}" font-size="44" font-weight="800">${esc(title)}</text>`;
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
    // title and lines sit together in the middle of the card; opts.lines keeps the place when a line comes later
    const nLines = Math.max(opts.lines || 0, (bodyLines || []).length);
    const gapT = h > 300 ? 62 : 20;
    const blockH = titleSize + (nLines ? gapT + nLines * Math.round(bodySize * 1.42) : 0);
    const titleY = Math.round(y + (h - blockH) / 2 + titleSize * 0.82);
    if (hasTitle) {
      inner += `<text x="${tx}" y="${titleY}" text-anchor="${anchor}" fill="${titleColor}" font-size="${titleSize}" font-weight="800">${esc(title)}</text>`;
    }
    const linesArr = bodyLines || [];
    const lineH = Math.round(bodySize * 1.42);
    const startY = hasTitle
      ? titleY + gapT + Math.round(bodySize * 1.1)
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

  function spreadChart(x, y, w, h, label, values, mean, color, revealCount) {
    // Plots values on a horizontal scale 0..11 with vertical mean line
    const padL = 28, padR = 28;
    const innerW = w - padL - padR;
    const maxV = 11;
    const mx = x + padL + (mean / maxV) * innerW;
    const axisY = y + h - 54;
    let dots = "";
    const count = Math.min(values.length, revealCount);
    for (let i = 0; i < count; i++) {
      const v = values[i];
      const cx = x + padL + (v / maxV) * innerW;
      const cy = y + 115 + (i % 2) * 52;
      dots += `<line x1="${mx.toFixed(1)}" y1="${cy}" x2="${cx.toFixed(1)}" y2="${cy}" stroke="${color}" stroke-width="4" opacity="0.65"/>`;
      dots += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="14" fill="${color}"/>`;
      dots += `<text x="${cx.toFixed(1)}" y="${cy - 22}" text-anchor="middle" fill="${C.ink}" font-size="32" font-weight="800">${v}</text>`;
    }
    return `
      <g data-card="1">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${C.panel}" stroke="${color}" stroke-width="2.5"/>
        <text x="${x + 28}" y="${y + 52}" fill="${color}" font-size="36" font-weight="800">${esc(label)}</text>
        <line x1="${x + padL}" y1="${axisY}" x2="${x + w - padR}" y2="${axisY}" stroke="${C.stroke}" stroke-width="3"/>
        <line x1="${mx.toFixed(1)}" y1="${y + 78}" x2="${mx.toFixed(1)}" y2="${axisY + 10}" stroke="${C.gold}" stroke-width="3" stroke-dasharray="8 6"/>
        <text x="${mx.toFixed(1)}" y="${y + h - 14}" text-anchor="middle" fill="${C.gold}" font-size="32" font-weight="800">Mean ${mean}</text>
        ${dots}
      </g>
    `;
  }

  function calcTable(x, y, w, rows, showCol, footerText, hiRow = -1, hiFooter = false) {
    const colW = w / 3;
    const headerH = 58;
    const rowH = 66;
    const totalH = headerH + rows.length * rowH + (footerText ? 68 : 16);
    let out = `<g data-card="1">`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${totalH}" rx="20" fill="${C.panel}" stroke="${C.stroke}" stroke-width="2.5"/>`;
    const headers = ["Value", "Deviation", "Square"];
    for (let c = 0; c < 3; c++) {
      const cx = x + colW * c + colW / 2;
      const col = c === 0 ? C.ink : c === 1 ? C.teal : C.gold;
      out += `<text x="${cx.toFixed(1)}" y="${y + 42}" text-anchor="middle" fill="${col}" font-size="34" font-weight="800">${headers[c]}</text>`;
    }
    out += `<line x1="${x + 20}" y1="${y + headerH}" x2="${x + w - 20}" y2="${y + headerH}" stroke="${C.stroke}" stroke-width="2"/>`;
    rows.forEach((r, idx) => {
      const rowTop = y + headerH + idx * rowH;
      const ry = rowTop + 46;
      if (hiRow === idx) {
        out += `<rect x="${x + 16}" y="${rowTop + 4}" width="${w - 32}" height="${rowH - 8}" rx="10" fill="${C.goldDeep}" opacity="0.85"/>`;
      }
      if (idx > 0) {
        out += `<line x1="${x + 20}" y1="${rowTop}" x2="${x + w - 20}" y2="${rowTop}" stroke="#2A251F" stroke-width="1.5"/>`;
      }
      for (let c = 0; c < 3; c++) {
        if (c < showCol && r[c] !== undefined && r[c] !== null && r[c] !== "") {
          const cx = x + colW * c + colW / 2;
          const col = c === 0 ? C.ink : c === 1 ? C.teal : C.gold;
          out += `<text x="${cx.toFixed(1)}" y="${ry}" text-anchor="middle" fill="${col}" font-size="36" font-weight="700">${esc(r[c])}</text>`;
        }
      }
    });
    if (footerText) {
      const fTop = y + headerH + rows.length * rowH;
      const fy = fTop + 48;
      if (hiFooter) {
        out += `<rect x="${x + 16}" y="${fTop + 6}" width="${w - 32}" height="56" rx="12" fill="${C.goldDeep}" opacity="0.95"/>`;
      }
      out += `<line x1="${x + 20}" y1="${fTop}" x2="${x + w - 20}" y2="${fTop}" stroke="${C.gold}" stroke-width="2.5"/>`;
      out += `<text x="${(x + w / 2).toFixed(1)}" y="${fy}" text-anchor="middle" fill="${C.gold}" font-size="36" font-weight="800">${esc(footerText)}</text>`;
    }
    out += `</g>`;
    return out;
  }

  function stepStack(x, y, w, steps, activeIdx) {
    // Renders worked sum steps vertically; activeIdx highlighted, earlier softly dimmed
    let out = "";
    const stepH = 108;
    const gap = 16;
    for (let i = 0; i <= Math.min(activeIdx, steps.length - 1); i++) {
      const st = steps[i];
      const sy = y + i * (stepH + gap);
      const isCur = i === activeIdx;
      const tone = st.tone || (isCur ? "gold" : "dark");
      const fill = tone === "coral" ? C.coralDeep : tone === "teal" ? C.tealDeep : isCur ? C.goldDeep : C.panel;
      const stroke = tone === "coral" ? C.coral : tone === "teal" ? C.teal : isCur ? C.gold : C.stroke;
      const op = isCur ? 1 : 0.72;
      const tc = tone === "coral" ? C.coral : tone === "teal" ? C.teal : isCur ? C.gold : C.ink;
      out += `
        <g opacity="${op.toFixed(2)}">
          <rect x="${x}" y="${sy}" width="${w}" height="${stepH}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <text x="${x + 28}" y="${sy + 68}" fill="${tc}" font-size="40" font-weight="800">${esc(st.text)}</text>
        </g>
      `;
    }
    return out;
  }

  function bellCurve(x, y, w, h, mode, stepIdx = 0) {
    const baseY = y + h - 74;
    const peakH = h - 135;
    const cx = x + w / 2;
    const sigPx = w / 7.2;

    function gx(z) { return cx + z * sigPx; }
    function gy(z) { return baseY - peakH * Math.exp(-0.5 * z * z); }

    function bandPath(z1, z2) {
      let d = `M ${gx(z1).toFixed(1)} ${baseY}`;
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const z = z1 + (z2 - z1) * (i / steps);
        d += ` L ${gx(z).toFixed(1)} ${gy(z).toFixed(1)}`;
      }
      d += ` L ${gx(z2).toFixed(1)} ${baseY} Z`;
      return d;
    }

    let curveD = "";
    for (let i = 0; i <= 80; i++) {
      const z = -3.3 + 6.6 * (i / 80);
      curveD += (i === 0 ? "M " : " L ") + `${gx(z).toFixed(1)} ${gy(z).toFixed(1)}`;
    }

    let fills = "";
    let labels = "";
    if (mode === 0) {
      if (stepIdx >= 1) {
        fills += `<path d="${bandPath(-1.2, 1.2)}" fill="${C.gold}" opacity="0.22"/>`;
      }
      if (stepIdx >= 2) {
        fills += `<path d="${bandPath(-3.3, -2.0)}" fill="${C.coral}" opacity="0.32"/>`;
        fills += `<path d="${bandPath(2.0, 3.3)}" fill="${C.coral}" opacity="0.32"/>`;
        labels += `<text x="${(x + 170).toFixed(1)}" y="${y + 84}" text-anchor="middle" fill="${C.coral}" font-size="34" font-weight="800">Rare Tails</text>`;
      }
    }
    if (mode >= 3 && mode !== 4) {
      fills += `<path d="${bandPath(-3, 3)}" fill="${C.teal}" opacity="0.16"/>`;
      labels += `<text x="${gx(2.55).toFixed(1)}" y="${y + 72}" text-anchor="middle" fill="${C.teal}" font-size="34" font-weight="800">±3σ · 99.7%</text>`;
    }
    if (mode >= 2 && mode !== 4) {
      fills += `<path d="${bandPath(-2, 2)}" fill="${C.teal}" opacity="0.24"/>`;
      labels += `<text x="${gx(-1.85).toFixed(1)}" y="${y + 72}" text-anchor="middle" fill="${C.teal}" font-size="34" font-weight="800">±2σ · 95%</text>`;
    }
    if (mode >= 1 && mode !== 4) {
      fills += `<path d="${bandPath(-1, 1)}" fill="${C.gold}" opacity="0.34"/>`;
      labels += `<text x="${cx.toFixed(1)}" y="${(baseY - peakH * 0.42).toFixed(1)}" text-anchor="middle" fill="${C.ink}" font-size="40" font-weight="800">±1σ · 68%</text>`;
    }
    if (mode === 4 && stepIdx >= 1) {
      fills += `<path d="${bandPath(-3.3, -1.65)}" fill="${C.coral}" opacity="0.55"/>`;
      labels += `<text x="${(x + 210).toFixed(1)}" y="${y + 84}" text-anchor="middle" fill="${C.coral}" font-size="36" font-weight="800">One Tail · Loss</text>`;
      labels += `<text x="${(x + w - 260).toFixed(1)}" y="${y + 84}" text-anchor="middle" fill="${C.gold}" font-size="34" font-weight="800">95%: 1.65σ · 99%: 2.33σ</text>`;
    }

    const panelFill = (mode >= 1 && stepIdx >= 1 && stepIdx % 2 === 1) ? "#252019" : C.panel;
    return `
      <g data-card="1">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${panelFill}" stroke="${C.stroke}" stroke-width="2.5"/>
        ${fills}
        <path d="${curveD}" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="${x + 36}" y1="${baseY}" x2="${x + w - 36}" y2="${baseY}" stroke="${C.stroke}" stroke-width="3"/>
        <line x1="${cx.toFixed(1)}" y1="${y + 52}" x2="${cx.toFixed(1)}" y2="${baseY}" stroke="${C.gold}" stroke-width="2.5" stroke-dasharray="7 6"/>
        <text x="${cx.toFixed(1)}" y="${baseY + 46}" text-anchor="middle" fill="${C.gold}" font-size="34" font-weight="800">Mean</text>
        ${labels}
      </g>
    `;
  }

  function pauseRing(t, hold) {
    if (!hold || t < hold.start || t >= hold.end) return "";
    if (root.RoomCountdown && root.RoomCountdown.svg) {
      return root.RoomCountdown.svg(t, { start: hold.start, end: hold.end, cx: 1140, cy: 112, r: 46 });
    }
    return "";
  }

  function mindMap(activeBranch, focusIdx = -1) {
    const branches = [
      { x: 90,  y: 120, title: "1. Mean",          body: ["Sum ÷ n", "Devs sum = 0"],   tone: "gold" },
      { x: 660, y: 120, title: "2. Variance & SD", body: ["Avg square", "SD = √Var"],   tone: "teal" },
      { x: 90,  y: 375, title: "3. CV & Bell",     body: ["SD ÷ Mean", "68 · 95 · 99.7%"], tone: "gold" },
      { x: 660, y: 375, title: "4. Volatility",    body: ["× √T  or  ÷ √T"],            tone: "teal" },
    ];
    let out = heading("Mind Map", C.gold, 78);
    branches.forEach((b, i) => {
      if (i < activeBranch) {
        const isHi = (focusIdx === i);
        out += card(b.x, b.y, 530, 215, b.title, b.body, {
          tone: b.tone,
          bodySize: 38,
          strokeW: isHi ? 5 : 2.5,
          highlightLine: isHi ? 0 : -1,
        });
      }
    });
    return out;
  }

  function endCard(t, showEndLine, stepIdx = 0) {
    const sub = showEndLine ? "See you in the next class" : "Next: Basel I & Bank Capital";
    const fill = (stepIdx % 2 === 1) ? C.goldDeep : C.panel;
    const subCol = (stepIdx % 2 === 1) ? C.gold : C.ink;
    return `
      <g data-card="1">
        <rect x="315" y="74" width="650" height="260" rx="22" fill="${fill}" stroke="${C.gold}" stroke-width="3.5"/>
        <text x="640" y="168" text-anchor="middle" fill="${C.gold}" font-size="60" font-weight="800">OfficerOS</text>
        <text x="640" y="254" text-anchor="middle" fill="${subCol}" font-size="38" font-weight="700">${esc(sub)}</text>
      </g>
    `;
  }

  root.B03UI = {
    C, clamp, lin, ease, lerp, esc,
    backdrop, heading, card, spreadChart, calcTable, stepStack, bellCurve, pauseRing, mindMap, endCard,
  };
})(window);
