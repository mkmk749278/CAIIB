// S00 v2 shared pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.S00 = window.S00 || {};

window.S00.DURATION = 487.55;
window.S00.CHAPTERS = [
  { id: 1, tag: 'CH 1',       start: 0.00,   end: 27.76  },
  { id: 2, tag: 'CH 2',    start: 27.76,  end: 154.13 },
  { id: 3, tag: 'CH 3',   start: 154.13, end: 310.66 },
  { id: 4, tag: 'CH 4',    start: 310.66, end: 431.73 },
  { id: 5, tag: 'CH 5',  start: 431.73, end: 487.55 },
];

window.S00.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.S00.easeOut = (x) => {
  const u = window.S00.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.S00.tw = (t, t0, dur = 0.45) => window.S00.easeOut((t - t0) / Math.max(0.001, dur));
window.S00.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.S00.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.S00.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.S00.tw(t, t0, fIn), window.S00.fadeOut(t, tEnd, fOut));

// Gentle monotonic camera drift (keeps band 3 smoothly alive between beats without sway loops)
window.S00.camScale = (t, t0, tEnd, maxZoom = 1.032) => {
  const p = window.S00.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

// SVG draw-on helper for pathLength="1"
window.S00.draw = (p) => (1 - window.S00.clamp(p, 0, 1)).toFixed(4);

// Strike-through SVG overlay in coral (#E67A68)
window.S00.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.S00.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

// Underline SVG in amber (#E8B05C) or sage (#62C79B)
window.S00.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.S00.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.S00.renderers = {};

window.S00.setHeader = (chIdx, t) => {
  const ch = window.S00.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.S00.clamp((t / window.S00.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.S00.setNote = (text, opacity = 1, color = '#E8B05C') => {
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.S00.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.S00.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 2).map(p => {
    const op = window.S00.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.S00.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.S00_CAPTIONS || [];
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

window.renderAt = function(t) {
  const ct = window.S00.clamp(Number(t) || 0, 0, window.S00.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.S00.CHAPTERS.length; i++) {
    const c = window.S00.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.S00.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  window.S00.setHeader(chIdx, ct);
  window.S00.setNote('', 0);
  window.S00.setDock([]);
  window.S00.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.S00.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
  }
};
