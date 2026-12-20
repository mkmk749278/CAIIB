// CH 1: Warm-up & The Rule Book (0.000 - 208.880)
window.A09.renderers[1] = function(t, stage) {
  const A = window.A09;

  // N001 (0.00 - 10.56): Opening title + exporter at trade desk Tuesday morning
  if (t < 10.56) {
    const sc = A.camScale(t, 0, 10.56, 1.03);
    const desk = t >= 4.5;
    A.setNote(desk ? 'Tuesday Morning' : 'Count the Days', 1, '#E8B05C');
    A.setDock([{ text: 'UCP 600 · ISBP · URR 725', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${desk ? 'Expired on Sunday' : 'Count the Days'}</div>
        <div class="label c-slate" style="margin-top:8px;">${desk ? 'Documents arrive Tuesday' : 'Trade Desk Rules'}</div>
      </div>
    </div>`;
    return;
  }

  // N002 (10.56 - 19.96): Tiruppur -> Hamburg confirmed LC, documents lane
  if (t < 19.96) {
    const sc = A.camScale(t, 10.56, 19.96, 1.025);
    A.setNote('Confirmed LC', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.courierSVG({ lost: false, title: 'Tiruppur → Hamburg', sub: 'Documents at counter' })}
    </div>`;
    return;
  }

  // N002a (19.96 - 28.68): Why it matters — exam frequency
  if (t < 28.68) {
    const sc = A.camScale(t, 19.96, 28.68, 1.03);
    const days = t >= 24.5;
    A.setNote('Exam Weight', 1, '#E8B05C');
    A.setDock([{ text: 'ASKED IN EXAM', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">${days ? 'How Many Days?' : '6 of 7 Cycles'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${days ? 'Bank & exporter clocks tested' : 'LC rules tested repeatedly'}</div>
      </div>
    </div>`;
    return;
  }

  // N003 + HOLD (28.68 - 40.82): March 2027 calendar strip — Sun 28 expiry, Mon 29 holiday (NO SPOILER)
  if (t < 40.82) {
    const sc = A.camScale(t, 28.68, 40.82, 1.025);
    A.setNote('Her Week', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.calStripSVG({
        states: ['idle','idle','idle','idle','expiry','closed','idle'],
        title: 'Sun 28 Expiry · Mon 29 Holiday',
        sub: 'More time?'
      })}
    </div>`;
    return;
  }

  // N004 + HOLD (40.82 - 52.06): Two buttons — More time vs Expiry is expiry (NO SPOILER)
  if (t < 52.06) {
    const sc = A.camScale(t, 40.82, 52.06, 1.03);
    A.setNote('Who Is Right?', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:430px;text-align:center;">
        <div class="keyline c-sage">More Time</div>
        <div class="label c-slate" style="margin-top:8px;">Extends</div>
      </div>
      <div class="card-box hi-coral" style="width:430px;text-align:center;">
        <div class="keyline c-coral">Expiry Is Expiry</div>
        <div class="label c-slate" style="margin-top:8px;">No extension</div>
      </div>
    </div>`;
    return;
  }

  // N005 (52.06 - 58.48): Depends on why the bank is shut (holiday vs cyclone)
  if (t < 58.48) {
    const sc = A.camScale(t, 52.06, 58.48, 1.03);
    A.setNote('Why Shut?', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.calStripSVG({
        states: ['idle','idle','idle','idle','expiry','storm','valid'],
        title: 'Holiday vs Cyclone',
        sub: 'Depends why shut'
      })}
    </div>`;
    return;
  }

  // N006 + HOLD (58.48 - 66.30): Banks deal in goods, or in documents? (NO SPOILER)
  if (t < 66.30) {
    const sc = A.camScale(t, 58.48, 66.30, 1.03);
    A.qaCard(stage, sc, 'Rule Book', 'Banks deal in goods, or documents?', '', false, 'amber');
    return;
  }

  // N007 (66.30 - 76.34): Documents — UCP 600, ICC Paris
  if (t < 76.34) {
    const sc = A.camScale(t, 66.30, 76.34, 1.03);
    const ucp = t >= 69.5;
    A.setNote('UCP 600', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">${ucp ? 'UCP 600 · ICC' : 'Documents'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${ucp ? 'ICC Paris · Documentary Credits' : 'Banks deal in documents'}</div>
      </div>
    </div>`;
    return;
  }

  // N007a (76.34 - 90.18): Art. 5 — documents, not goods
  if (t < 90.18) {
    const sc = A.camScale(t, 76.34, 90.18, 1.03);
    const pay = t >= 83.5;
    A.setNote('Article 5', 1, '#E8B05C');
    A.setDock([{ text: 'Art. 5', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${pay ? 'Docs Comply → Must Pay' : 'Documents, Not Goods'}</div>
        <div class="label c-slate" style="margin-top:8px;">${pay ? 'Even if goods are defective' : 'Not goods, services, or performance'}</div>
      </div>
    </div>`;
    return;
  }

  // N007b (90.18 - 99.06): Art. 1 — binding unless expressly excluded
  if (t < 99.06) {
    const sc = A.camScale(t, 90.18, 99.06, 1.03);
    A.setNote('Article 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Binds All Parties</div>
        <div class="label c-slate" style="margin-top:8px;">Unless credit modifies or excludes</div>
      </div>
    </div>`;
    return;
  }

  // N008 (99.06 - 106.48): Trap — UCP is NOT law; applies when LC says so
  if (t < 106.48) {
    const sc = A.camScale(t, 99.06, 106.48, 1.03);
    const fix = t >= 102.0;
    A.setNote('Common Trap', 1, fix ? '#62C79B' : '#E67A68');
    A.setDock([{ text: 'TRAP', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;opacity:${fix ? '0.45' : '1'};">
        <div class="keyline c-coral" style="${fix ? 'text-decoration:line-through;' : ''}">UCP 600 Is Law</div>
      </div>
      ${fix ? `<div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">Only If LC Says So</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N009 (106.48 - 112.60): 39 articles (UCP 500 had 49)
  if (t < 112.60) {
    const sc = A.camScale(t, 106.48, 112.60, 1.03);
    const old = t >= 109.5;
    A.setNote('Article Count', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:430px;text-align:center;">
        <div class="label c-sage">UCP 600</div>
        <div class="hero c-sage">39</div>
      </div>
      ${old ? `<div class="card-box" style="width:430px;text-align:center;opacity:0.7;">
        <div class="label c-slate">UCP 500</div>
        <div class="hero c-slate">49</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N010 - N013 + HOLD (112.60 - 141.12): 7 Shelves of UCP 600
  if (t < 141.12) {
    const sc = A.camScale(t, 112.60, 141.12, 1.025);
    let active = [];
    let title = 'Seven Shelves';
    let sub = '39 Articles';
    if (t >= 131.74) { active = [6, 7]; title = '34–37 Disclaimers'; sub = '38–39 Transfer'; }
    else if (t >= 123.80) { active = [3, 4, 5]; title = '14–16 · 17–28 · 29–33'; sub = 'Check · Docs · Dates'; }
    else if (t >= 116.60) { active = [1, 2]; title = '1–5 Basics'; sub = '6–13 How It Works'; }
    A.setNote('7 Shelves', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.shelfSVG({ active, title, sub })}
    </div>`;
    return;
  }

  // N013a (141.12 - 152.92): Art. 37 — instructing bank not liable
  if (t < 152.92) {
    const sc = A.camScale(t, 141.12, 152.92, 1.03);
    const a37 = t >= 149.0;
    A.setNote('Liability Shelf', 1, '#E67A68');
    A.setDock([{ text: 'Art. 37', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${a37 ? 'Art. 37 · Not Liable' : 'Another Bank Fails'}</div>
        <div class="label c-slate" style="margin-top:8px;">Even when bank chose it</div>
      </div>
    </div>`;
    return;
  }

  // N013b (152.92 - 175.34): Art. 34 — no liability for form, genuineness, falsification
  if (t < 175.34) {
    const sc = A.camScale(t, 152.92, 175.34, 1.025);
    const face = t >= 163.0;
    const forge = t >= 168.5;
    A.setNote('Article 34', 1, '#E67A68');
    A.setDock([{ text: 'Art. 34', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-ivory">${forge ? 'Good Faith → Protected' : face ? 'Face Value Only' : 'No Liability for Genuineness'}</div>
        <div class="label c-slate" style="margin-top:8px;">${forge ? 'Forged doc looks regular' : 'Form · Accuracy · Falsification'}</div>
      </div>
    </div>`;
    return;
  }

  // N014 (175.34 - 181.60): Today's 3 shelves + Art. 13
  if (t < 181.60) {
    const sc = A.camScale(t, 175.34, 181.60, 1.03);
    A.setNote("Today's Map", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.shelfSVG({ active: [3, 4, 5], title: 'Checking · Docs · Dates', sub: '+ Art. 13 Reimbursement' })}
    </div>`;
    return;
  }

  // N015 + HOLD (181.60 - 189.86): Q1 — UCP 600, how many articles? (NO SPOILER)
  if (t < 189.86) {
    const sc = A.camScale(t, 181.60, 189.86, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'UCP 600 · How many articles?', '', false, 'amber');
    return;
  }

  // N016 + HOLD (189.86 - 202.76): Answer 39 -> Q2 LC silent on UCP? (NO SPOILER in hold!)
  if (t < 202.76) {
    const sc = A.camScale(t, 189.86, 202.76, 1.03);
    if (t < 192.5) {
      A.qaCard(stage, sc, 'Check 1', 'UCP 600 Articles', '39', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'LC silent on UCP · Does it apply?', '', false, 'amber');
    }
    return;
  }

  // N017 (202.76 - 208.88): Answer No — must be written into the credit
  const sc = A.camScale(t, 202.76, 208.88, 1.03);
  A.qaCard(stage, sc, 'Check 2', 'Written Into Credit', 'No · Only If LC Says So', true, 'sage');
};
