// A04 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A04 = window.A04 || {};

window.A04.DURATION = 1786.625;
window.A04.CHAPTERS = [
  { id: 1, tag: 'CH 1 · BASE, QUOTE & INDIRECT',  start: 0.00,    end: 256.48   },
  { id: 2, tag: 'CH 2 · RULE 1 · OPPOSITE SIDES', start: 256.48,  end: 457.52   },
  { id: 3, tag: 'CH 3 · RULE 2 · SAME SIDE',      start: 457.52,  end: 653.70   },
  { id: 4, tag: 'CH 4 · CHAIN RULE',              start: 653.70,  end: 890.59   },
  { id: 5, tag: 'CH 5 · BRANCH DESK & CASE',      start: 890.59,  end: 1335.57  },
  { id: 6, tag: 'CH 6 · EXAM DRILL & CLOSE',      start: 1335.57, end: 1786.625 },
];

window.A04.HOLDS = [{"after":"N003","start":40.05,"dur":3.0},{"after":"N007","start":74.45,"dur":3.0},{"after":"N012a","start":217.36,"dur":3.0},{"after":"N012b","start":225.48,"dur":3.0},{"after":"N012c","start":238.58,"dur":4.0},{"after":"N014","start":263.44,"dur":3.0},{"after":"N019","start":315.78,"dur":6.0},{"after":"N020","start":330.02,"dur":6.0},{"after":"N022","start":429.26,"dur":14.0},{"after":"N028","start":519.82,"dur":8.0},{"after":"N029","start":536.86,"dur":8.0},{"after":"N030a","start":565.03,"dur":3.0},{"after":"N031","start":599.67,"dur":3.0},{"after":"N032","start":609.13,"dur":3.0},{"after":"N033","start":622.31,"dur":4.0},{"after":"N040","start":734.114,"dur":8.0},{"after":"N040c","start":779.154,"dur":15.0},{"after":"N041","start":830.034,"dur":10.0},{"after":"N042","start":850.573,"dur":6.0},{"after":"N042b","start":866.014,"dur":3.0},{"after":"N042c","start":877.954,"dur":3.0},{"after":"N044","start":899.574,"dur":4.0},{"after":"N045","start":918.654,"dur":10.0},{"after":"N046a","start":956.634,"dur":12.0},{"after":"N046d","start":998.394,"dur":14.0},{"after":"N046h","start":1050.944,"dur":4.0},{"after":"N046j","start":1071.354,"dur":6.0},{"after":"N046o","start":1145.164,"dur":12.0},{"after":"N046q","start":1192.494,"dur":14.0},{"after":"N046s","start":1257.004,"dur":18.0},{"after":"N202","start":1357.244,"dur":4.0},{"after":"N204","start":1382.194,"dur":6.0},{"after":"N206","start":1423.095,"dur":6.0},{"after":"N208","start":1462.305,"dur":12.0},{"after":"N210","start":1515.095,"dur":6.0},{"after":"N212","start":1556.165,"dur":12.0},{"after":"N214","start":1606.325,"dur":14.0},{"after":"N216","start":1661.265,"dur":10.0},{"after":"N047","start":1691.845,"dur":8.0},{"after":"N047a","start":1708.145,"dur":6.0},{"after":"N048","start":1718.905,"dur":6.0},{"after":"N049","start":1729.795,"dur":6.0},{"after":"N052","start":1760.135,"dur":4.0},{"after":"N053","start":1769.595,"dur":4.0}];

window.A04.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A04.easeOut = (x) => {
  const u = window.A04.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A04.tw = (t, t0, dur = 0.45) => window.A04.easeOut((t - t0) / Math.max(0.001, dur));
window.A04.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A04.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A04.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A04.tw(t, t0, fIn), window.A04.fadeOut(t, tEnd, fOut));

window.A04.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A04.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A04.draw = (p) => (1 - window.A04.clamp(p, 0, 1)).toFixed(4);

window.A04.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A04.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A04.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A04.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A04.calcHTML = (displayStr, activeKey = '') => {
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

window.A04.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A04.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A04.setDock([]);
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

window.A04.activeHold = (t) => {
  const hs = window.A04.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A04.renderers = {};

window.A04.setHeader = (chIdx, t) => {
  const ch = window.A04.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A04.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A04.clamp((t / window.A04.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A04.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A04._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A04.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A04.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A04._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A04._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A04.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A04.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A04.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A04.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A04_CAPTIONS || [];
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
window.A04.ambientBackdrop = (t) => {
  if (t >= 1766.6) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A04.clamp(Number(t) || 0, 0, window.A04.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A04.CHAPTERS.length; i++) {
    const c = window.A04.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A04.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A04.activeHold(ct);
  window.A04.setHeader(chIdx, ct);
  window.A04.setHoldRing(hold, ct);
  if (!hold) window.A04.setNote('', 0);
  window.A04.setDock([]);
  window.A04.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A04.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1766.6) {
      stage.insertAdjacentHTML('afterbegin', window.A04.ambientBackdrop(ct));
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
