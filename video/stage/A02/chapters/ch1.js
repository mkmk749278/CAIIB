// CH 1 · ONE ACCOUNT, THREE NAMES (0.00 – 423.40)
(function() {
  const A = window.A02;

  function counterPlaneSVG(showStrike) {
    return `<svg width="340" height="175" viewBox="0 0 340 175" style="flex-shrink:0;">
      <rect x="14" y="22" width="116" height="130" rx="14" fill="#18222C" stroke="#E8B05C" stroke-width="3"/>
      <line x1="36" y1="62" x2="108" y2="62" stroke="#E8B05C" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="90" x2="94" y2="90" stroke="#F5F0E6" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="118" x2="82" y2="118" stroke="#8D99A6" stroke-width="4" stroke-linecap="round"/>
      <rect x="210" y="22" width="116" height="130" rx="14" fill="#18222C" stroke="#62C79B" stroke-width="3"/>
      <line x1="232" y1="62" x2="304" y2="62" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
      <line x1="232" y1="90" x2="294" y2="90" stroke="#F5F0E6" stroke-width="5" stroke-linecap="round"/>
      <line x1="232" y1="118" x2="280" y2="118" stroke="#8D99A6" stroke-width="4" stroke-linecap="round"/>
      <line x1="136" y1="88" x2="202" y2="88" stroke="#8D99A6" stroke-width="3" stroke-dasharray="6 6"/>
      <polygon points="164,74 190,88 164,102 170,88" fill="${showStrike ? '#E67A68' : '#E8B05C'}"/>
      ${showStrike ? `<line x1="146" y1="62" x2="198" y2="112" stroke="#E67A68" stroke-width="5" stroke-linecap="round"/>` : ''}
    </svg>`;
  }

  function twoBanksSVG(hiLeft, hiRight) {
    return `<svg width="340" height="175" viewBox="0 0 340 175" style="flex-shrink:0;">
      <rect x="14" y="26" width="116" height="122" rx="14" fill="#18222C" stroke="${hiLeft ? '#E8B05C' : '#324150'}" stroke-width="3"/>
      <circle cx="72" cy="76" r="22" fill="${hiLeft ? '#E8B05C' : '#2F3E4D'}" stroke="#F5F0E6" stroke-width="2.5"/>
      <line x1="42" y1="122" x2="102" y2="122" stroke="#8D99A6" stroke-width="4" stroke-linecap="round"/>
      <rect x="210" y="26" width="116" height="122" rx="14" fill="#18222C" stroke="${hiRight ? '#62C79B' : '#324150'}" stroke-width="3"/>
      <circle cx="268" cy="76" r="22" fill="${hiRight ? '#62C79B' : '#2F3E4D'}" stroke="#F5F0E6" stroke-width="2.5"/>
      <line x1="238" y1="122" x2="298" y2="122" stroke="#8D99A6" stroke-width="4" stroke-linecap="round"/>
      <line x1="136" y1="88" x2="202" y2="88" stroke="#E8B05C" stroke-width="3.5"/>
      <polygon points="194,80 206,88 194,96" fill="#E8B05C"/>
    </svg>`;
  }

  A.renderers[1] = function(t, stage) {
    // 1) N001 (0.00 - 19.30): Father's $18,000 college fees + plane question (HOLD 14.95-18.95)
    if (t < 19.30) {
      const sc = A.camScale(t, 0, 19.30, 1.025);
      const q2 = t >= 11.44;
      const hiMid = t >= 5.40 && !q2;
      A.setNote(q2 ? 'Do Notes Fly?' : 'Branch Counter', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${counterPlaneSVG(false)}
        <div class="scene-col" style="gap:16px;align-items:stretch;width:540px;">
          <div class="card-box ${hiMid ? 'hi-amber' : ''}" style="text-align:center;">
            <div class="keyline c-ivory">$18,000 · College Fees</div>
          </div>
          <div class="card-box ${q2 ? 'hi-amber' : ''}" style="text-align:center;">
            <div class="keyline ${q2 ? 'c-amber' : 'c-slate'}">${q2 ? 'Fly on a plane?' : 'Rupees paid at counter'}</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 2) N002 (19.30 - 41.20): Nostro + tighter TT rate (HOLD 37.89-40.89)
    if (t < 41.20) {
      const sc = A.camScale(t, 19.30, 41.20, 1.025);
      const s2 = t >= 24.5;
      const s3 = t >= 30.0;
      const s4 = t >= 33.80;
      A.setNote('Today’s Question', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box ${s2 && !s3 ? 'hi-amber' : ''}" style="width:860px;text-align:center;">
          <div class="keyline c-ivory">Inside the Nostro Account</div>
        </div>
        <div class="card-box ${s3 ? (s4 ? 'hi-sage' : 'hi-amber') : ''}" style="width:860px;text-align:center;">
          <div class="keyline ${s3 ? 'c-ivory' : 'c-slate'}">Why TT Earns Tighter Rate</div>
        </div>
      </div>`;
      return;
    }

    // 3) N003 (41.20 - 52.20): Follow one dollar note (HOLD 48.78-51.78)
    if (t < 52.20) {
      const sc = A.camScale(t, 41.20, 52.20, 1.025);
      const s2 = t >= 45.52;
      A.setNote('Follow One Dollar', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:430px;text-align:center;">
          <div class="hero c-ivory">$1</div>
          <div class="label c-slate" style="margin-top:8px;">Where does it sit?</div>
        </div>
        <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:430px;text-align:center;">
          <div class="hero c-amber">→</div>
          <div class="label c-ivory" style="margin-top:8px;">How does it move?</div>
        </div>
      </div>`;
      return;
    }

    // 4) N004 - N005 (52.20 - 81.96): Quick check (HOLD 62.06-65.06) -> Reveal: Only the record moves
    if (t < 81.96) {
      const sc = A.camScale(t, 52.20, 81.96, 1.025);
      const ans = t >= 65.40;
      const rec = t >= 70.44;
      const exm = t >= 73.50;
      A.setNote(ans ? 'Only Records Move' : 'Quick Check', 1, ans ? '#62C79B' : '#E8B05C');
      A.setDock(exm ? [{ text: 'EXAM · 3 OF 7', tone: 'amber', op: A.tw(t, 73.50, 0.4) }] : []);
      if (!ans) {
        // Neutral cards during question & hold (zero answer leak!)
        const hiOpt = t >= 56.5 && t < 61.7;
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="label c-slate">NY buyer pays:</div>
          <div class="scene-split" style="gap:24px;">
            <div class="card-box" style="width:430px;text-align:center;">
              <div class="keyline c-ivory">Mumbai Vault</div>
            </div>
            <div class="card-box" style="width:430px;text-align:center;">
              <div class="keyline c-ivory">New York Bank</div>
            </div>
          </div>
          <div class="label c-slate">${hiOpt ? 'Pick one' : 'Your call'}</div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${counterPlaneSVG(true)}
          <div class="scene-col" style="gap:16px;width:540px;align-items:stretch;">
            <div class="card-box ${!rec ? 'hi-sage' : ''}" style="text-align:center;">
              <div class="keyline c-sage">Stays in New York</div>
            </div>
            <div class="card-box ${rec ? 'hi-amber' : ''}" style="text-align:center;">
              <div class="hero ${rec ? 'c-amber' : 'c-slate'}">Only Record Moves</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // 5) N006 - N007a (81.96 - 114.90): Chennai -> NY (HOLD 88.75-92.75) -> Correspondent / Respondent
    if (t < 114.90) {
      const sc = A.camScale(t, 81.96, 114.90, 1.025);
      const ans = t >= 93.08;
      const corr = t >= 95.94;
      const resp = t >= 98.64;
      const agent = t >= 103.50;
      const noBr = t >= 108.50;
      A.setNote(ans ? 'Correspondent Banking' : 'No NY Branch', 1, ans ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      if (!ans) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${twoBanksSVG(true, false)}
          <div class="card-box" style="width:480px;text-align:center;">
            <div class="keyline c-ivory">No branch in NY</div>
            <div class="label c-slate" style="margin-top:10px;">What does it do?</div>
          </div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${twoBanksSVG(resp && !agent, corr || agent)}
          <div class="scene-col" style="gap:16px;width:520px;align-items:stretch;">
            <div class="card-box ${corr && !resp ? 'hi-sage' : ''}" style="text-align:center;">
              <div class="keyline c-sage">NY = Correspondent</div>
              ${agent ? `<div class="label c-amber" style="margin-top:6px;">Agent abroad</div>` : ''}
            </div>
            <div class="card-box ${resp && !agent ? 'hi-amber' : noBr ? 'hi-sage' : ''}" style="text-align:center;">
              <div class="keyline c-ivory">Chennai = Respondent</div>
              ${noBr ? `<div class="label c-slate" style="margin-top:6px;">No NY branch</div>` : ''}
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // 6) N008 - N008a (114.90 - 155.82): Services -> Account vs SWIFT-only
    if (t < 155.82) {
      const sc = A.camScale(t, 114.90, 155.82, 1.025);
      if (t < 133.12) {
        const s1 = t >= 119.58;
        const s2 = t >= 124.20;
        const s3 = t >= 128.50;
        A.setNote('Bank-to-Bank Services', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${s1 && !s2 ? 'hi-amber' : ''}" style="width:860px;text-align:center;">
            <div class="keyline c-ivory">Payments & LCs</div>
          </div>
          <div class="card-box ${s2 && !s3 ? 'hi-amber' : ''}" style="width:860px;text-align:center;opacity:${s2 ? 1 : 0.45};">
            <div class="keyline c-ivory">Bills & Guarantees</div>
          </div>
          <div class="card-box ${s3 ? 'hi-sage' : ''}" style="width:860px;text-align:center;opacity:${s3 ? 1 : 0.45};">
            <div class="keyline c-ivory">Invest Spare $</div>
          </div>
        </div>`;
      } else {
        const swiftSide = t >= 144.80;
        const advise = t >= 151.18;
        const reimb = t >= 138.00 && !swiftSide;
        A.setNote('Account vs Message', 1, swiftSide ? '#E8B05C' : '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${!swiftSide ? 'hi-sage' : ''}" style="width:480px;text-align:center;opacity:${swiftSide ? 0.52 : 1};">
            <div class="label c-sage">ACCOUNT</div>
            <div class="keyline c-ivory" style="margin-top:10px;">${reimb ? 'Pay · Reimburse' : 'Pay · Invest'}</div>
          </div>
          <div class="card-box ${swiftSide ? 'hi-amber' : ''}" style="width:480px;text-align:center;opacity:${swiftSide ? 1 : 0.45};">
            <div class="label c-amber">SWIFT ONLY</div>
            <div class="keyline c-ivory" style="margin-top:10px;">${advise ? 'Advise LC' : 'Message Link'}</div>
          </div>
        </div>`;
      }
      return;
    }

    // 7) N009 - N013 (155.82 - 212.04): Nostro / Vostro / Loro + Hook
    if (t < 212.04) {
      const sc = A.camScale(t, 155.82, 212.04, 1.025);
      if (t < 182.42) {
        const nostro = t >= 161.62;
        const vostro = t >= 170.58;
        const vWord = t >= 174.58;
        A.setNote(vostro ? 'Vostro = Yours' : 'Nostro = Ours', 1, vostro ? '#E8B05C' : '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${nostro && !vostro ? 'hi-sage' : ''}" style="width:470px;text-align:center;">
            <div class="label c-sage">OUR BANK</div>
            <div class="hero c-ivory" style="margin-top:8px;">${nostro ? 'NOSTRO' : 'NY $ Account'}</div>
            <div class="label c-slate" style="margin-top:8px;">Ours</div>
          </div>
          <div class="card-box ${vostro ? 'hi-amber' : ''}" style="width:470px;text-align:center;opacity:${vostro ? 1 : 0.35};">
            <div class="label c-amber">NY BANK</div>
            <div class="hero c-ivory" style="margin-top:8px;">${vWord ? 'VOSTRO' : 'Same Account'}</div>
            <div class="label c-slate" style="margin-top:8px;">Yours</div>
          </div>
        </div>`;
      } else if (t < 197.36) {
        const loro = t >= 189.64;
        const third = t >= 193.80;
        A.setNote(loro ? 'Loro = Theirs' : 'One Account', 1, '#E8B05C');
        A.setDock([]);
        if (!loro) {
          const notTwo = t >= 185.26;
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box ${notTwo ? 'hi-amber' : ''}" style="width:860px;text-align:center;">
              <div class="hero c-amber">1 Account · 2 Sides</div>
              <div class="label c-ivory" style="margin-top:10px;">Nostro & Vostro = Same Book</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box ${third ? 'hi-sage' : 'hi-amber'}" style="width:860px;text-align:center;">
              <div class="hero c-ivory">LORO = Theirs</div>
              <div class="label c-slate" style="margin-top:10px;">Third bank’s account</div>
            </div>
          </div>`;
        }
      } else {
        const p2 = t >= 202.38;
        const p3 = t >= 207.50;
        A.setNote('Hook', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${!p2 || p3 ? 'hi-amber' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-amber">Whose Account · Mouth</div>
          </div>
          <div class="scene-split" style="gap:18px;">
            <div class="card-box ${p2 && !p3 ? 'hi-sage' : ''}" style="width:280px;text-align:center;">
              <div class="keyline c-sage">Nostro</div>
              <div class="label c-slate">Ours</div>
            </div>
            <div class="card-box ${p2 && !p3 ? 'hi-amber' : ''}" style="width:280px;text-align:center;">
              <div class="keyline c-amber">Vostro</div>
              <div class="label c-slate">Yours</div>
            </div>
            <div class="card-box ${p2 && !p3 ? 'hi-coral' : ''}" style="width:280px;text-align:center;">
              <div class="keyline c-coral">Loro</div>
              <div class="label c-slate">Theirs</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // 8) N014 - N017 (212.04 - 273.34): Bank A / B / C 3-step drill (HOLDS 230.33, 242.37, 257.73)
    if (t < 273.34) {
      const sc = A.camScale(t, 212.04, 273.34, 1.025);
      if (t < 237.36) {
        const ans = t >= 234.28;
        const setup = t < 221.12;
        if (setup) {
          A.setNote('Desk Story', 1, '#E8B05C');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:880px;text-align:center;">
              <div class="keyline c-ivory">Bank A (Mumbai) $ at Bank B (NY)</div>
              <div class="label c-slate" style="margin-top:8px;">Check whose mouth speaks</div>
            </div>
          </div>`;
        } else {
          A.qaCard(stage, sc, 'Drill 1 / 3', 'Bank A writes to Bank B', 'NOSTRO · Ours', ans, 'sage');
        }
      } else if (t < 251.00) {
        const ans = t >= 246.62;
        const askB = t >= 241.00 && !ans;
        if (askB) {
          A.setNote('Your Call · Bank B', 1, '#E8B05C');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:880px;text-align:center;">
              <div class="label c-amber">BANK B SPEAKS</div>
              <div class="hero c-ivory" style="margin-top:8px;">What Does Bank B Call It?</div>
            </div>
          </div>`;
        } else {
          A.qaCard(stage, sc, 'Drill 2 / 3', 'Bank B replies to Bank A', 'VOSTRO · Yours', ans, 'sage');
        }
      } else {
        const ans = t >= 261.90;
        const tip = t >= 265.24;
        if (!tip) {
          A.qaCard(stage, sc, t >= 256.00 && !ans ? 'Your Call' : 'Drill 3 / 3', 'Bank C writes about Bank A', 'LORO · Theirs', ans, 'sage');
        } else {
          A.setNote('Check Who Speaks', 1, '#62C79B');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-sage" style="width:880px;text-align:center;">
              <div class="hero c-sage">LORO · Third Bank</div>
              <div class="label c-ivory" style="margin-top:10px;">Always check whose mouth speaks</div>
            </div>
          </div>`;
        }
      }
      return;
    }

    // 9) N018 - N018a (273.34 - 300.92): Mirror Account + Exam Mention
    if (t < 300.92) {
      const sc = A.camScale(t, 273.34, 300.92, 1.025);
      const mir = t >= 278.72;
      const exm = t >= 283.62;
      const trap = t >= 293.18;
      A.setNote(trap ? 'Speaker-Flip Trap' : 'Mirror Account', 1, trap ? '#E67A68' : '#62C79B');
      A.setDock(exm ? [{ text: 'EXAM · 2024 & 2026', tone: 'amber', op: A.tw(t, 283.62, 0.4) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${exm && !trap ? 'hi-amber' : mir && !trap ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
          <div class="hero c-ivory">${mir ? 'MIRROR ACCOUNT' : 'Our Copy of Nostro'}</div>
          <div class="label c-slate" style="margin-top:8px;">Checked vs NY</div>
        </div>
        ${trap ? `<div class="card-box hi-coral" style="width:880px;text-align:center;">
          <div class="keyline c-coral">Trap: Speaker Flips</div>
        </div>` : ''}
      </div>`;
      return;
    }

    // 10) N019 - N021 (300.92 - 350.12): Due diligence, Senior Mgmt -> Board, Shell Bank, FATF Rec 13
    if (t < 350.12) {
      const sc = A.camScale(t, 300.92, 350.12, 1.025);
      if (t < 322.34) {
        const pol = t >= 311.66;
        const chk = t >= 315.14;
        const aml = t >= 318.80;
        A.setNote('Check Other Bank', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${pol && !chk ? 'hi-amber' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">Board-Approved Policy</div>
          </div>
          <div class="card-box ${chk ? (aml ? 'hi-sage' : 'hi-amber') : ''}" style="width:880px;text-align:center;opacity:${chk ? 1 : 0.45};">
            <div class="keyline c-ivory">${aml ? 'Supervision & AML Controls' : 'Check Business & Supervision'}</div>
          </div>
        </div>`;
      } else if (t < 340.08) {
        const brd = t >= 324.46;
        const shell = t >= 327.78;
        const brass = t >= 334.00;
        A.setNote(shell ? 'Never a Shell Bank' : 'Approval Order', 1, shell ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        if (!shell) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box ${!brd ? 'hi-amber' : ''}" style="width:430px;text-align:center;">
              <div class="label c-amber">FIRST</div>
              <div class="keyline c-ivory" style="margin-top:8px;">Senior Management</div>
            </div>
            <div class="card-box ${brd ? 'hi-sage' : ''}" style="width:430px;text-align:center;opacity:${brd ? 1 : 0.45};">
              <div class="label c-sage">AFTERWARDS</div>
              <div class="keyline c-ivory" style="margin-top:8px;">Board / Committee</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-coral" style="width:880px;text-align:center;">
              <div class="hero c-coral">NEVER · Shell Bank</div>
              <div class="label c-ivory" style="margin-top:10px;">${brass ? 'Brass plate · No presence' : 'No physical presence'}</div>
            </div>
          </div>`;
        }
      } else {
        const fatf = t >= 344.20;
        A.setNote('Global Standard', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${fatf ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="hero c-ivory">FATF Recommendation 13</div>
            <div class="label c-slate" style="margin-top:10px;">Global anti-money-laundering standard</div>
          </div>
        </div>`;
      }
      return;
    }

    // 11) N022 - N026 (350.12 - 423.40): 4-question CH 1 test + Anchor
    const sc = A.camScale(t, 350.12, 423.40, 1.025);
    if (t < 356.62) {
      A.setNote('Chapter 1 Check', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:840px;text-align:center;">
          <div class="hero c-amber">4 Quick Checks</div>
          <div class="label c-ivory" style="margin-top:8px;">Names & Rules</div>
        </div>
      </div>`;
    } else if (t < 368.64) {
      const ans1 = t >= 367.34;
      const ask1 = t >= 361.60 && !ans1;
      if (ask1) {
        A.setNote('Your Call · 1 / 4', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:880px;text-align:center;">
            <div class="label c-amber">INDIAN BANK SPEAKS</div>
            <div class="hero c-ivory" style="margin-top:8px;">€ Account in Frankfurt = ?</div>
          </div>
        </div>`;
      } else {
        A.qaCard(stage, sc, 'Check 1 / 4', 'Indian bank € in Frankfurt', 'NOSTRO · Ours', ans1, 'sage');
      }
    } else if (t < 384.42) {
      A.qaCard(stage, sc, 'Check 2 / 4', 'Japanese bank ₹ in Mumbai', 'VOSTRO · Yours', t >= 379.96, 'sage');
    } else if (t < 399.34) {
      A.qaCard(stage, sc, 'Check 3 / 4', 'Shell bank with Board OK?', 'NO · NEVER', t >= 395.98, 'coral');
    } else if (t < 416.10) {
      A.qaCard(stage, sc, 'Check 4 / 4', 'Advising LC — need account?', 'NO · SWIFT Enough', t >= 409.26, 'sage');
    } else {
      const a2 = t >= 418.27;
      A.setNote('Chapter 1 Anchor', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${a2 ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
          <div class="hero c-ivory">1 Account · 3 Names</div>
          <div class="label c-coral" style="margin-top:10px;">Never a Shell Bank</div>
        </div>
      </div>`;
    }
  };
})();
