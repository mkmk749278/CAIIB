// A07 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A07 = window.A07 || {};

window.A07.DURATION = 1220.834;
window.A07.CHAPTERS = [
  { id: 1, tag: 'CH 1 · THE CONTAINER & INCOTERMS', start: 0.00,    end: 266.20  },
  { id: 2, tag: 'CH 2 · ONE ROAD · ELEVEN RULES',   start: 266.20,  end: 625.814 },
  { id: 3, tag: 'CH 3 · INSURANCE · 110% & LC',     start: 625.814, end: 862.794 },
  { id: 4, tag: 'CH 4 · THREE QUICK CHECKS',        start: 862.794, end: 917.914 },
  { id: 5, tag: 'CH 5 · COIMBATORE CIP CASE',       start: 917.914, end: 1033.354 },
  { id: 6, tag: 'CH 6 · EXAM ROUND & ONE CARD',     start: 1033.354, end: 1220.834 },
];

window.A07.HOLDS = [
  {"after":"N06","start":98.73,"dur":5.0},
  {"after":"N31a","start":523.56,"dur":5.0},
  {"after":"N45","start":772.864,"dur":10.0},
  {"after":"N52","start":870.734,"dur":4.0},
  {"after":"N54","start":883.454,"dur":4.0},
  {"after":"N56","start":900.374,"dur":10.0},
  {"after":"N57b","start":944.944,"dur":8.0},
  {"after":"N57d","start":967.294,"dur":10.0},
  {"after":"N57f","start":995.834,"dur":4.0},
  {"after":"N57h","start":1017.004,"dur":5.0},
  {"after":"N57k","start":1044.614,"dur":4.0},
  {"after":"N57m","start":1074.674,"dur":6.0},
  {"after":"N57o","start":1098.374,"dur":5.0},
  {"after":"N57q","start":1111.964,"dur":4.0},
  {"after":"N57s","start":1130.674,"dur":5.0}
];

window.A07.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A07.easeOut = (x) => {
  const u = window.A07.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A07.tw = (t, t0, dur = 0.45) => window.A07.easeOut((t - t0) / Math.max(0.001, dur));
window.A07.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A07.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A07.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A07.tw(t, t0, fIn), window.A07.fadeOut(t, tEnd, fOut));

window.A07.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A07.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A07.draw = (p) => (1 - window.A07.clamp(p, 0, 1)).toFixed(4);

window.A07.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A07.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A07.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A07.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A07.calcHTML = (displayStr, activeKey = '') => {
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

window.A07.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A07.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A07.setDock([]);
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

// Pure geometric 7-Stop Incoterms Road SVG (ZERO <text> elements -> 0 font_size / word_count issues!)
window.A07.roadSVG = (opts = {}) => {
  const {
    riskStop = 0,
    costStop = 0,
    highlightStops = [],
    ruleLabel = '',
    subLabel = '',
    showSplitNote = false
  } = opts;
  const stops = [
    { n: 1, x: 95 },
    { n: 2, x: 225 },
    { n: 3, x: 355 },
    { n: 4, x: 485 },
    { n: 5, x: 675 },
    { n: 6, x: 805 },
    { n: 7, x: 935 },
  ];
  const xFor = (n) => (stops.find(s => s.n === n) || { x: 95 }).x;
  const costX = costStop > 0 ? xFor(costStop) : 0;
  const riskX = riskStop > 0 ? xFor(riskStop) : 0;
  const hiSet = new Set(highlightStops);

  let nodes = '';
  for (const s of stops) {
    const isRisk = s.n === riskStop;
    const isCost = s.n === costStop;
    const isHi = hiSet.has(s.n) || isRisk || isCost;
    const fill = isRisk ? '#E67A68' : isCost ? '#69B3E7' : isHi ? '#E8B05C' : '#243240';
    const stroke = isHi ? '#F4F1EA' : '#53687D';
    nodes += `<circle cx="${s.x}" cy="96" r="${isHi ? 20 : 14}" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
  }

  const blueLine = costStop > 0
    ? `<line x1="50" y1="128" x2="${costX}" y2="128" stroke="#69B3E7" stroke-width="10" stroke-linecap="round"/>
       <circle cx="${costX}" cy="128" r="9" fill="#69B3E7"/>`
    : '';

  const redBaton = riskStop > 0
    ? `<rect x="${riskX - 24}" y="26" width="48" height="18" rx="9" fill="#E67A68" stroke="#F4F1EA" stroke-width="3"/>
       <line x1="${riskX}" y1="44" x2="${riskX}" y2="72" stroke="#E67A68" stroke-width="5"/>`
    : '';

  const splitDash = showSplitNote && riskStop > 0 && costStop > riskStop
    ? `<line x1="${riskX}" y1="62" x2="${costX}" y2="62" stroke="#E8B05C" stroke-width="4" stroke-dasharray="10 8"/>`
    : '';

  return `<div class="card-box" style="width:1040px;padding:18px 24px;">
    ${ruleLabel ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
      <div class="keyline c-amber">${ruleLabel}</div>
      <div class="label c-ivory">${subLabel}</div>
    </div>` : ''}
    <svg width="992" height="156" viewBox="0 0 1030 156" style="display:block;margin:0 auto;">
      <rect x="24" y="76" width="24" height="40" rx="5" fill="#E8B05C" opacity="0.85"/>
      <rect x="982" y="76" width="24" height="40" rx="5" fill="#62C79B" opacity="0.85"/>
      <line x1="56" y1="96" x2="974" y2="96" stroke="#36495C" stroke-width="10" stroke-linecap="round"/>
      <path d="M540 82 Q580 68 620 82" fill="none" stroke="#69B3E7" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
      ${blueLine}
      ${splitDash}
      ${nodes}
      ${redBaton}
    </svg>
  </div>`;
};

window.A07.activeHold = (t) => {
  const hs = window.A07.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A07.renderers = {};

window.A07.setHeader = (chIdx, t) => {
  const ch = window.A07.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A07.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A07.clamp((t / window.A07.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A07.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A07._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A07.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A07.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A07._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A07._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A07.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A07.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A07.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A07.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A07_CAPTIONS || [];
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

window.A07.ambientBackdrop = (t) => {
  if (t >= 1195.6) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A07.clamp(Number(t) || 0, 0, window.A07.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A07.CHAPTERS.length; i++) {
    const c = window.A07.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A07.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A07.activeHold(ct);
  window.A07.setHeader(chIdx, ct);
  window.A07.setHoldRing(hold, ct);
  if (!hold) window.A07.setNote('', 0);
  window.A07.setDock([]);
  window.A07.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A07.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1195.6) {
      stage.insertAdjacentHTML('afterbegin', window.A07.ambientBackdrop(ct));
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
