window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 2,
  title: '2. BUY LOW / SELL HIGH · 5-RUNG LADDER',
  nextTitle: '3. BUILD THE 4 RATES',
  start: 227.17,
  end: 421.73,
  render(t) {
    const A = window.A01;
    let signpost = 'THE INTERBANK MARKET';
    let html = '';

    // 227.17 - 281.83s: Interbank Bid / Ask & Spread
    if (t < 281.83) {
      const op = A.fade(t, 227.17, 281.83, 0.35, 0.35);
      html += `<div class="sans amber" style="position:absolute;left:0;right:0;top:160px;text-align:center;font-size:20px;font-weight:700;letter-spacing:0.12em;opacity:${op.toFixed(3)};">
        INTERBANK SCREEN
      </div>`;
      html += `<div class="sans ivory" style="position:absolute;left:0;right:0;top:210px;text-align:center;font-size:64px;font-weight:700;opacity:${op.toFixed(3)};">
        <span class="sage">85.40</span> &nbsp;/&nbsp; <span class="coral">85.42</span>
      </div>`;

      if (t >= 248.73 && t < 251.70) {
        html += A.svgThinkingRing(640, 390, (t - 248.73) / 2.97, 'WHICH IS BID?');
      }
      if (t >= 251.70) {
        const w1 = A.wipe(t, 251.8, 0.5);
        html += `<div class="hand sage" style="position:absolute;left:360px;top:305px;width:240px;text-align:center;font-size:38px;${A.styleWipe(w1, op)}">
          Bid (Buy)
        </div>`;
      }
      if (t >= 257.5) {
        const w2 = A.wipe(t, 257.6, 0.5);
        html += `<div class="hand coral" style="position:absolute;left:680px;top:305px;width:240px;text-align:center;font-size:38px;${A.styleWipe(w2, op)}">
          Ask / Offer (Sell)
        </div>`;
      }
      if (t >= 264.10) {
        const w3 = A.wipe(t, 264.2, 0.6);
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:405px;text-align:center;font-size:44px;${A.styleWipe(w3, op)}">
          Spread = Ask − Bid = 2 paise
        </div>`;
      }
    }

    // 281.83 - 379.53s: Merchant Market, FEDAI & Timing (TT vs Bill)
    else if (t < 379.53) {
      signpost = 'MERCHANT MARKET · MARGIN & TIMING';
      const op = A.fade(t, 281.83, 379.53, 0.35, 0.35);

      const vis = ['interbank'];
      if (t >= 326.97) vis.push('tt_sell', 'tt_buy');
      if (t >= 346.27) vis.push('bill_sell', 'bill_buy');

      let active = 'interbank', col = 'amber';
      if (t >= 326.97 && t < 336.5) { active = 'tt_buy'; col = 'sage'; }
      else if (t >= 336.5 && t < 346.27) { active = 'tt_sell'; col = 'coral'; }
      else if (t >= 356.03 && t < 367.5) { active = 'bill_buy'; col = 'sage'; }
      else if (t >= 367.5) { active = 'bill_sell'; col = 'coral'; }

      html += A.renderLadder(380, 360, { visibleRungs: vis, active, activeColor: col, op });

      if (t < 316.33) {
        html += `<div class="hand ivory" style="position:absolute;left:640px;top:235px;font-size:44px;opacity:${op.toFixed(3)};">
          Interbank + <span class="amber">Bank's Margin</span>
        </div>`;
        if (t >= 300.43) {
          const w = A.wipe(t, 300.6, 0.6);
          html += `<div class="sans slate" style="position:absolute;left:640px;top:325px;font-size:21px;line-height:1.65;${A.styleWipe(w, op)}">
            <span class="amber">FEDAI</span> → which rate for which deal<br/>
            <span class="ivory">Each Bank</span> → size of margin
          </div>`;
        }
      } else if (t < 346.27) {
        const w0 = A.wipe(t, 316.5, 0.55);
        html += `<div class="hand sage" style="position:absolute;left:640px;top:220px;font-size:46px;${A.styleWipe(w0, op)}">
          TT = Instant (Zero Wait)
        </div>`;
        if (t >= 322.0) {
          const w1 = A.wipe(t, 322.0, 0.55);
          html += `<div class="sans ivory" style="position:absolute;left:640px;top:300px;font-size:21px;line-height:1.65;${A.styleWipe(w1, op)}">
            <span class="sage">TT Buying</span> sits just below Bid
          </div>`;
        }
        if (t >= 332.0) {
          const w2 = A.wipe(t, 332.0, 0.55);
          html += `<div class="sans ivory" style="position:absolute;left:640px;top:345px;font-size:21px;line-height:1.65;${A.styleWipe(w2, op)}">
            <span class="coral">TT Selling</span> sits just above Ask
          </div>`;
        }
        if (t >= 339.0) {
          const w3 = A.wipe(t, 339.0, 0.55);
          html += `<div class="hand amber" style="position:absolute;left:640px;top:410px;font-size:34px;${A.styleWipe(w3, op)}">
            Closest rungs to the Interbank screen
          </div>`;
        }
      } else {
        const w0 = A.wipe(t, 346.4, 0.55);
        html += `<div class="hand coral" style="position:absolute;left:640px;top:220px;font-size:46px;${A.styleWipe(w0, op)}">
          Bill = Wait + Documents
        </div>`;
        if (t >= 352.0) {
          const w1 = A.wipe(t, 352.0, 0.55);
          html += `<div class="sans ivory" style="position:absolute;left:640px;top:300px;font-size:21px;line-height:1.65;${A.styleWipe(w1, op)}">
            Bank pays first or handles shipping docs
          </div>`;
        }
        if (t >= 361.0) {
          const w2 = A.wipe(t, 361.0, 0.55);
          html += `<div class="sans ivory" style="position:absolute;left:640px;top:345px;font-size:21px;line-height:1.65;${A.styleWipe(w2, op)}">
            → One rung further from market
          </div>`;
        }
        if (t >= 369.0) {
          const w3 = A.wipe(t, 369.0, 0.55);
          html += `<div class="hand amber" style="position:absolute;left:640px;top:410px;font-size:34px;${A.styleWipe(w3, op)}">
            More risk & wait → wider margin
          </div>`;
        }
      }
    }

    // 379.53 - 421.73s: Complete 5-Rung Ladder + Close Eyes Check
    else {
      signpost = 'THE 5-RUNG FOREX LADDER · TOP TO BOTTOM';
      const op = A.fade(t, 379.53, 421.73, 0.35, 0.35);
      let active = null, col = 'amber';
      if (t >= 411.33) { active = 'bill_sell'; col = 'coral'; }
      html += A.renderLadder(640, 360, { active, activeColor: col, op });

      if (t >= 406.37 && t < 411.33) {
        html += A.svgThinkingRing(960, 360, (t - 406.37) / 4.96, 'HIGHEST / LOWEST?');
      }
      if (t >= 411.33) {
        html += `<div class="hand coral" style="position:absolute;left:880px;top:175px;font-size:36px;">← Highest: Bill Selling</div>`;
        html += `<div class="hand sage" style="position:absolute;left:880px;top:495px;font-size:36px;">← Lowest: Bill Buying</div>`;
      }
    }

    return { signpost, html };
  }
});
