// CH 3 · EIGHT DEALS (643.10 – 801.65)
(function() {
  const A = window.A03;

  A.renderers[3] = function(t, stage) {
    const sc = A.camScale(t, 643.10, 801.65, 1.024);

    // 0) N036 - N037 (643.10 - 651.26): Intro (explicit beat transition at 643.44!)
    if (t < 651.26) {
      if (t < 643.44) {
        A.setNote('Chapter 3', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="label c-slate">EIGHT DEALS</div>
        </div>`;
        return;
      }
      const s2 = t >= 647.08;
      A.setNote('Branch Deals', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:860px;text-align:center;">
          <div class="hero c-amber">8 Branch Deals</div>
          <div class="label c-ivory">${s2 ? 'Call Before Me' : 'Name Each Rate'}</div>
        </div>
      </div>`;
      return;
    }

    // 1) Deal 1: N038 + HOLD (651.26 - 658.12) -> Reveal 658.36..659.70
    if (t < 659.70) {
      A.qaCard(stage, sc, 'Deal 1', 'Inward remittance paid in rupees', 'TT Buying', t >= 658.36, 'sage');
      return;
    }

    // 2) Deal 2: N039 + HOLD (659.70 - 666.25) -> Reveal 666.52..668.00
    if (t < 668.00) {
      A.qaCard(stage, sc, 'Deal 2', 'Outward fee sent abroad', 'TT Selling', t >= 666.52, 'amber');
      return;
    }

    // 3) Deal 3: N040 + HOLD (668.00 - 673.88) -> Reveal 673.88..675.40
    if (t < 675.40) {
      A.qaCard(stage, sc, 'Deal 3', 'Export bill bought at sight', 'Bill Buying', t >= 673.88, 'sage');
      return;
    }

    // 4) Deal 4: N041 + HOLD (675.40 - 681.68) -> Reveal 681.94..684.60
    if (t < 684.60) {
      A.qaCard(stage, sc, 'Deal 4', 'Import bill · No cover', 'Bill Selling', t >= 681.94, 'coral');
      return;
    }

    // 5) Deal 5: N042 + HOLD (684.60 - 693.30) -> N043 Reveal 693.54..700.16
    if (t < 700.16) {
      const rev = t >= 693.54;
      const s2  = t >= 696.80;
      A.setNote(rev ? (s2 ? 'Given In Exam' : 'Widest Spread') : 'Deal 5', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">Traveller buys dollar notes</div>
        </div>
        ${rev ? `<div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
          <div class="hero c-amber">Notes Selling Rate</div>
        </div>` : `<div class="label c-slate">Your call</div>`}
      </div>`;
      return;
    }

    // 6) Deal 6: N044 + HOLD (700.16 - 715.47) -> N045 Reveal 715.72..732.36
    if (t < 732.36) {
      const mat  = t >= 708.50;
      const rev  = t >= 715.72;
      const flip = t >= 722.00;
      if (!flip) {
        A.setNote(rev ? 'Deal 6' : mat ? 'Matures → ₹' : 'Deal 6', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div class="card-box ${mat && !rev ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
            <div class="keyline ${mat && !rev ? 'c-amber' : 'c-ivory'}">${mat ? 'FCNR(B) Matures → Rupees' : 'NRI FCNR(B) Deposit'}</div>
          </div>
          ${rev ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
            <div class="hero c-sage">TT Buying</div>
          </div>` : `<div class="label c-slate">Your call</div>`}
        </div>`;
      } else {
        A.setNote('In-And-Out Rule', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:480px;text-align:center;">
            <div class="label c-ivory">FCNR(B) → ₹</div>
            <div class="hero c-sage">TT Buy</div>
          </div>
          <div class="card-box hi-amber" style="width:480px;text-align:center;">
            <div class="label c-ivory">NRE ₹ → FCNR</div>
            <div class="hero c-amber">TT Sell</div>
          </div>
        </div>`;
      }
      return;
    }

    // 7) Deal 7: N046 + HOLD (732.36 - 743.74) -> N047 Reveal 744.04..755.98
    if (t < 755.98) {
      const rev  = t >= 744.04;
      const coll = t >= 750.50;
      if (!coll) {
        A.qaCard(stage, sc, 'Deal 7', 'Foreign cheque bought today', 'Bill Buying', rev, 'sage');
      } else {
        A.setNote('Cheque Split', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:480px;text-align:center;">
            <div class="label c-ivory">Bought Today</div>
            <div class="hero c-sage">Bill Buy</div>
          </div>
          <div class="card-box hi-amber" style="width:480px;text-align:center;">
            <div class="label c-ivory">Collection</div>
            <div class="hero c-amber">TT Buy</div>
          </div>
        </div>`;
      }
      return;
    }

    // 8) Deal 8: N048 + HOLD (755.98 - 774.34) -> N049 Reveal 774.58..784.24
    if (t < 784.24) {
      const rev = t >= 774.58;
      const chg = t >= 780.00;
      A.setNote(rev ? (chg ? '+ Charges + Int' : 'Flip Side') : 'Deal 8', 1, rev ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">Export bill returned unpaid</div>
        </div>
        ${rev ? `<div class="card-box hi-coral" style="width:940px;text-align:center;">
          <div class="hero c-coral">TT Selling</div>
        </div>` : `<div class="label c-slate">Your call</div>`}
      </div>`;
      return;
    }

    // 9) N050 - N051 (784.24 - 801.65): Score Check (beat at 787.6 inside 787.2 sentence!) + 3-Rule Summary
    if (t < 789.46) {
      const wellDone = t >= 787.60;
      A.setNote(wellDone ? 'Well Done!' : 'Score Check', 1, wellDone ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${wellDone ? 'hi-sage' : 'hi-amber'}" style="width:760px;text-align:center;">
          <div class="hero-xl ${wellDone ? 'c-sage' : 'c-amber'}">${wellDone ? '6+ / 8 ✓' : 'How Many?'}</div>
          <div class="label c-ivory">${wellDone ? 'Strong Score' : 'Out Of Eight'}</div>
        </div>
      </div>`;
      return;
    }
    const step = t < 793.8 ? 1 : t < 797.5 ? 2 : 3;
    A.setNote('Three Checks', 1, '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box row ${step === 1 ? 'hi-amber' : ''}" style="width:780px;padding:14px 28px;"><div class="label c-amber">1</div><div class="label c-ivory">In / Out</div></div>
      <div class="card-box row ${step === 2 ? 'hi-sage' : ''}"  style="width:780px;padding:14px 28px;"><div class="label c-sage">2</div><div class="label c-ivory">Instant / Wait</div></div>
      <div class="card-box row ${step === 3 ? 'hi-coral' : ''}" style="width:780px;padding:14px 28px;"><div class="label c-coral">3</div><div class="label c-ivory">Undone → Flip</div></div>
    </div>`;
  };
})();
