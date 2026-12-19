// CH 1 (0.00 – 365.25s): Opening Counter Story + Chapter 1 (FEMA & 3 Pockets)
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = A;

  A.renderers[1] = function(t, stage) {
    // Scene 1A (0.00 – 17.50s): Story SVG — 11:00 AM Branch Counter + OfficerOS small mark
    if (t < 17.50) {
      const p0 = tw(t, 0.0, 0.5);
      const pRec = tw(t, 5.66, 0.45);
      const pBrd = tw(t, 8.92, 0.45);
      const pQ = tw(t, 12.40, 0.45);
      const sc = camScale(t, 0.0, 17.50, 1.032);
      setNote(t >= 12.40 ? 'Who changed it?' : '11:00 AM · Branch', p0, '#E8B05C');
      setDock(t >= 8.92 ? [{ text: '₹85.20 → ₹85.65', tone: 'amber', op: pBrd }] : []);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        <svg width="620" height="390" viewBox="0 0 620 390" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <!-- Branch counter desk -->
          <rect x="24" y="258" width="572" height="106" rx="16" fill="#1C252E" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="24" y1="286" x2="596" y2="286" stroke="#E8B05C" stroke-width="3" opacity="0.65"/>
          <!-- Rate board on wall -->
          <rect x="330" y="24" width="256" height="156" rx="14" fill="#171F27" stroke="#E8B05C" stroke-width="3"/>
          <text x="458" y="66" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">USD / INR</text>
          <text x="458" y="138" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="54" font-weight="800" opacity="${Math.max(0.35, pBrd).toFixed(3)}">₹85.65</text>
          <!-- Customer silhouette -->
          <circle cx="150" cy="112" r="42" fill="#232F3B" stroke="#F5F0E6" stroke-width="3"/>
          <path d="M84 256 C84 186 216 186 216 256" fill="#232F3B" stroke="#F5F0E6" stroke-width="3"/>
          <!-- Yesterday's receipt held up -->
          <g transform="translate(206, 128)" opacity="${Math.max(0.25, pRec).toFixed(3)}">
            <rect x="0" y="0" width="112" height="118" rx="10" fill="#232F3B" stroke="#62C79B" stroke-width="3"/>
            <text x="56" y="46" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">YEST</text>
            <text x="56" y="94" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="800">85.20</text>
          </g>
          <text x="310" y="336" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="700">FOREX COUNTER</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:flex-start;">
          <div style="display:flex;align-items:center;gap:14px;opacity:${p0.toFixed(3)}">
            <img src="./assets/officeros_mark.png" alt="" style="height:48px;width:auto;display:block;" />
            <span class="tag32 c-amber">OfficerOS · A00</span>
          </div>
          <div class="keyline" style="text-align:left;opacity:${p0.toFixed(3)}">Yesterday: <span class="c-sage">₹85.20</span></div>
          <div class="keyline" style="text-align:left;opacity:${Math.max(0.25, pBrd).toFixed(3)}">Today: <span class="c-amber">₹85.65</span></div>
          ${pQ > 0.05 ? `<div class="card-box hi-amber" style="opacity:${pQ.toFixed(3)}">
            <div class="keyline c-amber" style="text-align:left;">Who changed it — RBI?</div>
          </div>` : ''}
        </div>
      </div>`;
      return;
    }

    // Scene 1B (17.50 – 49.20s): Opening Title Card + Exam Cut-off 31 Dec 2026
    if (t < 49.20) {
      const pTitle = tw(t, 17.50, 0.5);
      const pGoal = tw(t, 24.28, 0.45);
      const pCut = tw(t, 42.50, 0.45);
      const sc = camScale(t, 17.50, 49.20, 1.03);
      setNote(t >= 32.76 ? 'Asked in exam' : 'Module A · Class 1', pTitle, '#E8B05C');
      setDock(t >= 32.76 ? [
        { text: 'ASKED IN EXAM', tone: 'amber', op: tw(t, 32.76, 0.4) },
        ...(t >= 44.94 ? [{ text: 'Cut-off: 31 Dec 2026', tone: 'sage', op: tw(t, 44.94, 0.4) }] : [])
      ] : []);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div style="display:flex;align-items:center;gap:18px;opacity:${pTitle.toFixed(3)}">
          <img src="./assets/officeros_mark.png" alt="" style="height:56px;width:auto;display:block;" />
          <div class="label c-amber">OfficerOS · BFM Module A</div>
        </div>
        <div class="hero" style="opacity:${pTitle.toFixed(3)}">The Market Behind the Counter</div>
        ${underlineSVG(tw(t, 18.2, 0.7), '#E8B05C', 520)}
        ${t >= 24.28 ? `<div class="card-box hi-sage" style="opacity:${pGoal.toFixed(3)};margin-top:6px;">
          <div class="keyline c-ivory">${t >= 42.50 ? 'Rules in force: <span class="c-sage">31 Dec 2026</span>' : 'Rate setting + exact settlement day'}</div>
        </div>` : ''}
      </div>`;
      return;
    }

    // Scene 1C (49.20 – 73.22s): Ground Rule — Notebook & Pen Story SVG (Hold H02 70.95-72.95)
    if (t < 73.22) {
      const p0 = tw(t, 49.46, 0.45);
      const pAsk = tw(t, 58.56, 0.45);
      const pNb = tw(t, 64.00, 0.45);
      const sc = camScale(t, 49.20, 73.22, 1.03);
      setNote('Class, not a movie', p0, '#E8B05C');
      setDock([{ text: 'Answer out loud', tone: 'sage', op: pAsk }]);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        <svg width="480" height="360" viewBox="0 0 480 360" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <!-- Open Notebook -->
          <rect x="44" y="46" width="320" height="270" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
          <line x1="94" y1="46" x2="94" y2="316" stroke="#E67A68" stroke-width="2.5" opacity="0.6"/>
          <line x1="116" y1="116" x2="332" y2="116" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="116" y1="176" x2="332" y2="176" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="116" y1="236" x2="290" y2="236" stroke="#2F3E4D" stroke-width="3"/>
          <text x="122" y="106" fill="#F5F0E6" font-family="Caveat" font-size="54" font-weight="700">A00 Notes</text>
          <!-- Pen -->
          <g transform="translate(${(392 - 22 * pNb).toFixed(1)}, 96) rotate(24)">
            <rect x="0" y="0" width="24" height="190" rx="8" fill="#62C79B"/>
            <polygon points="0,190 24,190 12,222" fill="#E8B05C"/>
          </g>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:22px;">
          <div class="hero" style="text-align:left;opacity:${p0.toFixed(3)}">A Class,<br/><span class="c-amber">Not a Movie</span></div>
          <div class="keyline c-sage" style="text-align:left;opacity:${Math.max(0.3, pAsk).toFixed(3)}">Stop · Answer · Check</div>
          <div class="label c-slate" style="opacity:${Math.max(0.25, pNb).toFixed(3)}">Keep a notebook near you</div>
        </div>
      </div>`;
      return;
    }

    // Scene 1D (73.22 – 118.88s): College Fees Deal + Two Officers Debate (Hold H03 114.66-118.66)
    if (t < 118.88) {
      const p0 = tw(t, 73.22, 0.45);
      const pDeb = tw(t, 94.72, 0.45);
      const pO1 = tw(t, 100.64, 0.45);
      const pO2 = tw(t, 106.76, 0.45);
      const sc = camScale(t, 73.22, 118.88, 1.03);

      if (t < 94.72) {
        setNote('Rupees → Dollars', p0, '#62C79B');
        setDock([{ text: 'Foreign Exchange', tone: 'sage', op: tw(t, 83.22, 0.4) }]);
        const flow = clamp((t - 76.0) / 8.0, 0, 1);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <svg width="960" height="280" viewBox="0 0 960 280" style="opacity:${p0.toFixed(3)}">
            <rect x="30" y="60" width="260" height="160" rx="18" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="160" y="130" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="44" font-weight="800">₹ INR</text>
            <text x="160" y="182" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">Customer</text>
            <path d="M310 140 L650 140" stroke="#E8B05C" stroke-width="6" stroke-dasharray="14 10"/>
            <circle cx="${(330 + 300 * flow).toFixed(1)}" cy="140" r="18" fill="#E8B05C"/>
            <rect x="670" y="60" width="260" height="160" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="800" y="130" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="44" font-weight="800">$ USD</text>
            <text x="800" y="182" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">College Fees</text>
          </svg>
          <div class="keyline" style="opacity:${p0.toFixed(3)}">What sits behind this simple deal?</div>
        </div>`;
      } else {
        setNote('Which side do you back?', pDeb, '#E8B05C');
        setDock([{ text: 'Pick A or B', tone: 'amber', op: tw(t, 111.0, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="keyline c-ivory" style="opacity:${pDeb.toFixed(3)}">Who changed the rate overnight?</div>
          <div style="display:flex;gap:32px;width:1060px;justify-content:center;">
            <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.25, pO1).toFixed(3)}">
              <div class="tag32 c-amber">OFFICER A</div>
              <div class="keyline" style="text-align:left;margin-top:10px;">RBI fixes it every morning</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;opacity:${Math.max(0.25, pO2).toFixed(3)}">
              <div class="tag32 c-coral">OFFICER B</div>
              <div class="keyline" style="text-align:left;margin-top:10px;">Each bank picks any rate</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 1E (118.88 – 134.72s): 4-Part Roadmap (active item bright, earlier dimmed)
    if (t < 134.72) {
      const p0 = tw(t, 118.88, 0.4);
      const sc = camScale(t, 118.88, 134.72, 1.028);
      const items = [
        { t: 126.0, txt: '1. What foreign exchange is' },
        { t: 128.4, txt: '2. Price & where it trades' },
        { t: 130.6, txt: '3. When the money moves' },
        { t: 132.4, txt: '4. Why rates move' },
      ];
      let cur = 0;
      for (let i = 0; i < items.length; i++) if (t >= items[i].t) cur = i;
      setNote('Four parts today', p0, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
        ${items.map((it, idx) => {
          const op = idx === cur ? 1 : idx < cur ? 0.5 : 0.22;
          const cls = idx === cur ? 'card-box hi-amber' : 'card-box';
          return `<div class="${cls}" style="width:780px;opacity:${op};">
            <div class="label ${idx === cur ? 'c-amber' : 'c-ivory'}">${it.txt}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    // Scene 1F (134.72 – 166.64s): London Draft Puzzle (Hold H04 147.33-150.33)
    if (t < 166.64) {
      const p0 = tw(t, 134.72, 0.45);
      const pQ = tw(t, 144.0, 0.45);
      const sc = camScale(t, 134.72, 166.64, 1.03);
      setNote('Part 1 · Puzzle', p0, '#E8B05C');
      setDock([{ text: 'Foreign Exchange?', tone: 'amber', op: pQ }]);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        <svg width="560" height="340" viewBox="0 0 560 340" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <rect x="24" y="42" width="512" height="256" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="58" y="102" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">BANK DRAFT · LONDON</text>
          <line x1="58" y1="124" x2="502" y2="124" stroke="#2F3E4D" stroke-width="2.5"/>
          <text x="58" y="186" fill="#F5F0E6" font-family="DMSans" font-size="38" font-weight="800">Drawn: London Bank</text>
          <text x="58" y="246" fill="#62C79B" font-family="DMSans" font-size="38" font-weight="800">Payable: ₹ Rupees (India)</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:20px;">
          <div class="hero" style="text-align:left;">London Draft<br/>in <span class="c-sage">Rupees</span></div>
          <div class="card-box hi-amber" style="opacity:${Math.max(0.3, pQ).toFixed(3)}">
            <div class="keyline c-amber" style="text-align:left;">Is this Foreign Exchange?</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // Scene 1G (166.64 – 217.46s): FEMA 1999 vs FERA 1973 + Foreign Currency
    if (t < 217.46) {
      const pFema = tw(t, 168.74, 0.45);
      const pFera = tw(t, 177.28, 0.45);
      const pStrike = tw(t, 181.50, 0.45);
      const sc = camScale(t, 166.64, 217.46, 1.03);

      if (t < 184.54) {
        setNote('Regulation → Management', pFema, '#62C79B');
        setDock([{ text: 'FEMA 1999 · In force June 2000', tone: 'sage', op: tw(t, 174.16, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:24px;">
          <div class="card-box hi-coral" style="width:760px;opacity:${Math.max(0.25, pFera).toFixed(3)}">
            <div class="keyline c-coral">
              <span class="strike-wrap">FERA 1973 · Regulation${strikeSVG(pStrike)}</span>
            </div>
          </div>
          <div class="card-box hi-sage" style="width:760px;opacity:${pFema.toFixed(3)}">
            <div class="hero c-sage">FEMA 1999</div>
            <div class="label c-ivory" style="text-align:center;margin-top:8px;">Management · June 2000</div>
          </div>
        </div>`;
      } else {
        const pWider = tw(t, 193.68, 0.45);
        setNote('Foreign Currency', tw(t, 184.54, 0.4), '#E8B05C');
        setDock([{ text: 'Any currency ≠ ₹ INR', tone: 'amber', op: tw(t, 187.0, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
          <div class="hero">Foreign Currency</div>
          <div class="keyline c-amber">Notes · Cheques · Drafts · Cards</div>
          ${t >= 193.68 ? `<div class="card-box hi-sage" style="opacity:${pWider.toFixed(3)}">
            <div class="label c-sage">Wider than notes alone (FEMA)</div>
          </div>` : ''}
        </div>`;
      }
      return;
    }

    // Scene 1H (217.46 – 307.30s): Story SVG — The Coat & 3 Stitched Pockets + Puzzle Solved (Hold H05 276.20-279.20)
    if (t < 307.30) {
      const pCoat = tw(t, 217.46, 0.45);
      const p1 = tw(t, 228.18, 0.45);
      const p2 = tw(t, 239.50, 0.45);
      const p3 = tw(t, 263.00, 0.45);
      const solved = t >= 279.50; // STRICTLY after Hold H05 (276.20–279.20)
      const sc = camScale(t, 217.46, 307.30, 1.03);

      setNote(t >= 270.46 && !solved ? 'London ₹ draft?' : 'Coat + 3 Pockets', pCoat, '#E8B05C');
      setDock(solved ? [{ text: 'YES · Pocket 3', tone: 'sage', op: tw(t, 279.50, 0.35) }] : []);

      const activeP = t >= 263.00 ? 3 : t >= 239.50 ? 2 : t >= 228.18 ? 1 : 0;
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        <!-- Large Drawn Coat SVG filling left half -->
        <svg width="460" height="390" viewBox="0 0 460 390" style="flex-shrink:0;opacity:${pCoat.toFixed(3)}">
          <path d="M145 36 L230 78 L315 36 L395 106 L360 176 L324 152 L324 360 L136 360 L136 152 L100 176 L65 106 Z"
            fill="#1C252E" stroke="#E8B05C" stroke-width="4" stroke-linejoin="round"/>
          <text x="230" y="136" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="800">FX COAT</text>
          <!-- Pocket 1 -->
          <rect x="158" y="164" width="144" height="52" rx="10"
            fill="${activeP === 1 ? 'rgba(98,199,155,0.22)' : '#171F27'}"
            stroke="${activeP >= 1 ? '#62C79B' : '#2F3E4D'}" stroke-width="3"/>
          <text x="230" y="201" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="800">P1</text>
          <!-- Pocket 2 -->
          <rect x="158" y="228" width="144" height="52" rx="10"
            fill="${activeP === 2 ? 'rgba(232,176,92,0.22)' : '#171F27'}"
            stroke="${activeP >= 2 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3"/>
          <text x="230" y="265" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="800">P2</text>
          <!-- Pocket 3 -->
          <rect x="158" y="292" width="144" height="52" rx="10"
            fill="${activeP === 3 ? 'rgba(98,199,155,0.25)' : '#171F27'}"
            stroke="${activeP >= 3 ? '#62C79B' : '#2F3E4D'}" stroke-width="3"/>
          <text x="230" y="329" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="800">P3</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;">
          ${t >= 270.46 && t < 296.24 ? `
            <div class="card-box hi-amber">
              <div class="keyline c-ivory" style="text-align:left;">London Draft in ₹ Rupees</div>
            </div>
            ${solved ? `<div class="card-box hi-sage" style="opacity:${tw(t, 279.50, 0.35).toFixed(3)}">
              <div class="hero c-sage" style="text-align:left;">YES · Pocket 3</div>
              <div class="label c-ivory">Drawn abroad, paid in ₹</div>
            </div>` : `<div class="label c-amber">Foreign exchange?</div>`}
          ` : `
            <div class="card-box ${activeP === 1 ? 'hi-sage' : ''}" style="opacity:${Math.max(0.45, p1).toFixed(3)}">
              <div class="label c-sage">P1 · FCY Balances</div>
            </div>
            <div class="card-box ${activeP === 2 ? 'hi-amber' : ''}" style="opacity:${Math.max(0.45, p2).toFixed(3)}">
              <div class="label c-amber">P2 · ₹ Paper, Foreign Pay</div>
            </div>
            <div class="card-box ${activeP === 3 ? 'hi-sage' : ''}" style="opacity:${Math.max(0.45, p3).toFixed(3)}">
              <div class="label c-sage">P3 · Drawn Abroad, ₹ Pay</div>
            </div>
          `}
        </div>
      </div>`;
      return;
    }

    // Scene 1I (307.30 – 365.25s): 3 Quick Checks (H06 313.58-316.58, H07 326.02-329.02, H08 345.64-348.64, H09 364.19-365.19)
    const sc = camScale(t, 307.30, 365.25, 1.03);
    if (t < 320.36) {
      const ans = t >= 316.80;
      setNote('Test 1 of 3', 1, '#E8B05C');
      setDock(ans ? [{ text: 'YES · Pocket 1', tone: 'sage', op: tw(t, 316.80, 0.3) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">Exporter's USD deposit in India</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 316.80, 0.35).toFixed(3)}">
          <div class="hero c-sage">YES · Pocket 1</div>
          <div class="label c-ivory" style="text-align:center;">Foreign-currency balance</div>
        </div>` : `<div class="label c-amber">Foreign exchange — which pocket?</div>`}
      </div>`;
    } else if (t < 339.36) {
      const ans = t >= 329.24;
      setNote('Test 2 of 3', 1, '#E8B05C');
      setDock(ans ? [{ text: 'NO · Domestic ₹ Draft', tone: 'coral', op: tw(t, 329.24, 0.3) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">Chennai → Mumbai ₹ Draft</div>
        </div>
        ${ans ? `<div class="card-box hi-coral" style="width:900px;opacity:${tw(t, 329.24, 0.35).toFixed(3)}">
          <div class="hero c-coral">NO</div>
          <div class="label c-ivory" style="text-align:center;">Drawn in India · Paid in ₹</div>
        </div>` : `<div class="label c-amber">Foreign exchange?</div>`}
      </div>`;
    } else if (t < 358.26) {
      const ans = t >= 348.64;
      setNote('Test 3 of 3', 1, '#E8B05C');
      setDock(ans ? [{ text: 'BOTH · FEMA Currency', tone: 'sage', op: tw(t, 348.64, 0.3) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">USD Cheque vs USD Note (FEMA)</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 348.64, 0.35).toFixed(3)}">
          <div class="hero c-sage">BOTH</div>
          <div class="label c-ivory" style="text-align:center;">Currency includes cheques, drafts, cards</div>
        </div>` : `<div class="label c-amber">Which is foreign currency?</div>`}
      </div>`;
    } else {
      setNote('Chapter 1 Anchor', 1, '#62C79B');
      setDock([{ text: 'Money + 3 Pockets', tone: 'sage', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="hero c-amber">The Coat + 3 Pockets</div>
        <div class="keyline c-ivory">FCY Money · Balances · ₹→FX · Abroad→₹</div>
      </div>`;
    }
  };
})();
