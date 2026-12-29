/**
 * B09 Clean-Look SVG Stage Renderer ("room" look — v3)
 * Plain dark espresso #0F0D0B, cream ink #F6F1E7, gold = main, teal = compared, coral = myth/trap.
 * Pure deterministic function of time t. Zero CSS animations, zero unseeded randomness.
 * Every text >= 32 px.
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
      .replace(/"/g, '&quot;');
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
    const hText = (sc.heading2 && sc.heading2At && t >= sc.heading2At) ? sc.heading2 : sc.heading;
    return `<text x="640" y="74" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="40" font-weight="800" fill="${col}" opacity="${op.toFixed(3)}">${esc(hText)}</text>`;
  }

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
    const maxCh = Math.max(12, Math.floor((w - 56) / 21));

    if (hasBig && cfg.label) {
      isMulti = true;
      const labelY = hasSub ? y + h * 0.27 : y + h * 0.34;
      const bigY = hasSub ? y + h * 0.59 : y + h * 0.69;
      const subY = y + h * 0.84;
      const rawBig = String(cfg.big);
      const fitBig = Math.max(32, Math.floor((w - 48) / (0.60 * Math.max(1, rawBig.length))));
      const bigSize = cfg.bigSize || Math.min(rawBig.length > 10 ? 44 : 58, fitBig);
      inner += `<text x="${x + w / 2}" y="${labelY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(cfg.label)}</text>`;
      inner += `<text x="${x + w / 2}" y="${bigY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${bigSize}" font-weight="800" fill="${cfg.tone === 'neutral' ? P.ink : st.fg}">${esc(rawBig)}</text>`;
      if (hasSub) {
        const subLines = wrapText(cfg.sub, Math.max(12, Math.floor((w - 52) / 19.5)));
        if (subLines.length === 1) {
          inner += `<text x="${x + w / 2}" y="${subY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.ink}">${esc(subLines[0])}</text>`;
        } else {
          inner += renderTextLines(subLines.slice(0, 2), x + w / 2, subY - 14, 38, { size: 32, weight: 600, fill: P.ink });
        }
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
      const lines = wrapText(txt, Math.max(12, Math.floor((w - 52) / (fSize * 0.58))));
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
      const my = y + h / 2;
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
    const cx = hold.cx || 1140;
    const cy = hold.cy || 652;
    const r = hold.r || 42;
    let out = root.RoomCountdown.svg(t, { start: hold.start, end: hold.end, cx, cy, r });
    if (hold.pauseSign) {
      out += `<text x="${cx - 76}" y="${cy + 10}" text-anchor="end" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">Pause if needed</text>`;
    }
    return out;
  }

  function renderFoot(t, sc, yPos = 648) {
    if (sc.hold && t >= sc.hold.start && t < sc.hold.end) return '';
    if (Array.isArray(sc.foots) && sc.foots.length) {
      let active = null;
      for (let i = 0; i < sc.foots.length; i++) {
        if (t >= sc.foots[i].t) active = sc.foots[i];
      }
      if (!active) return '';
      const opA = fade(t, active.t, 0.20);
      const ftA = toneStyle(active.tone || 'gold').fg;
      return `<text x="640" y="${yPos}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="30" font-weight="800" fill="${ftA}" opacity="${opA.toFixed(3)}">${esc(active.text)}</text>`;
    }
    if (!sc.foot || t < sc.foot.t) return '';
    const op = fade(t, sc.foot.t, 0.20);
    const ft = toneStyle(sc.foot.tone || 'gold').fg;
    let fText = sc.foot.text;
    if (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) fText = sc.foot.text2;
    if (sc.foot.text3 && sc.foot.text3At && t >= sc.foot.text3At) fText = sc.foot.text3;
    return `<text x="640" y="${yPos}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${ft}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
  }

  // 1. CARDS (1, 2, 3, or 4 cards)
  function renderCards(t, sc) {
    let svg = renderHeading(t, sc);
    const cards = sc.cards || [];
    const n = cards.length;
    const hasFoot = Boolean((sc.foot && t >= sc.foot.t) || (Array.isArray(sc.foots) && sc.foots.some(f => t >= f.t)));
    const topY = sc.heading ? 124 : 90;
    const availH = hasFoot ? 450 : 500;

    for (let i = 0; i < n; i++) {
      const c = cards[i];
      if (t < c.t) continue;
      const op = fade(t, c.t, 0.20);
      let x, y, w, h;
      if (n === 1) {
        w = 940; h = 290; x = 170; y = topY + (availH - h) / 2;
      } else if (n === 2) {
        w = 515; h = 340;
        x = 105 + i * 555;
        y = topY + (availH - h) / 2;
      } else if (n === 3) {
        w = 346; h = 350;
        x = 92 + i * 375;
        y = topY + (availH - h) / 2;
      } else {
        w = 520; h = 206;
        const col = i % 2, row = Math.floor(i / 2);
        x = 100 + col * 560;
        y = topY + 12 + row * 230;
      }
      const strikeProg = c.strikeAt && t >= c.strikeAt ? (t - c.strikeAt) / 0.35 : 0;
      const activeCfg = Object.assign({}, c);
      if (c.body2 && c.body2At && t >= c.body2At) activeCfg.body = c.body2;
      if (c.body3 && c.body3At && t >= c.body3At) activeCfg.body = c.body3;
      if (c.sub2 && c.sub2At && t >= c.sub2At) activeCfg.sub = c.sub2;
      if (c.big2 && c.big2At && t >= c.big2At) activeCfg.big = c.big2;
      if (c.highlightAt && t >= c.highlightAt) {
        activeCfg.highlight = true;
        if (c.highlightTone) activeCfg.tone = c.highlightTone;
      }
      if (c.dimAt && t >= c.dimAt) activeCfg.dim = true;
      svg += renderCard(x, y, w, h, activeCfg, op, { strikeProg });
    }

    svg += renderFoot(t, sc, 646);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 2. PYRAMID (4-tier governance hierarchy)
  function renderPyramid(t, sc) {
    let svg = renderHeading(t, sc);
    const tiers = sc.tiers || [];
    const widths = [520, 700, 880, 1060];
    const startY = 122;
    const rowH = 98;
    const gap = 18;

    for (let i = 0; i < tiers.length && i < 4; i++) {
      const tr = tiers[i];
      if (t < tr.t) continue;
      const op = fade(t, tr.t, 0.22);
      const w = widths[i];
      const x = 640 - w / 2;
      const y = startY + i * (rowH + gap);
      const st = toneStyle(tr.tone || (i === 0 ? 'gold' : 'teal'));
      const isLit = (tr.highlightAt && t >= tr.highlightAt) || Boolean(tr.highlight);
      const subTxt = (tr.sub2 && tr.sub2At && t >= tr.sub2At) ? tr.sub2 : tr.sub;
      svg += `<g data-card="true" opacity="${op.toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${rowH}" rx="16" fill="${st.bg}" stroke="${isLit ? st.fg : st.border}" stroke-width="${isLit ? 3.5 : 2}"/>
        <text x="640" y="${y + 42}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${st.fg}">${esc(tr.label)}</text>
        ${subTxt ? `<text x="640" y="${y + 82}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.ink}">${esc(subTxt)}</text>` : ''}
      </g>`;
    }

    svg += renderFoot(t, sc, 650);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 3. ROOMS (3-room treasury floor with solid segregation walls)
  function renderRooms(t, sc) {
    let svg = renderHeading(t, sc);
    const rooms = sc.rooms || [];
    const w = 342, h = 420, y0 = 132;
    const xs = [86, 469, 852];

    // Segregation walls between rooms
    if (rooms.length >= 2 && t >= (rooms[1].t || sc.t0)) {
      const wOp = fade(t, rooms[1].t || sc.t0, 0.22);
      svg += `<line x1="448" y1="148" x2="448" y2="536" stroke="${P.coral}" stroke-width="5" stroke-dasharray="10 8" opacity="${wOp.toFixed(3)}"/>`;
    }
    if (rooms.length >= 3 && t >= (rooms[2].t || sc.t0)) {
      const wOp = fade(t, rooms[2].t || sc.t0, 0.22);
      svg += `<line x1="831" y1="148" x2="831" y2="536" stroke="${P.coral}" stroke-width="5" stroke-dasharray="10 8" opacity="${wOp.toFixed(3)}"/>`;
    }

    for (let i = 0; i < rooms.length && i < 3; i++) {
      const rm = rooms[i];
      if (t < rm.t) continue;
      const op = fade(t, rm.t, 0.22);
      const x = xs[i];
      const st = toneStyle(rm.tone || 'gold');
      const isLit = (rm.highlightAt && t >= rm.highlightAt) || Boolean(rm.highlight);
      const dim = rm.dimAt && t >= rm.dimAt;
      const finalOp = dim ? op * 0.45 : op;
      const pts = (rm.points || []).filter(p => t >= p.t);

      let inner = `<text x="${x + w / 2}" y="${y0 + 52}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${st.fg}">${esc(rm.label)}</text>`;
      if (rm.role) {
        inner += `<text x="${x + w / 2}" y="${y0 + 96}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(rm.role)}</text>`;
      }
      let py = y0 + 210;
      for (const pt of pts) {
        const pOp = fade(t, pt.t, 0.20);
        const pTxt = (pt.text2 && pt.text2At && t >= pt.text2At) ? pt.text2 : pt.text;
        const pLines = wrapText(pTxt, 15);
        inner += renderTextLines(pLines.slice(0, 2), x + w / 2, py, 38, {
          size: 32,
          weight: 700,
          fill: pt.tone ? toneStyle(pt.tone).fg : P.ink,
          opacity: pOp,
        });
        py += pLines.length > 1 ? 86 : 56;
      }

      svg += `<g data-card="true" opacity="${finalOp.toFixed(3)}">
        <rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="18" fill="${st.bg}" stroke="${isLit ? st.fg : st.border}" stroke-width="${isLit ? 3.5 : 2}"/>
        ${inner}
      </g>`;
    }

    svg += renderFoot(t, sc, 642);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 4. TRAP (Myth vs Truth)
  function renderTrap(t, sc) {
    let svg = renderHeading(t, sc);
    const myth = sc.myth;
    const truth = sc.truth;
    if (myth && t >= myth.t) {
      const op = fade(t, myth.t, 0.20);
      const sp = myth.strikeAt && t >= myth.strikeAt ? (t - myth.strikeAt) / 0.32 : 0;
      const cfg = Object.assign({ tone: 'coral', strikeLine: sp > 0 }, myth);
      if (myth.body2 && myth.body2At && t >= myth.body2At) cfg.body = myth.body2;
      svg += renderCard(140, 140, 1000, 178, cfg, op, { strikeProg: sp });
    }
    if (truth && t >= truth.t) {
      const op = fade(t, truth.t, 0.22);
      const cfg = Object.assign({ tone: 'gold', highlight: true }, truth);
      if (truth.body2 && truth.body2At && t >= truth.body2At) cfg.body = truth.body2;
      svg += renderCard(140, 358, 1000, 210, cfg, op);
    }
    svg += renderFoot(t, sc, 646);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 5. CALCSUM (Worked step strips)
  function renderCalcSum(t, sc) {
    let svg = renderHeading(t, sc);
    const leftX = 120;
    const leftW = 1040;
    let yCur = 124;

    if (sc.given && t >= sc.given.t) {
      const op = fade(t, sc.given.t, 0.20);
      const gText = (sc.given.text2 && sc.given.text2At && t >= sc.given.text2At) ? sc.given.text2 : sc.given.text;
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="84" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/>
        <text x="640" y="${yCur + 54}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(gText)}</text>
      </g>`;
      yCur += 104;
    }

    if (sc.prompt && t >= sc.prompt.t && (!sc.prompt.until || t < sc.prompt.until)) {
      const op = fade(t, sc.prompt.t, 0.20);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="106" rx="14" fill="${P.goldBg}" stroke="${P.goldBorder}" stroke-width="2.5"/>
        <text x="640" y="${yCur + 65}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${P.ink}">${esc(sc.prompt.text)}</text>
      </g>`;
    }

    const steps = sc.steps || [];
    const stepH = steps.length <= 3 ? 114 : 92;
    const stepGap = 18;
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
      const fSize = String(sText).length > 36 ? 32 : 36;
      svg += `<g opacity="${dimOp.toFixed(3)}">
        <rect x="${leftX}" y="${sy}" width="${leftW}" height="${stepH}" rx="14" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3 : 2}"/>
        <text x="640" y="${sy + stepH / 2 + 12}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${fSize}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(sText)}</text>
      </g>`;
    }

    svg += renderFoot(t, sc, 656);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 6. QUESTION (Open question with identical options during hold + answer reveal)
  function renderQuestion(t, sc) {
    let svg = renderHeading(t, sc);
    const qAt = sc.questionAt != null ? sc.questionAt : sc.t0;
    const qOp = fade(t, qAt, 0.20);
    const movedOn = Boolean(sc.answer2 && sc.answer2At && t >= sc.answer2At && !(sc.options || []).length);
    const qStr = (sc.question2 && sc.question2At && t >= sc.question2At) ? sc.question2 : (sc.question || '');
    const qLines = wrapText(qStr, 42);
    const qStartY = sc.options && sc.options.length ? 154 : 230;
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
      const spTxt = (sc.subPrompt.text2 && sc.subPrompt.text2At && t >= sc.subPrompt.text2At) ? sc.subPrompt.text2 : sc.subPrompt.text;
      const spY = (sc.options && sc.options.length) ? 550 : 370;
      svg += `<text x="640" y="${spY}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="700" fill="${P.gold}" opacity="${spOp.toFixed(3)}">${esc(spTxt)}</text>`;
    }

    const revealed = sc.revealAt != null && t >= sc.revealAt;
    const opts = sc.options || [];
    if (opts.length === 2) {
      const y = 308;
      for (let i = 0; i < 2; i++) {
        const o = opts[i];
        if (t < (o.t || sc.t0)) continue;
        const op = fade(t, o.t || sc.t0, 0.20);
        let tone = 'neutral', highlight = false, dim = false;
        if (revealed) {
          if (o.correct) { tone = o.revealTone || 'gold'; highlight = true; }
          else { dim = true; }
        }
        svg += renderCard(105 + i * 555, y, 515, 175, { text: o.text, size: 34, tone, highlight, dim }, op);
      }
    } else if (opts.length >= 3) {
      const yBase = qLines.length > 2 ? 286 : 254;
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
      const aTone = sc.answerTone || 'gold';
      if (opts.length) {
        svg += `<text x="640" y="638" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="36" font-weight="800" fill="${toneStyle(aTone).fg}" opacity="${aOp.toFixed(3)}">${esc(aText)}</text>`;
      } else {
        svg += renderCard(150, movedOn ? 255 : 385, 980, 175, {
          text: aText,
          size: 36,
          tone: aTone,
          highlight: true,
        }, aOp);
      }
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 7. LIST (1-col or 2-col crisp items)
  function renderList(t, sc) {
    let svg = renderHeading(t, sc);
    const items = sc.items || [];
    const cols = sc.cols || 1;
    if (cols === 2) {
      const w = 525, h = 112, y0 = 132, gapY = 22;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const col = i % 2, row = Math.floor(i / 2);
        const txt = (it.text2 && it.text2At && t >= it.text2At) ? it.text2 : it.text;
        svg += renderCard(95 + col * 565, y0 + row * (h + gapY), w, h, {
          text: txt,
          size: 33,
          tone: it.tone || 'gold',
          highlight: Boolean(it.highlight),
        }, op);
      }
    } else {
      const h = items.length <= 3 ? 124 : 96;
      const gap = 18, y0 = 136;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (t < it.t) continue;
        const op = fade(t, it.t, 0.20);
        const isLatest = (i === items.length - 1) || (items[i + 1] && t < items[i + 1].t);
        const dim = sc.dimPrev && !isLatest;
        const txt = (it.text2 && it.text2At && t >= it.text2At) ? it.text2 : it.text;
        svg += renderCard(120, y0 + i * (h + gap), 1040, h, {
          text: txt,
          size: 34,
          tone: it.tone || 'gold',
          highlight: isLatest,
          dim,
        }, op);
      }
    }
    svg += renderFoot(t, sc, 654);
    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }

  // 8. MINDMAP (Center hub + 4 concise branches, supports interactive empty->filled slots)
  function renderMindMap(t, sc) {
    let svg = renderHeading(t, sc);
    const cx = 640, cy = 385;
    const branches = sc.branches || [];
    const positions = [
      { x: 96,  y: 142, w: 416, h: 178, ax: 512, ay: 231 },
      { x: 768, y: 142, w: 416, h: 178, ax: 768, ay: 231 },
      { x: 96,  y: 444, w: 416, h: 178, ax: 512, ay: 533 },
      { x: 768, y: 444, w: 416, h: 178, ax: 768, ay: 533 },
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
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${hubDone ? P.teal : P.gold}">${esc(sc.center || 'Market Risk')}</text>
      <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.ink}">${hubDone ? 'Complete' : 'Map'}</text>
    </g>`;

    for (let i = 0; i < branches.length && i < 4; i++) {
      const b = branches[i];
      if (t < b.t) continue;
      const op = fade(t, b.t, 0.22);
      const pos = positions[i];
      let bBody = (b.body2 && b.body2At && t >= b.body2At) ? b.body2 : b.body;
      if (b.body3 && b.body3At && t >= b.body3At) bBody = b.body3;
      svg += renderCard(pos.x, pos.y, pos.w, pos.h, {
        label: b.label,
        body: bBody,
        tone: b.tone || 'gold',
        highlight: true,
      }, op);
    }

    if (sc.holds && sc.holds.length) {
      for (const h of sc.holds) svg += renderHoldOverlay(t, h);
    } else {
      svg += renderHoldOverlay(t, sc.hold);
    }
    return svg;
  }

  // 9. SAFE_END: Upper-center safe zone ONLY (x: 320..960, y: 120..350) for YouTube end screen in last 20s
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
      const bodyTxt = (sc.body2 && sc.body2At && t >= sc.body2At) ? sc.body2 : (sc.body || '');
      inner += `<text x="640" y="182" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${st.fg}">${esc(titleTxt)}</text>`;
      const lines = wrapText(bodyTxt, 30);
      inner += renderTextLines(lines, 640, 236, 42, { size: 32, weight: 700, fill: P.ink });
    }
    return `<g data-card="true" opacity="${op.toFixed(3)}">
      <rect x="330" y="128" width="620" height="214" rx="20" fill="${st.bg}" stroke="${st.fg}" stroke-width="3"/>
      ${inner}
    </g>`;
  }

  function renderScene(t, sc) {
    let body = `<rect x="0" y="0" width="1280" height="720" fill="${P.bg}"/>`;
    if (T && typeof T.defsSvg === 'function') {
      body = T.defsSvg() + body;
    }
    switch (sc.kind) {
      case 'cards':    body += renderCards(t, sc); break;
      case 'pyramid':  body += renderPyramid(t, sc); break;
      case 'rooms':    body += renderRooms(t, sc); break;
      case 'trap':     body += renderTrap(t, sc); break;
      case 'calcSum':  body += renderCalcSum(t, sc); break;
      case 'question': body += renderQuestion(t, sc); break;
      case 'list':     body += renderList(t, sc); break;
      case 'mindMap':  body += renderMindMap(t, sc); break;
      case 'safeEnd':  body += renderSafeEnd(t, sc); break;
      default:         body += renderCards(t, sc); break;
    }
    return body;
  }

  root.B09Shared = { renderScene, P };
})(window);
