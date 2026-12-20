// CH 2 · FOUR RATES (197.24 – 643.10)
(function() {
  const A = window.A03;

  A.renderers[2] = function(t, stage) {
    // 1) N011 - N018b (197.24 - 323.96): Sum 1 — USD 85.60 / 85.62 (All 4 Rates)
    if (t < 323.96) {
      const sc = A.camScale(t, 197.24, 323.96, 1.024);
      if (t < 209.92) {
        A.setNote('Sum 1 · Quote', 1, '#E8B05C');
        A.setDock([{ text: 'Press Along', tone: 'amber' }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:860px;text-align:center;">
            <div class="label c-amber">Interbank USD</div>
            <div class="hero-xl c-ivory">85.60 / 85.62</div>
          </div>
        </div>`;
        return;
      }
      if (t < 220.64) {
        const step = t < 212.8 ? 1 : t < 215.2 ? 2 : t < 217.6 ? 3 : 4;
        A.setNote('Four Margins', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
          <div class="card-box row ${step === 1 ? 'hi-sage' : ''}" style="width:760px;padding:12px 26px;">
            <div class="label c-ivory">TT Buy</div><div class="label c-sage">0.08%</div>
          </div>
          <div class="card-box row ${step === 2 ? 'hi-sage' : ''}" style="width:760px;padding:12px 26px;">
            <div class="label c-ivory">Bill Buy</div><div class="label c-sage">0.15%</div>
          </div>
          <div class="card-box row ${step === 3 ? 'hi-amber' : ''}" style="width:760px;padding:12px 26px;">
            <div class="label c-ivory">TT Sell</div><div class="label c-amber">0.12%</div>
          </div>
          <div class="card-box row ${step === 4 ? 'hi-coral' : ''}" style="width:760px;padding:12px 26px;">
            <div class="label c-ivory">Bill Sell</div><div class="label c-coral">+0.15%</div>
          </div>
        </div>`;
        return;
      }
      if (t < 228.10) {
        A.qaCard(stage, sc, 'TT Buying', 'Start from Bid or Ask?', 'Bid', false, 'sage');
        return;
      }
      if (t < 245.08) {
        const rev = t >= 241.92;
        const step = t >= 231.5;
        A.setNote(rev ? 'TT Buying' : 'Bid × 0.9992', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
            <div class="label c-sage">TT Buy (Bid)</div>
            <div class="keyline c-ivory">${step ? '85.60 × 0.9992' : 'From Bid'}</div>
            <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '85.5315' : '?'}</div>
          </div>
          ${A.calcHTML(rev ? '85.5315' : step ? '0.9992' : '85.60', rev ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 262.52) {
        const rev = t >= 259.69;
        const step = t >= 249.5;
        A.setNote(rev ? 'Bill Buying' : 'Off Bid', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
            <div class="label c-sage">Bill Buy (Bid)</div>
            <div class="keyline c-ivory">${step ? '85.60 × 0.9985' : 'Not Off TT'}</div>
            <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '85.4716' : '?'}</div>
          </div>
          ${A.calcHTML(rev ? '85.4716' : step ? '0.9985' : '85.60', rev ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 297.94) {
        const revFull = t >= 274.31;
        const revRnd  = t >= 277.48;
        const keepFull = t >= 288.08;
        A.setNote(keepFull ? 'Keep Full' : revRnd ? 'Round 4 Dec' : 'TT Selling', 1, keepFull ? '#E8B05C' : revFull ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${keepFull ? 'hi-amber' : revFull ? 'hi-sage' : ''}" style="width:650px;text-align:center;">
            <div class="label c-amber">TT Sell (Ask)</div>
            <div class="keyline c-ivory">${keepFull ? 'Do Not Clear' : '85.62 × 1.0012'}</div>
            <div class="hero ${keepFull ? 'c-amber' : revFull ? 'c-sage' : 'c-slate'}">${keepFull ? '85.722744' : revRnd ? '85.7227' : revFull ? '85.722744' : '?'}</div>
          </div>
          ${A.calcHTML(revFull ? '85.722744' : '1.0012', revFull ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 311.34) {
        const rev = t >= 308.58;
        A.setNote(rev ? 'Bill Selling' : 'On Full Figure', 1, rev ? '#62C79B' : '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${rev ? 'hi-sage' : 'hi-coral'}" style="width:650px;text-align:center;">
            <div class="label c-coral">Bill Selling</div>
            <div class="keyline c-ivory">85.722744 × 1.0015</div>
            <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '85.8513' : '?'}</div>
          </div>
          ${A.calcHTML(rev ? '85.8513' : '1.0015', rev ? '=' : '×')}
        </div>`;
        return;
      }
      const s2 = t >= 317.5;
      A.setNote('Forward Bridge', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:480px;text-align:center;">
          <div class="label c-amber">Step 1</div>
          <div class="keyline c-ivory">Spot ± Forward</div>
        </div>
        <div class="hero c-amber">→</div>
        <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:420px;text-align:center;">
          <div class="label c-sage">Step 2</div>
          <div class="keyline c-ivory">Apply Margin</div>
        </div>
      </div>`;
      return;
    }

    // 2) N019 - N023 (323.96 - 396.78): Sum 1 Recap + Sum 2 (EUR 5,000)
    if (t < 396.78) {
      const sc = A.camScale(t, 323.96, 396.78, 1.024);
      if (t < 329.38) {
        A.setNote('Sum 1 Done', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
          <div class="card-box row hi-coral" style="width:740px;padding:10px 26px;"><div class="label">Bill Sell</div><div class="label c-coral">85.8513</div></div>
          <div class="card-box row hi-amber" style="width:740px;padding:10px 26px;"><div class="label">TT Sell</div><div class="label c-amber">85.7227</div></div>
          <div class="card-box row hi-sage"  style="width:740px;padding:10px 26px;"><div class="label">TT Buy</div><div class="label c-sage">85.5315</div></div>
          <div class="card-box row hi-sage"  style="width:740px;padding:10px 26px;"><div class="label">Bill Buy</div><div class="label c-sage">85.4716</div></div>
        </div>`;
        return;
      }
      if (t < 352.90) {
        const showRate = t >= 344.5;
        const revAns   = t >= 349.8;
        A.setNote(showRate ? 'TT Buying' : 'Sum 2 · EUR', 1, showRate ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${revAns ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
            <div class="label c-amber">EUR 5,000 Inward</div>
            <div class="keyline c-ivory">${showRate ? '99.20 × 0.9992' : '99.20 / 99.24'}</div>
            <div class="hero ${revAns ? 'c-sage' : 'c-slate'}">${revAns ? '99.1206' : '0.08%'}</div>
          </div>
          ${A.calcHTML(revAns ? '99.1206' : showRate ? '0.9992' : '99.20', revAns ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 374.08) {
        const fedai = t >= 359.04;
        const s2 = t >= 366.5;
        A.setNote(fedai ? 'FEDAI 5.8' : 'Exam Rule', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
            <div class="hero c-amber">${fedai ? 'FEDAI Rule 5.8' : '4-Decimal Rate'}</div>
            <div class="label c-ivory">${s2 ? 'Bank Decides ₹ Rounding' : fedai ? 'Rupee Or Paise' : 'Multiply Rounded Rate'}</div>
          </div>
        </div>`;
        return;
      }
      const rev = t >= 390.00;
      A.setNote(rev ? 'Sum 2 Answer' : 'Your Step', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-amber">5,000 × 99.1206</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '₹ 4,95,603' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(rev ? '495603' : '99.1206', rev ? '=' : '×')}
      </div>`;
      return;
    }

    // 3) N024 - N029b (396.78 - 506.84): Sum 3 (GBP 8,000 Import Bill) + Traps
    if (t < 506.84) {
      const sc = A.camScale(t, 396.78, 506.84, 1.024);
      if (t < 440.96) {
        const showMargins = t >= 409.36;
        A.setNote('Sum 3', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;text-align:center;">
            <div class="label c-amber">GBP 8,000 · No Cover</div>
            <div class="hero c-ivory">114.50 / 114.55</div>
            <div class="keyline c-coral">${showMargins ? 'TT 0.12% · Bill +0.15%' : 'Which Rate?'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 461.76) {
        const revRate = t >= 450.0;
        const revRs   = t >= 457.5;
        A.setNote(revRs ? 'Sum 3 Answer' : 'Bill Selling', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:650px;text-align:center;">
            <div class="label c-coral">Bill Sell (2 Steps)</div>
            <div class="keyline c-ivory">${revRate ? '114.8595' : '114.55 × 1.0012'}</div>
            <div class="hero c-sage">${revRs ? '₹ 9,18,876' : revRate ? '× 8,000' : '× 1.0015'}</div>
          </div>
          ${A.calcHTML(revRs ? '918876' : revRate ? '114.8595' : '1.0015', revRs || revRate ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 484.74) {
        const pStrike = A.tw(t, 466.0, 0.7);
        const s2 = t >= 475.0;
        A.setNote(s2 ? 'Two-Step Right' : 'Check Screen', 1, s2 ? '#62C79B' : '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:460px;text-align:center;">
            <div class="label c-coral">One-Step</div>
            <div class="hero c-coral"><span class="strike-wrap">114.8593${A.strikeSVG(pStrike)}</span></div>
          </div>
          <div class="card-box hi-sage" style="width:460px;text-align:center;">
            <div class="label c-sage">Two-Step</div>
            <div class="hero c-sage">114.8595</div>
          </div>
        </div>`;
        return;
      }
      const isTrap = t >= 493.04;
      const s2 = t >= 499.5;
      A.setNote(isTrap ? 'Exam Traps' : 'Override Rule', 1, isTrap ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${isTrap ? 'hi-coral' : 'hi-amber'}" style="width:900px;text-align:center;">
          <div class="hero ${isTrap ? 'c-coral' : 'c-amber'}">${isTrap ? (s2 ? 'Both Options Planted' : 'Distractor Rate') : 'Booked Contract'}</div>
          <div class="label c-ivory">${isTrap ? 'Use Two Steps' : 'Beats Card Rate'}</div>
        </div>
      </div>`;
      return;
    }

    // 4) N030 - N035 (506.84 - 592.76): Sum 4 (USD 25,000 Export Bill) + 2 Slip Checks + Anchor
    if (t < 592.76) {
      const sc = A.camScale(t, 506.84, 592.76, 1.024);
      if (t < 554.66) {
        const revRate = t >= 540.82;
        const revRs   = t >= 545.50;
        const transit = t >= 549.80;
        A.setNote(transit ? 'Before Interest' : revRate ? 'Sum 4 Answer' : 'Sum 4', 1, revRate ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${revRate ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
            <div class="label c-amber">USD 25,000 · Sight</div>
            <div class="keyline c-ivory">${revRate ? '85.4716' : 'Bid 85.60 · 0.15%'}</div>
            <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 21,36,790' : '₹ ?'}</div>
          </div>
          ${A.calcHTML(revRs ? '2136790' : revRate ? '85.4716' : '85.60', revRs ? '=' : '×')}
        </div>`;
        return;
      }
      if (t < 566.50) {
        const ans = t >= 564.88;
        A.qaCard(stage, sc, 'Slip Check 1', 'TT Selling starts from Bid or Ask?', 'The Ask', ans, 'amber');
        return;
      }
      if (t < 584.68) {
        const ans = t >= 578.84;
        A.qaCard(stage, sc, ans ? 'Keep Full' : 'Slip Check 2', 'Bill Selling: Rounded or Full?', 'Full Figure', ans, 'sage');
        return;
      }
      const s2 = t >= 588.6;
      A.setNote('Board Anchor', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box row hi-sage"  style="width:760px;padding:14px 28px;"><div class="label c-sage">Buy</div><div class="label c-ivory">← Bid</div></div>
        <div class="card-box row hi-amber" style="width:760px;padding:14px 28px;"><div class="label c-amber">Sell</div><div class="label c-ivory">← Ask</div></div>
        <div class="card-box row ${s2 ? 'hi-coral' : ''}" style="width:760px;padding:14px 28px;"><div class="label c-coral">Bill Sell</div><div class="label c-ivory">2 Steps</div></div>
      </div>`;
      return;
    }

    // 5) N035a - N035c (592.76 - 643.10): Two-Bank Quote Comparison
    const sc = A.camScale(t, 592.76, 643.10, 1.024);
    if (t < 602.74) {
      A.setNote('Rival Bank Slip', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="hero c-amber">Bank A</div>
          <div class="label c-ivory">Your Desk</div>
        </div>
        <div class="card-box" style="width:440px;text-align:center;">
          <div class="hero c-ivory">Bank B</div>
          <div class="label c-slate">Rival</div>
        </div>
      </div>`;
      return;
    }
    const isInward = t >= 614.5;
    const isSixW   = t >= 624.5;
    const isPast   = t >= 629.48;
    A.setNote(isPast ? 'Jun 2019 Exam' : isSixW ? 'Six-Word Rule' : isInward ? 'Inward' : 'Outward', 1, isPast ? '#E67A68' : '#62C79B');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box ${!isInward || isSixW ? 'hi-amber' : ''}" style="width:480px;text-align:center;">
        <div class="label c-amber">Outward</div>
        <div class="hero c-ivory">Cheaper Ask</div>
      </div>
      <div class="card-box ${isInward || isSixW ? 'hi-sage' : ''}" style="width:480px;text-align:center;">
        <div class="label c-sage">Inward</div>
        <div class="hero c-ivory">Richer Bid</div>
      </div>
    </div>`;
  };
})();
