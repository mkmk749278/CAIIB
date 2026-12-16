window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 7,
  title: '7. EXAM SUMS',
  nextTitle: '8. 6 PAST-EXAM Qs',
  start: 1087.03,
  end: 1212.33,
  render(t) {
    const A = window.A01;
    let signpost = 'FULL EXAM-STYLE CASE · 4 LINKED STEPS';
    let html = '';
    const op = A.fade(t, 1087.03, 1212.33, 0.35, 0.35);

    // Left panel: Given exam data (clean minimal slate, no heavy card)
    html += `
      <div style="position:absolute;left:75px;top:140px;width:390px;padding:20px 24px;border-left:2px solid rgba(232,176,92,0.45);opacity:${op.toFixed(3)};">
        <div class="sans slate" style="font-size:15px;font-weight:700;letter-spacing:0.12em;">GIVEN IN EXAM CASE</div>
        <div class="hand ivory" style="font-size:36px;margin-top:6px;">$25,000 Import Bill</div>
        <div class="sans slate" style="font-size:17px;margin-top:4px;">Retiring bill · no forward</div>
        <div class="sans slate" style="font-size:15px;font-weight:700;letter-spacing:0.12em;margin-top:20px;">INTERBANK SCREEN</div>
        <div class="hand amber" style="font-size:38px;margin-top:4px;">84.60 / 84.64</div>
        <div class="sans slate" style="font-size:15px;font-weight:700;letter-spacing:0.12em;margin-top:20px;">MARGINS</div>
        <div class="sans ivory" style="font-size:20px;line-height:1.65;margin-top:6px;">
          TT Sell: <span class="coral">+0.15%</span><br/>
          Bill Sell: <span class="coral">+0.20%</span><br/>
          TT Buy: <span class="sage">−0.05%</span>
        </div>
      </div>`;

    // Right side: 4 linked steps
    if (t >= 1119.50 && t < 1139.07) {
      html += `<div class="sans coral" style="position:absolute;left:530px;top:165px;font-size:15px;font-weight:700;letter-spacing:0.12em;">STEP 1 · SIDE & RUNG</div>`;
      if (t >= 1123.10 && t < 1127.10) html += A.svgThinkingRing(760, 320, (t - 1123.10) / 4.0, 'WHICH RUNG?');
      if (t >= 1127.10) {
        html += `<div class="hand coral" style="position:absolute;left:530px;top:215px;font-size:50px;">OUT → BILL SELLING</div>`;
        html += `<div class="sans slate" style="position:absolute;left:530px;top:290px;font-size:19px;">Chained on top of TT Selling</div>`;
      }
    }
    else if (t >= 1139.07 && t < 1160.80) {
      html += `<div class="sans coral" style="position:absolute;left:530px;top:165px;font-size:15px;font-weight:700;letter-spacing:0.12em;">STEP 2 · TT SELLING</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:530px;top:210px;font-size:42px;">Ask + 0.15%</div>`;
      html += `<div class="hand amber" style="position:absolute;left:530px;top:270px;font-size:44px;">84.64 × 1.0015</div>`;
      if (t >= 1149.73 && t < 1155.73) html += A.svgThinkingRing(760, 410, (t - 1149.73) / 6.0, 'CALCULATE');
      if (t >= 1155.73) html += `<div class="hand coral" style="position:absolute;left:530px;top:345px;font-size:50px;">= 84.76696</div>`;
    }
    else if (t >= 1160.80 && t < 1187.47) {
      html += `<div class="sans coral" style="position:absolute;left:530px;top:165px;font-size:15px;font-weight:700;letter-spacing:0.12em;">STEP 3 · BILL SELLING</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:530px;top:210px;font-size:42px;">84.76696 × 1.0020</div>`;
      if (t >= 1171.20 && t < 1177.20) html += A.svgThinkingRing(760, 390, (t - 1171.20) / 6.0, 'CALCULATE');
      if (t >= 1177.20) {
        html += `<div class="hand coral" style="position:absolute;left:530px;top:285px;font-size:50px;">= 84.9365</div>`;
        html += `<div class="hand slate" style="position:absolute;left:530px;top:365px;font-size:34px;">84.64 × 1.0020 = 84.8092</div>`;
        html += A.svgStrike(526, 365, 340, 40, (t - 1178.5) / 0.5);
      }
    }
    else if (t >= 1187.47) {
      html += `<div class="sans amber" style="position:absolute;left:530px;top:165px;font-size:15px;font-weight:700;letter-spacing:0.12em;">STEP 4 · RUPEE TOTAL</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:530px;top:215px;font-size:44px;">25,000 × 84.9365</div>`;
      if (t >= 1197.43 && t < 1203.47) html += A.svgThinkingRing(760, 385, (t - 1197.43) / 6.04, 'CALCULATE ₹');
      if (t >= 1203.47) {
        html += `<div class="hand amber" style="position:absolute;left:530px;top:300px;font-size:54px;">= ₹ 21,23,412.50</div>`;
        html += `<div class="sans sage" style="position:absolute;left:530px;top:380px;font-size:17px;font-weight:600;">Exact exam-grade precision ✓</div>`;
      }
    }

    return { signpost, html };
  }
});
