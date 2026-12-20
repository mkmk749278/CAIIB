// A06 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A06 = window.A06 || {};

window.A06.DURATION = 1622.623;
window.A06.CHAPTERS = [
  { id: 1, tag: 'CH 1 · OPENING & CANCELLATION',     start: 0.00,    end: 401.44  },
  { id: 2, tag: 'CH 2 · EARLY DELIVERY & SWAP COST', start: 401.44,  end: 635.94  },
  { id: 3, tag: 'CH 3 · ROLLOVERS & RBI RULES',      start: 635.94,  end: 881.54  },
  { id: 4, tag: 'CH 4 · SILENCE & AUTO-CANCEL',      start: 881.54,  end: 976.96  },
  { id: 5, tag: 'CH 5 · SURAT ROLLOVER CASE',        start: 976.96,  end: 1225.88 },
  { id: 6, tag: 'CH 6 · EXAM DRILL & CLOSE',         start: 1225.88, end: 1622.623 },
];

window.A06.HOLDS = [{"after":"N001","start":14.12,"dur":4.0},{"after":"N002","start":31.18,"dur":3.0},{"after":"N004a","start":78.69,"dur":4.0},{"after":"N005","start":88.07,"dur":4.0},{"after":"N010","start":164.79,"dur":3.0},{"after":"N013","start":199.94,"dur":6.0},{"after":"N014","start":219.56,"dur":4.0},{"after":"N015","start":231.46,"dur":6.0},{"after":"N016","start":282.76,"dur":12.0},{"after":"N021","start":370.85,"dur":3.0},{"after":"N022","start":381.76,"dur":4.0},{"after":"N024","start":398.26,"dur":3.0},{"after":"N031","start":509.54,"dur":6.0},{"after":"N033","start":546.34,"dur":8.0},{"after":"N035","start":586.8,"dur":6.0},{"after":"N037","start":614.15,"dur":3.0},{"after":"N038","start":625.06,"dur":4.0},{"after":"N042c","start":693.958,"dur":6.0},{"after":"N045","start":740.658,"dur":3.0},{"after":"N046a","start":780.318,"dur":4.0},{"after":"N049","start":858.828,"dur":3.0},{"after":"N050","start":869.608,"dur":4.0},{"after":"N053","start":891.578,"dur":4.0},{"after":"N055","start":913.498,"dur":4.0},{"after":"N057a","start":941.478,"dur":4.0},{"after":"N058e","start":1052.218,"dur":10.0},{"after":"N058g","start":1082.458,"dur":12.0},{"after":"N058i","start":1127.978,"dur":8.0},{"after":"N058k","start":1165.858,"dur":8.0},{"after":"N058m","start":1205.078,"dur":12.0},{"after":"N058p","start":1261.928,"dur":6.0},{"after":"N058r","start":1313.288,"dur":6.0},{"after":"N058t","start":1342.613,"dur":10.0},{"after":"N058v","start":1377.593,"dur":12.0},{"after":"N058x","start":1415.833,"dur":5.0},{"after":"N058z","start":1438.793,"dur":5.0},{"after":"N202","start":1462.353,"dur":4.0},{"after":"N204","start":1493.173,"dur":6.0},{"after":"N060","start":1542.593,"dur":4.0},{"after":"N061","start":1552.143,"dur":4.0},{"after":"N062","start":1561.843,"dur":4.0},{"after":"N063","start":1571.993,"dur":4.0}];

window.A06.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A06.easeOut = (x) => {
  const u = window.A06.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A06.tw = (t, t0, dur = 0.45) => window.A06.easeOut((t - t0) / Math.max(0.001, dur));
window.A06.fadeOut = (t, tEnd, dur = 0.35) => 1 - window.A06.easeOut((t - (tEnd - dur)) / Math.max(0.001, dur));
window.A06.env = (t, t0, tEnd, fIn = 0.4, fOut = 0.35) =>
  Math.min(window.A06.tw(t, t0, fIn), window.A06.fadeOut(t, tEnd, fOut));

window.A06.camScale = (t, t0, tEnd, maxZoom = 1.030) => {
  const p = window.A06.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A06.draw = (p) => (1 - window.A06.clamp(p, 0, 1)).toFixed(4);

window.A06.strikeSVG = (p) => {
  if (p <= 0) return '';
  const off = window.A06.draw(p);
  return `<svg class="strike-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
    <path d="M2 16 Q50 8 98 11" fill="none" stroke="#E67A68" stroke-width="5.5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A06.underlineSVG = (p, color = '#E8B05C', w = 420) => {
  const off = window.A06.draw(p);
  return `<svg width="${w}" height="14" viewBox="0 0 200 14" style="display:block;margin:2px auto 0;">
    <path d="M4 9 Q100 3 196 9" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="${off}"/>
  </svg>`;
};

window.A06.calcHTML = (displayStr, activeKey = '') => {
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

window.A06.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A06.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A06.setDock([]);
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

window.A06.activeHold = (t) => {
  const hs = window.A06.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A06.renderers = {};

window.A06.setHeader = (chIdx, t) => {
  const ch = window.A06.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A06.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A06.clamp((t / window.A06.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A06.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A06._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A06.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A06.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A06._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A06._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A06.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A06.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A06.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A06.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A06_CAPTIONS || [];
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

// Subtle ambient chalkboard glow inside Band 3 (stops before final 22s endscreen-safe block)
window.A06.ambientBackdrop = (t) => {
  if (t >= 1602.6) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A06.clamp(Number(t) || 0, 0, window.A06.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A06.CHAPTERS.length; i++) {
    const c = window.A06.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A06.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A06.activeHold(ct);
  window.A06.setHeader(chIdx, ct);
  window.A06.setHoldRing(hold, ct);
  if (!hold) window.A06.setNote('', 0);
  window.A06.setDock([]);
  window.A06.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A06.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < 1602.6) {
      stage.insertAdjacentHTML('afterbegin', window.A06.ambientBackdrop(ct));
      if (!hold && Math.floor(ct / 4.0) % 2 === 1) {
        const cards = stage.querySelectorAll('.card-box');
        if (cards.length > 0) {
          const idx = Math.floor(ct / 8.0) % cards.length;
          cards[idx].classList.add('beat-alt');
        }
      }
    }
  }
};
