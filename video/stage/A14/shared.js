/* CAIIB BFM A14 — Shared Story-to-Chalkboard Stage Engine */
(function () {
  'use strict';

  const DURATION = 1298.3;
  const ENDSCREEN_START = 1278.5; // >= DURATION - 20.0 (1278.3)

  window.A14_SCENES = [];

  function findHold(t) {
    const holds = window.A14_HOLDS || [];
    for (let i = 0; i < holds.length; i++) {
      const h = holds[i];
      if (t >= h.start && t <= h.start + h.dur) return h;
    }
    return null;
  }

  let _phaseSchedule = null;
  function buildPhaseSchedule() {
    const sb = (window.A14_SENT_BEATS || []).slice().sort((a, b) => a - b);
    const holds = (window.A14_HOLDS || []).slice().sort((a, b) => a.start - b.start);
    const caps = (window.A14_CAPTIONS || []).map(c => c.s).sort((a, b) => a - b);

    const isInsideHold = (x) => {
      for (let i = 0; i < holds.length; i++) {
        if (x >= holds[i].start && x <= holds[i].start + holds[i].dur) return true;
      }
      return false;
    };

    // Start with ALL sentence beats (never drop any sentence beat!)
    const base = [];
    for (let i = 0; i < sb.length; i++) {
      if (sb[i] < ENDSCREEN_START && !isInsideHold(sb[i])) base.push(sb[i]);
    }
    // Only add a post-hold resume beat if no sentence beat occurs within 2.0s after the hold ends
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

    // Subdivide any non-hold gap > 4.2s into <= 4.0s intervals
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
          // Snap to a nearby caption start within +-0.6s if available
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

    // Build chronological schedule with guaranteed phase alternation across holds
    const sched = [];
    let curPhase = 0;
    let lastT = -1;
    for (let i = 0; i < allTimes.length; i++) {
      const bt = allTimes[i];
      if (lastT >= 0 && bt - lastT < 0.01) continue;
      // Check if a hold occurred between lastT and bt -> during hold phase was 0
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
    const caps = window.A14_CAPTIONS || [];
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

  /* Helper: Story SVG — Two Exporters (Tiruppur Shirts vs Coimbatore Machine) */
  function svgTwoExporters(state, leftBot, rightBot) {
    const lBot = leftBot || '20 buyers · 90d';
    const rBot = rightBot || '$2M · 5 yrs';
    const lFill = state === 0 ? '#173347' : (state === 2 ? '#173a2c' : '#18252b');
    const lStroke = state === 0 ? '#78bce8' : (state === 2 ? '#62c79b' : '#2e424c');
    const rFill = state === 1 ? '#3b2d17' : (state === 2 ? '#3b2d17' : '#18252b');
    const rStroke = state === 1 ? '#e8b05c' : (state === 2 ? '#e8b05c' : '#2e424c');
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="34" width="520" height="302" rx="24" fill="${lFill}" stroke="${lStroke}" stroke-width="4"/>
      <g data-icon="1">
        <path d="M255 82 L272 72 L308 72 L325 82 L338 106 L318 118 L314 108 L314 146 L266 146 L266 108 L262 118 L242 106 Z"
              fill="none" stroke="#78bce8" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <text x="290" y="210" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">Tiruppur</text>
      <text x="290" y="274" text-anchor="middle" fill="#78bce8" font-family="DM Sans" font-size="36" font-weight="700">${lBot}</text>

      <rect x="630" y="34" width="520" height="302" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      <g data-icon="1">
        <circle cx="890" cy="110" r="28" fill="none" stroke="#e8b05c" stroke-width="4"/>
        <circle cx="890" cy="110" r="10" fill="none" stroke="#e8b05c" stroke-width="4"/>
        <line x1="890" y1="72" x2="890" y2="82" stroke="#e8b05c" stroke-width="5"/>
        <line x1="890" y1="138" x2="890" y2="148" stroke="#e8b05c" stroke-width="5"/>
        <line x1="852" y1="110" x2="862" y2="110" stroke="#e8b05c" stroke-width="5"/>
        <line x1="918" y1="110" x2="928" y2="110" stroke="#e8b05c" stroke-width="5"/>
      </g>
      <text x="890" y="210" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">Coimbatore</text>
      <text x="890" y="274" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="36" font-weight="700">${rBot}</text>
    </svg></div>`;
  }

  /* Helper: Story SVG — 3-Party Flow (Assignor -> Factor <- Debtor, or Avalised Notes) */
  function svgThreeParty(nodes, activeIdx, arrowDir) {
    const xs = [20, 430, 840];
    const dir = arrowDir || 'fwd'; // 'fwd' or 'in'
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const n = nodes[i];
      const act = i === activeIdx || activeIdx === 3;
      const col = n.color || '#e8b05c';
      const fill = act ? (n.bg || '#3b2d17') : '#18252b';
      const stroke = act ? col : '#2e424c';
      const x = xs[i];
      out += `<rect x="${x}" y="52" width="320" height="266" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 160}" y="128" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="34" font-weight="700">${n.top}</text>`;
      out += `<text x="${x + 160}" y="206" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${n.mid}</text>`;
      out += `<text x="${x + 160}" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${n.bot}</text>`;
    }
    // Arrow 1: box 0 -> box 1
    const a1Col = activeIdx >= 1 ? '#e8b05c' : '#4a616d';
    out += `<line x1="348" y1="185" x2="422" y2="185" stroke="${a1Col}" stroke-width="6"/>`;
    out += `<polygon points="428,185 410,173 410,197" fill="${a1Col}"/>`;
    // Arrow 2: box 1 <-> box 2
    const a2Col = activeIdx >= 2 ? '#62c79b' : '#4a616d';
    out += `<line x1="758" y1="185" x2="832" y2="185" stroke="${a2Col}" stroke-width="6"/>`;
    if (dir === 'in') {
      out += `<polygon points="752,185 770,173 770,197" fill="${a2Col}"/>`;
    } else {
      out += `<polygon points="838,185 820,173 820,197" fill="${a2Col}"/>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Helper: Story SVG — Two-Panel Contrast */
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
      <text x="290" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="48" font-weight="700">${lVal}</text>
      <text x="290" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${lSub}</text>

      <rect x="630" y="36" width="520" height="296" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      <text x="890" y="106" text-anchor="middle" fill="${rc}" font-family="DM Sans" font-size="34" font-weight="700">${rTop}</text>
      <text x="890" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="48" font-weight="700">${rVal}</text>
      <text x="890" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${rSub}</text>
    </svg></div>`;
  }

  /* Helper: Story SVG — 3-Stop Timeline */
  function svgTimeline(stops, activeIdx) {
    const xs = [20, 415, 810];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    out += `<line x1="190" y1="185" x2="990" y2="185" stroke="#3b5360" stroke-width="6"/>`;
    for (let i = 0; i < 3; i++) {
      const st = stops[i];
      const active = i === activeIdx || activeIdx === 3;
      const col = st.color || '#e8b05c';
      const fill = active ? (st.bg || '#3b2d17') : '#18252b';
      const stroke = active ? col : '#2e424c';
      const x = xs[i];
      out += `<rect x="${x}" y="48" width="350" height="274" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 175}" y="114" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="34" font-weight="700">${st.top}</text>`;
      out += `<text x="${x + 175}" y="196" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="44" font-weight="700">${st.mid}</text>`;
      out += `<text x="${x + 175}" y="270" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${st.bot}</text>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Helper: Story SVG — 5-Star DGFT Ladder */
  function svgStarLadder(activeIdx) {
    const ranks = [
      { s: '1★', v: '$3M', h: 120 },
      { s: '2★', v: '$15M', h: 160 },
      { s: '3★', v: '$50M', h: 200 },
      { s: '4★', v: '$200M', h: 245 },
      { s: '5★', v: '$800M', h: 290 }
    ];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 5; i++) {
      const r = ranks[i];
      const x = 35 + i * 228;
      const y = 340 - r.h;
      const act = i === activeIdx || activeIdx === 5;
      const fill = act ? '#3b2d17' : '#18252b';
      const stroke = act ? '#e8b05c' : '#2e424c';
      out += `<rect x="${x}" y="${y}" width="198" height="${r.h}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 99}" y="${y + 46}" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="34" font-weight="700">${r.s}</text>`;
      out += `<text x="${x + 99}" y="${y + 98}" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="36" font-weight="700">${r.v}</text>`;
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
        `<div class="c-val big ${col}" style="font-size:48px;">${displayVal}</div>` +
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

  window.A14_UI = { card, svgTwoExporters, svgThreeParty, svgTwoPanel, svgTimeline, svgStarLadder, calcScene };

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

    // Last ~20s: OfficerOS End Card (strictly inside x: 300..980, y: 120..360)
    // Toggle glow every 4.0s across [1278.5, 1298.3] to prevent freezedetect (>= 6s)
    if (t >= ENDSCREEN_START) {
      band1.style.display = 'none';
      band2.style.display = 'none';
      band4.style.display = 'none';
      band3.removeAttribute('data-phase');
      const glow = (t >= 1282.5 && t < 1286.5) || (t >= 1290.5 && t < 1294.5);
      band3.innerHTML = renderEndCard(glow);
      return;
    }

    band1.style.display = 'flex';
    band2.style.display = 'flex';
    band4.style.display = 'flex';

    const scenes = window.A14_SCENES;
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

    // Sentence-beat visual phase (frozen at 0 during holds!)
    const phase = getPhaseAt(t, inHold);
    band3.setAttribute('data-phase', String(phase));

    chapEl.textContent = sc.chapter || 'Factoring';

    const res = sc.render(t, subIdx, inHold);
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
