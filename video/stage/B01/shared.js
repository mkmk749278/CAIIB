(function (root) {
  const T = root.RoomTokens;
  const P = root.RoomProps;
  const CD = root.RoomCountdown;
  const CALC = root.RoomCalculator;

  const C = T.PALETTE;
  const FONT = T.TYPE.font;
  const clamp = T.clamp;
  const ease = T.easeOut;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function prog(t, t0, dur) {
    return ease(clamp((t - t0) / (dur || 0.24), 0, 1));
  }

  function toneColor(tone) {
    if (tone === 'teal') return C.teal;
    if (tone === 'coral') return C.coral;
    if (tone === 'emerald') return C.emerald;
    return C.gold;
  }

  function card(opts) {
    const { x, y, w, h, tone = 'dark', title = '', value = '', titleSize = 36, valueSize = 42, progress = 1 } = opts;
    const col = tone === 'dark' ? C.gold : toneColor(tone);
    const content = `
      <text x="${w / 2}" y="${h * 0.36}" text-anchor="middle" font-family="${FONT}" font-size="${titleSize}" font-weight="700" fill="${col}">${esc(title)}</text>
      <text x="${w / 2}" y="${h * 0.68}" text-anchor="middle" font-family="${FONT}" font-size="${valueSize}" font-weight="800" fill="${C.ink}">${esc(value)}</text>
    `;
    return P.filledCard({ x, y, w, h, tone, progress, content });
  }

  function header(ch, title, p) {
    const dy = (1 - p) * -14;
    return `
      <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
        <text x="90" y="62" font-family="${FONT}" font-size="32" font-weight="700"
              fill="${C.gold}" data-header="1">${esc(ch)}</text>
        ${title ? `<text x="1190" y="62" text-anchor="end" font-family="${FONT}" font-size="32" font-weight="600"
              fill="${C.inkMuted}" data-header="1">${esc(title)}</text>` : ''}
        <line x1="90" y1="82" x2="1190" y2="82" stroke="${C.gold}" stroke-opacity="0.28" stroke-width="2"/>
      </g>`;
  }

  // Subtle live progress ribbon at the bottom of the canvas so every spoken sentence has visible progression
  function progressRibbon(s, t, col) {
    const dur = Math.max(0.5, (s.speakEnd || s.t1) - (s.speakStart || s.t0));
    const frac = clamp((t - (s.speakStart || s.t0)) / dur, 0, 1);
    const w = 1100 * frac;
    const glowX = 90 + w;
    return `
      <g>
        <rect x="90" y="676" width="1100" height="8" rx="4" fill="${C.panelSoft}"/>
        <rect x="90" y="676" width="${Math.max(8, w).toFixed(1)}" height="8" rx="4" fill="${col}"/>
        <circle cx="${glowX.toFixed(1)}" cy="680" r="9" fill="${col}"/>
      </g>`;
  }

  function renderHero(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const p2 = prog(t, s.speakStart + 0.30, 0.25);
    const col = toneColor(s.tone);
    const dy = (1 - p) * 26;
    const bigLen = String(s.big || '').length;
    const bigSize = bigLen > 24 ? 54 : (bigLen > 16 ? 64 : 74);
    return header(s.ch, s.title, p) + `
      <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
        <rect x="130" y="175" width="1020" height="360" rx="26" fill="${C.panel}" stroke="${col}" stroke-width="3" data-card="1"/>
        <rect x="130" y="175" width="1020" height="10" rx="5" fill="${col}"/>
        <text x="640" y="335" text-anchor="middle" font-family="${FONT}" font-size="${bigSize}" font-weight="800" fill="${col}">${esc(s.big)}</text>
        ${s.sub ? `<text x="640" y="440" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="600" fill="${C.ink}" opacity="${p2.toFixed(3)}">${esc(s.sub)}</text>` : ''}
      </g>` + progressRibbon(s, t, col);
  }

  function renderSplit(s, t) {
    const p1 = prog(t, s.speakStart, 0.22);
    const p2 = prog(t, s.speakStart + 0.35, 0.24);
    const dx1 = (1 - p1) * -32;
    const dx2 = (1 - p2) * 32;
    return header(s.ch, s.title, p1) +
      `<g opacity="${p1.toFixed(3)}" transform="translate(${dx1.toFixed(1)},0)">` +
      card({ x: 96, y: 175, w: 516, h: 380, tone: (s.left && s.left.t) || 'gold', title: s.left ? s.left.h : '', value: s.left ? s.left.b : '', titleSize: 38, valueSize: 42 }) +
      `</g>` +
      `<g opacity="${p2.toFixed(3)}" transform="translate(${dx2.toFixed(1)},0)">` +
      card({ x: 668, y: 175, w: 516, h: 380, tone: (s.right && s.right.t) || 'teal', title: s.right ? s.right.h : '', value: s.right ? s.right.b : '', titleSize: 38, valueSize: 42 }) +
      `</g>` + progressRibbon(s, t, C.gold);
  }

  function renderBalance(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const tilt = (s.tilt || 0) * prog(t, s.speakStart + 0.25, 0.55);
    return header(s.ch, s.title, p) +
      `<g opacity="${p.toFixed(3)}">` +
      P.balance({
        cx: 640, cy: 335, width: 660, tiltDeg: tilt,
        leftLabel: esc(s.left || ''), leftSub: '',
        rightLabel: esc(s.right || ''), rightSub: '',
        showWeights: false, leftProgress: p, rightProgress: p
      }) +
      (s.note ? `<text x="640" y="610" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${C.ink}">${esc(s.note)}</text>` : '') +
      `</g>` + progressRibbon(s, t, C.gold);
  }

  function renderBar(s, t) {
    const p = prog(t, s.speakStart, 0.24);
    const parts = (s.segs || []).map(g => ({
      label: esc(g.label),
      frac: (g.pct || 50) / 100,
      fill: g.tone === 'teal' ? 'url(#rkDollarFill)' : (g.tone === 'coral' ? C.coral : 'url(#rkGoldPlate)'),
      stroke: toneColor(g.tone),
      textColor: C.inkDark
    }));
    return header(s.ch, s.title, p) +
      `<g opacity="${p.toFixed(3)}">` +
      P.splitBar({ x: 110, y: 260, w: 1060, h: 110, parts, splitProgress: p }) +
      (s.note ? `<text x="640" y="485" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}">${esc(s.note)}</text>` : '') +
      `</g>` + progressRibbon(s, t, C.gold);
  }

  function renderArrows(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const pArr = prog(t, s.speakStart + 0.18, 0.45);
    const col = toneColor(s.tone);
    return header(s.ch, s.title, p) +
      `<g opacity="${p.toFixed(3)}">` +
      card({ x: 96, y: 230, w: 340, h: 220, tone: 'dark', title: 'Start', value: s.from || '', titleSize: 32, valueSize: 38 }) +
      card({ x: 844, y: 230, w: 340, h: 220, tone: s.tone || 'gold', title: 'Impact', value: s.to || '', titleSize: 32, valueSize: 38 }) +
      P.moneyArrows({ x1: 454, y1: 340, x2: 826, y2: 340, color: col, token: '₹', t, label: esc(s.label || ''), progress: pArr }) +
      `</g>` + progressRibbon(s, t, col);
  }

  function renderTimeline(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const stops = s.stops || [];
    const n = stops.length;
    const x0 = 170, x1 = 1110, y = 350;
    let out = header(s.ch, s.title, p);
    out += `<g opacity="${p.toFixed(3)}">`;
    out += `<line x1="${x0}" y1="${y}" x2="${(x0 + (x1 - x0) * p).toFixed(1)}" y2="${y}" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`;
    stops.forEach((st, i) => {
      const cx = n <= 1 ? 640 : x0 + (x1 - x0) * (i / (n - 1));
      const pi = prog(t, s.speakStart + i * 0.22, 0.22);
      const col = st.active === false ? C.coral : C.gold;
      out += `<g opacity="${pi.toFixed(3)}">
        <circle cx="${cx.toFixed(1)}" cy="${y}" r="22" fill="${col}" stroke="${C.bg}" stroke-width="4"/>
        <text x="${cx.toFixed(1)}" y="${y - 48}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${col}">${esc(st.label)}</text>
        <text x="${cx.toFixed(1)}" y="${y + 72}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="600" fill="${C.ink}">${esc(st.sub)}</text>
      </g>`;
    });
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderSteps(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const items = s.items || [];
    const col = toneColor(s.tone);
    const rowH = items.length >= 4 ? 108 : 134;
    const startY = items.length >= 4 ? 135 : 160;
    let out = header(s.ch, s.title, p);
    items.forEach((txt, i) => {
      const pi = prog(t, s.speakStart + i * 0.24, 0.22);
      const y = startY + i * (rowH + 16);
      const isHi = (s.hi === i);
      const dx = (1 - pi) * 28;
      out += `<g opacity="${pi.toFixed(3)}" transform="translate(${dx.toFixed(1)},0)">
        <rect x="130" y="${y}" width="1020" height="${rowH}" rx="18" fill="${C.panel}" stroke="${isHi ? col : C.inkMuted}" stroke-opacity="${isHi ? '1' : '0.35'}" stroke-width="${isHi ? 3 : 2}"/>
        <circle cx="192" cy="${y + rowH / 2}" r="24" fill="${isHi ? col : C.bg}" stroke="${col}" stroke-width="3"/>
        <text x="192" y="${y + rowH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${isHi ? C.bg : col}">${i + 1}</text>
        <text x="246" y="${y + rowH / 2 + 13}" font-family="${FONT}" font-size="38" font-weight="700" fill="${isHi ? col : C.ink}">${esc(txt)}</text>
      </g>`;
    });
    return out + progressRibbon(s, t, col);
  }

  function renderTriangle(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const p2 = prog(t, s.speakStart + 0.25, 0.35);
    return header(s.ch, s.title, p) + `
      <g opacity="${p.toFixed(3)}">
        <polygon points="640,170 300,535 980,535" fill="none" stroke="${C.gold}" stroke-width="4" stroke-opacity="${(0.85 * p2).toFixed(3)}"/>
        <rect x="495" y="130" width="290" height="84" rx="16" fill="${C.panel}" stroke="${C.coral}" stroke-width="3"/>
        <text x="640" y="185" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${C.coral}">${esc(s.top)}</text>
        <rect x="150" y="495" width="300" height="84" rx="16" fill="${C.panel}" stroke="${C.gold}" stroke-width="3"/>
        <text x="300" y="550" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${C.gold}">${esc(s.bl)}</text>
        <rect x="830" y="495" width="300" height="84" rx="16" fill="${C.panel}" stroke="${C.teal}" stroke-width="3"/>
        <text x="980" y="550" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${C.teal}">${esc(s.br)}</text>
      </g>` + progressRibbon(s, t, C.gold);
  }

  function renderHouse(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const act = s.active || 'all';
    const hi = (k) => act === 'all' || act === k;
    const doors = [
      { k: 'door1', label: 'Credit', x: 130 },
      { k: 'door23', label: 'Market', x: 340 },
      { k: 'door23', label: 'Liquidity', x: 550 },
      { k: 'door4', label: 'Rates', x: 760 },
      { k: 'door5', label: 'Ops', x: 970 },
    ];
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    const wCol = hi('door5') ? C.coral : C.inkMuted;
    out += `<text x="640" y="152" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${wCol}">Weather: Compliance · Reputation · Strategic · Climate</text>`;
    doors.forEach(d => {
      const active = hi(d.k);
      const col = active ? C.gold : C.inkMuted;
      out += `<rect x="${d.x}" y="205" width="180" height="190" rx="16" fill="${C.panel}" stroke="${col}" stroke-width="${active ? 3 : 2}" stroke-opacity="${active ? 1 : 0.4}"/>
              <text x="${d.x + 90}" y="314" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${col}">${esc(d.label)}</text>`;
    });
    const sCol = hi('shelves') ? C.teal : C.inkMuted;
    out += `<rect x="170" y="450" width="440" height="120" rx="16" fill="${C.panel}" stroke="${sCol}" stroke-width="${hi('shelves') ? 3 : 2}"/>
            <text x="390" y="523" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${sCol}">Banking Book</text>
            <rect x="670" y="450" width="440" height="120" rx="16" fill="${C.panel}" stroke="${sCol}" stroke-width="${hi('shelves') ? 3 : 2}"/>
            <text x="890" y="523" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${sCol}">Trading Book (HFT)</text>`;
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderQuestion(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    const opts = s.opts || [];
    const optW = inHold ? 800 : 1040;
    const rowH = opts.length >= 4 ? 82 : (opts.length === 3 ? 98 : 114);
    const startY = 220;
    let out = header(s.ch, inHold ? 'Your Turn' : 'Question', p);
    out += `<g opacity="${p.toFixed(3)}">`;
    out += `<text x="100" y="164" font-family="${FONT}" font-size="36" font-weight="700" fill="${C.ink}">${esc(s.q)}</text>`;
    // Identical styling for EVERY option (zero hint/highlight before reveal)
    opts.forEach((opt, i) => {
      const y = startY + i * (rowH + 16);
      out += `<rect x="100" y="${y}" width="${optW}" height="${rowH}" rx="16" fill="${C.panel}" stroke="${C.gold}" stroke-opacity="0.55" stroke-width="2"/>
              <text x="136" y="${y + rowH / 2 + 12}" font-family="${FONT}" font-size="34" font-weight="600" fill="${C.ink}">${esc(opt)}</text>`;
    });
    if (inHold) {
      out += CD.svg(t, { cx: 1060, cy: 360, r: 78, start: s.holdStart, end: holdEnd, label: s.pause_hint ? 'Pause Video' : '' });
    }
    out += `</g>`;
    if (!inHold) out += progressRibbon(s, t, C.gold);
    return out;
  }

  function renderSum(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const lines = s.lines || [];
    const hasCalc = !!(s.calc && s.calc.length);
    const boxW = hasCalc ? 700 : 1060;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    lines.forEach((ln, i) => {
      const pi = prog(t, s.speakStart + i * 0.55, 0.24);
      const y = 175 + i * 160;
      const col = i === lines.length - 1 ? C.gold : C.ink;
      out += `<g opacity="${pi.toFixed(3)}">
        <rect x="96" y="${y}" width="${boxW}" height="126" rx="18" fill="${C.panel}" stroke="${col}" stroke-width="${i === lines.length - 1 ? 3 : 2}"/>
        <text x="132" y="${y + 76}" font-family="${FONT}" font-size="38" font-weight="700" fill="${col}">${esc(ln)}</text>
      </g>`;
    });
    if (hasCalc) {
      const dur = Math.max(2, s.speakEnd - s.speakStart);
      const presses = s.calc.map(([key, frac]) => ({ t: s.speakStart + dur * frac, k: key }));
      out += CALC.svg(t, { x: 860, y: 175, presses });
    }
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderMindMap(s, t) {
    const p = prog(t, s.speakStart, 0.22);
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    const branches = [
      { label: '1. EL vs UL', tone: 'gold' },
      { label: '2. Credit Door', tone: 'coral' },
      { label: '3. Market & Liq', tone: 'teal' },
      { label: '4. 7 Rate Types', tone: 'gold' },
      { label: '5. Ops & Weather', tone: 'coral' },
      { label: '6. Two Books', tone: 'teal' },
    ];
    const rev = s.revealed || 0;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<rect x="470" y="285" width="340" height="104" rx="20" fill="${C.panel}" stroke="${C.gold}" stroke-width="3"/>
            <text x="640" y="350" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${C.gold}">Bank Risks</text>`;
    const pos = [
      [100, 130], [100, 290], [100, 450],
      [860, 130], [860, 290], [860, 450],
    ];
    branches.forEach((b, i) => {
      if (i >= rev) return;
      const [bx, by] = pos[i];
      const col = toneColor(b.tone);
      const lx1 = i < 3 ? bx + 320 : bx;
      const lx2 = i < 3 ? 470 : 810;
      const isHi = s.hi === i;
      out += `<line x1="${lx1}" y1="${by + 46}" x2="${lx2}" y2="337" stroke="${col}" stroke-width="3" stroke-opacity="0.7"/>
              <rect x="${bx}" y="${by}" width="320" height="92" rx="16" fill="${C.panel}" stroke="${col}" stroke-width="${isHi ? 4 : 2}"/>
              <text x="${bx + 160}" y="${by + 58}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${col}">${esc(b.label)}</text>`;
    });
    if (inHold && s.q) {
      out += `<rect x="140" y="575" width="760" height="82" rx="14" fill="${C.panel}" stroke="${C.gold}" stroke-width="2"/>
              <text x="520" y="628" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="600" fill="${C.ink}">${esc(s.q)}</text>`;
      out += CD.svg(t, { cx: 1060, cy: 616, r: 52, start: s.holdStart, end: holdEnd });
    }
    out += `</g>`;
    if (!inHold) out += progressRibbon(s, t, C.gold);
    return out;
  }

  function renderEndCard(s, t) {
    const p = prog(t, s.speakStart, 0.24);
    // Strictly inside upper-center x:320..960, y:120..350 for YouTube end screen safety!
    const pulse = 0.7 + 0.3 * Math.sin(t * 2.5);
    return `
      <g opacity="${p.toFixed(3)}">
        <rect x="330" y="130" width="620" height="210" rx="22" fill="${C.panel}" stroke="${C.gold}" stroke-width="3" stroke-opacity="${pulse.toFixed(3)}" data-card="1"/>
        <text x="640" y="218" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="${C.gold}">${esc(s.line1)}</text>
        <text x="640" y="294" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="600" fill="${C.ink}">${esc(s.line2)}</text>
      </g>`;
  }

  function renderSegment(s, t) {
    switch (s.kind) {
      case 'hero': return renderHero(s, t);
      case 'split': return renderSplit(s, t);
      case 'balance': return renderBalance(s, t);
      case 'bar': return renderBar(s, t);
      case 'arrows': return renderArrows(s, t);
      case 'timeline': return renderTimeline(s, t);
      case 'steps': return renderSteps(s, t);
      case 'triangle': return renderTriangle(s, t);
      case 'house': return renderHouse(s, t);
      case 'question': return renderQuestion(s, t);
      case 'sum': return renderSum(s, t);
      case 'mindmap': return renderMindMap(s, t);
      case 'endcard': return renderEndCard(s, t);
      default: return renderHero(s, t);
    }
  }

  root.B01Shared = { renderSegment };
})(window);
