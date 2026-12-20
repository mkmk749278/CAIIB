// CH 2: The Checking Clock (208.880 - 478.340)
window.A09.renderers[2] = function(t, stage) {
  const A = window.A09;

  // N018 + HOLD (208.88 - 215.90): Which shelf holds checking? (NO SPOILER)
  if (t < 215.90) {
    const sc = A.camScale(t, 208.88, 215.90, 1.03);
    A.qaCard(stage, sc, 'Checking Clock', 'Which shelf holds checking?', '', false, 'amber');
    return;
  }

  // N019 (215.90 - 221.94): Articles 14–16 + Presentation
  if (t < 221.94) {
    const sc = A.camScale(t, 215.90, 221.94, 1.03);
    A.setNote('Articles 14–16', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 0, title: 'Presentation', sub: 'Handing docs to bank' })}
    </div>`;
    return;
  }

  // N020 + HOLD (221.94 - 228.44): Which banks check them? (NO SPOILER)
  if (t < 228.44) {
    const sc = A.camScale(t, 221.94, 228.44, 1.03);
    A.qaCard(stage, sc, 'Scrutiny Desk', 'Which banks check the documents?', '', false, 'amber');
    return;
  }

  // N021 (228.44 - 236.28): Nominated · Confirming · Issuing
  if (t < 236.28) {
    const sc = A.camScale(t, 228.44, 236.28, 1.03);
    const b2 = t >= 232.5;
    const b3 = t >= 234.5;
    A.setNote('Three Checkers', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:290px;text-align:center;">
        <div class="keyline c-amber">Nominated</div>
      </div>
      <div class="card-box ${b2 ? 'hi-sage' : ''}" style="width:290px;text-align:center;opacity:${b2 ? '1' : '0.3'};">
        <div class="keyline c-sage">Confirming</div>
      </div>
      <div class="card-box ${b3 ? 'hi-sage' : ''}" style="width:290px;text-align:center;opacity:${b3 ? '1' : '0.3'};">
        <div class="keyline c-ivory">Issuing</div>
      </div>
    </div>`;
    return;
  }

  // N022 (236.28 - 240.44): Art. 14(a) — on their face, never the goods
  if (t < 240.44) {
    const sc = A.camScale(t, 236.28, 240.44, 1.03);
    A.setNote('Art. 14(a)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Documents Alone</div>
        <div class="label c-slate" style="margin-top:8px;">On their face · Never goods</div>
      </div>
    </div>`;
    return;
  }

  // N023 (240.44 - 250.18): Complying presentation = LC + UCP + ISBP
  if (t < 250.18) {
    const sc = A.camScale(t, 240.44, 250.18, 1.03);
    const p3 = t >= 247.0;
    A.setNote('Complying', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:290px;text-align:center;"><div class="keyline c-ivory">LC Terms</div></div>
      <div class="card-box hi-amber" style="width:290px;text-align:center;"><div class="keyline c-ivory">UCP 600</div></div>
      <div class="card-box ${p3 ? 'hi-sage' : ''}" style="width:290px;text-align:center;"><div class="keyline c-sage">ISBP</div></div>
    </div>`;
    return;
  }

  // N024 + HOLD (250.18 - 260.94): 5 calendar days or 5 banking days? (NO SPOILER)
  if (t < 260.94) {
    const sc = A.camScale(t, 250.18, 260.94, 1.03);
    A.qaCard(stage, sc, 'The Clock', '5 calendar days, or 5 banking days?', '', false, 'amber');
    return;
  }

  // N025 (260.94 - 274.76): 5 banking days, one single notice
  if (t < 274.76) {
    const sc = A.camScale(t, 260.94, 274.76, 1.03);
    const rule = t >= 265.5;
    A.setNote('Art. 14(b)', 1, '#62C79B');
    A.setDock([{ text: '5 BANKING DAYS', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">5 Banking Days</div>
        <div class="label c-ivory" style="margin-top:8px;">${rule ? 'One single notice · Bank open' : 'Following day of presentation'}</div>
      </div>
    </div>`;
    return;
  }

  // N026 (274.76 - 283.38): Thu -> Fri 1, Mon 2, Tue 3, Wed 4, Thu 5 (fills slot by slot!)
  if (t < 283.38) {
    const sc = A.camScale(t, 274.76, 283.38, 1.025);
    let filled = 0;
    let sub = 'Presented Thu';
    if (t >= 281.5) { filled = 5; sub = 'Day 5: Thu'; }
    else if (t >= 280.3) { filled = 4; sub = 'Day 4: Wed'; }
    else if (t >= 279.0) { filled = 3; sub = 'Day 3: Tue'; }
    else if (t >= 277.8) { filled = 2; sub = 'Day 2: Mon'; }
    else if (t >= 276.3) { filled = 1; sub = 'Day 1: Fri'; }
    A.setNote('Count 5 Slots', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled, tone: filled === 5 ? 'sage' : 'amber', title: 'Thu Presentation', sub })}
    </div>`;
    return;
  }

  // N026a (283.38 - 320.10): Art. 33 banking hours — Mon 2 Sep 5:30 PM -> Tue 3 -> Mon 9!
  if (t < 320.10) {
    const sc = A.camScale(t, 283.38, 320.10, 1.02);
    A.setNote('Art. 33 · Hours', 1, '#E8B05C');
    A.setDock([{ text: 'Art. 33 · Banking Hours', tone: 'amber' }]);
    let states = ['expiry','idle','idle','idle','idle','closed','idle'];
    let title = 'Mon 2 Sep · 5:30 PM';
    let sub = 'Branch 9 to 5';
    if (t >= 316.0) { states = ['closed','ship','valid','valid','valid','closed','valid']; title = 'Day 5: Mon 9 Sep'; sub = 'Skip Sun 8'; }
    else if (t >= 312.5) { states = ['closed','ship','valid','valid','valid','closed','idle']; title = 'Day 4: Sat 7 Sep'; sub = 'Skip Sun 8'; }
    else if (t >= 309.5) { states = ['closed','ship','valid','valid','valid','idle','idle']; title = 'Day 3: Fri 6 Sep'; sub = 'Counting banking days'; }
    else if (t >= 307.0) { states = ['closed','ship','valid','valid','idle','idle','idle']; title = 'Day 2: Thu 5 Sep'; sub = 'Counting banking days'; }
    else if (t >= 304.5) { states = ['closed','ship','valid','idle','idle','idle','idle']; title = 'Day 1: Wed 4 Sep'; sub = 'Only Sundays shut'; }
    else if (t >= 297.0) { states = ['closed','ship','idle','idle','idle','idle','idle']; title = 'Presented Tue 3 Sep'; sub = 'After hours → Next day'; }
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.calStripSVG({ states, arrowFrom: t >= 297.0 && t < 304.5 ? 0 : -1, arrowTo: t >= 297.0 && t < 304.5 ? 1 : -1, title, sub })}
    </div>`;
    return;
  }

  // N026b (320.10 - 330.58): Two classic traps
  if (t < 330.58) {
    const sc = A.camScale(t, 320.10, 330.58, 1.03);
    const t2 = t >= 325.5;
    A.setNote('Two Traps', 1, '#E67A68');
    A.setDock([{ text: 'TRAP', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="keyline c-coral">${t2 ? 'Starting Mon After Hours ✗' : 'Counting Calendar Days ✗'}</div>
        <div class="label c-slate" style="margin-top:8px;">Banking days · After hours rolls</div>
      </div>
    </div>`;
    return;
  }

  // N027 (330.58 - 338.96): Expiry inside 5 days -> no change
  if (t < 338.96) {
    const sc = A.camScale(t, 330.58, 338.96, 1.03);
    A.setNote('Expiry Rule', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 5, tone: 'sage', title: 'Expiry Inside 5 Days', sub: 'Still gets all 5' })}
    </div>`;
    return;
  }

  // N028 (338.96 - 346.22): UCP 500 (<=7) -> UCP 600 (max 5)
  if (t < 346.22) {
    const sc = A.camScale(t, 338.96, 346.22, 1.03);
    A.setNote('500 vs 600', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box" style="width:420px;text-align:center;opacity:0.6;">
        <div class="label c-slate">UCP 500</div>
        <div class="keyline c-slate">≤ 7 Banking Days</div>
      </div>
      <div class="card-box hi-sage" style="width:420px;text-align:center;">
        <div class="label c-sage">UCP 600</div>
        <div class="keyline c-sage">Firm Max 5</div>
      </div>
    </div>`;
    return;
  }

  // N029 (346.22 - 355.40): Art. 14(d) — need not be identical, must not conflict
  if (t < 355.40) {
    const sc = A.camScale(t, 346.22, 355.40, 1.03);
    A.setNote('Art. 14(d)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Must Not Conflict</div>
        <div class="label c-slate" style="margin-top:8px;">Need not be identical</div>
      </div>
    </div>`;
    return;
  }

  // N030 (355.40 - 362.38): Art. 14(h) — non-documentary condition ignored
  if (t < 362.38) {
    const sc = A.camScale(t, 355.40, 362.38, 1.03);
    A.setNote('Art. 14(h)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">No Document Named</div>
        <div class="label c-sage" style="margin-top:8px;">Condition is ignored</div>
      </div>
    </div>`;
    return;
  }

  // N031 + HOLD (362.38 - 370.82): Art. 14(i) — dated before LC ✓, after presentation ✗
  if (t < 370.82) {
    const sc = A.camScale(t, 362.38, 370.82, 1.03);
    A.setNote('Art. 14(i)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:430px;text-align:center;">
        <div class="keyline c-sage">Before LC Issue ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:430px;text-align:center;">
        <div class="keyline c-coral">After Presentation ✗</div>
      </div>
    </div>`;
    return;
  }

  // N032 & N032a (370.82 - 400.18): Art. 16 & 16(d) — Discrepancy, one single notice, 5 banking days
  if (t < 400.18) {
    const sc = A.camScale(t, 370.82, 400.18, 1.025);
    const d16 = t >= 381.88;
    const jul = t >= 393.0;
    A.setNote(d16 ? 'Art. 16(d)' : 'Discrepancy', 1, '#E8B05C');
    A.setDock([jul ? { text: 'ASKED JUL 2024', tone: 'amber' } : { text: 'Art. 16', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${d16 ? 'Art. 16(d) · 5 Days' : 'One Single Notice'}</div>
        <div class="label c-slate" style="margin-top:8px;">${d16 ? 'Single refusal notice deadline' : 'Every discrepancy + doc disposal'}</div>
      </div>
    </div>`;
    return;
  }

  // N033 (400.18 - 408.00): Buyer waiver doesn't stop the clock
  if (t < 408.00) {
    const sc = A.camScale(t, 400.18, 408.00, 1.03);
    A.setNote('Waiver Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Clock Keeps Running</div>
        <div class="label c-coral" style="margin-top:8px;">Asking buyer to waive ≠ pause</div>
      </div>
    </div>`;
    return;
  }

  // N034 (408.00 - 414.96): Miss notice or 5 days -> Precluded
  if (t < 414.96) {
    const sc = A.camScale(t, 408.00, 414.96, 1.03);
    A.setNote('Preclusion', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Precluded</div>
        <div class="label c-ivory" style="margin-top:8px;">Miss deadline → Cannot refuse</div>
      </div>
    </div>`;
    return;
  }

  // N034a (414.96 - 432.94): Paying discrepant docs -> Under reserve / indemnity
  if (t < 432.94) {
    const sc = A.camScale(t, 414.96, 432.94, 1.03);
    const res = t >= 422.5;
    A.setNote('Branch Practice', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">${res ? 'Under Reserve' : 'Discrepant Payment Risk'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${res ? 'Or indemnity · Recover if refused' : 'Negotiating bank carries risk'}</div>
      </div>
    </div>`;
    return;
  }

  // N035 + HOLD (432.94 - 444.88): Story scene — Courier loses complying docs! Must Hamburg pay? (NO SPOILER)
  if (t < 444.88) {
    const sc = A.camScale(t, 432.94, 444.88, 1.025);
    A.setNote('Lost in Transit', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.courierSVG({ lost: true, title: 'Courier Loses Docs', sub: 'Must Hamburg pay?' })}
    </div>`;
    return;
  }

  // N036 (444.88 - 452.92): Art. 35 — Yes, issuing bank must still pay!
  if (t < 452.92) {
    const sc = A.camScale(t, 444.88, 452.92, 1.03);
    A.setNote('Article 35', 1, '#62C79B');
    A.setDock([{ text: 'Art. 35', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Yes · Must Pay</div>
        <div class="label c-ivory" style="margin-top:8px;">Complying + forwarded · Art. 35</div>
      </div>
    </div>`;
    return;
  }

  // N037 + HOLD (452.92 - 460.50): Check 1 — 5 calendar or banking? (NO SPOILER)
  if (t < 460.50) {
    const sc = A.camScale(t, 452.92, 460.50, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', '5 calendar days, or banking?', '', false, 'amber');
    return;
  }

  // N038 + HOLD (460.50 - 473.04): Answer Banking -> Check 2 add 3rd discrepancy next day? (NO SPOILER!)
  if (t < 473.04) {
    const sc = A.camScale(t, 460.50, 473.04, 1.03);
    if (t < 463.0) {
      A.qaCard(stage, sc, 'Check 1', 'Checking Clock', 'Banking ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Add a 3rd discrepancy next day?', '', false, 'amber');
    }
    return;
  }

  // N039 (473.04 - 478.34): No — 5 banking days, one single notice
  const sc = A.camScale(t, 473.04, 478.34, 1.03);
  A.qaCard(stage, sc, 'Check 2', 'Art. 16 Rule', 'No · One Single Notice', true, 'sage');
};
