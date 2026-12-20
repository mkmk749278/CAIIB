// A03 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A03 = window.A03 || {};

window.A03.DURATION = 1589.591;
window.A03.CHAPTERS = [
  { id: 1, tag: 'CH 1 · THE LADDER',       start: 0.00,    end: 197.24  },
  { id: 2, tag: 'CH 2 · FOUR RATES',       start: 197.24,  end: 643.10  },
  { id: 3, tag: 'CH 3 · EIGHT DEALS',      start: 643.10,  end: 801.65  },
  { id: 4, tag: 'CH 4 · NO OPTIONS & CASE',start: 801.65,  end: 1252.68 },
  { id: 5, tag: 'CH 5 · EXAM DRILL & CLOSE',start: 1252.68, end: 1589.591 },
];

window.A03.HOLDS = [{"after":"N003","start":38.85,"dur":2.0},{"after":"N004","start":47.42,"dur":6.0},{"after":"N008","start":84.73,"dur":4.0},{"after":"N009","start":93.21,"dur":4.0},{"after":"N010d","start":158.44,"dur":10.0},{"after":"N011","start":206.65,"dur":3.0},{"after":"N013","start":225.1,"dur":3.0},{"after":"N014","start":235.92,"dur":6.0},{"after":"N015","start":253.693,"dur":6.0},{"after":"N016","start":268.315,"dur":6.0},{"after":"N018","start":302.58,"dur":6.0},{"after":"N022","start":379.88,"dur":10.0},{"after":"N025","start":422.81,"dur":18.0},{"after":"N030","start":525.82,"dur":15.0},{"after":"N032","start":561.62,"dur":3.0},{"after":"N033","start":574.57,"dur":4.0},{"after":"N038","start":655.12,"dur":3.0},{"after":"N039","start":663.25,"dur":3.0},{"after":"N040","start":670.88,"dur":3.0},{"after":"N041","start":678.68,"dur":3.0},{"after":"N042","start":689.3,"dur":4.0},{"after":"N044","start":711.47,"dur":4.0},{"after":"N046","start":739.74,"dur":4.0},{"after":"N048","start":770.34,"dur":4.0},{"after":"N052","start":830.051,"dur":3.0},{"after":"N052a","start":850.001,"dur":12.0},{"after":"N052c","start":900.221,"dur":12.0},{"after":"N052f","start":948.571,"dur":12.0},{"after":"N053d","start":1047.141,"dur":12.0},{"after":"N053f","start":1096.131,"dur":12.0},{"after":"N053h","start":1147.671,"dur":15.0},{"after":"N053j","start":1221.841,"dur":12.0},{"after":"N053m","start":1275.911,"dur":10.0},{"after":"N053o","start":1307.061,"dur":10.0},{"after":"N053q","start":1348.081,"dur":6.0},{"after":"N053s","start":1376.301,"dur":6.0},{"after":"N053u","start":1412.681,"dur":6.0},{"after":"N053w","start":1448.431,"dur":15.0},{"after":"N054","start":1497.201,"dur":10.0},{"after":"N055","start":1524.191,"dur":10.0},{"after":"N059","start":1572.911,"dur":4.0}];

window.A03.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A03.easeOut = (x) => {
  const u = window.A03.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A03.tw = (t, t0, dur = 0.45) => window.A03.easeOut((t - t0) / Math.max(0.001, dur));
window.A03.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A03.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A03.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A03.tw(t, t0, fIn), window.A03.fadeOut(t, tEnd, fOut));

window.A03.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A03.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A03.draw = (p) => (1 - window.A03.clamp(p, 0, 1)).toFixed(4);

window.A03.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A03.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A03.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A03.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A03.calcHTML = (displayStr, activeKey = '') => {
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

window.A03.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A03.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A03.setDock([]);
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

window.A03.activeHold = (t) => {
  const hs = window.A03.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A03.renderers = {};

window.A03.setHeader = (chIdx, t) => {
  const ch = window.A03.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A03.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A03.clamp((t / window.A03.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A03.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A03._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A03.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A03.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A03._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A03._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A03.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A03.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A03.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A03.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A03_CAPTIONS || [];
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
window.A03.ambientBackdrop = (t) => {
  if (t >= 1569.59) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A03.clamp(Number(t) || 0, 0, window.A03.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A03.CHAPTERS.length; i++) {
    const c = window.A03.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A03.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A03.activeHold(ct);
  window.A03.setHeader(chIdx, ct);
  window.A03.setHoldRing(hold, ct);
  if (!hold) window.A03.setNote('', 0);
  window.A03.setDock([]);
  window.A03.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A03.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1569.59) {
      stage.insertAdjacentHTML('afterbegin', window.A03.ambientBackdrop(ct));
      if (!hold && Math.floor(ct / 4.0) % 2 === 1) {  // never light an option during a pause (gate 2026-12-20)
        const cards = stage.querySelectorAll('.card-box');
        if (cards.length > 0) {
          const idx = Math.floor(ct / 8.0) % cards.length;
          cards[idx].classList.add('beat-alt');
        }
      }
    }
  }
};
