// A08 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A08 = window.A08 || {};

window.A08.DURATION = 1398.447;
window.A08.ENDSCREEN_START = 1372.227;

window.A08.CHAPTERS = [
  { id: 1, tag: 'CH 1 · FOUR WAYS TO GET PAID',   start: 0.00,     end: 222.400 },
  { id: 2, tag: 'CH 2 · THE RELAY',               start: 222.400,  end: 511.600 },
  { id: 3, tag: 'CH 3 · HOW SHE GETS PAID',       start: 511.600,  end: 609.987 },
  { id: 4, tag: 'CH 4 · SPECIAL TYPES & CASE',    start: 609.987,  end: 1041.987 },
  { id: 5, tag: 'CH 5 · WHAT CAN GO WRONG',       start: 1041.987, end: 1140.927 },
  { id: 6, tag: 'CH 6 · EXAM ROUND & CLOSE',      start: 1140.927, end: 1398.447 },
];

window.A08.HOLDS = [
  { after: 'N004',  start: 37.400,   dur: 4.0 },
  { after: 'N009',  start: 75.600,   dur: 3.0 },
  { after: 'N015',  start: 198.340,  dur: 3.0 },
  { after: 'N016',  start: 209.360,  dur: 4.0 },
  { after: 'N018',  start: 224.030,  dur: 3.0 },
  { after: 'N024',  start: 288.480,  dur: 3.0 },
  { after: 'N025d', start: 331.330,  dur: 3.0 },
  { after: 'N030',  start: 399.730,  dur: 3.0 },
  { after: 'N033',  start: 477.310,  dur: 3.0 },
  { after: 'N034',  start: 485.040,  dur: 3.0 },
  { after: 'N035',  start: 496.680,  dur: 4.0 },
  { after: 'N037',  start: 516.480,  dur: 4.0 },
  { after: 'N041a', start: 589.760,  dur: 3.0 },
  { after: 'N041b', start: 599.450,  dur: 3.0 },
  { after: 'N042',  start: 617.247,  dur: 3.0 },
  { after: 'N042a', start: 629.117,  dur: 3.0 },
  { after: 'N043',  start: 655.247,  dur: 3.0 },
  { after: 'N045',  start: 702.477,  dur: 3.0 },
  { after: 'N046',  start: 719.557,  dur: 4.0 },
  { after: 'N049',  start: 779.887,  dur: 3.0 },
  { after: 'N052',  start: 828.677,  dur: 3.0 },
  { after: 'N053',  start: 836.077,  dur: 3.0 },
  { after: 'N054',  start: 844.997,  dur: 3.0 },
  { after: 'N055c', start: 896.027,  dur: 5.0 },
  { after: 'N055e', start: 929.447,  dur: 12.0 },
  { after: 'N055g', start: 964.687,  dur: 8.0 },
  { after: 'N055i', start: 988.867,  dur: 5.0 },
  { after: 'N055k', start: 1021.757, dur: 5.0 },
  { after: 'N056',  start: 1046.887, dur: 3.0 },
  { after: 'N060a', start: 1112.857, dur: 3.0 },
  { after: 'N061',  start: 1125.647, dur: 4.0 },
  { after: 'N062b', start: 1166.997, dur: 5.0 },
  { after: 'N062d', start: 1187.757, dur: 5.0 },
  { after: 'N062f', start: 1215.367, dur: 6.0 },
  { after: 'N062h', start: 1251.147, dur: 12.0 },
  { after: 'N062j', start: 1280.577, dur: 5.0 },
  { after: 'N062l', start: 1306.027, dur: 5.0 },
  { after: 'N066',  start: 1327.207, dur: 5.0 },
  { after: 'N066a', start: 1343.467, dur: 5.0 },
  { after: 'N067',  start: 1358.387, dur: 5.0 },
];

window.A08.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A08.easeOut = (x) => {
  const u = window.A08.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A08.tw = (t, t0, dur = 0.45) => window.A08.easeOut((t - t0) / Math.max(0.001, dur));
window.A08.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A08.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A08.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A08.tw(t, t0, fIn), window.A08.fadeOut(t, tEnd, fOut));

