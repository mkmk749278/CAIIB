/* A20 Chapter 5: FPI Relaxations & 2024–2026 RBI Updates (842.95 – 1007.08s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 5.1 Recall & FPI Relaxations (842.95 – 900.20s) [N082–N088, HOLD 850.91..853.91]
  scenes.push({
    chapter: 'FPIs & Updates',
    kicker: 'Recall',
    start: 842.95,
    end: 900.20,
    beats: [853.91, 859.72, 866.22, 879.44, 884.50, 890.92],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 853.91)) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('Jul 2024', 'FX Count?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '15 FX ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Count', '15 FX ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Added', 'SEK·NOK·DKK·NZD', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        const hrs = t >= 863.20;
        return {
          kicker: hrs ? 'Long Hours' : 'IFSC FPIs',
          kickerColor: hrs ? 'sage' : 'sky',
          html: `<div class="grid-2">` +
            UI.card('Trading', hrs ? '22+ Hrs' : 'Day & Night', { hi: hrs ? 'sage' : 'sky', valColor: hrs ? 'sage' : 'sky' }) +
            UI.card('Access', 'Relaxed', { hi: hrs ? 'sky' : 'sage', valColor: hrs ? 'sky' : 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Zero Tax',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Products', mid: 'Derivs', bot: 'Masala', color: '#78bce8', bg: '#173347' },
            { top: 'STT / CTT', mid: '0% ✓', bot: 'Exempt', color: '#62c79b', bg: '#173a2c' },
            { top: 'Cap Gains', mid: '0% ✓', bot: 'Exempt', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Nominee',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Onboarding', 'Lighter ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Structure', 'Nominee', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Ordinary FPI',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('NRI/OCI/RI', '< 50%', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Outside', 'GIFT City', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'GIFT FPI ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Ordinary', '< 50%', 'Cap', 'GIFT FPI', 'Up to 100%', 'SEBI Rule ✓', '#e8b05c', '#62c79b'),
        strip: 'Up to 100%'
      };
    }
  });

  // 5.2 Three Fresh RBI Updates 2024–2026 (900.20 – 935.72s) [N089–N092]
  scenes.push({
    chapter: 'FPIs & Updates',
    kicker: 'RBI Updates',
    start: 900.20,
    end: 935.72,
    beats: [905.72, 915.58, 926.12],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '3 Updates',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Jul 24', mid: 'LRS', bot: 'All Uses', color: '#78bce8', bg: '#173347' },
            { top: 'Oct 25', mid: 'Export', bot: '3 Months', color: '#62c79b', bg: '#173a2c' },
            { top: 'Oct 26', mid: 'NDDC', bot: 'Hedge Only', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Jul 2024',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('LRS → IFSC', 'All Uses ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Account', 'FX A/c', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Oct 2025',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Elsewhere', 'Next Month', 'End', 'IFSC FCA', '3 Months ✓', 'Exporters', '#e8b05c', '#62c79b'),
          strip: '3 Months'
        };
      }
      return {
        kicker: 'Oct 2026',
        kickerColor: 'amber',
        html: `<div class="grid-2">` +
          UI.card('INR NDDCs', 'Hedge Only', { big: true, hi: 'amber', valColor: 'amber' }) +
          UI.card('AD-I + IBU', 'Non-Res', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: 'Hedge Only'
      };
    }
  });

  // 5.3 Chapter 4 Checks, Case Settled & Mixed Check (935.72 – 1007.08s) [N093–N099, HOLD 943.80..946.80, HOLD 961.54..964.54, HOLD 996.48..999.48]
  scenes.push({
    chapter: 'FPIs & Updates',
    kicker: 'Check 4',
    start: 935.72,
    end: 1007.08,
    beats: [946.98, 954.76, 964.74, 977.42, 986.24, 999.68],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 946.98)) {
        if (t < 936.70) {
          return {
            kicker: 'Check 4',
            kickerColor: 'sky',
            html: `<div class="grid-2">` +
              UI.card('Chapter 4', 'FPIs', { hi: 'sky', valColor: 'sky' }) +
              UI.card('Status', 'Tested', { hi: 'amber', valColor: 'amber' }) +
              `</div>`,
            strip: ''
          };
        }
        return {
          kicker: 'Check Q1',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('GIFT FPI', 'NRI/OCI?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Max Cap', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '100% ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Elsewhere', '< 50%', 'Standard', 'GIFT FPI', '100% ✓', 'Conditions', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 964.74)) {
        return {
          kicker: 'Check Q2',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Exporter', 'IFSC A/c', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Hold Time?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '3 Months ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Window', '3 Months ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule', 'Oct 2025', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Case Settled',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Licence', mid: 'IFSCA ✓', bot: 'Unified', color: '#62c79b', bg: '#173a2c' },
            { top: 'Capital', mid: '$20M ✓', bot: 'IBU', color: '#78bce8', bg: '#173347' },
            { top: 'FEMA', mid: 'Non-Res', bot: 'PROI ✓', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t < 999.68)) {
        return {
          kicker: 'Mixed Check',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('INR NDDC', 'Speculate?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'No · Hedge',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Answer', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          UI.card('Oct 2026', 'Hedge Only', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Hedge Only'
      };
    }
  });
})();
