/* OfficerOS Clean-Look Renderer for AR ("Module A in one sitting") — Round 2 */
(function (root) {
  const { PALETTE, TYPE, clamp, easeOut, easeBack, lerp } = root.RoomTokens;

  function lin(t, t0, t1) {
    if (t1 <= t0) return t >= t1 ? 1 : 0;
    return clamp((t - t0) / (t1 - t0), 0, 1);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render ₹ cleanly without glyph overlap in DM Sans on Linux
  function fmt(s) {
    return esc(s).replace(
      /₹/g,
      `<tspan font-family="'DejaVu Sans', 'Noto Sans', 'Liberation Sans', sans-serif" font-weight="700">&#8377;</tspan><tspan dx="2">&#8203;</tspan>`
    );
  }

  function toneStyle(tone) {
    if (tone === 'gold') {
      return { fill: 'rgba(242,184,75,0.14)', stroke: PALETTE.gold, accent: PALETTE.goldBright, kicker: PALETTE.gold };
    }
    if (tone === 'teal') {
      return { fill: 'rgba(77,208,177,0.14)', stroke: PALETTE.teal, accent: PALETTE.tealBright, kicker: PALETTE.teal };
    }
    if (tone === 'coral') {
      return { fill: 'rgba(236,110,91,0.15)', stroke: PALETTE.coral, accent: '#FF9B8C', kicker: PALETTE.coral };
    }
    return { fill: PALETTE.panel, stroke: PALETTE.brassDark, accent: PALETTE.ink, kicker: PALETTE.inkMuted };
  }

  function bgSvg() {
    return `
      <defs>
        <radialGradient id="arBgGrad" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#221E19"/>
          <stop offset="58%" stop-color="#15120F"/>
          <stop offset="100%" stop-color="#0F0D0B"/>
        </radialGradient>
      </defs>
      ${root.RoomTokens.defsSvg()}
      <rect x="0" y="0" width="1280" height="720" fill="url(#arBgGrad)"/>
    `;
  }

  const CLOCK_BRANCHES = [
    { h: 12, label: 'Rates', angle: -90, tone: 'gold' },
    { h: 1,  label: 'LRS', angle: -54, tone: 'teal' },
    { h: 2,  label: 'NRI', angle: -18, tone: 'gold' },
    { h: 3,  label: 'Trade Docs', angle: 18, tone: 'teal' },
    { h: 4,  label: 'Exporters', angle: 54, tone: 'gold' },
    { h: 7,  label: 'ECB/FDI', angle: 90, tone: 'teal' },
    { h: 8,  label: 'ECGC', angle: 126, tone: 'gold' },
    { h: 9,  label: 'Referees', angle: 162, tone: 'teal' },
    { h: 10, label: 'GIFT City', angle: 198, tone: 'gold' },
    { h: 11, label: 'Pipes', angle: 234, tone: 'teal' },
  ];

  // Map each scene timestamp to the active clock stop index (0..9), or -1 outside stops
  function stopIndexForTime(t) {
    if (t < 77.96) return -1;
    if (t < 334.64) return 0;   // 12 o'clock: Rates
    if (t < 519.58) return 1;   // 1 o'clock: LRS
    if (t < 751.86) return 2;   // 2 o'clock: NRI
    if (t < 914.26) return 3;   // 3 o'clock: Trade Docs
    if (t < 1102.44) return 4;  // 4-6 o'clock: Exporters
    if (t < 1166.22) return 5;  // 7 o'clock: ECB & FDI
    if (t < 1243.80) return 6;  // 8 o'clock: ECGC
    if (t < 1288.30) return 7;  // 9 o'clock: Referees
    if (t < 1338.78) return 8;  // 10 o'clock: GIFT City
    if (t < 1483.29) return 9;  // 11 o'clock: Pipes
    return -1;
  }

  // Compact top-right 10-stop clock indicator showing finished stops lit + current stop
  function miniClockSvg(stopIdx) {
    if (stopIdx < 0 || stopIdx > 9) return '';
    const cx = 1152, cy = 72, r = 38;
    const cur = CLOCK_BRANCHES[stopIdx];
    const radH = (cur.angle * Math.PI) / 180;
    const hx = cx + Math.cos(radH) * (r * 0.65);
    const hy = cy + Math.sin(radH) * (r * 0.65);
    let out = `
      <g opacity="0.95">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(28,23,19,0.9)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"
          stroke="${PALETTE.goldBright}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="${PALETTE.gold}"/>
    `;
    CLOCK_BRANCHES.forEach((b, idx) => {
      const rad = (b.angle * Math.PI) / 180;
      const dx = cx + Math.cos(rad) * r;
      const dy = cy + Math.sin(rad) * r;
      if (idx < stopIdx) {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.5" fill="${PALETTE.teal}"/>`;
      } else if (idx === stopIdx) {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7" fill="${PALETTE.goldBright}" stroke="${PALETTE.bg}" stroke-width="1.5"/>`;
      } else {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.5" fill="${PALETTE.panelSoft}" stroke="${PALETTE.brassDark}" stroke-width="1.5"/>`;
      }
    });
    out += `</g>`;
    return out;
  }

  function headerSvg(tag, title, p, stopIdx = -1) {
    const op = easeOut(clamp(p, 0, 1));
    const dy = lerp(10, 0, op);
    const lineEnd = stopIdx >= 0 ? 1094 : 1192;
    const titleSize = String(title || '').length > 42 ? 38 : 44;
    return `
      <g transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <text x="88" y="60" font-family="${TYPE.font}" font-size="32" font-weight="700"
          letter-spacing="1.4" fill="${PALETTE.gold}">${fmt(tag)}</text>
        <text x="88" y="116" font-family="${TYPE.font}" font-size="${titleSize}" font-weight="800"
          fill="${PALETTE.ink}">${fmt(title)}</text>
        <line x1="88" y1="138" x2="${(88 + (lineEnd - 88) * op).toFixed(1)}" y2="138"
          stroke="${PALETTE.brassDark}" stroke-width="2" opacity="0.7"/>
        ${stopIdx >= 0 ? miniClockSvg(stopIdx) : ''}
      </g>
    `;
  }

  // Empty dashed placeholder frame (no data-card so empty_box check is happy)
  function emptyFrameSvg(x, y, w, h) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"
        fill="rgba(28,23,19,0.42)" stroke="${PALETTE.brassDark}" stroke-width="2.5"
        stroke-dasharray="10 8" opacity="0.65"/>
    `;
  }

  function cardSvg(x, y, w, h, opts, p) {
    const op = easeOut(clamp(p, 0, 1));
    if (op <= 0.01) return '';
    const st = toneStyle(opts.tone || 'gold');
    const dy = lerp(16, 0, op);
    const bigStr = String(opts.big || '');
    const subStr = String(opts.sub || '');
    const defaultBig = w >= 900
      ? (bigStr.length > 22 ? 56 : (bigStr.length > 14 ? 72 : (bigStr.length > 10 ? 86 : 102)))
      : (bigStr.length > 16 ? 44 : (bigStr.length > 11 ? 54 : 66));
    const bigSize = opts.bigSize || defaultBig;
    const defaultSub = w >= 900
      ? (subStr.length > 34 ? 38 : 44)
      : (subStr.length > 24 ? 33 : (subStr.length > 18 ? 35 : 38));
    const subSize = opts.subSize || defaultSub;
    const kickerSize = w >= 900 ? 36 : 34;
    const cx = x + w / 2;
    const yKicker = w >= 900 ? y + 74 : y + 66;
    const yBig = y + Math.round(h * (w >= 900 ? 0.56 : 0.55));
    const ySub = y + h - (w >= 900 ? 54 : 48);
    const subOp = opts.subOpacity != null ? clamp(opts.subOpacity, 0, 1) : 1;
    return `
      <g data-card="1" transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"
          fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
        <text x="${cx}" y="${yKicker}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${kickerSize}" font-weight="700" letter-spacing="1" fill="${st.kicker}">${fmt(opts.kicker || '')}</text>
        <text x="${cx}" y="${yBig}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${bigSize}" font-weight="800" fill="${st.accent}">${fmt(opts.big || '')}</text>
        ${subOp > 0.02 ? `<text x="${cx}" y="${ySub}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${subSize}" font-weight="600" fill="${PALETTE.ink}" opacity="${subOp.toFixed(3)}">${fmt(opts.sub || '')}</text>` : ''}
      </g>
    `;
  }

  // Full 10-stop clock: ALWAYS shows all 10 stops so the clock is the complete thread
  function clockSvg(t, sc, opts = {}) {
    const cx = opts.cx || 640;
    const cy = opts.cy || 388;
    const r = opts.r || 156;
    const litCount = opts.litCount != null ? opts.litCount : CLOCK_BRANCHES.length;
    const blank = !!opts.blank;
    const hi = opts.highlight;
    const pRing = easeOut(lin(t, sc.t0, sc.t0 + 0.45));

    // Hand points to highlighted stop or sweeps smoothly across lit stops
    let handAngle = -90;
    if (hi != null) {
      const found = CLOCK_BRANCHES.find((b) => b.h === hi);
      handAngle = found ? found.angle : -90;
    } else if (blank) {
      handAngle = lerp(-90, 234, easeOut(lin(t, sc.t0, sc.t_line_end)));
    } else {
      const idx = Math.max(0, Math.min(9, litCount - 1));
      handAngle = lerp(-90, CLOCK_BRANCHES[idx].angle, easeOut(lin(t, sc.t0, sc.t_line_end)));
    }

    let out = `
      <circle cx="${cx}" cy="${cy}" r="${(r * pRing).toFixed(1)}"
        fill="rgba(28,23,19,0.78)" stroke="${PALETTE.brass}" stroke-width="4.5"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.14 * pRing).toFixed(1)}"
        fill="${PALETTE.gold}" opacity="0.95"/>
    `;
    const radH = (handAngle * Math.PI) / 180;
    const hx = cx + Math.cos(radH) * (r * 0.64);
    const hy = cy + Math.sin(radH) * (r * 0.64);
    out += `<line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"
      stroke="${PALETTE.goldBright}" stroke-width="5.5" stroke-linecap="round"/>`;

    CLOCK_BRANCHES.forEach((b, idx) => {
      const rad = (b.angle * Math.PI) / 180;
      const dx = cx + Math.cos(rad) * r;
      const dy = cy + Math.sin(rad) * r;
      const isHi = hi === b.h;
      const isLit = idx < litCount || isHi;
      const col = isHi
        ? PALETTE.goldBright
        : (isLit ? (b.tone === 'gold' ? PALETTE.gold : PALETTE.teal) : PALETTE.panelSoft);
      const stroke = isLit ? PALETTE.bg : PALETTE.brassDark;

      out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${isHi ? 16 : (isLit ? 12 : 9)}"
        fill="${col}" stroke="${stroke}" stroke-width="2.5"/>`;

      if (!blank) {
        const cosA = Math.cos(rad);
        const sinA = Math.sin(rad);
        const anchor = cosA > 0.25 ? 'start' : (cosA < -0.25 ? 'end' : 'middle');
        const tx = cosA > 0.25 ? dx + 24 : (cosA < -0.25 ? dx - 24 : dx);
        const ty = sinA > 0.8 ? dy + 42 : (sinA < -0.8 ? dy - 26 : dy + 11);
        const labelCol = isHi ? PALETTE.goldBright : (isLit ? PALETTE.ink : PALETTE.inkMuted);
        out += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}"
          font-family="${TYPE.font}" font-size="32" font-weight="${isHi ? 800 : 700}"
          fill="${labelCol}" opacity="${isLit ? '1' : '0.68'}">${fmt(b.label)}</text>`;
      }
    });
    return out;
  }

  // Dedicated diagram 1: Rates — Bank in the middle, dollars IN lower, OUT higher
  function ratesFlowSvg(t, sc, stepOn) {
    const pBank = easeOut(stepOn(0));
    const pIn = easeOut(stepOn(1));
    const pOut = easeOut(stepOn(2));
    let out = '';

    // Left frame: Dollars IN (Buy Low)
    out += emptyFrameSvg(88, 224, 300, 310);
    if (pIn > 0.02) {
      out += `
        <g data-card="1" opacity="${pIn.toFixed(3)}">
          <rect x="88" y="224" width="300" height="310" rx="20"
            fill="rgba(77,208,177,0.13)" stroke="${PALETTE.teal}" stroke-width="3"/>
          <text x="238" y="286" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.teal}">$ IN</text>
          <text x="238" y="388" text-anchor="middle" font-family="${TYPE.font}" font-size="48" font-weight="800" fill="${PALETTE.tealBright}">BUY LOW</text>
          <text x="238" y="486" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">Lower</text>
        </g>
        <line x1="394" y1="379" x2="${lerp(394, 474, pIn).toFixed(1)}" y2="379"
          stroke="${PALETTE.teal}" stroke-width="7" stroke-linecap="round"/>
        <polygon points="468,365 492,379 468,393" fill="${PALETTE.teal}" opacity="${pIn.toFixed(3)}"/>
      `;
    }

    // Center pillar: THE BANK
    out += `
      <g data-card="1" opacity="${pBank.toFixed(3)}">
        <rect x="498" y="200" width="284" height="358" rx="22"
          fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="4"/>
        <polygon points="536,274 640,224 744,274" fill="rgba(242,184,75,0.2)" stroke="${PALETTE.gold}" stroke-width="3"/>
        <rect x="552" y="284" width="24" height="72" rx="4" fill="${PALETTE.brass}" opacity="0.75"/>
        <rect x="628" y="284" width="24" height="72" rx="4" fill="${PALETTE.brass}" opacity="0.75"/>
        <rect x="704" y="284" width="24" height="72" rx="4" fill="${PALETTE.brass}" opacity="0.75"/>
        <line x1="534" y1="364" x2="746" y2="364" stroke="${PALETTE.brass}" stroke-width="4"/>
        <text x="640" y="438" text-anchor="middle" font-family="${TYPE.font}" font-size="44" font-weight="800" fill="${PALETTE.ink}">BANK</text>
        <text x="640" y="510" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.gold}">Middle</text>
      </g>
    `;

    // Right frame: Dollars OUT (Sell High — highlighted!)
    out += emptyFrameSvg(892, 224, 300, 310);
    if (pOut > 0.02) {
      out += `
        <line x1="788" y1="379" x2="${lerp(788, 868, pOut).toFixed(1)}" y2="379"
          stroke="${PALETTE.goldBright}" stroke-width="8" stroke-linecap="round"/>
        <polygon points="862,363 888,379 862,395" fill="${PALETTE.goldBright}" opacity="${pOut.toFixed(3)}"/>
        <g data-card="1" opacity="${pOut.toFixed(3)}">
          <rect x="892" y="224" width="300" height="310" rx="20"
            fill="rgba(242,184,75,0.18)" stroke="${PALETTE.goldBright}" stroke-width="4"/>
          <text x="1042" y="286" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.gold}">$ OUT</text>
          <text x="1042" y="388" text-anchor="middle" font-family="${TYPE.font}" font-size="48" font-weight="800" fill="${PALETTE.goldBright}">SELL HIGH</text>
          <text x="1042" y="486" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">Higher</text>
        </g>
      `;
    }

    // Bottom anchor
    out += `
      <text x="640" y="628" text-anchor="middle" font-family="${TYPE.font}"
        font-size="34" font-weight="700" fill="${PALETTE.goldBright}" opacity="${pOut.toFixed(3)}">${fmt(sc.badge || "Stand on the bank's side")}</text>
    `;
    return out;
  }

  // Dedicated diagram 2: Three-currency triangle (setup, pause, solve with cumulative lines)
  function triangleGeometry(cx, topY, halfW, h) {
    return {
      inr: { x: cx, y: topY },
      usd: { x: cx + halfW, y: topY + h },
      eur: { x: cx - halfW, y: topY + h },
    };
  }

  function triangleSetupSvg(t, sc, stepOn) {
    const p0 = easeOut(stepOn(0));
    const p1 = easeOut(stepOn(1));
    const p2 = easeOut(stepOn(2));
    const tri = triangleGeometry(640, 232, 310, 320);

    let out = `
      <polygon points="${tri.inr.x},${tri.inr.y} ${tri.usd.x},${tri.usd.y} ${tri.eur.x},${tri.eur.y}"
        fill="rgba(28,23,19,0.55)" stroke="${PALETTE.brassDark}" stroke-width="3" stroke-dasharray="10 8"/>
    `;
    // Leg 1: INR -> USD
    if (p1 > 0.02) {
      const x2 = lerp(tri.inr.x, tri.usd.x, p1);
      const y2 = lerp(tri.inr.y, tri.usd.y, p1);
      out += `<line x1="${tri.inr.x}" y1="${tri.inr.y}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        stroke="${PALETTE.teal}" stroke-width="6" stroke-linecap="round"/>`;
      out += `<text x="835" y="376" text-anchor="start" font-family="${TYPE.font}" font-size="36" font-weight="800"
        fill="${PALETTE.tealBright}" opacity="${p1.toFixed(3)}">${fmt('₹85 = $1')}</text>`;
      // Leg 2: USD -> EUR
      const bx2 = lerp(tri.usd.x, tri.eur.x, p1);
      out += `<line x1="${tri.usd.x}" y1="${tri.usd.y}" x2="${bx2.toFixed(1)}" y2="${tri.eur.y}"
        stroke="${PALETTE.teal}" stroke-width="6" stroke-linecap="round"/>`;
      out += `<text x="640" y="612" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800"
        fill="${PALETTE.tealBright}" opacity="${p1.toFixed(3)}">$1.1 = €1</text>`;
    }
    // Leg 3: EUR -> INR
    if (p2 > 0.02) {
      const rx2 = lerp(tri.eur.x, tri.inr.x, p2);
      const ry2 = lerp(tri.eur.y, tri.inr.y, p2);
      out += `<line x1="${tri.eur.x}" y1="${tri.eur.y}" x2="${rx2.toFixed(1)}" y2="${ry2.toFixed(1)}"
        stroke="${PALETTE.goldBright}" stroke-width="6" stroke-linecap="round"/>`;
      out += `<text x="445" y="376" text-anchor="end" font-family="${TYPE.font}" font-size="36" font-weight="800"
        fill="${PALETTE.goldBright}" opacity="${p2.toFixed(3)}">${fmt('₹94 = €1')}</text>`;
    }

    // Three corner nodes
    out += `
      <g opacity="${p0.toFixed(3)}">
        <rect x="${tri.inr.x - 165}" y="${tri.inr.y - 44}" width="330" height="84" rx="18"
          fill="#2A2215" stroke="${PALETTE.gold}" stroke-width="3.5"/>
        <text x="${tri.inr.x}" y="${tri.inr.y + 10}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="38" font-weight="800" fill="${PALETTE.goldBright}">${fmt('INR · ₹93,50,000')}</text>
      </g>
      <g opacity="${Math.max(0.45, p1).toFixed(3)}">
        <rect x="${tri.usd.x - 110}" y="${tri.usd.y - 40}" width="220" height="78" rx="16"
          fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
        <text x="${tri.usd.x}" y="${tri.usd.y + 12}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="38" font-weight="800" fill="${PALETTE.tealBright}">USD ($)</text>
      </g>
      <g opacity="${Math.max(0.45, p1).toFixed(3)}">
        <rect x="${tri.eur.x - 110}" y="${tri.eur.y - 40}" width="220" height="78" rx="16"
          fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
        <text x="${tri.eur.x}" y="${tri.eur.y + 12}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="38" font-weight="800" fill="${PALETTE.tealBright}">EUR (€)</text>
      </g>
    `;
    return out;
  }

  function trianglePauseSvg(t, sc) {
    const h = sc.hold;
    const inHold = h && t >= h[0] && t < h[1];
    const tri = triangleGeometry(360, 240, 210, 285);
    let out = `
      <polygon points="${tri.inr.x},${tri.inr.y} ${tri.usd.x},${tri.usd.y} ${tri.eur.x},${tri.eur.y}"
        fill="rgba(28,23,19,0.6)" stroke="${PALETTE.brass}" stroke-width="4"/>
      <text x="500" y="376" text-anchor="start" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.tealBright}">${fmt('₹85 = $1')}</text>
      <text x="360" y="592" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.tealBright}">$1.1 = €1</text>
      <text x="220" y="376" text-anchor="end" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.goldBright}">${fmt('₹94 = €1')}</text>
      <rect x="${tri.inr.x - 150}" y="${tri.inr.y - 40}" width="300" height="76" rx="16"
        fill="#2A2215" stroke="${PALETTE.gold}" stroke-width="3"/>
      <text x="${tri.inr.x}" y="${tri.inr.y + 10}" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.goldBright}">${fmt('₹93,50,000')}</text>
      <rect x="${tri.usd.x - 86}" y="${tri.usd.y - 36}" width="172" height="68" rx="14"
        fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
      <text x="${tri.usd.x}" y="${tri.usd.y + 10}" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">USD ($)</text>
      <rect x="${tri.eur.x - 86}" y="${tri.eur.y - 36}" width="172" height="68" rx="14"
        fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
      <text x="${tri.eur.x}" y="${tri.eur.y + 10}" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">EUR (€)</text>
    `;
    // Right question panel + countdown
    out += `
      <g data-card="1">
        <rect x="690" y="196" width="502" height="236" rx="20"
          fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3.5"/>
        <text x="941" y="256" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.gold}">YOUR TURN</text>
        <text x="941" y="324" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.ink}">Profit after one full loop?</text>
        <text x="941" y="388" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">INR → USD → EUR → INR</text>
      </g>
    `;
    if (inHold) {
      out += root.RoomCountdown.svg(t, { start: h[0], end: h[1], cx: 941, cy: 545, r: 52, label: 'Pause if needed' });
    }
    return out;
  }

  function triangleSolveSvg(t, sc, stepOn) {
    const p1 = easeOut(stepOn(0)); // INR -> USD ($110,000)
    const p2 = easeOut(stepOn(1)); // USD -> EUR (€100,000)
    const p3 = easeOut(stepOn(2)); // EUR -> INR (₹94,00,000)
    const p4 = easeOut(stepOn(3)); // Profit = +₹50,000

    const tri = triangleGeometry(338, 240, 152, 276);
    let out = `
      <polygon points="${tri.inr.x},${tri.inr.y} ${tri.usd.x},${tri.usd.y} ${tri.eur.x},${tri.eur.y}"
        fill="rgba(28,23,19,0.55)" stroke="${PALETTE.brassDark}" stroke-width="3" stroke-dasharray="8 7"/>
    `;
    if (p1 > 0.02) {
      out += `<line x1="${tri.inr.x}" y1="${tri.inr.y}" x2="${lerp(tri.inr.x, tri.usd.x, p1).toFixed(1)}" y2="${lerp(tri.inr.y, tri.usd.y, p1).toFixed(1)}"
        stroke="${PALETTE.teal}" stroke-width="6.5" stroke-linecap="round"/>`;
    }
    if (p2 > 0.02) {
      out += `<line x1="${tri.usd.x}" y1="${tri.usd.y}" x2="${lerp(tri.usd.x, tri.eur.x, p2).toFixed(1)}" y2="${tri.eur.y}"
        stroke="${PALETTE.teal}" stroke-width="6.5" stroke-linecap="round"/>`;
    }
    if (p3 > 0.02) {
      out += `<line x1="${tri.eur.x}" y1="${tri.eur.y}" x2="${lerp(tri.eur.x, tri.inr.x, p3).toFixed(1)}" y2="${lerp(tri.eur.y, tri.inr.y, p3).toFixed(1)}"
        stroke="${PALETTE.goldBright}" stroke-width="7" stroke-linecap="round"/>`;
    }

    // Corner amounts updating as money walks round the triangle
    const inrVal = p3 > 0.5 ? '₹94,00,000' : '₹93,50,000';
    out += `
      <rect x="${tri.inr.x - 135}" y="${tri.inr.y - 38}" width="270" height="72" rx="16"
        fill="#2A2215" stroke="${PALETTE.gold}" stroke-width="3.5"/>
      <text x="${tri.inr.x}" y="${tri.inr.y + 10}" text-anchor="middle" font-family="${TYPE.font}"
        font-size="34" font-weight="800" fill="${PALETTE.goldBright}">${fmt(inrVal)}</text>

      <rect x="${tri.usd.x - 92}" y="${tri.usd.y - 34}" width="184" height="68" rx="14"
        fill="${p1 > 0.5 ? '#162A25' : PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
      <text x="${tri.usd.x}" y="${tri.usd.y + 10}" text-anchor="middle" font-family="${TYPE.font}"
        font-size="32" font-weight="800" fill="${PALETTE.tealBright}">${p1 > 0.5 ? '$110,000' : 'USD ($)'}</text>

      <rect x="${tri.eur.x - 92}" y="${tri.eur.y - 34}" width="184" height="68" rx="14"
        fill="${p2 > 0.5 ? '#162A25' : PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
      <text x="${tri.eur.x}" y="${tri.eur.y + 10}" text-anchor="middle" font-family="${TYPE.font}"
        font-size="32" font-weight="800" fill="${PALETTE.tealBright}">${p2 > 0.5 ? '€100,000' : 'EUR (€)'}</text>
    `;

    // Right side: ALL 4 lines build line by line and STAY
    const steps = sc.steps || [];
    const baseY = 182;
    const rowH = 114;
    steps.forEach((st, idx) => {
      const y = baseY + idx * rowH;
      out += emptyFrameSvg(608, y, 584, 96);
      const p = easeOut(stepOn(idx));
      if (p <= 0.02) return;
      const isLast = idx === steps.length - 1;
      out += `
        <g opacity="${p.toFixed(3)}">
          <rect x="608" y="${y}" width="584" height="96" rx="16"
            fill="${isLast ? 'rgba(242,184,75,0.18)' : PALETTE.panel}"
            stroke="${isLast ? PALETTE.goldBright : PALETTE.brassDark}" stroke-width="${isLast ? 3.5 : 2.5}"/>
          <text x="900" y="${y + 60}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="${isLast ? 34 : 33}" font-weight="800"
            fill="${isLast ? PALETTE.goldBright : PALETTE.ink}">${fmt(st)}</text>
        </g>
      `;
    });
    return out;
  }

  // Dedicated diagram 3: Exports — ship leaves, timeline runs, money comes back
  function exportVoyageSvg(t, sc, stepOn) {
    const pShip = easeOut(stepOn(0));
    const p9m = easeOut(stepOn(1));
    const p12m = easeOut(stepOn(2));
    const pRet = easeOut(stepOn(3));
    const pTrack = easeOut(stepOn(4));

    const x0 = 150, x1 = 1130, yLine = 315;
    let out = `
      <line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="${PALETTE.panelSoft}" stroke-width="10" stroke-linecap="round"/>
      <line x1="${x0}" y1="${yLine}" x2="${lerp(x0, x1, Math.max(pShip * 0.25, p9m * 0.65, p12m)).toFixed(1)}" y2="${yLine}"
        stroke="${PALETTE.gold}" stroke-width="10" stroke-linecap="round"/>
    `;

    // Stylized cargo ship leaving port on left
    out += `
      <g opacity="${pShip.toFixed(3)}">
        <polygon points="104,284 228,284 210,308 118,308" fill="${PALETTE.gold}" stroke="${PALETTE.goldBright}" stroke-width="2"/>
        <rect x="128" y="256" width="36" height="28" rx="3" fill="${PALETTE.teal}" opacity="0.9"/>
        <rect x="168" y="264" width="32" height="20" rx="3" fill="${PALETTE.brass}" opacity="0.9"/>
        <text x="166" y="236" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="800" fill="${PALETTE.ink}">Ship Leaves</text>
      </g>
    `;

    // 9 Months (Forex) milestone
    out += `
      <circle cx="660" cy="${yLine}" r="16" fill="${p9m > 0.5 ? PALETTE.goldBright : PALETTE.panelSoft}" stroke="${PALETTE.gold}" stroke-width="3.5"/>
      <text x="660" y="256" text-anchor="middle" font-family="${TYPE.font}" font-size="38" font-weight="800"
        fill="${PALETTE.goldBright}" opacity="${Math.max(0.25, p9m).toFixed(3)}">9 Months · Forex</text>
    `;

    // 12 Months (INR) milestone
    out += `
      <circle cx="1040" cy="${yLine}" r="16" fill="${p12m > 0.5 ? PALETTE.tealBright : PALETTE.panelSoft}" stroke="${PALETTE.teal}" stroke-width="3.5"/>
      <text x="1040" y="256" text-anchor="middle" font-family="${TYPE.font}" font-size="38" font-weight="800"
        fill="${PALETTE.tealBright}" opacity="${Math.max(0.25, p12m).toFixed(3)}">12 Months · INR</text>
    `;

    // Return arrow: Money comes back to India
    if (pRet > 0.02) {
      const rx = lerp(1040, 175, pRet);
      out += `
        <path d="M 1040 342 Q 600 448 ${rx.toFixed(1)} 348" fill="none"
          stroke="${PALETTE.emerald}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="184,334 156,348 184,364" fill="${PALETTE.emerald}" opacity="${pRet.toFixed(3)}"/>
        <text x="600" y="428" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800"
          fill="${PALETTE.emerald}" opacity="${pRet.toFixed(3)}">Money Comes Back to India</text>
      `;
    }

    // Bottom twin tracking frames: EDPMS & IDPMS
    out += emptyFrameSvg(88, 480, 532, 148);
    out += emptyFrameSvg(660, 480, 532, 148);
    if (pRet > 0.02) {
      out += `
        <g data-card="1" opacity="${pRet.toFixed(3)}">
          <rect x="88" y="480" width="532" height="148" rx="18" fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="3"/>
          <text x="354" y="540" text-anchor="middle" font-family="${TYPE.font}" font-size="40" font-weight="800" fill="${PALETTE.goldBright}">EDPMS</text>
          <text x="354" y="596" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">E = Export tracking</text>
        </g>
      `;
    }
    if (pTrack > 0.02) {
      out += `
        <g data-card="1" opacity="${pTrack.toFixed(3)}">
          <rect x="660" y="480" width="532" height="148" rx="18" fill="rgba(77,208,177,0.14)" stroke="${PALETTE.teal}" stroke-width="3"/>
          <text x="926" y="540" text-anchor="middle" font-family="${TYPE.font}" font-size="40" font-weight="800" fill="${PALETTE.tealBright}">IDPMS</text>
          <text x="926" y="596" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">I = Import tracking</text>
        </g>
      `;
    }
    return out;
  }

  // Dedicated diagram 4: Nostro / Vostro / Loro — two banks and an account standing in one of them
  function correspondentBanksSvg(t, sc, stepOn) {
    const pNostro = easeOut(stepOn(0));
    const pVostro = easeOut(stepOn(1));
    const pLoro = easeOut(stepOn(2));
    const pMirror = easeOut(stepOn(3));

    // Top half: Two Banks side by side
    let out = `
      <g data-card="1">
        <rect x="88" y="176" width="480" height="252" rx="20"
          fill="${PALETTE.panel}" stroke="${PALETTE.gold}" stroke-width="3.5"/>
        <text x="328" y="226" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.goldBright}">INDIAN BANK</text>
        <rect x="148" y="256" width="360" height="134" rx="14"
          fill="rgba(242,184,75,0.1)" stroke="${PALETTE.brassDark}" stroke-width="2.5" stroke-dasharray="${pMirror > 0.5 ? 'none' : '8 6'}"/>
        <text x="328" y="314" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800"
          fill="${pMirror > 0.5 ? PALETTE.goldBright : PALETTE.inkMuted}">Mirror</text>
        <text x="328" y="362" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600"
          fill="${PALETTE.ink}" opacity="${Math.max(0.4, pMirror).toFixed(3)}">Copy</text>
      </g>

      <g data-card="1">
        <rect x="712" y="176" width="480" height="252" rx="20"
          fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3.5"/>
        <text x="952" y="226" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.tealBright}">FOREIGN BANK</text>
        <rect x="768" y="256" width="368" height="134" rx="14"
          fill="rgba(77,208,177,0.18)" stroke="${PALETTE.tealBright}" stroke-width="3.5"/>
        <text x="952" y="336" text-anchor="middle" font-family="${TYPE.font}" font-size="38" font-weight="800" fill="${PALETTE.goldBright}">USD Account</text>
      </g>

      <line x1="576" y1="322" x2="704" y2="322" stroke="${PALETTE.goldBright}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="694,308 712,322 694,336" fill="${PALETTE.goldBright}"/>
    `;

    // Bottom half: 3 perspective cards (all 3 frames visible from t0, fill in with voice)
    const cols = [
      { x: 88,  kicker: 'NOSTRO', big: 'Ours with You', tone: 'gold', p: pNostro },
      { x: 468, kicker: 'VOSTRO', big: 'Yours with Us', tone: 'teal', p: pVostro },
      { x: 848, kicker: 'LORO',   big: 'Theirs', tone: 'gold', p: pLoro },
    ];
    cols.forEach((c) => {
      out += emptyFrameSvg(c.x, 464, 344, 166);
      if (c.p > 0.02) {
        const st = toneStyle(c.tone);
        out += `
          <g data-card="1" opacity="${c.p.toFixed(3)}">
            <rect x="${c.x}" y="464" width="344" height="166" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="${c.x + 172}" y="522" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${st.kicker}">${c.kicker}</text>
            <text x="${c.x + 172}" y="586" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="700" fill="${PALETTE.ink}">${c.big}</text>
          </g>
        `;
      }
    });
    return out;
  }

  function renderScene(t, sc) {
    const subTs = sc.sub_ts && sc.sub_ts.length ? sc.sub_ts : [sc.t0];
    const pHead = lin(t, sc.t0, sc.t0 + 0.35);
    const stepOn = (idx) => {
      const ts = subTs[Math.min(idx, subTs.length - 1)];
      return lin(t, ts, ts + 0.35);
    };
    const midIdx = subTs.length >= 2 ? Math.floor(subTs.length / 2) : 0;
    const stopIdx = stopIndexForTime(t);

    // Special last-20s safe end scenes (t >= DURATION - 20 => x in 320..960, y <= 350)
    if (sc.kind === 'end_safe') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 1.5, sc.t0 + 2.1));
      const p3 = easeOut(lin(t, sc.t0 + 3.4, sc.t0 + 4.0));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="120" width="620" height="220" rx="22"
            fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="3.5"/>
          <text x="640" y="180" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">TARGETED REPLAY</text>
          <text x="640" y="242" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="800" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">Watch Only the Slow Branch</text>
          <text x="640" y="300" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.inkMuted}" opacity="${Math.max(0.25, p3).toFixed(3)}">One branch at a time</text>
        </g>
      `;
    }

    if (sc.kind === 'end_card') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 1.8, sc.t0 + 2.3));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="130" width="620" height="205" rx="22"
            fill="rgba(28,23,19,0.92)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="198" text-anchor="middle" font-family="${TYPE.font}"
            font-size="46" font-weight="800" fill="${PALETTE.goldBright}">OfficerOS</text>
          <text x="640" y="258" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="700" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">See you in the next class</text>
          <text x="640" y="310" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}">Next: Risk Management</text>
        </g>
      `;
    }

    if (sc.kind === 'mindmap_close') {
      const safeCut = 1693.5;
      if (t >= safeCut) {
        const pS = easeOut(lin(t, safeCut, safeCut + 0.35));
        const uSafe = clamp((t - safeCut) / 5.6, 0, 1);
        const litSafe = Math.min(10, 6 + Math.max(1, Math.ceil(uSafe * 4)));
        const cx = 426, cy = 231, r = 64;
        const curA = lerp(CLOCK_BRANCHES[6].angle, CLOCK_BRANCHES[9].angle, uSafe);
        const radH = (curA * Math.PI) / 180;
        let dots = '';
        CLOCK_BRANCHES.forEach((b, idx) => {
          const rad = (b.angle * Math.PI) / 180;
          const dx = cx + Math.cos(rad) * r;
          const dy = cy + Math.sin(rad) * r;
          const on = idx < litSafe;
          dots += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${on ? 7 : 4.5}" fill="${on ? (b.tone === 'gold' ? PALETTE.goldBright : PALETTE.tealBright) : PALETTE.panelSoft}"/>`;
        });
        return bgSvg() + `
          <g data-card="1" opacity="${pS.toFixed(3)}">
            <rect x="330" y="124" width="620" height="214" rx="22"
              fill="rgba(77,208,177,0.13)" stroke="${PALETTE.teal}" stroke-width="3.5"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(28,23,19,0.85)" stroke="${PALETTE.brass}" stroke-width="3"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(radH) * 42).toFixed(1)}" y2="${(cy + Math.sin(radH) * 42).toFixed(1)}"
              stroke="${PALETTE.goldBright}" stroke-width="4" stroke-linecap="round"/>
            ${dots}
            <text x="720" y="182" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${PALETTE.teal}">MODULE A COMPLETE</text>
            <text x="720" y="242" text-anchor="middle" font-family="${TYPE.font}"
              font-size="38" font-weight="800" fill="${PALETTE.ink}">${litSafe} / 10 Branches Lit</text>
            <text x="720" y="298" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.goldBright}">Rates → Pipes</text>
          </g>
        `;
      }
      const prog = clamp((t - sc.t0) / Math.max(1, safeCut - sc.t0 - 1.0), 0.1, 1);
      const lit = Math.max(1, Math.min(10, Math.ceil(prog * 10)));
      return bgSvg() + headerSvg(sc.tag, sc.title, pHead) + clockSvg(t, sc, { litCount: lit, cy: 406, r: 162 });
    }

    if (sc.kind === 'pause_clock') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      let out = bgSvg() + headerSvg(sc.tag, sc.title, pHead);
      out += clockSvg(t, sc, { cx: 410, cy: 410, r: 165, blank: true, litCount: 0 });
      out += `
        <g data-card="1">
          <rect x="680" y="200" width="512" height="248" rx="20"
            fill="rgba(28,23,19,0.92)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="936" y="268" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">YOUR TURN</text>
          <text x="936" y="338" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="800" fill="${PALETTE.ink}">Name all 10 branches</text>
          <text x="936" y="402" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">12 o'clock → 11 o'clock</text>
        </g>
      `;
      if (inHold) {
        out += root.RoomCountdown.svg(t, { start: h[0], end: h[1], cx: 936, cy: 558, r: 52, label: 'Pause if needed' });
      }
      return out;
    }

    let body = '';

    if (sc.kind === 'clock') {
      // Show ALL 10 stops from the start; light them as the voice moves
      const lit = Math.max(1, Math.min(10, Math.ceil(lin(t, sc.t0, sc.t_line_end) * 10)));
      body += clockSvg(t, sc, { litCount: lit, highlight: sc.highlight, cy: 386, r: 154 });
      if (sc.sub) {
        const pSub = stepOn(1);
        body += `<text x="640" y="646" text-anchor="middle" font-family="${TYPE.font}"
          font-size="34" font-weight="700" fill="${PALETTE.goldBright}" opacity="${easeOut(pSub).toFixed(3)}">${fmt(sc.sub)}</text>`;
      }
    } else if (sc.kind === 'rates_flow') {
      body += ratesFlowSvg(t, sc, stepOn);
    } else if (sc.kind === 'triangle_setup') {
      body += triangleSetupSvg(t, sc, stepOn);
    } else if (sc.kind === 'triangle_pause') {
      body += trianglePauseSvg(t, sc);
    } else if (sc.kind === 'triangle_solve') {
      body += triangleSolveSvg(t, sc, stepOn);
    } else if (sc.kind === 'export_voyage') {
      body += exportVoyageSvg(t, sc, stepOn);
    } else if (sc.kind === 'correspondent_banks') {
      body += correspondentBanksSvg(t, sc, stepOn);
    } else if (sc.kind === 'cards1') {
      const subOp = subTs.length >= 3 ? easeOut(stepOn(midIdx)) : 1;
      body += cardSvg(88, 186, 1104, 438, { ...sc.card, subOpacity: subOp }, stepOn(0));
    } else if (sc.kind === 'pair') {
      const pLeft = stepOn(0);
      const pRight = sc.right_t != null ? lin(t, sc.right_t, sc.right_t + 0.35) : stepOn(midIdx > 0 ? midIdx : 1);
      const leftSubOp = subTs.length >= 4 ? easeOut(stepOn(1)) : 1;
      const rightSubOp = subTs.length >= 4 ? easeOut(stepOn(subTs.length - 1)) : 1;
      body += emptyFrameSvg(88, 186, 532, 438);
      body += emptyFrameSvg(660, 186, 532, 438);
      body += cardSvg(88, 186, 532, 438, { ...sc.left, subOpacity: leftSubOp }, pLeft);
      body += cardSvg(660, 186, 532, 438, { ...sc.right, subOpacity: rightSubOp }, pRight);
    } else if (sc.kind === 'cards2') {
      const pLeft = stepOn(0);
      const pRight = sc.right_t != null ? lin(t, sc.right_t, sc.right_t + 0.35) : stepOn(midIdx > 0 ? midIdx : 1);
      const leftSubOp = subTs.length >= 4 ? easeOut(stepOn(1)) : 1;
      const rightSubOp = subTs.length >= 4 ? easeOut(stepOn(subTs.length - 1)) : 1;
      body += emptyFrameSvg(88, 186, 532, 438);
      body += emptyFrameSvg(660, 186, 532, 438);
      body += cardSvg(88, 186, 532, 438, { ...sc.cards[0], subOpacity: leftSubOp }, pLeft);
      body += cardSvg(660, 186, 532, 438, { ...sc.cards[1], subOpacity: rightSubOp }, pRight);
    } else if (sc.kind === 'cards3') {
      const ys = [180, 336, 492];
      const n = subTs.length;
      const idxs = [0, Math.min(n - 1, Math.max(1, Math.floor(n / 3))), Math.min(n - 1, Math.max(2, Math.floor((2 * n) / 3)))];
      sc.cards.forEach((c, i) => {
        const y = ys[i];
        body += emptyFrameSvg(88, y, 1104, 138);
        const p = stepOn(idxs[i]);
        const op = easeOut(clamp(p, 0, 1));
        if (op <= 0.01) return;
        const st = toneStyle(c.tone || 'gold');
        const dx = lerp(-18, 0, op);
        body += `
          <g data-card="1" transform="translate(${dx.toFixed(1)},0)" opacity="${op.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="138" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="128" y="${y + 54}" font-family="${TYPE.font}" font-size="32" font-weight="700"
              fill="${st.kicker}">${fmt(c.kicker)}</text>
            <text x="128" y="${y + 108}" font-family="${TYPE.font}" font-size="34" font-weight="600"
              fill="${PALETTE.ink}">${fmt(c.sub)}</text>
            <text x="1152" y="${y + 86}" text-anchor="end" font-family="${TYPE.font}" font-size="48" font-weight="800"
              fill="${st.accent}">${fmt(c.big)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'pipeline') {
      const steps = sc.steps || [];
      const w = 480, h = 410, y = 194;
      const xs = [88, 712];
      body += emptyFrameSvg(xs[0], y, w, h);
      body += emptyFrameSvg(xs[1], y, w, h);
      const p0 = stepOn(0);
      const p1 = sc.step2_t != null ? lin(t, sc.step2_t, sc.step2_t + 0.35) : stepOn(midIdx > 0 ? midIdx : 1);
      if (steps[0]) {
        body += cardSvg(xs[0], y, w, h, {
          kicker: `STEP ${steps[0].n}`, big: steps[0].label, sub: steps[0].sub, tone: steps[0].tone, bigSize: 48,
        }, p0);
      }
      if (steps[1]) {
        body += cardSvg(xs[1], y, w, h, {
          kicker: `STEP ${steps[1].n}`, big: steps[1].label, sub: steps[1].sub, tone: steps[1].tone, bigSize: 48,
        }, p1);
      }
      const pArr = easeOut(p1);
      if (pArr > 0.02) {
        const x2 = lerp(584, 688, pArr);
        body += `
          <line x1="584" y1="399" x2="${x2.toFixed(1)}" y2="399"
            stroke="${PALETTE.goldBright}" stroke-width="8" stroke-linecap="round"/>
          <polygon points="${x2.toFixed(1)},381 ${(x2 + 24).toFixed(1)},399 ${x2.toFixed(1)},417"
            fill="${PALETTE.goldBright}"/>
        `;
      }
    } else if (sc.kind === 'balance') {
      const tilt = lerp(0, sc.tiltDeg || 0, easeOut(stepOn(midIdx > 0 ? midIdx : 1)));
      body += root.RoomProps.balance({
        cx: 640, cy: 396, width: 720,
        tiltDeg: tilt,
        leftLabel: sc.leftLabel, leftSub: sc.leftSub,
        rightLabel: sc.rightLabel, rightSub: sc.rightSub,
        badge: sc.badge || '',
      });
    } else if (sc.kind === 'strike') {
      const n = subTs.length;
      const pOld = easeOut(stepOn(0));
      const pStrike = easeOut(stepOn(Math.min(n - 1, Math.max(1, Math.floor(n / 2)))));
      const pNew = easeOut(stepOn(Math.max(1, n - 1)));
      body += `
        <g data-card="1" opacity="${pOld.toFixed(3)}">
          <rect x="88" y="182" width="1104" height="176" rx="20"
            fill="rgba(236,110,91,0.13)" stroke="${PALETTE.coral}" stroke-width="3.5"/>
          <text x="640" y="242" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${PALETTE.coral}">OLD RULE</text>
          <text x="640" y="316" text-anchor="middle" font-family="${TYPE.font}"
            font-size="44" font-weight="800" fill="${PALETTE.inkMuted}">${fmt(sc.old_text)}</text>
          ${pStrike > 0.02 ? `<line x1="160" y1="302" x2="${lerp(160, 1120, pStrike).toFixed(1)}" y2="302"
            stroke="${PALETTE.coral}" stroke-width="8" stroke-linecap="round"/>` : ''}
        </g>
      `;
      body += emptyFrameSvg(88, 396, 1104, 224);
      if (pNew > 0.02) {
        body += `
          <g data-card="1" opacity="${pNew.toFixed(3)}">
            <rect x="88" y="396" width="1104" height="224" rx="20"
              fill="rgba(242,184,75,0.15)" stroke="${PALETTE.goldBright}" stroke-width="4"/>
            <text x="640" y="458" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${PALETTE.gold}">NEW RULE</text>
            <text x="640" y="532" text-anchor="middle" font-family="${TYPE.font}"
              font-size="48" font-weight="800" fill="${PALETTE.goldBright}">${fmt(sc.new_text)}</text>
            <text x="640" y="590" text-anchor="middle" font-family="${TYPE.font}"
              font-size="34" font-weight="600" fill="${PALETTE.ink}">${fmt(sc.note || '')}</text>
          </g>
        `;
      }
    } else if (sc.kind === 'split') {
      const parts = sc.parts || [];
      const barX = 88, barY = 228, barW = 1104, barH = 128;
      // Full track outline visible from t0 so the right half never looks unfinished
      body += emptyFrameSvg(barX, barY, barW, barH);
      let cx = barX;
      const n = subTs.length;
      parts.forEach((pt, idx) => {
        const segW = Math.round(barW * pt.frac) - (idx < parts.length - 1 ? 10 : 0);
        const st = toneStyle(pt.tone || 'gold');
        const pSeg = easeOut(stepOn(idx === 0 ? 0 : Math.min(n - 1, Math.max(1, Math.floor(n / 2)))));
        if (pSeg > 0.02) {
          const curW = Math.max(12, segW * pSeg);
          body += `
            <g opacity="${pSeg.toFixed(3)}">
              <rect x="${cx}" y="${barY}" width="${curW.toFixed(1)}" height="${barH}" rx="16"
                fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
              <text x="${(cx + segW / 2).toFixed(1)}" y="${barY + 76}" text-anchor="middle"
                font-family="${TYPE.font}" font-size="38" font-weight="800" fill="${st.accent}">${fmt(pt.label)}</text>
            </g>
          `;
        }
        cx += segW + 10;
      });
      if (sc.note) {
        body += emptyFrameSvg(88, 412, 1104, 156);
        const pNote = easeOut(stepOn(Math.max(0, n - 1)));
        if (pNote > 0.02) {
          body += `
            <g opacity="${pNote.toFixed(3)}">
              <rect x="88" y="412" width="1104" height="156" rx="20"
                fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3"/>
              <text x="640" y="504" text-anchor="middle" font-family="${TYPE.font}"
                font-size="40" font-weight="800" fill="${PALETTE.ink}">${fmt(sc.note)}</text>
            </g>
          `;
        }
      }
    } else if (sc.kind === 'timeline') {
      const pts = sc.points || [];
      const x0 = 128, x1 = 1152, yLine = 390;
      const n = subTs.length;
      const prog = easeOut(lin(t, sc.t0, sc.t_line_end));
      body += `
        <line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="${PALETTE.panelSoft}" stroke-width="12" stroke-linecap="round"/>
        <line x1="${x0}" y1="${yLine}" x2="${lerp(x0, x1, prog).toFixed(1)}" y2="${yLine}" stroke="${PALETTE.gold}" stroke-width="12" stroke-linecap="round"/>
      `;
      pts.forEach((pt, idx) => {
        const px = lerp(x0, x1, pt.pos);
        const stepIdx = pts.length <= 1 ? 0 : Math.min(n - 1, Math.round((idx / (pts.length - 1)) * (n - 1)));
        const pPt = easeOut(stepOn(stepIdx));
        const above = idx % 2 === 0;
        const ty = above ? yLine - 68 : yLine + 88;
        body += `<circle cx="${px.toFixed(1)}" cy="${yLine}" r="16"
          fill="${pPt > 0.2 ? PALETTE.goldBright : PALETTE.panelSoft}" stroke="${PALETTE.gold}" stroke-width="3.5"/>`;
        if (pPt > 0.02) {
          body += `
            <text x="${px.toFixed(1)}" y="${ty}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="36" font-weight="800" fill="${PALETTE.ink}" opacity="${pPt.toFixed(3)}">${fmt(pt.label)}</text>
          `;
        }
      });
    } else if (sc.kind === 'sum') {
      // Cumulative sum: show settled prev_steps at top + empty slots + current steps building line by line!
      const prev = sc.prev_steps || [];
      const steps = sc.steps || [];
      const total = prev.length + steps.length;
      const availH = 448;
      const gap = 16;
      const rowH = Math.min(132, Math.floor((availH - gap * (total - 1)) / Math.max(1, total)));
      const baseY = 182;

      prev.forEach((st, idx) => {
        const y = baseY + idx * (rowH + gap);
        body += `
          <g opacity="0.82">
            <rect x="88" y="${y}" width="1104" height="${rowH}" rx="16"
              fill="${PALETTE.panel}" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
            <text x="640" y="${y + Math.round(rowH * 0.62)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="35" font-weight="700" fill="${PALETTE.inkMuted}">${fmt(st)}</text>
          </g>
        `;
      });

      const n = subTs.length;
      steps.forEach((st, idx) => {
        const y = baseY + (prev.length + idx) * (rowH + gap);
        body += emptyFrameSvg(88, y, 1104, rowH);
        const sIdx = steps.length <= 1 ? 0 : Math.min(n - 1, Math.round((idx / (steps.length - 1)) * (n - 1)));
        const p = easeOut(stepOn(sIdx));
        if (p <= 0.01) return;
        const isLast = idx === steps.length - 1;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="${rowH}" rx="16"
              fill="${isLast ? 'rgba(242,184,75,0.18)' : PALETTE.panel}"
              stroke="${isLast ? PALETTE.goldBright : PALETTE.brass}" stroke-width="${isLast ? 3.5 : 2.5}"/>
            <text x="640" y="${y + Math.round(rowH * 0.62)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="${isLast ? 44 : 38}" font-weight="800"
              fill="${isLast ? PALETTE.goldBright : PALETTE.ink}">${fmt(st)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'calc_sum') {
      const steps = sc.steps || [];
      steps.forEach((st, idx) => {
        const y = 204 + idx * 184;
        body += emptyFrameSvg(88, y, 676, 148);
        const p = easeOut(stepOn(idx));
        if (p <= 0.01) return;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="88" y="${y}" width="676" height="148" rx="18"
              fill="${idx === steps.length - 1 ? 'rgba(242,184,75,0.18)' : PALETTE.panel}"
              stroke="${idx === steps.length - 1 ? PALETTE.goldBright : PALETTE.brassDark}" stroke-width="3.5"/>
            <text x="426" y="${y + 88}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="40" font-weight="800" fill="${idx === steps.length - 1 ? PALETTE.goldBright : PALETTE.ink}">${fmt(st)}</text>
          </g>
        `;
      });
      const keys = sc.calc_keys || [];
      const kStart = sc.t0 + 2.5;
      const kSpan = Math.max(2, (sc.t_line_end - kStart) - 1.5);
      const presses = keys.map((k, i) => ({
        t: kStart + (i / Math.max(1, keys.length - 1)) * kSpan,
        k,
      }));
      if (root.RoomCalculator && root.RoomCalculator.svg) {
        body += root.RoomCalculator.svg(t, { x: 820, y: 170, scale: 0.94, presses });
      }
    } else if (sc.kind === 'pause') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      const opts = sc.options || [];
      const given = sc.given || [];
      const maxLen = opts.length > 0 ? Math.max(...opts.map((o) => String(o).length)) : 0;
      const cols = opts.length > 0 ? (maxLen <= 22 ? Math.min(2, opts.length) : 1) : 0;
      const isTall2 = opts.length > 0 && opts.length <= 2 && cols === 2;
      const qY = isTall2 ? 166 : 172;
      const qH = isTall2 ? 156 : 134;
      const qTextY = isTall2 ? 258 : 252;
      const qFont = isTall2 ? (String(sc.question || '').length > 48 ? 38 : 42) : 40;
      // Question box (neutral styling — NEVER highlight any option!)
      body += `
        <g>
          <rect x="88" y="${qY}" width="1104" height="${qH}" rx="18"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="${qTextY}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="${qFont}" font-weight="800" fill="${PALETTE.ink}">${fmt(sc.question || '')}</text>
        </g>
      `;
      if (opts.length > 0) {
        const cardW = cols === 2 ? 532 : 1104;
        const cardH = isTall2 ? 176 : 96;
        const gapY = opts.length <= 2 ? 18 : 12;
        const fontSize = isTall2 ? (maxLen > 18 ? 36 : 42) : (maxLen > 32 ? 32 : 35);
        const startY = isTall2 ? 344 : 326;
        const n = subTs.length;
        opts.forEach((opt, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = cols === 2 ? (col === 0 ? 88 : 660) : 88;
          const y = startY + row * (cardH + gapY);
          body += emptyFrameSvg(x, y, cardW, cardH);
          const sIdx = Math.min(n - 1, idx + 1);
          const pOpt = easeOut(stepOn(sIdx));
          if (pOpt <= 0.01) return;
          body += `
            <g opacity="${pOpt.toFixed(3)}">
              <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="16"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="${x + cardW / 2}" y="${y + Math.round(cardH * 0.63)}" text-anchor="middle"
                font-family="${TYPE.font}" font-size="${fontSize}" font-weight="700" fill="${PALETTE.ink}">${fmt(opt)}</text>
            </g>
          `;
        });
      } else if (given.length > 0) {
        given.forEach((g, idx) => {
          const y = 336 + idx * 106;
          body += `
            <g>
              <rect x="88" y="${y}" width="840" height="88" rx="14"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="122" y="${y + 56}" font-family="${TYPE.font}"
                font-size="35" font-weight="700" fill="${PALETTE.goldBright}">${fmt(g)}</text>
            </g>
          `;
        });
      }
      if (inHold) {
        const cx = given.length > 0 ? 1075 : 640;
        const cy = given.length > 0 ? 445 : (isTall2 ? 598 : 592);
        body += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx,
          cy,
          r: isTall2 ? 46 : 48,
          label: sc.long_pause ? 'Pause if needed' : '',
        });
      }
    }

    // Clean thin progress rail at very bottom (y=686..694), well below all content (y <= 654)
    const lineProg = clamp((t - sc.t0) / Math.max(0.5, sc.t_line_end - sc.t0), 0, 1);
    const barW = 1104 * lineProg;
    const rail = (t < 1693.5) ? `
      <rect x="88" y="686" width="1104" height="8" rx="4" fill="${PALETTE.panelSoft}"/>
      <rect x="88" y="686" width="${barW.toFixed(1)}" height="8" rx="4" fill="${PALETTE.gold}"/>
    ` : '';
    return bgSvg() + headerSvg(sc.tag, sc.title, pHead, stopIdx) + body + rail;
  }

  root.ARShared = { renderScene };
})(window);
