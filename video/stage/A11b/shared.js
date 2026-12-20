// A11b pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A11B = window.A11B || {};

window.A11B.DURATION = 1506.736;
window.A11B.ENDSCREEN_START = 1483.000;

window.A11B.CHAPTERS = [
  { id: 1, tag: 'CH 1 · PACKING CREDIT & LIMIT',  start: 0.000,         end: 378.740 },
  { id: 2, tag: 'CH 2 · TIME & LIQUIDATION',      start: 378.740, end: 612.200 },
  { id: 3, tag: 'CH 3 · POST-SHIPMENT CREDIT',    start: 612.200, end: 809.850 },
  { id: 4, tag: 'CH 4 · 5-MARK CASE & PCFC',      start: 809.850, end: 1159.900 },
  { id: 5, tag: 'CH 5 · PAST EXAM & CLOSE',       start: 1159.900, end: 1506.736 },
];

window.A11B.HOLDS = [
  { after: 'N002', start: 18.340, dur: 4.00 },
  { after: 'N006', start: 55.800, dur: 4.00 },
  { after: 'N011', start: 88.530, dur: 4.00 },
  { after: 'N015', start: 151.230, dur: 3.00 },
  { after: 'N020', start: 221.909, dur: 4.00 },
  { after: 'N022', start: 244.360, dur: 12.00 },
  { after: 'N025b', start: 301.500, dur: 8.00 },
  { after: 'N026', start: 345.830, dur: 3.00 },
  { after: 'N027', start: 358.390, dur: 8.00 },
  { after: 'N029', start: 383.920, dur: 3.00 },
  { after: 'N030', start: 391.770, dur: 4.00 },
  { after: 'N038', start: 512.480, dur: 4.00 },
  { after: 'N040', start: 591.860, dur: 3.00 },
  { after: 'N041', start: 600.860, dur: 4.00 },
  { after: 'N043', start: 619.489, dur: 3.00 },
  { after: 'N044', start: 630.829, dur: 4.00 },
  { after: 'N047', start: 669.589, dur: 10.00 },
  { after: 'N052', start: 740.219, dur: 3.00 },
  { after: 'N055', start: 771.289, dur: 3.00 },
  { after: 'N056', start: 779.699, dur: 5.00 },
  { after: 'N057', start: 795.929, dur: 4.00 },
  { after: 'N058b', start: 851.189, dur: 12.00 },
  { after: 'N058d', start: 909.149, dur: 10.00 },
  { after: 'N058f', start: 964.829, dur: 14.00 },
  { after: 'N058h', start: 1024.979, dur: 5.00 },
  { after: 'N059', start: 1058.229, dur: 3.00 },
  { after: 'N065', start: 1138.809, dur: 3.00 },
  { after: 'N066', start: 1148.359, dur: 3.00 },
  { after: 'N071b', start: 1193.909, dur: 6.00 },
  { after: 'N071d', start: 1236.479, dur: 6.00 },
  { after: 'N071f', start: 1274.229, dur: 12.00 },
  { after: 'N071h', start: 1322.085, dur: 8.00 },
  { after: 'N071j', start: 1352.685, dur: 5.00 },
  { after: 'N071l', start: 1393.685, dur: 10.00 },
  { after: 'N071n', start: 1421.385, dur: 4.00 },
  { after: 'N072', start: 1432.285, dur: 4.00 },
  { after: 'N073', start: 1444.485, dur: 4.00 },
  { after: 'N074', start: 1456.035, dur: 4.00 },
  { after: 'N075', start: 1468.705, dur: 4.00 }
];

window.A11B.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A11B.camScale = (t, t0, tEnd, maxZoom = 1.028) => {
  const p = window.A11B.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A11B.calcHTML = (displayStr, activeKey = '') => {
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

window.A11B.qaCard = (stage, sc, note, q, a, ans, tone = 'sage', sub = '') => {
  window.A11B.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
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

// Pure geometric 5-Node Export Finance Pipeline SVG (ZERO <text> inside SVG)
window.A11B.trailSVG = (opts = {}) => {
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

// Pure geometric Limit / Drawdown Bar SVG (ZERO <text> inside SVG)
window.A11B.meterSVG = (opts = {}) => {
  const { segs = [], title = '', sub = '' } = opts;
  const totalW = 860;
  let x = 20;
  let rects = `<rect x="20" y="28" width="${totalW}" height="64" rx="12" fill="#19232D" stroke="#3E5163" stroke-width="2.5"/>`;
  for (const s of segs) {
    const w = Math.max(8, Math.round(totalW * s.pct));
    const col = s.tone === 'coral' ? '#E67A68' : s.tone === 'sage' ? '#62C79B' : '#E8B05C';
    rects += `<rect x="${x}" y="28" width="${w}" height="64" rx="10" fill="${col}" stroke="#12171C" stroke-width="3" opacity="0.92"/>`;
    x += w;
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="900" height="120" viewBox="0 0 900 120" style="display:block;margin:0 auto;">
      ${rects}
    </svg>
  </div>`;
};

// Pure geometric 12-Block Tenure Clock SVG (ZERO <text> inside SVG)
window.A11B.clockSVG = (opts = {}) => {
  const { filled = 12, total = 12, tone = 'sage', title = '', sub = '' } = opts;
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

window.A11B.activeHold = (t) => {
  const hs = window.A11B.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A11B.renderers = {};

window.A11B.setHeader = (chIdx, t) => {
  const ch = window.A11B.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A11B.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A11B.clamp((t / window.A11B.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A11B.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A11B._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A11B.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A11B.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A11B._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A11B._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const rem = Math.max(0, hold.start + hold.dur - t);
  const secs = Math.ceil(rem);
  const frac = window.A11B.clamp(rem / hold.dur, 0, 1);
  const r = 16;
  const circ = 2 * Math.PI * r;
  const dash = (circ * frac).toFixed(2);
  pillEl.style.display = 'inline-flex';
  pillEl.innerHTML = `<svg width="40" height="40" viewBox="0 0 40 40" style="flex:none;">
    <circle cx="20" cy="20" r="${r}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="4"/>
    <circle cx="20" cy="20" r="${r}" fill="none" stroke="#E8B05C" stroke-width="4" stroke-dasharray="${dash} ${circ.toFixed(2)}" transform="rotate(-90 20 20)"/>
  </svg><span style="font-size:32px;font-weight:700;color:#E8B05C;line-height:1;">YOUR CALL · ${secs}s</span>`;
};

window.A11B.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A11B.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A11B.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A11B_CAPTIONS || [];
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

window.A11B.ambientBackdrop = (t) => {
  if (t >= window.A11B.ENDSCREEN_START) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A11B.clamp(Number(t) || 0, 0, window.A11B.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A11B.CHAPTERS.length; i++) {
    const c = window.A11B.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A11B.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A11B.activeHold(ct);
  window.A11B.setHeader(chIdx, ct);
  window.A11B.setHoldRing(hold, ct);
  if (!hold) window.A11B.setNote('', 0);
  window.A11B.setDock([]);
  window.A11B.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A11B.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < window.A11B.ENDSCREEN_START) {
      stage.insertAdjacentHTML('afterbegin', window.A11B.ambientBackdrop(ct));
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
