/* CAIIB BFM A19 — Shared Story-to-Chalkboard Stage Engine */
(function () {
  'use strict';

  const DURATION = 1430.087;
  const ENDSCREEN_START = 1410.1; // >= DURATION - 20.0 (1410.087)

  window.A19_SCENES = [];

  function findHold(t) {
    const holds = window.A19_HOLDS || [];
    for (let i = 0; i < holds.length; i++) {
      const h = holds[i];
      if (h.dur < 3.0) continue;
      if (t >= h.start && t <= h.start + h.dur) return h;
    }
    return null;
  }

  let _phaseSchedule = null;
  function buildPhaseSchedule() {
    const sb = (window.A19_SENT_BEATS || []).slice().sort((a, b) => a - b);
    const holds = (window.A19_HOLDS || []).filter(h => h.dur >= 3.0).slice().sort((a, b) => a.start - b.start);
    const caps = (window.A19_CAPTIONS || []).map(c => c.s).sort((a, b) => a - b);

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
    const caps = window.A19_CAPTIONS || [];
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

  /* Story SVG 1: Deccan Precision (Hyderabad) -> Overseas Bridge ($20M) -> Branch Question/Verdict */
  function svgBridgeStory(stageIdx, rightTop, rightVal, rightSub) {
    const rTop = rightTop || 'Two Questions';
    const rVal = rightVal || '$750M? SBLC?';
    const rSub = rightSub || '2026 Law';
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
        <rect x="148" y="88" width="64" height="44" fill="none" stroke="#78bce8" stroke-width="4"/>
        <polygon points="148,88 180,68 212,88" fill="none" stroke="#78bce8" stroke-width="4"/>
      </g>
      <text x="180" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">Deccan</text>
      <text x="180" y="268" text-anchor="middle" fill="#78bce8" font-family="DM Sans" font-size="34" font-weight="700">Hyderabad</text>

      <line x1="348" y1="185" x2="422" y2="185" stroke="#e8b05c" stroke-width="6"/>
      <polygon points="428,185 410,173 410,197" fill="#e8b05c"/>

      <rect x="430" y="48" width="320" height="274" rx="22" fill="${b2Fill}" stroke="${b2Strk}" stroke-width="4"/>
      <g data-icon="1">
        <path d="M530,126 Q590,74 650,126" fill="none" stroke="#e8b05c" stroke-width="4"/>
        <line x1="525" y1="126" x2="655" y2="126" stroke="#e8b05c" stroke-width="4"/>
      </g>
      <text x="590" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">$20M ECB</text>
      <text x="590" y="268" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="34" font-weight="700">New Plant</text>

      <line x1="758" y1="185" x2="832" y2="185" stroke="${arrowCol}" stroke-width="6"/>
      <polygon points="838,185 820,173 820,197" fill="${arrowCol}"/>

      <rect x="840" y="48" width="320" height="274" rx="22" fill="${b3Fill}" stroke="${b3Strk}" stroke-width="4"/>
      <text x="1000" y="132" text-anchor="middle" fill="${stageIdx === 3 ? '#62c79b' : '#e67a68'}" font-family="DM Sans" font-size="34" font-weight="700">${rTop}</text>
      <text x="1000" y="212" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">${rVal}</text>
      <text x="1000" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${rSub}</text>
    </svg></div>`;
  }

  /* Story SVG 2: Two-Panel Contrast (side: 'left' | 'right' | 'both' | 'neutral') */
  function svgTwoPanel(side, lTop, lVal, lSub, rTop, rVal, rSub, lCol, rCol) {
    const isNeutral = side === 'neutral';
    const lc = isNeutral ? '#e8b05c' : (lCol || '#e67a68');
    const rc = isNeutral ? '#e8b05c' : (rCol || '#62c79b');
    const lFill = isNeutral ? '#18252b' : (side === 'left' ? '#3f201b' : (side === 'both' ? '#173347' : '#18252b'));
    const lStroke = isNeutral ? '#4c6470' : (side === 'left' ? lc : (side === 'both' ? '#78bce8' : '#2e424c'));
    const rFill = isNeutral ? '#18252b' : (side === 'right' ? '#173a2c' : (side === 'both' ? '#3b2d17' : '#18252b'));
    const rStroke = isNeutral ? '#4c6470' : (side === 'right' ? rc : (side === 'both' ? '#e8b05c' : '#2e424c'));
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="36" width="520" height="296" rx="24" fill="${lFill}" stroke="${lStroke}" stroke-width="4"/>
      <text x="290" y="106" text-anchor="middle" fill="${lc}" font-family="DM Sans" font-size="34" font-weight="700">${lTop}</text>
      <text x="290" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${lVal}</text>
      <text x="290" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${lSub}</text>

      <rect x="630" y="36" width="520" height="296" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      <text x="890" y="106" text-anchor="middle" fill="${rc}" font-family="DM Sans" font-size="34" font-weight="700">${rTop}</text>
      <text x="890" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="40" font-weight="700">${rVal}</text>
      <text x="890" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${rSub}</text>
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
      out += `<rect x="${x}" y="52" width="320" height="266" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 160}" y="128" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="34" font-weight="700">${n.top}</text>`;
      out += `<text x="${x + 160}" y="206" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">${n.mid}</text>`;
      out += `<text x="${x + 160}" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${n.bot}</text>`;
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

  /* Story SVG 4: 3-Shelf Grid (activeIdx: -1 = all neutral for holds, 0..2 = one lit, 3 = all lit) */
  function svgShelf(items, activeIdx) {
    const xs = [20, 415, 810];
    const isNeutral = activeIdx === -1;
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const s = items[i];
      const act = !isNeutral && (activeIdx === 3 || i === activeIdx);
      const fill = isNeutral ? '#18252b' : (act ? s.bg : '#18252b');
      const stroke = isNeutral ? '#4c6470' : (act ? s.col : '#2e424c');
      const topCol = isNeutral ? '#e8b05c' : s.col;
      const x = xs[i];
      out += `<rect x="${x}" y="44" width="350" height="282" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 175}" y="114" text-anchor="middle" fill="${topCol}" font-family="DM Sans" font-size="34" font-weight="700">${s.top}</text>`;
      out += `<text x="${x + 175}" y="196" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="38" font-weight="700">${s.mid}</text>`;
      out += `<text x="${x + 175}" y="274" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${s.bot}</text>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Story SVG 5: 4-Option Board (verdictIdx: -1 = all identical neutral for holds; 0..3 = reveal wrong/target in coral) */
  function svgFourOptions(opts, verdictIdx) {
    const pos = [
      { x: 24,  y: 22 }, { x: 604, y: 22 },
      { x: 24,  y: 196 }, { x: 604, y: 196 }
    ];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 4; i++) {
      const o = opts[i];
      const p = pos[i];
      let fill = '#18252b', stroke = '#4c6470', lblCol = '#e8b05c';
      if (verdictIdx >= 0) {
        if (i === verdictIdx) {
          fill = '#3f201b'; stroke = '#e67a68'; lblCol = '#e67a68';
        } else {
          fill = '#173a2c'; stroke = '#62c79b'; lblCol = '#62c79b';
        }
      }
      out += `<rect x="${p.x}" y="${p.y}" width="552" height="152" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${p.x + 276}" y="${p.y + 62}" text-anchor="middle" fill="${lblCol}" font-family="DM Sans" font-size="32" font-weight="700">${o.top}</text>`;
      out += `<text x="${p.x + 276}" y="${p.y + 118}" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="36" font-weight="700">${o.val}</text>`;
    }
    out += '</svg></div>';
    return out;
  }

  /* Story SVG 6: Closing 3-Lane Recall Map */
  function svgThreeNodes(revealedCount) {
    const items = [
      { n: '1·ECB 2026', v: '$1B · 3y', col: '#78bce8', bg: '#173347' },
      { n: '2·DRs',      v: 'ADR·GDR·IDR', col: '#e8b05c', bg: '#3b2d17' },
      { n: '3·Bonds',    v: 'FCCB·Masala', col: '#62c79b', bg: '#173a2c' }
    ];
    const xs = [20, 415, 810];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    for (let i = 0; i < 3; i++) {
      const it = items[i];
      const shown = i < revealedCount;
      const x = xs[i];
      const fill = shown ? it.bg : '#18252b';
      const stroke = shown ? it.col : '#2e424c';
      out += `<rect x="${x}" y="52" width="350" height="266" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 175}" y="136" text-anchor="middle" fill="${shown ? it.col : '#8d99a6'}" font-family="DM Sans" font-size="34" font-weight="700">${it.n}</text>`;
      out += `<text x="${x + 175}" y="232" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="34" font-weight="700">${shown ? it.v : '?'}</text>`;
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

  /* Helper: End-Screen Safe Cards (strictly inside x: 320..960, y: 128..348) */
  function renderEndScreen(t) {
    if (t < 1412.2) {
      return `<div class="endscreen-safe">
        <div class="end-brand">Homework · LSF?</div>
        <div class="end-title">₹32 cr · 9 months</div>
      </div>`;
    }
    if (t < 1421.5) {
      const glow = t >= 1416.0;
      return `<div class="endscreen-safe${glow ? ' glow' : ''}">
        <div class="end-brand">Next Class · Equity Lane</div>
        <div class="end-title">FDI vs FPI</div>
      </div>`;
    }
    const glow = (t >= 1423.5 && t < 1427.5);
    return `<div class="endscreen-safe${glow ? ' glow' : ''}">
      <svg data-icon="1" viewBox="0 0 80 80" width="60" height="60">
        <path d="M40 6 L68 18 L68 42 C68 58 55 70 40 75 C25 70 12 58 12 42 L12 18 Z" fill="${glow ? '#3b2d17' : '#173347'}" stroke="#e8b05c" stroke-width="4"/>
        <path d="M27 41 L36 50 L54 30" fill="none" stroke="#62c79b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="end-title">See you in the next class</div>
      <div class="end-brand">OfficerOS</div>
    </div>`;
  }

  window.A19_UI = { card, svgBridgeStory, svgTwoPanel, svgThreeParty, svgShelf, svgFourOptions, svgThreeNodes, calcScene };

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
      band3.innerHTML = renderEndScreen(t);
      return;
    }

    band1.style.display = 'flex';
    band2.style.display = 'flex';
    band4.style.display = 'flex';

    const scenes = window.A19_SCENES;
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

    chapEl.textContent = sc.chapter || 'Borrowing from Abroad';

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
