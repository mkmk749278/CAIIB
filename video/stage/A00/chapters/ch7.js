// CH 7 (2427.70 – 2567.902s): 5-Branch Mind Map (H52–H56) + Homework + End Screen Safe Zone (last 20s: 2547.90–2567.902)
(function() {
  const A = window.A00;
  const { tw, camScale, setNote, setDock } = A;

  A.renderers[7] = function(t, stage) {
    // Scene 7A (2427.70 – 2516.33s): Story SVG — 5-Branch Mind Map drawn branch-by-branch ONLY after each hold!
    if (t < 2516.33) {
      const sc = camScale(t, 2427.70, 2516.33, 1.028);
      const b1 = t >= 2444.65;
      const b2 = t >= 2454.43;
      const b3 = t >= 2471.81;
      const b4 = t >= 2489.63;
      const b5 = t >= 2502.53;

      setNote('Map', 1, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="1080" height="386" viewBox="0 0 1080 386">
          <line x1="540" y1="193" x2="180" y2="70"  stroke="${b1 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="900" y2="70"  stroke="${b2 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="180" y2="316" stroke="${b3 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="900" y2="316" stroke="${b4 ? '#62C79B' : '#2F3E4D'}" stroke-width="5"/>
          <line x1="540" y1="193" x2="540" y2="330" stroke="${b5 ? '#E8B05C' : '#2F3E4D'}" stroke-width="5"/>

          <rect x="440" y="140" width="200" height="106" rx="20" fill="#232F3B" stroke="#E8B05C" stroke-width="4"/>
          <text x="540" y="205" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="40" font-weight="800">A00</text>

          <rect x="40" y="20" width="290" height="96" rx="16" fill="#1C252E" stroke="${b1 ? '#62C79B' : '#E8B05C'}" stroke-width="3.5"/>
          <text x="185" y="79" text-anchor="middle" fill="${b1 ? '#62C79B' : '#E8B05C'}" font-family="DMSans" font-size="34" font-weight="800">${b1 ? 'FEMA' : '1?'}</text>

          <rect x="750" y="20" width="290" height="96" rx="16" fill="#1C252E" stroke="${b2 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="895" y="79" text-anchor="middle" fill="${b2 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="34" font-weight="800">${b2 ? 'OTC' : '2?'}</text>

          <rect x="40" y="268" width="290" height="96" rx="16" fill="#1C252E" stroke="${b3 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="185" y="327" text-anchor="middle" fill="${b3 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="34" font-weight="800">${b3 ? 'Dates' : '3?'}</text>

          <rect x="750" y="268" width="290" height="96" rx="16" fill="#1C252E" stroke="${b4 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="895" y="327" text-anchor="middle" fill="${b4 ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="34" font-weight="800">${b4 ? 'Seesaw' : '4?'}</text>

          <rect x="395" y="280" width="290" height="92" rx="16" fill="#1C252E" stroke="${b5 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="540" y="337" text-anchor="middle" fill="${b5 ? '#E8B05C' : '#8D99A6'}" font-family="DMSans" font-size="34" font-weight="800">${b5 ? '1993' : '5?'}</text>
        </svg>
      </div>`;
      return;
    }

    // Scene 7B (2516.33 – 2547.90s): Recap + 2-Minute Paper Sketch Homework
    if (t < 2547.90) {
      const sc = camScale(t, 2516.33, 2547.90, 1.03);
      const isHw = t >= 2537.51;
      setNote(isHw ? 'Homework' : 'Complete', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        ${isHw ? `
          <div class="hero c-amber">2-Minute Sketch</div>
          <div class="card-box hi-sage" style="width:860px;">
            <div class="keyline c-ivory">Draw 5 branches from memory</div>
          </div>
        ` : `
          <div class="hero c-sage">A00 Owned</div>
          <div class="card-box hi-amber" style="width:880px;">
            <div class="keyline c-ivory">FEMA · Dates · Seesaw · 1993</div>
          </div>
        `}
      </div>`;
      return;
    }

    // Scene 7C (2547.90 – 2567.902s — LAST 20s): STRICTLY inside .endscreen-safe (y 120–350, x 320–960)!
    // Synced beats: 2548.6s (sentence), 2554.274s (N169 buying), 2559.754s (N170 OfficerOS), 2562.7s (sentence)
    const isClose = t >= 2559.61;
    setNote(isClose ? 'Thank you' : 'Next', 1, '#E8B05C');
    setDock([]);

    if (!isClose) {
      const isBuying = t >= 2554.20;
      const isBoard = t >= 2551.00;
      const isIntro = t >= 2548.55;
      const barW = Math.round(100 + 280 * tw(t, 2548.00, 11.4));
      if (isBuying) {
        stage.innerHTML = `<div class="endscreen-safe glow" style="background:rgba(38,62,56,0.96);border-color:#62C79B;">
          <div class="tag32 c-sage">NEXT · A01</div>
          <div style="display:flex;gap:20px;align-items:center;justify-content:center;">
            <div class="keyline c-sage" style="background:rgba(98,199,155,0.24);border:3px solid #62C79B;border-radius:14px;padding:8px 26px;">BUY?</div>
            <div class="keyline c-coral" style="background:rgba(230,122,104,0.24);border:3px solid #E67A68;border-radius:14px;padding:8px 26px;">SELL?</div>
          </div>
          <div style="width:${barW}px;height:6px;border-radius:3px;background:#62C79B;"></div>
        </div>`;
      } else {
        const bgTint = isBoard ? 'rgba(232,176,92,0.18)' : 'rgba(28,37,46,0.94)';
        const titleTxt = isBoard ? 'Rate on Board' : 'Counter Rates';
        stage.innerHTML = `<div class="endscreen-safe" style="opacity:${isIntro ? 1 : 0.35};background:${bgTint};">
          <div class="tag32 c-amber">NEXT CLASS</div>
          <div class="keyline ${isBoard ? 'c-amber' : 'c-ivory'}">${titleTxt}</div>
          <div style="width:${barW}px;height:6px;border-radius:3px;background:#E8B05C;"></div>
        </div>`;
      }
    } else {
      const isNextHi = t >= 2562.70;
      const isFinal = t >= 2568.00;
      const barW = Math.round(140 + 300 * tw(t, 2559.61, 13.5));
      const pulse = (0.12 + 0.08 * Math.sin((t - 2559.61) * 2.0)).toFixed(3);
      const bgTint = isFinal ? `rgba(98,199,155,${pulse})` : (isNextHi ? `rgba(232,176,92,${pulse})` : 'rgba(28,37,46,0.94)');
      const subTxt = isFinal ? 'See you in the next class' : (isNextHi ? 'Next: Counter Rates' : 'CAIIB · BFM');
      stage.innerHTML = `<div class="endscreen-safe ${isNextHi ? 'glow' : ''}" style="background:${bgTint};">
        <div style="display:flex;align-items:center;gap:18px;">
          <img src="./assets/officeros_mark.png" alt="" style="height:64px;width:auto;display:block;" />
          <div class="hero c-ivory" style="font-size:56px;">OfficerOS</div>
        </div>
        <div style="width:${barW}px;height:6px;border-radius:3px;background:${isNextHi ? '#62C79B' : '#E8B05C'};"></div>
        <div class="label ${isNextHi ? 'c-sage' : 'c-amber'}">${subTxt}</div>
      </div>`;
    }
  };
})();
