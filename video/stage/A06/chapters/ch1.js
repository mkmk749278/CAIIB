// CH 1: Opening, Homework & Cancellation (0.00 - 401.44)
window.A06.renderers[1] = function(t, stage) {
  const A = window.A06;

  // N001 (0.00 - 18.58): OfficerOS opening + exporter 2 months early hook + hold
  if (t < 18.58) {
    const sc = A.camScale(t, 0, 18.58, 1.03);
    if (t < 4.5) {
      A.setNote('CAIIB · BFM', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:92px;height:92px;border-radius:20px;"/>
        <div class="hero c-ivory">Forward Contract Changes</div>
        <div class="label c-amber">Cancel · Early · Rollover · Silence</div>
      </div>`;
      return;
    }
    const showQ = t >= 9.2;
    A.setNote(showQ ? 'Early Money?' : '3M Forward', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Paid 2M Early</div>
      </div>
      ${showQ ? `<div class="card-box" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">Free, or a price?</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N002 (18.58 - 34.18): Last class homework + hold
  if (t < 34.18) {
    const sc = A.camScale(t, 18.58, 34.18, 1.03);
    const rev = t >= 25.2;
    A.setNote(rev ? 'First Date · Bank Best' : 'Last Class Homework', 1, rev ? '#62C79B' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box" style="width:900px;text-align:center;">
        <div class="label c-slate">Bank Sale · Discount · Month 2</div>
        <div class="keyline c-ivory">${rev ? 'First Date · Bank Best' : 'Which date?'}</div>
      </div>
      ${rev ? `<div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">85.42</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N002a (34.18 - 52.86): Option delivery period full rule
  if (t < 52.86) {
    const sc = A.camScale(t, 34.18, 52.86, 1.03);
    const second = t >= 45.0;
    A.setNote('Option Period', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!second ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-sage">Start</div>
        <div class="keyline c-ivory">Buy Prem / Sell Disc</div>
      </div>
      <div class="card-box ${second ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">End</div>
        <div class="keyline c-ivory">Buy Disc / Sell Prem</div>
      </div>
    </div>`;
    return;
  }

  // N003 (52.86 - 64.16): Exam frequency — all 7 cycles
  if (t < 64.16) {
    const sc = A.camScale(t, 52.86, 64.16, 1.03);
    A.setNote('Exam Signal', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">7 / 7 Exam Cycles</div>
        <div class="label c-ivory">Forward Cancellation &amp; Sums</div>
      </div>
    </div>`;
    return;
  }

  // N004 (64.16 - 73.62): Ludhiana exporter $1,00,000 @ 86.05
  if (t < 73.62) {
    const sc = A.camScale(t, 64.16, 73.62, 1.03);
    A.setNote('Ludhiana Exporter', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="label c-slate">3-Month Bank Purchase</div>
        <div class="hero c-ivory">$1,00,000 @ 86.05</div>
      </div>
    </div>`;
    return;
  }

  // N004a (73.62 - 82.92): Paid 2 months early + hold
  if (t < 82.92) {
    const sc = A.camScale(t, 73.62, 82.92, 1.03);
    A.qaCard(stage, sc, 'Early Payment', 'Paid 2 Months Early', '', false, 'amber');
    return;
  }

  // N005 (82.92 - 92.32): Contract rate or market gain? + hold
  if (t < 92.32) {
    const sc = A.camScale(t, 82.92, 92.32, 1.03);
    A.qaCard(stage, sc, 'Open Question', 'Contract Rate or Market Gain?', '', false, 'amber');
    return;
  }

  // N006 (92.32 - 97.20): Keep question open
  if (t < 97.20) {
    const sc = A.camScale(t, 92.32, 97.20, 1.03);
    A.setNote('Keep It Open', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="hand-big c-amber">What does she actually get?</div>
      ${A.underlineSVG(A.tw(t, 92.8, 0.7), '#E8B05C', 480)}
    </div>`;
    return;
  }

  // N007 (97.20 - 102.98): Branch 1 — Cancellation
  if (t < 102.98) {
    const sc = A.camScale(t, 97.20, 102.98, 1.03);
    A.setNote('Branch 1 · Cancellation', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:860px;text-align:center;">
        <div class="label c-slate">Deal Is Off</div>
        <div class="hero c-amber">Customer Cancels</div>
      </div>
    </div>`;
    return;
  }

  // N008 (102.98 - 114.12): Hook 1 — Mirror deal on TT
  if (t < 114.12) {
    const sc = A.camScale(t, 102.98, 114.12, 1.03);
    A.setNote('Hook 1', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="hand-big c-sage">Cancel = Mirror Deal on TT</div>
      ${A.underlineSVG(A.tw(t, 104.2, 0.7), '#62C79B', 520)}
      <div class="label c-ivory">Opposite deal · Same date</div>
    </div>`;
    return;
  }

  // N009 (114.12 - 123.60): Bank buys $ = Purchase contract
  if (t < 123.60) {
    const sc = A.camScale(t, 114.12, 123.60, 1.03);
    A.setNote('Bank Perspective', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-slate">Bank Buys Dollars</div>
        <div class="hero c-ivory">Purchase Contract</div>
      </div>
    </div>`;
    return;
  }

  // N009b (123.60 - 138.50): Wording twist
  if (t < 138.50) {
    const sc = A.camScale(t, 123.60, 138.50, 1.03);
    const second = t >= 132.0;
    A.setNote('Wording Twist', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!second ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">Exporter Sale</div>
        <div class="keyline c-ivory">Bank Purchase</div>
      </div>
      <div class="card-box ${second ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-sage">Importer Buy</div>
        <div class="keyline c-ivory">Bank Sale</div>
      </div>
    </div>`;
    return;
  }

  // N009c (138.50 - 152.82): Normal maturity settlement
  if (t < 152.82) {
    const sc = A.camScale(t, 138.50, 152.82, 1.03);
    const showAns = t >= 146.5;
    A.setNote('Normal Maturity', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">$1,00,000 × 87.55</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">₹87,55,000</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N009a (152.82 - 159.40): Cancel purchase = TT selling
  if (t < 159.40) {
    const sc = A.camScale(t, 152.82, 159.40, 1.03);
    A.setNote('Mirror Rate', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-slate">Cancel Purchase Contract</div>
        <div class="hero c-sage">TT Selling Rate</div>
      </div>
    </div>`;
    return;
  }

  // N010 (159.40 - 168.04): Quick check — cancel sale contract + hold
  if (t < 168.04) {
    const sc = A.camScale(t, 159.40, 168.04, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Cancel Sale Contract · Which Rate?', '', false, 'amber');
    return;
  }

  // N011 (168.04 - 176.16): TT buying + settle difference
  if (t < 176.16) {
    const sc = A.camScale(t, 168.04, 176.16, 1.03);
    A.qaCard(stage, sc, 'Mirror Deal', 'Cancel Sale Contract', 'TT Buying', true, 'sage');
    return;
  }

  // N012 (176.16 - 190.98): Worked purchase cancel setup
  if (t < 190.98) {
    const sc = A.camScale(t, 176.16, 190.98, 1.03);
    A.setNote('Worked Example · Purchase', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:460px;text-align:center;">
        <div class="label c-slate">Contract</div>
        <div class="keyline c-ivory">$1,00,000 @ 86.05</div>
      </div>
      <div class="card-box" style="width:460px;text-align:center;">
        <div class="label c-slate">Maturity Spot</div>
        <div class="keyline c-amber">86.38 / 86.40</div>
      </div>
    </div>`;
    return;
  }

  // N013 (190.98 - 205.94): Calc 86.40 * 1.0012 + hold (no spoiler!)
  if (t < 205.94) {
    const sc = A.camScale(t, 190.98, 205.94, 1.03);
    A.setNote('TT Selling · Margin 0.12%', 1, '#E8B05C');
    const disp = t < 195.0 ? '86.40' : t < 197.5 ? '1.0012' : '86.40 × 1.0012';
    const key = t < 195.0 ? '0' : t < 197.5 ? '×' : '=';
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:440px;text-align:center;">
        <div class="label c-slate">Ask + 0.12%</div>
        <div class="keyline c-ivory">86.40 × 1.0012</div>
      </div>
      ${A.calcHTML(disp, key)}
    </div>`;
    return;
  }

  // N013a (205.94 - 212.08): Reveal 86.5037
  if (t < 212.08) {
    const sc = A.camScale(t, 205.94, 212.08, 1.03);
    A.setNote('Rounded to 4 Places', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="label c-sage">TT Selling</div>
        <div class="hero c-sage">86.5037</div>
      </div>
      ${A.calcHTML('86.5037', '=')}
    </div>`;
    return;
  }

  // N014 (212.08 - 223.56): Who pays? + hold
  if (t < 223.56) {
    const sc = A.camScale(t, 212.08, 223.56, 1.03);
    A.qaCard(stage, sc, 'Who Pays?', 'Bought 86.05 · Sold 86.5037', '', false, 'amber');
    return;
  }

  // N015 (223.56 - 237.46): Exporter pays · Calc + hold
  if (t < 237.46) {
    const sc = A.camScale(t, 223.56, 237.46, 1.03);
    A.setNote('Exporter Pays', 1, '#E67A68');
    const disp = t < 227.5 ? '86.5037' : '0.4537 × 1L';
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:460px;text-align:center;">
        <div class="label c-coral">Exporter Pays</div>
        <div class="keyline c-ivory">(86.5037 − 86.05) × 1L</div>
      </div>
      ${A.calcHTML(disp, '=')}
    </div>`;
    return;
  }

  // N015b (237.46 - 240.98): Reveal ₹45,370
  if (t < 240.98) {
    const sc = A.camScale(t, 237.46, 240.98, 1.03);
    A.setNote('Cancellation Loss', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:860px;text-align:center;">
        <div class="label c-coral">Exporter Pays</div>
        <div class="hero c-coral">₹45,370</div>
      </div>
    </div>`;
    return;
  }

  // N015a (240.98 - 253.26): Purchase contract rule
  if (t < 253.26) {
    const sc = A.camScale(t, 240.98, 253.26, 1.03);
    A.setNote('Purchase Contract Rule', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:460px;text-align:center;">
        <div class="label c-coral">Cancel &gt; Contract</div>
        <div class="keyline c-ivory">Customer Pays</div>
      </div>
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">Cancel &lt; Contract</div>
        <div class="keyline c-ivory">Bank Pays</div>
      </div>
    </div>`;
    return;
  }

  // N015c (253.26 - 263.42): Past exams
  if (t < 263.42) {
    const sc = A.camScale(t, 253.26, 263.42, 1.03);
    A.setNote('Past Exam Record', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="label c-slate">Tested Repeatedly</div>
        <div class="keyline c-amber">Jun 2023 · Dec 2025 · Jun 2026</div>
      </div>
    </div>`;
    return;
  }

  // N016 (263.42 - 294.76): Your turn — Sale contract $50,000 + 12s hold
  if (t < 294.76) {
    const sc = A.camScale(t, 263.42, 294.76, 1.03);
    A.setNote('Your Turn · Bank Sale', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:480px;text-align:center;">
        <div class="label c-slate">Importer · Bank Sale</div>
        <div class="keyline c-ivory">$50,000 @ 86.20</div>
      </div>
      <div class="card-box" style="width:440px;text-align:center;">
        <div class="label c-slate">Spot · Margin 0.08%</div>
        <div class="keyline c-amber">85.80 / 85.82</div>
      </div>
    </div>`;
    return;
  }

  // N017 (294.76 - 308.56): Reveal 85.7314 and ₹23,430
  if (t < 308.56) {
    const sc = A.camScale(t, 294.76, 308.56, 1.03);
    const showPay = t >= 303.5;
    A.setNote('TT Buying · From Bid', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">85.80 × 0.9992</div>
        <div class="hero c-sage">85.7314</div>
      </div>
      ${showPay ? `<div class="card-box hi-coral" style="width:460px;text-align:center;">
        <div class="label c-coral">Importer Pays</div>
        <div class="hero c-coral">₹23,430</div>
      </div>` : A.calcHTML('85.7314', '=')}
    </div>`;
    return;
  }

  // N017a (308.56 - 315.90): Sale contract mirror rule
  if (t < 315.90) {
    const sc = A.camScale(t, 308.56, 315.90, 1.03);
    A.setNote('Sale Contract Rule', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:460px;text-align:center;">
        <div class="label c-coral">Cancel &lt; Contract</div>
        <div class="keyline c-ivory">Customer Pays</div>
      </div>
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">Cancel &gt; Contract</div>
        <div class="keyline c-ivory">Bank Pays</div>
      </div>
    </div>`;
    return;
  }

  // N018 (315.90 - 327.10): Common slip — coral strike-through TT selling
  if (t < 327.10) {
    const sc = A.camScale(t, 315.90, 327.10, 1.03);
    const p = A.tw(t, 317.8, 0.7);
    A.setNote('Common Exam Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="strike-wrap">
        <div class="hero c-slate">TT Selling</div>
        ${A.strikeSVG(p)}
      </div>
      <div class="card-box hi-sage" style="width:760px;text-align:center;">
        <div class="label c-sage">Bank Cancels Sale</div>
        <div class="hero c-sage">TT Buying</div>
      </div>
    </div>`;
    return;
  }

  // N018a (327.10 - 352.22): How the examiner asks now (2 beats)
  if (t < 352.22) {
    const sc = A.camScale(t, 327.10, 352.22, 1.03);
    const typed = t >= 343.0;
    A.setNote('Examiner Evolution', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box ${!typed ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">Dec 2025</div>
        <div class="keyline c-ivory">5-Question Case</div>
      </div>
      <div class="card-box ${typed ? 'hi-coral' : ''}" style="width:460px;text-align:center;">
        <div class="label c-coral">Typed Answers</div>
        <div class="keyline c-ivory">Exact 4 Decimals</div>
      </div>
    </div>`;
    return;
  }

  // N019 (352.22 - 359.10): Before maturity = Forward TT
  if (t < 359.10) {
    const sc = A.camScale(t, 352.22, 359.10, 1.03);
    A.setNote('Before Maturity', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="label c-slate">Cancel Before Maturity</div>
        <div class="hero c-sage">Forward TT Rate</div>
      </div>
    </div>`;
    return;
  }

  // N020 (359.10 - 365.80): Loss paid in one go or quarterly instalments
  if (t < 365.80) {
    const sc = A.camScale(t, 359.10, 365.80, 1.03);
    A.setNote('Loss Recovery', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-slate">Cancellation Loss</div>
        <div class="keyline c-ivory">Lump Sum · Quarterly Instalments</div>
      </div>
    </div>`;
    return;
  }

  // N021 (365.80 - 374.04): Mirror check Q1 + hold
  if (t < 374.04) {
    const sc = A.camScale(t, 365.80, 374.04, 1.03);
    A.qaCard(stage, sc, 'Mirror Check · 1', 'Purchase Contract Cancelled?', '', false, 'amber');
    return;
  }

  // N022 (374.04 - 386.00): Answer Q1 -> Q2 + hold
  if (t < 386.00) {
    const sc = A.camScale(t, 374.04, 386.00, 1.03);
    if (t < 376.5) {
      A.qaCard(stage, sc, 'Mirror Check · 1', 'Purchase Contract Cancelled', 'TT Selling', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Mirror Check · 2', '1 Month Before Maturity?', '', false, 'amber');
    return;
  }

  // N023 (386.00 - 394.54): Answer Q2 — Forward TT
  if (t < 394.54) {
    const sc = A.camScale(t, 386.00, 394.54, 1.03);
    A.qaCard(stage, sc, 'Mirror Check · 2', 'Before Maturity', 'Forward TT Rate', true, 'sage');
    return;
  }

  // N024 (394.54 - 401.44): Mirror check Q3 + hold
  const sc = A.camScale(t, 394.54, 401.44, 1.03);
  A.qaCard(stage, sc, 'Mirror Check · 3', 'Sale Contract Cancelled?', '', false, 'amber');
};
