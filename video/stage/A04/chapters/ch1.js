// CH 1 · BASE, QUOTE & INDIRECT (0.00 – 256.48)
(function() {
  const A = window.A04;

  A.renderers[1] = function(t, stage) {
    // 0) Pre-speech intro frame (0.00 - 0.50) so t=0.50 triggers crisp Band 3 sync beat
    if (t < 0.50) {
      A.setNote('OfficerOS', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:860px;text-align:center;">
          <div class="hero c-ivory">Cross Rates</div>
          <div class="label c-amber" style="margin-top:8px;">Chain Rule</div>
        </div>
      </div>`;
      return;
    }

    // 1) N001 - N001a (0.50 - 22.94): Tiruppur exporter + 7 exam cycles
    if (t < 22.94) {
      const sc = A.camScale(t, 0.50, 22.94, 1.028);
      if (t < 15.78) {
        const s2 = t >= 6.5;
        const s3 = t >= 11.2;
        A.setNote(s3 ? 'No Direct Quote' : 'Tiruppur Desk', 1, s3 ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${s3 ? 'hi-coral' : 'hi-amber'}" style="width:940px;text-align:center;">
            <div class="hero c-ivory">${s3 ? 'EUR / INR · ?' : 'Tiruppur Exporter'}</div>
            <div class="label ${s3 ? 'c-coral' : 'c-amber'}" style="margin-top:8px;">${s3 ? 'Missing On Board' : s2 ? 'Screen: EUR/USD & USD/INR' : 'Paid In Euros'}</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Core Exam Topic', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:900px;text-align:center;">
          <div class="hero c-sage">7 / 7 Cycles</div>
          <div class="label c-ivory" style="margin-top:8px;">Cross Rates Core</div>
        </div>
      </div>`;
      return;
    }

    // 2) N002 - N004 (22.94 - 48.78): Third currency bridge + Tiruppur question (HOLD 40.05-43.05)
    if (t < 48.78) {
      const sc = A.camScale(t, 22.94, 48.78, 1.025);
      if (t < 33.98) {
        const s2 = t >= 28.5;
        A.setNote(s2 ? 'Cross Rate' : 'No Direct Quote', 1, s2 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div class="card-box" style="width:260px;text-align:center;">
            <div class="hero c-ivory">EUR</div>
          </div>
          <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:300px;text-align:center;">
            <div class="hero ${s2 ? 'c-sage' : 'c-amber'}">USD</div>
            <div class="tag32 c-slate">Bridge</div>
          </div>
          <div class="card-box" style="width:260px;text-align:center;">
            <div class="hero c-ivory">INR</div>
          </div>
        </div>`;
        return;
      }
      if (t < 43.28) {
        A.setNote('Keep On Board', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;text-align:center;">
            <div class="hero c-amber">EUR / INR = ?</div>
            <div class="label c-ivory" style="margin-top:8px;">Tiruppur Exporter Rate</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Under A Minute', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:900px;text-align:center;">
          <div class="hero c-sage">Any Cross Rate</div>
          <div class="label c-ivory" style="margin-top:8px;">Clean · Under 1 Min</div>
        </div>
      </div>`;
      return;
    }

    // 3) N005 - N008 (48.78 - 89.20): Base vs Quote + Check (HOLD 74.45-77.45)
    if (t < 89.20) {
      const sc = A.camScale(t, 48.78, 89.20, 1.024);
      if (t < 59.26) {
        A.setNote('Currency Pair', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:920px;text-align:center;">
            <div class="hero c-amber">EUR / USD = 1.0850</div>
            <div class="label c-ivory" style="margin-top:8px;">1 EUR = 1.0850 USD</div>
          </div>
        </div>`;
        return;
      }
      if (t < 68.72) {
        const s2 = t >= 63.4;
        A.setNote(s2 ? 'Right = Price' : 'Left = 1 Unit', 1, s2 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:420px;text-align:center;">
            <div class="hero c-amber">BASE</div>
            <div class="label c-ivory" style="margin-top:8px;">Left · Always 1</div>
          </div>
          <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:420px;text-align:center;">
            <div class="hero ${s2 ? 'c-sage' : 'c-ivory'}">QUOTE</div>
            <div class="label c-slate" style="margin-top:8px;">Right · Price</div>
          </div>
        </div>`;
        return;
      }
      const ans = t >= 77.86;
      const direct = t >= 82.0;
      A.setNote(direct ? 'Direct Quote' : ans ? 'Base = USD' : 'Quick Check', 1, ans ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box" style="width:920px;text-align:center;">
          <div class="keyline c-ivory">USD / INR = 85.60 · Base?</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:920px;text-align:center;">
          <div class="hero c-sage">${direct ? 'Direct · ₹ / 1 USD' : 'USD (1 Dollar)'}</div>
        </div>` : `<div class="label c-slate">Your call</div>`}
      </div>`;
      return;
    }

    // 4) N009 - N009b (89.20 - 154.78): Indirect quote + Flip & Swap + Buy High Sell Low
    if (t < 154.78) {
      const sc = A.camScale(t, 89.20, 154.78, 1.024);
      if (t < 107.34) {
        const s2 = t >= 99.5;
        A.setNote(s2 ? 'Per ₹100' : 'Indirect Quote', 1, s2 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
            <div class="keyline c-ivory">100 ÷ 85.60</div>
            <div class="hero ${s2 ? 'c-sage' : 'c-amber'}" style="margin-top:10px;">${s2 ? '$1.1682 / ₹100' : 'Indirect Quote'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 128.44) {
        const s2 = t >= 117.5;
        A.setNote('Flip & Swap', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:450px;text-align:center;">
            <div class="label c-amber">INDIRECT BID</div>
            <div class="keyline c-ivory" style="margin-top:8px;">100 ÷ Direct Ask</div>
          </div>
          <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:450px;text-align:center;">
            <div class="label ${s2 ? 'c-sage' : 'c-slate'}">INDIRECT ASK</div>
            <div class="keyline c-ivory" style="margin-top:8px;">100 ÷ Direct Bid</div>
          </div>
        </div>`;
        return;
      }
      const s2 = t >= 143.0;
      A.setNote(s2 ? 'Buy High, Sell Low' : 'Rupee Is Base', 1, s2 ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
          <div class="hero ${s2 ? 'c-sage' : 'c-amber'}">${s2 ? 'Buy High · Sell Low' : 'Base = ₹100'}</div>
          <div class="label c-ivory" style="margin-top:10px;">${s2 ? 'Indirect Quote Rule' : 'Buy $ High · Sell $ Low'}</div>
        </div>
      </div>`;
      return;
    }

    // 5) N010 - N011b (154.78 - 210.84): Bid/Ask + Cross Rate vs Chain Rule + FBIL
    if (t < 210.84) {
      const sc = A.camScale(t, 154.78, 210.84, 1.024);
      if (t < 162.38) {
        A.setNote('Two Sides', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:420px;text-align:center;">
            <div class="hero c-sage">BID</div>
            <div class="label c-ivory" style="margin-top:8px;">Bank Buys Base</div>
          </div>
          <div class="card-box hi-amber" style="width:420px;text-align:center;">
            <div class="hero c-amber">ASK</div>
            <div class="label c-ivory" style="margin-top:8px;">Bank Sells Base</div>
          </div>
        </div>`;
        return;
      }
      if (t < 170.56) {
        A.setNote('Today’s Word', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;text-align:center;">
            <div class="hero c-amber">Cross Rate</div>
            <div class="label c-ivory" style="margin-top:8px;">Fixed Via 3rd Currency</div>
          </div>
        </div>`;
        return;
      }
      if (t < 186.00) {
        const s2 = t >= 178.5;
        A.setNote('Two Names', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:440px;text-align:center;">
            <div class="keyline c-amber">CROSS RATE</div>
            <div class="label c-ivory" style="margin-top:8px;">Rate Result</div>
          </div>
          <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
            <div class="keyline ${s2 ? 'c-sage' : 'c-ivory'}">CHAIN RULE</div>
            <div class="label c-ivory" style="margin-top:8px;">Math Method</div>
          </div>
        </div>`;
        return;
      }
      const s2 = t >= 198.0;
      A.setNote('FBIL · 1:30 PM', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:960px;text-align:center;">
          <div class="keyline c-ivory">USD · EUR · GBP · JPY / INR</div>
          <div class="label ${s2 ? 'c-sage' : 'c-amber'}" style="margin-top:10px;">${s2 ? 'JPY / 100 · Exam 4 Decimals' : 'Crossed Via USD/INR'}</div>
        </div>
      </div>`;
      return;
    }

    // 6) N012a - N013 (210.84 - 256.48): 3 Quick Checks + 2 Anchors
    const sc = A.camScale(t, 210.84, 256.48, 1.024);
    if (t < 221.80) {
      const ans = t >= 220.68;
      A.qaCard(stage, sc, 'Check 1 of 3', 'In GBP / USD · Base?', 'GBP (Pound)', ans, 'sage');
      return;
    }
    if (t < 229.80) {
      const ans = t >= 228.78;
      A.qaCard(stage, sc, 'Check 2 of 3', '₹ For 1 USD · Quote?', 'Direct Quote', ans, 'sage');
      return;
    }
    if (t < 249.02) {
      const ans = t >= 242.58;
      A.qaCard(stage, sc, 'Check 3 of 3', '85.60 / 85.62 · Indirect Bid?', '100 ÷ 85.62 (Ask)', ans, 'sage');
      return;
    }
    A.setNote('Two Anchors', 1, '#62C79B');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="keyline c-amber">BASE ON LEFT</div>
        <div class="label c-ivory" style="margin-top:8px;">Always 1 Unit</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="keyline c-sage">CROSS RATE</div>
        <div class="label c-ivory" style="margin-top:8px;">Via 3rd Currency</div>
      </div>
    </div>`;
  };
})();
