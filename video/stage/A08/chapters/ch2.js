// CH 2: The Relay — Parties, MT700, Confirmation, Amendments & Disclaimers (222.400 - 511.600)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds!
window.A08.renderers[2] = function(t, stage) {
  const A = window.A08;

  // N018 + HOLD (222.400 - 227.300): Now the cast of banks
  if (t < 227.300) {
    const sc = A.camScale(t, 222.400, 227.300, 1.03);
    A.setNote('Chapter 2', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-ivory">The Cast of Banks</div>
      </div>
    </div>`;
    return;
  }

  // N019 (227.300 - 230.500): Relay race, 4 runners
  if (t < 230.500) {
    const sc = A.camScale(t, 227.300, 230.500, 1.025);
    A.setNote('The Relay', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 0, title: '4 Runners in a Row', sub: 'LC Relay' })}
    </div>`;
    return;
  }

  // N020 (230.500 - 236.560): Buyer = Applicant
  if (t < 236.560) {
    const sc = A.camScale(t, 230.500, 236.560, 1.025);
    A.setNote('Runner 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 1, title: '1. Applicant', sub: 'Buyer · Opens LC' })}
    </div>`;
    return;
  }

  // N021 (236.560 - 243.480): Issuing Bank
  if (t < 243.480) {
    const sc = A.camScale(t, 236.560, 243.480, 1.025);
    A.setNote('Runner 2', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 2, title: '2. Issuing Bank', sub: 'Makes the Promise' })}
    </div>`;
    return;
  }

  // N021a (243.480 - 250.980): Opening Bank = Issuing Bank
  if (t < 250.980) {
    const sc = A.camScale(t, 243.480, 250.980, 1.03);
    A.setNote('Exam Synonym', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-ivory">Opening Bank = Issuing Bank</div>
      </div>
    </div>`;
    return;
  }

  // N022 (250.980 - 257.220): Advising Bank
  if (t < 257.220) {
    const sc = A.camScale(t, 250.980, 257.220, 1.025);
    A.setNote('Runner 3', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 3, title: '3. Advising Bank', sub: 'Bank in India' })}
    </div>`;
    return;
  }

  // N022a & N022b (257.220 - 277.260): SWIFT MT700
  if (t < 277.260) {
    const sc = A.camScale(t, 257.220, 277.260, 1.03);
    const freq = t >= 268.920;
    A.setNote('SWIFT Code', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">SWIFT MT700</div>
        <div class="label c-ivory" style="margin-top:8px;">${freq ? 'Asked Jun 23 · Jul 24 · Jun 26' : 'Issue Documentary LC'}</div>
      </div>
    </div>`;
    return;
  }

  // N023 (277.260 - 283.320): Beneficiary
  if (t < 283.320) {
    const sc = A.camScale(t, 277.260, 283.320, 1.025);
    A.setNote('Runner 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 4, title: '4. Beneficiary', sub: 'Exporter · Paid' })}
    </div>`;
    return;
  }

  // N024 + HOLD (283.320 - 291.800): Does advising bank promise to pay? (NO SPOILER)
  if (t < 291.800) {
    const sc = A.camScale(t, 283.320, 291.800, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Does Advising Bank promise to pay?', '', false, 'amber');
    return;
  }

  // N025 (291.800 - 306.340): NO · Advising passes paper, confirming adds a promise
  if (t < 306.340) {
    const sc = A.camScale(t, 291.800, 306.340, 1.03);
    const rule = t >= 295.0;
    A.setNote('Core Hook', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${rule ? 'Advising Passes Paper · Confirming Promises' : 'NO · Checks Authenticity Only'}</div>
      </div>
    </div>`;
    return;
  }

  // N025a (306.340 - 313.460): Lane 1 — LC travels out ->
  if (t < 313.460) {
    const sc = A.camScale(t, 306.340, 313.460, 1.025);
    A.setNote('Lane 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ lane: 1, title: 'LC Travels Out →', sub: 'Buyer → Exporter' })}
    </div>`;
    return;
  }

  // N025b (313.460 - 322.180): Lane 2 — Documents run back <-
  if (t < 322.180) {
    const sc = A.camScale(t, 313.460, 322.180, 1.025);
    A.setNote('Lane 2', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ lane: 2, title: '← Documents Run Back', sub: 'Invoice · B/L · Insurance' })}
    </div>`;
    return;
  }

  // N025c (322.180 - 328.220): Lane 3 — Money runs out ->
  if (t < 328.220) {
    const sc = A.camScale(t, 322.180, 328.220, 1.025);
    A.setNote('Lane 3', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ lane: 3, title: 'Money Runs Out →', sub: 'Issuing Bank Pays' })}
    </div>`;
    return;
  }

  // N025d + HOLD (328.220 - 334.520): Who holds documents at end? (NO SPOILER)
  if (t < 334.520) {
    const sc = A.camScale(t, 328.220, 334.520, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Who holds documents at the end?', '', false, 'amber');
    return;
  }

  // N025e (334.520 - 337.560): The Buyer
  if (t < 337.560) {
    const sc = A.camScale(t, 334.520, 337.560, 1.03);
    A.qaCard(stage, sc, 'Documents End', 'To Clear Goods', 'The Buyer', true, 'sage');
    return;
  }

  // N026 (337.560 - 348.220): Confirmed LC
  if (t < 348.220) {
    const sc = A.camScale(t, 337.560, 348.220, 1.025);
    A.setNote('Confirmed LC', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.relaySVG({ activeNode: 3, confirmed: true, title: 'Confirming Bank', sub: 'Adds Indian Bank Promise' })}
    </div>`;
    return;
  }

  // N027 (348.220 - 362.600): In addition + without recourse
  if (t < 362.600) {
    const sc = A.camScale(t, 348.220, 362.600, 1.03);
    const wr = t >= 355.0;
    A.setNote('Two Promises', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${wr ? 'Without Recourse' : 'Promise In Addition'}</div>
        <div class="label c-sage" style="margin-top:8px;">${wr ? 'Cannot claw money back' : 'Two banks now promise'}</div>
      </div>
    </div>`;
    return;
  }

  // N027a (362.600 - 370.940): If bank declines to confirm
  if (t < 370.940) {
    const sc = A.camScale(t, 362.600, 370.940, 1.03);
    A.setNote('Declines Confirmation', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Inform Issuing Bank at Once</div>
        <div class="label c-slate" style="margin-top:8px;">May still advise without promise</div>
      </div>
    </div>`;
    return;
  }

  // N028 (370.940 - 382.180): Nominated Bank
  if (t < 382.180) {
    const sc = A.camScale(t, 370.940, 382.180, 1.03);
    const noObl = t >= 377.0;
    A.setNote('Nominated Bank', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">Nominated Bank</div>
        <div class="label c-amber" style="margin-top:8px;">${noObl ? 'No duty unless confirmed' : 'Where she presents docs'}</div>
      </div>
    </div>`;
    return;
  }

  // N029 (382.180 - 389.340): Negotiation
  if (t < 389.340) {
    const sc = A.camScale(t, 382.180, 389.340, 1.03);
    A.setNote('Negotiation', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-ivory">Negotiation</div>
        <div class="label c-sage" style="margin-top:8px;">Bank buys docs · Pays early</div>
      </div>
    </div>`;
    return;
  }

  // N030 + HOLD (389.340 - 403.020): Reimbursing Bank (URR 725)
  if (t < 403.020) {
    const sc = A.camScale(t, 389.340, 403.020, 1.03);
    A.setNote('Third Bank', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-ivory">Reimbursing Bank</div>
        <div class="label c-amber" style="margin-top:8px;">Pays nominated bank · URR 725</div>
      </div>
    </div>`;
    return;
  }

  // N030a, N030b, N030c (403.020 - 432.800): NOT-a-party exam trap
  if (t < 432.800) {
    const sc = A.camScale(t, 403.020, 432.800, 1.03);
    const phase = t < 414.640 ? 0 : t < 425.020 ? 1 : 2;
    A.setNote('Exam Trap', 1, phase === 2 ? '#62C79B' : '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${phase === 2 ? 'hi-sage' : 'hi-coral'}" style="width:940px;text-align:center;">
        <div class="keyline ${phase === 2 ? 'c-sage' : 'c-coral'}">${phase === 0 ? 'NOT a Party to LC?' : phase === 1 ? '✗ Collecting · Remitting · Agent' : '✓ Buyer = Applicant (IS Party)'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${phase === 1 ? 'URC 522 collections only' : phase === 0 ? 'Jul 2024 & Dec 2026' : 'Do not get tripped up'}</div>
      </div>
    </div>`;
    return;
  }

  // N031 & N031a (432.800 - 454.220): Amendments — 3 signatures, partial = rejection
  if (t < 454.220) {
    const sc = A.camScale(t, 432.800, 454.220, 1.03);
    const part = t >= 443.820;
    const deemed = t >= 449.5;
    A.setNote('Amendments', 1, part ? '#E67A68' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${part ? 'hi-coral' : 'hi-amber'}" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${deemed ? 'Deemed Accepted → Ignored' : part ? 'Partial Acceptance = Rejection' : '3 Must Agree to Amend'}</div>
        <div class="label c-amber" style="margin-top:8px;">${part ? 'All or nothing' : 'Issuing · Confirming · Beneficiary'}</div>
      </div>
    </div>`;
    return;
  }

  // N032 & N032a (454.220 - 473.180): Bank Disclaimers (Arts 34-37)
  if (t < 473.180) {
    const sc = A.camScale(t, 454.220, 473.180, 1.03);
    const face = t >= 462.440;
    A.setNote('Disclaimers', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${face ? 'Check On Their Face Only' : 'No Liability: Goods · Post · War'}</div>
        <div class="label c-slate" style="margin-top:8px;">${face ? 'Advising checks LC only' : 'UCP 600 Arts. 34–37'}</div>
      </div>
    </div>`;
    return;
  }

  // N033 + HOLD (473.180 - 480.520): Check 1 — Who asks for LC? (NO SPOILER)
  if (t < 480.520) {
    const sc = A.camScale(t, 473.180, 480.520, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 3', 'Who asks for LC to be opened?', '', false, 'amber');
    return;
  }

  // N034 + HOLD (480.520 - 488.280): Applicant -> Check 2 (NO SPOILER in hold)
  if (t < 488.280) {
    const sc = A.camScale(t, 480.520, 488.280, 1.03);
    if (t < 482.2) {
      A.qaCard(stage, sc, 'Check 1', 'Opens LC', 'Applicant (Buyer)', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 3', 'Which bank adds a 2nd promise?', '', false, 'amber');
    }
    return;
  }

  // N035 + HOLD (488.280 - 500.680): Confirming -> Check 3 (NO SPOILER in hold)
  if (t < 500.680) {
    const sc = A.camScale(t, 488.280, 500.680, 1.03);
    if (t < 490.2) {
      A.qaCard(stage, sc, 'Check 2', '2nd Promise', 'Confirming Bank', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 3 / 3', 'Advising bank refuses to pay · Breach?', '', false, 'amber');
    }
    return;
  }

  // N036 (500.680 - 511.600): NO · Advising passes paper, confirming adds a promise
  const sc = A.camScale(t, 500.680, 511.600, 1.03);
  const hook = t >= 504.5;
  A.qaCard(stage, sc, 'Check 3', hook ? 'Keep This Line' : 'Broken a Promise?', hook ? 'Advising Papers · Confirming Promises' : 'NO · Never Promised', true, 'sage');
};
