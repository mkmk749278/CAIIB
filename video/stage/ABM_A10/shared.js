/**
 * C02b Clean-Look SVG Stage Renderer ("room" look — v3)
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
      .replace(/"/g, '&quot;').replace(/x\u0304(&\w+;|.)?/g, (_, c) => 'x<tspan dx="-0.53em" dy="-0.07em">¯</tspan><tspan dx="0.13em" dy="0.07em">' + (c || '') + '</tspan>');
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
  function renderCards(t, sc) {
    let svg = renderHeading(t, sc);
    const cards = sc.cards || [];
    const n = cards.length;
    const hasFoot = Boolean(sc.foot && t >= sc.foot.t);
    const topY = sc.heading ? 124 : 90;
    const hasSub = Boolean(sc.subBeats && sc.subBeats.length);
    const availH = hasSub ? 310 : (hasFoot ? 450 : 500);

    for (let i = 0; i < n; i++) {
      const c = cards[i];
      if (t < c.t) continue;
      const op = fade(t, c.t, 0.20);
      let x, y, w, h;
      if (n === 1) {
        w = 920; h = hasSub ? 250 : 290; x = 180; y = topY + (availH - h) / 2;
      } else if (n === 2) {
        w = 510; h = hasSub ? 275 : 340;
        x = 110 + i * 550;
        y = topY + (availH - h) / 2;
      } else if (n === 3) {
        w = 340; h = hasSub ? 280 : 350;
        x = 100 + i * 370;
        y = topY + (availH - h) / 2;
      } else {
        w = 515; h = hasSub ? 148 : 205;
        const col = i % 2, row = Math.floor(i / 2);
        x = 105 + col * 555;
        y = (hasSub ? 116 : topY + 12) + row * (hasSub ? 162 : 230);
      }
      const strikeProg = c.strikeAt && t >= c.strikeAt ? (t - c.strikeAt) / 0.35 : 0;
      const activeCfg = Object.assign({}, c);
      if (c.body2 && c.body2At && t >= c.body2At) activeCfg.body = c.body2;
      if (c.body3 && c.body3At && t >= c.body3At) activeCfg.body = c.body3;
      if (c.sub2 && c.sub2At && t >= c.sub2At) activeCfg.sub = c.sub2;
      if (c.sub3 && c.sub3At && t >= c.sub3At) activeCfg.sub = c.sub3;
      if (c.sub4 && c.sub4At && t >= c.sub4At) activeCfg.sub = c.sub4;
      if (c.sub5 && c.sub5At && t >= c.sub5At) activeCfg.sub = c.sub5;
      if (c.sub6 && c.sub6At && t >= c.sub6At) activeCfg.sub = c.sub6;
      if (c.highlightAt && t >= c.highlightAt) {
        activeCfg.highlight = true;
        if (c.highlightTone) activeCfg.tone = c.highlightTone;
      }
      if (c.dimAt && t >= c.dimAt) activeCfg.dim = true;
      svg += renderCard(x, y, w, h, activeCfg, op, { strikeProg });
    }

    if (hasFoot) {
      const op = fade(t, sc.foot.t, 0.20);
      const ft = toneStyle(sc.foot.tone || 'gold').fg;
      const fText = (sc.foot.text3 && sc.foot.text3At && t >= sc.foot.text3At) ? sc.foot.text3 : ((sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) ? sc.foot.text2 : sc.foot.text);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${ft}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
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
      const th = (sc.subBeats && sc.subBeats.length) ? 142 : 175;
      svg += renderCard(150, 132, 980, th, cfg, op, { strikeProg: sp });
    }
    if (truth && t >= truth.t) {
      const op = fade(t, truth.t, 0.22);
      const cfg = Object.assign({ tone: 'gold', highlight: true }, truth);
      if (truth.body2 && truth.body2At && t >= truth.body2At) cfg.body = truth.body2;
      const hasSubT = Boolean(sc.subBeats && sc.subBeats.length);
      svg += renderCard(150, hasSubT ? 292 : 360, 980, hasSubT ? 148 : 210, cfg, op);
    }
    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="700" fill="${toneStyle(sc.foot.tone || 'teal').fg}" opacity="${op.toFixed(3)}">${esc(sc.foot.text)}</text>`;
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
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${P.gold}" opacity="${op.toFixed(3)}">${esc((sc.prompt.text2 && sc.prompt.text2At && t >= sc.prompt.text2At) ? sc.prompt.text2 : sc.prompt.text)}</text>`;
    }
    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      svg += `<text x="640" y="646" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'gold').fg}" opacity="${op.toFixed(3)}">${esc(sc.foot.text)}</text>`;
    }
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 5. CALCSUM: Single-line step strips (no data-card on 1-line bars) + RoomCalculator
  function renderCalcSum(t, sc) {
    let svg = renderHeading(t, sc);
    const hasCalc = Boolean(sc.calc && t >= sc.calc.t);
    const leftX = hasCalc ? 90 : 140;
    const leftW = hasCalc ? 670 : 1000;

    const hasSub = Boolean(sc.subBeats && sc.subBeats.length);
    let yCur = hasSub ? 112 : 122;
    if (sc.given && t >= sc.given.t) {
      const op = fade(t, sc.given.t, 0.20);
      let gText = sc.given.text;
      if (sc.given.text2 && sc.given.text2At && t >= sc.given.text2At) gText = sc.given.text2;
      if (sc.given.text3 && sc.given.text3At && t >= sc.given.text3At) gText = sc.given.text3;
      if (sc.given.text4 && sc.given.text4At && t >= sc.given.text4At) gText = sc.given.text4;
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="${hasSub ? 64 : 82}" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/>
        <text x="${leftX + leftW / 2}" y="${yCur + (hasSub ? 43 : 52)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(gText)}</text>
      </g>`;
      yCur += (hasSub ? 74 : 102);
    }

    if (sc.prompt && t >= sc.prompt.t && (!sc.prompt.until || t < sc.prompt.until)) {
      const op = fade(t, sc.prompt.t, 0.20);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="106" rx="14" fill="${P.goldBg}" stroke="${P.goldBorder}" stroke-width="2.5"/>
        <text x="${leftX + leftW / 2}" y="${yCur + 65}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.ink}">${esc((sc.prompt.text2 && sc.prompt.text2At && t >= sc.prompt.text2At) ? sc.prompt.text2 : sc.prompt.text)}</text>
      </g>`;
    }

    const steps = sc.steps || [];
    const stepGap = hasSub ? (steps.length <= 3 ? 10 : 8) : 18;
    const availStepsH = Math.max(120, (steps.length > 3 ? 566 : 444) - yCur);
    const stepH = hasSub ? Math.min(steps.length <= 3 ? 84 : 62, Math.floor((availStepsH - stepGap * Math.max(0, steps.length - 1)) / Math.max(1, steps.length))) : (steps.length <= 3 ? 114 : 92);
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
      if (s.text2 && s.text2At && t >= s.text2At) sText = s.text2;
      if (s.text3 && s.text3At && t >= s.text3At) sText = s.text3;
      const fSize = String(sText).length > 32 ? 32 : 36;
      svg += `<g opacity="${dimOp.toFixed(3)}">
        <rect x="${leftX}" y="${sy}" width="${leftW}" height="${stepH}" rx="14" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3 : 2}"/>
        <text x="${leftX + leftW / 2}" y="${sy + stepH / 2 + 12}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${fSize}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(sText)}</text>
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
      svg += `<text x="640" y="660" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'coral').fg}" opacity="${op.toFixed(3)}">${esc(sc.foot.text)}</text>`;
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
    if (sc.question2 && sc.question2At && t >= sc.question2At) qStr = sc.question2;
    if (sc.question3 && sc.question3At && t >= sc.question3At) qStr = sc.question3;
    if (sc.question4 && sc.question4At && t >= sc.question4At) qStr = sc.question4;
    const qLines = wrapText(qStr, 42);
    const hasSub = Boolean(sc.subBeats && sc.subBeats.length);
    const qStartY = (sc.options && sc.options.length) ? 156 : (hasSub ? 164 : 240);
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
      svg += `<text x="640" y="365" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="700" fill="${P.gold}" opacity="${spOp.toFixed(3)}">${esc((sc.subPrompt.text2 && sc.subPrompt.text2At && t >= sc.subPrompt.text2At) ? sc.subPrompt.text2 : sc.subPrompt.text)}</text>`;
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
      if (sc.answer2 && sc.answer2At && t >= sc.answer2At) aText = sc.answer2;
      if (sc.answer3 && sc.answer3At && t >= sc.answer3At) aText = sc.answer3;
      if (sc.answer4 && sc.answer4At && t >= sc.answer4At) aText = sc.answer4;
      if (sc.answer5 && sc.answer5At && t >= sc.answer5At) aText = sc.answer5;
      if (sc.answer6 && sc.answer6At && t >= sc.answer6At) aText = sc.answer6;
      const ay = opts.length === 3 && hasSub ? 690 : opts.length ? 635 : (hasSub ? 288 : 445);
      const aTone = sc.answerTone || 'gold';
      if (opts.length) {
        svg += `<text x="640" y="${ay}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${toneStyle(aTone).fg}" opacity="${aOp.toFixed(3)}">${esc(aText)}</text>`;
      } else {
        svg += renderCard(170, movedOn ? 240 : (hasSub ? 305 : 390), 940, hasSub ? 118 : 165, {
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
    const hasSub = Boolean(sc.subBeats && sc.subBeats.length);
    if (cols === 2) {
      const w = 520, h = hasSub ? 116 : 128, y0 = hasSub ? 130 : 140;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const col = i % 2, row = Math.floor(i / 2);
        let txt = it.text; if (it.text2 && it.text2At && t >= it.text2At) txt = it.text2; if (it.text3 && it.text3At && t >= it.text3At) txt = it.text3; if (it.text4 && it.text4At && t >= it.text4At) txt = it.text4;
        svg += renderCard(100 + col * 560, y0 + row * 150, w, h, {
          text: txt,
          size: 34,
          tone: it.tone || 'gold',
          highlight: Boolean(it.highlight),
        }, op);
      }
    } else {
      const h = hasSub ? (items.length <= 3 ? 90 : 68) : (items.length <= 3 ? 124 : 96);
      const gap = hasSub ? 12 : 20, y0 = hasSub ? 126 : 138;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const isLatest = (i === items.length - 1) || (items[i + 1] && t < items[i + 1].t);
        const dim = sc.dimPrev && !isLatest;
        const _b = (it.body5 && it.body5At && t >= it.body5At) ? it.body5 : ((it.body4 && it.body4At && t >= it.body4At) ? it.body4 : ((it.body3 && it.body3At && t >= it.body3At) ? it.body3 : ((it.body2 && it.body2At && t >= it.body2At) ? it.body2 : (it.body || ''))));
        let _t = it.text || (it.label ? (it.label + ' — ' + _b) : _b); if (it.text2 && it.text2At && t >= it.text2At) _t = it.text2; if (it.text3 && it.text3At && t >= it.text3At) _t = it.text3; if (it.text4 && it.text4At && t >= it.text4At) _t = it.text4;
        svg += renderCard(130, y0 + i * (h + gap), 1020, h, {
          text: _t,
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
    const cx = 640, cy = 284;
    const branches = sc.branches || [];
    const positions = [
      { x: 100, y: 120, w: 410, h: 146, ax: 510, ay: 193 },
      { x: 770, y: 120, w: 410, h: 146, ax: 770, ay: 193 },
      { x: 100, y: 296, w: 410, h: 146, ax: 510, ay: 369 },
      { x: 770, y: 296, w: 410, h: 146, ax: 770, ay: 369 },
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
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${hubDone ? P.teal : P.gold}">${esc(sc.center || "Statistics")}</text>
      <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.ink}">${hubDone ? 'Complete' : (sc.readyAt && t >= sc.readyAt ? 'Say All 4' : 'Map')}</text>
    </g>`;

    for (let i = 0; i < branches.length && i < 4; i++) {
      const b = branches[i];
      if (t < b.t) continue;
      const op = fade(t, b.t, 0.22);
      const pos = positions[i];
      svg += renderCard(pos.x, pos.y, pos.w, pos.h, {
        label: b.label,
        body: b.body,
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
    const _tn = (sc.tone3 && sc.tone3At && t >= sc.tone3At) ? sc.tone3 : ((sc.tone2 && sc.tone2At && t >= sc.tone2At) ? sc.tone2 : (sc.tone || 'gold'));
    const st = toneStyle(_tn);
    let inner = '';
    if (sc.isBrand) {
      const sub2 = sc.sub2At && t >= sc.sub2At;
      inner += `<text x="640" y="216" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="56" font-weight="800" fill="${sub2 ? P.ink : P.gold}">OfficerOS</text>`;
      inner += `<text x="640" y="284" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="700" fill="${sub2 ? P.gold : P.ink}">See you in the next class</text>`;
      const sub3 = sc.sub3At && t >= sc.sub3At; if (sub3) inner += `<rect x="400" y="308" width="480" height="4" rx="2" fill="${P.teal}"/>`; else if (sub2) inner += `<rect x="470" y="308" width="340" height="4" rx="2" fill="${P.gold}"/>`;
    } else {
      const titleTxt = (sc.title2 && sc.title2At && t >= sc.title2At) ? sc.title2 : (sc.title || '');
      const bodyTxt = (sc.body3 && sc.body3At && t >= sc.body3At) ? sc.body3 : ((sc.body2 && sc.body2At && t >= sc.body2At) ? sc.body2 : (sc.body || ''));
      inner += `<text x="640" y="180" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.gold}">${esc(titleTxt)}</text>`;
      const lines = wrapText(bodyTxt, 30);
      inner += renderTextLines(lines, 640, 232, 42, { size: 32, weight: 700, fill: P.ink });
    }
    return `<g data-card="true" opacity="${op.toFixed(3)}">
      <rect x="330" y="128" width="620" height="214" rx="20" fill="${st.bg}" stroke="${st.fg}" stroke-width="3"/>
      ${inner}
    </g>`;
  }


  function renderFreqChart(t, sc) {
    let svg = renderHeading(t, sc);
    const mode = sc.mode || 'histogram';
    const x0 = 130, y0 = 500, w = 1020, h = 320;
    const axOp = fade(t, sc.t0, 0.22);

    svg += `<g opacity="${axOp.toFixed(3)}">
      <line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${P.muted}" stroke-width="4"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${P.muted}" stroke-width="4"/>
      <text x="${x0 + w / 2}" y="${y0 + 78}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(sc.xLabel || '')}</text>
      <text x="${x0 + 14}" y="${y0 - h - 16}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(sc.yLabel || '')}</text>
    </g>`;

    if (mode === 'histogram') {
      for (const b of (sc.bars || [])) {
        if (t < b.t) continue;
        const op = fade(t, b.t, 0.22);
        const st = toneStyle(b.tone || 'teal');
        const bx = x0 + b.x * w;
        const bw = b.w * w;
        const bh = b.h * h;
        const by = y0 - bh;
        svg += `<g opacity="${op.toFixed(3)}">
          <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${st.bg}" stroke="${st.fg}" stroke-width="3.5"/>
          <text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 14).toFixed(1)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${st.fg}">${esc(b.val || '')}</text>
          <text x="${(bx + bw / 2).toFixed(1)}" y="${y0 + 38}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.ink}">${esc(b.label || '')}</text>
        </g>`;
      }
    } else if (mode === 'polygon') {
      for (const tk of (sc.ticks || [])) {
        const tx = x0 + tk.x * w;
        svg += `<text x="${tx.toFixed(1)}" y="${y0 + 38}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(tk.label)}</text>`;
      }
      for (const s of (sc.series || [])) {
        if (t < s.t) continue;
        const op = fade(t, s.t, 0.24);
        const st = toneStyle(s.tone || 'teal');
        const pts = s.pts.map(p => `${(x0 + p[0] * w).toFixed(1)},${(y0 - p[1] * h).toFixed(1)}`).join(' ');
        svg += `<g opacity="${op.toFixed(3)}">
          <polyline points="${pts}" fill="none" stroke="${st.fg}" stroke-width="6" stroke-linejoin="round"/>`;
        for (const p of s.pts) {
          svg += `<circle cx="${(x0 + p[0] * w).toFixed(1)}" cy="${(y0 - p[1] * h).toFixed(1)}" r="8" fill="${st.fg}"/>`;
        }
        if (s.legend) {
          svg += `<text x="${(x0 + s.legendX * w).toFixed(1)}" y="${(y0 - s.legendY * h).toFixed(1)}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${st.fg}">${esc(s.legend)}</text>`;
        }
        svg += `</g>`;
      }
    } else if (mode === 'ogive') {
      for (const tk of (sc.ticks || [])) {
        const tx = x0 + tk.x * w;
        svg += `<text x="${tx.toFixed(1)}" y="${y0 + 38}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(tk.label)}</text>`;
      }
      for (const s of (sc.series || [])) {
        if (t < s.t) continue;
        const op = fade(t, s.t, 0.24);
        const st = toneStyle(s.tone || 'teal');
        const pts = s.pts.map(p => `${(x0 + p[0] * w).toFixed(1)},${(y0 - p[1] * h).toFixed(1)}`).join(' ');
        svg += `<g opacity="${op.toFixed(3)}">
          <polyline points="${pts}" fill="none" stroke="${st.fg}" stroke-width="6" stroke-linejoin="round"/>`;
        for (const p of s.pts) {
          svg += `<circle cx="${(x0 + p[0] * w).toFixed(1)}" cy="${(y0 - p[1] * h).toFixed(1)}" r="7" fill="${st.fg}"/>`;
        }
        if (s.legend) {
          svg += `<text x="${(x0 + s.legendX * w).toFixed(1)}" y="${(y0 - s.legendY * h).toFixed(1)}" text-anchor="start" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${st.fg}">${esc(s.legend)}</text>`;
        }
        svg += `</g>`;
      }
      if (sc.cross && t >= sc.cross.t) {
        const cop = fade(t, sc.cross.t, 0.24);
        const cx = x0 + sc.cross.x * w;
        const cy = y0 - sc.cross.y * h;
        svg += `<g opacity="${cop.toFixed(3)}">
          <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${y0}" stroke="${P.gold}" stroke-width="5" stroke-dasharray="10 8"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="${P.gold}"/>
          <rect x="${(cx - 115).toFixed(1)}" y="${(cy - 68).toFixed(1)}" width="230" height="48" rx="12" fill="${P.goldBg}" stroke="${P.gold}" stroke-width="2.5"/>
          <text x="${cx.toFixed(1)}" y="${(cy - 33).toFixed(1)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.gold}">${esc(sc.cross.label || 'Median')}</text>
        </g>`;
      }
    }

    if (sc.foot && t >= sc.foot.t) {
      const fop = fade(t, sc.foot.t, 0.22);
      const fst = toneStyle(sc.foot.tone || 'gold');
      svg += `<g opacity="${fop.toFixed(3)}">
        <rect x="130" y="608" width="1020" height="62" rx="14" fill="${fst.bg}" stroke="${fst.fg}" stroke-width="2.5"/>
        <text x="640" y="649" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${fst.fg}">${esc(sc.foot.text)}</text>
      </g>`;
    }
    return svg;
  }

  
  function renderSubBeat(t, sc) {
    const cues = sc.subBeats || [];
    if (!cues.length || t >= 1820.39) return '';
    if (sc.hold && t >= sc.hold.start - 0.15 && t <= sc.hold.end + 0.15) return '';
    let active = null;
    let idx = -1;
    for (let i = 0; i < cues.length; i++) {
      if (t >= cues[i].t) { active = cues[i]; idx = i; }
    }
    if (!active) return '';
    const op = fade(t, active.t, 0.20);
    const isAlt = (idx % 2) === 1;
    const fill = isAlt ? '#4A371C' : '#0F2120';
    const border = isAlt ? P.gold : P.teal;
    const txtColor = isAlt ? '#FFF7E8' : '#E8FFF9';
    const hasCalc = Boolean(sc.kind === 'calcSum' && sc.calc && t >= sc.calc.t);
    const bx = hasCalc ? 90 : 88;
    const bw = hasCalc ? 670 : 1104;
    const nOpt = sc.kind === 'question' ? (sc.options || []).length : 0;
    const by = nOpt === 3 ? 576 : nOpt ? 500 : (sc.kind === 'trap' && sc.truth && t >= sc.truth.t) ? 584 : (sc.kind === 'calcSum' && (sc.steps || []).length > 3) ? 580 : 456;
    const bh = 66;
    const fsz = String(active.text).length > 34 ? 32 : 33;
    return `<g opacity="${op.toFixed(3)}">` +
      `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="${fill}" stroke="${border}" stroke-width="2.5"/>` +
      `<rect x="${bx}" y="${by}" width="14" height="${bh}" rx="4" fill="${border}"/>` +
      `<text x="${bx + 30}" y="${by + 45}" font-family=${JSON.stringify(FONT)} font-size="${fsz}" font-weight="700" fill="${txtColor}">${esc(active.text)}</text>` +
      `</g>`;
  }

  function renderBeatPulse(t, sc) {
    // Clean, subtle reading-progress bar in Band 2 (y=102) that steps smoothly on each spoken sentence
    const beats = sc.beats || [];
    if (!beats.length) return '';
    let idx = 0;
    for (let i = 0; i < beats.length; i++) {
      if (t >= beats[i]) idx = i + 1;
    }
    const frac = Math.max(0.08, Math.min(1.0, idx / beats.length));
    const barW = Math.round(1080 * frac);
    return `<rect x="100" y="98" width="1080" height="12" rx="6" fill="${P.neutralBorder}" opacity="0.45"/>` +
           `<rect x="100" y="98" width="${barW}" height="12" rx="6" fill="${P.gold}" opacity="0.90"/>`;
  }

  function normalizeScene(raw) {
    if (!raw || raw._norm) return raw;
    const sc = Object.assign({ _norm: true }, raw);
    if (Array.isArray(sc.cards)) {
      sc.cards = sc.cards.map(c => {
        const nc = Object.assign({}, c);
        if (!nc.label && nc.tag) nc.label = nc.tag;
        if (!nc.tone && nc.accent) nc.tone = nc.accent;
        return nc;
      });
    }
    if (typeof sc.given === 'string') {
      sc.given = { t: sc.t0 || 0, text: sc.given };
    }
    if (Array.isArray(sc.steps)) {
      sc.steps = sc.steps.map(s => {
        const ns = Object.assign({}, s);
        if (!ns.text) {
          if (ns.label && ns.val) {
            const combined = ns.label + ': ' + ns.val;
            ns.text = combined.length <= 38 ? combined : ns.val;
          } else {
            ns.text = ns.val || ns.label || '';
          }
        }
        return ns;
      });
    }
    if (sc.kind === 'trap' && !sc.myth && sc.wrongTitle) {
      sc.myth = {
        t: sc.t0 || 0,
        label: sc.wrongTitle,
        body: [sc.wrongBig, sc.wrongSub].filter(Boolean).join(' · '),
        strikeAt: sc.tRight || ((sc.t0 || 0) + 12),
      };
    }
    if (sc.kind === 'trap' && !sc.truth && sc.rightTitle) {
      sc.truth = {
        t: sc.tRight || ((sc.t0 || 0) + 12),
        label: sc.rightTitle,
        body: [sc.rightBig, sc.rightSub].filter(Boolean).join(' · '),
      };
    }
    return sc;
  }

  function renderScene(t, rawSc) {
    const sc = normalizeScene(rawSc);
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
      case 'freqChart': body += renderFreqChart(t, sc); break;
      case 'safeEnd':  body += renderSafeEnd(t, sc); break;
      default:         body += renderCards(t, sc); break;
    }
    if (!sc.isBrand) body += renderSubBeat(t, sc);
    if (!sc.isBrand) body += renderBeatPulse(t, sc);
    return body;
  }

  root.ABM_A10Shared = { renderScene, P };
})(window);
