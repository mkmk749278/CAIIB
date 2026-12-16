window.A01 = (() => {
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * clamp(t);
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOut = (t) => {
    const x = clamp(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function fade(t, s, e, fi = 0.35, fo = 0.35) {
    if (t < s || t > e) return 0;
    const a = fi > 0 ? clamp((t - s) / fi) : 1;
    const b = fo > 0 ? clamp((e - t) / fo) : 1;
    return Math.min(a, b);
  }

  function wipe(t, s, dur = 0.55) {
    return easeOut((t - s) / dur) * 100;
  }

  function styleWipe(pct, op = 1) {
    return `opacity:${op.toFixed(3)};clip-path:inset(0 ${(100 - clamp(pct / 100) * 100).toFixed(1)}% 0 0);`;
  }

  function svgBank(x, y, scale = 1, op = 1, label = 'BANK') {
    if (op <= 0.01) return '';
    return `
      <div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${scale});opacity:${op.toFixed(3)};text-align:center;">
        <svg width="132" height="106" viewBox="0 0 132 106" fill="none">
          <ellipse cx="66" cy="96" rx="54" ry="6" fill="rgba(232,176,92,0.12)"/>
          <polygon points="66,10 14,34 118,34" fill="rgba(232,176,92,0.14)" stroke="#E8B05C" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="20" y="34" width="92" height="7" rx="2" fill="rgba(245,240,230,0.12)" stroke="#F5F0E6" stroke-width="1.6"/>
          <rect x="28" y="43" width="10" height="38" rx="2" fill="rgba(245,240,230,0.10)" stroke="#E8B05C" stroke-width="1.8"/>
          <rect x="50" y="43" width="10" height="38" rx="2" fill="rgba(245,240,230,0.10)" stroke="#E8B05C" stroke-width="1.8"/>
          <rect x="72" y="43" width="10" height="38" rx="2" fill="rgba(245,240,230,0.10)" stroke="#E8B05C" stroke-width="1.8"/>
          <rect x="94" y="43" width="10" height="38" rx="2" fill="rgba(245,240,230,0.10)" stroke="#E8B05C" stroke-width="1.8"/>
          <rect x="16" y="81" width="100" height="8" rx="2" fill="rgba(232,176,92,0.16)" stroke="#E8B05C" stroke-width="1.8"/>
          <circle cx="66" cy="23" r="4.5" fill="#E8B05C"/>
        </svg>
        ${label ? `<div class="sans" style="margin-top:4px;font-size:12px;font-weight:700;letter-spacing:0.16em;color:#E8B05C;">${label}</div>` : ''}
      </div>`;
  }

  function svgPerson(x, y, role, title, sub, op = 1, accent = '#E8B05C') {
    if (op <= 0.01) return '';
    const shirt = role === 'exporter' ? '#2D5A4C' : role === 'importer' ? '#5A3A3A' : '#32485E';
    const prop = role === 'exporter'
      ? `<rect x="64" y="54" width="22" height="28" rx="3" fill="#F5F0E6" stroke="#62C79B" stroke-width="1.8"/><line x1="69" y1="62" x2="81" y2="62" stroke="#1E2730" stroke-width="1.8"/><line x1="69" y1="68" x2="81" y2="68" stroke="#1E2730" stroke-width="1.8"/><circle cx="78" cy="76" r="3.5" fill="#62C79B"/>`
      : `<rect x="62" y="58" width="26" height="18" rx="3" fill="#F5F0E6" stroke="${accent}" stroke-width="1.8"/><polyline points="62,59 75,69 88,59" fill="none" stroke="${accent}" stroke-width="1.6"/>`;
    return `
      <div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);opacity:${op.toFixed(3)};text-align:center;width:190px;">
        <svg width="96" height="92" viewBox="0 0 96 92" fill="none">
          <circle cx="48" cy="46" r="38" fill="rgba(245,240,230,0.04)" stroke="rgba(245,240,230,0.12)" stroke-width="1.2"/>
          <path d="M22 80 C22 61, 74 61, 74 80" fill="${shirt}" stroke="${accent}" stroke-width="2"/>
          <circle cx="48" cy="36" r="14" fill="#E6B89C" stroke="#F5F0E6" stroke-width="1.6"/>
          <path d="M34 33 C36 22, 60 22, 62 33" fill="#2A3038"/>
          ${role === 'father' ? `<circle cx="43" cy="36" r="3.5" stroke="#1E2730" stroke-width="1.3" fill="none"/><circle cx="53" cy="36" r="3.5" stroke="#1E2730" stroke-width="1.3" fill="none"/><line x1="46.5" y1="36" x2="49.5" y2="36" stroke="#1E2730" stroke-width="1.3"/>` : ''}
          ${prop}
        </svg>
        ${title ? `<div class="hand" style="font-size:26px;color:#F5F0E6;margin-top:2px;">${title}</div>` : ''}
        ${sub ? `<div class="sans" style="font-size:13px;color:${accent};font-weight:600;margin-top:2px;">${sub}</div>` : ''}
      </div>`;
  }

  function svgFlowArc(x1, y1, x2, y2, prog, color = '#62C79B', label = '$', op = 1) {
    if (op <= 0.01 || prog <= 0.01) return '';
    const p = clamp(prog);
    const mx = (x1 + x2) / 2;
    const my = Math.min(y1, y2) - 68;
    const bx = (1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * mx + p * p * x2;
    const by = (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * my + p * p * y2;
    return `
      <svg style="position:absolute;inset:0;width:1280px;height:720px;opacity:${op.toFixed(3)};pointer-events:none;">
        <path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2.4" stroke-dasharray="7 6" opacity="0.65"/>
        <circle cx="${x2}" cy="${y2}" r="4.5" fill="${color}"/>
        <g transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
          <rect x="-18" y="-11" width="36" height="22" rx="4" fill="#162129" stroke="${color}" stroke-width="2"/>
          <text x="0" y="5" text-anchor="middle" fill="${color}" font-family="DMSans, sans-serif" font-size="13" font-weight="700">${label}</text>
        </g>
      </svg>`;
  }

  function svgThinkingRing(x, y, prog, label = 'YOUR CALL', op = 1) {
    if (op <= 0.01) return '';
    const r = 34;
    const c = 2 * Math.PI * r;
    const dash = c * (1 - clamp(prog));
    return `
      <div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);opacity:${op.toFixed(3)};text-align:center;">
        <svg width="88" height="88" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r="${r}" fill="rgba(18,23,28,0.65)" stroke="rgba(232,176,92,0.22)" stroke-width="4"/>
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="#E8B05C" stroke-width="4" stroke-linecap="round"
            stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}" transform="rotate(-90 44 44)"/>
        </svg>
        <div class="sans" style="font-size:11px;font-weight:700;letter-spacing:0.14em;color:#E8B05C;margin-top:2px;">${label}</div>
      </div>`;
  }

  function svgStrike(x, y, w, h, prog, op = 1) {
    if (op <= 0.01 || prog <= 0.01) return '';
    const len = Math.hypot(w, h) + 20;
    const off = len * (1 - clamp(prog));
    return `
      <svg style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:visible;opacity:${op.toFixed(3)};pointer-events:none;">
        <line x1="-6" y1="${h - 4}" x2="${w + 6}" y2="4" stroke="#E67A68" stroke-width="4.2" stroke-linecap="round"
          stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
      </svg>`;
  }

  function svgCircle(x, y, w, h, prog, color = '#62C79B', op = 1) {
    if (op <= 0.01 || prog <= 0.01) return '';
    const rx = w / 2 + 12;
    const ry = h / 2 + 8;
    const perim = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
    const off = perim * (1 - clamp(prog));
    return `
      <svg style="position:absolute;left:${x - 12}px;top:${y - 8}px;width:${w + 24}px;height:${h + 16}px;overflow:visible;opacity:${op.toFixed(3)};pointer-events:none;">
        <ellipse cx="${rx}" cy="${ry}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"
          stroke-dasharray="${perim.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
      </svg>`;
  }

  function renderLadder(x, y, opts = {}) {
    const {
      active = null,
      activeColor = 'amber',
      rates = null,
      visibleRungs = ['bill_sell', 'tt_sell', 'interbank', 'tt_buy', 'bill_buy'],
      dimOthers = false,
      op = 1,
      scale = 1,
    } = opts;
    if (op <= 0.01) return '';
    const defs = [
      { key: 'bill_sell', label: 'Bill Selling', side: 'SELL ↑' },
      { key: 'tt_sell',   label: 'TT Selling',   side: 'SELL ↑' },
      { key: 'interbank', label: 'Interbank <span class="sans" style="font-size:15px;font-weight:600;letter-spacing:0.04em;">(Bid / Ask)</span>', side: 'MKT' },
      { key: 'tt_buy',    label: 'TT Buying',    side: 'BUY ↓' },
      { key: 'bill_buy',  label: 'Bill Buying',  side: 'BUY ↓' },
    ];
    const rows = defs.map(r => {
      if (!visibleRungs.includes(r.key)) {
        return `<div class="ladder-rung" style="opacity:0.08;"><span class="hand" style="font-size:24px;">&nbsp;</span></div>`;
      }
      const isAct = active === r.key;
      const cls = isAct ? `active-${activeColor}` : (dimOthers && active ? 'dim' : '');
      const col = isAct
        ? (activeColor === 'sage' ? '#62C79B' : activeColor === 'coral' ? '#E67A68' : '#E8B05C')
        : (r.key === 'interbank' ? '#E8B05C' : '#F5F0E6');
      const val = rates && rates[r.key] ? rates[r.key] : '';
      return `
        <div class="ladder-rung ${cls}">
          <span class="hand" style="font-size:25px;color:${col};">${r.label}</span>
          <span class="sans" style="font-size:15px;font-weight:700;color:${val ? col : 'rgba(141,153,166,0.55)'};">${val || r.side}</span>
        </div>`;
    }).join('');

    return `
      <div class="ladder-wrap" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${scale});opacity:${op.toFixed(3)};">
        ${rows}
      </div>`;
  }

  return {
    clamp, lerp, easeOut, easeInOut, fade, wipe, styleWipe,
    svgBank, svgPerson, svgFlowArc, svgThinkingRing, svgStrike, svgCircle, renderLadder
  };
})();
