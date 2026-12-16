window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 6,
  title: '6. TWO CUSTOMERS',
  nextTitle: '7. EXAM SUMS',
  start: 1014.00,
  end: 1087.03,
  render(t) {
    const A = window.A01;
    let signpost = 'BACK TO OUR TWO CUSTOMERS';
    let html = '';
    const op = A.fade(t, 1014.00, 1087.03, 0.35, 0.35);

    if (t < 1054.03) {
      signpost = 'BACK TO OUR TWO CUSTOMERS · FATHER';
      html += A.svgPerson(260, 290, 'father', 'Father', '$18,000 Going Out', op, '#E67A68');
      if (t < 1025.00) { html += `<div class="hand ivory" style="position:absolute;left:500px;top:215px;font-size:42px;">Which rate for the Father?</div>`; }
      if (t >= 1021.00 && t < 1025.00) {
        html += A.svgThinkingRing(760, 320, (t - 1021.00) / 4.0, 'WHICH RATE?');
      }
      if (t >= 1025.00) {
        html += `<div class="hand coral" style="position:absolute;left:500px;top:195px;font-size:46px;">TT Selling = 85.5054</div>`;
        html += `<div class="hand ivory" style="position:absolute;left:500px;top:270px;font-size:40px;">18,000 × 85.5054</div>`;
      }
      if (t >= 1034.43 && t < 1049.43) {
        html += A.svgThinkingRing(760, 430, (t - 1034.43) / 15.0, 'CALCULATE ₹');
      }
      if (t >= 1049.43) {
        html += `<div class="hand amber" style="position:absolute;left:500px;top:355px;font-size:54px;">= ₹ 15,39,097.20</div>`;
      }
    } else {
      signpost = 'BACK TO OUR TWO CUSTOMERS · EXPORTER';
      html += A.svgPerson(260, 290, 'exporter', 'Exporter', '$40,000 Bill Bought Today', op, '#62C79B');
      if (t < 1063.07) { html += `<div class="hand ivory" style="position:absolute;left:500px;top:215px;font-size:42px;">Which rate for the Exporter?</div>`; }
      if (t >= 1059.07 && t < 1063.07) {
        html += A.svgThinkingRing(760, 320, (t - 1059.07) / 4.0, 'WHICH RATE?');
      }
      if (t >= 1063.07) {
        html += `<div class="hand sage" style="position:absolute;left:500px;top:195px;font-size:46px;">Bill Buying = 85.2719</div>`;
        html += `<div class="hand ivory" style="position:absolute;left:500px;top:270px;font-size:40px;">40,000 × 85.2719</div>`;
      }
      if (t >= 1068.50 && t < 1080.50) {
        html += A.svgThinkingRing(760, 430, (t - 1068.50) / 12.0, 'CALCULATE ₹');
      }
      if (t >= 1080.50) {
        html += `<div class="hand amber" style="position:absolute;left:500px;top:355px;font-size:54px;">= ₹ 34,10,876</div>`;
      }
    }

    return { signpost, html };
  }
});
