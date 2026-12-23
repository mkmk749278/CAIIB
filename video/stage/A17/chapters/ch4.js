/* A17 Chapter 4: Coming Home — RFC, RFC(D) & Facilities (911.2 – 1104.3s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 4.1 Warm-up & Returning Home Conversion (911.2 – 946.0s) [N076-N079, HOLD 918.6]
  scenes.push({
    chapter: 'Coming Home',
    kicker: 'Warm-up',
    start: 911.2,
    end: 946.0,
    beats: [921.63, 924.0, 928.36, 937.94],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Warm-up',
          html: `<div class="grid-2">` +
            UI.card('NRO TDS', 'Base Rate', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Rate?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '30% ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Base', '30% ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Return', 'NRO → ₹', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Return',
          html: UI.svgCounterFlow(1, 'Returns', 'Resident', { lTop: 'Meera', lMid: 'NRO', lBot: '₹', mTop: 'Home', mBot: 'Good', rMid: 'Normal', rBot: 'SB' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'NRE',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Option 1', 'Resident ₹', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Option 2', 'RFC ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Zero Penalty',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'FCNR(B)',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('FCNR(B)', 'Run Full', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Then', '₹ or RFC', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: 'Contracted Rate',
        stripHi: 'sage'
      };
    }
  });

  // 4.2 RFC vs RFC(D) & RNOR Tax Shield (946.0 – 1002.62s) [N080-N084]
  scenes.push({
    chapter: 'Coming Home',
    kicker: 'RFC',
    start: 946.0,
    end: 1002.62,
    beats: [956.82, 968.28, 977.86, 989.24],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'RFC',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Who', mid: 'Returning', bot: 'NRI', color: '#62c79b', bg: '#173a2c' },
            { top: 'Forms', mid: 'All', bot: 'FX', color: '#78bce8', bg: '#173347' },
            { top: 'Exit', mid: 'Free', bot: 'Rate', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Compare',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'RFC', 'Returning', 'Earns', 'RFC(D)', 'Resident', 'Travel', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'RFC(D)',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Type', '0% CA', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Sweep', 'Next Month', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Non-Interest',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'RNOR',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Rule A', 'NR 9/10y', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Rule B', '≤729d / 7y', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Sec 6(13)'
        };
      }
      return {
        kicker: 'RNOR Tax',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'RNOR', mid: 'FCNR·RFC', bot: 'Exempt ✓', color: '#62c79b', bg: '#173a2c' },
          { top: 'Day 1', mid: 'NRE', bot: 'Stops ✗', color: '#e67a68', bg: '#3f201b' },
          { top: 'ROR', mid: 'RFC', bot: 'Taxable', color: '#e8b05c', bg: '#3b2d17' }
        ], 3),
        strip: ''
      };
    }
  });

  // 4.3 Facilities: Shares (Jun 2026) & Property (1002.62 – 1049.5s) [N085-N088]
  scenes.push({
    chapter: 'Coming Home',
    kicker: 'Facilities',
    start: 1002.62,
    end: 1049.5,
    beats: [1014.14, 1027.46, 1037.76],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Jun 2026',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Each NRI', '< 10%', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('All NRIs', '≤ 24%', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Repatriation Shares',
          stripHi: 'sage'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Barred',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Old', '5% / 10%', { hi: 'coral', strike: true }) +
            UI.card('Barred', 'Nidhi · Agri', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Farm · Real Estate'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Property',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Buy ✓', 'Res · Comm', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('No ✗', 'TC · Notes', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Bank Channels'
        };
      }
      return {
        kicker: 'Land',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Agri · Plant.', 'Inherit Only', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Repatriate', 'Max 2 Flats', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: '',
        stripHi: 'coral'
      };
    }
  });

  // 4.4 Chapter 4 Quick Checks & Back to Meera (1049.5 – 1104.3s) [N089-N093, HOLDS 1057.5, 1064.8, 1077.5]
  scenes.push({
    chapter: 'Coming Home',
    kicker: 'Check',
    start: 1049.5,
    end: 1104.3,
    beats: [1060.58, 1062.0, 1067.98, 1071.5, 1080.58, 1084.5, 1093.28],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1060.5)) {
        return {
          kicker: '1 / 3',
          html: `<div class="grid-2">` +
            UI.card('Return', 'FCNR(B)', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Run Full?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', 'Yes ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rate', 'Contracted', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 1067.9)) {
        return {
          kicker: '2 / 3',
          html: `<div class="grid-2">` +
            UI.card('RFC(D)', 'Interest?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Earns?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('RFC(D)', 'No · 0% ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Type', 'Current', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4 || inHold) {
        return {
          kicker: '3 / 3',
          html: `<div class="grid-2">` +
            UI.card('OCI', 'Plantation', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Buy?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '3 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Plantation', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Rule', 'Inherit', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Rule',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'RFC', 'RNOR', 'Tax-Free', 'RFC(D)', '0%', 'Next Mo', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Meera ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Salary', 'NRE ✓', 'FX', 'Rent', 'NRO ✓', 'Taxed→NRE', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });
})();
