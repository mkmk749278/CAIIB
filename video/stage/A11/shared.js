// A11 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A11 = window.A11 || {};

window.A11.DURATION = 1434.833;
window.A11.ENDSCREEN_START = 1411.500;

window.A11.CHAPTERS = [
  { id: 1, tag: 'CH 1 · REGULATORS & EDF',      start: 0.000,   end: 300.420 },
  { id: 2, tag: 'CH 2 · THE MONEY COMES IN',    start: 300.420, end: 440.670 },
  { id: 3, tag: 'CH 3 · THE REALISATION CLOCK', start: 440.670, end: 638.980 },
  { id: 4, tag: 'CH 4 · EDPMS & UNPAID BILLS',  start: 638.980, end: 934.920 },
  { id: 5, tag: 'CH 5 · CASE, EXAM & CLOSE',    start: 934.920, end: 1434.833 },
];

window.A11.HOLDS = [
  { after: 'N002', start: 18.920, dur: 3.00 },
  { after: 'N006', start: 49.900, dur: 4.00 },
  { after: 'N008a', start: 67.250, dur: 4.00 },
  { after: 'N019', start: 196.850, dur: 3.00 },
  { after: 'N022', start: 237.560, dur: 3.00 },
  { after: 'N024', start: 273.730, dur: 3.00 },
  { after: 'N025', start: 285.800, dur: 4.00 },
  { after: 'N027', start: 307.320, dur: 3.00 },
  { after: 'N028', start: 316.790, dur: 4.00 },
  { after: 'N031', start: 342.940, dur: 3.00 },
  { after: 'N038', start: 418.300, dur: 3.00 },
  { after: 'N039', start: 430.310, dur: 3.00 },
  { after: 'N041', start: 446.270, dur: 3.00 },
  { after: 'N044', start: 469.930, dur: 4.00 },
  { after: 'N046', start: 483.960, dur: 4.00 },
  { after: 'N048', start: 500.790, dur: 4.00 },
  { after: 'N051', start: 550.260, dur: 3.00 },
  { after: 'N058', start: 611.140, dur: 4.00 },
  { after: 'N059', start: 625.530, dur: 4.00 },
  { after: 'N061', start: 644.182, dur: 3.00 },
  { after: 'N067', start: 706.382, dur: 3.00 },
  { after: 'N068', start: 719.982, dur: 4.00 },
  { after: 'N070a', start: 783.212, dur: 3.00 },
  { after: 'N071', start: 792.542, dur: 4.00 },
  { after: 'N074', start: 838.122, dur: 4.00 },
  { after: 'N077', start: 867.852, dur: 3.00 },
  { after: 'N078', start: 879.802, dur: 4.00 },
  { after: 'N079c', start: 978.052, dur: 10.00 },
  { after: 'N079e', start: 1029.402, dur: 12.00 },
  { after: 'N079h', start: 1078.682, dur: 4.00 },
  { after: 'N083b', start: 1108.962, dur: 4.00 },
  { after: 'N083d', start: 1146.522, dur: 6.00 },
  { after: 'N083f', start: 1190.342, dur: 6.00 },
  { after: 'N083h', start: 1238.392, dur: 6.00 },
  { after: 'N083j', start: 1273.572, dur: 5.00 },
  { after: 'N083l', start: 1301.842, dur: 4.00 },
  { after: 'N083n', start: 1329.152, dur: 5.00 },
  { after: 'N083p', start: 1347.472, dur: 4.00 },
  { after: 'N084', start: 1359.802, dur: 4.00 },
  { after: 'N085', start: 1372.972, dur: 4.00 },
  { after: 'N086', start: 1383.562, dur: 4.00 },
  { after: 'N087', start: 1394.662, dur: 4.00 }
];

