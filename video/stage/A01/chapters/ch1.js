// CH 1 · THE COUNTER (0.00 – 235.40)
(function () {
  const A = window.A01;

  function counterSVG(mode) {
    const bankHi = mode === 'bank';
    const custHi = mode === 'cust';
    return `<svg width="420" height="240" viewBox="0 0 420 240" style="flex-shrink:0;">
      <rect x="20" y="18" width="380" height="86" rx="14" fill="#171F27" stroke="#E8B05C" stroke-width="2.5"/>
      <line x1="48" y1="46" x2="195" y2="46" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>
      <line x1="225" y1="46" x2="372" y2="46" stroke="#E67A68" stroke-width="6" stroke-linecap="round"/>
      <line x1="48" y1="76" x2="195" y2="76" stroke="#62C79B" stroke-width="6" stroke-linecap="round"/>
      <line x1="225" y1="76" x2="372" y2="76" stroke="#62C79B" stroke-width="6" stroke-linecap="round"/>
      <rect x="40" y="164" width="340" height="54" rx="12" fill="#232F3B" stroke="#8D99A6" stroke-width="2.5"/>
      <circle cx="128" cy="136" r="20" fill="${bankHi ? '#62C79B' : '#2F3E4D'}" stroke="#F5F0E6" stroke-width="2.5"/>
      <circle cx="292" cy="136" r="20" fill="${custHi ? '#E8B05C' : '#2F3E4D'}" stroke="#F5F0E6" stroke-width="2.5"/>
      <path d="M156 136 L264 136" stroke="#E8B05C" stroke-width="3.5" stroke-dasharray="6 6"/>
    </svg>`;
  }

  function airportSVG() {
    return `<svg width="380" height="230" viewBox="0 0 380 230" style="flex-shrink:0;">
      <rect x="20" y="20" width="340" height="190" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="2.5"/>
      <rect x="44" y="42" width="136" height="146" rx="12" fill="rgba(98,199,155,0.14)" stroke="#62C79B" stroke-width="2.5"/>
      <text x="112" y="108" text-anchor="middle" fill="#62C79B" font-family="DMSans,sans-serif" font-size="34" font-weight="800">BUY</text>
      <path d="M112 128 L112 164 M98 150 L112 164 L126 150" fill="none" stroke="#62C79B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="200" y="42" width="136" height="146" rx="12" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="2.5"/>
      <text x="268" y="108" text-anchor="middle" fill="#E67A68" font-family="DMSans,sans-serif" font-size="34" font-weight="800">SELL</text>
      <path d="M268 164 L268 128 M254 142 L268 128 L282 142" fill="none" stroke="#E67A68" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  A.renderers[1] = function (t, stage) {
    // 1. N001 (0.00 - 20.74, hold 16.38 +4s)
    if (t < 20.74) {
      const sc = A.camScale(t, 0, 20.74, 1.028);
      A.setNote('Forex Counter', A.tw(t, 0.4, 0.6));
      const ask = t >= 10.5;
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${counterSVG('neutral')}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="keyline c-ivory" style="text-align:left;">Board rate is:</div>
          <div class="card-box ${ask ? 'hi-amber' : ''}" style="text-align:center;">
            <div class="label c-ivory">Bank Buying</div>
          </div>
          <div class="card-box ${ask ? 'hi-amber' : ''}" style="text-align:center;">
            <div class="label c-ivory">Bank Selling</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 2. N002 (20.74 - 31.50)
    if (t < 31.50) {
      const sc = A.camScale(t, 20.74, 31.50, 1.028);
      A.setNote('Exam Weight', 1);
      if (t >= 26.0) A.setDock([{ text: 'ASKED IN EXAM', tone: 'amber', op: A.tw(t, 26.0, 0.5) }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">7 / 7 Exams</div>
        <div class="keyline c-ivory">Read any rate board</div>
      </div>`;
      return;
    }

    // 3. N003 (31.50 - 41.02)
    if (t < 41.02) {
      const sc = A.camScale(t, 31.50, 41.02, 1.028);
      A.setNote('4 Dollar Rates', 1);
      const show4 = t >= 35.0;
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${counterSVG('neutral')}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;opacity:${show4 ? 1 : 0.4};">
          <div class="card-box row"><span class="label c-amber">Higher 1</span></div>
          <div class="card-box row"><span class="label c-amber">Higher 2</span></div>
          <div class="card-box row"><span class="label c-ivory">Lower 1</span></div>
          <div class="card-box row"><span class="label c-ivory">Lower 2</span></div>
        </div>
      </div>`;
      return;
    }

    // 4. N004 (41.02 - 53.90)
    if (t < 53.90) {
      const sc = A.camScale(t, 41.02, 53.90, 1.028);
      A.setNote('Two Customers', 1);
      const s2 = t >= 47.5;
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="flex:1;height:290px;justify-content:center;align-items:center;text-align:center;">
          <div class="hero c-ivory">$18,000</div>
          <div class="label c-slate">Father · Fees</div>
        </div>
        <div class="card-box ${s2 ? 'hi-amber' : ''}" style="flex:1;height:290px;justify-content:center;align-items:center;text-align:center;opacity:${s2 ? 1 : 0.25};">
          <div class="hero c-ivory">$40,000</div>
          <div class="label c-slate">Exporter · Bill</div>
        </div>
      </div>`;
      return;
    }

    // 5. N004a + N004b (53.90 - 66.96, hold 58.92 +3s)
    if (t < 66.96) {
      const sc = A.camScale(t, 53.90, 66.96, 1.025);
      const ans = t >= 61.92;
      A.setNote(ans ? 'Exporter = IN' : 'Exporter · $40,000', 1, ans ? '#62C79B' : '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="keyline c-ivory">Exporter's $40,000:</div>
        <div style="display:flex;gap:28px;width:900px;">
          <div class="card-box ${ans ? 'hi-sage' : ''}" style="flex:1;align-items:center;padding:28px;">
            <div class="hero ${ans ? 'c-sage' : 'c-ivory'}">IN</div>
          </div>
          <div class="card-box" style="flex:1;align-items:center;padding:28px;opacity:${ans ? 0.35 : 1};">
            <div class="hero c-ivory">OUT</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 6. N005 (66.96 - 79.96, hold 74.59 +5s)
    if (t < 79.96) {
      const sc = A.camScale(t, 66.96, 79.96, 1.025);
      A.setNote('Father · $18,000', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="keyline c-ivory">Father gets which rate?</div>
        <div style="display:flex;gap:28px;width:900px;">
          <div class="card-box" style="flex:1;align-items:center;padding:28px;">
            <div class="hero c-ivory">Higher</div>
          </div>
          <div class="card-box" style="flex:1;align-items:center;padding:28px;">
            <div class="hero c-ivory">Lower</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 7. N006 - N007 (79.96 - 88.86)
    if (t < 88.86) {
      const sc = A.camScale(t, 79.96, 88.86, 1.025);
      const strikeP = A.tw(t, 85.12, 0.55);
      A.setNote(t >= 85.12 ? 'Wrong' : 'First Thought', 1, t >= 85.12 ? '#E67A68' : '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box" style="width:940px;align-items:center;padding:34px;">
          <div class="keyline c-ivory">Father buys $ →
            <span class="strike-wrap c-amber">Buying Rate?${A.strikeSVG(strikeP)}</span>
          </div>
        </div>
      </div>`;
      return;
    }

    // 8. N008 (88.86 - 98.22)
    if (t < 98.22) {
      const sc = A.camScale(t, 88.86, 98.22, 1.025);
      A.setNote("Bank's Side", 1, '#62C79B');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${counterSVG('bank')}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
          <div class="hero c-amber">BANK'S PRICE</div>
          ${A.underlineSVG(A.tw(t, 91.5, 0.6), '#E8B05C', 420)}
          <div class="label c-slate">Not customer's</div>
        </div>
      </div>`;
      return;
    }

    // 9. N009 - N010 (98.22 - 112.62)
    if (t < 112.62) {
      const sc = A.camScale(t, 98.22, 112.62, 1.025);
      const askIn = t >= 100.8 && t < 102.8;
      const askOut = t >= 102.8 && t < 104.34;
      const inOn = t >= 104.34;
      const outOn = t >= 107.2;
      A.setNote(inOn ? 'IN = Buy · OUT = Sell' : 'One Question', 1, inOn ? '#62C79B' : '#E8B05C');
      const leftCls = inOn ? 'hi-sage' : askIn ? 'hi-amber' : '';
      const rightCls = outOn ? 'hi-coral' : askOut ? 'hi-amber' : '';
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${leftCls}" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="hero ${inOn ? 'c-sage' : askIn ? 'c-amber' : 'c-ivory'}">${inOn ? 'IN → BUY' : 'Coming IN?'}</div>
        </div>
        <div class="card-box ${rightCls}" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="hero ${outOn ? 'c-coral' : askOut ? 'c-amber' : 'c-ivory'}">${outOn ? 'OUT → SELL' : 'Going OUT?'}</div>
        </div>
      </div>`;
      return;
    }

    // 10. N011 (112.62 - 126.84)
    if (t < 126.84) {
      const sc = A.camScale(t, 112.62, 126.84, 1.025);
      A.setNote('Airport Booth', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${airportSVG()}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
          <div class="hero c-ivory">Buy Low · Sell High</div>
          <div class="label c-amber">Bank keeps gap</div>
        </div>
      </div>`;
      return;
    }

    // 11. N012 (126.84 - 147.28)
    if (t < 147.28) {
      const sc = A.camScale(t, 126.84, 147.28, 1.025);
      const hook = t >= 138.0;
      A.setNote(hook ? 'Keep This Hook' : 'Direct Quote', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero-xl c-sage" style="opacity:${hook ? 1 : 0.35};">B = Buying = Below</div>
        ${hook ? A.underlineSVG(A.tw(t, 139.0, 0.7), '#62C79B', 560) : ''}
        <div class="label c-ivory">Buying = Lower</div>
      </div>`;
      return;
    }

    // 12. N013 (147.28 - 156.08)
    if (t < 156.08) {
      const sc = A.camScale(t, 147.28, 156.08, 1.025);
      A.setNote('Father · $18,000', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:940px;align-items:center;padding:32px;gap:16px;">
          <div class="label c-ivory">Dollars OUT</div>
          <div class="hero c-coral">Bank SELLS · Higher</div>
        </div>
      </div>`;
      return;
    }

    // 13. N014 (156.08 - 163.32)
    if (t < 163.32) {
      const sc = A.camScale(t, 156.08, 163.32, 1.025);
      A.setNote('Exporter · $40,000', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;align-items:center;padding:32px;gap:16px;">
          <div class="label c-ivory">Dollars IN</div>
          <div class="hero c-sage">Bank BUYS · Lower</div>
        </div>
      </div>`;
      return;
    }

    // 14. N015 (163.32 - 170.44)
    if (t < 170.44) {
      const sc = A.camScale(t, 163.32, 170.44, 1.025);
      A.setNote('Switch Sides', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${counterSVG('bank')}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
          <div class="label c-slate"><span class="strike-wrap">Customer's Side${A.strikeSVG(A.tw(t, 164.5, 0.5))}</span></div>
          <div class="hero c-sage">Bank's Side</div>
        </div>
      </div>`;
      return;
    }

    // 15. N016 (170.44 - 187.48, hold 183.22 +4s)
    if (t < 187.48) {
      const sc = A.camScale(t, 170.44, 187.48, 1.025);
      A.qaCard(stage, sc, 'Drill 1 / 3', 'Son sends $2,500 home', 'BUYING · $ IN', false, 'sage');
      return;
    }

    // 16. N017 (187.48 - 201.18, hold 196.86 +4s)
    if (t < 201.18) {
      const sc = A.camScale(t, 187.48, 201.18, 1.025);
      if (t < 190.6) {
        A.qaCard(stage, sc, 'Drill 1 / 3', 'Son sends $2,500 home', 'BUYING · $ IN', true, 'sage');
      } else {
        A.qaCard(stage, sc, 'Drill 2 / 3', '$5,000 abroad · Medical', 'SELLING · $ OUT', false, 'coral');
      }
      return;
    }

    // 17. N018 (201.18 - 214.68, hold 210.41 +4s)
    if (t < 214.68) {
      const sc = A.camScale(t, 201.18, 214.68, 1.025);
      if (t < 204.2) {
        A.qaCard(stage, sc, 'Drill 2 / 3', '$5,000 abroad · Medical', 'SELLING · $ OUT', true, 'coral');
      } else {
        A.qaCard(stage, sc, 'Drill 3 / 3', 'Importer pays supplier abroad', 'SELLING · $ OUT', false, 'coral');
      }
      return;
    }

    // 18. N019 (214.68 - 225.12)
    if (t < 225.12) {
      const sc = A.camScale(t, 214.68, 225.12, 1.025);
      A.qaCard(stage, sc, 'Drill 3 / 3', 'Importer pays supplier abroad', 'SELLING · $ OUT', true, 'coral');
      return;
    }

    // 19. N020 (225.12 - 235.40) CH 1 Anchor
    const sc = A.camScale(t, 225.12, 235.40, 1.025);
    A.setNote('CH 1 Anchor', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;align-items:center;padding:28px;gap:14px;">
        <div class="hero c-ivory">IN = Buy · OUT = Sell</div>
        <div class="keyline c-sage">B = Buying = Below</div>
      </div>
    </div>`;
  };
})();
