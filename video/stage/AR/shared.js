/* OfficerOS Clean-Look Renderer for AR ("Module A in one sitting") */
(function (root) {
  const { PALETTE, TYPE, clamp, easeOut, easeBack, lerp } = root.RoomTokens;
  function lin(t, t0, t1) {
    if (t1 <= t0) return t >= t1 ? 1 : 0;
    return clamp((t - t0) / (t1 - t0), 0, 1);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toneStyle(tone) {
    if (tone === 'gold') {
      return { fill: 'rgba(242,184,75,0.13)', stroke: PALETTE.gold, accent: PALETTE.goldBright, kicker: PALETTE.gold };
    }
    if (tone === 'teal') {
      return { fill: 'rgba(77,208,177,0.13)', stroke: PALETTE.teal, accent: PALETTE.tealBright, kicker: PALETTE.teal };
    }
    if (tone === 'coral') {
      return { fill: 'rgba(236,110,91,0.14)', stroke: PALETTE.coral, accent: '#FF9B8C', kicker: PALETTE.coral };
    }
    return { fill: PALETTE.panel, stroke: PALETTE.brassDark, accent: PALETTE.ink, kicker: PALETTE.inkMuted };
  }

  function bgSvg() {
    return `
      <defs>
        <radialGradient id="arBgGrad" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#221E19"/>
          <stop offset="58%" stop-color="#15120F"/>
          <stop offset="100%" stop-color="#0F0D0B"/>
        </radialGradient>
      </defs>
      ${root.RoomTokens.defsSvg()}
      <rect x="0" y="0" width="1280" height="720" fill="url(#arBgGrad)"/>
    `;
  }

  function headerSvg(tag, title, p) {
    const op = easeOut(clamp(p, 0, 1));
    const dy = lerp(12, 0, op);
    return `
      <g transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <text x="88" y="64" font-family="${TYPE.font}" font-size="32" font-weight="700"
          letter-spacing="1.5" fill="${PALETTE.gold}">${esc(tag)}</text>
        <text x="88" y="122" font-family="${TYPE.font}" font-size="44" font-weight="800"
          fill="${PALETTE.ink}">${esc(title)}</text>
        <line x1="88" y1="142" x2="${(88 + 1104 * op).toFixed(1)}" y2="142"
          stroke="${PALETTE.brassDark}" stroke-width="2" opacity="0.65"/>
      </g>
    `;
  }

  function cardSvg(x, y, w, h, opts, p) {
    const op = easeOut(clamp(p, 0, 1));
    if (op <= 0.01) return '';
    const st = toneStyle(opts.tone || 'gold');
    const dy = lerp(22, 0, op);
    const bigSize = opts.bigSize || (String(opts.big || '').length > 14 ? 42 : 52);
    const subSize = opts.subSize || 32;
    const cx = x + w / 2;
    const yKicker = y + 54;
    const yBig = y + Math.round(h * 0.56);
    const ySub = y + h - 36;
    return `
      <g data-card="1" transform="translate(0,${dy.toFixed(1)})" opacity="${op.toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"
          fill="${st.fill}" stroke="${st.stroke}" stroke-width="3"/>
        <text x="${cx}" y="${yKicker}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="32" font-weight="700" fill="${st.kicker}">${esc(opts.kicker || '')}</text>
        <text x="${cx}" y="${yBig}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${bigSize}" font-weight="800" fill="${st.accent}">${esc(opts.big || '')}</text>
        <text x="${cx}" y="${ySub}" text-anchor="middle" font-family="${TYPE.font}"
          font-size="${subSize}" font-weight="600" fill="${PALETTE.ink}">${esc(opts.sub || '')}</text>
      </g>
    `;
  }

  const CLOCK_BRANCHES = [
    { h: 12, label: 'Rates', angle: -90, tone: 'gold' },
    { h: 1,  label: 'LRS', angle: -54, tone: 'teal' },
    { h: 2,  label: 'NRI', angle: -18, tone: 'gold' },
    { h: 3,  label: 'Trade Docs', angle: 18, tone: 'teal' },
    { h: 4,  label: 'Exporters', angle: 54, tone: 'gold' },
    { h: 7,  label: 'ECB & FDI', angle: 90, tone: 'teal' },
    { h: 8,  label: 'ECGC', angle: 126, tone: 'gold' },
    { h: 9,  label: 'Referees', angle: 162, tone: 'teal' },
    { h: 10, label: 'GIFT City', angle: 198, tone: 'gold' },
    { h: 11, label: 'Pipes', angle: 234, tone: 'teal' },
  ];

  function clockSvg(t, sc, opts = {}) {
    const cx = opts.cx || 640;
    const cy = opts.cy || 410;
    const r = opts.r || 185;
    const revealCount = opts.revealCount != null ? opts.revealCount : CLOCK_BRANCHES.length;
    const blank = !!opts.blank;
    const hi = opts.highlight;
    const pRing = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
    const handAngle = lerp(-90, 234, easeOut(lin(t, sc.t0, sc.t_line_end)));

    let out = `
      <circle cx="${cx}" cy="${cy}" r="${(r * pRing).toFixed(1)}"
        fill="rgba(28,23,19,0.75)" stroke="${PALETTE.brass}" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.16 * pRing).toFixed(1)}"
        fill="${PALETTE.gold}" opacity="0.9"/>
    `;
    // Moving clock hand so every spoken second has clear motion
    const radH = (handAngle * Math.PI) / 180;
    const hx = cx + Math.cos(radH) * (r * 0.62);
    const hy = cy + Math.sin(radH) * (r * 0.62);
    out += `<line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"
      stroke="${PALETTE.goldBright}" stroke-width="5" stroke-linecap="round"/>`;

    CLOCK_BRANCHES.forEach((b, idx) => {
      if (idx >= revealCount) return;
      const rad = (b.angle * Math.PI) / 180;
      const dx = cx + Math.cos(rad) * r;
      const dy = cy + Math.sin(rad) * r;
      const lx = cx + Math.cos(rad) * (r + 58);
      const ly = cy + Math.sin(rad) * (r + 42);
      const isHi = hi === b.h;
      const col = isHi ? PALETTE.goldBright : (b.tone === 'gold' ? PALETTE.gold : PALETTE.teal);
      out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${isHi ? 16 : 11}" fill="${col}"/>`;
      if (!blank) {
        const anchor = Math.cos(rad) > 0.25 ? 'start' : (Math.cos(rad) < -0.25 ? 'end' : 'middle');
        const tx = Math.cos(rad) > 0.25 ? dx + 22 : (Math.cos(rad) < -0.25 ? dx - 22 : dx);
        const ty = Math.sin(rad) > 0.6 ? dy + 40 : (Math.sin(rad) < -0.6 ? dy - 24 : dy + 11);
        out += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}"
          font-family="${TYPE.font}" font-size="32" font-weight="${isHi ? 800 : 700}"
          fill="${isHi ? PALETTE.goldBright : PALETTE.ink}">${esc(b.label)}</text>`;
      }
    });
    return out;
  }

  function renderScene(t, sc) {
    const subTs = sc.sub_ts || [sc.t0];
    const pHead = lin(t, sc.t0, sc.t0 + 0.35);
    const stepOn = (idx) => {
      const ts = subTs[Math.min(idx, subTs.length - 1)];
      return lin(t, ts, ts + 0.35);
    };

    // Special last-20s safe end scenes (t >= DURATION - 20 => x in 320..960, y <= 350)
    if (sc.kind === 'end_safe') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 1.5, sc.t0 + 2.1));
      const p3 = easeOut(lin(t, sc.t0 + 3.4, sc.t0 + 4.0));
      const barW = 540 * clamp((t - sc.t0) / Math.max(1, sc.t_line_end - sc.t0), 0, 1);
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="120" width="620" height="220" rx="22"
            fill="rgba(242,184,75,0.12)" stroke="${PALETTE.gold}" stroke-width="3"/>
          <text x="640" y="178" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">TARGETED REPLAY</text>
          <text x="640" y="236" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="800" fill="${PALETTE.ink}" opacity="${Math.max(0.2, p2).toFixed(3)}">Watch Only the Slow Branch</text>
          <text x="640" y="288" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.inkMuted}" opacity="${Math.max(0.2, p3).toFixed(3)}">One branch at a time</text>
          <rect x="370" y="314" width="${barW.toFixed(1)}" height="10" rx="5" fill="${PALETTE.gold}"/>
        </g>
      `;
    }

    if (sc.kind === 'end_card') {
      const p = easeOut(lin(t, sc.t0, sc.t0 + 0.45));
      const p2 = easeOut(lin(t, sc.t0 + 1.8, sc.t0 + 2.3));
      return bgSvg() + `
        <g data-card="1" opacity="${p.toFixed(3)}">
          <rect x="330" y="130" width="620" height="205" rx="22"
            fill="rgba(28,23,19,0.92)" stroke="${PALETTE.brass}" stroke-width="3.5"/>
          <text x="640" y="196" text-anchor="middle" font-family="${TYPE.font}"
            font-size="46" font-weight="800" fill="${PALETTE.goldBright}">OfficerOS</text>
          <text x="640" y="258" text-anchor="middle" font-family="${TYPE.font}"
            font-size="36" font-weight="700" fill="${PALETTE.ink}" opacity="${Math.max(0.25, p2).toFixed(3)}">See you in the next class</text>
          <text x="640" y="310" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.teal}">Next: Risk Management</text>
        </g>
      `;
    }

    if (sc.kind === 'mindmap_close') {
      // Full big mind map until DURATION - 20.3s, then smooth compact upper-center safe view!
      const safeCut = 1693.5;
      if (t >= safeCut) {
        const pS = easeOut(lin(t, safeCut, safeCut + 0.4));
        return bgSvg() + `
          <g data-card="1" opacity="${pS.toFixed(3)}">
            <rect x="330" y="130" width="620" height="205" rx="22"
              fill="rgba(77,208,177,0.12)" stroke="${PALETTE.teal}" stroke-width="3"/>
            <text x="640" y="176" text-anchor="middle" font-family="${TYPE.font}"
              font-size="34" font-weight="700" fill="${PALETTE.teal}">MODULE A COMPLETE</text>
            <text x="640" y="236" text-anchor="middle" font-family="${TYPE.font}"
              font-size="40" font-weight="800" fill="${PALETTE.ink}">All 10 Branches Connected</text>
            <text x="640" y="290" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.goldBright}">Rates → Pipes &amp; Plumbing</text>
            <rect x="370" y="314" width="${(540 * clamp((t - safeCut) / 5.5, 0.05, 1)).toFixed(1)}" height="10" rx="5" fill="${PALETTE.teal}"/>
          </g>
        `;
      }
      const prog = clamp((t - sc.t0) / Math.max(1, safeCut - sc.t0 - 1.5), 0.1, 1);
      const rev = Math.max(1, Math.min(10, Math.ceil(prog * 10)));
      return bgSvg() + headerSvg(sc.tag, sc.title, pHead) + clockSvg(t, sc, { revealCount: rev, cy: 430, r: 175 });
    }

    if (sc.kind === 'pause_clock') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      let out = bgSvg() + headerSvg(sc.tag, sc.title, pHead);
      out += clockSvg(t, sc, { cx: 430, cy: 430, r: 165, blank: true });
      out += `
        <g data-card="1">
          <rect x="700" y="220" width="490" height="240" rx="20"
            fill="rgba(28,23,19,0.9)" stroke="${PALETTE.brass}" stroke-width="3"/>
          <text x="945" y="286" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.gold}">YOUR TURN</text>
          <text x="945" y="352" text-anchor="middle" font-family="${TYPE.font}"
            font-size="34" font-weight="700" fill="${PALETTE.ink}">Name all 10 branches</text>
          <text x="945" y="410" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">12 o'clock → 11 o'clock</text>
        </g>
      `;
      if (inHold) {
        out += root.RoomCountdown.svg(t, { start: h[0], end: h[1], cx: 945, cy: 565, r: 50, label: 'Pause if needed' });
      }
      return out;
    }

    let body = '';

    if (sc.kind === 'clock') {
      const rev = Math.max(3, Math.min(10, Math.ceil(lin(t, sc.t0, sc.t_line_end) * 10)));
      body += clockSvg(t, sc, { revealCount: rev, highlight: sc.highlight, cy: 425, r: 175 });
      if (sc.sub) {
        const pSub = stepOn(1);
        body += `<text x="640" y="684" text-anchor="middle" font-family="${TYPE.font}"
          font-size="32" font-weight="700" fill="${PALETTE.inkMuted}" opacity="${easeOut(pSub).toFixed(3)}">${esc(sc.sub)}</text>`;
      }
    } else if (sc.kind === 'cards1') {
      body += cardSvg(190, 210, 900, 360, { ...sc.card, bigSize: 64, subSize: 36 }, stepOn(0));
      // Subtle progress accent bar that grows with the line so screen stays alive
      const barP = easeOut(lin(t, sc.t0, sc.t_line_end));
      body += `<rect x="240" y="610" width="${(800 * barP).toFixed(1)}" height="10" rx="5" fill="${PALETTE.gold}"/>`;
    } else if (sc.kind === 'pair') {
      body += cardSvg(88, 210, 520, 380, sc.left, stepOn(0));
      body += cardSvg(672, 210, 520, 380, sc.right, stepOn(1));
    } else if (sc.kind === 'cards2') {
      body += cardSvg(88, 210, 520, 380, sc.cards[0], stepOn(0));
      body += cardSvg(672, 210, 520, 380, sc.cards[1], stepOn(1));
    } else if (sc.kind === 'cards3') {
      const ys = [190, 355, 520];
      sc.cards.forEach((c, i) => {
        const p = stepOn(i);
        const op = easeOut(clamp(p, 0, 1));
        if (op <= 0.01) return;
        const st = toneStyle(c.tone || 'gold');
        const dx = lerp(-24, 0, op);
        const y = ys[i];
        body += `
          <g data-card="1" transform="translate(${dx.toFixed(1)},0)" opacity="${op.toFixed(3)}">
            <rect x="88" y="${y}" width="1104" height="136" rx="18"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3"/>
            <text x="128" y="${y + 54}" font-family="${TYPE.font}" font-size="32" font-weight="700"
              fill="${st.kicker}">${esc(c.kicker)}</text>
            <text x="128" y="${y + 108}" font-family="${TYPE.font}" font-size="34" font-weight="600"
              fill="${PALETTE.ink}">${esc(c.sub)}</text>
            <text x="1152" y="${y + 84}" text-anchor="end" font-family="${TYPE.font}" font-size="46" font-weight="800"
              fill="${st.accent}">${esc(c.big)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'pipeline') {
      const steps = sc.steps || [];
      const w = 440, h = 320, y = 220;
      const xs = [88, 752];
      steps.forEach((st, i) => {
        const p = stepOn(i);
        body += cardSvg(xs[i], y, w, h, {
          kicker: `STEP ${st.n}`,
          big: st.label,
          sub: st.sub,
          tone: st.tone,
          bigSize: 44,
        }, p);
      });
      const pArr = easeOut(stepOn(1));
      if (pArr > 0.02) {
        const x2 = lerp(552, 728, pArr);
        body += `
          <line x1="552" y1="380" x2="${x2.toFixed(1)}" y2="380"
            stroke="${PALETTE.goldBright}" stroke-width="8" stroke-linecap="round"/>
          <polygon points="${x2.toFixed(1)},362 ${(x2 + 24).toFixed(1)},380 ${x2.toFixed(1)},398"
            fill="${PALETTE.goldBright}"/>
        `;
      }
    } else if (sc.kind === 'balance') {
      const pBal = easeOut(stepOn(0));
      const tilt = lerp(0, sc.tiltDeg || 0, easeOut(stepOn(1)));
      body += root.RoomProps.balance({
        cx: 640, cy: 400, width: 660,
        tiltDeg: tilt,
        leftLabel: sc.leftLabel, leftSub: sc.leftSub,
        rightLabel: sc.rightLabel, rightSub: sc.rightSub,
        badge: sc.badge || '',
      });
    } else if (sc.kind === 'strike') {
      const pOld = easeOut(stepOn(0));
      const pStrike = easeOut(stepOn(1));
      const pNew = easeOut(stepOn(Math.min(2, subTs.length - 1)));
      // Old rule box with coral strike-through
      body += `
        <g data-card="1" opacity="${pOld.toFixed(3)}">
          <rect x="120" y="195" width="1040" height="150" rx="18"
            fill="rgba(236,110,91,0.12)" stroke="${PALETTE.coral}" stroke-width="3"/>
          <text x="640" y="250" text-anchor="middle" font-family="${TYPE.font}"
            font-size="32" font-weight="700" fill="${PALETTE.coral}">OLD RULE</text>
          <text x="640" y="312" text-anchor="middle" font-family="${TYPE.font}"
            font-size="40" font-weight="700" fill="${PALETTE.inkMuted}">${esc(sc.old_text)}</text>
          ${pStrike > 0.02 ? `<line x1="180" y1="298" x2="${lerp(180, 1100, pStrike).toFixed(1)}" y2="298"
            stroke="${PALETTE.coral}" stroke-width="7" stroke-linecap="round"/>` : ''}
        </g>
      `;
      if (pNew > 0.02) {
        body += `
          <g data-card="1" opacity="${pNew.toFixed(3)}">
            <rect x="120" y="395" width="1040" height="190" rx="20"
              fill="rgba(242,184,75,0.14)" stroke="${PALETTE.gold}" stroke-width="3.5"/>
            <text x="640" y="454" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="700" fill="${PALETTE.gold}">NEW RULE</text>
            <text x="640" y="518" text-anchor="middle" font-family="${TYPE.font}"
              font-size="44" font-weight="800" fill="${PALETTE.goldBright}">${esc(sc.new_text)}</text>
            <text x="640" y="566" text-anchor="middle" font-family="${TYPE.font}"
              font-size="32" font-weight="600" fill="${PALETTE.ink}">${esc(sc.note || '')}</text>
          </g>
        `;
      }
    } else if (sc.kind === 'split') {
      const pBar = easeOut(lin(t, sc.t0, sc.t_line_end));
      const parts = sc.parts || [];
      const barX = 110, barY = 270, barW = 1060, barH = 92;
      let cx = barX;
      parts.forEach((pt, idx) => {
        const segW = Math.round(barW * pt.frac) - 10;
        const st = toneStyle(pt.tone || 'gold');
        const pSeg = easeOut(stepOn(idx));
        const curW = Math.max(8, segW * pSeg);
        body += `
          <g opacity="${pSeg.toFixed(3)}">
            <rect x="${cx}" y="${barY}" width="${curW.toFixed(1)}" height="${barH}" rx="14"
              fill="${st.fill}" stroke="${st.stroke}" stroke-width="3.5"/>
            <text x="${(cx + segW / 2).toFixed(1)}" y="${barY + 58}" text-anchor="middle"
              font-family="${TYPE.font}" font-size="34" font-weight="800" fill="${st.accent}">${esc(pt.label)}</text>
          </g>
        `;
        cx += segW + 14;
      });
      if (sc.note) {
        body += `
          <g opacity="${Math.max(0.2, pBar).toFixed(3)}">
            <rect x="190" y="430" width="900" height="120" rx="18"
              fill="${PALETTE.panel}" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
            <text x="640" y="502" text-anchor="middle" font-family="${TYPE.font}"
              font-size="36" font-weight="700" fill="${PALETTE.ink}">${esc(sc.note)}</text>
          </g>
        `;
      }
    } else if (sc.kind === 'timeline') {
      const prog = easeOut(lin(t, sc.t0, sc.t_line_end));
      const pts = sc.points || [];
      const x0 = 140, x1 = 1140, yLine = 380;
      body += `
        <line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="${PALETTE.panelSoft}" stroke-width="10" stroke-linecap="round"/>
        <line x1="${x0}" y1="${yLine}" x2="${lerp(x0, x1, prog).toFixed(1)}" y2="${yLine}" stroke="${PALETTE.gold}" stroke-width="10" stroke-linecap="round"/>
      `;
      pts.forEach((pt, idx) => {
        const px = lerp(x0, x1, pt.pos);
        const pPt = easeOut(stepOn(idx));
        if (pPt <= 0.02) return;
        const above = idx % 2 === 0;
        const ty = above ? yLine - 62 : yLine + 82;
        body += `
          <g opacity="${pPt.toFixed(3)}">
            <circle cx="${px.toFixed(1)}" cy="${yLine}" r="16" fill="${PALETTE.goldBright}" stroke="${PALETTE.bg}" stroke-width="4"/>
            <text x="${px.toFixed(1)}" y="${ty}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="34" font-weight="800" fill="${PALETTE.ink}">${esc(pt.label)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'sum') {
      const steps = sc.steps || [];
      const baseY = 210;
      const rowH = 135;
      steps.forEach((st, idx) => {
        const p = easeOut(stepOn(idx));
        if (p <= 0.01) return;
        const isLast = idx === steps.length - 1;
        const y = baseY + idx * rowH;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="110" y="${y}" width="1060" height="108" rx="16"
              fill="${isLast ? 'rgba(242,184,75,0.16)' : PALETTE.panel}"
              stroke="${isLast ? PALETTE.gold : PALETTE.brassDark}" stroke-width="${isLast ? 3.5 : 2.5}"/>
            <text x="640" y="${y + 68}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="${isLast ? 44 : 38}" font-weight="800"
              fill="${isLast ? PALETTE.goldBright : PALETTE.ink}">${esc(st)}</text>
          </g>
        `;
      });
    } else if (sc.kind === 'calc_sum') {
      // Steps on left + real basic calculator on right (data-calc-display & data-calc-key!)
      const steps = sc.steps || [];
      steps.forEach((st, idx) => {
        const p = easeOut(stepOn(idx));
        if (p <= 0.01) return;
        const y = 220 + idx * 170;
        body += `
          <g opacity="${p.toFixed(3)}">
            <rect x="88" y="${y}" width="660" height="130" rx="18"
              fill="${idx === 1 ? 'rgba(242,184,75,0.16)' : PALETTE.panel}"
              stroke="${idx === 1 ? PALETTE.gold : PALETTE.brassDark}" stroke-width="3"/>
            <text x="418" y="${y + 78}" text-anchor="middle" font-family="${TYPE.font}"
              font-size="38" font-weight="800" fill="${idx === 1 ? PALETTE.goldBright : PALETTE.ink}">${esc(st)}</text>
          </g>
        `;
      });
      const keys = sc.calc_keys || [];
      const kStart = sc.t0 + 2.5;
      const kSpan = Math.max(2, (sc.t_line_end - kStart) - 1.5);
      const presses = keys.map((k, i) => ({
        t: kStart + (i / Math.max(1, keys.length - 1)) * kSpan,
        k,
      }));
      if (root.RoomCalculator && root.RoomCalculator.svg) {
        body += root.RoomCalculator.svg(t, { x: 820, y: 175, scale: 0.92, presses });
      }
    } else if (sc.kind === 'pause') {
      const h = sc.hold;
      const inHold = h && t >= h[0] && t < h[1];
      // Question box (always identical neutral styling — NEVER highlight any option!)
      body += `
        <g>
          <rect x="88" y="178" width="1104" height="132" rx="18"
            fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3"/>
          <text x="640" y="256" text-anchor="middle" font-family="${TYPE.font}"
            font-size="38" font-weight="800" fill="${PALETTE.ink}">${esc(sc.question || '')}</text>
        </g>
      `;
      const opts = sc.options || [];
      const given = sc.given || [];
      if (opts.length > 0) {
        const cols = opts.length <= 2 ? opts.length : 2;
        const cardW = cols === 2 ? 520 : 840;
        const cardH = opts.length <= 2 ? 128 : 96;
        const pOpt = easeOut(stepOn(1));
        opts.forEach((opt, idx) => {
          if (pOpt <= 0.01) return;
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = cols === 2 ? (col === 0 ? 88 : 672) : 220;
          const y = 345 + row * (cardH + 22);
          body += `
            <g opacity="${pOpt.toFixed(3)}">
              <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="16"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="${x + cardW / 2}" y="${y + Math.round(cardH * 0.62)}" text-anchor="middle"
                font-family="${TYPE.font}" font-size="34" font-weight="700" fill="${PALETTE.ink}">${esc(opt)}</text>
            </g>
          `;
        });
      } else if (given.length > 0) {
        given.forEach((g, idx) => {
          const y = 345 + idx * 102;
          body += `
            <g>
              <rect x="88" y="${y}" width="840" height="84" rx="14"
                fill="rgba(37,31,25,0.92)" stroke="${PALETTE.brassDark}" stroke-width="2.5"/>
              <text x="122" y="${y + 54}" font-family="${TYPE.font}"
                font-size="34" font-weight="700" fill="${PALETTE.goldBright}">${esc(g)}</text>
            </g>
          `;
        });
      }
      if (inHold) {
        const cx = given.length > 0 ? 1075 : 640;
        const cy = given.length > 0 ? 445 : 590;
        body += root.RoomCountdown.svg(t, {
          start: h[0],
          end: h[1],
          cx,
          cy,
          r: 48,
          label: sc.long_pause ? 'Pause if needed' : '',
        });
      }
    }

    // Clean sentence-synced progress rail at bottom (y=684, outside end-screen last 20s)
    const sents = sc.sents || [[sc.t0, sc.t_line_end]];
    const lineProg = clamp((t - sc.t0) / Math.max(0.5, sc.t_line_end - sc.t0), 0, 1);
    let sentIdx = 0;
    for (let si = 0; si < sents.length; si++) {
      if (t >= sents[si][0]) sentIdx = si;
    }
    const barW = 1104 * lineProg;
    const accentShift = (sentIdx % 2 === 0) ? PALETTE.gold : PALETTE.teal;
    const rail = (t < 1693.5) ? `
      <rect x="88" y="676" width="1104" height="14" rx="7" fill="${PALETTE.panelSoft}"/>
      <rect x="88" y="676" width="${barW.toFixed(1)}" height="14" rx="7" fill="${accentShift}"/>
    ` : '';
    return bgSvg() + headerSvg(sc.tag, sc.title, pHead) + body + rail;
  }

  root.ARShared = { renderScene };
})(window);
