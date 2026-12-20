// CH 1 · THE LADDER (0.00 – 197.24)
(function() {
  const A = window.A03;

  A.renderers[1] = function(t, stage) {
    // 1) N001 - N003 (0.00 - 41.20): Exam Hall Hook + 4 Rates + 8 Deals
    if (t < 41.20) {
      const sc = A.camScale(t, 0.0, 41.20, 1.028);
      if (t < 15.34) {
        const s2 = t >= 5.2;
        const s3 = t >= 10.6;
        A.setNote(s3 ? 'Live Practice' : 'Exam Hall', 1, s3 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${s3 ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
            <div class="hero c-ivory">Four Rates · Two Minutes</div>
            <div class="label ${s2 ? 'c-coral' : 'c-amber'}" style="margin-top:8px;">${s3 ? 'Fingers On Keys' : s2 ? 'No Four Options' : '~1 Min / Question'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 29.74) {
        const s2 = t >= 21.0;
        const s3 = t >= 25.6;
        A.setNote(s3 ? 'Automatic & Fast' : 'Hardest Rate?', 1, s3 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${s3 ? 'hi-sage' : ''}" style="width:300px;text-align:center;">
            <div class="keyline c-ivory">TT</div>
          </div>
          <div class="card-box ${s3 ? 'hi-sage' : ''}" style="width:320px;text-align:center;">
            <div class="keyline c-ivory">Bill Buy</div>
          </div>
          <div class="card-box ${s2 ? 'hi-coral' : 'hi-amber'}" style="width:340px;text-align:center;">
            <div class="keyline ${s2 ? 'c-coral' : 'c-amber'}">Bill Sell</div>
            <div class="tag32 c-slate">${s2 ? 'Hardest' : '2 Steps'}</div>
          </div>
        </div>`;
        return;
      }
      const s2 = t >= 34.4;
      A.setNote('Keep Ladder Close', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
          <div class="hero c-amber">8 Branch Deals</div>
          <div class="label c-ivory" style="margin-top:8px;">${s2 ? '5-Rung Ladder' : 'Name Each Rate'}</div>
        </div>
      </div>`;
      return;
    }

    // 2) N004 - N006 (41.20 - 70.98): 5-Rung Ladder Recall (HOLD 47.42-53.42)
    if (t < 70.98) {
      const sc = A.camScale(t, 41.20, 70.98, 1.024);
      const r1 = t >= 53.72; // Bill selling
      const r2 = t >= 55.00; // TT selling
      const r3 = t >= 56.30; // Bid / Ask
      const r4 = t >= 58.60; // TT buying
      const r5 = t >= 59.90; // Bill buying
      const hiSell = t >= 61.22 && t < 64.20;
      const hiBuy  = t >= 64.20 && t < 67.20;
      const hiTop  = t >= 67.20;

      A.setDock([]);
      if (!r1) {
        A.setNote('Top To Bottom', 1, '#E8B05C');
      } else if (t < 61.22) {
        A.setNote('5-Rung Ladder', 1, '#62C79B');
      } else {
        A.setNote(hiTop ? 'Bill > TT' : hiBuy ? 'Buy ↓ Bid' : 'Sell ↑ Ask', 1, hiBuy ? '#62C79B' : '#E8B05C');
      }

      const row = (label, revealed, cls, active) =>
        `<div class="card-box row ${active ? cls : ''}" style="width:720px;padding:10px 26px;">
          <div class="label ${revealed ? (active ? '' : 'c-ivory') : 'c-slate'}">${revealed ? label : '?'}</div>
        </div>`;

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:10px;position:relative;z-index:1;">
        ${row('Bill Sell',  r1, 'hi-coral', hiSell || hiTop || (r1 && !r2))}
        ${row('TT Sell',    r2, 'hi-amber', hiSell || hiTop || (r2 && !r3))}
        ${row('Bid / Ask',  r3, 'alt-bg',   r3 && !r4)}
        ${row('TT Buy',     r4, 'hi-sage',  hiBuy || (r4 && !r5))}
        ${row('Bill Buy',   r5, 'hi-sage',  hiBuy || (r5 && t < 61.22))}
      </div>`;
      return;
    }

    // 3) N007 - N010 (70.98 - 102.84): Multiplier Tool + 2 Warm-up Drills
    if (t < 102.84) {
      const sc = A.camScale(t, 70.98, 102.84, 1.024);
      if (t < 79.54) {
        const s2 = t >= 75.0;
        A.setNote('Multiplier Tool', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:480px;text-align:center;">
            <div class="label c-amber">Add %</div>
            <div class="hero c-ivory">× (1 + %)</div>
          </div>
          <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:480px;text-align:center;">
            <div class="label c-sage">Less %</div>
            <div class="hero c-ivory">× (1 − %)</div>
          </div>
        </div>`;
        return;
      }
      if (t < 90.60) {
        const ans = t >= 88.98;
        A.qaCard(stage, sc, ans ? 'Multiplier 1' : 'Warm-Up 1', 'Less 0.15% → Multiply by?', '× 0.9985', ans, 'sage');
        return;
      }
      const ans2 = t >= 97.50;
      A.qaCard(stage, sc, ans2 ? 'Habit Set' : 'Warm-Up 2', 'Plus 0.12% → Multiply by?', '× 1.0012', ans2, 'amber');
      return;
    }

    // 4) N010a - N010c (102.84 - 145.44): Flat-Paise Rule & Trap
    if (t < 145.44) {
      const sc = A.camScale(t, 102.84, 145.44, 1.024);
      if (t < 113.46) {
        const s2 = t >= 107.8;
        A.setNote('Flat Paise', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:820px;text-align:center;">
            <div class="hero c-amber">25p · 30p</div>
            <div class="label c-ivory">Flat Paise Margin</div>
          </div>
        </div>`;
        return;
      }
      if (t < 134.06) {
        const s2 = t >= 121.5;
        const s3 = t >= 127.8;
        A.setNote(s3 ? 'Keep Split' : 'Paise ÷ 100', 1, s3 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        if (!s3) {
          stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
            <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
              <div class="hero c-amber">25p = 0.25</div>
              <div class="label c-ivory">30p = 0.30</div>
            </div>
            <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
              <div class="keyline c-sage">Buy: Bid −</div>
              <div class="keyline c-coral">Sell: Ask +</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:470px;text-align:center;">
              <div class="label c-amber">Percent</div>
              <div class="hero c-ivory">Multiply (×)</div>
            </div>
            <div class="card-box hi-sage" style="width:470px;text-align:center;">
              <div class="label c-sage">Flat Paise</div>
              <div class="hero c-ivory">Plus / Minus</div>
            </div>
          </div>`;
        }
        return;
      }
      const pStrike = A.tw(t, 136.5, 0.6);
      const s2 = t >= 140.5;
      A.setNote(s2 ? 'Never Multiply' : 'Common Slip', 1, '#E67A68');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:440px;text-align:center;">
          <div class="label c-coral">Wrong</div>
          <div class="hero c-coral"><span class="strike-wrap">0.0030${A.strikeSVG(pStrike)}</span></div>
        </div>
        <div class="card-box hi-sage" style="width:440px;text-align:center;">
          <div class="label c-sage">30p Right</div>
          <div class="hero c-sage">0.30</div>
        </div>
      </div>`;
      return;
    }

    // 5) N010d - N010f (145.44 - 197.24): Flat-Paise Live Drill + Past Exams
    const sc = A.camScale(t, 145.44, 197.24, 1.024);
    if (t < 186.98) {
      const revBuy  = t >= 168.84;
      const revSell = t >= 177.20;
      A.setNote(revSell ? 'TT Sell' : revBuy ? 'TT Buy' : 'Try Now', 1, revBuy ? '#62C79B' : '#E8B05C');
      A.setDock([{ text: '80.0025 / 80.0075 · 25p', tone: 'amber' }]);
      const lcd = revSell ? '80.2575' : revBuy ? '79.7525' : '80.0025';
      const key = revSell ? '+' : revBuy ? '-' : '';
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="scene-col" style="width:650px;height:auto;gap:18px;">
          <div class="card-box ${revBuy && !revSell ? 'hi-sage' : ''}" style="width:650px;">
            <div class="tag32 c-slate">TT Buy (− 0.25)</div>
            <div class="hero ${revBuy ? 'c-sage' : 'c-slate'}">${revBuy ? '79.7525' : '?'}</div>
          </div>
          <div class="card-box ${revSell ? 'hi-amber' : ''}" style="width:650px;">
            <div class="tag32 c-slate">TT Sell (+ 0.25)</div>
            <div class="hero ${revSell ? 'c-amber' : 'c-slate'}">${revSell ? '80.2575' : '?'}</div>
          </div>
        </div>
        ${A.calcHTML(lcd, key)}
      </div>`;
      return;
    }

    const s2 = t >= 191.8;
    A.setNote('Past Exams', 1, '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="hero c-amber">Dec 2025</div>
        <div class="label c-ivory">Flat-Paise TT</div>
      </div>
      <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="hero c-sage">Dec 2026</div>
        <div class="label c-ivory">Margin Sums</div>
      </div>
    </div>`;
  };
})();
