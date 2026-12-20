// CH 5: What Can Go Wrong — 4 Risks, Fraud Exception & Court Stay Order (1041.987 - 1140.927)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds!
window.A08.renderers[5] = function(t, stage) {
  const A = window.A08;

  // N056 + HOLD (1041.987 - 1050.167): Recall — Transferable how many times? (NO SPOILER)
  if (t < 1050.167) {
    const sc = A.camScale(t, 1041.987, 1050.167, 1.03);
    A.qaCard(stage, sc, 'Recall Check', 'Transferable LC · How many times?', '', false, 'amber');
    return;
  }

  // N057 (1050.167 - 1065.107): Once -> Risk 1: Discrepant Documents
  if (t < 1065.107) {
    const sc = A.camScale(t, 1050.167, 1065.107, 1.03);
    if (t < 1052.0) {
      A.qaCard(stage, sc, 'Transferable', 'How Many Times?', 'ONCE', true, 'sage');
    } else {
      const fix = t >= 1058.5;
      A.setNote('Risk 1 / 4', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:920px;text-align:center;">
          <div class="hero c-ivory">1. Discrepant Docs</div>
          <div class="label c-amber" style="margin-top:8px;">${fix ? 'Fix before expiry · or · Buyer waiver' : 'Bank may refuse payment'}</div>
        </div>
      </div>`;
    }
    return;
  }

  // N058 (1065.107 - 1072.527): Risk 2: Issuing Bank / Country Risk
  if (t < 1072.527) {
    const sc = A.camScale(t, 1065.107, 1072.527, 1.03);
    A.setNote('Risk 2 / 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">2. Bank / Country Risk</div>
        <div class="label c-sage" style="margin-top:8px;">Covered by Confirmation</div>
      </div>
    </div>`;
    return;
  }

  // N059 (1072.527 - 1088.347): Risk 3: Fraud Exception (Narrow)
  if (t < 1088.347) {
    const sc = A.camScale(t, 1072.527, 1088.347, 1.03);
    const fraud = t >= 1080.0;
    A.setNote('Risk 3 / 4', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${fraud ? 'Narrow Fraud Exception' : '3. Bad Goods Dispute'}</div>
        <div class="label c-amber" style="margin-top:8px;">${fraud ? 'Clear fraud · Irretrievable harm' : 'Buyer cannot stop payment'}</div>
      </div>
    </div>`;
    return;
  }

  // N059a (1088.347 - 1102.627): Operational Twist — Court Stay Order / Injunction
  if (t < 1102.627) {
    const sc = A.camScale(t, 1088.347, 1102.627, 1.03);
    const hold = t >= 1095.5;
    A.setNote('Court Injunction', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Court Stay Order</div>
        <div class="label c-ivory" style="margin-top:8px;">${hold ? 'Bank MUST hold payment' : 'Cannot ignore injunction'}</div>
      </div>
    </div>`;
    return;
  }

  // N060 (1102.627 - 1109.527): Risk 4: Unpaid Red-Clause Advance
  if (t < 1109.527) {
    const sc = A.camScale(t, 1102.627, 1109.527, 1.03);
    A.setNote('Risk 4 / 4', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="hero c-ivory">4. Unpaid Red Advance</div>
        <div class="label c-amber" style="margin-top:8px;">Borne by Issuing Bank & Buyer</div>
      </div>
    </div>`;
    return;
  }

  // N060a + HOLD (1109.527 - 1116.087): Check 1 — What risk does confirmation cover? (NO SPOILER)
  if (t < 1116.087) {
    const sc = A.camScale(t, 1109.527, 1116.087, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'Which risk does confirmation cover?', '', false, 'amber');
    return;
  }

  // N061 + HOLD (1116.087 - 1129.647): Issuing bank/country -> Check 2 (NO SPOILER in hold)
  if (t < 1129.647) {
    const sc = A.camScale(t, 1116.087, 1129.647, 1.03);
    if (t < 1118.5) {
      A.qaCard(stage, sc, 'Check 1', 'Confirmation Covers', 'Issuing Bank & Country Risk', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Poor goods · Docs comply · Stop pay?', '', false, 'amber');
    }
    return;
  }

  // N061a (1129.647 - 1140.927): NO · Documents pay, never the goods
  const sc = A.camScale(t, 1129.647, 1140.927, 1.03);
  const takeaway = t >= 1134.5;
  A.qaCard(stage, sc, 'Check 2', takeaway ? 'One Rule' : 'Can Buyer Stop?', takeaway ? 'Get the Documents Right' : 'NO · Documents Pay', true, 'sage');
};
