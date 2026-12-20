// CH 6: Tiruppur Answer, 6 Past-Exam Questions, 3-Node Map & OfficerOS End Card (1140.927 - 1398.447)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds, ZERO lesson codes on end card!
window.A08.renderers[6] = function(t, stage) {
  const A = window.A08;

  // N062 (1140.927 - 1151.967): Back to Tiruppur — Confirmed LC
  if (t < 1151.967) {
    const sc = A.camScale(t, 1140.927, 1151.967, 1.03);
    const conf = t >= 1147.2;
    A.setNote('Tiruppur Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">${conf ? 'Confirmed LC' : 'The Third Way'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${conf ? 'Two banks promise · $60,000 safe' : 'Neither ship first nor cash first'}</div>
      </div>
    </div>`;
    return;
  }

  // N062a (1151.967 - 1156.667): 6 Past-Exam Questions Intro
  if (t < 1156.667) {
    const sc = A.camScale(t, 1151.967, 1156.667, 1.03);
    A.setNote('Exam Round', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-ivory">6 Exam Questions</div>
      </div>
    </div>`;
    return;
  }

  // N062b + HOLD (1156.667 - 1172.127): Q1 — NOT a party to LC? (NO SPOILER)
  if (t < 1172.127) {
    const sc = A.camScale(t, 1156.667, 1172.127, 1.03);
    A.qaCard(stage, sc, 'Q1 / 6', 'NOT an LC party: Issuing · Confirming · Reimbursing · Collecting?', '', false, 'amber');
    return;
  }

  // N062c (1172.127 - 1179.507): Q1 Answer — Collecting Bank (URC 522)
  if (t < 1179.507) {
    const sc = A.camScale(t, 1172.127, 1179.507, 1.03);
    A.qaCard(stage, sc, 'Q1', 'URC 522 Collection', 'Collecting Bank', true, 'sage');
    return;
  }

  // N062d + HOLD (1179.507 - 1192.967): Q2 — SWIFT code for LC issue? (NO SPOILER)
  if (t < 1192.967) {
    const sc = A.camScale(t, 1179.507, 1192.967, 1.03);
    A.qaCard(stage, sc, 'Q2 / 6', 'SWIFT code to issue a documentary LC?', '', false, 'amber');
    return;
  }

  // N062e (1192.967 - 1198.227): Q2 Answer — MT700
  if (t < 1198.227) {
    const sc = A.camScale(t, 1192.967, 1198.227, 1.03);
    A.qaCard(stage, sc, 'Q2', 'SWIFT LC Issue', 'MT700', true, 'sage');
    return;
  }

  // N062f + HOLD (1198.227 - 1221.607): Q3 — Statement check (NO SPOILER)
  if (t < 1221.607) {
    const sc = A.camScale(t, 1198.227, 1221.607, 1.025);
    const s2 = t >= 1205.0;
    const s3 = t >= 1210.0;
    A.setNote('Q3 / 6', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">1. Deferred → Future Date</div>
      </div>
      <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:900px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">2. Draft Drawn on Buyer</div>
      </div>
      <div class="card-box ${s3 ? 'hi-amber' : ''}" style="width:900px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">3. Honour = Definite Promise</div>
      </div>
    </div>`;
    return;
  }

  // N062g (1221.607 - 1231.307): Q3 Answer — Only 1 & 3
  if (t < 1231.307) {
    const sc = A.camScale(t, 1221.607, 1231.307, 1.03);
    A.qaCard(stage, sc, 'Q3', 'Deferred = No Draft', 'Only 1 & 3', true, 'sage');
    return;
  }

  // N062h + 12s HOLD (1231.307 - 1263.147): Q4 Calculator — INPUTS ONLY during hold (ZERO SPOILER!)
  if (t < 1263.147) {
    const sc = A.camScale(t, 1231.307, 1263.147, 1.02);
    A.setNote('Q4 / 6', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:480px;text-align:center;">
        <div class="label c-amber">No Warehouse Receipt</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Type & Max Advance?</div>
      </div>
      ${A.calcHTML('90000 × 0.15', '×')}
    </div>`;
    return;
  }

  // N062i (1263.147 - 1272.227): Q4 Answer — Red Clause · $13,500
  if (t < 1272.227) {
    const sc = A.camScale(t, 1263.147, 1272.227, 1.02);
    A.setNote('Q4', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:480px;text-align:center;">
        <div class="label c-sage">Red Clause LC</div>
        <div class="hero c-sage" style="margin-top:8px;">$13,500</div>
      </div>
      ${A.calcHTML('13500', '=')}
    </div>`;
    return;
  }

  // N062j + HOLD (1272.227 - 1285.747): Q5 — Non-transferable LC, pay supplier? (NO SPOILER)
  if (t < 1285.747) {
    const sc = A.camScale(t, 1272.227, 1285.747, 1.03);
    A.qaCard(stage, sc, 'Q5 / 6', 'Non-transferable · Pay Nashik supplier?', '', false, 'amber');
    return;
  }

  // N062k (1285.747 - 1292.247): Q5 Answer — YES · Art 39 Assignment of Proceeds
  if (t < 1292.247) {
    const sc = A.camScale(t, 1285.747, 1292.247, 1.03);
    A.qaCard(stage, sc, 'Q5', 'Art. 39 · Money Only', 'YES · Assign Proceeds', true, 'sage');
    return;
  }

  // N062l + HOLD (1292.247 - 1311.027): Q6 — Faulty bearings, docs comply, no court order (NO SPOILER)
  if (t < 1311.027) {
    const sc = A.camScale(t, 1292.247, 1311.027, 1.03);
    A.qaCard(stage, sc, 'Q6 / 6', 'Faulty goods · Docs comply · No court order?', '', false, 'amber');
    return;
  }

  // N062m (1311.027 - 1322.687): Q6 Answer — Honour / Pay (only court stay stops)
  if (t < 1322.687) {
    const sc = A.camScale(t, 1311.027, 1322.687, 1.03);
    const stay = t >= 1317.0;
    A.qaCard(stage, sc, 'Q6', stay ? 'Stop Only On' : 'Bank Must', stay ? 'Court Stay Order' : 'Honour & Pay', true, 'sage');
    return;
  }

  // N066 + HOLD (1322.687 - 1332.207): Closing Map Node 1 — Parties? (NO SPOILER)
  if (t < 1332.207) {
    const sc = A.camScale(t, 1322.687, 1332.207, 1.03);
    A.qaCard(stage, sc, 'Board 1 / 3', 'Parties · Who promises?', '', false, 'amber');
    return;
  }

  // N066a + HOLD (1332.207 - 1348.467): Node 1 Answer -> Node 2 Types? (NO SPOILER in hold!)
  if (t < 1348.467) {
    const sc = A.camScale(t, 1332.207, 1348.467, 1.03);
    if (t < 1341.0) {
      A.qaCard(stage, sc, 'Node 1', 'LC Parties', 'Issuing + Confirming Promise', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Board 2 / 3', 'Payment & Special Types?', '', false, 'amber');
    }
    return;
  }

  // N067 + HOLD (1348.467 - 1363.387): Node 2 Answer -> Node 3 Risks? (NO SPOILER in hold!)
  if (t < 1363.387) {
    const sc = A.camScale(t, 1348.467, 1363.387, 1.03);
    if (t < 1356.0) {
      A.qaCard(stage, sc, 'Node 2', 'LC Types', '4 Settlement · 5 Special', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Board 3 / 3', 'What are the 4 Risks?', '', false, 'amber');
    }
    return;
  }

  // N067a (1363.387 - 1372.227): Node 3 Answer — Documents pay, never the goods
  if (t < 1372.227) {
    const sc = A.camScale(t, 1363.387, 1372.227, 1.03);
    const whole = t >= 1368.5;
    A.qaCard(stage, sc, 'Node 3', whole ? 'Whole Board' : 'LC Risks', whole ? 'Parties · Types · Risks' : 'Docs · Bank · Fraud · Red', true, 'sage');
    return;
  }

  // FINAL ~26.2s (1372.227 - 1398.447): STRICTLY .endscreen-safe, every sub-beat < 4.5s, ZERO lesson codes!
  A.setNote('', 0);
  A.setDock([]);

  // N068 (1372.227 - 1378.787): Homework — split at 1375.5
  if (t < 1378.787) {
    const glow = t >= 1375.5;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-sage">Homework</div>
      <div class="keyline c-ivory">${glow ? '3 Lanes · Promise Badges' : 'Draw the Relay'}</div>
    </div>`;
    return;
  }

  // N069 (1378.787 - 1386.127): Next class — split at 1382.4
  if (t < 1386.127) {
    const glow = t >= 1382.4;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-amber">Next Class</div>
      <div class="keyline c-ivory">${glow ? 'Days to Examine Docs' : 'UCP 600 Articles'}</div>
    </div>`;
    return;
  }

  // N070 (1386.127 - 1392.937): Keep the 4 hooks — split at 1389.5
  if (t < 1392.937) {
    const glow = t >= 1389.5;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-sage">On Your Desk</div>
      <div class="keyline c-ivory">${glow ? 'Examine Docs Next Time' : 'Keep the 4 Hooks'}</div>
    </div>`;
    return;
  }

  // N070a (1392.937 - 1398.447): OfficerOS End Card — split at 1395.6, ZERO lesson codes!
  const glow = t >= 1395.6;
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:16px;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="label c-amber">OfficerOS</div>
  </div>`;
};
