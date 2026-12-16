window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 3,
  title: '3. BUILD THE 4 RATES',
  nextTitle: '4. COUNTER DEALS',
  start: 421.73,
  end: 686.60,
  render(t) {
    const A = window.A01;
    let signpost = 'BUILDING THE 4 MERCHANT RATES LIVE';
    let html = '';
    const op = A.fade(t, 421.73, 686.60, 0.35, 0.35);

    const rates = {
      interbank: '85.40 / 85.42',
      tt_sell:   t >= 482.03 ? '85.5054' : '',
      tt_buy:    t >= 516.03 ? '85.3573' : '',
      bill_buy:  t >= 545.60 ? '85.2719' : '',
      bill_sell: t >= 588.27 ? '85.6337' : '',
    };

    let active = 'interbank', col = 'amber';
    if (t >= 461.40 && t < 495.23) { active = 'tt_sell'; col = 'coral'; }
    else if (t >= 495.23 && t < 518.97) { active = 'tt_buy'; col = 'sage'; }
    else if (t >= 518.97 && t < 552.13) { active = 'bill_buy'; col = 'sage'; }
    else if (t >= 552.13 && t < 617.03) { active = 'bill_sell'; col = 'coral'; }
    else if (t >= 617.03) { active = null; }

    const ladderX = t >= 617.03 && t < 623.73 ? 640 : 340;
    html += A.renderLadder(ladderX, 360, { active, activeColor: col, rates, op });

    // Right side live chalkboard math
    if (t >= 421.73 && t < 461.40) {
      html += `<div class="sans amber" style="position:absolute;left:600px;top:210px;font-size:18px;font-weight:700;letter-spacing:0.12em;">TODAY'S MARGINS</div>`;
      html += `<div class="sans ivory" style="position:absolute;left:600px;top:255px;font-size:24px;line-height:1.7;">
        TT Selling: <span class="coral">+0.10%</span> &nbsp;·&nbsp; Bill Selling: <span class="coral">+0.15%</span><br/>
        TT Buying: <span class="sage">−0.05%</span> &nbsp;·&nbsp; Bill Buying: <span class="sage">−0.15%</span>
      </div>`;
      if (t >= 456.43) {
        html += A.svgThinkingRing(840, 440, (t - 456.43) / 5.0, 'CALCULATORS READY');
      }
    }
    else if (t >= 461.40 && t < 495.23) {
      html += `<div class="sans coral" style="position:absolute;left:600px;top:210px;font-size:16px;font-weight:700;letter-spacing:0.12em;">STEP 1 · TT SELLING</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:600px;top:250px;font-size:44px;">Ask + 0.10%</div>`;
      html += `<div class="hand amber" style="position:absolute;left:600px;top:315px;font-size:44px;">85.42 × 1.001</div>`;
      if (t < 482.03 && t >= 476.03) {
        html += A.svgThinkingRing(760, 440, (t - 476.03) / 6.0, 'CALCULATE');
      }
      if (t >= 482.03) {
        html += `<div class="hand coral" style="position:absolute;left:600px;top:385px;font-size:52px;">= 85.50542</div>`;
      }
    }
    else if (t >= 495.23 && t < 518.97) {
      html += `<div class="sans sage" style="position:absolute;left:600px;top:210px;font-size:16px;font-weight:700;letter-spacing:0.12em;">STEP 2 · TT BUYING</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:600px;top:250px;font-size:44px;">Bid − 0.05%</div>`;
      html += `<div class="hand amber" style="position:absolute;left:600px;top:315px;font-size:44px;">85.40 × 0.9995</div>`;
      if (t < 516.03 && t >= 510.03) {
        html += A.svgThinkingRing(760, 440, (t - 510.03) / 6.0, 'CALCULATE');
      }
      if (t >= 516.03) {
        html += `<div class="hand sage" style="position:absolute;left:600px;top:385px;font-size:52px;">= 85.3573</div>`;
      }
    }
    else if (t >= 518.97 && t < 552.13) {
      html += `<div class="sans sage" style="position:absolute;left:600px;top:210px;font-size:16px;font-weight:700;letter-spacing:0.12em;">STEP 3 · BILL BUYING</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:600px;top:250px;font-size:44px;">Bid − 0.15%</div>`;
      html += `<div class="hand amber" style="position:absolute;left:600px;top:315px;font-size:44px;">85.40 × 0.9985</div>`;
      if (t < 545.60 && t >= 530.60) {
        html += A.svgThinkingRing(760, 440, (t - 530.60) / 15.0, 'YOUR TURN');
      }
      if (t >= 545.60) {
        html += `<div class="hand sage" style="position:absolute;left:600px;top:385px;font-size:52px;">= 85.2719</div>`;
      }
    }
    else if (t >= 552.13 && t < 617.03) {
      html += `<div class="sans coral" style="position:absolute;left:600px;top:195px;font-size:16px;font-weight:700;letter-spacing:0.12em;">STEP 4 · BILL SELLING (CHAINED!)</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:600px;top:235px;font-size:42px;">TT Selling + 0.15%</div>`;
      html += `<div class="hand amber" style="position:absolute;left:600px;top:295px;font-size:42px;">85.50542 × 1.0015</div>`;
      if (t < 588.27 && t >= 583.27) {
        html += A.svgThinkingRing(760, 420, (t - 583.27) / 5.0, 'CALCULATE');
      }
      if (t >= 588.27) {
        html += `<div class="hand coral" style="position:absolute;left:600px;top:360px;font-size:50px;">= 85.6337</div>`;
      }
      if (t >= 591.5) {
        html += `<div class="hand slate" style="position:absolute;left:600px;top:435px;font-size:34px;">85.42 × 1.0015 = 85.5482</div>`;
        html += A.svgStrike(598, 434, 340, 42, (t - 592.0) / 0.5);
      }
    }
    else if (t >= 623.73) {
      signpost = 'QUICK CHECKS ON THE LADDER';
      if (t < 640.0) {
        html += `<div class="hand ivory" style="position:absolute;left:600px;top:240px;font-size:40px;">1. Which sits closer to the market?</div>`;
        if (t >= 630.40 && t < 633.43) html += A.svgThinkingRing(780, 370, (t - 630.40) / 3.03, 'YOUR CALL');
        if (t >= 633.43) html += `<div class="hand sage" style="position:absolute;left:600px;top:330px;font-size:46px;">TT Rates (zero wait)</div>`;
      } else if (t < 661.50) {
        html += `<div class="hand ivory" style="position:absolute;left:600px;top:240px;font-size:40px;">2. Who decides the margin size?</div>`;
        if (t >= 643.60 && t < 646.57) html += A.svgThinkingRing(780, 370, (t - 643.60) / 2.97, 'YOUR CALL');
        if (t >= 646.57) html += `<div class="hand amber" style="position:absolute;left:600px;top:330px;font-size:46px;">Each Bank itself</div>`;
      } else {
        html += `<div class="hand ivory" style="position:absolute;left:600px;top:240px;font-size:40px;">3. Bill Selling margin added to?</div>`;
        if (t >= 669.63 && t < 672.63) html += A.svgThinkingRing(780, 370, (t - 669.63) / 3.0, 'YOUR CALL');
        if (t >= 672.63) html += `<div class="hand coral" style="position:absolute;left:600px;top:330px;font-size:46px;">On top of TT Selling</div>`;
      }
    }

    return { signpost, html };
  }
});
