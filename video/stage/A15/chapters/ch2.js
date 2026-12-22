/* A15 Chapter 2: Risks in Trade (78.5 – 235.0s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 2.1: Two Sides of Trade (78.5 – 102.6s) [N009–N012]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Risk',
    start: 78.5,
    end: 102.6,
    beats: [85.04, 89.92, 96.0],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Risk',
          html: `<div class="row-1">` +
            UI.card('Trade Risk', 'Loss Chance', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Not As Agreed'
        };
      }
      const side = s === 1 ? 'both' : (s === 2 ? 'left' : 'right');
      return {
        kicker: s === 2 ? 'Exporter' : (s === 3 ? 'Importer' : 'Two Sides'),
        html: UI.svgTwoPanel(
          side,
          'Buyer Risk', 'No Pay', 'Credit',
          'Seller Risk', 'No Goods', 'Short',
          '#e8b05c', '#78bce8'
        ),
        strip: ''
      };
    }
  });

  // Scene 2.2: Risks Outside the Deal (102.6 – 119.0s) [N013–N014]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'External',
    start: 102.6,
    end: 119.0,
    beats: [106.8, 111.16, 115.2],
    render: (t, s) => ({
      kicker: 'External',
      html: `<div class="grid-2x2">` +
        UI.card('1', 'Country', { size: 'compact', hi: s === 0 ? 'amber' : '' }) +
        UI.card('2', 'Exchange', { size: 'compact', hi: s === 1 ? 'sky' : '' }) +
        UI.card('3', 'Transport', { size: 'compact', hi: s === 2 ? 'coral' : '' }) +
        UI.card('4', 'Legal', { size: 'compact', hi: s === 3 ? 'amber' : '' }) +
        `</div>`,
      strip: s === 2 ? 'Cargo Insurance' : ''
    })
  });

  // Scene 2.3: Marine vs ECGC + Incoterm (119.0 – 142.7s) [N014b–N014c]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Shipping',
    start: 119.0,
    end: 142.7,
    beats: [128.0, 137.68],
    render: (t, s) => {
      if (s === 2) {
        return {
          kicker: 'Incoterm',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Risk Owner', 'Incoterm', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Insurer', 'Marine', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Never ECGC',
          stripHi: 'sky'
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'sage',
        html: UI.svgTwoPanel(
          s === 0 ? 'left' : 'both',
          'Marine', 'Cargo', 'Transit',
          'ECGC', 'Payment', 'Credit',
          '#78bce8', '#62c79b'
        ),
        strip: ''
      };
    }
  });

  // Scene 2.4: War Sea-Lane Trap & Two Groups (142.7 – 172.5s) [N014d, N014e, N014a]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Trap',
    start: 142.7,
    end: 172.5,
    beats: [149.8, 156.94, 165.82],
    render: (t, s) => {
      if (s === 3) {
        return {
          kicker: 'Groups',
          html: UI.svgTwoPanel(
            'both',
            'Buyer', 'Commercial', 'Default',
            'Country', 'Political', 'Govt / War',
            '#e8b05c', '#e67a68'
          ),
          strip: ''
        };
      }
      return {
        kicker: s === 2 ? 'Exam' : 'Trap',
        kickerColor: s === 2 ? 'amber' : 'coral',
        html: UI.svgTwoPanel(
          s === 0 ? 'left' : 'right',
          'Cargo Hit', 'Marine', 'Shipping',
          'Diversion', 'ECGC', 'Political',
          '#78bce8', '#e8b05c'
        ),
        strip: s === 2 ? 'Dec 25 · Jun 26' : '',
        stripHi: 'amber'
      };
    }
  });

  // Scene 2.5: Payment Methods Check (172.5 – 188.0s) [N015, HOLD 176.52+3s, N016]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Methods',
    start: 172.5,
    end: 188.0,
    beats: [179.72, 182.0, 184.8],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Call',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Advance Pay', 'Who Bears Risk?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Owners',
        kickerColor: 'sage',
        html: `<div class="row-3">` +
          UI.card('Advance', 'Importer', { hi: s === 1 ? 'sage' : '' }) +
          UI.card('Open', 'Exporter', { hi: s === 2 ? 'amber' : '' }) +
          UI.card('LC', 'Bank', { hi: s === 3 ? 'sky' : '' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 2.6: Honest Buyer Trap (188.0 – 204.7s) [N017, HOLD 192.23+3s, N017a]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Trap',
    start: 188.0,
    end: 204.7,
    beats: [195.52, 200.0],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Honest Buyer', 'No Risk?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Trap',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Trust', 'No Risk ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Country', 'Risk Stays ✓', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Country Risk Stays',
        stripHi: 'coral'
      };
    }
  });

  // Scene 2.7: Quick Match — Ship Sinks & Uninsured D/A (204.7 – 235.0s) [N018–N019, HOLDS 210.41, 222.89]
  scenes.push({
    chapter: 'Risks in Trade',
    kicker: 'Match',
    start: 204.7,
    end: 235.0,
    beats: [213.68, 217.0, 227.04, 231.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Check 1',
          html: `<div class="row-1">` +
            UI.card('Ship Sinks', 'Which Insurer?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Answer',
          kickerColor: 'sage',
          html: `<div class="row-1">` +
            UI.card('Ship Sinks', 'Marine / Cargo', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Marine ✓',
          stripHi: 'sage'
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Uninsured D/A', 'Whose Risk?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Owner',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Uninsured', 'Exporter', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Rule', 'Find Owner', { hi: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });
})();
