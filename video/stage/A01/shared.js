// A01 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A01 = window.A01 || {};

window.A01.DURATION = 1537.043;
window.A01.CHAPTERS = [
  { id: 1, tag: 'CH 1 · THE COUNTER',      start: 0.00,    end: 235.40   },
  { id: 2, tag: 'CH 2 · THE RATE LADDER',  start: 235.40,  end: 438.64   },
  { id: 3, tag: 'CH 3 · BUILD THE BOARD',  start: 438.64,  end: 681.35   },
  { id: 4, tag: 'CH 4 · DEALS & UNDO',     start: 681.35,  end: 1043.80  },
  { id: 5, tag: 'CH 5 · WORKED CASES',     start: 1043.80, end: 1254.85  },
  { id: 6, tag: 'CH 6 · DRILL & CLOSE',    start: 1254.85, end: 1537.043 },
];

window.A01.HOLDS = [{"after":"N001","start":16.38,"dur":4.0},{"after":"N004a","start":58.92,"dur":3.0},{"after":"N005","start":74.59,"dur":5.0},{"after":"N016","start":183.22,"dur":4.0},{"after":"N017","start":196.86,"dur":4.0},{"after":"N018","start":210.41,"dur":4.0},{"after":"N023","start":257.79,"dur":4.0},{"after":"N032","start":414.59,"dur":2.0},{"after":"N033","start":423.03,"dur":5.0},{"after":"N035","start":470.66,"dur":5.0},{"after":"N036","start":490.14,"dur":6.0},{"after":"N038","start":523.8,"dur":6.0},{"after":"N039","start":543.7,"dur":12.0},{"after":"N042","start":595.08,"dur":8.0},{"after":"N044","start":646.11,"dur":3.0},{"after":"N045","start":659.7,"dur":4.0},{"after":"N049","start":689.784,"dur":4.0},{"after":"N051","start":711.764,"dur":4.0},{"after":"N053","start":725.454,"dur":4.0},{"after":"N055","start":742.924,"dur":4.0},{"after":"N057","start":761.164,"dur":4.0},{"after":"N059","start":783.464,"dur":4.0},{"after":"N062","start":823.924,"dur":5.0},{"after":"N066","start":877.024,"dur":3.0},{"after":"N069","start":952.514,"dur":5.0},{"after":"N071","start":992.394,"dur":4.0},{"after":"N072","start":1010.564,"dur":4.0},{"after":"N073","start":1026.984,"dur":4.0},{"after":"N075","start":1050.404,"dur":4.0},{"after":"N075a","start":1064.454,"dur":10.0},{"after":"N076","start":1083.974,"dur":4.0},{"after":"N076a","start":1093.974,"dur":10.0},{"after":"N076e","start":1149.584,"dur":5.0},{"after":"N076g","start":1177.344,"dur":10.0},{"after":"N076i","start":1203.664,"dur":10.0},{"after":"N076k","start":1235.144,"dur":10.0},{"after":"N076n","start":1288.964,"dur":6.0},{"after":"N076p","start":1319.344,"dur":6.0},{"after":"N076r","start":1343.004,"dur":5.0},{"after":"N076t","start":1371.004,"dur":12.0},{"after":"N076v","start":1402.734,"dur":4.0},{"after":"N076x","start":1417.014,"dur":5.0},{"after":"N077","start":1436.853,"dur":5.0},{"after":"N078","start":1456.543,"dur":5.0},{"after":"N079","start":1481.143,"dur":5.0}];

window.A01.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A01.easeOut = (x) => {
  const u = window.A01.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A01.tw = (t, t0, dur = 0.45) => window.A01.easeOut((t - t0) / Math.max(0.001, dur));
window.A01.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A01.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A01.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A01.tw(t, t0, fIn), window.A01.fadeOut(t, tEnd, fOut));

window.A01.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A01.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A01.draw = (p) => (1 - window.A01.clamp(p, 0, 1)).toFixed(4);

window.A01.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A01.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A01.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A01.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A01.calcHTML = (displayStr, activeKey = '') => {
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

window.A01.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A01.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A01.setDock([]);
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

window.A01.activeHold = (t) => {
  const hs = window.A01.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A01.renderers = {};

window.A01.setHeader = (chIdx, t) => {
  const ch = window.A01.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A01.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A01.clamp((t / window.A01.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A01.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A01._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A01.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A01.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A01._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A01._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A01.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A01.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A01.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A01.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A01_CAPTIONS || [];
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

// Subtle ambient chalkboard glow inside Band 3 (stops before final 20s endscreen-safe block)
window.A01.ambientBackdrop = (t) => {
  if (t >= 1517.0) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A01.clamp(Number(t) || 0, 0, window.A01.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A01.CHAPTERS.length; i++) {
    const c = window.A01.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A01.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A01.activeHold(ct);
  window.A01.setHeader(chIdx, ct);
  window.A01.setHoldRing(hold, ct);
  if (!hold) window.A01.setNote('', 0);
  window.A01.setDock([]);
  window.A01.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A01.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1517.0) {
      stage.insertAdjacentHTML('afterbegin', window.A01.ambientBackdrop(ct));
    }
  }
};
