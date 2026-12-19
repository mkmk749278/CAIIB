// CH 5 · WORKED CASES (1043.80 – 1254.85)
(function () {
  const A = window.A01;

  A.renderers[5] = function (t, stage) {
    // 1. N075 (1043.80 - 1054.68, hold 1050.40 +4s) Father rate pick
    if (t < 1054.68) {
      const sc = A.camScale(t, 1043.80, 1054.68, 1.025);
      A.qaCard(stage, sc, 'Back to Father · $18,000', 'Father sends $18,000 abroad · Which rate?', 'TT SELLING', false, 'coral');
      return;
    }

    // 2. N075a (1054.68 - 1074.90, hold 1064.45 +10s) Father calc
    if (t < 1074.90) {
      const sc = A.camScale(t, 1054.68, 1074.90, 1.025);
      A.setNote('Father · Rupee Total', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('18000 × 85.5054', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-coral">TT SELLING · 85.5054</div>
          <div class="hero c-ivory">$18,000 × 85.5054</div>
          <div class="label c-amber">Press = now</div>
        </div>
      </div>`;
      return;
    }

    // 3. N075b (1074.90 - 1079.32) Reveal Father rupees
    if (t < 1079.32) {
      const sc = A.camScale(t, 1074.90, 1079.32, 1.025);
      A.setNote('Father Pays', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('1539097.2', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="tag32 c-coral">TT SELLING</div>
          <div class="hero c-coral">₹15,39,097.20</div>
        </div>
      </div>`;
      return;
    }

    // 4. N076 (1079.32 - 1088.24, hold 1083.97 +4s) Exporter rate pick
    if (t < 1088.24) {
      const sc = A.camScale(t, 1079.32, 1088.24, 1.025);
      A.qaCard(stage, sc, 'Back to Exporter · $40,000', 'Exporter $40,000 bill bought today · Which rate?', 'BILL BUYING', false, 'sage');
      return;
    }

    // 5. N076a (1088.24 - 1104.30, hold 1093.97 +10s) Exporter calc
    if (t < 1104.30) {
      const sc = A.camScale(t, 1088.24, 1104.30, 1.025);
      A.setNote('Exporter · Rupee Total', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('40000 × 85.2719', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-sage">BILL BUYING · 85.2719</div>
          <div class="hero c-ivory">$40,000 × 85.2719</div>
          <div class="label c-amber">Press = now</div>
        </div>
      </div>`;
      return;
    }

    // 6. N076b (1104.30 - 1110.14) Reveal Exporter rupees
    if (t < 1110.14) {
      const sc = A.camScale(t, 1104.30, 1110.14, 1.025);
      A.setNote('Exporter Gets', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('3410876', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="tag32 c-sage">BILL BUYING</div>
          <div class="hero c-sage">₹34,10,876</div>
        </div>
      </div>`;
      return;
    }

    // 7. N076c - N076d (1110.14 - 1145.78) Exam Case Setup
    if (t < 1145.78) {
      const sc = A.camScale(t, 1110.14, 1145.78, 1.025);
      A.setNote('Full Exam Case', 1);
      const showData = t >= 1123.8;
      if (!showData) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="hero c-amber">4-Step Exam Case</div>
          <div class="keyline c-ivory">Build every middle rate yourself</div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:14px;">
          <div class="card-box row hi-amber" style="width:940px;padding:14px 26px;">
            <span class="label c-amber">Import Bill · $25,000</span>
            <span class="label c-ivory">84.60 / 84.64</span>
          </div>
          <div style="display:flex;gap:18px;width:940px;">
            <div class="card-box" style="flex:1;align-items:center;"><span class="tag32 c-slate">TT Sell</span><span class="label c-ivory">0.15%</span></div>
            <div class="card-box" style="flex:1;align-items:center;"><span class="tag32 c-slate">Bill Sell</span><span class="label c-ivory">0.20%</span></div>
            <div class="card-box" style="flex:1;align-items:center;"><span class="tag32 c-slate">TT Buy</span><span class="label c-ivory">0.05%</span></div>
          </div>
        </div>`;
      }
      return;
    }

    // 8. N076e (1145.78 - 1154.58, hold 1149.58 +5s) Step 1
    if (t < 1154.58) {
      const sc = A.camScale(t, 1145.78, 1154.58, 1.025);
      A.qaCard(stage, sc, 'Exam Case · Step 1', 'Import bill $25,000 · Which side & rung?', 'BILL SELLING', false, 'coral');
      return;
    }

    // 9. N076f (1154.58 - 1166.36) Reveal Step 1 + strike distractor
    if (t < 1166.36) {
      const sc = A.camScale(t, 1154.58, 1166.36, 1.025);
      const sp = A.tw(t, 1160.5, 0.5);
      A.setNote('Step 1 · Locked', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:18px;">
        <div class="card-box hi-coral" style="width:900px;align-items:center;padding:24px;">
          <div class="hero c-coral">Bank Sells · Bill Selling</div>
        </div>
        <div class="label c-slate">Distractor: <span class="strike-wrap c-coral">TT Buy 0.05%${A.strikeSVG(sp)}</span></div>
      </div>`;
      return;
    }

    // 10. N076g (1166.36 - 1187.34, hold 1177.34 +10s) Step 2 calc
    if (t < 1187.34) {
      const sc = A.camScale(t, 1166.36, 1187.34, 1.025);
      A.setNote('Step 2 · TT Selling', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('84.64 × 1.0015', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-coral">ASK + 0.15%</div>
          <div class="hero c-ivory">84.64 × 1.0015</div>
          <div class="label c-amber">Press = now</div>
        </div>
      </div>`;
      return;
    }

    // 11. N076h (1187.34 - 1193.38) Reveal Step 2
    if (t < 1193.38) {
      const sc = A.camScale(t, 1187.34, 1193.38, 1.025);
      A.setNote('Step 2 · Keep Full Display', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('84.76696', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="tag32 c-amber">TT SELLING</div>
          <div class="hero-xl c-ivory">84.76696</div>
        </div>
      </div>`;
      return;
    }

    // 12. N076i (1193.38 - 1213.66, hold 1203.66 +10s) Step 3 calc
    if (t < 1213.66) {
      const sc = A.camScale(t, 1193.38, 1213.66, 1.025);
      A.setNote('Step 3 · Bill Selling', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('84.76696 × 1.002', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-coral">TT SELL + 0.20%</div>
          <div class="hero c-ivory">84.76696 × 1.002</div>
          <div class="label c-amber">Round to 4 decimals</div>
        </div>
      </div>`;
      return;
    }

    // 13. N076j (1213.66 - 1224.84) Reveal Step 3 + strike trap
    if (t < 1224.84) {
      const sc = A.camScale(t, 1213.66, 1224.84, 1.025);
      const sp = A.tw(t, 1217.5, 0.5);
      A.setNote('Step 3 · Bill Selling Ready', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('84.9365', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="card-box hi-coral" style="width:100%;align-items:center;">
            <div class="tag32 c-coral">BILL SELLING</div>
            <div class="hero-xl c-coral">84.9365</div>
          </div>
          <div class="label c-slate">Ask trap: <span class="strike-wrap c-coral">84.8093${A.strikeSVG(sp)}</span></div>
        </div>
      </div>`;
      return;
    }

    // 14. N076k (1224.84 - 1245.14, hold 1235.14 +10s) Step 4 calc
    if (t < 1245.14) {
      const sc = A.camScale(t, 1224.84, 1245.14, 1.025);
      A.setNote('Step 4 · Rupee Total', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('25000 × 84.9365', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-amber">$25,000 × 84.9365</div>
          <div class="hero c-ivory">Press = now</div>
        </div>
      </div>`;
      return;
    }

    // 15. N076l (1245.14 - 1254.85) Reveal Step 4
    const sc = A.camScale(t, 1245.14, 1254.85, 1.025);
    A.setNote('Exam Case Solved', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.calcHTML('2123412.5', '=')}
      <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
        <div class="tag32 c-sage">TOTAL PAYABLE</div>
        <div class="hero c-sage">₹21,23,412.50</div>
      </div>
    </div>`;
  };
})();
