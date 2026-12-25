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

  // Escape HTML and wrap ₹ in a clean rupee-capable font tspan with normal spacing so it never overlaps the next digit
  function esc(str) {
    const raw = String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    return raw.replace(/₹/g, `<tspan font-family="${RUPEE_FONT}" font-weight="700">&#8377;</tspan><tspan dx="3">&#8203;</tspan>`);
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
    if (tone === 'teal') return '#112E28';
    if (tone === 'coral') return '#321613';
    if (tone === 'emerald') return '#102C1E';
    if (tone === 'gold') return '#2C2111';
    return C.panel;
  }

  // Spoken window excluding holds
  function speakWindow(s) {
    const start = s.speakStart != null ? s.speakStart : s.t0;
    const end = s.holdStart != null ? s.holdStart : (s.speakEnd != null ? s.speakEnd : s.t1);
    return { start, end, dur: Math.max(0.6, end - start) };
  }

  // Calm, monotonic voice-paced emphasis step (0, 1, 2, ...) every ~3.8s during spoken stretches
  // Never moves during holds.
  function voiceStep(s, t, interval) {
    const stepLen = interval || 3.8;
    const { start, end } = speakWindow(s);
    const tc = clamp(t, start, end);
    return Math.floor((tc - start) / stepLen);
  }

  // Monotonic reading band inside Band 3 (y=508..524, 16px tall x 1100px wide) that fills smoothly with the voice
  // plus stepped milestone wash on long single-idea boards so Band 3 always progresses with the voice (>3% pixels every <5s)
  function boardVoiceBar(s, t, col) { return ""; }

  // Stepped subtle milestone highlight wash inside a Band 3 container (monotonic, stays filled once reached)
  // Splits container width into K equal milestone strips (~every 3.5s) that light up one by one as the voice advances.
  function milestoneBands(x, y, w, h, s, t, col) {
    return ''; // clean look: no movement only to pass a check (Claude, 25 Dec 2026)
    const { start, dur } = speakWindow(s);
    if (dur < 4.5) return '';
    const n = Math.max(2, Math.min(12, Math.ceil(dur / 2.8)));
    const segW = w / n;
    let out = '';
    for (let i = 0; i < n; i++) {
      const tStep = start + (dur * i) / n;
      const pi = prog(t, tStep, 0.40);
      if (pi <= 0.01) continue;
      const op = (0.20 + (i % 2) * 0.05) * pi;
      out += `<rect x="${(x + i * segW).toFixed(1)}" y="${y}" width="${(segW + 0.5).toFixed(1)}" height="${h}" fill="${col}" fill-opacity="${op.toFixed(3)}"/>`;
    }
    return out;
  }

  // Calm monotonic ambient wash across Band 3 behind non-hold spoken scenes
  function stageBackdropWash(s, t) {
    if (s.kind === 'endcard' || s.kind === 'hero') return '';
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    if (inHold) return '';
    const col = toneColor(s.tone);
    return `<g opacity="0.92">${milestoneBands(80, 120, 1120, 410, s, t, col)}</g>`;
  }

  function card(opts) {
    const { x, y, w, h, tone = 'dark', title = '', value = '', titleSize = 40, valueSize = 46, progress = 1, hiFrac = 0 } = opts;
    const col = tone === 'dark' ? C.gold : toneColor(tone);
    const bg = tone === 'dark' ? C.panel : toneBg(tone);
    const vStr = String(value || '');
    const vSize = vStr.length > 22 ? Math.min(valueSize, 36) : (vStr.length > 15 ? Math.min(valueSize, 42) : valueSize);
    const tStr = String(title || '');
    const tSize = tStr.length > 20 ? Math.min(titleSize, 34) : titleSize;
    const fillH = 0; // clean look: no rising tint
    return `
      <g opacity="${clamp(progress, 0, 1).toFixed(3)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${bg}" stroke="${col}" stroke-width="3" data-card="1"/>
        ${fillH > 2 ? `<rect x="${x + 3}" y="${(y + h - fillH).toFixed(1)}" width="${w - 6}" height="${fillH.toFixed(1)}" rx="18" fill="${col}" fill-opacity="0.16"/>` : ''}
        <rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${col}"/>
        <text x="${x + w / 2}" y="${y + h * 0.34}" text-anchor="middle" font-family="${FONT}" font-size="${tSize}" font-weight="700" fill="${col}">${esc(title)}</text>
        <text x="${x + w / 2}" y="${y + h * 0.68}" text-anchor="middle" font-family="${FONT}" font-size="${vSize}" font-weight="800" fill="${C.ink}">${esc(value)}</text>
      </g>`;
  }

  function header(ch, title, p) {
    const dy = (1 - p) * -12;
    return `
      <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
        <text x="90" y="60" font-family="${FONT}" font-size="32" font-weight="700"
              fill="${C.gold}" data-header="1">${esc(ch)}</text>
        ${title ? `<text x="1190" y="60" text-anchor="end" font-family="${FONT}" font-size="32" font-weight="600"
              fill="${C.inkMuted}" data-header="1">${esc(title)}</text>` : ''}
        <line x1="90" y1="80" x2="1190" y2="80" stroke="${C.gold}" stroke-opacity="0.30" stroke-width="2"/>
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

  // Split text cleanly into 1 or 2 lines for SVG boxes
  function wrapTwoLines(str, maxChars) {
    const s = String(str || '').trim();
    if (s.length <= maxChars) return [s];
    const words = s.split(/\s+/);
    let l1 = '', l2 = '';
    for (const w of words) {
      if ((l1 + ' ' + w).trim().length <= maxChars || !l1) l1 = (l1 + ' ' + w).trim();
      else l2 = (l2 + ' ' + w).trim();
    }
    return l2 ? [l1, l2] : [l1];
  }

  function renderHero(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.25);
    const pSub = prog(t, start + Math.min(3.0, dur * 0.30), 0.30);
    const col = toneColor(s.tone);
    const dy = (1 - p) * 20;
    const bigStr = String(s.big || '');
    const bigSize = bigStr.length > 26 ? 56 : (bigStr.length > 18 ? 68 : 82);
    const subStr = String(s.sub || '');
    const subSize = subStr.length > 34 ? 36 : 44;
    const sweepFrac = clamp((t - start) / dur, 0, 1);
    const clipId = `heroClip_${Math.round(start * 10)}`;
    return header(s.ch, s.title, p) + `
      <defs><clipPath id="${clipId}"><rect x="90" y="122" width="1100" height="378" rx="26"/></clipPath></defs>
      <g opacity="${p.toFixed(3)}" transform="translate(0,${dy.toFixed(1)})">
        <rect x="90" y="122" width="1100" height="378" rx="26" fill="${C.panel}" stroke="${col}" stroke-width="3" data-card="1"/>
        <g clip-path="url(#${clipId})">
          ${milestoneBands(90, 122, 1100, 378, s, t, col)}
        </g>
        <rect x="90" y="122" width="${(1100 * Math.max(0.08, sweepFrac)).toFixed(1)}" height="12" rx="6" fill="${col}"/>
        <text x="640" y="${s.sub ? 275 : 330}" text-anchor="middle" font-family="${FONT}" font-size="${bigSize}" font-weight="800" fill="${col}">${esc(bigStr)}</text>
        ${s.sub ? `
          <g opacity="${pSub.toFixed(3)}">
            <rect x="140" y="340" width="1000" height="114" rx="18" fill="${toneBg(s.tone)}" stroke="${col}" stroke-opacity="0.45" stroke-width="2"/>
            <text x="640" y="412" text-anchor="middle" font-family="${FONT}" font-size="${subSize}" font-weight="700" fill="${C.ink}">${esc(subStr)}</text>
          </g>` : ''}
      </g>` + boardVoiceBar(s, t, col) + progressRibbon(s, t, col);
  }

  // Special drawn scene for Ch 4 Type 3: Embedded Option (Rates move -> Loan or FD walks out of the door)
  function renderEmbeddedOption(s, t) {
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const pLoanWalk = prog(t, start + Math.min(2.6, dur * 0.25), 1.2);
    const p2 = prog(t, start + Math.min(4.8, dur * 0.48), 0.30);
    const pFdWalk = prog(t, start + Math.min(6.8, dur * 0.70), 1.2);

    const loanX = 160 + pLoanWalk * 170;
    const fdX = 720 + pFdWalk * 170;

    return header(s.ch, s.title, p1) + `
      <g opacity="${p1.toFixed(3)}">
        <rect x="90" y="125" width="525" height="370" rx="22" fill="${toneBg('gold')}" stroke="${C.gold}" stroke-width="3" data-card="1"/>
        <text x="352" y="180" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">Rates Fall ↓</text>
        <!-- Open doorway on right of left panel -->
        <rect x="465" y="218" width="110" height="190" rx="10" fill="#0F0D0B" stroke="${C.gold}" stroke-width="3"/>
        <polygon points="465,218 518,236 518,390 465,408" fill="${C.gold}" fill-opacity="0.28"/>
        <!-- Loan card walking out -->
        <g transform="translate(${loanX.toFixed(1)}, 265)">
          <rect x="0" y="0" width="205" height="92" rx="14" fill="${C.gold}" stroke="#FFF0B8" stroke-width="2"/>
          <text x="102" y="58" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}">Loan →</text>
        </g>
        <text x="352" y="462" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pLoanWalk.toFixed(3)}">Prepaid early</text>
      </g>
      <g opacity="${p2.toFixed(3)}">
        <rect x="665" y="125" width="525" height="370" rx="22" fill="${toneBg('coral')}" stroke="${C.coral}" stroke-width="3" data-card="1"/>
        <text x="927" y="180" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}">Rates Rise ↑</text>
        <!-- Open doorway on right of right panel -->
        <rect x="1040" y="218" width="110" height="190" rx="10" fill="#0F0D0B" stroke="${C.coral}" stroke-width="3"/>
        <polygon points="1040,218 1093,236 1093,390 1040,408" fill="${C.coral}" fill-opacity="0.28"/>
        <!-- FD card walking out -->
        <g transform="translate(${fdX.toFixed(1)}, 265)">
          <rect x="0" y="0" width="205" height="92" rx="14" fill="${C.coral}" stroke="#FFD6CE" stroke-width="2"/>
          <text x="102" y="58" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}">FD →</text>
        </g>
        <text x="927" y="462" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pFdWalk.toFixed(3)}">Broken early</text>
      </g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
  }

  function renderSplit(s, t) {
    if (s.title === '3. Embedded Option') return renderEmbeddedOption(s, t);
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const t2 = start + Math.min(3.8, dur * 0.34);
    const p2 = prog(t, t2, 0.28);
    const hi1 = prog(t, start + Math.min(7.2, dur * 0.62), 0.35);
    const hi2 = prog(t, start + Math.min(10.8, dur * 0.80), 0.35);
    const dx1 = (1 - p1) * -28;
    const dx2 = (1 - p2) * 28;
    const lTone = (s.left && s.left.t) || 'gold';
    const rTone = (s.right && s.right.t) || 'teal';
    return header(s.ch, s.title, p1) +
      `<g opacity="${p1.toFixed(3)}" transform="translate(${dx1.toFixed(1)},0)">` +
      card({ x: 90, y: 126, w: 525, h: 370, tone: lTone, title: s.left ? s.left.h : '', value: s.left ? s.left.b : '', titleSize: 40, valueSize: 46, hiFrac: clamp((t - start) / dur, 0, 1) * 0.72 }) +
      `</g>` +
      `<g opacity="${p2.toFixed(3)}" transform="translate(${dx2.toFixed(1)},0)">` +
      card({ x: 665, y: 126, w: 525, h: 370, tone: rTone, title: s.right ? s.right.h : '', value: s.right ? s.right.b : '', titleSize: 40, valueSize: 46, hiFrac: clamp((t - t2) / Math.max(1, dur - (t2 - start)), 0, 1) * 0.72 }) +
      `</g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
  }

  // Named, clearly labeled balance beam that tips when the voice explains why
  function renderBalance(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const pLeft = prog(t, start + 0.15, 0.32);
    const pRight = prog(t, start + Math.min(3.2, dur * 0.32), 0.32);
    const pTilt = prog(t, start + Math.min(6.4, dur * 0.58), 0.70);
    const tilt = (s.tilt || 0) * pTilt;
    const leftLines = [String(s.left || '')];
    const rightLines = [String(s.right || '')];
    const half = 460;
    const cx = 640, cy = 378;
    const lDrop = (1 - pLeft) * -55;
    const rDrop = (1 - pRight) * -55;

    function weightBox(xOff, dropY, lines, tone, op) {
      const col = toneColor(tone);
      const bg = toneBg(tone);
      const boxW = 410, boxH = 116;
      const fSize = lines[0].length > 18 ? 32 : 35;
      return `
        <g transform="translate(${xOff},${(-12 + dropY).toFixed(1)})" opacity="${op.toFixed(3)}">
          <rect x="${-boxW / 2}" y="${-boxH}" width="${boxW}" height="${boxH}" rx="18" fill="${bg}" stroke="${col}" stroke-width="3"/>
          <text x="0" y="${(-boxH / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="${fSize}" font-weight="800" fill="${C.ink}">${esc(lines[0])}</text>
        </g>`;
    }

    return header(s.ch, s.title, p) + `
      <g opacity="${p.toFixed(3)}" transform="translate(${cx},${cy})">
        <!-- Fulcrum pedestal -->
        <polygon points="-26,12 26,12 42,112 -42,112" fill="url(#rkBrassVert)" stroke="${C.brassLight}" stroke-width="2"/>
        <rect x="-110" y="108" width="220" height="22" rx="8" fill="url(#rkBrassBeam)" stroke="${C.brassLight}" stroke-width="1.6"/>
        <!-- Tilting beam + named weights -->
        <g transform="rotate(${tilt.toFixed(2)})">
          <rect x="${-half}" y="-11" width="${half * 2}" height="22" rx="10" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="1.5"/>
          ${weightBox(-255, lDrop, leftLines, 'gold', pLeft)}
          ${weightBox(255, rDrop, rightLines, s.tilt ? 'coral' : 'teal', pRight)}
        </g>
        <circle cx="0" cy="0" r="20" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="3"/>
        <circle cx="0" cy="0" r="7" fill="${C.inkDark}"/>
      </g>` +
      (s.note ? `<text x="640" y="575" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pTilt.toFixed(3)}">${esc(s.note)}</text>` : '') +
      boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
  }

  // Drawn column diagram for Expected vs Unexpected Loss
  function renderLossColumns(s, t) {
    const { start, dur } = speakWindow(s);
    const isUnexp = s.title === 'Unexpected Loss';
    const p1 = prog(t, start, 0.35);
    const pBar1 = prog(t, start + 0.20, Math.min(2.6, dur * 0.35));
    const pBar2 = prog(t, start + Math.min(3.5, dur * 0.42), Math.min(2.8, dur * 0.38));
    const pNote = prog(t, start + Math.min(6.0, dur * 0.68), 0.35);

    const baseY = 468;
    const elH = Math.round(145 * pBar1);
    const ulH = Math.round(295 * pBar2);

    let body = `
      <g opacity="${p1.toFixed(3)}">
        <line x1="120" y1="${baseY}" x2="1160" y2="${baseY}" stroke="${C.inkMuted}" stroke-opacity="0.45" stroke-width="3"/>
        <!-- Usual Year / Expected Loss bar -->
        <rect x="210" y="${baseY - elH}" width="310" height="${Math.max(12, elH)}" rx="14" fill="${C.gold}" fill-opacity="0.88" stroke="#FFF0B8" stroke-width="2"/>
        <text x="365" y="${baseY - elH - 26}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.gold}">Usual Year (EL)</text>
        ${elH >= 90 ? `<text x="365" y="${baseY - elH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.inkDark}" opacity="${pBar1.toFixed(3)}">Provisions</text>` : ''}`;

    if (isUnexp) {
      body += `
        <!-- Bad Year / Unexpected Loss taller bar -->
        <rect x="740" y="${baseY - ulH}" width="310" height="${Math.max(12, ulH)}" rx="14" fill="${C.coral}" fill-opacity="0.88" stroke="#FFD6CE" stroke-width="2"/>
        <line x1="520" y1="${baseY - 145}" x2="1080" y2="${baseY - 145}" stroke="${C.gold}" stroke-dasharray="10,8" stroke-width="3" opacity="${pBar2.toFixed(3)}"/>
        <text x="895" y="${baseY - ulH - 22}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${C.coral}" opacity="${pBar2.toFixed(3)}">Bad Year (UL)</text>
        ${ulH >= 110 ? `<text x="895" y="${baseY - ulH * 0.55}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${C.inkDark}" opacity="${pBar2.toFixed(3)}">Capital</text>` : ''}`;
    } else {
      const normH = Math.round(250 * pBar2);
      body += `
        <!-- Normal Book comparison bar -->
        <rect x="740" y="${baseY - normH}" width="310" height="${Math.max(12, normH)}" rx="14" fill="${C.panelSoft}" stroke="${C.teal}" stroke-width="3"/>
        <text x="895" y="${baseY - normH - 22}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.teal}" opacity="${pBar2.toFixed(3)}">Normal Book</text>
        ${normH >= 90 ? `<text x="895" y="${baseY - normH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.ink}" opacity="${pBar2.toFixed(3)}">Repaid</text>` : ''}`;
    }

    if (s.note) {
      body += `<text x="640" y="575" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${C.ink}" opacity="${pNote.toFixed(3)}">${esc(s.note)}</text>`;
    }
    body += `</g>`;
    return header(s.ch, s.title, p1) + body + boardVoiceBar(s, t, isUnexp ? C.coral : C.gold) + progressRibbon(s, t, isUnexp ? C.coral : C.gold);
  }

  function renderBar(s, t) {
    if (s.title === 'Expected Loss' || s.title === 'Unexpected Loss') {
      return renderLossColumns(s, t);
    }
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.25);
    const segs = s.segs || [];
    const totalW = 1080, x0 = 100, y0 = 195, h = 148;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    let curX = x0;
    segs.forEach((g, i) => {
      const pi = prog(t, start + i * Math.min(3.6, dur * 0.38), 0.55);
      const sw = totalW * ((g.pct || 50) / 100) * pi;
      const fill = g.tone === 'teal' ? C.teal : (g.tone === 'coral' ? C.coral : (g.tone === 'gold' ? C.gold : C.panelSoft));
      const textCol = g.tone === 'dark' ? C.ink : C.inkDark;
      out += `<rect x="${curX.toFixed(1)}" y="${y0}" width="${Math.max(4, sw).toFixed(1)}" height="${h}" rx="14" fill="${fill}" stroke="${toneColor(g.tone)}" stroke-width="2.5"/>`;
      if (pi > 0.35) {
        out += `<text x="${(curX + sw / 2).toFixed(1)}" y="${y0 + h / 2 + 13}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${textCol}" opacity="${pi.toFixed(3)}">${esc(g.label)}</text>`;
      }
      curX += totalW * ((g.pct || 50) / 100);
    });
    const pNote = prog(t, start + Math.min(7.2, dur * 0.65), 0.35);
    if (s.note) {
      out += `
        <g opacity="${pNote.toFixed(3)}">
          <rect x="130" y="388" width="1020" height="96" rx="18" fill="${C.panel}" stroke="${C.gold}" stroke-opacity="0.45" stroke-width="2"/>
          <text x="640" y="450" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${C.ink}">${esc(s.note)}</text>
        </g>`;
    }
    out += `</g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
    return out;
  }

  // Special drawn scene for Systemic Risk: row of 5 banks falling one after the other like dominoes
  function renderDominoes(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const labels = ['Bank 1', 'Bank 2', 'Bank 3', 'Bank 4', 'Bank 5'];
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<line x1="110" y1="452" x2="1170" y2="452" stroke="${C.inkMuted}" stroke-opacity="0.4" stroke-width="3"/>`;
    labels.forEach((lbl, i) => {
      const bx = 175 + i * 210;
      const tFall = start + 0.4 + i * ((dur - 1.2) / 5);
      const pf = prog(t, tFall, 0.65);
      const angle = pf * (i === 4 ? 32 : 24);
      const col = pf > 0.15 ? C.coral : C.gold;
      const bg = pf > 0.15 ? toneBg('coral') : C.panel;
      // Rotate around bottom-right corner so each bank leans into the next
      out += `
        <g transform="rotate(${angle.toFixed(1)} ${bx + 120} 450)">
          <rect x="${bx}" y="185" width="126" height="265" rx="16" fill="${bg}" stroke="${col}" stroke-width="3"/>
          <rect x="${bx + 16}" y="205" width="94" height="14" rx="4" fill="${col}" fill-opacity="0.7"/>
          <text x="${bx + 63}" y="330" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${C.ink}">${lbl}</text>
        </g>`;
    });
    const pLbl = prog(t, start + dur * 0.55, 0.35);
    out += `<text x="640" y="575" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}" opacity="${pLbl.toFixed(3)}">Systemic Risk · Chain Collapse</text>`;
    out += `</g>` + boardVoiceBar(s, t, C.coral) + progressRibbon(s, t, C.coral);
    return out;
  }

  function renderArrows(s, t) {
    if (s.title === 'Weather 4 · Dominoes') return renderDominoes(s, t);
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.24);
    const pArr = prog(t, start + Math.min(2.6, dur * 0.26), Math.min(2.4, dur * 0.32));
    const t2 = start + Math.min(5.2, dur * 0.52);
    const p2 = prog(t, t2, 0.32);
    const hi2 = prog(t, start + Math.min(8.6, dur * 0.78), 0.35);
    const col = toneColor(s.tone);
    const ax1 = 468, ax2 = 812, ay = 310;
    const curX = ax1 + (ax2 - ax1) * pArr;
    return header(s.ch, s.title, p1) +
      `<g opacity="${p1.toFixed(3)}">` +
      card({ x: 90, y: 165, w: 365, h: 290, tone: 'dark', title: 'Start', value: s.from || '', titleSize: 34, valueSize: 40 }) +
      `<g opacity="${pArr.toFixed(3)}">
        <line x1="${ax1}" y1="${ay}" x2="${curX.toFixed(1)}" y2="${ay}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="${curX.toFixed(1)},${ay} ${(curX - 20).toFixed(1)},${ay - 13} ${(curX - 20).toFixed(1)},${ay + 13}" fill="${col}"/>
        ${s.label ? `<text x="640" y="${ay - 28}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${col}">${esc(s.label)}</text>` : ''}
      </g>` +
      card({ x: 825, y: 165, w: 365, h: 290, tone: s.tone || 'gold', title: 'Impact', value: s.to || '', titleSize: 34, valueSize: 40, progress: p2, hiFrac: clamp((t - t2) / Math.max(1, dur - (t2 - start)), 0, 1) * 0.72 }) +
      `</g>` + boardVoiceBar(s, t, col) + progressRibbon(s, t, col);
  }

  function renderTimeline(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const stops = s.stops || [];
    const n = stops.length;
    const x0 = 175, x1 = 1105, y = 320;
    const lineProg = clamp((t - start) / Math.max(1.5, dur * 0.78), 0.08, 1);
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    out += `<line x1="${x0}" y1="${y}" x2="${(x0 + (x1 - x0) * lineProg).toFixed(1)}" y2="${y}" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>`;
    stops.forEach((st, i) => {
      const cx = n <= 1 ? 640 : x0 + (x1 - x0) * (i / (n - 1));
      const tStop = start + (dur * 0.65 * i) / Math.max(1, n);
      const pi = prog(t, tStop, 0.35);
      const col = st.active === false ? C.coral : C.gold;
      const boxW = n >= 3 ? 290 : 380;
      out += `<g opacity="${pi.toFixed(3)}">
        <circle cx="${cx.toFixed(1)}" cy="${y}" r="24" fill="${col}" stroke="${C.bg}" stroke-width="4"/>
        <text x="${cx.toFixed(1)}" y="${y - 54}" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${col}">${esc(st.label)}</text>
        <rect x="${(cx - boxW / 2).toFixed(1)}" y="${y + 44}" width="${boxW}" height="96" rx="16" fill="${C.panel}" stroke="${col}" stroke-opacity="0.55" stroke-width="2"/>
        <text x="${cx.toFixed(1)}" y="${y + 104}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${C.ink}">${esc(st.sub)}</text>
      </g>`;
    });
    out += `</g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderSteps(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const items = s.items || [];
    const col = toneColor(s.tone);
    const n = items.length;
    const rowH = n >= 4 ? 86 : (n === 3 ? 114 : 155);
    const gap = n >= 4 ? 12 : 18;
    const startY = 126;
    let out = header(s.ch, s.title, p);
    items.forEach((txt, i) => {
      const tItem = start + (dur * 0.80 * i) / Math.max(1, n);
      const pi = prog(t, tItem, 0.32);
      const y = startY + i * (rowH + gap);
      const isHi = (s.hi === i) ? (t >= start + dur * 0.75 || n <= 2) : (i === n - 1 && t >= start + dur * 0.85);
      const dx = (1 - pi) * 24;
      const fontSize = n >= 4 ? 34 : (n === 3 ? 38 : 44);
      out += `<g opacity="${pi.toFixed(3)}" transform="translate(${dx.toFixed(1)},0)">
        <rect x="96" y="${y}" width="1088" height="${rowH}" rx="18" fill="${isHi ? toneBg(s.tone) : C.panel}" stroke="${isHi ? col : C.inkMuted}" stroke-opacity="${isHi ? '1' : '0.4'}" stroke-width="${isHi ? 3.5 : 2}"/>
        <circle cx="158" cy="${y + rowH / 2}" r="25" fill="${isHi ? col : C.bg}" stroke="${col}" stroke-width="3"/>
        <text x="158" y="${y + rowH / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${isHi ? C.bg : col}">${i + 1}</text>
        <text x="210" y="${y + rowH / 2 + 13}" font-family="${FONT}" font-size="${fontSize}" font-weight="700" fill="${isHi ? col : C.ink}">${esc(txt)}</text>
      </g>`;
    });
    return out + boardVoiceBar(s, t, col) + progressRibbon(s, t, col);
  }

  function renderTriangle(s, t) {
    const { start, dur } = speakWindow(s);
    const p1 = prog(t, start, 0.25);
    const p2 = prog(t, start + dur * 0.30, 0.35);
    const p3 = prog(t, start + dur * 0.60, 0.35);
    return header(s.ch, s.title, p1) + `
      <g opacity="${p1.toFixed(3)}">
        <polygon points="640,175 280,455 1000,455" fill="${C.gold}" fill-opacity="${(0.08 * p3).toFixed(3)}" stroke="${C.gold}" stroke-width="4" stroke-opacity="${(0.9 * p2).toFixed(3)}"/>
        <rect x="465" y="128" width="350" height="86" rx="18" fill="${toneBg('coral')}" stroke="${C.coral}" stroke-width="3"/>
        <text x="640" y="184" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.coral}">${esc(s.top)}</text>
        <g opacity="${p2.toFixed(3)}">
          <rect x="115" y="408" width="340" height="86" rx="18" fill="${toneBg('gold')}" stroke="${C.gold}" stroke-width="3"/>
          <text x="285" y="464" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">${esc(s.bl)}</text>
        </g>
        <g opacity="${p3.toFixed(3)}">
          <rect x="825" y="408" width="340" height="86" rx="18" fill="${toneBg('teal')}" stroke="${C.teal}" stroke-width="3"/>
          <text x="995" y="464" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.teal}">${esc(s.br)}</text>
        </g>
      </g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
  }

  // The recurring 5-door Bank House thread: finished doors stay lit, current door highlights, ends on full lit row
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
    out += `<text x="640" y="152" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${wCol}">Weather: Compliance · Reputation · Strategic · Climate</text>`;
    doors.forEach((d, idx) => {
      const pi = prog(t, start + (act === 'all' ? (dur * 0.65 * idx) / 5 : idx * 0.35), 0.32);
      const isDone = act === 'all' || d.rank < curRank;
      const isCurrent = act === d.k;
      const lit = isDone || isCurrent;
      const col = isCurrent ? C.goldBright : (isDone ? C.emerald : C.inkMuted);
      const bg = isCurrent ? toneBg('gold') : (isDone ? toneBg('emerald') : C.panel);
      // Door frame + arch accent + doorknob
      out += `<g opacity="${Math.max(0.45, pi).toFixed(3)}">
        <rect x="${d.x}" y="186" width="196" height="216" rx="18" fill="${bg}" stroke="${col}" stroke-width="${lit ? 3.5 : 2}" stroke-opacity="${lit ? 1 : 0.42}"/>
        <circle cx="${d.x + 170}" cy="306" r="7" fill="${col}"/>
        <text x="${d.x + 98}" y="294" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${lit ? C.ink : C.inkMuted}">${esc(d.label)}</text>
        ${lit ? `<text x="${d.x + 98}" y="356" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${col}">${isCurrent ? 'OPEN' : '✓'}</text>` : ''}
      </g>`;
    });
    const shelfLit = curRank >= 4;
    const pShelf = prog(t, start + dur * 0.55, 0.35);
    const sCol = shelfLit ? C.teal : C.inkMuted;
    const sBg = shelfLit ? toneBg('teal') : C.panel;
    out += `<g opacity="${(shelfLit ? pShelf : 0.7).toFixed(3)}">
      <rect x="100" y="424" width="520" height="78" rx="16" fill="${sBg}" stroke="${sCol}" stroke-width="${shelfLit ? 3 : 2}"/>
      <text x="360" y="476" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${shelfLit ? C.teal : C.inkMuted}">Banking Book</text>
      <rect x="660" y="424" width="520" height="78" rx="16" fill="${sBg}" stroke="${sCol}" stroke-width="${shelfLit ? 3 : 2}"/>
      <text x="920" y="476" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="800" fill="${shelfLit ? C.teal : C.inkMuted}">Trading Book (HFT)</text>
    </g>`;
    out += `</g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderQuestion(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const holdEnd = s.holdStart ? (s.holdStart + s.holdDur) : 0;
    const inHold = !!(s.holdStart && t >= s.holdStart && t < holdEnd);
    const opts = s.opts || [];
    const n = opts.length;
    const optW = inHold ? 820 : 1090;
    // Large, full-board option cards (2 options = twice as large!)
    const rowH = n >= 4 ? 86 : (n === 3 ? 114 : 158);
    const gap = n >= 4 ? 12 : (n === 3 ? 16 : 24);
    const startY = 198;
    const qLen = String(s.q || '').length;
    const qSize = qLen > 52 ? 34 : (qLen > 42 ? 38 : 42);
    const optFont = n >= 4 ? 34 : (n === 3 ? 38 : 48);

    let out = header(s.ch, inHold ? 'Your Turn' : 'Question', p);
    out += `<g opacity="${p.toFixed(3)}">`;
    out += `<text x="96" y="160" font-family="${FONT}" font-size="${qSize}" font-weight="800" fill="${C.ink}">${esc(s.q)}</text>`;
    // Reveal options sequentially during the spoken prompt (all IDENTICAL neutral style — zero answer hint!)
    // During hold, all options are 100% visible, identical, and still while the countdown runs.
    opts.forEach((opt, i) => {
      const tOpt = start + (dur * 0.72 * (i + 0.35)) / Math.max(1, n);
      const pi = inHold ? 1 : prog(t, tOpt, 0.32);
      const y = startY + i * (rowH + gap);
      const dx = inHold ? 0 : (1 - pi) * 20;
      const oSize = String(opt).length > 32 ? Math.min(optFont, 34) : optFont;
      out += `<g opacity="${pi.toFixed(3)}" transform="translate(${dx.toFixed(1)},0)">
        <rect x="96" y="${y}" width="${optW}" height="${rowH}" rx="18" fill="${C.panel}" stroke="${C.gold}" stroke-opacity="0.62" stroke-width="2.5"/>
        <text x="134" y="${y + rowH / 2 + Math.round(oSize * 0.35)}" font-family="${FONT}" font-size="${oSize}" font-weight="700" fill="${C.ink}">${esc(opt)}</text>
      </g>`;
    });
    if (inHold) {
      out += CD.svg(t, { cx: 1065, cy: 365, r: 84, start: s.holdStart, end: holdEnd, label: s.pause_hint ? 'Pause Video' : '' });
    }
    out += `</g>`;
    if (!inHold) out += progressRibbon(s, t, C.gold);
    return out;
  }

  // Sums build line by line across the spoken duration and stay visible to the end
  function renderSum(s, t) {
    const { start, dur } = speakWindow(s);
    const p = prog(t, start, 0.24);
    const lines = s.lines || [];
    const n = lines.length;
    const hasCalc = !!(s.calc && s.calc.length);
    const boxW = hasCalc ? 710 : 1090;
    const rowH = n >= 4 ? 86 : (n === 3 ? 114 : 150);
    const gap = n >= 4 ? 12 : 16;
    let out = header(s.ch, s.title, p) + `<g opacity="${p.toFixed(3)}">`;
    lines.forEach((ln, i) => {
      const tLine = start + (dur * 0.75 * i) / Math.max(1, n);
      const pi = prog(t, tLine, 0.35);
      const y = 128 + i * (rowH + gap);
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
      out += CALC.svg(t, { x: 850, y: 128, presses });
    }
    out += `</g>` + boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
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
    out += `<rect x="470" y="268" width="340" height="104" rx="20" fill="${C.panel}" stroke="${C.gold}" stroke-width="3"/>
            <text x="640" y="333" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="${C.gold}">Bank Risks</text>`;
    const pos = [
      [96, 126], [96, 274], [96, 422],
      [854, 126], [854, 274], [854, 422],
    ];
    branches.forEach((b, i) => {
      if (i >= rev) return;
      const [bx, by] = pos[i];
      const col = toneColor(b.tone);
      const lx1 = i < 3 ? bx + 330 : bx;
      const lx2 = i < 3 ? 470 : 810;
      const isNewest = (i === rev - 1) || (s.hi === i);
      const pi = (i === rev - 1 && !inHold) ? prog(t, start + Math.min(2.8, dur * 0.28), 0.40) : 1;
      const bg = isNewest ? toneBg(b.tone) : C.panel;
      out += `<g opacity="${pi.toFixed(3)}">
        <line x1="${lx1}" y1="${by + 44}" x2="${lx2}" y2="320" stroke="${col}" stroke-width="${isNewest ? 4 : 3}" stroke-opacity="${isNewest ? 0.95 : 0.65}"/>
        <rect x="${bx}" y="${by}" width="330" height="88" rx="16" fill="${bg}" stroke="${col}" stroke-width="${isNewest ? 4 : 2}"/>
        <text x="${bx + 165}" y="${by + 56}" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="${col}">${esc(b.label)}</text>
      </g>`;
    });
    if (inHold && s.q) {
      out += `<rect x="120" y="568" width="790" height="84" rx="16" fill="${C.panel}" stroke="${C.gold}" stroke-width="2.5"/>
              <text x="515" y="622" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.ink}">${esc(s.q)}</text>`;
      out += CD.svg(t, { cx: 1065, cy: 610, r: 54, start: s.holdStart, end: holdEnd });
    }
    out += `</g>`;
    if (!inHold) out += boardVoiceBar(s, t, C.gold) + progressRibbon(s, t, C.gold);
    return out;
  }

  function renderEndCard(s, t) {
    const p = prog(t, s.speakStart, 0.24);
    const pulse = 0.7 + 0.3 * Math.sin(t * 2.5);
    return `
      <g opacity="${p.toFixed(3)}">
        <rect x="330" y="130" width="620" height="210" rx="22" fill="${C.panel}" stroke="${C.gold}" stroke-width="3" stroke-opacity="${pulse.toFixed(3)}" data-card="1"/>
        <text x="640" y="218" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="${C.gold}">${esc(s.line1)}</text>
        <text x="640" y="294" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="600" fill="${C.ink}">${esc(s.line2)}</text>
      </g>`;
  }

  function renderSegment(s, t) {
    const bgWash = stageBackdropWash(s, t);
    switch (s.kind) {
      case 'hero': return renderHero(s, t);
      case 'split': return bgWash + renderSplit(s, t);
      case 'balance': return bgWash + renderBalance(s, t);
      case 'bar': return bgWash + renderBar(s, t);
      case 'arrows': return bgWash + renderArrows(s, t);
      case 'timeline': return bgWash + renderTimeline(s, t);
      case 'steps': return bgWash + renderSteps(s, t);
      case 'triangle': return bgWash + renderTriangle(s, t);
      case 'house': return bgWash + renderHouse(s, t);
      case 'question': return bgWash + renderQuestion(s, t);
      case 'sum': return bgWash + renderSum(s, t);
      case 'mindmap': return bgWash + renderMindMap(s, t);
      case 'endcard': return renderEndCard(s, t);
      default: return renderHero(s, t);
    }
  }

  root.B01Shared = { renderSegment };
})(window);
