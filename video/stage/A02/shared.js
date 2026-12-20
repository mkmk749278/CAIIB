// A02 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A02 = window.A02 || {};

window.A02.DURATION = 1748.92;
window.A02.CHAPTERS = [
  { id: 1, tag: 'CH 1 · ONE ACCOUNT, THREE NAMES', start: 0.00,    end: 423.40  },
  { id: 2, tag: 'CH 2 · SWIFT & PAYMENT PIPES',    start: 423.40,  end: 871.82  },
  { id: 3, tag: 'CH 3 · TIME, RULES & CASE',       start: 871.82,  end: 1231.58 },
  { id: 4, tag: 'CH 4 · SRVA, VOSTRO & ACU',       start: 1231.58, end: 1427.62 },
  { id: 5, tag: 'CH 5 · EXAM DRILL & CLOSE',       start: 1427.62, end: 1748.92 },
];

window.A02.HOLDS = [{"after":"N001","start":14.95,"dur":4.0},{"after":"N002","start":37.89,"dur":3.0},{"after":"N003","start":48.78,"dur":3.0},{"after":"N004","start":62.06,"dur":3.0},{"after":"N006","start":88.75,"dur":4.0},{"after":"N014","start":230.13,"dur":4.0},{"after":"N015","start":242.32,"dur":4.0},{"after":"N016","start":257.64,"dur":4.0},{"after":"N022","start":363.13,"dur":4.0},{"after":"N023","start":375.73,"dur":4.0},{"after":"N024","start":391.64,"dur":4.0},{"after":"N025a","start":405.26,"dur":4.0},{"after":"N027","start":432.0,"dur":3.0},{"after":"N033","start":573.76,"dur":4.0},{"after":"N034a","start":598.05,"dur":3.0},{"after":"N040a","start":707.592,"dur":4.0},{"after":"N043b","start":784.622,"dur":2.0},{"after":"N046","start":821.962,"dur":4.0},{"after":"N047","start":831.992,"dur":4.0},{"after":"N048a","start":845.862,"dur":4.0},{"after":"N048b","start":856.392,"dur":4.0},{"after":"N051","start":881.082,"dur":4.0},{"after":"N059","start":980.932,"dur":3.0},{"after":"N059a","start":1019.242,"dur":3.0},{"after":"N059b","start":1029.692,"dur":5.0},{"after":"N059d","start":1085.642,"dur":15.0},{"after":"N059f","start":1174.332,"dur":15.0},{"after":"N064","start":1400.89,"dur":4.0},{"after":"N065","start":1413.08,"dur":4.0},{"after":"N068","start":1444.9,"dur":4.0},{"after":"N069","start":1457.28,"dur":4.0},{"after":"N070","start":1466.33,"dur":4.0},{"after":"N071","start":1473.27,"dur":2.0},{"after":"N071a","start":1489.15,"dur":5.0},{"after":"N071c","start":1520.81,"dur":6.0},{"after":"N071e","start":1546.44,"dur":5.0},{"after":"N071g","start":1567.74,"dur":4.0},{"after":"N071i","start":1597.54,"dur":12.0},{"after":"N071k","start":1629.03,"dur":10.0},{"after":"N072","start":1650.34,"dur":10.0},{"after":"N073","start":1675.08,"dur":10.0},{"after":"N077","start":1732.31,"dur":4.0}];

window.A02.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A02.easeOut = (x) => {
  const u = window.A02.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A02.tw = (t, t0, dur = 0.45) => window.A02.easeOut((t - t0) / Math.max(0.001, dur));
window.A02.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A02.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A02.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A02.tw(t, t0, fIn), window.A02.fadeOut(t, tEnd, fOut));

window.A02.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A02.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A02.draw = (p) => (1 - window.A02.clamp(p, 0, 1)).toFixed(4);

window.A02.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A02.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A02.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A02.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A02.calcHTML = (displayStr, activeKey = '') => {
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

window.A02.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A02.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A02.setDock([]);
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

window.A02.activeHold = (t) => {
  const hs = window.A02.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A02.renderers = {};

window.A02.setHeader = (chIdx, t) => {
  const ch = window.A02.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A02.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A02.clamp((t / window.A02.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A02.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A02._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A02.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A02.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A02._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A02._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A02.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A02.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A02.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A02.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A02_CAPTIONS || [];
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
window.A02.ambientBackdrop = (t) => {
  if (t >= 1728.9) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A02.clamp(Number(t) || 0, 0, window.A02.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A02.CHAPTERS.length; i++) {
    const c = window.A02.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A02.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A02.activeHold(ct);
  window.A02.setHeader(chIdx, ct);
  window.A02.setHoldRing(hold, ct);
  if (!hold) window.A02.setNote('', 0);
  window.A02.setDock([]);
  window.A02.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A02.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1728.9) {
      stage.insertAdjacentHTML('afterbegin', window.A02.ambientBackdrop(ct));
    }
  }
};
