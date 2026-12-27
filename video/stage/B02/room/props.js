/**
 * OfficerOS Room Kit — Reusable Rich Physical Props (Depth, Shadows, Filled Colors & Motion)
 * 1. filledCard   — Luminous filled card (gold/teal/coral/dark) that builds smoothly
 * 2. goldPlate    — Signature bright gold answer plate (e.g. 86.0232, 87.55)
 * 3. balance      — Specular brass balance beam with physical weights sitting on the beam
 * 4. vaultDoor    — Heavy metallic twin doors closing over glowing 2% FREE opening + brass wheel
 * 5. growingCoin  — Animated ₹ / $ coin that grows with an interest arc (never half-empty)
 * 6. flyingChip   — Number chip flying along a smooth arc from a source card into a sum
 * 7. paperNote    — Warm ruled desk pad with shadow & brass clip
 * 8. splitBar     — Segmented bar that breaks a year into quarters or halves
 * 9. moneyArrows  — Progressive self-drawing flow arrow with moving metallic currency coins
 * 10. timeline / mindMap — Shared helpers for AR & Module B
 * Pure SVG functions of time t. All student-facing labels >= 32 px.
 */
(function (root) {
  const { PALETTE, TYPE, clamp, lerp, easeOut, easeBack } = root.RoomTokens;

  function filledCard(opts = {}) {
    const {
      x = 0, y = 0, w = 360, h = 160,
      tone = 'dark', // 'gold' | 'teal' | 'coral' | 'dark'
      rx = 18,
      progress = 1,
      content = '',
    } = opts;
    const p = clamp(progress, 0, 1);
    if (p <= 0.01) return '';
    const fillMap = {
      gold: 'url(#rkCardGold)',
      teal: 'url(#rkCardTeal)',
      coral: 'url(#rkCardCoral)',
      dark: 'url(#rkCardDark)',
    };
    const strokeMap = {
      gold: PALETTE.gold,
      teal: PALETTE.teal,
      coral: PALETTE.coral,
      dark: PALETTE.brass,
    };
    const dy = (1 - easeOut(p)) * 18;
    return `
      <g transform="translate(${x.toFixed(1)},${(y + dy).toFixed(1)})" opacity="${p.toFixed(3)}" data-card="true" filter="url(#rkShadow)">
        <rect width="${w}" height="${h}" rx="${rx}" fill="${fillMap[tone] || fillMap.dark}" stroke="${strokeMap[tone] || strokeMap.dark}" stroke-width="3.2"/>
        <line x1="${rx}" y1="2.5" x2="${w - rx}" y2="2.5" stroke="#FFFFFF" stroke-width="1.4" opacity="0.22"/>
        ${content}
      </g>
    `;
  }

  function goldPlate(opts = {}) {
    const { x = 0, y = 0, w = 320, h = 76, text = '', progress = 1, fontSize = 46 } = opts;
    const p = clamp(progress, 0, 1);
    if (p <= 0.01) return '';
    const sc = lerp(0.84, 1.0, easeBack(p));
    const cx = x + w / 2;
    const cy = y + h / 2;
    return `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${sc.toFixed(3)})" opacity="${p.toFixed(3)}" filter="url(#rkShadow)">
        <ellipse cx="0" cy="0" rx="${(w * 0.65).toFixed(1)}" ry="${(h * 0.95).toFixed(1)}" fill="url(#rkGlowGold)"/>
        <rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w}" height="${h}" rx="16" fill="url(#rkGoldPlate)" stroke="#FFF0B8" stroke-width="2.5"/>
        <text x="0" y="${(fontSize * 0.34).toFixed(1)}" text-anchor="middle" font-family="${TYPE.mono}" font-size="${fontSize}" font-weight="900" fill="${PALETTE.inkDark}">${text}</text>
      </g>
    `;
  }

  function balance(opts = {}) {
    const {
      cx = 640, cy = 390, width = 620, tiltDeg = 0,
      leftLabel = '₹ 6.5%', leftSub = 'PAYS MORE',
      rightLabel = '$ 4.5%', rightSub = 'PAYS LESS',
      extraRightLabel = '', extraRightProgress = 0,
      leftWeightH = 128, rightWeightH = 62,
      badge = '',
      showWeights = true,
      leftProgress = 1, rightProgress = 1,
    } = opts;
    const half = width / 2;
    const lp = clamp(leftProgress, 0, 1);
    const rp = clamp(rightProgress, 0, 1);
    const ep = clamp(extraRightProgress, 0, 1);

    const leftDrop = (1 - easeOut(lp)) * -60;
    const rightDrop = (1 - easeOut(rp)) * -60;
    const extraDrop = (1 - easeBack(ep)) * -90;

    return `
      <g transform="translate(${cx},${cy})">
        <!-- Warm brass pedestal with specular shine -->
        <g filter="url(#rkShadow)">
          <polygon points="-22,12 22,12 34,116 -34,116" fill="url(#rkBrassVert)" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
          <rect x="-92" y="112" width="184" height="22" rx="8" fill="url(#rkBrassBeam)" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
        </g>

        <!-- Tilting specular brass beam + physical weights sitting directly on top (r2 signature!) -->
        <g transform="rotate(${tiltDeg.toFixed(2)})" filter="url(#rkSmShadow)">
          <rect x="${-half}" y="-11" width="${width}" height="22" rx="10" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="1.5"/>

          ${showWeights && lp > 0.01 ? `
            <!-- Left Rupee Gold Weight Block -->
            <g transform="translate(${(-half + 130).toFixed(1)}, ${(-12 + leftDrop).toFixed(1)})" opacity="${lp.toFixed(3)}">
              <rect x="-112" y="${-leftWeightH}" width="224" height="${leftWeightH}" rx="16" fill="url(#rkRupeeFill)" stroke="#FFF0B8" stroke-width="2.5"/>
              <text x="0" y="${(-leftWeightH + 46).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.heading}" font-weight="900" fill="${PALETTE.inkDark}">${leftLabel}</text>
              ${leftSub ? `<text x="0" y="${(-leftWeightH + 124).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="#3B2406">${leftSub}</text>` : ''}
            </g>
          ` : ''}

          ${showWeights && rp > 0.01 ? `
            <!-- Right Dollar Teal Weight Block -->
            <g transform="translate(${(half - 130).toFixed(1)}, ${(-12 + rightDrop).toFixed(1)})" opacity="${rp.toFixed(3)}">
              <rect x="-112" y="${-rightWeightH}" width="224" height="${rightWeightH}" rx="14" fill="url(#rkDollarFill)" stroke="#C6FFF0" stroke-width="2.5"/>
              <text x="0" y="${(-rightWeightH / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.body}" font-weight="900" fill="#092922">${rightLabel}</text>
            </g>
          ` : ''}

          ${extraRightLabel && ep > 0.01 ? `
            <!-- Forward Premium Brass Counter-Weight dropping on right to level the beam -->
            <g transform="translate(${(half - 130).toFixed(1)}, ${(-12 - rightWeightH - 8 + extraDrop).toFixed(1)})" opacity="${ep.toFixed(3)}">
              <rect x="-126" y="-66" width="252" height="66" rx="14" fill="url(#rkGoldPlate)" stroke="#FFF0B8" stroke-width="2.5"/>
              <text x="0" y="-22" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${PALETTE.inkDark}">${extraRightLabel}</text>
            </g>
          ` : ''}
        </g>

        <!-- Center brass fulcrum jewel -->
        <circle cx="0" cy="0" r="19" fill="url(#rkBrassBeam)" stroke="#FFF0B8" stroke-width="3"/>
        <circle cx="0" cy="0" r="7" fill="${PALETTE.inkDark}"/>

        ${badge ? `
          <g transform="translate(0, -210)" filter="url(#rkSmShadow)">
            <rect x="${-Math.max(210, badge.length * 11.5 + 26)}" y="-30" width="${Math.max(420, badge.length * 23 + 52)}" height="58" rx="29" fill="url(#rkCardDark)" stroke="${PALETTE.brassLight}" stroke-width="3"/>
            <text x="0" y="10" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.goldBright}">${badge}</text>
          </g>` : ''}
      </g>
    `;
  }

  function vaultDoor(opts = {}) {
    const {
      cx = 640, cy = 320, w = 270, h = 198,
      closeProgress = 0, openText = '2% FREE', closedText = 'DOOR SHUT',
      openProgress = 1,
    } = opts;
    const p = clamp(closeProgress, 0, 1);
    const op = clamp(openProgress, 0, 1);
    if (op <= 0.01) return '';
    const halfW = w / 2;
    const leafW = halfW * p;
    const wheelRot = p * 210;
    const showClosed = p > 0.72;
    const showOpen = p < 0.62;

    return `
      <g transform="translate(${(cx - halfW).toFixed(1)},${(cy - h / 2).toFixed(1)})" opacity="${op.toFixed(3)}" filter="url(#rkShadow)">
        ${showOpen ? `<ellipse cx="${halfW}" cy="${h / 2}" rx="${w * 0.72}" ry="${h * 0.72}" fill="url(#rkGlowEmerald)"/>` : ''}
        <rect width="${w}" height="${h}" rx="20" fill="${showOpen ? '#0F3C28' : '#181411'}" stroke="url(#rkBrassBeam)" stroke-width="5"/>
        ${showOpen ? `<text x="${halfW}" y="${h / 2 + 14}" text-anchor="middle" font-family="${TYPE.font}" font-size="42" font-weight="900" fill="#7EFFBA">${openText}</text>` : ''}
        ${p > 0.02 ? `
          <rect x="4" y="4" width="${Math.max(0, leafW - 4).toFixed(1)}" height="${h - 8}" rx="12" fill="url(#rkVaultDoor)" stroke="url(#rkBrassBeam)" stroke-width="3"/>
          <rect x="${(w - leafW).toFixed(1)}" y="4" width="${Math.max(0, leafW - 4).toFixed(1)}" height="${h - 8}" rx="12" fill="url(#rkVaultDoor)" stroke="url(#rkBrassBeam)" stroke-width="3"/>
        ` : ''}
        ${showClosed ? `
          <g transform="translate(${halfW},${h / 2 - 14}) rotate(${wheelRot.toFixed(1)})">
            <circle r="34" fill="none" stroke="url(#rkBrassBeam)" stroke-width="6.5"/>
            <line x1="-30" y1="0" x2="30" y2="0" stroke="${PALETTE.brassLight}" stroke-width="4.5"/>
            <line x1="0" y1="-30" x2="0" y2="30" stroke="${PALETTE.brassLight}" stroke-width="4.5"/>
            <circle r="10" fill="${PALETTE.brassLight}"/>
          </g>
          <rect x="${halfW - 116}" y="${h - 54}" width="232" height="46" rx="11" fill="url(#rkGoldPlate)" stroke="#FFF0B8" stroke-width="2.2"/>
          <text x="${halfW}" y="${h - 20}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${PALETTE.inkDark}">${closedText}</text>
        ` : ''}
      </g>
    `;
  }

  function growingCoin(opts = {}) {
    const {
      cx = 220, cy = 150, r = 46,
      symbol = '₹',
      tone = 'gold', // 'gold' | 'teal'
      growth = 0,    // 0..1 animates coin scale & outer interest ring
      t = 0,
      decorative = false,
    } = opts;
    const g = clamp(growth, 0, 1);
    const pulse = 1 + 0.04 * Math.sin(t * 3.5);
    const coinR = r * lerp(0.88, 1.08, g) * pulse;
    const fill = tone === 'gold' ? 'url(#rkRupeeFill)' : 'url(#rkDollarFill)';
    const glow = tone === 'gold' ? 'url(#rkGlowGold)' : 'url(#rkGlowTeal)';
    const ringCol = tone === 'gold' ? PALETTE.goldBright : PALETTE.tealBright;
    const circ = 2 * Math.PI * (coinR + 11);
    const dash = circ * (0.18 + 0.82 * g);

    return `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle r="${(coinR * 1.9).toFixed(1)}" fill="${glow}" opacity="${(0.55 + 0.45 * g).toFixed(2)}"/>
        <circle r="${(coinR + 11).toFixed(1)}" fill="none" stroke="${ringCol}" stroke-width="4.5" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(-90)"/>
        <circle r="${coinR.toFixed(1)}" fill="${fill}" stroke="#FFF6D6" stroke-width="3" filter="url(#rkSmShadow)"/>
        <circle r="${(coinR - 7).toFixed(1)}" fill="none" stroke="${PALETTE.inkDark}" stroke-width="1.6" opacity="0.35"/>
        ${symbol ? `<text x="0" y="${(coinR * 0.36).toFixed(1)}" ${decorative ? 'data-scenery="true"' : ''} text-anchor="middle" font-family="${TYPE.font}" font-size="${Math.max(32, Math.round(coinR * 0.95))}" font-weight="900" fill="${PALETTE.inkDark}">${symbol}</text>` : ''}
      </g>
    `;
  }

  function flyingChip(opts = {}) {
    const {
      x0 = 0, y0 = 0, x1 = 0, y1 = 0,
      text = '', tone = 'gold',
      progress = 0, arcY = -48,
    } = opts;
    const p = clamp(progress, 0, 1);
    if (p <= 0.01 || p >= 0.99) return '';
    const u = easeOut(p);
    const x = lerp(x0, x1, u);
    const y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * arcY;
    const fill = tone === 'gold' ? 'url(#rkGoldPlate)' : tone === 'teal' ? 'url(#rkDollarFill)' : 'url(#rkCardDark)';
    const ink = tone === 'dark' ? PALETTE.ink : PALETTE.inkDark;
    const w = Math.max(130, text.length * 22 + 34);
    return `
      <g transform="translate(${x.toFixed(1)},${y.toFixed(1)})" opacity="${Math.sin(p * Math.PI).toFixed(2)}" filter="url(#rkSmShadow)">
        <rect x="${(-w / 2).toFixed(1)}" y="-26" width="${w}" height="52" rx="26" fill="${fill}" stroke="#FFF0B8" stroke-width="2.5"/>
        <text x="0" y="11" text-anchor="middle" font-family="${TYPE.mono}" font-size="${TYPE.label}" font-weight="900" fill="${ink}">${text}</text>
      </g>
    `;
  }

  function paperNote(opts = {}) {
    const { x = 140, y = 160, w = 640, h = 360, title = '', lines = [], footer = '' } = opts;
    const rules = [];
    for (let ry = 82; ry < h - 22; ry += 52) {
      rules.push(`<line x1="28" y1="${ry}" x2="${w - 28}" y2="${ry}" stroke="${PALETTE.paperRule}" stroke-width="1.5"/>`);
    }
    const lineSvgs = lines.map((ln, idx) => {
      const ly = 122 + idx * 58;
      const col = ln.color || PALETTE.inkDark;
      const fs = ln.size || TYPE.heading;
      return `<text x="${ln.align === 'center' ? w / 2 : 40}" y="${ly}" text-anchor="${ln.align === 'center' ? 'middle' : 'start'}"
        font-family="${TYPE.font}" font-size="${fs}" font-weight="800" fill="${col}" style="font-variant-numeric:tabular-nums">${ln.text}</text>`;
    }).join('');

    return `
      <g transform="translate(${x},${y})" data-card="true" filter="url(#rkShadow)">
        <rect width="${w}" height="${h}" rx="18" fill="url(#rkPaper)" stroke="url(#rkBrassBeam)" stroke-width="3.5"/>
        <!-- Brass binder clip at top center -->
        <rect x="${w / 2 - 48}" y="-11" width="96" height="22" rx="6" fill="url(#rkBrassBeam)" stroke="${PALETTE.brassDark}" stroke-width="2"/>
        ${rules.join('')}
        ${title ? `<text x="38" y="56" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${PALETTE.goldDark}">${title}</text>` : ''}
        ${lineSvgs}
        ${footer ? `<text x="${w / 2}" y="${h - 24}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.tealDark}">${footer}</text>` : ''}
      </g>
    `;
  }

  function splitBar(opts = {}) {
    const { x = 220, y = 260, w = 840, h = 58, parts = [], splitProgress = 1 } = opts;
    const sp = clamp(splitProgress, 0, 1);
    const gap = 8 * sp;
    let cx = 0;
    const segs = parts.map((pt, idx) => {
      const sw = w * clamp(pt.frac, 0, 1);
      const drawW = Math.max(4, sw - (idx < parts.length - 1 ? gap : 0));
      const out = `
        <rect x="${cx.toFixed(1)}" y="0" width="${drawW.toFixed(1)}" height="${h}" rx="12"
          fill="${pt.fill || 'url(#rkGoldPlate)'}" stroke="${pt.stroke || PALETTE.brass}" stroke-width="2.2"/>
        ${pt.label && drawW > 95 ? `<text x="${(cx + drawW / 2).toFixed(1)}" y="${h / 2 + 11}" text-anchor="middle"
          font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${pt.textColor || PALETTE.inkDark}">${pt.label}</text>` : ''}
      `;
      cx += sw;
      return out;
    }).join('');
    return `<g transform="translate(${x},${y})" filter="url(#rkSmShadow)">${segs}</g>`;
  }

  function moneyArrows(opts = {}) {
    const {
      x1 = 300, y1 = 220, x2 = 980, y2 = 220,
      color = PALETTE.gold, token = '₹', t = 0, label = '',
      progress = 1,
    } = opts;
    const p = clamp(progress, 0, 1);
    if (p <= 0.01) return '';
    const ex = lerp(x1, x2, p);
    const ey = lerp(y1, y2, p);
    const u = (t * 0.65) % 1;
    const mx = lerp(x1, ex, u);
    const my = lerp(y1, ey, u);
    const ang = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    return `
      <g opacity="${clamp(p * 1.4, 0, 1).toFixed(2)}">
        <line x1="${x1}" y1="${y1}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${color}" stroke-width="6.5" stroke-linecap="round"/>
        ${p > 0.25 ? `
          <g transform="translate(${ex.toFixed(1)},${ey.toFixed(1)}) rotate(${ang.toFixed(1)})">
            <polygon points="0,0 -20,-11 -20,11" fill="${color}"/>
          </g>` : ''}
        ${p > 0.6 ? `
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="20" fill="${PALETTE.panel}" stroke="${color}" stroke-width="3.2" filter="url(#rkSmShadow)"/>
          <text x="${mx.toFixed(1)}" y="${(my + 11).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="900" fill="${color}">${token}</text>` : ''}
        ${label && p > 0.5 ? `<text x="${midX.toFixed(1)}" y="${(midY - 40).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${PALETTE.ink}">${label}</text>` : ''}
      </g>
    `;
  }

  function timeline(opts = {}) {
    const { x = 220, y = 300, w = 840, points = [], progress = 1 } = opts;
    const fillW = w * clamp(progress, 0, 1);
    const pts = points.map((pt) => {
      const px = w * clamp(pt.pos, 0, 1);
      const active = pt.pos <= progress + 0.01;
      return `
        <circle cx="${px.toFixed(1)}" cy="0" r="${active ? 14 : 10}" fill="${active ? 'url(#rkGoldPlate)' : PALETTE.panelSoft}" stroke="${PALETTE.brass}" stroke-width="3"/>
        <text x="${px.toFixed(1)}" y="-28" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${active ? PALETTE.ink : PALETTE.inkMuted}">${pt.label}</text>
      `;
    }).join('');
    return `
      <g transform="translate(${x},${y})">
        <line x1="0" y1="0" x2="${w}" y2="0" stroke="${PALETTE.panelSoft}" stroke-width="8" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="${fillW.toFixed(1)}" y2="0" stroke="url(#rkBrassBeam)" stroke-width="8" stroke-linecap="round"/>
        ${pts}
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
        <rect x="${(bx - 110).toFixed(1)}" y="${(by - 26).toFixed(1)}" width="220" height="52" rx="14" fill="url(#rkCardDark)" stroke="${col}" stroke-width="3" opacity="${p.toFixed(2)}"/>
        <text x="${bx.toFixed(1)}" y="${(by + 11).toFixed(1)}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="800" fill="${col}" opacity="${p.toFixed(2)}">${b.label}</text>
      `;
    }).join('');
    return `
      <g filter="url(#rkSmShadow)">
        ${bSvgs}
        <rect x="${cx - 135}" y="${cy - 34}" width="270" height="68" rx="34" fill="url(#rkCardDark)" stroke="url(#rkBrassBeam)" stroke-width="4"/>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="${TYPE.font}" font-size="${TYPE.heading}" font-weight="900" fill="${PALETTE.ink}">${center}</text>
      </g>
    `;
  }

  root.RoomProps = {
    filledCard,
    goldPlate,
    balance,
    vaultDoor,
    growingCoin,
    flyingChip,
    paperNote,
    splitBar,
    moneyArrows,
    timeline,
    mindMap,
  };
})(window);
