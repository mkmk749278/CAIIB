// A10 pure-function stage engine (zero CSS animations, zero Date.now(), zero Math.random())
window.A10 = window.A10 || {};

window.A10.DURATION = 1271.577;
window.A10.ENDSCREEN_START = 1245.670;

window.A10.CHAPTERS = [
  { id: 1, tag: 'CH 1 · READ THE CASE',       start: 0.000,   end: 317.450 },
  { id: 2, tag: 'CH 2 · FIVE QUESTIONS',      start: 317.450, end: 572.160 },
  { id: 3, tag: 'CH 3 · TWO-SHIPMENT CASE',   start: 572.160, end: 804.370 },
  { id: 4, tag: 'CH 4 · TWO VARIANTS',        start: 804.370, end: 979.300 },
  { id: 5, tag: 'CH 5 · EXAM ROUND & CLOSE',  start: 979.300, end: 1271.577 },
];

// Every hold with dur >= 3.0s from a10_words.json
window.A10.HOLDS = [
  { after: 'N002',  start: 24.220,   dur: 4.50 },
  { after: 'N009a', start: 104.240,  dur: 3.00 },
  { after: 'N011',  start: 121.360,  dur: 3.00 },
  { after: 'N013d', start: 202.320,  dur: 3.00 },
  { after: 'N015',  start: 225.440,  dur: 3.20 },
  { after: 'N016',  start: 236.240,  dur: 5.20 },
  { after: 'N020',  start: 321.060,  dur: 3.10 },
  { after: 'N022',  start: 337.580,  dur: 4.20 },
  { after: 'N025',  start: 371.920,  dur: 6.40 },
  { after: 'N027',  start: 388.820,  dur: 3.90 },
  { after: 'N029',  start: 419.880,  dur: 3.90 },
  { after: 'N033',  start: 469.320,  dur: 4.40 },
  { after: 'N036',  start: 515.500,  dur: 4.30 },
  { after: 'N038',  start: 551.900,  dur: 3.30 },
  { after: 'N039',  start: 561.360,  dur: 4.30 },
  { after: 'N040e', start: 650.380,  dur: 10.60 },
  { after: 'N040g', start: 688.850,  dur: 4.90 },
  { after: 'N040j', start: 735.830,  dur: 4.90 },
  { after: 'N040l', start: 760.850,  dur: 8.30 },
  { after: 'N041',  start: 809.750,  dur: 3.50 },
  { after: 'N044',  start: 833.050,  dur: 4.20 },
  { after: 'N046',  start: 850.250,  dur: 4.30 },
  { after: 'N049',  start: 885.310,  dur: 4.20 },
  { after: 'N053',  start: 931.570,  dur: 3.00 },
  { after: 'N054',  start: 960.230,  dur: 3.30 },
  { after: 'N055',  start: 968.810,  dur: 3.40 },
  { after: 'N058',  start: 998.510,  dur: 3.90 },
  { after: 'N059',  start: 1011.570, dur: 4.30 },
  { after: 'N060b', start: 1050.590, dur: 6.30 },
  { after: 'N060d', start: 1079.750, dur: 6.40 },
  { after: 'N060h', start: 1114.190, dur: 10.30 },
  { after: 'N060j', start: 1155.430, dur: 5.40 },
  { after: 'N060l', start: 1174.270, dur: 5.30 },
  { after: 'N061',  start: 1189.350, dur: 4.40 },
  { after: 'N062',  start: 1202.330, dur: 5.30 },
  { after: 'N063',  start: 1218.290, dur: 5.30 },
];

window.A10.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
window.A10.easeOut = (x) => {
  const u = window.A10.clamp(x, 0, 1);
  return 1 - Math.pow(1 - u, 3);
};
window.A10.camScale = (t, t0, tEnd, maxZoom = 1.028) => {
  const p = window.A10.clamp((t - t0) / Math.max(0.5, tEnd - t0), 0, 1);
  return (1 + (maxZoom - 1) * p).toFixed(4);
};

