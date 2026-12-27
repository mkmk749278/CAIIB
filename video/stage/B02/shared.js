/* OfficerOS Clean-Look Renderer for B02 ("Risk Management Architecture") — Round 3 */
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
        <radialGradient id="b02BgGrad" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#221E19"/>
          <stop offset="58%" stop-color="#15120F"/>
          <stop offset="100%" stop-color="#0F0D0B"/>
        </radialGradient>
      </defs>
      ${root.RoomTokens.defsSvg()}
      <rect x="0" y="0" width="1280" height="720" fill="url(#b02BgGrad)"/>
    `;
  }

  // 5-branch Risk Architecture map (Ch1..Ch5)
  const ARCH_BRANCHES = [
    { id: 1, label: 'Dial & Responses', short: 'Dial', angle: -90, tone: 'gold' },
    { id: 2, label: 'Committee Tree', short: 'Tree', angle: -18, tone: 'teal' },
    { id: 3, label: 'Three Lines', short: '3 Lines', angle: 54, tone: 'gold' },
    { id: 4, label: 'ERM & COSO', short: 'ERM', angle: 126, tone: 'teal' },
    { id: 5, label: 'Stress & RBS', short: 'Stress', angle: 198, tone: 'gold' },
  ];

  function branchIndexForTime(t) {
    if (t < 82.0) return -1;
    if (t < 428.59) return 0;   // Branch 1: Process, Responses, Dial
    if (t < 971.73) return 1;   // Branch 2: Committee Tree & CRO
    if (t < 1177.34) return 2;  // Branch 3: Three Lines of Defence
    if (t < 1558.49) return 3;  // Branch 4: ERM & COSO
    if (t < 2058.61) return 4;  // Branch 5: Stress Tests, RBS & PCA
    return -1;
  }

  // Compact top-right 5-node pentagon badge showing lesson progress
  function miniArchSvg(branchIdx) {
    if (branchIdx < 0 || branchIdx > 4) return '';
    const cx = 1154, cy = 72, r = 34;
    let out = `
      <g opacity="0.95">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(28,23,19,0.9)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
        <circle cx="${cx}" cy="${cy}" r="5" fill="${PALETTE.gold}"/>
    `;
    ARCH_BRANCHES.forEach((b, idx) => {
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
    const titleSize = tLen > 44 ? 35 : (tLen > 36 ? 39 : 44);
    return `
      <g transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <text x="88" y="60" font-family="${TYPE.font}" font-size="32" font-weight="700"
          letter-spacing="1.4" fill="${PALETTE.gold}">${fmt(tag)}</text>
        <text x="88" y="116" font-family="${TYPE.font}" font-size="${titleSize}" font-weight="800"
          fill="${PALETTE.ink}">${fmt(title)}</text>
        <line x1="88" y1="138" x2="${(88 + (lineEnd - 88) * op).toFixed(1)}" y2="138"
          stroke="${PALETTE.brassDark}" stroke-width="2" opacity="0.7"/>
        ${branchIdx >= 0 ? miniArchSvg(branchIdx) : ''}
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
    const dy = lerp(14, 0, op);
    const bigStr = String(opts.big || '');
    const defaultBig = w >= 900
      ? (bigStr.length > 26 ? 42 : (bigStr.length > 18 ? 50 : (bigStr.length > 12 ? 60 : 70)))
      : (w < 380 ? (bigStr.length > 12 ? 34 : 42) : (bigStr.length > 18 ? 36 : (bigStr.length > 12 ? 44 : 54)));
    const bigSize = opts.bigSize || defaultBig;
    const subStr = String(opts.sub || '');
    const subSize = opts.subSize || (w >= 900 ? (subStr.length > 44 ? 32 : 36) : 32);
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
        <text x="${cx}" y="${yMid + 46}" text-anchor="middle" font-family="${TYPE.font}"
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

  // Diagram 1: Semi-circular Risk Dial (Capacity / Appetite / Tolerance)
  // Supports mode: 'all' | 'appetite' | 'tolerance' | 'capacity'
  function dialSvg(t, sc, stepOn) {
    const p0 = easeOut(stepOn(0));
    const p1 = easeOut(stepOn(1));
    const p2 = easeOut(stepOn(2));
    const mode = sc.mode || 'all';
    const cx = 640, cy = 486, r = 204;

    function arcPath(a1, a2, rad) {
      const r1 = (a1 * Math.PI) / 180;
      const r2 = (a2 * Math.PI) / 180;
      const x1 = cx + Math.cos(r1) * rad;
      const y1 = cy + Math.sin(r1) * rad;
      const x2 = cx + Math.cos(r2) * rad;
      const y2 = cy + Math.sin(r2) * rad;
      const large = (a2 - a1) > 180 ? 1 : 0;
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rad} ${rad} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    const baseDeg = sc.needleDeg != null ? sc.needleDeg : 265;
    let curNeedle = lerp(205, baseDeg, p1);
    if (mode === 'appetite') {
      curNeedle = lerp(200, 265, easeOut(lin(t, sc.t0, sc.t_line_end)));
    } else if (mode === 'tolerance') {
      // Needle drifts gently inside the tolerance band beside appetite
      const u = lin(t, sc.t0, sc.t_line_end);
      curNeedle = 265 + Math.sin(u * Math.PI * 2.5) * 18;
    } else if (mode === 'capacity') {
      // Needle sweeps toward red capacity line (318°) and stops just before it (312°)
      curNeedle = lerp(265, 312, easeOut(lin(t, sc.t0, sc.t_line_end)));
    }

    const nRad = (curNeedle * Math.PI) / 180;
    const nx = cx + Math.cos(nRad) * (r - 22);
    const ny = cy + Math.sin(nRad) * (r - 22);

    const leftLabel = sc.leftLabel || 'Appetite';
    const leftSub = sc.leftSub || 'Board chooses';
    const midLabel = sc.midLabel || 'Tolerance';
    const midSub = sc.midSub || 'Wiggle room';
    const rightLabel = sc.rightLabel || 'Capacity';
    const rightSub = sc.rightSub || 'Hard red line';

    const appOp = mode === 'all' ? p1 : (mode === 'appetite' ? 1 : 0.35);
    const tolOp = mode === 'all' ? p2 : (mode === 'tolerance' ? 1 : 0.35);
    const capOp = mode === 'all' ? p0 : (mode === 'capacity' ? 1 : 0.35);

    let out = `
      <path d="${arcPath(180, 360, r)}" fill="none" stroke="${PALETTE.panelSoft}" stroke-width="28" stroke-linecap="round"/>
      <path d="${arcPath(180, 295, r)}" fill="none" stroke="${PALETTE.teal}" stroke-width="26" stroke-linecap="round" opacity="${(mode === 'tolerance' ? 0.45 : 0.55).toFixed(3)}"/>
      <path d="${arcPath(244, 288, r)}" fill="none" stroke="${mode === 'tolerance' ? PALETTE.tealBright : PALETTE.goldBright}" stroke-width="${mode === 'tolerance' ? 36 : 30}" opacity="${tolOp.toFixed(3)}"/>
      <path d="${arcPath(318, 360, r)}" fill="none" stroke="${PALETTE.coral}" stroke-width="${mode === 'capacity' ? 38 : 28}" stroke-linecap="round" opacity="${capOp.toFixed(3)}"/>
      <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"
        stroke="${mode === 'capacity' ? '#FF9B8C' : PALETTE.goldBright}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="14" fill="${PALETTE.gold}" stroke="${PALETTE.bg}" stroke-width="3"/>
    `;

    out += `
      <g data-card="1" opacity="${appOp.toFixed(3)}">
        <rect x="64" y="210" width="356" height="148" rx="18" fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="${mode === 'appetite' ? 4.5 : 3}"/>
        <text x="242" y="272" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.goldBright}">${fmt(leftLabel)}</text>
        <text x="242" y="328" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(leftSub)}</text>
      </g>
      <g data-card="1" opacity="${capOp.toFixed(3)}">
        <rect x="860" y="210" width="356" height="148" rx="18" fill="rgba(236,110,91,0.15)" stroke="${PALETTE.coral}" stroke-width="${mode === 'capacity' ? 4.5 : 3}"/>
        <text x="1038" y="272" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="#FF9B8C">${fmt(rightLabel)}</text>
        <text x="1038" y="328" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(rightSub)}</text>
      </g>
      <g data-card="1" opacity="${tolOp.toFixed(3)}">
        <rect x="330" y="528" width="620" height="114" rx="18" fill="rgba(77,208,177,0.14)" stroke="${PALETTE.teal}" stroke-width="${mode === 'tolerance' ? 4.5 : 3}"/>
        <text x="640" y="576" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">${fmt(midLabel)}</text>
        <text x="640" y="622" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(midSub)}</text>
      </g>
    `;
    return out;
  }

  // Diagram 2: 5-step Process Chain (Identify -> Measure -> Monitor -> Mitigate -> Report)
  function processChainSvg(t, sc, stepOn) {
    const items = sc.items || ['Identify', 'Measure', 'Monitor', 'Mitigate', 'Report'];
    const n = items.length;
    const active = sc.active != null ? sc.active : -1;
    const gap = 22;
    const totalW = 1104;
    const boxW = Math.floor((totalW - gap * (n - 1)) / n);
    const boxH = 196;
    const y = 210;
    let out = '';

    items.forEach((lbl, idx) => {
      const x = 88 + idx * (boxW + gap);
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      const isHi = active === idx || active === -1;
      const st = toneStyle(isHi ? (idx % 2 === 0 ? 'gold' : 'teal') : 'neutral');
      out += `
        <g data-card="1" opacity="${Math.max(0.28, p).toFixed(3)}">
          <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="18"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="${isHi ? 3.5 : 2.5}"/>
          <text x="${x + boxW / 2}" y="${y + 62}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${st.kicker}">${idx + 1}</text>
          <text x="${x + boxW / 2}" y="${y + 132}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="800" fill="${st.accent}">${fmt(lbl)}</text>
        </g>
      `;
      if (idx < n - 1) {
        const ax = x + boxW + 3;
        out += `<polygon points="${ax},${y + 88} ${ax + 16},${y + 98} ${ax},${y + 108}" fill="${PALETTE.gold}"/>`;
      }
    });

    if (sc.note) {
      const pNote = easeOut(stepOn(Math.max(0, (sc.sub_ts || [0]).length - 1)));
      out += `
        <g opacity="${Math.max(0.35, pNote).toFixed(3)}">
          <rect x="88" y="454" width="1104" height="148" rx="18" fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3"/>
          <text x="640" y="542" text-anchor="middle" font-family="${TYPE.font}" font-size="38" font-weight="800" fill="${PALETTE.goldBright}">${fmt(sc.note)}</text>
        </g>
      `;
    }
    return out;
  }

  // Diagram 3: 4 Risk Responses / 4-Part House (2x2 Grid, builds progressively)
  function responses4Svg(t, sc, stepOn) {
    const items = sc.items || [
      { title: 'AVOID', sub: 'Say no', tone: 'coral' },
      { title: 'REDUCE', sub: 'Cut harm', tone: 'teal' },
      { title: 'SHARE', sub: 'Insure / hedge', tone: 'gold' },
      { title: 'ACCEPT', sub: 'Self-bear', tone: 'gold' },
    ];
    const hi = sc.highlight != null ? sc.highlight : -1;
    const progressive = !!sc.progressive;
    const coords = [
      { x: 88, y: 184 },
      { x: 660, y: 184 },
      { x: 88, y: 422 },
      { x: 660, y: 422 },
    ];
    let out = '';
    items.forEach((it, idx) => {
      const pos = coords[idx];
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      const dimmed = hi >= 0 && hi !== idx;
      const st = toneStyle(dimmed ? 'neutral' : (it.tone || 'gold'));
      if (progressive) {
        out += emptyFrameSvg(pos.x, pos.y, 532, 210);
        if (p <= 0.02) return;
      }
      out += `
        <g data-card="1" opacity="${(dimmed ? 0.35 : Math.max(0.25, p)).toFixed(3)}">
          <rect x="${pos.x}" y="${pos.y}" width="532" height="210" rx="20"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="${hi === idx ? 4.5 : 3}"/>
          <text x="${pos.x + 266}" y="${pos.y + 84}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="44" font-weight="800" fill="${st.accent}">${fmt(it.title)}</text>
          <text x="${pos.x + 266}" y="${pos.y + 156}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="33" font-weight="600" fill="${PALETTE.ink}">${fmt(it.sub)}</text>
        </g>
      `;
    });
    return out;
  }

  // Diagram 4: Committee Tree (Board -> RMCB -> RMC -> CRMC / MRMC / ORMC / ALCO)
  function treeSvg(t, sc, stepOn) {
    const hi = sc.highlight || 'all';
    const progSubs = !!sc.progSubs;
    const p0 = easeOut(stepOn(0));
    const p1 = easeOut(stepOn(1));
    const p2 = easeOut(stepOn(2));

    function box(x, y, w, h, title, sub, active, tone, op) {
      const st = toneStyle(active ? tone : 'neutral');
      return `
        <g data-card="1" opacity="${op.toFixed(3)}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"
            fill="${st.fill}" stroke="${st.stroke}" stroke-width="${active ? 4 : 2.5}"/>
          <text x="${x + w / 2}" y="${y + (sub ? 48 : 56)}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="800" fill="${st.accent}">${fmt(title)}</text>
          ${sub ? `<text x="${x + w / 2}" y="${y + 88}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(sub)}</text>` : ''}
        </g>
      `;
    }

    let out = '';
    out += `
      <line x1="640" y1="266" x2="640" y2="298" stroke="${PALETTE.brass}" stroke-width="4"/>
      <line x1="640" y1="398" x2="640" y2="430" stroke="${PALETTE.brass}" stroke-width="4"/>
      <line x1="210" y1="530" x2="1070" y2="530" stroke="${PALETTE.brass}" stroke-width="3.5"/>
      <line x1="640" y1="518" x2="640" y2="530" stroke="${PALETTE.brass}" stroke-width="3.5"/>
    `;
    const hasCeo = sc.ceo_t != null;
    const ceoOn = hasCeo && t >= sc.ceo_t;
    const hasHeads = sc.heads_t != null;
    const headsOn = hasHeads && t >= sc.heads_t;

    out += box(390, 174, 500, 92, 'BOARD OF DIRECTORS', '', hi === 'all' || hi === 'board', 'gold', p0);
    out += box(340, 298, 600, 100, 'RMCB · Board Committee', 'Majority NED · Quarterly', hi === 'all' || hi === 'rmcb', 'teal', Math.max(0.4, p1));
    if (hasCeo) {
      if (ceoOn) {
        out += box(340, 422, 600, 98, 'RMC · Executive Committee', 'CEO + 3 committee heads', true, 'gold', Math.max(0.4, p1));
      } else {
        out += box(340, 430, 600, 88, 'RMC · Executive Committee', '', false, 'gold', Math.max(0.4, p1));
      }
    } else {
      out += box(340, 430, 600, 88, 'RMC · Executive Committee', '', hi === 'all' || hi === 'rmc', 'gold', Math.max(0.4, p1));
    }

    const subs = [
      { id: 'crmc', lbl: 'CRMC', x: 88 },
      { id: 'mrmc', lbl: 'MRMC', x: 374 },
      { id: 'ormc', lbl: 'ORMC', x: 660 },
      { id: 'alco', lbl: 'ALCO', x: 946 },
    ];
    subs.forEach((s, idx) => {
      out += `<line x1="${s.x + 122}" y1="530" x2="${s.x + 122}" y2="554" stroke="${PALETTE.brass}" stroke-width="3.5"/>`;
      if (progSubs) {
        out += emptyFrameSvg(s.x, 554, 246, 86);
        const ps = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
        if (ps > 0.02) {
          const subActive = hasHeads ? (headsOn && s.id !== 'alco') : true;
          out += box(s.x, 554, 246, 86, s.lbl, '', subActive, idx % 2 === 0 ? 'teal' : 'gold', ps);
        }
      } else {
        out += box(s.x, 554, 246, 86, s.lbl, '', hi === 'all' || hi === s.id, 'teal', Math.max(0.4, p2));
      }
    });
    return out;
  }

  // Diagram 5: Treasury 3-Way Split (Front | Middle | Back)
  function treasury3Svg(t, sc, stepOn) {
    const cols = sc.cols || [
      { kicker: 'FRONT OFFICE', big: 'Deals', sub: 'Takes positions', tone: 'gold' },
      { kicker: 'MIDDLE OFFICE', big: 'Checks Risk', sub: 'Independent eyes', tone: 'teal' },
      { kicker: 'BACK OFFICE', big: 'Settles', sub: 'Books & confirms', tone: 'gold' },
    ];
    const xs = [88, 468, 848];
    let out = '';
    cols.forEach((c, idx) => {
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      out += emptyFrameSvg(xs[idx], 190, 344, 420);
      out += cardSvg(xs[idx], 190, 344, 420, { ...c, bigSize: 42 }, p);
      if (idx < 2) {
        const wx = xs[idx] + 362;
        out += `<line x1="${wx}" y1="196" x2="${wx}" y2="604" stroke="${PALETTE.coral}" stroke-width="5" stroke-dasharray="14 10"/>`;
      }
    });
    return out;
  }

  // Diagram 6: Three Lines of Defence (two-line "Risk &\nCompliance" so plenty of padding!)
  function threeLinesSvg(t, sc, stepOn) {
    const hi = sc.highlight != null ? sc.highlight : -1;
    const lines = sc.lines || [
      { kicker: '1ST LINE', big: 'Business', sub: 'Owns the risk', tone: 'gold' },
      { kicker: '2ND LINE', big: 'Risk &', big2: 'Compliance', sub: 'Challenges', tone: 'teal' },
      { kicker: '3RD LINE', big: 'Internal', big2: 'Audit', sub: 'Assures', tone: 'gold' },
    ];
    const xs = [88, 468, 848];
    let out = '';
    lines.forEach((c, idx) => {
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      const dimmed = hi >= 0 && hi !== idx;
      const tone = dimmed ? 'neutral' : c.tone;
      out += emptyFrameSvg(xs[idx], 188, 344, 432);
      out += cardSvg(xs[idx], 188, 344, 432, { ...c, tone, bigSize: 38 }, dimmed ? 0.45 : p);
    });
    return out;
  }

  // Diagram 7: 4 ERM Pillars under Roof
  function pillars4Svg(t, sc, stepOn) {
    const pillars = sc.pillars || [
      { title: 'Strategy', sub: '& Policy' },
      { title: 'Organisation', sub: 'Structure' },
      { title: 'Process', sub: 'Workflows' },
      { title: 'Systems', sub: 'Data & IT' },
    ];
    const pRoof = easeOut(stepOn(0));
    let out = `
      <g opacity="${pRoof.toFixed(3)}">
        <rect x="88" y="180" width="1104" height="106" rx="18"
          fill="rgba(242,184,75,0.18)" stroke="${PALETTE.goldBright}" stroke-width="4"/>
        <text x="640" y="248" text-anchor="middle" font-family="${TYPE.font}"
          font-size="42" font-weight="800" fill="${PALETTE.goldBright}">${fmt(sc.roof || 'INTEGRATED RISK MANAGEMENT (ERM)')}</text>
      </g>
    `;
    const w = 256, gap = 26;
    pillars.forEach((pl, idx) => {
      const x = 88 + idx * (w + gap);
      const p = easeOut(stepOn(Math.min(idx + 1, (sc.sub_ts || [0]).length - 1)));
      const st = toneStyle(idx % 2 === 0 ? 'teal' : 'gold');
      out += emptyFrameSvg(x, 316, w, 294);
      if (p > 0.02) {
        out += `
          <g data-card="1" opacity="${p.toFixed(3)}">
            <rect x="${x}" y="316" width="${w}" height="294" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="${x + w / 2}" y="380" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${st.kicker}">PILLAR ${idx + 1}</text>
            <text x="${x + w / 2}" y="466" text-anchor="middle" font-family="${TYPE.font}"
              font-size="36" font-weight="800" fill="${st.accent}">${fmt(pl.title)}</text>
            <text x="${x + w / 2}" y="544" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(pl.sub)}</text>
          </g>
        `;
      }
    });
    return out;
  }

  // Diagram 8A: Real Descending PCA Staircase (3 steps going DOWN + optional Bank marker standing on a step!)
  function pcaDescendSvg(t, sc, stepOn) {
    const steps = sc.steps || [
      { k: 'STEP 1', big: '≥ 6%', sub: 'Net NPA', tone: 'gold' },
      { k: 'STEP 2', big: '≥ 9%', sub: 'Net NPA', tone: 'gold' },
      { k: 'STEP 3', big: '≥ 12%', sub: 'Worst step', tone: 'coral' },
    ];
    const bankStep = sc.bankStep != null ? sc.bankStep : -1;
    const bankLabel = sc.bankLabel || 'Bank: 8%';
    // Descending steps: Step 1 highest (y=210), Step 2 middle (y=290), Step 3 lowest (y=370)
    const ys = [206, 286, 366];
    const xs = [88, 468, 848];
    const h = 152;
    let out = '';

    // Descending stair rail line connecting steps
    out += `
      <polyline points="88,206 432,206 432,286 812,286 812,366 1192,366"
        fill="none" stroke="${PALETTE.brass}" stroke-width="4" stroke-dasharray="10 8" opacity="0.55"/>
    `;

    steps.forEach((s, idx) => {
      const x = xs[idx], y = ys[idx];
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      const st = toneStyle(s.tone || 'gold');
      out += emptyFrameSvg(x, y, 344, h);
      if (p > 0.02) {
        out += `
          <g data-card="1" opacity="${p.toFixed(3)}">
            <rect x="${x}" y="${y}" width="344" height="${h}" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="${bankStep === idx ? 4.5 : 3.5}"/>
            <text x="${x + 172}" y="${y + 46}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${st.kicker}">${fmt(s.k)}</text>
            <text x="${x + 172}" y="${y + 98}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="40" font-weight="800" fill="${st.accent}">${fmt(s.big)}</text>
            <text x="${x + 172}" y="${y + 136}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(s.sub)}</text>
          </g>
        `;
      }
    });

    // Bank marker standing right on top of bankStep
    if (bankStep >= 0 && bankStep <= 2) {
      const bx = xs[bankStep] + 172;
      const by = ys[bankStep] - 18;
      const pB = easeOut(stepOn(1));
      out += `
        <g opacity="${Math.max(0.4, pB).toFixed(3)}">
          <rect x="${bx - 126}" y="${by - 68}" width="252" height="58" rx="14"
            fill="#2A2215" stroke="${PALETTE.goldBright}" stroke-width="3.5"/>
          <text x="${bx}" y="${by - 28}" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="800" fill="${PALETTE.goldBright}">${fmt(bankLabel)}</text>
          <polygon points="${bx - 12},${by - 10} ${bx + 12},${by - 10} ${bx},${by + 8}" fill="${PALETTE.goldBright}"/>
        </g>
      `;
    }

    if (sc.note) {
      const pNote = easeOut(stepOn(Math.max(0, (sc.sub_ts || [0]).length - 1)));
      out += `
        <g opacity="${Math.max(0.35, pNote).toFixed(3)}">
          <rect x="88" y="548" width="1104" height="90" rx="16" fill="rgba(77,208,177,0.14)" stroke="${PALETTE.teal}" stroke-width="3"/>
          <text x="640" y="605" text-anchor="middle" font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">${fmt(sc.note)}</text>
        </g>
      `;
    }
    return out;
  }

  // Diagram 8B: PCA Curbs Staircase
  function pcaStairsSvg(t, sc, stepOn) {
    const steps = sc.steps || [
      { k: 'STEP 1', label: 'Dividends & Capital', sub: 'Restrict payout', tone: 'gold' },
      { k: 'STEP 2', label: 'Branch Limits', sub: '+ Step 1 curbs', tone: 'gold' },
      { k: 'STEP 3', label: 'Capex Limits', sub: '+ Step 1 & 2', tone: 'coral' },
    ];
    let out = '';
    steps.forEach((s, idx) => {
      const x = 88 + idx * 380;
      const h = 210 + idx * 54;
      const y = 516 - h;
      const p = easeOut(stepOn(Math.min(idx, (sc.sub_ts || [0]).length - 1)));
      const st = toneStyle(s.tone);
      out += emptyFrameSvg(x, y, 344, h);
      if (p > 0.02) {
        out += `
          <g data-card="1" opacity="${p.toFixed(3)}">
            <rect x="${x}" y="${y}" width="344" height="${h}" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="${x + 172}" y="${y + 58}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${st.kicker}">${fmt(s.k)}</text>
            <text x="${x + 172}" y="${y + Math.round(h * 0.56)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="34" font-weight="800" fill="${st.accent}">${fmt(s.label)}</text>
            <text x="${x + 172}" y="${y + h - 34}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.ink}">${fmt(s.sub)}</text>
          </g>
        `;
      }
    });
    const pExit = easeOut(stepOn(Math.max(0, (sc.sub_ts || [0]).length - 1)));
    out += `
      <g opacity="${Math.max(0.35, pExit).toFixed(3)}">
        <rect x="88" y="542" width="1104" height="96" rx="16" fill="rgba(77,208,177,0.14)" stroke="${PALETTE.teal}" stroke-width="3"/>
        <text x="640" y="602" text-anchor="middle" font-family="${TYPE.font}" font-size="35" font-weight="800" fill="${PALETTE.tealBright}">${fmt(sc.exit || 'EXIT: 4 Consecutive Clean Quarters (1 Audited)')}</text>
      </g>
    `;
    return out;
  }

  // Diagram 9: 5-Branch Closing Mind Map with live right-hand detail panel (so every branch builds live!)
  function mindmap5Svg(t, sc, stepOn) {
    const litCount = sc.litCount != null ? sc.litCount : 5;
    const notes = sc.notes || [];
    const hasSide = notes.length > 0 || !!sc.askBranch;
    const cx = hasSide ? 320 : 640;
    const cy = 408;
    const r = hasSide ? 116 : 152;

    let out = `
      <circle cx="${cx}" cy="${cy}" r="${hasSide ? 58 : 74}" fill="#2A2215" stroke="${PALETTE.goldBright}" stroke-width="4"/>
      <text x="${cx}" y="${cy - 10}" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="800" fill="${PALETTE.goldBright}">RISK</text>
      <text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.ink}">MAP</text>
    `;

    ARCH_BRANCHES.forEach((b, idx) => {
      const rad = (b.angle * Math.PI) / 180;
      const rIn = hasSide ? 60 : 76;
      const x1 = cx + Math.cos(rad) * rIn;
      const y1 = cy + Math.sin(rad) * rIn;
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

    if (sc.askBranch) {
      out += `
        <g data-card="1">
          <rect x="640" y="200" width="552" height="236" rx="20"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="916" y="266" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.gold}">YOUR TURN</text>
          <text x="916" y="336" text-anchor="middle" font-family="${TYPE.font}" font-size="36" font-weight="800" fill="${PALETTE.ink}">${fmt(sc.askBranch)}</text>
          <text x="916" y="396" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">Say it out loud</text>
        </g>
      `;
      if (sc.hold && t >= sc.hold[0] && t < sc.hold[1]) {
        out += root.RoomCountdown.svg(t, { start: sc.hold[0], end: sc.hold[1], cx: 916, cy: 552, r: 48, label: '' });
      }
    } else if (notes.length > 0) {
      const rowH = notes.length >= 3 ? 124 : 168;
      const gap = 18;
      const startY = notes.length >= 3 ? 190 : 228;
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

  // Diagram 10: Statement-row Pause (Exam Q1, Q4, Q6) — each statement on its own row, zero overflow!
  function pauseStatementsSvg(t, sc, stepOn) {
    const h = sc.hold;
    const inHold = h && t >= h[0] && t < h[1];
    const stmts = sc.statements || [];
    const opts = sc.options || [];
    const hasOpts = opts.length > 0;
    const rowH = stmts.length <= 2 ? 116 : 90;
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

    const optY = 176 + stmts.length * (rowH + gap) + 12;
    if (hasOpts) {
      const pOpt = easeOut(stepOn(stmts.length));
      const n = opts.length;
      const gapX = 16;
      const chipW = Math.floor((1104 - gapX * (n - 1)) / n);
      opts.forEach((opt, idx) => {
        const x = 88 + idx * (chipW + gapX);
        out += emptyFrameSvg(x, optY, chipW, 82);
        if (pOpt <= 0.02) return;
        out += `
          <g opacity="${pOpt.toFixed(3)}">
            <rect x="${x}" y="${optY}" width="${chipW}" height="82" rx="14"
              fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
            <text x="${x + chipW / 2}" y="${optY + 52}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${PALETTE.ink}">${fmt(opt)}</text>
          </g>
        `;
      });
    }

    if (inHold) {
      if (sc.timerTopRight) {
        out += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx: 1148,
          cy: 76,
          r: 36,
          label: '',
        });
      } else {
        const cy = hasOpts ? 616 : 538;
        out += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx: 640,
          cy,
          r: 44,
          label: '',
        });
      }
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

    // Special last-20s safe end scenes (t >= 2554.3 => x in 320..960, y in 120..350)
    if (sc.kind === 'end_safe') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 2.5, sc.t0 + 3.2));
      const p3 = easeOut(lin(t, sc.t0 + 5.8, sc.t0 + 6.5));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="120" width="620" height="220" rx="22"
            fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="3.5"/>
          <text x="640" y="182" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">NEXT CLASS</text>
          <text x="640" y="244" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="800" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">Risk Numbers &amp; Calculator</text>
          <text x="640" y="302" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}" opacity="${Math.max(0.25, p3).toFixed(3)}">Can it find Standard Deviation?</text>
        </g>
      `;
    }

    if (sc.kind === 'end_card') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 2.0, sc.t0 + 2.6));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="130" width="620" height="205" rx="22"
            fill="rgba(28,23,19,0.92)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="198" text-anchor="middle" font-family="${TYPE.font}"
            font-size="46" font-weight="800" fill="${PALETTE.goldBright}">OfficerOS</text>
          <text x="640" y="258" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="700" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">See you in the next class</text>
          <text x="640" y="310" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}">Bring your calculator</text>
        </g>
      `;
    }

    let body = '';

    if (sc.kind === 'dial') {
      body += dialSvg(t, sc, stepOn);
    } else if (sc.kind === 'process_chain') {
      body += processChainSvg(t, sc, stepOn);
    } else if (sc.kind === 'responses4') {
      body += responses4Svg(t, sc, stepOn);
    } else if (sc.kind === 'tree') {
      body += treeSvg(t, sc, stepOn);
    } else if (sc.kind === 'treasury3') {
      body += treasury3Svg(t, sc, stepOn);
    } else if (sc.kind === 'three_lines') {
      body += threeLinesSvg(t, sc, stepOn);
    } else if (sc.kind === 'pillars4') {
      body += pillars4Svg(t, sc, stepOn);
    } else if (sc.kind === 'pca_descend') {
      body += pcaDescendSvg(t, sc, stepOn);
    } else if (sc.kind === 'pca_stairs') {
      body += pcaStairsSvg(t, sc, stepOn);
    } else if (sc.kind === 'grid8') {
      const items = sc.items || [];
      items.forEach((lbl, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 88 : 660;
        const y = 180 + row * 112;
        body += emptyFrameSvg(x, y, 532, 96);
        const p = easeOut(stepOn(Math.min(idx, Math.max(0, subTs.length - 1))));
        if (p <= 0.01) return;
        const st = toneStyle(idx % 2 === 0 ? 'gold' : 'teal');
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="${x}" y="${y}" width="532" height="96" rx="16"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3"/>
            <text x="${x + 266}" y="${y + 60}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="800" fill="${PALETTE.ink}">${fmt(lbl)}</text>
          </g>
        `;
      });
      if (sc.hold && t >= sc.hold[0] && t < sc.hold[1]) {
        body += root.RoomCountdown.svg(t, { start: sc.hold[0], end: sc.hold[1], cx: 1148, cy: 76, r: 36, label: '' });
      }
    } else if (sc.kind === 'mindmap5') {
      body += mindmap5Svg(t, sc, stepOn);
    } else if (sc.kind === 'pause_statements') {
      body += pauseStatementsSvg(t, sc, stepOn);
    } else if (sc.kind === 'cards1') {
      const subOp = subTs.length >= 3 ? easeOut(stepOn(midIdx)) : 1;
      body += cardSvg(88, 186, 1104, 438, { ...sc.card, subOpacity: subOp }, stepOn(0));
    } else if (sc.kind === 'pair') {
      const pLeft = stepOn(0);
      const pRight = stepOn(midIdx > 0 ? midIdx : 1);
      const leftSubOp = subTs.length >= 4 ? easeOut(stepOn(1)) : 1;
      const rightSubOp = subTs.length >= 4 ? easeOut(stepOn(subTs.length - 1)) : 1;
      body += emptyFrameSvg(88, 186, 532, 438);
      body += emptyFrameSvg(660, 186, 532, 438);
      body += cardSvg(88, 186, 532, 438, { ...sc.left, subOpacity: leftSubOp }, pLeft);
      body += cardSvg(660, 186, 532, 438, { ...sc.right, subOpacity: rightSubOp }, pRight);
    } else if (sc.kind === 'cards2') {
      const pLeft = stepOn(0);
      const pRight = stepOn(midIdx > 0 ? midIdx : 1);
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
        const bigStr = String(c.big || '');
        const bigSize = bigStr.length > 14 ? 38 : 46;
        body += `
          <g data-card="1" transform="translate(${dx.toFixed(1)},0)" opacity="${op.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="138" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="128" y="${y + 54}" font-family="${TYPE.font}" font-size="32" font-weight="700"
              fill="${st.kicker}">${fmt(c.kicker)}</text>
            <text x="128" y="${y + 108}" font-family="${TYPE.font}" font-size="33" font-weight="600"
              fill="${PALETTE.ink}">${fmt(c.sub)}</text>
            <text x="1152" y="${y + 84}" text-anchor="end" font-family="${TYPE.font}" font-size="${bigSize}" font-weight="800"
              fill="${st.accent}">${fmt(bigStr)}</text>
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
      const p1 = stepOn(midIdx > 0 ? midIdx : 1);
      if (steps[0]) {
        body += cardSvg(xs[0], y, w, h, {
          kicker: `STEP ${steps[0].n}`, big: steps[0].label, sub: steps[0].sub, tone: steps[0].tone, bigSize: 44,
        }, p0);
      }
      if (steps[1]) {
        body += cardSvg(xs[1], y, w, h, {
          kicker: `STEP ${steps[1].n}`, big: steps[1].label, sub: steps[1].sub, tone: steps[1].tone, bigSize: 44,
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
            font-size="32" font-weight="700" fill="${PALETTE.coral}">${fmt(sc.old_kicker || 'OLD RULE')}</text>
          <text x="640" y="316" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="800" fill="${PALETTE.inkMuted}">${fmt(sc.old_text)}</text>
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
              font-size="32" font-weight="700" fill="${PALETTE.gold}">${fmt(sc.new_kicker || 'NEW RULE')}</text>
            <text x="640" y="530" text-anchor="middle" font-family="${TYPE.font}"
              font-size="42" font-weight="800" fill="${PALETTE.goldBright}">${fmt(sc.new_text)}</text>
            <text x="640" y="590" text-anchor="middle" font-family="${TYPE.font}"
              font-size="33" font-weight="600" fill="${PALETTE.ink}">${fmt(sc.note || '')}</text>
          </g>
        `;
      }
    } else if (sc.kind === 'calc_sum') {
      const steps = sc.steps || [];
      const givenBar = sc.given_bar || '';
      if (givenBar) {
        body += `
          <g>
            <rect x="88" y="168" width="700" height="68" rx="14" fill="rgba(77,208,177,0.12)" stroke="${PALETTE.teal}" stroke-width="2.5"/>
            <text x="438" y="213" text-anchor="middle" font-family="${TYPE.font}" font-size="32" font-weight="700" fill="${PALETTE.tealBright}">${fmt(givenBar)}</text>
          </g>
        `;
      }
      const startY = givenBar ? 256 : 204;
      const rowH = steps.length >= 3 ? 116 : 148;
      const gapY = steps.length >= 3 ? 18 : 32;
      steps.forEach((st, idx) => {
        const y = startY + idx * (rowH + gapY);
        body += emptyFrameSvg(88, y, 700, rowH);
        const p = easeOut(stepOn(idx));
        if (p <= 0.01) return;
        const isLast = idx === steps.length - 1;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="88" y="${y}" width="700" height="${rowH}" rx="18"
              fill="${isLast ? 'rgba(242,184,75,0.18)' : PALETTE.panel}"
              stroke="${isLast ? PALETTE.goldBright : PALETTE.brassDark}" stroke-width="3.5"/>
            <text x="438" y="${y + Math.round(rowH * 0.62)}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="${isLast ? 38 : 34}" font-weight="800" fill="${isLast ? PALETTE.goldBright : PALETTE.ink}">${fmt(st)}</text>
          </g>
        `;
      });
      const keys = sc.calc_keys || [];
      const kStart = sc.t0 + 1.5;
      const kSpan = Math.max(2, (sc.t_line_end - kStart) - 1.2);
      const presses = keys.map((k, i) => ({
        t: kStart + (i / Math.max(1, keys.length - 1)) * kSpan,
        k,
      }));
      if (root.RoomCalculator && root.RoomCalculator.svg) {
        body += root.RoomCalculator.svg(t, { x: 856, y: 184, presses });
      }
    } else if (sc.kind === 'pause') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      const qStr = String(sc.question || '');
      const qSize = qStr.length > 52 ? 33 : (qStr.length > 42 ? 36 : 40);
      body += `
        <g>
          <rect x="88" y="172" width="1104" height="128" rx="18"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="248" text-anchor="middle" font-family="${TYPE.font}"
            font-size="${qSize}" font-weight="800" fill="${PALETTE.ink}">${fmt(qStr)}</text>
        </g>
      `;
      const opts = sc.options || [];
      const given = sc.given || [];
      if (opts.length > 0) {
        const maxLen = Math.max(...opts.map((o) => String(o).length));
        const cols = maxLen <= 24 ? Math.min(2, opts.length) : 1;
        const cardW = cols === 2 ? 532 : 1104;
        const cardH = (cols === 2 && opts.length <= 2) ? 132 : (opts.length === 4 && cols === 1 ? 76 : 94);
        const gapY = (opts.length === 4 && cols === 1) ? 10 : (opts.length <= 2 ? 18 : 14);
        const fontSize = maxLen > 34 ? 32 : 34;
        const n = subTs.length;
        opts.forEach((opt, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = cols === 2 ? (col === 0 ? 88 : 660) : 88;
          const y = 320 + row * (cardH + gapY);
          body += emptyFrameSvg(x, y, cardW, cardH);
          const sIdx = Math.min(n - 1, idx + 1);
          const pOpt = easeOut(stepOn(sIdx));
          if (pOpt <= 0.01) return;
          body += `
            <g opacity="${pOpt.toFixed(3)}">
              <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="16"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="${x + cardW / 2}" y="${y + Math.round(cardH * 0.64)}" text-anchor="middle"
                font-family="${TYPE.font}" font-size="${fontSize}" font-weight="700" fill="${PALETTE.ink}">${fmt(opt)}</text>
            </g>
          `;
        });
      } else if (given.length > 0) {
        given.forEach((g, idx) => {
          const y = 326 + idx * 100;
          body += `
            <g>
              <rect x="88" y="${y}" width="840" height="84" rx="14"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="122" y="${y + 54}" font-family="${TYPE.font}"
                font-size="34" font-weight="700" fill="${PALETTE.goldBright}">${fmt(g)}</text>
            </g>
          `;
        });
      }
      if (inHold) {
        const cx = given.length > 0 ? 1075 : 640;
        const cy = given.length > 0 ? 445 : 592;
        body += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx,
          cy,
          r: 46,
          label: sc.long_pause ? 'Pause if needed' : '',
        });
      }
    }

    const lineProg = clamp((t - sc.t0) / Math.max(0.5, sc.t_line_end - sc.t0), 0, 1);
    const barW = 1104 * lineProg;
    const rail = (t < 2554.25) ? `
      <rect x="88" y="686" width="1104" height="8" rx="4" fill="${PALETTE.panelSoft}"/>
      <rect x="88" y="686" width="${barW.toFixed(1)}" height="8" rx="4" fill="${PALETTE.gold}"/>
    ` : '';
    return bgSvg() + headerSvg(sc.tag, sc.title, pHead, branchIdx) + body + rail;
  }

  root.B02Shared = { renderScene };
})(window);
