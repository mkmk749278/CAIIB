// Chapter 4 (310.66–431.73s): N021–N026 · Four-Module Roadmap (One active module + Story SVG, <=12 words)
window.S00.renderers[4] = function(t, stage) {
  const { tw, clamp, camScale, draw, underlineSVG, setNote, setDock } = window.S00;

  if (t < 316.90) {
    // 310.66–316.90s BOARD INTRO: Four-Module Roadmap
    const p = tw(t, 310.86, 0.65);
    const sc = camScale(t, 310.66, 316.90, 1.03);
    const mods = ['A', 'B', 'C', 'D'];
    let boxes = '';
    for (let i = 0; i < 4; i++) {
      const bp = tw(t, 312.10 + i * 0.7, 0.45);
      boxes += `<div class="card-box hi-amber" style="width:200px;text-align:center;opacity:${bp.toFixed(3)};">
        <div class="hero c-amber">${mods[i]}</div>
      </div>`;
    }
    setNote('Full journey', p, '#E8B05C');
    stage.innerHTML = `
      <div class="scene-col" style="gap:28px;transform:scale(${sc});">
        <div class="keyline" style="opacity:${p.toFixed(3)};">Four-module roadmap</div>
        <div style="display:flex;gap:28px;">${boxes}</div>
      </div>
    `;
  } else if (t < 347.40) {
    // 316.90–347.40s MODULE A STORY: Forex Counter & Ship SVG + 1 cycling topic pill (28 classes)
    const pMod = tw(t, 317.01, 0.65);
    const sc = camScale(t, 316.90, 347.40, 1.03);
    const shipX = 40 + 180 * clamp((t - 328.0) / 14.0, 0, 1);

    let topic = 'FOREX RATES';
    if (t >= 340.0) topic = 'ECB · GIFT';
    else if (t >= 337.8) topic = 'FEMA · NRI';
    else if (t >= 332.8) topic = 'LC · UCP 600';

    setNote('Module A', pMod, '#E8B05C');
    setDock([
      { text: '28 CLASSES', tone: 'amber', op: tw(t, 319.20, 0.5) },
      { text: topic, tone: 'sage', op: tw(t, 322.10, 0.5) }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <svg width="540" height="360" viewBox="0 0 540 360" style="display:block;flex:none;">
          <!-- Sea horizon & moving cargo ship -->
          <rect x="20" y="210" width="500" height="120" rx="16" fill="rgba(98,199,155,0.10)" stroke="#2F3E4D" stroke-width="2.5"/>
          <g transform="translate(${shipX.toFixed(1)}, 0)" opacity="${pMod.toFixed(3)}">
            <polygon points="40,210 240,210 218,258 62,258" fill="#E8B05C"/>
            <rect x="76" y="168" width="52" height="42" rx="4" fill="#62C79B"/>
            <rect x="134" y="168" width="52" height="42" rx="4" fill="#E67A68"/>
            <rect x="192" y="144" width="26" height="66" rx="4" fill="#F5F0E6"/>
          </g>
          <!-- Currency exchange badges top -->
          <g opacity="${pMod.toFixed(3)}">
            <circle cx="130" cy="82" r="44" fill="#1C252E" stroke="#62C79B" stroke-width="4"/>
            <text x="130" y="96" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#62C79B">₹</text>
            <path d="M190 82 L336 82" stroke="#E8B05C" stroke-width="5" stroke-dasharray="10 8"/>
            <circle cx="396" cy="82" r="44" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
            <text x="396" y="96" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#E8B05C">$</text>
          </g>
        </svg>

        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="hero c-amber">International</div>
          <div class="keyline c-ivory">Banking</div>
          
        </div>
      </div>
    `;
  } else if (t < 372.05) {
    // 347.40–372.05s MODULE B STORY: Basel Risk Shield & Capital Stack SVG (20 classes)
    const pMod = tw(t, 347.53, 0.65);
    const sc = camScale(t, 347.40, 372.05, 1.03);
    const pBar1 = clamp((t - 348.5) / 8.0, 0.12, 1);
    const pBar2 = clamp((t - 355.5) / 8.0, 0.0, 1);
    const pBar3 = clamp((t - 362.5) / 8.5, 0.0, 1);
    const w1 = 44 + 126 * pBar1;
    const w2 = 44 + 152 * pBar2;
    const w3 = 44 + 180 * pBar3;

    let topic = 'BASEL I–III';
    if (t >= 370.6) topic = 'LCR · NSFR';
    else if (t >= 362.5) topic = 'VAR · STRESS';
    else if (t >= 358.6) topic = 'CREDIT · MARKET';

    setNote('Module B', pMod, '#E67A68');
    setDock([
      { text: '20 CLASSES', tone: 'coral', op: tw(t, 349.80, 0.5) },
      { text: topic, tone: 'amber', op: tw(t, 354.00, 0.5) }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <svg width="520" height="360" viewBox="0 0 520 360" style="display:block;flex:none;">
          <!-- Risk Shield -->
          <path d="M260 24 L430 82 L410 236 C396 300 326 334 260 348 C194 334 124 300 110 236 L90 82 Z"
            fill="#1C252E" stroke="#E67A68" stroke-width="5"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pMod)}"/>
          <!-- Rising 3-Tier Capital Adequacy Stack inside shield -->
          <text x="260" y="128" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#F5F0E6">CAPITAL</text>
          <rect x="${(260 - w1 / 2).toFixed(1)}" y="248" width="${w1.toFixed(1)}" height="34" rx="10"
            fill="rgba(98,199,155,0.78)" stroke="#62C79B" stroke-width="2.5"/>
          ${pBar2 > 0.02 ? `<rect x="${(260 - w2 / 2).toFixed(1)}" y="204" width="${w2.toFixed(1)}" height="34" rx="10"
            fill="rgba(232,176,92,0.78)" stroke="#E8B05C" stroke-width="2.5" opacity="${Math.min(1, pBar2 * 3).toFixed(3)}"/>` : ''}
          ${pBar3 > 0.02 ? `<rect x="${(260 - w3 / 2).toFixed(1)}" y="160" width="${w3.toFixed(1)}" height="34" rx="10"
            fill="rgba(230,122,104,0.78)" stroke="#E67A68" stroke-width="2.5" opacity="${Math.min(1, pBar3 * 3).toFixed(3)}"/>` : ''}
        </svg>

        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="hero c-coral">Risk</div>
          
          
        </div>
      </div>
    `;
  } else if (t < 397.85) {
    // 372.05–397.85s MODULE C STORY: Treasury Dealing Desk & RBI Corridor SVG (15 classes)
    const pMod = tw(t, 372.16, 0.65);
    const sc = camScale(t, 372.05, 397.85, 1.03);
    const lineProg = clamp((t - 375.0) / 18.0, 0.1, 1);

    let topic = 'MONEY MARKET';
    if (t >= 393.3) topic = 'DERIVATIVES';
    else if (t >= 386.4) topic = 'BOND DURATION';
    else if (t >= 385.5) topic = 'CRR · SLR';

    setNote('Module C', pMod, '#62C79B');
    setDock([
      { text: '15 CLASSES', tone: 'sage', op: tw(t, 374.30, 0.5) },
      { text: topic, tone: 'amber', op: tw(t, 380.70, 0.5) }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <svg width="540" height="360" viewBox="0 0 540 360" style="display:block;flex:none;">
          <!-- Dealing floor monitor frame -->
          <rect x="24" y="24" width="492" height="270" rx="20" fill="#18212A" stroke="#62C79B" stroke-width="4"/>
          <!-- Corridor ceiling & floor -->
          <line x1="56" y1="86" x2="484" y2="86" stroke="#E67A68" stroke-width="3" stroke-dasharray="10 8"/>
          <line x1="56" y1="238" x2="484" y2="238" stroke="#62C79B" stroke-width="3" stroke-dasharray="10 8"/>
          <!-- Live yield/liquidity wave -->
          <path d="M56 196 L140 162 L220 184 L300 124 L380 148 L480 108" fill="none" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(lineProg)}"/>
          <rect x="200" y="294" width="140" height="22" rx="6" fill="#2F3E4D"/>
          <rect x="140" y="316" width="260" height="14" rx="7" fill="#3C4F63"/>
        </svg>

        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="hero c-sage">Treasury</div>
          
          
        </div>
      </div>
    `;
  } else if (t < 421.85) {
    // 397.85–421.85s MODULE D STORY: Bank Balance Sheet & ALM Buckets SVG (10 classes)
    const pMod = tw(t, 397.94, 0.65);
    const sc = camScale(t, 397.85, 421.85, 1.03);
    const tilt = -6 + 12 * clamp((t - 404.0) / 14.0, 0, 1);

    let topic = 'ALM · ALCO';
    if (t >= 419.4) topic = 'RAROC · EVA';
    else if (t >= 413.5) topic = 'RATE · GAP';
    else if (t >= 409.8) topic = 'NPA · RECOVERY';

    setNote('Module D', pMod, '#E8B05C');
    setDock([
      { text: '10 CLASSES', tone: 'amber', op: tw(t, 400.50, 0.5) },
      { text: topic, tone: 'sage', op: tw(t, 407.40, 0.5) }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <svg width="540" height="360" viewBox="0 0 540 360" style="display:block;flex:none;">
          <!-- Balance scale pedestal -->
          <polygon points="270,156 230,320 310,320" fill="#2F3E4D" stroke="#8D99A6" stroke-width="3"/>
          <rect x="160" y="318" width="220" height="16" rx="8" fill="#8D99A6"/>
          <!-- Tilting Assets / Liabilities beam -->
          <g transform="rotate(${tilt.toFixed(1)} 270 156)">
            <line x1="80" y1="156" x2="460" y2="156" stroke="#E8B05C" stroke-width="8" stroke-linecap="round"/>
            <rect x="46" y="68" width="168" height="74" rx="14" fill="rgba(98,199,155,0.18)" stroke="#62C79B" stroke-width="3.5"/>
            <text x="130" y="118" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#62C79B">ASSETS</text>
            <rect x="326" y="68" width="168" height="74" rx="14" fill="rgba(232,176,92,0.18)" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="410" y="118" text-anchor="middle" font-family="DMSans" font-size="32" font-weight="800" fill="#E8B05C">LIAB.</text>
          </g>
        </svg>

        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="hero c-amber">Balance Sheet</div>
          
          
        </div>
      </div>
    `;
  } else {
    // 421.85–431.73s BOARD PAYOFF: 28 + 20 + 15 + 10 = 73 classes
    const pA = tw(t, 422.00, 0.4);
    const pB = tw(t, 422.90, 0.4);
    const pC = tw(t, 423.75, 0.4);
    const pD = tw(t, 424.75, 0.4);
    const p73 = tw(t, 425.20, 0.65);
    const sc = camScale(t, 421.85, 431.73, 1.035);

    setNote('100% syllabus', p73, '#62C79B');
    setDock([{ text: 'ZERO SKIPPED', tone: 'sage', op: p73 }]);

    stage.innerHTML = `
      <div class="scene-col" style="gap:24px;transform:scale(${sc});">
        <div style="display:flex;align-items:center;gap:18px;">
          <span class="hero c-amber" style="opacity:${pA.toFixed(3)};">28</span>
          <span class="keyline c-slate" style="opacity:${pB.toFixed(3)};">+</span>
          <span class="hero c-coral" style="opacity:${pB.toFixed(3)};">20</span>
          <span class="keyline c-slate" style="opacity:${pC.toFixed(3)};">+</span>
          <span class="hero c-sage" style="opacity:${pC.toFixed(3)};">15</span>
          <span class="keyline c-slate" style="opacity:${pD.toFixed(3)};">+</span>
          <span class="hero c-amber" style="opacity:${pD.toFixed(3)};">10</span>
        </div>
        <div class="hero-xl c-sage" style="opacity:${p73.toFixed(3)};">= 73 classes</div>
        <div style="opacity:${p73.toFixed(3)};">${underlineSVG(p73, '#62C79B', 480)}</div>
      </div>
    `;
  }
};
