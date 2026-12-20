// A09 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A09 = window.A09 || {};

window.A09.DURATION = 1537.139;
window.A09.ENDSCREEN_START = 1508.713;

window.A09.CHAPTERS = [
  { id: 1, tag: 'CH 1 · THE RULE BOOK',          start: 0.000,    end: 208.880 },
  { id: 2, tag: 'CH 2 · THE CHECKING CLOCK',     start: 208.880,  end: 478.340 },
  { id: 3, tag: 'CH 3 · THREE DOCUMENTS',        start: 478.340,  end: 658.070 },
  { id: 4, tag: 'CH 4 · THE DATE CALENDAR',      start: 658.070,  end: 1057.650 },
  { id: 5, tag: 'CH 5 · GETTING THE MONEY BACK', start: 1057.650, end: 1219.890 },
  { id: 6, tag: 'CH 6 · EXAM ROUND & CLOSE',     start: 1219.890, end: 1537.139 },
];

window.A09.HOLDS = [
  { after: 'N003',  start: 36.480,   dur: 4.0 },
  { after: 'N004',  start: 47.810,   dur: 4.0 },
  { after: 'N006',  start: 62.990,   dur: 3.0 },
  { after: 'N013',  start: 137.770,  dur: 3.0 },
  { after: 'N015',  start: 186.570,  dur: 3.0 },
  { after: 'N016',  start: 198.550,  dur: 4.0 },
  { after: 'N018',  start: 212.740,  dur: 3.0 },
  { after: 'N020',  start: 224.200,  dur: 4.0 },
  { after: 'N024',  start: 256.730,  dur: 4.0 },
  { after: 'N031',  start: 367.630,  dur: 3.0 },
  { after: 'N035',  start: 440.680,  dur: 4.0 },
  { after: 'N037',  start: 457.240,  dur: 3.0 },
  { after: 'N038',  start: 468.940,  dur: 4.0 },
  { after: 'N040',  start: 485.100,  dur: 3.0 },
  { after: 'N043',  start: 534.070,  dur: 3.0 },
  { after: 'N047',  start: 574.220,  dur: 3.0 },
  { after: 'N051',  start: 618.600,  dur: 4.0 },
  { after: 'N053',  start: 632.780,  dur: 3.0 },
  { after: 'N054',  start: 645.940,  dur: 4.0 },
  { after: 'N056',  start: 663.299,  dur: 3.0 },
  { after: 'N059',  start: 700.589,  dur: 5.0 },
  { after: 'N067',  start: 785.969,  dur: 4.0 },
  { after: 'N073',  start: 841.299,  dur: 3.0 },
  { after: 'N074',  start: 855.659,  dur: 4.0 },
  { after: 'N075b', start: 924.649,  dur: 10.0 },
  { after: 'N075d', start: 969.599,  dur: 8.0 },
  { after: 'N075f', start: 1009.399, dur: 12.0 },
  { after: 'N076',  start: 1060.799, dur: 3.0 },
  { after: 'N077',  start: 1071.729, dur: 3.0 },
  { after: 'N082',  start: 1137.779, dur: 3.0 },
  { after: 'N085',  start: 1170.989, dur: 3.0 },
  { after: 'N087',  start: 1196.849, dur: 3.0 },
  { after: 'N088',  start: 1206.329, dur: 3.0 },
  { after: 'N089b', start: 1259.299, dur: 6.0 },
  { after: 'N089d', start: 1296.049, dur: 6.0 },
  { after: 'N089f', start: 1327.179, dur: 6.0 },
  { after: 'N089h', start: 1354.763, dur: 8.0 },
  { after: 'N089j', start: 1388.053, dur: 10.0 },
  { after: 'N089l', start: 1431.973, dur: 5.0 },
  { after: 'N094',  start: 1450.153, dur: 5.0 },
  { after: 'N095',  start: 1460.903, dur: 4.0 },
  { after: 'N096',  start: 1470.853, dur: 4.0 },
  { after: 'N097',  start: 1481.393, dur: 4.0 },
  { after: 'N098',  start: 1498.753, dur: 4.0 },
];

