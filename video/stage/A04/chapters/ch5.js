// CH 5 · BRANCH DESK & CASE (890.59 – 1335.57)
(function() {
  const A = window.A04;

  A.renderers[5] = function(t, stage) {
    // 1) N044 - N046 (890.59 - 937.51): Tiruppur €40,000 Export (HOLDs 899.57, 918.65)
    if (t < 937.51) {
      const sc = A.camScale(t, 890.59, 937.51, 1.024);
      const revSide = t >= 903.57;
      const revAmt = t >= 928.65;
      A.setNote(revAmt ? 'Tiruppur Credited' : revSide ? 'Bid · 92.8760' : 'Tiruppur Export', 1, revAmt ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">€40,000 Export · Bank Buys EUR</div>
        </div>
        <div class="card-box ${revAmt ? 'hi-sage' : revSide ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
          <div class="hero ${revAmt ? 'c-sage' : revSide ? 'c-amber' : 'c-slate'}">${revAmt ? '₹37,15,040' : revSide ? 'Bid · 92.8760 × 40,000' : 'Which Side?'}</div>
        </div>
      </div>`;
      return;
    }

    // 2) N046a - N046b (937.51 - 979.53): Coimbatore ¥20,00,000 Import (HOLD 956.63-968.63)
    if (t < 979.53) {
      const sc = A.camScale(t, 937.51, 979.53, 1.024);
      const rev = t >= 968.81;
      A.setNote(rev ? 'Ask · 57.2709' : 'Coimbatore Import', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:960px;text-align:center;">
          <div class="keyline c-ivory">¥20,00,000 · Bank Sells Yen</div>
          <div class="label c-slate" style="margin-top:6px;">57.2193 / 57.2709 per 100</div>
        </div>
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:960px;text-align:center;">
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '₹11,45,418' : 'Side & ₹ ?'}</div>
          ${rev ? `<div class="label c-ivory" style="margin-top:6px;">20,000 × 57.2709</div>` : ''}
        </div>
      </div>`;
      return;
    }

    // 3) N046c - N046g (979.53 - 1042.55): Reverse Cross (HOLD 998.39-1012.39) + Trap 85.60
    if (t < 1042.55) {
      const sc = A.camScale(t, 979.53, 1042.55, 1.024);
      if (t < 1012.63) {
        const s2 = t >= 989.27;
        A.setNote(s2 ? 'Find USD/INR' : 'Work Backwards', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="scene-wrap" style="gap:24px;">
            <div class="card-box ${s2 ? '' : 'hi-amber'}" style="width:460px;text-align:center;">
              <div class="label c-amber">EUR / INR</div>
              <div class="keyline c-ivory" style="margin-top:6px;">92.8760 / 92.9405</div>
            </div>
            ${s2 ? `<div class="card-box hi-sage" style="width:460px;text-align:center;">
              <div class="label c-sage">EUR / USD</div>
              <div class="keyline c-ivory" style="margin-top:6px;">1.0850 / 1.0855</div>
            </div>` : ''}
          </div>
          ${s2 ? `<div class="label c-amber">Find USD / INR · Bid &amp; Ask</div>` : `<div class="label c-slate">No Options</div>`}
        </div>`;
        return;
      }
      if (t < 1035.09) {
        const rev = t >= 1024.37;
        A.setNote(rev ? 'USD / INR Solved' : 'Same Side → ÷', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
            <div class="label ${rev ? 'c-sage' : 'c-amber'}">EUR IS BASE IN BOTH · CROSS SIDES</div>
            <div class="hero ${rev ? 'c-sage' : 'c-ivory'}" style="margin-top:10px;">${rev ? '85.5606 / 85.6594' : '92.876 ÷ 1.0855'}</div>
          </div>
        </div>`;
        return;
      }
      const pStrike = A.tw(t, 1037.5, 0.7);
      A.setNote('Trap Spotted', 1, '#E67A68');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:920px;text-align:center;">
          <div class="strike-wrap">
            <div class="hero c-coral">85.60</div>
            ${A.strikeSVG(pStrike)}
          </div>
          <div class="label c-ivory" style="margin-top:10px;">Bid ÷ Bid Looks Right · Trap!</div>
        </div>
      </div>`;
      return;
    }

    // 4) N046h - N046k (1042.55 - 1086.39): London Vostro ₹50,00,000 (HOLDs 1050.94, 1071.35)
    if (t < 1086.39) {
      const sc = A.camScale(t, 1042.55, 1086.39, 1.024);
      if (t < 1062.49) {
        const ans = t >= 1055.17;
        A.qaCard(stage, sc, 'Vostro Funding', '₹50L Vostro · Pays $ Into Nostro', 'TT Buying Rate', ans, 'sage');
        return;
      }
      const rev = t >= 1077.35;
      A.setNote(rev ? 'Dollars Required' : 'TT Buying Calc', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">85.60 − 0.08% = 85.5315</div>
        </div>
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '$58,458' : '50,00,000 ÷ 85.5315 = ?'}</div>
        </div>
      </div>`;
      return;
    }

    // 5) N046l - N046n (1086.39 - 1133.79): Branch Case Study Setup (Ludhiana £80k + Tokyo ¥15L)
    if (t < 1133.79) {
      const sc = A.camScale(t, 1086.39, 1133.79, 1.024);
      if (t < 1108.27) {
        const s2 = t >= 1094.61;
        A.setNote('Branch Case Study', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:460px;text-align:center;">
            <div class="label c-amber">LUDHIANA EXPORT</div>
            <div class="hero c-ivory" style="margin-top:8px;">${s2 ? '£80,000' : 'Case Deal 1'}</div>
          </div>
          <div class="card-box hi-amber" style="width:460px;text-align:center;">
            <div class="label c-amber">TOKYO IMPORT</div>
            <div class="hero c-ivory" style="margin-top:8px;">${s2 ? '¥15,00,000' : 'Case Deal 2'}</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Interbank Screen · 0.10%', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:310px;text-align:center;">
          <div class="label c-amber">USD/INR</div>
          <div class="tag32 c-ivory" style="margin-top:6px;">83.24 / 83.26</div>
        </div>
        <div class="card-box" style="width:310px;text-align:center;">
          <div class="label c-amber">GBP/USD</div>
          <div class="tag32 c-ivory" style="margin-top:6px;">1.2670 / 1.2680</div>
        </div>
        <div class="card-box" style="width:310px;text-align:center;">
          <div class="label c-amber">USD/JPY</div>
          <div class="tag32 c-ivory" style="margin-top:6px;">154.40 / 154.60</div>
        </div>
      </div>`;
      return;
    }

    // 6) N046o - N046p (1133.79 - 1179.87): Step 1 Interbank GBP/INR Bid (HOLD 1145.16-1157.16)
    if (t < 1179.87) {
      const sc = A.camScale(t, 1133.79, 1179.87, 1.024);
      const rev = t >= 1157.45;
      const rounded = t >= 1171.0;
      A.setNote(rounded ? 'Step 1 · 105.4651' : 'Step 1 · GBP/INR Bid', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">${rev ? '1.2670 × 83.2400' : 'Interbank GBP / INR Bid'}</div>
        </div>
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rounded ? '105.4651' : rev ? '105.46508' : '?'}</div>
        </div>
      </div>`;
      return;
    }

    // 7) N046q - N046r (1179.87 - 1238.09): Step 2 Customer TT Buying + Credit (HOLD 1192.49-1206.49)
    if (t < 1238.09) {
      const sc = A.camScale(t, 1179.87, 1238.09, 1.024);
      const revRate = t >= 1206.69;
      const revAmt = t >= 1227.5;
      A.setNote(revAmt ? 'Step 2 · Credited' : 'Step 2 · Less 0.10%', 1, revRate ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">${revRate ? '105.4651 × 0.999 = 105.3596' : 'Apply 0.10% Buying Margin · £80,000'}</div>
        </div>
        <div class="card-box ${revAmt ? 'hi-sage' : revRate ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
          <div class="hero ${revAmt ? 'c-sage' : revRate ? 'c-amber' : 'c-slate'}">${revAmt ? '₹84,28,768' : revRate ? '105.3596 × 80,000' : '₹ ?'}</div>
        </div>
      </div>`;
      return;
    }

    // 8) N046s - N046u (1238.09 - 1335.57): Step 3 Tokyo ¥15L Selling (HOLD 1257.00-1275.00)
    const sc = A.camScale(t, 1238.09, 1335.57, 1.024);
    const revIB = t >= 1275.25;
    const revCust = t >= 1303.09;
    const revAmt = t >= 1323.5;
    A.setNote(revAmt ? 'Step 3 · Debited' : revCust ? 'Add 0.10% Margin' : revIB ? 'Big ÷ Small' : 'Step 3 · Tokyo Yen', 1, revIB ? '#62C79B' : '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">${revCust ? '53.9249 × 1.001 = 53.9788' : revIB ? '83.26 ÷ 154.4 × 100 = 53.9249' : '¥15,00,000 · Selling + 0.10%'}</div>
      </div>
      <div class="card-box ${revAmt ? 'hi-sage' : revIB ? 'hi-amber' : ''}" style="width:960px;text-align:center;">
        <div class="hero ${revAmt ? 'c-sage' : revIB ? 'c-amber' : 'c-slate'}">${revAmt ? '₹8,09,682' : revCust ? '15,000 × 53.9788' : revIB ? '53.9249 / 100 JPY' : '₹ ?'}</div>
      </div>
    </div>`;
  };
})();