window.A11.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A11.camScale = (t, t0, tEnd, maxZoom = 1.028) => {
  const p = window.A11.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A11.calcHTML = (displayStr, activeKey = '') => {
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

window.A11.qaCard = (stage, sc, note, q, a, ans, tone = 'sage', sub = '') => {
  window.A11.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  const cCls = tone === 'coral' ? 'c-coral' : 'c-sage';
  const hiCls = tone === 'coral' ? 'hi-coral' : 'hi-sage';
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
    <div class="card-box" style="width:940px;text-align:center;">
      <div class="keyline c-ivory">${q}</div>
    </div>
    ${ans ? `<div class="card-box ${hiCls}" style="width:940px;text-align:center;">
      <div class="hero ${cCls}">${a}</div>
      ${sub ? `<div class="label c-slate" style="margin-top:6px;">${sub}</div>` : ''}
    </div>` : `<div class="label c-slate">Your call</div>`}
  </div>`;
};

// Pure geometric 5-Milestone Export Trail SVG (ZERO <text> inside SVG)
// active: 1..5 (1=Order/IEC, 2=Declare/EDF, 3=Ship, 4=Money In, 5=EDPMS Closed)
window.A11.trailSVG = (opts = {}) => {
  const { active = 1, doneCount = 0, warn = false, title = '', sub = '' } = opts;
  const xs = [90, 270, 450, 630, 810];
  let links = '';
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 28;
    const x2 = xs[i + 1] - 28;
    const lit = i < doneCount;
    links += `<line x1="${x1}" y1="70" x2="${x2}" y2="70" stroke="${lit ? '#62C79B' : '#4A6075'}" stroke-width="5" stroke-linecap="round"/>`;
    links += `<polygon points="${x2 + 2},70 ${x2 - 12},62 ${x2 - 12},78" fill="${lit ? '#62C79B' : '#E8B05C'}"/>`;
  }
  let nodes = '';
  for (let i = 0; i < 5; i++) {
    const idx = i + 1;
    const isNow = idx === active;
    const isDone = idx <= doneCount && !isNow;
    const col = isNow ? (warn ? '#E67A68' : '#E8B05C') : isDone ? '#62C79B' : '#4A6075';
    const fill = isNow ? (warn ? '#5C2622' : '#5E441A') : isDone ? '#1E5240' : '#19232D';
    nodes += `<circle cx="${xs[i]}" cy="70" r="${isNow ? 28 : 22}" fill="${fill}" stroke="${col}" stroke-width="4.5"/>`;
    if (isDone) {
      nodes += `<polyline points="${xs[i]-9},70 ${xs[i]-2},77 ${xs[i]+10},62" fill="none" stroke="#62C79B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (isNow && warn) {
      nodes += `<line x1="${xs[i]-8}" y1="62" x2="${xs[i]+8}" y2="78" stroke="#E67A68" stroke-width="4.5" stroke-linecap="round"/>`;
      nodes += `<line x1="${xs[i]+8}" y1="62" x2="${xs[i]-8}" y2="78" stroke="#E67A68" stroke-width="4.5" stroke-linecap="round"/>`;
    } else {
      nodes += `<circle cx="${xs[i]}" cy="70" r="7" fill="${col}"/>`;
    }
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="900" height="128" viewBox="0 0 900 128" style="display:block;margin:0 auto;">
      ${links}
      ${nodes}
    </svg>
  </div>`;
};

// Pure geometric 12-Month Realisation Clock Bar SVG (ZERO <text> inside SVG)
window.A11.clockMonthsSVG = (opts = {}) => {
  const { filled = 9, total = 12, tone = 'sage', title = '', sub = '' } = opts;
  const col = tone === 'coral' ? '#E67A68' : tone === 'amber' ? '#E8B05C' : '#62C79B';
  let bars = '';
  for (let i = 0; i < total; i++) {
    const x = 22 + i * 68;
    const on = i < filled;
    bars += `<rect x="${x}" y="26" width="54" height="72" rx="10" fill="${on ? col : '#19232D'}" stroke="${on ? '#F5F0E6' : '#3E5163'}" stroke-width="${on ? 3 : 2}" opacity="${on ? '0.95' : '0.5'}"/>`;
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="860" height="120" viewBox="0 0 860 120" style="display:block;margin:0 auto;">
      ${bars}
    </svg>
  </div>`;
};

window.A11.activeHold = (t) => {
  const hs = window.A11.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A11.renderers = {};

window.A11.setHeader = (chIdx, t) => {
  const ch = window.A11.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A11.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A11.clamp((t / window.A11.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A11.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A11._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A11.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A11.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A11._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A11._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A11.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A11.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A11.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A11.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A11_CAPTIONS || [];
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

window.A11.ambientBackdrop = (t) => {
  if (t >= window.A11.ENDSCREEN_START) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A11.clamp(Number(t) || 0, 0, window.A11.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A11.CHAPTERS.length; i++) {
    const c = window.A11.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A11.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A11.activeHold(ct);
  window.A11.setHeader(chIdx, ct);
  window.A11.setHoldRing(hold, ct);
  if (!hold) window.A11.setNote('', 0);
  window.A11.setDock([]);
  window.A11.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A11.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < window.A11.ENDSCREEN_START) {
      stage.insertAdjacentHTML('afterbegin', window.A11.ambientBackdrop(ct));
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
