// Chapter 2 (27.76–154.13s): N003–N012 · Coaching as a Business (Story <-> Board alternating)
window.S00.renderers[2] = function(t, stage) {
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = window.S00;

  if (t < 54.74) {
    // 27.76–45.70s STORY: Coaching as a Big Business funnel
    const p1 = tw(t, 37.01, 0.6);
    const p2 = tw(t, 37.44, 1.2);
    const pPrep = tw(t, 40.64, 0.65);
    const p3 = tw(t, 43.04, 0.80);
    const pCoin = tw(t, 45.35, 0.55);
    const p4 = tw(t, 50.09, 0.75);
    const sc = camScale(t, 36.80, 54.74, 1.03);
    // Coin travels cleanly above arrow without overlapping box border at x=610
    const coinX = 395 + 160 * clamp((t - 45.35) / 5.5, 0, 1);

    setNote('Let us be honest', p1, '#8D99A6');
    setDock([{ text: 'BIG BUSINESS', tone: 'coral', op: p3 }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1040" height="370" viewBox="0 0 1040 370" style="display:block;">
          <!-- Crowd of officers (left) -->
          <g opacity="${p2.toFixed(3)}">
            <circle cx="130" cy="128" r="26" fill="#62C79B"/>
            <path d="M88 212 C88 168 172 168 172 212 Z" fill="#62C79B"/>
            <circle cx="215" cy="116" r="28" fill="#E8B05C"/>
            <path d="M170 212 C170 162 260 162 260 212 Z" fill="#E8B05C"/>
            <circle cx="300" cy="128" r="26" fill="#8D99A6"/>
            <path d="M258 212 C258 168 342 168 342 212 Z" fill="#8D99A6"/>
            <text x="215" y="268" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6">OFFICERS</text>
          </g>

          <!-- CAIIB prep goal badge at 31.6s -->
          <g opacity="${(pPrep * (1 - 0.35 * p4)).toFixed(3)}">
            <rect x="400" y="218" width="150" height="58" rx="14" fill="#1C252E" stroke="#E8B05C" stroke-width="3"/>
            <text x="475" y="259" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#E8B05C">CAIIB</text>
          </g>

          <!-- Funnel arrow -->
          <g opacity="${p3.toFixed(3)}">
            <path d="M380 164 L540 164" fill="none" stroke="#E8B05C" stroke-width="8" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(p3)}"/>
            <polygon points="540,146 576,164 540,182" fill="#E8B05C"/>
          </g>

          <!-- Moving rupee token (cleanly inside arrow corridor, stops before x=610) -->
          <g opacity="${pCoin.toFixed(3)}">
            <circle cx="${coinX.toFixed(1)}" cy="108" r="26" fill="#E67A68" stroke="#F5F0E6" stroke-width="3"/>
            <text x="${coinX.toFixed(1)}" y="120" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#12171C">₹</text>
          </g>

          <!-- Coaching Business Box (right) -->
          <g opacity="${p3.toFixed(3)}">
            <rect x="610" y="72" width="380" height="210" rx="22" fill="${p4 > 0.5 ? 'rgba(230,122,104,0.14)' : '#1C252E'}" stroke="#E67A68" stroke-width="4"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(p3)}"/>
            <text x="800" y="156" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#F5F0E6">COACHING</text>
            <text x="800" y="218" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#E67A68" opacity="${p4.toFixed(3)}">BUSINESS</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 72.54) {
    // 45.70–63.50s STORY: Teaser -> Join Batch -> Locked App -> ₹10,000–₹17,000 Paywall
    const pFrame  = tw(t, 54.93, 0.60);
    const pTeaser = tw(t, 57.49, 0.65);
    const pJoin   = tw(t, 60.84, 0.60);
    const pApp    = tw(t, 65.59, 0.70);
    const pPrice  = tw(t, 69.04, 0.75);
    const sc = camScale(t, 54.74, 72.54, 1.03);
    const dotX = 290 + 110 * clamp((t - 59.04) / 6.0, 0, 1);

    setNote('Familiar pattern', tw(t, 55.23, 0.5), '#E8B05C');
    setDock([{ text: 'PAYWALL', tone: 'coral', op: pPrice }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1080" height="370" viewBox="0 0 1080 370" style="display:block;">
          <!-- Step 1: YouTube Teaser Screen (frame draws at 45.89s, full amber screen + play circle at 48.45s) -->
          <g opacity="${pFrame.toFixed(3)}">
            <rect x="20" y="66" width="270" height="190" rx="18" fill="${pTeaser > 0.15 ? 'rgba(232,176,92,0.20)' : '#1C252E'}" stroke="#E8B05C" stroke-width="4"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pFrame)}"/>
            <circle cx="155" cy="154" r="46" fill="rgba(232,176,92,0.22)" stroke="#E8B05C" stroke-width="4" opacity="${Math.max(0.55 * pFrame, pTeaser).toFixed(3)}"/>
            <polygon points="140,128 140,180 184,154" fill="#E8B05C" opacity="${Math.max(0.55 * pFrame, pTeaser).toFixed(3)}"/>
            <rect x="44" y="224" width="${(222 * pTeaser).toFixed(1)}" height="12" rx="6" fill="#E8B05C" opacity="${pTeaser.toFixed(3)}"/>
            <text x="155" y="308" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6" opacity="${pTeaser.toFixed(3)}">FREE TEASER</text>
          </g>

          <!-- Arrow 1 + Join Batch pitch at 51.8s -->
          <g opacity="${pTeaser.toFixed(3)}">
            <line x1="305" y1="160" x2="395" y2="160" stroke="#8D99A6" stroke-width="5" stroke-dasharray="10 8"/>
            <circle cx="${dotX.toFixed(1)}" cy="160" r="10" fill="#E8B05C"/>
          </g>
          <g opacity="${pJoin.toFixed(3)}">
            <rect x="296" y="66" width="118" height="68" rx="14" fill="rgba(232,176,92,0.28)" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="355" y="112" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#E8B05C">JOIN</text>
          </g>

          <!-- Step 2: Locked Separate App Phone -->
          <g opacity="${pApp.toFixed(3)}">
            <rect x="420" y="34" width="210" height="250" rx="26" fill="#18212A" stroke="#E67A68" stroke-width="4"/>
            <rect x="492" y="138" width="66" height="54" rx="10" fill="#E67A68"/>
            <path d="M505 138 L505 114 A20 20 0 0 1 545 114 L545 138" fill="none" stroke="#F5F0E6" stroke-width="7"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pApp)}"/>
            <text x="525" y="332" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#E67A68">LOCKED APP</text>
          </g>

          <!-- Arrow 2 -->
          <g opacity="${pPrice.toFixed(3)}">
            <line x1="646" y1="160" x2="720" y2="160" stroke="#E67A68" stroke-width="6"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pPrice)}"/>
            <polygon points="718,146 744,160 718,174" fill="#E67A68"/>
          </g>

          <!-- Step 3: Price Wall -->
          <g opacity="${pPrice.toFixed(3)}">
            <rect x="756" y="66" width="304" height="190" rx="18" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="4"/>
            <text x="908" y="140" text-anchor="middle" font-family="DMSans" font-size="46" font-weight="800" fill="#F5F0E6">₹10,000–</text>
            <text x="908" y="218" text-anchor="middle" font-family="DMSans" font-size="46" font-weight="800" fill="#E67A68">₹17,000</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 75.54) {
    // 63.50–66.50s BOARD: "And what do you get for that money?" (fixes 1:03.5 empty_board & 1:03.7 sync)
    const pQ = tw(t, 72.73, 0.50);
    const pUL = tw(t, 73.44, 0.80);
    const sc = camScale(t, 72.54, 75.54, 1.03);
    setNote('What you get', pQ, '#E8B05C');
    stage.innerHTML = `
      <div class="scene-col" style="gap:20px;transform:scale(${sc});">
        <div class="hero c-amber" style="opacity:${pQ.toFixed(3)};">For that money?</div>
        <div style="opacity:${pUL.toFixed(3)};">${underlineSVG(pUL, '#E8B05C', 440)}</div>
      </div>
    `;
  } else if (t < 96.79) {
    // 66.50–87.75s STORY: 400+ Video Wall -> Half Chat/Pitches -> "Enough to pass?"
    const pWall  = tw(t, 75.64, 0.65);
    const p400   = tw(t, 82.99, 0.7);
    const pHalf  = tw(t, 87.04, 0.8);
    const pAsk   = tw(t, 94.44, 0.6);
    const sc = camScale(t, 75.54, 96.79, 1.03);

    if (t < 92.24) {
      setNote('Mostly volume', pWall, '#E8B05C');
      setDock([
        { text: 'HALF CHATTER', tone: 'coral', op: pHalf }
      ]);
      // Build 6x4 grid of video tiles; right half dims/tints coral on pHalf
      let tiles = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          const tp = tw(t, 75.64 + idx * 0.14, 0.35);
          const isNoise = c >= 3;
          const fill = (isNoise && pHalf > 0.2) ? '#3A2829' : '#23303D';
          const stroke = (isNoise && pHalf > 0.2) ? '#E67A68' : '#3C4F63';
          tiles += `<rect x="${40 + c * 102}" y="${40 + r * 74}" width="88" height="60" rx="8"
            fill="${fill}" stroke="${stroke}" stroke-width="2.5" opacity="${tp.toFixed(3)}"/>`;
        }
      }
      stage.innerHTML = `
        <div class="scene-split" style="transform:scale(${sc});">
          <svg width="680" height="360" viewBox="0 0 680 360" style="display:block;flex:none;">
            ${tiles}
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:18px;">
            <div class="hero-xl c-coral" style="opacity:${p400.toFixed(3)};">400+</div>
            <div class="keyline" style="opacity:${p400.toFixed(3)};">BFM videos</div>
            <div class="label c-slate" style="opacity:${pHalf.toFixed(3)};">50% chatter</div>
          </div>
        </div>
      `;
    } else {
      // 83.20–87.75s BOARD: Volume looks like value -> Enough to pass?
      setNote('One simple question', tw(t, 94.04, 0.4), '#E8B05C');
      stage.innerHTML = `
        <div class="scene-col" style="transform:scale(${sc});">
          <div class="keyline c-slate">Volume ≠ Value</div>
          <div class="hero c-amber" style="opacity:${pAsk.toFixed(3)};">Enough to pass?</div>
        </div>
      `;
    }
  } else if (t < 112.04) {
    // 87.75–103.00s BOARD: Still fall short -> Hard part skipped -> 3 Hard Parts one at a time
    const p1 = tw(t, 105.14, 0.55);
    const p2 = tw(t, 107.64, 0.55);
    const p3 = tw(t, 109.89, 0.55);
    const sc = camScale(t, 96.79, 112.04, 1.03);

    const activeIdx = t >= 109.89 ? 3 : t >= 107.64 ? 2 : t >= 105.14 ? 1 : 0;
    setNote('Missing', tw(t, 101.24, 0.5), '#E67A68');

    if (activeIdx === 0) {
      const pIntro = tw(t, 97.00, 0.6);
      const pHard  = tw(t, 101.24, 0.6);
      stage.innerHTML = `
        <div class="scene-col" style="gap:20px;transform:scale(${sc});">
          <div class="hero c-coral" style="opacity:${(pIntro * (1 - 0.35 * pHard)).toFixed(3)};">Still fall short</div>
          ${underlineSVG(tw(t, 98.84, 0.85), '#E67A68', 460)}
          <div class="keyline c-ivory" style="opacity:${pHard.toFixed(3)};">Hard part skipped</div>
        </div>
      `;
    } else {
      const row = (num, text, p, idx) => {
        const dim = activeIdx > idx ? 0.48 : 1;
        const hi = activeIdx === idx ? 'hi-amber' : '';
        return `<div class="card-box ${hi}" style="width:760px;opacity:${(p * dim).toFixed(3)};display:flex;align-items:center;gap:22px;">
          <span class="keyline c-amber">${num}</span>
          <span class="keyline">${text}</span>
        </div>`;
      };
      stage.innerHTML = `
        <div class="scene-col" style="gap:16px;transform:scale(${sc});">
          ${row('1.', 'Formula logic', p1, 1)}
          ${row('2.', 'RBI rule', p2, 2)}
          ${row('3.', 'IIBF twists', p3, 3)}
        </div>
      `;
    }
  } else if (t < 131.54) {
    // 103.00–122.50s STORY: Crowded Slide + 200 MCQs struck -> Separate 5-Mark Case + Exact Number cards
    const pSlide  = tw(t, 112.21, 0.65);
    const pMcq    = tw(t, 116.84, 0.55);
    const pStrike = tw(t, 121.54, 0.65);
    const pCase   = tw(t, 123.64, 0.65);
    const pNoOpt  = tw(t, 126.99, 0.65);
    const sc = camScale(t, 112.04, 131.54, 1.03);
    // Highlight bullet row sweeping down as teacher reads bullets
    const activeRow = Math.floor(clamp((t - 112.84) / 0.75, 0, 6));

    setNote(t < 123.54 ? 'Busy ≠ Ready' : 'Real exam', tw(t, 114.54, 0.5), t < 123.54 ? '#E67A68' : '#E8B05C');
    setDock([
      { text: 'NO OPTIONS', tone: 'coral', op: pNoOpt }
    ]);

    const widths = [350, 330, 360, 310, 355, 290, 340];
    let bars = '';
    for (let i = 0; i < widths.length; i++) {
      const col = (i === activeRow && t < 121.54) ? '#E8B05C' : '#3B4B5C';
      bars += `<rect x="46" y="${88 + i * 24}" width="${widths[i]}" height="10" rx="4" fill="${col}"/>`;
    }

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <!-- Left: Crowded slide SVG + 200 MCQs badge struck in coral -->
        <svg width="460" height="340" viewBox="0 0 460 340" style="display:block;flex:none;" opacity="${(pSlide * (1 - 0.45 * pCase)).toFixed(3)}">
          <rect x="20" y="24" width="420" height="270" rx="16" fill="#1C252E" stroke="#3C4F63" stroke-width="3"/>
          <rect x="46" y="54" width="220" height="16" rx="4" fill="#526577"/>
          ${bars}
          <g opacity="${pMcq.toFixed(3)}">
            <rect x="196" y="192" width="218" height="68" rx="14" fill="rgba(232,176,92,0.22)" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="305" y="238" text-anchor="middle" font-family="DMSans" font-size="36" font-weight="800" fill="#E8B05C">200 MCQs</text>
          </g>
          <text x="230" y="330" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#8D99A6">CROWDED SLIDE</text>
          ${pStrike > 0 ? `
            <path d="M36 44 L424 276" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pStrike)}"/>
            <path d="M424 44 L36 276" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pStrike)}"/>
          ` : ''}
        </svg>

        <!-- Right: Two separate tight cards (fixes 1:55.5 empty_box) -->
        <svg width="560" height="340" viewBox="0 0 560 340" style="display:block;flex:none;">
          <g opacity="${pCase.toFixed(3)}">
            <rect x="24" y="36" width="512" height="120" rx="20" fill="#18212A" stroke="#E8B05C" stroke-width="4"/>
            <text x="280" y="112" text-anchor="middle" font-family="DMSans" font-size="46" font-weight="800" fill="#E8B05C">5-MARK CASE</text>
          </g>
          <g opacity="${pNoOpt.toFixed(3)}">
            <rect x="24" y="184" width="512" height="120" rx="20" fill="#12171C" stroke="#E67A68" stroke-width="4" stroke-dasharray="12 8"/>
            <text x="280" y="258" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#E67A68">EXACT NUMBER</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 139.84) {
    // 122.50–130.80s BOARD TRAP: Outdated RBI Rule struck in coral
    const pOld  = tw(t, 131.66, 0.55);
    const pStr  = tw(t, 133.46, 0.65);
    const pRec  = tw(t, 135.44, 0.55);
    const pCost = tw(t, 138.44, 0.55);
    const sc = camScale(t, 131.54, 139.84, 1.03);

    setNote('Recycled videos', pOld, '#E67A68');
    setDock([{ text: 'OUTDATED FIGURE', tone: 'coral', op: pStr }]);

    stage.innerHTML = `
      <div class="scene-col" style="gap:20px;transform:scale(${sc});">
        <div class="strike-wrap" style="opacity:${pOld.toFixed(3)};">
          <span class="hero c-slate">OLD RBI RULE</span>
          ${strikeSVG(pStr)}
        </div>
        <div class="label c-amber" style="opacity:${(pRec * (1 - 0.45 * pCost)).toFixed(3)};">Sold again &amp; again</div>
        <div class="keyline c-coral" style="opacity:${pCost.toFixed(3)};">Costs a mark</div>
      </div>
    `;
  } else if (t < 153.19) {
    // 130.80–144.15s STORY: 9 PM Hinglish -> English Mental Translation
    const p1 = tw(t, 141.54, 0.65);
    const p2 = tw(t, 144.24, 0.65);
    const pArr = tw(t, 147.64, 0.60);
    const p3 = tw(t, 149.09, 0.65);
    const sc = camScale(t, 139.84, 153.19, 1.03);

    setNote('At nine at night', p3, '#E67A68');
    setDock([{ text: 'EXTRA FATIGUE', tone: 'coral', op: p3 }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1040" height="350" viewBox="0 0 1040 350" style="display:block;">
          <!-- Left: Hinglish bubble -->
          <g opacity="${p1.toFixed(3)}">
            <rect x="30" y="96" width="290" height="130" rx="22" fill="#1C252E" stroke="#8D99A6" stroke-width="3.5"/>
            <text x="175" y="174" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="700" fill="#F5F0E6">HINGLISH</text>
          </g>

          <!-- Connecting dashed arrows at 138.6s -->
          <g opacity="${pArr.toFixed(3)}">
            <line x1="330" y1="162" x2="395" y2="162" stroke="#E67A68" stroke-width="5" stroke-dasharray="10 8"/>
            <line x1="645" y1="162" x2="710" y2="162" stroke="#E67A68" stroke-width="5" stroke-dasharray="10 8"/>
          </g>

          <!-- Center: TRANSLATE pill (clearer than LOOP, fits 32px cleanly) -->
          <g opacity="${p3.toFixed(3)}">
            <rect x="400" y="112" width="240" height="100" rx="50" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="5" stroke-dasharray="14 10"/>
            <text x="520" y="174" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#E67A68">TRANSLATE</text>
          </g>

          <!-- Right: English exam mind (appears on "work in English" at 135.2s) -->
          <g opacity="${p2.toFixed(3)}">
            <rect x="720" y="96" width="290" height="130" rx="22" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="865" y="174" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="700" fill="#62C79B">ENGLISH</text>
          </g>
        </svg>
      </div>
    `;
  } else {
    // 144.15–154.13s BOARD: After a tiring day? -> 10-Hour Marathon (struck) -> Clear Understanding
    const pFair = tw(t, 153.31, 0.55);
    const p1    = tw(t, 157.94, 0.60);
    const pStr  = tw(t, 159.44, 0.55);
    const p2    = tw(t, 159.94, 0.65);
    const sc = camScale(t, 153.19, 163.17, 1.03);

    setNote('Fair question', tw(t, 153.44, 0.4), '#E8B05C');

    stage.innerHTML = `
      <div class="scene-col" style="gap:16px;transform:scale(${sc});">
        <div class="keyline c-amber" style="opacity:${(pFair * (1 - 0.55 * p1)).toFixed(3)};">After a tiring day?</div>
        <div class="card-box hi-coral" style="width:720px;text-align:center;background:rgba(230,122,104,0.16);opacity:${(p1 * (1 - 0.45 * p2)).toFixed(3)};">
          <div class="strike-wrap">
            <span class="keyline c-coral">10-hour marathon</span>
            ${strikeSVG(pStr)}
          </div>
        </div>
        <div class="card-box hi-sage" style="width:860px;text-align:center;white-space:nowrap;background:rgba(98,199,155,0.18);opacity:${p2.toFixed(3)};">
          <span class="hero c-sage">Clear understanding</span>
        </div>
      </div>
    `;
  }
};
