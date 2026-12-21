/* CAIIB BFM A12 — Shared Story-to-Chalkboard Stage Engine */
(function () {
  'use strict';

  const DURATION = 1578.72;
  const ENDSCREEN_START = DURATION - 20.0; // 1558.72

  window.A12_SCENES = [];

  function findHold(t) {
    const holds = window.A12_HOLDS || [];
    for (let i = 0; i < holds.length; i++) {
      const h = holds[i];
      if (t >= h.start && t <= h.start + h.dur) return h;
    }
    return null;
  }

  function sentBeatIndex(t) {
    const sb = window.A12_SENT_BEATS || [];
    let lo = 0, hi = sb.length - 1, ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (sb[mid] <= t) { ans = mid + 1; lo = mid + 1; }
      else hi = mid - 1;
    }
    return ans;
  }

  function findCaption(t) {
    const caps = window.A12_CAPTIONS || [];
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

  /* Helper: Card HTML (uses .c-lbl/.c-val/.c-sub so [class*="card"] only matches .card-box) */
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

  /* Helper: Story SVG — Export Route (Tiruppur -> Branch -> Hamburg) */
  function svgRoute(state) {
    const f0 = state === 0 ? '#3b2d17' : '#18252b';
    const s0 = state === 0 ? '#e8b05c' : '#2e424c';
    const f1 = state === 1 ? '#173a2c' : (state === 3 ? '#173347' : '#18252b');
    const s1 = state === 1 ? '#62c79b' : (state === 3 ? '#78bce8' : '#2e424c');
    const f2 = state === 2 ? '#3f201b' : (state === 3 ? '#3b2d17' : '#18252b');
    const s2 = state === 2 ? '#e67a68' : (state === 3 ? '#e8b05c' : '#2e424c');
    const arrow1 = state >= 1 ? '#62c79b' : '#4a616d';
    const arrow2 = state >= 2 ? '#e67a68' : '#4a616d';
    const badge2 = state >= 2 ? 'UNPAID' : '$100,000';
    const badge2Col = state >= 2 ? '#e67a68' : '#e8b05c';
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="20" y="55" width="320" height="250" rx="22" fill="${f0}" stroke="${s0}" stroke-width="4"/>
      <g data-icon="1">
        <path d="M135 125 L180 95 L225 125 L225 170 L135 170 Z" fill="none" stroke="#e8b05c" stroke-width="4"/>
        <rect x="166" y="138" width="28" height="32" fill="none" stroke="#e8b05c" stroke-width="3"/>
      </g>
      <text x="180" y="226" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="36" font-weight="700">Tiruppur</text>
      <text x="180" y="274" text-anchor="middle" fill="#e8b05c" font-family="DM Sans" font-size="34" font-weight="700">60d</text>

      <line x1="348" y1="180" x2="422" y2="180" stroke="${arrow1}" stroke-width="6"/>
      <polygon points="428,180 410,168 410,192" fill="${arrow1}"/>

      <rect x="430" y="55" width="320" height="250" rx="22" fill="${f1}" stroke="${s1}" stroke-width="4"/>
      <g data-icon="1">
        <polygon points="590,94 540,122 640,122" fill="none" stroke="#62c79b" stroke-width="4"/>
        <line x1="555" y1="126" x2="555" y2="168" stroke="#62c79b" stroke-width="4"/>
        <line x1="590" y1="126" x2="590" y2="168" stroke="#62c79b" stroke-width="4"/>
        <line x1="625" y1="126" x2="625" y2="168" stroke="#62c79b" stroke-width="4"/>
        <line x1="540" y1="170" x2="640" y2="170" stroke="#62c79b" stroke-width="4"/>
      </g>
      <text x="590" y="226" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="36" font-weight="700">Branch</text>
      <text x="590" y="274" text-anchor="middle" fill="#62c79b" font-family="DM Sans" font-size="34" font-weight="700">1 Mar</text>

      <line x1="758" y1="180" x2="832" y2="180" stroke="${arrow2}" stroke-width="6" ${state >= 2 ? 'stroke-dasharray="10 8"' : ''}/>
      <polygon points="838,180 820,168 820,192" fill="${arrow2}"/>

      <rect x="840" y="55" width="320" height="250" rx="22" fill="${f2}" stroke="${s2}" stroke-width="4"/>
      <g data-icon="1">
        <path d="M945 150 L1055 150 L1040 174 L960 174 Z" fill="none" stroke="${badge2Col}" stroke-width="4"/>
        <rect x="975" y="122" width="50" height="28" fill="none" stroke="${badge2Col}" stroke-width="3"/>
      </g>
      <text x="1000" y="226" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="36" font-weight="700">Hamburg</text>
      <text x="1000" y="274" text-anchor="middle" fill="${badge2Col}" font-family="DM Sans" font-size="34" font-weight="700">${badge2}</text>
    </svg></div>`;
  }

  /* Helper: Story SVG — Bank Counter (BUY vs SELL) */
  function svgCounter(side, leftVal, rightVal, subLeft, subRight) {
    const lFill = side === 'buy' ? '#173a2c' : (side === 'both' ? '#173347' : '#18252b');
    const lStroke = side === 'buy' ? '#62c79b' : (side === 'both' ? '#78bce8' : '#2e424c');
    const rFill = side === 'sell' ? '#3f201b' : (side === 'both' ? '#3b2d17' : '#18252b');
    const rStroke = side === 'sell' ? '#e67a68' : (side === 'both' ? '#e8b05c' : '#2e424c');
    return `<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">
      <rect x="30" y="36" width="520" height="296" rx="24" fill="${lFill}" stroke="${lStroke}" stroke-width="4"/>
      <text x="290" y="106" text-anchor="middle" fill="#62c79b" font-family="DM Sans" font-size="36" font-weight="700">BUY (−)</text>
      <text x="290" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="54" font-weight="700">${leftVal}</text>
      <text x="290" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${subLeft}</text>

      <rect x="630" y="36" width="520" height="296" rx="24" fill="${rFill}" stroke="${rStroke}" stroke-width="4"/>
      <text x="890" y="106" text-anchor="middle" fill="#e67a68" font-family="DM Sans" font-size="36" font-weight="700">SELL (+)</text>
      <text x="890" y="200" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="54" font-weight="700">${rightVal}</text>
      <text x="890" y="278" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="34" font-weight="600">${subRight}</text>
    </svg></div>`;
  }

  /* Helper: Story SVG — 3-Stop Timeline */
  function svgTimeline(stops, activeIdx) {
    const xs = [20, 415, 810];
    let out = '<div class="story-wrap"><svg viewBox="0 0 1180 370" width="1180" height="370">';
    out += `<line x1="190" y1="185" x2="990" y2="185" stroke="#3b5360" stroke-width="6"/>`;
    for (let i = 0; i < 3; i++) {
      const st = stops[i];
      const active = i === activeIdx;
      const col = st.color || '#e8b05c';
      const fill = active ? (st.bg || '#3b2d17') : '#18252b';
      const stroke = active ? col : '#2e424c';
      const x = xs[i];
      out += `<rect x="${x}" y="48" width="350" height="274" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
      out += `<text x="${x + 175}" y="114" text-anchor="middle" fill="${col}" font-family="DM Sans" font-size="34" font-weight="700">${st.top}</text>`;
      out += `<text x="${x + 175}" y="196" text-anchor="middle" fill="#f4f0e6" font-family="DM Sans" font-size="46" font-weight="700">${st.mid}</text>`;
      out += `<text x="${x + 175}" y="270" text-anchor="middle" fill="#d7d0c2" font-family="DM Sans" font-size="32" font-weight="600">${st.bot}</text>`;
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

  window.A12_UI = { card, svgRoute, svgCounter, svgTimeline, calcScene };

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

    // Last 20s: OfficerOS End Card (strictly inside x: 300..980, y: 120..360)
    if (t >= ENDSCREEN_START) {
      band1.style.display = 'none';
      band2.style.display = 'none';
      band4.style.display = 'none';
      band3.removeAttribute('data-phase');
      // Subtle glow toggle on the 2 closing sentences (1565.77 and 1568.8)
      const glow = (t >= 1562.7 && t < 1566.7) || (t >= 1570.7 && t < 1574.7);
      band3.innerHTML = renderEndCard(glow);
      return;
    }

    band1.style.display = 'flex';
    band2.style.display = 'flex';
    band4.style.display = 'flex';

    const scenes = window.A12_SCENES;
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
    const phase = inHold ? 0 : (sentBeatIndex(t) % 2);
    band3.setAttribute('data-phase', String(phase));

    chapEl.textContent = sc.chapter || 'Export Bills';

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
