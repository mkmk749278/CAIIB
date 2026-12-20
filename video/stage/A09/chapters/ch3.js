// CH 3: Three Documents (478.340 - 658.070)
window.A09.renderers[3] = function(t, stage) {
  const A = window.A09;

  // N040 + HOLD (478.34 - 488.32): 3rd leg of complying presentation? (NO SPOILER)
  if (t < 488.32) {
    const sc = A.camScale(t, 478.34, 488.32, 1.03);
    A.qaCard(stage, sc, 'Three Legs', 'LC + UCP 600 + what 3rd leg?', '', false, 'amber');
    return;
  }

  // N041 (488.32 - 498.12): Standard banking practice — ISBP (practice, not rule)
  if (t < 498.12) {
    const sc = A.camScale(t, 488.32, 498.12, 1.03);
    const sub = t >= 493.5 ? 'Practice · Not a rule' : 'International Standard Banking Practice';
    A.setNote('ISBP', 1, '#62C79B');
    A.setDock([{ text: 'ISBP = Practice', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">ISBP</div>
        <div class="label c-ivory" style="margin-top:8px;">${sub}</div>
      </div>
    </div>`;
    return;
  }

  // N042 (498.12 - 510.34): ISBP Timeline 645 -> 681 -> 745 -> 821
  if (t < 510.34) {
    const sc = A.camScale(t, 498.12, 510.34, 1.025);
    const s2 = t >= 501.5;
    const s3 = t >= 504.2;
    const s4 = t >= 507.2;
    A.setNote('ISBP Editions', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:240px;text-align:center;">
        <div class="keyline c-slate">645</div>
        <div class="tag32 c-slate">2002</div>
      </div>
      <div class="card-box" style="width:240px;text-align:center;opacity:${s2 ? '1' : '0.3'};">
        <div class="keyline c-slate">681</div>
        <div class="tag32 c-slate">2007</div>
      </div>
      <div class="card-box ${s3 ? 'hi-amber' : ''}" style="width:240px;text-align:center;opacity:${s3 ? '1' : '0.3'};">
        <div class="keyline c-amber">745</div>
        <div class="tag32 c-ivory">Syllabus</div>
      </div>
      <div class="card-box ${s4 ? 'hi-sage' : ''}" style="width:240px;text-align:center;opacity:${s4 ? '1' : '0.3'};">
        <div class="keyline c-sage">821</div>
        <div class="tag32 c-sage">2023</div>
      </div>
    </div>`;
    return;
  }

  // N042a (510.34 - 527.88): UCP 600 binding rules vs ISBP 745/821 guidance
  if (t < 527.88) {
    const sc = A.camScale(t, 510.34, 527.88, 1.025);
    const hiRight = t >= 518.5;
    A.setNote('Rules vs Practice', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box ${!hiRight ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="keyline c-amber">UCP 600</div>
        <div class="label c-ivory" style="margin-top:8px;">Binding Rules</div>
      </div>
      <div class="card-box ${hiRight ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="keyline c-sage">ISBP 745 / 821</div>
        <div class="label c-ivory" style="margin-top:8px;">Practical Guidance</div>
      </div>
    </div>`;
    return;
  }

  // N043 + HOLD (527.88 - 537.16): Invoice — must exporter sign? (NO SPOILER)
  if (t < 537.16) {
    const sc = A.camScale(t, 527.88, 537.16, 1.03);
    A.qaCard(stage, sc, 'Doc 1 · Invoice', 'Must the exporter sign the invoice?', '', false, 'amber');
    return;
  }

  // N044 (537.16 - 546.44): No! Beneficiary -> applicant, LC currency, no signature, corresponds
  if (t < 546.44) {
    const sc = A.camScale(t, 537.16, 546.44, 1.03);
    const p2 = t >= 542.0;
    A.setNote('Art. 18 · Invoice', 1, '#62C79B');
    A.setDock([{ text: 'NO SIGNATURE NEEDED', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">No Signature Needed</div>
        <div class="label c-ivory" style="margin-top:8px;">${p2 ? 'LC currency · Corresponds' : 'Beneficiary → Applicant'}</div>
      </div>
    </div>`;
    return;
  }

  // N045 (546.44 - 555.04): Other docs general terms; Art. 18(b) above LC amount
  if (t < 555.04) {
    const sc = A.camScale(t, 546.44, 555.04, 1.03);
    const b18 = t >= 550.2;
    A.setNote(b18 ? 'Art. 18(b)' : 'Other Docs', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">${b18 ? 'Above LC Amount?' : 'General Terms OK'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${b18 ? 'May accept · Pays ≤ LC' : 'Other docs need not mirror'}</div>
      </div>
    </div>`;
    return;
  }

  // N046 (555.04 - 566.52): Bill of Lading — carrier/master/agent, on board named vessel, full set
  if (t < 566.52) {
    const sc = A.camScale(t, 555.04, 566.52, 1.03);
    const p2 = t >= 561.0;
    A.setNote('Doc 2 · B/L', 1, '#E8B05C');
    A.setDock([{ text: 'Art. 20', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Bill of Lading</div>
        <div class="label c-amber" style="margin-top:8px;">${p2 ? 'On board vessel · Full set' : 'Carrier · Master · Agent'}</div>
      </div>
    </div>`;
    return;
  }

  // N047 + HOLD (566.52 - 577.54): On-board = shipment date; "2 cartons torn" clean? (NO SPOILER)
  if (t < 577.54) {
    const sc = A.camScale(t, 566.52, 577.54, 1.03);
    if (t < 570.6) {
      A.setNote('Shipment Date', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;text-align:center;">
          <div class="hero c-amber">On-Board Date</div>
          <div class="label c-ivory" style="margin-top:8px;">= Shipment Date</div>
        </div>
      </div>`;
    } else {
      A.qaCard(stage, sc, 'Clean B/L?', '"2 cartons torn" — still clean?', '', false, 'amber');
    }
    return;
  }

  // N048 (577.54 - 589.14): No! Clean = no defect clause; "clean" word not needed; on deck X
  if (t < 589.14) {
    const sc = A.camScale(t, 577.54, 589.14, 1.03);
    const deck = t >= 584.5;
    A.setNote('Art. 27 · Clean', 1, '#E67A68');
    A.setDock([deck ? { text: 'ON DECK ✗', tone: 'coral' } : { text: 'NO DEFECT CLAUSE', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${deck ? 'hi-coral' : 'hi-sage'}" style="width:940px;text-align:center;">
        <div class="hero ${deck ? 'c-coral' : 'c-sage'}">${deck ? 'On Deck ✗' : 'No · Claused B/L'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${deck ? 'Unless LC permits' : 'No defect clause'}</div>
      </div>
    </div>`;
    return;
  }

  // N049 (589.14 - 597.68): Doc 3 — Insurance: insurer/underwriter or agent
  if (t < 597.68) {
    const sc = A.camScale(t, 589.14, 597.68, 1.03);
    A.setNote('Doc 3 · Insurance', 1, '#E8B05C');
    A.setDock([{ text: 'Art. 28 · Insurance', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Insurance Document</div>
        <div class="label c-amber" style="margin-top:8px;">Insurer · Underwriter · Agent</div>
      </div>
    </div>`;
    return;
  }

  // N050 (597.68 - 609.54): Broker as broker X, as agent check; cover note X
  if (t < 609.54) {
    const sc = A.camScale(t, 597.68, 609.54, 1.03);
    const cn = t >= 605.0;
    A.setNote('Broker & Cover Note', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:450px;text-align:center;">
        <div class="keyline c-coral">${cn ? 'Cover Note ✗' : 'Broker Only ✗'}</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="keyline c-sage">Agent for Insurer ✓</div>
      </div>
    </div>`;
    return;
  }

  // N051 + HOLD (609.54 - 622.82): Dated <= shipment; minimum cover if silent? (NO SPOILER)
  if (t < 622.82) {
    const sc = A.camScale(t, 609.54, 622.82, 1.03);
    if (t < 614.8) {
      A.setNote('Insurance Date', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;text-align:center;">
          <div class="hero c-amber">Dated ≤ Shipment</div>
          <div class="label c-ivory" style="margin-top:8px;">Or cover starts from shipment</div>
        </div>
      </div>`;
    } else {
      A.qaCard(stage, sc, 'Minimum Cover', 'LC silent — minimum cover %?', '', false, 'amber');
    }
    return;
  }

  // N052 (622.82 - 627.76): 110% of CIF or CIP value
  if (t < 627.76) {
    const sc = A.camScale(t, 622.82, 627.76, 1.03);
    A.setNote('Art. 28(f)', 1, '#62C79B');
    A.setDock([{ text: '110% OF CIF / CIP', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero-xl c-sage">110%</div>
        <div class="label c-ivory" style="margin-top:6px;">Of CIF or CIP value</div>
      </div>
    </div>`;
    return;
  }

  // N053 + HOLD (627.76 - 636.02): Check 1 — ISBP a rule or practice? (NO SPOILER)
  if (t < 636.02) {
    const sc = A.camScale(t, 627.76, 636.02, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'Is ISBP a rule or practice?', '', false, 'amber');
    return;
  }

  // N054 + HOLD (636.02 - 649.94): Practice ✓ -> Check 2 dated day after shipment, cover from shipment? (NO SPOILER)
  if (t < 649.94) {
    const sc = A.camScale(t, 636.02, 649.94, 1.03);
    if (t < 638.8) {
      A.qaCard(stage, sc, 'Check 1', 'ISBP', 'Practice ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Dated day after, cover from shipment?', '', false, 'amber');
    }
    return;
  }

  // N055 (649.94 - 658.07): Yes, accept!
  const sc = A.camScale(t, 649.94, 658.07, 1.03);
  A.qaCard(stage, sc, 'Check 2', 'Insurance Date', 'Yes · Accept ✓', true, 'sage');
};
