// A00 v2 shared pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A00 = window.A00 || {};

window.A00.DURATION = 2573.374;
window.A00.CHAPTERS = [
  { id: 1, tag: 'CH 1 · FEMA',         start: 0.00,    end: 365.25   },
  { id: 2, tag: 'CH 2 · PRICE & OTC',  start: 365.25,  end: 840.95   },
  { id: 3, tag: 'CH 3 · VALUE DATES',  start: 840.95,  end: 1392.49  },
  { id: 4, tag: 'CH 4 · WHY RATES',    start: 1392.49, end: 1784.95  },
  { id: 5, tag: 'CH 5 · INDIA ROAD',   start: 1784.95, end: 2133.50  },
  { id: 6, tag: 'CH 6 · PRACTICE',     start: 2133.50, end: 2427.70  },
  { id: 7, tag: 'CH 7 · MAP & CLOSE',  start: 2427.70, end: 2573.374 },
];

window.A00.HOLDS = [{"after":"N001","start":14.14,"dur":3.0},{"after":"N007","start":70.95,"dur":2.0},{"after":"N013","start":114.66,"dur":4.0},{"after":"N015","start":147.33,"dur":3.0},{"after":"N026","start":276.2,"dur":3.0},{"after":"N036","start":313.58,"dur":3.0},{"after":"N038","start":326.02,"dur":3.0},{"after":"N040","start":345.64,"dur":3.0},{"after":"N042","start":364.19,"dur":1.0},{"after":"N101","start":488.28,"dur":3.0},{"after":"N034","start":508.53,"dur":3.0},{"after":"N054","start":638.6,"dur":3.0},{"after":"N060","start":791.972,"dur":3.0},{"after":"N061","start":803.442,"dur":3.0},{"after":"N063","start":839.812,"dur":1.0},{"after":"N064","start":852.932,"dur":3.0},{"after":"N067","start":876.872,"dur":3.0},{"after":"N073","start":924.472,"dur":3.0},{"after":"N075a","start":999.382,"dur":4.0},{"after":"N080","start":1033.122,"dur":3.0},{"after":"N083","start":1123.232,"dur":3.0},{"after":"N089","start":1147.732,"dur":6.0},{"after":"N087","start":1206.802,"dur":3.0},{"after":"N088b","start":1267.182,"dur":4.0},{"after":"N088d","start":1293.942,"dur":10.0},{"after":"N088f","start":1326.002,"dur":8.0},{"after":"N088h","start":1359.962,"dur":8.0},{"after":"N093","start":1392.143,"dur":1.0},{"after":"N110","start":1550.713,"dur":3.0},{"after":"N117","start":1582.873,"dur":4.0},{"after":"N119","start":1605.073,"dur":3.0},{"after":"N121","start":1624.753,"dur":3.0},{"after":"N112e","start":1724.733,"dur":4.0},{"after":"N123","start":1783.813,"dur":1.0},{"after":"N134","start":1882.043,"dur":3.0},{"after":"N137a","start":1989.083,"dur":4.0},{"after":"N140","start":1998.573,"dur":3.0},{"after":"N149","start":2083.294,"dur":4.0},{"after":"N151","start":2108.874,"dur":5.0},{"after":"N153","start":2132.434,"dur":1.0},{"after":"N154","start":2145.994,"dur":3.0},{"after":"N155","start":2156.394,"dur":3.0},{"after":"N156","start":2168.784,"dur":3.0},{"after":"N157","start":2183.494,"dur":3.0},{"after":"N158","start":2199.174,"dur":4.0},{"after":"N159a","start":2248.744,"dur":4.0},{"after":"N159c","start":2281.594,"dur":5.0},{"after":"N159e","start":2303.794,"dur":4.0},{"after":"N159g","start":2331.474,"dur":8.0},{"after":"N159i","start":2370.654,"dur":4.0},{"after":"N159k","start":2402.514,"dur":12.0},{"after":"N160","start":2441.324,"dur":3.0},{"after":"N161","start":2451.094,"dur":3.0},{"after":"N162","start":2468.504,"dur":3.0},{"after":"N163","start":2486.634,"dur":3.0},{"after":"N164","start":2499.294,"dur":3.0},{"after":"N169","start":2556.244,"dur":3.0}];

window.A00.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A00.easeOut = (x) => {
  const u = window.A00.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A00.tw = (t, t0, dur = 0.45) => window.A00.easeOut((t - t0) / Math.max(0.001, dur));
window.A00.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A00.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A00.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A00.tw(t, t0, fIn), window.A00.fadeOut(t, tEnd, fOut));

window.A00.camScale = (t, t0, tEnd, maxZoom = 1.032) => {
  const p = window.A00.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

// Gentle deterministic cadence pulse (flips every `stepSec` seconds) so long teaching holds stay visually alive
window.A00.beatPhase = (t, stepSec = 4.0) => Math.floor(t / stepSec) % 2;

window.A00.draw = (p) => (1 - window.A00.clamp(p, 0, 1)).toFixed(4);

window.A00.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A00.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A00.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A00.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

// Basic 12-digit calculator component (digits only on LCD, no Indian commas, no data-calc-* attrs)
window.A00.calcHTML = (displayStr, activeKey = '') => {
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

window.A00.activeHold = (t) => {
  const hs = window.A00.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A00.renderers = {};

window.A00.setHeader = (chIdx, t) => {
  const ch = window.A00.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A00.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A00.clamp((t / window.A00.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A00.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A00._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A00.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A00.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A00._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A00._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A00.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A00.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A00.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A00.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A00_CAPTIONS || [];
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

// Subtle ambient chalkboard backdrop glow inside Band 3 that shifts cleanly every ~3.8s
// (stays inside .endscreen-safe during the final 20s) so Band 3 never sits dead-still >= 6s
window.A00.ambientBackdrop = (t) => {
  if (t >= 2547.90) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A00.clamp(Number(t) || 0, 0, window.A00.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A00.CHAPTERS.length; i++) {
    const c = window.A00.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A00.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A00.activeHold(ct);
  window.A00.setHeader(chIdx, ct);
  window.A00.setHoldRing(hold, ct);
  if (!hold) window.A00.setNote('', 0);
  window.A00.setDock([]);
  window.A00.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A00.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 2547.90) {
      stage.insertAdjacentHTML('afterbegin', window.A00.ambientBackdrop(ct));
    }
  }
};
