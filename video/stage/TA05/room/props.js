/**
 * OfficerOS Room Kit — Reusable Physical Props
 * 1. balance       — Brass balance beam with tilt, pans & labels
 * 2. vaultDoor     — Twin heavy doors closing over an opening + brass lock wheel
 * 3. paperNote     — Ruled warm paper sheet for worked sums (never inside calculator display)
 * 4. splitBar      — Proportional segmented bar (scaling, ratios, fractions)
 * 5. timeline      — Horizontal brass timeline with milestone dots & marker
 * 6. moneyArrows   — Animated flow arrows with moving currency tokens
 * 7. mindMap       — Growing central-hub mind map
 * Pure SVG functions of time t. All student-facing labels >= 32 px.
 */
(function (root) {
  const { PALETTE, TYPE, clamp, lerp } = root.RoomTokens;

  function balance(opts = {}) {
    const {
      cx = 640, cy = 340, width = 560, tiltDeg = 0,
      leftLabel = '₹ 6.5%', rightLabel = '$ 4.5%',
      leftSub = '', rightSub = '',
      leftColor = PALETTE.gold, rightColor = PALETTE.teal,
      badge = '',
    } = opts;
    const half = width / 2;
    const rad = (tiltDeg * Math.PI) / 180;
    const lx = -half * Math.cos(rad);
    const ly = -half * Math.sin(rad);
    const rx = half * Math.cos(rad);
    const ry = half * Math.sin(rad);

    return `
      <g transform="translate(${cx},${cy})">
        <!-- Brass pedestal -->
        <rect x="-12" y="0" width="24" height="125" rx="6" fill="${PALETTE.brassDark}" stroke="${PALETTE.brass}" stroke-width="2"/>
        <rect x="-86" y="118" width="172" height="22" rx="8" fill="${PALETTE.brassDark}" stroke="${PALETTE.brass}" stroke-width="2.5"/>
        <!-- Beam -->
        <g transform="rotate(${tiltDeg.toFixed(2)})">
          <rect x="${-half}" y="-9" width="${width}" height="18" rx="9" fill="${PALETTE.brass}" stroke="${PALETTE.brassLight}" stroke-width="2"/>
        </g>
        <!-- Pivot -->
        <circle cx="0" cy="0" r="18" fill="${PALETTE.brassLight}" stroke="${PALETTE.brassDark}" stroke-width="4"/>
        <!-- Left pan -->
        <g transform="translate(${lx.toFixed(1)},${ly.toFixed(1)})">
          <line x1="0" y1="8" x2="-46" y2="72" stroke="${PALETTE.brass}" stroke-width="3"/>
          <line x1="0" y1="8" x2="46" y2="72" stroke="${PALETTE.brass}" stroke-width="3"/>
          <path d="M-84 72 Q0 100 84 72 Z" fill="${PALETTE.brassDark}" stroke="${PALETTE.brass}" stroke-width="3"/>
          <rect x="-108" y="-76" width="216" height="62" rx="14" fill="${PALETTE.panel}" stroke="${leftColor}" stroke-width="3"/>
          <text x="0" y="-34" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.heading}" font-weight="800" fill="${leftColor}">${leftLabel}</text>
          ${leftSub ? `<text x="0" y="128" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="700" fill="${PALETTE.ink}">${leftSub}</text>` : ''}
        </g>
        <!-- Right pan -->
        <g transform="translate(${rx.toFixed(1)},${ry.toFixed(1)})">
          <line x1="0" y1="8" x2="-46" y2="72" stroke="${PALETTE.brass}" stroke-width="3"/>
          <line x1="0" y1="8" x2="46" y2="72" stroke="${PALETTE.brass}" stroke-width="3"/>
          <path d="M-84 72 Q0 100 84 72 Z" fill="${PALETTE.brassDark}" stroke="${PALETTE.brass}" stroke-width="3"/>
          <rect x="-108" y="-76" width="216" height="62" rx="14" fill="${PALETTE.panel}" stroke="${rightColor}" stroke-width="3"/>
          <text x="0" y="-34" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.heading}" font-weight="800" fill="${rightColor}">${rightLabel}</text>
          ${rightSub ? `<text x="0" y="128" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="700" fill="${PALETTE.ink}">${rightSub}</text>` : ''}
        </g>
        ${badge ? `
          <g transform="translate(0, -118)">
            <rect x="${-Math.max(185, badge.length * 11 + 24)}" y="-28" width="${Math.max(370, badge.length * 22 + 48)}" height="54" rx="27" fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="3"/>
            <text x="0" y="10" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.goldBright}">${badge}</text>
          </g>` : ''}
      </g>
    `;
  }

  function vaultDoor(opts = {}) {
    const {
      cx = 640, cy = 355, w = 240, h = 190,
      closeProgress = 0, openText = '2% FREE', closedText = 'DOOR SHUT',
    } = opts;
    const p = clamp(closeProgress, 0, 1);
    const halfW = w / 2;
    const leafW = halfW * p;
    const wheelRot = p * 180;
    const showClosed = p > 0.78;
    const showOpen = p < 0.65;

    return `
      <g transform="translate(${cx - halfW},${cy - h / 2})">
        <rect width="${w}" height="${h}" rx="18" fill="#133326" stroke="${PALETTE.brass}" stroke-width="5"/>
        ${showOpen ? `<text x="${halfW}" y="${h / 2 + 14}" text-anchor="middle" font-family="${TYPE.font}" font-size="40" font-weight="900" fill="${PALETTE.tealBright}">${openText}</text>` : ''}
        <!-- Left & right steel-brass doors -->
        ${p > 0.02 ? `
          <rect x="3" y="3" width="${Math.max(0, leafW - 3).toFixed(1)}" height="${h - 6}" rx="10" fill="#2A2420" stroke="${PALETTE.brass}" stroke-width="3"/>
          <rect x="${(w - leafW).toFixed(1)}" y="3" width="${Math.max(0, leafW - 3).toFixed(1)}" height="${h - 6}" rx="10" fill="#2A2420" stroke="${PALETTE.brass}" stroke-width="3"/>
        ` : ''}
        ${showClosed ? `
          <g transform="translate(${halfW},${h / 2}) rotate(${wheelRot.toFixed(1)})">
            <circle r="34" fill="none" stroke="${PALETTE.brass}" stroke-width="6"/>
            <line x1="-30" y1="0" x2="30" y2="0" stroke="${PALETTE.brassLight}" stroke-width="4"/>
            <line x1="0" y1="-30" x2="0" y2="30" stroke="${PALETTE.brassLight}" stroke-width="4"/>
            <circle r="10" fill="${PALETTE.brass}"/>
          </g>
          <rect x="${halfW - 115}" y="${h - 54}" width="230" height="46" rx="10" fill="${PALETTE.coralDark}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
          <text x="${halfW}" y="${h - 20}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${PALETTE.ink}">${closedText}</text>
        ` : ''}
      </g>
    `;
  }

  function paperNote(opts = {}) {
    const { x = 140, y = 160, w = 640, h = 360, title = '', lines = [], footer = '' } = opts;
    const rules = [];
    for (let ry = 82; ry < h - 20; ry += 54) {
      rules.push(`<line x1="26" y1="${ry}" x2="${w - 26}" y2="${ry}" stroke="${PALETTE.paperRule}" stroke-width="1.5"/>`);
    }
    const lineSvgs = lines.map((ln, idx) => {
      const ly = 122 + idx * 62;
      const col = ln.color || PALETTE.inkDark;
      const fs = ln.size || TYPE.heading;
      return `<text x="${ln.align === 'center' ? w / 2 : 40}" y="${ly}" text-anchor="${ln.align === 'center' ? 'middle' : 'start'}"
        font-family="${TYPE.font}" font-size="${fs}" font-weight="800" fill="${col}" style="font-variant-numeric:tabular-nums">${ln.text}</text>`;
    }).join('');

    return `
      <g transform="translate(${x},${y})" data-card="true">
        <rect x="6" y="8" width="${w}" height="${h}" rx="16" fill="rgba(0,0,0,0.38)"/>
        <rect width="${w}" height="${h}" rx="16" fill="${PALETTE.paper}" stroke="${PALETTE.brass}" stroke-width="3"/>
        ${rules.join('')}
        ${title ? `<text x="40" y="54" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.goldDark}">${title}</text>` : ''}
        ${lineSvgs}
        ${footer ? `<text x="${w / 2}" y="${h - 26}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.tealDark}">${footer}</text>` : ''}
      </g>
    `;
  }

  function splitBar(opts = {}) {
    const { x = 220, y = 260, w = 840, h = 68, parts = [] } = opts;
    let cx = 0;
    const segs = parts.map((pt) => {
      const sw = w * clamp(pt.frac, 0, 1);
      const out = `
        <rect x="${cx.toFixed(1)}" y="0" width="${Math.max(2, sw - 4).toFixed(1)}" height="${h}" rx="10"
          fill="${pt.fill || PALETTE.gold}" stroke="${PALETTE.bg}" stroke-width="2"/>
        ${pt.label && sw > 95 ? `<text x="${(cx + sw / 2).toFixed(1)}" y="${h / 2 + 11}" text-anchor="middle"
          font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${pt.textColor || PALETTE.inkDark}">${pt.label}</text>` : ''}
      `;
      cx += sw;
      return out;
    }).join('');
    return `<g transform="translate(${x},${y})">${segs}</g>`;
  }

  function timeline(opts = {}) {
    const { x = 220, y = 300, w = 840, points = [], progress = 1 } = opts;
    const fillW = w * clamp(progress, 0, 1);
    const pts = points.map((pt) => {
      const px = w * clamp(pt.pos, 0, 1);
      const active = pt.pos <= progress + 0.01;
      return `
        <circle cx="${px.toFixed(1)}" cy="0" r="${active ? 14 : 10}" fill="${active ? PALETTE.gold : PALETTE.panelSoft}" stroke="${PALETTE.brass}" stroke-width="3"/>
        <text x="${px.toFixed(1)}" y="-28" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${active ? PALETTE.ink : PALETTE.inkMuted}">${pt.label}</text>
      `;
    }).join('');
    return `
      <g transform="translate(${x},${y})">
        <line x1="0" y1="0" x2="${w}" y2="0" stroke="${PALETTE.panelSoft}" stroke-width="8" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="${fillW.toFixed(1)}" y2="0" stroke="${PALETTE.brass}" stroke-width="8" stroke-linecap="round"/>
        ${pts}
      </g>
    `;
  }

  function moneyArrows(opts = {}) {
    const { x1 = 300, y1 = 220, x2 = 980, y2 = 220, color = PALETTE.gold, token = '₹', t = 0, label = '' } = opts;
    const u = (t * 0.55) % 1;
    const mx = lerp(x1, x2, u);
    const my = lerp(y1, y2, u);
    const ang = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    return `
      <g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(${x2},${y2}) rotate(${ang.toFixed(1)})">
          <polygon points="0,0 -18,-10 -18,10" fill="${color}"/>
        </g>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="20" fill="${PALETTE.panel}" stroke="${color}" stroke-width="3"/>
        <text x="${mx.toFixed(1)}" y="${(my + 11).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${color}">${token}</text>
        ${label ? `<text x="${midX.toFixed(1)}" y="${(midY - 26).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.ink}">${label}</text>` : ''}
      </g>
    `;
  }

  function mindMap(opts = {}) {
    const { cx = 640, cy = 270, center = 'Topic', branches = [], progress = 1 } = opts;
    const p = clamp(progress, 0, 1);
    const bSvgs = branches.map((b, i) => {
      const ang = (b.angleDeg != null ? b.angleDeg : (i * 360) / Math.max(1, branches.length)) * (Math.PI / 180);
      const dist = (b.dist || 250) * p;
      const bx = cx + Math.cos(ang) * dist;
      const by = cy + Math.sin(ang) * dist;
      const col = b.color || PALETTE.gold;
      return `
        <line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="4" opacity="${p.toFixed(2)}"/>
        <rect x="${(bx - 110).toFixed(1)}" y="${(by - 26).toFixed(1)}" width="220" height="52" rx="14" fill="${PALETTE.panel}" stroke="${col}" stroke-width="3" opacity="${p.toFixed(2)}"/>
        <text x="${bx.toFixed(1)}" y="${(by + 11).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${col}" opacity="${p.toFixed(2)}">${b.label}</text>
      `;
    }).join('');
    return `
      <g>
        ${bSvgs}
        <rect x="${cx - 135}" y="${cy - 34}" width="270" height="68" rx="34" fill="${PALETTE.panel}" stroke="${PALETTE.brass}" stroke-width="4"/>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.heading}" font-weight="900" fill="${PALETTE.ink}">${center}</text>
      </g>
    `;
  }

  root.RoomProps = { balance, vaultDoor, paperNote, splitBar, timeline, moneyArrows, mindMap };
})(window);
