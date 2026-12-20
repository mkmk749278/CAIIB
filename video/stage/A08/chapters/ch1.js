// CH 1: Four Ways to Get Paid & UCP 600 Core Rules (0.00 - 222.400)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds!
window.A08.renderers[1] = function(t, stage) {
  const A = window.A08;

  // N001 (0.00 - 10.360): Tiruppur -> Hamburg $60,000 T-shirts
  if (t < 10.360) {
    const sc = A.camScale(t, 0.0, 10.360, 1.03);
    const p2 = t >= 5.2;
    A.setNote('Branch Desk', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${p2 ? '$60,000 · T-Shirts' : 'Tiruppur → Hamburg'}</div>
        <div class="label c-amber" style="margin-top:8px;">${p2 ? 'Two strangers · Two countries' : 'Brand-new buyer'}</div>
      </div>
    </div>`;
    return;
  }

  // N002 (10.360 - 25.300): Follow the paper · 6 of 7 exam cycles
  if (t < 25.300) {
    const sc = A.camScale(t, 10.360, 25.300, 1.03);
    const phase = t < 15.0 ? 0 : t < 20.5 ? 1 : 2;
    A.setNote('Today', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${phase === 2 ? 'hi-sage' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${phase === 0 ? 'Letter of Credit' : phase === 1 ? 'Follow the Paper' : '6 of 7 Exam Cycles'}</div>
        <div class="label c-slate" style="margin-top:8px;">${phase === 2 ? 'High-frequency CAIIB topic' : 'Bank promise · Not goods'}</div>
      </div>
    </div>`;
    return;
  }

  // N003 (25.300 - 31.460): Keep Hamburg order on board
  if (t < 31.460) {
    const sc = A.camScale(t, 25.300, 31.460, 1.03);
    A.setNote('On the Board', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">$60,000 · Hamburg</div>
        <div class="label c-ivory" style="margin-top:8px;">Two strangers · Two countries</div>
      </div>
    </div>`;
    return;
  }

  // N004 + HOLD (31.460 - 41.700): Ship first OR money upfront? (NO SPOILER)
  if (t < 41.700) {
    const sc = A.camScale(t, 31.460, 41.700, 1.03);
    A.qaCard(stage, sc, 'Your Advice', 'Ship first · or · Money upfront?', '', false, 'amber');
    return;
  }

  // N005 (41.700 - 47.680): Third answer coming
  if (t < 47.680) {
    const sc = A.camScale(t, 41.700, 47.680, 1.03);
    A.setNote('Keep Open', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">A Third Answer</div>
        <div class="label c-ivory" style="margin-top:8px;">By the end of class</div>
      </div>
    </div>`;
    return;
  }

  // N006 (47.680 - 53.860): 4 ways on a ladder
  if (t < 53.860) {
    const sc = A.camScale(t, 47.680, 53.860, 1.025);
    A.setNote('Risk Ladder', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.ladderSVG({ activeRung: 0, label: '4 Ways to Get Paid', sub: 'Safest for exporter ↑' })}
    </div>`;
    return;
  }

  // N007 (53.860 - 60.340): Top rung — Advance payment
  if (t < 60.340) {
    const sc = A.camScale(t, 53.860, 60.340, 1.025);
    A.setNote('Rung 1 · Top', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.ladderSVG({ activeRung: 1, label: '1. Advance Payment', sub: 'Safest exporter · Riskiest buyer' })}
    </div>`;
    return;
  }

  // N008 (60.340 - 67.960): Bottom rung — Open account
  if (t < 67.960) {
    const sc = A.camScale(t, 60.340, 67.960, 1.025);
    A.setNote('Rung 4 · Bottom', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.ladderSVG({ activeRung: 4, label: '4. Open Account', sub: 'Riskiest exporter · Safest buyer' })}
    </div>`;
    return;
  }

  // N009 + HOLD (67.960 - 78.900): Collection or LC — which is safer? (NO SPOILER)
  if (t < 78.900) {
    const sc = A.camScale(t, 67.960, 78.900, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Safer for exporter: Collection or LC?', '', false, 'amber');
    return;
  }

  // N010 (78.900 - 87.980): Answer — Letter of Credit
  if (t < 87.980) {
    const sc = A.camScale(t, 78.900, 87.980, 1.025);
    const bank = t >= 83.5;
    A.setNote('Rung 2', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.ladderSVG({ activeRung: 2, label: 'Letter of Credit', sub: bank ? 'Bank promises to pay' : 'Safer than collection' })}
    </div>`;
    return;
  }

  // N010a (87.980 - 111.520): Documentary collection — D/P, D/A, URC 522
  if (t < 111.520) {
    const sc = A.camScale(t, 87.980, 111.520, 1.025);
    const phase = t < 96.5 ? 0 : t < 104.5 ? 1 : 2;
    A.setNote('Rung 3 · Collection', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${phase === 0 ? 'D/P · Against Payment' : phase === 1 ? 'D/A · Against Acceptance' : 'URC 522'}</div>
        <div class="label c-amber" style="margin-top:8px;">${phase === 0 ? 'Pay first → Get papers' : phase === 1 ? 'Sign usance bill → Pay later' : 'ICC Collection Rules'}</div>
      </div>
    </div>`;
    return;
  }

  // N010b (111.520 - 120.740): Risk trap on the ladder
  if (t < 120.740) {
    const sc = A.camScale(t, 111.520, 120.740, 1.03);
    const exp = t >= 116.0;
    A.setNote('Risk Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${exp ? 'hi-coral' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">${exp ? 'Open Account → Max Exporter Risk' : 'Advance → Max Importer Risk'}</div>
      </div>
    </div>`;
    return;
  }

  // N011 (120.740 - 128.600): LC in one line
  if (t < 128.600) {
    const sc = A.camScale(t, 120.740, 128.600, 1.03);
    A.setNote('The Promise', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Issuing Bank's Promise</div>
        <div class="label c-sage" style="margin-top:8px;">Pay against complying documents</div>
      </div>
    </div>`;
    return;
  }

  // N011a (128.600 - 135.420): What comply means
  if (t < 135.420) {
    const sc = A.camScale(t, 128.600, 135.420, 1.03);
    A.setNote('Comply', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Description · Amounts · Dates</div>
        <div class="label c-amber" style="margin-top:8px;">Match LC terms on paper</div>
      </div>
    </div>`;
    return;
  }

  // N012 (135.420 - 148.720): UCP 600 — every LC is irrevocable
  if (t < 148.720) {
    const sc = A.camScale(t, 135.420, 148.720, 1.03);
    const irrev = t >= 142.5;
    A.setNote('Rule Book', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${irrev ? 'hi-sage' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${irrev ? 'Always Irrevocable' : 'UCP 600 · ICC'}</div>
        <div class="label c-sage" style="margin-top:8px;">${irrev ? 'Even if not stated' : 'Uniform Customs & Practice'}</div>
      </div>
    </div>`;
    return;
  }

  // N012a (148.720 - 155.780): No revocable credit
  if (t < 155.780) {
    const sc = A.camScale(t, 148.720, 155.780, 1.03);
    A.setNote('Irrevocable', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="hero c-coral">No Revocable LC</div>
        <div class="label c-ivory" style="margin-top:8px;">Cannot cancel without exporter</div>
      </div>
    </div>`;
    return;
  }

  // N012b (155.780 - 171.180): UCP 500 vs UCP 600
  if (t < 171.180) {
    const sc = A.camScale(t, 155.780, 171.180, 1.03);
    const dropped = t >= 165.0;
    A.setNote('Exam Contrast', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${dropped ? 'hi-sage' : 'hi-amber'}" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">${dropped ? 'UCP 600 → Dropped Revocable' : 'Old UCP 500 → Revocable Allowed'}</div>
      </div>
    </div>`;
    return;
  }

  // N013 (171.180 - 182.200): Idea 1 — Art 4 Separate from sale contract
  if (t < 182.200) {
    const sc = A.camScale(t, 171.180, 182.200, 1.03);
    const p2 = t >= 177.0;
    A.setNote('Article 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">LC ≠ Sale Contract</div>
        <div class="label c-amber" style="margin-top:8px;">${p2 ? 'Bank bound by LC only' : 'Completely independent'}</div>
      </div>
    </div>`;
    return;
  }

  // N014 (182.200 - 193.700): Idea 2 — Art 5 Documents pay, never the goods
  if (t < 193.700) {
    const sc = A.camScale(t, 182.200, 193.700, 1.03);
    const u = A.tw(t, 184.5, 0.8);
    A.setNote('Article 5', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Documents Pay, Never Goods</div>
        ${A.underlineSVG(u, '#62C79B', 460)}
      </div>
    </div>`;
    return;
  }

  // N015 + HOLD (193.700 - 201.560): Check 1 — Riskiest rung for exporter? (NO SPOILER)
  if (t < 201.560) {
    const sc = A.camScale(t, 193.700, 201.560, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'Riskiest rung for exporter?', '', false, 'amber');
    return;
  }

  // N016 + HOLD (201.560 - 213.620): Open account -> Check 2 (NO SPOILER during hold!)
  if (t < 213.620) {
    const sc = A.camScale(t, 201.560, 213.620, 1.03);
    if (t < 203.2) {
      A.qaCard(stage, sc, 'Check 1', 'Riskiest for Exporter', 'Open Account', true, 'coral');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Goods damaged · Docs comply · Pay?', '', false, 'amber');
    }
    return;
  }

  // N017 (213.620 - 222.400): Yes · Documents pay, never the goods
  const sc = A.camScale(t, 213.620, 222.400, 1.03);
  const recap = t >= 217.5;
  A.qaCard(stage, sc, 'Check 2', recap ? 'Chapter 1 Rule' : 'Must the Bank Pay?', recap ? 'Bank Promise · On Paper' : 'YES · Documents Pay', true, 'sage');
};
