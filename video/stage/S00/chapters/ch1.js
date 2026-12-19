// Chapter 1 (0.00–36.80s): N001–N002a · Evening Branch Desk -> Real Grit -> OfficerOS Brand Moment
window.S00.renderers[1] = function(t, stage) {
  const { tw, clamp, camScale, draw, underlineSVG, setNote, setDock } = window.S00;

  if (t < 15.10) {
    // STORY MODE: Full-stage evening Indian bank branch desk + 9 PM wall clock + notebook opening
    const pDesk   = tw(t, 0.00, 0.7);
    const pLamp   = tw(t, 1.20, 0.8);
    const pFiles  = tw(t, 6.70, 0.8);
    const pQueue  = tw(t, 7.24, 0.6);
    const pClose  = tw(t, 11.47, 0.7);
    const pBook   = tw(t, 13.00, 0.9);
    const sc = camScale(t, 0.0, 15.1, 1.03);

    // Clock minute hand sweeps gently to 9:00 PM
    const handDeg = -35 + 35 * clamp(t / 5.5, 0, 1);
    // Files slide neatly left on "daily closing"
    const fileShift = -44 * pClose;
    // Notebook slides open in warm lamp light
    const bookY = 30 * (1 - pBook);

    if (t >= 7.24 && t < 14.30) {
      setNote('Full shift done', tw(t, 7.24, 0.5), '#E8B05C');
    } else if (t >= 14.30) {
      setNote('Then family', tw(t, 14.30, 0.4), '#62C79B');
    }
    setDock([
      { text: 'BRANCH DONE', tone: 'amber', op: pFiles }
    ]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1060" height="380" viewBox="0 0 1060 380" style="display:block;">
          <defs>
            <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#E8B05C" stop-opacity="${(0.32 * pLamp).toFixed(3)}"/>
              <stop offset="100%" stop-color="#E8B05C" stop-opacity="0"/>
            </linearGradient>
          </defs>

          <!-- Night window on left -->
          <g opacity="${pDesk.toFixed(3)}">
            <rect x="40" y="24" width="220" height="190" rx="14" fill="#101822" stroke="#3A4C5E" stroke-width="4"/>
            <line x1="150" y1="24" x2="150" y2="214" stroke="#3A4C5E" stroke-width="3"/>
            <line x1="40" y1="119" x2="260" y2="119" stroke="#3A4C5E" stroke-width="3"/>
            <!-- Crescent moon + stars -->
            <circle cx="96" cy="70" r="20" fill="#E8B05C" opacity="0.88"/>
            <circle cx="105" cy="64" r="18" fill="#101822"/>
            <circle cx="198" cy="56" r="3" fill="#F5F0E6" opacity="0.7"/>
            <circle cx="222" cy="88" r="2.5" fill="#F5F0E6" opacity="0.6"/>
            <circle cx="182" cy="96" r="2" fill="#F5F0E6" opacity="0.5"/>
          </g>

          <!-- Large 9:00 PM wall clock center-top -->
          <g transform="translate(460, 108)" opacity="${pDesk.toFixed(3)}">
            <circle cx="0" cy="0" r="76" fill="#18212A" stroke="#E8B05C" stroke-width="5"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pDesk)}"/>
            <circle cx="0" cy="0" r="64" fill="none" stroke="#2F3E4D" stroke-width="2"/>
            <!-- 12, 3, 6, 9 ticks -->
            <line x1="0" y1="-58" x2="0" y2="-46" stroke="#F5F0E6" stroke-width="4" stroke-linecap="round"/>
            <line x1="58" y1="0" x2="46" y2="0" stroke="#8D99A6" stroke-width="3" stroke-linecap="round"/>
            <line x1="0" y1="58" x2="0" y2="46" stroke="#8D99A6" stroke-width="3" stroke-linecap="round"/>
            <line x1="-58" y1="0" x2="-44" y2="0" stroke="#E8B05C" stroke-width="5" stroke-linecap="round"/>
            <!-- Hour hand pointing to 9 -->
            <line x1="0" y1="0" x2="-38" y2="0" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
            <!-- Minute hand sweeping to 12 -->
            <line x1="0" y1="0" x2="0" y2="-48" stroke="#F5F0E6" stroke-width="4" stroke-linecap="round"
              transform="rotate(${handDeg.toFixed(1)})"/>
            <circle cx="0" cy="0" r="6" fill="#E8B05C"/>
          </g>

          <!-- Warm desk lamp on right -->
          <g opacity="${pLamp.toFixed(3)}">
            <polygon points="845,108 660,310 990,310" fill="url(#lampGlow)"/>
            <path d="M930 310 L930 140 Q930 92 878 92 L855 92" fill="none" stroke="#8D99A6" stroke-width="7" stroke-linecap="round"/>
            <path d="M810 112 L882 112 L866 78 L826 78 Z" fill="#E8B05C" stroke="#F5F0E6" stroke-width="2.5"/>
            <rect x="895" y="302" width="70" height="12" rx="6" fill="#8D99A6"/>
          </g>

          <!-- Wooden branch desk surface -->
          <rect x="30" y="310" width="1000" height="22" rx="8" fill="#2A3642" stroke="#3F5162" stroke-width="2.5" opacity="${pDesk.toFixed(3)}"/>

          <!-- Stacked branch ledgers (slide aside on daily closing) -->
          <g transform="translate(${fileShift.toFixed(1)}, 0)" opacity="${pQueue.toFixed(3)}">
            <rect x="120" y="274" width="210" height="34" rx="6" fill="#233140" stroke="#8D99A6" stroke-width="2.5"/>
            <rect x="132" y="242" width="190" height="32" rx="6" fill="#293949" stroke="#E67A68" stroke-width="2.5"/>
            <rect x="148" y="212" width="166" height="30" rx="6" fill="#1F2D3B" stroke="#E8B05C" stroke-width="2.5"/>
          </g>

          <!-- Open study notebook glowing under the lamp -->
          <g transform="translate(0, ${bookY.toFixed(1)})" opacity="${pBook.toFixed(3)}">
            <path d="M620 264 Q710 248 755 266 Q800 248 890 264 L890 310 L620 310 Z"
              fill="#F5F0E6" stroke="#E8B05C" stroke-width="3.5"/>
            <line x1="755" y1="266" x2="755" y2="310" stroke="#8D99A6" stroke-width="2.5"/>
            <line x1="646" y1="280" x2="734" y2="280" stroke="#2F3E4D" stroke-width="3" stroke-linecap="round"/>
            <line x1="646" y1="294" x2="720" y2="294" stroke="#62C79B" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="776" y1="280" x2="864" y2="280" stroke="#2F3E4D" stroke-width="3" stroke-linecap="round"/>
            <line x1="776" y1="294" x2="848" y2="294" stroke="#E8B05C" stroke-width="3.5" stroke-linecap="round"/>
          </g>

          <!-- Clean 37px picture labels -->
          <text x="635" y="122" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6" opacity="${pDesk.toFixed(3)}">9:00 PM</text>
          <text x="635" y="172" font-family="DMSans" font-size="37" font-weight="700" fill="#62C79B" opacity="${pBook.toFixed(3)}">BFM STUDY</text>
        </svg>
      </div>
    `;
  } else if (t < 27.76) {
    // BOARD MODE (15.10–27.76s): Bank Financial Management -> Real grit -> Every minute respected
    const pTitle = tw(t, 15.16, 0.55);
    const pUL1   = tw(t, 16.40, 0.90);
    const pGrit  = tw(t, 19.65, 0.65);
    const pResp  = tw(t, 23.90, 0.70);
    const pLine  = tw(t, 24.40, 0.90);
    const sc = camScale(t, 15.10, 27.76, 1.035);

    const titleDim = 1 - 0.52 * pGrit;
    setNote('First promise', tw(t, 21.8, 0.5), '#E8B05C');
    setDock([{ text: 'CAIIB · BFM', tone: 'sage', op: pTitle }]);

    stage.innerHTML = `
      <div class="scene-col" style="gap:16px;transform:scale(${sc});">
        <div style="opacity:${(pTitle * titleDim).toFixed(3)}; transform:translateY(${(12*(1-pTitle)).toFixed(1)}px);text-align:center;">
          <div class="keyline c-ivory">Bank Financial Management</div>
          <div style="opacity:${(pUL1 * (1 - pGrit)).toFixed(3)};">${underlineSVG(pUL1, '#E8B05C', 460)}</div>
        </div>
        <div class="hand-big c-amber" style="opacity:${pGrit.toFixed(3)}; transform:translateY(${(14*(1-pGrit)).toFixed(1)}px);">
          Real grit.
        </div>
        <div class="hero" style="opacity:${pResp.toFixed(3)}; transform:translateY(${(18*(1-pResp)).toFixed(1)}px);">
          Every minute respected
        </div>
        <div style="opacity:${pLine.toFixed(3)};">
          ${underlineSVG(pLine, '#62C79B', 520)}
        </div>
      </div>
    `;
   } else {
    // BRAND MOMENT #1 (27.76–36.80s): N002a · Welcome to OfficerOS
    const pEmblem = tw(t, 27.96, 0.70);
    const pName   = tw(t, 28.55, 0.60);
    const pRule   = tw(t, 29.25, 0.75);
    const pTag    = tw(t, 33.45, 0.65);
    const pDock   = tw(t, 30.45, 0.55);
    const sc = camScale(t, 27.76, 36.80, 1.028);
    const emblemScale = (0.92 + 0.08 * pEmblem).toFixed(4);
    const ruleW = (340 * pRule).toFixed(1);

    setNote('Welcome', tw(t, 27.96, 0.50), '#E8B05C');
    setDock([{ text: 'JAIIB & CAIIB', tone: 'sage', op: pDock }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <div style="display:flex;align-items:center;justify-content:center;gap:42px;">
          <img src="./assets/officeros_mark.png" width="152" height="152" alt="OfficerOS"
            style="width:152px;height:152px;object-fit:contain;display:block;flex-shrink:0;opacity:${pEmblem.toFixed(3)};transform:scale(${emblemScale});"/>
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:14px;">
            <div style="font-family:var(--sans);font-size:76px;font-weight:800;line-height:1.0;color:#F5F0E6;letter-spacing:-0.01em;opacity:${pName.toFixed(3)};transform:translateY(${(12*(1-pName)).toFixed(1)}px);">
              OfficerOS
            </div>
            <div style="width:${ruleW}px;height:4px;background:#E8B05C;border-radius:2px;opacity:${pRule.toFixed(3)};"></div>
            <div style="font-family:var(--sans);font-size:34px;font-weight:500;line-height:1.15;color:#C8D3DE;opacity:${pTag.toFixed(3)};transform:translateY(${(10*(1-pTag)).toFixed(1)}px);">
              Plain English · Visual Classes
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