window.A08.camScale = (t, t0, tEnd, maxZoom = 1.028) => {
  const p = window.A08.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A08.draw = (p) => (1 - window.A08.clamp(p, 0, 1)).toFixed(4);

window.A08.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A08.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A08.calcHTML = (displayStr, activeKey = '') => {
  const keys = [
    ['7','8','9','÷'],
    ['4','5','6','×'],
    ['1','2','3','-'],
    ['0','.','=','+'],
  ];
  const ops = new Set(['÷','×','-','+','=']);
  const btns = keys.flat().map(k => {
    const cls = ['calc-key', ops.has(k) ? 'op' : '', k === activeKey ? 'active' : ''].filter(Boolean).join(' ');
    return `<div class="${cls}">${k}</div>`;
  }).join('');
  return `<div class="calc-shell">
    <div class="calc-lcd">${displayStr}</div>
    <div class="calc-grid">${btns}</div>
  </div>`;
};

window.A08.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A08.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A08.setDock([]);
  const cCls = tone === 'coral' ? 'c-coral' : 'c-sage';
  const hiCls = tone === 'coral' ? 'hi-coral' : 'hi-sage';
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
    <div class="card-box" style="width:940px;text-align:center;">
      <div class="keyline c-ivory">${q}</div>
    </div>
    ${ans ? `<div class="card-box ${hiCls}" style="width:940px;text-align:center;">
      <div class="hero ${cCls}">${a}</div>
    </div>` : `<div class="label c-slate">Your call</div>`}
  </div>`;
};

// Pure geometric 4-Rung Trade Payment Risk Ladder SVG (ZERO <text> elements -> 0 font/word issues)
window.A08.ladderSVG = (opts = {}) => {
  const { activeRung = 0, label = '', sub = '' } = opts;
  // Rung 1 = Advance (top, sage), Rung 2 = LC (amber), Rung 3 = Collection (slate/blue), Rung 4 = Open Account (coral)
  const rungs = [
    { n: 1, y: 24, col: '#62C79B' },
    { n: 2, y: 60, col: '#E8B05C' },
    { n: 3, y: 96, col: '#69B3E7' },
    { n: 4, y: 132, col: '#E67A68' },
  ];
  let bars = '';
  for (const r of rungs) {
    const hi = activeRung === r.n;
    const op = activeRung === 0 || hi ? '1' : '0.32';
    const sw = hi ? '12' : '7';
    bars += `<line x1="110" y1="${r.y}" x2="530" y2="${r.y}" stroke="${r.col}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;
    bars += `<circle cx="110" cy="${r.y}" r="${hi ? 11 : 7}" fill="${r.col}" opacity="${op}"/>`;
    bars += `<circle cx="530" cy="${r.y}" r="${hi ? 11 : 7}" fill="${r.col}" opacity="${op}"/>`;
  }
  return `<div class="card-box" style="width:1040px;padding:18px 28px;">
    ${label ? `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:24px;margin-bottom:8px;">
      <div class="keyline c-amber">${label}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="640" height="156" viewBox="0 0 640 156" style="display:block;margin:0 auto;">
      <line x1="110" y1="12" x2="110" y2="144" stroke="#475A6E" stroke-width="6" stroke-linecap="round"/>
      <line x1="530" y1="12" x2="530" y2="144" stroke="#475A6E" stroke-width="6" stroke-linecap="round"/>
      ${bars}
    </svg>
  </div>`;
};

// Pure geometric 4-Runner 3-Lane LC Relay SVG (ZERO <text> elements -> 0 font/word issues)
window.A08.relaySVG = (opts = {}) => {
  const {
    activeNode = 0,       // 1=Applicant, 2=Issuing, 3=Advising/Confirming, 4=Beneficiary
    confirmed = false,    // Adds sage promise ring on node 3
    lane = 0,             // 1=LC out (amber ->), 2=Docs back (blue <-), 3=Money out (sage ->)
    title = '',
    sub = ''
  } = opts;
  const xs = [110, 350, 610, 850];
  let nodes = '';
  for (let i = 0; i < 4; i++) {
    const n = i + 1;
    const hi = activeNode === n;
    const isIssuing = n === 2;
    const isConf = n === 3 && confirmed;
    const fill = hi ? '#E8B05C' : isConf ? '#62C79B' : isIssuing ? '#2D4152' : '#1E2A36';
    const stroke = (isIssuing || isConf) ? '#62C79B' : hi ? '#F5F0E6' : '#53687D';
    nodes += `<circle cx="${xs[i]}" cy="78" r="${hi ? 24 : 19}" fill="${fill}" stroke="${stroke}" stroke-width="${(isIssuing || isConf || hi) ? 5 : 3}"/>`;
    if (isIssuing || isConf) {
      nodes += `<circle cx="${xs[i]}" cy="78" r="30" fill="none" stroke="#62C79B" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    }
  }
  const lcLane = lane === 1
    ? `<line x1="138" y1="30" x2="822" y2="30" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
       <polygon points="834,30 814,20 814,40" fill="#E8B05C"/>`
    : `<line x1="138" y1="30" x2="822" y2="30" stroke="#2B3947" stroke-width="3" stroke-dasharray="8 8"/>`;
  const docLane = lane === 2
    ? `<line x1="822" y1="78" x2="138" y2="78" stroke="#69B3E7" stroke-width="6" stroke-linecap="round"/>
       <polygon points="126,78 146,68 146,88" fill="#69B3E7"/>`
    : `<line x1="138" y1="78" x2="822" y2="78" stroke="#36495C" stroke-width="4"/>`;
  const payLane = lane === 3
    ? `<line x1="138" y1="126" x2="822" y2="126" stroke="#62C79B" stroke-width="6" stroke-linecap="round"/>
       <polygon points="834,126 814,116 814,136" fill="#62C79B"/>`
    : `<line x1="138" y1="126" x2="822" y2="126" stroke="#2B3947" stroke-width="3" stroke-dasharray="8 8"/>`;

  return `<div class="card-box" style="width:1020px;padding:18px 24px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="960" height="152" viewBox="0 0 960 152" style="display:block;margin:0 auto;">
      ${lcLane}
      ${docLane}
      ${payLane}
      ${nodes}
    </svg>
  </div>`;
};

