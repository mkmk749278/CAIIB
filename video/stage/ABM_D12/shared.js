/**
 * ABM_C03 Clean-Look SVG Stage Renderer ("room" look — v3)
 * Plain dark espresso #0F0D0B, cream ink #F6F1E7, gold = rupee/main, teal = dollar/compared, coral = myth/trap.
 * Pure deterministic function of time t. Zero CSS animations, zero unseeded randomness.
 * Every text >= 32 px (except calculator keys >= 22 px).
 */
(function (root) {
  const T = root.RoomTokens;
  const P = {
    bg: '#0F0D0B',
    panel: '#181410',
    panelSoft: '#221C16',
    ink: '#F6F1E7',
    muted: '#C8BEB0',
    gold: '#E8B05C',
    goldBg: '#271E12',
    goldBorder: '#C7923E',
    teal: '#56C4B8',
    tealBg: '#122422',
    tealBorder: '#3B9B90',
    coral: '#E67A68',
    coralBg: '#2A1714',
    coralBorder: '#C45B4B',
    neutralBg: '#1A1612',
    neutralBorder: '#574C3F',
  };
  const FONT = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/X([\u0304\u0302])(&\w+;|.)?/g, (_, m, c) => 'X<tspan dx="-0.56em" dy="' + (m === '\u0304' ? '-0.22' : '-0.19') + 'em">' + (m === '\u0304' ? '¯' : '\u02c6') + '</tspan><tspan dx="0.16em" dy="' + (m === '\u0304' ? '0.22' : '0.19') + 'em">' + (c || '') + '</tspan>').replace(/x\u0304(&\w+;|.)?/g, (_, c) => 'x<tspan dx="-0.53em" dy="-0.07em">¯</tspan><tspan dx="0.13em" dy="0.07em">' + (c || '') + '</tspan>').replace(/([p\u03b8])\u0302(&\w+;|.)?/g, (_, h, c) => h + '<tspan dx="-0.46em" dy="' + (h === 'p' ? '-0.02' : '-0.19') + 'em">\u02c6</tspan><tspan dx="0.13em" dy="' + (h === 'p' ? '0.02' : '0.19') + 'em">' + (c || '') + '</tspan>');
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function easeOut(u) {
    const c = clamp(u, 0, 1);
    return 1 - Math.pow(1 - c, 3);
  }

  function fade(t, tIn, dur = 0.20) {
    if (t < tIn) return 0;
    return easeOut((t - tIn) / Math.max(0.05, dur));
  }

  function toneStyle(tone) {
    if (tone === 'gold') return { bg: P.goldBg, border: P.goldBorder, fg: P.gold };
    if (tone === 'teal') return { bg: P.tealBg, border: P.tealBorder, fg: P.teal };
    if (tone === 'coral') return { bg: P.coralBg, border: P.coralBorder, fg: P.coral };
    return { bg: P.neutralBg, border: P.neutralBorder, fg: P.ink };
  }

  function wrapText(str, maxChars) {
    const words = String(str || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    for (const w of words) {
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= maxChars) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function renderTextLines(lines, x, yStart, lineH, opts = {}) {
    const {
      size = 36,
      weight = 700,
      fill = P.ink,
      anchor = 'middle',
      strike = false,
      opacity = 1,
    } = opts;
    let out = '';
    for (let i = 0; i < lines.length; i++) {
      const ly = yStart + i * lineH;
      const deco = strike ? ' text-decoration="line-through"' : '';
      out += `<text x="${x}" y="${ly}" text-anchor="${anchor}" font-family=${JSON.stringify(FONT)} font-size="${size}" font-weight="${weight}" fill="${fill}" opacity="${opacity.toFixed(3)}"${deco}>${esc(lines[i])}</text>`;
    }
    return out;
  }

  function renderHeading(t, sc) {
    if (!sc.heading) return '';
    const ht = sc.headingAt != null ? sc.headingAt : sc.t0;
    const op = fade(t, ht, 0.20);
    if (op <= 0.01) return '';
    const col = sc.headingTone ? toneStyle(sc.headingTone).fg : P.gold;
    return `<text x="640" y="74" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="40" font-weight="800" fill="${col}" opacity="${op.toFixed(3)}">${esc(sc.heading)}</text>`;
  }

  // Clean card; only multi-part cards (label+big or label+body) carry data-card="true"
  function renderCard(x, y, w, h, cfg, op, extra = {}) {
    if (op <= 0.01) return '';
    const st = toneStyle(cfg.tone || 'neutral');
    const borderW = cfg.highlight ? 3.5 : 2;
    const stroke = cfg.highlight ? st.fg : st.border;
    const dimOp = cfg.dim ? op * 0.45 : op;
    const dy = (1 - op) * 14;
    let inner = '';
    let isMulti = false;

    const hasSub = Boolean(cfg.sub);
    const hasBig = Boolean(cfg.big);
    const maxCh = Math.max(12, Math.floor((w - 48) / 21));

    if (hasBig && cfg.label) {
      isMulti = true;
      const labelY = hasSub ? y + h * 0.28 : y + h * 0.34;
      const bigY = hasSub ? y + h * 0.60 : y + h * 0.69;
      const subY = y + h * 0.84;
      const bigSize = cfg.bigSize || Math.min(String(cfg.big).length > 12 ? 42 : 56, Math.floor((w - 40) / (0.60 * String(cfg.big).length)));
      inner += `<text x="${x + w / 2}" y="${labelY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(cfg.label)}</text>`;
      inner += `<text x="${x + w / 2}" y="${bigY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${bigSize}" font-weight="800" fill="${cfg.tone === 'neutral' ? P.ink : st.fg}">${esc(cfg.big)}</text>`;
      if (hasSub) {
        inner += `<text x="${x + w / 2}" y="${subY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.ink}">${esc(cfg.sub)}</text>`;
      }
    } else if (cfg.label && cfg.body) {
      isMulti = true;
      const bLines = wrapText(cfg.body, maxCh);
      const totalH = 44 + bLines.length * 42;
      const startY = y + (h - totalH) / 2 + 32;
      inner += `<text x="${x + w / 2}" y="${startY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${st.fg}">${esc(cfg.label)}</text>`;
      inner += renderTextLines(bLines, x + w / 2, startY + 46, 42, {
        size: 32,
        weight: 600,
        fill: P.ink,
        strike: Boolean(cfg.strike),
      });
    } else {
      const txt = cfg.text || cfg.label || cfg.big || '';
      const fSize = cfg.size || 36;
      const lines = wrapText(txt, Math.max(12, Math.floor((w - 48) / (fSize * 0.56))));
      const lineH = Math.round(fSize * 1.28);
      const startY = y + (h - (lines.length - 1) * lineH) / 2 + fSize * 0.35;
      inner += renderTextLines(lines, x + w / 2, startY, lineH, {
        size: fSize,
        weight: cfg.weight || 700,
        fill: cfg.tone === 'neutral' ? P.ink : st.fg,
        strike: Boolean(cfg.strike),
      });
    }

    let strikeSvg = '';
    if (cfg.strikeLine && extra.strikeProg > 0) {
      const p = easeOut(extra.strikeProg);
      const x1 = x + 28;
      const x2 = x + 28 + (w - 56) * p;
      const my = y + h / 2 + (cfg.label && cfg.body && !cfg.big ? 24 : 0);
      strikeSvg = `<line x1="${x1}" y1="${my}" x2="${x2}" y2="${my}" stroke="${P.coral}" stroke-width="6" stroke-linecap="round"/>`;
    }

    const dcAttr = isMulti ? ' data-card="true"' : '';
    return `<g${dcAttr} opacity="${dimOp.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${st.bg}" stroke="${stroke}" stroke-width="${borderW}"/>
      ${inner}
      ${strikeSvg}
    </g>`;
  }

  function renderHoldOverlay(t, hold) {
    if (!hold) return '';
    if (t < hold.start || t >= hold.end) return '';
    const cx = hold.cx || 1110;
    const cy = hold.cy || 652;
    const r = hold.r || 44;
    let out = root.RoomCountdown.svg(t, { start: hold.start, end: hold.end, cx, cy, r });
    if (hold.pauseSign) {
      out += `<text x="${cx - 84}" y="${cy + 10}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">Pause if needed</text>`;
    }
    return out;
  }

  // 1. CORRIDOR: 3-lane LAF corridor diagram — zero text overlaps!
  function renderCorridor(t, sc) {
    let svg = renderHeading(t, sc);
    const items = sc.items || {};
    const x0 = 100, x1 = 1180, w = x1 - x0;
    const yCeil = 188, yMid = 365, yFloor = 542;

    const baseOp = fade(t, sc.t0, 0.22);
    svg += `<rect x="${x0}" y="124" width="${w}" height="466" rx="20" fill="${P.panel}" stroke="${P.neutralBorder}" stroke-width="2" opacity="${baseOp.toFixed(3)}"/>`;

    // Ceiling line (MSF 6.25%) — text ABOVE line at y=168
    if (items.msf && t >= items.msf.t) {
      const op = fade(t, items.msf.t, 0.22);
      svg += `<g opacity="${op.toFixed(3)}">
        <line x1="${x0 + 36}" y1="${yCeil}" x2="${x1 - 36}" y2="${yCeil}" stroke="${P.gold}" stroke-width="6"/>
        <text x="${x0 + 44}" y="${yCeil - 18}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.gold}">${esc(items.msf.label)}</text>
        ${items.msf.sub ? `<text x="${x1 - 44}" y="${yCeil - 18}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.muted}">${esc(items.msf.sub)}</text>` : ''}
      </g>`;
    }

    // Middle line (Policy Repo 6.00%) — text BELOW line at y=412
    if (items.repo && t >= items.repo.t) {
      const op = fade(t, items.repo.t, 0.22);
      svg += `<g opacity="${op.toFixed(3)}">
        <line x1="${x0 + 36}" y1="${yMid}" x2="${x1 - 36}" y2="${yMid}" stroke="${P.gold}" stroke-width="5" stroke-dasharray="14 10"/>
        <text x="${x0 + 44}" y="${yMid + 44}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.gold}">${esc(items.repo.label)}</text>
        ${items.repo.sub ? `<text x="${x1 - 44}" y="${yMid + 44}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.muted}">${esc(items.repo.sub)}</text>` : ''}
      </g>`;
    }

    // Symmetric ±25 bps label cleanly in lower lane (y=476)
    if (items.band && t >= items.band.t) {
      const op = fade(t, items.band.t, 0.22);
      svg += `<text x="${x1 - 44}" y="476" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.ink}" opacity="${op.toFixed(3)}">${esc(items.band.text)}</text>`;
    }

    // Floor line (SDF 5.75%) — text ABOVE floor line at y=524, left-aligned
    if (items.sdf && t >= items.sdf.t) {
      const op = fade(t, items.sdf.t, 0.22);
      const showSub = items.sdf.sub && (!items.sdf.subAt || t >= items.sdf.subAt);
      svg += `<g opacity="${op.toFixed(3)}">
        <line x1="${x0 + 36}" y1="${yFloor}" x2="${x1 - 36}" y2="${yFloor}" stroke="${P.teal}" stroke-width="6"/>
        <text x="${x0 + 44}" y="${yFloor - 18}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.teal}">${esc(items.sdf.label)}</text>
        ${showSub ? `<text x="${x1 - 44}" y="${yFloor - 18}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.muted}">${esc(items.sdf.sub)}</text>` : ''}
      </g>`;
    }

    // WACR pill sits in upper open lane (y=282 -> climbs to y=248 on climbAt): ZERO overlap with any text!
    if (items.wacr && t >= items.wacr.t) {
      const op = fade(t, items.wacr.t, 0.22);
      let wy = 286;
      if (items.wacr.climbAt && t >= items.wacr.climbAt) {
        const p = easeOut((t - items.wacr.climbAt) / 0.7);
        wy = 286 - p * 44;
      }
      const wLabel = (items.wacr.label2 && items.wacr.label2At && t >= items.wacr.label2At)
        ? items.wacr.label2
        : items.wacr.label;
      const wx = 640;
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${wx - 210}" y="${wy - 30}" width="420" height="60" rx="30" fill="${P.goldBg}" stroke="${P.gold}" stroke-width="3"/>
        <text x="${wx}" y="${wy + 11}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.ink}">${esc(wLabel)}</text>
      </g>`;
    }

    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      svg += `<text x="640" y="652" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'gold').fg}" opacity="${op.toFixed(3)}">${esc(sc.foot.text)}</text>`;
    }
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 2. CARDS
  function pickStage(base, stages, t) {
    let out = base;
    if (Array.isArray(stages)) {
      for (const st of stages) {
        if (st && typeof st.t === 'number' && t >= st.t && st.text) out = st.text;
      }
    }
    return out;
  }

  function smallLines(c) {   // every small line a card gets, in order, however it was written down
    const all = [[c.t, c.sub]];
    for (const n of [2, 3, 4, 5, 6, 7, 8]) if (c['sub' + n] && c['sub' + n + 'At']) all.push([c['sub' + n + 'At'], c['sub' + n]]);
    for (const q of [...(c.cues || []), ...(c.subStages || [])]) all.push([q.t, q.text]);
    return all.filter((q) => q[1]).sort((x, y) => x[0] - y[0]);
  }
  function renderRowsCard(x, y, w, h, c, cfg, t, op, rowMax, pitch) {   // a long fact takes two lines, never smaller letters (ABM C25)
    const st = toneStyle(c.tone || 'neutral'), big = String(cfg.big || ''), mid = x + w / 2, two = pitch > 80, rh = pitch - 12;
    const all = smallLines(c).filter((q) => q[0] <= t).slice(-rowMax);
    const size = Math.min(big.length > 12 ? 42 : 54, Math.floor((w - 40) / (0.60 * Math.max(1, big.length))));
    let g = `<g data-card="true" opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${st.bg}" stroke="${st.border}" stroke-width="2.5"/>`;
    if (c.label) g += `<text x="${mid}" y="${y + 48}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(c.label)}</text>`;
    g += `<text x="${mid}" y="${y + (c.label ? 112 : 84)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${size}" font-weight="800" fill="${c.tone === 'neutral' ? P.ink : st.fg}">${esc(big)}</text>`;
    all.forEach((q, i) => {
      const ry = y + (c.label ? 136 : 116) + i * pitch, now = i === all.length - 1, ro = fade(t, q[0], 0.22), L = rowLines(q[1], w);
      g += `<g ${now ? '' : 'data-skip-word-count="1"'} opacity="${ro.toFixed(3)}"><rect x="${x + 10}" y="${ry}" width="${w - 20}" height="${rh}" rx="12" fill="${now ? st.border : P.panelSoft}" fill-opacity="${now ? 0.45 : 0.6}" stroke="${now ? st.fg : P.neutralBorder}" stroke-width="${now ? 2.5 : 1.5}"/><text text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="${now ? 700 : 600}" fill="${now ? P.ink : P.muted}">${L.map((l, k) => `<tspan x="${mid}" y="${ry + rh / 2 + 11 + (k - (L.length - 1) / 2) * 40}">${esc(l)}</tspan>`).join('')}</text></g>`;
    });
    return g + '</g>';
  }
  function rowLines(text, w) {
    const s = String(text), room = Math.floor((w - 36) / 16.2);
    if (s.length <= room || !s.includes(' ')) return [s];
    let best = 0;
    const dot = [...s.matchAll(/ [·→—] /g)].map((m) => m.index).filter((i) => i <= room && s.length - i - 3 <= room).sort((a, b) => Math.abs(a - s.length / 2) - Math.abs(b - s.length / 2))[0];
    if (dot) return s[dot + 1] === '→' ? [s.slice(0, dot), s.slice(dot + 1)] : [s.slice(0, dot + 2), s.slice(dot + 3)];
    for (let i = 0; i < s.length; i++) if (s[i] === ' ' && Math.abs(i - s.length / 2) < Math.abs(best - s.length / 2)) best = i;
    return [s.slice(0, best), s.slice(best + 1)];
  }

  function renderCards(t, sc) {
    let svg = renderHeading(t, sc);
    const cards = sc.cards || [];
    const n = cards.length;
    const hasFoot = Boolean(sc.foot && t >= sc.foot.t);
    const topY = sc.heading ? 124 : 90;
    const availH = hasFoot ? 450 : 500;
    const rows = cards.some((c) => smallLines(c).length > 1) && n <= 3;
    const rowMax = Math.min(hasFoot ? 3 : 4, Math.max(3, ...cards.map((c) => smallLines(c).length)));

    for (let i = 0; i < n; i++) {
      const c = cards[i];
      if (t < c.t) continue;
      const op = fade(t, c.t, 0.20);
      let x, y, w, h;
      if (n === 1) {
        w = 920; h = 290; x = 180; y = topY + (availH - h) / 2;
      } else if (n === 2) {
        w = 510; h = 340;
        x = 110 + i * 550;
        y = topY + (availH - h) / 2;
      } else if (n === 3) {
        w = 340; h = 350;
        x = 100 + i * 370;
        y = topY + (availH - h) / 2;
      } else {
        w = 515; h = 205;
        const col = i % 2, row = Math.floor(i / 2);
        x = 105 + col * 555;
        y = topY + 12 + row * 230;
      }
      if (rows && n === 3) { w = 396; x = 30 + i * 412; } // long lines need the room
      const pitch = rows && cards.some((k) => smallLines(k).some((q) => rowLines(q[1], w).length > 1)) ? 98 : 76, rowsHere = pitch > 80 ? Math.min(3, rowMax) : rowMax;
      if (rows) { h = (cards.some((k) => k.label) ? 148 : 128) + rowsHere * pitch; y = topY + (availH - h) / 2; }
      const strikeProg = c.strikeAt && t >= c.strikeAt ? (t - c.strikeAt) / 0.35 : 0;
      const activeCfg = Object.assign({}, c);
      if (c.body2 && c.body2At && t >= c.body2At) activeCfg.body = c.body2;
      if (c.body3 && c.body3At && t >= c.body3At) activeCfg.body = c.body3;
      if (c.sub2 && c.sub2At && t >= c.sub2At) activeCfg.sub = c.sub2;
      if (c.sub3 && c.sub3At && t >= c.sub3At) activeCfg.sub = c.sub3;
      if (c.sub4 && c.sub4At && t >= c.sub4At) activeCfg.sub = c.sub4;
      if (c.subStages) activeCfg.sub = pickStage(activeCfg.sub, c.subStages, t);
      if (c.big2 && c.big2At && t >= c.big2At) activeCfg.big = c.big2;
      if (c.highlightAt && t >= c.highlightAt) {
        activeCfg.highlight = true;
        if (c.highlightTone) activeCfg.tone = c.highlightTone;
      }
      if (c.dimAt && t >= c.dimAt) activeCfg.dim = true;
      if (rows) svg += renderRowsCard(x, y, w, h, c, activeCfg, t, op, rowsHere, pitch); else
      svg += renderCard(x, y, w, h, activeCfg, op, { strikeProg });
    }

    if (hasFoot) {
      const op = fade(t, sc.foot.t, 0.20);
      const ft = toneStyle(sc.foot.tone || 'gold').fg;
      let fText = sc.foot.text;
      if (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) fText = sc.foot.text2;
      if (sc.foot.text3 && sc.foot.text3At && t >= sc.foot.text3At) fText = sc.foot.text3;
      if (sc.foot.text4 && sc.foot.text4At && t >= sc.foot.text4At) fText = sc.foot.text4;
      if (sc.foot.text4 && sc.foot.text4At && t >= sc.foot.text4At) fText = sc.foot.text4;
      if (sc.foot.stages) fText = pickStage(fText, sc.foot.stages, t);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${ft}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }


  function pickTimed(t, baseText, pairs, cues) {
    let bestT = -1;
    let bestText = baseText;
    for (const [at, txt] of pairs) {
      if (txt && at != null && t >= at && at >= bestT) { bestT = at; bestText = txt; }
    }
    if (Array.isArray(cues)) {
      for (const q of cues) {
        if (q && q.text && q.t != null && t >= q.t && q.t >= bestT) { bestT = q.t; bestText = q.text; }
      }
    }
    return bestText;
  }

  // 3. TRAP
  function renderTrap(t, sc) {
    let svg = renderHeading(t, sc);
    const myth = sc.myth;
    const truth = sc.truth;
    if (myth && t >= myth.t) {
      const op = fade(t, myth.t, 0.20);
      const sp = myth.strikeAt && t >= myth.strikeAt ? (t - myth.strikeAt) / 0.32 : 0;
      const cfg = Object.assign({ tone: 'coral', strikeLine: sp > 0 && !(myth.body2 && t >= myth.body2At) }, myth);
      if (myth.body2 && myth.body2At && t >= myth.body2At) cfg.body = myth.body2;
      svg += renderCard(150, 140, 980, 175, cfg, op, { strikeProg: sp });
    }
    if (truth && t >= truth.t) {
      const op = fade(t, truth.t, 0.22);
      const cfg = Object.assign({ tone: 'gold', highlight: true }, truth);
      if (truth.body2 && truth.body2At && t >= truth.body2At) { cfg.body = truth.body2; cfg.sub = truth.body2; }
      if (truth.body3 && truth.body3At && t >= truth.body3At) { cfg.body = truth.body3; cfg.sub = truth.body3; }
      svg += renderCard(150, 360, 980, 210, cfg, op);
    }
    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      let fText = sc.foot.text;
      if (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) fText = sc.foot.text2;
      if (sc.foot.text3 && sc.foot.text3At && t >= sc.foot.text3At) fText = sc.foot.text3;
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="700" fill="${toneStyle(sc.foot.tone || 'teal').fg}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
    }
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 4. AUCTION: VRR multiple-price bid stack (single-line rows without data-card)
  function renderAuction(t, sc) {
    let svg = renderHeading(t, sc);
    const rows = sc.rows || [];
    const xLeft = 100, rowW = 1080, startY = 126, rowH = 96, gap = 18;

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (t < r.t) continue;
      const op = fade(t, r.t, 0.20);
      const y = startY + i * (rowH + gap);
      const isRejected = r.rejectAt && t >= r.rejectAt;
      const isFilled = r.fillAt && t >= r.fillAt;
      const tone = isRejected ? 'coral' : (isFilled ? (r.tone || 'gold') : 'neutral');
      const st = toneStyle(tone);
      const barFrac = isFilled ? (r.allotFrac || 1) : 0;
      const barW = Math.round((rowW - 8) * barFrac);

      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${xLeft}" y="${y}" width="${rowW}" height="${rowH}" rx="14" fill="${st.bg}" stroke="${st.border}" stroke-width="${isFilled || isRejected ? 3 : 2}"/>
        ${barW > 0 ? `<rect x="${xLeft + 4}" y="${y + 4}" width="${barW}" height="${rowH - 8}" rx="11" fill="${st.fg}" opacity="0.16"/>` : ''}
        <text x="${xLeft + 32}" y="${y + 60}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${st.fg}">${esc(r.bank)}</text>
        <text x="${xLeft + 250}" y="${y + 60}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="700" fill="${P.ink}">${esc(r.rate)}</text>
        <text x="${xLeft + 450}" y="${y + 60}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="600" fill="${P.muted}">${esc(r.bid)}</text>
        ${isRejected ? `<text x="${xLeft + rowW - 32}" y="${y + 60}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.coral}">${esc(r.status || 'REJECTED')}</text>` : ''}
        ${isFilled && !isRejected ? `<text x="${xLeft + rowW - 32}" y="${y + 60}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${st.fg}">${esc(r.allotText || '')}</text>` : ''}
      </g>`;
    }

    if (sc.prompt && t >= sc.prompt.t && (!sc.prompt.until || t < sc.prompt.until)) {
      const op = fade(t, sc.prompt.t, 0.20);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${P.gold}" opacity="${op.toFixed(3)}">${esc(sc.prompt.text)}</text>`;
    }
    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'gold').fg}" opacity="${op.toFixed(3)}">${esc(sc.foot.text)}</text>`;
    }
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 5. CALCSUM: Single-line step strips (no data-card on 1-line bars) + RoomCalculator
  function saidLines(o, t) {   // every line this box has shown so far, in order
    const all = [[-1, o.text]];
    for (const n of [2, 3, 4, 5, 6, 7]) if (o['text' + n] && o['text' + n + 'At']) all.push([o['text' + n + 'At'], o['text' + n]]);
    for (const x of [...(o.cues || []), ...(o.stages || [])]) all.push([x.t, x.text]);
    return all.filter((x) => x[0] <= t && x[1]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  }
  const isFig = (x) => /[=₹%]|\d\s*[−+×÷]\s*\d/.test(x || '');
  const numsOf = (x) => String(x).match(/\d[\d.,]*/g) || [];
  function figOf(o, t) {
    const seen = saidLines(o, t), cur = seen.pop();
    return seen.filter((x) => x !== cur && isFig(x)).pop() || '';
  }
  function keptFigures(o, t) {   // the figures the student needs in the pause, each figure once
    const seen = saidLines(o, t), cur = seen.pop();
    let keep = seen.filter((x) => x !== cur && (isFig(x) || numsOf(x).length > 1));
    for (const x of keep.slice()) {
      const rest = new Set(keep.filter((y) => y !== x).concat(cur).flatMap(numsOf));
      if (numsOf(x).every((n) => rest.has(n))) keep = keep.filter((y) => y !== x);
    }
    return keep.slice(-3);
  }
  function renderCalcSum(t, sc) {
    let svg = renderHeading(t, sc);
    const hasCalc = Boolean(sc.calc && t >= sc.calc.t);
    const leftX = hasCalc ? 90 : 140;
    const leftW = hasCalc ? 670 : 1000;

    // 2 Jan 2027: the boxes of a sum fill the board (they stood small at the top of an empty page); the letters are as big as the line allows
    const fitSize = (txt, most) => Math.max(32, Math.min(most, Math.floor((leftW - 48) / (String(txt).length * 0.56))));
    const givenH = (sc.steps || []).length <= 3 ? 108 : 82;
    let yCur = 122;
    if (sc.given && sc.hold && t < sc.hold.end) {
      const keptGiven = (sc.steps || []).some((x) => t >= x.t) ? keptFigures(sc.given, t).slice(-1) : keptFigures(sc.given, t);
      for (const x of keptGiven) {
        svg += `<g data-skip-word-count="1"><rect x="${leftX}" y="${yCur}" width="${leftW}" height="64" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/><text x="${leftX + leftW / 2}" y="${yCur + 43}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(x)}</text></g>`;
        yCur += 74;
      }
    }
    if (sc.given && t >= sc.given.t) {
      const op = fade(t, sc.given.t, 0.20);
      let gText = sc.given.text;
      gText = pickTimed(t, sc.given.text, [[sc.given.text2At,sc.given.text2],[sc.given.text3At,sc.given.text3],[sc.given.text4At,sc.given.text4],[sc.given.text5At,sc.given.text5],[sc.given.text6At,sc.given.text6],[sc.given.text7At,sc.given.text7]], sc.given.cues);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="${givenH}" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/>
        ${figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? `<g data-skip-word-count="1"><text x="${leftX + leftW / 2}" y="${yCur + (givenH > 82 ? 46 : 36)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${givenH > 82 ? fitSize(figOf(sc.given, t), 38) : 32}" font-weight="700" fill="${P.muted}">${esc(figOf(sc.given, t))}</text></g>` : ""}<text x="${leftX + leftW / 2}" y="${yCur + (figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? (givenH > 82 ? 91 : 72) : givenH > 82 ? 68 : 52)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${givenH > 82 ? fitSize(gText, figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? 36 : 44) : 32}" font-weight="700" fill="${P.muted}">${esc(gText)}</text>
      </g>`;
      yCur += givenH + 18;
    }

    if (sc.prompt && t >= sc.prompt.t && (!sc.prompt.until || t < sc.prompt.until)) {
      const op = fade(t, sc.prompt.t, 0.20);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="106" rx="14" fill="${P.goldBg}" stroke="${P.goldBorder}" stroke-width="2.5"/>
        <text x="${leftX + leftW / 2}" y="${yCur + 65}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.ink}">${esc((sc.prompt.text2 && sc.prompt.text2At && t >= sc.prompt.text2At) ? sc.prompt.text2 : sc.prompt.text)}</text>
      </g>`;
    }

    const steps = sc.steps || [];
    const stepGap = steps.length > 4 ? 10 : 18;
    const top0 = 122 + (sc.given ? givenH + 18 : 0), stepH = steps.length > 3 ? (steps.length === 4 ? 92 : 76) : Math.max(108, Math.min(sc.foot ? 146 : 160, Math.floor(((sc.foot ? 612 : 650) - top0 - stepGap * (steps.length - 1)) / Math.max(1, steps.length))));
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      if (t < s.t) continue;
      const op = fade(t, s.t, 0.20);
      const isLatest = (i === steps.length - 1) || (steps[i + 1] && t < steps[i + 1].t);
      const tone = s.tone || (isLatest ? 'gold' : 'neutral');
      const st = toneStyle(tone);
      const dimOp = (!isLatest && s.dimAfter !== false) ? op * 0.58 : op;
      const sy = yCur + i * (stepH + stepGap);
      let sText = s.text;
      sText = pickTimed(t, s.text, [[s.text2At,s.text2],[s.text3At,s.text3]], s.cues);
      const big = stepH > 92, fSize = big ? fitSize(sText, 46) : String(sText).length > 32 ? 32 : 36;
      svg += `<g opacity="${dimOp.toFixed(3)}">
        <rect x="${leftX}" y="${sy}" width="${leftW}" height="${stepH}" rx="14" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3 : 2}"/>
        ${figOf(s, t) ? `<g data-skip-word-count="1"><text x="${leftX + leftW / 2}" y="${sy + stepH / 2 - (big ? 10 : 7)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${big ? fitSize(figOf(s, t), 42) : String(figOf(s, t)).length > 32 ? 32 : 34}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(figOf(s, t))}</text></g>` : ""}<text x="${leftX + leftW / 2}" y="${sy + stepH / 2 + (figOf(s, t) ? (big ? 38 : 32) : big ? 15 : 12)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${figOf(s, t) ? (big ? fitSize(sText, 36) : 32) : fSize}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(sText)}</text>
      </g>`;
    }

    if (hasCalc) {
      const cop = fade(t, sc.calc.t, 0.20);
      svg += `<g opacity="${cop.toFixed(3)}">`;
      svg += root.RoomCalculator.svg(t, {
        presses: sc.calc.presses,
        x: 820,
        y: 132,
        scale: 0.92,
        maxDecimals: 4,
      });
      svg += `</g>`;
    }

    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      let fText = pickTimed(t, sc.foot.text, [[sc.foot.text2At,sc.foot.text2]], sc.foot.cues);
      svg += `<text x="640" y="${steps.filter((x) => t >= x.t).length >= 4 ? 694 : 660}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'coral').fg}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 6. QUESTION
  function renderQuestion(t, sc) {
    let svg = renderHeading(t, sc);
    const qAt = sc.questionAt != null ? sc.questionAt : sc.t0;
    const qOp = fade(t, qAt, 0.20);
    const movedOn = Boolean(sc.answer2 && sc.answer2At && t >= sc.answer2At && !(sc.options || []).length);
    let qStr = sc.question || '';
    qStr = pickTimed(t, sc.question || '', [[sc.question2At,sc.question2],[sc.question3At,sc.question3],[sc.question4At,sc.question4]], sc.qCues);
    const keptLines = []; let show1 = 0;
    if (!sc.foots && !sc.foot) {
      let cur = sc.question || '';
      for (const n of [2, 3, 4, 5]) {
        const q = sc['question' + n], at = sc['question' + n + 'At'];
        if (q && at != null && t >= at) { if (cur && cur !== q) keptLines.push(cur); cur = q; }
      }
      if (cur) qStr = cur;
      const gone = sc.answer2 && sc.answer2At && t >= sc.answer2At && !(sc.options || []).length;
      const show = gone ? [] : (sc.options || []).length ? keptLines.filter((x) => /\d/.test(x)).slice(-1) : keptLines.slice(-3);
      show.forEach((x, i) => {
        const y = (sc.options || []).length ? 112 : show.length > 2 ? 208 - (show.length - 1 - i) * 36 : 202 - (show.length - 1 - i) * 40;
        if ((sc.options || []).length) show1 = 1;
        svg += `<text data-skip-word-count="1" x="640" y="${y}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${x.length > 84 ? 28 : 32}" font-weight="600" fill="${P.muted}">${esc(x)}</text>`;
      });
    }
    const qLines = wrapText(qStr, 42);
    const qStartY = sc.options && sc.options.length ? (show1 ? 168 : 156) : keptLines.length ? 264 : 240;
    if (qOp > 0.01 && !movedOn) {
      svg += renderTextLines(qLines, 640, qStartY, 48, {
        size: 38,
        weight: 800,
        fill: P.ink,
        opacity: qOp,
      });
    }

    if (sc.subPrompt && t >= sc.subPrompt.t && (!sc.revealAt || t < sc.revealAt)) {
      const spOp = fade(t, sc.subPrompt.t, 0.20);
      svg += `<text x="640" y="${(sc.options || []).length === 2 ? 545 : 365}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="700" fill="${P.gold}" opacity="${spOp.toFixed(3)}">${esc(sc.subPrompt.text)}</text>`;
    }

    const revealed = sc.revealAt != null && t >= sc.revealAt;
    const opts = sc.options || [];
    if (opts.length === 2) {
      const y = 310;
      for (let i = 0; i < 2; i++) {
        const o = opts[i];
        if (t < (o.t || sc.t0)) continue;
        const op = fade(t, o.t || sc.t0, 0.20);
        let tone = 'neutral', highlight = false, dim = false;
        if (revealed) {
          if (o.correct) { tone = o.revealTone || 'gold'; highlight = true; }
          else { dim = true; }
        }
        svg += renderCard(110 + i * 550, y, 510, 175, { text: o.text, size: 34, tone, highlight, dim }, op);
      }
    } else if (opts.length >= 3) {
      const yBase = qLines.length > 2 ? 286 : 252;
      const isGrid = opts.length === 4;
      for (let i = 0; i < opts.length; i++) {
        const o = opts[i];
        if (t < (o.t || sc.t0)) continue;
        const op = fade(t, o.t || sc.t0, 0.20);
        let tone = 'neutral', highlight = false, dim = false;
        if (revealed) {
          if (o.correct) { tone = o.revealTone || 'gold'; highlight = true; }
          else if (o.wrongMark) { tone = 'coral'; highlight = true; }
          else { dim = true; }
        }
        if (isGrid) {
          const col = i % 2, row = Math.floor(i / 2);
          svg += renderCard(100 + col * 555, yBase + row * 148, 525, 128, { text: o.text, size: 32, tone, highlight, dim }, op);
        } else {
          svg += renderCard(110, yBase + i * 110, 1060, 92, { text: o.text, size: 32, tone, highlight, dim }, op);
        }
      }
    }

    if (revealed && sc.answer) {
      const aOp = fade(t, sc.revealAt, 0.22);
      let aText = sc.answer;
      aText = pickTimed(t, sc.answer, [[sc.answer2At,sc.answer2],[sc.answer3At,sc.answer3],[sc.answer4At,sc.answer4]], sc.aCues);
      const ay = opts.length === 3 && Boolean(sc.subPrompt) ? 690 : opts.length ? 635 : 445;
      const aTone = sc.answerTone || 'gold';
      if (opts.length) {
        svg += `<text x="640" y="${ay}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${toneStyle(aTone).fg}" opacity="${aOp.toFixed(3)}">${esc(aText)}</text>`;
      } else if ((sc.aCues || []).length) {  // the steps of an answer stay and build up (2 Jan 2027)
        const rows = [{ t: sc.revealAt, text: sc.answer }].concat(sc.aCues), h = Math.min(66, 350 / rows.length), y0 = movedOn ? 270 : 335;
        rows.forEach((r, i) => {
          if (t < r.t) return;
          const last = !rows[i + 1] || t < rows[i + 1].t, op = fade(t, r.t, 0.22), T = toneStyle(aTone);
          svg += `<rect x="230" y="${y0 + i * h}" width="820" height="${h - 10}" rx="12" fill="${T.bg || 'none'}" stroke="${T.fg}" stroke-opacity="${last ? 1 : 0.3}" stroke-width="2" opacity="${op.toFixed(3)}"/>`
            + `<text x="640" y="${y0 + i * h + (h - 10) / 2 + 11}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${last ? T.fg : P.ink}" opacity="${op.toFixed(3)}">${esc(r.text)}</text>`;
        });
      } else {
        svg += renderCard(170, movedOn ? 270 : 390, 940, 165, {
          text: aText,
          size: 38,
          tone: aTone,
          highlight: true,
        }, aOp);
      }
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 7. LIST
  function renderList(t, sc) {
    let svg = renderHeading(t, sc);
    const items = sc.items || [];
    const cols = sc.cols || 1;
    if (cols === 2) {
      const w = 520, h = 128, y0 = 140;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const col = i % 2, row = Math.floor(i / 2);
        let txt = it.text;
        if (it.text2 && it.text2At && t >= it.text2At) txt = it.text2;
        if (it.text3 && it.text3At && t >= it.text3At) txt = it.text3;
        svg += renderCard(100 + col * 560, y0 + row * 150, w, h, {
          text: txt,
          size: 34,
          tone: it.tone || 'gold',
          highlight: Boolean(it.highlight),
        }, op);
      }
    } else {
      const h = items.length <= 3 ? 124 : 96;
      const gap = 20, y0 = 138;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const isLatest = (i === items.length - 1) || (items[i + 1] && t < items[i + 1].t);
        const dim = sc.dimPrev && !isLatest;
        const said = [[it.t, it.text], [it.text2At, it.text2], [it.text3At, it.text3]].filter((q) => q[1] && q[0] != null && q[0] <= t).slice(-2);
        if (said.length > 1) {   // the second line joins the first instead of wiping it out (ABM D02, 2 Jan 2027)
          const st = toneStyle(it.tone || 'gold'), y = y0 + i * (h + gap);
          svg += `<g data-card="true" opacity="${op.toFixed(3)}"><rect x="130" y="${y}" width="1020" height="${h}" rx="18" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3.5 : 2.5}"/>` + said.map((q, k) => `<text x="640" y="${y + h / 2 + 11 + (k - 0.5) * 42}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${k ? st.fg : P.ink}" opacity="${fade(t, q[0], 0.2).toFixed(3)}">${esc(q[1])}</text>`).join('') + '</g>';
          continue;
        }
        svg += renderCard(130, y0 + i * (h + gap), 1020, h, {
          text: (it.text3 && it.text3At && t >= it.text3At) ? it.text3 : ((it.text2 && it.text2At && t >= it.text2At) ? it.text2 : it.text),
          size: 34,
          tone: it.tone || 'gold',
          highlight: isLatest,
          dim,
        }, op);
      }
    }
    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      const ft = (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) ? sc.foot.text2 : sc.foot.text;
      svg += `<text x="640" y="655" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'gold').fg}" opacity="${op.toFixed(3)}">${esc(ft)}</text>`;
    }
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 8. MINDMAP: Full class mind map with 4 concise branches (<= 22 words total!)
  function renderMindMap(t, sc) {
    let svg = renderHeading(t, sc);
    const cx = 640, cy = 385;
    const branches = sc.branches || [];
    const positions = [
      { x: 100, y: 145, w: 410, h: 175, ax: 510, ay: 232 },
      { x: 770, y: 145, w: 410, h: 175, ax: 770, ay: 232 },
      { x: 100, y: 445, w: 410, h: 175, ax: 510, ay: 532 },
      { x: 770, y: 445, w: 410, h: 175, ax: 770, ay: 532 },
    ];

    for (let i = 0; i < branches.length && i < 4; i++) {
      const b = branches[i];
      if (t < b.t) continue;
      const op = fade(t, b.t, 0.22);
      const pos = positions[i];
      const st = toneStyle(b.tone || 'gold');
      svg += `<line x1="${cx}" y1="${cy}" x2="${pos.ax}" y2="${pos.ay}" stroke="${st.fg}" stroke-width="4" opacity="${(op * 0.85).toFixed(3)}"/>`;
    }

    const hubOp = fade(t, sc.t0, 0.22);
    const hubDone = sc.doneAt && t >= sc.doneAt;
    svg += `<g data-card="true" opacity="${hubOp.toFixed(3)}">
      <rect x="${cx - 125}" y="${cy - 52}" width="250" height="104" rx="22" fill="${hubDone ? P.tealBg : P.goldBg}" stroke="${hubDone ? P.teal : P.gold}" stroke-width="3.5"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${hubDone ? P.teal : P.gold}">${esc(sc.center || sc.hubTitle || "Priority Sector")}</text>
      <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.ink}">${hubDone ? 'Complete' : 'Map'}</text>
    </g>`;

    for (let i = 0; i < branches.length && i < 4; i++) {
      const b = branches[i];
      if (t < b.t) {   // the question to answer from memory, until the answer comes
        if (b.ask && t >= b.askAt) { const p = positions[i]; svg += renderCard(p.x, p.y, p.w, i > 1 ? 145 : p.h, { label: b.label, body: b.ask, tone: 'neutral' }, fade(t, b.askAt, 0.22)); }
        continue;
      }
      const op = fade(t, b.t, 0.22);
      const pos = positions[i];
      svg += renderCard(pos.x, pos.y, pos.w, pos.h, {
        label: b.label,
        body: (b.body2 && t >= b.body2At) ? b.body2 : b.body,
        tone: b.tone || 'gold',
        highlight: true,
      }, op);
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 9. SAFE_END: Upper-center safe zone ONLY (x: 320..960, y: 120..350) for YouTube end screen in last 20s!
  function renderSafeEnd(t, sc) {
    const op = fade(t, sc.t0, 0.22);
    if (op <= 0.01) return '';
    const st = toneStyle(sc.tone || 'gold');
    let inner = '';
    if (sc.isBrand) {
      const sub2 = sc.sub2At && t >= sc.sub2At;
      inner += `<text x="640" y="216" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="56" font-weight="800" fill="${P.gold}">OfficerOS</text>`;
      inner += `<text x="640" y="284" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="700" fill="${sub2 ? P.gold : P.ink}">See you in the next class</text>`;
    } else {
      const titleTxt = (sc.title2 && sc.title2At && t >= sc.title2At) ? sc.title2 : (sc.title || '');
      let bodyTxt = sc.body || '';
      bodyTxt = pickTimed(t, sc.body || '', [[sc.body2At,sc.body2],[sc.body3At,sc.body3]], sc.cues);
      inner += `<text x="640" y="180" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.gold}">${esc(titleTxt)}</text>`;
      const lines = wrapText(bodyTxt, 30);
      inner += renderTextLines(lines, 640, 232, 42, { size: 32, weight: 700, fill: P.ink });
    }
    return `<g data-card="true" opacity="${op.toFixed(3)}">
      <rect x="330" y="128" width="620" height="214" rx="20" fill="${st.bg}" stroke="${st.fg}" stroke-width="3"/>
      ${inner}
    </g>`;
  }


  function renderBell(t, sc) {   // tools/stage/bell.py: a normal curve with its marks and shaded parts, the lines beside it
    let svg = renderHeading(t, sc);
    const b = sc.bell || {}, X = (z) => 405 + z * 103, H = 350, Y0 = 560, Y = (z) => Y0 - H * Math.exp(-z * z / 2);
    const arc = (a, z) => { const p = []; for (let i = 0; i <= 60; i++) { const q = a + (z - a) * i / 60; p.push(`${X(q).toFixed(1)},${Y(q).toFixed(1)}`); } return p; };
    if (t >= (b.t || sc.t0)) {
      const op = fade(t, b.t || sc.t0, 0.3);
      svg += `<g data-skip-word-count="1" opacity="${op.toFixed(3)}">`;
      for (const s of b.shade || []) {
        if (t < s.t || (s.to && t >= s.to)) continue;
        const st = toneStyle(s.tone || 'gold');
        svg += `<polygon points="${X(s.a).toFixed(1)},${Y0} ${arc(s.a, s.b).join(' ')} ${X(s.b).toFixed(1)},${Y0}" fill="${st.border || P.gold}" fill-opacity="${(0.42 * fade(t, s.t, 0.3)).toFixed(3)}"/>`;
      }
      svg += `<polyline points="${arc(-3.3, 3.3).join(' ')}" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><line x1="55" y1="${Y0}" x2="755" y2="${Y0}" stroke="${P.muted}" stroke-width="3"/>`;
      for (const m of b.marks || []) {
        if (t < m.t || (m.to && t >= m.to)) continue;
        const o = fade(t, m.t, 0.25).toFixed(3);
        svg += `<g opacity="${o}"><line x1="${X(m.z)}" y1="${Y0 + 8}" x2="${X(m.z)}" y2="${Y(m.z)}" stroke="${P.muted}" stroke-width="3" stroke-dasharray="8 7"/><text x="${X(m.z)}" y="${Y0 + 44}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.ink}">${esc(m.text)}</text>${m.sub ? `<text x="${X(m.z)}" y="${Y0 + 82}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.muted}">${esc(m.sub)}</text>` : ''}</g>`;
      }
      for (const s of b.shade || []) {
        if (!s.text || t < (s.textAt || s.t) || (s.to && t >= s.to)) continue;
        const z = s.tx != null ? s.tx : (s.a + s.b) / 2;
        svg += `<text x="${X(z).toFixed(1)}" y="${(Y0 - H * (s.ty != null ? s.ty : 0.16)).toFixed(1)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.ink}" opacity="${fade(t, s.textAt || s.t, 0.25).toFixed(3)}">${esc(s.text)}</text>`;
      }
      svg += '</g>';
    }
    const rows = [...(sc.given ? [{ ...sc.given, tone: 'neutral' }] : []), ...(sc.steps || [])], n = rows.length, gap = 14, h = Math.min(112, Math.floor((508 - gap * (n - 1)) / n));
    const live = rows.filter((r) => t >= r.t).length - 1;
    rows.forEach((r, i) => {
      if (t < r.t) return;
      const now = i === live, L = String(r.text).split('\n').flatMap((x) => wrapText(x, 25)), y = 126 + i * (h + gap);
      svg += renderCard(780, y, 450, h, { text: '', tone: now ? r.tone || 'gold' : 'neutral' }, fade(t, r.t, 0.2));
      const one = renderTextLines(L, 1005, y + h / 2 + 11 - (L.length - 1) * 18, 36, { size: 32, weight: 700, fill: now ? P.ink : P.muted, opacity: fade(t, r.t, 0.2) });
      svg += now ? one : `<g data-skip-word-count="1">${one}</g>`;
    });
    return svg;
  }


  function renderScatter(t, sc) {   // tools/stage/draw.py: dots on two axes, the lines beside them
    let svg = renderHeading(t, sc);
    const b = sc.scatter || {}, X = (v) => 130 + v * 590, Y = (v) => 545 - v * 395, F = JSON.stringify(FONT);
    if (t >= (b.t || sc.t0)) {
      svg += `<g data-skip-word-count="1" opacity="${fade(t, b.t || sc.t0, 0.3).toFixed(3)}"><polyline points="110,140 110,565 740,565" fill="none" stroke="${P.muted}" stroke-width="4"/>`;
      if (b.x) svg += `<text x="425" y="612" text-anchor="middle" font-family=${F} font-size="32" font-weight="700" fill="${P.muted}">${esc(b.x)}</text>`;
      if (b.y) svg += `<text x="72" y="352" text-anchor="middle" transform="rotate(-90 72 352)" font-family=${F} font-size="32" font-weight="700" fill="${P.muted}">${esc(b.y)}</text>`;
      for (const s of b.sets || []) {
        if (t < s.t || (s.to && t >= s.to)) continue;
        const c = toneStyle(s.tone || 'teal').border || P.gold;
        if (s.line) svg += `<line x1="${X(s.line[0])}" y1="${Y(s.line[1])}" x2="${X(s.line[2])}" y2="${Y(s.line[3])}" stroke="${P.muted}" stroke-width="3" stroke-dasharray="10 9" opacity="${fade(t, s.t + (s.step || 0.15) * s.pts.length, 0.4).toFixed(3)}"/>`;
        s.pts.forEach((p, i) => { const a = s.t + i * (s.step || 0.15); if (t >= a) svg += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="14" fill="${p[2] ? P.coral : c}" opacity="${fade(t, a, 0.2).toFixed(3)}"/>`; });
      }
      svg += '</g>';
    }
    const rows = sc.steps || [], n = Math.max(rows.length, 3), gap = 14, h = Math.min(112, Math.floor((508 - gap * (n - 1)) / n)), live = rows.filter((r) => t >= r.t).length - 1;
    rows.forEach((r, i) => {
      if (t < r.t) return;
      const now = i === live, L = String(r.text).split('\n').flatMap((x) => wrapText(x, 25)), y = 126 + i * (h + gap), o = fade(t, r.t, 0.2);
      svg += renderCard(780, y, 450, h, { text: '', tone: now ? r.tone || 'gold' : 'neutral' }, o);
      const one = renderTextLines(L, 1005, y + h / 2 + 11 - (L.length - 1) * 18, 36, { size: 32, weight: 700, fill: now ? P.ink : P.muted, opacity: o });
      svg += now ? one : `<g data-skip-word-count="1">${one}</g>`;
    });
    return svg;
  }

  function renderTable(t, sc) {   // tools/stage/draw.py: a table that fills row by row
    let svg = renderHeading(t, sc);
    const R = [...(sc.head ? [{ t: sc.t0, cells: sc.head, top: 1 }] : []), ...sc.rows], n = Math.max(R.length, 5), h = Math.min(78, Math.floor(500 / n)), F = JSON.stringify(FONT);
    const k = Math.max(...R.map((r) => r.cells.length)), x0 = 70, w0 = sc.first || 270, w = (1140 - w0) / (k - 1), live = sc.rows.filter((r) => t >= r.t).length - 1;
    R.forEach((r, i) => {
      if (t < r.t) return;
      const o = fade(t, r.t, 0.25), y = 122 + i * h, now = !r.top && i - (sc.head ? 1 : 0) === live, st = toneStyle(now ? r.tone || 'gold' : 'neutral');
      svg += `<g data-skip-word-count="1" opacity="${o.toFixed(3)}">`;
      if (now) svg += `<rect x="${x0}" y="${y + 3}" width="1140" height="${h - 6}" rx="10" fill="${st.border || P.gold}" fill-opacity="0.22" stroke="${st.border || P.gold}" stroke-width="2"/>`;
      else svg += `<line x1="${x0}" y1="${y + h}" x2="${x0 + 1140}" y2="${y + h}" stroke="${P.muted}" stroke-opacity="0.35" stroke-width="2"/>`;
      r.cells.forEach((c, j) => {
        const at = Array.isArray(c) ? c[0] : r.t, s = Array.isArray(c) ? c[1] : c;
        if (t < at || s === '') return;
        svg += `<text x="${j ? x0 + w0 + (j - 0.5) * w : x0 + 20}" y="${y + h / 2 + 12}" text-anchor="${j ? 'middle' : 'start'}" font-family=${F} font-size="34" font-weight="${j === 0 || j === k - 1 ? 800 : 600}" fill="${r.top ? P.muted : j === k - 1 && sc.head ? P.gold : P.ink}" opacity="${fade(t, at, 0.25).toFixed(3)}">${esc(s)}</text>`;
      });
      svg += '</g>';
    });
    return svg;
  }

  function renderScene(t, sc) {
    let body = `<rect x="0" y="0" width="1280" height="720" fill="${P.bg}"/>`;
    if (T && typeof T.defsSvg === 'function') {
      body = T.defsSvg() + body;
    }
    switch (sc.kind) {
      case 'corridor': body += renderCorridor(t, sc); break;
      case 'cards':    body += renderCards(t, sc); break;
      case 'trap':     body += renderTrap(t, sc); break;
      case 'auction':  body += renderAuction(t, sc); break;
      case 'calcSum':  body += renderCalcSum(t, sc); break;
      case 'question': body += renderQuestion(t, sc); break;
      case 'list':     body += renderList(t, sc); break;
      case 'mindMap':  body += renderMindMap(t, sc); break;
      case 'bell':     body += renderBell(t, sc); break;
      case 'scatter':  body += renderScatter(t, sc); break;
      case 'table':    body += renderTable(t, sc); break;
      case 'safeEnd':  body += renderSafeEnd(t, sc); break;
      default:         body += renderCards(t, sc); break;
    }
    return body;
  }

  root.ABM_D12Shared = { renderScene, P };
})(window);
