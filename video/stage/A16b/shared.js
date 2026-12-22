/* CAIIB BFM A16b — Shared Story-to-Chalkboard Stage Engine */
(function () {
  'use strict';

  const DURATION = 1272.684;
  const ENDSCREEN_START = 1252.6; // <= DURATION - 20.0 (1252.684)

  window.A16b_SCENES = [];

  function findHold(t) {
    const holds = window.A16b_HOLDS || [];
    for (let i = 0; i < holds.length; i++) {
      const h = holds[i];
      if (h.dur < 3.0) continue;
      if (t >= h.start && t <= h.start + h.dur) return h;
    }
    return null;
  }

  let _phaseSchedule = null;
  function buildPhaseSchedule() {
    const sb = (window.A16b_SENT_BEATS || []).slice().sort((a, b) => a - b);
    const holds = (window.A16b_HOLDS || []).filter(h => h.dur >= 3.0).slice().sort((a, b) => a.start - b.start);
    const caps = (window.A16b_CAPTIONS || []).map(c => c.s).sort((a, b) => a - b);

    const isInsideHold = (x) => {
      for (let i = 0; i < holds.length; i++) {
        if (x >= holds[i].start && x <= holds[i].start + holds[i].dur) return true;
      }
      return false;
    };

    const base = [];
    for (let i = 0; i < sb.length; i++) {
      if (sb[i] < ENDSCREEN_START && !isInsideHold(sb[i])) base.push(sb[i]);
    }
    for (let i = 0; i < holds.length; i++) {
      const he = holds[i].start + holds[i].dur;
      const after = he + 0.12;
      if (after >= ENDSCREEN_START || isInsideHold(after)) continue;
      let hasNearSb = false;
      for (let j = 0; j < base.length; j++) {
        if (base[j] >= he && base[j] <= he + 2.0) { hasNearSb = true; break; }
      }
      if (!hasNearSb) base.push(after);
    }
    base.sort((a, b) => a - b);

    const allTimes = [];
    const pts = [0.0].concat(base).concat([ENDSCREEN_START]);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (i > 0) allTimes.push(a);
      const span = b - a;
      if (span > 4.2) {
        const n = Math.ceil(span / 4.0);
        const step = span / n;
        for (let k = 1; k < n; k++) {
          let target = a + step * k;
          let best = target;
          let bestDist = 0.6;
          for (let c = 0; c < caps.length; c++) {
            const d = Math.abs(caps[c] - target);
            if (d < bestDist && caps[c] > a + 1.2 && caps[c] < b - 1.2) {
              bestDist = d;
              best = caps[c];
            }
          }
          if (!isInsideHold(best)) allTimes.push(best);
        }
      }
    }
    allTimes.sort((a, b) => a - b);

    const sched = [];
    let curPhase = 0;
    let lastT = -1;
    for (let i = 0; i < allTimes.length; i++) {
      const bt = allTimes[i];
      if (lastT >= 0 && bt - lastT < 0.01) continue;
      let holdBetween = false;
      for (let h = 0; h < holds.length; h++) {
        const hs = holds[h].start;
        if (hs >= lastT && hs < bt) { holdBetween = true; break; }
      }
      if (holdBetween) curPhase = 0;
      curPhase = (curPhase + 1) % 3;
      sched.push({ t: bt, phase: curPhase });
      lastT = bt;
    }
    return sched;
  }

  function getPhaseAt(t, inHold) {
    if (inHold) return 0;
    if (!_phaseSchedule) _phaseSchedule = buildPhaseSchedule();
    const s = _phaseSchedule;
    let lo = 0, hi = s.length - 1, ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (s[mid].t <= t) { ans = s[mid].phase; lo = mid + 1; }
      else hi = mid - 1;
    }
    return ans;
  }

  function findCaption(t) {
    const caps = window.A16b_CAPTIONS || [];
    let lo = 0, hi = caps.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const c = caps[mid];
      if (t < c.s) hi = mid - 1;
      else if (t > c.e + 0.12) lo = mid + 1;
      else return c.t;
    }
    return '';
  }

  /* Helper: Card HTML */
  function card(label, val, opts) {
    const o = opts || {};
    const cls = ['card-box'];
    if (o.size) cls.push(o.size);
    if (o.hi) cls.push('hi-' + o.hi);
    if (o.extra) cls.push(o.extra);
    const valCls = ['c-val'];
    if (o.valColor) valCls.push(o.valColor);
    if (o.big) valCls.push('big');
    const subHtml = o.sub ? `<div class="c-sub">${o.sub}</div>` : '';
    return `<div class="${cls.join(' ')}" data-card="1">` +
      `<div class="c-lbl">${label}</div>` +
      `<div class="${valCls.join(' ')}">${val}</div>` +
      subHtml +
      `</div>`;
  }

  /* Story SVG 1: Forex Counter (3-box flow, contextual labels) */
  function svgForexCounter(stageIdx, midVal, rightVal, opts) {
    const o = opts || {};
    const mVal = midVal || 'LRS';
    const rVal = rightVal || 'USA';
    const lTop = o.lTop || 'Coimbatore';
    const lMid = o.lMid || 'Lakshmi';
    const lBot = o.lBot || 'Resident';
    const mTop = o.mTop || 'Counter';
    const mBot = o.mBot || 'AD Bank';
    const rMid = o.rMid || 'ODI · Loan';
    const rBot = o.rBot || 'Allowed?';
    const b1Fill = stageIdx === 0 ? '#173347' : '#18252b';
    const b1Strk = stageIdx === 0 ? '#78bce8' : '#2e424c';
    const b2Fill = stageIdx === 1 ? '#3b2d17' : (stageIdx === 3 ? '#173a2c' : '#18252b');
    const b2Strk = stageIdx === 1 ? '#e8b05c' : (stageIdx === 3 ? '#62c79b' : '#2e424c');
    const b3Fill = stageIdx >= 2 ? '#173a2c' : '#18252b';
    const b3Strk = stageIdx >= 2 ? '#62c79b' : '#2e424c';
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="20" y="48" width="320" height="274" rx="22" fill="${b1Fill}" stroke="${b1Strk}" stroke-width="4"/>
      <text x="180" y="132" text-anchor="middle" fill="#78bce8" font-family="DM Sans" font-size="34" font-weight="700">${lTop}</text>
      <text x="180" y="210" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${lMid}</text>
      <text x="180" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${lBot}</text>

      <line x1="348" y1="185" x2="422" y2="185" stroke="#e8b05c" stroke-width="6"/>
      <polygon points="428,185 410,173 410,197" fill="#e8b05c"/>

      <rect x="430" y="48" width="320" height="274" rx="22" fill="${b2Fill}" stroke="${b2Strk}" stroke-width="4"/>
      <text x="590" y="132" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="34" font-weight="700">${mTop}</text>
      <text x="590" y="210" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="44" font-weight="700">${mVal}</text>
      <text x="590" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${mBot}</text>

      <line x1="758" y1="185" x2="832" y2="185" stroke="#62c79b" stroke-width="6"/>
      <polygon points="838,185 820,173 820,197" fill="#62c79b"/>

      <rect x="840" y="48" width="320" height="274" rx="22" fill="${b3Fill}" stroke="${b3Strk}" stroke-width="4"/>
      <text x="1000" y="132" text-anchor="middle" fill="#62c79b" font-family="DM Sans" font-size="34" font-weight="700">${rVal}</text>
      <text x="1000" y="210" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">${rMid}</text>
      <text x="1000" y="274" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="32" font-weight="700">${rBot}</text>
    </svg></div>`;
  }

  /* Story SVG 2: FEMA Gate (Two Lanes: Current vs Capital) */
  function svgFemaGate(activeSide, lMid, lBot, rMid, rBot) {
    lMid = lMid || 'Sec 5';
    lBot = lBot || 'Trade & Services';
    rMid = rMid || 'Sec 6';
    rBot = rBot || 'Assets Abroad';
    const lAct = activeSide === 'left' || activeSide === 'both' || activeSide === 0;
    const rAct = activeSide === 'right' || activeSide === 'both' || activeSide === 1;
    const lFill = lAct ? '#173a2c' : '#18252b';
    const lStrk = lAct ? '#62c79b' : '#2e424c';
    const rFill = rAct ? '#3b2d17' : '#18252b';
    const rStrk = rAct ? '#e8b05c' : '#2e424c';
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="440" y="10" width="300" height="62" rx="16" fill="#173347" stroke="#78bce8" stroke-width="4"/>
      <text x="590" y="54" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="34" font-weight="700">FEMA</text>
      <line x1="490" y1="72" x2="290" y2="108" stroke="#62c79b" stroke-width="5"/>
      <line x1="690" y1="72" x2="890" y2="108" stroke="#e8b05c" stroke-width="5"/>

      <rect x="30" y="108" width="520" height="242" rx="22" fill="${lFill}" stroke="${lStrk}" stroke-width="4"/>
      <text x="290" y="168" text-anchor="middle" fill="#62c79b" font-family="DM Sans" font-size="36" font-weight="700">Current</text>
      <text x="290" y="240" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${lMid}</text>
      <text x="290" y="308" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${lBot}</text>

      <rect x="630" y="108" width="520" height="242" rx="22" fill="${rFill}" stroke="${rStrk}" stroke-width="4"/>
      <text x="890" y="168" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="36" font-weight="700">Capital</text>
      <text x="890" y="240" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${rMid}</text>
      <text x="890" y="308" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${rBot}</text>
    </svg></div>`;
  }

  /* Story SVG 3: LRS Jar (USD 250,000 per FY) */
  function svgLrsJar(fillPct, labelTop, labelMid, labelBot, accent) {
    const col = accent || '#e8b05c';
    labelTop = labelTop || '$250k';
    labelMid = labelMid || 'LRS Jar';
    labelBot = labelBot || '';
    const pct = Math.max(0, Math.min(1, fillPct));
    const fillH = Math.round(pct * 220);
    const fillY = 310 - fillH;
    const fillBg = col === '#e67a68' ? '#5c2a22' : (col === '#62c79b' ? '#1c4d3a' : '#4a381b');
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="130" y="42" width="180" height="30" rx="10" fill="#23333c" stroke="#78bce8" stroke-width="4"/>
      <rect x="80" y="72" width="280" height="256" rx="28" fill="#18252b" stroke="${col}" stroke-width="5"/>
      ${fillH > 0 ? `<rect x="92" y="${fillY}" width="256" height="${fillH + 6}" rx="18" fill="${fillBg}"/>` : ''}
      <text x="220" y="214" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="42" font-weight="700">${labelTop}</text>

      <rect x="430" y="54" width="710" height="264" rx="24" fill="#18252b" stroke="${col}" stroke-width="4"/>
      <text x="785" y="138" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="36" font-weight="700">${labelMid}</text>
      <text x="785" y="226" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="44" font-weight="700">${labelBot}</text>
    </svg></div>`;
  }

  /* Story SVG 4: TCS Tax Meter (starts past ₹10L) */
  function svgTaxMeter(pct, meterLabel, rightTop, rightVal, rightSub, col) {
    const c = col || '#e8b05c';
    const barW = Math.round(Math.max(0, Math.min(1, pct)) * 460);
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="48" width="540" height="274" rx="24" fill="#18252b" stroke="#2e424c" stroke-width="4"/>
      <text x="300" y="114" text-anchor="middle" fill="#78bce8" font-family="DM Sans" font-size="34" font-weight="700">TCS</text>
      <rect x="70" y="164" width="460" height="48" rx="14" fill="#111a20" stroke="#4a616d" stroke-width="3"/>
      ${barW > 0 ? `<rect x="74" y="168" width="${Math.max(24, barW - 8)}" height="40" rx="10" fill="${c}"/>` : ''}
      <line x1="300" y1="146" x2="300" y2="230" stroke="#f4f0e6" stroke-width="4"/>
      <text x="300" y="280" text-anchor="middle" fill="${c}" font-family="DM Sans" font-size="34" font-weight="700">${meterLabel}</text>

      <rect x="610" y="48" width="540" height="274" rx="24" fill="#18252b" stroke="${c}" stroke-width="4"/>
      <text x="880" y="122" text-anchor="middle" fill="${c}" font-family="DM Sans" font-size="34" font-weight="700">${rightTop}</text>
      <text x="880" y="206" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="46" font-weight="700">${rightVal}</text>
      <text x="880" y="280" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${rightSub}</text>
    </svg></div>`;
  }

  /* Story SVG 5: Two-Panel Contrast */
  function svgTwoPanel(side, lTop, lVal, lSub, rTop, rVal, rSub, lCol, rCol) {
    const lc = lCol || '#e67a68';
    const rc = rCol || '#62c79b';
    const lFill = side === 'left' ? '#3f201b' : (side === 'both' ? '#173347' : '#18252b');
    const lStroke = side === 'left' ? lc : (side === 'both' ? '#78bce8' : '#2e424c');
    const rFill = side === 'right' ? '#173a2c' : (side === 'both' ? '#3b2d17' : '#18252b');
    const rStroke = side === 'right' ? rc : (side === 'both' ? '#e8b05c' : '#2e424c');
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="36" width="520" height="296" rx="24" fill="${lFill}" stroke="${lStroke}" stroke-width="4"/>
      <text x="290" y="106" text-anchor="middle" fill="${lc}" font-family="DM Sans" font-size="34" font-weight="700">${lTop}</text>
      <text x="290" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="44" font-weight="700">${lVal}</text>
      <text x="290" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${lSub}</text>

      <rect x="630" y="36" width="520" height="296" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      <text x="890" y="106" text-anchor="middle" fill="${rc}" font-family="DM Sans" font-size="34" font-weight="700">${rTop}</text>
      <text x="890" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="44" font-weight="700">${rVal}</text>
      <text x="890" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${rSub}</text>
    </svg></div>`;
  }

  /* Story SVG 6: Three-Node Row */
  function svgThreeParty(a, b, c, val1, val2) {
    let nodes, activeIdx;
    if (Array.isArray(a)) {
      nodes = a;
      activeIdx = typeof b === 'number' ? b : 3;
    } else {
      nodes = [
        { top: 'From',  mid: a || '', bot: val1 || '', color: '#78bce8', bg: '#173347' },
        { top: 'Via',   mid: b || '', bot: '→',        color: '#e8b05c', bg: '#3b2d17' },
        { top: 'To',    mid: c || '', bot: val2 || '', color: '#62c79b', bg: '#173a2c' }
      ];
      activeIdx = 3;
    }
    const xs = [20, 415, 810];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const n = nodes[i] || {};
      const act = i === activeIdx || activeIdx === 3;
      const col = n.color || '#e8b05c';
      const fill = act ? (n.bg || '#3b2d17') : '#18252b';
      const stroke = act ? col : '#2e424c';
      const x = xs[i];
      out += `<rect x="${x}" y="44" width="350" height="282" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 175}" y="114" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="34" font-weight="700">${n.top || ''}</text>`;
      out += `<text x="${x + 175}" y="196" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${n.mid || ''}</text>`;
      out += `<text x="${x + 175}" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${n.bot || ''}</text>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Story SVG 7: 4-Node Grid Map */
  function svgFourNodes(labels, activeIdx) {
    const palette = [
      { col: '#78bce8', bg: '#173347' },
      { col: '#e8b05c', bg: '#3b2d17' },
      { col: '#62c79b', bg: '#173a2c' },
      { col: '#e67a68', bg: '#3f201b' }
    ];
    const arr = Array.isArray(labels) ? labels : ['FEMA', 'Capital', 'Reporting', 'Travel'];
    const hi = typeof activeIdx === 'number' ? activeIdx : 3;
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    const coords = [[24, 18], [604, 18], [24, 194], [604, 194]];
    for (let i = 0; i < 4; i++) {
      const lbl = arr[i] || '';
      const isQ = lbl.includes('?');
      const shown = i <= hi;
      const pal = isQ ? { col: '#e8b05c', bg: '#3b2d17' } : palette[i];
      const x = coords[i][0], y = coords[i][1];
      const fill = shown ? pal.bg : '#18252b';
      const stroke = shown ? pal.col : '#2e424c';
      out += `<rect x="${x}" y="${y}" width="552" height="156" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 276}" y="${y + 56}" text-anchor="middle" fill="${shown ? pal.col : '#8d99a6'}" font-family="DM Sans" font-size="34" font-weight="700">Part ${i + 1}</text>`;
      out += `<text x="${x + 276}" y="${y + 118}" text-anchor="middle" fill="${shown ? '#f4f0e6' : '#8d99a6'}" font-family="DM Sans" font-size="40" font-weight="700">${lbl}</text>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Helper: Chalkboard Formula + Result Layout */
  function calcScene(title, exprLines, activeLine, displayVal, resultColor) {
    const col = resultColor || 'amber';
    let rows = '';
    for (let i = 0; i < exprLines.length; i++) {
      const isAct = i === activeLine;
      const hi = isAct ? (i === exprLines.length - 1 ? col : 'sky') : '';
      rows += `<div class="card-box compact ${hi ? 'hi-' + hi : ''}" data-card="1" style="min-height:108px;padding:14px 22px;">` +
        `<div class="c-lbl">${exprLines[i][0]}</div>` +
        `<div class="c-val ${isAct ? (i === exprLines.length - 1 ? col : 'sky') : ''}" style="font-size:38px;margin-top:4px;">${exprLines[i][1]}</div>` +
        `</div>`;
    }
    const dispBg = activeLine >= exprLines.length - 1 ? ('hi-' + col) : 'hi-active';
    return `<div style="width:100%;display:grid;grid-template-columns:1.35fr 0.65fr;gap:24px;align-items:stretch;">` +
      `<div style="display:flex;flex-direction:column;gap:14px;justify-content:center;">${rows}</div>` +
      `<div class="card-box tall ${dispBg}" data-card="1" style="justify-content:center;align-items:center;text-align:center;gap:18px;">` +
        `<div class="c-lbl">${title}</div>` +
        `<div class="c-val big ${col}" style="font-size:44px;">${displayVal}</div>` +
      `</div>` +
      `</div>`;
  }

  /* Helper: OfficerOS End Card (strictly inside x: 300..980, y: 120..360) */
  function renderEndCard(glow) {
    return `<div class="endscreen-safe${glow ? ' glow' : ''}">
      <svg data-icon="1" viewBox="0 0 80 80" width="60" height="60">
        <path d="M40 6 L68 18 L68 42 C68 58 55 70 40 75 C25 70 12 58 12 42 L12 18 Z" fill="${glow ? '#3b2d17' : '#173347'}" stroke="#e8b05c" stroke-width="4"/>
        <path d="M27 41 L36 50 L54 30" fill="none" stroke="#62c79b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="end-title">See you in the next class</div>
      <div class="end-brand">OfficerOS</div>
    </div>`;
  }

  window.A16b_UI = {
    card, svgForexCounter, svgFemaGate, svgLrsJar, svgTaxMeter,
    svgTwoPanel, svgThreeParty, svgFourNodes, calcScene
  };

  window.renderAt = function renderAt(t) {
    const band1 = document.getElementById('band1');
    const band2 = document.getElementById('band2');
    const band3 = document.getElementById('band3');
    const band4 = document.getElementById('band4');
    const capPill = document.getElementById('cap-pill');
    const chapEl = document.getElementById('chap-title');
    const kickerEl = document.getElementById('kicker');
    const holdPill = document.getElementById('hold-pill');
    const holdText = document.getElementById('hold-text');
    const holdRing = document.getElementById('hold-ring-prog');
    const stepDots = document.getElementById('step-dots');

    const cap = findCaption(t);
    if (cap) {
      capPill.textContent = cap;
      capPill.classList.remove('empty');
    } else {
      capPill.textContent = '';
      capPill.classList.add('empty');
    }

    // Last ~20s: strictly inside .endscreen-safe (x: 300..980, y: 120..360)
    if (t >= ENDSCREEN_START) {
      band1.style.display = 'none';
      band2.style.display = 'none';
      band4.style.display = 'none';
      band3.removeAttribute('data-phase');
      if (t < 1255.30) {
        band3.innerHTML = `<div class="endscreen-safe glow">
          <div class="end-brand" style="color:#e8b05c;">HOMEWORK · USED</div>
          <div class="end-title" style="font-size:56px;">$60k + $40k + $50k</div>
        </div>`;
        return;
      }
      if (t < 1257.95) {
        band3.innerHTML = `<div class="endscreen-safe glow" style="border-color:#62c79b;background:#173a2c;">
          <div class="end-brand" style="color:#62c79b;">HOW MUCH IS LEFT?</div>
          <div class="end-title" style="font-size:56px;">$250k − $150k = ?</div>
        </div>`;
        return;
      }
      const glow = (t >= 1260.5 && t < 1263.1) || (t >= 1265.3 && t < 1269.0);
      band3.innerHTML = renderEndCard(glow);
      return;
    }

    band1.style.display = 'flex';
    band2.style.display = 'flex';
    band4.style.display = 'flex';

    const scenes = window.A16b_SCENES;
    let sc = scenes[0];
    for (let i = 0; i < scenes.length; i++) {
      if (t >= scenes[i].start && t < scenes[i].end) {
        sc = scenes[i];
        break;
      }
      if (t >= scenes[i].start) sc = scenes[i];
    }

    const hold = findHold(t);
    const inHold = Boolean(hold);
    const effT = inHold ? hold.start : t;
    const beats = sc.beats || [];
    let subIdx = 0;
    for (let i = 0; i < beats.length; i++) {
      if (effT >= beats[i]) subIdx = i + 1;
    }

    const phase = getPhaseAt(t, inHold);
    band3.setAttribute('data-phase', String(phase));

    chapEl.textContent = sc.chapter || 'ODI & Travel';

    const res = sc.render(effT, subIdx, inHold);
    kickerEl.textContent = res.kicker || sc.kicker || '';
    kickerEl.className = 'kicker' + (res.kickerColor ? ' ' + res.kickerColor : '');

    if (inHold) {
      holdPill.classList.add('active');
      stepDots.style.display = 'none';
      const rem = Math.max(0, (hold.start + hold.dur) - t);
      const frac = Math.max(0, Math.min(1, rem / hold.dur));
      const circum = 2 * Math.PI * 16;
      holdRing.setAttribute('stroke-dasharray', circum.toFixed(1));
      holdRing.setAttribute('stroke-dashoffset', (circum * (1 - frac)).toFixed(1));
      holdText.textContent = `YOUR CALL · ${Math.ceil(rem)}s`;
    } else {
      holdPill.classList.remove('active');
      stepDots.style.display = 'flex';
      const totalDots = Math.min(6, beats.length + 1);
      const activeDot = Math.min(totalDots - 1, subIdx);
      let dotsHtml = '';
      for (let d = 0; d < totalDots; d++) {
        dotsHtml += `<span class="step-dot${d <= activeDot ? ' on' : ''}"></span>`;
      }
      stepDots.innerHTML = dotsHtml;
    }

    band3.innerHTML = res.html;
    const stripCls = 'strip' + (res.stripHi ? ' hi-' + res.stripHi : '');
    if (res.strip) {
      band4.innerHTML = `<div class="${stripCls}">${res.strip}</div>`;
    } else {
      band4.innerHTML = '';
    }
  };
})();
