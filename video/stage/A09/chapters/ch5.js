// CH 5: Getting the Money Back (1057.650 - 1219.890)
window.A09.renderers[5] = function(t, stage) {
  const A = window.A09;

  // N076 + HOLD (1057.65 - 1064.05): Which date never moves? (NO SPOILER)
  if (t < 1064.05) {
    const sc = A.camScale(t, 1057.65, 1064.05, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Which date never moves?', '', false, 'amber');
    return;
  }

  // N077 + HOLD (1064.05 - 1075.07): Latest shipment date -> Indian bank paid, needs USD from Hamburg (NO SPOILER)
  if (t < 1075.07) {
    const sc = A.camScale(t, 1064.05, 1075.07, 1.03);
    if (t < 1067.2) {
      A.qaCard(stage, sc, 'Art. 29(c)', 'Fixed Date', 'Latest Shipment Date', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Reimbursement', 'How does India collect USD from Hamburg?', '', false, 'amber');
    }
    return;
  }

  // N078 (1075.07 - 1082.65): Hamburg Nostro in New York
  if (t < 1082.65) {
    const sc = A.camScale(t, 1075.07, 1082.65, 1.03);
    A.setNote('Nostro Account', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.nostroSVG({ active: 2, showAuth: true, title: 'USD Nostro in New York', sub: 'Reimbursing Bank' })}
    </div>`;
    return;
  }

  // N079 (1082.65 - 1095.41): URR 725 (ICC, 1 Oct 2008, applies when authorisation says so)
  if (t < 1095.41) {
    const sc = A.camScale(t, 1082.65, 1095.41, 1.03);
    const d2 = t >= 1089.0;
    A.setNote('URR 725', 1, '#62C79B');
    A.setDock([{ text: 'ICC URR 725', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero-xl c-sage">URR 725</div>
        <div class="label c-ivory" style="margin-top:6px;">${d2 ? 'Applies when authorisation says so' : 'ICC · Effective 1 Oct 2008'}</div>
      </div>
    </div>`;
    return;
  }

  // N079a (1095.41 - 1116.80): No-options Dec 2023 & Dec 2026; trap URR 400 X -> URR 725 check
  if (t < 1116.80) {
    const sc = A.camScale(t, 1095.41, 1116.80, 1.03);
    const trap = t >= 1106.0;
    A.setNote('No-Options Trap', 1, '#E67A68');
    A.setDock([{ text: 'DEC 2023 & DEC 2026', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box ${trap ? 'hi-coral' : ''}" style="width:420px;text-align:center;opacity:${trap ? '1' : '0.45'};">
        <div class="hero c-coral">URR 400 ✗</div>
        <div class="tag32 c-slate">Trap number</div>
      </div>
      <div class="card-box hi-sage" style="width:420px;text-align:center;">
        <div class="hero c-sage">URR 725 ✓</div>
        <div class="tag32 c-ivory">Reimbursement</div>
      </div>
    </div>`;
    return;
  }

  // N080 (1116.80 - 1127.59): Issuing (Hamburg), Claiming (India), Reimbursing (NY), Authorisation
  if (t < 1127.59) {
    const sc = A.camScale(t, 1116.80, 1127.59, 1.025);
    const act = t < 1120.5 ? 1 : t < 1124.0 ? 3 : 2;
    A.setNote('Three Banks', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.nostroSVG({ active: act, showAuth: true, showClaim: t >= 1121.0, title: 'Issuing · Reimbursing · Claiming', sub: 'Authorisation' })}
    </div>`;
    return;
  }

  // N081 (1127.59 - 1134.95): Authorisation separate from LC
  if (t < 1134.95) {
    const sc = A.camScale(t, 1127.59, 1134.95, 1.03);
    A.setNote('Separate Contract', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:430px;text-align:center;">
        <div class="keyline c-amber">Authorisation</div>
      </div>
      <div class="hero c-slate">≠</div>
      <div class="card-box" style="width:430px;text-align:center;">
        <div class="keyline c-ivory">The LC</div>
      </div>
    </div>`;
    return;
  }

  // N082 + HOLD (1134.95 - 1141.01): Does NY check documents? (NO SPOILER)
  if (t < 1141.01) {
    const sc = A.camScale(t, 1134.95, 1141.01, 1.03);
    A.qaCard(stage, sc, 'Reimbursing Bank', 'Does New York check the documents?', '', false, 'amber');
    return;
  }

  // N083 (1141.01 - 1150.75): No! Never gets them, ignores LC, no compliance certificate
  if (t < 1150.75) {
    const sc = A.camScale(t, 1141.01, 1150.75, 1.025);
    A.setNote('No Docs Checked', 1, '#62C79B');
    A.setDock([{ text: 'NO DOCS', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.nostroSVG({ active: 2, showAuth: true, showClaim: true, noDocs: true, title: 'Never Checks Docs', sub: 'Ignores LC' })}
    </div>`;
    return;
  }

  // N084 (1150.75 - 1156.07): Bound only under its own reimbursement undertaking
  if (t < 1156.07) {
    const sc = A.camScale(t, 1150.75, 1156.07, 1.03);
    A.setNote('Undertaking', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Own Undertaking</div>
        <div class="label c-ivory" style="margin-top:8px;">Bound only if it issues one</div>
      </div>
    </div>`;
    return;
  }

  // N085 + HOLD (1156.07 - 1174.33): URR max 3 banking days; charges to issuing bank
  if (t < 1174.33) {
    const sc = A.camScale(t, 1156.07, 1174.33, 1.03);
    const chg = t >= 1164.0;
    A.setNote('URR 725 Clock', 1, '#62C79B');
    A.setDock([{ text: 'MAX 3 BANKING DAYS', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero-xl c-sage">3 Banking Days</div>
        <div class="label c-ivory" style="margin-top:6px;">${chg ? 'Charges → Issuing bank' : 'Max to process claim'}</div>
      </div>
    </div>`;
    return;
  }

  // N085a (1174.33 - 1184.81): Art. 7 no expiry date; Art. 11(b) future claim <= 10 banking days early
  if (t < 1184.81) {
    const sc = A.camScale(t, 1174.33, 1184.81, 1.03);
    A.setNote('Art. 7 & 11(b)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="keyline c-amber">Art. 7</div>
        <div class="label c-ivory">No expiry date</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="keyline c-sage">Art. 11(b)</div>
        <div class="label c-ivory">≤ 10 days early</div>
      </div>
    </div>`;
    return;
  }

  // N086 (1184.81 - 1191.89): UCP Art. 13 issuing bank stays liable
  if (t < 1191.89) {
    const sc = A.camScale(t, 1184.81, 1191.89, 1.03);
    A.setNote('UCP Art. 13', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Issuing Bank Liable</div>
        <div class="label c-amber" style="margin-top:8px;">If NY fails to pay · Art. 13</div>
      </div>
    </div>`;
    return;
  }

  // N087 + HOLD (1191.89 - 1200.07): Check 1 — Reimbursing bank checks docs? (NO SPOILER)
  if (t < 1200.07) {
    const sc = A.camScale(t, 1191.89, 1200.07, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'Does reimbursing bank check docs?', '', false, 'amber');
    return;
  }

  // N088 + HOLD (1200.07 - 1209.33): No ✓ -> Check 2 Days to process claim: 3 or 5? (NO SPOILER)
  if (t < 1209.33) {
    const sc = A.camScale(t, 1200.07, 1209.33, 1.03);
    if (t < 1202.5) {
      A.qaCard(stage, sc, 'Check 1', 'Reimbursing Bank', 'No ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Days to process claim: 3 or 5?', '', false, 'amber');
    }
    return;
  }

  // N089 (1209.33 - 1219.89): URR 3 · UCP 5 ✓
  const sc = A.camScale(t, 1209.33, 1219.89, 1.03);
  A.setDock([{ text: 'URR 3 · UCP 5', tone: 'sage' }]);
  A.qaCard(stage, sc, 'Check 2', 'Two Clocks', 'URR 3 · UCP 5', true, 'sage');
};
