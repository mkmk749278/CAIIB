// CH 2 · RULE 1 · OPPOSITE SIDES (256.48 – 457.52)
(function() {
  const A = window.A04;

  A.renderers[2] = function(t, stage) {
    // 1) N014 - N015 (256.48 - 275.16): Tiruppur EUR/USD base check (HOLD 263.44-266.44) + Opposite sides
    if (t < 275.16) {
      const sc = A.camScale(t, 256.48, 275.16, 1.024);
      if (t < 267.60) {
        const ans = t >= 266.44;
        A.qaCard(stage, sc, 'Tiruppur Euros', 'In EUR / USD · Base?', 'EUR (Euro)', ans, 'sage');
        return;
      }
      A.setNote('Opposite Sides', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:430px;text-align:center;">
          <div class="hero c-ivory">EUR / <span class="c-amber">USD</span></div>
          <div class="label c-amber" style="margin-top:8px;">USD On Right</div>
        </div>
        <div class="card-box hi-amber" style="width:430px;text-align:center;">
          <div class="hero c-ivory"><span class="c-amber">USD</span> / INR</div>
          <div class="label c-amber" style="margin-top:8px;">USD On Left</div>
        </div>
      </div>`;
      return;
    }

    // 2) N016 - N017 (275.16 - 295.72): Rule 1 Multiply, Like With Like
    if (t < 295.72) {
      const sc = A.camScale(t, 275.16, 295.72, 1.024);
      const s2 = t >= 285.68;
      A.setNote(s2 ? 'Like With Like' : 'Rule 1', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">Opposite Sides → ×</div>
          <div class="label c-ivory" style="margin-top:10px;">${s2 ? 'Bid × Bid · Ask × Ask' : 'USD Cancels → EUR/INR'}</div>
        </div>
      </div>`;
      return;
    }

    // 3) N018 - N020a (295.72 - 338.44): Calculator Walkthrough EUR/INR Bid & Ask
    // HOLD N019: 315.78-321.78 | HOLD N020: 330.02-336.02
    if (t < 338.44) {
      const sc = A.camScale(t, 295.72, 338.44, 1.024);
      if (t < 308.32) {
        A.setNote('Given Quotes', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:450px;text-align:center;">
            <div class="label c-amber">EUR / USD</div>
            <div class="keyline c-ivory" style="margin-top:8px;">1.0850 / 1.0855</div>
          </div>
          <div class="card-box hi-amber" style="width:450px;text-align:center;">
            <div class="label c-amber">USD / INR</div>
            <div class="keyline c-ivory" style="margin-top:8px;">85.60 / 85.62</div>
          </div>
        </div>`;
        return;
      }
      if (t < 324.28) {
        const rev = t >= 321.78;
        const lcd = rev ? '92.8760' : (t >= 313.2 ? '85.6' : t >= 311.5 ? '×' : '1.085');
        const key = rev ? '=' : (t >= 313.2 ? '6' : t >= 311.5 ? '×' : '5');
        A.setNote(rev ? 'Bid Confirmed' : 'Press Along · Bid', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML(lcd, key)}
          <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
            <div class="label ${rev ? 'c-sage' : 'c-amber'}">EUR / INR BID</div>
            <div class="keyline c-ivory" style="margin-top:8px;">1.085 × 85.60</div>
            <div class="hero ${rev ? 'c-sage' : 'c-slate'}" style="margin-top:10px;">${rev ? '92.8760' : '?'}</div>
          </div>
        </div>`;
        return;
      }
      const rev = t >= 336.02;
      const lcd = rev ? '92.9405' : (t >= 327.8 ? '85.62' : t >= 326.5 ? '×' : '1.0855');
      const key = rev ? '=' : (t >= 327.8 ? '2' : t >= 326.5 ? '×' : '5');
      A.setNote(rev ? 'Ask Confirmed' : 'Press Along · Ask', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${A.calcHTML(lcd, key)}
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
          <div class="label ${rev ? 'c-sage' : 'c-amber'}">EUR / INR ASK</div>
          <div class="keyline c-ivory" style="margin-top:8px;">1.0855 × 85.62</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}" style="margin-top:10px;">${rev ? '92.9405' : '?'}</div>
        </div>
      </div>`;
      return;
    }

    // 4) N021 - N021b (338.44 - 365.92): Common Slip Trap + Spread Adds + Market Convention
    if (t < 365.92) {
      const sc = A.camScale(t, 338.44, 365.92, 1.024);
      if (t < 350.14) {
        const pStrike = A.tw(t, 344.2, 0.7);
        A.setNote('Common Slip', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:920px;text-align:center;">
            <div class="label c-coral">BID × ASK · WRONG</div>
            <div class="strike-wrap" style="margin-top:8px;">
              <div class="hero c-coral">92.8977</div>
              ${A.strikeSVG(pStrike)}
            </div>
            <div class="label c-ivory" style="margin-top:8px;">Bid Must Go With Bid</div>
          </div>
        </div>`;
        return;
      }
      if (t < 356.44) {
        A.setNote('Spread Adds', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:920px;text-align:center;">
            <div class="hero c-amber">Spread₁ + Spread₂</div>
            <div class="label c-ivory" style="margin-top:8px;">Cross Costs Slightly More</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('USD On Right', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">EUR · GBP · AUD · NZD</div>
          <div class="label c-ivory" style="margin-top:10px;">Always Multiply With USD/INR</div>
        </div>
      </div>`;
      return;
    }

    // 5) N021c - N021e (365.92 - 408.44): Past Exam Cycles + Format + Never Round Early
    if (t < 408.44) {
      const sc = A.camScale(t, 365.92, 408.44, 1.024);
      if (t < 380.10) {
        A.setNote('Exam Favourite', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;text-align:center;">
            <div class="hero c-amber">GBP/INR &amp; EUR/INR</div>
            <div class="label c-ivory" style="margin-top:8px;">Dec 24 · Jun 25 · Dec 25 · Jun 26 · Dec 26</div>
          </div>
        </div>`;
        return;
      }
      if (t < 396.06) {
        A.setNote('Side Decides Mark', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:920px;text-align:center;">
            <div class="hero c-ivory">No Options · Type Rate</div>
            <div class="label c-coral" style="margin-top:8px;">4 Decimals · Exact Side</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('12-Digit Rule', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">Never Round Early</div>
          <div class="label c-ivory" style="margin-top:8px;">Round Final Rate To 4 Decimals</div>
        </div>
      </div>`;
      return;
    }

    // 6) N022 - N023 (408.44 - 457.52): Practice Sum GBP/INR (HOLD 429.26-443.26)
    const sc = A.camScale(t, 408.44, 457.52, 1.024);
    const revBid = t >= 443.50;
    const revAsk = t >= 451.00;
    A.setNote(revBid ? 'Solved' : 'Your Turn', 1, revBid ? '#62C79B' : '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:960px;text-align:center;">
        <div class="label c-amber">GBP 1.2650–1.2660 · INR 85.60–85.62</div>
      </div>
      <div class="scene-wrap" style="gap:24px;">
        <div class="card-box ${revBid ? 'hi-sage' : 'hi-amber'}" style="width:460px;text-align:center;">
          <div class="label ${revBid ? 'c-sage' : 'c-slate'}">BID</div>
          <div class="hero ${revBid ? 'c-sage' : 'c-slate'}" style="margin-top:8px;">${revBid ? '108.2840' : '?'}</div>
        </div>
        <div class="card-box ${revAsk ? 'hi-sage' : 'hi-amber'}" style="width:460px;text-align:center;">
          <div class="label ${revAsk ? 'c-sage' : 'c-slate'}">ASK</div>
          <div class="hero ${revAsk ? 'c-sage' : 'c-slate'}" style="margin-top:8px;">${revAsk ? '108.3949' : '?'}</div>
        </div>
      </div>
    </div>`;
  };
})();
