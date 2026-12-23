/* A17 Chapter 5: Pune Branch Case — Mr Suresh (1104.3 – 1227.04s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 5.1 Mr Suresh Setup & Step 1: NRO FD ₹2.5L TDS (1104.3 – 1157.6s) [N093a-N093d, HOLD 1134.0..1144.0]
  scenes.push({
    chapter: 'Pune Branch Case',
    kicker: 'Case',
    start: 1104.3,
    end: 1157.6,
    beats: [1109.46, 1118.64, 1144.2, 1149.62, 1154.32],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">` +
            `<div class="chalk">Branch Case</div>` +
            `<div class="c-val">Solve Each Step</div>` +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Suresh',
          html: UI.svgCounterFlow(0, 'Returns', 'Pune', { lTop: 'London', lMid: 'Suresh', lBot: '8 Yrs', mTop: 'Home', mBot: 'Next Mo', rMid: 'Bank', rBot: '2 FDs' }),
          strip: ''
        };
      }
      if (s === 2 || inHold) {
        return {
          kicker: 'Step 1',
          html: UI.calcScene('TDS & Net?', [
            ['NRO Int.', '₹2,50,000'],
            ['DTAA', 'None']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'TDS',
          html: UI.calcScene('TDS', [
            ['30%', '₹75,000'],
            ['4% Cess', '+ ₹3,000']
          ], 1, '₹78,000', 'amber'),
          strip: '31.2%'
        };
      }
      if (s === 4) {
        return {
          kicker: 'TDS ✓',
          kickerColor: 'sage',
          html: UI.calcScene('TDS', [
            ['Total', '₹78,000'],
            ['Rate', '31.2%']
          ], 1, '₹78,000', 'amber'),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Net ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Net', [
          ['2.5L − 78k', '₹1,72,000'],
          ['TDS', '₹78,000']
        ], 0, '₹1,72,000', 'sage'),
        strip: '₹1,72,000',
        stripHi: 'sage'
      };
    }
  });

  // 5.2 Step 2: $40,000 FCNR(B) @ 4.5% 365d (1157.6 – 1227.04s) [N093e-N093h, HOLD 1173.4..1185.4]
  scenes.push({
    chapter: 'Pune Branch Case',
    kicker: 'Step 2',
    start: 1157.6,
    end: 1227.04,
    beats: [1185.68, 1192.596, 1203.567, 1211.565, 1221.709, 1225.105],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Step 2',
          html: UI.calcScene('Break · Pay?', [
            ['FCNR(B)', '$40,000'],
            ['Rate', '4.5% · 365d']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Keep ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Break?', 'No ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule', 'Run Full', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '4.5% Rate',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: '1st 180d',
          html: UI.calcScene('1st 180d', [
            ['40k × 4.5% × ½', '$900'],
            ['New', '$40,900']
          ], 1, '$40,900', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '2nd 180d',
          html: UI.calcScene('2nd 180d', [
            ['40.9k × 4.5% × ½', '$920.25'],
            ['New', '$41,820.25']
          ], 1, '$41,820.25', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Last 5d',
          html: UI.calcScene('5d Int', [
            ['41820.25 × 4.5% × 5/360', '$26.14'],
            ['Principal', '$41,820.25']
          ], 0, '$26.14', 'sky'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Maturity ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Maturity', [
            ['41820.25 + 26.14', '$41,846.39'],
            ['Interest', '$1,846.39']
          ], 0, '$41,846.39', 'sage'),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Done ✓',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('NRO Net', '₹1,72,000', { big: true, hi: 'sky', valColor: 'sky' }) +
          UI.card('FCNR(B)', '$41,846.39', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
