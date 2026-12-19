// CH 7 (2427.70 – 2567.902s): 5-Branch Mind Map (H52–H56) + Homework + End Screen Safe Zone (last 20s: 2547.90–2567.902)
(function() {
  const A = window.A00;
  const { tw, camScale, setNote, setDock } = A;

  A.renderers[7] = function(t, stage) {
    // Scene 7A (2427.70 – 2516.33s): Story SVG — 5-Branch Mind Map drawn branch-by-branch ONLY after each hold!
    // H52: 2441.32–2444.32 (B1 -> 2444.65)
    // H53: 2451.09–2454.09 (B2 -> 2454.43)
    // H54: 2468.50–2471.50 (B3 -> 2471.81)
    // H55: 2486.63–2489.63 (B4 -> 2489.63)
    // H56: 2499.29–2502.29 (B5 -> 2502.53)
    if (t < 2516.33) {
      const sc = camScale(t, 2427.70, 2516.33, 1.028);
      const b1 = t >= 2444.65;
      const b2 = t >= 2454.43;
      const b3 = t >= 2471.81;
      const b4 = t >= 2489.63;
      const b5 = t >= 2502.53;
      const count = [b1, b2, b3, b4, b5].filter(Boolean).length;

      setNote('5-Branch Map From Memory', 1, '#E8B05C');
      setDock([{ text: `${count} of 5 Branches Unlocked`, tone: count === 5 ? 'sage' : 'amber', op: 1 }]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <svg width="1080" height="386" viewBox="0 0 1080 386">
          <!-- Lines from center hub -->
          <line x1="540" y1="193" x2="180" y2="70"  stroke="${b1 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="900" y2="70"  stroke="${b2 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="180" y2="316" stroke="${b3 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="900" y2="316" stroke="${b4 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="540" y2="330" stroke="${b5 ? '#E8B05C' : '#2F3E4D'}" stroke-width="5"/>

          <!-- Center Hub -->
          <rect x="420" y="140" width="240" height="106" rx="20" fill="#232F3B" stroke="#E8B05C" stroke-width="4"/>
          <text x="540" y="205" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="40" font-weight="800">A00 MAP</text>

          <!-- B1 -->
          <rect x="20" y="20" width="330" height="96" rx="16" fill="#1C252E" stroke="${b1 ? '#62C79B' : '#E8B05C'}" stroke-width="3.5"/>
          <text x="185" y="79" text-anchor="middle" fill="${b1 ? '#62C79B' : '#E8B05C'}" font-family="DMSans" font-size="32" font-weight="800">${b1 ? '1. Money + 3 Pockets' : '1. What is FX?'}</text>

          <!-- B2 -->
          <rect x="730" y="20" width="330" height="96" rx="16" fill="#1C252E" stroke="${b2 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="895" y="79" text-anchor="middle" fill="${b2 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="32" font-weight="800">${b2 ? '2. Direct · OTC · 2 Floors' : '2. Price & Market?'}</text>

          <!-- B3 -->
          <rect x="20" y="268" width="330" height="96" rx="16" fill="#1C252E" stroke="${b3 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="185" y="327" text-anchor="middle" fill="${b3 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="32" font-weight="800">${b3 ? '3. T+0 · T+1 · T+2 · Fwd' : '3. Value Dates?'}</text>

          <!-- B4 -->
          <rect x="730" y="268" width="330" height="96" rx="16" fill="#1C252E" stroke="${b4 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="895" y="327" text-anchor="middle" fill="${b4 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="32" font-weight="800">${b4 ? '4. Seesaw · 3 · 2 Traps' : '4. What Moves Rate?'}</text>

          <!-- B5 -->
          <rect x="372" y="280" width="336" height="92" rx="16" fill="#1C252E" stroke="${b5 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="540" y="337" text-anchor="middle" fill="${b5 ? '#E8B05C' : '#8D99A6'}" font-family="DMSans" font-size="32" font-weight="800">${b5 ? '5. Market 1993 · RBI/FBIL' : '5. Who Sets Rate?'}</text>
        </svg>
      </div>`;
      return;
    }

    // Scene 7B (2516.33 – 2547.90s): Recap + 2-Minute Paper Sketch Homework
    if (t < 2547.90) {
      const sc = camScale(t, 2516.33, 2547.90, 1.03);
      const isHw = t >= 2537.51;
      setNote(isHw ? '2-Minute Homework' : 'What You Own Now', 1, '#62C79B');
      setDock([{ text: isHw ? 'Sketch 5 branches on paper' : 'Module A · Class 1 Complete', tone: 'sage', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        ${isHw ? `
          <div class="hero c-amber">2-Minute Sketch</div>
          <div class="card-box hi-sage" style="width:920px;">
            <div class="keyline c-ivory">Draw all 5 branches on paper from memory</div>
          </div>
        ` : `
          <div class="hero c-sage">Now You Can Explain</div>
          <div class="card-box hi-amber" style="width:960px;">
            <div class="keyline c-ivory">FEMA · Value Dates · Seesaw · 1993 & RBI/FBIL</div>
          </div>
        `}
      </div>`;
      return;
    }

    // Scene 7C (2547.90 – 2567.902s — LAST 20s): STRICTLY inside .endscreen-safe (y 120–350, x 320–960)!
    // H57: 2556.24 – 2559.24 (Next-class hook: bank buying or bank selling?)
    // 2559.61 – 2567.902: OfficerOS End Card (emblem + brand + Next: Counter Rates)
    const isClose = t >= 2559.61;
    setNote(isClose ? 'Rest up tonight' : 'Next Class Hook', 1, '#E8B05C');
    setDock([]);

    if (!isClose) {
      stage.innerHTML = `<div class="endscreen-safe">
        <div class="tag32 c-amber">NEXT CLASS · COUNTER RATES</div>
        <div class="keyline c-ivory">Board rate: Bank buying or selling?</div>
      </div>`;
    } else {
      const pEnd = tw(t, 2559.61, 0.45);
      stage.innerHTML = `<div class="endscreen-safe" style="opacity:${Math.max(0.85, pEnd).toFixed(3)}">
        <div style="display:flex;align-items:center;gap:18px;">
          <img src="./assets/officeros_mark.png" alt="" style="height:64px;width:auto;display:block;" />
          <div class="hero c-ivory" style="font-size:56px;">OfficerOS</div>
        </div>
        <div style="width:220px;height:4px;border-radius:2px;background:#E8B05C;"></div>
        <div class="label c-amber">Next · Counter Rates (A01)</div>
      </div>`;
    }
  };
})();
