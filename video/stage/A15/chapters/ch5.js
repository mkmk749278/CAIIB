/* A15 Chapter 5: ECGC & Export Policies (728.0 – 1118.1s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 5.1: C2 Recall & Marine vs ECGC (728.0 – 764.8s) [N050–N053, HOLDS 734.32, 753.04]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'Recall',
    start: 728.0,
    end: 764.8,
    beats: [738.04, 743.38, 750.68, 756.36],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Grade C2', 'Provision %?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Credit Cover',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('C2', '100% ✓', { big: true, hi: s === 1 ? 'sage' : '' }) +
            UI.card('ECGC', 'Export Credit', { hi: s === 2 ? 'amber' : '' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 3) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('ECGC', 'Insures Shirts?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Marine', 'Cargo', 'Shirts', 'ECGC', 'Payment', 'Credit', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 5.2: ECGC Profile, 3 Jobs & Foreign Seller Trap (764.8 – 822.1s) [N054–N056c]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'ECGC',
    start: 764.8,
    end: 822.1,
    beats: [775.66, 784.54, 793.87, 799.11, 809.35],
    render: (t, s) => {
      if (s === 0 || s === 1) {
        return {
          kicker: 'Profile',
          html: `<div class="row-3">` +
            UI.card('1957', 'ERIC', { hi: s === 0 ? 'amber' : '' }) +
            UI.card('Owner', 'GoI', { hi: s === 1 ? 'sage' : '' }) +
            UI.card('Regulator', 'IRDAI', { hi: s === 1 ? 'sky' : '' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || s === 3) {
        return {
          kicker: '3 Jobs',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Policies', bot: 'Exporters', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'Covers', bot: 'Banks', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Overseas', bot: 'Projects', color: '#78bce8', bg: '#173347' }
          ], 3, 'fwd'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Extra',
          html: `<div class="row-3">` +
            UI.card('1', 'Ratings', { hi: 'sky' }) +
            UI.card('2', 'Buyer Info', { hi: 'amber' }) +
            UI.card('3', 'Recovery', { hi: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Jul 2024',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Covered ✓', 'Indian Firms', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Never ✗', 'Foreign Seller', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 5.3: Covered vs Excluded Risks (822.1 – 882.9s) [N057–N058b, HOLD 879.82+3s]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'Scope',
    start: 822.1,
    end: 882.9,
    beats: [833.09, 840.93, 851.07, 858.01, 869.67],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Commercial ✓',
          kickerColor: 'sage',
          html: `<div class="row-3">` +
            UI.card('1', 'Insolvency', { hi: 'sage' }) +
            UI.card('2', '4m Default', { hi: 'sage' }) +
            UI.card('3', 'Refusal', { hi: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Political ✓',
          kickerColor: 'amber',
          html: `<div class="grid-2x2">` +
            UI.card('1', 'FX Block', { size: 'compact', hi: 'amber' }) +
            UI.card('2', 'War', { size: 'compact', hi: 'amber' }) +
            UI.card('3', 'Import Ban', { size: 'compact', hi: 'amber' }) +
            UI.card('4', 'Diversion', { size: 'compact', hi: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Country',
          html: UI.svgTwoPanel('both', 'Open', 'No Limit', 'Most', 'Restricted', 'Capped', 'Risky', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Excluded ✗',
          kickerColor: 'coral',
          html: `<div class="grid-2x2">` +
            UI.card('✗', 'Disputes', { size: 'compact', hi: 'coral' }) +
            UI.card('✗', 'Own Fault', { size: 'compact', hi: 'coral' }) +
            UI.card('✗', 'FX Loss', { size: 'compact', hi: 'coral' }) +
            UI.card('✗', 'Cargo Hit', { size: 'compact', hi: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'FX Trap',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('EFRC', 'Not Listed ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('FX Risk', 'Forward Hedge', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Excluded ✗',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('✗', 'Buyer Permit', { hi: 'coral', valColor: 'coral' }) +
          UI.card('✗', 'Agent Bank', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 5.4: Standard Policy (SCR) & $80,000 Sum (882.9 – 939.7s) [N059–N063, HOLDS 910.66, 929.62]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'SCR',
    start: 882.9,
    end: 939.7,
    beats: [892.85, 899.99, 906.25, 915.09, 923.05, 935.89],
    render: (t, s, inHold) => {
      if (s <= 1) {
        return {
          kicker: 'SCR',
          html: `<div class="row-2">` +
            UI.card('Turnover', '> ₹5 cr', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Credit', '≤ 180d', { hi: s === 1 ? 'amber' : '' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Rule',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Whole Turnover', 'All Shipments', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Call',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('SCR', 'Pays %?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Sharing',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'ECGC', '90%', 'Pays', 'Exporter', '10%', 'Bears', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (inHold || s === 5) {
        return {
          kicker: 'Sum',
          kickerColor: 'amber',
          html: UI.calcScene('Split?', [
            ['Loss', '$80,000'],
            ['90% / 10%', '?']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Split',
        kickerColor: 'sage',
        html: UI.calcScene('ECGC', [
          ['90%', '$72,000'],
          ['10%', '$8,000']
        ], 1, '$72,000', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 5.5: SCR Operational Rules (939.7 – 981.3s) [N063a–N064]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'Rules',
    start: 939.7,
    end: 981.3,
    beats: [947.99, 956.0, 964.0, 970.79],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Duties',
          html: `<div class="row-2">` +
            UI.card('Declare', '15th Monthly', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Overdue', '30 Days', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Terms',
          html: `<div class="grid-2x2">` +
            UI.card('Term', '12m', { size: 'compact', hi: 'sky' }) +
            UI.card('LCs', 'Excluded', { size: 'compact', hi: 'amber' }) +
            UI.card('Claim', '360d/540d', { size: 'compact', hi: s === 2 ? 'coral' : '' }) +
            UI.card('NCB', '5% → 50%', { size: 'compact', hi: s === 2 ? 'sage' : '' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Timing',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('right', 'Pre-Ship', 'No ✗', 'Early cancel', 'Post-Ship', 'Yes ✓', 'At shipment', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 5.6: SEP, MEP & ETP (981.3 – 1027.6s) [N065–N066, HOLD 1024.50+3s]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'SEP',
    start: 981.3,
    end: 1027.6,
    beats: [989.61, 998.97, 1014.19],
    render: (t, s) => {
      if (s === 0 || s === 1) {
        return {
          kicker: 'SEP',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Turnover', '≤ ₹5 cr', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Cover', '95% / 100%', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'SEP',
          html: `<div class="grid-2x2">` +
            UI.card('Wait', '2m', { size: 'compact', hi: 'sage' }) +
            UI.card('Overdue', '60d', { size: 'compact', hi: 'sky' }) +
            UI.card('Cap', '₹2 cr', { size: 'compact', hi: 'amber' }) +
            UI.card('Min', '₹5,000', { size: 'compact', hi: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Tiers',
        html: `<div class="row-2">` +
          UI.card('MEP', '≤ ₹1 cr', { hi: 'sky', valColor: 'sky' }) +
          UI.card('ETP', '≥ ₹20L', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 5.7: Full Policy Shelf & Specialist Policies (1027.6 – 1074.4s) [N067–N069a]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'Shelf',
    start: 1027.6,
    end: 1074.4,
    beats: [1036.0, 1047.59, 1058.33, 1064.33],
    render: (t, s) => {
      if (s === 0 || s === 1) return { kicker: 'Covers', kickerColor: 'amber', html: UI.svgPolicyShelf(s === 0 ? 1 : 3), strip: '' };
      if (s === 2) {
        return {
          kicker: 'Exposure',
          html: `<div class="row-2">` +
            UI.card('BEP', '1 Buyer', { hi: 'sky', valColor: 'sky' }) +
            UI.card('MBEP', 'Multi-Buyer', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Others',
          html: `<div class="grid-2x2">` +
            UI.card('1', 'Consignment', { size: 'compact', hi: 'sky' }) +
            UI.card('2', 'Services', { size: 'compact', hi: 'sage' }) +
            UI.card('3', 'Software', { size: 'compact', hi: 'amber' }) +
            UI.card('4', 'Construction', { size: 'compact', hi: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Exam',
        kickerColor: 'amber',
        html: `<div class="row-1">` +
          UI.card('ITES Policy', '1 Overseas Client', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 5.8: Policy Test & Opening Payoff (1074.4 – 1118.1s) [N070–N073, HOLDS 1078.70, 1090.25, 1106.51]
  scenes.push({
    chapter: 'ECGC & Policies',
    kicker: 'Test',
    start: 1074.4,
    end: 1118.1,
    beats: [1082.83, 1085.5, 1093.41, 1102.33, 1110.69],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Test 1',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('1957', 'Original Name?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="row-1">` +
            UI.card('1957', 'ERIC ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Test 2',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('1 Ship', 'Use SCR?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('SCR', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('1 Ship', 'SSP ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 4) {
        return {
          kicker: 'Opening',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Country Z', 'Who Pays?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Third Name',
        kickerColor: 'sage',
        html: UI.svgExportRoad(3, 'ECGC 90%', '3rd Name'),
        strip: ''
      };
    }
  });
})();
