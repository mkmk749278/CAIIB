/**
 * CAIIB BFM C05 — Clean Look Stage Renderer
 * Plain espresso background (#0F0D0B), one idea at a time, large DM Sans (>= 32px),
 * synced to C05_words.json, zero people/rooms/decor/captions.
 */
(function (root) {
  const { PALETTE, TYPE, clamp, lerp, easeOut, easeInOut, step } = root.RoomTokens;
  const FONT = "'DM Sans', sans-serif";
  const MONO = "'JetBrains Mono', 'DM Sans', monospace";

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toneColors(tone) {
    if (tone === 'teal') return { stroke: PALETTE.teal, bg: PALETTE.tealDeep, ink: PALETTE.tealBright, accent: PALETTE.teal };
    if (tone === 'coral') return { stroke: PALETTE.coral, bg: PALETTE.coralDeep, ink: '#FFB3A7', accent: PALETTE.coral };
    if (tone === 'emerald') return { stroke: PALETTE.emerald, bg: PALETTE.emeraldDeep, ink: '#8EF2B9', accent: PALETTE.emerald };
    return { stroke: PALETTE.gold, bg: '#261E14', ink: PALETTE.goldBright, accent: PALETTE.gold };
  }

  function bgAndProgress(t, dur) {
    const pw = clamp(t / dur) * 1280;
    return `
      <rect x="0" y="0" width="1280" height="720" fill="${PALETTE.bg}"/>
      <rect x="0" y="714" width="1280" height="6" fill="#241F1A"/>
      <rect x="0" y="714" width="${pw.toFixed(1)}" height="6" fill="${PALETTE.brass}" opacity="0.88"/>
    `;
  }

  function sceneHeader(t, sc, inHeaderOnly) {
    const p = step(t, sc.start, 0.35);
    const yOff = lerp(12, 0, p);
    let out = '';
    if (sc.eyebrow) {
      out += `<g opacity="${p.toFixed(3)}" transform="translate(0,${yOff.toFixed(1)})">
        <text x="80" y="42" font-family="${FONT}" font-size="32" font-weight="700" fill="${PALETTE.gold}" letter-spacing="1.2">${esc(sc.eyebrow)}</text>
      </g>`;
    }
    if (sc.title && !inHeaderOnly) {
      out += `<g opacity="${p.toFixed(3)}" transform="translate(0,${yOff.toFixed(1)})">
        <text x="80" y="104" font-family="${FONT}" font-size="44" font-weight="800" fill="${PALETTE.ink}">${esc(sc.title)}</text>
      </g>`;
    }
    return out;
  }

  function cardBox(x, y, w, h, tone, active, contentHtml, opts) {
    const c = toneColors(tone);
    const sw = active ? 3.5 : 2;
    const fill = active ? c.bg : PALETTE.panel;
    const stroke = active ? c.stroke : '#3B332A';
    const extraAttr = (opts && opts.noCardAttr) ? '' : 'data-card="1"';
    return `
      <g ${extraAttr}>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
        ${contentHtml}
      </g>
    `;
  }

  function countdownIf(t, hold, cx, cy, r) {
    if (!hold) return '';
    return root.RoomCountdown.svg(t, { start: hold.start, end: hold.end, cx: cx || 1150, cy: cy || 585, r: r || 54 });
  }

  // ---- SCENE RENDERERS BY KIND ----

  function renderPauseMcq(t, sc) {
    let svg = sceneHeader(t, sc);
    const subs = sc.subItems || [];
    subs.forEach((it, idx) => {
      if (t < it.at) return;
      const p = step(t, it.at, 0.35);
      const c = toneColors(it.tone);
      const x = 80 + idx * 420;
      svg += `<g opacity="${p.toFixed(3)}" transform="translate(0,${lerp(16, 0, p).toFixed(1)})">
        <rect x="${x}" y="136" width="380" height="72" rx="16" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2.5"/>
        <text x="${x + 190}" y="184" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${c.ink}">${esc(it.text)}</text>
      </g>`;
    });

    const optYStart = subs.length ? 250 : 185;
    const opts = sc.options || [];
    const cols = 2;
    const cardW = 540;
    const cardH = opts.length <= 2 ? 170 : 126;
    const gapX = 40, gapY = 26;
    const revealed = sc.revealAt != null && t >= sc.revealAt;

    opts.forEach((opt, i) => {
      if (t < opt.at) return;
      const p = step(t, opt.at, 0.32);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 80 + col * (cardW + gapX);
      const y = optYStart + row * (cardH + gapY);
      const isCorrect = revealed && i === sc.correctIdx;
      const isDim = revealed && i !== sc.correctIdx;
      const fill = isCorrect ? PALETTE.emeraldDeep : PALETTE.panel;
      const stroke = isCorrect ? PALETTE.emerald : '#4B4136';
      const op = isDim ? 0.45 * p : p;
      svg += `<g data-card="1" opacity="${op.toFixed(3)}" transform="translate(0,${lerp(18, 0, p).toFixed(1)})">
        <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="${isCorrect ? 3.5 : 2}"/>
        <text x="${x + 32}" y="${y + 52}" font-family="${FONT}" font-size="34" font-weight="800" fill="${isCorrect ? '#8EF2B9' : PALETTE.gold}">${esc(opt.label)}.</text>
        <text x="${x + 86}" y="${y + (cardH > 140 ? 112 : 90)}" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">${esc(opt.text)}</text>
      </g>`;
    });

    const noteStart = sc.noteAt != null ? sc.noteAt : sc.revealAt;
    if (sc.note && noteStart != null && t >= noteStart) {
      const np = step(t, noteStart, 0.35);
      svg += `<g opacity="${np.toFixed(3)}">
        <rect x="80" y="512" width="1120" height="72" rx="16" fill="${PALETTE.emeraldDeep}" stroke="${PALETTE.emerald}" stroke-width="2.5"/>
        <text x="640" y="560" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="#8EF2B9">${esc(sc.note)}</text>
      </g>`;
    }
    svg += countdownIf(t, sc.hold, 1140, 585, 52);
    return svg;
  }

  function renderGrid4Reveal(t, sc) {
    let svg = sceneHeader(t, sc);
    if (sc.promptAt && t >= sc.promptAt && t < (sc.promptEnd || 9999)) {
      const pp = step(t, sc.promptAt, 0.3);
      svg += `<g opacity="${pp.toFixed(3)}">
        <rect x="760" y="62" width="340" height="58" rx="14" fill="${PALETTE.tealDeep}" stroke="${PALETTE.teal}" stroke-width="2.5"/>
        <text x="930" y="102" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">${esc(sc.promptText)}</text>
      </g>`;
    }
    const cards = sc.cards || [];
    const w = 530, h = 215, gx = 60, gy = 34;
    cards.forEach((c, i) => {
      if (t < c.at) return;
      const p = step(t, c.at, 0.32);
      const rev = t >= c.revAt;
      const col = i % 2, row = Math.floor(i / 2);
      const x = 80 + col * (w + gx), y = 148 + row * (h + gy);
      const tc = toneColors(c.tone);
      const bodyTxt = rev ? c.val : '?';
      const bodyCol = rev ? tc.ink : PALETTE.inkMuted;
      const inner = `
        <text x="${x + 34}" y="${y + 58}" font-family="${FONT}" font-size="36" font-weight="800" fill="${tc.accent}">${esc(c.label)}</text>
        <text x="${x + 34}" y="${y + 150}" font-family="${FONT}" font-size="60" font-weight="800" fill="${bodyCol}">${esc(bodyTxt)}</text>
      `;
      svg += `<g opacity="${p.toFixed(3)}">${cardBox(x, y, w, h, c.tone, rev, inner)}</g>`;
    });
    svg += countdownIf(t, sc.hold, 1175, 92, 46);
    return svg;
  }

  function renderBigRevealList(t, sc) {
    let svg = sceneHeader(t, sc);
    const rev = t >= sc.heroAt;
    if (!rev) {
      const p = step(t, sc.start, 0.35);
      const inner = `
        <text x="640" y="290" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="700" fill="${PALETTE.inkMuted}">Commercial Banks SLR</text>
        <text x="640" y="405" text-anchor="middle" font-family="${FONT}" font-size="88" font-weight="800" fill="${PALETTE.gold}">? %</text>
      `;
      svg += `<g opacity="${p.toFixed(3)}">${cardBox(220, 190, 840, 290, 'gold', true, inner)}</g>`;
    } else {
      const hp = step(t, sc.heroAt, 0.35);
      svg += `<g opacity="${hp.toFixed(3)}">
        <text x="80" y="232" font-family="${FONT}" font-size="78" font-weight="800" fill="${PALETTE.goldBright}">${esc(sc.hero)}</text>
      </g>`;
      const pills = sc.pills || [];
      pills.forEach((pl, i) => {
        if (t < pl.at) return;
        const pp = step(t, pl.at, 0.3);
        const col = i % 2, row = Math.floor(i / 2);
        const x = 80 + col * 560, y = 295 + row * 135;
        const inner = `
          <text x="${x + 34}" y="${y + 44}" font-family="${FONT}" font-size="32" font-weight="700" fill="${PALETTE.teal}">SLR ASSET ${i + 1}</text>
          <text x="${x + 34}" y="${y + 92}" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.ink}">${esc(pl.text)}</text>
        `;
        svg += `<g opacity="${pp.toFixed(3)}">${cardBox(x, y, 520, 114, i % 2 === 0 ? 'gold' : 'teal', true, inner)}</g>`;
      });
    }
    svg += countdownIf(t, sc.hold, 1145, 585, 52);
    svg += countdownIf(t, sc.hold2, 1218, 585, 42);
    return svg;
  }

  function renderTwoPhaseCards(t, sc) {
    let svg = sceneHeader(t, sc);
    const arr = t < sc.phase2At ? sc.phase1 : sc.phase2;
    const w = 350, h = 290, gap = 35;
    arr.forEach((c, i) => {
      if (t < c.at) return;
      const p = step(t, c.at, 0.35);
      const x = 80 + i * (w + gap), y = 200;
      const tc = toneColors(c.tone);
      const inner = `
        <text x="${x + 28}" y="${y + 72}" font-family="${FONT}" font-size="36" font-weight="800" fill="${tc.accent}">${esc(c.head)}</text>
        <text x="${x + 28}" y="${y + 190}" font-family="${FONT}" font-size="40" font-weight="800" fill="${PALETTE.ink}">${esc(c.body)}</text>
      `;
      svg += `<g opacity="${p.toFixed(3)}" transform="translate(0,${lerp(20, 0, p).toFixed(1)})">${cardBox(x, y, w, h, c.tone, true, inner)}</g>`;
    });
    return svg;
  }

  function renderTwoCards(t, sc) {
    let svg = sceneHeader(t, sc);
    const w = 530, h = 360, gap = 60;
    (sc.cards || []).forEach((c, i) => {
      if (t < c.at) return;
      const p = step(t, c.at, 0.35);
      const x = 80 + i * (w + gap), y = 180;
      const tc = toneColors(c.tone);
      const inner = `
        <text x="${x + 36}" y="${y + 68}" font-family="${FONT}" font-size="36" font-weight="700" fill="${tc.accent}">${esc(c.head)}</text>
        <text x="${x + 36}" y="${y + 195}" font-family="${FONT}" font-size="64" font-weight="800" fill="${PALETTE.ink}">${esc(c.big)}</text>
        <text x="${x + 36}" y="${y + 290}" font-family="${FONT}" font-size="36" font-weight="600" fill="${PALETTE.inkMuted}">${esc(c.sub)}</text>
      `;
      svg += `<g opacity="${p.toFixed(3)}" transform="translate(0,${lerp(20, 0, p).toFixed(1)})">${cardBox(x, y, w, h, c.tone, true, inner)}</g>`;
    });
    return svg;
  }

  function renderListTwoCol(t, sc) {
    let svg = sceneHeader(t, sc);
    function drawCol(x, head, tone, colAt, items) {
      if (!items.length) return '';
      const effAt = Math.max(colAt, items[0].at);
      if (t < effAt) return '';
      const p = step(t, effAt, 0.35);
      const tc = toneColors(tone);
      let rows = `<text x="${x + 32}" y="206" font-family="${FONT}" font-size="38" font-weight="800" fill="${tc.accent}">${esc(head)}</text>`;
      let visibleCount = 0;
      items.forEach((it, idx) => {
        if (t < it.at) return;
        visibleCount++;
        const ip = idx === 0 ? p : step(t, it.at, 0.3);
        const y = 278 + idx * 72;
        const col = it.tone === 'coral' ? PALETTE.coral : PALETTE.ink;
        rows += `<text x="${x + 32}" y="${y}" opacity="${ip.toFixed(3)}" font-family="${FONT}" font-size="34" font-weight="700" fill="${col}">• ${esc(it.text)}</text>`;
      });
      const boxH = Math.max(185, 110 + visibleCount * 72);
      return `<g opacity="${p.toFixed(3)}">${cardBox(x, 148, 540, boxH, tone, true, rows)}</g>`;
    }
    svg += drawCol(80, sc.leftHead, sc.leftTone, sc.leftAt, sc.leftItems || []);
    svg += drawCol(660, sc.rightHead, sc.rightTone, sc.rightAt, sc.rightItems || []);
    return svg;
  }

  function renderThreeCards(t, sc) {
    let svg = sceneHeader(t, sc);
    const hasBanner = Boolean(sc.banner);
    const w = 350, h = hasBanner ? 268 : 390, gap = 35;
    const baseY = hasBanner ? 148 : 168;
    (sc.cards || []).forEach((c, i) => {
      if (t < c.at) return;
      const p = step(t, c.at, 0.35);
      const x = 80 + i * (w + gap), y = baseY;
      const swapped = c.swapAt != null && t >= c.swapAt;
      const cardTone = swapped ? 'emerald' : c.tone;
      const tc = toneColors(cardTone);
      const bigTxt = swapped ? (c.swapBig || c.big) : c.big;
      const subTxt = swapped ? (c.swapSub || c.sub) : c.sub;
      let sub2Html = '';
      if (c.sub2 && t >= (c.sub2At || c.at)) {
        const sp = step(t, c.sub2At || c.at, 0.3);
        sub2Html = `<text x="${x + 26}" y="${y + (hasBanner ? 242 : 322)}" opacity="${sp.toFixed(3)}" font-family="${FONT}" font-size="32" font-weight="700" fill="${tc.ink}">${esc(c.sub2)}</text>`;
      }
      const inner = `
        <text x="${x + 26}" y="${y + (hasBanner ? 54 : 62)}" font-family="${FONT}" font-size="34" font-weight="800" fill="${tc.accent}">${esc(c.head)}</text>
        <text x="${x + 26}" y="${y + (hasBanner ? 144 : 178)}" font-family="${FONT}" font-size="${Math.min(48, 300 / (0.56 * String(bigTxt).length)).toFixed(1)}" font-weight="800" fill="${PALETTE.ink}">${esc(bigTxt)}</text>
        <text x="${x + 26}" y="${y + (hasBanner ? 218 : 258)}" font-family="${FONT}" font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">${esc(subTxt)}</text>
        ${sub2Html}
      `;
      svg += `<g opacity="${p.toFixed(3)}" transform="translate(0,${lerp(18, 0, p).toFixed(1)})">${cardBox(x, y, w, h, cardTone, true, inner)}</g>`;
    });
    if (hasBanner && t >= sc.bannerAt) {
      const bp = step(t, sc.bannerAt, 0.35);
      const bInner = `<text x="640" y="490" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.goldBright}">${esc(sc.banner)}</text>`;
      svg += `<g opacity="${bp.toFixed(3)}">${cardBox(80, 434, 1120, 88, 'emerald', true, bInner, { noCardAttr: true })}</g>`;
    }
    svg += countdownIf(t, sc.hold, 1145, 625, 48);
    return svg;
  }

  function renderGrid4Build(t, sc) {
    let svg = sceneHeader(t, sc);
    const w = 530, h = 215, gx = 60, gy = 34;
    (sc.cards || []).forEach((c, i) => {
      if (t < c.at) return;
      const p = step(t, c.at, 0.35);
      const col = i % 2, row = Math.floor(i / 2);
      const x = 80 + col * (w + gx), y = 152 + row * (h + gy);
      const tc = toneColors(c.tone);
      const inner = `
        <text x="${x + 32}" y="${y + 68}" font-family="${FONT}" font-size="38" font-weight="800" fill="${tc.accent}">${esc(c.head)}</text>
        <text x="${x + 32}" y="${y + 150}" font-family="${FONT}" font-size="38" font-weight="700" fill="${PALETTE.ink}">${esc(c.body)}</text>
      `;
      svg += `<g opacity="${p.toFixed(3)}">${cardBox(x, y, w, h, c.tone, true, inner)}</g>`;
    });
    return svg;
  }

  function renderStripsVisual(t, sc) {
    let svg = sceneHeader(t, sc);
    const ev = sc.events;
    // Phase A (ev[0]..ev[3]): 12 Jun 2025 Rule + SGS Eligibility + Reconstitution + Dec 2026 badge
    if (t < ev[4].at) {
      const cards = [
        { at: ev[0].at, head: '12 Jun 2025 Rule', big: 'Expanded', sub: 'Centre + State', tone: 'gold' },
        { at: ev[1].at, head: 'Eligible SGS', big: '≤ 14 Yrs', sub: 'Fixed · ≥ ₹1,000 Cr', tone: 'teal' },
        { at: ev[2].at, head: 'Reconstitution', big: 'Reassemble', sub: 'Back on e-Kuber', tone: 'gold' },
      ];
      cards.forEach((c, i) => {
        if (t < c.at) return;
        const p = step(t, c.at, 0.35);
        const x = 80 + i * 385, y = 175;
        const tc = toneColors(c.tone);
        const inner = `
          <text x="${x + 26}" y="${y + 66}" font-family="${FONT}" font-size="34" font-weight="800" fill="${tc.accent}">${esc(c.head)}</text>
          <text x="${x + 26}" y="${y + 180}" font-family="${FONT}" font-size="48" font-weight="800" fill="${PALETTE.ink}">${esc(c.big)}</text>
          <text x="${x + 26}" y="${y + 270}" font-family="${FONT}" font-size="32" font-weight="600" fill="${PALETTE.inkMuted}">${esc(c.sub)}</text>
        `;
        svg += `<g opacity="${p.toFixed(3)}">${cardBox(x, y, 350, 325, c.tone, true, inner)}</g>`;
      });
      if (t >= ev[3].at) {
        const dp = step(t, ev[3].at, 0.35);
        svg += `<g opacity="${dp.toFixed(3)}">
          <rect x="80" y="535" width="1120" height="78" rx="16" fill="#2A2116" stroke="${PALETTE.gold}" stroke-width="2.5"/>
          <text x="640" y="586" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.goldBright}">Tested Dec 2026</text>
        </g>`;
      }
    } else {
      // Phase B: ev[4]=PHASE_B, ev[5]=COUPONS, ev[6]=PAR, ev[7]=ELEVEN, ev[8]=NO_AUCTION, ev[9]=EXISTING, ev[10]=AFS
      const pCount = step(t, ev[4].at, 0.4);
      const showCoupons = t >= ev[5].at;
      const showPar = t >= ev[6].at;
      const splitP = easeInOut(step(t, ev[7].at - 1.0, 1.0));
      const noAuc = t >= ev[8].at;
      const existB = t >= ev[9].at;
      const afs = t >= ev[10].at;

      const headTxt = !showCoupons ? 'How many STRIPS pieces from a 5-year bond?' : ('5-Year Bond = 10 Coupons' + (showPar ? ' + 1 Principal' : ''));
      svg += `<g opacity="${pCount.toFixed(3)}">
        <text x="80" y="182" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.gold}">${esc(headTxt)}</text>
      </g>`;

      if (showCoupons) {
        const cp = step(t, ev[5].at, 0.35);
        svg += `<g opacity="${cp.toFixed(3)}">`;
        for (let i = 0; i < 10; i++) {
          const bx = 80 + i * (72 + 12 * splitP);
          svg += `<rect x="${bx.toFixed(1)}" y="220" width="64" height="120" rx="10" fill="${PALETTE.tealDeep}" stroke="${PALETTE.teal}" stroke-width="2.5"/>`;
          svg += `<text x="${(bx + 32).toFixed(1)}" y="294" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${PALETTE.tealBright}">C${i + 1}</text>`;
        }
        svg += `</g>`;
      }
      if (showPar) {
        const pp = step(t, ev[6].at, 0.35);
        const px = 80 + 10 * (72 + 12 * splitP) + 24 * splitP;
        svg += `<g opacity="${pp.toFixed(3)}">
          <rect x="${px.toFixed(1)}" y="220" width="170" height="120" rx="12" fill="#3B2B14" stroke="${PALETTE.gold}" stroke-width="3"/>
          <text x="${(px + 85).toFixed(1)}" y="294" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.goldBright}">PAR</text>
        </g>`;
      }
      if (t >= ev[7].at) {
        const ep = step(t, ev[7].at, 0.35);
        svg += `<text x="80" y="438" opacity="${ep.toFixed(3)}" font-family="${FONT}" font-size="64" font-weight="800" fill="${PALETTE.goldBright}">11 Pieces</text>`;
      }
      if (noAuc) {
        const np = step(t, ev[8].at, 0.35);
        const txt = existB ? 'Cut from existing G-Sec only' : 'Not auctioned by RBI';
        svg += `<text x="450" y="438" opacity="${np.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.coral}">${esc(txt)}</text>`;
      }
      if (afs) {
        const ap = step(t, ev[10].at, 0.35);
        const inner = `
          <text x="112" y="546" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.teal}">PORTFOLIO RULE</text>
          <text x="112" y="600" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">Strip from AFS or FVTPL · Zero P&amp;L booked</text>
        `;
        svg += `<g opacity="${ap.toFixed(3)}">${cardBox(80, 494, 1120, 134, 'teal', true, inner)}</g>`;
      }
    }
    return svg;
  }

  function renderMythVsRule(t, sc) {
    let svg = sceneHeader(t, sc);
    const mp = step(t, sc.mythAt, 0.35);
    const slashed = t >= sc.ruleAt;
    const mythInner = `
      <text x="112" y="206" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.coral}">${esc(sc.mythTitle)}</text>
      <text x="112" y="264" font-family="${FONT}" font-size="40" font-weight="700" fill="${slashed ? PALETTE.inkMuted : PALETTE.ink}">${esc(sc.mythBody)}</text>
      ${slashed ? `<line x1="108" y1="252" x2="720" y2="252" stroke="${PALETTE.coral}" stroke-width="5"/>` : ''}
    `;
    svg += `<g opacity="${mp.toFixed(3)}">${cardBox(80, 152, 1120, 140, 'coral', true, mythInner)}</g>`;

    if (slashed) {
      const rp = step(t, sc.ruleAt, 0.35);
      svg += `<text x="80" y="366" opacity="${rp.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.emerald}">${esc(sc.ruleTitle)}</text>`;
      (sc.buckets || []).forEach((b, i) => {
        if (t < b.at) return;
        const bp = step(t, b.at, 0.32);
        const x = 80 + i * 385, y = 398;
        const tone = i === 2 ? 'teal' : 'gold';
        const tc = toneColors(tone);
        const inner = `
          <text x="${x + 30}" y="${y + 82}" font-family="${FONT}" font-size="56" font-weight="800" fill="${tc.ink}">${esc(b.name)}</text>
          <text x="${x + 30}" y="${y + 162}" font-family="${FONT}" font-size="34" font-weight="700" fill="${PALETTE.ink}">${esc(b.sub)}</text>
        `;
        svg += `<g opacity="${bp.toFixed(3)}">${cardBox(x, y, 350, 210, tone, true, inner)}</g>`;
      });
    }
    return svg;
  }

  function renderMultiCheck(t, sc) {
    let svg = sceneHeader(t, sc);
    if (sc.recapAt && t >= sc.recapAt) {
      const rp = step(t, sc.recapAt, 0.35);
      const show2 = sc.recap2 && sc.recap2At && t >= sc.recap2At;
      const show3 = sc.recap3 && sc.recap3At && t >= sc.recap3At;
      let inner = `
        <text x="640" y="248" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.gold}">CHAPTER TAKEAWAY</text>
        <text x="640" y="332" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${PALETTE.ink}">${esc(sc.recap)}</text>
      `;
      if (show2) {
        const p2 = step(t, sc.recap2At, 0.3);
        inner += `<text x="640" y="408" text-anchor="middle" opacity="${p2.toFixed(3)}" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.tealBright}">${esc(sc.recap2)}</text>`;
      }
      if (show3) {
        const p3 = step(t, sc.recap3At, 0.3);
        inner += `<text x="640" y="480" text-anchor="middle" opacity="${p3.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.coral}">${esc(sc.recap3)}</text>`;
      }
      svg += `<g opacity="${rp.toFixed(3)}">${cardBox(80, 180, 1120, 345, 'gold', true, inner)}</g>`;
      return svg;
    }

    const checks = sc.checks || [];
    if (checks.length && t < checks[0].start) {
      const ip = step(t, sc.start, 0.3);
      const introInner = `
        <text x="640" y="310" text-anchor="middle" font-family="${FONT}" font-size="42" font-weight="800" fill="${PALETTE.goldBright}">Quick Check</text>
        <text x="640" y="388" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">${checks.length} Rapid Questions</text>
      `;
      svg += `<g opacity="${ip.toFixed(3)}">${cardBox(220, 215, 840, 235, 'teal', true, introInner)}</g>`;
      return svg;
    }

    let active = checks[0];
    for (const c of checks) {
      if (t >= c.start) active = c;
    }
    const qp = step(t, active.start, 0.3);
    const rev = t >= active.revAt;
    const qInner = `
      <text x="116" y="232" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.gold}">QUESTION</text>
      <text x="116" y="316" font-family="${FONT}" font-size="40" font-weight="800" fill="${PALETTE.ink}">${esc(active.q)}</text>
    `;
    svg += `<g opacity="${qp.toFixed(3)}">${cardBox(80, 170, 1120, 200, 'gold', true, qInner)}</g>`;

    if (rev) {
      const ap = step(t, active.revAt, 0.3);
      const aInner = `
        <text x="116" y="468" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.emerald}">ANSWER</text>
        <text x="116" y="556" font-family="${FONT}" font-size="52" font-weight="800" fill="${PALETTE.ink}">${esc(active.ans)}</text>
      `;
      svg += `<g opacity="${ap.toFixed(3)}">${cardBox(80, 410, 1120, 195, 'emerald', true, aInner)}</g>`;
    } else if (t >= active.holdStart && t < active.holdEnd) {
      svg += root.RoomCountdown.svg(t, { start: active.holdStart, end: active.holdEnd, cx: 640, cy: 525, r: 58 });
    }
    return svg;
  }

  function renderSingleCheck(t, sc) {
    let svg = sceneHeader(t, sc);
    const qStart = sc.qAt || sc.start;
    if (t < qStart) {
      const ip = step(t, sc.start, 0.3);
      const introInner = `
        <text x="640" y="310" text-anchor="middle" font-family="${FONT}" font-size="42" font-weight="800" fill="${PALETTE.tealBright}">${esc(sc.eyebrow)}</text>
        <text x="640" y="388" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">${esc(sc.title)}</text>
      `;
      svg += `<g opacity="${ip.toFixed(3)}">${cardBox(180, 215, 920, 235, 'teal', true, introInner)}</g>`;
      return svg;
    }

    const qp = step(t, qStart, 0.35);
    const rev = t >= sc.ansAt;
    let extraQ = '';
    if (sc.qSub && sc.qSubAt && t >= sc.qSubAt && !rev) {
      const sp = step(t, sc.qSubAt, 0.3);
      const tipActive = sc.qTip && sc.qTipAt && t >= sc.qTipAt;
      const txt = tipActive ? sc.qTip : sc.qSub;
      extraQ = `<text x="116" y="362" opacity="${sp.toFixed(3)}" font-family="${FONT}" font-size="34" font-weight="700" fill="${tipActive ? PALETTE.goldBright : PALETTE.tealBright}">${esc(txt)}</text>`;
    }
    const qInner = `
      <text x="116" y="222" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.gold}">QUESTION</text>
      <text x="116" y="298" font-family="${FONT}" font-size="42" font-weight="800" fill="${PALETTE.ink}">${esc(sc.q)}</text>
      ${extraQ}
    `;
    svg += `<g opacity="${qp.toFixed(3)}">${cardBox(80, 162, 1120, 224, 'gold', true, qInner)}</g>`;

    if (rev) {
      const ap = step(t, sc.ansAt, 0.35);
      const showSub = sc.ansSub && (sc.ansSubAt == null || t >= sc.ansSubAt);
      const sp = showSub ? step(t, sc.ansSubAt || sc.ansAt, 0.3) : 0;
      const aInner = `
        <text x="116" y="488" font-family="${FONT}" font-size="60" font-weight="800" fill="#8EF2B9">${esc(sc.ans)}</text>
        ${showSub ? `<text x="116" y="564" opacity="${sp.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">${esc(sc.ansSub)}</text>` : ''}
      `;
      svg += `<g opacity="${ap.toFixed(3)}">${cardBox(80, 412, 1120, 198, 'emerald', true, aInner)}</g>`;
    } else {
      svg += countdownIf(t, sc.hold, 640, 530, 56);
    }
    return svg;
  }

  function renderSeeSawPv(t, sc) {
    let svg = sceneHeader(t, sc);
    const fp = step(t, sc.formulaAt, 0.35);
    const fInner = `
      <text x="112" y="176" font-family="${FONT}" font-size="32" font-weight="800" fill="${PALETTE.gold}">FAIR PRICE</text>
      <text x="112" y="224" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.ink}">Future Cash Flows ÷ (1 + YTM)ⁿ</text>
    `;
    svg += `<g opacity="${fp.toFixed(3)}">${cardBox(80, 132, 1120, 110, 'gold', true, fInner)}</g>`;

    const tipUp = easeInOut(step(t, sc.tipUpAt, 0.8));
    const tipDown = easeInOut(step(t, sc.tipDownAt, 0.8));
    const back = easeInOut(step(t, sc.meeraAt, 0.8));
    const down = tipDown * (1 - back);
    const angle = lerp(0, 8, tipUp) - lerp(0, 16, down);
    const fulcrumX = 640, fulcrumY = 382;
    svg += `
      <g>
        <polygon points="${fulcrumX},${fulcrumY} ${fulcrumX - 30},${fulcrumY + 46} ${fulcrumX + 30},${fulcrumY + 46}" fill="${PALETTE.brass}"/>
        <g transform="rotate(${angle.toFixed(2)}, ${fulcrumX}, ${fulcrumY})">
          <rect x="260" y="${fulcrumY - 10}" width="760" height="18" rx="9" fill="${PALETTE.brassLight}"/>
          <rect x="275" y="${fulcrumY - 94}" width="240" height="78" rx="16" fill="${PALETTE.tealDeep}" stroke="${PALETTE.teal}" stroke-width="3"/>
          <text x="395" y="${fulcrumY - 42}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.tealBright}">YIELD ${down > 0.5 ? '↓' : '↑'}</text>
          <rect x="765" y="${fulcrumY - 94}" width="240" height="78" rx="16" fill="#3B2B14" stroke="${PALETTE.gold}" stroke-width="3"/>
          <text x="885" y="${fulcrumY - 42}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.goldBright}">PRICE ${down > 0.5 ? '↑' : '↓'}</text>
        </g>
      </g>
    `;

    let noteTxt = '', noteTone = 'gold';
    if (t >= sc.meeraAt) { noteTxt = 'Meera: Fixed coupon · Rate ↑ → Price ↓'; noteTone = 'emerald'; }
    else if (t >= sc.trapAt) { noteTxt = 'Not 1-for-1: Drop depends on Maturity & Duration'; noteTone = 'coral'; }
    else if (t >= sc.tipDownAt) { noteTxt = 'Yields ↓ → Prices ↑ · Reinvest at lower rates'; noteTone = 'teal'; }
    else if (t >= sc.tipUpAt) { noteTxt = 'Yields ↑ → Denominator grows → Prices ↓'; noteTone = 'gold'; }
    else if (t >= sc.calcRuleAt) { noteTxt = 'Basic Calculator: Divide repeatedly by (1 + r)'; noteTone = 'teal'; }
    else if (sc.ytmDefAt && t >= sc.ytmDefAt) { noteTxt = 'YTM: Yearly return if held to maturity'; noteTone = 'gold'; }
    if (noteTxt) {
      const tc = toneColors(noteTone);
      const nInner = `<text x="640" y="492" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${tc.ink}">${esc(noteTxt)}</text>`;
      svg += cardBox(80, 434, 1120, 90, noteTone, true, nInner, { noCardAttr: true });
    }
    return svg;
  }

  function renderWorkedSum(t, sc) {
    let svg = sceneHeader(t, sc);
    if (sc.pre1At != null && t < (sc.hintAt || 9999)) {
      const p1 = step(t, sc.pre1At, 0.35);
      const inner1 = `
        <text x="116" y="222" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.coral}">${esc(sc.pre1Head || 'NOTE')}</text>
        <text x="116" y="298" font-family="${FONT}" font-size="40" font-weight="800" fill="${PALETTE.ink}">${esc(sc.pre1Body)}</text>
      `;
      svg += `<g opacity="${p1.toFixed(3)}">${cardBox(80, 162, 1120, 184, 'coral', true, inner1)}</g>`;
      if (sc.pre2At != null && t >= sc.pre2At) {
        const p2 = step(t, sc.pre2At, 0.35);
        const inner2 = `<text x="640" y="446" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.tealBright}">${esc(sc.pre2Body)}</text>`;
        svg += `<g opacity="${p2.toFixed(3)}">${cardBox(80, 382, 1120, 102, 'teal', true, inner2, { noCardAttr: true })}</g>`;
      }
      return svg;
    }
    let activeHint = null;
    if (sc.hint3 && sc.hint3At && t >= sc.hint3At) activeHint = { txt: sc.hint3, at: sc.hint3At, col: PALETTE.goldBright };
    else if (sc.hint2 && sc.hint2At && t >= sc.hint2At) activeHint = { txt: sc.hint2, at: sc.hint2At, col: PALETTE.tealBright };
    else if (sc.hint && t >= (sc.hintAt || sc.start)) activeHint = { txt: sc.hint, at: sc.hintAt || sc.start, col: PALETTE.tealBright };

    if (activeHint) {
      const hp = step(t, activeHint.at, 0.3);
      svg += `<text x="80" y="160" opacity="${hp.toFixed(3)}" font-family="${FONT}" font-size="34" font-weight="700" fill="${activeHint.col}">${esc(activeHint.txt)}</text>`;
    }

    const baseY = (sc.hint || sc.hint2 || sc.hint3) ? 190 : 155;
    const steps = sc.steps || [];
    steps.forEach((st, i) => {
      if (t < st.at) return;
      const p = step(t, st.at, 0.3);
      const showVal = t >= (st.valAt || st.at);
      const y = baseY + i * 102;
      svg += `<g opacity="${p.toFixed(3)}">
        <rect x="80" y="${y}" width="1120" height="84" rx="16" fill="${PALETTE.panel}" stroke="#3D352B" stroke-width="2"/>
        <text x="114" y="${y + 54}" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.ink}">${esc(showVal && st.lhs2 ? st.lhs2 : st.lhs)}</text>
        ${showVal ? `<text x="1164" y="${y + 56}" text-anchor="end" font-family="${MONO}" font-size="40" font-weight="800" fill="${PALETTE.goldBright}">${esc(st.rhs)}</text>` : ''}
      </g>`;
    });

    if (sc.total && t >= sc.totalAt) {
      const tp = step(t, sc.totalAt, 0.35);
      const showTot = t >= (sc.totalValAt || sc.totalAt);
      const ty = Math.min(516, baseY + steps.length * 102 + 12);
      svg += `<g opacity="${tp.toFixed(3)}">
        <rect x="80" y="${ty}" width="1120" height="96" rx="18" fill="${PALETTE.emeraldDeep}" stroke="${PALETTE.emerald}" stroke-width="3"/>
        <text x="114" y="${ty + 62}" font-family="${FONT}" font-size="38" font-weight="800" fill="#8EF2B9">${esc(sc.totalLabel)}</text>
        ${showTot ? `<text x="1164" y="${ty + 66}" text-anchor="end" font-family="${MONO}" font-size="52" font-weight="800" fill="${PALETTE.ink}">${esc(sc.total)}</text>` : ''}
      </g>`;
    }

    if (sc.trap && t >= sc.trapAt) {
      const trp = step(t, sc.trapAt, 0.3);
      const trCol = sc.trapTone === 'emerald' ? PALETTE.emerald : PALETTE.coral;
      svg += `<text x="80" y="666" opacity="${trp.toFixed(3)}" font-family="${FONT}" font-size="34" font-weight="800" fill="${trCol}">${esc(sc.trap)}</text>`;
    }

    svg += countdownIf(t, sc.hold, 640, (sc.hold && sc.hold.y) || 500, 56);
    return svg;
  }

  function renderDirtyAndDays(t, sc) {
    let svg = sceneHeader(t, sc);
    if (t >= sc.cleanAt) {
      const p1 = step(t, sc.cleanAt, 0.3);
      svg += `<g opacity="${p1.toFixed(3)}">
        <rect x="80" y="155" width="320" height="110" rx="18" fill="#2A2116" stroke="${PALETTE.gold}" stroke-width="2.5"/>
        <text x="240" y="222" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.goldBright}">Clean Price</text>
      </g>`;
    }
    if (t >= sc.accAt) {
      const p2 = step(t, sc.accAt, 0.3);
      svg += `<g opacity="${p2.toFixed(3)}">
        <text x="440" y="224" text-anchor="middle" font-family="${FONT}" font-size="48" font-weight="800" fill="${PALETTE.ink}">+</text>
        <rect x="480" y="155" width="320" height="110" rx="18" fill="${PALETTE.tealDeep}" stroke="${PALETTE.teal}" stroke-width="2.5"/>
        <text x="640" y="222" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.tealBright}">Accrued Int</text>
      </g>`;
    }
    if (t >= sc.dirtyAt) {
      const p3 = step(t, sc.dirtyAt, 0.3);
      svg += `<g opacity="${p3.toFixed(3)}">
        <text x="840" y="224" text-anchor="middle" font-family="${FONT}" font-size="48" font-weight="800" fill="${PALETTE.ink}">=</text>
        <rect x="880" y="155" width="320" height="110" rx="18" fill="${PALETTE.emeraldDeep}" stroke="${PALETTE.emerald}" stroke-width="3"/>
        <text x="1040" y="222" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="#8EF2B9">Dirty Price</text>
      </g>`;
    }

    (sc.dayCards || []).forEach((dc, i) => {
      if (t < dc.at) return;
      const dp = step(t, dc.at, 0.35);
      const x = 80 + i * 385, y = 330;
      const tc = toneColors(dc.tone);
      const inner = `
        <text x="${x + 175}" y="${y + 72}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${tc.accent}">${esc(dc.head)}</text>
        <text x="${x + 175}" y="${y + 174}" text-anchor="middle" font-family="${MONO}" font-size="44" font-weight="800" fill="${PALETTE.ink}">${esc(dc.val)}</text>
      `;
      svg += `<g opacity="${dp.toFixed(3)}">${cardBox(x, y, 350, 240, dc.tone, true, inner)}</g>`;
    });
    return svg;
  }

  function renderYieldCurves(t, sc) {
    let svg = sceneHeader(t, sc);
    const ap = step(t, sc.axesAt, 0.35);
    svg += `<g opacity="${ap.toFixed(3)}">
      <line x1="160" y1="382" x2="860" y2="382" stroke="${PALETTE.inkMuted}" stroke-width="3"/>
      <line x1="160" y1="382" x2="160" y2="146" stroke="${PALETTE.inkMuted}" stroke-width="3"/>
      <text x="510" y="422" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="700" fill="${PALETTE.inkMuted}">Maturity (Tenor) →</text>
      <text x="80" y="180" font-family="${FONT}" font-size="32" font-weight="700" fill="${PALETTE.inkMuted}">Yield</text>
    </g>`;

    if (t >= sc.normalAt) {
      const p = step(t, sc.normalAt, 0.6);
      svg += `<path d="M 185 352 Q 420 265 830 176" fill="none" stroke="${PALETTE.emerald}" stroke-width="7" stroke-dasharray="800" stroke-dashoffset="${((1 - p) * 800).toFixed(1)}" stroke-linecap="round"/>`;
      svg += `<text x="895" y="188" opacity="${p.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.emerald}">Normal (Up)</text>`;
    }
    if (t >= sc.flatAt) {
      const p = step(t, sc.flatAt, 0.5);
      svg += `<path d="M 185 266 L 830 266" fill="none" stroke="${PALETTE.gold}" stroke-width="6" stroke-dasharray="700" stroke-dashoffset="${((1 - p) * 700).toFixed(1)}" stroke-linecap="round"/>`;
      svg += `<text x="895" y="278" opacity="${p.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.gold}">Flat</text>`;
    }
    if (t >= sc.invAt) {
      const p = step(t, sc.invAt, 0.6);
      svg += `<path d="M 185 180 Q 420 268 830 356" fill="none" stroke="${PALETTE.coral}" stroke-width="7" stroke-dasharray="800" stroke-dashoffset="${((1 - p) * 800).toFixed(1)}" stroke-linecap="round"/>`;
      svg += `<text x="895" y="368" opacity="${p.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.coral}">Inverted (Down)</text>`;
    }
    if (t >= sc.zeroAt) {
      const p = step(t, sc.zeroAt, 0.35);
      const zInner = `<text x="640" y="494" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">Zero-Coupon Curve: No reinvestment-rate assumption</text>`;
      svg += `<g opacity="${p.toFixed(3)}">${cardBox(80, 440, 1120, 84, 'teal', true, zInner, { noCardAttr: true })}</g>`;
    }
    return svg;
  }

  function renderLinkedSteps(t, sc) {
    let svg = sceneHeader(t, sc);
    const steps = sc.steps || [];
    if (sc.introAt && t >= sc.introAt && steps.length && t < steps[0].start) {
      const ip = step(t, sc.introAt, 0.35);
      const inner = `
        <text x="116" y="254" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.tealBright}">CASE SETUP</text>
        <text x="116" y="336" font-family="${FONT}" font-size="40" font-weight="800" fill="${PALETTE.ink}">${esc(sc.introText)}</text>
      `;
      svg += `<g opacity="${ip.toFixed(3)}">${cardBox(80, 186, 1120, 210, 'teal', true, inner)}</g>`;
      return svg;
    }

    steps.forEach((st, i) => {
      if (t < st.start) return;
      const p = step(t, st.start, 0.35);
      const rev = t >= st.revAt;
      const rev2 = st.rev2At != null ? (t >= st.rev2At) : rev;
      const y = 144 + i * 154;
      const tone = rev2 ? 'emerald' : (rev ? 'teal' : 'gold');
      const tc = toneColors(tone);
      const waitingTxt = (st.promptAt && t >= st.promptAt) ? (st.promptTxt || 'Your turn on calculator') : 'Calculate now...';
      const bodyTxt = rev2 ? st.calc : (rev ? (st.calc1 || st.calc) : waitingTxt);
      const inner = `
        <text x="114" y="${y + 48}" font-family="${FONT}" font-size="34" font-weight="800" fill="${tc.accent}">${esc(st.label)}</text>
        <text x="114" y="${y + 106}" font-family="${FONT}" font-size="34" font-weight="700" fill="${PALETTE.ink}">${esc(bodyTxt)}</text>
        ${rev2 ? `<text x="1164" y="${y + 108}" text-anchor="end" font-family="${MONO}" font-size="46" font-weight="800" fill="#8EF2B9">${esc(st.ans)}</text>` : ''}
      `;
      svg += `<g opacity="${p.toFixed(3)}">${cardBox(80, y, 1120, 138, tone, true, inner)}</g>`;
      if (!rev && t >= st.holdStart && t < st.holdEnd) {
        svg += root.RoomCountdown.svg(t, { start: st.holdStart, end: st.holdEnd, cx: 1095, cy: y + 70, r: 46 });
      }
    });

    if (sc.footer && t >= sc.footerAt) {
      const fp = step(t, sc.footerAt, 0.35);
      svg += `<g opacity="${fp.toFixed(3)}">
        <rect x="80" y="450" width="1120" height="74" rx="16" fill="#2A2116" stroke="${PALETTE.gold}" stroke-width="2.5"/>
        <text x="640" y="500" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${PALETTE.goldBright}">${esc(sc.footer)}</text>
      </g>`;
    }
    return svg;
  }

  function renderMindMap(t, sc) {
    let svg = sceneHeader(t, sc);
    const hp = step(t, sc.hubAt, 0.35);
    svg += `<g opacity="${hp.toFixed(3)}">
      <rect x="490" y="156" width="300" height="96" rx="48" fill="#3B2B14" stroke="${PALETTE.gold}" stroke-width="3.5"/>
      <text x="640" y="218" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="800" fill="${PALETTE.goldBright}">BONDS</text>
    </g>`;

    const branches = [
      { at: sc.b1At, x: 80, head: '1. Varieties', body: '7 Types · SLR', tone: 'gold' },
      { at: sc.b2At, x: 465, head: '2. Pricing', body: 'PV · ÷2 · 30/360', tone: 'teal' },
      { at: sc.b3At, x: 850, head: '3. Yields', body: 'CY · YTM · Curves', tone: 'gold' },
    ];
    branches.forEach((b) => {
      if (t < b.at) return;
      const bp = step(t, b.at, 0.35);
      const tc = toneColors(b.tone);
      svg += `<line x1="640" y1="252" x2="${b.x + 175}" y2="318" stroke="${tc.stroke}" stroke-width="3" opacity="${bp.toFixed(3)}"/>`;
      const inner = `
        <text x="${b.x + 26}" y="382" font-family="${FONT}" font-size="36" font-weight="800" fill="${tc.accent}">${esc(b.head)}</text>
        <text x="${b.x + 26}" y="456" font-family="${FONT}" font-size="34" font-weight="700" fill="${PALETTE.ink}">${esc(b.body)}</text>
      `;
      svg += `<g opacity="${bp.toFixed(3)}">${cardBox(b.x, 318, 350, 194, b.tone, true, inner)}</g>`;
    });

    if (t >= sc.nextAt) {
      const np = step(t, sc.nextAt, 0.35);
      svg += `<text x="640" y="608" text-anchor="middle" opacity="${np.toFixed(3)}" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.tealBright}">Next: Duration &amp; BPV</text>`;
    }
    return svg;
  }

  function renderHomeworkCard(t, sc) {
    let svg = sceneHeader(t, sc);
    const cp = step(t, sc.cardAt, 0.35);
    const inner = `
      <text x="116" y="232" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.gold}">PRACTICE SUM</text>
      <text x="116" y="314" font-family="${FONT}" font-size="44" font-weight="800" fill="${PALETTE.ink}">7.2% G-Sec · Clean ₹101.20 · 90 Days</text>
      <text x="116" y="392" font-family="${FONT}" font-size="38" font-weight="700" fill="${PALETTE.tealBright}">Find the Dirty Price (30 / 360)</text>
    `;
    svg += `<g opacity="${cp.toFixed(3)}">${cardBox(80, 168, 1120, 276, 'gold', true, inner)}</g>`;
    if (t >= sc.teaserAt) {
      const tp = step(t, sc.teaserAt, 0.35);
      svg += `<text x="640" y="538" text-anchor="middle" opacity="${tp.toFixed(3)}" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.goldBright}">Teaser: 8% Coupon vs Zero-Coupon Bond</text>`;
    }
    return svg;
  }

  function renderEndSafe(t, sc) {
    // STRICTLY inside upper-center end-screen safe box: x in [300, 980], y + h <= 360!
    if (t < sc.endCardAt) {
      const p = step(t, sc.teaserAt, 0.35);
      const showSub = sc.teaserSubAt == null || t >= sc.teaserSubAt;
      const sp = showSub ? step(t, sc.teaserSubAt || sc.teaserAt, 0.35) : 0;
      return `<g data-card="1" opacity="${p.toFixed(3)}">
        <rect x="312" y="122" width="656" height="232" rx="22" fill="${PALETTE.panel}" stroke="${PALETTE.teal}" stroke-width="3"/>
        <text x="640" y="182" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${PALETTE.tealBright}">NEXT CLASS TEASER</text>
        <text x="640" y="246" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.ink}">Coupon vs Zero-Coupon</text>
        ${showSub ? `<text x="640" y="314" text-anchor="middle" opacity="${sp.toFixed(3)}" font-family="${FONT}" font-size="36" font-weight="700" fill="${PALETTE.gold}">Rates +1%: Which falls more?</text>` : ''}
      </g>`;
    }
    const ep = step(t, sc.endCardAt, 0.4);
    const showEndSub = sc.endSubAt == null || t >= sc.endSubAt;
    const esp = showEndSub ? step(t, sc.endSubAt || sc.endCardAt, 0.35) : 0;
    return `<g data-card="1" opacity="${ep.toFixed(3)}">
      <rect x="312" y="122" width="656" height="232" rx="22" fill="#1F1A14" stroke="${PALETTE.gold}" stroke-width="3.5"/>
      <text x="640" y="200" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${PALETTE.goldBright}">OfficerOS</text>
      <text x="640" y="270" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" fill="${PALETTE.ink}">See you in the next class</text>
      ${showEndSub ? `<text x="640" y="328" text-anchor="middle" opacity="${esp.toFixed(3)}" font-family="${FONT}" font-size="32" font-weight="600" fill="${PALETTE.tealBright}">Bring your dirty-price answer</text>` : ''}
    </g>`;
  }

  function renderScene(t) {
    const scenes = root.C05_SCENES || [];
    const dur = root.C05_DURATION || 1488.593;
    let sc = scenes[scenes.length - 1];
    for (let i = 0; i < scenes.length; i++) {
      if (t >= scenes[i].start && t < scenes[i].end) {
        sc = scenes[i];
        break;
      }
    }
    let body = '';
    switch (sc.kind) {
      case 'pause_mcq': body = renderPauseMcq(t, sc); break;
      case 'grid4_reveal': body = renderGrid4Reveal(t, sc); break;
      case 'big_reveal_list': body = renderBigRevealList(t, sc); break;
      case 'two_phase_cards': body = renderTwoPhaseCards(t, sc); break;
      case 'two_cards': body = renderTwoCards(t, sc); break;
      case 'list_two_col': body = renderListTwoCol(t, sc); break;
      case 'three_cards': body = renderThreeCards(t, sc); break;
      case 'grid4_build': body = renderGrid4Build(t, sc); break;
      case 'strips_visual': body = renderStripsVisual(t, sc); break;
      case 'myth_vs_rule': body = renderMythVsRule(t, sc); break;
      case 'multi_check': body = renderMultiCheck(t, sc); break;
      case 'single_check': body = renderSingleCheck(t, sc); break;
      case 'seesaw_pv': body = renderSeeSawPv(t, sc); break;
      case 'worked_sum': body = renderWorkedSum(t, sc); break;
      case 'dirty_and_days': body = renderDirtyAndDays(t, sc); break;
      case 'yield_curves': body = renderYieldCurves(t, sc); break;
      case 'linked_steps': body = renderLinkedSteps(t, sc); break;
      case 'mindmap': body = renderMindMap(t, sc); break;
      case 'homework_card': body = renderHomeworkCard(t, sc); break;
      case 'end_safe': body = renderEndSafe(t, sc); break;
      default: body = sceneHeader(t, sc);
    }
    return root.RoomTokens.defsSvg() + bgAndProgress(t, dur) + body;
  }

  root.C05RenderScene = renderScene;
})(window);
