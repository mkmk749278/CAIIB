/* CAIIB BFM A19b — Shared Story-to-Chalkboard Stage Engine */
(function () {
  'use strict';

  const DURATION = 1496.431;
  const ENDSCREEN_START = 1476.5; // >= DURATION - 20.0 (1476.431)

  window.A19b_SCENES = [];

  function findHold(t) {
    const holds = window.A19b_HOLDS || [];
    for (let i = 0; i < holds.length; i++) {
      const h = holds[i];
      if (h.dur < 3.0) continue;
      if (t >= h.start && t <= h.start + h.dur) return h;
    }
    return null;
  }

  let _phaseSchedule = null;
  function buildPhaseSchedule() {
    const sb = (window.A19b_SENT_BEATS || []).slice().sort((a, b) => a - b);
    const holds = (window.A19b_HOLDS || []).filter(h => h.dur >= 3.0).slice().sort((a, b) => a.start - b.start);
    const caps = (window.A19b_CAPTIONS || []).map(c => c.s).sort((a, b) => a - b);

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
    const caps = window.A19b_CAPTIONS || [];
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

  /* Story SVG 1: Meridian Ventures (Singapore) -> Pune AD Bank -> Sahyadri Sensors */
  function svgMeridianFlow(stageIdx, rightTop, rightVal, rightSub) {
    const rTop = rightTop || 'Unlisted';
    const rVal = rightVal || '8% Equity';
    const rSub = rightSub || 'FDI / FPI?';
    const b1Fill = stageIdx === 0 ? '#173347' : '#18252b';
    const b1Strk = stageIdx === 0 ? '#78bce8' : '#2e424c';
    const b2Fill = stageIdx === 1 ? '#3b2d17' : '#18252b';
    const b2Strk = stageIdx === 1 ? '#e8b05c' : '#2e424c';
    const b3Fill = stageIdx === 2 ? '#3f201b' : (stageIdx === 3 ? '#173a2c' : '#18252b');
    const b3Strk = stageIdx === 2 ? '#e67a68' : (stageIdx === 3 ? '#62c79b' : '#2e424c');
    const arrowCol = stageIdx === 2 ? '#e67a68' : '#62c79b';
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="20" y="48" width="320" height="274" rx="22" fill="${b1Fill}" stroke="${b1Strk}" stroke-width="4"/>
      <g data-icon="1">
        <circle cx="180" cy="108" r="28" fill="none" stroke="#78bce8" stroke-width="4"/>
        <line x1="152" y1="108" x2="208" y2="108" stroke="#78bce8" stroke-width="3"/>
        <line x1="180" y1="80" x2="180" y2="136" stroke="#78bce8" stroke-width="3"/>
      </g>
      <text x="180" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">Singapore</text>
      <text x="180" y="268" text-anchor="middle" fill="#78bce8" font-family="DM Sans" font-size="34" font-weight="700">Meridian</text>

      <line x1="348" y1="185" x2="422" y2="185" stroke="#e8b05c" stroke-width="6"/>
      <polygon points="428,185 410,173 410,197" fill="#e8b05c"/>

      <rect x="430" y="48" width="320" height="274" rx="22" fill="${b2Fill}" stroke="${b2Strk}" stroke-width="4"/>
      <g data-icon="1">
        <polygon points="590,76 546,108 634,108" fill="none" stroke="#e8b05c" stroke-width="4"/>
        <rect x="556" y="108" width="68" height="32" fill="none" stroke="#e8b05c" stroke-width="4"/>
      </g>
      <text x="590" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">Pune</text>
      <text x="590" y="268" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="34" font-weight="700">Sahyadri</text>

      <line x1="758" y1="185" x2="832" y2="185" stroke="${arrowCol}" stroke-width="6"/>
      <polygon points="838,185 820,173 820,197" fill="${arrowCol}"/>

      <rect x="840" y="48" width="320" height="274" rx="22" fill="${b3Fill}" stroke="${b3Strk}" stroke-width="4"/>
      <text x="1000" y="132" text-anchor="middle" fill="${stageIdx === 3 ? '#62c79b' : '#e67a68'}" font-family="DM Sans" font-size="34" font-weight="700">${rTop}</text>
      <text x="1000" y="212" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">${rVal}</text>
      <text x="1000" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${rSub}</text>
    </svg></div>`;
  }

  /* Helper: Multi-line SVG text (splits on \n, floor 32px, zero overlap) */
  function svgText(x, y, fill, size, weight, str, lh) {
    if (!str) return '';
    const lines = String(str).split('\n');
    const fs = Math.max(size, 32);
    if (lines.length === 1) {
      return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-family="DM Sans" font-size="${fs}" font-weight="${weight}">${lines[0]}</text>`;
    }
    const step = lh || Math.max(fs + 10, 42);
    const y0 = y - ((lines.length - 1) * step) / 2;
    return lines.map((ln, idx) =>
      `<text x="${x}" y="${Math.round(y0 + idx * step)}" text-anchor="middle" fill="${fill}" font-family="DM Sans" font-size="${fs}" font-weight="${weight}">${ln}</text>`
    ).join('');
  }

  /* Story SVG 2: Two-Panel Contrast (supports 'plain' for spoiler-free pauses) */
  function svgTwoPanel(side, lTop, lVal, lSub, rTop, rVal, rSub, lCol, rCol) {
    const isPlain = side === 'plain';
    const lc = isPlain ? '#78bce8' : (lCol || '#e67a68');
    const rc = isPlain ? '#78bce8' : (rCol || '#62c79b');
    const lFill = isPlain ? '#18252b' : (side === 'left' ? '#3f201b' : (side === 'both' ? '#173347' : '#18252b'));
    const lStroke = isPlain ? '#4a616d' : (side === 'left' ? lc : (side === 'both' ? '#78bce8' : '#2e424c'));
    const rFill = isPlain ? '#18252b' : (side === 'right' ? '#173a2c' : (side === 'both' ? '#3b2d17' : '#18252b'));
    const rStroke = isPlain ? '#4a616d' : (side === 'right' ? rc : (side === 'both' ? '#e8b05c' : '#2e424c'));
    const lValFs = String(lVal || '').length > 14 ? 34 : 40;
    const rValFs = String(rVal || '').length > 14 ? 34 : 40;
    const lSubFs = String(lSub || '').length > 14 ? 32 : 34;
    const rSubFs = String(rSub || '').length > 14 ? 32 : 34;
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="36" width="520" height="296" rx="24" fill="${lFill}" stroke="${lStroke}" stroke-width="4"/>
      ${svgText(290, 106, lc, 34, 700, lTop)}
      ${svgText(290, lSub ? 196 : 220, '#f4f0e6', lValFs, 700, lVal)}
      ${svgText(290, 278, '#d7d0c2', lSubFs, 600, lSub)}

      <rect x="630" y="36" width="520" height="296" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      ${svgText(890, 106, rc, 34, 700, rTop)}
      ${svgText(890, rSub ? 196 : 220, '#f4f0e6', rValFs, 700, rVal)}
      ${svgText(890, 278, '#d7d0c2', rSubFs, 600, rSub)}
    </svg></div>`;
  }

  /* Story SVG 3: Three-Node Flow */
  function svgThreeParty(nodes, activeIdx, arrowDir) {
    const xs = [20, 430, 840];
    const dir = arrowDir || 'fwd';
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const n = nodes[i];
      const act = i === activeIdx || activeIdx === 3;
      const col = n.color || '#e8b05c';
      const fill = act ? (n.bg || '#3b2d17') : '#18252b';
      const stroke = act ? col : '#2e424c';
      const x = xs[i];
      const midFs = (String(n.mid || '').includes('\n') || String(n.mid || '').length > 10) ? 32 : 38;
      out += `<rect x="${x}" y="52" width="320" height="266" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += svgText(x + 160, 128, col, 34, 700, n.top);
      out += svgText(x + 160, 204, '#f4f0e6', midFs, 700, n.mid);
      out += svgText(x + 160, 274, '#d7d0c2', 32, 600, n.bot);
    }
    const a1Col = activeIdx >= 1 ? '#e8b05c' : '#4a616d';
    out += `<line x1="348" y1="185" x2="422" y2="185" stroke="${a1Col}" stroke-width="6"/>`;
    out += `<polygon points="428,185 410,173 410,197" fill="${a1Col}"/>`;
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

  /* Story SVG 4: 3-Shelf Grid */
  function svgShelf(items, activeIdx) {
    const xs = [20, 415, 810];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const s = items[i];
      const act = activeIdx === 3 || i === activeIdx;
      const fill = act ? s.bg : '#18252b';
      const stroke = act ? s.col : '#2e424c';
      const x = xs[i];
      const midFs = (String(s.mid || '').includes('\n') || String(s.mid || '').length > 10) ? 32 : 38;
      out += `<rect x="${x}" y="44" width="350" height="282" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += svgText(x + 175, 114, s.col, 34, 700, s.top);
      out += svgText(x + 175, 194, '#f4f0e6', midFs, 700, s.mid);
      out += svgText(x + 175, 276, '#d7d0c2', 32, 600, s.bot);
    }
    out += '</svg></div>';
    return out;
  }

  /* Story SVG 5: Four-Branch Map (Opening Toll Booths & Closing Recall Map) */
  function svgFourNodes(items, revealedCount) {
    const xs = [20, 310, 600, 890];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 4; i++) {
      const it = items[i];
      const shown = i < revealedCount;
      const x = xs[i];
      const fill = shown ? it.bg : '#18252b';
      const stroke = shown ? it.col : '#2e424c';
      const vStr = shown ? String(it.v) : '?';
      const vFs = (vStr.includes('\n') || vStr.length > 9) ? 32 : 34;
      out += `<rect x="${x}" y="52" width="270" height="266" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += svgText(x + 135, 126, shown ? it.col : '#8d99a6', 32, 700, it.n);
      out += svgText(x + 135, 224, '#f4f0e6', vFs, 700, vStr, 40);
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
        `<div class="c-val ${isAct ? (i === exprLines.length - 1 ? col : 'sky') : ''}" style="font-size:36px;margin-top:4px;">${exprLines[i][1]}</div>` +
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

  window.A19b_UI = { card, svgMeridianFlow, svgTwoPanel, svgThreeParty, svgShelf, svgFourNodes, calcScene };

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

    if (t >= ENDSCREEN_START) {
      band1.style.display = 'none';
      band2.style.display = 'none';
      band4.style.display = 'none';
      band3.removeAttribute('data-phase');
      const glow = (t >= 1480.5 && t < 1484.5) || (t >= 1488.5 && t < 1492.5);
      band3.innerHTML = renderEndCard(glow);
      return;
    }

    band1.style.display = 'flex';
    band2.style.display = 'flex';
    band4.style.display = 'flex';

    const scenes = window.A19b_SCENES;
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

    chapEl.textContent = sc.chapter || 'Foreign Investment';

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
