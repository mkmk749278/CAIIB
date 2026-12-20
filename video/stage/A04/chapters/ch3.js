// CH 3 · RULE 2 · SAME SIDE (457.52 – 653.70)
(function() {
  const A = window.A04;

  A.renderers[3] = function(t, stage) {
    // 0) Chapter intro transition (457.52 - 457.98)
    if (t < 457.98) {
      A.setNote('Rule 2', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:860px;text-align:center;">
          <div class="hero c-amber">Rule 2 · Same Side</div>
        </div>
      </div>`;
      return;
    }

    // 1) N024 - N027a (457.98 - 512.34): USD/INR & USD/JPY Same Side Divides + Small Over Big For Bid
    if (t < 512.34) {
      const sc = A.camScale(t, 457.98, 512.34, 1.024);
      if (t < 472.14) {
        A.setNote('Same Side', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:450px;text-align:center;">
            <div class="keyline c-ivory"><span class="c-amber">USD</span> / INR</div>
            <div class="label c-slate" style="margin-top:8px;">85.60 / 85.62</div>
          </div>
          <div class="card-box hi-amber" style="width:450px;text-align:center;">
            <div class="keyline c-ivory"><span class="c-amber">USD</span> / JPY</div>
            <div class="label c-slate" style="margin-top:8px;">149.50 / 149.60</div>
          </div>
        </div>`;
        return;
      }
      if (t < 480.84) {
        A.setNote('Rule 2', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:920px;text-align:center;">
            <div class="hero c-sage">Same Side → ÷</div>
            <div class="label c-ivory" style="margin-top:8px;">(₹/$) ÷ (¥/$) = ₹ / ¥</div>
          </div>
        </div>`;
        return;
      }
      if (t < 498.94) {
        const why = t >= 490.82;
        A.setNote(why ? 'Smallest Answer' : 'Cross The Sides', 1, why ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
          <div class="card-box ${why ? 'hi-sage' : 'hi-amber'}" style="width:450px;text-align:center;">
            <div class="label ${why ? 'c-sage' : 'c-amber'}">${why ? 'SMALLEST BID' : 'BID'}</div>
            <div class="keyline c-ivory" style="margin-top:8px;">${why ? 'Small ₹ ÷ Big ¥' : '₹ Bid ÷ ¥ Ask'}</div>
          </div>
          <div class="card-box ${why ? '' : 'hi-sage'}" style="width:450px;text-align:center;">
            <div class="label ${why ? 'c-slate' : 'c-sage'}">ASK</div>
            <div class="keyline c-ivory" style="margin-top:8px;">₹ Ask ÷ ¥ Bid</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Keep This Hook', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">Small ÷ Big = Bid</div>
          <div class="label c-ivory" style="margin-top:8px;">Big ÷ Small = Ask</div>
        </div>
      </div>`;
      return;
    }

    // 2) N028 - N029a (512.34 - 547.64): Calculator Walkthrough JPY/INR per 100
    // HOLD N028: 519.82-527.82 | HOLD N029: 536.86-544.86
    if (t < 547.64) {
      const sc = A.camScale(t, 512.34, 547.64, 1.024);
      if (t < 530.28) {
        const rev = t >= 527.82;
        const lcd = rev ? '57.2193' : (t >= 516.8 ? '× 100' : t >= 515.0 ? '149.6' : '85.6');
        const key = rev ? '=' : (t >= 516.8 ? '×' : t >= 515.0 ? '÷' : '6');
        A.setNote(rev ? 'Bid Confirmed' : 'Per 100 Yen · Bid', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML(lcd, key)}
          <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
            <div class="label ${rev ? 'c-sage' : 'c-amber'}">100 JPY / INR BID</div>
            <div class="keyline c-ivory" style="margin-top:8px;">85.6 ÷ 149.6 × 100</div>
            <div class="hero ${rev ? 'c-sage' : 'c-slate'}" style="margin-top:10px;">${rev ? '57.2193' : '?'}</div>
          </div>
        </div>`;
        return;
      }
      const rev = t >= 544.86;
      const lcd = rev ? '57.2709' : (t >= 534.2 ? '× 100' : t >= 532.6 ? '149.5' : '85.62');
      const key = rev ? '=' : (t >= 534.2 ? '×' : t >= 532.6 ? '÷' : '2');
      A.setNote(rev ? 'Ask Confirmed' : 'Per 100 Yen · Ask', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${A.calcHTML(lcd, key)}
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
          <div class="label ${rev ? 'c-sage' : 'c-amber'}">100 JPY / INR ASK</div>
          <div class="keyline c-ivory" style="margin-top:8px;">85.62 ÷ 149.5 × 100</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}" style="margin-top:10px;">${rev ? '57.2709' : '?'}</div>
        </div>
      </div>`;
      return;
    }

    // 3) N030 - N030c (547.64 - 592.20): Bid > Ask Trap (HOLD 565.03-568.03) + Same Side Right + 2 Traps
    if (t < 592.20) {
      const sc = A.camScale(t, 547.64, 592.20, 1.024);
      if (t < 568.28) {
        const s2 = t >= 556.86;
        const pStrike = A.tw(t, 558.5, 0.7);
        A.setNote(s2 ? 'Bid < Ask Check' : 'Bid ÷ Bid Trap', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:940px;text-align:center;">
            <div class="strike-wrap">
              <div class="keyline c-coral">57.2575 / 57.2326</div>
              ${A.strikeSVG(pStrike)}
            </div>
            <div class="label c-ivory" style="margin-top:10px;">${s2 ? 'Bid > Ask · Impossible!' : 'Dividing Bid ÷ Bid'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 578.90) {
        A.setNote('Same Side Right', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;text-align:center;">
            <div class="keyline c-ivory">EUR/<span class="c-amber">USD</span> &amp; GBP/<span class="c-amber">USD</span></div>
            <div class="label c-sage" style="margin-top:10px;">Divide &amp; Cross → EUR/GBP</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Two Classic Traps', 1, '#E67A68');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:450px;text-align:center;">
          <div class="keyline c-coral">Trap 1</div>
          <div class="label c-ivory" style="margin-top:8px;">Bid ÷ Bid</div>
        </div>
        <div class="card-box hi-coral" style="width:450px;text-align:center;">
          <div class="keyline c-coral">Trap 2</div>
          <div class="label c-ivory" style="margin-top:8px;">Forgetting × 100 Yen</div>
        </div>
      </div>`;
      return;
    }

    // 4) N031 - N034 (592.20 - 630.44): 3 Quick Checks (HOLDs 599.67, 609.13, 622.31)
    const sc = A.camScale(t, 592.20, 653.70, 1.024);
    if (t < 606.20) {
      const ans = t >= 603.04;
      A.qaCard(stage, sc, 'Check 1 of 3', 'EUR/USD & USD/INR · × or ÷?', 'Multiply (Opposite)', ans, 'sage');
      return;
    }
    if (t < 616.00) {
      const ans = t >= 612.44;
      A.qaCard(stage, sc, 'Check 2 of 3', 'USD/INR & USD/JPY · × or ÷?', 'Divide (Same Side)', ans, 'sage');
      return;
    }
    if (t < 630.44) {
      const ans = t >= 626.48;
      A.qaCard(stage, sc, 'Check 3 of 3', 'JPY/INR Bid · Divide By?', 'Yen Ask (Bigger)', ans, 'sage');
      return;
    }

    // 5) N035 - N035a (630.44 - 653.70): Both Rules Summary + Forward Bridge
    if (t < 640.46) {
      A.setNote('Both Rules', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:460px;text-align:center;">
          <div class="label c-amber">OPPOSITE SIDES</div>
          <div class="keyline c-ivory" style="margin-top:8px;">× Like With Like</div>
        </div>
        <div class="card-box hi-sage" style="width:460px;text-align:center;">
          <div class="label c-sage">SAME SIDE</div>
          <div class="keyline c-ivory" style="margin-top:8px;">÷ Small Over Big</div>
        </div>
      </div>`;
      return;
    }
    A.setNote('Next Class Bridge', 1, '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Forward Quotes?</div>
        <div class="label c-ivory" style="margin-top:8px;">Same Two Cross Rules</div>
      </div>
    </div>`;
  };
})();
