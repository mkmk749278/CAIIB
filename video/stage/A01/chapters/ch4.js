// CH 4 · DEALS & UNDO (681.35 – 1043.80)
(function () {
  const A = window.A01;

  function flipSVG() {
    return `<svg width="360" height="150" viewBox="0 0 360 150" style="flex-shrink:0;">
      <rect x="10" y="34" width="128" height="78" rx="14" fill="rgba(98,199,155,0.16)" stroke="#62C79B" stroke-width="2.5"/>
      <text x="74" y="84" text-anchor="middle" fill="#62C79B" font-family="DMSans,sans-serif" font-size="34" font-weight="800">BUY</text>
      <path d="M148 54 C172 32, 188 32, 212 54" fill="none" stroke="#E8B05C" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="212,54 200,48 205,60" fill="#E8B05C"/>
      <path d="M212 92 C188 114, 172 114, 148 92" fill="none" stroke="#E8B05C" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="148,92 160,98 155,86" fill="#E8B05C"/>
      <rect x="222" y="34" width="128" height="78" rx="14" fill="rgba(230,122,104,0.16)" stroke="#E67A68" stroke-width="2.5"/>
      <text x="286" y="84" text-anchor="middle" fill="#E67A68" font-family="DMSans,sans-serif" font-size="34" font-weight="800">SELL</text>
    </svg>`;
  }

  A.renderers[4] = function (t, stage) {
    // 1. N049 (681.35 - 693.98, hold 689.78 +4s)
    if (t < 693.98) {
      const sc = A.camScale(t, 681.35, 693.98, 1.025);
      A.qaCard(stage, sc, 'Quick Check', 'Bill Sell: Ask or TT Sell?', 'TT SELLING', false, 'coral');
      return;
    }

    // 2. N049a (693.98 - 708.04)
    if (t < 708.04) {
      const sc = A.camScale(t, 693.98, 708.04, 1.025);
      if (t < 698.0) {
        A.qaCard(stage, sc, 'Quick Check', 'Bill Sell: Ask or TT Sell?', 'TT SELLING', true, 'coral');
      } else {
        A.setNote('FEDAI Rules', 1);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="hero c-amber">5 Counter Deals</div>
          <div class="keyline c-ivory">Name the rate first</div>
        </div>`;
      }
      return;
    }

    // 3. N051 - N052 (708.04 - 719.88, hold 711.76 +4s)
    if (t < 719.88) {
      const sc = A.camScale(t, 708.04, 719.88, 1.025);
      A.qaCard(stage, sc, 'Deal 1 / 5', 'Inward remittance in ₹', 'TT BUYING', t >= 716.02, 'sage');
      return;
    }

    // 4. N053 - N054 (719.88 - 730.86, hold 725.45 +4s)
    if (t < 730.86) {
      const sc = A.camScale(t, 719.88, 730.86, 1.025);
      A.qaCard(stage, sc, 'Deal 2 / 5', 'Outward remittance abroad', 'TT SELLING', t >= 729.68, 'coral');
      return;
    }

    // 5. N055 - N056 (730.86 - 750.32, hold 742.92 +4s)
    if (t < 750.32) {
      const sc = A.camScale(t, 730.86, 750.32, 1.025);
      A.qaCard(stage, sc, 'Deal 3 / 5', 'Exporter bill bought today', 'BILL BUYING', t >= 747.16, 'sage');
      return;
    }

    // 6. N057 (750.32 - 765.16, hold 761.16 +4s)
    if (t < 765.16) {
      const sc = A.camScale(t, 750.32, 765.16, 1.025);
      A.qaCard(stage, sc, 'Deal 4 / 5', 'Export bill on collection', 'TT BUYING', false, 'sage');
      return;
    }

    // 7. N058 (765.16 - 775.86) Collection Trap Reveal
    if (t < 775.86) {
      const sc = A.camScale(t, 765.16, 775.86, 1.025);
      const sp = A.tw(t, 766.0, 0.5);
      A.setNote('Exam Trap', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:18px;">
        <div class="label c-slate"><span class="strike-wrap c-coral">Bill Buying${A.strikeSVG(sp)}</span></div>
        <div class="hero c-sage">Collection = TT Buying</div>
        ${A.underlineSVG(A.tw(t, 771.0, 0.6), '#62C79B', 480)}
      </div>`;
      return;
    }

    // 8. N059 - N060 (775.86 - 788.58, hold 783.46 +4s)
    if (t < 788.58) {
      const sc = A.camScale(t, 775.86, 788.58, 1.025);
      A.qaCard(stage, sc, 'Deal 5 / 5', 'Retiring import bill', 'BILL SELLING', t >= 787.70, 'coral');
      return;
    }

    // 9. N061 (788.58 - 809.38) Forward beats board
    if (t < 809.38) {
      const sc = A.camScale(t, 788.58, 809.38, 1.025);
      A.setNote('Top Rule', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;align-items:center;padding:34px;gap:14px;">
          <div class="hero c-amber">Forward Beats Board</div>
          <div class="label c-ivory">Contract rate first</div>
        </div>
      </div>`;
      return;
    }

    // 10. N062 (809.38 - 829.12, hold 823.92 +5s) Export bill unpaid
    if (t < 829.12) {
      const sc = A.camScale(t, 809.38, 829.12, 1.025);
      A.qaCard(stage, sc, 'Unpaid Export', 'Export bill unpaid · Rate?', 'TT SELLING', false, 'coral');
      return;
    }

    // 11. N063 - N065 (829.12 - 862.36) Crystallisation = TT Selling
    if (t < 862.36) {
      const sc = A.camScale(t, 829.12, 862.36, 1.025);
      if (t < 834.80) {
        const sp = A.tw(t, 831.5, 0.5);
        A.setNote('Export Unpaid', 1, '#E67A68');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:18px;">
          <div class="label c-slate"><span class="strike-wrap c-coral">Bill Rate${A.strikeSVG(sp)}</span></div>
          <div class="card-box hi-coral" style="width:920px;align-items:center;padding:26px;">
            <div class="hero c-coral">TT SELLING</div>
          </div>
        </div>`;
      } else if (t < 839.50) {
        A.setNote('Why TT Selling?', 1, '#E8B05C');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;align-items:center;padding:30px;gap:14px;">
            <div class="hero c-ivory">Paid ₹ · $ Never Came</div>
          </div>
        </div>`;
      } else if (t < 843.98) {
        A.setNote('Why TT Selling?', 1, '#E67A68');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:940px;align-items:center;padding:30px;gap:14px;">
            <div class="hero c-coral">He Owes $ → Bank Sells</div>
          </div>
        </div>`;
      } else if (t < 849.00) {
        A.setNote('No Documents Move', 1, '#E67A68');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:940px;align-items:center;padding:28px;gap:14px;">
            <div class="hero c-coral">Plain Conversion</div>
            <div class="keyline c-ivory">TT Selling</div>
          </div>
        </div>`;
      } else if (t < 855.00) {
        A.setNote('Key Term', 1, '#E8B05C');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:14px;">
          <div class="hero-xl c-amber">Crystallisation</div>
          ${A.underlineSVG(A.tw(t, 849.5, 0.6), '#E8B05C', 460)}
          <div class="keyline c-ivory">Unpaid $ → ₹ Debt</div>
        </div>`;
      } else {
        A.setNote('Timing Rule', 1, '#62C79B');
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:940px;align-items:center;padding:28px;gap:14px;">
            <div class="hero c-sage">Bank's Policy</div>
            <div class="keyline c-ivory">Exam gives the day</div>
          </div>
        </div>`;
      }
      return;
    }

    // 12. N066 (862.36 - 880.28, hold 877.02 +3s) Buyer pays later
    if (t < 880.28) {
      const sc = A.camScale(t, 862.36, 880.28, 1.025);
      A.setNote('Dollars Later', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;align-items:center;padding:30px;gap:14px;">
          <div class="hero c-sage">TT Buying / Contract</div>
        </div>
      </div>`;
      return;
    }

    // 13. N067 - N067a (880.28 - 922.94) Forward cancellation mirrors
    if (t < 922.94) {
      const sc = A.camScale(t, 880.28, 922.94, 1.025);
      const saleOn = t >= 900.44;
      A.setNote('Cancellation', 1);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-coral" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="tag32 c-slate">PURCHASE UNDONE</div>
          <div class="hero c-coral">TT Selling</div>
        </div>
        <div class="card-box ${saleOn ? 'hi-sage' : ''}" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;opacity:${saleOn ? 1 : 0.3};">
          <div class="tag32 c-slate">SALE UNDONE</div>
          <div class="hero c-sage">TT Buying</div>
        </div>
      </div>`;
      return;
    }

    // 14. N068 (922.94 - 934.24) Undo = Flip on TT
    if (t < 934.24) {
      const sc = A.camScale(t, 922.94, 934.24, 1.025);
      A.setNote('Core Rule', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${flipSVG()}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="hero-xl c-amber">Undo = Flip on TT</div>
          ${A.underlineSVG(A.tw(t, 924.0, 0.7), '#E8B05C', 480)}
        </div>
      </div>`;
      return;
    }

    // 15. N069 (934.24 - 957.78, hold 952.51 +5s) LC unpaid import bill trap (NEUTRAL!)
    if (t < 957.78) {
      const sc = A.camScale(t, 934.24, 957.78, 1.025);
      A.setNote('LC Default', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="keyline c-ivory">Import bill unpaid · Flip?</div>
        <div style="display:flex;gap:28px;width:820px;">
          <div class="card-box" style="flex:1;align-items:center;padding:28px;"><div class="hero c-ivory">YES</div></div>
          <div class="card-box" style="flex:1;align-items:center;padding:28px;"><div class="hero c-ivory">NO</div></div>
        </div>
      </div>`;
      return;
    }

    // 16. N070 (957.78 - 983.50) Side by side contrast (<= 11 words)
    if (t < 983.50) {
      const sc = A.camScale(t, 957.78, 983.50, 1.025);
      A.setNote('No Flip', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="tag32 c-amber">EXPORT UNPAID</div>
          <div class="hero c-coral">TT Sell</div>
        </div>
        <div class="card-box hi-coral" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="tag32 c-coral">IMPORT UNPAID</div>
          <div class="hero c-coral">Bill Sell</div>
        </div>
      </div>`;
      return;
    }

    // 17. N071 (983.50 - 996.56, hold 992.39 +4s) Case 1
    if (t < 996.56) {
      const sc = A.camScale(t, 983.50, 996.56, 1.025);
      A.qaCard(stage, sc, 'Case 1 / 3', 'Advance import payment abroad', 'TT SELLING', false, 'coral');
      return;
    }

    // 18. N072 (996.56 - 1014.56, hold 1010.56 +4s) Reveal 1 + Case 2
    if (t < 1014.56) {
      const sc = A.camScale(t, 996.56, 1014.56, 1.025);
      if (t < 1000.5) {
        A.qaCard(stage, sc, 'Case 1 / 3', 'Advance import payment abroad', 'TT SELLING', true, 'coral');
      } else {
        A.qaCard(stage, sc, 'Case 2 / 3', 'Crystallised export paid later', 'TT BUYING', false, 'sage');
      }
      return;
    }

    // 19. N073 (1014.56 - 1031.16, hold 1026.98 +4s) Reveal 2 + Case 3
    if (t < 1031.16) {
      const sc = A.camScale(t, 1014.56, 1031.16, 1.025);
      if (t < 1019.0) {
        A.qaCard(stage, sc, 'Case 2 / 3', 'Crystallised export paid later', 'TT BUYING', true, 'sage');
      } else {
        A.qaCard(stage, sc, 'Case 3 / 3', 'Forward booked at 85.30', '85.30 CONTRACT', false, 'sage');
      }
      return;
    }

    // 20. N073a (1031.16 - 1035.98) Reveal 3
    if (t < 1035.98) {
      const sc = A.camScale(t, 1031.16, 1035.98, 1.025);
      A.qaCard(stage, sc, 'Case 3 / 3', 'Forward booked at 85.30', '85.30 CONTRACT', true, 'sage');
      return;
    }

    // 21. N074 (1035.98 - 1043.80) CH 4 Anchor
    const sc = A.camScale(t, 1035.98, 1043.80, 1.025);
    A.setNote('CH 4 Anchor', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;align-items:center;padding:28px;gap:14px;">
        <div class="hero c-amber">Undo = Flip on TT</div>
        <div class="keyline c-ivory">Import Unpaid = No Flip</div>
      </div>
    </div>`;
  };
})();
