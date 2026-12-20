// CH 4 · SRVA, VOSTRO & ACU (1231.58 – 1427.62)
(function() {
  const A = window.A02;

  function rupeeBridgeSVG(hiSrva) {
    return `<svg width="320" height="165" viewBox="0 0 320 165" style="flex-shrink:0;">
      <rect x="14" y="26" width="112" height="114" rx="14" fill="#18222C" stroke="#E8B05C" stroke-width="3"/>
      <circle cx="70" cy="83" r="22" fill="#2F3E4D" stroke="#E8B05C" stroke-width="3"/>
      <rect x="194" y="26" width="112" height="114" rx="14" fill="#18222C" stroke="${hiSrva ? '#62C79B' : '#324150'}" stroke-width="3"/>
      <circle cx="250" cy="83" r="22" fill="${hiSrva ? '#62C79B' : '#2F3E4D'}" stroke="#F5F0E6" stroke-width="3"/>
      <line x1="132" y1="83" x2="188" y2="83" stroke="#62C79B" stroke-width="4.5"/>
      <polygon points="182,75 194,83 182,91" fill="#62C79B"/>
    </svg>`;
  }

  A.renderers[4] = function(t, stage) {
    // 1) N060 - N061 (1231.58 - 1283.44): SRVA intro, Authorised Bank, Separate from ordinary Vostro
    if (t < 1283.44) {
      const sc = A.camScale(t, 1231.58, 1283.44, 1.025);
      if (t < 1248.86) {
        const srva = t >= 1241.88;
        const rup = t >= 1236.18;
        A.setNote(srva ? 'SRVA · Rupee Trade' : 'Fresh Angle', 1, srva ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${rupeeBridgeSVG(srva)}
          <div class="card-box ${srva ? 'hi-sage' : rup ? 'hi-amber' : ''}" style="width:520px;text-align:center;">
            <div class="hero c-ivory">${srva ? 'SRVA' : 'Trade in Rupees'}</div>
            <div class="label c-sage" style="margin-top:8px;">${srva ? 'Special Rupee Vostro Account' : 'Cut Waiting & $ Risk'}</div>
          </div>
        </div>`;
      } else if (t < 1266.90) {
        const br = t >= 1258.02;
        const exp = t >= 1263.44;
        A.setNote('Who Opens SRVA', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${!br ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">Foreign → Indian AD</div>
          </div>
          <div class="card-box ${br && !exp ? 'hi-amber' : exp ? 'hi-sage' : ''}" style="width:880px;text-align:center;opacity:${br ? 1 : 0.45};">
            <div class="keyline c-ivory">${exp ? 'Trade in ₹' : 'Abroad Branch → Home'}</div>
          </div>
        </div>`;
      } else {
        const sep = t >= 1274.64;
        A.setNote('Kept Separate', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${!sep ? 'hi-amber' : ''}" style="width:450px;text-align:center;">
            <div class="label c-slate">ORDINARY VOSTRO</div>
            <div class="keyline c-ivory" style="margin-top:8px;">Everyday ₹ Account</div>
          </div>
          <div class="card-box ${sep ? 'hi-sage' : ''}" style="width:450px;text-align:center;">
            <div class="label c-sage">SRVA</div>
            <div class="keyline c-sage" style="margin-top:8px;">Separate · Rupee Trade</div>
          </div>
        </div>`;
      }
      return;
    }

    // 2) N062 - N062a (1283.44 - 1312.20): Why SRVA matters, No RBI approval, Repatriate/Invest, Extra Current A/c
    if (t < 1312.20) {
      const sc = A.camScale(t, 1283.44, 1312.20, 1.025);
      const r2 = t >= 1289.94;
      const r3 = t >= 1294.44;
      const r4 = t >= 1304.40;
      A.setNote('SRVA Rules', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box ${!r2 ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
          <div class="keyline c-ivory">Invoice in ₹</div>
        </div>
        <div class="card-box ${r2 && !r3 ? 'hi-amber' : ''}" style="width:880px;text-align:center;opacity:${r2 ? 1 : 0.45};">
          <div class="keyline c-sage">No RBI Approval</div>
        </div>
        <div class="card-box ${r3 ? (r4 ? 'hi-amber' : 'hi-sage') : ''}" style="width:880px;text-align:center;opacity:${r3 ? 1 : 0.45};">
          <div class="keyline c-ivory">${r4 ? 'Extra Current A/c' : 'Remit · Invest Debt'}</div>
        </div>
      </div>`;
      return;
    }

    // 3) N062b - N062d (1312.20 - 1343.94): Ordinary Vostro (2 Exceptions!) + Own Nostros
    if (t < 1343.94) {
      const sc = A.camScale(t, 1312.20, 1343.94, 1.025);
      if (t < 1334.10) {
        const exc1 = t >= 1321.20;
        const exc2 = t >= 1326.98;
        A.setNote(exc1 ? '2 RBI Exceptions' : 'Ordinary Vostro', 1, exc1 ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box ${!exc1 ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-sage">No RBI Approval</div>
          </div>
          <div class="card-box ${exc1 && !exc2 ? 'hi-coral' : ''}" style="width:880px;text-align:center;opacity:${exc1 ? 1 : 0.4};">
            <div class="keyline c-coral">1. Pakistani Banks</div>
          </div>
          <div class="card-box ${exc2 ? 'hi-coral' : ''}" style="width:880px;text-align:center;opacity:${exc2 ? 1 : 0.4};">
            <div class="keyline c-coral">2. Exchange Houses</div>
          </div>
        </div>`;
      } else {
        const brd = t >= 1339.04;
        A.setNote('Own Nostro Abroad', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${brd ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="hero c-sage">No RBI Approval</div>
            <div class="label c-ivory" style="margin-top:10px;">Governed by Board Policy</div>
          </div>
        </div>`;
      }
      return;
    }

    // 4) N062e - N062g (1343.94 - 1390.62): ACU 1974 Tehran + 9 Members + Iran Trap!
    if (t < 1390.62) {
      const sc = A.camScale(t, 1343.94, 1390.62, 1.025);
      if (t < 1360.12) {
        const teh = t >= 1351.00;
        A.setNote('Asian Clearing Union', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${teh ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="hero c-amber">ACU · 1974</div>
            <div class="keyline c-ivory" style="margin-top:10px;">HQ: Tehran · Central Banks</div>
          </div>
        </div>`;
      } else if (t < 1369.86) {
        const g2 = t >= 1363.20;
        const g3 = t >= 1366.20;
        A.setNote('9 ACU Members', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box ${!g2 ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">BD · Bhutan · India</div>
          </div>
          <div class="card-box ${g2 && !g3 ? 'hi-amber' : ''}" style="width:880px;text-align:center;opacity:${g2 ? 1 : 0.45};">
            <div class="keyline c-amber">Iran · Maldives · Myanmar</div>
          </div>
          <div class="card-box ${g3 ? 'hi-sage' : ''}" style="width:880px;text-align:center;opacity:${g3 ? 1 : 0.45};">
            <div class="keyline c-ivory">Nepal · PK · Sri Lanka</div>
          </div>
        </div>`;
      } else {
        const iran = t >= 1376.08;
        const nonm = t >= 1384.96;
        A.setNote('ACU Exam Trap', 1, '#E67A68');
        A.setDock([{ text: 'EXAM · JUN 2023', tone: 'amber', op: A.tw(t, 1369.86, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${iran && !nonm ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="hero c-sage">IRAN = Member</div>
          </div>
          <div class="card-box ${nonm ? 'hi-coral' : ''}" style="width:880px;text-align:center;opacity:${nonm ? 1 : 0.45};">
            <div class="keyline c-coral">NOT: China · Singapore</div>
          </div>
        </div>`;
      }
      return;
    }

    // 5) N064 - N066 (1390.62 - 1427.62): 2 Desk Checks (HOLDS 1401.05, 1413.11)
    const sc = A.camScale(t, 1390.62, 1427.62, 1.025);
    if (t < 1407.32) {
      A.qaCard(stage, sc, 'Desk Check 1 / 2', 'Inward message arrives at 8 PM', 'Next Business Day Start', t >= 1405.08, 'sage');
    } else {
      A.qaCard(stage, sc, 'Desk Check 2 / 2', 'Convert old Vostro to SRVA?', 'NO · Open New SRVA', t >= 1417.40, 'coral');
    }
  };
})();
