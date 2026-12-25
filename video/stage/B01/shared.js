(function (root) {
  const T = root.RoomTokens;
  const P = root.RoomProps;
  const CD = root.RoomCountdown;
  const CALC = root.RoomCalculator;

  const C = T.PALETTE;
  const FONT = "'DM Sans', 'Noto Sans', 'DejaVu Sans', 'Inter', system-ui, sans-serif";
  const RUPEE_FONT = "'DejaVu Sans', 'Noto Sans', 'Liberation Sans', sans-serif";
  const clamp = T.clamp;
  const ease = T.easeOut;

  // Escape HTML and render ₹ cleanly in AR's rupee font with a thin space so it never touches the next digit
  function esc(str) {
    const raw = String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    return raw.replace(/₹/g, `<tspan font-family="${RUPEE_FONT}" font-weight="700">&#8377;&#8201;</tspan>`);
  }

  function prog(t, t0, dur) {
    return ease(clamp((t - t0) / (dur || 0.28), 0, 1));
  }

  function toneColor(tone) {
    if (tone === 'teal') return C.teal;
    if (tone === 'coral') return C.coral;
    if (tone === 'emerald') return C.emerald;
    return C.gold;
  }

  function toneBg(tone) {
    if (tone === 'teal') return 'rgba(77,208,177,0.14)';
    if (tone === 'coral') return 'rgba(236,110,91,0.15)';
    if (tone === 'emerald') return 'rgba(67,198,137,0.14)';
    if (tone === 'gold') return 'rgba(242,184,75,0.14)';
    return C.panel;
  }

  // Spoken window excluding holds
  function speakWindow(s) {
    const start = s.speakStart != null ? s.speakStart : s.t0;
    const end = s.holdStart != null ? s.holdStart : (s.speakEnd != null ? s.speakEnd : s.t1);
    return { start, end, dur: Math.max(0.6, end - start) };
  }

  // Dashed empty placeholder frame matching AR r2 (no data-card so empty_box check passes cleanly)
  function emptyFrameSvg(x, y, w, h, rx) {
    const r = rx != null ? rx : 20;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="rgba(28,23,19,0.42)" stroke="${C.brassDark}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.72"/>`;
  }

  // AR r2 look: small gold kicker line above, bold white heading below it, crisp brass divider
  function header(ch, title, p) {
    const dy = (1 - p) * -10;
    const titleStr = String(title || '');
    const titleSize = titleStr.length > 42 ? 36 : 42;
    return `
      <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
        <text x="90" y="54" font-family="${FONT}" font-size="30" font-weight="700"
              letter-spacing="1.4" fill="${C.gold}" data-header="1">${esc(ch)}</text>
        ${titleStr ? `<text x="90" y="104" font-family="${FONT}" font-size="${titleSize}" font-weight="800"
              fill="${C.ink}" data-header="1">${esc(titleStr)}</text>` : ''}
        <line x1="90" y1="124" x2="1190" y2="124" stroke="${C.brassDark}" stroke-opacity="0.72" stroke-width="2"/>
      </g>`;
  }

  function progressRibbon(s, t, col) {
    const dur = Math.max(0.5, (s.speakEnd || s.t1) - (s.speakStart || s.t0));
    const frac = clamp((t - (s.speakStart || s.t0)) / dur, 0, 1);
    const w = 1100 * frac;
    const glowX = 90 + w;
    return `
      <g>
        <rect x="90" y="676" width="1100" height="8" rx="4" fill="${C.panelSoft}"/>
        <rect x="90" y="676" width="${Math.max(8, w).toFixed(1)}" height="8" rx="4" fill="${col}"/>
        <circle cx="${glowX.toFixed(1)}" cy="680" r="9" fill="${col}"/>
      </g>`;
  }

  function card(opts) {
    const { x, y, w, h, tone = 'dark', title = '', value = '', titleSize = 38, valueSize = 44, progress = 1 } = opts;
    const col = tone === 'dark' ? C.gold : toneColor(tone);
    const bg = tone === 'dark' ? C.panel : toneBg(tone);
    const vStr = String(value || '');
    const vSize = vStr.length > 22 ? Math.min(valueSize, 34) : (vStr.length > 15 ? Math.min(valueSize, 40) : valueSize);
    const tStr = String(title || '');
    const tSize = tStr.length > 20 ? Math.min(titleSize, 32) : titleSize;
    return `
      <g opacity="${clamp(progress, 0, 1).toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${bg}" stroke="${col}" stroke-width="3.5" data-card="1"/>
        <rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${col}"/>
        <text x="${x + w / 2}" y="${y + Math.round(h * 0.34)}" text-anchor="middle" font-family="${FONT}" font-size="${tSize}" font-weight="700" fill="${col}">${esc(title)}</text>
        <text x="${x + w / 2}" y="${y + Math.round(h * 0.68)}" text-anchor="middle" font-family="${FONT}" font-size="${vSize}" font-weight="800" fill="${C.ink}">${esc(value)}</text>
      </g>`;
  }

  // Hero card: top card holds kicker + big headline from frame 0 (never empty_box);
  // second part (sub) stands as a dashed empty frame until voice arrives, then fills cleanly.
  function renderHero(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.25);
    const tSub = start + Math.min(7.5, Math.max(1.2, dur * 0.42));
    const pSub = prog(t, tSub, 0.32);
    const col = toneColor(s.tone);
    const dy = (1 - p) * 14;
    const bigStr = String(s.big || '');
    const bigSize = bigStr.length > 26 ? 54 : (bigStr.length > 18 ? 64 : 78);
    const subStr = String(s.sub || '');
    const subSize = subStr.length > 36 ? 34 : 42;
    const kickerStr = String(s.title || s.ch || 'Key Point');

    let body = '';
    if (subStr) {
      body = `
        <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
          <rect x="90" y="150" width="1100" height="236" rx="24" fill="${C.panel}" stroke="${col}" stroke-width="3.5" data-card="1"/>
          <rect x="90" y="150" width="1100" height="10" rx="5" fill="${col}"/>
          <text x="640" y="216" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" letter-spacing="1" fill="${C.inkMuted}">${esc(kickerStr)}</text>
          <text x="640" y="322" text-anchor="middle" font-family="${FONT}" font-size="${bigSize}" font-weight="800" fill="${col}">${esc(bigStr)}</text>
          ${emptyFrameSvg(90, 412, 1100, 224, 24)}
          ${pSub > 0.02 ? `
            <g opacity="${pSub.toFixed(3)}">
              <rect x="90" y="412" width="1100" height="224" rx="24" fill="${toneBg(s.tone)}" stroke="${col}" stroke-width="3" data-card="1"/>
              <text x="640" y="478" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" letter-spacing="1" fill="${col}">TAKEAWAY</text>
              <text x="640" y="556" text-anchor="middle" font-family="${FONT}" font-size="${subSize}" font-weight="800" fill="${C.ink}">${esc(subStr)}</text>
            </g>` : ''}
        </g>`;
    } else {
      body = `
        <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
          <rect x="90" y="190" width="1100" height="360" rx="24" fill="${C.panel}" stroke="${col}" stroke-width="3.5" data-card="1"/>
          <rect x="90" y="190" width="1100" height="10" rx="5" fill="${col}"/>
          <text x="640" y="276" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="700" letter-spacing="1" fill="${C.inkMuted}">${esc(kickerStr)}</text>
          <text x="640" y="410" text-anchor="middle" font-family="${FONT}" font-size="${bigSize}" font-weight="800" fill="${col}">${esc(bigStr)}</text>
        </g>`;
    }
    return header(s.ch, s.title, p) + body + progressRibbon(s, t, col);
  }

  // Special drawn scene for Ch 4 Type 3: Embedded Option (Rates move -> Loan or FD walks out of the door)
  function renderEmbeddedOption(s, t) {
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const pLoanWalk = prog(t, start + dur * 0.22, 1.2);
    const p2 = prog(t, start + dur * 0.48, 0.30);
    const pFdWalk = prog(t, start + dur * 0.68, 1.2);

    const loanX = 160 + pLoanWalk * 170;
    const fdX = 720 + pFdWalk * 170;

    return header(s.ch, s.title, p1) + `
      <g opacity="${p1.toFixed(3)}">
        <rect x="90" y="152" width="525" height="474" rx="22" fill="${toneBg('gold')}" stroke="${C.gold}" stroke-width="3.5" data-card="1"/>
        <text x="352" y="218" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">Rates Fall ↓</text>
        <rect x="465" y="264" width="110" height="210" rx="10" fill="#0F0D0B" stroke="${C.gold}" stroke-width="3"/>
        <polygon points="465,264 518,284 518,454 465,474" fill="${C.gold}" fill-opacity="0.28"/>
        <g transform="translate(${loanX.toFixed(1)}, 316)">
          <rect x="0" y="0" width="205" height="96" rx="14" fill="${C.gold}" stroke="#FFF0B8" stroke-width="2"/>
          <text x="102" y="60" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}">Loan →</text>
        </g>
        <text x="352" y="556" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pLoanWalk.toFixed(3)}">Prepaid early</text>
        ${emptyFrameSvg(665, 152, 525, 474, 22)}
      </g>
      <g opacity="${p2.toFixed(3)}">
        <rect x="665" y="152" width="525" height="474" rx="22" fill="${toneBg('coral')}" stroke="${C.coral}" stroke-width="3.5" data-card="1"/>
        <text x="927" y="218" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}">Rates Rise ↑</text>
        <rect x="1040" y="264" width="110" height="210" rx="10" fill="#0F0D0B" stroke="${C.coral}" stroke-width="3"/>
        <polygon points="1040,264 1093,284 1093,454 1040,474" fill="${C.coral}" fill-opacity="0.28"/>
        <g transform="translate(${fdX.toFixed(1)}, 316)">
          <rect x="0" y="0" width="205" height="96" rx="14" fill="${C.coral}" stroke="#FFD6CE" stroke-width="2"/>
          <text x="102" y="60" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}">FD →</text>
        </g>
        <text x="927" y="556" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pFdWalk.toFixed(3)}">Broken early</text>
      </g>` + progressRibbon(s, t, C.gold);
  }

  function renderSplit(s, t) {
    if (s.title === '3. Embedded Option') return renderEmbeddedOption(s, t);
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const t2 = start + dur * 0.45;
    const p2 = prog(t, t2, 0.30);
    const dx1 = (1 - p1) * -24;
    const dx2 = (1 - p2) * 24;
    const lTone = (s.left && s.left.t) || 'gold';
    const rTone = (s.right && s.right.t) || 'teal';
    return header(s.ch, s.title, p1) +
      `<g opacity="${p1.toFixed(3)}">` +
      emptyFrameSvg(665, 152, 525, 474, 22) +
      `<g transform="translate(${dx1.toFixed(1)},0)">` +
      card({ x: 90, y: 152, w: 525, h: 474, tone: lTone, title: s.left ? s.left.h : '', value: s.left ? s.left.b : '', titleSize: 40, valueSize: 46 }) +
      `</g></g>` +
      `<g opacity="${p2.toFixed(3)}" transform="translate(${dx2.toFixed(1)},0)">` +
      card({ x: 665, y: 152, w: 525, h: 474, tone: rTone, title: s.right ? s.right.h : '', value: s.right ? s.right.b : '', titleSize: 40, valueSize: 46 }) +
      `</g>` + progressRibbon(s, t, C.gold);
  }

  // Named balance beam: BOTH sides show their word from the start;
  // right side starts as a dashed empty frame with its label, then fills in and tips with the voice.
  function renderBalance(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const pLeft = prog(t, start + 0.12, 0.28);
    const pRight = prog(t, start + dur * 0.36, 0.34);
    const pTilt = prog(t, start + dur * 0.62, 0.70);
    const tilt = (s.tilt || 0) * pTilt;
    const leftText = String(s.left || '');
    const rightText = String(s.right || '');
    const half = 470;
    const cx = 640, cy = 420;
    const lDrop = (1 - pLeft) * -36;

    function leftWeightBox(xOff, dropY, txt, tone, op) {
      const col = toneColor(tone);
      const bg = toneBg(tone);
      const boxW = 420, boxH = 128;
      const fSize = txt.length > 18 ? 32 : 36;
      return `
        <g transform="translate(${xOff},${(-14 + dropY).toFixed(1)})" opacity="${op.toFixed(3)}">
          <rect x="${-boxW / 2}" y="${-boxH}" width="${boxW}" height="${boxH}" rx="18" fill="${bg}" stroke="${col}" stroke-width="3.5"/>
          <text x="0" y="${(-boxH / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="${fSize}" font-weight="800" fill="${C.ink}">${esc(txt)}</text>
        </g>`;
    }

    function rightWeightBox(xOff, txt, tone, pFill) {
      const col = toneColor(tone);
      const bg = toneBg(tone);
      const boxW = 420, boxH = 128;
      const fSize = txt.length > 18 ? 32 : 36;
      return `
        <g transform="translate(${xOff},-14)">
          <rect x="${-boxW / 2}" y="${-boxH}" width="${boxW}" height="${boxH}" rx="18"
                fill="rgba(28,23,19,0.42)" stroke="${C.brassDark}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.82"/>
          <text x="0" y="${(-boxH / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="${fSize}" font-weight="700" fill="${C.inkMuted}" opacity="${(1 - pFill * 0.85).toFixed(3)}">${esc(txt)}</text>
          ${pFill > 0.02 ? `
            <g opacity="${pFill.toFixed(3)}">
              <rect x="${-boxW / 2}" y="${-boxH}" width="${boxW}" height="${boxH}" rx="18" fill="${bg}" stroke="${col}" stroke-width="3.5"/>
              <text x="0" y="${(-boxH / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="${fSize}" font-weight="800" fill="${C.ink}">${esc(txt)}</text>
            </g>` : ''}
        </g>`;
    }

    return header(s.ch, s.title, p) + `
      <g opacity="${p.toFixed(3)}" transform="translate(${cx},${cy})">
        <polygon points="-28,12 28,12 46,126 -46,126" fill="url(#rkBrassVert)" stroke="${C.brassLight}" stroke-width="2"/>
        <rect x="-120" y="122" width="240" height="24" rx="8" fill="url(#rkBrassBeam)" stroke="${C.brassLight}" stroke-width="1.6"/>
        <g transform="rotate(${tilt.toFixed(2)})">
          <rect x="${-half}" y="-11" width="${half * 2}" height="22" rx="10" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="1.5"/>
          ${leftWeightBox(-255, lDrop, leftText, 'gold', pLeft)}
          ${rightWeightBox(255, rightText, s.tilt ? 'coral' : 'teal', pRight)}
        </g>
        <circle cx="0" cy="0" r="20" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="3"/>
        <circle cx="0" cy="0" r="7" fill="${C.inkDark}"/>
      </g>` +
      (s.note ? `<text x="640" y="618" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pTilt.toFixed(3)}">${esc(s.note)}</text>` : '') +
      progressRibbon(s, t, C.gold);
  }

  // Drawn column diagram for Expected vs Unexpected Loss
  function renderLossColumns(s, t) {
    const { start, dur } = speakWindow(s);
    const isUnexp = s.title === 'Unexpected Loss';
    const p1 = prog(t, start, 0.35);
    const pBar1 = prog(t, start + 0.20, Math.min(2.6, dur * 0.35));
    const pBar2 = prog(t, start + dur * 0.42, Math.min(2.8, dur * 0.38));
    const pNote = prog(t, start + dur * 0.68, 0.35);

    const baseY = 532;
    const elH = Math.round(168 * pBar1);
    const ulH = Math.round(330 * pBar2);

    let body = `
      <g opacity="${p1.toFixed(3)}">
        <line x1="120" y1="${baseY}" x2="1160" y2="${baseY}" stroke="${C.inkMuted}" stroke-opacity="0.45" stroke-width="3"/>
        <rect x="210" y="${baseY - elH}" width="310" height="${Math.max(12, elH)}" rx="14" fill="${C.gold}" fill-opacity="0.88" stroke="#FFF0B8" stroke-width="2"/>
        <text x="365" y="${baseY - elH - 26}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.gold}">Usual Year (EL)</text>
        ${elH >= 90 ? `<text x="365" y="${baseY - elH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.inkDark}" opacity="${pBar1.toFixed(3)}">Provisions</text>` : ''}`;

    if (isUnexp) {
      body += `
        <rect x="740" y="${baseY - ulH}" width="310" height="${Math.max(12, ulH)}" rx="14" fill="${C.coral}" fill-opacity="0.88" stroke="#FFD6CE" stroke-width="2"/>
        <line x1="520" y1="${baseY - 168}" x2="1080" y2="${baseY - 168}" stroke="${C.gold}" stroke-dasharray="10,8" stroke-width="3" opacity="${pBar2.toFixed(3)}"/>
        <text x="895" y="${baseY - ulH - 22}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.coral}" opacity="${pBar2.toFixed(3)}">Bad Year (UL)</text>
        ${ulH >= 110 ? `<text x="895" y="${baseY - ulH * 0.55}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}" opacity="${pBar2.toFixed(3)}">Capital</text>` : ''}`;
    } else {
      const normH = Math.round(280 * pBar2);
      body += `
        <rect x="740" y="${baseY - normH}" width="310" height="${Math.max(12, normH)}" rx="14" fill="${C.panelSoft}" stroke="${C.teal}" stroke-width="3"/>
        <text x="895" y="${baseY - normH - 22}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.teal}" opacity="${pBar2.toFixed(3)}">Normal Book</text>
        ${normH >= 90 ? `<text x="895" y="${baseY - normH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.ink}" opacity="${pBar2.toFixed(3)}">Repaid</text>` : ''}`;
    }

    if (s.note) {
      body += `<text x="640" y="616" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pNote.toFixed(3)}">${esc(s.note)}</text>`;
    }
    body += `</g>`;
    return header(s.ch, s.title, p1) + body + progressRibbon(s, t, isUnexp ? C.coral : C.gold);
  }

  function renderBar(s, t) {
    if (s.title === 'Expected Loss' || s.title === 'Unexpected Loss') {
      return renderLossColumns(s, t);
    }
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.25);
    const segs = s.segs || [];
    const totalW = 1080, x0 = 100, y0 = 215, h = 168;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += emptyFrameSvg(x0, y0, totalW, h, 16);
    let curX = x0;
    segs.forEach((g, i) => {
      const pi = prog(t, start + i * (dur * 0.42), 0.55);
      const sw = totalW * ((g.pct || 50) / 100) * pi;
      const fill = g.tone === 'teal' ? C.teal : (g.tone === 'coral' ? C.coral : (g.tone === 'gold' ? C.gold : C.panelSoft));
      const textCol = g.tone === 'dark' ? C.ink : C.inkDark;
      if (pi > 0.02) {
        out += `<rect x="${curX.toFixed(1)}" y="${y0}" width="${Math.max(4, sw).toFixed(1)}" height="${h}" rx="14" fill="${fill}" stroke="${toneColor(g.tone)}" stroke-width="2.5"/>`;
      }
      if (pi > 0.35) {
        out += `<text x="${(curX + sw / 2).toFixed(1)}" y="${y0 + h / 2 + 13}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${textCol}" opacity="${pi.toFixed(3)}">${esc(g.label)}</text>`;
      }
      curX += totalW * ((g.pct || 50) / 100);
    });
    const pNote = prog(t, start + dur * 0.65, 0.35);
    if (s.note) {
      out += emptyFrameSvg(130, 444, 1020, 128, 18);
      if (pNote > 0.02) {
        out += `
          <g opacity="${pNote.toFixed(3)}">
            <rect x="130" y="444" width="1020" height="128" rx="18" fill="${C.panel}" stroke="${C.gold}" stroke-opacity="0.65" stroke-width="2.5"/>
            <text x="640" y="520" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}">${esc(s.note)}</text>
          </g>`;
      }
    }
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  // Special drawn scene for Systemic Risk: row of 5 banks falling one after the other like dominoes
  function renderDominoes(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const labels = ['Bank 1', 'Bank 2', 'Bank 3', 'Bank 4', 'Bank 5'];
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<line x1="110" y1="518" x2="1170" y2="518" stroke="${C.inkMuted}" stroke-opacity="0.4" stroke-width="3"/>`;
    labels.forEach((lbl, i) => {
      const bx = 175 + i * 210;
      const tFall = start + 0.4 + i * ((dur - 1.2) / 5);
      const pf = prog(t, tFall, 0.65);
      const angle = pf * (i === 4 ? 32 : 24);
      const col = pf > 0.15 ? C.coral : C.gold;
      const bg = pf > 0.15 ? toneBg('coral') : C.panel;
      out += `
        <g transform="rotate(${angle.toFixed(1)} ${bx + 120} 516)">
          <rect x="${bx}" y="220" width="126" height="296" rx="16" fill="${bg}" stroke="${col}" stroke-width="3"/>
          <rect x="${bx + 16}" y="242" width="94" height="14" rx="4" fill="${col}" fill-opacity="0.7"/>
          <text x="${bx + 63}" y="382" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${C.ink}">${lbl}</text>
        </g>`;
    });
    const pLbl = prog(t, start + dur * 0.55, 0.35);
    out += `<text x="640" y="616" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}" opacity="${pLbl.toFixed(3)}">Systemic Risk · Chain Collapse</text>`;
    out += `</g>` + progressRibbon(s, t, C.coral);
    return out;
  }

  function renderArrows(s, t) {
    if (s.title === 'Weather 4 · Dominoes') return renderDominoes(s, t);
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.24);
    const pArr = prog(t, start + dur * 0.26, Math.min(2.2, dur * 0.28));
    const t2 = start + dur * 0.50;
    const p2 = prog(t, t2, 0.32);
    const col = toneColor(s.tone);
    const ax1 = 468, ax2 = 812, ay = 388;
    const curX = ax1 + (ax2 - ax1) * pArr;
    return header(s.ch, s.title, p1) +
      `<g opacity="${p1.toFixed(3)}">` +
      card({ x: 90, y: 176, w: 365, h: 420, tone: 'dark', title: 'Start', value: s.from || '', titleSize: 34, valueSize: 40 }) +
      emptyFrameSvg(825, 176, 365, 420, 22) +
      `<g opacity="${pArr.toFixed(3)}">
        <line x1="${ax1}" y1="${ay}" x2="${curX.toFixed(1)}" y2="${ay}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="${curX.toFixed(1)},${ay} ${(curX - 20).toFixed(1)},${ay - 13} ${(curX - 20).toFixed(1)},${ay + 13}" fill="${col}"/>
        ${s.label ? `<text x="640" y="${ay - 28}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${col}">${esc(s.label)}</text>` : ''}
      </g>` +
      card({ x: 825, y: 176, w: 365, h: 420, tone: s.tone || 'gold', title: 'Impact', value: s.to || '', titleSize: 34, valueSize: 40, progress: p2 }) +
      `</g>` + progressRibbon(s, t, col);
  }

  // Timeline: safe [90..1190] bounds so first and last stops are NEVER clipped, plus dashed frames for upcoming stops
  function renderTimeline(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const stops = s.stops || [];
    const n = stops.length;
    const boxW = n >= 4 ? 250 : (n === 3 ? 316 : 400);
    const padX = n <= 2 ? 320 : Math.ceil(90 + boxW / 2);
    const x0 = padX, x1 = 1280 - padX, y = 340;
    const lineProg = clamp((t - start) / Math.max(1.5, dur * 0.78), 0.08, 1);
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.brassDark}" stroke-width="4" stroke-dasharray="10 8" opacity="0.55"/>`;
    out += `<line x1="${x0}" y1="${y}" x2="${(x0 + (x1 - x0) * lineProg).toFixed(1)}" y2="${y}" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>`;
    stops.forEach((st, i) => {
      const cx = n <= 1 ? 640 : x0 + (x1 - x0) * (i / (n - 1));
      const tStop = start + (dur * 0.65 * i) / Math.max(1, n);
      const pi = prog(t, tStop, 0.35);
      const col = st.active === false ? C.coral : C.gold;
      const subFont = n >= 4 ? 32 : 36;
      const lblFont = n >= 4 ? 36 : 40;
      out += emptyFrameSvg((cx - boxW / 2).toFixed(1), y + 48, boxW, 132, 18);
      if (pi > 0.02) {
        out += `<g opacity="${pi.toFixed(3)}">
          <circle cx="${cx.toFixed(1)}" cy="${y}" r="24" fill="${col}" stroke="${C.bg}" stroke-width="4"/>
          <text x="${cx.toFixed(1)}" y="${y - 52}" text-anchor="middle" font-family="${FONT}" font-size="${lblFont}" font-weight="800" fill="${col}">${esc(st.label)}</text>
          <rect x="${(cx - boxW / 2).toFixed(1)}" y="${y + 48}" width="${boxW}" height="132" rx="18" fill="${C.panel}" stroke="${col}" stroke-opacity="0.72" stroke-width="2.5"/>
          <text x="${cx.toFixed(1)}" y="${y + 126}" text-anchor="middle" font-family="${FONT}" font-size="${subFont}" font-weight="700" fill="${C.ink}">${esc(st.sub)}</text>
        </g>`;
      }
    });
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  // Steps: all empty dashed frames appear at once from start; each row fills cleanly as the voice arrives
  function renderSteps(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const items = s.items || [];
    const col = toneColor(s.tone);
    const n = items.length;
    const availH = 486; // y=150..636
    const gap = n >= 4 ? 14 : 20;
    const rowH = Math.floor((availH - gap * Math.max(0, n - 1)) / Math.max(1, n));
    const startY = 150;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    items.forEach((txt, i) => {
      const y = startY + i * (rowH + gap);
      out += emptyFrameSvg(96, y, 1088, rowH, 18);
      const tItem = start + (dur * 0.78 * i) / Math.max(1, n);
      const pi = prog(t, tItem, 0.32);
      if (pi <= 0.02) return;
      const isHi = (s.hi === i) ? (t >= start + dur * 0.75 || n <= 2) : (i === n - 1 && t >= start + dur * 0.85);
      const dx = (1 - pi) * 18;
      const fontSize = n >= 4 ? 34 : (n === 3 ? 38 : 44);
      out += `<g opacity="${pi.toFixed(3)}" transform="translate(${dx.toFixed(1)},0)">
        <rect x="96" y="${y}" width="1088" height="${rowH}" rx="18" fill="${isHi ? toneBg(s.tone) : C.panel}" stroke="${isHi ? col : C.inkMuted}" stroke-opacity="${isHi ? '1' : '0.45'}" stroke-width="${isHi ? 3.5 : 2}"/>
        <circle cx="158" cy="${y + rowH / 2}" r="25" fill="${isHi ? col : C.bg}" stroke="${col}" stroke-width="3"/>
        <text x="158" y="${y + rowH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${isHi ? C.bg : col}">${i + 1}</text>
        <text x="210" y="${y + rowH / 2 + 13}" font-family="${FONT}" font-size="${fontSize}" font-weight="700" fill="${isHi ? col : C.ink}">${esc(txt)}</text>
      </g>`;
    });
    out += `</g>`;
    return out + progressRibbon(s, t, col);
  }

  function renderTriangle(s, t) {
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const p2 = prog(t, start + dur * 0.32, 0.35);
    const p3 = prog(t, start + dur * 0.62, 0.35);
    return header(s.ch, s.title, p1) + `
      <g opacity="${p1.toFixed(3)}">
        <polygon points="640,210 285,540 995,540" fill="${C.gold}" fill-opacity="${(0.08 * p3).toFixed(3)}" stroke="${C.gold}" stroke-width="4" stroke-opacity="${(0.35 + 0.55 * p2).toFixed(3)}"/>
        <rect x="465" y="156" width="350" height="96" rx="18" fill="${toneBg('coral')}" stroke="${C.coral}" stroke-width="3.5"/>
        <text x="640" y="218" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}">${esc(s.top)}</text>
        ${emptyFrameSvg(115, 496, 340, 102, 18)}
        ${emptyFrameSvg(825, 496, 340, 102, 18)}
        <g opacity="${p2.toFixed(3)}">
          <rect x="115" y="496" width="340" height="102" rx="18" fill="${toneBg('gold')}" stroke="${C.gold}" stroke-width="3.5"/>
          <text x="285" y="560" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">${esc(s.bl)}</text>
        </g>
        <g opacity="${p3.toFixed(3)}">
          <rect x="825" y="496" width="340" height="102" rx="18" fill="${toneBg('teal')}" stroke="${C.teal}" stroke-width="3.5"/>
          <text x="995" y="560" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.teal}">${esc(s.br)}</text>
        </g>
      </g>` + progressRibbon(s, t, C.gold);
  }

  // The recurring 5-door Bank House thread
  function renderHouse(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const act = s.active || 'all';
    const order = ['door1', 'door23', 'door4', 'door5', 'shelves', 'all'];
    const curRank = order.indexOf(act);
    const doors = [
      { k: 'door1', rank: 0, label: 'Credit', x: 100 },
      { k: 'door23', rank: 1, label: 'Market', x: 320 },
      { k: 'door23', rank: 1, label: 'Liquidity', x: 540 },
      { k: 'door4', rank: 2, label: 'Rates', x: 760 },
      { k: 'door5', rank: 3, label: 'Ops', x: 980 },
    ];
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    const weatherLit = curRank >= 3;
    const wCol = weatherLit ? C.coral : C.inkMuted;
    out += `<text x="640" y="176" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${wCol}">Weather: Compliance · Reputation · Strategic · Climate</text>`;
    doors.forEach((d, idx) => {
      const pi = prog(t, start + (act === 'all' ? (dur * 0.65 * idx) / 5 : idx * 0.35), 0.32);
      const isDone = act === 'all' || d.rank < curRank;
      const isCurrent = act === d.k;
      const lit = isDone || isCurrent;
      const col = isCurrent ? C.goldBright : (isDone ? C.emerald : C.inkMuted);
      const bg = isCurrent ? toneBg('gold') : (isDone ? toneBg('emerald') : C.panel);
      out += `<g opacity="${Math.max(0.45, pi).toFixed(3)}">
        <rect x="${d.x}" y="212" width="196" height="264" rx="18" fill="${bg}" stroke="${col}" stroke-width="${lit ? 3.5 : 2}" stroke-opacity="${lit ? 1 : 0.42}"/>
        <circle cx="${d.x + 170}" cy="356" r="7" fill="${col}"/>
        <text x="${d.x + 98}" y="336" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${lit ? C.ink : C.inkMuted}">${esc(d.label)}</text>
        ${lit ? `<text x="${d.x + 98}" y="408" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${col}">${isCurrent ? 'OPEN' : '✓'}</text>` : ''}
      </g>`;
    });
    const shelfLit = curRank >= 4;
    const pShelf = prog(t, start + dur * 0.55, 0.35);
    const sCol = shelfLit ? C.teal : C.inkMuted;
    const sBg = shelfLit ? toneBg('teal') : C.panel;
    out += `<g opacity="${(shelfLit ? pShelf : 0.72).toFixed(3)}">
      <rect x="100" y="512" width="520" height="106" rx="18" fill="${sBg}" stroke="${sCol}" stroke-width="${shelfLit ? 3.5 : 2}"/>
      <text x="360" y="578" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${shelfLit ? C.teal : C.inkMuted}">Banking Book</text>
      <rect x="660" y="512" width="520" height="106" rx="18" fill="${sBg}" stroke="${sCol}" stroke-width="${shelfLit ? 3.5 : 2}"/>
      <text x="920" y="578" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${shelfLit ? C.teal : C.inkMuted}">Trading Book (HFT)</text>
    </g>`;
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  // Question: ALL options stand there from the start, identical neutral style;
  // during pause, the question & options stay with the countdown, and the answer comes only when the voice says it.
  function renderQuestion(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    const opts = s.opts || [];
    const n = opts.length;
    const optW = inHold ? 820 : 1090;
    const availH = 414; // y=220..634
    const gap = n >= 4 ? 14 : (n === 3 ? 18 : 24);
    const rowH = Math.floor((availH - gap * Math.max(0, n - 1)) / Math.max(1, n));
    const startY = 220;
    const qLen = String(s.q || '').length;
    const qSize = qLen > 52 ? 34 : (qLen > 42 ? 38 : 42);
    const optFont = n >= 4 ? 34 : (n === 3 ? 38 : 46);
    const speakEnd = s.holdStart ? s.holdStart : (start + dur);
    const speakDur = Math.max(0.1, speakEnd - start);
    const activeOpt = (!inHold && n > 1 && speakDur >= 10 && t >= start + 0.5 && t < speakEnd)
      ? Math.min(n - 1, Math.floor(((t - start) / speakDur) * n))
      : -1;

    let out = header(s.ch, inHold ? 'Your Turn' : 'Question', p);
    out += `<g opacity="${p.toFixed(3)}">`;
    out += `<text x="96" y="182" font-family="${FONT}" font-size="${qSize}" font-weight="800" fill="${C.ink}">${esc(s.q)}</text>`;
    opts.forEach((opt, i) => {
      const y = startY + i * (rowH + gap);
      const oSize = String(opt).length > 32 ? Math.min(optFont, 34) : optFont;
      const isFocus = (i === activeOpt);
      const strokeOp = isFocus ? '1.0' : '0.68';
      const strokeW = isFocus ? '3.8' : '2.5';
      const fillCol = isFocus ? C.panelSoft : C.panel;
      out += `<g>
        <rect x="96" y="${y}" width="${optW}" height="${rowH}" rx="18" fill="${fillCol}" stroke="${C.gold}" stroke-opacity="${strokeOp}" stroke-width="${strokeW}"/>
        <text x="134" y="${y + rowH / 2 + Math.round(oSize * 0.35)}" font-family="${FONT}" font-size="${oSize}" font-weight="700" fill="${C.ink}">${esc(opt)}</text>
      </g>`;
    });
    if (inHold) {
      out += CD.svg(t, { cx: 1065, cy: 420, r: 86, start: s.holdStart, end: holdEnd, label: s.pause_hint ? 'Pause Video' : '' });
    }
    out += `</g>`;
    if (!inHold) out += progressRibbon(s, t, C.gold);
    return out;
  }

  // Sums: all empty dashed frames appear from start; lines fill in as the voice progresses
  function renderSum(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const lines = s.lines || [];
    const n = lines.length;
    const hasCalc = !!(s.calc && s.calc.length);
    const boxW = hasCalc ? 710 : 1090;
    const availH = 476; // y=154..630
    const gap = n >= 4 ? 14 : 20;
    const rowH = Math.floor((availH - gap * Math.max(0, n - 1)) / Math.max(1, n));
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    lines.forEach((ln, i) => {
      const y = 154 + i * (rowH + gap);
      out += emptyFrameSvg(96, y, boxW, rowH, 18);
      const tLine = start + (dur * 0.72 * i) / Math.max(1, n);
      const pi = prog(t, tLine, 0.35);
      if (pi <= 0.02) return;
      const isFinal = i === n - 1;
      const col = isFinal ? C.gold : C.ink;
      const bg = isFinal ? toneBg('gold') : C.panel;
      out += `<g opacity="${pi.toFixed(3)}">
        <rect x="96" y="${y}" width="${boxW}" height="${rowH}" rx="18" fill="${bg}" stroke="${isFinal ? C.gold : C.inkMuted}" stroke-opacity="${isFinal ? '1' : '0.45'}" stroke-width="${isFinal ? 3.5 : 2}"/>
        <text x="132" y="${y + rowH / 2 + 13}" font-family="${FONT}" font-size="${n >= 4 ? 34 : 38}" font-weight="700" fill="${col}">${esc(ln)}</text>
      </g>`;
    });
    if (hasCalc) {
      const cDur = Math.max(2, (s.speakEnd || s.t1) - start);
      const presses = s.calc.map(([key, frac]) => ({ t: start + cDur * frac, k: key }));
      out += CALC.svg(t, { x: 850, y: 154, presses });
    }
    out += `</g>` + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderMindMap(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    const branches = [
      { label: '1. EL vs UL', tone: 'gold' },
      { label: '2. Credit Door', tone: 'coral' },
      { label: '3. Market & Liq', tone: 'teal' },
      { label: '4. 7 Rate Types', tone: 'gold' },
      { label: '5. Ops & Weather', tone: 'coral' },
      { label: '6. Two Books', tone: 'teal' },
    ];
    const rev = s.revealed || 0;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<rect x="470" y="300" width="340" height="108" rx="20" fill="${C.panel}" stroke="${C.gold}" stroke-width="3.5"/>
            <text x="640" y="366" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">Bank Risks</text>`;
    const pos = [
      [96, 152], [96, 304], [96, 456],
      [854, 152], [854, 304], [854, 456],
    ];
    branches.forEach((b, i) => {
      const [bx, by] = pos[i];
      if (i >= rev) {
        out += emptyFrameSvg(bx, by, 330, 96, 16);
        return;
      }
      const col = toneColor(b.tone);
      const lx1 = i < 3 ? bx + 330 : bx;
      const lx2 = i < 3 ? 470 : 810;
      const isNewest = (i === rev - 1) || (s.hi === i);
      const pi = (i === rev - 1 && !inHold) ? prog(t, start + Math.min(2.8, dur * 0.28), 0.40) : 1;
      const bg = isNewest ? toneBg(b.tone) : C.panel;
      out += emptyFrameSvg(bx, by, 330, 96, 16);
      out += `<g opacity="${pi.toFixed(3)}">
        <line x1="${lx1}" y1="${by + 48}" x2="${lx2}" y2="354" stroke="${col}" stroke-width="${isNewest ? 4 : 3}" stroke-opacity="${isNewest ? 0.95 : 0.65}"/>
        <rect x="${bx}" y="${by}" width="330" height="96" rx="16" fill="${bg}" stroke="${col}" stroke-width="${isNewest ? 4 : 2.5}"/>
        <text x="${bx + 165}" y="${by + 60}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${col}">${esc(b.label)}</text>
      </g>`;
    });
    if (inHold && s.q) {
      out += `<rect x="96" y="576" width="820" height="82" rx="16" fill="${C.panel}" stroke="${C.gold}" stroke-width="2.5"/>
              <text x="506" y="629" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.ink}">${esc(s.q)}</text>`;
      out += CD.svg(t, { cx: 1065, cy: 616, r: 52, start: s.holdStart, end: holdEnd });
    }
    out += `</g>`;
    if (!inHold) out += progressRibbon(s, t, C.gold);
    return out;
  }

  function renderEndCard(s, t) {
    const p = prog(t, s.speakStart, 0.24);
    const pulse = 0.7 + 0.3 * Math.sin(t * 2.5);
    return `
      <g opacity="${p.toFixed(3)}">
        <rect x="290" y="210" width="700" height="260" rx="24" fill="${C.panel}" stroke="${C.gold}" stroke-width="3.5" stroke-opacity="${pulse.toFixed(3)}" data-card="1"/>
        <text x="640" y="318" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="${C.gold}">${esc(s.line1)}</text>
        <text x="640" y="402" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="600" fill="${C.ink}">${esc(s.line2)}</text>
      </g>`;
  }

  function renderSegment(s, t) {
    switch (s.kind) {
      case 'hero': return renderHero(s, t);
      case 'split': return renderSplit(s, t);
      case 'balance': return renderBalance(s, t);
      case 'bar': return renderBar(s, t);
      case 'arrows': return renderArrows(s, t);
      case 'timeline': return renderTimeline(s, t);
      case 'steps': return renderSteps(s, t);
      case 'triangle': return renderTriangle(s, t);
      case 'house': return renderHouse(s, t);
      case 'question': return renderQuestion(s, t);
      case 'sum': return renderSum(s, t);
      case 'mindmap': return renderMindMap(s, t);
      case 'endcard': return renderEndCard(s, t);
      default: return renderHero(s, t);
    }
  }

  root.B01Shared = { renderSegment };
})(window);
