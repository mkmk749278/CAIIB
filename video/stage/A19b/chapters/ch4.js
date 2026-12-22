/* A19b Chapter 4: Eligible Instruments & Issue Modes (780.61 – 969.09s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 4.1: Warm-up + 4 Equity Instruments & 12m/18m Timelines (780.61 – 849.41s) [N074..N081]
  scenes.push({
    chapter: 'Instruments',
    kicker: 'Booth 3',
    start: 780.61,
    end: 849.41,
    beats: [793.25, 803.39, 812.47, 821.73, 833.43, 840.19],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 793.1)) {
        return { kicker: 'Recap', html: UI.calcScene('Status?', [['Schedule 4', 'Non-repat'], ['Status', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Domestic', kickerColor: 'sage', html: UI.calcScene('Domestic', [['Schedule 4', 'Deemed'], ['Cap', 'Outside']], 1, 'Domestic', 'sage'), strip: '' };
      }
      if (s === 2) {
        return {
          kicker: 'Rule-2k',
          html: UI.svgFourNodes([
            { n: '1 · Equity', v: 'Shares', col: '#62c79b', bg: '#173a2c' },
            { n: '2 · CCD', v: 'Mandatory', col: '#e8b05c', bg: '#3b2d17' },
            { n: '3 · CCPS', v: 'Mandatory', col: '#78bce8', bg: '#173347' },
            { n: '4 · Warrants', v: 'Share\nwarrants', col: '#e67a68', bg: '#3f201b' }
          ], 4),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Debt', 'OCD/PCPS', 'ECB', 'Equity', 'CCD/CCPS', 'NDI', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Partly-Paid',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Upfront', '25%', '+Prem', 'Balance', '12m', 'Shares', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Warrants',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Upfront', '25%', 'Fixed', 'Balance', '18m', 'Warrants', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Timelines',
        kickerColor: 'sage',
        html: UI.svgShelf([
          { top: 'Shares', mid: '12m', bot: '25%', col: '#62c79b', bg: '#173a2c' },
          { top: 'Warrants', mid: '18m', bot: '25%', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Option', mid: '1-Yr', bot: 'Lock-in', col: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });

  // Scene 4.2: Convertible Notes & 4 Other Issue Modes (849.41 – 928.45s) [N082..N089]
  scenes.push({
    chapter: 'Instruments',
    kicker: 'Notes',
    start: 849.41,
    end: 928.45,
    beats: [860.49, 868.81, 876.63, 888.07, 894.73, 903.35, 911.77, 920.91],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 860.4)) {
        return {
          kicker: 'Notes',
          kickerColor: 'amber',
          html: UI.calcScene('Rules?', [
            ['Issuer', '?'],
            ['Min/Yr', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Convertible Notes',
          kickerColor: 'sage',
          html: UI.svgShelf([
            { top: 'Issuer', mid: 'DPIIT', bot: 'Startup', col: '#78bce8', bg: '#173347' },
            { top: 'Floor', mid: '₹25L', bot: '1-Tranche', col: '#62c79b', bg: '#173a2c' },
            { top: 'Tenor', mid: '10-Yr', bot: 'Max', col: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Cleared',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Meridian', '₹30 lakh', '≥ ₹25 lakh', 'Barred', 'Pakistan,\nBangladesh', 'No notes', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('right', 'Old', '5-Yr', 'Gone', 'Apr-22', '10-Yr', 'Current', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Modes',
          html: UI.svgFourNodes([
            { n: '1·Bonus', v: 'Shares', col: '#62c79b', bg: '#173a2c' },
            { n: '2·Rights', v: 'Issue', col: '#e8b05c', bg: '#3b2d17' },
            { n: '3·ESOP', v: 'SBEB', col: '#78bce8', bg: '#173347' },
            { n: '4·Swaps', v: 'R-9A', col: '#e67a68', bg: '#3f201b' }
          ], 4),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Rights',
          html: UI.svgTwoPanel('both', 'Bonus', 'In-Cap', 'No-Warr', 'Unlisted', '≥Res', 'Price', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Jun-25',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Prohibited', 'Bonus', 'Allowed', 'Rule', 'Same %', 'Held', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'ESOP',
          html: UI.svgTwoPanel('both', 'Diluted', 'Upfront', 'Count', 'Pakistan,\nBangladesh', 'Govt', 'approval', '#78bce8', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'Rule-9A',
        html: UI.svgTwoPanel('both', 'Swap', 'Ind↔For', 'Equity', 'Valuer', 'Merchant', 'Banker', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 4.3: Booth 3 Checks (928.45 – 969.09s) [N090..N093]
  scenes.push({
    chapter: 'Instruments',
    kicker: 'Check',
    start: 928.45,
    end: 969.09,
    beats: [936.97, 940.5, 947.65, 951.2, 958.69, 963.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 936.8)) {
        return { kicker: 'Q1', html: UI.calcScene('Warrants?', [['Upfront', '?'], ['Period', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Q1', kickerColor: 'sage', html: UI.calcScene('Warrants', [['Upfront', '25%'], ['Period', '18 months']], 1, '25% · 18m', 'sage'), strip: '' };
      }
      if (s === 2 || (inHold && t >= 944.2 && t < 947.5)) {
        return { kicker: 'Q2', html: UI.calcScene('OK?', [['Conv. note', '₹20 lakh'], ['Allowed?', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 3) {
        return { kicker: 'Q2', kickerColor: 'coral', html: UI.calcScene('No', [['Given', '₹20L'], ['Floor', '₹25L']], 1, 'No', 'coral'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 955.2 && t < 958.5)) {
        return { kicker: 'Q3', html: UI.calcScene('NDI?', [['Item', 'OCDs'], ['Equity', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 5) {
        return { kicker: 'Q3', kickerColor: 'coral', html: UI.calcScene('Debt', [['OCDs', 'Opt'], ['Rule', 'ECB']], 1, 'Debt', 'coral'), strip: '' };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'amber',
        html: UI.svgShelf([
          { top: 'Shares', mid: '12m', bot: '25%', col: '#62c79b', bg: '#173a2c' },
          { top: 'Warrants', mid: '18m', bot: '25%', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Notes', mid: '₹25L', bot: '10-Yr', col: '#78bce8', bg: '#173347' }
        ], 3),
        strip: ''
      };
    }
  });
})();