window.A09.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A09.easeOut = (x) => {
  const u = window.A09.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A09.tw = (t, t0, dur = 0.45) => window.A09.easeOut((t - t0) / Math.max(0.001, dur));
window.A09.camScale = (t, t0, tEnd, maxZoom = 1.028) => {
  const p = window.A09.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A09.calcHTML = (displayStr, activeKey = '') => {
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

window.A09.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A09.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A09.setDock([]);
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

// Pure geometric 7-shelf UCP 600 Bookshelf SVG (ZERO <text> inside SVG)
window.A09.shelfSVG = (opts = {}) => {
  const { active = [], title = '', sub = '' } = opts;
  const set = new Set(active);
  const cols = ['#69B3E7','#E8B05C','#62C79B','#62C79B','#E8B05C','#E67A68','#8D99A6'];
  let rows = '';
  for (let i = 1; i <= 7; i++) {
    const y = 16 + (i - 1) * 24;
    const hi = set.has(i);
    const op = set.size === 0 ? '0.65' : (hi ? '1' : '0.22');
    const col = hi ? cols[i - 1] : '#475A6E';
    rows += `<rect x="70" y="${y}" width="500" height="14" rx="5" fill="${col}" opacity="${op}"/>`;
    if (hi) {
      rows += `<circle cx="48" cy="${y + 7}" r="6" fill="${cols[i - 1]}"/>`;
    }
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="640" height="190" viewBox="0 0 640 190" style="display:block;margin:0 auto;">
      <rect x="60" y="6" width="520" height="178" rx="10" fill="#151D25" stroke="#3B4D60" stroke-width="3"/>
      ${rows}
    </svg>
  </div>`;
};

// Pure geometric 5-slot Banking-Day Scrutiny Clock SVG (ZERO <text> inside SVG)
window.A09.clock5SVG = (opts = {}) => {
  const { filled = 0, tone = 'amber', title = '', sub = '' } = opts;
  const col = tone === 'sage' ? '#62C79B' : tone === 'coral' ? '#E67A68' : '#E8B05C';
  let slots = '';
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 156;
    const on = i < filled;
    slots += `<rect x="${x}" y="24" width="132" height="84" rx="14" fill="${on ? col : '#19232D'}" stroke="${on ? '#F5F0E6' : '#41556A'}" stroke-width="${on ? 4 : 2.5}" opacity="${on ? '1' : '0.55'}"/>`;
    slots += `<circle cx="${x + 66}" cy="66" r="${on ? 16 : 9}" fill="${on ? '#12171C' : '#324455'}"/>`;
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="840" height="132" viewBox="0 0 840 132" style="display:block;margin:0 auto;">
      ${slots}
    </svg>
  </div>`;
};

// Pure geometric Calendar Strip SVG (7 day boxes, ZERO <text> inside SVG)
// states: 'idle' | 'ship' (blue) | 'expiry' (amber) | 'closed' (slate-hatched) | 'storm' (coral) | 'valid' (sage)
window.A09.calStripSVG = (opts = {}) => {
  const { states = ['idle','idle','idle','idle','idle','idle','idle'], arrowFrom = -1, arrowTo = -1, title = '', sub = '' } = opts;
  const fillMap = {
    idle: '#1A242E',
    ship: '#254C6B',
    expiry: '#6E5020',
    closed: '#2B3540',
    storm: '#6B2C26',
    valid: '#1F5C47',
  };
  const strokeMap = {
    idle: '#3D5165',
    ship: '#69B3E7',
    expiry: '#E8B05C',
    closed: '#8D99A6',
    storm: '#E67A68',
    valid: '#62C79B',
  };
  let boxes = '';
  for (let i = 0; i < states.length; i++) {
    const x = 24 + i * 116;
    const st = states[i] || 'idle';
    boxes += `<rect x="${x}" y="22" width="100" height="86" rx="12" fill="${fillMap[st] || '#1A242E'}" stroke="${strokeMap[st] || '#3D5165'}" stroke-width="${st === 'idle' ? 2.5 : 4.5}"/>`;
    if (st === 'closed' || st === 'storm') {
      boxes += `<line x1="${x + 18}" y1="38" x2="${x + 82}" y2="92" stroke="${strokeMap[st]}" stroke-width="4" stroke-linecap="round"/>`;
      boxes += `<line x1="${x + 82}" y1="38" x2="${x + 18}" y2="92" stroke="${strokeMap[st]}" stroke-width="4" stroke-linecap="round"/>`;
    } else if (st === 'valid') {
      boxes += `<polyline points="${x + 30},66 ${x + 46},82 ${x + 74},48" fill="none" stroke="#62C79B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (st === 'expiry' || st === 'ship') {
      boxes += `<circle cx="${x + 50}" cy="65" r="14" fill="${strokeMap[st]}"/>`;
    }
  }
  let arrow = '';
  if (arrowFrom >= 0 && arrowTo >= 0) {
    const x1 = 24 + arrowFrom * 116 + 50;
    const x2 = 24 + arrowTo * 116 + 50;
    arrow = `<path d="M ${x1} 118 Q ${(x1 + x2) / 2} 152 ${x2} 118" fill="none" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
             <polygon points="${x2},110 ${x2 - 9},126 ${x2 + 9},126" fill="#62C79B"/>`;
  }
  return `<div class="card-box" style="width:1000px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="848" height="156" viewBox="0 0 848 156" style="display:block;margin:0 auto;">
      ${boxes}
      ${arrow}
    </svg>
  </div>`;
};

// Pure geometric Nostro / Reimbursement Flow SVG (3 banks: Issuing -> Reimbursing NY -> Claiming India)
window.A09.nostroSVG = (opts = {}) => {
  const { active = 0, showAuth = false, showClaim = false, noDocs = false, title = '', sub = '' } = opts;
  const xs = [160, 480, 800];
  let nodes = '';
  for (let i = 0; i < 3; i++) {
    const n = i + 1;
    const hi = active === n;
    const fill = hi ? '#E8B05C' : n === 2 ? '#1F3A4D' : '#1D2935';
    const stroke = hi ? '#F5F0E6' : n === 2 ? '#69B3E7' : '#62C79B';
    nodes += `<circle cx="${xs[i]}" cy="78" r="${hi ? 28 : 22}" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>`;
  }
  const authLine = showAuth
    ? `<line x1="190" y1="54" x2="446" y2="54" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
       <polygon points="458,54 440,44 440,64" fill="#E8B05C"/>`
    : `<line x1="190" y1="54" x2="450" y2="54" stroke="#304152" stroke-width="3" stroke-dasharray="8 8"/>`;
  const claimLine = showClaim
    ? `<line x1="770" y1="102" x2="514" y2="102" stroke="#62C79B" stroke-width="6" stroke-linecap="round"/>
       <polygon points="502,102 520,92 520,112" fill="#62C79B"/>`
    : `<line x1="770" y1="102" x2="510" y2="102" stroke="#304152" stroke-width="3" stroke-dasharray="8 8"/>`;
  const docCross = noDocs
    ? `<rect x="456" y="18" width="48" height="34" rx="5" fill="#2A1F22" stroke="#E67A68" stroke-width="3"/>
       <line x1="452" y1="14" x2="508" y2="56" stroke="#E67A68" stroke-width="5" stroke-linecap="round"/>`
    : '';
  return `<div class="card-box" style="width:1020px;padding:18px 24px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="960" height="148" viewBox="0 0 960 148" style="display:block;margin:0 auto;">
      ${authLine}
      ${claimLine}
      ${nodes}
      ${docCross}
    </svg>
  </div>`;
};

// Pure geometric Courier / Envelope in Transit SVG (Art. 35 Story beat)
window.A09.courierSVG = (opts = {}) => {
  const { lost = false, title = '', sub = '' } = opts;
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="860" height="140" viewBox="0 0 860 140" style="display:block;margin:0 auto;">
      <line x1="80" y1="98" x2="780" y2="98" stroke="#3D5165" stroke-width="4" stroke-dasharray="12 10"/>
      <circle cx="110" cy="70" r="24" fill="#1F5C47" stroke="#62C79B" stroke-width="4"/>
      <circle cx="750" cy="70" r="24" fill="#2D4152" stroke="#E8B05C" stroke-width="4"/>
      <rect x="380" y="34" width="100" height="62" rx="8" fill="${lost ? '#2E1E20' : '#25394A'}" stroke="${lost ? '#E67A68' : '#69B3E7'}" stroke-width="4" stroke-dasharray="${lost ? '8 6' : 'none'}"/>
      <polyline points="384,38 430,68 476,38" fill="none" stroke="${lost ? '#E67A68' : '#69B3E7'}" stroke-width="4"/>
      ${lost ? `<line x1="370" y1="26" x2="490" y2="104" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>` : ''}
    </svg>
  </div>`;
};

window.A09.NON_QUESTION_HOLDS = new Set(['N013', 'N031', 'N077', 'N085']);

window.A09.activeHold = (t) => {
  const hs = window.A09.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (window.A09.NON_QUESTION_HOLDS.has(h.after)) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A09.renderers = {};

window.A09.setHeader = (chIdx, t) => {
  const ch = window.A09.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A09.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A09.clamp((t / window.A09.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A09.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A09._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A09.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A09.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A09._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A09._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A09.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A09.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A09.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A09.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A09_CAPTIONS || [];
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

window.A09.ambientBackdrop = (t) => {
  if (t >= window.A09.ENDSCREEN_START) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A09.clamp(Number(t) || 0, 0, window.A09.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A09.CHAPTERS.length; i++) {
    const c = window.A09.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A09.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A09.activeHold(ct);
  window.A09.setHeader(chIdx, ct);
  window.A09.setHoldRing(hold, ct);
  if (!hold) window.A09.setNote('', 0);
  window.A09.setDock([]);
  window.A09.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A09.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < window.A09.ENDSCREEN_START) {
      stage.insertAdjacentHTML('afterbegin', window.A09.ambientBackdrop(ct));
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