window.A10.calcHTML = (displayStr, activeKey = '') => {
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

window.A10.qaCard = (stage, sc, note, q, a, ans, tone = 'sage') => {
  window.A10.setNote(note, 1, ans ? (tone === 'coral' ? '#E67A68' : '#62C79B') : '#E8B05C');
  window.A10.setDock([]);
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

// Pure geometric 4-Party LC Relay SVG (ZERO <text> inside SVG)
window.A10.relaySVG = (opts = {}) => {
  const { active = 0, advising = false, broken = false, title = '', sub = '' } = opts;
  const xs = [110, 340, 580, 810];
  const cols = ['#69B3E7', '#E8B05C', '#62C79B', '#F5F0E6'];
  let links = '';
  for (let i = 0; i < 3; i++) {
    const x1 = xs[i] + 30;
    const x2 = xs[i + 1] - 30;
    const isBroken = broken && i === 1;
    links += `<line x1="${x1}" y1="74" x2="${x2}" y2="74" stroke="${isBroken ? '#E67A68' : '#587089'}" stroke-width="5" stroke-dasharray="${isBroken ? '10 8' : 'none'}" stroke-linecap="round"/>`;
    if (isBroken) {
      const mx = (x1 + x2) / 2;
      links += `<line x1="${mx - 14}" y1="58" x2="${mx + 14}" y2="90" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>`;
      links += `<line x1="${mx + 14}" y1="58" x2="${mx - 14}" y2="90" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>`;
    } else {
      links += `<polygon points="${x2 + 2},74 ${x2 - 12},66 ${x2 - 12},82" fill="#E8B05C"/>`;
    }
  }
  let nodes = '';
  for (let i = 0; i < 4; i++) {
    const hi = active === (i + 1);
    nodes += `<circle cx="${xs[i]}" cy="74" r="${hi ? 28 : 22}" fill="${hi ? cols[i] : '#1B2733'}" stroke="${cols[i]}" stroke-width="4.5"/>`;
    nodes += `<circle cx="${xs[i]}" cy="74" r="8" fill="${hi ? '#12171C' : cols[i]}"/>`;
  }
  let adv = '';
  if (advising) {
    adv = `<line x1="340" y1="100" x2="580" y2="128" stroke="#8D99A6" stroke-width="3.5" stroke-dasharray="7 6"/>
           <circle cx="580" cy="128" r="14" fill="#23313F" stroke="#8D99A6" stroke-width="3.5"/>`;
  }
  return `<div class="card-box" style="width:1000px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="920" height="${advising ? 152 : 132}" viewBox="0 0 920 ${advising ? 152 : 132}" style="display:block;margin:0 auto;">
      ${links}
      ${nodes}
      ${adv}
    </svg>
  </div>`;
};

// Pure geometric 5-slot Banking-Day Scrutiny Clock SVG (ZERO <text> inside SVG)
window.A10.clock5SVG = (opts = {}) => {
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

// Pure geometric Date Strip SVG (6 milestones, ZERO <text> inside SVG)
// states: 'idle' | 'ship' | 'present' | 'limit' | 'warn' | 'valid' | 'fail'
window.A10.dateStripSVG = (opts = {}) => {
  const { states = ['idle','idle','idle','idle','idle','idle'], title = '', sub = '' } = opts;
  const fillMap = {
    idle: '#1A242E',
    ship: '#254C6B',
    present: '#1F5C47',
    limit: '#6E5020',
    warn: '#6B2C26',
    valid: '#1F5C47',
    fail: '#6B2C26',
  };
  const strokeMap = {
    idle: '#3D5165',
    ship: '#69B3E7',
    present: '#62C79B',
    limit: '#E8B05C',
    warn: '#E67A68',
    valid: '#62C79B',
    fail: '#E67A68',
  };
  let line = `<line x1="70" y1="68" x2="790" y2="68" stroke="#3D5165" stroke-width="5" stroke-linecap="round"/>`;
  let nodes = '';
  for (let i = 0; i < states.length; i++) {
    const cx = 70 + i * 144;
    const st = states[i] || 'idle';
    const r = st === 'idle' ? 16 : 26;
    nodes += `<circle cx="${cx}" cy="68" r="${r}" fill="${fillMap[st] || '#1A242E'}" stroke="${strokeMap[st] || '#3D5165'}" stroke-width="${st === 'idle' ? 3 : 5}"/>`;
    if (st === 'valid' || st === 'present') {
      nodes += `<polyline points="${cx - 10},68 ${cx - 3},76 ${cx + 11},59" fill="none" stroke="#62C79B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (st === 'fail' || st === 'warn') {
      nodes += `<line x1="${cx - 9}" y1="59" x2="${cx + 9}" y2="77" stroke="#E67A68" stroke-width="4.5" stroke-linecap="round"/>`;
      nodes += `<line x1="${cx + 9}" y1="59" x2="${cx - 9}" y2="77" stroke="#E67A68" stroke-width="4.5" stroke-linecap="round"/>`;
    } else if (st === 'ship' || st === 'limit') {
      nodes += `<circle cx="${cx}" cy="68" r="8" fill="${strokeMap[st]}"/>`;
    }
  }
  return `<div class="card-box" style="width:1000px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="860" height="132" viewBox="0 0 860 132" style="display:block;margin:0 auto;">
      ${line}
      ${nodes}
    </svg>
  </div>`;
};

// Pure geometric Transferable LC Tree SVG (ZERO <text> inside SVG)
window.A10.transferSVG = (opts = {}) => {
  const { showThird = false, blocked = false, title = '', sub = '' } = opts;
  let svg = `
    <circle cx="150" cy="76" r="28" fill="#6E5020" stroke="#E8B05C" stroke-width="4.5"/>
    <line x1="178" y1="68" x2="430" y2="38" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
    <line x1="178" y1="84" x2="430" y2="114" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
    <circle cx="460" cy="38" r="24" fill="#1F5C47" stroke="#62C79B" stroke-width="4.5"/>
    <circle cx="460" cy="114" r="24" fill="#1F5C47" stroke="#62C79B" stroke-width="4.5"/>`;
  if (showThird) {
    svg += `<line x1="486" y1="114" x2="710" y2="114" stroke="${blocked ? '#E67A68' : '#E8B05C'}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
            <circle cx="740" cy="114" r="24" fill="${blocked ? '#4A2020' : '#253444'}" stroke="${blocked ? '#E67A68' : '#8D99A6'}" stroke-width="4.5"/>`;
    if (blocked) {
      svg += `<line x1="584" y1="96" x2="616" y2="132" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>
              <line x1="616" y1="96" x2="584" y2="132" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>`;
    }
  }
  return `<div class="card-box" style="width:980px;padding:18px 26px;">
    ${title ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
      <div class="keyline c-amber">${title}</div>
      <div class="label c-ivory">${sub}</div>
    </div>` : ''}
    <svg width="860" height="152" viewBox="0 0 860 152" style="display:block;margin:0 auto;">
      ${svg}
    </svg>
  </div>`;
};

window.A10.activeHold = (t) => {
  const hs = window.A10.HOLDS;
  for (let i = 0; i < hs.length; i++) {
    const h = hs[i];
    if (h.dur < 3.0) continue;
    if (t >= h.start && t < h.start + h.dur) return h;
  }
  return null;
};

window.A10.renderers = {};

window.A10.setHeader = (chIdx, t) => {
  const ch = window.A10.CHAPTERS[chIdx - 1];
  const tagEl = document.getElementById('hdr-tag');
  const dotsEl = document.getElementById('hdr-dots');
  if (tagEl) tagEl.textContent = ch.tag;
  if (dotsEl) {
    let html = '';
    for (let i = 1; i <= window.A10.CHAPTERS.length; i++) {
      const cls = i < chIdx ? 'hdot done' : i === chIdx ? 'hdot now' : 'hdot';
      html += `<span class="${cls}"></span>`;
    }
    dotsEl.innerHTML = html;
  }
  const fill = document.getElementById('progress-fill');
  if (fill) {
    const pct = window.A10.clamp((t / window.A10.DURATION) * 100, 0, 100);
    fill.style.width = pct.toFixed(3) + '%';
  }
};

window.A10.setNote = (text, opacity = 1, color = '#E8B05C') => {
  if (window.A10._holdActive) return;
  const el = document.getElementById('note-text');
  if (!el) return;
  if (!text || opacity <= 0.01) {
    el.textContent = '';
    el.style.opacity = '0';
  } else {
    el.textContent = text;
    el.style.color = color;
    el.style.opacity = window.A10.clamp(opacity, 0, 1).toFixed(3);
  }
};

window.A10.setHoldRing = (hold, t) => {
  const noteEl = document.getElementById('note-text');
  const pillEl = document.getElementById('hold-pill');
  if (!pillEl) return;
  if (!hold) {
    window.A10._holdActive = false;
    pillEl.style.display = 'none';
    pillEl.innerHTML = '';
    if (noteEl) noteEl.style.display = '';
    return;
  }
  window.A10._holdActive = true;
  if (noteEl) {
    noteEl.textContent = '';
    noteEl.style.display = 'none';
  }
  const frac = window.A10.clamp((t - hold.start) / Math.max(0.1, hold.dur), 0, 1);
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

window.A10.setDock = (pills = []) => {
  const el = document.getElementById('band4');
  if (!el) return;
  if (!pills || pills.length === 0) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = pills.slice(0, 1).map(p => {
    const op = window.A10.clamp(p.op ?? 1, 0, 1);
    if (op <= 0.01) return '';
    return `<div class="dock-pill ${p.tone || ''}" style="opacity:${op.toFixed(3)}">${p.text}</div>`;
  }).join('');
};

window.A10.setCaption = (t) => {
  const el = document.getElementById('cap-pill');
  if (!el) return;
  const caps = window.A10_CAPTIONS || [];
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

window.A10.ambientBackdrop = (t) => {
  if (t >= window.A10.ENDSCREEN_START) return '';
  const phase = Math.floor(t / 3.8) % 3;
  const xPos = phase === 0 ? 22 : phase === 1 ? 50 : 78;
  const col = phase === 1 ? 'rgba(98,199,155,0.22)' : 'rgba(232,176,92,0.22)';
  return `<div style="position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 560px 260px at ${xPos}% 50%, ${col} 0%, transparent 72%);"></div>`;
};

window.renderAt = function(t) {
  const ct = window.A10.clamp(Number(t) || 0, 0, window.A10.DURATION);
  let chIdx = 1;
  for (let i = 0; i < window.A10.CHAPTERS.length; i++) {
    const c = window.A10.CHAPTERS[i];
    if (ct >= c.start && (ct < c.end || i === window.A10.CHAPTERS.length - 1)) {
      chIdx = c.id;
      break;
    }
  }
  const hold = window.A10.activeHold(ct);
  window.A10.setHeader(chIdx, ct);
  window.A10.setHoldRing(hold, ct);
  if (!hold) window.A10.setNote('', 0);
  window.A10.setDock([]);
  window.A10.setCaption(ct);

  const stage = document.getElementById('band3');
  const fn = window.A10.renderers[chIdx];
  if (stage && fn) {
    fn(ct, stage);
    if (ct < window.A10.ENDSCREEN_START) {
      stage.insertAdjacentHTML('afterbegin', window.A10.ambientBackdrop(ct));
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
