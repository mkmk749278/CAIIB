/* OfficerOS Clean-Look Renderer for B05 ("Basel III Capital Stack, Buffers & Leverage Ratio") */
(function (root) {
  const { PALETTE, TYPE, clamp, easeOut, lerp } = root.RoomTokens;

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
        <radialGradient id="b05BgGrad" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#221E19"/>
          <stop offset="58%" stop-color="#15120F"/>
          <stop offset="100%" stop-color="#0F0D0B"/>
        </radialGradient>
      </defs>
      ${root.RoomTokens.defsSvg()}
      <rect x="0" y="0" width="1280" height="720" fill="url(#b05BgGrad)"/>
    `;
  }

  const CAP_BRANCHES = [
    { id: 1, label: 'Capital Stack', short: 'Stack', angle: -90, tone: 'gold' },
    { id: 2, label: 'Floor & CCB', short: 'CCB', angle: -18, tone: 'teal' },
    { id: 3, label: 'CCyB & D-SIB', short: 'D-SIB', angle: 54, tone: 'gold' },
    { id: 4, label: 'Leverage Ratio', short: 'Leverage', angle: 126, tone: 'teal' },
    { id: 5, label: '2026 Rules', short: '2026', angle: 198, tone: 'gold' },
  ];

  function branchIndexForTime(t) {
    if (t < 75.0) return -1;
    if (t < 399.0) return 0;
    if (t < 858.0) return 1;
    if (t < 1116.0) return 2;
    if (t < 1302.0) return 3;
    if (t < 1856.0) return 4;
    return -1;
  }

  function miniMapBadgeSvg(branchIdx) {
    if (branchIdx < 0 || branchIdx > 4) return '';
    const cx = 1154, cy = 72, r = 34;
    let out = `
      <g opacity="0.95">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(28,23,19,0.9)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
        <circle cx="${cx}" cy="${cy}" r="5" fill="${PALETTE.gold}"/>
    `;
    CAP_BRANCHES.forEach((b, idx) => {
      const rad = (b.angle * Math.PI) / 180;
      const dx = cx + Math.cos(rad) * r;
      const dy = cy + Math.sin(rad) * r;
      if (idx <= branchIdx) {
        out += `<line x1="${cx}" y1="${cy}" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}"
          stroke="${idx === branchIdx ? PALETTE.goldBright : PALETTE.teal}" stroke-width="${idx === branchIdx ? 3 : 2}" opacity="0.85"/>`;
      }
      if (idx < branchIdx) {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="5" fill="${PALETTE.teal}"/>`;
      } else if (idx === branchIdx) {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7.5" fill="${PALETTE.goldBright}" stroke="${PALETTE.bg}" stroke-width="1.5"/>`;
      } else {
        out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4" fill="${PALETTE.panelSoft}" stroke="${PALETTE.brassDark}" stroke-width="1.5"/>`;
      }
    });
    out += `</g>`;
    return out;
  }

  function headerSvg(tag, title, p, branchIdx = -1) {
    const op = easeOut(clamp(p, 0, 1));
    const dy = lerp(10, 0, op);
    const lineEnd = branchIdx >= 0 ? 1094 : 1192;
    const tLen = String(title || '').length;
    const titleSize = tLen > 44 ? 34 : (tLen > 36 ? 38 : 44);
    return `
      <g transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <text x="88" y="60" font-family="${TYPE.font}" font-size="32" font-weight="700"
          letter-spacing="1.4" fill="${PALETTE.gold}">${fmt(tag)}</text>
        <text x="88" y="116" font-family="${TYPE.font}" font-size="${titleSize}" font-weight="800"
          fill="${PALETTE.ink}">${fmt(title)}</text>
        <line x1="88" y1="138" x2="${(88 + (lineEnd - 88) * op).toFixed(1)}" y2="138"
          stroke="${PALETTE.brassDark}" stroke-width="2" opacity="0.7"/>
        ${branchIdx >= 0 ? miniMapBadgeSvg(branchIdx) : ''}
      </g>
    `;
  }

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
    const dy = lerp(14, 0, op);
    const bigStr = String(opts.big || '');
    const defaultBig = w >= 900
      ? (bigStr.length > 28 ? 40 : (bigStr.length > 20 ? 48 : (bigStr.length > 12 ? 58 : 68)))
      : (w < 380 ? (bigStr.length > 12 ? 34 : 42) : (bigStr.length > 20 ? 34 : (bigStr.length > 12 ? 42 : 52)));
    const bigSize = opts.bigSize || defaultBig;
    const subStr = String(opts.sub || '');
    const subSize = opts.subSize || (w >= 900 ? (subStr.length > 44 ? 32 : 35) : 32);
    const cx = x + w / 2;
    const yKicker = y + 58;
    const ySub = y + h - 42;
    const subOp = opts.subOpacity != null ? clamp(opts.subOpacity, 0, 1) : 1;

    let bigEl = '';
    if (opts.big2) {
      const yMid = y + Math.round(h * 0.48);
      bigEl = `
        <text x="${cx}" y="${yMid}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${bigSize}" font-weight="800" fill="${st.accent}">${fmt(bigStr)}</text>
        <text x="${cx}" y="${yMid + 48}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${bigSize}" font-weight="800" fill="${st.accent}">${fmt(opts.big2)}</text>
      `;
    } else {
      const yBig = y + Math.round(h * 0.54);
      bigEl = `
        <text x="${cx}" y="${yBig}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${bigSize}" font-weight="800" fill="${st.accent}">${fmt(bigStr)}</text>
      `;
    }

    return `
      <g data-card="1" transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"
          fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
        <text x="${cx}" y="${yKicker}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="32" font-weight="700" letter-spacing="1" fill="${st.kicker}">${fmt(opts.kicker || '')}</text>
        ${bigEl}
        ${subOp > 0.02 && subStr ? `<text x="${cx}" y="${ySub}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${subSize}" font-weight="600" fill="${PALETTE.ink}" opacity="${subOp.toFixed(3)}">${fmt(subStr)}</text>` : ''}
      </g>
    `;
  }

  // Diagram 1: Basel III 3-Layer Capital Stack (with optional CCB cap & right callout)
  function capitalStackSvg(t, sc, stepOn) {
    const layers = sc.layers || [
      { label: 'CET1', val: '5.5%', tone: 'gold' },
      { label: 'AT1', val: '1.5%', tone: 'teal' },
      { label: 'Tier 2', val: '2.0%', tone: 'neutral' },
    ];
    const hasSide = Boolean(sc.side && sc.side.length);
    const x = 88;
    const w = hasSide ? 580 : 1104;
    const n = layers.length;
    const rowH = n >= 4 ? 104 : 136;
    const gap = 14;
    const totalH = n * rowH + (n - 1) * gap;
    const baseY = 176 + Math.max(0, Math.round((460 - totalH) / 2));

    let out = '';
    // Draw bottom-to-top so index 0 (CET1) is at the bottom
    layers.forEach((ly, idx) => {
      const rev = n - 1 - idx;
      const y = baseY + rev * (rowH + gap);
      out += emptyFrameSvg(x, y, w, rowH);
      const p = easeOut(stepOn(idx));
      if (p <= 0.02) return;
      const st = toneStyle(ly.tone || 'gold');
      const dim = ly.dim ? 0.42 : 1;
      out += `
        <g data-card="1" opacity="${(p * dim).toFixed(3)}">
          <rect x="${x}" y="${y}" width="${w}" height="${rowH}" rx="18"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
          <text x="${x + 36}" y="${y + Math.round(rowH * 0.60)}" font-family="${TYPE.font}"
            font-size="${n >= 4 ? 36 : 42}" font-weight="800" fill="${st.accent}">${fmt(ly.label)}</text>
          ${ly.val ? `<text x="${x + w - 36}" y="${y + Math.round(rowH * 0.60)}" text-anchor="end" font-family="${TYPE.font}"
            font-size="${n >= 4 ? 36 : 44}" font-weight="800" fill="${PALETTE.ink}">${fmt(ly.val)}</text>` : ''}
        </g>
      `;
    });

    if (hasSide) {
      const sx = 708, sw = 484;
      const sn = sc.side.length;
      const sRowH = sn >= 3 ? 132 : 196;
      const sGap = 18;
      const sStartY = 186;
      sc.side.forEach((it, idx) => {
        const y = sStartY + idx * (sRowH + sGap);
        out += emptyFrameSvg(sx, y, sw, sRowH);
        const p = easeOut(stepOn(Math.min(layers.length + idx, Math.max(0, (sc.sub_ts || [0]).length - 1))));
        if (p <= 0.02) return;
        const st = toneStyle(it.tone || 'gold');
        out += `
          <g data-card="1" opacity="${p.toFixed(3)}">
            <rect x="${sx}" y="${y}" width="${sw}" height="${sRowH}" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="${sx + sw / 2}" y="${y + 54}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${st.kicker}">${fmt(it.kicker)}</text>
            <text x="${sx + sw / 2}" y="${y + Math.round(sRowH * 0.72)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="${String(it.big || '').length > 16 ? 34 : 42}" font-weight="800" fill="${PALETTE.ink}">${fmt(it.big)}</text>
          </g>
        `;
      });
    }
    return out;
  }

  // Diagram 2: Two 12% Banks Comparison Bars
  function twoBanksSvg(t, sc, stepOn) {
    const banks = sc.banks || [
      { name: 'Bank 1', cet1: 10.0, other: 2.0, note: 'Free payouts', tone: 'gold' },
      { name: 'Bank 2', cet1: 7.5, other: 4.5, note: 'Capped', tone: 'coral' },
    ];
    let out = '';
    const barMaxW = 920;
    banks.forEach((b, idx) => {
      const y = 196 + idx * 224;
      const p = easeOut(stepOn(idx));
      out += emptyFrameSvg(88, y, 1104, 192);
      if (p <= 0.02) return;
      const total = b.cet1 + b.other;
      const cetW = Math.round((b.cet1 / total) * barMaxW * p);
      const othW = Math.round((b.other / total) * barMaxW * p);
      out += `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="88" y="${y}" width="1104" height="192" rx="20"
            fill="${PALETTE.panel}" stroke="${b.tone === 'coral' ? PALETTE.coral : PALETTE.gold}" stroke-width="3.5"/>
          <text x="124" y="${y + 52}" font-family="${TYPE.font}" font-size="34" font-weight="800"
            fill="${PALETTE.ink}">${fmt(b.name)} · 12%</text>
          <text x="1156" y="${y + 52}" text-anchor="end" font-family="${TYPE.font}" font-size="32" font-weight="700"
            fill="${b.tone === 'coral' ? PALETTE.coral : PALETTE.goldBright}">${fmt(b.note || '')}</text>
          <rect x="124" y="${y + 78}" width="${Math.max(4, cetW)}" height="78" rx="12"
            fill="rgba(242,184,75,0.28)" stroke="${PALETTE.goldBright}" stroke-width="3"/>
          <text x="${124 + Math.max(4, cetW) / 2}" y="${y + 129}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="800" fill="${PALETTE.goldBright}">CET1 ${b.cet1}%</text>
          <rect x="${124 + cetW + 8}" y="${y + 78}" width="${Math.max(4, othW - 8)}" height="78" rx="12"
            fill="rgba(77,208,177,0.20)" stroke="${PALETTE.teal}" stroke-width="3"/>
          ${othW > 140 ? `<text x="${124 + cetW + 8 + (othW - 8) / 2}" y="${y + 129}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${PALETTE.tealBright}">Other ${b.other}%</text>` : ''}
        </g>
      `;
    });
    return out;
  }

  // Diagram 3: Tier 2 5-Year Bond Countdown Steps
  function bondCountdownSvg(t, sc, stepOn) {
    const steps = [
      { yr: '4–5 yrs', keep: '80%', pct: 0.80 },
      { yr: '3–4 yrs', keep: '60%', pct: 0.60 },
      { yr: '2–3 yrs', keep: '40%', pct: 0.40 },
      { yr: '1–2 yrs', keep: '20%', pct: 0.20 },
      { yr: '< 1 yr', keep: '0%', pct: 0.04 },
    ];
    const hi = sc.highlightIdx != null ? sc.highlightIdx : -1;
    let out = '';
    const maxBarW = 660;
    steps.forEach((s, idx) => {
      const y = 176 + idx * 92;
      const p = easeOut(stepOn(Math.min(idx, Math.max(0, (sc.sub_ts || [0]).length - 1))));
      const isHi = hi === idx;
      const barW = Math.round(maxBarW * s.pct * p);
      out += `
        <g opacity="${(p * (hi >= 0 && !isHi ? 0.42 : 1)).toFixed(3)}">
          <text x="88" y="${y + 54}" font-family="${TYPE.font}" font-size="34" font-weight="700"
            fill="${isHi ? PALETTE.goldBright : PALETTE.ink}">${fmt(s.yr)}</text>
          <rect x="270" y="${y + 12}" width="${maxBarW}" height="60" rx="12"
            fill="rgba(28,23,19,0.75)" stroke="${PALETTE.brassDark}" stroke-width="2"/>
          <rect x="270" y="${y + 12}" width="${Math.max(12, barW)}" height="60" rx="12"
            fill="${isHi ? 'rgba(242,184,75,0.34)' : 'rgba(77,208,177,0.22)'}"
            stroke="${isHi ? PALETTE.goldBright : PALETTE.teal}" stroke-width="3"/>
          <text x="960" y="${y + 54}" font-family="${TYPE.font}" font-size="36" font-weight="800"
            fill="${isHi ? PALETTE.goldBright : PALETTE.tealBright}">${fmt(s.keep)}</text>
        </g>
      `;
    });
    return out;
  }

  // Diagram 4: CCB 5-Band Retention Ladder
  function ccbBandsSvg(t, sc, stepOn) {
    const rows = [
      { band: '5.50 – 6.125%', ret: '100% retain', tone: 'coral' },
      { band: '6.125 – 6.75%', ret: '80% retain', tone: 'coral' },
      { band: '6.75 – 7.375%', ret: '60% retain', tone: 'gold' },
      { band: '7.375 – 8.00%', ret: '40% retain', tone: 'gold' },
      { band: 'Above 8.00%', ret: '0% retain', tone: 'teal' },
    ];
    const hi = sc.highlightIdx != null ? sc.highlightIdx : -1;
    let out = '';
    rows.forEach((r, idx) => {
      const y = 172 + idx * 94;
      const p = easeOut(stepOn(Math.min(idx, Math.max(0, (sc.sub_ts || [0]).length - 1))));
      if (p <= 0.02) return;
      const isHi = hi === idx;
      const dim = hi >= 0 && !isHi ? 0.36 : 1;
      const st = toneStyle(isHi ? 'gold' : r.tone);
      out += `
        <g data-card="1" opacity="${(p * dim).toFixed(3)}">
          <rect x="88" y="${y}" width="1104" height="80" rx="16"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="${isHi ? 4.5 : 2.5}"/>
          <text x="128" y="${y + 52}" font-family="${TYPE.font}" font-size="34" font-weight="800"
            fill="${PALETTE.ink}">${fmt(r.band)}</text>
          <text x="1152" y="${y + 52}" text-anchor="end" font-family="${TYPE.font}" font-size="34" font-weight="800"
            fill="${st.accent}">${fmt(r.ret)}</text>
        </g>
      `;
    });
    return out;
  }

  // Diagram 5: 3-Column Growth Timeline (Year 0 -> Year 1 -> Year 2)
  function growthStepsSvg(t, sc, stepOn) {
    const cols = sc.cols || [];
    const w = 342, h = 420, y = 186, gap = 39;
    let out = '';
    cols.forEach((c, idx) => {
      const x = 88 + idx * (w + gap);
      out += emptyFrameSvg(x, y, w, h);
      const p = easeOut(stepOn(idx));
      if (p <= 0.02) return;
      const st = toneStyle(c.tone || 'gold');
      out += `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
          <text x="${x + w / 2}" y="${y + 58}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${st.kicker}">${fmt(c.kicker)}</text>
          <text x="${x + w / 2}" y="${y + 150}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="800" fill="${PALETTE.ink}">${fmt(c.line1)}</text>
          <text x="${x + w / 2}" y="${y + 240}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="800" fill="${st.accent}">${fmt(c.line2)}</text>
          ${c.line3 ? `<text x="${x + w / 2}" y="${y + 340}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${PALETTE.ink}">${fmt(c.line3)}</text>` : ''}
        </g>
      `;
      if (idx > 0) {
        const ax = x - 28;
        out += `<polygon points="${ax - 6},382 ${ax + 16},396 ${ax - 6},410" fill="${PALETTE.goldBright}" opacity="${p.toFixed(3)}"/>`;
      }
    });
    return out;
  }

  // Diagram 6: CCyB Credit-to-GDP Gap Gauge
  function ccybGaugeSvg(t, sc, stepOn) {
    const p0 = easeOut(stepOn(0));
    const p1 = easeOut(stepOn(1));
    const p2 = easeOut(stepOn(2));
    const barX = 110, barY = 330, barW = 1060, barH = 54;
    const x3 = barX + Math.round(barW * 0.22);
    const x15 = barX + Math.round(barW * 0.88);
    return `
      <g opacity="${p0.toFixed(3)}">
        <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="27"
          fill="${PALETTE.panel}" stroke="${PALETTE.brassDark}" stroke-width="3"/>
        <rect x="${x3}" y="${barY + 4}" width="${Math.round((x15 - x3) * p1)}" height="${barH - 8}" rx="22"
          fill="rgba(242,184,75,0.30)" stroke="${PALETTE.goldBright}" stroke-width="3"/>
        <line x1="${x3}" y1="${barY - 26}" x2="${x3}" y2="${barY + barH + 26}" stroke="${PALETTE.tealBright}" stroke-width="4"/>
        <text x="${x3}" y="${barY - 40}" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">3 pp · Activates</text>
        <line x1="${x15}" y1="${barY - 26}" x2="${x15}" y2="${barY + barH + 26}" stroke="${PALETTE.goldBright}" stroke-width="4" opacity="${p1.toFixed(3)}"/>
        <text x="${x15}" y="${barY - 40}" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.goldBright}" opacity="${p1.toFixed(3)}">15 pp · 2.5%</text>
      </g>
      <g opacity="${p2.toFixed(3)}">
        <rect x="260" y="454" width="760" height="126" rx="18" fill="rgba(77,208,177,0.14)" stroke="${PALETTE.teal}" stroke-width="3.5"/>
        <text x="640" y="530" text-anchor="middle" font-family="${TYPE.font}" font-size="40" font-weight="800" fill="${PALETTE.tealBright}">${fmt(sc.callout || 'India Today: 0% (May 2026)')}</text>
      </g>
    `;
  }

  // Diagram 7: D-SIB 5-Bucket Surcharge Ladder
  function dsibLadderSvg(t, sc, stepOn) {
    const showTotals = Boolean(sc.showTotals);
    const buckets = [
      { b: 'Bucket 5', pct: showTotals ? '9.00%' : '1.00%', bank: 'Empty deterrent', tone: 'coral' },
      { b: 'Bucket 4', pct: showTotals ? '8.80%' : '0.80%', bank: 'SBI', tone: 'gold' },
      { b: 'Bucket 3', pct: showTotals ? '8.60%' : '0.60%', bank: '—', tone: 'neutral' },
      { b: 'Bucket 2', pct: showTotals ? '8.40%' : '0.40%', bank: 'HDFC Bank', tone: 'teal' },
      { b: 'Bucket 1', pct: showTotals ? '8.20%' : '0.20%', bank: 'ICICI Bank', tone: 'gold' },
    ];
    let out = '';
    buckets.forEach((bk, idx) => {
      const y = 172 + idx * 94;
      const p = easeOut(stepOn(Math.min(idx, Math.max(0, (sc.sub_ts || [0]).length - 1))));
      if (p <= 0.02) return;
      const st = toneStyle(bk.tone);
      out += `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="88" y="${y}" width="1104" height="80" rx="16"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="3"/>
          <text x="128" y="${y + 52}" font-family="${TYPE.font}" font-size="34" font-weight="800"
            fill="${PALETTE.ink}">${fmt(bk.b)}</text>
          <text x="640" y="${y + 52}" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800"
            fill="${st.accent}">${fmt(bk.bank)}</text>
          <text x="1152" y="${y + 52}" text-anchor="end" font-family="${TYPE.font}" font-size="36" font-weight="800"
            fill="${PALETTE.ink}">${fmt(bk.pct)}</text>
        </g>
      `;
    });
    return out;
  }

  // Diagram 8: Leverage Ratio Ruler (Tier 1 / Total Exposure)
  function leverageRulerSvg(t, sc, stepOn) {
    const p0 = easeOut(stepOn(0));
    const p1 = easeOut(stepOn(1));
    const p2 = easeOut(stepOn(2));
    return `
      <g data-card="1" opacity="${p0.toFixed(3)}">
        <rect x="88" y="180" width="1104" height="144" rx="20"
          fill="rgba(242,184,75,0.14)" stroke="${PALETTE.goldBright}" stroke-width="3.5"/>
        <text x="640" y="242" text-anchor="middle" font-family="${TYPE.font}" font-size="42" font-weight="800" fill="${PALETTE.goldBright}">Tier 1 Capital ÷ Total Exposure</text>
        <text x="640" y="298" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">No risk weights · No netting · Daily compliance</text>
      </g>
      <g data-card="1" opacity="${p1.toFixed(3)}">
        <rect x="88" y="362" width="532" height="248" rx="20"
          fill="rgba(242,184,75,0.12)" stroke="${PALETTE.gold}" stroke-width="3.5"/>
        <text x="354" y="424" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.gold}">D-SIB MINIMUM</text>
        <text x="354" y="518" text-anchor="middle" font-family="${TYPE.font}" font-size="76" font-weight="800" fill="${PALETTE.goldBright}">4.0%</text>
      </g>
      <g data-card="1" opacity="${p2.toFixed(3)}">
        <rect x="660" y="362" width="532" height="248" rx="20"
          fill="rgba(77,208,177,0.12)" stroke="${PALETTE.teal}" stroke-width="3.5"/>
        <text x="926" y="424" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.teal}">OTHER BANKS</text>
        <text x="926" y="518" text-anchor="middle" font-family="${TYPE.font}" font-size="76" font-weight="800" fill="${PALETTE.tealBright}">3.5%</text>
      </g>
    `;
  }

  // Diagram 9: Closing 5-Branch Mind Map
  function mindmap5Svg(t, sc, stepOn) {
    const litCount = sc.litCount != null ? sc.litCount : 5;
    const notes = sc.notes || [];
    const hasSide = Boolean(sc.askBranch) || notes.length > 0;
    const cx = hasSide ? 350 : 640;
    const cy = 418;
    const r = hasSide ? 148 : 180;
    let out = `
      <circle cx="${cx}" cy="${cy}" r="64" fill="rgba(242,184,75,0.20)" stroke="${PALETTE.goldBright}" stroke-width="4"/>
      <text x="${cx}" y="${cy - 11}" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="800" fill="${PALETTE.goldBright}">BASEL</text>
      <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="800" fill="${PALETTE.goldBright}">III</text>
    `;
    CAP_BRANCHES.forEach((b, idx) => {
      const rad = (b.angle * Math.PI) / 180;
      const x1 = cx + Math.cos(rad) * 66;
      const y1 = cy + Math.sin(rad) * 66;
      const x2 = cx + Math.cos(rad) * r;
      const y2 = cy + Math.sin(rad) * r;
      const isLit = idx < litCount;
      const isCur = idx === litCount - 1;
      const col = isLit ? (b.tone === 'gold' ? PALETTE.goldBright : PALETTE.tealBright) : PALETTE.panelSoft;
      out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        stroke="${col}" stroke-width="${isCur ? 6.5 : (isLit ? 5 : 3)}" stroke-linecap="round"/>`;
      out += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${isCur ? 17 : (isLit ? 13 : 9)}" fill="${col}" stroke="${PALETTE.bg}" stroke-width="2.5"/>`;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);
      const anchor = cosA > 0.25 ? 'start' : (cosA < -0.25 ? 'end' : 'middle');
      const tx = cosA > 0.25 ? x2 + 20 : (cosA < -0.25 ? x2 - 20 : x2);
      const ty = sinA > 0.7 ? y2 + 40 : (sinA < -0.7 ? y2 - 24 : y2 + 11);
      const lbl = hasSide ? `${b.id}. ${b.short}` : `${b.id}. ${b.label}`;
      out += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}"
        font-family="${TYPE.font}" font-size="32" font-weight="800"
        fill="${isLit ? PALETTE.ink : PALETTE.inkMuted}" opacity="${isLit ? '1' : '0.45'}">${fmt(lbl)}</text>`;
    });

    const showAskNow = Boolean(sc.askBranch) && (notes.length === 0 || (sc.ask_t != null ? t >= sc.ask_t : (sc.hold ? t >= sc.hold[0] - 4.5 : true)));
    if (showAskNow) {
      out += `
        <g data-card="1">
          <rect x="640" y="200" width="552" height="236" rx="20"
            fill="rgba(44,36,28,0.96)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="916" y="266" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.gold}">YOUR TURN</text>
          <text x="916" y="336" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.ink}">${fmt(sc.askBranch)}</text>
          <text x="916" y="396" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">Say it out loud</text>
        </g>
      `;
      if (sc.hold && t >= sc.hold[0] && t < sc.hold[1]) {
        out += root.RoomCountdown.svg(t, { start: sc.hold[0], end: sc.hold[1], cx: 916, cy: 552, r: 48, label: '' });
      }
    } else if (notes.length > 0) {
      const rowH = notes.length >= 3 ? 104 : 144;
      const gap = 16;
      const startY = notes.length >= 3 ? 186 : 204;
      notes.forEach((line, idx) => {
        const y = startY + idx * (rowH + gap);
        out += emptyFrameSvg(640, y, 552, rowH);
        const p = easeOut(stepOn(Math.min(idx, Math.max(0, (sc.sub_ts || [0]).length - 1))));
        if (p <= 0.02) return;
        const st = toneStyle(idx % 2 === 0 ? 'gold' : 'teal');
        out += `
          <g opacity="${p.toFixed(3)}">
            <rect x="640" y="${y}" width="552" height="${rowH}" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="916" y="${y + Math.round(rowH * 0.60)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="33" font-weight="800" fill="${PALETTE.ink}">${fmt(line)}</text>
          </g>
        `;
      });
    }
    return out;
  }

  function pauseStatementsSvg(t, sc, stepOn) {
    const h = sc.hold;
    const inHold = h && t >= h[0] && t < h[1];
    const stmts = sc.statements || [];
    const rowH = stmts.length <= 2 ? 116 : 92;
    const gap = 14;
    let out = '';
    stmts.forEach((st, idx) => {
      const y = 176 + idx * (rowH + gap);
      out += emptyFrameSvg(88, y, 1104, rowH);
      const p = easeOut(stepOn(idx));
      if (p <= 0.02) return;
      out += `
        <g opacity="${p.toFixed(3)}">
          <rect x="88" y="${y}" width="1104" height="${rowH}" rx="16"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3"/>
          <text x="122" y="${y + Math.round(rowH * 0.63)}" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.ink}">${fmt(st)}</text>
        </g>
      `;
    });
    if (inHold) {
      out += root.RoomCountdown.svg(t, { start: h[0], end: h[1], cx: 640, cy: 560, r: 44, label: '' });
    }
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
    const branchIdx = branchIndexForTime(t);

    // Last-20s YouTube end-screen safe scenes (t >= 1969.5 => x in 320..960, y in 120..350)
    if (sc.kind === 'end_safe') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 2.0, sc.t0 + 2.8));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="122" width="620" height="218" rx="22"
            fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="3.5"/>
          <text x="640" y="182" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">NEXT CLASS</text>
          <text x="640" y="244" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="800" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">Loan Risk Weights</text>
          <text x="640" y="302" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}">Plus off-balance-sheet items</text>
        </g>
      `;
    }

    if (sc.kind === 'end_card') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 1.5, sc.t0 + 2.2));
      const p3 = easeOut(lin(t, sc.t0 + 3.0, sc.t0 + 4.2));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="126" width="620" height="210" rx="22"
            fill="rgba(28,23,19,0.92)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="196" text-anchor="middle" font-family="${TYPE.font}"
            font-size="46" font-weight="800" fill="${PALETTE.goldBright}">OfficerOS</text>
          <text x="640" y="256" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="700" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">See you in the next class</text>
          <text x="640" y="308" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}" opacity="${Math.max(0.15, p3).toFixed(3)}">Take a break</text>
        </g>
      `;
    }

    let body = '';
    if (sc.kind === 'capital_stack') {
      body += capitalStackSvg(t, sc, stepOn);
    } else if (sc.kind === 'two_banks') {
      body += twoBanksSvg(t, sc, stepOn);
    } else if (sc.kind === 'bond_countdown') {
      body += bondCountdownSvg(t, sc, stepOn);
    } else if (sc.kind === 'ccb_bands') {
      body += ccbBandsSvg(t, sc, stepOn);
    } else if (sc.kind === 'growth_steps') {
      body += growthStepsSvg(t, sc, stepOn);
    } else if (sc.kind === 'ccyb_gauge') {
      body += ccybGaugeSvg(t, sc, stepOn);
    } else if (sc.kind === 'dsib_ladder') {
      body += dsibLadderSvg(t, sc, stepOn);
    } else if (sc.kind === 'leverage_ruler') {
      body += leverageRulerSvg(t, sc, stepOn);
    } else if (sc.kind === 'mindmap5') {
      body += mindmap5Svg(t, sc, stepOn);
    } else if (sc.kind === 'pause_statements') {
      body += pauseStatementsSvg(t, sc, stepOn);
    } else if (sc.kind === 'cards1') {
      const subOp = subTs.length >= 2 ? easeOut(stepOn(midIdx)) : 1;
      body += cardSvg(88, 186, 1104, 438, { ...sc.card, subOpacity: subOp }, stepOn(0));
    } else if (sc.kind === 'pair') {
      const pLeft = stepOn(0);
      const pRight = stepOn(midIdx > 0 ? midIdx : 1);
      body += emptyFrameSvg(88, 186, 532, 438);
      body += emptyFrameSvg(660, 186, 532, 438);
      body += cardSvg(88, 186, 532, 438, sc.left, pLeft);
      body += cardSvg(660, 186, 532, 438, sc.right, pRight);
    } else if (sc.kind === 'cards3') {
      const ys = [180, 336, 492];
      const n = subTs.length;
      const idxs = [0, Math.min(n - 1, Math.max(1, Math.floor(n / 3))), Math.min(n - 1, Math.max(2, Math.floor((2 * n) / 3)))];
      (sc.cards || []).forEach((c, i) => {
        const y = ys[i];
        body += emptyFrameSvg(88, y, 1104, 138);
        const op = easeOut(clamp(stepOn(idxs[i]), 0, 1));
        if (op <= 0.01) return;
        const st = toneStyle(c.tone || 'gold');
        const dx = lerp(-18, 0, op);
        const bigStr = String(c.big || '');
        const bigSize = bigStr.length > 16 ? 36 : 44;
        body += `
          <g data-card="1" transform="translate(${dx.toFixed(1)},0)" opacity="${op.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="138" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="128" y="${y + 54}" font-family="${TYPE.font}" font-size="32" font-weight="700"
              fill="${st.kicker}">${fmt(c.kicker)}</text>
            <text x="128" y="${y + 108}" font-family="${TYPE.font}" font-size="32" font-weight="600"
              fill="${PALETTE.ink}">${fmt(c.sub)}</text>
            <text x="1152" y="${y + 84}" text-anchor="end" font-family="${TYPE.font}" font-size="${bigSize}" font-weight="800"
              fill="${st.accent}">${fmt(bigStr)}</text>
          </g>
        `;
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
            font-size="32" font-weight="700" fill="${PALETTE.coral}">${fmt(sc.old_kicker || 'OLD RULE')}</text>
          <text x="640" y="316" text-anchor="middle" font-family="${TYPE.font}"
            font-size="38" font-weight="800" fill="${PALETTE.inkMuted}">${fmt(sc.old_text)}</text>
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
              font-size="32" font-weight="700" fill="${PALETTE.gold}">${fmt(sc.new_kicker || 'CURRENT RULE')}</text>
            <text x="640" y="530" text-anchor="middle" font-family="${TYPE.font}"
              font-size="40" font-weight="800" fill="${PALETTE.goldBright}">${fmt(sc.new_text)}</text>
            <text x="640" y="590" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(sc.note || '')}</text>
          </g>
        `;
      }
    } else if (sc.kind === 'steps') {
      const steps = sc.steps || [];
      const givenBar = sc.given_bar || '';
      if (givenBar) {
        body += `
          <g>
            <rect x="88" y="152" width="1104" height="58" rx="14" fill="rgba(77,208,177,0.16)" stroke="${PALETTE.teal}" stroke-width="2.5"/>
            <text x="640" y="191" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.tealBright}">${fmt(givenBar)}</text>
          </g>
        `;
      }
      const startY = givenBar ? 222 : 176;
      const rowH = steps.length >= 4 ? 68 : (steps.length === 3 ? 92 : 144);
      const gapY = steps.length >= 4 ? 10 : (steps.length === 3 ? 14 : 20);
      steps.forEach((st, idx) => {
        const y = startY + idx * (rowH + gapY);
        body += emptyFrameSvg(88, y, 1104, rowH);
        const p = easeOut(stepOn(idx));
        if (p <= 0.01) return;
        const isLast = idx === steps.length - 1;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="${rowH}" rx="16"
              fill="${isLast ? 'rgba(242,184,75,0.24)' : 'rgba(46,38,30,0.96)'}"
              stroke="${isLast ? PALETTE.goldBright : PALETTE.brass}" stroke-width="3.5"/>
            <text x="640" y="${y + Math.round(rowH * 0.64)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="${steps.length >= 4 ? 32 : (isLast ? 36 : 33)}" font-weight="800" fill="${isLast ? PALETTE.goldBright : PALETTE.ink}">${fmt(st)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'pause') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      const qStr = String(sc.question || '');
      const qSize = qStr.length > 52 ? 32 : (qStr.length > 42 ? 35 : 38);
      body += `
        <g>
          <rect x="88" y="172" width="1104" height="122" rx="18"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="244" text-anchor="middle" font-family="${TYPE.font}"
            font-size="${qSize}" font-weight="800" fill="${PALETTE.ink}">${fmt(qStr)}</text>
        </g>
      `;
      const opts = sc.options || [];
      const given = sc.given || [];
      if (opts.length > 0) {
        const cols = opts.length <= 2 ? opts.length : 2;
        const cardW = 532;
        const cardH = opts.length <= 2 ? 128 : 96;
        const gapY = 16;
        opts.forEach((opt, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = col === 0 ? 88 : 660;
          const y = 316 + row * (cardH + gapY);
          body += emptyFrameSvg(x, y, cardW, cardH);
          const pOpt = easeOut(stepOn(Math.min(subTs.length - 1, idx + 1)));
          if (pOpt <= 0.01) return;
          body += `
            <g opacity="${pOpt.toFixed(3)}">
              <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="16"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="${x + cardW / 2}" y="${y + Math.round(cardH * 0.62)}" text-anchor="middle"
                font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.ink}">${fmt(opt)}</text>
            </g>
          `;
        });
      } else if (given.length > 0) {
        const gH = given.length >= 3 ? 62 : 78;
        const gStep = given.length >= 3 ? 72 : 94;
        const gStartY = given.length >= 3 ? 308 : 318;
        given.forEach((g, idx) => {
          const y = gStartY + idx * gStep;
          body += emptyFrameSvg(88, y, 840, gH);
          const pG = easeOut(stepOn(Math.min(subTs.length - 1, idx + 1)));
          if (pG <= 0.01) return;
          body += `
            <g opacity="${pG.toFixed(3)}">
              <rect x="88" y="${y}" width="840" height="${gH}" rx="14"
                fill="rgba(48,40,31,0.96)" stroke="${PALETTE.brass}" stroke-width="2.5"/>
              <text x="122" y="${y + Math.round(gH * 0.65)}" font-family="${TYPE.font}"
                font-size="${given.length >= 3 ? 32 : 33}" font-weight="700" fill="${PALETTE.goldBright}">${fmt(g)}</text>
            </g>
          `;
        });
      }
      if (inHold) {
        const cx = given.length > 0 ? 1075 : 640;
        const cy = given.length > 0 ? 445 : 590;
        body += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx,
          cy,
          r: 44,
          label: sc.long_pause ? 'Pause if needed' : '',
        });
      }
    }

    const lineProg = clamp((t - sc.t0) / Math.max(0.5, sc.t_line_end - sc.t0), 0, 1);
    const barW = 1104 * lineProg;
    const rail = (t < 1969.4) ? `
      <rect x="88" y="686" width="1104" height="8" rx="4" fill="${PALETTE.panelSoft}"/>
      <rect x="88" y="686" width="${barW.toFixed(1)}" height="8" rx="4" fill="${PALETTE.gold}"/>
    ` : '';
    return bgSvg() + headerSvg(sc.tag, sc.title, pHead, branchIdx) + body + rail;
  }

  root.B05Shared = { renderScene };
})(window);
