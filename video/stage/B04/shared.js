(function (root) {
  const C = {
    bg: '#0F0D0B',
    cardBg: '#1C1915',
    cardStroke: '#3D362D',
    cream: '#F6F1E7',
    muted: '#B8AFA1',
    gold: '#E6B84C',
    goldLight: '#F3D179',
    goldDeep: '#2A2212',
    teal: '#4FB3A2',
    tealLight: '#7AD4C4',
    tealDeep: '#122723',
    coral: '#E26D5C',
    coralLight: '#F29486',
    coralDeep: '#2B1614',
  };

  function clamp(v, lo = 0, hi = 1) { return Math.max(lo, Math.min(hi, v)); }
  function easeOut(u) { u = clamp(u); return 1 - Math.pow(1 - u, 3); }
  function step(t, t0, dur = 0.35) { return easeOut((t - t0) / dur); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function defs() {
    return `<defs>
      <linearGradient id="b04GoldFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#332814"/>
        <stop offset="100%" stop-color="#211A0D"/>
      </linearGradient>
      <linearGradient id="b04TealFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#142E2A"/>
        <stop offset="100%" stop-color="#0E1F1C"/>
      </linearGradient>
      <linearGradient id="b04CoralFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#331815"/>
        <stop offset="100%" stop-color="#21100E"/>
      </linearGradient>
      <linearGradient id="b04DarkFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#221E19"/>
        <stop offset="100%" stop-color="#171411"/>
      </linearGradient>
      <filter id="b04Shadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.45"/>
      </filter>
    </defs>`;
  }

  function heading(title, sub = '', p = 1) {
    const op = clamp(p).toFixed(3);
    const dy = ((1 - clamp(p)) * 10).toFixed(1);
    let out = `<g transform="translate(0,${dy})" opacity="${op}">`;
    out += `<text x="640" y="72" text-anchor="middle" fill="${C.cream}" font-size="44" font-weight="800" font-family="DM Sans">${esc(title)}</text>`;
    if (sub) {
      out += `<text x="640" y="120" text-anchor="middle" fill="${C.goldLight}" font-size="32" font-weight="600" font-family="DM Sans">${esc(sub)}</text>`;
    }
    out += `</g>`;
    return out;
  }

  function toneStyle(tone) {
    if (tone === 'gold') return { fill: 'url(#b04GoldFill)', stroke: C.gold, ink: C.goldLight };
    if (tone === 'teal') return { fill: 'url(#b04TealFill)', stroke: C.teal, ink: C.tealLight };
    if (tone === 'coral') return { fill: 'url(#b04CoralFill)', stroke: C.coral, ink: C.coralLight };
    return { fill: 'url(#b04DarkFill)', stroke: C.cardStroke, ink: C.cream };
  }

  // Overlap-proof card: calculates non-overlapping baselines for 1, 2, or 3 text lines
  function card(opts) {
    const { x, y, w, h, head = '', body = '', big = '', tone = 'dark', p = 1, dim = false, strike = false, strikeP = 0 } = opts;
    if (p <= 0.01) return '';
    const st = toneStyle(tone);
    const op = (clamp(p) * (dim ? 0.48 : 1)).toFixed(3);
    const dy = ((1 - clamp(p)) * 14).toFixed(1);
    const cx = x + w / 2;
    const hasBoth = Boolean(head && (body || big));
    let out = `<g ${hasBoth ? 'data-card="1"' : ''} transform="translate(0,${dy})" opacity="${op}" filter="url(#b04Shadow)">`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${st.fill}" stroke="${st.stroke}" stroke-width="3"/>`;
    if (big && head && body) {
      // 3 rows: requires h >= 195 for zero overlap
      const bigFs = h >= 220 ? 56 : 46;
      const y1 = y + 46;
      const y2 = y + Math.round(h * 0.56);
      const y3 = y + h - 24;
      out += `<text x="${cx}" y="${y1}" text-anchor="middle" fill="${st.ink}" font-size="32" font-weight="700" font-family="DM Sans">${esc(head)}</text>`;
      out += `<text x="${cx}" y="${y2}" text-anchor="middle" fill="${C.cream}" font-size="${bigFs}" font-weight="900" font-family="DM Sans">${esc(big)}</text>`;
      out += `<text x="${cx}" y="${y3}" text-anchor="middle" fill="${C.muted}" font-size="32" font-weight="600" font-family="DM Sans">${esc(body)}</text>`;
    } else if (big && head) {
      // 2 rows with big number: space generously
      const bigFs = h >= 175 ? 58 : 46;
      const y1 = y + Math.round(h * 0.34);
      const y2 = y + Math.round(h * 0.78);
      out += `<text x="${cx}" y="${y1}" text-anchor="middle" fill="${st.ink}" font-size="32" font-weight="700" font-family="DM Sans">${esc(head)}</text>`;
      out += `<text x="${cx}" y="${y2}" text-anchor="middle" fill="${C.cream}" font-size="${bigFs}" font-weight="900" font-family="DM Sans">${esc(big)}</text>`;
    } else if (head && body) {
      // 2 equal-size rows: requires h >= 120
      const y1 = y + Math.round(h * 0.38);
      const y2 = y + Math.round(h * 0.76);
      out += `<text x="${cx}" y="${y1}" text-anchor="middle" fill="${st.ink}" font-size="34" font-weight="800" font-family="DM Sans">${esc(head)}</text>`;
      out += `<text x="${cx}" y="${y2}" text-anchor="middle" fill="${C.cream}" font-size="32" font-weight="600" font-family="DM Sans">${esc(body)}</text>`;
    } else {
      const txt = big || head || body;
      const fs = big ? 60 : 36;
      out += `<text x="${cx}" y="${y + Math.round(h / 2 + fs * 0.34)}" text-anchor="middle" fill="${st.ink}" font-size="${fs}" font-weight="800" font-family="DM Sans">${esc(txt)}</text>`;
    }
    if (strike && strikeP > 0.02) {
      const x1 = x + 28;
      const x2 = x1 + (w - 56) * clamp(strikeP);
      const cy = y + Math.round(h / 2);
      out += `<line x1="${x1}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${cy}" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/>`;
    }
    out += `</g>`;
    return out;
  }

  function arrow(x1, y1, x2, y2, tone = 'gold', p = 1, label = '') {
    if (p <= 0.01) return '';
    const col = tone === 'teal' ? C.teal : tone === 'coral' ? C.coral : C.gold;
    const u = clamp(p);
    const ex = x1 + (x2 - x1) * u;
    const ey = y1 + (y2 - y1) * u;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 16;
    const ax1 = ex - hl * Math.cos(ang - 0.45);
    const ay1 = ey - hl * Math.sin(ang - 0.45);
    const ax2 = ex - hl * Math.cos(ang + 0.45);
    const ay2 = ey - hl * Math.sin(ang + 0.45);
    let out = `<g opacity="${u.toFixed(3)}">`;
    out += `<line x1="${x1}" y1="${y1}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`;
    if (u > 0.3) {
      out += `<polygon points="${ex.toFixed(1)},${ey.toFixed(1)} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="${col}"/>`;
    }
    if (label && u > 0.5) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 20;
      out += `<text x="${mx}" y="${my}" text-anchor="middle" fill="${col}" font-size="32" font-weight="700" font-family="DM Sans">${esc(label)}</text>`;
    }
    out += `</g>`;
    return out;
  }

  function pauseRing(t, holdStart, holdDur) {
    if (t < holdStart || t > holdStart + holdDur) return '';
    const rem = Math.max(0, Math.ceil(holdStart + holdDur - t));
    const frac = clamp((t - holdStart) / holdDur);
    const cx = 1140, cy = 96, r = 42;
    const circ = 2 * Math.PI * r;
    const dash = circ * (1 - frac);
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1A1713" stroke="#3D362D" stroke-width="6"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.gold}" stroke-width="6"
        stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round"
        transform="rotate(-90 ${cx} ${cy})"/>
      <text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="${C.goldLight}" font-size="34" font-weight="800" font-family="DM Sans">${rem}s</text>
    </g>`;
  }

  function barRow(x, y, maxW, h, pct, label, valText, tone = 'gold', p = 1, dim = false) {
    if (p <= 0.01) return '';
    const u = clamp(p);
    const op = (u * (dim ? 0.45 : 1)).toFixed(3);
    const col = tone === 'teal' ? C.teal : tone === 'coral' ? C.coral : C.gold;
    const bw = Math.max(12, maxW * clamp(pct) * u);
    return `<g opacity="${op}">
      <text x="${x}" y="${y + Math.round(h * 0.68)}" fill="${C.cream}" font-size="32" font-weight="700" font-family="DM Sans">${esc(label)}</text>
      <rect x="${x + 370}" y="${y + 8}" width="${maxW}" height="${h - 16}" rx="12" fill="#1E1A15" stroke="#363027" stroke-width="2"/>
      <rect x="${x + 370}" y="${y + 8}" width="${bw.toFixed(1)}" height="${h - 16}" rx="12" fill="${col}"/>
      <text x="${x + 370 + maxW + 24}" y="${y + Math.round(h * 0.68)}" fill="${col}" font-size="36" font-weight="800" font-family="DM Sans">${esc(valText)}</text>
    </g>`;
  }

  // Pause question screen: supports staggered option reveal when optionTimes is provided!
  // All options styled identically so no answer is ever hinted during a hold!
  function pauseQuestion(opts) {
    const { t, holdStart, holdDur, title, lines = [], options = [], optionTimes = null, given = '', lineTimes = null } = opts;
    let out = heading(title, given || '', 1);
    let cy = given ? 168 : 140;
    lines.forEach((ln, idx) => {
      const lp = lineTimes && lineTimes[idx] !== undefined ? step(t, lineTimes[idx], 0.3) : 1;
      if (lp > 0.01) {
        out += `<text x="640" y="${cy + 36}" text-anchor="middle" fill="${C.cream}" font-size="36" font-weight="700" font-family="DM Sans" opacity="${lp.toFixed(3)}">${esc(ln)}</text>`;
      }
      cy += 52;
    });
    if (options.length > 0) {
      const cols = options.length <= 2 ? options.length : 2;
      const bw = cols === 2 ? 490 : 760;
      const bh = 96;
      const gapX = 36, gapY = 26;
      const totalW = cols * bw + (cols - 1) * gapX;
      const sx = (1280 - totalW) / 2;
      const sy = Math.max(cy + 24, 295);
      options.forEach((opt, i) => {
        const op = optionTimes && optionTimes[i] !== undefined ? step(t, optionTimes[i], 0.3) : 1;
        if (op <= 0.01) return;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bx = sx + col * (bw + gapX);
        const by = sy + row * (bh + gapY);
        out += `<g opacity="${op.toFixed(3)}" filter="url(#b04Shadow)">
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="url(#b04DarkFill)" stroke="${C.cardStroke}" stroke-width="3"/>
          <text x="${bx + bw / 2}" y="${by + 60}" text-anchor="middle" fill="${C.cream}" font-size="34" font-weight="700" font-family="DM Sans">${esc(opt)}</text>
        </g>`;
      });
    }
    if (holdStart !== undefined && holdDur) {
      out += pauseRing(t, holdStart, holdDur);
    }
    return out;
  }

  function answerCard(opts) {
    const { title, answer, detail = '', tone = 'gold', t, t0, detailT = null } = opts;
    const p = step(t, t0, 0.35);
    const showDetail = detail && (detailT === null || t >= detailT);
    let out = heading(title, '', 1);
    out += card({
      x: 180, y: 185, w: 920, h: showDetail ? 260 : 210,
      head: 'Answer',
      big: answer,
      body: showDetail ? detail : '',
      tone,
      p,
    });
    return out;
  }

  // Clean subtle visual accent bar that grows on each new sentence within a scene (zero fake sweeping; strictly step-wise per sentence)
  function sentenceProgress(t, sentStarts) {
    let idx = 0;
    for (let i = 0; i < sentStarts.length; i++) {
      if (t >= sentStarts[i]) idx = i;
    }
    const frac = sentStarts.length > 1 ? (idx + 1) / sentStarts.length : 1;
    const w = Math.round(1120 * frac);
    return `<g data-scenery="1">
      <rect x="80" y="688" width="1120" height="8" rx="4" fill="#231F1A"/>
      <rect x="80" y="688" width="${w}" height="8" rx="4" fill="#5A4B33"/>
    </g>`;
  }

  root.B04 = {
    C, clamp, easeOut, step, esc, defs, heading, card, arrow,
    pauseRing, barRow, pauseQuestion, answerCard, sentenceProgress,
  };
})(window);