window.A08.activeHold = (t) => {
  const hs = window.A08.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A08.renderers = {};

window.A08.setHeader = (chIdx, t) => {
  const ch = window.A08.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A08.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A08.clamp((t / window.A08.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A08.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A08._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A08.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A08.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A08._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A08._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A08.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
  const rem = Math.max(1, Math.ceil(hold.start + hold.dur - t));
  const off = (1 - frac).toFixed(4);
  pillEl.style.display = 'flex';
  pillEl.innerHTML = `
    <svg width="40" height="40" viewBox="0 0 40 40" style="flex-shrink:0;">
      <circle cx="20" cy="20" r="15" fill="none" stroke="#2F3E4D" stroke-width="4.5"/>
      <circle cx="20" cy="20" r="15" fill="none" stroke="#E8B05C" stroke-width="4.5"
        stroke-linecap="round" transform="rotate(-90 20 20)"
        pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
    </svg>
    <span class="hold-label">YOUR CALL · ${rem}s</span>`;
};

window.A08.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A08.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A08.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A08_CAPTIONS || [];
  let active = '';
  for (let i = 0; i < caps.length; i++) {
    if (t >= caps[i].s && t <= caps[i].e + 0.08) {
      active = caps[i].t;
      break;
    }
  }
  if (!active) {
    el.textContent = '';
    el.style.display = 'none';
  } else {
    el.style.display = 'inline-block';
    el.textContent = active;
  }
};

window.A08.ambientBackdrop = (t) => {
  if (t >= window.A08.ENDSCREEN_START) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A08.clamp(Number(t) || 0, 0, window.A08.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A08.CHAPTERS.length; i++) {
    const c = window.A08.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A08.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A08.activeHold(ct);
  window.A08.setHeader(chIdx, ct);
  window.A08.setHoldRing(hold, ct);
  if (!hold) window.A08.setNote('', 0);
  window.A08.setDock([]);
  window.A08.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A08.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < window.A08.ENDSCREEN_START) {
      stage.insertAdjacentHTML('afterbegin', window.A08.ambientBackdrop(ct));
      if (Math.floor(ct / 4.0) % 2 === 1) {
        const cards = stage.querySelectorAll('.card-box');
        if (cards.length > 0) {
          const idx = Math.floor(ct / 8.0) % cards.length;
          cards[idx].classList.add('beat-alt');
        }
      }
    }
  }
};
