/* A19b Chapter 5: Prohibited Sectors, Traps & Case Settlement (969.09 – 1145.81s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 5.1: Bonus Recap + 8 Prohibited Sectors in 3 Buckets (969.09 – 1014.51s) [N094..N099]
  scenes.push({
    chapter: 'Prohibited Sectors',
    kicker: 'Red List',
    start: 969.09,
    end: 1014.51,
    beats: [979.17, 986.43, 993.51, 999.59, 1005.63],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 979.0)) {
        return { kicker: 'Recap', html: UI.calcScene('Bonus?', [['Prohibited', 'FDI'], ['Allowed?', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Yes', kickerColor: 'sage', html: UI.calcScene('Yes', [['Rule', 'Same %'], ['Next', '8 sectors']], 1, 'Yes', 'sage'), strip: '' };
      }
      if (s === 2) {
        return {
          kicker: 'Bucket-1',
          kickerColor: 'coral',
          html: UI.svgShelf([
            { top: '1', mid: 'Lottery', bot: 'Betting', col: '#e67a68', bg: '#3f201b' },
            { top: '2', mid: 'Chits', bot: 'Nidhi', col: '#e67a68', bg: '#3f201b' },
            { top: 'Status', mid: 'Barred', bot: 'FDI', col: '#8d99a6', bg: '#18252b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Bucket-2',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'TDR', 'Trading', 'Barred', 'Real estate', 'Business', 'Farms', '#e67a68', '#e67a68'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Bucket-3',
          kickerColor: 'coral',
          html: UI.svgShelf([
            { top: 'Tobacco', mid: 'Cigars', bot: 'Cigs', col: '#e67a68', bg: '#3f201b' },
            { top: 'Core', mid: 'Atomic', bot: 'Energy', col: '#e67a68', bg: '#3f201b' },
            { top: 'Core', mid: 'Rail', bot: 'Ops', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Tech-Bar',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'Barred', 'Lottery', 'Betting', 'No-Tech', 'Brand', 'Licence', '#e67a68', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 5.2: Three Traps Inside Red List + Sep 2026 Export E-Comm (1014.51 – 1059.05s) [N100..N104]
  scenes.push({
    chapter: 'Prohibited Sectors',
    kicker: 'Carve-Outs',
    start: 1014.51,
    end: 1059.05,
    beats: [1021.43, 1030.35, 1039.23, 1050.09],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Trap-1',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Myth', 'NRI', 'No-Chit', 'Check', 'Debt', 'Rules', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Chits',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FDI', 'Barred', 'Repatriable', 'NRI / OCI', 'Allowed', 'Non-repat', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Real Estate',
          kickerColor: 'sage',
          html: UI.svgShelf([
            { top: '100%', mid: 'Towns', bot: 'Build', col: '#62c79b', bg: '#173a2c' },
            { top: '100%', mid: 'Broking', bot: 'Roads', col: '#62c79b', bg: '#173a2c' },
            { top: '100%', mid: 'REITs', bot: 'Rent', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Rail',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Barred', 'Rail', 'Ops', '100%', 'Rail', 'Infra', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Sep-26',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Domestic', 'Inventory', 'e-comm barred', 'Sep 2026', 'Export', 'Allowed', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 5.3: Stop-Sign Checks + Meridian Settlement + Mixed Check (1059.05 – 1145.81s) [N105..N112]
  scenes.push({
    chapter: 'Prohibited Sectors',
    kicker: 'Check',
    start: 1059.05,
    end: 1145.81,
    beats: [1068.77, 1072.8, 1081.23, 1085.5, 1094.03, 1105.93, 1114.53, 1125.03, 1138.73],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1068.6)) {
        return { kicker: 'Q1', html: UI.calcScene('OK?', [['Broking', '100%'], ['FDI', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Q1', kickerColor: 'sage', html: UI.calcScene('Yes', [['Broking', 'Exempt'], ['Route', 'Auto']], 1, 'Yes', 'sage'), strip: '' };
      }
      if (s === 2 || (inHold && t >= 1077.8 && t < 1081.1)) {
        return { kicker: 'Q2', html: UI.calcScene('OK?', [['Casino', 'Mark'], ['Allow', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 3) {
        return { kicker: 'Q2', kickerColor: 'coral', html: UI.calcScene('No', [['Betting', 'No-Tech'], ['Collab', 'Barred']], 1, 'No', 'coral'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 1090.7 && t < 1093.9)) {
        return { kicker: 'Q3', html: UI.calcScene('OK?', [['OCI', 'Chit fund'], ['Non-repat', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 5) {
        return { kicker: 'Q3', kickerColor: 'sage', html: UI.calcScene('Yes', [['OCI', 'Chit'], ['Cap', 'None']], 1, 'Yes', 'sage'), strip: '' };
      }
      if (s === 6) {
        return {
          kicker: 'Settled',
          kickerColor: 'amber',
          html: UI.svgMeridianFlow(3, 'Solved', '₹5cr+30L', '4-Checks'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Cleared',
          kickerColor: 'sage',
          html: UI.svgFourNodes([
            { n: '1·Type', v: 'FDI', col: '#62c79b', bg: '#173a2c' },
            { n: '2·PN3', v: 'BO', col: '#e8b05c', bg: '#3b2d17' },
            { n: '3 · Startup', v: 'DPIIT', col: '#78bce8', bg: '#173347' },
            { n: '4 · Note', v: '₹30 lakh', col: '#62c79b', bg: '#173a2c' }
          ], 4),
          strip: ''
        };
      }
      if (s === 8 || (inHold && t >= 1133.3 && t < 1138.6)) {
        return {
          kicker: 'Mixed',
          kickerColor: 'amber',
          html: UI.calcScene('Rules?', [
            ['Border', '15%'],
            ['Via', 'Warrants']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Rule-1', 'FDI', 'Govt', 'Rule-2', '25%', '18m', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });
})();
