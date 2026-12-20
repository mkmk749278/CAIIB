// A05 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A05 = window.A05 || {};

window.A05.DURATION = 1775.764;
window.A05.CHAPTERS = [
  { id: 1, tag: 'CH 1 · DATES, HOLIDAYS & OTC',      start: 0.00,    end: 222.54  },
  { id: 2, tag: 'CH 2 · SWAP POINTS · PREM & DISC',  start: 222.54,  end: 377.12  },
  { id: 3, tag: 'CH 3 · INTEREST RATE PARITY',       start: 377.12,  end: 692.89  },
  { id: 4, tag: 'CH 4 · OPTION-PERIOD FORWARDS',     start: 692.89,  end: 960.23  },
  { id: 5, tag: 'CH 5 · USANCE BILLS & BRANCH CASE', start: 960.23,  end: 1402.68 },
  { id: 6, tag: 'CH 6 · EXAM DRILL & CLOSE',         start: 1402.68, end: 1775.764 },
];

window.A05.HOLDS = [{"after":"N004","start":37.33,"dur":4.0},{"after":"N009","start":79.23,"dur":5.0},{"after":"N016","start":173.57,"dur":3.0},{"after":"N017","start":184.11,"dur":3.0},{"after":"N018","start":198.77,"dur":4.0},{"after":"N020","start":219.25,"dur":3.0},{"after":"N025","start":325.52,"dur":6.0},{"after":"N026","start":386.27,"dur":3.0},{"after":"N030","start":453.64,"dur":10.0},{"after":"N031","start":496.89,"dur":2.0},{"after":"N031b","start":516.28,"dur":8.0},{"after":"N031f","start":529.22,"dur":2.0},{"after":"N031c","start":625.8,"dur":6.0},{"after":"N031d","start":637.86,"dur":6.0},{"after":"N032","start":664.64,"dur":4.0},{"after":"N033","start":677.74,"dur":4.0},{"after":"N041","start":768.389,"dur":4.0},{"after":"N043","start":828.029,"dur":6.0},{"after":"N044","start":845.479,"dur":5.0},{"after":"N045","start":895.929,"dur":14.0},{"after":"N048","start":936.119,"dur":3.0},{"after":"N049","start":947.689,"dur":4.0},{"after":"N051","start":966.119,"dur":3.0},{"after":"N054","start":1035.459,"dur":4.0},{"after":"N056","start":1064.569,"dur":6.0},{"after":"N057","start":1079.289,"dur":5.0},{"after":"N059b","start":1187.089,"dur":14.0},{"after":"N059d","start":1246.489,"dur":10.0},{"after":"N059f","start":1285.709,"dur":14.0},{"after":"N059h","start":1352.259,"dur":14.0},{"after":"N059k","start":1430.984,"dur":10.0},{"after":"N059m","start":1477.904,"dur":6.0},{"after":"N059o","start":1520.694,"dur":6.0},{"after":"N059q","start":1552.454,"dur":12.0},{"after":"N059s","start":1600.584,"dur":14.0},{"after":"N059u","start":1640.814,"dur":6.0},{"after":"N061","start":1679.014,"dur":6.0},{"after":"N062","start":1695.244,"dur":6.0},{"after":"N063","start":1712.414,"dur":6.0},{"after":"N064","start":1725.544,"dur":6.0}];

window.A05.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A05.easeOut = (x) => {
  const u = window.A05.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A05.tw = (t, t0, dur = 0.45) => window.A05.easeOut((t - t0) / Math.max(0.001, dur));
window.A05.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A05.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A05.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A05.tw(t, t0, fIn), window.A05.fadeOut(t, tEnd, fOut));

window.A05.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A05.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A05.draw = (p) => (1 - window.A05.clamp(p, 0, 1)).toFixed(4);

window.A05.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A05.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A05.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A05.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A05.calcHTML = (displayStr, activeKey = '') => {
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

window.A05.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A05.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A05.setDock([]);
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

window.A05.activeHold = (t) => {
  const hs = window.A05.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A05.renderers = {};

window.A05.setHeader = (chIdx, t) => {
  const ch = window.A05.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A05.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A05.clamp((t / window.A05.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A05.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A05._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A05.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A05.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A05._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A05._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A05.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A05.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A05.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A05.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A05_CAPTIONS || [];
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
window.A05.ambientBackdrop = (t) => {
  if (t >= 1755.8) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A05.clamp(Number(t) || 0, 0, window.A05.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A05.CHAPTERS.length; i++) {
    const c = window.A05.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A05.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A05.activeHold(ct);
  window.A05.setHeader(chIdx, ct);
  window.A05.setHoldRing(hold, ct);
  if (!hold) window.A05.setNote('', 0);
  window.A05.setDock([]);
  window.A05.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A05.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1755.8) {
      stage.insertAdjacentHTML('afterbegin', window.A05.ambientBackdrop(ct));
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
