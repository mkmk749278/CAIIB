// Chapter 5: Usance Bills & Tiruppur Branch Case (960.23 - 1402.68)
window.A05.renderers[5] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 960.23, 1402.68, 1.028);

  // N051 + HOLD (960.23 - 969.39): Sell at premium check
  if (t < 969.39) {
    A.qaCard(stage, sc, 'Quick Check', 'Sell At Premium: First or Last?', '', false);
    return;
  }

  // N052 (969.39 - 984.17): Last + $20k 60d after sight usance bill
  if (t < 984.17) {
    const buys = t >= 982.4;
    A.setNote(buys ? 'Bank Buys Today' : 'Last Date · Usance Bill', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${buys ? 'hi-sage' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="hero ${buys ? 'c-sage' : 'c-amber'}">$20,000 Bill</div>
        <div class="keyline c-ivory" style="margin-top:10px;">${buys ? '60d Sight · Bought Today' : '60 Days After Sight'}</div>
      </div>
    </div>`;
    return;
  }

  // N052a (984.17 - 990.33): Dollars come in later -> forward rate
  if (t < 990.33) {
    const showFwd = t >= 988.8;
    A.setNote('Bill Pricing', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${showFwd ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">USD Arrives Later</div>
        ${showFwd ? `<div class="hero c-sage" style="margin-top:8px;">Forward Rate</div>` : ''}
      </div>
    </div>`;
    return;
  }

  // N053 (990.33 - 997.17): Normal transit period
  if (t < 997.17) {
    A.setNote('Waiting Time', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Normal Transit Period</div>
        <div class="label c-ivory" style="margin-top:8px;">Bill Travels · Funds Return</div>
      </div>
    </div>`;
    return;
  }

  // N053a (997.17 - 1008.41): FEDAI 25 days non-LC FCY
  if (t < 1008.41) {
    A.setNote('FEDAI Rule', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">25 Days NTP</div>
        <div class="keyline c-ivory" style="margin-top:8px;">Non-LC FCY · Add To Usance</div>
      </div>
    </div>`;
    return;
  }

  // N053b (1008.41 - 1028.15): Other FEDAI NTPs
  if (t < 1028.15) {
    A.setNote('FEDAI NTPs', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
      <div class="card-box" style="width:900px;padding:12px 28px;display:flex;justify-content:space-between;align-items:center;">
        <div class="label c-ivory">INR Non-LC</div>
        <div class="keyline c-amber">20d</div>
      </div>
      <div class="card-box" style="width:900px;padding:12px 28px;display:flex;justify-content:space-between;align-items:center;opacity:${A.tw(t, 1013.5, 0.4)}">
        <div class="label c-ivory">INR LC</div>
        <div class="keyline c-amber">3/7/20d</div>
      </div>
      <div class="card-box hi-sage" style="width:900px;padding:12px 28px;display:flex;justify-content:space-between;align-items:center;opacity:${A.tw(t, 1021.0, 0.4)}">
        <div class="label c-ivory">UN Max</div>
        <div class="keyline c-sage">120d</div>
      </div>
    </div>`;
    return;
  }

  // N054 + HOLD (1028.15 - 1039.65): 60 + 25 = 85 days -> 2M or 3M?
  if (t < 1039.65) {
    A.qaCard(stage, sc, 'Rounding Check', '60 + 25 = 85 Days · Buy Prem: 2M or 3M?', '', false);
    return;
  }

  // N055 (1039.65 - 1046.89): Round down to 2 months
  if (t < 1046.89) {
    A.qaCard(stage, sc, 'Buy At Premium', '85 Days · Buy Prem?', 'Down → 2 Months', true, 'sage');
    return;
  }

  // N055a (1046.89 - 1055.09): At discount -> round up
  if (t < 1055.09) {
    const up = t >= 1049.6;
    A.setNote('Buy At Discount', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${up ? 'hi-sage' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="hero ${up ? 'c-sage' : 'c-amber'}">${up ? 'Round Up → Next Month' : 'At A Discount'}</div>
        ${up ? `<div class="keyline c-ivory" style="margin-top:8px;">Lower Rate · Bank's Favour</div>` : ''}
      </div>
    </div>`;
    return;
  }

  // N056 + HOLD (1055.09 - 1070.57): 85.96 * 0.9985 = ?
  if (t < 1070.57) {
    A.setNote('Bill Buying Rate', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:520px;text-align:center;">
        <div class="label c-slate">2M Bid · −0.15%</div>
        <div class="keyline c-amber" style="margin-top:10px;">85.96 × 0.9985 = ?</div>
      </div>
      ${A.calcHTML(t >= 1061.0 ? '85.96 × 0.9985' : '85.96', t >= 1061.0 ? '=' : '')}
    </div>`;
    return;
  }

  // N056a (1070.57 - 1073.25): 85.8311
  if (t < 1073.25) {
    A.setNote('Bill Buying Rate', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-sage">85.8311</div>
      </div>
    </div>`;
    return;
  }

  // N057 + HOLD (1073.25 - 1084.29): 85.8311 * $20,000 = ?
  if (t < 1084.29) {
    A.setNote('Rupee Payout', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">85.8311 × $20,000 = ?</div>
      </div>
    </div>`;
    return;
  }

  // N057a (1084.29 - 1092.35): ₹17,16,622 + 85d interest upfront
  if (t < 1092.35) {
    A.setNote('Exporter Payout', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">₹17,16,622</div>
        <div class="label c-ivory" style="margin-top:8px;">85-Day Interest Upfront</div>
      </div>
    </div>`;
    return;
  }

  // N057b (1092.35 - 1111.65): Quarter-paisa rounding
  if (t < 1111.65) {
    A.setNote('Quarter-Paisa Rounding', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="label c-amber">Nearest 0.0025</div>
        <div class="hero c-ivory" style="margin-top:10px;">68.4871 → 68.4875</div>
      </div>
    </div>`;
    return;
  }

  // N058 (1111.65 - 1119.23): Fixed due date exception
  if (t < 1119.23) {
    A.setNote('One Exception', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Fixed Due Date</div>
        <div class="hero c-coral" style="margin-top:10px;"><span class="strike-wrap">Transit Period${A.strikeSVG(A.tw(t, 1116.5, 0.45))}</span></div>
      </div>
    </div>`;
    return;
  }

  // N059 (1119.23 - 1128.95): Usance hook
  if (t < 1128.95) {
    A.setNote('Bill Rule', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="hand-big c-amber">Usance + Transit</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Bank's Favour · Then Margin</div>
      </div>
    </div>`;
    return;
  }

  // N059a (1128.95 - 1171.65): Tiruppur branch case board
  if (t < 1171.65) {
    if (t < 1151.0) {
      A.setNote('Tiruppur Branch Case', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;text-align:center;">
          <div class="keyline c-amber">Spot: 84.0000 / 84.0400</div>
          <div class="keyline c-ivory" style="margin-top:10px;">6M: INR 6% · USD 2%</div>
        </div>
      </div>`;
    } else {
      A.setNote('Tiruppur Board', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">2M: 0.32/0.36 · 3M: 0.48/0.52</div>
        </div>
        <div class="card-box hi-amber" style="width:940px;text-align:center;">
          <div class="keyline c-amber">Buy 0.15% · Sell 0.10%</div>
        </div>
      </div>`;
    }
    return;
  }

  // N059b + HOLD (1171.65 - 1201.29): Step 1 question
  if (t < 1201.29) {
    A.qaCard(stage, sc, 'Tiruppur · Step 1', 'Spot 84.00 · 6M IRP Rate & ₹ Prem?', '', false);
    return;
  }

  // N059c (1201.29 - 1231.67): Step 1 reveal
  if (t < 1231.67) {
    A.setNote('Step 1 · 6M IRP', 1, '#62C79B');
    const showPrem = t >= 1224.0;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">84 × 1.03 ÷ 1.01 = 85.6634</div>
      </div>
      ${showPrem ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Premium: ₹1.6634</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N059d + HOLD (1231.67 - 1256.73): Step 2 question
  if (t < 1256.73) {
    A.qaCard(stage, sc, 'Tiruppur · Step 2', '$30k · 60d Non-LC: Days & Month?', '', false);
    return;
  }

  // N059e (1256.73 - 1276.51): Step 2 reveal
  if (t < 1276.51) {
    A.setNote('Step 2 · Waiting Days', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">60 + 25 = 85 Days</div>
      </div>
      <div class="card-box hi-sage" style="width:920px;text-align:center;opacity:${A.tw(t, 1270.0, 0.4)}">
        <div class="hero c-sage">2-Month Bid</div>
      </div>
    </div>`;
    return;
  }

  // N059f + HOLD (1276.51 - 1299.91): Step 3 question
  if (t < 1299.91) {
    A.qaCard(stage, sc, 'Tiruppur · Step 3', 'Bill Buying Rate & ₹ Payout?', '', false);
    return;
  }

  // N059g (1299.91 - 1336.77): Step 3 reveal
  if (t < 1336.77) {
    A.setNote('Step 3 · Exporter Payout', 1, '#62C79B');
    const showPay = t >= 1326.0;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">84.32 × 0.9985 = 84.1935</div>
      </div>
      ${showPay ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">₹25,25,805</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N059h + HOLD (1336.77 - 1366.53): Step 4 question
  if (t < 1366.53) {
    A.qaCard(stage, sc, 'Tiruppur · Step 4', 'Pay $10k · 3rd Month: Rate & Cost?', '', false);
    return;
  }

  // N059i (1366.53 - 1402.68): Step 4 reveal
  A.setNote('Step 4 · 3M Selling', 1, '#62C79B');
  const showCost = t >= 1393.0;
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
    <div class="card-box hi-amber" style="width:940px;text-align:center;">
      <div class="keyline c-ivory">84.56 × 1.001 = 84.6446</div>
    </div>
    ${showCost ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
      <div class="hero c-sage">₹8,46,446</div>
    </div>` : ''}
  </div>`;
};
