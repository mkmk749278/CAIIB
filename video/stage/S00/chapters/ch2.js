// Chapter 2 (27.76–154.13s): N003–N012 · Coaching as a Business (Story <-> Board alternating)
window.S00.renderers[2] = function(t, stage) {
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = window.S00;

  if (t < 45.70) {
    // 27.76–45.70s STORY: Coaching as a Big Business funnel
    const p1 = tw(t, 27.97, 0.6);
    const p2 = tw(t, 28.40, 1.4);
    const p3 = tw(t, 36.31, 0.7);
    const p4 = tw(t, 43.20, 0.8);
    const sc = camScale(t, 27.76, 45.70, 1.03);
    const coinX = 480 + 180 * clamp((t - 36.31) / 6.5, 0, 1);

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

          <!-- Funnel arrow -->
          <g opacity="${p3.toFixed(3)}">
            <path d="M380 164 L540 164" fill="none" stroke="#E8B05C" stroke-width="8" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(p3)}"/>
            <polygon points="540,146 576,164 540,182" fill="#E8B05C"/>
          </g>

          <!-- Moving rupee token -->
          <g opacity="${p3.toFixed(3)}">
            <circle cx="${coinX.toFixed(1)}" cy="112" r="26" fill="#E67A68" stroke="#F5F0E6" stroke-width="3"/>
            <text x="${coinX.toFixed(1)}" y="124" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#12171C">₹</text>
          </g>

          <!-- Coaching Business Box (right) -->
          <g opacity="${p3.toFixed(3)}">
            <rect x="610" y="72" width="380" height="210" rx="22" fill="#1C252E" stroke="#E67A68" stroke-width="4"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(p3)}"/>
            <text x="800" y="156" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#F5F0E6">COACHING</text>
            <text x="800" y="218" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#E67A68" opacity="${p4.toFixed(3)}">BUSINESS</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 63.50) {
    // 45.70–63.50s STORY: Teaser -> Locked App -> ₹10,000–₹17,000 Paywall
    const pTeaser = tw(t, 48.45, 0.65);
    const pApp    = tw(t, 56.55, 0.70);
    const pPrice  = tw(t, 60.00, 0.75);
    const sc = camScale(t, 45.70, 63.50, 1.03);
    const dotX = 290 + 130 * clamp((t - 50.0) / 6.0, 0, 1);

    setNote('Familiar pattern', tw(t, 46.19, 0.5), '#E8B05C');
    setDock([{ text: 'PAYWALL', tone: 'coral', op: pPrice }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1080" height="370" viewBox="0 0 1080 370" style="display:block;">
          <!-- Step 1: YouTube Teaser Screen -->
          <g opacity="${pTeaser.toFixed(3)}">
            <rect x="20" y="66" width="270" height="190" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <polygon points="132,126 132,192 188,159" fill="#E8B05C"/>
            <text x="155" y="308" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6">FREE TEASER</text>
          </g>

          <!-- Arrow 1 + moving dot -->
          <g opacity="${pTeaser.toFixed(3)}">
            <line x1="305" y1="160" x2="395" y2="160" stroke="#8D99A6" stroke-width="5" stroke-dasharray="10 8"/>
            <circle cx="${dotX.toFixed(1)}" cy="160" r="10" fill="#E8B05C"/>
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
  } else if (t < 87.75) {
    // 63.50–87.75s STORY: 400+ Video Wall -> Half Chat/Pitches -> "Enough to pass?"
    const pWall  = tw(t, 66.80, 0.7);
    const p400   = tw(t, 73.95, 0.7);
    const pHalf  = tw(t, 78.00, 0.8);
    const pAsk   = tw(t, 85.40, 0.6);
    const sc = camScale(t, 63.50, 87.75, 1.03);

    if (t < 83.20) {
      setNote('Mostly volume', pWall, '#E8B05C');
      setDock([
        { text: 'HALF CHATTER', tone: 'coral', op: pHalf }
      ]);
      // Build 5x4 grid of video tiles; right half dims/tints coral on pHalf
      let tiles = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          const tp = tw(t, 66.80 + idx * 0.14, 0.35);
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
      setNote('One simple question', tw(t, 85.0, 0.4), '#E8B05C');
      stage.innerHTML = `
        <div class="scene-col" style="transform:scale(${sc});">
          <div class="keyline c-slate">Volume ≠ Value</div>
          <div class="hero c-amber" style="opacity:${pAsk.toFixed(3)};">Enough to pass?</div>
        </div>
      `;
    }
  } else if (t < 103.00) {
    // 87.75–103.00s BOARD: 3 Hard Parts revealed one at a time (previous dimmed 50%)
    const p1 = tw(t, 96.10, 0.55);
    const p2 = tw(t, 98.60, 0.55);
    const p3 = tw(t, 100.85, 0.55);
    const sc = camScale(t, 87.75, 103.00, 1.03);

    const activeIdx = t >= 100.85 ? 3 : t >= 98.60 ? 2 : t >= 96.10 ? 1 : 0;
    setNote('Missing', tw(t, 93.0, 0.5), '#E67A68');

    if (activeIdx === 0) {
      const pIntro = tw(t, 87.96, 0.6);
      stage.innerHTML = `
        <div class="scene-col" style="transform:scale(${sc});">
          <div class="hero c-coral" style="opacity:${pIntro.toFixed(3)};">Still fall short</div>
          ${underlineSVG(tw(t, 90.0, 0.9), '#E67A68', 460)}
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
  } else if (t < 122.50) {
    // 103.00–122.50s STORY: Crowded Slide struck in coral -> 5-Mark Case + No-Option Numerical
    const pSlide = tw(t, 103.17, 0.65);
    const pStrike = tw(t, 112.50, 0.65);
    const pCase  = tw(t, 114.60, 0.65);
    const pNoOpt = tw(t, 117.95, 0.65);
    const sc = camScale(t, 103.00, 122.50, 1.03);

    setNote(t < 114.5 ? 'Busy ≠ Ready' : 'Real exam', tw(t, 105.5, 0.5), t < 114.5 ? '#E67A68' : '#E8B05C');
    setDock([
      { text: 'NO OPTIONS', tone: 'coral', op: pNoOpt }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <!-- Left: Crowded slide SVG struck in coral -->
        <svg width="460" height="340" viewBox="0 0 460 340" style="display:block;flex:none;" opacity="${(pSlide * (1 - 0.45 * pCase)).toFixed(3)}">
          <rect x="20" y="24" width="420" height="270" rx="16" fill="#1C252E" stroke="#3C4F63" stroke-width="3"/>
          <rect x="46" y="54" width="220" height="16" rx="4" fill="#526577"/>
          <rect x="46" y="88" width="350" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="112" width="330" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="136" width="360" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="160" width="310" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="184" width="355" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="208" width="290" height="10" rx="4" fill="#3B4B5C"/>
          <rect x="46" y="232" width="340" height="10" rx="4" fill="#3B4B5C"/>
          <text x="230" y="330" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#8D99A6">CROWDED SLIDE</text>
          ${pStrike > 0 ? `
            <path d="M36 44 L424 276" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pStrike)}"/>
            <path d="M424 44 L36 276" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pStrike)}"/>
          ` : ''}
        </svg>

        <!-- Right: Real Exam Hall Screen -->
        <svg width="560" height="340" viewBox="0 0 560 340" style="display:block;flex:none;" opacity="${pCase.toFixed(3)}">
          <rect x="16" y="20" width="528" height="296" rx="20" fill="#18212A" stroke="#E8B05C" stroke-width="4"/>
          <text x="280" y="96" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#E8B05C">5-MARK CASE</text>
          <g opacity="${pNoOpt.toFixed(3)}">
            <rect x="76" y="148" width="408" height="84" rx="14" fill="#12171C" stroke="#E67A68" stroke-width="3.5" stroke-dasharray="10 8"/>
            <text x="280" y="204" text-anchor="middle" font-family="DMSans" font-size="38" font-weight="700" fill="#E67A68">EXACT NUMBER</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 130.80) {
    // 122.50–130.80s BOARD TRAP: Outdated RBI Rule struck in coral
    const pOld = tw(t, 122.62, 0.55);
    const pStr = tw(t, 124.42, 0.65);
    const pCost = tw(t, 129.40, 0.55);
    const sc = camScale(t, 122.50, 130.80, 1.03);

    setNote('Recycled videos', pOld, '#E67A68');
    setDock([{ text: 'OUTDATED FIGURE', tone: 'coral', op: pStr }]);

    stage.innerHTML = `
      <div class="scene-col" style="transform:scale(${sc});">
        <div class="strike-wrap" style="opacity:${pOld.toFixed(3)};">
          <span class="hero c-slate">OLD RBI RULE</span>
          ${strikeSVG(pStr)}
        </div>
        <div class="keyline c-coral" style="opacity:${pCost.toFixed(3)};">Costs a mark</div>
      </div>
    `;
  } else if (t < 144.15) {
    // 130.80–144.15s STORY: 9 PM Hinglish Translation Loop
    const p1 = tw(t, 132.50, 0.65);
    const p2 = tw(t, 138.60, 0.65);
    const p3 = tw(t, 140.05, 0.65);
    const sc = camScale(t, 130.80, 144.15, 1.03);
    const rot = ((t - 130.8) * 28) % 360;

    setNote('At nine at night', p3, '#E67A68');
    setDock([{ text: 'EXTRA FATIGUE', tone: 'coral', op: p3 }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1040" height="350" viewBox="0 0 1040 350" style="display:block;">
          <!-- Left: Hinglish bubble -->
          <g opacity="${p1.toFixed(3)}">
            <rect x="40" y="96" width="300" height="130" rx="22" fill="#1C252E" stroke="#8D99A6" stroke-width="3.5"/>
            <text x="190" y="174" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="700" fill="#F5F0E6">HINGLISH</text>
          </g>

          <!-- Center: Looping translation arrows -->
          <g transform="translate(520, 162)" opacity="${p3.toFixed(3)}">
            <circle cx="0" cy="0" r="78" fill="none" stroke="#E67A68" stroke-width="6" stroke-dasharray="16 12"
              transform="rotate(${rot.toFixed(1)})"/>
            <text x="0" y="14" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="800" fill="#E67A68">LOOP</text>
          </g>

          <!-- Right: English exam mind -->
          <g opacity="${p2.toFixed(3)}">
            <rect x="700" y="96" width="300" height="130" rx="22" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="850" y="174" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="700" fill="#62C79B">ENGLISH</text>
          </g>
        </svg>
      </div>
    `;
  } else {
    // 144.15–154.13s BOARD: 10-Hour Marathon (struck) vs Clear Understanding
    const p1 = tw(t, 148.90, 0.6);
    const pStr = tw(t, 150.40, 0.55);
    const p2 = tw(t, 150.90, 0.65);
    const sc = camScale(t, 144.15, 154.13, 1.03);

    setNote('Fair question', tw(t, 144.9, 0.4), '#E8B05C');

    stage.innerHTML = `
      <div class="scene-col" style="gap:28px;transform:scale(${sc});">
        <div class="strike-wrap" style="opacity:${(p1 * (1 - 0.35 * p2)).toFixed(3)};">
          <span class="keyline c-slate">10-hour marathon</span>
          ${strikeSVG(pStr)}
        </div>
        <div class="hero c-sage" style="opacity:${p2.toFixed(3)};">Clear understanding</div>
        <div style="opacity:${p2.toFixed(3)};">${underlineSVG(p2, '#62C79B', 500)}</div>
      </div>
    `;
  }
};
